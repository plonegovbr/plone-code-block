import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{c as n,ft as r,l as i,n as a,s as o}from"./iframe-Ba0rQTB0.js";import{n as s,t as c}from"./Editor-CJmbl93z.js";import"./styles-DsFyBIzC.js";import{r as l,t as u}from"./test-D_gou99D.js";var d,f,p,m,h,g,_,v,y,b,x,S;function C(){return(C=t((()=>{d=e(r(),1),l(),n(),s(),f=a(),p=({value:e,codeStyle:t,...n})=>{let[r,a]=d.useState(e);return(0,f.jsx)(`div`,{className:`code-block-wrapper edit ${t}`,children:(0,f.jsx)(c,{...n,value:r,onValueChange:a,highlight:e=>o(e,i.python),preClassName:`code-block-wrapper ${t} language-python`})})},m=`from plone import api


def get_user(username):
    return api.user.get(username=username)
`,h={title:`Components/Editor`,component:p,tags:[`autodocs`],parameters:{controls:{expanded:!0},docs:{description:{component:`
Text area that keeps highlighted code behind what is typed, used by the Code and Mermaid blocks.

- **Tab** and **Shift+Tab** indent and unindent the selected lines
- **Enter** keeps the indentation of the line
- **Backspace** removes a whole indent
- Typing a bracket or a quote wraps the selection
- **Ctrl+Z** undoes and **Ctrl+Shift+Z** redoes (**⌘** on a Mac)
- **Ctrl+M** stops capturing Tab, so the keyboard can leave the editor
- **Escape** leaves the editor
        `}}},argTypes:{codeStyle:{name:`Style`,control:`select`,options:[`dark`,`light`]},tabSize:{name:`Tab size`,control:`number`},insertSpaces:{name:`Insert spaces`,control:`boolean`},ignoreTabKey:{name:`Ignore Tab key`,control:`boolean`},padding:{name:`Padding`,control:`number`},readOnly:{name:`Read only`,control:`boolean`},placeholder:{name:`Placeholder`,control:`text`}},args:{value:m,codeStyle:`dark`,tabSize:2,insertSpaces:!0,ignoreTabKey:!1,padding:10,readOnly:!1,placeholder:``,textareaAriaLabel:`Code`}},g={name:`Dark`,play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`textbox`,{name:`Code`});await t.type(n,`    x = 1{Enter}y`),await u(n).toHaveValue(`${m}    x = 1\n    y`)}},_={name:`Light`,args:{codeStyle:`light`}},v={name:`Four spaces on Tab`,args:{tabSize:4}},y={name:`Tab moves the focus`,args:{ignoreTabKey:!0}},b={name:`Read only`,args:{readOnly:!0}},x={name:`Empty, with a placeholder`,args:{value:``,placeholder:`Type your code here`}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Dark',
  play: async ({
    canvas,
    userEvent
  }) => {
    const textarea = canvas.getByRole('textbox', {
      name: 'Code'
    });
    await userEvent.type(textarea, '    x = 1{Enter}y');
    // Enter keeps the indentation of the line.
    await expect(textarea).toHaveValue(\`\${CODE}    x = 1\\n    y\`);
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: 'Light',
  args: {
    codeStyle: 'light'
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Four spaces on Tab',
  args: {
    tabSize: 4
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Tab moves the focus',
  args: {
    ignoreTabKey: true
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'Read only',
  args: {
    readOnly: true
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Empty, with a placeholder',
  args: {
    value: '',
    placeholder: 'Type your code here'
  }
}`,...x.parameters?.docs?.source}}},S=[`Default`,`Light`,`WideTabs`,`IgnoreTab`,`ReadOnly`,`Empty`]})))()}C();export{g as Default,x as Empty,y as IgnoreTab,_ as Light,b as ReadOnly,v as WideTabs,S as __namedExportsOrder,h as default};