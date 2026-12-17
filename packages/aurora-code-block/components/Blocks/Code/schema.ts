import type { BlockSchemaArgs, JSONSchema } from '@plone/types';
import { CODE_BLOCK_DEFAULTS } from '@plonegovbr/code-block-core';
import {
  getDefaultCodeBlockOptions,
  getLanguages,
} from '../../../helpers/languages';
import { captionFields, styleFields } from '../../../helpers/schema';

const STYLES: [string, string][] = [
  ['dark', 'Dark'],
  ['light', 'Light'],
];

export function CodeBlockSchema(_args: BlockSchemaArgs = {}): JSONSchema {
  const { defaultLanguage, defaultStyle } = getDefaultCodeBlockOptions();

  return {
    title: 'Code Block',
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
          'highlightLines',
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
        default: defaultLanguage,
        noValueOption: false,
      },
      style: {
        title: 'Style',
        choices: STYLES,
        default: defaultStyle,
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
        minimum: 1,
        default: CODE_BLOCK_DEFAULTS.lineNbr,
      },
      highlightLines: {
        title: 'Highlight lines',
        type: 'string',
        description: '1-2, 5, 9-20',
      },
      ...styleFields(),
      ...captionFields(),
    },
    required: ['language'],
  };
}
