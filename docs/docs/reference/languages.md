---
myst:
  html_meta:
    "description": "The languages that the Code Block offers by default, with their keys and labels."
    "property=og:description": "The languages that the Code Block offers by default, with their keys and labels."
    "property=og:title": "Languages"
    "keywords": "Plone, code block, languages, Prism, syntax highlighting, DEFAULT_LANGUAGES"
---

# 🔤 Languages

This page lists the languages that the Code Block offers by default.
They are `DEFAULT_LANGUAGES`, from `@plonegovbr/code-block-core`.
Both add-ons copy them to `config.settings.codeBlock.languages`.

| Key | Label | Prism grammar |
| --- | --- | --- |
| `plain` | Plaintext | `plain` |
| `bash` | Bash | `bash` |
| `css` | CSS | `css` |
| `dockerfile` | Dockerfile | `dockerfile` |
| `javascript` | JavaScript | `js` |
| `typescript` | TypeScript | `ts` |
| `jsx` | JSX | `jsx` |
| `tsx` | TSX | `tsx` |
| `json` | JSON | `json` |
| `less` | LESS | `less` |
| `markdown` | Markdown | none, shown as plain text |
| `mermaid` | Mermaid | `mermaid` |
| `nginx` | nginx | `nginx` |
| `python` | Python | `python` |
| `scss` | SCSS | `scss` |
| `toml` | TOML | `toml` |
| `yaml` | Yaml | `yaml` |
| `xml` | XML | `xml` |

The key is the value saved in the `language` field of a Code Block.
The label is the name shown in the block settings.

`@plonegovbr/code-block-core` loads the Prism language components of these grammars.
`markdown` has no grammar, because the core does not load the Markdown component.
{doc}`/how-to-guides/add-a-language` shows how to load it.

The `mermaid` language highlights the definition of the Mermaid Diagram.
