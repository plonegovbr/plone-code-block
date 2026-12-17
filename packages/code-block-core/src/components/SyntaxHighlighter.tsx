import { type CSSProperties, useEffect, useMemo, useRef } from 'react';
import Prism, { highlightElement } from '../prism/prism';
import { highlight } from '../prism/languages';
import { parseHighlightLines, toDataLine } from '../helpers/highlightLines';

import 'prismjs/plugins/toolbar/prism-toolbar';
import 'prismjs/plugins/copy-to-clipboard/prism-copy-to-clipboard';
import 'prismjs/plugins/line-numbers/prism-line-numbers';

export interface SyntaxHighlighterProps {
  /** The code to show. */
  code: string;
  /** Id of the language, the `language-*` class of the code. */
  language: string;
  /** Grammar of the language. Without one, the code is plain text. */
  grammar?: unknown;
  /** Numbers the lines. */
  showLineNumbers?: boolean;
  /** Number of the first line. */
  lineNbr?: number;
  /** Lines to highlight, in Prism's `data-line` syntax: `1-2, 5`. */
  highlightLines?: string;
}

// One object, so that a missing grammar does not highlight on every render.
const PLAIN = {};

// Matches Prism's line-numbers plugin: a trailing newline does not start an
// extra numbered line.
const NEW_LINE_EXP = /\n(?!$)/g;

/**
 * Code highlighted by Prism, with a button that copies it and, optionally,
 * line numbers. Highlights synchronously during render so SSR HTML already
 * carries tokens and line numbers without waiting for hydration.
 */
const SyntaxHighlighter = (props: SyntaxHighlighterProps) => {
  const {
    code,
    language,
    grammar = PLAIN,
    showLineNumbers,
    lineNbr,
    highlightLines,
  } = props;
  const className = `language-${language}${showLineNumbers ? ' line-numbers' : ''}`;
  const preRef = useRef<HTMLPreElement>(null);
  const codeRef = useRef<HTMLElement>(null);

  const html = useMemo(() => {
    const highlighted = highlight(code, grammar);
    if (!showLineNumbers || !code) {
      return highlighted;
    }
    const lineCount = (code.match(NEW_LINE_EXP)?.length ?? 0) + 1;
    const rows = '<span></span>'.repeat(lineCount);
    return `${highlighted}<span aria-hidden="true" class="line-numbers-rows">${rows}</span>`;
  }, [code, grammar, showLineNumbers]);

  // The line-highlight plugin of Prism reads the lines and the number of the
  // first line from the `pre`: `data-line-offset` is the number before it.
  const dataLine = toDataLine(parseHighlightLines(highlightLines));
  const dataLineOffset = dataLine ? (lineNbr ?? 1) - 1 : undefined;

  const style: CSSProperties | undefined =
    showLineNumbers && lineNbr !== undefined
      ? { counterReset: `linenumber ${lineNbr - 1}` }
      : undefined;

  useEffect(() => {
    // Prism looks the grammar up by the `language-*` class of the code.
    Prism.languages[language] = grammar;
    if (codeRef.current) {
      // Drops the highlight of the previous lines, which Prism only removes
      // while the `pre` still asks for one.
      preRef.current
        ?.querySelectorAll('.line-highlight')
        .forEach((line) => line.remove());
      // Attaches the copy-to-clipboard toolbar and measures wrapped lines for
      // the line-numbers gutter. Also draws the lines to highlight.
      highlightElement(codeRef.current);
    }
  }, [code, language, grammar, showLineNumbers, lineNbr, dataLine]);
  // Prism measures the lines when it highlights, and a `pre` that is not
  // displayed yet, as in a closed accordion panel, measures 0.
  useEffect(() => {
    const pre = preRef.current;
    if (!pre || !showLineNumbers || typeof ResizeObserver === 'undefined') {
      return;
    }
    const observer = new ResizeObserver(() => {
      if (pre.offsetHeight > 0) {
        Prism.plugins.lineNumbers.resize(pre);
      }
    });
    observer.observe(pre);
    return () => observer.disconnect();
  }, [showLineNumbers]);
  return (
    <pre
      ref={preRef}
      className={className}
      data-start={lineNbr}
      data-line={dataLine}
      data-line-offset={dataLineOffset}
      style={style}
    >
      <code
        ref={codeRef}
        className={`language-${language}`}
        data-prismjs-copy-timeout="300"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </pre>
  );
};

export default SyntaxHighlighter;
