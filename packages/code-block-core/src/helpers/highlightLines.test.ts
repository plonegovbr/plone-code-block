import { describe, expect, it } from 'vitest';
import {
  isHighlighted,
  parseHighlightLines,
  toDataLine,
} from './highlightLines';

describe('parseHighlightLines', () => {
  it.each([
    ['5', [[5, 5]]],
    ['1-5', [[1, 5]]],
    [
      '1,4',
      [
        [1, 1],
        [4, 4],
      ],
    ],
    [
      '1-2, 5, 9-20',
      [
        [1, 2],
        [5, 5],
        [9, 20],
      ],
    ],
    [
      '  1 - 2 ,\t5 ',
      [
        [1, 2],
        [5, 5],
      ],
    ],
  ])('reads %j', (value, ranges) => {
    expect(parseHighlightLines(value)).toEqual(ranges);
  });

  it.each([undefined, '', ' ', 'a', '3-1', '0', '1-', ',,'])(
    'reads nothing from %j',
    (value) => {
      expect(parseHighlightLines(value)).toEqual([]);
    },
  );

  it('keeps the valid parts of a mixed value', () => {
    expect(parseHighlightLines('x, 2, 4-1')).toEqual([[2, 2]]);
  });
});

describe('toDataLine', () => {
  it('writes the ranges the way Prism reads them', () => {
    expect(toDataLine(parseHighlightLines('1-2, 5, 9-20'))).toBe('1-2,5,9-20');
  });

  it('writes nothing when no line is highlighted', () => {
    expect(toDataLine([])).toBeUndefined();
  });
});

describe('isHighlighted', () => {
  const ranges = parseHighlightLines('1-2, 5');

  it.each([
    [1, true],
    [2, true],
    [3, false],
    [5, true],
    [6, false],
  ])('line %i is highlighted: %s', (line, expected) => {
    expect(isHighlighted(ranges, line)).toBe(expected);
  });
});
