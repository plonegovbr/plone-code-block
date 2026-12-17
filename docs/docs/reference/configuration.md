---
myst:
  html_meta:
    "description": "The settings and the block configuration that each add-on of Code Block for Plone registers."
    "property=og:description": "The settings and the block configuration that each add-on of Code Block for Plone registers."
    "property=og:title": "Configuration"
    "keywords": "Plone, Volto, Plone Aurora, configuration, registry, settings, blocksConfig"
---

# ⚙️ Configuration

This page describes what each add-on registers in the configuration of its frontend, through `@plone/registry`.
Override these values in the configuration of your project or add-on.

(configuration-volto-label)=

## 🌋 Volto

The default export of `@plonegovbr/volto-code-block` is its `applyConfig` function.
It also exports `languages`, the grammars of its Prism instance.

### `config.settings.codeBlock`

| Key | Type | Default | Description |
| --- | --- | --- | --- |
| `languages` | Object | A copy of `DEFAULT_LANGUAGES` | The languages offered in the settings of the Code Block, by key. {doc}`languages` lists them. |

### `config.blocks.blocksConfig`

The add-on registers `codeBlock`, `mermaidBlock`, and `gistBlock`, in the `text` group.

| Block | Key | Default | Description |
| --- | --- | --- | --- |
| `codeBlock` | `defaultLanguage` | `python` | The language of a block without one. |
| `codeBlock` | `defaultStyle` | `dark` | The style of a block without one. |

When the `gridBlock` and `accordion` blocks exist and have `allowedBlocks`, the add-on adds the three blocks to their allowed blocks and to their own `blocksConfig`.

### Styles

The add-on loads `@plonegovbr/code-block-core/styles.css` and its own theme.
{doc}`styles` describes the classes.

(configuration-aurora-label)=

## 🌅 Plone Aurora

The default export of `@plonegovbr/aurora-code-block` is its `install` function.
It also exports `languages`, the grammars of the Prism instance, and the `CodeBlockSettings` type.

### `config.settings.codeBlock`

| Key | Type | Default | Description |
| --- | --- | --- | --- |
| `languages` | Object | A copy of `DEFAULT_LANGUAGES` | The languages offered in the settings of the Code Block, by key. {doc}`languages` lists them. |
| `defaultLanguage` | String | `python` | The language of a block without one. |
| `defaultStyle` | String | `dark` | The style of a block without one. |

Without `defaultLanguage` or `defaultStyle`, the add-on reads the same key of `config.blocks.blocksConfig.codeBlock`, then uses `python` and `dark`.

### Blocks

| Block | Where | Configuration |
| --- | --- | --- |
| `codeBlock` | `config.blocks.plateBlocksConfig` | Category `common`, default width `default` |
| `mermaidBlock` | `config.blocks.plateBlocksConfig` | Category `common`, default width `default` |
| `gistBlock` | `config.blocks.blocksConfig` | Category `media` |

The Code Block and the Mermaid Diagram take every width of the site, from `config.blocks.widths`.

The add-on also extends the {term}`Plate` editor and renderer of Plone Aurora:

-   Its Code Block replaces the code block of the editor in the slash menu.
-   Its Mermaid Diagram joins the {guilabel}`Text blocks` group of the slash menu.
-   Blocks of type `codeBlock` and `mermaidBlock` saved by Volto are converted to its Plate elements, with all their settings.

{doc}`/concepts/shared-block-data` explains the conversion.
