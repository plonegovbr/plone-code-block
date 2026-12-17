---
myst:
  html_meta:
    "description": "Add the Code Block, Mermaid Diagram, and Gist Block to a Plone site with Volto."
    "property=og:description": "Add the Code Block, Mermaid Diagram, and Gist Block to a Plone site with Volto."
    "property=og:title": "Install the add-on in a Volto project"
    "keywords": "Plone, Volto, code block, install, volto-code-block"
---

# 🌋 Install the add-on in a Volto project

This guide shows you how to add the Code Block, the Mermaid Diagram, and the Gist Block to a Plone site with {term}`Volto`.
The add-on is developed and tested with Volto 19.6.

A site runs either Volto or Plone Aurora.
If your site runs Plone Aurora, follow {doc}`install-aurora` instead.

The add-on needs nothing in the backend.

(install-volto-dependency-label)=

## 📦 Add the dependency

Add `@plonegovbr/volto-code-block` to the `dependencies` and `addons` keys of the `package.json` of your project's add-on.

```json
{
  "addons": ["@plonegovbr/volto-code-block"],
  "dependencies": {
    "@plonegovbr/volto-code-block": "*"
  }
}
```

The add-on brings `@plonegovbr/code-block-core` with it.

(install-volto-start-label)=

## 🚀 Start Volto

Install the dependencies and start Volto.
From the `frontend` folder of your project, run the following commands.

```shell
make install
make start
```

From the root of your project, run the following commands instead.

```shell
make frontend-install
make frontend-start
```

The add-on registers:

-   The {guilabel}`Code Block`, the {guilabel}`Mermaid Diagram`, and the {guilabel}`Gist Block`, in the {guilabel}`Text` group of the block chooser.
-   The same three blocks inside the {guilabel}`Grid` and {guilabel}`Accordion` blocks, when the site has them.
-   The documentation of the three blocks, for the `@blocks-schema` endpoint of Volto 19.6.0 and later.

{doc}`/reference/blocks` describes the blocks.

(install-volto-verify-label)=

## ✅ Verify

1.  Visit `http://localhost:3000/` in a browser, and log in.
1.  Edit a page, and open the block chooser.
1.  Select {guilabel}`Code Block`, {guilabel}`Mermaid Diagram`, or {guilabel}`Gist Block` in the {guilabel}`Text` group.

The block appears in the page, with its settings in the sidebar.
{doc}`/tutorials/first-code-block` goes on from there.
