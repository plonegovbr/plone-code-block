---
myst:
  html_meta:
    "description": "Code Block for Plone adds code, Mermaid diagram, and GitHub Gist blocks to Plone sites with Volto or Plone Aurora."
    "property=og:description": "Code Block for Plone adds code, Mermaid diagram, and GitHub Gist blocks to Plone sites with Volto or Plone Aurora."
    "property=og:title": "Code Block for Plone"
    "keywords": "Plone, Volto, Plone Aurora, code block, syntax highlighting, Mermaid, GitHub Gist, add-on"
---

# 💻 Code Block for Plone

Code Block for Plone adds three blocks to Plone sites: source code, Mermaid diagrams, and GitHub Gists.

```{image} /_static/screenshots/block-dark.png
:alt: A Code Block in Volto with the dark style, showing Python code with line numbers and a caption.
```

With the add-ons, you can:

-   🖍️ Show source code with syntax highlighting, in a dark or a light style.
-   🔢 Number the lines, start the numbers at any line, and highlight the lines that matter.
-   📋 Let visitors copy the code with one click.
-   🧜 Draw diagrams from their Mermaid text definition.
-   🐙 Embed a GitHub Gist, whole or one of its files.
-   🏷️ Add a caption below each block.

(index-frontend-label)=

## 🧭 Choose your frontend

A Plone site runs one frontend: Volto or Plone Aurora.
Code Block for Plone has an add-on for each.
The blocks need nothing in the backend.

````{grid} 1 1 2 2
:gutter: 3

```{grid-item-card} 🌋 Volto
:link: how-to-guides/install-volto
:link-type: doc

Install `@plonegovbr/volto-code-block`, for sites on Volto 19.
```

```{grid-item-card} 🌅 Plone Aurora
:link: how-to-guides/install-aurora
:link-type: doc

Install `@plonegovbr/aurora-code-block`, for sites on Plone Aurora 1.0, in alpha.
```
````

Both add-ons store the same block data.
A page written in Volto shows the same in Plone Aurora.

(index-packages-label)=

## 📦 Packages

The project publishes three packages, released together with the same version.

| Package | What it is | License |
| --- | --- | --- |
| `@plonegovbr/volto-code-block` | The add-on for sites with Volto | MIT |
| `@plonegovbr/aurora-code-block` | The add-on for sites with Plone Aurora | MIT |
| `@plonegovbr/code-block-core` | The code editor, syntax highlighter, Mermaid diagram, and GitHub Gist views, shared by both add-ons | MIT |

The core comes with either add-on.
You do not install it yourself.

(index-docs-label)=

## 📚 Documentation

````{grid} 1 1 2 2
:gutter: 3

```{grid-item-card} 🎓 Tutorials
:link: tutorials/index
:link-type: doc

Add your first Code Block, and draw your first diagram.
```

```{grid-item-card} 🛠️ How-to guides
:link: how-to-guides/index
:link-type: doc

Install the add-ons, add a language, change the defaults, and contribute.
```

```{grid-item-card} 📖 Reference
:link: reference/index
:link-type: doc

The blocks and their fields, the settings, the languages, the core API, and the styles.
```

```{grid-item-card} 💡 Concepts
:link: concepts/index
:link-type: doc

How the packages fit together, and how Volto and Plone Aurora share the block data.
```
````

(index-links-label)=

## 🔗 Links

-   [GitHub repository](https://github.com/plonegovbr/plone-code-block)
-   [Storybook, with the components of both add-ons](https://plonegovbr.github.io/plone-code-block/storybook/)
-   [npm: `@plonegovbr/volto-code-block`](https://www.npmjs.com/package/@plonegovbr/volto-code-block)
-   [npm: `@plonegovbr/aurora-code-block`](https://www.npmjs.com/package/@plonegovbr/aurora-code-block)
-   [npm: `@plonegovbr/code-block-core`](https://www.npmjs.com/package/@plonegovbr/code-block-core)

(index-credits-label)=

## 🙏 Credits

Code Block for Plone is maintained by [PloneGov-BR](https://github.com/plonegovbr).
[Plone Brasil](https://plone.org.br) uses it on its site.

```{toctree}
:maxdepth: 2
:hidden: true

tutorials/index
how-to-guides/index
reference/index
concepts/index
```

```{toctree}
:caption: Appendices
:maxdepth: 1
:hidden: true

glossary
genindex
```
