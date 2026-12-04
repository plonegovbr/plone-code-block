import type { BlockSchemaArgs, JSONSchema } from '@plone/types';
import { captionFields, styleFields } from '../../../helpers/schema';

export function GistBlockSchema(_args: BlockSchemaArgs = {}): JSONSchema {
  return {
    title: 'Gist Block',
    fieldsets: [
      {
        id: 'default',
        title: 'Default',
        fields: ['gistId', 'file', 'blockWidth', 'align', 'size'],
      },
      {
        id: 'caption',
        title: 'Caption',
        fields: ['caption_title', 'caption_description'],
      },
    ],
    properties: {
      gistId: {
        title: 'Gist Id',
        description: 'The user and the id of the Gist, as in user/0123abcd.',
      },
      file: {
        title: 'File',
        description: 'Shows only this file of the Gist.',
      },
      ...styleFields(),
      ...captionFields(),
    },
    required: ['gistId'],
  };
}
