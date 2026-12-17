export interface CodeBlockLanguage {
  /** Friendly name of the language, shown in the block settings. */
  label: string;
  /** The grammar, from a `prismjs` language component. */
  language: unknown;
}

/** Languages by the id saved in the Code block's `language` field. */
export type CodeBlockLanguages = Record<string, CodeBlockLanguage>;

/** Values stored by the styling fields of a Volto block. */
export interface BlockStyles {
  align?: string;
  size?: string;
}

/** Caption and styling fields shared by all the blocks. */
export interface CaptionedBlock {
  caption_title?: string;
  caption_description?: string;
  styles?: BlockStyles;
}

/** The data of the Code block (`codeBlock`). */
export interface CodeBlockFields extends CaptionedBlock {
  code?: string;
  language?: string;
  style?: string;
  showLineNumbers?: boolean;
  wrapLongLines?: boolean;
  lineNbr?: number;
  /** Lines to highlight, in Prism's `data-line` syntax, such as `1-2, 5`. */
  highlightLines?: string;
}

/** The data of the Mermaid block (`mermaidBlock`). */
export interface MermaidBlockFields extends CaptionedBlock {
  code?: string;
  style?: string;
}

/** The data of the Gist block (`gistBlock`). */
export interface GistBlockFields extends CaptionedBlock {
  gistId?: string;
  file?: string;
}
