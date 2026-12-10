import React from 'react';
import type { BlockConfigBase } from '@plone/types';
import { AttachmentIcon } from '@plone/icons';
import GistBlockView from './GistBlockView';
import { GistBlockSchema } from './schema';

const GistBlockInfo = {
  id: 'gistBlock',
  title: 'Gist Block',
  category: 'media',
  view: GistBlockView,
  edit: React.lazy(() => import('./GistBlockEdit')),
  blockSchema: GistBlockSchema,
  icon: AttachmentIcon,
} satisfies Partial<BlockConfigBase>;

export default GistBlockInfo;
