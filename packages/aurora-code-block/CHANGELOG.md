# Changelog

<!-- You should *NOT* be adding new change log entries to this file.
     You should create a file in the news directory instead.
     For helpful instructions, please see:
     https://6.docs.plone.org/contributing/index.html#contributing-change-log-label
-->

<!-- towncrier release notes start -->

## 5.0.0 (2026-12-17)


### Feature

- Added a "Highlight lines" setting to the Code block, which highlights lines such as `2, 5-7` in the view and while editing. The numbers are the ones shown, from the starting line number. @ericof [#47](https://github.com/plonegovbr/plone-code-block/issues/47)
- The Mermaid Diagram block draws its diagrams with Pele instead of mermaid.js: diagram types of Mermaid 11 and 12, such as kanban boards, now work, and the diagrams have Pele's layout. @ericof [#52](https://github.com/plonegovbr/plone-code-block/issues/52)
- Added `@plonegovbr/aurora-code-block`, with the Code Block, Mermaid Diagram and Gist blocks for Plone Aurora. They store the same data as the blocks of `@plonegovbr/volto-code-block`, so Plone Aurora shows the pages written in Volto as they are. @Humanaice 


### Internal

- Added Storybook stories with play functions and accessibility checks for the Code Block, Mermaid Diagram and Gist blocks. @Humanaice 
- Added `aurora-addon` to the keywords of `@plonegovbr/aurora-code-block`, so the add-on listings find it. @ericof 


### Documentation

- Linked the Storybook in the README to its new address. @ericof
