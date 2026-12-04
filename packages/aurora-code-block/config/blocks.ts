import type { ConfigType } from '@plone/registry';
import type { BlockConfigBase } from '@plone/types';
import CodeBlockInfo from '../components/Blocks/Code';
import GistBlockInfo from '../components/Blocks/Gist';
import MermaidBlockInfo from '../components/Blocks/Mermaid';

export default function install(config: ConfigType) {
  config.blocks.blocksConfig.codeBlock =
    CodeBlockInfo as unknown as BlockConfigBase;
  config.blocks.blocksConfig.mermaidBlock =
    MermaidBlockInfo as unknown as BlockConfigBase;
  config.blocks.blocksConfig.gistBlock =
    GistBlockInfo as unknown as BlockConfigBase;

  return config;
}
