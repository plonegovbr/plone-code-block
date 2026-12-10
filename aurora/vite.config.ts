import { reactRouter } from '@react-router/dev/vite';
import { defineConfig } from 'vite';
import { PloneAuroraVitePlugin } from '@plone/aurora/vite';

export default defineConfig({
  // `PloneAuroraVitePlugin()` goes before `reactRouter()`.
  plugins: [PloneAuroraVitePlugin(), reactRouter()],
  resolve: {
    tsconfigPaths: true,
    // `../packages/code-block-core` is shared with the Volto app in `../volto`,
    // and its `node_modules` holds the React of the last app installed.
    // Always use the React of this app.
    dedupe: ['react', 'react-dom'],
  },
  ssr: {
    // `code-block-core` imports `react-gist` from its own `node_modules`.
    // When `../volto` was installed last, externalizing `react-gist` lets
    // Node load it from Volto's store with React 18, bypassing `resolve.dedupe`.
    noExternal: ['react-gist'],
  },
  server: {
    port: 3100,
  },
});
