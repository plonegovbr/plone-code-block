---
myst:
  html_meta:
    "description": "Add syntax highlighting for a language that the Code Block does not offer by default."
    "property=og:description": "Add syntax highlighting for a language that the Code Block does not offer by default."
    "property=og:title": "Add a language to the Code Block"
    "keywords": "Plone, Volto, Plone Aurora, code block, language, Prism, syntax highlighting"
---

# 🔤 Add a language to the Code Block

This guide shows you how to highlight a language that the Code Block does not offer by default.
The example adds Markdown highlighting.

The languages offered in the block settings are in `config.settings.codeBlock.languages`.
{doc}`/reference/languages` lists the languages that the add-ons offer by default.

(add-a-language-how-label)=

## 🧩 How a language is registered

Each language is an entry of `config.settings.codeBlock.languages`.
Its key is the id saved in the `language` field of the block.
Its value is an object with two keys:

`label`
:   The name of the language, shown in the block settings, for example `Python`.

`language`
:   The {term}`grammar` of the language, from a `prismjs` language component.

A Prism language component registers its grammar when you import it.
The `languages` export of the add-on then holds the grammar, by the name of the language.

(add-a-language-volto-label)=

## 🌋 Volto

In the configuration of your project or add-on, import the Prism language component, and add the language to the existing ones.

```typescript
import type { ConfigType } from '@plone/registry';
import { languages } from '@plonegovbr/volto-code-block';
import type { CodeBlockSettings } from '@plonegovbr/volto-code-block/helpers/languages';

import 'prismjs/components/prism-markdown';

const applyConfig = (config: ConfigType) => {
  const settings = config.settings.codeBlock as CodeBlockSettings;

  config.settings.codeBlock = {
    languages: {
      ...settings.languages,
      markdown: { label: 'Markdown', language: languages.markdown },
    },
  };

  return config;
};

export default applyConfig;
```

(add-a-language-aurora-label)=

## 🌅 Plone Aurora

In the configuration of your app or add-on, import the Prism language component, and add the language to the existing ones.
Keep the other keys of `config.settings.codeBlock`, which hold the defaults of the block in Plone Aurora.

```typescript
import type { ConfigType } from '@plone/registry';
import { languages } from '@plonegovbr/aurora-code-block';
import type { CodeBlockSettings } from '@plonegovbr/aurora-code-block';

import 'prismjs/components/prism-markdown';

export default function install(config: ConfigType) {
  const settings = config.settings.codeBlock as CodeBlockSettings;

  config.settings.codeBlock = {
    ...settings,
    languages: {
      ...settings.languages,
      markdown: { label: 'Markdown', language: languages.markdown },
    },
  };

  return config;
}
```

(add-a-language-remove-label)=

## ➖ Remove a language

Copy the languages without it.
This example removes Bash.

```typescript
const { bash, ...others } = settings.languages;

config.settings.codeBlock = { ...settings, languages: others };
```

(add-a-language-rules-label)=

## ⚠️ Rules for the languages

-   Start from the existing languages, as the examples do.
    The Mermaid Diagram needs the `mermaid` language for the syntax highlighting of its definition.
-   A language without a grammar is shown as plain text.
-   A block saved with a language that is no longer offered shows its code as plain text.

(add-a-language-verify-label)=

## ✅ Verify

1.  Restart the frontend, and edit a page.
1.  Add a Code Block, and open the language list in its settings.

The list shows {guilabel}`Markdown`, and the code of a block in Markdown is highlighted.

```{seealso}
-   [The languages that Prism supports](https://prismjs.com/#supported-languages)
-   {doc}`/concepts/architecture`, for the Prism instance that the languages register in.
```
