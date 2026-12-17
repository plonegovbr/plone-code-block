import React from 'react';
import { defineMessages, useIntl } from 'react-intl';
import { withBlockExtensions } from '@plone/volto/helpers/Extensions';
import SidebarPortal from '@plone/volto/components/manage/Sidebar/SidebarPortal';
import config from '@plone/volto/registry';
import CodeBlockData from './Data';
import { Caption, CodeEditor } from '@plonegovbr/code-block-core';
import { getGrammar } from '../../../helpers/languages';
import type { BlockDataProps } from '../../BlockData/BlockData';
import type { CodeBlockConfig, CodeBlockData as Data } from './index';

const messages = defineMessages({
  code: {
    id: 'Code',
    defaultMessage: 'Code',
  },
});

interface CodeBlockEditProps extends BlockDataProps {
  data: Data;
  selected: boolean;
}

const CodeBlockEdit: React.FC<CodeBlockEditProps> = (props) => {
  const { data, selected, block, onChangeBlock } = props;
  const intl = useIntl();
  const [code, setCode] = React.useState(data.code || '');
  const styles = data.styles || {};
  const align = styles?.align || 'center';
  const size = styles?.size || 'l';
  const { defaultLanguage, defaultStyle } = config.blocks.blocksConfig
    .codeBlock as CodeBlockConfig;
  // The defaults of the schema, for data that skipped the sidebar form. Each
  // field is filled on its own: a block can have a style and no language.
  const {
    language = defaultLanguage,
    style = defaultStyle,
    caption_title,
    caption_description,
    lineNbr = 1,
    showLineNumbers = true,
    highlightLines,
  } = data;
  const handleChange = (code: string) => {
    setCode(code);
    onChangeBlock(block, { ...data, language, style, code });
  };

  return (
    <div className={`block code align-${align}`}>
      <div className={`code-content-wrapper block-${size}`}>
        <CodeEditor
          value={code}
          onValueChange={(code) => handleChange(code)}
          language={language}
          grammar={getGrammar(language)}
          codeStyle={style}
          showLineNumbers={showLineNumbers}
          lineNbr={lineNbr}
          highlightLines={highlightLines}
          aria-label={intl.formatMessage(messages.code)}
        />
        {caption_title && (
          <Caption title={caption_title} description={caption_description} />
        )}
      </div>
      <SidebarPortal selected={selected}>
        <CodeBlockData {...props} />
      </SidebarPortal>
    </div>
  );
};

export default withBlockExtensions(CodeBlockEdit);
