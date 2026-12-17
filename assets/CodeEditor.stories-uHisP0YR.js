import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{a as t,c as n,n as r,o as i,pt as a,s as o}from"./iframe-CZJZ_YWL.js";import{n as s,r as c,t as l}from"./highlightLines-BvR6h2uV.js";import{n as u,t as d}from"./Editor-Bf9AJ0o0.js";import{r as f,u as p}from"./fixtures-CDFTXl2n.js";import"./styles-DxA69g7a.js";import{n as m,r as h,t as g}from"./test-D_gou99D.js";var _,v;function y(){return(y=e((()=>{_=`<span class="line-number"></span>`,v=e=>_+e.replace(/\n/g,`\n${_}`)})))()}var b,x,S,C,w,T,E,D,O,k,A,j;function M(){return(M=e((()=>{b=a(),n(),y(),l(),u(),x=r(),S={},C={top:10,right:10,bottom:10,left:10},w={...C,left:`3.8em`},T=`<span class="line-start" aria-hidden="true"></span>`,E=`<span class="line-end" aria-hidden="true"></span>`,D=(e,t,n)=>{if(!e.length)return``;let r=n.split(`
`).length,i=``;for(let n=0;n<r;n++)s(e,t+n)&&(i+=`<span class="line-highlight" aria-hidden="true" data-index="${n}" style="top: calc(${C.top}px + ${n}lh); height: 1lh;"></span>`);return i},O=e=>T+e.replace(/\n/g,`\n${T}`)+E,k=e=>{let t=e.querySelectorAll(`.line-start`),n=e.querySelector(`.line-end`);e.querySelectorAll(`.line-highlight[data-index]`).forEach(e=>{let r=Number(e.dataset.index),i=t[r],a=e.offsetParent;if(!i||!a)return;let o=a.getBoundingClientRect().top+a.clientTop,s=i.getBoundingClientRect();if(!s.height)return;let c=t[r+1]??n,l=c?.getBoundingClientRect(),u=l?c===n?l.bottom:l.top:s.bottom;e.style.top=`${s.top-o}px`,e.style.height=`${u-s.top}px`})},A=typeof window>`u`?b.useEffect:b.useLayoutEffect,j=e=>{let{value:t,onValueChange:n,language:r,grammar:i=S,codeStyle:a=`dark`,showLineNumbers:s=!1,lineNbr:l=1,highlightLines:u,textareaId:f,placeholder:p,readOnly:m}=e,h=c(u),g=Number(l)||1,_=s?{counterReset:`linenumber ${l-1}`}:void 0,y=(0,b.useRef)(null),T=h.length>0;return A(()=>{T&&y.current&&k(y.current)}),(0,b.useEffect)(()=>{let e=y.current;if(!T||!e||typeof ResizeObserver>`u`)return;let t=new ResizeObserver(()=>k(e));return t.observe(e),()=>t.disconnect()},[T]),(0,x.jsx)(`div`,{ref:y,className:`code-block-wrapper edit ${a}`,children:(0,x.jsx)(d,{value:t,onValueChange:n,highlight:e=>{let t=o(e,i);return s&&(t=v(t)),T?D(h,g,e)+O(t):t},padding:s?w:C,preClassName:`code-block-wrapper ${a} language-${r}`,style:_,textareaId:f,textareaAriaLabel:e[`aria-label`],placeholder:p,readOnly:m})})},j.__docgenInfo={description:`Editor of the code of a block: a text area over the code highlighted as it is
typed, in the style and with the line numbers of the published block.`,methods:[],displayName:`CodeEditor`,props:{value:{required:!0,tsType:{name:`string`},description:`The code.`},onValueChange:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(value: string) => void`,signature:{arguments:[{type:{name:`string`},name:`value`}],return:{name:`void`}}},description:`Called with the code as it is typed.`},language:{required:!0,tsType:{name:`string`},description:"Id of the language, the `language-*` class of the code."},grammar:{required:!1,tsType:{name:`unknown`},description:`Grammar of the language. Without one, the code is plain text.`},codeStyle:{required:!1,tsType:{name:`string`},description:"The color style, `dark` or `light`."},showLineNumbers:{required:!1,tsType:{name:`boolean`},description:`Numbers the lines.`},lineNbr:{required:!1,tsType:{name:`number`},description:`Number of the first line.`},highlightLines:{required:!1,tsType:{name:`string`},description:"Lines to highlight, in Prism's `data-line` syntax: `1-2, 5`."},textareaId:{required:!1,tsType:{name:`string`},description:`Id of the text area, for a label.`},"aria-label":{required:!1,tsType:{name:`string`},description:`Accessible name of the text area.`},placeholder:{required:!1,tsType:{name:`string`},description:``},readOnly:{required:!1,tsType:{name:`boolean`},description:``}}}})))()}var N,P,F,I,L,R,z,B,V,H,U;function W(){return(W=e((()=>{N=a(),p(),h(),n(),M(),P=r(),F=({value:e,onValueChange:t,...n})=>{let[r,i]=(0,N.useState)(e);return(0,P.jsx)(j,{...n,value:r,onValueChange:e=>{i(e),t(e)}})},I={title:`Components/CodeEditor`,component:F,decorators:[e=>(0,P.jsx)(`div`,{style:{width:720,maxWidth:`100%`},children:(0,P.jsx)(e,{})})],tags:[`autodocs`],args:{value:f,onValueChange:m(),language:`python`,grammar:i(t,`python`),codeStyle:`dark`,showLineNumbers:!0,lineNbr:1,"aria-label":`Code`,placeholder:`Type or paste the code`},argTypes:{codeStyle:{control:`select`,options:[`dark`,`light`]},grammar:{control:!1}},parameters:{docs:{description:{component:`The editor of the Code and Mermaid blocks, in both add-ons: a text area
over the code, highlighted as it is typed, in the style of the published
block, with its line numbers.`}}}},L={play:async({args:e,canvas:t,userEvent:n})=>{let r=t.getByRole(`textbox`,{name:`Code`});await n.type(r,`{Enter}print(site)`),await g(e.onValueChange).toHaveBeenLastCalledWith(`${f}\nprint(site)`),await g(t.getAllByText((e,t)=>!!t?.classList.contains(`line-number`))).toHaveLength(f.split(`
`).length+1)}},R={args:{codeStyle:`light`}},z={args:{showLineNumbers:!1}},B={args:{lineNbr:10}},V={args:{value:``}},H={args:{readOnly:!0}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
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
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    codeStyle: 'light'
  }
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    showLineNumbers: false
  }
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    lineNbr: 10
  }
}`,...B.parameters?.docs?.source},description:{story:`The numbers start at the block's first line number.`,...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    value: ''
  }
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: {
    readOnly: true
  }
}`,...H.parameters?.docs?.source}}},U=[`Dark`,`Light`,`WithoutLineNumbers`,`StartingAtLine10`,`Empty`,`ReadOnly`]})))()}W();export{L as Dark,V as Empty,R as Light,H as ReadOnly,B as StartingAtLine10,z as WithoutLineNumbers,U as __namedExportsOrder,I as default};