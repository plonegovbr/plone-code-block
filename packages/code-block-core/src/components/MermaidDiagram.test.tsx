import { beforeEach, describe, expect, it } from 'vitest';
import { render, waitFor } from '@testing-library/react';
import MermaidDiagram, { resetPele } from './MermaidDiagram';

// Pele itself, not a mock: the diagrams are drawn as they are on a page.
beforeEach(() => {
  resetPele();
});

describe('MermaidDiagram', () => {
  it('draws a flowchart', async () => {
    const { container } = render(
      <MermaidDiagram id="mermaid-a" code={'flowchart LR\n  A --> B'} />,
    );
    await waitFor(() =>
      expect(
        container.querySelector('.mermaidDiagram svg.pele'),
      ).not.toBeNull(),
    );
    expect(container.querySelector('svg')?.textContent).toContain('A');
  });

  it('draws a kanban board, which Mermaid 10 could not', async () => {
    const code = [
      'kanban',
      '  todo[To do]',
      '    release[Release the add-ons]',
      '  done[Done]',
      '    pele[Render diagrams with Pele]',
    ].join('\n');
    const { container } = render(
      <MermaidDiagram id="mermaid-board" code={code} />,
    );
    await waitFor(() =>
      expect(container.querySelector('.mermaidDiagram svg')).not.toBeNull(),
    );
    // Without a canvas to measure the text, as here, long cards are cut.
    expect(container.querySelector('svg')?.textContent).toContain(
      'Release the add-ons',
    );
  });

  it('names the drawing with ids of its own', async () => {
    const code = 'flowchart LR\n  accTitle: Steps\n  A --> B';
    const { container } = render(
      <MermaidDiagram id="mermaid-ids" code={code} />,
    );
    await waitFor(() =>
      expect(container.querySelector('.mermaidDiagram svg')).not.toBeNull(),
    );
    expect(container.querySelector('#mermaid-ids-title')?.textContent).toBe(
      'Steps',
    );
  });

  it('keeps markup typed in a label as text', async () => {
    const { container } = render(
      <MermaidDiagram
        id="mermaid-markup"
        code={'flowchart LR\n  A["<img src=x onerror=alert(1)>"] --> B'}
      />,
    );
    await waitFor(() =>
      expect(container.querySelector('.mermaidDiagram svg')).not.toBeNull(),
    );
    expect(container.querySelector('img')).toBeNull();
    expect(container.querySelector('[onerror]')).toBeNull();
  });

  it('turns no node into a link', async () => {
    const code = 'flowchart LR\n  A --> B\n  click A "https://example.com"';
    const { container } = render(
      <MermaidDiagram id="mermaid-link" code={code} />,
    );
    await waitFor(() =>
      expect(container.querySelector('.mermaidDiagram svg')).not.toBeNull(),
    );
    expect(container.querySelector('a')).toBeNull();
  });

  it('draws nothing for an invalid definition', async () => {
    const { container } = render(
      <MermaidDiagram id="mermaid-bad" code="not a diagram" />,
    );
    // Gives Pele the time to load and to refuse the definition.
    await new Promise((resolve) => setTimeout(resolve, 200));
    expect(container.querySelector('.mermaidDiagram')).toBeNull();
  });
});
