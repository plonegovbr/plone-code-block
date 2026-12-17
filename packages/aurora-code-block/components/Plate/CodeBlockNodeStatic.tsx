import type { CSSProperties } from 'react';
import { useTranslation } from 'react-i18next';
import { CODE_BLOCK_DEFAULTS, Caption } from '@plonegovbr/code-block-core';
import { BlockInnerContainer } from '@plone/plate/components/ui/block-inner-container';
import {
  SlateElement,
  SlateLeaf,
  type SlateElementProps,
  type SlateLeafProps,
} from 'platejs/static';
import {
  getDefaultCodeBlockOptions,
  getLanguages,
} from '../../helpers/languages';
import CopyCodeButton from './CopyCodeButton';
import { HighlightedLines, useIsHighlightedLine } from './codeBlockLines';
import { getBlockCode } from './codeBlockTransforms';
import type {
  TCodeBlockElement,
  TCodeLineElement,
  TCodeSyntaxLeaf,
} from './types';

/**
 * Published/SSR view for the native Plate `codeBlock` element. Renders Prism
 * tokens and CSS line numbers synchronously on SSR with zero flash, plus a
 * language header badge and upgraded copy-code button.
 */
export function CodeBlockElementStatic(
  props: SlateElementProps<TCodeBlockElement>,
) {
  const { element, children } = props;
  const { t } = useTranslation();
  const { defaultLanguage, defaultStyle } = getDefaultCodeBlockOptions();

  const language = element.language ?? defaultLanguage;
  const style = element.style ?? defaultStyle;
  const showLineNumbers =
    element.showLineNumbers ?? CODE_BLOCK_DEFAULTS.showLineNumbers;
  const wrapLongLines =
    element.wrapLongLines ?? CODE_BLOCK_DEFAULTS.wrapLongLines;
  const lineNbr = element.lineNbr ?? CODE_BLOCK_DEFAULTS.lineNbr;
  const { caption_title, caption_description, highlightLines } = element;

  const languages = getLanguages();
  const languageLabel = languages[language]?.label ?? language;

  const preStyle: CSSProperties | undefined = showLineNumbers
    ? { counterReset: `linenumber ${lineNbr - 1}` }
    : undefined;

  const wrapperClass = [
    'code-block-wrapper',
    style,
    wrapLongLines && 'wrapLongLines',
    showLineNumbers && 'has-line-numbers',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <SlateElement {...props}>
      <BlockInnerContainer>
        <div className="block-codeBlock__frame">
          <div className={wrapperClass}>
            <div className="block-codeBlock__header">
              <span className="block-codeBlock__lang-badge">
                {languageLabel}
              </span>
              <div className="block-codeBlock__header-actions">
                <CopyCodeButton getCode={() => getBlockCode(element)} />
              </div>
            </div>

            <pre
              className={`language-${language} block-codeBlock__pre${showLineNumbers ? ' block-codeBlock__pre--numbered' : ''}`}
              data-start={lineNbr}
              style={preStyle}
              // Long lines that don't wrap scroll sideways: the keyboard
              // reaches the scrolling region, which says what it holds.
              {...(!wrapLongLines && {
                tabIndex: 0,
                role: 'region',
                'aria-label': t('codeBlock.codeRegion', {
                  defaultValue: '{{language}} code',
                  language: languageLabel,
                }),
              })}
            >
              <code className={`language-${language}`}>
                <HighlightedLines
                  highlightLines={highlightLines}
                  lineNbr={lineNbr}
                  lines={element.children}
                >
                  {children}
                </HighlightedLines>
              </code>
            </pre>
          </div>

          {caption_title && (
            <Caption title={caption_title} description={caption_description} />
          )}
        </div>
      </BlockInnerContainer>
    </SlateElement>
  );
}

export function CodeLineElementStatic(
  props: SlateElementProps<TCodeLineElement>,
) {
  const highlighted = useIsHighlightedLine(props.element);
  return (
    <SlateElement
      {...props}
      className={[
        props.className,
        'block-codeBlock__line',
        highlighted && 'block-codeBlock__line--highlighted',
      ]
        .filter(Boolean)
        .join(' ')}
    />
  );
}

export function CodeSyntaxLeafStatic(props: SlateLeafProps<TCodeSyntaxLeaf>) {
  const tokenClassName = props.leaf.className;
  return (
    <SlateLeaf
      {...props}
      className={[props.className, tokenClassName].filter(Boolean).join(' ')}
    />
  );
}
