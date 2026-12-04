import { render } from '@testing-library/react';
import { axe } from 'jest-axe';
import type { BlockEditProps, BlockViewProps } from '@plone/types';
import { describe, expect, it, vi } from 'vitest';
import CodeBlockEdit from './components/Blocks/Code/CodeBlockEdit';
import CodeBlockView from './components/Blocks/Code/CodeBlockView';
import GistBlockEdit from './components/Blocks/Gist/GistBlockEdit';
import MermaidBlockEdit from './components/Blocks/Mermaid/MermaidBlockEdit';

vi.mock('mermaid/dist/mermaid.esm.mjs', () => ({
  default: {
    initialize: vi.fn(),
    render: vi.fn(async () => ({ svg: '<svg role="img"></svg>' })),
  },
}));

const editProps = (data: Record<string, unknown>) =>
  ({ block: 'a', data, onChangeBlock: vi.fn() }) as unknown as BlockEditProps;

describe('accessibility', () => {
  it('has no violations in the published Code block', async () => {
    const { container } = render(
      <CodeBlockView
        {...({
          data: { code: 'x = 1', caption_title: 'A title' },
        } as unknown as BlockViewProps)}
      />,
    );
    expect((await axe(container)).violations).toEqual([]);
  });

  it('has no violations in the Code block editor', async () => {
    const { container } = render(
      <CodeBlockEdit
        {...editProps({ code: 'x = 1', showLineNumbers: true })}
      />,
    );
    expect((await axe(container)).violations).toEqual([]);
  });

  it('has no violations in the Mermaid block editor', async () => {
    const { container } = render(
      <MermaidBlockEdit {...editProps({ code: 'graph TD' })} />,
    );
    expect((await axe(container)).violations).toEqual([]);
  });

  it('has no violations in the empty Gist block editor', async () => {
    const { container } = render(<GistBlockEdit {...editProps({})} />);
    expect((await axe(container)).violations).toEqual([]);
  });
});
