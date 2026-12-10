import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-Ba0rQTB0.js";import{r as n,t as r}from"./test-CZ1eEaGO.js";import{S as i,T as a,b as o,h as s,n as c,t as l}from"./editor-i9FSl3zu.js";import{c as u,l as d,o as f,s as p,u as m}from"./fixtures-CDFTXl2n.js";import{n as h,t as g}from"./fixtures-ayATUNqr.js";function _({data:e}){let t=i({code:e.code??``,caption_title:e.caption_title,caption_description:e.caption_description,align:e.styles?.align});return(0,y.jsx)(l,{editorConfig:{plugins:s},value:[t]})}async function v(e){for(let t=0;t<100;t++){let t=e.querySelector(`.mermaidDiagram svg`);if(t)return t;await new Promise(e=>setTimeout(e,100))}return null}var y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{c(),m(),g(),n(),o(),a(),y=t(),b={title:`Public/Blocks/MermaidBlock`,component:_,decorators:[h],parameters:{layout:`fullscreen`,docs:{description:{component:`The native Plate Mermaid Diagram on a published page, drawn from its source
lines.`}}},tags:[`autodocs`],args:{data:{"@type":`mermaidBlock`,code:d,styles:{align:`center`}}}},x=e=>({data:{...b.args.data,...e}}),S={play:async({canvasElement:e})=>{await r(await v(e)).toBeInstanceOf(SVGSVGElement)}},C={},w={args:x({code:p})},T={args:x({code:f})},E={args:x({code:u})},D={args:x({styles:{align:`left`}})},O={args:x({code:p,styles:{align:`center`}})},k={args:x({code:f,styles:{align:`right`}})},A={args:x({caption_title:`Communication Flow`,caption_description:`A conversation between Alice and John.`})},j={args:x({code:p,caption_title:`Nested Subgraphs Example`,caption_description:`A flowchart with nested subgraphs.
Each subgraph has its own direction.
The arrows connect the subgraphs and the nodes inside them.`})},M={args:x({code:u,styles:{align:`left`},caption_title:`Pet Adoption Statistics`,caption_description:`The pets adopted by volunteers.`})},N={args:x({code:f,styles:{align:`right`},caption_title:`Animal Class Hierarchy`,caption_description:`A class diagram of animals.`})},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    await expect(await waitForSvg(canvasElement)).toBeInstanceOf(SVGSVGElement);
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: withData({
    code: MERMAID_FLOWCHART
  })
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: withData({
    code: MERMAID_CLASS_DIAGRAM
  })
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: withData({
    code: MERMAID_PIE_CHART
  })
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: withData({
    styles: {
      align: 'left'
    }
  })
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: withData({
    code: MERMAID_FLOWCHART,
    styles: {
      align: 'center'
    }
  })
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: withData({
    code: MERMAID_CLASS_DIAGRAM,
    styles: {
      align: 'right'
    }
  })
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: withData({
    caption_title: 'Communication Flow',
    caption_description: 'A conversation between Alice and John.'
  })
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: withData({
    code: MERMAID_FLOWCHART,
    caption_title: 'Nested Subgraphs Example',
    caption_description: 'A flowchart with nested subgraphs.\\nEach subgraph has its own direction.\\nThe arrows connect the subgraphs and the nodes inside them.'
  })
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: withData({
    code: MERMAID_PIE_CHART,
    styles: {
      align: 'left'
    },
    caption_title: 'Pet Adoption Statistics',
    caption_description: 'The pets adopted by volunteers.'
  })
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: withData({
    code: MERMAID_CLASS_DIAGRAM,
    styles: {
      align: 'right'
    },
    caption_title: 'Animal Class Hierarchy',
    caption_description: 'A class diagram of animals.'
  })
}`,...N.parameters?.docs?.source}}},P=[`Default`,`SequenceDiagram`,`FlowChart`,`ClassDiagram`,`PieChart`,`AlignLeft`,`AlignCenter`,`AlignRight`,`WithCaption`,`WithLongCaption`,`LeftAlignedWithCaption`,`RightAlignedWithCaption`]})))()}F();export{O as AlignCenter,D as AlignLeft,k as AlignRight,T as ClassDiagram,S as Default,w as FlowChart,M as LeftAlignedWithCaption,E as PieChart,N as RightAlignedWithCaption,C as SequenceDiagram,A as WithCaption,j as WithLongCaption,P as __namedExportsOrder,b as default};