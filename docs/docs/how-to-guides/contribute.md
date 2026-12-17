---
myst:
  html_meta:
    "description": "How to contribute to Code Block for Plone: development setup, tests, news fragments, and pull requests."
    "property=og:description": "How to contribute to Code Block for Plone: development setup, tests, news fragments, and pull requests."
    "property=og:title": "Contribute to Code Block for Plone"
    "keywords": "Plone, contribute, development, testing, plone-code-block"
---

# 🤝 Contribute to Code Block for Plone

This guide covers the development workflow for contributors.
{doc}`/concepts/architecture` describes the packages and the apps of the repository.

(contribute-setup-label)=

## 🔧 Development setup

### Prerequisites

-   [uv](https://6.docs.plone.org/install/create-project-cookieplone.html#uv), for Python.
-   [Node.js 24 and pnpm](https://6.docs.plone.org/install/create-project-cookieplone.html#node-js), through Corepack, for the frontends.
-   [Make](https://6.docs.plone.org/install/create-project-cookieplone.html#make), and [jq](https://jqlang.org/).
-   [Git](https://6.docs.plone.org/install/create-project-cookieplone.html#git).
-   [Docker](https://docs.docker.com/get-docker/), optional, for the acceptance tests and the local stack.

### Clone and install

```shell
git clone git@github.com:plonegovbr/plone-code-block.git
cd plone-code-block
make install
```

`make install` installs the backend app, `backend/`, and both frontend apps, `volto/` and `aurora/`.
Each frontend app installs the packages of `packages/` from the repository.
You can also install each app on its own with `make backend-install`, `make volto-install`, and `make aurora-install`.

### Start the servers

Start the demo backend.
It serves the `volto` and `aurora` sites, with their example content, at `http://localhost:8080`.

```shell
make backend-start
```

In another terminal, start the frontend you work on.

```shell
make volto-start    # Volto, at http://localhost:3000
make aurora-start   # Plone Aurora, at http://localhost:3100
```

To run the whole stack in Docker behind Traefik, use `make stack-build` and `make stack-start`.
It serves the sites at `volto.plone-code-block.localhost` and `aurora.plone-code-block.localhost`.

(contribute-test-label)=

## 🧪 Test

```shell
make test
```

`make test` runs the unit tests of the backend and of both frontends.
The frontends use `vitest`.
The tests live next to the source code, as `*.test.ts` and `*.test.tsx` files.

### Lint and format

```shell
make lint
make format
make i18n
```

`make lint` checks the code and the types of the backend and of both frontends.
`make format` applies the automatic fixes.
`make i18n` updates and checks the translations of both frontends.

### Acceptance tests

Both frontends run Playwright acceptance tests against the same acceptance backend, on port 55001.

```shell
make acceptance-backend-start
make acceptance-volto-dev-start    # or make acceptance-aurora-dev-start
make acceptance-volto-test         # or make acceptance-aurora-test
```

(contribute-block-docs-label)=

### Block documentation

Each block has a `docs.block.md` file next to its schema.
When you change the fields of a block, update this file too.
A test of each add-on fails when the documentation and the schema disagree.

(contribute-storybook-label)=

## 📖 Storybook

```shell
make storybook-start
```

It starts the Storybooks of both apps, and opens the one of the Plone Aurora app at `http://localhost:6106`.
That Storybook shows the stories of the Volto app too.
`make storybook-build` builds them, composed, in `.storybook-build`.
`make storybook-test` tests every story of the build: rendering, play functions, and accessibility.

(contribute-docs-label)=

## 📚 Documentation

```shell
make docs-install
make docs-livehtml
```

The documentation builds with the virtual environment of the backend app.
`make docs-livehtml` serves it at `http://localhost:8050`, and rebuilds it on changes.
In the `docs/` folder, `make vale` checks its style, and `make linkcheckbroken` checks its links.

(contribute-changelog-label)=

## 📝 Changelog

The repository uses [towncrier](https://towncrier.readthedocs.io/en/stable/) for its change logs.
Each package in `packages/` has its own `news/` folder.
The repository has one at its root, for the apps, the documentation, and the tooling.

When you make a change, add a news fragment to the folder of what you changed.

```shell
# For a change tracked by a GitHub issue:
echo "Added the Rust language." > packages/code-block-core/news/42.feature

# For a change without an issue:
echo "Fixed the alignment of the caption." > packages/volto-code-block/news/+caption.bugfix
```

The fragment types are `breaking`, `feature`, `bugfix`, `internal`, and `documentation`.

```{note}
A fragment without an issue starts with `+`, for example `+caption.bugfix`.
```

(contribute-pull-requests-label)=

## 📤 Pull requests

1.  Create your branch from `main`.
1.  Make your changes, add tests, and add a news fragment.
1.  Run `make test` and `make lint`.
1.  Push, and open a pull request against `main`.

```{seealso}
-   {doc}`/concepts/architecture`: the structure of the repository.
-   {doc}`/reference/blocks`: the fields of each block.
```
