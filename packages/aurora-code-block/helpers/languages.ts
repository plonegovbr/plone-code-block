import config from '@plone/registry';
import {
  CODE_BLOCK_DEFAULTS,
  getGrammar as getLanguageGrammar,
} from '@plonegovbr/code-block-core';
import type { CodeBlockLanguages } from '@plonegovbr/code-block-core';

export interface CodeBlockSettings {
  languages: CodeBlockLanguages;
  defaultLanguage?: string;
  defaultStyle?: string;
}

const getSettings = (): CodeBlockSettings | undefined =>
  config.settings?.codeBlock as CodeBlockSettings | undefined;

/** Languages registered in `config.settings.codeBlock`. */
export const getLanguages = (): CodeBlockLanguages =>
  getSettings()?.languages ?? {};

/** Default language and color style, overridable via `config.settings.codeBlock`. */
export const getDefaultCodeBlockOptions = (): {
  defaultLanguage: string;
  defaultStyle: string;
} => {
  const settings = getSettings();
  const blockConfig = (
    config.blocks?.blocksConfig as
      | Record<string, { defaultLanguage?: string; defaultStyle?: string }>
      | undefined
  )?.codeBlock;
  return {
    defaultLanguage:
      settings?.defaultLanguage ??
      blockConfig?.defaultLanguage ??
      CODE_BLOCK_DEFAULTS.language,
    defaultStyle:
      settings?.defaultStyle ??
      blockConfig?.defaultStyle ??
      CODE_BLOCK_DEFAULTS.style,
  };
};

/**
 * Grammar of a language registered in `config.settings.codeBlock`, or an empty
 * one, which is plain text, when there is none.
 */
export const getGrammar = (language?: string): unknown =>
  getLanguageGrammar(getLanguages(), language);
