import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import type { BlockEditProps, BlockViewProps } from '@plone/types';
import mermaid from 'mermaid/dist/mermaid.esm.mjs';
import { describe, expect, it, vi } from 'vitest';
import MermaidBlockEdit from './MermaidBlockEdit';
import MermaidBlockView from './MermaidBlockView';

vi.mock('mermaid/dist/mermaid.esm.mjs', () => ({
  default: {
    initialize: vi.fn(),
    render: vi.fn(async () => ({ svg: '<svg class="diagram"></svg>' })),
  },
}));

describe('MermaidBlockView', () => {
  it('renders nothing without a definition', () => {
    const { container } = render(
      <MermaidBlockView {...({ data: {} } as unknown as BlockViewProps)} />,
    );
    expect(container.innerHTML).toBe('');
  });

  it('draws the diagram and its caption', async () => {
    const { container } = render(
      <MermaidBlockView
        {...({
          data: { code: 'graph TD', caption_title: 'A title' },
        } as unknown as BlockViewProps)}
      />,
    );
    await waitFor(() =>
      expect(container.querySelector('.mermaidDiagram svg')).not.toBeNull(),
    );
    expect(screen.getByText('A title')).toBeInTheDocument();
  });
});

describe('MermaidBlockEdit', () => {
  it('saves the definition as it is typed, and draws it', async () => {
    const onChangeBlock = vi.fn();
    render(
      <MermaidBlockEdit
        {...({
          block: 'm',
          data: { '@type': 'mermaidBlock', code: 'graph TD' },
          onChangeBlock,
        } as unknown as BlockEditProps)}
      />,
    );
    await waitFor(() =>
      expect(mermaid.render).toHaveBeenCalledWith('mermaid-m', 'graph TD'),
    );
    fireEvent.change(
      screen.getByRole('textbox', { name: 'Mermaid definition' }),
      { target: { value: 'graph LR' } },
    );
    expect(onChangeBlock).toHaveBeenCalledWith('m', {
      '@type': 'mermaidBlock',
      code: 'graph LR',
    });
  });
});
