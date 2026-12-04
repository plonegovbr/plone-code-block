---
block: mermaidBlock
title: Mermaid Diagram
---

Draws a diagram, such as a flowchart, a sequence diagram or a pie chart, from its [Mermaid](https://mermaid.js.org/) definition, with an optional caption. The definition is typed in the block, and the diagram is drawn in the browser.

### Fields

- `code`: the Mermaid definition of the diagram.
- `caption_title` and `caption_description`: the caption below the diagram.
- `blockWidth` and `align`: the width of the block in the page, and its alignment (`left`, `center` or `right`).

### Example

```json
{
  "@type": "mermaidBlock",
  "code": "flowchart LR\n  A --> B",
  "caption_title": "From A to B"
}
```
