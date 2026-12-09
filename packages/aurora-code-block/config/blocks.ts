import type { ConfigType } from '@plone/registry';
import type { BlockConfigBase } from '@plone/types';
import GistBlockInfo from '../components/Blocks/Gist';
import { CODE_BLOCK_TYPE, MERMAID_BLOCK_TYPE } from '../components/Plate/types';

export default function install(config: ConfigType) {
  // Gist stays a void Plone block (an external iframe embed with no inline
  // text editing); Code and Mermaid are native Plate elements registered via
  // `config/plate-editor.tsx` and `config/plate-renderer.tsx`.
  config.blocks.blocksConfig.gistBlock =
    GistBlockInfo as unknown as BlockConfigBase;

  const plateBlocksConfig = (config.blocks.plateBlocksConfig ?? {}) as Record<
    string,
    { category: string; blockWidth?: { defaultWidth?: string } }
  >;
  // A native Plate block only takes the widths it declares: without a
  // `blockWidth`, the editor turns any width back into the default one. With a
  // default width and no list of its own, the block takes every width of the
  // site, from `config.blocks.widths`.
  const blockWidth = { defaultWidth: 'default' };
  plateBlocksConfig[CODE_BLOCK_TYPE] = { category: 'common', blockWidth };
  plateBlocksConfig[MERMAID_BLOCK_TYPE] = { category: 'common', blockWidth };
  config.blocks.plateBlocksConfig =
    plateBlocksConfig as typeof config.blocks.plateBlocksConfig;

  return config;
}
