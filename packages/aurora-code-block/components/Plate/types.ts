import type { TElement, TText } from 'platejs';

/** Native Plate element type for the Code block (replaces Plate's `code_block`). */
export const CODE_BLOCK_TYPE = 'codeBlock';

/** Native Plate element type for the Mermaid diagram block. */
export const MERMAID_BLOCK_TYPE = 'mermaidBlock';

/** Child line element inside `codeBlock` and `mermaidBlock`. */
export const CODE_LINE_TYPE = 'codeBlockLine';

/** Leaf decoration key for Prism syntax highlighting tokens. */
export const CODE_SYNTAX_TYPE = 'codeBlockSyntax';

export interface TCodeLineElement extends TElement {
  type: typeof CODE_LINE_TYPE;
  children: TText[];
}

export interface TCodeSyntaxLeaf extends TText {
  [CODE_SYNTAX_TYPE]?: true;
  className?: string;
}

export interface TCodeBlockElement extends TElement {
  type: typeof CODE_BLOCK_TYPE;
  language?: string;
  style?: string;
  showLineNumbers?: boolean;
  wrapLongLines?: boolean;
  lineNbr?: number;
  highlightLines?: string;
  caption_title?: string;
  caption_description?: string;
  blockWidth?: string;
  align?: string;
  size?: string;
  styles?: {
    align?: string;
    size?: string;
  };
  children: TCodeLineElement[];
}

export interface TMermaidBlockElement extends TElement {
  type: typeof MERMAID_BLOCK_TYPE;
  caption_title?: string;
  caption_description?: string;
  blockWidth?: string;
  align?: string;
  styles?: {
    align?: string;
  };
  children: TCodeLineElement[];
}
