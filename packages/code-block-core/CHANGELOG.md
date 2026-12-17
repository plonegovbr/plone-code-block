# Changelog

<!-- You should *NOT* be adding new change log entries to this file.
     You should create a file in the news directory instead.
     For helpful instructions, please see:
     https://6.docs.plone.org/contributing/index.html#contributing-change-log-label
-->

<!-- towncrier release notes start -->

## 5.0.0 (2026-12-17)


### Feature

- Added the highlighting of lines: `SyntaxHighlighter` and `CodeEditor` take `highlightLines`, in Prism's `data-line` syntax (`1-2, 5`), numbered as the reader sees the lines, with the Line Highlight plugin in the view and bands behind the code in the editor, in the dark and the light style. @ericof [#47](https://github.com/plonegovbr/plone-code-block/issues/47)
- Replaced mermaid.js with Pele, a small renderer of Mermaid diagrams without dependencies, which loads each type of diagram as it is drawn. Pele follows the Mermaid 12.1 syntax, with its own layout, coloured with the CSS variables of `.mermaidDiagram`. Diagrams get no links and no images from their definition. @ericof [#52](https://github.com/plonegovbr/plone-code-block/issues/52)
- Added `@plonegovbr/code-block-core`, the code editor, syntax highlighter, Mermaid diagram, Gist embed and Prism themes shared by the Volto and Plone Aurora add-ons. @Humanaice 


### Documentation

- Added guides and stories for the shared code editor, syntax highlighter, caption and Mermaid components, and fixed the editor's ref callback for React 19. @Humanaice 
- Fixed the README, which named Mermaid instead of Pele among the dependencies. @ericof 
- Named the code block of Plone Aurora "Code Block" in the Storybook guides, as the slash menu does, instead of "Code Snippet". @ericof
