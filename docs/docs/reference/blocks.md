---
myst:
  html_meta:
    "description": "The fields and data of the Code Block, the Mermaid Diagram, and the Gist Block, in Volto and Plone Aurora."
    "property=og:description": "The fields and data of the Code Block, the Mermaid Diagram, and the Gist Block, in Volto and Plone Aurora."
    "property=og:title": "Blocks"
    "keywords": "Plone, Volto, Plone Aurora, codeBlock, mermaidBlock, gistBlock, block schema"
---

# 🧱 Blocks

This page describes the three blocks of Code Block for Plone, their settings, and the data they save.

| Block | Type | Volto | Plone Aurora |
| --- | --- | --- | --- |
| {term}`Code Block` | `codeBlock` | Volto block, {guilabel}`Text` group | {term}`Plate` element, {guilabel}`Text blocks` group of the slash menu |
| {term}`Mermaid Diagram` | `mermaidBlock` | Volto block, {guilabel}`Text` group | Plate element, {guilabel}`Text blocks` group of the slash menu |
| {term}`Gist Block` | `gistBlock` | Volto block, {guilabel}`Text` group | Plone block, `media` category |

In Volto, the three blocks are also available inside the {guilabel}`Grid` and {guilabel}`Accordion` blocks.

(reference-blocks-code-label)=

## 💻 Code Block

Shows source code with syntax highlighting, optional line numbers, and a caption.
The view has a button that copies the code.
The block renders nothing while its code is empty.

### Settings

| Setting | Field | Type | Default |
| --- | --- | --- | --- |
| {guilabel}`Language` | `language` | A key of `config.settings.codeBlock.languages` | `python` |
| {guilabel}`Style` | `style` | `dark` or `light` | `dark` |
| {guilabel}`Show Line Numbers` | `showLineNumbers` | Boolean | `true` |
| {guilabel}`Wrap Long Lines` | `wrapLongLines` | Boolean | `true` |
| {guilabel}`Starting Line Number` | `lineNbr` | Integer, 1 or more | `1` |
| {guilabel}`Highlight lines` | `highlightLines` | String | empty |
| {guilabel}`Title`, in {guilabel}`Caption` | `caption_title` | String | empty |
| {guilabel}`Description`, in {guilabel}`Caption` | `caption_description` | String, with `\n` line breaks | empty |

The language and the style have their defaults from the configuration.
{doc}`/how-to-guides/change-the-defaults` shows how to change them.
A language key without a {term}`grammar` is shown as plain text.

The caption is only shown when its title is set.

### Highlighted lines

`highlightLines` uses the syntax of the Line Highlight plugin of Prism: `5`, `1-5`, `1,4`, or `1-2, 5, 9-20`.
Spaces are ignored.
The numbers are the line numbers that the reader sees.
With `lineNbr` set to `41`, `42` is the second line of the code.
Without a value, no line is highlighted.

### Data in Volto

In Volto, the code is in the `code` field, as plain text with `\n` line breaks.
Editors type it in the block itself.
It is not in the schema.
The alignment and the size are in `styles`.

```json
{
  "@type": "codeBlock",
  "code": "from plone import api\n\nuser = api.user.get(username=\"admin\")",
  "language": "python",
  "style": "dark",
  "showLineNumbers": true,
  "wrapLongLines": true,
  "lineNbr": 1,
  "highlightLines": "2, 5-7",
  "caption_title": "Get a user",
  "caption_description": "Uses plone.api.",
  "styles": { "align": "center", "size": "l" }
}
```

`styles.align`
:   `left`, `center`, or `right`.
    The default is `center`.

`styles.size`
:   `s`, `m`, or `l`.
    The default is `l`.

### Data in Plone Aurora

In Plone Aurora, the block is a Plate element of type `codeBlock`.
Each line of code is a `codeBlockLine` element, whose child is a text node.
In the editor, the block has an inline language picker, which you can search, and a copy button.

```json
{
  "type": "codeBlock",
  "language": "python",
  "style": "dark",
  "showLineNumbers": true,
  "caption_title": "Hello",
  "children": [
    {
      "type": "codeBlockLine",
      "children": [{ "text": "print('Hello, Plone')" }]
    }
  ]
}
```

`blockWidth`
:   The width of the block in the page.
    The default is `default`.

`align`
:   `left`, `center`, or `right`.
    The default is `center`.
    A block aligned to the left or right floats, and the text flows next to it.

`size`
:   `s`, `m`, or `l`.
    The default is `l`.

(reference-blocks-mermaid-label)=

## 🧜 Mermaid Diagram

Draws a diagram from its {term}`Mermaid` definition, with an optional caption.
{term}`Pele` draws the diagram in the browser.
It follows the Mermaid 12.1 syntax.
The diagram gets no links and no images from its definition.
The block renders nothing while its definition is empty.

### Settings

| Setting | Field | Type | Default |
| --- | --- | --- | --- |
| {guilabel}`Title`, in {guilabel}`Caption` | `caption_title` | String | empty |
| {guilabel}`Description`, in {guilabel}`Caption` | `caption_description` | String, with `\n` line breaks | empty |

### Data in Volto

In Volto, the definition is in the `code` field, with `\n` line breaks.
The editor of the block shows the definition, highlighted with the `mermaid` language.
The alignment is in `styles.align`: `left`, `center`, or `right`, by default `center`.

```json
{
  "@type": "mermaidBlock",
  "code": "graph TD;\n  A-->B;\n  A-->C;",
  "caption_title": "A simple flow",
  "caption_description": "From A to B and C.",
  "styles": { "align": "center" }
}
```

### Data in Plone Aurora

In Plone Aurora, the block is a Plate element of type `mermaidBlock`.
Each line of the definition is a `codeBlockLine` element.
The editor shows a preview of the diagram while you type the definition.
Its display mode shows the code and the preview, only the preview, or only the code.

```json
{
  "type": "mermaidBlock",
  "caption_title": "From A to B",
  "children": [
    { "type": "codeBlockLine", "children": [{ "text": "flowchart LR" }] },
    { "type": "codeBlockLine", "children": [{ "text": "  A --> B" }] }
  ]
}
```

The block has `blockWidth` and `align`, as the Code Block, and no `size`.

(reference-blocks-gist-label)=

## 🐙 Gist Block

Embeds a public {term}`GitHub Gist`, with all of its files or only one of them, and an optional caption.
The block stores a reference to the Gist.
The browser loads the content of the Gist from GitHub.

### Settings

| Setting | Field | Type | Default |
| --- | --- | --- | --- |
| {guilabel}`Gist Id` | `gistId` | `username/id`, required | empty |
| {guilabel}`File` | `file` | The name of one file of the Gist | empty, for all the files |
| {guilabel}`Title`, in {guilabel}`Caption` | `caption_title` | String | empty |
| {guilabel}`Description`, in {guilabel}`Caption` | `caption_description` | String, with `\n` line breaks | empty |

Nothing is embedded without `gistId`.

### Data

The Gist Block is a Plone block in both frontends, with the same type, `gistBlock`.

```json
{
  "@type": "gistBlock",
  "gistId": "username/6f876b895a60d07925796190a37e8263",
  "file": "docker-compose.yml",
  "caption_title": "Docker Compose",
  "caption_description": "The stack of this project.",
  "styles": { "align": "center", "size": "m" }
}
```

In Volto, the alignment and the size are in `styles`, as for the Code Block.
In Plone Aurora, they are `blockWidth`, `align`, and `size`, at the root of the data of the block.
Plone Aurora also reads them in `styles`, where Volto saves them.

(reference-blocks-schema-label)=

## 📑 Block documentation

Each block has a `docs.block.md` file next to its schema, in both add-ons.
Volto serves it through the [`@blocks-schema` endpoint](https://6.docs.plone.org/volto/reference/blocks-schema-endpoint.html), in Volto 19.6.0 and later.
