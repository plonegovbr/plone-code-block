import config from '@plone/registry';
import { getGrammar as getLanguageGrammar } from '@plonegovbr/code-block-core';
import type { CodeBlockLanguages } from '@plonegovbr/code-block-core';

export interface CodeBlockSettings {
  languages: CodeBlockLanguages;
}

/** Languages registered in `config.settings.codeBlock`. */
export const getLanguages = (): CodeBlockLanguages =>
  (config.settings?.codeBlock as CodeBlockSettings | undefined)?.languages ??
  {};

/**
 * Grammar of a language registered in `config.settings.codeBlock`, or an empty
 * one, which is plain text, when there is none.
 */
export const getGrammar = (language?: string): unknown =>
  getLanguageGrammar(getLanguages(), language);
