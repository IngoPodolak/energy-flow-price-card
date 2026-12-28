// lit (BSD-3-Clause, Google LLC) — bundled
const { LitElement, html, css, svg, nothing } = (() => {
/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t$2=globalThis,e$2=t$2.ShadowRoot&&(void 0===t$2.ShadyCSS||t$2.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,s$2=Symbol(),o$3=new WeakMap;let n$2 = class n{constructor(t,e,o){if(this._$cssResult$=true,o!==s$2)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e;}get styleSheet(){let t=this.o;const s=this.t;if(e$2&&void 0===t){const e=void 0!==s&&1===s.length;e&&(t=o$3.get(s)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),e&&o$3.set(s,t));}return t}toString(){return this.cssText}};const r$2=t=>new n$2("string"==typeof t?t:t+"",void 0,s$2),i$3=(t,...e)=>{const o=1===t.length?t[0]:e.reduce((e,s,o)=>e+(t=>{if(true===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+t[o+1],t[0]);return new n$2(o,t,s$2)},S$1=(s,o)=>{if(e$2)s.adoptedStyleSheets=o.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const e of o){const o=document.createElement("style"),n=t$2.litNonce;void 0!==n&&o.setAttribute("nonce",n),o.textContent=e.cssText,s.appendChild(o);}},c$2=e$2?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const s of t.cssRules)e+=s.cssText;return r$2(e)})(t):t;

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{is:i$2,defineProperty:e$1,getOwnPropertyDescriptor:h$1,getOwnPropertyNames:r$1,getOwnPropertySymbols:o$2,getPrototypeOf:n$1}=Object,a$1=globalThis,c$1=a$1.trustedTypes,l$1=c$1?c$1.emptyScript:"",p$1=a$1.reactiveElementPolyfillSupport,d$1=(t,s)=>t,u$1={toAttribute(t,s){switch(s){case Boolean:t=t?l$1:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t);}return t},fromAttribute(t,s){let i=t;switch(s){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t);}catch(t){i=null;}}return i}},f$1=(t,s)=>!i$2(t,s),b$1={attribute:true,type:String,converter:u$1,reflect:false,useDefault:false,hasChanged:f$1};Symbol.metadata??=Symbol("metadata"),a$1.litPropertyMetadata??=new WeakMap;let y$1 = class y extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t);}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,s=b$1){if(s.state&&(s.attribute=false),this._$Ei(),this.prototype.hasOwnProperty(t)&&((s=Object.create(s)).wrapped=true),this.elementProperties.set(t,s),!s.noAccessor){const i=Symbol(),h=this.getPropertyDescriptor(t,i,s);void 0!==h&&e$1(this.prototype,t,h);}}static getPropertyDescriptor(t,s,i){const{get:e,set:r}=h$1(this.prototype,t)??{get(){return this[s]},set(t){this[s]=t;}};return {get:e,set(s){const h=e?.call(this);r?.call(this,s),this.requestUpdate(t,h,i);},configurable:true,enumerable:true}}static getPropertyOptions(t){return this.elementProperties.get(t)??b$1}static _$Ei(){if(this.hasOwnProperty(d$1("elementProperties")))return;const t=n$1(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties);}static finalize(){if(this.hasOwnProperty(d$1("finalized")))return;if(this.finalized=true,this._$Ei(),this.hasOwnProperty(d$1("properties"))){const t=this.properties,s=[...r$1(t),...o$2(t)];for(const i of s)this.createProperty(i,t[i]);}const t=this[Symbol.metadata];if(null!==t){const s=litPropertyMetadata.get(t);if(void 0!==s)for(const[t,i]of s)this.elementProperties.set(t,i);}this._$Eh=new Map;for(const[t,s]of this.elementProperties){const i=this._$Eu(t,s);void 0!==i&&this._$Eh.set(i,t);}this.elementStyles=this.finalizeStyles(this.styles);}static finalizeStyles(s){const i=[];if(Array.isArray(s)){const e=new Set(s.flat(1/0).reverse());for(const s of e)i.unshift(c$2(s));}else void 0!==s&&i.push(c$2(s));return i}static _$Eu(t,s){const i=s.attribute;return  false===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=false,this.hasUpdated=false,this._$Em=null,this._$Ev();}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this));}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.();}removeController(t){this._$EO?.delete(t);}_$E_(){const t=new Map,s=this.constructor.elementProperties;for(const i of s.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t);}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return S$1(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(true),this._$EO?.forEach(t=>t.hostConnected?.());}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.());}attributeChangedCallback(t,s,i){this._$AK(t,i);}_$ET(t,s){const i=this.constructor.elementProperties.get(t),e=this.constructor._$Eu(t,i);if(void 0!==e&&true===i.reflect){const h=(void 0!==i.converter?.toAttribute?i.converter:u$1).toAttribute(s,i.type);this._$Em=t,null==h?this.removeAttribute(e):this.setAttribute(e,h),this._$Em=null;}}_$AK(t,s){const i=this.constructor,e=i._$Eh.get(t);if(void 0!==e&&this._$Em!==e){const t=i.getPropertyOptions(e),h="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:u$1;this._$Em=e;const r=h.fromAttribute(s,t.type);this[e]=r??this._$Ej?.get(e)??r,this._$Em=null;}}requestUpdate(t,s,i,e=false,h){if(void 0!==t){const r=this.constructor;if(false===e&&(h=this[t]),i??=r.getPropertyOptions(t),!((i.hasChanged??f$1)(h,s)||i.useDefault&&i.reflect&&h===this._$Ej?.get(t)&&!this.hasAttribute(r._$Eu(t,i))))return;this.C(t,s,i);} false===this.isUpdatePending&&(this._$ES=this._$EP());}C(t,s,{useDefault:i,reflect:e,wrapped:h},r){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??s??this[t]),true!==h||void 0!==r)||(this._$AL.has(t)||(this.hasUpdated||i||(s=void 0),this._$AL.set(t,s)),true===e&&this._$Em!==t&&(this._$Eq??=new Set).add(t));}async _$EP(){this.isUpdatePending=true;try{await this._$ES;}catch(t){Promise.reject(t);}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,s]of this._$Ep)this[t]=s;this._$Ep=void 0;}const t=this.constructor.elementProperties;if(t.size>0)for(const[s,i]of t){const{wrapped:t}=i,e=this[s];true!==t||this._$AL.has(s)||void 0===e||this.C(s,void 0,i,e);}}let t=false;const s=this._$AL;try{t=this.shouldUpdate(s),t?(this.willUpdate(s),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(s)):this._$EM();}catch(s){throw t=false,this._$EM(),s}t&&this._$AE(s);}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=true,this.firstUpdated(t)),this.updated(t);}_$EM(){this._$AL=new Map,this.isUpdatePending=false;}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return  true}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM();}updated(t){}firstUpdated(t){}};y$1.elementStyles=[],y$1.shadowRootOptions={mode:"open"},y$1[d$1("elementProperties")]=new Map,y$1[d$1("finalized")]=new Map,p$1?.({ReactiveElement:y$1}),(a$1.reactiveElementVersions??=[]).push("2.1.2");

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t$1=globalThis,i$1=t=>t,s$1=t$1.trustedTypes,e=s$1?s$1.createPolicy("lit-html",{createHTML:t=>t}):void 0,h="$lit$",o$1=`lit$${Math.random().toFixed(9).slice(2)}$`,n="?"+o$1,r=`<${n}>`,l=document,c=()=>l.createComment(""),a=t=>null===t||"object"!=typeof t&&"function"!=typeof t,u=Array.isArray,d=t=>u(t)||"function"==typeof t?.[Symbol.iterator],f="[ \t\n\f\r]",v=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,_=/-->/g,m=/>/g,p=RegExp(`>|${f}(?:([^\\s"'>=/]+)(${f}*=${f}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),g=/'/g,$=/"/g,y=/^(?:script|style|textarea|title)$/i,x=t=>(i,...s)=>({_$litType$:t,strings:i,values:s}),b=x(1),w=x(2),E=Symbol.for("lit-noChange"),A=Symbol.for("lit-nothing"),C=new WeakMap,P=l.createTreeWalker(l,129);function V(t,i){if(!u(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==e?e.createHTML(i):i}const N=(t,i)=>{const s=t.length-1,e=[];let n,l=2===i?"<svg>":3===i?"<math>":"",c=v;for(let i=0;i<s;i++){const s=t[i];let a,u,d=-1,f=0;for(;f<s.length&&(c.lastIndex=f,u=c.exec(s),null!==u);)f=c.lastIndex,c===v?"!--"===u[1]?c=_:void 0!==u[1]?c=m:void 0!==u[2]?(y.test(u[2])&&(n=RegExp("</"+u[2],"g")),c=p):void 0!==u[3]&&(c=p):c===p?">"===u[0]?(c=n??v,d=-1):void 0===u[1]?d=-2:(d=c.lastIndex-u[2].length,a=u[1],c=void 0===u[3]?p:'"'===u[3]?$:g):c===$||c===g?c=p:c===_||c===m?c=v:(c=p,n=void 0);const x=c===p&&t[i+1].startsWith("/>")?" ":"";l+=c===v?s+r:d>=0?(e.push(a),s.slice(0,d)+h+s.slice(d)+o$1+x):s+o$1+(-2===d?i:x);}return [V(t,l+(t[s]||"<?>")+(2===i?"</svg>":3===i?"</math>":"")),e]};class S{constructor({strings:t,_$litType$:i},e){let r;this.parts=[];let l=0,a=0;const u=t.length-1,d=this.parts,[f,v]=N(t,i);if(this.el=S.createElement(f,e),P.currentNode=this.el.content,2===i||3===i){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes);}for(;null!==(r=P.nextNode())&&d.length<u;){if(1===r.nodeType){if(r.hasAttributes())for(const t of r.getAttributeNames())if(t.endsWith(h)){const i=v[a++],s=r.getAttribute(t).split(o$1),e=/([.?@])?(.*)/.exec(i);d.push({type:1,index:l,name:e[2],strings:s,ctor:"."===e[1]?I:"?"===e[1]?L:"@"===e[1]?z:H}),r.removeAttribute(t);}else t.startsWith(o$1)&&(d.push({type:6,index:l}),r.removeAttribute(t));if(y.test(r.tagName)){const t=r.textContent.split(o$1),i=t.length-1;if(i>0){r.textContent=s$1?s$1.emptyScript:"";for(let s=0;s<i;s++)r.append(t[s],c()),P.nextNode(),d.push({type:2,index:++l});r.append(t[i],c());}}}else if(8===r.nodeType)if(r.data===n)d.push({type:2,index:l});else {let t=-1;for(;-1!==(t=r.data.indexOf(o$1,t+1));)d.push({type:7,index:l}),t+=o$1.length-1;}l++;}}static createElement(t,i){const s=l.createElement("template");return s.innerHTML=t,s}}function M(t,i,s=t,e){if(i===E)return i;let h=void 0!==e?s._$Co?.[e]:s._$Cl;const o=a(i)?void 0:i._$litDirective$;return h?.constructor!==o&&(h?._$AO?.(false),void 0===o?h=void 0:(h=new o(t),h._$AT(t,s,e)),void 0!==e?(s._$Co??=[])[e]=h:s._$Cl=h),void 0!==h&&(i=M(t,h._$AS(t,i.values),h,e)),i}class R{constructor(t,i){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=i;}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:i},parts:s}=this._$AD,e=(t?.creationScope??l).importNode(i,true);P.currentNode=e;let h=P.nextNode(),o=0,n=0,r=s[0];for(;void 0!==r;){if(o===r.index){let i;2===r.type?i=new k(h,h.nextSibling,this,t):1===r.type?i=new r.ctor(h,r.name,r.strings,this,t):6===r.type&&(i=new Z(h,this,t)),this._$AV.push(i),r=s[++n];}o!==r?.index&&(h=P.nextNode(),o++);}return P.currentNode=l,e}p(t){let i=0;for(const s of this._$AV) void 0!==s&&(void 0!==s.strings?(s._$AI(t,s,i),i+=s.strings.length-2):s._$AI(t[i])),i++;}}class k{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,i,s,e){this.type=2,this._$AH=A,this._$AN=void 0,this._$AA=t,this._$AB=i,this._$AM=s,this.options=e,this._$Cv=e?.isConnected??true;}get parentNode(){let t=this._$AA.parentNode;const i=this._$AM;return void 0!==i&&11===t?.nodeType&&(t=i.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,i=this){t=M(this,t,i),a(t)?t===A||null==t||""===t?(this._$AH!==A&&this._$AR(),this._$AH=A):t!==this._$AH&&t!==E&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):d(t)?this.k(t):this._(t);}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t));}_(t){this._$AH!==A&&a(this._$AH)?this._$AA.nextSibling.data=t:this.T(l.createTextNode(t)),this._$AH=t;}$(t){const{values:i,_$litType$:s}=t,e="number"==typeof s?this._$AC(t):(void 0===s.el&&(s.el=S.createElement(V(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===e)this._$AH.p(i);else {const t=new R(e,this),s=t.u(this.options);t.p(i),this.T(s),this._$AH=t;}}_$AC(t){let i=C.get(t.strings);return void 0===i&&C.set(t.strings,i=new S(t)),i}k(t){u(this._$AH)||(this._$AH=[],this._$AR());const i=this._$AH;let s,e=0;for(const h of t)e===i.length?i.push(s=new k(this.O(c()),this.O(c()),this,this.options)):s=i[e],s._$AI(h),e++;e<i.length&&(this._$AR(s&&s._$AB.nextSibling,e),i.length=e);}_$AR(t=this._$AA.nextSibling,s){for(this._$AP?.(false,true,s);t!==this._$AB;){const s=i$1(t).nextSibling;i$1(t).remove(),t=s;}}setConnected(t){ void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t));}}class H{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,i,s,e,h){this.type=1,this._$AH=A,this._$AN=void 0,this.element=t,this.name=i,this._$AM=e,this.options=h,s.length>2||""!==s[0]||""!==s[1]?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=A;}_$AI(t,i=this,s,e){const h=this.strings;let o=false;if(void 0===h)t=M(this,t,i,0),o=!a(t)||t!==this._$AH&&t!==E,o&&(this._$AH=t);else {const e=t;let n,r;for(t=h[0],n=0;n<h.length-1;n++)r=M(this,e[s+n],i,n),r===E&&(r=this._$AH[n]),o||=!a(r)||r!==this._$AH[n],r===A?t=A:t!==A&&(t+=(r??"")+h[n+1]),this._$AH[n]=r;}o&&!e&&this.j(t);}j(t){t===A?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"");}}class I extends H{constructor(){super(...arguments),this.type=3;}j(t){this.element[this.name]=t===A?void 0:t;}}class L extends H{constructor(){super(...arguments),this.type=4;}j(t){this.element.toggleAttribute(this.name,!!t&&t!==A);}}class z extends H{constructor(t,i,s,e,h){super(t,i,s,e,h),this.type=5;}_$AI(t,i=this){if((t=M(this,t,i,0)??A)===E)return;const s=this._$AH,e=t===A&&s!==A||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,h=t!==A&&(s===A||e);e&&this.element.removeEventListener(this.name,this,s),h&&this.element.addEventListener(this.name,this,t),this._$AH=t;}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t);}}class Z{constructor(t,i,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=i,this.options=s;}get _$AU(){return this._$AM._$AU}_$AI(t){M(this,t);}}const B=t$1.litHtmlPolyfillSupport;B?.(S,k),(t$1.litHtmlVersions??=[]).push("3.3.3");const D=(t,i,s)=>{const e=s?.renderBefore??i;let h=e._$litPart$;if(void 0===h){const t=s?.renderBefore??null;e._$litPart$=h=new k(i.insertBefore(c(),t),t,void 0,s??{});}return h._$AI(t),h};

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const s=globalThis;class i extends y$1{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0;}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const r=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=D(r,this.renderRoot,this.renderOptions);}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(true);}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(false);}render(){return E}}i._$litElement$=true,i["finalized"]=true,s.litElementHydrateSupport?.({LitElement:i});const o=s.litElementPolyfillSupport;o?.({LitElement:i});(s.litElementVersions??=[]).push("4.2.2");


return { LitElement: i, html: b, css: i$3, svg: w, nothing: A };
})();

// ---- src/constants.js ----

// >>> ha-design v4: gemeinsame Designs für alle Karten. Gewählt wird zentral (Rondo oder Stil-Umschalter) oder je Karte mit „design“. Jede Karte bringt den Baustein selbst mit und funktioniert auch allein.
const HA_DESIGN = (() => {
  const W = globalThis; if (W.__haDesign?.v >= 4) return W.__haDesign;
  const LIST = ["none", "dark", "light", "oled", "mirror", "frosted", "frosted_light", "liquid", "glow"];
  const NAMES = {
    de: { none: "Standard", dark: "Dunkel", light: "Hell", oled: "OLED", mirror: "Smart Mirror", frosted: "Frosted Glass", frosted_light: "Frosted Hell", liquid: "Liquid Glass", glow: "Window Glow", auto: "Wie das Dashboard", label: "Design" },
    en: { none: "Default", dark: "Dark", light: "Light", oled: "OLED", mirror: "Smart mirror", frosted: "Frosted glass", frosted_light: "Frosted light", liquid: "Liquid glass", glow: "Window glow", auto: "Same as dashboard", label: "Design" },
  };
  // Farben: Kachel, Knopf, Schrift, Nebenschrift, Rand, Hintergrund der Ansicht
  const P = {
    dark: ["#1d1e22", "#303137", "#f2f3f5", "#a2a5ad", "transparent", "#111214"],
    light: ["#ffffff", "#e9ecf0", "#12151b", "#4c525e", "transparent", "#eef1f5"],
    oled: ["#000000", "transparent", "#f6f7f9", "#9a9da6", "transparent", "#000000"],
    mirror: ["#000000", "transparent", "#f6f7f9", "#9a9da6", "#1d1e22", "#000000"],
  };
  const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)).join(","), glass = (s) => ["frosted", "frosted_light", "liquid", "glow"].includes(s), bright = (s) => s === "light" || s === "frosted_light";
  const norm = (d) => { const s = LIST.includes(d?.style) ? d.style : "none"; const a0 = d?.alpha ?? (d?.transparency != null ? Math.max(0.04, Math.min(0.95, (100 - d.transparency) / 100)) : 0.4); return { style: s, alpha: s === "glow" ? Math.max(0.3, a0) : s === "frosted_light" ? Math.max(0.5, a0) : a0, blur: d?.blur ?? 20 }; };
  /** Alle Variablen, die Home Assistant, Bubble Card und die eigenen Karten auswerten. */
  function vars(d) {
    const { style: s, alpha: a, blur: b } = norm(d); if (s === "none") return {};
    const L = bright(s), p = P[s] || (L ? P.light : P.dark), ga = L ? Math.max(0.5, a) : a, c = L ? "255,255,255" : s === "frosted" ? "22,24,28" : "16,18,25", ink = glass(s) && !L ? "#ffffff" : p[2], mut = glass(s) ? (L ? "#363c47" : "#dcdee5") : p[3];
    const card = s === "liquid" ? `linear-gradient(135deg,rgba(255,255,255,${Math.min(0.3, a * 0.5 + 0.06)}),rgba(255,255,255,.02) 55%,rgba(0,0,0,${Math.min(0.6, a)}))` : glass(s) ? `rgba(${c},${ga})` : p[0];
    const btn = glass(s) ? (L ? "rgba(255,255,255,.8)" : s === "frosted" ? "rgba(15,15,15,.2)" : s === "liquid" ? GLASS.btn : "rgba(255,255,255,.15)") : p[1], solid = glass(s) ? (L ? "#f7f9fc" : "#1c1e23") : p[0], edge = s === "frosted" || s === "frosted_light" ? "transparent" : glass(s) ? (s === "liquid" ? "rgba(255,255,255,.28)" : "rgba(255,255,255,.08)") : p[4];
    const v = {
      "--ha-design": s, "--ha-card-background": card, "--card-background-color": solid, "--ha-card-border-color": edge, "--ha-card-border-width": edge === "transparent" ? "0px" : "1px", "--ha-card-box-shadow": s === "light" ? "0 1px 5px rgba(30,40,60,.08)" : s === "liquid" ? "inset 1px 1px 1px rgba(255,255,255,.35),inset -1px -1px 1px rgba(255,255,255,.1)" : "none",
      "--ha-card-backdrop-filter": s === "liquid" ? GLASS.blur(b) : s === "glow" ? `blur(${b}px) saturate(1.3)` : glass(s) ? `blur(${b}px)` : "none",
      "--primary-text-color": ink, "--secondary-text-color": mut, "--rgb-primary-text-color": rgb(ink), "--secondary-background-color": glass(s) ? btn : s === "oled" ? "#1c1d21" : p[1] === "transparent" ? "#101114" : p[1], "--divider-color": L ? "rgba(20,30,50,.14)" : "rgba(255,255,255,.13)", "--ha-badge-background-color": card,
      "--bubble-main-background-color": card, "--bubble-button-main-background-color": card, "--bubble-secondary-background-color": btn, "--bubble-icon-background-color": btn, "--bubble-sub-button-background-color": btn, "--bubble-pop-up-main-background-color": glass(s) ? card : p[5], "--bubble-border": edge === "transparent" ? "none" : `1px solid ${edge}`, "color-scheme": L ? "light" : "dark",
    };
    if (!glass(s)) v["--primary-background-color"] = p[5];
    return v;
  }
  /** Liquid Glass nach dem Vorbild des iPhones: klar, heller Lichtsaum, Lichtbrechung am Rand. d ist die Abdunklung. */
  const GLASS = { face: (a) => `linear-gradient(135deg,rgba(255,255,255,.1),rgba(255,255,255,.02) 45%,rgba(255,255,255,.06)),rgba(0,0,0,${(a * 0.4).toFixed(3)})`, rim: "inset 0 0 0 .5px rgba(255,255,255,.26),inset 1px 1px 1.5px rgba(255,255,255,.55),inset -1px -1px 1.5px rgba(255,255,255,.3),0 2px 8px rgba(0,0,0,.28)", btn: "rgba(0,0,0,.3)", ink: "0 0 3px rgba(0,0,0,.45),0 1px 2px rgba(0,0,0,.35)", blur: (b) => `blur(${Math.max(1, Math.round(b / 7))}px) saturate(1.35)` };
  const bg = (s) => (s === "frosted_light" ? "linear-gradient(160deg,#d3e2f3,#e9edf4 50%,#f0dfe8) fixed" : P[s]?.[5]);
  const dash = () => (W.location?.pathname || "").split("/")[1] || "lovelace";
  let ud; const live = {};
  /** Was auf diesem Dashboard gerade gilt: Vorschau im Umschalter, sonst die gespeicherte Wahl. */
  let fb; const stored = (d = dash()) => (ud ? ud[d] ?? ud["*"] ?? null : undefined), now = () => norm(live[dash()] ?? stored() ?? fb);
  /** Vorgabe, solange der Benutzer noch nichts gewählt hat. */
  const fallback = (x) => { if (JSON.stringify(x) !== JSON.stringify(fb)) { fb = x; ping(); } };
  /** Zentrale Wahl speichern, für dieses oder für alle Dashboards. Hintergrundbilder bleiben je Dashboard erhalten. */
  const save = async (h, v, everywhere) => { const u = { ...((await h.callWS({ type: "frontend/get_user_data", key: "hc_glass" }))?.value || {}) }, d = dash(), k = { style: v.style, transparency: v.transparency, blur: v.blur, central: true, t: Date.now() }; u[d] = { ...u["*"], ...u[d], ...v, central: true, t: Date.now() }; if (everywhere) { for (const x of Object.keys(u)) u[x] = { ...u[x], ...k }; u["*"] = k; } await h.callWS({ type: "frontend/set_user_data", key: "hc_glass", value: u }); if (everywhere && h.user?.is_admin) h.callWS({ type: "frontend/set_system_data", key: "hc_glass", value: k }).catch(() => {}); ud = u; W.dispatchEvent(new Event("ha-design-store")); ping(); return u[d]; };
  /** Ansicht einfärben: gilt nach einer zentralen Wahl auch ohne Stil-Umschalter auf dem Dashboard, dann auch für fremde Karten. */
  const VIEW = /^HUI-(SECTIONS|MASONRY|PANEL|SIDEBAR)-VIEW$/; let drawn = [];
  const find = (n, out = [], k = 0) => { if (n && k < 9) for (const e of n.querySelectorAll("*")) { if (VIEW.test(e.tagName) || e.tagName === "HUI-VIEW-BACKGROUND") out.push(e); else if (e.shadowRoot && /^(HA-PANEL|HOME-ASSISTANT|HUI-|PARTIAL)/.test(e.tagName)) find(e.shadowRoot, out, k + 1); } return out; };
  const picture = (b) => (!b ? undefined : (host()?.__haDesign?.picture || W.__haDesign.picture)?.(b) || (/^(\/|https?:)/.test(b) ? `center / cover no-repeat fixed url(${JSON.stringify(b)})` : undefined));
  const chosen = () => { const c = stored(); return c ? (c.central ? c : null) : ud && fb; };
  const paint = () => {
    if (!W.document?.querySelector) return; for (const [e, k, v] of drawn) if (e.style.getPropertyValue(k) === v) e.style.removeProperty(k); drawn = [];
    const c = chosen(); if (live[dash()] || !c) return; const n = norm(c), black = n.style === "oled" || n.style === "mirror", b = (black ? "#000000" : picture(c.background)) || bg(n.style), put = (e, k, v) => { e.style.setProperty(k, v, k === "--view-background" ? "important" : ""); drawn.push([e, k, e.style.getPropertyValue(k)]); };
    for (const e of find(document.querySelector("home-assistant")?.shadowRoot)) if (VIEW.test(e.tagName)) for (const [k, v] of Object.entries(vars(n))) put(e, k, v); else if (b) put(e, "--view-background", b);
  };
  let pt; const repaint = () => { clearTimeout(pt); pt = setTimeout(() => { paint(); if (chosen()) pt = setTimeout(paint, 1200); }, 80); };
  const all = new Set(), ping = () => { repaint(); W.dispatchEvent?.(new Event("ha-design")); for (const r of all) { const f = r.deref(); f ? f._haDesign?.() : all.delete(r); } };
  const set = (d, x) => { const o = JSON.stringify(live[d]); if (x) live[d] = x; else delete live[d]; if (!o !== !x) paint(); if (o !== JSON.stringify(live[d])) ping(); };
  /** Fenster von Home Assistant: die Seite selbst oder, bei Apps in der Seitenleiste, die Seite darüber. */
  const host = () => { for (const w of [W, W.parent, W.top]) try { if (w?.document?.querySelector("home-assistant")) return w; } catch (e) { /* fremde Adresse */ } return null; };
  /** Zuletzt zentral getroffene Wahl, für Apps ohne eigenes Dashboard. */
  const latest = () => Object.values(ud || {}).filter((x) => x?.central).sort((a, b) => (b.t || 0) - (a.t || 0))[0] || null;
  if (W.document) (function sub(n) { const c = host()?.document.querySelector("home-assistant")?.hass?.connection; if (!c) return n < 60 && setTimeout(sub, 500, n + 1); c.subscribeMessage((m) => { if (!W.document) return; ud = m.value || {}; W.dispatchEvent(new Event("ha-design-store")); ping(); }, { type: "frontend/subscribe_user_data", key: "hc_glass" }).then((un) => { if (host() !== W) W.addEventListener("pagehide", () => un?.(), { once: true }); }).catch(() => {}); })(0);
  W.addEventListener?.("location-changed", () => setTimeout(ping, 60));
  // Standard: flach in den Farben von Bubble Card, sonst denen des Themes
  const FACE = "var(--bubble-button-main-background-color,var(--bubble-main-background-color,var(--background-color-2,var(--secondary-background-color,var(--card-background-color,#282828)))))", KNOB = "var(--bubble-sub-button-background-color,var(--bubble-icon-background-color,var(--bubble-secondary-background-color,var(--card-background-color,var(--ha-card-background,#1c1c1c)))))";
  const flat = (o) => (o.box ? `${o.box}{background:${FACE}!important;border:0!important;box-shadow:none!important;-webkit-backdrop-filter:var(--ha-card-backdrop-filter,none)!important;backdrop-filter:var(--ha-card-backdrop-filter,none)!important}` : "") + (o.btn ? `${o.btn}{background:${KNOB}!important}` : "");
  /** Regeln je Karte. o: box Flächen, btn ruhige Knöpfe, on aktive Knöpfe, ico Symbolkreise, fill Reglerstand, color Farbe, extra(style). */
  function css(d, o = {}) {
    const n = norm(d), s = n.style; if (s === "none") return flat(o) + (o.extra?.(s, n) || ""); const V = vars(n); let r = `:host{${Object.entries(V).map(([k, v]) => `${k}:${v}`).join(";")};color:var(--primary-text-color)}`;
    const L = bright(s), G = glass(s), a = n.alpha, C = `var(--ha-c,${o.color || (s === "glow" ? "#fff" : "transparent")})`, mix = (c, p) => `color-mix(in srgb,${c} ${p}%,transparent)`, I = "var(--primary-text-color)", imp = "!important";
    // Milchglas-Kante und Schimmer wie in Rondo
    const rim = L ? "inset 0 1px 0 rgba(255,255,255,.95),inset 0 0 0 1px rgba(20,30,50,.05),0 1px 5px rgba(30,40,60,.07)" : `inset 0 1px 0 rgba(255,255,255,.15),inset 0 0 0 1px ${mix(I, 7)}`, sheen = L ? `linear-gradient(160deg,rgba(255,255,255,.6),transparent 55%,${mix(I, 4)})` : `linear-gradient(160deg,${mix(I, 8)},${mix(I, 1.5)} 55%,${mix(I, 4)})`;
    const face = s === "dark" ? P.dark[0] : s === "light" ? "#fff" : `rgba(16,18,25,${a})`, shine = `radial-gradient(150px 90px at 24px 24px,${mix(C, 26)},transparent),radial-gradient(60% 70% at 100% 100%,${mix(C, 14)},transparent),${sheen},${face}`;
    const area = { dark: [shine, rim], light: [shine, rim], frosted: [V["--ha-card-background"], "none"], frosted_light: [V["--ha-card-background"], "none"], liquid: [GLASS.face(a), GLASS.rim], glow: [`radial-gradient(600px 220px at 0 0,${mix(C, 34)},transparent 65%),linear-gradient(135deg,${mix(C, 16)},${mix(C, 8)}),${face}`, `inset 0 0 0 1px ${mix(C, 30)},0 0 16px ${mix(C, 16)}`] }[s];
    if (o.solid) r += `${o.solid}{background:var(--ha-card-background)${imp};color:var(--primary-text-color)${imp}}`;
    if (o.box && area) r += `${o.box}{background:${area[0]}${imp};box-shadow:${area[1]}${imp};border:0${imp};-webkit-backdrop-filter:${V["--ha-card-backdrop-filter"]}${imp};backdrop-filter:${s === "liquid" ? `var(--ha-lens,${V["--ha-card-backdrop-filter"]})` : V["--ha-card-backdrop-filter"]}${imp}${s === "liquid" ? ";text-shadow:" + GLASS.ink : ""}}`;
    if (o.btn && area) r += `${o.btn}{background:${V["--bubble-sub-button-background-color"]}${imp}}`;
    if (o.ico && o.color && s !== "mirror") r += `${o.ico}{background:color-mix(in srgb,${C} 22%,${s === "oled" ? "#1c1d21" : V["--bubble-sub-button-background-color"]})${imp}}`;
    if (s === "mirror" && o.box) r += `${o.box}{border:0!important;box-shadow:inset 0 0 0 1px ${P[s][4]}!important}`;
    // Fenster wie in Rondo: Glas scheint durch, OLED und Spiegel sind reines Schwarz
    const pane = s === "frosted" ? [`rgba(22,24,28,${a})`, `blur(${n.blur}px)`, "none"] : s === "frosted_light" ? [`rgba(255,255,255,${Math.max(0.45, a)})`, `blur(${n.blur}px)`, "none"] : s === "liquid" ? [`linear-gradient(135deg,rgba(255,255,255,.1),transparent 45%),rgba(16,18,24,.55)`, "blur(30px) saturate(1.6)", GLASS.rim] : G ? [`${sheen},rgba(14,16,22,.74)`, "blur(34px) saturate(1.4)", rim] : s === "dark" || s === "light" ? [`${sheen},${L ? "#f1f3f6" : "#0f1013"}`, "none", `${rim},0 20px 60px rgba(0,0,0,.5)`] : ["#000", "none", "none"];
    r += `dialog{background:${pane[0]}${imp};-webkit-backdrop-filter:${pane[1]};backdrop-filter:${pane[1]};box-shadow:${pane[2]}}`; if (s.startsWith("frosted")) r += `dialog::backdrop{background:rgba(0,0,0,.2)${imp}}`;
    // OLED: flach und rahmenlos. Nur was eingeschaltet ist, bekommt eine Fläche.
    if (s === "oled") { if (o.box) r += `${o.box}{background:none!important;box-shadow:none!important;border:0!important}`; if (o.btn) r += `${o.btn}{background:none!important;box-shadow:none!important}`; }
    if (s === "mirror") { const c = o.color || "currentColor"; if (o.box) r += `${o.box}{background:none!important}`; if (o.ico) r += `${o.ico}{background:none!important}`; if (o.btn) r += `${o.btn}{background:none!important;box-shadow:inset 0 0 0 1px #34363c!important}`; if (o.on) r += `${o.on}{background:none!important;color:${c}!important;box-shadow:inset 0 0 0 1.5px ${c}!important}`; if (o.fill) r += `${o.fill}{background:linear-gradient(90deg,transparent,color-mix(in srgb,${o.fillColor || c} 26%,transparent))!important;box-shadow:inset 0 -2px 0 ${o.fillColor || c}!important}`; }
    return r + (o.extra?.(s, n) || "");
  }
  // Lichtbrechung am Rand: Verschiebungskarte passend zur Größe der Fläche. Das kann nur Chromium, sonst bleibt klares Glas ohne Verzerrung.
  const CHROMIUM = /Chrome\//.test(W.navigator?.userAgent || ""), maps = new Map();
  function bend(w, h, r) {
    const key = `${w}x${h}x${r}`; if (maps.has(key)) return maps.get(key); if (maps.size > 80) maps.delete(maps.keys().next().value);
    const box = `x="0" y="0" height="${h}" width="${w}"`, e = 4, k = 100, c = 3, svg = (x) => "data:image/svg+xml;utf8," + encodeURIComponent(`<svg height="${h}" width="${w}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">${x}</svg>`), p = (n) => [Math.ceil((r / n) * 15), Math.floor(100 - (r / n) * 15)], [y1, y2] = p(h), [x1, x2] = p(w);
    const map = svg(`<style>.m{mix-blend-mode:screen}</style><defs><linearGradient id="Y" x1="0" x2="0" y1="${y1}%" y2="${y2}%"><stop offset="0%" stop-color="#0F0"/><stop offset="100%" stop-color="#000"/></linearGradient><linearGradient id="X" x1="${x1}%" x2="${x2}%" y1="0" y2="0"><stop offset="0%" stop-color="#F00"/><stop offset="100%" stop-color="#000"/></linearGradient></defs><rect ${box} fill="#808080"/><g filter="blur(2px)"><rect ${box} fill="#000080"/><rect ${box} fill="url(#Y)" class="m"/><rect ${box} fill="url(#X)" class="m"/><rect x="${e}" y="${e}" height="${h - 2 * e}" width="${w - 2 * e}" fill="#808080" rx="${r}" ry="${r}" filter="blur(${e}px)"/></g>`);
    const ch = (n, i) => `<feDisplacementMap in="SourceGraphic" in2="map" scale="${k + c * n}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${[0, 1, 2].map((j) => (j === i ? [0, 1, 2, 3, 4].map((q) => (q === i ? 1 : 0)).join(" ") : "0 0 0 0 0")).join(" ")} 0 0 0 1 0" result="c${i}"/>`;
    const url = svg(`<defs><filter id="g" color-interpolation-filters="sRGB"><feImage ${box} href="${map}" result="map"/>${ch(2, 0)}${ch(1, 1)}${ch(0, 2)}<feBlend in="c0" in2="c1" mode="screen"/><feBlend in2="c2" mode="screen"/></filter></defs>`) + "#g";
    maps.set(key, url); return url;
  }
  // Lichtbrechung kostet Leistung. Ruckelt ein Gerät damit, bleibt dort klares Glas ohne Verzerrung (localStorage „ha-lens“: on, off, slow).
  const mem = (v) => { try { if (v) W.localStorage.setItem("ha-lens", v); return W.localStorage.getItem("ha-lens"); } catch (e) { return v; } };
  let strong = mem() !== "off" && mem() !== "slow", probed = false; const benders = new Set();
  const probe = () => {
    if (probed || mem() === "on" || !W.requestAnimationFrame) return; probed = true;
    setTimeout(() => { let n = 0; const t = performance.now(), f = () => { if (document.hidden) { probed = false; return; } n++; const d = performance.now() - t; if (d < 3000) requestAnimationFrame(f); else if (n / d * 1000 < 24) { strong = false; mem("slow"); for (const k of benders) k(); } }; if (document.hidden) probed = false; else requestAnimationFrame(f); }, 2500);
  };
  /** Flächen (sel) im root mit der Lichtbrechung versorgen, solange on() gilt. Gibt eine Funktion zum Auffrischen zurück. */
  function lens(root, sel, on) {
    if (!CHROMIUM || !root || !sel || !W.ResizeObserver) return () => {}; let t = 0, mo, seen = new WeakMap();
    const run = () => {
      t = 0; const act = strong && on(), els = root.querySelectorAll(sel);
      if (!act) { if (mo) { mo.disconnect(); mo = undefined; ro.disconnect(); seen = new WeakMap(); for (const e of els) e.style.removeProperty("--ha-lens"); } return; }
      probe(); if (!mo) { mo = new MutationObserver(kick); mo.observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ["style", "class"] }); }
      for (const e of els) {
        const w = Math.round(e.offsetWidth), h = Math.round(e.offsetHeight); if (!seen.has(e)) { seen.set(e, ""); ro.observe(e); } if (w < 24 || h < 24 || w * h > 120000) { if (e.style.getPropertyValue("--ha-lens")) e.style.removeProperty("--ha-lens"); continue; }
        const r = Math.round(Math.min(parseFloat(getComputedStyle(e).borderTopLeftRadius) || 0, h / 2, w / 2)), k = `${w}x${h}x${r}`; if (seen.get(e) === k && e.style.getPropertyValue("--ha-lens")) continue;
        seen.set(e, k); e.style.setProperty("--ha-lens", `${GLASS.blur(now().blur)} url("${bend(w, h, r)}")`);
      }
    }, kick = () => { if (!t) t = setTimeout(run, 60); }, ro = new ResizeObserver(kick);
    benders.add(kick); kick(); return kick;
  }
  /** Karte anschließen: el braucht einen Shadow Root. get liefert die eigene Wahl der Karte oder „auto“. */
  function attach(el, get, o = {}) {
    const root = o.root || el.shadowRoot, sh = root && new CSSStyleSheet(); let last, keys = [], cur; if (root) root.adoptedStyleSheets = [...root.adoptedStyleSheets, sh]; const bent = lens(root, o.box, () => cur === "liquid");
    const f = () => { const own = get?.(), n = own && own !== "auto" && LIST.includes(own) ? { ...now(), style: own } : now(), k = JSON.stringify(n); if (k === last) return; last = k; cur = n.style; bent(); if (sh) sh.replaceSync(css(n, o)); else { for (const x of keys) el.style.removeProperty(x); const V = vars(n); keys = Object.keys(V); for (const x of keys) el.style.setProperty(x, V[x]); } el.dataset.design = n.style; o.changed?.(n.style); }, sc = el.setConfig;
    // Attribute darf ein Element erst nach dem Erzeugen bekommen. Eine Änderung im Karten-Editor wirkt sofort.
    if (sc) el.setConfig = function (c) { const x = sc.call(this, c); queueMicrotask(f); return x; };
    el._haDesign = f; all.add(new WeakRef(el)); queueMicrotask(f); return f;
  }
  const lang = (l) => (String(l || W.document?.documentElement.lang || "de").startsWith("de") ? "de" : "en"), options = (l) => ["auto", ...LIST.slice(1)].map((value) => ({ value, label: NAMES[lang(l)][value] })), field = (l) => ({ name: "design", selector: { select: { mode: "dropdown", options: options(l) } } });
  return (W.__haDesign = { v: 4, LIST, NAMES, vars, bg, css, now, set, stored, save, fallback, attach, options, field, glass, bright, norm, lens, GLASS, latest, host, background: picture });
})();
// <<< ha-design

const DEFAULT_PRICE_STOPS = [
  { value: 0.0, color: "#3b82f6" },  // blauw
  { value: 0.2, color: "#3b82f6" },  // blauw tot 0,20
  { value: 0.25, color: "#22c55e" }, // groen
  { value: 0.35, color: "#eab308" }, // geel
  { value: 0.7, color: "#ef4444" },  // rood
];

// Layout profiles: bootstrap the price chart to look like a known provider app.
// "bars"           -> classic bar chart, colored per price via a stop gradient (like today).
// "line"           -> smooth single-color line, no per-price coloring (Frank Energie style).
// "line-threshold" -> smooth line/area colored by whether a value is above or below the
//                      average of the shown prices (Tibber style).
const PRICE_PROFILES = {
  default: {
    chart_style: "bars",
    price_stops: DEFAULT_PRICE_STOPS,
  },
  zonneplan: {
    chart_style: "bars",
    price_stops: [
      { value: 0.0, color: "#bbf7d0" },
      { value: 0.15, color: "#4ade80" },
      { value: 0.25, color: "#16a34a" },
      { value: 0.35, color: "#15803d" },
      { value: 0.6, color: "#052e16" },
    ],
    grey_past: true,          // hours that have already passed render grey instead of price-colored
    grey_unknown_value: 0.20, // slots without a known price yet render as a grey bar at this reference height
  },
  frank: {
    chart_style: "line",
    line_color: "#F2994A",
  },
  tibber: {
    chart_style: "line-threshold",
    color_below: "#00C9A7",
    color_above: "#FF7A29",
  },
  anwb: {
    chart_style: "bars",
    highlight_now: true, // color is not price-based: flat bar_color, except the current hour
    bar_color: "#1c4e80",
    bar_color_now: "#29b6f6",
  },
  eneco: {
    chart_style: "bars",
    bar_radius: "6px 6px 0 0",
    price_stops: [
      { value: 0.0, color: "#43a047" },
      { value: 0.299, color: "#43a047" },
      { value: 0.30, color: "#e53935" },
      { value: 1.0, color: "#e53935" },
    ],
  },
};

const DEFAULTS = {
  show_flow: true,
  show_price: true,
  display_zero: false,
  price_hours: 24,
  price_start: "midnight", // "now" | "midnight"
  price_lookback_hours: 2, // 1-12: how far back the axis starts when price_start is "now"
  car_mode: "row",          // "row" (all devices at once) | "scroll" | "merged"
  car_scroll_interval: 5,   // seconds
  language: "auto",         // "auto" | "nl" | "en" | "de"
  flow_speed: 1.0,          // overall speed multiplier for the flowing dashes
  flow_max_power: 5000,     // W at which flow runs at full speed (and above)
  flow_off_delay: 20,       // seconds at ~0 W before a line fades out
  price_unit: "€/kWh",
  price_use_tibber_service: false, // true = fetch prices via the tibber.get_prices service call instead of price_entity attributes (for Tibber setups whose sensor has no price-array attribute)
  color_solar: "#f5c518",
  color_battery: "#4caf50",
  color_grid: "#ff6b5e",
  color_car: "#a78bfa",
  color_home: "#7dd3fc",
  include_car_in_home: false,
  battery_ring: true, // false = plain square icon like the other nodes, instead of the SoC ring
  car_ring: true,     // false = plain square icon; ring tracks whichever car is currently shown
  use_visual_layout: false, // true = show a house photo behind the flow diagram instead of abstract wires
  layout: "classic",        // "classic" | "modern" (Rondo look: rings/bars/house, prices, devices) | "mirror" (reduced)
  classic_look: "original", // classic layout: "original" | "rondo" (shapes and colours of Rondo)
  flow_view: "rings",       // modern: "rings" | "bars" | "house"
  devices_style: "list",    // modern: "list" | "pie" | "bars" (per day) | "clock" | "flow"
  chart_view: "price",      // modern: topic of the chart: "price" | "sun" | "battery" | "use" | "all"
  show_title: true,         // modern: false = no icon and title, for pop-ups that already have a header
  wide_layout: "auto",      // modern: "auto" = several columns from 700 px on, "off"
  icon_shape: "square",   // "square" (rounded squares) | "round" (circles, Bubble Card style)
  reduce_effects: false, // true = drop the neon glow filter / text-shadow, for weaker-GPU devices
  wire_style: "dashed", // "dashed" (flowing dashes, current look) | "neon" (solid glowing line)
  price_stops: DEFAULT_PRICE_STOPS,
  price_profile: "default", // "default" | "zonneplan" | "frank" | "tibber" | "anwb" | "eneco"
  price_relative_hours: false, // extra x-axis row: hours counted from now ("nu", 1, 2, 3…)
  price_show_day_marker: false, // thin line + "tomorrow" label where the axis crosses midnight
  gas_price_entity: "", // optional: shown next to the electricity price in the chart header
  chart_auto_scroll: false, // cycle price -> solar -> battery tabs automatically
  chart_scroll_interval: 8, // seconds between automatic tab switches
  // ---- fork additions ----
  solar_position: "right",  // "right" (grid top-left, solar top-right) | "left" (original layout)
  house_image_entity: "",   // image.* entity whose picture replaces the built-in house photo
  house_image_url: "",
  house_label_position: "left", // visual layout: "Home" text "left" of, "above" or "below" the picture
  house_image_scale: 100,   // size of the house picture in % of the flow height (30-130)      // alternative: plain URL, e.g. /local/haus.png
  visual_anchors: null,     // { grid:{x,y}, solar:{x,y}, battery:{x,y}, devices:{x,y} } in % of the picture
  history_range: "today",   // default time span for solar/grid/battery/usage/device charts
  show_daily_energy: true,  // small "today kWh" line with a direction arrow under every node
  tap_action: "graph",      // "graph" | "more-info" | "none"
  hold_action: "more-info", // "graph" | "more-info" | "none"
  color_grid_export: "#22c55e", // grid chart: area color for export (below zero)
  flow_min_power: 5,        // W: below this a branch counts as idle (line hidden; idle devices hidden unless display_zero)
  color_day_in: "#34d399",  // daily kWh into the house
  color_day_out: "#fb923c", // daily kWh out of the house
  grid_mode: "single",      // "single" (grid_power, signed) | "dual" (grid_import_power + grid_export_power)
  grid_invert: false,       // single: true = positive means export
  battery_mode: "dual",     // "dual" (battery_charge_power + battery_discharge_power) | "single" (battery_power, signed)
  battery_invert: false,    // single: true = positive means charging
  energy_grid_mode: "dual", // daily kWh: "dual" (energy_grid_import + energy_grid_export) | "single" (energy_grid, signed)
  energy_battery_mode: "dual",
  solar_forecast: true,     // solar forecast from the HA energy dashboard (Forecast.Solar, Solcast …), if configured there
  solar_forecast_node: true, // also show today's forecast kWh under the solar node
  device_colors: "energy",  // "energy" = same colours as the HA energy dashboard (fallback: auto) | "auto"
  devices_collapse: "expanded", // device row: "expanded" | "collapsed" | "top" (biggest N)
  devices_top_n: 4,
  show_ratios: true,        // PV self-consumption + self-sufficiency gauges under the flow
  date_selection: "auto",   // "auto" (follow the HA energy date selection card), "card" (own date bar), "none"
  price_show_costs: true,
  home_show_costs: true,    // today's electricity costs under the house   // price chart: costs of the grid import today (and yesterday for windows > 24 h)
  price_axis_auto: true,    // price chart: axis starts just below the lowest price (negative prices supported)
  price_show_minmax: false, // mark each day's highest / lowest price in the price chart
  // "Usage" tab: last-hour power (W) breakdown by source (solar/battery/grid). Reuses the
  // solar_power/battery_charge_power/battery_discharge_power/grid_power entities already
  // configured for the flow diagram — no separate entities needed.
};

// Device presets for the "devices" list (formerly cars only). `type: "car"` keeps the
// car-specific behaviour (charging label, SoC ring, guest-car detection).
const DEVICE_PRESETS = [
  { id: "car", icon: "mdi:car-electric" },
  { id: "wallbox", icon: "mdi:ev-station" },
  { id: "ac", icon: "mdi:air-conditioner" },
  { id: "heatpump", icon: "efp:heat-pump" },
  { id: "gardenpump", icon: "mdi:water-pump" },
  { id: "oven", icon: "mdi:toaster-oven" },
  { id: "hob", icon: "mdi:stove" },
  { id: "waterheater", icon: "mdi:water-boiler" },
  { id: "washer", icon: "mdi:washing-machine" },
  { id: "dryer", icon: "mdi:tumble-dryer" },
  { id: "dishwasher", icon: "mdi:dishwasher" },
  { id: "pool", icon: "mdi:pool" },
  { id: "heater", icon: "mdi:heating-coil" },
  { id: "other", icon: "mdi:power-plug" },
];

// Colors used for device series in the "devices" chart when a device has no own color.
// Candidate colours for devices (vivid, readable on dark and light backgrounds). The card
// picks from these the one that differs most (CIELAB distance) from all colours in use.
const DEVICE_PALETTE = [
  "#a78bfa", "#f472b6", "#2dd4bf", "#a3e635", "#fdba74", "#ffffff", "#0e7490", "#7c3aed",
  "#b45309", "#be123c", "#fda4af", "#4d7c0f", "#60a5fa", "#f59e0b", "#d946ef", "#94a3b8",
  "#4ade80", "#6366f1", "#fde68a", "#06b6d4", "#38bdf8", "#fb923c", "#facc15", "#f87171",
  "#c084fc", "#5eead4", "#e879f9", "#bef264", "#93c5fd", "#ef4444", "#10b981", "#8b5cf6",
  "#ec4899", "#84cc16", "#14b8a6", "#c2410c", "#e2e8f0", "#eab308", "#22d3ee", "#9333ea",
];

// Selectable time spans for the history charts (hours; "today" = since midnight).
const HISTORY_RANGES = [
  { id: "1h", hours: 1 },
  { id: "6h", hours: 6 },
  { id: "today", hours: null },
  { id: "24h", hours: 24 },
  { id: "48h", hours: 48 },
  { id: "7d", hours: 168 },
];
const PRICE_RANGES = [12, 24, 48];

// Default anchor points (in % of the house picture) where each wire ends in the visual layout.
const DEFAULT_ANCHORS = {
  grid_left: { x: 17, y: 52 },  // grid node on the left (default in this fork): left wall
  grid_right: { x: 80, y: 40 }, // grid node on the right (original layout): right wall
  solar: { x: 46, y: 31 },      // roof panels
  battery: { x: 58, y: 63 },
  devices: { x: 76, y: 81 },
};

// Own icons (prefix "efp:") for things MDI doesn't draw convincingly. Everything else is
// passed straight to <ha-icon>.
const EFP_ICONS = {
  // heat pump outdoor unit: housing, fan with three blades, grille, feet and rising warmth
  "heat-pump": svg`
    <path d="M8.2 4.4c-.7-.7.7-1.3 0-2M11.2 4.4c-.7-.7.7-1.3 0-2M14.2 4.4c-.7-.7.7-1.3 0-2" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"></path>
    <rect x="1.8" y="6" width="20.4" height="13.2" rx="2.2" fill="none" stroke="currentColor" stroke-width="1.7"></rect>
    <circle cx="8.6" cy="12.6" r="4.4" fill="none" stroke="currentColor" stroke-width="1.3"></circle>
    <g fill="currentColor">
      <path d="M8.6 12.6c-.9-1.4-.7-3.3.9-3.9 1.4.9 1.1 2.9-.9 3.9z"></path>
      <path d="M8.6 12.6c-.9-1.4-.7-3.3.9-3.9 1.4.9 1.1 2.9-.9 3.9z" transform="rotate(120 8.6 12.6)"></path>
      <path d="M8.6 12.6c-.9-1.4-.7-3.3.9-3.9 1.4.9 1.1 2.9-.9 3.9z" transform="rotate(240 8.6 12.6)"></path>
      <circle cx="8.6" cy="12.6" r=".9"></circle>
    </g>
    <path d="M15.4 9.6h4.2M15.4 12.6h4.2M15.4 15.6h4.2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"></path>
    <path d="M5 19.2v1.8M19 19.2v1.8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"></path>`,
};

function renderIcon(icon, cls = "") {
  if (icon && icon.startsWith("efp:") && EFP_ICONS[icon.slice(4)]) {
    return html`<svg class="efp-icon ${cls}" viewBox="0 0 24 24" aria-hidden="true">${EFP_ICONS[icon.slice(4)]}</svg>`;
  }
  return html`<ha-icon class="${cls}" icon="${icon || "mdi:power-plug"}"></ha-icon>`;
}

// ---- src/translations.js ----
const TRANSLATIONS = {
  en: {
    // flow
    solar: "Solar",
    home: "Home",
    grid: "Grid",
    battery: "Battery",
    car: "Car",
    guest_car: "Guest car",
    import: "import",
    export: "export",
    charging: "charging",
    discharging: "discharging",
    // charts
    price_title: "Rates",
    solar_today: "Solar today",
    battery_today: "Battery SoC today",
    now: "Now",
    tomorrow: "tomorrow",
    tab_price: "Price",
    tab_solar: "Solar",
    tab_battery: "Battery",
    tab_usage: "Usage",
    usage_title: "Usage (last hour)",
    history_loading: "Loading history…",
    history_none: "No history available.",
    // editor
    ed_display: "Display",
    ed_show_flow: "Show flow",
    ed_show_price: "Show charts",
    ed_display_zero: "Show empty branches (display zero)",
    ed_battery_ring: "Battery icon as a ring (off = square, like the other icons)",
    ed_car_ring: "Car icon as a ring (off = square, like the other icons)",
    ed_visual_layout: "Use visual layout (house photo instead of abstract wires)",
    ed_view: "View",
    ed_layout_classic: "Classic (corners and wires)",
    ed_layout_modern: "Modern (Rondo look)",
    ed_layout_mirror: "Reduced (smart mirror)",
    ed_classic_look: "Shapes and colours",
    ed_classic_look_original: "Original",
    ed_classic_look_rondo: "Like Rondo",
    ed_flow_view: "Energy flow",
    ed_flow_view_rings: "Energy flow with rings",
    ed_flow_view_bars: "Bars: source and usage",
    ed_flow_view_house: "House",
    ed_devices_style: "Devices",
    ed_devices_style_list: "List, biggest first",
    ed_devices_style_pie: "Donut",
    ed_devices_style_bars: "Bars per day",
    ed_chart_view: "Chart starts with",
    ed_chart_view_price: "Price",
    ed_chart_view_sun: "Solar",
    ed_chart_view_battery: "Battery",
    ed_chart_view_use: "Usage",
    ed_chart_view_all: "All combined",
    ed_devices_style_clock: "Day clock",
    ed_devices_style_flow: "Power flow",
    ed_wide_layout: "On wide screens",
    ed_wide_layout_auto: "Several columns",
    ed_wide_layout_off: "One column",
    ed_show_title: "Show icon and title (off for pop-ups with their own header)",
    ed_show_switches: "Show buttons for switching the view",
    ed_layout_help_classic: "The familiar layout. All settings below apply to it.",
    ed_layout_help_modern: "Energy flow, prices with best start times and devices. A view chosen in the card is remembered by the browser. For the house view, your own picture can be set below.",
    ed_layout_help_mirror: "Large figures, thin lines, no tiles.",
    ed_run_hours: "Run time (for the best start time)",
    ed_run_kwh: "Energy per run",
    ed_layout_kind: "Layout",
    ed_icon_shape: "Icon shape",
    ed_icon_shape_square: "Square (rounded)",
    ed_icon_shape_round: "Round (Bubble Card style)",
    ed_reduce_effects: "Reduce effects (no neon glow, no text shadow) – for weaker devices",
    ed_wire_style: "Flow line style",
    ed_wire_style_dashed: "Dashed (current)",
    ed_wire_style_neon: "Neon glow",
    ed_entities: "Entities",
    ed_home_note: "Home usage is calculated automatically: solar + grid + battery-discharge − battery-charge.",
    ed_solar_power: "Solar power (W)",
    ed_grid_power: "Grid / P1 power (W, + = import, − = export)",
    ed_battery_charge: "Battery charge (W)",
    ed_battery_discharge: "Battery discharge (W)",
    ed_battery_soc: "Battery SoC (%)",
    ed_price_tibber_service: "Fetch prices via the Tibber service (tibber.get_prices)",
    ed_price_tibber_service_note: "For Tibber setups where the sensor has no price-array attribute. Calls the tibber.get_prices service directly instead of using a price entity — requires the Tibber integration, no price entity needed. Uses the first Tibber home found.",
    ed_price_entity: "Price provider entity (€/kWh or your currency)",
    ed_gas_price_entity: "Gas price entity (€/m³) — optional",
    ed_price_history_entity: "Price sensor for past costs (optional, default: price of the energy dashboard)",
    ed_cars: "Cars",
    ed_add_car: "+ Add car",
    ed_car_note: "Each car gets its own name. The node appears when charging (or always with display zero on).",
    ed_no_cars: "No cars added yet.",
    ed_car_display: "Display with multiple cars",
    ed_car_scroll: "Auto-scroll (cycles automatically)",
    ed_car_merged: "Static (1 icon, info of all)",
    ed_car_interval: "Cycle interval",
    ed_car_name: "Name",
    ed_car_power: "Charge power (W)",
    ed_car_charging: "Charging status (on/off) — optional, shows a \"Guest car\" node if the charger is drawing power while this is off",
    ed_car_soc: "Car SoC (%) — optional",
    ed_remove_car: "Remove car",
    ed_price_window: "Price window",
    ed_hours_shown: "Hours shown",
    ed_start_point: "Chart start point",
    ed_start_midnight: "From midnight (days)",
    ed_start_now: "From now",
    ed_lookback_hours: "Hours to look back",
    ed_relative_hours: "Show hours-from-now row below the axis (now, 1, 2, 3…)",
    ed_day_marker: "Show new-day marker (\"tomorrow\") where the axis crosses midnight",
    ed_layout: "Layout",
    ed_layout_profile: "Price chart style",
    ed_layout_note: "A profile fixes the chart style and colors to match that provider's app. The manual price color scale below is only available for \"Default\".",
    ed_profile_default: "Default (bars, custom colors)",
    ed_profile_zonneplan: "Zonneplan (green bars)",
    ed_profile_tibber: "Tibber (smooth line, teal/orange)",
    ed_profile_frank: "Frank Energie (smooth orange line)",
    ed_profile_anwb: "ANWB (blue bars, current hour highlighted)",
    ed_profile_eneco: "Eneco (green/red at €0.30, rounded bars)",
    ed_chart_tabs: "Chart tabs",
    ed_chart_tabs_note: "When multiple chart tabs are available (price / solar / battery), automatically cycle through them.",
    ed_chart_auto_scroll: "Auto-scroll through tabs",
    ed_chart_scroll_interval: "Switch every",
    ed_colors: "Colors",
    ed_reset_colors: "Restore default colors",
    ed_color_solar: "Solar color",
    ed_color_battery: "Battery color",
    ed_color_grid: "Grid color",
    ed_color_car: "Car color",
    ed_color_home: "Home color",
    ed_price_scale: "Price color scale (price → color)",
    ed_price_scale_note: "Colors blend smoothly between points. Add points for a finer gradient.",
    ed_add_point: "+ Add point",
    ed_remove: "Remove",
    ed_language: "Language",
    ed_lang_auto: "Automatic (follow Home Assistant)",
    ed_flow: "Flow animation",
    ed_flow_speed: "Flow speed",
    ed_flow_max_power: "Full-speed power (W)",
    ed_flow_off_delay: "Turn off after (s)",
    tab_grid: "Grid",
    grid_import: "Import",
    grid_export: "Export",
    back_to_now: "Back to now",
    tab_devices: "Devices",
    grid_title: "Grid: import / export",
    battery_soc_title: "Battery state of charge",
    devices_title: "Devices",
    usage_title: "Usage",
    devices: "Devices",
    active: "active",
    range_1h: "1h",
    range_6h: "6h",
    range_today: "Today",
    range_24h: "24h",
    range_48h: "48h",
    range_7d: "7 days",
    dev_car: "Car",
    dev_wallbox: "Wallbox",
    dev_ac: "Air con",
    dev_heatpump: "Heat pump",
    dev_gardenpump: "Garden pump",
    dev_oven: "Oven",
    dev_hob: "Hob",
    dev_waterheater: "Water heater",
    dev_washer: "Washer",
    dev_dryer: "Dryer",
    dev_dishwasher: "Dishwasher",
    dev_pool: "Pool",
    dev_heater: "Immersion heater",
    dev_other: "Device",
    ed_cars: "Consumers / devices",
    ed_add_device: "+ Add",
    ed_car_note: "Cars and any other devices (air con, heat pump, oven …). They share the bottom-right spot and cycle (or are listed statically).",
    ed_no_cars: "No devices added yet.",
    ed_device_type: "Type",
    ed_device_icon: "Icon",
    ed_device_power: "Power (W)",
    ed_device_energy: "Energy (kWh) for the daily value — optional",
    ed_device_color: "Own color",
    ed_remove_car: "Remove device",
    ed_car_display: "Display with several devices",
    ed_color_car: "Color devices",
    ed_solar_position: "Arrangement",
    ed_solar_right: "Grid left, solar right",
    ed_solar_left: "Solar left, grid right (original)",
    ed_house_image: "Own house picture (image entity) — optional",
    ed_house_image_url: "…or enter a path/URL, e.g. /local/house.png or /media/house.png",
    ed_anchors: "Wire end points in the picture",
    ed_anchor_note: "With your own picture, set where the wires end (in % from the left and from the top).",
    ed_anchor_x: "from left",
    ed_anchor_y: "from top",
    ed_reset_anchors: "Reset",
    ed_daily: "Daily values (kWh)",
    ed_show_daily: "Show today's kWh with a direction arrow under the values",
    ed_daily_note: "By default the kWh are integrated from the power history since midnight. If you have energy sensors (kWh), pick them here and their daily values are used instead. Arrow towards the house = energy into the house.",
    ed_energy_solar: "Solar energy (kWh)",
    ed_energy_grid_import: "Grid import energy (kWh)",
    ed_energy_grid_export: "Grid export energy (kWh)",
    ed_energy_battery_charge: "Battery charged energy (kWh)",
    ed_energy_battery_discharge: "Battery discharged energy (kWh)",
    ed_actions: "Icon interaction",
    ed_tap_action: "Tap",
    ed_hold_action: "Long press",
    ed_action_graph: "Open matching chart",
    ed_action_more_info: "Entity details",
    ed_action_none: "Nothing",
    ed_history_range: "Default time span (history charts)",
    ed_color_grid_export: "Color export",
    ed_chart_tabs_note: "Cycle through the available tabs automatically. Pauses while you have picked a point in time with the slider.",
    day_in: "Today into the house",
    day_out: "Today out of the house",
    day_home: "Home usage today",
    ed_flow_min_power: "Hide line below",
    ed_flow_min_power_note: "Below this power a branch counts as off: its line is hidden and — unless display zero is on — an idle device disappears from the device row.",
    ed_car_row: "All at once (own row)",
    ed_car_scroll: "Cycle (switches automatically)",
    ed_car_merged: "Static (1 icon, all info)",
    ed_color_day_in: "Color daily value into house",
    ed_color_day_out: "Color daily value out of house",
    ed_price_minmax: "Mark daily highest and lowest price",
    ed_car_note: "Cars and any other devices. With \"All at once\" a devices hub (total) appears bottom-right and every device is shown below with its own line.",
    ed_src_grid: "Grid – power",
    ed_src_battery: "Battery – power",
    ed_src_grid_e: "Grid – daily value (optional)",
    ed_src_battery_e: "Battery – daily value (optional)",
    ed_src_single: "1 signed entity",
    ed_src_dual: "2 separate entities",
    ed_grid_single: "Grid power (W, + = import, − = export)",
    ed_grid_pos: "Grid import (W)",
    ed_grid_neg: "Grid export (W)",
    ed_grid_single_e: "Grid energy (kWh, + = import, − = export)",
    ed_grid_pos_e: "Grid import energy (kWh)",
    ed_grid_neg_e: "Grid export energy (kWh)",
    ed_grid_invert: "Invert sign (+ = export)",
    ed_battery_single: "Battery power (W, + = discharge, − = charge)",
    ed_battery_pos: "Battery discharge (W)",
    ed_battery_neg: "Battery charge (W)",
    ed_battery_single_e: "Battery energy (kWh, + = discharge, − = charge)",
    ed_battery_pos_e: "Battery discharged energy (kWh)",
    ed_battery_neg_e: "Battery charged energy (kWh)",
    ed_battery_invert: "Invert sign (+ = charge)",
    legend_hide: "Tap to hide",
    legend_show: "Tap to show",
    ed_own_icon: "Card's own icon",
    ed_house_scale: "House picture size",
    ed_house_label_pos: "Home text position",
    ed_house_label_left: "Left of the picture",
    ed_house_label_above: "Above the picture",
    ed_house_label_below: "Below the picture",
    ed_dev_show: "Display",
    ed_dev_show_default: "Follow display zero",
    ed_dev_show_always: "Always show",
    ed_dev_show_active: "Only when active",
    ed_dev_min_power: "Off below (empty = global)",
    forecast: "Forecast",
    forecast_today: "Forecast today",
    ed_forecast: "Solar forecast",
    ed_forecast_show: "Show forecast in the solar chart (dashed)",
    ed_forecast_node: "Show today's forecast (kWh) under the solar icon",
    ed_forecast_note: "Uses the same forecast as the Home Assistant energy dashboard (e.g. Forecast.Solar or Solcast). It must be configured there for your solar panels.",
    ed_forecast_sources: "Forecast sources for this card (with several systems tick only the matching one):",
    ed_price_axis_auto: "Fit axis to the price range (cut off the empty lower part, negative prices supported)",
    today: "Today",
    yesterday: "Yesterday",
    ed_price_costs: "Show electricity costs (grid import) – today, plus yesterday for windows over 24 h",
    cost_today: "Electricity costs today (grid import)",
    ed_home_costs: "Show today's electricity costs under \"Home\"",
    ed_house_upload: "Upload picture",
    ed_house_media: "…or pick from the media folder",
    ed_house_image_note: "Pictures in config/www are reachable as /local/…, pictures in the media folder as /media/… (the card fetches a valid signed link automatically).",
    costs: "Costs",
    dsel_day: "Day",
    dsel_week: "Week",
    dsel_month: "Month",
    dsel_year: "Year",
    dsel_range: "Range",
    ed_date_selection: "Date selection",
    ed_date_sel_auto: "Follow HA energy date selection",
    ed_date_sel_card: "Own bar in the card",
    ed_date_sel_none: "None (always today)",
    ed_date_selection_note: "With another day or range the card shows the kWh and costs of that period and the charts follow. For past periods current values and animations are hidden. 'HA energy date selection' uses the 'Energy date selection' card on the same dashboard.",
    ed_import_energy: "Import from energy dashboard",
    ed_import_none: "No individual devices are configured in the energy dashboard.",
    ed_import_done: "{n} device(s) imported – please check type, icon and power sensor.",
    ed_import_nothing: "All devices from the energy dashboard are already present.",
    view_line: "Line (power)",
    view_bars: "Bars (kWh, stacked)",
    view_rank: "Ranking",
    view_donut: "Donut (shares)",
    view_sankey: "Energy flow",
    untracked: "Untracked",
    total: "Total",
    ed_devices_view: "Default view of the devices chart",
    self_consumption: "Self-consumption",
    autarky: "Self-sufficiency",
    self_consumption_hint: "Share of solar energy used yourself instead of exported",
    autarky_hint: "Share of the home consumption not taken from the grid",
    ed_show_ratios: "Show self-consumption and self-sufficiency",
    dev_collapse: "Collapse",
    dev_show_all: "Show {n} devices",
    dev_show_more: "Show {n} more",
    ed_dev_collapse: "Device row",
    ed_dev_collapse_expanded: "Always expanded",
    ed_dev_collapse_collapsed: "Always collapsed",
    ed_dev_collapse_top: "Only the biggest consumers",
    ed_dev_top_n: "Number of biggest consumers",
    ed_device_colors: "Device colours",
    ed_device_colors_energy: "Same as energy dashboard",
    ed_device_colors_auto: "Automatic (maximum contrast)",
    pv_direct: "Solar",
    batt_discharge: "Battery discharge",
    batt_charge: "Battery charge",
    ed_usage_view: "Default view of the usage chart",
    view_usage_line: "Line (power)",
    view_usage_bars: "Bars (kWh, like energy dashboard)",
  },
  nl: {
    solar: "Solar",
    home: "Huis",
    grid: "Net",
    battery: "Accu",
    car: "Auto",
    guest_car: "Gastauto",
    import: "import",
    export: "export",
    charging: "laden",
    discharging: "ontladen",
    price_title: "Tarieven",
    solar_today: "Solar vandaag",
    battery_today: "Accu SoC vandaag",
    now: "Nu",
    tomorrow: "morgen",
    tab_price: "Prijs",
    tab_solar: "Solar",
    tab_battery: "Accu",
    tab_usage: "Verbruik",
    usage_title: "Verbruik (laatste uur)",
    history_loading: "Historie laden…",
    history_none: "Geen historie beschikbaar.",
    ed_display: "Weergave",
    ed_show_flow: "Flow tonen",
    ed_show_price: "Grafieken tonen",
    ed_display_zero: "Lege takken tonen (display zero)",
    ed_battery_ring: "Accu-icoon als cirkel (uit = vierkant, zoals de andere iconen)",
    ed_car_ring: "Auto-icoon als cirkel (uit = vierkant, zoals de andere iconen)",
    ed_visual_layout: "Gebruik visuele weergave (huisfoto in plaats van abstracte lijnen)",
    ed_view: "Weergave",
    ed_layout_classic: "Klassiek (hoeken en lijnen)",
    ed_layout_modern: "Modern (Rondo-stijl)",
    ed_layout_mirror: "Gereduceerd (smart mirror)",
    ed_classic_look: "Vormen en kleuren",
    ed_classic_look_original: "Origineel",
    ed_classic_look_rondo: "Zoals Rondo",
    ed_flow_view: "Energiestroom",
    ed_flow_view_rings: "Energiestroom met ringen",
    ed_flow_view_bars: "Balken: herkomst en gebruik",
    ed_flow_view_house: "Huis",
    ed_devices_style: "Apparaten",
    ed_devices_style_list: "Lijst, grootste eerst",
    ed_devices_style_pie: "Ring",
    ed_devices_style_bars: "Balken per dag",
    ed_chart_view: "Grafiek begint met",
    ed_chart_view_price: "Prijs",
    ed_chart_view_sun: "Zon",
    ed_chart_view_battery: "Accu",
    ed_chart_view_use: "Verbruik",
    ed_chart_view_all: "Alles samen",
    ed_devices_style_clock: "Dagklok",
    ed_devices_style_flow: "Stroomverdeling",
    ed_wide_layout: "Op brede schermen",
    ed_wide_layout_auto: "Meerdere kolommen",
    ed_wide_layout_off: "Eén kolom",
    ed_show_title: "Pictogram en titel tonen (uit bij pop-ups met eigen kop)",
    ed_show_switches: "Knoppen voor de weergave tonen",
    ed_layout_help_classic: "De vertrouwde indeling. Alle instellingen hieronder gelden daarvoor.",
    ed_layout_help_modern: "Energiestroom, prijzen met beste starttijd en apparaten. De browser onthoudt de in de kaart gekozen weergave. Voor het huis kan hieronder een eigen afbeelding worden gekozen.",
    ed_layout_help_mirror: "Grote cijfers, dunne lijnen, geen tegels.",
    ed_run_hours: "Looptijd (voor de beste starttijd)",
    ed_run_kwh: "Energie per beurt",
    ed_layout_kind: "Indeling",
    ed_icon_shape: "Vorm van de iconen",
    ed_icon_shape_square: "Vierkant (afgerond)",
    ed_icon_shape_round: "Rond (Bubble Card-stijl)",
    ed_reduce_effects: "Effecten beperken (geen neon-gloed / tekstschaduw) — voor toestellen met een zwakkere GPU",
    ed_wire_style: "Stijl flow-lijnen",
    ed_wire_style_dashed: "Gestippeld (huidig)",
    ed_wire_style_neon: "Neon-gloed",
    ed_entities: "Entiteiten",
    ed_home_note: "Huisverbruik wordt automatisch berekend: solar + net + accu-ontladen − accu-laden.",
    ed_solar_power: "Solar vermogen (W)",
    ed_grid_power: "Net / P1 vermogen (W, + = import, − = export)",
    ed_battery_charge: "Accu laden (W)",
    ed_battery_discharge: "Accu ontladen (W)",
    ed_battery_soc: "Accu SoC (%)",
    ed_price_tibber_service: "Prijzen ophalen via de Tibber-service (tibber.get_prices)",
    ed_price_tibber_service_note: "Voor Tibber-opstellingen waarbij de sensor geen prijs-array-attribuut heeft. Roept de service tibber.get_prices rechtstreeks aan in plaats van een prijs-entiteit te gebruiken — vereist de Tibber-integratie, geen prijs-entiteit nodig. Gebruikt het eerste gevonden Tibber-huis.",
    ed_price_entity: "Prijs energieleverancier (€/kWh)",
    ed_gas_price_entity: "Gasprijs entiteit (€/m³) — optioneel",
    ed_price_history_entity: "Prijssensor voor kosten uit het verleden (optioneel, standaard: prijs van het energiedashboard)",
    ed_cars: "Auto's",
    ed_add_car: "+ Auto toevoegen",
    ed_car_note: "Elke auto krijgt een eigen naam. De node verschijnt bij laden (of altijd met display zero aan).",
    ed_no_cars: "Nog geen auto's toegevoegd.",
    ed_car_display: "Weergave bij meerdere auto's",
    ed_car_scroll: "Auto-scroll (wisselt vanzelf)",
    ed_car_merged: "Statisch (1 icoon, beide info)",
    ed_car_interval: "Wisselinterval",
    ed_car_name: "Naam",
    ed_car_power: "Laadvermogen (W)",
    ed_car_charging: "Laadstatus (aan/uit) — optioneel, toont een \"Gastauto\"-node als de lader vermogen trekt terwijl dit uit staat",
    ed_car_soc: "Auto SoC (%) — optioneel",
    ed_remove_car: "Verwijder auto",
    ed_price_window: "Prijsvenster",
    ed_hours_shown: "Uren tonen",
    ed_start_point: "Startpunt grafiek",
    ed_start_midnight: "Vanaf middernacht (dagen)",
    ed_start_now: "Vanaf nu",
    ed_lookback_hours: "Uren terugkijken",
    ed_relative_hours: "Toon uren-vanaf-nu rij onder de as (nu, 1, 2, 3…)",
    ed_day_marker: "Toon nieuwe-dag-lijntje (\"morgen\") waar de as middernacht kruist",
    ed_layout: "Layout",
    ed_layout_profile: "Stijl prijsgrafiek",
    ed_layout_note: "Een profiel zet de grafiekstijl en kleuren vast, passend bij de app van die leverancier. De handmatige prijs-kleurschaal hieronder is alleen beschikbaar bij \"Standaard\".",
    ed_profile_default: "Standaard (staven, eigen kleuren)",
    ed_profile_zonneplan: "Zonneplan (groene staven)",
    ed_profile_tibber: "Tibber (vloeiende lijn, teal/oranje)",
    ed_profile_frank: "Frank Energie (vloeiende oranje lijn)",
    ed_profile_anwb: "ANWB (blauwe staven, huidig uur licht)",
    ed_profile_eneco: "Eneco (groen/rood bij €0,30, afgeronde staven)",
    ed_chart_tabs: "Grafiektabs",
    ed_chart_tabs_note: "Wissel automatisch tussen de beschikbare tabbladen (prijs / solar / accu) als er meerdere zijn.",
    ed_chart_auto_scroll: "Automatisch wisselen tussen tabs",
    ed_chart_scroll_interval: "Wissel elke",
    ed_colors: "Kleuren",
    ed_reset_colors: "Standaardkleuren herstellen",
    ed_color_solar: "Kleur solar",
    ed_color_battery: "Kleur accu",
    ed_color_grid: "Kleur net",
    ed_color_car: "Kleur auto",
    ed_color_home: "Kleur huis",
    ed_price_scale: "Prijs-kleurschaal (€/kWh → kleur)",
    ed_price_scale_note: "Kleuren lopen vloeiend over tussen de punten. Voeg punten toe voor een fijnere overgang.",
    ed_add_point: "+ Punt toevoegen",
    ed_remove: "Verwijder",
    ed_language: "Taal",
    ed_lang_auto: "Automatisch (volg Home Assistant)",
    ed_flow: "Flow-animatie",
    ed_flow_speed: "Flow-snelheid",
    ed_flow_max_power: "Vermogen voor topsnelheid (W)",
    ed_flow_off_delay: "Uitschakelen na (s)",
  },
  de: {
    solar: "Solar",
    home: "Haus",
    grid: "Netz",
    battery: "Akku",
    car: "Auto",
    guest_car: "Gastfahrzeug",
    import: "Import",
    export: "Export",
    charging: "laden",
    discharging: "entladen",
    price_title: "Tarife",
    solar_today: "Solar heute",
    battery_today: "Akku SoC heute",
    now: "Jetzt",
    tomorrow: "morgen",
    tab_price: "Preis",
    tab_solar: "Solar",
    tab_battery: "Akku",
    tab_usage: "Verbrauch",
    usage_title: "Verbrauch (letzte Stunde)",
    history_loading: "Verlauf wird geladen…",
    history_none: "Kein Verlauf verfügbar.",
    ed_display: "Anzeige",
    ed_show_flow: "Fluss anzeigen",
    ed_show_price: "Diagramme anzeigen",
    ed_display_zero: "Leere Zweige anzeigen (display zero)",
    ed_battery_ring: "Akku-Symbol als Ring (aus = quadratisch, wie die anderen Symbole)",
    ed_car_ring: "Auto-Symbol als Ring (aus = quadratisch, wie die anderen Symbole)",
    ed_visual_layout: "Visuelle Ansicht verwenden (Hausfoto statt abstrakter Linien)",
    ed_view: "Ansicht",
    ed_layout_classic: "Klassisch (Ecken und Leitungen)",
    ed_layout_modern: "Modern (Rondo-Stil)",
    ed_layout_mirror: "Reduziert (Smart Mirror)",
    ed_classic_look: "Formen und Farben",
    ed_classic_look_original: "Original",
    ed_classic_look_rondo: "Wie Rondo",
    ed_flow_view: "Energiefluss",
    ed_flow_view_rings: "Energiefluss mit Ringen",
    ed_flow_view_bars: "Balken: Herkunft und Verwendung",
    ed_flow_view_house: "Haus",
    ed_devices_style: "Geräte",
    ed_devices_style_list: "Liste, größter Verbrauch zuerst",
    ed_devices_style_pie: "Torte",
    ed_devices_style_bars: "Balken je Tag",
    ed_chart_view: "Diagramm beginnt mit",
    ed_chart_view_price: "Preis",
    ed_chart_view_sun: "Sonne",
    ed_chart_view_battery: "Akku",
    ed_chart_view_use: "Verbrauch",
    ed_chart_view_all: "Kombi (alles)",
    ed_devices_style_clock: "Tagesuhr",
    ed_devices_style_flow: "Stromfluss",
    ed_wide_layout: "Auf breiten Bildschirmen",
    ed_wide_layout_auto: "Mehrere Spalten",
    ed_wide_layout_off: "Eine Spalte",
    ed_show_title: "Symbol und Titel zeigen (aus bei Pop-ups mit eigener Kopfzeile)",
    ed_show_switches: "Knöpfe zum Umschalten der Ansicht zeigen",
    ed_layout_help_classic: "Der bisherige Aufbau. Alle Einstellungen darunter gelden dafür.",
    ed_layout_help_modern: "Energiefluss, Preis mit bester Startzeit und Geräte. Eine in der Karte gewählte Ansicht merkt sich der Browser. Für das Haus kannst du weiter unten ein eigenes Bild wählen.",
    ed_layout_help_mirror: "Große Zahlen, dünne Linien, keine Kacheln.",
    ed_run_hours: "Laufzeit (für die beste Startzeit)",
    ed_run_kwh: "Energie je Lauf",
    ed_layout_kind: "Aufbau",
    ed_icon_shape: "Form der Symbole",
    ed_icon_shape_square: "Eckig (abgerundet)",
    ed_icon_shape_round: "Rund (Bubble-Card-Stil)",
    ed_reduce_effects: "Effekte reduzieren (kein Neon-Leuchten, kein Textschatten) – für schwächere Geräte",
    ed_wire_style: "Stil der Flusslinien",
    ed_wire_style_dashed: "Gestrichelt (aktuell)",
    ed_wire_style_neon: "Neon-Leuchten",
    ed_entities: "Entitäten",
    ed_home_note: "Hausverbrauch wird automatisch berechnet: Solar + Netz + Akku-Entladung − Akku-Ladung.",
    ed_solar_power: "Solar-Leistung (W)",
    ed_grid_power: "Netz / P1 Leistung (W, + = Import, − = Export)",
    ed_battery_charge: "Akku laden (W)",
    ed_battery_discharge: "Akku entladen (W)",
    ed_battery_soc: "Akku SoC (%)",
    ed_price_tibber_service: "Preise über den Tibber-Dienst abrufen (tibber.get_prices)",
    ed_price_tibber_service_note: "Für Tibber-Konfigurationen, bei denen der Sensor kein Preis-Array-Attribut hat. Ruft den Dienst tibber.get_prices direkt auf, statt eine Preis-Entität zu verwenden — erfordert die Tibber-Integration, keine Preis-Entität nötig. Verwendet das erste gefundene Tibber-Zuhause.",
    ed_price_entity: "Preis-Anbieter Entität (€/kWh)",
    ed_gas_price_entity: "Gaspreis-Entität (€/m³) — optional",
    ed_price_history_entity: "Preis-Sensor für vergangene Kosten (optional, Standard: Preis aus dem Energie-Dashboard)",
    ed_cars: "Autos",
    ed_add_car: "+ Auto hinzufügen",
    ed_car_note: "Jedes Auto erhält einen eigenen Namen. Der Knoten erscheint beim Laden (oder immer mit display zero).",
    ed_no_cars: "Noch keine Autos hinzugefügt.",
    ed_car_display: "Anzeige bei mehreren Autos",
    ed_car_scroll: "Auto-Scroll (wechselt automatisch)",
    ed_car_merged: "Statisch (1 Icon, alle Infos)",
    ed_car_interval: "Wechselintervall",
    ed_car_name: "Name",
    ed_car_power: "Ladeleistung (W)",
    ed_car_charging: "Ladestatus (ein/aus) — optional, zeigt einen \"Gastfahrzeug\"-Knoten, wenn die Ladestation Leistung zieht, während dies aus ist",
    ed_car_soc: "Auto SoC (%) — optional",
    ed_remove_car: "Auto entfernen",
    ed_price_window: "Preisfenster",
    ed_hours_shown: "Stunden anzeigen",
    ed_start_point: "Startpunkt Diagramm",
    ed_start_midnight: "Ab Mitternacht (Tage)",
    ed_start_now: "Ab jetzt",
    ed_lookback_hours: "Stunden zurückblicken",
    ed_relative_hours: "Zeile „Stunden ab jetzt“ unter der Achse anzeigen (jetzt, 1, 2, 3…)",
    ed_day_marker: "Neuer-Tag-Markierung (\"morgen\") anzeigen, wo die Achse Mitternacht kreuzt",
    ed_layout: "Layout",
    ed_layout_profile: "Preisdiagramm-Stil",
    ed_layout_note: "Ein Profil legt den Diagrammstil und die Farben fest, passend zur App dieses Anbieters. Die manuelle Preis-Farbskala unten ist nur bei \"Standard\" verfügbar.",
    ed_profile_default: "Standard (Balken, eigene Farben)",
    ed_profile_zonneplan: "Zonneplan (grüne Balken)",
    ed_profile_tibber: "Tibber (weiche Linie, Türkis/Orange)",
    ed_profile_frank: "Frank Energie (weiche orange Linie)",
    ed_profile_anwb: "ANWB (blaue Balken, aktuelle Stunde hervorgehoben)",
    ed_profile_eneco: "Eneco (Grün/Rot bei 0,30 €, abgerundete Balken)",
    ed_chart_tabs: "Diagramm-Tabs",
    ed_chart_tabs_note: "Automatisch zwischen den verfügbaren Tabs wechseln (Preis / Solar / Akku), wenn mehrere vorhanden sind.",
    ed_chart_auto_scroll: "Automatisch durch Tabs wechseln",
    ed_chart_scroll_interval: "Wechseln alle",
    ed_colors: "Farben",
    ed_reset_colors: "Standardfarben wiederherstellen",
    ed_color_solar: "Farbe Solar",
    ed_color_battery: "Farbe Akku",
    ed_color_grid: "Farbe Netz",
    ed_color_car: "Farbe Auto",
    ed_color_home: "Farbe Haus",
    ed_price_scale: "Preis-Farbskala (Preis → Farbe)",
    ed_price_scale_note: "Farben gehen fließend zwischen den Punkten über. Punkte hinzufügen für einen feineren Verlauf.",
    ed_add_point: "+ Punkt hinzufügen",
    ed_remove: "Entfernen",
    ed_language: "Sprache",
    ed_lang_auto: "Automatisch (Home Assistant folgen)",
    ed_flow: "Fluss-Animation",
    ed_flow_speed: "Fluss-Geschwindigkeit",
    ed_flow_max_power: "Leistung für Höchstgeschwindigkeit (W)",
    ed_flow_off_delay: "Ausschalten nach (s)",
    tab_grid: "Netz",
    grid_import: "Bezug",
    grid_export: "Einspeisung",
    back_to_now: "Zurück zu jetzt",
    tab_devices: "Geräte",
    grid_title: "Netz: Bezug / Einspeisung",
    battery_soc_title: "Akku Ladestand",
    devices_title: "Geräte",
    usage_title: "Verbrauch",
    devices: "Geräte",
    active: "aktiv",
    range_1h: "1h",
    range_6h: "6h",
    range_today: "Heute",
    range_24h: "24h",
    range_48h: "48h",
    range_7d: "7 Tage",
    dev_car: "Auto",
    dev_wallbox: "Wallbox",
    dev_ac: "Klima",
    dev_heatpump: "Wärmepumpe",
    dev_gardenpump: "Gartenpumpe",
    dev_oven: "Backofen",
    dev_hob: "Kochfeld",
    dev_waterheater: "Durchlauferhitzer",
    dev_washer: "Waschmaschine",
    dev_dryer: "Trockner",
    dev_dishwasher: "Spülmaschine",
    dev_pool: "Pool",
    dev_heater: "Heizstab",
    dev_other: "Gerät",
    ed_cars: "Verbraucher / Geräte",
    ed_add_device: "+ Hinzufügen",
    ed_car_note: "Autos und beliebige andere Geräte (Klima, Wärmepumpe, Backofen …). Alle teilen sich den Platz unten rechts und wechseln sich ab (oder werden statisch untereinander angezeigt).",
    ed_no_cars: "Noch keine Geräte hinzugefügt.",
    ed_device_type: "Typ",
    ed_device_icon: "Symbol",
    ed_device_power: "Leistung (W)",
    ed_device_energy: "Energie (kWh) für Tageswert — optional",
    ed_device_color: "Eigene Farbe",
    ed_remove_car: "Gerät entfernen",
    ed_car_display: "Anzeige bei mehreren Geräten",
    ed_color_car: "Farbe Geräte",
    ed_solar_position: "Anordnung",
    ed_solar_right: "Netz links, Solar rechts",
    ed_solar_left: "Solar links, Netz rechts (wie Original)",
    ed_house_image: "Eigenes Hausbild (Bild-Entität) — optional",
    ed_house_image_url: "…oder Pfad/URL eingeben, z. B. /local/haus.png oder /media/haus.png",
    ed_anchors: "Linien-Endpunkte im Bild",
    ed_anchor_note: "Bei einem eigenen Bild hier einstellen, wo die Linien im Bild enden (in % von links und von oben).",
    ed_anchor_x: "von links",
    ed_anchor_y: "von oben",
    ed_reset_anchors: "Zurücksetzen",
    ed_daily: "Tageswerte (kWh)",
    ed_show_daily: "Heutige kWh mit Richtungspfeil unter den Werten anzeigen",
    ed_daily_note: "Ohne weitere Angabe werden die kWh aus dem Leistungsverlauf seit Mitternacht berechnet. Wenn du Energie-Sensoren (kWh, z. B. vom Zähler) hast, kannst du sie hier wählen – dann werden deren Tageswerte genutzt. Pfeil zum Haus = Energie ins Haus, Pfeil vom Haus weg = Energie aus dem Haus.",
    ed_energy_solar: "Solar Energie (kWh)",
    ed_energy_grid_import: "Netzbezug Energie (kWh)",
    ed_energy_grid_export: "Einspeisung Energie (kWh)",
    ed_energy_battery_charge: "Akku geladen Energie (kWh)",
    ed_energy_battery_discharge: "Akku entladen Energie (kWh)",
    ed_actions: "Bedienung der Symbole",
    ed_tap_action: "Antippen",
    ed_hold_action: "Lange drücken",
    ed_action_graph: "Passendes Diagramm öffnen",
    ed_action_more_info: "Detailansicht der Entität",
    ed_action_none: "Nichts",
    ed_history_range: "Standard-Zeitspanne (Verlaufsdiagramme)",
    ed_color_grid_export: "Farbe Einspeisung",
    ed_chart_tabs_note: "Automatisch zwischen den verfügbaren Tabs wechseln (Preis / Solar / Netz / Akku / Verbrauch / Geräte). Hält an, solange du mit dem Schieberegler einen Zeitpunkt ausgewählt hast.",
    day_in: "Heute ins Haus",
    day_out: "Heute aus dem Haus",
    day_home: "Hausverbrauch heute",
    ed_flow_min_power: "Linie ausblenden unter",
    ed_flow_min_power_note: "Unter dieser Leistung gilt ein Strang als „aus“: die Linie wird ausgeblendet und – wenn „Leere Zweige anzeigen“ aus ist – verschwindet ein inaktives Gerät aus der Geräte-Zeile.",
    ed_car_row: "Alle gleichzeitig (eigene Zeile)",
    ed_car_scroll: "Abwechselnd (wechselt automatisch)",
    ed_car_merged: "Statisch (1 Symbol, alle Infos)",
    ed_color_day_in: "Farbe Tageswert ins Haus",
    ed_color_day_out: "Farbe Tageswert aus dem Haus",
    ed_price_minmax: "Tageshöchst- und Tagestiefstpreis einzeichnen",
    ed_car_note: "Autos und beliebige andere Geräte (Klima, Wärmepumpe, Backofen …). Bei „Alle gleichzeitig“ erscheint unten rechts ein Geräte-Knoten mit der Summe und darunter jedes Gerät mit eigener Linie.",
    ed_src_grid: "Netz – Leistung",
    ed_src_battery: "Akku – Leistung",
    ed_src_grid_e: "Netz – Tageswert (optional)",
    ed_src_battery_e: "Akku – Tageswert (optional)",
    ed_src_single: "1 Entität mit Vorzeichen",
    ed_src_dual: "2 getrennte Entitäten",
    ed_grid_single: "Netz-Leistung (W, + = Bezug, − = Einspeisung)",
    ed_grid_pos: "Netzbezug (W)",
    ed_grid_neg: "Einspeisung (W)",
    ed_grid_single_e: "Netz Energie (kWh, + = Bezug, − = Einspeisung)",
    ed_grid_pos_e: "Netzbezug Energie (kWh)",
    ed_grid_neg_e: "Einspeisung Energie (kWh)",
    ed_grid_invert: "Vorzeichen umkehren (+ = Einspeisung)",
    ed_battery_single: "Akku-Leistung (W, + = Entladen, − = Laden)",
    ed_battery_pos: "Akku entladen (W)",
    ed_battery_neg: "Akku laden (W)",
    ed_battery_single_e: "Akku Energie (kWh, + = Entladen, − = Laden)",
    ed_battery_pos_e: "Akku entladen Energie (kWh)",
    ed_battery_neg_e: "Akku geladen Energie (kWh)",
    ed_battery_invert: "Vorzeichen umkehren (+ = Laden)",
    legend_hide: "Antippen zum Ausblenden",
    legend_show: "Antippen zum Einblenden",
    ed_own_icon: "Eigenes Symbol der Karte",
    ed_house_scale: "Größe Hausbild",
    ed_house_label_pos: "Position Haus-Text",
    ed_house_label_left: "Links neben dem Bild",
    ed_house_label_above: "Über dem Bild",
    ed_house_label_below: "Unter dem Bild",
    ed_dev_show: "Anzeige",
    ed_dev_show_default: "Wie „Leere Zweige anzeigen“",
    ed_dev_show_always: "Immer anzeigen",
    ed_dev_show_active: "Nur wenn aktiv",
    ed_dev_min_power: "Aus unter (leer = global)",
    forecast: "Prognose",
    forecast_today: "Prognose heute",
    ed_forecast: "Solarprognose",
    ed_forecast_show: "Prognose im Solar-Diagramm anzeigen (gestrichelt)",
    ed_forecast_node: "Prognose heute (kWh) unter dem Solar-Symbol anzeigen",
    ed_forecast_note: "Nutzt dieselbe Prognose wie das Energie-Dashboard von Home Assistant (z. B. Forecast.Solar oder Solcast). Sie muss dort unter Einstellungen → Dashboards → Energie bei der Solaranlage eingetragen sein.",
    ed_forecast_sources: "Prognose-Quellen für diese Karte (bei mehreren Anlagen nur die passende anhaken):",
    ed_price_axis_auto: "Skala an Preisspanne anpassen (unterer Bereich abgeschnitten, negative Preise möglich)",
    today: "Heute",
    yesterday: "Gestern",
    ed_price_costs: "Stromkosten (Netzbezug) anzeigen – heute, bei mehr als 24 h auch gestern",
    cost_today: "Stromkosten heute (Netzbezug)",
    ed_home_costs: "Heutige Stromkosten unter „Haus“ anzeigen",
    ed_house_upload: "Bild hochladen",
    ed_house_media: "…oder aus dem Medien-Ordner wählen",
    ed_house_image_note: "Bilder in config/www erreichst du mit /local/…, Bilder im Medien-Ordner mit /media/… (die Karte holt sich dafür automatisch einen gültigen Link).",
    costs: "Kosten",
    dsel_day: "Tag",
    dsel_week: "Woche",
    dsel_month: "Monat",
    dsel_year: "Jahr",
    dsel_range: "Zeitraum",
    ed_date_selection: "Datumsauswahl",
    ed_date_sel_auto: "HA-Datumsauswahl (Energie) folgen",
    ed_date_sel_card: "Eigene Leiste in der Karte",
    ed_date_sel_none: "Keine (immer heute)",
    ed_date_selection_note: "Bei einem anderen Tag oder Zeitraum zeigt die Karte die kWh und Kosten dieses Zeitraums, die Diagramme folgen. Liegt der Zeitraum in der Vergangenheit, werden aktuelle Werte und Animationen ausgeblendet. „HA-Datumsauswahl“ nutzt die Karte „Energie-Datumsauswahl“ auf demselben Dashboard.",
    ed_import_energy: "Aus Energie-Dashboard importieren",
    ed_import_none: "Im Energie-Dashboard sind keine einzelnen Geräte eingetragen.",
    ed_import_done: "{n} Gerät(e) importiert – Typ, Symbol und Leistungssensor bitte prüfen.",
    ed_import_nothing: "Alle Geräte aus dem Energie-Dashboard sind bereits vorhanden.",
    view_line: "Linie (Leistung)",
    view_bars: "Balken (kWh, gestapelt)",
    view_rank: "Rangliste",
    view_donut: "Ring (Anteile)",
    view_sankey: "Energiefluss",
    untracked: "Nicht erfasst",
    total: "Gesamt",
    ed_devices_view: "Standard-Ansicht Geräte-Diagramm",
    self_consumption: "PV-Eigenverbrauch",
    autarky: "Autarkiegrad",
    self_consumption_hint: "Anteil des Solarstroms, der selbst genutzt statt eingespeist wurde",
    autarky_hint: "Anteil des Hausverbrauchs, der nicht aus dem Netz kam",
    ed_show_ratios: "PV-Eigenverbrauch und Autarkiegrad anzeigen",
    dev_collapse: "Einklappen",
    dev_show_all: "{n} Geräte anzeigen",
    dev_show_more: "{n} weitere anzeigen",
    ed_dev_collapse: "Geräte-Zeile",
    ed_dev_collapse_expanded: "Immer ausgeklappt",
    ed_dev_collapse_collapsed: "Immer eingeklappt",
    ed_dev_collapse_top: "Nur die größten Verbraucher",
    ed_dev_top_n: "Anzahl größte Verbraucher",
    ed_device_colors: "Gerätefarben",
    ed_device_colors_energy: "Wie im Energie-Dashboard",
    ed_device_colors_auto: "Automatisch (maximaler Kontrast)",
    pv_direct: "PV",
    batt_discharge: "Akku-Entladung",
    batt_charge: "Akku-Aufladung",
    ed_usage_view: "Standard-Ansicht Verbrauchs-Diagramm",
    view_usage_line: "Linie (Leistung)",
    view_usage_bars: "Balken (kWh, wie Energie-Dashboard)",
  },
};

// Resolve language: explicit config override > HA language > 'en'
function resolveLang(configLang, hass) {
  const supported = ["nl", "en", "de"];
  if (configLang && configLang !== "auto" && supported.includes(configLang)) return configLang;
  const haLang = (hass?.language || hass?.locale?.language || "en").slice(0, 2).toLowerCase();
  return supported.includes(haLang) ? haLang : "en";
}

function t(lang, key) {
  const table = TRANSLATIONS[lang] || TRANSLATIONS.en;
  return table[key] ?? TRANSLATIONS.en[key] ?? key;
}

const SUPPORTED_LANGS = ["nl", "en", "de"];

// ---- src/assets/visual-house.js ----
const VISUAL_HOUSE_IMAGE = "data:image/webp;base64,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";

// ---- src/modern.js ----


// ---------------------------------------------------------------------------------------
// Second layout of the card ("modern"), drawn in the look of the Rondo tiles, plus the
// reduced "mirror" layout. Everything here only draws; the data (live values, daily kWh,
// prices, statistics) comes from the methods of the card itself. The methods are mixed into
// the card's prototype, all of them start with _m.
// ---------------------------------------------------------------------------------------
const MODERN = (() => {
  const HOUR = 3600000, DAY = 86400000, STORE = "efp-view";
  const TXT = {
    de: {
      title: "Strom", overview: "Übersicht", price: "Preis", rings: "Energiefluss", bars: "Balken", house: "Haus", list: "Liste", clock: "Tagesuhr", flow: "Stromfluss", sun: "Sonne", grid: "Netz", feed: "Einspeisung", import: "Bezug", home: "Haus", battery: "Akku", devices: "Geräte",
      loads: "lädt", supplies: "liefert", origin: "Herkunft", use: "Verwendung", costs: "Kosten", autarky: "Autarkie", self: "Eigenverbrauch", preview: "Vorschau", today: "Heute", week: "7 Tage", date: "Datum", now: "Jetzt", total: "Gesamt", open: "noch offen", tomorrow: "morgen", cheap: "günstig",
      priceNow: "Strompreis jetzt", start: "Empfehlungen", startNow: "jetzt starten", cheapest: "günstigste Zeit", saves: "spart {0} €", little: "später kaum günstiger", from: "ab {0}", yesterday: "Gestern", avg: "Schnitt heute", all: "Alle {0} anzeigen", less: "Weniger", untracked: "Nicht erfasst", history: "Verlauf", share: "Anteil", right: "gerade", back: "Zurück", hours: "Std.",
      cheapNow: "Günstig", midNow: "Mittel", dearNow: "Teuer", until: "ab {0} teurer", later: "ab {0} günstiger", stay: "bleibt vorerst so", noData: "Noch keine Daten", loading: "Wird geladen …", noPrice: "Kein Strompreis eingerichtet", noPlan: "Lege im Editor bei einem Gerät Laufzeit und kWh fest, dann steht hier die beste Startzeit.", charge: "Akku lädt", period: "Zeitraum", pick: "Zeitpunkt wählen", design: "Ansicht",
      sSun: "Die Sonne deckt gerade {0} %.", sBat: "Der Akku liefert {0}.", sGrid: "Aus dem Netz kommen {0}", sFor: " für {0} ct.", sOut: "{0} gehen ins Netz.", sNight: "Gerade kommt alles aus dem Netz.", kids: "ohne {0}",
      useT: "Verbrauch", tomorrowL: "Morgen", combined: "Kombi", forecast: "Prognose", till: "bis {0}", made: "erzeugt", restDay: "kommt heute noch", fcTom: "Prognose morgen", level: "Ladestand", charged: "geladen", supplied: "entnommen", fromGrid: "aus dem Netz", own: "eigener Strom", pie: "Torte", perDay: "Balken je Tag", fromNow: "ab jetzt", sunRest: "Sonne bringt noch {0} kWh", useIt: "jetzt nutzen", keepIt: "Strom aufheben", dearFrom: "teuer ab {0}", dearTill: "teuer bis {0}",
    },
    en: {
      title: "Electricity", overview: "Overview", price: "Price", rings: "Energy flow", bars: "Bars", house: "House", list: "List", clock: "Day clock", flow: "Power flow", sun: "Solar", grid: "Grid", feed: "Feed-in", import: "Import", home: "Home", battery: "Battery", devices: "Devices",
      loads: "charging", supplies: "supplying", origin: "Source", use: "Usage", costs: "Costs", autarky: "Self-sufficiency", self: "Self-consumption", preview: "Outlook", today: "Today", week: "7 days", date: "Date", now: "Now", total: "Total", open: "to come", tomorrow: "tomorrow", cheap: "cheap",
      priceNow: "Price now", start: "Recommendations", startNow: "start now", cheapest: "cheapest time", saves: "saves € {0}", little: "hardly cheaper later", from: "from {0}", yesterday: "Yesterday", avg: "Average today", all: "Show all {0}", less: "Less", untracked: "Untracked", history: "History", share: "Share", right: "now", back: "Back", hours: "h",
      cheapNow: "Cheap", midNow: "Medium", dearNow: "Expensive", until: "more expensive from {0}", later: "cheaper from {0}", stay: "no change for now", noData: "No data yet", loading: "Loading …", noPrice: "No electricity price configured", noPlan: "Set run time and kWh for a device in the editor to see its best start time here.", charge: "Battery charging", period: "Period", pick: "Choose a time", design: "View",
      sSun: "Solar covers {0} % right now.", sBat: "The battery supplies {0}.", sGrid: "The grid supplies {0}", sFor: " at {0} ct.", sOut: "{0} go to the grid.", sNight: "Everything comes from the grid right now.", kids: "without {0}",
      useT: "Usage", tomorrowL: "Tomorrow", combined: "All", forecast: "Forecast", till: "until {0}", made: "produced", restDay: "still to come today", fcTom: "forecast tomorrow", level: "charge level", charged: "charged", supplied: "discharged", fromGrid: "from the grid", own: "own power", pie: "Donut", perDay: "Bars per day", fromNow: "from now", sunRest: "solar adds {0} kWh", useIt: "use it now", keepIt: "save it", dearFrom: "expensive from {0}", dearTill: "expensive until {0}",
    },
  };
  // Typical run time (h) and energy (kWh) per run, used until the device has its own values
  const RUN = { dishwasher: [2, 1], washer: [2, 0.8], dryer: [2, 1.8], car: [4, 20], wallbox: [4, 20] };
  const day0 = (t = Date.now()) => { const d = new Date(t); d.setHours(0, 0, 0, 0); return +d; };
  const plus = (t, n) => { const d = new Date(t); d.setDate(d.getDate() + n); return +d; };
  const tomorrow = () => plus(day0(), 1);
  /** Corner points of a line made of M, H, V, L and rounded corners (Q). */
  const wirePoints = (d) => {
    const p = []; let x = 0, y = 0;
    for (const [, c, n] of d.matchAll(/([MHVLQ])([^MHVLQ]*)/g)) {
      const a = n.trim().split(/[ ,]+/).map(Number);
      if (c === "H") x = a[0]; else if (c === "V") y = a[0]; else { if (c === "Q") p.push([a[0], a[1]]); [x, y] = a.slice(-2); }
      p.push([x, y]);
    }
    return p.filter((q, i) => { const a = p[i - 1], b = p[i + 1]; return !(a && b && Math.abs((q[0] - a[0]) * (b[1] - q[1]) - (q[1] - a[1]) * (b[0] - q[0])) < 0.01); });
  };
  const sum = (a) => a.reduce((x, y) => x + (y || 0), 0);
  const pos = (v) => Math.max(0, v || 0);
  const fmts = {};
  const dfs = {}, df = (l, t, o) => (dfs[l + JSON.stringify(o)] ||= new Intl.DateTimeFormat(l, o)).format(t);
  const nf = (l, v, d) => (fmts[l + d] ||= new Intl.NumberFormat(l, { minimumFractionDigits: d, maximumFractionDigits: d })).format(v);
  const PV = "var(--m-pv)", BAT = "var(--m-bat)", IN = "var(--m-in)", OUT = "var(--m-out)", DEV = "var(--m-dev)", INK = "var(--m-ink)", MUT = "var(--m-mut)";
  /** Monotone curve through all points, without overshooting. */
  const curve = (p) => {
    const n = p.length; if (n < 2) return n ? `M${p[0][0]} ${p[0][1]}h.01` : "";
    const d = p.slice(1).map((q, i) => (q[1] - p[i][1]) / (q[0] - p[i][0] || 1)), m = p.map((_, i) => (i === 0 ? d[0] : i === n - 1 ? d[n - 2] : d[i - 1] * d[i] <= 0 ? 0 : (2 * d[i - 1] * d[i]) / (d[i - 1] + d[i])));
    return p.reduce((o, [x, y], i) => { if (!i) return `M${x.toFixed(1)} ${y.toFixed(1)}`; const [a, b] = p[i - 1], w = (x - a) / 3; return `${o}C${(a + w).toFixed(1)} ${(b + m[i - 1] * w).toFixed(1)} ${(x - w).toFixed(1)} ${(y - m[i] * w).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`; }, "");
  };
  const ico = (i, s = 21, c = "") => html`<span class="i" style="--mdc-icon-size:${s}px;${c ? `color:${c}` : ""}">${renderIcon(i)}</span>`;
  const sym = (i, c, s = 38) => html`<span class="sym" style="--k:${c};width:${s}px;height:${s}px">${ico(i, Math.round(s * 0.56))}</span>`;
  const socIcon = (v) => (v == null ? "mdi:battery" : v < 6 ? "mdi:battery-outline" : v > 95 ? "mdi:battery" : `mdi:battery-${Math.max(10, Math.min(90, Math.round(v / 10) * 10))}`);
  /** Average price per step of the axis (v in €/kWh). */
  const priceSteps = (pts, from, n, step = HOUR) => {
    const out = new Array(n).fill(null); if (!pts.length) return out;
    const gaps = pts.slice(1).map((q, i) => q.t - pts[i].t).filter((g) => g > 60000).sort((a, b) => a - b), len = Math.min(DAY, gaps[gaps.length >> 1] || HOUR), s = new Array(n).fill(0), w = new Array(n).fill(0);
    pts.forEach((p, i) => { const e = Math.min(pts[i + 1]?.t ?? p.t + len, p.t + Math.max(len, 12 * HOUR)); for (let k = Math.max(0, Math.floor((p.t - from) / step)); k < n; k++) { const a = Math.max(p.t, from + k * step), b = Math.min(e, from + (k + 1) * step); if (a >= e) break; if (b > a) { s[k] += p.v * (b - a); w[k] += b - a; } } });
    return s.map((v, i) => (w[i] ? v / w[i] : null));
  };
  const band = (v, lo, hi) => (hi - lo < 0.005 ? 1 : (v - lo) / (hi - lo) < 0.34 ? 0 : (v - lo) / (hi - lo) < 0.67 ? 1 : 2);
  const TONE = ["var(--m-lo)", "var(--m-mid)", "var(--m-hi)"];
  let uid = 0;

  const methods = {
    _mT(k, ...a) { const l = this._mLang().startsWith("de") ? "de" : "en"; return a.reduce((s, x, i) => s.replace(`{${i}}`, x), TXT[l][k] ?? TXT.en[k] ?? k); },
    _mLang() { const l = this._config?.language; return l && l !== "auto" ? l : this.hass?.locale?.language || this.hass?.language || "en"; },
    _mN(v, d = 1) { return v == null || isNaN(v) ? "–" : nf(this._mLang(), v, d); },
    _mW(v) { return v == null ? "–" : Math.abs(v) >= 1000 ? `${this._mN(v / 1000, 2)} kW` : `${this._mN(Math.abs(v) < 0.5 ? 0 : v, 0)} W`; },
    _mK(v) { return v == null ? "–" : `${this._mN(v, Math.abs(v) >= 100 ? 0 : 1)} kWh`; },
    _mClock(t) { const d = new Date(t), h = df(this._mLang(), d, { hour: "2-digit", minute: "2-digit" }), n = Math.round((day0(t) - day0()) / DAY); return n === 0 ? h : n === 1 ? `${this._mT("tomorrow")} ${h}` : `${df(this._mLang(), d, { weekday: "short" })} ${h}`; },

    // ---------- chosen views: config gives the default, a choice made in the card is kept per browser ----------
    _mGet(k) {
      const def = { flow: this._config.flow_view || "rings", dev: this._config.devices_style || "list", range: this._config.modern_range || "preview", topic: this._config.chart_view || "price", off: "" }[k];
      if (!this._mv) { try { this._mv = JSON.parse(localStorage.getItem(STORE)) || {}; } catch (e) { this._mv = {}; } }
      const s = this._mv[k]; return s && s.def === def ? s.v : def;
    },
    _mSet(k, v) {
      const def = { flow: this._config.flow_view || "rings", dev: this._config.devices_style || "list", range: this._config.modern_range || "preview", topic: this._config.chart_view || "price", off: "" }[k];
      this._mGet(k); this._mv = { ...this._mv, [k]: { v, def } }; this._ms = null;
      try { localStorage.setItem(STORE, JSON.stringify(this._mv)); } catch (e) { /* only for now */ }
      this.requestUpdate();
    },

    // ---------- data ----------
    /** Index of the device whose meter already contains this one (energy dashboard: "included in"), so nothing counts twice. */
    _mParents(devs) {
      const list = this._energyPrefs()?.device_consumption || []; if (!list.length) return devs.map(() => -1);
      return devs.map((d) => { const p = d.energy && list.find((x) => x.stat_consumption === d.energy)?.included_in_stat; return p ? devs.findIndex((x) => x !== d && x.energy === p) : -1; });
    },
    _mNet(vals, parents) { const out = vals.slice(); parents.forEach((p, i) => { if (p >= 0 && out[p] != null && vals[i] != null) out[p] = Math.max(0, out[p] - vals[i]); }); return out; },
    _mPrices() {
      const c = this._config; if (!c.price_entity && !c.price_use_tibber_service) return { pts: [], cur: null, on: false };
      if (c.price_use_tibber_service) this._ensureTibberPrices();
      const { points, current } = this._priceData(); return { pts: points, cur: current, on: true };
    },
    _mContext() {
      const c = this._config, now = Date.now(), P = this._period(), past = !!(P && !P.live), hass = this.hass;
      const v = past ? { solar: null, grid: null, charge: null, discharge: null, soc: null } : this._liveV(), home = past ? null : this._homePower(v), bat = v.charge == null && v.discharge == null ? null : (v.discharge || 0) - (v.charge || 0), thr = this._thr();
      const raw = this._devices(), cols = this._devColors(), daily = this._daily(raw), parents = this._mParents(raw), watt = (id) => { const s = hass.states[id]; if (!s) return null; const x = parseFloat(s.state), u = s.attributes?.unit_of_measurement; return isNaN(x) ? null : x * (u === "kW" ? 1000 : u === "MW" ? 1e6 : 1); };
      const live = this._mNet(raw.map((d) => (past || !d.power ? null : watt(d.power))), parents);
      const kids = raw.map((_, i) => raw.filter((x, j) => parents[j] === i).map((x) => x.name));
      const devs = raw.map((d, i) => ({ i, name: d.name || this._t("dev_" + d.type), type: d.type, icon: this._deviceIcon(d), color: cols[i], w: live[i], thr: d.min_power !== undefined && d.min_power !== "" && !isNaN(parseFloat(d.min_power)) ? Math.max(0, parseFloat(d.min_power)) : Math.min(thr, 15), entity: d.power || d.energy || d.soc, soc: d.type === "car" && d.soc && !past ? parseFloat(hass.states[d.soc]?.state) : NaN, raw: d, kids: kids[i], show: d.show || "default" }));
      this._mNet(daily?.devices || raw.map(() => null), parents).forEach((q, i) => { devs[i].day = q; });
      this._devEntities = devs.map((d) => d.entity);
      const range = P ? "period" : this._mGet("range"), spec = P ? { id: `p${P.start}-${P.end}`, start: P.start, end: P.live ? Math.min(P.end, now) : P.end, past, label: P.label } : range === "week" ? { id: "p7", start: plus(day0(), -6), end: now } : { id: "today", start: day0(), end: now };
      const e = this._devEnergy(spec), ok = !!e?.loaded, bn = ok ? e.buckets.length : 0, zero = () => new Array(bn).fill(0);
      // energy per bucket, split by where it came from
      const S = ok ? e.solar : [], G = ok ? e.grid : { pos: [], neg: [] }, B = ok ? e.batt : { pos: [], neg: [] };
      const self = S.map((x, i) => Math.max(0, x - G.neg[i] - B.neg[i])), dv = devs.map((d) => { const r = ok && e.per.find((x) => x.d.idx === d.i); return r ? r.vals : zero(); });
      devs.forEach((d) => { d.vals = dv[d.i]; });
      const homeB = ok ? e.home : [], known = homeB.map((_, i) => sum(dv.map((a) => a[i]))), rest = homeB.map((h, i) => Math.max(0, h - known[i]));
      // today the exact daily meters win over the sum of the statistics
      devs.forEach((d) => { d.kwh = sum(d.vals); d.eur = ok && e.costs ? e.costs.dev[e.per.findIndex((x) => x.d.idx === d.i)] ?? null : null; });
      const T = { sun: sum(S), self: sum(self), in: sum(G.pos), out: sum(G.neg), dis: sum(B.pos), cha: sum(B.neg), home: sum(homeB) };
      const loose = { i: -1, name: this._mT("untracked"), icon: "mdi:help-circle-outline", color: "var(--m-mut)", vals: rest, kwh: sum(rest), eur: ok && e.costs ? e.costs.untracked : null, w: home == null ? null : Math.max(0, home - sum(live.map(pos))), kids: [] };
      const price = this._mPrices(), today = this._mSteps(price.pts, day0(), Math.round((plus(day0(), 1) - day0()) / HOUR)), known2 = [...today, ...this._mSteps(price.pts, plus(day0(), 1), 24)].filter((x) => x != null), lo = Math.min(...known2), hi = Math.max(...known2);
      let cost = null; if (c.price_show_costs !== false && this._src("grid").entities.length) { if (P) cost = this._periodCost(P, price.pts); else { this._ensureCostData(); cost = this._costFor(day0(), price.pts); } }
      const dy = daily || {}, clamp = (x) => Math.max(0, Math.min(1, x));
      return { c, P, past, now, v, bat, home, thr, devs, loose, daily: dy, parents, range, spec, e, ok, stale: !!e?.stale, S, G, B, self, homeB, T, price, lo, hi, cost, single: !P || P.end - P.start < 1.1 * DAY,
        cons: dy.solar > 0.01 && dy.gridOut != null ? clamp((dy.solar - dy.gridOut) / dy.solar) : null, aut: dy.home > 0.01 && dy.gridIn != null ? clamp(1 - dy.gridIn / dy.home) : null };
    },
    _mSteps: (pts, from, n, step = HOUR) => priceSteps(pts, from, n, step),
    _mTone(x, v) { return x.lo === Infinity ? "var(--m-mid)" : TONE[band(v, x.lo, x.hi)]; },

    // ---------- small parts ----------
    /** Daily amount with its symbol, as in the classic layout. dir: arrow at the symbol. */
    _mDay(icon, v, color, dir, title) { return v == null || this._config.show_daily_energy === false ? nothing : html`<span class="dl" title=${title || ""}><span class="di" style="color:${color}">${renderIcon(icon)}${dir ? html`<ha-icon class="db" icon=${dir}></ha-icon>` : nothing}</span>${this._mK(v)}</span>`; },
    _mDayOf(x, kind) {
      const d = x.daily, T = (k) => this._mT(k);
      if (kind === "solar") { const f = !x.P && x.c.solar_forecast_node !== false ? this._forecastToday() : null; return html`${this._mDay("mdi:solar-power-variant", d.solar, PV, "mdi:arrow-top-right-thick", T("sun"))}${f == null ? nothing : this._mDay("mdi:weather-partly-cloudy", f, MUT, "", this._t("forecast_today"))}`; }
      if (kind === "grid") return html`${this._mDay("mdi:transmission-tower-export", d.gridIn, IN, "", T("import"))}${this._mDay("mdi:transmission-tower-import", d.gridOut, OUT, "", T("feed"))}`;
      if (kind === "battery") return html`${this._mDay("mdi:battery-arrow-down", d.battOut, BAT, "", T("supplies"))}${this._mDay("mdi:battery-arrow-up", d.battIn, BAT, "", T("loads"))}`;
      const eur = x.c.home_show_costs === false ? null : x.cost?.eur;
      return html`${this._mDay("mdi:home-lightning-bolt-outline", d.home, INK, "", T("home"))}${eur == null ? nothing : html`<span class="dl" title=${T("costs")}><span class="di" style="color:var(--m-lo)"><ha-icon icon="mdi:cash"></ha-icon></span>${this._mN(eur, 2)} €</span>`}`;
    },
    _mEv(key) { const e = this._nodeEvents(key); return e; },
    _mSeg(items, cur, run, label) { return html`<div class="seg" role="group" aria-label=${label || ""}>${items.map(([id, l]) => html`<button aria-pressed=${id === cur} @click=${() => run(id)}>${l}</button>`)}</div>`; },
    _mIcons(items, cur, run) { return html`<div class="isw" role="group">${items.map(([id, i, l]) => html`<button aria-pressed=${id === cur} aria-label=${l} title=${l} @click=${() => run(id)}>${ico(i, 19)}</button>`)}</div>`; },
    /** A line of the flow. The moving light is drawn by _mPulses: it only shifts finished layers, so nothing is repainted. */
    _mWire(key, power, reversed, d, color, w = 2.5, thr = null) {
      const c = this._config, st = this._wireState("m:" + key, power, reversed, thr);
      if (st.show) {
        this._scheduleFlowTick();
        (this._mPl ||= []).push({ key, d, color, w, rev: st.reversed, out: st.fade === "out", still: !st.moving, v: Math.min(170, 34 + 191 * Math.sqrt(Math.min(1, Math.abs(power || 0) / Math.max(100, c.flow_max_power ?? 5000)))) * Math.max(0.1, c.flow_speed ?? 1) });
      }
      return svg`<path class="mb" d=${d} style="stroke:${st.show ? color : "var(--m-line)"};stroke-opacity:${st.show ? 0.32 : 0.6}" stroke-width=${w}></path>`;
    },
    /** Light pulses for all lines drawn since the last call; each straight stretch is a clipped strip with one gliding streak. */
    _mPulses() {
      const l = this._mPl || []; this._mPl = [];
      return l.map((q) => {
        let pt = wirePoints(q.d); if (q.rev) pt = pt.reverse();
        const seg = pt.slice(1).map((b, i) => { const a = pt[i]; return { x: a[0], y: a[1], l: Math.hypot(b[0] - a[0], b[1] - a[1]), r: (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI }; }).filter((g) => g.l > 0.5), L = sum(seg.map((g) => g.l)), len = 30, gap = 40, h = q.w + 2.6, dl = ([...q.key].reduce((a, ch) => a + ch.charCodeAt(0), 0) * 0.37) % 1; let pre = 0;
        if (L < 16) return nothing;
        return html`<div class="pg" style="opacity:${q.out ? 0 : 1}">${seg.map((g) => { const a = -pre - len, z = L - pre + gap; pre += g.l; return html`<div class="pw" style="left:${g.x}px;top:${g.y}px;width:${g.l}px;transform:rotate(${g.r}deg)"><i class="live pu ${q.still ? "still" : ""}" data-speed=${(L + len + gap) / q.v} style="--k:${q.color};--a:${a}px;--z:${z}px;height:${h}px;margin-top:${-h / 2}px;animation-delay:${-dl}s"></i></div>`; })}</div>`;
      });
    },
    _mNode({ key, x, y, icon, color, val, name, on, ring, badge, day, side, size = 56 }) {
      const ev = this._mEv(key);
      return html`<button class="nd ${side || ""} ${on ? "on" : ""}" style="left:${x}px;top:${y}px;--k:${color};--z:${size}px" aria-label="${name}: ${val}" @pointerdown=${ev.down} @pointerup=${ev.up} @pointermove=${ev.move} @pointerleave=${ev.cancel} @pointercancel=${ev.cancel} @contextmenu=${(e) => e.preventDefault()} @keydown=${(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); this._doAction(key, "tap"); } }}>
        <span class="ci ${ring ? "rg" : ""}" style=${ring ? `--ring:${ring}` : ""}>${ico(icon, Math.round(size * 0.45))}${badge ? html`<span class="bd"><ha-icon icon=${badge}></ha-icon></span>` : nothing}</span>
        <span class="nt"><b>${val}</b><small>${name}</small>${day || nothing}</span></button>`;
    },
    /** Devices worth a place in the flow: running ones, biggest first. */
    _mActive(x, max) { const l = x.past ? x.devs.filter((d) => d.day > 0.05).sort((a, b) => b.day - a.day) : x.devs.filter((d) => d.w != null && (d.show === "always" || (d.show !== "active" && x.c.display_zero) || d.w > d.thr)).sort((a, b) => b.w - a.w); return { l: l.slice(0, max), n: l.length }; },
    _mShareRing(x) {
      const h = Math.max(1, x.home || 0), sun = Math.min(h, pos((x.v.solar || 0) - pos(-(x.v.grid || 0)) - pos(-x.bat))), ac = Math.min(h - sun, pos(x.bat)), a = (sun / h) * 100, b = a + (ac / h) * 100;
      return x.home == null || x.home < 1 ? "var(--m-line)" : `conic-gradient(${PV} 0 ${a}%,${BAT} ${a}% ${b}%,${IN} ${b}% 100%)`;
    },
    _mBatInfo(x) { const soc = x.v.soc, on = x.bat != null && Math.abs(x.bat) > x.thr, w = on ? `${this._mT(x.bat < 0 ? "loads" : "supplies")} ${this._mW(Math.abs(x.bat))}` : this._mT("battery"); return { soc, on, icon: socIcon(soc), val: soc == null ? this._mW(x.bat == null ? null : Math.abs(x.bat)) : `${this._mN(soc, 0)} %`, name: soc == null && on ? this._mT(x.bat < 0 ? "loads" : "supplies") : w, badge: on ? (x.bat < 0 ? "mdi:arrow-right-bold" : "mdi:arrow-left-bold") : "" }; },

    // ---------- flow: rings ----------
    _mRings(x, W) {
      const { c, v } = x, m = W / 2, gx = Math.max(48, W * 0.165), bx = W - gx, sun = !!c.solar_power, grid = this._src("grid").entities.length > 0, bat = this._src("battery").entities.length > 0 || !!c.battery_soc, y2 = sun ? 86 : 42, act = this._mActive(x, Math.max(3, Math.min(5, Math.floor(W / 70)))), out = (v.grid || 0) < 0, gc = out ? OUT : IN, B = this._mBatInfo(x);
      const lines = c.show_daily_energy === false ? 0 : 2, yt = y2 + 56 + 38 + lines * 17, n = act.l.length, hy = yt + 6, by = hy + 38, dy = by + 12, on = (p) => p != null && Math.abs(p) > x.thr, total = sum(x.devs.map((d) => (d.w > d.thr ? d.w : 0))), kwh = x.devs.some((d) => d.day != null) ? sum(x.devs.map((d) => d.day)) : null;
      const xs = act.l.map((_, i) => (W / n) * (i + 0.5)), R = 28, H = n ? dy + 38 + 30 + (lines ? 17 : 0) + 4 : x.devs.length ? hy + 32 : yt;
      return html`<div class="fw" style="height:${H}px"><svg class="fs" width=${W} height=${H} aria-hidden="true">
          ${sun ? this._mWire("sun", v.solar, false, `M${m} 56V${y2}`, PV) : nothing}
          ${grid ? this._mWire("grid", v.grid, out, `M${gx + R} ${y2 + R}H${m - R}`, gc) : nothing}
          ${bat ? this._mWire("bat", x.bat, (x.bat || 0) > 0, `M${m + R} ${y2 + R}H${bx - R}`, BAT) : nothing}
          ${n ? this._mWire("devs", x.past ? 0 : total, false, `M${m} ${hy + 28}V${by}`, DEV, 2.5, 1) : nothing}
          ${act.l.map((d, i) => { const X = xs[i], s = Math.abs(X - m) < 8 ? 0 : X < m ? -1 : 1; return this._mWire("dev" + d.i, x.past ? 0 : d.w, false, s ? `M${m} ${by}H${X - s * 7}Q${X} ${by} ${X} ${by + 7}V${dy}` : `M${m} ${by}V${dy}`, d.color, 2.2, d.thr); })}
        </svg>${this._mPulses()}
        ${sun ? this._mNode({ key: "solar", x: m, y: 0, icon: "mdi:solar-power-variant", color: PV, val: x.past ? this._mK(x.daily.solar) : this._mW(v.solar), name: this._mT("sun"), on: on(v.solar), badge: on(v.solar) ? "mdi:arrow-down-bold" : "", day: x.past ? nothing : this._mDayOf(x, "solar"), side: "sd" }) : nothing}
        ${grid ? this._mNode({ key: "grid", x: gx, y: y2, icon: "mdi:transmission-tower", color: on(v.grid) ? gc : MUT, val: x.past ? this._mK(x.daily.gridIn) : this._mW(v.grid == null ? null : Math.abs(v.grid)), name: this._mT(on(v.grid) ? (out ? "feed" : "import") : "grid"), on: on(v.grid), badge: on(v.grid) ? (out ? "mdi:arrow-left-bold" : "mdi:arrow-right-bold") : "", day: this._mDayOf(x, "grid") }) : nothing}
        ${this._mNode({ key: "home", x: m, y: y2, icon: "mdi:home", color: INK, val: x.past ? this._mK(x.daily.home) : this._mW(x.home), name: this._mT("home"), on: true, ring: x.past ? "var(--m-line)" : this._mShareRing(x), day: this._mDayOf(x, "home") })}
        ${bat ? this._mNode({ key: "battery", x: bx, y: y2, icon: B.icon, color: BAT, val: x.past ? this._mK(x.daily.battOut) : B.val, name: B.name, on: B.on, ring: B.soc != null && c.battery_ring !== false ? `conic-gradient(${BAT} 0 ${B.soc}%,var(--m-line) ${B.soc}% 100%)` : "", badge: B.badge, day: this._mDayOf(x, "battery") }) : nothing}
        ${x.devs.length ? html`<button class="hub" style="top:${hy}px" @click=${() => this._mJump()}>${ico("mdi:power-socket-de", 17)}<b>${this._mT("devices")}</b><span>${[x.past ? "" : this._mW(total), kwh != null ? this._mK(kwh) : ""].filter(Boolean).join(", ")}</span></button>` : nothing}
        ${act.l.map((d, i) => this._mNode({ key: "dev:" + d.i, x: xs[i], y: dy, icon: d.icon, color: d.color, val: x.past ? this._mK(d.day) : this._mW(d.w), name: isNaN(d.soc) ? d.name : `${d.name} ${this._mN(d.soc, 0)} %`, on: d.w > d.thr, day: x.past || d.day == null || !lines ? nothing : html`<span class="dl">${this._mK(d.day)}</span>`, side: "sm", size: 38 }))}
      </div>`;
    },
    _mJump() { this.renderRoot?.querySelector(".mdev")?.scrollIntoView({ behavior: "smooth", block: "start" }); },

    // ---------- flow: two bars ----------
    _mBars(x, W, plain, bare) {
      const { v } = x, live = !x.past, sun = live ? pos(v.solar) : pos(x.daily.solar) * 1000, dis = live ? pos(x.bat) : pos(x.daily.battOut) * 1000, gin = live ? pos(v.grid) : pos(x.daily.gridIn) * 1000, cha = live ? pos(-x.bat) : pos(x.daily.battIn) * 1000, out = live ? pos(-v.grid) : pos(x.daily.gridOut) * 1000, home = live ? pos(x.home) : pos(x.daily.home) * 1000;
      const say = (w) => (live ? this._mW(w) : this._mK(w / 1000)), T = (k) => this._mT(k), dv = (live ? x.devs.map((d) => [d.name, pos(d.w), d.color, d.icon, "dev:" + d.i]) : x.devs.map((d) => [d.name, (d.day || 0) * 1000, d.color, d.icon, "dev:" + d.i])).filter((d) => d[1] >= 10).sort((a, b) => b[1] - a[1]);
      const from = [[T("sun"), sun, PV, "mdi:solar-power-variant", "solar"], [T("battery"), dis, BAT, socIcon(v.soc), "battery"], [T("import"), gin, IN, "mdi:transmission-tower-export", "grid"]].filter((p) => p[1] >= 10);
      const rest = Math.max(0, home - sum(dv.map((d) => d[1]))), to = [...dv, ...(rest >= 10 ? [[T("untracked"), rest, "var(--m-rest)", "mdi:home", "home"]] : []), ...(cha >= 10 ? [[T("charge"), cha, BAT, "mdi:battery-arrow-up", "battery"]] : []), ...(out >= 10 ? [[T("feed"), out, OUT, "mdi:transmission-tower-import", "grid"]] : [])];
      const row = (l) => { const t = sum(l.map((p) => p[1])) || 1; return html`<div class="tr">${l.map((p) => { const f = p[1] / t, w = f * W; return html`<button style="flex:${Math.max(0.012, f)} 1 0;--k:${p[2]}" title="${p[0]}: ${say(p[1])}" aria-label="${p[0]}: ${say(p[1])}" @click=${() => this._doAction(p[4], "tap")}>${plain || w < 23 ? nothing : ico(p[3], 17)}${!plain && w > 84 ? html`<b>${say(p[1])}</b>` : nothing}</button>`; })}</div>`; };
      if (plain) return html`<div class="thin">${row(from)}</div>`;
      return html`<div class="lb"><span>${T("origin")}</span><span>${say(sum(from.map((p) => p[1])))}</span></div>${row(from)}<div class="lb"><span>${T("use")}</span><span>${[`${T("home")} ${say(home)}`, cha >= 10 ? `${T("battery")} ${say(cha)}` : "", out >= 10 ? `${T("grid")} ${say(out)}` : ""].filter(Boolean).join(", ")}</span></div>${row(to)}${bare ? nothing : this._mDays(x)}`;
    },
    _mDays(x) { const d = x.daily; return x.c.show_daily_energy === false || d.home === undefined ? nothing : html`<div class="days">${this._mDayOf(x, "solar")}${this._mDayOf(x, "grid")}${this._src("battery").entities.length ? this._mDayOf(x, "battery") : nothing}${this._mDayOf(x, "home")}${x.v.soc == null ? nothing : html`<span class="dl"><span class="di" style="color:${BAT}"><ha-icon icon=${socIcon(x.v.soc)}></ha-icon></span>${this._mN(x.v.soc, 0)} %</span>`}</div>`; },

    // ---------- flow: house ----------
    _mHouse(x, W) {
      const { c, v } = x, own = !!((c.house_image_entity && this.hass.states[c.house_image_entity]?.attributes?.entity_picture) || c.house_image_url || c.house_image_media), H = Math.round(Math.min(330, Math.max(250, W * 0.79))), B = this._mBatInfo(x), out = (v.grid || 0) < 0, on = (p) => p != null && Math.abs(p) > x.thr, gc = out ? OUT : IN;
      const chip = (key, cls, icon, k, val, n) => html`<button class="hb ${cls}" style="--k:${k}" aria-label="${n}: ${val}" @click=${() => this._doAction(key, "tap")}>${ico(icon, 18)}<span><b>${val}</b><small>${n}</small></span></button>`;
      const chips = html`${this._src("grid").entities.length ? chip("grid", "g", "mdi:transmission-tower", on(v.grid) ? gc : "#dcdee5", x.past ? this._mK(x.daily.gridIn) : this._mW(v.grid == null ? null : Math.abs(v.grid)), this._mT(on(v.grid) ? (out ? "feed" : "import") : "grid")) : nothing}
        ${c.solar_power ? chip("solar", "s", "mdi:solar-power-variant", PV, x.past ? this._mK(x.daily.solar) : this._mW(v.solar), this._mT("sun")) : nothing}
        ${chip("home", "h", "mdi:home", "#fff", x.past ? this._mK(x.daily.home) : this._mW(x.home), this._mT("home"))}
        ${this._src("battery").entities.length || c.battery_soc ? chip("battery", "a", B.icon, BAT, x.past ? this._mK(x.daily.battOut) : B.val, B.name) : nothing}`;
      const night = this.hass.states["sun.sun"] ? this.hass.states["sun.sun"].state === "below_horizon" : new Date().getHours() < 7 || new Date().getHours() > 19;
      if (own) {
        // own picture: the wires end exactly at the configured points of the picture and only bend outside of it
        const src = this._houseImage(), ar = this._mAr?.src === src ? this._mAr.v : 1, h = H * Math.min(1, (c.house_image_scale ?? 100) / 100) * 0.94, w = Math.min(W * 0.78, h * ar), ph = w / ar, px = (W - w) / 2, py = (H - ph) / 2, at = (k) => { const a = this._anchor(k, "left") || DEFAULT_ANCHORS[k]; return [px + (a.x / 100) * w, py + (a.y / 100) * ph]; };
        const g = at("grid"), s = at("solar"), b = at("battery"), L = Math.max(16, Math.min(px * 0.55, 40)), RR = W - L;
        return html`<div class="scn own" style="height:${H}px"><img src=${src} alt="" style="left:${px}px;top:${py}px;width:${w}px;height:${ph}px" @load=${(e) => { const r = e.target.naturalWidth / e.target.naturalHeight || 1; if (this._mAr?.src !== src || Math.abs(this._mAr.v - r) > 0.01) { this._mAr = { src, v: r }; this.requestUpdate(); } }} />
          <svg class="fs" width=${W} height=${H}>${this._src("grid").entities.length ? this._mWire("hgrid", v.grid, out, `M${L} 50V${g[1]}H${g[0]}`, gc, 3) : nothing}${c.solar_power ? this._mWire("hsun", v.solar, false, `M${RR} 50V${s[1]}H${s[0]}`, PV, 3) : nothing}${this._src("battery").entities.length ? this._mWire("hbat", x.bat, (x.bat || 0) < 0, `M${RR} ${H - 50}V${b[1]}H${b[0]}`, BAT, 3) : nothing}</svg>${this._mPulses()}${chips}</div>`;
      }
      const id = "h" + this._uid, lvl = v.soc == null ? 0.6 : Math.max(0.04, Math.min(1, v.soc / 100)), win = night || !on(v.solar) ? "#ffd98a" : "#cfe6f7";
      return html`<div class="scn ${night ? "nt" : ""}" style="height:${H}px"><svg width="100%" height="100%" viewBox="0 0 372 292" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs><linearGradient id="${id}a" x1="0" x2="0" y1="0" y2="1"><stop stop-color="var(--sk1)"></stop><stop offset="1" stop-color="var(--sk2)"></stop></linearGradient><linearGradient id="${id}b" x1="0" x2="0" y1="0" y2="1"><stop stop-color="var(--wl1)"></stop><stop offset="1" stop-color="var(--wl2)"></stop></linearGradient><linearGradient id="${id}c" x2="1" y2="1"><stop stop-color="#294a86"></stop><stop offset="1" stop-color="#10203f"></stop></linearGradient><radialGradient id="${id}d"><stop stop-color="#ffd98a" stop-opacity=".9"></stop><stop offset="1" stop-color="#ffb347" stop-opacity="0"></stop></radialGradient></defs>
        <rect x="-60" width="492" height="292" fill="url(#${id}a)"></rect>
        ${night ? svg`<g fill="#fff">${[[40, 40], [92, 22], [150, 52], [214, 74], [262, 20], [348, 96], [18, 88], [118, 74], [336, 26]].map(([a, b], i) => svg`<circle cx=${a} cy=${b} r=${i % 3 ? 0.9 : 1.4} opacity=${i % 2 ? 0.6 : 0.9}></circle>`)}</g><path d="M322 26a17 17 0 1 0 13 29a14 14 0 0 1-13-29z" fill="#e8ecf5"></path>` : svg`<circle cx="310" cy="44" r="70" fill="url(#${id}d)"></circle><circle cx="310" cy="44" r="17" fill="#ffd27a"></circle>`}
        <path d="M-60 214C70 190 130 214 190 208S310 184 432 206V292H-60Z" fill="var(--gd1)"></path><path d="M-60 244C90 226 170 250 250 238S340 232 432 240V292H-60Z" fill="var(--gd2)"></path>
        <g stroke="#9fb0c4" stroke-width="2" fill="none"><path d="M36 236L48 128L60 236M40 200L58 182M56 200L38 182M43 168L54 156M53 168L42 156M30 142H66M34 156H62"></path></g>
        <path d="M128 150H262V238H128Z" fill="url(#${id}b)"></path><path d="M116 154L146 100H268L276 154Z" fill="#3d4048"></path>${c.solar_power ? svg`<path d="M134 148L156 106H252L258 148Z" fill="url(#${id}c)"></path><g stroke="#6d8fd0" stroke-opacity=".6"><path d="M145 127H255M175 106L160 148M194 106L184 148M213 106L208 148M233 106L233 148"></path></g>` : nothing}
        <rect x="142" y="170" width="28" height="26" rx="2" fill=${win}></rect><rect x="180" y="170" width="28" height="26" rx="2" fill=${win}></rect><rect x="222" y="178" width="24" height="60" rx="2" fill="#5c4a3c"></rect><path d="M156 170V196M142 183H170M194 170V196M180 183H208" stroke="#7d715c" stroke-width="1.5"></path>
        ${this._src("battery").entities.length || c.battery_soc ? svg`<rect x="282" y="184" width="30" height="52" rx="5" fill="var(--wl1)"></rect><rect x="288" y="191" width="18" height="38" rx="3" fill="#1c2430"></rect><rect x="288" y=${191 + 38 * (1 - lvl)} width="18" height=${38 * lvl} rx="3" fill="#62d18c"></rect>${this._mWire("sbat", x.bat, (x.bat || 0) > 0, "M262 214H282", BAT, 3)}` : nothing}
        ${this._mWire("sgrid", v.grid, out, "M64 148V196H128", gc, 3)}${c.solar_power && !night ? this._mWire("ssun", v.solar, false, "M290 56L246 112", PV, 3) : nothing}
      </svg><div class="ps" style="transform:translate(${(W - 372 * Math.max(W / 372, H / 292)) / 2}px,${(H - 292 * Math.max(W / 372, H / 292)) / 2}px) scale(${Math.max(W / 372, H / 292)})">${this._mPulses()}</div>${chips}</div>`;
    },
    _mFlow(x, W) { const f = this._mGet("flow"); return f === "bars" ? this._mBars(x, W) : f === "house" ? html`${this._mHouse(x, W)}${this._mDays(x)}` : this._mRings(x, W); },
    _mFlowSwitch() { return this._mIcons([["rings", "mdi:transit-connection-variant", this._mT("rings")], ["bars", "mdi:view-stream", this._mT("bars")], ["house", "mdi:home-outline", this._mT("house")]], this._mGet("flow"), (v) => this._mSet("flow", v)); },

    // ---------- figures ----------
    _mStats(x) {
      const st = (i, c, v, l) => html`<div class="st">${ico(i, 18, c)}<b>${v}</b><span>${l}</span></div>`;
      const l = [x.cost?.eur != null ? st("mdi:cash", "var(--m-lo)", `${this._mN(x.cost.eur, 2)} €`, `${this._mT("costs")}${x.P ? "" : " " + this._mT("today").toLowerCase()}`) : nothing, x.c.show_ratios !== false && x.aut != null ? st("mdi:home-lightning-bolt-outline", BAT, `${this._mN(x.aut * 100, 0)} %`, this._mT("autarky")) : nothing, x.c.show_ratios !== false && x.cons != null ? st("mdi:solar-power-variant", PV, `${this._mN(x.cons * 100, 0)} %`, this._mT("self")) : nothing].filter((y) => y !== nothing);
      return l.length ? html`<div class="s3" style="grid-template-columns:repeat(${l.length},1fr)">${l}</div>` : nothing;
    },

    // ---------- period ----------
    _mRangeBar(x) {
      const cur = x.P || this._mDate ? "date" : x.range, items = [["preview", this._mT("preview")], ["today", this._mT("today")], ["week", this._mT("week")], ["date", this._mT("date")]].filter(([k]) => k !== "preview" || x.price.on || x.c.solar_power);
      const run = (id) => { if (id === "date") { this._mDate = true; this._own = this._own || { kind: "day", start: plus(day0(), -1), end: day0() }; this._ownKind = this._own.kind; this._ms = null; this.requestUpdate(); return; } this._mDate = false; this._own = null; this._ownKind = "day"; this._mSet("range", id); };
      return html`${this._mSeg(items, cur === "preview" && !x.price.on && !x.c.solar_power ? "today" : cur, run, this._mT("period"))}${cur === "date" && x.c.date_selection !== "auto" ? this._renderDateBar() : cur === "date" && this._own ? this._renderDateBar() : nothing}`;
    },

    // ---------- chart: one topic at a time (price, sun, battery, use) or all of them, with one slider ----------
    _mTopics(x) { return [["price", this._mT("price"), x.price.on && x.c.show_price !== false], ["sun", this._mT("sun"), !!x.c.solar_power], ["battery", this._mT("battery"), !!x.c.battery_soc], ["use", this._mT("useT"), true], ["all", this._mT("combined"), true]].filter((q) => q[2]); },
    _mTopic(x) { const l = this._mTopics(x), t = this._mGet("topic"); return l.some((q) => q[0] === t) ? t : l[0][0]; },
    /** Everything the chart draws, on one time axis: cells (15 min, or days/months), curves on a finer raster. */
    _mSeries(x, topic) {
      const bu = x.e.buckets, hourly = x.e.period === "hour" || x.e.period === "15min", now = x.now, tEnd = plus(day0(), 1), Q = 900000, from = bu[0]?.t ?? day0();
      const fc = !x.past && x.c.solar_power && (topic === "sun" || topic === "all") ? this._forecastPoints() || [] : [], lastP = x.price.pts.length ? x.price.pts[x.price.pts.length - 1].t + 1 : 0;
      const ahead = topic === "price" || topic === "all" ? lastP > tEnd + 6 * HOUR : false, more = ahead || ((topic === "sun" || topic === "all") && fc.some((p) => p.t >= tEnd && p.wh > 0));
      const to = !hourly ? bu[bu.length - 1]?.e ?? tEnd : x.P ? Math.max(x.P.end, from + HOUR) : x.range === "preview" && more ? plus(tEnd, 1) : tEnd, span = to - from;
      const cells = hourly ? Array.from({ length: Math.max(1, Math.round(span / Q)) }, (_, i) => [from + i * Q, from + (i + 1) * Q]) : bu.map((b) => [b.t, b.e]);
      const fs = hourly ? Q : HOUR, fn = span <= 36 * DAY ? Math.round(span / fs) : 0, wantP = topic === "price" || topic === "all";
      const pr = wantP && fn && x.price.on ? priceSteps(hourly && !x.P ? x.price.pts : [...(x.e.prices || []), ...x.price.pts].sort((a, b) => a.t - b.t), from, fn, fs) : [];
      const ids = [topic === "sun" || topic === "all" ? x.c.solar_power : "", topic === "battery" || topic === "all" ? x.c.battery_soc : ""], end = Math.min(to, now);
      const r = x.stale ? { byEntity: {}, loaded: false } : fn && ids.some(Boolean) ? this._seriesData(ids, { id: hourly && !x.P ? "today" : `m${x.spec.id}`, start: from, end, now: end, hours: (end - from) / HOUR, past: x.past }) : { byEntity: {}, loaded: true };
      const line = (id, live) => { if (!id) return []; const a = priceSteps(r.byEntity[id] || [], from, fn, fs), last = Math.floor((now - from) / fs); return a.map((v, i) => (i > last ? null : i === last && live != null && !x.past ? live : v)); };
      const sun = line(ids[0], x.v.solar).map((v) => (v == null ? null : Math.max(0, v) / 1000)), soc = line(ids[1], x.v.soc);
      return { bu, hourly, from, to, cells, fs, fn, pr, sun, soc, fc: fc.filter((p) => p.t >= from && p.t < to), loaded: r.loaded || Object.keys(r.byEntity || {}).length > 0, cur: now >= from && now < to && !x.past ? cells.findIndex((q) => now < q[1]) : -1 };
    },
    _mChart(x, W, h = 230, opt = {}) {
      if (!x.ok) return html`<div class="empty2" style="height:${h}px">${this._mT("loading")}</div>`;
      const topic = opt.topic || this._mTopic(x), T = (k, ...a) => this._mT(k, ...a), L = this._mLang(), d = this._mSeries(x, topic), { bu, hourly, from, to, cells, fs, pr, sun, soc, cur } = d, n = cells.length, all = topic === "all", off = all ? this._mGet("off").split(",") : [], on = (k) => (all ? !off.includes(k) : topic === k);
      const sel = this._ms != null && this._ms < n ? this._ms : cur >= 0 ? cur : null, ML = 28, MR = all ? 30 : 10, TT = 40, BB = 20, iw = W - ML - MR, ih = h - TT - BB, B = TT + ih, X = (t) => ML + ((t - from) / (to - from)) * iw, mid = (i) => (cells[i][0] + cells[i][1]) / 2;
      const seen = pr.filter((q) => q != null).map((q) => q * 100), hasP = on("price") && seen.length > 1, lo = Math.min(...seen), hi = Math.max(...seen), mm = x.c.price_show_minmax !== false;
      const kp = hasP ? (ih - (mm ? 54 : 14)) / Math.max(2, hi - lo) : 1, Y = (ct) => TT + (mm ? 28 : 7) + (hi - ct) * kp;
      // energy bars: average power per hour, or kWh per day/month
      const parts = [[x.self, PV], [x.B.pos, BAT], [x.G.pos, IN], [x.G.neg, OUT]], rate = (v, b) => (hourly ? v / ((Math.min(b.e, Math.max(b.t + 300000, x.past ? b.e : x.now)) - b.t) / HOUR) : v), useB = on("use"), sunBars = on("sun") && !hourly && !all;
      const top = Math.max(0.3, ...(useB ? bu.map((b, i) => rate(sum(parts.map((p) => p[0][i])), b)) : [0]), ...(sunBars ? x.S : [0]), ...(on("sun") && hourly ? sun.map((v) => v || 0) : [0]), ...(on("fc") || topic === "sun" ? d.fc.map((p) => p.v / 1000) : [0]));
      const kMax = [0.5, 1, 1.5, 2, 3, 4, 5, 6, 8, 10, 15, 20, 30, 40, 60, 80, 100, 150, 200, 300, 500, 800, 1200].find((s) => s >= top) ?? Math.ceil(top), K = (v) => B - (v / kMax) * ih * (all ? 0.8 : 0.96), Z = (v) => B - (v / 100) * ih * 0.96, hasK = useB || on("sun") || topic === "sun" || on("fc"), unit = hourly ? "kW" : "kWh";
      const plans = opt.marks && hasP && hourly && !x.past && to > x.now ? this._mMarks(x).filter((p) => p.t < to && p.e > from) : [];
      const at = (a, i) => { if (i == null || !d.fn) return null; const v = a.slice(Math.max(0, Math.floor((cells[i][0] - from) / fs)), Math.max(1, Math.round((cells[i][1] - from) / fs))).filter((q) => q != null); return v.length ? sum(v) / v.length : null; };
      const bi = sel == null ? null : bu.findIndex((b) => mid(sel) >= b.t && mid(sel) < b.e), live = hourly && sel != null && sel === cur, clock = (t) => df(L, new Date(t), { hour: "2-digit", minute: "2-digit" });
      const lab = (i) => (hourly ? `${day0(cells[i][0]) === day0() ? "" : `${df(L, new Date(cells[i][0]), { weekday: "short" })} `}${clock(cells[i][0])}` : df(L, new Date(cells[i][0]), x.e.period === "month" ? { month: "long", year: "numeric" } : { weekday: "short", day: "numeric", month: "short" }));
      const avg = topic === "price" && sel == null && seen.length ? sum(seen) / seen.length : null;
      const move = (i) => { const j = Math.max(0, Math.min(n - 1, i)); this._ms = j === cur ? null : j; this.requestUpdate(); };
      const drag = (e) => { const el = e.currentTarget; if (e.type === "pointerdown") { try { el.setPointerCapture(e.pointerId); } catch (z) { /* synthetic event */ } this._mDrag = true; } else if (e.type !== "pointermove") { this._mDrag = false; return; } else if (!this._mDrag) return; const r = el.getBoundingClientRect(), t = from + ((e.clientX - r.left - ML) / (r.width - ML - MR)) * (to - from), i = cells.findIndex((q) => t < q[1]); move(i < 0 ? n - 1 : i); };
      const val = (c, v, u, dec, round) => (v == null || isNaN(v) ? nothing : html`<span><i class=${round ? "c" : ""} style="background:${c}"></i>${this._mN(v, dec)} ${u}</span>`), fcAt = (i) => { const p = i == null || !hourly ? null : d.fc.find((q) => mid(i) >= q.t && mid(i) < q.t + HOUR); return p ? p.v / 1000 : null; };
      const ct = live && x.price.cur != null ? x.price.cur * 100 : ((v) => (v == null ? null : v * 100))(at(pr, sel)), sv = live && x.v.solar != null ? pos(x.v.solar) / 1000 : hourly ? at(sun, sel) : bi == null || bi < 0 ? null : x.S[bi], sc = live && x.v.soc != null ? x.v.soc : at(soc, sel), wh = bi != null && bi >= 0 ? bu[bi] : null, eur = sel == null ? x.e.costs?.total : hourly || bi < 0 ? null : x.e.bcost?.[bi];
      const read = html`<div class="now ${all ? "two" : ""}" aria-live="polite"><b>${sel == null ? T("total") : live ? T("now") : !hourly && sel === cur && x.e.period === "day" ? T("today") : lab(sel)}</b>${avg == null ? nothing : html`<span>Ø ${this._mN(avg, 1)} ct</span>`}${on("price") ? val(ct == null ? "" : this._mTone(x, ct / 100), ct, "ct", 1, true) : nothing}${on("sun") ? val(PV, sel == null ? x.T.sun : sv, sel == null ? "kWh" : unit, 2) : nothing}${(topic === "sun" || on("fc")) && fcAt(sel) != null ? html`<span class="fcv"><i style="background:none;box-shadow:inset 0 0 0 2px ${PV}"></i>${this._mN(fcAt(sel), 2)} kW</span>` : nothing}${on("battery") ? val(BAT, sc, "%", 0) : nothing}${useB ? (all ? val(IN, sel == null ? x.T.home : live && x.home != null ? x.home / 1000 : wh ? rate(x.homeB[bi], wh) : null, sel == null ? "kWh" : unit, 2) : parts.map(([a, c]) => { const v = sel == null ? sum(a) : wh ? rate(a[bi], wh) : null; return v > 0.004 ? val(c, v, sel == null ? "kWh" : unit, 2) : nothing; })) : nothing}${eur == null || !useB ? nothing : html`<em>${this._mN(eur, 2)} €</em>`}${this._ms == null ? hourly && live && topic === "price" ? html`<em>${T("till", clock(cells[sel][1]))}</em>` : nothing : html`<button class="bk0" @click=${() => { this._ms = null; this.requestUpdate(); }}>${T(cur >= 0 ? (hourly ? "now" : "today") : "total")}</button>`}</div>`;
      const key = [topic, off, W, h, n, from, to, x.e.fetched, Math.floor(x.now / 60000), x.price.pts.length, d.fc.length, L, x.stale, d.loaded, sun.length && sun.findLast((v) => v != null), soc.length && soc.findLast((v) => v != null), plans.map((p) => p.t + p.name + p.color).join()].join("|");
      this._mChartMemo ||= {}; const slot = `${W}x${h}${opt.topic || ""}`; let body = this._mChartMemo[slot];
      if (!body || body.key !== key) {
        const id = `mp${this._uid}-${h}`, stepP = [1, 2, 5, 10, 20, 50].find((s) => (hi - lo) / s <= 4) ?? 100, tx = (v, y) => svg`<path class="gl" d="M${ML} ${y}H${W - MR}"></path><text x=${ML - 5} y=${y + 3.5} text-anchor="end">${v}</text>`, kt = (v) => this._mN(v, v % 1 ? ((v * 10) % 1 ? 2 : 1) : 0);
        const grid = hasP ? Array.from({ length: Math.floor(hi / stepP) - Math.ceil(lo / stepP) + 1 }, (_, j) => (Math.ceil(lo / stepP) + j) * stepP).map((v) => tx(this._mN(v, 0), Y(v))) : on("battery") && !hasK ? [0, 50, 100].map((v) => tx(v, Z(v))) : hasK && !all ? [0, 0.5, 1].map((q) => tx(kt(kMax * q), K(kMax * q))) : [];
        // stepped price line, one piece per known stretch
        const steps = []; if (hasP) pr.forEach((q, i) => { if (q == null) return; const y = Y(q * 100).toFixed(1), a = X(from + i * fs).toFixed(1), b = X(from + (i + 1) * fs).toFixed(1); if (i && pr[i - 1] != null) steps[steps.length - 1].d += `V${y}H${b}`; else steps.push({ a, d: `M${a} ${y}H${b}` }); steps[steps.length - 1].b = b; });
        const runs = (a, y) => { const o = []; a.forEach((v, i) => { if (v == null) return; const p = [X(Math.min(from + (i + 0.5) * fs, x.past ? Infinity : Math.max(x.now, from + i * fs))), y(v)]; if (i && a[i - 1] != null) o[o.length - 1].push(p); else o.push([p]); }); return o; };
        const area = (a, y, c, fill) => runs(a, y).map((p) => svg`${fill ? svg`<path d="${curve(p)}V${B}H${p[0][0].toFixed(1)}Z" style="fill:${c}" opacity=${fill}></path>` : nothing}<path d=${curve(p)} fill="none" style="stroke:${c}" stroke-width="2.3" stroke-linejoin="round" stroke-linecap="round"></path>`);
        const bars = (list, op) => bu.map((b, i) => { let y = B; const x0 = X(b.t), bw = X(b.e) - x0; return list.map(([a, c]) => { const v = rate(a[i], b); if (!(v > 0.004)) return nothing; const H2 = B - K(v); y -= H2; return svg`<rect x=${(x0 + bw * 0.12).toFixed(1)} y=${y.toFixed(1)} width=${(bw * 0.76).toFixed(1)} height=${Math.max(1, H2 - 0.7).toFixed(1)} rx=${Math.min(2.5, bw * 0.18)} style="fill:${c}" opacity=${op}></rect>`; }); });
        const fcP = d.fc.map((p) => [X(p.t + HOUR / 2), K(p.v / 1000)]), showF = (topic === "sun" || on("fc")) && fcP.length > 1 && hourly;
        // highest and lowest price: per day for up to two days, otherwise once
        const marks = [], days = hasP && mm ? (to - from < 2.2 * DAY ? Array.from({ length: Math.max(1, Math.round((to - from) / DAY)) }, (_, k) => [plus(from, k), plus(from, k + 1)]) : [[from, to]]) : [], put = [-99, -99];
        days.forEach(([a, b]) => { const ix = pr.map((q, i) => [q, i]).filter(([q, i]) => q != null && from + i * fs >= a && from + i * fs < b); if (ix.length < 2) return; [ix.reduce((p, q) => (q[0] > p[0] ? q : p)), ix.reduce((p, q) => (q[0] < p[0] ? q : p))].forEach(([q, i], k) => { const cx = X(from + (i + 0.5) * fs), x0 = Math.min(W - 24, Math.max(ML + 24, cx, put[k] + 49)); put[k] = x0; marks.push(svg`<circle cx=${cx} cy=${Y(q * 100)} r="3.6" fill=${k ? "var(--m-lo)" : "var(--m-hi)"}></circle><rect x=${x0 - 23} y=${Y(q * 100) + (k ? 8 : -24)} width="46" height="16" rx="8" fill=${k ? "var(--m-lo)" : "var(--m-hi)"}></rect><text class="mk" x=${x0} y=${Y(q * 100) + (k ? 19.7 : -12.3)} text-anchor="middle">${k ? "▼" : "▲"} ${this._mN(q * 100, 1)}</text>`); }); });
        // recommended runs: coloured stretch under the curve, the device sits on the curve
        const used = [], rec = plans.map((p, j) => { const a = X(Math.max(from, p.t)), b = X(Math.min(to, p.e)), m = (a + b) / 2, i = Math.max(0, Math.min(d.fn - 1, Math.floor(((p.t + p.e) / 2 - from) / fs))), y0 = Y((pr[i] ?? lo / 100) * 100); let lv = 0; while (used.some((u) => Math.abs(u[0] - m) < 25 && u[1] === lv)) lv++; used.push([m, lv]); return { ...p, a, b, x: Math.max(ML + 12, Math.min(W - MR - 12, m)), y: Math.max(TT + 4, y0 - 17 - lv * 25), j }; });
        const every = [2, 3, 4, 6, 12].find((q) => ((to - from) / HOUR / q) * 25 <= iw) ?? 24, hours = hourly ? Array.from({ length: Math.round((to - from) / HOUR) }, (_, j) => from + j * HOUR) : [], skip = Math.max(1, Math.ceil(n / (W / 44)));
        body = { key, rec, tpl: html`<svg class="ch" width=${W} height=${h} role="img" aria-label=${this._mTopics(x).find((q) => q[0] === topic)?.[1] || ""}>
          ${hasP ? svg`<defs><linearGradient id=${id} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1=${Y(hi)} y2=${Y(lo) + 0.01}><stop offset="0" stop-color="var(--m-hi)"></stop><stop offset=".5" stop-color="var(--m-mid)"></stop><stop offset="1" stop-color="var(--m-lo)"></stop></linearGradient></defs>` : nothing}
          ${grid}<path class="gl" d="M${ML} ${B}H${W - MR}"></path><text x=${ML - 5} y="10" text-anchor="end">${hasP ? "ct" : on("battery") && !hasK ? "%" : all ? "" : unit}</text>${all && hasK ? svg`<text x=${W - MR + 5} y="10">${unit}</text>${[0.5, 1].map((q) => svg`<text x=${W - MR + 5} y=${K(kMax * q) + 3.5}>${kt(kMax * q)}</text>`)}` : nothing}
          ${useB ? bars(parts, all ? 0.5 : 0.92) : nothing}${sunBars ? bars([[x.S, PV]], 0.92) : nothing}
          ${rec.map((p) => svg`<rect x=${p.a} y=${TT} width=${Math.max(2, p.b - p.a)} height=${ih} style="fill:${p.color}" opacity=".13"></rect><rect x=${p.a} y=${B - 4 - p.j * 5} width=${Math.max(3, p.b - p.a)} height="4" rx="2" style="fill:${p.color}"></rect>`)}
          ${showF ? svg`${all ? nothing : svg`<path d="${curve(fcP)}V${B}H${fcP[0][0]}Z" style="fill:${PV}" opacity=".1"></path>`}<path d=${curve(fcP)} fill="none" style="stroke:${PV}" stroke-width="1.8" stroke-dasharray="4 4"></path>` : nothing}
          ${on("sun") && hourly ? area(sun, K, PV, all ? 0 : 0.4) : nothing}${on("battery") ? area(soc, Z, BAT, all ? 0 : 0.2) : nothing}
          ${steps.map((p) => svg`${all ? nothing : svg`<path d="${p.d}V${B}H${p.a}Z" fill="url(#${id})" opacity=".12"></path>`}<path d=${p.d} fill="none" stroke="url(#${id})" stroke-width="2.2" stroke-linejoin="round"></path>`)}
          ${hourly ? hours.map((t) => { const q = new Date(t).getHours(); return svg`${q === 0 ? svg`${t > from ? svg`<path class="mid" d="M${X(t)} ${TT - 10}V${B}"></path>` : nothing}<text class="b" x=${X(t) + 4} y="10">${t === day0() ? T("today") : t === tomorrow() ? T("tomorrowL") : df(L, new Date(t), { weekday: "short", day: "numeric", month: "short" })}</text>` : nothing}${q % every === 0 ? svg`<text x=${X(t)} y=${h - 5} text-anchor=${t === from ? "start" : "middle"}>${q}</text>` : nothing}`; }) : bu.map((b, j) => (j % skip ? nothing : svg`<text x=${X((b.t + b.e) / 2)} y=${h - 5} text-anchor="middle">${df(L, new Date(b.t), x.e.period === "month" ? { month: "short" } : n <= 7 ? { weekday: "short" } : { day: "numeric" })}</text>`))}
          ${cur >= 0 && hourly ? svg`<path class="nl" d="M${X(x.now)} ${TT - 8}V${B}"></path><rect x=${Math.max(ML, Math.min(W - 38, X(x.now) - 19))} y=${TT - 24} width="38" height="16" rx="8" style="fill:var(--m-ink)"></rect><text class="mk nk" x=${Math.max(ML, Math.min(W - 38, X(x.now) - 19)) + 19} y=${TT - 12.3} text-anchor="middle">${T("now")}</text>` : nothing}${marks}</svg>${rec.map((p) => html`<span class="rm" style="left:${p.x}px;top:${p.y}px;--k:${p.color}" title="${p.name}, ${this._mClock(p.t)}">${ico(p.icon, 14)}</span>`)}` };
        this._mChartMemo[slot] = body;
      }
      const sl = sel ?? n - 1, q = (mid(sl) - from) / (to - from), sx = X(mid(sl)), empty = topic === "price" ? !hasP : topic === "battery" ? !soc.some((v) => v != null) : false;
      const over = sel == null || (live && hourly) ? nothing : html`<svg class="ov" width=${W} height=${h} aria-hidden="true">${hourly ? svg`<path class="cl2" d="M${sx} ${TT - 8}V${B}"></path>` : svg`<rect class="sel" x=${X(cells[sel][0])} y=${TT} width=${X(cells[sel][1]) - X(cells[sel][0])} height=${ih} rx="5"></rect>`}${[[hasP && ct != null, Y(ct), ct == null ? "" : this._mTone(x, ct / 100)], [on("battery") && sc != null, Z(sc), BAT], [on("sun") && hourly && sv != null, K(sv), PV]].map(([ok, y, c]) => (ok ? svg`<circle cx=${sx} cy=${y} r="4.8" style="fill:${c}" stroke="#fff" stroke-width="1.8"></circle>` : nothing))}</svg>`;
      return html`${opt.switch === false ? nothing : html`<div class="tps">${this._mSeg(this._mTopics(x), topic, (v) => this._mSet("topic", v), T("design"))}</div>`}${all ? html`<div class="chs">${[["price", T("price"), "var(--m-mid)", x.price.on], ["sun", T("sun"), PV, x.c.solar_power], ["fc", T("forecast"), PV, d.fc.length], ["battery", T("battery"), BAT, x.c.battery_soc], ["use", T("useT"), IN, true]].filter((c) => c[3]).map(([k, l, c]) => html`<button aria-pressed=${on(k)} style="--k:${c}" @click=${() => { const s = new Set(off.filter(Boolean)); s.has(k) ? s.delete(k) : s.add(k); this._mSet("off", [...s].join(",")); }}><i class=${k === "fc" ? "o" : ""}></i>${l}</button>`)}</div>` : opt.figures === false ? nothing : this._mFigures(x, topic, d)}
        ${read}<div class="cw ${x.stale ? "stale" : ""}" @pointerdown=${drag} @pointermove=${drag} @pointerup=${drag} @pointercancel=${drag}>${body.tpl}${over}${empty ? html`<div class="nod">${T(d.loaded || topic === "price" ? "noData" : "loading")}</div>` : nothing}</div>
        <div class="sl ${sel == null ? "off" : ""}" role="slider" tabindex="0" aria-label=${T("pick")} aria-valuemin="0" aria-valuemax=${n - 1} aria-valuenow=${sl} aria-valuetext=${lab(Math.min(sl, n - 1))} style="--l:${ML}px;--rr:${MR}px;--q:${q}" @pointerdown=${drag} @pointermove=${drag} @pointerup=${drag} @pointercancel=${drag} @keydown=${(e) => { const s = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (s) { e.preventDefault(); e.stopPropagation(); move(sl + s); } }}><i></i><b></b></div>${this._mLegend(x, topic, d, plans)}`;
    },
    /** The three figures above a topic. */
    _mFigures(x, topic, d) {
      const T = (k, ...a) => this._mT(k, ...a), K = (v) => this._mK(v), f = [], add = (v, l, c) => f.push([v, l, c]);
      if (topic === "price") { const box = (a, l) => { const p = priceSteps(x.price.pts, a, 96, 900000).filter((q) => q != null); return p.length ? html`<div class="dy"><b>${l}</b><span style="color:var(--m-lot)">▼ ${this._mN(Math.min(...p) * 100, 1)} ct</span><span style="color:var(--m-hi)">▲ ${this._mN(Math.max(...p) * 100, 1)} ct</span></div>` : nothing; }, l = [box(day0(), T("today")), box(tomorrow(), T("tomorrowL"))].filter((q) => q !== nothing); return x.P || x.range === "week" || !l.length ? nothing : html`<div class="dys" style="grid-template-columns:repeat(${l.length},1fr)">${l}</div>`; }
      if (topic === "sun") { add(K(x.P || x.range === "week" ? x.T.sun : x.daily.solar ?? x.T.sun), T("made"), PV); if (!x.P && x.range !== "week" && d.fc.length) { const a = (p, q) => sum((this._forecastPoints() || []).map((r) => (r.wh / 1000) * Math.max(0, Math.min(1, (Math.min(q, r.t + HOUR) - Math.max(p, r.t)) / HOUR)))); add(K(a(x.now, tomorrow())), T("restDay")); add(K(a(tomorrow(), plus(tomorrow(), 1))), T("fcTom")); } else if (x.T.out > 0.01) add(K(x.T.out), T("feed"), OUT); }
      if (topic === "battery") { if (!x.past && x.v.soc != null) add(`${this._mN(x.v.soc, 0)} %`, x.bat < -x.thr ? `${T("loads")} ${this._mW(-x.bat)}` : x.bat > x.thr ? `${T("supplies")} ${this._mW(x.bat)}` : T("level"), BAT); const dl = !x.P && x.range !== "week"; add(K(dl ? x.daily.battIn ?? x.T.cha : x.T.cha), T("charged")); add(K(dl ? x.daily.battOut ?? x.T.dis : x.T.dis), T("supplied")); }
      if (topic === "use") { add(K(x.P || x.range === "week" ? x.T.home : x.daily.home ?? x.T.home), T("useT")); add(K(x.T.in), T("fromGrid"), IN); add(K(Math.max(0, x.T.home - x.T.in)), T("own"), PV); }
      return f.length ? html`<div class="s3 fg" style="grid-template-columns:repeat(${f.length},1fr)">${f.map(([v, l, c]) => html`<div><b style=${c ? `color:${c}` : ""}>${v}</b><span>${l}</span></div>`)}</div>` : nothing;
    },
    _mLegend(x, topic, d, plans = []) {
      const l = topic === "use" ? [[this._mT("sun"), PV, sum(x.self)], [this._mT("battery"), BAT, sum(x.B.pos)], [this._mT("import"), IN, sum(x.G.pos)], [this._mT("feed"), OUT, sum(x.G.neg)]].filter((q) => q[2] > 0.01) : topic === "sun" ? [[this._mT("made"), PV]] : [];
      return html`<div class="lg">${l.map((q) => html`<span><i style="background:${q[1]}"></i>${q[0]}</span>`)}${topic === "sun" && d.fc.length && d.hourly ? html`<span><u class="da"></u>${this._mT("forecast")}</span>` : nothing}${topic === "price" ? plans.map((p) => html`<span><i style="background:${p.color}"></i>${p.name} ${p.t <= x.now ? this._mT("now").toLowerCase() : this._mClock(p.t)}</span>`) : nothing}</div>`;
    },

    // ---------- devices ----------
    _mDevices(x, W, opt = {}) {
      if (!x.devs.length) return nothing;
      const T = (k, ...a) => this._mT(k, ...a), can = x.single && x.ok && (x.e.period === "hour"), want = this._mGet("dev"), view = want === "clock" && !can ? "list" : want;
      const items = [["list", "mdi:format-list-bulleted", T("list")], ["pie", "mdi:chart-donut", T("pie")], ["bars", "mdi:chart-bar-stacked", T("perDay")], ...(can ? [["clock", "mdi:clock-outline", T("clock")]] : []), ["flow", "mdi:chart-sankey", T("flow")]];
      const label = x.P ? x.P.label : x.range === "week" ? T("week") : T("today"), all = [...x.devs, x.loose].filter((d) => d.kwh > 0.004 || (d.w || 0) > 15).sort((a, b) => b.kwh - a.kwh || (b.w || 0) - (a.w || 0));
      return html`<div class="mdev"><div class="sep">${ico("mdi:power-socket-de", 19, DEV)}<h3>${T("devices")}</h3><small>${view === "bars" ? "" : `${label}, ${this._mK(x.range === "week" || x.daily.home == null ? x.T.home : x.daily.home)}`}</small><i></i>${this._mIcons(items, view, (v) => { this._mPick = null; this._mSet("dev", v); })}</div>
        ${!x.ok ? html`<div class="empty2">${T("loading")}</div>` : view === "clock" ? this._mClockView(x, Math.min(W, opt.max || 344), all) : view === "flow" ? this._mSankey(x, W, all) : view === "pie" ? this._mPieView(x, W, all, opt.count || 6) : view === "bars" ? this._mDayBars(x, W) : this._mList(x, all, opt.count || 6)}</div>`;
    },
    /** Donut of all devices; the tapped one moves to the top of the list and is highlighted. */
    _mPieView(x, W, all, count) {
      const l = all.filter((d) => d.kwh > 0.004); if (!l.length) return html`<div class="empty2">${this._mT("noData")}</div>`;
      const S = 250, c = S / 2, r0 = 78, r1 = 114, tot = sum(l.map((d) => d.kwh)), pick = l.find((d) => d.i === this._mPick), P = (r, a) => `${(c + r * Math.cos(a)).toFixed(2)} ${(c + r * Math.sin(a)).toFixed(2)}`, tap = (i) => { this._mPick = this._mPick === i ? null : i; this.requestUpdate(); }; let a = -Math.PI / 2;
      const eur = pick ? pick.eur : x.e.costs?.total;
      return html`<div class="pie"><svg width=${S} height=${S} role="img" aria-label=${this._mT("pie")}>${l.map((d) => { const w = Math.min(d.kwh / tot, 0.9999) * 2 * Math.PI, g = Math.min(0.011, w * 0.2), A = a + g, E = a + w - g, big = w - 2 * g > Math.PI ? 1 : 0, o = pick === d ? r1 + 8 : r1; a += w; return svg`<path @click=${() => tap(d.i)} d="M${P(o, A)}A${o} ${o} 0 ${big} 1 ${P(o, E)}L${P(r0, E)}A${r0} ${r0} 0 ${big} 0 ${P(r0, A)}Z" style="fill:${d.color}" opacity=${!pick || pick === d ? 1 : 0.32}><title>${d.name}: ${this._mK(d.kwh)}</title></path>`; })}</svg>
        <button class="pc" @click=${() => { this._mPick = null; this.requestUpdate(); }}>${pick ? ico(pick.icon, 25, pick.color) : html`<small>${this._mT("total")}</small>`}<b>${this._mK(pick ? pick.kwh : tot)}</b><small>${pick ? `${pick.name}, ${this._mN((pick.kwh / tot) * 100, 0)} %` : ""}</small>${eur == null ? nothing : html`<small>${this._mN(eur, 2)} €</small>`}</button></div>${this._mList(x, pick ? [pick, ...all.filter((d) => d !== pick)] : all, count, { pick: pick?.i ?? null, tap, top: l[0].kwh })}`;
    },
    /** Stacked bars per day: the chosen days, or the week up to the chosen day. */
    _mDayBars(x, W) {
      const T = (k) => this._mT(k), own = x.e.period === "day" || x.e.period === "month", end = x.P ? x.P.end : x.now, spec = !x.past ? { id: "p7", start: plus(day0(), -6), end: x.now } : { id: `d${x.P.end}`, start: plus(x.P.end, -7), end: x.P.end, past: true };
      const e = own ? x.e : this._devEnergy(spec); if (!e?.loaded || (!own && e.stale)) return html`<div class="empty2">${T("loading")}</div>`;
      const b = e.buckets, n = b.length, devs = x.devs.map((d) => ({ d, v: e.per.find((q) => q.d.idx === d.i)?.vals.map((q) => q || 0) || new Array(n).fill(0) })), rest = { d: x.loose, v: e.home.map((h, i) => Math.max(0, h - sum(devs.map((q) => q.v[i])))) }, tot = (r) => sum(r.v), cur = !own && !x.past && x.spec.id === "today"; if (cur) [...devs, rest].forEach((r) => { r.v[n - 1] = r.d.kwh; }); const rows = [...devs, rest].filter((r) => tot(r) > 0.004).sort((p, q) => tot(q) - tot(p));
      if (!rows.length) return html`<div class="empty2">${T("noData")}</div>`;
      const day = b.map((_, i) => sum(rows.map((r) => r.v[i]))), mx = Math.max(0.1, ...day), h = 240, B = h - 20, ML = 26, bw = (W - ML - 4) / n, stp = [0.5, 1, 2, 5, 10, 20, 50, 100, 200, 500, 1000].find((s) => mx / s <= 4) ?? 2000, K = (v) => (v / mx) * (B - 22), L = this._mLang(), pk = this._mBar === undefined ? n - 1 : this._mBar != null && this._mBar < n ? this._mBar : null, mon = e.period === "month";
      const nm = (i, long) => (!mon && !(long === 0) && b[i].t === day0() ? T("today") : df(L, new Date(b[i].t), mon ? { month: long ? "long" : "short" } : long ? { weekday: "long", day: "numeric", month: "short" } : n > 8 ? { day: "numeric" } : { weekday: "short" })) + (!long && !mon && n <= 8 && bw > 40 && b[i].t !== day0() ? ` ${new Date(b[i].t).getDate()}.` : ""), skip = Math.ceil(n / (W / 34)), of = (r) => (pk == null ? tot(r) : r.v[pk]), sum2 = pk == null ? sum(day) : day[pk], eur = pk == null ? e.costs?.total : cur && pk === n - 1 ? x.e.costs?.total : e.bcost?.[pk], shown = rows.filter((r) => of(r) > 0.004).sort((p, q) => of(q) - of(p));
      return html`<div class="now"><b>${pk == null ? `${nm(0)} – ${nm(n - 1)}` : nm(pk, true)}</b><span>${this._mK(sum2)}</span>${eur == null ? nothing : html`<em>${this._mN(eur, 2)} €</em>`}${pk == null ? nothing : html`<button class="bk0" @click=${() => { this._mBar = null; this.requestUpdate(); }}>${T("total")}</button>`}</div>
        <svg class="db" width=${W} height=${h} role="img" aria-label=${T("perDay")}><text x=${ML - 5} y="10" text-anchor="end">kWh</text>${Array.from({ length: Math.floor(mx / stp) + 1 }, (_, j) => j * stp).map((v) => svg`<path class="gl" d="M${ML} ${B - K(v)}H${W - 4}"></path><text x=${ML - 5} y=${B - K(v) + 3.5} text-anchor="end">${this._mN(v, v % 1 ? 1 : 0)}</text>`)}
        ${b.map((_, i) => { const x0 = ML + i * bw; let y = B; return svg`<g @click=${() => { this._mBar = pk === i ? null : i; this.requestUpdate(); }} opacity=${pk == null || pk === i ? 1 : 0.5}><rect x=${x0} y="0" width=${bw} height=${h} fill="transparent"></rect>${rows.map((r) => { const q = K(r.v[i]); if (q < 0.3) return nothing; y -= q; return svg`<rect x=${x0 + bw * 0.13} y=${y.toFixed(1)} width=${bw * 0.74} height=${Math.max(0.6, q - (q > 3 ? 0.8 : 0)).toFixed(1)} rx=${Math.min(2, q / 2, bw * 0.1)} style="fill:${r.d.color}"></rect>`; })}${bw > 28 && day[i] > 0 ? svg`<text class=${pk === i ? "b" : ""} x=${x0 + bw / 2} y=${y - 5} text-anchor="middle">${this._mN(day[i], 1)}</text>` : nothing}${i % skip ? nothing : svg`<text class=${pk === i ? "b" : ""} x=${x0 + bw / 2} y=${h - 5} text-anchor="middle">${nm(i)}</text>`}</g>`; })}</svg>
        <div class="cl dl2">${shown.map((r) => html`<span><i style="background:${r.d.color}"></i><q>${r.d.name}</q><b>${this._mN(of(r), of(r) >= 100 ? 0 : of(r) < 1 ? 2 : 1)}</b></span>`)}</div>`;
    },
    _mList(x, all, count, o = {}) {
      if (!all.length) return html`<div class="empty2">${this._mT("noData")}</div>`; const top = Math.max(0.001, o.top ?? all[0].kwh), shown = this._mAll ? all : all.slice(0, count);
      return html`<div class="g1">${shown.map((d) => { const open = o.tap ? o.pick === d.i : this._mOpen === d.i; return html`<div class="t dv ${open ? "open" : ""} ${o.tap && open ? "hot" : ""}" style="--k:${d.color}"><button class="dr" aria-expanded=${open} @click=${() => { if (o.tap) return o.tap(d.i); this._mOpen = open ? null : d.i; this.requestUpdate(); }}><i class="fl" style="width:${(d.kwh / top) * 100}%"></i>${sym(d.icon, d.color)}<span class="tx"><b>${d.name}</b><small>${[d.w == null || x.past ? "" : this._mW(d.w), d.kids.length ? this._mT("kids", d.kids.join(", ")) : "", isNaN(d.soc ?? NaN) ? "" : `${this._mN(d.soc, 0)} %`].filter(Boolean).join(", ") || " "}</small></span><span class="rt"><b>${this._mK(d.kwh)}</b><small>${d.eur == null ? `${this._mN((d.kwh / Math.max(0.001, x.T.home)) * 100, 0)} %` : `${this._mN(d.eur, 2)} €`}</small></span></button>${open ? this._mDetail(x, d) : nothing}</div>`; })}
        ${all.length > count ? html`<button class="more" @click=${() => { this._mAll = !this._mAll; this.requestUpdate(); }}>${this._mAll ? this._mT("less") : this._mT("all", all.length)}</button>` : nothing}</div>`;
    },
    /** Opened row: the device's own bars, its share and the way to the full history. */
    _mDetail(x, d) {
      const n = d.vals.length, m = Math.max(0.001, ...d.vals), w = 100 / Math.max(1, n), pk = d.vals.indexOf(m), b = x.e.buckets, L = this._mLang(), nm = (i) => { const t = new Date(b[i].t); return x.e.period === "hour" ? `${t.getHours()}:00` : df(L, t, x.e.period === "month" ? { month: "short" } : { day: "numeric", month: "short" }); };
      return html`<div class="dd"><svg width="100%" height="58" viewBox="0 0 100 58" preserveAspectRatio="none" aria-hidden="true">${d.vals.map((v, i) => svg`<rect x=${i * w + w * 0.12} y=${56 - (v / m) * 54} width=${w * 0.76} height=${Math.max(0.6, (v / m) * 54)} style="fill:${d.color}" opacity=${i === pk ? 1 : 0.6}></rect>`)}</svg><div class="dx"><span>${n ? nm(0) : ""}</span><span>▲ ${n ? `${nm(pk)}, ${this._mN(m, 2)} kWh` : ""}</span><span>${n ? nm(n - 1) : ""}</span></div>
        <div class="df"><span>${this._mT("share")} <b>${this._mN((d.kwh / Math.max(0.001, x.T.home)) * 100, 0)} %</b></span>${d.eur == null ? nothing : html`<span>${this._mT("costs")} <b>${this._mN(d.eur, 2)} €</b></span>`}${d.entity ? html`<button class="bk0" @click=${() => this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId: d.entity }, bubbles: true, composed: true }))}>${this._mT("history")}</button>` : nothing}</div></div>`;
    },
    _mClockView(x, S, all) {
      const c0 = S / 2, R = c0 - 17, r0 = R * 0.5, A = (h) => ((h / 24) * 360 - 90) * (Math.PI / 180), P = (h, r) => `${(c0 + r * Math.cos(A(h))).toFixed(1)} ${(c0 + r * Math.sin(A(h))).toFixed(1)}`, arc = (a, b, i, o) => `M${P(a, o)}A${o} ${o} 0 0 1 ${P(b, o)}L${P(b, i)}A${i} ${i} 0 0 0 ${P(a, i)}Z`;
      const b = x.e.buckets, d0 = day0(b[0]?.t ?? Date.now()), top = Math.max(0.1, ...x.homeB), k = (R - 22 - r0) / top, big = all.slice(0, 6), rest = all.slice(6), pr = priceSteps(x.P ? [...(x.e.prices || []), ...x.price.pts].sort((p, q) => p.t - q.t) : x.price.pts, d0, 24), known = pr.filter((q) => q != null), lo = Math.min(...known), hi = Math.max(...known), today = !x.past, hn = (Date.now() - d0) / HOUR, pick = this._mh != null && this._mh < b.length ? this._mh : null;
      const cols = b.map((q, i) => { const hr = new Date(q.t).getHours(); let r = r0; return svg`<g @click=${() => { this._mh = pick === i ? null : i; this.requestUpdate(); }} style="cursor:pointer" opacity=${pick == null || pick === i ? 1 : 0.4}><path d=${arc(hr, hr + 1, r0, R - 18)} fill="transparent"></path>${[...big, { vals: b.map((_, j) => sum(rest.map((d) => d.vals[j]))), color: MUT }].map((d) => { const l = (d.vals[i] || 0) * k; if (l < 0.6) return nothing; const s = svg`<path d=${arc(hr + 0.08, hr + 0.92, r, r + l - 0.5)} style="fill:${d.color}"></path>`; r += l; return s; })}</g>`; });
      const w = pick == null ? null : x.homeB[pick];
      return html`<div class="ckw"><svg class="ck" width=${S} height=${S} role="img" aria-label=${this._mT("clock")}><circle cx=${c0} cy=${c0} r=${r0 - 3} fill="none" style="stroke:var(--m-line)" stroke-width="1"></circle>
        ${pr.map((q, i) => (q == null ? svg`<path d=${arc(i + 0.05, i + 0.95, R - 12, R)} style="fill:var(--m-trk)"></path>` : svg`<path d=${arc(i + 0.05, i + 0.95, R - 12, R)} style="fill:${TONE[band(q, lo, hi)]}" opacity=${today && i < Math.floor(hn) ? 0.38 : 1}></path>`))}
        ${[0, 6, 12, 18].map((i) => { const [a, z] = P(i, R + 10).split(" "); return svg`<text x=${a} y=${+z + 4} text-anchor="middle">${i}</text>`; })}${cols}
        ${today && hn < 24 ? svg`<path d="M${P(hn, r0 - 3)}L${P(hn, R + 2)}" style="stroke:var(--m-ink)" stroke-width="2.2" stroke-linecap="round"></path>` : nothing}
        <text class="c1" x=${c0} y=${c0 - 20} text-anchor="middle">${pick == null ? (x.P ? x.P.label : this._mT("today")) : `${new Date(b[pick].t).getHours()}:00`}</text><text class="c2" x=${c0} y=${c0 + 10} text-anchor="middle">${this._mN(pick == null ? x.T.home : w, pick == null ? 1 : 2)}</text><text class="c1" x=${c0} y=${c0 + 30} text-anchor="middle">${pick == null || pr[new Date(b[pick].t).getHours()] == null ? "kWh" : `kWh, ${this._mN(pr[new Date(b[pick].t).getHours()] * 100, 1)} ct`}</text></svg>
        <div class="cl">${(pick == null ? all : [...all].sort((p, q) => q.vals[pick] - p.vals[pick])).filter((d) => (pick == null ? d.kwh : d.vals[pick]) > 0.004).slice(0, 8).map((d) => html`<span><i style="background:${big.includes(d) ? d.color : MUT}"></i>${d.name}<b>${this._mN(pick == null ? d.kwh : d.vals[pick], pick == null ? 1 : 2)}</b></span>`)}</div></div>`;
    },
    _mSankey(x, W, all) {
      const live = !x.past && !x.P && this._mSk !== "sum", v = x.v, T = (k) => this._mT(k), min = live ? 10 : 0.02, say = (q) => (live ? this._mW(q) : this._mK(q));
      const L = (live ? [[T("sun"), pos(v.solar), PV], [T("battery"), pos(x.bat), BAT], [T("import"), pos(v.grid), IN]] : [[T("sun"), x.T.sun, PV], [T("battery"), x.T.dis, BAT], [T("import"), x.T.in, IN]]).filter((q) => q[1] > min);
      const dv = all.map((d) => [d.name, live ? pos(d.w) : d.kwh, d.i < 0 ? "var(--m-rest)" : d.color]).filter((q) => q[1] > min).sort((a, b) => b[1] - a[1]), big = dv.slice(0, 8), more = sum(dv.slice(8).map((q) => q[1])), R = [...big, ...(more > min ? [[`+${dv.length - 8}`, more, "var(--m-rest)"]] : []), ...(live ? [[T("charge"), pos(-x.bat), BAT], [T("feed"), pos(-v.grid), OUT]] : [[T("charge"), x.T.cha, BAT], [T("feed"), x.T.out, OUT]]).filter((q) => q[1] > min)];
      const sw = x.P || x.past ? nothing : this._mSeg([["now", T("now")], ["sum", x.range === "week" ? T("week") : T("today")]], live ? "now" : "sum", (id) => { this._mSk = id; this.requestUpdate(); });
      if (!L.length || !R.length) return html`${sw}<div class="empty2">${T("noData")}</div>`;
      const sL = sum(L.map((q) => q[1])), sR = sum(R.map((q) => q[1])), tot = Math.max(sL, sR), gap = 25, H = Math.max(230, R.length * 34 + 90), k = (H - 16 - gap * (R.length - 1)) / tot, xl = 84, xm = Math.max(140, W * 0.44), xr = W - 122, hm = tot * k; let ym = (H - hm) / 2, yl = (H - sL * k - gap * (L.length - 1)) / 2, y = ym, yr = (H - sR * k - gap * (R.length - 1)) / 2; const id = "sk" + this._uid;
      return html`${sw}<svg class="sk" width=${W} height=${H} role="img" aria-label=${T("flow")}>
        ${L.map(([n, q, c], j) => { const h = q * k, m = (xl + xm) / 2, o = svg`<defs><linearGradient id="${id}l${j}"><stop stop-color=${c} stop-opacity=".8"></stop><stop offset="1" stop-color=${c} stop-opacity=".35"></stop></linearGradient></defs><path d="M${xl} ${yl}C${m} ${yl} ${m} ${y} ${xm} ${y}V${y + h}C${m} ${y + h} ${m} ${yl + h} ${xl} ${yl + h}Z" fill="url(#${id}l${j})"></path><rect x=${xl - 5} y=${yl} width="6" height=${Math.max(3, h)} rx="3" fill=${c}></rect><text class="b" x=${xl - 11} y=${yl + h / 2 - 1} text-anchor="end">${say(q)}</text><text x=${xl - 11} y=${yl + h / 2 + 13} text-anchor="end">${n}</text>`; yl += h + gap; y += h; return o; })}
        ${((y = ym), R.map(([n, q, c], j) => { const h = q * k, hh = Math.max(3, h), m = (xm + xr) / 2, nm = n.length > 17 ? n.slice(0, 16) + "…" : n, o = svg`<defs><linearGradient id="${id}r${j}"><stop stop-color=${c} stop-opacity=".25"></stop><stop offset="1" stop-color=${c} stop-opacity=".85"></stop></linearGradient></defs><path d="M${xm + 9} ${y}C${m} ${y} ${m} ${yr} ${xr} ${yr}V${yr + hh}C${m} ${yr + hh} ${m} ${y + h} ${xm + 9} ${y + h}Z" fill="url(#${id}r${j})"></path><rect x=${xr} y=${yr} width="6" height=${hh} rx="3" fill=${c}></rect><text class="b" x=${xr + 13} y=${yr + hh / 2 - 1}>${say(q)}</text><text x=${xr + 13} y=${yr + hh / 2 + 12}>${nm}</text>`; y += h; yr += h + gap; return o; }))}
        <rect x=${xm} y=${ym} width="9" height=${hm} rx="4.5" style="fill:var(--m-ink)"></rect></svg>`;
    },

    // ---------- price ----------
    /** Cheapest start within the known prices for a run of the given length; now: starting right away is (almost) as good. */
    _mBest(x, hours) {
      const pts = x.price.pts, now = x.now, last = pts.length ? pts[pts.length - 1].t : 0; if (last < now) return null;
      const q = 900000, s0 = Math.floor(now / q) * q, n = Math.floor((last + HOUR - s0) / q), a = priceSteps(pts, s0, n, q), L = Math.max(1, Math.round((hours * HOUR) / q)); let b = -1, bv = Infinity, w = 0, nowV = null;
      for (let i = 0; i < n; i++) { if (a[i] == null) { w = 0; continue; } w++; if (w < L) continue; const st = i - L + 1, m = sum(a.slice(st, i + 1)) / L; if (st === 0) nowV = m; if (m < bv - 1e-6) { bv = m; b = st; } }
      if (b < 0) return null; const same = nowV != null && nowV - bv < 0.004; return { t: s0 + (same ? 0 : b) * q, v: same ? nowV : bv, nowV, now: same || b === 0 };
    },
    _mPlans(x) { return this._devices().map((d, i) => { const r = RUN[d.type] || [], h = parseFloat(d.run_hours ?? r[0]), k = parseFloat(d.run_kwh ?? r[1]); return h > 0 && k > 0 && d.recommend !== false ? { d: x.devs[i], h, k, b: this._mBest(x, h) } : null; }).filter((p) => p && p.b); },
    _mHero(x, heat = true) {
      const T = (k, ...a) => this._mT(k, ...a), cur = x.price.cur; if (cur == null) return html`<div class="empty2">${T(x.price.on ? "loading" : "noPrice")}</div>`;
      const b = band(cur, x.lo, x.hi), h0 = Math.floor(x.now / HOUR) * HOUR, nx = priceSteps(x.price.pts, h0, 36, HOUR), up = nx.findIndex((q, i) => i > 0 && q != null && band(q, x.lo, x.hi) > b), dn = nx.findIndex((q, i) => i > 0 && q != null && band(q, x.lo, x.hi) < b), txt = b === 0 ? (up > 0 ? T("until", this._mClock(h0 + up * HOUR)) : T("stay")) : dn > 0 ? T("later", this._mClock(h0 + dn * HOUR)) : T("stay");
      const p = Math.max(0.03, Math.min(1, (cur - x.lo) / (x.hi - x.lo || 1))), S = 74, R = 31, C = 2 * Math.PI * R;
      return html`<div class="hero"><div><small>${T("priceNow")}</small><strong style="color:${TONE[b]}">${this._mN(cur * 100, 1)}<em>ct</em></strong><span>${T(["cheapNow", "midNow", "dearNow"][b])}, ${txt}</span></div><span class="rgg"><svg width=${S} height=${S}><circle cx="37" cy="37" r=${R} fill="none" style="stroke:var(--m-trk)" stroke-width="6"></circle><circle cx="37" cy="37" r=${R} fill="none" style="stroke:${TONE[b]}" stroke-width="6" stroke-linecap="round" stroke-dasharray="${C * p} ${C}" transform="rotate(-90 37 37)"></circle></svg>${ico("mdi:cash", 27, TONE[b])}</span></div>${heat ? this._mHeat(x) : this._mFigures({ ...x, P: null, range: "" }, "price", {})}`;
    },
    _mHeat(x) {
      const d = day0(), n = Math.round((plus(d, 2) - d) / HOUR), p = priceSteps(x.price.pts, d, n, HOUR), end = p.findLastIndex((q) => q != null) + 1, m = end > 26 ? n : Math.round((plus(d, 1) - d) / HOUR), cur = Math.floor((x.now - d) / HOUR), s = this._mhs != null && this._mhs < m ? this._mhs : null;
      return html`<div class="ht">${p.slice(0, m).map((q, i) => (q == null ? html`<i class="no"></i>` : html`<i class="${i === (s ?? cur) ? "on" : ""}" title="${this._mClock(d + i * HOUR)}: ${this._mN(q * 100, 1)} ct" style="background:${TONE[band(q, x.lo, x.hi)]};opacity:${i < cur ? 0.32 : 1};height:${24 + ((q - x.lo) / (x.hi - x.lo || 1)) * 24}px" @click=${() => { this._mhs = s === i ? null : i; this.requestUpdate(); }}></i>`))}</div><div class="hx">${m > 26 ? html`<span>0</span><span>12</span><span>${this._mT("tomorrow")}</span><span>12</span><span>24</span>` : html`<span>0</span><span>6</span><span>12</span><span>18</span><span>24</span>`}</div>${s == null || p[s] == null ? nothing : html`<div class="hs"><b>${this._mClock(d + s * HOUR)}</b> ${this._mN(p[s] * 100, 1)} ct</div>`}`;
    },
    /** Recommended runs as stretches of time, for the chart. */
    _mMarks(x) { return this._mPlans(x).map((p) => { const t = this._mGo(p) ? x.now : p.b.t; return { t, e: t + p.h * HOUR, name: p.d.name, icon: p.d.icon, color: p.d.color }; }); },
    _mSave(p) { return (p.b.nowV == null ? 0 : p.b.nowV - p.b.v) * p.k; },
    _mGo(p) { return p.b.now || (p.b.nowV != null && this._mSave(p) < 0.03); },
    /** Battery: keep the charge for the next expensive hours, or use it because it is expensive now. */
    _mBatTip(x) {
      const soc = this._liveV().soc, cur = x.price.cur, T = (k, ...a) => this._mT(k, ...a); if (soc == null || isNaN(soc) || cur == null) return null;
      const h0 = Math.floor(x.now / HOUR) * HOUR, nx = priceSteps(x.price.pts, h0, 13, HOUR), b = band(cur, x.lo, x.hi), i = nx.findIndex((q, j) => j > 0 && q != null && band(q, x.lo, x.hi) === 2), k = nx.findIndex((q, j) => j > 0 && q != null && band(q, x.lo, x.hi) < 2);
      const rest = x.c.solar_power ? sum((this._forecastPoints() || []).map((r) => (r.wh / 1000) * Math.max(0, Math.min(1, (Math.min(tomorrow(), r.t + HOUR) - Math.max(x.now, r.t)) / HOUR)))) : 0, sub = `${this._mN(soc, 0)} %${rest > 0.05 ? `, ${T("sunRest", this._mN(rest, 1))}` : ""}`;
      if (soc < 10) return null; if (b === 2) return [sub, T("useIt"), k > 0 ? T("dearTill", this._mClock(h0 + k * HOUR)) : T("dearNow")]; return i > 0 ? [sub, T("keepIt"), T("dearFrom", this._mClock(h0 + i * HOUR))] : null;
    },
    _mPlanList(x, max = 9) {
      if (!x.price.on) return nothing; const l = this._mPlans(x).slice(0, max), T = (k, ...a) => this._mT(k, ...a), bt = this._mBatTip(x), row = (icon, color, name, sub, act, why) => html`<div class="t" style="--k:${color}"><div class="dr">${sym(icon, color)}<span class="tx"><b>${name}</b><small>${sub}</small></span><span class="rt"><b>${act}</b><small style="color:var(--m-lot)">${why}</small></span></div></div>`;
      return html`<div class="sep">${ico("mdi:clock-start", 19)}<h3>${T("start")}</h3>${x.past ? html`<small>${T("fromNow")}</small>` : nothing}<i></i></div>${l.length || bt ? html`<div class="g1">${l.map((p) => { const sv = this._mSave(p), go = this._mGo(p); return row(p.d.icon, p.d.color, p.d.name, `${this._mN(p.h, p.h % 1 ? 1 : 0)} ${T("hours")}, ${this._mN(p.k, 1)} kWh, ${this._mN((go ? p.b.nowV ?? p.b.v : p.b.v) * p.k, 2)} €`, go ? T("startNow") : T("from", this._mClock(p.b.t)), p.b.now || p.b.nowV == null ? T("cheapest") : go ? T("little") : T("saves", this._mN(sv, 2))); })}${bt ? row(socIcon(this._liveV().soc), BAT, T("battery"), ...bt) : nothing}</div>` : html`<p class="hint">${T("noPlan")}</p>`}`;
    },
    _mPriceStats(x) {
      const st = (v, l) => html`<div class="st"><b>${v}</b><span>${l}</span></div>`, y = this._costFor(plus(day0(), -1), x.price.pts), tt = priceSteps(x.price.pts, day0(), 24).filter((q) => q != null), l = [];
      if (!x.P && x.cost?.eur != null) l.push(st(`${this._mN(x.cost.eur, 2)} €`, this._mT("today"))); if (y?.eur != null) l.push(st(`${this._mN(y.eur, 2)} €`, this._mT("yesterday"))); if (tt.length) l.push(st(`${this._mN((sum(tt) / tt.length) * 100, 1)} ct`, this._mT("avg")));
      return l.length ? html`<div class="s3" style="grid-template-columns:repeat(${l.length},1fr)">${l}</div>` : nothing;
    },

    // ---------- pages ----------
    _mSub(x) { return [x.past ? "" : this._mW(x.home), x.daily.home != null ? `${x.P ? x.P.label : this._mT("today").toLowerCase()} ${this._mK(x.daily.home)}` : "", x.cost?.eur != null ? `${this._mN(x.cost.eur, 2)} €` : ""].filter(Boolean).join(", "); },
    _mHead(x) {
      const p = x.price.cur; if (this._config.embedded) return nothing;
      const bare = this._config.show_title === false;
      return html`<header class=${bare ? "bare" : ""}>${bare ? nothing : sym("mdi:lightning-bolt", "var(--m-mid)", 42)}<div class="tx">${bare ? nothing : html`<h2>${this._config.name || this._config.title || this._mT("title")}</h2>`}<small>${this._mSub(x)}</small></div>${p == null ? nothing : html`<button class="pr" style="--k:${this._mTone(x, p)}" @click=${() => { this._mPage = this._mPage === "price" ? "overview" : "price"; this.requestUpdate(); }} aria-label="${this._mT("priceNow")}: ${this._mN(p * 100, 1)} ct">${this._mN(p * 100, p < 0.1 ? 1 : 0)} ct</button>`}</header>`;
    },
    /** One node in detail: the familiar line chart with its own time ranges. */
    _mNodePage(mode) {
      const cur = this._histRange ?? this._config.history_range ?? "today", names = { solar: "sun", grid: "grid", accu: "battery", usage: "home" };
      return html`<div class="sep"><button class="rb" aria-label=${this._mT("back")} @click=${() => { this._mDet = null; this.requestUpdate(); }}>${ico("mdi:arrow-left", 20)}</button><h3>${this._mT(names[mode] || "history")}</h3><i></i></div>${this._period() ? nothing : html`<div class="ranges">${[["1h"], ["6h"], ["today"], ["24h"], ["48h"], ["7d"]].map(([id]) => html`<button class="rng ${id === cur ? "on" : ""}" @click=${() => { this._histRange = id; this._cursor = null; this.requestUpdate(); }}>${this._t("range_" + id)}</button>`)}</div>`}<div class="chartbody">${this._historyChart(this._config, mode)}</div>`;
    },
    _mMirror(x, W) {
      const T = (k, ...a) => this._mT(k, ...a), h = Math.max(1, x.home || 0), sun = Math.min(1, pos((x.v.solar || 0) - pos(-(x.v.grid || 0)) - pos(-x.bat)) / h), s = [], ct = x.price.cur, all = [...x.devs, x.loose].filter((d) => d.kwh > 0.004).sort((a, b) => b.kwh - a.kwh), top = Math.max(0.001, all[0]?.kwh || 0), kw = Math.abs(x.home || 0) >= 1000;
      if (!x.past && x.home != null) { if (sun > 0.02) s.push(T("sSun", this._mN(sun * 100, 0))); if (x.bat > x.thr) s.push(T("sBat", this._mW(x.bat))); if (x.v.grid > x.thr) s.push(T("sGrid", this._mW(x.v.grid)) + (ct == null ? "." : T("sFor", this._mN(ct * 100, 1)))); if (x.v.grid < -x.thr) s.push(T("sOut", this._mW(-x.v.grid))); }
      const fig = [[x.cost?.eur == null ? null : `${this._mN(x.cost.eur, 2)} €`, T("costs")], [x.daily.home == null ? null : this._mK(x.daily.home), T("home")], [x.aut == null ? null : `${this._mN(x.aut * 100, 0)} %`, T("autarky")], [x.v.soc == null ? null : `${this._mN(x.v.soc, 0)} %`, T("battery")]].filter((f) => f[0]);
      return html`<div class="ed"><div class="etop"><span>${df(this._mLang(), new Date(), { weekday: "long", hour: "2-digit", minute: "2-digit" })}</span></div><h1>${x.past ? this._mN(x.daily.home, 1) : this._mN(kw ? x.home / 1000 : x.home, kw ? 2 : 0)}<em>${x.past ? "kWh" : kw ? "kW" : "W"}</em></h1>${s.length ? html`<p>${s.join(" ")}</p>` : nothing}${this._mBars(x, W, true)}<div class="e3" style="grid-template-columns:repeat(${fig.length || 1},1fr)">${fig.map((f) => html`<div><b>${f[0]}</b><span>${f[1]}</span></div>`)}</div>${this._mRangeBar(x)}${this._mChart(x, W, 220)}
        <div class="el">${(this._mAll ? all : all.slice(0, 8)).map((d) => html`<button @click=${() => d.entity && this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId: d.entity }, bubbles: true, composed: true }))}><i style="background:${d.color}"></i><span>${d.name}</span><u><s style="width:${(d.kwh / top) * 100}%;background:${d.color}"></s></u><b>${this._mK(d.kwh)}</b><em>${d.eur == null ? "" : `${this._mN(d.eur, 2)} €`}</em></button>`)}</div>${all.length > 8 ? html`<button class="more" @click=${() => { this._mAll = !this._mAll; this.requestUpdate(); }}>${this._mAll ? T("less") : T("all", all.length)}</button>` : nothing}</div>`;
    },
    _mRender() {
      const c = this._config, host = this._mw || this.clientWidth || 400, pad = c.embedded ? 0 : 14, W = Math.max(270, host - pad * 2), x = this._mContext(), T = (k) => this._mT(k), sw = c.show_switches !== false, wide = c.layout === "modern" && c.wide_layout !== "off" && W >= 700;
      this._mHeader(x);
      let body;
      if (c.layout === "mirror") body = this._mMirror(x, W);
      else if (this._mDet) body = this._mNodePage(this._mDet);
      else if (wide) {
        const n = W >= 1000 ? 3 : 2, cw = Math.floor((W - 12 * (n - 1)) / n), iw = cw - 24, two = n === 3 ? cw * 2 + 12 - 24 : W - 24, P = (cls, col, b) => html`<section class="p ${cls}" style="--k:${col}">${b}</section>`;
        body = html`<div class="bento" style="grid-template-columns:repeat(${n},minmax(0,1fr))">${P("", PV, html`${sw ? this._mFlowSwitch() : nothing}${this._mFlow(x, iw)}`)}
          ${x.price.on ? P("", "var(--m-lo)", html`${this._mHero(x)}${this._mPlanList(x, 4)}`) : nothing}
          ${n === 3 && x.price.on ? P("", BAT, html`${this._mStats(x)}${this._mGet("flow") === "bars" ? this._mRings(x, iw) : this._mBars(x, iw, false, true)}`) : nothing}
          ${P(n === 3 && !x.price.on ? "" : "w2", OUT, html`${this._mRangeBar(x)}${this._mChart(x, n === 3 && !x.price.on ? iw : two, n === 3 ? 320 : 270)}${n === 3 && x.price.on ? nothing : this._mStats(x)}`)}${P(n === 2 ? "w2" : "", DEV, this._mDevices(x, n === 2 ? two : iw, { count: n === 3 ? 6 : 8 }))}</div>`;
      } else {
        const page = this._mPage === "price" && x.price.on ? "price" : "overview";
        body = html`${x.price.on || sw ? html`<div class="nav">${x.price.on ? this._mSeg([["overview", T("overview")], ["price", T("price")]], page, (id) => { this._mPage = id; this._ms = null; this.requestUpdate(); }, T("design")) : html`<span></span>`}${sw && page === "overview" ? this._mFlowSwitch() : nothing}</div>` : nothing}
          ${page === "price" ? html`${this._mHero(x, false)}${this._mPlanList(x)}<div class="gap"></div>${this._mRangeBar(x)}${this._mChart(x, W, 250, { topic: "price", switch: false, figures: false, marks: true })}${this._mPriceStats(x)}` : html`${c.show_flow === false ? nothing : this._mFlow(x, W)}${this._mStats(x)}${c.show_price === false && c.show_flow === false ? nothing : html`${this._mRangeBar(x)}${this._mChart(x, W)}`}${this._mDevices(x, W)}`}`;
      }
      return html`<ha-card class="m ${c.embedded ? "emb" : ""} ${c.reduce_effects ? "calm" : ""}" style="--pad:${pad}px">${c.layout === "mirror" || wide && c.embedded ? nothing : this._mHead(x)}${body}</ha-card>`;
    },
    /** Called after every render: follow the width of the card. */
    _mUpdated() {
      if (this._mro || typeof ResizeObserver === "undefined") return;
      this._mro = new ResizeObserver(() => { const w = Math.round(this.clientWidth); if (w && w !== this._mw) { this._mw = w; this.requestUpdate(); } }); this._mro.observe(this);
    },
    /** Title line for a surrounding window (Rondo), so that there is only one header. */
    _mHeader(x) { const s = [this._mSub(x), x.price.cur == null ? "" : `${this._mN(x.price.cur * 100, 0)} ct`].filter(Boolean).join(", "); if (this._mhd === s) return; this._mhd = s; if (this._config.embedded) queueMicrotask(() => this.dispatchEvent(new CustomEvent("hc-header", { bubbles: true, composed: true }))); },
  };

  const styles = css`
    ha-card.m { --m-ink: var(--primary-text-color, #f2f3f5); --m-mut: var(--secondary-text-color, #a2a5ad); --m-tile: color-mix(in srgb, var(--m-ink) 5%, transparent); --m-btn: color-mix(in srgb, var(--m-ink) 13%, transparent); --m-trk: color-mix(in srgb, var(--m-ink) 8%, transparent); --m-line: color-mix(in srgb, var(--m-ink) 20%, transparent); --m-rest: color-mix(in srgb, var(--m-ink) 46%, #6b7280);
      --m-pv: #ffd02e; --m-bat: #62d18c; --m-in: #ff8c3c; --m-out: #5ba4fc; --m-dev: #b79cff; --m-lo: #62d18c; --m-mid: #ffc447; --m-hi: #f0665b; --m-lot: #62d18c; --sk1: #24507f; --sk2: #87aecb; --gd1: #3f7a63; --gd2: #2b5c4b; --wl1: #f3efe8; --wl2: #cfc9c0;
      display: block; container-type: inline-size; padding: 0 var(--pad) 14px; font-size: 14px; color: var(--m-ink); overflow: hidden; -webkit-user-select: none; user-select: none; }
    ha-card.m.emb { background: none !important; box-shadow: none !important; border: 0 !important; -webkit-backdrop-filter: none !important; backdrop-filter: none !important; padding: 0 0 4px; border-radius: 0; }
    :host([data-design="light"]) ha-card.m, :host([data-design="frosted_light"]) ha-card.m { --m-pv: #f2b705; --m-bat: #2fb268; --m-in: #f47a1c; --m-out: #3a86ee; --m-dev: #8f6bea; --m-lo: #2fb268; --m-mid: #f2a800; --m-hi: #e4574c; --m-lot: #1c7f47; --sk1: #6fb1e8; --sk2: #d6ebf8; --gd1: #6fb08d; --gd2: #549a77; }
    :host([data-design="oled"]) ha-card.m, :host([data-design="mirror"]) ha-card.m { --m-pv: #ffcf1f; --m-bat: #3ddc7f; --m-in: #ff7a1f; --m-out: #3f97ff; --m-dev: #a782ff; --m-lo: #3ddc7f; --m-mid: #ffc01f; --m-hi: #ff5a5a; --m-lot: #3ddc7f; --m-tile: transparent; --m-btn: #1c1d21; --m-trk: #17181b; }
    ha-card.m .scn.nt { --sk1: #050a18; --sk2: #1d3050; --gd1: #17352c; --gd2: #0f251e; --wl1: #b9b8bd; --wl2: #85868f; } :host([data-design="oled"]) .m .scn { --sk1: #000; --sk2: #10233a; --gd1: #0e2a20; --gd2: #071912; }
    .m, .m * { box-sizing: border-box; }
    .m button { font: inherit; color: inherit; border: 0; background: none; padding: 0; cursor: pointer; text-align: inherit; -webkit-tap-highlight-color: transparent; -webkit-touch-callout: none; } .m :focus-visible { outline: 2.5px solid var(--m-out); outline-offset: 2px; }
    .m h2, .m h3, .m p { margin: 0; } .m small { font-size: 12px; color: var(--m-mut); } .m .i { display: grid; place-items: center; flex: none; width: var(--mdc-icon-size); height: var(--mdc-icon-size); pointer-events: none; } .m .efp-icon { width: var(--mdc-icon-size); height: var(--mdc-icon-size); } .m b { font-variant-numeric: tabular-nums; }
    .m header { display: flex; align-items: center; gap: 10px; padding: 14px 0 8px; } .m header.bare { padding: 4px 0 6px; } .m h2 { font-size: 18px; font-weight: 640; line-height: 1.25; } .m .tx { flex: 1; min-width: 0; line-height: 1.3; } .m .tx > * { display: block; white-space: nowrap; overflow: hidden; -webkit-mask: linear-gradient(90deg, #000 calc(100% - 20px), transparent); mask: linear-gradient(90deg, #000 calc(100% - 20px), transparent); } .m .tx b { font-size: 13px; font-weight: 600; }
    .m .sym { border-radius: 50%; display: grid; place-items: center; flex: none; color: var(--k); background: color-mix(in srgb, var(--k) 22%, var(--m-btn)); } .m .pr { height: 36px; min-width: 56px; padding: 0 13px; border-radius: 18px; background: var(--k) !important; color: #0a0b0d !important; font-weight: 700 !important; font-size: 13px !important; text-align: center; white-space: nowrap; flex: none; } .m .rb { width: 36px; height: 36px; border-radius: 50%; background: var(--m-btn); display: grid; place-items: center; }
    :host([data-design="mirror"]) .m .sym { background: none; box-shadow: inset 0 0 0 1px var(--m-line); } :host([data-design="mirror"]) .m .pr { background: none !important; color: var(--k) !important; box-shadow: inset 0 0 0 1.5px var(--k); } :host([data-design="light"]) .m .sym, :host([data-design="frosted_light"]) .m .sym { color: color-mix(in srgb, var(--k) 72%, #000); }
    .m .nav { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 2px 0 12px; } .m .seg, .m .isw { display: inline-flex; border-radius: 18px; padding: 3px; background: var(--m-trk); max-width: 100%; } .m .seg button { height: 30px; padding: 0 13px; border-radius: 15px; font-size: 12.5px; font-weight: 580; color: var(--m-mut); white-space: nowrap; } .m .isw button { width: 34px; height: 30px; border-radius: 15px; display: grid; place-items: center; color: var(--m-mut); } .m [aria-pressed="true"] { background: var(--m-btn) !important; color: var(--m-ink) !important; box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--m-ink) 14%, transparent); }
    .m > .seg, .m .p > .seg, .m .ed > .seg, .m .mdev > .seg { display: flex; width: max-content; margin: 8px auto 4px; }
    .m .fw { position: relative; margin: 0 0 6px; } .m .fs { position: absolute; left: 0; top: 0; pointer-events: none; overflow: visible; } .m .mb { fill: none; stroke-linecap: round; transition: stroke 0.6s; }
    .m .pg { transition: opacity 0.6s; pointer-events: none; } .m .ps { position: absolute; left: 0; top: 0; width: 372px; height: 292px; transform-origin: 0 0; pointer-events: none; } .m .pw { position: absolute; height: 16px; margin-top: -8px; transform-origin: 0 50%; overflow: hidden; contain: strict; } .m .live.pu { position: absolute; left: 0; top: 50%; width: 30px; border-radius: 6px; background: linear-gradient(90deg, transparent, var(--k) 78%, var(--hd, #fff)); will-change: transform; animation: mgo 1s linear infinite; } .m .live.still { animation-play-state: paused; } @keyframes mgo { from { transform: translateX(var(--a)); } to { transform: translateX(var(--z)); } }
    :host([data-design="light"]) .m .pu, :host([data-design="frosted_light"]) .m .pu { --hd: color-mix(in srgb, var(--k) 72%, #000); }
    .m .nd { position: absolute; width: 110px; margin-left: -55px; display: grid; justify-items: center; text-align: center !important; line-height: 1.2; touch-action: manipulation; } .m .nt { display: grid; justify-items: center; } .m .nd b { font-size: 13.5px; font-weight: 680; margin-top: 4px; } .m .nd small { font-size: 11.5px; white-space: nowrap; max-width: 110px; overflow: hidden; text-overflow: ellipsis; }
    .m .ci { position: relative; width: var(--z); height: var(--z); border-radius: 50%; display: grid; place-items: center; color: var(--m-mut); box-shadow: inset 0 0 0 2px var(--m-line); transition: box-shadow 0.3s, color 0.3s, transform 0.12s; } .m .nd.on .ci { color: var(--k); box-shadow: inset 0 0 0 2px var(--k), 0 0 14px color-mix(in srgb, var(--k) 34%, transparent); } .m.calm .nd.on .ci { box-shadow: inset 0 0 0 2px var(--k); } .m .nd:active .ci { transform: scale(0.94); }
    .m .ci.rg, .m .nd.on .ci.rg { box-shadow: none; color: var(--k); } .m .ci.rg::before { content: ""; position: absolute; inset: 0; border-radius: 50%; background: var(--ring); -webkit-mask: radial-gradient(circle, transparent calc(var(--z) / 2 - 4.5px), #000 calc(var(--z) / 2 - 3.5px)); mask: radial-gradient(circle, transparent calc(var(--z) / 2 - 4.5px), #000 calc(var(--z) / 2 - 3.5px)); }
    .m .bd { position: absolute; right: -4px; bottom: -3px; width: 21px; height: 21px; border-radius: 50%; background: var(--k); color: #0a0b0d; display: grid; place-items: center; --mdc-icon-size: 15px; }
    .m .nd.sd { display: flex; align-items: center; justify-content: flex-start; gap: 9px; width: 176px; margin-left: -28px; } .m .nd.sd .nt { justify-items: start; text-align: left; } .m .nd.sd b { margin-top: 0; } .m .nd.sm { width: 74px; margin-left: -37px; } .m .nd.sm .ci { box-shadow: none; color: var(--k); background: color-mix(in srgb, var(--k) 22%, var(--m-btn)); } .m .nd.sm:not(.on) .ci { opacity: 0.55; } .m .nd.sm b { font-size: 12.5px; } .m .nd.sm small { font-size: 11px; max-width: 72px; }
    .m .dl { display: inline-flex; align-items: center; gap: 4px; font-size: 12px; font-weight: 560; height: 17px; white-space: nowrap; font-variant-numeric: tabular-nums; color: var(--m-ink); } .m .di { position: relative; display: grid; place-items: center; --mdc-icon-size: 16px; width: 17px; height: 17px; } .m .di .db { position: absolute; right: -4px; bottom: -3px; --mdc-icon-size: 10px; }
    .m .hub { position: absolute; left: 50%; transform: translateX(-50%); display: flex; align-items: center; gap: 6px; height: 28px; padding: 0 12px 0 9px; border-radius: 14px; background: color-mix(in srgb, var(--m-dev) 22%, var(--m-trk)); font-size: 12.5px; white-space: nowrap; } .m .hub .i { color: var(--m-dev); } .m .hub span:last-child { color: var(--m-mut); }
    .m .lb { display: flex; justify-content: space-between; font-size: 12px; color: var(--m-mut); padding: 7px 6px 4px; } .m .tr { display: flex; gap: 2px; height: 36px; border-radius: 18px; overflow: hidden; background: var(--m-trk); } .m .tr button { display: flex; align-items: center; justify-content: center; gap: 5px; min-width: 0; overflow: hidden; white-space: nowrap; background: var(--k); color: #0a0b0d; font-size: 13px; transition: flex 0.4s; } .m .tr b { font-weight: 680; } .m .thin .tr { height: 8px; border-radius: 4px; }
    :host([data-design="mirror"]) .m .tr { background: none; gap: 4px; } :host([data-design="mirror"]) .m .tr button { background: none; color: var(--k); box-shadow: inset 0 0 0 1.5px var(--k); border-radius: 12px; } :host([data-design="mirror"]) .m .thin .tr button { background: var(--k); }
    .m .days { display: flex; flex-wrap: wrap; justify-content: center; gap: 5px 14px; padding: 10px 4px 2px; }
    .m .scn { position: relative; border-radius: 26px; overflow: hidden; } .m .scn.own { background: var(--m-trk); } .m .scn img { position: absolute; } .m .hb { position: absolute; display: flex; align-items: center; gap: 7px; height: 40px; padding: 0 13px 0 10px; border-radius: 20px; background: rgba(12, 14, 18, 0.66); color: #fff; line-height: 1.2; } .m .hb .i { color: var(--k); } .m .hb b { display: block; font-size: 13px; } .m .hb small { font-size: 11px; color: #dcdee5; white-space: nowrap; } .m .hb.g { left: 10px; top: 10px; } .m .hb.s { right: 10px; top: 10px; } .m .hb.h { left: 10px; bottom: 10px; } .m .hb.a { right: 10px; bottom: 10px; } .m .scn:not(.own) .hb.s { right: 74px; }
    .m .s3 { display: grid; gap: 8px; margin: 10px 0 4px; } .m .st { display: grid; justify-items: center; gap: 1px; padding: 9px 4px 8px; border-radius: 18px; background: var(--m-trk); } .m .st b { font-size: 15px; font-weight: 680; } .m .st span:last-child { font-size: 11.5px; color: var(--m-mut); } :host([data-design="oled"]) .m .st, :host([data-design="mirror"]) .m .st { background: none; } :host([data-design="mirror"]) .m :is(.st, .t, .p) { box-shadow: inset 0 0 0 1px #1d1e22; }
    .m .now { display: flex; align-items: center; gap: 3px 11px; min-height: 34px; padding: 2px 4px; font-size: 13px; flex-wrap: wrap; } .m .now > b { font-weight: 680; } .m .now span { display: inline-flex; align-items: center; gap: 5px; font-weight: 620; font-variant-numeric: tabular-nums; } .m .now i { width: 9px; height: 9px; border-radius: 3px; } .m .now i.c { border-radius: 50%; } .m .now small { margin-left: -6px; } .m .now em { font-style: normal; color: var(--m-mut); margin-left: auto; } .m .bk0 { height: 28px; padding: 0 12px; border-radius: 14px; background: var(--m-btn); font-size: 12px; font-weight: 620; margin-left: auto; } .m .now em + .bk0 { margin-left: 0; }
    .m .cw { touch-action: pan-y; cursor: pointer; } .m .cw.stale { opacity: 0.45; } .m .ch { display: block; } .m svg text { font: 500 10.5px var(--ha-font-family-body, Roboto, system-ui, sans-serif); fill: var(--m-mut); } .m svg .b { font-weight: 680; fill: var(--m-ink); } .m svg .mk { font-weight: 700; fill: #0a0b0d; } .m .gl { stroke: var(--m-ink); stroke-opacity: 0.1; } .m .mid { stroke: var(--m-ink); stroke-opacity: 0.32; stroke-dasharray: 3 4; } .m .nl { stroke: var(--m-ink); stroke-width: 1.5; stroke-opacity: 0.8; } .m .sel { fill: var(--m-ink); opacity: 0.09; }
    .m .sl { position: relative; height: 34px; cursor: pointer; touch-action: none; } .m .sl i { position: absolute; left: var(--l); right: var(--rr); top: 15px; height: 4px; border-radius: 2px; background: linear-gradient(90deg, var(--m-out) calc(var(--q) * 100%), var(--m-btn) 0); } .m .sl b { position: absolute; top: 5px; width: 24px; height: 24px; border-radius: 50%; background: #fff; box-shadow: 0 1px 6px rgba(0, 0, 0, 0.45); left: calc(var(--l) + (100% - var(--l) - var(--rr)) * var(--q) - 12px); } .m .sl.off b { opacity: 0.55; }
    .m .lg { display: flex; justify-content: center; flex-wrap: wrap; gap: 4px 15px; font-size: 12px; color: var(--m-mut); padding: 0 0 6px; } .m .lg span { display: flex; align-items: center; gap: 6px; } .m .lg i { width: 9px; height: 9px; border-radius: 3px; } .m .lg u { width: 16px; height: 3px; border-radius: 2px; background: linear-gradient(90deg, var(--m-lo), var(--m-mid), var(--m-hi)); }
    .m .sep { display: flex; align-items: center; gap: 8px; min-height: 36px; padding: 10px 0 8px 4px; } .m .sep h3 { font-size: 15px; font-weight: 620; } .m .sep > i { flex: 1; height: 1.5px; background: var(--m-line); min-width: 6px; } .m .sep small { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .m .g1 { display: grid; grid-template-columns: minmax(0, 1fr); gap: 7px; } .m .t { border-radius: 25px; background: var(--m-tile); overflow: hidden; } .m .dr { position: relative; display: flex; align-items: center; gap: 9px; width: 100%; min-height: 50px; padding: 0 14px 0 6px; } .m .dr > * { position: relative; } .m .dr .fl { position: absolute; left: 0; top: 0; bottom: 0; background: color-mix(in srgb, var(--k) 27%, transparent); border-radius: 0 9px 9px 0; transition: width 0.4s; } .m .rt { text-align: right; line-height: 1.3; white-space: nowrap; flex: none; } .m .rt b { display: block; font-size: 13px; font-weight: 660; } .m .rt small { font-variant-numeric: tabular-nums; } .m .more { height: 34px; width: 100%; text-align: center !important; font-size: 13px; font-weight: 580; color: var(--m-mut); }
    .m .dd { padding: 6px 16px 12px; animation: min 0.22s; } @keyframes min { from { opacity: 0; transform: translateY(-6px); } } .m .dd svg { display: block; } .m .dx { display: flex; justify-content: space-between; font-size: 11px; color: var(--m-mut); padding: 3px 0 6px; } .m .df { display: flex; align-items: center; gap: 14px; font-size: 13px; color: var(--m-mut); } .m .df b { color: var(--m-ink); }
    .m .ckw { display: grid; justify-items: center; gap: 6px; } .m .ck .c1 { font-size: 13px; } .m .ck .c2 { font-size: 34px; font-weight: 700; fill: var(--m-ink); } .m .cl { display: grid; grid-template-columns: 1fr 1fr; gap: 3px 18px; width: 100%; padding: 0 6px 6px; } .m .cl span { display: flex; align-items: center; gap: 7px; font-size: 12.5px; min-width: 0; white-space: nowrap; overflow: hidden; } .m .cl i { width: 9px; height: 9px; border-radius: 3px; flex: none; } .m .cl b { margin-left: auto; } .m .sk { display: block; margin: 4px 0; } .m .sk .b { font-size: 13px; } .m .sk text { font-size: 11.5px; }
    .m .hero { display: flex; align-items: center; justify-content: space-between; padding: 2px 6px 12px; } .m .hero small { font-size: 13px; } .m .hero strong { display: block; font-size: 50px; font-weight: 700; line-height: 1.08; letter-spacing: -1.5px; font-variant-numeric: tabular-nums; } .m .hero em { font-style: normal; font-size: 20px; margin-left: 6px; letter-spacing: 0; } .m .hero div > span { font-size: 13px; } .m .rgg { display: grid; place-items: center; } .m .rgg > * { grid-area: 1 / 1; }
    .m .ht { display: flex; align-items: flex-end; gap: 2px; height: 50px; padding: 0 4px; } .m .ht i { flex: 1; border-radius: 3px; cursor: pointer; } .m .ht .no { height: 10px; background: var(--m-trk); cursor: default; } .m .ht .on { outline: 2px solid var(--m-ink); opacity: 1 !important; } .m .hx { display: flex; justify-content: space-between; font-size: 11px; color: var(--m-mut); padding: 5px 4px 2px; } .m .hs { text-align: center; font-size: 13px; padding: 4px; } .m .hint { font-size: 13px; color: var(--m-mut); padding: 0 6px 6px; } .m .gap { height: 6px; } .m .empty2 { display: grid; place-items: center; min-height: 90px; color: var(--m-mut); font-size: 13px; }
    .m .bento { display: grid; gap: 12px; } .m .p { border-radius: 26px; background: var(--m-tile); padding: 12px; min-width: 0; } .m .p > .isw { display: flex; width: max-content; margin: 0 auto -36px 0; position: relative; z-index: 2; } .m .p:has(> .lb) > .isw, .m .p:has(> .scn) > .isw { margin-bottom: 8px; } .m .w2 { grid-column: span 2; } :host([data-design="oled"]) .m .p { box-shadow: inset 0 0 0 1px #1d1e22; }
    .m .ed { padding: 16px 2px 0; } .m .etop { color: var(--m-mut); } .m .ed h1 { font-size: clamp(72px, 25cqw, 108px); line-height: 1; font-weight: 200; letter-spacing: -5px; margin: 12px 0 6px; } .m .ed h1 em { font-style: normal; font-size: 27px; letter-spacing: 0; margin-left: 12px; color: var(--m-mut); } .m .ed p { font-size: 17px; line-height: 1.45; font-weight: 300; margin: 0 0 14px; } .m .e3 { display: grid; margin: 16px 0 8px; } .m .e3 b { display: block; font-size: 17px; font-weight: 500; } .m .e3 span { font-size: 12px; color: var(--m-mut); }
    .m .el { margin-top: 6px; } .m .el button { width: 100%; display: grid; grid-template-columns: 8px minmax(0, 116px) 1fr 66px 48px; align-items: center; gap: 8px; height: 36px; font-size: 13.5px; border-top: 1px solid color-mix(in srgb, var(--m-ink) 9%, transparent); } .m .el i { width: 8px; height: 8px; border-radius: 50%; } .m .el span { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; } .m .el u { height: 3px; } .m .el s { display: block; height: 3px; border-radius: 2px; } .m .el b { font-weight: 500; text-align: right; } .m .el em { font-style: normal; color: var(--m-mut); text-align: right; }
    .m .datebar { padding: 4px 0; } .m .datebar select, .m .dnav, .m .dlabel, .m .dtoday, .m .ddate { border: 0 !important; border-radius: 18px; height: 34px; background: var(--m-trk) !important; } .m .dnav { width: 34px; text-align: center !important; } .m .dlabel ha-icon, .m .dtoday { color: var(--m-out) !important; } .m .ranges { justify-content: center; } .m .rng { border-radius: 12px; padding: 5px 11px; border: 0; background: none !important; font-size: 12px; } .m .rng.on { background: var(--m-btn) !important; color: var(--m-ink); }
    @media (prefers-reduced-motion: reduce) { .m * { animation: none !important; transition: none !important; } .m .pg { display: none; } }

    /* classic layout in the colours and shapes of Rondo (classic_look: rondo) */
    ha-card.rl { --rl-t: color-mix(in srgb, var(--primary-text-color) 8%, transparent); --rl-b: color-mix(in srgb, var(--primary-text-color) 14%, transparent); }
    .rl .datebar select, .rl .dnav, .rl .dlabel, .rl .dtoday { border: 0 !important; border-radius: 18px !important; height: 36px; background: var(--rl-t) !important; } .rl .dnav { width: 36px; }
    .rl .tabs { background: var(--rl-t); border-radius: 18px; padding: 3px; gap: 0; } .rl .tab { border: 0; height: 30px; border-radius: 15px; font-weight: 580; padding: 0 11px; font-size: 12.5px; } .rl .tab.on { background: var(--rl-b); color: var(--primary-text-color); } .rl .ranges { justify-content: center; } .rl .rng { border-radius: 12px; padding: 5px 12px; border: 0; background: none !important; font-size: 12px; } .rl .rng.on { background: var(--rl-b) !important; color: var(--primary-text-color); }
    .rl .txt .lbl, .rl .devitem .lbl, .rl .huis .lbl, .rl .rl { font-size: 11.5px; } .rl .node .ic, .rl .huis .ic { background: none !important; border: 0; border-radius: 50%; box-shadow: inset 0 0 0 2px currentColor, 0 0 14px color-mix(in srgb, currentColor 30%, transparent); } .rl .devitem .ic { border-radius: 50%; border-color: transparent !important; } .rl .day { font-size: 12px; font-weight: 560; }
    .rl .yaxis, .rl .xaxis .tick { font-size: 10.5px; } .rl .pmark span { border-radius: 8px; padding: 0 7px; font-size: 10px; line-height: 16px; } .rl .nowline { background: var(--primary-text-color); box-shadow: none; width: 1.5px; } .rl .nowline::before { display: none; }
    .rl .scrub input { -webkit-appearance: none; appearance: none; background: none; height: 28px; } .rl .scrub input::-webkit-slider-runnable-track { height: 4px; border-radius: 2px; background: var(--rl-b); } .rl .scrub input::-webkit-slider-thumb { -webkit-appearance: none; width: 24px; height: 24px; margin-top: -10px; border-radius: 50%; background: #fff; box-shadow: 0 1px 6px rgba(0, 0, 0, 0.45); } .rl .scrub input::-moz-range-track { height: 4px; border-radius: 2px; background: var(--rl-b); } .rl .scrub input::-moz-range-thumb { width: 24px; height: 24px; border: 0; border-radius: 50%; background: #fff; }
    .m .cw { position: relative; } .m .ov { position: absolute; left: 0; top: 0; pointer-events: none; } .m .cl2 { stroke: var(--m-ink); stroke-width: 1.5; stroke-opacity: 0.55; stroke-dasharray: 3 3; } .m .nl { stroke-width: 2; stroke-opacity: 1; } .m svg .nk { fill: var(--m-nk, #0a0b0d); } :host([data-design="light"]) .m, :host([data-design="frosted_light"]) .m { --m-nk: #fff; } .m .nod { position: absolute; inset: 40px 0 20px; display: grid; place-items: center; color: var(--m-mut); font-size: 13px; pointer-events: none; }
    .m .rm { position: absolute; width: 22px; height: 22px; margin: -11px 0 0 -11px; border-radius: 50%; background: var(--k); color: #0a0b0d; display: grid; place-items: center; box-shadow: 0 0 0 2px rgba(0, 0, 0, 0.55); pointer-events: none; } .m .tps { display: flex; justify-content: center; padding: 6px 0 2px; } .m .tps .seg button { padding: 0 11px; } @container (max-width: 372px) { .m .tps .seg button { padding: 0 7.5px; font-size: 12px; } } .m .now.two { min-height: 50px; gap: 3px 9px; align-content: center; }
    .m .chs { display: flex; flex-wrap: wrap; justify-content: center; gap: 4px; padding: 8px 0 4px; } .m .chs button { display: flex; align-items: center; gap: 5px; height: 30px; padding: 0 8px; border-radius: 15px; font-size: 12px; font-weight: 600; background: var(--m-trk) !important; color: var(--m-mut) !important; } .m .chs i { width: 9px; height: 9px; border-radius: 3px; background: var(--k); opacity: 0.45; } .m .chs i.o { background: none; box-shadow: inset 0 0 0 2px var(--k); } .m .chs [aria-pressed="true"] { background: color-mix(in srgb, var(--k) 20%, var(--m-trk)) !important; color: var(--m-ink) !important; box-shadow: inset 0 0 0 1.5px var(--k); } .m .chs [aria-pressed="true"] i { opacity: 1; }
    .m .fg { text-align: center; } .m .fg b { display: block; font-size: 16px; font-weight: 680; } .m .fg span { font-size: 11.5px; color: var(--m-mut); } .m .dys { display: grid; gap: 8px; margin: 8px 0 2px; } .m .dy { display: flex; flex-wrap: wrap; gap: 1px 10px; padding: 8px 14px; border-radius: 18px; background: var(--m-trk); font-size: 12.5px; font-weight: 620; font-variant-numeric: tabular-nums; } .m .dy b { width: 100%; } .m .lg u.da { background: none; height: 0; border-top: 2px dashed var(--m-pv); border-radius: 0; }
    .m .pie { position: relative; width: 250px; margin: 6px auto 12px; } .m .pie svg { display: block; overflow: visible; } .m .pie path { cursor: pointer; transition: opacity 0.2s; } .m .pc { position: absolute; left: 50%; top: 50%; width: 140px; height: 140px; margin: -70px 0 0 -70px; border-radius: 50%; display: grid; align-content: center; justify-items: center; text-align: center !important; line-height: 1.25; } .m .pc b { font-size: 21px; font-weight: 700; } .m .pc small { max-width: 132px; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
    .m .hot { box-shadow: inset 0 0 0 1.5px var(--k); background: color-mix(in srgb, var(--k) 12%, var(--m-tile)); animation: mhot 0.32s cubic-bezier(0.2, 0.85, 0.2, 1); } @keyframes mhot { from { transform: translateY(46px); opacity: 0.2; } } .m .db { display: block; } .m .db g { cursor: pointer; transition: opacity 0.2s; } .m .cl.dl2 { padding: 8px 6px 6px; } .m .cl q { quotes: none; overflow: hidden; text-overflow: ellipsis; } .m .sep .isw button { width: 31px; }
    @media (prefers-reduced-motion: reduce) { .m .hot { animation: none; } }
  `;
  return { methods, styles, RUN };
})();

// ---- src/energy-flow-price-card-editor.js ----




function cleanDeviceName(n) {
  return String(n)
    .replace(/[_\s]*(energy|energie|verbrauch|consumption|total|gesamt|kwh|zähler|zaehler)\b/gi, "")
    .replace(/\s{2,}/g, " ").trim() || String(n);
}
function guessDeviceType(name) {
  const n = String(name).toLowerCase();
  const rules = [
    ["wallbox", /wallbox|ladestation|charger|go-?e|easee|keba|wattpilot/],
    ["car", /\bauto\b|\bcar\b|tesla|cupra|\bid\.|\bev\b|e-?auto|fahrzeug/],
    ["heatpump", /w(ä|ae)rmepumpe|heat ?pump|altherma|vitocal|wp\b/],
    ["ac", /klima|air ?con|\bac\b|split/],
    ["waterheater", /durchlauf|boiler|warmwasser|water ?heater/],
    ["washer", /waschmaschine|washer|washing/],
    ["dryer", /trockner|dryer/],
    ["dishwasher", /sp(ü|ue)l|dishwasher/],
    ["oven", /backofen|\bofen\b|oven/],
    ["hob", /herd|kochfeld|induktion|hob|stove/],
    ["pool", /pool/],
    ["gardenpump", /pumpe|pump/],
    ["heater", /heizstab|heizung|heater|infrarot/],
  ];
  for (const [id, re] of rules) if (re.test(n)) return id;
  return "other";
}

class EnergyFlowPriceCardEditor extends LitElement {
  static get properties() {
    return { hass: {}, _config: {} };
  }

  setConfig(config) {
    this._config = { ...config };
    if (!Array.isArray(this._config.cars)) this._config.cars = [];
  }

  _t(key) {
    return t(resolveLang(this._config?.language, this.hass), key);
  }

  _get(key, fallback) { return this._config?.[key] ?? fallback ?? ""; }

  _emit(next) {
    this._config = next;
    this.dispatchEvent(
      new CustomEvent("config-changed", { detail: { config: next }, bubbles: true, composed: true })
    );
  }

  _toggle(key, ev) { this._emit({ ...this._config, [key]: ev.target.checked }); }

  _pickEntity(key, ev) {
    const v = ev.detail?.value ?? ev.target.value;
    const next = { ...this._config };
    if (v) next[key] = v; else delete next[key];
    this._emit(next);
  }

  _color(key, ev) { this._emit({ ...this._config, [key]: ev.target.value }); }
  _hours(ev) { this._emit({ ...this._config, price_hours: parseInt(ev.target.value, 10) }); }

  _resetColors() {
    const next = { ...this._config };
    ["color_solar", "color_battery", "color_grid", "color_grid_export", "color_car", "color_home", "color_day_in", "color_day_out"].forEach((k) => { next[k] = DEFAULTS[k]; });
    next.price_stops = DEFAULT_PRICE_STOPS.map((s) => ({ ...s }));
    this._emit(next);
  }

  _cars() { return Array.isArray(this._config?.cars) ? this._config.cars : []; }

  _carChange(i, field, ev) {
    const cars = this._cars().map((c) => ({ ...c }));
    const val = ev.detail?.value ?? ev.target.value;
    if (val === "" || val == null) delete cars[i][field]; else cars[i][field] = val;
    this._emit({ ...this._config, cars });
  }

  // Import the "individual devices" of the HA energy dashboard: name + energy (kWh) sensor,
  // the matching power (W) sensor of the same device, and a type/icon guessed from the name.
  async _importEnergyDevices() {
    const T = (k) => this._t(k);
    let prefs;
    try { prefs = await this.hass.callWS({ type: "energy/get_prefs" }); } catch (e) { prefs = null; }
    const list = prefs?.device_consumption || [];
    if (!list.length) { this._importMsg = T("ed_import_none"); this.requestUpdate(); return; }
    const cars = this._cars().map((c) => ({ ...c }));
    const haveE = new Set(cars.map((c) => c.energy).filter(Boolean));
    const haveP = new Set(cars.map((c) => c.power).filter(Boolean));
    let added = 0;
    for (const d of list) {
      const e = d.stat_consumption;
      if (!e || haveE.has(e)) continue;
      const st = this.hass.states[e];
      const name = cleanDeviceName(d.name || st?.attributes?.friendly_name || e);
      let power = d.stat_rate || this._findPowerSensor(e);
      if (power && haveP.has(power)) power = null;
      const type = guessDeviceType(name);
      const preset = DEVICE_PRESETS.find((x) => x.id === type) || DEVICE_PRESETS[DEVICE_PRESETS.length - 1];
      const dev = { type, icon: preset.icon, name, energy: e };
      if (power) { dev.power = power; haveP.add(power); }
      cars.push(dev);
      haveE.add(e);
      added++;
    }
    this._importMsg = added ? T("ed_import_done").replace("{n}", added) : T("ed_import_nothing");
    if (added) this._emit({ ...this._config, cars });
    else this.requestUpdate();
  }

  _findPowerSensor(energyId) {
    const ents = this.hass.entities || {};
    const dev = ents[energyId]?.device_id;
    if (!dev) return null;
    const isPower = (id) => {
      const a = this.hass.states[id]?.attributes || {};
      return a.device_class === "power" || ["W", "kW"].includes(a.unit_of_measurement);
    };
    const cands = Object.values(ents)
      .filter((x) => x.device_id === dev && x.entity_id?.startsWith("sensor.") && isPower(x.entity_id))
      .map((x) => x.entity_id);
    return cands[0] || null;
  }

  _addCar(type = "car") {
    const cars = this._cars().map((c) => ({ ...c }));
    const preset = DEVICE_PRESETS.find((p) => p.id === type) || DEVICE_PRESETS[0];
    const name = this._t("dev_" + preset.id);
    const same = cars.filter((c) => (c.type || "car") === preset.id).length;
    cars.push({ type: preset.id, icon: preset.icon, name: same ? `${name} ${same + 1}` : name, power: "" });
    this._emit({ ...this._config, cars });
  }

  _carType(i, type) {
    const cars = this._cars().map((c) => ({ ...c }));
    const old = DEVICE_PRESETS.find((p) => p.id === (cars[i].type || "car"));
    const preset = DEVICE_PRESETS.find((p) => p.id === type) || DEVICE_PRESETS[0];
    // follow the preset's icon/name unless the user picked their own
    if (!cars[i].icon || (old && cars[i].icon === old.icon)) cars[i].icon = preset.icon;
    if (!cars[i].name || (old && cars[i].name === this._t("dev_" + old.id))) cars[i].name = this._t("dev_" + preset.id);
    cars[i].type = preset.id;
    if (preset.id !== "car") { delete cars[i].soc; delete cars[i].charging; }
    this._emit({ ...this._config, cars });
  }

  _anchorVal(key) {
    const a = this._config.visual_anchors?.[key];
    if (a) return a;
    if (key === "grid") return this._config.solar_position === "left" ? DEFAULT_ANCHORS.grid_right : DEFAULT_ANCHORS.grid_left;
    return DEFAULT_ANCHORS[key];
  }
  _anchorChange(key, axis, ev) {
    const va = { ...(this._config.visual_anchors || {}) };
    va[key] = { ...this._anchorVal(key), [axis]: parseInt(ev.target.value, 10) };
    this._emit({ ...this._config, visual_anchors: va });
  }
  _resetAnchors() {
    const next = { ...this._config };
    delete next.visual_anchors;
    this._emit(next);
  }

  // Grid / battery source: one signed entity or two separate ones (power or daily energy).
  _srcBlock(kind, energy) {
    const T = (k) => this._t(k);
    const c = this._config;
    const modeKey = energy ? `energy_${kind}_mode` : `${kind}_mode`;
    const defMode = energy ? "dual" : (kind === "grid" ? "single" : "dual");
    const mode = c[modeKey] ?? defMode;
    const single = energy ? `energy_${kind}` : `${kind}_power`;
    const invKey = energy ? `energy_${kind}_invert` : `${kind}_invert`;
    const pos = energy ? (kind === "grid" ? "energy_grid_import" : "energy_battery_discharge") : (kind === "grid" ? "grid_import_power" : "battery_discharge_power");
    const neg = energy ? (kind === "grid" ? "energy_grid_export" : "energy_battery_charge") : (kind === "grid" ? "grid_export_power" : "battery_charge_power");
    const sfx = energy ? "_e" : "";
    return html`
      <div class="srcblock">
        <label class="sel-row">
          <span class="srchead">${T(`ed_src_${kind}${sfx}`)}</span>
          <select @change=${(e) => this._emit({ ...this._config, [modeKey]: e.target.value })}>
            <option value="single" ?selected=${mode === "single"}>${T("ed_src_single")}</option>
            <option value="dual" ?selected=${mode === "dual"}>${T("ed_src_dual")}</option>
          </select>
        </label>
        ${mode === "single" ? html`
          ${this._entity(single, T(`ed_${kind}_single${sfx}`), energy ? ["sensor"] : undefined)}
          <div class="sw-row"><ha-switch .checked=${c[invKey] === true} @change=${(e) => this._toggle(invKey, e)}></ha-switch><span class="sw-lbl" @click=${(e) => e.currentTarget.previousElementSibling?.click()}>${T(`ed_${kind}_invert`)}</span></div>` : html`
          ${this._entity(pos, T(`ed_${kind}_pos${sfx}`), energy ? ["sensor"] : undefined)}
          ${this._entity(neg, T(`ed_${kind}_neg${sfx}`), energy ? ["sensor"] : undefined)}`}
      </div>`;
  }

  // Upload (HA image upload, like the picture card) and pick from the media folder.
  _imagePickers() {
    const T = (k) => this._t(k);
    if (!customElements.get("ha-selector")) return nothing;
    const uploaded = (this._config.house_image_url || "").startsWith("/api/image/serve/") ? this._config.house_image_url : "";
    const media = this._config.house_image_media
      ? { entity_id: "", media_content_id: this._config.house_image_media, media_content_type: "image/png" } : undefined;
    return html`
      <div class="pickrow">
        <span class="picklbl">${T("ed_house_upload")}</span>
        <ha-selector .hass=${this.hass} .selector=${{ image: { original: true } }} .value=${uploaded}
          @value-changed=${(e) => {
            const v = e.detail?.value;
            const next = { ...this._config };
            delete next.house_image_media;
            if (v) next.house_image_url = v; else if (uploaded) delete next.house_image_url;
            this._emit(next);
          }}></ha-selector>
      </div>
      <div class="pickrow">
        <span class="picklbl">${T("ed_house_media")}</span>
        <ha-selector .hass=${this.hass} .selector=${{ media: { accept: ["image/*"] } }} .value=${media}
          @value-changed=${(e) => {
            const id = e.detail?.value?.media_content_id;
            const next = { ...this._config };
            if (id) { next.house_image_media = id; delete next.house_image_url; } else delete next.house_image_media;
            this._emit(next);
          }}></ha-selector>
      </div>`;
  }

  // Forecast sources from the energy dashboard; with several solar systems each card can pick its own.
  _forecastSources() {
    const T = (k) => this._t(k);
    if (!this._fcSrc && this.hass?.callWS && !this._fcSrcBusy) {
      this._fcSrcBusy = true;
      (async () => {
        let ids = [];
        try {
          const prefs = await this.hass.callWS({ type: "energy/get_prefs" });
          ids = (prefs?.energy_sources || []).filter((x) => x.type === "solar").flatMap((x) => x.config_entry_solar_forecast || []);
        } catch (e) { /* ignore */ }
        let titles = {};
        try {
          const entries = await this.hass.callWS({ type: "config_entries/get" });
          for (const e of entries || []) titles[e.entry_id] = `${e.title} (${e.domain})`;
        } catch (e) { /* ignore */ }
        this._fcSrc = [...new Set(ids)].map((id) => ({ id, title: titles[id] || id }));
        this.requestUpdate();
      })();
    }
    const list = this._fcSrc || [];
    if (list.length < 2) return nothing;
    const chosen = Array.isArray(this._config.solar_forecast_entries) ? this._config.solar_forecast_entries : [];
    const toggle = (id, on) => {
      const set = new Set(chosen.length ? chosen : list.map((x) => x.id));
      if (on) set.add(id); else set.delete(id);
      const arr = [...set];
      const next = { ...this._config };
      if (!arr.length || arr.length === list.length) delete next.solar_forecast_entries; else next.solar_forecast_entries = arr;
      this._emit(next);
    };
    return html`<div class="note">${T("ed_forecast_sources")}</div>
      ${list.map((x) => html`<label class="chk"><input type="checkbox" .checked=${!chosen.length || chosen.includes(x.id)}
        @change=${(e) => toggle(x.id, e.target.checked)} /> ${x.title}</label>`)}`;
  }

  // ha-icon-picker is lazy-loaded by Home Assistant; fall back to a text field until it exists.
  _iconPicker(value, label, onChange) {
    const own = html`<label class="sel-row"><span>${this._t("ed_own_icon")}</span>
      <select @change=${(e) => e.target.value && onChange(e.target.value)}>
        <option value="" ?selected=${!value?.startsWith("efp:")}>—</option>
        <option value="efp:heat-pump" ?selected=${value === "efp:heat-pump"}>${this._t("dev_heatpump")}</option>
      </select></label>`;
    return html`${own}${this._iconPicker2(value, label, onChange)}`;
  }

  _iconPicker2(value, label, onChange) {
    if (customElements.get("ha-icon-picker")) {
      return html`<ha-icon-picker .hass=${this.hass} .value=${value} .label=${label}
        @value-changed=${(e) => onChange(e.detail?.value ?? "")}></ha-icon-picker>`;
    }
    return html`<label class="sel-row"><span>${label}</span>
      <input class="carname-input" .value=${value} placeholder="mdi:power-plug" @change=${(e) => onChange(e.target.value)} /></label>`;
  }

  _entity(key, label, domains) {
    return html`<ha-entity-picker .hass=${this.hass} .value=${this._get(key)} .label=${label}
      .includeDomains=${domains} allow-custom-entity @value-changed=${(e) => this._pickEntity(key, e)}></ha-entity-picker>`;
  }

  _removeCar(i) {
    const cars = this._cars().map((c) => ({ ...c }));
    cars.splice(i, 1);
    this._emit({ ...this._config, cars });
  }

  _stops() {
    const s = this._config?.price_stops;
    return Array.isArray(s) && s.length ? s : DEFAULT_PRICE_STOPS;
  }
  _stopChange(i, field, ev) {
    const stops = this._stops().map((s) => ({ ...s }));
    stops[i][field] = field === "value" ? parseFloat(ev.target.value) : ev.target.value;
    this._emit({ ...this._config, price_stops: stops });
  }
  _addStop() {
    const stops = this._stops().map((s) => ({ ...s }));
    const last = stops[stops.length - 1];
    stops.push({ value: +(last.value + 0.1).toFixed(2), color: last.color });
    this._emit({ ...this._config, price_stops: stops });
  }
  _removeStop(i) {
    const stops = this._stops().map((s) => ({ ...s }));
    if (stops.length <= 2) return;
    stops.splice(i, 1);
    this._emit({ ...this._config, price_stops: stops });
  }

  // Layout and default views
  _viewSection() {
    const T = (k) => this._t(k), c = this._config, lay = c.layout ?? "classic";
    const pick = (key, def, opts) => html`<label class="sel-row"><span>${T(key === "layout" ? "ed_layout_kind" : "ed_" + key)}</span>
      <select @change=${(e) => this._emit({ ...c, [key]: e.target.value })}>${opts.map((v) => html`<option value=${v} ?selected=${(c[key] ?? def) === v}>${T(`ed_${key}_${v}`)}</option>`)}</select></label>`;
    return html`<div class="section">
      <div class="head">${T("ed_view")}</div>
      ${pick("layout", "classic", ["classic", "modern", "mirror"])}
      ${lay === "classic" ? pick("classic_look", "original", ["original", "rondo"]) : nothing}
      ${lay === "modern" ? html`
        ${pick("flow_view", "rings", ["rings", "bars", "house"])}
        ${pick("devices_style", "list", ["list", "pie", "bars", "clock", "flow"])}
        ${pick("chart_view", "price", ["price", "sun", "battery", "use", "all"])}
        ${pick("wide_layout", "auto", ["auto", "off"])}
        <div class="sw-row"><ha-switch .checked=${c.show_title !== false} @change=${(e) => this._toggle("show_title", e)}></ha-switch><span class="sw-lbl" @click=${(e) => e.currentTarget.previousElementSibling?.click()}>${T("ed_show_title")}</span></div>
        <div class="sw-row"><ha-switch .checked=${c.show_switches !== false} @change=${(e) => this._toggle("show_switches", e)}></ha-switch><span class="sw-lbl" @click=${(e) => e.currentTarget.previousElementSibling?.click()}>${T("ed_show_switches")}</span></div>` : nothing}
      <div class="note">${T("ed_layout_help_" + lay)}</div>
    </div>`;
  }

  // Run time and energy per run: basis of the best start time
  _planFields(car, i) {
    if ((this._config.layout ?? "classic") !== "modern") return nothing;
    const T = (k) => this._t(k), r = MODERN.RUN[car.type || "car"] || [];
    const set = (k, v) => { const cars = this._cars().map((x) => ({ ...x })); const n = parseFloat(v); if (isNaN(n)) delete cars[i][k]; else cars[i][k] = Math.max(0, n); this._emit({ ...this._config, cars }); };
    return html`<label class="sel-row"><span>${T("ed_run_hours")}</span><span class="numwrap"><input class="num" type="number" min="0" step="0.5" placeholder=${r[0] ?? ""} .value=${String(car.run_hours ?? "")} @change=${(e) => set("run_hours", e.target.value)} /> h</span></label>
      <label class="sel-row"><span>${T("ed_run_kwh")}</span><span class="numwrap"><input class="num" type="number" min="0" step="0.1" placeholder=${r[1] ?? ""} .value=${String(car.run_kwh ?? "")} @change=${(e) => set("run_kwh", e.target.value)} /> kWh</span></label>`;
  }

  render() {
    if (!this.hass || !this._config) return nothing;
    const T = (k) => this._t(k);
    const showFlow = this._config.show_flow !== false;
    const showPrice = this._config.show_price !== false;
    const displayZero = this._config.display_zero === true;
    const hours = this._config.price_hours ?? 24;
    const lookbackHours = this._config.price_lookback_hours ?? 2;
    const lang = this._config.language ?? "auto";
    const priceProfile = PRICE_PROFILES[this._config.price_profile] ? this._config.price_profile : "default";
    const useTibberService = this._config.price_use_tibber_service === true;

    const entityFields = [
      { key: "solar_power", label: T("ed_solar_power") },
      { key: "battery_soc", label: T("ed_battery_soc") },
      ...(useTibberService ? [] : [{ key: "price_entity", label: T("ed_price_entity") }]),
      { key: "price_history_entity", label: T("ed_price_history_entity") },
      { key: "gas_price_entity", label: T("ed_gas_price_entity") },
    ];
    const colorFields = [
      { key: "color_solar", label: T("ed_color_solar") },
      { key: "color_battery", label: T("ed_color_battery") },
      { key: "color_grid", label: T("ed_color_grid") },
      { key: "color_grid_export", label: T("ed_color_grid_export") },
      { key: "color_car", label: T("ed_color_car") },
      { key: "color_home", label: T("ed_color_home") },
      { key: "color_day_in", label: T("ed_color_day_in") },
      { key: "color_day_out", label: T("ed_color_day_out") },
    ];

    return html`
      <div class="root">
        ${this._viewSection()}
        <div class="section">
          <div class="head">${T("ed_display")}</div>
          <div class="sw-row"><ha-switch .checked=${showFlow} @change=${(e) => this._toggle("show_flow", e)}></ha-switch><span class="sw-lbl" @click=${(e) => e.currentTarget.previousElementSibling?.click()}>${T("ed_show_flow")}</span></div>
          <div class="sw-row"><ha-switch .checked=${showPrice} @change=${(e) => this._toggle("show_price", e)}></ha-switch><span class="sw-lbl" @click=${(e) => e.currentTarget.previousElementSibling?.click()}>${T("ed_show_price")}</span></div>
          <div class="sw-row"><ha-switch .checked=${displayZero} @change=${(e) => this._toggle("display_zero", e)}></ha-switch><span class="sw-lbl" @click=${(e) => e.currentTarget.previousElementSibling?.click()}>${T("ed_display_zero")}</span></div>
          <label class="sel-row">
            <span>${T("ed_flow_min_power")}</span>
            <span class="numwrap"><input class="num" type="number" min="0" step="1" .value=${String(this._config.flow_min_power ?? 5)}
              @change=${(e) => { const v = parseFloat(e.target.value); this._emit({ ...this._config, flow_min_power: isNaN(v) ? 5 : Math.max(0, v) }); }} /> W</span>
          </label>
          <div class="note">${T("ed_flow_min_power_note")}</div>
          <div class="sw-row"><ha-switch .checked=${this._config.battery_ring !== false} @change=${(e) => this._toggle("battery_ring", e)}></ha-switch><span class="sw-lbl" @click=${(e) => e.currentTarget.previousElementSibling?.click()}>${T("ed_battery_ring")}</span></div>
          <div class="sw-row"><ha-switch .checked=${this._config.car_ring !== false} @change=${(e) => this._toggle("car_ring", e)}></ha-switch><span class="sw-lbl" @click=${(e) => e.currentTarget.previousElementSibling?.click()}>${T("ed_car_ring")}</span></div>
          <div class="sw-row"><ha-switch .checked=${this._config.use_visual_layout === true} @change=${(e) => this._toggle("use_visual_layout", e)}></ha-switch><span class="sw-lbl" @click=${(e) => e.currentTarget.previousElementSibling?.click()}>${T("ed_visual_layout")}</span></div>
          ${this._config.use_visual_layout === true || this._config.layout === "modern" && this._config.flow_view === "house" ? html`
            <div class="subblock">
              <div class="slider-row">
                <span>${T("ed_house_scale")}: <b>${this._config.house_image_scale ?? 100}%</b></span>
                <input type="range" min="30" max="130" step="5" .value=${this._config.house_image_scale ?? 100}
                  @input=${(e) => this._emit({ ...this._config, house_image_scale: parseInt(e.target.value, 10) })} />
              </div>
              <label class="sel-row">
                <span>${T("ed_house_label_pos")}</span>
                <select @change=${(e) => this._emit({ ...this._config, house_label_position: e.target.value })}>
                  ${["left", "above", "below"].map((v) => html`<option value=${v} ?selected=${(this._config.house_label_position ?? "left") === v}>${T("ed_house_label_" + v)}</option>`)}
                </select>
              </label>
              ${this._entity("house_image_entity", T("ed_house_image"), ["image"])}
              ${this._imagePickers()}
              <input class="carname-input" .value=${this._config.house_image_url ?? ""} placeholder=${T("ed_house_image_url")}
                @change=${(e) => { const next = { ...this._config }; if (e.target.value) next.house_image_url = e.target.value.trim(); else delete next.house_image_url; delete next.house_image_media; this._emit(next); }} />
              <div class="note">${T("ed_house_image_note")}</div>
              <details class="anchors">
                <summary>${T("ed_anchors")}</summary>
                <div class="note">${T("ed_anchor_note")}</div>
                ${["grid", "solar", "battery", "devices"].map((k) => {
                  const a = this._anchorVal(k);
                  const lbl = k === "devices" ? T("ed_cars") : T(k);
                  return html`<div class="anchor-row">
                    <span class="anchor-lbl">${lbl}</span>
                    <label>${T("ed_anchor_x")} <b>${a.x}%</b><input type="range" min="0" max="100" .value=${a.x} @input=${(e) => this._anchorChange(k, "x", e)} /></label>
                    <label>${T("ed_anchor_y")} <b>${a.y}%</b><input type="range" min="0" max="100" .value=${a.y} @input=${(e) => this._anchorChange(k, "y", e)} /></label>
                  </div>`;
                })}
                <button class="reset" @click=${() => this._resetAnchors()}>${T("ed_reset_anchors")}</button>
              </details>
            </div>` : nothing}
          <label class="sel-row">
            <span>${T("ed_solar_position")}</span>
            <select .value=${this._config.solar_position ?? "right"} @change=${(e) => this._emit({ ...this._config, solar_position: e.target.value })}>
              <option value="right">${T("ed_solar_right")}</option>
              <option value="left">${T("ed_solar_left")}</option>
            </select>
          </label>
          <label class="sel-row">
            <span>${T("ed_wire_style")}</span>
            <select .value=${this._config.wire_style ?? "dashed"} @change=${(e) => this._emit({ ...this._config, wire_style: e.target.value })}>
              <option value="dashed">${T("ed_wire_style_dashed")}</option>
              <option value="neon">${T("ed_wire_style_neon")}</option>
            </select>
          </label>
          <label class="sel-row">
            <span>Design</span>
            <select @change=${(e) => this._emit({ ...this._config, design: e.target.value })}>
              ${HA_DESIGN.options(resolveLang(this._config?.language, this.hass)).map((o) => html`<option value=${o.value} ?selected=${(this._config.design ?? "auto") === o.value}>${o.label}</option>`)}
            </select>
          </label>
          <label class="sel-row">
            <span>${T("ed_icon_shape")}</span>
            <select @change=${(e) => this._emit({ ...this._config, icon_shape: e.target.value })}>
              ${["square", "round"].map((v) => html`<option value=${v} ?selected=${(this._config.icon_shape ?? "square") === v}>${T("ed_icon_shape_" + v)}</option>`)}
            </select>
          </label>
          <div class="sw-row"><ha-switch .checked=${this._config.reduce_effects === true} @change=${(e) => this._toggle("reduce_effects", e)}></ha-switch><span class="sw-lbl" @click=${(e) => e.currentTarget.previousElementSibling?.click()}>${T("ed_reduce_effects")}</span></div>
          <label class="sel-row">
            <span>${T("ed_date_selection")}</span>
            <select @change=${(e) => this._emit({ ...this._config, date_selection: e.target.value })}>
              ${["auto", "card", "none"].map((v) => html`<option value=${v} ?selected=${(this._config.date_selection ?? "auto") === v}>${T("ed_date_sel_" + v)}</option>`)}
            </select>
          </label>
          <div class="note">${T("ed_date_selection_note")}</div>
          <label class="sel-row">
            <span>${T("ed_language")}</span>
            <select .value=${lang} @change=${(e) => this._emit({ ...this._config, language: e.target.value })}>
              <option value="auto">${T("ed_lang_auto")}</option>
              <option value="nl">Nederlands</option>
              <option value="en">English</option>
              <option value="de">Deutsch</option>
            </select>
          </label>
        </div>

        <div class="section">
          <div class="head">${T("ed_entities")}</div>
          <div class="note">${T("ed_home_note")}</div>
          <div class="sw-row"><ha-switch .checked=${useTibberService} @change=${(e) => this._toggle("price_use_tibber_service", e)}></ha-switch><span class="sw-lbl" @click=${(e) => e.currentTarget.previousElementSibling?.click()}>${T("ed_price_tibber_service")}</span></div>
          <div class="note">${T("ed_price_tibber_service_note")}</div>
          ${this._srcBlock("grid", false)}
          ${this._srcBlock("battery", false)}
          ${entityFields.map(
            (f) => html`
              <ha-entity-picker
                .hass=${this.hass}
                .value=${this._get(f.key)}
                .label=${f.label}
                allow-custom-entity
                @value-changed=${(e) => this._pickEntity(f.key, e)}
              ></ha-entity-picker>`
          )}
        </div>

        <div class="section">
          <div class="head">${T("ed_daily")}</div>
          <div class="sw-row"><ha-switch .checked=${this._config.show_daily_energy !== false} @change=${(e) => this._toggle("show_daily_energy", e)}></ha-switch><span class="sw-lbl" @click=${(e) => e.currentTarget.previousElementSibling?.click()}>${T("ed_show_daily")}</span></div>
          <div class="sw-row"><ha-switch .checked=${this._config.show_ratios !== false} @change=${(e) => this._toggle("show_ratios", e)}></ha-switch><span class="sw-lbl" @click=${(e) => e.currentTarget.previousElementSibling?.click()}>${T("ed_show_ratios")}</span></div>
          <div class="sw-row"><ha-switch .checked=${this._config.home_show_costs !== false} @change=${(e) => this._toggle("home_show_costs", e)}></ha-switch><span class="sw-lbl" @click=${(e) => e.currentTarget.previousElementSibling?.click()}>${T("ed_home_costs")}</span></div>
          ${this._config.show_daily_energy !== false ? html`
            <div class="note">${T("ed_daily_note")}</div>
            ${this._entity("energy_solar", T("ed_energy_solar"), ["sensor"])}
            ${this._srcBlock("grid", true)}
            ${this._srcBlock("battery", true)}` : nothing}
        </div>

        <div class="section">
          <div class="head">${T("ed_forecast")}</div>
          <div class="sw-row"><ha-switch .checked=${this._config.solar_forecast !== false} @change=${(e) => this._toggle("solar_forecast", e)}></ha-switch><span class="sw-lbl" @click=${(e) => e.currentTarget.previousElementSibling?.click()}>${T("ed_forecast_show")}</span></div>
          ${this._config.solar_forecast !== false ? html`
            <div class="sw-row"><ha-switch .checked=${this._config.solar_forecast_node !== false} @change=${(e) => this._toggle("solar_forecast_node", e)}></ha-switch><span class="sw-lbl" @click=${(e) => e.currentTarget.previousElementSibling?.click()}>${T("ed_forecast_node")}</span></div>` : nothing}
          ${this._config.solar_forecast !== false ? this._forecastSources() : nothing}
          <div class="note">${T("ed_forecast_note")}</div>
        </div>

        <div class="section">
          <div class="head">${T("ed_cars")}</div>
          <div class="note">${T("ed_car_note")}</div>
          <label class="sel-row">
            <span>${T("ed_device_colors")}</span>
            <select @change=${(e) => this._emit({ ...this._config, device_colors: e.target.value })}>
              ${["energy", "auto"].map((v) => html`<option value=${v} ?selected=${(this._config.device_colors ?? "energy") === v}>${T("ed_device_colors_" + v)}</option>`)}
            </select>
          </label>
          <div class="importrow">
            <button class="add" @click=${() => this._importEnergyDevices()}><ha-icon icon="mdi:import"></ha-icon> ${T("ed_import_energy")}</button>
            ${this._importMsg ? html`<span class="importmsg">${this._importMsg}</span>` : nothing}
          </div>
          <div class="addrow">
            <select class="addsel" @change=${(e) => { this._newType = e.target.value; }}>
              ${DEVICE_PRESETS.map((p) => html`<option value=${p.id} ?selected=${(this._newType || "car") === p.id}>${T("dev_" + p.id)}</option>`)}
            </select>
            <button class="add" @click=${() => this._addCar(this._newType || "car")}>${T("ed_add_device")}</button>
          </div>
          <label class="sel-row">
            <span>${T("ed_car_display")}</span>
            <select @change=${(e) => this._emit({ ...this._config, car_mode: e.target.value })}>
              ${[["row", T("ed_car_row")], ["scroll", T("ed_car_scroll")], ["merged", T("ed_car_merged")]].map(([v, l]) => html`
                <option value=${v} ?selected=${(this._config.car_mode ?? "row") === v}>${l}</option>`)}
            </select>
          </label>
          ${(this._config.car_mode ?? "row") === "row" ? html`
            <label class="sel-row">
              <span>${T("ed_dev_collapse")}</span>
              <select @change=${(e) => this._emit({ ...this._config, devices_collapse: e.target.value })}>
                ${["expanded", "collapsed", "top"].map((v) => html`<option value=${v} ?selected=${(this._config.devices_collapse ?? "expanded") === v}>${T("ed_dev_collapse_" + v)}</option>`)}
              </select>
            </label>
            ${this._config.devices_collapse === "top" ? html`
              <label class="sel-row">
                <span>${T("ed_dev_top_n")}</span>
                <span class="numwrap"><input class="num" type="number" min="1" max="50" step="1" .value=${String(this._config.devices_top_n ?? 4)}
                  @change=${(e) => this._emit({ ...this._config, devices_top_n: Math.max(1, parseInt(e.target.value, 10) || 4) })} /></span>
              </label>` : nothing}` : nothing}
          ${this._config.car_mode === "scroll" ? html`
            <div class="slider-row">
              <span>${T("ed_car_interval")}: <b>${this._config.car_scroll_interval ?? 5}s</b></span>
              <input type="range" min="2" max="15" step="1" .value=${this._config.car_scroll_interval ?? 5}
                @input=${(e) => this._emit({ ...this._config, car_scroll_interval: parseInt(e.target.value, 10) })} />
            </div>` : nothing}
          ${this._cars().length === 0 ? html`<div class="note">${T("ed_no_cars")}</div>` : nothing}
          ${this._cars().map((car, i) => {
            const type = car.type || "car";
            const preset = DEVICE_PRESETS.find((p) => p.id === type) || DEVICE_PRESETS[0];
            return html`
              <div class="carblock">
                <div class="carhead">
                  <span class="devicon">${renderIcon(car.icon || preset.icon)}</span>
                  <input type="text" class="carname-input" placeholder=${T("ed_car_name")} .value=${car.name ?? ""}
                    @change=${(e) => this._carChange(i, "name", e)} />
                  <button class="mini" @click=${() => this._removeCar(i)} title=${T("ed_remove_car")}>✕</button>
                </div>
                <label class="sel-row">
                  <span>${T("ed_device_type")}</span>
                  <select @change=${(e) => this._carType(i, e.target.value)}>
                    ${DEVICE_PRESETS.map((p) => html`<option value=${p.id} ?selected=${p.id === type}>${T("dev_" + p.id)}</option>`)}
                  </select>
                </label>
                ${this._iconPicker(car.icon || preset.icon, T("ed_device_icon"), (v) => this._carChange(i, "icon", { detail: { value: v } }))}
                <ha-entity-picker .hass=${this.hass} .value=${car.power ?? ""} .label=${type === "car" ? T("ed_car_power") : T("ed_device_power")}
                  allow-custom-entity @value-changed=${(e) => this._carChange(i, "power", e)}></ha-entity-picker>
                ${type === "car" ? html`
                  <ha-entity-picker .hass=${this.hass} .value=${car.charging ?? ""} .label=${T("ed_car_charging")}
                    allow-custom-entity @value-changed=${(e) => this._carChange(i, "charging", e)}></ha-entity-picker>
                  <ha-entity-picker .hass=${this.hass} .value=${car.soc ?? ""} .label=${T("ed_car_soc")}
                    allow-custom-entity @value-changed=${(e) => this._carChange(i, "soc", e)}></ha-entity-picker>` : nothing}
                ${this._config.show_daily_energy !== false ? html`
                  <ha-entity-picker .hass=${this.hass} .value=${car.energy ?? ""} .label=${T("ed_device_energy")}
                    .includeDomains=${["sensor"]} allow-custom-entity @value-changed=${(e) => this._carChange(i, "energy", e)}></ha-entity-picker>` : nothing}
                <label class="sel-row">
                  <span>${T("ed_dev_show")}</span>
                  <select @change=${(e) => this._carChange(i, "show", { target: { value: e.target.value === "default" ? "" : e.target.value } })}>
                    ${["default", "always", "active"].map((v) => html`<option value=${v} ?selected=${(car.show || "default") === v}>${T("ed_dev_show_" + v)}</option>`)}
                  </select>
                </label>
                <label class="sel-row">
                  <span>${T("ed_dev_min_power")}</span>
                  <span class="numwrap"><input class="num" type="number" min="0" step="1" placeholder=${String(this._config.flow_min_power ?? 5)}
                    .value=${car.min_power ?? ""}
                    @change=${(e) => { const cars = this._cars().map((x) => ({ ...x })); const v = parseFloat(e.target.value); if (isNaN(v)) delete cars[i].min_power; else cars[i].min_power = Math.max(0, v); this._emit({ ...this._config, cars }); }} /> W</span>
                </label>
                ${this._planFields(car, i)}
                <label class="color">
                  <span>${T("ed_device_color")}</span>
                  <span class="colorwrap">
                    <input type="color" .value=${car.color || this._get("color_car", DEFAULTS.color_car)} @input=${(e) => this._carChange(i, "color", e)} />
                    ${car.color ? html`<button class="mini" @click=${() => this._carChange(i, "color", { target: { value: "" } })}>✕</button>` : nothing}
                  </span>
                </label>
              </div>`;
          })}
        </div>

        <div class="section">
          <div class="head">${T("ed_actions")}</div>
          ${[["tap_action", "graph"], ["hold_action", "more-info"]].map(([key, def]) => html`
            <label class="sel-row">
              <span>${T(key === "layout" ? "ed_layout_kind" : "ed_" + key)}</span>
              <select .value=${this._config[key] ?? def} @change=${(e) => this._emit({ ...this._config, [key]: e.target.value })}>
                <option value="graph">${T("ed_action_graph")}</option>
                <option value="more-info">${T("ed_action_more_info")}</option>
                <option value="none">${T("ed_action_none")}</option>
              </select>
            </label>`)}
        </div>

        <div class="section">
          <div class="head">${T("ed_price_window")}</div>
          <div class="slider-row">
            <span>${T("ed_hours_shown")}: <b>${hours}u</b></span>
            <input type="range" min="8" max="48" step="1" .value=${hours} @input=${(e) => this._hours(e)} />
          </div>
          <label class="sel-row">
            <span>${T("ed_start_point")}</span>
            <select .value=${this._config.price_start ?? "midnight"} @change=${(e) => this._emit({ ...this._config, price_start: e.target.value })}>
              <option value="midnight">${T("ed_start_midnight")}</option>
              <option value="now">${T("ed_start_now")}</option>
            </select>
          </label>
          ${this._config.price_start === "now" ? html`
            <div class="slider-row">
              <span>${T("ed_lookback_hours")}: <b>${lookbackHours}u</b></span>
              <input type="range" min="1" max="12" step="1" .value=${lookbackHours}
                @input=${(e) => this._emit({ ...this._config, price_lookback_hours: parseInt(e.target.value, 10) })} />
            </div>` : nothing}
          <div class="sw-row"><ha-switch .checked=${this._config.price_relative_hours === true} @change=${(e) => this._toggle("price_relative_hours", e)}></ha-switch><span class="sw-lbl" @click=${(e) => e.currentTarget.previousElementSibling?.click()}>${T("ed_relative_hours")}</span></div>
          <div class="sw-row"><ha-switch .checked=${this._config.price_show_costs !== false} @change=${(e) => this._toggle("price_show_costs", e)}></ha-switch><span class="sw-lbl" @click=${(e) => e.currentTarget.previousElementSibling?.click()}>${T("ed_price_costs")}</span></div>
          <div class="sw-row"><ha-switch .checked=${this._config.price_axis_auto !== false} @change=${(e) => this._toggle("price_axis_auto", e)}></ha-switch><span class="sw-lbl" @click=${(e) => e.currentTarget.previousElementSibling?.click()}>${T("ed_price_axis_auto")}</span></div>
          <div class="sw-row"><ha-switch .checked=${this._config.price_show_minmax === true} @change=${(e) => this._toggle("price_show_minmax", e)}></ha-switch><span class="sw-lbl" @click=${(e) => e.currentTarget.previousElementSibling?.click()}>${T("ed_price_minmax")}</span></div>
          <div class="sw-row"><ha-switch .checked=${this._config.price_show_day_marker === true} @change=${(e) => this._toggle("price_show_day_marker", e)}></ha-switch><span class="sw-lbl" @click=${(e) => e.currentTarget.previousElementSibling?.click()}>${T("ed_day_marker")}</span></div>
        </div>

        <div class="section">
          <div class="head">${T("ed_layout")}</div>
          <div class="note">${T("ed_layout_note")}</div>
          <label class="sel-row">
            <span>${T("ed_layout_profile")}</span>
            <select .value=${priceProfile} @change=${(e) => this._emit({ ...this._config, price_profile: e.target.value })}>
              <option value="default">${T("ed_profile_default")}</option>
              <option value="zonneplan">${T("ed_profile_zonneplan")}</option>
              <option value="tibber">${T("ed_profile_tibber")}</option>
              <option value="frank">${T("ed_profile_frank")}</option>
              <option value="anwb">${T("ed_profile_anwb")}</option>
              <option value="eneco">${T("ed_profile_eneco")}</option>
            </select>
          </label>
        </div>

        <div class="section">
          <div class="head">${T("ed_chart_tabs")}</div>
          <label class="sel-row">
            <span>${T("ed_usage_view")}</span>
            <select @change=${(e) => this._emit({ ...this._config, usage_view: e.target.value })}>
              ${["line", "bars"].map((v) => html`<option value=${v} ?selected=${(this._config.usage_view ?? "line") === v}>${T("view_usage_" + v)}</option>`)}
            </select>
          </label>
          <label class="sel-row">
            <span>${T("ed_devices_view")}</span>
            <select @change=${(e) => this._emit({ ...this._config, devices_view: e.target.value })}>
              ${["line", "bars", "rank", "donut", "sankey"].map((v) => html`<option value=${v} ?selected=${(this._config.devices_view ?? "line") === v}>${T("view_" + v)}</option>`)}
            </select>
          </label>
          <label class="sel-row">
            <span>${T("ed_history_range")}</span>
            <select @change=${(e) => this._emit({ ...this._config, history_range: e.target.value })}>
              ${HISTORY_RANGES.map((r) => html`<option value=${r.id} ?selected=${r.id === (this._config.history_range ?? "today")}>${T("range_" + r.id)}</option>`)}
            </select>
          </label>
          <div class="note">${T("ed_chart_tabs_note")}</div>
          <div class="sw-row"><ha-switch .checked=${this._config.chart_auto_scroll === true} @change=${(e) => this._toggle("chart_auto_scroll", e)}></ha-switch><span class="sw-lbl" @click=${(e) => e.currentTarget.previousElementSibling?.click()}>${T("ed_chart_auto_scroll")}</span></div>
          ${this._config.chart_auto_scroll === true ? html`
            <div class="slider-row">
              <span>${T("ed_chart_scroll_interval")}: <b>${this._config.chart_scroll_interval ?? 8}s</b></span>
              <input type="range" min="3" max="30" step="1" .value=${this._config.chart_scroll_interval ?? 8}
                @input=${(e) => this._emit({ ...this._config, chart_scroll_interval: parseInt(e.target.value, 10) })} />
            </div>` : nothing}
        </div>

        <div class="section">
          <div class="head">${T("ed_flow")}</div>
          <div class="slider-row">
            <span>${T("ed_flow_speed")}: <b>${(this._config.flow_speed ?? 1).toFixed(1)}×</b></span>
            <input type="range" min="0.2" max="3" step="0.1" .value=${this._config.flow_speed ?? 1}
              @input=${(e) => this._emit({ ...this._config, flow_speed: parseFloat(e.target.value) })} />
          </div>
          <div class="slider-row">
            <span>${T("ed_flow_max_power")}: <b>${this._config.flow_max_power ?? 5000} W</b></span>
            <input type="range" min="500" max="15000" step="500" .value=${this._config.flow_max_power ?? 5000}
              @input=${(e) => this._emit({ ...this._config, flow_max_power: parseInt(e.target.value, 10) })} />
          </div>
          <div class="slider-row">
            <span>${T("ed_flow_off_delay")}: <b>${this._config.flow_off_delay ?? 20}s</b></span>
            <input type="range" min="0" max="120" step="5" .value=${this._config.flow_off_delay ?? 20}
              @input=${(e) => this._emit({ ...this._config, flow_off_delay: parseInt(e.target.value, 10) })} />
          </div>
        </div>

        <div class="section">
          <div class="head">
            ${T("ed_colors")}
            <button class="reset" @click=${() => this._resetColors()}>${T("ed_reset_colors")}</button>
          </div>
          <div class="grid">
            ${colorFields.map(
              (f) => html`
                <label class="color">
                  <span>${f.label}</span>
                  <input type="color" .value=${this._get(f.key, DEFAULTS[f.key])}
                    @input=${(e) => this._color(f.key, e)} />
                </label>`
            )}
          </div>
        </div>

        <div class="version">HA Energy Flow Card · v${window.__EFPC_VERSION || "?"}</div>
        ${priceProfile === "default" ? html`
          <div class="section">
            <div class="head">${T("ed_price_scale")}</div>
            <div class="note">${T("ed_price_scale_note")}</div>
            ${this._stops().map(
              (s, i) => html`
                <div class="stop-row">
                  <input type="number" step="0.01" .value=${s.value}
                    @input=${(e) => this._stopChange(i, "value", e)} />
                  <span class="unit">€/kWh</span>
                  <input type="color" .value=${s.color}
                    @input=${(e) => this._stopChange(i, "color", e)} />
                  <button class="mini" @click=${() => this._removeStop(i)} title=${T("ed_remove")}>✕</button>
                </div>`
            )}
            <button class="add" @click=${() => this._addStop()}>${T("ed_add_point")}</button>
          </div>
        ` : nothing}
      </div>
    `;
  }

  static get styles() {
    return css`
      .root { display: flex; flex-direction: column; gap: 18px; padding: 4px; }
      .section { display: flex; flex-direction: column; gap: 8px; }
      .head { font-weight: 600; font-size: 14px; margin-bottom: 2px; color: var(--primary-text-color); display: flex; align-items: center; justify-content: space-between; gap: 8px; }
      .note { font-size: 11.5px; color: var(--secondary-text-color); line-height: 1.4; }
      ha-entity-picker { display: block; width: 100%; }
      .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
      .carname-input { flex: 1; padding: 8px 10px; border-radius: 6px; border: 1px solid var(--divider-color); background: var(--card-background-color, #1c1c2e); color: var(--primary-text-color); font-size: 14px; }
      .carname-input::placeholder { color: var(--secondary-text-color); }
      .color { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
      .color input[type="color"] { width: 42px; height: 28px; border: none; background: none; cursor: pointer; }
      .slider-row { display: flex; flex-direction: column; gap: 6px; font-size: 13px; }
      .slider-row input[type="range"] { width: 100%; }
      .sw-row { display: flex; align-items: center; gap: 12px; min-height: 40px; }
      .sw-row ha-switch { flex: none; }
      .sw-lbl { font-size: 14px; color: var(--primary-text-color); cursor: pointer; line-height: 1.3; }
      .sel-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
      .sel-row select { padding: 6px 8px; border-radius: 6px; border: 1px solid var(--divider-color); background: var(--card-background-color); color: var(--primary-text-color); }
      .carblock { border: 1px solid var(--divider-color); border-radius: 10px; padding: 10px; display: flex; flex-direction: column; gap: 8px; }
      .carhead { display: flex; align-items: center; gap: 8px; }
      .stop-row { display: flex; align-items: center; gap: 8px; }
      .stop-row input[type="number"] { width: 80px; padding: 4px 6px; border-radius: 6px; border: 1px solid var(--divider-color); background: var(--card-background-color); color: var(--primary-text-color); }
      .stop-row input[type="color"] { width: 42px; height: 28px; border: none; background: none; cursor: pointer; }
      .stop-row .unit { font-size: 12px; color: var(--secondary-text-color); }
      .reset, .add, .mini { cursor: pointer; border: 1px solid var(--primary-color); background: transparent; color: var(--primary-color); border-radius: 8px; padding: 5px 10px; font-size: 12px; }
      .mini { border-color: var(--error-color, #ef4444); color: var(--error-color, #ef4444); padding: 2px 8px; }
      .add { align-self: flex-start; }
      .importrow { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
      .importrow .add { display: inline-flex; align-items: center; gap: 6px; }
      .importrow ha-icon { --mdc-icon-size: 16px; }
      .importmsg { font-size: 12px; color: var(--secondary-text-color); }
      .version { order: 99; font-size: 11px; color: var(--secondary-text-color); text-align: right; opacity: .8; }
      .pickrow { display: flex; flex-direction: column; gap: 4px; }
      .picklbl { font-size: 13px; color: var(--secondary-text-color); }
      ha-selector { display: block; width: 100%; }
      .chk { display: flex; align-items: center; gap: 8px; font-size: 13px; }
      .srcblock { display: flex; flex-direction: column; gap: 8px; border: 1px solid var(--divider-color); border-radius: 10px; padding: 10px; }
      .srchead { font-weight: 600; }
      .numwrap { display: inline-flex; align-items: center; gap: 6px; }
      .num { width: 80px; padding: 6px 8px; border-radius: 6px; border: 1px solid var(--divider-color); background: var(--card-background-color); color: var(--primary-text-color); }
      .subblock { display: flex; flex-direction: column; gap: 8px; padding: 8px 0 4px 12px; border-left: 2px solid var(--divider-color); }
      .anchors summary { cursor: pointer; font-size: 13px; padding: 4px 0; }
      .anchor-row { display: grid; grid-template-columns: 1fr; gap: 2px; font-size: 12px; margin: 6px 0; }
      .anchor-row label { display: flex; align-items: center; gap: 6px; }
      .anchor-row label b { min-width: 34px; }
      .anchor-row input[type="range"] { flex: 1; }
      .anchor-lbl { font-weight: 600; }
      .addrow { display: flex; gap: 8px; align-items: center; }
      .addsel { flex: 1; padding: 6px 8px; border-radius: 6px; border: 1px solid var(--divider-color); background: var(--card-background-color); color: var(--primary-text-color); }
      .addrow .add { align-self: auto; }
      .devicon { --mdc-icon-size: 22px; color: var(--primary-color); display: inline-flex; }
      .devicon .efp-icon { width: 22px; height: 22px; }
      .colorwrap { display: inline-flex; align-items: center; gap: 6px; }
      ha-icon-picker { display: block; width: 100%; }
    `;
  }
}

customElements.define("energy-flow-price-card-editor", EnergyFlowPriceCardEditor);

// ---- src/energy-flow-price-card.js ----






let _efpUidCounter = 0;

// Bring a provider price value into a sane EUR/kWh range.
// Some integrations report scaled integers (e.g. Zonneplan uses value x1e7,
// where 0.30 EUR/kWh arrives as 3000000). We divide by the power-of-ten scale
// that lands the value closest to a typical tariff (~0.05..1.00 EUR/kWh).
function normalizePrice(v) {
  if (v == null || isNaN(v)) return v;
  const a = Math.abs(v);
  if (a === 0) return 0;
  // Already a plausible EUR/kWh value.
  if (a >= 0.005 && a <= 5) return v;
  // Try each power of ten; choose the scaling that lands in the typical band.
  const scales = [1, 10, 100, 1000, 1e4, 1e5, 1e6, 1e7, 1e8, 1e9];
  let best = v, bestScore = Infinity;
  for (const s of scales) {
    const scaled = a / s;
    if (scaled < 0.02 || scaled > 2) continue;          // outside typical tariff band
    const score = Math.abs(Math.log(scaled / 0.25));     // closeness to ~0.25 EUR/kWh
    if (score < bestScore) { bestScore = score; best = v / s; }
  }
  return best;
}

// Determine one scale factor for a whole price series from providers that report scaled
// integers (e.g. Zonneplan's price_tax_included.amount, x1e7). Uses the median of the
// series rather than scaling each point independently — a single price spike can't skew
// the median enough to flip the detected scale, unlike normalizePrice() applied per point.
function detectPriceScale(rawValues) {
  const abs = rawValues.map((v) => Math.abs(v)).filter((v) => v > 0);
  if (!abs.length) return 1;
  const sorted = [...abs].sort((a, b) => a - b);
  const median = sorted[Math.floor(sorted.length / 2)];
  if (median >= 0.005 && median <= 5) return 1; // already plausible EUR/kWh
  const scales = [1, 10, 100, 1000, 1e4, 1e5, 1e6, 1e7, 1e8, 1e9];
  let best = 1, bestScore = Infinity;
  for (const s of scales) {
    const scaled = median / s;
    if (scaled < 0.02 || scaled > 2) continue;
    const score = Math.abs(Math.log(scaled / 0.25));
    if (score < bestScore) { bestScore = score; best = s; }
  }
  return best;
}

function num(hass, entity) {
  if (!entity || !hass || !hass.states[entity]) return null;
  const v = parseFloat(hass.states[entity].state);
  return isNaN(v) ? null : v;
}

function fmtPower(w) {
  if (w === null) return "–";
  const a = Math.abs(w);
  if (a >= 1000) return (w / 1000).toFixed(2).replace(".", ",") + " kW";
  return Math.round(w) + " W";
}

// Unit factor so power is always handled in W (kW / MW sensors are converted).
function unitFactor(u) {
  const s = u == null ? "" : String(u).trim();
  if (s === "kW") return 1000;
  if (s === "MW") return 1e6;
  return 1;
}
function pw(hass, entity) {
  const v = num(hass, entity);
  if (v === null) return null;
  return v * unitFactor(hass.states[entity]?.attributes?.unit_of_measurement);
}
function fmtKWh(kwh) {
  if (kwh == null || isNaN(kwh)) return "–";
  return kwh.toFixed(Math.abs(kwh) >= 100 ? 0 : 1).replace(".", ",");
}
// "/media/haus.png", "/homeassistant/media/haus.png", "media/haus.png" or a media-source id
// -> "media-source://media_source/local/haus.png"
function toMediaSource(u) {
  if (!u || typeof u !== "string") return null;
  const v = u.trim();
  if (v.startsWith("media-source://")) return v;
  const m = v.match(/^\/?(?:homeassistant\/|config\/)?media\/(.+)$/i);
  if (m && !/^\/?local\//i.test(v)) return "media-source://media_source/local/" + m[1].replace(/^local\//i, "");
  return null;
}

const HHMM = new Intl.DateTimeFormat([], { hour: "2-digit", minute: "2-digit" });
function polyD(pts) {
  return pts.map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
}
function addDays(ts, n) {
  const d = new Date(ts);
  d.setDate(d.getDate() + n);
  return d.getTime();
}
function startOfDay(ts) {
  const d = new Date(ts);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}
function startOfToday() {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

// perceptual colour difference (CIE76 in CIELAB)
function toLab(hex) {
  const [r, g, b] = hex2rgb(hex).map((v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
  const f = (t) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);
  const x = f((r * 0.4124 + g * 0.3576 + b * 0.1805) / 0.95047), y = f(r * 0.2126 + g * 0.7152 + b * 0.0722), z = f((r * 0.0193 + g * 0.1192 + b * 0.9505) / 1.08883);
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
}
function colorDist(a, b) {
  try { const p = toLab(a), q = toLab(b); return Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]); } catch (e) { return 999; }
}
function hsl2hex(h, s, l) {
  s /= 100; l /= 100;
  const k = (n) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return rgb2hex(f(0) * 255, f(8) * 255, f(4) * 255);
}

function hex2rgb(h) {
  const m = h.replace("#", "");
  const n = m.length === 3 ? m.split("").map((c) => c + c).join("") : m;
  return [parseInt(n.slice(0, 2), 16), parseInt(n.slice(2, 4), 16), parseInt(n.slice(4, 6), 16)];
}
function rgb2hex(r, g, b) {
  const c = (x) => Math.round(Math.max(0, Math.min(255, x))).toString(16).padStart(2, "0");
  return "#" + c(r) + c(g) + c(b);
}
function colorForValue(value, stops) {
  if (!stops || !stops.length) return "#888";
  const s = [...stops].sort((a, b) => a.value - b.value);
  if (value <= s[0].value) return s[0].color;
  if (value >= s[s.length - 1].value) return s[s.length - 1].color;
  for (let i = 0; i < s.length - 1; i++) {
    const a = s[i], b = s[i + 1];
    if (value >= a.value && value <= b.value) {
      const t = (value - a.value) / (b.value - a.value || 1);
      const ca = hex2rgb(a.color), cb = hex2rgb(b.color);
      return rgb2hex(ca[0] + (cb[0] - ca[0]) * t, ca[1] + (cb[1] - ca[1]) * t, ca[2] + (cb[2] - ca[2]) * t);
    }
  }
  return s[s.length - 1].color;
}

// Catmull-Rom-style smoothing converted to cubic beziers, for the "line" layout profiles.
function catmullRomToBezierPath(pts) {
  if (!pts.length) return "";
  if (pts.length === 1) return `M${pts[0].x.toFixed(2)},${pts[0].y.toFixed(2)}`;
  if (pts.length === 2) {
    return `M${pts[0].x.toFixed(2)},${pts[0].y.toFixed(2)} L${pts[1].x.toFixed(2)},${pts[1].y.toFixed(2)}`;
  }
  let d = `M${pts[0].x.toFixed(2)},${pts[0].y.toFixed(2)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] || p2;
    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C${c1x.toFixed(2)},${c1y.toFixed(2)} ${c2x.toFixed(2)},${c2y.toFixed(2)} ${p2.x.toFixed(2)},${p2.y.toFixed(2)}`;
  }
  return d;
}

// Walk a polyline (array of {x,y}) by real arc-length, for placing a fade exactly at
// the tips of a bent wire instead of approximating it over the straight-line distance
// (which drifts into the bend as soon as the path isn't straight).
function polyLen(pts) {
  let L = 0;
  for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
  return L;
}
function polyPointAt(pts, d) {
  let remain = Math.max(0, d);
  for (let i = 1; i < pts.length; i++) {
    const segLen = Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
    if (remain <= segLen || i === pts.length - 1) {
      const t = segLen ? Math.min(1, remain / segLen) : 0;
      return { x: pts[i - 1].x + (pts[i].x - pts[i - 1].x) * t, y: pts[i - 1].y + (pts[i].y - pts[i - 1].y) * t, seg: i };
    }
    remain -= segLen;
  }
  return { x: pts[pts.length - 1].x, y: pts[pts.length - 1].y, seg: pts.length - 1 };
}
function subPathD(pts, dStart, dEnd) {
  const a = polyPointAt(pts, dStart);
  const b = polyPointAt(pts, dEnd);
  const mid = pts.slice(a.seg, b.seg);
  const all = [a, ...mid, b];
  return all.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(2)},${p.y.toFixed(2)}`).join(" ");
}

// Y-axis for the price chart. auto=true: tight range around the actual prices with round
// steps (lower edge just below the lowest price, negative prices included); auto=false:
// the classic axis from 0 (or from the lowest negative price) up to the maximum.
function priceScale(vals, auto, roomTop) {
  let min = vals.length ? Math.min(...vals) : 0;
  let max = vals.length ? Math.max(...vals) : 0.4;
  if (!vals.length) { min = 0; max = 0.4; }
  const nice = [0.001, 0.002, 0.0025, 0.005, 0.01, 0.02, 0.025, 0.05, 0.1, 0.2, 0.25, 0.5, 1, 2, 5];
  let lo, hi;
  if (auto) {
    const span = Math.max(max - min, Math.abs(max) * 0.1, 0.01);
    lo = min - span * 0.12;
    hi = max + span * (roomTop ? 0.3 : 0.1);
    if (min >= 0 && lo < 0) lo = 0;
  } else {
    lo = Math.min(0, min * 1.1);
    hi = Math.max(max, 0.1) * (roomTop ? 1.22 : 1.1);
  }
  const step = nice.find((n) => (hi - lo) / n <= 5) || 5;
  lo = Math.floor(lo / step + 1e-9) * step;
  hi = Math.ceil(hi / step - 1e-9) * step;
  if (hi - lo < step) hi = lo + step;
  const ticks = [];
  for (let v = hi; v >= lo - step / 2; v -= step) ticks.push(Math.abs(v) < step / 1000 ? 0 : v);
  const dec = step >= 0.1 ? (step >= 1 ? 0 : (step * 10) % 1 === 0 ? 1 : 2) : step >= 0.01 ? 2 : 3;
  return { lo, hi, ticks, dec: Math.max(dec, 2), fr: (v) => (v - lo) / (hi - lo) };
}

// kWh and € of a list of power samples ({t, dur, v in W}) between a and b, priced with the
// price valid at each sample's midpoint
function costCalc(samples, priceList, a0, b0) {
  const prices = priceList.filter((x) => x && !isNaN(x.t) && x.v != null && !isNaN(x.v)).sort((x, y) => x.t - y.t);
  const priceAt = (t) => {
    let lo = 0, hi = prices.length - 1, best = null;
    while (lo <= hi) { const m = (lo + hi) >> 1; if (prices[m].t <= t) { best = prices[m]; lo = m + 1; } else hi = m - 1; }
    return best ? best.v : null;
  };
  let kwh = 0, eur = 0, priced = false;
  for (const p of samples) {
    const a = Math.max(p.t, a0), b = Math.min(p.t + p.dur, b0);
    if (b <= a || !p.v) continue;
    const e = (p.v * (b - a)) / 3600000 / 1000;
    kwh += e;
    const pr = prices.length ? priceAt(a + (b - a) / 2) : null;
    if (pr != null) { eur += e * pr; priced = true; }
  }
  return { kwh, eur: priced ? eur : null };
}

// Reduce a dense history series to at most ~n points (bucket averages).
function downsample(pts, start, end, n) {
  if (pts.length <= n * 1.5) return pts;
  const span = Math.max(1, end - start);
  const out = [];
  let bucket = -1, sum = 0, cnt = 0, t0 = 0;
  for (const p of pts) {
    const b = Math.min(n - 1, Math.max(0, Math.floor(((p.t - start) / span) * n)));
    if (b !== bucket) {
      if (cnt) out.push({ t: t0, v: sum / cnt });
      bucket = b; sum = 0; cnt = 0; t0 = p.t;
    }
    sum += p.v; cnt++;
  }
  if (cnt) out.push({ t: t0, v: sum / cnt });
  return out;
}

// Combine several step series into one (e.g. battery net = discharge − charge).
function mergeSeries(arrs, fn) {
  if (!arrs.some((a) => a.length)) return [];
  const times = [...new Set(arrs.flatMap((a) => a.map((p) => p.t)))].sort((a, b) => a - b);
  const idx = arrs.map(() => 0);
  const cur = arrs.map(() => 0);
  return times.map((t) => {
    arrs.forEach((a, i) => {
      while (idx[i] < a.length && a[idx[i]].t <= t) { cur[i] = a[idx[i]].v; idx[i]++; }
    });
    return { t, v: fn(cur) };
  });
}

// X-axis labels for an arbitrary time span, aligned to round local times.
function timeLabels(startMs, endMs, lang, endIsNow = true) {
  const span = Math.max(1, endMs - startMs);
  const MIN = 60000;
  const steps = [5, 10, 15, 30, 60, 120, 180, 240, 360, 720, 1440, 2880].map((m) => m * MIN);
  const step = steps.find((s) => span / s <= 6) || 2880 * MIN;
  const mid = new Date(startMs);
  mid.setHours(0, 0, 0, 0);
  const base = mid.getTime();
  const out = [];
  for (let t = base + Math.ceil((startMs - base) / step) * step; t <= endMs; t += step) {
    const d = new Date(t);
    const frac = (t - startMs) / span;
    if (endIsNow && frac > 0.86) break;
    let text;
    if (step >= 1440 * MIN || (span > 86400000 && d.getHours() === 0 && d.getMinutes() === 0)) {
      text = d.toLocaleDateString(lang, { weekday: "short" });
    } else {
      text = d.getHours() + ":" + String(d.getMinutes()).padStart(2, "0");
    }
    out.push({ frac, text });
  }
  if (endIsNow) {
    const now = new Date(endMs);
    out.push({ frac: 1, text: now.getHours() + ":" + String(now.getMinutes()).padStart(2, "0") });
  }
  return out;
}

class EnergyFlowPriceCard extends LitElement {
  static get properties() {
    return { hass: {}, _config: {} };
  }

  constructor() {
    super();
    this._uid = ++_efpUidCounter;
  }

  static getConfigElement() {
    return document.createElement("energy-flow-price-card-editor");
  }

  static getStubConfig() {
    return {
      show_flow: true,
      show_price: true,
      solar_power: "",
      grid_power: "",
      battery_charge_power: "",
      battery_discharge_power: "",
      battery_soc: "",
      cars: [],
      price_entity: "",
    };
  }

  setConfig(config) {
    if (!config) throw new Error("Invalid configuration");
    this._config = { ...DEFAULTS, ...config };
    if (!Array.isArray(this._config.price_stops) || !this._config.price_stops.length) {
      this._config.price_stops = DEFAULT_PRICE_STOPS;
    }
    if (!PRICE_PROFILES[this._config.price_profile]) {
      this._config.price_profile = "default";
    }
    if (!Array.isArray(this._config.cars)) this._config.cars = [];
    if (this._config.layout !== "classic" || this._config.classic_look === "rondo") {
      Object.assign(this._config, { icon_shape: "round", color_solar: "#ffd02e", color_battery: "#62d18c", color_grid: "#ff8c3c", color_grid_export: "#5ba4fc", color_car: "#b79cff", color_home: this._config.color_home === DEFAULTS.color_home ? "#7dd3fc" : this._config.color_home, color_day_in: "#62d18c", color_day_out: "#ff8c3c" });
    }
    this._mChartMemo = null; this._mOpen = null;
    if (this._carScrollIdx == null) this._carScrollIdx = 0;
    this._startCarScroll();
    this._startChartScroll();
  }

  getCardSize() {
    return (this._config.show_flow ? 3 : 0) + (this._config.show_price ? 3 : 0) || 1;
  }

  _homePower(v) {
    if (v.solar === null && v.grid === null && v.charge === null && v.discharge === null) return null;
    let h = 0;
    if (v.solar !== null) h += v.solar;
    if (v.grid !== null) h += v.grid;
    if (v.discharge !== null) h += v.discharge;
    if (v.charge !== null) h -= v.charge;
    if (this._config.include_car_in_home) {
      for (const car of this._cars()) {
        const p = pw(this.hass, car.power);
        if (p !== null) h -= p;
      }
    }
    return h;
  }

  // Grid / battery can come from ONE signed entity or TWO separate entities.
  // Normalised sign: + = towards the house (grid import, battery discharge),
  //                  − = away from the house (grid export, battery charge).
  _src(kind) {
    const c = this._config;
    if (kind === "grid") {
      if (c.grid_mode === "dual") {
        return { dual: true, pos: c.grid_import_power, neg: c.grid_export_power, entities: [c.grid_import_power, c.grid_export_power].filter(Boolean) };
      }
      return { dual: false, signed: c.grid_power, sign: c.grid_invert ? -1 : 1, entities: [c.grid_power].filter(Boolean) };
    }
    if (c.battery_mode === "single") {
      return { dual: false, signed: c.battery_power, sign: c.battery_invert ? -1 : 1, entities: [c.battery_power].filter(Boolean) };
    }
    return { dual: true, pos: c.battery_discharge_power, neg: c.battery_charge_power, entities: [c.battery_discharge_power, c.battery_charge_power].filter(Boolean) };
  }

  _srcValue(kind) {
    const s = this._src(kind);
    if (!s.dual) { const v = pw(this.hass, s.signed); return v === null ? null : v * s.sign; }
    const a = pw(this.hass, s.pos), b = pw(this.hass, s.neg);
    if (a === null && b === null) return null;
    return Math.abs(a || 0) - Math.abs(b || 0);
  }

  _srcSeries(kind, byEntity) {
    const s = this._src(kind);
    if (!s.dual) return (byEntity[s.signed] || []).map((p) => ({ t: p.t, v: p.v * s.sign }));
    const a = byEntity[s.pos] || [], b = byEntity[s.neg] || [];
    if (!a.length && !b.length) return [];
    return mergeSeries([a, b], ([x, y]) => Math.abs(x) - Math.abs(y));
  }

  // Live values in the shape the flow/home calculation expects.
  _liveV() {
    const g = this._srcValue("grid");
    const b = this._srcValue("battery");
    return {
      solar: pw(this.hass, this._config.solar_power),
      grid: g,
      charge: b === null ? null : Math.max(0, -b),
      discharge: b === null ? null : Math.max(0, b),
      soc: num(this.hass, this._config.battery_soc),
    };
  }

  // Power (W) below which a branch counts as idle: its line is hidden and, unless
  // display_zero is on, an idle device disappears from the device row.
  _thr() {
    const v = parseFloat(this._config?.flow_min_power);
    return isNaN(v) ? 5 : Math.max(0, v);
  }

  _cars() {
    return Array.isArray(this._config.cars) ? this._config.cars : [];
  }

  _t(key) {
    return t(resolveLang(this._config?.language, this.hass), key);
  }

  _activeProfile() {
    return PRICE_PROFILES[this._config?.price_profile] || PRICE_PROFILES.default;
  }

  // Per-wire animation state: tracks last time a wire had meaningful power,
  // so lines can fade in when active and fade out after flow_off_delay seconds.
  // `reversed` is the wire's raw current direction (e.g. grid export vs import); when
  // it flips, the displayed direction only follows after a brief fade-out/in so a wire
  // that oscillates rapidly (a jittery sensor near 0 W) settles instead of snapping the
  // line's shape back and forth instantly.
  // Returns { show, moving, duration (s), fade ('in'|'out'|null), reversed, dirSwap }.
  _wireState(key, power, reversed = false, thr = null) {
    this._wires = this._wires || {};
    const now = Date.now();
    const c = this._config;
    const p = power === null ? 0 : Math.abs(power);
    const active = p > (thr ?? this._thr());
    let w = this._wires[key];
    if (!w) w = this._wires[key] = { lastActive: active ? now : 0, shownSince: active ? now : 0, wasShown: active, dispReversed: reversed, dirPhase: "idle", dirPhaseStart: 0 };

    if (active) {
      w.lastActive = now;
      if (!w.wasShown) { w.wasShown = true; w.shownSince = now; }
    }
    const offDelay = Math.max(0, (c.flow_off_delay ?? 20)) * 1000;
    const sinceActive = now - w.lastActive;
    const show = active || (w.wasShown && sinceActive < offDelay);
    if (!show) w.wasShown = false;

    // Direction-change crossfade: dip to 0 opacity, swap the path shape while
    // invisible, then fade back in — instead of an abrupt instant redraw.
    const DIR_FADE_MS = 320;
    if (w.dirPhase === "idle" && reversed !== w.dispReversed) {
      w.dirPhase = "out";
      w.dirPhaseStart = now;
      setTimeout(() => this.requestUpdate(), DIR_FADE_MS + 10);
    } else if (w.dirPhase === "out" && now - w.dirPhaseStart >= DIR_FADE_MS) {
      w.dispReversed = reversed;
      w.dirPhase = "in";
      w.dirPhaseStart = now;
      setTimeout(() => this.requestUpdate(), DIR_FADE_MS + 10);
    } else if (w.dirPhase === "in" && now - w.dirPhaseStart >= DIR_FADE_MS) {
      w.dirPhase = "idle";
    }
    const dirSwap = w.dirPhase !== "idle";

    // speed: strictly proportional to the power (twice the watts -> twice as fast), so
    // lines can be compared with each other. Capped at flow_max_power (full speed) and
    // with a small floor so a few watts still visibly move. flow_speed scales everything.
    const maxP = Math.max(100, c.flow_max_power ?? 5000);
    const frac = Math.max(0, Math.min(1, p / maxP));
    const speedMul = Math.max(0.1, c.flow_speed ?? 1.0);
    const MAX_RATE = 6;                                  // animation cycles per second at full power
    const rate = Math.max(0.06, MAX_RATE * frac) * speedMul;
    const duration = active ? 1 / rate : 0;

    // fade direction
    let fade = null;
    if (active && now - w.shownSince < 800) fade = "in";
    else if (!active && show) fade = "out";
    if (w.dirPhase === "out") fade = "out";
    else if (w.dirPhase === "in") fade = "in";

    return { show, moving: active, duration, fade, reversed: w.dispReversed, dirSwap };
  }

  // Ensure the card keeps repainting while any wire is counting down to fade-out,
  // even if Home Assistant sends no new state updates.
  _scheduleFlowTick() {
    if (this._flowTimer) return;
    this._flowTimer = setInterval(() => {
      const wires = this._wires || {};
      const now = Date.now();
      const offDelay = Math.max(0, (this._config?.flow_off_delay ?? 20)) * 1000;
      const list = Object.values(wires);
      const fading = list.some((w) => w.wasShown && now - w.lastActive > 900 && now - w.lastActive < offDelay + 1000);
      if (fading) this.requestUpdate();
      if (!list.some((w) => w.wasShown)) { clearInterval(this._flowTimer); this._flowTimer = null; }
    }, 1000);
  }

  // Fetch prices via the tibber.get_prices service call (return_response) instead of an
  // entity attribute — for Tibber setups whose sensor only exposes daily stats, not a
  // price array. Picks the first home returned; multi-home Tibber accounts aren't
  // distinguished (matches the only known-working example config for this).
  async _ensureTibberPrices() {
    if (!this.hass?.connection) return;
    const cached = this._tibberPrices;
    if (cached && Date.now() - cached.fetched < 900000) return; // refresh every 15 min
    this._tibberPrices = { data: [], ...(cached || {}), fetched: Date.now() }; // no parallel fetches
    try {
      const end = new Date(Date.now() + 2 * 86400000).toISOString();
      const res = await this.hass.connection.sendMessagePromise({
        type: "call_service",
        domain: "tibber",
        service: "get_prices",
        return_response: true,
        service_data: { end },
      });
      const homes = res?.response?.prices || {};
      const data = Object.values(homes)[0] || [];
      // Tibber only returns prices from today 0:00 (HA time). If the chart axis starts
      // earlier (browser in another time zone, "now" start with lookback), fill that part
      // from the price sensor history.
      let hist = [];
      const t0 = Math.min(...data.map((p) => Date.parse(p.start_time ?? p.from)).filter((t) => !isNaN(t)), Infinity);
      const axis0 = Math.min(startOfToday(), Date.now() - 13 * 3600000);
      if (t0 > axis0) {
        const byMin = new Map();
        for (const p of await this._histPrices(axis0, Math.min(t0, Date.now()))) byMin.set(Math.round(p.t / 60000) * 60000, p.v);
        hist = [...byMin].map(([t, v]) => ({ t, v })).filter((p) => p.t < t0);
      }
      this._tibberPrices = { fetched: Date.now(), data, hist };
      this.requestUpdate();
    } catch (e) {
      this._tibberPrices = { fetched: Date.now(), data: [], error: true };
      this.requestUpdate();
    }
  }

  _tibberPriceData() {
    const src = this._tibberPrices, known = this._tpd;
    if (known && known.data === src?.data && known.hist === src?.hist && known.data) {
      const now = Date.now();
      let current = null;
      for (const p of known.points) { if (p.t <= now) current = p.v; else break; }
      return { points: known.points, current };
    }
    const data = this._tibberPrices?.data || [];
    const seen = new Set();
    const merged = [];
    for (const p of data) {
      const from = p.start_time ?? p.from;
      const price = p.price ?? p.total;
      const t = from ? new Date(from).getTime() : null;
      let val = typeof price === "number" ? price : parseFloat(price);
      if (t && !isNaN(val)) {
        val = normalizePrice(val);
        if (!seen.has(t)) { seen.add(t); merged.push({ t, v: val }); }
      }
    }
    for (const p of this._tibberPrices?.hist || []) if (!seen.has(p.t)) { seen.add(p.t); merged.push(p); }
    merged.sort((a, b) => a.t - b.t);
    const now = Date.now();
    let current = null;
    for (const p of merged) { if (p.t <= now) current = p.v; else break; }
    this._tpd = { data: src?.data, hist: src?.hist, points: merged };
    return { points: merged, current };
  }

  _priceData() {
    const cfg = this._config;
    if (cfg.price_use_tibber_service) return this._tibberPriceData();
    const ent = this.hass?.states?.[cfg.price_entity];
    if (!ent) return { points: [], current: null };
    const attrs = ent.attributes || {};
    const candidates = [
      attrs.prices, attrs.prices_today, attrs.today, attrs.raw_today,
      attrs.data, attrs.forecast, attrs.raw_tomorrow, attrs.prices_tomorrow, attrs.tomorrow,
    ].filter(Boolean);
    let merged = [];
    const seen = new Set();
    for (const arr of candidates) {
      if (!Array.isArray(arr)) continue;
      for (const p of arr) {
        const from = p.from ?? p.start ?? p.start_time ?? p.start_date ?? p.time ?? p.datetime ?? p.date;
        // Zonneplan nests price under objects; also uses electricity_price (x1e7).
        // EPEX Spot Data integration uses price_per_kwh (start_time/end_time), 15-min slots.
        let price = p.price ?? p.value ?? p.total ?? p.price_per_kwh ?? p.marketPrice ?? p.market_price ??
          p.electricity ?? p.electricity_price ??
          p.price_tax_included?.amount ?? p.price_tax_excluded?.amount;
        const t = from ? new Date(from).getTime() : null;
        const val = typeof price === "number" ? price : parseFloat(price);
        if (t && !isNaN(val) && !seen.has(t)) { seen.add(t); merged.push({ t, raw: val }); }
      }
    }
    merged.sort((a, b) => a.t - b.t);
    // Auto-scale providers that report scaled integers (e.g. Zonneplan x1e7): detect ONE
    // scale for the whole series (from the median), not per point. Guessing per point let
    // an individual price spike (e.g. one quarter above ~0.79 EUR/kWh at a x1e7 scale)
    // occasionally get misjudged as a completely different magnitude than its neighbours,
    // rendering a false, isolated crash to near-zero exactly where the real price peaked.
    const scale = detectPriceScale(merged.map((p) => p.raw));
    const points = merged.map((p) => ({ t: p.t, v: p.raw / scale }));
    let current = num(this.hass, cfg.price_entity);
    if (current !== null) current = normalizePrice(current);
    return { points, current };
  }

  render() {
    if (!this._config || !this.hass) return nothing;
    if (this._isModern()) return this._mRender();
    return html`
      <ha-card class="${this._config.icon_shape === "round" ? "round-ic" : ""} ${this._config.classic_look === "rondo" ? "rl" : ""}">
        <div class="stack">
          ${this._config.date_selection === "card" ? this._renderDateBar() : nothing}
          ${this._config.show_flow ? this._renderFlow() : nothing}
          ${this._config.show_price ? this._renderPrice() : nothing}
        </div>
      </ha-card>
    `;
  }

  _isModern() { return this._config?.layout === "modern" || this._config?.layout === "mirror"; }

  // Interface for a surrounding window (Rondo): it shows this title line, the card leaves out its own.
  static get embeds() { return true; }
  get headerInfo() {
    if (!this._isModern() || !this._config.embedded) return undefined;
    const p = "M7 2v11h3v9l7-12h-4l4-8z";
    return { name: this._config.name || this._config.title || this._mT("title"), icon: `<svg viewBox="0 0 24 24" width="24" height="24" fill="#ffc447"><path d="${p}"/></svg>`, state: this._mhd || "", actions: [] };
  }
  headerAction() { /* no buttons in the header */ }

  // Own date bar: kind (day/week/month/year/range), ‹ label ›, calendar, "today".
  _ownRange(kind, anchor) {
    const d = new Date(startOfDay(anchor));
    if (kind === "week") { const wd = (d.getDay() + 6) % 7; d.setDate(d.getDate() - wd); return { start: d.getTime(), end: addDays(d.getTime(), 7) }; }
    if (kind === "month") { d.setDate(1); const e = new Date(d); e.setMonth(e.getMonth() + 1); return { start: d.getTime(), end: e.getTime() }; }
    if (kind === "year") { d.setMonth(0, 1); const e = new Date(d); e.setFullYear(e.getFullYear() + 1); return { start: d.getTime(), end: e.getTime() }; }
    return { start: d.getTime(), end: addDays(d.getTime(), 1) };
  }
  _ownSet(kind, start, end) {
    this._ownKind = kind;
    const today = startOfToday();
    if (kind === "day" && start === today) this._own = null;
    else this._own = { kind, start, end };
    this._cursor = null;
    this.requestUpdate();
  }
  _ownShift(dir) {
    const kind = this._ownKind || "day";
    const cur = this._own || this._ownRange(kind, Date.now());
    if (kind === "range") {
      const len = cur.end - cur.start;
      return this._ownSet("range", cur.start + dir * len, cur.end + dir * len);
    }
    const a = new Date(cur.start);
    if (kind === "day") a.setDate(a.getDate() + dir);
    else if (kind === "week") a.setDate(a.getDate() + 7 * dir);
    else if (kind === "month") a.setMonth(a.getMonth() + dir);
    else a.setFullYear(a.getFullYear() + dir);
    const r = this._ownRange(kind, a.getTime());
    this._ownSet(kind, r.start, r.end);
  }
  _renderDateBar() {
    const T = (k) => this._t(k);
    const kind = this._ownKind || "day";
    const cur = this._own || this._ownRange(kind, Date.now());
    const label = this._periodLabel(cur.start, cur.end);
    const isNow = cur.start <= Date.now() && Date.now() < cur.end;
    const iso = (ts) => { const d = new Date(ts); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
    const parse = (v) => { const [y, m, dd] = v.split("-").map(Number); return new Date(y, m - 1, dd).getTime(); };
    const pick = (e) => {
      if (!e.target.value) return;
      const r = this._ownRange(kind === "range" ? "day" : kind, parse(e.target.value));
      this._ownSet(kind === "range" ? "day" : kind, r.start, r.end);
    };
    return html`
      <div class="datebar">
        <select class="dkind" @change=${(e) => {
          const k = e.target.value;
          if (k === "range") { const r = this._own || this._ownRange("day", Date.now()); this._ownSet("range", r.start, r.end); return; }
          const r = this._ownRange(k, this._own ? this._own.start : Date.now()); this._ownSet(k, r.start, r.end);
        }}>
          ${["day", "week", "month", "year", "range"].map((k) => html`<option value=${k} ?selected=${k === kind}>${T("dsel_" + k)}</option>`)}
        </select>
        <button class="dnav" @click=${() => this._ownShift(-1)}>‹</button>
        ${kind === "range" ? html`
          <input class="ddate" type="date" .value=${iso(cur.start)} max=${iso(cur.end - 1)} @change=${(e) => e.target.value && this._ownSet("range", parse(e.target.value), Math.max(parse(e.target.value) + 86400000, cur.end))} />
          <span class="dsep">–</span>
          <input class="ddate" type="date" .value=${iso(cur.end - 1)} min=${iso(cur.start)} @change=${(e) => e.target.value && this._ownSet("range", cur.start, addDays(parse(e.target.value), 1))} />`
        : html`
          <label class="dlabel"><ha-icon icon="mdi:calendar"></ha-icon><span>${label}</span>
            <input class="dhidden" type="date" .value=${iso(cur.start)} @change=${pick}
              @click=${(e) => { try { e.target.showPicker && e.target.showPicker(); } catch (x) { /* ignore */ } }} />
          </label>`}
        <button class="dnav" ?disabled=${isNow} @click=${() => this._ownShift(1)}>›</button>
        ${this._own ? html`<button class="dtoday" @click=${() => { this._own = null; this._ownKind = "day"; this._cursor = null; this.requestUpdate(); }}>${T("today")}</button>` : nothing}
      </div>`;
  }

  // ---------------------------------------------------------------------------
  // Devices (formerly "cars"). The config key stays `cars` so existing dashboards keep
  // working; each entry may now carry `type` (preset id), `icon`, `color` and `energy`.
  // ---------------------------------------------------------------------------
  _devices() {
    return this._cars().map((d) => ({ ...d, type: d.type || "car" }));
  }

  // One distinct colour per device: own colour if set, otherwise the next palette colour that
  // is clearly different from all colours already in use and from the node colours
  // (solar/grid/battery/home); beyond the palette further hues are generated.
  // Energy dashboard preferences (for device colours and import), refreshed every 10 min.
  _energyPrefs() {
    const e = this._eprefs;
    if (!this.hass?.callWS) return null;
    if (!e || (!e.busy && Date.now() - e.fetched > 600000)) {
      this._eprefs = { ...(e || {}), busy: true, fetched: Date.now() };
      this.hass.callWS({ type: "energy/get_prefs" })
        .then((p) => { this._eprefs = { prefs: p, busy: false, fetched: Date.now() }; this._dcm = null; this.requestUpdate(); })
        .catch(() => { this._eprefs = { prefs: null, busy: false, fetched: Date.now() }; });
    }
    return this._eprefs?.prefs || null;
  }

  // The colour HA's energy dashboard uses for a device: --graph-color-N by its position in
  // the energy dashboard's device list.
  _energyColorOf(d) {
    const prefs = this._energyPrefs();
    const list = prefs?.device_consumption || [];
    if (!list.length) return null;
    const idx = list.findIndex((x) => (d.energy && x.stat_consumption === d.energy) || (d.power && x.stat_rate === d.power));
    if (idx < 0) return null;
    const fetched = this._eprefs?.fetched;
    if (!this._gcols || this._gcols.fetched !== fetched) {
      let cs = null;
      try { cs = getComputedStyle(this); } catch (e) { /* not attached yet */ }
      if (!cs) return null;
      this._gcols = { fetched, cols: Array.from({ length: 54 }, (_, k) => (cs.getPropertyValue(`--graph-color-${k + 1}`) || "").trim()) };
    }
    return this._gcols.cols[idx % 54] || null;
  }

  _devColors() {
    const c = this._config;
    const devs = this._devices();
    const okHex = (x) => /^#[0-9a-f]{6}$/i.test(x || "");
    const reserved = [c.color_solar, c.color_grid, c.color_battery, c.color_home].filter(okHex);
    const useEnergy = c.device_colors !== "auto";
    const eCols = devs.map((d) => (useEnergy && !d.color ? this._energyColorOf(d) : null));
    const key = JSON.stringify([devs.map((d) => d.color || ""), eCols, c.color_car, reserved]);
    if (this._dcm && this._dcm.key === key) return this._dcm.map;
    const map = devs.map((d, i) => d.color || eCols[i] || null);
    const used = map.filter(Boolean).map((x) => (okHex(x) ? x : null)).filter(Boolean);
    const cand = [...DEVICE_PALETTE];
    for (let k = 0; k < 36; k++) cand.push(hsl2hex((k * 137.508) % 360, 75, k % 2 ? 72 : 58));
    const minDist = (col, list) => list.reduce((m, u) => Math.min(m, colorDist(col, u)), 999);
    let first = true;
    devs.forEach((d, i) => {
      if (map[i]) return;
      let col = null;
      // the first device keeps the "devices" colour unless it clashes with an own colour
      if (first && okHex(c.color_car) && minDist(c.color_car, used) > 25) col = c.color_car;
      first = false;
      if (!col) {
        let best = -1;
        for (const k of cand) {
          if (used.includes(k)) continue;
          const score = Math.min(minDist(k, used), minDist(k, reserved) * 1.3);
          if (score > best) { best = score; col = k; }
        }
      }
      map[i] = col || DEVICE_PALETTE[i % DEVICE_PALETTE.length];
      used.push(map[i]);
    });
    this._dcm = { key, map };
    return map;
  }

  _deviceIcon(d) {
    // older configs stored the MDI heat pump; use the card's own, clearer drawing instead
    if (d.type === "heatpump" && (!d.icon || d.icon === "mdi:heat-pump")) return "efp:heat-pump";
    if (d.icon) return d.icon;
    const p = DEVICE_PRESETS.find((x) => x.id === d.type);
    return p ? p.icon : "mdi:car-electric";
  }

  // Which corner each node sits in. Default in this fork: grid top-left, solar top-right.
  _positions() {
    const solarRight = this._config.solar_position !== "left";
    return { grid: solarRight ? "tl" : "tr", solar: solarRight ? "tr" : "tl", battery: "bl", devices: "br" };
  }

  _anchor(key, side) {
    const a = this._config.visual_anchors?.[key];
    if (a && a.x != null && a.y != null) return { x: +a.x, y: +a.y };
    if (key === "grid") return side === "left" ? DEFAULT_ANCHORS.grid_left : DEFAULT_ANCHORS.grid_right;
    return DEFAULT_ANCHORS[key];
  }

  _houseImage() {
    const c = this._config;
    const ent = c.house_image_entity && this.hass?.states?.[c.house_image_entity];
    const pic = ent?.attributes?.entity_picture;
    if (pic) return pic;
    const media = c.house_image_media || toMediaSource(c.house_image_url);
    if (media) return this._resolveMedia(media) || VISUAL_HOUSE_IMAGE;
    if (c.house_image_url) return c.house_image_url;
    return VISUAL_HOUSE_IMAGE;
  }

  // Files in the HA media folder are only reachable through a signed URL; ask HA for one
  // (valid for a day) and refresh it in time.
  _resolveMedia(id) {
    this._media = this._media || {};
    const m = this._media[id];
    const now = Date.now();
    if (m && m.url && now < m.until) return m.url;
    if (!m || (!m.busy && now - (m.tried || 0) > 30000)) {
      this._media[id] = { ...(m || {}), busy: true, tried: now };
      this.hass?.callWS?.({ type: "media_source/resolve_media", media_content_id: id, expires: 86400 })
        .then((r) => {
          const url = r?.url ? (this.hass.hassUrl ? this.hass.hassUrl(r.url) : r.url) : null;
          this._media[id] = { url, until: Date.now() + 23 * 3600000, busy: false, tried: Date.now() };
          this.requestUpdate();
        })
        .catch(() => { this._media[id] = { ...(this._media[id] || {}), busy: false, error: true }; this.requestUpdate(); });
    }
    return m?.url || null;
  }

  // ---------------------------------------------------------------------------
  // Selected period (date picker). Returns null for "today" (normal live behaviour),
  // otherwise { start, end, live, label }. Source: the card's own date bar, or the
  // Home Assistant "energy date selection" card on the same dashboard.
  // ---------------------------------------------------------------------------
  _period() {
    const c = this._config;
    const mode = c.date_selection || "auto";
    let start, end;
    if (mode === "card" || (this._own && this._isModern())) {
      if (!this._own) return null;
      ({ start, end } = this._own);
    } else if (mode === "auto" || mode === "energy") {
      const coll = this.hass?.connection?.[`_${c.energy_collection_key || "energy"}`];
      if (!coll) return null;
      if (!this._eUnsub && typeof coll.subscribe === "function") {
        try { this._eUnsub = coll.subscribe(() => this.requestUpdate()); } catch (e) { this._eUnsub = () => {}; }
      }
      if (!coll.start) return null;
      start = +coll.start;
      end = coll.end ? +coll.end : null;
    } else return null;
    // HA ends a day at 23:59:59.999 -> make the end exclusive at midnight
    if (end != null) {
      const e2 = new Date(end + 1);
      if (e2.getHours() === 0 && e2.getMinutes() === 0 && e2.getSeconds() === 0 && e2.getMilliseconds() === 0) end += 1;
    }
    const t0 = startOfToday();
    if (start === t0 && (end == null || end === addDays(t0, 1))) return null;
    if (end == null) end = Math.max(addDays(startOfDay(start), 1), Date.now());
    const now = Date.now();
    return { start, end, live: start <= now && now < end, label: this._periodLabel(start, end) };
  }

  _periodLabel(start, end) {
    const key = `${start}|${end}|${resolveLang(this._config.language, this.hass)}`;
    if (this._plbl?.key !== key) this._plbl = { key, v: this._periodLabel2(start, end) };
    return this._plbl.v;
  }

  _periodLabel2(start, end) {
    const lang = resolveLang(this._config.language, this.hass);
    const s = new Date(start), e = new Date(end - 1);
    const days = Math.round((startOfDay(end) - startOfDay(start)) / 86400000);
    if (days <= 1) return s.toLocaleDateString(lang, { weekday: "short", day: "numeric", month: "short" });
    if (s.getDate() === 1 && new Date(end).getDate() === 1) {
      if (s.getMonth() === 0 && days >= 365) return String(s.getFullYear());
      if (days <= 31) return s.toLocaleDateString(lang, { month: "long", year: "numeric" });
    }
    const sameYear = s.getFullYear() === e.getFullYear();
    return `${s.toLocaleDateString(lang, { day: "numeric", month: "short", ...(sameYear ? {} : { year: "numeric" }) })} – ${e.toLocaleDateString(lang, { day: "numeric", month: "short", year: "numeric" })}`;
  }

  // Energy, energy-meter changes and costs for the selected period (recorder statistics).
  async _ensurePeriod(P) {
    const c = this._config;
    if (!this.hass?.callWS) return;
    const devs = this._devices();
    const uniq = (a) => [...new Set(a.filter(Boolean))];
    const powers = uniq([c.solar_power, ...this._src("grid").entities, ...this._src("battery").entities, ...devs.map((d) => d.power)]);
    const energies = uniq([c.energy_solar, ...this._energySrc("grid").entities, ...this._energySrc("battery").entities, ...devs.map((d) => d.energy)]);
    const key = `${P.start}|${P.end}|${powers.join(",")}|${energies.join(",")}|${c.price_entity || ""}|${c.price_use_tibber_service ? 1 : 0}`;
    const now = Date.now();
    const old = this._pd;
    if (old && old.key === key && (old.busy || old.final || now - old.fetched < 120000)) return;
    this._pd = { ...(old && old.key === key ? old : { ps: P.start, pe: P.end }), key, busy: true, fetched: now };
    const end = Math.min(P.end, now);
    const span = Math.max(0, end - P.start);
    const period = span <= 8 * 86400000 ? "5minute" : span <= 62 * 86400000 ? "hour" : "day";
    const step = { "5minute": 300000, hour: 3600000, day: 86400000 }[period];
    const sIso = new Date(P.start).toISOString(), eIso = new Date(end).toISOString();
    // all requests in parallel (they used to run one after another, one per energy meter)
    const statsPeriod = span <= 35 * 86400000 ? "hour" : span <= 400 * 86400000 ? "day" : "month";
    const pPowers = powers.length && span > 0
      ? this.hass.callWS({ type: "recorder/statistics_during_period", start_time: sIso, end_time: eIso, statistic_ids: powers, period, types: ["mean"] }).catch(() => ({}))
      : Promise.resolve({});
    const pEnergies = energies.length && span > 0
      ? this.hass.callWS({ type: "recorder/statistics_during_period", start_time: sIso, end_time: eIso, statistic_ids: energies, period: statsPeriod, types: ["change"], units: { energy: "kWh" } }).catch(() => ({}))
      : Promise.resolve({});
    const pPrices = this._priceHistory(P.start, end, span);
    const [rp, re, priceHist] = await Promise.all([pPowers, pEnergies, pPrices]);
    const rows = {};
    for (const id of powers) {
      const arr = rp?.[id];
      if (!Array.isArray(arr) || !arr.length) continue;
      const f = unitFactor(this.hass.states[id]?.attributes?.unit_of_measurement);
      rows[id] = arr.map((x) => ({ t: typeof x.start === "number" ? x.start : Date.parse(x.start), dur: step, v: (x.mean || 0) * f }))
        .filter((x) => !isNaN(x.t));
    }
    const missing = powers.filter((id) => !rows[id]);
    if (missing.length && span <= 3 * 86400000) {
      try {
        const res = await this.hass.callApi("GET", `history/period/${sIso}?filter_entity_id=${missing.join(",")}&end_time=${encodeURIComponent(eIso)}&minimal_response&no_attributes`);
        for (const arr of Array.isArray(res) ? res : []) {
          if (!Array.isArray(arr) || !arr.length) continue;
          const id = arr[0].entity_id;
          const f = unitFactor(this.hass.states[id]?.attributes?.unit_of_measurement);
          const pts = arr.map((x) => ({ t: Math.max(P.start, Date.parse(x.last_changed || x.last_updated)), v: (parseFloat(x.state) || 0) * f }));
          rows[id] = pts.map((p2, i) => ({ ...p2, dur: (i + 1 < pts.length ? pts[i + 1].t : end) - p2.t }));
        }
      } catch (e) { /* no data */ }
    }
    const integ = {};
    for (const [id, arr] of Object.entries(rows)) {
      let pos = 0, neg = 0;
      for (const x of arr) {
        const a = Math.max(x.t, P.start), b = Math.min(x.t + x.dur, end);
        if (b <= a) continue;
        const e = (x.v * (b - a)) / 3600000 / 1000;
        if (e > 0) pos += e; else neg -= e;
      }
      integ[id] = { pos, neg };
    }
    const stats = {};
    for (const id of energies) {
      const arr = re?.[id];
      if (Array.isArray(arr) && arr.length) stats[id] = arr.reduce((a, x) => a + (typeof x.change === "number" ? x.change : 0), 0);
    }
    this._pd = { key, ps: P.start, pe: P.end, busy: false, fetched: Date.now(), final: P.end <= now, rows, integ, stats, priceHist };
    this.requestUpdate();
  }

  // Price history for a period: Tibber service or the history of the price entity.
  // The Tibber service only knows today/tomorrow, so older hours are filled from the
  // recorder history of a price sensor: price_history_entity, else price_entity, else the
  // price entity of the grid in the HA energy dashboard (or its fixed price).
  async _priceHistory(start, end, span) {
    const c = this._config;
    if (span > 93 * 86400000) return [];
    let pts = c.price_use_tibber_service ? await this._tibberRange(start, end) : [];
    const firstT = pts.length ? pts[0].t : Infinity;
    if (firstT > start + 900000) pts = [...(await this._histPrices(start, Math.min(end, firstT))), ...pts];
    return pts.sort((a, b) => a.t - b.t);
  }

  // price points from the recorder history of a price sensor: price_history_entity, else
  // price_entity, else the grid price entity of the HA energy dashboard (or its fixed price)
  async _histPrices(start, until) {
    const c = this._config;
    let ent = c.price_history_entity || c.price_entity || "";
    let fixed = null;
    if (!ent) {
      let prefs = this._eprefs?.prefs;
      if (!prefs) { try { prefs = await this.hass.callWS({ type: "energy/get_prefs" }); } catch (e) { prefs = null; } }
      const g = (prefs?.energy_sources || []).find((s) => s.type === "grid");
      const fl = g?.flow_from?.[0] || g;
      ent = fl?.entity_energy_price || "";
      if (!ent && fl?.number_energy_price != null) fixed = +fl.number_energy_price;
    }
    if (ent) {
      try {
        const res = await this.hass.callApi("GET", `history/period/${new Date(start - 3600000).toISOString()}?filter_entity_id=${ent}&end_time=${encodeURIComponent(new Date(until).toISOString())}&minimal_response&no_attributes`);
        const arr = Array.isArray(res) && res[0] ? res[0] : [];
        return arr.map((x) => ({ t: Date.parse(x.last_changed || x.last_updated), v: normalizePrice(parseFloat(x.state)) }))
          .filter((x) => !isNaN(x.v) && !isNaN(x.t) && x.t < until);
      } catch (e) { return []; }
    }
    return fixed != null && !isNaN(fixed) ? [{ t: start - 1, v: fixed }] : [];
  }

  _pdFor(P) {
    const d = this._pd;
    return d && d.ps === P.start && d.pe === P.end ? d : null;
  }

  async _tibberRange(start, end) {
    try {
      const res = await this.hass.connection.sendMessagePromise({
        type: "call_service", domain: "tibber", service: "get_prices", return_response: true,
        service_data: { start: new Date(start).toISOString(), end: new Date(end).toISOString() },
      });
      const data = Object.values(res?.response?.prices || {})[0] || [];
      return data.map((x) => ({ t: Date.parse(x.start_time ?? x.from), v: normalizePrice(+(x.price ?? x.total)) }))
        .filter((x) => !isNaN(x.t) && !isNaN(x.v)).sort((a, b) => a.t - b.t);
    } catch (e) { return []; }
  }

  // costs of the grid import in the selected period
  _periodCost(P, pricePoints) {
    const d = this._pdFor(P);
    if (!d || !d.rows) return null;
    const gs = this._src("grid");
    let samples = gs.dual
      ? (d.rows[gs.pos] || []).map((x) => ({ ...x, v: Math.max(0, Math.abs(x.v)) }))
      : (d.rows[gs.signed] || []).map((x) => ({ ...x, v: Math.max(0, x.v * gs.sign) }));
    if (!samples.length) return null;
    return costCalc(samples, [...(d.priceHist || []), ...(pricePoints || [])], P.start, Math.min(P.end, Date.now()));
  }

  // ---------------------------------------------------------------------------
  // Today's energy per node (kWh). Either from an optional energy entity (via the
  // recorder statistics "change" of today) or integrated from the power history.
  // ---------------------------------------------------------------------------
  async _ensureDayEnergy() {
    const c = this._config;
    if (!this.hass || c.show_daily_energy === false || !this.hass.callApi) return;
    const devs = this._devices();
    const powers = [...new Set([c.solar_power, ...this._src("grid").entities, ...this._src("battery").entities, ...devs.map((d) => d.power)].filter(Boolean))];
    const energies = [...new Set([c.energy_solar, ...this._energySrc("grid").entities, ...this._energySrc("battery").entities, ...devs.map((d) => d.energy)].filter(Boolean))];
    const midnight = startOfToday();
    const key = powers.join(",");
    if (!this._day || this._day.midnight !== midnight || this._day.key !== key) {
      this._day = { midnight, key, acc: {}, fetchedTo: midnight, lastFetch: 0, busy: false };
    }
    const d = this._day;
    const now = Date.now();
    if (powers.length && !d.busy && now - d.lastFetch > 60000) {
      d.busy = true;
      d.lastFetch = now;
      try {
        const url = `history/period/${new Date(d.fetchedTo).toISOString()}?filter_entity_id=${powers.join(",")}` +
          `&end_time=${encodeURIComponent(new Date(now).toISOString())}&minimal_response&no_attributes`;
        const res = await this.hass.callApi("GET", url);
        if (this._day === d) {
          for (const arr of Array.isArray(res) ? res : []) {
            if (!Array.isArray(arr) || !arr.length) continue;
            const id = arr[0].entity_id;
            const f = unitFactor(this.hass.states[id]?.attributes?.unit_of_measurement);
            const st = d.acc[id] || (d.acc[id] = { lastT: null, lastV: 0, pos: 0, neg: 0 });
            for (const s of arr) {
              const t = Date.parse(s.last_changed || s.last_updated);
              let val = parseFloat(s.state);
              val = isNaN(val) ? 0 : val * f;
              if (isNaN(t)) continue;
              if (st.lastT === null) { st.lastT = Math.max(t, midnight); st.lastV = val; continue; }
              if (t <= st.lastT) { st.lastV = val; continue; }
              const e = (st.lastV * (t - st.lastT)) / 3600000;
              if (e > 0) st.pos += e; else st.neg -= e;
              st.lastT = t;
              st.lastV = val;
            }
          }
          d.fetchedTo = now;
        }
      } catch (e) {
        /* keep what we have */
      } finally {
        d.busy = false;
        this.requestUpdate();
      }
    }
    // Energy entities: today's change from the long-term statistics.
    this._dayStats = this._dayStats || {};
    for (const id of energies) {
      const s = this._dayStats[id];
      if (s && (s.busy || now - s.fetched < 120000) && s.midnight === midnight) continue;
      this._dayStats[id] = { ...(s || {}), busy: true, fetched: now, midnight };
      (async () => {
        let v = null;
        try {
          const r = await this.hass.callWS({
            type: "recorder/statistic_during_period",
            statistic_id: id,
            calendar: { period: "day" },
            types: ["change"],
            units: { energy: "kWh" },
          });
          if (r && typeof r.change === "number") v = r.change;
        } catch (e) { /* fall back below */ }
        if (v === null) {
          // e.g. a daily utility_meter without statistics: use its state directly
          const st = this.hass.states[id];
          const raw = st ? parseFloat(st.state) : NaN;
          if (!isNaN(raw)) {
            const u = st.attributes?.unit_of_measurement;
            v = u === "Wh" ? raw / 1000 : u === "MWh" ? raw * 1000 : raw;
          }
        }
        this._dayStats[id] = { v, busy: false, fetched: Date.now(), midnight };
        this.requestUpdate();
      })();
    }
  }

  _dayIntegral(entity) {
    const st = this._day?.acc?.[entity];
    if (!st || st.lastT == null) return null;
    let pos = st.pos, neg = st.neg;
    const cur = pw(this.hass, entity);
    const v = cur ?? st.lastV ?? 0;
    const e = (v * Math.max(0, Date.now() - st.lastT)) / 3600000;
    if (e > 0) pos += e; else neg -= e;
    return { pos: pos / 1000, neg: neg / 1000 };
  }

  _daily(devs) {
    const c = this._config;
    if (c.show_daily_energy === false) return null;
    const P = this._period();
    let I, st;
    if (P) {
      this._ensurePeriod(P);
      const pd = this._pdFor(P);
      I = (e) => (e && pd?.integ?.[e]) || null;
      st = (e) => (pd?.stats?.[e] ?? null);
    } else {
      this._ensureDayEnergy();
      I = (e) => (e ? this._dayIntegral(e) : null);
      st = (e) => this._dayStats?.[e]?.v ?? null;
    }
    const pick = (energyEnt, integ, field) => {
      if (energyEnt) return st(energyEnt);
      return integ ? integ[field] : null;
    };
    const gd = this._srcDay("grid", I, st);
    const bd = this._srcDay("battery", I, st);
    const r = {
      solar: pick(c.energy_solar, I(c.solar_power), "pos"),
      gridIn: gd.in,
      gridOut: gd.out,
      battOut: bd.in,  // discharge = into the house
      battIn: bd.out,  // charge = out of the house
      devices: devs.map((d) => pick(d.energy, I(d.power), "pos")),
    };
    const parts = [r.solar, r.gridIn, r.battOut, r.gridOut, r.battIn];
    if (parts.some((x) => x != null)) {
      let h = (r.solar || 0) + (r.gridIn || 0) + (r.battOut || 0) - (r.gridOut || 0) - (r.battIn || 0);
      if (c.include_car_in_home) for (const x of r.devices) h -= x || 0;
      r.home = Math.max(0, h);
    } else r.home = null;
    return r;
  }

  // Daily energy sources for grid/battery: two kWh entities, one signed kWh entity, or none.
  _energySrc(kind) {
    const c = this._config;
    const mode = kind === "grid" ? c.energy_grid_mode : c.energy_battery_mode;
    if (mode === "single") {
      const e = kind === "grid" ? c.energy_grid : c.energy_battery;
      const inv = kind === "grid" ? c.energy_grid_invert : c.energy_battery_invert;
      return { dual: false, signed: e, sign: inv ? -1 : 1, entities: [e].filter(Boolean) };
    }
    const pos = kind === "grid" ? c.energy_grid_import : c.energy_battery_discharge;
    const neg = kind === "grid" ? c.energy_grid_export : c.energy_battery_charge;
    return { dual: true, pos, neg, entities: [pos, neg].filter(Boolean) };
  }

  // { in, out } kWh today for grid/battery (in = towards the house).
  _srcDay(kind, I, st) {
    const es = this._energySrc(kind);
    if (es.entities.length) {
      if (!es.dual) {
        const v = st(es.signed);
        if (v == null) return { in: null, out: null };
        const x = v * es.sign;
        return x >= 0 ? { in: x, out: null } : { in: null, out: -x };
      }
      // two kWh entities; a missing one falls back to the power history below
      const fromPower = this._srcDay2(kind, I);
      return { in: es.pos ? st(es.pos) : fromPower.in, out: es.neg ? st(es.neg) : fromPower.out };
    }
    return this._srcDay2(kind, I);
  }

  _srcDay2(kind, I) {
    const s = this._src(kind);
    if (!s.dual) {
      const r = I(s.signed);
      if (!r) return { in: null, out: null };
      return s.sign > 0 ? { in: r.pos, out: r.neg } : { in: r.neg, out: r.pos };
    }
    const a = I(s.pos), b = I(s.neg);
    return { in: a ? a.pos : null, out: b ? b.pos : null };
  }

  // ---------------------------------------------------------------------------
  // Tap / long-press on a node.
  // ---------------------------------------------------------------------------
  _pDown(ev, key) {
    if (ev.button != null && ev.button !== 0) return;
    clearTimeout(this._holdTimer);
    this._press = { key, x: ev.clientX, y: ev.clientY, held: false };
    this._holdTimer = setTimeout(() => {
      if (this._press && this._press.key === key) {
        this._press.held = true;
        this._doAction(key, "hold");
      }
    }, 500);
  }
  _pMove(ev) {
    if (this._press && Math.hypot(ev.clientX - this._press.x, ev.clientY - this._press.y) > 12) {
      clearTimeout(this._holdTimer);
      this._press = null;
    }
  }
  _pUp(ev, key) {
    clearTimeout(this._holdTimer);
    const p = this._press;
    this._press = null;
    if (!p || p.key !== key || p.held) return;
    this._doAction(key, "tap");
  }
  _pCancel() {
    clearTimeout(this._holdTimer);
    this._press = null;
  }
  _nodeEvents(key) {
    return {
      down: (e) => this._pDown(e, key),
      up: (e) => this._pUp(e, key),
      move: (e) => this._pMove(e),
      cancel: () => this._pCancel(),
    };
  }

  _doAction(key, kind) {
    const c = this._config;
    const action = kind === "hold" ? (c.hold_action ?? "more-info") : (c.tap_action ?? "graph");
    if (action === "none") return;
    if (action === "graph" && this._isModern()) {
      if (key.startsWith("dev:")) { this._mSet("dev", "list"); this._mOpen = parseInt(key.slice(4), 10); this._mAll = true; this.requestUpdate(); this.updateComplete.then(() => this._mJump()); return; }
      const tab = { grid: "grid", solar: "solar", battery: this._config.battery_soc ? "accu" : "usage", home: "usage" }[key];
      if (this._config.layout === "modern" && this._chartTabs().some((t) => t.id === tab)) { this._mDet = tab; this._cursor = null; this.requestUpdate(); return; }
    } else if (action === "graph") {
      const tab = key.startsWith("dev:") ? "devices" : { grid: "grid", solar: "solar", battery: c.battery_soc ? "accu" : "usage", home: "usage", devices: "devices" }[key];
      if (c.show_price && this._chartTabs().some((t) => t.id === tab)) {
        this._setChartMode(tab, true);
        const el = this.renderRoot?.querySelector?.(".price");
        if (el && el.scrollIntoView) {
          const r = el.getBoundingClientRect();
          if (r.top > window.innerHeight || r.bottom < 0) el.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
        return;
      }
      // no matching chart -> fall back to the detail dialog
    }
    const ent = this._nodeEntity(key);
    if (!ent) return;
    this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId: ent }, bubbles: true, composed: true }));
  }

  _nodeEntity(key) {
    const c = this._config;
    if (key === "grid") return this._src("grid").entities[0] || this._energySrc("grid").entities[0];
    if (key === "solar") return c.solar_power || c.energy_solar;
    if (key === "battery") return c.battery_soc || this._src("battery").entities[0];
    if (key.startsWith("dev:")) return this._devEntities?.[parseInt(key.slice(4), 10)] || null;
    if (key === "devices") {
      const devs = this._devices().filter((d) => d.power || d.soc);
      if (!devs.length) return null;
      const d = devs[(this._carScrollIdx || 0) % devs.length];
      return (c.car_mode === "merged" ? devs[0] : d).power || d.soc;
    }
    return null;
  }

  _renderFlow() {
    const c = this._config;
    const hass = this.hass;
    const P = this._period();
    const noLive = !!(P && !P.live);   // a past period: no current values, no animation
    const v = noLive ? { solar: null, grid: null, charge: null, discharge: null, soc: null } : this._liveV();
    const home = this._homePower(v);

    const thr = this._thr();
    const battValue = (v.charge && v.charge > thr) ? v.charge : (v.discharge && v.discharge > thr) ? v.discharge : (v.charge ?? v.discharge);
    const battLabel = v.charge && v.charge > thr ? this._t("charging") : v.discharge && v.discharge > thr ? this._t("discharging") : "";
    const gridLabel = v.grid === null || Math.abs(v.grid) <= thr ? "" : v.grid < 0 ? this._t("export") : this._t("import");
    const act = (val) => val !== null && Math.abs(val) > thr;

    const solarHasEnt = !!c.solar_power;
    const gridHasEnt = this._src("grid").entities.length > 0;
    const battHasEnt = this._src("battery").entities.length > 0;

    const GREY = "#6b7280";
    const solarCol = solarHasEnt ? c.color_solar : GREY;
    const gridCol = gridHasEnt ? (c.classic_look === "rondo" && v.grid !== null && v.grid < 0 ? c.color_grid_export : c.color_grid) : GREY;
    const battCol = battHasEnt ? c.color_battery : GREY;

    // Devices. A car with a "charging" (on/off) entity can detect a guest vehicle (see original).
    const devs = this._devices();
    const devColors = this._devColors();
    const daily = this._daily(devs);
    const guests = [];
    const items = devs.map((d, i) => {
      const p = noLive ? null : pw(hass, d.power);
      const soc = d.type === "car" && !noLive ? num(hass, d.soc) : null;
      // per-device threshold (falls back to the global "hide line below" value)
      const dThr = d.min_power !== undefined && d.min_power !== "" && !isNaN(parseFloat(d.min_power)) ? Math.max(0, parseFloat(d.min_power)) : thr;
      const powerActive = p !== null && Math.abs(p) > dThr;
      const chargingState = d.charging ? hass.states?.[d.charging]?.state : null;
      const isGuest = d.type === "car" && !!d.charging && powerActive && chargingState !== "on";
      if (isGuest) {
        guests.push({ name: this._t("guest_car"), power: p, soc: null, active: true, hasEnt: true, icon: "mdi:car-electric", isCar: true, day: null, entity: d.power, color: devColors[i] });
      }
      return {
        name: d.name || `${this._t("dev_" + d.type) || this._t("car")} ${i + 1}`,
        power: isGuest ? 0 : p,
        soc,
        active: isGuest ? false : powerActive,
        hasEnt: !!d.power,
        icon: this._deviceIcon(d),
        isCar: d.type === "car",
        color: devColors[i],
        day: daily ? daily.devices[i] : null,
        entity: d.power || d.soc,
        thr: dThr,
        showMode: d.show || "default",
      };
    });
    const allDevs = [...items, ...guests];
    const devHasEnt = allDevs.some((x) => x.hasEnt);
    this._devEntities = allDevs.map((x) => x.entity);
    const devMode = ["merged", "scroll"].includes(c.car_mode) ? c.car_mode : "row";
    const rowMode = devMode === "row" && allDevs.length > 1;
    const rowAll = rowMode
      ? allDevs
          .map((d, idx) => ({ ...d, idx, past: noLive, ws: this._wireState("dev:" + idx, d.active ? d.power : 0, true, d.thr ?? thr) }))
          .filter((d) => noLive
            ? (d.showMode === "always" || c.display_zero || (d.day != null && d.day > 0.005))
            : (d.showMode === "always" || (d.showMode === "active" ? d.ws.show : (c.display_zero || d.ws.show))))
      : [];
    // Collapse: "expanded" | "collapsed" | "top" (only the biggest N consumers); the
    // button under the row toggles between the configured state and showing everything.
    const collapseMode = ["collapsed", "top"].includes(c.devices_collapse) ? c.devices_collapse : "expanded";
    const topN = Math.max(1, parseInt(c.devices_top_n, 10) || 4);
    const open = this._devOpen ?? (collapseMode === "expanded");
    const metric = (d) => (noLive ? (d.day || 0) : (d.active ? Math.abs(d.power || 0) : 0) * 1e6 + (d.day || 0));
    let rowDevs = rowAll;
    if (!open) {
      if (collapseMode === "top") {
        const keep = new Set([...rowAll].sort((a, b) => metric(b) - metric(a)).slice(0, topN).map((d) => d.idx));
        rowDevs = rowAll.filter((d) => keep.has(d.idx));
      } else rowDevs = [];
    }
    const hiddenCount = rowAll.length - rowDevs.length;
    const canToggle = rowMode && rowAll.length > 0 && (collapseMode !== "expanded" || this._devOpen === false || rowAll.length > topN)
      && !(collapseMode === "top" && rowAll.length <= topN);
    const devsShown = allDevs.length ? allDevs : [{ name: this._t("devices"), power: null, soc: null, active: false, hasEnt: false, icon: "mdi:power-plug", isCar: false, day: null }];

    const bs = (() => {
      const r = 23, circ = 2 * Math.PI * r;
      const pct = v.soc === null ? 0 : Math.max(0, Math.min(100, v.soc)) / 100;
      return { circ, offset: circ * (1 - pct) };
    })();

    const visual = !!c.use_visual_layout;
    const reduceEffects = !!c.reduce_effects;
    const pos = this._positions();
    const sideOf = (k) => (pos[k][1] === "l" ? "left" : "right");
    const isTop = (k) => pos[k][0] === "t";
    const arrowToHouse = (k) => (sideOf(k) === "left" ? "→" : "←");
    const arrowFromHouse = (k) => (sideOf(k) === "left" ? "←" : "→");

    // Wire power / direction (reversed = flowing from the house to the node).
    const battPow = v.charge && v.charge > thr ? v.charge : (v.discharge && v.discharge > thr ? v.discharge : 0);
    const devPow = (() => { let m = 0; for (const x of allDevs) { if (x.active && Math.abs(x.power) > m) m = Math.abs(x.power); } return m; })();
    const ws = {
      solar: this._wireState("solar", v.solar, false),
      grid: this._wireState("grid", v.grid, v.grid < 0),
      battery: this._wireState("batt", battPow, !!(v.charge && v.charge > thr)),
      devices: this._wireState("car", devPow, true),
    };
    if (Object.values(ws).some((w) => w.show) || rowDevs.some((d) => d.ws.show)) this._scheduleFlowTick();

    // ---- wire geometry, in real pixels of the measured flow box ----
    // Every wire is made of horizontal and vertical segments only.
    const g = this._geo;
    const W = g?.W || 0, H = g?.FH || 190, HW = g?.H || H;
    const wirePts = {};
    if (W && g.home) {
      if (!visual) {
        // Abstract layout: down (or up) from the icon, then straight into the house square.
        const hb = g.home;
        for (const k of ["grid", "solar", "battery", "devices"]) {
          const a = g[k];
          if (!a) continue;
          const top = isTop(k);
          const left = sideOf(k) === "left";
          const y = top ? hb.cy - 12 : hb.cy + 12;
          const xEnd = left ? hb.left - 1 : hb.right + 1;
          const yStart = top ? a.bottom + 4 : a.top - 4;
          wirePts[k] = [{ x: a.cx, y: yStart }, { x: a.cx, y }, { x: xEnd, y }];
        }
      } else {
        // Visual layout: along the top/bottom edge, down a shared bend line, into the photo.
        const pic = g.pic && g.pic.width ? g.pic : { left: W / 2 - 95, top: 0, width: 190, height: 190 };
        const visPt = (p) => ({ x: pic.left + (p.x / 100) * pic.width, y: pic.top + (p.y / 100) * pic.height });
        const EP = {};
        for (const k of ["grid", "solar", "battery", "devices"]) EP[k] = visPt(this._anchor(k, sideOf(k)));
        const keysOn = (side) => ["grid", "solar", "battery", "devices"].filter((k) => sideOf(k) === side);
        const frame = {};
        for (const side of ["left", "right"]) {
          const ks = keysOn(side);
          frame[side] = ks.reduce((s, k) => s + EP[k].x, 0) / (ks.length || 1);
        }
        for (const k of ["grid", "solar", "battery", "devices"]) {
          const a = g[k];
          if (!a) continue;
          const left = sideOf(k) === "left";
          const iconX = left ? a.right + 8 : a.left - 8;
          const iconY = isTop(k) ? 4 : H - 4;
          // straight along the edge to exactly above/below the anchor, then straight down/up
          // into it: one bend only, the line ends exactly at the configured end point
          wirePts[k] = [{ x: iconX, y: iconY }, { x: EP[k].x, y: iconY }, { x: EP[k].x, y: EP[k].y }];
        }
      }
    }

    // Device row: from the "devices" hub down to a bus line, then into each device.
    const rowWires = [];
    if (W && g.devices && rowDevs.length) {
      const hub = g.devices;
      const found = rowDevs.map((d) => ({ d, a: g["dev" + d.idx] })).filter((x) => x.a);
      const tops = [...new Set(found.map((x) => Math.round(x.a.top)))].sort((a, b) => a - b);
      const bus = (t) => t - 10;
      for (const { d, a } of found) {
        const r = tops.indexOf(Math.round(a.top));
        const y0 = bus(tops[0]);
        const pts = [{ x: hub.cx, y: hub.bottom + 4 }, { x: hub.cx, y: y0 }];
        if (r > 0) {
          const yr = bus(tops[r]);
          pts.push({ x: W - 4, y: y0 }, { x: W - 4, y: yr }, { x: a.cx, y: yr });
        } else pts.push({ x: a.cx, y: y0 });
        pts.push({ x: a.cx, y: a.top - 4 });
        const clean = pts.filter((p, i) => i === 0 || Math.abs(p.x - pts[i - 1].x) > 0.5 || Math.abs(p.y - pts[i - 1].y) > 0.5);
        rowWires.push({ key: "dev" + d.idx, pts: clean, st: d.ws, color: d.color || c.color_car });
      }
    }

    const neon = c.wire_style === "neon";
    // No CSS filter here: drop-shadow on animated paths is recomputed every frame and made
    // the animation stutter. The neon glow is an extra wide, translucent copy of the pulse.
    const liveStyle = (st, color) => `stroke:${color};${st.moving ? "" : "animation-play-state:paused;"}`;
    const livePath = (st, color, d) => svg`
      ${neon && !reduceEffects ? svg`<path class="${liveClass(st)} glow" style="${liveStyle(st, color)}" data-speed="${st.duration}" d="${d}"></path>` : nothing}
      <path class="${liveClass(st)}" style="${liveStyle(st, color)}" data-speed="${st.duration}" d="${d}"></path>`;
    const liveClass = (st) => `live ${neon ? "neon" : "dashed"}${st.fade === "in" ? " fade-in" : ""}${st.fade === "out" ? " fade-out" : ""}${st.moving ? "" : " still"}${st.dirSwap ? " dir-swap" : ""}`;

    // Dim base wire that fades in/out at both tips (measured along the bent path).
    const gradId = (name) => `efp-fade-${name}-${this._uid}`;
    const FADE_LEN = 30;
    const baseWire = (name, pts) => {
      if (!pts) return { defs: nothing, path: nothing };
      const total = polyLen(pts);
      if (total < 2) return { defs: nothing, path: nothing };
      const fl = Math.min(FADE_LEN, total / 2);
      const aEnd = polyPointAt(pts, fl);
      const bStart = polyPointAt(pts, total - fl);
      const last = pts[pts.length - 1];
      const idIn = gradId(name + "-in"), idOut = gradId(name + "-out");
      return {
        defs: svg`
          <linearGradient id="${idIn}" gradientUnits="userSpaceOnUse" x1="${pts[0].x}" y1="${pts[0].y}" x2="${aEnd.x + 0.01}" y2="${aEnd.y + 0.01}">
            <stop offset="0" stop-color="#fff" stop-opacity="0"></stop>
            <stop offset="1" stop-color="#fff" stop-opacity="0.09"></stop>
          </linearGradient>
          <linearGradient id="${idOut}" gradientUnits="userSpaceOnUse" x1="${bStart.x}" y1="${bStart.y}" x2="${last.x + 0.01}" y2="${last.y + 0.01}">
            <stop offset="0" stop-color="#fff" stop-opacity="0.09"></stop>
            <stop offset="1" stop-color="#fff" stop-opacity="0"></stop>
          </linearGradient>`,
        path: svg`
          <path class="wire" style="stroke:url(#${idIn})" d="${subPathD(pts, 0, fl)}"></path>
          ${total - 2 * fl > 0.5 ? svg`<path class="wire" d="${subPathD(pts, fl, total - fl)}"></path>` : nothing}
          <path class="wire" style="stroke:url(#${idOut})" d="${subPathD(pts, total - fl, total)}"></path>`,
      };
    };
    const liveD = (pts, reversed) => polyD(reversed ? [...pts].reverse() : pts);
    const wireColor = { solar: c.color_solar, grid: c.color_grid, battery: c.color_battery, devices: c.color_car };
    const wireKeys = ["grid", "solar", "battery", "devices"];
    const bases = Object.fromEntries(wireKeys.map((k) => [k, baseWire(k, wirePts[k])]));

    // Today's kWh: one line per direction, with a "into the house" / "out of the house" icon.
    // Each node gets its own symbol with a direction: a dedicated MDI icon where one exists
    // (grid, battery), otherwise the node's icon with a small arrow badge
    // (badge ↗ = the node delivers energy, ↙ = the node takes energy).
    const dIcon = (base, badge) => badge
      ? html`<span class="dic">${renderIcon(base)}<ha-icon class="badge" icon="${badge}"></ha-icon></span>`
      : html`<span class="dic">${renderIcon(base)}</span>`;
    const OUT_OF_NODE = "mdi:arrow-top-right-thick", INTO_NODE = "mdi:arrow-bottom-left-thick";
    const DAY_ICONS = {
      // MDI draws these from the tower's point of view, so they are used crosswise here
      grid: { in: ["mdi:transmission-tower-export"], out: ["mdi:transmission-tower-import"] },
      battery: { in: ["mdi:battery-arrow-down"], out: ["mdi:battery-arrow-up"] },
      solar: { in: ["mdi:solar-power-variant", OUT_OF_NODE] },
    };
    const dayLine = (k, dir, x, icon) => {
      if (!daily || x == null) return nothing;
      const ic = icon || DAY_ICONS[k]?.[dir] || [dir === "in" ? "mdi:home-import-outline" : "mdi:home-export-outline"];
      return html`<span class="day ${dir}" title=${this._t(dir === "in" ? "day_in" : "day_out")}>${dIcon(ic[0], ic[1])}${fmtKWh(x)} kWh</span>`;
    };
    const dayIn = (x, k) => dayLine(k, "in", x);
    const dayOut = (x, k, icon) => dayLine(k, "out", x, icon ? [icon, INTO_NODE] : null);
    const fcToday = !P && c.solar_forecast !== false && c.solar_forecast_node !== false ? this._forecastToday() : null;
    const fcLine = fcToday != null
      ? html`<span class="day fc" title=${this._t("forecast_today")}><span class="dic"><ha-icon icon="mdi:weather-partly-cloudy"></ha-icon></span>${fmtKWh(fcToday)} kWh</span>` : nothing;
    // today's electricity costs (grid import × price) under the house, same calculation as in the price chart
    let homeCostLine = nothing;
    if (c.home_show_costs !== false && c.price_show_costs !== false && this._src("grid").entities.length && (c.price_entity || c.price_use_tibber_service)) {
      this._ensureCostData();
      if (c.price_use_tibber_service) this._ensureTibberPrices();
      const r = P ? this._periodCost(P, this._priceData().points) : this._costFor(startOfToday(), this._priceData().points);
      if (r && r.eur != null) {
        homeCostLine = html`<span class="day cost" title=${P ? `${this._t("costs")} ${P.label}` : this._t("cost_today")}><span class="dic"><ha-icon icon="mdi:cash"></ha-icon></span>${r.eur.toFixed(2).replace(".", ",")} €</span>`;
      }
    }
    const homeDayLine = daily && daily.home != null
      ? html`<span class="day home" title=${this._t("day_home")}><span class="dic"><ha-icon icon="mdi:home-lightning-bolt-outline"></ha-icon></span>${fmtKWh(daily.home)} kWh</span>` : nothing;

    const node = (k, muted, inner, extraCls = "") => {
      const ev = this._nodeEvents(k);
      return html`<div class="node ${pos[k]} ${extraCls} ${muted ? "muted" : ""}"
        @pointerdown=${ev.down} @pointerup=${ev.up} @pointermove=${ev.move}
        @pointerleave=${ev.cancel} @pointercancel=${ev.cancel}
        @contextmenu=${(e) => e.preventDefault()}>${inner}</div>`;
    };
    const squareIcon = (k, icon, col) => html`
      <div class="ic" data-anc="${k}" style="color:${col};border-color:${col}66;background:${col}22">
        ${renderIcon(icon)}
      </div>`;

    const homeEv = this._nodeEvents("home");

    const rowBases = rowWires.map((w) => baseWire(w.key, w.pts));
    // House picture size (visual layout), in % of the flow height. The "Home" label sits
    // just left of the picture, using its measured width (falls back to a square picture).
    const picScale = Math.max(30, Math.min(130, parseFloat(c.house_image_scale) || 100));
    const picHalf = g?.pic?.width ? g.pic.width / 2 : ((daily ? 236 : 190) * picScale) / 200;
    const picHalfH = g?.pic?.height ? g.pic.height / 2 : ((daily ? 236 : 190) * picScale) / 200;
    const labelPos = ["above", "below"].includes(c.house_label_position) ? c.house_label_position : "left";
    // With the text above/below, the picture moves to the opposite edge to make room for it.
    const picAlign = labelPos === "below" ? "top:0;transform:translate(-50%,0)"
      : labelPos === "above" ? "top:auto;bottom:0;transform:translate(-50%,0)" : "";
    const flowH = daily ? 236 : 190;
    const picTop = g?.pic?.height ? g.pic.top : labelPos === "above" ? flowH - 2 * picHalfH : 0;
    const picBottom = g?.pic?.height ? g.pic.bottom : picTop + 2 * picHalfH;
    // keep the text inside the flow area (it can be 3 lines high with kWh + costs)
    const lblH = g?.huislbl?.height || 60;
    const huisStyle = labelPos === "below"
      ? `top:${Math.max(0, Math.min(picBottom + 2, flowH - lblH))}px;align-items:center;text-align:center;transform:translate(-50%, 0)`
      : labelPos === "above"
        ? `top:${Math.max(0, picTop - 2 - lblH)}px;align-items:center;text-align:center;transform:translate(-50%, 0)`
        : `transform:translate(calc(-100% - ${picHalf + 22}px), -50%)`;
    const wrapStyle = `--efp-day-in:${c.color_day_in || "#34d399"};--efp-day-out:${c.color_day_out || "#fb923c"};--efp-day-home:${c.color_home}`;

    return html`
      <div class="flowwrap ${noLive ? "past" : ""}" style="${wrapStyle}">
      <svg class="wires" viewBox="0 0 ${W || 1} ${HW}" preserveAspectRatio="none">
        <defs>${wireKeys.map((k) => bases[k].defs)}${rowBases.map((b) => b.defs)}</defs>
        ${wireKeys.map((k) => {
          const pts = wirePts[k];
          if (!pts) return nothing;
          const st = ws[k];
          return svg`${bases[k].path}
            ${st.show && !noLive ? livePath(st, wireColor[k], liveD(pts, st.reversed)) : nothing}`;
        })}
        ${rowWires.map((w, i) => svg`${rowBases[i].path}
          ${w.st.show && !noLive ? livePath(w.st, w.color, liveD(w.pts, false)) : nothing}`)}
      </svg>
      <div class="flow ${visual ? "visual" : ""} ${daily ? "tall" : ""}">
        ${P && (c.date_selection || "auto") !== "card" ? html`<div class="plabel"><ha-icon icon="mdi:calendar"></ha-icon>${P.label}</div>` : nothing}
        ${visual ? html`<img class="housepic" data-anc="pic" src="${this._houseImage()}" alt="" style="height:${picScale}%;${picAlign}" @load=${() => this._measure(true)} />` : nothing}

        ${node("solar", !solarHasEnt, html`
          ${squareIcon("solar", "mdi:solar-power-variant", solarCol)}
          <div class="txt"><span class="lbl">${this._t("solar")}</span><span class="val" style="color:${solarCol}">${fmtPower(v.solar)}</span>${dayIn(daily?.solar, "solar")}${fcLine}</div>`)}

        ${node("grid", !gridHasEnt, html`
          ${squareIcon("grid", "mdi:transmission-tower", gridCol)}
          <div class="txt"><span class="lbl">${this._t("grid")}</span><span class="val" style="color:${gridCol}">${fmtPower(v.grid)}</span>${gridLabel ? html`<span class="sub" style="color:${gridCol}">${gridLabel}</span>` : nothing}${dayIn(daily?.gridIn, "grid")}${dayOut(daily?.gridOut, "grid")}</div>`)}

        ${node("battery", !battHasEnt, html`
          ${c.battery_ring !== false
            ? html`<div class="socwrap" data-anc="battery">
                <svg class="socring" viewBox="0 0 52 52">
                  <circle cx="26" cy="26" r="23" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="3.5"></circle>
                  ${battHasEnt && v.soc !== null ? svg`<circle cx="26" cy="26" r="23" fill="none" stroke="${battCol}" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="${bs.circ}" stroke-dashoffset="${bs.offset}" transform="rotate(-90 26 26)"></circle>` : nothing}
                </svg>
                <div class="ic round" style="color:${battCol}"><ha-icon icon="mdi:battery-charging"></ha-icon></div>
              </div>`
            : squareIcon("battery", "mdi:battery-charging", battCol)}
          <div class="txt"><span class="lbl">${this._t("battery")}${battHasEnt && v.soc !== null ? html` · <b style="color:${battCol}">${Math.round(v.soc)}%</b>` : nothing}</span><span class="val" style="color:${battCol}">${fmtPower(battValue)}</span>${battLabel ? html`<span class="sub" style="color:${battCol}">${battLabel}</span>` : nothing}${dayIn(daily?.battOut, "battery")}${dayOut(daily?.battIn, "battery")}</div>`)}

        ${rowMode
          ? this._renderDeviceHub(allDevs, c, devHasEnt, node, daily, dayOut)
          : this._renderDevices(devsShown, c, devHasEnt, node, dayOut, devMode)}

        ${visual && labelPos === "left" ? html`<div class="huis-wire" style="left:calc(50% - ${picHalf + 6}px)"></div>` : nothing}
        <div class="huis ${visual ? "huis-visual" : ""}${reduceEffects ? " no-fx" : ""}" data-anc="huislbl" style="${visual ? huisStyle : ""}"
          @pointerdown=${homeEv.down} @pointerup=${homeEv.up} @pointermove=${homeEv.move}
          @pointerleave=${homeEv.cancel} @pointercancel=${homeEv.cancel} @contextmenu=${(e) => e.preventDefault()}>
          ${visual ? nothing : html`<div class="ic" data-anc="home" style="color:${c.color_home};border-color:${c.color_home}66;background:${c.color_home}1f">
            <ha-icon icon="mdi:home"></ha-icon>
          </div>`}
          ${visual ? html`<span class="anc-home" data-anc="home"></span>` : nothing}
          <span class="lbl">${this._t("home")}</span>
          <span class="val" style="color:${c.color_home}">${fmtPower(home)}</span>
          ${homeDayLine}
          ${homeCostLine}
        </div>
      </div>
      ${rowDevs.length ? html`<div class="devrow">${rowDevs.map((d) => this._renderDeviceItem(d, c, dayOut))}</div>` : nothing}
      ${canToggle ? html`<button class="devtoggle" @click=${() => { this._devOpen = !open; this.requestUpdate(); }}>
          <ha-icon icon=${open ? "mdi:chevron-up" : "mdi:chevron-down"}></ha-icon>
          ${open ? this._t("dev_collapse") : hiddenCount === rowAll.length
            ? this._t("dev_show_all").replace("{n}", rowAll.length)
            : this._t("dev_show_more").replace("{n}", hiddenCount)}
        </button>` : nothing}
      ${this._renderRatios(daily, P)}
      </div>
    `;
  }

  // PV self-consumption and self-sufficiency (like the HA energy dashboard gauges),
  // for today or the selected period.
  _renderRatios(daily, P) {
    const c = this._config;
    if (c.show_ratios === false || !daily) return nothing;
    const clamp = (x) => Math.max(0, Math.min(1, x));
    const solar = daily.solar, out = daily.gridOut, inn = daily.gridIn, home = daily.home;
    const selfCons = solar != null && solar > 0.01 && out != null ? clamp((solar - out) / solar) : null;
    const autarky = home != null && home > 0.01 && inn != null ? clamp(1 - inn / home) : null;
    if (selfCons == null && autarky == null) return nothing;
    const ring = (frac, color, icon, label, hint) => {
      const r = 15, circ = 2 * Math.PI * r;
      return html`<div class="ratio" title=${hint}>
        <div class="rring">
          <svg viewBox="0 0 36 36">
            <circle cx="18" cy="18" r="${r}" fill="none" stroke="rgba(127,127,127,.2)" stroke-width="3.2"></circle>
            ${frac != null ? svg`<circle cx="18" cy="18" r="${r}" fill="none" stroke="${color}" stroke-width="3.2" stroke-linecap="round"
              stroke-dasharray="${circ}" stroke-dashoffset="${circ * (1 - frac)}" transform="rotate(-90 18 18)"></circle>` : nothing}
          </svg>
          <ha-icon icon="${icon}" style="color:${color}"></ha-icon>
        </div>
        <div class="rtxt"><span class="rv" style="color:${color}">${frac != null ? Math.round(frac * 100) + " %" : "–"}</span><span class="rl">${label}</span></div>
      </div>`;
    };
    const when = P ? P.label : this._t("today");
    return html`<div class="ratios">
      ${selfCons != null ? ring(selfCons, c.color_solar, "mdi:solar-power-variant", this._t("self_consumption"), `${this._t("self_consumption_hint")} (${when})`) : nothing}
      ${autarky != null ? ring(autarky, c.color_battery, "mdi:home-lightning-bolt-outline", this._t("autarky"), `${this._t("autarky_hint")} (${when})`) : nothing}
    </div>`;
  }

  // "Devices" hub in the bottom-right corner when every device is shown in its own row.
  _renderDeviceHub(devs, c, hasEnt, node, daily, dayOut) {
    const cc = hasEnt ? c.color_car : "#6b7280";
    // devices whose meter is already contained in another one must not count twice
    const own = this._mParents(this._devices());
    const counts = (i) => !(own[i] >= 0);
    const total = devs.reduce((s, d, i) => s + (counts(i) && d.active && d.power > 0 ? d.power : 0), 0);
    const anyDay = daily && devs.some((d) => d.day != null);
    const dayTotal = anyDay ? devs.reduce((s, d, i) => s + (counts(i) ? d.day || 0 : 0), 0) : null;
    const activeCount = devs.filter((d) => d.active).length;
    return node("devices", !hasEnt, html`
      <div class="ic" data-anc="devices" style="color:${cc};border-color:${cc}66;background:${cc}22">
        <ha-icon icon="mdi:power-socket-de"></ha-icon>
      </div>
      <div class="txt">
        <span class="lbl">${this._t("devices")}</span>
        <span class="val" style="color:${cc}">${fmtPower(total)}</span>
        ${activeCount ? html`<span class="sub" style="color:${cc}">${activeCount} ${this._t("active")}</span>` : nothing}
        ${dayOut(dayTotal, "devices", "mdi:power-socket-de")}
      </div>`, "car");
  }

  _renderDeviceItem(d, c, dayOut) {
    const cc = d.hasEnt ? d.color || c.color_car : "#6b7280";
    const ev = this._nodeEvents("dev:" + d.idx);
    const ring = c.car_ring !== false && d.isCar && d.soc != null;
    const r = 18, circ = 2 * Math.PI * r;
    const pct = d.soc == null ? 0 : Math.max(0, Math.min(100, d.soc)) / 100;
    return html`<div class="devitem ${d.active || d.past ? "" : "idle"}"
      @pointerdown=${ev.down} @pointerup=${ev.up} @pointermove=${ev.move}
      @pointerleave=${ev.cancel} @pointercancel=${ev.cancel} @contextmenu=${(e) => e.preventDefault()}>
      ${ring
        ? html`<div class="socwrap sm" data-anc="dev${d.idx}">
            <svg class="socring" viewBox="0 0 42 42">
              <circle cx="21" cy="21" r="${r}" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="3"></circle>
              ${svg`<circle cx="21" cy="21" r="${r}" fill="none" stroke="${cc}" stroke-width="3" stroke-linecap="round" stroke-dasharray="${circ}" stroke-dashoffset="${circ * (1 - pct)}" transform="rotate(-90 21 21)"></circle>`}
            </svg>
            <div class="ic round" style="color:${cc}">${renderIcon(d.icon)}</div>
          </div>`
        : html`<div class="ic" data-anc="dev${d.idx}" style="color:${cc};border-color:${cc}66;background:${cc}22">${renderIcon(d.icon)}</div>`}
      <span class="lbl">${d.name}${d.soc != null ? html` · <b style="color:${cc}">${Math.round(d.soc)}%</b>` : nothing}</span>
      <span class="val" style="color:${cc}">${fmtPower(d.power)}</span>
      ${d.active ? html`<span class="sub" style="color:${cc}">${d.isCar ? this._t("charging") : this._t("active")}</span>` : nothing}
      ${dayOut(d.day, "devices", d.icon)}
    </div>`;
  }

  _renderDevices(devs, c, hasEnt, node, dayOut, mode) {
    const GREY = "#6b7280";
    const colOf = (d) => (hasEnt ? d.color || c.color_car : GREY);
    const showRing = c.car_ring !== false;
    const info = (d) => {
      const cc = colOf(d);
      return html`
        <span class="lbl">${d.name}${d.soc != null ? html` · <b style="color:${cc}">${Math.round(d.soc)}%</b>` : nothing}</span>
        <span class="val" style="color:${cc}">${fmtPower(d.power)}</span>
        ${d.active ? html`<span class="sub" style="color:${cc}">${d.isCar ? this._t("charging") : this._t("active")}</span>` : nothing}
        ${dayOut(d.day, "devices", d.icon)}`;
    };
    const squareIcon = (icon, cc) => html`
      <div class="ic" data-anc="devices" style="color:${cc};border-color:${cc}66;background:${cc}22">
        ${renderIcon(icon)}
      </div>`;
    const ringIcon = (d) => {
      const cc = colOf(d);
      const r = 23, circ = 2 * Math.PI * r;
      const pct = d?.soc == null ? 0 : Math.max(0, Math.min(100, d.soc)) / 100;
      return html`
        <div class="socwrap" data-anc="devices">
          <svg class="socring" viewBox="0 0 52 52">
            <circle cx="26" cy="26" r="23" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="3.5"></circle>
            ${hasEnt && d?.soc != null ? svg`<circle cx="26" cy="26" r="23" fill="none" stroke="${cc}" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="${circ}" stroke-dashoffset="${circ * (1 - pct)}" transform="rotate(-90 26 26)"></circle>` : nothing}
          </svg>
          <div class="ic round" style="color:${cc}">${renderIcon(d.icon)}</div>
        </div>`;
    };
    const iconFor = (d) => (showRing && d.isCar && d.soc != null ? ringIcon(d) : squareIcon(d.icon, colOf(d)));

    if (mode !== "scroll" || devs.length === 1) {
      const single = devs.length === 1 ? devs[0] : null;
      const sameIcon = devs.every((d) => d.icon === devs[0].icon);
      const icon = single ? iconFor(single) : squareIcon(sameIcon ? devs[0].icon : "mdi:power-plug", hasEnt ? c.color_car : GREY);
      return node("devices", !hasEnt, html`
        ${icon}
        <div class="txt carinfos">${devs.map((d) => html`<div class="cartxt">${info(d)}</div>`)}</div>`, "car");
    }

    const idx = (this._carScrollIdx || 0) % devs.length;
    const d = devs[idx];
    return node("devices", !hasEnt, html`
      ${iconFor(d)}
      <div class="txt">
        <div class="cartxt caranim" data-k=${idx}>${info(d)}</div>
        <div class="cardots">
          ${devs.map((_, i) => html`<span class="dot ${i === idx ? "on" : ""}" style="background:${i === idx ? colOf(d) : "rgba(255,255,255,.25)"}"></span>`)}
        </div>
      </div>`, "car");
  }

  // Measure where the icons actually are, so wires can start/end exactly at them.
  _measure(force = false) {
    const flow = this.renderRoot?.querySelector?.(".flowwrap");
    const top = this.renderRoot?.querySelector?.(".flow");
    if (!flow || !top) return;
    if (this._roTarget !== flow && typeof ResizeObserver !== "undefined") {
      if (this._ro) this._ro.disconnect();
      this._ro = new ResizeObserver(() => this._measure());
      this._ro.observe(flow);
      this._roTarget = flow;
    }
    const fr = flow.getBoundingClientRect();
    if (!fr.width) return;
    const m = { W: Math.round(fr.width), H: Math.round(fr.height), FH: Math.round(top.getBoundingClientRect().height) };
    flow.querySelectorAll("[data-anc]").forEach((el) => {
      const r = el.getBoundingClientRect();
      const box = {
        left: r.left - fr.left, right: r.right - fr.left, top: r.top - fr.top, bottom: r.bottom - fr.top,
        width: r.width, height: r.height,
      };
      box.cx = box.left + r.width / 2;
      box.cy = box.top + r.height / 2;
      for (const k in box) box[k] = Math.round(box[k] * 2) / 2;
      m[el.dataset.anc] = box;
    });
    const sig = JSON.stringify(m);
    if (force || sig !== this._geoSig) {
      this._geoSig = sig;
      this._geo = m;
      this.requestUpdate();
    }
  }

  connectedCallback() {
    super.connectedCallback();
    if (!this._haDesign) HA_DESIGN.attach(this, () => this._config?.design, { box: "ha-card", ico: ".ic", btn: ".dnav,.dlabel,.rng:not(.on):not(.active)", changed: () => this.requestUpdate() });
    this._startCarScroll();
    this._startChartScroll();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    if (this._carTimer) { clearInterval(this._carTimer); this._carTimer = null; }
    if (this._flowTimer) { clearInterval(this._flowTimer); this._flowTimer = null; }
    if (this._chartTimer) { clearInterval(this._chartTimer); this._chartTimer = null; }
    if (this._mro) { this._mro.disconnect(); this._mro = null; }
    if (this._ro) { this._ro.disconnect(); this._ro = null; this._roTarget = null; }
    if (this._eUnsub) { try { this._eUnsub(); } catch (e) { /* ignore */ } this._eUnsub = null; }
    clearTimeout(this._holdTimer);
  }

  _startCarScroll() {
    if (this._carTimer) clearInterval(this._carTimer);
    const secs = Math.max(2, this._config?.car_scroll_interval || 5);
    this._carTimer = setInterval(() => {
      this._carScrollIdx = (this._carScrollIdx || 0) + 1;
      this.requestUpdate();
    }, secs * 1000);
  }

  // Home Assistant hands every card a new `hass` object on ANY state change in the system.
  // Only re-render when one of the entities this card actually uses has changed.
  shouldUpdate(changed) {
    if (!changed.has("hass") || changed.size > 1) return true;
    const old = changed.get("hass");
    if (!old || !this._config || !this.hass) return true;
    if (old.language !== this.hass.language || old.themes !== this.hass.themes || old.locale !== this.hass.locale) return true;
    const ids = this._watchIds();
    for (const id of ids) if (old.states[id] !== this.hass.states[id]) return true;
    return false;
  }

  _watchIds() {
    if (this._watch && this._watch.cfg === this._config) return this._watch.ids;
    const ids = new Set();
    const walk = (v) => {
      if (typeof v === "string") { if (/^[a-z_]+\.[a-z0-9_]+$/i.test(v)) ids.add(v); }
      else if (Array.isArray(v)) v.forEach(walk);
      else if (v && typeof v === "object") Object.values(v).forEach(walk);
    };
    walk(this._config);
    this._watch = { cfg: this._config, ids: [...ids] };
    return this._watch.ids;
  }

  updated() {
    if (this._isModern()) this._mUpdated();
    // measure icon positions at most once per animation frame (layout reads are expensive)
    if (!this._measureQueued && !this._isModern()) {
      this._measureQueued = true;
      requestAnimationFrame(() => { this._measureQueued = false; this._measure(); });
    }
    // Restart the fade+slide animation whenever the shown car changes.
    const el = this.renderRoot?.querySelector?.(".caranim");
    if (el && el.dataset.k !== this._lastCarK) {
      this._lastCarK = el.dataset.k;
      el.classList.remove("run");
      // force reflow to restart the CSS animation
      void el.offsetWidth;
      el.classList.add("run");
    }

    // Same trick for the chart tab body, so switching tabs (manual or auto-scroll) fades in.
    const cb = this.renderRoot?.querySelector?.(".chartbody");
    if (cb && cb.dataset.k !== this._lastChartK) {
      this._lastChartK = cb.dataset.k;
      cb.classList.remove("run");
      void cb.offsetWidth;
      cb.classList.add("run");
    }

    // Retune each flow line's animation speed via the Web Animations API instead of
    // rewriting animation-duration: changing that on a running CSS animation restarts
    // it from 0%, which looked like the line "starting over" every time the wire's
    // power (not just its direction) changed. Adjusting playbackRate on the already-
    // running animation keeps its current position and just speeds it up/slows it down.
    const BASE_ANIM_S = 1; // matches the fixed animation-duration in styles
    this.renderRoot?.querySelectorAll?.(".live[data-speed]").forEach((el) => {
      if (typeof el.getAnimations !== "function") return;
      const mark = `${el.dataset.speed}|${el.classList.value}`; // only look at lines whose speed changed
      if (el._efpSpeed === mark) return;
      el._efpSpeed = mark;
      const dur = parseFloat(el.dataset.speed);
      if (!dur || isNaN(dur)) return;
      const rate = BASE_ANIM_S / dur;
      for (const anim of el.getAnimations()) {
        if (Math.abs(anim.playbackRate - rate) > 0.01) anim.playbackRate = rate;
      }
    });
    // a light pulse that runs around a corner consists of several strips: keep them in step
    this.renderRoot?.querySelectorAll?.(".pg").forEach((g) => {
      const n = g.childElementCount;
      if (g._efpN === n) return;
      g._efpN = n;
      const an = [...g.children].map((w) => w.firstElementChild?.getAnimations?.()[0]).filter(Boolean);
      an.slice(1).forEach((x) => { if (an[0].currentTime != null) x.currentTime = an[0].currentTime; });
    });
  }

  _chartTabs() {
    const c = this._config;
    return [
      { id: "price", label: this._t("tab_price"), show: !!c.price_entity || !!c.price_use_tibber_service },
      { id: "solar", label: this._t("tab_solar"), show: !!c.solar_power },
      { id: "grid", label: this._t("tab_grid"), show: this._src("grid").entities.length > 0 },
      { id: "accu", label: this._t("tab_battery"), show: !!c.battery_soc },
      {
        id: "usage",
        label: this._t("tab_usage"),
        show: !!(c.solar_power || this._src("grid").entities.length || this._src("battery").entities.length),
      },
      { id: "devices", label: this._t("tab_devices"), show: this._devices().some((d) => d.power || d.energy) },
    ].filter((t) => t.show);
  }

  _renderPrice() {
    const c = this._config;
    const mode = this._chartMode || "price";
    const tabs = this._chartTabs();
    const activeMode = tabs.some((t) => t.id === mode) ? mode : (tabs[0]?.id || "price");

    const tabBar = tabs.length > 1 ? html`
      <div class="tabs">
        ${tabs.map((t) => html`
          <button class="tab ${t.id === activeMode ? "on" : ""}" @click=${() => this._setChartMode(t.id, true)}>${t.label}</button>`)}
      </div>` : nothing;

    // Time-span chips: price chart -> hours ahead; all other charts -> history span.
    let ranges;
    if (activeMode === "price") {
      const cur = this._priceHours ?? Math.max(8, Math.min(48, c.price_hours || 24));
      ranges = html`<div class="ranges">${PRICE_RANGES.map((h) => html`
        <button class="rng ${h === cur ? "on" : ""}" @click=${() => { this._priceHours = h; this._selectedSlot = null; this._tapLock = false; this._pauseAutoScroll(); this.requestUpdate(); }}>${h}h</button>`)}</div>`;
    } else if (this._period()) {
      ranges = html`<div class="ranges"><span class="rng on period"><ha-icon icon="mdi:calendar"></ha-icon>${this._period().label}</span></div>`;
    } else {
      const cur = this._histRange ?? c.history_range ?? "today";
      ranges = html`<div class="ranges">${HISTORY_RANGES.map((r) => html`
        <button class="rng ${r.id === cur ? "on" : ""}" @click=${() => { this._histRange = r.id; this._cursor = null; this._pauseAutoScroll(); this.requestUpdate(); }}>${this._t("range_" + r.id)}</button>`)}</div>`;
    }

    let body;
    if (activeMode === "price") body = this._priceChart(c);
    else body = this._historyChart(c, activeMode);

    return html`<div class="price">${tabBar}${ranges}<div class="chartbody" data-k=${activeMode}>${body}</div></div>`;
  }

  _setChartMode(m, manual = false) {
    if (this._chartMode !== m) { this._cursor = null; }
    this._chartMode = m;
    if (manual) this._pauseAutoScroll();
    this.requestUpdate();
  }

  // A manual interaction restarts the auto-scroll timer so the user's choice sticks.
  _pauseAutoScroll() {
    if (this._config?.chart_auto_scroll) this._startChartScroll();
  }

  _startChartScroll() {
    if (this._chartTimer) { clearInterval(this._chartTimer); this._chartTimer = null; }
    if (!this._config?.chart_auto_scroll) return;
    const secs = Math.max(3, this._config.chart_scroll_interval || 8);
    this._chartTimer = setInterval(() => {
      if (this._cursor != null || this._tapLock) return; // user is inspecting a point in time
      const tabs = this._chartTabs();
      if (tabs.length < 2) return;
      const mode = this._chartMode || "price";
      const idx = tabs.findIndex((t) => t.id === mode);
      const next = tabs[(idx + 1) % tabs.length];
      this._setChartMode(next.id, false);
    }, secs * 1000);
  }

  // Solar forecast exactly like the HA energy dashboard: the forecast integrations
  // (Forecast.Solar, Solcast, …) configured there, summed, via energy/solar_forecast.
  async _ensureForecast() {
    if (this._config.solar_forecast === false || !this.hass?.callWS) return;
    const f = this._fc;
    const sel = JSON.stringify(this._config.solar_forecast_entries || []);
    if (f && f.sel === sel && (f.busy || Date.now() - f.fetched < 900000)) return;
    this._fc = { ...(f && f.sel === sel ? f : { points: [] }), busy: true, fetched: Date.now(), sel };
    let ids = null;
    try {
      const prefs = await this.hass.callWS({ type: "energy/get_prefs" });
      ids = (prefs?.energy_sources || []).filter((x) => x.type === "solar").flatMap((x) => x.config_entry_solar_forecast || []);
    } catch (e) { /* no energy prefs -> use every forecast */ }
    let data;
    try {
      data = (await this.hass.callWS({ type: "energy/solar_forecast" })) || {};
    } catch (e) {
      this._fc = { busy: false, fetched: Date.now(), points: [], error: true };
      this.requestUpdate();
      return;
    }
    // optional per-card selection (e.g. two buildings in one Home Assistant)
    const chosen = Array.isArray(this._config.solar_forecast_entries) ? this._config.solar_forecast_entries.filter(Boolean) : [];
    const use = chosen.length ? chosen : (ids && ids.length ? ids : Object.keys(data));
    // Like the energy dashboard: collect everything into whole-hour buckets. Some forecasts
    // (e.g. Forecast.Solar) also contain odd timestamps such as sunrise/sunset (07:43),
    // which must not be mistaken for a shorter time step.
    const HOUR = 3600000;
    const sum = new Map();
    for (const id of use) {
      for (const [k, wh] of Object.entries(data[id]?.wh_hours || {})) {
        const t = Date.parse(k);
        if (isNaN(t)) continue;
        const h = Math.floor(t / HOUR) * HOUR;
        sum.set(h, (sum.get(h) || 0) + (+wh || 0));
      }
    }
    const ts = [...sum.keys()].sort((a, b) => a - b);
    // Wh per hour == average power in W for that hour, drawn at the middle of the hour
    const points = ts.map((t) => ({ t, wh: sum.get(t), v: sum.get(t) }));
    this._fc = { busy: false, fetched: Date.now(), points, step: HOUR, sel };
    this.requestUpdate();
  }

  _forecastPoints() {
    if (this._config.solar_forecast === false) return null;
    this._ensureForecast();
    const pts = this._fc?.points;
    return pts && pts.length ? pts : null;
  }

  // forecast kWh for today (whole day) or null when no forecast is configured
  _forecastToday() {
    const pts = this._forecastPoints();
    if (!pts) return null;
    const a = startOfToday(), b = a + 86400000;
    return pts.filter((p) => p.t >= a && p.t < b).reduce((x, p) => x + p.wh, 0) / 1000;
  }

  // ---------------------------------------------------------------------------
  // Electricity costs: grid import (5-minute means from the recorder statistics, raw
  // history as fallback) × the price valid at that time. Yesterday's prices come from
  // the history of the price entity (provider attributes usually start today).
  // ---------------------------------------------------------------------------
  async _ensureCostData() {
    const c = this._config;
    if (!this.hass?.callWS || c.price_show_costs === false) return;
    const gs = this._src("grid");
    if (!gs.entities.length) return;
    const y0 = startOfToday() - 86400000;
    const key = gs.entities.join(",") + "|" + (c.price_entity || "") + "|" + y0;
    const now = Date.now();
    const old = this._cost;
    if (old && old.key === key && (old.busy || now - old.fetched < 300000)) return;
    this._cost = { ...(old && old.key === key ? old : {}), key, busy: true, fetched: now };
    const startIso = new Date(y0).toISOString();
    const endIso = new Date(now).toISOString();
    const grid = {};
    try {
      const r = await this.hass.callWS({
        type: "recorder/statistics_during_period", start_time: startIso, end_time: endIso,
        statistic_ids: gs.entities, period: "5minute", types: ["mean"],
      });
      for (const id of gs.entities) {
        const f = unitFactor(this.hass.states[id]?.attributes?.unit_of_measurement);
        const arr = r?.[id];
        if (Array.isArray(arr) && arr.length) {
          grid[id] = arr.map((x) => ({ t: typeof x.start === "number" ? x.start : Date.parse(x.start), v: (x.mean || 0) * f, dur: 300000 }));
        }
      }
    } catch (e) { /* fall back to history */ }
    const missing = gs.entities.filter((id) => !grid[id]);
    if (missing.length) {
      try {
        const res = await this.hass.callApi("GET", `history/period/${startIso}?filter_entity_id=${missing.join(",")}&end_time=${encodeURIComponent(endIso)}&minimal_response&no_attributes`);
        for (const arr of Array.isArray(res) ? res : []) {
          if (!Array.isArray(arr) || !arr.length) continue;
          const id = arr[0].entity_id;
          const f = unitFactor(this.hass.states[id]?.attributes?.unit_of_measurement);
          const pts = arr.map((x) => ({ t: Math.max(y0, Date.parse(x.last_changed || x.last_updated)), v: (parseFloat(x.state) || 0) * f }));
          grid[id] = pts.map((p, i) => ({ ...p, dur: (i + 1 < pts.length ? pts[i + 1].t : now) - p.t }));
        }
      } catch (e) { /* no data */ }
    }
    const priceHist = await this._priceHistory(y0, now, now - y0);
    this._cost = { key, busy: false, fetched: Date.now(), grid, priceHist };
    this.requestUpdate();
  }

  // { kwh, eur } of grid import for the local day starting at dayStart (null if no data)
  _costFor(dayStart, pricePoints) {
    const d = this._cost;
    if (!d || !d.grid) return null;
    // the result only changes with new data or, for today, with time
    const memo = (d.memo = d.memo || {}), mk = `${dayStart}|${pricePoints?.length || 0}|${Math.floor(Date.now() / 60000)}`;
    if (!(mk in memo)) memo[mk] = this._costFor2(dayStart, pricePoints);
    return memo[mk];
  }

  _costFor2(dayStart, pricePoints) {
    const d = this._cost;
    const gs = this._src("grid");
    // import power samples (W) with their duration
    let samples = [];
    if (gs.dual) samples = (d.grid[gs.pos] || []).map((p) => ({ ...p, v: Math.max(0, Math.abs(p.v)) }));
    else samples = (d.grid[gs.signed] || []).map((p) => ({ ...p, v: Math.max(0, p.v * gs.sign) }));
    if (!samples.length) return null;
    // price lookup: provider list wins where it has data, history of the entity fills the rest
    return costCalc(samples, [...(d.priceHist || []), ...(pricePoints || [])], dayStart, Math.min(addDays(dayStart, 1), Date.now()));
  }

  _rangeSpec() {
    const id = this._histRange ?? this._config.history_range ?? "today";
    const r = HISTORY_RANGES.find((x) => x.id === id) || HISTORY_RANGES.find((x) => x.id === "today");
    const end = Date.now();
    const start = r.hours == null ? startOfToday() : end - r.hours * 3600000;
    return { id: r.id, start, end, now: end, hours: (end - start) / 3600000 };
  }

  // Load (and cache) history for a set of entities over the chosen span. Spans longer
  // than 24 h use the recorder's 5-minute/hourly statistics (much lighter), falling back
  // to raw history for entities without statistics.
  _seriesData(entities, spec) {
    entities = [...new Set(entities.filter(Boolean))];
    if (!entities.length || !this.hass) return { byEntity: {}, loaded: true };
    this._hcache = this._hcache || {};
    const key = entities.join(",") + "|" + spec.id;
    const final = spec.past;
    const cached = this._hcache[key];
    const maxAge = spec.hours > 24 ? 600000 : 60000;
    if (!cached || (!cached.busy && !(final && cached.loaded) && Date.now() - cached.fetched > maxAge)) {
      this._hcache[key] = { ...(cached || { byEntity: {} }), busy: true, fetched: Date.now() };
      this._fetchSeries(entities, spec).then((res) => {
        this._hcache[key] = { ...res, busy: false, fetched: Date.now(), loaded: true };
        this.requestUpdate();
      });
    }
    return this._hcache[key];
  }

  async _fetchSeries(entities, spec) {
    const byEntity = {};
    const factor = (id) => unitFactor(this.hass.states[id]?.attributes?.unit_of_measurement);
    let missing = entities;
    let error = false;
    if (spec.hours > 24 && this.hass.callWS) {
      try {
        const r = await this.hass.callWS({
          type: "recorder/statistics_during_period",
          start_time: new Date(spec.start).toISOString(),
          end_time: new Date(spec.end).toISOString(),
          statistic_ids: entities,
          period: spec.hours > 48 ? "hour" : "5minute",
          types: ["mean"],
        });
        for (const id of entities) {
          const arr = r?.[id];
          if (!Array.isArray(arr) || !arr.length) continue;
          const f = factor(id);
          byEntity[id] = arr
            .map((s) => ({ t: typeof s.start === "number" ? s.start : Date.parse(s.start), v: s.mean * f }))
            .filter((p) => !isNaN(p.v) && !isNaN(p.t));
        }
      } catch (e) { /* fall back to history */ }
      missing = entities.filter((id) => !byEntity[id]);
    }
    if (missing.length) {
      try {
        const url = `history/period/${new Date(spec.start).toISOString()}?filter_entity_id=${missing.join(",")}` +
          `&end_time=${encodeURIComponent(new Date(spec.end).toISOString())}&minimal_response&no_attributes`;
        const res = await this.hass.callApi("GET", url);
        for (const arr of Array.isArray(res) ? res : []) {
          if (!Array.isArray(arr) || !arr.length) continue;
          const id = arr[0].entity_id;
          const f = factor(id);
          const pts = arr.map((s) => ({
            t: Math.max(spec.start, Date.parse(s.last_changed || s.last_updated)),
            v: parseFloat(s.state) * f,
          })).filter((p) => !isNaN(p.v) && !isNaN(p.t));
          byEntity[id] = downsample(pts, spec.start, spec.end, 600);
        }
      } catch (e) {
        error = true;
      }
    }
    return { byEntity, error };
  }

  _historyChart(c, mode) {
    let spec = this._rangeSpec();
    const P = this._period();
    if (P) {
      const end = Math.min(P.end, Date.now());
      spec = { id: `p${P.start}-${P.end}`, start: P.start, end: P.live ? end : P.end, now: end, hours: (end - P.start) / 3600000, past: !P.live, label: P.label };
    }
    const T = (k) => this._t(k);
    const live = (e) => pw(this.hass, e);
    let series = [];
    let opts = {};
    let entities = [];

    if (mode === "solar") {
      entities = [c.solar_power];
      series = [{ name: T("solar"), color: c.color_solar, entity: c.solar_power, area: true, live: live(c.solar_power) }];
      opts = { title: T("tab_solar") };
      const fc = this._forecastPoints();
      if (fc) {
        // "today": like the energy dashboard, the axis runs to midnight so the rest of the day's forecast is visible
        if (spec.id === "today") spec = { ...spec, end: spec.start + 86400000 };
        const half = (this._fc.step || 3600000) / 2;
        const total = this._forecastToday();
        series.push({
          name: T("forecast"), color: c.color_solar, forecast: true,
          points: fc.map((p) => ({ t: p.t + half, v: p.v })).filter((p) => p.t >= spec.start - half * 2 && p.t <= spec.end + half * 2),
          legendNow: total != null && spec.id === "today" ? `${T("forecast_today")} ${fmtKWh(total)} kWh` : null,
        });
      }
    } else if (mode === "grid") {
      entities = this._src("grid").entities;
      series = [{
        name: T("grid"), color: c.color_grid, src: "grid", live: this._srcValue("grid"), split: true,
        label: (v) => (v < 0 ? T("grid_export") : T("grid_import")),
      }];
      opts = { title: T("grid_title"), signed: true, splitColors: { pos: c.color_grid, neg: c.color_grid_export || "#22c55e" } };
    } else if (mode === "accu") {
      entities = [c.battery_soc];
      series = [{ name: T("battery"), color: c.color_battery, entity: c.battery_soc, area: true, live: num(this.hass, c.battery_soc) }];
      opts = { title: T("battery_soc_title"), fixedMax: 100, unit: "%" };
    } else if (mode === "usage" && (this._useView || c.usage_view || "line") === "bars") {
      return this._usageBars(c, spec);
    } else if (mode === "usage") {
      entities = [c.solar_power, ...this._src("battery").entities, ...this._src("grid").entities];
      opts = { title: T("usage_title"), signed: true, merged: true };
    } else if (mode === "devices" && (this._devView || c.devices_view || "line") !== "line") {
      return this._devicesAltChart(c, spec, this._devView || c.devices_view);
    } else if (mode === "devices") {
      const cols = this._devColors();
      const devs = this._devices().map((d, i) => ({ ...d, idx: i })).filter((d) => d.power);
      entities = devs.map((d) => d.power);
      series = devs.map((d) => ({
        name: d.name || this._t("dev_" + d.type), color: cols[d.idx],
        entity: d.power, live: live(d.power),
      }));
      opts = { title: T("devices_title") };
    }

    const data = this._seriesData(entities, spec);
    const byEntity = data.byEntity || {};

    if (mode === "usage") {
      // solar, battery (discharge +, charge −), grid (+ import, − export) and the computed home use
      const sol = byEntity[c.solar_power] || [];
      const grd = this._srcSeries("grid", byEntity);
      const battPts = this._srcSeries("battery", byEntity);
      const homePts = mergeSeries([sol, grd, battPts], ([s, g, b]) => s + g + b);
      const vv = this._liveV();
      series = [
        c.solar_power ? { name: T("solar"), color: c.color_solar, points: sol, live: vv.solar } : null,
        battPts.length ? { name: T("battery"), color: c.color_battery, points: battPts, live: this._srcValue("battery") } : null,
        grd.length ? { name: T("grid"), color: c.color_grid, points: grd, live: vv.grid } : null,
        homePts.length ? { name: T("home"), color: c.color_home, points: homePts, live: this._homePower(vv), area: true } : null,
      ].filter(Boolean);
    } else {
      series = series.map((s) => (s.forecast ? s : { ...s, points: s.src ? this._srcSeries(s.src, byEntity) : (byEntity[s.entity] || []) }));
    }

    return this._lineChart({ ...opts, series, spec, loading: !data.loaded, error: data.error, toggleKey: mode, headExtra: mode === "devices" ? this._devViewSwitch() : mode === "usage" ? this._useViewSwitch() : nothing });
  }

  // Generic time-series chart (line/area) with a draggable time cursor underneath.
  _lineChart({ title, series, spec, signed = false, fixedMax = null, unit = "W", splitColors = null, loading = false, error = false, toggleKey = null, headExtra = nothing }) {
    const startMs = spec.start;
    const endMs = spec.end;
    const span = Math.max(1, endMs - startMs);
    const lang = resolveLang(this._config.language, this.hass);

    const nowMs = Math.min(endMs, spec.now ?? endMs);
    const nowFrac = (nowMs - startMs) / span;
    // extend every measured series to "now" with its live (or last) value
    const S = series.map((s) => {
      if (s.forecast) return { ...s, pts: (s.points || []).slice() };
      const pts = (s.points || []).filter((p) => p.t <= nowMs);
      if (pts.length) {
        const lastV = !spec.past && s.live != null && !isNaN(s.live) ? s.live : pts[pts.length - 1].v;
        pts.push({ t: nowMs, v: lastV });
      }
      return { ...s, pts };
    });
    // Series switched off by tapping their legend entry (per chart, kept while the card lives).
    const canToggle = !!toggleKey && S.length > 1;
    const hidden = canToggle ? (this._hidden?.[toggleKey] || new Set()) : new Set();
    const toggle = (name) => {
      this._hidden = this._hidden || {};
      const set = new Set(this._hidden[toggleKey] || []);
      if (set.has(name)) set.delete(name); else set.add(name);
      this._hidden[toggleKey] = set;
      this.requestUpdate();
    };
    const SV = S.filter((s) => !hidden.has(s.name));
    const hasData = SV.some((s) => s.pts.length);

    const vals = SV.flatMap((s) => s.pts.map((p) => p.v));
    let minV, maxV;
    if (fixedMax != null) { minV = 0; maxV = fixedMax; }
    else {
      maxV = Math.max(0, ...vals);
      minV = signed ? Math.min(0, ...vals) : 0;
      if (maxV - minV < 10) maxV = minV + 10;
      const pad = (maxV - minV) * 0.08;
      maxV += pad;
      if (minV < 0) minV -= pad;
    }
    const xOf = (t) => Math.max(0, Math.min(1, (t - startMs) / span)) * 100;
    const yOf = (v) => ((maxV - v) / (maxV - minV)) * 100;
    const y0 = yOf(Math.max(minV, Math.min(maxV, 0)));
    // step lines (a value holds until the next change), which is how HA records power
    const stepPath = (pts) => {
      let d = "";
      pts.forEach((p, i) => {
        const x = xOf(p.t).toFixed(2), y = yOf(p.v).toFixed(2);
        if (i === 0) d = `M${x},${y}`;
        else d += ` H${x} V${y}`;
      });
      return d;
    };
    const areaPath = (pts) => {
      if (!pts.length) return "";
      return `${stepPath(pts)} L${xOf(pts[pts.length - 1].t).toFixed(2)},${y0.toFixed(2)} L${xOf(pts[0].t).toFixed(2)},${y0.toFixed(2)} Z`;
    };

    const fmtVal = (v) => {
      if (v == null || isNaN(v)) return "–";
      if (unit === "%") return Math.round(v) + "%";
      return fmtPower(v);
    };
    const yTicks = [0, 0.25, 0.5, 0.75, 1].map((f) => {
      const v = maxV - f * (maxV - minV);
      if (unit === "%") return Math.round(v) + "";
      const a = Math.abs(maxV) > Math.abs(minV) ? Math.abs(maxV) : Math.abs(minV);
      return a >= 1000 ? (v / 1000).toFixed(1).replace(".", ",") + "k" : String(Math.round(v));
    });

    const labels = timeLabels(startMs, endMs, lang, nowMs >= endMs);

    // cursor
    const cur = this._cursor;
    const tCur = cur == null ? null : startMs + cur * span;
    const valueAt = (pts, t, linear = false) => {
      if (!pts.length || t > pts[pts.length - 1].t + 1000) return null;
      if (linear) {
        if (t < pts[0].t) return null;
        for (let i = 1; i < pts.length; i++) {
          if (pts[i].t >= t) { const a = pts[i - 1], b = pts[i]; return a.v + ((b.v - a.v) * (t - a.t)) / Math.max(1, b.t - a.t); }
        }
        return pts[pts.length - 1].v;
      }
      let last = null;
      for (const p of pts) { if (p.t > t) break; last = p.v; }
      return last;
    };
    const timeTxt = tCur == null
      ? (spec.past ? spec.label : this._t("now"))
      : new Date(tCur).toLocaleString(lang, span > 86400000
        ? { weekday: "short", hour: "2-digit", minute: "2-digit" }
        : { hour: "2-digit", minute: "2-digit" });

    const clipPos = `efp-cp-${this._uid}`, clipNeg = `efp-cn-${this._uid}`;

    return html`
      <div class="chdr">
        <span class="t">${title}${headExtra}</span>
        <span class="now ${cur != null ? "sel" : ""}"><ha-icon icon="mdi:clock-outline"></ha-icon><b>${timeTxt}</b>${cur != null ? this._resetBtn(() => { this._cursor = null; this.requestUpdate(); }) : nothing}</span>
      </div>
      <div class="usage-legend">
        ${S.map((s) => {
          const v = tCur == null
            ? (s.forecast ? valueAt(s.pts, nowMs, true) : ((spec.past ? null : s.live) ?? (s.pts.length ? s.pts[s.pts.length - 1].v : null)))
            : valueAt(s.pts, tCur, !!s.forecast);
          const lbl = s.label && v != null ? s.label(v) : s.name;
          if (s.forecast && tCur == null && s.legendNow) {
            const off = hidden.has(s.name);
            return html`<span class="usage-legend-item fc ${canToggle ? "tog" : ""} ${off ? "off" : ""}"
              @click=${canToggle ? () => toggle(s.name) : null}><i class="dash" style="border-color:${s.color}"></i><b style="color:${s.color}">${s.legendNow}</b></span>`;
          }
          const col = s.split && splitColors && v != null ? (v < 0 ? splitColors.neg : splitColors.pos) : s.color;
          const off = hidden.has(s.name);
          return html`<span class="usage-legend-item ${canToggle ? "tog" : ""} ${off ? "off" : ""}"
            title=${canToggle ? this._t(off ? "legend_show" : "legend_hide") : ""}
            @click=${canToggle ? () => toggle(s.name) : null}>${s.forecast ? html`<i class="dash" style="border-color:${col}"></i>` : html`<i style="background:${col}"></i>`}${lbl} <b style="color:${col}">${fmtVal(s.split && v != null ? Math.abs(v) : v)}</b></span>`;
        })}
      </div>
      <div class="chart">
        <div class="yaxis">${yTicks.map((t) => html`<span>${t}</span>`)}</div>
        <div class="plot">
          ${hasData
            ? html`<svg class="hist" viewBox="0 0 100 100" preserveAspectRatio="none">
                <defs>
                  <clipPath id="${clipPos}"><rect x="0" y="0" width="100" height="${y0}"></rect></clipPath>
                  <clipPath id="${clipNeg}"><rect x="0" y="${y0}" width="100" height="${Math.max(0, 100 - y0)}"></rect></clipPath>
                </defs>
                ${minV < 0 ? svg`<line x1="0" y1="${y0}" x2="100" y2="${y0}" stroke="var(--divider-color, rgba(255,255,255,.2))" stroke-width="1" vector-effect="non-scaling-stroke"></line>` : nothing}
                ${SV.map((s) => {
                  if (!s.pts.length) return nothing;
                  const line = stepPath(s.pts);
                  if (s.split && splitColors) {
                    const area = areaPath(s.pts);
                    return svg`
                      <path d="${area}" fill="${splitColors.pos}33" clip-path="url(#${clipPos})"></path>
                      <path d="${area}" fill="${splitColors.neg}33" clip-path="url(#${clipNeg})"></path>
                      <path d="${line}" fill="none" stroke="${splitColors.pos}" stroke-width="1.5" vector-effect="non-scaling-stroke" clip-path="url(#${clipPos})"></path>
                      <path d="${line}" fill="none" stroke="${splitColors.neg}" stroke-width="1.5" vector-effect="non-scaling-stroke" clip-path="url(#${clipNeg})"></path>`;
                  }
                  if (s.forecast) {
                    const d = s.pts.map((p, i) => `${i ? "L" : "M"}${xOf(p.t).toFixed(2)},${yOf(p.v).toFixed(2)}`).join(" ");
                    return svg`<path d="${d}" fill="none" stroke="${s.color}" stroke-opacity=".75" stroke-width="1.5" stroke-dasharray="4 3" vector-effect="non-scaling-stroke"></path>`;
                  }
                  return svg`
                    ${s.area ? svg`<path d="${areaPath(s.pts)}" fill="${s.color}22"></path>` : nothing}
                    <path d="${line}" fill="none" stroke="${s.color}" stroke-width="1.5" vector-effect="non-scaling-stroke"></path>`;
                })}
              </svg>`
            : html`<div class="empty">${error ? this._t("history_none") : loading ? this._t("history_loading") : this._t("history_none")}</div>`}
          ${spec.past ? nothing : html`<div class="nowline ${nowFrac > 0.85 ? "right" : ""}" data-now="${this._t("now")}" style="left:${nowFrac * 100}%"></div>`}
          ${tCur != null ? html`
            <div class="cursor" style="left:${cur * 100}%"></div>
            ${SV.map((s) => {
              const v = valueAt(s.pts, tCur, !!s.forecast);
              if (v == null) return nothing;
              const col = s.split && splitColors ? (v < 0 ? splitColors.neg : splitColors.pos) : s.color;
              return html`<span class="cdot" style="left:${cur * 100}%;top:${yOf(v)}%;background:${col}"></span>`;
            })}` : nothing}
        </div>
        <div class="xaxis">
          ${labels.map((l) => html`<span class="tick" style="left:${l.frac * 100}%">${l.text}</span>`)}
        </div>
      </div>
      ${this._scrubber(cur == null ? nowFrac : cur, (f) => { this._cursor = Math.abs(f - nowFrac) < 0.003 ? null : f; this.requestUpdate(); })}
    `;
  }

  // ---------------------------------------------------------------------------
  // Devices: alternative views (stacked kWh bars, ranking, donut, energy flow)
  // ---------------------------------------------------------------------------
  _useViewSwitch() {
    const cur = this._useView || this._config.usage_view || "line";
    const views = [["line", "mdi:chart-line"], ["bars", "mdi:chart-bar-stacked"]];
    return html`<span class="vsw">${views.map(([id, icon]) => html`<button class="vbtn ${id === cur ? "on" : ""}" title=${this._t("view_" + id)}
      @click=${(e) => { e.stopPropagation(); this._useView = id; this._cursor = null; this._pauseAutoScroll(); this.requestUpdate(); }}><ha-icon icon=${icon}></ha-icon></button>`)}</span>`;
  }

  // Energy-dashboard style usage bars: per hour/day the consumption by source above zero
  // (PV used directly, battery discharge, grid import) and battery charge / grid export below.
  _usageBars(c, spec) {
    const out = this._usageBars2(c, spec);
    const d = this._devEnergy(spec);
    return d && d.stale ? html`<div class="stalewrap">${out}<div class="staleov"><ha-icon icon="mdi:loading" class="spin"></ha-icon></div></div>` : out;
  }

  _usageBars2(c, spec) {
    const T = (k) => this._t(k);
    const lang = resolveLang(c.language, this.hass);
    const data = this._devEnergy(spec);
    const head = (extra) => html`<div class="chdr"><span class="t">${T("usage_title")}${this._useViewSwitch()}</span>${extra}</div>`;
    if (!data || !data.loaded) return html`${head(nothing)}<div class="chart"><div class="plot"><div class="empty">${T("history_loading")}</div></div></div>`;
    const n = data.buckets.length || 1;
    const pvDirect = data.buckets.map((_, i) => Math.max(0, data.solar[i] - data.grid.neg[i] - data.batt.neg[i]));
    const series = [
      { id: "pv", name: T("pv_direct"), color: c.color_solar, sign: 1, vals: pvDirect },
      { id: "bout", name: T("batt_discharge"), color: c.color_battery, sign: 1, vals: data.batt.pos },
      { id: "gin", name: T("grid_import"), color: c.color_grid, sign: 1, vals: data.grid.pos },
      { id: "bin", name: T("batt_charge"), color: c.color_batt_charge || "#f472b6", sign: -1, vals: data.batt.neg },
      { id: "gout", name: T("grid_export"), color: (() => { const e = c.color_grid_export || "#22c55e"; return colorDist(e, c.color_battery || "#4caf50") < 35 ? "#8b5cf6" : e; })(), sign: -1, vals: data.grid.neg },
    ].filter((x) => x.vals.some((v) => v > 0.0005));
    const hidden = this._hidden?.usagebars || new Set();
    const toggle = (id) => {
      this._hidden = this._hidden || {};
      const set = new Set(this._hidden.usagebars || []);
      if (set.has(id)) set.delete(id); else set.add(id);
      this._hidden.usagebars = set;
      this.requestUpdate();
    };
    const vis = series.filter((x) => !hidden.has(x.id));
    const posSum = data.buckets.map((_, i) => vis.filter((x) => x.sign > 0).reduce((a, x) => a + (x.vals[i] || 0), 0));
    const negSum = data.buckets.map((_, i) => vis.filter((x) => x.sign < 0).reduce((a, x) => a + (x.vals[i] || 0), 0));
    let hi = Math.max(0.1, ...posSum), lo = Math.max(0, ...negSum);
    const pad = (hi + lo) * 0.06; hi += pad; if (lo > 0) lo += pad;
    const yOf = (v) => ((hi - v) / (hi + lo)) * 100;
    const y0 = yOf(0);
    const cur = this._cursor;
    const bi = cur == null ? null : Math.max(0, Math.min(n - 1, Math.floor(cur * n)));
    const fmtB = (t) => new Date(t).toLocaleString(lang, data.period === "hour" || data.period === "15min" ? { hour: "2-digit", minute: "2-digit" } : data.period === "day" ? { weekday: "short", day: "numeric", month: "numeric" } : { month: "short", year: "numeric" });
    const labels = [];
    const every = Math.max(1, Math.ceil(n / 6));
    for (let i = 0; i < n; i += every) labels.push({ frac: (i + 0.5) / n, text: data.period === "hour" ? new Date(data.buckets[i].t).getHours() + ":00" : data.period === "15min" ? (() => { const d = new Date(data.buckets[i].t); return d.getHours() + ":" + String(d.getMinutes()).padStart(2, "0"); })() : fmtB(data.buckets[i].t) });
    const ticks = [0, 0.25, 0.5, 0.75, 1].map((f) => hi - f * (hi + lo));
    const dec = hi + lo < 4 ? 1 : 0;
    const kwh = (x) => `${fmtKWh(x)} kWh`;
    const total = (x) => x.vals.reduce((a, v) => a + (v || 0), 0);
    return html`
      ${head(html`<span class="now ${bi != null ? "sel" : ""}"><ha-icon icon="mdi:clock-outline"></ha-icon><b>${bi != null ? fmtB(data.buckets[bi].t) : (spec.label || T("range_" + spec.id))}</b>${bi != null ? this._resetBtn(() => { this._cursor = null; this.requestUpdate(); }) : nothing}</span>`)}
      <div class="usage-legend">${series.map((x) => {
        const off = hidden.has(x.id);
        const v = bi != null ? (x.vals[bi] || 0) : total(x);
        return html`<span class="usage-legend-item tog ${off ? "off" : ""}" @click=${() => toggle(x.id)}><i style="background:${x.color}"></i>${x.name} <b style="color:${x.color}">${x.sign < 0 && v > 0 ? "−" : ""}${kwh(v)}</b></span>`;
      })}</div>
      <div class="chart">
        <div class="yaxis">${ticks.map((t) => html`<span>${(Math.abs(t) < 1e-9 ? 0 : t).toFixed(dec).replace(".", ",")}</span>`)}</div>
        <div class="plot">
          <svg class="hist" viewBox="0 0 100 100" preserveAspectRatio="none">
            <line x1="0" y1="${y0}" x2="100" y2="${y0}" stroke="var(--divider-color, rgba(255,255,255,.25))" stroke-width="1" vector-effect="non-scaling-stroke"></line>
            ${data.buckets.map((b, i) => {
              const w = 100 / n, x0 = i * w + w * 0.14, bw = w * 0.72;
              const on = bi == null || bi === i;
              let up = 0, down = 0;
              return svg`${vis.map((x) => {
                const v = x.vals[i] || 0;
                if (v <= 0) return nothing;
                let ya, yb;
                if (x.sign > 0) { ya = yOf(up + v); yb = yOf(up); up += v; } else { ya = yOf(-down); yb = yOf(-(down + v)); down += v; }
                return svg`<rect x="${x0}" y="${ya}" width="${bw}" height="${Math.max(0.2, yb - ya)}" fill="${x.color}" fill-opacity="${on ? 0.45 : 0.15}"
                  stroke="${x.color}" stroke-opacity="${on ? 1 : 0.4}" stroke-width="1" vector-effect="non-scaling-stroke"></rect>`;
              })}`;
            })}
          </svg>
          ${bi != null ? html`<div class="cursor" style="left:${((bi + 0.5) / n) * 100}%"></div>` : nothing}
        </div>
        <div class="xaxis">${labels.map((l) => html`<span class="tick" style="left:${l.frac * 100}%">${l.text}</span>`)}</div>
      </div>
      ${this._scrubber(cur == null ? 1 : cur, (f) => { this._cursor = f >= 0.999 ? null : f; this.requestUpdate(); })}`;
  }

  _devViewSwitch() {
    const cur = this._devView || this._config.devices_view || "line";
    const views = [["line", "mdi:chart-line"], ["bars", "mdi:chart-bar-stacked"], ["rank", "mdi:format-list-bulleted-square"], ["donut", "mdi:chart-donut"], ["sankey", "mdi:chart-sankey"]];
    return html`<span class="vsw">${views.map(([id, icon]) => html`<button class="vbtn ${id === cur ? "on" : ""}" title=${this._t("view_" + id)}
      @click=${(e) => { e.stopPropagation(); this._devView = id; this._cursor = null; this._pauseAutoScroll(); this.requestUpdate(); }}><ha-icon icon=${icon}></ha-icon></button>`)}</span>`;
  }

  // kWh per device and bucket (hour / day / month) plus the house consumption per bucket.
  _devEnergy(spec) {
    const c = this._config;
    const devs = this._devices().map((d, i) => ({ ...d, idx: i })).filter((d) => d.power || d.energy);
    const span = Math.max(1, spec.end - spec.start);
    // display buckets: 15 min up to 6 h, hours up to ~2 days, then days / months
    const period = span <= 6.1 * 3600000 ? "15min" : span <= 2.1 * 86400000 ? "hour" : span <= 92 * 86400000 ? "day" : "month";
    // data resolution: 5-minute statistics up to ~2 days (includes the running hour), then hourly / daily
    const fetchPeriod = span <= 2.1 * 86400000 ? "5minute" : span <= 35 * 86400000 ? "hour" : period === "month" ? "month" : "day";
    const gs = this._src("grid"), bs = this._src("battery");
    const base = [c.solar_power, ...gs.entities, ...bs.entities].filter(Boolean);
    const ids = [...new Set([...devs.map((d) => d.energy || d.power), ...base].filter(Boolean))];
    // rolling ranges (1h, 6h, 24h, 48h, 7d) move their start every render: key them by a
    // 10-minute slot so the same range is not fetched again and again
    const fixedStart = spec.past || spec.id === "today" || String(spec.id).startsWith("p");
    const key = `${spec.id}|${fixedStart ? spec.start : Math.floor(spec.start / 600000)}|${period}|${ids.join(",")}|${this._mParents(devs).join("")}`;
    this._dcache = this._dcache || {};
    const cached = this._dcache[key];
    const maxAge = spec.past ? Infinity : 300000;
    if (!cached || (!cached.busy && Date.now() - cached.fetched > maxAge)) {
      this._dcache[key] = { ...(cached || {}), busy: true, fetched: Date.now() };
      (async () => {
        // display buckets (computed first, so the request can start at the first bucket)
        const buckets = [];
        const d0 = new Date(spec.start);
        if (period === "15min") d0.setMinutes(Math.floor(d0.getMinutes() / 15) * 15, 0, 0);
        else if (period === "hour") d0.setMinutes(0, 0, 0); else d0.setHours(0, 0, 0, 0);
        if (period === "month") d0.setDate(1);
        for (let t = d0.getTime(); t < spec.end && buckets.length < 400;) {
          const n = new Date(t);
          if (period === "15min") n.setMinutes(n.getMinutes() + 15);
          else if (period === "hour") n.setHours(n.getHours() + 1); else if (period === "day") n.setDate(n.getDate() + 1); else n.setMonth(n.getMonth() + 1);
          buckets.push({ t, e: n.getTime() });
          t = n.getTime();
        }
        const fetchStart = buckets.length ? buckets[0].t : spec.start;
        const [r, priceHist] = await Promise.all([
          this.hass.callWS({
            type: "recorder/statistics_during_period", start_time: new Date(fetchStart).toISOString(), end_time: new Date(spec.end).toISOString(),
            statistic_ids: ids, period: fetchPeriod, types: ["change", "mean"], units: { energy: "kWh" },
          }).catch(() => ({})),
          this._priceHistory(spec.start, Math.min(spec.end, Date.now()), span),
        ]);
        const idxOf = (t) => { for (let i = buckets.length - 1; i >= 0; i--) if (t >= buckets[i].t) return i; return -1; };
        // per entity: Map(rowStart -> kWh) at data resolution
        const rowMap = (id, kind) => {
          const m = new Map();
          const f = unitFactor(this.hass.states[id]?.attributes?.unit_of_measurement);
          for (const x of r?.[id] || []) {
            const t = typeof x.start === "number" ? x.start : Date.parse(x.start);
            if (isNaN(t)) continue;
            const te = typeof x.end === "number" ? x.end : Date.parse(x.end);
            const dur = (isNaN(te) ? t + ({ "5minute": 300000, hour: 3600000, day: 86400000 }[fetchPeriod] || 3600000) : te) - t;
            const v = kind === "energy" ? (x.change ?? null) : x.mean != null ? (x.mean * f * dur) / 3600000 / 1000 : null;
            if (v != null) m.set(t, (m.get(t) || 0) + v);
          }
          return m;
        };
        const toBuckets = (m, fn = (v) => v) => {
          const out = buckets.map(() => null);
          for (const [t, v] of m) { const i = idxOf(t); if (i >= 0) out[i] = (out[i] || 0) + fn(v); }
          return out;
        };
        const devMaps = devs.map((d) => {
          const m = d.energy ? rowMap(d.energy, "energy") : rowMap(d.power, "power");
          for (const [t, v] of m) m.set(t, Math.max(0, v));
          return m;
        });
        // a meter that contains another device (energy dashboard: "included in") keeps only its own part
        this._mParents(devs).forEach((p, k) => { if (p >= 0) for (const [t, v] of devMaps[k]) if (devMaps[p].has(t)) devMaps[p].set(t, Math.max(0, devMaps[p].get(t) - v)); });
        const per = devs.map((d, k) => ({ d, vals: toBuckets(devMaps[k]) }));
        const srcMaps = (s2) => {
          if (!s2.entities.length) return { pos: new Map(), neg: new Map() };
          const pos = new Map(), neg = new Map();
          if (!s2.dual) {
            for (const [t, v0] of rowMap(s2.signed, "power")) { const v = v0 * s2.sign; pos.set(t, Math.max(0, v)); neg.set(t, Math.max(0, -v)); }
          } else {
            for (const [t, v] of rowMap(s2.pos, "power")) pos.set(t, Math.abs(v));
            for (const [t, v] of rowMap(s2.neg, "power")) neg.set(t, Math.abs(v));
          }
          return { pos, neg };
        };
        const solarM = c.solar_power ? rowMap(c.solar_power, "power") : new Map();
        const gM = srcMaps(gs), bM = srcMaps(bs);
        const times = [...new Set([...solarM.keys(), ...gM.pos.keys(), ...gM.neg.keys(), ...bM.pos.keys(), ...bM.neg.keys()])].sort((a, b) => a - b);
        const homeM = new Map();
        for (const t of times) {
          homeM.set(t, Math.max(0, Math.max(0, solarM.get(t) || 0) + (gM.pos.get(t) || 0) - (gM.neg.get(t) || 0) + (bM.pos.get(t) || 0) - (bM.neg.get(t) || 0)));
        }
        const solar = toBuckets(solarM, (v) => Math.max(0, v)).map((x) => x || 0);
        const grid = { pos: toBuckets(gM.pos).map((x) => x || 0), neg: toBuckets(gM.neg).map((x) => x || 0) };
        const batt = { pos: toBuckets(bM.pos).map((x) => x || 0), neg: toBuckets(bM.neg).map((x) => x || 0) };
        const home = toBuckets(homeM).map((x) => x || 0);
        // costs: grid import of each row x price at that time, shared out to the devices by
        // their share of the home consumption in that row (sum of devices + untracked = total)
        let costs = null, bcost = null;
        const prices = [...priceHist, ...((this._priceData && this._priceData().points) || [])]
          .filter((x) => x && !isNaN(x.t) && x.v != null && !isNaN(x.v)).sort((a, b) => a.t - b.t);
        if (prices.length && gM.pos.size) {
          const priceAt = (t) => {
            let lo = 0, hi = prices.length - 1, best = null;
            while (lo <= hi) { const m = (lo + hi) >> 1; if (prices[m].t <= t) { best = prices[m]; lo = m + 1; } else hi = m - 1; }
            return best ? best.v : null;
          };
          const rowLen = fetchPeriod === "5minute" ? 300000 : fetchPeriod === "hour" ? 3600000 : 86400000;
          const avgPrice = (t) => {
            if (fetchPeriod !== "day" && fetchPeriod !== "month") return priceAt(t + rowLen / 2);
            let sum = 0, n = 0;
            for (let h = 0; h < 24; h++) { const p2 = priceAt(t + h * 3600000 + 1800000); if (p2 != null) { sum += p2; n++; } }
            return n ? sum / n : null;
          };
          const dev = devs.map(() => 0);
          let total = 0, tracked = 0;
          bcost = buckets.map(() => 0);
          for (const [t, gin] of gM.pos) {
            const pr = avgPrice(t);
            if (pr == null || !gin) continue;
            const cost = gin * pr;
            total += cost;
            const bi = idxOf(t);
            if (bi >= 0) bcost[bi] += cost;
            const h = homeM.get(t) || 0;
            const sumDev = devMaps.reduce((a, m) => a + (m.get(t) || 0), 0);
            const denom = Math.max(h, sumDev);
            if (denom <= 0) continue;
            devMaps.forEach((m, k) => { const share = (m.get(t) || 0) / denom; dev[k] += cost * share; tracked += cost * share; });
          }
          costs = { dev, total, untracked: Math.max(0, total - tracked) };
        }
        const res = { busy: false, fetched: Date.now(), loaded: true, period, buckets, per, home, solar, grid, batt, costs, bcost, prices: priceHist };
        this._dcache[key] = res;
        this._dlast = res;
        this.requestUpdate();
      })();
    }
    const cur = this._dcache[key];
    // while a new range is loading keep showing the previous result (dimmed)
    if (!cur.loaded && this._dlast) return { ...this._dlast, stale: true };
    return cur;
  }

  _devicesAltChart(c, spec, view) {
    const out = this._devicesAltChart2(c, spec, view);
    const d = this._devEnergy(spec);
    return d && d.stale ? html`<div class="stalewrap">${out}<div class="staleov"><ha-icon icon="mdi:loading" class="spin"></ha-icon></div></div>` : out;
  }

  _devicesAltChart2(c, spec, view) {
    const T = (k) => this._t(k);
    const lang = resolveLang(c.language, this.hass);
    const data = this._devEnergy(spec);
    const head = html`<div class="chdr"><span class="t">${T("devices_title")}${this._devViewSwitch()}</span>
      <span class="now"><ha-icon icon="mdi:calendar"></ha-icon><b>${spec.label || T("range_" + spec.id) || ""}</b></span></div>`;
    if (!data || !data.loaded) return html`${head}<div class="chart"><div class="plot"><div class="empty">${T("history_loading")}</div></div></div>`;
    const hidden = this._hidden?.devices || new Set();
    const toggle = (name) => {
      this._hidden = this._hidden || {};
      const set = new Set(this._hidden.devices || []);
      if (set.has(name)) set.delete(name); else set.add(name);
      this._hidden.devices = set;
      this.requestUpdate();
    };
    const GREY = "#6b7280";
    const items = data.per.map(({ d, vals }, k) => ({
      name: d.name || T("dev_" + d.type), color: this._devColors()[d.idx], icon: this._deviceIcon(d),
      vals, total: vals.reduce((a, v) => a + (v || 0), 0), cost: data.costs ? data.costs.dev[k] : null,
    }));
    const homeTotal = data.home.reduce((a, v) => a + v, 0);
    const trackedTotal = items.reduce((a, x) => a + x.total, 0);
    const untracked = { name: T("untracked"), color: GREY, icon: "mdi:help-circle-outline", vals: data.home.map((h, i) => Math.max(0, h - items.reduce((a, x) => a + (x.vals[i] || 0), 0))), total: Math.max(0, homeTotal - trackedTotal), cost: data.costs ? data.costs.untracked : null };
    const eur = (x) => (x == null ? "" : x.toFixed(2).replace(".", ",") + " €");
    const all = [...items, ...(c.solar_power || this._src("grid").entities.length ? [untracked] : [])];
    const vis = all.filter((x) => !hidden.has(x.name));
    const kwh = (x) => `${fmtKWh(x)} kWh`;
    const legend = (vals) => html`<div class="usage-legend">${all.map((x) => {
      const off = hidden.has(x.name);
      return html`<span class="usage-legend-item tog ${off ? "off" : ""}" @click=${() => toggle(x.name)}><i style="background:${x.color}"></i>${x.name} <b style="color:${x.color}">${vals ? kwh(vals(x)) : kwh(x.total)}</b></span>`;
    })}</div>`;

    if (view === "bars") {
      const n = data.buckets.length || 1;
      const sums = data.buckets.map((_, i) => vis.reduce((a, x) => a + (x.vals[i] || 0), 0));
      const maxV = Math.max(0.1, ...sums) * 1.08;
      const cur = this._cursor;
      const bi = cur == null ? null : Math.max(0, Math.min(n - 1, Math.floor(cur * n)));
      const fmtB = (t) => new Date(t).toLocaleString(lang, data.period === "hour" || data.period === "15min" ? { hour: "2-digit", minute: "2-digit" } : data.period === "day" ? { weekday: "short", day: "numeric", month: "numeric" } : { month: "short", year: "numeric" });
      const labels = [];
      const every = Math.max(1, Math.ceil(n / 6));
      for (let i = 0; i < n; i += every) labels.push({ frac: (i + 0.5) / n, text: data.period === "hour" ? new Date(data.buckets[i].t).getHours() + ":00" : data.period === "15min" ? (() => { const d = new Date(data.buckets[i].t); return d.getHours() + ":" + String(d.getMinutes()).padStart(2, "0"); })() : fmtB(data.buckets[i].t) });
      const yTicks = [1, 0.75, 0.5, 0.25, 0].map((f) => (maxV * f).toFixed(maxV < 2 ? 2 : 1).replace(".", ","));
      return html`
        <div class="chdr"><span class="t">${T("devices_title")}${this._devViewSwitch()}</span>
          <span class="now ${bi != null ? "sel" : ""}"><ha-icon icon="mdi:clock-outline"></ha-icon><b>${bi != null ? fmtB(data.buckets[bi].t) : (spec.label || T("range_" + spec.id))}</b>${bi != null ? this._resetBtn(() => { this._cursor = null; this.requestUpdate(); }) : nothing}</span></div>
        ${legend(bi != null ? (x) => x.vals[bi] || 0 : null)}
        <div class="chart">
          <div class="yaxis">${yTicks.map((t) => html`<span>${t}</span>`)}</div>
          <div class="plot">
            <svg class="hist" viewBox="0 0 100 100" preserveAspectRatio="none">
              ${data.buckets.map((b, i) => {
                let y = 100;
                const w = 100 / n, x0 = i * w + w * 0.12, bw = w * 0.76;
                return svg`${vis.map((x) => {
                  const v = x.vals[i] || 0;
                  if (v <= 0) return nothing;
                  const h = (v / maxV) * 100;
                  y -= h;
                  const on = bi == null || bi === i;
                  return svg`<rect x="${x0}" y="${y}" width="${bw}" height="${h}" fill="${x.color}" fill-opacity="${on ? 0.45 : 0.15}"
                    stroke="${x.color}" stroke-opacity="${on ? 1 : 0.4}" stroke-width="1" vector-effect="non-scaling-stroke"></rect>`;
                })}`;
              })}
            </svg>
            ${bi != null ? html`<div class="cursor" style="left:${((bi + 0.5) / n) * 100}%"></div>` : nothing}
          </div>
          <div class="xaxis">${labels.map((l) => html`<span class="tick" style="left:${l.frac * 100}%">${l.text}</span>`)}</div>
        </div>
        ${this._scrubber(cur == null ? 1 : cur, (f) => { this._cursor = f >= 0.999 ? null : f; this.requestUpdate(); })}`;
    }

    const sorted = [...vis].sort((a, b) => b.total - a.total);
    const total = sorted.reduce((a, x) => a + x.total, 0);

    if (view === "rank") {
      const maxV = Math.max(0.001, ...sorted.map((x) => x.total));
      return html`${head}${legend(null)}
        <div class="rank">${sorted.map((x) => html`
          <div class="rrow" @click=${() => toggle(x.name)}>
            <span class="rname"><span class="rico" style="color:${x.color}">${renderIcon(x.icon)}</span>${x.name}</span>
            <span class="rbarw"><span class="rbar" style="width:${(x.total / maxV) * 100}%;--c:${x.color}"></span></span>
            <span class="rval">${kwh(x.total)}${x.cost != null ? html`<em class="rcost">${eur(x.cost)}</em>` : nothing}<small>${total ? Math.round((x.total / total) * 100) : 0} %</small></span>
          </div>`)}</div>`;
    }

    if (view === "donut") {
      const R = 38, r0 = 26;
      let a0 = -Math.PI / 2;
      const arc = (a1, a2) => {
        const p = (rad, a) => `${(50 + rad * Math.cos(a)).toFixed(2)},${(50 + rad * Math.sin(a)).toFixed(2)}`;
        const large = a2 - a1 > Math.PI ? 1 : 0;
        return `M${p(R, a1)} A${R},${R} 0 ${large} 1 ${p(R, a2)} L${p(r0, a2)} A${r0},${r0} 0 ${large} 0 ${p(r0, a1)} Z`;
      };
      return html`${head}
        <div class="donutwrap">
          <svg class="donut" viewBox="0 0 100 100">
            ${total > 0 ? sorted.map((x) => {
              const a = (x.total / total) * Math.PI * 2;
              if (a <= 0) return nothing;
              const a1 = a0, a2 = a0 + Math.min(a, Math.PI * 2 - 0.0001);
              a0 += a;
              return svg`<path d="${arc(a1 + 0.01, a2 - 0.01)}" fill="${x.color}" fill-opacity=".5" stroke="${x.color}" stroke-width=".6" @click=${() => toggle(x.name)}><title>${x.name}: ${kwh(x.total)}</title></path>`;
            }) : nothing}
            <text x="50" y="47" text-anchor="middle" class="dt1">${T("total")}</text>
            <text x="50" y="58" text-anchor="middle" class="dt2">${kwh(total)}</text>
          </svg>
          <div class="dlist">${all.map((x) => {
            const off = hidden.has(x.name);
            return html`<span class="usage-legend-item tog ${off ? "off" : ""}" @click=${() => toggle(x.name)}><i style="background:${x.color}"></i>${x.name} <b style="color:${x.color}">${kwh(x.total)}</b>${x.cost != null ? html`<em class="rcost">${eur(x.cost)}</em>` : nothing}</span>`;
          })}</div>
        </div>`;
    }

    // energy flow (sankey): sources -> house -> devices
    const sum = (a) => a.reduce((x, v) => x + v, 0);
    const gridIn = sum(data.grid.pos), battOut = sum(data.batt.pos);
    const pvDirect = Math.max(0, homeTotal - gridIn - battOut);
    const srcs = [
      { name: T("grid"), color: c.color_grid, v: Math.min(gridIn, homeTotal) },
      { name: T("solar"), color: c.color_solar, v: pvDirect },
      { name: T("battery"), color: c.color_battery, v: Math.min(battOut, homeTotal) },
    ].filter((x) => x.v > 0.005);
    const outs = sorted.filter((x) => x.total > 0.005);
    const H = 100 + Math.max(0, outs.length - 6) * 12, Wd = 300, gap = 3, nodeW = 6, TOP = 12;
    const scale = (list, tot) => {
      const avail = H - gap * Math.max(0, list.length - 1);
      return list.map((x) => Math.max(1.5, (x.v / (tot || 1)) * avail));
    };
    const srcTot = sum(srcs.map((x) => x.v)) || 1;
    const outV = outs.map((x) => ({ ...x, v: x.total }));
    const outTot = sum(outV.map((x) => x.v)) || 1;
    const sh = scale(srcs, srcTot), oh = scale(outV, outTot);
    const colX = [2, 128, 198];
    const houseH = H;
    const band = (x1, y1a, y1b, x2, y2a, y2b, color) => {
      const mx = (x1 + x2) / 2;
      return svg`<path d="M${x1},${y1a} C${mx},${y1a} ${mx},${y2a} ${x2},${y2a} L${x2},${y2b} C${mx},${y2b} ${mx},${y1b} ${x1},${y1b} Z" fill="${color}" fill-opacity=".28"></path>`;
    };
    let ys = TOP, yh = TOP, yo = TOP, yh2 = TOP;
    const srcNodes = srcs.map((x, i) => { const y = ys; ys += sh[i] + gap; const hIn = (x.v / srcTot) * houseH; const yHouse = yh; yh += hIn; return { ...x, y, h: sh[i], yHouse, hIn }; });
    const outNodes = outV.map((x, i) => { const y = yo; yo += oh[i] + gap; const hOut = (x.v / outTot) * houseH; const yHouse = yh2; yh2 += hOut; return { ...x, y, h: oh[i], yHouse, hOut }; });
    return html`${head}
      <div class="sankeywrap">
        <svg class="sankey" viewBox="0 0 ${Wd} ${H + TOP + 2}" preserveAspectRatio="xMidYMid meet">
          ${srcNodes.map((n) => band(colX[0] + nodeW, n.y, n.y + n.h, colX[1], n.yHouse, n.yHouse + n.hIn, n.color))}
          ${outNodes.map((n) => band(colX[1] + nodeW, n.yHouse, n.yHouse + n.hOut, colX[2], n.y, n.y + n.h, n.color))}
          ${srcNodes.map((n) => svg`<rect x="${colX[0]}" y="${n.y}" width="${nodeW}" height="${n.h}" fill="${n.color}" rx="1"></rect>
            <text x="${colX[0] + nodeW + 3}" y="${n.y + n.h / 2}" class="sk">${n.name} · ${fmtKWh(n.v)}</text>`)}
          <rect x="${colX[1]}" y="${TOP}" width="${nodeW}" height="${houseH}" fill="${c.color_home}" rx="1"></rect>
          <text x="${colX[1] + nodeW / 2}" y="5" text-anchor="middle" class="sk b">${T("home")} · ${fmtKWh(homeTotal)} kWh</text>
          ${outNodes.map((n) => svg`<rect x="${colX[2]}" y="${n.y}" width="${nodeW}" height="${n.h}" fill="${n.color}" rx="1"></rect>
            <text x="${colX[2] + nodeW + 3}" y="${n.y + n.h / 2}" class="sk">${n.name} · ${fmtKWh(n.v)}</text>`)}
        </svg>
      </div>`;
  }

  // Slider under a chart to pick an exact point in time.
  _scrubber(frac, onInput) {
    return html`
      <div class="scrub">
        <input type="range" min="0" max="1000" step="1" .value=${String(Math.round(frac * 1000))}
          @input=${(e) => onInput(parseInt(e.target.value, 10) / 1000)} />
      </div>`;
  }

  _resetBtn(onReset) {
    return html`<button class="scrub-now" title=${this._t("back_to_now")} @click=${onReset}>✕</button>`;
  }

  _priceChart(c) {
    if (c.price_use_tibber_service) this._ensureTibberPrices();
    const { points: allPoints, current } = this._priceData();
    const now = Date.now();
    const hours = this._priceHours ?? Math.max(8, Math.min(48, c.price_hours || 24));

    // Fixed axis: from start of current hour to +hours.
    const axisStart = new Date();
    if (c.price_start === "midnight") {
      axisStart.setHours(0, 0, 0, 0); // today 00:00
    } else {
      axisStart.setMinutes(0, 0, 0);  // start of current hour
      const lookback = Math.max(1, Math.min(12, c.price_lookback_hours ?? 2));
      axisStart.setTime(axisStart.getTime() - lookback * 3600000);
    }
    const startMs = axisStart.getTime();
    const endMs = startMs + hours * 3600000;

    // Slot length: the SMALLEST gap between any two consecutive points, not just the
    // first one. Some providers (e.g. Frank Energie) mix hourly slots for "today" with
    // 15-minute slots for "tomorrow" in the same array — picking only the first gap
    // would misjudge the whole 48h axis as hourly and silently drop 3 out of 4
    // quarter-hour values. Gaps under a minute are ignored as noise/duplicates.
    let stepMs = 3600000;
    if (allPoints.length > 1) {
      let minGap = Infinity;
      for (let i = 1; i < allPoints.length; i++) {
        const gap = allPoints[i].t - allPoints[i - 1].t;
        if (gap >= 60000 && gap < minGap) minGap = gap;
      }
      if (minGap !== Infinity) stepMs = minGap;
    }
    const slotCount = Math.max(1, Math.round((endMs - startMs) / stepMs));

    // Build fixed slots; fill with data where available. A coarser point (e.g. an
    // hourly price) forward-fills every finer bucket within its own span, not just its
    // exact starting instant, so it still covers all its quarter-hours correctly.
    const byTime = new Map();
    for (let i = 0; i < allPoints.length; i++) {
      const p = allPoints[i];
      const next = allPoints[i + 1];
      const spanEnd = next ? next.t : p.t + stepMs;
      for (let t = p.t; t < spanEnd; t += stepMs) {
        byTime.set(Math.floor(t / stepMs) * stepMs, p.v);
      }
    }
    const slots = [];
    for (let i = 0; i < slotCount; i++) {
      const t = startMs + i * stepMs;
      const key = Math.floor(t / stepMs) * stepMs;
      const v = byTime.has(key) ? byTime.get(key) : null;
      slots.push({ t, v, past: (t + stepMs) <= now, cur: t <= now && (t + stepMs) > now });
    }

    const withData = slots.filter((s) => s.v !== null);
    const showMinMax = !!c.price_show_minmax;
    const sc = priceScale(withData.map((s) => s.v), c.price_axis_auto !== false, showMinMax);
    // Daily highest / lowest price within the visible window (only for days with enough data).
    const minMax = [];
    if (showMinMax) {
      const byDay = new Map();
      slots.forEach((s, i) => {
        if (s.v === null) return;
        const k = new Date(s.t).toDateString();
        if (!byDay.has(k)) byDay.set(k, []);
        byDay.get(k).push(i);
      });
      for (const idxs of byDay.values()) {
        if (idxs.length < 4) continue;
        let lo = idxs[0], hi = idxs[0];
        for (const i of idxs) { if (slots[i].v < slots[lo].v) lo = i; if (slots[i].v > slots[hi].v) hi = i; }
        minMax.push({ i: hi, kind: "max" }, { i: lo, kind: "min" });
      }
    }

    const nowFrac = Math.max(0, Math.min(1, (now - startMs) / (endMs - startMs)));

    // Hour labels: choose interval by width (more hours -> sparser labels)
    const labelEvery = hours <= 12 ? 2 : hours <= 24 ? 3 : 6;
    const labels = [];
    for (let h = 0; h <= hours; h += labelEvery) {
      const d = new Date(startMs + h * 3600000);
      labels.push({ frac: h / hours, text: d.getHours() + ":00" });
    }

    const yTicks = sc.ticks.map((v) => v.toFixed(sc.dec).replace(".", ","));

    const sel = this._selectedSlot;
    const profile = this._activeProfile();
    const stops = this._config.price_profile !== "default" ? (profile.price_stops || c.price_stops) : c.price_stops;

    // Optional second x-axis row counting hours from now ("nu", 1, 2, 3…), off by default.
    const showRel = !!c.price_relative_hours;
    const relLabels = [];
    if (showRel) {
      const maxH = Math.max(0, Math.floor((endMs - now) / 3600000));
      let h = 0;
      while (h <= maxH) {
        const frac = (now + h * 3600000 - startMs) / (endMs - startMs);
        if (frac >= 0 && frac <= 1) {
          relLabels.push({ frac, text: h === 0 ? this._t("now").toLowerCase() : String(h) });
        }
        h += h < 10 ? 1 : h < 16 ? 2 : 3;
      }
    }

    // Optional thin marker(s) where the axis crosses local midnight, off by default. Only
    // the first one (a wide enough window can cross two midnights) says "tomorrow" — later
    // ones get the actual weekday name instead of repeating "tomorrow" incorrectly.
    const dayMarkers = [];
    if (c.price_show_day_marker) {
      const lang = resolveLang(c.language, this.hass);
      let d = new Date(startMs);
      d.setHours(24, 0, 0, 0); // next local midnight strictly after axis start
      let dayIndex = 0;
      while (d.getTime() < endMs) {
        const frac = (d.getTime() - startMs) / (endMs - startMs);
        if (frac > 0.01 && frac < 0.99) {
          const text = dayIndex === 0 ? this._t("tomorrow") : d.toLocaleDateString(lang, { weekday: "short" });
          dayMarkers.push({ frac, text });
          dayIndex++;
        }
        d = new Date(d.getTime());
        d.setDate(d.getDate() + 1);
      }
    }

    const gasPrice = num(this.hass, c.gas_price_entity);

    // Costs of today's (and for windows over 24 h also yesterday's) grid import.
    let costChips = nothing;
    const P = this._period();
    if (P && c.price_show_costs !== false && this._src("grid").entities.length) {
      this._ensurePeriod(P);
      const r = this._periodCost(P, allPoints);
      if (r) costChips = html`<span class="now cost"><ha-icon icon="mdi:cash"></ha-icon>${P.label}: <b>${r.eur != null ? r.eur.toFixed(2).replace(".", ",") + " €" : "–"}</b><small>${fmtKWh(r.kwh)} kWh</small></span>`;
    } else if (c.price_show_costs !== false && this._src("grid").entities.length) {
      this._ensureCostData();
      const today = startOfToday();
      const days = hours > 24 ? [today - 86400000, today] : [today];
      const fmtEur = (x) => x.toFixed(2).replace(".", ",") + " €";
      const chips = days.map((d) => {
        const r = this._costFor(d, allPoints);
        if (!r) return nothing;
        const lbl = d === today ? this._t("today") : this._t("yesterday");
        return html`<span class="now cost" title="${lbl}: ${fmtKWh(r.kwh)} kWh ${this._t("grid_import")}"><ha-icon icon="mdi:cash"></ha-icon>${lbl}: <b>${r.eur != null ? fmtEur(r.eur) : "–"}</b><small>${fmtKWh(r.kwh)} kWh</small></span>`;
      });
      costChips = chips;
    }

    return html`
      <div class="chdr">
        <span class="t">${this._t("price_title")} (${hours}h)</span>
        <div class="chdr-right">
          ${sel
            ? html`<span class="now sel"><ha-icon icon="mdi:flash"></ha-icon>${new Date(sel.t).toLocaleString(resolveLang(c.language, this.hass), { weekday: "short", hour: "2-digit", minute: "2-digit" })}: <b>${sel.v.toFixed(3).replace(".", ",")}</b>${this._tapLock ? this._resetBtn(() => { this._selectedSlot = null; this._tapLock = false; this.requestUpdate(); }) : nothing}</span>`
            : current !== null
              ? html`<span class="now"><ha-icon icon="mdi:flash"></ha-icon>${this._t("now")}: <b>${current.toFixed(3).replace(".", ",")}</b></span>`
              : nothing}
          ${costChips}
          ${gasPrice !== null ? html`<span class="now gas"><ha-icon icon="mdi:fire"></ha-icon><b>${gasPrice.toFixed(3).replace(".", ",")}</b></span>` : nothing}
        </div>
      </div>
      <div class="chart ${showRel ? "has-rel" : ""}">
        <div class="yaxis">${yTicks.map((t) => html`<span>${t}</span>`)}</div>
        <div class="plot">
          ${profile.chart_style === "bars"
            ? this._priceBarsBody(slots, sc, stops, sel, profile)
            : this._priceLineBody(slots, sc, profile, sel)}
          ${sc.lo < 0 && sc.hi > 0 ? html`<div class="zeroline" style="bottom:${sc.fr(0) * 100}%"></div>` : nothing}
          ${dayMarkers.map((d) => html`<div class="daymarker" data-label="${d.text}" style="left:${d.frac * 100}%"></div>`)}
          ${minMax.map((m) => {
            const sl = slots[m.i];
            const x = profile.chart_style === "bars" ? ((m.i + 0.5) / slots.length) * 100 : (m.i / Math.max(1, slots.length - 1)) * 100;
            const y = Math.max(0, Math.min(100, sc.fr(sl.v) * 100));
            return html`<div class="pmark ${m.kind}" style="left:${x}%;bottom:${y}%"><span>${m.kind === "max" ? "▲" : "▼"} ${sl.v.toFixed(2).replace(".", ",")}</span></div>`;
          })}
          <div class="nowline" data-now="${this._t("now")}" style="left:${nowFrac * 100}%"></div>
          ${sel && this._tapLock ? (() => {
            const i = slots.findIndex((x) => x.t === sel.t);
            if (i < 0) return nothing;
            const x = profile.chart_style === "bars" ? ((i + 0.5) / slots.length) * 100 : (i / Math.max(1, slots.length - 1)) * 100;
            return html`<div class="cursor" style="left:${x}%"></div>`;
          })() : nothing}
        </div>
        <div class="xaxis ${showRel ? "abs" : ""}">
          ${labels.map((l) => html`<span class="tick" style="left:${l.frac * 100}%">${l.text}</span>`)}
        </div>
        ${showRel ? html`
          <div class="xaxis rel">
            ${relLabels.map((l) => html`<span class="tick" style="left:${l.frac * 100}%">${l.text}</span>`)}
          </div>` : nothing}
      </div>
      ${this._scrubber(
        sel ? (slots.findIndex((s) => s.t === sel.t) + 0.5) / slots.length : nowFrac,
        (f) => {
          const i = Math.max(0, Math.min(slots.length - 1, Math.floor(f * slots.length)));
          const s = slots[i];
          if (s && s.v !== null) { this._selectedSlot = s; this._tapLock = true; this.requestUpdate(); }
        },
      )}
    `;
  }

  _priceBarsBody(slots, sc, stops, sel, profile) {
    const GREY = "#6b7280";
    const radiusStyle = profile?.bar_radius ? `;border-radius:${profile.bar_radius}` : "";
    // Bars grow from the zero line (or from the bottom when the axis doesn't reach 0),
    // so negative prices point downwards.
    const base = Math.max(sc.lo, Math.min(sc.hi, 0));
    const geo = (v) => {
      const a = sc.fr(Math.max(v, base)), b = sc.fr(Math.min(v, base));
      return `bottom:${(b * 100).toFixed(2)}%;height:${Math.max(1.5, (a - b) * 100).toFixed(2)}%`;
    };
    return html`
      <div class="bars">
        ${slots.map((s) => {
          if (s.v === null) {
            if (profile?.grey_unknown_value != null) {
              const uv = Math.max(sc.lo, Math.min(sc.hi, profile.grey_unknown_value));
              return html`<div class="bcol"><div class="bar unknown" style="${geo(uv)};background:${GREY}${radiusStyle}"></div></div>`;
            }
            return html`<div class="bcol"><div class="bar empty-slot"></div></div>`;
          }
          let col;
          if (profile?.highlight_now) {
            // Not price-based: a flat bar color, except the bar for the current hour.
            col = s.cur ? (profile.bar_color_now || profile.bar_color || GREY) : (profile.bar_color || GREY);
          } else if (profile?.grey_past && s.past) {
            col = GREY;
          } else {
            col = colorForValue(s.v, stops);
          }
          const isSel = sel && sel.t === s.t;
          const timeTxt = HHMM.format(s.t);
          return html`<div class="bcol"><div
            class="bar ${isSel ? "sel" : ""} ${s.v < 0 ? "neg" : ""}"
            style="${geo(s.v)};background:${col}${radiusStyle}"
            title="${timeTxt} — ${s.v.toFixed(3).replace(".", ",")} €/kWh"
            @mouseenter=${() => this._hoverSlot(s)}
            @mouseleave=${() => this._hoverSlot(null)}
            @click=${() => this._tapSlot(s)}
          ></div></div>`;
        })}
      </div>
    `;
  }

  // Smooth-line layout profiles ("line" / "line-threshold"): only the leading
  // contiguous run of known values is drawn as a curve; a trailing gap (e.g.
  // tomorrow's prices not published yet) keeps the familiar hatched placeholder.
  _priceLineBody(slots, sc, profile, sel) {
    // every contiguous stretch of known prices becomes its own line piece (slots without a
    // price, e.g. before the first Tibber price when the browser runs in another time zone,
    // simply leave a gap instead of hiding the whole line)
    const n = Math.max(1, slots.length - 1);
    const segs = [];
    let cur = null;
    slots.forEach((s, i) => {
      if (s.v === null) { cur = null; return; }
      if (!cur) { cur = []; segs.push(cur); }
      cur.push({ x: (i / n) * 100, y: 100 - Math.max(0, Math.min(100, sc.fr(s.v) * 100)) });
    });
    const run = slots.filter((s) => s.v !== null);
    const memoKey = `${slots[0]?.t}|${slots.length}|${sc.lo}|${sc.hi}|${run.length}|${run[0]?.v}|${run[run.length - 1]?.v}|${this._tibberPrices?.fetched || this.hass?.states?.[this._config.price_entity]?.last_updated}`;
    if (this._plm?.key !== memoKey) this._plm = { key: memoKey, curves: segs.map((pts) => (pts.length > 1 ? catmullRomToBezierPath(pts) : "")) };
    const curves = this._plm.curves;
    const yBase = (100 - sc.fr(Math.max(sc.lo, Math.min(sc.hi, 0))) * 100).toFixed(2);
    const pathD = segs.map((pts, i) => pts.length > 1 ? curves[i] : `M${pts[0].x.toFixed(2)},${pts[0].y.toFixed(2)} h0.01`).join(" ");
    const areaD = segs.map((pts, i) => pts.length < 2 ? "" : `${curves[i]} L${pts[pts.length - 1].x.toFixed(2)},${yBase} L${pts[0].x.toFixed(2)},${yBase} Z`).join(" ");

    let stroke = profile.line_color || "#7dd3fc";
    let fill = "none";
    let defs = nothing;

    if (profile.chart_style === "line-threshold" && run.length) {
      const avg = run.reduce((a, s) => a + s.v, 0) / run.length;
      const avgFrac = Math.max(0, Math.min(1, 1 - sc.fr(avg)));
      // Soft band around the average instead of a hard cut, for a smooth orange->teal blend.
      const band = 0.14;
      const topOff = Math.max(0, avgFrac - band / 2);
      const botOff = Math.min(1, avgFrac + band / 2);
      const gradId = `efp-grad-${this._uid}`;
      defs = svg`<defs>
        <linearGradient id="${gradId}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="100">
          <stop offset="0" stop-color="${profile.color_above}"></stop>
          <stop offset="${topOff.toFixed(4)}" stop-color="${profile.color_above}"></stop>
          <stop offset="${botOff.toFixed(4)}" stop-color="${profile.color_below}"></stop>
          <stop offset="1" stop-color="${profile.color_below}"></stop>
        </linearGradient>
      </defs>`;
      stroke = `url(#${gradId})`;
      fill = `url(#${gradId})`;
    }

    return html`
      <svg class="priceline" viewBox="0 0 100 100" preserveAspectRatio="none">
        ${defs}
        ${areaD && fill !== "none" ? svg`<path d="${areaD}" fill="${fill}" fill-opacity="0.32" stroke="none"></path>` : nothing}
        ${pathD ? svg`<path d="${pathD}" fill="none" stroke="${stroke}" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linecap="round"></path>` : nothing}
      </svg>
      <div class="hits" @pointermove=${(e) => e.pointerType === "mouse" && this._hoverSlot(this._slotAt(e, slots))} @pointerleave=${() => this._hoverSlot(null)} @click=${(e) => { const x = this._slotAt(e, slots); if (x) this._tapSlot(x); }}>
        ${sel && slots.includes(sel) ? html`<div class="hit sel" style="position:absolute;top:0;bottom:0;left:${(slots.indexOf(sel) / slots.length) * 100}%;width:${100 / slots.length}%"></div>` : nothing}
      </div>
    `;
  }

  _slotAt(e, slots) {
    const r = e.currentTarget.getBoundingClientRect();
    const x = slots[Math.max(0, Math.min(slots.length - 1, Math.floor(((e.clientX - r.left) / r.width) * slots.length)))];
    return x && x.v !== null ? x : null;
  }

  _hoverSlot(s) {
    if (this._tapLock) return; // don't override a tapped selection with hover-out
    if ((this._selectedSlot?.t ?? null) === (s?.t ?? null)) return;
    this._selectedSlot = s;
    this.requestUpdate();
  }

  _tapSlot(s) {
    if (this._selectedSlot && this._selectedSlot.t === s.t && this._tapLock) {
      this._selectedSlot = null;
      this._tapLock = false;
    } else {
      this._selectedSlot = s;
      this._tapLock = true;
    }
    this.requestUpdate();
  }

  static get styles() {
    return [css`
      ha-card { padding: 12px; }
      ha-card.round-ic .node .ic, ha-card.round-ic .devitem .ic, ha-card.round-ic .huis .ic, ha-card.round-ic .node-car .ic { border-radius: 50%; border-color: transparent !important; }
      .stack { display: flex; flex-direction: column; gap: 12px; }
      .flowwrap { position: relative; }
      .flowwrap.past .val, .flowwrap.past .sub { display: none; }
      .plabel { position: absolute; top: -2px; left: 50%; transform: translateX(-50%); z-index: 4; display: inline-flex; align-items: center; gap: 4px; font-size: 11px; font-weight: 600;
        color: var(--primary-color); background: var(--card-background-color, #1c1c1c); border: 1px solid var(--primary-color); border-radius: 999px; padding: 1px 8px; white-space: nowrap; }
      .plabel ha-icon { --mdc-icon-size: 13px; }
      .rng.period { display: inline-flex; align-items: center; gap: 4px; }
      .rng.period ha-icon { --mdc-icon-size: 13px; }
      .datebar { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
      .datebar select, .datebar .ddate { padding: 4px 6px; border-radius: 8px; border: 1px solid var(--divider-color); background: var(--card-background-color); color: var(--primary-text-color); font-size: 12px; }
      .dnav { cursor: pointer; border: 1px solid var(--divider-color); background: transparent; color: var(--primary-text-color); border-radius: 8px; width: 28px; height: 28px; font-size: 16px; line-height: 1; }
      .dnav[disabled] { opacity: .35; cursor: default; }
      .dlabel { position: relative; display: inline-flex; align-items: center; gap: 6px; font-size: 13px; font-weight: 600; padding: 4px 10px; border-radius: 8px; border: 1px solid var(--divider-color); cursor: pointer; flex: 1; justify-content: center; min-width: 120px; }
      .dlabel ha-icon { --mdc-icon-size: 16px; color: var(--primary-color); }
      .dhidden { position: absolute; inset: 0; opacity: 0; cursor: pointer; width: 100%; height: 100%; border: 0; padding: 0; }
      .dsep { color: var(--secondary-text-color); }
      .dtoday { cursor: pointer; border: 1px solid var(--primary-color); background: transparent; color: var(--primary-color); border-radius: 8px; padding: 4px 10px; font-size: 12px; }
      .flow { position: relative; height: 190px; }
      .flow.tall { height: 236px; }
      .node.tl, .node.tr { align-items: flex-start; }
      .node.bl, .node.br { align-items: flex-end; }
      .devrow { position: relative; z-index: 2; display: grid; grid-template-columns: repeat(auto-fit, minmax(92px, 1fr)); gap: 22px 6px; margin-top: 22px; }
      .devitem { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 1px; cursor: pointer; user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; -webkit-tap-highlight-color: transparent; touch-action: manipulation; min-width: 0; }
      .devitem.idle { opacity: .55; }
      .devtoggle { position: relative; z-index: 2; display: flex; align-items: center; gap: 4px; margin: 8px auto 0; cursor: pointer; border: 1px solid var(--divider-color);
        background: transparent; color: var(--secondary-text-color); border-radius: 999px; padding: 2px 12px 2px 8px; font-size: 11.5px; }
      .devtoggle ha-icon { --mdc-icon-size: 16px; }
      .devtoggle:hover { color: var(--primary-text-color); border-color: var(--primary-color); }
      .ratios { position: relative; z-index: 2; display: flex; justify-content: center; gap: 28px; margin-top: 14px; flex-wrap: wrap; }
      .ratio { display: flex; align-items: center; gap: 8px; }
      .rring { position: relative; width: 40px; height: 40px; }
      .rring svg { position: absolute; inset: 0; }
      .rring ha-icon { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; --mdc-icon-size: 17px; }
      .rtxt { display: flex; flex-direction: column; line-height: 1.15; }
      .rv { font-size: 16px; font-weight: 700; font-variant-numeric: tabular-nums; }
      .rl { font-size: 10.5px; color: var(--secondary-text-color); }
      .devitem .ic { width: 38px; height: 38px; border-radius: 11px; display: flex; align-items: center; justify-content: center; border: 1.5px solid transparent; margin-bottom: 3px; }
      .devitem .ic ha-icon { --mdc-icon-size: 21px; }
      .devitem .socwrap.sm { width: 38px; height: 38px; margin-bottom: 3px; }
      .devitem .socwrap.sm .ic { width: 38px; height: 38px; margin: 0; }
      .devitem .lbl { font-size: 10.5px; color: var(--secondary-text-color); max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .devitem .val { font-size: 14px; font-weight: 700; line-height: 1.1; }
      .devitem .sub { font-size: 9px; text-transform: uppercase; letter-spacing: .4px; opacity: .85; }
      .housepic { position: absolute; top: 50%; left: 50%; height: 100%; width: auto; max-width: none; transform: translate(-50%, -50%); pointer-events: none; z-index: 0; }
      .pmark { position: absolute; transform: translate(-50%, 0); pointer-events: none; z-index: 2; display: flex; flex-direction: column; align-items: center; }
      .pmark span { font-size: 9px; font-weight: 700; padding: 0 4px; border-radius: 4px; margin-bottom: 3px; white-space: nowrap; color: #fff; line-height: 14px; }
      .pmark::after { content: ""; width: 7px; height: 7px; border-radius: 50%; margin-bottom: -3.5px; box-shadow: 0 0 0 2px var(--card-background-color, #1c1c1c); }
      .pmark.max span, .pmark.max::after { background: #ef4444; }
      .pmark.min span, .pmark.min::after { background: #16a34a; }
      .wires { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 1; }
      .wire { fill: none; stroke: rgba(255,255,255,.07); stroke-width: 2.5; }
      .live { stroke-width: 2.5; fill: none; stroke-linecap: round; stroke-linejoin: round; opacity: 1; transition: opacity 1s ease; }
      .live.dashed { stroke-dasharray: 5 9; animation-name: flow; animation-duration: 1s; animation-timing-function: linear; animation-iteration-count: infinite; }
      .live.dashed.still { stroke-dashoffset: 0; }
      .live.neon.glow { stroke-width: 8; stroke-opacity: .28; stroke-linecap: round; }
      .live { will-change: stroke-dashoffset; }
      .live.neon { stroke-width: 3; stroke-dasharray: 90 500; animation-name: neonsweep; animation-duration: 1s; animation-timing-function: linear; animation-iteration-count: infinite; }
      .live.neon.still { stroke-dashoffset: 0; }
      @keyframes neonsweep { to { stroke-dashoffset: -590; } }
      .live.fade-in { opacity: 1; }
      .live.fade-out { opacity: 0; }
      .live.dir-swap { transition: opacity .3s ease; }
      @keyframes flow { to { stroke-dashoffset: -14; } }
      .node { position: absolute; display: flex; align-items: center; gap: 8px; z-index: 2; }
      .node.tl { left: 6px; top: 8px; }
      .node.tr { right: 6px; top: 8px; flex-direction: row-reverse; text-align: right; }
      .node { cursor: pointer; user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; -webkit-tap-highlight-color: transparent; touch-action: manipulation; }
      .node .ic, .node .socwrap { transition: transform .15s ease; }
      .node:active .ic, .node:active .socwrap { transform: scale(.94); }
      .day { display: inline-flex; align-items: center; gap: 3px; font-size: 12.5px; font-weight: 600; white-space: nowrap; font-variant-numeric: tabular-nums; margin-top: 2px; line-height: 1.15; }
      .day .dic { position: relative; display: inline-flex; width: 18px; height: 18px; align-items: center; justify-content: center; }
      .day .dic ha-icon, .day .dic .efp-icon { --mdc-icon-size: 17px; }
      .ic .efp-icon { width: 25px; height: 25px; }
      .devitem .ic .efp-icon { width: 23px; height: 23px; }
      .efp-icon { width: var(--mdc-icon-size, 24px); height: var(--mdc-icon-size, 24px); display: block; flex: 0 0 auto; }
      .day .dic ha-icon.badge { position: absolute; right: -5px; bottom: -4px; --mdc-icon-size: 11px; background: var(--card-background-color, #1c1c1c); border-radius: 50%; }
      .day.in { color: var(--efp-day-in); }
      .day.out { color: var(--efp-day-out); }
      .day.home { color: var(--efp-day-home); }
      .day.cost { color: var(--success-color, #34d399); }
      .day.fc { color: var(--secondary-text-color); font-weight: 500; }
      .usage-legend-item i.dash { width: 12px; height: 0; border-radius: 0; border-top: 2px dashed; background: none; }
      .node.bl { left: 6px; bottom: 8px; }
      .node.muted { opacity: .55; }
      .node.muted .val, .node.muted .sub { opacity: .8; }
      .node.br { right: 6px; bottom: 8px; flex-direction: row-reverse; text-align: right; }
      .node.br .txt { align-items: flex-end; }
      .node .ic, .node-car .ic { width: 44px; height: 44px; border-radius: 12px; flex: 0 0 auto; display: flex; align-items: center; justify-content: center; border: 1.5px solid transparent; }
      .node .ic ha-icon, .node-car .ic ha-icon { --mdc-icon-size: 24px; }
      .txt { display: flex; flex-direction: column; gap: 1px; }
      .node.tr .txt { align-items: flex-end; }
      .txt .lbl { font-size: 10.5px; color: var(--secondary-text-color); }
      .txt .val { font-size: 15px; font-weight: 700; line-height: 1.1; }
      .txt .sub { font-size: 9px; text-transform: uppercase; letter-spacing: .4px; opacity: .85; }
      .socwrap { position: relative; width: 44px; height: 44px; flex: 0 0 auto; }
      .socwrap .ic { position: absolute; inset: 0; }
      .socwrap .ic.round { border: none; background: none; border-radius: 50%; }
      .socring { position: absolute; inset: 0; }

      /* car node bottom-right: mirror of accu (icon in corner, text left) */
      .cartxt { display: flex; flex-direction: column; gap: 1px; align-items: flex-end; }
      .carinfos { display: flex; flex-direction: column; gap: 6px; align-items: flex-end; }
      .caranim.run { animation: carfade .45s ease; }
      @keyframes carfade { from { opacity: 0; transform: translateX(6px); } to { opacity: 1; transform: translateX(0); } }
      .cardots { display: flex; gap: 4px; margin-top: 3px; justify-content: flex-end; }
      .cardots .dot { width: 6px; height: 6px; border-radius: 50%; transition: background .3s; }

      .huis { cursor: pointer; user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; -webkit-tap-highlight-color: transparent; }

      .anc-home { width: 1px; height: 1px; }
      .huis { position: absolute; left: 50%; top: 54.7%; transform: translate(-50%, -29px); z-index: 3; display: flex; flex-direction: column; align-items: center; gap: 2px; text-align: center; }
      .huis.huis-visual { left: 50%; top: 50%; align-items: flex-end; text-align: right; transform: translate(calc(-100% - 110px), -50%); }
      .huis.huis-visual .lbl, .huis.huis-visual .val { text-shadow: 0 1px 3px rgba(0,0,0,.8), 0 0 6px rgba(0,0,0,.6); }
      .huis.huis-visual.no-fx .lbl, .huis.huis-visual.no-fx .val { text-shadow: none; }

      .huis-wire { position: absolute; top: 50%; left: calc(50% - 110px); width: 15px; height: 2px; background: rgba(255,255,255,.12); transform: translateY(-50%); pointer-events: none; z-index: 0; }
      .huis .ic { width: 58px; height: 58px; border-radius: 16px; border: 1.5px solid transparent; display: flex; align-items: center; justify-content: center; }
      .huis .ic ha-icon { --mdc-icon-size: 30px; }
      .huis .lbl { font-size: 10.5px; color: var(--secondary-text-color); }
      .huis .val { font-size: 16px; font-weight: 700; }

      .chdr { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 10px; }
      .chdr .t { font-size: 13px; font-weight: 600; color: var(--primary-text-color); }
      .chdr-right { display: flex; align-items: baseline; gap: 4px 12px; flex-wrap: wrap; justify-content: flex-end; }
      .chdr .now { display: inline-flex; align-items: center; gap: 4px; }
      .chdr .now ha-icon { --mdc-icon-size: 13px; color: var(--info-color, #7dd3fc); }
      .chdr .now.cost ha-icon { color: var(--success-color, #34d399); }
      .chdr .now.cost b { color: var(--success-color, #34d399); }
      .chdr .now.cost small { margin-left: 4px; opacity: .75; font-size: 10.5px; }
      .chdr .now.gas ha-icon { color: var(--warning-color, #f5a623); }
      .chdr .now.gas b { color: var(--warning-color, #f5a623); }
      .tabs { display: flex; gap: 6px; margin-bottom: 8px; overflow-x: auto; scrollbar-width: none; }
      .tabs::-webkit-scrollbar { display: none; }
      .tab { flex: 0 0 auto; }
      .ranges { display: flex; gap: 4px; margin-bottom: 8px; flex-wrap: wrap; }
      .rng { cursor: pointer; border: 1px solid transparent; background: rgba(127,127,127,.12); color: var(--secondary-text-color); border-radius: 6px; padding: 1px 8px; font-size: 11px; }
      .rng.on { border-color: var(--primary-color); color: var(--primary-color); background: transparent; }
      .scrub { margin-top: -8px; padding-left: 34px; }
      .scrub input[type="range"] { display: block; width: calc(100% + 14px); margin: 0 -7px; accent-color: var(--primary-color); height: 22px; cursor: pointer; }
      .scrub-now { cursor: pointer; border: none; background: rgba(127,127,127,.18); color: var(--primary-text-color); border-radius: 50%; width: 18px; height: 18px; padding: 0; font-size: 10px; line-height: 18px; margin-left: 6px; }
      .cursor { position: absolute; top: 0; bottom: 0; width: 3px; margin-left: -1.5px; background: #fff; border-radius: 2px; pointer-events: none; z-index: 3;
        box-shadow: 0 0 4px rgba(255,255,255,.95), 0 0 10px rgba(255,255,255,.6), 0 0 0 1px rgba(0,0,0,.35); }
      .cdot { z-index: 4; }
      .cdot { position: absolute; width: 10px; height: 10px; border-radius: 50%; transform: translate(-50%, -50%); box-shadow: 0 0 0 2px var(--card-background-color, #1c1c1c); pointer-events: none; }
      .empty { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; font-size: 12px; color: var(--secondary-text-color); }
      .chdr .now.sel b { color: var(--primary-color); }
      .tab { cursor: pointer; border: 1px solid var(--divider-color); background: transparent; color: var(--secondary-text-color); border-radius: 999px; padding: 3px 12px; font-size: 12px; transition: all .2s; }
      .tab.on { background: var(--primary-color); border-color: var(--primary-color); color: var(--text-primary-color, #fff); }
      .chartbody.run { animation: chartfade .4s ease; }
      @keyframes chartfade { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
      .hist { position: absolute; inset: 0; width: 100%; height: 100%; }
      .chdr .now { font-size: 12px; color: var(--secondary-text-color); }
      .chdr .now b { color: var(--info-color, #7dd3fc); font-weight: 700; }
      .chart { position: relative; height: 168px; padding-left: 34px; }
      .chart.has-rel { height: 182px; }
      .yaxis { position: absolute; left: 0; top: 0; bottom: 34px; width: 30px; display: flex; flex-direction: column; justify-content: space-between; font-size: 9px; color: var(--secondary-text-color); text-align: right; }
      .chart.has-rel .yaxis { bottom: 48px; }
      .plot { position: absolute; left: 34px; right: 0; top: 0; bottom: 34px; }
      .chart.has-rel .plot { bottom: 48px; }
      .bars { position: absolute; inset: 0; display: flex; align-items: stretch; gap: 1px; }
      .bcol { flex: 1; position: relative; min-width: 0; }
      .bar { position: absolute; left: 0; right: 0; border-radius: 0; cursor: pointer; transition: opacity .15s; }
      .zeroline { position: absolute; left: 0; right: 0; height: 0; border-top: 1px solid rgba(255,255,255,.35); pointer-events: none; }
      .bar:hover { opacity: .8; }
      .bar.sel { outline: 1.5px solid var(--primary-text-color); outline-offset: -1px; }
      .chdr .now.sel b { color: var(--primary-color); }
      .bar.empty-slot { background: repeating-linear-gradient(45deg, rgba(255,255,255,.03), rgba(255,255,255,.03) 3px, transparent 3px, transparent 6px); top: 0; bottom: 0; border-radius: 0; }
      .bar.unknown { cursor: default; opacity: .55; }
      .bar.unknown:hover { opacity: .55; }
      .priceline { position: absolute; inset: 0; width: 100%; height: 100%; }
      .hits { position: absolute; inset: 0; display: flex; align-items: stretch; gap: 1px; }
      .hit { flex: 1; cursor: pointer; background: transparent; border-radius: 2px; }
      .hit:hover { background: rgba(255,255,255,.06); }
      .hit.sel { background: rgba(255,255,255,.12); }
      .hit.empty-slot { background: repeating-linear-gradient(45deg, rgba(255,255,255,.03), rgba(255,255,255,.03) 3px, transparent 3px, transparent 6px); cursor: default; }
      .nowline { position: absolute; top: 0; bottom: 0; width: 2px; background: var(--info-color, #7dd3fc); box-shadow: 0 0 8px var(--info-color, #7dd3fc); }
      .nowline::before { content: attr(data-now); position: absolute; top: -2px; left: 3px; font-size: 9px; background: var(--info-color, #7dd3fc); color: #0a1420; padding: 1px 4px; border-radius: 3px; font-weight: 700; }
      .nowline.right::before { left: auto; right: 3px; }
      .daymarker { position: absolute; top: 0; bottom: 0; width: 0; border-left: 1px dashed rgba(255,255,255,.28); }
      .daymarker::before { content: attr(data-label); position: absolute; top: -2px; left: 4px; font-size: 9px; color: var(--secondary-text-color); white-space: nowrap; }
      .xaxis { position: absolute; left: 34px; right: 0; bottom: 12px; height: 14px; }
      .xaxis.abs { bottom: 26px; }
      .xaxis.rel { bottom: 10px; }
      .xaxis.rel .tick { opacity: .75; }
      .xaxis.rel .tick::before { display: none; }
      .xaxis .tick { position: absolute; transform: translateX(-50%); font-size: 9px; color: var(--secondary-text-color); white-space: nowrap; }
      .xaxis .tick:last-child { transform: translateX(-100%); }
      .xaxis .tick::before { content: ""; position: absolute; top: -6px; left: 50%; width: 1px; height: 4px; background: var(--divider-color, rgba(255,255,255,.2)); }

      /* Usage tab: last-hour power (W) line chart, split by source. */
      .usage-legend { display: flex; align-items: baseline; gap: 4px 12px; flex-wrap: wrap; margin: -4px 0 8px; }
      .usage-legend-item b { font-weight: 700; margin-left: 2px; }
      .vsw { display: inline-flex; gap: 2px; margin-left: 10px; vertical-align: middle; }
      .vbtn { cursor: pointer; border: 1px solid transparent; background: rgba(127,127,127,.12); color: var(--secondary-text-color); border-radius: 6px; width: 26px; height: 22px; padding: 0; display: inline-flex; align-items: center; justify-content: center; }
      .vbtn ha-icon { --mdc-icon-size: 15px; }
      .vbtn.on { border-color: var(--primary-color); color: var(--primary-color); background: transparent; }
      .rank { display: flex; flex-direction: column; gap: 5px; margin-top: 2px; }
      .rrow { display: grid; grid-template-columns: minmax(80px, 30%) 1fr auto; align-items: center; gap: 8px; font-size: 12px; cursor: pointer; }
      .rname { display: inline-flex; align-items: center; gap: 5px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--primary-text-color); }
      .rico { display: inline-flex; --mdc-icon-size: 15px; }
      .rico .efp-icon { width: 15px; height: 15px; }
      .rbarw { height: 14px; background: rgba(127,127,127,.12); border-radius: 4px; overflow: hidden; }
      .rbar { display: block; height: 100%; border-radius: 4px; box-sizing: border-box; border: 1.5px solid var(--c); background: color-mix(in srgb, var(--c) 45%, transparent); }
      .rval { font-weight: 700; font-variant-numeric: tabular-nums; white-space: nowrap; }
      .rcost { font-style: normal; font-weight: 600; color: var(--success-color, #34d399); margin-left: 7px; font-variant-numeric: tabular-nums; }
      .usage-legend-item .rcost { margin-left: 4px; font-size: 11px; }
      .stalewrap { position: relative; }
      .stalewrap > :not(.staleov) { opacity: .45; transition: opacity .2s; }
      .staleov { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; pointer-events: none; }
      .staleov ha-icon { --mdc-icon-size: 32px; color: var(--primary-color); }
      .spin { animation: efpspin 1s linear infinite; }
      @keyframes efpspin { to { transform: rotate(360deg); } }
      .rval small { font-weight: 400; color: var(--secondary-text-color); margin-left: 5px; }
      .donutwrap { display: flex; align-items: center; gap: 14px; flex-wrap: wrap; justify-content: center; }
      .donut { width: 170px; height: 170px; flex: 0 0 auto; }
      .donut path { cursor: pointer; }
      .donut .dt1 { font-size: 6px; fill: var(--secondary-text-color); }
      .donut .dt2 { font-size: 8px; font-weight: 700; fill: var(--primary-text-color); }
      .dlist { display: flex; flex-direction: column; gap: 4px; min-width: 140px; }
      .sankeywrap { width: 100%; }
      .sankey { width: 100%; height: auto; display: block; }
      .sankey .sk { font-size: 6px; fill: var(--primary-text-color); dominant-baseline: middle; }
      .sankey .sk.b { font-weight: 700; }
      .usage-legend-item.tog { cursor: pointer; user-select: none; border-radius: 6px; padding: 1px 5px; margin: 0 -5px; transition: opacity .15s, background .15s; }
      .usage-legend-item.tog:hover { background: rgba(127,127,127,.12); }
      .usage-legend-item.off { opacity: .38; text-decoration: line-through; }
      .usage-legend-item.off i { background: transparent !important; outline: 1.5px solid currentColor; outline-offset: -1.5px; }
      .usage-legend-item { display: inline-flex; align-items: center; gap: 4px; font-size: 11px; color: var(--secondary-text-color); }
      .usage-legend-item i { display: inline-block; width: 8px; height: 8px; border-radius: 2px; }
    `, MODERN.styles];
  }
}

Object.assign(EnergyFlowPriceCard.prototype, MODERN.methods);
customElements.define("energy-flow-price-card", EnergyFlowPriceCard);

window.__EFPC_VERSION = "2.2.0";
console.info("%c HA Energy Flow Card %c v2.2.0 ", "background:#7dd3fc;color:#0a1420;font-weight:700", "background:#333;color:#fff");

window.customCards = window.customCards || [];
window.customCards.push({
  type: "energy-flow-price-card",
  name: "HA Energy Flow Card",
  description: "Energy flow (grid/solar/battery/home/devices) with daily kWh, costs, history charts and dynamic electricity prices.",
  preview: true,
  documentationURL: "https://github.com/IngoPodolak/energy-flow-price-card",
});
