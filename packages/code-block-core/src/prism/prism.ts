import './manual';
import Prism from 'prismjs/components/prism-core';

// The only Prism of the add-ons. `prismjs` would be a second instance, and each
// instance has its own grammars and plugins. Importing this module first also
// makes it the global `Prism`, where the language components and the plugins
// register themselves.
export default Prism;

type GlobalPrism = { plugins?: Record<string, unknown> };

/**
 * Highlights an element with this Prism and its plugins.
 *
 * Another `prism-core`, such as the one Volto's HTML block loads, takes over
 * the global `Prism`, and the plugins' hooks, which run on this instance, read
 * the global one: Line Highlight then fails, or adds its hook to the other
 * instance until the list of hooks overflows. So this Prism is the global one
 * while it highlights, and the other one is put back afterwards. The other
 * instance also gets the plugins it lacks, for the handlers that the plugins
 * run later, such as Line Highlight's on a resize.
 *
 * @param element the `code` element to highlight.
 */
export const highlightElement = (element: Element) => {
  if (typeof window === 'undefined') {
    Prism.highlightElement(element);
    return;
  }
  const scope = window as { Prism?: GlobalPrism };
  const other = scope.Prism;
  if (!other || other === (Prism as unknown)) {
    Prism.highlightElement(element);
    return;
  }
  other.plugins ??= {};
  for (const [name, plugin] of Object.entries(Prism.plugins)) {
    other.plugins[name] ??= plugin;
  }
  scope.Prism = Prism as unknown as GlobalPrism;
  try {
    Prism.highlightElement(element);
  } finally {
    scope.Prism = other;
  }
};
