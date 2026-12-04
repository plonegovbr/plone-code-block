import { useEffect, useRef } from 'react';
import Prism from '../prism/prism';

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
}

// One object, so that a missing grammar does not highlight on every render.
const PLAIN = {};

/**
 * Code highlighted by Prism, with a button that copies it and, optionally,
 * line numbers.
 */
const SyntaxHighlighter = (props: SyntaxHighlighterProps) => {
  const { code, language, grammar = PLAIN, showLineNumbers, lineNbr } = props;
  const className = `language-${language}${showLineNumbers ? ' line-numbers' : ''}`;
  const preRef = useRef<HTMLPreElement>(null);
  const codeRef = useRef<HTMLElement>(null);
  useEffect(() => {
    // Prism looks the grammar up by the `language-*` class of the code.
    Prism.languages[language] = grammar;
    if (codeRef.current) {
      Prism.highlightElement(codeRef.current);
    }
  }, [language, grammar]);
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
    <pre ref={preRef} className={className} data-start={lineNbr}>
      <code ref={codeRef} data-prismjs-copy-timeout="300">
        {code}
      </code>
    </pre>
  );
};

export default SyntaxHighlighter;
