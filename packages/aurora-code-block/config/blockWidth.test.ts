import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import config from '@plone/registry';
import type { ConfigType } from '@plone/registry';
import {
  getBlockWidthConfig,
  getEffectiveBlockWidth,
} from '@plone/plate/components/editor/plugins/block-width-plugin';
import type { SlateEditor, TElement } from 'platejs';
import install from '../index';

// The editor's own default widths, as `BlockWidthPlugin` sets them: none.
const editor = {
  getOptions: () => ({ defaultWidths: [] }),
} as unknown as SlateEditor;

const element = (type: string, blockWidth?: string) =>
  ({ type, blockWidth, children: [{ text: '' }] }) as unknown as TElement;

describe('block width of the native Plate blocks', () => {
  let blocks: ConfigType['blocks'];

  beforeEach(() => {
    blocks = config.blocks;
    config.set('blocks', {
      blocksConfig: {},
      plateBlocksConfig: {},
    } as unknown as ConfigType['blocks']);
    install(config as unknown as ConfigType);
  });

  afterEach(() => {
    config.set('blocks', blocks);
  });

  it.each(['codeBlock', 'mermaidBlock'])(
    '%s takes every width of the site',
    (type) => {
      expect(getBlockWidthConfig(editor, element(type))).toEqual({
        defaultWidth: 'default',
        widths: ['narrow', 'default', 'layout', 'full'],
      });
    },
  );

  it.each(['codeBlock', 'mermaidBlock'])('%s keeps a chosen width', (type) => {
    expect(getEffectiveBlockWidth(editor, element(type, 'layout'))).toBe(
      'layout',
    );
    expect(getEffectiveBlockWidth(editor, element(type, 'full'))).toBe('full');
  });

  it('falls back to the default width without one', () => {
    expect(getEffectiveBlockWidth(editor, element('codeBlock'))).toBe(
      'default',
    );
  });
});
