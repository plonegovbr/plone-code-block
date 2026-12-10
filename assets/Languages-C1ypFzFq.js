import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-Ba0rQTB0.js";import{F as n,I as r,a as i,o as a}from"./blocks-Dzp4j1w5.js";function o(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...r(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(i,{title:`Guides/Languages`}),`
`,(0,c.jsx)(t.h1,{id:`languages`,children:`Languages`}),`
`,(0,c.jsxs)(t.p,{children:[`The languages that the settings of a code block offer are in `,(0,c.jsx)(t.code,{children:`config.settings.codeBlock.languages`}),`, in both frontends.
Each item has:`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`label`}),`: the name of the language in the settings, such as `,(0,c.jsx)(t.code,{children:`Python`}),`;`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`language`}),`: the Prism grammar of the language, from `,(0,c.jsx)(t.code,{children:`languages`}),`.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[`A language with no grammar, such as `,(0,c.jsx)(t.code,{children:`plain`}),` or `,(0,c.jsx)(t.code,{children:`markdown`}),`, shows as plain text.
The Mermaid block needs the `,(0,c.jsx)(t.code,{children:`mermaid`}),` language for the highlighting of its definition.
A new code block is in Python, with the dark style.`]}),`
`,(0,c.jsx)(t.h2,{id:`add-a-language`,children:`Add a language`}),`
`,(0,c.jsxs)(t.p,{children:[`Load the Prism component of the language, then add it to the languages, in the configuration of the site or of an add-on.
Both add-ons export `,(0,c.jsx)(t.code,{children:`languages`}),`, and the type of the settings.
This adds the highlighting of Markdown, which is not loaded by default:`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-ts`,children:`import type { ConfigType } from '@plone/registry';
// In Volto, from '@plonegovbr/volto-code-block', and the type from
// '@plonegovbr/volto-code-block/helpers/languages'.
import { languages } from '@plonegovbr/aurora-code-block';
import type { CodeBlockSettings } from '@plonegovbr/aurora-code-block';

import 'prismjs/components/prism-markdown';

export default function install(config: ConfigType) {
  const settings = config.settings.codeBlock as CodeBlockSettings;

  config.settings.codeBlock = {
    languages: {
      ...settings.languages,
      markdown: { label: 'Markdown', language: languages.markdown },
    },
  };

  return config;
}
`})}),`
`,(0,c.jsxs)(t.p,{children:[`The core bundles its Prism, and loads every language it offers before any of them highlights.
A Prism component that a site loads registers with that same Prism, so `,(0,c.jsx)(t.code,{children:`languages.markdown`}),` has its grammar once the import ran.`]}),`
`,(0,c.jsx)(t.h2,{id:`remove-a-language`,children:`Remove a language`}),`
`,(0,c.jsx)(t.p,{children:`Copy the languages without it:`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-ts`,children:`const { bash, ...others } = settings.languages;
config.settings.codeBlock = { languages: others };
`})}),`
`,(0,c.jsx)(t.p,{children:`A block saved with a language that is no longer offered shows its code as plain text.`})]})}function s(e={}){let{wrapper:t}={...r(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),a()})))()}l();export{s as default};