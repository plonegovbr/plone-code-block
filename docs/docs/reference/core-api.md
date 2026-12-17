---
myst:
  html_meta:
    "description": "The exports of @plonegovbr/code-block-core: components, Prism languages, helpers, and types."
    "property=og:description": "The exports of @plonegovbr/code-block-core: components, Prism languages, helpers, and types."
    "property=og:title": "Core API"
    "keywords": "Plone, code-block-core, React, Prism, Pele, API"
---

# 🧩 Core API

This page lists the exports of `@plonegovbr/code-block-core`.
The package holds the code editor, the syntax highlighter, and the views of the three blocks.
It depends on React, Prism, {term}`Pele`, and `react-gist`, and on nothing of Volto or Plone Aurora.

```ts
import {
  CodeBlockContent,
  CodeEditor,
  DEFAULT_LANGUAGES,
  getGrammar,
} from '@plonegovbr/code-block-core';
import '@plonegovbr/code-block-core/styles.css';
```

The add-ons register the blocks, their settings, and their layout.
The core draws what is inside them.

(core-api-prism-label)=

## 🖍️ Prism and languages

`Prism`
:   The Prism instance of the add-ons, in manual mode.
    Loading the package sets it as the global `Prism`, where the language components and the plugins register themselves.
    Import the core before any Prism language component.

`languages`
:   The grammars of the Prism instance, by language name.

`DEFAULT_LANGUAGES`
:   The languages of the Code Block, by the key saved in its `language` field.
    {doc}`languages` lists them.

`getGrammar(available, language)`
:   Returns the grammar of `language` in `available`.
    Returns an empty grammar, which is plain text, when the language is unset or unknown.

`highlight(code, grammar)`
:   Highlights code with a grammar, and returns it as HTML.

`addLineMarkers(html)`
:   Adds an empty marker at the start of each line of highlighted code.
    The styles number the markers with a CSS counter, and move them to the gutter.
    Wrapped lines get no second number.

(core-api-highlight-label)=

## 🔦 Highlighted lines

`parseHighlightLines(value)`
:   Reads the {guilabel}`Highlight lines` setting, such as `1-2, 5, 9-20`, and returns its ranges, in the order they were typed.
    Whitespace is ignored.
    Anything that is not a number or a range is left out, and so is a range that ends before it starts.

`toDataLine(ranges)`
:   Returns the ranges as the `data-line` attribute of Prism takes them, such as `1-2,5`, or `undefined` when there is no range.

`isHighlighted(ranges, lineNumber)`
:   Returns `true` when the line number is in one of the ranges.

`LineRange`
:   The type of a range: a pair of line numbers, both ends included.

(core-api-styles-label)=

## 🎨 Styles and defaults

`CODE_STYLES`
:   The color styles of the Code Block: `dark` and `light`.

`CodeStyle`
:   The type of a color style.

`CODE_BLOCK_DEFAULTS`
:   The defaults of the Code Block, for data that skipped the settings form.

    | Key | Value |
    | --- | --- |
    | `language` | `python` |
    | `style` | `dark` |
    | `showLineNumbers` | `true` |
    | `wrapLongLines` | `true` |
    | `lineNbr` | `1` |

(core-api-components-label)=

## ⚛️ Components

`CodeEditor`
:   The editor of the code of a block.
    It is a text area over the code, highlighted as it is typed, in the style and with the line numbers of the published block.
    Its props are `CodeEditorProps`.

    | Prop | Type | Description |
    | --- | --- | --- |
    | `value` | `string` | The code. |
    | `onValueChange` | `(value: string) => void` | Called with the code as it is typed. |
    | `language` | `string` | The key of the language, the `language-*` class of the code. |
    | `grammar` | `unknown` | The grammar of the language. Without one, the code is plain text. |
    | `codeStyle` | `string` | The color style, `dark` or `light`. The default is `dark`. |
    | `showLineNumbers` | `boolean` | Numbers the lines. The default is `false`. |
    | `lineNbr` | `number` | The number of the first line. |
    | `highlightLines` | `string` | The lines to highlight, such as `1-2, 5`. |
    | `textareaId` | `string` | The id of the text area, for a label. |
    | `aria-label` | `string` | The accessible name of the text area. |
    | `placeholder` | `string` | The placeholder of the text area. |
    | `readOnly` | `boolean` | Makes the text area read-only. |

`Editor`
:   The text area with highlighting that `CodeEditor` builds on.

`SyntaxHighlighter`
:   Code highlighted by Prism, with a button that copies it and, optionally, line numbers.
    It highlights during render.
The HTML of server-side rendering already has the tokens and the line numbers.
    Its props are `SyntaxHighlighterProps`: `code`, `language`, `grammar`, `showLineNumbers`, `lineNbr`, and `highlightLines`, as for `CodeEditor`.

`MermaidDiagram`
:   A diagram drawn by Pele from its Mermaid definition.
    Its props are `MermaidDiagramProps`: `id`, unique in the page, and `code`, the definition.

`Caption`
:   The caption of a block, with a `title` and a multi-line `description`.

`CodeBlockContent`
:   The published Code Block, without its layout: the highlighted code in its color style, and the caption.
    It renders nothing without code.
    Its props are `CodeBlockContentProps`: the fields of the Code Block, and `languages`, the languages that the block knows.

`MermaidBlockContent`
:   The published Mermaid Diagram, without its layout: the diagram, and the caption.
    It renders nothing without a definition.
    Its props are `MermaidBlockContentProps`: the fields of the Mermaid Diagram, and `block`, the id of the block.

`GistBlockContent`
:   The published Gist Block, without its layout: the Gist, or one of its files, and the caption.
    Its props are `GistBlockContentProps`: the fields of the Gist Block.

(core-api-types-label)=

## 🏷️ Types

`CodeBlockLanguage`
:   A language: its `label`, shown in the block settings, and its `language`, the grammar.

`CodeBlockLanguages`
:   Languages by the key saved in the `language` field of the Code Block.

`BlockStyles`
:   The styling fields of a Volto block: `align` and `size`.

`CaptionedBlock`
:   The caption and styling fields shared by all the blocks: `caption_title`, `caption_description`, and `styles`.

`CodeBlockFields`
:   The data of the Code Block: `code`, `language`, `style`, `showLineNumbers`, `wrapLongLines`, `lineNbr`, and `highlightLines`, with the fields of `CaptionedBlock`.

`MermaidBlockFields`
:   The data of the Mermaid Diagram: `code` and `style`, with the fields of `CaptionedBlock`.

`GistBlockFields`
:   The data of the Gist Block: `gistId` and `file`, with the fields of `CaptionedBlock`.
