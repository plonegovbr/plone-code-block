import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

describe('docs.block.md', () => {
  it.each([
    ['Code', 'codeBlock'],
    ['Mermaid', 'mermaidBlock'],
  ])('documents the native Plate %s element', (folder, id) => {
    const docs = readFileSync(
      path.join(__dirname, folder, 'docs.block.md'),
      'utf-8',
    );
    expect(docs).toMatch(new RegExp(`^---\\nelement: ${id}\\n`));
    expect(docs).toContain('document_model: plone.plate');
    expect(docs).toContain('### Fields');
    expect(docs).toContain(`"type": "${id}"`);
  });

  it('documents the Gist Plone block', () => {
    const docs = readFileSync(
      path.join(__dirname, 'Gist', 'docs.block.md'),
      'utf-8',
    );
    expect(docs).toMatch(/^---\nblock: gistBlock\n/);
    expect(docs).toContain('### Fields');
    expect(docs).toContain('"@type": "gistBlock"');
  });
});
