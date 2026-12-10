import type { BlockSchemaArgs, JSONSchema } from '@plone/types';
import { captionFields, styleFields } from '../../../helpers/schema';

export function MermaidBlockSchema(_args: BlockSchemaArgs = {}): JSONSchema {
  return {
    title: 'Mermaid Diagram',
    fieldsets: [
      {
        id: 'default',
        title: 'Default',
        fields: ['blockWidth', 'align'],
      },
      {
        id: 'caption',
        title: 'Caption',
        fields: ['caption_title', 'caption_description'],
      },
    ],
    properties: {
      ...styleFields({ size: false }),
      ...captionFields(),
    },
    required: [],
  };
}
