import { copyFileSync } from 'node:fs';
import { defineConfig } from 'tsup';

export default defineConfig({
  entry: { index: 'src/index.ts' },
  format: ['esm', 'cjs'],
  dts: true,
  sourcemap: true,
  clean: true,
  target: 'es2020',
  // Pele is external, so that the app's bundler splits it, and each diagram
  // type it loads, from the page.
  external: ['react', 'react-dom', 'react/jsx-runtime', 'pele', 'react-gist'],
  // Prism is bundled. Prism reads its `manual` flag when it loads, so the
  // module that sets the flag has to run before it, and the languages and the
  // plugins after it. An external Prism would be imported at the top of the
  // bundle, before any of them.
  noExternal: [/^prismjs/],
  onSuccess: async () => {
    copyFileSync('src/styles.css', 'dist/styles.css');
  },
});
