---
myst:
  html_meta:
    "description": "Add a Code Block to a page, with Python code, line numbers, a highlighted line, and a caption."
    "property=og:description": "Add a Code Block to a page, with Python code, line numbers, a highlighted line, and a caption."
    "property=og:title": "Add your first Code Block"
    "keywords": "Plone, Volto, Plone Aurora, code block, tutorial, syntax highlighting"
---

# 💻 Add your first Code Block

In this tutorial, we will add a Code Block to a page.
It will show three lines of Python, with line numbers, a highlighted line, and a caption.

You need a Plone site with the add-on of its frontend, and a user who can edit a page.

(first-code-block-add-label)=

## ➕ Add the block

`````{tab-set}

````{tab-item} Volto
:sync: volto

1.  Log in, open a page, and select {guilabel}`Edit`.
1.  Open the block chooser from an empty text block.
1.  In the {guilabel}`Text` group, select {guilabel}`Code Block`.
````

````{tab-item} Plone Aurora
:sync: aurora

1.  Log in, open a page, and edit it.
1.  Type `/` in an empty paragraph.
1.  Choose {guilabel}`Code Block`.
````

`````

Notice that the settings of the block already have a language and a style: Python, with the dark style.

(first-code-block-code-label)=

## ⌨️ Type the code

Type the following code in the block.

```python
from plone import api

user = api.user.get(username="admin")
```

Notice that the code is highlighted as you type.

(first-code-block-settings-label)=

## 🎛️ Change the settings

In the settings of the block, set these fields:

1.  Check that {guilabel}`Show Line Numbers` is on.
1.  In {guilabel}`Highlight lines`, type `3`.
1.  In the {guilabel}`Caption` fieldset, type `Get a user` in {guilabel}`Title`.

Notice that the third line, the one that calls `api.user.get`, now has a highlighted background.

(first-code-block-save-label)=

## 💾 Save the page

Select {guilabel}`Save`.

The page shows the code with its line numbers, the third line highlighted, and the caption {guilabel}`Get a user` below it.
Select the copy button of the block.
The code is now in your clipboard.

```{seealso}
-   {doc}`/reference/blocks`, for every setting of the Code Block.
-   {doc}`/how-to-guides/add-a-language`, to highlight a language that the block does not offer.
```
