import { describe, expect, it } from 'vitest';
import { createSlateEditor } from 'platejs';
import { getGrammar } from '../../helpers/languages';
import { BaseCodeBlockKit } from './codeBlockBaseKit';
import {
  createCodeBlockElement,
  createMermaidBlockElement,
} from './codeBlockTransforms';
import { decorateWithPrism, tokenizeWithPrism } from './prismDecorate';
import { CODE_BLOCK_TYPE, MERMAID_BLOCK_TYPE } from './types';

describe('prismDecorate', () => {
  it('tokenizes Python syntax into per-line token slices', () => {
    const grammar = getGrammar('python');
    const lines = tokenizeWithPrism('def answer():\n    return 42', grammar);

    expect(lines).toHaveLength(2);
    expect(lines[0]).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          content: 'def',
          classes: ['token', 'keyword'],
        }),
      ]),
    );
    expect(lines[1]).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          content: 'return',
          classes: ['token', 'keyword'],
        }),
        expect.objectContaining({
          content: '42',
          classes: ['token', 'number'],
        }),
      ]),
    );
  });

  it('splits multi-line tokens cleanly across lines', () => {
    const grammar = getGrammar('javascript');
    const lines = tokenizeWithPrism('/* line 1\nline 2 */', grammar);

    expect(lines).toHaveLength(2);
    expect(lines[0][0]).toEqual({
      content: '/* line 1',
      classes: ['token', 'comment'],
    });
    expect(lines[1][0]).toEqual({
      content: 'line 2 */',
      classes: ['token', 'comment'],
    });
  });

  it('returns no token slices for plain text / empty grammars', () => {
    const lines = tokenizeWithPrism('hello\nworld', getGrammar('plain'));
    expect(lines).toEqual([]);
  });

  it('decorates codeBlockLine children with codeBlockSyntax leaves', () => {
    const block = createCodeBlockElement({
      code: 'from plone import api\nx = 1',
      language: 'python',
    });
    const editor = createSlateEditor({
      plugins: BaseCodeBlockKit,
      value: [block],
    });

    // Plate calls decorate top-down: container populates per-line cache, then
    // each codeBlockLine retrieves its token ranges.
    decorateWithPrism(editor, [block, [0]], CODE_BLOCK_TYPE, () =>
      getGrammar('python'),
    );
    const ranges = decorateWithPrism(
      editor,
      [block.children[0], [0, 0]],
      CODE_BLOCK_TYPE,
      () => getGrammar('python'),
    );

    expect(ranges.length).toBeGreaterThan(0);
    expect(ranges[0]).toMatchObject({
      codeBlockSyntax: true,
      className: expect.stringContaining('token keyword'),
      anchor: { path: [0, 0, 0], offset: 0 },
      focus: { path: [0, 0, 0], offset: 4 },
    });
  });

  it('decorates mermaidBlock lines using Prism Mermaid grammar', () => {
    const block = createMermaidBlockElement({
      code: 'flowchart LR\n  A --> B',
    });
    const editor = createSlateEditor({
      plugins: BaseCodeBlockKit,
      value: [block],
    });

    decorateWithPrism(editor, [block, [0]], MERMAID_BLOCK_TYPE, () =>
      getGrammar('mermaid'),
    );
    const ranges = decorateWithPrism(
      editor,
      [block.children[0], [0, 0]],
      MERMAID_BLOCK_TYPE,
      () => getGrammar('mermaid'),
    );

    expect(ranges.length).toBeGreaterThan(0);
    expect(ranges[0]).toMatchObject({ codeBlockSyntax: true });
  });
});
