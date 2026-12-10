import { describe, expect, it } from 'vitest';
import type { ConfigType } from '@plone/registry';
import type { JSONSchema } from '@plone/types';
import { DEFAULT_LANGUAGES } from '@plonegovbr/code-block-core';
import { CodeBlockSchema } from '../components/Blocks/Code/schema';
import { GistBlockSchema } from '../components/Blocks/Gist/schema';
import { MermaidBlockSchema } from '../components/Blocks/Mermaid/schema';
import install from '../index';

const installed = () => {
  const config = {
    settings: {},
    blocks: { blocksConfig: {}, plateBlocksConfig: {} },
  } as unknown as ConfigType;
  return install(config);
};

describe('install', () => {
  it('registers gistBlock as a Plone block with the Volto add-on id', () => {
    const block = installed().blocks.blocksConfig.gistBlock;
    expect(block.id).toBe('gistBlock');
    expect(block.view).toBeDefined();
    expect(block.edit).toBeDefined();
    expect(typeof block.blockSchema).toBe('function');
  });

  it.each(['codeBlock', 'mermaidBlock'])(
    'registers %s as a native Plate block in plateBlocksConfig',
    (id) => {
      const cfg = installed();
      expect(cfg.blocks.blocksConfig[id]).toBeUndefined();
      expect(
        (cfg.blocks.plateBlocksConfig as Record<string, { category: string }>)[
          id
        ],
      ).toEqual({
        category: 'common',
        blockWidth: { defaultWidth: 'default' },
      });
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
    ['codeBlock', CodeBlockSchema, ['blockWidth', 'align', 'size']],
    ['mermaidBlock', MermaidBlockSchema, ['blockWidth', 'align']],
    ['gistBlock', GistBlockSchema, ['blockWidth', 'align', 'size']],
  ])('declares the style fields of %s', (_id, getSchema, fields) => {
    const schema = (getSchema as () => JSONSchema)();
    const styleFields = Object.entries(schema.properties)
      .filter(
        ([, property]) => (property as { styleField?: boolean }).styleField,
      )
      .map(([name]) => name);
    expect(styleFields).toEqual(fields);
  });
});
