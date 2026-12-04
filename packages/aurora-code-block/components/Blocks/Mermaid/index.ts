import React from 'react';
import type { BlockConfigBase } from '@plone/types';
import { ShareIcon } from '@plone/icons';
import { MermaidBlockSchema } from './schema';

const MermaidBlockInfo = {
  id: 'mermaidBlock',
  title: 'Mermaid Diagram',
  category: 'common',
  view: React.lazy(() => import('./MermaidBlockView')),
  edit: React.lazy(() => import('./MermaidBlockEdit')),
  blockSchema: MermaidBlockSchema,
  icon: ShareIcon,
} satisfies Partial<BlockConfigBase>;

export default MermaidBlockInfo;
