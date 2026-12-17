import { createContext, useContext, type ReactNode } from 'react';
import {
  isHighlighted,
  parseHighlightLines,
  type LineRange,
} from '@plonegovbr/code-block-core';
import type { TCodeLineElement } from './types';

interface LinesHighlight {
  /** The ranges to highlight, as the reader numbers the lines. */
  ranges: LineRange[];
  /** Number of the first line. */
  first: number;
  /** The lines of the block, in order. */
  lines: TCodeLineElement[];
}

const LinesHighlightContext = createContext<LinesHighlight | null>(null);

/**
 * Gives the lines of a code block the lines to highlight. Each line is a Slate
 * element of its own, so a highlight is a class on the line, which spans the
 * width of the block and keeps its text in the editor and in the view.
 */
export function HighlightedLines({
  highlightLines,
  lineNbr,
  lines,
  children,
}: {
  highlightLines?: string;
  lineNbr: number;
  lines: TCodeLineElement[];
  children: ReactNode;
}) {
  const ranges = parseHighlightLines(highlightLines);
  return (
    <LinesHighlightContext.Provider
      // A number field may store what was typed, as a string.
      value={
        ranges.length ? { ranges, first: Number(lineNbr) || 1, lines } : null
      }
    >
      {children}
    </LinesHighlightContext.Provider>
  );
}

/**
 * Whether a line of the block is highlighted. Outside a code block, no line is.
 *
 * @param line the line element, as the block holds it.
 * @returns `true` when the line is one of the highlighted lines.
 */
export function useIsHighlightedLine(line: TCodeLineElement): boolean {
  const highlight = useContext(LinesHighlightContext);
  if (!highlight) {
    return false;
  }
  const index = highlight.lines.indexOf(line);
  return index >= 0 && isHighlighted(highlight.ranges, highlight.first + index);
}
