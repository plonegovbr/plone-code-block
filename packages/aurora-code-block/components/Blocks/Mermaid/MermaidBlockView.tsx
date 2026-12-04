import type { BlockViewProps } from '@plone/types';
import { MermaidBlockContent } from '@plonegovbr/code-block-core';
import type { MermaidBlockFields } from '@plonegovbr/code-block-core';

/**
 * The published Mermaid block. Renders nothing without a definition. Plone
 * Aurora gives the view no id of the block: the diagram gets one of its own.
 */
const MermaidBlockView = (props: BlockViewProps) => {
  const { code, caption_title, caption_description } = (props.data ??
    {}) as MermaidBlockFields;
  if (!code) {
    return null;
  }
  return (
    <div className="block-mermaidBlock__frame">
      <MermaidBlockContent
        code={code}
        caption_title={caption_title}
        caption_description={caption_description}
      />
    </div>
  );
};

export default MermaidBlockView;
