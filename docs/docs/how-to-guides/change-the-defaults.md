---
myst:
  html_meta:
    "description": "Start new Code Blocks with another language or another color style."
    "property=og:description": "Start new Code Blocks with another language or another color style."
    "property=og:title": "Change the defaults of the Code Block"
    "keywords": "Plone, Volto, Plone Aurora, code block, default language, default style"
---

# ⚙️ Change the defaults of the Code Block

This guide shows you how to start new Code Blocks with another language or another color style.
By default, a new Code Block is in Python, with the dark style.

The defaults also apply to a block saved without a language or a style.

(change-the-defaults-volto-label)=

## 🌋 Volto

In Volto, the defaults are the `defaultLanguage` and `defaultStyle` keys of `config.blocks.blocksConfig.codeBlock`.
Set them in the configuration of your project or add-on.

```typescript
import type { ConfigType } from '@plone/registry';
import type { CodeBlockConfig } from '@plonegovbr/volto-code-block/components/Blocks/Code';

const applyConfig = (config: ConfigType) => {
  const codeBlock = config.blocks.blocksConfig.codeBlock as CodeBlockConfig;

  codeBlock.defaultLanguage = 'bash';
  codeBlock.defaultStyle = 'light';

  return config;
};

export default applyConfig;
```

(change-the-defaults-aurora-label)=

## 🌅 Plone Aurora

In Plone Aurora, the defaults are the `defaultLanguage` and `defaultStyle` keys of `config.settings.codeBlock`.
Set them in the configuration of your app or add-on.

```typescript
import type { ConfigType } from '@plone/registry';
import type { CodeBlockSettings } from '@plonegovbr/aurora-code-block';

export default function install(config: ConfigType) {
  const settings = config.settings.codeBlock as CodeBlockSettings;

  config.settings.codeBlock = {
    ...settings,
    defaultLanguage: 'bash',
    defaultStyle: 'light',
  };

  return config;
}
```

Without these keys, Plone Aurora reads the same keys of `config.blocks.blocksConfig.codeBlock`, as Volto does.

(change-the-defaults-values-label)=

## 📋 Accepted values

`defaultLanguage`
:   The key of a language in `config.settings.codeBlock.languages`.
    {doc}`/reference/languages` lists the keys.

`defaultStyle`
:   `dark` or `light`.

(change-the-defaults-verify-label)=

## ✅ Verify

1.  Restart the frontend, and edit a page.
1.  Add a Code Block.

The settings of the new block show the language and the style that you set.
