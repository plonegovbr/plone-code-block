import type { ConfigType } from '@plone/registry';
import installBlocks from './config/blocks';
import installSettings from './config/settings';

// The Prism languages, to add one to `config.settings.codeBlock.languages`.
export { languages } from '@plonegovbr/code-block-core';
export type { CodeBlockSettings } from './helpers/languages';

/**
 * Plone Aurora add-on with the Code (`codeBlock`), Mermaid diagram
 * (`mermaidBlock`) and GitHub Gist (`gistBlock`) blocks. Their data is the
 * same as in `@plonegovbr/volto-code-block`, so the content of a Volto site
 * shows as it is.
 */
export default function install(config: ConfigType) {
  installSettings(config);
  installBlocks(config);

  return config;
}
