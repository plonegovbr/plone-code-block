import { useEffect, useState } from 'react';
import type { RenderOptions, RenderResult } from 'pele';

export interface MermaidDiagramProps {
  /** Id of the diagram, unique in the page. */
  id: string;
  /** Mermaid definition of the diagram. */
  code: string;
}

type RenderAsync = (
  text: string,
  options?: RenderOptions,
) => Promise<RenderResult>;

let loading: Promise<RenderAsync> | undefined;

/**
 * Loads Pele once, the first time a diagram is shown. `pele/lazy` then loads
 * each type of diagram the first time one is drawn.
 */
const loadPele = () => {
  loading ??= import('pele/lazy').then(({ renderAsync }) => renderAsync);
  return loading;
};

/**
 * A Mermaid diagram, drawn in the browser by Pele. On the server, and while
 * Pele loads, it renders nothing.
 */
const MermaidDiagram = ({ id, code }: MermaidDiagramProps) => {
  const [svg, setSVG] = useState('');

  useEffect(() => {
    let current = true;
    loadPele()
      .then((renderAsync) =>
        renderAsync(code, {
          // The ids in the SVG, unique in the page.
          idPrefix: id,
          // Editors type the definition: the diagram gets no links and no
          // images from it.
          links: false,
          images: false,
        }),
      )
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

/** Forgets the loaded Pele. For tests. */
export const resetPele = () => {
  loading = undefined;
};
