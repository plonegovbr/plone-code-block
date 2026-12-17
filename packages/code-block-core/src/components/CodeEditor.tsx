import { type CSSProperties, useEffect, useLayoutEffect, useRef } from 'react';
import { highlight } from '../prism/languages';
import { addLineMarkers } from '../helpers/lineNumbers';
import {
  isHighlighted,
  parseHighlightLines,
  type LineRange,
} from '../helpers/highlightLines';
import Editor from './Editor';

const PLAIN = {};
const PADDING = { top: 10, right: 10, bottom: 10, left: 10 };
const PADDING_WITH_NUMBERS = { ...PADDING, left: '3.8em' };

const LINE_START = '<span class="line-start" aria-hidden="true"></span>';
const LINE_END = '<span class="line-end" aria-hidden="true"></span>';

/*
 * The lines to highlight, as bands behind the code. The editor has no Prism
 * line-highlight plugin. Each band starts at the height of its line, counted
 * from the top padding, until `placeBands` measures the lines, which may wrap.
 */
const highlightBands = (
  ranges: LineRange[],
  lineNbr: number,
  code: string,
): string => {
  if (!ranges.length) {
    return '';
  }
  const lineCount = code.split('\n').length;
  let bands = '';
  for (let index = 0; index < lineCount; index++) {
    if (isHighlighted(ranges, lineNbr + index)) {
      bands += `<span class="line-highlight" aria-hidden="true" data-index="${index}" style="top: calc(${PADDING.top}px + ${index}lh); height: 1lh;"></span>`;
    }
  }
  return bands;
};

/**
 * Marks the start of each line, and the end of the code, so that
 * `placeBands` can measure where the lines are. Newlines in Prism's output are
 * always text, never in a tag.
 */
const addLineStarts = (html: string): string =>
  LINE_START + html.replace(/\n/g, `\n${LINE_START}`) + LINE_END;

/**
 * Moves each band over its line, as the code is laid out: a long line that
 * wraps takes several rows, and so does its band.
 */
const placeBands = (container: HTMLElement) => {
  const starts = container.querySelectorAll<HTMLElement>('.line-start');
  const end = container.querySelector<HTMLElement>('.line-end');
  container
    .querySelectorAll<HTMLElement>('.line-highlight[data-index]')
    .forEach((band) => {
      const index = Number(band.dataset.index);
      const start = starts[index];
      const parent = band.offsetParent as HTMLElement | null;
      if (!start || !parent) {
        return;
      }
      // Measured on the page: a marker inside a multi-line token may have
      // that token, and not the band's parent, as its offset parent.
      const origin = parent.getBoundingClientRect().top + parent.clientTop;
      const startBox = start.getBoundingClientRect();
      // A hidden editor has no layout: the band keeps its first place.
      if (!startBox.height) {
        return;
      }
      const next = starts[index + 1] ?? end;
      const nextBox = next?.getBoundingClientRect();
      const bottom = !nextBox
        ? startBox.bottom
        : next === end
          ? nextBox.bottom
          : nextBox.top;
      band.style.top = `${startBox.top - origin}px`;
      band.style.height = `${bottom - startBox.top}px`;
    });
};

// Measuring has to happen before the browser paints, and only in a browser.
const useBrowserLayoutEffect =
  typeof window === 'undefined' ? useEffect : useLayoutEffect;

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
  /** Lines to highlight, in Prism's `data-line` syntax: `1-2, 5`. */
  highlightLines?: string;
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
    highlightLines,
    textareaId,
    placeholder,
    readOnly,
  } = props;
  const ranges = parseHighlightLines(highlightLines);
  // Volto's number widget stores what was typed, as a string.
  const firstLine = Number(lineNbr) || 1;
  const style: CSSProperties | undefined = showLineNumbers
    ? { counterReset: `linenumber ${lineNbr - 1}` }
    : undefined;
  const containerRef = useRef<HTMLDivElement>(null);
  const hasBands = ranges.length > 0;

  // The editor writes its code again on every change, and the lines move when
  // the width changes.
  useBrowserLayoutEffect(() => {
    if (hasBands && containerRef.current) {
      placeBands(containerRef.current);
    }
  });
  useEffect(() => {
    const container = containerRef.current;
    if (!hasBands || !container || typeof ResizeObserver === 'undefined') {
      return;
    }
    const observer = new ResizeObserver(() => placeBands(container));
    observer.observe(container);
    return () => observer.disconnect();
  }, [hasBands]);

  return (
    <div ref={containerRef} className={`code-block-wrapper edit ${codeStyle}`}>
      <Editor
        value={value}
        onValueChange={onValueChange}
        highlight={(code) => {
          let html = highlight(code, grammar);
          if (showLineNumbers) {
            html = addLineMarkers(html);
          }
          return hasBands
            ? highlightBands(ranges, firstLine, code) + addLineStarts(html)
            : html;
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
