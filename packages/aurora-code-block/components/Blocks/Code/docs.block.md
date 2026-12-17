---
element: codeBlock
title: Code Block
document_model: plone.plate
---

A native Plate block of code highlighted with Prism, in a dark or light style, with line numbers, long-line wrapping, an inline searchable language picker and copy button, full sidebar settings, and an optional caption. Each line is a `codeBlockLine` element whose child is a text node.

### Fields

- `children`: list of `codeBlockLine` elements holding each line of code.
- `language`: the language of the code, one of the ids in `config.settings.codeBlock.languages`, such as `python`, `javascript` or `bash`. Defaults to `python`.
- `style`: `dark` or `light`. Defaults to `dark`.
- `showLineNumbers`: numbers the lines. Defaults to `true`.
- `lineNbr`: the number of the first line. Defaults to `1`.
- `highlightLines`: the lines to highlight, in the syntax of Prism's line highlight: `5`, `1-5`, `1,4` or `1-2, 5, 9-20`. Spaces are ignored. The numbers are the line numbers the reader sees: with `lineNbr` set to `41`, `42` is the second line of the code. Empty by default, which highlights no line.
- `wrapLongLines`: wraps the lines that are too long, instead of scrolling the block sideways. Defaults to `true`.
- `caption_title` and `caption_description`: the caption below the code.
- `blockWidth`, `align` and `size`: the width of the block in the page, its alignment (`left`, `center` or `right`) and its size (`s`, `m` or `l`).

### Example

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
