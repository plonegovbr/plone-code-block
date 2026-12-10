---
element: mermaidBlock
title: Mermaid Diagram
document_model: plone.plate
---

A native Plate block that draws a diagram (flowchart, sequence diagram, class diagram, pie chart, etc.) from its [Mermaid](https://mermaid.js.org/) definition, with live preview in the editor and an optional caption. Each line of the Mermaid source is a `codeBlockLine` element.

### Fields

- `children`: list of `codeBlockLine` elements holding the Mermaid definition.
- `caption_title` and `caption_description`: the caption below the diagram.
- `blockWidth` and `align`: the width of the block in the page, and its alignment (`left`, `center` or `right`).

### Example

```json
{
  "type": "mermaidBlock",
  "caption_title": "From A to B",
  "children": [
    { "type": "codeBlockLine", "children": [{ "text": "flowchart LR" }] },
    { "type": "codeBlockLine", "children": [{ "text": "  A --> B" }] }
  ]
}
```
