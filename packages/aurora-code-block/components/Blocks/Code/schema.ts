import type { BlockSchemaArgs, JSONSchema } from '@plone/types';
import { CODE_BLOCK_DEFAULTS } from '@plonegovbr/code-block-core';
import { getLanguages } from '../../../helpers/languages';
import { captionFields, styleFields } from '../../../helpers/schema';

const STYLES: [string, string][] = [
  ['dark', 'Dark'],
  ['light', 'Light'],
];

export function CodeBlockSchema(_args: BlockSchemaArgs = {}): JSONSchema {
  return {
    title: 'Code Snippet',
    fieldsets: [
      {
        id: 'default',
        title: 'Default',
        fields: [
          'language',
          'style',
          'showLineNumbers',
          'wrapLongLines',
          'lineNbr',
          'blockWidth',
          'align',
          'size',
        ],
      },
      {
        id: 'caption',
        title: 'Caption',
        fields: ['caption_title', 'caption_description'],
      },
    ],
    properties: {
      language: {
        title: 'Language',
        choices: Object.entries(getLanguages()).map(([id, { label }]) => [
          id,
          label,
        ]),
        default: CODE_BLOCK_DEFAULTS.language,
        noValueOption: false,
      },
      style: {
        title: 'Style',
        choices: STYLES,
        default: CODE_BLOCK_DEFAULTS.style,
        noValueOption: false,
      },
      showLineNumbers: {
        title: 'Show Line Numbers',
        type: 'boolean',
        default: CODE_BLOCK_DEFAULTS.showLineNumbers,
      },
      wrapLongLines: {
        title: 'Wrap Long Lines',
        type: 'boolean',
        default: CODE_BLOCK_DEFAULTS.wrapLongLines,
      },
      lineNbr: {
        title: 'Starting Line Number',
        type: 'integer',
        default: CODE_BLOCK_DEFAULTS.lineNbr,
      },
      ...styleFields(),
      ...captionFields(),
    },
    required: ['language'],
  };
}
