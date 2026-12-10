import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, waitFor } from '@testing-library/react';
import mermaid from 'mermaid/dist/mermaid.esm.mjs';
import MermaidBlockContent from './MermaidBlockContent';
import { resetMermaid } from './MermaidDiagram';

vi.mock('mermaid/dist/mermaid.esm.mjs', () => ({
  default: {
    initialize: vi.fn(),
    render: vi.fn(async () => ({ svg: '<svg class="diagram"></svg>' })),
  },
}));

beforeEach(() => {
  vi.clearAllMocks();
  resetMermaid();
});

describe('MermaidBlockContent', () => {
  it('renders nothing without code', () => {
    const { container } = render(<MermaidBlockContent block="a" />);
    expect(container.innerHTML).toBe('');
  });

  it('leaves rendering the diagram to the block', async () => {
    render(<MermaidBlockContent block="a" code="graph TD" />);
    await waitFor(() => expect(mermaid.render).toHaveBeenCalled());
    expect(mermaid.initialize).toHaveBeenCalledWith(
      expect.objectContaining({ startOnLoad: false }),
    );
    expect(mermaid.render).toHaveBeenCalledWith('mermaid-a', 'graph TD');
  });

  it('gives a diagram without a block id an id of its own', async () => {
    render(
      <>
        <MermaidBlockContent code="graph TD" />
        <MermaidBlockContent code="graph LR" />
      </>,
    );
    await waitFor(() => expect(mermaid.render).toHaveBeenCalledTimes(2));
    const ids = vi
      .mocked(mermaid.render)
      .mock.calls.map((call: unknown[]) => call[0] as string);
    expect(new Set(ids).size).toBe(2);
    for (const id of ids) {
      expect(id).toMatch(/^mermaid-[\w-]+$/);
    }
  });

  it('loads Mermaid once for all the diagrams', async () => {
    render(
      <>
        <MermaidBlockContent block="a" code="graph TD" />
        <MermaidBlockContent block="b" code="graph LR" />
      </>,
    );
    await waitFor(() => expect(mermaid.render).toHaveBeenCalledTimes(2));
    expect(mermaid.initialize).toHaveBeenCalledTimes(1);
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
    vi.mocked(mermaid.render).mockRejectedValueOnce(new Error('Parse error'));
    const { container } = render(
      <MermaidBlockContent block="a" code="not a diagram" />,
    );
    await waitFor(() => expect(mermaid.render).toHaveBeenCalled());
    expect(container.querySelector('.mermaidDiagram')).toBeNull();
  });
});
