import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

describe('docs.block.md', () => {
  it.each([
    ['Code', 'codeBlock'],
    ['Mermaid', 'mermaidBlock'],
    ['Gist', 'gistBlock'],
  ])('documents the %s block', (folder, id) => {
    const docs = readFileSync(
      path.join(__dirname, folder, 'docs.block.md'),
      'utf-8',
    );
    expect(docs).toMatch(new RegExp(`^---\\nblock: ${id}\\n`));
    expect(docs).toContain('### Fields');
    expect(docs).toContain(`"@type": "${id}"`);
  });
});
