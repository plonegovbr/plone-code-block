import type { BlockViewProps } from '@plone/types';
import { GistBlockContent } from '@plonegovbr/code-block-core';
import type { GistBlockFields } from '@plonegovbr/code-block-core';

/** The published Gist block. Renders nothing without a Gist. */
const GistBlockView = (props: BlockViewProps) => {
  const data = (props.data ?? {}) as GistBlockFields;
  if (!data.gistId) {
    return null;
  }
  return (
    <div className="block-gistBlock__frame">
      <GistBlockContent {...data} />
    </div>
  );
};

export default GistBlockView;
