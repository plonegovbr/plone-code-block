import type { ConfigType } from '@plone/registry';
import { DEFAULT_LANGUAGES, languages } from '@plonegovbr/code-block-core';

/** The grammars of the Prism instance of the blocks, by language id. */
export { languages };

export default function install(config: ConfigType) {
  config.settings.codeBlock = {
    // A copy, so that a project can add and remove languages.
    languages: { ...DEFAULT_LANGUAGES },
  };

  return config;
}
