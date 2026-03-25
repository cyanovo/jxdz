import{g as Z,E as I,f as tt,s as et,r as v,h as O,i as d,a as N,j as u,V as _,C as nt,H as at,T as rt,k,L as ot,l as V,m as M,n as S,o as it,p as ut,q as st,v as lt,w as ct,x as pt,R as W,y as w,z as c,A as E}from"./vendors.6aad15b5.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))n(a);new MutationObserver(a=>{for(const r of a)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(a){const r={};return a.integrity&&(r.integrity=a.integrity),a.referrerPolicy&&(r.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?r.credentials="include":a.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(a){if(a.ep)return;a.ep=!0;const r=e(a);fetch(a.href,r)}})();var dt=`
/* H5 端隐藏 TabBar 空图标（只隐藏没有 src 的图标） */
.weui-tabbar__icon:not([src]),
.weui-tabbar__icon[src=''] {
  display: none !important;
}

.weui-tabbar__item:has(.weui-tabbar__icon:not([src])) .weui-tabbar__label,
.weui-tabbar__item:has(.weui-tabbar__icon[src='']) .weui-tabbar__label {
  margin-top: 0 !important;
}

/* Vite 错误覆盖层无法选择文本的问题 */
vite-error-overlay {
  /* stylelint-disable-next-line property-no-vendor-prefix */
  -webkit-user-select: text !important;
}

vite-error-overlay::part(window) {
  max-width: 90vw;
  padding: 10px;
}

.taro_page {
  overflow: auto;
}

::-webkit-scrollbar {
  width: 4px;
  height: 4px;
}

::-webkit-scrollbar-track {
  background: transparent;
}

::-webkit-scrollbar-thumb {
  background: rgba(0, 0, 0, 0.2);
  border-radius: 2px;
}

::-webkit-scrollbar-thumb:hover {
  background: rgba(0, 0, 0, 0.3);
}

/* H5 导航栏页面自动添加顶部间距 */
body.h5-navbar-visible .taro_page {
  padding-top: 44px;
}

body.h5-navbar-visible .toaster[data-position^="top"] {
  top: 44px !important;
}

/* Sheet 组件在 H5 导航栏下的位置修正 */
body.h5-navbar-visible .sheet-content:not([data-side="bottom"]) {
    top: 44px !important;
}

/*
 * H5 端 rem 适配：与小程序 rpx 缩放一致
 * 375px 屏幕：1rem = 16px，小程序 32rpx = 16px
 */
html {
    font-size: 4vw !important;
}

/* H5 端组件默认样式修复 */
taro-view-core {
    display: block;
}

taro-text-core {
    display: inline;
}

taro-input-core {
    display: block;
    width: 100%;
}

taro-input-core input {
    width: 100%;
    background: transparent;
    border: none;
    outline: none;
}

taro-input-core.taro-otp-hidden-input input {
    color: transparent;
    caret-color: transparent;
    -webkit-text-fill-color: transparent;
}

/* 全局按钮样式重置 */
taro-button-core,
button {
    margin: 0 !important;
    padding: 0 !important;
    line-height: inherit;
    display: flex;
    align-items: center;
    justify-content: center;
}

taro-button-core::after,
button::after {
    border: none;
}

taro-textarea-core > textarea,
.taro-textarea,
textarea.taro-textarea {
    resize: none !important;
}
`,gt=`
/* PC 宽屏适配 - 基础布局 */
@media (min-width: 769px) {
  html {
    font-size: 15px !important;
  }

  body {
    background-color: #f3f4f6 !important;
    display: flex !important;
    justify-content: center !important;
    align-items: center !important;
    min-height: 100vh !important;
  }
}
`,bt=`
/* PC 宽屏适配 - 手机框样式（有 TabBar 页面） */
@media (min-width: 769px) {
  .taro-tabbar__container {
    width: 375px !important;
    max-width: 375px !important;
    height: calc(100vh - 40px) !important;
    max-height: 900px !important;
    background-color: #fff !important;
    transform: translateX(0) !important;
    box-shadow: 0 0 20px rgba(0, 0, 0, 0.1) !important;
    border-radius: 20px !important;
    overflow: hidden !important;
    position: relative !important;
  }

  .taro-tabbar__panel {
    height: 100% !important;
    overflow: auto !important;
  }
}

/* PC 宽屏适配 - Toast 定位到手机框范围内 */
@media (min-width: 769px) {
  body .toaster {
    left: 50% !important;
    right: auto !important;
    width: 375px !important;
    max-width: 375px !important;
    transform: translateX(-50%) !important;
    box-sizing: border-box !important;
  }
}

/* PC 宽屏适配 - 手机框样式（无 TabBar 页面，通过 JS 添加 no-tabbar 类） */
@media (min-width: 769px) {
  body.no-tabbar #app {
    width: 375px !important;
    max-width: 375px !important;
    height: calc(100vh - 40px) !important;
    max-height: 900px !important;
    background-color: #fff !important;
    box-shadow: 0 0 20px rgba(0, 0, 0, 0.1) !important;
    border-radius: 20px !important;
    overflow: hidden !important;
    position: relative !important;
    transform: translateX(0) !important;
  }

  body.no-tabbar #app .taro_router {
    height: 100% !important;
    overflow: auto !important;
  }
}
`;function vt(){var i=document.createElement("style");i.innerHTML=dt+gt+bt,document.head.appendChild(i)}function ft(){var i=function(){var n=!!document.querySelector(".taro-tabbar__container");document.body.classList.toggle("no-tabbar",!n)};i();var t=new MutationObserver(i);t.observe(document.body,{childList:!0,subtree:!0})}function mt(){vt(),ft()}function ht(){var i=Z();if(i===I.WEAPP||i===I.TT)try{var t=tt(),e=t.miniProgram.envVersion;console.log("[Debug] envVersion:",e),e!=="release"&&et({enableDebug:!0})}catch(n){console.error("[Debug] 开启调试模式失败:",n)}}var xt={visible:!1,title:"",bgColor:"#ffffff",textStyle:"black",navStyle:"default",transparent:"none",leftIcon:"none"},Ft=function(){var t,e=k();return(e==null||(t=e.config)===null||t===void 0?void 0:t.window)||{}},yt=function(){var t,e,n=(t=k())===null||t===void 0||(t=t.config)===null||t===void 0?void 0:t.tabBar;return new Set((n==null||(e=n.list)===null||e===void 0?void 0:e.map(function(a){return a.pagePath}))||[])},R=function(){var t,e=k();return(e==null||(t=e.config)===null||t===void 0||(t=t.pages)===null||t===void 0?void 0:t[0])||"pages/index/index"},C=function(t){return t.replace(/^\//,"")},_t=function(t,e,n,a){if(!t)return"none";var r=C(t),o=C(a),P=r===o,A=e.has(r)||e.has("/".concat(r)),p=n>1;return A||P?"none":p?"back":"home"},wt=function(){var t=v.useState(xt),e=O(t,2),n=e[0],a=e[1],r=v.useState(0),o=O(r,2),P=o[0],A=o[1],p=v.useCallback(function(){var s=d.getCurrentPages();if(s.length===0){a(function(Q){return N(N({},Q),{},{visible:!1})});return}var l=s[s.length-1],j=(l==null?void 0:l.route)||"";if(j){var g=(l==null?void 0:l.config)||{},b=Ft(),F=yt(),Y=R(),y=C(j),H=C(Y),J=y===H,K=F.has(y)||F.has("/".concat(y)),L=F.size<=1&&s.length<=1&&(J||K);a({visible:!L,title:document.title||g.navigationBarTitleText||b.navigationBarTitleText||"",bgColor:g.navigationBarBackgroundColor||b.navigationBarBackgroundColor||"#ffffff",textStyle:g.navigationBarTextStyle||b.navigationBarTextStyle||"black",navStyle:g.navigationStyle||b.navigationStyle||"default",transparent:g.transparentTitle||b.transparentTitle||"none",leftIcon:L?"none":_t(y,F,s.length,H)})}},[]);d.useDidShow(function(){p()}),d.usePageScroll(function(s){var l=s.scrollTop;n.transparent==="auto"&&A(Math.min(l/100,1))}),v.useEffect(function(){var s=null,l=new MutationObserver(function(){s&&clearTimeout(s),s=setTimeout(function(){p()},50)});return l.observe(document.head,{subtree:!0,childList:!0,characterData:!0}),p(),function(){l.disconnect(),s&&clearTimeout(s)}},[p]);var T=n.visible&&n.navStyle!=="custom";if(v.useEffect(function(){T?document.body.classList.add("h5-navbar-visible"):document.body.classList.remove("h5-navbar-visible")},[T]),!T)return u.jsx(u.Fragment,{});var D=n.textStyle==="white"?"#fff":"#333",U=n.textStyle==="white"?"text-white":"text-gray-800",$=function(){return n.transparent==="always"?{backgroundColor:"transparent"}:n.transparent==="auto"?{backgroundColor:n.bgColor,opacity:P}:{backgroundColor:n.bgColor}},q=function(){return d.navigateBack()},X=function(){var l=R();d.reLaunch({url:"/".concat(l)})};return u.jsxs(u.Fragment,{children:[u.jsxs(_,{className:"fixed top-0 left-0 right-0 h-11 flex items-center justify-center z-1000",style:$(),children:[n.leftIcon==="back"&&u.jsx(_,{className:"absolute left-2 top-1/2 -translate-y-1/2 p-1 flex items-center justify-center",onClick:q,children:u.jsx(nt,{size:24,color:D})}),n.leftIcon==="home"&&u.jsx(_,{className:"absolute left-2 top-1/2 -translate-y-1/2 p-1 flex items-center justify-center",onClick:X,children:u.jsx(at,{size:22,color:D})}),u.jsx(rt,{className:"text-base font-medium max-w-3/5 truncate ".concat(U),children:n.title})]}),u.jsx(_,{className:"h-11 shrink-0"})]})},Et=function(t){var e=t.children;return u.jsxs(u.Fragment,{children:[u.jsx(wt,{}),e]})},Bt=function(t){var e=t.children;return d.useLaunch(function(){ht(),mt()}),u.jsx(Et,{children:e})},Ct=function(t){var e=t.children;return u.jsx(ot,{defaultColor:"#000",defaultSize:24,children:u.jsx(Bt,{children:e})})},m=V.__taroAppConfig={router:{mode:"hash"},pages:["pages/index/index","pages/customize/index","pages/orders/index","pages/profile/index"],window:{backgroundTextStyle:"light",navigationBarBackgroundColor:"#FAFAFA",navigationBarTitleText:"匠心定制",navigationBarTextStyle:"black"},tabBar:{color:"#757575",selectedColor:"#1F4E5F",backgroundColor:"#FAFAFA",borderStyle:"black",list:[{pagePath:"pages/index/index",text:"首页",iconPath:"./assets/tabbar/house.png",selectedIconPath:"./assets/tabbar/house-active.png"},{pagePath:"pages/customize/index",text:"定制",iconPath:"./assets/tabbar/palette.png",selectedIconPath:"./assets/tabbar/palette-active.png"},{pagePath:"pages/orders/index",text:"订单",iconPath:"./assets/tabbar/file-text.png",selectedIconPath:"./assets/tabbar/file-text-active.png"},{pagePath:"pages/profile/index",text:"我的",iconPath:"./assets/tabbar/user.png",selectedIconPath:"./assets/tabbar/user-active.png"}]}},h=[],x=[];h[0]="/static/images/house.png";x[0]="/static/images/house-active.png";h[1]="/static/images/palette.png";x[1]="/static/images/palette-active.png";h[2]="/static/images/file-text.png";x[2]="/static/images/file-text-active.png";h[3]="/static/images/user.png";x[3]="/static/images/user-active.png";var z=m.tabBar.list;for(var f=0;f<z.length;f++){var B=z[f];B.iconPath&&(B.iconPath=h[f]),B.selectedIconPath&&(B.selectedIconPath=x[f])}m.routes=[Object.assign({path:"pages/index/index",load:function(){var i=w(c().m(function e(n,a){var r;return c().w(function(o){for(;;)switch(o.n){case 0:return o.n=1,E(()=>import("./index.5396727d.js"),["./index.5396727d.js","./vendors.6aad15b5.js","..\\css\\vendors.8886af03.css","./common.3c7bb18f.js"],import.meta.url);case 1:return r=o.v,o.a(2,[r,n,a])}},e)}));function t(e,n){return i.apply(this,arguments)}return t}()},{navigationBarTitleText:"匠心定制",enablePullDownRefresh:!0}),Object.assign({path:"pages/customize/index",load:function(){var i=w(c().m(function e(n,a){var r;return c().w(function(o){for(;;)switch(o.n){case 0:return o.n=1,E(()=>import("./index.b42923ab.js"),["./index.b42923ab.js","./vendors.6aad15b5.js","..\\css\\vendors.8886af03.css","./common.3c7bb18f.js"],import.meta.url);case 1:return r=o.v,o.a(2,[r,n,a])}},e)}));function t(e,n){return i.apply(this,arguments)}return t}()},{navigationBarTitleText:"专属定制",navigationBarBackgroundColor:"#FAFAFA",navigationBarTextStyle:"black",backgroundColor:"#FAFAFA"}),Object.assign({path:"pages/orders/index",load:function(){var i=w(c().m(function e(n,a){var r;return c().w(function(o){for(;;)switch(o.n){case 0:return o.n=1,E(()=>import("./index.d3288f86.js"),["./index.d3288f86.js","./vendors.6aad15b5.js","..\\css\\vendors.8886af03.css","./common.3c7bb18f.js"],import.meta.url);case 1:return r=o.v,o.a(2,[r,n,a])}},e)}));function t(e,n){return i.apply(this,arguments)}return t}()},{navigationBarTitleText:"我的订单",navigationBarBackgroundColor:"#FAFAFA",navigationBarTextStyle:"black"}),Object.assign({path:"pages/profile/index",load:function(){var i=w(c().m(function e(n,a){var r;return c().w(function(o){for(;;)switch(o.n){case 0:return o.n=1,E(()=>import("./index.2d5acc4c.js"),["./index.2d5acc4c.js","./vendors.6aad15b5.js","..\\css\\vendors.8886af03.css","./common.3c7bb18f.js"],import.meta.url);case 1:return r=o.v,o.a(2,[r,n,a])}},e)}));function t(e,n){return i.apply(this,arguments)}return t}()},{navigationBarTitleText:"我的",navigationBarBackgroundColor:"#1F4E5F",navigationBarTextStyle:"white"})];Object.assign(M,{findDOMNode:S.findDOMNode,render:S.render,unstable_batchedUpdates:S.unstable_batchedUpdates});it();var Pt=ut(Ct,W,M,m),G=st({window:V});lt(m,G);ct(G,Pt,m,W);pt({designWidth:750,deviceRatio:{375:2,640:1.17,750:1,828:.905},baseFontSize:20,unitPrecision:void 0,targetUnit:void 0});
