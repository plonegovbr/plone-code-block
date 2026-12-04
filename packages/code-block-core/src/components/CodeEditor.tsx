import type { CSSProperties } from 'react';
import { highlight } from '../prism/languages';
import { addLineMarkers } from '../helpers/lineNumbers';
import Editor from './Editor';

const PLAIN = {};
const PADDING = { top: 10, right: 10, bottom: 10, left: 10 };
const PADDING_WITH_NUMBERS = { ...PADDING, left: '3.8em' };

export interface CodeEditorProps {
  /** The code. */
  value: string;
  /** Called with the code as it is typed. */
  onValueChange: (value: string) => void;
  /** Id of the language, the `language-*` class of the code. */
  language: string;
  /** Grammar of the language. Without one, the code is plain text. */
  grammar?: unknown;
  /** The color style, `dark` or `light`. */
  codeStyle?: string;
  /** Numbers the lines. */
  showLineNumbers?: boolean;
  /** Number of the first line. */
  lineNbr?: number;
  /** Id of the text area, for a label. */
  textareaId?: string;
  /** Accessible name of the text area. */
  'aria-label'?: string;
  placeholder?: string;
  readOnly?: boolean;
}

/**
 * Editor of the code of a block: a text area over the code highlighted as it is
 * typed, in the style and with the line numbers of the published block.
 */
const CodeEditor = (props: CodeEditorProps) => {
  const {
    value,
    onValueChange,
    language,
    grammar = PLAIN,
    codeStyle = 'dark',
    showLineNumbers = false,
    lineNbr = 1,
    textareaId,
    placeholder,
    readOnly,
  } = props;
  const style: CSSProperties | undefined = showLineNumbers
    ? { counterReset: `linenumber ${lineNbr - 1}` }
    : undefined;

  return (
    <div className={`code-block-wrapper edit ${codeStyle}`}>
      <Editor
        value={value}
        onValueChange={onValueChange}
        highlight={(code) => {
          const html = highlight(code, grammar);
          return showLineNumbers ? addLineMarkers(html) : html;
        }}
        padding={showLineNumbers ? PADDING_WITH_NUMBERS : PADDING}
        preClassName={`code-block-wrapper ${codeStyle} language-${language}`}
        style={style}
        textareaId={textareaId}
        textareaAriaLabel={props['aria-label']}
        placeholder={placeholder}
        readOnly={readOnly}
      />
    </div>
  );
};

export default CodeEditor;
