import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, waitFor } from '@testing-library/react';
import { renderAsync } from 'pele/lazy';
import MermaidBlockContent from './MermaidBlockContent';
import { resetPele } from './MermaidDiagram';

vi.mock('pele/lazy', () => ({
  renderAsync: vi.fn(async () => ({ svg: '<svg class="diagram"></svg>' })),
}));

beforeEach(() => {
  vi.clearAllMocks();
  resetPele();
});

describe('MermaidBlockContent', () => {
  it('renders nothing without code', () => {
    const { container } = render(<MermaidBlockContent block="a" />);
    expect(container.innerHTML).toBe('');
  });

  it('leaves rendering the diagram to Pele, without links or images', async () => {
    render(<MermaidBlockContent block="a" code="graph TD" />);
    await waitFor(() => expect(renderAsync).toHaveBeenCalled());
    expect(renderAsync).toHaveBeenCalledWith('graph TD', {
      idPrefix: 'mermaid-a',
      links: false,
      images: false,
    });
  });

  it('gives a diagram without a block id an id of its own', async () => {
    render(
      <>
        <MermaidBlockContent code="graph TD" />
        <MermaidBlockContent code="graph LR" />
      </>,
    );
    await waitFor(() => expect(renderAsync).toHaveBeenCalledTimes(2));
    const ids = vi
      .mocked(renderAsync)
      .mock.calls.map((call) => call[1]?.idPrefix as string);
    expect(new Set(ids).size).toBe(2);
    for (const id of ids) {
      expect(id).toMatch(/^mermaid-[\w-]+$/);
    }
  });

  it('shows the diagram and its caption', async () => {
    const { container } = render(
      <MermaidBlockContent block="a" code="graph TD" caption_title="A title" />,
    );
    await waitFor(() =>
      expect(container.querySelector('.mermaidDiagram svg')).not.toBeNull(),
    );
    expect(container.querySelector('.codeBlockCaption')).not.toBeNull();
  });

  it('draws nothing for an invalid definition', async () => {
    vi.mocked(renderAsync).mockRejectedValueOnce(new Error('Parse error'));
    const { container } = render(
      <MermaidBlockContent block="a" code="not a diagram" />,
    );
    await waitFor(() => expect(renderAsync).toHaveBeenCalled());
    expect(container.querySelector('.mermaidDiagram')).toBeNull();
  });
});
