"use strict";(()=>{var Mr=Object.create,p0=Object.defineProperty,Or=Object.getOwnPropertyDescriptor,Wr=Object.getOwnPropertyNames,qr=Object.getPrototypeOf,Lr=Object.prototype.hasOwnProperty,fe=(u,e,t)=>()=>{if(t)throw t[0];try{return u&&(e=u(u=0)),e}catch(n){throw t=[n],n}},uu=(u,e)=>()=>{try{return e||u((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},w0=(u,e)=>{for(var t in e)p0(u,t,{get:e[t],enumerable:!0})},$r=(u,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let a of Wr(e))!Lr.call(u,a)&&a!==t&&p0(u,a,{get:()=>e[a],enumerable:!(n=Or(e,a))||n.enumerable});return u},eu=(u,e,t)=>(t=u!=null?Mr(qr(u)):{},$r(e||!u||!u.__esModule?p0(t,"default",{value:u,enumerable:!0}):t,u));function Ur(){Object.defineProperty(Array.prototype,"reduce",{value(...u){if(u.length===0&&window.Prototype&&window.Prototype.Version&&window.Prototype.Version<"1.6.1")return this.length>1?this:this[0];let e=u[0];if(this===null)throw new TypeError("Array.prototype.reduce called on null or undefined");if(typeof e!="function")throw new TypeError(`${e} is not a function`);let t=Object(this),n=t.length>>>0,a=0,o;if(u.length>=2)o=u[1];else{for(;a<n&&!(a in t);)a++;if(a>=n)throw new TypeError("Reduce of empty array with no initial value");o=t[a++]}for(;a<n;)a in t&&(o=e(o,t[a],a,t)),a++;return o}})}function Nr(){typeof window.constructor!="function"||!de(window.constructor)||(window.Window=window.constructor)}function Vr(){(window.Reflect===void 0||window.Reflect===null)&&(window.Reflect={}),typeof Reflect.get!="function"&&Object.defineProperty(Reflect,"get",{value(u,e){return u[e]}}),typeof Reflect.set!="function"&&Object.defineProperty(Reflect,"set",{value(u,e,t){u[e]=t}}),typeof Reflect.has!="function"&&Object.defineProperty(Reflect,"has",{value(u,e){return e in u}}),typeof Reflect.ownKeys!="function"&&Object.defineProperty(Reflect,"ownKeys",{value(u){return[...Object.getOwnPropertyNames(u),...Object.getOwnPropertySymbols(u)]}})}function de(u){let e=typeof Function.prototype.toString=="function"?Function.prototype.toString():null;return typeof e=="string"&&e.indexOf("[native code]")>=0?Function.prototype.toString.call(u).indexOf("[native code]")>=0:!1}function Hr(){(typeof Array.prototype.reduce!="function"||!de(Array.prototype.reduce))&&Ur(),(typeof Window!="function"||!de(Window))&&Nr(),Vr()}var yt=fe(()=>{"use strict";h()});function Gr(){if(Pe===null){let u=document.createElement("iframe");u.style.display="none",document.documentElement.append(u),Pe={Map:u.contentWindow.Map},u.remove()}return Pe}function Jr(u,e){let t=globalThis[u];return t!=null&&e(t)||typeof document>"u"?t:Gr()[u]}var Pe,zu,h=fe(()=>{"use strict";yt(),Pe=null,zu=Jr("Map",u=>de(u)&&["get","set","has","delete","clear","forEach"].every(e=>typeof u.prototype[e]=="function"&&de(u.prototype[e])))}),Kr=uu(u=>{"use strict";h(),Object.defineProperty(u,"__esModule",{value:!0})}),Zr=uu(u=>{"use strict";h(),Object.defineProperty(u,"__esModule",{value:!0})}),Qr=uu(u=>{"use strict";h(),Object.defineProperty(u,"__esModule",{value:!0})}),Yr=uu(u=>{"use strict";h(),Object.defineProperty(u,"__esModule",{value:!0})}),Xr=uu(u=>{"use strict";h(),Object.defineProperty(u,"__esModule",{value:!0})}),u4=uu(u=>{"use strict";h(),Object.defineProperty(u,"__esModule",{value:!0}),u.classnames=i;var e=s=>Object.entries(s).map(([l,d])=>d&&l),t=s=>!!s,n=(s,l,d)=>d.indexOf(s)===l,a=[];function o(s){return s?typeof s=="string"?[s]:Array.isArray(s)?s.flatMap(o).filter(t):e(s).filter(t):a}function i(s){let l=o(s).filter(n);return l.length>0?l.join(" "):void 0}}),e4=uu(u=>{"use strict";h();var e=u&&u.__createBinding||(Object.create?(function(n,a,o,i){i===void 0&&(i=o);var s=Object.getOwnPropertyDescriptor(a,o);(!s||("get"in s?!a.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return a[o]}}),Object.defineProperty(n,i,s)}):(function(n,a,o,i){i===void 0&&(i=o),n[i]=a[o]})),t=u&&u.__exportStar||function(n,a){for(var o in n)o!=="default"&&!Object.prototype.hasOwnProperty.call(a,o)&&e(a,n,o)};Object.defineProperty(u,"__esModule",{value:!0}),t(Kr(),u),t(Zr(),u),t(Qr(),u),t(Yr(),u),t(Xr(),u),t(u4(),u)}),kt=uu(u=>{"use strict";h(),Object.defineProperty(u,"__esModule",{value:!0}),u.setAttributes=a;var e=e4();function t(o,i){for(let s of Object.keys(o))s in i&&(i[s]=o[s])}var n=/^on\p{Lu}/u;function a(o,i){for(let s of Object.keys(i)){if(s==="__source"||s==="__self"||s==="tsxTag")continue;let l=i[s];if(s==="class"){let d=(0,e.classnames)(l);d&&o.setAttribute(s,d)}else if(s==="ref")l.current=o;else if(n.test(s)){let d=s.replace(/Capture$/,""),p=s!==d,x=d.toLowerCase().substring(2);o.addEventListener(x,l,p)}else s==="style"&&typeof l!="string"?t(l,o.style):s==="dangerouslySetInnerHTML"?o.innerHTML=l:l===!0?o.setAttribute(s,s):(l||l===0||l==="")&&o.setAttribute(s,l.toString())}}}),Bt=uu(u=>{"use strict";h(),Object.defineProperty(u,"__esModule",{value:!0}),u.applyChildren=t,u.createDomElement=n,u.applyTsxTag=a;function e(o,i){i instanceof Element?o.appendChild(i):typeof i=="string"||typeof i=="number"?o.appendChild(document.createTextNode(i.toString())):console.warn("Unknown type to append: ",i)}function t(o,i){for(let s of i)!s&&s!==0||(Array.isArray(s)?t(o,s):e(o,s))}function n(o,i){let s=i?.is?{is:i.is}:void 0;return i?.xmlns?document.createElementNS(i.xmlns,o,s):document.createElement(o,s)}function a(o,i){let s=o,l=i;return l&&"tsxTag"in l&&(s=l.tsxTag,!l.is&&o.includes("-")&&(l={...l,is:o})),{finalTag:s,finalAttrs:l}}}),X=uu(u=>{"use strict";h(),Object.defineProperty(u,"__esModule",{value:!0}),u.jsx=n,u.jsxs=n,u.jsxDEV=n;var e=kt(),t=Bt();function n(a,o){if(typeof a=="function")return a(o);let{children:i,...s}=o,{finalTag:l,finalAttrs:d}=(0,t.applyTsxTag)(a,s),p=(0,t.createDomElement)(l,d);return(0,e.setAttributes)(p,d),(0,t.applyChildren)(p,[i]),p}}),t4=uu(u=>{"use strict";h(),Object.defineProperty(u,"__esModule",{value:!0}),u.createRef=u.h=void 0,u.createElement=n;var e=kt(),t=Bt();function n(o,i,...s){if(typeof o=="function")return o({...i,children:s});let{finalTag:l,finalAttrs:d}=(0,t.applyTsxTag)(o,i),p=(0,t.createDomElement)(l,d);return d&&(0,e.setAttributes)(p,d),(0,t.applyChildren)(p,s),p}u.h=n;var a=()=>({current:null});u.createRef=a}),n4=uu(u=>{"use strict";h(),Object.defineProperty(u,"__esModule",{value:!0}),u.defineCustomElement=t;var e=X();function t(n,a,o){return customElements.define(n,a,o),i=>(0,e.jsx)(n,i)}}),r4=uu(u=>{"use strict";h(),Object.defineProperty(u,"__esModule",{value:!0})}),a4=uu(u=>{"use strict";h();var e=u&&u.__createBinding||(Object.create?(function(n,a,o,i){i===void 0&&(i=o);var s=Object.getOwnPropertyDescriptor(a,o);(!s||("get"in s?!a.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return a[o]}}),Object.defineProperty(n,i,s)}):(function(n,a,o,i){i===void 0&&(i=o),n[i]=a[o]})),t=u&&u.__exportStar||function(n,a){for(var o in n)o!=="default"&&!Object.prototype.hasOwnProperty.call(a,o)&&e(a,n,o)};Object.defineProperty(u,"__esModule",{value:!0}),t(t4(),u),t(n4(),u),t(X(),u),t(r4(),u)});function At(u,e){let t=u.length,n=u.getChannelData(0),a=u.getChannelData(1),o=0,i=0;for(;i<t;)n[i]=e[o],a[i]=e[o+1],i++,o+=2}function jt(u,e){return new Function(`return (${u})(...arguments);`)(...e)}var Rt=fe(()=>{"use strict";h()}),St={};w0(St,{RuffleHandle:()=>be,RuffleInstanceBuilder:()=>Te,ZipWriter:()=>Me,default:()=>N4,global_init:()=>o4,initSync:()=>U4});function o4(){_.global_init()}function zt(){return{__proto__:null,"./ruffle_web_bg.js":{__proto__:null,__wbg_Error_408e67f47ca7b58b:function(u,e){return Error(g(u,e))},__wbg_Window_e6de206fcec1f90b:function(u){return u.Window},__wbg_WorkerGlobalScope_5b1c3fa5eed8a42d:function(u){return u.WorkerGlobalScope},__wbg___wbindgen_add_d4e2ca36d51d4d09:function(u,e){return u+e},__wbg___wbindgen_boolean_get_c9c83ebd41b34df3:function(u){let e=u,t=typeof e=="boolean"?e:void 0;return v(t)?16777215:t?1:0},__wbg___wbindgen_debug_string_a57024b9c6e4a48b:function(u,e){let t=D0(e),n=A(t,_.__wbindgen_malloc,_.__wbindgen_realloc),a=y;F().setInt32(u+4,a,!0),F().setInt32(u+0,n,!0)},__wbg___wbindgen_in_ac983077f137f2e6:function(u,e){return u in e},__wbg___wbindgen_is_function_5e4570eb24ffa122:function(u){return typeof u=="function"},__wbg___wbindgen_is_null_7d13f41e1a2d5140:function(u){return u===null},__wbg___wbindgen_is_string_e6f02f0ea5f20a32:function(u){return typeof u=="string"},__wbg___wbindgen_is_undefined_6cff064c44e0d823:function(u){return u===void 0},__wbg___wbindgen_number_get_136b9679cab35cfb:function(u,e){let t=e,n=typeof t=="number"?t:void 0;F().setFloat64(u+8,v(n)?0:n,!0),F().setInt32(u+0,!v(n),!0)},__wbg___wbindgen_string_get_d154f1e671052120:function(u,e){let t=e,n=typeof t=="string"?t:void 0;var a=v(n)?0:A(n,_.__wbindgen_malloc,_.__wbindgen_realloc),o=y;F().setInt32(u+4,o,!0),F().setInt32(u+0,a,!0)},__wbg___wbindgen_throw_bb96b2010945f0bc:function(u,e){throw new Error(g(u,e))},__wbg__wbg_cb_unref_be22cc64ae6946a0:function(u){u._wbg_cb_unref()},__wbg_a_50b8aa2c55aab913:function(u){return u.a},__wbg_activeTexture_8e65ac2e8d488478:function(u,e){u.activeTexture(e>>>0)},__wbg_activeTexture_fd6262686afdbe2f:function(u,e){u.activeTexture(e>>>0)},__wbg_actualBoundingBoxAscent_4dcab656e4a31f96:function(u){return u.actualBoundingBoxAscent},__wbg_actualBoundingBoxDescent_77c46a72f390cca8:function(u){return u.actualBoundingBoxDescent},__wbg_actualBoundingBoxLeft_862e432cc4b67b21:function(u){return u.actualBoundingBoxLeft},__wbg_actualBoundingBoxRight_7dc82a3b2c564418:function(u){return u.actualBoundingBoxRight},__wbg_addColorStop_35d831fa917ffcd4:function(){return b(function(u,e,t,n){u.addColorStop(e,g(t,n))},arguments)},__wbg_addEventListener_3b8edc02c33d9f77:function(){return b(function(u,e,t,n){u.addEventListener(g(e,t),n)},arguments)},__wbg_addEventListener_d6fb728fba6ad35c:function(){return b(function(u,e,t,n,a){u.addEventListener(g(e,t),n,a)},arguments)},__wbg_addPath_2b5ccbd0d0049498:function(u,e,t){u.addPath(e,t)},__wbg_appendChild_d5cbce3d5fa81471:function(){return b(function(u,e){return u.appendChild(e)},arguments)},__wbg_arrayBuffer_16433f17fbd74397:function(){return b(function(u){return u.arrayBuffer()},arguments)},__wbg_assign_b4bc9b9355dde46c:function(){return b(function(u,e,t){u.assign(g(e,t))},arguments)},__wbg_attachShader_26751604f00d1f1b:function(u,e,t){u.attachShader(e,t)},__wbg_attachShader_61baa58641ea664a:function(u,e,t){u.attachShader(e,t)},__wbg_b_e13835841694635f:function(u){return u.b},__wbg_baseURI_2009585b672a389a:function(){return b(function(u,e){let t=e.baseURI;var n=v(t)?0:A(t,_.__wbindgen_malloc,_.__wbindgen_realloc),a=y;F().setInt32(u+4,a,!0),F().setInt32(u+0,n,!0)},arguments)},__wbg_beginQuery_444a51812fdbf958:function(u,e,t){u.beginQuery(e>>>0,t)},__wbg_beginRenderPass_0d07417115f8f7c8:function(){return b(function(u,e){return u.beginRenderPass(e)},arguments)},__wbg_bezierCurveTo_6c962e111be3f1d0:function(u,e,t,n,a,o,i){u.bezierCurveTo(e,t,n,a,o,i)},__wbg_bindAttribLocation_1e182a50e1556784:function(u,e,t,n,a){u.bindAttribLocation(e,t>>>0,g(n,a))},__wbg_bindAttribLocation_9cc5ab15df1d042d:function(u,e,t,n,a){u.bindAttribLocation(e,t>>>0,g(n,a))},__wbg_bindBufferRange_5a8d28ef662d8746:function(u,e,t,n,a,o){u.bindBufferRange(e>>>0,t>>>0,n,a,o)},__wbg_bindBuffer_1fb12d083d2a22af:function(u,e,t){u.bindBuffer(e>>>0,t)},__wbg_bindBuffer_31cb159ab5dc5ba7:function(u,e,t){u.bindBuffer(e>>>0,t)},__wbg_bindFramebuffer_32ce672324ce8a16:function(u,e,t){u.bindFramebuffer(e>>>0,t)},__wbg_bindFramebuffer_e620067056f9316f:function(u,e,t){u.bindFramebuffer(e>>>0,t)},__wbg_bindRenderbuffer_765cffe23b9c36f7:function(u,e,t){u.bindRenderbuffer(e>>>0,t)},__wbg_bindRenderbuffer_9b313332bd7aa049:function(u,e,t){u.bindRenderbuffer(e>>>0,t)},__wbg_bindSampler_28b0a4c34c6f96d4:function(u,e,t){u.bindSampler(e>>>0,t)},__wbg_bindTexture_4c54ffb64c33564f:function(u,e,t){u.bindTexture(e>>>0,t)},__wbg_bindTexture_6fe86367f6be8f59:function(u,e,t){u.bindTexture(e>>>0,t)},__wbg_bindVertexArrayOES_96a4898652eac0d8:function(u,e){u.bindVertexArrayOES(e)},__wbg_bindVertexArray_0185d931d681d806:function(u,e){u.bindVertexArray(e)},__wbg_blendColor_402572bc445d3ac3:function(u,e,t,n,a){u.blendColor(e,t,n,a)},__wbg_blendColor_af92968fedc595b1:function(u,e,t,n,a){u.blendColor(e,t,n,a)},__wbg_blendEquationSeparate_5ab35e46e7f48717:function(u,e,t){u.blendEquationSeparate(e>>>0,t>>>0)},__wbg_blendEquationSeparate_9ad084e8266b8e3c:function(u,e,t){u.blendEquationSeparate(e>>>0,t>>>0)},__wbg_blendEquation_4bab539169e7e865:function(u,e){u.blendEquation(e>>>0)},__wbg_blendEquation_502ed4c6af5bf8ee:function(u,e){u.blendEquation(e>>>0)},__wbg_blendFuncSeparate_2e4d259caaba517e:function(u,e,t,n,a){u.blendFuncSeparate(e>>>0,t>>>0,n>>>0,a>>>0)},__wbg_blendFuncSeparate_66688b15ecc6529c:function(u,e,t,n,a){u.blendFuncSeparate(e>>>0,t>>>0,n>>>0,a>>>0)},__wbg_blendFunc_b7f382e97db2fd5b:function(u,e,t){u.blendFunc(e>>>0,t>>>0)},__wbg_blendFunc_d908118bbb181928:function(u,e,t){u.blendFunc(e>>>0,t>>>0)},__wbg_blitFramebuffer_20b32de88a3097b1:function(u,e,t,n,a,o,i,s,l,d,p){u.blitFramebuffer(e,t,n,a,o,i,s,l,d>>>0,p>>>0)},__wbg_body_d6eca0586d628e3c:function(u){let e=u.body;return v(e)?0:B(e)},__wbg_body_eb2e7e7701fa47ae:function(u){let e=u.body;return v(e)?0:B(e)},__wbg_bufferData_1dd2939db2d88d82:function(u,e,t,n){u.bufferData(e>>>0,t,n>>>0)},__wbg_bufferData_69a44ade0864ba2b:function(u,e,t,n){u.bufferData(e>>>0,t,n>>>0)},__wbg_bufferData_6c10d3e07ec9a2a9:function(u,e,t,n){u.bufferData(e>>>0,t,n>>>0)},__wbg_bufferData_bd2b8bde42f33479:function(u,e,t,n,a){u.bufferData(e>>>0,ou(t,n),a>>>0)},__wbg_bufferData_d359d1c797b8e8b7:function(u,e,t,n){u.bufferData(e>>>0,t,n>>>0)},__wbg_bufferSubData_4f6063d50303b61d:function(u,e,t,n){u.bufferSubData(e>>>0,t,n)},__wbg_bufferSubData_64b69f468a0d3048:function(u,e,t,n){u.bufferSubData(e>>>0,t,n)},__wbg_buffer_78291c0e094ccf99:function(u){return u.buffer},__wbg_button_3963e81aec2b2f60:function(u){return u.button},__wbg_buttons_4a8c6d3d822b6038:function(u){return u.buttons},__wbg_byobRequest_f8b1c89429b77545:function(u){let e=u.byobRequest;return v(e)?0:B(e)},__wbg_byteLength_336bc7d303511ba0:function(u){return u.byteLength},__wbg_byteOffset_2b1d5b10453ce198:function(u){return u.byteOffset},__wbg_c_c811405a34442426:function(u){return u.c},__wbg_callExternalInterface_48bd6e045cdb5d83:function(){return b(function(u,e,t,n){var a=j4(t,n);return _.__wbindgen_free(t,n*4,4),jt(g(u,e),a)},arguments)},__wbg_callFSCommand_e64bcf2c24d1a9a8:function(){return b(function(u,e,t,n,a){return u.callFSCommand(g(e,t),g(n,a))},arguments)},__wbg_call_1c5886ab9c57d1c7:function(){return b(function(u,e){return u.call(e)},arguments)},__wbg_call_35dba3c747ad7521:function(){return b(function(u,e,t){return u.call(e,t)},arguments)},__wbg_cancelAnimationFrame_58acec8573d45a99:function(){return b(function(u,e){u.cancelAnimationFrame(e)},arguments)},__wbg_clearBufferfv_ccbb43fb098f1912:function(u,e,t,n,a){u.clearBufferfv(e>>>0,t,$(n,a))},__wbg_clearBufferiv_8b1c68299632478f:function(u,e,t,n,a){u.clearBufferiv(e>>>0,t,Eu(n,a))},__wbg_clearBufferuiv_cd72147d09d432e8:function(u,e,t,n,a){u.clearBufferuiv(e>>>0,t,Iu(n,a))},__wbg_clearColor_c4271a8227ced504:function(u,e,t,n,a){u.clearColor(e,t,n,a)},__wbg_clearDepth_887000180cc9eb2e:function(u,e){u.clearDepth(e)},__wbg_clearDepth_c4897278afd894a9:function(u,e){u.clearDepth(e)},__wbg_clearRect_66721231b69373f5:function(u,e,t,n,a){u.clearRect(e,t,n,a)},__wbg_clearRect_81c3c80fbe793b63:function(u,e,t,n,a){u.clearRect(e,t,n,a)},__wbg_clearStencil_3d39149452a2f872:function(u,e){u.clearStencil(e)},__wbg_clearStencil_96978923f9c6fb1f:function(u,e){u.clearStencil(e)},__wbg_clear_20f7614cd20df101:function(u,e){u.clear(e>>>0)},__wbg_clear_332f205d7e52df87:function(u,e){u.clear(e>>>0)},__wbg_click_cdf5981a6746a4b8:function(u){u.click()},__wbg_clientHeight_834c029be3d903a7:function(u){return u.clientHeight},__wbg_clientWaitSync_8800b42d1c534e00:function(u,e,t,n){return u.clientWaitSync(e,t>>>0,n>>>0)},__wbg_clientWidth_ad03e8eb6c2b0c56:function(u){return u.clientWidth},__wbg_clip_186ecc3c70af5766:function(u,e,t){u.clip(e,y0[t])},__wbg_clipboardData_05651f46357b67bc:function(u){let e=u.clipboardData;return v(e)?0:B(e)},__wbg_clipboard_4fea7f044e5b8637:function(u){return u.clipboard},__wbg_closePath_4580feb19a1218cc:function(u){u.closePath()},__wbg_closeVirtualKeyboard_c7c9204806fb4158:function(u){u.closeVirtualKeyboard()},__wbg_close_0a7ad9b918faec6d:function(){return b(function(u,e){u.close(e)},arguments)},__wbg_close_4d8c26ce7459660f:function(){return b(function(u){return u.close()},arguments)},__wbg_close_7292def578949963:function(){return b(function(u,e,t,n){u.close(e,g(t,n))},arguments)},__wbg_close_72f69f5f2de2bc73:function(){return b(function(u){u.close()},arguments)},__wbg_close_923aebe6bdeee300:function(u){u.close()},__wbg_close_97cdb44c3a7878f6:function(){return b(function(u){u.close()},arguments)},__wbg_close_b857478a8d4c1a16:function(){return b(function(u){u.close()},arguments)},__wbg_code_1bac1fd03147d97e:function(u,e){let t=e.code,n=A(t,_.__wbindgen_malloc,_.__wbindgen_realloc),a=y;F().setInt32(u+4,a,!0),F().setInt32(u+0,n,!0)},__wbg_code_e2719108dd8e1fec:function(u){return u.code},__wbg_colorMask_5646450fe1f1b723:function(u,e,t,n,a){u.colorMask(e!==0,t!==0,n!==0,a!==0)},__wbg_colorMask_8fca508f44773327:function(u,e,t,n,a){u.colorMask(e!==0,t!==0,n!==0,a!==0)},__wbg_compileShader_4ede19e4fc1bebce:function(u,e){u.compileShader(e)},__wbg_compileShader_ac457ada9042f08e:function(u,e){u.compileShader(e)},__wbg_compressedTexSubImage2D_0968a85385b7c463:function(u,e,t,n,a,o,i,s,l,d){u.compressedTexSubImage2D(e>>>0,t,n,a,o,i,s>>>0,l,d)},__wbg_compressedTexSubImage2D_45987d7f0210d36f:function(u,e,t,n,a,o,i,s,l){u.compressedTexSubImage2D(e>>>0,t,n,a,o,i,s>>>0,l)},__wbg_compressedTexSubImage2D_a39446fce0a68ad9:function(u,e,t,n,a,o,i,s,l){u.compressedTexSubImage2D(e>>>0,t,n,a,o,i,s>>>0,l)},__wbg_compressedTexSubImage3D_3da84908295b8ec3:function(u,e,t,n,a,o,i,s,l,d,p,x){u.compressedTexSubImage3D(e>>>0,t,n,a,o,i,s,l,d>>>0,p,x)},__wbg_compressedTexSubImage3D_c0bc017057e3942a:function(u,e,t,n,a,o,i,s,l,d,p){u.compressedTexSubImage3D(e>>>0,t,n,a,o,i,s,l,d>>>0,p)},__wbg_configure_3edaaed280bc6de8:function(){return b(function(u,e){u.configure(e)},arguments)},__wbg_configure_f99faab92b5e744d:function(){return b(function(u,e){u.configure(e)},arguments)},__wbg_confirm_f1128d5b70df2707:function(){return b(function(u,e,t){return u.confirm(g(e,t))},arguments)},__wbg_connect_d2a36cf1f5a1ec54:function(){return b(function(u,e){return u.connect(e)},arguments)},__wbg_contains_3ba0161eb6906b95:function(u,e){return u.contains(e)},__wbg_copyBufferSubData_e5dc2aab90456f99:function(u,e,t,n,a,o){u.copyBufferSubData(e>>>0,t>>>0,n,a,o)},__wbg_copyBufferToBuffer_7b074d535b0f5d07:function(){return b(function(u,e,t,n,a,o){u.copyBufferToBuffer(e,t,n,a,o)},arguments)},__wbg_copyBufferToBuffer_e590dbbb1f6af2a1:function(){return b(function(u,e,t,n,a){u.copyBufferToBuffer(e,t,n,a)},arguments)},__wbg_copyBufferToTexture_8b78004f9c083aa9:function(){return b(function(u,e,t,n){u.copyBufferToTexture(e,t,n)},arguments)},__wbg_copyTexSubImage2D_188da734d1c8aa07:function(u,e,t,n,a,o,i,s,l){u.copyTexSubImage2D(e>>>0,t,n,a,o,i,s,l)},__wbg_copyTexSubImage2D_84d99fa40fabace0:function(u,e,t,n,a,o,i,s,l){u.copyTexSubImage2D(e>>>0,t,n,a,o,i,s,l)},__wbg_copyTexSubImage3D_89064e67340a38b3:function(u,e,t,n,a,o,i,s,l,d){u.copyTexSubImage3D(e>>>0,t,n,a,o,i,s,l,d)},__wbg_copyTextureToBuffer_2875a5413ff69267:function(){return b(function(u,e,t,n){u.copyTextureToBuffer(e,t,n)},arguments)},__wbg_copyTextureToTexture_fdb16e2209c16e73:function(){return b(function(u,e,t,n){u.copyTextureToTexture(e,t,n)},arguments)},__wbg_copyToAudioBufferInterleaved_97e228a854464a2e:function(u,e,t){At(u,$(e,t))},__wbg_copyTo_394d7e9635015a1f:function(u,e,t){return u.copyTo(ou(e,t))},__wbg_createBindGroupLayout_45e16e6a488ebf6b:function(){return b(function(u,e){return u.createBindGroupLayout(e)},arguments)},__wbg_createBindGroup_ec4dc4d9e46e1104:function(u,e){return u.createBindGroup(e)},__wbg_createBufferSource_3679674c3bfc1e4e:function(){return b(function(u){return u.createBufferSource()},arguments)},__wbg_createBuffer_44b37c222efbd326:function(u){let e=u.createBuffer();return v(e)?0:B(e)},__wbg_createBuffer_9b192707f1e81570:function(){return b(function(u,e,t,n){return u.createBuffer(e>>>0,t>>>0,n)},arguments)},__wbg_createBuffer_9f4e696755111e6a:function(){return b(function(u,e){return u.createBuffer(e)},arguments)},__wbg_createBuffer_af6c411fe2b091f8:function(u){let e=u.createBuffer();return v(e)?0:B(e)},__wbg_createCommandEncoder_a5136f45baaba888:function(u,e){return u.createCommandEncoder(e)},__wbg_createElementNS_f18ede2d74f15ea1:function(){return b(function(u,e,t,n,a){return u.createElementNS(e===0?void 0:g(e,t),g(n,a))},arguments)},__wbg_createElement_7f42344eee7bb810:function(){return b(function(u,e,t){return u.createElement(g(e,t))},arguments)},__wbg_createFramebuffer_4dc2fb6bd93463a5:function(u){let e=u.createFramebuffer();return v(e)?0:B(e)},__wbg_createFramebuffer_e6d8917bf9291c65:function(u){let e=u.createFramebuffer();return v(e)?0:B(e)},__wbg_createLinearGradient_d16f7c26c44e0b0a:function(u,e,t,n,a){return u.createLinearGradient(e,t,n,a)},__wbg_createObjectURL_da379bd6bf9a91c6:function(){return b(function(u,e){let t=URL.createObjectURL(e),n=A(t,_.__wbindgen_malloc,_.__wbindgen_realloc),a=y;F().setInt32(u+4,a,!0),F().setInt32(u+0,n,!0)},arguments)},__wbg_createPattern_f95263b497f37f3c:function(){return b(function(u,e,t,n){let a=u.createPattern(e,g(t,n));return v(a)?0:B(a)},arguments)},__wbg_createPipelineLayout_a955ff1e35a63634:function(u,e){return u.createPipelineLayout(e)},__wbg_createProgram_2ebbd17565e0ede7:function(u){let e=u.createProgram();return v(e)?0:B(e)},__wbg_createProgram_81b37242eadef893:function(u){let e=u.createProgram();return v(e)?0:B(e)},__wbg_createQuerySet_fc2971127161e550:function(){return b(function(u,e){return u.createQuerySet(e)},arguments)},__wbg_createQuery_5ef5edffbd3a678d:function(u){let e=u.createQuery();return v(e)?0:B(e)},__wbg_createRadialGradient_c816f53e6e0afb32:function(){return b(function(u,e,t,n,a,o,i){return u.createRadialGradient(e,t,n,a,o,i)},arguments)},__wbg_createRenderPipeline_5147343dc33b1e18:function(){return b(function(u,e){return u.createRenderPipeline(e)},arguments)},__wbg_createRenderbuffer_be624f81e06a0cfd:function(u){let e=u.createRenderbuffer();return v(e)?0:B(e)},__wbg_createRenderbuffer_cd2638d5dda9c277:function(u){let e=u.createRenderbuffer();return v(e)?0:B(e)},__wbg_createSampler_2fe8901be471a83a:function(u,e){return u.createSampler(e)},__wbg_createSampler_f1aedbf47c21745a:function(u){let e=u.createSampler();return v(e)?0:B(e)},__wbg_createShaderModule_f540847678b68e08:function(u,e){return u.createShaderModule(e)},__wbg_createShader_9a8e5f335caac850:function(u,e){let t=u.createShader(e>>>0);return v(t)?0:B(t)},__wbg_createShader_f8638cf4c19a1d2d:function(u,e){let t=u.createShader(e>>>0);return v(t)?0:B(t)},__wbg_createTexture_42c791197006c64a:function(u){let e=u.createTexture();return v(e)?0:B(e)},__wbg_createTexture_5e05f1b82904ab79:function(){return b(function(u,e){return u.createTexture(e)},arguments)},__wbg_createTexture_c74740f68b5c2a93:function(u){let e=u.createTexture();return v(e)?0:B(e)},__wbg_createVertexArrayOES_f7e8c94194c4e075:function(u){let e=u.createVertexArrayOES();return v(e)?0:B(e)},__wbg_createVertexArray_abd18ded26b75653:function(u){let e=u.createVertexArray();return v(e)?0:B(e)},__wbg_createView_e5524224d95f3815:function(){return b(function(u,e){return u.createView(e)},arguments)},__wbg_ctrlKey_8f6cb44d63052c81:function(u){return u.ctrlKey},__wbg_cullFace_053fc24c214cae86:function(u,e){u.cullFace(e>>>0)},__wbg_cullFace_94e1cd382e8b654f:function(u,e){u.cullFace(e>>>0)},__wbg_currentTarget_81d519ad9e5a92ec:function(u){let e=u.currentTarget;return v(e)?0:B(e)},__wbg_currentTime_5594ee0e8ef1889a:function(u){return u.currentTime},__wbg_d_fda8f6ed85d1e057:function(u){return u.d},__wbg_data_51774c2dcd0a0e9f:function(u,e){let t=e.data,n=h0(t,_.__wbindgen_malloc),a=y;F().setInt32(u+4,a,!0),F().setInt32(u+0,n,!0)},__wbg_data_57d8ce4eb5f0a433:function(u){return u.data},__wbg_decodeQueueSize_cc0c71f3c63c501b:function(u){return u.decodeQueueSize},__wbg_decode_cba6160770a46397:function(){return b(function(u,e){u.decode(e)},arguments)},__wbg_deleteBuffer_42bd497a20b76d88:function(u,e){u.deleteBuffer(e)},__wbg_deleteBuffer_50f20219abee4d05:function(u,e){u.deleteBuffer(e)},__wbg_deleteFramebuffer_073235a01c2a0a28:function(u,e){u.deleteFramebuffer(e)},__wbg_deleteFramebuffer_07fcc16563d17920:function(u,e){u.deleteFramebuffer(e)},__wbg_deleteProgram_0191056307686073:function(u,e){u.deleteProgram(e)},__wbg_deleteProgram_ee7f1925cb856dc2:function(u,e){u.deleteProgram(e)},__wbg_deleteQuery_4624acbf9cbfc6e2:function(u,e){u.deleteQuery(e)},__wbg_deleteRenderbuffer_570117534d9608a1:function(u,e){u.deleteRenderbuffer(e)},__wbg_deleteRenderbuffer_ba4a805dfac20358:function(u,e){u.deleteRenderbuffer(e)},__wbg_deleteSampler_527e8d31f81669d9:function(u,e){u.deleteSampler(e)},__wbg_deleteShader_2558228a4ef7373e:function(u,e){u.deleteShader(e)},__wbg_deleteShader_413961eb94f5c67c:function(u,e){u.deleteShader(e)},__wbg_deleteSync_11f80510355180d6:function(u,e){u.deleteSync(e)},__wbg_deleteTexture_0ccd278d6db819ff:function(u,e){u.deleteTexture(e)},__wbg_deleteTexture_aadf9716c394d7be:function(u,e){u.deleteTexture(e)},__wbg_deleteVertexArrayOES_e43a9a425587d52b:function(u,e){u.deleteVertexArrayOES(e)},__wbg_deleteVertexArray_106030034355d246:function(u,e){u.deleteVertexArray(e)},__wbg_delete_daeb0136382e63b0:function(){return b(function(u,e,t){delete u[g(e,t)]},arguments)},__wbg_deltaMode_1eedd4132dd540ba:function(u){return u.deltaMode},__wbg_deltaY_13780a1f1e6d6f8c:function(u){return u.deltaY},__wbg_depthFunc_6c6f948417f5bde4:function(u,e){u.depthFunc(e>>>0)},__wbg_depthFunc_bb3152f635a60ff2:function(u,e){u.depthFunc(e>>>0)},__wbg_depthMask_4e0075e07739355b:function(u,e){u.depthMask(e!==0)},__wbg_depthMask_bdc57b9e64c6b4d8:function(u,e){u.depthMask(e!==0)},__wbg_depthRange_0acaf3031a92d51d:function(u,e,t){u.depthRange(e,t)},__wbg_depthRange_e2d0a59942d33efd:function(u,e,t){u.depthRange(e,t)},__wbg_description_a6d69e2e949ce306:function(u,e){let t=e.description,n=A(t,_.__wbindgen_malloc,_.__wbindgen_realloc),a=y;F().setInt32(u+4,a,!0),F().setInt32(u+0,n,!0)},__wbg_destination_f6ba56e7f07829d0:function(u){return u.destination},__wbg_destroy_6e289142e39fe18b:function(u){u.destroy()},__wbg_devicePixelRatio_e60a2d12bfd01f78:function(u){return u.devicePixelRatio},__wbg_disableVertexAttribArray_98752beca840c3da:function(u,e){u.disableVertexAttribArray(e>>>0)},__wbg_disableVertexAttribArray_aee51b7f1a8ef4cc:function(u,e){u.disableVertexAttribArray(e>>>0)},__wbg_disable_2ad210ba5315372a:function(u,e){u.disable(e>>>0)},__wbg_disable_bb1df5a6c75eaecd:function(u,e){u.disable(e>>>0)},__wbg_dispatchEvent_d63878ba8477faa4:function(){return b(function(u,e){return u.dispatchEvent(e)},arguments)},__wbg_displayClipboardModal_e62fcecc743adf9e:function(u,e){u.displayClipboardModal(e!==0)},__wbg_displayMessage_8d4aabfee74dc059:function(u,e,t){u.displayMessage(g(e,t))},__wbg_displayRestoredFromBfcacheMessage_acac218ac8794776:function(u){u.displayRestoredFromBfcacheMessage()},__wbg_displayRootMovieDownloadFailedMessage_8e5e1142a571a59a:function(u,e,t,n){let a,o;try{a=t,o=n,u.displayRootMovieDownloadFailedMessage(e!==0,g(t,n))}finally{_.__wbindgen_free(a,o,1)}},__wbg_displayUnsupportedVideo_b53c4cc11005c3bd:function(u,e,t){u.displayUnsupportedVideo(g(e,t))},__wbg_document_ac38448dbfd31a57:function(u){let e=u.document;return v(e)?0:B(e)},__wbg_done_669171204c3dcae2:function(u){return u.done},__wbg_drawArraysInstancedANGLE_cb3b87925641d5b9:function(u,e,t,n,a){u.drawArraysInstancedANGLE(e>>>0,t,n,a)},__wbg_drawArraysInstanced_45317b22bbf7ffe8:function(u,e,t,n,a){u.drawArraysInstanced(e>>>0,t,n,a)},__wbg_drawArrays_02c354e377984441:function(u,e,t,n){u.drawArrays(e>>>0,t,n)},__wbg_drawArrays_b2004a40c212065c:function(u,e,t,n){u.drawArrays(e>>>0,t,n)},__wbg_drawBuffersWEBGL_0b4935290cba977e:function(u,e){u.drawBuffersWEBGL(e)},__wbg_drawBuffers_f07f796e50bb0077:function(u,e){u.drawBuffers(e)},__wbg_drawElementsInstancedANGLE_8179cb41f5862831:function(u,e,t,n,a,o){u.drawElementsInstancedANGLE(e>>>0,t,n>>>0,a,o)},__wbg_drawElementsInstanced_07717eeb890435e9:function(u,e,t,n,a,o){u.drawElementsInstanced(e>>>0,t,n>>>0,a,o)},__wbg_drawElements_39fd9be525b4845b:function(u,e,t,n,a){u.drawElements(e>>>0,t,n>>>0,a)},__wbg_drawImage_87a05b54f458ec06:function(){return b(function(u,e,t,n,a,o,i,s,l,d){u.drawImage(e,t,n,a,o,i,s,l,d)},arguments)},__wbg_drawIndexed_8bcec1419f35c7a6:function(u,e,t,n,a,o){u.drawIndexed(e>>>0,t>>>0,n>>>0,a,o>>>0)},__wbg_draw_977efcdcd4b12838:function(u,e,t,n,a){u.draw(e>>>0,t>>>0,n>>>0,a>>>0)},__wbg_drawingBufferHeight_9574a81ca1940829:function(u){return u.drawingBufferHeight},__wbg_drawingBufferWidth_95a3d167a67d18dc:function(u){return u.drawingBufferWidth},__wbg_e_59a2a263244aebfc:function(u){return u.e},__wbg_enableVertexAttribArray_90f1a9f570379c36:function(u,e){u.enableVertexAttribArray(e>>>0)},__wbg_enableVertexAttribArray_b072ffcbe4f26e2b:function(u,e){u.enableVertexAttribArray(e>>>0)},__wbg_enable_17346ff3b2257cae:function(u,e){u.enable(e>>>0)},__wbg_enable_db1e433ea267f29b:function(u,e){u.enable(e>>>0)},__wbg_endQuery_0434371d408e59b7:function(u,e){u.endQuery(e>>>0)},__wbg_end_3bbedaa037606029:function(u){u.end()},__wbg_enqueue_7d68a21eda78e72f:function(){return b(function(u,e){u.enqueue(e)},arguments)},__wbg_entries_7774d489e1da5f4f:function(u){return Object.entries(u)},__wbg_error_757e9472f8410341:function(u,e){let t,n;try{t=u,n=e,console.error(g(u,e))}finally{_.__wbindgen_free(t,n,1)}},__wbg_error_b1b10620f3d0a4b8:function(u){return u.error},__wbg_execCommand_cd03aa5ebc21f204:function(){return b(function(u,e,t){return u.execCommand(g(e,t))},arguments)},__wbg_f_ea46ea3f61f48c32:function(u){return u.f},__wbg_features_05f2c29f778eefeb:function(u){return u.features},__wbg_features_c00dd668abf7e418:function(u){return u.features},__wbg_fenceSync_57ab30f550e5a5a2:function(u,e,t){let n=u.fenceSync(e>>>0,t>>>0);return v(n)?0:B(n)},__wbg_fetch_729fad2e5272298f:function(u,e){return u.fetch(e)},__wbg_files_56a897754f75826b:function(u){let e=u.files;return v(e)?0:B(e)},__wbg_fillRect_3077c0e38eb34cd1:function(u,e,t,n,a){u.fillRect(e,t,n,a)},__wbg_fillText_1b1e3dfee622d89d:function(){return b(function(u,e,t,n,a){u.fillText(g(e,t),n,a)},arguments)},__wbg_fill_99bc71dde47c30ec:function(u,e,t){u.fill(e,y0[t])},__wbg_finish_49529a046631ad9a:function(u){return u.finish()},__wbg_finish_678df663961386ff:function(u,e){return u.finish(e)},__wbg_finish_81c066eb195fc8a9:function(u){u.finish()},__wbg_finish_94865fee5c90da6b:function(u){u.finish()},__wbg_flush_2a8fa6766a4f3ada:function(u){u.flush()},__wbg_flush_918ffb9cfebcbaab:function(u){u.flush()},__wbg_focus_77d7483c7b2b9f30:function(){return b(function(u){u.focus()},arguments)},__wbg_focus_c7d4fe3aba923a18:function(){return b(function(u,e){u.focus(e)},arguments)},__wbg_fontBoundingBoxAscent_c77b10412fdb331d:function(u){return u.fontBoundingBoxAscent},__wbg_fontBoundingBoxDescent_63ee2689f66ed207:function(u){return u.fontBoundingBoxDescent},__wbg_format_41beb9ccd4250e97:function(u){let e=u.format;return v(e)?24:(on.indexOf(e)+1||24)-1},__wbg_framebufferRenderbuffer_5736a8553be94035:function(u,e,t,n,a){u.framebufferRenderbuffer(e>>>0,t>>>0,n>>>0,a)},__wbg_framebufferRenderbuffer_e0c873b9f296443d:function(u,e,t,n,a){u.framebufferRenderbuffer(e>>>0,t>>>0,n>>>0,a)},__wbg_framebufferTexture2D_8584b49a205ffe5b:function(u,e,t,n,a,o){u.framebufferTexture2D(e>>>0,t>>>0,n>>>0,a,o)},__wbg_framebufferTexture2D_9abab99d6209666a:function(u,e,t,n,a,o){u.framebufferTexture2D(e>>>0,t>>>0,n>>>0,a,o)},__wbg_framebufferTextureLayer_e236352620170c5a:function(u,e,t,n,a,o){u.framebufferTextureLayer(e>>>0,t>>>0,n,a,o)},__wbg_framebufferTextureMultiviewOVR_9b89dd83134856d3:function(u,e,t,n,a,o,i){u.framebufferTextureMultiviewOVR(e>>>0,t>>>0,n,a,o,i)},__wbg_fromEntries_464704b0ede47aaf:function(){return b(function(u){return Object.fromEntries(u)},arguments)},__wbg_frontFace_188579d7bba462b1:function(u,e){u.frontFace(e>>>0)},__wbg_frontFace_19294c82ae89fa71:function(u,e){u.frontFace(e>>>0)},__wbg_getAttribLocation_bddb3abf7c5c5fc0:function(u,e,t,n){return u.getAttribLocation(e,g(t,n))},__wbg_getBufferSubData_d1d7ad69c40ea085:function(u,e,t,n){u.getBufferSubData(e>>>0,t,n)},__wbg_getContext_123ddade3a0fb2f5:function(){return b(function(u,e,t,n){let a=u.getContext(g(e,t),n);return v(a)?0:B(a)},arguments)},__wbg_getContext_53c8c42beb820370:function(){return b(function(u,e,t,n){let a=u.getContext(g(e,t),n);return v(a)?0:B(a)},arguments)},__wbg_getContext_71c33f14b63da593:function(){return b(function(u,e,t){let n=u.getContext(g(e,t));return v(n)?0:B(n)},arguments)},__wbg_getContext_c5236e0057b35024:function(){return b(function(u,e,t){let n=u.getContext(g(e,t));return v(n)?0:B(n)},arguments)},__wbg_getCurrentTexture_de7133bb1a828045:function(){return b(function(u){return u.getCurrentTexture()},arguments)},__wbg_getData_7b73a3e658ca866b:function(){return b(function(u,e,t,n){let a=e.getData(g(t,n)),o=A(a,_.__wbindgen_malloc,_.__wbindgen_realloc),i=y;F().setInt32(u+4,i,!0),F().setInt32(u+0,o,!0)},arguments)},__wbg_getError_417e3c195ccd57de:function(u){return u.getError()},__wbg_getExtension_69f46e4b97514707:function(){return b(function(u,e,t){let n=u.getExtension(g(e,t));return v(n)?0:B(n)},arguments)},__wbg_getExtension_8e8c3be603d4f5ce:function(){return b(function(u,e,t){let n=u.getExtension(g(e,t));return v(n)?0:B(n)},arguments)},__wbg_getGamepads_2493dee1cac4f38b:function(){return b(function(u){return u.getGamepads()},arguments)},__wbg_getImageData_251c6e7a33a280e5:function(){return b(function(u,e,t,n,a){return u.getImageData(e,t,n,a)},arguments)},__wbg_getIndexedParameter_fa6cca29d50de787:function(){return b(function(u,e,t){return u.getIndexedParameter(e>>>0,t>>>0)},arguments)},__wbg_getMappedRange_cd3dc2fcd533d3b9:function(){return b(function(u,e,t){return u.getMappedRange(e,t)},arguments)},__wbg_getObjectId_8a1c4ab6004d4954:function(u,e){let t=e.getObjectId();var n=v(t)?0:A(t,_.__wbindgen_malloc,_.__wbindgen_realloc),a=y;F().setInt32(u+4,a,!0),F().setInt32(u+0,n,!0)},__wbg_getParameter_19325d4aa1b66856:function(){return b(function(u,e){return u.getParameter(e>>>0)},arguments)},__wbg_getParameter_7ddbe9f9606f6a80:function(){return b(function(u,e){return u.getParameter(e>>>0)},arguments)},__wbg_getPreferredCanvasFormat_f775f4ebe1768892:function(u){let e=u.getPreferredCanvasFormat();return(pu.indexOf(e)+1||102)-1},__wbg_getProgramInfoLog_50a07d12dddd0da6:function(u,e,t){let n=e.getProgramInfoLog(t);var a=v(n)?0:A(n,_.__wbindgen_malloc,_.__wbindgen_realloc),o=y;F().setInt32(u+4,o,!0),F().setInt32(u+0,a,!0)},__wbg_getProgramInfoLog_72665662cf78b5a2:function(u,e,t){let n=e.getProgramInfoLog(t);var a=v(n)?0:A(n,_.__wbindgen_malloc,_.__wbindgen_realloc),o=y;F().setInt32(u+4,o,!0),F().setInt32(u+0,a,!0)},__wbg_getProgramParameter_1f5cceb73030e823:function(u,e,t){return u.getProgramParameter(e,t>>>0)},__wbg_getProgramParameter_41e1ea6f52a71ba5:function(u,e,t){return u.getProgramParameter(e,t>>>0)},__wbg_getQueryParameter_fa2ce36cfdedc862:function(u,e,t){return u.getQueryParameter(e,t>>>0)},__wbg_getRandomValues_436a51d0629d84e1:function(){return b(function(u,e){globalThis.crypto.getRandomValues(ou(u,e))},arguments)},__wbg_getReader_398eec253ccf8f53:function(){return b(function(u){return u.getReader()},arguments)},__wbg_getRootNode_f79810b049364fd5:function(u){return u.getRootNode()},__wbg_getShaderInfoLog_337a0567e83283d1:function(u,e,t){let n=e.getShaderInfoLog(t);var a=v(n)?0:A(n,_.__wbindgen_malloc,_.__wbindgen_realloc),o=y;F().setInt32(u+4,o,!0),F().setInt32(u+0,a,!0)},__wbg_getShaderInfoLog_663a9b136ab42b32:function(u,e,t){let n=e.getShaderInfoLog(t);var a=v(n)?0:A(n,_.__wbindgen_malloc,_.__wbindgen_realloc),o=y;F().setInt32(u+4,o,!0),F().setInt32(u+0,a,!0)},__wbg_getShaderParameter_95d4ad40668ee798:function(u,e,t){return u.getShaderParameter(e,t>>>0)},__wbg_getShaderParameter_9e9aa18598294f3b:function(u,e,t){return u.getShaderParameter(e,t>>>0)},__wbg_getSupportedExtensions_63e3eaba880055c5:function(u){let e=u.getSupportedExtensions();return v(e)?0:B(e)},__wbg_getSupportedProfiles_7cd826b4eff5e8fc:function(u){let e=u.getSupportedProfiles();return v(e)?0:B(e)},__wbg_getSyncParameter_3eb3ecefa061c5ee:function(u,e,t){return u.getSyncParameter(e,t>>>0)},__wbg_getTime_63fb0332e6c4ec17:function(u){return u.getTime()},__wbg_getTimezoneOffset_4baa793e0d3962a8:function(u){return u.getTimezoneOffset()},__wbg_getUniformBlockIndex_78264d4d94f8252d:function(u,e,t,n){return u.getUniformBlockIndex(e,g(t,n))},__wbg_getUniformLocation_11fd99fee70965dc:function(u,e,t,n){let a=u.getUniformLocation(e,g(t,n));return v(a)?0:B(a)},__wbg_getUniformLocation_c493d2f5f1a6213d:function(u,e,t,n){let a=u.getUniformLocation(e,g(t,n));return v(a)?0:B(a)},__wbg_get_36debceb6d43d7a1:function(u,e){let t=u[e>>>0];return v(t)?0:B(t)},__wbg_get_7473564f5d9fdd2a:function(){return b(function(u,e,t,n){let a=e.get(g(t,n));var o=v(a)?0:A(a,_.__wbindgen_malloc,_.__wbindgen_realloc),i=y;F().setInt32(u+4,i,!0),F().setInt32(u+0,o,!0)},arguments)},__wbg_get_836a517ee3483cda:function(u,e){let t=u[e>>>0];return v(t)?0:B(t)},__wbg_get_971a0c45d172643f:function(){return b(function(u,e){return Reflect.get(u,e)},arguments)},__wbg_get_c0c8f8d7da0c03dd:function(u,e){return u[e>>>0]},__wbg_get_done_ce5b5691b59c07f2:function(u){let e=u.done;return v(e)?16777215:e?1:0},__wbg_get_ed35166764b1a44e:function(){return b(function(u,e,t,n){let a=e[g(t,n)];var o=v(a)?0:A(a,_.__wbindgen_malloc,_.__wbindgen_realloc),i=y;F().setInt32(u+4,i,!0),F().setInt32(u+0,o,!0)},arguments)},__wbg_get_unchecked_e20b893aeafc3fca:function(u,e){return u[e>>>0]},__wbg_get_value_58309ba057b715e1:function(u){return u.value},__wbg_gpu_c7d57fb68edbac19:function(u){return u.gpu},__wbg_has_47b8eb16db92789a:function(u,e,t){return u.has(g(e,t))},__wbg_has_b3a6e6d0d28295fa:function(){return b(function(u,e){return Reflect.has(u,e)},arguments)},__wbg_headers_6dedf39f001ae99d:function(u){return u.headers},__wbg_headers_92567b07014384b9:function(u){return u.headers},__wbg_height_b0594a7850e20673:function(u){return u.height},__wbg_height_c25c887c11a170f2:function(u){return u.height},__wbg_height_e56f6fb197710e09:function(u){return u.height},__wbg_height_e6a5d9a72f05fc93:function(u){return u.height},__wbg_host_f512e97ce1222138:function(u){return u.host},__wbg_href_ab966bccc773240e:function(){return b(function(u,e){let t=e.href,n=A(t,_.__wbindgen_malloc,_.__wbindgen_realloc),a=y;F().setInt32(u+4,a,!0),F().setInt32(u+0,n,!0)},arguments)},__wbg_includes_a4b83ade703cb80b:function(u,e,t){return u.includes(e,t)},__wbg_info_3c45b8cfbbacab3b:function(u){return u.info},__wbg_instanceof_ArrayBuffer_993d02d2d254cad1:function(u){let e;try{e=u instanceof ArrayBuffer}catch{e=!1}return e},__wbg_instanceof_CanvasRenderingContext2d_d23139c3ef7651a3:function(u){let e;try{e=u instanceof CanvasRenderingContext2D}catch{e=!1}return e},__wbg_instanceof_Error_61d8a02a0f3383a1:function(u){let e;try{e=u instanceof Error}catch{e=!1}return e},__wbg_instanceof_GamepadButton_9c609e47a6145e8f:function(u){let e;try{e=u instanceof GamepadButton}catch{e=!1}return e},__wbg_instanceof_Gamepad_31b15eaf4b6abc5a:function(u){let e;try{e=u instanceof Gamepad}catch{e=!1}return e},__wbg_instanceof_HtmlAnchorElement_d90f42ba7073afb6:function(u){let e;try{e=u instanceof HTMLAnchorElement}catch{e=!1}return e},__wbg_instanceof_HtmlButtonElement_806e934e95055a80:function(u){let e;try{e=u instanceof HTMLButtonElement}catch{e=!1}return e},__wbg_instanceof_HtmlCanvasElement_327e7f7530c72bbd:function(u){let e;try{e=u instanceof HTMLCanvasElement}catch{e=!1}return e},__wbg_instanceof_HtmlDocument_a1109ab62f86ff41:function(u){let e;try{e=u instanceof HTMLDocument}catch{e=!1}return e},__wbg_instanceof_HtmlElement_6b02a3740edba922:function(u){let e;try{e=u instanceof HTMLElement}catch{e=!1}return e},__wbg_instanceof_HtmlFormElement_ab33e8c914cfe17d:function(u){let e;try{e=u instanceof HTMLFormElement}catch{e=!1}return e},__wbg_instanceof_HtmlInputElement_6077656bcaf1eb33:function(u){let e;try{e=u instanceof HTMLInputElement}catch{e=!1}return e},__wbg_instanceof_HtmlTextAreaElement_6d5fbbcef108f57a:function(u){let e;try{e=u instanceof HTMLTextAreaElement}catch{e=!1}return e},__wbg_instanceof_Node_ad9597995317f467:function(u){let e;try{e=u instanceof Node}catch{e=!1}return e},__wbg_instanceof_OffscreenCanvasRenderingContext2d_bf5c11dbcfe648e6:function(u){let e;try{e=u instanceof OffscreenCanvasRenderingContext2D}catch{e=!1}return e},__wbg_instanceof_Response_8f49efbd4bfd76d6:function(u){let e;try{e=u instanceof Response}catch{e=!1}return e},__wbg_instanceof_ShadowRoot_55844b1b54688323:function(u){let e;try{e=u instanceof ShadowRoot}catch{e=!1}return e},__wbg_instanceof_WebGl2RenderingContext_e27143c72f888655:function(u){let e;try{e=u instanceof WebGL2RenderingContext}catch{e=!1}return e},__wbg_instanceof_WebGlRenderingContext_7a2f73729caa1761:function(u){let e;try{e=u instanceof WebGLRenderingContext}catch{e=!1}return e},__wbg_instanceof_Window_5625ff9937037a38:function(u){let e;try{e=u instanceof Window}catch{e=!1}return e},__wbg_invalidateFramebuffer_9a711eeb3940aba0:function(){return b(function(u,e,t){u.invalidateFramebuffer(e>>>0,t)},arguments)},__wbg_inverse_979493bf592e8237:function(u){return u.inverse()},__wbg_isActive_030dfade2dac2b18:function(u){return u.isActive},__wbg_isArray_6339f732981044bf:function(u){return Array.isArray(u)},__wbg_isFallbackAdapter_3acf34ef5402fce5:function(u){return u.isFallbackAdapter},__wbg_isVirtualKeyboardFocused_6a8233fa833e0af9:function(u){return u.isVirtualKeyboardFocused()},__wbg_is_86be747e88e872fb:function(u,e){return Object.is(u,e)},__wbg_key_d1b2fd5ee42567c0:function(u,e){let t=e.key,n=A(t,_.__wbindgen_malloc,_.__wbindgen_realloc),a=y;F().setInt32(u+4,a,!0),F().setInt32(u+0,n,!0)},__wbg_label_0752a49b0bb6f2c4:function(u,e){let t=e.label,n=A(t,_.__wbindgen_malloc,_.__wbindgen_realloc),a=y;F().setInt32(u+4,a,!0),F().setInt32(u+0,n,!0)},__wbg_language_8bf4dda293978baf:function(u,e){let t=e.language;var n=v(t)?0:A(t,_.__wbindgen_malloc,_.__wbindgen_realloc),a=y;F().setInt32(u+4,a,!0),F().setInt32(u+0,n,!0)},__wbg_lastModified_a866385c6ec928bb:function(u){return u.lastModified},__wbg_length_2dd58ff350b5afcd:function(u){return u.length},__wbg_length_36bd29c6848c2144:function(u){return u.length},__wbg_length_ecfa2c63d3d0d82c:function(u){return u.length},__wbg_length_fe334960471188ea:function(u){return u.length},__wbg_limits_a55115608ac6de8d:function(u){return u.limits},__wbg_limits_f4203404018656d1:function(u){return u.limits},__wbg_lineTo_55f2d19e97fe770d:function(u,e,t){u.lineTo(e,t)},__wbg_linkProgram_124252d16ea0ef40:function(u,e){u.linkProgram(e)},__wbg_linkProgram_dd3cfc19950a354c:function(u,e){u.linkProgram(e)},__wbg_localStorage_19bddab1e4cb2413:function(){return b(function(u){let e=u.localStorage;return v(e)?0:B(e)},arguments)},__wbg_location_00f2951912aef6cc:function(u){return u.location},__wbg_location_5d269cf0aa99107a:function(u){return u.location},__wbg_log_1f8cbb01c83d06c2:function(u,e,t,n,a,o,i,s){let l,d;try{l=u,d=e,console.log(g(u,e),g(t,n),g(a,o),g(i,s))}finally{_.__wbindgen_free(l,d,1)}},__wbg_log_a54ca6b45e09078a:function(u,e){let t,n;try{t=u,n=e,console.log(g(u,e))}finally{_.__wbindgen_free(t,n,1)}},__wbg_mapAsync_84aeaa5780c9b8c7:function(u,e,t,n){return u.mapAsync(e>>>0,t,n)},__wbg_mark_6b7f03786f5e4d61:function(u,e){performance.mark(g(u,e))},__wbg_matchMedia_0e2963d34f3ddd40:function(){return b(function(u,e,t){let n=u.matchMedia(g(e,t));return v(n)?0:B(n)},arguments)},__wbg_matches_72427e51457a4411:function(u){return u.matches},__wbg_maxBindGroupsPlusVertexBuffers_d6dffc4ad89f024c:function(u){return u.maxBindGroupsPlusVertexBuffers},__wbg_maxBindGroups_e8bcce17037d7413:function(u){return u.maxBindGroups},__wbg_maxBindingsPerBindGroup_ef08905e194a1e54:function(u){return u.maxBindingsPerBindGroup},__wbg_maxBufferSize_b1db4c8964be17cf:function(u){return u.maxBufferSize},__wbg_maxColorAttachmentBytesPerSample_ac08ed619898c87e:function(u){return u.maxColorAttachmentBytesPerSample},__wbg_maxColorAttachments_d1f42a41baed04ad:function(u){return u.maxColorAttachments},__wbg_maxComputeInvocationsPerWorkgroup_2fee70c64ef20a73:function(u){return u.maxComputeInvocationsPerWorkgroup},__wbg_maxComputeWorkgroupSizeX_2c2884390e0f2002:function(u){return u.maxComputeWorkgroupSizeX},__wbg_maxComputeWorkgroupSizeY_a6dbdf413372949b:function(u){return u.maxComputeWorkgroupSizeY},__wbg_maxComputeWorkgroupSizeZ_40ec8315d6a923ec:function(u){return u.maxComputeWorkgroupSizeZ},__wbg_maxComputeWorkgroupStorageSize_d0d1d2e746e81bcf:function(u){return u.maxComputeWorkgroupStorageSize},__wbg_maxComputeWorkgroupsPerDimension_61b16abcf0d80b79:function(u){return u.maxComputeWorkgroupsPerDimension},__wbg_maxDynamicStorageBuffersPerPipelineLayout_797d17e6e6944fdb:function(u){return u.maxDynamicStorageBuffersPerPipelineLayout},__wbg_maxDynamicUniformBuffersPerPipelineLayout_edb82f86942b7949:function(u){return u.maxDynamicUniformBuffersPerPipelineLayout},__wbg_maxInterStageShaderVariables_908ab3a923f07870:function(u){return u.maxInterStageShaderVariables},__wbg_maxSampledTexturesPerShaderStage_191dbad7e2506090:function(u){return u.maxSampledTexturesPerShaderStage},__wbg_maxSamplersPerShaderStage_cf1a5d29de6387c1:function(u){return u.maxSamplersPerShaderStage},__wbg_maxStorageBufferBindingSize_6c66dbb2e10b3ebf:function(u){return u.maxStorageBufferBindingSize},__wbg_maxStorageBuffersPerShaderStage_e9cde31564b6860e:function(u){return u.maxStorageBuffersPerShaderStage},__wbg_maxStorageTexturesPerShaderStage_80c81f127106f576:function(u){return u.maxStorageTexturesPerShaderStage},__wbg_maxTextureArrayLayers_2315e52a2a6ad4f6:function(u){return u.maxTextureArrayLayers},__wbg_maxTextureDimension1D_8adabbb69e668b5d:function(u){return u.maxTextureDimension1D},__wbg_maxTextureDimension2D_9023132dcda08d76:function(u){return u.maxTextureDimension2D},__wbg_maxTextureDimension3D_bb2e13eec8c6a78b:function(u){return u.maxTextureDimension3D},__wbg_maxUniformBufferBindingSize_825882c54699eb99:function(u){return u.maxUniformBufferBindingSize},__wbg_maxUniformBuffersPerShaderStage_5b1f83edc54e5013:function(u){return u.maxUniformBuffersPerShaderStage},__wbg_maxVertexAttributes_a026b2a337f0bdd5:function(u){return u.maxVertexAttributes},__wbg_maxVertexBufferArrayStride_ba288c75efda40ac:function(u){return u.maxVertexBufferArrayStride},__wbg_maxVertexBuffers_b40d07717d2856fd:function(u){return u.maxVertexBuffers},__wbg_measureText_138b46c6b2239fe9:function(){return b(function(u,e,t){return u.measureText(g(e,t))},arguments)},__wbg_measure_0e21b33a1c6e3a29:function(){return b(function(u,e,t,n){let a,o,i,s;try{a=u,o=e,i=t,s=n,performance.measure(g(u,e),g(t,n))}finally{_.__wbindgen_free(a,o,1),_.__wbindgen_free(i,s,1)}},arguments)},__wbg_message_88eda073e68b1d26:function(u,e){let t=e.message,n=A(t,_.__wbindgen_malloc,_.__wbindgen_realloc),a=y;F().setInt32(u+4,a,!0),F().setInt32(u+0,n,!0)},__wbg_message_c141d5e68716b595:function(u){return u.message},__wbg_message_ee1169351138f81d:function(u,e){let t=e.message,n=A(t,_.__wbindgen_malloc,_.__wbindgen_realloc),a=y;F().setInt32(u+4,a,!0),F().setInt32(u+0,n,!0)},__wbg_metaKey_917f037461143e51:function(u){return u.metaKey},__wbg_minStorageBufferOffsetAlignment_2c84ffed8659a936:function(u){return u.minStorageBufferOffsetAlignment},__wbg_minUniformBufferOffsetAlignment_35a3aa8f239bba4a:function(u){return u.minUniformBufferOffsetAlignment},__wbg_moveTo_b163e74b8926c626:function(u,e,t){u.moveTo(e,t)},__wbg_name_41b795553ec88cd8:function(u,e){let t=e.name,n=A(t,_.__wbindgen_malloc,_.__wbindgen_realloc),a=y;F().setInt32(u+4,a,!0),F().setInt32(u+0,n,!0)},__wbg_name_7adfb7f7f1539878:function(u){return u.name},__wbg_navigator_6cfdd5fa246d910f:function(u){return u.navigator},__wbg_navigator_e5c345298a9609cd:function(u){return u.navigator},__wbg_new_033da64d293f5a26:function(){return b(function(u){return new VideoDecoder(u)},arguments)},__wbg_new_0_f117d868b403dc07:function(){return new Date},__wbg_new_116be93542d39019:function(){return new Array},__wbg_new_1f27644530c822b2:function(){return b(function(){return new FileReader},arguments)},__wbg_new_20a7c62e9b30cbf7:function(){return b(function(u,e){return new WebSocket(g(u,e))},arguments)},__wbg_new_227d7c05414eb861:function(){return new Error},__wbg_new_358857d90afd5a2d:function(u,e){return new Error(g(u,e))},__wbg_new_3ce973d9e04baf94:function(){return b(function(u){return new EncodedVideoChunk(u)},arguments)},__wbg_new_418fb92a013d5930:function(u,e){try{var t={a:u,b:e},n=(a,o)=>{let i=t.a;t.a=0;try{return It(i,t.b,a,o)}finally{t.a=i}};return new Promise(n)}finally{t.a=0}},__wbg_new_652118cdee90118f:function(){return b(function(u,e){return new OffscreenCanvas(u>>>0,e>>>0)},arguments)},__wbg_new_6fa4b00b7fe13e4b:function(){return b(function(){return new Path2D},arguments)},__wbg_new_77cc4f4f472aeb81:function(u){return new Uint8Array(u)},__wbg_new_ebe3e0f6837f0879:function(){return new Object},__wbg_new_ec007c098ac92ebf:function(){return b(function(){return new DOMMatrix},arguments)},__wbg_new_f9d6489212f3b2b3:function(u){return new Date(u)},__wbg_new_from_slice_3eea173078478cfe:function(u,e){return new Uint8Array(ou(u,e))},__wbg_new_typed_ad9b105a7be50737:function(){return new Object},__wbg_new_typed_cceaf62d8d95e9f2:function(u,e){try{var t={a:u,b:e},n=(a,o)=>{let i=t.a;t.a=0;try{return It(i,t.b,a,o)}finally{t.a=i}};return new Promise(n)}finally{t.a=0}},__wbg_new_with_array64_77901f8040d2e3f6:function(){return b(function(u,e){return new DOMMatrix(k4(u,e))},arguments)},__wbg_new_with_buffer_source_sequence_and_options_a0124a2dac7638be:function(){return b(function(u,e){return new Blob(u,e)},arguments)},__wbg_new_with_byte_offset_and_length_ff6e927f8d72f0c3:function(u,e,t){return new Uint8Array(u,e>>>0,t>>>0)},__wbg_new_with_context_options_06b7c8f962e9da06:function(){return b(function(u){return new Mt(u)},arguments)},__wbg_new_with_event_init_dict_77122dca3c723f0c:function(){return b(function(u,e,t){return new CloseEvent(g(u,e),t)},arguments)},__wbg_new_with_str_and_init_5a37d576dec75a86:function(){return b(function(u,e,t){return new Request(g(u,e),t)},arguments)},__wbg_new_with_sw_cced22be0cbff0d3:function(){return b(function(u,e){return new ImageData(u>>>0,e>>>0)},arguments)},__wbg_new_with_u8_array_sequence_6f96909d5e4901f9:function(){return b(function(u){return new Blob(u)},arguments)},__wbg_new_with_u8_array_sequence_and_options_a7cc7b64ed3eb153:function(){return b(function(u,e){return new Blob(u,e)},arguments)},__wbg_new_with_u8_clamped_array_2fcfd0f372cd4225:function(){return b(function(u,e,t){return new ImageData(S4(u,e),t>>>0)},arguments)},__wbg_next_42cf16ee0dafc9e2:function(){return b(function(u){return u.next()},arguments)},__wbg_now_e7c6795a7f81e10f:function(u){return u.now()},__wbg_of_0c6464fa8d2aa86d:function(u){return Array.of(u)},__wbg_of_598c0ff0cd48a890:function(u,e){return Array.of(u,e)},__wbg_offsetX_878997328bd9eaa4:function(u){return u.offsetX},__wbg_offsetY_228d7dd70336f05d:function(u){return u.offsetY},__wbg_ok_917dc17857b16c56:function(u){return u.ok},__wbg_onCallbackAvailable_35491ca824fa3f01:function(u,e,t){u.onCallbackAvailable(g(e,t))},__wbg_onSubmittedWorkDone_f62945abb48d8a84:function(u){return u.onSubmittedWorkDone()},__wbg_openVirtualKeyboard_3b44edbaa4d6ab29:function(u){u.openVirtualKeyboard()},__wbg_open_67cee4f3ea60a981:function(){return b(function(u,e,t,n,a){let o=u.open(g(e,t),g(n,a));return v(o)?0:B(o)},arguments)},__wbg_ownKeys_49880e0197268893:function(){return b(function(u){return Reflect.ownKeys(u)},arguments)},__wbg_panic_a0ba6c0399a3969b:function(u,e){u.panic(e)},__wbg_parentElement_ef76606593484767:function(u){let e=u.parentElement;return v(e)?0:B(e)},__wbg_performance_3fcf6e32a7e1ed0a:function(u){return u.performance},__wbg_persisted_03e56c5f9080ac54:function(u){return u.persisted},__wbg_pixelStorei_11bdfb5bc6a39d28:function(u,e,t){u.pixelStorei(e>>>0,t)},__wbg_pixelStorei_86481a168d6e225e:function(u,e,t){u.pixelStorei(e>>>0,t)},__wbg_platform_723fb7833ed963df:function(){return b(function(u,e){let t=e.platform,n=A(t,_.__wbindgen_malloc,_.__wbindgen_realloc),a=y;F().setInt32(u+4,a,!0),F().setInt32(u+0,n,!0)},arguments)},__wbg_pointerId_c1e1cd6b32d6d017:function(u){return u.pointerId},__wbg_polygonOffset_2b8b141e8cc17c10:function(u,e,t){u.polygonOffset(e,t)},__wbg_polygonOffset_94b427c5130ab6c2:function(u,e,t){u.polygonOffset(e,t)},__wbg_popDebugGroup_74f79ec430176de8:function(u){u.popDebugGroup()},__wbg_popDebugGroup_a3b3221b11bd6377:function(u){u.popDebugGroup()},__wbg_pressed_0ef66768049be92d:function(u){return u.pressed},__wbg_preventDefault_19878c58b8010668:function(u){u.preventDefault()},__wbg_protocol_537788ea57915c6c:function(){return b(function(u,e){let t=e.protocol,n=A(t,_.__wbindgen_malloc,_.__wbindgen_realloc),a=y;F().setInt32(u+4,a,!0),F().setInt32(u+0,n,!0)},arguments)},__wbg_prototypesetcall_de8e0d9553586985:function(u,e,t){Uint8Array.prototype.set.call(ou(u,e),t)},__wbg_pushDebugGroup_8ae6e54f51ceaaaf:function(u,e,t){u.pushDebugGroup(g(e,t))},__wbg_pushDebugGroup_ed21e82f6dc6fae2:function(u,e,t){u.pushDebugGroup(g(e,t))},__wbg_push_adb0107829f02d75:function(u,e){return u.push(e)},__wbg_putImageData_78f2f075ef560bf6:function(){return b(function(u,e,t,n){u.putImageData(e,t,n)},arguments)},__wbg_quadraticCurveTo_f60aa9069b458c65:function(u,e,t,n,a){u.quadraticCurveTo(e,t,n,a)},__wbg_queryCounterEXT_b0cddcdfb28830df:function(u,e,t){u.queryCounterEXT(e,t>>>0)},__wbg_querySelectorAll_9b6a612499ecb916:function(){return b(function(u,e,t){return u.querySelectorAll(g(e,t))},arguments)},__wbg_querySelector_2c472eddb417c6b3:function(){return b(function(u,e,t){let n=u.querySelector(g(e,t));return v(n)?0:B(n)},arguments)},__wbg_querySelector_839d6534e69c0f64:function(){return b(function(u,e,t){let n=u.querySelector(g(e,t));return v(n)?0:B(n)},arguments)},__wbg_queueMicrotask_ac694eae12e92dfb:function(u){queueMicrotask(u)},__wbg_queueMicrotask_be5fe34a8f4cad4d:function(u){return u.queueMicrotask},__wbg_queue_6e272de986f8f6fc:function(u){return u.queue},__wbg_readAsArrayBuffer_1e0bf6cd0613d7fd:function(){return b(function(u,e){u.readAsArrayBuffer(e)},arguments)},__wbg_readBuffer_2de0b72ac08915c8:function(u,e){u.readBuffer(e>>>0)},__wbg_readPixels_0033d2834b498dda:function(){return b(function(u,e,t,n,a,o,i,s){u.readPixels(e,t,n,a,o>>>0,i>>>0,s)},arguments)},__wbg_readPixels_0e3230bf7a891882:function(){return b(function(u,e,t,n,a,o,i,s){u.readPixels(e,t,n,a,o>>>0,i>>>0,s)},arguments)},__wbg_readPixels_8f8bde9ee420ba35:function(){return b(function(u,e,t,n,a,o,i,s){u.readPixels(e,t,n,a,o>>>0,i>>>0,s)},arguments)},__wbg_readText_57255f9c7482c995:function(u){return u.readText()},__wbg_read_ae34ffedeb11f034:function(u){return u.read()},__wbg_readyState_fe79161592fd15ce:function(u){return u.readyState},__wbg_reason_1460f6c833ca7671:function(u,e){let t=e.reason,n=A(t,_.__wbindgen_malloc,_.__wbindgen_realloc),a=y;F().setInt32(u+4,a,!0),F().setInt32(u+0,n,!0)},__wbg_rect_db1056f1138dff21:function(u,e,t,n,a){u.rect(e,t,n,a)},__wbg_redirected_38edd6189354296c:function(u){return u.redirected},__wbg_relatedTarget_0707f779c6356847:function(u){let e=u.relatedTarget;return v(e)?0:B(e)},__wbg_releaseLock_2fe179a84961b056:function(){return b(function(u){u.releaseLock()},arguments)},__wbg_releasePointerCapture_625918adece6fc4b:function(){return b(function(u,e){u.releasePointerCapture(e)},arguments)},__wbg_reloadWithCanvasRenderer_b2270fa1a45cda7d:function(u){u.reloadWithCanvasRenderer()},__wbg_removeChild_58f3071cb194ee29:function(){return b(function(u,e){return u.removeChild(e)},arguments)},__wbg_removeEventListener_aa653c6b402cc27e:function(){return b(function(u,e,t,n){u.removeEventListener(g(e,t),n)},arguments)},__wbg_removeEventListener_f0778286eef3aecc:function(){return b(function(u,e,t,n,a){u.removeEventListener(g(e,t),n,a!==0)},arguments)},__wbg_remove_07453fe173d20eee:function(u){u.remove()},__wbg_renderbufferStorageMultisample_a9f65ef0cc53fb37:function(u,e,t,n,a,o){u.renderbufferStorageMultisample(e>>>0,t,n>>>0,a,o)},__wbg_renderbufferStorage_33c57e600b175bd6:function(u,e,t,n,a){u.renderbufferStorage(e>>>0,t>>>0,n,a)},__wbg_renderbufferStorage_3fb6d5a0f3e07d46:function(u,e,t,n,a){u.renderbufferStorage(e>>>0,t>>>0,n,a)},__wbg_replace_b9d88072d7c356a3:function(u,e,t,n){return u.replace(e,g(t,n))},__wbg_requestAdapter_b725cba92e32c4ce:function(u,e){return u.requestAdapter(e)},__wbg_requestAnimationFrame_bcb3ce6247e27dd4:function(){return b(function(u,e){return u.requestAnimationFrame(e)},arguments)},__wbg_requestDevice_45bc1149c3b98eaf:function(u,e){return u.requestDevice(e)},__wbg_resetTransform_98a89c9c0f94fe2b:function(){return b(function(u){u.resetTransform()},arguments)},__wbg_resolveQuerySet_3eb16017fd6ef873:function(u,e,t,n,a,o){u.resolveQuerySet(e,t>>>0,n>>>0,a,o>>>0)},__wbg_resolve_020f95d838c6ef25:function(u){return Promise.resolve(u)},__wbg_respond_f88cbcebace42068:function(){return b(function(u,e){u.respond(e>>>0)},arguments)},__wbg_restore_43a0248041b088b5:function(u){u.restore()},__wbg_result_89c2bfc79be07ad2:function(){return b(function(u){return u.result},arguments)},__wbg_resume_d3c27715f0790def:function(){return b(function(u){return u.resume()},arguments)},__wbg_revokeObjectURL_709bc205d98c34ba:function(){return b(function(u,e){URL.revokeObjectURL(g(u,e))},arguments)},__wbg_rufflehandle_new:function(u){return be.__wrap(u)},__wbg_sampleRate_7751976089d109e1:function(u){return u.sampleRate},__wbg_samplerParameterf_d7f38ba3194c43ba:function(u,e,t,n){u.samplerParameterf(e,t>>>0,n)},__wbg_samplerParameteri_3d8994d9967c6803:function(u,e,t,n){u.samplerParameteri(e,t>>>0,n)},__wbg_save_0c65dc2190a45c2a:function(u){u.save()},__wbg_scissor_2f02706fbca6e98a:function(u,e,t,n,a){u.scissor(e,t,n,a)},__wbg_scissor_cdfb84de20f004b6:function(u,e,t,n,a){u.scissor(e,t,n,a)},__wbg_search_e4668fa7ed0474da:function(u,e){return u.search(e)},__wbg_select_d82465f2823758c6:function(u){u.select()},__wbg_send_5f7b516053d59f8d:function(){return b(function(u,e,t){u.send(g(e,t))},arguments)},__wbg_send_e76231c2136733db:function(){return b(function(u,e){u.send(e)},arguments)},__wbg_setAttributeNS_7c12a81b4d738959:function(){return b(function(u,e,t,n,a,o,i){u.setAttributeNS(e===0?void 0:g(e,t),g(n,a),g(o,i))},arguments)},__wbg_setAttribute_507f8367905a9c03:function(){return b(function(u,e,t,n,a){u.setAttribute(g(e,t),g(n,a))},arguments)},__wbg_setBindGroup_c3a39fd8d0149600:function(u,e,t){u.setBindGroup(e>>>0,t)},__wbg_setBindGroup_e94a2cd341685dbc:function(){return b(function(u,e,t,n,a,o,i){u.setBindGroup(e>>>0,t,Iu(n,a),o,i>>>0)},arguments)},__wbg_setFullscreen_530f82bb6767c75d:function(){return b(function(u,e){u.setFullscreen(e!==0)},arguments)},__wbg_setIndexBuffer_1872a074063dc4d2:function(u,e,t,n,a){u.setIndexBuffer(e,qe[t],n,a)},__wbg_setIndexBuffer_aedf623fb7587665:function(u,e,t,n){u.setIndexBuffer(e,qe[t],n)},__wbg_setMetadata_b652b3f9282d70ab:function(u,e){u.setMetadata(e)},__wbg_setPipeline_823fe7d48236b840:function(u,e){u.setPipeline(e)},__wbg_setPointerCapture_761aa655f9aebc1a:function(){return b(function(u,e){u.setPointerCapture(e)},arguments)},__wbg_setProperty_684ce273e28a7037:function(){return b(function(u,e,t,n,a){u.setProperty(g(e,t),g(n,a))},arguments)},__wbg_setScissorRect_5b13089a95f2dadd:function(u,e,t,n,a){u.setScissorRect(e>>>0,t>>>0,n>>>0,a>>>0)},__wbg_setStencilReference_c527b7cc7d28483d:function(u,e){u.setStencilReference(e>>>0)},__wbg_setTimeout_9d0a5393fa9dc61c:function(){return b(function(u,e){return u.setTimeout(e)},arguments)},__wbg_setTransform_790a24b61d963dff:function(u,e){u.setTransform(e)},__wbg_setTransform_af9c1fdc090e1259:function(){return b(function(u,e,t,n,a,o,i){u.setTransform(e,t,n,a,o,i)},arguments)},__wbg_setVertexBuffer_6cb9f5432f1462e2:function(u,e,t,n,a){u.setVertexBuffer(e>>>0,t,n,a)},__wbg_setVertexBuffer_ff00b7e9bfd9257d:function(u,e,t,n){u.setVertexBuffer(e>>>0,t,n)},__wbg_set_6be42768c690e380:function(u,e,t){u[e]=t},__wbg_set_8155bb79a948541b:function(){return b(function(u,e,t){return Reflect.set(u,e,t)},arguments)},__wbg_set_862c439a342a8818:function(u,e,t){u.set(e,t>>>0)},__wbg_set_a80955eb93b145c6:function(u,e,t){u[e>>>0]=t},__wbg_set_a_1fdf746cc2b8222e:function(u,e){u.a=e},__wbg_set_a_e37f5dc6b60caf30:function(u,e){u.a=e},__wbg_set_accept_8be58cd585a9f2ae:function(u,e,t){u.accept=g(e,t)},__wbg_set_access_d85c61c63a8f0054:function(u,e){u.access=Xt[e]},__wbg_set_action_80fce850115c6e52:function(u,e,t){u.action=g(e,t)},__wbg_set_address_mode_u_422d09a7c7c6808b:function(u,e){u.addressModeU=Oe[e]},__wbg_set_address_mode_v_995b8eaecea12eb2:function(u,e){u.addressModeV=Oe[e]},__wbg_set_address_mode_w_3d44c8d95e17713b:function(u,e){u.addressModeW=Oe[e]},__wbg_set_alpha_9f269bbd6ece367d:function(u,e){u.alpha=e},__wbg_set_alpha_mode_64fac09c2c8ce2a3:function(u,e){u.alphaMode=Nt[e]},__wbg_set_alpha_to_coverage_enabled_325bc46f0e28d1e1:function(u,e){u.alphaToCoverageEnabled=e!==0},__wbg_set_array_layer_count_bffa36fc24b79df0:function(u,e){u.arrayLayerCount=e>>>0},__wbg_set_array_stride_f64_6aa9b1b64c512846:function(u,e){u.arrayStride=e},__wbg_set_aspect_27f3eed305bd8169:function(u,e){u.aspect=A0[e]},__wbg_set_aspect_f5a98aa400a5a3a5:function(u,e){u.aspect=A0[e]},__wbg_set_attributes_bf0350bfb0e148d9:function(u,e,t){u.attributes=au(e,t)},__wbg_set_b9b5b5cb7b495037:function(u,e,t){u.set(ou(e,t))},__wbg_set_b_f3fe26f326729156:function(u,e){u.b=e},__wbg_set_base_array_layer_343a636d6599095b:function(u,e){u.baseArrayLayer=e>>>0},__wbg_set_base_mip_level_15a401680a308b29:function(u,e){u.baseMipLevel=e>>>0},__wbg_set_bc2d20c77f0cca90:function(){return b(function(u,e,t,n,a){u[g(e,t)]=g(n,a)},arguments)},__wbg_set_beginning_of_pass_write_index_be1b8c649beccb0d:function(u,e){u.beginningOfPassWriteIndex=e>>>0},__wbg_set_binaryType_b701908a03166a9f:function(u,e){u.binaryType=Ot[e]},__wbg_set_bind_group_layouts_3586ff59b180c6f6:function(u,e,t){u.bindGroupLayouts=au(e,t)},__wbg_set_binding_5c2fb74e9df71acc:function(u,e){u.binding=e>>>0},__wbg_set_binding_dd48e769b9abd49c:function(u,e){u.binding=e>>>0},__wbg_set_blend_06a2cc3d12d05417:function(u,e){u.blend=e},__wbg_set_body_f301b68bff45f419:function(u,e){u.body=e},__wbg_set_buffer_3446218584f17583:function(u,e){u.buffer=e},__wbg_set_buffer_5864a82d136d63c4:function(u,e){u.buffer=e},__wbg_set_buffer_9924a87f5165fce6:function(u,e){u.buffer=e},__wbg_set_buffer_ef94b43a403b11b5:function(u,e){u.buffer=e},__wbg_set_buffers_b16f472e92a88793:function(u,e,t){u.buffers=au(e,t)},__wbg_set_bytes_per_row_28510a23c97e58c2:function(u,e){u.bytesPerRow=e>>>0},__wbg_set_bytes_per_row_f10b686e747d43b0:function(u,e){u.bytesPerRow=e>>>0},__wbg_set_capture_0fda5cbdb4353cff:function(u,e){u.capture=e!==0},__wbg_set_className_bc6ed54ffff19a12:function(u,e,t){u.className=g(e,t)},__wbg_set_clear_value_gpu_color_dict_99021f5e376737f8:function(u,e){u.clearValue=e},__wbg_set_code_e21341a422769059:function(u,e,t){u.code=g(e,t)},__wbg_set_code_e5db843dcd11dd81:function(u,e){u.code=e},__wbg_set_codec_de80f2ee1daf3868:function(u,e,t){u.codec=g(e,t)},__wbg_set_color_52712a5762e024a5:function(u,e){u.color=e},__wbg_set_color_attachments_5f259d10d3f3ccb9:function(u,e,t){u.colorAttachments=au(e,t)},__wbg_set_compare_3bf121787fa29957:function(u,e){u.compare=We[e]},__wbg_set_compare_8dfcf70fcd8cfb94:function(u,e){u.compare=We[e]},__wbg_set_count_7d1a50f691560ead:function(u,e){u.count=e>>>0},__wbg_set_count_f2995ad163d1cc9b:function(u,e){u.count=e>>>0},__wbg_set_credentials_d7f3b810cbf191e1:function(u,e){u.credentials=an[e]},__wbg_set_cull_mode_7adceafd1445c2a6:function(u,e){u.cullMode=Ht[e]},__wbg_set_d_9f19046da6420c83:function(u,e){u.d=e},__wbg_set_data_96c7b174a9034667:function(u,e){u.data=e},__wbg_set_depth_bias_2ff83b7698756d98:function(u,e){u.depthBias=e},__wbg_set_depth_bias_clamp_c47db91f0dc154bc:function(u,e){u.depthBiasClamp=e},__wbg_set_depth_bias_slope_scale_1d54ca553d61de73:function(u,e){u.depthBiasSlopeScale=e},__wbg_set_depth_clear_value_6d54e630021b8d0a:function(u,e){u.depthClearValue=e},__wbg_set_depth_compare_7907c518ffb9c07a:function(u,e){u.depthCompare=We[e]},__wbg_set_depth_fail_op_287eae3d77fec685:function(u,e){u.depthFailOp=$e[e]},__wbg_set_depth_load_op_66e18cce0adc6d04:function(u,e){u.depthLoadOp=Le[e]},__wbg_set_depth_or_array_layers_b977da6f11e5640d:function(u,e){u.depthOrArrayLayers=e>>>0},__wbg_set_depth_read_only_9107ee4dd8709efb:function(u,e){u.depthReadOnly=e!==0},__wbg_set_depth_stencil_9789642fce399621:function(u,e){u.depthStencil=e},__wbg_set_depth_stencil_attachment_42e5e53fa0739216:function(u,e){u.depthStencilAttachment=e},__wbg_set_depth_store_op_be93b0ac5d45803f:function(u,e){u.depthStoreOp=Ue[e]},__wbg_set_depth_write_enabled_ae5d4ffd893432e4:function(u,e){u.depthWriteEnabled=e!==0},__wbg_set_description_2c77102c025cc80b:function(u,e){u.description=e},__wbg_set_device_603f685db59c1649:function(u,e){u.device=e},__wbg_set_dimension_13da043f59bc977f:function(u,e){u.dimension=Ne[e]},__wbg_set_dimension_443383e1f360a896:function(u,e){u.dimension=un[e]},__wbg_set_download_602973d1dd39bdc8:function(u,e,t){u.download=g(e,t)},__wbg_set_dst_factor_16e250bd2f5f8a77:function(u,e){u.dstFactor=k0[e]},__wbg_set_e92392c4b44c5de1:function(){return b(function(u,e,t,n,a){u.set(g(e,t),g(n,a))},arguments)},__wbg_set_end_of_pass_write_index_61a9cd23380259bd:function(u,e){u.endOfPassWriteIndex=e>>>0},__wbg_set_entries_7dfa89a00bdff489:function(u,e,t){u.entries=au(e,t)},__wbg_set_entries_f60b26345b2c7977:function(u,e,t){u.entries=au(e,t)},__wbg_set_entry_point_40a004953671c1a0:function(u,e,t){u.entryPoint=g(e,t)},__wbg_set_entry_point_571795ff6bd3e5bc:function(u,e,t){u.entryPoint=g(e,t)},__wbg_set_error_413401f8612abd97:function(u,e){u.error=e},__wbg_set_external_texture_bdd5ebdc331c0d06:function(u,e){u.externalTexture=e},__wbg_set_fail_op_dcbcb832b22acb0d:function(u,e){u.failOp=$e[e]},__wbg_set_fillStyle_0613e54d2aa04a75:function(u,e,t){u.fillStyle=g(e,t)},__wbg_set_fillStyle_392607276a67e12a:function(u,e){u.fillStyle=e},__wbg_set_fillStyle_52e75a25be60a3ff:function(u,e,t){u.fillStyle=g(e,t)},__wbg_set_fillStyle_9215db6210dfdee2:function(u,e){u.fillStyle=e},__wbg_set_filter_c05b047d621641d5:function(u,e,t){u.filter=g(e,t)},__wbg_set_font_cb31872ffc00c18f:function(u,e,t){u.font=g(e,t)},__wbg_set_format_4ae9d5555ecce919:function(u,e){u.format=pu[e]},__wbg_set_format_5444425dee1be1ea:function(u,e){u.format=pu[e]},__wbg_set_format_586edf6514c11751:function(u,e){u.format=pu[e]},__wbg_set_format_617abf73e2d5bc21:function(u,e){u.format=pu[e]},__wbg_set_format_9272f72a7f2c0700:function(u,e){u.format=pu[e]},__wbg_set_format_d607f5bd6106e2fc:function(u,e){u.format=tn[e]},__wbg_set_format_d916525ae7d18e88:function(u,e){u.format=pu[e]},__wbg_set_fragment_788168872bc7434a:function(u,e){u.fragment=e},__wbg_set_front_face_ab616b7a790ea568:function(u,e){u.frontFace=Gt[e]},__wbg_set_g_b5ea7c69d5f86113:function(u,e){u.g=e},__wbg_set_globalAlpha_7990fab00eb6c8f2:function(u,e){u.globalAlpha=e},__wbg_set_globalCompositeOperation_1336df410cebd928:function(){return b(function(u,e,t){u.globalCompositeOperation=g(e,t)},arguments)},__wbg_set_has_dynamic_offset_ccafd64f17d0552b:function(u,e){u.hasDynamicOffset=e!==0},__wbg_set_height_1c5337b96202bcec:function(u,e){u.height=e>>>0},__wbg_set_height_ca39bd9597314f83:function(u,e){u.height=e>>>0},__wbg_set_height_d72f2b76484a44de:function(u,e){u.height=e>>>0},__wbg_set_href_4fab988857d37334:function(u,e,t){u.href=g(e,t)},__wbg_set_id_ce80620265c5de8d:function(u,e,t){u.id=g(e,t)},__wbg_set_imageSmoothingEnabled_cd98f777ac3af24f:function(u,e){u.imageSmoothingEnabled=e!==0},__wbg_set_innerHTML_7d84b81d6f2a9fdf:function(u,e,t){u.innerHTML=g(e,t)},__wbg_set_innerText_147c496ec424c079:function(u,e,t){u.innerText=g(e,t)},__wbg_set_label_1804369b72a4e735:function(u,e,t){u.label=g(e,t)},__wbg_set_label_346bf11b8ec29fea:function(u,e,t){u.label=g(e,t)},__wbg_set_label_3ac34d6a447c14b6:function(u,e,t){u.label=g(e,t)},__wbg_set_label_48cf960febfa9f8b:function(u,e,t){u.label=g(e,t)},__wbg_set_label_4ff277997e6b21ec:function(u,e,t){u.label=g(e,t)},__wbg_set_label_59ba23a4c997818b:function(u,e,t){u.label=g(e,t)},__wbg_set_label_5bd53d250b9493ed:function(u,e,t){u.label=g(e,t)},__wbg_set_label_71cdebfb246d71f9:function(u,e,t){u.label=g(e,t)},__wbg_set_label_83d1c79a73f44a36:function(u,e,t){u.label=g(e,t)},__wbg_set_label_8a971b985701494c:function(u,e,t){u.label=g(e,t)},__wbg_set_label_8bef035fed27f91a:function(u,e,t){u.label=g(e,t)},__wbg_set_label_951186a6d8fcd032:function(u,e,t){u.label=g(e,t)},__wbg_set_label_ec5af0e2c24eb6d3:function(u,e,t){u.label=g(e,t)},__wbg_set_label_fe4b30a50c9ac9c2:function(u,e,t){u.label=g(e,t)},__wbg_set_layout_75642eb58293c075:function(u,e){u.layout=e},__wbg_set_layout_94658faf9a0be06d:function(u,e){u.layout=e},__wbg_set_layout_gpu_auto_layout_mode_4ee68bed4b80a76e:function(u,e){u.layout=Lt[e]},__wbg_set_lineCap_ec484c1489fa48bc:function(u,e,t){u.lineCap=g(e,t)},__wbg_set_lineJoin_645744ec04386dd0:function(u,e,t){u.lineJoin=g(e,t)},__wbg_set_lineWidth_5f9aefcc32e60287:function(u,e){u.lineWidth=e},__wbg_set_load_op_18749bb4ddd7ea87:function(u,e){u.loadOp=Le[e]},__wbg_set_lod_max_clamp_fef0518bc3ead2d3:function(u,e){u.lodMaxClamp=e},__wbg_set_lod_min_clamp_350395dcc004a30c:function(u,e){u.lodMinClamp=e},__wbg_set_mag_filter_dcaf3efc70dadf8b:function(u,e){u.magFilter=B0[e]},__wbg_set_mapped_at_creation_f771fc107b1310a5:function(u,e){u.mappedAtCreation=e!==0},__wbg_set_mask_7963aed8bfc37ee8:function(u,e){u.mask=e>>>0},__wbg_set_max_anisotropy_a5ad085256586d87:function(u,e){u.maxAnisotropy=e},__wbg_set_method_cf2b992b9a610bc3:function(u,e,t){u.method=g(e,t)},__wbg_set_method_fd3992cb9c0b7760:function(u,e,t){u.method=g(e,t)},__wbg_set_min_binding_size_f64_74baaf5086ba50e2:function(u,e){u.minBindingSize=e},__wbg_set_min_filter_d78cdacbc0f7dd89:function(u,e){u.minFilter=B0[e]},__wbg_set_mip_level_60bb0b4f30d8147f:function(u,e){u.mipLevel=e>>>0},__wbg_set_mip_level_count_05d78552d6bb9c0b:function(u,e){u.mipLevelCount=e>>>0},__wbg_set_mip_level_count_7be98f67608cff20:function(u,e){u.mipLevelCount=e>>>0},__wbg_set_mipmap_filter_eed32e31e8eb5a81:function(u,e){u.mipmapFilter=Jt[e]},__wbg_set_miterLimit_db0797fa63d61672:function(u,e){u.miterLimit=e},__wbg_set_mode_cd0f311d22e1087e:function(u,e){u.mode=Vt[e]},__wbg_set_module_131df59380b6a8c1:function(u,e){u.module=e},__wbg_set_module_4626f14c145a0bee:function(u,e){u.module=e},__wbg_set_multiple_4a70bfda8eac6061:function(u,e){u.multiple=e!==0},__wbg_set_multisample_95e56b50ee346453:function(u,e){u.multisample=e},__wbg_set_multisampled_82f133b97717fed0:function(u,e){u.multisampled=e!==0},__wbg_set_name_ff6fb351f718f185:function(u,e,t){u.name=g(e,t)},__wbg_set_offset_f64_1c83d63507cbf743:function(u,e){u.offset=e},__wbg_set_offset_f64_a2781064c004de37:function(u,e){u.offset=e},__wbg_set_offset_f64_b9040b7b4b3b58ef:function(u,e){u.offset=e},__wbg_set_offset_f64_f6c19c7eab3139c3:function(u,e){u.offset=e},__wbg_set_once_7f65050c57557ff9:function(u,e){u.once=e!==0},__wbg_set_onclick_4d2a7dbf3f734065:function(u,e){u.onclick=e},__wbg_set_onended_c0d6e300da8b36ba:function(u,e){u.onended=e},__wbg_set_onload_a82519c1b28925a3:function(u,e){u.onload=e},__wbg_set_operation_6e3e9951bf90ea60:function(u,e){u.operation=$t[e]},__wbg_set_optimize_for_latency_cbbb5776d26c5dca:function(u,e){u.optimizeForLatency=e!==0},__wbg_set_origin_gpu_origin_3d_dict_bcab737ae5849293:function(u,e){u.origin=e},__wbg_set_output_b3c608483e2b4d8e:function(u,e){u.output=e},__wbg_set_pass_op_e450050db694810b:function(u,e){u.passOp=$e[e]},__wbg_set_passive_acb4a6d8f5b98357:function(u,e){u.passive=e!==0},__wbg_set_power_preference_08fe83a5eadb70d0:function(u,e){u.powerPreference=Kt[e]},__wbg_set_prevent_scroll_012725f8a1602bdd:function(u,e){u.preventScroll=e!==0},__wbg_set_primitive_c7b06d4b7e532d79:function(u,e){u.primitive=e},__wbg_set_query_set_ec44c9644d5fb7aa:function(u,e){u.querySet=e},__wbg_set_r_f315342365057bfd:function(u,e){u.r=e},__wbg_set_reason_b72ca321818718aa:function(u,e,t){u.reason=g(e,t)},__wbg_set_required_features_a03feb65576a939d:function(u,e,t){u.requiredFeatures=au(e,t)},__wbg_set_required_limits_715c4f61cab45cbd:function(u,e){u.requiredLimits=e},__wbg_set_resolve_target_gpu_texture_view_596d364279303c36:function(u,e){u.resolveTarget=e},__wbg_set_resource_8535e18d45831050:function(u,e){u.resource=e},__wbg_set_resource_gpu_buffer_binding_5450144e7744c01d:function(u,e){u.resource=e},__wbg_set_resource_gpu_texture_view_18f08044da0f00bb:function(u,e){u.resource=e},__wbg_set_rows_per_image_7cf25f1f6da0dbf0:function(u,e){u.rowsPerImage=e>>>0},__wbg_set_rows_per_image_f0ef9ca1a165cd40:function(u,e){u.rowsPerImage=e>>>0},__wbg_set_sample_count_2698a73135c00d4c:function(u,e){u.sampleCount=e>>>0},__wbg_set_sample_rate_cf2746001d47fae8:function(u,e){u.sampleRate=e},__wbg_set_sample_type_18ebe049de8b818f:function(u,e){u.sampleType=en[e]},__wbg_set_sampler_5d6e781457aaf9ac:function(u,e){u.sampler=e},__wbg_set_shader_location_1aa266e5091a4621:function(u,e){u.shaderLocation=e>>>0},__wbg_set_size_f64_1de16d25a7c2d7db:function(u,e){u.size=e},__wbg_set_size_f64_6db4344b19dff88b:function(u,e){u.size=e},__wbg_set_size_gpu_extent_3d_dict_fda5a4953e4d53d2:function(u,e){u.size=e},__wbg_set_src_factor_b9dea09afc88ffb7:function(u,e){u.srcFactor=k0[e]},__wbg_set_stencil_back_e7d5a419c46a2fc7:function(u,e){u.stencilBack=e},__wbg_set_stencil_clear_value_b3fb1a1021fa2bd0:function(u,e){u.stencilClearValue=e>>>0},__wbg_set_stencil_front_4bfa06cae0a38cf4:function(u,e){u.stencilFront=e},__wbg_set_stencil_load_op_23472dd8295389a5:function(u,e){u.stencilLoadOp=Le[e]},__wbg_set_stencil_read_mask_d5e64669f0e42581:function(u,e){u.stencilReadMask=e>>>0},__wbg_set_stencil_read_only_641c611c5324d3a6:function(u,e){u.stencilReadOnly=e!==0},__wbg_set_stencil_store_op_2a18c3c02cbdd402:function(u,e){u.stencilStoreOp=Ue[e]},__wbg_set_stencil_write_mask_3da7a76a556cae24:function(u,e){u.stencilWriteMask=e>>>0},__wbg_set_step_mode_d92d664d27163aab:function(u,e){u.stepMode=nn[e]},__wbg_set_storage_texture_dccfcb6d8685a28b:function(u,e){u.storageTexture=e},__wbg_set_store_op_8847746a474253c8:function(u,e){u.storeOp=Ue[e]},__wbg_set_strip_index_format_7a32ee9bf6f4f18f:function(u,e){u.stripIndexFormat=qe[e]},__wbg_set_strokeStyle_3b18520af1f47602:function(u,e){u.strokeStyle=e},__wbg_set_strokeStyle_cce50c69cecc2df7:function(u,e,t){u.strokeStyle=g(e,t)},__wbg_set_strokeStyle_cf68ead23facd1c2:function(u,e){u.strokeStyle=e},__wbg_set_tabIndex_a9b7f8d964a179f0:function(u,e){u.tabIndex=e},__wbg_set_target_e5c049109d0e2ff3:function(u,e,t){u.target=g(e,t)},__wbg_set_targets_53333081ad7283b3:function(u,e,t){u.targets=au(e,t)},__wbg_set_texture_60283d5a3509281c:function(u,e){u.texture=e},__wbg_set_texture_893b0a155eac7bb3:function(u,e){u.texture=e},__wbg_set_timestamp_b78581d700a08071:function(u,e){u.timestamp=e},__wbg_set_timestamp_writes_5e040caa4c5ec65c:function(u,e){u.timestampWrites=e},__wbg_set_tone_mapping_ae4cebc9871e0e30:function(u,e){u.toneMapping=e},__wbg_set_topology_b009640c64f39f91:function(u,e){u.topology=Zt[e]},__wbg_set_type_056caf72f0e17195:function(u,e){u.type=Qt[e]},__wbg_set_type_062a978c6946048f:function(u,e,t){u.type=g(e,t)},__wbg_set_type_87c1847bf338c3cf:function(u,e){u.type=Ut[e]},__wbg_set_type_a170a1d376afa381:function(u,e,t){u.type=g(e,t)},__wbg_set_type_d27f05f3d41556ff:function(u,e){u.type=qt[e]},__wbg_set_type_e3051f91e1914ac5:function(u,e){u.type=Yt[e]},__wbg_set_unclipped_depth_011df4d1ed8c4a83:function(u,e){u.unclippedDepth=e!==0},__wbg_set_usage_29b8c421aa91de96:function(u,e){u.usage=e>>>0},__wbg_set_usage_79b5edecf249b5a0:function(u,e){u.usage=e>>>0},__wbg_set_usage_95369f4e048501d2:function(u,e){u.usage=e>>>0},__wbg_set_usage_f7fa258e2db2a3be:function(u,e){u.usage=e>>>0},__wbg_set_value_22d56bead9380ee8:function(u,e,t){u.value=g(e,t)},__wbg_set_value_676e9d6f43f3c9e4:function(u,e,t){u.value=g(e,t)},__wbg_set_vertex_d0c223291efc6077:function(u,e){u.vertex=e},__wbg_set_view_dimension_79c4ba7d05ee0f18:function(u,e){u.viewDimension=Ne[e]},__wbg_set_view_dimension_c8a3183d873d8457:function(u,e){u.viewDimension=Ne[e]},__wbg_set_view_formats_382ea2030d170c54:function(u,e,t){u.viewFormats=au(e,t)},__wbg_set_view_formats_6fcf6f94ff60bd4c:function(u,e,t){u.viewFormats=au(e,t)},__wbg_set_view_gpu_texture_view_3a5332cb959dc2ec:function(u,e){u.view=e},__wbg_set_view_gpu_texture_view_e9f3236d28582143:function(u,e){u.view=e},__wbg_set_visibility_13119ae63ddb4d54:function(u,e){u.visibility=e>>>0},__wbg_set_width_36ef6630b22fc519:function(u,e){u.width=e>>>0},__wbg_set_width_661c95ea46b71eba:function(u,e){u.width=e>>>0},__wbg_set_width_c854f1a0cc753050:function(u,e){u.width=e>>>0},__wbg_set_write_mask_b58f1a07dcba6420:function(u,e){u.writeMask=e>>>0},__wbg_set_x_c6eb18f8be4cfdfa:function(u,e){u.x=e>>>0},__wbg_set_y_47ec164aaba8896b:function(u,e){u.y=e>>>0},__wbg_set_z_bef3955d95557928:function(u,e){u.z=e>>>0},__wbg_shaderSource_7d3f360b4b626db7:function(u,e,t,n){u.shaderSource(e,g(t,n))},__wbg_shaderSource_dcba4cd3379b35bd:function(u,e,t,n){u.shaderSource(e,g(t,n))},__wbg_shiftKey_8eca009f693152b4:function(u){return u.shiftKey},__wbg_stack_3b0d974bbf31e44f:function(u,e){let t=e.stack,n=A(t,_.__wbindgen_malloc,_.__wbindgen_realloc),a=y;F().setInt32(u+4,a,!0),F().setInt32(u+0,n,!0)},__wbg_start_f2a1f4ed432f9992:function(){return b(function(u,e){u.start(e)},arguments)},__wbg_state_caf0b46b69f50923:function(u){let e=u.state;return(Wt.indexOf(e)+1||4)-1},__wbg_static_accessor_GLOBAL_THIS_466428f93b4eaa76:function(){let u=typeof globalThis>"u"?null:globalThis;return v(u)?0:B(u)},__wbg_static_accessor_GLOBAL_c7aea38d4de089bc:function(){let u=typeof global>"u"?null:global;return v(u)?0:B(u)},__wbg_static_accessor_SELF_42d4fae05e59267a:function(){let u=typeof self>"u"?null:self;return v(u)?0:B(u)},__wbg_static_accessor_WINDOW_e0db14a0eba6a812:function(){let u=typeof window>"u"?null:window;return v(u)?0:B(u)},__wbg_statusText_fd389f44ebb1fc97:function(u,e){let t=e.statusText,n=A(t,_.__wbindgen_malloc,_.__wbindgen_realloc),a=y;F().setInt32(u+4,a,!0),F().setInt32(u+0,n,!0)},__wbg_status_b0de02a07fd7d927:function(u){return u.status},__wbg_stencilFuncSeparate_1455ac65895207da:function(u,e,t,n,a){u.stencilFuncSeparate(e>>>0,t>>>0,n,a>>>0)},__wbg_stencilFuncSeparate_55627e589746e09f:function(u,e,t,n,a){u.stencilFuncSeparate(e>>>0,t>>>0,n,a>>>0)},__wbg_stencilFunc_b5073faed00da15b:function(u,e,t,n){u.stencilFunc(e>>>0,t,n>>>0)},__wbg_stencilMaskSeparate_85d929ff95496631:function(u,e,t){u.stencilMaskSeparate(e>>>0,t>>>0)},__wbg_stencilMaskSeparate_8e37bf59a93afc15:function(u,e,t){u.stencilMaskSeparate(e>>>0,t>>>0)},__wbg_stencilMask_020d2d7ea8e4f640:function(u,e){u.stencilMask(e>>>0)},__wbg_stencilMask_967f16a89bfd056a:function(u,e){u.stencilMask(e>>>0)},__wbg_stencilOpSeparate_1f45c75c83dad8d5:function(u,e,t,n,a){u.stencilOpSeparate(e>>>0,t>>>0,n>>>0,a>>>0)},__wbg_stencilOpSeparate_33a6764dd0ce6e24:function(u,e,t,n,a){u.stencilOpSeparate(e>>>0,t>>>0,n>>>0,a>>>0)},__wbg_stencilOp_39d229912d4e6149:function(u,e,t,n){u.stencilOp(e>>>0,t>>>0,n>>>0)},__wbg_stringify_f93a4ebae9231922:function(){return b(function(u){return JSON.stringify(u)},arguments)},__wbg_stroke_7355965b9ad92428:function(u,e){u.stroke(e)},__wbg_style_f09d6445af3dd2c6:function(u){return u.style},__wbg_subgroupMaxSize_1317a597b4caba08:function(u){return u.subgroupMaxSize},__wbg_subgroupMinSize_ba60776f25dadbfa:function(u){return u.subgroupMinSize},__wbg_submit_88800a9055f9a144:function(){return b(function(u){u.submit()},arguments)},__wbg_submit_c4379e221512d3fa:function(u,e,t){u.submit(au(e,t))},__wbg_suppressContextMenu_028d465a281aa0dd:function(u){u.suppressContextMenu()},__wbg_suspend_1a76515b500c012f:function(){return b(function(u){return u.suspend()},arguments)},__wbg_texImage2D_053488112c3d702f:function(){return b(function(u,e,t,n,a,o,i,s,l,d){u.texImage2D(e>>>0,t,n,a,o,i,s>>>0,l>>>0,d)},arguments)},__wbg_texImage2D_2854247ff7d047a1:function(){return b(function(u,e,t,n,a,o,i,s,l,d){u.texImage2D(e>>>0,t,n,a,o,i,s>>>0,l>>>0,d)},arguments)},__wbg_texImage2D_29d66757a5e1f95c:function(){return b(function(u,e,t,n,a,o,i,s,l,d,p){u.texImage2D(e>>>0,t,n,a,o,i,s>>>0,l>>>0,d===0?void 0:ou(d,p))},arguments)},__wbg_texImage2D_2d1f12e7c67a36d0:function(){return b(function(u,e,t,n,a,o,i,s,l,d,p){u.texImage2D(e>>>0,t,n,a,o,i,s>>>0,l>>>0,d===0?void 0:ou(d,p))},arguments)},__wbg_texImage2D_44740302c934daf1:function(){return b(function(u,e,t,n,a,o,i,s,l,d){u.texImage2D(e>>>0,t,n,a,o,i,s>>>0,l>>>0,d)},arguments)},__wbg_texImage3D_d23f7d2f9e66b916:function(){return b(function(u,e,t,n,a,o,i,s,l,d,p){u.texImage3D(e>>>0,t,n,a,o,i,s,l>>>0,d>>>0,p)},arguments)},__wbg_texImage3D_faae3ea3f2969ecc:function(){return b(function(u,e,t,n,a,o,i,s,l,d,p){u.texImage3D(e>>>0,t,n,a,o,i,s,l>>>0,d>>>0,p)},arguments)},__wbg_texParameteri_2bc38aa8e9964d77:function(u,e,t,n){u.texParameteri(e>>>0,t>>>0,n)},__wbg_texParameteri_dd4f56c2acbbe859:function(u,e,t,n){u.texParameteri(e>>>0,t>>>0,n)},__wbg_texStorage2D_d473a12d49d7deee:function(u,e,t,n,a,o){u.texStorage2D(e>>>0,t,n>>>0,a,o)},__wbg_texStorage3D_3ceb25ba9ad4b7ac:function(u,e,t,n,a,o,i){u.texStorage3D(e>>>0,t,n>>>0,a,o,i)},__wbg_texSubImage2D_1b383b66dfe35010:function(){return b(function(u,e,t,n,a,o,i,s,l,d){u.texSubImage2D(e>>>0,t,n,a,o,i,s>>>0,l>>>0,d)},arguments)},__wbg_texSubImage2D_205cfbaea80e77e6:function(){return b(function(u,e,t,n,a,o,i,s,l,d){u.texSubImage2D(e>>>0,t,n,a,o,i,s>>>0,l>>>0,d)},arguments)},__wbg_texSubImage2D_606540d3e650e0bb:function(){return b(function(u,e,t,n,a,o,i,s,l,d){u.texSubImage2D(e>>>0,t,n,a,o,i,s>>>0,l>>>0,d)},arguments)},__wbg_texSubImage2D_62ae3d4b2700f7cd:function(){return b(function(u,e,t,n,a,o,i,s,l,d){u.texSubImage2D(e>>>0,t,n,a,o,i,s>>>0,l>>>0,d)},arguments)},__wbg_texSubImage2D_6eb05d8f455f99ba:function(){return b(function(u,e,t,n,a,o,i,s,l,d){u.texSubImage2D(e>>>0,t,n,a,o,i,s>>>0,l>>>0,d)},arguments)},__wbg_texSubImage2D_a035d2307e014a73:function(){return b(function(u,e,t,n,a,o,i,s,l,d){u.texSubImage2D(e>>>0,t,n,a,o,i,s>>>0,l>>>0,d)},arguments)},__wbg_texSubImage2D_ad5a64d8f68a2d0d:function(){return b(function(u,e,t,n,a,o,i,s,l,d){u.texSubImage2D(e>>>0,t,n,a,o,i,s>>>0,l>>>0,d)},arguments)},__wbg_texSubImage2D_cb9ad676165c5da5:function(){return b(function(u,e,t,n,a,o,i,s,l,d){u.texSubImage2D(e>>>0,t,n,a,o,i,s>>>0,l>>>0,d)},arguments)},__wbg_texSubImage2D_db54df8f6445f113:function(){return b(function(u,e,t,n,a,o,i,s,l,d){u.texSubImage2D(e>>>0,t,n,a,o,i,s>>>0,l>>>0,d)},arguments)},__wbg_texSubImage3D_09e44c66b4ac6bc6:function(){return b(function(u,e,t,n,a,o,i,s,l,d,p,x){u.texSubImage3D(e>>>0,t,n,a,o,i,s,l,d>>>0,p>>>0,x)},arguments)},__wbg_texSubImage3D_16678785ac62fd6b:function(){return b(function(u,e,t,n,a,o,i,s,l,d,p,x){u.texSubImage3D(e>>>0,t,n,a,o,i,s,l,d>>>0,p>>>0,x)},arguments)},__wbg_texSubImage3D_3ee8764dfdcb6746:function(){return b(function(u,e,t,n,a,o,i,s,l,d,p,x){u.texSubImage3D(e>>>0,t,n,a,o,i,s,l,d>>>0,p>>>0,x)},arguments)},__wbg_texSubImage3D_53489be691cee78d:function(){return b(function(u,e,t,n,a,o,i,s,l,d,p,x){u.texSubImage3D(e>>>0,t,n,a,o,i,s,l,d>>>0,p>>>0,x)},arguments)},__wbg_texSubImage3D_73d365baf8dad003:function(){return b(function(u,e,t,n,a,o,i,s,l,d,p,x){u.texSubImage3D(e>>>0,t,n,a,o,i,s,l,d>>>0,p>>>0,x)},arguments)},__wbg_texSubImage3D_8a2331639ee1ee0e:function(){return b(function(u,e,t,n,a,o,i,s,l,d,p,x){u.texSubImage3D(e>>>0,t,n,a,o,i,s,l,d>>>0,p>>>0,x)},arguments)},__wbg_texSubImage3D_9b0bd9fd73d7bb1c:function(){return b(function(u,e,t,n,a,o,i,s,l,d,p,x){u.texSubImage3D(e>>>0,t,n,a,o,i,s,l,d>>>0,p>>>0,x)},arguments)},__wbg_texSubImage3D_fcc8b10e5c1a3b28:function(){return b(function(u,e,t,n,a,o,i,s,l,d,p,x){u.texSubImage3D(e>>>0,t,n,a,o,i,s,l,d>>>0,p>>>0,x)},arguments)},__wbg_then_7026b513a94278a8:function(u,e){return u.then(e)},__wbg_then_72819b8d4e081fb5:function(u,e,t){return u.then(e,t)},__wbg_toString_033acf19ce89359c:function(u){return u.toString()},__wbg_transform_62123174d9cd3977:function(){return b(function(u,e,t,n,a,o,i){u.transform(e,t,n,a,o,i)},arguments)},__wbg_unconfigure_7ca436ff70c0bcc3:function(u){u.unconfigure()},__wbg_uniform1f_e92095ce29c38424:function(u,e,t){u.uniform1f(e,t)},__wbg_uniform1f_e93503bc589b432d:function(u,e,t){u.uniform1f(e,t)},__wbg_uniform1fv_b3953ed7fd6bb740:function(u,e,t,n){u.uniform1fv(e,$(t,n))},__wbg_uniform1i_235dff1d94e0df95:function(u,e,t){u.uniform1i(e,t)},__wbg_uniform1i_d5db9c3184abbd04:function(u,e,t){u.uniform1i(e,t)},__wbg_uniform1ui_8bbaaa1161bfd433:function(u,e,t){u.uniform1ui(e,t>>>0)},__wbg_uniform2fv_1443080aaf9c1077:function(u,e,t,n){u.uniform2fv(e,$(t,n))},__wbg_uniform2fv_b039f28911c30526:function(u,e,t,n){u.uniform2fv(e,$(t,n))},__wbg_uniform2iv_9648a06d054a25aa:function(u,e,t,n){u.uniform2iv(e,Eu(t,n))},__wbg_uniform2iv_e0496dc424dc25ec:function(u,e,t,n){u.uniform2iv(e,Eu(t,n))},__wbg_uniform2uiv_935dfb31f50dfbe3:function(u,e,t,n){u.uniform2uiv(e,Iu(t,n))},__wbg_uniform3fv_025760367cc4eed3:function(u,e,t,n){u.uniform3fv(e,$(t,n))},__wbg_uniform3fv_b985d45f54156d3b:function(u,e,t,n){u.uniform3fv(e,$(t,n))},__wbg_uniform3iv_193b7a0e1ae9ac9a:function(u,e,t,n){u.uniform3iv(e,Eu(t,n))},__wbg_uniform3iv_63e82687b07e66fc:function(u,e,t,n){u.uniform3iv(e,Eu(t,n))},__wbg_uniform3uiv_ccd86b78a5fb3077:function(u,e,t,n){u.uniform3uiv(e,Iu(t,n))},__wbg_uniform4f_61192d516e9bede4:function(u,e,t,n,a,o){u.uniform4f(e,t,n,a,o)},__wbg_uniform4f_d9bb623add5d2541:function(u,e,t,n,a,o){u.uniform4f(e,t,n,a,o)},__wbg_uniform4fv_c39527800fc76c8e:function(u,e,t,n){u.uniform4fv(e,$(t,n))},__wbg_uniform4fv_fcff56a650906708:function(u,e,t,n){u.uniform4fv(e,$(t,n))},__wbg_uniform4iv_197c2f54a8dfb5c2:function(u,e,t,n){u.uniform4iv(e,Eu(t,n))},__wbg_uniform4iv_9e6e36f0e1d1f84d:function(u,e,t,n){u.uniform4iv(e,Eu(t,n))},__wbg_uniform4uiv_73fc9e298d02c948:function(u,e,t,n){u.uniform4uiv(e,Iu(t,n))},__wbg_uniformBlockBinding_057177606c8b522f:function(u,e,t,n){u.uniformBlockBinding(e,t>>>0,n>>>0)},__wbg_uniformMatrix2fv_013723900a9cb65c:function(u,e,t,n,a){u.uniformMatrix2fv(e,t!==0,$(n,a))},__wbg_uniformMatrix2fv_fb61eccac67a8218:function(u,e,t,n,a){u.uniformMatrix2fv(e,t!==0,$(n,a))},__wbg_uniformMatrix2x3fv_de8b00219f47ffb4:function(u,e,t,n,a){u.uniformMatrix2x3fv(e,t!==0,$(n,a))},__wbg_uniformMatrix2x4fv_e659cc34e95fee5e:function(u,e,t,n,a){u.uniformMatrix2x4fv(e,t!==0,$(n,a))},__wbg_uniformMatrix3fv_3e548032fc28c3e2:function(u,e,t,n,a){u.uniformMatrix3fv(e,t!==0,$(n,a))},__wbg_uniformMatrix3fv_72ca83d3393e0364:function(u,e,t,n,a){u.uniformMatrix3fv(e,t!==0,$(n,a))},__wbg_uniformMatrix3x2fv_8598636e806d318d:function(u,e,t,n,a){u.uniformMatrix3x2fv(e,t!==0,$(n,a))},__wbg_uniformMatrix3x4fv_277fbf38db85e612:function(u,e,t,n,a){u.uniformMatrix3x4fv(e,t!==0,$(n,a))},__wbg_uniformMatrix4fv_20161efad644f822:function(u,e,t,n,a){u.uniformMatrix4fv(e,t!==0,$(n,a))},__wbg_uniformMatrix4fv_8689fd0481ac5ab4:function(u,e,t,n,a){u.uniformMatrix4fv(e,t!==0,$(n,a))},__wbg_uniformMatrix4x2fv_e91bd4e774f6266d:function(u,e,t,n,a){u.uniformMatrix4x2fv(e,t!==0,$(n,a))},__wbg_uniformMatrix4x3fv_a829c88dfd0c29d3:function(u,e,t,n,a){u.uniformMatrix4x3fv(e,t!==0,$(n,a))},__wbg_unmap_073211b910c6a369:function(u){u.unmap()},__wbg_url_82c95d5d2e2ba977:function(u,e){let t=e.url,n=A(t,_.__wbindgen_malloc,_.__wbindgen_realloc),a=y;F().setInt32(u+4,a,!0),F().setInt32(u+0,n,!0)},__wbg_useProgram_1c047de878f20b72:function(u,e){u.useProgram(e)},__wbg_useProgram_9edff145e073d3b1:function(u,e){u.useProgram(e)},__wbg_userActivation_7f2f2f2659ad0d1a:function(u){return u.userActivation},__wbg_value_1e2369fab29b420e:function(u){return u.value},__wbg_values_2a12fb5a6064a244:function(u){return u.values()},__wbg_vertexAttribDivisorANGLE_581f060f68a0c850:function(u,e,t){u.vertexAttribDivisorANGLE(e>>>0,t>>>0)},__wbg_vertexAttribDivisor_f910af52b19ce382:function(u,e,t){u.vertexAttribDivisor(e>>>0,t>>>0)},__wbg_vertexAttribIPointer_54e6be6fa5e39567:function(u,e,t,n,a,o){u.vertexAttribIPointer(e>>>0,t,n>>>0,a,o)},__wbg_vertexAttribPointer_7bc186aca7721b90:function(u,e,t,n,a,o,i){u.vertexAttribPointer(e>>>0,t,n>>>0,a!==0,o,i)},__wbg_vertexAttribPointer_b0838f8618a8c446:function(u,e,t,n,a,o,i){u.vertexAttribPointer(e>>>0,t,n>>>0,a!==0,o,i)},__wbg_view_7685fe4b2845c5b6:function(u){let e=u.view;return v(e)?0:B(e)},__wbg_viewport_07bb1829f0fe2245:function(u,e,t,n,a){u.viewport(e,t,n,a)},__wbg_viewport_dfe81d333ce7be86:function(u,e,t,n,a){u.viewport(e,t,n,a)},__wbg_visibleRect_0d5e95bfe9d464ca:function(u){let e=u.visibleRect;return v(e)?0:B(e)},__wbg_wasClean_76925d0fb8cf2795:function(u){return u.wasClean},__wbg_width_1952934caca67137:function(u){return u.width},__wbg_width_25247161d477c7d5:function(u){return u.width},__wbg_width_4bb073b449891b57:function(u){return u.width},__wbg_width_64eb09b40bf1526e:function(u){return u.width},__wbg_width_aeade399d283e83a:function(u){return u.width},__wbg_writeTexture_4d444c92b271de25:function(){return b(function(u,e,t,n,a,o){u.writeTexture(e,ou(t,n),a,o)},arguments)},__wbindgen_cast_0000000000000001:function(u,e){return K(u,e,x4)},__wbindgen_cast_0000000000000002:function(u,e){return K(u,e,y4)},__wbindgen_cast_0000000000000003:function(u,e){return K(u,e,l4)},__wbindgen_cast_0000000000000004:function(u,e){return K(u,e,c4)},__wbindgen_cast_0000000000000005:function(u,e){return Pt(u,e,_4)},__wbindgen_cast_0000000000000006:function(u,e){return K(u,e,f4)},__wbindgen_cast_0000000000000007:function(u,e){return K(u,e,d4)},__wbindgen_cast_0000000000000008:function(u,e){return K(u,e,b4)},__wbindgen_cast_0000000000000009:function(u,e){return K(u,e,v4)},__wbindgen_cast_000000000000000a:function(u,e){return K(u,e,m4)},__wbindgen_cast_000000000000000b:function(u,e){return K(u,e,g4)},__wbindgen_cast_000000000000000c:function(u,e){return K(u,e,E4)},__wbindgen_cast_000000000000000d:function(u,e){return K(u,e,p4)},__wbindgen_cast_000000000000000e:function(u,e){return Pt(u,e,w4)},__wbindgen_cast_000000000000000f:function(u,e){return K(u,e,D4)},__wbindgen_cast_0000000000000010:function(u,e){return K(u,e,h4)},__wbindgen_cast_0000000000000011:function(u,e){return K(u,e,C4)},__wbindgen_cast_0000000000000012:function(u,e){return K(u,e,F4)},__wbindgen_cast_0000000000000013:function(u,e){return K(u,e,i4)},__wbindgen_cast_0000000000000014:function(u,e){return K(u,e,s4)},__wbindgen_cast_0000000000000015:function(u){return u},__wbindgen_cast_0000000000000016:function(u,e){return $(u,e)},__wbindgen_cast_0000000000000017:function(u,e){return B4(u,e)},__wbindgen_cast_0000000000000018:function(u,e){return Eu(u,e)},__wbindgen_cast_0000000000000019:function(u,e){return A4(u,e)},__wbindgen_cast_000000000000001a:function(u,e){return R4(u,e)},__wbindgen_cast_000000000000001b:function(u,e){return Iu(u,e)},__wbindgen_cast_000000000000001c:function(u,e){return ou(u,e)},__wbindgen_cast_000000000000001d:function(u,e){return g(u,e)},__wbindgen_init_externref_table:function(){let u=_.__wbindgen_externrefs,e=u.grow(4);u.set(0,void 0),u.set(e+0,void 0),u.set(e+1,null),u.set(e+2,!0),u.set(e+3,!1)}}}}function i4(u,e){_.wasm_bindgen_909b301facfb1c54___convert__closures_____invoke_______true_(u,e)}function s4(u,e){_.wasm_bindgen_909b301facfb1c54___convert__closures_____invoke_______true__1_(u,e)}function l4(u,e,t){_.wasm_bindgen_909b301facfb1c54___convert__closures_____invoke___web_sys_c9d12ba6abcd0664___features__gen_ErrorEvent__ErrorEvent______true_(u,e,t)}function c4(u,e,t){_.wasm_bindgen_909b301facfb1c54___convert__closures_____invoke___web_sys_c9d12ba6abcd0664___features__gen_CloseEvent__CloseEvent______true_(u,e,t)}function _4(u,e,t){_.wasm_bindgen_909b301facfb1c54___convert__closures_____invoke___web_sys_c9d12ba6abcd0664___features__gen_VideoFrame__VideoFrame______true_(u,e,t)}function f4(u,e,t){_.wasm_bindgen_909b301facfb1c54___convert__closures_____invoke___web_sys_c9d12ba6abcd0664___features__gen_ErrorEvent__ErrorEvent______true__5(u,e,t)}function d4(u,e,t){_.wasm_bindgen_909b301facfb1c54___convert__closures_____invoke___web_sys_c9d12ba6abcd0664___features__gen_CloseEvent__CloseEvent______true__6(u,e,t)}function b4(u,e,t){_.wasm_bindgen_909b301facfb1c54___convert__closures_____invoke___web_sys_c9d12ba6abcd0664___features__gen_ErrorEvent__ErrorEvent______true__7(u,e,t)}function m4(u,e,t){_.wasm_bindgen_909b301facfb1c54___convert__closures_____invoke___web_sys_c9d12ba6abcd0664___features__gen_ErrorEvent__ErrorEvent______true__9(u,e,t)}function g4(u,e,t){_.wasm_bindgen_909b301facfb1c54___convert__closures_____invoke___web_sys_c9d12ba6abcd0664___features__gen_CloseEvent__CloseEvent______true__10(u,e,t)}function E4(u,e,t){_.wasm_bindgen_909b301facfb1c54___convert__closures_____invoke___web_sys_c9d12ba6abcd0664___features__gen_ErrorEvent__ErrorEvent______true__11(u,e,t)}function p4(u,e,t){_.wasm_bindgen_909b301facfb1c54___convert__closures_____invoke___web_sys_c9d12ba6abcd0664___features__gen_ErrorEvent__ErrorEvent______true__12(u,e,t)}function w4(u,e,t){_.wasm_bindgen_909b301facfb1c54___convert__closures_____invoke___web_sys_c9d12ba6abcd0664___features__gen_VideoFrame__VideoFrame______true__13(u,e,t)}function D4(u,e,t){_.wasm_bindgen_909b301facfb1c54___convert__closures_____invoke___web_sys_c9d12ba6abcd0664___features__gen_ErrorEvent__ErrorEvent______true__14(u,e,t)}function h4(u,e,t){_.wasm_bindgen_909b301facfb1c54___convert__closures_____invoke___web_sys_c9d12ba6abcd0664___features__gen_ErrorEvent__ErrorEvent______true__15(u,e,t)}function x4(u,e,t){let n=_.wasm_bindgen_909b301facfb1c54___convert__closures_____invoke___wasm_bindgen_909b301facfb1c54___JsValue__core_d941ad8722425d2e___result__Result_____wasm_bindgen_909b301facfb1c54___JsError___true_(u,e,t);if(n[1])throw ku(n[0])}function v4(u,e,t){let n=_.wasm_bindgen_909b301facfb1c54___convert__closures_____invoke___wasm_bindgen_909b301facfb1c54___sys__JsNullable_wgpu_d9c7068e3f49dc13___backend__webgpu__webgpu_sys__gen_GpuError__GpuError___core_d941ad8722425d2e___result__Result_____wasm_bindgen_909b301facfb1c54___JsError___true_(u,e,t);if(n[1])throw ku(n[0])}function C4(u,e,t){let n=_.wasm_bindgen_909b301facfb1c54___convert__closures_____invoke___wasm_bindgen_909b301facfb1c54___sys__JsNullable_wgpu_d9c7068e3f49dc13___backend__webgpu__webgpu_sys__gen_GpuError__GpuError___core_d941ad8722425d2e___result__Result_____wasm_bindgen_909b301facfb1c54___JsError___true__16(u,e,t);if(n[1])throw ku(n[0])}function F4(u,e,t){let n=_.wasm_bindgen_909b301facfb1c54___convert__closures_____invoke___wasm_bindgen_909b301facfb1c54___sys__JsNullable_wgpu_d9c7068e3f49dc13___backend__webgpu__webgpu_sys__gen_GpuError__GpuError___core_d941ad8722425d2e___result__Result_____wasm_bindgen_909b301facfb1c54___JsError___true__17(u,e,t);if(n[1])throw ku(n[0])}function It(u,e,t,n){_.wasm_bindgen_909b301facfb1c54___convert__closures_____invoke___js_sys_ae2a1d94b7095a3a___Function_fn_wasm_bindgen_909b301facfb1c54___JsValue_____wasm_bindgen_909b301facfb1c54___sys__Undefined___js_sys_ae2a1d94b7095a3a___Function_fn_wasm_bindgen_909b301facfb1c54___JsValue_____wasm_bindgen_909b301facfb1c54___sys__Undefined_______true_(u,e,t,n)}function y4(u,e,t){_.wasm_bindgen_909b301facfb1c54___convert__closures_____invoke___f64______true_(u,e,t)}function B(u){let e=_.__externref_table_alloc();return _.__wbindgen_externrefs.set(e,u),e}function D0(u){let e=typeof u;if(e=="number"||e=="boolean"||u==null)return`${u}`;if(e=="string")return`"${u}"`;if(e=="symbol"){let a=u.description;return a==null?"Symbol":`Symbol(${a})`}if(e=="function"){let a=u.name;return typeof a=="string"&&a.length>0?`Function(${a})`:"Function"}if(Array.isArray(u)){let a=u.length,o="[";a>0&&(o+=D0(u[0]));for(let i=1;i<a;i++)o+=", "+D0(u[i]);return o+="]",o}let t=/\[object ([^\]]+)\]/.exec(toString.call(u)),n;if(t&&t.length>1)n=t[1];else return toString.call(u);if(n=="Object")try{return"Object("+JSON.stringify(u)+")"}catch{return"Object"}return u instanceof Error?`${u.name}: ${u.message}
${u.stack}`:n}function $(u,e){return u=u>>>0,z4().subarray(u/4,u/4+e)}function k4(u,e){return u=u>>>0,I4().subarray(u/8,u/8+e)}function B4(u,e){return u=u>>>0,P4().subarray(u/2,u/2+e)}function Eu(u,e){return u=u>>>0,T4().subarray(u/4,u/4+e)}function A4(u,e){return u=u>>>0,M4().subarray(u/1,u/1+e)}function j4(u,e){u=u>>>0;let t=F(),n=[];for(let a=u;a<u+4*e;a+=4)n.push(_.__wbindgen_externrefs.get(t.getUint32(a,!0)));return _.__externref_drop_slice(u,e),n}function au(u,e){u=u>>>0;let t=F(),n=[];for(let a=u;a<u+4*e;a+=4)n.push(_.__wbindgen_externrefs.get(t.getUint32(a,!0)));return n}function R4(u,e){return u=u>>>0,O4().subarray(u/2,u/2+e)}function Iu(u,e){return u=u>>>0,W4().subarray(u/4,u/4+e)}function ou(u,e){return u=u>>>0,Pu().subarray(u/1,u/1+e)}function S4(u,e){return u=u>>>0,q4().subarray(u/1,u/1+e)}function F(){return(wu===null||wu.buffer.detached===!0||wu.buffer.detached===void 0&&wu.buffer!==_.memory.buffer)&&(wu=new DataView(_.memory.buffer)),wu}function z4(){return(Tu===null||Tu.byteLength===0)&&(Tu=new Float32Array(_.memory.buffer)),Tu}function I4(){return(Mu===null||Mu.byteLength===0)&&(Mu=new Float64Array(_.memory.buffer)),Mu}function P4(){return(Ou===null||Ou.byteLength===0)&&(Ou=new Int16Array(_.memory.buffer)),Ou}function T4(){return(Wu===null||Wu.byteLength===0)&&(Wu=new Int32Array(_.memory.buffer)),Wu}function M4(){return(qu===null||qu.byteLength===0)&&(qu=new Int8Array(_.memory.buffer)),qu}function g(u,e){return L4(u>>>0,e)}function O4(){return(Lu===null||Lu.byteLength===0)&&(Lu=new Uint16Array(_.memory.buffer)),Lu}function W4(){return($u===null||$u.byteLength===0)&&($u=new Uint32Array(_.memory.buffer)),$u}function Pu(){return(Uu===null||Uu.byteLength===0)&&(Uu=new Uint8Array(_.memory.buffer)),Uu}function q4(){return(Nu===null||Nu.byteLength===0)&&(Nu=new Uint8ClampedArray(_.memory.buffer)),Nu}function b(u,e){try{return u.apply(this,e)}catch(t){let n=B(t);_.__wbindgen_exn_store(n)}}function v(u){return u==null}function Pt(u,e,t){let n={a:u,b:e,cnt:1},a=(...o)=>{n.cnt++;try{return t(n.a,n.b,...o)}finally{a._wbg_cb_unref()}};return a._wbg_cb_unref=()=>{--n.cnt===0&&(_.__wbindgen_destroy_closure(n.a,n.b),n.a=0,me.unregister(n))},me.register(a,n,n),a}function K(u,e,t){let n={a:u,b:e,cnt:1},a=(...o)=>{n.cnt++;let i=n.a;n.a=0;try{return t(i,n.b,...o)}finally{n.a=i,a._wbg_cb_unref()}};return a._wbg_cb_unref=()=>{--n.cnt===0&&(_.__wbindgen_destroy_closure(n.a,n.b),n.a=0,me.unregister(n))},me.register(a,n,n),a}function h0(u,e){let t=e(u.length*1,1)>>>0;return Pu().set(u,t/1),y=u.length,t}function x0(u,e){let t=e(u.length*4,4)>>>0;for(let n=0;n<u.length;n++){let a=B(u[n]);F().setUint32(t+4*n,a,!0)}return y=u.length,t}function A(u,e,t){if(t===void 0){let s=Vu.encode(u),l=e(s.length,1)>>>0;return Pu().subarray(l,l+s.length).set(s),y=s.length,l}let n=u.length,a=e(n,1)>>>0,o=Pu(),i=0;for(;i<n;i++){let s=u.charCodeAt(i);if(s>127)break;o[a+i]=s}if(i!==n){i!==0&&(u=u.slice(i)),a=t(a,n,n=i+u.length*3,1)>>>0;let s=Pu().subarray(a+i,a+n),l=Vu.encodeInto(u,s);i+=l.written,a=t(a,n,i,1)>>>0}return y=i,a}function ku(u){let e=_.__wbindgen_externrefs.get(u);return _.__externref_table_dealloc(u),e}function L4(u,e){return Ve+=e,Ve>=_n&&(ge=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0}),ge.decode(),Ve=e),ge.decode(Pu().subarray(u,u+e))}function Tt(u,e){return H4=u,_=u.exports,V4=e,wu=null,Tu=null,Mu=null,Ou=null,Wu=null,qu=null,Lu=null,$u=null,Uu=null,Nu=null,_.__wbindgen_start(),_}async function $4(u,e){if(typeof Response=="function"&&u instanceof Response){if(!u.ok)throw new Error(`failed to fetch Wasm: ${u.status} ${u.statusText} fetching '${u.url}'`);if(typeof WebAssembly.instantiateStreaming=="function")try{return await WebAssembly.instantiateStreaming(u,e)}catch(a){if(t(u.type)&&u.headers.get("Content-Type")!=="application/wasm")console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n",a);else throw a}let n=await u.arrayBuffer();return await WebAssembly.instantiate(n,e)}else{let n=await WebAssembly.instantiate(u,e);return n instanceof WebAssembly.Instance?{instance:n,module:u}:n}function t(n){switch(n){case"basic":case"cors":case"default":return!0}return!1}}function U4(u){if(_!==void 0)return _;u!==void 0&&(Object.getPrototypeOf(u)===Object.prototype?{module:u}=u:console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));let e=zt();u instanceof WebAssembly.Module||(u=new WebAssembly.Module(u));let t=new WebAssembly.Instance(u,e);return Tt(t,u)}async function N4(u){if(_!==void 0)return _;u!==void 0&&(Object.getPrototypeOf(u)===Object.prototype?{module_or_path:u}=u:console.warn("using deprecated parameters for the initialization function; pass a single object instead"));let e=zt();(typeof u=="string"||typeof Request=="function"&&u instanceof Request||typeof URL=="function"&&u instanceof URL)&&(u=fetch(u));let{instance:t,module:n}=await $4(await u,e);return Tt(t,n)}var v0,C0,F0,be,Te,Me,Mt,Ot,y0,Wt,qt,Oe,Lt,k0,$t,Ut,Nt,Vt,We,Ht,B0,Gt,qe,Le,Jt,Kt,Zt,Qt,Yt,$e,Xt,Ue,A0,un,pu,en,Ne,tn,nn,rn,an,on,sn,ln,cn,j0,R0,S0,me,wu,Tu,Mu,Ou,Wu,qu,Lu,$u,Uu,Nu,ge,_n,Ve,Vu,y,V4,H4,_,G4=fe(()=>{"use strict";h(),Rt(),v0=class{__destroy_into_raw(){let u=this.__wbg_ptr;return this.__wbg_ptr=0,sn.unregister(this),u}free(){let u=this.__destroy_into_raw();_.__wbg_intounderlyingbytesource_free(u,0)}get autoAllocateChunkSize(){return _.intounderlyingbytesource_autoAllocateChunkSize(this.__wbg_ptr)>>>0}cancel(){let u=this.__destroy_into_raw();_.intounderlyingbytesource_cancel(u)}pull(u){return _.intounderlyingbytesource_pull(this.__wbg_ptr,u)}start(u){_.intounderlyingbytesource_start(this.__wbg_ptr,u)}get type(){let u=_.intounderlyingbytesource_type(this.__wbg_ptr);return rn[u]}},Symbol.dispose&&(v0.prototype[Symbol.dispose]=v0.prototype.free),C0=class{__destroy_into_raw(){let u=this.__wbg_ptr;return this.__wbg_ptr=0,ln.unregister(this),u}free(){let u=this.__destroy_into_raw();_.__wbg_intounderlyingsink_free(u,0)}abort(u){let e=this.__destroy_into_raw();return _.intounderlyingsink_abort(e,u)}close(){let u=this.__destroy_into_raw();return _.intounderlyingsink_close(u)}write(u){return _.intounderlyingsink_write(this.__wbg_ptr,u)}},Symbol.dispose&&(C0.prototype[Symbol.dispose]=C0.prototype.free),F0=class{__destroy_into_raw(){let u=this.__wbg_ptr;return this.__wbg_ptr=0,cn.unregister(this),u}free(){let u=this.__destroy_into_raw();_.__wbg_intounderlyingsource_free(u,0)}cancel(){let u=this.__destroy_into_raw();_.intounderlyingsource_cancel(u)}pull(u){return _.intounderlyingsource_pull(this.__wbg_ptr,u)}},Symbol.dispose&&(F0.prototype[Symbol.dispose]=F0.prototype.free),be=class Rr{static __wrap(e){let t=Object.create(Rr.prototype);return t.__wbg_ptr=e,j0.register(t,t.__wbg_ptr,t),t}__destroy_into_raw(){let e=this.__wbg_ptr;return this.__wbg_ptr=0,j0.unregister(this),e}free(){let e=this.__destroy_into_raw();_.__wbg_rufflehandle_free(e,0)}audio_context(){return _.rufflehandle_audio_context(this.__wbg_ptr)}call_exposed_callback(e,t){let n=A(e,_.__wbindgen_malloc,_.__wbindgen_realloc),a=y,o=x0(t,_.__wbindgen_malloc),i=y;return _.rufflehandle_call_exposed_callback(this.__wbg_ptr,n,a,o,i)}clear_custom_menu_items(){_.rufflehandle_clear_custom_menu_items(this.__wbg_ptr)}destroy(){_.rufflehandle_destroy(this.__wbg_ptr)}enable_background_tick_mode(){_.rufflehandle_enable_background_tick_mode(this.__wbg_ptr)}has_focus(){return _.rufflehandle_has_focus(this.__wbg_ptr)!==0}is_playing(){return _.rufflehandle_is_playing(this.__wbg_ptr)!==0}static is_wasm_simd_used(){return _.rufflehandle_is_wasm_simd_used()!==0}load_data(e,t,n){let a=A(n,_.__wbindgen_malloc,_.__wbindgen_realloc),o=y,i=_.rufflehandle_load_data(this.__wbg_ptr,e,t,a,o);if(i[1])throw ku(i[0])}pause(){_.rufflehandle_pause(this.__wbg_ptr)}play(){_.rufflehandle_play(this.__wbg_ptr)}prepare_context_menu(){return _.rufflehandle_prepare_context_menu(this.__wbg_ptr)}renderer_debug_info(){return _.rufflehandle_renderer_debug_info(this.__wbg_ptr)}renderer_name(){return _.rufflehandle_renderer_name(this.__wbg_ptr)}restart_animation_loop(){_.rufflehandle_restart_animation_loop(this.__wbg_ptr)}run_context_menu_callback(e){return _.rufflehandle_run_context_menu_callback(this.__wbg_ptr,e)}set_fullscreen(e){_.rufflehandle_set_fullscreen(this.__wbg_ptr,e)}set_trace_observer(e){_.rufflehandle_set_trace_observer(this.__wbg_ptr,e)}set_volume(e){_.rufflehandle_set_volume(this.__wbg_ptr,e)}stream_from(e,t){let n=A(e,_.__wbindgen_malloc,_.__wbindgen_realloc),a=y,o=_.rufflehandle_stream_from(this.__wbg_ptr,n,a,t);if(o[1])throw ku(o[0])}tick_for_background(e){_.rufflehandle_tick_for_background(this.__wbg_ptr,e)}volume(){return _.rufflehandle_volume(this.__wbg_ptr)}},Symbol.dispose&&(be.prototype[Symbol.dispose]=be.prototype.free),Te=class{toJSON(){return{}}toString(){return JSON.stringify(this)}__destroy_into_raw(){let u=this.__wbg_ptr;return this.__wbg_ptr=0,R0.unregister(this),u}free(){let u=this.__destroy_into_raw();_.__wbg_ruffleinstancebuilder_free(u,0)}addFont(u,e){let t=A(u,_.__wbindgen_malloc,_.__wbindgen_realloc),n=y,a=h0(e,_.__wbindgen_malloc),o=y;_.ruffleinstancebuilder_addFont(this.__wbg_ptr,t,n,a,o)}addGamepadButtonMapping(u,e){let t=A(u,_.__wbindgen_malloc,_.__wbindgen_realloc),n=y;_.ruffleinstancebuilder_addGamepadButtonMapping(this.__wbg_ptr,t,n,e)}addSocketProxy(u,e,t){let n=A(u,_.__wbindgen_malloc,_.__wbindgen_realloc),a=y,o=A(t,_.__wbindgen_malloc,_.__wbindgen_realloc),i=y;_.ruffleinstancebuilder_addSocketProxy(this.__wbg_ptr,n,a,e,o,i)}addUrlRewriteRule(u,e){let t=A(e,_.__wbindgen_malloc,_.__wbindgen_realloc),n=y;_.ruffleinstancebuilder_addUrlRewriteRule(this.__wbg_ptr,u,t,n)}build(u,e){return _.ruffleinstancebuilder_build(this.__wbg_ptr,u,e)}constructor(){let u=_.ruffleinstancebuilder_new();return this.__wbg_ptr=u,R0.register(this,this.__wbg_ptr,this),this}setAllowFullscreen(u){_.ruffleinstancebuilder_setAllowFullscreen(this.__wbg_ptr,u)}setAllowNetworking(u){let e=A(u,_.__wbindgen_malloc,_.__wbindgen_realloc),t=y;_.ruffleinstancebuilder_setAllowNetworking(this.__wbg_ptr,e,t)}setAllowScriptAccess(u){_.ruffleinstancebuilder_setAllowScriptAccess(this.__wbg_ptr,u)}setBackgroundColor(u){_.ruffleinstancebuilder_setBackgroundColor(this.__wbg_ptr,v(u)?Number.MAX_SAFE_INTEGER:u>>>0)}setBaseUrl(u){var e=v(u)?0:A(u,_.__wbindgen_malloc,_.__wbindgen_realloc),t=y;_.ruffleinstancebuilder_setBaseUrl(this.__wbg_ptr,e,t)}setCompatibilityRules(u){_.ruffleinstancebuilder_setCompatibilityRules(this.__wbg_ptr,u)}setCredentialAllowList(u){let e=x0(u,_.__wbindgen_malloc),t=y;_.ruffleinstancebuilder_setCredentialAllowList(this.__wbg_ptr,e,t)}setDefaultFont(u,e){let t=A(u,_.__wbindgen_malloc,_.__wbindgen_realloc),n=y,a=x0(e,_.__wbindgen_malloc),o=y;_.ruffleinstancebuilder_setDefaultFont(this.__wbg_ptr,t,n,a,o)}setDeviceFontRenderer(u){let e=A(u,_.__wbindgen_malloc,_.__wbindgen_realloc),t=y;_.ruffleinstancebuilder_setDeviceFontRenderer(this.__wbg_ptr,e,t)}setForceAlign(u){_.ruffleinstancebuilder_setForceAlign(this.__wbg_ptr,u)}setForceScale(u){_.ruffleinstancebuilder_setForceScale(this.__wbg_ptr,u)}setFrameRate(u){_.ruffleinstancebuilder_setFrameRate(this.__wbg_ptr,!v(u),v(u)?0:u)}setLetterbox(u){let e=A(u,_.__wbindgen_malloc,_.__wbindgen_realloc),t=y;_.ruffleinstancebuilder_setLetterbox(this.__wbg_ptr,e,t)}setLogLevel(u){let e=A(u,_.__wbindgen_malloc,_.__wbindgen_realloc),t=y;_.ruffleinstancebuilder_setLogLevel(this.__wbg_ptr,e,t)}setMaxExecutionDuration(u){_.ruffleinstancebuilder_setMaxExecutionDuration(this.__wbg_ptr,u)}setOpenUrlMode(u){let e=A(u,_.__wbindgen_malloc,_.__wbindgen_realloc),t=y;_.ruffleinstancebuilder_setOpenUrlMode(this.__wbg_ptr,e,t)}setPlayerRuntime(u){let e=A(u,_.__wbindgen_malloc,_.__wbindgen_realloc),t=y;_.ruffleinstancebuilder_setPlayerRuntime(this.__wbg_ptr,e,t)}setPlayerVersion(u){_.ruffleinstancebuilder_setPlayerVersion(this.__wbg_ptr,v(u)?16777215:u)}setPreferredRenderer(u){var e=v(u)?0:A(u,_.__wbindgen_malloc,_.__wbindgen_realloc),t=y;_.ruffleinstancebuilder_setPreferredRenderer(this.__wbg_ptr,e,t)}setQuality(u){let e=A(u,_.__wbindgen_malloc,_.__wbindgen_realloc),t=y;_.ruffleinstancebuilder_setQuality(this.__wbg_ptr,e,t)}setScale(u){let e=A(u,_.__wbindgen_malloc,_.__wbindgen_realloc),t=y;_.ruffleinstancebuilder_setScale(this.__wbg_ptr,e,t)}setScrollingBehavior(u){let e=A(u,_.__wbindgen_malloc,_.__wbindgen_realloc),t=y;_.ruffleinstancebuilder_setScrollingBehavior(this.__wbg_ptr,e,t)}setShowMenu(u){_.ruffleinstancebuilder_setShowMenu(this.__wbg_ptr,u)}setStageAlign(u){let e=A(u,_.__wbindgen_malloc,_.__wbindgen_realloc),t=y;_.ruffleinstancebuilder_setStageAlign(this.__wbg_ptr,e,t)}setUpgradeToHttps(u){_.ruffleinstancebuilder_setUpgradeToHttps(this.__wbg_ptr,u)}setVolume(u){_.ruffleinstancebuilder_setVolume(this.__wbg_ptr,u)}setWmode(u){var e=v(u)?0:A(u,_.__wbindgen_malloc,_.__wbindgen_realloc),t=y;_.ruffleinstancebuilder_setWmode(this.__wbg_ptr,e,t)}},Symbol.dispose&&(Te.prototype[Symbol.dispose]=Te.prototype.free),Me=class{__destroy_into_raw(){let u=this.__wbg_ptr;return this.__wbg_ptr=0,S0.unregister(this),u}free(){let u=this.__destroy_into_raw();_.__wbg_zipwriter_free(u,0)}addFile(u,e){let t=A(u,_.__wbindgen_malloc,_.__wbindgen_realloc),n=y,a=h0(e,_.__wbindgen_malloc),o=y;_.zipwriter_addFile(this.__wbg_ptr,t,n,a,o)}constructor(){let u=_.zipwriter_new();return this.__wbg_ptr=u,S0.register(this,this.__wbg_ptr,this),this}save(){let u=_.zipwriter_save(this.__wbg_ptr);if(u[3])throw ku(u[2]);var e=ou(u[0],u[1]).slice();return _.__wbindgen_free(u[0],u[1]*1,1),e}},Symbol.dispose&&(Me.prototype[Symbol.dispose]=Me.prototype.free),Mt=typeof AudioContext<"u"?AudioContext:typeof webkitAudioContext<"u"?webkitAudioContext:void 0,Ot=["blob","arraybuffer"],y0=["nonzero","evenodd"],Wt=["unconfigured","configured","closed"],qt=["key","delta"],Oe=["clamp-to-edge","repeat","mirror-repeat"],Lt=["auto"],k0=["zero","one","src","one-minus-src","src-alpha","one-minus-src-alpha","dst","one-minus-dst","dst-alpha","one-minus-dst-alpha","src-alpha-saturated","constant","one-minus-constant","src1","one-minus-src1","src1-alpha","one-minus-src1-alpha"],$t=["add","subtract","reverse-subtract","min","max"],Ut=["uniform","storage","read-only-storage"],Nt=["opaque","premultiplied"],Vt=["standard","extended"],We=["never","less","equal","less-equal","greater","not-equal","greater-equal","always"],Ht=["none","front","back"],B0=["nearest","linear"],Gt=["ccw","cw"],qe=["uint16","uint32"],Le=["load","clear"],Jt=["nearest","linear"],Kt=["low-power","high-performance"],Zt=["point-list","line-list","line-strip","triangle-list","triangle-strip"],Qt=["occlusion","timestamp"],Yt=["filtering","non-filtering","comparison"],$e=["keep","zero","replace","invert","increment-clamp","decrement-clamp","increment-wrap","decrement-wrap"],Xt=["write-only","read-only","read-write"],Ue=["store","discard"],A0=["all","stencil-only","depth-only"],un=["1d","2d","3d"],pu=["r8unorm","r8snorm","r8uint","r8sint","r16unorm","r16snorm","r16uint","r16sint","r16float","rg8unorm","rg8snorm","rg8uint","rg8sint","r32uint","r32sint","r32float","rg16unorm","rg16snorm","rg16uint","rg16sint","rg16float","rgba8unorm","rgba8unorm-srgb","rgba8snorm","rgba8uint","rgba8sint","bgra8unorm","bgra8unorm-srgb","rgb9e5ufloat","rgb10a2uint","rgb10a2unorm","rg11b10ufloat","rg32uint","rg32sint","rg32float","rgba16unorm","rgba16snorm","rgba16uint","rgba16sint","rgba16float","rgba32uint","rgba32sint","rgba32float","stencil8","depth16unorm","depth24plus","depth24plus-stencil8","depth32float","depth32float-stencil8","bc1-rgba-unorm","bc1-rgba-unorm-srgb","bc2-rgba-unorm","bc2-rgba-unorm-srgb","bc3-rgba-unorm","bc3-rgba-unorm-srgb","bc4-r-unorm","bc4-r-snorm","bc5-rg-unorm","bc5-rg-snorm","bc6h-rgb-ufloat","bc6h-rgb-float","bc7-rgba-unorm","bc7-rgba-unorm-srgb","etc2-rgb8unorm","etc2-rgb8unorm-srgb","etc2-rgb8a1unorm","etc2-rgb8a1unorm-srgb","etc2-rgba8unorm","etc2-rgba8unorm-srgb","eac-r11unorm","eac-r11snorm","eac-rg11unorm","eac-rg11snorm","astc-4x4-unorm","astc-4x4-unorm-srgb","astc-5x4-unorm","astc-5x4-unorm-srgb","astc-5x5-unorm","astc-5x5-unorm-srgb","astc-6x5-unorm","astc-6x5-unorm-srgb","astc-6x6-unorm","astc-6x6-unorm-srgb","astc-8x5-unorm","astc-8x5-unorm-srgb","astc-8x6-unorm","astc-8x6-unorm-srgb","astc-8x8-unorm","astc-8x8-unorm-srgb","astc-10x5-unorm","astc-10x5-unorm-srgb","astc-10x6-unorm","astc-10x6-unorm-srgb","astc-10x8-unorm","astc-10x8-unorm-srgb","astc-10x10-unorm","astc-10x10-unorm-srgb","astc-12x10-unorm","astc-12x10-unorm-srgb","astc-12x12-unorm","astc-12x12-unorm-srgb"],en=["float","unfilterable-float","depth","sint","uint"],Ne=["1d","2d","2d-array","cube","cube-array","3d"],tn=["uint8","uint8x2","uint8x4","sint8","sint8x2","sint8x4","unorm8","unorm8x2","unorm8x4","snorm8","snorm8x2","snorm8x4","uint16","uint16x2","uint16x4","sint16","sint16x2","sint16x4","unorm16","unorm16x2","unorm16x4","snorm16","snorm16x2","snorm16x4","float16","float16x2","float16x4","float32","float32x2","float32x3","float32x4","uint32","uint32x2","uint32x3","uint32x4","sint32","sint32x2","sint32x3","sint32x4","unorm10-10-10-2","unorm8x4-bgra"],nn=["vertex","instance"],rn=["bytes"],an=["omit","same-origin","include"],on=["I420","I420P10","I420P12","I420A","I420AP10","I420AP12","I422","I422P10","I422P12","I422A","I422AP10","I422AP12","I444","I444P10","I444P12","I444A","I444AP10","I444AP12","NV12","RGBA","RGBX","BGRA","BGRX"],sn=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(u=>_.__wbg_intounderlyingbytesource_free(u,1)),ln=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(u=>_.__wbg_intounderlyingsink_free(u,1)),cn=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(u=>_.__wbg_intounderlyingsource_free(u,1)),j0=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(u=>_.__wbg_rufflehandle_free(u,1)),R0=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(u=>_.__wbg_ruffleinstancebuilder_free(u,1)),S0=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(u=>_.__wbg_zipwriter_free(u,1)),me=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(u=>_.__wbindgen_destroy_closure(u.a,u.b)),wu=null,Tu=null,Mu=null,Ou=null,Wu=null,qu=null,Lu=null,$u=null,Uu=null,Nu=null,ge=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0}),ge.decode(),_n=2146435072,Ve=0,Vu=new TextEncoder,"encodeInto"in Vu||(Vu.encodeInto=function(u,e){let t=Vu.encode(u);return e.set(t),{read:u.length,written:t.length}}),y=0}),fn={};w0(fn,{RuffleHandle:()=>Ee,RuffleInstanceBuilder:()=>He,ZipWriter:()=>Ge,default:()=>za,global_init:()=>J4,initSync:()=>Sa});function J4(){c.global_init()}function dn(){return{__proto__:null,"./ruffle_web-wasm_mvp_bg.js":{__proto__:null,__wbg_Error_408e67f47ca7b58b:function(u,e){let t=Error(E(u,e));return f(t)},__wbg_Window_e6de206fcec1f90b:function(u){let e=r(u).Window;return f(e)},__wbg_WorkerGlobalScope_5b1c3fa5eed8a42d:function(u){let e=r(u).WorkerGlobalScope;return f(e)},__wbg___wbindgen_add_d4e2ca36d51d4d09:function(u,e){let t=r(u)+r(e);return f(t)},__wbg___wbindgen_boolean_get_c9c83ebd41b34df3:function(u){let e=r(u),t=typeof e=="boolean"?e:void 0;return C(t)?16777215:t?1:0},__wbg___wbindgen_debug_string_a57024b9c6e4a48b:function(u,e){let t=z0(r(e)),n=j(t,c.__wbindgen_malloc,c.__wbindgen_realloc),a=k;D().setInt32(u+4,a,!0),D().setInt32(u+0,n,!0)},__wbg___wbindgen_in_ac983077f137f2e6:function(u,e){return r(u)in r(e)},__wbg___wbindgen_is_function_5e4570eb24ffa122:function(u){return typeof r(u)=="function"},__wbg___wbindgen_is_null_7d13f41e1a2d5140:function(u){return r(u)===null},__wbg___wbindgen_is_string_e6f02f0ea5f20a32:function(u){return typeof r(u)=="string"},__wbg___wbindgen_is_undefined_6cff064c44e0d823:function(u){return r(u)===void 0},__wbg___wbindgen_number_get_136b9679cab35cfb:function(u,e){let t=r(e),n=typeof t=="number"?t:void 0;D().setFloat64(u+8,C(n)?0:n,!0),D().setInt32(u+0,!C(n),!0)},__wbg___wbindgen_string_get_d154f1e671052120:function(u,e){let t=r(e),n=typeof t=="string"?t:void 0;var a=C(n)?0:j(n,c.__wbindgen_malloc,c.__wbindgen_realloc),o=k;D().setInt32(u+4,o,!0),D().setInt32(u+0,a,!0)},__wbg___wbindgen_throw_bb96b2010945f0bc:function(u,e){throw new Error(E(u,e))},__wbg__wbg_cb_unref_be22cc64ae6946a0:function(u){r(u)._wbg_cb_unref()},__wbg_a_50b8aa2c55aab913:function(u){return r(u).a},__wbg_activeTexture_8e65ac2e8d488478:function(u,e){r(u).activeTexture(e>>>0)},__wbg_activeTexture_fd6262686afdbe2f:function(u,e){r(u).activeTexture(e>>>0)},__wbg_actualBoundingBoxAscent_4dcab656e4a31f96:function(u){return r(u).actualBoundingBoxAscent},__wbg_actualBoundingBoxDescent_77c46a72f390cca8:function(u){return r(u).actualBoundingBoxDescent},__wbg_actualBoundingBoxLeft_862e432cc4b67b21:function(u){return r(u).actualBoundingBoxLeft},__wbg_actualBoundingBoxRight_7dc82a3b2c564418:function(u){return r(u).actualBoundingBoxRight},__wbg_addColorStop_35d831fa917ffcd4:function(){return m(function(u,e,t,n){r(u).addColorStop(e,E(t,n))},arguments)},__wbg_addEventListener_3b8edc02c33d9f77:function(){return m(function(u,e,t,n){r(u).addEventListener(E(e,t),r(n))},arguments)},__wbg_addEventListener_d6fb728fba6ad35c:function(){return m(function(u,e,t,n,a){r(u).addEventListener(E(e,t),r(n),r(a))},arguments)},__wbg_addPath_2b5ccbd0d0049498:function(u,e,t){r(u).addPath(r(e),r(t))},__wbg_appendChild_d5cbce3d5fa81471:function(){return m(function(u,e){let t=r(u).appendChild(r(e));return f(t)},arguments)},__wbg_arrayBuffer_16433f17fbd74397:function(){return m(function(u){let e=r(u).arrayBuffer();return f(e)},arguments)},__wbg_assign_b4bc9b9355dde46c:function(){return m(function(u,e,t){r(u).assign(E(e,t))},arguments)},__wbg_attachShader_26751604f00d1f1b:function(u,e,t){r(u).attachShader(r(e),r(t))},__wbg_attachShader_61baa58641ea664a:function(u,e,t){r(u).attachShader(r(e),r(t))},__wbg_b_e13835841694635f:function(u){return r(u).b},__wbg_baseURI_2009585b672a389a:function(){return m(function(u,e){let t=r(e).baseURI;var n=C(t)?0:j(t,c.__wbindgen_malloc,c.__wbindgen_realloc),a=k;D().setInt32(u+4,a,!0),D().setInt32(u+0,n,!0)},arguments)},__wbg_beginQuery_444a51812fdbf958:function(u,e,t){r(u).beginQuery(e>>>0,r(t))},__wbg_beginRenderPass_0d07417115f8f7c8:function(){return m(function(u,e){let t=r(u).beginRenderPass(r(e));return f(t)},arguments)},__wbg_bezierCurveTo_6c962e111be3f1d0:function(u,e,t,n,a,o,i){r(u).bezierCurveTo(e,t,n,a,o,i)},__wbg_bindAttribLocation_1e182a50e1556784:function(u,e,t,n,a){r(u).bindAttribLocation(r(e),t>>>0,E(n,a))},__wbg_bindAttribLocation_9cc5ab15df1d042d:function(u,e,t,n,a){r(u).bindAttribLocation(r(e),t>>>0,E(n,a))},__wbg_bindBufferRange_5a8d28ef662d8746:function(u,e,t,n,a,o){r(u).bindBufferRange(e>>>0,t>>>0,r(n),a,o)},__wbg_bindBuffer_1fb12d083d2a22af:function(u,e,t){r(u).bindBuffer(e>>>0,r(t))},__wbg_bindBuffer_31cb159ab5dc5ba7:function(u,e,t){r(u).bindBuffer(e>>>0,r(t))},__wbg_bindFramebuffer_32ce672324ce8a16:function(u,e,t){r(u).bindFramebuffer(e>>>0,r(t))},__wbg_bindFramebuffer_e620067056f9316f:function(u,e,t){r(u).bindFramebuffer(e>>>0,r(t))},__wbg_bindRenderbuffer_765cffe23b9c36f7:function(u,e,t){r(u).bindRenderbuffer(e>>>0,r(t))},__wbg_bindRenderbuffer_9b313332bd7aa049:function(u,e,t){r(u).bindRenderbuffer(e>>>0,r(t))},__wbg_bindSampler_28b0a4c34c6f96d4:function(u,e,t){r(u).bindSampler(e>>>0,r(t))},__wbg_bindTexture_4c54ffb64c33564f:function(u,e,t){r(u).bindTexture(e>>>0,r(t))},__wbg_bindTexture_6fe86367f6be8f59:function(u,e,t){r(u).bindTexture(e>>>0,r(t))},__wbg_bindVertexArrayOES_96a4898652eac0d8:function(u,e){r(u).bindVertexArrayOES(r(e))},__wbg_bindVertexArray_0185d931d681d806:function(u,e){r(u).bindVertexArray(r(e))},__wbg_blendColor_402572bc445d3ac3:function(u,e,t,n,a){r(u).blendColor(e,t,n,a)},__wbg_blendColor_af92968fedc595b1:function(u,e,t,n,a){r(u).blendColor(e,t,n,a)},__wbg_blendEquationSeparate_5ab35e46e7f48717:function(u,e,t){r(u).blendEquationSeparate(e>>>0,t>>>0)},__wbg_blendEquationSeparate_9ad084e8266b8e3c:function(u,e,t){r(u).blendEquationSeparate(e>>>0,t>>>0)},__wbg_blendEquation_4bab539169e7e865:function(u,e){r(u).blendEquation(e>>>0)},__wbg_blendEquation_502ed4c6af5bf8ee:function(u,e){r(u).blendEquation(e>>>0)},__wbg_blendFuncSeparate_2e4d259caaba517e:function(u,e,t,n,a){r(u).blendFuncSeparate(e>>>0,t>>>0,n>>>0,a>>>0)},__wbg_blendFuncSeparate_66688b15ecc6529c:function(u,e,t,n,a){r(u).blendFuncSeparate(e>>>0,t>>>0,n>>>0,a>>>0)},__wbg_blendFunc_b7f382e97db2fd5b:function(u,e,t){r(u).blendFunc(e>>>0,t>>>0)},__wbg_blendFunc_d908118bbb181928:function(u,e,t){r(u).blendFunc(e>>>0,t>>>0)},__wbg_blitFramebuffer_20b32de88a3097b1:function(u,e,t,n,a,o,i,s,l,d,p){r(u).blitFramebuffer(e,t,n,a,o,i,s,l,d>>>0,p>>>0)},__wbg_body_d6eca0586d628e3c:function(u){let e=r(u).body;return C(e)?0:f(e)},__wbg_body_eb2e7e7701fa47ae:function(u){let e=r(u).body;return C(e)?0:f(e)},__wbg_bufferData_1dd2939db2d88d82:function(u,e,t,n){r(u).bufferData(e>>>0,t,n>>>0)},__wbg_bufferData_69a44ade0864ba2b:function(u,e,t,n){r(u).bufferData(e>>>0,r(t),n>>>0)},__wbg_bufferData_6c10d3e07ec9a2a9:function(u,e,t,n){r(u).bufferData(e>>>0,t,n>>>0)},__wbg_bufferData_bd2b8bde42f33479:function(u,e,t,n,a){r(u).bufferData(e>>>0,su(t,n),a>>>0)},__wbg_bufferData_d359d1c797b8e8b7:function(u,e,t,n){r(u).bufferData(e>>>0,r(t),n>>>0)},__wbg_bufferSubData_4f6063d50303b61d:function(u,e,t,n){r(u).bufferSubData(e>>>0,t,r(n))},__wbg_bufferSubData_64b69f468a0d3048:function(u,e,t,n){r(u).bufferSubData(e>>>0,t,r(n))},__wbg_buffer_78291c0e094ccf99:function(u){let e=r(u).buffer;return f(e)},__wbg_button_3963e81aec2b2f60:function(u){return r(u).button},__wbg_buttons_4a8c6d3d822b6038:function(u){let e=r(u).buttons;return f(e)},__wbg_byobRequest_f8b1c89429b77545:function(u){let e=r(u).byobRequest;return C(e)?0:f(e)},__wbg_byteLength_336bc7d303511ba0:function(u){return r(u).byteLength},__wbg_byteOffset_2b1d5b10453ce198:function(u){return r(u).byteOffset},__wbg_c_c811405a34442426:function(u){return r(u).c},__wbg_callExternalInterface_48bd6e045cdb5d83:function(){return m(function(u,e,t,n){var a=wa(t,n);c.__wbindgen_free(t,n*4,4);let o=jt(E(u,e),a);return f(o)},arguments)},__wbg_callFSCommand_e64bcf2c24d1a9a8:function(){return m(function(u,e,t,n,a){return r(u).callFSCommand(E(e,t),E(n,a))},arguments)},__wbg_call_1c5886ab9c57d1c7:function(){return m(function(u,e){let t=r(u).call(r(e));return f(t)},arguments)},__wbg_call_35dba3c747ad7521:function(){return m(function(u,e,t){let n=r(u).call(r(e),r(t));return f(n)},arguments)},__wbg_cancelAnimationFrame_58acec8573d45a99:function(){return m(function(u,e){r(u).cancelAnimationFrame(e)},arguments)},__wbg_clearBufferfv_ccbb43fb098f1912:function(u,e,t,n,a){r(u).clearBufferfv(e>>>0,t,U(n,a))},__wbg_clearBufferiv_8b1c68299632478f:function(u,e,t,n,a){r(u).clearBufferiv(e>>>0,t,Du(n,a))},__wbg_clearBufferuiv_cd72147d09d432e8:function(u,e,t,n,a){r(u).clearBufferuiv(e>>>0,t,Hu(n,a))},__wbg_clearColor_c4271a8227ced504:function(u,e,t,n,a){r(u).clearColor(e,t,n,a)},__wbg_clearDepth_887000180cc9eb2e:function(u,e){r(u).clearDepth(e)},__wbg_clearDepth_c4897278afd894a9:function(u,e){r(u).clearDepth(e)},__wbg_clearRect_66721231b69373f5:function(u,e,t,n,a){r(u).clearRect(e,t,n,a)},__wbg_clearRect_81c3c80fbe793b63:function(u,e,t,n,a){r(u).clearRect(e,t,n,a)},__wbg_clearStencil_3d39149452a2f872:function(u,e){r(u).clearStencil(e)},__wbg_clearStencil_96978923f9c6fb1f:function(u,e){r(u).clearStencil(e)},__wbg_clear_20f7614cd20df101:function(u,e){r(u).clear(e>>>0)},__wbg_clear_332f205d7e52df87:function(u,e){r(u).clear(e>>>0)},__wbg_click_cdf5981a6746a4b8:function(u){r(u).click()},__wbg_clientHeight_834c029be3d903a7:function(u){return r(u).clientHeight},__wbg_clientWaitSync_8800b42d1c534e00:function(u,e,t,n){return r(u).clientWaitSync(r(e),t>>>0,n>>>0)},__wbg_clientWidth_ad03e8eb6c2b0c56:function(u){return r(u).clientWidth},__wbg_clip_186ecc3c70af5766:function(u,e,t){r(u).clip(r(e),W0[t])},__wbg_clipboardData_05651f46357b67bc:function(u){let e=r(u).clipboardData;return C(e)?0:f(e)},__wbg_clipboard_4fea7f044e5b8637:function(u){let e=r(u).clipboard;return f(e)},__wbg_closePath_4580feb19a1218cc:function(u){r(u).closePath()},__wbg_closeVirtualKeyboard_c7c9204806fb4158:function(u){r(u).closeVirtualKeyboard()},__wbg_close_0a7ad9b918faec6d:function(){return m(function(u,e){r(u).close(e)},arguments)},__wbg_close_4d8c26ce7459660f:function(){return m(function(u){let e=r(u).close();return f(e)},arguments)},__wbg_close_7292def578949963:function(){return m(function(u,e,t,n){r(u).close(e,E(t,n))},arguments)},__wbg_close_72f69f5f2de2bc73:function(){return m(function(u){r(u).close()},arguments)},__wbg_close_923aebe6bdeee300:function(u){r(u).close()},__wbg_close_97cdb44c3a7878f6:function(){return m(function(u){r(u).close()},arguments)},__wbg_close_b857478a8d4c1a16:function(){return m(function(u){r(u).close()},arguments)},__wbg_code_1bac1fd03147d97e:function(u,e){let t=r(e).code,n=j(t,c.__wbindgen_malloc,c.__wbindgen_realloc),a=k;D().setInt32(u+4,a,!0),D().setInt32(u+0,n,!0)},__wbg_code_e2719108dd8e1fec:function(u){return r(u).code},__wbg_colorMask_5646450fe1f1b723:function(u,e,t,n,a){r(u).colorMask(e!==0,t!==0,n!==0,a!==0)},__wbg_colorMask_8fca508f44773327:function(u,e,t,n,a){r(u).colorMask(e!==0,t!==0,n!==0,a!==0)},__wbg_compileShader_4ede19e4fc1bebce:function(u,e){r(u).compileShader(r(e))},__wbg_compileShader_ac457ada9042f08e:function(u,e){r(u).compileShader(r(e))},__wbg_compressedTexSubImage2D_0968a85385b7c463:function(u,e,t,n,a,o,i,s,l,d){r(u).compressedTexSubImage2D(e>>>0,t,n,a,o,i,s>>>0,l,d)},__wbg_compressedTexSubImage2D_45987d7f0210d36f:function(u,e,t,n,a,o,i,s,l){r(u).compressedTexSubImage2D(e>>>0,t,n,a,o,i,s>>>0,r(l))},__wbg_compressedTexSubImage2D_a39446fce0a68ad9:function(u,e,t,n,a,o,i,s,l){r(u).compressedTexSubImage2D(e>>>0,t,n,a,o,i,s>>>0,r(l))},__wbg_compressedTexSubImage3D_3da84908295b8ec3:function(u,e,t,n,a,o,i,s,l,d,p,x){r(u).compressedTexSubImage3D(e>>>0,t,n,a,o,i,s,l,d>>>0,p,x)},__wbg_compressedTexSubImage3D_c0bc017057e3942a:function(u,e,t,n,a,o,i,s,l,d,p){r(u).compressedTexSubImage3D(e>>>0,t,n,a,o,i,s,l,d>>>0,r(p))},__wbg_configure_3edaaed280bc6de8:function(){return m(function(u,e){r(u).configure(r(e))},arguments)},__wbg_configure_f99faab92b5e744d:function(){return m(function(u,e){r(u).configure(r(e))},arguments)},__wbg_confirm_f1128d5b70df2707:function(){return m(function(u,e,t){return r(u).confirm(E(e,t))},arguments)},__wbg_connect_d2a36cf1f5a1ec54:function(){return m(function(u,e){let t=r(u).connect(r(e));return f(t)},arguments)},__wbg_contains_3ba0161eb6906b95:function(u,e){return r(u).contains(r(e))},__wbg_copyBufferSubData_e5dc2aab90456f99:function(u,e,t,n,a,o){r(u).copyBufferSubData(e>>>0,t>>>0,n,a,o)},__wbg_copyBufferToBuffer_7b074d535b0f5d07:function(){return m(function(u,e,t,n,a,o){r(u).copyBufferToBuffer(r(e),t,r(n),a,o)},arguments)},__wbg_copyBufferToBuffer_e590dbbb1f6af2a1:function(){return m(function(u,e,t,n,a){r(u).copyBufferToBuffer(r(e),t,r(n),a)},arguments)},__wbg_copyBufferToTexture_8b78004f9c083aa9:function(){return m(function(u,e,t,n){r(u).copyBufferToTexture(r(e),r(t),r(n))},arguments)},__wbg_copyTexSubImage2D_188da734d1c8aa07:function(u,e,t,n,a,o,i,s,l){r(u).copyTexSubImage2D(e>>>0,t,n,a,o,i,s,l)},__wbg_copyTexSubImage2D_84d99fa40fabace0:function(u,e,t,n,a,o,i,s,l){r(u).copyTexSubImage2D(e>>>0,t,n,a,o,i,s,l)},__wbg_copyTexSubImage3D_89064e67340a38b3:function(u,e,t,n,a,o,i,s,l,d){r(u).copyTexSubImage3D(e>>>0,t,n,a,o,i,s,l,d)},__wbg_copyTextureToBuffer_2875a5413ff69267:function(){return m(function(u,e,t,n){r(u).copyTextureToBuffer(r(e),r(t),r(n))},arguments)},__wbg_copyTextureToTexture_fdb16e2209c16e73:function(){return m(function(u,e,t,n){r(u).copyTextureToTexture(r(e),r(t),r(n))},arguments)},__wbg_copyToAudioBufferInterleaved_97e228a854464a2e:function(u,e,t){At(r(u),U(e,t))},__wbg_copyTo_394d7e9635015a1f:function(u,e,t){let n=r(u).copyTo(su(e,t));return f(n)},__wbg_createBindGroupLayout_45e16e6a488ebf6b:function(){return m(function(u,e){let t=r(u).createBindGroupLayout(r(e));return f(t)},arguments)},__wbg_createBindGroup_ec4dc4d9e46e1104:function(u,e){let t=r(u).createBindGroup(r(e));return f(t)},__wbg_createBufferSource_3679674c3bfc1e4e:function(){return m(function(u){let e=r(u).createBufferSource();return f(e)},arguments)},__wbg_createBuffer_44b37c222efbd326:function(u){let e=r(u).createBuffer();return C(e)?0:f(e)},__wbg_createBuffer_9b192707f1e81570:function(){return m(function(u,e,t,n){let a=r(u).createBuffer(e>>>0,t>>>0,n);return f(a)},arguments)},__wbg_createBuffer_9f4e696755111e6a:function(){return m(function(u,e){let t=r(u).createBuffer(r(e));return f(t)},arguments)},__wbg_createBuffer_af6c411fe2b091f8:function(u){let e=r(u).createBuffer();return C(e)?0:f(e)},__wbg_createCommandEncoder_a5136f45baaba888:function(u,e){let t=r(u).createCommandEncoder(r(e));return f(t)},__wbg_createElementNS_f18ede2d74f15ea1:function(){return m(function(u,e,t,n,a){let o=r(u).createElementNS(e===0?void 0:E(e,t),E(n,a));return f(o)},arguments)},__wbg_createElement_7f42344eee7bb810:function(){return m(function(u,e,t){let n=r(u).createElement(E(e,t));return f(n)},arguments)},__wbg_createFramebuffer_4dc2fb6bd93463a5:function(u){let e=r(u).createFramebuffer();return C(e)?0:f(e)},__wbg_createFramebuffer_e6d8917bf9291c65:function(u){let e=r(u).createFramebuffer();return C(e)?0:f(e)},__wbg_createLinearGradient_d16f7c26c44e0b0a:function(u,e,t,n,a){let o=r(u).createLinearGradient(e,t,n,a);return f(o)},__wbg_createObjectURL_da379bd6bf9a91c6:function(){return m(function(u,e){let t=URL.createObjectURL(r(e)),n=j(t,c.__wbindgen_malloc,c.__wbindgen_realloc),a=k;D().setInt32(u+4,a,!0),D().setInt32(u+0,n,!0)},arguments)},__wbg_createPattern_f95263b497f37f3c:function(){return m(function(u,e,t,n){let a=r(u).createPattern(r(e),E(t,n));return C(a)?0:f(a)},arguments)},__wbg_createPipelineLayout_a955ff1e35a63634:function(u,e){let t=r(u).createPipelineLayout(r(e));return f(t)},__wbg_createProgram_2ebbd17565e0ede7:function(u){let e=r(u).createProgram();return C(e)?0:f(e)},__wbg_createProgram_81b37242eadef893:function(u){let e=r(u).createProgram();return C(e)?0:f(e)},__wbg_createQuerySet_fc2971127161e550:function(){return m(function(u,e){let t=r(u).createQuerySet(r(e));return f(t)},arguments)},__wbg_createQuery_5ef5edffbd3a678d:function(u){let e=r(u).createQuery();return C(e)?0:f(e)},__wbg_createRadialGradient_c816f53e6e0afb32:function(){return m(function(u,e,t,n,a,o,i){let s=r(u).createRadialGradient(e,t,n,a,o,i);return f(s)},arguments)},__wbg_createRenderPipeline_5147343dc33b1e18:function(){return m(function(u,e){let t=r(u).createRenderPipeline(r(e));return f(t)},arguments)},__wbg_createRenderbuffer_be624f81e06a0cfd:function(u){let e=r(u).createRenderbuffer();return C(e)?0:f(e)},__wbg_createRenderbuffer_cd2638d5dda9c277:function(u){let e=r(u).createRenderbuffer();return C(e)?0:f(e)},__wbg_createSampler_2fe8901be471a83a:function(u,e){let t=r(u).createSampler(r(e));return f(t)},__wbg_createSampler_f1aedbf47c21745a:function(u){let e=r(u).createSampler();return C(e)?0:f(e)},__wbg_createShaderModule_f540847678b68e08:function(u,e){let t=r(u).createShaderModule(r(e));return f(t)},__wbg_createShader_9a8e5f335caac850:function(u,e){let t=r(u).createShader(e>>>0);return C(t)?0:f(t)},__wbg_createShader_f8638cf4c19a1d2d:function(u,e){let t=r(u).createShader(e>>>0);return C(t)?0:f(t)},__wbg_createTexture_42c791197006c64a:function(u){let e=r(u).createTexture();return C(e)?0:f(e)},__wbg_createTexture_5e05f1b82904ab79:function(){return m(function(u,e){let t=r(u).createTexture(r(e));return f(t)},arguments)},__wbg_createTexture_c74740f68b5c2a93:function(u){let e=r(u).createTexture();return C(e)?0:f(e)},__wbg_createVertexArrayOES_f7e8c94194c4e075:function(u){let e=r(u).createVertexArrayOES();return C(e)?0:f(e)},__wbg_createVertexArray_abd18ded26b75653:function(u){let e=r(u).createVertexArray();return C(e)?0:f(e)},__wbg_createView_e5524224d95f3815:function(){return m(function(u,e){let t=r(u).createView(r(e));return f(t)},arguments)},__wbg_ctrlKey_8f6cb44d63052c81:function(u){return r(u).ctrlKey},__wbg_cullFace_053fc24c214cae86:function(u,e){r(u).cullFace(e>>>0)},__wbg_cullFace_94e1cd382e8b654f:function(u,e){r(u).cullFace(e>>>0)},__wbg_currentTarget_81d519ad9e5a92ec:function(u){let e=r(u).currentTarget;return C(e)?0:f(e)},__wbg_currentTime_5594ee0e8ef1889a:function(u){return r(u).currentTime},__wbg_d_fda8f6ed85d1e057:function(u){return r(u).d},__wbg_data_51774c2dcd0a0e9f:function(u,e){let t=r(e).data,n=I0(t,c.__wbindgen_malloc),a=k;D().setInt32(u+4,a,!0),D().setInt32(u+0,n,!0)},__wbg_data_57d8ce4eb5f0a433:function(u){let e=r(u).data;return f(e)},__wbg_decodeQueueSize_cc0c71f3c63c501b:function(u){return r(u).decodeQueueSize},__wbg_decode_cba6160770a46397:function(){return m(function(u,e){r(u).decode(r(e))},arguments)},__wbg_deleteBuffer_42bd497a20b76d88:function(u,e){r(u).deleteBuffer(r(e))},__wbg_deleteBuffer_50f20219abee4d05:function(u,e){r(u).deleteBuffer(r(e))},__wbg_deleteFramebuffer_073235a01c2a0a28:function(u,e){r(u).deleteFramebuffer(r(e))},__wbg_deleteFramebuffer_07fcc16563d17920:function(u,e){r(u).deleteFramebuffer(r(e))},__wbg_deleteProgram_0191056307686073:function(u,e){r(u).deleteProgram(r(e))},__wbg_deleteProgram_ee7f1925cb856dc2:function(u,e){r(u).deleteProgram(r(e))},__wbg_deleteQuery_4624acbf9cbfc6e2:function(u,e){r(u).deleteQuery(r(e))},__wbg_deleteRenderbuffer_570117534d9608a1:function(u,e){r(u).deleteRenderbuffer(r(e))},__wbg_deleteRenderbuffer_ba4a805dfac20358:function(u,e){r(u).deleteRenderbuffer(r(e))},__wbg_deleteSampler_527e8d31f81669d9:function(u,e){r(u).deleteSampler(r(e))},__wbg_deleteShader_2558228a4ef7373e:function(u,e){r(u).deleteShader(r(e))},__wbg_deleteShader_413961eb94f5c67c:function(u,e){r(u).deleteShader(r(e))},__wbg_deleteSync_11f80510355180d6:function(u,e){r(u).deleteSync(r(e))},__wbg_deleteTexture_0ccd278d6db819ff:function(u,e){r(u).deleteTexture(r(e))},__wbg_deleteTexture_aadf9716c394d7be:function(u,e){r(u).deleteTexture(r(e))},__wbg_deleteVertexArrayOES_e43a9a425587d52b:function(u,e){r(u).deleteVertexArrayOES(r(e))},__wbg_deleteVertexArray_106030034355d246:function(u,e){r(u).deleteVertexArray(r(e))},__wbg_delete_daeb0136382e63b0:function(){return m(function(u,e,t){delete r(u)[E(e,t)]},arguments)},__wbg_deltaMode_1eedd4132dd540ba:function(u){return r(u).deltaMode},__wbg_deltaY_13780a1f1e6d6f8c:function(u){return r(u).deltaY},__wbg_depthFunc_6c6f948417f5bde4:function(u,e){r(u).depthFunc(e>>>0)},__wbg_depthFunc_bb3152f635a60ff2:function(u,e){r(u).depthFunc(e>>>0)},__wbg_depthMask_4e0075e07739355b:function(u,e){r(u).depthMask(e!==0)},__wbg_depthMask_bdc57b9e64c6b4d8:function(u,e){r(u).depthMask(e!==0)},__wbg_depthRange_0acaf3031a92d51d:function(u,e,t){r(u).depthRange(e,t)},__wbg_depthRange_e2d0a59942d33efd:function(u,e,t){r(u).depthRange(e,t)},__wbg_description_a6d69e2e949ce306:function(u,e){let t=r(e).description,n=j(t,c.__wbindgen_malloc,c.__wbindgen_realloc),a=k;D().setInt32(u+4,a,!0),D().setInt32(u+0,n,!0)},__wbg_destination_f6ba56e7f07829d0:function(u){let e=r(u).destination;return f(e)},__wbg_destroy_6e289142e39fe18b:function(u){r(u).destroy()},__wbg_devicePixelRatio_e60a2d12bfd01f78:function(u){return r(u).devicePixelRatio},__wbg_disableVertexAttribArray_98752beca840c3da:function(u,e){r(u).disableVertexAttribArray(e>>>0)},__wbg_disableVertexAttribArray_aee51b7f1a8ef4cc:function(u,e){r(u).disableVertexAttribArray(e>>>0)},__wbg_disable_2ad210ba5315372a:function(u,e){r(u).disable(e>>>0)},__wbg_disable_bb1df5a6c75eaecd:function(u,e){r(u).disable(e>>>0)},__wbg_dispatchEvent_d63878ba8477faa4:function(){return m(function(u,e){return r(u).dispatchEvent(r(e))},arguments)},__wbg_displayClipboardModal_e62fcecc743adf9e:function(u,e){r(u).displayClipboardModal(e!==0)},__wbg_displayMessage_8d4aabfee74dc059:function(u,e,t){r(u).displayMessage(E(e,t))},__wbg_displayRestoredFromBfcacheMessage_acac218ac8794776:function(u){r(u).displayRestoredFromBfcacheMessage()},__wbg_displayRootMovieDownloadFailedMessage_8e5e1142a571a59a:function(u,e,t,n){let a,o;try{a=t,o=n,r(u).displayRootMovieDownloadFailedMessage(e!==0,E(t,n))}finally{c.__wbindgen_free(a,o,1)}},__wbg_displayUnsupportedVideo_b53c4cc11005c3bd:function(u,e,t){r(u).displayUnsupportedVideo(E(e,t))},__wbg_document_ac38448dbfd31a57:function(u){let e=r(u).document;return C(e)?0:f(e)},__wbg_done_669171204c3dcae2:function(u){return r(u).done},__wbg_drawArraysInstancedANGLE_cb3b87925641d5b9:function(u,e,t,n,a){r(u).drawArraysInstancedANGLE(e>>>0,t,n,a)},__wbg_drawArraysInstanced_45317b22bbf7ffe8:function(u,e,t,n,a){r(u).drawArraysInstanced(e>>>0,t,n,a)},__wbg_drawArrays_02c354e377984441:function(u,e,t,n){r(u).drawArrays(e>>>0,t,n)},__wbg_drawArrays_b2004a40c212065c:function(u,e,t,n){r(u).drawArrays(e>>>0,t,n)},__wbg_drawBuffersWEBGL_0b4935290cba977e:function(u,e){r(u).drawBuffersWEBGL(r(e))},__wbg_drawBuffers_f07f796e50bb0077:function(u,e){r(u).drawBuffers(r(e))},__wbg_drawElementsInstancedANGLE_8179cb41f5862831:function(u,e,t,n,a,o){r(u).drawElementsInstancedANGLE(e>>>0,t,n>>>0,a,o)},__wbg_drawElementsInstanced_07717eeb890435e9:function(u,e,t,n,a,o){r(u).drawElementsInstanced(e>>>0,t,n>>>0,a,o)},__wbg_drawElements_39fd9be525b4845b:function(u,e,t,n,a){r(u).drawElements(e>>>0,t,n>>>0,a)},__wbg_drawImage_87a05b54f458ec06:function(){return m(function(u,e,t,n,a,o,i,s,l,d){r(u).drawImage(r(e),t,n,a,o,i,s,l,d)},arguments)},__wbg_drawIndexed_8bcec1419f35c7a6:function(u,e,t,n,a,o){r(u).drawIndexed(e>>>0,t>>>0,n>>>0,a,o>>>0)},__wbg_draw_977efcdcd4b12838:function(u,e,t,n,a){r(u).draw(e>>>0,t>>>0,n>>>0,a>>>0)},__wbg_drawingBufferHeight_9574a81ca1940829:function(u){return r(u).drawingBufferHeight},__wbg_drawingBufferWidth_95a3d167a67d18dc:function(u){return r(u).drawingBufferWidth},__wbg_e_59a2a263244aebfc:function(u){return r(u).e},__wbg_enableVertexAttribArray_90f1a9f570379c36:function(u,e){r(u).enableVertexAttribArray(e>>>0)},__wbg_enableVertexAttribArray_b072ffcbe4f26e2b:function(u,e){r(u).enableVertexAttribArray(e>>>0)},__wbg_enable_17346ff3b2257cae:function(u,e){r(u).enable(e>>>0)},__wbg_enable_db1e433ea267f29b:function(u,e){r(u).enable(e>>>0)},__wbg_endQuery_0434371d408e59b7:function(u,e){r(u).endQuery(e>>>0)},__wbg_end_3bbedaa037606029:function(u){r(u).end()},__wbg_enqueue_7d68a21eda78e72f:function(){return m(function(u,e){r(u).enqueue(r(e))},arguments)},__wbg_entries_7774d489e1da5f4f:function(u){let e=Object.entries(r(u));return f(e)},__wbg_error_757e9472f8410341:function(u,e){let t,n;try{t=u,n=e,console.error(E(u,e))}finally{c.__wbindgen_free(t,n,1)}},__wbg_error_b1b10620f3d0a4b8:function(u){let e=r(u).error;return f(e)},__wbg_execCommand_cd03aa5ebc21f204:function(){return m(function(u,e,t){return r(u).execCommand(E(e,t))},arguments)},__wbg_f_ea46ea3f61f48c32:function(u){return r(u).f},__wbg_features_05f2c29f778eefeb:function(u){let e=r(u).features;return f(e)},__wbg_features_c00dd668abf7e418:function(u){let e=r(u).features;return f(e)},__wbg_fenceSync_57ab30f550e5a5a2:function(u,e,t){let n=r(u).fenceSync(e>>>0,t>>>0);return C(n)?0:f(n)},__wbg_fetch_729fad2e5272298f:function(u,e){let t=r(u).fetch(r(e));return f(t)},__wbg_files_56a897754f75826b:function(u){let e=r(u).files;return C(e)?0:f(e)},__wbg_fillRect_3077c0e38eb34cd1:function(u,e,t,n,a){r(u).fillRect(e,t,n,a)},__wbg_fillText_1b1e3dfee622d89d:function(){return m(function(u,e,t,n,a){r(u).fillText(E(e,t),n,a)},arguments)},__wbg_fill_99bc71dde47c30ec:function(u,e,t){r(u).fill(r(e),W0[t])},__wbg_finish_49529a046631ad9a:function(u){let e=r(u).finish();return f(e)},__wbg_finish_678df663961386ff:function(u,e){let t=r(u).finish(r(e));return f(t)},__wbg_finish_81c066eb195fc8a9:function(u){r(u).finish()},__wbg_finish_94865fee5c90da6b:function(u){r(u).finish()},__wbg_flush_2a8fa6766a4f3ada:function(u){r(u).flush()},__wbg_flush_918ffb9cfebcbaab:function(u){r(u).flush()},__wbg_focus_77d7483c7b2b9f30:function(){return m(function(u){r(u).focus()},arguments)},__wbg_focus_c7d4fe3aba923a18:function(){return m(function(u,e){r(u).focus(r(e))},arguments)},__wbg_fontBoundingBoxAscent_c77b10412fdb331d:function(u){return r(u).fontBoundingBoxAscent},__wbg_fontBoundingBoxDescent_63ee2689f66ed207:function(u){return r(u).fontBoundingBoxDescent},__wbg_format_41beb9ccd4250e97:function(u){let e=r(u).format;return C(e)?24:(qn.indexOf(e)+1||24)-1},__wbg_framebufferRenderbuffer_5736a8553be94035:function(u,e,t,n,a){r(u).framebufferRenderbuffer(e>>>0,t>>>0,n>>>0,r(a))},__wbg_framebufferRenderbuffer_e0c873b9f296443d:function(u,e,t,n,a){r(u).framebufferRenderbuffer(e>>>0,t>>>0,n>>>0,r(a))},__wbg_framebufferTexture2D_8584b49a205ffe5b:function(u,e,t,n,a,o){r(u).framebufferTexture2D(e>>>0,t>>>0,n>>>0,r(a),o)},__wbg_framebufferTexture2D_9abab99d6209666a:function(u,e,t,n,a,o){r(u).framebufferTexture2D(e>>>0,t>>>0,n>>>0,r(a),o)},__wbg_framebufferTextureLayer_e236352620170c5a:function(u,e,t,n,a,o){r(u).framebufferTextureLayer(e>>>0,t>>>0,r(n),a,o)},__wbg_framebufferTextureMultiviewOVR_9b89dd83134856d3:function(u,e,t,n,a,o,i){r(u).framebufferTextureMultiviewOVR(e>>>0,t>>>0,r(n),a,o,i)},__wbg_fromEntries_464704b0ede47aaf:function(){return m(function(u){let e=Object.fromEntries(r(u));return f(e)},arguments)},__wbg_frontFace_188579d7bba462b1:function(u,e){r(u).frontFace(e>>>0)},__wbg_frontFace_19294c82ae89fa71:function(u,e){r(u).frontFace(e>>>0)},__wbg_getAttribLocation_bddb3abf7c5c5fc0:function(u,e,t,n){return r(u).getAttribLocation(r(e),E(t,n))},__wbg_getBufferSubData_d1d7ad69c40ea085:function(u,e,t,n){r(u).getBufferSubData(e>>>0,t,r(n))},__wbg_getContext_123ddade3a0fb2f5:function(){return m(function(u,e,t,n){let a=r(u).getContext(E(e,t),r(n));return C(a)?0:f(a)},arguments)},__wbg_getContext_53c8c42beb820370:function(){return m(function(u,e,t,n){let a=r(u).getContext(E(e,t),r(n));return C(a)?0:f(a)},arguments)},__wbg_getContext_71c33f14b63da593:function(){return m(function(u,e,t){let n=r(u).getContext(E(e,t));return C(n)?0:f(n)},arguments)},__wbg_getContext_c5236e0057b35024:function(){return m(function(u,e,t){let n=r(u).getContext(E(e,t));return C(n)?0:f(n)},arguments)},__wbg_getCurrentTexture_de7133bb1a828045:function(){return m(function(u){let e=r(u).getCurrentTexture();return f(e)},arguments)},__wbg_getData_7b73a3e658ca866b:function(){return m(function(u,e,t,n){let a=r(e).getData(E(t,n)),o=j(a,c.__wbindgen_malloc,c.__wbindgen_realloc),i=k;D().setInt32(u+4,i,!0),D().setInt32(u+0,o,!0)},arguments)},__wbg_getError_417e3c195ccd57de:function(u){return r(u).getError()},__wbg_getExtension_69f46e4b97514707:function(){return m(function(u,e,t){let n=r(u).getExtension(E(e,t));return C(n)?0:f(n)},arguments)},__wbg_getExtension_8e8c3be603d4f5ce:function(){return m(function(u,e,t){let n=r(u).getExtension(E(e,t));return C(n)?0:f(n)},arguments)},__wbg_getGamepads_2493dee1cac4f38b:function(){return m(function(u){let e=r(u).getGamepads();return f(e)},arguments)},__wbg_getImageData_251c6e7a33a280e5:function(){return m(function(u,e,t,n,a){let o=r(u).getImageData(e,t,n,a);return f(o)},arguments)},__wbg_getIndexedParameter_fa6cca29d50de787:function(){return m(function(u,e,t){let n=r(u).getIndexedParameter(e>>>0,t>>>0);return f(n)},arguments)},__wbg_getMappedRange_cd3dc2fcd533d3b9:function(){return m(function(u,e,t){let n=r(u).getMappedRange(e,t);return f(n)},arguments)},__wbg_getObjectId_8a1c4ab6004d4954:function(u,e){let t=r(e).getObjectId();var n=C(t)?0:j(t,c.__wbindgen_malloc,c.__wbindgen_realloc),a=k;D().setInt32(u+4,a,!0),D().setInt32(u+0,n,!0)},__wbg_getParameter_19325d4aa1b66856:function(){return m(function(u,e){let t=r(u).getParameter(e>>>0);return f(t)},arguments)},__wbg_getParameter_7ddbe9f9606f6a80:function(){return m(function(u,e){let t=r(u).getParameter(e>>>0);return f(t)},arguments)},__wbg_getPreferredCanvasFormat_f775f4ebe1768892:function(u){let e=r(u).getPreferredCanvasFormat();return(hu.indexOf(e)+1||102)-1},__wbg_getProgramInfoLog_50a07d12dddd0da6:function(u,e,t){let n=r(e).getProgramInfoLog(r(t));var a=C(n)?0:j(n,c.__wbindgen_malloc,c.__wbindgen_realloc),o=k;D().setInt32(u+4,o,!0),D().setInt32(u+0,a,!0)},__wbg_getProgramInfoLog_72665662cf78b5a2:function(u,e,t){let n=r(e).getProgramInfoLog(r(t));var a=C(n)?0:j(n,c.__wbindgen_malloc,c.__wbindgen_realloc),o=k;D().setInt32(u+4,o,!0),D().setInt32(u+0,a,!0)},__wbg_getProgramParameter_1f5cceb73030e823:function(u,e,t){let n=r(u).getProgramParameter(r(e),t>>>0);return f(n)},__wbg_getProgramParameter_41e1ea6f52a71ba5:function(u,e,t){let n=r(u).getProgramParameter(r(e),t>>>0);return f(n)},__wbg_getQueryParameter_fa2ce36cfdedc862:function(u,e,t){let n=r(u).getQueryParameter(r(e),t>>>0);return f(n)},__wbg_getRandomValues_436a51d0629d84e1:function(){return m(function(u,e){globalThis.crypto.getRandomValues(su(u,e))},arguments)},__wbg_getReader_398eec253ccf8f53:function(){return m(function(u){let e=r(u).getReader();return f(e)},arguments)},__wbg_getRootNode_f79810b049364fd5:function(u){let e=r(u).getRootNode();return f(e)},__wbg_getShaderInfoLog_337a0567e83283d1:function(u,e,t){let n=r(e).getShaderInfoLog(r(t));var a=C(n)?0:j(n,c.__wbindgen_malloc,c.__wbindgen_realloc),o=k;D().setInt32(u+4,o,!0),D().setInt32(u+0,a,!0)},__wbg_getShaderInfoLog_663a9b136ab42b32:function(u,e,t){let n=r(e).getShaderInfoLog(r(t));var a=C(n)?0:j(n,c.__wbindgen_malloc,c.__wbindgen_realloc),o=k;D().setInt32(u+4,o,!0),D().setInt32(u+0,a,!0)},__wbg_getShaderParameter_95d4ad40668ee798:function(u,e,t){let n=r(u).getShaderParameter(r(e),t>>>0);return f(n)},__wbg_getShaderParameter_9e9aa18598294f3b:function(u,e,t){let n=r(u).getShaderParameter(r(e),t>>>0);return f(n)},__wbg_getSupportedExtensions_63e3eaba880055c5:function(u){let e=r(u).getSupportedExtensions();return C(e)?0:f(e)},__wbg_getSupportedProfiles_7cd826b4eff5e8fc:function(u){let e=r(u).getSupportedProfiles();return C(e)?0:f(e)},__wbg_getSyncParameter_3eb3ecefa061c5ee:function(u,e,t){let n=r(u).getSyncParameter(r(e),t>>>0);return f(n)},__wbg_getTime_63fb0332e6c4ec17:function(u){return r(u).getTime()},__wbg_getTimezoneOffset_4baa793e0d3962a8:function(u){return r(u).getTimezoneOffset()},__wbg_getUniformBlockIndex_78264d4d94f8252d:function(u,e,t,n){return r(u).getUniformBlockIndex(r(e),E(t,n))},__wbg_getUniformLocation_11fd99fee70965dc:function(u,e,t,n){let a=r(u).getUniformLocation(r(e),E(t,n));return C(a)?0:f(a)},__wbg_getUniformLocation_c493d2f5f1a6213d:function(u,e,t,n){let a=r(u).getUniformLocation(r(e),E(t,n));return C(a)?0:f(a)},__wbg_get_36debceb6d43d7a1:function(u,e){let t=r(u)[e>>>0];return C(t)?0:f(t)},__wbg_get_7473564f5d9fdd2a:function(){return m(function(u,e,t,n){let a=r(e).get(E(t,n));var o=C(a)?0:j(a,c.__wbindgen_malloc,c.__wbindgen_realloc),i=k;D().setInt32(u+4,i,!0),D().setInt32(u+0,o,!0)},arguments)},__wbg_get_836a517ee3483cda:function(u,e){let t=r(u)[e>>>0];return C(t)?0:f(t)},__wbg_get_971a0c45d172643f:function(){return m(function(u,e){let t=Reflect.get(r(u),r(e));return f(t)},arguments)},__wbg_get_c0c8f8d7da0c03dd:function(u,e){let t=r(u)[e>>>0];return f(t)},__wbg_get_done_ce5b5691b59c07f2:function(u){let e=r(u).done;return C(e)?16777215:e?1:0},__wbg_get_ed35166764b1a44e:function(){return m(function(u,e,t,n){let a=r(e)[E(t,n)];var o=C(a)?0:j(a,c.__wbindgen_malloc,c.__wbindgen_realloc),i=k;D().setInt32(u+4,i,!0),D().setInt32(u+0,o,!0)},arguments)},__wbg_get_unchecked_e20b893aeafc3fca:function(u,e){let t=r(u)[e>>>0];return f(t)},__wbg_get_value_58309ba057b715e1:function(u){let e=r(u).value;return f(e)},__wbg_gpu_c7d57fb68edbac19:function(u){let e=r(u).gpu;return f(e)},__wbg_has_47b8eb16db92789a:function(u,e,t){return r(u).has(E(e,t))},__wbg_has_b3a6e6d0d28295fa:function(){return m(function(u,e){return Reflect.has(r(u),r(e))},arguments)},__wbg_headers_6dedf39f001ae99d:function(u){let e=r(u).headers;return f(e)},__wbg_headers_92567b07014384b9:function(u){let e=r(u).headers;return f(e)},__wbg_height_b0594a7850e20673:function(u){return r(u).height},__wbg_height_c25c887c11a170f2:function(u){return r(u).height},__wbg_height_e56f6fb197710e09:function(u){return r(u).height},__wbg_height_e6a5d9a72f05fc93:function(u){return r(u).height},__wbg_host_f512e97ce1222138:function(u){let e=r(u).host;return f(e)},__wbg_href_ab966bccc773240e:function(){return m(function(u,e){let t=r(e).href,n=j(t,c.__wbindgen_malloc,c.__wbindgen_realloc),a=k;D().setInt32(u+4,a,!0),D().setInt32(u+0,n,!0)},arguments)},__wbg_includes_a4b83ade703cb80b:function(u,e,t){return r(u).includes(r(e),t)},__wbg_info_3c45b8cfbbacab3b:function(u){let e=r(u).info;return f(e)},__wbg_instanceof_ArrayBuffer_993d02d2d254cad1:function(u){let e;try{e=r(u)instanceof ArrayBuffer}catch{e=!1}return e},__wbg_instanceof_CanvasRenderingContext2d_d23139c3ef7651a3:function(u){let e;try{e=r(u)instanceof CanvasRenderingContext2D}catch{e=!1}return e},__wbg_instanceof_Error_61d8a02a0f3383a1:function(u){let e;try{e=r(u)instanceof Error}catch{e=!1}return e},__wbg_instanceof_GamepadButton_9c609e47a6145e8f:function(u){let e;try{e=r(u)instanceof GamepadButton}catch{e=!1}return e},__wbg_instanceof_Gamepad_31b15eaf4b6abc5a:function(u){let e;try{e=r(u)instanceof Gamepad}catch{e=!1}return e},__wbg_instanceof_HtmlAnchorElement_d90f42ba7073afb6:function(u){let e;try{e=r(u)instanceof HTMLAnchorElement}catch{e=!1}return e},__wbg_instanceof_HtmlButtonElement_806e934e95055a80:function(u){let e;try{e=r(u)instanceof HTMLButtonElement}catch{e=!1}return e},__wbg_instanceof_HtmlCanvasElement_327e7f7530c72bbd:function(u){let e;try{e=r(u)instanceof HTMLCanvasElement}catch{e=!1}return e},__wbg_instanceof_HtmlDocument_a1109ab62f86ff41:function(u){let e;try{e=r(u)instanceof HTMLDocument}catch{e=!1}return e},__wbg_instanceof_HtmlElement_6b02a3740edba922:function(u){let e;try{e=r(u)instanceof HTMLElement}catch{e=!1}return e},__wbg_instanceof_HtmlFormElement_ab33e8c914cfe17d:function(u){let e;try{e=r(u)instanceof HTMLFormElement}catch{e=!1}return e},__wbg_instanceof_HtmlInputElement_6077656bcaf1eb33:function(u){let e;try{e=r(u)instanceof HTMLInputElement}catch{e=!1}return e},__wbg_instanceof_HtmlTextAreaElement_6d5fbbcef108f57a:function(u){let e;try{e=r(u)instanceof HTMLTextAreaElement}catch{e=!1}return e},__wbg_instanceof_Node_ad9597995317f467:function(u){let e;try{e=r(u)instanceof Node}catch{e=!1}return e},__wbg_instanceof_OffscreenCanvasRenderingContext2d_bf5c11dbcfe648e6:function(u){let e;try{e=r(u)instanceof OffscreenCanvasRenderingContext2D}catch{e=!1}return e},__wbg_instanceof_Response_8f49efbd4bfd76d6:function(u){let e;try{e=r(u)instanceof Response}catch{e=!1}return e},__wbg_instanceof_ShadowRoot_55844b1b54688323:function(u){let e;try{e=r(u)instanceof ShadowRoot}catch{e=!1}return e},__wbg_instanceof_WebGl2RenderingContext_e27143c72f888655:function(u){let e;try{e=r(u)instanceof WebGL2RenderingContext}catch{e=!1}return e},__wbg_instanceof_WebGlRenderingContext_7a2f73729caa1761:function(u){let e;try{e=r(u)instanceof WebGLRenderingContext}catch{e=!1}return e},__wbg_instanceof_Window_5625ff9937037a38:function(u){let e;try{e=r(u)instanceof Window}catch{e=!1}return e},__wbg_invalidateFramebuffer_9a711eeb3940aba0:function(){return m(function(u,e,t){r(u).invalidateFramebuffer(e>>>0,r(t))},arguments)},__wbg_inverse_979493bf592e8237:function(u){let e=r(u).inverse();return f(e)},__wbg_isActive_030dfade2dac2b18:function(u){return r(u).isActive},__wbg_isArray_6339f732981044bf:function(u){return Array.isArray(r(u))},__wbg_isFallbackAdapter_3acf34ef5402fce5:function(u){return r(u).isFallbackAdapter},__wbg_isVirtualKeyboardFocused_6a8233fa833e0af9:function(u){return r(u).isVirtualKeyboardFocused()},__wbg_is_86be747e88e872fb:function(u,e){return Object.is(r(u),r(e))},__wbg_key_d1b2fd5ee42567c0:function(u,e){let t=r(e).key,n=j(t,c.__wbindgen_malloc,c.__wbindgen_realloc),a=k;D().setInt32(u+4,a,!0),D().setInt32(u+0,n,!0)},__wbg_label_0752a49b0bb6f2c4:function(u,e){let t=r(e).label,n=j(t,c.__wbindgen_malloc,c.__wbindgen_realloc),a=k;D().setInt32(u+4,a,!0),D().setInt32(u+0,n,!0)},__wbg_language_8bf4dda293978baf:function(u,e){let t=r(e).language;var n=C(t)?0:j(t,c.__wbindgen_malloc,c.__wbindgen_realloc),a=k;D().setInt32(u+4,a,!0),D().setInt32(u+0,n,!0)},__wbg_lastModified_a866385c6ec928bb:function(u){return r(u).lastModified},__wbg_length_2dd58ff350b5afcd:function(u){return r(u).length},__wbg_length_36bd29c6848c2144:function(u){return r(u).length},__wbg_length_ecfa2c63d3d0d82c:function(u){return r(u).length},__wbg_length_fe334960471188ea:function(u){return r(u).length},__wbg_limits_a55115608ac6de8d:function(u){let e=r(u).limits;return f(e)},__wbg_limits_f4203404018656d1:function(u){let e=r(u).limits;return f(e)},__wbg_lineTo_55f2d19e97fe770d:function(u,e,t){r(u).lineTo(e,t)},__wbg_linkProgram_124252d16ea0ef40:function(u,e){r(u).linkProgram(r(e))},__wbg_linkProgram_dd3cfc19950a354c:function(u,e){r(u).linkProgram(r(e))},__wbg_localStorage_19bddab1e4cb2413:function(){return m(function(u){let e=r(u).localStorage;return C(e)?0:f(e)},arguments)},__wbg_location_00f2951912aef6cc:function(u){return r(u).location},__wbg_location_5d269cf0aa99107a:function(u){let e=r(u).location;return f(e)},__wbg_log_1f8cbb01c83d06c2:function(u,e,t,n,a,o,i,s){let l,d;try{l=u,d=e,console.log(E(u,e),E(t,n),E(a,o),E(i,s))}finally{c.__wbindgen_free(l,d,1)}},__wbg_log_a54ca6b45e09078a:function(u,e){let t,n;try{t=u,n=e,console.log(E(u,e))}finally{c.__wbindgen_free(t,n,1)}},__wbg_mapAsync_84aeaa5780c9b8c7:function(u,e,t,n){let a=r(u).mapAsync(e>>>0,t,n);return f(a)},__wbg_mark_6b7f03786f5e4d61:function(u,e){performance.mark(E(u,e))},__wbg_matchMedia_0e2963d34f3ddd40:function(){return m(function(u,e,t){let n=r(u).matchMedia(E(e,t));return C(n)?0:f(n)},arguments)},__wbg_matches_72427e51457a4411:function(u){return r(u).matches},__wbg_maxBindGroupsPlusVertexBuffers_d6dffc4ad89f024c:function(u){return r(u).maxBindGroupsPlusVertexBuffers},__wbg_maxBindGroups_e8bcce17037d7413:function(u){return r(u).maxBindGroups},__wbg_maxBindingsPerBindGroup_ef08905e194a1e54:function(u){return r(u).maxBindingsPerBindGroup},__wbg_maxBufferSize_b1db4c8964be17cf:function(u){return r(u).maxBufferSize},__wbg_maxColorAttachmentBytesPerSample_ac08ed619898c87e:function(u){return r(u).maxColorAttachmentBytesPerSample},__wbg_maxColorAttachments_d1f42a41baed04ad:function(u){return r(u).maxColorAttachments},__wbg_maxComputeInvocationsPerWorkgroup_2fee70c64ef20a73:function(u){return r(u).maxComputeInvocationsPerWorkgroup},__wbg_maxComputeWorkgroupSizeX_2c2884390e0f2002:function(u){return r(u).maxComputeWorkgroupSizeX},__wbg_maxComputeWorkgroupSizeY_a6dbdf413372949b:function(u){return r(u).maxComputeWorkgroupSizeY},__wbg_maxComputeWorkgroupSizeZ_40ec8315d6a923ec:function(u){return r(u).maxComputeWorkgroupSizeZ},__wbg_maxComputeWorkgroupStorageSize_d0d1d2e746e81bcf:function(u){return r(u).maxComputeWorkgroupStorageSize},__wbg_maxComputeWorkgroupsPerDimension_61b16abcf0d80b79:function(u){return r(u).maxComputeWorkgroupsPerDimension},__wbg_maxDynamicStorageBuffersPerPipelineLayout_797d17e6e6944fdb:function(u){return r(u).maxDynamicStorageBuffersPerPipelineLayout},__wbg_maxDynamicUniformBuffersPerPipelineLayout_edb82f86942b7949:function(u){return r(u).maxDynamicUniformBuffersPerPipelineLayout},__wbg_maxInterStageShaderVariables_908ab3a923f07870:function(u){return r(u).maxInterStageShaderVariables},__wbg_maxSampledTexturesPerShaderStage_191dbad7e2506090:function(u){return r(u).maxSampledTexturesPerShaderStage},__wbg_maxSamplersPerShaderStage_cf1a5d29de6387c1:function(u){return r(u).maxSamplersPerShaderStage},__wbg_maxStorageBufferBindingSize_6c66dbb2e10b3ebf:function(u){return r(u).maxStorageBufferBindingSize},__wbg_maxStorageBuffersPerShaderStage_e9cde31564b6860e:function(u){return r(u).maxStorageBuffersPerShaderStage},__wbg_maxStorageTexturesPerShaderStage_80c81f127106f576:function(u){return r(u).maxStorageTexturesPerShaderStage},__wbg_maxTextureArrayLayers_2315e52a2a6ad4f6:function(u){return r(u).maxTextureArrayLayers},__wbg_maxTextureDimension1D_8adabbb69e668b5d:function(u){return r(u).maxTextureDimension1D},__wbg_maxTextureDimension2D_9023132dcda08d76:function(u){return r(u).maxTextureDimension2D},__wbg_maxTextureDimension3D_bb2e13eec8c6a78b:function(u){return r(u).maxTextureDimension3D},__wbg_maxUniformBufferBindingSize_825882c54699eb99:function(u){return r(u).maxUniformBufferBindingSize},__wbg_maxUniformBuffersPerShaderStage_5b1f83edc54e5013:function(u){return r(u).maxUniformBuffersPerShaderStage},__wbg_maxVertexAttributes_a026b2a337f0bdd5:function(u){return r(u).maxVertexAttributes},__wbg_maxVertexBufferArrayStride_ba288c75efda40ac:function(u){return r(u).maxVertexBufferArrayStride},__wbg_maxVertexBuffers_b40d07717d2856fd:function(u){return r(u).maxVertexBuffers},__wbg_measureText_138b46c6b2239fe9:function(){return m(function(u,e,t){let n=r(u).measureText(E(e,t));return f(n)},arguments)},__wbg_measure_0e21b33a1c6e3a29:function(){return m(function(u,e,t,n){let a,o,i,s;try{a=u,o=e,i=t,s=n,performance.measure(E(u,e),E(t,n))}finally{c.__wbindgen_free(a,o,1),c.__wbindgen_free(i,s,1)}},arguments)},__wbg_message_88eda073e68b1d26:function(u,e){let t=r(e).message,n=j(t,c.__wbindgen_malloc,c.__wbindgen_realloc),a=k;D().setInt32(u+4,a,!0),D().setInt32(u+0,n,!0)},__wbg_message_c141d5e68716b595:function(u){let e=r(u).message;return f(e)},__wbg_message_ee1169351138f81d:function(u,e){let t=r(e).message,n=j(t,c.__wbindgen_malloc,c.__wbindgen_realloc),a=k;D().setInt32(u+4,a,!0),D().setInt32(u+0,n,!0)},__wbg_metaKey_917f037461143e51:function(u){return r(u).metaKey},__wbg_minStorageBufferOffsetAlignment_2c84ffed8659a936:function(u){return r(u).minStorageBufferOffsetAlignment},__wbg_minUniformBufferOffsetAlignment_35a3aa8f239bba4a:function(u){return r(u).minUniformBufferOffsetAlignment},__wbg_moveTo_b163e74b8926c626:function(u,e,t){r(u).moveTo(e,t)},__wbg_name_41b795553ec88cd8:function(u,e){let t=r(e).name,n=j(t,c.__wbindgen_malloc,c.__wbindgen_realloc),a=k;D().setInt32(u+4,a,!0),D().setInt32(u+0,n,!0)},__wbg_name_7adfb7f7f1539878:function(u){let e=r(u).name;return f(e)},__wbg_navigator_6cfdd5fa246d910f:function(u){let e=r(u).navigator;return f(e)},__wbg_navigator_e5c345298a9609cd:function(u){let e=r(u).navigator;return f(e)},__wbg_new_033da64d293f5a26:function(){return m(function(u){let e=new VideoDecoder(r(u));return f(e)},arguments)},__wbg_new_0_f117d868b403dc07:function(){return f(new Date)},__wbg_new_116be93542d39019:function(){let u=new Array;return f(u)},__wbg_new_1f27644530c822b2:function(){return m(function(){let u=new FileReader;return f(u)},arguments)},__wbg_new_20a7c62e9b30cbf7:function(){return m(function(u,e){let t=new WebSocket(E(u,e));return f(t)},arguments)},__wbg_new_227d7c05414eb861:function(){let u=new Error;return f(u)},__wbg_new_358857d90afd5a2d:function(u,e){let t=new Error(E(u,e));return f(t)},__wbg_new_3ce973d9e04baf94:function(){return m(function(u){let e=new EncodedVideoChunk(r(u));return f(e)},arguments)},__wbg_new_418fb92a013d5930:function(u,e){try{var t={a:u,b:e},n=(o,i)=>{let s=t.a;t.a=0;try{return bn(s,t.b,o,i)}finally{t.a=s}};let a=new Promise(n);return f(a)}finally{t.a=0}},__wbg_new_652118cdee90118f:function(){return m(function(u,e){let t=new OffscreenCanvas(u>>>0,e>>>0);return f(t)},arguments)},__wbg_new_6fa4b00b7fe13e4b:function(){return m(function(){let u=new Path2D;return f(u)},arguments)},__wbg_new_77cc4f4f472aeb81:function(u){let e=new Uint8Array(r(u));return f(e)},__wbg_new_ebe3e0f6837f0879:function(){let u=new Object;return f(u)},__wbg_new_ec007c098ac92ebf:function(){return m(function(){let u=new DOMMatrix;return f(u)},arguments)},__wbg_new_f9d6489212f3b2b3:function(u){let e=new Date(r(u));return f(e)},__wbg_new_from_slice_3eea173078478cfe:function(u,e){let t=new Uint8Array(su(u,e));return f(t)},__wbg_new_typed_ad9b105a7be50737:function(){let u=new Object;return f(u)},__wbg_new_typed_cceaf62d8d95e9f2:function(u,e){try{var t={a:u,b:e},n=(o,i)=>{let s=t.a;t.a=0;try{return bn(s,t.b,o,i)}finally{t.a=s}};let a=new Promise(n);return f(a)}finally{t.a=0}},__wbg_new_with_array64_77901f8040d2e3f6:function(){return m(function(u,e){let t=new DOMMatrix(ga(u,e));return f(t)},arguments)},__wbg_new_with_buffer_source_sequence_and_options_a0124a2dac7638be:function(){return m(function(u,e){let t=new Blob(r(u),r(e));return f(t)},arguments)},__wbg_new_with_byte_offset_and_length_ff6e927f8d72f0c3:function(u,e,t){let n=new Uint8Array(r(u),e>>>0,t>>>0);return f(n)},__wbg_new_with_context_options_06b7c8f962e9da06:function(){return m(function(u){let e=new En(r(u));return f(e)},arguments)},__wbg_new_with_event_init_dict_77122dca3c723f0c:function(){return m(function(u,e,t){let n=new CloseEvent(E(u,e),r(t));return f(n)},arguments)},__wbg_new_with_str_and_init_5a37d576dec75a86:function(){return m(function(u,e,t){let n=new Request(E(u,e),r(t));return f(n)},arguments)},__wbg_new_with_sw_cced22be0cbff0d3:function(){return m(function(u,e){let t=new ImageData(u>>>0,e>>>0);return f(t)},arguments)},__wbg_new_with_u8_array_sequence_6f96909d5e4901f9:function(){return m(function(u){let e=new Blob(r(u));return f(e)},arguments)},__wbg_new_with_u8_array_sequence_and_options_a7cc7b64ed3eb153:function(){return m(function(u,e){let t=new Blob(r(u),r(e));return f(t)},arguments)},__wbg_new_with_u8_clamped_array_2fcfd0f372cd4225:function(){return m(function(u,e,t){let n=new ImageData(ha(u,e),t>>>0);return f(n)},arguments)},__wbg_next_42cf16ee0dafc9e2:function(){return m(function(u){let e=r(u).next();return f(e)},arguments)},__wbg_now_e7c6795a7f81e10f:function(u){return r(u).now()},__wbg_of_0c6464fa8d2aa86d:function(u){let e=Array.of(r(u));return f(e)},__wbg_of_598c0ff0cd48a890:function(u,e){let t=Array.of(r(u),r(e));return f(t)},__wbg_offsetX_878997328bd9eaa4:function(u){return r(u).offsetX},__wbg_offsetY_228d7dd70336f05d:function(u){return r(u).offsetY},__wbg_ok_917dc17857b16c56:function(u){return r(u).ok},__wbg_onCallbackAvailable_35491ca824fa3f01:function(u,e,t){r(u).onCallbackAvailable(E(e,t))},__wbg_onSubmittedWorkDone_f62945abb48d8a84:function(u){let e=r(u).onSubmittedWorkDone();return f(e)},__wbg_openVirtualKeyboard_3b44edbaa4d6ab29:function(u){r(u).openVirtualKeyboard()},__wbg_open_67cee4f3ea60a981:function(){return m(function(u,e,t,n,a){let o=r(u).open(E(e,t),E(n,a));return C(o)?0:f(o)},arguments)},__wbg_ownKeys_49880e0197268893:function(){return m(function(u){let e=Reflect.ownKeys(r(u));return f(e)},arguments)},__wbg_panic_a0ba6c0399a3969b:function(u,e){r(u).panic(r(e))},__wbg_parentElement_ef76606593484767:function(u){let e=r(u).parentElement;return C(e)?0:f(e)},__wbg_performance_3fcf6e32a7e1ed0a:function(u){let e=r(u).performance;return f(e)},__wbg_persisted_03e56c5f9080ac54:function(u){return r(u).persisted},__wbg_pixelStorei_11bdfb5bc6a39d28:function(u,e,t){r(u).pixelStorei(e>>>0,t)},__wbg_pixelStorei_86481a168d6e225e:function(u,e,t){r(u).pixelStorei(e>>>0,t)},__wbg_platform_723fb7833ed963df:function(){return m(function(u,e){let t=r(e).platform,n=j(t,c.__wbindgen_malloc,c.__wbindgen_realloc),a=k;D().setInt32(u+4,a,!0),D().setInt32(u+0,n,!0)},arguments)},__wbg_pointerId_c1e1cd6b32d6d017:function(u){return r(u).pointerId},__wbg_polygonOffset_2b8b141e8cc17c10:function(u,e,t){r(u).polygonOffset(e,t)},__wbg_polygonOffset_94b427c5130ab6c2:function(u,e,t){r(u).polygonOffset(e,t)},__wbg_popDebugGroup_74f79ec430176de8:function(u){r(u).popDebugGroup()},__wbg_popDebugGroup_a3b3221b11bd6377:function(u){r(u).popDebugGroup()},__wbg_pressed_0ef66768049be92d:function(u){return r(u).pressed},__wbg_preventDefault_19878c58b8010668:function(u){r(u).preventDefault()},__wbg_protocol_537788ea57915c6c:function(){return m(function(u,e){let t=r(e).protocol,n=j(t,c.__wbindgen_malloc,c.__wbindgen_realloc),a=k;D().setInt32(u+4,a,!0),D().setInt32(u+0,n,!0)},arguments)},__wbg_prototypesetcall_de8e0d9553586985:function(u,e,t){Uint8Array.prototype.set.call(su(u,e),r(t))},__wbg_pushDebugGroup_8ae6e54f51ceaaaf:function(u,e,t){r(u).pushDebugGroup(E(e,t))},__wbg_pushDebugGroup_ed21e82f6dc6fae2:function(u,e,t){r(u).pushDebugGroup(E(e,t))},__wbg_push_adb0107829f02d75:function(u,e){return r(u).push(r(e))},__wbg_putImageData_78f2f075ef560bf6:function(){return m(function(u,e,t,n){r(u).putImageData(r(e),t,n)},arguments)},__wbg_quadraticCurveTo_f60aa9069b458c65:function(u,e,t,n,a){r(u).quadraticCurveTo(e,t,n,a)},__wbg_queryCounterEXT_b0cddcdfb28830df:function(u,e,t){r(u).queryCounterEXT(r(e),t>>>0)},__wbg_querySelectorAll_9b6a612499ecb916:function(){return m(function(u,e,t){let n=r(u).querySelectorAll(E(e,t));return f(n)},arguments)},__wbg_querySelector_2c472eddb417c6b3:function(){return m(function(u,e,t){let n=r(u).querySelector(E(e,t));return C(n)?0:f(n)},arguments)},__wbg_querySelector_839d6534e69c0f64:function(){return m(function(u,e,t){let n=r(u).querySelector(E(e,t));return C(n)?0:f(n)},arguments)},__wbg_queueMicrotask_ac694eae12e92dfb:function(u){queueMicrotask(r(u))},__wbg_queueMicrotask_be5fe34a8f4cad4d:function(u){let e=r(u).queueMicrotask;return f(e)},__wbg_queue_6e272de986f8f6fc:function(u){let e=r(u).queue;return f(e)},__wbg_readAsArrayBuffer_1e0bf6cd0613d7fd:function(){return m(function(u,e){r(u).readAsArrayBuffer(r(e))},arguments)},__wbg_readBuffer_2de0b72ac08915c8:function(u,e){r(u).readBuffer(e>>>0)},__wbg_readPixels_0033d2834b498dda:function(){return m(function(u,e,t,n,a,o,i,s){r(u).readPixels(e,t,n,a,o>>>0,i>>>0,r(s))},arguments)},__wbg_readPixels_0e3230bf7a891882:function(){return m(function(u,e,t,n,a,o,i,s){r(u).readPixels(e,t,n,a,o>>>0,i>>>0,r(s))},arguments)},__wbg_readPixels_8f8bde9ee420ba35:function(){return m(function(u,e,t,n,a,o,i,s){r(u).readPixels(e,t,n,a,o>>>0,i>>>0,s)},arguments)},__wbg_readText_57255f9c7482c995:function(u){let e=r(u).readText();return f(e)},__wbg_read_ae34ffedeb11f034:function(u){let e=r(u).read();return f(e)},__wbg_readyState_fe79161592fd15ce:function(u){return r(u).readyState},__wbg_reason_1460f6c833ca7671:function(u,e){let t=r(e).reason,n=j(t,c.__wbindgen_malloc,c.__wbindgen_realloc),a=k;D().setInt32(u+4,a,!0),D().setInt32(u+0,n,!0)},__wbg_rect_db1056f1138dff21:function(u,e,t,n,a){r(u).rect(e,t,n,a)},__wbg_redirected_38edd6189354296c:function(u){return r(u).redirected},__wbg_relatedTarget_0707f779c6356847:function(u){let e=r(u).relatedTarget;return C(e)?0:f(e)},__wbg_releaseLock_2fe179a84961b056:function(){return m(function(u){r(u).releaseLock()},arguments)},__wbg_releasePointerCapture_625918adece6fc4b:function(){return m(function(u,e){r(u).releasePointerCapture(e)},arguments)},__wbg_reloadWithCanvasRenderer_b2270fa1a45cda7d:function(u){r(u).reloadWithCanvasRenderer()},__wbg_removeChild_58f3071cb194ee29:function(){return m(function(u,e){let t=r(u).removeChild(r(e));return f(t)},arguments)},__wbg_removeEventListener_aa653c6b402cc27e:function(){return m(function(u,e,t,n){r(u).removeEventListener(E(e,t),r(n))},arguments)},__wbg_removeEventListener_f0778286eef3aecc:function(){return m(function(u,e,t,n,a){r(u).removeEventListener(E(e,t),r(n),a!==0)},arguments)},__wbg_remove_07453fe173d20eee:function(u){r(u).remove()},__wbg_renderbufferStorageMultisample_a9f65ef0cc53fb37:function(u,e,t,n,a,o){r(u).renderbufferStorageMultisample(e>>>0,t,n>>>0,a,o)},__wbg_renderbufferStorage_33c57e600b175bd6:function(u,e,t,n,a){r(u).renderbufferStorage(e>>>0,t>>>0,n,a)},__wbg_renderbufferStorage_3fb6d5a0f3e07d46:function(u,e,t,n,a){r(u).renderbufferStorage(e>>>0,t>>>0,n,a)},__wbg_replace_b9d88072d7c356a3:function(u,e,t,n){let a=r(u).replace(r(e),E(t,n));return f(a)},__wbg_requestAdapter_b725cba92e32c4ce:function(u,e){let t=r(u).requestAdapter(r(e));return f(t)},__wbg_requestAnimationFrame_bcb3ce6247e27dd4:function(){return m(function(u,e){return r(u).requestAnimationFrame(r(e))},arguments)},__wbg_requestDevice_45bc1149c3b98eaf:function(u,e){let t=r(u).requestDevice(r(e));return f(t)},__wbg_resetTransform_98a89c9c0f94fe2b:function(){return m(function(u){r(u).resetTransform()},arguments)},__wbg_resolveQuerySet_3eb16017fd6ef873:function(u,e,t,n,a,o){r(u).resolveQuerySet(r(e),t>>>0,n>>>0,r(a),o>>>0)},__wbg_resolve_020f95d838c6ef25:function(u){let e=Promise.resolve(r(u));return f(e)},__wbg_respond_f88cbcebace42068:function(){return m(function(u,e){r(u).respond(e>>>0)},arguments)},__wbg_restore_43a0248041b088b5:function(u){r(u).restore()},__wbg_result_89c2bfc79be07ad2:function(){return m(function(u){let e=r(u).result;return f(e)},arguments)},__wbg_resume_d3c27715f0790def:function(){return m(function(u){let e=r(u).resume();return f(e)},arguments)},__wbg_revokeObjectURL_709bc205d98c34ba:function(){return m(function(u,e){URL.revokeObjectURL(E(u,e))},arguments)},__wbg_rufflehandle_new:function(u){let e=Ee.__wrap(u);return f(e)},__wbg_sampleRate_7751976089d109e1:function(u){return r(u).sampleRate},__wbg_samplerParameterf_d7f38ba3194c43ba:function(u,e,t,n){r(u).samplerParameterf(r(e),t>>>0,n)},__wbg_samplerParameteri_3d8994d9967c6803:function(u,e,t,n){r(u).samplerParameteri(r(e),t>>>0,n)},__wbg_save_0c65dc2190a45c2a:function(u){r(u).save()},__wbg_scissor_2f02706fbca6e98a:function(u,e,t,n,a){r(u).scissor(e,t,n,a)},__wbg_scissor_cdfb84de20f004b6:function(u,e,t,n,a){r(u).scissor(e,t,n,a)},__wbg_search_e4668fa7ed0474da:function(u,e){return r(u).search(r(e))},__wbg_select_d82465f2823758c6:function(u){r(u).select()},__wbg_send_5f7b516053d59f8d:function(){return m(function(u,e,t){r(u).send(E(e,t))},arguments)},__wbg_send_e76231c2136733db:function(){return m(function(u,e){r(u).send(r(e))},arguments)},__wbg_setAttributeNS_7c12a81b4d738959:function(){return m(function(u,e,t,n,a,o,i){r(u).setAttributeNS(e===0?void 0:E(e,t),E(n,a),E(o,i))},arguments)},__wbg_setAttribute_507f8367905a9c03:function(){return m(function(u,e,t,n,a){r(u).setAttribute(E(e,t),E(n,a))},arguments)},__wbg_setBindGroup_c3a39fd8d0149600:function(u,e,t){r(u).setBindGroup(e>>>0,r(t))},__wbg_setBindGroup_e94a2cd341685dbc:function(){return m(function(u,e,t,n,a,o,i){r(u).setBindGroup(e>>>0,r(t),Hu(n,a),o,i>>>0)},arguments)},__wbg_setFullscreen_530f82bb6767c75d:function(){return m(function(u,e){r(u).setFullscreen(e!==0)},arguments)},__wbg_setIndexBuffer_1872a074063dc4d2:function(u,e,t,n,a){r(u).setIndexBuffer(r(e),Ze[t],n,a)},__wbg_setIndexBuffer_aedf623fb7587665:function(u,e,t,n){r(u).setIndexBuffer(r(e),Ze[t],n)},__wbg_setMetadata_b652b3f9282d70ab:function(u,e){r(u).setMetadata(W(e))},__wbg_setPipeline_823fe7d48236b840:function(u,e){r(u).setPipeline(r(e))},__wbg_setPointerCapture_761aa655f9aebc1a:function(){return m(function(u,e){r(u).setPointerCapture(e)},arguments)},__wbg_setProperty_684ce273e28a7037:function(){return m(function(u,e,t,n,a){r(u).setProperty(E(e,t),E(n,a))},arguments)},__wbg_setScissorRect_5b13089a95f2dadd:function(u,e,t,n,a){r(u).setScissorRect(e>>>0,t>>>0,n>>>0,a>>>0)},__wbg_setStencilReference_c527b7cc7d28483d:function(u,e){r(u).setStencilReference(e>>>0)},__wbg_setTimeout_9d0a5393fa9dc61c:function(){return m(function(u,e){return r(u).setTimeout(r(e))},arguments)},__wbg_setTransform_790a24b61d963dff:function(u,e){r(u).setTransform(r(e))},__wbg_setTransform_af9c1fdc090e1259:function(){return m(function(u,e,t,n,a,o,i){r(u).setTransform(e,t,n,a,o,i)},arguments)},__wbg_setVertexBuffer_6cb9f5432f1462e2:function(u,e,t,n,a){r(u).setVertexBuffer(e>>>0,r(t),n,a)},__wbg_setVertexBuffer_ff00b7e9bfd9257d:function(u,e,t,n){r(u).setVertexBuffer(e>>>0,r(t),n)},__wbg_set_6be42768c690e380:function(u,e,t){r(u)[W(e)]=W(t)},__wbg_set_8155bb79a948541b:function(){return m(function(u,e,t){return Reflect.set(r(u),r(e),r(t))},arguments)},__wbg_set_862c439a342a8818:function(u,e,t){r(u).set(r(e),t>>>0)},__wbg_set_a80955eb93b145c6:function(u,e,t){r(u)[e>>>0]=W(t)},__wbg_set_a_1fdf746cc2b8222e:function(u,e){r(u).a=e},__wbg_set_a_e37f5dc6b60caf30:function(u,e){r(u).a=e},__wbg_set_accept_8be58cd585a9f2ae:function(u,e,t){r(u).accept=E(e,t)},__wbg_set_access_d85c61c63a8f0054:function(u,e){r(u).access=zn[e]},__wbg_set_action_80fce850115c6e52:function(u,e,t){r(u).action=E(e,t)},__wbg_set_address_mode_u_422d09a7c7c6808b:function(u,e){r(u).addressModeU=Je[e]},__wbg_set_address_mode_v_995b8eaecea12eb2:function(u,e){r(u).addressModeV=Je[e]},__wbg_set_address_mode_w_3d44c8d95e17713b:function(u,e){r(u).addressModeW=Je[e]},__wbg_set_alpha_9f269bbd6ece367d:function(u,e){r(u).alpha=r(e)},__wbg_set_alpha_mode_64fac09c2c8ce2a3:function(u,e){r(u).alphaMode=Cn[e]},__wbg_set_alpha_to_coverage_enabled_325bc46f0e28d1e1:function(u,e){r(u).alphaToCoverageEnabled=e!==0},__wbg_set_array_layer_count_bffa36fc24b79df0:function(u,e){r(u).arrayLayerCount=e>>>0},__wbg_set_array_stride_f64_6aa9b1b64c512846:function(u,e){r(u).arrayStride=e},__wbg_set_aspect_27f3eed305bd8169:function(u,e){r(u).aspect=$0[e]},__wbg_set_aspect_f5a98aa400a5a3a5:function(u,e){r(u).aspect=$0[e]},__wbg_set_attributes_bf0350bfb0e148d9:function(u,e,t){r(u).attributes=iu(e,t)},__wbg_set_b9b5b5cb7b495037:function(u,e,t){r(u).set(su(e,t))},__wbg_set_b_f3fe26f326729156:function(u,e){r(u).b=e},__wbg_set_base_array_layer_343a636d6599095b:function(u,e){r(u).baseArrayLayer=e>>>0},__wbg_set_base_mip_level_15a401680a308b29:function(u,e){r(u).baseMipLevel=e>>>0},__wbg_set_bc2d20c77f0cca90:function(){return m(function(u,e,t,n,a){r(u)[E(e,t)]=E(n,a)},arguments)},__wbg_set_beginning_of_pass_write_index_be1b8c649beccb0d:function(u,e){r(u).beginningOfPassWriteIndex=e>>>0},__wbg_set_binaryType_b701908a03166a9f:function(u,e){r(u).binaryType=pn[e]},__wbg_set_bind_group_layouts_3586ff59b180c6f6:function(u,e,t){r(u).bindGroupLayouts=iu(e,t)},__wbg_set_binding_5c2fb74e9df71acc:function(u,e){r(u).binding=e>>>0},__wbg_set_binding_dd48e769b9abd49c:function(u,e){r(u).binding=e>>>0},__wbg_set_blend_06a2cc3d12d05417:function(u,e){r(u).blend=r(e)},__wbg_set_body_f301b68bff45f419:function(u,e){r(u).body=r(e)},__wbg_set_buffer_3446218584f17583:function(u,e){r(u).buffer=r(e)},__wbg_set_buffer_5864a82d136d63c4:function(u,e){r(u).buffer=r(e)},__wbg_set_buffer_9924a87f5165fce6:function(u,e){r(u).buffer=r(e)},__wbg_set_buffer_ef94b43a403b11b5:function(u,e){r(u).buffer=r(e)},__wbg_set_buffers_b16f472e92a88793:function(u,e,t){r(u).buffers=iu(e,t)},__wbg_set_bytes_per_row_28510a23c97e58c2:function(u,e){r(u).bytesPerRow=e>>>0},__wbg_set_bytes_per_row_f10b686e747d43b0:function(u,e){r(u).bytesPerRow=e>>>0},__wbg_set_capture_0fda5cbdb4353cff:function(u,e){r(u).capture=e!==0},__wbg_set_className_bc6ed54ffff19a12:function(u,e,t){r(u).className=E(e,t)},__wbg_set_clear_value_gpu_color_dict_99021f5e376737f8:function(u,e){r(u).clearValue=r(e)},__wbg_set_code_e21341a422769059:function(u,e,t){r(u).code=E(e,t)},__wbg_set_code_e5db843dcd11dd81:function(u,e){r(u).code=e},__wbg_set_codec_de80f2ee1daf3868:function(u,e,t){r(u).codec=E(e,t)},__wbg_set_color_52712a5762e024a5:function(u,e){r(u).color=r(e)},__wbg_set_color_attachments_5f259d10d3f3ccb9:function(u,e,t){r(u).colorAttachments=iu(e,t)},__wbg_set_compare_3bf121787fa29957:function(u,e){r(u).compare=Ke[e]},__wbg_set_compare_8dfcf70fcd8cfb94:function(u,e){r(u).compare=Ke[e]},__wbg_set_count_7d1a50f691560ead:function(u,e){r(u).count=e>>>0},__wbg_set_count_f2995ad163d1cc9b:function(u,e){r(u).count=e>>>0},__wbg_set_credentials_d7f3b810cbf191e1:function(u,e){r(u).credentials=Wn[e]},__wbg_set_cull_mode_7adceafd1445c2a6:function(u,e){r(u).cullMode=yn[e]},__wbg_set_d_9f19046da6420c83:function(u,e){r(u).d=e},__wbg_set_data_96c7b174a9034667:function(u,e){r(u).data=r(e)},__wbg_set_depth_bias_2ff83b7698756d98:function(u,e){r(u).depthBias=e},__wbg_set_depth_bias_clamp_c47db91f0dc154bc:function(u,e){r(u).depthBiasClamp=e},__wbg_set_depth_bias_slope_scale_1d54ca553d61de73:function(u,e){r(u).depthBiasSlopeScale=e},__wbg_set_depth_clear_value_6d54e630021b8d0a:function(u,e){r(u).depthClearValue=e},__wbg_set_depth_compare_7907c518ffb9c07a:function(u,e){r(u).depthCompare=Ke[e]},__wbg_set_depth_fail_op_287eae3d77fec685:function(u,e){r(u).depthFailOp=Ye[e]},__wbg_set_depth_load_op_66e18cce0adc6d04:function(u,e){r(u).depthLoadOp=Qe[e]},__wbg_set_depth_or_array_layers_b977da6f11e5640d:function(u,e){r(u).depthOrArrayLayers=e>>>0},__wbg_set_depth_read_only_9107ee4dd8709efb:function(u,e){r(u).depthReadOnly=e!==0},__wbg_set_depth_stencil_9789642fce399621:function(u,e){r(u).depthStencil=r(e)},__wbg_set_depth_stencil_attachment_42e5e53fa0739216:function(u,e){r(u).depthStencilAttachment=r(e)},__wbg_set_depth_store_op_be93b0ac5d45803f:function(u,e){r(u).depthStoreOp=Xe[e]},__wbg_set_depth_write_enabled_ae5d4ffd893432e4:function(u,e){r(u).depthWriteEnabled=e!==0},__wbg_set_description_2c77102c025cc80b:function(u,e){r(u).description=r(e)},__wbg_set_device_603f685db59c1649:function(u,e){r(u).device=r(e)},__wbg_set_dimension_13da043f59bc977f:function(u,e){r(u).dimension=u0[e]},__wbg_set_dimension_443383e1f360a896:function(u,e){r(u).dimension=In[e]},__wbg_set_download_602973d1dd39bdc8:function(u,e,t){r(u).download=E(e,t)},__wbg_set_dst_factor_16e250bd2f5f8a77:function(u,e){r(u).dstFactor=q0[e]},__wbg_set_e92392c4b44c5de1:function(){return m(function(u,e,t,n,a){r(u).set(E(e,t),E(n,a))},arguments)},__wbg_set_end_of_pass_write_index_61a9cd23380259bd:function(u,e){r(u).endOfPassWriteIndex=e>>>0},__wbg_set_entries_7dfa89a00bdff489:function(u,e,t){r(u).entries=iu(e,t)},__wbg_set_entries_f60b26345b2c7977:function(u,e,t){r(u).entries=iu(e,t)},__wbg_set_entry_point_40a004953671c1a0:function(u,e,t){r(u).entryPoint=E(e,t)},__wbg_set_entry_point_571795ff6bd3e5bc:function(u,e,t){r(u).entryPoint=E(e,t)},__wbg_set_error_413401f8612abd97:function(u,e){r(u).error=r(e)},__wbg_set_external_texture_bdd5ebdc331c0d06:function(u,e){r(u).externalTexture=r(e)},__wbg_set_fail_op_dcbcb832b22acb0d:function(u,e){r(u).failOp=Ye[e]},__wbg_set_fillStyle_0613e54d2aa04a75:function(u,e,t){r(u).fillStyle=E(e,t)},__wbg_set_fillStyle_392607276a67e12a:function(u,e){r(u).fillStyle=r(e)},__wbg_set_fillStyle_52e75a25be60a3ff:function(u,e,t){r(u).fillStyle=E(e,t)},__wbg_set_fillStyle_9215db6210dfdee2:function(u,e){r(u).fillStyle=r(e)},__wbg_set_filter_c05b047d621641d5:function(u,e,t){r(u).filter=E(e,t)},__wbg_set_font_cb31872ffc00c18f:function(u,e,t){r(u).font=E(e,t)},__wbg_set_format_4ae9d5555ecce919:function(u,e){r(u).format=hu[e]},__wbg_set_format_5444425dee1be1ea:function(u,e){r(u).format=hu[e]},__wbg_set_format_586edf6514c11751:function(u,e){r(u).format=hu[e]},__wbg_set_format_617abf73e2d5bc21:function(u,e){r(u).format=hu[e]},__wbg_set_format_9272f72a7f2c0700:function(u,e){r(u).format=hu[e]},__wbg_set_format_d607f5bd6106e2fc:function(u,e){r(u).format=Tn[e]},__wbg_set_format_d916525ae7d18e88:function(u,e){r(u).format=hu[e]},__wbg_set_fragment_788168872bc7434a:function(u,e){r(u).fragment=r(e)},__wbg_set_front_face_ab616b7a790ea568:function(u,e){r(u).frontFace=kn[e]},__wbg_set_g_b5ea7c69d5f86113:function(u,e){r(u).g=e},__wbg_set_globalAlpha_7990fab00eb6c8f2:function(u,e){r(u).globalAlpha=e},__wbg_set_globalCompositeOperation_1336df410cebd928:function(){return m(function(u,e,t){r(u).globalCompositeOperation=E(e,t)},arguments)},__wbg_set_has_dynamic_offset_ccafd64f17d0552b:function(u,e){r(u).hasDynamicOffset=e!==0},__wbg_set_height_1c5337b96202bcec:function(u,e){r(u).height=e>>>0},__wbg_set_height_ca39bd9597314f83:function(u,e){r(u).height=e>>>0},__wbg_set_height_d72f2b76484a44de:function(u,e){r(u).height=e>>>0},__wbg_set_href_4fab988857d37334:function(u,e,t){r(u).href=E(e,t)},__wbg_set_id_ce80620265c5de8d:function(u,e,t){r(u).id=E(e,t)},__wbg_set_imageSmoothingEnabled_cd98f777ac3af24f:function(u,e){r(u).imageSmoothingEnabled=e!==0},__wbg_set_innerHTML_7d84b81d6f2a9fdf:function(u,e,t){r(u).innerHTML=E(e,t)},__wbg_set_innerText_147c496ec424c079:function(u,e,t){r(u).innerText=E(e,t)},__wbg_set_label_1804369b72a4e735:function(u,e,t){r(u).label=E(e,t)},__wbg_set_label_346bf11b8ec29fea:function(u,e,t){r(u).label=E(e,t)},__wbg_set_label_3ac34d6a447c14b6:function(u,e,t){r(u).label=E(e,t)},__wbg_set_label_48cf960febfa9f8b:function(u,e,t){r(u).label=E(e,t)},__wbg_set_label_4ff277997e6b21ec:function(u,e,t){r(u).label=E(e,t)},__wbg_set_label_59ba23a4c997818b:function(u,e,t){r(u).label=E(e,t)},__wbg_set_label_5bd53d250b9493ed:function(u,e,t){r(u).label=E(e,t)},__wbg_set_label_71cdebfb246d71f9:function(u,e,t){r(u).label=E(e,t)},__wbg_set_label_83d1c79a73f44a36:function(u,e,t){r(u).label=E(e,t)},__wbg_set_label_8a971b985701494c:function(u,e,t){r(u).label=E(e,t)},__wbg_set_label_8bef035fed27f91a:function(u,e,t){r(u).label=E(e,t)},__wbg_set_label_951186a6d8fcd032:function(u,e,t){r(u).label=E(e,t)},__wbg_set_label_ec5af0e2c24eb6d3:function(u,e,t){r(u).label=E(e,t)},__wbg_set_label_fe4b30a50c9ac9c2:function(u,e,t){r(u).label=E(e,t)},__wbg_set_layout_75642eb58293c075:function(u,e){r(u).layout=r(e)},__wbg_set_layout_94658faf9a0be06d:function(u,e){r(u).layout=r(e)},__wbg_set_layout_gpu_auto_layout_mode_4ee68bed4b80a76e:function(u,e){r(u).layout=hn[e]},__wbg_set_lineCap_ec484c1489fa48bc:function(u,e,t){r(u).lineCap=E(e,t)},__wbg_set_lineJoin_645744ec04386dd0:function(u,e,t){r(u).lineJoin=E(e,t)},__wbg_set_lineWidth_5f9aefcc32e60287:function(u,e){r(u).lineWidth=e},__wbg_set_load_op_18749bb4ddd7ea87:function(u,e){r(u).loadOp=Qe[e]},__wbg_set_lod_max_clamp_fef0518bc3ead2d3:function(u,e){r(u).lodMaxClamp=e},__wbg_set_lod_min_clamp_350395dcc004a30c:function(u,e){r(u).lodMinClamp=e},__wbg_set_mag_filter_dcaf3efc70dadf8b:function(u,e){r(u).magFilter=L0[e]},__wbg_set_mapped_at_creation_f771fc107b1310a5:function(u,e){r(u).mappedAtCreation=e!==0},__wbg_set_mask_7963aed8bfc37ee8:function(u,e){r(u).mask=e>>>0},__wbg_set_max_anisotropy_a5ad085256586d87:function(u,e){r(u).maxAnisotropy=e},__wbg_set_method_cf2b992b9a610bc3:function(u,e,t){r(u).method=E(e,t)},__wbg_set_method_fd3992cb9c0b7760:function(u,e,t){r(u).method=E(e,t)},__wbg_set_min_binding_size_f64_74baaf5086ba50e2:function(u,e){r(u).minBindingSize=e},__wbg_set_min_filter_d78cdacbc0f7dd89:function(u,e){r(u).minFilter=L0[e]},__wbg_set_mip_level_60bb0b4f30d8147f:function(u,e){r(u).mipLevel=e>>>0},__wbg_set_mip_level_count_05d78552d6bb9c0b:function(u,e){r(u).mipLevelCount=e>>>0},__wbg_set_mip_level_count_7be98f67608cff20:function(u,e){r(u).mipLevelCount=e>>>0},__wbg_set_mipmap_filter_eed32e31e8eb5a81:function(u,e){r(u).mipmapFilter=Bn[e]},__wbg_set_miterLimit_db0797fa63d61672:function(u,e){r(u).miterLimit=e},__wbg_set_mode_cd0f311d22e1087e:function(u,e){r(u).mode=Fn[e]},__wbg_set_module_131df59380b6a8c1:function(u,e){r(u).module=r(e)},__wbg_set_module_4626f14c145a0bee:function(u,e){r(u).module=r(e)},__wbg_set_multiple_4a70bfda8eac6061:function(u,e){r(u).multiple=e!==0},__wbg_set_multisample_95e56b50ee346453:function(u,e){r(u).multisample=r(e)},__wbg_set_multisampled_82f133b97717fed0:function(u,e){r(u).multisampled=e!==0},__wbg_set_name_ff6fb351f718f185:function(u,e,t){r(u).name=E(e,t)},__wbg_set_offset_f64_1c83d63507cbf743:function(u,e){r(u).offset=e},__wbg_set_offset_f64_a2781064c004de37:function(u,e){r(u).offset=e},__wbg_set_offset_f64_b9040b7b4b3b58ef:function(u,e){r(u).offset=e},__wbg_set_offset_f64_f6c19c7eab3139c3:function(u,e){r(u).offset=e},__wbg_set_once_7f65050c57557ff9:function(u,e){r(u).once=e!==0},__wbg_set_onclick_4d2a7dbf3f734065:function(u,e){r(u).onclick=r(e)},__wbg_set_onended_c0d6e300da8b36ba:function(u,e){r(u).onended=r(e)},__wbg_set_onload_a82519c1b28925a3:function(u,e){r(u).onload=r(e)},__wbg_set_operation_6e3e9951bf90ea60:function(u,e){r(u).operation=xn[e]},__wbg_set_optimize_for_latency_cbbb5776d26c5dca:function(u,e){r(u).optimizeForLatency=e!==0},__wbg_set_origin_gpu_origin_3d_dict_bcab737ae5849293:function(u,e){r(u).origin=r(e)},__wbg_set_output_b3c608483e2b4d8e:function(u,e){r(u).output=r(e)},__wbg_set_pass_op_e450050db694810b:function(u,e){r(u).passOp=Ye[e]},__wbg_set_passive_acb4a6d8f5b98357:function(u,e){r(u).passive=e!==0},__wbg_set_power_preference_08fe83a5eadb70d0:function(u,e){r(u).powerPreference=An[e]},__wbg_set_prevent_scroll_012725f8a1602bdd:function(u,e){r(u).preventScroll=e!==0},__wbg_set_primitive_c7b06d4b7e532d79:function(u,e){r(u).primitive=r(e)},__wbg_set_query_set_ec44c9644d5fb7aa:function(u,e){r(u).querySet=r(e)},__wbg_set_r_f315342365057bfd:function(u,e){r(u).r=e},__wbg_set_reason_b72ca321818718aa:function(u,e,t){r(u).reason=E(e,t)},__wbg_set_required_features_a03feb65576a939d:function(u,e,t){r(u).requiredFeatures=iu(e,t)},__wbg_set_required_limits_715c4f61cab45cbd:function(u,e){r(u).requiredLimits=r(e)},__wbg_set_resolve_target_gpu_texture_view_596d364279303c36:function(u,e){r(u).resolveTarget=r(e)},__wbg_set_resource_8535e18d45831050:function(u,e){r(u).resource=r(e)},__wbg_set_resource_gpu_buffer_binding_5450144e7744c01d:function(u,e){r(u).resource=r(e)},__wbg_set_resource_gpu_texture_view_18f08044da0f00bb:function(u,e){r(u).resource=r(e)},__wbg_set_rows_per_image_7cf25f1f6da0dbf0:function(u,e){r(u).rowsPerImage=e>>>0},__wbg_set_rows_per_image_f0ef9ca1a165cd40:function(u,e){r(u).rowsPerImage=e>>>0},__wbg_set_sample_count_2698a73135c00d4c:function(u,e){r(u).sampleCount=e>>>0},__wbg_set_sample_rate_cf2746001d47fae8:function(u,e){r(u).sampleRate=e},__wbg_set_sample_type_18ebe049de8b818f:function(u,e){r(u).sampleType=Pn[e]},__wbg_set_sampler_5d6e781457aaf9ac:function(u,e){r(u).sampler=r(e)},__wbg_set_shader_location_1aa266e5091a4621:function(u,e){r(u).shaderLocation=e>>>0},__wbg_set_size_f64_1de16d25a7c2d7db:function(u,e){r(u).size=e},__wbg_set_size_f64_6db4344b19dff88b:function(u,e){r(u).size=e},__wbg_set_size_gpu_extent_3d_dict_fda5a4953e4d53d2:function(u,e){r(u).size=r(e)},__wbg_set_src_factor_b9dea09afc88ffb7:function(u,e){r(u).srcFactor=q0[e]},__wbg_set_stencil_back_e7d5a419c46a2fc7:function(u,e){r(u).stencilBack=r(e)},__wbg_set_stencil_clear_value_b3fb1a1021fa2bd0:function(u,e){r(u).stencilClearValue=e>>>0},__wbg_set_stencil_front_4bfa06cae0a38cf4:function(u,e){r(u).stencilFront=r(e)},__wbg_set_stencil_load_op_23472dd8295389a5:function(u,e){r(u).stencilLoadOp=Qe[e]},__wbg_set_stencil_read_mask_d5e64669f0e42581:function(u,e){r(u).stencilReadMask=e>>>0},__wbg_set_stencil_read_only_641c611c5324d3a6:function(u,e){r(u).stencilReadOnly=e!==0},__wbg_set_stencil_store_op_2a18c3c02cbdd402:function(u,e){r(u).stencilStoreOp=Xe[e]},__wbg_set_stencil_write_mask_3da7a76a556cae24:function(u,e){r(u).stencilWriteMask=e>>>0},__wbg_set_step_mode_d92d664d27163aab:function(u,e){r(u).stepMode=Mn[e]},__wbg_set_storage_texture_dccfcb6d8685a28b:function(u,e){r(u).storageTexture=r(e)},__wbg_set_store_op_8847746a474253c8:function(u,e){r(u).storeOp=Xe[e]},__wbg_set_strip_index_format_7a32ee9bf6f4f18f:function(u,e){r(u).stripIndexFormat=Ze[e]},__wbg_set_strokeStyle_3b18520af1f47602:function(u,e){r(u).strokeStyle=r(e)},__wbg_set_strokeStyle_cce50c69cecc2df7:function(u,e,t){r(u).strokeStyle=E(e,t)},__wbg_set_strokeStyle_cf68ead23facd1c2:function(u,e){r(u).strokeStyle=r(e)},__wbg_set_tabIndex_a9b7f8d964a179f0:function(u,e){r(u).tabIndex=e},__wbg_set_target_e5c049109d0e2ff3:function(u,e,t){r(u).target=E(e,t)},__wbg_set_targets_53333081ad7283b3:function(u,e,t){r(u).targets=iu(e,t)},__wbg_set_texture_60283d5a3509281c:function(u,e){r(u).texture=r(e)},__wbg_set_texture_893b0a155eac7bb3:function(u,e){r(u).texture=r(e)},__wbg_set_timestamp_b78581d700a08071:function(u,e){r(u).timestamp=e},__wbg_set_timestamp_writes_5e040caa4c5ec65c:function(u,e){r(u).timestampWrites=r(e)},__wbg_set_tone_mapping_ae4cebc9871e0e30:function(u,e){r(u).toneMapping=r(e)},__wbg_set_topology_b009640c64f39f91:function(u,e){r(u).topology=jn[e]},__wbg_set_type_056caf72f0e17195:function(u,e){r(u).type=Rn[e]},__wbg_set_type_062a978c6946048f:function(u,e,t){r(u).type=E(e,t)},__wbg_set_type_87c1847bf338c3cf:function(u,e){r(u).type=vn[e]},__wbg_set_type_a170a1d376afa381:function(u,e,t){r(u).type=E(e,t)},__wbg_set_type_d27f05f3d41556ff:function(u,e){r(u).type=Dn[e]},__wbg_set_type_e3051f91e1914ac5:function(u,e){r(u).type=Sn[e]},__wbg_set_unclipped_depth_011df4d1ed8c4a83:function(u,e){r(u).unclippedDepth=e!==0},__wbg_set_usage_29b8c421aa91de96:function(u,e){r(u).usage=e>>>0},__wbg_set_usage_79b5edecf249b5a0:function(u,e){r(u).usage=e>>>0},__wbg_set_usage_95369f4e048501d2:function(u,e){r(u).usage=e>>>0},__wbg_set_usage_f7fa258e2db2a3be:function(u,e){r(u).usage=e>>>0},__wbg_set_value_22d56bead9380ee8:function(u,e,t){r(u).value=E(e,t)},__wbg_set_value_676e9d6f43f3c9e4:function(u,e,t){r(u).value=E(e,t)},__wbg_set_vertex_d0c223291efc6077:function(u,e){r(u).vertex=r(e)},__wbg_set_view_dimension_79c4ba7d05ee0f18:function(u,e){r(u).viewDimension=u0[e]},__wbg_set_view_dimension_c8a3183d873d8457:function(u,e){r(u).viewDimension=u0[e]},__wbg_set_view_formats_382ea2030d170c54:function(u,e,t){r(u).viewFormats=iu(e,t)},__wbg_set_view_formats_6fcf6f94ff60bd4c:function(u,e,t){r(u).viewFormats=iu(e,t)},__wbg_set_view_gpu_texture_view_3a5332cb959dc2ec:function(u,e){r(u).view=r(e)},__wbg_set_view_gpu_texture_view_e9f3236d28582143:function(u,e){r(u).view=r(e)},__wbg_set_visibility_13119ae63ddb4d54:function(u,e){r(u).visibility=e>>>0},__wbg_set_width_36ef6630b22fc519:function(u,e){r(u).width=e>>>0},__wbg_set_width_661c95ea46b71eba:function(u,e){r(u).width=e>>>0},__wbg_set_width_c854f1a0cc753050:function(u,e){r(u).width=e>>>0},__wbg_set_write_mask_b58f1a07dcba6420:function(u,e){r(u).writeMask=e>>>0},__wbg_set_x_c6eb18f8be4cfdfa:function(u,e){r(u).x=e>>>0},__wbg_set_y_47ec164aaba8896b:function(u,e){r(u).y=e>>>0},__wbg_set_z_bef3955d95557928:function(u,e){r(u).z=e>>>0},__wbg_shaderSource_7d3f360b4b626db7:function(u,e,t,n){r(u).shaderSource(r(e),E(t,n))},__wbg_shaderSource_dcba4cd3379b35bd:function(u,e,t,n){r(u).shaderSource(r(e),E(t,n))},__wbg_shiftKey_8eca009f693152b4:function(u){return r(u).shiftKey},__wbg_stack_3b0d974bbf31e44f:function(u,e){let t=r(e).stack,n=j(t,c.__wbindgen_malloc,c.__wbindgen_realloc),a=k;D().setInt32(u+4,a,!0),D().setInt32(u+0,n,!0)},__wbg_start_f2a1f4ed432f9992:function(){return m(function(u,e){r(u).start(e)},arguments)},__wbg_state_caf0b46b69f50923:function(u){let e=r(u).state;return(wn.indexOf(e)+1||4)-1},__wbg_static_accessor_GLOBAL_THIS_466428f93b4eaa76:function(){let u=typeof globalThis>"u"?null:globalThis;return C(u)?0:f(u)},__wbg_static_accessor_GLOBAL_c7aea38d4de089bc:function(){let u=typeof global>"u"?null:global;return C(u)?0:f(u)},__wbg_static_accessor_SELF_42d4fae05e59267a:function(){let u=typeof self>"u"?null:self;return C(u)?0:f(u)},__wbg_static_accessor_WINDOW_e0db14a0eba6a812:function(){let u=typeof window>"u"?null:window;return C(u)?0:f(u)},__wbg_statusText_fd389f44ebb1fc97:function(u,e){let t=r(e).statusText,n=j(t,c.__wbindgen_malloc,c.__wbindgen_realloc),a=k;D().setInt32(u+4,a,!0),D().setInt32(u+0,n,!0)},__wbg_status_b0de02a07fd7d927:function(u){return r(u).status},__wbg_stencilFuncSeparate_1455ac65895207da:function(u,e,t,n,a){r(u).stencilFuncSeparate(e>>>0,t>>>0,n,a>>>0)},__wbg_stencilFuncSeparate_55627e589746e09f:function(u,e,t,n,a){r(u).stencilFuncSeparate(e>>>0,t>>>0,n,a>>>0)},__wbg_stencilFunc_b5073faed00da15b:function(u,e,t,n){r(u).stencilFunc(e>>>0,t,n>>>0)},__wbg_stencilMaskSeparate_85d929ff95496631:function(u,e,t){r(u).stencilMaskSeparate(e>>>0,t>>>0)},__wbg_stencilMaskSeparate_8e37bf59a93afc15:function(u,e,t){r(u).stencilMaskSeparate(e>>>0,t>>>0)},__wbg_stencilMask_020d2d7ea8e4f640:function(u,e){r(u).stencilMask(e>>>0)},__wbg_stencilMask_967f16a89bfd056a:function(u,e){r(u).stencilMask(e>>>0)},__wbg_stencilOpSeparate_1f45c75c83dad8d5:function(u,e,t,n,a){r(u).stencilOpSeparate(e>>>0,t>>>0,n>>>0,a>>>0)},__wbg_stencilOpSeparate_33a6764dd0ce6e24:function(u,e,t,n,a){r(u).stencilOpSeparate(e>>>0,t>>>0,n>>>0,a>>>0)},__wbg_stencilOp_39d229912d4e6149:function(u,e,t,n){r(u).stencilOp(e>>>0,t>>>0,n>>>0)},__wbg_stringify_f93a4ebae9231922:function(){return m(function(u){let e=JSON.stringify(r(u));return f(e)},arguments)},__wbg_stroke_7355965b9ad92428:function(u,e){r(u).stroke(r(e))},__wbg_style_f09d6445af3dd2c6:function(u){let e=r(u).style;return f(e)},__wbg_subgroupMaxSize_1317a597b4caba08:function(u){return r(u).subgroupMaxSize},__wbg_subgroupMinSize_ba60776f25dadbfa:function(u){return r(u).subgroupMinSize},__wbg_submit_88800a9055f9a144:function(){return m(function(u){r(u).submit()},arguments)},__wbg_submit_c4379e221512d3fa:function(u,e,t){r(u).submit(iu(e,t))},__wbg_suppressContextMenu_028d465a281aa0dd:function(u){r(u).suppressContextMenu()},__wbg_suspend_1a76515b500c012f:function(){return m(function(u){let e=r(u).suspend();return f(e)},arguments)},__wbg_texImage2D_053488112c3d702f:function(){return m(function(u,e,t,n,a,o,i,s,l,d){r(u).texImage2D(e>>>0,t,n,a,o,i,s>>>0,l>>>0,r(d))},arguments)},__wbg_texImage2D_2854247ff7d047a1:function(){return m(function(u,e,t,n,a,o,i,s,l,d){r(u).texImage2D(e>>>0,t,n,a,o,i,s>>>0,l>>>0,d)},arguments)},__wbg_texImage2D_29d66757a5e1f95c:function(){return m(function(u,e,t,n,a,o,i,s,l,d,p){r(u).texImage2D(e>>>0,t,n,a,o,i,s>>>0,l>>>0,d===0?void 0:su(d,p))},arguments)},__wbg_texImage2D_2d1f12e7c67a36d0:function(){return m(function(u,e,t,n,a,o,i,s,l,d,p){r(u).texImage2D(e>>>0,t,n,a,o,i,s>>>0,l>>>0,d===0?void 0:su(d,p))},arguments)},__wbg_texImage2D_44740302c934daf1:function(){return m(function(u,e,t,n,a,o,i,s,l,d){r(u).texImage2D(e>>>0,t,n,a,o,i,s>>>0,l>>>0,r(d))},arguments)},__wbg_texImage3D_d23f7d2f9e66b916:function(){return m(function(u,e,t,n,a,o,i,s,l,d,p){r(u).texImage3D(e>>>0,t,n,a,o,i,s,l>>>0,d>>>0,p)},arguments)},__wbg_texImage3D_faae3ea3f2969ecc:function(){return m(function(u,e,t,n,a,o,i,s,l,d,p){r(u).texImage3D(e>>>0,t,n,a,o,i,s,l>>>0,d>>>0,r(p))},arguments)},__wbg_texParameteri_2bc38aa8e9964d77:function(u,e,t,n){r(u).texParameteri(e>>>0,t>>>0,n)},__wbg_texParameteri_dd4f56c2acbbe859:function(u,e,t,n){r(u).texParameteri(e>>>0,t>>>0,n)},__wbg_texStorage2D_d473a12d49d7deee:function(u,e,t,n,a,o){r(u).texStorage2D(e>>>0,t,n>>>0,a,o)},__wbg_texStorage3D_3ceb25ba9ad4b7ac:function(u,e,t,n,a,o,i){r(u).texStorage3D(e>>>0,t,n>>>0,a,o,i)},__wbg_texSubImage2D_1b383b66dfe35010:function(){return m(function(u,e,t,n,a,o,i,s,l,d){r(u).texSubImage2D(e>>>0,t,n,a,o,i,s>>>0,l>>>0,d)},arguments)},__wbg_texSubImage2D_205cfbaea80e77e6:function(){return m(function(u,e,t,n,a,o,i,s,l,d){r(u).texSubImage2D(e>>>0,t,n,a,o,i,s>>>0,l>>>0,r(d))},arguments)},__wbg_texSubImage2D_606540d3e650e0bb:function(){return m(function(u,e,t,n,a,o,i,s,l,d){r(u).texSubImage2D(e>>>0,t,n,a,o,i,s>>>0,l>>>0,r(d))},arguments)},__wbg_texSubImage2D_62ae3d4b2700f7cd:function(){return m(function(u,e,t,n,a,o,i,s,l,d){r(u).texSubImage2D(e>>>0,t,n,a,o,i,s>>>0,l>>>0,r(d))},arguments)},__wbg_texSubImage2D_6eb05d8f455f99ba:function(){return m(function(u,e,t,n,a,o,i,s,l,d){r(u).texSubImage2D(e>>>0,t,n,a,o,i,s>>>0,l>>>0,r(d))},arguments)},__wbg_texSubImage2D_a035d2307e014a73:function(){return m(function(u,e,t,n,a,o,i,s,l,d){r(u).texSubImage2D(e>>>0,t,n,a,o,i,s>>>0,l>>>0,r(d))},arguments)},__wbg_texSubImage2D_ad5a64d8f68a2d0d:function(){return m(function(u,e,t,n,a,o,i,s,l,d){r(u).texSubImage2D(e>>>0,t,n,a,o,i,s>>>0,l>>>0,r(d))},arguments)},__wbg_texSubImage2D_cb9ad676165c5da5:function(){return m(function(u,e,t,n,a,o,i,s,l,d){r(u).texSubImage2D(e>>>0,t,n,a,o,i,s>>>0,l>>>0,r(d))},arguments)},__wbg_texSubImage2D_db54df8f6445f113:function(){return m(function(u,e,t,n,a,o,i,s,l,d){r(u).texSubImage2D(e>>>0,t,n,a,o,i,s>>>0,l>>>0,r(d))},arguments)},__wbg_texSubImage3D_09e44c66b4ac6bc6:function(){return m(function(u,e,t,n,a,o,i,s,l,d,p,x){r(u).texSubImage3D(e>>>0,t,n,a,o,i,s,l,d>>>0,p>>>0,r(x))},arguments)},__wbg_texSubImage3D_16678785ac62fd6b:function(){return m(function(u,e,t,n,a,o,i,s,l,d,p,x){r(u).texSubImage3D(e>>>0,t,n,a,o,i,s,l,d>>>0,p>>>0,r(x))},arguments)},__wbg_texSubImage3D_3ee8764dfdcb6746:function(){return m(function(u,e,t,n,a,o,i,s,l,d,p,x){r(u).texSubImage3D(e>>>0,t,n,a,o,i,s,l,d>>>0,p>>>0,x)},arguments)},__wbg_texSubImage3D_53489be691cee78d:function(){return m(function(u,e,t,n,a,o,i,s,l,d,p,x){r(u).texSubImage3D(e>>>0,t,n,a,o,i,s,l,d>>>0,p>>>0,r(x))},arguments)},__wbg_texSubImage3D_73d365baf8dad003:function(){return m(function(u,e,t,n,a,o,i,s,l,d,p,x){r(u).texSubImage3D(e>>>0,t,n,a,o,i,s,l,d>>>0,p>>>0,r(x))},arguments)},__wbg_texSubImage3D_8a2331639ee1ee0e:function(){return m(function(u,e,t,n,a,o,i,s,l,d,p,x){r(u).texSubImage3D(e>>>0,t,n,a,o,i,s,l,d>>>0,p>>>0,r(x))},arguments)},__wbg_texSubImage3D_9b0bd9fd73d7bb1c:function(){return m(function(u,e,t,n,a,o,i,s,l,d,p,x){r(u).texSubImage3D(e>>>0,t,n,a,o,i,s,l,d>>>0,p>>>0,r(x))},arguments)},__wbg_texSubImage3D_fcc8b10e5c1a3b28:function(){return m(function(u,e,t,n,a,o,i,s,l,d,p,x){r(u).texSubImage3D(e>>>0,t,n,a,o,i,s,l,d>>>0,p>>>0,r(x))},arguments)},__wbg_then_7026b513a94278a8:function(u,e){let t=r(u).then(r(e));return f(t)},__wbg_then_72819b8d4e081fb5:function(u,e,t){let n=r(u).then(r(e),r(t));return f(n)},__wbg_toString_033acf19ce89359c:function(u){let e=r(u).toString();return f(e)},__wbg_transform_62123174d9cd3977:function(){return m(function(u,e,t,n,a,o,i){r(u).transform(e,t,n,a,o,i)},arguments)},__wbg_unconfigure_7ca436ff70c0bcc3:function(u){r(u).unconfigure()},__wbg_uniform1f_e92095ce29c38424:function(u,e,t){r(u).uniform1f(r(e),t)},__wbg_uniform1f_e93503bc589b432d:function(u,e,t){r(u).uniform1f(r(e),t)},__wbg_uniform1fv_b3953ed7fd6bb740:function(u,e,t,n){r(u).uniform1fv(r(e),U(t,n))},__wbg_uniform1i_235dff1d94e0df95:function(u,e,t){r(u).uniform1i(r(e),t)},__wbg_uniform1i_d5db9c3184abbd04:function(u,e,t){r(u).uniform1i(r(e),t)},__wbg_uniform1ui_8bbaaa1161bfd433:function(u,e,t){r(u).uniform1ui(r(e),t>>>0)},__wbg_uniform2fv_1443080aaf9c1077:function(u,e,t,n){r(u).uniform2fv(r(e),U(t,n))},__wbg_uniform2fv_b039f28911c30526:function(u,e,t,n){r(u).uniform2fv(r(e),U(t,n))},__wbg_uniform2iv_9648a06d054a25aa:function(u,e,t,n){r(u).uniform2iv(r(e),Du(t,n))},__wbg_uniform2iv_e0496dc424dc25ec:function(u,e,t,n){r(u).uniform2iv(r(e),Du(t,n))},__wbg_uniform2uiv_935dfb31f50dfbe3:function(u,e,t,n){r(u).uniform2uiv(r(e),Hu(t,n))},__wbg_uniform3fv_025760367cc4eed3:function(u,e,t,n){r(u).uniform3fv(r(e),U(t,n))},__wbg_uniform3fv_b985d45f54156d3b:function(u,e,t,n){r(u).uniform3fv(r(e),U(t,n))},__wbg_uniform3iv_193b7a0e1ae9ac9a:function(u,e,t,n){r(u).uniform3iv(r(e),Du(t,n))},__wbg_uniform3iv_63e82687b07e66fc:function(u,e,t,n){r(u).uniform3iv(r(e),Du(t,n))},__wbg_uniform3uiv_ccd86b78a5fb3077:function(u,e,t,n){r(u).uniform3uiv(r(e),Hu(t,n))},__wbg_uniform4f_61192d516e9bede4:function(u,e,t,n,a,o){r(u).uniform4f(r(e),t,n,a,o)},__wbg_uniform4f_d9bb623add5d2541:function(u,e,t,n,a,o){r(u).uniform4f(r(e),t,n,a,o)},__wbg_uniform4fv_c39527800fc76c8e:function(u,e,t,n){r(u).uniform4fv(r(e),U(t,n))},__wbg_uniform4fv_fcff56a650906708:function(u,e,t,n){r(u).uniform4fv(r(e),U(t,n))},__wbg_uniform4iv_197c2f54a8dfb5c2:function(u,e,t,n){r(u).uniform4iv(r(e),Du(t,n))},__wbg_uniform4iv_9e6e36f0e1d1f84d:function(u,e,t,n){r(u).uniform4iv(r(e),Du(t,n))},__wbg_uniform4uiv_73fc9e298d02c948:function(u,e,t,n){r(u).uniform4uiv(r(e),Hu(t,n))},__wbg_uniformBlockBinding_057177606c8b522f:function(u,e,t,n){r(u).uniformBlockBinding(r(e),t>>>0,n>>>0)},__wbg_uniformMatrix2fv_013723900a9cb65c:function(u,e,t,n,a){r(u).uniformMatrix2fv(r(e),t!==0,U(n,a))},__wbg_uniformMatrix2fv_fb61eccac67a8218:function(u,e,t,n,a){r(u).uniformMatrix2fv(r(e),t!==0,U(n,a))},__wbg_uniformMatrix2x3fv_de8b00219f47ffb4:function(u,e,t,n,a){r(u).uniformMatrix2x3fv(r(e),t!==0,U(n,a))},__wbg_uniformMatrix2x4fv_e659cc34e95fee5e:function(u,e,t,n,a){r(u).uniformMatrix2x4fv(r(e),t!==0,U(n,a))},__wbg_uniformMatrix3fv_3e548032fc28c3e2:function(u,e,t,n,a){r(u).uniformMatrix3fv(r(e),t!==0,U(n,a))},__wbg_uniformMatrix3fv_72ca83d3393e0364:function(u,e,t,n,a){r(u).uniformMatrix3fv(r(e),t!==0,U(n,a))},__wbg_uniformMatrix3x2fv_8598636e806d318d:function(u,e,t,n,a){r(u).uniformMatrix3x2fv(r(e),t!==0,U(n,a))},__wbg_uniformMatrix3x4fv_277fbf38db85e612:function(u,e,t,n,a){r(u).uniformMatrix3x4fv(r(e),t!==0,U(n,a))},__wbg_uniformMatrix4fv_20161efad644f822:function(u,e,t,n,a){r(u).uniformMatrix4fv(r(e),t!==0,U(n,a))},__wbg_uniformMatrix4fv_8689fd0481ac5ab4:function(u,e,t,n,a){r(u).uniformMatrix4fv(r(e),t!==0,U(n,a))},__wbg_uniformMatrix4x2fv_e91bd4e774f6266d:function(u,e,t,n,a){r(u).uniformMatrix4x2fv(r(e),t!==0,U(n,a))},__wbg_uniformMatrix4x3fv_a829c88dfd0c29d3:function(u,e,t,n,a){r(u).uniformMatrix4x3fv(r(e),t!==0,U(n,a))},__wbg_unmap_073211b910c6a369:function(u){r(u).unmap()},__wbg_url_82c95d5d2e2ba977:function(u,e){let t=r(e).url,n=j(t,c.__wbindgen_malloc,c.__wbindgen_realloc),a=k;D().setInt32(u+4,a,!0),D().setInt32(u+0,n,!0)},__wbg_useProgram_1c047de878f20b72:function(u,e){r(u).useProgram(r(e))},__wbg_useProgram_9edff145e073d3b1:function(u,e){r(u).useProgram(r(e))},__wbg_userActivation_7f2f2f2659ad0d1a:function(u){let e=r(u).userActivation;return f(e)},__wbg_value_1e2369fab29b420e:function(u){let e=r(u).value;return f(e)},__wbg_values_2a12fb5a6064a244:function(u){let e=r(u).values();return f(e)},__wbg_vertexAttribDivisorANGLE_581f060f68a0c850:function(u,e,t){r(u).vertexAttribDivisorANGLE(e>>>0,t>>>0)},__wbg_vertexAttribDivisor_f910af52b19ce382:function(u,e,t){r(u).vertexAttribDivisor(e>>>0,t>>>0)},__wbg_vertexAttribIPointer_54e6be6fa5e39567:function(u,e,t,n,a,o){r(u).vertexAttribIPointer(e>>>0,t,n>>>0,a,o)},__wbg_vertexAttribPointer_7bc186aca7721b90:function(u,e,t,n,a,o,i){r(u).vertexAttribPointer(e>>>0,t,n>>>0,a!==0,o,i)},__wbg_vertexAttribPointer_b0838f8618a8c446:function(u,e,t,n,a,o,i){r(u).vertexAttribPointer(e>>>0,t,n>>>0,a!==0,o,i)},__wbg_view_7685fe4b2845c5b6:function(u){let e=r(u).view;return C(e)?0:f(e)},__wbg_viewport_07bb1829f0fe2245:function(u,e,t,n,a){r(u).viewport(e,t,n,a)},__wbg_viewport_dfe81d333ce7be86:function(u,e,t,n,a){r(u).viewport(e,t,n,a)},__wbg_visibleRect_0d5e95bfe9d464ca:function(u){let e=r(u).visibleRect;return C(e)?0:f(e)},__wbg_wasClean_76925d0fb8cf2795:function(u){return r(u).wasClean},__wbg_width_1952934caca67137:function(u){return r(u).width},__wbg_width_25247161d477c7d5:function(u){return r(u).width},__wbg_width_4bb073b449891b57:function(u){return r(u).width},__wbg_width_64eb09b40bf1526e:function(u){return r(u).width},__wbg_width_aeade399d283e83a:function(u){return r(u).width},__wbg_writeTexture_4d444c92b271de25:function(){return m(function(u,e,t,n,a,o){r(u).writeTexture(r(e),su(t,n),r(a),r(o))},arguments)},__wbindgen_cast_0000000000000001:function(u,e){let t=Z(u,e,ca);return f(t)},__wbindgen_cast_0000000000000002:function(u,e){let t=Z(u,e,ba);return f(t)},__wbindgen_cast_0000000000000003:function(u,e){let t=Z(u,e,Q4);return f(t)},__wbindgen_cast_0000000000000004:function(u,e){let t=Z(u,e,Y4);return f(t)},__wbindgen_cast_0000000000000005:function(u,e){let t=mn(u,e,X4);return f(t)},__wbindgen_cast_0000000000000006:function(u,e){let t=Z(u,e,ua);return f(t)},__wbindgen_cast_0000000000000007:function(u,e){let t=Z(u,e,ea);return f(t)},__wbindgen_cast_0000000000000008:function(u,e){let t=Z(u,e,ta);return f(t)},__wbindgen_cast_0000000000000009:function(u,e){let t=Z(u,e,_a);return f(t)},__wbindgen_cast_000000000000000a:function(u,e){let t=Z(u,e,na);return f(t)},__wbindgen_cast_000000000000000b:function(u,e){let t=Z(u,e,ra);return f(t)},__wbindgen_cast_000000000000000c:function(u,e){let t=Z(u,e,aa);return f(t)},__wbindgen_cast_000000000000000d:function(u,e){let t=Z(u,e,oa);return f(t)},__wbindgen_cast_000000000000000e:function(u,e){let t=mn(u,e,ia);return f(t)},__wbindgen_cast_000000000000000f:function(u,e){let t=Z(u,e,sa);return f(t)},__wbindgen_cast_0000000000000010:function(u,e){let t=Z(u,e,la);return f(t)},__wbindgen_cast_0000000000000011:function(u,e){let t=Z(u,e,fa);return f(t)},__wbindgen_cast_0000000000000012:function(u,e){let t=Z(u,e,da);return f(t)},__wbindgen_cast_0000000000000013:function(u,e){let t=Z(u,e,K4);return f(t)},__wbindgen_cast_0000000000000014:function(u,e){let t=Z(u,e,Z4);return f(t)},__wbindgen_cast_0000000000000015:function(u){return f(u)},__wbindgen_cast_0000000000000016:function(u,e){let t=U(u,e);return f(t)},__wbindgen_cast_0000000000000017:function(u,e){let t=Ea(u,e);return f(t)},__wbindgen_cast_0000000000000018:function(u,e){let t=Du(u,e);return f(t)},__wbindgen_cast_0000000000000019:function(u,e){let t=pa(u,e);return f(t)},__wbindgen_cast_000000000000001a:function(u,e){let t=Da(u,e);return f(t)},__wbindgen_cast_000000000000001b:function(u,e){let t=Hu(u,e);return f(t)},__wbindgen_cast_000000000000001c:function(u,e){let t=su(u,e);return f(t)},__wbindgen_cast_000000000000001d:function(u,e){let t=E(u,e);return f(t)},__wbindgen_object_clone_ref:function(u){let e=r(u);return f(e)},__wbindgen_object_drop_ref:function(u){W(u)}}}}function K4(u,e){c.wasm_bindgen_af4881a13dc080e9___convert__closures_____invoke_______true_(u,e)}function Z4(u,e){c.wasm_bindgen_af4881a13dc080e9___convert__closures_____invoke_______true__1_(u,e)}function Q4(u,e,t){c.wasm_bindgen_af4881a13dc080e9___convert__closures_____invoke___web_sys_e4d42841df3ad8e4___features__gen_ErrorEvent__ErrorEvent______true_(u,e,f(t))}function Y4(u,e,t){c.wasm_bindgen_af4881a13dc080e9___convert__closures_____invoke___web_sys_e4d42841df3ad8e4___features__gen_CloseEvent__CloseEvent______true_(u,e,f(t))}function X4(u,e,t){c.wasm_bindgen_af4881a13dc080e9___convert__closures_____invoke___web_sys_e4d42841df3ad8e4___features__gen_VideoFrame__VideoFrame______true_(u,e,f(t))}function ua(u,e,t){c.wasm_bindgen_af4881a13dc080e9___convert__closures_____invoke___web_sys_e4d42841df3ad8e4___features__gen_ErrorEvent__ErrorEvent______true__5(u,e,f(t))}function ea(u,e,t){c.wasm_bindgen_af4881a13dc080e9___convert__closures_____invoke___web_sys_e4d42841df3ad8e4___features__gen_CloseEvent__CloseEvent______true__6(u,e,f(t))}function ta(u,e,t){c.wasm_bindgen_af4881a13dc080e9___convert__closures_____invoke___web_sys_e4d42841df3ad8e4___features__gen_ErrorEvent__ErrorEvent______true__7(u,e,f(t))}function na(u,e,t){c.wasm_bindgen_af4881a13dc080e9___convert__closures_____invoke___web_sys_e4d42841df3ad8e4___features__gen_ErrorEvent__ErrorEvent______true__9(u,e,f(t))}function ra(u,e,t){c.wasm_bindgen_af4881a13dc080e9___convert__closures_____invoke___web_sys_e4d42841df3ad8e4___features__gen_CloseEvent__CloseEvent______true__10(u,e,f(t))}function aa(u,e,t){c.wasm_bindgen_af4881a13dc080e9___convert__closures_____invoke___web_sys_e4d42841df3ad8e4___features__gen_ErrorEvent__ErrorEvent______true__11(u,e,f(t))}function oa(u,e,t){c.wasm_bindgen_af4881a13dc080e9___convert__closures_____invoke___web_sys_e4d42841df3ad8e4___features__gen_ErrorEvent__ErrorEvent______true__12(u,e,f(t))}function ia(u,e,t){c.wasm_bindgen_af4881a13dc080e9___convert__closures_____invoke___web_sys_e4d42841df3ad8e4___features__gen_VideoFrame__VideoFrame______true__13(u,e,f(t))}function sa(u,e,t){c.wasm_bindgen_af4881a13dc080e9___convert__closures_____invoke___web_sys_e4d42841df3ad8e4___features__gen_ErrorEvent__ErrorEvent______true__14(u,e,f(t))}function la(u,e,t){c.wasm_bindgen_af4881a13dc080e9___convert__closures_____invoke___web_sys_e4d42841df3ad8e4___features__gen_ErrorEvent__ErrorEvent______true__15(u,e,f(t))}function ca(u,e,t){try{let o=c.__wbindgen_add_to_stack_pointer(-16);c.wasm_bindgen_af4881a13dc080e9___convert__closures_____invoke___wasm_bindgen_af4881a13dc080e9___JsValue__core_db90b2f05f46a713___result__Result_____wasm_bindgen_af4881a13dc080e9___JsError___true_(o,u,e,f(t));var n=D().getInt32(o+0,!0),a=D().getInt32(o+4,!0);if(a)throw W(n)}finally{c.__wbindgen_add_to_stack_pointer(16)}}function _a(u,e,t){try{let o=c.__wbindgen_add_to_stack_pointer(-16);c.wasm_bindgen_af4881a13dc080e9___convert__closures_____invoke___wasm_bindgen_af4881a13dc080e9___sys__JsNullable_wgpu_9e2b935d3b718c40___backend__webgpu__webgpu_sys__gen_GpuError__GpuError___core_db90b2f05f46a713___result__Result_____wasm_bindgen_af4881a13dc080e9___JsError___true_(o,u,e,f(t));var n=D().getInt32(o+0,!0),a=D().getInt32(o+4,!0);if(a)throw W(n)}finally{c.__wbindgen_add_to_stack_pointer(16)}}function fa(u,e,t){try{let o=c.__wbindgen_add_to_stack_pointer(-16);c.wasm_bindgen_af4881a13dc080e9___convert__closures_____invoke___wasm_bindgen_af4881a13dc080e9___sys__JsNullable_wgpu_9e2b935d3b718c40___backend__webgpu__webgpu_sys__gen_GpuError__GpuError___core_db90b2f05f46a713___result__Result_____wasm_bindgen_af4881a13dc080e9___JsError___true__16(o,u,e,f(t));var n=D().getInt32(o+0,!0),a=D().getInt32(o+4,!0);if(a)throw W(n)}finally{c.__wbindgen_add_to_stack_pointer(16)}}function da(u,e,t){try{let o=c.__wbindgen_add_to_stack_pointer(-16);c.wasm_bindgen_af4881a13dc080e9___convert__closures_____invoke___wasm_bindgen_af4881a13dc080e9___sys__JsNullable_wgpu_9e2b935d3b718c40___backend__webgpu__webgpu_sys__gen_GpuError__GpuError___core_db90b2f05f46a713___result__Result_____wasm_bindgen_af4881a13dc080e9___JsError___true__17(o,u,e,f(t));var n=D().getInt32(o+0,!0),a=D().getInt32(o+4,!0);if(a)throw W(n)}finally{c.__wbindgen_add_to_stack_pointer(16)}}function bn(u,e,t,n){c.wasm_bindgen_af4881a13dc080e9___convert__closures_____invoke___js_sys_1de710253e7aa6e5___Function_fn_wasm_bindgen_af4881a13dc080e9___JsValue_____wasm_bindgen_af4881a13dc080e9___sys__Undefined___js_sys_1de710253e7aa6e5___Function_fn_wasm_bindgen_af4881a13dc080e9___JsValue_____wasm_bindgen_af4881a13dc080e9___sys__Undefined_______true_(u,e,f(t),f(n))}function ba(u,e,t){c.wasm_bindgen_af4881a13dc080e9___convert__closures_____invoke___f64______true_(u,e,t)}function f(u){ne===_u.length&&_u.push(_u.length+1);let e=ne;return ne=_u[e],_u[e]=u,e}function z0(u){let e=typeof u;if(e=="number"||e=="boolean"||u==null)return`${u}`;if(e=="string")return`"${u}"`;if(e=="symbol"){let a=u.description;return a==null?"Symbol":`Symbol(${a})`}if(e=="function"){let a=u.name;return typeof a=="string"&&a.length>0?`Function(${a})`:"Function"}if(Array.isArray(u)){let a=u.length,o="[";a>0&&(o+=z0(u[0]));for(let i=1;i<a;i++)o+=", "+z0(u[i]);return o+="]",o}let t=/\[object ([^\]]+)\]/.exec(toString.call(u)),n;if(t&&t.length>1)n=t[1];else return toString.call(u);if(n=="Object")try{return"Object("+JSON.stringify(u)+")"}catch{return"Object"}return u instanceof Error?`${u.name}: ${u.message}
${u.stack}`:n}function ma(u){u<1028||(_u[u]=ne,ne=u)}function U(u,e){return u=u>>>0,xa().subarray(u/4,u/4+e)}function ga(u,e){return u=u>>>0,va().subarray(u/8,u/8+e)}function Ea(u,e){return u=u>>>0,Ca().subarray(u/2,u/2+e)}function Du(u,e){return u=u>>>0,Fa().subarray(u/4,u/4+e)}function pa(u,e){return u=u>>>0,ya().subarray(u/1,u/1+e)}function wa(u,e){u=u>>>0;let t=D(),n=[];for(let a=u;a<u+4*e;a+=4)n.push(W(t.getUint32(a,!0)));return n}function iu(u,e){u=u>>>0;let t=D(),n=[];for(let a=u;a<u+4*e;a+=4)n.push(r(t.getUint32(a,!0)));return n}function Da(u,e){return u=u>>>0,ka().subarray(u/2,u/2+e)}function Hu(u,e){return u=u>>>0,Ba().subarray(u/4,u/4+e)}function su(u,e){return u=u>>>0,Gu().subarray(u/1,u/1+e)}function ha(u,e){return u=u>>>0,Aa().subarray(u/1,u/1+e)}function D(){return(xu===null||xu.buffer.detached===!0||xu.buffer.detached===void 0&&xu.buffer!==c.memory.buffer)&&(xu=new DataView(c.memory.buffer)),xu}function xa(){return(Ju===null||Ju.byteLength===0)&&(Ju=new Float32Array(c.memory.buffer)),Ju}function va(){return(Ku===null||Ku.byteLength===0)&&(Ku=new Float64Array(c.memory.buffer)),Ku}function Ca(){return(Zu===null||Zu.byteLength===0)&&(Zu=new Int16Array(c.memory.buffer)),Zu}function Fa(){return(Qu===null||Qu.byteLength===0)&&(Qu=new Int32Array(c.memory.buffer)),Qu}function ya(){return(Yu===null||Yu.byteLength===0)&&(Yu=new Int8Array(c.memory.buffer)),Yu}function E(u,e){return ja(u>>>0,e)}function ka(){return(Xu===null||Xu.byteLength===0)&&(Xu=new Uint16Array(c.memory.buffer)),Xu}function Ba(){return(ue===null||ue.byteLength===0)&&(ue=new Uint32Array(c.memory.buffer)),ue}function Gu(){return(ee===null||ee.byteLength===0)&&(ee=new Uint8Array(c.memory.buffer)),ee}function Aa(){return(te===null||te.byteLength===0)&&(te=new Uint8ClampedArray(c.memory.buffer)),te}function r(u){return _u[u]}function m(u,e){try{return u.apply(this,e)}catch(t){c.__wbindgen_exn_store(f(t))}}function C(u){return u==null}function mn(u,e,t){let n={a:u,b:e,cnt:1},a=(...o)=>{n.cnt++;try{return t(n.a,n.b,...o)}finally{a._wbg_cb_unref()}};return a._wbg_cb_unref=()=>{--n.cnt===0&&(c.__wbindgen_destroy_closure(n.a,n.b),n.a=0,pe.unregister(n))},pe.register(a,n,n),a}function Z(u,e,t){let n={a:u,b:e,cnt:1},a=(...o)=>{n.cnt++;let i=n.a;n.a=0;try{return t(i,n.b,...o)}finally{n.a=i,a._wbg_cb_unref()}};return a._wbg_cb_unref=()=>{--n.cnt===0&&(c.__wbindgen_destroy_closure(n.a,n.b),n.a=0,pe.unregister(n))},pe.register(a,n,n),a}function I0(u,e){let t=e(u.length*1,1)>>>0;return Gu().set(u,t/1),k=u.length,t}function P0(u,e){let t=e(u.length*4,4)>>>0,n=D();for(let a=0;a<u.length;a++)n.setUint32(t+4*a,f(u[a]),!0);return k=u.length,t}function j(u,e,t){if(t===void 0){let s=re.encode(u),l=e(s.length,1)>>>0;return Gu().subarray(l,l+s.length).set(s),k=s.length,l}let n=u.length,a=e(n,1)>>>0,o=Gu(),i=0;for(;i<n;i++){let s=u.charCodeAt(i);if(s>127)break;o[a+i]=s}if(i!==n){i!==0&&(u=u.slice(i)),a=t(a,n,n=i+u.length*3,1)>>>0;let s=Gu().subarray(a+i,a+n),l=re.encodeInto(u,s);i+=l.written,a=t(a,n,i,1)>>>0}return k=i,a}function W(u){let e=r(u);return ma(u),e}function ja(u,e){return e0+=e,e0>=Nn&&(we=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0}),we.decode(),e0=e),we.decode(Gu().subarray(u,u+e))}function gn(u,e){return Pa=u,c=u.exports,Ia=e,xu=null,Ju=null,Ku=null,Zu=null,Qu=null,Yu=null,Xu=null,ue=null,ee=null,te=null,c.__wbindgen_start(),c}async function Ra(u,e){if(typeof Response=="function"&&u instanceof Response){if(!u.ok)throw new Error(`failed to fetch Wasm: ${u.status} ${u.statusText} fetching '${u.url}'`);if(typeof WebAssembly.instantiateStreaming=="function")try{return await WebAssembly.instantiateStreaming(u,e)}catch(a){if(t(u.type)&&u.headers.get("Content-Type")!=="application/wasm")console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n",a);else throw a}let n=await u.arrayBuffer();return await WebAssembly.instantiate(n,e)}else{let n=await WebAssembly.instantiate(u,e);return n instanceof WebAssembly.Instance?{instance:n,module:u}:n}function t(n){switch(n){case"basic":case"cors":case"default":return!0}return!1}}function Sa(u){if(c!==void 0)return c;u!==void 0&&(Object.getPrototypeOf(u)===Object.prototype?{module:u}=u:console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));let e=dn();u instanceof WebAssembly.Module||(u=new WebAssembly.Module(u));let t=new WebAssembly.Instance(u,e);return gn(t,u)}async function za(u){if(c!==void 0)return c;u!==void 0&&(Object.getPrototypeOf(u)===Object.prototype?{module_or_path:u}=u:console.warn("using deprecated parameters for the initialization function; pass a single object instead"));let e=dn();(typeof u=="string"||typeof Request=="function"&&u instanceof Request||typeof URL=="function"&&u instanceof URL)&&(u=fetch(u));let{instance:t,module:n}=await Ra(await u,e);return gn(t,n)}var T0,M0,O0,Ee,He,Ge,En,pn,W0,wn,Dn,Je,hn,q0,xn,vn,Cn,Fn,Ke,yn,L0,kn,Ze,Qe,Bn,An,jn,Rn,Sn,Ye,zn,Xe,$0,In,hu,Pn,u0,Tn,Mn,On,Wn,qn,Ln,$n,Un,U0,N0,V0,pe,xu,Ju,Ku,Zu,Qu,Yu,Xu,ue,ee,te,_u,ne,we,Nn,e0,re,k,Ia,Pa,c,Ta=fe(()=>{"use strict";h(),Rt(),T0=class{__destroy_into_raw(){let u=this.__wbg_ptr;return this.__wbg_ptr=0,Ln.unregister(this),u}free(){let u=this.__destroy_into_raw();c.__wbg_intounderlyingbytesource_free(u,0)}get autoAllocateChunkSize(){return c.intounderlyingbytesource_autoAllocateChunkSize(this.__wbg_ptr)>>>0}cancel(){let u=this.__destroy_into_raw();c.intounderlyingbytesource_cancel(u)}pull(u){let e=c.intounderlyingbytesource_pull(this.__wbg_ptr,f(u));return W(e)}start(u){c.intounderlyingbytesource_start(this.__wbg_ptr,f(u))}get type(){let u=c.intounderlyingbytesource_type(this.__wbg_ptr);return On[u]}},Symbol.dispose&&(T0.prototype[Symbol.dispose]=T0.prototype.free),M0=class{__destroy_into_raw(){let u=this.__wbg_ptr;return this.__wbg_ptr=0,$n.unregister(this),u}free(){let u=this.__destroy_into_raw();c.__wbg_intounderlyingsink_free(u,0)}abort(u){let e=this.__destroy_into_raw(),t=c.intounderlyingsink_abort(e,f(u));return W(t)}close(){let u=this.__destroy_into_raw(),e=c.intounderlyingsink_close(u);return W(e)}write(u){let e=c.intounderlyingsink_write(this.__wbg_ptr,f(u));return W(e)}},Symbol.dispose&&(M0.prototype[Symbol.dispose]=M0.prototype.free),O0=class{__destroy_into_raw(){let u=this.__wbg_ptr;return this.__wbg_ptr=0,Un.unregister(this),u}free(){let u=this.__destroy_into_raw();c.__wbg_intounderlyingsource_free(u,0)}cancel(){let u=this.__destroy_into_raw();c.intounderlyingsource_cancel(u)}pull(u){let e=c.intounderlyingsource_pull(this.__wbg_ptr,f(u));return W(e)}},Symbol.dispose&&(O0.prototype[Symbol.dispose]=O0.prototype.free),Ee=class Sr{static __wrap(e){let t=Object.create(Sr.prototype);return t.__wbg_ptr=e,U0.register(t,t.__wbg_ptr,t),t}__destroy_into_raw(){let e=this.__wbg_ptr;return this.__wbg_ptr=0,U0.unregister(this),e}free(){let e=this.__destroy_into_raw();c.__wbg_rufflehandle_free(e,0)}audio_context(){let e=c.rufflehandle_audio_context(this.__wbg_ptr);return W(e)}call_exposed_callback(e,t){let n=j(e,c.__wbindgen_malloc,c.__wbindgen_realloc),a=k,o=P0(t,c.__wbindgen_malloc),i=k,s=c.rufflehandle_call_exposed_callback(this.__wbg_ptr,n,a,o,i);return W(s)}clear_custom_menu_items(){c.rufflehandle_clear_custom_menu_items(this.__wbg_ptr)}destroy(){c.rufflehandle_destroy(this.__wbg_ptr)}enable_background_tick_mode(){c.rufflehandle_enable_background_tick_mode(this.__wbg_ptr)}has_focus(){return c.rufflehandle_has_focus(this.__wbg_ptr)!==0}is_playing(){return c.rufflehandle_is_playing(this.__wbg_ptr)!==0}static is_wasm_simd_used(){return c.rufflehandle_is_wasm_simd_used()!==0}load_data(e,t,n){try{let i=c.__wbindgen_add_to_stack_pointer(-16),s=j(n,c.__wbindgen_malloc,c.__wbindgen_realloc),l=k;c.rufflehandle_load_data(i,this.__wbg_ptr,f(e),f(t),s,l);var a=D().getInt32(i+0,!0),o=D().getInt32(i+4,!0);if(o)throw W(a)}finally{c.__wbindgen_add_to_stack_pointer(16)}}pause(){c.rufflehandle_pause(this.__wbg_ptr)}play(){c.rufflehandle_play(this.__wbg_ptr)}prepare_context_menu(){let e=c.rufflehandle_prepare_context_menu(this.__wbg_ptr);return W(e)}renderer_debug_info(){let e=c.rufflehandle_renderer_debug_info(this.__wbg_ptr);return W(e)}renderer_name(){let e=c.rufflehandle_renderer_name(this.__wbg_ptr);return W(e)}restart_animation_loop(){c.rufflehandle_restart_animation_loop(this.__wbg_ptr)}run_context_menu_callback(e){let t=c.rufflehandle_run_context_menu_callback(this.__wbg_ptr,e);return W(t)}set_fullscreen(e){c.rufflehandle_set_fullscreen(this.__wbg_ptr,e)}set_trace_observer(e){c.rufflehandle_set_trace_observer(this.__wbg_ptr,f(e))}set_volume(e){c.rufflehandle_set_volume(this.__wbg_ptr,e)}stream_from(e,t){try{let o=c.__wbindgen_add_to_stack_pointer(-16),i=j(e,c.__wbindgen_malloc,c.__wbindgen_realloc),s=k;c.rufflehandle_stream_from(o,this.__wbg_ptr,i,s,f(t));var n=D().getInt32(o+0,!0),a=D().getInt32(o+4,!0);if(a)throw W(n)}finally{c.__wbindgen_add_to_stack_pointer(16)}}tick_for_background(e){c.rufflehandle_tick_for_background(this.__wbg_ptr,e)}volume(){return c.rufflehandle_volume(this.__wbg_ptr)}},Symbol.dispose&&(Ee.prototype[Symbol.dispose]=Ee.prototype.free),He=class{toJSON(){return{}}toString(){return JSON.stringify(this)}__destroy_into_raw(){let u=this.__wbg_ptr;return this.__wbg_ptr=0,N0.unregister(this),u}free(){let u=this.__destroy_into_raw();c.__wbg_ruffleinstancebuilder_free(u,0)}addFont(u,e){let t=j(u,c.__wbindgen_malloc,c.__wbindgen_realloc),n=k,a=I0(e,c.__wbindgen_malloc),o=k;c.ruffleinstancebuilder_addFont(this.__wbg_ptr,t,n,a,o)}addGamepadButtonMapping(u,e){let t=j(u,c.__wbindgen_malloc,c.__wbindgen_realloc),n=k;c.ruffleinstancebuilder_addGamepadButtonMapping(this.__wbg_ptr,t,n,e)}addSocketProxy(u,e,t){let n=j(u,c.__wbindgen_malloc,c.__wbindgen_realloc),a=k,o=j(t,c.__wbindgen_malloc,c.__wbindgen_realloc),i=k;c.ruffleinstancebuilder_addSocketProxy(this.__wbg_ptr,n,a,e,o,i)}addUrlRewriteRule(u,e){let t=j(e,c.__wbindgen_malloc,c.__wbindgen_realloc),n=k;c.ruffleinstancebuilder_addUrlRewriteRule(this.__wbg_ptr,f(u),t,n)}build(u,e){let t=c.ruffleinstancebuilder_build(this.__wbg_ptr,f(u),f(e));return W(t)}constructor(){let u=c.ruffleinstancebuilder_new();return this.__wbg_ptr=u,N0.register(this,this.__wbg_ptr,this),this}setAllowFullscreen(u){c.ruffleinstancebuilder_setAllowFullscreen(this.__wbg_ptr,u)}setAllowNetworking(u){let e=j(u,c.__wbindgen_malloc,c.__wbindgen_realloc),t=k;c.ruffleinstancebuilder_setAllowNetworking(this.__wbg_ptr,e,t)}setAllowScriptAccess(u){c.ruffleinstancebuilder_setAllowScriptAccess(this.__wbg_ptr,u)}setBackgroundColor(u){c.ruffleinstancebuilder_setBackgroundColor(this.__wbg_ptr,C(u)?Number.MAX_SAFE_INTEGER:u>>>0)}setBaseUrl(u){var e=C(u)?0:j(u,c.__wbindgen_malloc,c.__wbindgen_realloc),t=k;c.ruffleinstancebuilder_setBaseUrl(this.__wbg_ptr,e,t)}setCompatibilityRules(u){c.ruffleinstancebuilder_setCompatibilityRules(this.__wbg_ptr,u)}setCredentialAllowList(u){let e=P0(u,c.__wbindgen_malloc),t=k;c.ruffleinstancebuilder_setCredentialAllowList(this.__wbg_ptr,e,t)}setDefaultFont(u,e){let t=j(u,c.__wbindgen_malloc,c.__wbindgen_realloc),n=k,a=P0(e,c.__wbindgen_malloc),o=k;c.ruffleinstancebuilder_setDefaultFont(this.__wbg_ptr,t,n,a,o)}setDeviceFontRenderer(u){let e=j(u,c.__wbindgen_malloc,c.__wbindgen_realloc),t=k;c.ruffleinstancebuilder_setDeviceFontRenderer(this.__wbg_ptr,e,t)}setForceAlign(u){c.ruffleinstancebuilder_setForceAlign(this.__wbg_ptr,u)}setForceScale(u){c.ruffleinstancebuilder_setForceScale(this.__wbg_ptr,u)}setFrameRate(u){c.ruffleinstancebuilder_setFrameRate(this.__wbg_ptr,!C(u),C(u)?0:u)}setLetterbox(u){let e=j(u,c.__wbindgen_malloc,c.__wbindgen_realloc),t=k;c.ruffleinstancebuilder_setLetterbox(this.__wbg_ptr,e,t)}setLogLevel(u){let e=j(u,c.__wbindgen_malloc,c.__wbindgen_realloc),t=k;c.ruffleinstancebuilder_setLogLevel(this.__wbg_ptr,e,t)}setMaxExecutionDuration(u){c.ruffleinstancebuilder_setMaxExecutionDuration(this.__wbg_ptr,u)}setOpenUrlMode(u){let e=j(u,c.__wbindgen_malloc,c.__wbindgen_realloc),t=k;c.ruffleinstancebuilder_setOpenUrlMode(this.__wbg_ptr,e,t)}setPlayerRuntime(u){let e=j(u,c.__wbindgen_malloc,c.__wbindgen_realloc),t=k;c.ruffleinstancebuilder_setPlayerRuntime(this.__wbg_ptr,e,t)}setPlayerVersion(u){c.ruffleinstancebuilder_setPlayerVersion(this.__wbg_ptr,C(u)?16777215:u)}setPreferredRenderer(u){var e=C(u)?0:j(u,c.__wbindgen_malloc,c.__wbindgen_realloc),t=k;c.ruffleinstancebuilder_setPreferredRenderer(this.__wbg_ptr,e,t)}setQuality(u){let e=j(u,c.__wbindgen_malloc,c.__wbindgen_realloc),t=k;c.ruffleinstancebuilder_setQuality(this.__wbg_ptr,e,t)}setScale(u){let e=j(u,c.__wbindgen_malloc,c.__wbindgen_realloc),t=k;c.ruffleinstancebuilder_setScale(this.__wbg_ptr,e,t)}setScrollingBehavior(u){let e=j(u,c.__wbindgen_malloc,c.__wbindgen_realloc),t=k;c.ruffleinstancebuilder_setScrollingBehavior(this.__wbg_ptr,e,t)}setShowMenu(u){c.ruffleinstancebuilder_setShowMenu(this.__wbg_ptr,u)}setStageAlign(u){let e=j(u,c.__wbindgen_malloc,c.__wbindgen_realloc),t=k;c.ruffleinstancebuilder_setStageAlign(this.__wbg_ptr,e,t)}setUpgradeToHttps(u){c.ruffleinstancebuilder_setUpgradeToHttps(this.__wbg_ptr,u)}setVolume(u){c.ruffleinstancebuilder_setVolume(this.__wbg_ptr,u)}setWmode(u){var e=C(u)?0:j(u,c.__wbindgen_malloc,c.__wbindgen_realloc),t=k;c.ruffleinstancebuilder_setWmode(this.__wbg_ptr,e,t)}},Symbol.dispose&&(He.prototype[Symbol.dispose]=He.prototype.free),Ge=class{__destroy_into_raw(){let u=this.__wbg_ptr;return this.__wbg_ptr=0,V0.unregister(this),u}free(){let u=this.__destroy_into_raw();c.__wbg_zipwriter_free(u,0)}addFile(u,e){let t=j(u,c.__wbindgen_malloc,c.__wbindgen_realloc),n=k,a=I0(e,c.__wbindgen_malloc),o=k;c.zipwriter_addFile(this.__wbg_ptr,t,n,a,o)}constructor(){let u=c.zipwriter_new();return this.__wbg_ptr=u,V0.register(this,this.__wbg_ptr,this),this}save(){try{let o=c.__wbindgen_add_to_stack_pointer(-16);c.zipwriter_save(o,this.__wbg_ptr);var u=D().getInt32(o+0,!0),e=D().getInt32(o+4,!0),t=D().getInt32(o+8,!0),n=D().getInt32(o+12,!0);if(n)throw W(t);var a=su(u,e).slice();return c.__wbindgen_free(u,e*1,1),a}finally{c.__wbindgen_add_to_stack_pointer(16)}}},Symbol.dispose&&(Ge.prototype[Symbol.dispose]=Ge.prototype.free),En=typeof AudioContext<"u"?AudioContext:typeof webkitAudioContext<"u"?webkitAudioContext:void 0,pn=["blob","arraybuffer"],W0=["nonzero","evenodd"],wn=["unconfigured","configured","closed"],Dn=["key","delta"],Je=["clamp-to-edge","repeat","mirror-repeat"],hn=["auto"],q0=["zero","one","src","one-minus-src","src-alpha","one-minus-src-alpha","dst","one-minus-dst","dst-alpha","one-minus-dst-alpha","src-alpha-saturated","constant","one-minus-constant","src1","one-minus-src1","src1-alpha","one-minus-src1-alpha"],xn=["add","subtract","reverse-subtract","min","max"],vn=["uniform","storage","read-only-storage"],Cn=["opaque","premultiplied"],Fn=["standard","extended"],Ke=["never","less","equal","less-equal","greater","not-equal","greater-equal","always"],yn=["none","front","back"],L0=["nearest","linear"],kn=["ccw","cw"],Ze=["uint16","uint32"],Qe=["load","clear"],Bn=["nearest","linear"],An=["low-power","high-performance"],jn=["point-list","line-list","line-strip","triangle-list","triangle-strip"],Rn=["occlusion","timestamp"],Sn=["filtering","non-filtering","comparison"],Ye=["keep","zero","replace","invert","increment-clamp","decrement-clamp","increment-wrap","decrement-wrap"],zn=["write-only","read-only","read-write"],Xe=["store","discard"],$0=["all","stencil-only","depth-only"],In=["1d","2d","3d"],hu=["r8unorm","r8snorm","r8uint","r8sint","r16unorm","r16snorm","r16uint","r16sint","r16float","rg8unorm","rg8snorm","rg8uint","rg8sint","r32uint","r32sint","r32float","rg16unorm","rg16snorm","rg16uint","rg16sint","rg16float","rgba8unorm","rgba8unorm-srgb","rgba8snorm","rgba8uint","rgba8sint","bgra8unorm","bgra8unorm-srgb","rgb9e5ufloat","rgb10a2uint","rgb10a2unorm","rg11b10ufloat","rg32uint","rg32sint","rg32float","rgba16unorm","rgba16snorm","rgba16uint","rgba16sint","rgba16float","rgba32uint","rgba32sint","rgba32float","stencil8","depth16unorm","depth24plus","depth24plus-stencil8","depth32float","depth32float-stencil8","bc1-rgba-unorm","bc1-rgba-unorm-srgb","bc2-rgba-unorm","bc2-rgba-unorm-srgb","bc3-rgba-unorm","bc3-rgba-unorm-srgb","bc4-r-unorm","bc4-r-snorm","bc5-rg-unorm","bc5-rg-snorm","bc6h-rgb-ufloat","bc6h-rgb-float","bc7-rgba-unorm","bc7-rgba-unorm-srgb","etc2-rgb8unorm","etc2-rgb8unorm-srgb","etc2-rgb8a1unorm","etc2-rgb8a1unorm-srgb","etc2-rgba8unorm","etc2-rgba8unorm-srgb","eac-r11unorm","eac-r11snorm","eac-rg11unorm","eac-rg11snorm","astc-4x4-unorm","astc-4x4-unorm-srgb","astc-5x4-unorm","astc-5x4-unorm-srgb","astc-5x5-unorm","astc-5x5-unorm-srgb","astc-6x5-unorm","astc-6x5-unorm-srgb","astc-6x6-unorm","astc-6x6-unorm-srgb","astc-8x5-unorm","astc-8x5-unorm-srgb","astc-8x6-unorm","astc-8x6-unorm-srgb","astc-8x8-unorm","astc-8x8-unorm-srgb","astc-10x5-unorm","astc-10x5-unorm-srgb","astc-10x6-unorm","astc-10x6-unorm-srgb","astc-10x8-unorm","astc-10x8-unorm-srgb","astc-10x10-unorm","astc-10x10-unorm-srgb","astc-12x10-unorm","astc-12x10-unorm-srgb","astc-12x12-unorm","astc-12x12-unorm-srgb"],Pn=["float","unfilterable-float","depth","sint","uint"],u0=["1d","2d","2d-array","cube","cube-array","3d"],Tn=["uint8","uint8x2","uint8x4","sint8","sint8x2","sint8x4","unorm8","unorm8x2","unorm8x4","snorm8","snorm8x2","snorm8x4","uint16","uint16x2","uint16x4","sint16","sint16x2","sint16x4","unorm16","unorm16x2","unorm16x4","snorm16","snorm16x2","snorm16x4","float16","float16x2","float16x4","float32","float32x2","float32x3","float32x4","uint32","uint32x2","uint32x3","uint32x4","sint32","sint32x2","sint32x3","sint32x4","unorm10-10-10-2","unorm8x4-bgra"],Mn=["vertex","instance"],On=["bytes"],Wn=["omit","same-origin","include"],qn=["I420","I420P10","I420P12","I420A","I420AP10","I420AP12","I422","I422P10","I422P12","I422A","I422AP10","I422AP12","I444","I444P10","I444P12","I444A","I444AP10","I444AP12","NV12","RGBA","RGBX","BGRA","BGRX"],Ln=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(u=>c.__wbg_intounderlyingbytesource_free(u,1)),$n=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(u=>c.__wbg_intounderlyingsink_free(u,1)),Un=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(u=>c.__wbg_intounderlyingsource_free(u,1)),U0=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(u=>c.__wbg_rufflehandle_free(u,1)),N0=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(u=>c.__wbg_ruffleinstancebuilder_free(u,1)),V0=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(u=>c.__wbg_zipwriter_free(u,1)),pe=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(u=>c.__wbindgen_destroy_closure(u.a,u.b)),xu=null,Ju=null,Ku=null,Zu=null,Qu=null,Yu=null,Xu=null,ue=null,ee=null,te=null,_u=new Array(1024).fill(void 0),_u.push(void 0,null,!0,!1),ne=_u.length,we=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0}),we.decode(),Nn=2146435072,e0=0,re=new TextEncoder,"encodeInto"in re||(re.encodeInto=function(u,e){let t=re.encode(u);return e.set(t),{read:u.length,written:t.length}}),k=0});h(),h();var Vn={};w0(Vn,{PublicAPI:()=>H0,installRuffle:()=>Bi}),h(),h(),h();var t0=class zr{constructor(e,t,n,a,o){this.major=e,this.minor=t,this.patch=n,this.prIdent=a,this.buildIdent=o}static fromSemver(e){let t=e.split("+"),n=t[0].split("-"),a=n[0].split("."),o=parseInt(a[0],10),i=0,s=0,l=null,d=null;return a[1]!==void 0&&(i=parseInt(a[1],10)),a[2]!==void 0&&(s=parseInt(a[2],10)),n[1]!==void 0&&(l=n[1].split(".")),t[1]!==void 0&&(d=t[1].split(".")),new zr(o,i,s,l,d)}isCompatibleWith(e){return this.major!==0&&this.major===e.major||this.major===0&&e.major===0&&this.minor!==0&&this.minor===e.minor||this.major===0&&e.major===0&&this.minor===0&&e.minor===0&&this.patch!==0&&this.patch===e.patch}hasPrecedenceOver(e){if(this.major>e.major)return!0;if(this.major<e.major)return!1;if(this.minor>e.minor)return!0;if(this.minor<e.minor)return!1;if(this.patch>e.patch)return!0;if(this.patch<e.patch)return!1;if(this.prIdent===null&&e.prIdent!==null)return!0;if(this.prIdent!==null&&e.prIdent===null)return!1;if(this.prIdent!==null&&e.prIdent!==null){let t=/^[0-9]*$/;for(let n=0;n<this.prIdent.length&&n<e.prIdent.length;n+=1){let a=t.test(e.prIdent[n]),o=t.test(this.prIdent[n]);if(!o&&a)return!0;if(o&&a){let i=parseInt(this.prIdent[n],10),s=parseInt(e.prIdent[n],10);if(i>s)return!0;if(i<s)return!1}else{if(o&&!a)return!1;if(!o&&!a){if(this.prIdent[n]>e.prIdent[n])return!0;if(this.prIdent[n]<e.prIdent[n])return!1}}}if(this.prIdent.length>e.prIdent.length)return!0;if(this.prIdent.length<e.prIdent.length)return!1}if(this.buildIdent!==null&&e.buildIdent===null)return!0;if(this.buildIdent===null&&e.buildIdent!==null)return!1;if(this.buildIdent!==null&&e.buildIdent!==null){let t=/^[0-9]*$/;for(let n=0;n<this.buildIdent.length&&n<e.buildIdent.length;n+=1){let a=t.test(this.buildIdent[n]),o=t.test(e.buildIdent[n]);if(!a&&o)return!0;if(a&&o){let i=parseInt(this.buildIdent[n],10),s=parseInt(e.buildIdent[n],10);if(i>s)return!0;if(i<s)return!1}else{if(a&&!o)return!1;if(!a&&!o){if(this.buildIdent[n]>e.buildIdent[n])return!0;if(this.buildIdent[n]<e.buildIdent[n])return!1}}}return this.buildIdent.length>e.buildIdent.length}return!1}isEqual(e){return this.major===e.major&&this.minor===e.minor&&this.patch===e.patch}isStableOrCompatiblePrerelease(e){return e.prIdent===null?!0:this.major===e.major&&this.minor===e.minor&&this.patch===e.patch}};h();var Ma=class Ir{constructor(e){this.requirements=e}satisfiedBy(e){for(let t of this.requirements){let n=!0;for(let{comparator:a,version:o}of t)n=n&&o.isStableOrCompatiblePrerelease(e),a===""||a==="="?n=n&&o.isEqual(e):a===">"?n=n&&e.hasPrecedenceOver(o):a===">="?n=n&&(e.hasPrecedenceOver(o)||o.isEqual(e)):a==="<"?n=n&&o.hasPrecedenceOver(e):a==="<="?n=n&&(o.hasPrecedenceOver(e)||o.isEqual(e)):a==="^"&&(n=n&&o.isCompatibleWith(e));if(n)return!0}return!1}static fromRequirementString(e){let t=e.split(" "),n=[],a=[];for(let o of t)if(o==="||")n.length>0&&(a.push(n),n=[]);else if(o.length>0){let i=/[0-9]/.exec(o);if(i){let s=o.slice(0,i.index).trim(),l=t0.fromSemver(o.slice(i.index).trim());n.push({comparator:s,version:l})}}return n.length>0&&a.push(n),new Ir(a)}},H0=class{constructor(u){this.sources=u?.sources||{},this.config=u?.config||{},this.invoked=u?.invoked||!1,this.newestName=u?.newestName||null,u?.superseded?.(),document.readyState==="loading"?document.addEventListener("readystatechange",this.init.bind(this)):window.setTimeout(this.init.bind(this),0)}get version(){return"0.1.0"}newestSourceName(){let u=null,e=t0.fromSemver("0.0.0");for(let t in this.sources)if(Object.prototype.hasOwnProperty.call(this.sources,t)){let n=t0.fromSemver(this.sources[t].version);n.hasPrecedenceOver(e)&&(u=t,e=n)}return u}init(){if(!this.invoked){if(this.invoked=!0,this.newestName=this.newestSourceName(),this.newestName===null)throw new Error("No registered Ruffle source!");("polyfills"in this.config?this.config.polyfills:!0)!==!1&&this.sources[this.newestName].polyfill()}}newest(){let u=this.newestSourceName();return u!==null?this.sources[u]:null}satisfying(u){let e=Ma.fromRequirementString(u),t=null;for(let n in this.sources)if(Object.prototype.hasOwnProperty.call(this.sources,n)){let a=t0.fromSemver(this.sources[n].version);e.satisfiedBy(a)&&(t=this.sources[n])}return t}localCompatible(){return this.sources.local!==void 0?this.satisfying("^"+this.sources.local.version):this.newest()}local(){return this.sources.local!==void 0?this.satisfying("="+this.sources.local.version):this.newest()}superseded(){this.invoked=!0}};h(),h(),h();var ru={versionNumber:"0.8.0",versionName:"0.8.0",versionChannel:"stable",buildDate:"2026-11-19T21:19:24.863Z",commitHash:"cd4cb8f45f144d5a9209f496ee09b60ad136b5b3"};h(),h(),h(),h();var ae;(function(u){u[u.HaveNothing=0]="HaveNothing",u[u.Loading=1]="Loading",u[u.Loaded=2]="Loaded"})(ae||(ae={})),h();var N=eu(X(),1);h(),h();var De;(function(u){u.On="on",u.Off="off",u.Auto="auto"})(De||(De={}));var G0;(function(u){u.Off="off",u.Fullscreen="fullscreen",u.On="on"})(G0||(G0={}));var n0;(function(u){u.Visible="visible",u.Hidden="hidden"})(n0||(n0={}));var J0;(function(u){u.Error="error",u.Warn="warn",u.Info="info",u.Debug="debug",u.Trace="trace"})(J0||(J0={}));var r0;(function(u){u.Window="window",u.Opaque="opaque",u.Transparent="transparent",u.Direct="direct",u.Gpu="gpu"})(r0||(r0={}));var a0;(function(u){u.WebGpu="webgpu",u.WgpuWebgl="wgpu-webgl",u.Webgl="webgl",u.Canvas="canvas"})(a0||(a0={}));var oe;(function(u){u.On="on",u.RightClickOnly="rightClickOnly",u.Off="off"})(oe||(oe={}));var K0;(function(u){u.AIR="air",u.FlashPlayer="flashPlayer"})(K0||(K0={}));var Z0;(function(u){u.Allow="allow",u.Confirm="confirm",u.Deny="deny"})(Z0||(Z0={}));var Q0;(function(u){u.All="all",u.Internal="internal",u.None="none"})(Q0||(Q0={}));var Y0;(function(u){u.Always="always",u.Never="never",u.Smart="smart"})(Y0||(Y0={}));var X0;(function(u){u.Embedded="embedded",u.Canvas="canvas"})(X0||(X0={}));var ie;(function(u){u.None="none",u.MainThread="mainThread"})(ie||(ie={}));var Hn;(function(u){u.South="south",u.East="east",u.North="north",u.West="west",u.LeftTrigger="left-trigger",u.LeftTrigger2="left-trigger-2",u.RightTrigger="right-trigger",u.RightTrigger2="right-trigger-2",u.Select="select",u.Start="start",u.DPadUp="dpad-up",u.DPadDown="dpad-down",u.DPadLeft="dpad-left",u.DPadRight="dpad-right"})(Hn||(Hn={}));var Oa={allowScriptAccess:!1,parameters:{},autoplay:De.Auto,backgroundColor:null,letterbox:G0.Fullscreen,unmuteOverlay:n0.Visible,upgradeToHttps:!0,compatibilityRules:!0,favorFlash:!0,warnOnUnsupportedContent:!0,logLevel:J0.Error,showSwfDownload:!1,contextMenu:oe.On,preloader:!0,splashScreen:!0,maxExecutionDuration:15,base:null,menu:!0,allowFullscreen:!1,salign:"",fullScreenAspectRatio:"",forceAlign:!1,quality:null,scale:"showAll",forceScale:!1,frameRate:null,wmode:r0.Window,publicPath:null,polyfills:!0,playerVersion:null,preferredRenderer:null,openUrlMode:Z0.Allow,allowNetworking:Q0.All,openInNewTab:null,socketProxy:[],fontSources:[],defaultFonts:{},credentialAllowList:[],playerRuntime:K0.FlashPlayer,gamepadButtonMapping:{},urlRewriteRules:[],scrollingBehavior:Y0.Smart,deviceFontRenderer:X0.Embedded,backgroundExecutionMode:ie.MainThread};h();var fu=eu(X(),1);h();var Wa=eu(X(),1),qa=`:host{all:initial;pointer-events:inherit;--ruffle-blue:#37528c;--ruffle-blue-dark:#253559;--ruffle-orange:#ffad33;--modal-background:#fafafa;--modal-foreground-rgb:0, 0, 0;--modal-foreground-filter:none;display:inline-block;font-family:Arial,sans-serif;height:400px;letter-spacing:.4px;position:relative;touch-action:none;-webkit-user-select:none;-moz-user-select:none;user-select:none;width:550px;-webkit-tap-highlight-color:transparent}:host  (:-webkit-full-screen) {display:block;height:100%!important;width:100%!important}.hidden{display:none!important}#container,#message-overlay,#panic,#play-button,#splash-screen,#unmute-overlay,#unmute-overlay .background{bottom:0;left:0;position:absolute;right:0;top:0}#container{outline:none;overflow:hidden}#container canvas{height:100%;width:100%}#play-button,#unmute-overlay{cursor:pointer;display:none}#unmute-overlay .background{background:#000;opacity:.7}#play-button .icon,#unmute-overlay .icon{height:50%;left:50%;max-height:384px;max-width:384px;opacity:.8;position:absolute;top:50%;transform:translate(-50%,-50%);width:50%}#play-button:hover .icon,#unmute-overlay:hover .icon{opacity:1}#unmute-overlay-svg{overflow:visible;scale:.8}#panic{align-items:center;background:linear-gradient(180deg,#fd3a40,#fda138);color:#fff;display:flex;flex-flow:column;font-size:15px;gap:8px;justify-content:center;overflow:auto;padding:16px;text-align:center}#panic a{color:#fff;text-underline-offset:2px}#panic-title{font-size:30px;font-weight:700;letter-spacing:-.5px}#panic-body{max-width:480px;opacity:.85;width:100%}#panic-details-modal{align-items:center;background:#0008;bottom:0;box-sizing:border-box;display:flex;justify-content:center;left:0;padding:8px;position:absolute;right:0;top:0;z-index:1}#panic-details-content{background-color:var(--modal-background);border-radius:12px;box-shadow:0 2px 6px #0008;box-sizing:border-box;color:rgb(var(--modal-foreground-rgb));height:80%;max-width:720px;overflow:hidden;padding:44px 12px 12px;position:relative;width:100%}#panic-details-content .panic-copy-button{background-image:url('data:image/svg+xml;charset=utf-8,<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 -960 960 960"><path d="M360-240q-33 0-56.5-23.5T280-320v-480q0-33 23.5-56.5T360-880h360q33 0 56.5 23.5T800-800v480q0 33-23.5 56.5T720-240zm0-80h360v-480H360zM200-80q-33 0-56.5-23.5T120-160v-560h80v560h440v80zm160-240v-480z"/></svg>');border-radius:4px;cursor:pointer;filter:var(--modal-foreground-filter);height:16px;opacity:.6;position:absolute;right:40px;top:14px;transition:opacity .15s,background-image;width:16px}:is(#panic-details-content .panic-copy-button):hover{opacity:1}.copied:is(#panic-details-content .panic-copy-button){background-image:url('data:image/svg+xml;charset=utf-8,<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="%2322c55e" viewBox="0 -960 960 960"><path d="M382-240 154-468l57-57 171 171 367-367 57 57z"/></svg>');cursor:default;filter:none;opacity:1;pointer-events:none}#panic-details-content textarea{background:rgb(var(--modal-foreground-rgb),.07);border:none;border-radius:8px;box-sizing:border-box;color:rgb(var(--modal-foreground-rgb));font-family:monospace;font-size:12px;height:100%;outline:none;padding:10px;resize:none;width:100%}#panic-details-content textarea::-webkit-scrollbar{width:6px}#panic-details-content textarea::-webkit-scrollbar-thumb{background:rgb(var(--modal-foreground-rgb),.25);border-radius:3px}#panic-details-content textarea::-webkit-scrollbar-track{background:transparent}#message-overlay{align-items:center;background:var(--ruffle-blue);color:var(--ruffle-orange);display:flex;justify-content:center;opacity:1;overflow:auto;z-index:2}#message-overlay .message{font-size:20px;max-height:100%;max-width:100%;padding:5%;text-align:center}#message-overlay p{margin:.5em 0}#message-overlay .message div{-moz-column-gap:1em;column-gap:1em;display:flex;flex-wrap:wrap;justify-content:center}#message-overlay a,#message-overlay button{background:var(--ruffle-blue);border:2px solid var(--ruffle-orange);border-radius:8px;color:var(--ruffle-orange);cursor:pointer;font-family:inherit;font-size:16px;font-weight:700;margin:8px 0;padding:10px 16px;text-decoration:none;transition:background .15s}#panic ul{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;list-style-type:none;margin:0;padding:0}:is(#panic ul) li a{background:transparent;border:1px solid hsla(0,0%,100%,.7);border-radius:8px;color:#fff;display:inline-block;font-family:inherit;font-size:13px;font-weight:700;padding:8px 16px;text-decoration:none;transition:background .15s}:is(:is(#panic ul) li a):hover{background:hsla(0,0%,100%,.2)}#message-overlay a:hover,#message-overlay button:hover{background:#ffffff4c}#context-menu-overlay,.modal{height:100%;position:absolute;width:100%;z-index:1}#context-menu{background-color:var(--modal-background);border-radius:8px;box-shadow:0 0 16px #0006;color:rgb(var(--modal-foreground-rgb));font-size:14px;list-style:none;margin:0;overflow:hidden;padding:5px 0;position:absolute;text-align:start;white-space:nowrap}#context-menu .menu-item{padding:7px 12px}#context-menu.has-checkmarks .menu-item{padding-inline-start:32px;position:relative}#context-menu.has-checkmarks .menu-item.checked:before{background-image:url('data:image/svg+xml;charset=utf-8,<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 -960 960 960"><path d="M382-240 154-468l57-57 171 171 367-367 57 57z"/></svg>');background-repeat:no-repeat;background-size:contain;content:"";filter:var(--modal-foreground-filter);height:16px;inset-inline-start:8px;position:absolute;top:50%;transform:translateY(-50%);width:16px}#context-menu .menu-item.disabled{color:rgb(var(--modal-foreground-rgb),.5);cursor:default}#context-menu .menu-item:not(.disabled):hover{background-color:rgb(var(--modal-foreground-rgb),.15)}#context-menu .menu-separator hr{border:none;border-bottom:1px solid rgb(var(--modal-foreground-rgb),.2);margin:4px 0}#splash-screen{align-items:center;background:var(--splash-screen-background,var(--preloader-background,var(--ruffle-blue)));display:flex;flex-direction:column;justify-content:center}.loadbar{background:var(--ruffle-blue-dark);height:20%;max-height:10px;max-width:316px;width:100%}.loadbar-inner{background:var(--ruffle-orange);height:100%;max-width:100%;width:0}.logo{display:var(--logo-display,block);max-height:150px;max-width:380px}.loading-animation{aspect-ratio:1;margin-bottom:2%;max-height:28px;max-width:28px;width:10%}.spinner{animation:a 1.5s linear infinite;stroke:var(--ruffle-orange);stroke-dasharray:180;stroke-dashoffset:135;transform-origin:50% 50%}@keyframes a{to{transform:rotate(1turn)}}#virtual-keyboard{height:1px;opacity:0;position:absolute;top:-100px;width:1px}.modal{background-color:#0008}.modal-area{background-color:var(--modal-background);border-radius:12px;box-shadow:0 2px 6px #0008;color:rgb(var(--modal-foreground-rgb));left:50%;padding:8px 12px;position:relative;transform:translateX(-50%);width:-moz-fit-content;width:fit-content}#modal-area{height:300px;width:450px}.close-modal{background-image:url("data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2216%22%20height%3D%2216%22%20viewBox%3D%220%20-960%20960%20960%22%3E%3Cpath%20d%3D%22M480-392%20300-212q-18%2018-44%2018t-44-18-18-44%2018-44l180-180-180-180q-18-18-18-44t18-44%2044-18%2044%2018l180%20180%20180-180q18-18%2044-18t44%2018%2018%2044-18%2044L568-480l180%20180q18%2018%2018%2044t-18%2044-44%2018-44-18z%22%2F%3E%3C%2Fsvg%3E");cursor:pointer;filter:var(--modal-foreground-filter);height:16px;width:16px}.modal-button{background-color:rgb(var(--modal-foreground-rgb),.2);border-radius:6px;color:rgb(var(--modal-foreground-rgb));cursor:pointer;display:inline-block;padding:4px 8px;text-decoration:none}:not(#volume-controls)>.close-modal{position:absolute;right:16px;top:14px}.general-save-options{border-bottom:2px solid rgb(var(--modal-foreground-rgb),.3);padding-bottom:8px;text-align:center}#local-saves{border-collapse:collapse;color:inherit;display:block;height:calc(100% - 45px);min-height:30px;overflow-y:auto}#local-saves td{border-bottom:2px solid rgb(var(--modal-foreground-rgb),.15);height:30px}#local-saves td:first-child{width:100%;word-break:break-all}.save-option{cursor:pointer;display:inline-block;filter:var(--modal-foreground-filter);height:24px;opacity:.4;vertical-align:middle;width:24px}#local-saves>tr:hover .save-option{opacity:1}#download-save{background-image:url("data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%20-960%20960%20960%22%3E%3Cpath%20d%3D%22M480-337q-8%200-15-2.5t-13-8.5L308-492q-12-12-11.5-28t11.5-28q12-12%2028.5-12.5T365-549l75%2075v-286q0-17%2011.5-28.5T480-800t28.5%2011.5T520-760v286l75-75q12-12%2028.5-11.5T652-548q11%2012%2011.5%2028T652-492L508-348q-6%206-13%208.5t-15%202.5M240-160q-33%200-56.5-23.5T160-240v-80q0-17%2011.5-28.5T200-360t28.5%2011.5T240-320v80h480v-80q0-17%2011.5-28.5T760-360t28.5%2011.5T800-320v80q0%2033-23.5%2056.5T720-160z%22%2F%3E%3C%2Fsvg%3E")}#replace-save{background-image:url("data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%20-1080%20960%201200%22%3E%3Cpath%20d%3D%22M440-367v127q0%2017%2011.5%2028.5T480-200t28.5-11.5T520-240v-127l36%2036q6%206%2013.5%209t15%202.5T599-323t13-9q11-12%2011.5-28T612-388L508-492q-6-6-13-8.5t-15-2.5-15%202.5-13%208.5L348-388q-12%2012-11.5%2028t12.5%2028q12%2011%2028%2011.5t28-11.5zM240-80q-33%200-56.5-23.5T160-160v-640q0-33%2023.5-56.5T240-880h287q16%200%2030.5%206t25.5%2017l194%20194q11%2011%2017%2025.5t6%2030.5v447q0%2033-23.5%2056.5T720-80zm280-560q0%2017%2011.5%2028.5T560-600h160L520-800z%22%2F%3E%3C%2Fsvg%3E")}#delete-save{background-image:url("data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%20-1020%20960%201080%22%3E%3Cpath%20d%3D%22M280-120q-33%200-56.5-23.5T200-200v-520q-17%200-28.5-11.5T160-760t11.5-28.5T200-800h160q0-17%2011.5-28.5T400-840h160q17%200%2028.5%2011.5T600-800h160q17%200%2028.5%2011.5T800-760t-11.5%2028.5T760-720v520q0%2033-23.5%2056.5T680-120zm120-160q17%200%2028.5-11.5T440-320v-280q0-17-11.5-28.5T400-640t-28.5%2011.5T360-600v280q0%2017%2011.5%2028.5T400-280m160%200q17%200%2028.5-11.5T600-320v-280q0-17-11.5-28.5T560-640t-28.5%2011.5T520-600v280q0%2017%2011.5%2028.5T560-280%22%2F%3E%3C%2Fsvg%3E")}.replace-save{display:none}#video-modal .modal-area{box-sizing:border-box;height:95%;width:95%}#video-holder{box-sizing:border-box;height:100%;padding:36px 4px 6px}#video-holder video{background-color:#000;height:100%;width:100%}#volume-controls{align-items:center;display:flex;gap:6px}#mute-checkbox{display:none}label[for=mute-checkbox]{cursor:pointer;filter:var(--modal-foreground-filter);height:24px;line-height:0;width:24px}#volume-mute{background-image:url("data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%20-960%20960%20960%22%3E%3Cpath%20d%3D%22m719.13-419.35-71.67%2071.68Q634.78-335%20617.13-335t-30.33-12.67q-12.67-12.68-12.67-30.33t12.67-30.33L658.48-480l-71.68-71.67q-12.67-12.68-12.67-30.33t12.67-30.33Q599.48-625%20617.13-625t30.33%2012.67l71.67%2071.68%2071.67-71.68Q803.48-625%20821.13-625t30.33%2012.67q12.67%2012.68%2012.67%2030.33t-12.67%2030.33L779.78-480l71.68%2071.67q12.67%2012.68%2012.67%2030.33t-12.67%2030.33Q838.78-335%20821.13-335t-30.33-12.67zM278-357.87H161.22q-17.66%200-30.33-12.67-12.67-12.68-12.67-30.33v-158.26q0-17.65%2012.67-30.33%2012.67-12.67%2030.33-12.67H278l130.15-129.91q20.63-20.63%2046.98-9.45%2026.35%2011.19%2026.35%2039.77v443.44q0%2028.58-26.35%2039.77-26.35%2011.18-46.98-9.45z%22%2F%3E%3C%2Fsvg%3E")}#volume-min{background-image:url("data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%22161%20-960%20960%20960%22%3E%3Cpath%20d%3D%22M438.65-357.87H321.87q-17.65%200-30.33-12.67-12.67-12.68-12.67-30.33v-158.26q0-17.65%2012.67-30.33%2012.68-12.67%2030.33-12.67h116.78L568.8-732.04q20.63-20.63%2046.98-9.45%2026.35%2011.19%2026.35%2039.77v443.44q0%2028.58-26.35%2039.77-26.35%2011.18-46.98-9.45z%22%2F%3E%3C%2Fsvg%3E")}#volume-mid{background-image:url("data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%2280%20-960%20960%20960%22%3E%3Cpath%20d%3D%22M357.98-357.87H241.2q-17.66%200-30.33-12.67-12.67-12.68-12.67-30.33v-158.26q0-17.65%2012.67-30.33%2012.67-12.67%2030.33-12.67h116.78L487.65-731.8q20.63-20.64%2047.1-9.57t26.47%2039.65v443.44q0%2028.58-26.47%2039.65t-47.1-9.57zM741.8-480q0%2042.48-20.47%2080.09-20.48%2037.61-54.94%2060.82-10.22%205.98-20.19.25-9.98-5.73-9.98-17.44v-248.44q0-11.71%209.98-17.32%209.97-5.61%2020.19.37%2034.46%2023.71%2054.94%2061.45Q741.8-522.48%20741.8-480%22%2F%3E%3C%2Fsvg%3E")}#volume-max{background-image:url("data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%229%20-960%20960%20960%22%3E%3Cpath%20d%3D%22M754.22-480.5q0-78.52-41.88-143.9t-111.91-98.62q-14.47-6.74-20.47-20.96t-.53-28.93q5.74-15.72%2020.34-22.46t29.58%200q92.48%2042.46%20147.97%20127.05%2055.48%2084.6%2055.48%20187.82t-55.48%20187.82q-55.49%2084.59-147.97%20127.05-14.98%206.74-29.58%200t-20.34-22.46q-5.47-14.71.53-28.93t20.47-20.96q70.03-33.24%20111.91-98.62t41.88-143.9M286.98-357.87H170.2q-17.66%200-30.33-12.67-12.67-12.68-12.67-30.33v-158.26q0-17.65%2012.67-30.33%2012.67-12.67%2030.33-12.67h116.78L416.65-731.8q20.63-20.64%2047.1-9.57t26.47%2039.65v443.44q0%2028.58-26.47%2039.65t-47.1-9.57zM670.8-480q0%2042.48-20.47%2080.09-20.48%2037.61-54.94%2060.82-10.22%205.98-20.19.25-9.98-5.73-9.98-17.44v-248.44q0-11.71%209.98-17.32%209.97-5.61%2020.19.37%2034.46%2023.71%2054.94%2061.45Q670.8-522.48%20670.8-480%22%2F%3E%3C%2Fsvg%3E")}#volume-slider-text{text-align:center;-webkit-user-select:none;-moz-user-select:none;user-select:none;width:4.8ch}#hardware-acceleration-modal .modal-area{box-sizing:border-box;padding:16px 48px;text-align:center;width:95%}#acceleration-text{display:block;margin-bottom:8px}#clipboard-modal h2{margin-right:36px;margin-top:4px}#clipboard-modal p:last-child{margin-bottom:2px}@media(prefers-color-scheme:light){:host{--modal-background:#fafafa;--modal-foreground-rgb:0, 0, 0;--modal-foreground-filter:none}}@media(prefers-color-scheme:dark){:host{--modal-background:#282828;--modal-foreground-rgb:221, 221, 221;--modal-foreground-filter:invert(90%)}}`;function La(){return(0,Wa.jsx)("style",{children:qa})}h();var $a=eu(X(),1);function Ua(){return(0,$a.jsx)("style",{id:"dynamic-styles"})}h();var V=eu(X(),1);function Na(){return(0,V.jsxs)("div",{id:"container",children:[(0,V.jsx)("div",{id:"play-button",children:(0,V.jsx)("div",{class:"icon",children:(0,V.jsxs)("svg",{xmlns:"http://www.w3.org/2000/svg",preserveAspectRatio:"xMidYMid",viewBox:"0 0 250 250",width:"100%",height:"100%",children:[(0,V.jsxs)("defs",{xmlns:"http://www.w3.org/2000/svg",children:[(0,V.jsxs)("linearGradient",{xmlns:"http://www.w3.org/2000/svg",id:"a",gradientUnits:"userSpaceOnUse",x1:"125",y1:"0",x2:"125",y2:"250",spreadMethod:"pad",children:[(0,V.jsx)("stop",{xmlns:"http://www.w3.org/2000/svg",offset:"0%","stop-color":"#FDA138"}),(0,V.jsx)("stop",{xmlns:"http://www.w3.org/2000/svg",offset:"100%","stop-color":"#FD3A40"})]}),(0,V.jsxs)("g",{xmlns:"http://www.w3.org/2000/svg",id:"b",children:[(0,V.jsx)("path",{xmlns:"http://www.w3.org/2000/svg",fill:"url(#a)",d:"M250 125q0-52-37-88-36-37-88-37T37 37Q0 73 0 125t37 88q36 37 88 37t88-37q37-36 37-88M87 195V55l100 70-100 70z"}),(0,V.jsx)("path",{xmlns:"http://www.w3.org/2000/svg",fill:"#FFF",d:"M87 55v140l100-70L87 55z"})]})]}),(0,V.jsx)("use",{xmlns:"http://www.w3.org/2000/svg",href:"#b"})]})})}),(0,V.jsxs)("div",{id:"unmute-overlay",children:[(0,V.jsx)("div",{class:"background"}),(0,V.jsx)("div",{class:"icon",children:(0,V.jsxs)("svg",{id:"unmute-overlay-svg",xmlns:"http://www.w3.org/2000/svg",preserveAspectRatio:"xMidYMid",viewBox:"0 0 512 584",width:"100%",height:"100%",children:[(0,V.jsx)("path",{xmlns:"http://www.w3.org/2000/svg",fill:"#FFF",stroke:"#FFF",d:"m457.941 256 47.029-47.029c9.372-9.373 9.372-24.568 0-33.941-9.373-9.373-24.568-9.373-33.941 0l-47.029 47.029-47.029-47.029c-9.373-9.373-24.568-9.373-33.941 0-9.372 9.373-9.372 24.568 0 33.941l47.029 47.029-47.029 47.029c-9.372 9.373-9.372 24.568 0 33.941 4.686 4.687 10.827 7.03 16.97 7.03s12.284-2.343 16.971-7.029l47.029-47.03 47.029 47.029c4.687 4.687 10.828 7.03 16.971 7.03s12.284-2.343 16.971-7.029c9.372-9.373 9.372-24.568 0-33.941z"}),(0,V.jsx)("path",{xmlns:"http://www.w3.org/2000/svg",fill:"#FFF",stroke:"#FFF",d:"m99 160h-55c-24.301 0-44 19.699-44 44v104c0 24.301 19.699 44 44 44h55c2.761 0 5-2.239 5-5v-182c0-2.761-2.239-5-5-5z"}),(0,V.jsx)("path",{xmlns:"http://www.w3.org/2000/svg",fill:"#FFF",stroke:"#FFF",d:"m280 56h-24c-5.269 0-10.392 1.734-14.578 4.935l-103.459 79.116c-1.237.946-1.963 2.414-1.963 3.972v223.955c0 1.557.726 3.026 1.963 3.972l103.459 79.115c4.186 3.201 9.309 4.936 14.579 4.936h23.999c13.255 0 24-10.745 24-24v-352.001c0-13.255-10.745-24-24-24z"}),(0,V.jsx)("text",{xmlns:"http://www.w3.org/2000/svg",id:"unmute-text",x:"256",y:"560","text-anchor":"middle","font-size":"60px",fill:"#FFF",stroke:"#FFF","data-i18n-key":"click-to-unmute"})]})})]}),(0,V.jsx)("input",{"aria-hidden":"true",id:"virtual-keyboard",type:"text",autocomplete:"off",autocorrect:"off",autocapitalize:"none"})]})}h();var bu=eu(X(),1);function Va(){return(0,bu.jsxs)("div",{id:"splash-screen",class:"hidden",children:[(0,bu.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",class:"logo",preserveAspectRatio:"xMidYMid",viewBox:"0 0 380 150",children:(0,bu.jsxs)("g",{xmlns:"http://www.w3.org/2000/svg",children:[(0,bu.jsx)("path",{xmlns:"http://www.w3.org/2000/svg",fill:"#966214",d:"M58.75 85.6q.75-.1 1.5-.35.85-.25 1.65-.75.55-.35 1.05-.8.5-.45.95-1 .5-.5.75-1.2-.05.05-.15.1-.1.15-.25.25l-.1.2q-.15.05-.25.1-.4 0-.8.05-.5-.25-.9-.5-.3-.1-.55-.3l-.6-.6-4.25-6.45-1.5 11.25h3.45m83.15-.2h3.45q.75-.1 1.5-.35.25-.05.45-.15.35-.15.65-.3l.5-.3q.25-.15.5-.35.45-.35.9-.75.45-.35.75-.85l.1-.1q.1-.2.2-.35.2-.3.35-.6l-.3.4-.15.15q-.5.15-1.1.1-.25 0-.4-.05-.5-.15-.8-.4-.15-.1-.25-.25-.3-.3-.55-.6l-.05-.05v-.05l-4.25-6.4-1.5 11.25m-21.15-3.95q-.3-.3-.55-.6l-.05-.05v-.05l-4.25-6.4-1.5 11.25h3.45q.75-.1 1.5-.35.85-.25 1.6-.75.75-.5 1.4-1.1.45-.35.75-.85.35-.5.65-1.05l-.45.55q-.5.15-1.1.1-.9 0-1.45-.7m59.15.3q-.75-.5-1.4-1-3.15-2.55-3.5-6.4l-1.5 11.25h21q-3.1-.25-5.7-.75-5.6-1.05-8.9-3.1m94.2 3.85h3.45q.6-.1 1.2-.3.4-.1.75-.2.35-.15.65-.3.7-.35 1.35-.8.75-.55 1.3-1.25.1-.15.25-.3-2.55-.25-3.25-1.8l-4.2-6.3-1.5 11.25m-45.3-4.85q-.5-.4-.9-.8-2.3-2.35-2.6-5.6l-1.5 11.25h21q-11.25-.95-16-4.85m97.7 4.85q-.3-.05-.6-.05-10.8-1-15.4-4.8-3.15-2.55-3.5-6.35l-1.5 11.2h21Z"}),(0,bu.jsx)("path",{xmlns:"http://www.w3.org/2000/svg",fill:"var(--ruffle-orange)",d:"M92.6 54.8q-1.95-1.4-4.5-1.4H60.35q-1.35 0-2.6.45-1.65.55-3.15 1.8-2.75 2.25-3.25 5.25l-1.65 12h.05v.3l5.85 1.15h-9.5q-.5.05-1 .15-.5.15-1 .35-.5.2-.95.45-.5.3-.95.7-.45.35-.85.8-.35.4-.65.85-.3.45-.5.9-.15.45-.3.95l-5.85 41.6H50.3l5-35.5 1.5-11.25 4.25 6.45.6.6q.25.2.55.3.4.25.9.5.4-.05.8-.05.1-.05.25-.1l.1-.2q.15-.1.25-.25.1-.05.15-.1l.3-1.05 1.75-12.3h11.15L75.8 82.6h16.5l2.3-16.25h-.05l.8-5.7q.4-2.45-1-4.2-.35-.4-.75-.8-.25-.25-.55-.5-.2-.2-.45-.35m16.2 18.1h.05l-.05.3 5.85 1.15H105.2q-.5.05-1 .15-.5.15-1 .35-.5.2-.95.45-.5.3-1 .65-.4.4-.8.85-.25.3-.55.65-.05.1-.15.2-.25.45-.4.9-.2.45-.3.95-.1.65-.2 1.25-.2 1.15-.4 2.25l-4.3 30.6q-.25 3 1.75 5.25 1.6 1.8 4 2.15.6.1 1.25.1h27.35q3.25 0 6-2.25.35-.35.7-.55l.3-.2q2-2 2.25-4.5l1.65-11.6q.05-.05.1-.05l1.65-11.35h.05l.7-5.2 1.5-11.25 4.25 6.4v.05l.05.05q.25.3.55.6.1.15.25.25.3.25.8.4.15.05.4.05.6.05 1.1-.1l.15-.15.3-.4.3-1.05 1.3-9.05h-.05l.7-5.05h-.05l.15-1.25h-.05l1.65-11.7h-16.25l-2.65 19.5h.05v.2l-.05.1h.05l5.8 1.15H132.7q-.5.05-1 .15-.5.15-1 .35-.15.05-.3.15-.3.1-.55.25-.05 0-.1.05-.5.3-1 .65-.4.35-.7.7-.55.7-.95 1.45-.35.65-.55 1.4-.15.7-.25 1.4v.05q-.15 1.05-.35 2.05l-1.2 8.75v.1l-2.1 14.7H111.4l2.25-15.55h.05l.7-5.2 1.5-11.25 4.25 6.4v.05l.05.05q.25.3.55.6.55.7 1.45.7.6.05 1.1-.1l.45-.55.3-1.05 1.3-9.05h-.05l.7-5.05h-.05l.15-1.25h-.05l1.65-11.7h-16.25l-2.65 19.5m106.5-41.75q-2.25-2.25-5.5-2.25h-27.75q-3 0-5.75 2.25-1.3.95-2.05 2.1-.45.6-.7 1.2-.2.5-.35 1-.1.45-.15.95l-4.15 29.95h-.05l-.7 5.2h-.05l-.2 1.35h.05l-.05.3 5.85 1.15h-9.45q-2.1.05-3.95 1.6-1.9 1.55-2.25 3.55l-.5 3.5h-.05l-5.3 38.1h16.25l5-35.5 1.5-11.25q.35 3.85 3.5 6.4.65.5 1.4 1 3.3 2.05 8.9 3.1 2.6.5 5.7.75l1.75-11.25h-12.2l.4-2.95h-.05l.7-5.05h-.05q.1-.9.3-1.9.1-.75.2-1.6.85-5.9 2.15-14.9 0-.15.05-.25l.1-.9q.2-1.55.45-3.15h11.25l-3.1 20.8h16.5l4.1-28.05q.15-1.7-.4-3.15-.5-1.1-1.35-2.1m46.65 44.15q-.5.3-1 .65-.4.4-.8.85-.35.4-.7.85-.25.45-.45.9-.15.45-.3.95l-5.85 41.6h16.25l5-35.5 1.5-11.25 4.2 6.3q.7 1.55 3.25 1.8l.05-.1q.25-.4.35-.85l.3-1.05 1.8-14.05v-.05l5.35-37.45h-16.25l-6.15 44.3 5.85 1.15h-9.45q-.5.05-1 .15-.5.15-1 .35-.5.2-.95.45m5.4-38.9q.15-1.7-.4-3.15-.5-1.1-1.35-2.1-2.25-2.25-5.5-2.25h-27.75q-2.3 0-4.45 1.35-.65.35-1.3.9-1.3.95-2.05 2.1-.45.6-.7 1.2-.4.9-.5 1.95l-4.15 29.95h-.05l-.7 5.2h-.05l-.2 1.35h.05l-.05.3 5.85 1.15h-9.45q-2.1.05-3.95 1.6-1.9 1.55-2.25 3.55l-.5 3.5h-.05l-1.2 8.75v.1l-4.1 29.25h16.25l5-35.5 1.5-11.25q.3 3.25 2.6 5.6.4.4.9.8 4.75 3.9 16 4.85l1.75-11.25h-12.2l.4-2.95h-.05l.7-5.05h-.05q.15-.9.3-1.9.1-.75.25-1.6.15-1.25.35-2.65v-.05q.95-6.7 2.35-16.5h11.25l-3.1 20.8h16.5l4.1-28.05M345 66.35h-.05l1.15-8.2q.5-3-1.75-5.25-1.25-1.25-3-1.75-1-.5-2.25-.5h-27.95q-.65 0-1.3.1-2.5.35-4.7 2.15-2.75 2.25-3.25 5.25l-1.95 14.7v.05l-.05.3 5.85 1.15h-9.45q-1.9.05-3.6 1.35-.2.1-.35.25-1.9 1.55-2.25 3.55l-4.85 34.1q-.25 3 1.75 5.25 1.25 1.4 3 1.95 1.05.3 2.25.3H320q3.25 0 6-2.25 2.75-2 3.25-5l2.75-18.5h-16.5l-1.75 11H302.5l2.1-14.75h.05l.85-6 1.5-11.2q.35 3.8 3.5 6.35 4.6 3.8 15.4 4.8.3 0 .6.05h15.75L345 66.35m-16.4-.95-1.25 8.95h-11.3l.4-2.95h-.05l.7-5.05h-.1l.15-.95h11.45Z"})]})}),(0,bu.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",class:"loading-animation",viewBox:"0 0 66 66",children:(0,bu.jsx)("circle",{xmlns:"http://www.w3.org/2000/svg",class:"spinner",fill:"none","stroke-width":"6","stroke-linecap":"round",cx:"33",cy:"33",r:"30"})}),(0,bu.jsx)("div",{class:"loadbar",children:(0,bu.jsx)("div",{class:"loadbar-inner"})})]})}h();var se=eu(X(),1);function Ha(){return(0,se.jsx)("div",{id:"save-manager",class:"modal hidden",children:(0,se.jsxs)("div",{id:"modal-area",class:"modal-area",children:[(0,se.jsx)("span",{class:"close-modal"}),(0,se.jsx)("div",{class:"general-save-options",children:(0,se.jsx)("span",{class:"modal-button","data-i18n-key":"save-backup-all"})}),(0,se.jsx)("table",{id:"local-saves"})]})})}h();var lu=eu(X(),1);function Ga(){return(0,lu.jsx)("div",{id:"volume-controls-modal",class:"modal hidden",children:(0,lu.jsx)("div",{class:"modal-area",children:(0,lu.jsxs)("div",{id:"volume-controls",children:[(0,lu.jsx)("input",{id:"mute-checkbox",type:"checkbox"}),(0,lu.jsx)("label",{id:"volume-mute",for:"mute-checkbox","data-i18n-title-key":"volume-controls-unmute"}),(0,lu.jsx)("label",{id:"volume-min",for:"mute-checkbox","data-i18n-title-key":"volume-controls-mute"}),(0,lu.jsx)("label",{id:"volume-mid",for:"mute-checkbox","data-i18n-title-key":"volume-controls-mute"}),(0,lu.jsx)("label",{id:"volume-max",for:"mute-checkbox","data-i18n-title-key":"volume-controls-mute"}),(0,lu.jsx)("input",{id:"volume-slider",type:"range",min:"0",max:"100",step:"1"}),(0,lu.jsx)("span",{id:"volume-slider-text"}),(0,lu.jsx)("span",{class:"close-modal"})]})})})}h();var o0=eu(X(),1);function Ja(){return(0,o0.jsx)("div",{id:"video-modal",class:"modal hidden",children:(0,o0.jsxs)("div",{class:"modal-area",children:[(0,o0.jsx)("span",{class:"close-modal"}),(0,o0.jsx)("div",{id:"video-holder"})]})})}h();var he=eu(X(),1);function Ka(){return(0,he.jsx)("div",{id:"hardware-acceleration-modal",class:"modal hidden",children:(0,he.jsxs)("div",{class:"modal-area",children:[(0,he.jsx)("span",{class:"close-modal"}),(0,he.jsx)("span",{id:"acceleration-text","data-i18n-key":"enable-hardware-acceleration"}),(0,he.jsx)("a",{href:"https://github.com/ruffle-rs/ruffle/wiki/Frequently-Asked-Questions-For-Users#chrome-hardware-acceleration",target:"_blank",class:"modal-button","data-i18n-key":"enable-hardware-acceleration-link"})]})})}h();var tu=eu(X(),1),ut=navigator.userAgent.includes("Mac OS X")?"Command":"Ctrl";function Za(){return(0,tu.jsx)("div",{id:"clipboard-modal",class:"modal hidden",children:(0,tu.jsxs)("div",{class:"modal-area",children:[(0,tu.jsx)("span",{class:"close-modal"}),(0,tu.jsx)("h2",{"data-i18n-key":"clipboard-message-title"}),(0,tu.jsx)("p",{id:"clipboard-modal-description"}),(0,tu.jsxs)("p",{children:[(0,tu.jsxs)("b",{children:[ut,"+C"]}),(0,tu.jsx)("span",{"data-i18n-key":"clipboard-message-copy"})]}),(0,tu.jsxs)("p",{children:[(0,tu.jsxs)("b",{children:[ut,"+X"]}),(0,tu.jsx)("span",{"data-i18n-key":"clipboard-message-cut"})]}),(0,tu.jsxs)("p",{children:[(0,tu.jsxs)("b",{children:[ut,"+V"]}),(0,tu.jsx)("span",{"data-i18n-key":"clipboard-message-paste"})]})]})})}h();var Gn=eu(X(),1);function Qa(){return(0,Gn.jsx)("div",{id:"context-menu-overlay",class:"hidden",children:(0,Gn.jsx)("ul",{id:"context-menu"})})}var cu=document.createElement("template");cu.content.appendChild((0,fu.jsx)(La,{})),cu.content.appendChild((0,fu.jsx)(Ua,{})),cu.content.appendChild((0,fu.jsx)(Na,{})),cu.content.appendChild((0,fu.jsx)(Va,{})),cu.content.appendChild((0,fu.jsx)(Ha,{})),cu.content.appendChild((0,fu.jsx)(Ga,{})),cu.content.appendChild((0,fu.jsx)(Ja,{})),cu.content.appendChild((0,fu.jsx)(Ka,{})),cu.content.appendChild((0,fu.jsx)(Za,{})),cu.content.appendChild((0,fu.jsx)(Qa,{})),h(),h(),h(),h(),h();var le=class{constructor(u){this.value=u}valueOf(){return this.value}},J=class extends le{constructor(u="???"){super(u)}toString(u){return`{${this.value}}`}},mu=class extends le{constructor(u,e={}){super(u),this.opts=e}toString(u){if(u)try{return u.memoizeIntlObject(Intl.NumberFormat,this.opts).format(this.value)}catch(e){u.reportError(e)}return this.value.toString(10)}},xe=class Ft extends le{static supportsValue(e){if(typeof e=="number"||e instanceof Date)return!0;if(e instanceof le)return Ft.supportsValue(e.valueOf());if("Temporal"in globalThis){let t=globalThis.Temporal;if(e instanceof t.Instant||e instanceof t.PlainDateTime||e instanceof t.PlainDate||e instanceof t.PlainMonthDay||e instanceof t.PlainTime||e instanceof t.PlainYearMonth)return!0}return!1}constructor(e,t={}){e instanceof Ft?(t={...e.opts,...t},e=e.value):e instanceof le&&(e=e.valueOf()),typeof e=="object"&&"calendarId"in e&&t.calendar===void 0&&(t={...t,calendar:e.calendarId}),super(e),this.opts=t}[Symbol.toPrimitive](e){return e==="string"?this.toString():this.toNumber()}toNumber(){let e=this.value;if(typeof e=="number")return e;if(e instanceof Date)return e.getTime();if("epochMilliseconds"in e)return e.epochMilliseconds;if("toZonedDateTime"in e)return e.toZonedDateTime("UTC").epochMilliseconds;throw new TypeError("Unwrapping a non-number value as a number")}toString(e){if(e)try{return e.memoizeIntlObject(Intl.DateTimeFormat,this.opts).format(this.value)}catch(t){e.reportError(t)}return typeof this.value=="number"||this.value instanceof Date?new Date(this.value).toISOString():this.value.toString()}},Jn=100,Ya="\u2068",Xa="\u2069";function uo(u,e,t){if(t===e||t instanceof mu&&e instanceof mu&&t.value===e.value)return!0;if(e instanceof mu&&typeof t=="string"){let n=u.memoizeIntlObject(Intl.PluralRules,e.opts).select(e.value);if(t===n)return!0}return!1}function Kn(u,e,t){return e[t]?ce(u,e[t].value):(u.reportError(new RangeError("No default")),new J)}function et(u,e){let t=[],n=Object.create(null);for(let a of e)a.type==="narg"?n[a.name]=ve(u,a.value):t.push(ve(u,a));return{positional:t,named:n}}function ve(u,e){switch(e.type){case"str":return e.value;case"num":return new mu(e.value,{minimumFractionDigits:e.precision});case"var":return eo(u,e);case"mesg":return to(u,e);case"term":return no(u,e);case"func":return ro(u,e);case"select":return ao(u,e);default:return new J}}function eo(u,{name:e}){let t;if(u.params)if(Object.prototype.hasOwnProperty.call(u.params,e))t=u.params[e];else return new J(`$${e}`);else if(u.args&&Object.prototype.hasOwnProperty.call(u.args,e))t=u.args[e];else return u.reportError(new ReferenceError(`Unknown variable: $${e}`)),new J(`$${e}`);if(t instanceof le)return t;switch(typeof t){case"string":return t;case"number":return new mu(t);case"object":if(xe.supportsValue(t))return new xe(t);default:return u.reportError(new TypeError(`Variable type not supported: $${e}, ${typeof t}`)),new J(`$${e}`)}}function to(u,{name:e,attr:t}){let n=u.bundle._messages.get(e);if(!n)return u.reportError(new ReferenceError(`Unknown message: ${e}`)),new J(e);if(t){let a=n.attributes[t];return a?ce(u,a):(u.reportError(new ReferenceError(`Unknown attribute: ${t}`)),new J(`${e}.${t}`))}return n.value?ce(u,n.value):(u.reportError(new ReferenceError(`No value: ${e}`)),new J(e))}function no(u,{name:e,attr:t,args:n}){let a=`-${e}`,o=u.bundle._terms.get(a);if(!o)return u.reportError(new ReferenceError(`Unknown term: ${a}`)),new J(a);if(t){let s=o.attributes[t];if(s){u.params=et(u,n).named;let l=ce(u,s);return u.params=null,l}return u.reportError(new ReferenceError(`Unknown attribute: ${t}`)),new J(`${a}.${t}`)}u.params=et(u,n).named;let i=ce(u,o.value);return u.params=null,i}function ro(u,{name:e,args:t}){let n=u.bundle._functions[e];if(!n)return u.reportError(new ReferenceError(`Unknown function: ${e}()`)),new J(`${e}()`);if(typeof n!="function")return u.reportError(new TypeError(`Function ${e}() is not callable`)),new J(`${e}()`);try{let a=et(u,t);return n(a.positional,a.named)}catch(a){return u.reportError(a),new J(`${e}()`)}}function ao(u,{selector:e,variants:t,star:n}){let a=ve(u,e);if(a instanceof J)return Kn(u,t,n);for(let o of t){let i=ve(u,o.key);if(uo(u,a,i))return ce(u,o.value)}return Kn(u,t,n)}function Zn(u,e){if(u.dirty.has(e))return u.reportError(new RangeError("Cyclic reference")),new J;u.dirty.add(e);let t=[],n=u.bundle._useIsolating&&e.length>1;for(let a of e){if(typeof a=="string"){t.push(u.bundle._transform(a));continue}if(u.placeables++,u.placeables>Jn)throw u.dirty.delete(e),new RangeError(`Too many placeables expanded: ${u.placeables}, max allowed is ${Jn}`);n&&t.push(Ya),t.push(ve(u,a).toString(u)),n&&t.push(Xa)}return u.dirty.delete(e),t.join("")}function ce(u,e){return typeof e=="string"?u.bundle._transform(e):Zn(u,e)}h();var oo=class{constructor(u,e,t){this.dirty=new WeakSet,this.params=null,this.placeables=0,this.bundle=u,this.errors=e,this.args=t}reportError(u){if(!this.errors||!(u instanceof Error))throw u;this.errors.push(u)}memoizeIntlObject(u,e){let t=this.bundle._intls.get(u);t||(t={},this.bundle._intls.set(u,t));let n=JSON.stringify(e);return t[n]||(t[n]=new u(this.bundle.locales,e)),t[n]}};h();function tt(u,e){let t=Object.create(null);for(let[n,a]of Object.entries(u))e.includes(n)&&(t[n]=a.valueOf());return t}var Qn=["unitDisplay","currencyDisplay","useGrouping","minimumIntegerDigits","minimumFractionDigits","maximumFractionDigits","minimumSignificantDigits","maximumSignificantDigits"];function io(u,e){let t=u[0];if(t instanceof J)return new J(`NUMBER(${t.valueOf()})`);if(t instanceof mu)return new mu(t.valueOf(),{...t.opts,...tt(e,Qn)});if(t instanceof xe)return new mu(t.toNumber(),{...tt(e,Qn)});throw new TypeError("Invalid argument to NUMBER")}var so=["dateStyle","timeStyle","fractionalSecondDigits","dayPeriod","hour12","weekday","era","year","month","day","hour","minute","second","timeZoneName"];function lo(u,e){let t=u[0];if(t instanceof J)return new J(`DATETIME(${t.valueOf()})`);if(t instanceof xe||t instanceof mu)return new xe(t,tt(e,so));throw new TypeError("Invalid argument to DATETIME")}h();var Yn=new zu;function co(u){let e=Array.isArray(u)?u.join(" "):u,t=Yn.get(e);return t===void 0&&(t=new zu,Yn.set(e,t)),t}var _o=class{constructor(u,{functions:e,useIsolating:t=!0,transform:n=a=>a}={}){this._terms=new zu,this._messages=new zu,this.locales=Array.isArray(u)?u:[u],this._functions={NUMBER:io,DATETIME:lo,...e},this._useIsolating=t,this._transform=n,this._intls=co(u)}hasMessage(u){return this._messages.has(u)}getMessage(u){return this._messages.get(u)}addResource(u,{allowOverrides:e=!1}={}){let t=[];for(let n=0;n<u.body.length;n++){let a=u.body[n];if(a.id.startsWith("-")){if(e===!1&&this._terms.has(a.id)){t.push(new Error(`Attempt to override an existing term: "${a.id}"`));continue}this._terms.set(a.id,a)}else{if(e===!1&&this._messages.has(a.id)){t.push(new Error(`Attempt to override an existing message: "${a.id}"`));continue}this._messages.set(a.id,a)}}return t}formatPattern(u,e=null,t=null){if(typeof u=="string")return this._transform(u);let n=new oo(this,t,e);try{return Zn(n,u).toString(n)}catch(a){if(n.errors&&a instanceof Error)return n.errors.push(a),new J().toString(n);throw a}}};h();var nt=/^(-?[a-zA-Z][\w-]*) *= */gm,Xn=/\.([a-zA-Z][\w-]*) *= */y,fo=/\*?\[/y,rt=/(-?[0-9]+(?:\.([0-9]+))?)/y,bo=/([a-zA-Z][\w-]*)/y,ur=/([$-])?([a-zA-Z][\w-]*)(?:\.([a-zA-Z][\w-]*))?/y,mo=/^[A-Z][A-Z0-9_-]*$/,i0=/([^{}\n\r]+)/y,go=/([^\\"\n\r]*)/y,er=/\\([\\"])/y,tr=/\\u([a-fA-F0-9]{4})|\\U([a-fA-F0-9]{6})/y,Eo=/^\n+/,nr=/ +$/,po=/ *\r?\n/g,wo=/( *)$/,Do=/{\s*/y,rr=/\s*}/y,ho=/\[\s*/y,xo=/\s*] */y,vo=/\s*\(\s*/y,Co=/\s*->\s*/y,Fo=/\s*:\s*/y,yo=/\s*,?\s*/y,ko=/\s+/y,Bo=class{constructor(u){this.body=[],nt.lastIndex=0;let e=0;for(;;){let w=nt.exec(u);if(w===null)break;e=nt.lastIndex;try{this.body.push(s(w[1]))}catch(R){if(R instanceof SyntaxError)continue;throw R}}function t(w){return w.lastIndex=e,w.test(u)}function n(w,R){if(u[e]===w)return e++,!0;if(R)throw new R(`Expected ${w}`);return!1}function a(w,R){if(t(w))return e=w.lastIndex,!0;if(R)throw new R(`Expected ${w.toString()}`);return!1}function o(w){w.lastIndex=e;let R=w.exec(u);if(R===null)throw new SyntaxError(`Expected ${w.toString()}`);return e=w.lastIndex,R}function i(w){return o(w)[1]}function s(w){let R=d(),q=l();if(R===null&&Object.keys(q).length===0)throw new SyntaxError("Expected message value or attributes");return{id:w,value:R,attributes:q}}function l(){let w=Object.create(null);for(;t(Xn);){let R=i(Xn),q=d();if(q===null)throw new SyntaxError("Expected attribute value");w[R]=q}return w}function d(){let w;if(t(i0)&&(w=i(i0)),u[e]==="{"||u[e]==="}")return p(w?[w]:[],1/0);let R=ju();return R?w?p([w,R],R.length):(R.value=Ru(R.value,Eo),p([R],R.length)):w?Ru(w,nr):null}function p(w=[],R){for(;;){if(t(i0)){w.push(i(i0));continue}if(u[e]==="{"){w.push(x());continue}if(u[e]==="}")throw new SyntaxError("Unbalanced closing brace");let du=ju();if(du){w.push(du),R=Math.min(R,du.length);continue}break}let q=w.length-1,Su=w[q];typeof Su=="string"&&(w[q]=Ru(Su,nr));let ze=[];for(let du of w)du instanceof ar&&(du=du.value.slice(0,du.value.length-R)),du&&ze.push(du);return ze}function x(){a(Do,SyntaxError);let w=S();if(a(rr))return w;if(a(Co)){let R=Re();return a(rr,SyntaxError),{type:"select",selector:w,...R}}throw new SyntaxError("Unclosed placeable")}function S(){if(u[e]==="{")return x();if(t(ur)){let[,w,R,q=null]=o(ur);if(w==="$")return{type:"var",name:R};if(a(vo)){let Su=Q();if(w==="-")return{type:"term",name:R,attr:q,args:Su};if(mo.test(R))return{type:"func",name:R,args:Su};throw new SyntaxError("Function names must be all upper-case")}return w==="-"?{type:"term",name:R,attr:q,args:[]}:{type:"mesg",name:R,attr:q}}return Se()}function Q(){let w=[];for(;;){switch(u[e]){case")":return e++,w;case void 0:throw new SyntaxError("Unclosed argument list")}w.push(nu()),a(yo)}}function nu(){let w=S();return w.type!=="mesg"?w:a(Fo)?{type:"narg",name:w.name,value:Se()}:w}function Re(){let w=[],R=0,q;for(;t(fo);){n("*")&&(q=R);let Su=Au(),ze=d();if(ze===null)throw new SyntaxError("Expected variant value");w[R++]={key:Su,value:ze}}if(R===0)return null;if(q===void 0)throw new SyntaxError("Expected default variant");return{variants:w,star:q}}function Au(){a(ho,SyntaxError);let w;return t(rt)?w=m0():w={type:"str",value:i(bo)},a(xo,SyntaxError),w}function Se(){if(t(rt))return m0();if(u[e]==='"')return g0();throw new SyntaxError("Invalid expression")}function m0(){let[,w,R=""]=o(rt),q=R.length;return{type:"num",value:parseFloat(w),precision:q}}function g0(){n('"',SyntaxError);let w="";for(;;){if(w+=i(go),u[e]==="\\"){w+=Ct();continue}if(n('"'))return{type:"str",value:w};throw new SyntaxError("Unclosed string literal")}}function Ct(){if(t(er))return i(er);if(t(tr)){let[,w,R]=o(tr),q=parseInt(w||R,16);return q<=55295||57344<=q?String.fromCodePoint(q):"\uFFFD"}throw new SyntaxError("Unknown escape sequence")}function ju(){let w=e;switch(a(ko),u[e]){case".":case"[":case"*":case"}":case void 0:return!1;case"{":return _e(u.slice(w,e))}return u[e-1]===" "?_e(u.slice(w,e)):!1}function Ru(w,R){return w.replace(R,"")}function _e(w){let R=w.replace(po,`
`),q=wo.exec(w)[1].length;return new ar(R,q)}}},ar=class{constructor(u,e){this.value=u,this.length=e}};h(),h(),h(),h();var Ao="([a-z]{2,3}|\\*)",jo="(?:-([a-z]{4}|\\*))",Ro="(?:-([a-z]{2}|\\*))",So="(?:-(([0-9][a-z0-9]{3}|[a-z0-9]{5,8})|\\*))",zo=new RegExp(`^${Ao}${jo}?${Ro}?${So}?$`,"i"),Ce=class{constructor(u){let e=zo.exec(u.replace(/_/g,"-"));if(!e){this.isWellFormed=!1;return}let[,t,n,a,o]=e;t&&(this.language=t.toLowerCase()),n&&(this.script=n[0].toUpperCase()+n.slice(1)),a&&(this.region=a.toUpperCase()),this.variant=o,this.isWellFormed=!0}isEqual(u){return this.language===u.language&&this.script===u.script&&this.region===u.region&&this.variant===u.variant}matches(u,e=!1,t=!1){return(this.language===u.language||e&&this.language===void 0||t&&u.language===void 0)&&(this.script===u.script||e&&this.script===void 0||t&&u.script===void 0)&&(this.region===u.region||e&&this.region===void 0||t&&u.region===void 0)&&(this.variant===u.variant||e&&this.variant===void 0||t&&u.variant===void 0)}toString(){return[this.language,this.script,this.region,this.variant].filter(u=>u!==void 0).join("-")}clearVariants(){this.variant=void 0}clearRegion(){this.region=void 0}addLikelySubtags(){let u=Po(this.toString().toLowerCase());return u?(this.language=u.language,this.script=u.script,this.region=u.region,this.variant=u.variant,!0):!1}},or={ar:"ar-arab-eg","az-arab":"az-arab-ir","az-ir":"az-arab-ir",be:"be-cyrl-by",da:"da-latn-dk",el:"el-grek-gr",en:"en-latn-us",fa:"fa-arab-ir",ja:"ja-jpan-jp",ko:"ko-kore-kr",pt:"pt-latn-br",sr:"sr-cyrl-rs","sr-ru":"sr-latn-ru",sv:"sv-latn-se",ta:"ta-taml-in",uk:"uk-cyrl-ua",zh:"zh-hans-cn","zh-hant":"zh-hant-tw","zh-hk":"zh-hant-hk","zh-mo":"zh-hant-mo","zh-tw":"zh-hant-tw","zh-gb":"zh-hant-gb","zh-us":"zh-hant-us"},Io=["az","bg","cs","de","es","fi","fr","hu","it","lt","lv","nl","pl","ro","ru"];function Po(u){if(Object.prototype.hasOwnProperty.call(or,u))return new Ce(or[u]);let e=new Ce(u);return e.language&&Io.includes(e.language)?(e.region=e.language.toUpperCase(),e):null}function To(u,e,t){let n=new Set,a=new zu;for(let o of e)new Ce(o).isWellFormed&&a.set(o,new Ce(o));u:for(let o of u){let i=o.toLowerCase(),s=new Ce(i);if(s.language!==void 0){for(let l of a.keys())if(i===l.toLowerCase()){if(n.add(l),a.delete(l),t==="lookup")return Array.from(n);if(t==="filtering")continue;continue u}for(let[l,d]of a.entries())if(d.matches(s,!0,!1)){if(n.add(l),a.delete(l),t==="lookup")return Array.from(n);if(t==="filtering")continue;continue u}if(s.addLikelySubtags()){for(let[l,d]of a.entries())if(d.matches(s,!0,!1)){if(n.add(l),a.delete(l),t==="lookup")return Array.from(n);if(t==="filtering")continue;continue u}}s.clearVariants();for(let[l,d]of a.entries())if(d.matches(s,!0,!0)){if(n.add(l),a.delete(l),t==="lookup")return Array.from(n);if(t==="filtering")continue;continue u}if(s.clearRegion(),s.addLikelySubtags()){for(let[l,d]of a.entries())if(d.matches(s,!0,!1)){if(n.add(l),a.delete(l),t==="lookup")return Array.from(n);if(t==="filtering")continue;continue u}}s.clearRegion();for(let[l,d]of a.entries())if(d.matches(s,!0,!0)){if(n.add(l),a.delete(l),t==="lookup")return Array.from(n);if(t==="filtering")continue;continue u}}}return Array.from(n)}function Mo(u,e,{strategy:t="filtering",defaultLocale:n}={}){let a=To(Array.from(u??[]).map(String),Array.from(e??[]).map(String),t);if(t==="lookup"){if(n===void 0)throw new Error("defaultLocale cannot be undefined for strategy `lookup`");a.length===0&&a.push(n)}else n&&!a.includes(n)&&a.push(n);return a}h();var Oo={"ar-SA":{"context_menu.ftl":`context-menu-download-swf = \u062D\u0645\u0651\u0650\u0644 .swf
context-menu-copy-debug-info = \u0627\u0646\u0633\u062E \u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0627\u0644\u062A\u0646\u0642\u064A\u062D
context-menu-open-save-manager = \u0627\u0641\u062A\u062D \u0645\u062F\u064A\u0631 \u0627\u0644\u062D\u0641\u0638
context-menu-about-ruffle =
    { $flavor ->
        [extension] \u0639\u0646 \u0645\u0644\u062D\u0642 \u0631\u064E\u0641\u0644 ({ $version })
       *[other] \u0639\u0646 \u0631\u064E\u0641\u0644 ({ $version })
    }
context-menu-hide = \u0623\u062E\u0641\u0650 \u0647\u0630\u0647 \u0627\u0644\u0642\u0627\u0626\u0645\u0629
context-menu-exit-fullscreen = \u0627\u062E\u0631\u062C \u0645\u0646 \u0648\u0636\u0639\u064A\u0629 \u0627\u0644\u0634\u0627\u0634\u0629 \u0627\u0644\u0643\u0627\u0645\u0644\u0629
context-menu-enter-fullscreen = \u0627\u062F\u062E\u0644 \u0648\u0636\u0639\u064A\u0629 \u0627\u0644\u0634\u0627\u0634\u0629 \u0627\u0644\u0643\u0627\u0645\u0644\u0629
context-menu-volume-controls = \u0639\u0646\u0627\u0635\u0631 \u0627\u0644\u062A\u062D\u0643\u0645 \u0628\u0627\u0644\u0635\u0648\u062A
`,"messages.ftl":`message-cant-embed =
    \u0644\u0645 \u064A\u0643\u0646 \u0631\u0641\u0644 \u0642\u0627\u062F\u0631\u064B\u0627 \u0639\u0644\u0649 \u062A\u0634\u063A\u064A\u0644 \u0627\u0644\u0641\u0644\u0627\u0634 \u0627\u0644\u0645\u0636\u0645\u0646\u0629 \u0641\u064A \u0647\u0630\u0647 \u0627\u0644\u0635\u0641\u062D\u0629.
    \u064A\u0645\u0643\u0646\u0643 \u0645\u062D\u0627\u0648\u0644\u0629 \u0641\u062A\u062D \u0627\u0644\u0645\u0644\u0641 \u0641\u064A \u0639\u0644\u0627\u0645\u0629 \u062A\u0628\u0648\u064A\u0628 \u0645\u0646\u0641\u0635\u0644\u0629 \u0644\u062A\u062C\u0627\u0648\u0632 \u0647\u0630\u0647 \u0627\u0644\u0645\u0634\u0643\u0644\u0629.
message-restored-from-bfcache =
    \u0627\u0633\u062A\u0639\u0627\u062F \u0645\u062A\u0635\u0641\u062D\u0643 \u0645\u062D\u062A\u0648\u0649 \u0641\u0644\u0627\u0634 \u0647\u0630\u0627 \u0645\u0646 \u062C\u0644\u0633\u0629 \u0633\u0627\u0628\u0642\u0629.
    \u0644\u0644\u0628\u062F\u0621 \u0645\u0646 \u062C\u062F\u064A\u062F\u060C \u0623\u0639\u062F \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0635\u0641\u062D\u0629.
panic-title = \u0644\u0642\u062F \u062D\u062F\u062B \u062E\u0637\u0623 \u0645\u0627 :(
more-info = \u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0623\u0643\u062B\u0631
run-anyway = \u0634\u063A\u0651\u0650\u0644 \u0639\u0644\u0649 \u0623\u064A \u062D\u0627\u0644
continue = \u0627\u0633\u062A\u0645\u0631
report-bug = \u0628\u0644\u0651\u0650\u063A \u0639\u0646 \u0639\u0644\u0629
update-ruffle = \u062A\u062D\u062F\u064A\u062B \u0631\u0641\u0644
ruffle-demo = \u0627\u0644\u0639\u0631\u0636 \u0627\u0644\u062A\u062C\u0631\u064A\u0628\u064A
ruffle-desktop = \u0628\u0631\u0646\u0627\u0645\u062C \u0633\u0637\u062D \u0627\u0644\u0645\u0643\u062A\u0628
ruffle-wiki = \u0627\u0639\u0631\u0636 \u0648\u064A\u0643\u064A \u0631\u0641\u0644
enable-hardware-acceleration = \u064A\u0628\u062F\u0648 \u0623\u0646 \u062A\u0633\u0631\u064A\u0639 \u0627\u0644\u062C\u0647\u0627\u0632 \u0645\u0639\u0637\u0644. \u0639\u0644\u0649 \u0627\u0644\u0631\u063A\u0645 \u0645\u0646 \u0623\u0646 \u0631\u0641\u0644 \u0642\u062F \u064A\u0639\u0645\u0644\u060C \u0625\u0644\u0627 \u0623\u0646\u0647 \u0642\u062F \u064A\u0643\u0648\u0646 \u0628\u0637\u064A\u0626\u064B\u0627 \u062C\u062F\u064B\u0627. \u064A\u0645\u0643\u0646\u0643 \u0645\u0639\u0631\u0641\u0629 \u0643\u064A\u0641\u064A\u0629 \u062A\u0645\u0643\u064A\u0646 \u062A\u0633\u0631\u064A\u0639 \u0627\u0644\u0623\u062C\u0647\u0632\u0629 \u0628\u0627\u0644\u0646\u0642\u0631 \u0639\u0644\u0649 \u0627\u0644\u0631\u0627\u0628\u0637 \u0623\u062F\u0646\u0627\u0647:
enable-hardware-acceleration-link = \u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0634\u0627\u0626\u0639\u0629 - \u062A\u0633\u0631\u064A\u0639 \u0623\u062C\u0647\u0632\u0629 \u0643\u0631\u0648\u0645
view-error-details = \u0625\u0639\u0631\u0636 \u062A\u0641\u0627\u0635\u064A\u0644 \u0627\u0644\u062E\u0637\u0623
open-in-new-tab = \u0625\u0641\u062A\u062D \u0641\u064A \u0639\u0644\u0627\u0645\u0629 \u062A\u0628\u0648\u064A\u0628 \u062C\u062F\u064A\u062F\u0629
click-to-unmute = \u0625\u0646\u0642\u0631 \u0644\u0625\u0644\u063A\u0627\u0621 \u0627\u0644\u0643\u062A\u0645
clipboard-message-title = \u0627\u0644\u0646\u0633\u062E \u0648\u0627\u0644\u0644\u0635\u0642 \u0641\u064A \u0631\u0641\u0644
clipboard-message-description =
    {$variant ->
       *[unsupported] \u0645\u062A\u0635\u0641\u062D\u0643 \u0644\u0627 \u064A\u062F\u0639\u0645 \u0627\u0644\u0648\u0635\u0648\u0644 \u0644\u0644\u062D\u0627\u0641\u0638\u0629 \u0627\u0644\u0643\u0627\u0645\u0644\u0629\u060C
        [access-denied] \u062A\u0645 \u0631\u0641\u0636 \u0627\u0644\u0648\u0635\u0648\u0644 \u0644\u0644\u062D\u0627\u0641\u0638\u0629\u060C
    } \u0644\u0643\u0646 \u064A\u0645\u0643\u0646\u0643 \u0625\u0633\u062A\u062E\u062F\u0627\u0645 \u0647\u0630\u0647 \u0627\u0644\u0627\u062E\u062A\u0635\u0627\u0631\u0627\u062A \u062F\u0627\u0626\u0645\u064B\u0627:
clipboard-message-copy = { " " } \u0644\u0644\u0646\u0633\u062E
clipboard-message-cut = { " " } \u0644\u0644\u0642\u0635
clipboard-message-paste = { " " } \u0644\u0644\u0635\u0642
error-canvas-reload = \u062A\u0639\u0630\u0631 \u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u062A\u062D\u0645\u064A\u0644 \u0645\u0639 \u0645\u064F\u0635\u064E\u064A\u0631 \u0627\u0644\u0644\u0648\u062D\u0629 \u0639\u0646\u062F\u0645\u0627 \u0627\u0633\u062A\u064F\u062E\u062F\u0650\u0645 \u0645\u064F\u0635\u064E\u064A\u0631 \u0627\u0644\u0644\u0648\u062D\u0629 \u0645\u0633\u0628\u0642\u064B\u0627.
error-file-protocol =
    \u064A\u0628\u062F\u0648 \u0623\u0646\u0643 \u062A\u0634\u063A\u0651\u0650\u0644 \u0631\u0641\u0644 \u0639\u0644\u0649 \u0627\u0644\u0628\u0631\u0648\u062A\u0648\u0643\u0648\u0644 "file:".
    \u0644\u0627 \u064A\u0639\u0645\u0644 \u0647\u0630\u0627 \u0625\u0630 \u062A\u0645\u0646\u0639 \u0627\u0644\u0645\u062A\u0635\u0641\u062D\u0627\u062A \u0627\u0644\u0643\u062B\u064A\u0631 \u0645\u0646 \u0627\u0644\u0645\u064A\u0632\u0627\u062A \u0645\u0646 \u0627\u0644\u0639\u0645\u0644 \u0644\u0623\u0633\u0628\u0627\u0628 \u0623\u0645\u0646\u064A\u0629.
    \u0628\u062F\u0644\u064B\u0627 \u0645\u0646 \u0630\u0644\u0643\u060C \u0646\u062F\u0639\u0648\u0643 \u0625\u0644\u0649 \u0625\u0639\u062F\u0627\u062F \u062E\u0627\u062F\u0648\u0645 \u0645\u062D\u0644\u064A \u0623\u0648 \u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0639\u0627\u0631\u0636 \u0627\u0644\u0648\u064A\u0628 \u0623\u0648 \u062A\u0637\u0628\u064A\u0642 \u0633\u0637\u062D \u0627\u0644\u0645\u0643\u062A\u0628.
error-javascript-config =
    \u062A\u0639\u0631\u0636 \u0631\u0641\u0644 \u0625\u0644\u0649 \u0645\u0634\u0643\u0644\u0629 \u0643\u0628\u064A\u0631\u0629 \u0628\u0633\u0628\u0628 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u062E\u0627\u0637\u0626\u0629 \u0644\u062C\u0627\u0641\u0627 \u0633\u0643\u0631\u0650\u0628\u062A.
    \u0625\u0630\u0627 \u0643\u0646\u062A \u0645\u0633\u0624\u0648\u0644 \u0627\u0644\u062E\u0627\u062F\u0648\u0645\u060C \u0646\u062D\u0646 \u0646\u062F\u0639\u0648\u0643 \u0625\u0644\u0649 \u0627\u0644\u062A\u062D\u0642\u0642 \u0645\u0646 \u062A\u0641\u0627\u0635\u064A\u0644 \u0627\u0644\u062E\u0637\u0623 \u0644\u0645\u0639\u0631\u0641\u0629 \u0633\u0628\u0628 \u0627\u0644\u0645\u0634\u0643\u0644\u0629.
    \u064A\u0645\u0643\u0646\u0643 \u0623\u064A\u0636\u064B\u0627 \u0627\u0644\u0631\u062C\u0648\u0639 \u0625\u0644\u0649 \u0648\u064A\u0643\u064A \u0631\u0641\u0644 \u0644\u0644\u062D\u0635\u0648\u0644 \u0639\u0644\u0649 \u0627\u0644\u0645\u0633\u0627\u0639\u062F\u0629.
error-wasm-not-found =
    \u0641\u0634\u0644 \u0631\u0641\u0644 \u0641\u064A \u062A\u062D\u0645\u064A\u0644 \u0645\u0643\u0648\u0646 \u0627\u0644\u0645\u0644\u0641 ".wasm" \u0627\u0644\u0645\u0637\u0644\u0648\u0628.
    \u0625\u0630\u0627 \u0643\u0646\u062A \u0645\u0633\u0624\u0648\u0644 \u0627\u0644\u062E\u0627\u062F\u0648\u0645\u060C \u064A\u0631\u062C\u0649 \u0627\u0644\u062A\u0623\u0643\u062F \u0645\u0646 \u0623\u0646 \u0627\u0644\u0645\u0644\u0641 \u0642\u062F \u0631\u064F\u0641\u0650\u0639 \u0628\u0634\u0643\u0644 \u0635\u062D\u064A\u062D.
    \u0625\u0630\u0627 \u0627\u0633\u062A\u0645\u0631\u062A \u0627\u0644\u0645\u0634\u0643\u0644\u0629\u060C \u0642\u062F \u062A\u062D\u062A\u0627\u062C \u0625\u0644\u0649 \u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0625\u0639\u062F\u0627\u062F "publicPath": \u0631\u062C\u0627\u0621\u064B \u0631\u0627\u062C\u0639 \u0648\u064A\u0643\u064A \u0631\u0641\u0644 \u0644\u0644\u062D\u0635\u0648\u0644 \u0639\u0644\u0649 \u0627\u0644\u0645\u0633\u0627\u0639\u062F\u0629.
error-wasm-mime-type =
    \u0648\u0627\u062C\u0647 \u0631\u0641\u0644 \u0645\u0634\u0643\u0644\u0629 \u0643\u0628\u064A\u0631\u0629 \u0623\u062B\u0646\u0627\u0621 \u0645\u062D\u0627\u0648\u0644\u0629 \u0627\u0644\u062A\u0647\u064A\u0626\u0629.
    \u062E\u0627\u062F\u0648\u0645 \u0627\u0644\u0648\u064A\u0628 \u0647\u0630\u0627 \u0644\u0627 \u064A\u062E\u062F\u0645 \u0645\u0644\u0641\u0627\u062A ". wasm" \u0645\u0639 \u0646\u0648\u0639 MIME \u0627\u0644\u0635\u062D\u064A\u062D.
    \u0625\u0630\u0627 \u0643\u0646\u062A \u0645\u0633\u0624\u0648\u0644 \u0627\u0644\u062E\u0627\u062F\u0645\u060C \u064A\u0631\u062C\u0649 \u0645\u0631\u0627\u062C\u0639\u0629 \u0648\u064A\u0643\u064A \u0631\u0641\u0644 \u0644\u0644\u062D\u0635\u0648\u0644 \u0639\u0644\u0649 \u0627\u0644\u0645\u0633\u0627\u0639\u062F\u0629.
error-invalid-swf =
    \u0644\u0627 \u064A\u0645\u0643\u0646 \u0644\u0631\u0641\u0644 \u062A\u062D\u0644\u064A\u0644 \u0627\u0644\u0645\u0644\u0641 \u0627\u0644\u0645\u0637\u0644\u0648\u0628.
    \u0627\u0644\u0633\u0628\u0628 \u0627\u0644\u0623\u0643\u062B\u0631 \u0625\u062D\u062A\u0645\u0627\u0644\u0627\u064B \u0647\u0648 \u0623\u0646 \u0627\u0644\u0645\u0644\u0641 \u0627\u0644\u0645\u0637\u0644\u0648\u0628 \u0644\u064A\u0633 \u0635\u0627\u0644\u062D\u064B\u0627.
error-swf-fetch =
    \u0641\u0634\u0644 \u0631\u0641\u0644 \u0641\u064A \u062A\u062D\u0645\u064A\u0644 \u0645\u0644\u0641 \u0641\u0644\u0627\u0634 SWF.
    \u0627\u0644\u0633\u0628\u0628 \u0627\u0644\u0623\u0643\u062B\u0631 \u0627\u062D\u062A\u0645\u0627\u0644\u064B\u0627 \u0647\u0648 \u0623\u0646 \u0627\u0644\u0645\u0644\u0641 \u0644\u0645 \u064A\u0639\u062F \u0645\u0648\u062C\u0648\u062F\u064B\u0627\u060C \u0644\u0630\u0644\u0643 \u0644\u0627 \u064A\u0648\u062C\u062F \u0634\u064A\u0621 \u0644\u064A\u062D\u0645\u0644\u0647 \u0631\u0641\u0644.
    \u062D\u0627\u0648\u0644 \u0627\u0644\u0627\u062A\u0635\u0627\u0644 \u0628\u0645\u0633\u0624\u0648\u0644 \u0627\u0644\u0645\u0648\u0642\u0639 \u0644\u0644\u062D\u0635\u0648\u0644 \u0639\u0644\u0649 \u0627\u0644\u0645\u0633\u0627\u0639\u062F\u0629.
error-swf-cors =
    \u0641\u0634\u0644 \u0631\u0641\u0644 \u0641\u064A \u062A\u062D\u0645\u064A\u0644 \u0645\u0644\u0641 \u0641\u0644\u0627\u0634 SWF.
    \u0645\u0646 \u0627\u0644\u0645\u062D\u062A\u0645\u0644 \u0623\u0646 \u0625\u062D\u0636\u0627\u0631 \u0627\u0644\u0645\u0644\u0641 \u0642\u062F \u062D\u064F\u0638\u0650\u0631 \u0628\u0648\u0627\u0633\u0637\u0629 \u0633\u064A\u0627\u0633\u0629 CORS.
    \u0625\u0630\u0627 \u0643\u0646\u062A \u0645\u0633\u0624\u0648\u0644 \u0627\u0644\u062E\u0627\u062F\u0645\u060C \u064A\u0631\u062C\u0649 \u0645\u0631\u0627\u062C\u0639\u0629 \u0631\u0641\u0644 \u0648\u064A\u0643\u064A \u0644\u0644\u062D\u0635\u0648\u0644 \u0639\u0644\u0649 \u0627\u0644\u0645\u0633\u0627\u0639\u062F\u0629.
error-wasm-cors =
    \u0641\u0634\u0644 \u0631\u0641\u0644 \u0641\u064A \u062A\u062D\u0645\u064A\u0644 \u0645\u0643\u0648\u0646 \u0645\u0644\u0641 ".wasm" \u0627\u0644\u0645\u0637\u0644\u0648\u0628.
    \u0645\u0646 \u0627\u0644\u0645\u062D\u062A\u0645\u0644 \u0623\u0646 \u0625\u062D\u0636\u0627\u0631 \u0627\u0644\u0645\u0644\u0641 \u0642\u062F \u062D\u064F\u0638\u0650\u0631 \u0628\u0648\u0627\u0633\u0637\u0629 \u0633\u064A\u0627\u0633\u0629 CORS.
    \u0625\u0630\u0627 \u0643\u0646\u062A \u0645\u0633\u0624\u0648\u0644 \u0627\u0644\u062E\u0627\u062F\u0645\u060C \u064A\u0631\u062C\u0649 \u0645\u0631\u0627\u062C\u0639\u0629 \u0631\u0641\u0644 \u0648\u064A\u0643\u064A \u0644\u0644\u062D\u0635\u0648\u0644 \u0639\u0644\u0649 \u0627\u0644\u0645\u0633\u0627\u0639\u062F\u0629.
error-wasm-invalid =
    \u0648\u0627\u062C\u0647 \u0631\u0641\u0644 \u0645\u0634\u0643\u0644\u0629 \u0643\u0628\u064A\u0631\u0629 \u0623\u062B\u0646\u0627\u0621 \u0645\u062D\u0627\u0648\u0644\u0629 \u0627\u0644\u062A\u0647\u064A\u0626\u0629.
    \u064A\u0628\u062F\u0648 \u0623\u0646 \u0647\u0630\u0647 \u0627\u0644\u0635\u0641\u062D\u0629 \u062A\u062D\u062A\u0648\u064A \u0639\u0644\u0649 \u0645\u0644\u0641\u0627\u062A \u0645\u0641\u0642\u0648\u062F\u0629 \u0623\u0648 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D\u0629 \u0644\u062A\u0634\u063A\u064A\u0644 \u0631\u0641\u0644.
    \u0625\u0630\u0627 \u0643\u0646\u062A \u0645\u0633\u0624\u0648\u0644 \u0627\u0644\u062E\u0627\u062F\u0645\u060C \u064A\u0631\u062C\u0649 \u0645\u0631\u0627\u062C\u0639\u0629 \u0648\u064A\u0643\u064A \u0631\u0641\u0644 \u0644\u0644\u062D\u0635\u0648\u0644 \u0639\u0644\u0649 \u0627\u0644\u0645\u0633\u0627\u0639\u062F\u0629.
error-wasm-download =
    \u0648\u0627\u062C\u0647 \u0631\u0641\u0644 \u0645\u0634\u0643\u0644\u0629 \u0643\u0628\u064A\u0631\u0629 \u0623\u062B\u0646\u0627\u0621 \u0645\u062D\u0627\u0648\u0644\u062A\u0647\u0627 \u0627\u0644\u062A\u0647\u064A\u0626\u0629.
    \u0647\u0630\u0627 \u064A\u0645\u0643\u0646 \u0623\u0646 \u064A\u062D\u0644 \u0646\u0641\u0633\u0647 \u0641\u064A \u0643\u062B\u064A\u0631 \u0645\u0646 \u0627\u0644\u0623\u062D\u064A\u0627\u0646\u060C \u0644\u0630\u0644\u0643 \u064A\u0645\u0643\u0646\u0643 \u0645\u062D\u0627\u0648\u0644\u0629 \u0625\u0639\u0627\u062F\u0629 \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0635\u0641\u062D\u0629.
    \u0648\u0625\u0644\u0627 \u064A\u0631\u062C\u0649 \u0627\u0644\u0627\u062A\u0635\u0627\u0644 \u0628\u0645\u062F\u064A\u0631 \u0627\u0644\u0645\u0648\u0642\u0639.
error-wasm-disabled-on-edge =
    \u0641\u0634\u0644 Ruffle \u0641\u064A \u062A\u062D\u0645\u064A\u0644 \u0645\u0643\u0648\u0646 \u0627\u0644\u0645\u0644\u0641 ".wasm" \u0627\u0644\u0645\u0637\u0644\u0648\u0628.
    \u0644\u0625\u0635\u0644\u0627\u062D \u0647\u0630\u0647 \u0627\u0644\u0645\u0634\u0643\u0644\u0629\u060C \u062D\u0627\u0648\u0644 \u0641\u062A\u062D \u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0645\u062A\u0635\u0641\u062D\u0643\u060C \u062B\u0645 \u0625\u0646\u0642\u0631 \u0641\u0648\u0642 "\u0627\u0644\u062E\u0635\u0648\u0635\u064A\u0629\u060C \u0627\u0644\u0628\u062D\u062B\u060C \u0627\u0644\u062E\u062F\u0645\u0627\u062A"\u060C \u0648\u0627\u0644\u062A\u0645\u0631\u064A\u0631 \u0644\u0623\u0633\u0641\u0644\u060C \u0648\u0625\u064A\u0642\u0627\u0641 "\u062A\u0639\u0632\u064A\u0632 \u0623\u0645\u0627\u0646\u0643 \u0639\u0644\u0649 \u0627\u0644\u0648\u064A\u0628".
    \u0647\u0630\u0627 \u0633\u064A\u0633\u0645\u062D \u0644\u0645\u062A\u0635\u0641\u062D\u0643 \u0628\u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0645\u0644\u0641\u0627\u062A ".wasm" \u0627\u0644\u0645\u0637\u0644\u0648\u0628\u0629.
    \u0625\u0630\u0627 \u0625\u0633\u062A\u0645\u0631\u062A \u0627\u0644\u0645\u0634\u0643\u0644\u0629\u060C \u0642\u062F \u062A\u062D\u062A\u0627\u062C \u0625\u0644\u0649 \u0625\u0633\u062A\u062E\u062F\u0627\u0645 \u0645\u062A\u0635\u0641\u062D \u0623\u062E\u0631.
error-wasm-unsupported-browser =
    \u0644\u0627 \u064A\u062F\u0639\u0645 \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0627\u0644\u0630\u064A \u062A\u0633\u062A\u062E\u062F\u0645\u0647 \u0627\u0645\u062A\u062F\u0627\u062F\u0627\u062A WebAssembly \u0627\u0644\u0630\u064A \u064A\u062A\u0637\u0644\u0628\u0647 \u0631\u0641\u0644 \u0644\u062A\u0634\u063A\u064A\u0644\u0647.
    \u0631\u062C\u0627\u0621\u064B \u0627\u0646\u062A\u0642\u0644 \u0644\u0645\u062A\u0635\u0641\u062D \u062F\u0627\u0639\u0645.
    \u064A\u0645\u0643\u0646\u0643 \u0625\u064A\u062C\u0627\u062F \u0644\u0627\u0626\u062D\u0629 \u0644\u0644\u0645\u062A\u0635\u0641\u062D\u0627\u062A \u0627\u0644\u062F\u0627\u0639\u0645\u0629 \u0641\u064A \u0627\u0644\u0648\u064A\u0643\u064A.
error-javascript-conflict =
    \u0648\u0627\u062C\u0647 \u0631\u0641\u0644 \u0645\u0634\u0643\u0644\u0629 \u0643\u0628\u064A\u0631\u0629 \u0623\u062B\u0646\u0627\u0621 \u0645\u062D\u0627\u0648\u0644\u0629 \u0627\u0644\u062A\u0647\u064A\u0626\u0629.
    \u064A\u0628\u062F\u0648 \u0623\u0646 \u0647\u0630\u0647 \u0627\u0644\u0635\u0641\u062D\u0629 \u062A\u0633\u062A\u062E\u062F\u0645 \u0643\u0648\u062F \u062C\u0627\u0641\u0627 \u0633\u0643\u0631\u064A\u0628\u062A \u0627\u0644\u0630\u064A \u064A\u062A\u0639\u0627\u0631\u0636 \u0645\u0639 \u0631\u0641\u0644.
    \u0625\u0630\u0627 \u0643\u0646\u062A \u0645\u0633\u0624\u0648\u0644 \u0627\u0644\u062E\u0627\u062F\u0645\u060C \u0641\u0625\u0646\u0646\u0627 \u0646\u062F\u0639\u0648\u0643 \u0625\u0644\u0649 \u0645\u062D\u0627\u0648\u0644\u0629 \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0645\u0644\u0641 \u0639\u0644\u0649 \u0635\u0641\u062D\u0629 \u0641\u0627\u0631\u063A\u0629.
error-javascript-conflict-outdated = \u064A\u0645\u0643\u0646\u0643 \u0623\u064A\u0636\u064B\u0627 \u0645\u062D\u0627\u0648\u0644\u0629 \u062A\u062D\u0645\u064A\u0644 \u0646\u0633\u062E\u0629 \u0623\u062D\u062F\u062B \u0645\u0646 \u0631\u0641\u0644 \u0627\u0644\u062A\u064A \u0642\u062F \u062A\u062D\u0644 \u0627\u0644\u0645\u0634\u0643\u0644\u0629 (\u0627\u0644\u0646\u0633\u062E\u0629 \u0627\u0644\u062D\u0627\u0644\u064A\u0629 \u0642\u062F\u064A\u0645\u0629: { $buildDate }).
error-csp-conflict =
    \u0648\u0627\u062C\u0647 Ruffle \u0645\u0634\u0643\u0644\u0629 \u0643\u0628\u064A\u0631\u0629 \u0623\u062B\u0646\u0627\u0621 \u0645\u062D\u0627\u0648\u0644\u0629 \u0627\u0644\u062A\u0647\u064A\u0626\u0629.
    \u0644\u0627 \u062A\u0633\u0645\u062D \u0633\u064A\u0627\u0633\u0629 \u0623\u0645\u0627\u0646 \u0627\u0644\u0645\u062D\u062A\u0648\u0649 \u0644\u062E\u0627\u062F\u0645 \u0627\u0644\u0648\u064A\u0628 \u0647\u0630\u0627 \u0628\u062A\u0634\u063A\u064A\u0644 \u0645\u0643\u0648\u0646 ".wasm" \u0627\u0644\u0645\u0637\u0644\u0648\u0628.
    \u0625\u0630\u0627 \u0643\u0646\u062A \u0645\u0633\u0624\u0648\u0644 \u0627\u0644\u062E\u0627\u062F\u0645\u060C \u064A\u0631\u062C\u0649 \u0627\u0644\u0631\u062C\u0648\u0639 \u0625\u0644\u0649 \u0648\u064A\u0643\u064A Ruffle \u0644\u0644\u062D\u0635\u0648\u0644 \u0639\u0644\u0649 \u0627\u0644\u0645\u0633\u0627\u0639\u062F\u0629.
error-unknown =
    \u0648\u0627\u062C\u0647 \u0631\u0641\u0644 \u0645\u0634\u0643\u0644\u0629 \u0643\u0628\u064A\u0631\u0629 \u0623\u062B\u0646\u0627\u0621 \u0645\u062D\u0627\u0648\u0644\u0629 \u0639\u0631\u0636 \u0645\u062D\u062A\u0648\u0649 \u0627\u0644\u0641\u0644\u0627\u0634 \u0647\u0630\u0627.
    { $outdated ->
        [true] \u0625\u0630\u0627 \u0643\u0646\u062A \u0645\u0633\u0624\u0648\u0644 \u0627\u0644\u062E\u0627\u062F\u0645\u060C \u064A\u0631\u062C\u0649 \u0645\u062D\u0627\u0648\u0644\u0629 \u062A\u062D\u0645\u064A\u0644 \u0625\u0635\u062F\u0627\u0631 \u0623\u062D\u062F\u062B \u0645\u0646 \u0631\u0641\u0644 (\u0627\u0644\u0646\u0633\u062E\u0629 \u0627\u0644\u062D\u0627\u0644\u064A\u0629 \u0642\u062F\u064A\u0645\u0629: { $buildDate }).
       *[false] \u0644\u064A\u0633 \u0645\u0646 \u0627\u0644\u0645\u0641\u062A\u0631\u0636 \u0623\u0646 \u064A\u062D\u062F\u062B \u0647\u0630\u0627\u060C \u0644\u0630\u0644\u0643 \u0646\u062D\u0646 \u0646\u0642\u062F\u0631 \u062D\u0642\u064B\u0627 \u0625\u0630\u0627 \u0628\u0644\u063A\u062A \u0639\u0646 \u0627\u0644\u062E\u0637\u0623!
    }
`,"save-manager.ftl":`save-delete-prompt = \u0647\u0644 \u0623\u0646\u062A \u0645\u062A\u0623\u0643\u062F \u0623\u0646\u0643 \u062A\u0631\u064A\u062F \u062D\u0630\u0641 \u0645\u0644\u0641 \u0627\u0644\u062D\u0641\u0638 \u0647\u0630\u0627\u061F
save-reload-prompt =
    \u0627\u0644\u0637\u0631\u064A\u0642\u0629 \u0627\u0644\u0648\u062D\u064A\u062F\u0629 \u0644\u0640 { $action ->
        [delete] \u062D\u0630\u0641
       *[replace] \u0625\u0633\u062A\u0628\u062F\u0627\u0644
    } \u0645\u0644\u0641 \u0627\u0644\u062D\u0641\u0638 \u0647\u0630\u0627 \u062F\u0648\u0646 \u062A\u0639\u0627\u0631\u0636 \u0645\u062D\u062A\u0645\u0644 \u0647\u064A \u0625\u0639\u0627\u062F\u0629 \u062A\u062D\u0645\u064A\u0644 \u0647\u0630\u0647 \u0627\u0644\u0635\u0641\u062D\u0629. \u0647\u0644 \u062A\u0631\u063A\u0628 \u0641\u064A \u0627\u0644\u0645\u062A\u0627\u0628\u0639\u0629 \u0639\u0644\u0649 \u0623\u064A \u062D\u0627\u0644\u061F
save-download = \u062D\u0645\u0651\u0644
save-replace = \u0625\u0633\u062A\u0628\u062F\u0644
save-delete = \u0625\u062D\u0630\u0641
save-backup-all = \u062D\u0645\u0651\u0644 \u062C\u0645\u064A\u0639 \u0645\u0644\u0641\u0627\u062A \u0627\u0644\u062D\u0641\u0638
`,"volume-controls.ftl":`volume-controls-mute = \u0625\u0643\u062A\u0645
volume-controls-unmute = \u0623\u0644\u063A\u0650 \u0627\u0644\u0643\u062A\u0645
`},"bs-BA":{"context_menu.ftl":`context-menu-download-swf = Preuzmite SWF datoteku
context-menu-copy-debug-info = Kopiraj informacije o otklanjanju gre\u0161aka
context-menu-open-save-manager = Otvori upravitelj spremanja
context-menu-about-ruffle =
    { $flavor ->
    [extension] O ekstenziji Ruffle-a ({ $version })
    *[other] O Ruffle-u ({ $version })
    }
context-menu-hide = Sakrij ovaj meni
context-menu-exit-fullscreen = Izlaz iz re\u017Eima punog ekrana
context-menu-enter-fullscreen = Pre\u0111i na cijeli ekran
context-menu-volume-controls = Kontrole ja\u010Dine zvuka
`,"messages.ftl":`message-cant-embed =
    Ruffle nije mogao pokrenuti Flash ugra\u0111en na ovoj stranici.
    Mo\u017Eete poku\u0161ati otvoriti datoteku u zasebnoj kartici kako biste izbjegli ovaj problem.
message-restored-from-bfcache =
    Va\u0161 preglednik je vratio ovaj Flash sadr\u017Eaj iz prethodne sesije.
    Molimo vas da ponovo u\u010Ditate stranicu za novi po\u010Detak.
panic-title = Ne\u0161to je po\u0161lo po zlu :(
more-info = Dodatne informacije
run-anyway = Ipak pokreni
continue = Nastavi
report-bug = Prijavi gre\u0161ku
update-ruffle = A\u017Euriraj Ruffle
ruffle-demo = Web probna verzija
ruffle-desktop = Desktop aplikacija
ruffle-wiki = Pogledaj Ruffle Wiki
enable-hardware-acceleration = Izgleda da je hardversko ubrzanje onemogu\u0107eno. Iako Ruffle mo\u017Eda radi, mogu\u0107e je da je vrlo spor. Mo\u017Eete saznati kako omogu\u0107iti hardversko ubrzanje slijede\u0107i link ispod:
enable-hardware-acceleration-link = \u010Cesto postavljana pitanja - Hardversko ubrzanje u Chromeu
view-error-details = Prika\u017Ei detalje gre\u0161ke
open-in-new-tab = Otvori u novoj kartici
click-to-unmute = Kliknite da biste uklju\u010Dili zvuk
clipboard-message-title = Kopiranje i naljepljivanje u Ruffle-u
clipboard-message-description =
    { $variant ->
    *[unsupported] Va\u0161 preglednik ne podr\u017Eava potpuni pristup me\u0111uspremniku,
    [access-denied] Pristup me\u0111uspremniku je odbijen,
    } ali uvijek mo\u017Eete koristiti ove pre\u010Dice:
clipboard-message-copy = { " " } za kopiranje
clipboard-message-cut = { " " } za isijecanje
clipboard-message-paste = { " " } za lijepljenje
error-canvas-reload = Nije mogu\u0107e ponovo u\u010Ditati renderer kada je renderer ve\u0107 u upotrebi.
error-file-protocol =
    Izgleda da koristite Ruffle na protokolu "file:".
    Ovo ne funkcioni\u0161e jer preglednici blokiraju mnoge funkcije iz sigurnosnih razloga.
    Umjesto toga, preporu\u010Dujemo vam da postavite lokalni server ili koristite web probnu verziju ili aplikaciju.
error-javascript-config =
    Ruffle je nai\u0161ao na ozbiljan problem zbog pogre\u0161ne konfiguracije JavaScript-a.
    Ako ste administrator servera, preporu\u010Dujemo vam da provjerite detalje gre\u0161ke kako biste saznali koji parametar uzrokuje problem. Tako\u0111er mo\u017Eete konsultovati Ruffle wiki za pomo\u0107.
error-wasm-not-found =
    Ruffle nije uspio u\u010Ditati potrebnu komponentu datoteke ".wasm".
    Ako ste administrator servera, provjerite je li datoteka ispravno otpremljena.
    Ako problem i dalje postoji, mo\u017Eda \u0107ete morati koristiti postavku "publicPath": obratite se Ruffle wiki stranici za pomo\u0107.
error-wasm-mime-type =
    Ruffle je nai\u0161ao na ozbiljan problem prilikom poku\u0161aja inicijalizacije.
    Ovaj web server ne poslu\u017Euje ".wasm" datoteke s ispravnim MIME tipom.
    Ako ste administrator servera, molimo vas da se obratite Ruffle wiki stranici za pomo\u0107.
error-invalid-swf =
    Ruffle ne mo\u017Ee analizirati tra\u017Eenu datoteku.
    Najvjerovatniji razlog je taj \u0161to tra\u017Eena datoteka nije va\u017Ee\u0107i SWF.
error-swf-fetch =
    Ruffle nije uspio u\u010Ditati Flash SWF datoteku.
    Najvjerovatniji razlog je taj \u0161to datoteka vi\u0161e ne postoji, tako da Ruffle nema \u0161ta u\u010Ditati.
    Poku\u0161ajte kontaktirati administratora web stranice za pomo\u0107.
error-swf-cors =
    Ruffle nije uspio u\u010Ditati Flash SWF datoteku.
    Pristup za preuzimanje je vjerovatno blokiran CORS politikom.
    Ako ste administrator servera, obratite se Ruffle wiki stranici za pomo\u0107.
error-wasm-cors =
    Ruffle nije uspio u\u010Ditati potrebnu komponentu datoteke ".wasm".
    Pristup dohvatu je vjerovatno blokiran CORS politikom.
    Ako ste administrator servera, obratite se Ruffle wiki stranici za pomo\u0107.
error-wasm-invalid =
    Ruffle je nai\u0161ao na ozbiljan problem prilikom poku\u0161aja inicijalizacije.
    Izgleda da ovoj stranici nedostaju ili su datoteke neva\u017Ee\u0107e za pokretanje Rufflea.
    Ako ste administrator servera, pogledajte Ruffle wiki za pomo\u0107.
error-wasm-download =
    Ruffle je nai\u0161ao na ozbiljan problem prilikom poku\u0161aja inicijalizacije.
    Ovo se \u010Desto mo\u017Ee rije\u0161iti jednostavnim ponovnim u\u010Ditavanjem stranice.
    U suprotnom, kontaktirajte administratora stranice.
error-wasm-disabled-on-edge =
    Ruffle nije uspio u\u010Ditati potrebnu komponentu datoteke ".wasm".
    Da biste rije\u0161ili ovaj problem, poku\u0161ajte otvoriti postavke preglednika, kliknuti na "Privatnost, pretraga i usluge", pomaknuti se prema dolje i isklju\u010Diti "Pobolj\u0161anje web sigurnosti".
    Ovo \u0107e omogu\u0107iti va\u0161em pregledniku da u\u010Dita potrebne datoteke ".wasm".
    Ako problem i dalje postoji, mo\u017Eda \u0107ete morati koristiti drugi preglednik.
error-wasm-unsupported-browser =
    Preglednik koji koristite ne podr\u017Eava WebAssembly ekstenzije potrebne za rad Ruffle-a.
    Molimo vas da pre\u0111ete na podr\u017Eani preglednik.
    Popis podr\u017Eanih preglednika mo\u017Eete prona\u0107i na Wiki stranici.
error-javascript-conflict =
    Ruffle je nai\u0161ao na ozbiljan problem prilikom poku\u0161aja inicijalizacije.
    Izgleda da ova stranica koristi JavaScript kod koji je u sukobu sa Ruffleom.
    Ako ste administrator servera, pozivamo vas da poku\u0161ate otpremiti datoteku na praznu stranicu.
error-javascript-conflict-outdated = Tako\u0111er mo\u017Eete poku\u0161ati prenijeti noviju verziju Rufflea koja bi mogla rije\u0161iti problem (trenutna verzija je zastarjela: { $buildDate }).
error-csp-conflict =
    Ruffle je nai\u0161ao na ozbiljan problem prilikom poku\u0161aja inicijalizacije.
    Politike sigurnosti sadr\u017Eaja ovog web servera ne dozvoljavaju pokretanje potrebne komponente ".wasm".
    Ako ste administrator servera, obratite se Ruffle wiki stranici za pomo\u0107.
error-unknown =
    Ruffle je nai\u0161ao na ozbiljan problem prilikom poku\u0161aja prikazivanja ovog Flash sadr\u017Eaja.
    { $outdated ->
    [true] Ako ste administrator servera, poku\u0161ajte prenijeti noviju verziju Rufflea (trenutna verzija je zastarjela: { $buildDate }).
    *[false] Ovo se ne bi trebalo dogoditi, pa bismo vam bili jako zahvalni ako biste prijavili gre\u0161ku!
    }
`,"save-manager.ftl":`save-delete-prompt = Jeste li sigurni da \u017Eelite izbrisati ovu sa\u010Duvanu datoteku?
save-reload-prompt =
    Jedini na\u010Din da { $action ->
    [delete] izbri\u0161ete
    *[replace] zamijenite
    } ovu sa\u010Duvanu datoteku bez potencijalnog konflikta je da ponovo u\u010Ditate ovaj sadr\u017Eaj. \u017Delite li ipak nastaviti?
save-download = Preuzmite
save-replace = Zamijeni
save-delete = Izbri\u0161i
save-backup-all = Preuzmi sve sa\u010Duvane datoteke
`,"volume-controls.ftl":`volume-controls-mute = Isklju\u010Di zvuk
volume-controls-unmute = Uklju\u010Di zvuk
`},"ca-ES":{"context_menu.ftl":`context-menu-download-swf = Baixa el fitxer SWF
context-menu-copy-debug-info = Copia la informaci\xF3 de depuraci\xF3
context-menu-open-save-manager = Obre el gestor d'emmagatzematge
context-menu-about-ruffle =
    { $flavor ->
        [extension] Quant a l'extensi\xF3 de Ruffle ({ $version })
       *[other] Quant a Ruffle ({ $version })
    }
context-menu-hide = Amaga aquest men\xFA
context-menu-exit-fullscreen = Surt de la pantalla completa
context-menu-enter-fullscreen = Pantalla completa
context-menu-volume-controls = Controls de volum
`,"messages.ftl":`message-cant-embed =
    Ruffle no ha pogut executar el contingut Flash incrustat en aquesta p\xE0gina.
    Podeu provar d'obrir el fitxer en una pestanya a part per evitar aquest problema.
panic-title = Alguna cosa ha fallat :(
more-info = M\xE9s informaci\xF3
run-anyway = Reprodueix igualment
continue = Continua
report-bug = Informa d'un error
update-ruffle = Actualitza Ruffle
ruffle-demo = Demostraci\xF3 web
ruffle-desktop = Aplicaci\xF3 d'escriptori
ruffle-wiki = Obre la wiki de Ruffle
enable-hardware-acceleration-link = FAQ - Acceleraci\xF3 per Hardware a Chrome
view-error-details = Mostra detalls de l'error
open-in-new-tab = Obre en una pestanya nova
click-to-unmute = Feu clic per activar el so
clipboard-message-title = Copiar i enganxar en Ruffle
error-file-protocol =
    Sembla que esteu executant Ruffle al protocol "file:".
    Aix\xF2 no funcionar\xE0 perqu\xE8 els navegadors bloquegen moltes caracter\xEDstiques per raons de seguretat. En comptes d'aix\xF2, us suggerim que configureu un servidor local o b\xE9 utilitzeu la demostraci\xF3 web o l'aplicaci\xF3 d'escriptori.
error-javascript-config =
    Ruffle ha topat amb un problema greu a causa d'una configuraci\xF3 JavaScript err\xF2nia.
    Si sou l'administrador del servidor, us suggerim que comproveu els detalls de l'error per determinar el par\xE0metre culpable.
    Tamb\xE9 podeu consultar la wiki del Ruffle per obtenir ajuda.
error-wasm-not-found =
    Ruffle no ha pogut carregar el component de fitxer ".wasm" necessari.
    Si sou l'administrador del servidor, si us plau, comproveu que el fitxer ha estat carregat correctament.
    Si el problema continua, \xE9s possible que h\xE0giu d'utilitzar el par\xE1metre "publicPath": us preguem que consulteu la wiki de Ruffle per obtenir ajuda.
error-wasm-mime-type =
    Ruffle ha topat amb un problema greu mentre provava d'inicialitzar-se.
    Aquest servidor no est\xE0 servint els fitxers ".wasm" amb el tipus MIME adequat.
    Si sou l'administrador del servidor, us preguem que consulteu la wiki de Ruffle per obtenir ajuda.
error-invalid-swf =
    Ruffle no ha pogut llegir el fitxer sol\xB7licitat.
    La ra\xF3 m\xE9s probable \xE9s que no sigui un fitxer SWF v\xE0lid.
error-swf-fetch =
    Ruffle no ha pogut carregar el fitxer SWF Flash.
    La ra\xF3 m\xE9s probable \xE9s que el fitxer ja no existeixi, aix\xED que no hi ha res que el Ruffle pugui carregar.
    Proveu de contactar a l'administrador del lloc per obtenir ajuda.
error-swf-cors =
    Ruffle no ha pogut carregar el fitxer SWF Flash.
    \xC9s probable que l'acc\xE9s a la c\xE0rrega hagi estat denegat per una pol\xEDtica CORS.
    Si sou l'administrador del servidor, us preguem que consulteu la wiki del Ruffle per obtenir ajuda.
error-wasm-cors =
    Ruffle no ha pogut carregar el component de fitxer ".wasm" necessari.
    \xC9s probable que l'acc\xE9s a la c\xE0rrega hagi estat denegat per una pol\xEDtica CORS.
    Si sou l'administrador del servidor, us preguem que consulteu la wiki del Ruffle per obtenir ajuda.
error-wasm-invalid =
    Ruffle ha topat amb un problema greu mentre provava d'inicialitzar-se.
    Sembla que a aquest lloc li manquen fitxers o aquests no s\xF3n v\xE0lids per a l'execuci\xF3 de Ruffle.
    Si sou l'administrador del servidor, us preguem que consulteu la wiki de Ruffle per obtenir ajuda.
error-wasm-download =
    Ruffle ha topat amb un problema greu mentre provava d'inicialitzar-se.
    Aix\xF2 sovint aix\xF2 pot resoldre's sol, aix\xED que podeu provar de recarregar la p\xE0gina.
    En cas contrari, us preguem que contacteu l'administrador del lloc.
error-wasm-disabled-on-edge =
    Ruffle no ha pogut carregar el component de fitxer ".wasm" necessari.
    Per a arreglar-ho, proveu d'obrir els par\xE0metres del navegador, feu clic sobre "Privadesa, cerca i serveis", i desactiveu "Prevenci\xF3 de seguiment".
    Aix\xF2 permetr\xE0 que el vostre navegador carregui els fitxers ".wasm" necessaris.
    Si el problema continua, possiblement haureu d'utilitzar un altre navegador.
error-javascript-conflict =
    Ruffle ha topat amb un problema greu mentre provava d'inicialitzar-se.
    Sembla que aquest lloc fa servir codi JavaScript que entra en conflicte amb Ruffle.
    Si sou l'administrador del servidor, us preguem que consulteu la wiki de Ruffle per obtenir ajuda.
error-javascript-conflict-outdated = Tamb\xE9 podeu provar de carregar una versi\xF3 m\xE9s recent de Ruffle que podria resoldre el problema (la compilaci\xF3 actual est\xE0 desactualitzada: { $buildDate }).
error-csp-conflict =
    Ruffle ha topat amb un problema greu mentre provava d'inicialitzar-se.
    La pol\xEDtica de seguretat del contingut (CSP) no permet l'execuci\xF3 del component ".wasm" necessari.
    Si sou l'administrador del servidor, us preguem que consulteu la wiki de Ruffle per obtenir ajuda.
error-unknown =
    Ruffle ha topat amb un problema greu mentre provava de mostrar aquest contingut Flash.
    { $outdated ->
        [true] Si sou l'administrador del servidor, us preguem que proveu de carregar una versi\xF3 m\xE9s recent de Ruffle (la compilaci\xF3 actual est\xE0 desactualitzada: { $buildDate }).
       *[false] Aix\xF2 no hauria d'haver passat, aix\xED que us agrair\xEDem molt que n'inform\xE9ssiu l'error!
    }
`,"save-manager.ftl":`save-delete-prompt = Segur que vols esborrar aquest fitxer desat?
save-reload-prompt =
    L'\xFAnica forma d{ $action ->
        [delete] 'eliminar
       *[replace] e substituir
    } aquest fitxer desat sense crear un potencial conflicte \xE9s recarregant el contingut. Voleu continuar igualment?
save-download = Baixa
save-replace = Substitueix
save-delete = Elimina
save-backup-all = Baixa tots els fitxers desats
`,"volume-controls.ftl":`volume-controls-mute = Silenci
`},"cs-CZ":{"context_menu.ftl":`context-menu-download-swf = St\xE1hnout SWF
context-menu-copy-debug-info = Zkop\xEDrovat debug info
context-menu-open-save-manager = Otev\u0159\xEDt spr\xE1vce ulo\u017Een\xED
context-menu-about-ruffle =
    { $flavor ->
         [extension] O Ruffle roz\u0161\xED\u0159en\xED ({ $version })
        *[other] O Ruffle ({ $version })
    }
context-menu-hide = Skr\xFDt menu
context-menu-exit-fullscreen = Ukon\u010Dit re\u017Eim cel\xE9 obrazovky
context-menu-enter-fullscreen = P\u0159ej\xEDt do re\u017Eimu cel\xE9 obrazovky
context-menu-volume-controls = Ovl\xE1d\xE1n\xED hlasitosti
`,"messages.ftl":`message-cant-embed =
    Ruffle nemohl spustit Flash vlo\u017Een\xFD na t\xE9to str\xE1nce.
    M\u016F\u017Eete se pokusit otev\u0159\xEDt soubor na samostatn\xE9 kart\u011B, abyste se vyhnuli tomuto probl\xE9mu.
message-restored-from-bfcache =
    V\xE1\u0161 prohl\xED\u017Ee\u010D obnovil tento Flash obsah z p\u0159edchoz\xED relace.
    Chcete-li za\u010D\xEDt znovu, znovu na\u010Dt\u011Bte str\xE1nku.
panic-title = N\u011Bco se pokazilo :(
more-info = Dal\u0161\xED informace
run-anyway = P\u0159esto spustit
continue = Pokra\u010Dovat
report-bug = Nahl\xE1sit chybu
update-ruffle = Aktualizovat Ruffle
ruffle-demo = Web Demo
ruffle-desktop = Desktopov\xE1 aplikace
ruffle-wiki = Zobrazit Ruffle Wiki
enable-hardware-acceleration = Zd\xE1 se, \u017Ee hardwarov\xE1 akcelerace je vypnut\xE1. I kdy\u017E Ruffle funguje spr\xE1vn\u011B, m\u016F\u017Ee b\xFDt nep\u0159im\u011B\u0159en\u011B pomal\xFD. Jak povolit hardwarovou akceleraci zjist\xEDte na tomto odkazu:
enable-hardware-acceleration-link = \u010Cast\xE9 dotazy - Hardwarov\xE1 akcelerace Chrome
view-error-details = Zobrazit podrobnosti o chyb\u011B
open-in-new-tab = Otev\u0159\xEDt na nov\xE9 kart\u011B
click-to-unmute = Kliknut\xEDm zru\u0161\xEDte ztlumen\xED
clipboard-message-title = Kop\xEDrov\xE1n\xED a vkl\xE1d\xE1n\xED v Ruffle
clipboard-message-description =
    { $variant ->
       *[unsupported] V\xE1\u0161 prohl\xED\u017Ee\u010D nepodporuje pln\xFD p\u0159\xEDstup ke schr\xE1nce,
        [access-denied] P\u0159\xEDstup ke schr\xE1nce byl odep\u0159en,
    } ale m\xEDsto toho m\u016F\u017Eete v\u017Edy pou\u017E\xEDt tyto zkratky:
clipboard-message-copy = { " " } pro kop\xEDrov\xE1n\xED
clipboard-message-cut = { " " } pro vyst\u0159ihov\xE1n\xED
clipboard-message-paste = { " " } pro vkl\xE1d\xE1n\xED
error-canvas-reload = Nelze znovu na\u010D\xEDst pomoc\xED vykreslova\u010De pl\xE1tna, pokud je vykreslova\u010D pl\xE1tna ji\u017E pou\u017E\xEDv\xE1n.
error-file-protocol =
    Zd\xE1 se, \u017Ee pou\u017E\xEDv\xE1te Ruffle na protokolu "file:".
    To nen\xED mo\u017En\xE9, proto\u017Ee prohl\xED\u017Ee\u010De blokuj\xED fungov\xE1n\xED mnoha funkc\xED z bezpe\u010Dnostn\xEDch d\u016Fvod\u016F.
    Nam\xEDsto toho v\xE1m doporu\u010Dujeme nastavit lok\xE1ln\xED server nebo pou\u017E\xEDt web demo \u010Di desktopovou aplikaci.
error-javascript-config =
    Ruffle narazil na probl\xE9m v d\u016Fsledku nespr\xE1vn\xE9 konfigurace JavaScriptu.
    Pokud jste spr\xE1vcem serveru, doporu\u010Dujeme v\xE1m zkontrolovat podrobnosti o chyb\u011B, abyste zjistili, kter\xFD parametr je vadn\xFD.
    Pomoc m\u016F\u017Eete z\xEDskat tak\xE9 na wiki Ruffle.
error-wasm-not-found =
    Ruffle se nepoda\u0159ilo na\u010D\xEDst po\u017Eadovanou komponentu souboru \u201E.wasm\u201C.
    Pokud jste spr\xE1vcem serveru, zkontrolujte, zda byl soubor spr\xE1vn\u011B nahr\xE1n.
    Pokud probl\xE9m p\u0159etrv\xE1v\xE1, mo\u017En\xE1 budete muset pou\u017E\xEDt nastaven\xED \u201EpublicPath\u201C: pomoc naleznete na wiki Ruffle.
error-wasm-mime-type =
    Ruffle narazil na probl\xE9m p\u0159i pokusu o inicializaci.
    Tento webov\xFD server neposkytuje soubory \u201E.wasm\u201C se spr\xE1vn\xFDm typem MIME.
    Pokud jste spr\xE1vcem serveru, n\xE1pov\u011Bdu najdete na Ruffle wiki.
error-invalid-swf =
    Ruffle nem\u016F\u017Ee zpracovat po\u017Eadovan\xFD soubor.
    Nejpravd\u011Bpodobn\u011Bj\u0161\xEDm d\u016Fvodem je, \u017Ee po\u017Eadovan\xFD soubor nen\xED platn\xFDm souborem SWF.
error-swf-fetch =
    Ruffle se nepoda\u0159ilo na\u010D\xEDst SWF soubor Flash.
    Nejpravd\u011Bpodobn\u011Bj\u0161\xEDm d\u016Fvodem je, \u017Ee soubor ji\u017E neexistuje, tak\u017Ee Ruffle nem\xE1 co na\u010D\xEDst.
    Zkuste po\u017E\xE1dat o pomoc spr\xE1vce webu.
error-swf-cors =
    Ruffle se nepoda\u0159ilo na\u010D\xEDst SWF soubor Flash.
    P\u0159\xEDstup k na\u010D\xEDt\xE1n\xED byl pravd\u011Bpodobn\u011B zablokov\xE1n politikou CORS.
    Pokud jste spr\xE1vcem serveru, n\xE1pov\u011Bdu najdete na Ruffle wiki.
error-wasm-cors =
    Ruffle se nepoda\u0159ilo na\u010D\xEDst po\u017Eadovanou komponentu souboru \u201E.wasm\u201C.
    P\u0159\xEDstup k na\u010D\xEDt\xE1n\xED byl pravd\u011Bpodobn\u011B zablokov\xE1n politikou CORS.
    Pokud jste spr\xE1vcem serveru, n\xE1pov\u011Bdu najdete na Ruffle wiki.
error-wasm-invalid =
    Ruffle narazil na probl\xE9m p\u0159i pokusu o inicializaci.
    Zd\xE1 se, \u017Ee na t\xE9to str\xE1nce chyb\xED nebo jsou neplatn\xE9 soubory ke spu\u0161t\u011Bn\xED Ruffle.
    Pokud jste spr\xE1vcem serveru, n\xE1pov\u011Bdu najdete na Ruffle wiki.
error-wasm-download =
    Ruffle narazil na probl\xE9m p\u0159i pokusu o inicializaci.
    Probl\xE9m se m\u016F\u017Ee vy\u0159e\u0161it i s\xE1m, tak\u017Ee m\u016F\u017Eete zkusit str\xE1nku na\u010D\xEDst znovu.
    V opa\u010Dn\xE9m p\u0159\xEDpad\u011B kontaktujte administr\xE1tora str\xE1nky.
error-wasm-disabled-on-edge =
    Ruffle se nepoda\u0159ilo na\u010D\xEDst po\u017Eadovanou komponentu souboru \u201E.wasm\u201C.
    Chcete-li tento probl\xE9m vy\u0159e\u0161it, zkuste otev\u0159\xEDt nastaven\xED prohl\xED\u017Ee\u010De, klikn\u011Bte na polo\u017Eku \u201EOchrana osobn\xEDch \xFAdaj\u016F, vyhled\xE1v\xE1n\xED a slu\u017Eby\u201C, p\u0159ejd\u011Bte dol\u016F a vypn\u011Bte mo\u017Enost \u201EZvy\u0161te svou bezpe\u010Dnost na webu\u201C.
    Va\u0161emu prohl\xED\u017Ee\u010Di to umo\u017En\xED na\u010D\xEDst po\u017Eadovan\xE9 soubory \u201E.wasm\u201C.
    Pokud probl\xE9m p\u0159etrv\xE1v\xE1, budete mo\u017En\xE1 muset pou\u017E\xEDt jin\xFD prohl\xED\u017Ee\u010D.
error-wasm-unsupported-browser =
    Prohl\xED\u017Ee\u010D, kter\xFD pou\u017E\xEDv\xE1te, nepodporuje roz\u0161\xED\u0159en\xED WebAssembly, kter\xE9 Ruffle vy\u017Eaduje ke spu\u0161t\u011Bn\xED.
    P\u0159ejd\u011Bte na podporovan\xFD prohl\xED\u017Ee\u010D.
    Seznam podporovan\xFDch prohl\xED\u017Ee\u010D\u016F naleznete na Wiki.
error-javascript-conflict =
    Ruffle narazil na probl\xE9m p\u0159i pokusu o inicializaci.
    Zd\xE1 se, \u017Ee tato str\xE1nka pou\u017E\xEDv\xE1 k\xF3d JavaScript, kter\xFD je v konfliktu s Ruffle.
    Pokud jste spr\xE1vcem serveru, doporu\u010Dujeme v\xE1m zkusit na\u010D\xEDst soubor na pr\xE1zdnou str\xE1nku.
error-javascript-conflict-outdated = M\u016F\u017Eete se tak\xE9 pokusit nahr\xE1t nov\u011Bj\u0161\xED verzi Ruffle, kter\xE1 m\u016F\u017Ee dan\xFD probl\xE9m vy\u0159e\u0161it (aktu\xE1ln\xED build je zastaral\xFD: { $buildDate }).
error-csp-conflict =
    Ruffle narazil na probl\xE9m p\u0159i pokusu o inicializaci.
    Z\xE1sady zabezpe\u010Den\xED obsahu tohoto webov\xE9ho serveru nepovoluj\xED spu\u0161t\u011Bn\xED po\u017Eadovan\xE9 komponenty \u201E.wasm\u201C.
    Pokud jste spr\xE1vcem serveru, n\xE1pov\u011Bdu najdete na Ruffle wiki.
error-unknown =
    Ruffle narazil na probl\xE9m p\u0159i pokusu zobrazit tento Flash obsah.
    { $outdated ->
          [true] Pokud jste spr\xE1vcem serveru, zkuste nahr\xE1t nov\u011Bj\u0161\xED verzi Ruffle (aktu\xE1ln\xED build je zastaral\xFD: { $buildDate }).
         *[false] Toto by se nem\u011Blo st\xE1t, tak\u017Ee bychom opravdu ocenili, kdybyste mohli nahl\xE1sit chybu!
    }
`,"save-manager.ftl":`save-delete-prompt = Opravdu chcete odstranit tento soubor s ulo\u017Een\xFDmi pozicemi?
save-reload-prompt =
    Jedin\xFD zp\u016Fsob, jak { $action ->
          [delete] vymazat
         *[replace] nahradit
    } tento soubor s ulo\u017Een\xFDmi pozicemi bez potenci\xE1ln\xEDho konfliktu je op\u011Btovn\xE9 na\u010Dten\xED tohoto obsahu. Chcete p\u0159esto pokra\u010Dovat?
save-download = St\xE1hnout
save-replace = Nahradit
save-delete = Vymazat
save-backup-all = St\xE1hnout v\u0161echny soubory s ulo\u017Een\xFDmi pozicemi
`,"volume-controls.ftl":`volume-controls-mute = Ztlumit
volume-controls-unmute = Zru\u0161it ztlumen\xED
`},"de-DE":{"context_menu.ftl":`context-menu-download-swf = SWF herunterladen
context-menu-copy-debug-info = Debug-Info kopieren
context-menu-open-save-manager = Dateimanager \xF6ffnen
context-menu-about-ruffle =
    { $flavor ->
        [extension] \xDCber Ruffle Erweiterung ({ $version })
       *[other] \xDCber Ruffle ({ $version })
    }
context-menu-hide = Men\xFC ausblenden
context-menu-exit-fullscreen = Vollbild verlassen
context-menu-enter-fullscreen = Vollbildmodus aktivieren
context-menu-volume-controls = Lautst\xE4rke einstellen
`,"messages.ftl":`message-cant-embed =
    Ruffle konnte das in diese Seite eingebettete Flash-Element nicht ausf\xFChren.
    Sie k\xF6nnen versuchen, die Datei in einem separaten Tab zu \xF6ffnen, um dieses Problem zu umgehen.
message-restored-from-bfcache =
    Ihr Browser hat diesen Flash-Inhalt aus einer vorherigen Sitzung wiederhergestellt.
    Laden Sie die Seite neu, um neu zu starten.
panic-title = Etwas ist schiefgelaufen :(
more-info = Weitere Informationen
run-anyway = Trotzdem ausf\xFChren
continue = Fortfahren
report-bug = Fehler melden
update-ruffle = Ruffle aktualisieren
ruffle-demo = Web-Demo
ruffle-desktop = Desktop-Anwendung
ruffle-wiki = Ruffle-Wiki anzeigen
enable-hardware-acceleration = Es sieht so aus, als sei die Hardwarebeschleunigung deaktiviert. Ruffle funktioniert zwar m\xF6glicherweise, k\xF6nnte aber sehr langsam sein. Unter dem folgenden Link erfahren Sie, wie Sie die Hardwarebeschleunigung aktivieren k\xF6nnen:
enable-hardware-acceleration-link = FAQ - Chrome Hardwarebeschleunigung
view-error-details = Fehlerdetails anzeigen
open-in-new-tab = In einem neuen Tab \xF6ffnen
click-to-unmute = Zum Aktivieren des Tons klicken
clipboard-message-title = Kopieren und Einf\xFCgen in Ruffle
clipboard-message-description =
    { $variant ->
       *[unsupported] Ihr Browser unterst\xFCtzt keinen vollst\xE4ndigen Zugriff auf die Zwischenablage,
        [access-denied] Der Zugriff auf die Zwischenablage wurde verweigert,
    } Sie k\xF6nnen jedoch stattdessen jederzeit diese Tastenkombinationen verwenden:
clipboard-message-copy = { " " } zum Kopieren
clipboard-message-cut = { " " } zum Ausschneiden
clipboard-message-paste = { " " } zum Einf\xFCgen
error-canvas-reload = Das Neuladen mit dem Canvas-Renderer ist nicht m\xF6glich, wenn dieser bereits verwendet wird.
error-file-protocol =
    Es scheint, als w\xFCrden Sie Ruffle \xFCber das "file:"-Protokoll ausf\xFChren.
    Dies funktioniert nicht, da Browser aus Sicherheitsgr\xFCnden viele Funktionen blockieren.
    Wir empfehlen Ihnen stattdessen, einen lokalen Server einzurichten oder entweder die Web-Demo oder die Desktop-Anwendung zu nutzen.
error-javascript-config =
    Bei Ruffle ist aufgrund einer fehlerhaften JavaScript-Konfiguration ein schwerwiegendes Problem aufgetreten.
    Wenn Sie der Serveradministrator sind, bitten wir Sie, die Fehlerdetails zu \xFCberpr\xFCfen, um festzustellen, welcher Parameter die Ursache ist.
    Sie k\xF6nnen auch im Ruffle-Wiki nach Hilfe suchen.
error-wasm-not-found =
    Ruffle konnte die erforderliche ".wasm"-Datei-Komponente nicht laden.
    Wenn Sie der Server-Administrator sind, stellen Sie bitte sicher, dass die Datei korrekt hochgeladen wurde.
    Wenn das Problem weiterhin besteht, m\xFCssen Sie unter Umst\xE4nden die "publicPath"-Einstellung verwenden: Bitte konsultieren Sie das Ruffle-Wiki f\xFCr Hilfe.
error-wasm-mime-type =
    Bei der Initialisierung von Ruffle ist ein schwerwiegendes Problem aufgetreten.
    Dieser Webserver stellt ".wasm"-Dateien nicht mit dem richtigen MIME-Typ bereit.
    Wenn Sie der Serveradministrator sind, finden Sie Hilfe im Ruffle-Wiki.
error-invalid-swf =
    Ruffle kann die angeforderte Datei nicht verarbeiten.
    Der wahrscheinlichste Grund daf\xFCr ist, dass die angeforderte Datei keine g\xFCltige SWF-Datei ist.
error-swf-fetch =
    Ruffle konnte die Flash-SWF-Datei nicht laden.
    Der wahrscheinlichste Grund ist, dass die Datei nicht mehr vorhanden ist und Ruffle daher nichts laden kann.
    Wenden Sie sich bitte an den Administrator der Website, um Hilfe zu erhalten.
error-swf-cors =
    Ruffle konnte die Flash-SWF-Datei nicht laden.
    Der Zugriff auf die Datei wurde wahrscheinlich durch die CORS-Richtlinie blockiert.
    Wenn Sie der Serveradministrator sind, finden Sie Hilfe im Ruffle-Wiki.
error-wasm-cors =
    Ruffle konnte die Flash-SWF-Datei nicht laden.
    Der Zugriff auf den Abruf wurde wahrscheinlich durch die CORS-Richtlinie blockiert.
    Wenn Sie der Serveradministrator sind, finden Sie Hilfe im Ruffle-Wiki.
error-wasm-invalid =
    Bei der Initialisierung von Ruffle ist ein schwerwiegendes Problem aufgetreten.
    Es scheint, als fehlten auf dieser Seite Dateien, die f\xFCr die Ausf\xFChrung von Ruffle erforderlich sind, oder als seien diese ung\xFCltig.
    Wenn Sie der Serveradministrator sind, finden Sie Hilfe im Ruffle-Wiki.
error-wasm-download =
    Bei der Initialisierung von Ruffle ist ein schwerwiegendes Problem aufgetreten.
    Oftmals behebt sich dieses Problem von selbst, sodass Sie versuchen k\xF6nnen, die Seite neu zu laden.
    Andernfalls wenden Sie sich an den Website-Administrator.
error-wasm-disabled-on-edge =
    Ruffle konnte die erforderliche ".wasm"-Datei nicht laden.
    Um das Problem zu beheben, \xF6ffnen Sie die Einstellungen Ihres Browsers, klicken Sie auf "Datenschutz, Suche und Dienste", scrollen Sie nach unten und deaktivieren Sie die Option "Sicherheit im Internet verbessern".
    Dadurch kann Ihr Browser die erforderlichen ".wasm"-Dateien laden.
    Sollte das Problem weiterhin bestehen, m\xFCssen Sie m\xF6glicherweise einen anderen Browser verwenden.
error-wasm-unsupported-browser =
    Der von Ihnen verwendete Browser unterst\xFCtzt die WebAssembly-Erweiterungen nicht, die Ruffle zum Ausf\xFChren ben\xF6tigt.
    Bitte wechseln Sie zu einem unterst\xFCtzten Browser.
    Eine Liste der unterst\xFCtzten Browser finden Sie im Wiki.
error-javascript-conflict =
    Bei der Initialisierung von Ruffle ist ein schwerwiegendes Problem aufgetreten.
    Es scheint, als w\xFCrde diese Seite JavaScript-Code verwenden, der mit Ruffle in Konflikt steht.
    Falls Sie der Serveradministrator sind, bitten wir Sie, die Datei auf einer leeren Seite zu laden.
error-javascript-conflict-outdated = Sie k\xF6nnen auch versuchen, eine neuere Version von Ruffle hochzuladen, die das Problem m\xF6glicherweise behebt (der aktuelle Build ist veraltet: { $buildDate }).
error-csp-conflict =
    Bei der Initialisierung von Ruffle ist ein schwerwiegendes Problem aufgetreten.
    Die Content Security Policy dieses Webservers l\xE4sst die Ausf\xFChrung der erforderlichen ".wasm"-Komponente nicht zu.
    Wenn Sie der Serveradministrator sind, finden Sie Hilfe im Ruffle-Wiki.
error-url-invalid =
    Ruffle konnte die SWF-Datei nicht laden.
    Der wahrscheinlichste Grund ist eine fehlerhafte URL.
error-unknown =
    Bei der Anzeige dieses Flash-Inhalts ist bei Ruffle ein schwerwiegendes Problem aufgetreten.
    { $outdated ->
        [true] Wenn Sie der Serveradministrator sind, versuchen Sie bitte, eine aktuellere Version von Ruffle hochzuladen (der aktuelle Build ist veraltet: { $buildDate }).
       *[false] Das sollte eigentlich nicht passieren, daher w\xE4ren wir Ihnen sehr dankbar, wenn Sie den Fehler melden k\xF6nnten!
    }
`,"save-manager.ftl":`save-delete-prompt = Sind Sie sicher, dass Sie diese Speicherdatei l\xF6schen m\xF6chten?
save-reload-prompt =
    Diese Speicherdatei kann nur ohne Konflikte { $action ->
        [delete] gel\xF6scht
       *[replace] ersetzt
    } werden, wenn der Inhalt neu geladen wird. Trotzdem fortfahren?
save-download = Herunterladen
save-replace = Ersetzen
save-delete = L\xF6schen
save-backup-all = Alle Speicherdateien herunterladen
`,"volume-controls.ftl":`volume-controls-mute = Stummschalten
volume-controls-unmute = Stummschaltung aufheben
`},"en-US":{"context_menu.ftl":`context-menu-download-swf = Download SWF
context-menu-copy-debug-info = Copy Debug Info
context-menu-open-save-manager = Open Save Manager
context-menu-about-ruffle =
    { $flavor ->
        [extension] About Ruffle Extension ({$version})
        *[other] About Ruffle ({$version})
    }
context-menu-hide = Hide This Menu
context-menu-exit-fullscreen = Exit Full Screen
context-menu-enter-fullscreen = Enter Full Screen
context-menu-volume-controls = Volume Controls
`,"messages.ftl":`message-cant-embed =
    Ruffle wasn't able to run the Flash embedded in this page.
    You can try to open the file in a separate tab, to sidestep this issue.
message-restored-from-bfcache =
    Your browser restored this Flash content from a previous session.
    To start fresh, reload the page.
panic-title = Something went wrong :(
more-info = More info
run-anyway = Run anyway
continue = Continue
report-bug = Report Bug
update-ruffle = Update Ruffle
ruffle-demo = Web Demo
ruffle-desktop = Desktop Application
ruffle-wiki = View Ruffle Wiki
enable-hardware-acceleration = It looks like hardware acceleration is disabled. While Ruffle may work, it could be very slow. You can find out how to enable hardware acceleration by following the link below:
enable-hardware-acceleration-link = FAQ - Chrome Hardware Acceleration
view-error-details = View Error Details
open-in-new-tab = Open in a new tab
click-to-unmute = Click to unmute
clipboard-message-title = Copying and pasting in Ruffle
clipboard-message-description =
    { $variant ->
        *[unsupported] Your browser does not support full clipboard access,
        [access-denied] Access to the clipboard has been denied,
    } but you can always use these shortcuts instead:
clipboard-message-copy = { " " } for copy
clipboard-message-cut = { " " } for cut
clipboard-message-paste = { " " } for paste
error-canvas-reload = Cannot reload with the canvas renderer when the canvas renderer is already in use.
error-file-protocol =
    It appears you are running Ruffle on the "file:" protocol.
    This doesn't work as browsers block many features from working for security reasons.
    Instead, we invite you to setup a local server or either use the web demo or the desktop application.
error-javascript-config =
    Ruffle has encountered a major issue due to an incorrect JavaScript configuration.
    If you are the server administrator, we invite you to check the error details to find out which parameter is at fault.
    You can also consult the Ruffle wiki for help.
error-wasm-not-found =
    Ruffle failed to load the required ".wasm" file component.
    If you are the server administrator, please ensure the file has correctly been uploaded.
    If the issue persists, you may need to use the "publicPath" setting: please consult the Ruffle wiki for help.
error-wasm-mime-type =
    Ruffle has encountered a major issue whilst trying to initialize.
    This web server is not serving ".wasm" files with the correct MIME type.
    If you are the server administrator, please consult the Ruffle wiki for help.
error-invalid-swf =
    Ruffle cannot parse the requested file.
    The most likely reason is that the requested file is not a valid SWF.
error-swf-fetch =
    Ruffle failed to load the Flash SWF file.
    The most likely reason is that the file no longer exists, so there is nothing for Ruffle to load.
    Try contacting the website administrator for help.
error-swf-cors =
    Ruffle failed to load the Flash SWF file.
    Access to fetch has likely been blocked by CORS policy.
    If you are the server administrator, please consult the Ruffle wiki for help.
error-wasm-cors =
    Ruffle failed to load the required ".wasm" file component.
    Access to fetch has likely been blocked by CORS policy.
    If you are the server administrator, please consult the Ruffle wiki for help.
error-wasm-invalid =
    Ruffle has encountered a major issue whilst trying to initialize.
    It seems like this page has missing or invalid files for running Ruffle.
    If you are the server administrator, please consult the Ruffle wiki for help.
error-wasm-download =
    Ruffle has encountered a major issue whilst trying to initialize.
    This can often resolve itself, so you can try reloading the page.
    Otherwise, please contact the website administrator.
error-wasm-disabled-on-edge =
    Ruffle failed to load the required ".wasm" file component.
    To fix this, try opening your browser's settings, clicking "Privacy, search, and services", scrolling down, and turning off "Enhance your security on the web".
    This will allow your browser to load the required ".wasm" files.
    If the issue persists, you might have to use a different browser.
error-wasm-unsupported-browser =
    The browser you are using does not support the WebAssembly extensions Ruffle requires to run.
    Please switch to a supported browser.
    You can find a list of supported browsers on the Wiki.
error-javascript-conflict =
    Ruffle has encountered a major issue whilst trying to initialize.
    It seems like this page uses JavaScript code that conflicts with Ruffle.
    If you are the server administrator, we invite you to try loading the file on a blank page.
error-javascript-conflict-outdated = You can also try to upload a more recent version of Ruffle that may circumvent the issue (current build is outdated: {$buildDate}).
error-csp-conflict =
    Ruffle has encountered a major issue whilst trying to initialize.
    This web server's Content Security Policy does not allow the required ".wasm" component to run.
    If you are the server administrator, please consult the Ruffle wiki for help.
error-url-invalid =
    Ruffle failed to load the Flash SWF file.
    The most likely reason is that an invalid URL for the SWF file was passed to Ruffle.
error-unknown =
    Ruffle has encountered a major issue whilst trying to display this Flash content.
    {$outdated ->
        [true] If you are the server administrator, please try to upload a more recent version of Ruffle (current build is outdated: {$buildDate}).
        *[false] This isn't supposed to happen, so we'd really appreciate if you could file a bug!
    }
`,"save-manager.ftl":`save-delete-prompt = Are you sure you want to delete this save file?
save-reload-prompt =
    The only way to {$action ->
    [delete] delete
    *[replace] replace
    } this save file without potential conflict is to reload this content. Do you wish to continue anyway?
save-download = Download
save-replace = Replace
save-delete = Delete
save-backup-all = Download all save files
`,"volume-controls.ftl":`volume-controls-mute = Mute
volume-controls-unmute = Unmute
`},"eo-UY":{"context_menu.ftl":"","messages.ftl":"","save-manager.ftl":"","volume-controls.ftl":""},"es-ES":{"context_menu.ftl":`context-menu-download-swf = Descargar SWF
context-menu-copy-debug-info = Copiar informaci\xF3n de depuraci\xF3n
context-menu-open-save-manager = Abrir gestor de guardado
context-menu-about-ruffle =
    { $flavor ->
        [extension] Sobre la extensi\xF3n de Ruffle ({ $version })
       *[other] Sobre Ruffle ({ $version })
    }
context-menu-hide = Ocultar este men\xFA
context-menu-exit-fullscreen = Salir de pantalla completa
context-menu-enter-fullscreen = Entrar a pantalla completa
context-menu-volume-controls = Controles de volumen
`,"messages.ftl":`message-cant-embed =
    Ruffle no pudo ejecutar el Flash incrustado en esta p\xE1gina.
    Puedes intentar abrir el archivo en una pesta\xF1a aparte, para evitar este problema.
message-restored-from-bfcache =
    Su navegador ha recuperado este contenido Flash de una sesi\xF3n anterior.
    Para empezar de cero, refresque la p\xE1gina.
panic-title = Algo sali\xF3 mal :(
more-info = M\xE1s info
run-anyway = Ejecutar de todos modos
continue = Continuar
report-bug = Reportar un error
update-ruffle = Actualizar Ruffle
ruffle-demo = Demostraci\xF3n de web
ruffle-desktop = Aplicaci\xF3n de escritorio
ruffle-wiki = Ver la p\xE1gina wiki
enable-hardware-acceleration = Al parecer, la aceleraci\xF3n de hardware est\xE1 deshabilitada. Puede que Ruffle funcione, pero este podr\xEDa funcionar muy lentamente. Puedes averiguar como habilitar aceleraci\xF3n de hardware presionando el enlace:
enable-hardware-acceleration-link = Preguntas frecuentes sobre la aceleraci\xF3n de hardware en Chrome
view-error-details = Ver los detalles del error
open-in-new-tab = Abrir en una pesta\xF1a nueva
click-to-unmute = Haz clic para dejar de silenciar
clipboard-message-title = Para copiar y pegar en Ruffle
clipboard-message-description =
    { $variant ->
       *[unsupported] Este navegador no apoya acceso completo al portapapeles,
        [access-denied] Se ha denegado el acceso al portapapeles,
    } pero siempre se puede utilizar estos atajos:
clipboard-message-copy = Para copiar
clipboard-message-cut = Para cortar
clipboard-message-paste = Para pegar
error-canvas-reload = No se puede recargar con el renderizado de lienzo cuando este ya est\xE1 en uso.
error-file-protocol =
    Parece que est\xE1 ejecutando Ruffle en el protocolo "archivo:".
    Esto no funciona porque los navegadores bloquean que muchas caracter\xEDsticas funcionen por razones de seguridad.
    En su lugar, le invitamos a configurar un servidor local o bien usar la demostraci\xF3n web o la aplicaci\xF3n de desktop.
error-javascript-config =
    Ruffle ha encontrado un problema cr\xEDtico debido a una configuraci\xF3n JavaScript incorrecta.
    Si usted es el administrador del servidor, le invitamos a comprobar los detalles del error para averiguar qu\xE9 par\xE1metro est\xE1 en falta.
    Tambi\xE9n puedes consultar la wiki de Ruffle para obtener ayuda.
error-wasm-not-found =
    Ruffle no pudo cargar el componente de archivo ".wasm" requerido.
    Si usted es el administrador del servidor, aseg\xFArese de que el archivo ha sido subido correctamente.
    Si el problema persiste, puede que necesite usar la configuraci\xF3n "publicPath": por favor consulte la wiki de Ruffle para obtener ayuda.
error-wasm-mime-type =
    Ruffle ha encontrado un problema cr\xEDtico al intentar inicializar.
    Este servidor web no est\xE1 sirviendo archivos wasm" con el tipo MIME correcto.
    Si usted es el administrador del servidor, consulte la wiki de Ruffle para obtener ayuda.
error-invalid-swf = Ruffle no puede analizar el archivo solicitado. La raz\xF3n m\xE1s probable es que no es un archivo v\xE1lido SWF.
error-swf-fetch =
    Ruffle no pudo cargar el archivo Flash SWF.
    La raz\xF3n m\xE1s probable es que el archivo ya no existe, as\xED que no hay nada para cargar Ruffle.
    Intente ponerse en contacto con el administrador del sitio web para obtener ayuda.
error-swf-cors =
    Ruffle no pudo cargar el archivo Flash SWF.
    Es probable que el acceso a la b\xFAsqueda haya sido bloqueado por la pol\xEDtica CORS.
    Si usted es el administrador del servidor, consulte la wiki de Ruffle para obtener ayuda.
error-wasm-cors =
    Ruffle no pudo cargar el archivo ".wasm."
    Es probable que el acceso a la b\xFAsqueda o la llamada a la funci\xF3n fetch haya sido bloqueado por la pol\xEDtica CORS.
    Si usted es el administrador del servidor, consulte la wiki de Ruffle para obtener ayuda.
error-wasm-invalid =
    Ruffle ha encontrado un problema cr\xEDtico al intentar inicializar.
    Este servidor web no est\xE1 sirviendo archivos wasm" con el tipo Mime correcto.
    Si usted es el administrador del servidor, consulte la wiki de Ruffle para obtener ayuda.
error-wasm-download =
    Ruffle ha encontrado un problema cr\xEDtico mientras intentaba inicializarse.
    Esto a menudo puede resolverse por s\xED mismo, as\xED que puede intentar recargar la p\xE1gina.
    De lo contrario, p\xF3ngase en contacto con el administrador del sitio web.
error-wasm-disabled-on-edge =
    Ruffle no pudo cargar el componente de archivo ".wasm" requerido.
    Para solucionar esto, intenta abrir la configuraci\xF3n de tu navegador, haciendo clic en "Privacidad, b\xFAsqueda y servicios", desplaz\xE1ndote y apagando "Mejore su seguridad en la web".
    Esto permitir\xE1 a su navegador cargar los archivos ".wasm" necesarios.
    Si el problema persiste, puede que tenga que utilizar un navegador diferente.
error-wasm-unsupported-browser =
    Este navegador no apoya las extensiones de WebAssembly que Ruffle requiere para ejecutar.
    Por favor, cambia a un navegador apoyado.
    Se puede ver una lista de navegadores apoyados en el Wiki.
error-javascript-conflict =
    Ruffle ha encontrado un problema cr\xEDtico mientras intentaba inicializarse.
    Parece que esta p\xE1gina utiliza c\xF3digo JavaScript que entra en conflicto con Ruffle.
    Si usted es el administrador del servidor, le invitamos a intentar cargar el archivo en una p\xE1gina en blanco.
error-javascript-conflict-outdated = Tambi\xE9n puedes intentar subir una versi\xF3n m\xE1s reciente de Ruffle que puede eludir el problema (la versi\xF3n actual est\xE1 desactualizada: { $buildDate }).
error-csp-conflict =
    Ruffle encontr\xF3 un problema al intentar inicializarse.
    La Pol\xEDtica de Seguridad de Contenido de este servidor web no permite el componente requerido ".wasm".
    Si usted es el administrador del servidor, por favor consulta la wiki de Ruffle para obtener ayuda.
error-unknown =
    Ruffle ha encontrado un problema al tratar de mostrar el contenido Flash.
    { $outdated ->
        [true] Si usted es el administrador del servidor, intenta cargar una version m\xE1s reciente de Ruffle (la version actual esta desactualizada: { $buildDate }).
       *[false] Esto no deberia suceder! apreciariamos que reportes el error!
    }
`,"save-manager.ftl":`save-delete-prompt = \xBFEst\xE1 seguro de querer eliminar este archivo de guardado?
save-reload-prompt =
    La \xFAnica forma de { $action ->
        [delete] eliminar
       *[replace] sobreescribir
    } este archivo de guardado sin conflictos potenciales es reiniciando el contenido. \xBFDesea continuar de todos modos?
save-download = Descargar
save-replace = Sobreescribir
save-delete = Borrar
save-backup-all = Borrar todos los archivos de guardado
`,"volume-controls.ftl":`volume-controls-mute = Silenciar
volume-controls-unmute = Desmutear
`},"fi-FI":{"context_menu.ftl":`context-menu-download-swf = Lataa SWF
context-menu-copy-debug-info = Kopioi vianj\xE4ljitystiedot
context-menu-about-ruffle =
    { $flavor ->
        [extension] Tietoja \u2013 Ruffle-laajennus ({ $version })
       *[other] Tietoja \u2013 Ruffle ({ $version })
    }
context-menu-hide = Piilota t\xE4m\xE4 valikko
context-menu-exit-fullscreen = Poistu koko n\xE4yt\xF6n tilasta
context-menu-enter-fullscreen = Siirry koko n\xE4yt\xF6n tilaan
context-menu-volume-controls = \xC4\xE4nenvoimakkuuden s\xE4\xE4t\xF6
`,"messages.ftl":`message-restored-from-bfcache =
    Selaimesi palautti t\xE4m\xE4n Flash-sis\xE4ll\xF6n aiemmasta istunnosta.
    Aloita alusta lataamalla sivu uudelleen.
panic-title = Jokin meni pieleen :(
more-info = Lis\xE4tietoja
run-anyway = Suorita silti
continue = Jatka
report-bug = Ilmoita ongelmasta
update-ruffle = P\xE4ivit\xE4 Ruffle
ruffle-desktop = Ty\xF6p\xF6yt\xE4sovellus
ruffle-wiki = N\xE4yt\xE4 Rufflen wiki
enable-hardware-acceleration = Vaikuttaa silt\xE4, ett\xE4 laitteistokiihdytys on pois k\xE4yt\xF6st\xE4. Ruffle saattaa silti toimia, mutta hitaasti. Lis\xE4tietoja laitteistokiihdytyksen ottamisesta k\xE4ytt\xF6\xF6n on saatavilla alla olevan linkin kautta:
enable-hardware-acceleration-link = UKK - Chromen laitteistokiihdytys
view-error-details = N\xE4yt\xE4 virheen tiedot
open-in-new-tab = Avaa uudessa v\xE4lilehdess\xE4
click-to-unmute = Napsauta palauttaaksesi \xE4\xE4net
clipboard-message-title = Kopiointi ja liitt\xE4minen Rufflessa
clipboard-message-copy = { " " } kopioi
clipboard-message-cut = { " " } leikkaa
clipboard-message-paste = { " " } liitt\xE4\xE4
error-wasm-unsupported-browser =
    K\xE4ytt\xE4m\xE4si selain ei tue Rufflen vaatimia WebAssembly-laajennuksia.
    Vaihda tuettuun selaimeen.
    Lista tuetuista selaimista on koottu wikiin.
`,"save-manager.ftl":`save-delete-prompt = Haluatko varmasti poistaa t\xE4m\xE4n tallennuksen?
save-reload-prompt =
    Ainoa tapa { $action ->
        [delete] poistaa
       *[replace] korvata
    } t\xE4m\xE4 tiedosto ilman mahdollista ristiriitaa on ladata sis\xE4lt\xF6 uudelleen. Haluatko jatkaa silti?
save-download = Lataa
save-replace = Korvaa
save-delete = Poista
`,"volume-controls.ftl":`volume-controls-mute = Mykist\xE4
volume-controls-unmute = Poista mykistys
`},"fr-FR":{"context_menu.ftl":`context-menu-download-swf = T\xE9l\xE9charger en tant que SWF
context-menu-copy-debug-info = Copier les infos de d\xE9bogage
context-menu-open-save-manager = Ouvrir le gestionnaire de stockage
context-menu-about-ruffle =
    { $flavor ->
        [extension] \xC0 propos de l'Extension Ruffle ({ $version })
       *[other] \xC0 propos de Ruffle ({ $version })
    }
context-menu-hide = Masquer ce menu
context-menu-exit-fullscreen = Sortir du mode plein \xE9cran
context-menu-enter-fullscreen = Afficher en plein \xE9cran
context-menu-volume-controls = Contr\xF4les du volume
`,"messages.ftl":`message-cant-embed =
    Ruffle n'a pas \xE9t\xE9 en mesure de lire le fichier Flash int\xE9gr\xE9 dans cette page.
    Vous pouvez essayer d'ouvrir le fichier dans un onglet isol\xE9, pour contourner le probl\xE8me.
message-restored-from-bfcache =
    Votre navigateur a restaur\xE9 ce contenu Flash d'une session ant\xE9rieure.
    Rechargez la page pour repartir de z\xE9ro.
panic-title = Une erreur est survenue :(
more-info = Plus d'infos
run-anyway = Ex\xE9cuter quand m\xEAme
continue = Continuer
report-bug = Signaler le bug
update-ruffle = Mettre \xE0 jour Ruffle
ruffle-demo = D\xE9mo en ligne
ruffle-desktop = Application de bureau
ruffle-wiki = Wiki de Ruffle
enable-hardware-acceleration = Il semblerait que l'acc\xE9l\xE9ration mat\xE9rielle soit d\xE9sactiv\xE9e. Cela n'emp\xEAche g\xE9n\xE9ralement pas Ruffle de fonctionner, mais il peut \xEAtre beaucoup plus lent. Vous pouvez trouver comment activer l'acc\xE9l\xE9ration mat\xE9rielle en suivant le lien ci-dessous :
enable-hardware-acceleration-link = FAQ - Acc\xE9l\xE9ration mat\xE9rielle dans Chrome
view-error-details = D\xE9tails de l'erreur
open-in-new-tab = Ouvrir dans un nouvel onglet
click-to-unmute = Cliquez pour activer le son
clipboard-message-title = Copier et coller dans Ruffle
clipboard-message-description =
    { $variant ->
       *[unsupported] Votre navigateur ne prend pas en charge l'acc\xE8s au presse-papiers,
        [access-denied] L'acc\xE8s au presse-papiers a \xE9t\xE9 refus\xE9,
    } mais vous pouvez toujours utiliser ces raccourcis clavier \xE0 la place :
clipboard-message-copy = { " " } pour copier
clipboard-message-cut = { " " } pour couper
clipboard-message-paste = { " " } pour coller
error-canvas-reload = Impossible de recharger avec le moteur de rendu canvas lorsque celui-ci est d\xE9j\xE0 en cours d'utilisation.
error-file-protocol =
    Il semblerait que vous ex\xE9cutiez Ruffle sur le protocole "file:".
    Cela ne fonctionne pas car les navigateurs bloquent de nombreuses fonctionnalit\xE9s pour des raisons de s\xE9curit\xE9.
    Nous vous invitons soit \xE0 configurer un serveur local, soit \xE0 utiliser la d\xE9mo en ligne ou l'application de bureau.
error-javascript-config =
    Ruffle a rencontr\xE9 un probl\xE8me majeur en raison d'une configuration JavaScript incorrecte.
    Si vous \xEAtes l'administrateur du serveur, nous vous invitons \xE0 v\xE9rifier les d\xE9tails de l'erreur pour savoir quel est le param\xE8tre en cause.
    Vous pouvez \xE9galement consulter le wiki de Ruffle pour obtenir de l'aide.
error-wasm-not-found =
    Ruffle n'a pas r\xE9ussi \xE0 charger son fichier ".wasm".
    Si vous \xEAtes l'administrateur du serveur, veuillez vous assurer que ce fichier a bien \xE9t\xE9 mis en ligne.
    Si le probl\xE8me persiste, il vous faudra peut-\xEAtre utiliser le param\xE8tre "publicPath" : veuillez consulter le wiki de Ruffle pour obtenir de l'aide.
error-wasm-mime-type =
    Ruffle a rencontr\xE9 un probl\xE8me majeur durant sa phase d'initialisation.
    Ce serveur web ne renvoie pas le bon type MIME pour les fichiers ".wasm".
    Si vous \xEAtes l'administrateur du serveur, veuillez consulter le wiki de Ruffle pour obtenir de l'aide.
error-invalid-swf =
    Ruffle n'a pas \xE9t\xE9 en mesure de lire le fichier demand\xE9.
    La raison la plus probable est que ce fichier n'est pas un SWF valide.
error-swf-fetch =
    Ruffle n'a pas r\xE9ussi \xE0 charger le fichier Flash.
    La raison la plus probable est que le fichier n'existe pas ou plus.
    Vous pouvez essayer de prendre contact avec l'administrateur du site pour obtenir plus d'informations.
error-swf-cors =
    Ruffle n'a pas r\xE9ussi \xE0 charger le fichier Flash.
    La requ\xEAte a probablement \xE9t\xE9 rejet\xE9e en raison de la configuration du CORS.
    Si vous \xEAtes l'administrateur du serveur, veuillez consulter le wiki de Ruffle pour obtenir de l'aide.
error-wasm-cors =
    Ruffle n'a pas r\xE9ussi \xE0 charger son fichier ".wasm".
    La requ\xEAte a probablement \xE9t\xE9 rejet\xE9e en raison de la configuration du CORS.
    Si vous \xEAtes l'administrateur du serveur, veuillez consulter le wiki de Ruffle pour obtenir de l'aide.
error-wasm-invalid =
    Ruffle a rencontr\xE9 un probl\xE8me majeur durant sa phase d'initialisation.
    Il semblerait que cette page comporte des fichiers manquants ou invalides pour ex\xE9cuter Ruffle.
    Si vous \xEAtes l'administrateur du serveur, veuillez consulter le wiki de Ruffle pour obtenir de l'aide.
error-wasm-download =
    Ruffle a rencontr\xE9 un probl\xE8me majeur durant sa phase d'initialisation.
    Le probl\xE8me d\xE9tect\xE9 peut souvent se r\xE9soudre de lui-m\xEAme, donc vous pouvez essayer de recharger la page.
    Si le probl\xE8me persiste, veuillez prendre contact avec l'administrateur du site.
error-wasm-disabled-on-edge =
    Ruffle n'a pas r\xE9ussi \xE0 charger son fichier ".wasm".
    Pour r\xE9soudre ce probl\xE8me, essayez d'ouvrir les param\xE8tres de votre navigateur et de cliquer sur "Confidentialit\xE9, recherche et services". Puis, vers le bas de la page, d\xE9sactivez l'option "Am\xE9liorez votre s\xE9curit\xE9 sur le web".
    Cela permettra \xE0 votre navigateur de charger les fichiers ".wasm".
    Si le probl\xE8me persiste, vous devrez peut-\xEAtre utiliser un autre navigateur.
error-wasm-unsupported-browser =
    Votre navigateur ne prend pas en charge les extensions WebAssembly n\xE9cessaires au fonctionnement de Ruffle.
    Veuillez utiliser un navigateur les prenant en charge.
    Vous pouvez trouver une liste de navigateurs fonctionnant avec Ruffle sur le wiki.
error-javascript-conflict =
    Ruffle a rencontr\xE9 un probl\xE8me majeur durant sa phase d'initialisation.
    Il semblerait que cette page contienne du code JavaScript qui entre en conflit avec Ruffle.
    Si vous \xEAtes l'administrateur du serveur, nous vous invitons \xE0 essayer de charger le fichier dans une page vide.
error-javascript-conflict-outdated = Vous pouvez \xE9galement essayer de mettre en ligne une version plus r\xE9cente de Ruffle qui pourrait avoir corrig\xE9 le probl\xE8me (la version que vous utilisez est obsol\xE8te : { $buildDate }).
error-csp-conflict =
    Ruffle a rencontr\xE9 un probl\xE8me majeur durant sa phase d'initialisation.
    La strat\xE9gie de s\xE9curit\xE9 du contenu (CSP) de ce serveur web n'autorise pas l'ex\xE9cution de fichiers ".wasm".
    Si vous \xEAtes l'administrateur du serveur, veuillez consulter le wiki de Ruffle pour obtenir de l'aide.
error-unknown =
    Ruffle a rencontr\xE9 un probl\xE8me majeur durant l'ex\xE9cution de ce contenu Flash.
    { $outdated ->
        [true] Si vous \xEAtes l'administrateur du serveur, veuillez essayer de mettre en ligne une version plus r\xE9cente de Ruffle (la version que vous utilisez est obsol\xE8te : { $buildDate }).
       *[false] Cela n'est pas cens\xE9 se produire, donc nous vous serions reconnaissants si vous pouviez nous signaler ce bug !
    }
`,"save-manager.ftl":`save-delete-prompt = Voulez-vous vraiment supprimer ce fichier de sauvegarde ?
save-reload-prompt =
    La seule fa\xE7on de { $action ->
        [delete] supprimer
       *[replace] remplacer
    } ce fichier de sauvegarde sans conflit potentiel est de recharger ce contenu. Souhaitez-vous quand m\xEAme continuer ?
save-download = T\xE9l\xE9charger
save-replace = Remplacer
save-delete = Supprimer
save-backup-all = T\xE9l\xE9charger tous les fichiers de sauvegarde
`,"volume-controls.ftl":`volume-controls-mute = Rendre muet
volume-controls-unmute = Rendre audible
`},"gl-ES":{"context_menu.ftl":"","messages.ftl":"","save-manager.ftl":"","volume-controls.ftl":""},"he-IL":{"context_menu.ftl":`context-menu-download-swf = \u05D4\u05D5\u05E8\u05D3\u05EA \u05E7\u05D5\u05D1\u05E5 \u05D4SWF
context-menu-copy-debug-info = \u05D4\u05E2\u05EA\u05E7\u05EA \u05E0\u05EA\u05D5\u05E0\u05D9 \u05E0\u05D9\u05E4\u05D5\u05D9 \u05E9\u05D2\u05D9\u05D0\u05D5\u05EA
context-menu-open-save-manager = \u05E4\u05EA\u05D7 \u05D0\u05EA \u05DE\u05E0\u05D4\u05DC \u05D4\u05E9\u05DE\u05D9\u05E8\u05D5\u05EA
context-menu-about-ruffle =
    { $flavor ->
        [extension] \u05D0\u05D5\u05D3\u05D5\u05EA \u05D4\u05EA\u05D5\u05E1\u05E3 Ruffle ({ $version })
       *[other] \u05D0\u05D5\u05D3\u05D5\u05EA Ruffle ({ $version })
    }
context-menu-hide = \u05D4\u05E1\u05EA\u05E8 \u05EA\u05E4\u05E8\u05D9\u05D8 \u05D6\u05D4
context-menu-exit-fullscreen = \u05D9\u05E6\u05D9\u05D0\u05D4 \u05DE\u05DE\u05E1\u05DA \u05DE\u05DC\u05D0
context-menu-enter-fullscreen = \u05DE\u05E1\u05DA \u05DE\u05DC\u05D0
context-menu-volume-controls = \u05D1\u05E7\u05E8\u05EA \u05E2\u05D5\u05E6\u05DE\u05EA \u05E7\u05D5\u05DC
`,"messages.ftl":`message-cant-embed =
    Ruffle \u05DC\u05D0 \u05D4\u05E6\u05DC\u05D9\u05D7 \u05DC\u05D4\u05E8\u05D9\u05E5 \u05D0\u05EA \u05EA\u05D5\u05DB\u05DF \u05D4\u05E4\u05DC\u05D0\u05E9 \u05D4\u05DE\u05D5\u05D8\u05DE\u05E2 \u05D1\u05D3\u05E3 \u05D6\u05D4.
    \u05D0\u05EA\u05D4 \u05D9\u05DB\u05D5\u05DC \u05DC\u05E4\u05EA\u05D5\u05D7 \u05D0\u05EA \u05D4\u05E7\u05D5\u05D1\u05E5 \u05D1\u05DC\u05E9\u05D5\u05E0\u05D9\u05EA \u05E0\u05E4\u05E8\u05D3\u05EA, \u05E2\u05DC \u05DE\u05E0\u05EA \u05DC\u05E2\u05E7\u05D5\u05E3 \u05D1\u05E2\u05D9\u05D4 \u05D6\u05D5.
panic-title = \u05DE\u05E9\u05D4\u05D5 \u05D4\u05E9\u05EA\u05D1\u05E9 :(
more-info = \u05DE\u05D9\u05D3\u05E2 \u05E0\u05D5\u05E1\u05E3
run-anyway = \u05D4\u05E4\u05E2\u05DC \u05D1\u05DB\u05DC \u05D6\u05D0\u05EA
continue = \u05D4\u05DE\u05E9\u05DA
report-bug = \u05D3\u05D5\u05D5\u05D7 \u05E2\u05DC \u05EA\u05E7\u05DC\u05D4
update-ruffle = \u05E2\u05D3\u05DB\u05DF \u05D0\u05EA Ruffle
ruffle-demo = \u05D4\u05D3\u05D2\u05DE\u05D4
ruffle-desktop = \u05D0\u05E4\u05DC\u05D9\u05E7\u05E6\u05D9\u05D9\u05EA \u05E9\u05D5\u05DC\u05D7\u05DF \u05E2\u05D1\u05D5\u05D3\u05D4
ruffle-wiki = \u05E8\u05D0\u05D4 \u05D0\u05EA \u05D5\u05D9\u05E7\u05D9 \u05E9\u05DC Ruffle
enable-hardware-acceleration = \u05E0\u05E8\u05D0\u05D4 \u05E9\u05D4\u05D0\u05E6\u05EA \u05D4\u05D7\u05D5\u05DE\u05E8\u05D4 \u05E9\u05DC\u05DA \u05DC\u05D0 \u05DE\u05D5\u05E4\u05E2\u05DC\u05EA. \u05D1\u05E2\u05D5\u05D3 \u05E9Ruffle \u05E2\u05E9\u05D5\u05D9 \u05DC\u05E2\u05D1\u05D5\u05D3, \u05D4\u05D5\u05D0 \u05D9\u05DB\u05D5\u05DC \u05DC\u05D4\u05D9\u05D5\u05EA \u05D0\u05D9\u05D8\u05D9. \u05EA\u05D5\u05DB\u05DC \u05DC\u05E8\u05D0\u05D5\u05EA \u05DB\u05D9\u05E6\u05D3 \u05DC\u05D4\u05E4\u05E2\u05D9\u05DC \u05EA\u05DB\u05D5\u05E0\u05D4 \u05D6\u05D5 \u05D1\u05DC\u05D7\u05D9\u05E6\u05D4 \u05E2\u05DC \u05D4\u05DC\u05D9\u05E0\u05E7 \u05D4\u05D6\u05D4:
enable-hardware-acceleration-link = \u05E9\u05D0\u05DC\u05D5\u05EA \u05E0\u05E4\u05D5\u05E6\u05D5\u05EA - \u05D4\u05D0\u05E6\u05EA \u05D4\u05D7\u05D5\u05DE\u05E8\u05D4 \u05E9\u05DC Chrome
view-error-details = \u05E8\u05D0\u05D4 \u05E4\u05E8\u05D8\u05D9 \u05E9\u05D2\u05D9\u05D0\u05D4
open-in-new-tab = \u05E4\u05EA\u05D7 \u05D1\u05DB\u05E8\u05D8\u05D9\u05E1\u05D9\u05D9\u05D4 \u05D7\u05D3\u05E9\u05D4
click-to-unmute = \u05DC\u05D7\u05E5 \u05E2\u05DC \u05DE\u05E0\u05EA \u05DC\u05D1\u05D8\u05DC \u05D4\u05E9\u05EA\u05E7\u05D4
clipboard-message-title = \u05D4\u05E2\u05EA\u05E7\u05D4 \u05D5\u05D4\u05D3\u05D1\u05E7\u05D4 \u05D1Ruffle
clipboard-message-copy = { " " } \u05E2\u05D1\u05D5\u05E8 \u05D4\u05E2\u05EA\u05E7\u05D4
clipboard-message-cut = { " " } \u05E2\u05D1\u05D5\u05E8 \u05D2\u05D6\u05D9\u05E8\u05D4
clipboard-message-paste = { " " } \u05E2\u05D1\u05D5\u05E8 \u05D4\u05D3\u05D1\u05E7\u05D4
error-canvas-reload = \u05DC\u05D0 \u05E0\u05D9\u05EA\u05DF \u05DC\u05D8\u05E2\u05D5\u05DF \u05DE\u05D7\u05D3\u05E9 \u05E2\u05DD \u05DE\u05E2\u05D1\u05D3 \u05D4\u05E7\u05E0\u05D1\u05E1 \u05DB\u05D0\u05E9\u05E8 \u05DE\u05E2\u05D1\u05D3 \u05D4\u05E7\u05E0\u05D1\u05E1 \u05DB\u05D1\u05E8 \u05D1\u05E9\u05D9\u05DE\u05D5\u05E9.
error-file-protocol =
    \u05E0\u05D3\u05DE\u05D4 \u05E9\u05D0\u05EA\u05D4 \u05DE\u05E8\u05D9\u05E5 \u05D0\u05EA Ruffle \u05EA\u05D7\u05EA \u05E4\u05E8\u05D5\u05D8\u05D5\u05E7\u05D5\u05DC "file:".
    \u05D6\u05D4 \u05DC\u05D0 \u05D9\u05E2\u05D1\u05D5\u05D3 \u05DE\u05DB\u05D9\u05D5\u05D5\u05DF \u05E9\u05D3\u05E4\u05D3\u05E4\u05E0\u05D9\u05DD \u05D7\u05D5\u05E1\u05DE\u05D9\u05DD \u05D0\u05E4\u05E9\u05E8\u05D5\u05D9\u05D5\u05EA \u05E8\u05D1\u05D5\u05EA \u05DE\u05DC\u05E2\u05D1\u05D5\u05D3 \u05E2\u05E7\u05D1 \u05E1\u05D9\u05D1\u05D5\u05EA \u05D0\u05D1\u05D8\u05D7\u05D4.
    \u05D1\u05DE\u05E7\u05D5\u05DD \u05D6\u05D4, \u05D0\u05E0\u05D5 \u05DE\u05D6\u05DE\u05D9\u05E0\u05D9\u05DD \u05D0\u05D5\u05EA\u05DA \u05DC\u05D0\u05D7\u05E1\u05DF \u05D0\u05EA\u05E8 \u05D6\u05D4 \u05EA\u05D7\u05EA \u05E9\u05E8\u05EA \u05DE\u05E7\u05D5\u05DE\u05D9 \u05D0\u05D5 \u05D4\u05D3\u05D2\u05DE\u05D4 \u05D1\u05E8\u05E9\u05EA \u05D0\u05D5 \u05D3\u05E8\u05DA \u05D0\u05E4\u05DC\u05D9\u05E7\u05E6\u05D9\u05D9\u05EA \u05E9\u05D5\u05DC\u05D7\u05DF \u05D4\u05E2\u05D1\u05D5\u05D3\u05D4.
error-javascript-config =
    Ruffle \u05E0\u05EA\u05E7\u05DC \u05D1\u05EA\u05E7\u05DC\u05D4 \u05D7\u05DE\u05D5\u05E8\u05D4 \u05E2\u05E7\u05D1 \u05D4\u05D2\u05D3\u05E8\u05EA JavaScript \u05E9\u05D2\u05D5\u05D9\u05D4.
    \u05D0\u05DD \u05D0\u05EA\u05D4 \u05DE\u05E0\u05D4\u05DC \u05D4\u05D0\u05EA\u05E8, \u05D0\u05E0\u05D5 \u05DE\u05D6\u05DE\u05D9\u05E0\u05D9\u05DD \u05D0\u05D5\u05EA\u05DA \u05DC\u05D1\u05D3\u05D5\u05E7 \u05D0\u05EA \u05E4\u05E8\u05D8\u05D9 \u05D4\u05E9\u05D2\u05D9\u05D0\u05D4 \u05E2\u05DC \u05DE\u05E0\u05EA \u05DC\u05DE\u05E6\u05D5\u05D0 \u05D0\u05D9\u05D6\u05D4 \u05E4\u05E8\u05DE\u05D8\u05E8 \u05D4\u05D5\u05D0 \u05E9\u05D2\u05D5\u05D9.
    \u05D0\u05EA\u05D4 \u05D9\u05DB\u05D5\u05DC \u05DC\u05E2\u05D9\u05D9\u05DF \u05D5\u05DC\u05D4\u05D5\u05E2\u05E5 \u05D1wiki \u05E9\u05DC Ruffle \u05E2\u05DC \u05DE\u05E0\u05EA \u05DC\u05E7\u05D1\u05DC \u05E2\u05D6\u05E8\u05D4.
error-wasm-not-found =
    Ruffle \u05E0\u05DB\u05E9\u05DC \u05DC\u05D8\u05E2\u05D5\u05DF \u05D0\u05EA \u05E7\u05D5\u05D1\u05E5 \u05D4"wasm." \u05D4\u05D3\u05E8\u05D5\u05E9.
    \u05D0\u05DD \u05D0\u05EA\u05D4 \u05DE\u05E0\u05D4\u05DC \u05D4\u05D0\u05EA\u05E8, \u05D0\u05E0\u05D0 \u05D5\u05D5\u05D3\u05D0 \u05DB\u05D9 \u05D4\u05E7\u05D5\u05D1\u05E5 \u05D4\u05D5\u05E2\u05DC\u05D4 \u05DB\u05E9\u05D5\u05E8\u05D4.
    \u05D0\u05DD \u05D4\u05D1\u05E2\u05D9\u05D4 \u05DE\u05DE\u05E9\u05D9\u05DB\u05D4, \u05D9\u05D9\u05EA\u05DB\u05DF \u05D5\u05EA\u05E6\u05D8\u05E8\u05DA \u05DC\u05D4\u05E9\u05EA\u05DE\u05E9 \u05D1\u05D4\u05D2\u05D3\u05E8\u05EA "publicPath": \u05D0\u05E0\u05D0 \u05E2\u05D9\u05D9\u05DF \u05D5\u05D4\u05D5\u05E2\u05E5 \u05D1wiki \u05E9\u05DC Ruffle \u05E2\u05DC \u05DE\u05E0\u05EA \u05DC\u05E7\u05D1\u05DC \u05E2\u05D6\u05E8\u05D4.
error-wasm-mime-type =
    Ruffle \u05E0\u05EA\u05E7\u05DC \u05D1\u05D1\u05E2\u05D9\u05D4 \u05D7\u05DE\u05D5\u05E8\u05D4 \u05EA\u05D5\u05DA \u05DB\u05D3\u05D9 \u05E0\u05D9\u05E1\u05D9\u05D5\u05DF \u05DC\u05D0\u05EA\u05D7\u05DC.
    \u05E9\u05E8\u05EA\u05D5 \u05E9\u05DC \u05D0\u05EA\u05E8 \u05D6\u05D4 \u05DC\u05D0 \u05DE\u05E9\u05D9\u05D9\u05DA \u05E7\u05D1\u05E6\u05D9 ".wasm" \u05E2\u05DD \u05E1\u05D5\u05D2 \u05D4MIME \u05D4\u05E0\u05DB\u05D5\u05DF.
    \u05D0\u05DD \u05D0\u05EA\u05D4 \u05DE\u05E0\u05D4\u05DC \u05D4\u05D0\u05EA\u05E8, \u05D0\u05E0\u05D0 \u05E2\u05D9\u05D9\u05DF \u05D5\u05D4\u05D5\u05E2\u05E5 \u05D1wiki \u05E9\u05DC Ruffle \u05E2\u05DC \u05DE\u05E0\u05EA \u05DC\u05E7\u05D1\u05DC \u05E2\u05D6\u05E8\u05D4.
error-invalid-swf =
    Ruffle \u05DC\u05D0 \u05D9\u05DB\u05D5\u05DC \u05DC\u05E0\u05EA\u05D7 \u05D0\u05EA \u05D4\u05E7\u05D5\u05D1\u05E5 \u05D4\u05DE\u05D1\u05D5\u05E7\u05E9.
    \u05D4\u05E1\u05D9\u05D1\u05D4 \u05D4\u05E1\u05D1\u05D9\u05E8\u05D4 \u05D1\u05D9\u05D5\u05EA\u05E8 \u05DC\u05D1\u05E2\u05D9\u05D4 \u05D6\u05D5 \u05D4\u05D9\u05D0 \u05D1\u05D2\u05DC\u05DC \u05E9\u05D4\u05E7\u05D5\u05D1\u05E5 \u05D4\u05DE\u05D1\u05D5\u05E7\u05E9 \u05D0\u05D9\u05E0\u05D5 SWF \u05D7\u05D5\u05E7\u05D9.
error-swf-fetch =
    Ruffle \u05E0\u05DB\u05E9\u05DC \u05DC\u05D8\u05E2\u05D5\u05DF \u05D0\u05EA \u05E7\u05D5\u05D1\u05E5 \u05D4\u05E4\u05DC\u05D0\u05E9/swf. .
    \u05D6\u05D4 \u05E0\u05D5\u05D1\u05E2 \u05DB\u05DB\u05DC \u05D4\u05E0\u05E8\u05D0\u05D4 \u05DE\u05DB\u05D9\u05D5\u05D5\u05DF \u05D5\u05D4\u05E7\u05D5\u05D1\u05E5 \u05DC\u05D0 \u05E7\u05D9\u05D9\u05DD \u05D9\u05D5\u05EA\u05E8, \u05D0\u05D6 \u05D0\u05D9\u05DF \u05DCRuffle \u05DE\u05D4 \u05DC\u05D8\u05E2\u05D5\u05DF.
    \u05E0\u05E1\u05D4 \u05DC\u05D9\u05E6\u05D5\u05E8 \u05E7\u05E9\u05E8 \u05E2\u05DD \u05DE\u05E0\u05D4\u05DC \u05D4\u05D0\u05EA\u05E8 \u05E2\u05DC \u05DE\u05E0\u05EA \u05DC\u05E7\u05D1\u05DC \u05E2\u05D6\u05E8\u05D4.
error-swf-cors =
    Ruffle \u05E0\u05DB\u05E9\u05DC \u05DC\u05D8\u05E2\u05D5\u05DF \u05D0\u05EA \u05E7\u05D5\u05D1\u05E5 \u05D4\u05E4\u05DC\u05D0\u05E9/swf. .
    \u05D2\u05D9\u05E9\u05D4 \u05DCfetch \u05DB\u05DB\u05DC \u05D4\u05E0\u05E8\u05D0\u05D4 \u05E0\u05D7\u05E1\u05DE\u05D4 \u05E2\u05DC \u05D9\u05D3\u05D9 \u05DE\u05D3\u05D9\u05E0\u05D9\u05D5\u05EA CORS.
    \u05D0\u05DD \u05D0\u05EA\u05D4 \u05DE\u05E0\u05D4\u05DC \u05D4\u05D0\u05EA\u05E8, \u05D0\u05E0\u05D0 \u05E2\u05D9\u05D9\u05DF \u05D5\u05D4\u05D5\u05E2\u05E5 \u05D1wiki \u05E9\u05DC Ruffle \u05E2\u05DC \u05DE\u05E0\u05EA \u05DC\u05E7\u05D1\u05DC \u05E2\u05D6\u05E8\u05D4.
error-wasm-cors =
    Ruffle \u05E0\u05DB\u05E9\u05DC \u05DC\u05D8\u05E2\u05D5\u05DF \u05D0\u05EA \u05E7\u05D5\u05D1\u05E5 \u05D4".wasm" \u05D4\u05D3\u05E8\u05D5\u05E9.
    \u05D2\u05D9\u05E9\u05D4 \u05DCfetch \u05DB\u05DB\u05DC \u05D4\u05E0\u05E8\u05D0\u05D4 \u05E0\u05D7\u05E1\u05DE\u05D4 \u05E2\u05DC \u05D9\u05D3\u05D9 \u05DE\u05D3\u05D9\u05E0\u05D9\u05D5\u05EA CORS.
    \u05D0\u05DD \u05D0\u05EA\u05D4 \u05DE\u05E0\u05D4\u05DC \u05D4\u05D0\u05EA\u05E8, \u05D0\u05E0\u05D0 \u05E2\u05D9\u05D9\u05DF \u05D5\u05D4\u05D5\u05E2\u05E5 \u05D1wiki \u05E9\u05DC Ruffle \u05E2\u05DC \u05DE\u05E0\u05EA \u05DC\u05E7\u05D1\u05DC \u05E2\u05D6\u05E8\u05D4.
error-wasm-invalid =
    Ruffle \u05E0\u05EA\u05E7\u05DC \u05D1\u05D1\u05E2\u05D9\u05D4 \u05D7\u05DE\u05D5\u05E8\u05D4 \u05EA\u05D5\u05DA \u05DB\u05D3\u05D9 \u05E0\u05D9\u05E1\u05D9\u05D5\u05DF \u05DC\u05D0\u05EA\u05D7\u05DC.
    \u05E0\u05D3\u05DE\u05D4 \u05DB\u05D9 \u05D1\u05D3\u05E3 \u05D6\u05D4 \u05D7\u05E1\u05E8\u05D9\u05DD \u05D0\u05D5 \u05DC\u05D0 \u05E2\u05D5\u05D1\u05D3\u05D9\u05DD \u05DB\u05E8\u05D0\u05D5\u05D9 \u05E7\u05D1\u05E6\u05D9\u05DD \u05D0\u05E9\u05E8 \u05DE\u05E9\u05DE\u05E9\u05D9\u05DD \u05D0\u05EA Ruffle \u05DB\u05D3\u05D9 \u05DC\u05E4\u05E2\u05D5\u05DC
    \u05D0\u05DD \u05D0\u05EA\u05D4 \u05DE\u05E0\u05D4\u05DC \u05D4\u05D0\u05EA\u05E8, \u05D0\u05E0\u05D0 \u05E2\u05D9\u05D9\u05DF \u05D5\u05D4\u05D5\u05E2\u05E5 \u05D1wiki \u05E9\u05DC Ruffle \u05E2\u05DC \u05DE\u05E0\u05EA \u05DC\u05E7\u05D1\u05DC \u05E2\u05D6\u05E8\u05D4.
error-wasm-download =
    Ruffle \u05E0\u05EA\u05E7\u05DC \u05D1\u05D1\u05E2\u05D9\u05D4 \u05D7\u05DE\u05D5\u05E8\u05D4 \u05EA\u05D5\u05DA \u05DB\u05D3\u05D9 \u05E0\u05D9\u05E1\u05D9\u05D5\u05DF \u05DC\u05D0\u05EA\u05D7\u05DC.
    \u05DC\u05E2\u05D9\u05EA\u05D9\u05DD \u05D1\u05E2\u05D9\u05D4 \u05D6\u05D5 \u05D9\u05DB\u05D5\u05DC\u05D4 \u05DC\u05E4\u05EA\u05D5\u05E8 \u05D0\u05EA \u05E2\u05E6\u05DE\u05D4, \u05D0\u05D6 \u05D0\u05EA\u05D4 \u05D9\u05DB\u05D5\u05DC \u05DC\u05E0\u05E1\u05D5\u05EA \u05DC\u05D8\u05E2\u05D5\u05DF \u05DE\u05D7\u05D3\u05E9 \u05D0\u05EA \u05D4\u05D3\u05E3 \u05D6\u05D4.
    \u05D0\u05DD \u05DC\u05D0, \u05D0\u05E0\u05D0 \u05E4\u05E0\u05D4 \u05DC\u05DE\u05E0\u05D4\u05DC \u05D4\u05D0\u05EA\u05E8.
error-wasm-disabled-on-edge =
    Ruffle \u05E0\u05DB\u05E9\u05DC \u05DC\u05D8\u05E2\u05D5\u05DF \u05D0\u05EA \u05E7\u05D5\u05D1\u05E5 \u05D4".wasm" \u05D4\u05D3\u05E8\u05D5\u05E9.
    \u05E2\u05DC \u05DE\u05E0\u05EA \u05DC\u05EA\u05E7\u05DF \u05D1\u05E2\u05D9\u05D4 \u05D6\u05D5, \u05E0\u05E1\u05D4 \u05DC\u05E4\u05EA\u05D5\u05D7 \u05D0\u05EA \u05D4\u05D2\u05D3\u05E8\u05D5\u05EA \u05D4\u05D3\u05E4\u05D3\u05E4\u05DF \u05E9\u05DC\u05DA, \u05DC\u05D7\u05E5 \u05E2\u05DC "\u05D0\u05D1\u05D8\u05D7\u05D4, \u05D7\u05D9\u05E4\u05D5\u05E9 \u05D5\u05E9\u05D9\u05E8\u05D5\u05EA",
    \u05D2\u05DC\u05D5\u05DC \u05DE\u05D8\u05D4, \u05D5\u05DB\u05D1\u05D4 \u05D0\u05EA "\u05D4\u05D2\u05D1\u05E8 \u05D0\u05EA \u05D4\u05D0\u05D1\u05D8\u05D7\u05D4 \u05E9\u05DC\u05DA \u05D1\u05E8\u05E9\u05EA".
    \u05D6\u05D4 \u05D9\u05D0\u05E4\u05E9\u05E8 \u05DC\u05D3\u05E4\u05D3\u05E4\u05DF \u05E9\u05DC\u05DA \u05DC\u05D8\u05E2\u05D5\u05DF \u05D0\u05EA \u05E7\u05D5\u05D1\u05E5 \u05D4".wasm" \u05D4\u05D3\u05E8\u05D5\u05E9.
    \u05D0\u05DD \u05D4\u05D1\u05E2\u05D9\u05D4 \u05DE\u05DE\u05E9\u05D9\u05DB\u05D4, \u05D9\u05D9\u05EA\u05DB\u05DF \u05D5\u05E2\u05DC\u05D9\u05DA \u05DC\u05D4\u05E9\u05EA\u05DE\u05E9 \u05D1\u05D3\u05E4\u05D3\u05E4\u05DF \u05D0\u05D7\u05E8.
error-wasm-unsupported-browser =
    \u05D4\u05D3\u05E4\u05D3\u05E4\u05DF \u05E9\u05D1\u05D5 \u05D0\u05EA\u05D4 \u05DE\u05E9\u05EA\u05DE\u05E9 \u05D0\u05D9\u05E0\u05D5 \u05EA\u05D5\u05DE\u05DA \u05D1\u05EA\u05D5\u05E1\u05E4\u05D9 WebAssembly \u05E9-Ruffle \u05D3\u05D5\u05E8\u05E9 \u05DB\u05D3\u05D9 \u05DC\u05E4\u05E2\u05D5\u05DC.
    \u05D0\u05E0\u05D0 \u05E2\u05D1\u05D5\u05E8 \u05DC\u05D3\u05E4\u05D3\u05E4\u05DF \u05E0\u05EA\u05DE\u05DA.
    \u05D0\u05EA\u05D4 \u05D9\u05DB\u05D5\u05DC \u05DC\u05DE\u05E6\u05D5\u05D0 \u05E8\u05E9\u05D9\u05DE\u05D4 \u05E9\u05DC \u05D3\u05E4\u05D3\u05E4\u05E0\u05D9\u05DD \u05E0\u05EA\u05DE\u05DB\u05D9\u05DD \u05D1-Wiki \u05E9\u05DC\u05E0\u05D5.
error-javascript-conflict =
    Ruffle \u05E0\u05EA\u05E7\u05DC \u05D1\u05D1\u05E2\u05D9\u05D4 \u05D7\u05DE\u05D5\u05E8\u05D4 \u05EA\u05D5\u05DA \u05DB\u05D3\u05D9 \u05E0\u05D9\u05E1\u05D9\u05D5\u05DF \u05DC\u05D0\u05EA\u05D7\u05DC.
    \u05E0\u05D3\u05DE\u05D4 \u05DB\u05D9 \u05D3\u05E3 \u05D6\u05D4 \u05DE\u05E9\u05EA\u05DE\u05E9 \u05D1\u05E7\u05D5\u05D3 JavaScript \u05D0\u05E9\u05E8 \u05DE\u05EA\u05E0\u05D2\u05E9 \u05E2\u05DD Ruffle.
    \u05D0\u05DD \u05D0\u05EA\u05D4 \u05DE\u05E0\u05D4\u05DC \u05D4\u05D0\u05EA\u05E8, \u05D0\u05E0\u05D5 \u05DE\u05D6\u05DE\u05D9\u05E0\u05D9\u05DD \u05D0\u05D5\u05EA\u05DA \u05DC\u05E0\u05E1\u05D5\u05EA \u05DC\u05D8\u05E2\u05D5\u05DF \u05D0\u05EA \u05D4\u05D3\u05E3 \u05EA\u05D7\u05EA \u05E2\u05DE\u05D5\u05D3 \u05E8\u05D9\u05E7.
error-javascript-conflict-outdated = \u05D1\u05E0\u05D5\u05E1\u05E3, \u05D0\u05EA\u05D4 \u05D9\u05DB\u05D5\u05DC \u05DC\u05E0\u05E1\u05D5\u05EA \u05D5\u05DC\u05D4\u05E2\u05DC\u05D5\u05EA \u05D2\u05E8\u05E1\u05D0\u05D5\u05EA \u05E2\u05D3\u05DB\u05E0\u05D9\u05D5\u05EA \u05E9\u05DC Ruffle \u05D0\u05E9\u05E8 \u05E2\u05DC\u05D5\u05DC\u05D9\u05DD \u05DC\u05E2\u05E7\u05D5\u05E3 \u05D1\u05E2\u05D9\u05D4 \u05D6\u05D5 (\u05D2\u05E8\u05E1\u05D4 \u05D6\u05D5 \u05D4\u05D9\u05E0\u05D4 \u05DE\u05D9\u05D5\u05E9\u05E0\u05EA : { $buildDate }).
error-csp-conflict =
    Ruffle \u05E0\u05EA\u05E7\u05DC \u05D1\u05D1\u05E2\u05D9\u05D4 \u05D7\u05DE\u05D5\u05E8\u05D4 \u05EA\u05D5\u05DA \u05DB\u05D3\u05D9 \u05E0\u05D9\u05E1\u05D9\u05D5\u05DF \u05DC\u05D0\u05EA\u05D7\u05DC.
    \u05DE\u05D3\u05D9\u05E0\u05D9\u05D5\u05EA \u05D0\u05D1\u05D8\u05D7\u05EA \u05D4\u05EA\u05D5\u05DB\u05DF \u05E9\u05DC \u05E9\u05E8\u05EA\u05D5 \u05E9\u05DC \u05D0\u05EA\u05E8 \u05D6\u05D4 \u05D0\u05D9\u05E0\u05D4 \u05DE\u05D0\u05E4\u05E9\u05E8\u05EA \u05DC\u05E7\u05D5\u05D1\u05E5 \u05D4"wasm." \u05D4\u05D3\u05E8\u05D5\u05E9 \u05DC\u05E4\u05E2\u05D5\u05DC.
    \u05D0\u05DD \u05D0\u05EA\u05D4 \u05DE\u05E0\u05D4\u05DC \u05D4\u05D0\u05EA\u05E8, \u05D0\u05E0\u05D0 \u05E2\u05D9\u05D9\u05DF \u05D5\u05D4\u05D5\u05E2\u05E5 \u05D1wiki \u05E9\u05DC Ruffle \u05E2\u05DC \u05DE\u05E0\u05EA \u05DC\u05E7\u05D1\u05DC \u05E2\u05D6\u05E8\u05D4.
error-unknown =
    Ruffle \u05E0\u05EA\u05E7\u05DC \u05D1\u05D1\u05E2\u05D9\u05D4 \u05D7\u05DE\u05D5\u05E8\u05D4 \u05D1\u05E0\u05D9\u05E1\u05D9\u05D5\u05DF \u05DC\u05D4\u05E6\u05D9\u05D2 \u05D0\u05EA \u05EA\u05D5\u05DB\u05DF \u05E4\u05DC\u05D0\u05E9 \u05D6\u05D4.
    { $outdated ->
        [true] \u05D0\u05DD \u05D0\u05EA\u05D4 \u05DE\u05E0\u05D4\u05DC \u05D4\u05D0\u05EA\u05E8, \u05D0\u05E0\u05D0 \u05E0\u05E1\u05D4 \u05DC\u05D4\u05E2\u05DC\u05D5\u05EA \u05D2\u05E8\u05E1\u05D4 \u05E2\u05D3\u05DB\u05E0\u05D9\u05EA \u05D9\u05D5\u05EA\u05E8 \u05E9\u05DC Ruffle (\u05D2\u05E8\u05E1\u05D4 \u05D6\u05D5 \u05D4\u05D9\u05E0\u05D4 \u05DE\u05D9\u05D5\u05E9\u05E0\u05EA:  { $buildDate }).
       *[false] \u05D6\u05D4 \u05DC\u05D0 \u05D0\u05DE\u05D5\u05E8 \u05DC\u05E7\u05E8\u05D5\u05EA, \u05E0\u05E9\u05DE\u05D7 \u05D0\u05DD \u05EA\u05D5\u05DB\u05DC \u05DC\u05E9\u05EA\u05E3 \u05EA\u05E7\u05DC\u05D4 \u05D6\u05D5!
    }
`,"save-manager.ftl":`save-delete-prompt = \u05D4\u05D0\u05DD \u05D0\u05EA\u05D4 \u05D1\u05D8\u05D5\u05D7 \u05E9\u05D1\u05E8\u05E6\u05D5\u05E0\u05DA \u05DC\u05DE\u05D7\u05D5\u05E7 \u05D0\u05EA \u05E7\u05D5\u05D1\u05E5 \u05E9\u05DE\u05D9\u05E8\u05D4 \u05D6\u05D4?
save-reload-prompt =
    \u05D4\u05D3\u05E8\u05DA \u05D4\u05D9\u05D7\u05D9\u05D3\u05D4 { $action ->
        [delete] \u05DC\u05DE\u05D7\u05D5\u05E7
       *[replace] \u05DC\u05D4\u05D7\u05DC\u05D9\u05E3
    } \u05D0\u05EA \u05E7\u05D5\u05D1\u05E5 \u05D4\u05E9\u05DE\u05D9\u05E8\u05D4 \u05D4\u05D6\u05D4 \u05DE\u05D1\u05DC\u05D9 \u05DC\u05D2\u05E8\u05D5\u05DD \u05DC\u05D5 \u05DC\u05D4\u05EA\u05E0\u05D2\u05E9 \u05D4\u05D9\u05D0 \u05DC\u05D8\u05E2\u05D5\u05DF \u05DE\u05D7\u05D3\u05E9 \u05D0\u05EA \u05EA\u05D5\u05DB\u05DF \u05D6\u05D4. \u05D4\u05D0\u05DD \u05D0\u05EA\u05D4 \u05E8\u05D5\u05E6\u05D4 \u05DC\u05D4\u05DE\u05E9\u05D9\u05DA \u05D1\u05DB\u05DC \u05D6\u05D0\u05EA?
save-download = \u05D4\u05D5\u05E8\u05D3\u05D4
save-replace = \u05D4\u05D7\u05DC\u05E4\u05D4
save-delete = \u05DE\u05D7\u05D9\u05E7\u05D4
save-backup-all = \u05D4\u05D5\u05E8\u05D3\u05EA \u05DB\u05DC \u05E7\u05D1\u05E6\u05D9 \u05D4\u05E9\u05DE\u05D9\u05E8\u05D4
`,"volume-controls.ftl":`volume-controls-mute = \u05D4\u05E9\u05EA\u05E7
volume-controls-unmute = \u05D1\u05D9\u05D8\u05D5\u05DC \u05D4\u05E9\u05EA\u05E7\u05D4
`},"hr-HR":{"context_menu.ftl":`context-menu-download-swf = Preuzmi SWF datoteku
context-menu-copy-debug-info = Kopiraj informacije o otklanjanju pogre\u0161aka
context-menu-open-save-manager = Otvori Upravitelj spremanja
context-menu-about-ruffle =
    { $flavor ->
    [extension] O pro\u0161irenju Ruffle ({ $version })
    *[other] O Ruffle ({ $version })
    }
context-menu-hide = Sakrij ovaj izbornik
context-menu-exit-fullscreen = Iza\u0111i iz cijelog zaslona
context-menu-enter-fullscreen = U\u0111i u cijeli zaslon
context-menu-volume-controls = Kontrole glasno\u0107e
`,"messages.ftl":`message-cant-embed =
    Ruffle nije uspio pokrenuti Flash ugra\u0111en na ovoj stranici.
    Mo\u017Eete poku\u0161ati otvoriti datoteku u zasebnoj kartici kako biste izbjegli ovaj problem.
message-restored-from-bfcache =
    Va\u0161 je preglednik vratio ovaj Flash sadr\u017Eaj iz prethodne sesije.
    Za novi po\u010Detak ponovno u\u010Ditajte stranicu.
panic-title = Ne\u0161to je po\u0161lo po zlu :(
more-info = Dodatne informacije
run-anyway = Svejedno pokreni
continue = Nastavi
report-bug = Prijavi gre\u0161ku
update-ruffle = A\u017Eurirajte Ruffle
ruffle-demo = Web demo
ruffle-desktop = Aplikacija za stolna ra\u010Dunala
ruffle-wiki = Pogledajte Ruffle Wiki
enable-hardware-acceleration = Izgleda da je hardversko ubrzanje onemogu\u0107eno. Iako Ruffle mo\u017Eda radi, mogao bi biti vrlo spor. Kako omogu\u0107iti hardversko ubrzanje mo\u017Eete saznati slijede\u0107i donju poveznicu:
enable-hardware-acceleration-link = \u010Cesto postavljana pitanja - Ubrzanje hardvera u Chromeu
view-error-details = Prika\u017Ei detalje o pogre\u0161ci
open-in-new-tab = Otvori u novoj kartici
click-to-unmute = Kliknite za uklju\u010Divanje zvuka
clipboard-message-title = Kopiranje i lijepljenje u Ruffleu
clipboard-message-description =
    { $variant ->
       *[unsupported] Va\u0161 preglednik ne podr\u017Eava puni pristup me\u0111uspremniku,
        [access-denied] Pristup me\u0111uspremniku je uskra\u0107en,
    } ali uvijek mo\u017Eete umjesto toga koristiti ove pre\u010Dace:
clipboard-message-copy = { " " } za kopiranje
clipboard-message-cut = { " " } za izrezivanje
clipboard-message-paste = { " " } za lijepljenje
error-canvas-reload = Nije mogu\u0107e ponovno u\u010Ditavanje s rendererom platna kada je renderer platna ve\u0107 u upotrebi.
error-file-protocol =
    \u010Cini se da koristite Ruffle na protokolu "file:".
    Ovo ne radi jer preglednici blokiraju mnoge zna\u010Dajke iz sigurnosnih razloga.
    Umjesto toga, pozivamo vas da postavite lokalni poslu\u017Eitelj ili koristite web demo ili desktop aplikaciju.
error-javascript-config =
    Ruffle je nai\u0161ao na veliki problem zbog neto\u010Dne konfiguracije JavaScripta.
    Ako ste administrator poslu\u017Eitelja, pozivamo vas da provjerite detalje pogre\u0161ke kako biste saznali koji je parametar uzrok problema. Tako\u0111er mo\u017Eete konzultirati Ruffle wiki za pomo\u0107.
error-wasm-not-found =
    Ruffle nije uspio u\u010Ditati potrebnu komponentu datoteke ".wasm".
    Ako ste administrator poslu\u017Eitelja, provjerite je li datoteka ispravno prenesena.
    Ako se problem nastavi, mo\u017Eda \u0107ete morati upotrijebiti postavku "publicPath": za pomo\u0107 se obratite Ruffle wikiju.
error-wasm-mime-type =
    Ruffle je nai\u0161ao na ozbiljan problem prilikom poku\u0161aja inicijalizacije.
    Ovaj web poslu\u017Eitelj ne poslu\u017Euje ".wasm" datoteke s ispravnom MIME vrstom.
    Ako ste administrator poslu\u017Eitelja, obratite se Ruffle wiki stranici za pomo\u0107.
error-invalid-swf =
    Ruffle ne mo\u017Ee analizirati tra\u017Eenu datoteku.
    Najvjerojatniji razlog je taj \u0161to tra\u017Eena datoteka nije valjani SWF.
error-swf-fetch =
    Ruffle nije uspio u\u010Ditati Flash SWF datoteku.
    Najvjerojatniji razlog je taj \u0161to datoteka vi\u0161e ne postoji, pa Ruffle nema \u0161to u\u010Ditati.
    Poku\u0161ajte se obratiti administratoru web-mjesta za pomo\u0107.
error-swf-cors =
    Ruffle nije uspio u\u010Ditati Flash SWF datoteku.
    Pristup dohva\u0107anju vjerojatno je blokiran pravilom CORS.
    Ako ste administrator poslu\u017Eitelja, za pomo\u0107 se obratite Ruffle wikiju.
error-wasm-cors =
    Ruffle nije uspio u\u010Ditati potrebnu komponentu datoteke ".wasm".
    Pristup dohva\u0107anju vjerojatno je blokiran CORS pravilom.
    Ako ste administrator poslu\u017Eitelja, za pomo\u0107 se obratite Ruffle wikiju.
error-wasm-invalid =
    Ruffle je nai\u0161ao na ozbiljan problem prilikom poku\u0161aja inicijalizacije.
    \u010Cini se da ovoj stranici nedostaju ili su datoteke neva\u017Ee\u0107e za pokretanje Rufflea.
    Ako ste administrator poslu\u017Eitelja, za pomo\u0107 se obratite Ruffle wikiju.
error-wasm-download =
    Ruffle je nai\u0161ao na ozbiljan problem prilikom poku\u0161aja inicijalizacije.
    To se \u010Desto mo\u017Ee samo rije\u0161iti, pa mo\u017Eete poku\u0161ati ponovno u\u010Ditati stranicu.
    U suprotnom, obratite se administratoru web-mjesta.
error-wasm-disabled-on-edge =
    Ruffle nije uspio u\u010Ditati potrebnu komponentu datoteke ".wasm".
    Da biste to rije\u0161ili, poku\u0161ajte otvoriti postavke preglednika, kliknuti "Privatnost, pretra\u017Eivanje i usluge", pomaknuti se prema dolje i isklju\u010Diti "Pobolj\u0161ajte sigurnost na webu".
    To \u0107e omogu\u0107iti va\u0161em pregledniku da u\u010Dita potrebne datoteke ".wasm".
    Ako se problem nastavi, mo\u017Eda \u0107ete morati koristiti drugi preglednik.
error-wasm-unsupported-browser =
    Preglednik koji koristite ne podr\u017Eava WebAssembly ekstenzije koje su potrebne za rad Rufflea.
    Molimo prebacite se na podr\u017Eani preglednik.
    Popis podr\u017Eanih preglednika mo\u017Eete prona\u0107i na Wiki stranici.
error-javascript-conflict =
    Ruffle je nai\u0161ao na ozbiljan problem prilikom poku\u0161aja inicijalizacije.
    \u010Cini se da ova stranica koristi JavaScript kod koji je u sukobu s Ruffleom.
    Ako ste administrator poslu\u017Eitelja, pozivamo vas da poku\u0161ate u\u010Ditati datoteku na praznoj stranici.
error-javascript-conflict-outdated = Tako\u0111er mo\u017Eete poku\u0161ati prenijeti noviju verziju Rufflea koja bi mogla zaobi\u0107i problem (trenutna verzija je zastarjela: { $buildDate }).
error-csp-conflict =
    Ruffle je nai\u0161ao na ozbiljan problem prilikom poku\u0161aja inicijalizacije.
    Pravila sigurnosti sadr\u017Eaja ovog web poslu\u017Eitelja ne dopu\u0161taju pokretanje potrebne komponente ".wasm".
    Ako ste administrator poslu\u017Eitelja, za pomo\u0107 se obratite Ruffle wikiju.
error-url-invalid =
    Ruffle nije uspio u\u010Ditati Flash SWF datoteku.
    Najvjerojatniji razlog je taj \u0161to je Ruffleu proslije\u0111en neva\u017Ee\u0107i URL za SWF datoteku.
error-unknown =
    Ruffle je nai\u0161ao na ozbiljan problem prilikom poku\u0161aja prikaza ovog Flash sadr\u017Eaja.
    { $outdated ->
    [true] Ako ste administrator poslu\u017Eitelja, poku\u0161ajte prenijeti noviju verziju Rufflea (trenutna verzija je zastarjela: { $buildDate }).
    *[false] Ovo se ne bi trebalo doga\u0111ati, pa bismo vam bili jako zahvalni ako biste prijavili gre\u0161ku!
    }
`,"save-manager.ftl":`save-delete-prompt = Jeste li sigurni da \u017Eelite izbrisati ovu spremljenu datoteku?
save-reload-prompt =
    Jedini na\u010Din da { $action ->
    [delete] izbri\u0161ete
    *[replace] zamijenite
    } ovu datoteku za spremanje bez potencijalnog sukoba jest ponovno u\u010Ditavanje ovog sadr\u017Eaja. \u017Delite li ipak nastaviti?
save-download = Preuzmite
save-replace = Zamijeni
save-delete = Izbri\u0161i
save-backup-all = Preuzmi sve spremljene datoteke
`,"volume-controls.ftl":`volume-controls-mute = Isklju\u010Di zvuk
volume-controls-unmute = Uklju\u010Di zvuk
`},"hu-HU":{"context_menu.ftl":`context-menu-download-swf = SWF f\xE1jl let\xF6lt\xE9se
context-menu-copy-debug-info = Hibakeres\xE9si inform\xE1ci\xF3k m\xE1sol\xE1sa
context-menu-open-save-manager = Ment\xE9skezel\u0151 megnyit\xE1sa
context-menu-about-ruffle =
    { $flavor ->
        [extension] A Ruffle kieg\xE9sz\xEDt\u0151 ({ $version }) n\xE9vjegye
       *[other] A Ruffle ({ $version }) n\xE9vjegye
    }
context-menu-hide = Ezen men\xFC elrejt\xE9se
context-menu-exit-fullscreen = Kil\xE9p\xE9s a teljes k\xE9perny\u0151b\u0151l
context-menu-enter-fullscreen = V\xE1lt\xE1s teljes k\xE9perny\u0151re
context-menu-volume-controls = Hanger\u0151szab\xE1lyz\xF3
`,"messages.ftl":`message-cant-embed =
    A Ruffle nem tudta futtatni az oldalba \xE1gyazott Flash tartalmat.
    A probl\xE9ma kiker\xFCl\xE9s\xE9hez megpr\xF3b\xE1lhatod megnyitni a f\xE1jlt egy k\xFCl\xF6n lapon.
message-restored-from-bfcache =
    A b\xF6ng\xE9sz\u0151 ezt a Flash tartalmat egy kor\xE1bbi munkamenetb\u0151l \xE1ll\xEDtotta vissza.
    A tiszta indul\xE1shoz friss\xEDtse az oldalt.
panic-title = Valami baj t\xF6rt\xE9nt :(
more-info = Tov\xE1bbi inform\xE1ci\xF3
run-anyway = Futtat\xE1s m\xE9gis
continue = Folytat\xE1s
report-bug = Hiba jelent\xE9se
update-ruffle = Ruffle friss\xEDt\xE9se
ruffle-demo = Webes dem\xF3
ruffle-desktop = Asztali alkalmaz\xE1s
ruffle-wiki = Ruffle Wiki megnyit\xE1sa
enable-hardware-acceleration = \xDAgy t\u0171nik, a hardveres gyors\xEDt\xE1s ki van kapcsolva. B\xE1r a Ruffle m\u0171k\xF6dhet, nagyon lass\xFA lehet. Az al\xE1bbi hivatkoz\xE1st k\xF6vetve megtudhatod, hogyan enged\xE9lyezd a hardveres gyors\xEDt\xE1st:
enable-hardware-acceleration-link = GYIK - Chrome hardveres gyors\xEDt\xE1s
view-error-details = Hiba r\xE9szletei
open-in-new-tab = Megnyit\xE1s \xFAj lapon
click-to-unmute = Kattints a n\xE9m\xEDt\xE1s felold\xE1s\xE1hoz
clipboard-message-title = M\xE1sol\xE1s \xE9s be\xEDlleszt\xE9s a Ruffle-ben
clipboard-message-description =
    { $variant ->
       *[unsupported] A b\xF6ng\xE9sz\u0151d nem t\xE1mogatja a v\xE1g\xF3laphoz val\xF3 teljes hozz\xE1f\xE9r\xE9st,
        [access-denied] A v\xE1g\xF3laphoz val\xF3 hozz\xE1f\xE9r\xE9s el lett utas\xEDtva,
    } de mindig haszn\xE1lhatod ezeket a gyorsbillenty\u0171ket helyette:
clipboard-message-copy = { " " } m\xE1sol\xE1shoz
clipboard-message-cut = { " " } kiv\xE1g\xE1shoz
clipboard-message-paste = { " " } beilleszt\xE9shez
error-canvas-reload = \xDAjrat\xF6lt\xE9s a canvas megjelen\xEDt\u0151vel nem lehets\xE9ges, ha m\xE1r az van haszn\xE1latban.
error-file-protocol =
    \xDAgy t\u0171nik, a Ruffle-t a "file:" protokollon futtatod.
    Ez nem m\u0171k\xF6dik, mivel \xEDgy a b\xF6ng\xE9sz\u0151k biztons\xE1gi okokb\xF3l sz\xE1mos funkci\xF3 m\u0171k\xF6d\xE9s\xE9t letiltj\xE1k.
    Ehelyett azt aj\xE1nljuk hogy ind\xEDts egy helyi kiszolg\xE1l\xF3t, vagy haszn\xE1ld a webes dem\xF3t vagy az asztali alkalmaz\xE1st.
error-javascript-config =
    A Ruffle komoly probl\xE9m\xE1ba \xFCtk\xF6z\xF6tt egy helytelen JavaScript-konfigur\xE1ci\xF3 miatt.
    Ha a szerver rendszergazd\xE1ja vagy, k\xE9rj\xFCk, ellen\u0151rizd a hiba r\xE9szleteit, hogy megtudd, melyik param\xE9ter a hib\xE1s.
    A Ruffle wikiben is tal\xE1lhatsz ehhez seg\xEDts\xE9get.
error-wasm-not-found =
    A Ruffle nem tudta bet\xF6lteni a sz\xFCks\xE9ges ".wasm" \xF6sszetev\u0151t.
    Ha a szerver rendszergazd\xE1ja vagy, k\xE9rj\xFCk ellen\u0151rizd, hogy a f\xE1jl megfelel\u0151en lett-e felt\xF6ltve.
    Ha a probl\xE9ma tov\xE1bbra is fenn\xE1ll, el\u0151fordulhat, hogy a "publicPath" be\xE1ll\xEDt\xE1st kell haszn\xE1lnod: seg\xEDts\xE9g\xE9rt keresd fel a Ruffle wikit.
error-wasm-mime-type =
    A Ruffle komoly probl\xE9m\xE1ba \xFCtk\xF6z\xF6tt az inicializ\xE1l\xE1s sor\xE1n.
    Ez a webszerver a ".wasm" f\xE1jlokat nem a megfelel\u0151 MIME-t\xEDpussal szolg\xE1lja ki.
    Ha a szerver rendszergazd\xE1ja vagy, k\xE9rj\xFCk, keresd fel a Ruffle wikit seg\xEDts\xE9g\xE9rt.
error-invalid-swf =
    A Ruffle nem tudta \xE9rtelmezni a k\xE9rt f\xE1jlt.
    Ennek a legval\xF3sz\xEDn\u0171bb oka az, hogy a k\xE9rt f\xE1jl nem \xE9rv\xE9nyes SWF.
error-swf-fetch =
    A Ruffle nem tudta bet\xF6lteni a Flash SWF f\xE1jlt.
    A legval\xF3sz\xEDn\u0171bb ok az, hogy a f\xE1jl m\xE1r nem l\xE9tezik, \xEDgy a Ruffle sz\xE1m\xE1ra nincs mit bet\xF6lteni.
    Pr\xF3b\xE1ld meg felvenni a kapcsolatot a webhely rendszergazd\xE1j\xE1val seg\xEDts\xE9g\xE9rt.
error-swf-cors =
    A Ruffle nem tudta bet\xF6lteni a Flash SWF f\xE1jlt.
    A lek\xE9r\xE9shez val\xF3 hozz\xE1f\xE9r\xE9st val\xF3sz\xEDn\u0171leg letiltotta a CORS-h\xE1zirend.
    Ha a szerver rendszergazd\xE1ja vagy, k\xE9rj\xFCk, keresd fel a Ruffle wikit seg\xEDts\xE9g\xE9rt.
error-wasm-cors =
    A Ruffle nem tudta bet\xF6lteni a sz\xFCks\xE9ges ".wasm" \xF6sszetev\u0151t.
    A lek\xE9r\xE9shez val\xF3 hozz\xE1f\xE9r\xE9st val\xF3sz\xEDn\u0171leg letiltotta a CORS-h\xE1zirend.
    Ha a szerver rendszergazd\xE1ja vagy, k\xE9rj\xFCk keresd fel a Ruffle wikit seg\xEDts\xE9g\xE9rt.
error-wasm-invalid =
    A Ruffle komoly probl\xE9m\xE1ba \xFCtk\xF6z\xF6tt az inicializ\xE1l\xE1s sor\xE1n.
    \xDAgy t\u0171nik, hogy ezen az oldalon hi\xE1nyoznak vagy hib\xE1sak a Ruffle futtat\xE1s\xE1hoz sz\xFCks\xE9ges f\xE1jlok.
    Ha a szerver rendszergazd\xE1ja vagy, k\xE9rj\xFCk keresd fel a Ruffle wikit seg\xEDts\xE9g\xE9rt.
error-wasm-download =
    A Ruffle komoly probl\xE9m\xE1ba \xFCtk\xF6z\xF6tt az inicializ\xE1l\xE1s sor\xE1n.
    Ez gyakran mag\xE1t\xF3l megold\xF3dik, ez\xE9rt megpr\xF3b\xE1lhatod \xFAjrat\xF6lteni az oldalt.
    Ellenkez\u0151 esetben fordulj a webhely rendszergazd\xE1j\xE1hoz.
error-wasm-disabled-on-edge =
    A Ruffle nem tudta bet\xF6lteni a sz\xFCks\xE9ges ".wasm" \xF6sszetev\u0151t.
    A probl\xE9ma megold\xE1s\xE1hoz nyisd meg a b\xF6ng\xE9sz\u0151 be\xE1ll\xEDt\xE1sait, kattints az \u201EAdatv\xE9delem, keres\xE9s \xE9s szolg\xE1ltat\xE1sok\u201D elemre, g\xF6rgess le, \xE9s kapcsold ki a \u201EFokozott biztons\xE1g a weben\u201D opci\xF3t.
    Ez lehet\u0151v\xE9 teszi a b\xF6ng\xE9sz\u0151 sz\xE1m\xE1ra, hogy bet\xF6ltse a sz\xFCks\xE9ges ".wasm" f\xE1jlokat.
    Ha a probl\xE9ma tov\xE1bbra is fenn\xE1ll, lehet, hogy m\xE1sik b\xF6ng\xE9sz\u0151t kell haszn\xE1lnod.
error-wasm-unsupported-browser =
    Az \xE1ltalad haszn\xE1lt b\xF6ng\xE9sz\u0151 nem t\xE1mogatja a Ruffle futtat\xE1s\xE1hoz sz\xFCks\xE9ges WebAssembly kieg\xE9sz\xEDt\xE9seket.
    K\xE9rlek, v\xE1lts egy t\xE1mogatott b\xF6ng\xE9sz\u0151re.
    A t\xE1mogatott b\xF6ng\xE9sz\u0151k list\xE1j\xE1t a Wikin tal\xE1lod.
error-javascript-conflict =
    A Ruffle komoly probl\xE9m\xE1ba \xFCtk\xF6z\xF6tt az inicializ\xE1l\xE1s sor\xE1n.
    \xDAgy t\u0171nik, ez az oldal olyan JavaScript-k\xF3dot haszn\xE1l, amely \xFCtk\xF6zik a Ruffle-lel.
    Ha a kiszolg\xE1l\xF3 rendszergazd\xE1ja vagy, k\xE9rj\xFCk, pr\xF3b\xE1ld meg a f\xE1jlt egy \xFCres oldalon bet\xF6lteni.
error-javascript-conflict-outdated = Megpr\xF3b\xE1lhatod tov\xE1bb\xE1 felt\xF6lteni a Ruffle egy \xFAjabb verzi\xF3j\xE1t is, amely megker\xFClheti a probl\xE9m\xE1t (a jelenlegi elavult: { $buildDate }).
error-csp-conflict =
    A Ruffle komoly probl\xE9m\xE1ba \xFCtk\xF6z\xF6tt az inicializ\xE1l\xE1s sor\xE1n.
    A kiszolg\xE1l\xF3 tartalombiztons\xE1gi h\xE1zirendje nem teszi lehet\u0151v\xE9 a sz\xFCks\xE9ges \u201E.wasm\u201D \xF6sszetev\u0151k futtat\xE1s\xE1t.
    Ha a szerver rendszergazd\xE1ja vagy, k\xE9rj\xFCk, keresd fel a Ruffle wikit seg\xEDts\xE9g\xE9rt.
error-unknown =
    A Ruffle komoly probl\xE9m\xE1ba \xFCtk\xF6z\xF6tt, mik\xF6zben megpr\xF3b\xE1lta megjelen\xEDteni ezt a Flash-tartalmat.
    { $outdated ->
        [true] Ha a szerver rendszergazd\xE1ja vagy, k\xE9rj\xFCk, pr\xF3b\xE1ld meg felt\xF6lteni a Ruffle egy \xFAjabb verzi\xF3j\xE1t (a jelenlegi elavult: { $buildDate }).
       *[false] Ennek nem lett volna szabad megt\xF6rt\xE9nnie, ez\xE9rt nagyon h\xE1l\xE1sak lenn\xE9nk, ha jelezn\xE9d a hib\xE1t!
    }
`,"save-manager.ftl":`save-delete-prompt = Biztosan t\xF6r\xF6lni akarod ezt a ment\xE9st?
save-reload-prompt =
    Ennek a ment\xE9snek az esetleges konfliktus n\xE9lk\xFCli { $action ->
        [delete] t\xF6rl\xE9s\xE9hez
       *[replace] cser\xE9j\xE9hez
    } \xFAjra kell t\xF6lteni a tartalmat. M\xE9gis szeretn\xE9d folytatni?
save-download = Let\xF6lt\xE9s
save-replace = Csere
save-delete = T\xF6rl\xE9s
save-backup-all = Az \xF6sszes f\xE1jl let\xF6lt\xE9se
`,"volume-controls.ftl":`volume-controls-mute = N\xE9m\xEDt\xE1s
volume-controls-unmute = N\xE9m\xEDt\xE1s felold\xE1sa
`},"id-ID":{"context_menu.ftl":`context-menu-download-swf = Unduh SWF
context-menu-copy-debug-info = Salin info debug
context-menu-open-save-manager = Buka Manager Save
context-menu-about-ruffle =
    { $flavor ->
        [extension] Tentang Ekstensi Ruffle ({ $version })
       *[other] Tentang Ruffle ({ $version })
    }
context-menu-hide = Sembunyikan Menu ini
context-menu-exit-fullscreen = Keluar dari layar penuh
context-menu-enter-fullscreen = Masuk mode layar penuh
context-menu-volume-controls = Pengaturan Volume
`,"messages.ftl":`message-cant-embed =
    Ruffle tidak dapat menjalankan Flash yang disematkan di halaman ini.
    Anda dapat mencoba membuka berkas di tab terpisah, untuk menghindari masalah ini.
panic-title = Terjadi kesalahan :(
more-info = Info lebih lanjut
run-anyway = Jalankan
continue = Lanjutkan
report-bug = Laporkan Bug
update-ruffle = Perbarui Ruffle
ruffle-demo = Demo Web
ruffle-desktop = Aplikasi Desktop
ruffle-wiki = Kunjungi Wiki Ruffle
view-error-details = Tunjukan Detail Error
open-in-new-tab = Buka di Tab Baru
click-to-unmute = Tekan untuk menyalakan suara
clipboard-message-title = Menyalin dan Menempel di Ruffle
clipboard-message-copy = { " " } untuk menyalin
clipboard-message-cut = { " " } untuk memotong
clipboard-message-paste = { " " } untuk menempel
error-file-protocol =
    Sepertinya anda menjalankan Ruffle di protokol "file:".
    Ini tidak berfungsi karena browser memblokir fitur ini dengan alasan keamanan.
    Sebagai gantinya, kami mengajak anda untuk membuat server lokal, menggunakan demo web atau aplikasi desktop.
error-javascript-config =
    Ruffle mengalami masalah besar karena konfigurasi JavaScript yang salah.
    Jika Anda adalah administrator server ini, kami mengajak Anda untuk memeriksa detail kesalahan untuk mengetahui parameter mana yang salah.
    Anda juga dapat membaca wiki Ruffle untuk mendapatkan bantuan.
error-wasm-not-found =
    Ruffle gagal memuat komponen berkas ".wasm" yang diperlukan.
    Jika Anda adalah administrator server ini, pastikan berkas telah diunggah dengan benar.
    Jika masalah terus berlanjut, Anda mungkin perlu menggunakan pengaturan "publicPath": silakan baca wiki Ruffle untuk mendapatkan bantuan.
error-wasm-mime-type =
    Ruffle mengalami masalah ketika mencoba melakukan inisialisasi.
    Server web ini tidak melayani berkas ".wasm" dengan tipe MIME yang benar.
    Jika Anda adalah administrator server ini, silakan baca wiki Ruffle untuk mendapatkan bantuan.
error-invalid-swf =
    Ruffle tidak dapat membaca berkas yang diminta.
    Kemungkinan terbesar berkas yang diminta bukan berkas SWF valid.
error-swf-fetch =
    Ruffle gagal memuat berkas SWF Flash.
    Kemungkinan berkas tersebut sudah tidak ada, sehingga tidak dapat dimuat oleh Ruffle.
    Coba hubungi administrator situs web ini untuk mendapatkan bantuan.
error-swf-cors =
    Ruffle gagal memuat berkas SWF Flash.
    Akses untuk memuat kemungkinan telah diblokir oleh kebijakan CORS.
    Jika Anda adalah administrator server ini, silakan baca wiki Ruffle untuk mendapatkan bantuan.
error-wasm-cors =
    Ruffle gagal memuat komponen berkas ".wasm" yang diperlukan.
    Akses untuk mengambil kemungkinan telah diblokir oleh kebijakan CORS.
    Jika Anda adalah administrator server ini, silakan baca wiki Ruffle untuk mendapatkan bantuan.
error-wasm-invalid =
    Ruffle mengalami masalah besar ketika mencoba melakukan inisialisasi.
    Sepertinya halaman ini memiliki berkas yang hilang atau tidak valid untuk menjalankan Ruffle.
    Jika Anda adalah administrator server ini, silakan baca wiki Ruffle untuk mendapatkan bantuan.
error-wasm-download =
    Ruffle mengalami masalah besar ketika mencoba melakukan inisialisasi.
    Hal ini sering kali dapat teratasi dengan sendirinya, sehingga Anda dapat mencoba memuat ulang halaman.
    Jika tidak, silakan hubungi administrator situs web ini.
error-wasm-disabled-on-edge =
    Ruffle gagal memuat komponen berkas ".wasm" yang diperlukan.
    Untuk mengatasinya, coba buka pengaturan peramban Anda, klik "Privasi, pencarian, dan layanan", turun ke bawah, dan matikan "Tingkatkan keamanan Anda di web".
    Ini akan memungkinkan browser Anda memuat berkas ".wasm" yang diperlukan.
    Jika masalah berlanjut, Anda mungkin harus menggunakan browser yang berbeda.
error-javascript-conflict =
    Ruffle mengalami masalah besar ketika mencoba melakukan inisialisasi.
    Sepertinya situs web ini menggunakan kode JavaScript yang bertentangan dengan Ruffle.
    Jika Anda adalah administrator server ini, kami mengajak Anda untuk mencoba memuat berkas pada halaman kosong.
error-javascript-conflict-outdated = Anda juga dapat mencoba mengunggah versi Ruffle yang lebih baru yang mungkin dapat mengatasi masalah ini (versi saat ini sudah kedaluwarsa: { $buildDate }).
error-csp-conflict =
    Ruffle mengalami masalah besar ketika mencoba melakukan inisialisasi.
    Kebijakan Keamanan Konten server web ini tidak mengizinkan komponen ".wasm" yang diperlukan untuk dijalankan.
    Jika Anda adalah administrator server ini, silakan baca wiki Ruffle untuk mendapatkan bantuan.
error-unknown =
    Ruffle mengalami masalah besar saat menampilkan konten Flash ini.
    { $outdated ->
        [true] Jika Anda administrator server ini, cobalah untuk mengganti versi Ruffle yang lebih baru (versi saat ini sudah kedaluwarsa: { $buildDate }).
       *[false] Hal ini seharusnya tidak terjadi, jadi kami sangat menghargai jika Anda dapat melaporkan bug ini!
    }
`,"save-manager.ftl":`save-delete-prompt = Anda yakin ingin menghapus berkas ini?
save-reload-prompt =
    Satu-satunya cara untuk { $action ->
        [delete] menghapus
       *[replace] mengganti
    } berkas penyimpanan ini tanpa potensi konflik adalah dengan memuat ulang konten ini. Apakah Anda ingin melanjutkannya?
save-download = Unduh
save-replace = Ganti
save-delete = Hapus
save-backup-all = Unduh semua berkas penyimpanan
`,"volume-controls.ftl":`volume-controls-mute = Bisukan
volume-controls-unmute = Bunyikan
`},"it-IT":{"context_menu.ftl":`context-menu-download-swf = Scarica SWF
context-menu-copy-debug-info = Copia informazioni di debug
context-menu-open-save-manager = Apri gestione salvataggi
context-menu-about-ruffle =
    { $flavor ->
        [extension] Informazioni su Ruffle Extension ({ $version })
       *[other] Informazioni su Ruffle ({ $version })
    }
context-menu-hide = Nascondi questo menu
context-menu-exit-fullscreen = Esci dallo schermo intero
context-menu-enter-fullscreen = Entra a schermo intero
context-menu-volume-controls = Controlli volume
`,"messages.ftl":`message-cant-embed =
    Ruffle non \xE8 stato in grado di eseguire il Flash incorporato in questa pagina.
    Puoi provare ad aprire il file in una scheda separata, per evitare questo problema.
message-restored-from-bfcache =
    Il tuo browser ha ripristinato il contenuto del Flash da una sessione precedente.
    Per iniziare da capo, ricarica la pagina.
panic-title = Qualcosa \xE8 andato storto :(
more-info = Maggiori informazioni
run-anyway = Esegui comunque
continue = Continua
report-bug = Segnala un bug
update-ruffle = Aggiorna Ruffle
ruffle-demo = Demo web
ruffle-desktop = Applicazione desktop
ruffle-wiki = Visualizza la wiki di Ruffle
enable-hardware-acceleration = Sembra che l'accelerazione hardware sia disabilitata. Sebbene Ruffle possa funzionare, potrebbe essere molto lento. Puoi scoprire come abilitare l'accelerazione hardware seguendo il link seguente:
enable-hardware-acceleration-link = FAQ - Accelerazione hardware di Chrome
view-error-details = Visualizza dettagli errore
open-in-new-tab = Apri in una nuova scheda
click-to-unmute = Clicca per riattivare l'audio
clipboard-message-title = Copiando e incollando su Ruffle
clipboard-message-description =
    { $variant ->
      *[unsupported] Il tuo browser non ha supporto per accesso completo degli appunti,
       [access-denied] Accesso agli appunti e stato negato,
    } ma puoi sempre usare le scorciatoie al loro posto:
clipboard-message-copy = { " " } per copiare
clipboard-message-cut = { " " } per tagliare
clipboard-message-paste = { " " } per incollare
error-canvas-reload = Impossibile ricaricare con il canvas renderer quando \xE8 in uso.
error-file-protocol =
    Sembra che tu stia eseguendo Ruffle sul protocollo "file:".
    Questo non funziona come browser blocca molte funzionalit\xE0 di lavoro per motivi di sicurezza.
    Invece, ti invitiamo a configurare un server locale o a utilizzare la demo web o l'applicazione desktop.
error-javascript-config =
    Ruffle ha incontrato un problema importante a causa di una configurazione JavaScript non corretta.
    Se sei l'amministratore del server, ti invitiamo a controllare i dettagli dell'errore per scoprire quale parametro \xE8 in errore.
    Puoi anche consultare la wiki di Ruffle per aiuto.
error-wasm-not-found =
    Ruffle non \xE8 riuscito a caricare il componente di file ".wasm".
    Se sei l'amministratore del server, assicurati che il file sia stato caricato correttamente.
    Se il problema persiste, potrebbe essere necessario utilizzare l'impostazione "publicPath": si prega di consultare la wiki di Ruffle per aiuto.
error-wasm-mime-type =
    Ruffle ha incontrato un problema importante durante il tentativo di inizializzazione.
    Questo server web non serve ".wasm" file con il tipo MIME corretto.
    Se sei l'amministratore del server, consulta la wiki di Ruffle per aiuto.
error-invalid-swf =
    Ruffle non pu\xF2 leggere il file richiesto.
    La ragione pi\xF9 probabile \xE8 che il file non \xE8 un SWF valido.
error-swf-fetch =
    Ruffle non \xE8 riuscito a caricare il file Flash SWF.
    La ragione pi\xF9 probabile \xE8 che il file non esiste pi\xF9, quindi non c'\xE8 nulla che Ruffle possa caricare.
    Prova a contattare l'amministratore del sito web per aiuto.
error-swf-cors =
    Ruffle non \xE8 riuscito a caricare il file SWF Flash.
    L'accesso al recupero probabilmente \xE8 stato bloccato dalla politica CORS.
    Se sei l'amministratore del server, consulta la wiki di Ruffle per ricevere aiuto.
error-wasm-cors =
    Ruffle non \xE8 riuscito a caricare il componente di file ".wasm".
    L'accesso al recupero probabilmente \xE8 stato bloccato dalla politica CORS.
    Se sei l'amministratore del server, consulta la wiki di Ruffle per ricevere aiuto.
error-wasm-invalid =
    Ruffle ha incontrato un problema importante durante il tentativo di inizializzazione.
    Sembra che questa pagina abbia file mancanti o non validi per l'esecuzione di Ruffle.
    Se sei l'amministratore del server, consulta la wiki di Ruffle per ricevere aiuto.
error-wasm-download =
    Ruffle ha incontrato un problema importante durante il tentativo di inizializzazione.
    Questo pu\xF2 spesso risolversi da solo, quindi puoi provare a ricaricare la pagina.
    Altrimenti, contatta l'amministratore del sito.
error-wasm-disabled-on-edge =
    Ruffle non ha caricato il componente di file ".wasm" richiesto.
    Per risolvere il problema, prova ad aprire le impostazioni del tuo browser, facendo clic su "Privacy, ricerca e servizi", scorrendo verso il basso e disattivando "Migliora la tua sicurezza sul web".
    Questo permetter\xE0 al tuo browser di caricare i file ".wasm" richiesti.
    Se il problema persiste, potresti dover usare un browser diverso.
error-wasm-unsupported-browser =
    Il browser che stai usando non ha supporto per l'estensione WebAssembly che Ruffle richiede per funzionare.
    Per favore cambi con un browser supportato.
    Puoi trovare una lista di browser supportati nella Wiki.
error-javascript-conflict =
    Ruffle ha riscontrato un problema importante durante il tentativo di inizializzazione.
    Sembra che questa pagina utilizzi il codice JavaScript che \xE8 in conflitto con Ruffle.
    Se sei l'amministratore del server, ti invitiamo a provare a caricare il file su una pagina vuota.
error-javascript-conflict-outdated = Puoi anche provare a caricare una versione pi\xF9 recente di Ruffle che potrebbe aggirare il problema (l'attuale build \xE8 obsoleta: { $buildDate }).
error-csp-conflict =
    Ruffle ha incontrato un problema importante durante il tentativo di inizializzare.
    La Politica di Sicurezza dei Contenuti di questo server web non consente l'impostazione richiesta". asm" componente da eseguire.
    Se sei l'amministratore del server, consulta la Ruffle di wiki per aiuto.
error-url-invalid =
    Ruffle non \xE8 riuscito a caricare il file Flash SWF.
    La ragione pi\xF9 probabile \xE8 che un URL non valido per il file SWF \xE8 stato passato a Ruffle.
error-unknown =
    Ruffle ha incontrato un problema importante durante il tentativo di visualizzare questo contenuto Flash.
    { $outdated ->
        [true] Se sei l'amministratore del server, prova a caricare una versione pi\xF9 recente di Ruffle (la versione attuale \xE8 obsoleta: { $buildDate }).
       *[false] Questo non dovrebbe accadere, quindi ci piacerebbe molto se si potesse inviare un bug!
    }
`,"save-manager.ftl":`save-delete-prompt = Sei sicuro di voler eliminare questo file di salvataggio?
save-reload-prompt =
    L'unico modo per { $action ->
        [delete] delete
       *[replace] replace
    } questo salvataggio file senza potenziali conflitti \xE8 quello di ricaricare questo contenuto. Volete continuare comunque?
save-download = Scarica
save-replace = Sostituisci
save-delete = Elimina
save-backup-all = Scarica tutti i file di salvataggio
`,"volume-controls.ftl":`volume-controls-mute = Silenzia
volume-controls-unmute = Riattiva l'audio
`},"ja-JP":{"context_menu.ftl":`context-menu-download-swf = .swf\u3092\u30C0\u30A6\u30F3\u30ED\u30FC\u30C9
context-menu-copy-debug-info = \u30C7\u30D0\u30C3\u30B0\u60C5\u5831\u3092\u30B3\u30D4\u30FC
context-menu-open-save-manager = \u30BB\u30FC\u30D6\u30DE\u30CD\u30FC\u30B8\u30E3\u30FC\u3092\u958B\u304F
context-menu-about-ruffle =
    { $flavor ->
        [extension] Ruffle\u62E1\u5F35\u6A5F\u80FD\u306B\u3064\u3044\u3066 ({ $version })
       *[other] Ruffle\u306B\u3064\u3044\u3066 ({ $version })
    }
context-menu-hide = \u30E1\u30CB\u30E5\u30FC\u3092\u96A0\u3059
context-menu-exit-fullscreen = \u30D5\u30EB\u30B9\u30AF\u30EA\u30FC\u30F3\u3092\u7D42\u4E86
context-menu-enter-fullscreen = \u30D5\u30EB\u30B9\u30AF\u30EA\u30FC\u30F3\u306B\u3059\u308B
context-menu-volume-controls = \u97F3\u91CF\u8ABF\u7BC0
`,"messages.ftl":`message-cant-embed =
    Ruffle\u306F\u3053\u306E\u30DA\u30FC\u30B8\u306B\u57CB\u3081\u8FBC\u307E\u308C\u305F Flash \u3092\u5B9F\u884C\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002
    \u5225\u306E\u30BF\u30D6\u3067\u30D5\u30A1\u30A4\u30EB\u3092\u958B\u304F\u3053\u3068\u3067\u3001\u3053\u306E\u554F\u984C\u3092\u89E3\u6C7A\u3067\u304D\u308B\u304B\u3082\u3057\u308C\u307E\u305B\u3093\u3002
message-restored-from-bfcache =
    \u30D6\u30E9\u30A6\u30B6\u306F\u3001\u524D\u56DE\u306E\u30BB\u30C3\u30B7\u30E7\u30F3\u304B\u3089Flash\u30B3\u30F3\u30C6\u30F3\u30C4\u3092\u5FA9\u5143\u3057\u307E\u3057\u305F\u3002
    \u6700\u521D\u304B\u3089\u958B\u59CB\u3059\u308B\u306B\u306F\u3001\u30DA\u30FC\u30B8\u3092\u518D\u8AAD\u307F\u8FBC\u307F\u3057\u3066\u304F\u3060\u3055\u3044\u3002
panic-title = \u30A8\u30E9\u30FC\u304C\u767A\u751F\u3057\u307E\u3057\u305F :(
more-info = \u8A73\u7D30\u60C5\u5831
run-anyway = \u3068\u306B\u304B\u304F\u5B9F\u884C\u3059\u308B
continue = \u7D9A\u884C
report-bug = \u30D0\u30B0\u3092\u5831\u544A
update-ruffle = Ruffle\u3092\u66F4\u65B0
ruffle-demo = Web\u30C7\u30E2
ruffle-desktop = \u30C7\u30B9\u30AF\u30C8\u30C3\u30D7\u30A2\u30D7\u30EA
ruffle-wiki = Ruffle Wiki\u3092\u95B2\u89A7
enable-hardware-acceleration = \u30CF\u30FC\u30C9\u30A6\u30A7\u30A2 \u30A2\u30AF\u30BB\u30E9\u30EC\u30FC\u30B7\u30E7\u30F3\u304C\u7121\u52B9\u306B\u306A\u3063\u3066\u3044\u308B\u3088\u3046\u3067\u3059\u3002Ruffle \u306F\u52D5\u4F5C\u3059\u308B\u304B\u3082\u3057\u308C\u307E\u305B\u3093\u304C\u3001\u975E\u5E38\u306B\u9045\u304F\u306A\u308B\u53EF\u80FD\u6027\u304C\u3042\u308A\u307E\u3059\u3002\u30CF\u30FC\u30C9\u30A6\u30A7\u30A2 \u30A2\u30AF\u30BB\u30E9\u30EC\u30FC\u30B7\u30E7\u30F3\u3092\u6709\u52B9\u306B\u3059\u308B\u65B9\u6CD5\u306B\u3064\u3044\u3066\u306F\u3001\u4EE5\u4E0B\u306E\u30EA\u30F3\u30AF\u3092\u53C2\u7167\u3057\u3066\u304F\u3060\u3055\u3044\u3002
enable-hardware-acceleration-link = \u3088\u304F\u3042\u308B\u8CEA\u554F - Chrome\u306E\u30CF\u30FC\u30C9\u30A6\u30A7\u30A2 \u30A2\u30AF\u30BB\u30E9\u30EC\u30FC\u30B7\u30E7\u30F3
view-error-details = \u30A8\u30E9\u30FC\u306E\u8A73\u7D30\u3092\u8868\u793A
open-in-new-tab = \u65B0\u3057\u3044\u30BF\u30D6\u3067\u958B\u304F
click-to-unmute = \u30AF\u30EA\u30C3\u30AF\u3067\u30DF\u30E5\u30FC\u30C8\u3092\u89E3\u9664
clipboard-message-title = Ruffle\u3067\u306E\u30B3\u30D4\u30FC\u3068\u8CBC\u308A\u4ED8\u3051
clipboard-message-description =
    { $variant ->
       *[unsupported] \u304A\u4F7F\u3044\u306E\u30D6\u30E9\u30A6\u30B6\u306F\u30AF\u30EA\u30C3\u30D7\u30DC\u30FC\u30C9\u3078\u306E\u30D5\u30EB\u30A2\u30AF\u30BB\u30B9\u3092\u30B5\u30DD\u30FC\u30C8\u3057\u3066\u3044\u307E\u305B\u3093\u3002
        [access-denied] \u30AF\u30EA\u30C3\u30D7\u30DC\u30FC\u30C9\u3078\u306E\u30A2\u30AF\u30BB\u30B9\u304C\u62D2\u5426\u3055\u308C\u307E\u3057\u305F\u3002
    } \u4EE3\u308F\u308A\u306B\u3001\u4EE5\u4E0B\u306E\u30B7\u30E7\u30FC\u30C8\u30AB\u30C3\u30C8\u3092\u5229\u7528\u3067\u304D\u307E\u3059:
clipboard-message-copy = { " " } : \u30B3\u30D4\u30FC
clipboard-message-cut = { " " } : \u5207\u308A\u53D6\u308A
clipboard-message-paste = { " " } : \u8CBC\u308A\u4ED8\u3051
error-canvas-reload = canvas\u30EC\u30F3\u30C0\u30E9\u4F7F\u7528\u4E2D\u306E\u305F\u3081\u3001canvas\u30EC\u30F3\u30C0\u30E9\u306B\u3088\u308B\u518D\u8AAD\u307F\u8FBC\u307F\u306F\u3067\u304D\u307E\u305B\u3093\u3002
error-file-protocol =
    Ruffle\u3092"file:"\u30D7\u30ED\u30C8\u30B3\u30EB\u3067\u4F7F\u7528\u3057\u3066\u3044\u308B\u3088\u3046\u3067\u3059\u3002
    \u30D6\u30E9\u30A6\u30B6\u306F\u30BB\u30AD\u30E5\u30EA\u30C6\u30A3\u4E0A\u306E\u7406\u7531\u304B\u3089\u591A\u304F\u306E\u6A5F\u80FD\u3092\u5236\u9650\u3057\u3066\u3044\u308B\u305F\u3081\u3001\u6B63\u3057\u304F\u52D5\u4F5C\u3057\u307E\u305B\u3093\u3002
    \u30ED\u30FC\u30AB\u30EB\u30B5\u30FC\u30D0\u30FC\u3092\u30BB\u30C3\u30C8\u30A2\u30C3\u30D7\u3059\u308B\u304B\u3001\u30A6\u30A7\u30D6\u30C7\u30E2\u307E\u305F\u306F\u30C7\u30B9\u30AF\u30C8\u30C3\u30D7\u30A2\u30D7\u30EA\u3092\u3054\u5229\u7528\u304F\u3060\u3055\u3044\u3002
error-javascript-config =
    JavaScript\u306E\u8A2D\u5B9A\u304C\u6B63\u3057\u304F\u306A\u3044\u305F\u3081\u3001Ruffle\u3067\u554F\u984C\u304C\u767A\u751F\u3057\u307E\u3057\u305F\u3002
    \u30B5\u30FC\u30D0\u30FC\u7BA1\u7406\u8005\u306E\u65B9\u306F\u3001\u30A8\u30E9\u30FC\u306E\u8A73\u7D30\u304B\u3089\u3001\u3069\u306E\u30D1\u30E9\u30E1\u30FC\u30BF\u30FC\u306B\u554F\u984C\u304C\u3042\u308B\u306E\u304B\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002
    Ruffle\u306Ewiki\u3092\u53C2\u7167\u3059\u308B\u3053\u3068\u3067\u3001\u89E3\u6C7A\u65B9\u6CD5\u304C\u898B\u3064\u304B\u308B\u304B\u3082\u3057\u308C\u307E\u305B\u3093\u3002
error-wasm-not-found =
    Ruffle\u306F\u3001\u5FC5\u8981\u306A\u300C.wasm\u300D\u30D5\u30A1\u30A4\u30EB\u30B3\u30F3\u30DD\u30FC\u30CD\u30F3\u30C8\u306E\u8AAD\u307F\u8FBC\u307F\u306B\u5931\u6557\u3057\u307E\u3057\u305F\u3002
    \u30B5\u30FC\u30D0\u30FC\u306E\u7BA1\u7406\u8005\u306F\u3001\u30D5\u30A1\u30A4\u30EB\u304C\u6B63\u3057\u304F\u30A2\u30C3\u30D7\u30ED\u30FC\u30C9\u3055\u308C\u3066\u3044\u308B\u304B\u78BA\u8A8D\u3092\u3057\u3066\u304F\u3060\u3055\u3044\u3002\u554F\u984C\u304C\u89E3\u6C7A\u3057\u306A\u3044\u5834\u5408\u306F\u3001\u300CpublicPath\u300D\u306E\u8A2D\u5B9A\u304C\u5FC5\u8981\u304B\u3082\u3057\u308C\u307E\u305B\u3093\u3002Ruffle\u306Ewiki\u3092\u53C2\u7167\u3057\u3066\u304F\u3060\u3055\u3044\u3002
error-wasm-mime-type =
    Ruffle\u306E\u521D\u671F\u5316\u4E2D\u306B\u5927\u304D\u306A\u554F\u984C\u304C\u767A\u751F\u3057\u307E\u3057\u305F\u3002
    \u3053\u306EWeb\u30B5\u30FC\u30D0\u30FC\u306F\u300C.wasm\u300D\u30D5\u30A1\u30A4\u30EB\u3092\u6B63\u3057\u3044MIME\u30BF\u30A4\u30D7\u3067\u63D0\u4F9B\u3057\u3066\u3044\u307E\u305B\u3093\u3002
    \u30B5\u30FC\u30D0\u30FC\u306E\u7BA1\u7406\u8005\u306F\u3001Ruffle\u306Ewiki\u3092\u53C2\u7167\u3057\u3066\u304F\u3060\u3055\u3044\u3002
error-invalid-swf =
    Ruffle \u306F\u30EA\u30AF\u30A8\u30B9\u30C8\u3055\u308C\u305F\u30D5\u30A1\u30A4\u30EB\u306E\u30D1\u30FC\u30B9\u306B\u5931\u6557\u3057\u307E\u3057\u305F\u3002
    \u6700\u3082\u8003\u3048\u3089\u308C\u308B\u539F\u56E0\u306F\u3001\u30D5\u30A1\u30A4\u30EB\u304C\u6709\u52B9\u306A SWF \u3067\u306A\u3044\u3053\u3068\u3067\u3059\u3002
error-swf-fetch =
    Ruffle\u304CFlash SWF\u30D5\u30A1\u30A4\u30EB\u306E\u8AAD\u307F\u8FBC\u307F\u306B\u5931\u6557\u3057\u307E\u3057\u305F\u3002
    \u8AAD\u307F\u8FBC\u3080\u3079\u304D\u30D5\u30A1\u30A4\u30EB\u304C\u65E2\u306B\u5B58\u5728\u3057\u3066\u3044\u306A\u3044\u3053\u3068\u304C\u539F\u56E0\u3067\u3042\u308B\u53EF\u80FD\u6027\u304C\u9AD8\u3044\u3067\u3059\u3002
    Web\u30B5\u30A4\u30C8\u306E\u7BA1\u7406\u8005\u306B\u304A\u554F\u3044\u5408\u308F\u305B\u304F\u3060\u3055\u3044\u3002
error-swf-cors =
    Ruffle\u306FSWF\u30D5\u30A1\u30A4\u30EB\u306E\u8AAD\u307F\u8FBC\u307F\u306B\u5931\u6557\u3057\u307E\u3057\u305F\u3002
    CORS\u30DD\u30EA\u30B7\u30FC\u306E\u8A2D\u5B9A\u306B\u3088\u308A\u3001fetch\u3078\u306E\u30A2\u30AF\u30BB\u30B9\u304C\u30D6\u30ED\u30C3\u30AF\u3055\u308C\u3066\u3044\u308B\u53EF\u80FD\u6027\u304C\u3042\u308A\u307E\u3059\u3002
    \u30B5\u30FC\u30D0\u30FC\u7BA1\u7406\u8005\u306E\u65B9\u306F\u3001Ruffle\u306Ewiki\u3092\u53C2\u7167\u3057\u3066\u304F\u3060\u3055\u3044\u3002
error-wasm-cors =
    Ruffle\u306B\u5FC5\u8981\u3068\u306A\u308B\u300C.wasm\u300D\u30D5\u30A1\u30A4\u30EB\u30B3\u30F3\u30DD\u30FC\u30CD\u30F3\u30C8\u306E\u8AAD\u307F\u8FBC\u307F\u306B\u5931\u6557\u3057\u307E\u3057\u305F\u3002
    CORS\u30DD\u30EA\u30B7\u30FC\u306B\u3088\u3063\u3066fetch\u3078\u306E\u30A2\u30AF\u30BB\u30B9\u304C\u30D6\u30ED\u30C3\u30AF\u3055\u308C\u3066\u3044\u308B\u53EF\u80FD\u6027\u304C\u3042\u308A\u307E\u3059\u3002
    \u30B5\u30FC\u30D0\u30FC\u306E\u7BA1\u7406\u8005\u306F\u3001Ruffle wiki\u3092\u53C2\u7167\u3057\u3066\u304F\u3060\u3055\u3044\u3002
error-wasm-invalid =
    Ruffle\u306E\u521D\u671F\u5316\u6642\u306B\u91CD\u5927\u306A\u554F\u984C\u304C\u767A\u751F\u3057\u307E\u3057\u305F\u3002
    \u3053\u306E\u30DA\u30FC\u30B8\u306B\u306FRuffle\u3092\u5B9F\u884C\u3059\u308B\u305F\u3081\u306E\u30D5\u30A1\u30A4\u30EB\u304C\u5B58\u5728\u3057\u306A\u3044\u304B\u3001\u7121\u52B9\u306A\u30D5\u30A1\u30A4\u30EB\u304C\u3042\u308B\u304B\u3082\u3057\u308C\u307E\u305B\u3093\u3002
    \u30B5\u30FC\u30D0\u30FC\u306E\u7BA1\u7406\u8005\u306F\u3001Ruffle\u306Ewiki\u3092\u53C2\u7167\u3057\u3066\u304F\u3060\u3055\u3044\u3002
error-wasm-download =
    Ruffle\u306E\u521D\u671F\u5316\u6642\u306B\u91CD\u5927\u306A\u554F\u984C\u304C\u767A\u751F\u3057\u307E\u3057\u305F\u3002
    \u3053\u306E\u554F\u984C\u306F\u81EA\u7136\u306B\u89E3\u6C7A\u3059\u308B\u5834\u5408\u304C\u3042\u308B\u305F\u3081\u3001\u30DA\u30FC\u30B8\u306E\u518D\u8AAD\u307F\u8FBC\u307F\u3092\u8A66\u3057\u3066\u304F\u3060\u3055\u3044\u3002
    \u305D\u308C\u3067\u3082\u89E3\u6C7A\u3057\u306A\u3044\u5834\u5408\u306F\u3001Web\u30B5\u30A4\u30C8\u306E\u7BA1\u7406\u8005\u306B\u304A\u554F\u3044\u5408\u308F\u305B\u304F\u3060\u3055\u3044\u3002
error-wasm-disabled-on-edge =
    Ruffle\u306B\u5FC5\u8981\u3068\u306A\u308B\u300C.wasm\u300D\u30D5\u30A1\u30A4\u30EB\u30B3\u30F3\u30DD\u30FC\u30CD\u30F3\u30C8\u306E\u8AAD\u307F\u8FBC\u307F\u306B\u5931\u6557\u3057\u307E\u3057\u305F\u3002
    \u554F\u984C\u89E3\u6C7A\u306E\u305F\u3081\u3001\u30D6\u30E9\u30A6\u30B6\u30FC\u306E\u8A2D\u5B9A\u753B\u9762\u304B\u3089\u3001\u300C\u30D7\u30E9\u30A4\u30D0\u30B7\u30FC\u3001\u691C\u7D22\u3001\u30B5\u30FC\u30D3\u30B9\u300D\u3092\u30AF\u30EA\u30C3\u30AF\u3057\u3001\u4E0B\u306B\u30B9\u30AF\u30ED\u30FC\u30EB\u3057\u3066\u300CWeb\u4E0A\u306E\u30BB\u30AD\u30E5\u30EA\u30C6\u30A3\u3092\u5F37\u5316\u3059\u308B\u300D\u3092\u30AA\u30D5\u306B\u3057\u3066\u307F\u3066\u304F\u3060\u3055\u3044\u3002
    \u5FC5\u8981\u3068\u306A\u308B\u300C.wasm\u300D\u30D5\u30A1\u30A4\u30EB\u306E\u8AAD\u307F\u8FBC\u307F\u304C\u8A31\u53EF\u3055\u308C\u307E\u3059\u3002
    \u305D\u308C\u3067\u3082\u554F\u984C\u304C\u89E3\u6C7A\u3057\u306A\u3044\u5834\u5408\u3001\u5225\u306E\u30D6\u30E9\u30A6\u30B6\u30FC\u3092\u4F7F\u7528\u3059\u308B\u5FC5\u8981\u304C\u3042\u308B\u304B\u3082\u3057\u308C\u307E\u305B\u3093\u3002
error-wasm-unsupported-browser =
    \u73FE\u5728\u4F7F\u7528\u4E2D\u306E\u30D6\u30E9\u30A6\u30B6\u306F\u3001Ruffle\u306E\u52D5\u4F5C\u306B\u5FC5\u8981\u306AWebAssembly\u62E1\u5F35\u3092\u30B5\u30DD\u30FC\u30C8\u3057\u3066\u3044\u307E\u305B\u3093\u3002
    \u30B5\u30DD\u30FC\u30C8\u3055\u308C\u3066\u3044\u308B\u30D6\u30E9\u30A6\u30B6\u3092\u3054\u5229\u7528\u304F\u3060\u3055\u3044\u3002
    \u30B5\u30DD\u30FC\u30C8\u3055\u308C\u3066\u3044\u308B\u30D6\u30E9\u30A6\u30B6\u4E00\u89A7\u306F\u3001Wiki\u306B\u8A18\u8F09\u3055\u308C\u3066\u3044\u307E\u3059\u3002
error-javascript-conflict =
    Ruffle\u306E\u521D\u671F\u5316\u6642\u306B\u91CD\u5927\u306A\u554F\u984C\u304C\u767A\u751F\u3057\u307E\u3057\u305F\u3002
    \u3053\u306E\u30DA\u30FC\u30B8\u3067\u306FRuffle\u3068\u7AF6\u5408\u3059\u308BJavaScript\u30B3\u30FC\u30C9\u304C\u4F7F\u7528\u3055\u308C\u3066\u3044\u308B\u304B\u3082\u3057\u308C\u307E\u305B\u3093\u3002
    \u30B5\u30FC\u30D0\u30FC\u306E\u7BA1\u7406\u8005\u306F\u3001\u7A7A\u767D\u306E\u30DA\u30FC\u30B8\u3067\u30D5\u30A1\u30A4\u30EB\u3092\u8AAD\u307F\u8FBC\u307F\u3057\u76F4\u3057\u3066\u307F\u3066\u304F\u3060\u3055\u3044\u3002
error-javascript-conflict-outdated = \u65B0\u3057\u3044\u30D0\u30FC\u30B8\u30E7\u30F3\u306ERuffle\u3092\u30A2\u30C3\u30D7\u30ED\u30FC\u30C9\u3059\u308B\u3053\u3068\u3067\u3001\u3053\u306E\u554F\u984C\u3092\u56DE\u907F\u3067\u304D\u308B\u53EF\u80FD\u6027\u304C\u3042\u308A\u307E\u3059\u3002(\u73FE\u5728\u306E\u30D3\u30EB\u30C9\u306F\u53E4\u3044\u7269\u3067\u3059:{ $buildDate })
error-csp-conflict =
    Ruffle\u306E\u521D\u671F\u5316\u6642\u306B\u91CD\u5927\u306A\u554F\u984C\u304C\u767A\u751F\u3057\u307E\u3057\u305F\u3002
    \u3053\u306EWeb\u30B5\u30FC\u30D0\u30FC\u306E\u30B3\u30F3\u30C6\u30F3\u30C4\u30BB\u30AD\u30E5\u30EA\u30C6\u30A3\u30DD\u30EA\u30B7\u30FC\u304C\u5B9F\u884C\u306B\u5FC5\u8981\u3068\u306A\u308B\u300C.wasm\u300D\u30B3\u30F3\u30DD\u30FC\u30CD\u30F3\u30C8\u306E\u5B9F\u884C\u3092\u8A31\u53EF\u3057\u3066\u3044\u307E\u305B\u3093\u3002
    \u30B5\u30FC\u30D0\u30FC\u306E\u7BA1\u7406\u8005\u306F\u3001Ruffle\u306Ewiki\u3092\u53C2\u7167\u3057\u3066\u304F\u3060\u3055\u3044\u3002
error-url-invalid =
    Ruffle\u306FSWF\u30D5\u30A1\u30A4\u30EB\u306E\u8AAD\u307F\u8FBC\u307F\u306B\u5931\u6557\u3057\u307E\u3057\u305F\u3002
    Ruffle\u306B\u6E21\u3055\u308C\u305FURL\u304C\u7121\u52B9\u3067\u3042\u308B\u3053\u3068\u304C\u539F\u56E0\u304B\u3082\u3057\u308C\u307E\u305B\u3093\u3002
error-unknown =
    Flash\u30B3\u30F3\u30C6\u30F3\u30C4\u3092\u8868\u793A\u3059\u308B\u969B\u306BRuffle\u3067\u554F\u984C\u304C\u767A\u751F\u3057\u307E\u3057\u305F\u3002
    { $outdated ->
        [true] \u73FE\u5728\u4F7F\u7528\u3057\u3066\u3044\u308B\u30D3\u30EB\u30C9\u306F\u6700\u65B0\u3067\u306F\u306A\u3044\u305F\u3081\u3001\u30B5\u30FC\u30D0\u30FC\u7BA1\u7406\u8005\u306E\u65B9\u306F\u3001\u6700\u65B0\u7248\u306ERuffle\u306B\u66F4\u65B0\u3057\u3066\u307F\u3066\u304F\u3060\u3055\u3044(\u73FE\u5728\u5229\u7528\u4E2D\u306E\u30D3\u30EB\u30C9: { $buildDate })\u3002
       *[false] \u60F3\u5B9A\u5916\u306E\u554F\u984C\u306A\u306E\u3067\u3001\u30D0\u30B0\u3068\u3057\u3066\u5831\u544A\u3057\u3066\u3044\u305F\u3060\u3051\u308B\u3068\u5B09\u3057\u3044\u3067\u3059!
    }
`,"save-manager.ftl":`save-delete-prompt = \u3053\u306E\u30BB\u30FC\u30D6\u30D5\u30A1\u30A4\u30EB\u3092\u524A\u9664\u3057\u3066\u3082\u3088\u308D\u3057\u3044\u3067\u3059\u304B?
save-reload-prompt =
    \u30BB\u30FC\u30D6\u30D5\u30A1\u30A4\u30EB\u3092\u7AF6\u5408\u306E\u53EF\u80FD\u6027\u306A\u304F { $action ->
        [delete] \u524A\u9664\u3059\u308B
       *[replace] \u7F6E\u304D\u63DB\u3048\u308B
    } \u305F\u3081\u306B\u3001\u3053\u306E\u30B3\u30F3\u30C6\u30F3\u30C4\u3092\u518D\u8AAD\u307F\u8FBC\u307F\u3059\u308B\u3053\u3068\u3092\u63A8\u5968\u3057\u307E\u3059\u3002\u7D9A\u884C\u3057\u307E\u3059\u304B\uFF1F
save-download = \u30C0\u30A6\u30F3\u30ED\u30FC\u30C9
save-replace = \u7F6E\u304D\u63DB\u3048
save-delete = \u524A\u9664
save-backup-all = \u3059\u3079\u3066\u306E\u30BB\u30FC\u30D6\u30D5\u30A1\u30A4\u30EB\u3092\u30C0\u30A6\u30F3\u30ED\u30FC\u30C9
`,"volume-controls.ftl":`volume-controls-mute = \u30DF\u30E5\u30FC\u30C8
volume-controls-unmute = \u30DF\u30E5\u30FC\u30C8\u89E3\u9664
`},"ko-KR":{"context_menu.ftl":`context-menu-download-swf = SWF \uB2E4\uC6B4\uB85C\uB4DC
context-menu-copy-debug-info = \uB514\uBC84\uADF8 \uC815\uBCF4 \uBCF5\uC0AC
context-menu-open-save-manager = \uC800\uC7A5 \uAD00\uB9AC\uC790 \uC5F4\uAE30
context-menu-about-ruffle =
    { $flavor ->
        [extension] Ruffle \uD655\uC7A5 \uD504\uB85C\uADF8\uB7A8 \uC815\uBCF4 ({ $version })
       *[other] Ruffle \uC815\uBCF4 ({ $version })
    }
context-menu-hide = \uC774 \uBA54\uB274 \uC228\uAE30\uAE30
context-menu-exit-fullscreen = \uC804\uCCB4\uD654\uBA74 \uB098\uAC00\uAE30
context-menu-enter-fullscreen = \uC804\uCCB4\uD654\uBA74\uC73C\uB85C \uC5F4\uAE30
context-menu-volume-controls = \uC74C\uB7C9 \uC870\uC808
`,"messages.ftl":`message-cant-embed = Ruffle\uC774 \uC774 \uD398\uC774\uC9C0\uC5D0 \uD3EC\uD568\uB41C \uD50C\uB798\uC2DC\uB97C \uC2E4\uD589\uD560 \uC218 \uC5C6\uC5C8\uC2B5\uB2C8\uB2E4. \uBCC4\uB3C4\uC758 \uD0ED\uC5D0\uC11C \uD30C\uC77C\uC744 \uC5F4\uC5B4\uBD04\uC73C\uB85C\uC11C \uC774 \uBB38\uC81C\uB97C \uD574\uACB0\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.
message-restored-from-bfcache =
    \uBE0C\uB77C\uC6B0\uC800\uAC00 \uC774\uC804 \uC138\uC158\uC5D0\uC11C \uD50C\uB798\uC2DC \uCF58\uD150\uCE20\uB97C \uBCF5\uC6D0\uD588\uC2B5\uB2C8\uB2E4.
    \uC0C8\uB85C \uC2DC\uC791\uD558\uB824\uBA74 \uD398\uC774\uC9C0\uB97C \uC0C8\uB85C \uACE0\uCE68\uD558\uC138\uC694.
panic-title = \uBB38\uC81C\uAC00 \uBC1C\uC0DD\uD588\uC2B5\uB2C8\uB2E4 :(
more-info = \uCD94\uAC00 \uC815\uBCF4
run-anyway = \uADF8\uB798\uB3C4 \uC2E4\uD589\uD558\uAE30
continue = \uACC4\uC18D\uD558\uAE30
report-bug = \uBC84\uADF8 \uC81C\uBCF4
update-ruffle = Ruffle \uC5C5\uB370\uC774\uD2B8
ruffle-demo = \uC6F9 \uB370\uBAA8
ruffle-desktop = \uB370\uC2A4\uD06C\uD1B1 \uC560\uD50C\uB9AC\uCF00\uC774\uC158
ruffle-wiki = Ruffle \uC704\uD0A4 \uBCF4\uAE30
enable-hardware-acceleration = \uD558\uB4DC\uC6E8\uC5B4 \uAC00\uC18D\uC774 \uBE44\uD65C\uC131\uD654\uB418\uC5B4 \uC788\uB294 \uAC83 \uAC19\uC2B5\uB2C8\uB2E4. Ruffle\uC740 \uACC4\uC18D \uC791\uB3D9\uD558\uC9C0\uB9CC \uB9E4\uC6B0 \uB290\uB9B4 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uC544\uB798 \uB9C1\uD06C\uB97C \uCC38\uACE0\uD558\uC5EC \uD558\uB4DC\uC6E8\uC5B4 \uAC00\uC18D\uC744 \uD65C\uC131\uD654\uD558\uB294 \uBC29\uBC95\uC744 \uCC3E\uC544\uBCF4\uC138\uC694:
enable-hardware-acceleration-link = FAQ - \uD06C\uB86C \uD558\uB4DC\uC6E8\uC5B4 \uAC00\uC18D
view-error-details = \uC624\uB958 \uC138\uBD80 \uC815\uBCF4 \uBCF4\uAE30
open-in-new-tab = \uC0C8 \uD0ED\uC5D0\uC11C \uC5F4\uAE30
click-to-unmute = \uD074\uB9AD\uD558\uC5EC \uC74C\uC18C\uAC70 \uD574\uC81C
clipboard-message-title = Ruffle\uC5D0\uC11C \uBCF5\uC0AC\uD558\uACE0 \uBD99\uC5EC\uB123\uAE30
clipboard-message-description =
    { $variant ->
       *[unsupported] \uC774 \uBE0C\uB77C\uC6B0\uC800\uB294 \uD074\uB9BD\uBCF4\uB4DC \uC561\uC138\uC2A4\uB97C \uC9C0\uC6D0\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4,
        [access-denied] \uD074\uB9BD\uBCF4\uB4DC \uC561\uC138\uC2A4\uAC00 \uAC70\uC808\uB418\uC5C8\uC2B5\uB2C8\uB2E4,
    } \uD558\uC9C0\uB9CC \uB2E4\uC74C \uB2E8\uCD95\uD0A4\uB97C \uB300\uC2E0 \uC0AC\uC6A9\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4:
clipboard-message-copy = { " " } \uBCF5\uC0AC
clipboard-message-cut = { " " } \uC798\uB77C\uB0B4\uAE30
clipboard-message-paste = { " " } \uBD99\uC5EC\uB123\uAE30
error-canvas-reload = \uCE94\uBC84\uC2A4 \uB80C\uB354\uB7EC\uAC00 \uC774\uBBF8 \uC0AC\uC6A9 \uC911\uC778 \uACBD\uC6B0 \uCE94\uBC84\uC2A4 \uB80C\uB354\uB7EC\uB85C \uB2E4\uC2DC \uB85C\uB4DC\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.
error-file-protocol =
    Ruffle\uC744 "file:" \uD504\uB85C\uD1A0\uCF5C\uC5D0\uC11C \uC2E4\uD589\uD558\uACE0 \uC788\uB294 \uAC83\uC73C\uB85C \uBCF4\uC785\uB2C8\uB2E4.
    \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C\uB294 \uC774 \uD504\uB85C\uD1A0\uCF5C\uC744 \uBCF4\uC548\uC0C1\uC758 \uC774\uC720\uB85C \uB9CE\uC740 \uAE30\uB2A5\uC744 \uC791\uB3D9\uD558\uC9C0 \uC54A\uAC8C \uCC28\uB2E8\uD558\uBBC0\uB85C \uC774 \uBC29\uBC95\uC740 \uC791\uB3D9\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.
    \uB300\uC2E0, \uB85C\uCEEC \uC11C\uBC84\uB97C \uC9C1\uC811 \uC5F4\uC5B4\uC11C \uC124\uC815\uD558\uAC70\uB098 \uC6F9 \uB370\uBAA8 \uB610\uB294 \uB370\uC2A4\uD06C\uD1B1 \uC560\uD50C\uB9AC\uCF00\uC774\uC158\uC744 \uC0AC\uC6A9\uD558\uC2DC\uAE30 \uBC14\uB78D\uB2C8\uB2E4.
error-javascript-config =
    \uC798\uBABB\uB41C \uC790\uBC14\uC2A4\uD06C\uB9BD\uD2B8 \uC124\uC815\uC73C\uB85C \uC778\uD574 Ruffle\uC5D0\uC11C \uC911\uB300\uD55C \uBB38\uC81C\uAC00 \uBC1C\uC0DD\uD588\uC2B5\uB2C8\uB2E4.
    \uB9CC\uC57D \uB2F9\uC2E0\uC774 \uC11C\uBC84 \uAD00\uB9AC\uC790\uC778 \uACBD\uC6B0, \uC624\uB958 \uC138\uBD80\uC0AC\uD56D\uC744 \uD655\uC778\uD558\uC5EC \uC5B4\uB5A4 \uB9E4\uAC1C\uBCC0\uC218\uAC00 \uC798\uBABB\uB418\uC5C8\uB294\uC9C0 \uC54C\uC544\uBCF4\uC138\uC694.
    \uB610\uB294 Ruffle \uC704\uD0A4\uB97C \uD1B5\uD574 \uB3C4\uC6C0\uC744 \uBC1B\uC544 \uBCFC \uC218\uB3C4 \uC788\uC2B5\uB2C8\uB2E4.
error-wasm-not-found =
    Ruffle\uC774 ".wasm" \uD544\uC218 \uD30C\uC77C \uAD6C\uC131\uC694\uC18C\uB97C \uB85C\uB4DC\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.
    \uB9CC\uC57D \uB2F9\uC2E0\uC774 \uC11C\uBC84 \uAD00\uB9AC\uC790\uB77C\uBA74 \uD30C\uC77C\uC774 \uC62C\uBC14\uB974\uAC8C \uC5C5\uB85C\uB4DC\uB418\uC5C8\uB294\uC9C0 \uD655\uC778\uD558\uC138\uC694.
    \uBB38\uC81C\uAC00 \uC9C0\uC18D\uB41C\uB2E4\uBA74 "publicPath" \uC635\uC158\uC744 \uC0AC\uC6A9\uD574\uC57C \uD560 \uC218\uB3C4 \uC788\uC2B5\uB2C8\uB2E4: Ruffle \uC704\uD0A4\uB97C \uCC38\uC870\uD558\uC5EC \uB3C4\uC6C0\uC744 \uBC1B\uC73C\uC138\uC694.
error-wasm-mime-type =
    Ruffle\uC774 \uCD08\uAE30\uD654\uB97C \uC2DC\uB3C4\uD558\uB294 \uB3D9\uC548 \uC911\uB300\uD55C \uBB38\uC81C\uAC00 \uBC1C\uC0DD\uD588\uC2B5\uB2C8\uB2E4.
    \uC774 \uC6F9 \uC11C\uBC84\uB294 \uC62C\uBC14\uB978 MIME \uC720\uD615\uC758 ".wasm" \uD30C\uC77C\uC744 \uC81C\uACF5\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.
    \uB9CC\uC57D \uB2F9\uC2E0\uC774 \uC11C\uBC84 \uAD00\uB9AC\uC790\uB77C\uBA74 Ruffle \uC704\uD0A4\uB97C \uD1B5\uD574 \uB3C4\uC6C0\uC744 \uBC1B\uC73C\uC138\uC694.
error-invalid-swf =
    Ruffle\uC774 \uC694\uCCAD\uD55C \uD30C\uC77C\uC744 \uBD84\uC11D\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.
    \uC694\uCCAD\uD55C \uD30C\uC77C\uC774 \uC720\uD6A8\uD55C SWF \uD30C\uC77C\uC774 \uC544\uB2D0 \uAC00\uB2A5\uC131\uC774 \uB192\uC2B5\uB2C8\uB2E4.
error-swf-fetch =
    Ruffle\uC774 \uD50C\uB798\uC2DC SWF \uD30C\uC77C\uC744 \uB85C\uB4DC\uD558\uB294 \uB370 \uC2E4\uD328\uD558\uC600\uC2B5\uB2C8\uB2E4.
    \uC774\uB294 \uC8FC\uB85C \uD30C\uC77C\uC774 \uB354 \uC774\uC0C1 \uC874\uC7AC\uD558\uC9C0 \uC54A\uC544 Ruffle\uC774 \uB85C\uB4DC\uD560 \uC218 \uC788\uB294 \uAC83\uC774 \uC5C6\uC744 \uAC00\uB2A5\uC131\uC774 \uB192\uC2B5\uB2C8\uB2E4.
    \uC6F9\uC0AC\uC774\uD2B8 \uAD00\uB9AC\uC790\uC5D0\uAC8C \uBB38\uC758\uD558\uC5EC \uB3C4\uC6C0\uC744 \uBC1B\uC544\uBCF4\uC138\uC694.
error-swf-cors =
    Ruffle\uC774 \uD50C\uB798\uC2DC SWF \uD30C\uC77C\uC744 \uB85C\uB4DC\uD558\uB294 \uB370 \uC2E4\uD328\uD558\uC600\uC2B5\uB2C8\uB2E4.
    CORS \uC815\uCC45\uC5D0 \uC758\uD574 \uB370\uC774\uD130 \uAC00\uC838\uC624\uAE30\uC5D0 \uB300\uD55C \uC561\uC138\uC2A4\uAC00 \uCC28\uB2E8\uB418\uC5C8\uC744 \uC218 \uC788\uC2B5\uB2C8\uB2E4.
    \uB9CC\uC57D \uB2F9\uC2E0\uC774 \uC11C\uBC84 \uAD00\uB9AC\uC790\uB77C\uBA74 Ruffle \uC704\uD0A4\uB97C \uCC38\uC870\uD558\uC5EC \uB3C4\uC6C0\uC744 \uBC1B\uC544\uBCFC \uC218 \uC788\uC2B5\uB2C8\uB2E4.
error-wasm-cors =
    Ruffle\uC774 ".wasm" \uD544\uC218 \uD30C\uC77C \uAD6C\uC131\uC694\uC18C\uB97C \uB85C\uB4DC\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.
    CORS \uC815\uCC45\uC5D0 \uC758\uD574 \uB370\uC774\uD130 \uAC00\uC838\uC624\uAE30\uC5D0 \uB300\uD55C \uC561\uC138\uC2A4\uAC00 \uCC28\uB2E8\uB418\uC5C8\uC744 \uC218 \uC788\uC2B5\uB2C8\uB2E4.
    \uB9CC\uC57D \uB2F9\uC2E0\uC774 \uC11C\uBC84 \uAD00\uB9AC\uC790\uB77C\uBA74 Ruffle \uC704\uD0A4\uB97C \uCC38\uC870\uD558\uC5EC \uB3C4\uC6C0\uC744 \uBC1B\uC544\uBCFC \uC218 \uC788\uC2B5\uB2C8\uB2E4.
error-wasm-invalid =
    Ruffle\uC774 \uCD08\uAE30\uD654\uB97C \uC2DC\uB3C4\uD558\uB294 \uB3D9\uC548 \uC911\uB300\uD55C \uBB38\uC81C\uAC00 \uBC1C\uC0DD\uD588\uC2B5\uB2C8\uB2E4.
    \uC774 \uD398\uC774\uC9C0\uC5D0 Ruffle\uC744 \uC2E4\uD589\uD558\uAE30 \uC704\uD55C \uD30C\uC77C\uC774 \uB204\uB77D\uB418\uC5C8\uAC70\uB098 \uC798\uBABB\uB41C \uAC83 \uAC19\uC2B5\uB2C8\uB2E4.
    \uB9CC\uC57D \uB2F9\uC2E0\uC774 \uC11C\uBC84 \uAD00\uB9AC\uC790\uB77C\uBA74 Ruffle \uC704\uD0A4\uB97C \uCC38\uC870\uD558\uC5EC \uB3C4\uC6C0\uC744 \uBC1B\uC544\uBCFC \uC218 \uC788\uC2B5\uB2C8\uB2E4.
error-wasm-download =
    Ruffle\uC774 \uCD08\uAE30\uD654\uB97C \uC2DC\uB3C4\uD558\uB294 \uB3D9\uC548 \uC911\uB300\uD55C \uBB38\uC81C\uAC00 \uBC1C\uC0DD\uD588\uC2B5\uB2C8\uB2E4.
    \uC774 \uBB38\uC81C\uB294 \uB54C\uB54C\uB85C \uBC14\uB85C \uD574\uACB0\uB420 \uC218 \uC788\uC73C\uBBC0\uB85C \uD398\uC774\uC9C0\uB97C \uC0C8\uB85C\uACE0\uCE68\uD558\uC5EC \uB2E4\uC2DC \uC2DC\uB3C4\uD574\uBCF4\uC138\uC694.
    \uADF8\uB798\uB3C4 \uBB38\uC81C\uAC00 \uC9C0\uC18D\uB41C\uB2E4\uBA74, \uC6F9\uC0AC\uC774\uD2B8 \uAD00\uB9AC\uC790\uC5D0\uAC8C \uBB38\uC758\uD574\uC8FC\uC138\uC694.
error-wasm-disabled-on-edge =
    Ruffle\uC774 ".wasm" \uD544\uC218 \uD30C\uC77C \uAD6C\uC131\uC694\uC18C\uB97C \uB85C\uB4DC\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.
    \uC774\uB97C \uD574\uACB0\uD558\uB824\uBA74 \uBE0C\uB77C\uC6B0\uC800 \uC124\uC815\uC5D0\uC11C "\uAC1C\uC778 \uC815\uBCF4, \uAC80\uC0C9 \uBC0F \uC11C\uBE44\uC2A4"\uB97C \uD074\uB9AD\uD55C \uD6C4, \uD558\uB2E8\uC73C\uB85C \uC2A4\uD06C\uB864\uD558\uC5EC "\uC6F9\uC5D0\uC11C \uBCF4\uC548 \uAC15\uD654" \uAE30\uB2A5\uC744 \uAEBC\uC57C \uD569\uB2C8\uB2E4.
    \uC774\uB294 \uD544\uC694\uD55C ".wasm" \uD30C\uC77C\uC744 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C \uB85C\uB4DC\uD560 \uC218 \uC788\uB3C4\uB85D \uD5C8\uC6A9\uD569\uB2C8\uB2E4.
    \uC774 \uBB38\uC81C\uAC00 \uC9C0\uC18D\uB420 \uACBD\uC6B0 \uB2E4\uB978 \uBE0C\uB77C\uC6B0\uC800\uB97C \uC0AC\uC6A9\uD574\uC57C \uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.
error-wasm-unsupported-browser =
    \uC0AC\uC6A9 \uC911\uC778 \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C Ruffle\uC774 \uD544\uC694\uD55C \uC6F9 \uC5B4\uC148\uBE14\uB9AC \uD655\uC7A5\uC744 \uC9C0\uC6D0\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.
    \uC9C0\uC6D0\uB418\uB294 \uBE0C\uB77C\uC6B0\uC800\uB85C \uC804\uD658\uD558\uC138\uC694. \uC9C0\uC6D0\uB418\uB294 \uBE0C\uB77C\uC6B0\uC800 \uBAA9\uB85D\uC740 \uC704\uD0A4\uC5D0\uC11C \uD655\uC778\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.
error-javascript-conflict =
    Ruffle\uC774 \uCD08\uAE30\uD654\uB97C \uC2DC\uB3C4\uD558\uB294 \uB3D9\uC548 \uC911\uB300\uD55C \uBB38\uC81C\uAC00 \uBC1C\uC0DD\uD588\uC2B5\uB2C8\uB2E4.
    \uC774 \uD398\uC774\uC9C0\uC5D0\uC11C \uC0AC\uC6A9\uB418\uB294 \uC790\uBC14\uC2A4\uD06C\uB9BD\uD2B8 \uCF54\uB4DC\uAC00 Ruffle\uACFC \uCDA9\uB3CC\uD558\uB294 \uAC83\uC73C\uB85C \uBCF4\uC785\uB2C8\uB2E4.
    \uB9CC\uC57D \uB2F9\uC2E0\uC774 \uC11C\uBC84 \uAD00\uB9AC\uC790\uB77C\uBA74 \uBE48 \uD398\uC774\uC9C0\uC5D0\uC11C \uD30C\uC77C\uC744 \uB85C\uB4DC\uD574\uBCF4\uC138\uC694.
error-javascript-conflict-outdated = \uB610\uD55C Ruffle\uC758 \uCD5C\uC2E0 \uBC84\uC804\uC744 \uC5C5\uB85C\uB4DC\uD558\uB294 \uAC83\uC744 \uC2DC\uB3C4\uD558\uC5EC \uBB38\uC81C\uB97C \uC6B0\uD68C\uD574\uBCFC \uC218 \uC788\uC2B5\uB2C8\uB2E4. (\uD604\uC7AC \uBE4C\uB4DC\uAC00 \uC624\uB798\uB418\uC5C8\uC2B5\uB2C8\uB2E4: { $buildDate }).
error-csp-conflict =
    Ruffle\uC774 \uCD08\uAE30\uD654\uB97C \uC2DC\uB3C4\uD558\uB294 \uB3D9\uC548 \uC911\uB300\uD55C \uBB38\uC81C\uAC00 \uBC1C\uC0DD\uD588\uC2B5\uB2C8\uB2E4.
    \uC774 \uC6F9 \uC11C\uBC84\uC758 CSP(Content Security Policy) \uC815\uCC45\uC774 ".wasm" \uD544\uC218 \uAD6C\uC131\uC694\uC18C\uB97C \uC2E4\uD589\uD558\uB294 \uAC83\uC744 \uD5C8\uC6A9\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.
    \uB9CC\uC57D \uB2F9\uC2E0\uC774 \uC11C\uBC84 \uAD00\uB9AC\uC790\uB77C\uBA74 Ruffle \uC704\uD0A4\uB97C \uCC38\uC870\uD558\uC5EC \uB3C4\uC6C0\uC744 \uBC1B\uC544\uBCFC \uC218 \uC788\uC2B5\uB2C8\uB2E4.
error-unknown =
    Ruffle\uC774 \uD50C\uB798\uC2DC \uCF58\uD150\uCE20\uB97C \uD45C\uC2DC\uD558\uB824\uACE0 \uC2DC\uB3C4\uD558\uB294 \uB3D9\uC548 \uC911\uB300\uD55C \uBB38\uC81C\uAC00 \uBC1C\uC0DD\uD588\uC2B5\uB2C8\uB2E4.
    { $outdated ->
        [true] \uB9CC\uC57D \uB2F9\uC2E0\uC774 \uC11C\uBC84 \uAD00\uB9AC\uC790\uB77C\uBA74, Ruffle\uC758 \uCD5C\uC2E0 \uBC84\uC804\uC744 \uC5C5\uB85C\uB4DC\uD558\uC5EC \uB2E4\uC2DC \uC2DC\uB3C4\uD574\uBCF4\uC138\uC694. (\uD604\uC7AC \uBE4C\uB4DC\uAC00 \uC624\uB798\uB418\uC5C8\uC2B5\uB2C8\uB2E4: { $buildDate }).
       *[false] \uC774\uB7F0 \uD604\uC0C1\uC774 \uBC1C\uC0DD\uD574\uC11C\uB294 \uC548\uB418\uBBC0\uB85C, \uBC84\uADF8\uB97C \uC81C\uBCF4\uD574\uC8FC\uC2E0\uB2E4\uBA74 \uAC10\uC0AC\uD558\uACA0\uC2B5\uB2C8\uB2E4!
    }
`,"save-manager.ftl":`save-delete-prompt = \uC815\uB9D0\uB85C \uC774 \uC138\uC774\uBE0C \uD30C\uC77C\uC744 \uC0AD\uC81C\uD558\uC2DC\uACA0\uC2B5\uB2C8\uAE4C?
save-reload-prompt =
    \b\uC774 \uD30C\uC77C\uC744 \uC7A0\uC7AC\uC801\uC778 \uCDA9\uB3CC \uC5C6\uC774 { $action ->
        [delete] \uC0AD\uC81C
       *[replace] \uAD50\uCCB4
    }\uD558\uB824\uBA74 \uCF58\uD150\uCE20\uB97C \uB2E4\uC2DC \uB85C\uB4DC\uD574\uC57C \uD569\uB2C8\uB2E4. \uADF8\uB798\uB3C4 \uACC4\uC18D\uD558\uC2DC\uACA0\uC2B5\uB2C8\uAE4C?
save-download = \uB2E4\uC6B4\uB85C\uB4DC
save-replace = \uAD50\uCCB4
save-delete = \uC0AD\uC81C
save-backup-all = \uBAA8\uB4E0 \uC800\uC7A5 \uD30C\uC77C \uB2E4\uC6B4\uB85C\uB4DC
`,"volume-controls.ftl":`volume-controls-mute = \uC74C\uC18C\uAC70
volume-controls-unmute = \uC74C\uC18C\uAC70 \uD574\uC81C
`},"nb-NO":{"context_menu.ftl":`context-menu-download-swf = Last ned SWF
context-menu-copy-debug-info = Kopier feils\xF8kningsinfo
context-menu-open-save-manager = \xC5pne lagringsadministrasjon
context-menu-about-ruffle =
    { $flavor ->
        [extension] Om Ruffle-tillegget ({ $version })
       *[other] Om Ruffle ({ $version })
    }
context-menu-hide = Skjul denne menyen
context-menu-exit-fullscreen = Avslutt fullskjermmodus
context-menu-enter-fullscreen = Fullskjermmodus
context-menu-volume-controls = Justering av lydniv\xE5
`,"messages.ftl":"","save-manager.ftl":`save-delete-prompt = Er du sikker p\xE5 at du vil slette filen?
save-download = Last ned
save-replace = Erstatt
save-delete = Slett
`,"volume-controls.ftl":`volume-controls-mute = Demp
volume-controls-unmute = Skru p\xE5 lyd
`},"nl-NL":{"context_menu.ftl":`context-menu-download-swf = SWF downloaden
context-menu-copy-debug-info = Kopieer debuginformatie
context-menu-open-save-manager = Open opgeslagen-data-manager
context-menu-about-ruffle =
    { $flavor ->
        [extension] Over Ruffle Uitbreiding ({ $version })
       *[other] Over Ruffle ({ $version })
    }
context-menu-hide = Verberg dit menu
context-menu-exit-fullscreen = Verlaat volledig scherm
context-menu-enter-fullscreen = Naar volledig scherm
context-menu-volume-controls = Volumeregelaars
`,"messages.ftl":`message-cant-embed =
    Ruffle kon de Flash-inhoud op de pagina niet draaien.
    Je kan proberen het bestand in een apart tabblad te openen, om hier omheen te werken.
message-restored-from-bfcache =
    Je browser heeft deze Flash-inhoud uit een eerdere sessie hersteld.
    Herlaad de pagina voor een frisse start.
panic-title = Er ging iets mis :(
more-info = Meer informatie
run-anyway = Toch starten
continue = Doorgaan
report-bug = Bug rapporteren
update-ruffle = Ruffle updaten
ruffle-demo = Web Demo
ruffle-desktop = Desktopapplicatie
ruffle-wiki = Bekijk de Ruffle Wiki
enable-hardware-acceleration = Het lijkt erop dat hardwareversnelling is uitgeschakeld. Ruffle zou hierdoor erg traag kunnen zijn. In de link hieronder wordt uitgelegd hoe je hardwareversnelling kunt inschakelen:
enable-hardware-acceleration-link = FAQ - Chrome Hardwareversnelling
view-error-details = Foutdetails tonen
open-in-new-tab = Openen in een nieuw tabblad
click-to-unmute = Klik om te ontdempen
clipboard-message-title = Kopi\xEBren en plakken in Ruffle
clipboard-message-description =
    { $variant ->
       *[unsupported] Je browser heeft geen ondersteuning voor volledige toegang tot het klembord,
        [access-denied] Toegang tot het klembord werd geweigerd,
    } maar je kunt altijd nog de volgende sneltoetsen gebruiken:
clipboard-message-copy = { " " } om te kopi\xEBren
clipboard-message-cut = { " " } om te knippen
clipboard-message-paste = { " " } om te plakken
error-canvas-reload = De canvas renderer kan niet herladen worden wanneer deze al in gebruik is.
error-file-protocol =
    Het lijkt erop dat je Ruffle gebruikt met het "file" protocol.
    De meeste browsers blokkeren dit om veiligheidsredenen, waardoor het niet werkt.
    In plaats hiervan raden we aan om een lokale server te draaien, de web demo te gebruiken, of de desktopapplicatie.
error-javascript-config =
    Ruffle heeft een groot probleem ondervonden vanwege een onjuiste JavaScript configuratie.
    Als je de serverbeheerder bent, kijk dan naar de foutdetails om te zien wat er verkeerd is.
    Je kan ook in de Ruffle wiki kijken voor hulp.
error-wasm-not-found =
    Ruffle kon het vereiste ".wasm" bestandscomponent niet laden.
    Als je de serverbeheerder bent, controleer dan of het bestaand juist is ge\xFCpload.
    Mocht het probleem blijven voordoen, moet je misschien de "publicPath" instelling gebruiken: zie ook de Ruffle wiki voor hulp.
error-wasm-mime-type =
    Ruffle heeft een groot probleem ondervonden tijdens het initialiseren.
    Deze webserver serveert ".wasm" bestanden niet met het juiste MIME type.
    Als je de serverbeheerder bent, kijk dan in de Ruffle wiki voor hulp.
error-invalid-swf =
    Ruffle kon het gevraagde bestand niet verwerken.
    Waarschijnlijk is het geen geldig SWF bestand.
error-swf-fetch =
    Ruffle kon het Flash SWF bestand niet inladen.
    De meest waarschijnlijke reden is dat het bestand niet langer bestaat, en er dus niets is om in te laden.
    Probeer contact op te nemen met de websitebeheerder voor hulp.
error-swf-cors =
    Ruffle kon het Flash SWD bestand niet inladen.
    Toegang is waarschijnlijk geblokeerd door het CORS beleid.
    Als je de serverbeheerder bent, kijk dan in de Ruffle wiki voor hulp.
error-wasm-cors =
    Ruffle kon het vereiste ".wasm" bestandscomponent niet laden.
    Toegang is waarschijnlijk geblokeerd door het CORS beleid.
    Als je de serverbeheerder bent, kijk dan in de Ruffle wiki voor hulp.
error-wasm-invalid =
    Ruffle heeft een groot probleem ondervonden tijdens het initialiseren.
    Het lijkt erop dat de Ruffle bestanden ontbreken of ongeldig zijn.
    Als je de serverbeheerder bent, kijk dan in de Ruffle wiki voor hulp.
error-wasm-download =
    Ruffle heeft een groot probleem ondervonden tijdens het initialiseren.
    Dit lost zichzelf vaak op als je de bladzijde opnieuw inlaadt.
    Zo niet, neem dan contact op met de websitebeheerder.
error-wasm-disabled-on-edge =
    Ruffle kon het vereiste ".wasm" bestandscomponent niet laden.
    Om dit op te lossen, ga naar je browserinstellingen, klik op "Privacy, zoeken en diensten", scroll omlaag, en schakel "Verbeter je veiligheid op he web" uit.
    Dan kan je browser wel de vereiste ".wasm" bestanden inladen.
    Als het probleem zich blijft voordoen, moet je misschien een andere browser gebruiken.
error-wasm-unsupported-browser =
    De browser die je gebruikt ondersteunt de WebAssembly extensies die Ruffle nodig heeft niet.
    Gebruik alsjeblieft een ondersteunde browser.
    Je kunt een lijst aan ondersteunde browsers vinden op de Wiki.
error-javascript-conflict =
    Ruffle heeft een groot probleem ondervonden tijdens het initialiseren.
    Het lijkt erop dat deze pagina JavaScript code gebruikt die conflicteert met Ruffle.
    Als je de serverbeheerder bent, raden we aan om het bestand op een lege pagina te proberen in te laden.
error-javascript-conflict-outdated = Je kan ook proberen een nieuwe versie van Ruffle te installeren, om om het probleem heen te werken (huidige versie is oud: { $buildDate }).
error-csp-conflict =
    Ruffle heeft een groot probleem ondervonden tijdens het initialiseren.
    Het CSP-beleid staat niet toe dat het vereiste ".wasm" component kan draaien.
    Als je de serverbeheerder bent, kijk dan in de Ruffle wiki voor hulp.
error-unknown =
    Ruffle heeft een groot probleem onderbonden tijdens het weergeven van deze Flash-inhoud.
    { $outdated ->
        [true] Als je de serverbeheerder bent, upload dan een nieuwe versie van Ruffle (huidige versie is oud: { $buildDate }).
       *[false] Dit hoort niet te gebeuren, dus we stellen het op prijs als je de fout aan ons rapporteert!
    }
`,"save-manager.ftl":`save-delete-prompt = Weet je zeker dat je deze opgeslagen data wilt verwijderen?
save-reload-prompt =
    De enige manier om deze opgeslagen data te { $action ->
        [delete] verwijderen
       *[replace] vervangen
    } zonder potenti\xEBle problemen is door de inhoud opnieuw te laden. Toch doorgaan?
save-download = Downloaden
save-replace = Vervangen
save-delete = Verwijderen
save-backup-all = Download alle opgeslagen data
`,"volume-controls.ftl":`volume-controls-mute = Dempen
volume-controls-unmute = Dempen opheffen
`},"pl-PL":{"context_menu.ftl":`context-menu-download-swf = Pobierz SWF
context-menu-copy-debug-info = Kopiuj informacje debugowania
context-menu-open-save-manager = Otw\xF3rz menad\u017Cer zapis\xF3w
context-menu-about-ruffle =
    { $flavor ->
        [extension] O rozszerzeniu Ruffle ({ $version })
       *[other] O Ruffle ({ $version })
    }
context-menu-hide = Ukryj to menu
context-menu-exit-fullscreen = Opu\u015B\u0107 tryb pe\u0142noekranowy
context-menu-enter-fullscreen = W\u0142\u0105cz tryb pe\u0142noekranowy
context-menu-volume-controls = Sterowanie g\u0142o\u015Bno\u015Bci\u0105
`,"messages.ftl":`message-cant-embed =
    Ruffle nie by\u0142o w stanie uruchomi\u0107 zawarto\u015Bci Flash w tej stronie.
    Mo\u017Cesz spr\xF3bowa\u0107 otworzy\u0107 plik w nowej karcie, aby unikn\u0105\u0107 tego problemu.
message-restored-from-bfcache =
    Twoja przegl\u0105darka przywr\xF3ci\u0142a t\u0119 zawarto\u015B\u0107 Flash z poprzedniej sesji.
    Aby zacz\u0105\u0107 od nowa, od\u015Bwie\u017C stron\u0119.
panic-title = Co\u015B posz\u0142o nie tak :(
more-info = Wi\u0119cej informacji
run-anyway = Uruchom mimo tego
continue = Kontynuuj
report-bug = Zg\u0142o\u015B b\u0142\u0105d
update-ruffle = Zaktualizuj Ruffle
ruffle-demo = Webowe demo
ruffle-desktop = Aplikacja na komputer
ruffle-wiki = Zobacz Wiki Ruffle
enable-hardware-acceleration = Wygl\u0105da na to, \u017Ce akceleracja grafiki jest wy\u0142\u0105czona. Chocia\u017C Ruffle mo\u017Ce dzia\u0142a\u0107, mo\u017Ce by\u0107 bardzo powolny. Mo\u017Cesz dowiedzie\u0107 si\u0119, jak w\u0142\u0105czy\u0107 akceleracj\u0119 grafiki, klikaj\u0105c poni\u017Cszy link:
enable-hardware-acceleration-link = FAQ \u2014 Akceleracja Grafiki Chrome
view-error-details = Zobacz szczeg\xF3\u0142y b\u0142\u0119du
open-in-new-tab = Otw\xF3rz w nowej karcie
click-to-unmute = Kliknij aby wy\u0142\u0105czy\u0107 wyciszenie
clipboard-message-title = Kopiowanie i wklejanie w Ruffle
clipboard-message-description =
    { $variant ->
       *[unsupported] Twoja przegl\u0105darka nie obs\u0142uguje pe\u0142nego dost\u0119pu do schowka,
        [access-denied] Odm\xF3wiono dost\u0119pu do schowka,
    } ale zawsze mo\u017Cesz stosowa\u0107 te skr\xF3ty klawiszowe:
clipboard-message-copy = { " " } w celu skopiowania
clipboard-message-cut = { " " } w celu wyci\u0119cia
clipboard-message-paste = { " " } w celu wklejenia
error-canvas-reload = Nie mo\u017Cna ponownie za\u0142adowa\u0107 renderera canvas, gdy jest ju\u017C on u\u017Cywany.
error-file-protocol =
    Wygl\u0105da na to, \u017Ce u\u017Cywasz Ruffle z protoko\u0142em "file:".
    To nie dzia\u0142a, poniewa\u017C przegl\u0105darka blokuje wiele funkcji przed dzia\u0142aniem ze wzgl\u0119d\xF3w bezpiecze\u0144stwa.
    Zamiast tego zach\u0119camy do konfiguracji lokalnego serwera lub u\u017Cycia webowego demo lub aplikacji desktopowej.
error-javascript-config =
    Ruffle napotka\u0142 powa\u017Cny problem z powodu nieprawid\u0142owej konfiguracji JavaScript.
    Je\u015Bli jeste\u015B administratorem serwera, prosimy o sprawdzenie szczeg\xF3\u0142\xF3w b\u0142\u0119du, aby dowiedzie\u0107 si\u0119, kt\xF3ry parametr jest b\u0142\u0119dny.
    Mo\u017Cesz r\xF3wnie\u017C zapozna\u0107 si\u0119 z wiki Ruffle, aby uzyska\u0107 pomoc.
error-wasm-not-found =
    Nie uda\u0142o si\u0119 za\u0142adowa\u0107 wymaganego komponentu pliku ".wasm".
    Je\u015Bli jeste\u015B administratorem serwera, upewnij si\u0119, \u017Ce plik zosta\u0142 poprawnie przes\u0142any.
    Je\u015Bli problem b\u0119dzie si\u0119 powtarza\u0142, by\u0107 mo\u017Ce b\u0119dziesz musia\u0142 u\u017Cy\u0107 ustawienia "publicPath": zapoznaj si\u0119 z wiki Ruffle, aby uzyska\u0107 pomoc.
error-wasm-mime-type =
    Ruffle napotka\u0142 powa\u017Cny problem podczas pr\xF3by zainicjowania.
    Ten serwer nie serwuje plik\xF3w ".wasm" z poprawnym typem MIME.
    Je\u015Bli jeste\u015B administratorem serwera, zasi\u0119gnij pomocy na wiki Ruffle.
error-invalid-swf =
    Ruffle nie mo\u017Ce przetworzy\u0107 \u017C\u0105danego pliku.
    Prawdopodobnie to nie jest poprawny plik SWF.
error-swf-fetch =
    Nie uda\u0142o si\u0119 za\u0142adowa\u0107 pliku Flash SWF.
    Najbardziej prawdopodobnym powodem jest to, \u017Ce plik ju\u017C nie istnieje, wi\u0119c Ruffle nie ma co za\u0142adowa\u0107.
    Spr\xF3buj skontaktowa\u0107 si\u0119 z administratorem witryny, aby uzyska\u0107 pomoc.
error-swf-cors =
    Nie uda\u0142o si\u0119 za\u0142adowa\u0107 pliku Flash SWF.
    Pobieranie zosta\u0142o prawdopodobnie zablokowane przez polityk\u0119 CORS.
    Je\u015Bli jeste\u015B administratorem serwera, zasi\u0119gnij pomocy na wiki Ruffle.
error-wasm-cors =
    Nie uda\u0142o si\u0119 za\u0142adowa\u0107 wymaganego komponentu pliku ".wasm".
    Pobieranie zosta\u0142o prawdopodobnie zablokowane przez polityk\u0119 CORS.
    Je\u015Bli jeste\u015B administratorem serwera, zasi\u0119gnij pomocy na wiki Ruffle.
error-wasm-invalid =
    Ruffle napotka\u0142 powa\u017Cny problem podczas pr\xF3by zainicjowania.
    Wygl\u0105da na to, \u017Ce ta strona ma brakuj\u0105ce lub nieprawid\u0142owe pliki niezb\u0119dne do uruchomienia Ruffle.
    Je\u015Bli jeste\u015B administratorem serwera, zasi\u0119gnij pomocy na wiki Ruffle.
error-wasm-download =
    Ruffle napotka\u0142 powa\u017Cny problem podczas pr\xF3by zainicjowania.
    Ten problem cz\u0119sto sam si\u0119 rozwi\u0105zuje, wi\u0119c mo\u017Cesz spr\xF3bowa\u0107 od\u015Bwie\u017Cy\u0107 stron\u0119.
    W przeciwnym razie skontaktuj si\u0119 z administratorem witryny.
error-wasm-disabled-on-edge =
    Ruffle nie uda\u0142o si\u0119 za\u0142adowa\u0107 wymaganego komponentu pliku ".wasm".
    Aby to naprawi\u0107, spr\xF3buj otworzy\u0107 ustawienia przegl\u0105darki, klikaj\u0105c "Prywatno\u015B\u0107, wyszukiwanie i us\u0142ugi", przewijaj\u0105c w d\xF3\u0142 i wy\u0142\u0105czaj\u0105c "Zwi\u0119ksz bezpiecze\u0144stwo w sieci".
    Pozwoli to przegl\u0105darce za\u0142adowa\u0107 wymagane pliki ".wasm".
    Je\u015Bli problem b\u0119dzie si\u0119 powtarza\u0142, by\u0107 mo\u017Ce b\u0119dziesz musia\u0142 u\u017Cy\u0107 innej przegl\u0105darki.
error-wasm-unsupported-browser =
    Przegl\u0105darka, kt\xF3rej u\u017Cywasz, nie obs\u0142uguje rozszerze\u0144 WebAssembly wymaganych do dzia\u0142ania Ruffle.
    Prosz\u0119 u\u017Cy\u0107 obs\u0142ugiwanej przegl\u0105darki.
    List\u0119 obs\u0142ugiwanych przegl\u0105darek znajdziesz na Wiki.
error-javascript-conflict =
    Ruffle napotka\u0142 powa\u017Cny problem podczas pr\xF3by zainicjowania.
    Wygl\u0105da na to, \u017Ce ta strona u\u017Cywa kodu JavaScript, kt\xF3ry koliduje z Ruffle.
    Je\u015Bli jeste\u015B administratorem serwera, zapraszamy Ci\u0119 do \u0142adowania pliku na pustej stronie.
error-javascript-conflict-outdated = Mo\u017Cesz r\xF3wnie\u017C spr\xF3bowa\u0107 przes\u0142a\u0107 nowsz\u0105 wersj\u0119 Ruffle, kt\xF3ra mo\u017Ce omin\u0105\u0107 problem (obecna wersja jest przestarza\u0142a: { $buildDate }).
error-csp-conflict =
    Ruffle napotka\u0142 powa\u017Cny problem podczas pr\xF3by zainicjowania.
    Polityka bezpiecze\u0144stwa zawarto\u015Bci tego serwera (CSP) nie zezwala na komponent ".wasm" wymagany do uruchomienia.
    Je\u015Bli jeste\u015B administratorem serwera, zasi\u0119gnij pomocy na wiki Ruffle.
error-url-invalid =
    Ruffle nie za\u0142adowa\u0142 pliku SWF Flash.
    Najprawdopodobniejsz\u0105 przyczyn\u0105 jest przekazanie do Ruffle nieprawid\u0142owego adresu URL pliku SWF.
error-unknown =
    Ruffle napotka\u0142 powa\u017Cny problem podczas pr\xF3by wy\u015Bwietlenia tej zawarto\u015Bci Flash.
    { $outdated ->
        [true] Je\u015Bli jeste\u015B administratorem serwera, spr\xF3buj zaktualizowa\u0107 Ruffle (obecna wersja jest przestarza\u0142a: { $buildDate }).
       *[false] To nie powinno si\u0119 wydarzy\u0107, wi\u0119c byliby\u015Bmy wdzi\u0119czni, gdyby\u015B zg\u0142osi\u0142 b\u0142\u0105d!
    }
`,"save-manager.ftl":`save-delete-prompt = Czy na pewno chcesz skasowa\u0107 ten plik zapisu?
save-reload-prompt =
    Jedyn\u0105 opcj\u0105, aby { $action ->
        [delete] usun\u0105\u0107
       *[replace] zamieni\u0107
    } ten plik zapisu bez potencjalnych konflikt\xF3w jest prze\u0142adowanie zawarto\u015Bci. Czy chcesz kontynuowa\u0107?
save-download = Pobierz
save-replace = Zamie\u0144
save-delete = Usu\u0144
save-backup-all = Pobierz wszystkie pliki zapisu
`,"volume-controls.ftl":`volume-controls-mute = Wycisz
volume-controls-unmute = Wy\u0142\u0105cz wyciszenie
`},"pt-BR":{"context_menu.ftl":`context-menu-download-swf = Baixar SWF
context-menu-copy-debug-info = Copiar informa\xE7\xE3o de depura\xE7\xE3o
context-menu-open-save-manager = Abrir o gerenciador de salvamento
context-menu-about-ruffle =
    { $flavor ->
        [extension] Sobre a extens\xE3o do Ruffle ({ $version })
       *[other] Sobre o Ruffle ({ $version })
    }
context-menu-hide = Esconder este menu
context-menu-exit-fullscreen = Sair da tela cheia
context-menu-enter-fullscreen = Entrar em tela cheia
context-menu-volume-controls = Controles de volume
`,"messages.ftl":`message-cant-embed =
    Ruffle n\xE3o conseguiu executar o Flash incorporado nesta p\xE1gina.
    Voc\xEA pode tentar abrir o arquivo em uma guia separada para evitar esse problema.
message-restored-from-bfcache =
    Seu navegador restaurou este conte\xFAdo Flash de uma sess\xE3o anterior.
    Para come\xE7ar do zero, recarregue a p\xE1gina.
panic-title = Algo deu errado :(
more-info = Mais informa\xE7\xE3o
run-anyway = Executar mesmo assim
continue = Continuar
report-bug = Reportar erro
update-ruffle = Atualizar Ruffle
ruffle-demo = Demo Web
ruffle-desktop = Aplicativo de desktop
ruffle-wiki = Ver guia oficial do Ruffle
enable-hardware-acceleration = Parece que a acelera\xE7\xE3o de hardware est\xE1 desabilitada. Embora o Ruffle possa funcionar, ele pode ser muito lento. Voc\xEA pode descobrir como habilitar a acelera\xE7\xE3o de hardware seguindo o link abaixo:
enable-hardware-acceleration-link = FAQ \u2014 Acelera\xE7\xE3o de hardware no Chrome
view-error-details = Ver detalhes do erro
open-in-new-tab = Abrir em uma nova guia
click-to-unmute = Clique para ativar o som
clipboard-message-title = Copiando e colando no Ruffle
clipboard-message-description =
    { $variant ->
       *[unsupported] Seu navegador n\xE3o suporta acesso total \xE0 \xE1rea de transfer\xEAncia,
        [access-denied] O acesso \xE0 \xE1rea de transfer\xEAncia foi negado,
    } mas voc\xEA sempre pode usar estes atalhos:
clipboard-message-copy = { " " } para copiar
clipboard-message-cut = { " " } para recortar
clipboard-message-paste = { " " } para colar
error-canvas-reload = N\xE3o \xE9 poss\xEDvel recarregar com o renderizador canvas enquanto ele j\xE1 est\xE1 em uso.
error-file-protocol =
    Parece que voc\xEA est\xE1 executando o Ruffle no protocolo "file:".
    Isto n\xE3o funciona como navegadores bloqueiam muitos recursos de funcionar por raz\xF5es de seguran\xE7a.
    Ao inv\xE9s disso, convidamos voc\xEA a configurar um servidor local ou a usar a demonstra\xE7\xE3o da web, ou o aplicativo de desktop.
error-javascript-config =
    O Ruffle encontrou um grande problema devido a uma configura\xE7\xE3o incorreta do JavaScript.
    Se voc\xEA for o administrador do servidor, convidamos voc\xEA a verificar os detalhes do erro para descobrir qual par\xE2metro est\xE1 com falha.
    Voc\xEA tamb\xE9m pode consultar o guia oficial do Ruffle para obter ajuda.
error-wasm-not-found =
    Ruffle falhou ao carregar o componente de arquivo ".wasm" necess\xE1rio.
    Se voc\xEA \xE9 o administrador do servidor, por favor, certifique-se de que o arquivo foi carregado corretamente.
    Se o problema persistir, voc\xEA pode precisar usar a configura\xE7\xE3o "publicPath": por favor consulte o guia oficial do Ruffle para obter ajuda.
error-wasm-mime-type =
    Ruffle encontrou um grande problema ao tentar inicializar.
    Este servidor de web n\xE3o est\xE1 servindo ".wasm" arquivos com o tipo MIME correto.
    Se voc\xEA \xE9 o administrador do servidor, por favor consulte o guia oficial do Ruffle para obter ajuda.
error-invalid-swf =
    Ruffle n\xE3o pode analisar o arquivo solicitado.
    O motivo prov\xE1vel \xE9 que o arquivo solicitado n\xE3o seja um SWF v\xE1lido.
error-swf-fetch =
    Ruffle falhou ao carregar o arquivo Flash SWF.
    A raz\xE3o prov\xE1vel \xE9 que o arquivo n\xE3o existe mais, ent\xE3o n\xE3o h\xE1 nada para o Ruffle carregar.
    Tente contatar o administrador do site para obter ajuda.
error-swf-cors =
    O Ruffle n\xE3o conseguiu carregar o arquivo SWF do Flash.
    O acesso \xE0 requisi\xE7\xE3o provavelmente foi bloqueado pela pol\xEDtica de CORS.
    Se voc\xEA for o administrador do servidor, consulte o guia oficial do Ruffle para obter ajuda.
error-wasm-cors =
    O Ruffle n\xE3o conseguiu carregar o componente obrigat\xF3rio do arquivo \u201C.wasm\u201D.
    O acesso \xE0 busca provavelmente foi bloqueado pela pol\xEDtica de CORS.
    Se voc\xEA \xE9 o administrador do servidor, consulte o guia oficial do Ruffle para obter ajuda.
error-wasm-invalid =
    O Ruffle encontrou um erro grave ao tentar iniciar.
    Parece que esta p\xE1gina possui arquivos ausentes ou inv\xE1lidos para executar o Ruffle.
    Se voc\xEA \xE9 o administrador do servidor, consulte o guia oficial do Ruffle para obter assist\xEAncia.
error-wasm-download =
    O Ruffle encontrou um grande problema ao tentar inicializar.
    Muitas vezes isso pode se resolver sozinho, ent\xE3o voc\xEA pode tentar recarregar a p\xE1gina.
    Caso contr\xE1rio, contate o administrador do site.
error-wasm-disabled-on-edge =
    O Ruffle falhou ao carregar o componente de arquivo ".wasm" necess\xE1rio.
    Para corrigir isso, tente abrir configura\xE7\xF5es do seu navegador, clicando em "Privacidade, pesquisa e servi\xE7os", rolando para baixo e desativando "Melhore sua seguran\xE7a na web".
    Isso permitir\xE1 que seu navegador carregue os arquivos ".wasm" necess\xE1rios.
    Se o problema persistir, talvez seja necess\xE1rio usar um navegador diferente.
error-wasm-unsupported-browser =
    O navegador que voc\xEA est\xE1 usando n\xE3o oferece suporte \xE0s extens\xF5es WebAssembly necess\xE1rias para o Ruffle funcionar.
    Por favor, mude para um navegador compat\xEDvel.
    Voc\xEA pode encontrar uma lista de navegadores compat\xEDveis no guia oficial.
error-javascript-conflict =
    Ruffle encontrou um grande problema ao tentar inicializar.
    Parece que esta p\xE1gina usa c\xF3digo JavaScript que entra em conflito com o Ruffle.
    Se voc\xEA for o administrador do servidor, convidamos voc\xEA a tentar carregar o arquivo em uma p\xE1gina em branco.
error-javascript-conflict-outdated = Voc\xEA tamb\xE9m pode tentar fazer o upload de uma vers\xE3o mais recente do Ruffle que pode contornar o problema (a compila\xE7\xE3o atual est\xE1 desatualizada: { $buildDate }).
error-csp-conflict =
    O Ruffle encontrou um problema grave ao tentar iniciar.
    A Pol\xEDtica de Seguran\xE7a de Conte\xFAdo deste servidor n\xE3o permite a execu\xE7\xE3o do componente \u201C.wasm\u201D necess\xE1rio.
    Se voc\xEA for o administrador do servidor, consulte o guia oficial do Ruffle para obter ajuda.
error-url-invalid =
    O Ruffle n\xE3o conseguiu carregar o arquivo SWF do Flash.
    O motivo mais prov\xE1vel \xE9 que uma URL inv\xE1lida para o arquivo SWF foi fornecida ao Ruffle.
error-unknown =
    O Ruffle encontrou um grande problema enquanto tentava exibir este conte\xFAdo em Flash.
    { $outdated ->
        [true] Se voc\xEA \xE9 o administrador do servidor, por favor tente fazer o upload de uma vers\xE3o mais recente do Ruffle (a compila\xE7\xE3o atual est\xE1 desatualizada: { $buildDate }).
       *[false] Isso n\xE3o deveria acontecer, ent\xE3o apreciar\xEDamos muito se voc\xEA pudesse arquivar um bug!
    }
`,"save-manager.ftl":`save-delete-prompt = Tem certeza que deseja excluir este arquivo de salvamento?
save-reload-prompt =
    A \xFAnica maneira de { $action ->
        [delete] excluir
       *[replace] substituir
    } este arquivo sem potencial conflito \xE9 recarregar este conte\xFAdo. Deseja continuar mesmo assim?
save-download = Baixar
save-replace = Substituir
save-delete = Excluir
save-backup-all = Baixar todos os arquivos de salvamento
`,"volume-controls.ftl":`volume-controls-mute = Silenciar
volume-controls-unmute = Ativar som
`},"pt-PT":{"context_menu.ftl":`context-menu-download-swf = Descarga.swf
context-menu-copy-debug-info = Copiar informa\xE7\xF5es de depura\xE7\xE3o
context-menu-open-save-manager = Abrir gestor de grava\xE7\xF5es
context-menu-about-ruffle =
    { $flavor ->
        [extension] Sobre a extens\xE3o do Ruffle ({ $version })
       *[other] Sobre o Ruffle ({ $version })
    }
context-menu-hide = Esconder este menu
context-menu-exit-fullscreen = Fechar ecr\xE3 inteiro
context-menu-enter-fullscreen = Abrir ecr\xE3 inteiro
context-menu-volume-controls = Controlos de volume
`,"messages.ftl":`message-cant-embed =
    O Ruffle n\xE3o conseguiu abrir o Flash integrado nesta p\xE1gina.
    Para tentar resolver o problema, pode abrir o ficheiro num novo separador.
message-restored-from-bfcache =
    O seu navegador restaurou este conte\xFAdo Flash de uma sess\xE3o anterior.
    Para come\xE7ar do zero, recarregue a p\xE1gina.
panic-title = Algo correu mal :(
more-info = Mais informa\xE7\xF5es
run-anyway = Executar mesmo assim
continue = Continuar
report-bug = Reportar falha
update-ruffle = Atualizar o Ruffle
ruffle-demo = Demonstra\xE7\xE3o web
ruffle-desktop = Aplica\xE7\xE3o para computador
ruffle-wiki = Ver a wiki do Ruffle
enable-hardware-acceleration = Parece que a acelera\xE7\xE3o de hardware est\xE1 desativada. Mesmo que o Ruffle funcione, pode estar demasiado lento. Descubra como ativar a acelera\xE7\xE3o de hardware seguindo este link:
enable-hardware-acceleration-link = Perguntas Frequentes - Acelera\xE7\xE3o de Hardware no Chrome
view-error-details = Ver detalhes do erro
open-in-new-tab = Abrir num novo separador
click-to-unmute = Clique para ativar o som
clipboard-message-title = Copiar e colar no Ruffle
clipboard-message-description =
    { $variant ->
       *[unsupported] O seu navegador n\xE3o suporta acesso total \xE0 \xE1rea de transfer\xEAncia,
        [access-denied] O acesso \xE0 \xE1rea de transfer\xEAncia foi negado,
    } mas pode sempre usar estes atalhos em alternativa:
clipboard-message-copy = { " " } para copiar
clipboard-message-cut = { " " } para cortar
clipboard-message-paste = { " " } para colar
error-canvas-reload = N\xE3o \xE9 poss\xEDvel recarregar com o renderizador canvas quando este j\xE1 est\xE1 em uso.
error-file-protocol =
    Parece que executou o Ruffle no protocolo "file:".
    Isto n\xE3o funciona porque os navegadores bloqueiam muitas funcionalidades por seguran\xE7a.
    Em vez disto, experimente configurar um servidor local, ou ent\xE3o a usar a demonstra\xE7\xE3o web ou a aplica\xE7\xE3o para computador.
error-javascript-config =
    O Ruffle encontrou um problema grave devido a uma configura\xE7\xE3o de JavaScript incorreta.
    Se \xE9 o administrador do servidor, experimente verificar os detalhes do erro para identificar o par\xE2metro em falha.
    Pode ainda consultar a wiki do Ruffle para obter ajuda.
error-wasm-not-found =
    O Ruffle falhou ao carregar o componente de ficheiro ".wasm" necess\xE1rio.
    Se \xE9 o administrador do servidor, certifique-se de que o ficheiro foi devidamente carregado.
    Se o problema persistir, talvez queira usar a configura\xE7\xE3o "publicPath": consulte a wiki do Ruffle para obter ajuda.
error-wasm-mime-type =
    O Ruffle encontrou um problema grave ao tentar inicializar.
    Este servidor web n\xE3o est\xE1 a servir ficheiros \u201C.wasm\u201D com o tipo MIME correto.
    Se \xE9 o administrador do servidor, consulte a wiki do Ruffle para obter ajuda.
error-invalid-swf =
    O Ruffle n\xE3o consegue analisar o ficheiro solicitado.
    O mais prov\xE1vel \xE9 que o ficheiro solicitado n\xE3o seja um SWF v\xE1lido.
error-swf-fetch =
    O Ruffle falhou ao carregar o ficheiro Flash SWF.
    O mais prov\xE1vel \xE9 que o ficheiro j\xE1 n\xE3o exista, da\xED n\xE3o haver nada para o Ruffle carregar.
    Tente contactar o administrador do site para obter ajuda.
error-swf-cors =
    O Ruffle falhou ao carregar o ficheiro Flash SWF.
    Obter o ficheiro (fetch) foi provavelmente bloqueado pela pol\xEDtica CORS.
    Se \xE9 o administrador do servidor, consulte a wiki do Ruffle para obter ajuda.
error-wasm-cors =
    O Ruffle falhou ao carregar o componente de ficheiro ".wasm" necess\xE1rio.
    Obter o ficheiro (fetch) foi provavelmente bloqueado pela pol\xEDtica CORS.
    Se \xE9 o administrador do servidor, consulte a wiki do Ruffle para obter ajuda.
error-wasm-invalid =
    O Ruffle encontrou um problema grave ao tentar inicializar.
    Parece que esta p\xE1gina tem ficheiros inv\xE1lidos ou em falta para executar o Ruffle.
    Se \xE9 o administrador do servidor, consulte a wiki do Ruffle para obter ajuda.
error-wasm-download =
    O Ruffle encontrou um problema grave ao tentar inicializar.
    Isto costuma resolver-se sozinho, por isso experimente recarregar a p\xE1gina.
    Se n\xE3o acontecer, contacte o administrador do site.
error-wasm-disabled-on-edge =
    O Ruffle falhou ao carregar o componente de ficheiro ".wasm" necess\xE1rio.
    Tente corrigir isto nas defini\xE7\xF5es do navegador; clique em "Privacidade, pesquisa e servi\xE7os", deslize para baixo e desative "Melhore a sua seguran\xE7a na Web".
    Isto permitir\xE1 ao navegador carregar os ficheiros ".wasm" necess\xE1rios.
    Se o problema persistir, talvez precise de um navegador diferente.
error-wasm-unsupported-browser =
    O navegador que usa n\xE3o suporta as extens\xF5es WebAssembly de que o Ruffle necessita para executar.
    Deve mudar para um navegador suportado.
    Pode encontrar uma lista de navegadores suportados na Wiki.
error-javascript-conflict =
    O Ruffle encontrou um problema grave ao tentar inicializar.
    Parece que esta p\xE1gina usa c\xF3digo JavaScript que entra em conflito com o Ruffle.
    Se \xE9 o administrador do servidor, experimente carregar o ficheiro numa p\xE1gina em branco.
error-javascript-conflict-outdated = Pode ainda tentar carregar uma vers\xE3o mais recente do Ruffle que talvez contorne o problema (a compila\xE7\xE3o atual est\xE1 desatualizada: { $buildDate }).
error-csp-conflict =
    O Ruffle encontrou um problema grave ao tentar inicializar.
    A Pol\xEDtica de Seguran\xE7a de Conte\xFAdos deste servidor web n\xE3o permite executar o componente ".wasm" necess\xE1rio.
    Se \xE9 o administrador do servidor, consulte a wiki do Ruffle para obter ajuda.
error-unknown =
    O Ruffle encontrou um problema grave ao tentar apresentar este conte\xFAdo Flash.
    { $outdated ->
        [true] Se \xE9 o administrador do servidor, tente carregar uma vers\xE3o mais recente do Ruffle (a vers\xE3o atual est\xE1 desatualizada: { $buildDate }).
       *[false] N\xE3o era suposto ter acontecido, por isso agradec\xEDamos imenso se reportasse a falha!
    }
`,"save-manager.ftl":`save-delete-prompt = Tem a certeza de que quer eliminar esta grava\xE7\xE3o?
save-reload-prompt =
    A \xFAnica forma de { $action ->
        [delete] eliminar
       *[replace] substituir
    } esta grava\xE7\xE3o sem risco de conflito \xE9 recarregando este conte\xFAdo. Deseja continuar na mesma?
save-download = Descarregar
save-replace = Substituir
save-delete = Eliminar
save-backup-all = Descarregar todas as grava\xE7\xF5es
`,"volume-controls.ftl":`volume-controls-mute = Silenciar
volume-controls-unmute = Ativar o som
`},"ro-RO":{"context_menu.ftl":`context-menu-download-swf = Descarc\u0103 .swf
context-menu-copy-debug-info = Copiaz\u0103 informa\u021Biile de depanare
context-menu-open-save-manager = Deschide managerul de salv\u0103ri
context-menu-about-ruffle =
    { $flavor ->
        [extension] Despre extensia Ruffle ({ $version })
       *[other] Despre Ruffle ({ $version })
    }
context-menu-hide = Ascunde acest meniu
context-menu-exit-fullscreen = Ie\u0219i din ecranul complet
context-menu-enter-fullscreen = Intr\u0103 \xEEn ecran complet
context-menu-volume-controls = Comenzi pentru volum
`,"messages.ftl":`message-cant-embed =
    Ruffle nu a putut s\u0103 ruleze Flash \xEEncorporat \xEEn aceast\u0103 pagin\u0103.
    Po\u021Bi \xEEncerca s\u0103 deschizi fi\u0219ierul \xEEntr-o fil\u0103 separat\u0103, pentru a evita aceast\u0103 problem\u0103.
message-restored-from-bfcache =
    Browserul dvs. a restaurat acest con\u021Binut Flash dintr-o sesiune anterioar\u0103.
    Pentru a \xEEncepe de la zero, re\xEEnc\u0103rca\u021Bi pagina.
panic-title = Ceva a mers prost :(
more-info = Mai multe informa\u021Bii
run-anyway = Ruleaz\u0103 oricum
continue = Continu\u0103
report-bug = Raporteaz\u0103 un bug
update-ruffle = Actualizeaz\u0103 Ruffle
ruffle-demo = Demo web
ruffle-desktop = Aplica\u021Bie desktop
ruffle-wiki = Vezi wikiul Ruffle
enable-hardware-acceleration = Se pare c\u0103 accelerarea hardware este dezactivat\u0103. De\u0219i Ruffle ar putea func\u021Biona, va fi foarte lent. Pute\u021Bi afla cum s\u0103 activa\u021Bi accelerarea hardware acces\xE2nd linkul de mai jos:
enable-hardware-acceleration-link = \xCEntreb\u0103ri frecvente - Accelerarea hardware Chrome
view-error-details = Vezi detaliile erorii
open-in-new-tab = Deschide \xEEntr-o fil\u0103 nou\u0103
click-to-unmute = D\u0103 click pentru a dezmu\u021Bi
clipboard-message-title = Copierea \u0219i lipirea \xEEn Ruffle
clipboard-message-description =
    { $variant ->
       *[unsupported] Browserul dvs. nu accept\u0103 accesul complet c\u0103tre clipboard,
        [access-denied] Accesul la clipboard a fost refuzat,
    } dar pute\u021Bi oric\xE2nd s\u0103 utiliza\u021Bi aceste scurt\u0103turi:
clipboard-message-copy = { " " } pentru copiere
clipboard-message-cut = { " " } pentru decupare
clipboard-message-paste = { " " } pentru lipire
error-canvas-reload = Nu se poate re\xEEnc\u0103rca utiliz\xE2nd rendererul canvas atunci c\xE2nd acesta este deja folosit.
error-file-protocol =
    Se pare c\u0103 rulezi Ruffle pe protocolul \u201Efile:\u201D.
    Acesta nu func\u021Bioneaz\u0103, deoarece browserele blocheaz\u0103 func\u021Bionarea multor func\u021Bii din motive de securitate.
    \xCEn schimb, te invit\u0103m s\u0103 configurezi un server local sau s\u0103 folose\u0219ti fie demoul web, fie aplica\u021Bia desktop.
error-javascript-config =
    Ruffle a \xEEnt\xE2mpinat o problem\u0103 major\u0103 din cauza unei configur\u0103ri incorecte a JavaScript.
    Dac\u0103 e\u0219ti administratorul serverului, te invit\u0103m s\u0103 verifici detaliile erorii pentru a afla care parametru este defect.
    De asemenea, po\u021Bi consulta wikiul Ruffle pentru ajutor.
error-wasm-not-found =
    Ruffle a e\u0219uat la \xEEnc\u0103rcarea componentei de fi\u0219ier \u201E.wasm\u201D.
    Dac\u0103 e\u0219ti administratorul serverului, te rug\u0103m s\u0103 te asiguri c\u0103 fi\u0219ierul a fost \xEEnc\u0103rcat corect.
    Dac\u0103 problema persist\u0103, poate fi necesar s\u0103 folose\u0219ti setarea \u201EpublicPath\u201D: te rug\u0103m s\u0103 consul\u021Bi wikiul Ruffle pentru ajutor.
error-wasm-mime-type =
    Ruffle a \xEEnt\xE2mpinat o problem\u0103 major\u0103 \xEEn timp ce \xEEncerca s\u0103 se ini\u021Bializeze.
    Acest server web nu serve\u0219te fi\u0219iere \u201E.wasm\u201D cu tipul MIME corect.
    Dac\u0103 e\u0219ti administratorul serverului, te rug\u0103m s\u0103 consul\u021Bi wikiul Ruffle pentru ajutor.
error-invalid-swf =
    Ruffle nu poate analiza fi\u0219ierul solicitat.
    Cel mai probabil motiv este c\u0103 fi\u0219ierul solicitat nu este un SWF valid.
error-swf-fetch =
    Ruffle a e\u0219uat la \xEEnc\u0103rcarea fi\u0219ierului SWF.
    Motivul cel mai probabil este c\u0103 fi\u0219ierul nu mai exist\u0103, deci Ruffle nu mai are ce s\u0103 \xEEncarce.
    \xCEncearc\u0103 s\u0103 contactezi administratorul site-ului web pentru ajutor.
error-swf-cors =
    Ruffle a e\u0219uat la \xEEnc\u0103rcarea fi\u0219ierului SWF.
    Accesul de preluare a fost probabil blocat de politica CORS.
    Dac\u0103 e\u0219ti administratorul serverului, te rug\u0103m s\u0103 consul\u021Bi wikiul Ruffle pentru ajutor.
error-wasm-cors =
    Ruffle a e\u0219uat la \xEEnc\u0103rcarea componentei de fi\u0219ier \u201E.wasm\u201D.
    Accesul de preluare a fost probabil blocat de politica CORS.
    Dac\u0103 e\u0219ti administratorul serverului, te rug\u0103m s\u0103 consul\u021Bi wikiul Ruffle pentru ajutor.
error-wasm-invalid =
    Ruffle a \xEEnt\xE2mpinat o problem\u0103 major\u0103 \xEEn timp ce \xEEncerca s\u0103 se ini\u021Bializeze.
    Se pare c\u0103 aceast\u0103 pagin\u0103 are fi\u0219iere lips\u0103 sau nevalide pentru a rula Ruffle.
    Dac\u0103 e\u0219ti administratorul serverului, te rug\u0103m s\u0103 consul\u021Bi wikiul Ruffle pentru ajutor.
error-wasm-download =
    Ruffle a \xEEnt\xE2mpinat o problem\u0103 major\u0103 \xEEn timp ce \xEEncerca s\u0103 ini\u021Bializeze.
    Acest lucru se poate rezolva adesea de la sine, a\u0219a c\u0103 po\u021Bi \xEEncerca s\u0103 re\xEEncarci pagina.
    \xCEn caz contrar, te rug\u0103m s\u0103 contactezi administratorul site-ului web.
error-wasm-disabled-on-edge =
    Ruffle a e\u0219uat la \xEEnc\u0103rcarea componentei de fi\u0219ier \u201E.wasm\u201D.
    Pentru a remedia acest lucru, \xEEncearc\u0103 s\u0103 deschizi set\u0103rile browserului, s\u0103 faci clic pe \u201EConfiden\u021Bialitate, c\u0103utare \u0219i servicii\u201D, s\u0103 derulezi \xEEn jos \u0219i s\u0103 dezactivezi \u201E\xCEmbun\u0103t\u0103\u021Bi\u021Bi-v\u0103 securitatea pe web\u201D.
    Acest lucru va permite browserului s\u0103 \xEEncarce fi\u0219ierele \u201E.wasm\u201D necesare.
    Dac\u0103 problema persist\u0103, este posibil s\u0103 trebuiasc\u0103 s\u0103 folose\u0219ti un alt browser.
error-wasm-unsupported-browser =
    Browserul pe care \xEEl utiliza\u021Bi nu suport\u0103 extensiile WebAssembly pe care Ruffle le solicit\u0103 pentru a rula.
    V\u0103 rug\u0103m s\u0103 folosi\u021Bi un browser compatibil.
    Pute\u021Bi g\u0103si o list\u0103 de browsere compatibile pe Wiki.
error-javascript-conflict =
    Ruffle a \xEEnt\xE2mpinat o problem\u0103 major\u0103 \xEEn timp ce \xEEncerca s\u0103 se ini\u021Bializeze.
    Se pare c\u0103 aceast\u0103 pagin\u0103 folose\u0219te cod JavaScript care intr\u0103 \xEEn conflict cu Ruffle.
    Dac\u0103 e\u0219ti administratorul serverului, te invit\u0103m s\u0103 \xEEncerci \xEEnc\u0103rcarea fi\u0219ierului pe o pagin\u0103 goal\u0103.
error-javascript-conflict-outdated = De asemenea, po\u021Bi \xEEncerca s\u0103 \xEEncarci o versiune mai recent\u0103 de Ruffle care ar putea ocoli problema (versiunea actual\u0103 este \xEEnvechit\u0103: { $buildDate }).
error-csp-conflict =
    Ruffle a \xEEnt\xE2mpinat o problem\u0103 major\u0103 \xEEn timp ce \xEEncerca s\u0103 se ini\u021Bializeze.
    Politica de securitate a con\u021Binutului a acestui server web nu permite rularea componentei \u201E.wasm\u201D necesare.
    Dac\u0103 e\u0219ti administratorul serverului, te rug\u0103m s\u0103 consul\u021Bi wikiul Ruffle pentru ajutor.
error-url-invalid =
    Ruffle a e\u0219uat s\u0103 \xEEncarce fi\u0219ierul Flash SWF.
    Cel mai probabil motiv este c\u0103 un URL invalid pentru fi\u0219ierul SWF a fost transmis la Ruffle.
error-unknown =
    Ruffle a \xEEnt\xE2mpinat o problem\u0103 major\u0103 \xEEn timp ce \xEEncerca s\u0103 afi\u0219eze acest con\u021Binut Flash.
    { $outdated ->
        [true] Dac\u0103 e\u0219ti administratorul serverului, te rug\u0103m s\u0103 \xEEncerci s\u0103 \xEEncarci o versiune mai recent\u0103 de Ruffle (versiunea actual\u0103 este \xEEnvechit\u0103: { $buildDate }).
       *[false] Acest lucru nu ar trebui s\u0103 se \xEEnt\xE2mple, a\u0219a c\u0103 am aprecia foarte mult dac\u0103 ai putea trimite un bug!
    }
`,"save-manager.ftl":`save-delete-prompt = Sigur vrei s\u0103 \u0219tergi acest fi\u0219ier de salvare?
save-reload-prompt =
    Singura cale de a { $action ->
        [delete] \u0219terge
       *[replace] \xEEnlocui
    } acest fi\u0219ier de salvare f\u0103r\u0103 un conflict poten\u021Bial este de a re\xEEnc\u0103rca acest con\u021Binut. Dore\u0219ti s\u0103 continui oricum?
save-download = Descarc\u0103
save-replace = \xCEnlocuie\u0219te
save-delete = \u0218terge
save-backup-all = Descarc\u0103 toate fi\u0219ierele de salvare
`,"volume-controls.ftl":`volume-controls-mute = Mut
volume-controls-unmute = Activare sunet
`},"ru-RU":{"context_menu.ftl":`context-menu-download-swf = \u0421\u043A\u0430\u0447\u0430\u0442\u044C .swf
context-menu-copy-debug-info = \u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u043E\u0442\u043B\u0430\u0434\u043E\u0447\u043D\u0443\u044E \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044E
context-menu-open-save-manager = \u041C\u0435\u043D\u0435\u0434\u0436\u0435\u0440 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0439
context-menu-about-ruffle =
    { $flavor ->
        [extension] \u041E \u0440\u0430\u0441\u0448\u0438\u0440\u0435\u043D\u0438\u0438 Ruffle ({ $version })
       *[other] \u041E Ruffle ({ $version })
    }
context-menu-hide = \u0421\u043A\u0440\u044B\u0442\u044C \u044D\u0442\u043E \u043C\u0435\u043D\u044E
context-menu-exit-fullscreen = \u041E\u043A\u043E\u043D\u043D\u044B\u0439 \u0440\u0435\u0436\u0438\u043C
context-menu-enter-fullscreen = \u041F\u043E\u043B\u043D\u043E\u044D\u043A\u0440\u0430\u043D\u043D\u044B\u0439 \u0440\u0435\u0436\u0438\u043C
context-menu-volume-controls = \u0413\u0440\u043E\u043C\u043A\u043E\u0441\u0442\u044C
`,"messages.ftl":`message-cant-embed =
    Ruffle \u043D\u0435 \u0441\u043C\u043E\u0433 \u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C Flash, \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0435\u043C\u044B\u0439 \u043D\u0430 \u044D\u0442\u043E\u0439 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0435.
    \u0427\u0442\u043E\u0431\u044B \u043E\u0431\u043E\u0439\u0442\u0438 \u044D\u0442\u0443 \u043F\u0440\u043E\u0431\u043B\u0435\u043C\u0443, \u0432\u044B \u043C\u043E\u0436\u0435\u0442\u0435 \u043F\u043E\u043F\u0440\u043E\u0431\u043E\u0432\u0430\u0442\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0444\u0430\u0439\u043B \u0432 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E\u0439 \u0432\u043A\u043B\u0430\u0434\u043A\u0435.
message-restored-from-bfcache =
    \u0412\u0430\u0448 \u0431\u0440\u0430\u0443\u0437\u0435\u0440 \u0432\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u043B \u044D\u0442\u043E\u0442 Flash-\u043A\u043E\u043D\u0442\u0435\u043D\u0442 \u0441 \u043F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0435\u0439 \u0441\u0435\u0441\u0441\u0438\u0438.
    \u0427\u0442\u043E\u0431\u044B \u043D\u0430\u0447\u0430\u0442\u044C \u0437\u0430\u043D\u043E\u0432\u043E, \u043F\u0435\u0440\u0435\u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u0435 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443.
panic-title = \u0427\u0442\u043E-\u0442\u043E \u043F\u043E\u0448\u043B\u043E \u043D\u0435 \u0442\u0430\u043A :(
more-info = \u041F\u043E\u0434\u0440\u043E\u0431\u043D\u0435\u0435
run-anyway = \u0412\u0441\u0451 \u0440\u0430\u0432\u043D\u043E \u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C
continue = \u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C
report-bug = \u0421\u043E\u043E\u0431\u0449\u0438\u0442\u044C \u043E\u0431 \u043E\u0448\u0438\u0431\u043A\u0435
update-ruffle = \u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C Ruffle
ruffle-demo = \u0412\u0435\u0431-\u0434\u0435\u043C\u043E
ruffle-desktop = \u041D\u0430\u0441\u0442\u043E\u043B\u044C\u043D\u043E\u0435 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0435
ruffle-wiki = \u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0432\u0438\u043A\u0438 Ruffle
enable-hardware-acceleration = \u041F\u043E\u0445\u043E\u0436\u0435, \u0447\u0442\u043E \u0430\u043F\u043F\u0430\u0440\u0430\u0442\u043D\u043E\u0435 \u0443\u0441\u043A\u043E\u0440\u0435\u043D\u0438\u0435 \u043E\u0442\u043A\u043B\u044E\u0447\u0435\u043D\u043E. \u0425\u043E\u0442\u044F Ruffle \u043C\u043E\u0436\u0435\u0442 \u0440\u0430\u0431\u043E\u0442\u0430\u0442\u044C, \u043D\u043E \u043E\u043D \u043C\u043E\u0436\u0435\u0442 \u0431\u044B\u0442\u044C \u043E\u0447\u0435\u043D\u044C \u043C\u0435\u0434\u043B\u0435\u043D\u043D\u044B\u043C. \u0412\u044B \u043C\u043E\u0436\u0435\u0442\u0435 \u0443\u0437\u043D\u0430\u0442\u044C, \u043A\u0430\u043A \u0432\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0430\u043F\u043F\u0430\u0440\u0430\u0442\u043D\u043E\u0435 \u0443\u0441\u043A\u043E\u0440\u0435\u043D\u0438\u0435, \u043F\u0435\u0440\u0435\u0439\u0434\u044F \u043F\u043E \u0441\u0441\u044B\u043B\u043A\u0435 \u043D\u0438\u0436\u0435:
enable-hardware-acceleration-link = FAQ - \u0410\u043F\u043F\u0430\u0440\u0430\u0442\u043D\u043E\u0435 \u0443\u0441\u043A\u043E\u0440\u0435\u043D\u0438\u0435 Chrome
view-error-details = \u0421\u0432\u0435\u0434\u0435\u043D\u0438\u044F \u043E\u0431 \u043E\u0448\u0438\u0431\u043A\u0435
open-in-new-tab = \u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0432 \u043D\u043E\u0432\u043E\u0439 \u0432\u043A\u043B\u0430\u0434\u043A\u0435
click-to-unmute = \u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A
clipboard-message-title = \u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u0438 \u0432\u0441\u0442\u0430\u0432\u043A\u0430 \u0432 Ruffle
clipboard-message-description =
    { $variant ->
       *[unsupported] \u0412\u0430\u0448 \u0431\u0440\u0430\u0443\u0437\u0435\u0440 \u043D\u0435 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u0442 \u043F\u043E\u043B\u043D\u044B\u0439 \u0434\u043E\u0441\u0442\u0443\u043F \u043A \u0431\u0443\u0444\u0435\u0440\u0443 \u043E\u0431\u043C\u0435\u043D\u0430.
        [access-denied]  \u0414\u043E\u0441\u0442\u0443\u043F \u043A \u0431\u0443\u0444\u0435\u0440\u0443 \u043E\u0431\u043C\u0435\u043D\u0430 \u0431\u044B\u043B \u043E\u0442\u043A\u043B\u043E\u043D\u0451\u043D.
    } \u0418\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439\u0442\u0435 \u0441\u043E\u0447\u0435\u0442\u0430\u043D\u0438\u044F \u043A\u043B\u0430\u0432\u0438\u0448 \u0434\u043B\u044F \u0432\u044B\u0440\u0435\u0437\u0430\u043D\u0438\u044F, \u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F \u0438 \u0432\u0441\u0442\u0430\u0432\u043A\u0438:
clipboard-message-copy = { " " } \u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C
clipboard-message-cut = { " " } \u0432\u044B\u0440\u0435\u0437\u0430\u0442\u044C
clipboard-message-paste = { " " } \u0432\u0441\u0442\u0430\u0432\u0438\u0442\u044C
error-canvas-reload = \u041D\u0435\u0432\u043E\u0437\u043C\u043E\u0436\u043D\u043E \u043F\u0435\u0440\u0435\u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0441 \u0440\u0435\u043D\u0434\u0435\u0440\u0435\u0440\u043E\u043C canvas, \u043A\u043E\u0433\u0434\u0430 \u0440\u0435\u043D\u0434\u0435\u0440\u0435\u0440 canvas \u0443\u0436\u0435 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0435\u0442\u0441\u044F.
error-file-protocol =
    \u041F\u043E\u0445\u043E\u0436\u0435, \u0447\u0442\u043E \u0432\u044B \u0437\u0430\u043F\u0443\u0441\u043A\u0430\u0435\u0442\u0435 Ruffle \u043F\u043E \u043F\u0440\u043E\u0442\u043E\u043A\u043E\u043B\u0443 "file:".
    \u042D\u0442\u043E \u043D\u0435 \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442, \u043F\u043E\u0441\u043A\u043E\u043B\u044C\u043A\u0443 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u044B \u0431\u043B\u043E\u043A\u0438\u0440\u0443\u044E\u0442 \u0440\u0430\u0431\u043E\u0442\u0443 \u043C\u043D\u043E\u0433\u0438\u0445 \u0444\u0443\u043D\u043A\u0446\u0438\u0439 \u043F\u043E \u0441\u043E\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u044F\u043C \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u0438.
    \u0412\u043C\u0435\u0441\u0442\u043E \u044D\u0442\u043E\u0433\u043E \u043C\u044B \u043F\u0440\u0435\u0434\u043B\u0430\u0433\u0430\u0435\u043C \u0432\u0430\u043C \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u044C \u043D\u0430\u0441\u0442\u043E\u043B\u044C\u043D\u043E\u0435 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0435, \u0432\u0435\u0431-\u0434\u0435\u043C\u043E \u0438\u043B\u0438 \u043D\u0430\u0441\u0442\u0440\u043E\u0438\u0442\u044C \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0441\u0435\u0440\u0432\u0435\u0440.
error-javascript-config =
    \u0412\u043E\u0437\u043D\u0438\u043A\u043B\u0430 \u0441\u0435\u0440\u044C\u0451\u0437\u043D\u0430\u044F \u043E\u0448\u0438\u0431\u043A\u0430 \u0438\u0437-\u0437\u0430 \u043D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u043E\u0439 \u043A\u043E\u043D\u0444\u0438\u0433\u0443\u0440\u0430\u0446\u0438\u0438 JavaScript.
    \u0415\u0441\u043B\u0438 \u0432\u044B \u044F\u0432\u043B\u044F\u0435\u0442\u0435\u0441\u044C \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440\u043E\u043C \u0441\u0435\u0440\u0432\u0435\u0440\u0430, \u043C\u044B \u043F\u0440\u0435\u0434\u043B\u0430\u0433\u0430\u0435\u043C \u0432\u0430\u043C \u043F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u0434\u0435\u0442\u0430\u043B\u0438 \u043E\u0448\u0438\u0431\u043A\u0438, \u0447\u0442\u043E\u0431\u044B \u0432\u044B\u044F\u0441\u043D\u0438\u0442\u044C, \u043A\u0430\u043A\u043E\u0439 \u043F\u0430\u0440\u0430\u043C\u0435\u0442\u0440 \u0434\u0430\u043B \u0441\u0431\u043E\u0439.
    \u0412\u044B \u0442\u0430\u043A\u0436\u0435 \u043C\u043E\u0436\u0435\u0442\u0435 \u043E\u0431\u0440\u0430\u0442\u0438\u0442\u044C\u0441\u044F \u0437\u0430 \u043F\u043E\u043C\u043E\u0449\u044C\u044E \u043A \u0432\u0438\u043A\u0438 Ruffle.
error-wasm-not-found =
    Ruffle \u043D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u043D\u0435\u043E\u0431\u0445\u043E\u0434\u0438\u043C\u044B\u0439 \u043A\u043E\u043C\u043F\u043E\u043D\u0435\u043D\u0442 \u0444\u0430\u0439\u043B\u0430 ".wasm".
    \u0415\u0441\u043B\u0438 \u0432\u044B \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440 \u0441\u0435\u0440\u0432\u0435\u0440\u0430, \u043F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430, \u0443\u0431\u0435\u0434\u0438\u0442\u0435\u0441\u044C, \u0447\u0442\u043E \u0444\u0430\u0439\u043B \u0431\u044B\u043B \u0437\u0430\u0433\u0440\u0443\u0436\u0435\u043D \u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u043E.
    \u0415\u0441\u043B\u0438 \u043F\u0440\u043E\u0431\u043B\u0435\u043C\u0430 \u043D\u0435 \u0443\u0441\u0442\u0440\u0430\u043D\u044F\u0435\u0442\u0441\u044F, \u0432\u0430\u043C \u043C\u043E\u0436\u0435\u0442 \u043F\u043E\u0442\u0440\u0435\u0431\u043E\u0432\u0430\u0442\u044C\u0441\u044F \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u044C \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0443 "publicPath": \u043E\u0431\u0440\u0430\u0442\u0438\u0442\u0435\u0441\u044C \u043A \u0432\u0438\u043A\u0438 Ruffle.
error-wasm-mime-type =
    Ruffle \u0441\u0442\u043E\u043B\u043A\u043D\u0443\u043B\u0441\u044F \u0441 \u0441\u0435\u0440\u044C\u0451\u0437\u043D\u043E\u0439 \u043F\u0440\u043E\u0431\u043B\u0435\u043C\u043E\u0439 \u0432\u043E \u0432\u0440\u0435\u043C\u044F \u0438\u043D\u0438\u0446\u0438\u0430\u043B\u0438\u0437\u0430\u0446\u0438\u0438.
    \u042D\u0442\u043E\u0442 \u0432\u0435\u0431-\u0441\u0435\u0440\u0432\u0435\u0440 \u043D\u0435 \u043F\u0440\u0435\u0434\u043E\u0441\u0442\u0430\u0432\u043B\u044F\u0435\u0442 \u0444\u0430\u0439\u043B\u044B ".wasm" \u0441 \u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u044B\u043C \u0442\u0438\u043F\u043E\u043C MIME.
    \u0415\u0441\u043B\u0438 \u0432\u044B \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440 \u0441\u0435\u0440\u0432\u0435\u0440\u0430, \u043E\u0431\u0440\u0430\u0442\u0438\u0442\u0435\u0441\u044C \u0437\u0430 \u043F\u043E\u043C\u043E\u0449\u044C\u044E \u043A \u0432\u0438\u043A\u0438 Ruffle.
error-invalid-swf =
    Ruffle \u043D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0431\u0440\u0430\u0431\u043E\u0442\u0430\u0442\u044C \u0437\u0430\u043F\u0440\u0430\u0448\u0438\u0432\u0430\u0435\u043C\u044B\u0439 \u0444\u0430\u0439\u043B.
    \u0412\u0435\u0440\u043E\u044F\u0442\u043D\u0435\u0435 \u0432\u0441\u0435\u0433\u043E, \u0434\u0430\u043D\u043D\u044B\u0439 SWF \u043F\u043E\u0432\u0440\u0435\u0436\u0434\u0451\u043D \u0438\u043B\u0438 \u043D\u0435 \u044F\u0432\u043B\u044F\u0435\u0442\u0441\u044F \u0442\u0430\u043A\u043E\u0432\u044B\u043C.
error-swf-fetch =
    Ruffle \u043D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C SWF-\u0444\u0430\u0439\u043B Flash.
    \u0412\u0435\u0440\u043E\u044F\u0442\u043D\u0435\u0435 \u0432\u0441\u0435\u0433\u043E, \u0444\u0430\u0439\u043B \u0431\u043E\u043B\u044C\u0448\u0435 \u043D\u0435 \u0441\u0443\u0449\u0435\u0441\u0442\u0432\u0443\u0435\u0442, \u043F\u043E\u044D\u0442\u043E\u043C\u0443 Ruffle \u043D\u0435\u0447\u0435\u0433\u043E \u0437\u0430\u0433\u0440\u0443\u0436\u0430\u0442\u044C.
    \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0441\u0432\u044F\u0437\u0430\u0442\u044C\u0441\u044F \u0441 \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440\u043E\u043C \u0441\u0430\u0439\u0442\u0430 \u0434\u043B\u044F \u043F\u043E\u043B\u0443\u0447\u0435\u043D\u0438\u044F \u043F\u043E\u043C\u043E\u0449\u0438.
error-swf-cors =
    Ruffle \u043D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C SWF-\u0444\u0430\u0439\u043B Flash.
    \u0421\u043A\u043E\u0440\u0435\u0435 \u0432\u0441\u0435\u0433\u043E, \u0434\u043E\u0441\u0442\u0443\u043F \u043A \u0444\u0430\u0439\u043B\u0443 \u0431\u044B\u043B \u0437\u0430\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u043D \u043F\u043E\u043B\u0438\u0442\u0438\u043A\u043E\u0439 CORS.
    \u0415\u0441\u043B\u0438 \u0432\u044B \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440 \u0441\u0435\u0440\u0432\u0435\u0440\u0430, \u043E\u0431\u0440\u0430\u0442\u0438\u0442\u0435\u0441\u044C \u0437\u0430 \u043F\u043E\u043C\u043E\u0449\u044C\u044E \u043A \u0432\u0438\u043A\u0438 Ruffle.
error-wasm-cors =
    Ruffle \u043D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u043D\u0435\u043E\u0431\u0445\u043E\u0434\u0438\u043C\u044B\u0439 \u043A\u043E\u043C\u043F\u043E\u043D\u0435\u043D\u0442 \u0444\u0430\u0439\u043B\u0430 ".wasm".
    \u0421\u043A\u043E\u0440\u0435\u0435 \u0432\u0441\u0435\u0433\u043E, \u0434\u043E\u0441\u0442\u0443\u043F \u043A \u0444\u0430\u0439\u043B\u0443 \u0431\u044B\u043B \u0437\u0430\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u043D \u043F\u043E\u043B\u0438\u0442\u0438\u043A\u043E\u0439 CORS.
    \u0415\u0441\u043B\u0438 \u0432\u044B \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440 \u0441\u0435\u0440\u0432\u0435\u0440\u0430, \u043E\u0431\u0440\u0430\u0442\u0438\u0442\u0435\u0441\u044C \u0437\u0430 \u043F\u043E\u043C\u043E\u0449\u044C\u044E \u043A \u0432\u0438\u043A\u0438 Ruffle.
error-wasm-invalid =
    Ruffle \u0441\u0442\u043E\u043B\u043A\u043D\u0443\u043B\u0441\u044F \u0441 \u0441\u0435\u0440\u044C\u0451\u0437\u043D\u043E\u0439 \u043F\u0440\u043E\u0431\u043B\u0435\u043C\u043E\u0439 \u0432\u043E \u0432\u0440\u0435\u043C\u044F \u0438\u043D\u0438\u0446\u0438\u0430\u043B\u0438\u0437\u0430\u0446\u0438\u0438.
    \u041F\u043E\u0445\u043E\u0436\u0435, \u0447\u0442\u043E \u043D\u0430 \u044D\u0442\u043E\u0439 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0435 \u043E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0443\u044E\u0442 \u0444\u0430\u0439\u043B\u044B \u0434\u043B\u044F \u0437\u0430\u043F\u0443\u0441\u043A\u0430 Ruffle \u0438\u043B\u0438 \u043E\u043D\u0438 \u043D\u0435\u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u044B.
    \u0415\u0441\u043B\u0438 \u0432\u044B \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440 \u0441\u0435\u0440\u0432\u0435\u0440\u0430, \u043E\u0431\u0440\u0430\u0442\u0438\u0442\u0435\u0441\u044C \u0437\u0430 \u043F\u043E\u043C\u043E\u0449\u044C\u044E \u043A \u0432\u0438\u043A\u0438 Ruffle.
error-wasm-download =
    Ruffle \u0441\u0442\u043E\u043B\u043A\u043D\u0443\u043B\u0441\u044F \u0441 \u0441\u0435\u0440\u044C\u0451\u0437\u043D\u043E\u0439 \u043F\u0440\u043E\u0431\u043B\u0435\u043C\u043E\u0439 \u0432\u043E \u0432\u0440\u0435\u043C\u044F \u0438\u043D\u0438\u0446\u0438\u0430\u043B\u0438\u0437\u0430\u0446\u0438\u0438.
    \u0427\u0430\u0449\u0435 \u0432\u0441\u0435\u0433\u043E \u044D\u0442\u0430 \u043F\u0440\u043E\u0431\u043B\u0435\u043C\u0430 \u0443\u0441\u0442\u0440\u0430\u043D\u044F\u0435\u0442\u0441\u044F \u0441\u0430\u043C\u0430 \u0441\u043E\u0431\u043E\u044E, \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u0432\u044B \u043C\u043E\u0436\u0435\u0442\u0435 \u043F\u0440\u043E\u0441\u0442\u043E \u043F\u0435\u0440\u0435\u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443.
    \u0415\u0441\u043B\u0438 \u043E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0430\u0435\u0442 \u043F\u043E\u044F\u0432\u043B\u044F\u0442\u044C\u0441\u044F, \u0441\u0432\u044F\u0436\u0438\u0442\u0435\u0441\u044C \u0441 \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440\u043E\u043C \u0441\u0430\u0439\u0442\u0430.
error-wasm-disabled-on-edge =
    Ruffle \u043D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u043D\u0435\u043E\u0431\u0445\u043E\u0434\u0438\u043C\u044B\u0439 \u043A\u043E\u043C\u043F\u043E\u043D\u0435\u043D\u0442 \u0444\u0430\u0439\u043B\u0430 ".wasm".
    \u0427\u0442\u043E\u0431\u044B \u0438\u0441\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u044D\u0442\u0443 \u043E\u0448\u0438\u0431\u043A\u0443, \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u043E\u0442\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0432 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430\u0445 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430 \u0434\u043E\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044C\u043D\u0443\u044E \u043A\u043E\u043D\u0444\u0438\u0434\u0435\u043D\u0446\u0438\u0430\u043B\u044C\u043D\u043E\u0441\u0442\u044C. \u042D\u0442\u043E \u043F\u043E\u0437\u0432\u043E\u043B\u0438\u0442 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0443 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u043D\u0435\u043E\u0431\u0445\u043E\u0434\u0438\u043C\u044B\u0435 WASM-\u0444\u0430\u0439\u043B\u044B.
    \u0415\u0441\u043B\u0438 \u043F\u0440\u043E\u0431\u043B\u0435\u043C\u0430 \u043E\u0441\u0442\u0430\u043B\u0430\u0441\u044C, \u0432\u0430\u043C \u043C\u043E\u0436\u0435\u0442 \u043F\u043E\u0442\u0440\u0435\u0431\u043E\u0432\u0430\u0442\u044C\u0441\u044F \u0434\u0440\u0443\u0433\u043E\u0439 \u0431\u0440\u0430\u0443\u0437\u0435\u0440.
error-wasm-unsupported-browser =
    \u0412\u0430\u0448 \u0431\u0440\u0430\u0443\u0437\u0435\u0440 \u043D\u0435 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u0442 \u0440\u0430\u0441\u0448\u0438\u0440\u0435\u043D\u0438\u044F WebAssembly, \u043D\u0435\u043E\u0431\u0445\u043E\u0434\u0438\u043C\u044B\u0435 \u0434\u043B\u044F \u0437\u0430\u043F\u0443\u0441\u043A\u0430 Ruffle.
    \u041F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430, \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0438\u0442\u0435\u0441\u044C \u043D\u0430 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u043C\u044B\u0439 \u0431\u0440\u0430\u0443\u0437\u0435\u0440.
    \u0421\u043F\u0438\u0441\u043E\u043A \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u043C\u044B\u0445 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u043E\u0432 \u0432\u044B \u043C\u043E\u0436\u0435\u0442\u0435 \u043D\u0430\u0439\u0442\u0438 \u0432 \u0412\u0438\u043A\u0438.
error-javascript-conflict =
    Ruffle \u0441\u0442\u043E\u043B\u043A\u043D\u0443\u043B\u0441\u044F \u0441 \u0441\u0435\u0440\u044C\u0451\u0437\u043D\u043E\u0439 \u043F\u0440\u043E\u0431\u043B\u0435\u043C\u043E\u0439 \u0432\u043E \u0432\u0440\u0435\u043C\u044F \u0438\u043D\u0438\u0446\u0438\u0430\u043B\u0438\u0437\u0430\u0446\u0438\u0438.
    \u041F\u043E\u0445\u043E\u0436\u0435, \u0447\u0442\u043E \u044D\u0442\u0430 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0435\u0442 \u043A\u043E\u043D\u0444\u043B\u0438\u043A\u0442\u0443\u044E\u0449\u0438\u0439 \u0441 Ruffle \u043A\u043E\u0434 JavaScript.
    \u0415\u0441\u043B\u0438 \u0432\u044B \u044F\u0432\u043B\u044F\u0435\u0442\u0435\u0441\u044C \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440\u043E\u043C \u0441\u0435\u0440\u0432\u0435\u0440\u0430, \u043C\u044B \u043F\u0440\u0435\u0434\u043B\u0430\u0433\u0430\u0435\u043C \u0432\u0430\u043C \u043F\u043E\u043F\u0440\u043E\u0431\u043E\u0432\u0430\u0442\u044C \u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u0444\u0430\u0439\u043B \u043D\u0430 \u043F\u0443\u0441\u0442\u043E\u0439 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0435.
error-javascript-conflict-outdated = \u0412\u044B \u0442\u0430\u043A\u0436\u0435 \u043C\u043E\u0436\u0435\u0442\u0435 \u043F\u043E\u043F\u0440\u043E\u0431\u043E\u0432\u0430\u0442\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u044E\u044E \u0432\u0435\u0440\u0441\u0438\u044E Ruffle, \u043A\u043E\u0442\u043E\u0440\u0430\u044F \u043C\u043E\u0436\u0435\u0442 \u043E\u0431\u043E\u0439\u0442\u0438 \u043F\u0440\u043E\u0431\u043B\u0435\u043C\u0443 (\u0442\u0435\u043A\u0443\u0449\u0430\u044F \u0432\u0435\u0440\u0441\u0438\u044F \u0443\u0441\u0442\u0430\u0440\u0435\u043B\u0430: { $buildDate }).
error-csp-conflict =
    Ruffle \u0441\u0442\u043E\u043B\u043A\u043D\u0443\u043B\u0441\u044F \u0441 \u0441\u0435\u0440\u044C\u0451\u0437\u043D\u043E\u0439 \u043F\u0440\u043E\u0431\u043B\u0435\u043C\u043E\u0439 \u0432\u043E \u0432\u0440\u0435\u043C\u044F \u0438\u043D\u0438\u0446\u0438\u0430\u043B\u0438\u0437\u0430\u0446\u0438\u0438.
    \u041F\u043E\u043B\u0438\u0442\u0438\u043A\u0430 \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u0438 \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u043C\u043E\u0433\u043E \u044D\u0442\u043E\u0433\u043E \u0432\u0435\u0431-\u0441\u0435\u0440\u0432\u0435\u0440\u0430 \u043D\u0435 \u043F\u043E\u0437\u0432\u043E\u043B\u044F\u0435\u0442 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u044C \u0442\u0440\u0435\u0431\u0443\u0435\u043C\u044B\u0435 \u043A\u043E\u043C\u043F\u043E\u043D\u0435\u043D\u0442\u044B \u0434\u043B\u044F \u0437\u0430\u043F\u0443\u0441\u043A\u0430 ".wasm".
    \u0415\u0441\u043B\u0438 \u0432\u044B \u044F\u0432\u043B\u044F\u0435\u0442\u0435\u0441\u044C \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440\u043E\u043C \u0441\u0435\u0440\u0432\u0435\u0440\u0430, \u043E\u0431\u0440\u0430\u0442\u0438\u0442\u0435\u0441\u044C \u0437\u0430 \u043F\u043E\u043C\u043E\u0449\u044C\u044E \u043A \u0432\u0438\u043A\u0438 Ruffle.
error-unknown =
    Ruffle \u0441\u0442\u043E\u043B\u043A\u043D\u0443\u043B\u0441\u044F \u0441 \u0441\u0435\u0440\u044C\u0451\u0437\u043D\u043E\u0439 \u043F\u0440\u043E\u0431\u043B\u0435\u043C\u043E\u0439 \u043F\u0440\u0438 \u043F\u043E\u043F\u044B\u0442\u043A\u0435 \u043E\u0442\u043E\u0431\u0440\u0430\u0437\u0438\u0442\u044C \u044D\u0442\u043E\u0442 Flash-\u043A\u043E\u043D\u0442\u0435\u043D\u0442.
    { $outdated ->
        [true] \u0415\u0441\u043B\u0438 \u0432\u044B \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440 \u0441\u0435\u0440\u0432\u0435\u0440\u0430, \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0431\u043E\u043B\u0435\u0435 \u043D\u043E\u0432\u0443\u044E \u0432\u0435\u0440\u0441\u0438\u044E Ruffle (\u0442\u0435\u043A\u0443\u0449\u0430\u044F \u0432\u0435\u0440\u0441\u0438\u044F \u0443\u0441\u0442\u0430\u0440\u0435\u043B\u0430: { $buildDate }).
       *[false] \u042D\u0442\u043E\u0433\u043E \u043D\u0435 \u0434\u043E\u043B\u0436\u043D\u043E \u043F\u0440\u043E\u0438\u0441\u0445\u043E\u0434\u0438\u0442\u044C, \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u043C\u044B \u0431\u0443\u0434\u0435\u043C \u043E\u0447\u0435\u043D\u044C \u043F\u0440\u0438\u0437\u043D\u0430\u0442\u0435\u043B\u044C\u043D\u044B, \u0435\u0441\u043B\u0438 \u0432\u044B \u0441\u043E\u043E\u0431\u0449\u0438\u0442\u0435 \u043D\u0430\u043C \u043E\u0431 \u043E\u0448\u0438\u0431\u043A\u0435!
    }
`,"save-manager.ftl":`save-delete-prompt = \u0423\u0434\u0430\u043B\u0438\u0442\u044C \u044D\u0442\u043E\u0442 \u0444\u0430\u0439\u043B \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F?
save-reload-prompt =
    \u0415\u0434\u0438\u043D\u0441\u0442\u0432\u0435\u043D\u043D\u044B\u0439 \u0441\u043F\u043E\u0441\u043E\u0431 { $action ->
        [delete] \u0443\u0434\u0430\u043B\u0438\u0442\u044C
       *[replace] \u0437\u0430\u043C\u0435\u043D\u0438\u0442\u044C
    } \u044D\u0442\u043E\u0442 \u0444\u0430\u0439\u043B \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F \u0431\u0435\u0437 \u043F\u043E\u0442\u0435\u043D\u0446\u0438\u0430\u043B\u044C\u043D\u043E\u0433\u043E \u043A\u043E\u043D\u0444\u043B\u0438\u043A\u0442\u0430 \u2013 \u043F\u0435\u0440\u0435\u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u0437\u0430\u043F\u0443\u0449\u0435\u043D\u043D\u044B\u0439 \u043A\u043E\u043D\u0442\u0435\u043D\u0442. \u0412\u0441\u0451 \u0440\u0430\u0432\u043D\u043E \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C?
save-download = \u0421\u043A\u0430\u0447\u0430\u0442\u044C
save-replace = \u0417\u0430\u043C\u0435\u043D\u0438\u0442\u044C
save-delete = \u0423\u0434\u0430\u043B\u0438\u0442\u044C
save-backup-all = \u0421\u043A\u0430\u0447\u0430\u0442\u044C \u0432\u0441\u0435 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F
`,"volume-controls.ftl":`volume-controls-mute = \u0411\u0435\u0437 \u0437\u0432\u0443\u043A\u0430
volume-controls-unmute = \u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A
`},"sk-SK":{"context_menu.ftl":`context-menu-download-swf = Stiahnu\u0165 SWF
context-menu-copy-debug-info = Skop\xEDrova\u0165 debug info
context-menu-open-save-manager = Otvori\u0165 spr\xE1vcu ulo\u017Een\xED
context-menu-about-ruffle =
    { $flavor ->
        [extension] O Ruffle roz\u0161\xEDren\xED ({ $version })
       *[other] O Ruffle ({ $version })
    }
context-menu-hide = Skry\u0165 menu
context-menu-exit-fullscreen = Ukon\u010Di\u0165 re\u017Eim celej obrazovky
context-menu-enter-fullscreen = Prejs\u0165 do re\u017Eimu celej obrazovky
context-menu-volume-controls = Ovl\xE1danie hlasitosti
`,"messages.ftl":`message-cant-embed =
    Ruffle nemohol spusti\u0165 Flash vlo\u017Een\xFD na tejto str\xE1nke.
    M\xF4\u017Eete sa pok\xFAsi\u0165 otvori\u0165 s\xFAbor na samostatnej karte, aby ste sa vyhli tomuto probl\xE9mu.
message-restored-from-bfcache =
    V\xE1\u0161 prehliada\u010D obnovil tento Flash obsah z predch\xE1dzaj\xFAcej rel\xE1cie.
    Ak chcete za\u010Da\u0165 znovu, op\xE4tovne na\u010D\xEDtajte str\xE1nku.
panic-title = Nie\u010Do sa pokazilo :(
more-info = Viac inform\xE1ci\xED
run-anyway = Spusti\u0165 aj tak
continue = Pokra\u010Dova\u0165
report-bug = Nahl\xE1si\u0165 chybu
update-ruffle = Aktualizova\u0165 Ruffle
ruffle-demo = Web Demo
ruffle-desktop = Desktopov\xE1 aplik\xE1cia
ruffle-wiki = Zobrazi\u0165 Ruffle Wiki
enable-hardware-acceleration = Zd\xE1 sa, \u017Ee hardv\xE9rov\xE1 akceler\xE1cia je vypnut\xE1. Aj ke\u010F Ruffle funguje spr\xE1vne, m\xF4\u017Ee by\u0165 neprimerane pomal\xFD. Ako povoli\u0165 hardv\xE9rov\xFA akceler\xE1ciu zist\xEDte na tomto odkaze:
enable-hardware-acceleration-link = \u010Cast\xE9 ot\xE1zky - Hardv\xE9rov\xE1 akceler\xE1cia Chrome
view-error-details = Zobrazi\u0165 podrobnosti o chybe
open-in-new-tab = Otvori\u0165 na novej karte
click-to-unmute = Kliknut\xEDm zapnete zvuk
clipboard-message-title = Kop\xEDrovanie a vkladanie v Ruffle
clipboard-message-description =
    { $variant ->
       *[unsupported] V\xE1\u0161 prehliada\u010D nepodporuje pln\xFD pr\xEDstup k schr\xE1nke,
        [access-denied] Pr\xEDstup k schr\xE1nke bol odmietnut\xFD,
    } ale namiesto toho m\xF4\u017Eete v\u017Edy pou\u017Ei\u0165 tieto skratky:
clipboard-message-copy = { " " } pre kop\xEDrovanie
clipboard-message-cut = { " " } pre vystrihovanie
clipboard-message-paste = { " " } pre vlo\u017Eenie
error-canvas-reload = Nie je mo\u017En\xE9 znova na\u010D\xEDta\u0165 pomocou vykres\u013Eova\u010Da pl\xE1tna, ke\u010F sa vykres\u013Eovanie pl\xE1tna u\u017E pou\u017E\xEDva.
error-file-protocol =
    Zd\xE1 sa, \u017Ee pou\u017E\xEDvate Ruffle na protokole "file:".
    To nie je mo\u017En\xE9, preto\u017Ee prehliada\u010De blokuj\xFA fungovanie mnoh\xFDch funkci\xED z bezpe\u010Dnostn\xFDch d\xF4vodov.
    Namiesto toho v\xE1m odpor\xFA\u010Dame nastavi\u0165 lok\xE1lny server alebo pou\u017Ei\u0165 web demo \u010Di desktopov\xFA aplik\xE1ciu.
error-javascript-config =
    Ruffle narazil na probl\xE9m v d\xF4sledku nespr\xE1vnej konfigur\xE1cie JavaScriptu.
    Ak ste spr\xE1vcom servera, odpor\xFA\u010Dame v\xE1m skontrolova\u0165 podrobnosti o chybe, aby ste zistili, ktor\xFD parameter je chybn\xFD.
    Pomoc m\xF4\u017Eete z\xEDska\u0165 aj na wiki Ruffle.
error-wasm-not-found =
    Ruffle sa nepodarilo na\u010D\xEDta\u0165 po\u017Eadovan\xFD komponent s\xFAboru \u201E.wasm\u201C.
    Ak ste spr\xE1vcom servera, skontrolujte, \u010Di bol s\xFAbor spr\xE1vne nahran\xFD.
    Ak probl\xE9m pretrv\xE1va, mo\u017Eno budete musie\u0165 pou\u017Ei\u0165 nastavenie \u201EpublicPath\u201C: pomoc n\xE1jdete na wiki Ruffle.
error-wasm-mime-type =
    Ruffle narazil na probl\xE9m pri pokuse o inicializ\xE1ciu.
    Tento webov\xFD server neposkytuje s\xFAbory \u201E.wasm\u201C so spr\xE1vnym typom MIME.
    Ak ste spr\xE1vcom servera, pomoc n\xE1jdete na Ruffle wiki.
error-invalid-swf =
    Ruffle nem\xF4\u017Ee spracova\u0165 po\u017Eadovan\xFD s\xFAbor.
    Najpravdepodobnej\u0161\xEDm d\xF4vodom je, \u017Ee po\u017Eadovan\xFD s\xFAbor nie je platn\xFDm s\xFAborom SWF.
error-swf-fetch =
    Ruffle sa nepodarilo na\u010D\xEDta\u0165 SWF s\xFAbor Flash.
    Najpravdepodobnej\u0161\xEDm d\xF4vodom je, \u017Ee s\xFAbor u\u017E neexistuje, tak\u017Ee Ruffle nem\xE1 \u010Do na\u010D\xEDta\u0165.
    Sk\xFAste po\u017Eiada\u0165 o pomoc spr\xE1vcu webovej lokality.
error-swf-cors =
    Ruffle sa nepodarilo na\u010D\xEDta\u0165 SWF s\xFAbor Flash.
    Pr\xEDstup k na\u010D\xEDtaniu bol pravdepodobne zablokovan\xFD politikou CORS.
    Ak ste spr\xE1vcom servera, pomoc n\xE1jdete na Ruffle wiki.
error-wasm-cors =
    Ruffle sa nepodarilo na\u010D\xEDta\u0165 po\u017Eadovan\xFD komponent s\xFAboru \u201E.wasm\u201C.
    Pr\xEDstup k na\u010D\xEDtaniu bol pravdepodobne zablokovan\xFD politikou CORS.
    Ak ste spr\xE1vcom servera, pomoc n\xE1jdete na Ruffle wiki.
error-wasm-invalid =
    Ruffle narazil na probl\xE9m pri pokuse o inicializ\xE1ciu.
    Zd\xE1 sa, \u017Ee na tejto str\xE1nke ch\xFDbaj\xFA alebo s\xFA neplatn\xE9 s\xFAbory na spustenie Ruffle.
    Ak ste spr\xE1vcom servera, pomoc n\xE1jdete na Ruffle wiki.
error-wasm-download =
    Ruffle narazil na probl\xE9m pri pokuse o inicializ\xE1ciu.
    Probl\xE9m sa m\xF4\u017Ee vyrie\u0161i\u0165 aj s\xE1m, tak\u017Ee m\xF4\u017Eete sk\xFAsi\u0165 str\xE1nku na\u010D\xEDta\u0165 znova.
    V opa\u010Dnom pr\xEDpade kontaktujte administr\xE1tora str\xE1nky.
error-wasm-disabled-on-edge =
    Ruffle sa nepodarilo na\u010D\xEDta\u0165 po\u017Eadovan\xFD komponent s\xFAboru \u201E.wasm\u201C.
    Ak chcete tento probl\xE9m vyrie\u0161i\u0165, sk\xFAste otvori\u0165 nastavenia prehliada\u010Da, kliknite na polo\u017Eku \u201EOchrana osobn\xFDch \xFAdajov, vyh\u013Ead\xE1vanie a slu\u017Eby\u201C, prejdite nadol a vypnite mo\u017Enos\u0165 \u201EZv\xFD\u0161te svoju bezpe\u010Dnos\u0165 na webe\u201C.
    V\xE1\u0161mu prehliada\u010Du to umo\u017En\xED na\u010D\xEDta\u0165 po\u017Eadovan\xE9 s\xFAbory \u201E.wasm\u201C.
    Ak probl\xE9m pretrv\xE1va, mo\u017Eno budete musie\u0165 pou\u017Ei\u0165 in\xFD prehliada\u010D.
error-wasm-unsupported-browser =
    Prehliada\u010D, ktor\xFD pou\u017E\xEDvate, nepodporuje roz\u0161\xEDrenie WebAssembly, ktor\xE9 Ruffle vy\u017Eaduje na spustenie.
    Prejdite na podporovan\xFD prehliada\u010D.
    Zoznam podporovan\xFDch prehliada\u010Dov n\xE1jdete na Wiki.
error-javascript-conflict =
    Ruffle narazil na probl\xE9m pri pokuse o inicializ\xE1ciu.
    Zd\xE1 sa, \u017Ee t\xE1to str\xE1nka pou\u017E\xEDva k\xF3d JavaScript, ktor\xFD je v konflikte s Ruffle.
    Ak ste spr\xE1vcom servera, odpor\xFA\u010Dame v\xE1m sk\xFAsi\u0165 na\u010D\xEDta\u0165 s\xFAbor na pr\xE1zdnu str\xE1nku.
error-javascript-conflict-outdated = M\xF4\u017Eete sa tie\u017E pok\xFAsi\u0165 nahra\u0165 nov\u0161iu verziu Ruffle, ktor\xE1 m\xF4\u017Ee dan\xFD probl\xE9m vyrie\u0161i\u0165 (aktu\xE1lny build je zastaran\xFD: { $buildDate }).
error-csp-conflict =
    Ruffle narazil na probl\xE9m pri pokuse o inicializ\xE1ciu.
    Z\xE1sady zabezpe\u010Denia obsahu tohto webov\xE9ho servera nepovo\u013Euj\xFA spustenie po\u017Eadovan\xE9ho komponentu \u201E.wasm\u201C.
    Ak ste spr\xE1vcom servera, pomoc n\xE1jdete na Ruffle wiki.
error-unknown =
    Ruffle narazil na probl\xE9m pri pokuse zobrazi\u0165 tento Flash obsah.
    { $outdated ->
         [true] Ak ste spr\xE1vcom servera, sk\xFAste nahra\u0165 nov\u0161iu verziu Ruffle (aktu\xE1lny build je zastaran\xFD: { $buildDate }).
        *[false] Toto by sa nemalo sta\u0165, tak\u017Ee by sme naozaj ocenili, keby ste mohli nahl\xE1si\u0165 chybu!
    }
`,"save-manager.ftl":`save-delete-prompt = Naozaj chcete odstr\xE1ni\u0165 tento s\xFAbor s ulo\u017Een\xFDmi poz\xEDciami?
save-reload-prompt =
    Jedin\xFD sp\xF4sob, ako { $action ->
         [delete] vymaza\u0165
        *[replace] nahradi\u0165
    } tento s\xFAbor s ulo\u017Een\xFDmi poz\xEDciami bez potenci\xE1lneho konfliktu je op\xE4tovn\xE9 na\u010D\xEDtanie tohto obsahu. Chcete napriek tomu pokra\u010Dova\u0165?
save-download = Stiahnu\u0165
save-replace = Nahradi\u0165
save-delete = Vymaza\u0165
save-backup-all = Stiahnu\u0165 v\u0161etky s\xFAbory s ulo\u017Een\xFDmi poz\xEDciami
`,"volume-controls.ftl":`volume-controls-mute = Stlmi\u0165
volume-controls-unmute = Zru\u0161i\u0165 stlmenie
`},"sl-SI":{"context_menu.ftl":`context-menu-download-swf = Prenesi SWF
context-menu-copy-debug-info = Kopiraj informacije o odpravljanju napak
context-menu-open-save-manager = Odpri upravitelja shranjevanja
context-menu-about-ruffle =
    { $flavor ->
        [extension] O raz\u0161iritvi Ruffle ({ $version })
       *[other] O Ruffle ({ $version })
    }
context-menu-hide = Skrij ta meni
context-menu-exit-fullscreen = Izhod iz celozaslonskega na\u010Dina
context-menu-enter-fullscreen = Vstopi v celozaslonski na\u010Din
context-menu-volume-controls = Nadzor glasnosti
`,"messages.ftl":`message-cant-embed =
    Ruffle ni mogel zagnati Flash vsebine, vgrajene v to stran.
    Lahko poskusite odpreti datoteko v lo\u010Denem zavihku, da se izognete tej te\u017Eavi.
message-restored-from-bfcache =
    Va\u0161 brskalnik je obnovil to Flash vsebino iz prej\u0161nje seje.
    Da bi za\u010Deli na novo, ponovno nalo\u017Eite stran.
panic-title = Nekaj je \u0161lo narobe :(
more-info = Ve\u010D informacij
run-anyway = Vseeno za\u017Eeni
continue = Nadaljuj
report-bug = Prijavi napako
update-ruffle = Posodobite Ruffle
ruffle-demo = Spletni demo
ruffle-desktop = Namizna aplikacija
ruffle-wiki = Oglejte si Ruffle Wiki
enable-hardware-acceleration = Zdi se, da je strojna pospe\u0161itev onemogo\u010Dena. Ruffle bo sicer deloval, vendar bo lahko zelo po\u010Dasen. Kako omogo\u010Diti strojno pospe\u0161itev, lahko izveste na spodnji povezavi:
enable-hardware-acceleration-link = Pogosta vpra\u0161anja \u2013 Pospe\u0161evanje strojne opreme v brskalniku Chrome
view-error-details = Poglej podrobnosti napake
open-in-new-tab = Odpri v novem zavihku
click-to-unmute = Kliknite za vklop zvoka
clipboard-message-title = Kopiranje in lepljenje v Ruffle
clipboard-message-description =
    { $variant ->
       *[unsupported] Va\u0161 brskalnik ne podpira polnega dostopa do odlo\u017Ei\u0161\u010Da,
        [access-denied] Dostop do odlo\u017Ei\u0161\u010Da je bil zavrnjen,
    } vendar lahko namesto tega vedno uporabite te bli\u017Enjice:
clipboard-message-copy = { " " } za kopiranje
clipboard-message-cut = { " " } za izrez
clipboard-message-paste = { " " } za lepljenje
error-canvas-reload = Ne morem ponovno nalo\u017Eiti z upodabljalnikom platna, \u010De je upodabljalnik platna \u017Ee v uporabi.
error-file-protocol =
    Zdi se, da uporabljate Ruffle na protokolu "file:".
    To ne deluje, ker brskalniki iz varnostnih razlogov blokirajo delovanje mnogih funkcij.
    Namesto tega vam priporo\u010Damo, da nastavite lokalni stre\u017Enik ali uporabite spletno demo ali namizno aplikacijo.
error-javascript-config =
    Ruffle je naletel na ve\u010Djo te\u017Eavo zaradi nepravilne konfiguracije JavaScript.
    \u010Ce ste skrbnik stre\u017Enika, vas prosimo, da preverite podrobnosti napake in ugotovite, kateri parameter je kriv.
    Za pomo\u010D lahko poi\u0161\u010Dete tudi wiki Ruffle.
error-wasm-not-found =
    Ruffle ni uspel nalo\u017Eiti potrebne datoteke ".wasm".
    \u010Ce ste skrbnik stre\u017Enika, preverite, ali je datoteka pravilno nalo\u017Eena.
    \u010Ce te\u017Eava \u0161e vedno obstaja, boste morda morali uporabiti nastavitev "publicPath": za pomo\u010D si oglejte wiki Ruffle.
error-wasm-mime-type =
    Ruffle je med poskusom inicializacije naletel na ve\u010Djo te\u017Eavo.
    Ta spletni stre\u017Enik ne servira datotek ".wasm" s pravilnim tipom MIME.
    \u010Ce ste skrbnik stre\u017Enika, poi\u0161\u010Dite pomo\u010D v Ruffle wiki.
error-invalid-swf =
    Ruffle ne more raz\u010Dleniti zahtevane datoteke.
    Najverjetnej\u0161i razlog je, da zahtevana datoteka ni veljavna datoteka SWF.
error-swf-fetch =
    Ruffle ni uspel nalo\u017Eiti datoteke Flash SWF.
    Najverjetnej\u0161i razlog je, da datoteka ne obstaja ve\u010D, zato Ruffle nima kaj nalo\u017Eiti.
    Za pomo\u010D se obrnite na skrbnika spletnega mesta.
error-swf-cors =
    Ruffle ni uspel nalo\u017Eiti datoteke Flash SWF.
    Dostop do prenosa je verjetno blokiran s politiko CORS.
    \u010Ce ste skrbnik stre\u017Enika, poi\u0161\u010Dite pomo\u010D v Ruffle wiki.
error-wasm-cors =
    Ruffle ni uspel nalo\u017Eiti potrebne datote\u010Dne komponente datoteke ".wasm\u201C.
    Dostop do prenosa je verjetno blokiran s politiko CORS.
    \u010Ce ste skrbnik stre\u017Enika, poi\u0161\u010Dite pomo\u010D v Ruffle wiki.
error-wasm-invalid =
    Ruffle je med poskusom inicializacije naletel na ve\u010Djo te\u017Eavo.
    Zdi se, da na tej strani manjkajo datoteke ali so datoteke za zagon Ruffle neveljavne.
    \u010Ce ste skrbnik stre\u017Enika, poi\u0161\u010Dite pomo\u010D v Ruffle wiki.
error-wasm-download =
    Ruffle je med poskusom inicializacije naletel na ve\u010Djo te\u017Eavo.
    Ta se pogosto re\u0161i sama, zato lahko poskusite ponovno nalo\u017Eiti stran.
    V nasprotnem primeru se obrnite na skrbnika spletnega mesta.
error-wasm-disabled-on-edge =
    Ruffle ni uspel nalo\u017Eiti potrebne datote\u010Dne komponente ".wasm".
    Da bi to popravili, odprite nastavitve brskalnika, kliknite "Zasebnost, iskanje in storitve", pomaknite se navzdol in izklopite "Izbolj\u0161ajte svojo varnost na spletu".
    Tako bo brskalnik lahko nalo\u017Eil potrebne datoteke ".wasm".
    \u010Ce te\u017Eava \u0161e vedno obstaja, boste morda morali uporabiti drug brskalnik.
error-wasm-unsupported-browser =
    Brskalnik, ki ga uporabljate, ne podpira raz\u0161iritev WebAssembly, ki jih Ruffle potrebuje za delovanje.
    Preklopite na podprt brskalnik.
    Seznam podprtih brskalnikov najdete na Wiki.
error-javascript-conflict =
    Ruffle je med poskusom inicializacije naletel na ve\u010Djo te\u017Eavo.
    Zdi se, da ta stran uporablja JavaScript kodo, ki je v nasprotju z Ruffle.
    \u010Ce ste skrbnik stre\u017Enika, vas prosimo, da poskusite nalo\u017Eiti datoteko na prazno stran.
error-javascript-conflict-outdated = Lahko poskusite nalo\u017Eiti novej\u0161o razli\u010Dico Ruffle, ki bo morda odpravila te\u017Eavo (trenutna razli\u010Dica je zastarela: { $buildDate }).
error-csp-conflict =
    Ruffle je med poskusom inicializacije naletel na ve\u010Djo te\u017Eavo.
    Varnostna politika vsebine tega spletnega stre\u017Enika ne dovoljuje izvajanja potrebne komponente ".wasm".
    \u010Ce ste skrbnik stre\u017Enika, poi\u0161\u010Dite pomo\u010D v Ruffle wiki.
error-url-invalid =
    Ruffle ni uspel nalo\u017Eiti datoteke Flash SWF.
    Najverjetnej\u0161i razlog je, da je bil Ruffleju posredovan neveljaven URL za datoteko SWF.
error-unknown =
    Ruffle je naletel na ve\u010Djo te\u017Eavo pri prikazovanju te vsebine Flash.
    { $outdated ->
        [true] \u010Ce ste skrbnik stre\u017Enika, poskusite nalo\u017Eiti novej\u0161o razli\u010Dico Ruffle (trenutna razli\u010Dica je zastarela: { $buildDate }).
       *[false] To se ne bi smelo zgoditi, zato bi bili zelo hvale\u017Eni, \u010De bi prijavili napako!
    }
`,"save-manager.ftl":`save-delete-prompt = Ali ste prepri\u010Dani, da \u017Eelite izbrisati to shranjeno datoteko?
save-reload-prompt =
    Edini na\u010Din, da { $action ->
        [delete] izbri\u0161ete
       *[replace] zamenjate
    } to shranjeno datoteko brez morebitnega konflikta, je, da ponovno nalo\u017Eite to vsebino. \u017Delite vseeno nadaljevati?
save-download = Prenesi
save-replace = Zamenjaj
save-delete = Izbri\u0161i
save-backup-all = Prenesi vse shranjene datoteke
`,"volume-controls.ftl":`volume-controls-mute = Uti\u0161aj
volume-controls-unmute = Vklopi zvok
`},"sr-CS":{"context_menu.ftl":`context-menu-download-swf = Preuzmite .swf datoteku
context-menu-copy-debug-info = Kopirajte informacije za otklanjanje gre\u0161aka
context-menu-open-save-manager = Otvori menad\u017Eer skladi\u0161ta
context-menu-about-ruffle =
    { $flavor ->
    [extension] O ekstenziji Ruffle ({ $version })
    *[other] O Ruffle ({ $version })
    }
context-menu-hide = Sakrij ovaj meni
context-menu-exit-fullscreen = Iza\u0111i iz re\u017Eima celog ekrana
context-menu-enter-fullscreen = Pre\u0111i na ceo ekran
context-menu-volume-controls = Kontrole ja\u010Dine zvuka
`,"messages.ftl":`message-cant-embed =
    Ruffle nije mogao da pokrene Fle\u0161 ugra\u0111en na ovoj stranici.
    Mo\u017Eete poku\u0161ati da otvorite datoteku u posebnoj kartici da biste izbegli ovaj problem.
message-restored-from-bfcache =
    Va\u0161 pregleda\u010D je vratio ovaj Fle\u0161 sadr\u017Eaj iz prethodne sesije.
    Molimo vas da ponovo u\u010Ditate stranicu za novi po\u010Detak.
panic-title = Ne\u0161to je po\u0161lo po zlu :(
more-info = Dodatne informacije
run-anyway = Ipak pokreni
continue = Nastavi
report-bug = Prijavi gre\u0161ku
update-ruffle = A\u017Eurirajte Ruffle
ruffle-demo = Veb demo
ruffle-desktop = Desktop aplikacija
ruffle-wiki = Pogledajte Ruffle Wiki
enable-hardware-acceleration = Izgleda da je hardversko ubrzanje onemogu\u0107eno. Iako Ruffle mo\u017Eda radi, mo\u017Ee biti veoma spor. Mo\u017Eete saznati kako da omogu\u0107ite hardversko ubrzanje prate\u0107i donju vezu:
enable-hardware-acceleration-link = \u010Cesta pitanja - Hardversko ubrzanje u Chrome-u
view-error-details = Prika\u017Ei detalje gre\u0161ke
open-in-new-tab = Otvori u novoj kartici
click-to-unmute = Kliknite da biste uklju\u010Dili zvuk
clipboard-message-title = Kopiranje i nalepljivanje u Ruffle-u
clipboard-message-description =
    { $variant ->
    *[unsupported] Va\u0161 pregleda\u010D ne podr\u017Eava potpun pristup me\u0111uspremniku,
    [access-denied] Pristup baferu je zabranjen,
    } ali uvek mo\u017Eete koristiti ove pre\u010Dice:
clipboard-message-copy = { " " } za kopiju
clipboard-message-cut = { " " } za se\u010Denje
clipboard-message-paste = { " " } za lepljenje
error-canvas-reload = Ne mo\u017Ee se ponovo u\u010Ditati renderer za platno kada je renderer za platno ve\u0107 u upotrebi.
error-file-protocol =
    Izgleda da koristite Ruffle na protokolu "file:".
    Ovo ne funkcioni\u0161e jer pregleda\u010Di blokiraju mnoge funkcije iz bezbednosnih razloga.
    Umesto toga, preporu\u010Dujemo pode\u0161avanje lokalnog servera ili kori\u0161\u0107enje veb demo verzije ili desktop aplikacije.
error-javascript-config =
    Ruffle je nai\u0161ao na ozbiljan problem zbog pogre\u0161ne konfiguracije JavaSkripta.
    Ako ste administrator servera, preporu\u010Dujemo vam da proverite detalje gre\u0161ke kako biste saznali koji parametar uzrokuje problem. Tako\u0111e mo\u017Eete da konsultujete Ruffleov viki za pomo\u0107.
error-wasm-not-found =
    Ruffle nije uspeo da u\u010Dita potrebnu komponentu datoteke ".wasm".
    Ako ste administrator servera, proverite da li je datoteka ispravno otpremljena.
    Ako problem i dalje postoji, mo\u017Eda \u0107ete morati da koristite pode\u0161avanje "publicPath": pogledajte Ruffleovu viki stranicu za pomo\u0107.
error-wasm-mime-type =
    Ruffle je nai\u0161ao na ozbiljan problem prilikom poku\u0161aja inicijalizacije.
    Ovaj veb server ne slu\u017Ei ".wasm" datoteke sa ispravnim MIME tipom.
    Ako ste administrator servera, obratite se Ruffleovom vikiju za pomo\u0107.
error-invalid-swf =
    Ruffle ne mo\u017Ee da analizira tra\u017Eenu datoteku.
    Najverovatniji razlog je taj \u0161to tra\u017Eena datoteka nije va\u017Ee\u0107i SWF.
error-swf-fetch =
    Ruffle nije uspeo da u\u010Dita Fle\u0161 SWF datoteku.
    Najverovatniji razlog je taj \u0161to datoteka vi\u0161e ne postoji, pa Ruffle nema \u0161ta da u\u010Dita.
    Poku\u0161ajte da kontaktirate administratora veb stranice za pomo\u0107.
error-swf-cors =
    Ruffle nije uspeo da u\u010Dita Fle\u0161 SWF datoteku.
    Pristup preuzimanju je verovatno blokiran CORS politikom.
    Ako ste administrator servera, pogledajte Ruffleovu viki stranicu za pomo\u0107.
error-wasm-cors =
    Ruffle nije uspeo da u\u010Dita potrebnu komponentu datoteke ".wasm".
    Pristup preuzimanju je verovatno blokiran CORS politikom.
    Ako ste administrator servera, pogledajte Ruffleovu viki stranicu za pomo\u0107.
error-wasm-invalid =
    Ruffle je nai\u0161ao na ozbiljan problem prilikom poku\u0161aja inicijalizacije.
    Izgleda da ovoj stranici nedostaju ili su neva\u017Ee\u0107e datoteke za pokretanje Rufflea.
    Ako ste administrator servera, pogledajte Ruffleov viki za pomo\u0107.
error-wasm-download =
    Ruffle je nai\u0161ao na ozbiljan problem prilikom poku\u0161aja inicijalizacije.
    Ovo se \u010Desto mo\u017Ee re\u0161iti jednostavnim ponovnim u\u010Ditavanjem stranice.
    U suprotnom, kontaktirajte administratora sajta.
error-wasm-disabled-on-edge =
    Ruffle nije uspeo da u\u010Dita potrebnu komponentnu datoteku ".wasm".
    Da biste re\u0161ili ovaj problem, poku\u0161ajte da otvorite pode\u0161avanja pregleda\u010Da, kliknete na "Privatnost, pretraga i usluge", pomerite se nadole i isklju\u010Dite "Pobolj\u0161aj bezbednost veba".
    Ovo \u0107e omogu\u0107iti va\u0161em pregleda\u010Du da u\u010Dita potrebne ".wasm" datoteke.
    Ako problem i dalje postoji, mo\u017Eda \u0107ete morati da koristite drugi pregleda\u010D.
error-wasm-unsupported-browser =
    Pregleda\u010D koji koristite ne podr\u017Eava WebAssembly ekstenzije potrebne za rad Ruffle-a.
    Molimo vas da pre\u0111ete na podr\u017Eani pregleda\u010D.
    Lista podr\u017Eanih pregleda\u010Da mo\u017Ee se na\u0107i na Viki stranici.
error-javascript-conflict =
    Ruffle je nai\u0161ao na ozbiljan problem prilikom poku\u0161aja inicijalizacije.
    Izgleda da ova stranica koristi JavaSkript kod koji je u sukobu sa Ruffleom.
    Ako ste administrator servera, pozivamo vas da poku\u0161ate da otpremite datoteku na praznu stranicu.
error-javascript-conflict-outdated = Tako\u0111e mo\u017Eete poku\u0161ati da otpremite noviju verziju programa Ruffle koja bi mogla da re\u0161i problem (trenutna verzija je zastarela: { $buildDate }).
error-csp-conflict =
    Ruffle je nai\u0161ao na ozbiljan problem prilikom poku\u0161aja inicijalizacije.
    Politike bezbednosti sadr\u017Eaja ovog veb servera ne dozvoljavaju pokretanje potrebne komponente ".wasm".
    Ako ste administrator servera, obratite se Ruffleovom vikiju za pomo\u0107.
error-unknown =
    Ruffle je nai\u0161ao na ozbiljan problem prilikom poku\u0161aja prikazivanja ovog Fle\u0161 sadr\u017Eaja.
    { $outdated ->
    [true] Ako ste administrator servera, poku\u0161ajte da otpremite noviju verziju Rufflea (trenutna verzija je zastarela: { $buildDate }).
    *[false] Ovo ne bi trebalo da se de\u0161ava, pa bismo vam bili veoma zahvalni ako biste prijavili gre\u0161ku!
    }
`,"save-manager.ftl":`save-delete-prompt = Da li ste sigurni da \u017Eelite da obri\u0161ete ovu datoteku za \u010Duvanje?
save-reload-prompt =
    Jedini na\u010Din da { $action ->
        [delete] obri\u0161ete
       *[replace] zamenite
    } ovu sa\u010Duvanu datoteku bez mogu\u0107ih konflikata jeste da ponovo u\u010Ditate ovaj sadr\u017Eaj. Da li \u017Eelite da ipak nastavite?
save-download = Preuzmite
save-replace = Zameni
save-delete = Obri\u0161i
save-backup-all = Preuzmi sve sa\u010Duvane datoteke
`,"volume-controls.ftl":`volume-controls-mute = Isklju\u010Di zvuk
volume-controls-unmute = Uklju\u010Di zvuk
`},"sr-SP":{"context_menu.ftl":`context-menu-download-swf = \u041F\u0440\u0435\u0443\u0437\u043C\u0438\u0442\u0435 .swf \u0434\u0430\u0442\u043E\u0442\u0435\u043A\u0443
context-menu-copy-debug-info = \u041A\u043E\u043F\u0438\u0440\u0430\u0458\u0442\u0435 \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u0458\u0435 \u0437\u0430 \u043E\u0442\u043A\u043B\u0430\u045A\u0430\u045A\u0435 \u0433\u0440\u0435\u0448\u0430\u043A\u0430
context-menu-open-save-manager = \u041E\u0442\u0432\u043E\u0440\u0438 \u043C\u0435\u043D\u0430\u045F\u0435\u0440 \u0441\u043A\u043B\u0430\u0434\u0438\u0448\u0442\u0430
context-menu-about-ruffle =
    { $flavor ->
    [extension] \u041E \u0435\u043A\u0441\u0442\u0435\u043D\u0437\u0438\u0458\u0438 Ruffle ({ $version })
    *[other] \u041E Ruffle ({ $version })
    }
context-menu-hide = \u0421\u0430\u043A\u0440\u0438\u0458 \u043E\u0432\u0430\u0458 \u043C\u0435\u043D\u0438
context-menu-exit-fullscreen = \u0418\u0437\u0430\u0452\u0438 \u0438\u0437 \u0440\u0435\u0436\u0438\u043C\u0430 \u0446\u0435\u043B\u043E\u0433 \u0435\u043A\u0440\u0430\u043D\u0430
context-menu-enter-fullscreen = \u041F\u0440\u0435\u0452\u0438 \u043D\u0430 \u0446\u0435\u043E \u0435\u043A\u0440\u0430\u043D
context-menu-volume-controls = \u041A\u043E\u043D\u0442\u0440\u043E\u043B\u0435 \u0458\u0430\u0447\u0438\u043D\u0435 \u0437\u0432\u0443\u043A\u0430
`,"messages.ftl":`message-cant-embed =
    Ruffle \u043D\u0438\u0458\u0435 \u043C\u043E\u0433\u0430\u043E \u0434\u0430 \u043F\u043E\u043A\u0440\u0435\u043D\u0435 \u0424\u043B\u0435\u0448 \u0443\u0433\u0440\u0430\u0452\u0435\u043D \u043D\u0430 \u043E\u0432\u043E\u0458 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0438.
    \u041C\u043E\u0436\u0435\u0442\u0435 \u043F\u043E\u043A\u0443\u0448\u0430\u0442\u0438 \u0434\u0430 \u043E\u0442\u0432\u043E\u0440\u0438\u0442\u0435 \u0434\u0430\u0442\u043E\u0442\u0435\u043A\u0443 \u0443 \u043F\u043E\u0441\u0435\u0431\u043D\u043E\u0458 \u043A\u0430\u0440\u0442\u0438\u0446\u0438 \u0434\u0430 \u0431\u0438\u0441\u0442\u0435 \u0438\u0437\u0431\u0435\u0433\u043B\u0438 \u043E\u0432\u0430\u0458 \u043F\u0440\u043E\u0431\u043B\u0435\u043C.
message-restored-from-bfcache =
    \u0412\u0430\u0448 \u043F\u0440\u0435\u0433\u043B\u0435\u0434\u0430\u0447 \u0458\u0435 \u0432\u0440\u0430\u0442\u0438\u043E \u043E\u0432\u0430\u0458 \u0424\u043B\u0435\u0448 \u0441\u0430\u0434\u0440\u0436\u0430\u0458 \u0438\u0437 \u043F\u0440\u0435\u0442\u0445\u043E\u0434\u043D\u0435 \u0441\u0435\u0441\u0438\u0458\u0435.
    \u041C\u043E\u043B\u0438\u043C\u043E \u0432\u0430\u0441 \u0434\u0430 \u043F\u043E\u043D\u043E\u0432\u043E \u0443\u0447\u0438\u0442\u0430\u0442\u0435 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 \u0437\u0430 \u043D\u043E\u0432\u0438 \u043F\u043E\u0447\u0435\u0442\u0430\u043A.
panic-title = \u041D\u0435\u0448\u0442\u043E \u0458\u0435 \u043F\u043E\u0448\u043B\u043E \u043F\u043E \u0437\u043B\u0443 :(
more-info = \u0414\u043E\u0434\u0430\u0442\u043D\u0435 \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u0458\u0435
run-anyway = \u0418\u043F\u0430\u043A \u043F\u043E\u043A\u0440\u0435\u043D\u0438
continue = \u041D\u0430\u0441\u0442\u0430\u0432\u0438
report-bug = \u041F\u0440\u0438\u0458\u0430\u0432\u0438 \u0433\u0440\u0435\u0448\u043A\u0443
update-ruffle = \u0410\u0436\u0443\u0440\u0438\u0440\u0430\u0458\u0442\u0435 Ruffle
ruffle-demo = \u0412\u0435\u0431 \u0434\u0435\u043C\u043E
ruffle-desktop = \u0414\u0435\u0441\u043A\u0442\u043E\u043F \u0430\u043F\u043B\u0438\u043A\u0430\u0446\u0438\u0458\u0430
ruffle-wiki = \u041F\u043E\u0433\u043B\u0435\u0434\u0430\u0458\u0442\u0435 Ruffle Wiki
enable-hardware-acceleration = \u0418\u0437\u0433\u043B\u0435\u0434\u0430 \u0434\u0430 \u0458\u0435 \u0445\u0430\u0440\u0434\u0432\u0435\u0440\u0441\u043A\u043E \u0443\u0431\u0440\u0437\u0430\u045A\u0435 \u043E\u043D\u0435\u043C\u043E\u0433\u0443\u045B\u0435\u043D\u043E. \u0418\u0430\u043A\u043E Ruffle \u043C\u043E\u0436\u0434\u0430 \u0440\u0430\u0434\u0438, \u043C\u043E\u0436\u0435 \u0431\u0438\u0442\u0438 \u0432\u0435\u043E\u043C\u0430 \u0441\u043F\u043E\u0440. \u041C\u043E\u0436\u0435\u0442\u0435 \u0441\u0430\u0437\u043D\u0430\u0442\u0438 \u043A\u0430\u043A\u043E \u0434\u0430 \u043E\u043C\u043E\u0433\u0443\u045B\u0438\u0442\u0435 \u0445\u0430\u0440\u0434\u0432\u0435\u0440\u0441\u043A\u043E \u0443\u0431\u0440\u0437\u0430\u045A\u0435 \u043F\u0440\u0430\u0442\u0435\u045B\u0438 \u0434\u043E\u045A\u0443 \u0432\u0435\u0437\u0443:
enable-hardware-acceleration-link = \u0427\u0435\u0441\u0442\u0430 \u043F\u0438\u0442\u0430\u045A\u0430 - \u0425\u0430\u0440\u0434\u0432\u0435\u0440\u0441\u043A\u043E \u0443\u0431\u0440\u0437\u0430\u045A\u0435 \u0443 Chrome-\u0443
view-error-details = \u041F\u0440\u0438\u043A\u0430\u0436\u0438 \u0434\u0435\u0442\u0430\u0459\u0435 \u0433\u0440\u0435\u0448\u043A\u0435
open-in-new-tab = \u041E\u0442\u0432\u043E\u0440\u0438 \u0443 \u043D\u043E\u0432\u043E\u0458 \u043A\u0430\u0440\u0442\u0438\u0446\u0438
click-to-unmute = \u041A\u043B\u0438\u043A\u043D\u0438\u0442\u0435 \u0434\u0430 \u0431\u0438\u0441\u0442\u0435 \u0443\u043A\u0459\u0443\u0447\u0438\u043B\u0438 \u0437\u0432\u0443\u043A
clipboard-message-title = \u041A\u043E\u043F\u0438\u0440\u0430\u045A\u0435 \u0438 \u043D\u0430\u043B\u0435\u043F\u0459\u0438\u0432\u0430\u045A\u0435 \u0443 Ruffle-\u0443
clipboard-message-description =
    { $variant ->
    *[unsupported] \u0412\u0430\u0448 \u043F\u0440\u0435\u0433\u043B\u0435\u0434\u0430\u0447 \u043D\u0435 \u043F\u043E\u0434\u0440\u0436\u0430\u0432\u0430 \u043F\u043E\u0442\u043F\u0443\u043D \u043F\u0440\u0438\u0441\u0442\u0443\u043F \u043C\u0435\u0452\u0443\u0441\u043F\u0440\u0435\u043C\u043D\u0438\u043A\u0443,
    [access-denied] \u041F\u0440\u0438\u0441\u0442\u0443\u043F \u0431\u0430\u0444\u0435\u0440\u0443 \u0458\u0435 \u0437\u0430\u0431\u0440\u0430\u045A\u0435\u043D,
    } \u0430\u043B\u0438 \u0443\u0432\u0435\u043A \u043C\u043E\u0436\u0435\u0442\u0435 \u043A\u043E\u0440\u0438\u0441\u0442\u0438\u0442\u0438 \u043E\u0432\u0435 \u043F\u0440\u0435\u0447\u0438\u0446\u0435:
clipboard-message-copy = { " " } \u0437\u0430 \u043A\u043E\u043F\u0438\u0458\u0443
clipboard-message-cut = { " " } \u0437\u0430 \u0441\u0435\u0447\u0435\u045A\u0435
clipboard-message-paste = { " " } \u0437\u0430 \u043B\u0435\u043F\u0459\u0435\u045A\u0435
error-canvas-reload = \u041D\u0435 \u043C\u043E\u0436\u0435 \u0441\u0435 \u043F\u043E\u043D\u043E\u0432\u043E \u0443\u0447\u0438\u0442\u0430\u0442\u0438 \u0440\u0435\u043D\u0434\u0435\u0440\u0435\u0440 \u0437\u0430 \u043F\u043B\u0430\u0442\u043D\u043E \u043A\u0430\u0434\u0430 \u0458\u0435 \u0440\u0435\u043D\u0434\u0435\u0440\u0435\u0440 \u0437\u0430 \u043F\u043B\u0430\u0442\u043D\u043E \u0432\u0435\u045B \u0443 \u0443\u043F\u043E\u0442\u0440\u0435\u0431\u0438.
error-file-protocol =
    \u0418\u0437\u0433\u043B\u0435\u0434\u0430 \u0434\u0430 \u043A\u043E\u0440\u0438\u0441\u0442\u0438\u0442\u0435 Ruffle \u043D\u0430 \u043F\u0440\u043E\u0442\u043E\u043A\u043E\u043B\u0443 "file:".
    \u041E\u0432\u043E \u043D\u0435 \u0444\u0443\u043D\u043A\u0446\u0438\u043E\u043D\u0438\u0448\u0435 \u0458\u0435\u0440 \u043F\u0440\u0435\u0433\u043B\u0435\u0434\u0430\u0447\u0438 \u0431\u043B\u043E\u043A\u0438\u0440\u0430\u0458\u0443 \u043C\u043D\u043E\u0433\u0435 \u0444\u0443\u043D\u043A\u0446\u0438\u0458\u0435 \u0438\u0437 \u0431\u0435\u0437\u0431\u0435\u0434\u043D\u043E\u0441\u043D\u0438\u0445 \u0440\u0430\u0437\u043B\u043E\u0433\u0430.
    \u0423\u043C\u0435\u0441\u0442\u043E \u0442\u043E\u0433\u0430, \u043F\u0440\u0435\u043F\u043E\u0440\u0443\u0447\u0443\u0458\u0435\u043C\u043E \u043F\u043E\u0434\u0435\u0448\u0430\u0432\u0430\u045A\u0435 \u043B\u043E\u043A\u0430\u043B\u043D\u043E\u0433 \u0441\u0435\u0440\u0432\u0435\u0440\u0430 \u0438\u043B\u0438 \u043A\u043E\u0440\u0438\u0448\u045B\u0435\u045A\u0435 \u0432\u0435\u0431 \u0434\u0435\u043C\u043E \u0432\u0435\u0440\u0437\u0438\u0458\u0435 \u0438\u043B\u0438 \u0434\u0435\u0441\u043A\u0442\u043E\u043F \u0430\u043F\u043B\u0438\u043A\u0430\u0446\u0438\u0458\u0435.
error-javascript-config =
    Ruffle \u0458\u0435 \u043D\u0430\u0438\u0448\u0430\u043E \u043D\u0430 \u043E\u0437\u0431\u0438\u0459\u0430\u043D \u043F\u0440\u043E\u0431\u043B\u0435\u043C \u0437\u0431\u043E\u0433 \u043F\u043E\u0433\u0440\u0435\u0448\u043D\u0435 \u043A\u043E\u043D\u0444\u0438\u0433\u0443\u0440\u0430\u0446\u0438\u0458\u0435 \u0408\u0430\u0432\u0430\u0421\u043A\u0440\u0438\u043F\u0442\u0430.
    \u0410\u043A\u043E \u0441\u0442\u0435 \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440 \u0441\u0435\u0440\u0432\u0435\u0440\u0430, \u043F\u0440\u0435\u043F\u043E\u0440\u0443\u0447\u0443\u0458\u0435\u043C\u043E \u0432\u0430\u043C \u0434\u0430 \u043F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u0435 \u0434\u0435\u0442\u0430\u0459\u0435 \u0433\u0440\u0435\u0448\u043A\u0435 \u043A\u0430\u043A\u043E \u0431\u0438\u0441\u0442\u0435 \u0441\u0430\u0437\u043D\u0430\u043B\u0438 \u043A\u043E\u0458\u0438 \u043F\u0430\u0440\u0430\u043C\u0435\u0442\u0430\u0440 \u0443\u0437\u0440\u043E\u043A\u0443\u0458\u0435 \u043F\u0440\u043E\u0431\u043B\u0435\u043C. \u0422\u0430\u043A\u043E\u0452\u0435 \u043C\u043E\u0436\u0435\u0442\u0435 \u0434\u0430 \u043A\u043E\u043D\u0441\u0443\u043B\u0442\u0443\u0458\u0435\u0442\u0435 Ruffle\u043E\u0432 \u0432\u0438\u043A\u0438 \u0437\u0430 \u043F\u043E\u043C\u043E\u045B.
error-wasm-not-found =
    Ruffle \u043D\u0438\u0458\u0435 \u0443\u0441\u043F\u0435\u043E \u0434\u0430 \u0443\u0447\u0438\u0442\u0430 \u043F\u043E\u0442\u0440\u0435\u0431\u043D\u0443 \u043A\u043E\u043C\u043F\u043E\u043D\u0435\u043D\u0442\u0443 \u0434\u0430\u0442\u043E\u0442\u0435\u043A\u0435 ".wasm".
    \u0410\u043A\u043E \u0441\u0442\u0435 \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440 \u0441\u0435\u0440\u0432\u0435\u0440\u0430, \u043F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u0435 \u0434\u0430 \u043B\u0438 \u0458\u0435 \u0434\u0430\u0442\u043E\u0442\u0435\u043A\u0430 \u0438\u0441\u043F\u0440\u0430\u0432\u043D\u043E \u043E\u0442\u043F\u0440\u0435\u043C\u0459\u0435\u043D\u0430.
    \u0410\u043A\u043E \u043F\u0440\u043E\u0431\u043B\u0435\u043C \u0438 \u0434\u0430\u0459\u0435 \u043F\u043E\u0441\u0442\u043E\u0458\u0438, \u043C\u043E\u0436\u0434\u0430 \u045B\u0435\u0442\u0435 \u043C\u043E\u0440\u0430\u0442\u0438 \u0434\u0430 \u043A\u043E\u0440\u0438\u0441\u0442\u0438\u0442\u0435 \u043F\u043E\u0434\u0435\u0448\u0430\u0432\u0430\u045A\u0435 "publicPath": \u043F\u043E\u0433\u043B\u0435\u0434\u0430\u0458\u0442\u0435 Ruffle\u043E\u0432\u0443 \u0432\u0438\u043A\u0438 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 \u0437\u0430 \u043F\u043E\u043C\u043E\u045B.
error-wasm-mime-type =
    Ruffle \u0458\u0435 \u043D\u0430\u0438\u0448\u0430\u043E \u043D\u0430 \u043E\u0437\u0431\u0438\u0459\u0430\u043D \u043F\u0440\u043E\u0431\u043B\u0435\u043C \u043F\u0440\u0438\u043B\u0438\u043A\u043E\u043C \u043F\u043E\u043A\u0443\u0448\u0430\u0458\u0430 \u0438\u043D\u0438\u0446\u0438\u0458\u0430\u043B\u0438\u0437\u0430\u0446\u0438\u0458\u0435.
    \u041E\u0432\u0430\u0458 \u0432\u0435\u0431 \u0441\u0435\u0440\u0432\u0435\u0440 \u043D\u0435 \u0441\u043B\u0443\u0436\u0438 ".wasm" \u0434\u0430\u0442\u043E\u0442\u0435\u043A\u0435 \u0441\u0430 \u0438\u0441\u043F\u0440\u0430\u0432\u043D\u0438\u043C MIME \u0442\u0438\u043F\u043E\u043C.
    \u0410\u043A\u043E \u0441\u0442\u0435 \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440 \u0441\u0435\u0440\u0432\u0435\u0440\u0430, \u043E\u0431\u0440\u0430\u0442\u0438\u0442\u0435 \u0441\u0435 Ruffle\u043E\u0432\u043E\u043C \u0432\u0438\u043A\u0438\u0458\u0443 \u0437\u0430 \u043F\u043E\u043C\u043E\u045B.
error-invalid-swf =
    Ruffle \u043D\u0435 \u043C\u043E\u0436\u0435 \u0434\u0430 \u0430\u043D\u0430\u043B\u0438\u0437\u0438\u0440\u0430 \u0442\u0440\u0430\u0436\u0435\u043D\u0443 \u0434\u0430\u0442\u043E\u0442\u0435\u043A\u0443.
    \u041D\u0430\u0458\u0432\u0435\u0440\u043E\u0432\u0430\u0442\u043D\u0438\u0458\u0438 \u0440\u0430\u0437\u043B\u043E\u0433 \u0458\u0435 \u0442\u0430\u0458 \u0448\u0442\u043E \u0442\u0440\u0430\u0436\u0435\u043D\u0430 \u0434\u0430\u0442\u043E\u0442\u0435\u043A\u0430 \u043D\u0438\u0458\u0435 \u0432\u0430\u0436\u0435\u045B\u0438 SWF.
error-swf-fetch =
    Ruffle \u043D\u0438\u0458\u0435 \u0443\u0441\u043F\u0435\u043E \u0434\u0430 \u0443\u0447\u0438\u0442\u0430 \u0424\u043B\u0435\u0448 SWF \u0434\u0430\u0442\u043E\u0442\u0435\u043A\u0443.
    \u041D\u0430\u0458\u0432\u0435\u0440\u043E\u0432\u0430\u0442\u043D\u0438\u0458\u0438 \u0440\u0430\u0437\u043B\u043E\u0433 \u0458\u0435 \u0442\u0430\u0458 \u0448\u0442\u043E \u0434\u0430\u0442\u043E\u0442\u0435\u043A\u0430 \u0432\u0438\u0448\u0435 \u043D\u0435 \u043F\u043E\u0441\u0442\u043E\u0458\u0438, \u043F\u0430 Ruffle \u043D\u0435\u043C\u0430 \u0448\u0442\u0430 \u0434\u0430 \u0443\u0447\u0438\u0442\u0430.
    \u041F\u043E\u043A\u0443\u0448\u0430\u0458\u0442\u0435 \u0434\u0430 \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u0438\u0440\u0430\u0442\u0435 \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440\u0430 \u0432\u0435\u0431 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0435 \u0437\u0430 \u043F\u043E\u043C\u043E\u045B.
error-swf-cors =
    Ruffle \u043D\u0438\u0458\u0435 \u0443\u0441\u043F\u0435\u043E \u0434\u0430 \u0443\u0447\u0438\u0442\u0430 \u0424\u043B\u0435\u0448 SWF \u0434\u0430\u0442\u043E\u0442\u0435\u043A\u0443.
    \u041F\u0440\u0438\u0441\u0442\u0443\u043F \u043F\u0440\u0435\u0443\u0437\u0438\u043C\u0430\u045A\u0443 \u0458\u0435 \u0432\u0435\u0440\u043E\u0432\u0430\u0442\u043D\u043E \u0431\u043B\u043E\u043A\u0438\u0440\u0430\u043D CORS \u043F\u043E\u043B\u0438\u0442\u0438\u043A\u043E\u043C.
    \u0410\u043A\u043E \u0441\u0442\u0435 \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440 \u0441\u0435\u0440\u0432\u0435\u0440\u0430, \u043F\u043E\u0433\u043B\u0435\u0434\u0430\u0458\u0442\u0435 Ruffle\u043E\u0432\u0443 \u0432\u0438\u043A\u0438 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 \u0437\u0430 \u043F\u043E\u043C\u043E\u045B.
error-wasm-cors =
    Ruffle \u043D\u0438\u0458\u0435 \u0443\u0441\u043F\u0435\u043E \u0434\u0430 \u0443\u0447\u0438\u0442\u0430 \u043F\u043E\u0442\u0440\u0435\u0431\u043D\u0443 \u043A\u043E\u043C\u043F\u043E\u043D\u0435\u043D\u0442\u0443 \u0434\u0430\u0442\u043E\u0442\u0435\u043A\u0435 ".wasm".
    \u041F\u0440\u0438\u0441\u0442\u0443\u043F \u043F\u0440\u0435\u0443\u0437\u0438\u043C\u0430\u045A\u0443 \u0458\u0435 \u0432\u0435\u0440\u043E\u0432\u0430\u0442\u043D\u043E \u0431\u043B\u043E\u043A\u0438\u0440\u0430\u043D CORS \u043F\u043E\u043B\u0438\u0442\u0438\u043A\u043E\u043C.
    \u0410\u043A\u043E \u0441\u0442\u0435 \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440 \u0441\u0435\u0440\u0432\u0435\u0440\u0430, \u043F\u043E\u0433\u043B\u0435\u0434\u0430\u0458\u0442\u0435 Ruffle\u043E\u0432\u0443 \u0432\u0438\u043A\u0438 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 \u0437\u0430 \u043F\u043E\u043C\u043E\u045B.
error-wasm-invalid =
    Ruffle \u0458\u0435 \u043D\u0430\u0438\u0448\u0430\u043E \u043D\u0430 \u043E\u0437\u0431\u0438\u0459\u0430\u043D \u043F\u0440\u043E\u0431\u043B\u0435\u043C \u043F\u0440\u0438\u043B\u0438\u043A\u043E\u043C \u043F\u043E\u043A\u0443\u0448\u0430\u0458\u0430 \u0438\u043D\u0438\u0446\u0438\u0458\u0430\u043B\u0438\u0437\u0430\u0446\u0438\u0458\u0435.
    \u0418\u0437\u0433\u043B\u0435\u0434\u0430 \u0434\u0430 \u043E\u0432\u043E\u0458 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0438 \u043D\u0435\u0434\u043E\u0441\u0442\u0430\u0458\u0443 \u0438\u043B\u0438 \u0441\u0443 \u043D\u0435\u0432\u0430\u0436\u0435\u045B\u0435 \u0434\u0430\u0442\u043E\u0442\u0435\u043A\u0435 \u0437\u0430 \u043F\u043E\u043A\u0440\u0435\u0442\u0430\u045A\u0435 Ruffle\u0430.
    \u0410\u043A\u043E \u0441\u0442\u0435 \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440 \u0441\u0435\u0440\u0432\u0435\u0440\u0430, \u043F\u043E\u0433\u043B\u0435\u0434\u0430\u0458\u0442\u0435 Ruffle\u043E\u0432 \u0432\u0438\u043A\u0438 \u0437\u0430 \u043F\u043E\u043C\u043E\u045B.
error-wasm-download =
    Ruffle \u0458\u0435 \u043D\u0430\u0438\u0448\u0430\u043E \u043D\u0430 \u043E\u0437\u0431\u0438\u0459\u0430\u043D \u043F\u0440\u043E\u0431\u043B\u0435\u043C \u043F\u0440\u0438\u043B\u0438\u043A\u043E\u043C \u043F\u043E\u043A\u0443\u0448\u0430\u0458\u0430 \u0438\u043D\u0438\u0446\u0438\u0458\u0430\u043B\u0438\u0437\u0430\u0446\u0438\u0458\u0435.
    \u041E\u0432\u043E \u0441\u0435 \u0447\u0435\u0441\u0442\u043E \u043C\u043E\u0436\u0435 \u0440\u0435\u0448\u0438\u0442\u0438 \u0458\u0435\u0434\u043D\u043E\u0441\u0442\u0430\u0432\u043D\u0438\u043C \u043F\u043E\u043D\u043E\u0432\u043D\u0438\u043C \u0443\u0447\u0438\u0442\u0430\u0432\u0430\u045A\u0435\u043C \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0435.
    \u0423 \u0441\u0443\u043F\u0440\u043E\u0442\u043D\u043E\u043C, \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u0438\u0440\u0430\u0458\u0442\u0435 \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440\u0430 \u0441\u0430\u0458\u0442\u0430.
error-wasm-disabled-on-edge =
    Ruffle \u043D\u0438\u0458\u0435 \u0443\u0441\u043F\u0435\u043E \u0434\u0430 \u0443\u0447\u0438\u0442\u0430 \u043F\u043E\u0442\u0440\u0435\u0431\u043D\u0443 \u043A\u043E\u043C\u043F\u043E\u043D\u0435\u043D\u0442\u043D\u0443 \u0434\u0430\u0442\u043E\u0442\u0435\u043A\u0443 ".wasm".
    \u0414\u0430 \u0431\u0438\u0441\u0442\u0435 \u0440\u0435\u0448\u0438\u043B\u0438 \u043E\u0432\u0430\u0458 \u043F\u0440\u043E\u0431\u043B\u0435\u043C, \u043F\u043E\u043A\u0443\u0448\u0430\u0458\u0442\u0435 \u0434\u0430 \u043E\u0442\u0432\u043E\u0440\u0438\u0442\u0435 \u043F\u043E\u0434\u0435\u0448\u0430\u0432\u0430\u045A\u0430 \u043F\u0440\u0435\u0433\u043B\u0435\u0434\u0430\u0447\u0430, \u043A\u043B\u0438\u043A\u043D\u0435\u0442\u0435 \u043D\u0430 "\u041F\u0440\u0438\u0432\u0430\u0442\u043D\u043E\u0441\u0442, \u043F\u0440\u0435\u0442\u0440\u0430\u0433\u0430 \u0438 \u0443\u0441\u043B\u0443\u0433\u0435", \u043F\u043E\u043C\u0435\u0440\u0438\u0442\u0435 \u0441\u0435 \u043D\u0430\u0434\u043E\u043B\u0435 \u0438 \u0438\u0441\u043A\u0459\u0443\u0447\u0438\u0442\u0435 "\u041F\u043E\u0431\u043E\u0459\u0448\u0430\u0458 \u0431\u0435\u0437\u0431\u0435\u0434\u043D\u043E\u0441\u0442 \u0432\u0435\u0431\u0430".
    \u041E\u0432\u043E \u045B\u0435 \u043E\u043C\u043E\u0433\u0443\u045B\u0438\u0442\u0438 \u0432\u0430\u0448\u0435\u043C \u043F\u0440\u0435\u0433\u043B\u0435\u0434\u0430\u0447\u0443 \u0434\u0430 \u0443\u0447\u0438\u0442\u0430 \u043F\u043E\u0442\u0440\u0435\u0431\u043D\u0435 ".wasm" \u0434\u0430\u0442\u043E\u0442\u0435\u043A\u0435.
    \u0410\u043A\u043E \u043F\u0440\u043E\u0431\u043B\u0435\u043C \u0438 \u0434\u0430\u0459\u0435 \u043F\u043E\u0441\u0442\u043E\u0458\u0438, \u043C\u043E\u0436\u0434\u0430 \u045B\u0435\u0442\u0435 \u043C\u043E\u0440\u0430\u0442\u0438 \u0434\u0430 \u043A\u043E\u0440\u0438\u0441\u0442\u0438\u0442\u0435 \u0434\u0440\u0443\u0433\u0438 \u043F\u0440\u0435\u0433\u043B\u0435\u0434\u0430\u0447.
error-wasm-unsupported-browser =
    \u041F\u0440\u0435\u0433\u043B\u0435\u0434\u0430\u0447 \u043A\u043E\u0458\u0438 \u043A\u043E\u0440\u0438\u0441\u0442\u0438\u0442\u0435 \u043D\u0435 \u043F\u043E\u0434\u0440\u0436\u0430\u0432\u0430 WebAssembly \u0435\u043A\u0441\u0442\u0435\u043D\u0437\u0438\u0458\u0435 \u043F\u043E\u0442\u0440\u0435\u0431\u043D\u0435 \u0437\u0430 \u0440\u0430\u0434 Ruffle-\u0430.
    \u041C\u043E\u043B\u0438\u043C\u043E \u0432\u0430\u0441 \u0434\u0430 \u043F\u0440\u0435\u0452\u0435\u0442\u0435 \u043D\u0430 \u043F\u043E\u0434\u0440\u0436\u0430\u043D\u0438 \u043F\u0440\u0435\u0433\u043B\u0435\u0434\u0430\u0447.
    \u041B\u0438\u0441\u0442\u0430 \u043F\u043E\u0434\u0440\u0436\u0430\u043D\u0438\u0445 \u043F\u0440\u0435\u0433\u043B\u0435\u0434\u0430\u0447\u0430 \u043C\u043E\u0436\u0435 \u0441\u0435 \u043D\u0430\u045B\u0438 \u043D\u0430 \u0412\u0438\u043A\u0438 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0438.
error-javascript-conflict =
    Ruffle \u0458\u0435 \u043D\u0430\u0438\u0448\u0430\u043E \u043D\u0430 \u043E\u0437\u0431\u0438\u0459\u0430\u043D \u043F\u0440\u043E\u0431\u043B\u0435\u043C \u043F\u0440\u0438\u043B\u0438\u043A\u043E\u043C \u043F\u043E\u043A\u0443\u0448\u0430\u0458\u0430 \u0438\u043D\u0438\u0446\u0438\u0458\u0430\u043B\u0438\u0437\u0430\u0446\u0438\u0458\u0435.
    \u0418\u0437\u0433\u043B\u0435\u0434\u0430 \u0434\u0430 \u043E\u0432\u0430 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430 \u043A\u043E\u0440\u0438\u0441\u0442\u0438 \u0408\u0430\u0432\u0430\u0421\u043A\u0440\u0438\u043F\u0442 \u043A\u043E\u0434 \u043A\u043E\u0458\u0438 \u0458\u0435 \u0443 \u0441\u0443\u043A\u043E\u0431\u0443 \u0441\u0430 Ruffle\u043E\u043C.
    \u0410\u043A\u043E \u0441\u0442\u0435 \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440 \u0441\u0435\u0440\u0432\u0435\u0440\u0430, \u043F\u043E\u0437\u0438\u0432\u0430\u043C\u043E \u0432\u0430\u0441 \u0434\u0430 \u043F\u043E\u043A\u0443\u0448\u0430\u0442\u0435 \u0434\u0430 \u043E\u0442\u043F\u0440\u0435\u043C\u0438\u0442\u0435 \u0434\u0430\u0442\u043E\u0442\u0435\u043A\u0443 \u043D\u0430 \u043F\u0440\u0430\u0437\u043D\u0443 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443.
error-javascript-conflict-outdated = \u0422\u0430\u043A\u043E\u0452\u0435 \u043C\u043E\u0436\u0435\u0442\u0435 \u043F\u043E\u043A\u0443\u0448\u0430\u0442\u0438 \u0434\u0430 \u043E\u0442\u043F\u0440\u0435\u043C\u0438\u0442\u0435 \u043D\u043E\u0432\u0438\u0458\u0443 \u0432\u0435\u0440\u0437\u0438\u0458\u0443 \u043F\u0440\u043E\u0433\u0440\u0430\u043C\u0430 Ruffle \u043A\u043E\u0458\u0430 \u0431\u0438 \u043C\u043E\u0433\u043B\u0430 \u0434\u0430 \u0440\u0435\u0448\u0438 \u043F\u0440\u043E\u0431\u043B\u0435\u043C (\u0442\u0440\u0435\u043D\u0443\u0442\u043D\u0430 \u0432\u0435\u0440\u0437\u0438\u0458\u0430 \u0458\u0435 \u0437\u0430\u0441\u0442\u0430\u0440\u0435\u043B\u0430: { $buildDate }).
error-csp-conflict =
    Ruffle \u0458\u0435 \u043D\u0430\u0438\u0448\u0430\u043E \u043D\u0430 \u043E\u0437\u0431\u0438\u0459\u0430\u043D \u043F\u0440\u043E\u0431\u043B\u0435\u043C \u043F\u0440\u0438\u043B\u0438\u043A\u043E\u043C \u043F\u043E\u043A\u0443\u0448\u0430\u0458\u0430 \u0438\u043D\u0438\u0446\u0438\u0458\u0430\u043B\u0438\u0437\u0430\u0446\u0438\u0458\u0435.
    \u041F\u043E\u043B\u0438\u0442\u0438\u043A\u0435 \u0431\u0435\u0437\u0431\u0435\u0434\u043D\u043E\u0441\u0442\u0438 \u0441\u0430\u0434\u0440\u0436\u0430\u0458\u0430 \u043E\u0432\u043E\u0433 \u0432\u0435\u0431 \u0441\u0435\u0440\u0432\u0435\u0440\u0430 \u043D\u0435 \u0434\u043E\u0437\u0432\u043E\u0459\u0430\u0432\u0430\u0458\u0443 \u043F\u043E\u043A\u0440\u0435\u0442\u0430\u045A\u0435 \u043F\u043E\u0442\u0440\u0435\u0431\u043D\u0435 \u043A\u043E\u043C\u043F\u043E\u043D\u0435\u043D\u0442\u0435 ".wasm".
    \u0410\u043A\u043E \u0441\u0442\u0435 \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440 \u0441\u0435\u0440\u0432\u0435\u0440\u0430, \u043E\u0431\u0440\u0430\u0442\u0438\u0442\u0435 \u0441\u0435 Ruffle\u043E\u0432\u043E\u043C \u0432\u0438\u043A\u0438\u0458\u0443 \u0437\u0430 \u043F\u043E\u043C\u043E\u045B.
error-unknown =
    Ruffle \u0458\u0435 \u043D\u0430\u0438\u0448\u0430\u043E \u043D\u0430 \u043E\u0437\u0431\u0438\u0459\u0430\u043D \u043F\u0440\u043E\u0431\u043B\u0435\u043C \u043F\u0440\u0438\u043B\u0438\u043A\u043E\u043C \u043F\u043E\u043A\u0443\u0448\u0430\u0458\u0430 \u043F\u0440\u0438\u043A\u0430\u0437\u0438\u0432\u0430\u045A\u0430 \u043E\u0432\u043E\u0433 \u0424\u043B\u0435\u0448 \u0441\u0430\u0434\u0440\u0436\u0430\u0458\u0430.
    { $outdated ->
    [true] \u0410\u043A\u043E \u0441\u0442\u0435 \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u043E\u0440 \u0441\u0435\u0440\u0432\u0435\u0440\u0430, \u043F\u043E\u043A\u0443\u0448\u0430\u0458\u0442\u0435 \u0434\u0430 \u043E\u0442\u043F\u0440\u0435\u043C\u0438\u0442\u0435 \u043D\u043E\u0432\u0438\u0458\u0443 \u0432\u0435\u0440\u0437\u0438\u0458\u0443 Ruffle\u0430 (\u0442\u0440\u0435\u043D\u0443\u0442\u043D\u0430 \u0432\u0435\u0440\u0437\u0438\u0458\u0430 \u0458\u0435 \u0437\u0430\u0441\u0442\u0430\u0440\u0435\u043B\u0430: { $buildDate }).
    *[false] \u041E\u0432\u043E \u043D\u0435 \u0431\u0438 \u0442\u0440\u0435\u0431\u0430\u043B\u043E \u0434\u0430 \u0441\u0435 \u0434\u0435\u0448\u0430\u0432\u0430, \u043F\u0430 \u0431\u0438\u0441\u043C\u043E \u0432\u0430\u043C \u0431\u0438\u043B\u0438 \u0432\u0435\u043E\u043C\u0430 \u0437\u0430\u0445\u0432\u0430\u043B\u043D\u0438 \u0430\u043A\u043E \u0431\u0438\u0441\u0442\u0435 \u043F\u0440\u0438\u0458\u0430\u0432\u0438\u043B\u0438 \u0433\u0440\u0435\u0448\u043A\u0443!
    }
`,"save-manager.ftl":`save-delete-prompt = \u0414\u0430 \u043B\u0438 \u0441\u0442\u0435 \u0441\u0438\u0433\u0443\u0440\u043D\u0438 \u0434\u0430 \u0436\u0435\u043B\u0438\u0442\u0435 \u0434\u0430 \u043E\u0431\u0440\u0438\u0448\u0435\u0442\u0435 \u043E\u0432\u0443 \u0434\u0430\u0442\u043E\u0442\u0435\u043A\u0443 \u0437\u0430 \u0447\u0443\u0432\u0430\u045A\u0435?
save-reload-prompt =
    \u0408\u0435\u0434\u0438\u043D\u0438 \u043D\u0430\u0447\u0438\u043D \u0434\u0430 { $action ->
        [delete] \u043E\u0431\u0440\u0438\u0448\u0435\u0442\u0435
       *[replace] \u0437\u0430\u043C\u0435\u043D\u0438\u0442\u0435
    } \u043E\u0432\u0443 \u0441\u0430\u0447\u0443\u0432\u0430\u043D\u0443 \u0434\u0430\u0442\u043E\u0442\u0435\u043A\u0443 \u0431\u0435\u0437 \u043C\u043E\u0433\u0443\u045B\u0438\u0445 \u043A\u043E\u043D\u0444\u043B\u0438\u043A\u0430\u0442\u0430 \u0458\u0435\u0441\u0442\u0435 \u0434\u0430 \u043F\u043E\u043D\u043E\u0432\u043E \u0443\u0447\u0438\u0442\u0430\u0442\u0435 \u043E\u0432\u0430\u0458 \u0441\u0430\u0434\u0440\u0436\u0430\u0458. \u0414\u0430 \u043B\u0438 \u0436\u0435\u043B\u0438\u0442\u0435 \u0434\u0430 \u0438\u043F\u0430\u043A \u043D\u0430\u0441\u0442\u0430\u0432\u0438\u0442\u0435?
save-download = \u041F\u0440\u0435\u0443\u0437\u043C\u0438\u0442\u0435
save-replace = \u0417\u0430\u043C\u0435\u043D\u0438
save-delete = \u041E\u0431\u0440\u0438\u0448\u0438
save-backup-all = \u041F\u0440\u0435\u0443\u0437\u043C\u0438 \u0441\u0432\u0435 \u0441\u0430\u0447\u0443\u0432\u0430\u043D\u0435 \u0434\u0430\u0442\u043E\u0442\u0435\u043A\u0435
`,"volume-controls.ftl":`volume-controls-mute = \u0418\u0441\u043A\u0459\u0443\u0447\u0438 \u0437\u0432\u0443\u043A
volume-controls-unmute = \u0423\u043A\u0459\u0443\u0447\u0438 \u0437\u0432\u0443\u043A
`},"sv-SE":{"context_menu.ftl":`context-menu-download-swf = Ladda ned SWF-fil
context-menu-copy-debug-info = Kopiera fels\xF6kningsinformation
context-menu-open-save-manager = \xD6ppna sparfilshanteraren
context-menu-about-ruffle =
    { $flavor ->
        [extension] Om Ruffle-till\xE4gget ({ $version })
       *[other] Om Ruffle ({ $version })
    }
context-menu-hide = D\xF6lj den h\xE4r menyn
context-menu-exit-fullscreen = Avsluta helsk\xE4rm
context-menu-enter-fullscreen = Helsk\xE4rm
context-menu-volume-controls = Ljudkontroller
`,"messages.ftl":`message-cant-embed =
    Ruffle kunde inte k\xF6ra Flash-inneh\xE5llet som \xE4r inb\xE4ddat p\xE5 den h\xE4r sidan.
    Du kan f\xF6rs\xF6ka kringg\xE5 problemet genom att \xF6ppna filen p\xE5 en separat flik.
message-restored-from-bfcache =
    Din webbl\xE4sare \xE5terst\xE4llde detta Flash-inneh\xE5ll fr\xE5n en tidigare session.
    F\xF6r att b\xF6rja p\xE5 nytt, ladda om sidan.
panic-title = N\xE5got gick fel :(
more-info = Mer information
run-anyway = K\xF6r \xE4nd\xE5
continue = Forts\xE4tt
report-bug = Rapportera fel
update-ruffle = Uppdatera Ruffle
ruffle-demo = Webbdemo
ruffle-desktop = Skrivbordsprogram
ruffle-wiki = Visa Ruffles wiki
enable-hardware-acceleration = H\xE5rdvaruaccelerationen verkar vara avst\xE4ngd. Ruffle kan fortfarande fungera, men det kan g\xE5 mycket l\xE5ngsamt. F\xF6lj l\xE4nken nedan f\xF6r information om hur du aktiverar h\xE5rdvaruacceleration:
enable-hardware-acceleration-link = FAQ \u2013 h\xE5rdvaruacceleration i Chrome
view-error-details = Visa felinformation
open-in-new-tab = \xD6ppna i en ny flik
click-to-unmute = Klicka f\xF6r att sl\xE5 p\xE5 ljudet
clipboard-message-title = Kopiera och klistra in i Ruffle
clipboard-message-description =
    { $variant ->
       *[unsupported] Din webbl\xE4sare har inte fullst\xE4ndig \xE5tkomst till urklippet,
        [access-denied] Urklipps\xE5tkomst har nekats,
    } men du kan anv\xE4nda dessa kortkommandon ist\xE4llet:
clipboard-message-copy = { " " } f\xF6r att kopiera
clipboard-message-cut = { " " } f\xF6r att klippa ut
clipboard-message-paste = { " " } f\xF6r att klistra in
error-canvas-reload = Kan inte ladda om med canvas-renderaren n\xE4r den redan anv\xE4nds.
error-file-protocol =
    Det verkar som att du k\xF6r Ruffle via protokollet \u201Dfile:\u201D.
    Det fungerar inte eftersom webbl\xE4sare av s\xE4kerhetssk\xE4l blockerar m\xE5nga n\xF6dv\xE4ndiga funktioner.
    Konfigurera i st\xE4llet en lokal server eller anv\xE4nd webbdemon eller skrivbordsprogrammet.
error-javascript-config =
    Ruffle har st\xF6tt p\xE5 ett allvarligt problem p\xE5 grund av en felaktig JavaScript-konfiguration.
    Om du \xE4r serveradministrat\xF6r kan du kontrollera felinformationen f\xF6r att se vilken parameter som orsakar felet.
    Du kan \xE4ven f\xE5 hj\xE4lp i Ruffles wiki.
error-wasm-not-found =
    Ruffle kunde inte l\xE4sa in den n\xF6dv\xE4ndiga \u201D.wasm\u201D-filen.
    Om du \xE4r serveradministrat\xF6r b\xF6r du kontrollera att filen har laddats upp korrekt.
    Om problemet kvarst\xE5r kan du beh\xF6va anv\xE4nda inst\xE4llningen \u201DpublicPath\u201D. Mer information finns i Ruffles wiki.
error-wasm-mime-type =
    Ruffle har st\xF6tt p\xE5 ett allvarligt problem under initieringen.
    Webbservern levererar inte \u201D.wasm\u201D-filer med r\xE4tt MIME-typ.
    Om du \xE4r serveradministrat\xF6r finns mer information i Ruffles wiki.
error-invalid-swf =
    Ruffle kan inte tolka den beg\xE4rda filen.
    Den troligaste orsaken \xE4r att filen inte \xE4r en giltig SWF-fil.
error-swf-fetch =
    Ruffle kunde inte l\xE4sa in Flash-SWF-filen.
    Den troligaste orsaken \xE4r att filen inte l\xE4ngre finns och d\xE4rf\xF6r inte kan l\xE4sas in.
    Kontakta webbplatsens administrat\xF6r f\xF6r hj\xE4lp.
error-swf-cors =
    Ruffle kunde inte l\xE4sa in Flash-SWF-filen.
    H\xE4mtningen har troligen blockerats av CORS-policyn.
    Om du \xE4r serveradministrat\xF6r finns mer information i Ruffles wiki.
error-wasm-cors =
    Ruffle kunde inte l\xE4sa in den n\xF6dv\xE4ndiga \u201D.wasm\u201D-filen.
    H\xE4mtningen har troligen blockerats av CORS-policyn.
    Om du \xE4r serveradministrat\xF6r finns mer information i Ruffles wiki.
error-wasm-invalid =
    Ruffle har st\xF6tt p\xE5 ett allvarligt problem under initieringen.
    Sidan verkar sakna giltiga filer som kr\xE4vs f\xF6r att k\xF6ra Ruffle.
    Om du \xE4r serveradministrat\xF6r finns mer information i Ruffles wiki.
error-wasm-download =
    Ruffle har st\xF6tt p\xE5 ett stort fel under initieringen.
    Detta kan ofta l\xF6sas av sig sj\xE4lv s\xE5 du kan prova att ladda om sidan.
    Kontakta annars v\xE4nligen webbplatsens administrat\xF6r.
error-wasm-disabled-on-edge =
    Ruffle kunde inte l\xE4sa in den n\xF6dv\xE4ndiga \u201D.wasm\u201D-filen.
    F\xF6rs\xF6k \xE5tg\xE4rda problemet genom att \xF6ppna webbl\xE4sarens inst\xE4llningar, klicka p\xE5 \u201DSekretess, s\xF6kning och tj\xE4nster\u201D, rulla ned och st\xE4nga av \u201DF\xF6rb\xE4ttra s\xE4kerheten p\xE5 webben\u201D.
    D\xE5 kan webbl\xE4saren l\xE4sa in de n\xF6dv\xE4ndiga \u201D.wasm\u201D-filerna.
    Om problemet kvarst\xE5r kan du beh\xF6va anv\xE4nda en annan webbl\xE4sare.
error-wasm-unsupported-browser =
    Webbl\xE4saren st\xF6der inte de WebAssembly-till\xE4gg som kr\xE4vs f\xF6r att k\xF6ra Ruffle.
    Byt till en webbl\xE4sare som st\xF6ds.
    En lista \xF6ver kompatibla webbl\xE4sare finns i wikin.
error-javascript-conflict =
    Ruffle har st\xF6tt p\xE5 ett allvarligt problem under initieringen.
    Sidan verkar anv\xE4nda JavaScript-kod som st\xE5r i konflikt med Ruffle.
    Om du \xE4r serveradministrat\xF6r kan du f\xF6rs\xF6ka l\xE4sa in filen p\xE5 en tom sida.
error-javascript-conflict-outdated = Du kan ocks\xE5 f\xF6rs\xF6ka ladda upp en nyare version av Ruffle, vilket kan kringg\xE5 problemet (nuvarande version \xE4r utdaterad: { $buildDate }).
error-csp-conflict =
    Ruffle har st\xF6tt p\xE5 ett allvarligt problem under initieringen.
    Webbserverns inneh\xE5llss\xE4kerhetspolicy till\xE5ter inte att den n\xF6dv\xE4ndiga \u201D.wasm\u201D-komponenten k\xF6rs.
    Om du \xE4r serveradministrat\xF6r finns mer information i Ruffles wiki.
error-url-invalid =
    Ruffle kunde inte l\xE4sa in Flash-SWF-filen.
    Den troligaste orsaken \xE4r att Ruffle fick en ogiltig URL till SWF-filen.
error-unknown =
    Ruffle har st\xF6tt p\xE5 ett stort fel medan den f\xF6rs\xF6kte visa Flash-inneh\xE5llet.
    { $outdated ->
        [true] Om du \xE4r serveradministrat\xF6ren f\xF6rs\xF6k att ladda upp en nyare version av Ruffle (nuvarande version \xE4r utdaterad: { $buildDate }).
       *[false] Detta \xE4r inte t\xE4nkt att h\xE4nda s\xE5 vi skulle verkligen uppskatta om du kunde rapportera in en bugg!
    }
`,"save-manager.ftl":`save-delete-prompt = \xC4r du s\xE4ker p\xE5 att du vill radera sparfilen?
save-reload-prompt =
    Det enda s\xE4ttet att { $action ->
        [delete] radera
       *[replace] ers\xE4tta
    } denna sparfil utan potentiell konflikt \xE4r att ladda om inneh\xE5llet. Vill du forts\xE4tta \xE4nd\xE5?
save-download = Ladda ned
save-replace = Ers\xE4tt
save-delete = Ta bort
save-backup-all = Ladda ned alla sparfiler
`,"volume-controls.ftl":`volume-controls-mute = St\xE4ng av ljud
volume-controls-unmute = S\xE4tt p\xE5 ljud
`},"th-TH":{"context_menu.ftl":`context-menu-volume-controls = \u0E1B\u0E38\u0E48\u0E21\u0E23\u0E30\u0E14\u0E31\u0E1A\u0E40\u0E2A\u0E35\u0E22\u0E07
`,"messages.ftl":`ruffle-demo = \u0E40\u0E27\u0E47\u0E1A\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07
ruffle-wiki = \u0E14\u0E39\u0E27\u0E34\u0E01\u0E34 Ruffle
`,"save-manager.ftl":`save-delete-prompt = \u0E04\u0E38\u0E13\u0E41\u0E19\u0E48\u0E43\u0E08\u0E2B\u0E23\u0E37\u0E2D\u0E27\u0E48\u0E32\u0E08\u0E30\u0E25\u0E1A\u0E44\u0E1F\u0E25\u0E4C\u0E19\u0E35\u0E49?
`,"volume-controls.ftl":`volume-controls-mute = \u0E1B\u0E34\u0E14\u0E40\u0E2A\u0E35\u0E22\u0E07
volume-controls-unmute = \u0E43\u0E0A\u0E49\u0E40\u0E2A\u0E35\u0E22\u0E07
`},"tr-TR":{"context_menu.ftl":`context-menu-download-swf = .swf'i indir
context-menu-copy-debug-info = Hata ay\u0131klama bilgisini kopyala
context-menu-open-save-manager = Kay\u0131t y\xF6neticisini a\xE7
context-menu-about-ruffle =
    { $flavor ->
        [extension] Ruffle Uzant\u0131s\u0131 Hakk\u0131nda ({ $version })
       *[other] Ruffle Hakk\u0131nda ({ $version })
    }
context-menu-hide = Bu men\xFCy\xFC gizle
context-menu-exit-fullscreen = Tam ekrandan \xE7\u0131k
context-menu-enter-fullscreen = Tam ekran yap
context-menu-volume-controls = Ses kontrolleri
`,"messages.ftl":`message-cant-embed =
    Ruffle, bu sayfaya g\xF6m\xFCl\xFC Flash'\u0131 \xE7al\u0131\u015Ft\u0131ramad\u0131.
    Bu sorunu ortadan kald\u0131rmak i\xE7in dosyay\u0131 ayr\u0131 bir sekmede a\xE7may\u0131 deneyebilirsiniz.
message-restored-from-bfcache =
    Taray\u0131c\u0131n\u0131z bu Flash i\xE7eri\u011Fini \xF6nceki bir oturumdan geri y\xFCkledi.
    S\u0131f\u0131rdan ba\u015Flamak i\xE7in sayfay\u0131 yeniden y\xFCkleyin.
panic-title = Bir \u015Feyler yanl\u0131\u015F gitti :(
more-info = Daha fazla bilgi
run-anyway = Yine de \xE7al\u0131\u015Ft\u0131r
continue = Devam et
report-bug = Hata bildir
update-ruffle = Ruffle'\u0131 g\xFCncelle
ruffle-demo = A\u011F Demosu
ruffle-desktop = Masa\xFCst\xFC uygulamas\u0131
ruffle-wiki = Ruffle wiki'yi g\xF6r\xFCnt\xFCle
enable-hardware-acceleration = Donan\u0131m h\u0131zland\u0131rmas\u0131 etkin de\u011Fil gibi g\xF6r\xFCn\xFCyor. Ruffle \xE7al\u0131\u015Fabilir ancak \xE7ok yava\u015F olabilir. Donan\u0131m h\u0131zland\u0131rmas\u0131n\u0131 nas\u0131l etkinle\u015Ftirebilece\u011Finizi bu linkten \xF6\u011Frenebilirsiniz:
enable-hardware-acceleration-link = SSS - Chrome Donan\u0131m H\u0131zland\u0131rmas\u0131
view-error-details = Hata ayr\u0131nt\u0131lar\u0131n\u0131 g\xF6r\xFCnt\xFCle
open-in-new-tab = Yeni sekmede a\xE7
click-to-unmute = Sesi a\xE7mak i\xE7in t\u0131klay\u0131n
clipboard-message-title = Ruffle'da kopyalama ve yap\u0131\u015Ft\u0131rma
clipboard-message-description =
    { $variant ->
    *[unsupported] Taray\u0131c\u0131n\u0131z tam panoya eri\u015Fimi desteklemiyor,
    [access-denied] Pano eri\u015Fimi reddedildi,
    } ancak pano yerine her zaman bu k\u0131sayollar\u0131 kullanabilirsiniz:
clipboard-message-copy = { " " } kopyalamak i\xE7in
clipboard-message-cut = { " " } kesmek i\xE7in
clipboard-message-paste = { " " } yap\u0131\u015Ft\u0131rmak i\xE7in
error-canvas-reload = Tuval olu\u015Fturucusu kullan\u0131mda oldu\u011Funda tuval olu\u015Fturucusu ile yeniden y\xFCkleme yap\u0131lamaz.
error-file-protocol =
    G\xF6r\xFCn\xFC\u015Fe g\xF6re Ruffle'\u0131 "dosya:" protokol\xFCnde \xE7al\u0131\u015Ft\u0131r\u0131yorsunuz.
    Taray\u0131c\u0131lar g\xFCvenlik nedenleriyle bir\xE7ok \xF6zelli\u011Fin \xE7al\u0131\u015Fmas\u0131n\u0131 engelledi\u011Finden bu i\u015Fe yaramaz.
    Bunun yerine, sizi yerel bir sunucu kurmaya veya a\u011F\u0131n demosunu ya da masa\xFCst\xFC uygulamas\u0131n\u0131 kullanmaya davet ediyoruz.
error-javascript-config =
    Ruffle, yanl\u0131\u015F bir JavaScript yap\u0131land\u0131rmas\u0131 nedeniyle \xF6nemli bir sorunla kar\u015F\u0131la\u015Ft\u0131.
    Sunucu y\xF6neticisiyseniz, hangi parametrenin hatal\u0131 oldu\u011Funu bulmak i\xE7in sizi hata ayr\u0131nt\u0131lar\u0131n\u0131 kontrol etmeye davet ediyoruz.
    Yard\u0131m i\xE7in Ruffle wiki'sine de ba\u015Fvurabilirsiniz.
error-wasm-not-found =
    Ruffle gerekli ".wasm" dosya bile\u015Fenini y\xFCkleyemedi.
    Sunucu y\xF6neticisi iseniz, l\xFCtfen dosyan\u0131n do\u011Fru bir \u015Fekilde y\xFCklendi\u011Finden emin olun.
    Sorun devam ederse, "publicPath" ayar\u0131n\u0131 kullanman\u0131z gerekebilir: yard\u0131m i\xE7in l\xFCtfen Ruffle wiki'sine ba\u015Fvurun.
error-wasm-mime-type =
    Ruffle, ba\u015Flatmaya \xE7al\u0131\u015F\u0131rken \xF6nemli bir sorunla kar\u015F\u0131la\u015Ft\u0131.
    Bu web sunucusu, do\u011Fru MIME tipinde ".wasm" dosyalar\u0131 sunmuyor.
    Sunucu y\xF6neticisiyseniz, yard\u0131m i\xE7in l\xFCtfen Ruffle wiki'sine ba\u015Fvurun.
error-invalid-swf =
    Ruffle istenen dosyay\u0131 ayr\u0131\u015Ft\u0131ram\u0131yor.
    Bunun en olas\u0131 nedeni, istenen dosyan\u0131n ge\xE7erli bir SWF olmamas\u0131d\u0131r.
error-swf-fetch =
    Ruffle, Flash SWF dosyas\u0131n\u0131 y\xFCkleyemedi.
    Bunun en olas\u0131 nedeni, dosyan\u0131n art\u0131k mevcut olmamas\u0131 ve bu nedenle Ruffle'\u0131n y\xFCkleyece\u011Fi hi\xE7bir \u015Feyin olmamas\u0131d\u0131r.
    Yard\u0131m i\xE7in web sitesi y\xF6neticisiyle ileti\u015Fime ge\xE7meyi deneyin.
error-swf-cors =
    Ruffle, Flash SWF dosyas\u0131n\u0131 y\xFCkleyemedi.
    Getirme eri\u015Fimi muhtemelen CORS politikas\u0131 taraf\u0131ndan engellenmi\u015Ftir.
    Sunucu y\xF6neticisiyseniz, yard\u0131m i\xE7in l\xFCtfen Ruffle wiki'sine ba\u015Fvurun.
error-wasm-cors =
    Ruffle gerekli ".wasm" dosya bile\u015Fenini y\xFCkleyemedi.
    Getirme eri\u015Fimi muhtemelen CORS politikas\u0131 taraf\u0131ndan engellenmi\u015Ftir.
    Sunucu y\xF6neticisiyseniz, yard\u0131m i\xE7in l\xFCtfen Ruffle wiki'sine ba\u015Fvurun.
error-wasm-invalid =
    Ruffle, ba\u015Flatmaya \xE7al\u0131\u015F\u0131rken \xF6nemli bir sorunla kar\u015F\u0131la\u015Ft\u0131.
    G\xF6r\xFCn\xFC\u015Fe g\xF6re bu sayfada Ruffle'\u0131 \xE7al\u0131\u015Ft\u0131rmak i\xE7in eksik veya ge\xE7ersiz dosyalar var.
    Sunucu y\xF6neticisiyseniz, yard\u0131m i\xE7in l\xFCtfen Ruffle wiki'sine ba\u015Fvurun.
error-wasm-download =
    Ruffle, ba\u015Flatmaya \xE7al\u0131\u015F\u0131rken \xF6nemli bir sorunla kar\u015F\u0131la\u015Ft\u0131.
    Bu genellikle kendi kendine \xE7\xF6z\xFClebilir, bu nedenle sayfay\u0131 yeniden y\xFCklemeyi deneyebilirsiniz.
    Aksi takdirde, l\xFCtfen site y\xF6neticisiyle ileti\u015Fime ge\xE7in.
error-wasm-disabled-on-edge =
    Ruffle gerekli ".wasm" dosya bile\u015Fenini y\xFCkleyemedi.
    Bunu d\xFCzeltmek i\xE7in taray\u0131c\u0131n\u0131z\u0131n ayarlar\u0131n\u0131 a\xE7\u0131n, "Gizlilik, arama ve hizmetler"i t\u0131klay\u0131n, a\u015Fa\u011F\u0131 kayd\u0131r\u0131n ve "Web'de g\xFCvenli\u011Finizi art\u0131r\u0131n"\u0131 kapatmay\u0131 deneyin.
    Bu, taray\u0131c\u0131n\u0131z\u0131n gerekli ".wasm" dosyalar\u0131n\u0131 y\xFCklemesine izin verecektir.
    Sorun devam ederse, farkl\u0131 bir taray\u0131c\u0131 kullanman\u0131z gerekebilir.
error-wasm-unsupported-browser =
    Kulland\u0131\u011F\u0131n\u0131z taray\u0131c\u0131, Ruffle'\u0131n \xE7al\u0131\u015Fmas\u0131 i\xE7in gereken WebAssembly uzant\u0131lar\u0131n\u0131 desteklemiyor.
    L\xFCtfen desteklenen bir taray\u0131c\u0131ya ge\xE7in.
    Wiki'de desteklenen taray\u0131c\u0131lar\u0131n bir listesini bulabilirsiniz.
error-javascript-conflict =
    Ruffle, ba\u015Flatmaya \xE7al\u0131\u015F\u0131rken \xF6nemli bir sorunla kar\u015F\u0131la\u015Ft\u0131.
    G\xF6r\xFCn\xFC\u015Fe g\xF6re bu sayfa, Ruffle ile \xE7ak\u0131\u015Fan JavaScript kodu kullan\u0131yor.
    Sunucu y\xF6neticisiyseniz, sizi dosyay\u0131 bo\u015F bir sayfaya y\xFCklemeyi denemeye davet ediyoruz.
error-javascript-conflict-outdated = Ayr\u0131ca sorunu giderebilecek daha yeni bir Ruffle s\xFCr\xFCm\xFC y\xFCklemeyi de deneyebilirsiniz (mevcut yap\u0131m eskimi\u015F: { $buildDate }).
error-csp-conflict =
    Ruffle, ba\u015Flatmaya \xE7al\u0131\u015F\u0131rken \xF6nemli bir sorunla kar\u015F\u0131la\u015Ft\u0131.
    Bu web sunucusunun \u0130\xE7erik G\xFCvenli\u011Fi Politikas\u0131, gerekli ".wasm" bile\u015Feninin \xE7al\u0131\u015Fmas\u0131na izin vermiyor.
    Sunucu y\xF6neticisiyseniz, yard\u0131m i\xE7in l\xFCtfen Ruffle wiki'sine bak\u0131n.
error-url-invalid =
    Ruffle, Flash SWF dosyas\u0131n\u0131 y\xFCkleyemedi.
    Bunun en olas\u0131 nedeni, SWF dosyas\u0131 i\xE7in Ruffle'a ge\xE7ersiz bir URL iletilmi\u015F olmas\u0131d\u0131r.
error-unknown =
    Ruffle, bu Flash i\xE7eri\u011Fini g\xF6r\xFCnt\xFClemeye \xE7al\u0131\u015F\u0131rken \xF6nemli bir sorunla kar\u015F\u0131la\u015Ft\u0131.
    { $outdated ->
        [true] Sunucu y\xF6neticisiyseniz, l\xFCtfen Ruffle'\u0131n daha yeni bir s\xFCr\xFCm\xFCn\xFC y\xFCklemeyi deneyin (mevcut yap\u0131m eskimi\u015F: { $buildDate }).
       *[false] Bunun olmamas\u0131 gerekiyor, bu y\xFCzden bir hata bildirebilirseniz \xE7ok memnun oluruz!
    }
`,"save-manager.ftl":`save-delete-prompt = Bu kay\u0131t dosyas\u0131n\u0131 silmek istedi\u011Finize emin misiniz?
save-reload-prompt =
    Bu kaydetme dosyas\u0131n\u0131 potansiyel \xE7ak\u0131\u015Fma olmadan { $action ->
        [delete] silmenin
       *[replace] de\u011Fi\u015Ftirmenin
    } tek yolu, bu i\xE7eri\u011Fi yeniden y\xFCklemektir. Yine de devam etmek istiyor musunuz?
save-download = \u0130ndir
save-replace = De\u011Fi\u015Ftir
save-delete = Sil
save-backup-all = T\xFCm kay\u0131t dosyalar\u0131n\u0131 indir
`,"volume-controls.ftl":`volume-controls-mute = Sustur
volume-controls-unmute = Susturmay\u0131 kald\u0131r
`},"tt-RU":{"context_menu.ftl":`context-menu-download-swf = SWF \u0444\u0430\u0439\u043B\u043D\u044B \u0439\u04E9\u043A\u043B\u04D9\u04AF
context-menu-copy-debug-info = \u0414\u0435\u0431\u0430\u0433 \u043C\u04D9\u0433\u044A\u043B\u04AF\u043C\u0430\u0442\u044B\u043D \u043A\u04AF\u0447\u0435\u0440\u04AF
context-menu-open-save-manager = \u0421\u0430\u043A\u043B\u0430\u0443 \u043C\u0435\u043D\u0435\u0434\u0436\u0435\u0440\u044B\u043D \u0430\u0447\u0443
context-menu-about-ruffle =
    { $flavor ->
        [extension] Ruffle \u04E9\u0441\u0442\u04D9\u043C\u04D9\u0441\u0435 \u0442\u0443\u0440\u044B\u043D\u0434\u0430 ({ $version })
       *[other] Ruffle \u0442\u0443\u0440\u044B\u043D\u0434\u0430 ({ $version })
    }
context-menu-hide = \u0411\u0443 \u043C\u0435\u043D\u044E\u043D\u044B \u044F\u0448\u0435\u0440
context-menu-exit-fullscreen = \u0422\u0443\u043B\u044B \u044D\u043A\u0440\u0430\u043D\u043D\u0430\u043D \u0447\u044B\u0433\u0443
context-menu-enter-fullscreen = \u0422\u0443\u043B\u044B \u044D\u043A\u0440\u0430\u043D\u043D\u0430\u043D \u043A\u04AF\u0447\u04AF
context-menu-volume-controls = \u0422\u0430\u0432\u044B\u0448 \u043A\u04E9\u0439\u043B\u04D9\u04AF\u043B\u04D9\u0440\u0435
`,"messages.ftl":`panic-title = \u041D\u04D9\u0440\u0441\u04D9\u0434\u0435\u0440 \u0434\u04E9\u0440\u0435\u0441 \u044D\u0448\u043B\u04D9\u043C\u04D9\u0433\u04D9\u043D :(
more-info = \u0422\u0443\u043B\u044B\u0440\u0430\u043A
run-anyway = \u0411\u0430\u0440\u044B\u0431\u0435\u0440 \u044D\u0448\u043B\u04D9\u0442
continue = \u0414\u04D9\u0432\u0430\u043C \u0438\u0442\u04AF
report-bug = \u0425\u0430\u0442\u0430 \u0442\u0443\u0440\u044B\u043D\u0434\u0430 \u0445\u04D9\u0431\u04D9\u0440 \u0438\u0442\u04AF
open-in-new-tab = \u042F\u04A3\u0430 \u0441\u0430\u043B\u044B\u043D\u043C\u0430\u0434\u0430 \u0430\u0447\u0443
`,"save-manager.ftl":"","volume-controls.ftl":`volume-controls-mute = \u0422\u0430\u0432\u044B\u0448\u043D\u044B \u044F\u0431\u0443
volume-controls-unmute = \u0422\u0430\u0432\u044B\u0448\u043D\u044B \u0430\u0447\u0443
`},"uk-UA":{"context_menu.ftl":`context-menu-download-swf = \u0417\u0430\u0432\u0430\u043D\u0442\u0430\u0436\u0438\u0442\u0438 SWF
context-menu-copy-debug-info = \u041A\u043E\u043F\u0456\u044E\u0432\u0430\u0442\u0438 \u0456\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0456\u044E \u043F\u0440\u043E \u043D\u0430\u043B\u0430\u0433\u043E\u0434\u0436\u0435\u043D\u043D\u044F
context-menu-open-save-manager = \u0412\u0456\u0434\u043A\u0440\u0438\u0442\u0438 \u043C\u0435\u043D\u0435\u0434\u0436\u0435\u0440 \u0437\u0431\u0435\u0440\u0435\u0436\u0435\u043D\u043D\u044F
context-menu-about-ruffle =
    { $flavor ->
        [extension] \u041F\u0440\u043E \u0440\u043E\u0437\u0448\u0438\u0440\u0435\u043D\u043D\u044F Ruffle ({ $version })
       *[other] \u041F\u0440\u043E Ruffle ({ $version })
    }
context-menu-hide = \u041F\u0440\u0438\u0445\u043E\u0432\u0430\u0442\u0438 \u0446\u0435 \u043C\u0435\u043D\u044E
context-menu-exit-fullscreen = \u0412\u0438\u0439\u0442\u0438 \u0437 \u043F\u043E\u0432\u043D\u043E\u0435\u043A\u0440\u0430\u043D\u043D\u043E\u0433\u043E \u0440\u0435\u0436\u0438\u043C\u0443
context-menu-enter-fullscreen = \u041F\u0435\u0440\u0435\u0439\u0442\u0438 \u0432 \u043F\u043E\u0432\u043D\u043E\u0435\u043A\u0440\u0430\u043D\u043D\u0438\u0439 \u0440\u0435\u0436\u0438\u043C
context-menu-volume-controls = \u0415\u043B\u0435\u043C\u0435\u043D\u0442\u0438 \u043A\u0435\u0440\u0443\u0432\u0430\u043D\u043D\u044F \u0433\u0443\u0447\u043D\u0456\u0441\u0442\u044E
`,"messages.ftl":`message-cant-embed = Ruffle \u043D\u0435 \u0432\u0434\u0430\u043B\u043E\u0441\u044F \u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u0438 Flash, \u0432\u0431\u0443\u0434\u043E\u0432\u0430\u043D\u0438\u0439 \u0443 \u0446\u044E \u0441\u0442\u043E\u0440\u0456\u043D\u043A\u0443. \u0412\u0438 \u043C\u043E\u0436\u0435\u0442\u0435 \u0441\u043F\u0440\u043E\u0431\u0443\u0432\u0430\u0442\u0438 \u0432\u0456\u0434\u043A\u0440\u0438\u0442\u0438 \u0444\u0430\u0439\u043B \u0432 \u043E\u043A\u0440\u0435\u043C\u0456\u0439 \u0432\u043A\u043B\u0430\u0434\u0446\u0456, \u0449\u043E\u0431 \u0443\u043D\u0438\u043A\u043D\u0443\u0442\u0438 \u0446\u0456\u0454\u0457 \u043F\u0440\u043E\u0431\u043B\u0435\u043C\u0438.
message-restored-from-bfcache =
    \u0412\u0430\u0448 \u0431\u0440\u0430\u0443\u0437\u0435\u0440 \u0432\u0456\u0434\u043D\u043E\u0432\u0438\u0432 \u0446\u0435\u0439 Flash-\u0432\u043C\u0456\u0441\u0442 \u0456\u0437 \u043F\u043E\u043F\u0435\u0440\u0435\u0434\u043D\u044C\u043E\u0457 \u0441\u0435\u0441\u0456\u0457.
    \u0429\u043E\u0431 \u043F\u043E\u0447\u0430\u0442\u0438 \u0437\u0430\u043D\u043E\u0432\u043E, \u043E\u043D\u043E\u0432\u0456\u0442\u044C \u0441\u0442\u043E\u0440\u0456\u043D\u043A\u0443.
panic-title = \u0429\u043E\u0441\u044C \u043F\u0456\u0448\u043B\u043E \u043D\u0435 \u0442\u0430\u043A :(
more-info = \u0411\u0456\u043B\u044C\u0448\u0435 \u0456\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0456\u0457
run-anyway = \u0417\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u0438 \u0432\u0441\u0435 \u043E\u0434\u043D\u043E
continue = \u041F\u0440\u043E\u0434\u043E\u0432\u0436\u0438\u0442\u0438
report-bug = \u041F\u043E\u0432\u0456\u0434\u043E\u043C\u0438\u0442\u0438 \u043F\u0440\u043E \u043F\u043E\u043C\u0438\u043B\u043A\u0443
update-ruffle = \u041E\u043D\u043E\u0432\u0438\u0442\u0438 Ruffle
ruffle-demo = \u0412\u0435\u0431\u0434\u0435\u043C\u043E\u043D\u0441\u0442\u0440\u0430\u0446\u0456\u044F
ruffle-desktop = \u0417\u0430\u0441\u0442\u043E\u0441\u0443\u043D\u043E\u043A \u0440\u043E\u0431\u043E\u0447\u043E\u0433\u043E \u0441\u0442\u043E\u043B\u0443
ruffle-wiki = \u041F\u0435\u0440\u0435\u0433\u043B\u044F\u043D\u0443\u0442\u0438 Ruffle Wiki
enable-hardware-acceleration = \u0421\u0445\u043E\u0436\u0435, \u0430\u043F\u0430\u0440\u0430\u0442\u043D\u0435 \u043F\u0440\u0438\u0441\u043A\u043E\u0440\u0435\u043D\u043D\u044F \u0432\u0438\u043C\u043A\u043D\u0435\u043D\u043E. \u0425\u043E\u0447\u0430 Ruffle \u043C\u043E\u0436\u0435 \u043F\u0440\u0430\u0446\u044E\u0432\u0430\u0442\u0438, \u0446\u0435 \u043C\u043E\u0436\u0435 \u0431\u0443\u0442\u0438 \u0434\u0443\u0436\u0435 \u043F\u043E\u0432\u0456\u043B\u044C\u043D\u0438\u043C. \u0412\u0438 \u043C\u043E\u0436\u0435\u0442\u0435 \u0434\u0456\u0437\u043D\u0430\u0442\u0438\u0441\u044F, \u044F\u043A \u0443\u0432\u0456\u043C\u043A\u043D\u0443\u0442\u0438 \u0430\u043F\u0430\u0440\u0430\u0442\u043D\u0435 \u043F\u0440\u0438\u0441\u043A\u043E\u0440\u0435\u043D\u043D\u044F, \u043F\u0435\u0440\u0435\u0439\u0448\u043E\u0432\u0448\u0438 \u0437\u0430 \u043F\u043E\u0441\u0438\u043B\u0430\u043D\u043D\u044F\u043C \u043D\u0438\u0436\u0447\u0435:
enable-hardware-acceleration-link = FAQ - \u0410\u043F\u0430\u0440\u0430\u0442\u043D\u0435 \u043F\u0440\u0438\u0441\u043A\u043E\u0440\u0435\u043D\u043D\u044F Chrome
view-error-details = \u041F\u0435\u0440\u0435\u0433\u043B\u044F\u043D\u0443\u0442\u0438 \u0434\u0435\u0442\u0430\u043B\u0456 \u043F\u043E\u043C\u0438\u043B\u043A\u0438
open-in-new-tab = \u0412\u0456\u0434\u043A\u0440\u0438\u0442\u0438 \u0432 \u043D\u043E\u0432\u0456\u0439 \u0432\u043A\u043B\u0430\u0434\u0446\u0456
click-to-unmute = \u041D\u0430\u0442\u0438\u0441\u043D\u0456\u0442\u044C, \u0449\u043E\u0431 \u0443\u0432\u0456\u043C\u043A\u043D\u0443\u0442\u0438 \u0437\u0432\u0443\u043A
clipboard-message-title = \u041A\u043E\u043F\u0456\u044E\u0432\u0430\u043D\u043D\u044F \u0442\u0430 \u0432\u0441\u0442\u0430\u0432\u043B\u0435\u043D\u043D\u044F \u0432 Ruffle
clipboard-message-description =
    { $variant ->
       *[unsupported] \u0412\u0430\u0448 \u0431\u0440\u0430\u0443\u0437\u0435\u0440 \u043D\u0435 \u043F\u0456\u0434\u0442\u0440\u0438\u043C\u0443\u0454 \u043F\u043E\u0432\u043D\u0438\u0439 \u0434\u043E\u0441\u0442\u0443\u043F \u0434\u043E \u0431\u0443\u0444\u0435\u0440\u0430 \u043E\u0431\u043C\u0456\u043D\u0443,
        [access-denied] \u0423 \u0434\u043E\u0441\u0442\u0443\u043F\u0456 \u0434\u043E \u0431\u0443\u0444\u0435\u0440\u0430 \u043E\u0431\u043C\u0456\u043D\u0443 \u0432\u0456\u0434\u043C\u043E\u0432\u043B\u0435\u043D\u043E,
    } \u0430\u043B\u0435 \u0432\u0438 \u0437\u0430\u0432\u0436\u0434\u0438 \u043C\u043E\u0436\u0435\u0442\u0435 \u0441\u043A\u043E\u0440\u0438\u0441\u0442\u0430\u0442\u0438\u0441\u044F \u0446\u0438\u043C\u0438 \u044F\u0440\u043B\u0438\u043A\u0430\u043C\u0438:
clipboard-message-copy = { " " } \u0434\u043B\u044F \u043A\u043E\u043F\u0456\u044E\u0432\u0430\u043D\u043D\u044F
clipboard-message-cut = { " " } \u0434\u043B\u044F \u0432\u0438\u0440\u0456\u0437\u0430\u043D\u043D\u044F
clipboard-message-paste = { " " } \u0434\u043B\u044F \u0432\u0441\u0442\u0430\u0432\u043B\u0435\u043D\u043D\u044F
error-canvas-reload = \u041D\u0435\u043C\u043E\u0436\u043B\u0438\u0432\u043E \u043E\u043D\u043E\u0432\u0438\u0442\u0438 \u0437 Canvas \u0440\u0435\u043D\u0434\u0435\u0440\u0435\u0440\u043E\u043C, \u043A\u043E\u043B\u0438 Canvas \u0440\u0435\u043D\u0434\u0435\u0440\u0435\u0440 \u0432\u0436\u0435 \u0432\u0438\u043A\u043E\u0440\u0438\u0441\u0442\u043E\u0432\u0443\u0454\u0442\u044C\u0441\u044F.
error-file-protocol = \u0417\u0434\u0430\u0454\u0442\u044C\u0441\u044F, \u0432\u0438 \u0437\u0430\u043F\u0443\u0441\u043A\u0430\u0454\u0442\u0435 Ruffle \u0437\u0430 \u043F\u0440\u043E\u0442\u043E\u043A\u043E\u043B\u043E\u043C "file:". \u0426\u0435 \u043D\u0435 \u043F\u0440\u0430\u0446\u044E\u0454, \u043E\u0441\u043A\u0456\u043B\u044C\u043A\u0438 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0438 \u0431\u043B\u043E\u043A\u0443\u044E\u0442\u044C \u0440\u043E\u0431\u043E\u0442\u0443 \u0431\u0430\u0433\u0430\u0442\u044C\u043E\u0445 \u0444\u0443\u043D\u043A\u0446\u0456\u0439 \u0437 \u043C\u0456\u0440\u043A\u0443\u0432\u0430\u043D\u044C \u0431\u0435\u0437\u043F\u0435\u043A\u0438. \u0417\u0430\u043C\u0456\u0441\u0442\u044C \u0446\u044C\u043E\u0433\u043E \u043C\u0438 \u0437\u0430\u043F\u0440\u043E\u0448\u0443\u0454\u043C\u043E \u0432\u0430\u0441 \u043D\u0430\u043B\u0430\u0448\u0442\u0443\u0432\u0430\u0442\u0438 \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0435\u0440\u0432\u0435\u0440 \u0430\u0431\u043E \u0441\u043A\u043E\u0440\u0438\u0441\u0442\u0430\u0442\u0438\u0441\u044F \u0432\u0435\u0431\u0434\u0435\u043C\u043E\u043D\u0441\u0442\u0440\u0430\u0446\u0456\u0454\u044E \u0447\u0438 \u0437\u0430\u0441\u0442\u043E\u0441\u0443\u043D\u043A\u043E\u043C \u0440\u043E\u0431\u043E\u0447\u043E\u0433\u043E \u0441\u0442\u043E\u043B\u0443.
error-javascript-config = Ruffle \u0437\u0456\u0442\u043A\u043D\u0443\u0432\u0441\u044F \u0437 \u0441\u0435\u0440\u0439\u043E\u0437\u043D\u043E\u044E \u043F\u0440\u043E\u0431\u043B\u0435\u043C\u043E\u044E \u0447\u0435\u0440\u0435\u0437 \u043D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0443 \u043A\u043E\u043D\u0444\u0456\u0433\u0443\u0440\u0430\u0446\u0456\u044E JavaScript. \u042F\u043A\u0449\u043E \u0432\u0438 \u0430\u0434\u043C\u0456\u043D\u0456\u0441\u0442\u0440\u0430\u0442\u043E\u0440 \u0441\u0435\u0440\u0432\u0435\u0440\u0430, \u043C\u0438 \u043F\u0440\u043E\u043F\u043E\u043D\u0443\u0454\u043C\u043E \u0432\u0430\u043C \u043F\u0435\u0440\u0435\u0432\u0456\u0440\u0438\u0442\u0438 \u0434\u0435\u0442\u0430\u043B\u0456 \u043F\u043E\u043C\u0438\u043B\u043A\u0438, \u0449\u043E\u0431 \u0434\u0456\u0437\u043D\u0430\u0442\u0438\u0441\u044F, \u044F\u043A\u0438\u0439 \u043F\u0430\u0440\u0430\u043C\u0435\u0442\u0440 \u0454 \u043D\u0435\u0441\u043F\u0440\u0430\u0432\u043D\u0438\u043C. \u0412\u0438 \u0442\u0430\u043A\u043E\u0436 \u043C\u043E\u0436\u0435\u0442\u0435 \u0437\u0432\u0435\u0440\u043D\u0443\u0442\u0438\u0441\u044F \u0437\u0430 \u0434\u043E\u043F\u043E\u043C\u043E\u0433\u043E\u044E \u0434\u043E Ruffle Wiki.
error-wasm-not-found = Ruffle \u043D\u0435 \u0432\u0434\u0430\u043B\u043E\u0441\u044F \u0437\u0430\u0432\u0430\u043D\u0442\u0430\u0436\u0438\u0442\u0438 \u043D\u0435\u043E\u0431\u0445\u0456\u0434\u043D\u0438\u0439 \u0444\u0430\u0439\u043B\u043E\u0432\u0438\u0439 \u043A\u043E\u043C\u043F\u043E\u043D\u0435\u043D\u0442 ".wasm". \u042F\u043A\u0449\u043E \u0432\u0438 \u0430\u0434\u043C\u0456\u043D\u0456\u0441\u0442\u0440\u0430\u0442\u043E\u0440 \u0441\u0435\u0440\u0432\u0435\u0440\u0430, \u043F\u0435\u0440\u0435\u043A\u043E\u043D\u0430\u0439\u0442\u0435\u0441\u044F, \u0449\u043E \u0444\u0430\u0439\u043B \u0437\u0430\u0432\u0430\u043D\u0442\u0430\u0436\u0435\u043D\u043E \u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u043E. \u042F\u043A\u0449\u043E \u043F\u0440\u043E\u0431\u043B\u0435\u043C\u0430 \u043D\u0435 \u0437\u043D\u0438\u043A\u0430\u0454, \u043C\u043E\u0436\u043B\u0438\u0432\u043E, \u0432\u0430\u043C \u0437\u043D\u0430\u0434\u043E\u0431\u0438\u0442\u044C\u0441\u044F \u0441\u043A\u043E\u0440\u0438\u0441\u0442\u0430\u0442\u0438\u0441\u044F \u043D\u0430\u043B\u0430\u0448\u0442\u0443\u0432\u0430\u043D\u043D\u044F\u043C "publicPath": \u0431\u0443\u0434\u044C \u043B\u0430\u0441\u043A\u0430, \u0437\u0432\u0435\u0440\u043D\u0456\u0442\u044C\u0441\u044F \u0434\u043E Ruffle Wiki, \u0449\u043E\u0431 \u043E\u0442\u0440\u0438\u043C\u0430\u0442\u0438 \u0434\u043E\u043F\u043E\u043C\u043E\u0433\u0443.
error-wasm-mime-type = Ruffle \u0437\u0456\u0442\u043A\u043D\u0443\u0432\u0441\u044F \u0437 \u0441\u0435\u0440\u0439\u043E\u0437\u043D\u043E\u044E \u043F\u0440\u043E\u0431\u043B\u0435\u043C\u043E\u044E \u043F\u0456\u0434 \u0447\u0430\u0441 \u0441\u043F\u0440\u043E\u0431\u0438 \u0456\u043D\u0456\u0446\u0456\u0430\u043B\u0456\u0437\u0430\u0446\u0456\u0457. \u0426\u0435\u0439 \u0432\u0435\u0431\u0441\u0435\u0440\u0432\u0435\u0440 \u043D\u0435 \u043E\u0431\u0441\u043B\u0443\u0433\u043E\u0432\u0443\u0454 \u0444\u0430\u0439\u043B\u0438 ".wasm" \u0456\u0437 \u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0438\u043C \u0442\u0438\u043F\u043E\u043C MIME. \u042F\u043A\u0449\u043E \u0432\u0438 \u0430\u0434\u043C\u0456\u043D\u0456\u0441\u0442\u0440\u0430\u0442\u043E\u0440 \u0441\u0435\u0440\u0432\u0435\u0440\u0430, \u0437\u0432\u0435\u0440\u043D\u0456\u0442\u044C\u0441\u044F \u0434\u043E Ruffle Wiki, \u0449\u043E\u0431 \u043E\u0442\u0440\u0438\u043C\u0430\u0442\u0438 \u0434\u043E\u043F\u043E\u043C\u043E\u0433\u0443.
error-invalid-swf = Ruffle \u043D\u0435 \u043C\u043E\u0436\u0435 \u043F\u0440\u043E\u0430\u043D\u0430\u043B\u0456\u0437\u0443\u0432\u0430\u0442\u0438 \u0444\u0430\u0439\u043B \u0437\u0430\u043F\u0438\u0442\u0443. \u041D\u0430\u0439\u0456\u043C\u043E\u0432\u0456\u0440\u043D\u0456\u0448\u0430 \u043F\u0440\u0438\u0447\u0438\u043D\u0430 \u043F\u043E\u043B\u044F\u0433\u0430\u0454 \u0432 \u0442\u043E\u043C\u0443, \u0449\u043E \u0444\u0430\u0439\u043B \u0437\u0430\u043F\u0438\u0442\u0443 \u043D\u0435 \u0454 \u0434\u0456\u0439\u0441\u043D\u0438\u043C SWF.
error-swf-fetch = Ruffle \u043D\u0435 \u0432\u0434\u0430\u043B\u043E\u0441\u044F \u0437\u0430\u0432\u0430\u043D\u0442\u0430\u0436\u0438\u0442\u0438 \u0444\u0430\u0439\u043B Flash SWF. \u041D\u0430\u0439\u0456\u043C\u043E\u0432\u0456\u0440\u043D\u0456\u0448\u0430 \u043F\u0440\u0438\u0447\u0438\u043D\u0430 \u043F\u043E\u043B\u044F\u0433\u0430\u0454 \u0432 \u0442\u043E\u043C\u0443, \u0449\u043E \u0444\u0430\u0439\u043B \u0431\u0456\u043B\u044C\u0448\u0435 \u043D\u0435 \u0456\u0441\u043D\u0443\u0454, \u0442\u043E\u043C\u0443 Ruffle \u043D\u0435\u043C\u0430 \u0447\u043E\u0433\u043E \u0437\u0430\u0432\u0430\u043D\u0442\u0430\u0436\u0438\u0442\u0438. \u0421\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0437\u0432\u0435\u0440\u043D\u0443\u0442\u0438\u0441\u044F \u043F\u043E \u0434\u043E\u043F\u043E\u043C\u043E\u0433\u0443 \u0434\u043E \u0430\u0434\u043C\u0456\u043D\u0456\u0441\u0442\u0440\u0430\u0442\u043E\u0440\u0430 \u0441\u0430\u0439\u0442\u0443.
error-swf-cors = Ruffle \u043D\u0435 \u0432\u0434\u0430\u043B\u043E\u0441\u044F \u0437\u0430\u0432\u0430\u043D\u0442\u0430\u0436\u0438\u0442\u0438 \u0444\u0430\u0439\u043B Flash SWF. \u041C\u043E\u0436\u043B\u0438\u0432\u043E, \u0434\u043E\u0441\u0442\u0443\u043F \u0434\u043E \u043E\u0442\u0440\u0438\u043C\u0430\u043D\u043D\u044F \u0431\u0443\u043B\u043E \u0437\u0430\u0431\u043B\u043E\u043A\u043E\u0432\u0430\u043D\u043E \u043F\u043E\u043B\u0456\u0442\u0438\u043A\u043E\u044E CORS. \u042F\u043A\u0449\u043E \u0432\u0438 \u0430\u0434\u043C\u0456\u043D\u0456\u0441\u0442\u0440\u0430\u0442\u043E\u0440 \u0441\u0435\u0440\u0432\u0435\u0440\u0430, \u0437\u0432\u0435\u0440\u043D\u0456\u0442\u044C\u0441\u044F \u0434\u043E Ruffle Wiki, \u0449\u043E\u0431 \u043E\u0442\u0440\u0438\u043C\u0430\u0442\u0438 \u0434\u043E\u043F\u043E\u043C\u043E\u0433\u0443.
error-wasm-cors = Ruffle \u043D\u0435 \u0432\u0434\u0430\u043B\u043E\u0441\u044F \u0437\u0430\u0432\u0430\u043D\u0442\u0430\u0436\u0438\u0442\u0438 \u043D\u0435\u043E\u0431\u0445\u0456\u0434\u043D\u0438\u0439 \u0444\u0430\u0439\u043B\u043E\u0432\u0438\u0439 \u043A\u043E\u043C\u043F\u043E\u043D\u0435\u043D\u0442 ".wasm". \u041C\u043E\u0436\u043B\u0438\u0432\u043E, \u0434\u043E\u0441\u0442\u0443\u043F \u0434\u043E \u043E\u0442\u0440\u0438\u043C\u0430\u043D\u043D\u044F \u0431\u0443\u043B\u043E \u0437\u0430\u0431\u043B\u043E\u043A\u043E\u0432\u0430\u043D\u043E \u043F\u043E\u043B\u0456\u0442\u0438\u043A\u043E\u044E CORS. \u042F\u043A\u0449\u043E \u0432\u0438 \u0430\u0434\u043C\u0456\u043D\u0456\u0441\u0442\u0440\u0430\u0442\u043E\u0440 \u0441\u0435\u0440\u0432\u0435\u0440\u0430, \u0437\u0432\u0435\u0440\u043D\u0456\u0442\u044C\u0441\u044F \u0434\u043E Ruffle Wiki, \u0449\u043E\u0431 \u043E\u0442\u0440\u0438\u043C\u0430\u0442\u0438 \u0434\u043E\u043F\u043E\u043C\u043E\u0433\u0443.
error-wasm-invalid = Ruffle \u0437\u0456\u0442\u043A\u043D\u0443\u0432\u0441\u044F \u0437 \u0441\u0435\u0440\u0439\u043E\u0437\u043D\u043E\u044E \u043F\u0440\u043E\u0431\u043B\u0435\u043C\u043E\u044E \u043F\u0456\u0434 \u0447\u0430\u0441 \u0441\u043F\u0440\u043E\u0431\u0438 \u0456\u043D\u0456\u0446\u0456\u0430\u043B\u0456\u0437\u0430\u0446\u0456\u0457. \u0417\u0434\u0430\u0454\u0442\u044C\u0441\u044F, \u043D\u0430 \u0446\u0456\u0439 \u0441\u0442\u043E\u0440\u0456\u043D\u0446\u0456 \u0432\u0456\u0434\u0441\u0443\u0442\u043D\u0456 \u0430\u0431\u043E \u043D\u0435\u0434\u0456\u0439\u0441\u043D\u0456 \u0444\u0430\u0439\u043B\u0438 \u0434\u043B\u044F \u0437\u0430\u043F\u0443\u0441\u043A\u0443 Ruffle. \u042F\u043A\u0449\u043E \u0432\u0438 \u0430\u0434\u043C\u0456\u043D\u0456\u0441\u0442\u0440\u0430\u0442\u043E\u0440 \u0441\u0435\u0440\u0432\u0435\u0440\u0430, \u0437\u0432\u0435\u0440\u043D\u0456\u0442\u044C\u0441\u044F \u0434\u043E Ruffle Wiki, \u0449\u043E\u0431 \u043E\u0442\u0440\u0438\u043C\u0430\u0442\u0438 \u0434\u043E\u043F\u043E\u043C\u043E\u0433\u0443.
error-wasm-download = Ruffle \u0437\u0456\u0442\u043A\u043D\u0443\u0432\u0441\u044F \u0437 \u0441\u0435\u0440\u0439\u043E\u0437\u043D\u043E\u044E \u043F\u0440\u043E\u0431\u043B\u0435\u043C\u043E\u044E \u043F\u0456\u0434 \u0447\u0430\u0441 \u0441\u043F\u0440\u043E\u0431\u0438 \u0456\u043D\u0456\u0446\u0456\u0430\u043B\u0456\u0437\u0430\u0446\u0456\u0457. \u0427\u0430\u0441\u0442\u043E \u0446\u0435 \u043C\u043E\u0436\u0435 \u0432\u0438\u0440\u0456\u0448\u0438\u0442\u0438\u0441\u044F \u0441\u0430\u043C\u043E \u0441\u043E\u0431\u043E\u044E, \u0442\u043E\u043C\u0443 \u0432\u0438 \u043C\u043E\u0436\u0435\u0442\u0435 \u0441\u043F\u0440\u043E\u0431\u0443\u0432\u0430\u0442\u0438 \u043E\u043D\u043E\u0432\u0438\u0442\u0438 \u0441\u0442\u043E\u0440\u0456\u043D\u043A\u0443. \u0412 \u0456\u043D\u0448\u043E\u043C\u0443 \u0432\u0438\u043F\u0430\u0434\u043A\u0443 \u0437\u0432\u0435\u0440\u043D\u0456\u0442\u044C\u0441\u044F \u0434\u043E \u0430\u0434\u043C\u0456\u043D\u0456\u0441\u0442\u0440\u0430\u0442\u043E\u0440\u0430 \u0441\u0430\u0439\u0442\u0443.
error-wasm-disabled-on-edge = Ruffle \u043D\u0435 \u0432\u0434\u0430\u043B\u043E\u0441\u044F \u0437\u0430\u0432\u0430\u043D\u0442\u0430\u0436\u0438\u0442\u0438 \u043D\u0435\u043E\u0431\u0445\u0456\u0434\u043D\u0438\u0439 \u0444\u0430\u0439\u043B\u043E\u0432\u0438\u0439 \u043A\u043E\u043C\u043F\u043E\u043D\u0435\u043D\u0442 ".wasm". \u0429\u043E\u0431 \u0432\u0438\u043F\u0440\u0430\u0432\u0438\u0442\u0438 \u0446\u0435, \u0441\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0432\u0456\u0434\u043A\u0440\u0438\u0442\u0438 \u043D\u0430\u043B\u0430\u0448\u0442\u0443\u0432\u0430\u043D\u043D\u044F \u0432\u0430\u0448\u043E\u0433\u043E \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430, \u043D\u0430\u0442\u0438\u0441\u043D\u0443\u0442\u0438 \xAB\u041A\u043E\u043D\u0444\u0456\u0434\u0435\u043D\u0446\u0456\u0439\u043D\u0456\u0441\u0442\u044C, \u043F\u043E\u0448\u0443\u043A \u0456 \u0441\u043B\u0443\u0436\u0431\u0438\xBB, \u043F\u0440\u043E\u043A\u0440\u0443\u0442\u0438\u0442\u0438 \u0432\u043D\u0438\u0437 \u0456 \u0432\u0438\u043C\u043A\u043D\u0443\u0442\u0438 \xAB\u041F\u0456\u0434\u0432\u0438\u0449\u0438\u0442\u0438 \u0431\u0435\u0437\u043F\u0435\u043A\u0443 \u0432 \u0456\u043D\u0442\u0435\u0440\u043D\u0435\u0442\u0456\xBB. \u0426\u0435 \u0434\u043E\u0437\u0432\u043E\u043B\u0438\u0442\u044C \u0432\u0430\u0448\u043E\u043C\u0443 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0443 \u0437\u0430\u0432\u0430\u043D\u0442\u0430\u0436\u0438\u0442\u0438 \u043D\u0435\u043E\u0431\u0445\u0456\u0434\u043D\u0456 \u0444\u0430\u0439\u043B\u0438 \xAB.wasm\xBB. \u042F\u043A\u0449\u043E \u043F\u0440\u043E\u0431\u043B\u0435\u043C\u0430 \u043D\u0435 \u0437\u043D\u0438\u043A\u0430\u0454, \u043C\u043E\u0436\u043B\u0438\u0432\u043E, \u0432\u0430\u043C \u0434\u043E\u0432\u0435\u0434\u0435\u0442\u044C\u0441\u044F \u0441\u043A\u043E\u0440\u0438\u0441\u0442\u0430\u0442\u0438\u0441\u044F \u0456\u043D\u0448\u0438\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u043E\u043C.
error-wasm-unsupported-browser =
    \u0412\u0430\u0448 \u0431\u0440\u0430\u0443\u0437\u0435\u0440 \u043D\u0435 \u043F\u0456\u0434\u0442\u0440\u0438\u043C\u0443\u0454 \u0440\u043E\u0437\u0448\u0438\u0440\u0435\u043D\u043D\u044F WebAssembly, \u043D\u0435\u043E\u0431\u0445\u0456\u0434\u043D\u0456 \u0434\u043B\u044F \u0440\u043E\u0431\u043E\u0442\u0438 Ruffle.
    \u0411\u0443\u0434\u044C \u043B\u0430\u0441\u043A\u0430, \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0456\u0442\u044C\u0441\u044F \u043D\u0430 \u043F\u0456\u0434\u0442\u0440\u0438\u043C\u0443\u0432\u0430\u043D\u0438\u0439 \u0431\u0440\u0430\u0443\u0437\u0435\u0440.
    \u0421\u043F\u0438\u0441\u043E\u043A \u043F\u0456\u0434\u0442\u0440\u0438\u043C\u0443\u0432\u0430\u043D\u0438\u0445 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0456\u0432 \u043C\u043E\u0436\u043D\u0430 \u0437\u043D\u0430\u0439\u0442\u0438 \u0443 \u0412\u0456\u043A\u0456.
error-javascript-conflict = Ruffle \u0437\u0456\u0442\u043A\u043D\u0443\u0432\u0441\u044F \u0437 \u0441\u0435\u0440\u0439\u043E\u0437\u043D\u043E\u044E \u043F\u0440\u043E\u0431\u043B\u0435\u043C\u043E\u044E \u043F\u0456\u0434 \u0447\u0430\u0441 \u0441\u043F\u0440\u043E\u0431\u0438 \u0456\u043D\u0456\u0446\u0456\u0430\u043B\u0456\u0437\u0430\u0446\u0456\u0457. \u0421\u0445\u043E\u0436\u0435, \u0449\u043E \u0446\u044F \u0441\u0442\u043E\u0440\u0456\u043D\u043A\u0430 \u0432\u0438\u043A\u043E\u0440\u0438\u0441\u0442\u043E\u0432\u0443\u0454 \u043A\u043E\u0434 JavaScript, \u044F\u043A\u0438\u0439 \u043A\u043E\u043D\u0444\u043B\u0456\u043A\u0442\u0443\u0454 \u0437 Ruffle. \u042F\u043A\u0449\u043E \u0432\u0438 \u0430\u0434\u043C\u0456\u043D\u0456\u0441\u0442\u0440\u0430\u0442\u043E\u0440 \u0441\u0435\u0440\u0432\u0435\u0440\u0430, \u043C\u0438 \u0437\u0430\u043F\u0440\u043E\u0448\u0443\u0454\u043C\u043E \u0432\u0430\u0441 \u0441\u043F\u0440\u043E\u0431\u0443\u0432\u0430\u0442\u0438 \u0437\u0430\u0432\u0430\u043D\u0442\u0430\u0436\u0438\u0442\u0438 \u0444\u0430\u0439\u043B \u043D\u0430 \u043F\u043E\u0440\u043E\u0436\u043D\u0456\u0439 \u0441\u0442\u043E\u0440\u0456\u043D\u0446\u0456.
error-javascript-conflict-outdated = \u0412\u0438 \u0442\u0430\u043A\u043E\u0436 \u043C\u043E\u0436\u0435\u0442\u0435 \u0441\u043F\u0440\u043E\u0431\u0443\u0432\u0430\u0442\u0438 \u0437\u0430\u0432\u0430\u043D\u0442\u0430\u0436\u0438\u0442\u0438 \u043D\u043E\u0432\u0456\u0448\u0443 \u0432\u0435\u0440\u0441\u0456\u044E Ruffle, \u044F\u043A\u0430 \u043C\u043E\u0436\u0435 \u0443\u043D\u0438\u043A\u043D\u0443\u0442\u0438 \u043F\u0440\u043E\u0431\u043B\u0435\u043C\u0438 (\u043F\u043E\u0442\u043E\u0447\u043D\u0430 \u0437\u0431\u0456\u0440\u043A\u0430 \u0437\u0430\u0441\u0442\u0430\u0440\u0456\u043B\u0430: { $buildDate }).
error-csp-conflict = Ruffle \u0437\u0456\u0442\u043A\u043D\u0443\u0432\u0441\u044F \u0437 \u0441\u0435\u0440\u0439\u043E\u0437\u043D\u043E\u044E \u043F\u0440\u043E\u0431\u043B\u0435\u043C\u043E\u044E \u043F\u0456\u0434 \u0447\u0430\u0441 \u0441\u043F\u0440\u043E\u0431\u0438 \u0456\u043D\u0456\u0446\u0456\u0430\u043B\u0456\u0437\u0430\u0446\u0456\u0457. \u041F\u043E\u043B\u0456\u0442\u0438\u043A\u0430 \u0431\u0435\u0437\u043F\u0435\u043A\u0438 \u043A\u043E\u043D\u0442\u0435\u043D\u0442\u0443 \u0446\u044C\u043E\u0433\u043E \u0432\u0435\u0431\u0441\u0435\u0440\u0432\u0435\u0440\u0430 \u043D\u0435 \u0434\u043E\u0437\u0432\u043E\u043B\u044F\u0454 \u0437\u0430\u043F\u0443\u0441\u043A\u0430\u0442\u0438 \u043D\u0435\u043E\u0431\u0445\u0456\u0434\u043D\u0438\u0439 \u043A\u043E\u043C\u043F\u043E\u043D\u0435\u043D\u0442 ".wasm". \u042F\u043A\u0449\u043E \u0432\u0438 \u0430\u0434\u043C\u0456\u043D\u0456\u0441\u0442\u0440\u0430\u0442\u043E\u0440 \u0441\u0435\u0440\u0432\u0435\u0440\u0430, \u0437\u0432\u0435\u0440\u043D\u0456\u0442\u044C\u0441\u044F \u0434\u043E Ruffle Wiki, \u0449\u043E\u0431 \u043E\u0442\u0440\u0438\u043C\u0430\u0442\u0438 \u0434\u043E\u043F\u043E\u043C\u043E\u0433\u0443.
error-url-invalid =
    Ruffle \u043D\u0435 \u0432\u0434\u0430\u043B\u043E\u0441\u044F \u0437\u0430\u0432\u0430\u043D\u0442\u0430\u0436\u0438\u0442\u0438 Flash SWF-\u0444\u0430\u0439\u043B.
    \u041D\u0430\u0439\u0456\u043C\u043E\u0432\u0456\u0440\u043D\u0456\u0448\u0435, \u0434\u043E Ruffle \u0431\u0443\u043B\u043E \u043F\u0435\u0440\u0435\u0434\u0430\u043D\u043E \u043D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0438\u0439 URL SWF-\u0444\u0430\u0439\u043B\u0443.
error-unknown =
    Ruffle \u0437\u0456\u0442\u043A\u043D\u0443\u0432\u0441\u044F \u0437 \u0441\u0435\u0440\u0439\u043E\u0437\u043D\u043E\u044E \u043F\u0440\u043E\u0431\u043B\u0435\u043C\u043E\u044E \u043F\u0456\u0434 \u0447\u0430\u0441 \u0441\u043F\u0440\u043E\u0431\u0438 \u0432\u0456\u0434\u043E\u0431\u0440\u0430\u0437\u0438\u0442\u0438 \u0446\u0435\u0439 Flash \u043A\u043E\u043D\u0442\u0435\u043D\u0442.
    { $outdated ->
        [true] \u042F\u043A\u0449\u043E \u0432\u0438 \u0430\u0434\u043C\u0456\u043D\u0456\u0441\u0442\u0440\u0430\u0442\u043E\u0440 \u0441\u0435\u0440\u0432\u0435\u0440\u0430, \u0441\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0437\u0430\u0432\u0430\u043D\u0442\u0430\u0436\u0438\u0442\u0438 \u043D\u043E\u0432\u0456\u0448\u0443 \u0432\u0435\u0440\u0441\u0456\u044E Ruffle (\u043F\u043E\u0442\u043E\u0447\u043D\u0430 \u0437\u0431\u0456\u0440\u043A\u0430 \u0437\u0430\u0441\u0442\u0430\u0440\u0456\u043B\u0430: { $buildDate }).
       *[false] \u0426\u044C\u043E\u0433\u043E \u043D\u0435 \u043F\u043E\u0432\u0438\u043D\u043D\u043E \u0432\u0456\u0434\u0431\u0443\u0432\u0430\u0442\u0438\u0441\u044F, \u0442\u043E\u043C\u0443 \u043C\u0438 \u0431\u0443\u0434\u0435\u043C\u043E \u0434\u0443\u0436\u0435 \u0432\u0434\u044F\u0447\u043D\u0456, \u044F\u043A\u0449\u043E \u0432\u0438 \u043F\u043E\u0432\u0456\u0434\u043E\u043C\u0438\u0442\u0435 \u043F\u0440\u043E \u043F\u043E\u043C\u0438\u043B\u043A\u0443!
    }
`,"save-manager.ftl":`save-delete-prompt = \u0412\u0438 \u0432\u043F\u0435\u0432\u043D\u0435\u043D\u0456, \u0449\u043E \u0445\u043E\u0447\u0435\u0442\u0435 \u0432\u0438\u0434\u0430\u043B\u0438\u0442\u0438 \u0446\u0435\u0439 \u0444\u0430\u0439\u043B \u0437\u0431\u0435\u0440\u0435\u0436\u0435\u043D\u043D\u044F?
save-reload-prompt =
    \u0404\u0434\u0438\u043D\u0438\u0439 \u0441\u043F\u043E\u0441\u0456\u0431 { $action ->
        [delete] \u0432\u0438\u0434\u0430\u043B\u0438\u0442\u0438
       *[replace] \u0437\u0430\u043C\u0456\u043D\u0438\u0442\u0438
    } \u0446\u0435\u0439 \u0444\u0430\u0439\u043B \u0437\u0431\u0435\u0440\u0435\u0436\u0435\u043D\u043D\u044F \u0431\u0435\u0437 \u043F\u043E\u0442\u0435\u043D\u0446\u0456\u0439\u043D\u043E\u0433\u043E \u043A\u043E\u043D\u0444\u043B\u0456\u043A\u0442\u0443 \u0454 \u043F\u0435\u0440\u0435\u0437\u0430\u0432\u0430\u043D\u0442\u0430\u0436\u0435\u043D\u043D\u044F \u0446\u044C\u043E\u0433\u043E \u043A\u043E\u043D\u0442\u0435\u043D\u0442\u0443. \u0412\u0438 \u0432\u0441\u0435 \u043E\u0434\u043D\u043E \u0431\u0430\u0436\u0430\u0454\u0442\u0435 \u043F\u0440\u043E\u0434\u043E\u0432\u0436\u0438\u0442\u0438?
save-download = \u0417\u0430\u0432\u0430\u043D\u0442\u0430\u0436\u0438\u0442\u0438
save-replace = \u0417\u0430\u043C\u0456\u043D\u0438\u0442\u0438
save-delete = \u0412\u0438\u0434\u0430\u043B\u0438\u0442\u0438
save-backup-all = \u0417\u0430\u0432\u0430\u043D\u0442\u0430\u0436\u0438\u0442\u0438 \u0432\u0441\u0456 \u0444\u0430\u0439\u043B\u0438 \u0437\u0431\u0435\u0440\u0435\u0436\u0435\u043D\u043D\u044F
`,"volume-controls.ftl":`volume-controls-mute = \u0412\u0438\u043C\u043A\u043D\u0443\u0442\u0438 \u0437\u0432\u0443\u043A
volume-controls-unmute = \u0423\u0432\u0456\u043C\u043A\u043D\u0443\u0442\u0438 \u0437\u0432\u0443\u043A
`},"vi-VN":{"context_menu.ftl":`context-menu-download-swf = T\u1EA3i v\u1EC1 file SWF
context-menu-copy-debug-info = Sao ch\xE9p th\xF4ng tin g\u1EE1 l\u1ED7i
context-menu-open-save-manager = M\u1EDF tr\xECnh qu\u1EA3n l\xFD l\u01B0u file
context-menu-about-ruffle =
    { $flavor ->
        [extension] Gi\u1EDBi thi\u1EC7u v\u1EC1 ph\u1EA7n m\u1EDF r\u1ED9ng Ruffle ({ $version })
       *[other] Gi\u1EDBi thi\u1EC7u v\u1EC1 Ruffle ({ $version })
    }
context-menu-hide = \u1EA8n menu n\xE0y
context-menu-exit-fullscreen = Tho\xE1t ch\u1EBF \u0111\u1ED9 to\xE0n m\xE0n h\xECnh
context-menu-enter-fullscreen = Chuy\u1EC3n sang ch\u1EBF \u0111\u1ED9 to\xE0n m\xE0n h\xECnh
context-menu-volume-controls = Tu\u1EF3 ch\u1EC9nh \xE2m l\u01B0\u1EE3ng
`,"messages.ftl":`message-cant-embed =
    Ruffle kh\xF4ng th\u1EC3 ch\u1EA1y n\u1ED9i dung Flash \u0111\u01B0\u1EE3c nh\xFAng trong trang n\xE0y.
    B\u1EA1n c\xF3 th\u1EC3 th\u1EED m\u1EDF t\u1EC7p \u1EDF m\u1ED9t tab ri\xEAng bi\u1EC7t \u0111\u1EC3 tr\xE1nh s\u1EF1 c\u1ED1 n\xE0y.
message-restored-from-bfcache = Tr\xECnh duy\u1EC7t \u0111\xE3 kh\xF4i ph\u1EE5c l\u1EA1i n\u1ED9i dung Flash t\u1EEB phi\xEAn g\u1EA7n nh\u1EA5t. T\u1EA3i l\u1EA1i trang n\u1EBFu mu\u1ED1n b\u1EAFt \u0111\u1EA7u l\u1EA1i t\u1EEB \u0111\u1EA7u.
panic-title = C\xF3 l\u1ED7i x\u1EA3y ra :(
more-info = Th\xF4ng tin th\xEAm
run-anyway = V\u1EABn kh\u1EDFi ch\u1EA1y
continue = Ti\u1EBFp t\u1EE5c
report-bug = B\xE1o c\xE1o l\u1ED7i
update-ruffle = C\u1EADp nh\u1EADt Ruffle
ruffle-demo = Trang demo
ruffle-desktop = \u1EE8ng d\u1EE5ng desktop
ruffle-wiki = Truy c\u1EADp Ruffle Wiki
enable-hardware-acceleration = C\xF3 v\u1EBB nh\u01B0 t\u0103ng t\u1ED1c ph\u1EA7n c\u1EE9ng \u0111\xE3 b\u1ECB v\xF4 hi\u1EC7u ho\xE1. M\u1EB7c d\xF9 Ruffle v\u1EABn c\xF3 th\u1EC3 ho\u1EA1t \u0111\u1ED9ng, nh\u01B0ng n\xF3 c\xF3 th\u1EC3 r\u1EA5t ch\u1EADm. B\u1EA1n c\xF3 th\u1EC3 t\xECm c\xE1ch b\u1EADt t\u0103ng t\u1ED1c ph\u1EA7n c\u1EE9ng b\u1EB1ng c\xE1ch l\xE0m theo h\u01B0\u1EDBng d\u1EABn trong \u0111\u01B0\u1EDDng d\u1EABn b\xEAn d\u01B0\u1EDBi:
enable-hardware-acceleration-link = C\xE1c c\xE2u h\u1ECFi th\u01B0\u1EDDng g\u1EB7p - T\u0103ng t\u1ED1c ph\u1EA7n c\u1EE9ng cho Chrome
view-error-details = Xem chi ti\u1EBFt l\u1ED7i
open-in-new-tab = M\u1EDF trong th\u1EBB m\u1EDBi
click-to-unmute = B\u1EA5m \u0111\u1EC3 b\u1EADt ti\u1EBFng
clipboard-message-title = Sao ch\xE9p v\xE0 d\xE1n b\xEAn trong Ruffle
clipboard-message-description =
    { $variant ->
       *[unsupported] Tr\xECnh duy\u1EC7t c\u1EE7a b\u1EA1n kh\xF4ng h\u1ED7 tr\u1EE3 \u0111\u1EA7y \u0111\u1EE7 truy xu\u1EA5t b\u1ED9 nh\u1EDB t\u1EA1m,
        [access-denied] Truy xu\u1EA5t b\u1ED9 nh\u1EDB t\u1EA1m b\u1ECB t\u1EEB ch\u1ED1i,
    } nh\u01B0ng b\u1EA1n lu\xF4n c\xF3 th\u1EC3 s\u1EED d\u1EE5ng ph\xEDm t\u1EAFt \u0111\u1EC3 l\xE0m \u0111i\u1EC1u \u0111\xF3:
clipboard-message-copy = { " " } \u0111\u1EC3 sao ch\xE9p
clipboard-message-cut = { " " } \u0111\u1EC3 c\u1EAFt
clipboard-message-paste = { " " } \u0111\u1EC3 d\xE1n
error-canvas-reload = Tr\xECnh k\u1EBFt xu\u1EA5t \u0111\u1ED3 ho\u1EA1 canvas renderer \u0111ang \u0111\u01B0\u1EE3c s\u1EED d\u1EE5ng n\xEAn kh\xF4ng th\u1EC3 l\xE0m m\u1EDBi.
error-file-protocol =
    C\xF3 v\u1EBB nh\u01B0 b\u1EA1n \u0111ang ch\u1EA1y Ruffle tr\xEAn giao th\u1EE9c "file:".
    \u0110i\u1EC1u n\xE0y kh\xF4ng \u0111\u01B0\u1EE3c ph\xE9p v\xEC tr\xECnh duy\u1EC7t ch\u1EB7n nhi\u1EC1u t\xEDnh n\u0103ng ho\u1EA1t \u0111\u1ED9ng v\xEC l\xFD do b\u1EA3o m\u1EADt.
    Thay v\xE0o \u0111\xF3, ch\xFAng t\xF4i m\u1EDDi b\u1EA1n thi\u1EBFt l\u1EADp m\u1ED9t m\xE1y ch\u1EE7 c\u1EE5c b\u1ED9 ho\u1EB7c s\u1EED d\u1EE5ng trang demo ho\u1EB7c \u1EE9ng d\u1EE5ng desktop.
error-javascript-config =
    Ruffle \u0111\xE3 g\u1EB7p ph\u1EA3i s\u1EF1 c\u1ED1 l\u1EDBn do c\u1EA5u h\xECnh JavaScript kh\xF4ng ch\xEDnh x\xE1c.
    N\u1EBFu b\u1EA1n l\xE0 ng\u01B0\u1EDDi qu\u1EA3n tr\u1ECB m\xE1y ch\u1EE7, ch\xFAng t\xF4i m\u1EDDi b\u1EA1n ki\u1EC3m tra chi ti\u1EBFt l\u1ED7i \u0111\u1EC3 t\xECm ra tham s\u1ED1 n\xE0o kh\xF4ng \u0111\xFAng.
    B\u1EA1n c\u0169ng c\xF3 th\u1EC3 tham kh\u1EA3o th\xF4ng tin tr\u1EE3 gi\xFAp t\u1EEB Ruffle Wiki.
error-wasm-not-found =
    Ruffle kh\xF4ng t\u1EA3i \u0111\u01B0\u1EE3c t\u1EC7p ".wasm" c\u1EA7n thi\u1EBFt.
    N\u1EBFu b\u1EA1n l\xE0 ng\u01B0\u1EDDi qu\u1EA3n tr\u1ECB m\xE1y ch\u1EE7, vui l\xF2ng \u0111\u1EA3m b\u1EA3o t\u1EC7p \u0111\xE3 \u0111\u01B0\u1EE3c t\u1EA3i l\xEAn \u0111\xFAng c\xE1ch.
    N\u1EBFu s\u1EF1 c\u1ED1 v\u1EABn ti\u1EBFp di\u1EC5n, b\u1EA1n c\xF3 th\u1EC3 c\u1EA7n ph\u1EA3i s\u1EED d\u1EE5ng thi\u1EBFt l\u1EADp "publicPath": vui l\xF2ng tham kh\u1EA3o th\xF4ng tin tr\u1EE3 gi\xFAp t\u1EEB Ruffle Wiki.
error-wasm-mime-type =
    Ruffle \u0111\xE3 g\u1EB7p ph\u1EA3i m\u1ED9t v\u1EA5n \u0111\u1EC1 l\u1EDBn khi c\u1ED1 g\u1EAFng kh\u1EDFi t\u1EA1o.
    M\xE1y ch\u1EE7 web kh\xF4ng cung c\u1EA5p t\u1EC7p ".wasm" v\u1EDBi \u0111\xFAng lo\u1EA1i MIME.
    N\u1EBFu b\u1EA1n l\xE0 qu\u1EA3n tr\u1ECB vi\xEAn m\xE1y ch\u1EE7, vui l\xF2ng tham kh\u1EA3o wiki Ruffle \u0111\u1EC3 \u0111\u01B0\u1EE3c tr\u1EE3 gi\xFAp.
error-invalid-swf =
    Ruffle kh\xF4ng th\u1EC3 ph\xE2n t\xEDch t\u1EC7p \u0111\u01B0\u1EE3c y\xEAu c\u1EA7u.
    Kh\u1EA3 n\u0103ng l\u1EDBn nh\u1EA5t l\xE0 do t\u1EC7p \u0111\u01B0\u1EE3c y\xEAu c\u1EA7u kh\xF4ng ph\u1EA3i l\xE0 m\u1ED9t t\u1EC7p SWF h\u1EE3p l\u1EC7.
error-swf-fetch =
    Ruffle kh\xF4ng t\u1EA3i \u0111\u01B0\u1EE3c t\u1EC7p Flash SWF.
    Kh\u1EA3 n\u0103ng l\u1EDBn nh\u1EA5t l\xE0 do t\u1EC7p kh\xF4ng c\xF2n t\u1ED3n t\u1EA1i n\u1EEFa, v\xEC v\u1EADy kh\xF4ng c\xF3 g\xEC \u0111\u1EC3 Ruffle t\u1EA3i.
    H\xE3y th\u1EED li\xEAn h\u1EC7 v\u1EDBi qu\u1EA3n tr\u1ECB vi\xEAn trang web \u0111\u1EC3 \u0111\u01B0\u1EE3c tr\u1EE3 gi\xFAp.
error-swf-cors =
    Ruffle kh\xF4ng t\u1EA3i \u0111\u01B0\u1EE3c t\u1EC7p Flash SWF.
    Quy\u1EC1n truy c\u1EADp \u0111\u1EC3 l\u1EA5y d\u1EEF li\u1EC7u c\xF3 th\u1EC3 \u0111\xE3 b\u1ECB ch\xEDnh s\xE1ch CORS ch\u1EB7n.
    N\u1EBFu b\u1EA1n l\xE0 qu\u1EA3n tr\u1ECB vi\xEAn m\xE1y ch\u1EE7, vui l\xF2ng tham kh\u1EA3o Ruffle Wiki \u0111\u1EC3 \u0111\u01B0\u1EE3c tr\u1EE3 gi\xFAp.
error-wasm-cors =
    Ruffle kh\xF4ng t\u1EA3i \u0111\u01B0\u1EE3c t\u1EC7p ".wasm" c\u1EA7n thi\u1EBFt.
    Quy\u1EC1n truy c\u1EADp \u0111\u1EC3 l\u1EA5y d\u1EEF li\u1EC7u c\xF3 th\u1EC3 \u0111\xE3 b\u1ECB ch\xEDnh s\xE1ch CORS ch\u1EB7n.
    N\u1EBFu b\u1EA1n l\xE0 qu\u1EA3n tr\u1ECB vi\xEAn m\xE1y ch\u1EE7, vui l\xF2ng tham kh\u1EA3o wiki Ruffle \u0111\u1EC3 \u0111\u01B0\u1EE3c tr\u1EE3 gi\xFAp.
error-wasm-invalid =
    Ruffle \u0111\xE3 g\u1EB7p ph\u1EA3i m\u1ED9t v\u1EA5n \u0111\u1EC1 l\u1EDBn khi c\u1ED1 g\u1EAFng kh\u1EDFi t\u1EA1o.
    C\xF3 v\u1EBB nh\u01B0 trang n\xE0y c\xF3 c\xE1c t\u1EC7p b\u1ECB thi\u1EBFu ho\u1EB7c kh\xF4ng h\u1EE3p l\u1EC7 \u0111\u1EC3 ch\u1EA1y Ruffle.
    N\u1EBFu b\u1EA1n l\xE0 qu\u1EA3n tr\u1ECB vi\xEAn m\xE1y ch\u1EE7, vui l\xF2ng tham kh\u1EA3o Ruffle Wiki \u0111\u1EC3 \u0111\u01B0\u1EE3c tr\u1EE3 gi\xFAp.
error-wasm-download =
    Ruffle \u0111\xE3 g\u1EB7p ph\u1EA3i m\u1ED9t v\u1EA5n \u0111\u1EC1 l\u1EDBn khi c\u1ED1 g\u1EAFng kh\u1EDFi t\u1EA1o.
    V\u1EA5n \u0111\u1EC1 n\xE0y th\u01B0\u1EDDng c\xF3 th\u1EC3 t\u1EF1 gi\u1EA3i quy\u1EBFt, v\xEC v\u1EADy b\u1EA1n c\xF3 th\u1EC3 th\u1EED t\u1EA3i l\u1EA1i trang.
    N\u1EBFu kh\xF4ng, vui l\xF2ng li\xEAn h\u1EC7 v\u1EDBi qu\u1EA3n tr\u1ECB vi\xEAn trang web.
error-wasm-disabled-on-edge =
    Ruffle kh\xF4ng t\u1EA3i \u0111\u01B0\u1EE3c th\xE0nh ph\u1EA7n t\u1EC7p ".wasm" c\u1EA7n thi\u1EBFt.
    \u0110\u1EC3 kh\u1EAFc ph\u1EE5c s\u1EF1 c\u1ED1 n\xE0y, h\xE3y th\u1EED m\u1EDF c\xE0i \u0111\u1EB7t c\u1EE7a tr\xECnh duy\u1EC7t, nh\u1EA5p v\xE0o "Quy\u1EC1n ri\xEAng t\u01B0, t\xECm ki\u1EBFm v\xE0 d\u1ECBch v\u1EE5", cu\u1ED9n xu\u1ED1ng v\xE0 t\u1EAFt "N\xE2ng cao b\u1EA3o m\u1EADt tr\xEAn web".
    Thao t\xE1c n\xE0y s\u1EBD cho ph\xE9p tr\xECnh duy\u1EC7t c\u1EE7a b\u1EA1n t\u1EA3i c\xE1c t\u1EC7p ".wasm" c\u1EA7n thi\u1EBFt.
    N\u1EBFu s\u1EF1 c\u1ED1 v\u1EABn ti\u1EBFp di\u1EC5n, b\u1EA1n c\xF3 th\u1EC3 ph\u1EA3i s\u1EED d\u1EE5ng tr\xECnh duy\u1EC7t kh\xE1c.
error-wasm-unsupported-browser =
    Tr\xECnh duy\u1EC7t b\u1EA1n \u0111ang s\u1EED d\u1EE5ng kh\xF4ng h\u1ED7 tr\u1EE3 ti\u1EC7n \xEDch m\u1EDF r\u1ED9ng WebAssembly c\u1EA7n thi\u1EBFt \u0111\u1EC3 ch\u1EA1y Ruffle.
    Vui l\xF2ng chuy\u1EC3n sang tr\xECnh duy\u1EC7t \u0111\u01B0\u1EE3c h\u1ED7 tr\u1EE3.
    B\u1EA1n c\xF3 th\u1EC3 xem danh s\xE1ch c\xE1c tr\xECnh duy\u1EC7t \u0111\u01B0\u1EE3c h\u1ED7 tr\u1EE3 tr\xEAn Ruffle Wiki.
error-javascript-conflict =
    Ruffle g\u1EB7p ph\u1EA3i m\u1ED9t v\u1EA5n \u0111\u1EC1 l\u1EDBn khi c\u1ED1 g\u1EAFng kh\u1EDFi t\u1EA1o.
    C\xF3 v\u1EBB trang n\xE0y s\u1EED d\u1EE5ng m\xE3 JavaScript xung \u0111\u1ED9t v\u1EDBi Ruffle.
    N\u1EBFu b\u1EA1n l\xE0 qu\u1EA3n tr\u1ECB vi\xEAn m\xE1y ch\u1EE7, ch\xFAng t\xF4i m\u1EDDi b\u1EA1n th\u1EED t\u1EA3i t\u1EC7p tr\xEAn m\u1ED9t trang tr\u1EAFng.
error-javascript-conflict-outdated = B\u1EA1n c\u0169ng c\xF3 th\u1EC3 th\u1EED t\u1EA3i l\xEAn phi\xEAn b\u1EA3n Ruffle m\u1EDBi h\u01A1n \u0111\u1EC3 xem s\u1EF1 c\u1ED1 c\xF3 th\u1EC3 \u0111\u01B0\u1EE3c kh\u1EAFc ph\u1EE5c (b\u1EA3n d\u1EF1ng hi\u1EC7n t\u1EA1i \u0111\xE3 c\u0169: { $buildDate }).
error-csp-conflict =
    Ruffle \u0111\xE3 g\u1EB7p ph\u1EA3i m\u1ED9t v\u1EA5n \u0111\u1EC1 l\u1EDBn khi c\u1ED1 g\u1EAFng kh\u1EDFi t\u1EA1o.
    Ch\xEDnh s\xE1ch b\u1EA3o m\u1EADt n\u1ED9i dung c\u1EE7a m\xE1y ch\u1EE7 web n\xE0y kh\xF4ng cho ph\xE9p ch\u1EA1y th\xE0nh ph\u1EA7n t\u1EC7p ".wasm" b\u1EAFt bu\u1ED9c ph\u1EA3i c\xF3 \u0111\u1EC3 ho\u1EA1t \u0111\u1ED9ng.
    N\u1EBFu b\u1EA1n l\xE0 qu\u1EA3n tr\u1ECB vi\xEAn m\xE1y ch\u1EE7, vui l\xF2ng tham kh\u1EA3o Ruffle Wiki \u0111\u1EC3 \u0111\u01B0\u1EE3c tr\u1EE3 gi\xFAp.
error-url-invalid =
    Ruffle kh\xF4ng t\u1EA3i \u0111\u01B0\u1EE3c t\u1EC7p Flash SWF.
    Nhi\u1EC1u kh\u1EA3 n\u0103ng l\xE0 do URL c\u1EE7a t\u1EC7p SWF truy\u1EC1n cho Ruffle kh\xF4ng h\u1EE3p l\u1EC7.
error-unknown =
    Ruffle \u0111\xE3 g\u1EB7p ph\u1EA3i m\u1ED9t v\u1EA5n \u0111\u1EC1 l\u1EDBn khi c\u1ED1 g\u1EAFng hi\u1EC3n th\u1ECB n\u1ED9i dung Flash n\xE0y.
    { $outdated ->
        [true] N\u1EBFu b\u1EA1n l\xE0 qu\u1EA3n tr\u1ECB vi\xEAn m\xE1y ch\u1EE7, vui l\xF2ng th\u1EED t\u1EA3i l\xEAn phi\xEAn b\u1EA3n Ruffle m\u1EDBi h\u01A1n (b\u1EA3n d\u1EF1ng hi\u1EC7n t\u1EA1i \u0111\xE3 c\u0169: { $buildDate }).
       *[false] V\u1EA5n \u0111\u1EC1 n\xE0y \u0111\xE1ng l\u1EBD kh\xF4ng n\xEAn x\u1EA3y ra, v\xEC v\u1EADy ch\xFAng t\xF4i th\u1EF1c s\u1EF1 bi\u1EBFt \u01A1n n\u1EBFu b\u1EA1n c\xF3 th\u1EC3 b\xE1o c\xE1o l\u1ED7i!
    }
`,"save-manager.ftl":`save-delete-prompt = B\u1EA1n c\xF3 ch\u1EAFc ch\u1EAFn mu\u1ED1n xo\xE1 t\u1EC7p \u0111\xE3 l\u01B0u n\xE0y kh\xF4ng?
save-reload-prompt =
    C\xE1ch duy nh\u1EA5t \u0111\u1EC3 { $action ->
        [delete] xo\xE1
       *[replace] thay th\u1EBF
    } t\u1EC7p \u0111\xE3 l\u01B0u n\xE0y m\xE0 kh\xF4ng c\xF3 nguy c\u01A1 xung \u0111\u1ED9t l\xE0 t\u1EA3i l\u1EA1i n\u1ED9i dung n\xE0y. B\u1EA1n c\xF3 mu\u1ED1n ti\u1EBFp t\u1EE5c kh\xF4ng?
save-download = T\u1EA3i v\u1EC1
save-replace = Thay th\u1EBF
save-delete = Xo\xE1
save-backup-all = T\u1EA3i xu\u1ED1ng t\u1EA5t c\u1EA3 t\u1EC7p \u0111\xE3 l\u01B0u
`,"volume-controls.ftl":`volume-controls-mute = T\u1EAFt ti\u1EBFng
volume-controls-unmute = B\u1EADt ti\u1EBFng
`},"zh-CN":{"context_menu.ftl":`context-menu-download-swf = \u4E0B\u8F7D SWF
context-menu-copy-debug-info = \u590D\u5236\u8C03\u8BD5\u4FE1\u606F
context-menu-open-save-manager = \u6253\u5F00\u5B58\u6863\u7BA1\u7406\u5668
context-menu-about-ruffle =
    { $flavor ->
        [extension] \u5173\u4E8E Ruffle \u6269\u5C55 ({ $version })
       *[other] \u5173\u4E8E Ruffle ({ $version })
    }
context-menu-hide = \u9690\u85CF\u6B64\u83DC\u5355
context-menu-exit-fullscreen = \u9000\u51FA\u5168\u5C4F
context-menu-enter-fullscreen = \u8FDB\u5165\u5168\u5C4F
context-menu-volume-controls = \u97F3\u91CF\u63A7\u5236
`,"messages.ftl":`message-cant-embed =
    Ruffle \u65E0\u6CD5\u8FD0\u884C\u5D4C\u5165\u5728\u6B64\u9875\u9762\u4E2D\u7684 Flash\u3002
    \u60A8\u53EF\u4EE5\u5C1D\u8BD5\u5728\u5355\u72EC\u7684\u6807\u7B7E\u9875\u4E2D\u6253\u5F00\u8BE5\u6587\u4EF6\uFF0C\u4EE5\u56DE\u907F\u6B64\u95EE\u9898\u3002
message-restored-from-bfcache =
    \u60A8\u7684\u6D4F\u89C8\u5668\u4ECE\u4E4B\u524D\u7684\u4F1A\u8BDD\u4E2D\u6062\u590D\u4E86\u8FD9\u4E2AFlash\u5185\u5BB9\u3002
    \u82E5\u8981\u4ECE\u5934\u5F00\u59CB\u64AD\u653E\uFF0C\u8BF7\u91CD\u65B0\u52A0\u8F7D\u9875\u9762\u3002
panic-title = \u51FA\u4E86\u4E9B\u95EE\u9898 :(
more-info = \u66F4\u591A\u4FE1\u606F
run-anyway = \u4ECD\u7136\u8FD0\u884C
continue = \u7EE7\u7EED
report-bug = \u53CD\u9988\u95EE\u9898
update-ruffle = \u66F4\u65B0 Ruffle
ruffle-demo = \u7F51\u9875\u6F14\u793A
ruffle-desktop = \u684C\u9762\u5E94\u7528\u7A0B\u5E8F
ruffle-wiki = \u67E5\u770B Ruffle Wiki
enable-hardware-acceleration = \u770B\u8D77\u6765\u786C\u4EF6\u52A0\u901F\u5DF2\u88AB\u7981\u7528\u3002\u867D\u7136Ruffle\u53EF\u80FD\u53EF\u4EE5\u8FD0\u884C\uFF0C\u4F46\u901F\u5EA6\u53EF\u80FD\u4F1A\u975E\u5E38\u6162\u3002\u60A8\u53EF\u4EE5\u901A\u8FC7\u4E0B\u9762\u7684\u94FE\u63A5\u4E86\u89E3\u5982\u4F55\u542F\u7528\u786C\u4EF6\u52A0\u901F\uFF1A
enable-hardware-acceleration-link = \u5E38\u89C1\u95EE\u9898 - Chrome \u786C\u4EF6\u52A0\u901F
view-error-details = \u67E5\u770B\u9519\u8BEF\u8BE6\u60C5
open-in-new-tab = \u5728\u65B0\u6807\u7B7E\u9875\u4E2D\u6253\u5F00
click-to-unmute = \u70B9\u51FB\u53D6\u6D88\u9759\u97F3
clipboard-message-title = \u5728Ruffle\u4E2D\u590D\u5236\u7C98\u8D34
clipboard-message-description =
    { $variant ->
       *[unsupported] \u60A8\u7684\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u5B8C\u5168\u526A\u8D34\u677F\u8BBF\u95EE,
        [access-denied] \u5BF9\u526A\u8D34\u677F\u7684\u8BBF\u95EE\u5DF2\u88AB\u62D2\u7EDD,
    } \u4F46\u60A8\u4ECD\u7136\u53EF\u4EE5\u4F7F\u7528\u4EE5\u4E0B\u5FEB\u6377\u952E:
clipboard-message-copy = { " " } \u590D\u5236
clipboard-message-cut = { " " } \u526A\u5207
clipboard-message-paste = { " " } \u7C98\u8D34
error-canvas-reload = Canvas \u6E32\u67D3\u5668\u5DF2\u5728\u4F7F\u7528\u4E2D\u65F6\uFF0C\u65E0\u6CD5\u4F7F\u7528 Canvas \u6E32\u67D3\u5668\u91CD\u65B0\u52A0\u8F7D\u3002
error-file-protocol =
    \u770B\u6765\u60A8\u6B63\u5728 "file:" \u534F\u8BAE\u4E0A\u4F7F\u7528 Ruffle\u3002
    \u7531\u4E8E\u6D4F\u89C8\u5668\u4EE5\u5B89\u5168\u539F\u56E0\u963B\u6B62\u8BB8\u591A\u529F\u80FD\uFF0C\u56E0\u6B64\u8FD9\u4E0D\u8D77\u4F5C\u7528\u3002
    \u76F8\u53CD\u6211\u4EEC\u9080\u8BF7\u60A8\u8BBE\u7F6E\u672C\u5730\u670D\u52A1\u5668\u6216\u4F7F\u7528\u7F51\u9875\u6F14\u793A\u6216\u684C\u9762\u5E94\u7528\u7A0B\u5E8F\u3002
error-javascript-config =
    \u7531\u4E8E\u9519\u8BEF\u7684 JavaScript \u914D\u7F6E\uFF0CRuffle \u9047\u5230\u4E86\u4E00\u4E2A\u91CD\u5927\u95EE\u9898\u3002
    \u5982\u679C\u60A8\u662F\u670D\u52A1\u5668\u7BA1\u7406\u5458\uFF0C\u6211\u4EEC\u9080\u8BF7\u60A8\u68C0\u67E5\u9519\u8BEF\u8BE6\u7EC6\u4FE1\u606F\uFF0C\u4EE5\u627E\u51FA\u54EA\u4E2A\u53C2\u6570\u6709\u6545\u969C\u3002
    \u60A8\u4E5F\u53EF\u4EE5\u67E5\u9605 Ruffle \u7684 Wiki \u83B7\u53D6\u5E2E\u52A9\u3002
error-wasm-not-found =
    Ruffle \u65E0\u6CD5\u52A0\u8F7D\u6240\u9700\u7684 \u201C.wasm\u201D \u6587\u4EF6\u7EC4\u4EF6\u3002
    \u5982\u679C\u60A8\u662F\u670D\u52A1\u5668\u7BA1\u7406\u5458\uFF0C\u8BF7\u786E\u4FDD\u6587\u4EF6\u5DF2\u6B63\u786E\u4E0A\u4F20\u3002
    \u5982\u679C\u95EE\u9898\u4ECD\u7136\u5B58\u5728\uFF0C\u60A8\u53EF\u80FD\u9700\u8981\u4F7F\u7528 \u201CpublicPath\u201D \u8BBE\u7F6E\uFF1A\u8BF7\u67E5\u770B Ruffle \u7684 Wiki \u83B7\u53D6\u5E2E\u52A9\u3002
error-wasm-mime-type =
    Ruffle \u5728\u8BD5\u56FE\u521D\u59CB\u5316\u65F6\u9047\u5230\u4E86\u4E00\u4E2A\u91CD\u5927\u95EE\u9898\u3002
    \u8BE5\u7F51\u7AD9\u670D\u52A1\u5668\u6CA1\u6709\u63D0\u4F9B ".asm\u201D \u6587\u4EF6\u6B63\u786E\u7684 MIME \u7C7B\u578B\u3002
    \u5982\u679C\u60A8\u662F\u670D\u52A1\u5668\u7BA1\u7406\u5458\uFF0C\u8BF7\u67E5\u9605 Ruffle Wiki \u83B7\u53D6\u5E2E\u52A9\u3002
error-invalid-swf =
    Ruffle\u65E0\u6CD5\u89E3\u6790\u8BF7\u6C42\u7684\u6587\u4EF6\u3002
    \u6700\u6709\u53EF\u80FD\u7684\u539F\u56E0\u662F\u8BE5\u8BF7\u6C42\u6587\u4EF6\u4E0D\u662F\u4E00\u4E2A\u5408\u6CD5\u7684SWF\u6587\u4EF6\u3002
error-swf-fetch =
    Ruffle \u65E0\u6CD5\u52A0\u8F7D Flash SWF \u6587\u4EF6\u3002
    \u6700\u53EF\u80FD\u7684\u539F\u56E0\u662F\u6587\u4EF6\u4E0D\u518D\u5B58\u5728\u6240\u4EE5 Ruffle \u6CA1\u6709\u8981\u52A0\u8F7D\u7684\u5185\u5BB9\u3002
    \u8BF7\u5C1D\u8BD5\u8054\u7CFB\u7F51\u7AD9\u7BA1\u7406\u5458\u5BFB\u6C42\u5E2E\u52A9\u3002
error-swf-cors =
    Ruffle \u65E0\u6CD5\u52A0\u8F7D Flash SWF \u6587\u4EF6\u3002
    \u83B7\u53D6\u6743\u9650\u53EF\u80FD\u88AB CORS \u7B56\u7565\u963B\u6B62\u3002
    \u5982\u679C\u60A8\u662F\u670D\u52A1\u5668\u7BA1\u7406\u5458\uFF0C\u8BF7\u53C2\u8003 Ruffle Wiki \u83B7\u53D6\u5E2E\u52A9\u3002
error-wasm-cors =
    Ruffle \u65E0\u6CD5\u52A0\u8F7D\u6240\u9700\u7684\u201C.wasm\u201D\u6587\u4EF6\u7EC4\u4EF6\u3002
    \u83B7\u53D6\u6743\u9650\u53EF\u80FD\u88AB CORS \u7B56\u7565\u963B\u6B62\u3002
    \u5982\u679C\u60A8\u662F\u670D\u52A1\u5668\u7BA1\u7406\u5458\uFF0C\u8BF7\u67E5\u9605 Ruffle Wiki \u83B7\u53D6\u5E2E\u52A9\u3002
error-wasm-invalid =
    Ruffle \u5728\u8BD5\u56FE\u521D\u59CB\u5316\u65F6\u9047\u5230\u4E86\u4E00\u4E2A\u91CD\u5927\u95EE\u9898\u3002
    \u8FD9\u4E2A\u9875\u9762\u4F3C\u4E4E\u7F3A\u5C11\u6587\u4EF6\u6765\u8FD0\u884C Curl\u3002
    \u5982\u679C\u60A8\u662F\u670D\u52A1\u5668\u7BA1\u7406\u5458\uFF0C\u8BF7\u67E5\u9605 Ruffle Wiki \u83B7\u53D6\u5E2E\u52A9\u3002
error-wasm-download =
    Ruffle \u5728\u8BD5\u56FE\u521D\u59CB\u5316\u65F6\u9047\u5230\u4E86\u4E00\u4E2A\u91CD\u5927\u95EE\u9898\u3002
    \u8FD9\u901A\u5E38\u53EF\u4EE5\u81EA\u884C\u89E3\u51B3\uFF0C\u56E0\u6B64\u60A8\u53EF\u4EE5\u5C1D\u8BD5\u91CD\u65B0\u52A0\u8F7D\u9875\u9762\u3002
    \u5426\u5219\u8BF7\u8054\u7CFB\u7F51\u7AD9\u7BA1\u7406\u5458\u3002
error-wasm-disabled-on-edge =
    Ruffle \u65E0\u6CD5\u52A0\u8F7D\u6240\u9700\u7684 \u201C.wasm\u201D \u6587\u4EF6\u7EC4\u4EF6\u3002
    \u8981\u89E3\u51B3\u8FD9\u4E2A\u95EE\u9898\uFF0C\u8BF7\u5C1D\u8BD5\u6253\u5F00\u60A8\u7684\u6D4F\u89C8\u5668\u8BBE\u7F6E\uFF0C\u5355\u51FB"\u9690\u79C1\u3001\u641C\u7D22\u548C\u670D\u52A1"\uFF0C\u5411\u4E0B\u6EDA\u52A8\u5E76\u5173\u95ED"\u589E\u5F3A Web \u5B89\u5168\u6027"\u3002
    \u8FD9\u5C06\u5141\u8BB8\u60A8\u7684\u6D4F\u89C8\u5668\u52A0\u8F7D\u6240\u9700\u7684 \u201C.wasm\u201D \u6587\u4EF6\u3002
    \u5982\u679C\u95EE\u9898\u4ECD\u7136\u5B58\u5728\uFF0C\u60A8\u53EF\u80FD\u5FC5\u987B\u4F7F\u7528\u4E0D\u540C\u7684\u6D4F\u89C8\u5668\u3002
error-wasm-unsupported-browser =
    \u60A8\u4F7F\u7528\u7684\u6D4F\u89C8\u5668\u4E0D\u652F\u6301 Ruffle \u8FD0\u884C\u6240\u9700\u7684 WebAssembly \u6269\u5C55\u3002
    \u8BF7\u5207\u6362\u5230\u652F\u6301\u7684\u6D4F\u89C8\u5668\u3002
    \u60A8\u53EF\u4EE5\u5728 Wiki \u4E0A\u627E\u5230\u652F\u6301\u7684\u6D4F\u89C8\u5668\u5217\u8868\u3002
error-javascript-conflict =
    Ruffle \u5728\u8BD5\u56FE\u521D\u59CB\u5316\u65F6\u9047\u5230\u4E86\u4E00\u4E2A\u91CD\u5927\u95EE\u9898\u3002
    \u8FD9\u4E2A\u9875\u9762\u4F3C\u4E4E\u4F7F\u7528\u4E86\u4E0E Ruffle \u51B2\u7A81\u7684 JavaScript \u4EE3\u7801\u3002
    \u5982\u679C\u60A8\u662F\u670D\u52A1\u5668\u7BA1\u7406\u5458\uFF0C\u6211\u4EEC\u5EFA\u8BAE\u60A8\u5C1D\u8BD5\u5728\u7A7A\u767D\u9875\u9762\u4E0A\u52A0\u8F7D\u6587\u4EF6\u3002
error-javascript-conflict-outdated = \u60A8\u4E5F\u53EF\u4EE5\u5C1D\u8BD5\u4E0A\u4F20\u53EF\u80FD\u89C4\u907F\u6B64\u95EE\u9898\u7684\u8F83\u65B0\u7248\u672C\u7684 Ruffle (\u5F53\u524D\u6784\u5EFA\u7248\u672C\u5DF2\u8FC7\u65F6: { $buildDate })\u3002
error-csp-conflict =
    Ruffle \u5728\u8BD5\u56FE\u521D\u59CB\u5316\u65F6\u9047\u5230\u4E86\u4E00\u4E2A\u91CD\u5927\u95EE\u9898\u3002
    \u8BE5\u7F51\u7AD9\u670D\u52A1\u5668\u7684\u5185\u5BB9\u5B89\u5168\u7B56\u7565\u4E0D\u5141\u8BB8\u8FD0\u884C\u6240\u9700\u7684 \u201C.wasm\u201D \u7EC4\u4EF6\u3002
    \u5982\u679C\u60A8\u662F\u670D\u52A1\u5668\u7BA1\u7406\u5458\uFF0C\u8BF7\u67E5\u9605 Ruffle Wiki \u83B7\u53D6\u5E2E\u52A9\u3002
error-url-invalid =
    Ruffle \u65E0\u6CD5\u52A0\u8F7D Flash SWF \u6587\u4EF6\u3002
    \u6700\u6709\u53EF\u80FD\u7684\u539F\u56E0\u662F\u4F20\u9012\u7ED9 Ruffle \u7684 SWF \u6587\u4EF6 URL \u65E0\u6548\u3002
error-unknown =
    Ruffle \u5728\u8BD5\u56FE\u663E\u793A\u6B64 Flash \u5185\u5BB9\u65F6\u9047\u5230\u4E86\u4E00\u4E2A\u91CD\u5927\u95EE\u9898\u3002
    { $outdated ->
        [true] \u5982\u679C\u60A8\u662F\u670D\u52A1\u5668\u7BA1\u7406\u5458\uFF0C\u8BF7\u5C1D\u8BD5\u4E0A\u4F20\u66F4\u65B0\u7684 Ruffle \u7248\u672C (\u5F53\u524D\u7248\u672C\u5DF2\u8FC7\u65F6: { $buildDate }).
       *[false] \u8FD9\u4E0D\u5E94\u8BE5\u53D1\u751F\uFF0C\u56E0\u6B64\u5982\u679C\u60A8\u53EF\u4EE5\u62A5\u544A\u9519\u8BEF\uFF0C\u6211\u4EEC\u5C06\u975E\u5E38\u611F\u8C22\uFF01
    }
`,"save-manager.ftl":`save-delete-prompt = \u786E\u5B9A\u8981\u5220\u9664\u6B64\u5B58\u6863\u5417\uFF1F
save-reload-prompt =
    \u4E3A\u4E86\u907F\u514D\u6F5C\u5728\u7684\u51B2\u7A81\uFF0C{ $action ->
        [delete] \u5220\u9664
       *[replace] \u66FF\u6362
    } \u6B64\u5B58\u6863\u6587\u4EF6\u9700\u8981\u91CD\u65B0\u52A0\u8F7D\u5F53\u524D\u5185\u5BB9\u3002\u662F\u5426\u4ECD\u7136\u7EE7\u7EED\uFF1F
save-download = \u4E0B\u8F7D
save-replace = \u66FF\u6362
save-delete = \u5220\u9664
save-backup-all = \u4E0B\u8F7D\u6240\u6709\u5B58\u6863\u6587\u4EF6
`,"volume-controls.ftl":`volume-controls-mute = \u9759\u97F3
volume-controls-unmute = \u53D6\u6D88\u9759\u97F3
`},"zh-TW":{"context_menu.ftl":`context-menu-download-swf = \u4E0B\u8F09SWF\u6A94\u6848
context-menu-copy-debug-info = \u8907\u88FD\u9664\u932F\u8CC7\u8A0A
context-menu-open-save-manager = \u958B\u555F\u5B58\u6A94\u7BA1\u7406\u5668
context-menu-about-ruffle =
    { $flavor ->
        [extension] \u95DC\u65BCRuffle\u64F4\u5145\u529F\u80FD ({ $version })
       *[other] \u95DC\u65BCRuffle ({ $version })
    }
context-menu-hide = \u96B1\u85CF\u83DC\u55AE
context-menu-exit-fullscreen = \u9000\u51FA\u5168\u87A2\u5E55
context-menu-enter-fullscreen = \u9032\u5165\u5168\u87A2\u5E55
context-menu-volume-controls = \u97F3\u91CF\u63A7\u5236
`,"messages.ftl":`message-cant-embed =
    Ruffle \u7121\u6CD5\u57F7\u884C\u672C\u9801\u9762\u5167\u5D4C\u7684 Flash\u3002
    \u60A8\u53EF\u4EE5\u5617\u8A66\u5728\u55AE\u7368\u7684\u6A19\u7C64\u9801\u4E2D\u958B\u555F\u6A94\u6848\uFF0C\u4EE5\u907F\u514D\u6B64\u554F\u984C\u3002
message-restored-from-bfcache =
    \u60A8\u7684\u700F\u89BD\u5668\u5F9E\u4E4B\u524D\u7684\u6703\u8A71\u4E2D\u9084\u539F\u4E86\u6B64 Flash \u5167\u5BB9\u3002
    \u82E5\u8981\u91CD\u65B0\u958B\u59CB\uFF0C\u8ACB\u91CD\u65B0\u8F09\u5165\u9801\u9762\u3002
panic-title = \u767C\u751F\u4E86\u67D0\u4E9B\u932F\u8AA4 :(
more-info = \u66F4\u591A\u8CC7\u8A0A
run-anyway = \u76F4\u63A5\u57F7\u884C
continue = \u7E7C\u7E8C
report-bug = \u56DE\u5831BUG
update-ruffle = \u66F4\u65B0Ruffle
ruffle-demo = \u7DB2\u9801\u5C55\u793A
ruffle-desktop = \u684C\u9762\u61C9\u7528\u7A0B\u5F0F
ruffle-wiki = \u67E5\u770BRuffle Wiki
enable-hardware-acceleration = \u770B\u8D77\u4F86\u786C\u9AD4\u52A0\u901F\u5DF2\u505C\u7528\u3002\u96D6\u7136 Ruffle \u53EF\u4EE5\u904B\u4F5C\uFF0C\u4F46\u901F\u5EA6\u53EF\u80FD\u5F88\u6162\u3002\u60A8\u53EF\u4EE5\u900F\u904E\u4EE5\u4E0B\u9023\u7D50\u77AD\u89E3\u5982\u4F55\u555F\u7528\u786C\u9AD4\u52A0\u901F\uFF1A
enable-hardware-acceleration-link = FAQ - Chrome\u786C\u9AD4\u52A0\u901F
view-error-details = \u6AA2\u8996\u932F\u8AA4\u8A73\u7D30\u8CC7\u6599
open-in-new-tab = \u958B\u555F\u65B0\u589E\u5206\u9801
click-to-unmute = \u9EDE\u64CA\u4EE5\u53D6\u6D88\u975C\u97F3
clipboard-message-title = \u5728 Ruffle \u4E2D\u8907\u88FD\u548C\u8CBC\u4E0A
clipboard-message-description =
    { $variant ->
       *[unsupported] \u60A8\u7684\u700F\u89BD\u5668\u4E0D\u652F\u63F4\u5B8C\u6574\u7684\u526A\u8CBC\u677F\u5B58\u53D6\u3001
        [access-denied] \u5DF2\u62D2\u7D55\u5B58\u53D6\u526A\u8CBC\u7C3F\u3001
    } \u4F46\u60A8\u53EF\u4EE5\u4F7F\u7528\u9019\u4E9B\u6377\u5F91\u4F86\u4EE3\u66FF\uFF1A
clipboard-message-copy = { " " } \u8907\u88FD
clipboard-message-cut = { " " } \u526A\u4E0B
clipboard-message-paste = { " " } \u8CBC\u4E0A
error-canvas-reload = \u7576\u756B\u5E03\u6E32\u67D3\u5668\u5DF2\u5728\u4F7F\u7528\u4E2D\u6642\uFF0C\u7121\u6CD5\u4F7F\u7528\u756B\u5E03\u6E32\u67D3\u5668\u91CD\u65B0\u8F09\u5165\u3002
error-file-protocol =
    \u60A8\u4F3C\u4E4E\u662F\u5728 \u300Cfile: \u300D\u5354\u5B9A\u4E0A\u57F7\u884C Ruffle\u3002
    \u9019\u4E26\u4E0D\u53EF\u884C\uFF0C\u56E0\u70BA\u700F\u89BD\u5668\u57FA\u65BC\u5B89\u5168\u7406\u7531\u6703\u963B\u64CB\u8A31\u591A\u529F\u80FD\u7684\u904B\u4F5C\u3002
    \u76F8\u53CD\uFF0C\u6211\u5011\u9080\u8ACB\u60A8\u8A2D\u5B9A\u672C\u6A5F\u4F3A\u670D\u5668\uFF0C\u6216\u4F7F\u7528\u7DB2\u9801\u793A\u7BC4\u6216\u684C\u9762\u61C9\u7528\u7A0B\u5F0F\u3002
error-javascript-config =
    \u7531\u65BC JavaScript \u8A2D\u5B9A\u4E0D\u6B63\u78BA\uFF0CRuffle \u9047\u5230\u4E86\u91CD\u5927\u554F\u984C\u3002
    \u5982\u679C\u60A8\u662F\u4F3A\u670D\u5668\u7BA1\u7406\u54E1\uFF0C\u6211\u5011\u9080\u8ACB\u60A8\u6AA2\u67E5\u932F\u8AA4\u7D30\u7BC0\uFF0C\u627E\u51FA\u662F\u54EA\u500B\u53C3\u6578\u51FA\u4E86\u554F\u984C\u3002
    \u60A8\u4E5F\u53EF\u4EE5\u53C3\u8003 Ruffle wiki \u4EE5\u7372\u5F97\u5354\u52A9\u3002
error-wasm-not-found =
    Ruffle \u672A\u80FD\u8F09\u5165\u6240\u9700\u7684 \u300C.wasm\u300D \u6A94\u6848\u5143\u4EF6\u3002
    \u5982\u679C\u60A8\u662F\u4F3A\u670D\u5668\u7BA1\u7406\u54E1\uFF0C\u8ACB\u78BA\u8A8D\u6A94\u6848\u5DF2\u6B63\u78BA\u4E0A\u50B3\u3002
    \u5982\u679C\u554F\u984C\u4ECD\u7136\u5B58\u5728\uFF0C\u60A8\u53EF\u80FD\u9700\u8981\u4F7F\u7528\u300CpublicPath\u300D\u8A2D\u5B9A\uFF1A\u8ACB\u53C3\u95B1 Ruffle wiki \u4EE5\u7372\u5F97\u5354\u52A9\u3002
error-wasm-mime-type =
    Ruffle \u5728\u5617\u8A66\u521D\u59CB\u5316\u6642\u9047\u5230\u91CD\u5927\u554F\u984C\u3002
    \u6B64 Web \u4F3A\u670D\u5668\u7121\u6CD5\u63D0\u4F9B MIME \u985E\u578B\u6B63\u78BA\u7684 \u300C.wasm \u300D\u6A94\u6848\u3002
    \u5982\u679C\u60A8\u662F\u4F3A\u670D\u5668\u7BA1\u7406\u54E1\uFF0C\u8ACB\u53C3\u95B1 Ruffle wiki \u4EE5\u7372\u5F97\u5354\u52A9\u3002
error-invalid-swf =
    Ruffle \u7121\u6CD5\u89E3\u6790\u8ACB\u6C42\u7684\u6A94\u6848\u3002
    \u6700\u53EF\u80FD\u7684\u539F\u56E0\u662F\u8ACB\u6C42\u7684\u6A94\u6848\u4E0D\u662F\u6709\u6548\u7684 SWF\u3002
error-swf-fetch =
    Ruffle \u672A\u80FD\u8F09\u5165 Flash SWF \u6A94\u6848\u3002
    \u6700\u53EF\u80FD\u7684\u539F\u56E0\u662F\u8A72\u6A94\u6848\u5DF2\u4E0D\u5B58\u5728\uFF0C\u56E0\u6B64 Ruffle \u7121\u6CD5\u8F09\u5165\u4EFB\u4F55\u5167\u5BB9\u3002
    \u8ACB\u5617\u8A66\u806F\u7D61\u7DB2\u7AD9\u7BA1\u7406\u54E1\u5C0B\u6C42\u5354\u52A9\u3002
error-swf-cors =
    Ruffle \u672A\u80FD\u8F09\u5165 Flash SWF \u6A94\u6848\u3002
    \u8A2A\u554F fetch \u53EF\u80FD\u5DF2\u88AB CORS \u7B56\u7565\u5C01\u9396\u3002
    \u5982\u679C\u60A8\u662F\u4F3A\u670D\u5668\u7BA1\u7406\u54E1\uFF0C\u8ACB\u53C3\u95B1 Ruffle wiki \u4EE5\u7372\u5F97\u5354\u52A9\u3002
error-wasm-cors =
    Ruffle \u672A\u80FD\u8F09\u5165\u6240\u9700\u7684 \u300C.wasm\u300D \u6A94\u6848\u5143\u4EF6\u3002
    \u8A2A\u554F fetch \u53EF\u80FD\u5DF2\u88AB CORS \u7B56\u7565\u5C01\u9396\u3002
    \u5982\u679C\u60A8\u662F\u4F3A\u670D\u5668\u7BA1\u7406\u54E1\uFF0C\u8ACB\u53C3\u95B1 Ruffle wiki \u4EE5\u7372\u5F97\u5354\u52A9\u3002
error-wasm-invalid =
    Ruffle \u5728\u5617\u8A66\u521D\u59CB\u5316\u6642\u9047\u5230\u91CD\u5927\u554F\u984C\u3002
    \u6B64\u9801\u9762\u4F3C\u4E4E\u6709\u907A\u5931\u6216\u7121\u6548\u7684\u6A94\u6848\uFF0C\u7121\u6CD5\u57F7\u884C Ruffle\u3002
    \u5982\u679C\u60A8\u662F\u4F3A\u670D\u5668\u7BA1\u7406\u54E1\uFF0C\u8ACB\u53C3\u95B1 Ruffle wiki \u4EE5\u7372\u5F97\u5354\u52A9\u3002
error-wasm-download =
    Ruffle \u5728\u5617\u8A66\u521D\u59CB\u5316\u6642\u9047\u5230\u91CD\u5927\u554F\u984C\u3002
    \u9019\u901A\u5E38\u53EF\u4EE5\u81EA\u884C\u89E3\u6C7A\uFF0C\u56E0\u6B64\u60A8\u53EF\u4EE5\u5617\u8A66\u91CD\u65B0\u8F09\u5165\u9801\u9762\u3002
    \u5426\u5247\uFF0C\u8ACB\u806F\u7D61\u7DB2\u7AD9\u7BA1\u7406\u54E1\u3002
error-wasm-disabled-on-edge =
    Ruffle \u672A\u80FD\u8F09\u5165\u6240\u9700\u7684\u300C.wasm \u300D\u6A94\u6848\u5143\u4EF6\u3002
    \u8981\u89E3\u6C7A\u9019\u500B\u554F\u984C\uFF0C\u8ACB\u5617\u8A66\u6253\u958B\u700F\u89BD\u5668\u7684\u8A2D\u5B9A\uFF0C\u6309\u4E00\u4E0B\u300C\u96B1\u79C1\u3001\u641C\u5C0B\u548C\u670D\u52D9\u300D\uFF0C\u5411\u4E0B\u6372\u52D5\uFF0C\u7136\u5F8C\u95DC\u9589\u300C\u52A0\u5F37\u60A8\u5728\u7DB2\u8DEF\u4E0A\u7684\u5B89\u5168\u6027\u300D\u3002
    \u9019\u5C07\u5141\u8A31\u60A8\u7684\u700F\u89BD\u5668\u8F09\u5165\u6240\u9700\u7684\u300C.wasm \u300D\u6A94\u6848\u3002
    \u5982\u679C\u554F\u984C\u4ECD\u7136\u5B58\u5728\uFF0C\u60A8\u53EF\u80FD\u5FC5\u9808\u4F7F\u7528\u5176\u4ED6\u700F\u89BD\u5668\u3002
error-wasm-unsupported-browser =
    \u60A8\u4F7F\u7528\u7684\u700F\u89BD\u5668\u4E0D\u652F\u63F4 Ruffle \u57F7\u884C\u6240\u9700\u7684 WebAssembly \u64F4\u5145\u5957\u4EF6\u3002
    \u8ACB\u5207\u63DB\u5230\u652F\u63F4\u7684\u700F\u89BD\u5668\u3002
    \u60A8\u53EF\u4EE5\u5728 Wiki \u4E0A\u627E\u5230\u652F\u63F4\u7684\u700F\u89BD\u5668\u6E05\u55AE\u3002
error-javascript-conflict =
    Ruffle \u5728\u5617\u8A66\u521D\u59CB\u5316\u6642\u9047\u5230\u91CD\u5927\u554F\u984C\u3002
    \u9019\u500B\u9801\u9762\u4F3C\u4E4E\u4F7F\u7528\u4E86\u8207 Ruffle \u76F8\u885D\u7A81\u7684 JavaScript \u7A0B\u5F0F\u78BC\u3002
    \u5982\u679C\u60A8\u662F\u4F3A\u670D\u5668\u7BA1\u7406\u54E1\uFF0C\u8ACB\u5617\u8A66\u5728\u7A7A\u767D\u9801\u9762\u4E0A\u8F09\u5165\u6A94\u6848\u3002
error-javascript-conflict-outdated = \u60A8\u4E5F\u53EF\u4EE5\u5617\u8A66\u4E0A\u50B3\u8F03\u65B0\u7248\u672C\u7684 Ruffle\uFF0C\u53EF\u80FD\u6703\u907F\u514D\u6B64\u554F\u984C (\u76EE\u524D\u7684\u7248\u672C\u5DF2\u904E\u6642\uFF1A{ $buildDate })\u3002
error-csp-conflict =
    Ruffle \u5728\u5617\u8A66\u521D\u59CB\u5316\u6642\u9047\u5230\u91CD\u5927\u554F\u984C\u3002
    \u6B64\u7DB2\u9801\u4F3A\u670D\u5668\u7684\u5167\u5BB9\u5B89\u5168\u653F\u7B56\u4E0D\u5141\u8A31\u57F7\u884C\u6240\u9700\u7684 \u300C.wasm \u300D\u5143\u4EF6\u3002
    \u5982\u679C\u60A8\u662F\u4F3A\u670D\u5668\u7BA1\u7406\u54E1\uFF0C\u8ACB\u53C3\u95B1 Ruffle wiki \u4EE5\u53D6\u5F97\u5354\u52A9\u3002
error-url-invalid =
    Ruffle \u7121\u6CD5\u8F09\u5165 Flash SWF \u6A94\u6848\u3002
    \u6700\u53EF\u80FD\u7684\u539F\u56E0\u662F\u50B3\u905E\u7D66 Ruffle \u7684 SWF \u6A94\u6848\u7DB2\u5740\u7121\u6548\u3002
error-unknown =
    Ruffle \u5728\u5617\u8A66\u986F\u793A\u6B64 Flash \u5167\u5BB9\u6642\u9047\u5230\u4E86\u91CD\u5927\u554F\u984C\u3002
    { $outdated ->
        [true]  \u5982\u679C\u60A8\u662F\u4F3A\u670D\u5668\u7BA1\u7406\u54E1\uFF0C\u8ACB\u5617\u8A66\u4E0A\u50B3\u8F03\u65B0\u7248\u672C\u7684 Ruffle (\u76EE\u524D\u7684\u7248\u672C\u5DF2\u7D93\u904E\u6642 { $buildDate })\u3002
       *[false] \u9019\u4E0D\u61C9\u8A72\u767C\u751F\uFF0C\u6240\u4EE5\u5982\u679C\u60A8\u80FD\u63D0\u51FA\u932F\u8AA4\uFF0C\u6211\u5011\u6703\u975E\u5E38\u611F\u6FC0\uFF01
    }
`,"save-manager.ftl":`save-delete-prompt = \u4F60\u78BA\u5B9A\u8981\u522A\u9664\u9019\u500B\u5B58\u6A94\u55CE\uFF1F
save-reload-prompt =
    \u552F\u4E00\u65B9\u6CD5\u53EA\u6709 { $action ->
        [delete] \u522A\u9664
       *[replace] \u53D6\u4EE3
    } \u9019\u500B\u5B58\u6A94\u4E0D\u6703\u5B8C\u5168\u53D6\u4EE3\u76F4\u5230\u91CD\u65B0\u555F\u52D5\u3002 \u4F60\u9700\u8981\u7E7C\u7E8C\u55CE?
save-download = \u4E0B\u8F09
save-replace = \u53D6\u4EE3
save-delete = \u522A\u9664
save-backup-all = \u4E0B\u8F09\u6240\u6709\u5B58\u6A94\u6A94\u6848\u3002
`,"volume-controls.ftl":`volume-controls-mute = \u975C\u97F3
volume-controls-unmute = \u53D6\u6D88\u975C\u97F3
`}},at={};for(let[u,e]of Object.entries(Oo)){let t=new _o(u);if(e){for(let[n,a]of Object.entries(e))if(a)for(let o of t.addResource(new Bo(a)))console.error(`Error in text for ${u} ${n}: ${o}`)}at[u]=t}function Wo(u,e,t){let n=at[u];if(n!==void 0){let a=n.getMessage(e);if(a!==void 0&&a.value)return n.formatPattern(a.value,t)}return null}function M(u,e){let t=Mo(navigator.languages,Object.keys(at),{defaultLocale:"en-US"});for(let n in t){let a=Wo(t[n],u,e);if(a)return a}return console.error(`Unknown text key '${u}'`),u}function H(u,e){let t=document.createElement("div");return M(u,e).split(`
`).forEach(n=>{let a=document.createElement("p");a.innerText=n,t.appendChild(a)}),t}function qo(u,e=M){for(let t of u.querySelectorAll("[data-i18n-key]"))t.textContent=e(t.dataset.i18nKey);for(let t of u.querySelectorAll("[data-i18n-title-key]"))t.setAttribute("title",e(t.dataset.i18nTitleKey))}h(),h();var ir="application/x-shockwave-flash",sr="application/futuresplash",lr="application/x-shockwave-flash2-preview",cr="application/vnd.adobe.flash.movie",Lo="clsid:D27CDB6E-AE6D-11cf-96B8-444553540000";function $o(u){let e="";try{e=new URL(u,"https://example.com").pathname}catch{}if(e&&e.length>=4){let t=e.slice(-4).toLowerCase();if(t===".swf"||t===".spl")return!0}return!1}function Uo(u,e){switch(u=u.toLowerCase(),u){case ir.toLowerCase():case sr.toLowerCase():case lr.toLowerCase():case cr.toLowerCase():return!0;default:if(e)switch(u){case"application/octet-stream":case"binary/octet-stream":return!0}}return!1}function _r(u,e){let t=$o(u);return e?Uo(e,t):t}function No(u){let e=u.pathname;return e.substring(e.lastIndexOf("/")+1)}h();var ot=null,vu=!1;try{if(document.currentScript instanceof HTMLScriptElement&&document.currentScript.src!==""){let u=document.currentScript.src;!u.endsWith(".js")&&!u.endsWith("/")&&(u+="/"),ot=new URL(".",u),vu=ot.protocol.includes("extension")}}catch(u){console.warn("Unable to get currentScript URL",u)}h();var Fe="https://ruffle.rs";h();var fr=class extends Error{constructor(u,e){super(`Failed to fetch ${u}`),this.swfUrl=u,this.statusNotOk=e,this.swfUrl=u,this.statusNotOk=e}},dr=class extends Error{constructor(u){super(`Not a valid swf: ${u}`)}},it=class extends Error{constructor(u){super("Failed to load Ruffle WASM"),this.cause=u}},br=class extends Error{constructor(u){super(`Failed to begin SWF load: ${u}`)}},mr=class extends Error{constructor(u){super(`Invalid options: ${u}`)}};h();var Y=eu(X(),1),gr=eu(a4(),1);function Vo({action:u,showDetails:e,errorArray:t,errorText:n,swfUrl:a}){if(u.type==="show_details")return(0,Y.jsx)("li",{children:(0,Y.jsx)("a",{href:"#",id:"panic-view-details",onClick:o=>{o.preventDefault(),e()},children:M("view-error-details")})});if(u.type==="open_link")return(0,Y.jsx)("li",{children:(0,Y.jsx)("a",{href:u.url,target:"_top",children:u.label})});{let o;document.location.protocol.includes("extension")&&a?o=a.href:o=document.location.href,o=o.split(/[?#]/,1)[0];let i=`Error on ${o}`,s=`https://github.com/ruffle-rs/ruffle/issues/new?title=${encodeURIComponent(i)}&template=error_report.md&labels=error-report&body=`,l=encodeURIComponent(n);return t.stackIndex>-1&&String(s+l).length>8195&&(t[t.stackIndex]=null,t.avmStackIndex>-1&&(t[t.avmStackIndex]=null),l=encodeURIComponent(t.join(""))),s+=l,(0,Y.jsx)("li",{children:(0,Y.jsx)("a",{href:s,target:"_top",children:M("report-bug")})})}}function st(){let u=new Date(ru.buildDate),e=new Date;return e.setMonth(e.getMonth()-6),e>u}var z={OpenDemo:{type:"open_link",url:Fe+"/demo",label:M("ruffle-demo")},DownloadDesktop:{type:"open_link",url:Fe+"/downloads#desktop-app",label:M("ruffle-desktop")},UpdateRuffle:{type:"open_link",url:Fe+"/downloads",label:M("update-ruffle")},CreateReport:{type:"create_report"},ShowDetails:{type:"show_details"},createReportOrUpdate(){return st()?this.UpdateRuffle:this.CreateReport},openWiki(u,e){return{type:"open_link",url:`https://github.com/ruffle-rs/ruffle/wiki/${u}`,label:e??M("ruffle-wiki")}}};function Ho(u){if(u instanceof fr)return u.swfUrl&&!u.swfUrl.protocol.includes("http")?{body:H("error-file-protocol"),actions:[z.OpenDemo,z.DownloadDesktop]}:window.location.origin===u.swfUrl?.origin||u.statusNotOk||window.location.protocol.includes("extension")?{body:H("error-swf-fetch"),actions:[z.ShowDetails]}:{body:H("error-swf-cors"),actions:[z.openWiki("Using-Ruffle#configure-cors-header"),z.ShowDetails]};if(u instanceof dr)return{body:H("error-invalid-swf"),actions:[z.ShowDetails]};if(u instanceof it){if(window.location.protocol==="file:")return{body:H("error-file-protocol"),actions:[z.OpenDemo,z.DownloadDesktop]};let e=String(u.cause.message).toLowerCase();if(e.includes("mime"))return{body:H("error-wasm-mime-type"),actions:[z.openWiki("Using-Ruffle#configure-webassembly-mime-type"),z.ShowDetails]};if(e.includes("networkerror")||e.includes("failed to fetch")||e.includes("load failed"))return{body:H("error-wasm-cors"),actions:[z.openWiki("Using-Ruffle#configure-cors-header"),z.ShowDetails]};if(e.includes("disallowed by embedder"))return{body:H("error-csp-conflict"),actions:[z.openWiki("Using-Ruffle#configure-wasm-csp"),z.ShowDetails]};if(u.cause.name==="CompileError"&&e.includes("bad type"))return{body:H("error-wasm-unsupported-browser"),actions:[z.openWiki("#web"),z.ShowDetails]};if(u.cause.name==="CompileError"||e.includes("failed to execute 'compile' on 'webassembly'"))return{body:H("error-wasm-invalid"),actions:[z.openWiki("Using-Ruffle#addressing-a-compileerror"),z.ShowDetails]};if((e.includes("could not download wasm module")||e.includes("webassembly compilation aborted"))&&u.cause.name==="TypeError")return{body:H("error-wasm-download"),actions:[z.ShowDetails]};if(u.cause.name==="TypeError"){let t=H("error-javascript-conflict");return st()&&t.appendChild(H("error-javascript-conflict-outdated",{buildDate:ru.buildDate})),{body:t,actions:[z.createReportOrUpdate(),z.ShowDetails]}}return navigator.userAgent.includes("Edg")&&e.includes("webassembly is not defined")?{body:H("error-wasm-disabled-on-edge"),actions:[z.openWiki("Frequently-Asked-Questions-For-Users#edge-webassembly-error",M("more-info")),z.ShowDetails]}:{body:H("error-wasm-not-found"),actions:[z.openWiki("Using-Ruffle#configuration-options"),z.ShowDetails]}}if(u instanceof mr)return{body:H("error-javascript-config"),actions:[z.openWiki("Using-Ruffle#javascript-api"),z.ShowDetails]};if(u instanceof br){let e=String(u.message).toLowerCase();if(e.includes("is not a valid url")||e.includes("invalid url")||e.includes("invalid base url")){let t;try{new URL(document.baseURI),t=!0}catch{t=!1}return t?{body:H("error-url-invalid"),actions:[z.ShowDetails]}:{body:H("error-javascript-conflict"),actions:[z.ShowDetails]}}}return{body:H("error-unknown",{buildDate:ru.buildDate,outdated:String(st)}),actions:[z.createReportOrUpdate(),z.ShowDetails]}}function Go(u,e,t,n){let a=t.join(""),{body:o,actions:i}=Ho(e),s=(0,gr.createRef)(),l=(0,gr.createRef)(),d=()=>{s.current.classList.remove("hidden")};u.textContent="",u.appendChild((0,Y.jsxs)("div",{id:"panic",children:[(0,Y.jsx)("div",{id:"panic-title",children:M("panic-title")}),(0,Y.jsx)("div",{id:"panic-body",children:o}),(0,Y.jsx)("div",{id:"panic-footer",children:(0,Y.jsx)("ul",{children:i.map(p=>Vo({action:p,showDetails:d,errorText:a,errorArray:t,swfUrl:n}))})}),(0,Y.jsx)("div",{id:"panic-details-modal",class:"hidden",ref:s,children:(0,Y.jsxs)("div",{id:"panic-details-content",children:[(0,Y.jsx)("span",{class:"panic-copy-button",title:"Copy to clipboard",ref:l,onClick:()=>{l.current&&(navigator.clipboard?.writeText(a),l.current.classList.add("copied"),setTimeout(()=>{l.current?.classList.remove("copied")},2e3))}}),(0,Y.jsx)("span",{class:"close-modal",onClick:()=>s.current.classList.add("hidden")}),(0,Y.jsx)("textarea",{readOnly:!0,children:a})]})})]}))}h();var Jo="./ruffle_web_bg.QDRSAAAZ.wasm",Ko="./ruffle_web-wasm_mvp_bg.UMWKJ7EM.wasm";h();var Zo=async()=>WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,5,3,1,0,1,10,14,1,12,0,65,0,65,0,65,0,252,10,0,0,11])),Qo=async()=>WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,7,1,5,0,208,112,26,11])),Yo=async()=>WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,12,1,10,0,67,0,0,0,0,252,0,26,11])),Xo=async()=>WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,8,1,6,0,65,0,192,26,11])),ui=async()=>WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]));yt(),h();function Er(u){let e=ot?.href??"";return!vu&&"publicPath"in u&&u.publicPath!==null&&u.publicPath!==void 0&&(e=u.publicPath),e!==""&&!e.endsWith("/")&&(e+="/"),e}async function ei(u){Hr();let e=(await Promise.all([Zo(),ui(),Yo(),Xo(),Qo()])).every(Boolean);e||console.log("Some WebAssembly extensions are NOT available, falling back to the vanilla WebAssembly module"),je.options.onFirstLoad?.(),je.options.onFirstLoad=()=>{};let{default:t,RuffleInstanceBuilder:n,ZipWriter:a}=await(e?Promise.resolve().then(()=>(G4(),St)):Promise.resolve().then(()=>(Ta(),fn))),o,i;{let l=new URL(Er(window.RufflePlayer?.config??{}),document.baseURI);i=e?new URL(Jo,l):new URL(Ko,l)}let s=await fetch(i);if(u&&typeof ReadableStreamDefaultController=="function"){let l=s?.headers?.get("content-length")||"",d=0,p=parseInt(l);o=new Response(new ReadableStream({async start(x){let S=s.body?.getReader();if(!S)throw"Response had no body";for(u(d,p);;){let{done:Q,value:nu}=await S.read();if(Q)break;nu?.byteLength&&(d+=nu?.byteLength),x.enqueue(nu),u(d,p)}x.close()}}),s)}else o=s;return await t({module_or_path:o}),[n,a]}var lt=null;async function ti(u){lt===null&&(lt=ei(u));let e=await lt;return[new e[0],()=>new e[1]]}h(),h();function ni(u,e,t){let n=[],a=0,o=0;for(;a<u.length&&o<e.length;){let i=u[a],s=e[o];t(i,s)<=0?(n.push(i),a++):(n.push(s),o++)}for(;a<u.length;)n.push(u[a++]);for(;o<e.length;)n.push(e[o++]);return n}function ri(u,e){if(u===e)return 0;let t=u.compareDocumentPosition(e);return t&Node.DOCUMENT_POSITION_FOLLOWING?-1:t&Node.DOCUMENT_POSITION_PRECEDING?1:0}function ai(u){let e=["ruffle-embed"];for(let t=1;t<=u;t++)e.push(`ruffle-embed-${t}`);return e.join(", ")}function oi(u){let e=Object.getOwnPropertyDescriptor(Document.prototype,"embeds");if(!e?.get)return;let t=Symbol("ruffle_embeds_cache");Object.defineProperty(Document.prototype,"embeds",{get(){let n=this,a=n[t];if(a)return a;let o=null,i=()=>{let p=e.get.call(this),x=ai(u),S=Array.from(this.querySelectorAll(x));return ni(Array.from(p),S,ri)},s=()=>(o!==null||(o=i(),queueMicrotask(()=>{o=null})),o),l=Object.create(HTMLCollection.prototype);Object.defineProperty(l,"length",{enumerable:!0,configurable:!0,get(){return s().length}}),l.item=function(p){return s()[p]??null},l.namedItem=function(p){let x=s();for(let S of x){let Q=S;if(p&&(Q.getAttribute("name")===p||Q.id===p))return Q}return null},l[Symbol.iterator]=function*(){for(let p of s())yield p};let d=new Proxy(l,{get(p,x,S){if(typeof x=="string"){let Q=Number(x);if(!Number.isNaN(Q)&&Q>=0)return s()[Q];if(Reflect.has(p,x))return Reflect.get(p,x,S);let nu=p.namedItem(x);if(nu)return nu}return Reflect.get(p,x,S)},has(p,x){if(typeof x=="string"){let S=Number(x);return!Number.isNaN(S)&&S>=0?S<s().length:Reflect.has(p,x)?!0:p.namedItem(x)!==null}return Reflect.has(p,x)},ownKeys(){let p=s().length,x=[];for(let S=0;S<p;S++)x.push(String(S));return x},getOwnPropertyDescriptor(p,x){if(typeof x=="string"){let S=Number(x);if(!Number.isNaN(S)&&S>=0&&S<s().length)return{enumerable:!0,configurable:!0,writable:!1,value:s()[S]}}return Reflect.getOwnPropertyDescriptor(p,x)}});return d[t]=!0,n[t]=d,d},configurable:!0,enumerable:!0})}var ii=999,ct={};function si(u){let e=ct[u];return e!==void 0?{internalName:u,name:e.name,class:e.class}:null}function _t(u,e){let t=ct[u];if(t!==void 0){if(t.class!==e)throw new Error("Internal naming conflict on "+u);return t.name}let n=0;if(window.customElements!==void 0)for(;n<ii;){let a=u;if(n>0&&(a=a+"-"+n),window.customElements.get(a)!==void 0){n+=1;continue}else window.customElements.define(a,e),u==="ruffle-embed"&&oi(n);return ct[u]={class:e,name:a,internalName:u},a}throw new Error("Failed to assign custom element "+u)}h();function T(u){return u!=null}function li(u,e){if(T(e.allowScriptAccess)&&u.setAllowScriptAccess(e.allowScriptAccess),T(e.backgroundColor)&&u.setBackgroundColor(ci(e.backgroundColor)),T(e.upgradeToHttps)&&u.setUpgradeToHttps(e.upgradeToHttps),T(e.compatibilityRules)&&u.setCompatibilityRules(e.compatibilityRules),T(e.letterbox)&&u.setLetterbox(e.letterbox.toLowerCase()),T(e.base)&&u.setBaseUrl(e.base),T(e.menu)&&u.setShowMenu(e.menu),T(e.allowFullscreen)&&u.setAllowFullscreen(e.allowFullscreen),T(e.salign)&&u.setStageAlign(e.salign.toLowerCase()),T(e.forceAlign)&&u.setForceAlign(e.forceAlign),T(e.quality)?u.setQuality(e.quality.toLowerCase()):fi()&&(console.log("Running on a mobile device; defaulting to low quality"),u.setQuality("low")),T(e.scale)&&u.setScale(e.scale.toLowerCase()),T(e.forceScale)&&u.setForceScale(e.forceScale),T(e.frameRate)&&u.setFrameRate(e.frameRate),T(e.wmode)&&u.setWmode(e.wmode),T(e.logLevel)&&u.setLogLevel(e.logLevel),T(e.maxExecutionDuration)&&u.setMaxExecutionDuration(_i(e.maxExecutionDuration)),T(e.playerVersion)&&u.setPlayerVersion(e.playerVersion),T(e.preferredRenderer)&&u.setPreferredRenderer(e.preferredRenderer),T(e.openUrlMode)&&u.setOpenUrlMode(e.openUrlMode.toLowerCase()),T(e.allowNetworking)&&u.setAllowNetworking(e.allowNetworking.toLowerCase()),T(e.credentialAllowList)&&u.setCredentialAllowList(e.credentialAllowList),T(e.playerRuntime)&&u.setPlayerRuntime(e.playerRuntime),T(e.socketProxy))for(let t of e.socketProxy)u.addSocketProxy(t.host,t.port,t.proxyUrl);if(T(e.gamepadButtonMapping))for(let[t,n]of Object.entries(e.gamepadButtonMapping))u.addGamepadButtonMapping(t,n);if(T(e.urlRewriteRules))for(let[t,n]of e.urlRewriteRules)if(t instanceof RegExp)u.addUrlRewriteRule(t,n);else{let a=t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),o=new RegExp(`^${a}$`),i=n.replace(/\$/g,"$$$$");u.addUrlRewriteRule(o,i)}T(e.scrollingBehavior)&&u.setScrollingBehavior(e.scrollingBehavior),T(e.deviceFontRenderer)&&u.setDeviceFontRenderer(e.deviceFontRenderer)}function ci(u){if(u.startsWith("#")&&(u=u.substring(1)),u.length<6)return;let e=0;for(let t=0;t<6;t++){let n=parseInt(u[t],16);isNaN(n)?e=e<<4:e=e<<4|n}return e}function _i(u){return typeof u=="number"?u:u.secs}function fi(){return typeof window.orientation<"u"}var di=/^\s*(\d+(\.\d+)?(%)?)/,s0=!1;function ft(u){if(u==null)return{};u instanceof URLSearchParams||(u=new URLSearchParams(u));let e={};for(let[t,n]of u)e[t]=n.toString();return e}var pr=class{constructor(u,e){this.x=u,this.y=e}distanceTo(u){let e=u.x-this.x,t=u.y-this.y;return Math.sqrt(e*e+t*t)}},dt=class Ie{constructor(e,t,n){this.contextMenuForceDisabled=!1,this.isTouch=!1,this.contextMenuSupported=!1,this._suppressContextMenu=!1,this.panicked=!1,this.rendererDebugInfo="",this.longPressTimer=null,this.pointerDownPosition=null,this.pointerMoveMaxDistance=0,this.onFSCommand=[],this.config={},this.SaveRow=({rowKey:i,solName:s,solData:l})=>(0,N.jsxs)("tr",{children:[(0,N.jsx)("td",{title:i,children:s}),(0,N.jsx)("td",{children:(0,N.jsx)("span",{class:"save-option",id:"download-save",title:M("save-download"),onClick:()=>pt(mi(l,"application/octet-stream"),s+".sol")})}),(0,N.jsxs)("td",{children:[(0,N.jsx)("input",{type:"file",accept:".sol",class:"replace-save",id:"replace-save-"+i,onChange:d=>this.replaceSOL(d,i)}),(0,N.jsx)("label",{for:"replace-save-"+i,class:"save-option",id:"replace-save",title:M("save-replace")})]}),(0,N.jsx)("td",{children:(0,N.jsx)("span",{class:"save-option",id:"delete-save",title:M("save-delete"),onClick:()=>this.deleteSave(i)})})]}),this.element=e,this.debugPlayerInfo=t,this.onCallbackAvailable=n,this.shadow=this.element.attachShadow({mode:"open",delegatesFocus:!0}),this.shadow.appendChild(cu.content.cloneNode(!0)),this.dynamicStyles=this.shadow.getElementById("dynamic-styles"),this.container=this.shadow.getElementById("container"),this.playButton=this.shadow.getElementById("play-button"),this.playButton.addEventListener("click",()=>this.play()),this.unmuteOverlay=this.shadow.getElementById("unmute-overlay"),this.splashScreen=this.shadow.getElementById("splash-screen"),this.virtualKeyboard=this.shadow.getElementById("virtual-keyboard"),this.virtualKeyboard.addEventListener("input",this.virtualKeyboardInput.bind(this)),this.saveManager=this.shadow.getElementById("save-manager"),this.videoModal=this.shadow.getElementById("video-modal"),this.hardwareAccelerationModal=this.shadow.getElementById("hardware-acceleration-modal"),this.volumeControls=this.shadow.getElementById("volume-controls-modal"),this.clipboardModal=this.shadow.getElementById("clipboard-modal"),this.addModalJavaScript(this.saveManager),this.addModalJavaScript(this.volumeControls),this.addModalJavaScript(this.videoModal),this.addModalJavaScript(this.hardwareAccelerationModal),this.addModalJavaScript(this.clipboardModal),this.volumeSettings=new bi(!1,100),this.addVolumeControlsJavaScript(this.volumeControls);let a=this.saveManager.querySelector(".modal-button");a&&a.addEventListener("click",this.backupSaves.bind(this)),this.contextMenuOverlay=this.shadow.getElementById("context-menu-overlay"),this.contextMenuElement=this.shadow.getElementById("context-menu");let o=i=>{i.preventDefault(),i.stopPropagation()};this.contextMenuElement.addEventListener("contextmenu",o),this.contextMenuElement.addEventListener("click",o),this.localize(),window.addEventListener("languagechange",()=>this.localize()),document.documentElement.addEventListener("pointerdown",this.checkIfTouch.bind(this)),this.element.addEventListener("contextmenu",this.showContextMenu.bind(this)),this.container.addEventListener("pointerdown",this.pointerDown.bind(this)),this.container.addEventListener("pointermove",this.checkLongPressMovement.bind(this)),this.container.addEventListener("pointerup",this.checkLongPress.bind(this)),this.container.addEventListener("pointercancel",this.clearLongPressTimer.bind(this)),this.element.addEventListener("fullscreenchange",this.fullScreenChange.bind(this)),this.element.addEventListener("webkitfullscreenchange",this.fullScreenChange.bind(this)),this.instance=null,this.newZipWriter=null,this._readyState=ae.HaveNothing,this.metadata=null,this.lastActivePlayingState=!1,this.backgroundWorker=null,this.setupTabVisibilityHandling()}addFSCommandHandler(e){this.onFSCommand.push(e)}callFSCommand(e,t){if(this.onFSCommand.length===0)return!1;for(let n of this.onFSCommand)n(e,t);return!0}addModalJavaScript(e){let t=e.querySelector("#video-holder"),n=()=>{e.classList.add("hidden"),t&&(t.textContent="")};e.parentNode.addEventListener("click",n);let a=e.querySelector(".modal-area");a&&a.addEventListener("click",i=>i.stopPropagation());let o=e.querySelector(".close-modal");o&&o.addEventListener("click",n)}addVolumeControlsJavaScript(e){let t=e.querySelector("#mute-checkbox"),n=e.querySelector("#volume-mute"),a=[e.querySelector("#volume-min"),e.querySelector("#volume-mid"),e.querySelector("#volume-max")],o=e.querySelector("#volume-slider"),i=e.querySelector("#volume-slider-text"),s=()=>{if(this.volumeSettings.isMuted)n.style.display="inline",a.forEach(l=>{l.style.display="none"});else{n.style.display="none";let l=Math.round(this.volumeSettings.volume/50);a.forEach((d,p)=>{d.style.display=p===l?"inline":"none"})}};t.checked=this.volumeSettings.isMuted,o.disabled=t.checked,o.valueAsNumber=this.volumeSettings.volume,i.textContent=o.value+"%",s(),t.addEventListener("change",()=>{o.disabled=t.checked,this.volumeSettings.isMuted=t.checked,this.instance?.set_volume(this.volumeSettings.get_volume()),s()}),o.addEventListener("input",()=>{i.textContent=o.value+"%",this.volumeSettings.volume=o.valueAsNumber,this.instance?.set_volume(this.volumeSettings.get_volume()),s()})}localize(){qo(this.shadow),this.contextMenuElement.dir=Ei()}setupTabVisibilityHandling(){document.addEventListener("visibilitychange",()=>{if(!this.instance)return;let e=this.loadedConfig?.backgroundExecutionMode??ie.None;document.hidden?(this.lastActivePlayingState=this.instance.is_playing(),e===ie.MainThread?(this.instance.enable_background_tick_mode(),this.lastActivePlayingState&&this.startBackgroundTick()):this.instance.pause()):(e===ie.MainThread&&(this.stopBackgroundTick(),this.instance.restart_animation_loop()),this.lastActivePlayingState&&this.instance.play(),this.instance.audio_context()?.resume())})}startBackgroundTick(){let e=`
            const intervalMs = ${1e3/(this.metadata?.frameRate||24)};
            self.onmessage = () => {
                setTimeout(() => self.postMessage("tick"), intervalMs);
            };
            setTimeout(() => self.postMessage("tick"), intervalMs);
        `;try{let t=new Blob([e],{type:"application/javascript"}),n=URL.createObjectURL(t),a=new Worker(n);URL.revokeObjectURL(n),this.backgroundWorker=a,a.onmessage=()=>{this.backgroundWorker===a&&(this.instance?.tick_for_background(performance.now()),a.postMessage("ack"))}}catch(t){console.warn("Unable to create background Worker:",t),this.instance?.pause()}}stopBackgroundTick(){this.backgroundWorker?.terminate(),this.backgroundWorker=null}updateStyles(){if(this.dynamicStyles.sheet){if(this.dynamicStyles.sheet.cssRules)for(let a=this.dynamicStyles.sheet.cssRules.length-1;a>=0;a--)this.dynamicStyles.sheet.deleteRule(a);let e=this.element.attributes.getNamedItem("align");if(e!=null){let a=e.value.toLowerCase(),o=(()=>{switch(a){case"right":return"vertical-align: top; float: right;";case"left":return"vertical-align: top; float: left;";case"bottom":return"vertical-align: baseline;";case"top":return"vertical-align: top;";case"center":return"vertical-align: middle; vertical-align: -moz-middle-with-baseline;";case"middle":return"vertical-align: middle; vertical-align: -webkit-baseline-middle; vertical-align: -moz-middle-with-baseline;";case"absbottom":return"vertical-align: bottom;";case"absmiddle":case"abscenter":return"vertical-align: middle;";case"texttop":return"vertical-align: text-top;";default:return""}})();o&&this.dynamicStyles.sheet.insertRule(`:host { ${o} }`)}let t=this.element.attributes.getNamedItem("width");if(t!=null){let a=Ie.htmlDimensionToCssDimension(t.value);a!==null&&this.dynamicStyles.sheet.insertRule(`:host { width: ${a}; }`)}let n=this.element.attributes.getNamedItem("height");if(n!=null){let a=Ie.htmlDimensionToCssDimension(n.value);a!==null&&this.dynamicStyles.sheet.insertRule(`:host { height: ${a}; }`)}}}isUnusedFallbackObject(){let e=si("ruffle-object");if(e!==null){let t=this.element.parentNode;for(;t!==document&&t!==null;){if(t.nodeName===e.name)return!0;t=t.parentNode}}return!1}async ensureFreshInstance(){this.destroy(),this.loadedConfig&&this.loadedConfig.splashScreen!==!1&&this.loadedConfig.preloader!==!1&&this.showSplashScreen(),this.loadedConfig&&this.loadedConfig.preloader===!1&&console.warn("The configuration option preloader has been replaced with splashScreen. If you own this website, please update the configuration."),this.loadedConfig&&this.loadedConfig.maxExecutionDuration&&typeof this.loadedConfig.maxExecutionDuration!="number"&&console.warn("Configuration: An obsolete format for duration for 'maxExecutionDuration' was used, please use a single number indicating seconds instead. For instance '15' instead of '{secs: 15, nanos: 0}'."),this.loadedConfig&&typeof this.loadedConfig.contextMenu=="boolean"&&console.warn('The configuration option contextMenu no longer takes a boolean. Use "on", "off", or "rightClickOnly".');let[e,t]=await ti(this.onRuffleDownloadProgress.bind(this)).catch(o=>{console.error(`Serious error loading Ruffle: ${o}`);let i=new it(o);throw this.panic(i),i});if(this.newZipWriter=t,li(e,this.loadedConfig||{}),e.setVolume(this.volumeSettings.get_volume()),this.loadedConfig?.fontSources)for(let o of this.loadedConfig.fontSources)try{let i=await fetch(o);e.addFont(o,new Uint8Array(await i.arrayBuffer()))}catch(i){console.warn(`Couldn't download font source from ${o}`,i)}for(let o in this.loadedConfig?.defaultFonts){let i=this.loadedConfig.defaultFonts[o];i&&e.setDefaultFont(o,i)}this.instance=await e.build(this.container,this).catch(o=>{throw console.error(`Serious error loading Ruffle: ${o}`),this.panic(o),o}),this.rendererDebugInfo=this.instance.renderer_debug_info(),this.rendererDebugInfo.includes("Adapter Device Type: Cpu")&&this.container.addEventListener("mouseover",this.openHardwareAccelerationModal.bind(this),{once:!0});let n=this.instance.renderer_name(),a=this.instance.constructor;if(console.log("%cNew Ruffle instance created (Version: "+ru.versionName+" | WebAssembly extensions: "+(a.is_wasm_simd_used()?"ON":"OFF")+" | Used renderer: "+(n??"")+")","background: #37528C; color: #FFAD33"),this.audioState()!=="running"&&(this.container.style.visibility="hidden",await new Promise(o=>{window.setTimeout(()=>{o()},200)}),this.container.style.visibility=""),this.unmuteAudioContext(),!this.loadedConfig||this.loadedConfig.autoplay===De.On||this.loadedConfig.autoplay!==De.Off&&this.audioState()==="running"){if(this.play(),this.audioState()!=="running"){(!this.loadedConfig||this.loadedConfig.unmuteOverlay!==n0.Hidden)&&(this.unmuteOverlay.style.display="block"),this.container.addEventListener("click",this.unmuteOverlayClicked.bind(this),{once:!0});let o=this.instance?.audio_context();o&&(o.onstatechange=()=>{o.state==="running"&&this.unmuteOverlayClicked(),o.onstatechange=null})}}else this.playButton.style.display="block"}onRuffleDownloadProgress(e,t){let n=this.splashScreen.querySelector(".loadbar-inner"),a=this.splashScreen.querySelector(".loadbar");Number.isNaN(t)?a&&(a.style.display="none"):n.style.width=`${100*(e/t)}%`}destroy(){this.instance&&(this.stopBackgroundTick(),this.instance.destroy(),this.instance=null,this.metadata=null,this._readyState=ae.HaveNothing,console.log("Ruffle instance destroyed."))}checkOptions(e){if(typeof e=="string")return{url:e};let t=(n,a)=>{if(!n){let o=new mr(a);throw this.panic(o),o}};return t(e!==null&&typeof e=="object","Argument 0 must be a string or object"),t("url"in e||"data"in e,"Argument 0 must contain a `url` or `data` key"),t(!("url"in e)||typeof e.url=="string","`url` must be a string"),e}async reload(){if(this.loadedConfig)await this.load(this.loadedConfig);else throw new Error("Cannot reload if load wasn't first called")}async reloadWithCanvasRenderer(){if(this.loadedConfig&&this.loadedConfig.preferredRenderer!==a0.Canvas){let e={...this.loadedConfig,preferredRenderer:a0.Canvas};await this.load(e)}else if(this.loadedConfig)this.panic(new Error(M("error-canvas-reload")));else throw new Error("Cannot reload if load wasn't first called")}async load(e,t=!1){if(e=this.checkOptions(e),!this.element.isConnected||this.isUnusedFallbackObject()){console.warn("Ignoring attempt to play a disconnected or suspended Ruffle element");return}if(!Et(this.element))try{this.loadedConfig={...Oa,...t&&"url"in e?{allowScriptAccess:hr("samedomain",e.url)}:{},...window.RufflePlayer?.config??{},...this.config,...e},this.loadedConfig.backgroundColor&&this.loadedConfig.wmode!==r0.Transparent&&(this.container.style.backgroundColor=this.loadedConfig.backgroundColor),await this.ensureFreshInstance(),"url"in e?(console.log(`Loading SWF file ${e.url}`),this.swfUrl=new URL(e.url,document.baseURI),this.instance.stream_from(this.swfUrl.href,ft(e.parameters))):"data"in e&&(console.log("Loading SWF data"),delete this.swfUrl,this.instance.load_data(new Uint8Array(e.data),ft(e.parameters),e.swfFileName||"movie.swf"))}catch(n){console.error(`Serious error occurred loading SWF file: ${n}`);let a=new br(n);throw this.panic(a),a}}play(){this.instance&&(this.instance.play(),this.playButton.style.display="none")}get isPlaying(){return this.instance?this.instance.is_playing():!1}get volume(){return this.instance?this.instance.volume():1}set volume(e){this.instance&&this.instance.set_volume(e)}get fullscreenEnabled(){return!!(document.fullscreenEnabled||document.webkitFullscreenEnabled)}get isFullscreen(){return(document.fullscreenElement||document.webkitFullscreenElement)===this.element}setFullscreen(e){this.fullscreenEnabled&&e!==this.isFullscreen&&(e?this.enterFullscreen():this.exitFullscreen())}enterFullscreen(){let e={navigationUI:"hide"};this.element.requestFullscreen?this.element.requestFullscreen(e):this.element.webkitRequestFullscreen?this.element.webkitRequestFullscreen(e):this.element.webkitRequestFullScreen&&this.element.webkitRequestFullScreen(e)}exitFullscreen(){document.exitFullscreen?document.exitFullscreen():document.webkitExitFullscreen?document.webkitExitFullscreen():document.webkitCancelFullScreen&&document.webkitCancelFullScreen()}fullScreenChange(){if(this.isFullscreen&&screen.orientation&&typeof screen.orientation.lock=="function"){let e=this.loadedConfig?.fullScreenAspectRatio?.toLowerCase()??"";["portrait","landscape","any"].includes(e)&&screen.orientation.lock(e).catch(()=>{})}else try{screen.orientation.unlock()}catch{}this.instance?.set_fullscreen(this.isFullscreen)}checkIfTouch(e){this.isTouch=e.pointerType==="touch"||e.pointerType==="pen"}confirmReloadSave(e,t,n){if(l0(t)&&localStorage[e]){if(!n&&!confirm(M("save-delete-prompt")))return;let a=this.swfUrl?this.swfUrl.pathname:"",o=this.swfUrl?this.swfUrl.hostname:document.location.hostname,i=e.split("/").slice(1,-1).join("/");if(a.includes(i)&&e.startsWith(o)){confirm(M("save-reload-prompt",{action:n?"replace":"delete"}))&&this.loadedConfig&&(this.destroy(),n?localStorage.setItem(e,t):localStorage.removeItem(e),this.reload(),this.populateSaves(),this.saveManager.classList.add("hidden"));return}n?localStorage.setItem(e,t):localStorage.removeItem(e),this.populateSaves(),this.saveManager.classList.add("hidden")}}replaceSOL(e,t){let n=e.target,a=new FileReader;a.addEventListener("load",()=>{if(a.result&&typeof a.result=="string"){let o=new RegExp("data:.*;base64,"),i=a.result.replace(o,"");this.confirmReloadSave(t,i,!0)}}),n&&n.files&&n.files.length>0&&n.files[0]&&a.readAsDataURL(n.files[0])}checkSaves(){if(!this.saveManager.querySelector("#local-saves"))return!1;try{if(localStorage===null)return!1}catch{return!1}return Object.keys(localStorage).some(e=>{let t=e.split("/").pop(),n=localStorage.getItem(e);return t&&n&&l0(n)})}deleteSave(e){let t=localStorage.getItem(e);t&&this.confirmReloadSave(e,t,!1)}populateSaves(){if(!this.checkSaves())return;let e=this.saveManager.querySelector("#local-saves");e.textContent="",Object.keys(localStorage).forEach(t=>{let n=t.split("/").pop(),a=localStorage.getItem(t);n&&a&&l0(a)&&e.appendChild((0,N.jsx)(this.SaveRow,{rowKey:t,solName:n,solData:a}))})}async backupSaves(){let e=this.newZipWriter(),t=[];Object.keys(localStorage).forEach(a=>{let o=String(a.split("/").pop()),i=localStorage.getItem(a);if(i&&l0(i)){let s=wr(i),l=t.filter(d=>d===o).length;t.push(o),l>0&&(o+=` (${l+1})`),e.addFile(o+".sol",s)}});let n=new Blob([e.save()],{type:"application/zip"});pt(n,"saves.zip")}openHardwareAccelerationModal(){this.hardwareAccelerationModal.classList.remove("hidden")}async openSaveManager(){this.populateSaves(),this.saveManager.classList.remove("hidden")}openVolumeControls(){this.volumeControls.classList.remove("hidden")}async downloadSwf(){try{if(this.swfUrl){console.log("Downloading SWF: "+this.swfUrl);let e=await fetch(this.swfUrl.href);if(!e.ok){console.error("SWF download failed");return}let t=await e.blob();pt(t,No(this.swfUrl))}else console.error("SWF download failed")}catch{console.error("SWF download failed")}}virtualKeyboardInput(){let e=this.virtualKeyboard,t=e.value;for(let n of t)for(let a of["keydown","keyup"])this.element.dispatchEvent(new KeyboardEvent(a,{key:n,bubbles:!0}));e.value=""}openVirtualKeyboard(){this.instance?.has_focus()?this.virtualKeyboard.focus({preventScroll:!0}):setTimeout(()=>{this.virtualKeyboard.focus({preventScroll:!0})},0)}closeVirtualKeyboard(){this.isVirtualKeyboardFocused()&&this.container.focus({preventScroll:!0})}isVirtualKeyboardFocused(){return this.shadow.activeElement===this.virtualKeyboard}contextMenuItems(){let e=[],t=()=>{e.length>0&&e[e.length-1]!==null&&e.push(null)};return this.instance&&this.isPlaying&&(this.instance.prepare_context_menu().forEach((n,a)=>{n.separatorBefore&&t(),e.push({text:n.caption,onClick:async()=>this.instance?.run_context_menu_callback(a),enabled:n.enabled,checked:n.checked})}),t()),this.fullscreenEnabled&&(this.isFullscreen?e.push({text:M("context-menu-exit-fullscreen"),onClick:async()=>this.setFullscreen(!1)}):e.push({text:M("context-menu-enter-fullscreen"),onClick:async()=>this.setFullscreen(!0)})),e.push({text:M("context-menu-volume-controls"),onClick:async()=>{this.openVolumeControls()}}),this.instance&&this.swfUrl&&this.loadedConfig&&this.loadedConfig.showSwfDownload===!0&&(t(),e.push({text:M("context-menu-download-swf"),onClick:this.downloadSwf.bind(this)})),navigator.clipboard&&window.isSecureContext&&e.push({text:M("context-menu-copy-debug-info"),onClick:()=>navigator.clipboard.writeText(this.getPanicData())}),this.checkSaves()&&e.push({text:M("context-menu-open-save-manager"),onClick:this.openSaveManager.bind(this)}),t(),e.push({text:M("context-menu-about-ruffle",{flavor:vu?"extension":"",version:ru.versionName}),async onClick(){window.open(Fe,"_blank")}}),this.isTouch&&(t(),e.push({text:M("context-menu-hide"),onClick:async()=>{this.contextMenuForceDisabled=!0}})),e}pointerDown(e){this.pointerDownPosition=new pr(e.pageX,e.pageY),this.pointerMoveMaxDistance=0,this.startLongPressTimer()}clearLongPressTimer(){this.longPressTimer&&(clearTimeout(this.longPressTimer),this.longPressTimer=null)}startLongPressTimer(){this.clearLongPressTimer(),this.longPressTimer=setTimeout(()=>this.clearLongPressTimer(),800)}checkLongPressMovement(e){if(this.pointerDownPosition!==null){let t=new pr(e.pageX,e.pageY),n=this.pointerDownPosition.distanceTo(t);n>this.pointerMoveMaxDistance&&(this.pointerMoveMaxDistance=n)}}checkLongPress(e){this.longPressTimer?this.clearLongPressTimer():!this.contextMenuSupported&&e.pointerType!=="mouse"&&this.pointerMoveMaxDistance<15&&this.showContextMenu(e)}suppressContextMenu(){this._suppressContextMenu=!0}showContextMenu(e){if(this.panicked)return;if(e.type==="contextmenu"&&e.shiftKey){this.hideContextMenu();return}if(e.preventDefault(),this._suppressContextMenu){this._suppressContextMenu=!1;return}if(this.shadow.querySelectorAll(".modal:not(.hidden)").length!==0||(e.type==="contextmenu"?(this.contextMenuSupported=!0,document.documentElement.addEventListener("click",this.hideContextMenu.bind(this),{once:!0})):(document.documentElement.addEventListener("pointerup",this.hideContextMenu.bind(this),{once:!0}),e.stopPropagation()),[!1,oe.Off].includes(this.loadedConfig?.contextMenu??oe.On)||this.isTouch&&this.loadedConfig?.contextMenu===oe.RightClickOnly||this.contextMenuForceDisabled))return;for(;this.contextMenuElement.firstChild;)this.contextMenuElement.removeChild(this.contextMenuElement.firstChild);let t=this.contextMenuItems(),n=t.some(Au=>Au!==null&&Au.checked!==void 0);this.contextMenuElement.classList.toggle("has-checkmarks",n);for(let Au of t)if(Au===null)this.contextMenuElement.appendChild((0,N.jsx)("li",{class:"menu-separator",children:(0,N.jsx)("hr",{})}));else{let{text:Se,onClick:m0,enabled:g0,checked:Ct}=Au,ju=(0,N.jsx)("li",{class:{"menu-item":!0,disabled:g0===!1,checked:Ct===!0},"data-text":Se,children:Se});if(this.contextMenuElement.appendChild(ju),g0!==!1){let Ru=async _e=>{_e.preventDefault(),_e.stopPropagation(),await m0(_e),this.hideContextMenu()};this.contextMenuSupported?(ju.addEventListener("click",Ru),ju.addEventListener("contextmenu",Ru)):ju.addEventListener("pointerup",Ru)}}this.contextMenuOverlay.classList.remove("hidden");let a=this.element.getBoundingClientRect(),o=this.contextMenuElement.getBoundingClientRect(),i=document.scrollingElement||document.body,s=o.width,l=o.height,d=i.clientWidth,p=i.clientHeight,x=e.clientX;x+s>d&&(x=e.clientX-s>=0?e.clientX-s:d-s);let S=e.clientY;S+l>p&&(S=e.clientY-l>=0?e.clientY-l:p-l);let Q=x-a.x,nu=S-a.y,Re=getComputedStyle(this.contextMenuElement).direction==="rtl";this.contextMenuElement.style.top=`${nu}px`,Re?(this.contextMenuElement.style.right=`${a.width-Q}px`,this.contextMenuElement.style.left=""):(this.contextMenuElement.style.right="",this.contextMenuElement.style.left=`${Q}px`)}hideContextMenu(){this.instance?.clear_custom_menu_items(),this.contextMenuOverlay.classList.add("hidden")}pause(){this.instance&&(this.instance.pause(),this.playButton.style.display="block")}audioState(){if(this.instance){let e=this.instance.audio_context();return e&&e.state||"running"}return"suspended"}unmuteOverlayClicked(){if(this.instance){if(this.audioState()!=="running"){let e=this.instance.audio_context();e&&e.resume()}this.unmuteOverlay.style.display="none"}}unmuteAudioContext(){if(!s0){if(navigator.maxTouchPoints<1){s0=!0;return}"audioSession"in navigator?navigator.audioSession.type="playback":this.container.addEventListener("click",()=>{if(s0)return;let e=this.instance?.audio_context();if(!e)return;let t=new Audio;t.src=(()=>{let n=new ArrayBuffer(10),a=new DataView(n),o=e.sampleRate;return a.setUint32(0,o,!0),a.setUint32(4,o,!0),a.setUint16(8,1,!0),`data:audio/wav;base64,UklGRisAAABXQVZFZm10IBAAAAABAAEA${window.btoa(String.fromCharCode(...new Uint8Array(n))).slice(0,13)}AgAZGF0YQcAAACAgICAgICAAAA=`})(),t.load(),t.play().then(()=>{s0=!0}).catch(n=>{console.warn(`Failed to play dummy sound: ${n}`)})},{once:!0})}}static htmlDimensionToCssDimension(e){if(e){let t=e.match(di);if(t){let n=t[1];return t[3]||(n+="px"),n}}return null}callExternalInterface(e,t){return this.instance?.call_exposed_callback(e,t)}getObjectId(){return this.element.getAttribute("name")}set traceObserver(e){this.instance?.set_trace_observer(e)}getPanicData(){let e=`
# Player Info
`;if(e+=`Allows script access: ${this.loadedConfig?this.loadedConfig.allowScriptAccess:!1}
`,e+=`${this.rendererDebugInfo}
`,e+=this.debugPlayerInfo(),e+=`
# Page Info
`,e+=`Page URL: ${document.location.href}
`,this.swfUrl&&(e+=`SWF URL: ${this.swfUrl}
`),e+=`
# Browser Info
`,e+=`User Agent: ${window.navigator.userAgent}
`,e+=`Platform: ${window.navigator.platform}
`,e+=`Has touch support: ${window.navigator.maxTouchPoints>0}
`,e+=`
# Ruffle Info
`,e+=`Version: ${ru.versionNumber}
`,e+=`Name: ${ru.versionName}
`,e+=`Channel: ${ru.versionChannel}
`,e+=`Built: ${ru.buildDate}
`,e+=`Commit: ${ru.commitHash}
`,e+=`Is extension: ${vu}
`,e+=`
# Metadata
`,this.metadata)for(let[t,n]of Object.entries(this.metadata))e+=`${t}: ${n}
`;return e}panic(e){if(this.panicked)return;this.panicked=!0,this.hideSplashScreen();let t=e;if(e instanceof Error&&(e.name==="AbortError"||e.message.includes("AbortError")))return;if(e instanceof it){let a=this.loadedConfig?.openInNewTab,o=this.loadedConfig&&"url"in this.loadedConfig?new URL(this.loadedConfig.url,document.baseURI):void 0;if(a&&o){this.addOpenInNewTabMessage(a,o);return}e=e.cause}let n=Object.assign([],{stackIndex:-1,avmStackIndex:-1});if(n.push(`# Error Info
`),e instanceof Error){if(n.push(`Error name: ${e.name}
`),n.push(`Error message: ${e.message}
`),e.stack){let a=n.push(`Error stack:
\`\`\`
${e.stack}
\`\`\`
`)-1;e.avmStack&&(n.avmStackIndex=n.push(`AVM2 stack:
\`\`\`
    ${e.avmStack.trim().replace(/\t/g,"    ")}
\`\`\`
`)-1),n.stackIndex=a}}else n.push(`Error: ${e}
`);n.push(this.getPanicData()),Go(this.container,t,n,this.swfUrl),this.destroy()}addOpenInNewTabMessage(e,t){let n=new URL(t);if(this.loadedConfig?.parameters){let o=ft(this.loadedConfig?.parameters);Object.entries(o).forEach(([i,s])=>{n.searchParams.set(i,s)})}this.hideSplashScreen();let a=(0,N.jsxs)("div",{children:[H("message-cant-embed"),(0,N.jsx)("div",{children:(0,N.jsx)("a",{href:"#",onClick:()=>e(n),children:M("open-in-new-tab")})})]});this.displayMessageOrElement(a,!0)}displayRootMovieDownloadFailedMessage(e,t){let n=this.loadedConfig?.openInNewTab;if(n&&this.swfUrl&&window.location.origin!==this.swfUrl.origin)this.addOpenInNewTabMessage(n,this.swfUrl);else{let a=t.includes("HTTP Status is not OK:"),o=e?new dr(this.swfUrl):new fr(this.swfUrl,a);this.panic(o)}}displayMessageOrElement(e,t){let n=e instanceof HTMLDivElement?e:(0,N.jsx)("p",{children:e}),a=t?null:(0,N.jsx)("div",{children:(0,N.jsx)("button",{id:"continue-btn",children:M("continue")})}),o=(0,N.jsx)("div",{id:"message-overlay",children:(0,N.jsxs)("div",{class:"message",children:[n,a]})});if(this.container.prepend(o),!t){let i=this.container.querySelector("#continue-btn");i.onclick=()=>{o.parentNode.removeChild(o)}}}displayMessage(e){this.displayMessageOrElement(e)}displayRestoredFromBfcacheMessage(){if(this.container.querySelector("#message-overlay")!==null)return;let e=H("message-restored-from-bfcache");this.displayMessageOrElement(e);let t=this.container.querySelector("#message-overlay");(t.scrollWidth>t.offsetWidth||t.scrollHeight>t.offsetHeight)&&t.parentNode.removeChild(t)}displayUnsupportedVideo(e){let t=this.videoModal.querySelector("#video-holder");if(t){let n=(0,N.jsx)("video",{src:e,autoplay:!0,controls:!0,onContextMenu:a=>a.stopPropagation()});t.textContent="",t.appendChild(n),this.videoModal.classList.remove("hidden")}}displayClipboardModal(e){let t=this.clipboardModal.querySelector("#clipboard-modal-description");t&&(t.textContent=M("clipboard-message-description",{variant:e?"access-denied":"unsupported"}),this.clipboardModal.classList.remove("hidden"))}hideSplashScreen(){this.splashScreen.classList.add("hidden"),this.container.classList.remove("hidden")}showSplashScreen(){this.splashScreen.classList.remove("hidden"),this.container.classList.add("hidden")}setMetadata(e){this.metadata=e,this._readyState=ae.Loaded,this.hideSplashScreen(),this.element.dispatchEvent(new CustomEvent(Ie.LOADED_METADATA)),this.element.dispatchEvent(new CustomEvent(Ie.LOADED_DATA))}};dt.LOADED_METADATA="loadedmetadata",dt.LOADED_DATA="loadeddata";var bi=class{constructor(u,e){this.isMuted=u,this.volume=e}get_volume(){return this.isMuted?0:this.volume/100}};function bt(u,e){let t={url:u},n=e("allowNetworking");n!==null&&(t.allowNetworking=n);let a=hr(e("allowScriptAccess"),u);a!==null&&(t.allowScriptAccess=a);let o=e("bgcolor");o!==null&&(t.backgroundColor=o);let i=e("base");if(i!==null)if(i==="."){let Re=new URL(u,document.baseURI);t.base=new URL(i,Re).href}else t.base=i;let s=Dr(e("menu"));s!==null&&(t.menu=s);let l=Dr(e("allowFullScreen"));l!==null&&(t.allowFullscreen=l);let d=e("flashvars");d!==null&&(t.parameters=d);let p=e("quality");p!==null&&(t.quality=p);let x=e("salign");x!==null&&(t.salign=x);let S=e("scale");S!==null&&(t.scale=S);let Q=e("wmode");Q!==null&&(t.wmode=Q);let nu=e("fullScreenAspectRatio");return nu!==null&&(t.fullScreenAspectRatio=nu),t}function mt(u){if(u){let e="",t="";try{let n=new URL(u,Fe);e=n.pathname,t=n.hostname}catch{}if(e.startsWith("/v/")&&/^(?:www\.|m\.)?youtube(?:-nocookie)?\.com|youtu\.be$/i.test(t))return!0}return!1}function gt(u,e){let t=u.getAttribute(e),n=window.RufflePlayer?.config??{};if(t)try{let a=new URL(t);a.protocol==="http:"&&window.location.protocol==="https:"&&(!("upgradeToHttps"in n)||n.upgradeToHttps!==!1)&&(a.protocol="https:",u.setAttribute(e,a.toString()))}catch{}}function Et(u){let e=u.parentElement;for(;e!==null;){switch(e.tagName){case"AUDIO":case"VIDEO":return!0}e=e.parentElement}return!1}function pt(u,e){let t=URL.createObjectURL(u),n=document.createElement("a");n.href=t,n.download=e,n.click(),URL.revokeObjectURL(t)}function wr(u){let e=atob(u);return Uint8Array.from(e,t=>t.charCodeAt(0))}function mi(u,e){let t=wr(u);return new Blob([t],{type:e})}function l0(u){try{let e=atob(u);return gi(e)}catch{return!1}}function gi(u){return u.charCodeAt(0)===0&&u.charCodeAt(1)===191&&u.slice(6,10)==="TCSO"&&[0,4,0,0,0,0].every((e,t)=>u.charCodeAt(10+t)===e)}function Dr(u){switch(u?.toLowerCase()){case"true":return!0;case"false":return!1;default:return null}}function hr(u,e){switch(u?.toLowerCase()){case"always":return!0;case"never":return!1;case"samedomain":try{return new URL(window.location.href).origin===new URL(e,window.location.href).origin}catch{return!1}default:return null}}function Ei(){let u=new Intl.Locale(navigator.language),e;if("getTextInfo"in u&&typeof u.getTextInfo=="function")e=u.getTextInfo();else if("textInfo"in u&&typeof u.textInfo=="object")e=u.textInfo;else return"ltr";return typeof e=="object"&&"direction"in e&&typeof e.direction=="string"&&e.direction||"ltr"}h();var pi=function(u,e,t,n,a){if(n==="m")throw new TypeError("Private method is not writable");if(n==="a"&&!a)throw new TypeError("Private accessor was defined without a setter");if(typeof e=="function"?u!==e||!a:!e.has(u))throw new TypeError("Cannot write private member to an object whose class did not declare it");return n==="a"?a.call(u,t):a?a.value=t:e.set(u,t),t},L=function(u,e,t,n){if(t==="a"&&!n)throw new TypeError("Private accessor was defined without a getter");if(typeof e=="function"?u!==e||!n:!e.has(u))throw new TypeError("Cannot read private member from an object whose class did not declare it");return t==="m"?n:t==="a"?n.call(u):n?n.value:e.get(u)},O,wi=class{constructor(u){O.set(this,void 0),pi(this,O,u,"f")}addFSCommandHandler(u){L(this,O,"f").addFSCommandHandler(u)}get readyState(){return L(this,O,"f")._readyState}get metadata(){return L(this,O,"f").metadata}get loadedConfig(){return L(this,O,"f").loadedConfig??null}async reload(){await L(this,O,"f").reload()}async load(u,e=!1){await L(this,O,"f").load(u,e)}resume(){L(this,O,"f").play()}get isPlaying(){return L(this,O,"f").isPlaying}get volume(){return L(this,O,"f").volume}set volume(u){L(this,O,"f").volume=u}get fullscreenEnabled(){return L(this,O,"f").fullscreenEnabled}get isFullscreen(){return L(this,O,"f").isFullscreen}setFullscreen(u){L(this,O,"f").setFullscreen(u)}requestFullscreen(){L(this,O,"f").enterFullscreen()}exitFullscreen(){L(this,O,"f").exitFullscreen()}async downloadSwf(){await L(this,O,"f").downloadSwf()}displayMessage(u){L(this,O,"f").displayMessage(u)}suspend(){L(this,O,"f").pause()}get suspended(){return!L(this,O,"f").isPlaying}set traceObserver(u){L(this,O,"f").traceObserver=u}get config(){return L(this,O,"f").config}set config(u){L(this,O,"f").config=u}callExternalInterface(u,...e){return L(this,O,"f").callExternalInterface(u,e)}};O=new WeakMap;var P=function(u,e,t,n){if(t==="a"&&!n)throw new TypeError("Private accessor was defined without a getter");if(typeof e=="function"?u!==e||!n:!e.has(u))throw new TypeError("Cannot read private member from an object whose class did not declare it");return t==="m"?n:t==="a"?n.call(u):n?n.value:e.get(u)},xr=function(u,e,t,n,a){if(n==="m")throw new TypeError("Private method is not writable");if(n==="a"&&!a)throw new TypeError("Private accessor was defined without a setter");if(typeof e=="function"?u!==e||!a:!e.has(u))throw new TypeError("Cannot write private member to an object whose class did not declare it");return n==="a"?a.call(u,t):a?a.value=t:e.set(u,t),t},I,ye,c0=class Pr extends HTMLElement{get onFSCommand(){return P(this,ye,"f")}set onFSCommand(e){xr(this,ye,e,"f")}get readyState(){return P(this,I,"f")._readyState}get metadata(){return P(this,I,"f").metadata}constructor(){super(),I.set(this,void 0),ye.set(this,null),xr(this,I,new dt(this,()=>this.debugPlayerInfo(),e=>{try{Object.defineProperty(this,e,{value:(...t)=>P(this,I,"f").callExternalInterface(e,t),configurable:!0})}catch(t){console.warn(`Error setting ExternalInterface legacy callback for ${e}`,t)}}),"f"),P(this,I,"f").addFSCommandHandler((e,t)=>{P(this,ye,"f")?.call(this,e,t)})}ruffle(e){if((e??1)===1)return new wi(P(this,I,"f"));throw new Error(`Version ${e} not supported.`)}get loadedConfig(){return P(this,I,"f").loadedConfig??null}connectedCallback(){P(this,I,"f").updateStyles()}static get observedAttributes(){return["width","height","align"]}attributeChangedCallback(e,t,n){Pr.observedAttributes.includes(e)&&P(this,I,"f").updateStyles()}disconnectedCallback(){P(this,I,"f").destroy()}async reload(){await P(this,I,"f").reload()}async load(e,t=!1){await P(this,I,"f").load(e,t)}play(){P(this,I,"f").play()}get isPlaying(){return P(this,I,"f").isPlaying}get volume(){return P(this,I,"f").volume}set volume(e){P(this,I,"f").volume=e}get fullscreenEnabled(){return P(this,I,"f").fullscreenEnabled}get isFullscreen(){return P(this,I,"f").isFullscreen}setFullscreen(e){P(this,I,"f").setFullscreen(e)}enterFullscreen(){P(this,I,"f").enterFullscreen()}exitFullscreen(){P(this,I,"f").exitFullscreen()}async downloadSwf(){await P(this,I,"f").downloadSwf()}pause(){P(this,I,"f").pause()}set traceObserver(e){P(this,I,"f").traceObserver=e}debugPlayerInfo(){return""}PercentLoaded(){return P(this,I,"f")._readyState===ae.Loaded?100:0}get config(){return P(this,I,"f").config}set config(e){P(this,I,"f").config=e}displayMessage(e){P(this,I,"f").displayMessage(e)}};I=new WeakMap,ye=new WeakMap;function vr(u,e){if(u){for(let t of u.attributes)if(t.specified){if(t.name==="title"&&t.value==="Adobe Flash Player")continue;try{e.setAttribute(t.name,t.value)}catch{console.warn(`Unable to set attribute ${t.name} on Ruffle instance`)}}for(let t of Array.from(u.children))e.appendChild(t)}}h();var _0=class Tr extends c0{connectedCallback(){super.connectedCallback();let e=this.attributes.getNamedItem("src");if(e){let t=a=>this.attributes.getNamedItem(a)?.value??null,n=bt(e.value,t);this.load(n,!0)}}get nodeName(){return"EMBED"}get src(){return this.attributes.getNamedItem("src")?.value}set src(e){if(e){let t=document.createAttribute("src");t.value=e,this.attributes.setNamedItem(t)}else this.attributes.removeNamedItem("src")}static get observedAttributes(){return[...c0.observedAttributes,"src"]}attributeChangedCallback(e,t,n){if(super.attributeChangedCallback(e,t,n),this.isConnected&&e==="src"){let a=this.attributes.getNamedItem("src");if(a){let o=s=>this.attributes.getNamedItem(s)?.value??null,i=bt(a.value,o);this.load(i,!0)}}}static isInterdictable(e){let t=e.getAttribute("src"),n=e.getAttribute("type");return!t||Et(e)?!1:mt(t)?(gt(e,"src"),!1):_r(t,n)}static fromNativeEmbedElement(e){let t=_t("ruffle-embed",Tr),n=document.createElement(t);return vr(e,n),n}get height(){return this.getAttribute("height")||""}set height(e){this.setAttribute("height",e)}get width(){return this.getAttribute("width")||""}set width(e){this.setAttribute("width",e)}get type(){return this.getAttribute("type")||""}set type(e){this.setAttribute("type",e)}};function Di(u,e,t){e=e.toLowerCase();for(let[n,a]of Object.entries(u))if(n.toLowerCase()===e)return a;return t}function Cr(u){let e={};for(let t of u.children)if(t instanceof HTMLParamElement){let n=t.attributes.getNamedItem("name")?.value,a=t.attributes.getNamedItem("value")?.value;n&&a&&(e[n]=a)}return e}var Fr=class E0 extends c0{constructor(){super(...arguments),this.params={}}connectedCallback(){super.connectedCallback(),this.params=Cr(this);let e=null;if(this.attributes.getNamedItem("data")?e=this.attributes.getNamedItem("data")?.value:this.params.movie&&(e=this.params.movie),e){let t=bt(e,n=>Di(this.params,n,this.getAttribute(n)));this.load(t,!0)}}debugPlayerInfo(){let e=`Player type: Object
`,t=null;return this.attributes.getNamedItem("data")?t=this.attributes.getNamedItem("data")?.value:this.params.movie&&(t=this.params.movie),e+=`SWF URL: ${t}
`,Object.keys(this.params).forEach(n=>{e+=`Param ${n}: ${this.params[n]}
`}),Object.keys(this.attributes).forEach(n=>{e+=`Attribute ${n}: ${this.attributes.getNamedItem(n)?.value}
`}),e}get nodeName(){return"OBJECT"}get data(){return this.getAttribute("data")}set data(e){if(e){let t=document.createAttribute("data");t.value=e,this.attributes.setNamedItem(t)}else this.attributes.removeNamedItem("data")}static isInterdictable(e){if(Et(e)||e.getElementsByTagName("ruffle-object").length>0||e.getElementsByTagName("ruffle-embed").length>0)return!1;let t=e.attributes.getNamedItem("data")?.value.toLowerCase(),n=e.attributes.getNamedItem("type")?.value??null,a=Cr(e),o;if(t){if(mt(t))return gt(e,"data"),!1;o=t}else if(a&&a.movie){if(mt(a.movie)){let s=e.querySelector("param[name='movie']");if(s){gt(s,"value");let l=s.getAttribute("value");l&&e.setAttribute("data",l)}return!1}o=a.movie}else return!1;let i=e.attributes.getNamedItem("classid")?.value.toLowerCase();return i===Lo.toLowerCase()?!Array.from(e.getElementsByTagName("object")).some(E0.isInterdictable)&&!Array.from(e.getElementsByTagName("embed")).some(_0.isInterdictable):i?!1:_r(o,n)}static fromNativeObjectElement(e){let t=_t("ruffle-object",E0),n=document.createElement(t);for(let a of Array.from(e.getElementsByTagName("embed")))_0.isInterdictable(a)&&a.remove();for(let a of Array.from(e.getElementsByTagName("object")))E0.isInterdictable(a)&&a.remove();return vr(e,n),n}get height(){return this.getAttribute("height")||""}set height(e){this.setAttribute("height",e)}get width(){return this.getAttribute("width")||""}set width(e){this.setAttribute("width",e)}get type(){return this.getAttribute("type")||""}set type(e){this.setAttribute("type",e)}};h();var Cu=function(u,e,t,n,a){if(n==="m")throw new TypeError("Private method is not writable");if(n==="a"&&!a)throw new TypeError("Private accessor was defined without a setter");if(typeof e=="function"?u!==e||!a:!e.has(u))throw new TypeError("Cannot write private member to an object whose class did not declare it");return n==="a"?a.call(u,t):a?a.value=t:e.set(u,t),t},G=function(u,e,t,n){if(t==="a"&&!n)throw new TypeError("Private accessor was defined without a getter");if(typeof e=="function"?u!==e||!n:!e.has(u))throw new TypeError("Cannot read private member from an object whose class did not declare it");return t==="m"?n:t==="a"?n.call(u):n?n.value:e.get(u)},Fu,ke,Bu,f0,d0,b0,yu,Be,wt=class{constructor(u){if(Fu.set(this,void 0),ke.set(this,void 0),Cu(this,Fu,[],"f"),Cu(this,ke,{},"f"),u)for(let e=0;e<u.length;e++)this.install(u[e])}install(u){let e=new yr(u),t=G(this,Fu,"f").length;G(this,Fu,"f").push(e),G(this,ke,"f")[u.type]=e,Object.defineProperty(this,e.type,{configurable:!0,enumerable:!1,value:e}),this[t]=e}item(u){return G(this,Fu,"f")[u>>>0]}namedItem(u){return G(this,ke,"f")[u]}get length(){return G(this,Fu,"f").length}[(Fu=new WeakMap,ke=new WeakMap,Symbol.iterator)](){return G(this,Fu,"f")[Symbol.iterator]()}get[Symbol.toStringTag](){return"MimeTypeArray"}},yr=class{constructor(u){Bu.set(this,void 0),Cu(this,Bu,u,"f")}get type(){return G(this,Bu,"f").type}get description(){return G(this,Bu,"f").description}get suffixes(){return G(this,Bu,"f").suffixes}get enabledPlugin(){return G(this,Bu,"f").enabledPlugin}get[(Bu=new WeakMap,Symbol.toStringTag)](){return"MimeType"}},hi=class extends wt{constructor(u,e,t){super(),f0.set(this,void 0),d0.set(this,void 0),b0.set(this,void 0),Cu(this,f0,u,"f"),Cu(this,d0,e,"f"),Cu(this,b0,t,"f")}get name(){return G(this,f0,"f")}get description(){return G(this,d0,"f")}get filename(){return G(this,b0,"f")}get[(f0=new WeakMap,d0=new WeakMap,b0=new WeakMap,Symbol.toStringTag)](){return"Plugin"}},kr=class{constructor(u){yu.set(this,void 0),Be.set(this,void 0),Cu(this,yu,[],"f"),Cu(this,Be,{},"f");for(let e=0;e<u.length;e++)this.install(u[e])}install(u){let e=G(this,yu,"f").length;G(this,yu,"f").push(u),G(this,Be,"f")[u.name]=u,Object.defineProperty(this,u.name,{configurable:!0,enumerable:!1,value:u}),this[e]=u}item(u){return G(this,yu,"f")[u>>>0]}namedItem(u){return G(this,Be,"f")[u]}refresh(){}[(yu=new WeakMap,Be=new WeakMap,Symbol.iterator)](){return G(this,yu,"f")[Symbol.iterator]()}get[Symbol.toStringTag](){return"PluginArray"}get length(){return G(this,yu,"f").length}},gu=new hi("Shockwave Flash","Shockwave Flash 32.0 r0","ruffle.js");gu.install({type:sr,description:"Shockwave Flash",suffixes:"spl",enabledPlugin:gu}),gu.install({type:ir,description:"Shockwave Flash",suffixes:"swf",enabledPlugin:gu}),gu.install({type:lr,description:"Shockwave Flash",suffixes:"swf",enabledPlugin:gu}),gu.install({type:cr,description:"Shockwave Flash",suffixes:"swf",enabledPlugin:gu});function xi(u){if(navigator.plugins.namedItem("Shockwave Flash"))return;(!("install"in navigator.plugins)||!navigator.plugins.install)&&(Object.defineProperty(window,"PluginArray",{value:kr,configurable:!0}),Object.defineProperty(navigator,"plugins",{value:new kr(navigator.plugins),writable:!1,configurable:!0})),navigator.plugins.install(u),u.length>0&&(!("install"in navigator.mimeTypes)||!navigator.mimeTypes.install)&&(Object.defineProperty(window,"MimeTypeArray",{value:wt,configurable:!0}),Object.defineProperty(window,"MimeType",{value:yr,configurable:!0}),Object.defineProperty(navigator,"mimeTypes",{value:new wt(navigator.mimeTypes),writable:!1,configurable:!0}));let e=navigator.mimeTypes;for(let t=0;t<u.length;t+=1)e.install(u[t])}var Ae=window.RufflePlayer?.config??{},vi=Er(Ae)+"ruffle.js",Dt,ht;function Ci(){return"favorFlash"in Ae&&Ae.favorFlash===!1?!1:(navigator.plugins.namedItem("Shockwave Flash")?.filename??"ruffle.js")!=="ruffle.js"}function Br(){try{Dt=Dt??document.getElementsByTagName("object"),ht=ht??document.getElementsByTagName("embed");for(let u of Array.from(Dt))if(Fr.isInterdictable(u)){let e=Fr.fromNativeObjectElement(u);u.replaceWith(e)}for(let u of Array.from(ht))if(_0.isInterdictable(u)){let e=_0.fromNativeEmbedElement(u);u.replaceWith(e)}}catch(u){console.error(`Serious error encountered when polyfilling native Flash elements: ${u}`)}}var xt,vt;function Ar(){xt=xt??document.getElementsByTagName("iframe"),vt=vt??document.getElementsByTagName("frame"),[xt,vt].forEach(u=>{for(let e of u){if(e.dataset.rufflePolyfilled!==void 0)continue;e.dataset.rufflePolyfilled="";let t=e.contentWindow,n=`Couldn't load Ruffle into ${e.tagName}[${e.src}]: `;try{t.document.readyState==="complete"&&jr(t,n)}catch(a){vu||console.warn(n+a)}e.addEventListener("load",()=>{jr(t,n)},!1)}})}async function jr(u,e){await new Promise(n=>{window.setTimeout(()=>{n()},100)});let t;try{if(t=u.document,!t)return}catch(n){vu||console.warn(e+n);return}if(!(!vu&&t.documentElement.dataset.ruffleOptout!==void 0)){if(vu)u.RufflePlayer||(u.RufflePlayer={}),u.RufflePlayer.config={...Ae,...u.RufflePlayer.config??{}};else if(!u.RufflePlayer){let n=t.createElement("script");n.setAttribute("src",vi),n.onload=()=>{u.RufflePlayer={},u.RufflePlayer.config=Ae},t.head.appendChild(n)}}}function Fi(){new MutationObserver(function(u){u.some(e=>Array.from(e.addedNodes).some(t=>["EMBED","OBJECT"].includes(t.nodeName)||t instanceof Element&&t.querySelector("embed, object")!==null))&&(Br(),Ar())}).observe(document,{childList:!0,subtree:!0})}function yi(){xi(gu)}function ki(){Ci()||(Br(),Ar(),Fi())}var je={version:ru.versionNumber+"+"+ru.buildDate.substring(0,10),polyfill(){ki()},pluginPolyfill(){yi()},createPlayer(){let u=_t("ruffle-player",c0);return document.createElement(u)},options:{}};function Bi(u,e={}){let t;window.RufflePlayer instanceof H0?t=window.RufflePlayer:(t=new H0(window.RufflePlayer),window.RufflePlayer=t),t.sources[u]=je,je.options=e,("polyfills"in t.config?t.config.polyfills:!0)!==!1&&je.pluginPolyfill()}Vn.installRuffle("local")})();
