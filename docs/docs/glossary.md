---
myst:
  html_meta:
    "description": "Glossary of terms used in the Code Block for Plone documentation."
    "property=og:description": "Glossary of terms used in the Code Block for Plone documentation."
    "property=og:title": "📖 Glossary"
    "keywords": "Plone, glossary, terms, plone-code-block"
---

(glossary-label)=

# 📖 Glossary

```{glossary}
:sorted: true

add-on
    An add-on extends the functionality of Plone or of one of its frontends.
    Code Block for Plone has an add-on for Volto and an add-on for Plone Aurora.

    -   [Volto add-ons](https://github.com/collective/awesome-volto#readme)

block
    A unit of content that an editor places on a page.
    Code Block for Plone provides the Code Block, the Mermaid Diagram, and the Gist Block.

caption
    The title and the description below a block.
    All three blocks of Code Block for Plone have one.

Code Block
codeBlock
    The block that shows source code with syntax highlighting.
    Its type is `codeBlock`, in Volto and in Plone Aurora.

Gist
GitHub Gist
    A snippet of code, or a set of files, shared on [GitHub Gist](https://docs.github.com/en/get-started/writing-on-github/editing-and-sharing-content-with-gists).

Gist Block
gistBlock
    The block that embeds a {term}`GitHub Gist`.
    Its type is `gistBlock`.

grammar
    The rules that Prism uses to split the code of a language into tokens to highlight.
    A Prism language component registers the grammar of its language.

Markedly Structured Text
MyST
    [Markedly Structured Text (MyST)](https://myst-parser.readthedocs.io/en/latest/) is a rich and extensible flavor of Markdown used to author this documentation.

Mermaid
    A text syntax for diagrams, such as flowcharts and sequence diagrams.
    See the [Mermaid documentation](https://mermaid.js.org/).

Mermaid Diagram
mermaidBlock
    The block that draws a diagram from its {term}`Mermaid` definition.
    Its type is `mermaidBlock`.

monorepo
    A repository that contains several packages developed and released together.
    `plone-code-block` is a monorepo with three npm packages.

Pele
    The library that draws the diagrams of the Mermaid Diagram block in the browser.
    It follows the syntax of Mermaid 12.1.
    See [Pele](https://pele.run/).

Plate
    The rich text editor framework of Plone Aurora.
    In Plone Aurora, the Code Block and the Mermaid Diagram are Plate elements.

Plone
    [Plone](https://plone.org/) is an open-source content management system trusted by governments, universities, and businesses worldwide.

Plone Aurora
Aurora
    [Plone Aurora](https://github.com/plone/aurora) is the frontend of Plone built with React Router, React 19, and a block editor based on {term}`Plate`.
    `@plonegovbr/aurora-code-block` is its add-on of Code Block for Plone.

Plone Sphinx Theme
plone-sphinx-theme
    [Plone Sphinx Theme](https://plone-sphinx-theme.readthedocs.io/) is the Sphinx theme used by this documentation.

Prism
    [Prism](https://prismjs.com/) is the syntax highlighter of the Code Block.

Sphinx
    [Sphinx](https://www.sphinx-doc.org/en/master/) is the documentation generator used to build this site from MyST Markdown sources.

Storybook
    A tool that shows the components of a frontend in isolation, with their variants.
    The Storybook of this project shows the components of the core and of both add-ons.

Volto
    [Volto](https://github.com/plone/volto) is the React-based frontend for Plone 6.
    `@plonegovbr/volto-code-block` is its add-on of Code Block for Plone.
```
