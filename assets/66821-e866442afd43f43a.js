performance.mark("js-parse-end:66821-e866442afd43f43a.js");
export const __rspack_esm_ids=[66821];export const __webpack_modules__={861012(e,t,o){var n=class extends Event{oldState;newState;constructor(e,{oldState:t="",newState:o="",...n}={}){super(e,n),this.oldState=String(t||""),this.newState=String(o||"")}},r=new WeakMap;function i(e,t,o){r.set(e,setTimeout(()=>{r.has(e)&&e.dispatchEvent(new n("toggle",{cancelable:!1,oldState:t,newState:o}))},0))}var l=globalThis.ShadowRoot||function(){},a=globalThis.HTMLDialogElement||function(){},u=new WeakMap,p=new WeakMap,c=new WeakMap;function s(e){return c.get(e)||"hidden"}var f=new WeakMap;function d(e,t){return!("auto"!==e.popover&&"manual"!==e.popover||!e.isConnected||t&&"showing"!==s(e)||!t&&"hidden"!==s(e)||e instanceof a&&e.hasAttribute("open"))&&document.fullscreenElement!==e}function m(e){return e?Array.from(p.get(e.ownerDocument)||[]).indexOf(e)+1:0}function v(e){let t=p.get(e);for(let e of t||[])if(e.isConnected)return e;else t.delete(e);return null}function h(e){return"function"==typeof e.getRootNode?e.getRootNode():e.parentNode?h(e.parentNode):e}function b(e){for(;e;){if(e instanceof HTMLElement&&"auto"===e.popover&&"showing"===c.get(e))return e;if((e=e instanceof Element&&e.assignedSlot||e.parentElement||h(e))instanceof l&&(e=e.host),e instanceof Document)return}}var g=new WeakMap;function y(e){if(!d(e,!1))return;let t=e.ownerDocument;if(!e.dispatchEvent(new n("beforetoggle",{cancelable:!0,oldState:"closed",newState:"open"}))||!d(e,!1))return;let o=!1;if("auto"===e.popover){let o=e.getAttribute("popover");if(S(function(e){let t=new Map,o=0;for(let n of p.get(e.ownerDocument)||[])t.set(n,o),o+=1;t.set(e,o),o+=1;let n=null;return!function(e){let o=b(e);if(null===o)return;let r=t.get(o);(null===n||t.get(n)<r)&&(n=o)}(e.parentElement||h(e)),n}(e)||t,!1,!0),o!==e.getAttribute("popover")||!d(e,!1))return}v(t)||(o=!0),g.delete(e);let r=t.activeElement;e.classList.add(":popover-open"),c.set(e,"showing"),u.has(t)||u.set(t,new Set),u.get(t).add(e),(function(e){if(e.shadowRoot&&!0!==e.shadowRoot.delegatesFocus)return null;let t=e;t.shadowRoot&&(t=t.shadowRoot);let o=t.querySelector("[autofocus]");if(o)return o;for(let e of t.querySelectorAll("slot"))for(let t of e.assignedElements({flatten:!0}))if(t.hasAttribute("autofocus"))return t;else if(o=t.querySelector("[autofocus]"))return o;let n=e.ownerDocument.createTreeWalker(t,NodeFilter.SHOW_ELEMENT),r=n.currentNode;for(;r;){var i;if(!((i=r).hidden||i instanceof l||(i instanceof HTMLButtonElement||i instanceof HTMLInputElement||i instanceof HTMLSelectElement||i instanceof HTMLTextAreaElement||i instanceof HTMLOptGroupElement||i instanceof HTMLOptionElement||i instanceof HTMLFieldSetElement)&&i.disabled||i instanceof HTMLInputElement&&"hidden"===i.type||i instanceof HTMLAnchorElement&&""===i.href)&&"number"==typeof i.tabIndex&&-1!==i.tabIndex)return r;r=n.nextNode()}})(e)?.focus(),"auto"===e.popover&&(p.has(t)||p.set(t,new Set),p.get(t).add(e),L(f.get(e),!0)),o&&r&&"auto"===e.popover&&g.set(e,r),i(e,"closed","open")}function w(e,t=!1,o=!1){if(!d(e,!0))return;let r=e.ownerDocument;if("auto"===e.popover&&(S(e,t,o),!d(e,!0))||(L(f.get(e),!1),f.delete(e),o&&(e.dispatchEvent(new n("beforetoggle",{oldState:"open",newState:"closed"})),!d(e,!0))))return;u.get(r)?.delete(e),p.get(r)?.delete(e),e.classList.remove(":popover-open"),c.set(e,"hidden"),o&&i(e,"open","closed");let l=g.get(e);l&&(g.delete(e),t&&l.focus())}function E(e,t=!1,o=!1){let n=v(e);for(;n;)w(n,t,o),n=v(e)}function S(e,t,o){let n=e.ownerDocument||e;if(e instanceof Document)return E(n,t,o);let r=null,i=!1;for(let t of p.get(n)||[])if(t===e)i=!0;else if(i){r=t;break}if(!i)return E(n,t,o);for(;r&&"showing"===s(r)&&p.get(n)?.size;)w(r,t,o)}var T=new WeakMap;function O(e){let t,o;if(!e.isTrusted)return;let n=e.composedPath()[0];if(!n)return;let r=n.ownerDocument;if(!v(r))return;let i=(t=b(n),o=function(e){for(;e;){let t=e.popoverTargetElement;if(t instanceof HTMLElement)return t;if((e=e.parentElement||h(e))instanceof l&&(e=e.host),e instanceof Document)return}}(n),m(t)>m(o)?t:o);if(i&&"pointerdown"===e.type)T.set(r,i);else if("pointerup"===e.type){let e=T.get(r)===i;T.delete(r),e&&S(i||r,!1,!0)}}var M=new WeakMap;function L(e,t=!1){if(!e)return;M.has(e)||M.set(e,e.getAttribute("aria-expanded"));let o=e.popoverTargetElement;if(o instanceof HTMLElement&&"auto"===o.popover)e.setAttribute("aria-expanded",String(t));else{let t=M.get(e);t?e.setAttribute("aria-expanded",t):e.removeAttribute("aria-expanded")}}var A=globalThis.ShadowRoot||function(){};function P(e,t,o){let n=e[t];Object.defineProperty(e,t,{value(e){return n.call(this,o(e))}})}var j=/(^|[^\\]):popover-open\b/g,k=null;function D(e){let t,o=(t="function"==typeof globalThis.CSSLayerBlockRule,`
${t?"@layer popover-polyfill {":""}
  :where([popover]) {
    position: fixed;
    z-index: 2147483647;
    inset: 0;
    padding: 0.25em;
    width: fit-content;
    height: fit-content;
    border-width: initial;
    border-color: initial;
    border-image: initial;
    border-style: solid;
    background-color: canvas;
    color: canvastext;
    overflow: auto;
    margin: auto;
  }

  :where([popover]:not(.\\:popover-open)) {
    display: none;
  }

  :where(dialog[popover].\\:popover-open) {
    display: block;
  }

  :where(dialog[popover][open]) {
    display: revert;
  }

  :where([anchor].\\:popover-open) {
    inset: auto;
  }

  :where([anchor]:popover-open) {
    inset: auto;
  }

  @supports not (background-color: canvas) {
    :where([popover]) {
      background-color: white;
      color: black;
    }
  }

  @supports (width: -moz-fit-content) {
    :where([popover]) {
      width: -moz-fit-content;
      height: -moz-fit-content;
    }
  }

  @supports not (inset: 0) {
    :where([popover]) {
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
    }
  }
${t?"}":""}
`);if(null===k)try{(k=new CSSStyleSheet).replaceSync(o)}catch{k=!1}if(!1===k){let t=document.createElement("style");t.textContent=o,e instanceof Document?e.head.prepend(t):e.prepend(t)}else e.adoptedStyleSheets=[k,...e.adoptedStyleSheets]}o.d(t,{},{Bb:function(){var e;if("u"<typeof window)return;function t(e){return e?.includes(":popover-open")&&(e=e.replace(j,"$1.\\:popover-open")),e}window.ToggleEvent=window.ToggleEvent||n,P(Document.prototype,"querySelector",t),P(Document.prototype,"querySelectorAll",t),P(Element.prototype,"querySelector",t),P(Element.prototype,"querySelectorAll",t),P(Element.prototype,"matches",t),P(Element.prototype,"closest",t),P(DocumentFragment.prototype,"querySelectorAll",t),Object.defineProperties(HTMLElement.prototype,{popover:{enumerable:!0,configurable:!0,get(){if(!this.hasAttribute("popover"))return null;let e=(this.getAttribute("popover")||"").toLowerCase();return""===e||"auto"==e?"auto":"manual"},set(e){null===e?this.removeAttribute("popover"):this.setAttribute("popover",e)}},showPopover:{enumerable:!0,configurable:!0,value(){y(this)}},hidePopover:{enumerable:!0,configurable:!0,value(){w(this,!0,!0)}},togglePopover:{enumerable:!0,configurable:!0,value(e){"showing"===c.get(this)&&void 0===e||!1===e?w(this,!0,!0):(void 0===e||!0===e)&&y(this)}}});let o=Element.prototype.attachShadow;o&&Object.defineProperties(Element.prototype,{attachShadow:{enumerable:!0,configurable:!0,writable:!0,value(e){let t=o.call(this,e);return D(t),t}}});let r=HTMLElement.prototype.attachInternals;r&&Object.defineProperties(HTMLElement.prototype,{attachInternals:{enumerable:!0,configurable:!0,writable:!0,value(){let e=r.call(this);return e.shadowRoot&&D(e.shadowRoot),e}}});let i=new WeakMap;function l(e){Object.defineProperties(e.prototype,{popoverTargetElement:{enumerable:!0,configurable:!0,set(e){if(null===e)this.removeAttribute("popovertarget"),i.delete(this);else if(e instanceof Element)this.setAttribute("popovertarget",""),i.set(this,e);else throw TypeError("popoverTargetElement must be an element or null")},get(){if("button"!==this.localName&&"input"!==this.localName||"input"===this.localName&&"reset"!==this.type&&"image"!==this.type&&"button"!==this.type||this.disabled||this.form&&"submit"===this.type)return null;let e=i.get(this);if(e&&e.isConnected)return e;if(e&&!e.isConnected)return i.delete(this),null;let t=h(this),o=this.getAttribute("popovertarget");return(t instanceof Document||t instanceof A)&&o&&t.getElementById(o)||null}},popoverTargetAction:{enumerable:!0,configurable:!0,get(){let e=(this.getAttribute("popovertargetaction")||"").toLowerCase();return"show"===e||"hide"===e?e:"toggle"},set(e){this.setAttribute("popovertargetaction",e)}}})}l(HTMLButtonElement),l(HTMLInputElement);(e=document).addEventListener("click",e=>{let t=e.composedPath(),o=t[0];if(!(o instanceof Element)||o?.shadowRoot)return;let n=h(o);if(!(n instanceof A||n instanceof Document))return;let r=t.find(e=>e.matches?.("[popovertargetaction],[popovertarget]"));if(r){!function(e){let t=e.popoverTargetElement;if(!(t instanceof HTMLElement))return;let o=s(t);"show"===e.popoverTargetAction&&"showing"===o||("hide"!==e.popoverTargetAction||"hidden"!==o)&&("showing"===o?w(t,!0,!0):d(t,!1)&&(f.set(t,e),y(t)))}(r),e.preventDefault();return}}),e.addEventListener("keydown",e=>{let t=e.key,o=e.target;!e.defaultPrevented&&o&&("Escape"===t||"Esc"===t)&&S(o.ownerDocument,!0,!0)}),e.addEventListener("pointerdown",O),e.addEventListener("pointerup",O),D(document)},RJ:function(){return!!(document.body?.showPopover&&!/native code/i.test(document.body.showPopover.toString()))},TT:function(){return"u">typeof HTMLElement&&"object"==typeof HTMLElement.prototype&&"popover"in HTMLElement.prototype}})},686519(e,t,o){var n=o(351649);function r(e){return(r="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e})(e)}var i=["aria-hidden","aria-label","aria-labelledby","tabIndex","className","fill","size","verticalAlign","id","title","style"];function l(){return(l=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var o=arguments[t];for(var n in o)({}).hasOwnProperty.call(o,n)&&(e[n]=o[n])}return e}).apply(null,arguments)}function a(e,t){var o=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);t&&(n=n.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),o.push.apply(o,n)}return o}var u={small:16,medium:32,large:64};o.d(t,{},{t:function(e,t,o,p,c){var s,f,d=e["aria-hidden"],m=e["aria-label"],v=e["aria-labelledby"],h=e.tabIndex,b=e.className,g=e.fill,y=e.size,w=void 0===y?16:y,E=e.verticalAlign,S=e.id,T=e.title,O=e.style,M=function(e,t){if(null==e)return{};var o,n,r=function(e,t){if(null==e)return{};var o={};for(var n in e)if(({}).hasOwnProperty.call(e,n)){if(-1!==t.indexOf(n))continue;o[n]=e[n]}return o}(e,t);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(e);for(n=0;n<i.length;n++)o=i[n],-1===t.indexOf(o)&&({}).propertyIsEnumerable.call(e,o)&&(r[o]=e[o])}return r}(e,i),L=u[w]||w,A=(s=c,f=L,s.map(function(e){return parseInt(e,10)}).reduce(function(e,t){return t<=f?t:e},s[0])),P=p[A].width,j=P/A*L,k=p[A].path,D=m||v,H=void 0===d?D?void 0:"true":d;return n.default.createElement("svg",l({ref:t,"data-component":"Octicon"},M,{"aria-hidden":H,tabIndex:h,focusable:h>=0?"true":"false","aria-label":m,"aria-labelledby":v,className:"".concat(o," ").concat(void 0===b?"":b).trim(),role:D&&"true"!==H?"img":void 0,viewBox:"0 0 ".concat(P," ").concat(A),width:j,height:L,fill:void 0===g?"currentColor":g,id:S,display:"inline-block",overflow:"visible",style:function(e){for(var t=1;t<arguments.length;t++){var o=null!=arguments[t]?arguments[t]:{};t%2?a(Object(o),!0).forEach(function(t){var n,i,l;n=e,i=t,l=o[t],(i=function(e){var t=function(e,t){if("object"!=r(e)||!e)return e;var o=e[Symbol.toPrimitive];if(void 0!==o){var n=o.call(e,t||"default");if("object"!=r(n))return n;throw TypeError("@@toPrimitive must return a primitive value.")}return("string"===t?String:Number)(e)}(e,"string");return"symbol"==r(t)?t:t+""}(i))in n?Object.defineProperty(n,i,{value:l,enumerable:!0,configurable:!0,writable:!0}):n[i]=l}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(o)):a(Object(o)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(o,t))})}return e}({verticalAlign:void 0===E?"text-bottom":E},O)}),T?n.default.createElement("title",null,T):null,k)}})}};
//# sourceMappingURL=66821-e866442afd43f43a-b6276d44165a44b3.js.map