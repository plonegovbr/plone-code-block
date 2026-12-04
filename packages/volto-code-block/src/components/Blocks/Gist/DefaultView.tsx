import React from 'react';
import { GistBlockContent } from '@plonegovbr/code-block-core';
import cx from 'classnames';
import type { GistBlockFields } from './index';

interface GistViewProps extends GistBlockFields {
  block?: string;
  className?: string;
}

const GistView: React.FC<GistViewProps> = (props) => {
  const {
    file,
    gistId,
    caption_title,
    caption_description,
    className,
    styles = {},
  } = props;
  const align = styles?.align || 'center';
  const size = styles?.size || 'l';

  return (
    <div className={cx('block gist', className, `align-${align}`)}>
      <div className={`gist-content-wrapper block-${size}`}>
        <GistBlockContent
          gistId={gistId}
          file={file}
          caption_title={caption_title}
          caption_description={caption_description}
        />
      </div>
    </div>
  );
};

export default GistView;
