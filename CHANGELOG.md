# Changelog

<!-- You should *NOT* be adding new change log entries to this file.
     You should create a file in the news directory instead.
     For helpful instructions, please see:
     https://6.docs.plone.org/contributing/index.html#contributing-change-log-label
-->

<!-- towncrier release notes start -->
## 5.0.0 (2026-12-17)

### @plonegovbr/volto-code-block


#### Feature

- Added a "Highlight lines" setting to the Code block, which highlights lines such as `2, 5-7` in the view and while editing. The numbers are the ones shown, from the starting line number. @ericof [#47](https://github.com/plonegovbr/plone-code-block/issues/47)
- The Mermaid Diagram block draws its diagrams with Pele instead of mermaid.js: diagram types of Mermaid 11 and 12, such as kanban boards, now work, and the diagrams have Pele's layout. @ericof [#52](https://github.com/plonegovbr/plone-code-block/issues/52)


#### Bugfix

- Darkened the colours of the light style and lightened the comments of the dark style, so the highlighted code reaches the 4.5:1 contrast of WCAG AA. @Humanaice 
- Kept the style of a Code block that has no language when it is edited, instead of switching it to the default style. @Humanaice 
- Named the frame of an embedded Gist after its caption, or its file, so screen readers tell what it holds. @Humanaice 


#### Internal

- Updated the references to the repository, renamed from `volto-code-block` to `plone-code-block`. @ericof [#45](https://github.com/plonegovbr/plone-code-block/issues/45)
- Moved the add-on to the `plonegovbr/plone-code-block` repository, which releases it with repoplone, and set its `repository` in `package.json`. @Humanaice 
- Moved the code editor, the syntax highlighting, the Mermaid and Gist views and the Prism themes to `@plonegovbr/code-block-core`, which the add-on now depends on. The layout of the blocks stays in the add-on. @Humanaice 
- Showed the Volto add-on's stories in the repository's Storybook and configured the Code Block stories' accessibility contrast rule for the Prism themes. @Humanaice 


#### Documentation

- Gave the add-on a README of its own, so its npm page describes the add-on instead of the repository. @Humanaice 
- Linked the README to the documentation, and the Storybook to its new address. @ericof

### @plonegovbr/aurora-code-block


#### Feature

- Added a "Highlight lines" setting to the Code block, which highlights lines such as `2, 5-7` in the view and while editing. The numbers are the ones shown, from the starting line number. @ericof [#47](https://github.com/plonegovbr/plone-code-block/issues/47)
- The Mermaid Diagram block draws its diagrams with Pele instead of mermaid.js: diagram types of Mermaid 11 and 12, such as kanban boards, now work, and the diagrams have Pele's layout. @ericof [#52](https://github.com/plonegovbr/plone-code-block/issues/52)
- Added `@plonegovbr/aurora-code-block`, with the Code Block, Mermaid Diagram and Gist blocks for Plone Aurora. They store the same data as the blocks of `@plonegovbr/volto-code-block`, so Plone Aurora shows the pages written in Volto as they are. @Humanaice 


#### Internal

- Added Storybook stories with play functions and accessibility checks for the Code Block, Mermaid Diagram and Gist blocks. @Humanaice 
- Added `aurora-addon` to the keywords of `@plonegovbr/aurora-code-block`, so the add-on listings find it. @ericof 


#### Documentation

- Linked the Storybook in the README to its new address. @ericof

### @plonegovbr/code-block-core


#### Feature

- Added the highlighting of lines: `SyntaxHighlighter` and `CodeEditor` take `highlightLines`, in Prism's `data-line` syntax (`1-2, 5`), numbered as the reader sees the lines, with the Line Highlight plugin in the view and bands behind the code in the editor, in the dark and the light style. @ericof [#47](https://github.com/plonegovbr/plone-code-block/issues/47)
- Replaced mermaid.js with Pele, a small renderer of Mermaid diagrams without dependencies, which loads each type of diagram as it is drawn. Pele follows the Mermaid 12.1 syntax, with its own layout, coloured with the CSS variables of `.mermaidDiagram`. Diagrams get no links and no images from their definition. @ericof [#52](https://github.com/plonegovbr/plone-code-block/issues/52)
- Added `@plonegovbr/code-block-core`, the code editor, syntax highlighter, Mermaid diagram, Gist embed and Prism themes shared by the Volto and Plone Aurora add-ons. @Humanaice 


#### Documentation

- Added guides and stories for the shared code editor, syntax highlighter, caption and Mermaid components, and fixed the editor's ref callback for React 19. @Humanaice 
- Fixed the README, which named Mermaid instead of Pele among the dependencies. @ericof 
- Named the code block of Plone Aurora "Code Block" in the Storybook guides, as the slash menu does, instead of "Code Snippet". @ericof

### Repository


#### Feature

- Added a Plone Aurora app in `aurora`, which develops `@plonegovbr/aurora-code-block`, with its acceptance tests, its container image in the Docker Compose stack, its CI jobs, and the release of the add-on to npm. @Humanaice 


#### Internal

- Added Code blocks with highlighted lines to the example content of the demo sites, showing snippets of the code that highlights them. @ericof [#47](https://github.com/plonegovbr/plone-code-block/issues/47)
- Added a kanban board, a type of diagram that mermaid.js 10.8 could not draw, to the Mermaid page of the demo sites. @ericof [#52](https://github.com/plonegovbr/plone-code-block/issues/52)
- Added a demo backend in `backend`, with a Volto site and a Plone Aurora site that have the same example content: pages with Code, Mermaid Diagram and Gist blocks. `make install` creates them, and the Docker Compose stack runs them with the frontends. @Humanaice 
- Made the Aurora app's Storybook the repository's Storybook, showing the Volto app's Storybook as a reference, and built and tested both in CI. @Humanaice 
- Reorganized the repository with repoplone 2: the Volto add-on lives in `packages/`, next to a Volto app in `volto` that develops it. The Makefiles and the CI read their settings from `repository.toml`, and the repository moved to `plonegovbr/plone-code-block`. @Humanaice 
- Set the publishing mode of the three npm packages to `trusted` in `repository.toml`, as they are published by the release workflow through trusted publishing. @ericof 
- Updated `repository.toml` to the format of repoplone 2.0.0a4: `[[component]]` tables became `[[app]]`, and the add-ons now give their listing metadata (description, documentation, keywords and screenshots) in the file. @ericof 


#### Documentation

- Added the Sphinx documentation of the project, published on GitHub Pages with the Storybook, which moves to `/storybook/`. The screenshots moved to `docs/docs/_static/screenshots/`. @ericof 
- Named the code block of Plone Aurora "Code Block" everywhere, as the slash menu does, instead of "Code Snippet". @ericof

## 4.1.0 (2026-11-02)


### Feature

- Code block: Showed the line numbers in the edit view too, following the Show Line Numbers and Starting Line Number settings. @ericof [#41](https://github.com/plonegovbr/volto-code-block/issues/41)


### Bugfix

- Code block: Fixed the line numbers piling up inside a closed accordion panel. @ericof [#34](https://github.com/plonegovbr/volto-code-block/issues/34)
- Mermaid block: Fixed the `Syntax error in text` message and the missing caption when a page was loaded directly or reloaded. @ericof [#40](https://github.com/plonegovbr/volto-code-block/issues/40)
- Code block: Fixed the line numbers disappearing and the hydration errors on a full page load. @ericof [#41](https://github.com/plonegovbr/volto-code-block/issues/41)
- Code block: Fixed the caret color in the editor, which was invisible in the dark theme, and used a monospaced font for the line numbers. @ericof 

## 4.0.0 (2026-11-01)


### Feature

- Code block: Added the TOML language. @ericof [#36](https://github.com/plonegovbr/volto-code-block/issues/36)
- Documented the Code, Mermaid and Gist blocks for the `@blocks-schema` endpoint of Volto 19.6. The sidebar forms now read the schema from the block configuration, so a customized `blockSchema` applies to both, and they show validation errors. @ericof [#36](https://github.com/plonegovbr/volto-code-block/issues/36)


### Bugfix

- Code block: Restored the position of the copy button, always show it, and made the wrap long lines setting work again. @ericof [#36](https://github.com/plonegovbr/volto-code-block/issues/36)
- Code block: Showed code with an unset or unknown language instead of failing, as plain text when there is no grammar for it, and applied the defaults of the block settings to data that did not come from the sidebar. @ericof [#36](https://github.com/plonegovbr/volto-code-block/issues/36)
- Caption: Used valid markup for the description, which had paragraphs inside a paragraph. @ericof [#36](https://github.com/plonegovbr/volto-code-block/issues/36)


### Internal

- Updated blocks: Implement style wrappers + captions for the Mermaid block, size and alignment for code and gist blocks. @humanaice [#32](https://github.com/plonegovbr/volto-code-block/issues/32)
- Update Storybook with alignment examples for all blocks. @humanaice [#33](https://github.com/plonegovbr/volto-code-block/issues/33)
- Upgraded to Volto 19.6.1, aligned the repository with `cookieplone-templates`, and moved CI to the shared workflows with Dependabot enabled. @ericof [#36](https://github.com/plonegovbr/volto-code-block/issues/36)
- Upgraded prismjs to 1.30.0, the version Volto uses. @ericof [#36](https://github.com/plonegovbr/volto-code-block/issues/36)
- Converted the add-on to TypeScript, split its configuration into `config/blocks.ts` and `config/settings.ts`, and loaded the edit components lazily. @ericof [#36](https://github.com/plonegovbr/volto-code-block/issues/36)
- Replaced Cypress with Playwright for the acceptance tests. @ericof [#38](https://github.com/plonegovbr/volto-code-block/issues/38)


### Documentation

- Updated the installation and development documentation. @ericof [#36](https://github.com/plonegovbr/volto-code-block/issues/36)
- Fix README file loading of images (when viewed on [npmjs.com](https://www.npmjs.com/package/@plonegovbr/volto-code-block)). @ericof 


### Tests

- Added tests and stories for the Editor and Caption components. @ericof [#36](https://github.com/plonegovbr/volto-code-block/issues/36)

## 3.0.0 (2025-11-13)

### Feature

- Translate to German (de). @mxurice-rm 
- Update translation to pt_BR. @ericof 

### Bugfix

- Code block: Wrap the Caption component inside the main block. @ericof 
- Fixed bogus peerDependencies with react-intl @sneridagh 

### Internal

- Remove barrel imports from @plone/volto. @ericof 

## 2.3.0 (2024-04-02)

### Internal

- Reorganize repository to use new Volto add-on format based on `cookiecutter-volto` [@ericof] [#21](https://github.com/plonegovbr/volto-code-block/issue/21)

## [2.2.2](https://github.com/plonegovbr/volto-code-block/compare/2.2.1...2.2.2) (2024-03-28)


### Bug Fixes

* Accordion is present, add JSX and TSX imports ([#20](https://github.com/plonegovbr/volto-code-block/issues/20)) ([2055da5](https://github.com/plonegovbr/volto-code-block/commit/2055da53bac906d12ff1415e023059eb0a337800))

## [2.2.1](https://github.com/plonegovbr/volto-code-block/compare/2.2.0...2.2.1) (2024-03-12)


### Bug Fixes

* Use clone to avoid pass by reference ([#19](https://github.com/plonegovbr/volto-code-block/issues/19)) ([b4fc613](https://github.com/plonegovbr/volto-code-block/commit/b4fc613da30bf26fcadef727a4f550d10e9f5e25))

## [2.2.0](https://github.com/plonegovbr/volto-code-block/compare/2.1.0...2.2.0) (2024-02-25)


### Features

* Add Gist Block and Caption component ([#18](https://github.com/plonegovbr/volto-code-block/issues/18)) ([2bd58b8](https://github.com/plonegovbr/volto-code-block/commit/2bd58b8d1d11561efc65873ba4f6de8f071d5499))
* Add plain to default languages to be able to use it like a pre-block ([#12](https://github.com/plonegovbr/volto-code-block/issues/12)) ([9899762](https://github.com/plonegovbr/volto-code-block/commit/98997628d07c332cf2ce8075b79bf7faa8b8286b))


### Bug Fixes

* Fix extensibility while adding new languages syntaxes [@sneridagh](https://github.com/sneridagh) ([#10](https://github.com/plonegovbr/volto-code-block/issues/10)) ([e683b15](https://github.com/plonegovbr/volto-code-block/commit/e683b15edfe72d6bf575e45ed4283f2df2d43952))
* Fix Storybook generation ([f6aed35](https://github.com/plonegovbr/volto-code-block/commit/f6aed35653ea8a23a1a5233004be9837cb82369e))
* Load Mermaid only when the Mermaid Block is visible ([#13](https://github.com/plonegovbr/volto-code-block/issues/13)) ([#16](https://github.com/plonegovbr/volto-code-block/issues/16)) ([68d4505](https://github.com/plonegovbr/volto-code-block/commit/68d450589ea7e651f9688e21792600cd12e95fa2))

## [2.1.0](https://github.com/plonegovbr/volto-code-block/compare/2.0.0...2.1.0) (2023-05-22)


### Features

* Integrate with @kitconcept/volto-blocks-grid, allowing our blocks to be added to grids. ([7823232](https://github.com/plonegovbr/volto-code-block/commit/782323277e324d8287fa5cd98e870ef11072ca50))


### Bug Fixes

* Line numbers now align to code ([#9](https://github.com/plonegovbr/volto-code-block/issues/9)) ([90c5eb8](https://github.com/plonegovbr/volto-code-block/commit/90c5eb8d08fb6ac29fac4313fdf8f78d792d31d0))
* Set blockHasOwnFocusManagement to true for Mermaid block editing. ([e8605bf](https://github.com/plonegovbr/volto-code-block/commit/e8605bfdc50bad66cb824d5ac6a5dd72ef2f623d))

## [2.0.0](https://github.com/plonegovbr/volto-code-block/compare/1.0.0...2.0.0) (2023-02-23)


### Features

* Add easy language list configuration ([7458028](https://github.com/plonegovbr/volto-code-block/commit/74580286dfec0b99169ad6fbae24a0167eac7787))
* Add Mermaid Diagram block ([f393f99](https://github.com/plonegovbr/volto-code-block/commit/f393f99324a4f767509ad34514a111838d4c0c64))
* Add possiblity to change start line number ([8e079a0](https://github.com/plonegovbr/volto-code-block/commit/8e079a02176b6ab69e63580f46625a761c25f0f2))
* Use prismjs as default highlighter mechanism. ([#6](https://github.com/plonegovbr/volto-code-block/issues/6)) ([8e7717a](https://github.com/plonegovbr/volto-code-block/commit/8e7717a03029c75ee5d2e4314bd20f5490dc4bba))

## [1.0.0](https://github.com/plonegovbr/volto-code-block/compare/1.0.0-alpha.0...1.0.0) (2022-07-14)

### Features

- Fix issue with wrap long lines and styles applied together. ([cb0cf3c](https://github.com/plonegovbr/volto-code-block/commit/cb0cf3c044347eca4a1b9d3fa748604fc5e9e599))

## 1.0.0-alpha.0 (2022-06-13)

### Features

- Add Brazilian Portuguese translation. ([8932d31](https://github.com/plonegovbr/volto-code-block/commit/8932d317a44dd0d5ee3c957e42a84655fe7c0dbb))
- Add Storybook support. ([65b9a73](https://github.com/plonegovbr/volto-code-block/commit/65b9a73f1d9e5ae09ff098d39af1a8794dcc79e9))
