---
myst:
  html_meta:
    "description": "The CSS classes of the Code Block, the Mermaid Diagram, and the Gist Block, and the variables of the Mermaid diagrams."
    "property=og:description": "The CSS classes of the Code Block, the Mermaid Diagram, and the Gist Block, and the variables of the Mermaid diagrams."
    "property=og:title": "Styles"
    "keywords": "Plone, CSS, styles, Prism theme, Pele, Mermaid, code block"
---

# 🎨 Styles

This page describes the CSS of the blocks.
It comes in two parts.

-   The styles of the core, in `@plonegovbr/code-block-core/styles.css`, paint the code, the editor, the diagrams, the Gists, and the captions, in both frontends.
-   The styles of each add-on place the blocks on the page: their alignment, size, and spacing.

To restyle the blocks for a site, override these rules in the theme of the site, after the styles of the add-on.

(styles-code-label)=

## 💻 Code

The code is in an element with the `code-block-wrapper` class, and with the class of its color style.

| Class | Element |
| --- | --- |
| `code-block-wrapper` | The wrapper of the code, in the view and in the editor. |
| `dark` | The dark style, on the wrapper. |
| `light` | The light style, on the wrapper. |
| `edit` | The editor, on the wrapper. |
| `wrapLongLines` | On the wrapper, when long lines wrap instead of scrolling the block sideways. |
| `line-highlight` | A highlighted line, from the Line Highlight plugin of Prism. |
| `line-numbers`, `line-numbers-rows` | The line numbers of the view, from the Line Numbers plugin of Prism. |
| `line-number` | The marker of a line in the editor, numbered with a CSS counter. |
| `code-toolbar`, `toolbar`, `toolbar-item` | The toolbar of the view, with the button that copies the code, at the top right of the code, from the Toolbar plugin of Prism. The button is always shown. |
| `token` | A token of highlighted code, from Prism. |

The Prism themes are scoped to the wrapper.

`dark`
:   The Twilight theme of Prism.
    Its comments are lighter, to reach the 4.5:1 contrast of WCAG AA on the background of the code.

`light`
:   The Solarized Light theme of Prism.
    Its text and accents are darker, with the same hues, to reach the same contrast.

The text area and the code of the editor inherit the font of the editor, which is the font of the published code.

(styles-mermaid-label)=

## 🧜 Mermaid diagrams

A diagram is in an element with the `mermaidDiagram` class.
Its SVG fits the width of the block.

{term}`Pele` draws the diagram with the colors and the font of these CSS custom properties.
The values are those of the default theme of Mermaid.

| Variable | Value |
| --- | --- |
| `--pele-bg` | `#ffffff` |
| `--pele-fg` | `#333333` |
| `--pele-fg-on-light` | `#333333` |
| `--pele-muted` | `#666666` |
| `--pele-line` | `#333333` |
| `--pele-surface` | `#ececff` |
| `--pele-surface-alt` | `#ffffde` |
| `--pele-border` | `#9370db` |
| `--pele-accent` | `#9370db` |
| `--pele-font` | `'trebuchet ms', verdana, arial, sans-serif` |

(styles-gist-label)=

## 🐙 Gists

A Gist is in an element with the `gistWrapper` class.
It scrolls sideways rather than overflow its block.

(styles-caption-label)=

## 🏷️ Captions

The caption below a block has the `codeBlockCaption` class.
Its title has the `title` class, and its description the `description` class.
The color of the caption is the color of the text.

(styles-volto-label)=

## 🌋 Layout in Volto

The Volto add-on loads the styles of the core with its own `theme/main.less`.
That file places the blocks: their sizes, their alignment, and their floats.
A Volto theme overrides it as it overrides the styles of any add-on, in its own `.less` or `.css` file.

(styles-aurora-label)=

## 🌅 Layout in Plone Aurora

The Plone Aurora add-on imports the styles of the core in its `styles/content.css`.
That file is loaded in the `plone-content` layer, in the public interface and in the editor.
Its selectors are inside `:where()`.
A theme overrides them without fighting their specificity.

Each block is placed as the image block of Plone Aurora.
The adapter of the block sets `--block-size`, `--block-float`, and `--block-margin` on the block, from its size and its alignment.

| Custom property | Default | What it sets |
| --- | --- | --- |
| `--block-size-small` | `400px` | The width of a small Code Block or Gist Block. |
| `--block-size-medium` | `600px` | The width of a medium Code Block or Gist Block. |
| `--block-float-max-size` | `66%` | The widest that a block aligned to a side gets, so the text next to it has room. |

The caption takes the `--muted-foreground` and `--foreground` colors of the theme, and its `--space-xs` spacing.
