---
myst:
  html_meta:
    "description": "Add the Code Block, Mermaid Diagram, and Gist Block to a Plone site with Plone Aurora."
    "property=og:description": "Add the Code Block, Mermaid Diagram, and Gist Block to a Plone site with Plone Aurora."
    "property=og:title": "Install the add-on in a Plone Aurora project"
    "keywords": "Plone, Plone Aurora, code block, install, aurora-code-block"
---

# 🌅 Install the add-on in a Plone Aurora project

This guide shows you how to add the Code Block, the Mermaid Diagram, and the Gist Block to a Plone site with {term}`Plone Aurora`.
The add-on needs `@plone/cmsui` 1.0.0-alpha.23 or later.
It is developed and tested with Plone Aurora 1.0.0-alpha.33.

A site runs either Volto or Plone Aurora.
If your site runs Volto, follow {doc}`install-volto` instead.

The add-on needs nothing in the backend.

(install-aurora-dependency-label)=

## 📦 Add the dependency

Add `@plonegovbr/aurora-code-block` to the dependencies of your Plone Aurora app.
Run the command from the folder of the app.

```shell
pnpm add @plonegovbr/aurora-code-block
```

Register the add-on in the `registry.config.ts` of the app, after the add-ons of Plone Aurora.

```ts
import { addons } from '@plone/aurora/registry.config';

addons.push('@plonegovbr/aurora-code-block');

export { addons };
```

(install-aurora-start-label)=

## 🚀 Start Plone Aurora

Start Plone Aurora, or build it, as you usually do.

```shell
pnpm start
```

The add-on registers:

-   The {guilabel}`Code Block` and the {guilabel}`Mermaid Diagram`, as {term}`Plate` elements, in the {guilabel}`Text blocks` group of the slash menu.
    The {guilabel}`Code Block` of the add-on replaces the code block of the editor of Plone Aurora in that menu.
-   The {guilabel}`Gist Block`, as a Plone block in the `media` category, also in the slash menu.
-   A conversion that keeps the Code Blocks and Mermaid Diagrams of pages written in Volto, with all their settings.

{doc}`/reference/blocks` describes the blocks, and {doc}`/concepts/shared-block-data` explains the conversion.

(install-aurora-verify-label)=

## ✅ Verify

1.  Log in, and edit a page.
1.  Type `/` in an empty paragraph.
1.  Choose {guilabel}`Code Block`, {guilabel}`Mermaid Diagram`, or {guilabel}`Gist Block`.

The block appears in the page.
{doc}`/tutorials/first-code-block` goes on from there.
