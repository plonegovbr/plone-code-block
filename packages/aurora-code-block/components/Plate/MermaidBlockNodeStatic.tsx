import { MermaidBlockContent } from '@plonegovbr/code-block-core';
import { BlockInnerContainer } from '@plone/plate/components/ui/block-inner-container';
import { SlateElement, type SlateElementProps } from 'platejs/static';
import { getBlockCode } from './codeBlockTransforms';
import type { TMermaidBlockElement } from './types';

/**
 * Published view for the native Plate `mermaidBlock` element. Draws only the
 * rendered Mermaid diagram and its caption while keeping the source lines out
 * of visual and assistive output.
 */
export function MermaidBlockElementStatic(
  props: SlateElementProps<TMermaidBlockElement>,
) {
  const { element, children } = props;
  const code = getBlockCode(element);
  const { caption_title, caption_description } = element;

  return (
    <SlateElement {...props}>
      <BlockInnerContainer>
        <div className="block-mermaidBlock__frame">
          <div className="block-mermaidBlock__source" aria-hidden="true">
            {children}
          </div>
          {code.trim() && (
            <MermaidBlockContent
              block={element.id ? String(element.id) : undefined}
              code={code}
              caption_title={caption_title}
              caption_description={caption_description}
            />
          )}
        </div>
      </BlockInnerContainer>
    </SlateElement>
  );
}
