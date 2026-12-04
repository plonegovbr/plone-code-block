/** The color styles of the Code block, by the id saved in its `style` field. */
export const CODE_STYLES = ['dark', 'light'] as const;

export type CodeStyle = (typeof CODE_STYLES)[number];

/** The Code block's defaults, for data that skipped the settings form. */
export const CODE_BLOCK_DEFAULTS = {
  language: 'python',
  style: 'dark' as CodeStyle,
  showLineNumbers: true,
  wrapLongLines: true,
  lineNbr: 1,
};
