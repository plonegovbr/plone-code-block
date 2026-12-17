// It has to be the first one: the components below register their grammars in
// the global `Prism`, and loading this module is what sets it to this instance.
import Prism from './prism';

import 'prismjs/components/prism-bash';
import 'prismjs/components/prism-clike';
import 'prismjs/components/prism-css';
import 'prismjs/components/prism-docker';
import 'prismjs/components/prism-javascript';
import 'prismjs/components/prism-typescript';
import 'prismjs/components/prism-json';
import 'prismjs/components/prism-less';
import 'prismjs/components/prism-markup';
import 'prismjs/components/prism-mermaid';
import 'prismjs/components/prism-nginx';
import 'prismjs/components/prism-python';
import 'prismjs/components/prism-scss';
import 'prismjs/components/prism-toml';
import 'prismjs/components/prism-yaml';
// They have to be the last ones (at least after markup)
import 'prismjs/components/prism-jsx';
import 'prismjs/components/prism-tsx';
// The Line Highlight plugin comes after the languages: it draws the lines that
// a `pre` asks for with `data-line`.
import 'prismjs/plugins/line-highlight/prism-line-highlight';

import type { CodeBlockLanguage, CodeBlockLanguages } from '../types';

/** The grammars of the Prism instance, by language id. */
export const { languages } = Prism;

const language = (label: string, grammar: unknown): CodeBlockLanguage => ({
  label,
  language: grammar,
});

/**
 * The languages of the Code block, by the id saved in its `language` field.
 *
 * A host adds its own with a Prism language component, which registers its
 * grammar in `languages`:
 *
 * ```ts
 * import 'prismjs/components/prism-rust';
 * import { languages } from '@plonegovbr/code-block-core';
 *
 * codeBlockLanguages.rust = { label: 'Rust', language: languages.rust };
 * ```
 */
export const DEFAULT_LANGUAGES: CodeBlockLanguages = {
  plain: language('Plaintext', languages.plain),
  bash: language('Bash', languages.bash),
  css: language('CSS', languages.css),
  dockerfile: language('Dockerfile', languages.dockerfile),
  javascript: language('JavaScript', languages.js),
  typescript: language('TypeScript', languages.ts),
  jsx: language('JSX', languages.jsx),
  tsx: language('TSX', languages.tsx),
  json: language('JSON', languages.json),
  less: language('LESS', languages.less),
  // No grammar: Markdown is shown as plain text.
  markdown: language('Markdown', languages.markdown),
  mermaid: language('Mermaid', languages.mermaid),
  nginx: language('nginx', languages.nginx),
  python: language('Python', languages.python),
  scss: language('SCSS', languages.scss),
  toml: language('TOML', languages.toml),
  yaml: language('Yaml', languages.yaml),
  xml: language('XML', languages.xml),
};

/**
 * Grammar of a language, or an empty one, which is plain text, when there is
 * none: a language can be unset or unknown in data that did not come from the
 * sidebar form, a project can remove languages, and Prism throws without a
 * grammar.
 */
export const getGrammar = (
  available: CodeBlockLanguages,
  language?: string,
): unknown => available[language as string]?.language ?? {};

/** Highlights code with a grammar, as HTML. */
export const highlight = (code: string, grammar: unknown): string =>
  Prism.highlight(code, grammar);
