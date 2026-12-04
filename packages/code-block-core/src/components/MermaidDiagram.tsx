import { useEffect, useState } from 'react';

export interface MermaidDiagramProps {
  /** Id of the diagram, unique in the page. */
  id: string;
  /** Mermaid definition of the diagram. */
  code: string;
}

interface MermaidApi {
  initialize: (config: Record<string, unknown>) => void;
  render: (id: string, code: string) => Promise<{ svg: string }>;
}

let loading: Promise<MermaidApi> | undefined;

/** Loads Mermaid once, the first time a diagram is shown. */
const loadMermaid = () => {
  loading ??= import('mermaid/dist/mermaid.esm.mjs').then(
    ({ default: mermaid }: { default: MermaidApi }) => {
      // The diagrams are rendered here. With `startOnLoad`, Mermaid would also
      // treat any element with the `mermaid` class as a diagram.
      mermaid.initialize({
        startOnLoad: false,
        flowchart: { useMaxWidth: false, htmlLabels: true },
      });
      return mermaid;
    },
  );
  return loading;
};

/**
 * A Mermaid diagram, drawn in the browser. On the server, and while Mermaid
 * loads, it renders nothing.
 */
const MermaidDiagram = ({ id, code }: MermaidDiagramProps) => {
  const [svg, setSVG] = useState('');

  useEffect(() => {
    let current = true;
    loadMermaid()
      .then((mermaid) => mermaid.render(id, code))
      .then(({ svg }) => current && setSVG(svg))
      // An invalid definition draws nothing.
      .catch(() => current && setSVG(''));
    return () => {
      current = false;
    };
  }, [id, code]);

  return svg ? (
    <div className="mermaidDiagram" dangerouslySetInnerHTML={{ __html: svg }} />
  ) : null;
};

export default MermaidDiagram;

/** Forgets the loaded Mermaid. For tests. */
export const resetMermaid = () => {
  loading = undefined;
};
