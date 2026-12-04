import { useEffect, useState } from 'react';
import type { BlockEditProps } from '@plone/types';
import { useTranslation } from 'react-i18next';
import {
  CODE_BLOCK_DEFAULTS,
  Caption,
  CodeEditor,
} from '@plonegovbr/code-block-core';
import type { CodeBlockFields } from '@plonegovbr/code-block-core';
import { getGrammar } from '../../../helpers/languages';
import EditorEventBoundary from '../../EditorEventBoundary';

/** The Code block in the editor: its code is typed in the block itself. */
const CodeBlockEdit = (props: BlockEditProps) => {
  const { block, onChangeBlock } = props;
  const data = (props.data ?? {}) as CodeBlockFields;
  const { t } = useTranslation();
  const [code, setCode] = useState(data.code ?? '');
  const {
    language = CODE_BLOCK_DEFAULTS.language,
    style = CODE_BLOCK_DEFAULTS.style,
    showLineNumbers = CODE_BLOCK_DEFAULTS.showLineNumbers,
    lineNbr = CODE_BLOCK_DEFAULTS.lineNbr,
    caption_title,
    caption_description,
  } = data;

  // The settings show the language and the style of a new block.
  useEffect(() => {
    if (data.language === undefined || data.style === undefined) {
      onChangeBlock(block, { ...props.data, language, style });
    }
    // Only for the data the block starts with.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="block-codeBlock__frame">
      <EditorEventBoundary>
        <CodeEditor
          value={code}
          onValueChange={(value) => {
            setCode(value);
            onChangeBlock(block, {
              ...props.data,
              language,
              style,
              code: value,
            });
          }}
          language={language}
          grammar={getGrammar(language)}
          codeStyle={style}
          showLineNumbers={showLineNumbers}
          lineNbr={lineNbr}
          aria-label={t('codeBlock.code', { defaultValue: 'Code' })}
          placeholder={t('codeBlock.placeholder', {
            defaultValue: 'Type or paste the code',
          })}
        />
      </EditorEventBoundary>
      {caption_title && (
        <Caption title={caption_title} description={caption_description} />
      )}
    </div>
  );
};

export default CodeBlockEdit;
