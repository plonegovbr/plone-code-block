import { PLONE_BLOCK_TYPE } from '@plone/helpers';
import type { ConfigType } from '@plone/registry';
import { KEYS } from 'platejs';
import { describe, expect, it } from 'vitest';
import {
  migratePlateValue,
  migrateVoltoCodeBlockToPlate,
  migrateVoltoMermaidBlockToPlate,
} from './migrations';
import installServer from './server';
import {
  CODE_BLOCK_TYPE,
  CODE_LINE_TYPE,
  MERMAID_BLOCK_TYPE,
  type TCodeBlockElement,
  type TMermaidBlockElement,
} from '../components/Plate/types';

describe('Code and Mermaid migrations', () => {
  it('migrates a Volto codeBlock preserving all settings and splitting lines', () => {
    const [node] = migrateVoltoCodeBlockToPlate({
      '@type': 'codeBlock',
      code: 'from plone import api\nx = 1',
      language: 'python',
      style: 'light',
      showLineNumbers: false,
      wrapLongLines: false,
      lineNbr: 10,
      highlightLines: '11, 12-13',
      caption_title: 'Example',
      caption_description: 'Details',
      blockWidth: 'layout',
      styles: { align: 'left', size: 'm' },
    }) as [TCodeBlockElement];

    expect(node).toMatchObject({
      type: CODE_BLOCK_TYPE,
      language: 'python',
      style: 'light',
      showLineNumbers: false,
      wrapLongLines: false,
      lineNbr: 10,
      highlightLines: '11, 12-13',
      caption_title: 'Example',
      caption_description: 'Details',
      blockWidth: 'layout',
      align: 'left',
      size: 'm',
      children: [
        { type: CODE_LINE_TYPE, children: [{ text: 'from plone import api' }] },
        { type: CODE_LINE_TYPE, children: [{ text: 'x = 1' }] },
      ],
    });
  });

  it('migrates a Volto mermaidBlock preserving diagram source, caption, and alignment', () => {
    const [node] = migrateVoltoMermaidBlockToPlate({
      '@type': 'mermaidBlock',
      code: 'flowchart LR\n  A --> B',
      caption_title: 'Flow',
      caption_description: 'Steps',
      blockWidth: 'default',
      styles: { align: 'right' },
    }) as [TMermaidBlockElement];

    expect(node).toMatchObject({
      type: MERMAID_BLOCK_TYPE,
      caption_title: 'Flow',
      caption_description: 'Steps',
      blockWidth: 'default',
      align: 'right',
      children: [
        { type: CODE_LINE_TYPE, children: [{ text: 'flowchart LR' }] },
        { type: CODE_LINE_TYPE, children: [{ text: '  A --> B' }] },
      ],
    });
  });

  it('upgrades legacy ploneBlock and core Plate code_block entries while keeping gistBlock intact', () => {
    const migrated = migratePlateValue([
      { type: 'p', children: [{ text: 'Intro' }] },
      {
        type: PLONE_BLOCK_TYPE,
        '@type': 'codeBlock',
        code: 'echo hi',
        language: 'bash',
        style: 'dark',
        children: [{ text: '' }],
      },
      {
        type: PLONE_BLOCK_TYPE,
        '@type': 'mermaidBlock',
        code: 'graph TD\n  A --> B',
        children: [{ text: '' }],
      },
      {
        type: KEYS.codeBlock,
        lang: 'py',
        children: [{ type: KEYS.codeLine, children: [{ text: 'x = 1' }] }],
      },
      {
        type: KEYS.codeBlock,
        lang: 'mermaid',
        children: [{ type: KEYS.codeLine, children: [{ text: 'graph LR' }] }],
      },
      {
        type: PLONE_BLOCK_TYPE,
        '@type': 'gistBlock',
        gistId: 'user/abc',
        children: [{ text: '' }],
      },
    ]);

    expect(migrated[0]).toEqual({ type: 'p', children: [{ text: 'Intro' }] });
    expect(migrated[1]).toMatchObject({
      type: CODE_BLOCK_TYPE,
      language: 'bash',
      style: 'dark',
    });
    expect(migrated[2]).toMatchObject({ type: MERMAID_BLOCK_TYPE });
    expect(migrated[3]).toMatchObject({
      type: CODE_BLOCK_TYPE,
      language: 'python',
    });
    expect(migrated[4]).toMatchObject({ type: MERMAID_BLOCK_TYPE });
    expect(migrated[5]).toMatchObject({
      type: PLONE_BLOCK_TYPE,
      '@type': 'gistBlock',
      gistId: 'user/abc',
    });
  });

  it('registers content and Volto block migrations via config/server.ts', () => {
    const utilities: Record<string, unknown> = {};
    const mockConfig = {
      registerUtility: (def: { name: string }) => {
        utilities[def.name] = def;
      },
    } as unknown as ConfigType;

    installServer(mockConfig);

    expect(utilities.contentMigrationCodeAndMermaidBlocks).toBeDefined();
    expect(utilities.somersaultBlockMigrationVoltoCodeBlock).toBeDefined();
    expect(utilities.somersaultBlockMigrationVoltoMermaidBlock).toBeDefined();
  });
});
