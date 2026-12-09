import { AutomatedcontentIcon, CodeIcon } from '@plone/icons';
import type { PlateEditorExtension } from '@plone/plate/extensions';
import { KEYS } from 'platejs';
import { enhanceEditorPlugins } from '../components/Plate/codeBlockKit';
import {
  insertMermaidBlock,
  insertPrismCodeBlock,
} from '../components/Plate/codeBlockTransforms';
import { CODE_BLOCK_TYPE, MERMAID_BLOCK_TYPE } from '../components/Plate/types';

/**
 * Plate editor extension collected by Plone Aurora's `somersault-editor`
 * preset: replaces core Plate's lowlight `code_block` with our Prism-backed
 * `codeBlock` and registers `mermaidBlock` as a native Plate block.
 */
const extension: PlateEditorExtension = {
  plugins: enhanceEditorPlugins,
  slashMenu: {
    extendGroups: (groups, _editor, { t }) => {
      const codeItem = {
        icon: <CodeIcon />,
        keywords: ['code', 'snippet', '```'],
        label:
          t?.('codeBlock.slashCodeBlock', { defaultValue: 'Code Block' }) ??
          'Code Block',
        value: CODE_BLOCK_TYPE,
        onSelect: (editor: Parameters<typeof insertPrismCodeBlock>[0]) => {
          insertPrismCodeBlock(editor);
        },
      };

      const mermaidItem = {
        icon: <AutomatedcontentIcon />,
        keywords: ['mermaid', 'diagram', 'flowchart', '```mermaid'],
        label:
          t?.('codeBlock.slashMermaidBlock', {
            defaultValue: 'Mermaid Diagram',
          }) ?? 'Mermaid Diagram',
        value: MERMAID_BLOCK_TYPE,
        onSelect: (editor: Parameters<typeof insertMermaidBlock>[0]) => {
          insertMermaidBlock(editor);
        },
      };

      let inserted = false;
      const updated = groups.map((group) => {
        if (group.group !== 'Text blocks') {
          return {
            ...group,
            items: group.items.filter((item) => item.value !== KEYS.codeBlock),
          };
        }

        const nextItems: typeof group.items = [];
        for (const item of group.items) {
          if (item.value === KEYS.codeBlock) {
            nextItems.push(codeItem, mermaidItem);
            inserted = true;
          } else if (
            item.value !== CODE_BLOCK_TYPE &&
            item.value !== MERMAID_BLOCK_TYPE
          ) {
            nextItems.push(item);
          }
        }
        if (!inserted) {
          nextItems.push(codeItem, mermaidItem);
          inserted = true;
        }
        return { ...group, items: nextItems };
      });

      if (!inserted) {
        return [
          ...updated,
          { group: 'Text blocks', items: [codeItem, mermaidItem] },
        ];
      }
      return updated;
    },
  },
};

export default extension;
