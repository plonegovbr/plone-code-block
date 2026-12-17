---
myst:
  html_meta:
    "description": "How Volto and Plone Aurora share the data of the Code Block, the Mermaid Diagram, and the Gist Block."
    "property=og:description": "How Volto and Plone Aurora share the data of the Code Block, the Mermaid Diagram, and the Gist Block."
    "property=og:title": "🔁 Shared block data"
    "keywords": "Plone, Volto, Plone Aurora, block data, Plate, migration, codeBlock, mermaidBlock"
---

# 🔁 Shared block data

The add-ons of Volto and Plone Aurora store the same block data.
A page written in Volto shows the same in Plone Aurora.
This page explains how the two frontends keep the data of the same blocks.

(shared-block-data-models-label)=

## 🗂️ Two models of a page

Volto and Plone Aurora save the content of a page in different shapes.

-   **Volto** keeps each block in `blocks`, by its id, and their order in `blocks_layout`.
    The Code Block keeps its code in a `code` field, as text.
-   **Plone Aurora** keeps the content in the `main` region of `blocks`, as a {term}`Plate` document.
    Text and blocks are elements of that document.

The demo backend shows both shapes.
Its `volto` site stores the blocks in `blocks` and `blocks_layout`, and its `aurora` site in the `main` region of `blocks`.

(shared-block-data-plate-label)=

## 🧱 Plate elements in Plone Aurora

In Plone Aurora, the Code Block and the Mermaid Diagram are Plate elements, of types `codeBlock` and `mermaidBlock`.
Each line of their code is a `codeBlockLine` element, whose child is a text node.
An editor types the code in the page itself, as in a paragraph.

Their settings keep the names of the fields of Volto: `language`, `style`, `showLineNumbers`, `wrapLongLines`, `lineNbr`, `highlightLines`, `caption_title`, and `caption_description`.

The Gist Block has no text to type.
It is a Plone block in both frontends, with the same data.

(shared-block-data-conversion-label)=

## 🔄 The conversion of Volto blocks

The editor of Plone Aurora has a code block of its own.
Without the add-on, Plone Aurora converts the `codeBlock` blocks of pages written in Volto to that code block.
Their style, line numbers, and other settings are then lost.

The add-on replaces that conversion with its own.
It converts the `codeBlock` and `mermaidBlock` blocks of Volto to its Plate elements, with all their settings:

-   The code, split into lines.
-   The language, the style, the line numbers, the long-line wrapping, the starting line number, and the highlighted lines.
-   The caption.
-   The width, the alignment, and the size.
    Volto saves the alignment and the size in `styles`.
    Plone Aurora reads them there, or at the root of the data of the block.

The add-on also upgrades older content of Plone Aurora.
Code and Mermaid blocks saved as Plone blocks, and code blocks of the editor of Plone Aurora, become its Plate elements.

(shared-block-data-core-label)=

## 🧩 One view for both

Both add-ons draw the blocks with the components of `@plonegovbr/code-block-core`.
The highlighting, the line numbers, the diagrams, and the Gists look the same in both frontends.
The add-ons only differ in how they lay the blocks out in the page.

```{seealso}
-   {doc}`/reference/blocks`: the data of each block, in Volto and in Plone Aurora.
-   {doc}`architecture`: the packages of the repository.
```
