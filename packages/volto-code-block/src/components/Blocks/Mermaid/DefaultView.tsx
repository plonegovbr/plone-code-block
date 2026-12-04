import React from 'react';
import { MermaidBlockContent } from '@plonegovbr/code-block-core';
import cx from 'classnames';
import type { MermaidBlockFields } from './index';

interface MermaidViewProps extends MermaidBlockFields {
  block?: string;
  className?: string;
}

const MermaidView: React.FC<MermaidViewProps> = (props) => {
  const {
    code,
    block = '',
    styles = {},
    caption_title,
    caption_description,
    className,
  } = props;
  const align = styles?.align || 'center';

  return (
    <>
      {code && (
        <div className={cx('block mermaid', className, `align-${align}`)}>
          <div className="mermaidWrapper">
            <MermaidBlockContent
              block={block}
              code={code}
              caption_title={caption_title}
              caption_description={caption_description}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default MermaidView;
