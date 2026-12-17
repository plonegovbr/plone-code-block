import type { CSSProperties } from 'react';
import { useTranslation } from 'react-i18next';
import { CODE_BLOCK_DEFAULTS, Caption } from '@plonegovbr/code-block-core';
import { BlockInnerContainer } from '@plone/plate/components/ui/block-inner-container';
import {
  PlateElement,
  PlateLeaf,
  useEditorRef,
  useReadOnly,
  type PlateElementProps,
  type PlateLeafProps,
} from 'platejs/react';
import { getDefaultCodeBlockOptions } from '../../helpers/languages';
import CopyCodeButton from './CopyCodeButton';
import { HighlightedLines, useIsHighlightedLine } from './codeBlockLines';
import LanguageCombobox from './LanguageCombobox';
import { canFormatLanguage, formatCode } from './formatCode';
import { getBlockCode, setBlockCode } from './codeBlockTransforms';
import type {
  TCodeBlockElement,
  TCodeLineElement,
  TCodeSyntaxLeaf,
} from './types';

/**
 * Editable native Plate element for the Code block: real Slate `codeBlockLine`
 * children highlighted live with Prism, plus an inline toolbar (searchable
 * language picker, JSON formatter, theme/line-numbers/wrap toggles, and copy)
 * synced with the Aurora `#sidebar` settings form.
 */
export function CodeBlockElement(props: PlateElementProps<TCodeBlockElement>) {
  const { element, children } = props;
  const editor = useEditorRef();
  const readOnly = useReadOnly();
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

  const updateNode = (patch: Partial<TCodeBlockElement>) => {
    const path = editor.api.findPath(element);
    if (!path) return;
    editor.tf.setNodes(patch as Partial<typeof element>, { at: path });
  };

  const handleFormat = () => {
    const formatted = formatCode(getBlockCode(element), language);
    if (formatted !== null) {
      setBlockCode(editor, element, formatted);
    }
  };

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

  const isDark = style === 'dark';

  return (
    <PlateElement {...props}>
      <BlockInnerContainer>
        <div className="block-codeBlock__frame">
          <div className={wrapperClass}>
            <div className="block-codeBlock__header" contentEditable={false}>
              <div className="block-codeBlock__header-left">
                {!readOnly && (
                  <LanguageCombobox
                    value={language}
                    onChange={(next) => updateNode({ language: next })}
                  />
                )}
              </div>

              <div className="block-codeBlock__header-actions">
                {!readOnly && canFormatLanguage(language) && (
                  <button
                    type="button"
                    className="block-codeBlock__toolbar-btn"
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={handleFormat}
                    title={t('codeBlock.format', {
                      defaultValue: 'Format code',
                    })}
                    aria-label={t('codeBlock.format', {
                      defaultValue: 'Format code',
                    })}
                  >
                    <svg
                      className="block-codeBlock__btn-icon"
                      viewBox="0 0 16 16"
                      width="14"
                      height="14"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5.5 2.5C4.4 2.5 4 3.2 4 4.2v2.1c0 .8-.5 1.4-1.2 1.7.7.3 1.2.9 1.2 1.7v2.1c0 1 .4 1.7 1.5 1.7" />
                      <path d="M10.5 2.5c1.1 0 1.5.7 1.5 1.7v2.1c0 .8.5 1.4 1.2 1.7-.7.3-1.2.9-1.2 1.7v2.1c0 1-.4 1.7-1.5 1.7" />
                    </svg>
                  </button>
                )}

                {!readOnly && (
                  <>
                    <button
                      type="button"
                      className="block-codeBlock__toolbar-btn"
                      onMouseDown={(event) => event.preventDefault()}
                      onClick={() =>
                        updateNode({ style: isDark ? 'light' : 'dark' })
                      }
                      aria-pressed={isDark}
                      title={
                        isDark
                          ? t('codeBlock.switchToLight', {
                              defaultValue: 'Switch to light theme',
                            })
                          : t('codeBlock.switchToDark', {
                              defaultValue: 'Switch to dark theme',
                            })
                      }
                      aria-label={
                        isDark
                          ? t('codeBlock.switchToLight', {
                              defaultValue: 'Switch to light theme',
                            })
                          : t('codeBlock.switchToDark', {
                              defaultValue: 'Switch to dark theme',
                            })
                      }
                    >
                      {isDark ? (
                        <svg
                          className="block-codeBlock__btn-icon"
                          viewBox="0 0 16 16"
                          width="14"
                          height="14"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <circle cx="8" cy="8" r="3" />
                          <path d="M8 1.5v1.5M8 13v1.5M1.5 8H3M13 8h1.5M3.4 3.4l1.1 1.1M11.5 11.5l1.1 1.1M12.6 3.4l-1.1 1.1M4.5 11.5l-1.1 1.1" />
                        </svg>
                      ) : (
                        <svg
                          className="block-codeBlock__btn-icon"
                          viewBox="0 0 16 16"
                          width="14"
                          height="14"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M13.5 9.8A5.5 5.5 0 0 1 6.2 2.5a5.5 5.5 0 1 0 7.3 7.3Z" />
                        </svg>
                      )}
                    </button>

                    <button
                      type="button"
                      className={[
                        'block-codeBlock__toolbar-btn',
                        showLineNumbers &&
                          'block-codeBlock__toolbar-btn--active',
                      ]
                        .filter(Boolean)
                        .join(' ')}
                      onMouseDown={(event) => event.preventDefault()}
                      onClick={() =>
                        updateNode({ showLineNumbers: !showLineNumbers })
                      }
                      aria-pressed={showLineNumbers}
                      title={t('codeBlock.toggleLineNumbers', {
                        defaultValue: 'Toggle line numbers',
                      })}
                      aria-label={t('codeBlock.toggleLineNumbers', {
                        defaultValue: 'Toggle line numbers',
                      })}
                    >
                      <svg
                        className="block-codeBlock__btn-icon"
                        viewBox="0 0 16 16"
                        width="14"
                        height="14"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M6.5 4h7M6.5 8h7M6.5 12h7M2.5 3.5l1-.5v3M2.5 10.5c0-.6.5-1 1-1s1 .4 1 1c0 .7-2 1.4-2 2h2" />
                      </svg>
                    </button>

                    <button
                      type="button"
                      className={[
                        'block-codeBlock__toolbar-btn',
                        wrapLongLines && 'block-codeBlock__toolbar-btn--active',
                      ]
                        .filter(Boolean)
                        .join(' ')}
                      onMouseDown={(event) => event.preventDefault()}
                      onClick={() =>
                        updateNode({ wrapLongLines: !wrapLongLines })
                      }
                      aria-pressed={wrapLongLines}
                      title={t('codeBlock.toggleWrapLines', {
                        defaultValue: 'Toggle wrap long lines',
                      })}
                      aria-label={t('codeBlock.toggleWrapLines', {
                        defaultValue: 'Toggle wrap long lines',
                      })}
                    >
                      <svg
                        className="block-codeBlock__btn-icon"
                        viewBox="0 0 16 16"
                        width="14"
                        height="14"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M2.5 4h11M2.5 8h8.5a2 2 0 1 1 0 4H9M10.5 10.5 9 12l1.5 1.5M2.5 12h4" />
                      </svg>
                    </button>
                  </>
                )}

                <CopyCodeButton getCode={() => getBlockCode(element)} />
              </div>
            </div>

            <pre
              className={`language-${language} block-codeBlock__pre${showLineNumbers ? ' block-codeBlock__pre--numbered' : ''}`}
              data-start={lineNbr}
              style={preStyle}
              spellCheck={false}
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
            <div contentEditable={false}>
              <Caption
                title={caption_title}
                description={caption_description}
              />
            </div>
          )}
        </div>
      </BlockInnerContainer>
    </PlateElement>
  );
}

export function CodeLineElement(props: PlateElementProps<TCodeLineElement>) {
  const highlighted = useIsHighlightedLine(props.element);
  return (
    <PlateElement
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

export function CodeSyntaxLeaf(props: PlateLeafProps<TCodeSyntaxLeaf>) {
  const tokenClassName = props.leaf.className;
  return (
    <PlateLeaf
      {...props}
      className={[props.className, tokenClassName].filter(Boolean).join(' ')}
    />
  );
}
