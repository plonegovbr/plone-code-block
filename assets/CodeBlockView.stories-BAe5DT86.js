import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-Ba0rQTB0.js";import{r as n,t as r}from"./test-CZ1eEaGO.js";import{T as i,b as a,h as o,n as s,t as c,x as l}from"./editor-i9FSl3zu.js";import{n as u,r as d,t as f,u as p}from"./fixtures-CDFTXl2n.js";import{n as m,t as h}from"./fixtures-ayATUNqr.js";function g({data:e}){let t=l({code:e.code??``,language:e.language,style:e.style,showLineNumbers:e.showLineNumbers,wrapLongLines:e.wrapLongLines,lineNbr:e.lineNbr,caption_title:e.caption_title,caption_description:e.caption_description,align:e.styles?.align,size:e.styles?.size});return(0,_.jsx)(c,{editorConfig:{plugins:o},value:[t]})}var _,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B;function V(){return(V=e((()=>{s(),p(),h(),n(),a(),i(),_=t(),v={title:`Public/Blocks/CodeBlock`,component:g,decorators:[m],parameters:{layout:`fullscreen`,docs:{description:{component:`The native Plate Code Block on a published page: Prism-highlighted code,
language badge, upgraded copy button, pure CSS line numbers and caption.`}}},tags:[`autodocs`],args:{data:{"@type":`codeBlock`,language:`python`,style:`dark`,code:d,showLineNumbers:!0,wrapLongLines:!0}}},y=e=>({data:{...v.args.data,...e}}),b={play:async({canvas:e})=>{let[t]=await e.findAllByText(`from`);await r(t.closest(`.token`)).toHaveClass(`keyword`),await r(await e.findByRole(`button`,{name:`Copy`})).toBeVisible()}},x={args:y({style:`dark`})},S={args:y({style:`light`})},C={},w={args:y({language:`javascript`,code:f})},T={args:y({showLineNumbers:!0})},E={args:y({showLineNumbers:!1})},D={args:y({code:u,wrapLongLines:!0})},O={args:y({code:u,showLineNumbers:!1,wrapLongLines:!1})},k={args:y({caption_title:`Plone Admin Password Update`,caption_description:`This script demonstrates how to update the admin password in a Plone instance using the makerequest utility.`})},A={args:y({language:`javascript`,code:f,caption_title:`React Component with Redux`,caption_description:`This React component demonstrates the use of Redux hooks.
It uses useSelector to access the user state from the Redux store.
The component is written using modern React functional components and JSX syntax.
Ideal for modern React applications with state management.`})},j={args:y({language:`javascript`,style:`light`,code:f,caption_title:`React Functional Component`,caption_description:`Example of a modern React component using hooks and Redux.`})},M={args:y({showLineNumbers:!1,caption_title:`Quick Example`,caption_description:`Simple code snippet without line numbers.`})},N={args:y({language:`javascript`,code:f,styles:{align:`center`,size:`s`},caption_title:`Small Code Block`,caption_description:`Max width of 400px. Perfect for small snippets.`})},P={args:y({styles:{align:`center`,size:`m`},caption_title:`Medium Code Block`,caption_description:`Max width of 600px. Good for most code examples.`})},F={args:y({styles:{align:`center`,size:`l`},caption_title:`Large Code Block`,caption_description:`The whole width of the column.`})},I={args:y({code:u,wrapLongLines:!1,styles:{align:`center`,size:`l`},caption_title:`Full Width Code Block`,caption_description:`When large size is combined with center alignment, the block uses 100% width for maximum space.`})},L={args:y({language:`javascript`,code:f,styles:{align:`left`,size:`s`},caption_title:`Left-Aligned Small Block`,caption_description:`Text flows around on the right. Great for inline examples.`})},R={args:y({style:`light`,styles:{align:`right`,size:`m`},caption_title:`Right-Aligned Medium Block`,caption_description:`Text flows around on the left.`})},z={args:y({styles:{align:`center`,size:`l`},caption_title:`Centered Large Block`,caption_description:`Uses full width (100%) when centered with large size.`})},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvas
  }) => {
    // Slate renders the text in its own span, inside the leaf that carries
    // Prism's classes.
    const [keyword] = await canvas.findAllByText('from');
    await expect(keyword.closest('.token')).toHaveClass('keyword');
    await expect(await canvas.findByRole('button', {
      name: 'Copy'
    })).toBeVisible();
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: withData({
    style: 'dark'
  })
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: withData({
    style: 'light'
  })
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: withData({
    language: 'javascript',
    code: CODE_JAVASCRIPT
  })
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: withData({
    showLineNumbers: true
  })
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: withData({
    showLineNumbers: false
  })
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: withData({
    code: CODE_LONG_LINES,
    wrapLongLines: true
  })
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: withData({
    code: CODE_LONG_LINES,
    showLineNumbers: false,
    wrapLongLines: false
  })
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: withData({
    caption_title: 'Plone Admin Password Update',
    caption_description: 'This script demonstrates how to update the admin password in a Plone instance using the makerequest utility.'
  })
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: withData({
    language: 'javascript',
    code: CODE_JAVASCRIPT,
    caption_title: 'React Component with Redux',
    caption_description: 'This React component demonstrates the use of Redux hooks.\\nIt uses useSelector to access the user state from the Redux store.\\nThe component is written using modern React functional components and JSX syntax.\\nIdeal for modern React applications with state management.'
  })
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: withData({
    language: 'javascript',
    style: 'light',
    code: CODE_JAVASCRIPT,
    caption_title: 'React Functional Component',
    caption_description: 'Example of a modern React component using hooks and Redux.'
  })
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: withData({
    showLineNumbers: false,
    caption_title: 'Quick Example',
    caption_description: 'Simple code snippet without line numbers.'
  })
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: withData({
    language: 'javascript',
    code: CODE_JAVASCRIPT,
    styles: {
      align: 'center',
      size: 's'
    },
    caption_title: 'Small Code Block',
    caption_description: 'Max width of 400px. Perfect for small snippets.'
  })
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: withData({
    styles: {
      align: 'center',
      size: 'm'
    },
    caption_title: 'Medium Code Block',
    caption_description: 'Max width of 600px. Good for most code examples.'
  })
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: withData({
    styles: {
      align: 'center',
      size: 'l'
    },
    caption_title: 'Large Code Block',
    caption_description: 'The whole width of the column.'
  })
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: withData({
    code: CODE_LONG_LINES,
    wrapLongLines: false,
    styles: {
      align: 'center',
      size: 'l'
    },
    caption_title: 'Full Width Code Block',
    caption_description: 'When large size is combined with center alignment, the block uses 100% width for maximum space.'
  })
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: withData({
    language: 'javascript',
    code: CODE_JAVASCRIPT,
    styles: {
      align: 'left',
      size: 's'
    },
    caption_title: 'Left-Aligned Small Block',
    caption_description: 'Text flows around on the right. Great for inline examples.'
  })
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: withData({
    style: 'light',
    styles: {
      align: 'right',
      size: 'm'
    },
    caption_title: 'Right-Aligned Medium Block',
    caption_description: 'Text flows around on the left.'
  })
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: withData({
    styles: {
      align: 'center',
      size: 'l'
    },
    caption_title: 'Centered Large Block',
    caption_description: 'Uses full width (100%) when centered with large size.'
  })
}`,...z.parameters?.docs?.source}}},B=[`Default`,`DarkStyle`,`LightStyle`,`PythonCode`,`JavaScriptCode`,`WithLineNumbers`,`WithoutLineNumbers`,`LongLines`,`LongLinesNoWrap`,`WithCaption`,`WithLongCaption`,`LightStyleWithCaption`,`MinimalNoLineNumbers`,`SizeSmall`,`SizeMedium`,`SizeLarge`,`SizeLargeCentered`,`LeftAlignedSmall`,`RightAlignedMedium`,`CenteredLarge`]})))()}V();export{z as CenteredLarge,x as DarkStyle,b as Default,w as JavaScriptCode,L as LeftAlignedSmall,S as LightStyle,j as LightStyleWithCaption,D as LongLines,O as LongLinesNoWrap,M as MinimalNoLineNumbers,C as PythonCode,R as RightAlignedMedium,F as SizeLarge,I as SizeLargeCentered,P as SizeMedium,N as SizeSmall,k as WithCaption,T as WithLineNumbers,A as WithLongCaption,E as WithoutLineNumbers,B as __namedExportsOrder,v as default};