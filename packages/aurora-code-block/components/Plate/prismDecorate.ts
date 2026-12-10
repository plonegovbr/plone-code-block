import { Prism } from '@plonegovbr/code-block-core';
import {
  NodeApi,
  type DecoratedRange,
  type Path,
  type SlateEditor,
  type TElement,
} from 'platejs';
import { CODE_LINE_TYPE, CODE_SYNTAX_TYPE } from './types';

type PrismToken = {
  type: string;
  content: PrismTokenStream;
  alias?: string | string[];
};

type PrismTokenStream = string | PrismToken | PrismTokenStream[];

interface FlatToken {
  classes: string[];
  text: string;
}

interface LineToken {
  classes: string[];
  content: string;
}

const isPrismToken = (value: unknown): value is PrismToken =>
  typeof value === 'object' &&
  value !== null &&
  'type' in value &&
  'content' in value;

const tokenClasses = (token: PrismToken): string[] => {
  const classes = ['token', token.type];
  if (Array.isArray(token.alias)) {
    classes.push(...token.alias);
  } else if (typeof token.alias === 'string') {
    classes.push(token.alias);
  }
  return classes;
};

const flattenTokens = (
  stream: PrismTokenStream,
  inherited: string[] = [],
  out: FlatToken[] = [],
): FlatToken[] => {
  if (typeof stream === 'string') {
    if (stream.length > 0) {
      out.push({ classes: inherited, text: stream });
    }
    return out;
  }

  if (Array.isArray(stream)) {
    for (const item of stream) {
      flattenTokens(item, inherited, out);
    }
    return out;
  }

  if (isPrismToken(stream)) {
    const classes = [...inherited, ...tokenClasses(stream)];
    flattenTokens(stream.content, classes, out);
  }

  return out;
};

const splitTokensByLine = (tokens: FlatToken[]): LineToken[][] => {
  const lines: LineToken[][] = [[]];
  let currentLine = lines[0];

  for (const token of tokens) {
    const parts = token.text.split('\n');
    for (let i = 0; i < parts.length; i += 1) {
      const content = parts[i];
      if (content) {
        currentLine.push({ classes: token.classes, content });
      }
      if (i < parts.length - 1) {
        currentLine = [];
        lines.push(currentLine);
      }
    }
  }

  return lines;
};

/**
 * Tokenizes source code with Prism into per-line token slices suitable for
 * Slate leaf decorations. Works identically on SSR and in the browser.
 */
export const tokenizeWithPrism = (
  code: string,
  grammar: unknown,
): LineToken[][] => {
  if (!code || !grammar || typeof grammar !== 'object') {
    return [];
  }
  if (Object.keys(grammar as Record<string, unknown>).length === 0) {
    return [];
  }

  const raw = Prism.tokenize(code, grammar) as PrismTokenStream;
  return splitTokensByLine(flattenTokens(raw));
};

const LINE_DECORATIONS = new WeakMap<TElement, DecoratedRange[]>();

export const resetCodeBlockDecorations = (block: TElement): void => {
  for (const child of block.children) {
    if (child && typeof child === 'object' && 'type' in child) {
      LINE_DECORATIONS.delete(child as TElement);
    }
  }
};

export const setCodeBlockDecorations = (
  block: TElement,
  blockPath: Path,
  grammar: unknown,
): void => {
  const lines = block.children.filter(
    (child): child is TElement =>
      typeof child === 'object' && child !== null && 'type' in child,
  );
  const code = lines.map((line) => NodeApi.string(line)).join('\n');
  const tokenizedLines = tokenizeWithPrism(code, grammar);

  for (let index = 0; index < lines.length; index += 1) {
    const lineNode = lines[index];
    const lineTokens = tokenizedLines[index] ?? [];
    const ranges: DecoratedRange[] = [];
    let offset = 0;

    for (const token of lineTokens) {
      const end = offset + token.content.length;
      if (token.classes.length > 0 && end > offset) {
        ranges.push({
          anchor: { path: [...blockPath, index, 0], offset },
          focus: { path: [...blockPath, index, 0], offset: end },
          className: token.classes.join(' '),
          [CODE_SYNTAX_TYPE]: true,
        } as DecoratedRange);
      }
      offset = end;
    }

    LINE_DECORATIONS.set(lineNode, ranges);
  }
};

/**
 * Computes or retrieves cached Prism decorations for a Plate code container
 * (`codeBlock` or `mermaidBlock`) and its `codeBlockLine` children.
 */
export const decorateWithPrism = (
  _editor: SlateEditor,
  entry: [TElement, Path],
  containerType: string,
  resolveGrammar: (block: TElement) => unknown,
): DecoratedRange[] => {
  const [node, path] = entry;
  if (node.type === containerType) {
    const firstChild = node.children[0] as TElement | undefined;
    if (!firstChild || !LINE_DECORATIONS.has(firstChild)) {
      setCodeBlockDecorations(node, path, resolveGrammar(node));
    }
    return [];
  }
  if (node.type === CODE_LINE_TYPE) {
    return LINE_DECORATIONS.get(node) ?? [];
  }
  return [];
};
