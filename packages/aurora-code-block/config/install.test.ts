import { describe, expect, it } from 'vitest';
import type { ConfigType } from '@plone/registry';
import type { JSONSchema } from '@plone/types';
import { DEFAULT_LANGUAGES } from '@plonegovbr/code-block-core';
import install from '../index';

const installed = () => {
  const config = {
    settings: {},
    blocks: { blocksConfig: {} },
  } as unknown as ConfigType;
  return install(config);
};

describe('install', () => {
  it.each(['codeBlock', 'mermaidBlock', 'gistBlock'])(
    'registers the %s block with the id of the Volto add-on',
    (id) => {
      const block = installed().blocks.blocksConfig[id];
      expect(block.id).toBe(id);
      expect(block.view).toBeDefined();
      expect(block.edit).toBeDefined();
      expect(typeof block.blockSchema).toBe('function');
    },
  );

  it('registers a copy of the default languages', () => {
    const { codeBlock } = installed().settings as unknown as {
      codeBlock: { languages: typeof DEFAULT_LANGUAGES };
    };
    expect(codeBlock.languages).toEqual(DEFAULT_LANGUAGES);
    expect(codeBlock.languages).not.toBe(DEFAULT_LANGUAGES);
  });

  it.each([
    ['codeBlock', ['blockWidth', 'align', 'size']],
    ['mermaidBlock', ['blockWidth', 'align']],
    ['gistBlock', ['blockWidth', 'align', 'size']],
  ])('declares the style fields of %s', (id, fields) => {
    const block = installed().blocks.blocksConfig[id];
    const schema = (block.blockSchema as () => JSONSchema)();
    const styleFields = Object.entries(schema.properties)
      .filter(
        ([, property]) => (property as { styleField?: boolean }).styleField,
      )
      .map(([name]) => name);
    expect(styleFields).toEqual(fields);
  });
});
