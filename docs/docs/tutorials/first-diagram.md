---
myst:
  html_meta:
    "description": "Draw a flowchart on a page with the Mermaid Diagram block, from its text definition."
    "property=og:description": "Draw a flowchart on a page with the Mermaid Diagram block, from its text definition."
    "property=og:title": "Draw your first diagram"
    "keywords": "Plone, Volto, Plone Aurora, Mermaid, diagram, flowchart, tutorial"
---

# 🧜 Draw your first diagram

In this tutorial, we will draw a flowchart on a page, with the Mermaid Diagram block.
The flowchart will show how the packages of Code Block for Plone depend on each other.

You need a Plone site with the add-on of its frontend, and a user who can edit a page.

(first-diagram-add-label)=

## ➕ Add the block

`````{tab-set}

````{tab-item} Volto
:sync: volto

1.  Log in, open a page, and select {guilabel}`Edit`.
1.  Open the block chooser from an empty text block.
1.  In the {guilabel}`Text` group, select {guilabel}`Mermaid Diagram`.
````

````{tab-item} Plone Aurora
:sync: aurora

1.  Log in, open a page, and edit it.
1.  Type `/` in an empty paragraph.
1.  Choose {guilabel}`Mermaid Diagram`.
````

`````

(first-diagram-definition-label)=

## ⌨️ Type the definition

Type the following definition in the block.

```text
flowchart TD
    volto[volto-code-block] --> core[code-block-core]
    aurora[aurora-code-block] --> core
```

Notice that the definition is highlighted as you type.
In Plone Aurora, the preview of the diagram appears below the definition.

(first-diagram-caption-label)=

## 🏷️ Add a caption

In the {guilabel}`Caption` fieldset of the settings of the block, type `The packages` in {guilabel}`Title`.

(first-diagram-save-label)=

## 💾 Save the page

Select {guilabel}`Save`.

The page shows the flowchart: two boxes, `volto-code-block` and `aurora-code-block`, with arrows to a third box, `code-block-core`.
The caption {guilabel}`The packages` is below it.

```{seealso}
-   {doc}`/reference/blocks`, for every setting of the Mermaid Diagram.
-   [The Mermaid syntax of flowcharts](https://mermaid.js.org/syntax/flowchart.html)
```
