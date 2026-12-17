# Code Block for Plone (plone-code-block)

Add-ons with code, Mermaid diagram and GitHub Gist blocks for [Plone](https://plone.org) projects, for both [Volto](https://github.com/plone/volto) and [Plone Aurora](https://github.com/plone/aurora).

[![CI](https://github.com/plonegovbr/plone-code-block/actions/workflows/main.yml/badge.svg)](https://github.com/plonegovbr/plone-code-block/actions/workflows/main.yml)
[![Documentation](https://img.shields.io/badge/docs-GitHub%20Pages-blue)](https://plonegovbr.github.io/plone-code-block/)
[![Storybook](https://img.shields.io/badge/-Storybook-ff4785?logo=Storybook&logoColor=white&style=flat-square)](https://plonegovbr.github.io/plone-code-block/storybook/)

**plone-code-block** is a monorepo that ships three npm packages, released together in the same version.
A site installs the add-on of its frontend, Volto or Plone Aurora, which brings the shared core with it.
Both add-ons store the same block data, so a page written in one frontend shows the same in the other.

| Package | Registry | Description |
| --- | --- | --- |
| [`@plonegovbr/volto-code-block`](https://github.com/plonegovbr/plone-code-block/tree/main/packages/volto-code-block) | [npm](https://www.npmjs.com/package/@plonegovbr/volto-code-block) | Volto add-on: blocks, settings and layout |
| [`@plonegovbr/aurora-code-block`](https://github.com/plonegovbr/plone-code-block/tree/main/packages/aurora-code-block) | [npm](https://www.npmjs.com/package/@plonegovbr/aurora-code-block) | Plone Aurora add-on: blocks, settings and layout |
| [`@plonegovbr/code-block-core`](https://github.com/plonegovbr/plone-code-block/tree/main/packages/code-block-core) | [npm](https://www.npmjs.com/package/@plonegovbr/code-block-core) | Host-neutral code editor, syntax highlighter, Mermaid diagram and GitHub Gist views shared by both add-ons |

## Features

- **Code Block / Code Snippet** (`codeBlock`): source code with syntax highlighting, line numbers, a copy button and a caption.
- **Mermaid Diagram** (`mermaidBlock`): diagrams rendered from their text definition, with a live preview while editing.
- **Gist Block** (`gistBlock`): embedded GitHub Gists, whole or one of their files.

No backend add-on is required.

### Screenshots

#### Code Block with Dark style

<img alt="Code Block with Dark style" src="https://github.com/plonegovbr/plone-code-block/raw/main/docs/docs/_static/screenshots/block-dark.png" width="500" />

#### Code Block with Light style

<img alt="Code Block with Light style" src="https://github.com/plonegovbr/plone-code-block/raw/main/docs/docs/_static/screenshots/block-light.png" width="500" />

You can also explore the components and guides in the [Storybook](https://plonegovbr.github.io/plone-code-block/storybook/).

## Documentation

Full documentation is available at **[plonegovbr.github.io/plone-code-block](https://plonegovbr.github.io/plone-code-block/)**.

- [Install the add-on in a Volto project](https://plonegovbr.github.io/plone-code-block/how-to-guides/install-volto.html)
- [Install the add-on in a Plone Aurora project](https://plonegovbr.github.io/plone-code-block/how-to-guides/install-aurora.html)
- [Add your first Code Block](https://plonegovbr.github.io/plone-code-block/tutorials/first-code-block.html)
- [Add a language to the Code Block](https://plonegovbr.github.io/plone-code-block/how-to-guides/add-a-language.html)
- [Full reference](https://plonegovbr.github.io/plone-code-block/reference/)

## Installation

- For **Volto**, see [`packages/volto-code-block/README.md`](https://github.com/plonegovbr/plone-code-block/blob/main/packages/volto-code-block/README.md).
- For **Plone Aurora**, see [`packages/aurora-code-block/README.md`](https://github.com/plonegovbr/plone-code-block/blob/main/packages/aurora-code-block/README.md).

## Development

### Repository structure

```text
plone-code-block/
├── backend/                     # Demo Plone backend with example content for /volto and /aurora
├── volto/                       # Volto app to develop and test @plonegovbr/volto-code-block
├── aurora/                      # Plone Aurora app to develop and test @plonegovbr/aurora-code-block
└── packages/
    ├── code-block-core/         # @plonegovbr/code-block-core
    ├── volto-code-block/        # @plonegovbr/volto-code-block
    └── aurora-code-block/       # @plonegovbr/aurora-code-block
```

### Prerequisites

- [uv](https://6.docs.plone.org/install/create-project-cookieplone.html#uv)
- [Node.js 24 and pnpm](https://6.docs.plone.org/install/create-project-cookieplone.html#node-js) (via Corepack)
- [Make](https://6.docs.plone.org/install/create-project-cookieplone.html#make)
- [Git](https://6.docs.plone.org/install/create-project-cookieplone.html#git)
- [Docker](https://docs.docker.com/get-started/get-docker/) (optional, for acceptance tests and the local stack)

### Installation

```shell
git clone git@github.com:plonegovbr/plone-code-block.git
cd plone-code-block
make install
```

You can also install each component on its own with `make backend-install`, `make volto-install`, and `make aurora-install`.

### Start developing

Start the demo backend (serves the `/volto` and `/aurora` sites on http://localhost:8080):

```shell
make backend-start
```

Then start one or both frontends in separate terminal sessions:

```shell
make volto-start    # http://localhost:3000
make aurora-start   # http://localhost:3100
```

To run the whole stack in Docker behind Traefik (`volto.plone-code-block.localhost` and `aurora.plone-code-block.localhost`), use `make stack-build` and `make stack-start`.

### Storybook

```shell
make storybook-start
```

It starts the Storybooks of both apps, and opens the Aurora app's at http://localhost:6106, which shows the Volto app's too: the guides, the core, and both add-ons.
`make storybook-build` builds them composed in `.storybook-build`, and `make storybook-test` tests every story of that build (render, play functions, and accessibility).

### Code quality and unit tests

```shell
make format    # Auto-fix formatting (backend, volto, aurora)
make lint      # Lint and type check (backend, volto, aurora)
make test      # Run unit tests (backend, volto, aurora)
make i18n      # Sync / check translations (volto, aurora)
```

### Acceptance tests

Both frontends run Playwright acceptance tests against the same acceptance backend on port 55001:

```shell
make acceptance-backend-start
make acceptance-volto-dev-start    # or make acceptance-aurora-dev-start
make acceptance-volto-test         # or make acceptance-aurora-test
```

Run `make help` to list all available commands.

## License

The project is licensed under the MIT license.

## Credits and acknowledgements

Generated using [Cookieplone](https://github.com/plone/cookieplone). A special thanks to all contributors and supporters!
