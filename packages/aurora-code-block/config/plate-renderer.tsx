import type { PlateRendererExtension } from '@plone/plate/extensions';
import { enhanceRendererPlugins } from '../components/Plate/codeBlockBaseKit';

/**
 * Plate renderer extension collected by Plone Aurora's `somersault-renderer`
 * preset: renders our native Plate `codeBlock` (Prism-highlighted on SSR) and
 * `mermaidBlock` elements on published pages.
 */
const extension: PlateRendererExtension = {
  plugins: enhanceRendererPlugins,
};

export default extension;
