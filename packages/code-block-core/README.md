# `@plonegovbr/code-block-core`

Host-neutral code editor, syntax highlighter, Mermaid diagram and GitHub Gist components, shared by [`@plonegovbr/volto-code-block`](https://www.npmjs.com/package/@plonegovbr/volto-code-block) and [`@plonegovbr/aurora-code-block`](https://www.npmjs.com/package/@plonegovbr/aurora-code-block).

It depends on React, Prism (bundled), Mermaid and `react-gist`, and on nothing of Volto or Plone Aurora. The add-ons register the blocks, their settings and their layout; this package draws what is inside them.

```ts
import {
  CodeBlockContent,
  CodeEditor,
  DEFAULT_LANGUAGES,
  getGrammar,
} from '@plonegovbr/code-block-core';
import '@plonegovbr/code-block-core/styles.css';
```

## Languages

`DEFAULT_LANGUAGES` lists the languages of the Code block, by the id saved in its `language` field. To add one, import its Prism component after this package, then add its grammar:

```ts
import 'prismjs/components/prism-rust';
import { DEFAULT_LANGUAGES, languages } from '@plonegovbr/code-block-core';

const codeBlockLanguages = {
  ...DEFAULT_LANGUAGES,
  rust: { label: 'Rust', language: languages.rust },
};
```

Prism is bundled in this package and set as the global `Prism`, where the language components register their grammars.
