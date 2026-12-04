import { useState } from 'react';
import type { BlockEditProps } from '@plone/types';
import { useTranslation } from 'react-i18next';
import { CodeEditor, MermaidBlockContent } from '@plonegovbr/code-block-core';
import type { MermaidBlockFields } from '@plonegovbr/code-block-core';
import { getGrammar } from '../../../helpers/languages';
import EditorEventBoundary from '../../EditorEventBoundary';

/**
 * The Mermaid block in the editor: the definition is typed in the block, and
 * the diagram is drawn below it.
 */
const MermaidBlockEdit = (props: BlockEditProps) => {
  const { block, onChangeBlock } = props;
  const data = (props.data ?? {}) as MermaidBlockFields;
  const { t } = useTranslation();
  const [code, setCode] = useState(data.code ?? '');

  return (
    <div className="block-mermaidBlock__frame">
      <EditorEventBoundary>
        <CodeEditor
          value={code}
          onValueChange={(value) => {
            setCode(value);
            onChangeBlock(block, { ...props.data, code: value });
          }}
          language="mermaid"
          grammar={getGrammar('mermaid')}
          codeStyle="light"
          aria-label={t('codeBlock.mermaidDefinition', {
            defaultValue: 'Mermaid definition',
          })}
          placeholder={t('codeBlock.mermaidPlaceholder', {
            defaultValue: 'Type the Mermaid definition of the diagram',
          })}
        />
      </EditorEventBoundary>
      <MermaidBlockContent
        block={block}
        code={data.code}
        caption_title={data.caption_title}
        caption_description={data.caption_description}
      />
    </div>
  );
};

export default MermaidBlockEdit;
