---
myst:
  html_meta:
    "description": "Architecture of Code Block for Plone: the packages, what each one does, and the apps that develop them."
    "property=og:description": "Architecture of Code Block for Plone: the packages, what each one does, and the apps that develop them."
    "property=og:title": "🏗️ Architecture overview"
    "keywords": "Plone, architecture, monorepo, plone-code-block, Volto, Plone Aurora, Prism, Pele"
---

# 🏗️ Architecture overview

`plone-code-block` is a {term}`monorepo` with three npm packages, developed, versioned, and released together.

| Package | Registry | Path |
| --- | --- | --- |
| `@plonegovbr/volto-code-block` | npm | `packages/volto-code-block/` |
| `@plonegovbr/aurora-code-block` | npm | `packages/aurora-code-block/` |
| `@plonegovbr/code-block-core` | npm | `packages/code-block-core/` |

A site installs the add-on of its frontend, Volto or Plone Aurora.
Both add-ons depend on the core.
No package runs in the backend.

```{mermaid}
flowchart TD
    volto["@plonegovbr/volto-code-block"] --> core["@plonegovbr/code-block-core"]
    aurora["@plonegovbr/aurora-code-block"] --> core
    core --> prism["Prism"]
    core --> pele["Pele"]
    core --> gist["react-gist"]
```

(architecture-layout-label)=

## 📁 Repository layout

The packages live in `packages/`.
The apps that develop and demonstrate them install them from there.

```text
plone-code-block/
├── packages/
│   ├── code-block-core/     # @plonegovbr/code-block-core
│   ├── volto-code-block/    # @plonegovbr/volto-code-block
│   └── aurora-code-block/   # @plonegovbr/aurora-code-block
├── backend/                 # Demo Plone backend, with the volto and aurora sites
├── volto/                   # The Volto app, with its Storybook
├── aurora/                  # The Plone Aurora app, with its Storybook
├── docs/                    # Sphinx documentation (this site)
├── repository.toml          # The packages and apps, for the release
└── Makefile                 # Top-level commands
```

The backend has no package of its own.
It holds the `demo` project, which creates a Plone site for each frontend, with example content.

(architecture-core-label)=

## 🧩 The core

`@plonegovbr/code-block-core` draws what is inside the blocks.
It depends on React, and on nothing of Volto or Plone Aurora.

-   **Code editor**: a text area over the code, highlighted as it is typed, in the style and with the line numbers of the published block.
-   **Syntax highlighter**: the code highlighted by Prism, with line numbers, highlighted lines, and a button that copies the code.
-   **Mermaid diagram**: the diagram drawn by {term}`Pele` from its definition.
-   **Gist**: the GitHub Gist, loaded by `react-gist`.
-   **Block contents**: the published content of each block, with its caption, without its layout.
-   **Styles**: the Prism themes, and the styles of the editor, the diagrams, the Gists, and the captions.

{doc}`/reference/core-api` lists the exports.

(architecture-addons-label)=

## 🧱 The add-ons

Each add-on registers the blocks in its frontend, with their settings and their layout.

-   **`@plonegovbr/volto-code-block`** registers three Volto blocks, their sidebar forms, and their place in the {guilabel}`Grid` and {guilabel}`Accordion` blocks.
-   **`@plonegovbr/aurora-code-block`** registers the Code Block and the Mermaid Diagram as {term}`Plate` elements, and the Gist Block as a Plone block.
    It also converts the blocks of pages written in Volto, as {doc}`shared-block-data` explains.

{doc}`/reference/configuration` describes what each add-on registers.

(architecture-prism-label)=

## 🖍️ One Prism instance

Each Prism instance has its own grammars and plugins.
The core has its own instance of Prism, in manual mode.
Loading the core makes it the global `Prism`.
The Prism language components and plugins register themselves there.
For this reason, the core loads before any language component.

Another instance can take over the global `Prism` later, such as the one that the HTML block of Volto loads.
The hooks of the plugins read the global `Prism`, and would then fail.
So when the core highlights code, it makes its instance the global `Prism` for that time, and puts the other one back afterwards.
The other instance also gets the plugins it lacks.
The plugins run some handlers later on it, such as the one of Line Highlight on a resize.

(architecture-pele-label)=

## 🧜 Diagrams with Pele

{term}`Pele` draws the Mermaid diagrams in the browser.
It follows the syntax of Mermaid 12.1.
The core loads Pele only when a page has a diagram.
A diagram gets no links and no images from its definition.

```{seealso}
-   {doc}`shared-block-data`: how Volto and Plone Aurora share the data of the blocks.
-   {doc}`/how-to-guides/contribute`: how to work on the repository.
```
