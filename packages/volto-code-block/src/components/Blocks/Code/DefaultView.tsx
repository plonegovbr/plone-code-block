import React from 'react';
import { CodeBlockContent } from '@plonegovbr/code-block-core';
import config from '@plone/volto/registry';
import { getLanguages } from '../../../helpers/languages';
import cx from 'classnames';
import type { CodeBlockConfig, CodeBlockFields } from './index';

interface CodeViewProps extends CodeBlockFields {
  className?: string;
}

const CodeView: React.FC<CodeViewProps> = (props) => {
  const blockConfig = config.blocks?.blocksConfig?.codeBlock as
    | CodeBlockConfig
    | undefined;
  // The same defaults as the schema, for data that skipped the sidebar form.
  const {
    className,
    code,
    style = blockConfig?.defaultStyle,
    language = blockConfig?.defaultLanguage,
    styles = {},
    ...fields
  } = props;
  const align = styles?.align || 'center';
  const size = styles?.size || 'l';

  return (
    <>
      {code && (
        <div className={cx('block code', className, `align-${align}`)}>
          <div className={`code-content-wrapper block-${size}`}>
            <CodeBlockContent
              {...fields}
              code={code}
              style={style}
              language={language}
              languages={getLanguages()}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default CodeView;
