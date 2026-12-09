import type { ConfigType } from '@plone/registry';
import {
  CODE_BLOCK_DEFAULTS,
  DEFAULT_LANGUAGES,
} from '@plonegovbr/code-block-core';

export default function install(config: ConfigType) {
  config.settings.codeBlock = {
    // A copy, so that a project can add and remove languages.
    languages: { ...DEFAULT_LANGUAGES },
    defaultLanguage: CODE_BLOCK_DEFAULTS.language,
    defaultStyle: CODE_BLOCK_DEFAULTS.style,
  };

  return config;
}
