import { createRequire } from 'node:module';
import path from 'node:path';
import { defineConfig } from 'vitest/config';

const coreDir = path.resolve(__dirname, '../code-block-core');
const fromCore = createRequire(path.join(coreDir, 'package.json'));
const coreDependency = (name: string, file = '') =>
  path.join(path.dirname(fromCore.resolve(`${name}/package.json`)), file);

export default defineConfig({
  resolve: {
    // `code-block-core` is shared with the Volto app, and its `node_modules`
    // holds the React of the last app installed. Use the React of this one.
    dedupe: ['react', 'react-dom'],
    alias: {
      // The core is tested from its source, so the tests need no build of it.
      '@plonegovbr/code-block-core/styles.css': path.join(
        coreDir,
        'src/styles.css',
      ),
      '@plonegovbr/code-block-core': path.join(coreDir, 'src/index.ts'),
      // Mermaid and react-gist, which the tests mock, resolved as the core
      // resolves them.
      'mermaid/dist/mermaid.esm.mjs': coreDependency(
        'mermaid',
        'dist/mermaid.esm.mjs',
      ),
      'react-gist': coreDependency('react-gist', 'es/index.js'),
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './setupTesting.ts',
    exclude: ['**/node_modules/**'],
    server: {
      deps: {
        // Inline `react-gist` so it uses this app's React 19 even when
        // `code-block-core/node_modules` holds Volto's React 18.
        inline: ['react-gist'],
      },
    },
  },
});
