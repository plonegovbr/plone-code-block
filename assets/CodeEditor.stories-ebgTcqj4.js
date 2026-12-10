import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{a as t,c as n,ft as r,n as i,o as a,s as o}from"./iframe-Ba0rQTB0.js";import{n as s,t as c}from"./Editor-CJmbl93z.js";import{r as l,u}from"./fixtures-CDFTXl2n.js";import"./styles-DsFyBIzC.js";import{n as d,r as f,t as p}from"./test-D_gou99D.js";var m,h;function g(){return(g=e((()=>{m=`<span class="line-number"></span>`,h=e=>m+e.replace(/\n/g,`\n${m}`)})))()}var _,v,y,b,x;function S(){return(S=e((()=>{n(),g(),s(),_=i(),v={},y={top:10,right:10,bottom:10,left:10},b={...y,left:`3.8em`},x=e=>{let{value:t,onValueChange:n,language:r,grammar:i=v,codeStyle:a=`dark`,showLineNumbers:s=!1,lineNbr:l=1,textareaId:u,placeholder:d,readOnly:f}=e,p=s?{counterReset:`linenumber ${l-1}`}:void 0;return(0,_.jsx)(`div`,{className:`code-block-wrapper edit ${a}`,children:(0,_.jsx)(c,{value:t,onValueChange:n,highlight:e=>{let t=o(e,i);return s?h(t):t},padding:s?b:y,preClassName:`code-block-wrapper ${a} language-${r}`,style:p,textareaId:u,textareaAriaLabel:e[`aria-label`],placeholder:d,readOnly:f})})},x.__docgenInfo={description:`Editor of the code of a block: a text area over the code highlighted as it is
typed, in the style and with the line numbers of the published block.`,methods:[],displayName:`CodeEditor`,props:{value:{required:!0,tsType:{name:`string`},description:`The code.`},onValueChange:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(value: string) => void`,signature:{arguments:[{type:{name:`string`},name:`value`}],return:{name:`void`}}},description:`Called with the code as it is typed.`},language:{required:!0,tsType:{name:`string`},description:"Id of the language, the `language-*` class of the code."},grammar:{required:!1,tsType:{name:`unknown`},description:`Grammar of the language. Without one, the code is plain text.`},codeStyle:{required:!1,tsType:{name:`string`},description:"The color style, `dark` or `light`."},showLineNumbers:{required:!1,tsType:{name:`boolean`},description:`Numbers the lines.`},lineNbr:{required:!1,tsType:{name:`number`},description:`Number of the first line.`},textareaId:{required:!1,tsType:{name:`string`},description:`Id of the text area, for a label.`},"aria-label":{required:!1,tsType:{name:`string`},description:`Accessible name of the text area.`},placeholder:{required:!1,tsType:{name:`string`},description:``},readOnly:{required:!1,tsType:{name:`boolean`},description:``}}}})))()}var C,w,T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{C=r(),u(),f(),n(),S(),w=i(),T=({value:e,onValueChange:t,...n})=>{let[r,i]=(0,C.useState)(e);return(0,w.jsx)(x,{...n,value:r,onValueChange:e=>{i(e),t(e)}})},E={title:`Components/CodeEditor`,component:T,decorators:[e=>(0,w.jsx)(`div`,{style:{width:720,maxWidth:`100%`},children:(0,w.jsx)(e,{})})],tags:[`autodocs`],args:{value:l,onValueChange:d(),language:`python`,grammar:a(t,`python`),codeStyle:`dark`,showLineNumbers:!0,lineNbr:1,"aria-label":`Code`,placeholder:`Type or paste the code`},argTypes:{codeStyle:{control:`select`,options:[`dark`,`light`]},grammar:{control:!1}},parameters:{docs:{description:{component:`The editor of the Code and Mermaid blocks, in both add-ons: a text area
over the code, highlighted as it is typed, in the style of the published
block, with its line numbers.`}}}},D={play:async({args:e,canvas:t,userEvent:n})=>{let r=t.getByRole(`textbox`,{name:`Code`});await n.type(r,`{Enter}print(site)`),await p(e.onValueChange).toHaveBeenLastCalledWith(`${l}\nprint(site)`),await p(t.getAllByText((e,t)=>!!t?.classList.contains(`line-number`))).toHaveLength(l.split(`
`).length+1)}},O={args:{codeStyle:`light`}},k={args:{showLineNumbers:!1}},A={args:{lineNbr:10}},j={args:{value:``}},M={args:{readOnly:!0}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  play: async ({
    args,
    canvas,
    userEvent
  }) => {
    const code = canvas.getByRole('textbox', {
      name: 'Code'
    });
    await userEvent.type(code, '{Enter}print(site)');
    await expect(args.onValueChange).toHaveBeenLastCalledWith(\`\${CODE_PYTHON}\\nprint(site)\`);
    // One number per line of code.
    await expect(canvas.getAllByText((_, element) => Boolean(element?.classList.contains('line-number')))).toHaveLength(CODE_PYTHON.split('\\n').length + 1);
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    codeStyle: 'light'
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    showLineNumbers: false
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    lineNbr: 10
  }
}`,...A.parameters?.docs?.source},description:{story:`The numbers start at the block's first line number.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    value: ''
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    readOnly: true
  }
}`,...M.parameters?.docs?.source}}},N=[`Dark`,`Light`,`WithoutLineNumbers`,`StartingAtLine10`,`Empty`,`ReadOnly`]})))()}P();export{D as Dark,j as Empty,O as Light,M as ReadOnly,A as StartingAtLine10,k as WithoutLineNumbers,N as __namedExportsOrder,E as default};