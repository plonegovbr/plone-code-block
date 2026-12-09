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
    { category: string }
  >;
  plateBlocksConfig[CODE_BLOCK_TYPE] = { category: 'common' };
  plateBlocksConfig[MERMAID_BLOCK_TYPE] = { category: 'common' };
  config.blocks.plateBlocksConfig =
    plateBlocksConfig as typeof config.blocks.plateBlocksConfig;

  return config;
}
