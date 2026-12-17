/** A run of line numbers, both ends included. */
export type LineRange = [number, number];

/**
 * Reads the "Highlight lines" setting, in Prism's `data-line` syntax: `5`,
 * `1-5`, `1,4` or `1-2, 5, 9-20`. Whitespace is ignored. The numbers are the
 * line numbers the reader sees. Anything that is not a number or a range is
 * left out, and so is a range that ends before it starts.
 *
 * @param value the setting, as typed.
 * @returns the ranges that were read, in the order they were typed.
 */
export const parseHighlightLines = (value?: string): LineRange[] => {
  const ranges: LineRange[] = [];
  for (const part of (value ?? '').replace(/\s+/g, '').split(',')) {
    const match = /^(\d+)(?:-(\d+))?$/.exec(part);
    if (!match) {
      continue;
    }
    const start = Number(match[1]);
    const end = match[2] === undefined ? start : Number(match[2]);
    if (start >= 1 && end >= start) {
      ranges.push([start, end]);
    }
  }
  return ranges;
};

/**
 * The ranges as Prism's `data-line` attribute takes them, or `undefined` when
 * no line is highlighted.
 *
 * @param ranges the ranges, from `parseHighlightLines`.
 * @returns the attribute value, such as `1-2,5`.
 */
export const toDataLine = (ranges: LineRange[]): string | undefined =>
  ranges.length
    ? ranges
        .map(([start, end]) => (start === end ? `${start}` : `${start}-${end}`))
        .join(',')
    : undefined;

/**
 * Whether a line is in one of the ranges.
 *
 * @param ranges the ranges, from `parseHighlightLines`.
 * @param lineNumber the line number the reader sees.
 * @returns `true` when the line is highlighted.
 */
export const isHighlighted = (
  ranges: LineRange[],
  lineNumber: number,
): boolean =>
  ranges.some(([start, end]) => lineNumber >= start && lineNumber <= end);
