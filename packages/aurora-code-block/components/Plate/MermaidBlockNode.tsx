import { useId, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Caption, MermaidDiagram } from '@plonegovbr/code-block-core';
import { BlockInnerContainer } from '@plone/plate/components/ui/block-inner-container';
import {
  PlateElement,
  useEditorRef,
  useReadOnly,
  type PlateElementProps,
} from 'platejs/react';
import CopyCodeButton from './CopyCodeButton';
import { getBlockCode } from './codeBlockTransforms';
import type { TMermaidBlockElement } from './types';

type MermaidViewMode = 'both' | 'preview' | 'code';

/**
 * Editable native Plate element for the Mermaid diagram block: real Slate
 * `codeBlockLine` children highlighted with Prism's Mermaid grammar, a live
 * diagram preview below it, and an inline toolbar to switch between
 * Code+Preview / Preview / Code and copy the Mermaid definition.
 */
export function MermaidBlockElement(
  props: PlateElementProps<TMermaidBlockElement>,
) {
  const { element, children } = props;
  const editor = useEditorRef();
  const readOnly = useReadOnly();
  const { t } = useTranslation();
  const [mode, setMode] = useState<MermaidViewMode>('both');
  const ownId = useId().replace(/[^\w-]/g, '');

  const selectThisBlock = () => {
    const path = editor.api.findPath(element);
    if (!path) return;
    const start = editor.api.start(path);
    if (start) {
      editor.tf.select(start);
    }
  };

  const code = getBlockCode(element);
  const diagramId = `mermaid-${(element.id ? String(element.id) : ownId).replace(/[^\w-]/g, '')}`;
  const { caption_title, caption_description } = element;

  const modes: { id: MermaidViewMode; label: string }[] = [
    {
      id: 'both',
      label: t('codeBlock.mermaidModeBoth', { defaultValue: 'Code & Preview' }),
    },
    {
      id: 'preview',
      label: t('codeBlock.mermaidModePreview', { defaultValue: 'Preview' }),
    },
    {
      id: 'code',
      label: t('codeBlock.mermaidModeCode', { defaultValue: 'Code' }),
    },
  ];

  return (
    <PlateElement {...props}>
      <BlockInnerContainer>
        <div className="block-mermaidBlock__frame block-mermaidBlock__frame--edit">
          <div className="block-mermaidBlock__card">
            {!readOnly && (
              <div
                className="block-mermaidBlock__header"
                contentEditable={false}
              >
                <span className="block-mermaidBlock__badge">
                  {t('codeBlock.mermaidBadge', { defaultValue: 'Mermaid' })}
                </span>

                <div
                  className="block-mermaidBlock__mode-group"
                  role="group"
                  aria-label={t('codeBlock.mermaidViewMode', {
                    defaultValue: 'Mermaid display mode',
                  })}
                >
                  {modes.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className={[
                        'block-mermaidBlock__mode-btn',
                        mode === item.id &&
                          'block-mermaidBlock__mode-btn--active',
                      ]
                        .filter(Boolean)
                        .join(' ')}
                      aria-pressed={mode === item.id}
                      onMouseDown={(event) => event.preventDefault()}
                      onClick={() => setMode(item.id)}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>

                <div className="block-codeBlock__header-actions">
                  <CopyCodeButton getCode={() => getBlockCode(element)} />
                </div>
              </div>
            )}

            <div
              className="code-block-wrapper light wrapLongLines block-mermaidBlock__editor"
              data-hidden={mode === 'preview' ? 'true' : undefined}
            >
              <pre
                className="language-mermaid block-codeBlock__pre"
                spellCheck={false}
              >
                <code className="language-mermaid">{children}</code>
              </pre>
            </div>

            {mode !== 'code' && (
              <div
                role="presentation"
                className="block-mermaidBlock__preview"
                contentEditable={false}
                onMouseDown={selectThisBlock}
              >
                {code.trim() ? (
                  <MermaidDiagram id={diagramId} code={code} />
                ) : (
                  <p className="block-mermaidBlock__empty">
                    {t('codeBlock.mermaidPlaceholder', {
                      defaultValue:
                        'Type the Mermaid definition of the diagram',
                    })}
                  </p>
                )}
              </div>
            )}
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
