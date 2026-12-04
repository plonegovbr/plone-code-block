import { defineConfig } from 'vitest/config';
import voltoVitestConfig from '@plone/volto/vitest.config.mjs';
import path from 'path';

const voltoDir = path.resolve(__dirname, '../../volto/core/packages/volto');

const coreDir = path.resolve(__dirname, '../code-block-core');

// The core is tested from its source, so the tests need no build of it.
const aliases = {
  '@plone/volto': path.join(voltoDir, 'src'),
  '@plonegovbr/volto-code-block': path.resolve(__dirname, './src'),
  '@plonegovbr/code-block-core/styles.css': path.join(coreDir, 'src/styles.css'),
  '@plonegovbr/code-block-core': path.join(coreDir, 'src/index.ts'),
};

// Volto's webpack also looks up bare imports (`@loadable/component`,
// `classnames`, ...) in Volto's own node_modules. pnpm does not expose them
// to this package, so fall back to resolving them from Volto, as webpack does.
const resolveFromVolto = {
  name: 'resolve-from-volto',
  enforce: 'pre',
  async resolveId(source, importer, options) {
    if (
      !importer ||
      source.startsWith('.') ||
      source.startsWith('\0') ||
      path.isAbsolute(source) ||
      importer.startsWith(voltoDir)
    ) {
      return null;
    }
    const resolved = await this.resolve(source, importer, {
      ...options,
      skipSelf: true,
    });
    if (resolved) {
      return resolved;
    }
    return this.resolve(source, path.join(voltoDir, 'package.json'), {
      ...options,
      skipSelf: true,
    });
  },
};

// This package lives in `packages/`, outside the Volto app in `volto/`, so Vite
// finds no workspace above it and serves only this package's files. Allow the
// whole repository: the Volto app (Volto in `volto/core`, `node_modules`) and
// the other packages.
const server = {
  fs: {
    allow: [path.resolve(__dirname, '../..')],
  },
};

export default defineConfig({
  ...voltoVitestConfig,
  server,
  resolve: {
    alias: aliases,
  },
  test: {
    ...voltoVitestConfig.test,
    // Volto's own projects carry their own aliases and plugins, so add ours
    // to each one.
    projects: voltoVitestConfig.test.projects.map((project) => ({
      ...project,
      server,
      plugins: [resolveFromVolto, ...project.plugins],
      resolve: {
        ...project.resolve,
        alias: { ...project.resolve.alias, ...aliases },
      },
    })),
  },
});
