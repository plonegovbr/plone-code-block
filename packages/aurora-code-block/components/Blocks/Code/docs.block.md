---
block: codeBlock
title: Code Snippet
---

Shows code with syntax highlighting, in a dark or a light style, with an optional caption. The code is typed in the block.

### Fields

- `code`: the code.
- `language`: the language of the code, one of the ids in `config.settings.codeBlock.languages`, such as `python`, `javascript` or `bash`. Defaults to `python`.
- `style`: `dark` or `light`. Defaults to `dark`.
- `showLineNumbers`: numbers the lines. Defaults to `true`.
- `lineNbr`: the number of the first line. Defaults to `1`.
- `wrapLongLines`: wraps the lines that are too long, instead of scrolling the block sideways. Defaults to `true`.
- `caption_title` and `caption_description`: the caption below the code.
- `blockWidth`, `align` and `size`: the width of the block in the page, its alignment (`left`, `center` or `right`) and its size (`s`, `m` or `l`).

### Example

```json
{
  "@type": "codeBlock",
  "code": "print('Hello, Plone')",
  "language": "python",
  "style": "dark",
  "showLineNumbers": true,
  "caption_title": "Hello"
}
```
