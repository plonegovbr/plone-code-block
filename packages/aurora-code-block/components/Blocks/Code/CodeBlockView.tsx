import type { BlockViewProps } from '@plone/types';
import { CodeBlockContent } from '@plonegovbr/code-block-core';
import type { CodeBlockFields } from '@plonegovbr/code-block-core';
import { getLanguages } from '../../../helpers/languages';

/** The published Code block. Renders nothing without code. */
const CodeBlockView = (props: BlockViewProps) => {
  const data = (props.data ?? {}) as CodeBlockFields;
  if (!data.code) {
    return null;
  }
  return (
    <div className="block-codeBlock__frame">
      <CodeBlockContent {...data} languages={getLanguages()} />
    </div>
  );
};

export default CodeBlockView;
