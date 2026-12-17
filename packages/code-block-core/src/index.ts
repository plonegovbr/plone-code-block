// The Prism instance has to load before the languages and the plugins.
export { default as Prism } from './prism/prism';
export {
  DEFAULT_LANGUAGES,
  getGrammar,
  highlight,
  languages,
} from './prism/languages';
export { addLineMarkers } from './helpers/lineNumbers';
export {
  isHighlighted,
  parseHighlightLines,
  toDataLine,
} from './helpers/highlightLines';
export type { LineRange } from './helpers/highlightLines';
export { CODE_BLOCK_DEFAULTS, CODE_STYLES } from './helpers/styles';
export type { CodeStyle } from './helpers/styles';
export type {
  BlockStyles,
  CaptionedBlock,
  CodeBlockFields,
  CodeBlockLanguage,
  CodeBlockLanguages,
  GistBlockFields,
  MermaidBlockFields,
} from './types';
export { default as Caption } from './components/Caption';
export { default as Editor } from './components/Editor';
export { default as CodeEditor } from './components/CodeEditor';
export type { CodeEditorProps } from './components/CodeEditor';
export { default as SyntaxHighlighter } from './components/SyntaxHighlighter';
export type { SyntaxHighlighterProps } from './components/SyntaxHighlighter';
export { default as MermaidDiagram } from './components/MermaidDiagram';
export type { MermaidDiagramProps } from './components/MermaidDiagram';
export { default as CodeBlockContent } from './components/CodeBlockContent';
export type { CodeBlockContentProps } from './components/CodeBlockContent';
export { default as MermaidBlockContent } from './components/MermaidBlockContent';
export type { MermaidBlockContentProps } from './components/MermaidBlockContent';
export { default as GistBlockContent } from './components/GistBlockContent';
export type { GistBlockContentProps } from './components/GistBlockContent';
