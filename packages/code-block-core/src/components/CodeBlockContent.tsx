import Caption from './Caption';
import SyntaxHighlighter from './SyntaxHighlighter';
import { DEFAULT_LANGUAGES, getGrammar } from '../prism/languages';
import { CODE_BLOCK_DEFAULTS } from '../helpers/styles';
import type { CodeBlockFields, CodeBlockLanguages } from '../types';

export interface CodeBlockContentProps extends Omit<CodeBlockFields, 'styles'> {
  /** The languages the block knows, by id. */
  languages?: CodeBlockLanguages;
}

/**
 * The published Code block, without its layout: the highlighted code in its
 * color style, and the caption. Renders nothing without code.
 */
const CodeBlockContent = (props: CodeBlockContentProps) => {
  // The same defaults as the settings form, for data that skipped it.
  const {
    code,
    language = CODE_BLOCK_DEFAULTS.language,
    style = CODE_BLOCK_DEFAULTS.style,
    showLineNumbers = CODE_BLOCK_DEFAULTS.showLineNumbers,
    wrapLongLines = CODE_BLOCK_DEFAULTS.wrapLongLines,
    lineNbr = CODE_BLOCK_DEFAULTS.lineNbr,
    highlightLines,
    caption_title,
    caption_description,
    languages = DEFAULT_LANGUAGES,
  } = props;
  if (!code) {
    return null;
  }
  const className = `code-block-wrapper ${style}${wrapLongLines ? ' wrapLongLines' : ''}`;

  return (
    <>
      <div className={className}>
        <SyntaxHighlighter
          code={code}
          language={language}
          grammar={getGrammar(languages, language)}
          showLineNumbers={showLineNumbers}
          lineNbr={lineNbr}
          highlightLines={highlightLines}
        />
      </div>
      {caption_title && (
        <Caption title={caption_title} description={caption_description} />
      )}
    </>
  );
};

export default CodeBlockContent;
