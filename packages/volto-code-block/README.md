# Code Block for Volto (@plonegovbr/volto-code-block)

Add-on with code, Mermaid diagram and GitHub Gist blocks for [Plone](https://plone.org) projects with [Volto](https://github.com/plone/volto).

[![npm](https://img.shields.io/npm/v/@plonegovbr/volto-code-block)](https://www.npmjs.com/package/@plonegovbr/volto-code-block)
[![](https://img.shields.io/badge/-Storybook-ff4785?logo=Storybook&logoColor=white&style=flat-square)](https://plonegovbr.github.io/plone-code-block/storybook/)
[![CI](https://github.com/plonegovbr/plone-code-block/actions/workflows/main.yml/badge.svg)](https://github.com/plonegovbr/plone-code-block/actions/workflows/main.yml)

## Features

- **Code Block** (`codeBlock`): source code with syntax highlighting, line numbers and a caption.
- **Mermaid Diagram** (`mermaidBlock`): diagrams rendered from their text definition.
- **Gist Block** (`gistBlock`): embedded GitHub Gists.

All blocks are also available inside the grid and accordion blocks, and they are documented for the [`@blocks-schema` endpoint](https://6.docs.plone.org/volto/reference/blocks-schema-endpoint.html) of Volto 19.6 and later.

## Screenshots

### Code Block with Dark style

<img alt="Screenshot" src="https://github.com/plonegovbr/plone-code-block/raw/main/docs/docs/_static/screenshots/block-dark.png" width="500" />

### Code Block with Light style

<img alt="Screenshot" src="https://github.com/plonegovbr/plone-code-block/raw/main/docs/docs/_static/screenshots/block-light.png" width="500" />

## Examples

@plonegovbr/volto-code-block can be seen in action at the following sites:

- [Plone Brasil](https://plone.org.br)

You can also check its [Storybook](https://plonegovbr.github.io/plone-code-block/storybook/), and its [documentation](https://plonegovbr.github.io/plone-code-block/).

## Configuration

### Languages

The languages offered in the block settings are in `config.settings.codeBlock.languages`. Each item is an object containing:

- `label`: Friendly name for the language, for example `Python`.
- `language`: Reference to the `prismjs` language component.

To change them, start from the existing languages in the configuration of your project or add-on. The Mermaid block needs the `mermaid` language for its syntax highlighting, and languages with no grammar are shown as plain text. For example, this adds Markdown highlighting, which is not loaded by default:

```typescript
import type { ConfigType } from '@plone/registry';
import { languages } from '@plonegovbr/volto-code-block';
import type { CodeBlockSettings } from '@plonegovbr/volto-code-block/helpers/languages';

import 'prismjs/components/prism-markdown';

const applyConfig = (config: ConfigType) => {
  const settings = config.settings.codeBlock as CodeBlockSettings;

  config.settings.codeBlock = {
    languages: {
      ...settings.languages,
      markdown: { label: 'Markdown', language: languages.markdown },
    },
  };

  return config;
};

export default applyConfig;
```

### Defaults

`config.blocks.blocksConfig.codeBlock` sets the language and the style used when a block has none:

- `defaultLanguage`: `python`
- `defaultStyle`: `dark`

## Installation

This add-on is developed and tested with Volto 19.6. The `@blocks-schema` endpoint, which serves the documentation of its blocks, requires Volto 19.6.0 or later.

Add `@plonegovbr/volto-code-block` to the `dependencies` and `addons` keys of your `package.json`:

```json
"addons": [
    "@plonegovbr/volto-code-block"
],
"dependencies": {
    "@plonegovbr/volto-code-block": "*"
}
```

Install the dependencies and start Volto. From the `frontend` folder of your project, run:

```shell
make install
make start
```

Or, from the root of your project, run:

```shell
make frontend-install
make frontend-start
```

## Test installation

Visit http://localhost:3000/ in a browser, log in, edit a page, and add a **Code Block**, **Mermaid Diagram** or **Gist Block** from the text group of the block chooser.

## Development

This add-on is developed in the [plone-code-block](https://github.com/plonegovbr/plone-code-block) repository, together with the code editor and views it shares with other frontends, in `@plonegovbr/code-block-core`.
The repository's README explains how to set up the development environment and run the tests.

## Documenting blocks

Each block has a `docs.block.md` next to its schema, which Volto serves through the `@blocks-schema` endpoint.
When you change the fields of a block, update this file too: `src/components/Blocks/docs.test.ts` fails when the documentation and the schema disagree.

## License

The project is licensed under the MIT license.
