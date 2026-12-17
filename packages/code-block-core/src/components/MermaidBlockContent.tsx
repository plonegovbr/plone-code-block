import { useId } from 'react';
import Caption from './Caption';
import MermaidDiagram from './MermaidDiagram';
import type { MermaidBlockFields } from '../types';

export interface MermaidBlockContentProps
  extends Omit<MermaidBlockFields, 'styles' | 'style'> {
  /**
   * Id of the block, unique in the page. Without one, the diagram gets an id
   * of its own.
   */
  block?: string;
}

/**
 * The published Mermaid block, without its layout: the diagram and the caption.
 * Renders nothing without a definition.
 */
const MermaidBlockContent = (props: MermaidBlockContentProps) => {
  const { block, code, caption_title, caption_description } = props;
  // The id prefixes the ids in the diagram's SVG, which take letters, digits,
  // `-` and `_` only.
  const ownId = useId().replace(/[^\w-]/g, '');
  if (!code) {
    return null;
  }
  return (
    <>
      <MermaidDiagram id={`mermaid-${block || ownId}`} code={code} />
      {caption_title && (
        <Caption title={caption_title} description={caption_description} />
      )}
    </>
  );
};

export default MermaidBlockContent;
