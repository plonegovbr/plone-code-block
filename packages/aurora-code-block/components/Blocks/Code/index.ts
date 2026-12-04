import React from 'react';
import type { BlockConfigBase } from '@plone/types';
import { CodeIcon } from '@plone/icons';
import { CodeBlockSchema } from './schema';

// Plate's own code block is also "Code Block" in the block menus: this one is
// "Code Snippet". Its id stays the one of the Volto add-on.
const CodeBlockInfo = {
  id: 'codeBlock',
  title: 'Code Snippet',
  category: 'common',
  view: React.lazy(() => import('./CodeBlockView')),
  edit: React.lazy(() => import('./CodeBlockEdit')),
  blockSchema: CodeBlockSchema,
  icon: CodeIcon,
} satisfies Partial<BlockConfigBase>;

export default CodeBlockInfo;
