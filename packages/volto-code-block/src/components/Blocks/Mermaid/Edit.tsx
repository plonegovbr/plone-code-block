import React from 'react';
import { withBlockExtensions } from '@plone/volto/helpers/Extensions';
import SidebarPortal from '@plone/volto/components/manage/Sidebar/SidebarPortal';
import { CodeEditor } from '@plonegovbr/code-block-core';
import { getGrammar } from '../../../helpers/languages';
import MermaidBlockData from './Data';
import type { BlockDataProps } from '../../BlockData/BlockData';
import type { MermaidBlockData as Data } from './index';

interface MermaidBlockEditProps extends BlockDataProps {
  data: Data;
  selected: boolean;
}

const MermaidBlockEdit: React.FC<MermaidBlockEditProps> = (props) => {
  const { data, block, onChangeBlock, selected } = props;
  const [code, setCode] = React.useState(data.code || '');

  const handleChange = (code: string) => {
    setCode(code);
    onChangeBlock(block, { ...data, code: code });
  };

  return (
    <>
      <div className="block code">
        <CodeEditor
          value={code}
          onValueChange={(code) => handleChange(code)}
          language="mermaid"
          grammar={getGrammar('mermaid')}
          codeStyle="light"
        />
      </div>
      <SidebarPortal selected={selected}>
        <MermaidBlockData {...props} />
      </SidebarPortal>
    </>
  );
};

export default withBlockExtensions(MermaidBlockEdit);
