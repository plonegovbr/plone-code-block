import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-CZJZ_YWL.js";import{n,r,t as i}from"./test-D8BjysuH.js";import{G as a,K as o,S as s,T as c,X as l,et as u,w as d}from"./editor-BEAEmOl9.js";import{s as f,u as p}from"./fixtures-CDFTXl2n.js";import{n as m,t as h}from"./fixtures-CPWn8clh.js";import{a as g,i as _,r as v,t as y}from"./codeBlockKit-BiLQE-PP.js";function b({data:e,onChangeCode:t}){let n=s({code:e.code??``,caption_title:e.caption_title,caption_description:e.caption_description}),r=u({plugins:S,value:[n]},[e.code]);return(0,x.jsx)(a,{editor:r,onChange:({value:e})=>{let n=e[0];n&&t?.(d(n))},children:(0,x.jsx)(o,{"aria-label":`Mermaid editor`})})}var x,S,C,w,T,E;function D(){return(D=e((()=>{l(),p(),h(),r(),g(),c(),x=t(),S=[y,v,_],C={title:`Edit/Blocks/MermaidBlock`,component:b,decorators:[m],parameters:{layout:`fullscreen`,docs:{description:{component:`The native Plate Mermaid Diagram in the page editor: Prism-highlighted
Mermaid source lines with live preview and inline view-mode switcher.`}}},tags:[`autodocs`],args:{data:{"@type":`mermaidBlock`},onChangeCode:n()}},w={play:async({canvas:e})=>{await i(e.getByText(`Type the Mermaid definition of the diagram`)).toBeVisible(),await i(e.getByRole(`button`,{name:`Code & Preview`})).toBeVisible()}},T={args:{data:{"@type":`mermaidBlock`,code:f}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByText('Type the Mermaid definition of the diagram')).toBeVisible();
    await expect(canvas.getByRole('button', {
      name: 'Code & Preview'
    })).toBeVisible();
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    data: {
      '@type': 'mermaidBlock',
      code: MERMAID_FLOWCHART
    }
  }
}`,...T.parameters?.docs?.source}}},E=[`Empty`,`WithDiagram`]})))()}D();export{w as Empty,T as WithDiagram,E as __namedExportsOrder,C as default};