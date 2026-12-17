import { CODE_BLOCK_DEFAULTS } from '@plonegovbr/code-block-core';
import {
  ElementApi,
  KEYS,
  NodeApi,
  PathApi,
  type NodeEntry,
  type Path,
  type SlateEditor,
  type TElement,
} from 'platejs';
import {
  getDefaultCodeBlockOptions,
  getGrammar,
  getLanguages,
} from '../../helpers/languages';
import {
  resetCodeBlockDecorations,
  setCodeBlockDecorations,
} from './prismDecorate';
import {
  CODE_BLOCK_TYPE,
  CODE_LINE_TYPE,
  MERMAID_BLOCK_TYPE,
  type TCodeBlockElement,
  type TCodeLineElement,
  type TMermaidBlockElement,
} from './types';

export const CODE_CONTAINER_TYPES = [CODE_BLOCK_TYPE, MERMAID_BLOCK_TYPE];

const LANGUAGE_ALIASES: Record<string, string> = {
  js: 'javascript',
  ts: 'typescript',
  py: 'python',
  sh: 'bash',
  shell: 'bash',
  yml: 'yaml',
  md: 'markdown',
  txt: 'plain',
  text: 'plain',
  plaintext: 'plain',
  docker: 'dockerfile',
  html: 'xml',
};

const FENCE_RE = /^```([a-zA-Z0-9_+-]*)$/;
const NON_WHITESPACE_OR_END_RE = /\S|$/;
const NON_WHITESPACE_RE = /\S/;
const WHITESPACE_RE = /\s/;

/** Joins all `codeBlockLine` children of a Plate code/mermaid block into a string. */
export const getBlockCode = (element: TElement): string =>
  element.children.map((child) => NodeApi.string(child)).join('\n');

/** Splits source text into Plate `codeBlockLine` children (always at least one). */
export const codeToLines = (code = ''): TCodeLineElement[] => {
  const normalized = code.replace(/\r\n?/g, '\n');
  const lines = normalized.split('\n');
  return lines.map((line) => ({
    type: CODE_LINE_TYPE,
    children: [{ text: line }],
  }));
};

/** Resolves a language id or common alias (e.g. `py`, `js`, `yml`) against registered languages. */
export const resolveLanguageAlias = (raw?: string): string | undefined => {
  if (!raw) return undefined;
  const lower = raw.toLowerCase();
  const available = getLanguages();
  if (lower in available) return lower;
  const mapped = LANGUAGE_ALIASES[lower];
  if (mapped && mapped in available) return mapped;
  return undefined;
};

export interface CodeBlockInit {
  id?: string;
  code?: string;
  children?: TCodeLineElement[];
  language?: string;
  style?: string;
  showLineNumbers?: boolean;
  wrapLongLines?: boolean;
  lineNbr?: number;
  highlightLines?: string;
  caption_title?: string;
  caption_description?: string;
  blockWidth?: string;
  align?: string;
  size?: string;
  styles?: {
    align?: string;
    size?: string;
  };
}

export interface MermaidBlockInit {
  id?: string;
  code?: string;
  children?: TCodeLineElement[];
  caption_title?: string;
  caption_description?: string;
  blockWidth?: string;
  align?: string;
  styles?: {
    align?: string;
  };
}

/** Builds a new native Plate `codeBlock` element with the add-on's defaults. */
export const createCodeBlockElement = (
  overrides: CodeBlockInit = {},
): TCodeBlockElement => {
  const { defaultLanguage, defaultStyle } = getDefaultCodeBlockOptions();
  const { code, children, ...rest } = overrides;
  return {
    type: CODE_BLOCK_TYPE,
    ...rest,
    language: rest.language ?? defaultLanguage,
    style: rest.style ?? defaultStyle,
    showLineNumbers:
      rest.showLineNumbers ?? CODE_BLOCK_DEFAULTS.showLineNumbers,
    wrapLongLines: rest.wrapLongLines ?? CODE_BLOCK_DEFAULTS.wrapLongLines,
    lineNbr: rest.lineNbr ?? CODE_BLOCK_DEFAULTS.lineNbr,
    blockWidth: rest.blockWidth ?? 'default',
    align: rest.align ?? rest.styles?.align ?? 'center',
    size: rest.size ?? rest.styles?.size ?? 'l',
    children: children?.length ? children : codeToLines(code ?? ''),
  };
};

/** Builds a new native Plate `mermaidBlock` element with defaults. */
export const createMermaidBlockElement = (
  overrides: MermaidBlockInit = {},
): TMermaidBlockElement => {
  const { code, children, ...rest } = overrides;
  return {
    type: MERMAID_BLOCK_TYPE,
    ...rest,
    blockWidth: rest.blockWidth ?? 'default',
    align: rest.align ?? rest.styles?.align ?? 'center',
    children: children?.length ? children : codeToLines(code ?? ''),
  };
};

/** Finds the enclosing `codeBlockLine` and its parent `codeBlock`/`mermaidBlock`. */
export const getCodeLineEntry = (
  editor: SlateEditor,
  at = editor.selection,
): {
  codeBlock: NodeEntry<TElement>;
  codeLine: NodeEntry<TElement>;
} | null => {
  if (!at) return null;
  const lineEntry = editor.api.above<TElement>({
    at,
    match: { type: CODE_LINE_TYPE },
  });
  if (!lineEntry) return null;
  const parentEntry = editor.api.parent<TElement>(lineEntry[1]);
  if (
    !parentEntry ||
    !ElementApi.isElement(parentEntry[0]) ||
    !CODE_CONTAINER_TYPES.includes(parentEntry[0].type)
  ) {
    return null;
  }
  return { codeBlock: parentEntry, codeLine: lineEntry };
};

export const isInCodeContainer = (editor: SlateEditor): boolean =>
  editor.api.some({
    match: { type: CODE_CONTAINER_TYPES },
  });

const isCodeContainerEmpty = (
  editor: SlateEditor,
  blockPath: Path,
): boolean => {
  const lines = Array.from(NodeApi.children(editor, blockPath));
  if (lines.length === 0) return true;
  if (lines.length > 1) return false;
  return NodeApi.string(lines[0][0]).length === 0;
};

const indentCodeLine = (
  editor: SlateEditor,
  codeLinePath: Path,
  indentDepth = 2,
) => {
  const codeLineStart = editor.api.start(codeLinePath);
  if (!codeLineStart) return;
  const indent = ' '.repeat(indentDepth);
  if (!editor.api.isExpanded() && editor.selection) {
    const range = editor.api.range(codeLineStart, editor.selection.anchor);
    if (range && NON_WHITESPACE_RE.test(editor.api.string(range))) {
      editor.tf.insertText(indent, { at: editor.selection });
      return;
    }
  }
  editor.tf.insertText(indent, { at: codeLineStart });
};

const deleteLeadingSpace = (editor: SlateEditor, codeLinePath: Path) => {
  const start = editor.api.start(codeLinePath);
  const after = start && editor.api.after(start);
  const range = start && after && editor.api.range(start, after);
  if (range && WHITESPACE_RE.test(editor.api.string(range))) {
    editor.tf.delete({ at: range });
    return true;
  }
  return false;
};

const outdentCodeLine = (editor: SlateEditor, codeLinePath: Path) => {
  if (deleteLeadingSpace(editor, codeLinePath)) {
    deleteLeadingSpace(editor, codeLinePath);
  }
};

/** Replaces all lines inside a code/mermaid block with new formatted source code. */
export const setBlockCode = (
  editor: SlateEditor,
  element: TElement,
  code: string,
): void => {
  const path = editor.api.findPath(element);
  if (!path) return;
  const oldCount = element.children.length;
  const nextLines = codeToLines(code);
  // Insert replacement lines before removing old ones so the parent element
  // never drops to 0 children (which causes Slate to auto-delete the block).
  editor.tf.withoutNormalizing(() => {
    editor.tf.insertNodes(nextLines, { at: [...path, oldCount] });
    for (let i = oldCount - 1; i >= 0; i -= 1) {
      editor.tf.removeNodes({ at: [...path, i] });
    }
  });
  resetCodeBlockDecorations(element);
  editor.api.redecorate();
};

/** Unwraps a `codeBlock` or `mermaidBlock` back into plain paragraphs. */
export const unwrapCodeContainer = (
  editor: SlateEditor,
  blockEntry: NodeEntry<TElement>,
): void => {
  const [blockNode, blockPath] = blockEntry;
  const defaultType = editor.getType(KEYS.p);
  editor.tf.withoutNormalizing(() => {
    const lines = Array.from(NodeApi.children(editor, blockPath));
    for (const [, linePath] of lines) {
      editor.tf.setNodes({ type: defaultType }, { at: linePath });
    }
    editor.tf.unwrapNodes({
      at: blockPath,
      match: { type: blockNode.type },
      split: true,
    });
  });
};

/** Exits a code/mermaid block into a new paragraph immediately after it. */
export const exitCodeContainer = (editor: SlateEditor): boolean => {
  const entry = getCodeLineEntry(editor);
  if (!entry) return false;
  const [, blockPath] = entry.codeBlock;
  const nextPath = PathApi.next(blockPath);
  editor.tf.withoutNormalizing(() => {
    editor.tf.insertNodes(
      editor.api.create.block({
        type: editor.getType(KEYS.p),
        children: [{ text: '' }],
      }),
      { at: nextPath },
    );
    const start = editor.api.start(nextPath);
    if (start) {
      editor.tf.select(start);
    }
  });
  return true;
};

/** Inserts a new `codeBlock` or `mermaidBlock` at the current selection (replacing empty paragraphs). */
export const insertCodeContainerAtSelection = (
  editor: SlateEditor,
  node: TCodeBlockElement | TMermaidBlockElement,
): void => {
  editor.tf.withoutNormalizing(() => {
    const codeEntry = getCodeLineEntry(editor);
    const current = codeEntry?.codeBlock ?? editor.api.block<TElement>();
    if (!current) {
      editor.tf.insertNodes(node, { select: true });
      return;
    }
    const [currentNode, currentPath] = current;
    const isEmptyParagraph =
      currentNode.type === editor.getType(KEYS.p) &&
      NodeApi.string(currentNode).trim() === '';

    if (isEmptyParagraph) {
      editor.tf.removeNodes({ at: currentPath });
      editor.tf.insertNodes(node, { at: currentPath });
      const start = editor.api.start([...currentPath, 0]);
      if (start) editor.tf.select(start);
    } else {
      const nextPath = PathApi.next(currentPath);
      editor.tf.insertNodes(node, { at: nextPath });
      const start = editor.api.start([...nextPath, 0]);
      if (start) editor.tf.select(start);
    }
  });
};

/** Inserts a `codeBlock` from slash menu or shortcut. */
export const insertPrismCodeBlock = (
  editor: SlateEditor,
  overrides?: Parameters<typeof createCodeBlockElement>[0],
): void => {
  insertCodeContainerAtSelection(editor, createCodeBlockElement(overrides));
};

/** Inserts a `mermaidBlock` from slash menu or shortcut. */
export const insertMermaidBlock = (
  editor: SlateEditor,
  overrides?: Parameters<typeof createMermaidBlockElement>[0],
): void => {
  insertCodeContainerAtSelection(editor, createMermaidBlockElement(overrides));
};

/** Toggles the current block between paragraph and `codeBlock`. */
export const togglePrismCodeBlock = (editor: SlateEditor): void => {
  const entry = getCodeLineEntry(editor);
  if (entry && entry.codeBlock[0].type === CODE_BLOCK_TYPE) {
    unwrapCodeContainer(editor, entry.codeBlock);
    return;
  }
  const current = editor.api.block<TElement>();
  const text = current ? NodeApi.string(current[0]) : '';
  if (current && current[0].type === editor.getType(KEYS.p)) {
    const [, path] = current;
    editor.tf.withoutNormalizing(() => {
      editor.tf.removeNodes({ at: path });
      editor.tf.insertNodes(createCodeBlockElement({ code: text }), {
        at: path,
      });
      const end = editor.api.end([...path, 0]);
      if (end) editor.tf.select(end);
    });
    return;
  }
  insertPrismCodeBlock(editor);
};

const tryConvertMarkdownFence = (editor: SlateEditor): boolean => {
  if (!editor.selection || !editor.api.isCollapsed()) return false;
  if (isInCodeContainer(editor)) return false;

  const block = editor.api.block<TElement>();
  if (!block) return false;
  const [node, path] = block;
  if (node.type !== editor.getType(KEYS.p)) return false;

  const text = NodeApi.string(node);
  const match = FENCE_RE.exec(text);
  if (!match) return false;

  const hint = match[1]?.toLowerCase();
  const targetNode =
    hint === 'mermaid'
      ? createMermaidBlockElement()
      : createCodeBlockElement({
          language: resolveLanguageAlias(hint),
        });

  editor.tf.withoutNormalizing(() => {
    editor.tf.removeNodes({ at: path });
    editor.tf.insertNodes(targetNode, { at: path });
    const start = editor.api.start([...path, 0]);
    if (start) editor.tf.select(start);
  });
  return true;
};

const grammarForNode = (node: TElement): unknown => {
  if (node.type === MERMAID_BLOCK_TYPE) {
    return getGrammar('mermaid');
  }
  const { defaultLanguage } = getDefaultCodeBlockOptions();
  const lang = (node as TCodeBlockElement).language ?? defaultLanguage;
  return getGrammar(lang);
};

/**
 * Shared Plate editor behavior for native `codeBlock` and `mermaidBlock`
 * elements: Prism decorations, Markdown ``` / ```lang / ```mermaid fences,
 * Tab indentation, Enter auto-indent, Backspace unwrap, Cmd+A block select,
 * and multi-line paste.
 */
export const withCodeBlockBehavior = ({
  editor,
  tf: {
    apply,
    deleteBackward,
    insertBreak,
    insertData,
    insertFragment,
    insertSoftBreak,
    insertText,
    normalizeNode,
    resetBlock,
    selectAll,
    tab,
  },
}: {
  editor: SlateEditor;
  tf: Pick<
    SlateEditor['tf'],
    | 'apply'
    | 'deleteBackward'
    | 'insertBreak'
    | 'insertData'
    | 'insertFragment'
    | 'insertSoftBreak'
    | 'insertText'
    | 'normalizeNode'
    | 'resetBlock'
    | 'selectAll'
    | 'tab'
  >;
}) => ({
  transforms: {
    apply(operation: Parameters<SlateEditor['tf']['apply']>[0]) {
      let shouldRedecorate = false;
      if (operation.type === 'set_node') {
        const entry = editor.api.node<TElement>(operation.path);
        const node = entry?.[0];
        if (node && CODE_CONTAINER_TYPES.includes(node.type)) {
          const props = operation.properties as Record<string, unknown>;
          const nextProps = operation.newProperties as Record<string, unknown>;
          if (
            ('language' in props || 'language' in nextProps) &&
            props.language !== nextProps.language
          ) {
            resetCodeBlockDecorations(node);
            shouldRedecorate = true;
          }
        }
      }
      apply(operation);
      if (shouldRedecorate) {
        editor.api.redecorate();
      }
    },

    insertText(text: string, options?: Parameters<typeof insertText>[1]) {
      if (text === ' ' && tryConvertMarkdownFence(editor)) {
        return;
      }
      insertText(text, options);
    },

    insertSoftBreak() {
      if (isInCodeContainer(editor)) {
        exitCodeContainer(editor);
        return;
      }
      insertSoftBreak();
    },

    insertBreak() {
      if (tryConvertMarkdownFence(editor)) {
        return;
      }
      const entry = getCodeLineEntry(editor);
      if (entry) {
        const [, linePath] = entry.codeLine;
        const indentDepth = editor.api
          .string(linePath)
          .search(NON_WHITESPACE_OR_END_RE);
        insertBreak();
        if (indentDepth > 0) {
          const nextEntry = getCodeLineEntry(editor);
          if (nextEntry) {
            indentCodeLine(editor, nextEntry.codeLine[1], indentDepth);
          }
        }
        return;
      }
      insertBreak();
    },

    deleteBackward(unit: Parameters<typeof deleteBackward>[0]) {
      if (editor.selection && !editor.api.isExpanded()) {
        const entry = getCodeLineEntry(editor);
        if (entry) {
          const [, blockPath] = entry.codeBlock;
          const [, linePath] = entry.codeLine;
          if (editor.api.isStart(editor.selection.anchor, linePath)) {
            const prevLine = editor.api.previous<TElement>({
              at: linePath,
              match: { type: CODE_LINE_TYPE },
            });
            const lineText = editor.api.string(linePath);
            if (!prevLine) {
              if (isCodeContainerEmpty(editor, blockPath)) {
                unwrapCodeContainer(editor, entry.codeBlock);
              }
              return;
            }
            if (lineText.length === 0) {
              const prevEnd = editor.api.end(prevLine[1]);
              editor.tf.removeNodes({ at: linePath });
              if (prevEnd) editor.tf.select(prevEnd);
              return;
            }
          }
        }
      }
      deleteBackward(unit);
    },

    resetBlock(options?: Parameters<typeof resetBlock>[0]) {
      const blockEntry = editor.api.block<TElement>({
        at: options?.at,
        match: { type: CODE_CONTAINER_TYPES },
      });
      if (blockEntry) {
        unwrapCodeContainer(editor, blockEntry);
        return;
      }
      return resetBlock(options);
    },

    selectAll() {
      const container = editor.api.above<TElement>({
        match: { type: CODE_CONTAINER_TYPES },
      });
      if (container) {
        if (!(
          editor.api.isAt({ start: true }) && editor.api.isAt({ end: true })
        )) {
          editor.tf.select(container[1]);
          return true;
        }
      }
      return selectAll();
    },

    tab(options: Parameters<typeof tab>[0]) {
      const lines = Array.from(
        editor.api.nodes<TElement>({ match: { type: CODE_LINE_TYPE } }),
      );
      if (lines.length > 0) {
        editor.tf.withoutNormalizing(() => {
          for (const [, linePath] of lines) {
            if (options?.reverse) {
              outdentCodeLine(editor, linePath);
            } else {
              indentCodeLine(editor, linePath);
            }
          }
        });
        return true;
      }
      return tab(options);
    },

    insertData(data: DataTransfer) {
      const text = data.getData('text/plain');
      const vscodeRaw = data.getData('vscode-editor-data');
      const inCode = getCodeLineEntry(editor);

      if (vscodeRaw && text) {
        try {
          const vscode = JSON.parse(vscodeRaw) as { mode?: string };
          const lines = text.replace(/\r\n?/g, '\n').split('\n');
          if (inCode) {
            if (lines[0]) editor.tf.insertText(lines[0]);
            if (lines.length > 1) {
              editor.tf.insertNodes(
                lines.slice(1).map((line) => ({
                  type: CODE_LINE_TYPE,
                  children: [{ text: line }],
                })),
              );
            }
            return;
          }
          const lang = resolveLanguageAlias(vscode.mode);
          insertPrismCodeBlock(editor, { code: text, language: lang });
          return;
        } catch {
          // Fall through to plain paste handling.
        }
      }

      if (inCode && text && text.includes('\n')) {
        const lines = text.replace(/\r\n?/g, '\n').split('\n');
        if (lines[0]) editor.tf.insertText(lines[0]);
        if (lines.length > 1) {
          editor.tf.insertNodes(
            lines.slice(1).map((line) => ({
              type: CODE_LINE_TYPE,
              children: [{ text: line }],
            })),
          );
        }
        return;
      }

      insertData(data);
    },

    insertFragment(fragment: Parameters<typeof insertFragment>[0]) {
      if (getCodeLineEntry(editor)) {
        const mapped = fragment.flatMap((node) => {
          if (
            ElementApi.isElement(node) &&
            CODE_CONTAINER_TYPES.includes(node.type)
          ) {
            return node.children;
          }
          return {
            type: CODE_LINE_TYPE,
            children: [{ text: NodeApi.string(node) }],
          };
        });
        return insertFragment(mapped as typeof fragment);
      }
      return insertFragment(fragment);
    },

    normalizeNode(entry: NodeEntry) {
      const [node, path] = entry;
      if (
        ElementApi.isElement(node) &&
        CODE_CONTAINER_TYPES.includes(node.type)
      ) {
        setCodeBlockDecorations(node, path, grammarForNode(node));
        for (const [child, childPath] of NodeApi.children(editor, path)) {
          if (ElementApi.isElement(child) && child.type !== CODE_LINE_TYPE) {
            editor.tf.setNodes({ type: CODE_LINE_TYPE }, { at: childPath });
            return;
          }
        }
      }
      normalizeNode(entry);
    },
  },
});
