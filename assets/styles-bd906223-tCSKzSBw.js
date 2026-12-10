import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ct as t,F as n,G as r,Ht as i,K as a,Lt as o,_n as s,ft as c,h as l,jt as u,nt as d,pn as f,rn as p,s as m,st as h,tn as g,yt as _}from"./mermaid.esm-Du6CaToS.js";import{g as v,t as y}from"./graph-03626afa-DHr3ixEo.js";import{n as b,t as x}from"./channel-649fb47b-B-y_mzAp.js";import{n as S,t as C}from"./index-b5c99bd1-DGPrwJ_s.js";function w(e){return typeof e==`string`?new m([document.querySelectorAll(e)],[document.documentElement]):new m([l(e)],p)}function T(e,t){return!!e.children(t).length}function E(e){return D(e.v)+`:`+D(e.w)+`:`+D(e.name)}function D(e){return e?String(e).replace(M,`\\:`):``}function O(e,t){t&&e.attr(`style`,t)}function k(e,t,n){t&&e.attr(`class`,t).attr(`class`,n+` `+e.attr(`class`))}function A(e,t){var n=t.graph();if(o(n)){var r=n.transition;if(u(r))return r(e)}return e}function j(e,t){var n=e.append(`foreignObject`).attr(`width`,`100000`),r=n.append(`xhtml:div`);r.attr(`xmlns`,`http://www.w3.org/1999/xhtml`);var i=t.label;switch(typeof i){case`function`:r.insert(i);break;case`object`:r.insert(function(){return i});break;default:r.html(i)}O(r,t.labelStyle),r.style(`display`,`inline-block`),r.style(`white-space`,`nowrap`);var a=r.node().getBoundingClientRect();return n.attr(`width`,a.width).attr(`height`,a.height),n}var M,N,P,F,I,L,R,z,B,V,H;function U(){return(U=e((()=>{v(),_(),C(),b(),M=/:/g,N={},P=function(e){let t=Object.keys(e);for(let n of t)N[n]=e[n]},F=function(e,t,r,a,o,s){let l=a.select(`[id="${r}"]`);Object.keys(e).forEach(function(r){let a=e[r],u=`default`;a.classes.length>0&&(u=a.classes.join(` `)),u+=` flowchart-label`;let f=c(a.styles),p=a.text===void 0?a.id:a.text,m;if(i.info(`vertex`,a,a.labelType),a.labelType===`markdown`)i.info(`vertex`,a,a.labelType);else if(d(h().flowchart.htmlLabels)){let e={label:p.replace(/fa[blrs]?:fa-[\w-]+/g,e=>`<i class='${e.replace(`:`,` `)}'></i>`)};m=j(l,e).node(),m.parentNode.removeChild(m)}else{let e=o.createElementNS(`http://www.w3.org/2000/svg`,`text`);e.setAttribute(`style`,f.labelStyle.replace(`color:`,`fill:`));let t=p.split(n.lineBreakRegex);for(let n of t){let t=o.createElementNS(`http://www.w3.org/2000/svg`,`tspan`);t.setAttributeNS(`http://www.w3.org/XML/1998/namespace`,`xml:space`,`preserve`),t.setAttribute(`dy`,`1em`),t.setAttribute(`x`,`1`),t.textContent=n,e.appendChild(t)}m=e}let g=0,_=``;switch(a.type){case`round`:g=5,_=`rect`;break;case`square`:_=`rect`;break;case`diamond`:_=`question`;break;case`hexagon`:_=`hexagon`;break;case`odd`:_=`rect_left_inv_arrow`;break;case`lean_right`:_=`lean_right`;break;case`lean_left`:_=`lean_left`;break;case`trapezoid`:_=`trapezoid`;break;case`inv_trapezoid`:_=`inv_trapezoid`;break;case`odd_right`:_=`rect_left_inv_arrow`;break;case`circle`:_=`circle`;break;case`ellipse`:_=`ellipse`;break;case`stadium`:_=`stadium`;break;case`subroutine`:_=`subroutine`;break;case`cylinder`:_=`cylinder`;break;case`group`:_=`rect`;break;case`doublecircle`:_=`doublecircle`;break;default:_=`rect`}t.setNode(a.id,{labelStyle:f.labelStyle,shape:_,labelText:p,labelType:a.labelType,rx:g,ry:g,class:u,style:f.style,id:a.id,link:a.link,linkTarget:a.linkTarget,tooltip:s.db.getTooltip(a.id)||``,domId:s.db.lookUpDomId(a.id),haveCallback:a.haveCallback,width:a.type===`group`?500:void 0,dir:a.dir,type:a.type,props:a.props,padding:h().flowchart.padding}),i.info(`setNode`,{labelStyle:f.labelStyle,labelType:a.labelType,shape:_,labelText:p,rx:g,ry:g,class:u,style:f.style,id:a.id,domId:s.db.lookUpDomId(a.id),width:a.type===`group`?500:void 0,type:a.type,dir:a.dir,props:a.props,padding:h().flowchart.padding})})},I=function(e,a,o){i.info(`abc78 edges = `,e);let s=0,l={},u,d;if(e.defaultStyle!==void 0){let t=c(e.defaultStyle);u=t.style,d=t.labelStyle}e.forEach(function(o){s++;let f=`L-`+o.start+`-`+o.end;l[f]===void 0?(l[f]=0,i.info(`abc78 new entry`,f,l[f])):(l[f]++,i.info(`abc78 new entry`,f,l[f]));let p=f+`-`+l[f];i.info(`abc78 new link id to be used is`,f,p,l[f]);let m=`LS-`+o.start,h=`LE-`+o.end,g={style:``,labelStyle:``};switch(g.minlen=o.length||1,g.arrowhead=o.type===`arrow_open`?`none`:`normal`,g.arrowTypeStart=`arrow_open`,g.arrowTypeEnd=`arrow_open`,o.type){case`double_arrow_cross`:g.arrowTypeStart=`arrow_cross`;case`arrow_cross`:g.arrowTypeEnd=`arrow_cross`;break;case`double_arrow_point`:g.arrowTypeStart=`arrow_point`;case`arrow_point`:g.arrowTypeEnd=`arrow_point`;break;case`double_arrow_circle`:g.arrowTypeStart=`arrow_circle`;case`arrow_circle`:g.arrowTypeEnd=`arrow_circle`}let _=``,v=``;switch(o.stroke){case`normal`:_=`fill:none;`,u!==void 0&&(_=u),d!==void 0&&(v=d),g.thickness=`normal`,g.pattern=`solid`;break;case`dotted`:g.thickness=`normal`,g.pattern=`dotted`,g.style=`fill:none;stroke-width:2px;stroke-dasharray:3;`;break;case`thick`:g.thickness=`thick`,g.pattern=`solid`,g.style=`stroke-width: 3.5px;fill:none;`;break;case`invisible`:g.thickness=`invisible`,g.pattern=`solid`,g.style=`stroke-width: 0;fill:none;`}if(o.style!==void 0){let e=c(o.style);_=e.style,v=e.labelStyle}g.style=g.style+=_,g.labelStyle=g.labelStyle+=v,g.curve=o.interpolate===void 0?e.defaultInterpolate===void 0?t(N.curve,r):t(e.defaultInterpolate,r):t(o.interpolate,r),o.text===void 0?o.style!==void 0&&(g.arrowheadStyle=`fill: #333`):(g.arrowheadStyle=`fill: #333`,g.labelpos=`c`),g.labelType=o.labelType,g.label=o.text.replace(n.lineBreakRegex,`
`),o.style===void 0&&(g.style=g.style||`stroke: #333; stroke-width: 1.5px;fill:none;`),g.labelStyle=g.labelStyle.replace(`color:`,`fill:`),g.id=p,g.classes=`flowchart-link `+m+` `+h,a.setEdge(o.start,o.end,g,s)})},L=function(e,t){return t.db.getClasses()},R=async function(e,t,n,r){i.info(`Drawing flowchart`);let o=r.db.getDirection();o===void 0&&(o=`TD`);let{securityLevel:c,flowchart:l}=h(),u=l.nodeSpacing||50,d=l.rankSpacing||50,p;c===`sandbox`&&(p=a(`#i`+t));let m=a(c===`sandbox`?p.nodes()[0].contentDocument.body:`body`),g=c===`sandbox`?p.nodes()[0].contentDocument:document,_=new y({multigraph:!0,compound:!0}).setGraph({rankdir:o,nodesep:u,ranksep:d,marginx:0,marginy:0}).setDefaultEdgeLabel(function(){return{}}),v,b=r.db.getSubGraphs();i.info(`Subgraphs - `,b);for(let e=b.length-1;e>=0;e--)v=b[e],i.info(`Subgraph - `,v),r.db.addVertex(v.id,{text:v.title,type:v.labelType},`group`,void 0,v.classes,v.dir);let x=r.db.getVertices(),C=r.db.getEdges();i.info(`Edges`,C);let T=0;for(T=b.length-1;T>=0;T--){v=b[T],w(`cluster`).append(`text`);for(let e=0;e<v.nodes.length;e++)i.info(`Setting up subgraphs`,v.nodes[e],v.id),_.setParent(v.nodes[e],v.id)}F(x,_,t,m,g,r),I(C,_);let E=m.select(`[id="${t}"]`),D=m.select(`#`+t+` g`);if(await S(D,_,[`point`,`circle`,`cross`],`flowchart`,t),s.insertTitle(E,`flowchartTitleText`,l.titleTopMargin,r.db.getDiagramTitle()),f(_,E,l.diagramPadding,l.useMaxWidth),r.db.indexNodes(`subGraph`+T),!l.htmlLabels){let e=g.querySelectorAll(`[id="`+t+`"] .edgeLabel .label`);for(let t of e){let e=t.getBBox(),n=g.createElementNS(`http://www.w3.org/2000/svg`,`rect`);n.setAttribute(`rx`,0),n.setAttribute(`ry`,0),n.setAttribute(`width`,e.width),n.setAttribute(`height`,e.height),t.insertBefore(n,t.firstChild)}}Object.keys(x).forEach(function(e){let n=x[e];if(n.link){let r=a(`#`+t+` [id="`+e+`"]`);if(r){let e=g.createElementNS(`http://www.w3.org/2000/svg`,`a`);e.setAttributeNS(`http://www.w3.org/2000/svg`,`class`,n.classes.join(` `)),e.setAttributeNS(`http://www.w3.org/2000/svg`,`href`,n.link),e.setAttributeNS(`http://www.w3.org/2000/svg`,`rel`,`noopener`),c===`sandbox`?e.setAttributeNS(`http://www.w3.org/2000/svg`,`target`,`_top`):n.linkTarget&&e.setAttributeNS(`http://www.w3.org/2000/svg`,`target`,n.linkTarget);let t=r.insert(function(){return e},`:first-child`),i=r.select(`.label-container`);i&&t.append(function(){return i.node()});let a=r.select(`.label`);a&&t.append(function(){return a.node()})}}})},z={setConf:P,addVertices:F,addEdges:I,getClasses:L,draw:R},B=(e,t)=>{let n=x,r=n(e,`r`),i=n(e,`g`),a=n(e,`b`);return g(r,i,a,t)},V=e=>`.label {
    font-family: ${e.fontFamily};
    color: ${e.nodeTextColor||e.textColor};
  }
  .cluster-label text {
    fill: ${e.titleColor};
  }
  .cluster-label span,p {
    color: ${e.titleColor};
  }

  .label text,span,p {
    fill: ${e.nodeTextColor||e.textColor};
    color: ${e.nodeTextColor||e.textColor};
  }

  .node rect,
  .node circle,
  .node ellipse,
  .node polygon,
  .node path {
    fill: ${e.mainBkg};
    stroke: ${e.nodeBorder};
    stroke-width: 1px;
  }
  .flowchart-label text {
    text-anchor: middle;
  }
  // .flowchart-label .text-outer-tspan {
  //   text-anchor: middle;
  // }
  // .flowchart-label .text-inner-tspan {
  //   text-anchor: start;
  // }

  .node .label {
    text-align: center;
  }
  .node.clickable {
    cursor: pointer;
  }

  .arrowheadPath {
    fill: ${e.arrowheadColor};
  }

  .edgePath .path {
    stroke: ${e.lineColor};
    stroke-width: 2.0px;
  }

  .flowchart-link {
    stroke: ${e.lineColor};
    fill: none;
  }

  .edgeLabel {
    background-color: ${e.edgeLabelBackground};
    rect {
      opacity: 0.5;
      background-color: ${e.edgeLabelBackground};
      fill: ${e.edgeLabelBackground};
    }
    text-align: center;
  }

  /* For html labels only */
  .labelBkg {
    background-color: ${B(e.edgeLabelBackground,.5)};
    // background-color: 
  }

  .cluster rect {
    fill: ${e.clusterBkg};
    stroke: ${e.clusterBorder};
    stroke-width: 1px;
  }

  .cluster text {
    fill: ${e.titleColor};
  }

  .cluster span,p {
    color: ${e.titleColor};
  }
  /* .cluster div {
    color: ${e.titleColor};
  } */

  div.mermaidTooltip {
    position: absolute;
    text-align: center;
    max-width: 200px;
    padding: 2px;
    font-family: ${e.fontFamily};
    font-size: 12px;
    background: ${e.tertiaryColor};
    border: 1px solid ${e.border2};
    border-radius: 2px;
    pointer-events: none;
    z-index: 100;
  }

  .flowchartTitleText {
    text-anchor: middle;
    font-size: 18px;
    fill: ${e.textColor};
  }
`,H=V})))()}export{E as a,U as c,A as i,T as l,k as n,z as o,O as r,H as s,j as t,w as u};