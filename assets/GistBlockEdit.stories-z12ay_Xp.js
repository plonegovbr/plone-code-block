import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-Ba0rQTB0.js";import{a as n,i as r,r as i,t as a}from"./test-CZ1eEaGO.js";import{n as o,t as s}from"./GistBlockContent-CDeJPx_I.js";import{a as c,i as l,u}from"./fixtures-CDFTXl2n.js";import{n as d,t as f}from"./fixtures-ayATUNqr.js";var p,m;function h(){return(h=e((()=>{r(),o(),p=t(),m=e=>{let t=e.data??{},{t:r}=n();return t.gistId?(0,p.jsxs)(`div`,{className:`block-gistBlock__frame block-gistBlock__frame--edit`,children:[(0,p.jsx)(s,{...t}),(0,p.jsx)(`div`,{className:`block-gistBlock__overlay`,"aria-hidden":`true`})]}):(0,p.jsx)(`div`,{className:`block-gistBlock__frame block-gistBlock__empty`,children:(0,p.jsx)(`p`,{children:r(`codeBlock.gistEmpty`,{defaultValue:`Enter the id of a GitHub Gist in the block settings.`})})})},m.__docgenInfo={description:`The Gist block in the editor. The Gist is chosen in the block settings, and
a layer over it keeps its frame from taking the clicks that select the
block.`,methods:[],displayName:`GistBlockEdit`}})))()}var g,_,v,y;function b(){return(b=e((()=>{u(),f(),i(),h(),g={title:`Edit/Blocks/GistBlock`,component:m,decorators:[d],parameters:{layout:`fullscreen`,docs:{description:{component:`The Gist Block in the page editor. The Gist is chosen in the block's
settings; until then, the block says so.`}}},tags:[`autodocs`],args:{data:{"@type":`gistBlock`}}},_={play:async({canvas:e})=>{await a(e.getByText(`Enter the id of a GitHub Gist in the block settings.`)).toBeVisible()}},v={args:{data:{"@type":`gistBlock`,gistId:c,file:l}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByText('Enter the id of a GitHub Gist in the block settings.')).toBeVisible();
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    data: {
      '@type': 'gistBlock',
      gistId: GIST_ID,
      file: GIST_FILE
    }
  }
}`,...v.parameters?.docs?.source}}},y=[`Empty`,`WithGist`]})))()}b();export{_ as Empty,v as WithGist,y as __namedExportsOrder,g as default};