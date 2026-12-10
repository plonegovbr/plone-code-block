import * as React from 'react';
import { createPortal } from 'react-dom';
import BlockSettingsForm from '@plone/cmsui/components/BlockEditor/BlockSettingsForm';
import {
  BlockSelectionPlugin,
  createPlatePlugin,
  ElementApi,
  useEditorRef,
  useEditorSelector,
} from '@plone/plate/components/editor';
import { PLONE_BLOCK_TYPE } from '@plone/helpers';
import type { BlockConfigBase } from '@plone/types';
import type { Path, SlateEditor, TElement } from 'platejs';
import { CodeBlockSchema } from '../Blocks/Code/schema';
import { MermaidBlockSchema } from '../Blocks/Mermaid/schema';
import { CODE_BLOCK_TYPE, MERMAID_BLOCK_TYPE } from './types';

type SelectedPlateCodeBlock = {
  key: string;
  path: Path;
  data: Record<string, unknown> & { '@type': string };
  schema: BlockConfigBase['blockSchema'];
};

const SCHEMAS: Record<string, BlockConfigBase['blockSchema']> = {
  [CODE_BLOCK_TYPE]: CodeBlockSchema,
  [MERMAID_BLOCK_TYPE]: MermaidBlockSchema,
};

const isManagedElement = (node: unknown): boolean =>
  ElementApi.isElement(node) && node.type in SCHEMAS;

const getExplicitBlockSelection = (editor: SlateEditor): [TElement, Path][] =>
  (
    editor.getApi(BlockSelectionPlugin) as {
      blockSelection?: {
        getNodes?: (opts: {
          selectionFallback?: boolean;
          sort?: boolean;
        }) => [TElement, Path][];
      };
    }
  )?.blockSelection?.getNodes?.({
    selectionFallback: false,
    sort: true,
  }) ?? [];

const resolveActiveElement = (
  editor: SlateEditor,
): { entry: [TElement, Path] | null; insideOtherBlock: boolean } => {
  if (typeof document === 'undefined') {
    return { entry: null, insideOtherBlock: false };
  }
  const active = document.activeElement as HTMLElement | null;
  const el = active?.closest?.('[data-slate-node="element"]');
  if (!el) return { entry: null, insideOtherBlock: false };

  try {
    const node = (
      editor.api as unknown as { toSlateNode?: (dom: Element) => unknown }
    ).toSlateNode?.(el);
    if (!node || !ElementApi.isElement(node)) {
      return { entry: null, insideOtherBlock: false };
    }
    const element = node as TElement;
    const path = editor.api.findPath(element);
    if (!path) return { entry: null, insideOtherBlock: false };
    if (isManagedElement(element)) {
      return { entry: [element, path], insideOtherBlock: false };
    }
    const above = editor.api.above<TElement>({
      at: path,
      match: isManagedElement,
    });
    if (above) {
      return { entry: [above[0], above[1]], insideOtherBlock: false };
    }
    if (element.type === PLONE_BLOCK_TYPE) {
      return { entry: null, insideOtherBlock: true };
    }
    return { entry: null, insideOtherBlock: false };
  } catch {
    return { entry: null, insideOtherBlock: false };
  }
};

const getFromSelection = (editor: SlateEditor): [TElement, Path] | null => {
  if (!editor.selection) return null;
  const above = editor.api.above<TElement>({
    at: editor.selection,
    match: isManagedElement,
  });
  return above ? [above[0], above[1]] : null;
};

const getSelectedCodeOrMermaid = (
  editor: SlateEditor,
): SelectedPlateCodeBlock | null => {
  const blockSelected = getExplicitBlockSelection(editor);
  let entry: [TElement, Path] | null = null;

  if (blockSelected.length > 0) {
    for (let i = blockSelected.length - 1; i >= 0; i -= 1) {
      const [node, path] = blockSelected[i];
      if (isManagedElement(node)) {
        entry = [node, path];
        break;
      }
    }
    // Another block (e.g. a ploneBlock handled by cmsui's SidebarPlugin) is
    // explicitly selected: yield #sidebar to it instead of falling back to a
    // stale Slate text selection.
    if (!entry) return null;
  } else {
    const active = resolveActiveElement(editor);
    if (active.insideOtherBlock) return null;
    entry = active.entry ?? getFromSelection(editor);
  }
  if (!entry) return null;

  const [node, path] = entry;
  const schema = SCHEMAS[node.type];
  if (!schema) return null;

  const data = { ...node } as Record<string, unknown>;
  delete data.id;
  delete data.type;
  delete data.children;

  return {
    key: `${node.type}-${path.join('-')}`,
    path,
    data: {
      ...data,
      '@type': node.type,
    },
    schema,
  };
};

function CodeBlockSidebarAfterEditable() {
  const editor = useEditorRef();
  const selected = useEditorSelector(getSelectedCodeOrMermaid, []);

  const onFormDataChange = React.useCallback(
    (next: Record<string, unknown>) => {
      if (!selected) return;
      const patch = { ...next };
      delete patch.id;
      delete patch.type;
      delete patch.children;
      delete patch['@type'];
      editor.tf.setNodes(patch as Partial<TElement>, { at: selected.path });
    },
    [editor, selected],
  );

  const sidebar =
    typeof document === 'undefined' ? null : document.getElementById('sidebar');

  if (!sidebar || !selected) return null;

  return createPortal(
    <BlockSettingsForm
      key={selected.key}
      schema={selected.schema}
      formData={selected.data}
      onFormDataChange={onFormDataChange}
    />,
    sidebar,
  );
}

/**
 * Portals Aurora's `BlockSettingsForm` into `#sidebar` whenever a native Plate
 * `codeBlock` or `mermaidBlock` element is focused or selected, keeping full
 * sidebar settings (starting line number, caption, alignment, size, block
 * width) in sync with the inline block toolbar.
 */
export const CodeBlockSidebarPlugin = createPlatePlugin({
  key: 'aurora-code-block-sidebar',
  render: {
    afterEditable: CodeBlockSidebarAfterEditable,
  },
});
