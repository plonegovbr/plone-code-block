# Code Block for Plone Aurora (@plonegovbr/aurora-code-block)

Add-on with code, Mermaid diagram and GitHub Gist blocks for [Plone](https://plone.org) projects with [Plone Aurora](https://github.com/plone/aurora).

[![npm](https://img.shields.io/npm/v/@plonegovbr/aurora-code-block)](https://www.npmjs.com/package/@plonegovbr/aurora-code-block)
[![](https://img.shields.io/badge/-Storybook-ff4785?logo=Storybook&logoColor=white&style=flat-square)](https://plonegovbr.github.io/plone-code-block/storybook/)
[![CI](https://github.com/plonegovbr/plone-code-block/actions/workflows/main.yml/badge.svg)](https://github.com/plonegovbr/plone-code-block/actions/workflows/main.yml)

## Features

- **Code Snippet** (`codeBlock`): source code with syntax highlighting, line numbers, a copy button and a caption. The code is typed in the block itself.
- **Mermaid Diagram** (`mermaidBlock`): diagrams drawn from their text definition, with a preview below the definition while you type it.
- **Gist Block** (`gistBlock`): embedded GitHub Gists, whole or one of their files.

The blocks store the same data as those of [`@plonegovbr/volto-code-block`](https://www.npmjs.com/package/@plonegovbr/volto-code-block), and both add-ons share their code editor, highlighting and views through [`@plonegovbr/code-block-core`](https://www.npmjs.com/package/@plonegovbr/code-block-core).
A page written in Volto shows the same in Plone Aurora, and the other way around.

Each block has the width, alignment and, for the code and the Gist, size settings of Plone Aurora: a block aligned to the left or right floats, and the text flows next to it.

### The Code Snippet and the Plate code block

The editor of Plone Aurora has a code block of its own, **Code Block** in the slash menu, so this add-on calls its block **Code Snippet**.

Plone Aurora converts the `codeBlock` blocks of pages written in Volto to its own code block, and drops their style, line numbers and other settings.
With this add-on installed, it keeps them as Code Snippets instead, with all their settings.

## Installation

Add `@plonegovbr/aurora-code-block` to the dependencies of your Plone Aurora app:

```shell
pnpm add @plonegovbr/aurora-code-block
```

Then add it to the add-ons in the app's `registry.config.ts`:

```ts
import { addons } from '@plone/aurora/registry.config';

addons.push('@plonegovbr/aurora-code-block');

export { addons };
```

## Test installation

Start Plone Aurora, log in, edit a page, type `/` in an empty paragraph, and choose **Code Snippet**, **Mermaid Diagram** or **Gist Block**.

## Configuration

### Languages

The languages offered in the block settings are in `config.settings.codeBlock.languages`. Each item is an object containing:

- `label`: Friendly name for the language, for example `Python`.
- `language`: Reference to the `prismjs` language component.

To change them, start from the existing languages in the configuration of your project or add-on. The Mermaid block needs the `mermaid` language for its syntax highlighting, and languages with no grammar are shown as plain text. For example, this adds Markdown highlighting, which is not loaded by default:

```typescript
import type { ConfigType } from '@plone/registry';
import { languages } from '@plonegovbr/aurora-code-block';
import type { CodeBlockSettings } from '@plonegovbr/aurora-code-block';

import 'prismjs/components/prism-markdown';

export default function install(config: ConfigType) {
  const settings = config.settings.codeBlock as CodeBlockSettings;

  config.settings.codeBlock = {
    languages: {
      ...settings.languages,
      markdown: { label: 'Markdown', language: languages.markdown },
    },
  };

  return config;
}
```

A new Code Snippet is in Python, with the dark style.

## Development

This add-on is developed in the [plone-code-block](https://github.com/plonegovbr/plone-code-block) repository, in the Plone Aurora app in its `aurora` folder, which installs the add-on from this folder.
That app's README explains how to start it and run the tests.
To see the add-on's stories, run `make storybook-start` in `aurora/`, or in the repository's root to see them next to the Volto add-on's.

## Documenting blocks

Each block has a `docs.block.md` next to its schema, which documents its fields.
When you change the fields of a block, update this file too: `components/Blocks/docs.test.ts` fails when the documentation and the schema disagree.

## License

The project is licensed under the MIT license.
