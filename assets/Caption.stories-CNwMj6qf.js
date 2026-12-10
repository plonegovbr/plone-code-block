import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./Caption-BYLRMLWJ.js";import"./styles-DsFyBIzC.js";var r,i,a,o,s,c;function l(){return(l=e((()=>{t(),r={title:`Components/Caption`,component:n,tags:[`autodocs`],parameters:{controls:{expanded:!0},docs:{description:{component:`Caption shown below a block, with a title and a description. Each line of the description becomes a paragraph.`}}},argTypes:{title:{name:`Title`,description:`Title of the caption`,control:`text`},description:{name:`Description`,description:`Text below the title. Line breaks are kept.`,control:`text`}}},i={name:`Title and description`,args:{title:`Get a user`,description:`Uses plone.api to get a user by its username.`}},a={name:`Title only`,args:{title:`Get a user`}},o={name:`Description only`,args:{description:`Uses plone.api to get a user by its username.`}},s={name:`Description with several lines`,args:{title:`Get a user`,description:`The first line.
The second line.

A line after a blank line.`}},i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: 'Title and description',
  args: {
    title: 'Get a user',
    description: 'Uses plone.api to get a user by its username.'
  }
}`,...i.parameters?.docs?.source}}},a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: 'Title only',
  args: {
    title: 'Get a user'
  }
}`,...a.parameters?.docs?.source}}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'Description only',
  args: {
    description: 'Uses plone.api to get a user by its username.'
  }
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: 'Description with several lines',
  args: {
    title: 'Get a user',
    description: 'The first line.\\nThe second line.\\n\\nA line after a blank line.'
  }
}`,...s.parameters?.docs?.source}}},c=[`Default`,`TitleOnly`,`DescriptionOnly`,`MultipleLines`]})))()}l();export{i as Default,o as DescriptionOnly,s as MultipleLines,a as TitleOnly,c as __namedExportsOrder,r as default};