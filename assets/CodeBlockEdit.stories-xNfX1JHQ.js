import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-CZJZ_YWL.js";import{n,r,t as i}from"./test-D8BjysuH.js";import{G as a,K as o,T as s,X as c,et as l,w as u,x as d}from"./editor-BEAEmOl9.js";import{r as f,u as p}from"./fixtures-CDFTXl2n.js";import{n as m,t as h}from"./fixtures-CPWn8clh.js";import{a as g,i as _,n as v,r as y}from"./codeBlockKit-BiLQE-PP.js";function b({data:e,onChangeCode:t}){let n=d({code:e.code??``,language:e.language,style:e.style,showLineNumbers:e.showLineNumbers,wrapLongLines:e.wrapLongLines,lineNbr:e.lineNbr,highlightLines:e.highlightLines,caption_title:e.caption_title,caption_description:e.caption_description}),r=l({plugins:S,value:[n]},[e.code,e.language,e.style,e.showLineNumbers,e.wrapLongLines,e.lineNbr,e.highlightLines]);return(0,x.jsx)(a,{editor:r,onChange:({value:e})=>{let n=e[0];n&&t?.(u(n))},children:(0,x.jsx)(o,{"aria-label":`Code editor`})})}var x,S,C,w,T,E,D,O,k,A;function j(){return(j=e((()=>{c(),p(),h(),r(),g(),s(),x=t(),S=[v,y,_],C={title:`Edit/Blocks/CodeBlock`,component:b,decorators:[m],parameters:{layout:`fullscreen`,docs:{description:{component:`The native Plate Code Block in the page editor: live Prism syntax
highlighting on real Slate lines, inline searchable language combobox,
theme/line-numbers/wrap toggles, JSON formatter, and copy button.`}}},tags:[`autodocs`],args:{data:{"@type":`codeBlock`,language:`python`,style:`dark`},onChangeCode:n()}},w={args:{data:{"@type":`codeBlock`}},play:async({canvas:e})=>{await i(e.getByRole(`button`,{name:`Code block language: Python`})).toBeVisible()}},T={args:{data:{...C.args.data,code:f}},play:async({canvas:e})=>{let[t]=await e.findAllByText(`from`);await i(t.closest(`.token`)).toHaveClass(`keyword`),await i(e.getByRole(`button`,{name:`Copy`})).toBeVisible()}},E={args:{data:{...C.args.data,code:f,style:`light`}}},D={args:{data:{...C.args.data,code:f,showLineNumbers:!1}}},O={args:{data:{...C.args.data,code:f,highlightLines:`2, 5-7`}}},k={args:{data:{...C.args.data,code:f,style:`light`,highlightLines:`2, 5-7`}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    data: {
      '@type': 'codeBlock'
    }
  },
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByRole('button', {
      name: 'Code block language: Python'
    })).toBeVisible();
  }
}`,...w.parameters?.docs?.source},description:{story:`A new block, before anything is typed.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    data: {
      ...meta.args.data,
      code: CODE_PYTHON
    }
  },
  play: async ({
    canvas
  }) => {
    // Slate renders the text in its own span, inside the leaf that carries
    // Prism's classes.
    const [keyword] = await canvas.findAllByText('from');
    await expect(keyword.closest('.token')).toHaveClass('keyword');
    await expect(canvas.getByRole('button', {
      name: 'Copy'
    })).toBeVisible();
  }
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    data: {
      ...meta.args.data,
      code: CODE_PYTHON,
      style: 'light'
    }
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    data: {
      ...meta.args.data,
      code: CODE_PYTHON,
      showLineNumbers: false
    }
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    data: {
      ...meta.args.data,
      code: CODE_PYTHON,
      highlightLines: '2, 5-7'
    }
  }
}`,...O.parameters?.docs?.source},description:{story:`The lines 2 and 5 to 7 are highlighted, in the editor too.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    data: {
      ...meta.args.data,
      code: CODE_PYTHON,
      style: 'light',
      highlightLines: '2, 5-7'
    }
  }
}`,...k.parameters?.docs?.source}}},A=[`Empty`,`Dark`,`Light`,`WithoutLineNumbers`,`HighlightedLines`,`HighlightedLinesLight`]})))()}j();export{T as Dark,w as Empty,O as HighlightedLines,k as HighlightedLinesLight,E as Light,D as WithoutLineNumbers,A as __namedExportsOrder,C as default};