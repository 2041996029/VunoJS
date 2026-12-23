function __vite__mapDeps(indexes) {
  if (!__vite__mapDeps.viteFileDeps) {
    __vite__mapDeps.viteFileDeps = ["assets/DemoActionSheet-vxUtWyVr.js","assets/DemoActionSheet-DRY9ilA4.css","assets/DemoAlert-DfVV47XV.js","assets/DemoAlert-LE-V1Wn-.css","assets/DemoAnchor-Dwqufdwr.js","assets/DemoAnchor-yYXP3q7v.css","assets/DemoAuth-DXLPNX1K.js","assets/DemoAuth-jtvSrYSp.css","assets/DemoAvatar-BUbzMXNE.js","assets/DemoAvatar-BytSsk6c.css","assets/DemoBackTop-D8yBDS9Y.js","assets/DemoBackTop-BNjeBKWP.css","assets/DemoBadge-DWwLInrG.js","assets/DemoBadge-BG-D-CGu.css","assets/DemoBreadcrumb-DksJDmXt.js","assets/DemoBreadcrumb-DdyKA4e6.css","assets/DemoButton-PTQMhkbH.js","assets/DemoButton-BnnxerF1.css","assets/DemoCalendar-BoASgXvY.js","assets/DemoCalendar-X3P1Q3db.css","assets/DemoCard-Ds03YBQ7.js","assets/DemoCard-sKylb2Ae.css","assets/DemoCascader-BPGaHQ5b.js","assets/DemoCascader-Cjbdy8Ts.css","assets/DemoCheckbox-BeHju6ty.js","assets/DemoCheckbox-CvXRZ2Wg.css","assets/DemoCollapse-C37BsZ19.js","assets/DemoCollapse-BgSsa2qh.css","assets/DemoContainer-wuxIOSPP.js","assets/DemoContainer-CLWjOhxQ.css","assets/DemoDatePicker-BY4JBDvd.js","assets/DemoDatePicker-B-uTu6Y5.css","assets/DemoDescriptions-BblfJo-g.js","assets/DemoDescriptions-DI9hWOy2.css","assets/DemoDialog-DV59oRZq.js","assets/DemoDialog-COQsYZZn.css","assets/DemoDivider-Ct0keCY4.js","assets/DemoDivider-A0nmjgqa.css","assets/DemoDrawer-Bcq7d3dO.js","assets/DemoDrawer-CwuwMYLR.css","assets/DemoDropdown-rcqCY8xJ.js","assets/DemoDropdown-rSFpIzxf.css","assets/DemoDynamicForm-Z5_7MbBK.js","assets/DemoDynamicForm-eMR4D-cM.css","assets/DemoEmpty-CeTAk67K.js","assets/DemoEmpty-DSokgyRp.css","assets/DemoForm-Chc98GeU.js","assets/DemoForm-3zurQbfr.css","assets/DemoGrid-BvFRlTn9.js","assets/DemoGrid-B_DpqK1I.css","assets/DemoIcon-B4M60h3j.js","assets/DemoIcon-Bie9Skq9.css","assets/DemoImage-CY4V8y6z.js","assets/DemoImage-VfqF7np3.css","assets/DemoInput-DGOIuN01.js","assets/DemoInput-Dp0esVPI.css","assets/DemoInputNumber-CotUwAn0.js","assets/DemoInputNumber-Cz_qByz4.css","assets/DemoLink-BILMxPo5.js","assets/DemoLink-CzaautZJ.css","assets/DemoList-Dvt7rDoA.js","assets/DemoList-CzYROS68.css","assets/DemoLoadMore-6bUHJ6Tt.js","assets/DemoLoadMore-yOxz4Woj.css","assets/DemoLoading-Bl9k-Uie.js","assets/DemoLoading-BYaXVWqL.css","assets/DemoMenu-wnL-CMkI.js","assets/DemoMenu-CPWHcgik.css","assets/DemoNavBar-Bp056cNJ.js","assets/DemoNavBar-BWNbCrB5.css","assets/DemoNoticeBar-tRFPuugL.js","assets/DemoNoticeBar-C9M5Vrbg.css","assets/DemoNotification-DG0sZAvJ.js","assets/DemoNotification-IFga1H5G.css","assets/DemoPageHeader-BWnuckMv.js","assets/DemoPageHeader-IgDzVoB1.css","assets/DemoPagination-3E4qXQeN.js","assets/DemoPagination-MK3UMfAM.css","assets/DemoPicker-C2oEtl52.js","assets/DemoPicker-BqhGqcH_.css","assets/DemoPopconfirm-kWbQiB0e.js","assets/DemoPopconfirm-BJgf55A9.css","assets/DemoPopover-9zMftgV2.js","assets/DemoPopover-BpYKLnyy.css","assets/DemoPopup-CuQoo81K.js","assets/DemoPopup-CTAnros9.css","assets/DemoProForm-BtCknUjG.js","assets/DemoProForm-BmTmV7xa.css","assets/DemoProTable-8tALvBck.js","assets/DemoProTable-CFkEjoWa.css","assets/DemoProgress-DiGrCP-y.js","assets/DemoProgress-4auWrc4Y.css","assets/DemoPullRefresh-CFEAzpVB.js","assets/DemoPullRefresh-DDHRnWyB.css","assets/DemoRadio-CGFJiIpE.js","assets/DemoRadio-BMFQHXtr.css","assets/DemoRating-DwYbTT_B.js","assets/DemoRating-C0U4HkVQ.css","assets/DemoResponsive-DSdjxHxi.js","assets/DemoResponsive-IQT2Yg6i.css","assets/DemoResult-D_YnbX1j.js","assets/DemoResult-BNPs3Ro7.css","assets/DemoSearchForm-Dq7xdrgn.js","assets/DemoSearchForm-DAfekWeb.css","assets/DemoSearchSelect-AJlnvS7U.js","assets/DemoSearchSelect-VwomcpGX.css","assets/DemoSegmented-Dl1RpQm-.js","assets/DemoSegmented-LKpQr6dB.css","assets/DemoSelect-6971d5AE.js","assets/DemoSelect-hR0L7r6G.css","assets/DemoSidebar-BoU7lfwk.js","assets/DemoSidebar-CXI2zu76.css","assets/DemoSkeleton-CglmGVtH.js","assets/DemoSkeleton-k8a2G6pg.css","assets/DemoSlider-CPcsoCDq.js","assets/DemoSlider-C-qYb2X8.css","assets/DemoSpace-B012wZc7.js","assets/DemoSpace-DrX2L4kh.css","assets/DemoSplitter-ByPkYvXX.js","assets/DemoSplitter-Vtpr24wV.css","assets/DemoStatistic-DwuEdlM-.js","assets/DemoStatistic-DLVZWJZk.css","assets/DemoSteps-BV-3BElY.js","assets/DemoSteps-C48cL1Ja.css","assets/DemoSwipeCell-DBGZ9h2M.js","assets/DemoSwipeCell-CSHGxGW8.css","assets/DemoSwiper-OcLM_gL9.js","assets/DemoSwiper-Cy3REOsz.css","assets/DemoSwitch-CvFBIpWU.js","assets/DemoSwitch-D_a8qfdc.css","assets/DemoTabBar-C4YFXIMX.js","assets/DemoTabBar-By5lb6np.css","assets/DemoTable-BdcTfo5f.js","assets/DemoTable-BsMY5d3A.css","assets/DemoTabs-CvLDbbE-.js","assets/DemoTabs-DUUX-fc0.css","assets/DemoTag-qcv2YD7y.js","assets/DemoTag-D_2SDFvp.css","assets/DemoTextarea-C1h4rWZS.js","assets/DemoTextarea-M2NaCLy0.css","assets/DemoTimePicker-UmKeaXXp.js","assets/DemoTimePicker-CarjFQMK.css","assets/DemoTimeline-CNg4FyV5.js","assets/DemoTimeline-BfSjhl8E.css","assets/DemoToast-B2gZjZCi.js","assets/DemoToast-D4fuBRn1.css","assets/DemoTooltip-BaNW80OE.js","assets/DemoTooltip-DB4t5bip.css","assets/DemoTour-AdDJ1W-N.js","assets/DemoTour-BhXhAqGN.css","assets/DemoTransfer-DHtB-Chn.js","assets/DemoTransfer-Ds1tIbH4.css","assets/DemoTree-BlJ9ZPBH.js","assets/DemoTree-BZB7K5uU.css","assets/DemoTreeSelect-DB21lFbh.js","assets/DemoTreeSelect-BbC_LYro.css","assets/DemoTypography-ACLi3oQW.js","assets/DemoTypography-DSmbqXy_.css","assets/DemoUpload-BTSIIlAV.js","assets/DemoUpload-BU_ZUdAM.css","assets/DemoVirtualList-CP8hl5rc.js","assets/DemoVirtualList-DyZvmCS7.css","assets/DemoYearMonthPicker-nSQTSV7N.js","assets/DemoYearMonthPicker-CudaA5Jt.css"]
  }
  return indexes.map((i) => __vite__mapDeps.viteFileDeps[i])
}
(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const o of l)if(o.type==="childList")for(const n of o.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&s(n)}).observe(document,{childList:!0,subtree:!0});function r(l){const o={};return l.integrity&&(o.integrity=l.integrity),l.referrerPolicy&&(o.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?o.credentials="include":l.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function s(l){if(l.ep)return;l.ep=!0;const o=r(l);fetch(l.href,o)}})();/**
* @vue/shared v3.5.46
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function il(e){const t=Object.create(null);for(const r of e.split(","))t[r]=1;return r=>r in t}const xe={},At=[],ft=()=>{},ko=()=>!1,Vr=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),is=e=>e.startsWith("onUpdate:"),De=Object.assign,ul=(e,t)=>{const r=e.indexOf(t);r>-1&&e.splice(r,1)},Kn=Object.prototype.hasOwnProperty,fe=(e,t)=>Kn.call(e,t),se=Array.isArray,Tt=e=>sr(e)==="[object Map]",Wr=e=>sr(e)==="[object Set]",Al=e=>sr(e)==="[object Date]",oe=e=>typeof e=="function",$e=e=>typeof e=="string",ot=e=>typeof e=="symbol",ge=e=>e!==null&&typeof e=="object",go=e=>(ge(e)||oe(e))&&oe(e.then)&&oe(e.catch),bo=Object.prototype.toString,sr=e=>bo.call(e),Wn=e=>sr(e).slice(8,-1),xo=e=>sr(e)==="[object Object]",dl=e=>$e(e)&&e!=="NaN"&&e[0]!=="-"&&""+parseInt(e,10)===e,Bt=il(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),Gn=1e4,us=e=>{let t=Object.create(null),r=0;return s=>{const l=t[s];return l!==void 0?l:(++r>Gn&&(t=Object.create(null),r=1),t[s]=e(s))}},Yn=/-\w/g,st=us(e=>e.replace(Yn,t=>t.slice(1).toUpperCase())),Jn=/\B([A-Z])/g,St=us(e=>e.replace(Jn,"-$1").toLowerCase()),_o=us(e=>e.charAt(0).toUpperCase()+e.slice(1)),Vs=us(e=>e?`on${_o(e)}`:""),pt=(e,t)=>!Object.is(e,t),Or=(e,...t)=>{for(let r=0;r<e.length;r++)e[r](...t)},qo=(e,t,r,s=!1)=>{Object.defineProperty(e,t,{configurable:!0,enumerable:!1,writable:s,value:r})},cl=e=>{const t=parseFloat(e);return isNaN(t)?e:t},Zn=e=>{const t=$e(e)?Number(e):NaN;return isNaN(t)?e:t};let Ll;const ds=()=>Ll||(Ll=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function _e(e){if(se(e)){const t={};for(let r=0;r<e.length;r++){const s=e[r],l=$e(s)?ta(s):_e(s);if(l)for(const o in l)t[o]=l[o]}return t}else if($e(e)||ge(e))return e}const Xn=/;(?![^(]*\))/g,Qn=/:([^]+)/,ea=/"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;function ta(e){const t={};return e.replace(ea,r=>r.startsWith("/*")?"":r).split(Xn).forEach(r=>{if(r){const s=r.split(Qn);s.length>1&&(t[s[0].trim()]=s[1].trim())}}),t}function Z(e){let t="";if($e(e))t=e;else if(se(e))for(let r=0;r<e.length;r++){const s=Z(e[r]);s&&(t+=s+" ")}else if(ge(e))for(const r in e)e[r]&&(t+=r+" ");return t.trim()}const ra="itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly",sa=il(ra);function Ho(e){return!!e||e===""}function la(e,t,r){if(e.length!==t.length)return!1;let s=!0;for(let l=0;s&&l<e.length;l++)s=cs(e[l],t[l],r);return s}function Rl(e,t,r){if(e.size!==t.size)return!1;const s=Array.from(t),l=new Uint8Array(s.length);for(const o of e){let n=-1;for(let a=0;a<s.length;a++)if(!l[a]&&cs(o,s[a],r)){n=a;break}if(n<0)return!1;l[n]=1}return!0}function oa(e,t,r){let s=Tt(e),l=Tt(t);if(s||l||(s=Wr(e),l=Wr(t),s||l))return s&&l?Rl(e,t,r):!1;const o=Object.keys(e).length,n=Object.keys(t).length;if(o!==n)return!1;for(const a in e){const i=fe(e,a),d=fe(t,a);if(i&&!d||!i&&d||!cs(e[a],t[a],r))return!1}return Il(e)===Il(t)}function Bl(e,t,r,s){r||(r=[new Map,new Map]);const[l,o]=r;if(l.has(e)||o.has(t))return l.get(e)===t&&o.get(t)===e;l.set(e,t),o.set(t,e);const n=s(e,t,r);return l.delete(e),o.delete(t),n}function cs(e,t,r){if(e===t)return!0;let s=Al(e),l=Al(t);return s||l?s&&l?e.getTime()===t.getTime():!1:(s=ot(e),l=ot(t),s||l?e===t:(s=se(e),l=se(t),s||l?s&&l?Bl(e,t,r,la):!1:(s=ge(e),l=ge(t),s||l?!s||!l?!1:Bl(e,t,r,oa):String(e)===String(t))))}function Il(e){return Object.getPrototypeOf(e)===null&&e[Symbol.toPrimitive]==null&&typeof e.toString!="function"&&typeof e.valueOf!="function"?sr(e):String(e)}const wo=e=>!!(e&&e.__v_isRef===!0),q=e=>$e(e)?e:e==null?"":se(e)||ge(e)&&(e.toString===bo||!oe(e.toString))?wo(e)?q(e.value):JSON.stringify(e,$o,2):String(e),$o=(e,t)=>wo(t)?$o(e,t.value):Tt(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((r,[s,l],o)=>(r[Ps(s,o)+" =>"]=l,r),{})}:Wr(t)?{[`Set(${t.size})`]:[...t.values()].map(r=>Ps(r))}:ot(t)?Ps(t):ge(t)&&!se(t)&&!xo(t)?String(t):t,Ps=(e,t="")=>{var r;return ot(e)?`Symbol(${(r=e.description)!=null?r:t})`:e};/**
* @vue/reactivity v3.5.46
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Se;class na{constructor(t=!1){this.detached=t,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!t&&Se&&(Se.active?(this.parent=Se,this.index=(Se.scopes||(Se.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let t,r;if(this.scopes){const s=this.scopes.slice();for(t=0,r=s.length;t<r;t++)s[t].pause()}for(t=0,r=this.effects.length;t<r;t++)this.effects[t].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let t,r;if(this.scopes){const l=this.scopes.slice();for(t=0,r=l.length;t<r;t++)l[t].resume()}const s=this.effects.slice();for(t=0,r=s.length;t<r;t++)s[t].resume()}}run(t){if(this._active){const r=Se;try{return Se=this,t()}finally{Se=r}}}on(){++this._on===1&&(this.prevScope=Se,Se=this)}off(){if(this._on>0&&--this._on===0){if(Se===this)Se=this.prevScope;else{let t=Se;for(;t;){if(t.prevScope===this){t.prevScope=this.prevScope;break}t=t.prevScope}}this.prevScope=void 0}}stop(t){if(this._active){this._active=!1;let r,s;for(r=0,s=this.effects.length;r<s;r++)this.effects[r].stop();for(this.effects.length=0,r=0,s=this.cleanups.length;r<s;r++)this.cleanups[r]();if(this.cleanups.length=0,this.scopes){const l=this.scopes.slice();for(r=0,s=l.length;r<s;r++)l[r].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!t){const l=this.parent.scopes.pop();l&&l!==this&&(this.parent.scopes[this.index]=l,l.index=this.index)}this.parent=void 0}}}function Vo(){return Se}function Po(e,t=!1){Se&&(Se.active?Se.cleanups.push(e):e())}let He;const Ts=new WeakSet;class To{constructor(t){this.fn=t,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Se&&(Se.active?Se.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,Ts.has(this)&&(Ts.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||So(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,jl(this),Eo(this);const t=He,r=lt;He=this,lt=!0;try{return this.fn()}finally{Do(this),He=t,lt=r,this.flags&=-3}}stop(){if(this.flags&1){for(let t=this.deps;t;t=t.nextDep)ml(t);this.deps=this.depsTail=void 0,jl(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?Ts.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){Ns(this)&&this.run()}get dirty(){return Ns(this)}}let Co=0,mr,yr;function So(e,t=!1){if(e.flags|=8,t){e.next=yr,yr=e;return}e.next=mr,mr=e}function pl(){Co++}function fl(){if(--Co>0)return;if(yr){let t=yr;for(yr=void 0;t;){const r=t.next;t.next=void 0,t.flags&=-9,t=r}}let e;for(;mr;){let t=mr;for(mr=void 0;t;){const r=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(s){e||(e=s)}t=r}}if(e)throw e}function Eo(e){for(let t=e.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function Do(e){let t,r=e.depsTail,s=r;for(;s;){const l=s.prevDep;s.version===-1?(s===r&&(r=l),ml(s),aa(s)):t=s,s.dep.activeLink=s.prevActiveLink,s.prevActiveLink=void 0,s=l}e.deps=t,e.depsTail=r}function Ns(e){for(let t=e.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(Mo(t.dep.computed)||t.dep.version!==t.version))return!0;return!!e._dirty}function Mo(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===gr)||(e.globalVersion=gr,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!Ns(e))))return;e.flags|=2;const t=e.dep,r=He,s=lt;He=e,lt=!0;try{Eo(e);const l=e.fn(e._value);(t.version===0||pt(l,e._value))&&(e.flags|=128,e._value=l,t.version++)}catch(l){throw t.version++,l}finally{He=r,lt=s,Do(e),e.flags&=-3}}function ml(e,t=!1){const{dep:r,prevSub:s,nextSub:l}=e;if(s&&(s.nextSub=l,e.prevSub=void 0),l&&(l.prevSub=s,e.nextSub=void 0),r.subs===e&&(r.subs=s,!s&&r.computed)){r.computed.flags&=-5;for(let o=r.computed.deps;o;o=o.nextDep)ml(o,!0)}!t&&!--r.sc&&r.map&&r.map.delete(r.key)}function aa(e){const{prevDep:t,nextDep:r}=e;t&&(t.nextDep=r,e.prevDep=void 0),r&&(r.prevDep=t,e.nextDep=void 0)}let lt=!0;const Ao=[];function mt(){Ao.push(lt),lt=!1}function yt(){const e=Ao.pop();lt=e===void 0?!0:e}function jl(e){const{cleanup:t}=e;if(e.cleanup=void 0,t){const r=He;He=void 0;try{t()}finally{He=r}}}let gr=0;class ia{constructor(t,r){this.sub=t,this.dep=r,this.version=r.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class yl{constructor(t){this.computed=t,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(t){if(!He||!lt||He===this.computed)return;let r=this.activeLink;if(r===void 0||r.sub!==He)r=this.activeLink=new ia(He,this),He.deps?(r.prevDep=He.depsTail,He.depsTail.nextDep=r,He.depsTail=r):He.deps=He.depsTail=r,Lo(r);else if(r.version===-1&&(r.version=this.version,r.nextDep)){const s=r.nextDep;s.prevDep=r.prevDep,r.prevDep&&(r.prevDep.nextDep=s),r.prevDep=He.depsTail,r.nextDep=void 0,He.depsTail.nextDep=r,He.depsTail=r,He.deps===r&&(He.deps=s)}return r}trigger(t){this.version++,gr++,this.notify(t)}notify(t){pl();try{for(let r=this.subs;r;r=r.prevSub)r.sub.notify()&&r.sub.dep.notify()}finally{fl()}}}function Lo(e){if(e.dep.sc++,e.sub.flags&4){const t=e.dep.computed;if(t&&!e.dep.subs){t.flags|=20;for(let s=t.deps;s;s=s.nextDep)Lo(s)}const r=e.dep.subs;r!==e&&(e.prevSub=r,r&&(r.nextSub=e)),e.dep.subs=e}}const Us=new WeakMap,It=Symbol(""),zs=Symbol(""),br=Symbol("");function Le(e,t,r){if(lt&&He){let s=Us.get(e);s||Us.set(e,s=new Map);let l=s.get(r);l||(s.set(r,l=new yl),l.map=s,l.key=r),l.track()}}function xt(e,t,r,s,l,o){const n=Us.get(e);if(!n){gr++;return}const a=i=>{i&&i.trigger()};if(pl(),t==="clear")n.forEach(a);else{const i=se(e),d=i&&dl(r);if(i&&r==="length"){const u=Number(s);n.forEach((c,v)=>{(v==="length"||v===br||!ot(v)&&v>=u)&&a(c)})}else switch((r!==void 0||n.has(void 0))&&a(n.get(r)),d&&a(n.get(br)),t){case"add":i?d&&a(n.get("length")):(a(n.get(It)),Tt(e)&&a(n.get(zs)));break;case"delete":i||(a(n.get(It)),Tt(e)&&a(n.get(zs)));break;case"set":Tt(e)&&a(n.get(It));break}}fl()}function Ut(e){const t=he(e);return t===e||(Le(t,"iterate",br),Xe(e))?t:vt(e)?Ht(e)?t.map(r=>Ct(Qe(r))):t.map(Ct):t.map(Qe)}function ps(e){return Le(e=he(e),"iterate",br),e}function dt(e,t){return vt(e)?Ct(Ht(e)?Qe(t):t):Qe(t)}const ua={__proto__:null,[Symbol.iterator](){return Cs(this,Symbol.iterator,e=>dt(this,e))},concat(...e){return Ut(this).concat(...e.map(t=>se(t)?Ut(t):t))},entries(){return Cs(this,"entries",e=>(e[1]=dt(this,e[1]),e))},every(e,t){return kt(this,"every",e,t,void 0,arguments)},filter(e,t){return kt(this,"filter",e,t,r=>r.map(s=>dt(this,s)),arguments)},find(e,t){return kt(this,"find",e,t,r=>dt(this,r),arguments)},findIndex(e,t){return kt(this,"findIndex",e,t,void 0,arguments)},findLast(e,t){return kt(this,"findLast",e,t,r=>dt(this,r),arguments)},findLastIndex(e,t){return kt(this,"findLastIndex",e,t,void 0,arguments)},forEach(e,t){return kt(this,"forEach",e,t,void 0,arguments)},includes(...e){return Ss(this,"includes",e)},indexOf(...e){return Ss(this,"indexOf",e)},join(e){return Ut(this).join(e)},lastIndexOf(...e){return Ss(this,"lastIndexOf",e)},map(e,t){return kt(this,"map",e,t,void 0,arguments)},pop(){return ir(this,"pop")},push(...e){return ir(this,"push",e)},reduce(e,...t){return Fl(this,"reduce",e,t)},reduceRight(e,...t){return Fl(this,"reduceRight",e,t)},shift(){return ir(this,"shift")},some(e,t){return kt(this,"some",e,t,void 0,arguments)},splice(...e){return ir(this,"splice",e)},toReversed(){return Ut(this).toReversed()},toSorted(e){return Ut(this).toSorted(e)},toSpliced(...e){return Ut(this).toSpliced(...e)},unshift(...e){return ir(this,"unshift",e)},values(){return Cs(this,"values",e=>dt(this,e))}};function Cs(e,t,r){const s=ps(e),l=s[t],o=l.call(s);if(s!==e&&!Xe(e)){if(o[Symbol.toStringTag]==="Array Iterator"){const n=Object.create(Object.getPrototypeOf(o));return n.next=()=>Ol(o.next(),r),l!==Ro[t]&&Object.defineProperties(n,{return:{get(){const a=o.return;return typeof a=="function"?a.bind(o):a}},throw:{get(){const a=o.throw;return typeof a=="function"?a.bind(o):a}}}),n}o._next=o.next,o.next=()=>Ol(o._next(),r)}return o}function Ol(e,t){return e.done||(e.value=t(e.value)),e}const Ro=Array.prototype;function kt(e,t,r,s,l,o){const n=ps(e),a=n!==e&&!Xe(e),i=n[t];if(i!==Ro[t]){const c=i.apply(e,o);return a?Qe(c):c}let d=r;n!==e&&(a?d=function(c,v){return r.call(this,dt(e,c),v,e)}:r.length>2&&(d=function(c,v){return r.call(this,c,v,e)}));const u=i.call(n,d,s);return a&&l?l(u):u}function Fl(e,t,r,s){const l=ps(e),o=l!==e&&!Xe(e);let n=r,a=!1;l!==e&&(o?(a=s.length===0,n=function(d,u,c){return a&&(a=!1,d=dt(e,d)),r.call(this,d,dt(e,u),c,e)}):r.length>3&&(n=function(d,u,c){return r.call(this,d,u,c,e)}));const i=l[t](n,...s);return a?dt(e,i):i}function Ss(e,t,r){const s=he(e);Le(s,"iterate",br);const l=s[t](...r);return(l===-1||l===!1)&&gl(r[0])?(r[0]=he(r[0]),s[t](...r)):l}function ir(e,t,r=[]){mt(),pl();const s=he(e)[t].apply(e,r);return fl(),yt(),s}const da=il("__proto__,__v_isRef,__isVue"),Bo=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!=="arguments"&&e!=="caller").map(e=>Symbol[e]).filter(ot));function ca(e){ot(e)||(e=String(e));const t=he(this);return Le(t,"has",e),t.hasOwnProperty(e)}class Io{constructor(t=!1,r=!1){this._isReadonly=t,this._isShallow=r}get(t,r,s){if(r==="__v_skip")return t.__v_skip;const l=this._isReadonly,o=this._isShallow;if(r==="__v_isReactive")return!l;if(r==="__v_isReadonly")return l;if(r==="__v_isShallow")return o;if(r==="__v_raw")return s===(l?o?xa:No:o?Fo:Oo).get(t)||Object.getPrototypeOf(t)===Object.getPrototypeOf(s)?t:void 0;const n=se(t);if(!l){let i;if(n&&(i=ua[r]))return i;if(r==="hasOwnProperty")return ca}const a=Reflect.get(t,r,Me(t)?t:s);if((ot(r)?Bo.has(r):da(r))||(l||Le(t,"get",r),o))return a;if(Me(a)){const i=n&&dl(r)?a:a.value;return l&&ge(i)?Ws(i):i}return ge(a)?l?Ws(a):hl(a):a}}class jo extends Io{constructor(t=!1){super(!1,t)}set(t,r,s,l){let o=t[r];const n=se(t)&&dl(r);if(!this._isShallow){const d=vt(o);if(!Xe(s)&&!vt(s)&&(o=he(o),s=he(s)),!n&&Me(o)&&!Me(s))return d||(o.value=s),!0}const a=n?Number(r)<t.length:fe(t,r),i=Reflect.set(t,r,s,Me(t)?t:l);return t===he(l)&&i&&(a?pt(s,o)&&xt(t,"set",r,s):xt(t,"add",r,s)),i}deleteProperty(t,r){const s=fe(t,r);t[r];const l=Reflect.deleteProperty(t,r);return l&&s&&xt(t,"delete",r,void 0),l}has(t,r){const s=Reflect.has(t,r);return(!ot(r)||!Bo.has(r))&&Le(t,"has",r),s}ownKeys(t){return Le(t,"iterate",se(t)?"length":It),Reflect.ownKeys(t)}}class pa extends Io{constructor(t=!1){super(!0,t)}set(t,r){return!0}deleteProperty(t,r){return!0}}const fa=new jo,ma=new pa,ya=new jo(!0);const Ks=e=>e,Er=e=>Reflect.getPrototypeOf(e);function va(e,t,r){return function(...s){const l=this.__v_raw,o=he(l),n=Tt(o),a=e==="entries"||e===Symbol.iterator&&n,i=e==="keys"&&n,d=l[e](...s),u=r?Ks:t?Ct:Qe;return!t&&Le(o,"iterate",i?zs:It),De(Object.create(d),{next(){const{value:c,done:v}=d.next();return v?{value:c,done:v}:{value:a?[u(c[0]),u(c[1])]:u(c),done:v}}})}}function Dr(e){return function(...t){return e==="delete"?!1:e==="clear"?void 0:this}}function ha(e,t){const r={get(l){const o=this.__v_raw,n=he(o),a=he(l);e||(pt(l,a)&&Le(n,"get",l),Le(n,"get",a));const{has:i}=Er(n),d=t?Ks:e?Ct:Qe;if(i.call(n,l))return d(o.get(l));if(i.call(n,a))return d(o.get(a));o!==n&&o.get(l)},get size(){const l=this.__v_raw;return!e&&Le(he(l),"iterate",It),l.size},has(l){const o=this.__v_raw,n=he(o),a=he(l);return e||(pt(l,a)&&Le(n,"has",l),Le(n,"has",a)),l===a?o.has(l):o.has(l)||o.has(a)},forEach(l,o){const n=this,a=n.__v_raw,i=he(a),d=t?Ks:e?Ct:Qe;return!e&&Le(i,"iterate",It),a.forEach((u,c)=>l.call(o,d(u),d(c),n))}};return De(r,e?{add:Dr("add"),set:Dr("set"),delete:Dr("delete"),clear:Dr("clear")}:{add(l){const o=he(this),n=Er(o),a=he(l),i=!t&&!Xe(l)&&!vt(l)?a:l;return n.has.call(o,i)||pt(l,i)&&n.has.call(o,l)||pt(a,i)&&n.has.call(o,a)||(o.add(i),xt(o,"add",i,i)),this},set(l,o){!t&&!Xe(o)&&!vt(o)&&(o=he(o));const n=he(this),{has:a,get:i}=Er(n);let d=a.call(n,l);d||(l=he(l),d=a.call(n,l));const u=i.call(n,l);return n.set(l,o),d?pt(o,u)&&xt(n,"set",l,o):xt(n,"add",l,o),this},delete(l){const o=he(this),{has:n,get:a}=Er(o);let i=n.call(o,l);i||(l=he(l),i=n.call(o,l)),a&&a.call(o,l);const d=o.delete(l);return i&&xt(o,"delete",l,void 0),d},clear(){const l=he(this),o=l.size!==0,n=l.clear();return o&&xt(l,"clear",void 0,void 0),n}}),["keys","values","entries",Symbol.iterator].forEach(l=>{r[l]=va(l,e,t)}),r}function vl(e,t){const r=ha(e,t);return(s,l,o)=>l==="__v_isReactive"?!e:l==="__v_isReadonly"?e:l==="__v_isShallow"?t:l==="__v_raw"?s:Reflect.get(fe(r,l)&&l in s?r:s,l,o)}const ka={get:vl(!1,!1)},ga={get:vl(!1,!0)},ba={get:vl(!0,!1)};const Oo=new WeakMap,Fo=new WeakMap,No=new WeakMap,xa=new WeakMap;function _a(e){switch(e){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function hl(e){return vt(e)?e:kl(e,!1,fa,ka,Oo)}function qa(e){return kl(e,!1,ya,ga,Fo)}function Ws(e){return kl(e,!0,ma,ba,No)}function kl(e,t,r,s,l){if(!ge(e)||e.__v_raw&&!(t&&e.__v_isReactive)||e.__v_skip||!Object.isExtensible(e))return e;const o=l.get(e);if(o)return o;const n=_a(Wn(e));if(n===0)return e;const a=new Proxy(e,n===2?s:r);return l.set(e,a),a}function Ht(e){return vt(e)?Ht(e.__v_raw):!!(e&&e.__v_isReactive)}function vt(e){return!!(e&&e.__v_isReadonly)}function Xe(e){return!!(e&&e.__v_isShallow)}function gl(e){return e?!!e.__v_raw:!1}function he(e){const t=e&&e.__v_raw;return t?he(t):e}function Ha(e){return!fe(e,"__v_skip")&&Object.isExtensible(e)&&qo(e,"__v_skip",!0),e}const Qe=e=>ge(e)?hl(e):e,Ct=e=>ge(e)?Ws(e):e;function Me(e){return e?e.__v_isRef===!0:!1}function E(e){return Uo(e,!1)}function wa(e){return Uo(e,!0)}function Uo(e,t){return Me(e)?e:new $a(e,t)}class $a{constructor(t,r){this.dep=new yl,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=r?t:he(t),this._value=r?t:Qe(t),this.__v_isShallow=r}get value(){return this.dep.track(),this._value}set value(t){const r=this._rawValue,s=this.__v_isShallow||Xe(t)||vt(t);t=s?t:he(t),pt(t,r)&&(this._rawValue=t,this._value=s?t:Qe(t),this.dep.trigger())}}function T(e){return Me(e)?e.value:e}const Va={get:(e,t,r)=>t==="__v_raw"?e:T(Reflect.get(e,t,r)),set:(e,t,r,s)=>{const l=e[t];return Me(l)&&!Me(r)?(l.value=r,!0):Reflect.set(e,t,r,s)}};function zo(e){return Ht(e)?e:new Proxy(e,Va)}class Pa{constructor(t,r,s){this.fn=t,this.setter=r,this._value=void 0,this.dep=new yl(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=gr-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!r,this.isSSR=s}notify(){if(this.flags|=16,!(this.flags&8)&&He!==this)return So(this,!0),!0}get value(){const t=this.dep.track();return Mo(this),t&&(t.version=this.dep.version),this._value}set value(t){this.setter&&this.setter(t)}}function Ta(e,t,r=!1){let s,l;return oe(e)?s=e:(s=e.get,l=e.set),new Pa(s,l,r)}const Mr={},Gr=new WeakMap;let Dt;function Ca(e,t=!1,r=Dt){if(r){let s=Gr.get(r);s||Gr.set(r,s=[]),s.push(e)}}function Sa(e,t,r=xe){const{immediate:s,deep:l,once:o,scheduler:n,augmentJob:a,call:i}=r,d=H=>l?H:Xe(H)||l===!1||l===0?_t(H,1):_t(H);let u,c,v,k,m=!1,h=!1;if(Me(e)?(c=()=>e.value,m=Xe(e)):Ht(e)?(c=()=>d(e),m=!0):se(e)?(h=!0,m=e.some(H=>Ht(H)||Xe(H)),c=()=>e.map(H=>{if(Me(H))return H.value;if(Ht(H))return d(H);if(oe(H))return i?i(H,2):H()})):oe(e)?t?c=i?()=>i(e,2):e:c=()=>{if(v){mt();try{v()}finally{yt()}}const H=Dt;Dt=u;try{return i?i(e,3,[k]):e(k)}finally{Dt=H}}:c=ft,t&&l){const H=c,_=l===!0?1/0:l;c=()=>_t(H(),_)}const g=Vo(),$=()=>{u.stop(),g&&g.active&&ul(g.effects,u)};if(o&&t){const H=t;t=(..._)=>{try{return H(..._)}finally{$()}}}let w=h?new Array(e.length).fill(Mr):Mr;const x=H=>{if(!(!(u.flags&1)||!u.dirty&&!H))if(t){const _=u.run();if(H||l||m||(h?_.some((P,C)=>pt(P,w[C])):pt(_,w))){const P=Dt;mt();try{v&&v(),Dt=u;const C=[_,w===Mr?void 0:h&&w[0]===Mr?[]:w,k];w=_,i?i(t,3,C):t(...C)}finally{Dt=P,yt()}}}else u.run()};return a&&a(x),u=new To(c),u.scheduler=n?()=>n(x,!1):x,k=H=>Ca(H,!1,u),v=u.onStop=()=>{const H=Gr.get(u);if(H){if(i)i(H,4);else for(const _ of H)_();Gr.delete(u)}},t?s?x(!0):w=u.run():n?n(x.bind(null,!0),!0):u.run(),$.pause=u.pause.bind(u),$.resume=u.resume.bind(u),$.stop=$,$}function _t(e,t=1/0,r){if(t<=0||!ge(e)||e.__v_skip||(r=r||new Map,(r.get(e)||0)>=t))return e;if(r.set(e,t),t--,Me(e))_t(e.value,t,r);else if(se(e))for(let s=0;s<e.length;s++)_t(e[s],t,r);else if(Wr(e)||Tt(e))e.forEach(s=>{_t(s,t,r)});else if(xo(e)){for(const s in e)_t(e[s],t,r);for(const s of Object.getOwnPropertySymbols(e))Object.prototype.propertyIsEnumerable.call(e,s)&&_t(e[s],t,r)}return e}/**
* @vue/runtime-core v3.5.46
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Pr(e,t,r,s){try{return s?e(...s):e()}catch(l){lr(l,t,r)}}function nt(e,t,r,s){if(oe(e)){const l=Pr(e,t,r,s);return l&&go(l)&&l.catch(o=>{lr(o,t,r,void 0,!0)}),l}if(se(e)){const l=[];for(let o=0;o<e.length;o++)l.push(nt(e[o],t,r,s));return l}}function lr(e,t,r,s=!0,l=!1){const o=t?t.vnode:null,{errorHandler:n,throwUnhandledErrorInProduction:a}=t&&t.appContext.config||xe;if(t){let i=t.parent;const d=t.proxy,u=`https://vuejs.org/error-reference/#runtime-${r}`;for(;i;){const c=i.ec;if(c&&!i.isUnmounted&&(!l||i.scope.active)){for(let v=0;v<c.length;v++)if(c[v](e,d,u)===!1)return}i=i.parent}if(n){mt(),Pr(n,null,10,[e,d,u]),yt();return}}Ea(e,r,o,s,a)}function Ea(e,t,r,s=!0,l=!1){if(l)throw e;console.error(e)}const Oe=[];let tt=-1;const ct=[];let Pt=null,Kt=0;const Ko=Promise.resolve();let Yr=null;function Ue(e){const t=Yr||Ko;return e?t.then(this?e.bind(this):e):t}function Da(e){let t=tt+1,r=Oe.length;for(;t<r;){const s=t+r>>>1,l=Oe[s],o=xr(l);o<e||o===e&&l.flags&2?t=s+1:r=s}return t}function bl(e){if(!(e.flags&1)){const t=xr(e),r=Oe[Oe.length-1];!r||!(e.flags&2)&&t>=xr(r)?Oe.push(e):Oe.splice(Da(t),0,e),e.flags|=1,Wo()}}function Wo(){Yr||(Yr=Ko.then(Yo))}function Lt(e){if(!se(e))Pt&&e.id===-1?Pt.splice(Kt+1,0,e):e.flags&1||(ct.push(e),e.flags|=1);else for(let t=0;t<e.length;t++)ct.push(e[t]);Wo()}function Go(e,t,r,s=tt+1){for(;s<Oe.length;s++){const l=Oe[s];if(l&&l.flags&2){if(e&&l.id!==e.uid||t!==void 0&&!(l.id>=t))continue;Oe.splice(s,1),s=e?s-1:tt,l.flags&4&&(l.flags&=-2),l(),l.flags&4||(l.flags&=-2)}}}function Jr(e,t,r=0){if(ct.length){let s=ct,l=0;if(t){s=[];for(let n=0;n<ct.length;n++){const a=ct[n];(a.i!==void 0?!a.i||a.i.uid<r:t.has(a))?ct[l++]=a:s.push(a)}}const o=[...new Set(s)].sort((n,a)=>xr(n)-xr(a));if(ct.length=l,Pt){for(let n=0;n<o.length;n++)Pt.push(o[n]);return}for(Pt=o,Kt=0;Kt<Pt.length;Kt++){const n=Pt[Kt];n.flags&4&&(n.flags&=-2),n.flags&8||n(),n.flags&=-2}Pt=null,Kt=0}}let Es=!1;function Ma(e,t){if(Es){e();return}const r=t===void 0?void 0:new Set(ct);e(),Es=!0;try{Go(void 0,t),Jr(void 0,r,t)}finally{Es=!1}}const xr=e=>e.id==null?e.flags&2?-1:1/0:e.id;function Yo(e){try{for(tt=0;tt<Oe.length;tt++){const t=Oe[tt];t&&!(t.flags&8)&&(t.flags&4&&(t.flags&=-2),Pr(t,t.i,t.i?15:14),t.flags&4||(t.flags&=-2))}}finally{for(;tt<Oe.length;tt++){const t=Oe[tt];t&&(t.flags&=-2)}tt=-1,Oe.length=0,Jr(),Yr=null,(Oe.length||ct.length)&&Yo()}}let Ie=null,Jo=null;function Zr(e){const t=Ie;return Ie=e,Jo=e&&e.type.__scopeId||null,t}function _r(e,t=Ie,r){if(!t||e._n)return e;const s=(...l)=>{s._d&&to(-1);const o=Zr(t),n=wt.length;let a;try{a=e(...l)}finally{for(let i=wt.length;i>n;i--)hs();Zr(o),s._d&&to(1)}return a};return s._n=!0,s._c=!0,s._d=!0,s}function Ft(e,t){if(Ie===null)return e;const r=gs(Ie),s=e.dirs||(e.dirs=[]);for(let l=0;l<t.length;l++){let[o,n,a,i=xe]=t[l];o&&(oe(o)&&(o={mounted:o,updated:o}),o.deep&&_t(n),s.push({dir:o,instance:r,value:n,oldValue:void 0,arg:a,modifiers:i}))}return e}function ut(e,t,r,s){let l=e;if(s==="beforeMount")e._mount=e;else if(s==="beforeUpdate"){const a=t&&t._mount;a&&(a._latest=e,e._mount=a)}else if(s==="mounted"){const a=e._latest;e._mount=e._latest=void 0,a&&(l=a,a._mount=void 0)}const o=l.dirs,n=t&&t.dirs;for(let a=0;a<o.length;a++){let i=o[a];n?i.oldValue=n[a].value:s==="mounted"&&i.oldValue!==void 0&&(i=De({},i,{oldValue:void 0}));let d=i.dir[s];d&&(mt(),nt(d,r,8,[e.el,i,l,t]),yt())}}function Aa(e,t){if(Be){let r=Be.provides;const s=Be.parent&&Be.parent.provides;s===r&&(r=Be.provides=Object.create(s)),r[e]=t}}function Fr(e,t,r=!1){const s=Ki();if(s||Jt){let l=Jt?Jt._context.provides:s?s.parent==null||s.ce?s.vnode.appContext&&s.vnode.appContext.provides:s.parent.provides:void 0;if(l&&e in l)return l[e];if(arguments.length>1)return r&&oe(t)?t.call(s&&s.proxy):t}}const La=Symbol.for("v-scx"),Ra=()=>Fr(La);function Zo(e,t){return xl(e,null,t)}function de(e,t,r){return xl(e,t,r)}function xl(e,t,r=xe){const{immediate:s,deep:l,flush:o,once:n}=r,a=De({},r),i=t&&s||!t&&o!=="post";let d;if(rr){if(o==="sync"){const k=Ra();d=k.__watcherHandles||(k.__watcherHandles=[])}else if(!i){const k=()=>{};return k.stop=ft,k.resume=ft,k.pause=ft,k}}const u=Be;a.call=(k,m,h)=>nt(k,u,m,h);let c=!1;o==="post"?a.scheduler=k=>{k.i=u,Ae(k,u&&u.suspense)}:o!=="sync"&&(c=!0,a.scheduler=(k,m)=>{m?k():bl(k)}),a.augmentJob=k=>{t&&(k.flags|=4),c&&(k.flags|=2,u&&(k.id=u.uid,k.i=u))};const v=Sa(e,t,a);return rr&&(d?d.push(v):i&&v()),v}function Ba(e,t,r){const s=this.proxy,l=$e(e)?e.includes(".")?Xo(s,e):()=>s[e]:e.bind(s,s);let o;oe(t)?o=t:(o=t.handler,r=t);const n=Tr(this),a=xl(l,o.bind(s),r);return n(),a}function Xo(e,t){const r=t.split(".");return()=>{let s=e;for(let l=0;l<r.length&&s;l++)s=s[r[l]];return s}}const Ia=Symbol("_vte"),fs=e=>e.__isTeleport,Ds=Symbol("_leaveCb");function ja(e){let t=e[0];if(e.length>1){for(const r of e)if(r.type!==Fe){t=r;break}}return t}function Qo(e){if(!ms(e))return fs(e.type)&&e.children?ja(e.children):e;if(e.component)return e.component.subTree;const{shapeFlag:t,children:r}=e;if(r){if(t&16)return r[0];if(t&32&&oe(r.default))return r.default()}}function vr(e,t){if(e.shapeFlag&6&&e.component){e.transition=t;const r=e.component.subTree;vr(fs(r.type)&&Qo(r)||r,t)}else if(e.shapeFlag&128){const r=e.suspense;if(r){const s=r.isHydrating?r.pendingBranch:r.activeBranch;s&&vr(s,t.clone(s))}else e.ssContent.transition=t.clone(e.ssContent),e.ssFallback.transition=t.clone(e.ssFallback)}else if(e.transition=t,e.type===z&&se(e.children)){const r=wl(e.children,!1);r&&vr(r,t)}}function Gs(e){if(e.component)return Gs(e.component.subTree);if(e.type===z){const t=se(e.children)&&wl(e.children,!1);return t?Gs(t):void 0}if(e.type!==Fe)return e}function I(e,t){return oe(e)?De({name:e.name},t,{setup:e}):e}function _l(e){e.ids=[e.ids[0]+e.ids[2]+++"-",0,0]}function Nl(e,t){let r;return!!((r=Object.getOwnPropertyDescriptor(e,t))&&!r.configurable)}const Xr=new WeakMap;function Yt(e,t,r,s,l=!1){if(se(e)){e.forEach((h,g)=>Yt(h,t&&(se(t)?t[g]:t),r,s,l));return}if(jt(s)&&!l){s.shapeFlag&512&&s.type.__asyncResolved&&s.component.subTree.component&&Yt(e,t,r,s.component.subTree);return}const o=s.shapeFlag&4?gs(s.component):s.el,n=l?null:o,{i:a,r:i}=e,d=t&&t.r,u=a.refs===xe?a.refs={}:a.refs,c=a.setupState,v=he(c),k=c===xe?ko:h=>Nl(u,h)?!1:fe(v,h),m=(h,g)=>!(g&&Nl(u,g));if(d!=null&&d!==i){if(Ul(t),$e(d))u[d]=null,k(d)&&(c[d]=null);else if(Me(d)){const h=t;m(d,h.k)&&(d.value=null),h.k&&(u[h.k]=null)}}if(oe(i))Pr(i,a,12,[n,u]);else{const h=$e(i),g=Me(i);if(h||g){const $=()=>{if(e.f){const w=h?k(i)?c[i]:u[i]:m()||!e.k?i.value:u[e.k];if(l)se(w)&&ul(w,o);else if(se(w))w.includes(o)||w.push(o);else if(h)u[i]=[o],k(i)&&(c[i]=u[i]);else{const x=[o];m(i,e.k)&&(i.value=x),e.k&&(u[e.k]=x)}}else h?(u[i]=n,k(i)&&(c[i]=n)):g&&(m(i,e.k)&&(i.value=n),e.k&&(u[e.k]=n))};if(n){const w=()=>{$(),Xr.delete(e)};w.id=-1,Xr.set(e,w),Ae(w,r)}else Ul(e),$()}}}function Ul(e){const t=Xr.get(e);t&&(t.flags|=8,Xr.delete(e))}let zl=!1;const zt=()=>{zl||(console.error("Hydration completed but contains mismatches."),zl=!0)},Oa=e=>e.namespaceURI.includes("svg")&&e.tagName!=="foreignObject",Fa=e=>e.namespaceURI.includes("MathML"),Ar=e=>{if(e.nodeType===1){if(Oa(e))return"svg";if(Fa(e))return"mathml"}},Gt=e=>e.nodeType===8;function Na(e){const{mt:t,p:r,o:{patchProp:s,createText:l,nextSibling:o,parentNode:n,remove:a,insert:i,createComment:d}}=e,u=(x,H)=>{if(!H.hasChildNodes()){r(null,x,H),Jr(),H._vnode=x;return}c(H.firstChild,x,null,null,null),Jr(),H._vnode=x},c=(x,H,_,P,C,M=!1)=>{M=M||!!H.dynamicChildren;const G=Gt(x)&&x.data==="[",W=()=>h(x,H,_,P,C,G),{type:re,ref:me,shapeFlag:ye,patchFlag:ue}=H;let ve=x.nodeType;H.el=x,ue===-2&&(M=!1,H.dynamicChildren=null);let X=null;switch(re){case Ot:ve!==3?H.children===""?(i(H.el=l(""),n(x),x),X=x):X=W():(x.data!==H.children&&(zt(),x.data=H.children),X=o(x));break;case Fe:w(x)?(X=o(x),$(H.el=x.content.firstChild,x,_)):ve!==8||G?X=W():X=o(x);break;case Qt:if(G&&(x=o(x),ve=x.nodeType),ve===1||ve===3){X=x;const ie=!H.children.length;for(let ne=0;ne<H.staticCount;ne++)ie&&(H.children+=X.nodeType===1?X.outerHTML:X.data),ne===H.staticCount-1&&(H.anchor=X),X=o(X);return G?o(X):X}else W();break;case z:G?X=m(x,H,_,P,C,M):X=W();break;default:if(ye&1)(ve!==1||H.type.toLowerCase()!==x.tagName.toLowerCase())&&!w(x)?X=W():X=v(x,H,_,P,C,M);else if(ye&6){H.slotScopeIds=C;const ie=n(x);if(G?X=g(x):Gt(x)&&x.data==="teleport start"?X=g(x,x.data,"teleport end"):X=o(x),t(H,ie,null,_,P,Ar(ie),M),(jt(H)||H.component.asyncDep)&&!H.component.subTree){let ne;G?(ne=ee(Qt),ne.anchor=X?X.previousSibling:ie.lastChild):ne=x.nodeType===3?te(""):ee(x.nodeType===8?Fe:"div"),ne.el=x,H.component.subTree=ne}}else ye&64?ve!==8?X=W():X=H.type.hydrate(x,H,_,P,C,M,e,k):ye&128&&(X=H.type.hydrate(x,H,_,P,Ar(n(x)),C,M,e,c))}return me!=null&&Yt(me,null,P,H),X},v=(x,H,_,P,C,M)=>{M=M||!!H.dynamicChildren;const{type:G,dynamicProps:W,props:re,patchFlag:me,shapeFlag:ye,dirs:ue,transition:ve}=H,X=G==="input"||G==="option",ie=!!W;if(X||ie||me!==-1){ue&&ut(H,null,_,"created");let ne=!1;if(w(x)){ne=vn(null,ve)&&_&&_.vnode.props&&_.vnode.props.appear;const ce=x.content.firstChild;if(ne){const Pe=ce.getAttribute("class");Pe&&(ce.$cls=Pe),ve.beforeEnter(ce)}$(ce,x,_),H.el=x=ce}if(ye&16&&!(re&&(re.innerHTML||re.textContent))){let ce=k(x.firstChild,H,x,_,P,C,M);for(ce&&!Nr(x,1)&&zt();ce;){const Pe=ce;ce=ce.nextSibling,a(Pe)}}else if(ye&8){let ce=H.children;ce[0]===`
`&&(x.tagName==="PRE"||x.tagName==="TEXTAREA")&&(ce=ce.slice(1));const{textContent:Pe}=x;Pe!==ce&&Pe!==ce.replace(/\r\n|\r/g,`
`)&&(Nr(x,0)||zt(),x.textContent=H.children)}if(re){if(X||ie||!M||me&48){const ce=x.tagName.includes("-"),Pe=x.namespaceURI.includes("svg")?"svg":x.namespaceURI.includes("MathML")?"mathml":void 0;for(const qe in re)if(X&&(qe.endsWith("value")||qe==="indeterminate")||Vr(qe)&&!Bt(qe)||qe[0]==="."||ce&&!Bt(qe)||W&&W.includes(qe)){if(za(x,qe,re[qe]))continue;s(x,qe,null,re[qe],Pe,_)}}else if(re.onClick)s(x,"onClick",null,re.onClick,void 0,_);else if(me&4&&Ht(re.style))for(const ce in re.style)re.style[ce]}let we;(we=re&&re.onVnodeBeforeMount)&&Ze(we,_,H),ue&&ut(H,null,_,"beforeMount"),((we=re&&re.onVnodeMounted)||ue||ne)&&ts(()=>{we&&Ze(we,_,H),ne&&ve.enter(x),ue&&ut(H,null,_,"mounted")},P)}return x.nextSibling},k=(x,H,_,P,C,M,G)=>{G=G||!!H.dynamicChildren;const W=H.children,re=W.length;let me=!1;for(let ye=0;ye<re;ye++){const ue=G?W[ye]:W[ye]=We(W[ye]),ve=ue.type===Ot;x?(ve&&!G&&ye+1<re&&We(W[ye+1]).type===Ot&&(i(l(x.data.slice(ue.children.length)),_,o(x)),x.data=ue.children),x=c(x,ue,P,C,M,G)):ve&&!ue.children?i(ue.el=l(""),_):(me||(me=!0,Nr(_,1)||zt()),r(null,ue,_,null,P,C,Ar(_),M))}return x},m=(x,H,_,P,C,M)=>{const{slotScopeIds:G}=H;G&&(C=C?C.concat(G):G);const W=n(x),re=k(o(x),H,W,_,P,C,M);return re&&Gt(re)&&re.data==="]"?o(H.anchor=re):(zt(),i(H.anchor=d("]"),W,re),re)},h=(x,H,_,P,C,M)=>{if(Wa(x,H)||zt(),H.el=null,M){const re=g(x);for(;;){const me=o(x);if(me&&me!==re)a(me);else break}}const G=o(x),W=n(x);return a(x),r(null,H,W,G,_,P,Ar(W),C),_&&_.vnode.el===x&&(_.vnode.el=H.el,vs(_,H.el)),G},g=(x,H="[",_="]")=>{let P=0;for(;x;)if(x=o(x),x&&Gt(x)&&(x.data===H&&P++,x.data===_)){if(P===0)return o(x);P--}return x},$=(x,H,_)=>{const P=H.parentNode;P&&P.replaceChild(x,H);let C=_;for(;C;)C.vnode.el===H&&(C.vnode.el=C.subTree.el=x),C=C.parent},w=x=>x.nodeType===1&&x.tagName==="TEMPLATE";return[u,c]}const Ua=new Set(["src","srcset","href","poster"]);function za(e,t,r){return Ua.has(t)?e.getAttribute(t)===(r==null?null:`${r}`):!1}const Qr="data-allow-mismatch",Ka={0:"text",1:"children",2:"class",3:"style",4:"attribute"};function Nr(e,t){if(t===0||t===1)for(;e&&!e.hasAttribute(Qr);)e=e.parentElement;return ql(e&&e.getAttribute(Qr),t)}function ql(e,t){if(e==null)return!1;if(e==="")return!0;{const r=e.split(",");return t===0&&r.includes("children")?!0:r.includes(Ka[t])}}function Wa(e,t){return Nr(e.parentElement,1)||Ga(e)||Ya(t)}function Ga(e){return e.nodeType===1&&ql(e.getAttribute(Qr),1)}function Ya({props:e}){const t=e&&e[Qr];return typeof t=="string"&&ql(t,1)}ds().requestIdleCallback;ds().cancelIdleCallback;function Ja(e,t){if(Gt(e)&&e.data==="["){let r=1,s=e.nextSibling;for(;s;){if(s.nodeType===1){if(t(s)===!1)break}else if(Gt(s))if(s.data==="]"){if(--r===0)break}else s.data==="["&&r++;s=s.nextSibling}}else t(e)}const jt=e=>!!e.type.__asyncLoader;function Za(e){oe(e)&&(e={loader:e});const{loader:t,loadingComponent:r,errorComponent:s,delay:l=200,hydrate:o,timeout:n,suspensible:a=!0,onError:i}=e;let d=null,u,c=0;const v=()=>(c++,d=null,k()),k=()=>{let m;return d||(m=d=t().catch(h=>{if(h=h instanceof Error?h:new Error(String(h)),i)return new Promise((g,$)=>{i(h,()=>g(v()),()=>$(h),c+1)});throw h}).then(h=>m!==d&&d?d:(h&&(h.__esModule||h[Symbol.toStringTag]==="Module")&&(h=h.default),u=h,h)))};return I({name:"AsyncComponentWrapper",__asyncLoader:k,__asyncHydrate(m,h,g){const $=m.isConnected;let w=!1;(h.bu||(h.bu=[])).push(()=>w=!0);const x=()=>{w||!m.parentNode||$&&!m.isConnected||g()},H=o?()=>{const _=o(x,P=>Ja(m,P));_&&(h.bum||(h.bum=[])).push(_)}:x;u?H():k().then(()=>!h.isUnmounted&&H())},get __asyncResolved(){return u},setup(){const m=Be;if(_l(m),u)return()=>Lr(u,m);const h=_=>{d=null,lr(_,m,13,!s,!0)};if(a&&m.suspense||rr)return k().then(_=>()=>Lr(_,m)).catch(_=>(h(_),()=>s?ee(s,{error:_}):null));const g=E(!1),$=E(),w=E(!!l);let x,H;return Po(()=>{x!=null&&clearTimeout(x),H!=null&&clearTimeout(H)}),l&&(H=setTimeout(()=>{m.isUnmounted||(w.value=!1)},l)),n!=null&&(x=setTimeout(()=>{if(!m.isUnmounted&&!g.value&&!$.value){const _=new Error(`Async component timed out after ${n}ms.`);h(_),$.value=_}},n)),k().then(()=>{m.isUnmounted||(g.value=!0,m.parent&&ms(m.parent.vnode)&&m.parent.update())}).catch(_=>{if(m.isUnmounted){d=null;return}h(_),$.value=_}),()=>{if(g.value&&u)return Lr(u,m);if($.value&&s)return ee(s,{error:$.value});if(r&&!w.value)return Lr(r,m)}}})}function Lr(e,t){const{ref:r,props:s,children:l,ce:o}=t.vnode,n=ee(e,s,l);return n.ref=r,n.ce=o,delete t.vnode.ce,n}const ms=e=>e.type.__isKeepAlive;function Xa(e,t){en(e,"a",t)}function Qa(e,t){en(e,"da",t)}function en(e,t,r=Be){const s=e.__wdc||(e.__wdc=()=>{let l=r;for(;l;){if(l.isDeactivated)return;l=l.parent}return e()});if(qr(t,s,r),r){let l=r.parent;for(;l&&l.parent;)ms(l.parent.vnode)&&ei(s,t,r,l),l=l.parent}}function ei(e,t,r,s){const l=qr(t,e,s,!0),o=qr("um",()=>ul(s[t],l),r);o.flags=16}function qr(e,t,r=Be,s=!1){if(r){const l=r[e]||(r[e]=[]),o=t.__weh||(t.__weh=(...n)=>{mt();const a=Tr(r),i=nt(t,r,e,n);return a(),yt(),i});return s?l.unshift(o):l.push(o),o}}const $t=e=>(t,r=Be)=>{(!rr||e==="sp")&&qr(e,(...s)=>t(...s),r)},ti=$t("bm"),et=$t("m"),ri=$t("bu"),si=$t("u"),Ye=$t("bum"),Hl=$t("um"),li=$t("sp"),oi=$t("rtg"),ni=$t("rtc");function ai(e,t=Be){qr("ec",e,t)}const ii=Symbol.for("v-ndc");function Y(e,t,r,s){let l;const o=r,n=se(e);if(n||$e(e)){const a=n&&Ht(e);let i=!1,d=!1;a&&(i=!Xe(e),d=vt(e),e=ps(e)),l=new Array(e.length);for(let u=0,c=e.length;u<c;u++)l[u]=t(i?d?Ct(Qe(e[u])):Qe(e[u]):e[u],u,void 0,o)}else if(typeof e=="number")if(!Number.isInteger(e)||e<0)l=[];else{l=new Array(e);for(let a=0;a<e;a++)l[a]=t(a+1,a,void 0,o)}else if(ge(e))if(e[Symbol.iterator])l=Array.from(e,(a,i)=>t(a,i,void 0,o));else{const a=Object.keys(e);l=new Array(a.length);for(let i=0,d=a.length;i<d;i++){const u=a[i];l[i]=t(e[u],u,i,o)}}else l=[];return l}function ae(e,t,r,s,l,o){if(r==null&&(r={}),Ie.ce||Ie.parent&&jt(Ie.parent)&&Ie.parent.ce){const d=r,u=Object.keys(d).length>0;return t!=="default"&&(d.name=t),f(),Re(z,null,[ee("slot",d,s&&s())],u?-2:64)}let n=e[t];n&&n._c&&(n._d=!1);const a=wt.length;f();let i;try{const d=n&&tn(n(r)),u=r.key||o||d&&d.key;i=Re(z,{key:(u&&!ot(u)?u:`_${t}`)+(!d&&s?"_fb":"")},d||(s?s():[]),d&&e._===1?64:-2)}catch(d){for(let u=wt.length;u>a;u--)hs();throw d}finally{n&&n._c&&(n._d=!0)}return i.scopeId&&(i.slotScopeIds=[i.scopeId+"-s"]),i}function tn(e){return e.some(t=>ks(t)?!(t.type===Fe||t.type===z&&!tn(t.children)):!0)?e:null}const Ys=e=>e?wn(e)?gs(e):Ys(e.parent):null,hr=De(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>Ys(e.parent),$root:e=>Ys(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>sn(e),$forceUpdate:e=>e.f||(e.f=()=>{bl(e.update)}),$nextTick:e=>e.n||(e.n=Ue.bind(e.proxy)),$watch:e=>Ba.bind(e)}),Ms=(e,t)=>e!==xe&&!e.__isScriptSetup&&fe(e,t),ui={get({_:e},t){if(t==="__v_skip")return!0;const{ctx:r,setupState:s,data:l,props:o,accessCache:n,type:a,appContext:i}=e;if(t[0]!=="$"){const v=n[t];if(v!==void 0)switch(v){case 1:return s[t];case 2:return l[t];case 4:return r[t];case 3:return o[t]}else{if(Ms(s,t))return n[t]=1,s[t];if(l!==xe&&fe(l,t))return n[t]=2,l[t];if(fe(o,t))return n[t]=3,o[t];if(r!==xe&&fe(r,t))return n[t]=4,r[t];Js&&(n[t]=0)}}const d=hr[t];let u,c;if(d)return t==="$attrs"&&Le(e.attrs,"get",""),d(e);if((u=a.__cssModules)&&(u=u[t]))return u;if(r!==xe&&fe(r,t))return n[t]=4,r[t];if(c=i.config.globalProperties,fe(c,t))return c[t]},set({_:e},t,r){const{data:s,setupState:l,ctx:o}=e;return Ms(l,t)?(l[t]=r,!0):s!==xe&&fe(s,t)?(s[t]=r,!0):fe(e.props,t)||t[0]==="$"&&t.slice(1)in e?!1:(o[t]=r,!0)},has({_:{data:e,setupState:t,accessCache:r,ctx:s,appContext:l,props:o,type:n}},a){let i;return!!(r[a]||e!==xe&&a[0]!=="$"&&fe(e,a)||Ms(t,a)||fe(o,a)||fe(s,a)||fe(hr,a)||fe(l.config.globalProperties,a)||(i=n.__cssModules)&&i[a])},defineProperty(e,t,r){return r.get!=null?e._.accessCache[t]=0:fe(r,"value")&&this.set(e,t,r.value,null),Reflect.defineProperty(e,t,r)}};function Kl(e){return se(e)?e.reduce((t,r)=>(t[r]=null,t),{}):e}let Js=!0;function di(e){const t=sn(e),r=e.proxy,s=e.ctx;Js=!1,t.beforeCreate&&Wl(t.beforeCreate,e,"bc");const{data:l,computed:o,methods:n,watch:a,provide:i,inject:d,created:u,beforeMount:c,mounted:v,beforeUpdate:k,updated:m,activated:h,deactivated:g,beforeDestroy:$,beforeUnmount:w,destroyed:x,unmounted:H,render:_,renderTracked:P,renderTriggered:C,errorCaptured:M,serverPrefetch:G,expose:W,inheritAttrs:re,components:me,directives:ye,filters:ue}=t;if(d&&ci(d,s,null),n)for(const ie in n){const ne=n[ie];oe(ne)&&(s[ie]=ne.bind(r))}if(l){const ie=l.call(r,r);ge(ie)&&(e.data=hl(ie))}if(Js=!0,o)for(const ie in o){const ne=o[ie],we=oe(ne)?ne.bind(r,r):oe(ne.get)?ne.get.bind(r,r):ft,ce=!oe(ne)&&oe(ne.set)?ne.set.bind(r):ft,Pe=U({get:we,set:ce});Object.defineProperty(s,ie,{enumerable:!0,configurable:!0,get:()=>Pe.value,set:qe=>Pe.value=qe})}if(a)for(const ie in a)rn(a[ie],s,r,ie);if(i){const ie=oe(i)?i.call(r):i;Reflect.ownKeys(ie).forEach(ne=>{Aa(ne,ie[ne])})}u&&Wl(u,e,"c");function X(ie,ne){se(ne)?ne.forEach(we=>ie(we.bind(r))):ne&&ie(ne.bind(r))}if(X(ti,c),X(et,v),X(ri,k),X(si,m),X(Xa,h),X(Qa,g),X(ai,M),X(ni,P),X(oi,C),X(Ye,w),X(Hl,H),X(li,G),se(W))if(W.length){const ie=e.exposed||(e.exposed={});W.forEach(ne=>{Object.defineProperty(ie,ne,{get:()=>r[ne],set:we=>r[ne]=we,enumerable:!0})})}else e.exposed||(e.exposed={});_&&e.render===ft&&(e.render=_),re!=null&&(e.inheritAttrs=re),me&&(e.components=me),ye&&(e.directives=ye),G&&_l(e)}function ci(e,t,r=ft){se(e)&&(e=Zs(e));for(const s in e){const l=e[s];let o;ge(l)?"default"in l?o=Fr(l.from||s,l.default,!0):o=Fr(l.from||s):o=Fr(l),Me(o)?Object.defineProperty(t,s,{enumerable:!0,configurable:!0,get:()=>o.value,set:n=>o.value=n}):t[s]=o}}function Wl(e,t,r){nt(se(e)?e.map(s=>s.bind(t.proxy)):e.bind(t.proxy),t,r)}function rn(e,t,r,s){let l=s.includes(".")?Xo(r,s):()=>r[s];if($e(e)){const o=t[e];oe(o)&&de(l,o)}else if(oe(e))de(l,e.bind(r));else if(ge(e))if(se(e))e.forEach(o=>rn(o,t,r,s));else{const o=oe(e.handler)?e.handler.bind(r):t[e.handler];oe(o)&&de(l,o,e)}}function sn(e){const t=e.type,{mixins:r,extends:s}=t,{mixins:l,optionsCache:o,config:{optionMergeStrategies:n}}=e.appContext,a=o.get(t);let i;return a?i=a:!l.length&&!r&&!s?i=t:(i={},l.length&&l.forEach(d=>es(i,d,n,!0)),es(i,t,n)),ge(t)&&o.set(t,i),i}function es(e,t,r,s=!1){const{mixins:l,extends:o}=t;o&&es(e,o,r,!0),l&&l.forEach(n=>es(e,n,r,!0));for(const n in t)if(!(s&&n==="expose")){const a=pi[n]||r&&r[n];e[n]=a?a(e[n],t[n]):t[n]}return e}const pi={data:Gl,props:Yl,emits:Yl,methods:pr,computed:pr,beforeCreate:je,created:je,beforeMount:je,mounted:je,beforeUpdate:je,updated:je,beforeDestroy:je,beforeUnmount:je,destroyed:je,unmounted:je,activated:je,deactivated:je,errorCaptured:je,serverPrefetch:je,components:pr,directives:pr,watch:mi,provide:Gl,inject:fi};function Gl(e,t){return t?e?function(){return De(oe(e)?e.call(this,this):e,oe(t)?t.call(this,this):t)}:t:e}function fi(e,t){return pr(Zs(e),Zs(t))}function Zs(e){if(se(e)){const t={};for(let r=0;r<e.length;r++)t[e[r]]=e[r];return t}return e}function je(e,t){return e?[...new Set([].concat(e,t))]:t}function pr(e,t){return e?De(Object.create(null),e,t):t}function Yl(e,t){return e?se(e)&&se(t)?[...new Set([...e,...t])]:De(Object.create(null),Kl(e),Kl(t??{})):t}function mi(e,t){if(!e)return t;if(!t)return e;const r=De(Object.create(null),e);for(const s in t)r[s]=je(e[s],t[s]);return r}function ln(){return{app:null,config:{isNativeTag:ko,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let yi=0;function vi(e,t){return function(s,l=null){oe(s)||(s=De({},s)),l!=null&&!ge(l)&&(l=null);const o=ln(),n=new WeakSet,a=[];let i=!1;const d=o.app={_uid:yi++,_component:s,_props:l,_container:null,_context:o,_instance:null,version:Xi,get config(){return o.config},set config(u){},use(u,...c){return n.has(u)||(u&&oe(u.install)?(n.add(u),u.install(d,...c)):oe(u)&&(n.add(u),u(d,...c))),d},mixin(u){return o.mixins.includes(u)||o.mixins.push(u),d},component(u,c){return c?(o.components[u]=c,d):o.components[u]},directive(u,c){return c?(o.directives[u]=c,d):o.directives[u]},mount(u,c,v){if(!i){const k=d._ceVNode||ee(s,l);return k.appContext=o,v===!0?v="svg":v===!1&&(v=void 0),c&&t?t(k,u):e(k,u,v),i=!0,d._container=u,u.__vue_app__=d,gs(k.component)}},onUnmount(u){a.push(u)},unmount(){i&&(nt(a,d._instance,16),e(null,d._container),delete d._container.__vue_app__)},provide(u,c){return o.provides[u]=c,d},runWithContext(u){const c=Jt;Jt=d;try{return u()}finally{Jt=c}}};return d}}let Jt=null;const hi=(e,t)=>t==="modelValue"||t==="model-value"?e.modelModifiers:e[`${t}Modifiers`]||e[`${st(t)}Modifiers`]||e[`${St(t)}Modifiers`];function ki(e,t,...r){if(e.isUnmounted)return;const s=e.vnode.props||xe;let l=r;const o=t.startsWith("update:"),n=o&&hi(s,t.slice(7));n&&(n.trim&&(l=r.map(u=>$e(u)?u.trim():u)),n.number&&(l=l.map(cl)));let a,i=s[a=Vs(t)]||s[a=Vs(st(t))];!i&&o&&(i=s[a=Vs(St(t))]),i&&nt(i,e,6,l);const d=s[a+"Once"];if(d){if(!e.emitted)e.emitted={};else if(e.emitted[a])return;e.emitted[a]=!0,nt(d,e,6,l)}}const gi=new WeakMap;function on(e,t,r=!1){const s=r?gi:t.emitsCache,l=s.get(e);if(l!==void 0)return l;const o=e.emits;let n={},a=!1;if(!oe(e)){const i=d=>{const u=on(d,t,!0);u&&(a=!0,De(n,u))};!r&&t.mixins.length&&t.mixins.forEach(i),e.extends&&i(e.extends),e.mixins&&e.mixins.forEach(i)}return!o&&!a?(ge(e)&&s.set(e,null),null):(se(o)?o.forEach(i=>n[i]=null):De(n,o),ge(e)&&s.set(e,n),n)}function ys(e,t){return!e||!Vr(t)?!1:(t=t.slice(2),t=t==="Once"?t:t.replace(/Once$/,""),fe(e,t[0].toLowerCase()+t.slice(1))||fe(e,St(t))||fe(e,t))}function As(e){const{type:t,vnode:r,proxy:s,withProxy:l,propsOptions:[o],slots:n,attrs:a,emit:i,render:d,renderCache:u,props:c,data:v,setupState:k,ctx:m,inheritAttrs:h}=e,g=Zr(e);let $,w;try{if(r.shapeFlag&4){const H=l||s,_=H;$=We(d.call(_,H,u,c,k,v,m)),w=a}else{const H=t;$=We(H.length>1?H(c,{attrs:a,slots:n,emit:i}):H(c,null)),w=t.props?a:bi(a)}}catch(H){wt.length=0,lr(H,e,1),$=ee(Fe)}let x=$;if(w&&h!==!1){const H=Object.keys(w),{shapeFlag:_}=x;H.length&&_&7&&(o&&H.some(is)&&(w=xi(w,o)),x=tr(x,w,!1,!0))}if(r.dirs&&(x=tr(x,null,!1,!0),x.dirs=x.dirs?x.dirs.concat(r.dirs):r.dirs),r.transition){const H=fs(x.type)&&Qo(x)||x;vr(H,r.transition)}return $=x,Zr(g),$}function wl(e,t=!0){let r;for(let s=0;s<e.length;s++){const l=e[s];if(ks(l)){if(l.type!==Fe||l.children==="v-if"){if(r)return;r=l}}else return}return r}const bi=e=>{let t;for(const r in e)(r==="class"||r==="style"||Vr(r))&&((t||(t={}))[r]=e[r]);return t},xi=(e,t)=>{const r={};for(const s in e)(!is(s)||!(s.slice(9)in t))&&(r[s]=e[s]);return r};function _i(e,t,r){const{props:s,children:l,component:o}=e,{props:n,children:a,patchFlag:i}=t,d=o.emitsOptions;if(t.dirs||t.transition)return!0;if(r&&i>=0){if(i&1024)return!0;if(i&16)return s?Jl(s,n,d):!!n;if(i&8){const u=t.dynamicProps;for(let c=0;c<u.length;c++){const v=u[c];if(nn(n,s,v)&&!ys(d,v))return!0}}}else return(l||a)&&(!a||!a.$stable)?!0:s===n?!1:s?n?Jl(s,n,d):!0:!!n;return!1}function Jl(e,t,r){const s=Object.keys(t);if(s.length!==Object.keys(e).length)return!0;for(let l=0;l<s.length;l++){const o=s[l];if(!fe(e,o)||nn(t,e,o)&&!ys(r,o))return!0}return!1}function nn(e,t,r){const s=e[r],l=t[r];return r==="style"&&ge(s)&&ge(l)?!cs(s,l):s!==l}function vs({vnode:e,parent:t,suspense:r},s){for(;t;){const l=t.subTree;if(l.suspense&&l.suspense.activeBranch===e&&(l.suspense.vnode.el=l.el=s,e=l),l===e)(e=t.vnode).el=s,t=t.parent;else break}r&&r.activeBranch===e&&(r.vnode.el=s)}const an={},un=()=>Object.create(an),dn=e=>Object.getPrototypeOf(e)===an;function qi(e,t,r,s=!1){const l={},o=un();e.propsDefaults=Object.create(null),cn(e,t,l,o);for(const n in e.propsOptions[0])n in l||(l[n]=void 0);r?e.props=s?l:qa(l):e.type.props?e.props=l:e.props=o,e.attrs=o}function Hi(e,t,r,s){const{props:l,attrs:o,vnode:{patchFlag:n}}=e,a=he(l),[i]=e.propsOptions;let d=!1;if((s||n>0)&&!(n&16)){if(n&8){const u=e.vnode.dynamicProps;for(let c=0;c<u.length;c++){let v=u[c];if(ys(e.emitsOptions,v))continue;const k=t[v];if(i)if(fe(o,v))k!==o[v]&&(o[v]=k,d=!0);else{const m=st(v);l[m]=Xs(i,a,m,k,e,!1)}else k!==o[v]&&(o[v]=k,d=!0)}}}else{cn(e,t,l,o)&&(d=!0);let u;for(const c in a)(!t||!fe(t,c)&&((u=St(c))===c||!fe(t,u)))&&(i?r&&(r[c]!==void 0||r[u]!==void 0)&&(l[c]=Xs(i,a,c,void 0,e,!0)):delete l[c]);if(o!==a)for(const c in o)(!t||!fe(t,c))&&(delete o[c],d=!0)}d&&xt(e.attrs,"set","")}function cn(e,t,r,s){const[l,o]=e.propsOptions;let n=!1,a;if(t)for(let i in t){if(Bt(i))continue;const d=t[i];let u;l&&fe(l,u=st(i))?!o||!o.includes(u)?r[u]=d:(a||(a={}))[u]=d:ys(e.emitsOptions,i)||(!(i in s)||d!==s[i])&&(s[i]=d,n=!0)}if(o){const i=he(r),d=a||xe;for(let u=0;u<o.length;u++){const c=o[u];r[c]=Xs(l,i,c,d[c],e,!fe(d,c))}}return n}function Xs(e,t,r,s,l,o){const n=e[r];if(n!=null){const a=fe(n,"default");if(a&&s===void 0){const i=n.default;if(n.type!==Function&&!n.skipFactory&&oe(i)){const{propsDefaults:d}=l;if(r in d)s=d[r];else{const u=Tr(l);s=d[r]=i.call(null,t),u()}}else s=i;l.ce&&l.ce._setProp(r,s)}n[0]&&(o&&!a?s=!1:n[1]&&(s===""||s===St(r))&&(s=!0))}return s}const wi=new WeakMap;function pn(e,t,r=!1){const s=r?wi:t.propsCache,l=s.get(e);if(l)return l;const o=e.props,n={},a=[];let i=!1;if(!oe(e)){const u=c=>{i=!0;const[v,k]=pn(c,t,!0);De(n,v),k&&a.push(...k)};!r&&t.mixins.length&&t.mixins.forEach(u),e.extends&&u(e.extends),e.mixins&&e.mixins.forEach(u)}if(!o&&!i)return ge(e)&&s.set(e,At),At;if(se(o))for(let u=0;u<o.length;u++){const c=st(o[u]);Zl(c)&&(n[c]=xe)}else if(o)for(const u in o){const c=st(u);if(Zl(c)){const v=o[u],k=n[c]=se(v)||oe(v)?{type:v}:De({},v),m=k.type;let h=!1,g=!0;if(se(m))for(let $=0;$<m.length;++$){const w=m[$],x=oe(w)&&w.name;if(x==="Boolean"){h=!0;break}else x==="String"&&(g=!1)}else h=oe(m)&&m.name==="Boolean";k[0]=h,k[1]=g,(h||fe(k,"default"))&&a.push(c)}}const d=[n,a];return ge(e)&&s.set(e,d),d}function Zl(e){return e[0]!=="$"&&!Bt(e)}const $l=e=>e==="_"||e==="_ctx"||e==="$stable",Vl=e=>se(e)?e.map(We):[We(e)],$i=(e,t,r)=>{if(t._n)return t;const s=_r((...l)=>Vl(t(...l)),r);return s._c=!1,s},fn=(e,t,r)=>{const s=e._ctx;for(const l in e){if($l(l))continue;const o=e[l];if(oe(o))t[l]=$i(l,o,s);else if(o!=null){const n=Vl(o);t[l]=()=>n}}},mn=(e,t)=>{const r=Vl(t);e.slots.default=()=>r},yn=(e,t,r)=>{for(const s in t)(r||!$l(s))&&(e[s]=t[s])},Vi=(e,t,r)=>{const s=e.slots=un();if(e.vnode.shapeFlag&32){const l=t._;l?(yn(s,t,r),r&&qo(s,"_",l,!0)):fn(t,s)}else t&&mn(e,t)},Pi=(e,t,r)=>{const{vnode:s,slots:l}=e;let o=!0,n=xe;if(s.shapeFlag&32){const a=t._;a?r&&a===1?o=!1:yn(l,t,r):(o=!t.$stable,fn(t,l)),n=t}else t&&(mn(e,t),n={default:1});if(o)for(const a in l)!$l(a)&&n[a]==null&&delete l[a]},Ae=ts;function Ti(e){return Ci(e,Na)}function Ci(e,t){const r=ds();r.__VUE__=!0;const{insert:s,remove:l,patchProp:o,createElement:n,createText:a,createComment:i,setText:d,setElementText:u,parentNode:c,nextSibling:v,setScopeId:k=ft,insertStaticContent:m}=e,h=(b,V,S,B=null,D=null,L=null,N=void 0,F=null,j=!!V.dynamicChildren)=>{if(b===V)return;b&&!qt(b,V)&&(B=Sr(b),qe(b,D,L,!0),b=null),V.patchFlag===-2&&(j=!1,V.dynamicChildren=null),V.dynamicChildren&&b&&b.dynamicChildren&&b.dynamicChildren.hasOnce&&(V.dynamicChildren===At&&(V.dynamicChildren=[]),V.dynamicChildren.hasOnce=!0);const{type:A,ref:Q,shapeFlag:K}=V;switch(A){case Ot:g(b,V,S,B);break;case Fe:$(b,V,S,B);break;case Qt:b==null&&w(V,S,B,N);break;case z:me(b,V,S,B,D,L,N,F,j);break;default:K&1?_(b,V,S,B,D,L,N,F,j):K&6?ye(b,V,S,B,D,L,N,F,j):(K&64||K&128)&&A.process(b,V,S,B,D,L,N,F,j,Nt)}Q!=null&&D?Yt(Q,b&&b.ref,L,V||b,!V):Q==null&&b&&b.ref!=null&&Yt(b.ref,null,L,b,!0)},g=(b,V,S,B)=>{if(b==null)s(V.el=a(V.children),S,B);else{const D=V.el=b.el;V.children!==b.children&&d(D,V.children)}},$=(b,V,S,B)=>{b==null?s(V.el=i(V.children||""),S,B):V.el=b.el},w=(b,V,S,B)=>{[b.el,b.anchor]=m(b.children,V,S,B,b.el,b.anchor)},x=({el:b,anchor:V},S,B)=>{let D;for(;b&&b!==V;)D=v(b),s(b,S,B),b=D;s(V,S,B)},H=({el:b,anchor:V})=>{let S;for(;b&&b!==V;)S=v(b),l(b),b=S;l(V)},_=(b,V,S,B,D,L,N,F,j)=>{if(V.type==="svg"?N="svg":V.type==="math"&&(N="mathml"),b==null)P(V,S,B,D,L,N,F,j);else{const A=b.el&&b.el._isVueCE?b.el:null;try{A&&A._beginPatch(),G(b,V,D,L,N,F,j)}finally{A&&A._endPatch()}}},P=(b,V,S,B,D,L,N,F)=>{let j,A;const{props:Q,shapeFlag:K,transition:J,dirs:le}=b;if(j=b.el=n(b.type,L,Q&&Q.is,Q),K&8?u(j,b.children):K&16&&M(b.children,j,null,B,D,Ls(b,L),N,F),le&&ut(b,null,B,"created"),C(j,b,b.scopeId,N,B),Q){for(const be in Q)be!=="value"&&!Bt(be)&&o(j,be,null,Q[be],L,B);"value"in Q&&o(j,"value",null,Q.value,L),(A=Q.onVnodeBeforeMount)&&Ze(A,B,b)}le&&ut(b,null,B,"beforeMount");const pe=vn(D,J);pe?J.beforeEnter(j):J&&!J.persisted&&(j[el]=!0),s(j,V,S),((A=Q&&Q.onVnodeMounted)||pe||le)&&Ae(()=>{try{A&&Ze(A,B,b),pe&&J.enter(j),le&&ut(b,null,B,"mounted")}finally{}},D)},C=(b,V,S,B,D)=>{if(S&&k(b,S),B)for(let L=0;L<B.length;L++)k(b,B[L]);if(D){let L=D.subTree;if(V===L||gn(L.type)&&(L.ssContent===V||L.ssFallback===V)){const N=D.vnode;C(b,N,N.scopeId,N.slotScopeIds,D.parent)}}},M=(b,V,S,B,D,L,N,F,j=0)=>{for(let A=j;A<b.length;A++){const Q=b[A]=F?bt(b[A]):We(b[A]);h(null,Q,V,S,B,D,L,N,F)}},G=(b,V,S,B,D,L,N)=>{const F=V.el=b.el;let{patchFlag:j,dynamicChildren:A,dirs:Q}=V;j|=b.patchFlag&16;const K=b.props||xe,J=V.props||xe;let le;if(S&&Et(S,!1),(le=J.onVnodeBeforeUpdate)&&Ze(le,S,V,b),Q&&ut(V,b,S,"beforeUpdate"),S&&Et(S,!0),A&&(!b.dynamicChildren||b.dynamicChildren.length!==A.length)&&(j=0,N=!1,A=null),(K.innerHTML&&J.innerHTML==null||K.textContent&&J.textContent==null)&&u(F,""),A?W(b.dynamicChildren,A,F,S,B,Ls(V,D),L):N||ne(b,V,F,null,S,B,Ls(V,D),L,!1),j>0){if(j&16)re(F,K,J,S,D);else if(j&2&&K.class!==J.class&&o(F,"class",null,J.class,D),j&4&&o(F,"style",K.style,J.style,D),j&8){const pe=V.dynamicProps;for(let be=0;be<pe.length;be++){const ke=pe[be],Ce=K[ke],Ee=J[ke];(Ee!==Ce||ke==="value")&&o(F,ke,Ce,Ee,D,S)}}j&1&&b.children!==V.children&&u(F,V.children)}else!N&&A==null&&re(F,K,J,S,D);((le=J.onVnodeUpdated)||Q)&&Ae(()=>{le&&Ze(le,S,V,b),Q&&ut(V,b,S,"updated")},B)},W=(b,V,S,B,D,L,N)=>{for(let F=0;F<V.length;F++){const j=b[F],A=V[F],Q=j.el||Zt(j),K=Q&&(j.type===z||!qt(j,A)||j.shapeFlag&198)?c(Q):S;h(j,A,K,null,B,D,L,N,!0)}},re=(b,V,S,B,D)=>{if(V!==S){if(V!==xe)for(const L in V)!Bt(L)&&!(L in S)&&o(b,L,V[L],null,D,B);for(const L in S){if(Bt(L))continue;const N=S[L],F=V[L];N!==F&&L!=="value"&&o(b,L,F,N,D,B)}"value"in S&&o(b,"value",V.value,S.value,D)}},me=(b,V,S,B,D,L,N,F,j)=>{const A=V.el=b?b.el:a(""),Q=V.anchor=b?b.anchor:a("");let{patchFlag:K,dynamicChildren:J,slotScopeIds:le}=V;le&&(F=F?F.concat(le):le),b==null?(s(A,S,B),s(Q,S,B),M(V.children||[],S,Q,D,L,N,F,j)):K>0&&K&64&&J&&b.dynamicChildren&&b.dynamicChildren.length===J.length?(W(b.dynamicChildren,J,S,D,L,N,F),(V.key!=null||D&&V===D.subTree)&&hn(b,V,!0)):ne(b,V,S,Q,D,L,N,F,j)},ye=(b,V,S,B,D,L,N,F,j)=>{V.slotScopeIds=F,b==null?V.shapeFlag&512?D.ctx.activate(V,S,B,N,j):ue(V,S,B,D,L,N,j):ve(b,V,j)},ue=(b,V,S,B,D,L,N)=>{const F=b.component=zi(b,B,D);if(ms(b)&&(F.ctx.renderer=Nt),Wi(F,!1,N),F.asyncDep){if(D&&D.registerDep(F,X,N,L),!b.el){const j=F.subTree=ee(Fe);$(null,j,V,S),b.placeholder=j.el}}else X(F,b,V,S,D,L,N)},ve=(b,V,S)=>{const B=V.component=b.component;if(_i(b,V,S))if(B.asyncDep&&!B.asyncResolved){V.el=b.el,V.placeholder=b.placeholder,ie(B,V,S);return}else B.next=V,B.update();else V.el=b.el,V.placeholder=b.placeholder,B.vnode=V},X=(b,V,S,B,D,L,N)=>{const F=()=>{if(b.isMounted){let{next:K,bu:J,u:le,parent:pe,vnode:be}=b;{const ze=kn(b);if(ze){K&&(K.el=be.el,ie(b,K,N)),ze.asyncDep.then(()=>{const ht=()=>{b.job.flags&8||(D&&D.pendingBranch?Ae(ht,D):A())};ht.flags=48,Ae(ht,D)});return}}let ke=K,Ce;Et(b,!1),K?(K.el=be.el,ie(b,K,N)):K=be,J&&Or(J),(Ce=K.props&&K.props.onVnodeBeforeUpdate)&&Ze(Ce,pe,K,be),Et(b,!0);const Ee=As(b),Je=b.subTree;b.subTree=Ee,h(Je,Ee,c(Je.el||Zt(Je)),Sr(Je),b,D,L),K.el=Ee.el,ke===null&&vs(b,Ee.el),le&&Ae(le,D),(Ce=K.props&&K.props.onVnodeUpdated)&&Ae(()=>Ze(Ce,pe,K,be),D)}else{let K;const{el:J,props:le}=V,{bm:pe,m:be,parent:ke,root:Ce,type:Ee}=b,Je=jt(V);if(Et(b,!1),pe&&Or(pe),!Je&&(K=le&&le.onVnodeBeforeMount)&&Ze(K,ke,V),Et(b,!0),J&&$s){const ze=()=>{b.subTree=As(b),$s(J,b.subTree,b,D,null)};Je&&Ee.__asyncHydrate?Ee.__asyncHydrate(J,b,ze):ze()}else{Ce.ce&&Ce.ce._hasShadowRoot()&&Ce.ce._injectChildStyle(Ee,b.parent?b.parent.type:void 0);const ze=b.subTree=As(b);h(null,ze,S,B,b,D,L),V.el=ze.el}if(be&&Ae(be,D),!Je&&(K=le&&le.onVnodeMounted)){const ze=V;Ae(()=>Ze(K,ke,ze),D)}(V.shapeFlag&256||ke&&jt(ke.vnode)&&ke.vnode.shapeFlag&256)&&b.a&&Ae(b.a,D),b.isMounted=!0,V=S=B=null}};b.scope.on();const j=b.effect=new To(F);b.scope.off();const A=b.update=j.run.bind(j),Q=b.job=j.runIfDirty.bind(j);Q.i=b,Q.id=b.uid,j.scheduler=()=>bl(Q),Et(b,!0),A()},ie=(b,V,S)=>{V.component=b;const B=b.vnode.props;b.vnode=V,b.next=null,Hi(b,V.props,B,S),Pi(b,V.children,S),mt(),Go(b),yt()},ne=(b,V,S,B,D,L,N,F,j=!1)=>{const A=b&&b.children,Q=b?b.shapeFlag:0,K=V.children,{patchFlag:J,shapeFlag:le}=V;if(J>0){if(J&128){ce(A,K,S,B,D,L,N,F,j);return}else if(J&256){we(A,K,S,B,D,L,N,F,j);return}}le&8?(Q&16&&ar(A,D,L),K!==A&&u(S,K)):Q&16?le&16?ce(A,K,S,B,D,L,N,F,j):ar(A,D,L,!0):(Q&8&&u(S,""),le&16&&M(K,S,B,D,L,N,F,j))},we=(b,V,S,B,D,L,N,F,j)=>{b=b||At,V=V||At;const A=b.length,Q=V.length,K=Math.min(A,Q);let J;for(J=0;J<K;J++){const le=V[J]=j?bt(V[J]):We(V[J]);h(b[J],le,S,null,D,L,N,F,j)}A>Q?ar(b,D,L,!0,!1,K):M(V,S,B,D,L,N,F,j,K)},ce=(b,V,S,B,D,L,N,F,j)=>{let A=0;const Q=V.length;let K=b.length-1,J=Q-1;for(;A<=K&&A<=J;){const le=b[A],pe=V[A]=j?bt(V[A]):We(V[A]);if(qt(le,pe))h(le,pe,S,null,D,L,N,F,j);else break;A++}for(;A<=K&&A<=J;){const le=b[K],pe=V[J]=j?bt(V[J]):We(V[J]);if(qt(le,pe))h(le,pe,S,null,D,L,N,F,j);else break;K--,J--}if(A>K){if(A<=J){const le=J+1,pe=le<Q?V[le].el:B;for(;A<=J;)h(null,V[A]=j?bt(V[A]):We(V[A]),S,pe,D,L,N,F,j),A++}}else if(A>J)for(;A<=K;)qe(b[A],D,L,!0),A++;else{const le=A,pe=A,be=new Map;for(A=pe;A<=J;A++){const Ke=V[A]=j?bt(V[A]):We(V[A]);Ke.key!=null&&be.set(Ke.key,A)}let ke,Ce=0;const Ee=J-pe+1;let Je=!1,ze=0;const ht=new Array(Ee);for(A=0;A<Ee;A++)ht[A]=0;for(A=le;A<=K;A++){const Ke=b[A];if(Ce>=Ee){qe(Ke,D,L,!0);continue}let it;if(Ke.key!=null)it=be.get(Ke.key);else for(ke=pe;ke<=J;ke++)if(ht[ke-pe]===0&&qt(Ke,V[ke])){it=ke;break}it===void 0?qe(Ke,D,L,!0):(ht[it-pe]=A+1,it>=ze?ze=it:Je=!0,h(Ke,V[it],S,null,D,L,N,F,j),Ce++)}const El=Je?Si(ht):At;for(ke=El.length-1,A=Ee-1;A>=0;A--){const Ke=pe+A,it=V[Ke],Dl=V[Ke+1],Ml=Ke+1<Q?Dl.el||Zt(Dl):B;ht[A]===0?h(null,it,S,Ml,D,L,N,F,j):Je&&(ke<0||A!==El[ke]?Pe(it,S,Ml,2):ke--)}}},Pe=(b,V,S,B,D=null)=>{const{el:L,type:N,transition:F,children:j,shapeFlag:A}=b;if(A&6){Pe(b.component.subTree,V,S,B);return}if(A&128){b.suspense.move(V,S,B);return}if(A&64){N.move(b,V,S,Nt);return}if(N===z){s(L,V,S);for(let K=0;K<j.length;K++)Pe(j[K],V,S,B);s(b.anchor,V,S);return}if(N===Qt){x(b,V,S);return}if(B!==2&&A&1&&F)if(B===0)F.persisted&&!L[Ds]?s(L,V,S):(F.beforeEnter(L),s(L,V,S),Ae(()=>F.enter(L),D));else{const{leave:K,delayLeave:J,afterLeave:le}=F,pe=()=>{b.ctx.isUnmounted?l(L):s(L,V,S)},be=()=>{const ke=L._isLeaving||!!L[Ds];L._isLeaving&&L[Ds](!0),F.persisted&&!ke?pe():K(L,()=>{pe(),le&&le()})};J?J(L,pe,be):be()}else s(L,V,S)},qe=(b,V,S,B=!1,D=!1)=>{const{type:L,props:N,ref:F,children:j,dynamicChildren:A,shapeFlag:Q,patchFlag:K,dirs:J,cacheIndex:le,memo:pe}=b;if((K===-2||A&&A.hasOnce)&&(D=!1),F!=null&&(mt(),Yt(F,null,S,b,!0),yt()),le!=null&&(!b.ctx||b.ctx===V)&&(V.renderCache[le]=void 0),Q&256&&V.ctx.deactivate(b))return;const be=Q&1&&J,ke=!jt(b);let Ce;if(ke&&(Ce=N&&N.onVnodeBeforeUnmount)&&Ze(Ce,V,b),Q&6)zn(b.component,S,B);else{if(Q&128){b.suspense.unmount(S,B);return}be&&ut(b,null,V,"beforeUnmount"),Q&64?b.type.remove(b,V,S,Nt,B):A&&!A.hasOnce&&(L!==z||K>0&&K&64)?ar(A,V,S,!1,!0):(L===z&&K&384||!D&&Q&16)&&ar(j,V,S),B&&Tl(b)}const Ee=pe!=null&&le==null;(ke&&(Ce=N&&N.onVnodeUnmounted)||be||Ee)&&Ae(()=>{Ce&&Ze(Ce,V,b),be&&ut(b,null,V,"unmounted"),Ee&&(b.el=null)},S)},Tl=b=>{const{type:V,el:S,anchor:B,transition:D}=b,L=V===z;if(L&&!D){Cl(S,B);return}if(V===Qt){H(b),D&&!D.persisted&&D.afterLeave&&D.afterLeave();return}const N=L?Gs(b):b,F=()=>{L?c(S)&&Cl(S,B):l(S),D&&!D.persisted&&D.afterLeave&&D.afterLeave()};if(N&&N.shapeFlag&1&&D&&!D.persisted){const{leave:j,delayLeave:A}=D,Q=N.el,K=()=>j(Q,F);A?A(Q,F,K):K()}else F()},Cl=(b,V)=>{let S;for(;b!==V;)S=v(b),l(b),b=S;l(V)},zn=(b,V,S)=>{const{bum:B,scope:D,job:L,subTree:N,um:F,m:j,a:A}=b;Xl(j),Xl(A),B&&Or(B),D.stop(),L?(L.flags|=8,qe(N,b,V,S)):N&&(N.transition=b.vnode.transition,qe(N,b,V,S)),F&&Ae(F,V);const Q=()=>{b.isUnmounted=!0};Q.flags=16,Ae(Q,V)},ar=(b,V,S,B=!1,D=!1,L=0)=>{for(let N=L;N<b.length;N++)qe(b[N],V,S,B,D)},Sr=b=>{if(b.shapeFlag&6)return Sr(b.component.subTree);if(b.shapeFlag&128)return b.suspense.next();const V=v(b.anchor||b.el),S=V&&V[Ia];return S?v(S):V},Sl=(b,V,S)=>{const B=b&&V._vnode?void 0:b&&b.component?b.component.uid:Ui();Ma(()=>{b==null?V._vnode&&qe(V._vnode,null,null,!0):h(V._vnode||null,b,V,null,null,null,S),V._vnode=b},B)},Nt={p:h,um:qe,m:Pe,r:Tl,mt:ue,mc:M,pc:ne,pbc:W,n:Sr,o:e};let ws,$s;return t&&([ws,$s]=t(Nt)),{render:Sl,hydrate:ws,createApp:vi(Sl,ws)}}function Ls({type:e,props:t},r){return r==="svg"&&e==="foreignObject"||r==="mathml"&&e==="annotation-xml"&&t&&t.encoding&&t.encoding.includes("html")?void 0:r}function Et({effect:e,job:t},r){r?(e.flags|=32,t.flags|=4):(e.flags&=-33,t.flags&=-5)}function vn(e,t){return(!e||e&&!e.pendingBranch)&&t&&!t.persisted}function hn(e,t,r=!1){const s=e.children,l=t.children;if(se(s)&&se(l))for(let o=0;o<s.length;o++){const n=s[o];let a=l[o];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=l[o]=bt(l[o]),a.el=n.el),!r&&a.patchFlag!==-2&&hn(n,a)),a.type===Ot&&(a.patchFlag===-1&&(a=l[o]=bt(a)),a.el=n.el),a.type===Fe&&!a.el&&(a.el=n.el)}}function Si(e){const t=e.slice(),r=[0];let s,l,o,n,a;const i=e.length;for(s=0;s<i;s++){const d=e[s];if(d!==0){if(l=r[r.length-1],e[l]<d){t[s]=l,r.push(s);continue}for(o=0,n=r.length-1;o<n;)a=o+n>>1,e[r[a]]<d?o=a+1:n=a;d<e[r[o]]&&(o>0&&(t[s]=r[o-1]),r[o]=s)}}for(o=r.length,n=r[o-1];o-- >0;)r[o]=n,n=t[n];return r}function kn(e){const t=e.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:kn(t)}function Xl(e){if(e)for(let t=0;t<e.length;t++)e[t].flags|=8}function Zt(e){if(e.placeholder)return e.placeholder;const t=e.component;if(t)return Zt(t.subTree);const r=e.suspense;return r&&r.activeBranch?Zt(r.activeBranch):null}const gn=e=>e.__isSuspense;let Qs=0;const el=Symbol("_deferredEnter"),Ei={name:"Suspense",__isSuspense:!0,process(e,t,r,s,l,o,n,a,i,d){if(e==null)Mi(t,r,s,l,o,n,a,i,d);else{const u=e.suspense;if(o&&o.deps>0&&!o.isHydrating){const c=u.parentComponent;if(!!c&&c.suspense===o&&c.suspenseId!==o.pendingId?o.pendingBranch&&!qt(t.ssContent,u.pendingBranch||u.activeBranch):!u.isInFallback){t.suspense=u,u.vnode=t,t.el=e.el;return}}Ai(e,t,r,s,l,n,a,i,d)}},hydrate:Li,normalize:Ri},Di=Ei;function Hr(e,t){const r=e.props&&e.props[t];oe(r)&&r()}function Ql(e){const t=[];tl(e,t,!0),t.length&&Lt(t)}function tl(e,t,r){const{el:s,transition:l,children:o,shapeFlag:n}=e;if(n&6){tl(e.component.subTree,t,r);return}if(!(n&192)&&(n&1&&(!r&&s&&s[el]&&(s[el]=void 0,l&&!l.persisted&&(l.beforeEnter(s),t.push(()=>l.enter(s)))),r=!1),n&16))for(let a=0;a<o.length;a++)tl(o[a],t,r)}function Mi(e,t,r,s,l,o,n,a,i){const{p:d,o:{createElement:u}}=i,c=u("div"),v=e.suspense=bn(e,l,s,t,c,r,o,n,a,i);d(null,v.pendingBranch=e.ssContent,c,null,s,v,o,n),v.deps>0?(Hr(e,"onPending"),Hr(e,"onFallback"),d(null,e.ssFallback,t,r,s,null,o,n),Xt(v,e.ssFallback)):v.resolve(!1,!0)}function Ai(e,t,r,s,l,o,n,a,{p:i,um:d,o:{createElement:u}}){const c=t.suspense=e.suspense;c.vnode=t,t.el=e.el;const v=t.ssContent,k=t.ssFallback,{activeBranch:m,pendingBranch:h,isInFallback:g,isHydrating:$}=c;if(h)c.pendingBranch=v,qt(h,v)?(c.deps++,i(h,v,$?r:c.hiddenContainer,null,l,c,o,n,a),c.deps--,c.deps<=0?c.resolve():g&&!$&&!c.isFallbackMountPending&&(i(m,k,r,s,l,null,o,n,a),Xt(c,k))):(c.pendingId=Qs++,$?(c.isHydrating=!1,c.activeBranch=h):d(h,l,c),c.deps=0,xn(c),c.hiddenContainer=u("div"),g?(i(null,v,c.hiddenContainer,null,l,c,o,n,a),c.deps<=0?c.resolve():c.isFallbackMountPending||(i(m,k,r,s,l,null,o,n,a),Xt(c,k))):m&&qt(m,v)?(i(m,v,r,s,l,c,o,n,a),c.resolve(!0)):(i(null,v,c.hiddenContainer,null,l,c,o,n,a),c.deps<=0&&c.resolve()));else if(m&&qt(m,v))i(m,v,r,s,l,c,o,n,a),Xt(c,v);else if(Hr(t,"onPending"),c.pendingBranch=v,c.pendingId=Qs++,i(null,v,c.hiddenContainer,null,l,c,o,n,a),c.deps<=0)c.resolve();else{const{timeout:w}=c;w>0?c.timeoutTimer=setTimeout(()=>{c.timeoutTimer=void 0,c.fallback(c.vnode.ssFallback)},w):w===0&&c.fallback(k)}}function bn(e,t,r,s,l,o,n,a,i,d,u=!1){const{p:c,m:v,um:k,n:m,o:{parentNode:h,remove:g}}=d;let $;const w=Bi(e);w&&t&&t.pendingBranch&&($=t.pendingId,t.deps++);const x=e.props?Zn(e.props.timeout):void 0,H=o,_={vnode:e,parent:t,parentComponent:r,namespace:n,container:s,hiddenContainer:l,deps:0,pendingId:Qs++,timeout:typeof x=="number"?x:-1,timeoutTimer:void 0,activeBranch:null,isFallbackMountPending:!1,pendingBranch:null,isInFallback:!u,isHydrating:u,isUnmounted:!1,effects:[],resolve(P=!1,C=!1){const{vnode:M,activeBranch:G,pendingBranch:W,pendingId:re,effects:me,parentComponent:ye,container:ue,isInFallback:ve}=_;let X=_.parent;for(;X&&!X.pendingBranch;)X=X.parent;let ie=!1;if(_.isHydrating)_.isHydrating=!1;else if(!P){ie=G&&W.transition&&W.transition.mode==="out-in";let we=!1;ie&&(G.transition.afterLeave=()=>{if(re===_.pendingId&&!_.isUnmounted){Ql(W),v(W,ue,o===H&&!we?m(G):o,0);let ce=!1;if(X){let Pe=ue,qe;for(;qe=h(Pe);)Pe=qe;ce=Pe===X.hiddenContainer}ce||Lt(me),ve&&M.ssFallback&&(M.ssFallback.el=null)}}),G&&!_.isFallbackMountPending&&(h(G.el||Zt(G))===ue&&(o=m(G),we=!0),k(G,ye,_,!0),!ie&&ve&&M.ssFallback&&Ae(()=>M.ssFallback.el=null,_)),ie||(Ql(W),v(W,ue,o,0))}clearTimeout(_.timeoutTimer),_.timeoutTimer=void 0,_.isFallbackMountPending=!1,Xt(_,W),_.pendingBranch=null,_.isInFallback=!1;let ne=0;for(let we=0;we<me.length;we++){const ce=me[we];ce.flags&32?Lt(ce):me[ne++]=ce}if(me.length=ne,X)for(let we=0;we<me.length;we++)X.effects.push(me[we]);else ie||Lt(me);_.effects=[],w&&t&&t.pendingBranch&&$===t.pendingId&&($=void 0,t.deps--,t.deps===0&&!C&&t.resolve()),Hr(M,"onResolve")},fallback(P){if(_.isUnmounted||!_.pendingBranch)return;const{vnode:C,activeBranch:M,parentComponent:G,container:W,namespace:re}=_;Hr(C,"onFallback");const me=m(M),ye=()=>{if(_.isFallbackMountPending=!1,_.isUnmounted||!_.isInFallback)return;const ve=_.vnode.ssFallback;c(null,ve,W,me,G,null,re,a,i),Xt(_,ve)},ue=P.transition&&P.transition.mode==="out-in";ue&&(_.isFallbackMountPending=!0,M.transition.afterLeave=ye),_.isInFallback=!0,k(M,G,null,!0),ue||ye()},move(P,C,M){_.activeBranch&&v(_.activeBranch,P,C,M),_.container=P},next(){return _.activeBranch&&m(_.activeBranch)},registerDep(P,C,M,G){const W=!!_.pendingBranch;W&&_.deps++;const re=P.vnode.el,me=ye=>{P.asyncResolved=!0;const{vnode:ue}=P;sl(P,ye),re&&(ue.el=re);const ve=!re&&P.subTree.el;C(P,ue,h(re||P.subTree.el),re?null:m(P.subTree),_,G,M),ve&&(ue.placeholder=null,g(ve)),vs(P,ue.el)};P.asyncDep.catch(ye=>(P.scope.active&&lr(ye,P,0,!1,!0),()=>null)).then(ye=>{if(P.isUnmounted||_.isUnmounted)return;const ue=W&&_.pendingId===P.suspenseId;if(rl(),!P.scope.active){ue&&--_.deps===0&&_.resolve();return}if(!ue&&_.pendingBranch){const ve=()=>{P.isUnmounted||_.isUnmounted||!P.scope.active||(_.pendingBranch?ts(ve,_):me(ye))};ve.flags=48,ts(ve,_);return}me(ye),ue&&--_.deps===0&&_.resolve()})},unmount(P,C){if(_.isUnmounted=!0,clearTimeout(_.timeoutTimer),_.timeoutTimer=void 0,$!==void 0){const M=_.parent,G=$;$=void 0,Lt(()=>{M.pendingId===G&&!M.isUnmounted&&--M.deps===0&&M.resolve()})}_.activeBranch&&k(_.activeBranch,r,P,C),_.pendingBranch&&(k(_.pendingBranch,r,_,C),xn(_))}};return _}function Li(e,t,r,s,l,o,n,a,i){const d=t.suspense=bn(t,s,r,e.parentNode,document.createElement("div"),null,l,o,n,a,!0),u=i(e,d.pendingBranch=t.ssContent,r,d,o,n);return d.deps===0&&d.resolve(!1,!0),u}function Ri(e){const{shapeFlag:t,children:r}=e,s=t&32;e.ssContent=eo(s?r.default:r),e.ssFallback=s?eo(r.fallback):ee(Fe)}function eo(e){let t;if(oe(e)){const r=er&&e._c;r&&(e._d=!1,f()),e=e(),r&&(e._d=!0,t=Ne,hs())}return se(e)&&(e=wl(e)),e=We(e),t&&!e.dynamicChildren&&(e.dynamicChildren=t.filter(r=>r!==e)),e}function xn(e){const{effects:t}=e;for(let r=0;r<t.length;r++){const s=t[r];s.flags&16&&Lt(s)}t.length=0}function ts(e,t){t&&t.pendingBranch?se(e)?t.effects.push(...e):t.effects.push(e):Lt(e)}function Xt(e,t){e.activeBranch=t;const{vnode:r,parentComponent:s}=e;let l=t.el;for(;!l&&t.component;)t=t.component.subTree,l=t.el;r.el=l,s&&s.subTree===r&&(s.vnode.el=l,vs(s,l))}function Bi(e){const t=e.props&&e.props.suspensible;return t!=null&&t!==!1}const z=Symbol.for("v-fgt"),Ot=Symbol.for("v-txt"),Fe=Symbol.for("v-cmt"),Qt=Symbol.for("v-stc"),wt=[];let Ne=null;function f(e=!1){wt.push(Ne=e?null:[])}function hs(){wt.pop(),Ne=wt[wt.length-1]||null}let er=1;function to(e,t=!1){er+=e,e<0&&Ne&&t&&(Ne.hasOnce=!0)}function _n(e){return e.dynamicChildren=er>0?Ne||At:null,hs(),er>0&&Ne&&Ne.push(e),e}function y(e,t,r,s,l,o){return _n(p(e,t,r,s,l,o,!0))}function Re(e,t,r,s,l){return _n(ee(e,t,r,s,l,!0))}function ks(e){return e?e.__v_isVNode===!0:!1}function qt(e,t){return e.type===t.type&&e.key===t.key}const qn=({key:e})=>e??null,Ur=({ref:e,ref_key:t,ref_for:r})=>(typeof e=="number"&&(e=""+e),e!=null?$e(e)||Me(e)||oe(e)?{i:Ie,r:e,k:t,f:!!r}:e:null);function p(e,t=null,r=null,s=0,l=null,o=e===z?0:1,n=!1,a=!1){const i={__v_isVNode:!0,__v_skip:!0,type:e,props:t,key:t&&qn(t),ref:t&&Ur(t),scopeId:Jo,slotScopeIds:null,children:r,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:o,patchFlag:s,dynamicProps:l,dynamicChildren:null,appContext:null,ctx:Ie};return a?(rs(i,r),o&128&&e.normalize(i)):r&&(i.shapeFlag|=$e(r)?8:16),er>0&&!n&&Ne&&(i.patchFlag>0||o&6)&&i.patchFlag!==32&&Ne.push(i),i}const ee=Ii;function Ii(e,t=null,r=null,s=0,l=null,o=!1){if((!e||e===ii)&&(e=Fe),ks(e)){const a=tr(e,t,!0);return r&&rs(a,r),er>0&&!o&&Ne&&(a.shapeFlag&6?Ne[Ne.indexOf(e)]=a:Ne.push(a)),a.patchFlag=-2,a}if(Zi(e)&&(e=e.__vccOpts),t){t=ji(t);let{class:a,style:i}=t;a&&!$e(a)&&(t.class=Z(a)),ge(i)&&(gl(i)&&!se(i)&&(i=De({},i)),t.style=_e(i))}const n=$e(e)?1:gn(e)?128:fs(e)?64:ge(e)?4:oe(e)?2:0;return p(e,t,r,s,l,n,o,!0)}function ji(e){return e?gl(e)?De({},e):dn(e)?De({},e[Vn]||e):e:null}function tr(e,t,r=!1,s=!1){const{props:l,ref:o,patchFlag:n,children:a,transition:i}=e,d=t?Fi(l||{},t):l,u={__v_isVNode:!0,__v_skip:!0,type:e.type,props:d,key:d&&qn(d),ref:t&&t.ref?r&&o?se(o)?o.concat(Ur(t)):[o,Ur(t)]:Ur(t):o,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:a,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:t&&e.type!==z?n===-1?16:n|16:n,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:i,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&tr(e.ssContent),ssFallback:e.ssFallback&&tr(e.ssFallback),placeholder:e.placeholder,el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce,cacheIndex:e.cacheIndex};return i&&s&&vr(u,i.clone(u)),u}function te(e=" ",t=0){return ee(Ot,null,e,t)}function Oi(e,t){const r=ee(Qt,null,e);return r.staticCount=t,r}function R(e="",t=!1){return t?(f(),Re(Fe,null,e)):ee(Fe,null,e)}function We(e){return e==null||typeof e=="boolean"?ee(Fe):se(e)?ee(z,null,e.slice()):ks(e)?bt(e):ee(Ot,null,String(e))}function bt(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:tr(e)}function rs(e,t){let r=0;const{shapeFlag:s}=e;if(t==null)t=null;else if(se(t))r=16;else if(typeof t=="object")if(s&65){const l=t.default;l&&(l._c&&(l._d=!1),rs(e,l()),l._c&&(l._d=!0));return}else{r=32;const l=t._;!l&&!dn(t)?t._ctx=Ie:l===3&&Ie&&(Ie.slots._===1?t._=1:(t._=2,e.patchFlag|=1024))}else if(oe(t)){if(s&65){rs(e,{default:t});return}t={default:t,_ctx:Ie},r=32}else t=String(t),s&64?(r=16,t=[te(t)]):r=8;e.children=t,e.shapeFlag|=r}function Fi(...e){const t={};for(let r=0;r<e.length;r++){const s=e[r];for(const l in s)if(l==="class")t.class!==s.class&&(t.class=Z([t.class,s.class]));else if(l==="style")t.style=_e([t.style,s.style]);else if(Vr(l)){const o=t[l],n=s[l];n&&o!==n&&!(se(o)&&o.includes(n))?t[l]=o?[].concat(o,n):n:n==null&&o==null&&!is(l)&&(t[l]=n)}else l!==""&&(t[l]=s[l])}return t}function Ze(e,t,r,s=null){nt(e,t,7,[r,s])}const Ni=ln();let Hn=0;function Ui(){return Hn}function zi(e,t,r){const s=e.type,l=(t?t.appContext:e.appContext)||Ni,o={uid:Hn++,vnode:e,type:s,parent:t,appContext:l,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new na(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:t?t.provides:Object.create(l.provides),ids:t?t.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:pn(s,l),emitsOptions:on(s,l),emit:null,emitted:null,propsDefaults:xe,inheritAttrs:s.inheritAttrs,ctx:xe,data:xe,props:xe,attrs:xe,slots:xe,refs:xe,setupState:xe,setupContext:null,suspense:r,suspenseId:r?r.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return o.ctx={_:o},o.root=t?t.root:o,o.emit=ki.bind(null,o),e.ce&&e.ce(o),o}let Be=null;const Ki=()=>Be||Ie;let ss,wr;{const e=ds(),t=(r,s)=>{let l;return(l=e[r])||(l=e[r]=[]),l.push(s),o=>{l.length>1?l.forEach(n=>n(o)):l[0](o)}};ss=t("__VUE_INSTANCE_SETTERS__",r=>Be=r),wr=t("__VUE_SSR_SETTERS__",r=>rr=r)}const Tr=e=>{const t=Be;return ss(e),e.scope.on(),()=>{e.scope.off(),ss(t)}},rl=()=>{Be&&Be.scope.off(),ss(null)};function wn(e){return e.vnode.shapeFlag&4}let rr=!1;function Wi(e,t=!1,r=!1){t&&wr(t);const{props:s,children:l}=e.vnode,o=wn(e);qi(e,s,o,t),Vi(e,l,r||t);const n=o?Gi(e,t):void 0;return t&&wr(!1),n}function Gi(e,t){const r=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,ui);const{setup:s}=r;if(s){mt();const l=e.setupContext=s.length>1?Ji(e):null,o=Tr(e),n=Pr(s,e,0,[e.props,l]),a=go(n);if(yt(),o(),(a||e.sp)&&!jt(e)&&_l(e),a){if(n.then(rl,rl),t)return n.then(i=>{wr(!0);try{sl(e,i,t)}finally{wr(!1)}}).catch(i=>{lr(i,e,0,void 0,!0),e.ssrRender=(d,u)=>u("<!---->")});e.asyncDep=n}else sl(e,n)}else $n(e)}function sl(e,t,r){oe(t)?e.type.__ssrInlineRender?e.ssrRender=t:e.render=t:ge(t)&&(e.setupState=zo(t)),$n(e)}function $n(e,t,r){const s=e.type;e.render||(e.render=s.render||ft);{const l=Tr(e);mt();try{di(e)}finally{yt(),l()}}}const Vn=Symbol(),Yi={get(e,t){return Le(e,"get",""),t===Vn?e:e[t]}};function Ji(e){const t=r=>{e.exposed=r||{}};return{attrs:new Proxy(e.attrs,Yi),slots:e.slots,emit:e.emit,expose:t}}function gs(e){return e.exposed?e.exposeProxy||(e.exposeProxy=new Proxy(zo(Ha(e.exposed)),{get(t,r){if(r in t)return t[r];if(r in hr)return hr[r](e)},has(t,r){return r in t||r in hr}})):e.proxy}function Zi(e){return oe(e)&&"__vccOpts"in e}const U=(e,t)=>Ta(e,t,rr),Xi="3.5.46";/**
* @vue/runtime-dom v3.5.46
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let ll;const ro=typeof window<"u"&&window.trustedTypes;if(ro)try{ll=ro.createPolicy("vue",{createHTML:e=>e})}catch{}const Pn=ll?e=>ll.createHTML(e):e=>e,Qi="http://www.w3.org/2000/svg",eu="http://www.w3.org/1998/Math/MathML",gt=typeof document<"u"?document:null,so=gt&&gt.createElement("template"),tu={insert:(e,t,r)=>{t.insertBefore(e,r||null)},remove:e=>{const t=e.parentNode;t&&t.removeChild(e)},createElement:(e,t,r,s)=>{const l=t==="svg"?gt.createElementNS(Qi,e):t==="mathml"?gt.createElementNS(eu,e):r?gt.createElement(e,{is:r}):gt.createElement(e);return e==="select"&&s&&s.multiple!=null&&l.setAttribute("multiple",s.multiple),l},createText:e=>gt.createTextNode(e),createComment:e=>gt.createComment(e),setText:(e,t)=>{e.nodeValue=t},setElementText:(e,t)=>{e.textContent=t},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>gt.querySelector(e),setScopeId(e,t){e.setAttribute(t,"")},insertStaticContent(e,t,r,s,l,o){const n=r?r.previousSibling:t.lastChild;if(l&&(l===o||l.nextSibling))for(;t.insertBefore(l.cloneNode(!0),r),!(l===o||!(l=l.nextSibling)););else{so.innerHTML=Pn(s==="svg"?`<svg>${e}</svg>`:s==="mathml"?`<math>${e}</math>`:e);const a=so.content;if(s==="svg"||s==="mathml"){const i=a.firstChild;for(;i.firstChild;)a.appendChild(i.firstChild);a.removeChild(i)}t.insertBefore(a,r)}return[n?n.nextSibling:t.firstChild,r?r.previousSibling:t.lastChild]}},ru=Symbol("_vtc");function su(e,t,r){const s=e[ru];s&&(t=(t?[t,...s]:[...s]).join(" ")),t==null?e.removeAttribute("class"):r?e.setAttribute("class",t):e.className=t}const ls=Symbol("_vod"),Tn=Symbol("_vsh"),bs={name:"show",beforeMount(e,{value:t},{transition:r}){e[ls]=e.style.display==="none"?"":e.style.display,r&&t?r.beforeEnter(e):ur(e,t)},mounted(e,{value:t},{transition:r}){r&&t&&r.enter(e)},updated(e,{value:t,oldValue:r},{transition:s}){!t!=!r&&(s?t?(s.beforeEnter(e),ur(e,!0),s.enter(e)):s.leave(e,()=>{ur(e,!1)}):ur(e,t))},beforeUnmount(e,{value:t}){ur(e,t)}};function ur(e,t){e.style.display=t?e[ls]:"none",e[Tn]=!t}const lu=Symbol(""),ou=/(?:^|;)\s*display\s*:/;function nu(e,t,r){const s=e.style,l=$e(r);let o=!1;if(r&&!l){if(t)if($e(t))for(const n of t.split(";")){const a=n.slice(0,n.indexOf(":")).trim();r[a]==null&&fr(s,a,"")}else for(const n in t)r[n]==null&&fr(s,n,"");for(const n in r){n==="display"&&(o=!0);const a=r[n];a!=null?iu(e,n,!$e(t)&&t?t[n]:void 0,a)||fr(s,n,a):fr(s,n,"")}}else if(l){if(t!==r){const n=s[lu];n&&(r+=";"+n),s.cssText=r,o=ou.test(r)}}else t&&e.removeAttribute("style");ls in e&&((!l||t!==r)&&(e[ls]=o?s.display:""),e[Tn]&&(s.display="none"))}const Rr=/\s*!important$/;function fr(e,t,r){if(se(r))r.forEach(s=>fr(e,t,s));else if(r==null&&(r=""),t.startsWith("--"))Rr.test(r)?e.setProperty(t,r.replace(Rr,""),"important"):e.setProperty(t,r);else{const s=au(e,t);Rr.test(r)?e.setProperty(St(s),r.replace(Rr,""),"important"):e[s]=r}}const lo=["Webkit","Moz","ms"],Rs={};function au(e,t){const r=Rs[t];if(r)return r;let s=st(t);if(s!=="filter"&&s in e)return Rs[t]=s;s=_o(s);for(let l=0;l<lo.length;l++){const o=lo[l]+s;if(o in e)return Rs[t]=o}return t}function iu(e,t,r,s){return e.tagName==="TEXTAREA"&&(t==="width"||t==="height")&&$e(s)&&r===s}const oo="http://www.w3.org/1999/xlink";function no(e,t,r,s,l,o=sa(t)){s&&t.startsWith("xlink:")?r==null?e.removeAttributeNS(oo,t.slice(6,t.length)):e.setAttributeNS(oo,t,r):r==null||o&&!Ho(r)?e.removeAttribute(t):e.setAttribute(t,o?"":ot(r)?String(r):r)}function ao(e,t,r,s,l){if(t==="innerHTML"||t==="textContent"){r!=null&&(e[t]=t==="innerHTML"?Pn(r):r);return}const o=e.tagName;if(t==="value"&&o!=="PROGRESS"&&!o.includes("-")){const a=o==="OPTION"?e.getAttribute("value")||"":e.value,i=r==null?e.type==="checkbox"?"on":"":String(r);(a!==i||!("_value"in e))&&(e.value=i),r==null&&e.removeAttribute(t),e._value=r;return}let n=!1;if(r===""||r==null){const a=typeof e[t];a==="boolean"?r=Ho(r):r==null&&a==="string"?(r="",n=!0):a==="number"&&(r=0,n=!0)}try{e[t]=r}catch{}n&&e.removeAttribute(l||t)}function Wt(e,t,r,s){e.addEventListener(t,r,s)}function uu(e,t,r,s){e.removeEventListener(t,r,s)}const io=Symbol("_vei");function du(e,t,r,s,l=null){const o=e[io]||(e[io]={}),n=o[t];if(s&&n)n.value=s;else{const[a,i]=fu(t);if(s){const d=o[t]=vu(s,l);Wt(e,a,d,i)}else n&&(uu(e,a,n,i),o[t]=void 0)}}const cu=/(Once|Passive|Capture)$/,pu=/^on:?(?:Once|Passive|Capture)$/;function fu(e){let t,r;for(;(r=e.match(cu))&&!pu.test(e);)t||(t={}),e=e.slice(0,e.length-r[1].length),t[r[1].toLowerCase()]=!0;return[e[2]===":"?e.slice(3):St(e.slice(2)),t]}let Bs=0;const mu=Promise.resolve(),yu=()=>Bs||(mu.then(()=>Bs=0),Bs=Date.now());function vu(e,t){const r=s=>{if(!s._vts)s._vts=Date.now();else if(s._vts<=r.attached)return;const l=r.value;if(se(l)){const o=s.stopImmediatePropagation;s.stopImmediatePropagation=()=>{o.call(s),s._stopped=!0};const n=l.slice(),a=[s];for(let i=0;i<n.length&&!s._stopped;i++){const d=n[i];d&&nt(d,t,5,a)}}else nt(l,t,5,[s])};return r.value=e,r.attached=yu(),r}const uo=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,hu=(e,t,r,s,l,o)=>{const n=l==="svg";t==="class"?su(e,s,n):t==="style"?nu(e,r,s):Vr(t)?is(t)||du(e,t,r,s,o):(t[0]==="."?(t=t.slice(1),!0):t[0]==="^"?(t=t.slice(1),!1):ku(e,t,s,n))?(ao(e,t,s),!e.tagName.includes("-")&&(t==="value"||t==="checked"||t==="selected")&&no(e,t,s,n,o,t!=="value")):e._isVueCE&&(gu(e,t)||e._def.__asyncLoader&&(/[A-Z]/.test(t)||!$e(s)))?ao(e,st(t),s,o,t):(t==="true-value"?e._trueValue=s:t==="false-value"&&(e._falseValue=s),no(e,t,s,n))};function ku(e,t,r,s){if(s)return!!(t==="innerHTML"||t==="textContent"||t in e&&uo(t)&&oe(r));if(t==="spellcheck"||t==="draggable"||t==="translate"||t==="autocorrect"||t==="sandbox"&&e.tagName==="IFRAME"||t==="form"||t==="list"&&e.tagName==="INPUT"||t==="type"&&e.tagName==="TEXTAREA")return!1;if(t==="width"||t==="height"){const l=e.tagName;if(l==="IMG"||l==="VIDEO"||l==="CANVAS"||l==="SOURCE")return!1}return uo(t)&&$e(r)?!1:t in e}function gu(e,t){const r=e._def.props;if(!r)return!1;const s=st(t);return Array.isArray(r)?r.some(l=>st(l)===s):Object.keys(r).some(l=>st(l)===s)}const co=e=>{const t=e.props["onUpdate:modelValue"]||!1;return se(t)?r=>Or(t,r):t};function bu(e){e.target.composing=!0}function po(e){const t=e.target;t.composing&&(t.composing=!1,t.dispatchEvent(new Event("input")))}const Br=Symbol("_assign"),Ir=Symbol("_initialValue");function Is(e,t,r){return t&&(e=e.trim()),r&&(e=cl(e)),e}const ol={created(e,{modifiers:{lazy:t,trim:r,number:s}},l){e.parentNode&&(e.type==="text"?e[Ir]=e.defaultValue.replace(/[\r\n]/g,""):e.type==="textarea"&&(e[Ir]=e.defaultValue.replace(/\r\n?/g,`
`))),e[Br]=co(l);const o=s||l.props&&l.props.type==="number";Wt(e,t?"change":"input",n=>{n.target.composing||e[Br](Is(e.value,r,o))}),(r||o)&&Wt(e,"change",()=>{e.value=Is(e.value,r,o)}),t||(Wt(e,"compositionstart",bu),Wt(e,"compositionend",po),Wt(e,"change",po))},mounted(e,{value:t,modifiers:{trim:r,number:s}}){const l=t??"",o=e[Ir];delete e[Ir],o!==void 0&&(e.type==="text"||e.type==="textarea")&&e.value!==o?e[Br](Is(e.value,r,s)):e.value=l},beforeUpdate(e,{value:t,oldValue:r,modifiers:{lazy:s,trim:l,number:o}},n){if(e[Br]=co(n),e.composing)return;const a=(o||e.type==="number")&&!/^0\d/.test(e.value)?cl(e.value):e.value,i=t??"";if(a===i)return;const d=e.getRootNode();(d instanceof Document||d instanceof ShadowRoot)&&d.activeElement===e&&e.type!=="range"&&(s&&t===r||l&&e.value.trim()===i)||(e.value=i)}},xu=["ctrl","shift","alt","meta"],_u={stop:e=>e.stopPropagation(),prevent:e=>e.preventDefault(),self:e=>e.target!==e.currentTarget,ctrl:e=>!e.ctrlKey,shift:e=>!e.shiftKey,alt:e=>!e.altKey,meta:e=>!e.metaKey,left:e=>"button"in e&&e.button!==0,middle:e=>"button"in e&&e.button!==1,right:e=>"button"in e&&e.button!==2,exact:(e,t)=>xu.some(r=>e[`${r}Key`]&&!t.includes(r))},Ge=(e,t)=>{if(!e)return e;const r=e._withMods||(e._withMods={}),s=t.join(".");return r[s]||(r[s]=(l,...o)=>{for(let n=0;n<t.length;n++){const a=_u[t[n]];if(a&&a(l,t))return}return e(l,...o)})},qu={esc:"escape",space:" ",up:"arrow-up",left:"arrow-left",right:"arrow-right",down:"arrow-down",delete:"backspace"},zr=(e,t)=>{const r=e._withKeys||(e._withKeys={}),s=t.join(".");return r[s]||(r[s]=l=>{if(!("key"in l))return;const o=St(l.key);if(t.some(n=>n===o||qu[n]===o))return e(l)})},Hu=De({patchProp:hu},tu);let js,fo=!1;function wu(){return js=fo?js:Ti(Hu),fo=!0,js}const $u=(...e)=>{const t=wu().createApp(...e),{mount:r}=t;return t.mount=s=>{const l=Pu(s);if(l)return r(l,!0,Vu(l))},t};function Vu(e){if(e instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&e instanceof MathMLElement)return"mathml"}function Pu(e){return $e(e)?document.querySelector(e):e}const Cn="/VunoJS/assets/vuno-CrvRUn8u.svg",Tu=[{name:"HnButton",title:"按钮",group:"基础",platform:"Vue 端使用原生按钮，H5 与微信端使用 uni 按钮。均监听 click。",error:"保存中仍可重复点击时，绑定 loading，并在提交逻辑中加锁。",props:[{key:"label",required:!0,type:"string"},{key:"primary",required:!1,type:"boolean"},{key:"disabled",required:!1,type:"boolean"},{key:"loading",required:!1,type:"boolean"}],events:[{key:"click",required:!0,type:"[]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnButton primary label="新建项目" @click="count++" />
    <HnButton disabled label="暂不可用" />
    <span>已点击 {{ count }} 次</span>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnButton } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const count = ref(0)
<\/script>
<style scoped>
.demo-stack { display: flex; align-items: center; flex-wrap: wrap; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnTag",title:"状态标签",group:"基础",platform:"微信与浏览器共用主题色，状态需要同时提供文字。",error:"只用颜色区分状态会丢失语义，应传入明确的 label。",props:[{key:"label",required:!0,type:"string"},{key:"kind",required:!1,type:'"info" | "success" | "error"'}],events:[],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnTag label="草稿" />
    <HnTag kind="success" label="已发布" />
    <HnTag kind="error" label="发布失败" />
  </div>
</template>
<script setup lang="ts">
import { HnTag } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; align-items: center; flex-wrap: wrap; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnInput",title:"输入框",group:"表单",platform:"浏览器和微信输入事件结构不同，v-model 统一返回字符串。",error:"空值仍提交时，在提交前校验 trim 后的值，并把错误传给 error。",props:[{key:"label",required:!0,type:"string"},{key:"modelValue",required:!0,type:"string"},{key:"disabled",required:!1,type:"boolean"},{key:"required",required:!1,type:"boolean"},{key:"resetKey",required:!1,type:"string | number"},{key:"error",required:!1,type:"string"},{key:"hint",required:!1,type:"string"},{key:"placeholder",required:!1,type:"string"},{key:"limit",required:!1,type:"number"}],events:[{key:"update:modelValue",required:!0,type:"[value: string]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnInput v-model="name" label="项目名称" placeholder="输入项目名称" :limit="20" required />
    <span>已输入 {{ name.length }} 个字符</span>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnInput } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const name = ref("")
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnSelect",title:"下拉选择",group:"表单",platform:"宽屏浏览器使用锚点面板，窄屏使用底部面板。微信使用触摸选择。",error:"传入数组作为单选值会造成选中态错误。multiple 模式使用字符串数组，点选立即回写。",props:[{key:"label",required:!0,type:"string"},{key:"modelValue",required:!0,type:"string | string[]"},{key:"multiple",required:!1,type:"boolean"},{key:"options",required:!0,type:"string[]"},{key:"disabled",required:!1,type:"boolean"},{key:"required",required:!1,type:"boolean"},{key:"resetKey",required:!1,type:"string | number"},{key:"error",required:!1,type:"string"},{key:"hint",required:!1,type:"string"},{key:"searchable",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[value: string | string[]]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnSelect v-model="category" label="分类" :options="options" searchable />
    <HnSelect v-model="many" multiple label="多个分类" :options="options" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnSelect } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const many=ref<string[]>([])
const category = ref("随笔")
const options = ["随笔", "旅行", "摄影"]
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnDatePicker",title:"日期选择器",group:"表单",platform:"各端统一使用 YYYY-MM-DD。浏览器可按 Esc 取消，微信可点击遮罩取消。",error:"min 晚于 max 会禁用选择。单日用字符串，范围用字符串数组。",props:[{key:"modelValue",required:!0,type:"string | string[]"},{key:"label",required:!0,type:"string"},{key:"range",required:!1,type:"boolean"},{key:"disabled",required:!1,type:"boolean"},{key:"required",required:!1,type:"boolean"},{key:"resetKey",required:!1,type:"string | number"},{key:"error",required:!1,type:"string"},{key:"hint",required:!1,type:"string"},{key:"min",required:!1,type:"string"},{key:"max",required:!1,type:"string"}],events:[{key:"update:modelValue",required:!0,type:"[value: string | string[]]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnDatePicker v-model="date" label="发布日期" />
    <HnDatePicker v-model="period" label="统计周期" range min="2028-02-01" max="2028-03-31" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnDatePicker } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const date = ref("2028-02-29")
const period = ref<string[]>(["2028-02-16", "2028-02-29"])
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 358px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnRadio",title:"单选",group:"表单",platform:"浏览器支持键盘聚焦后激活，微信通过点击切换。",error:"重复选项无法区分，options 中每个字符串应唯一。",props:[{key:"label",required:!0,type:"string"},{key:"modelValue",required:!0,type:"string"},{key:"options",required:!0,type:"string[]"},{key:"disabledOptions",required:!1,type:"string[]"},{key:"disabled",required:!1,type:"boolean"},{key:"required",required:!1,type:"boolean"},{key:"resetKey",required:!1,type:"string | number"},{key:"error",required:!1,type:"string"},{key:"hint",required:!1,type:"string"}],events:[{key:"update:modelValue",required:!0,type:"[value: string]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnRadio v-model="priority" label="优先级" :options="levels" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnRadio } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const priority = ref("中")
const levels = ["低", "中", "高"]
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnCheckbox",title:"多选",group:"表单",platform:"浏览器和微信都以字符串数组保存选择，不依赖原生表单序列化。",error:"用逗号拼接的字符串不能代替数组。无选择时传空数组。",props:[{key:"label",required:!0,type:"string"},{key:"modelValue",required:!0,type:"string[]"},{key:"options",required:!0,type:"string[]"},{key:"disabledOptions",required:!1,type:"string[]"},{key:"disabled",required:!1,type:"boolean"},{key:"required",required:!1,type:"boolean"},{key:"resetKey",required:!1,type:"string | number"},{key:"error",required:!1,type:"string"},{key:"hint",required:!1,type:"string"}],events:[{key:"update:modelValue",required:!0,type:"[value: string[]]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnCheckbox v-model="tags" label="项目标签" :options="choices" :disabled-options="blocked" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnCheckbox } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const tags = ref(["设计"])
const choices = ["设计", "开发", "归档"]
const blocked = ["归档"]
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnSwitch",title:"开关",group:"表单",platform:"浏览器可通过键盘操作，微信点击切换，两端都返回布尔值。",error:'字符串 "false" 仍是真值。请用布尔值 false。',props:[{key:"label",required:!0,type:"string"},{key:"modelValue",required:!0,type:"boolean"},{key:"disabled",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[value: boolean]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnSwitch v-model="active" label="更新提醒" />
    <span>{{ active ? "已开启" : "已关闭" }}</span>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnSwitch } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const active = ref(true)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnForm",title:"表单",group:"表单",platform:"浏览器与微信均通过 submit 事件提交，字段放在默认插槽。",error:"reset 只通知父级，未监听时草稿不会自动还原。",props:[{key:"label",required:!0,type:"string"},{key:"busy",required:!1,type:"boolean"},{key:"invalid",required:!1,type:"boolean"},{key:"cancelable",required:!1,type:"boolean"},{key:"submitLabel",required:!1,type:"string"}],events:[{key:"reset",required:!0,type:"[]"},{key:"cancel",required:!0,type:"[]"},{key:"submit",required:!0,type:"[]"}],slots:["default"],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnForm label="新建项目" :invalid="!name.trim()" @reset="reset" @submit="save">
      <HnInput v-model="name" required label="项目名称" />
    </HnForm>
    <span>{{ result }}</span>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnForm, HnInput } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const name = ref("")
const result = ref("")
function save() { result.value = "已提交 " + name.value.trim() }
function reset() { name.value = ""; result.value = "" }
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnDialog",title:"确认对话框",group:"反馈",platform:"浏览器支持焦点恢复与 Esc，微信使用取消按钮或遮罩。",error:"仅禁用确认无法阻止取消。请求期间如需禁止退出，绑定 locked。",props:[{key:"modelValue",required:!0,type:"boolean"},{key:"title",required:!0,type:"string"},{key:"confirmDisabled",required:!1,type:"boolean"},{key:"customActions",required:!1,type:"boolean"},{key:"locked",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[value: boolean]"},{key:"confirm",required:!0,type:"[]"},{key:"cancel",required:!0,type:"[]"}],slots:["default"],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnButton label="发布项目" primary @click="open = true" />
    <HnDialog v-model="open" title="确认发布" @confirm="result = '已发布'" @cancel="result = '已取消'">发布后其他成员可见。</HnDialog>
    <span>{{ result }}</span>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnButton, HnDialog } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const open = ref(false)
const result = ref("")
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnPopup",title:"弹出面板",group:"反馈",platform:"底部面板预留安全区，浏览器支持 Esc，微信使用遮罩或按钮关闭。",error:"插槽内按钮不会自动关闭面板，完成后要更新绑定值。",props:[{key:"modelValue",required:!0,type:"boolean"},{key:"title",required:!0,type:"string"},{key:"position",required:!1,type:'"center" | "bottom"'},{key:"cancelLabel",required:!1,type:"string"}],events:[{key:"update:modelValue",required:!0,type:"[value: boolean]"},{key:"cancel",required:!0,type:"[]"}],slots:["default"],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnButton label="更多操作" @click="open = true" />
    <HnPopup v-model="open" position="bottom" title="项目操作">
      <HnButton label="查看项目详情" @click="choose(0)" />
      <HnButton label="管理成员" @click="choose(1)" />
    </HnPopup>
    <span v-if="action">{{ action }}</span>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnButton, HnPopup } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const open = ref(false)
const action = ref('')
function choose(i:number){action.value=['已选择项目详情','已选择成员管理'][i];open.value=false}
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnToast",title:"轻提示",group:"反馈",platform:"浏览器和微信均在页面内显示，不依赖系统提示框。",error:"duration 为 0 时不会自动关闭，需要主动清空消息。",props:[{key:"modelValue",required:!0,type:"string"},{key:"kind",required:!1,type:'"info" | "success" | "error"'},{key:"duration",required:!1,type:"number"}],events:[{key:"update:modelValue",required:!0,type:"[value: string]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnButton label="显示提示" @click="message = '已保存草稿'" />
    <HnToast v-model="message" kind="success" :duration="2000" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnButton, HnToast } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const message = ref("")
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnLoading",title:"加载提示",group:"反馈",platform:"开启 mask 后浏览器会锁定滚动并管理焦点，微信需另外验证触摸行为。",error:"遮罩不能替代请求互斥。请求失败或取消后也要恢复 active。",props:[{key:"active",required:!0,type:"boolean"},{key:"label",required:!1,type:"string"},{key:"mask",required:!1,type:"boolean"}],events:[],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnSwitch v-model="busy" label="显示加载提示" />
    <HnLoading :active="busy" label="正在获取项目" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnSwitch, HnLoading } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const busy = ref(true)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnTable",title:"数据表格",group:"列表",platform:"760px 起使用表格，小屏使用卡片。选择与查看详情是独立操作。",error:"以页内下标当作 id 会造成跨页误选。每条记录需要稳定的唯一字符串。",props:[{key:"selectable",required:!1,type:"boolean"},{key:"checkedIds",required:!1,type:"string[]"},{key:"label",required:!0,type:"string"},{key:"columns",required:!0,type:"{ key: string; label: string }[]"},{key:"rows",required:!0,type:"({ id: string } & Record<string, string>)[]"}],events:[{key:"select",required:!0,type:"[id: string]"},{key:"update:checkedIds",required:!0,type:"[ids: string[]]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnTable label="项目列表" :columns="columns" :rows="rows" selectable v-model:checked-ids="ids" @select="current = $event" />
    <span>已选 {{ ids.length }} 项，查看编号 {{ current }}</span>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnTable } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const ids = ref<string[]>([])
const current = ref("未选择")
const columns = [{key:"name", label:"项目名称"}]
const rows = [{id:"A1", name:"春日手账"}, {id:"B2", name:"拾光日历"}]
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnPagination",title:"分页",group:"列表",platform:"各端从第 1 页开始，窄屏分页控件会折行。",error:"total 要传总记录数，传当前页条数会导致下一页不可用。",props:[{key:"modelValue",required:!0,type:"number"},{key:"total",required:!0,type:"number"},{key:"pageSize",required:!0,type:"number"},{key:"sizes",required:!1,type:"number[]"},{key:"disabled",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[page: number]"},{key:"update:pageSize",required:!0,type:"[size: number]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnPagination v-model="page" v-model:page-size="size" :total="38" :sizes="sizes" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnPagination } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const page = ref(1)
const size = ref(5)
const sizes = [5, 10, 20]
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnEmpty",title:"空态与重试",group:"列表",platform:"浏览器和微信都由父级监听 action 处理重试，此处模拟成功后的空列表。",error:"只设置 action 文案不会发起请求。加载失败和暂无数据应分别展示。",props:[{key:"label",required:!0,type:"string"},{key:"action",required:!1,type:"string"},{key:"error",required:!1,type:"boolean"}],events:[{key:"action",required:!0,type:"[]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnEmpty v-if="failed" error label="加载失败" action="重新加载" @action="failed = false" />
    <HnEmpty v-else label="暂无项目" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnEmpty } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const failed = ref(true)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnSkeleton",title:"骨架屏",group:"列表",platform:"浏览器和微信都使用静态占位，默认 3 行，最多 20 行。",error:"加载结束后要切换为真实内容、空态或错误提示，避免一直占位。",props:[{key:"rows",required:!1,type:"number"},{key:"label",required:!1,type:"string"}],events:[],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnSwitch v-model="busy" label="模拟加载" />
    <HnSkeleton v-if="busy" :rows="3" label="加载项目" />
    <span v-else>春日手账</span>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnSwitch, HnSkeleton } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const busy = ref(true)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnIcon",title:"图标",group:"基础",platform:"纯 CSS 绘制，默认 20px，支持 12 至 96px。",error:"独立传意时需提供 label。",props:[{key:"name",required:!0,type:'"add" | "check" | "close" | "search" | "right" | "left" | "star"'},{key:"size",required:!1,type:"number"},{key:"color",required:!1,type:"string"},{key:"label",required:!1,type:"string"}],events:[],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnIcon name="search" label="搜索" :size="28" />
    <HnIcon name="check" />
  </div>
</template>
<script setup lang="ts">
import { HnIcon } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; align-items: center; flex-wrap: wrap; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnTypography",title:"文字",group:"基础",platform:"默认正文，设 lines 启用截断。",error:"展开按钮需要同时指定行数和 expandable。",props:[{key:"kind",required:!1,type:'"title" | "body" | "muted"'},{key:"lines",required:!1,type:"number"},{key:"expandable",required:!1,type:"boolean"}],events:[],slots:["default"],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnTypography kind="title">每周摘要</HnTypography>
    <HnTypography :lines="1" expandable>本周有四项交付计划需要确认。请在周五之前核对排期、负责人和上线计划，完成后通知所有项目成员参加评审。</HnTypography>
  </div>
</template>
<script setup lang="ts">
import { HnTypography } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnLink",title:"链接",group:"基础",platform:"浏览器默认当前页，external 隔离新窗口。微信仅发 click，由宿主处理跳转。",error:"仅支持 HTTP(S)、站内绝对路径和锚点。",props:[{key:"href",required:!0,type:"string"},{key:"label",required:!0,type:"string"},{key:"disabled",required:!1,type:"boolean"},{key:"block",required:!1,type:"boolean"},{key:"external",required:!1,type:"boolean"}],events:[{key:"click",required:!0,type:"[href: string]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnLink href="https://vunojs.com" label="访问网站" external />
    <HnLink href="javascript:void(0)" label="无效地址" />
  </div>
</template>
<script setup lang="ts">
import { HnLink } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; align-items: center; flex-wrap: wrap; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnDivider",title:"分割线",group:"基础",platform:"默认水平，间距 12px。vertical 适合横排容器。",error:"无文字时仅用于装饰。",props:[{key:"vertical",required:!1,type:"boolean"},{key:"label",required:!1,type:"string"},{key:"gap",required:!1,type:"number"}],events:[],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnDivider label="今天" />
    <HnDivider :gap="8" />
  </div>
</template>
<script setup lang="ts">
import { HnDivider } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnSpace",title:"间距",group:"基础",platform:"默认横排，可换行，间距 8px。",error:"nowrap 可能导致长内容溢出。",props:[{key:"vertical",required:!1,type:"boolean"},{key:"gap",required:!1,type:"number"},{key:"nowrap",required:!1,type:"boolean"}],events:[],slots:["default"],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnSpace :gap="12"><span>设计</span><span>开发</span><span>交付</span></HnSpace>
  </div>
</template>
<script setup lang="ts">
import { HnSpace } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnGrid",title:"栅格",group:"布局",platform:"默认三列，窄屏一列。cells 的 span 和 offset 受列数约束。",error:"每个 cell 需要稳定唯一的 key。",props:[{key:"columns",required:!1,type:"number"},{key:"mobile",required:!1,type:"number"},{key:"gap",required:!1,type:"number"},{key:"cells",required:!1,type:"{ key: string; label: string; span?: number; offset?: number }[]"}],events:[],slots:["cell","default"],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnGrid :columns="3" :cells="[{key:'a',label:'项目',span:2},{key:'b',label:'状态'}]" />
  </div>
</template>
<script setup lang="ts">
import { HnGrid } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnContainer",title:"容器",group:"布局",platform:"默认最大宽度 1120px，两侧 16px。",error:"容器不接管页面滚动。",props:[{key:"width",required:!1,type:"number"},{key:"padding",required:!1,type:"number"}],events:[],slots:["default"],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnContainer :width="460">居中的阅读区</HnContainer>
  </div>
</template>
<script setup lang="ts">
import { HnContainer } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnCard",title:"卡片",group:"布局",platform:"标题、说明均可省略，操作放入 actions。",error:"不要在嵌套面板重复添加留白。",props:[{key:"title",required:!1,type:"string"},{key:"description",required:!1,type:"string"}],events:[],slots:["actions","default"],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnCard title="项目周报" description="更新于周一"><template #actions><span>草稿</span></template><span>本周完成组件中心验收。</span></HnCard>
  </div>
</template>
<script setup lang="ts">
import { HnCard } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnSidebar",title:"侧边栏",group:"布局",platform:"默认宽度 240px，窄屏抽屉，浏览器 Esc 关闭抽屉。",error:"需回写 v-model，导航由宿主处理。",props:[{key:"modelValue",required:!0,type:"boolean"},{key:"title",required:!1,type:"string"},{key:"width",required:!1,type:"number"}],events:[{key:"update:modelValue",required:!0,type:"[open: boolean]"}],slots:["default"],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnSidebar v-model="open" title="目录"><span>项目概览</span><span>成员管理</span></HnSidebar>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnSidebar } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const open=ref(false)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnResponsive",title:"响应式布局",group:"布局",platform:"760px 以下使用 narrow 插槽，默认回退普通内容。",error:"切换插槽会销毁子树，请外置需要保留的状态。",props:[{key:"only",required:!1,type:'"wide" | "narrow"'}],events:[],slots:["narrow","default"],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnResponsive :only="undefined"><template #narrow>紧凑模式</template><span>宽屏模式</span></HnResponsive>
  </div>
</template>
<script setup lang="ts">
import { HnResponsive } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnSplitter",title:"面板分隔",group:"布局",platform:"默认范围 15–85%，复位至 50%。浏览器支持拖动、左右键和 Home、End。微信使用折叠与复位。",error:"比例为数字，0 表示折叠。",props:[{key:"modelValue",required:!0,type:"number"},{key:"initial",required:!1,type:"number"},{key:"min",required:!1,type:"number"},{key:"max",required:!1,type:"number"}],events:[{key:"update:modelValue",required:!0,type:"[value: number]"}],slots:["first","default"],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnSplitter v-model="ratio"><template #first>目录 {{ratio}}%</template><span>文档内容</span></HnSplitter>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnSplitter } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const ratio=ref(35)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnSlider",title:"滑块",group:"表单",platform:"默认范围 0–100，步长 1，松开后才提交。",error:"区间按从小到大传入两个值。",props:[{key:"modelValue",required:!0,type:"number | number[]"},{key:"min",required:!1,type:"number"},{key:"max",required:!1,type:"number"},{key:"step",required:!1,type:"number"},{key:"label",required:!0,type:"string"},{key:"disabled",required:!1,type:"boolean"},{key:"ticks",required:!1,type:"number[]"}],events:[{key:"update:modelValue",required:!0,type:"[value: number | number[]]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnSlider label="预算范围" v-model="value" :step="5" :ticks="[0,50,100]" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnSlider } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const value=ref<number|number[]>([20,70])
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnInputNumber",title:"数字输入",group:"表单",platform:"默认步长 1。失焦校验，长按加减连续调整。",error:"空值请用 null，0 是有效数字。",props:[{key:"modelValue",required:!0,type:"number | null"},{key:"label",required:!0,type:"string"},{key:"step",required:!1,type:"number"},{key:"precision",required:!1,type:"number"},{key:"min",required:!1,type:"number"},{key:"max",required:!1,type:"number"},{key:"disabled",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[value: number | null]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnInputNumber label="人数" v-model="value" :min="0" :max="10" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnInputNumber } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const value=ref<number|null>(0)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnTextarea",title:"多行输入",group:"表单",platform:"默认不限长度，计数按 UTF-16 单元。微信使用宿主自适应高度。",error:"输入法合成期间不要在父级重写内容。",props:[{key:"modelValue",required:!0,type:"string"},{key:"label",required:!0,type:"string"},{key:"limit",required:!1,type:"number"},{key:"disabled",required:!1,type:"boolean"},{key:"autoHeight",required:!1,type:"boolean"},{key:"placeholder",required:!1,type:"string"}],events:[{key:"update:modelValue",required:!0,type:"[text: string]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnTextarea label="描述" v-model="value" :limit="120" auto-height />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnTextarea } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const value=ref('')
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnRating",title:"评分",group:"表单",platform:"默认整星。半星模式重复点击同一颗星可选整星，浏览器支持左右键。",error:"只读时不能清除。",props:[{key:"modelValue",required:!0,type:"number"},{key:"label",required:!0,type:"string"},{key:"half",required:!1,type:"boolean"},{key:"readonly",required:!1,type:"boolean"},{key:"clearable",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[n: number]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnRating label="体验" v-model="value" half clearable />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnRating } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const value=ref(3.5)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnSegmented",title:"分段控制器",group:"表单",platform:"浏览器支持左右键和首尾键，小屏横向滚动。",error:"选项名必须唯一。",props:[{key:"modelValue",required:!0,type:"string"},{key:"options",required:!0,type:"string[]"},{key:"disabled",required:!1,type:"string[]"},{key:"label",required:!0,type:"string"}],events:[{key:"update:modelValue",required:!0,type:"[item: string]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnSegmented label="视图" v-model="value" :options="['列表','看板','日历']" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnSegmented } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const value=ref("列表")
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnTimePicker",title:"时间选择",group:"日期",platform:"默认 HH:mm，seconds 开启秒，步长作用于分钟。",error:"边界与值必须使用相同精度，清空返回空字符串。",props:[{key:"modelValue",required:!0,type:"string"},{key:"label",required:!0,type:"string"},{key:"min",required:!1,type:"string"},{key:"max",required:!1,type:"string"},{key:"step",required:!1,type:"number"},{key:"seconds",required:!1,type:"boolean"},{key:"disabled",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[time: string]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnTimePicker label="开始时间" v-model="value" :step="15" min="09:00" max="18:00" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnTimePicker } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const value=ref("09:30")
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 320px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnCalendar",title:"日历",group:"日期",platform:"周一为首日，传 YYYY-MM-DD，支持 mark 插槽。",error:"不传时间戳，边界请传合法日期。",props:[{key:"modelValue",required:!0,type:"string"},{key:"min",required:!1,type:"string"},{key:"max",required:!1,type:"string"},{key:"marks",required:!1,type:"string[]"},{key:"disabled",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[date: string]"}],slots:["mark"],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnCalendar v-model="value" :marks="['2028-02-29']" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnCalendar } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const value=ref("2028-02-29")
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnYearMonthPicker",title:"年月选择",group:"日期",platform:"使用本地年月，范围含起止月份。",error:"值必须是 YYYY-MM，月份补零。",props:[{key:"modelValue",required:!0,type:"string"},{key:"min",required:!1,type:"string"},{key:"max",required:!1,type:"string"},{key:"disabled",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[month: string]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnYearMonthPicker v-model="value" min="2027-08" max="2029-09" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnYearMonthPicker } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const value=ref("2028-02")
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnTree",title:"树形控件",group:"数据展示",platform:"展开使用按钮或左右键，默认多选并向已加载叶子级联。",error:"节点键必须全树唯一，加载失败可重试。",props:[{key:"nodes",required:!0,type:"TreeNode[]"},{key:"modelValue",required:!0,type:"string[]"},{key:"load",required:!1,type:"Loader"},{key:"query",required:!1,type:"string"},{key:"single",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[keys: string[]]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnTree v-model="keys" :nodes="[{key:'a',label:'设计',children:[{key:'b',label:'视觉'},{key:'c',label:'交互'}]}]" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnTree } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const keys=ref(['b'])
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnBadge",title:"徽标",group:"数据展示",platform:"默认上限 99，支持 dot。",error:"小圆点需配可读 label。",props:[{key:"value",required:!1,type:"number | string"},{key:"max",required:!1,type:"number"},{key:"dot",required:!1,type:"boolean"},{key:"label",required:!1,type:"string"}],events:[],slots:["default"],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnBadge :value="126"><span>未读消息</span></HnBadge>
  </div>
</template>
<script setup lang="ts">
import { HnBadge } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnAvatar",title:"头像",group:"数据展示",platform:"默认圆形 40px，图片失败显示首字或插槽。",error:"使用可信图片地址。",props:[{key:"src",required:!1,type:"string"},{key:"name",required:!0,type:"string"},{key:"size",required:!1,type:"number"},{key:"square",required:!1,type:"boolean"},{key:"stacked",required:!1,type:"boolean"}],events:[],slots:["default"],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnAvatar name="林青" :size="48" />
  </div>
</template>
<script setup lang="ts">
import { HnAvatar } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnList",title:"列表",group:"数据展示",platform:"支持 loading、empty 与 more 插槽。",error:"请求中应传 loading 防止重复操作。",props:[{key:"items",required:!0,type:"{ key: string; title: string; description?: string }[]"},{key:"loading",required:!1,type:"boolean"},{key:"more",required:!1,type:"boolean"}],events:[{key:"more",required:!0,type:"[]"}],slots:["default","loading","empty","more"],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnList :items="items" :more="items.length<3" @more="items.push({key:String(items.length),title:'新任务'})" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnList } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const items=ref([{key:'0',title:'验收项目'}])
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnDescriptions",title:"描述列表",group:"数据展示",platform:"默认两列，移动端一列。",error:"空值使用占位，0 保留显示。",props:[{key:"items",required:!0,type:"{ label: string; value?: string | number | null; span?: number }[]"},{key:"columns",required:!1,type:"number"},{key:"placeholder",required:!1,type:"string"}],events:[],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnDescriptions :items="[{label:'负责人',value:'陈明'},{label:'任务数',value:0},{label:'备注',span:2}]" />
  </div>
</template>
<script setup lang="ts">
import { HnDescriptions } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnStatistic",title:"统计数值",group:"数据展示",platform:"默认精度 0，趋势按百分数输入；非有限数字显示 —，趋势隐藏。",error:"请传有限数字。",props:[{key:"label",required:!0,type:"string"},{key:"value",required:!0,type:"number"},{key:"precision",required:!1,type:"number"},{key:"trend",required:!1,type:"number"},{key:"description",required:!1,type:"string"}],events:[],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnStatistic label="本月访问量" :value="13268" :trend="12.5" />
  </div>
</template>
<script setup lang="ts">
import { HnStatistic } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnTimeline",title:"时间线",group:"数据展示",platform:"时间文本由宿主格式化。",error:"请按展示顺序传入节点。",props:[{key:"items",required:!0,type:"{ key: string; title: string; time: string; status?: string }[]"}],events:[],slots:["default"],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnTimeline :items="[{key:'1',time:'09:00',title:'提交申请'},{key:'2',time:'10:30',title:'完成审核',status:'通过'}]" />
  </div>
</template>
<script setup lang="ts">
import { HnTimeline } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnCollapse",title:"折叠面板",group:"数据展示",platform:"默认多开并保留内容，按钮可用回车切换。",error:"destroy 模式会销毁内部状态。",props:[{key:"modelValue",required:!0,type:"string[]"},{key:"items",required:!0,type:"{ key: string; title: string; content?: string; disabled?: boolean }[]"},{key:"accordion",required:!1,type:"boolean"},{key:"destroy",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[keys: string[]]"}],slots:["title","default"],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnCollapse v-model="keys" :items="[{key:'a',title:'支持平台',content:'Vue 3、H5、微信小程序'}]" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnCollapse } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const keys=ref<string[]>([])
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnProgress",title:"进度条",group:"数据展示",platform:"支持 circle；不传 value 或非有限数字按忙碌（不确定）显示。",error:"数值使用 0 至 100。",props:[{key:"value",required:!1,type:"number"},{key:"label",required:!0,type:"string"},{key:"circle",required:!1,type:"boolean"},{key:"threshold",required:!1,type:"number"}],events:[],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnProgress label="完成进度" :value="75" :threshold="70" />
  </div>
</template>
<script setup lang="ts">
import { HnProgress } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnVirtualList",title:"虚拟列表",group:"数据展示",platform:"默认固定行高 44px；index 变化即定位，重复定位同一值调用 scrollTo(index)。more 触底加载，离开底部或数据更新后可重试，不足一屏时挂载/更新后自动触发。",error:"不支持变高内容。",props:[{key:"items",required:!0,type:"{ key: string; label: string }[]"},{key:"height",required:!1,type:"number"},{key:"rowHeight",required:!1,type:"number"},{key:"index",required:!1,type:"number"},{key:"more",required:!1,type:"boolean"}],events:[{key:"more",required:!0,type:"[]"}],slots:["default"],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnVirtualList :items="items" :height="176" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnVirtualList } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const items=Array.from({length:1000},(_,i)=>({key:String(i),label:"项目 "+(i+1)}))
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnImage",title:"图片",group:"数据展示",platform:"无地址或加载失败时显示占位，preview 发出预览事件。",error:"宿主负责鉴权和临时地址回收。",props:[{key:"src",required:!0,type:"string"},{key:"alt",required:!0,type:"string"},{key:"ratio",required:!1,type:"number"},{key:"preview",required:!1,type:"boolean"},{key:"lazy",required:!1,type:"boolean"}],events:[{key:"preview",required:!0,type:"[src: string]"}],slots:["placeholder"],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnImage :src="cover" alt="湖畔日出" :ratio="2" />
    <span>图片加载失败时</span>
    <HnImage src="" alt="缺失的封面" :ratio="4" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnImage } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const cover=ref("data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 300"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#8dcaff"/><stop offset="1" stop-color="#ffedce"/></linearGradient></defs><path fill="url(#sky)" d="M0 0h600v300H0z"/><circle cx="390" cy="124" r="54" fill="#fff6da"/><path fill="#78a5cc" d="M0 140L90 99 240 150 300 118 470 160 600 110V300H0z"/><path fill="#396b9a" d="M0 180L124 120 360 200 600 132V300H0z"/><path fill="#82bdce" d="M0 192H600V300H0z"/><path fill="#214975" d="M0 165L210 242 0 290ZM600 150L340 260 600 300Z"/></svg>'))
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnNotification",title:"通知",group:"反馈",platform:"默认 4500ms，同键保留最后一条。",error:"宿主收到 close 必须移除对应键。",props:[{key:"items",required:!0,type:'{ key: string; title: string; message: string; kind?: "success" | "error" | "info"; duration?: number; }[]'}],events:[{key:"close",required:!0,type:"[key: string]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnButton label="显示通知" @click="showNotice" />
    <span>通知队列 · {{ items.length }}</span>
    <HnNotification :items="items" @close="items=items.filter(x=>x.key!==$event)" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnButton, HnNotification } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const notice = {key:'done', title:'保存完成', message:'草稿已保留', duration:5000}
const items = ref([notice])
function showNotice(){ items.value = [{ ...notice }] }
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnDrawer",title:"抽屉",group:"反馈",platform:"默认右侧，可用 left 或 bottom。浏览器 Esc 关闭。",error:"请回写开关状态。",props:[{key:"modelValue",required:!0,type:"boolean"},{key:"title",required:!0,type:"string"},{key:"side",required:!1,type:'"left" | "right" | "bottom"'}],events:[{key:"update:modelValue",required:!0,type:"[value: boolean]"},{key:"cancel",required:!0,type:"[]"}],slots:["default"],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnButton label="打开抽屉" @click="start" />
    <span>负责人 · {{ owner }}</span>
    <HnDrawer title="筛选项目" v-model="open">
      <HnRadio label="负责人" :options="people" v-model="draft" />
      <HnButton primary label="应用筛选" @click="apply" />
    </HnDrawer>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnButton, HnDrawer, HnRadio } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const open = ref(false)
const people = ['全部成员', '林晓', '陈雨']
const owner = ref(people[0])
const draft = ref(owner.value)
function start(){ draft.value=owner.value; open.value=true }
function apply(){ owner.value=draft.value; open.value=false }
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnPopconfirm",title:"气泡确认",group:"反馈",platform:"确认函数等待 Promise，失败可重试。",error:"危险操作需在服务端复验。",props:[{key:"label",required:!0,type:"string"},{key:"message",required:!0,type:"string"},{key:"danger",required:!1,type:"boolean"},{key:"confirm",required:!1,type:"() => Promise<void>"}],events:[{key:"confirmed",required:!0,type:"[]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnPopconfirm label="删除草稿" message="确认删除？" danger @confirmed="removed=true" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnPopconfirm } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const removed=ref(false)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnAlert",title:"提示条",group:"反馈",platform:"默认常驻，closable 可关闭。",error:"错误级别传 error。",props:[{key:"title",required:!0,type:"string"},{key:"message",required:!1,type:"string"},{key:"kind",required:!1,type:'"error" | "success" | "info"'},{key:"closable",required:!1,type:"boolean"}],events:[{key:"close",required:!0,type:"[]"}],slots:["default"],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnAlert title="同步提醒" message="离线时只保留本地草稿。" closable />
  </div>
</template>
<script setup lang="ts">
import { HnAlert } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnResult",title:"结果页",group:"反馈",platform:"宿主处理 action 和 secondary。",error:"状态需要匹配真实结果。",props:[{key:"title",required:!0,type:"string"},{key:"description",required:!1,type:"string"},{key:"status",required:!0,type:'"success" | "error" | "forbidden"'},{key:"action",required:!0,type:"string"},{key:"secondary",required:!1,type:"string"}],events:[{key:"action",required:!0,type:"[]"},{key:"secondary",required:!0,type:"[]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnResult title="无法读取" status="error" action="重试" @action="tries++" />
    <span>尝试 {{tries}} 次</span>
    <HnDivider :gap="4" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnResult, HnDivider } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const tries=ref(0)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnTooltip",title:"文字提示",group:"反馈",platform:"浏览器悬停或聚焦，触屏点击。",error:"不要将关键提示只放在气泡中。",props:[{key:"label",required:!0,type:"string"},{key:"content",required:!0,type:"string"}],events:[],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnTooltip label="保留时长" content="默认保留最近七天的操作记录。" />
  </div>
</template>
<script setup lang="ts">
import { HnTooltip } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnPopover",title:"气泡卡片",group:"反馈",platform:"默认点击触发，浏览器可选 hover。",error:"不要把气泡用作模态确认。",props:[{key:"label",required:!0,type:"string"},{key:"hover",required:!1,type:"boolean"}],events:[],slots:["default"],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnPopover label="查看详情">本周计划完成三次交付。</HnPopover>
  </div>
</template>
<script setup lang="ts">
import { HnPopover } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnTour",title:"引导",group:"反馈",platform:"target 为元素 ID，打开期间随滚动/缩放重算高亮；微信或缺少目标时显示步骤卡。打开时重置进度，不随 steps 引用变化。",error:"不要将引导作为必经流程。",props:[{key:"modelValue",required:!0,type:"boolean"},{key:"steps",required:!0,type:"{ title: string; message: string; target?: string }[]"}],events:[{key:"update:modelValue",required:!0,type:"[open: boolean]"},{key:"finish",required:!0,type:"[complete: boolean]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnButton label="开始引导" @click="open=true" />
    <HnTour v-model="open" :steps="[{title:'创建项目',message:'填写名称'},{title:'完成',message:'保存草稿'}]" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnButton, HnTour } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const open=ref(false)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnMenu",title:"菜单",group:"导航",platform:"默认纵向，group 分组可折叠。",error:"选中键由宿主控制。",props:[{key:"modelValue",required:!0,type:"string"},{key:"items",required:!0,type:"{ key: string; label: string; group?: string; disabled?: boolean }[]"},{key:"horizontal",required:!1,type:"boolean"},{key:"collapsed",required:!1,type:"boolean"},{key:"label",required:!1,type:"string"}],events:[{key:"update:modelValue",required:!0,type:"[key: string]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnMenu v-model="active" :items="items" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnMenu } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const items=[{key:"a",label:"项目"},{key:"b",label:"成员"}];const active=ref("a")
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 320px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnTabs",title:"标签页",group:"导航",platform:"默认仅挂载当前项，keep 保留访问过的内容；modelValue 无匹配项时首项仍可 Tab 聚焦。",error:"不同组件实例提供唯一 id。",props:[{key:"modelValue",required:!0,type:"string"},{key:"items",required:!0,type:"{ key: string; label: string; closable?: boolean }[]"},{key:"keep",required:!1,type:"boolean"},{key:"id",required:!0,type:"string"}],events:[{key:"update:modelValue",required:!0,type:"[key: string]"},{key:"close",required:!0,type:"[key: string]"}],slots:["default"],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnTabs id="sample" v-model="active" :items="items" keep />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnTabs } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const items=[{key:"a",label:"项目"},{key:"b",label:"成员"}];const active=ref("a")
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnBreadcrumb",title:"面包屑",group:"导航",platform:"默认超过五层折叠，末项为当前页；items 或 max 变化时恢复折叠。",error:"宿主监听 select 处理导航。",props:[{key:"items",required:!0,type:"string[]"},{key:"max",required:!1,type:"number"}],events:[{key:"select",required:!0,type:"[index: number]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnBreadcrumb :items="['首页','项目','成员','详情']" :max="3" @select="index=$event" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnBreadcrumb } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const index=ref(0)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnSteps",title:"步骤条",group:"导航",platform:"从 0 开始，默认只读。",error:"clickable 只允许回到之前步骤或当前步骤。",props:[{key:"items",required:!0,type:"string[]"},{key:"current",required:!0,type:"number"},{key:"error",required:!1,type:"boolean"},{key:"vertical",required:!1,type:"boolean"},{key:"clickable",required:!1,type:"boolean"}],events:[{key:"select",required:!0,type:"[index: number]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnSteps :items="['填写','确认','完成']" :current="1" />
  </div>
</template>
<script setup lang="ts">
import { HnSteps } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnAnchor",title:"锚点",group:"导航",platform:"浏览器按 ID 定位，微信监听 select 并由页面滚动。",error:"目标缺失触发 missing。",props:[{key:"items",required:!0,type:"{ id: string; label: string }[]"},{key:"current",required:!1,type:"string"}],events:[{key:"select",required:!0,type:"[id: string]"},{key:"missing",required:!0,type:"[id: string]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnAnchor :items="[{id:'overview',label:'概览'}]" />
    <div id="overview">项目概览</div>
    <HnDivider :gap="4" />
  </div>
</template>
<script setup lang="ts">
import { HnAnchor, HnDivider } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnDropdown",title:"下拉菜单",group:"导航",platform:"浏览器方向键切换，Esc 关闭。",error:"传稳定键，禁用操作用 disabled。",props:[{key:"label",required:!0,type:"string"},{key:"items",required:!0,type:"{ key: string; label: string; disabled?: boolean; danger?: boolean }[]"}],events:[{key:"select",required:!0,type:"[key: string]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnDropdown label="选择页面" :items="items" @select="active=$event" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnDropdown } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const items=[{key:"a",label:"项目"},{key:"b",label:"成员"}];const active=ref("")
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnBackTop",title:"回到顶部",group:"导航",platform:"默认阈值 320，微信传 scrollTop 并处理 back。",error:"target 传容器 ID。",props:[{key:"threshold",required:!1,type:"number"},{key:"target",required:!1,type:"string"},{key:"scrollTop",required:!1,type:"number"},{key:"instant",required:!1,type:"boolean"}],events:[{key:"back",required:!0,type:"[]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <span>滚动后点击右下角按钮</span>
    <HnBackTop :threshold="0" instant />
  </div>
</template>
<script setup lang="ts">
import { HnBackTop } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnPageHeader",title:"页头",group:"导航",platform:"actions 插槽可放操作。",error:"返回动作由宿主实现。",props:[{key:"title",required:!0,type:"string"},{key:"description",required:!1,type:"string"},{key:"back",required:!1,type:"boolean"}],events:[{key:"back",required:!0,type:"[]"}],slots:["actions"],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnPageHeader title="项目管理" description="本周交付" back @back="count++" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnPageHeader } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const count=ref(0)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnCascader",title:"级联选择",group:"高级表单",platform:"以键数组返回完整路径，支持懒加载。",error:"搜索只包含已加载节点。",props:[{key:"nodes",required:!0,type:"TreeNode[]"},{key:"modelValue",required:!0,type:"string[]"},{key:"load",required:!1,type:"Loader"},{key:"label",required:!0,type:"string"}],events:[{key:"update:modelValue",required:!0,type:"[path: string[]]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnCascader v-model="path" :nodes="nodes" label="地区" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnCascader } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const nodes=[{key:'east',label:'华东',children:[{key:'sh',label:'上海'}]}];const path=ref<string[]>([])
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnTreeSelect",title:"树形选择",group:"高级表单",platform:"默认单选，多选按叶子键级联。",error:"单选同样以数组回写。",props:[{key:"nodes",required:!0,type:"TreeNode[]"},{key:"modelValue",required:!0,type:"string[]"},{key:"multiple",required:!1,type:"boolean"},{key:"label",required:!0,type:"string"},{key:"load",required:!1,type:"Loader"}],events:[{key:"update:modelValue",required:!0,type:"[keys: string[]]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnTreeSelect v-model="keys" :nodes="nodes" multiple label="范围" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnTreeSelect } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const nodes=[{key:'east',label:'华东',children:[{key:'sh',label:'上海'}]}];const keys=ref<string[]>([])
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnSearchSelect",title:"搜索选择",group:"高级表单",platform:"默认防抖 250ms，保留最新响应。",error:"样例使用内存数据，真实请求通过第二参数登记取消。",props:[{key:"modelValue",required:!0,type:"string"},{key:"label",required:!0,type:"string"},{key:"search",required:!0,type:"(query: string, cancel: (fn: () => void) => void) => Promise<string[]>"},{key:"delay",required:!1,type:"number"}],events:[{key:"update:modelValue",required:!0,type:"[value: string]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnSearchSelect v-model="value" :search="search" label="城市" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnSearchSelect } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const value=ref('');const search=async(q:string)=>['长沙','上海','北京'].filter(x=>x.includes(q))
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnDynamicForm",title:"动态表单",group:"高级表单",platform:"支持文本字段、条件和分组，editable 可上移、移除、触发添加。",error:"动态增删由宿主回写 fields。",props:[{key:"fields",required:!0,type:"FieldSpec[]"},{key:"modelValue",required:!0,type:"RecordValues"},{key:"editable",required:!1,type:"boolean"},{key:"disabled",required:!1,type:"boolean"},{key:"showErrors",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[data: RecordValues]"},{key:"update:fields",required:!0,type:"[fields: FieldSpec[]]"},{key:"add",required:!0,type:"[]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnDynamicForm v-model="values" :fields="fields" show-errors />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnDynamicForm } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const fields=[{key:'name',label:'项目名称',required:true},{key:'owner',label:'负责人'}];const values=ref<Record<string,string>>({})
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnTransfer",title:"穿梭框",group:"高级表单",platform:"支持筛选，移动当前筛选内已选项。",error:"项目文本必须唯一。",props:[{key:"items",required:!0,type:"string[]"},{key:"modelValue",required:!0,type:"string[]"},{key:"disabled",required:!1,type:"string[]"}],events:[{key:"update:modelValue",required:!0,type:"[keys: string[]]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnTransfer v-model="keys" :items="['设计','研发','测试']" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnTransfer } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const keys=ref(['设计'])
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnProTable",title:"高级表格",group:"高级业务",platform:"默认每页十条，跨页保留选择，查询重置选择。",error:"示例使用内存数据，批量操作需宿主授权。",props:[{key:"label",required:!0,type:"string"},{key:"columns",required:!0,type:"{ key: string; label: string }[]"},{key:"request",required:!0,type:"( params: { page: number; size: number; query: string }, cancel: (fn: () => void) => void, ) => Promise<{ rows: Row[]; total: number }>"},{key:"pageSize",required:!1,type:"number"}],events:[{key:"batch",required:!0,type:"[keys: string[]]"},{key:"select",required:!0,type:"[key: string]"}],slots:["actions"],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnProTable label="项目" :columns="[{key:'name',label:'项目名称'}]" :request="request" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnProTable } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const request=async({query}:{query:string})=>{const rows=[{id:'a',name:'周报'}].filter(x=>x.name.includes(query));return {rows,total:rows.length}}
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnProForm",title:"高级表单",group:"高级业务",platform:"读取和保存由宿主提供，保存后回读。",error:"模拟数据刷新后丢失。",props:[{key:"fields",required:!0,type:"FieldSpec[]"},{key:"read",required:!0,type:"() => Promise<RecordValues>"},{key:"save",required:!0,type:"(data: RecordValues) => Promise<void>"},{key:"validate",required:!1,type:"(data: RecordValues) => Promise<string>"}],events:[],slots:["default"],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnProForm :fields="fields" :read="read" :save="save" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnProForm } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const fields=[{key:'name',label:'项目名称',required:true},{key:'owner',label:'负责人'}];let data:Record<string,string>={name:'周报'};const read=async()=>({...data});const save=async(v:Record<string,string>)=>{data={...v}}
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnUpload",title:"上传管理",group:"高级业务",platform:"串行队列，默认超时 60 秒，使用本地失败样本演示重试。",error:"未上传真实文件，服务端必须复验权限、类型和大小。",props:[{key:"choose",required:!0,type:"() => Promise<LocalFile[]>"},{key:"request",required:!0,type:"( file: LocalFile, progress: (n: number) => void, cancel: (fn: () => void) => void, ) => Promise<void>"},{key:"accept",required:!1,type:"string[]"},{key:"maxSize",required:!1,type:"number"}],events:[{key:"preview",required:!0,type:"[file: LocalFile]"},{key:"success",required:!0,type:"[file: LocalFile]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnUpload :choose="choose" :request="request" :max-size="1024" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnUpload } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const choose=async()=>[{name:'模拟文件.txt',size:12,type:'text/plain'}];const request=async()=>{throw new Error('演示失败')}
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnAuth",title:"权限控制",group:"高级业务",platform:"默认要求全部权限，any 表示任一。",error:"仅控制界面，服务端仍需鉴权。",props:[{key:"grants",required:!0,type:"string[]"},{key:"requires",required:!0,type:"string[]"},{key:"any",required:!1,type:"boolean"},{key:"disable",required:!1,type:"boolean"}],events:[],slots:["default","disabled","fallback"],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnAuth :grants="['read']" :requires="['edit']"><span>编辑</span><template #fallback>仅可查看</template></HnAuth>
  </div>
</template>
<script setup lang="ts">
import { HnAuth } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnSearchForm",title:"搜索表单",group:"高级业务",platform:"默认显示两个字段，支持自定义序列化。",error:"查询由宿主执行。",props:[{key:"fields",required:!0,type:"FieldSpec[]"},{key:"initial",required:!1,type:"RecordValues"},{key:"limit",required:!1,type:"number"},{key:"serialize",required:!1,type:"(data: RecordValues) => RecordValues"}],events:[{key:"search",required:!0,type:"[data: RecordValues]"},{key:"reset",required:!0,type:"[data: RecordValues]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnSearchForm :fields="fields" @search="query=$event" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnSearchForm } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const fields=[{key:'name',label:'项目名称',required:true},{key:'owner',label:'负责人'}];const query=ref<Record<string,string>>({})
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnTabBar",title:"底部导航",group:"移动端",platform:"默认固定到底部并预留安全区，inline 用于文档预览。",error:"避免和微信原生 tabBar 重叠。",props:[{key:"items",required:!0,type:"{ key: string; label: string; badge?: number }[]"},{key:"modelValue",required:!0,type:"string"},{key:"inline",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[key: string]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnTabBar v-model="active" inline :items="[{key:'a',label:'首页'},{key:'b',label:'消息',badge:3},{key:'c',label:'我的'}]" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnTabBar } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const active=ref('a')
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnActionSheet",title:"操作面板",group:"移动端",platform:"底部弹出，选项按 label 返回。",error:"危险操作应二次确认。",props:[{key:"modelValue",required:!0,type:"boolean"},{key:"title",required:!0,type:"string"},{key:"items",required:!0,type:"{ label: string; danger?: boolean; disabled?: boolean }[]"}],events:[{key:"update:modelValue",required:!0,type:"[value: boolean]"},{key:"select",required:!0,type:"[label: string]"},{key:"cancel",required:!0,type:"[]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnButton label="展开操作" @click="open=true" />
    <HnActionSheet v-model="open" title="项目操作" :items="[{label:'分享'},{label:'删除',danger:true}]" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnButton, HnActionSheet } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const open=ref(false)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnSwiper",title:"轮播",group:"移动端",platform:"默认手动切换；interval 毫秒开启播放（最低 1000ms），非循环到末页自动暂停，数据或索引变化后恢复。",error:"索引从 0 开始。",props:[{key:"items",required:!0,type:"string[]"},{key:"modelValue",required:!0,type:"number"},{key:"loop",required:!1,type:"boolean"},{key:"interval",required:!1,type:"number"}],events:[{key:"update:modelValue",required:!0,type:"[index: number]"}],slots:["default"],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnSwiper v-model="index" :items="['春季计划','夏季计划','秋季计划']" loop />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnSwiper } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const index=ref(0)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnPullRefresh",title:"下拉刷新",group:"移动端",platform:"默认下拉 64px，可点击刷新。",error:"绑定实际容器 scrollTop 避免滚动冲突。",props:[{key:"refresh",required:!0,type:"(cancel: (f: () => void) => void) => Promise<void>"},{key:"scrollTop",required:!1,type:"number"},{key:"threshold",required:!1,type:"number"}],events:[],slots:["default"],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnPullRefresh :refresh="refresh" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnPullRefresh } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const refresh=async()=>{await new Promise(resolve=>setTimeout(resolve,300))}
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnSwipeCell",title:"滑动操作",group:"移动端",platform:"横滑或点击操作，危险右按钮需再次确认。",error:"同组共用一个活动键。",props:[{key:"modelValue",required:!0,type:"string"},{key:"itemKey",required:!0,type:"string"},{key:"left",required:!1,type:"string"},{key:"right",required:!1,type:"string"},{key:"danger",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[key: string]"},{key:"action",required:!0,type:"[side: string]"}],slots:["default"],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnSwipeCell v-model="active" item-key="a" left="归档" right="删除" danger>收件箱</HnSwipeCell>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnSwipeCell } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const active=ref('')
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnNavBar",title:"导航栏",group:"移动端",platform:"默认随内容滚动，fixed 预留顶部占位。",error:"宿主导航栏开启时请勿重复使用。",props:[{key:"title",required:!0,type:"string"},{key:"fixed",required:!1,type:"boolean"},{key:"back",required:!1,type:"boolean"}],events:[{key:"back",required:!0,type:"[]"}],slots:["actions"],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnNavBar title="项目" back @back="count++" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnNavBar } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const count=ref(0)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnNoticeBar",title:"公告栏",group:"移动端",platform:"默认静态，开启滚动后可暂停；关闭后收到新 message 会重新显示。",error:"关键信息还需提供固定入口。",props:[{key:"message",required:!0,type:"string"},{key:"scroll",required:!1,type:"boolean"},{key:"closable",required:!1,type:"boolean"}],events:[{key:"close",required:!0,type:"[]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnNoticeBar message="周五下午进行版本演示，请提前准备。" scroll closable />
  </div>
</template>
<script setup lang="ts">
import { HnNoticeBar } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnLoadMore",title:"加载更多",group:"移动端",platform:"支持加载、结束、重试状态。",error:"请求中切换到 loading。",props:[{key:"status",required:!0,type:'"ready" | "loading" | "end" | "error"'}],events:[{key:"load",required:!0,type:"[]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnLoadMore :status="end?'end':'ready'" @load="end=true" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnLoadMore } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const end=ref(false)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnPicker",title:"滚轮选择",group:"移动端",platform:"滚动选择列，点选或按步进调整，确认才写回。",error:"每列标签唯一，禁用项不可提交。",props:[{key:"modelValue",required:!0,type:"string[]"},{key:"label",required:!0,type:"string"},{key:"columns",required:!0,type:"{ label: string; disabled?: boolean }[][]"},{key:"step",required:!1,type:"number"}],events:[{key:"update:modelValue",required:!0,type:"[values: string[]]"}],slots:[],code:`<template>
  <div class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnPicker v-model="values" label="时段" :columns="[[{label:'上午'},{label:'下午'}],[{label:'整点'},{label:'半点'}]]" />
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue"
import { HnPicker } from "@vunojs/vue"
defineProps<{ dark?: boolean }>()

const values=ref(['上午','整点'])
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; background: var(--hn-surface); }
</style>`}],mo=[{name:"HnButton",title:"按钮",group:"基础",platform:"Vue 端使用原生按钮，H5 与微信端使用 uni 按钮。均监听 click。",error:"保存中仍可重复点击时，绑定 loading，并在提交逻辑中加锁。",props:[{key:"label",required:!0,type:"string"},{key:"primary",required:!1,type:"boolean"},{key:"disabled",required:!1,type:"boolean"},{key:"loading",required:!1,type:"boolean"}],events:[{key:"click",required:!0,type:"[]"}],slots:[],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnButton primary label="新建项目" @click="count++" />
    <HnButton disabled label="暂不可用" />
    <text>已点击 {{ count }} 次</text>
  </view>
</template>
<script setup lang="ts">
import { ref } from "vue"
import HnButton from "@vunojs/uni/HnButton.vue"
defineProps<{ dark?: boolean }>()

const count = ref(0)
<\/script>
<style scoped>
.demo-stack { display: flex; align-items: center; flex-wrap: wrap; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnTag",title:"状态标签",group:"基础",platform:"微信与浏览器共用主题色，状态需要同时提供文字。",error:"只用颜色区分状态会丢失语义，应传入明确的 label。",props:[{key:"label",required:!0,type:"string"},{key:"kind",required:!1,type:'"info" | "success" | "error"'}],events:[],slots:[],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnTag label="草稿" />
    <HnTag kind="success" label="已发布" />
    <HnTag kind="error" label="发布失败" />
  </view>
</template>
<script setup lang="ts">
import HnTag from "@vunojs/uni/HnTag.vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; align-items: center; flex-wrap: wrap; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnInput",title:"输入框",group:"表单",platform:"浏览器和微信输入事件结构不同，v-model 统一返回字符串。",error:"空值仍提交时，在提交前校验 trim 后的值，并把错误传给 error。",props:[{key:"label",required:!0,type:"string"},{key:"modelValue",required:!0,type:"string"},{key:"disabled",required:!1,type:"boolean"},{key:"required",required:!1,type:"boolean"},{key:"resetKey",required:!1,type:"string | number"},{key:"error",required:!1,type:"string"},{key:"hint",required:!1,type:"string"},{key:"placeholder",required:!1,type:"string"},{key:"limit",required:!1,type:"number"}],events:[{key:"update:modelValue",required:!0,type:"[value: string]"}],slots:[],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnInput v-model="name" label="项目名称" placeholder="输入项目名称" :limit="20" required />
    <text>已输入 {{ name.length }} 个字符</text>
  </view>
</template>
<script setup lang="ts">
import { ref } from "vue"
import HnInput from "@vunojs/uni/HnInput.vue"
defineProps<{ dark?: boolean }>()

const name = ref("")
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnSelect",title:"下拉选择",group:"表单",platform:"宽屏浏览器使用锚点面板，窄屏使用底部面板。微信使用触摸选择。",error:"传入数组作为单选值会造成选中态错误。multiple 模式使用字符串数组，点选立即回写。",props:[{key:"label",required:!0,type:"string"},{key:"modelValue",required:!0,type:"string | string[]"},{key:"multiple",required:!1,type:"boolean"},{key:"options",required:!0,type:"string[]"},{key:"disabled",required:!1,type:"boolean"},{key:"required",required:!1,type:"boolean"},{key:"resetKey",required:!1,type:"string | number"},{key:"error",required:!1,type:"string"},{key:"hint",required:!1,type:"string"},{key:"searchable",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[value: string | string[]]"}],slots:[],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnSelect v-model="category" label="分类" :options="options" searchable />
    <HnSelect v-model="many" multiple label="多个分类" :options="options" />
  </view>
</template>
<script setup lang="ts">
import { ref } from "vue"
import HnSelect from "@vunojs/uni/HnSelect.vue"
defineProps<{ dark?: boolean }>()

const many=ref<string[]>([])
const category = ref("随笔")
const options = ["随笔", "旅行", "摄影"]
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnDatePicker",title:"日期选择器",group:"表单",platform:"各端统一使用 YYYY-MM-DD。浏览器可按 Esc 取消，微信可点击遮罩取消。",error:"min 晚于 max 会禁用选择。单日用字符串，范围用字符串数组。",props:[{key:"modelValue",required:!0,type:"string | string[]"},{key:"label",required:!0,type:"string"},{key:"range",required:!1,type:"boolean"},{key:"disabled",required:!1,type:"boolean"},{key:"required",required:!1,type:"boolean"},{key:"resetKey",required:!1,type:"string | number"},{key:"error",required:!1,type:"string"},{key:"hint",required:!1,type:"string"},{key:"min",required:!1,type:"string"},{key:"max",required:!1,type:"string"}],events:[{key:"update:modelValue",required:!0,type:"[value: string | string[]]"}],slots:[],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnDatePicker v-model="date" label="发布日期" />
    <HnDatePicker v-model="period" label="统计周期" range min="2028-02-01" max="2028-03-31" />
  </view>
</template>
<script setup lang="ts">
import { ref } from "vue"
import HnDatePicker from "@vunojs/uni/HnDatePicker.vue"
defineProps<{ dark?: boolean }>()

const date = ref("2028-02-29")
const period = ref<string[]>(["2028-02-16", "2028-02-29"])
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 358px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnRadio",title:"单选",group:"表单",platform:"浏览器支持键盘聚焦后激活，微信通过点击切换。",error:"重复选项无法区分，options 中每个字符串应唯一。",props:[{key:"label",required:!0,type:"string"},{key:"modelValue",required:!0,type:"string"},{key:"options",required:!0,type:"string[]"},{key:"disabledOptions",required:!1,type:"string[]"},{key:"disabled",required:!1,type:"boolean"},{key:"required",required:!1,type:"boolean"},{key:"resetKey",required:!1,type:"string | number"},{key:"error",required:!1,type:"string"},{key:"hint",required:!1,type:"string"}],events:[{key:"update:modelValue",required:!0,type:"[value: string]"}],slots:[],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnRadio v-model="priority" label="优先级" :options="levels" />
  </view>
</template>
<script setup lang="ts">
import { ref } from "vue"
import HnRadio from "@vunojs/uni/HnRadio.vue"
defineProps<{ dark?: boolean }>()

const priority = ref("中")
const levels = ["低", "中", "高"]
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnCheckbox",title:"多选",group:"表单",platform:"浏览器和微信都以字符串数组保存选择，不依赖原生表单序列化。",error:"用逗号拼接的字符串不能代替数组。无选择时传空数组。",props:[{key:"label",required:!0,type:"string"},{key:"modelValue",required:!0,type:"string[]"},{key:"options",required:!0,type:"string[]"},{key:"disabledOptions",required:!1,type:"string[]"},{key:"disabled",required:!1,type:"boolean"},{key:"required",required:!1,type:"boolean"},{key:"resetKey",required:!1,type:"string | number"},{key:"error",required:!1,type:"string"},{key:"hint",required:!1,type:"string"}],events:[{key:"update:modelValue",required:!0,type:"[value: string[]]"}],slots:[],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnCheckbox v-model="tags" label="项目标签" :options="choices" :disabled-options="blocked" />
  </view>
</template>
<script setup lang="ts">
import { ref } from "vue"
import HnCheckbox from "@vunojs/uni/HnCheckbox.vue"
defineProps<{ dark?: boolean }>()

const tags = ref(["设计"])
const choices = ["设计", "开发", "归档"]
const blocked = ["归档"]
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnSwitch",title:"开关",group:"表单",platform:"浏览器可通过键盘操作，微信点击切换，两端都返回布尔值。",error:'字符串 "false" 仍是真值。请用布尔值 false。',props:[{key:"label",required:!0,type:"string"},{key:"modelValue",required:!0,type:"boolean"},{key:"disabled",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[value: boolean]"}],slots:[],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnSwitch v-model="active" label="更新提醒" />
    <text>{{ active ? "已开启" : "已关闭" }}</text>
  </view>
</template>
<script setup lang="ts">
import { ref } from "vue"
import HnSwitch from "@vunojs/uni/HnSwitch.vue"
defineProps<{ dark?: boolean }>()

const active = ref(true)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnForm",title:"表单",group:"表单",platform:"浏览器与微信均通过 submit 事件提交，字段放在默认插槽。",error:"reset 只通知父级，未监听时草稿不会自动还原。",props:[{key:"label",required:!0,type:"string"},{key:"busy",required:!1,type:"boolean"},{key:"invalid",required:!1,type:"boolean"},{key:"cancelable",required:!1,type:"boolean"},{key:"submitLabel",required:!1,type:"string"}],events:[{key:"reset",required:!0,type:"[]"},{key:"cancel",required:!0,type:"[]"},{key:"submit",required:!0,type:"[]"}],slots:["default"],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnForm label="新建项目" :invalid="!name.trim()" @reset="reset" @submit="save">
      <HnInput v-model="name" required label="项目名称" />
    </HnForm>
    <text>{{ result }}</text>
  </view>
</template>
<script setup lang="ts">
import { ref } from "vue"
import HnForm from "@vunojs/uni/HnForm.vue"
import HnInput from "@vunojs/uni/HnInput.vue"
defineProps<{ dark?: boolean }>()

const name = ref("")
const result = ref("")
function save() { result.value = "已提交 " + name.value.trim() }
function reset() { name.value = ""; result.value = "" }
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnDialog",title:"确认对话框",group:"反馈",platform:"浏览器支持焦点恢复与 Esc，微信使用取消按钮或遮罩。",error:"仅禁用确认无法阻止取消。请求期间如需禁止退出，绑定 locked。",props:[{key:"modelValue",required:!0,type:"boolean"},{key:"title",required:!0,type:"string"},{key:"confirmDisabled",required:!1,type:"boolean"},{key:"customActions",required:!1,type:"boolean"},{key:"locked",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[value: boolean]"},{key:"confirm",required:!0,type:"[]"},{key:"cancel",required:!0,type:"[]"}],slots:["default"],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnButton label="发布项目" primary @click="open = true" />
    <HnDialog v-model="open" title="确认发布" @confirm="result = '已发布'" @cancel="result = '已取消'">发布后其他成员可见。</HnDialog>
    <text>{{ result }}</text>
  </view>
</template>
<script setup lang="ts">
import { ref } from "vue"
import HnButton from "@vunojs/uni/HnButton.vue"
import HnDialog from "@vunojs/uni/HnDialog.vue"
defineProps<{ dark?: boolean }>()

const open = ref(false)
const result = ref("")
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnPopup",title:"弹出面板",group:"反馈",platform:"底部面板预留安全区，浏览器支持 Esc，微信使用遮罩或按钮关闭。",error:"插槽内按钮不会自动关闭面板，完成后要更新绑定值。",props:[{key:"modelValue",required:!0,type:"boolean"},{key:"title",required:!0,type:"string"},{key:"position",required:!1,type:'"center" | "bottom"'},{key:"cancelLabel",required:!1,type:"string"}],events:[{key:"update:modelValue",required:!0,type:"[value: boolean]"},{key:"cancel",required:!0,type:"[]"}],slots:["default"],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnButton label="更多操作" @click="open = true" />
    <HnPopup v-model="open" position="bottom" title="项目操作">
      <HnButton label="查看项目详情" @click="choose(0)" />
      <HnButton label="管理成员" @click="choose(1)" />
    </HnPopup>
    <text v-if="action">{{ action }}</text>
  </view>
</template>
<script setup lang="ts">
import { ref } from "vue"
import HnButton from "@vunojs/uni/HnButton.vue"
import HnPopup from "@vunojs/uni/HnPopup.vue"
defineProps<{ dark?: boolean }>()

const open = ref(false)
const action = ref('')
function choose(i:number){action.value=['已选择项目详情','已选择成员管理'][i];open.value=false}
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnToast",title:"轻提示",group:"反馈",platform:"浏览器和微信均在页面内显示，不依赖系统提示框。",error:"duration 为 0 时不会自动关闭，需要主动清空消息。",props:[{key:"modelValue",required:!0,type:"string"},{key:"kind",required:!1,type:'"info" | "success" | "error"'},{key:"duration",required:!1,type:"number"}],events:[{key:"update:modelValue",required:!0,type:"[value: string]"}],slots:[],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnButton label="显示提示" @click="message = '已保存草稿'" />
    <HnToast v-model="message" kind="success" :duration="2000" />
  </view>
</template>
<script setup lang="ts">
import { ref } from "vue"
import HnButton from "@vunojs/uni/HnButton.vue"
import HnToast from "@vunojs/uni/HnToast.vue"
defineProps<{ dark?: boolean }>()

const message = ref("")
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnLoading",title:"加载提示",group:"反馈",platform:"开启 mask 后浏览器会锁定滚动并管理焦点，微信需另外验证触摸行为。",error:"遮罩不能替代请求互斥。请求失败或取消后也要恢复 active。",props:[{key:"active",required:!0,type:"boolean"},{key:"label",required:!1,type:"string"},{key:"mask",required:!1,type:"boolean"}],events:[],slots:[],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnSwitch v-model="busy" label="显示加载提示" />
    <HnLoading :active="busy" label="正在获取项目" />
  </view>
</template>
<script setup lang="ts">
import { ref } from "vue"
import HnSwitch from "@vunojs/uni/HnSwitch.vue"
import HnLoading from "@vunojs/uni/HnLoading.vue"
defineProps<{ dark?: boolean }>()

const busy = ref(true)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnTable",title:"数据表格",group:"列表",platform:"760px 起使用表格，小屏使用卡片。选择与查看详情是独立操作。",error:"以页内下标当作 id 会造成跨页误选。每条记录需要稳定的唯一字符串。",props:[{key:"selectable",required:!1,type:"boolean"},{key:"checkedIds",required:!1,type:"string[]"},{key:"label",required:!0,type:"string"},{key:"columns",required:!0,type:"{ key: string; label: string }[]"},{key:"rows",required:!0,type:"({ id: string } & Record<string, string>)[]"}],events:[{key:"select",required:!0,type:"[id: string]"},{key:"update:checkedIds",required:!0,type:"[ids: string[]]"}],slots:[],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnTable label="项目列表" :columns="columns" :rows="rows" selectable v-model:checked-ids="ids" @select="current = $event" />
    <text>已选 {{ ids.length }} 项，查看编号 {{ current }}</text>
  </view>
</template>
<script setup lang="ts">
import { ref } from "vue"
import HnTable from "@vunojs/uni/HnTable.vue"
defineProps<{ dark?: boolean }>()

const ids = ref<string[]>([])
const current = ref("未选择")
const columns = [{key:"name", label:"项目名称"}]
const rows = [{id:"A1", name:"春日手账"}, {id:"B2", name:"拾光日历"}]
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnPagination",title:"分页",group:"列表",platform:"各端从第 1 页开始，窄屏分页控件会折行。",error:"total 要传总记录数，传当前页条数会导致下一页不可用。",props:[{key:"modelValue",required:!0,type:"number"},{key:"total",required:!0,type:"number"},{key:"pageSize",required:!0,type:"number"},{key:"sizes",required:!1,type:"number[]"},{key:"disabled",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[page: number]"},{key:"update:pageSize",required:!0,type:"[size: number]"}],slots:[],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnPagination v-model="page" v-model:page-size="size" :total="38" :sizes="sizes" />
  </view>
</template>
<script setup lang="ts">
import { ref } from "vue"
import HnPagination from "@vunojs/uni/HnPagination.vue"
defineProps<{ dark?: boolean }>()

const page = ref(1)
const size = ref(5)
const sizes = [5, 10, 20]
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnEmpty",title:"空态与重试",group:"列表",platform:"浏览器和微信都由父级监听 action 处理重试，此处模拟成功后的空列表。",error:"只设置 action 文案不会发起请求。加载失败和暂无数据应分别展示。",props:[{key:"label",required:!0,type:"string"},{key:"action",required:!1,type:"string"},{key:"error",required:!1,type:"boolean"}],events:[{key:"action",required:!0,type:"[]"}],slots:[],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnEmpty v-if="failed" error label="加载失败" action="重新加载" @action="failed = false" />
    <HnEmpty v-else label="暂无项目" />
  </view>
</template>
<script setup lang="ts">
import { ref } from "vue"
import HnEmpty from "@vunojs/uni/HnEmpty.vue"
defineProps<{ dark?: boolean }>()

const failed = ref(true)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnSkeleton",title:"骨架屏",group:"列表",platform:"浏览器和微信都使用静态占位，默认 3 行，最多 20 行。",error:"加载结束后要切换为真实内容、空态或错误提示，避免一直占位。",props:[{key:"rows",required:!1,type:"number"},{key:"label",required:!1,type:"string"}],events:[],slots:[],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnSwitch v-model="busy" label="模拟加载" />
    <HnSkeleton v-if="busy" :rows="3" label="加载项目" />
    <text v-else>春日手账</text>
  </view>
</template>
<script setup lang="ts">
import { ref } from "vue"
import HnSwitch from "@vunojs/uni/HnSwitch.vue"
import HnSkeleton from "@vunojs/uni/HnSkeleton.vue"
defineProps<{ dark?: boolean }>()

const busy = ref(true)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnIcon",title:"图标",group:"基础",platform:"纯 CSS 绘制，默认 20px，支持 12 至 96px。",error:"独立传意时需提供 label。",props:[{key:"name",required:!0,type:'"add" | "check" | "close" | "search" | "right" | "left" | "star"'},{key:"size",required:!1,type:"number"},{key:"color",required:!1,type:"string"},{key:"label",required:!1,type:"string"}],events:[],slots:[],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnIcon name="search" label="搜索" :size="28" />
    <HnIcon name="check" />
  </view>
</template>
<script setup lang="ts">
import HnIcon from "@vunojs/uni/HnIcon.vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; align-items: center; flex-wrap: wrap; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnTypography",title:"文字",group:"基础",platform:"默认正文，设 lines 启用截断。",error:"展开按钮需要同时指定行数和 expandable。",props:[{key:"kind",required:!1,type:'"title" | "body" | "muted"'},{key:"lines",required:!1,type:"number"},{key:"expandable",required:!1,type:"boolean"}],events:[],slots:["default"],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnTypography kind="title">每周摘要</HnTypography>
    <HnTypography :lines="1" expandable>本周有四项交付计划需要确认。请在周五之前核对排期、负责人和上线计划，完成后通知所有项目成员参加评审。</HnTypography>
  </view>
</template>
<script setup lang="ts">
import HnTypography from "@vunojs/uni/HnTypography.vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnLink",title:"链接",group:"基础",platform:"浏览器默认当前页，external 隔离新窗口。微信仅发 click，由宿主处理跳转。",error:"仅支持 HTTP(S)、站内绝对路径和锚点。",props:[{key:"href",required:!0,type:"string"},{key:"label",required:!0,type:"string"},{key:"disabled",required:!1,type:"boolean"},{key:"block",required:!1,type:"boolean"},{key:"external",required:!1,type:"boolean"}],events:[{key:"click",required:!0,type:"[href: string]"}],slots:[],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnLink href="https://vunojs.com" label="访问网站" external />
    <HnLink href="javascript:void(0)" label="无效地址" />
  </view>
</template>
<script setup lang="ts">
import HnLink from "@vunojs/uni/HnLink.vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; align-items: center; flex-wrap: wrap; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnDivider",title:"分割线",group:"基础",platform:"默认水平，间距 12px。vertical 适合横排容器。",error:"无文字时仅用于装饰。",props:[{key:"vertical",required:!1,type:"boolean"},{key:"label",required:!1,type:"string"},{key:"gap",required:!1,type:"number"}],events:[],slots:[],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnDivider label="今天" />
    <HnDivider :gap="8" />
  </view>
</template>
<script setup lang="ts">
import HnDivider from "@vunojs/uni/HnDivider.vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnSpace",title:"间距",group:"基础",platform:"默认横排，可换行，间距 8px。",error:"nowrap 可能导致长内容溢出。",props:[{key:"vertical",required:!1,type:"boolean"},{key:"gap",required:!1,type:"number"},{key:"nowrap",required:!1,type:"boolean"}],events:[],slots:["default"],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnSpace :gap="12"><text>设计</text><text>开发</text><text>交付</text></HnSpace>
  </view>
</template>
<script setup lang="ts">
import HnSpace from "@vunojs/uni/HnSpace.vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnGrid",title:"栅格",group:"布局",platform:"默认三列，窄屏一列。cells 的 span 和 offset 受列数约束。",error:"每个 cell 需要稳定唯一的 key。",props:[{key:"columns",required:!1,type:"number"},{key:"mobile",required:!1,type:"number"},{key:"gap",required:!1,type:"number"},{key:"cells",required:!1,type:"{ key: string; label: string; span?: number; offset?: number }[]"}],events:[],slots:["cell","default"],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnGrid :columns="3" :cells="[{key:'a',label:'项目',span:2},{key:'b',label:'状态'}]" />
  </view>
</template>
<script setup lang="ts">
import HnGrid from "@vunojs/uni/HnGrid.vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnContainer",title:"容器",group:"布局",platform:"默认最大宽度 1120px，两侧 16px。",error:"容器不接管页面滚动。",props:[{key:"width",required:!1,type:"number"},{key:"padding",required:!1,type:"number"}],events:[],slots:["default"],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnContainer :width="460">居中的阅读区</HnContainer>
  </view>
</template>
<script setup lang="ts">
import HnContainer from "@vunojs/uni/HnContainer.vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnCard",title:"卡片",group:"布局",platform:"标题、说明均可省略，操作放入 actions。",error:"不要在嵌套面板重复添加留白。",props:[{key:"title",required:!1,type:"string"},{key:"description",required:!1,type:"string"}],events:[],slots:["actions","default"],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnCard title="项目周报" description="更新于周一"><template #actions><text>草稿</text></template><text>本周完成组件中心验收。</text></HnCard>
  </view>
</template>
<script setup lang="ts">
import HnCard from "@vunojs/uni/HnCard.vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnSidebar",title:"侧边栏",group:"布局",platform:"默认宽度 240px，窄屏抽屉，浏览器 Esc 关闭抽屉。",error:"需回写 v-model，导航由宿主处理。",props:[{key:"modelValue",required:!0,type:"boolean"},{key:"title",required:!1,type:"string"},{key:"width",required:!1,type:"number"}],events:[{key:"update:modelValue",required:!0,type:"[open: boolean]"}],slots:["default"],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnSidebar v-model="open" title="目录"><text>项目概览</text><text>成员管理</text></HnSidebar>
  </view>
</template>
<script setup lang="ts">
import { ref } from "vue"
import HnSidebar from "@vunojs/uni/HnSidebar.vue"
defineProps<{ dark?: boolean }>()

const open=ref(false)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnResponsive",title:"响应式布局",group:"布局",platform:"760px 以下使用 narrow 插槽，默认回退普通内容。",error:"切换插槽会销毁子树，请外置需要保留的状态。",props:[{key:"only",required:!1,type:'"wide" | "narrow"'}],events:[],slots:["narrow","default"],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnResponsive :only="undefined"><template #narrow>紧凑模式</template><text>宽屏模式</text></HnResponsive>
  </view>
</template>
<script setup lang="ts">
import HnResponsive from "@vunojs/uni/HnResponsive.vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnSplitter",title:"面板分隔",group:"布局",platform:"默认范围 15–85%，复位至 50%。浏览器支持拖动、左右键和 Home、End。微信使用折叠与复位。",error:"比例为数字，0 表示折叠。",props:[{key:"modelValue",required:!0,type:"number"},{key:"initial",required:!1,type:"number"},{key:"min",required:!1,type:"number"},{key:"max",required:!1,type:"number"}],events:[{key:"update:modelValue",required:!0,type:"[value: number]"}],slots:["first","default"],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnSplitter v-model="ratio"><template #first>目录 {{ratio}}%</template><text>文档内容</text></HnSplitter>
  </view>
</template>
<script setup lang="ts">
import { ref } from "vue"
import HnSplitter from "@vunojs/uni/HnSplitter.vue"
defineProps<{ dark?: boolean }>()

const ratio=ref(35)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnSlider",title:"滑块",group:"表单",platform:"默认范围 0–100，步长 1，松开后才提交。",error:"区间按从小到大传入两个值。",props:[{key:"modelValue",required:!0,type:"number | number[]"},{key:"min",required:!1,type:"number"},{key:"max",required:!1,type:"number"},{key:"step",required:!1,type:"number"},{key:"label",required:!0,type:"string"},{key:"disabled",required:!1,type:"boolean"},{key:"ticks",required:!1,type:"number[]"}],events:[{key:"update:modelValue",required:!0,type:"[value: number | number[]]"}],slots:[],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnSlider label="预算范围" v-model="value" :step="5" :ticks="[0,50,100]" />
  </view>
</template>
<script setup lang="ts">
import { ref } from "vue"
import HnSlider from "@vunojs/uni/HnSlider.vue"
defineProps<{ dark?: boolean }>()

const value=ref<number|number[]>([20,70])
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnInputNumber",title:"数字输入",group:"表单",platform:"默认步长 1。失焦校验，长按加减连续调整。",error:"空值请用 null，0 是有效数字。",props:[{key:"modelValue",required:!0,type:"number | null"},{key:"label",required:!0,type:"string"},{key:"step",required:!1,type:"number"},{key:"precision",required:!1,type:"number"},{key:"min",required:!1,type:"number"},{key:"max",required:!1,type:"number"},{key:"disabled",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[value: number | null]"}],slots:[],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnInputNumber label="人数" v-model="value" :min="0" :max="10" />
  </view>
</template>
<script setup lang="ts">
import { ref } from "vue"
import HnInputNumber from "@vunojs/uni/HnInputNumber.vue"
defineProps<{ dark?: boolean }>()

const value=ref<number|null>(0)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnTextarea",title:"多行输入",group:"表单",platform:"默认不限长度，计数按 UTF-16 单元。微信使用宿主自适应高度。",error:"输入法合成期间不要在父级重写内容。",props:[{key:"modelValue",required:!0,type:"string"},{key:"label",required:!0,type:"string"},{key:"limit",required:!1,type:"number"},{key:"disabled",required:!1,type:"boolean"},{key:"autoHeight",required:!1,type:"boolean"},{key:"placeholder",required:!1,type:"string"}],events:[{key:"update:modelValue",required:!0,type:"[text: string]"}],slots:[],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnTextarea label="描述" v-model="value" :limit="120" auto-height />
  </view>
</template>
<script setup lang="ts">
import { ref } from "vue"
import HnTextarea from "@vunojs/uni/HnTextarea.vue"
defineProps<{ dark?: boolean }>()

const value=ref('')
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnRating",title:"评分",group:"表单",platform:"默认整星。半星模式重复点击同一颗星可选整星，浏览器支持左右键。",error:"只读时不能清除。",props:[{key:"modelValue",required:!0,type:"number"},{key:"label",required:!0,type:"string"},{key:"half",required:!1,type:"boolean"},{key:"readonly",required:!1,type:"boolean"},{key:"clearable",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[n: number]"}],slots:[],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnRating label="体验" v-model="value" half clearable />
  </view>
</template>
<script setup lang="ts">
import { ref } from "vue"
import HnRating from "@vunojs/uni/HnRating.vue"
defineProps<{ dark?: boolean }>()

const value=ref(3.5)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnSegmented",title:"分段控制器",group:"表单",platform:"浏览器支持左右键和首尾键，小屏横向滚动。",error:"选项名必须唯一。",props:[{key:"modelValue",required:!0,type:"string"},{key:"options",required:!0,type:"string[]"},{key:"disabled",required:!1,type:"string[]"},{key:"label",required:!0,type:"string"}],events:[{key:"update:modelValue",required:!0,type:"[item: string]"}],slots:[],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnSegmented label="视图" v-model="value" :options="['列表','看板','日历']" />
  </view>
</template>
<script setup lang="ts">
import { ref } from "vue"
import HnSegmented from "@vunojs/uni/HnSegmented.vue"
defineProps<{ dark?: boolean }>()

const value=ref("列表")
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnTimePicker",title:"时间选择",group:"日期",platform:"默认 HH:mm，seconds 开启秒，步长作用于分钟。",error:"边界与值必须使用相同精度，清空返回空字符串。",props:[{key:"modelValue",required:!0,type:"string"},{key:"label",required:!0,type:"string"},{key:"min",required:!1,type:"string"},{key:"max",required:!1,type:"string"},{key:"step",required:!1,type:"number"},{key:"seconds",required:!1,type:"boolean"},{key:"disabled",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[time: string]"}],slots:[],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnTimePicker label="开始时间" v-model="value" :step="15" min="09:00" max="18:00" />
  </view>
</template>
<script setup lang="ts">
import { ref } from "vue"
import HnTimePicker from "@vunojs/uni/HnTimePicker.vue"
defineProps<{ dark?: boolean }>()

const value=ref("09:30")
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 320px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnCalendar",title:"日历",group:"日期",platform:"周一为首日，传 YYYY-MM-DD，支持 mark 插槽。",error:"不传时间戳，边界请传合法日期。",props:[{key:"modelValue",required:!0,type:"string"},{key:"min",required:!1,type:"string"},{key:"max",required:!1,type:"string"},{key:"marks",required:!1,type:"string[]"},{key:"disabled",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[date: string]"}],slots:["mark"],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnCalendar v-model="value" :marks="['2028-02-29']" />
  </view>
</template>
<script setup lang="ts">
import { ref } from "vue"
import HnCalendar from "@vunojs/uni/HnCalendar.vue"
defineProps<{ dark?: boolean }>()

const value=ref("2028-02-29")
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnYearMonthPicker",title:"年月选择",group:"日期",platform:"使用本地年月，范围含起止月份。",error:"值必须是 YYYY-MM，月份补零。",props:[{key:"modelValue",required:!0,type:"string"},{key:"min",required:!1,type:"string"},{key:"max",required:!1,type:"string"},{key:"disabled",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[month: string]"}],slots:[],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnYearMonthPicker v-model="value" min="2027-08" max="2029-09" />
  </view>
</template>
<script setup lang="ts">
import { ref } from "vue"
import HnYearMonthPicker from "@vunojs/uni/HnYearMonthPicker.vue"
defineProps<{ dark?: boolean }>()

const value=ref("2028-02")
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnTree",title:"树形控件",group:"数据展示",platform:"展开使用按钮或左右键，默认多选并向已加载叶子级联。",error:"节点键必须全树唯一，加载失败可重试。",props:[{key:"nodes",required:!0,type:"TreeNode[]"},{key:"modelValue",required:!0,type:"string[]"},{key:"load",required:!1,type:"Loader"},{key:"query",required:!1,type:"string"},{key:"single",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[keys: string[]]"}],slots:[],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnTree v-model="keys" :nodes="[{key:'a',label:'设计',children:[{key:'b',label:'视觉'},{key:'c',label:'交互'}]}]" />
  </view>
</template>
<script setup lang="ts">
import { ref } from "vue"
import HnTree from "@vunojs/uni/HnTree.vue"
defineProps<{ dark?: boolean }>()

const keys=ref(['b'])
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnBadge",title:"徽标",group:"数据展示",platform:"默认上限 99，支持 dot。",error:"小圆点需配可读 label。",props:[{key:"value",required:!1,type:"number | string"},{key:"max",required:!1,type:"number"},{key:"dot",required:!1,type:"boolean"},{key:"label",required:!1,type:"string"}],events:[],slots:["default"],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnBadge :value="126"><text>未读消息</text></HnBadge>
  </view>
</template>
<script setup lang="ts">
import HnBadge from "@vunojs/uni/HnBadge.vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnAvatar",title:"头像",group:"数据展示",platform:"默认圆形 40px，图片失败显示首字或插槽。",error:"使用可信图片地址。",props:[{key:"src",required:!1,type:"string"},{key:"name",required:!0,type:"string"},{key:"size",required:!1,type:"number"},{key:"square",required:!1,type:"boolean"},{key:"stacked",required:!1,type:"boolean"}],events:[],slots:["default"],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnAvatar name="林青" :size="48" />
  </view>
</template>
<script setup lang="ts">
import HnAvatar from "@vunojs/uni/HnAvatar.vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnList",title:"列表",group:"数据展示",platform:"支持 loading、empty 与 more 插槽。",error:"请求中应传 loading 防止重复操作。",props:[{key:"items",required:!0,type:"{ key: string; title: string; description?: string }[]"},{key:"loading",required:!1,type:"boolean"},{key:"more",required:!1,type:"boolean"}],events:[{key:"more",required:!0,type:"[]"}],slots:["default","loading","empty","more"],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnList :items="items" :more="items.length<3" @more="items.push({key:String(items.length),title:'新任务'})" />
  </view>
</template>
<script setup lang="ts">
import { ref } from "vue"
import HnList from "@vunojs/uni/HnList.vue"
defineProps<{ dark?: boolean }>()

const items=ref([{key:'0',title:'验收项目'}])
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnDescriptions",title:"描述列表",group:"数据展示",platform:"默认两列，移动端一列。",error:"空值使用占位，0 保留显示。",props:[{key:"items",required:!0,type:"{ label: string; value?: string | number | null; span?: number }[]"},{key:"columns",required:!1,type:"number"},{key:"placeholder",required:!1,type:"string"}],events:[],slots:[],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnDescriptions :items="[{label:'负责人',value:'陈明'},{label:'任务数',value:0},{label:'备注',span:2}]" />
  </view>
</template>
<script setup lang="ts">
import HnDescriptions from "@vunojs/uni/HnDescriptions.vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnStatistic",title:"统计数值",group:"数据展示",platform:"默认精度 0，趋势按百分数输入；非有限数字显示 —，趋势隐藏。",error:"请传有限数字。",props:[{key:"label",required:!0,type:"string"},{key:"value",required:!0,type:"number"},{key:"precision",required:!1,type:"number"},{key:"trend",required:!1,type:"number"},{key:"description",required:!1,type:"string"}],events:[],slots:[],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnStatistic label="本月访问量" :value="13268" :trend="12.5" />
  </view>
</template>
<script setup lang="ts">
import HnStatistic from "@vunojs/uni/HnStatistic.vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnTimeline",title:"时间线",group:"数据展示",platform:"时间文本由宿主格式化。",error:"请按展示顺序传入节点。",props:[{key:"items",required:!0,type:"{ key: string; title: string; time: string; status?: string }[]"}],events:[],slots:["default"],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnTimeline :items="[{key:'1',time:'09:00',title:'提交申请'},{key:'2',time:'10:30',title:'完成审核',status:'通过'}]" />
  </view>
</template>
<script setup lang="ts">
import HnTimeline from "@vunojs/uni/HnTimeline.vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnCollapse",title:"折叠面板",group:"数据展示",platform:"默认多开并保留内容，按钮可用回车切换。",error:"destroy 模式会销毁内部状态。",props:[{key:"modelValue",required:!0,type:"string[]"},{key:"items",required:!0,type:"{ key: string; title: string; content?: string; disabled?: boolean }[]"},{key:"accordion",required:!1,type:"boolean"},{key:"destroy",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[keys: string[]]"}],slots:["title","default"],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnCollapse v-model="keys" :items="[{key:'a',title:'支持平台',content:'Vue 3、H5、微信小程序'}]" />
  </view>
</template>
<script setup lang="ts">
import { ref } from "vue"
import HnCollapse from "@vunojs/uni/HnCollapse.vue"
defineProps<{ dark?: boolean }>()

const keys=ref<string[]>([])
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnProgress",title:"进度条",group:"数据展示",platform:"支持 circle；不传 value 或非有限数字按忙碌（不确定）显示。",error:"数值使用 0 至 100。",props:[{key:"value",required:!1,type:"number"},{key:"label",required:!0,type:"string"},{key:"circle",required:!1,type:"boolean"},{key:"threshold",required:!1,type:"number"}],events:[],slots:[],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnProgress label="完成进度" :value="75" :threshold="70" />
  </view>
</template>
<script setup lang="ts">
import HnProgress from "@vunojs/uni/HnProgress.vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnVirtualList",title:"虚拟列表",group:"数据展示",platform:"默认固定行高 44px；index 变化即定位，重复定位同一值调用 scrollTo(index)。more 触底加载，离开底部或数据更新后可重试，不足一屏时挂载/更新后自动触发。",error:"不支持变高内容。",props:[{key:"items",required:!0,type:"{ key: string; label: string }[]"},{key:"height",required:!1,type:"number"},{key:"rowHeight",required:!1,type:"number"},{key:"index",required:!1,type:"number"},{key:"more",required:!1,type:"boolean"}],events:[{key:"more",required:!0,type:"[]"}],slots:["default"],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnVirtualList :items="items" :height="176" />
  </view>
</template>
<script setup lang="ts">
import { ref } from "vue"
import HnVirtualList from "@vunojs/uni/HnVirtualList.vue"
defineProps<{ dark?: boolean }>()

const items=Array.from({length:1000},(_,i)=>({key:String(i),label:"项目 "+(i+1)}))
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnImage",title:"图片",group:"数据展示",platform:"无地址或加载失败时显示占位，preview 发出预览事件。",error:"宿主负责鉴权和临时地址回收。",props:[{key:"src",required:!0,type:"string"},{key:"alt",required:!0,type:"string"},{key:"ratio",required:!1,type:"number"},{key:"preview",required:!1,type:"boolean"},{key:"lazy",required:!1,type:"boolean"}],events:[{key:"preview",required:!0,type:"[src: string]"}],slots:["placeholder"],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnImage :src="cover" alt="湖畔日出" :ratio="2" />
    <text>图片加载失败时</text>
    <HnImage src="" alt="缺失的封面" :ratio="4" />
  </view>
</template>
<script setup lang="ts">
import { ref } from "vue"
import HnImage from "@vunojs/uni/HnImage.vue"
defineProps<{ dark?: boolean }>()

const cover=ref("data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 300"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#8dcaff"/><stop offset="1" stop-color="#ffedce"/></linearGradient></defs><path fill="url(#sky)" d="M0 0h600v300H0z"/><circle cx="390" cy="124" r="54" fill="#fff6da"/><path fill="#78a5cc" d="M0 140L90 99 240 150 300 118 470 160 600 110V300H0z"/><path fill="#396b9a" d="M0 180L124 120 360 200 600 132V300H0z"/><path fill="#82bdce" d="M0 192H600V300H0z"/><path fill="#214975" d="M0 165L210 242 0 290ZM600 150L340 260 600 300Z"/></svg>'))
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnNotification",title:"通知",group:"反馈",platform:"默认 4500ms，同键保留最后一条。",error:"宿主收到 close 必须移除对应键。",props:[{key:"items",required:!0,type:'{ key: string; title: string; message: string; kind?: "success" | "error" | "info"; duration?: number; }[]'}],events:[{key:"close",required:!0,type:"[key: string]"}],slots:[],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnButton label="显示通知" @click="showNotice" />
    <text>通知队列 · {{ items.length }}</text>
    <HnNotification :items="items" @close="items=items.filter(x=>x.key!==$event)" />
  </view>
</template>
<script setup lang="ts">
import { ref } from "vue"
import HnButton from "@vunojs/uni/HnButton.vue"
import HnNotification from "@vunojs/uni/HnNotification.vue"
defineProps<{ dark?: boolean }>()

const notice = {key:'done', title:'保存完成', message:'草稿已保留', duration:5000}
const items = ref([notice])
function showNotice(){ items.value = [{ ...notice }] }
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnDrawer",title:"抽屉",group:"反馈",platform:"默认右侧，可用 left 或 bottom。浏览器 Esc 关闭。",error:"请回写开关状态。",props:[{key:"modelValue",required:!0,type:"boolean"},{key:"title",required:!0,type:"string"},{key:"side",required:!1,type:'"left" | "right" | "bottom"'}],events:[{key:"update:modelValue",required:!0,type:"[value: boolean]"},{key:"cancel",required:!0,type:"[]"}],slots:["default"],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnButton label="打开抽屉" @click="start" />
    <text>负责人 · {{ owner }}</text>
    <HnDrawer title="筛选项目" v-model="open">
      <HnRadio label="负责人" :options="people" v-model="draft" />
      <HnButton primary label="应用筛选" @click="apply" />
    </HnDrawer>
  </view>
</template>
<script setup lang="ts">
import { ref } from "vue"
import HnButton from "@vunojs/uni/HnButton.vue"
import HnDrawer from "@vunojs/uni/HnDrawer.vue"
import HnRadio from "@vunojs/uni/HnRadio.vue"
defineProps<{ dark?: boolean }>()

const open = ref(false)
const people = ['全部成员', '林晓', '陈雨']
const owner = ref(people[0])
const draft = ref(owner.value)
function start(){ draft.value=owner.value; open.value=true }
function apply(){ owner.value=draft.value; open.value=false }
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnPopconfirm",title:"气泡确认",group:"反馈",platform:"确认函数等待 Promise，失败可重试。",error:"危险操作需在服务端复验。",props:[{key:"label",required:!0,type:"string"},{key:"message",required:!0,type:"string"},{key:"danger",required:!1,type:"boolean"},{key:"confirm",required:!1,type:"() => Promise<void>"}],events:[{key:"confirmed",required:!0,type:"[]"}],slots:[],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnPopconfirm label="删除草稿" message="确认删除？" danger @confirmed="removed=true" />
  </view>
</template>
<script setup lang="ts">
import { ref } from "vue"
import HnPopconfirm from "@vunojs/uni/HnPopconfirm.vue"
defineProps<{ dark?: boolean }>()

const removed=ref(false)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnAlert",title:"提示条",group:"反馈",platform:"默认常驻，closable 可关闭。",error:"错误级别传 error。",props:[{key:"title",required:!0,type:"string"},{key:"message",required:!1,type:"string"},{key:"kind",required:!1,type:'"error" | "success" | "info"'},{key:"closable",required:!1,type:"boolean"}],events:[{key:"close",required:!0,type:"[]"}],slots:["default"],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnAlert title="同步提醒" message="离线时只保留本地草稿。" closable />
  </view>
</template>
<script setup lang="ts">
import HnAlert from "@vunojs/uni/HnAlert.vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnResult",title:"结果页",group:"反馈",platform:"宿主处理 action 和 secondary。",error:"状态需要匹配真实结果。",props:[{key:"title",required:!0,type:"string"},{key:"description",required:!1,type:"string"},{key:"status",required:!0,type:'"success" | "error" | "forbidden"'},{key:"action",required:!0,type:"string"},{key:"secondary",required:!1,type:"string"}],events:[{key:"action",required:!0,type:"[]"},{key:"secondary",required:!0,type:"[]"}],slots:[],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnResult title="无法读取" status="error" action="重试" @action="tries++" />
    <text>尝试 {{tries}} 次</text>
    <HnDivider :gap="4" />
  </view>
</template>
<script setup lang="ts">
import { ref } from "vue"
import HnResult from "@vunojs/uni/HnResult.vue"
import HnDivider from "@vunojs/uni/HnDivider.vue"
defineProps<{ dark?: boolean }>()

const tries=ref(0)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnTooltip",title:"文字提示",group:"反馈",platform:"浏览器悬停或聚焦，触屏点击。",error:"不要将关键提示只放在气泡中。",props:[{key:"label",required:!0,type:"string"},{key:"content",required:!0,type:"string"}],events:[],slots:[],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnTooltip label="保留时长" content="默认保留最近七天的操作记录。" />
  </view>
</template>
<script setup lang="ts">
import HnTooltip from "@vunojs/uni/HnTooltip.vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnPopover",title:"气泡卡片",group:"反馈",platform:"默认点击触发，浏览器可选 hover。",error:"不要把气泡用作模态确认。",props:[{key:"label",required:!0,type:"string"},{key:"hover",required:!1,type:"boolean"}],events:[],slots:["default"],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnPopover label="查看详情">本周计划完成三次交付。</HnPopover>
  </view>
</template>
<script setup lang="ts">
import HnPopover from "@vunojs/uni/HnPopover.vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnTour",title:"引导",group:"反馈",platform:"target 为元素 ID，打开期间随滚动/缩放重算高亮；微信或缺少目标时显示步骤卡。打开时重置进度，不随 steps 引用变化。",error:"不要将引导作为必经流程。",props:[{key:"modelValue",required:!0,type:"boolean"},{key:"steps",required:!0,type:"{ title: string; message: string; target?: string }[]"}],events:[{key:"update:modelValue",required:!0,type:"[open: boolean]"},{key:"finish",required:!0,type:"[complete: boolean]"}],slots:[],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnButton label="开始引导" @click="open=true" />
    <HnTour v-model="open" :steps="[{title:'创建项目',message:'填写名称'},{title:'完成',message:'保存草稿'}]" />
  </view>
</template>
<script setup lang="ts">
import { ref } from "vue"
import HnButton from "@vunojs/uni/HnButton.vue"
import HnTour from "@vunojs/uni/HnTour.vue"
defineProps<{ dark?: boolean }>()

const open=ref(false)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnMenu",title:"菜单",group:"导航",platform:"默认纵向，group 分组可折叠。",error:"选中键由宿主控制。",props:[{key:"modelValue",required:!0,type:"string"},{key:"items",required:!0,type:"{ key: string; label: string; group?: string; disabled?: boolean }[]"},{key:"horizontal",required:!1,type:"boolean"},{key:"collapsed",required:!1,type:"boolean"},{key:"label",required:!1,type:"string"}],events:[{key:"update:modelValue",required:!0,type:"[key: string]"}],slots:[],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnMenu v-model="active" :items="items" />
  </view>
</template>
<script setup lang="ts">
import { ref } from "vue"
import HnMenu from "@vunojs/uni/HnMenu.vue"
defineProps<{ dark?: boolean }>()

const items=[{key:"a",label:"项目"},{key:"b",label:"成员"}];const active=ref("a")
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 320px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnTabs",title:"标签页",group:"导航",platform:"默认仅挂载当前项，keep 保留访问过的内容；modelValue 无匹配项时首项仍可 Tab 聚焦。",error:"不同组件实例提供唯一 id。",props:[{key:"modelValue",required:!0,type:"string"},{key:"items",required:!0,type:"{ key: string; label: string; closable?: boolean }[]"},{key:"keep",required:!1,type:"boolean"},{key:"id",required:!0,type:"string"}],events:[{key:"update:modelValue",required:!0,type:"[key: string]"},{key:"close",required:!0,type:"[key: string]"}],slots:["default"],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnTabs id="sample" v-model="active" :items="items" keep />
  </view>
</template>
<script setup lang="ts">
import { ref } from "vue"
import HnTabs from "@vunojs/uni/HnTabs.vue"
defineProps<{ dark?: boolean }>()

const items=[{key:"a",label:"项目"},{key:"b",label:"成员"}];const active=ref("a")
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnBreadcrumb",title:"面包屑",group:"导航",platform:"默认超过五层折叠，末项为当前页；items 或 max 变化时恢复折叠。",error:"宿主监听 select 处理导航。",props:[{key:"items",required:!0,type:"string[]"},{key:"max",required:!1,type:"number"}],events:[{key:"select",required:!0,type:"[index: number]"}],slots:[],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnBreadcrumb :items="['首页','项目','成员','详情']" :max="3" @select="index=$event" />
  </view>
</template>
<script setup lang="ts">
import { ref } from "vue"
import HnBreadcrumb from "@vunojs/uni/HnBreadcrumb.vue"
defineProps<{ dark?: boolean }>()

const index=ref(0)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnSteps",title:"步骤条",group:"导航",platform:"从 0 开始，默认只读。",error:"clickable 只允许回到之前步骤或当前步骤。",props:[{key:"items",required:!0,type:"string[]"},{key:"current",required:!0,type:"number"},{key:"error",required:!1,type:"boolean"},{key:"vertical",required:!1,type:"boolean"},{key:"clickable",required:!1,type:"boolean"}],events:[{key:"select",required:!0,type:"[index: number]"}],slots:[],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnSteps :items="['填写','确认','完成']" :current="1" />
  </view>
</template>
<script setup lang="ts">
import HnSteps from "@vunojs/uni/HnSteps.vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnAnchor",title:"锚点",group:"导航",platform:"浏览器按 ID 定位，微信监听 select 并由页面滚动。",error:"目标缺失触发 missing。",props:[{key:"items",required:!0,type:"{ id: string; label: string }[]"},{key:"current",required:!1,type:"string"}],events:[{key:"select",required:!0,type:"[id: string]"},{key:"missing",required:!0,type:"[id: string]"}],slots:[],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnAnchor :items="[{id:'overview',label:'概览'}]" />
    <view id="overview">项目概览</view>
    <HnDivider :gap="4" />
  </view>
</template>
<script setup lang="ts">
import HnAnchor from "@vunojs/uni/HnAnchor.vue"
import HnDivider from "@vunojs/uni/HnDivider.vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnDropdown",title:"下拉菜单",group:"导航",platform:"浏览器方向键切换，Esc 关闭。",error:"传稳定键，禁用操作用 disabled。",props:[{key:"label",required:!0,type:"string"},{key:"items",required:!0,type:"{ key: string; label: string; disabled?: boolean; danger?: boolean }[]"}],events:[{key:"select",required:!0,type:"[key: string]"}],slots:[],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnDropdown label="选择页面" :items="items" @select="active=$event" />
  </view>
</template>
<script setup lang="ts">
import { ref } from "vue"
import HnDropdown from "@vunojs/uni/HnDropdown.vue"
defineProps<{ dark?: boolean }>()

const items=[{key:"a",label:"项目"},{key:"b",label:"成员"}];const active=ref("")
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnBackTop",title:"回到顶部",group:"导航",platform:"默认阈值 320，微信传 scrollTop 并处理 back。",error:"target 传容器 ID。",props:[{key:"threshold",required:!1,type:"number"},{key:"target",required:!1,type:"string"},{key:"scrollTop",required:!1,type:"number"},{key:"instant",required:!1,type:"boolean"}],events:[{key:"back",required:!0,type:"[]"}],slots:[],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <text>滚动后点击右下角按钮</text>
    <HnBackTop :threshold="0" instant />
  </view>
</template>
<script setup lang="ts">
import HnBackTop from "@vunojs/uni/HnBackTop.vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnPageHeader",title:"页头",group:"导航",platform:"actions 插槽可放操作。",error:"返回动作由宿主实现。",props:[{key:"title",required:!0,type:"string"},{key:"description",required:!1,type:"string"},{key:"back",required:!1,type:"boolean"}],events:[{key:"back",required:!0,type:"[]"}],slots:["actions"],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnPageHeader title="项目管理" description="本周交付" back @back="count++" />
  </view>
</template>
<script setup lang="ts">
import { ref } from "vue"
import HnPageHeader from "@vunojs/uni/HnPageHeader.vue"
defineProps<{ dark?: boolean }>()

const count=ref(0)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnCascader",title:"级联选择",group:"高级表单",platform:"以键数组返回完整路径，支持懒加载。",error:"搜索只包含已加载节点。",props:[{key:"nodes",required:!0,type:"TreeNode[]"},{key:"modelValue",required:!0,type:"string[]"},{key:"load",required:!1,type:"Loader"},{key:"label",required:!0,type:"string"}],events:[{key:"update:modelValue",required:!0,type:"[path: string[]]"}],slots:[],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnCascader v-model="path" :nodes="nodes" label="地区" />
  </view>
</template>
<script setup lang="ts">
import { ref } from "vue"
import HnCascader from "@vunojs/uni/HnCascader.vue"
defineProps<{ dark?: boolean }>()

const nodes=[{key:'east',label:'华东',children:[{key:'sh',label:'上海'}]}];const path=ref<string[]>([])
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnTreeSelect",title:"树形选择",group:"高级表单",platform:"默认单选，多选按叶子键级联。",error:"单选同样以数组回写。",props:[{key:"nodes",required:!0,type:"TreeNode[]"},{key:"modelValue",required:!0,type:"string[]"},{key:"multiple",required:!1,type:"boolean"},{key:"label",required:!0,type:"string"},{key:"load",required:!1,type:"Loader"}],events:[{key:"update:modelValue",required:!0,type:"[keys: string[]]"}],slots:[],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnTreeSelect v-model="keys" :nodes="nodes" multiple label="范围" />
  </view>
</template>
<script setup lang="ts">
import { ref } from "vue"
import HnTreeSelect from "@vunojs/uni/HnTreeSelect.vue"
defineProps<{ dark?: boolean }>()

const nodes=[{key:'east',label:'华东',children:[{key:'sh',label:'上海'}]}];const keys=ref<string[]>([])
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnSearchSelect",title:"搜索选择",group:"高级表单",platform:"默认防抖 250ms，保留最新响应。",error:"样例使用内存数据，真实请求通过第二参数登记取消。",props:[{key:"modelValue",required:!0,type:"string"},{key:"label",required:!0,type:"string"},{key:"search",required:!0,type:"(query: string, cancel: (fn: () => void) => void) => Promise<string[]>"},{key:"delay",required:!1,type:"number"}],events:[{key:"update:modelValue",required:!0,type:"[value: string]"}],slots:[],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnSearchSelect v-model="value" :search="search" label="城市" />
  </view>
</template>
<script setup lang="ts">
import { ref } from "vue"
import HnSearchSelect from "@vunojs/uni/HnSearchSelect.vue"
defineProps<{ dark?: boolean }>()

const value=ref('');const search=async(q:string)=>['长沙','上海','北京'].filter(x=>x.includes(q))
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnDynamicForm",title:"动态表单",group:"高级表单",platform:"支持文本字段、条件和分组，editable 可上移、移除、触发添加。",error:"动态增删由宿主回写 fields。",props:[{key:"fields",required:!0,type:"FieldSpec[]"},{key:"modelValue",required:!0,type:"RecordValues"},{key:"editable",required:!1,type:"boolean"},{key:"disabled",required:!1,type:"boolean"},{key:"showErrors",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[data: RecordValues]"},{key:"update:fields",required:!0,type:"[fields: FieldSpec[]]"},{key:"add",required:!0,type:"[]"}],slots:[],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnDynamicForm v-model="values" :fields="fields" show-errors />
  </view>
</template>
<script setup lang="ts">
import { ref } from "vue"
import HnDynamicForm from "@vunojs/uni/HnDynamicForm.vue"
defineProps<{ dark?: boolean }>()

const fields=[{key:'name',label:'项目名称',required:true},{key:'owner',label:'负责人'}];const values=ref<Record<string,string>>({})
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnTransfer",title:"穿梭框",group:"高级表单",platform:"支持筛选，移动当前筛选内已选项。",error:"项目文本必须唯一。",props:[{key:"items",required:!0,type:"string[]"},{key:"modelValue",required:!0,type:"string[]"},{key:"disabled",required:!1,type:"string[]"}],events:[{key:"update:modelValue",required:!0,type:"[keys: string[]]"}],slots:[],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnTransfer v-model="keys" :items="['设计','研发','测试']" />
  </view>
</template>
<script setup lang="ts">
import { ref } from "vue"
import HnTransfer from "@vunojs/uni/HnTransfer.vue"
defineProps<{ dark?: boolean }>()

const keys=ref(['设计'])
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnProTable",title:"高级表格",group:"高级业务",platform:"默认每页十条，跨页保留选择，查询重置选择。",error:"示例使用内存数据，批量操作需宿主授权。",props:[{key:"label",required:!0,type:"string"},{key:"columns",required:!0,type:"{ key: string; label: string }[]"},{key:"request",required:!0,type:"( params: { page: number; size: number; query: string }, cancel: (fn: () => void) => void, ) => Promise<{ rows: Row[]; total: number }>"},{key:"pageSize",required:!1,type:"number"}],events:[{key:"batch",required:!0,type:"[keys: string[]]"},{key:"select",required:!0,type:"[key: string]"}],slots:["actions"],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnProTable label="项目" :columns="[{key:'name',label:'项目名称'}]" :request="request" />
  </view>
</template>
<script setup lang="ts">
import { ref } from "vue"
import HnProTable from "@vunojs/uni/HnProTable.vue"
defineProps<{ dark?: boolean }>()

const request=async({query}:{query:string})=>{const rows=[{id:'a',name:'周报'}].filter(x=>x.name.includes(query));return {rows,total:rows.length}}
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnProForm",title:"高级表单",group:"高级业务",platform:"读取和保存由宿主提供，保存后回读。",error:"模拟数据刷新后丢失。",props:[{key:"fields",required:!0,type:"FieldSpec[]"},{key:"read",required:!0,type:"() => Promise<RecordValues>"},{key:"save",required:!0,type:"(data: RecordValues) => Promise<void>"},{key:"validate",required:!1,type:"(data: RecordValues) => Promise<string>"}],events:[],slots:["default"],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnProForm :fields="fields" :read="read" :save="save" />
  </view>
</template>
<script setup lang="ts">
import { ref } from "vue"
import HnProForm from "@vunojs/uni/HnProForm.vue"
defineProps<{ dark?: boolean }>()

const fields=[{key:'name',label:'项目名称',required:true},{key:'owner',label:'负责人'}];let data:Record<string,string>={name:'周报'};const read=async()=>({...data});const save=async(v:Record<string,string>)=>{data={...v}}
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnUpload",title:"上传管理",group:"高级业务",platform:"串行队列，默认超时 60 秒，使用本地失败样本演示重试。",error:"未上传真实文件，服务端必须复验权限、类型和大小。",props:[{key:"choose",required:!0,type:"() => Promise<LocalFile[]>"},{key:"request",required:!0,type:"( file: LocalFile, progress: (n: number) => void, cancel: (fn: () => void) => void, ) => Promise<void>"},{key:"accept",required:!1,type:"string[]"},{key:"maxSize",required:!1,type:"number"}],events:[{key:"preview",required:!0,type:"[file: LocalFile]"},{key:"success",required:!0,type:"[file: LocalFile]"}],slots:[],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnUpload :choose="choose" :request="request" :max-size="1024" />
  </view>
</template>
<script setup lang="ts">
import { ref } from "vue"
import HnUpload from "@vunojs/uni/HnUpload.vue"
defineProps<{ dark?: boolean }>()

const choose=async()=>[{name:'模拟文件.txt',size:12,type:'text/plain'}];const request=async()=>{throw new Error('演示失败')}
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnAuth",title:"权限控制",group:"高级业务",platform:"默认要求全部权限，any 表示任一。",error:"仅控制界面，服务端仍需鉴权。",props:[{key:"grants",required:!0,type:"string[]"},{key:"requires",required:!0,type:"string[]"},{key:"any",required:!1,type:"boolean"},{key:"disable",required:!1,type:"boolean"}],events:[],slots:["default","disabled","fallback"],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnAuth :grants="['read']" :requires="['edit']"><text>编辑</text><template #fallback>仅可查看</template></HnAuth>
  </view>
</template>
<script setup lang="ts">
import HnAuth from "@vunojs/uni/HnAuth.vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnSearchForm",title:"搜索表单",group:"高级业务",platform:"默认显示两个字段，支持自定义序列化。",error:"查询由宿主执行。",props:[{key:"fields",required:!0,type:"FieldSpec[]"},{key:"initial",required:!1,type:"RecordValues"},{key:"limit",required:!1,type:"number"},{key:"serialize",required:!1,type:"(data: RecordValues) => RecordValues"}],events:[{key:"search",required:!0,type:"[data: RecordValues]"},{key:"reset",required:!0,type:"[data: RecordValues]"}],slots:[],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnSearchForm :fields="fields" @search="query=$event" />
  </view>
</template>
<script setup lang="ts">
import { ref } from "vue"
import HnSearchForm from "@vunojs/uni/HnSearchForm.vue"
defineProps<{ dark?: boolean }>()

const fields=[{key:'name',label:'项目名称',required:true},{key:'owner',label:'负责人'}];const query=ref<Record<string,string>>({})
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; max-width: 480px; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnTabBar",title:"底部导航",group:"移动端",platform:"默认固定到底部并预留安全区，inline 用于文档预览。",error:"避免和微信原生 tabBar 重叠。",props:[{key:"items",required:!0,type:"{ key: string; label: string; badge?: number }[]"},{key:"modelValue",required:!0,type:"string"},{key:"inline",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[key: string]"}],slots:[],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnTabBar v-model="active" inline :items="[{key:'a',label:'首页'},{key:'b',label:'消息',badge:3},{key:'c',label:'我的'}]" />
  </view>
</template>
<script setup lang="ts">
import { ref } from "vue"
import HnTabBar from "@vunojs/uni/HnTabBar.vue"
defineProps<{ dark?: boolean }>()

const active=ref('a')
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnActionSheet",title:"操作面板",group:"移动端",platform:"底部弹出，选项按 label 返回。",error:"危险操作应二次确认。",props:[{key:"modelValue",required:!0,type:"boolean"},{key:"title",required:!0,type:"string"},{key:"items",required:!0,type:"{ label: string; danger?: boolean; disabled?: boolean }[]"}],events:[{key:"update:modelValue",required:!0,type:"[value: boolean]"},{key:"select",required:!0,type:"[label: string]"},{key:"cancel",required:!0,type:"[]"}],slots:[],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnButton label="展开操作" @click="open=true" />
    <HnActionSheet v-model="open" title="项目操作" :items="[{label:'分享'},{label:'删除',danger:true}]" />
  </view>
</template>
<script setup lang="ts">
import { ref } from "vue"
import HnButton from "@vunojs/uni/HnButton.vue"
import HnActionSheet from "@vunojs/uni/HnActionSheet.vue"
defineProps<{ dark?: boolean }>()

const open=ref(false)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnSwiper",title:"轮播",group:"移动端",platform:"默认手动切换；interval 毫秒开启播放（最低 1000ms），非循环到末页自动暂停，数据或索引变化后恢复。",error:"索引从 0 开始。",props:[{key:"items",required:!0,type:"string[]"},{key:"modelValue",required:!0,type:"number"},{key:"loop",required:!1,type:"boolean"},{key:"interval",required:!1,type:"number"}],events:[{key:"update:modelValue",required:!0,type:"[index: number]"}],slots:["default"],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnSwiper v-model="index" :items="['春季计划','夏季计划','秋季计划']" loop />
  </view>
</template>
<script setup lang="ts">
import { ref } from "vue"
import HnSwiper from "@vunojs/uni/HnSwiper.vue"
defineProps<{ dark?: boolean }>()

const index=ref(0)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnPullRefresh",title:"下拉刷新",group:"移动端",platform:"默认下拉 64px，可点击刷新。",error:"绑定实际容器 scrollTop 避免滚动冲突。",props:[{key:"refresh",required:!0,type:"(cancel: (f: () => void) => void) => Promise<void>"},{key:"scrollTop",required:!1,type:"number"},{key:"threshold",required:!1,type:"number"}],events:[],slots:["default"],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnPullRefresh :refresh="refresh" />
  </view>
</template>
<script setup lang="ts">
import { ref } from "vue"
import HnPullRefresh from "@vunojs/uni/HnPullRefresh.vue"
defineProps<{ dark?: boolean }>()

const refresh=async()=>{await new Promise(resolve=>setTimeout(resolve,300))}
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnSwipeCell",title:"滑动操作",group:"移动端",platform:"横滑或点击操作，危险右按钮需再次确认。",error:"同组共用一个活动键。",props:[{key:"modelValue",required:!0,type:"string"},{key:"itemKey",required:!0,type:"string"},{key:"left",required:!1,type:"string"},{key:"right",required:!1,type:"string"},{key:"danger",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[key: string]"},{key:"action",required:!0,type:"[side: string]"}],slots:["default"],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnSwipeCell v-model="active" item-key="a" left="归档" right="删除" danger>收件箱</HnSwipeCell>
  </view>
</template>
<script setup lang="ts">
import { ref } from "vue"
import HnSwipeCell from "@vunojs/uni/HnSwipeCell.vue"
defineProps<{ dark?: boolean }>()

const active=ref('')
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnNavBar",title:"导航栏",group:"移动端",platform:"默认随内容滚动，fixed 预留顶部占位。",error:"宿主导航栏开启时请勿重复使用。",props:[{key:"title",required:!0,type:"string"},{key:"fixed",required:!1,type:"boolean"},{key:"back",required:!1,type:"boolean"}],events:[{key:"back",required:!0,type:"[]"}],slots:["actions"],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnNavBar title="项目" back @back="count++" />
  </view>
</template>
<script setup lang="ts">
import { ref } from "vue"
import HnNavBar from "@vunojs/uni/HnNavBar.vue"
defineProps<{ dark?: boolean }>()

const count=ref(0)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnNoticeBar",title:"公告栏",group:"移动端",platform:"默认静态，开启滚动后可暂停；关闭后收到新 message 会重新显示。",error:"关键信息还需提供固定入口。",props:[{key:"message",required:!0,type:"string"},{key:"scroll",required:!1,type:"boolean"},{key:"closable",required:!1,type:"boolean"}],events:[{key:"close",required:!0,type:"[]"}],slots:[],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnNoticeBar message="周五下午进行版本演示，请提前准备。" scroll closable />
  </view>
</template>
<script setup lang="ts">
import HnNoticeBar from "@vunojs/uni/HnNoticeBar.vue"
defineProps<{ dark?: boolean }>()
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnLoadMore",title:"加载更多",group:"移动端",platform:"支持加载、结束、重试状态。",error:"请求中切换到 loading。",props:[{key:"status",required:!0,type:'"ready" | "loading" | "end" | "error"'}],events:[{key:"load",required:!0,type:"[]"}],slots:[],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnLoadMore :status="end?'end':'ready'" @load="end=true" />
  </view>
</template>
<script setup lang="ts">
import { ref } from "vue"
import HnLoadMore from "@vunojs/uni/HnLoadMore.vue"
defineProps<{ dark?: boolean }>()

const end=ref(false)
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; gap: 12px; background: var(--hn-surface); }
</style>`},{name:"HnPicker",title:"滚轮选择",group:"移动端",platform:"滚动选择列，点选或按步进调整，确认才写回。",error:"每列标签唯一，禁用项不可提交。",props:[{key:"modelValue",required:!0,type:"string[]"},{key:"label",required:!0,type:"string"},{key:"columns",required:!0,type:"{ label: string; disabled?: boolean }[][]"},{key:"step",required:!1,type:"number"}],events:[{key:"update:modelValue",required:!0,type:"[values: string[]]"}],slots:[],code:`<template>
  <view class="hx-root demo-stack" :class="{ 'hx-dark': dark }">
    <HnPicker v-model="values" label="时段" :columns="[[{label:'上午'},{label:'下午'}],[{label:'整点'},{label:'半点'}]]" />
  </view>
</template>
<script setup lang="ts">
import { ref } from "vue"
import HnPicker from "@vunojs/uni/HnPicker.vue"
defineProps<{ dark?: boolean }>()

const values=ref(['上午','整点'])
<\/script>
<style scoped>
.demo-stack { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; background: var(--hn-surface); }
</style>`}],Te=e=>"/VunoJS/"+e.slice(1),Rt="1.0.0",nl="1.0.1-rc.3",os="https://github.com/2041996029/VunoJS",yo=os+"/releases/tag/v"+Rt,ns=[["/guide/","开发指南","快速开始"],["/components/","组件","组件总览"],["/design/","设计","设计与主题"],["/examples/","示例","页面模板"],["/changelog/","更新日志","更新日志"]],rt=Tu.map((e,t)=>{if(mo[t].name!==e.name)throw Error(e.name);const r=e.name.slice(2).replace(/([a-z])([A-Z])/g,"$1-$2").toLowerCase();return{...e,url:"/components/"+r+"/",uni:mo[t].code}}),Cu=[...new Set(rt.map(e=>e.group))],Su=Object.fromEntries([["/","Vuno前端框架 - Vue 3 跨端 UI 组件库"],...ns.map(([e,,t])=>[e,t+" · Vuno JS"]),...rt.map(e=>[e.url,e.title+" "+e.name+" · Vuno JS"])]),Sn=[["admin","管理后台","项目统计、团队分工、编辑与归档","panel"],["login","登录","验证码、表单校验与失败重试","key"],["dashboard","工作台","趋势、指标与明细联动","chart"],["detail","项目详情","状态、时间线与归档确认","list"],["settings","设置","偏好回填、保存和重置","slider"],["editor","编辑器","草稿恢复与封面预览","edit"]];function En(e,t){return(e.title+e.name+e.group+e.url+(e.keywords||"")).toLowerCase().includes(t.trim().toLowerCase())}const Eu={viewBox:"0 0 24 24",width:"20",height:"20",fill:"none",stroke:"currentColor","stroke-linejoin":"round","stroke-linecap":"round","stroke-width":"1.8","aria-hidden":"true"},Du={key:0,fill:"currentColor",stroke:"none",d:"M12 1a11 11 0 0 0-3.5 21.44c.55.1.75-.24.75-.53V20c-3.13.67-3.78-1.33-3.78-1.33-.5-1.3-1.24-1.65-1.24-1.65-1-.7.08-.69.08-.69 1.12.08 1.71 1.15 1.71 1.15.98 1.72 2.6 1.21 3.25.93.1-.74.39-1.22.71-1.5-2.5-.28-5.1-1.25-5.1-5.55 0-1.23.43-2.24 1.15-3.03-.11-.28-.5-1.43.11-3 0 0 .95-.31 3.1 1.15a10.7 10.7 0 0 1 5.62 0c2.15-1.46 3.09-1.15 3.09-1.15.62 1.57.23 2.72.12 3 .72.79 1.15 1.8 1.15 3.03 0 4.31-2.62 5.26-5.12 5.54.41.35.76 1.04.76 2.11v2.9c0 .3.2.64.77.53A11 11 0 0 0 12 1Z"},Mu=["d"],Ve={__name:"Icon",props:{name:String},setup(e){const t={search:"M16 16l5 5 M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0",moon:"M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z",sun:"M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0 M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5M20 4l-1.5 1.5M4 20l1.5-1.5M20 20l-1.5-1.5",arrow:"M4 12h16m-7-7 7 7-7 7",close:"M5 5l14 14M19 5 5 19",menu:"M3 5h18M3 12h18M3 19h18",grid:"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",copy:"M9 9h12v12H9zM15 6V3H3v12h3",code:"m7 6-6 6 6 6M17 6l6 6-6 6M14 3l-4 18",panel:"M2 4h20v16H2zM8 4v16",key:"M14 4a6 6 0 1 1-3 11l-6 6H2v-4l6-6a6 6 0 0 1 6-7 M16 8h.1",chart:"M4 20V9m8 11V3m8 17v-7",list:"M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5",slider:"M2 7h4m4 0h12M6 5h4v4H6zM2 17h12m4 0h4M14 15h4v4h-4z",edit:"M14 5l5 5M4 15 17 2l5 5L9 20l-6 1z",reset:"M3 4v6h6M3 10a9 9 0 1 1 2 8",phone:"M6 2h12v20H6zM11 19h2",desktop:"M2 3h20v14H2zM8 21h8m-4-4v4",next:"M9 5l7 7-7 7",check:"M4 12l5 5L20 6",external:"M8 5H4v15h15v-5M13 4h7v7M20 4 10 14"};return(r,s)=>(f(),y("svg",Eu,[e.name==="github"?(f(),y("path",Du)):(f(),y("path",{key:1,d:t[e.name]},null,8,Mu))]))}},Au=["disabled","aria-busy"],Kr=I({__name:"HnButton",props:{label:{},primary:{type:Boolean},disabled:{type:Boolean},loading:{type:Boolean}},emits:["click"],setup(e,{emit:t}){const r=e,s=t;function l(){!r.disabled&&!r.loading&&s("click")}return(o,n)=>(f(),y("button",{class:Z(["hx-btn",{"hx-primary":o.primary}]),disabled:o.disabled||o.loading,"aria-busy":o.loading,onClick:l,type:"button"},q(o.loading?"处理中…":o.label),11,Au))}});function Cr(e,t){const r=E(!1);de(()=>e.resetKey,()=>{r.value=!1});const s=U(()=>{const n=(t==null?void 0:t())||e.error;if(n)return n;const a=e.modelValue,i=Array.isArray(a)?!a.length:typeof a=="string"?!a.trim():a==null;return e.required&&r.value&&!e.disabled&&i?e.label+"不能为空":""}),l=U(()=>[e.label,e.required&&"必填",s.value||e.hint].filter(Boolean).join("，"));function o(){e.disabled||(r.value=!0)}return{message:s,description:l,touch:o}}const Vt=[];let Os=null,jr;function Lu(){var e,t;const r=document.documentElement,s=document.body,l=[];function o(v,k,m){const h=v.style.getPropertyValue(k),g=v.style.getPropertyPriority(k);l.push(()=>v.style.setProperty(k,h,g)),v.style.setProperty(k,m)}const n=r.clientWidth,a=getComputedStyle(r),i=a.overflowY==="auto"||a.overflowY==="scroll";innerWidth>n&&!((e=a.scrollbarGutter)!=null&&e.includes("stable"))&&o(r,"scrollbar-gutter","stable");const d=s.clientWidth,u=parseFloat(getComputedStyle(s).width);i&&o(r,"overflow-y","hidden"),o(s,"overflow-x","hidden"),o(s,"overflow-y","hidden"),i&&s.clientWidth>d&&!((t=getComputedStyle(s).scrollbarGutter)!=null&&t.includes("stable"))&&o(s,"scrollbar-gutter","stable"),s.clientWidth>d&&parseFloat(getComputedStyle(s).width)>u&&o(s,"max-width","calc(100% - "+(r.clientWidth-u)+"px)");const c=s.clientWidth-d;if(c>0){const v=parseFloat(getComputedStyle(s).paddingInlineEnd)||0;o(s,"padding-inline-end",v+c+"px")}return()=>l.reverse().forEach(v=>v())}function Ru(e,t,r){var s;const l=r&&typeof r=="object"&&"$el"in r?r.$el:r;if(!(l instanceof HTMLElement))return()=>{};const o=l,n=((s=o.closest(".hx-field"))==null?void 0:s.querySelector(".hx-trigger"))||(document.activeElement instanceof HTMLElement?document.activeElement:null);Vt.length||(jr=Lu(),Os=n),Vt.push(o);function a(){if(!n||e==="dialog"||e==="loading"||(o.style.removeProperty("left"),o.style.removeProperty("top"),o.style.removeProperty("width"),innerWidth<760))return;const v=n.getBoundingClientRect();e==="select"&&(o.style.width=v.width+"px"),o.style.left=Math.max(8,Math.min(v.left,innerWidth-o.offsetWidth-8))+"px";const k=v.bottom+6+o.offsetHeight<=innerHeight?v.bottom+6:v.top-o.offsetHeight-6;o.style.top=Math.max(8,Math.min(k,innerHeight-o.offsetHeight-8))+"px"}a(),window.addEventListener("resize",a);function i(){const v=[...o.querySelectorAll("button,uni-button,input,textarea,select,a[href],[tabindex]")].filter(k=>!k.matches(":disabled,[disabled],[tabindex='-1']")&&k.getClientRects().length);for(const k of v)k.tagName==="UNI-BUTTON"&&k.tabIndex<0&&(k.tabIndex=0);return v}function d(v){var k,m,h,g,$;if(Vt.at(-1)!==o||v.defaultPrevented||v.isComposing)return;const w=i(),x=w.findIndex(H=>H===document.activeElement);if(v.key==="Escape"){v.preventDefault(),t();return}if(!w.length){v.key==="Tab"&&v.preventDefault();return}if(v.key==="Tab"){v.preventDefault();const H=x<0?v.shiftKey?w.length-1:0:x+(v.shiftKey?-1:1);w[(H+w.length)%w.length].focus()}if((k=w[x])!=null&&k.matches("input,textarea")){e==="select"&&v.key==="ArrowDown"&&(v.preventDefault(),(m=w.find(H=>H.classList.contains("hx-option")))==null||m.focus());return}if(e!=="dialog"&&["ArrowDown","ArrowUp","ArrowLeft","ArrowRight"].includes(v.key)){v.preventDefault();const H=e==="date"&&((h=w[x])!=null&&h.classList.contains("hx-day"))?7:1,_={ArrowDown:H,ArrowUp:-H,ArrowLeft:-1,ArrowRight:1}[v.key]||0;(g=w[x+_])==null||g.focus()}(($=w[x])==null?void 0:$.tagName)==="UNI-BUTTON"&&["Enter"," "].includes(v.key)&&(v.preventDefault(),w[x].click())}const u=i();return(innerWidth>=760&&o.querySelector(".hx-search input,input.hx-search")||u.find(v=>v.classList.contains("hx-selected"))||u[0]||o).focus({preventScroll:!0}),document.addEventListener("keydown",d),()=>{document.removeEventListener("keydown",d),window.removeEventListener("resize",a);const v=Vt.indexOf(o);if(v<0)return;Vt.splice(v,1);const k=Vt.length?n:Os;Vt.length||(jr==null||jr(),jr=void 0,Os=null),v===Vt.length&&(k!=null&&k.isConnected)&&k.focus({preventScroll:!0})}}function vo(e,t,r){return Ru(e,t,r)}function at(e){return"detail"in e&&typeof e.detail=="object"&&e.detail?e.detail.value:"target"in e?e.target.value:""}const Bu={class:"hx-field"},Iu={class:"hx-label"},ju={key:0,class:"hx-required","aria-hidden":"true"},Ou=["aria-label","aria-invalid","value","placeholder","disabled","maxlength"],Fu={key:0,class:"hx-error",role:"alert"},Nu={key:1,class:"hx-hint"},Uu=p("span",{class:"hx-hint","aria-hidden":"true"}," ",-1),Dh=I({__name:"HnInput",props:{label:{},modelValue:{},disabled:{type:Boolean},required:{type:Boolean},resetKey:{},error:{},hint:{},placeholder:{},limit:{default:64}},emits:["update:modelValue"],setup(e,{emit:t}){const r=e,s=t,{message:l,description:o,touch:n}=Cr(r);function a(i){r.disabled||s("update:modelValue",at(i))}return(i,d)=>(f(),y("div",Bu,[p("span",Iu,[te(q(i.label),1),i.required?(f(),y("span",ju," *")):R("v-if",!0)]),p("input",{class:Z(["hx-control",{"hx-invalid":T(l)}]),"aria-label":T(o),"aria-invalid":!!T(l),value:i.modelValue,placeholder:i.placeholder,disabled:i.disabled,maxlength:i.limit,onInput:a,onBlur:d[0]||(d[0]=(...u)=>T(n)&&T(n)(...u))},null,42,Ou),T(l)?(f(),y("span",Fu,q(T(l)),1)):i.hint?(f(),y("span",Nu,q(i.hint),1)):i.required&&!i.disabled?(f(),y(z,{key:2},[R(" 失焦与下一控件的按下、松开可能交错，预留必填校验行避免点击目标位移。 "),Uu],2112)):R("v-if",!0)]))}});function xs(e,t,r){const s=E(null);let l;return et(()=>{t()&&!l&&(l=vo(e,r,s.value))}),de(t,o=>{l==null||l(),l=o?vo(e,r,s.value):void 0},{flush:"post"}),Ye(()=>l==null?void 0:l()),s}function or(e,t,r){let s=!1;function l(){!e()||s||r!=null&&r()||(s=!0,Ue(()=>{s=!1}),t())}return{pane:xs("dialog",e,l),dismiss:l}}const zu={class:"hx-field"},Ku={class:"hx-label"},Wu={key:0,class:"hx-required","aria-hidden":"true"},Gu=["aria-label","aria-invalid","aria-expanded","disabled"],Yu={class:"hx-value"},Ju=p("span",{class:"hx-chevron","aria-hidden":"true"},null,-1),Zu={key:0,class:"hx-error",role:"alert"},Xu={key:1,class:"hx-hint"},Qu=["aria-label"],ed={class:"hx-label"},td=["aria-label","value"],rd=["aria-pressed","onClick"],sd={key:0},ld={key:1,class:"hx-label hx-no-results",role:"status"},od=I({__name:"HnSelect",props:{label:{},modelValue:{},multiple:{type:Boolean},options:{},disabled:{type:Boolean},required:{type:Boolean},resetKey:{},error:{},hint:{},searchable:{type:Boolean}},emits:["update:modelValue"],setup(e,{emit:t}){const r=e,s=t,{message:l,description:o,touch:n}=Cr(r),a=E(!1),i=E(""),d=U(()=>{const g=i.value.trim().toLowerCase();return g&&r.searchable?r.options.filter($=>$.toLowerCase().includes(g)):r.options});function u(g){i.value=at(g)}function c(){a.value&&n(),i.value="",a.value=!1}de(()=>r.disabled,c);const v=xs("select",()=>a.value,c),k=U(()=>Array.isArray(r.modelValue)?r.modelValue.join("、"):r.modelValue);function m(g){return r.multiple&&Array.isArray(r.modelValue)?r.modelValue.includes(g):r.modelValue===g}function h(g){if(r.multiple&&!r.disabled){const $=Array.isArray(r.modelValue)?r.modelValue:[];s("update:modelValue",$.includes(g)?$.filter(w=>w!==g):[...$,g]);return}r.disabled||s("update:modelValue",g),c()}return(g,$)=>(f(),y("div",zu,[p("span",Ku,[te(q(g.label),1),g.required?(f(),y("span",Wu," *")):R("v-if",!0)]),p("button",{class:Z(["hx-control hx-trigger",{"hx-invalid":T(l)}]),"aria-label":T(o)+" "+g.modelValue,"aria-invalid":!!T(l),"aria-expanded":a.value,disabled:g.disabled,onClick:$[0]||($[0]=w=>a.value=!a.value),type:"button"},[p("span",Yu,q(k.value||"请选择"),1),Ju],10,Gu),T(l)?(f(),y("span",Zu,q(T(l)),1)):g.hint?(f(),y("span",Xu,q(g.hint),1)):R("v-if",!0),a.value?(f(),y("div",{key:2,class:"hx-shade hx-drop",onClick:c},[p("div",{ref_key:"pane",ref:v,class:"hx-pane hx-select-pane",role:"dialog","aria-label":g.label,onClick:$[1]||($[1]=Ge(()=>{},["stop"]))},[p("span",ed,q(g.label),1),g.searchable?(f(),y("input",{key:0,class:"hx-control hx-search","aria-label":"搜索"+g.label,placeholder:"搜索选项",value:i.value,onInput:u},null,40,td)):R("v-if",!0),(f(!0),y(z,null,Y(d.value,w=>(f(),y("button",{key:w,class:Z(["hx-option",{"hx-selected":m(w)}]),"aria-pressed":m(w),onClick:x=>h(w),type:"button"},[p("span",null,q(w),1),m(w)?(f(),y("span",sd,"✓")):R("v-if",!0)],10,rd))),128)),d.value.length?R("v-if",!0):(f(),y("span",ld,q(g.options.length?"没有匹配的选项":"暂无选项"),1)),p("button",{class:"hx-btn hx-cancel",onClick:c,type:"button"},q(g.multiple?"完成":"取消"),1)],8,Qu)])):R("v-if",!0)]))}}),_s=e=>e.toISOString().slice(0,10);function as(){const e=new Date;return _s(new Date(Date.UTC(e.getFullYear(),e.getMonth(),e.getDate())))}function kr(e){const t=new Date(e+"T00:00:00Z");return/^\d{4}-\d\d-\d\d$/.test(e)&&Number.isFinite(+t)&&_s(t)===e}function Dn(e,t){return _s(new Date(Date.UTC(+e.slice(0,4),+e.slice(5,7)-1+t,1))).slice(0,7)}function Mn(e,t,r){const s=+e.slice(5,7)-1,l=+e.slice(0,4),o=(new Date(Date.UTC(l,s,1)).getUTCDay()+6)%7;return Array.from({length:42},(n,a)=>{const i=new Date(Date.UTC(l,s,a-o+1)),d=_s(i);return{value:d,day:i.getUTCDate(),outside:!d.startsWith(e),disabled:d<t||d>r}})}const nd={class:"hx-field"},ad={class:"hx-label"},id={key:0,class:"hx-required","aria-hidden":"true"},ud=["disabled","aria-label","aria-invalid","aria-expanded"],dd={class:"hx-value"},cd=p("span",{class:"hx-calendar-icon"},null,-1),pd={key:0,class:"hx-error",role:"alert"},fd={key:1,class:"hx-hint"},md=["aria-label"],yd={class:"hx-line"},vd=["disabled"],hd=p("span",{class:"hx-chevron","aria-hidden":"true"},null,-1),kd=[hd],gd={class:"hx-heading"},bd=["disabled"],xd=p("span",{class:"hx-chevron","aria-hidden":"true"},null,-1),_d=[xd],qd={class:"hx-week"},Hd={class:"hx-days"},wd=["disabled","aria-label","aria-pressed","onClick"],$d={class:"hx-label hx-draft"},Vd={class:"hx-actions"},Pd=["disabled"],Td=I({__name:"HnDatePicker",props:{modelValue:{},label:{},range:{type:Boolean},disabled:{type:Boolean},required:{type:Boolean},resetKey:{},error:{},hint:{},min:{default:"1900-01-01"},max:{default:"2100-12-31"}},emits:["update:modelValue"],setup(e,{emit:t}){const r=e,s=t,l=["一","二","三","四","五","六","日"],o=E(!1),n=E(as().slice(0,7)),a=E([]),i=U(()=>!kr(r.min)||!kr(r.max)||r.min>r.max||r.min<"1900-01-01"||r.max>"2100-12-31"),d=U(()=>Mn(n.value,r.min,r.max)),u=U(()=>(Array.isArray(r.modelValue)?r.modelValue:[r.modelValue]).filter(P=>P!=null)),c=U(()=>u.value.join(" 至 ")||"选择日期"),v=P=>kr(P)&&P>=r.min&&P<=r.max,{message:k,description:m,touch:h}=Cr(r,()=>{if(i.value)return"日期边界无效";const P=r.modelValue;return P==null||P===""||!u.value.length?"":!!r.range!==Array.isArray(P)||u.value.length!==(r.range?2:1)||!u.value.every(v)?"日期格式无效或超出范围":r.range&&u.value[0]>u.value[1]?"开始日期不能晚于结束日期":""});function g(){o.value&&h(),o.value=!1}const $=xs("date",()=>o.value,g);de(()=>[r.modelValue,r.disabled,r.min,r.max,r.range],g);function w(){if(r.disabled||i.value)return;const P=as();a.value=u.value.length===(r.range?2:1)&&u.value.every(v)?[...u.value].sort():[],n.value=(a.value[0]||(P<r.min?r.min:P>r.max?r.max:P)).slice(0,7),o.value=!0}function x(P){n.value=Dn(n.value,P)}function H(P){v(P)&&(a.value=r.range&&a.value.length===1?[a.value[0],P].sort():[P])}function _(P){r.disabled||!P.every(v)||r.range&&P.length===1||(g(),s("update:modelValue",r.range?[...P]:P[0]||""))}return(P,C)=>(f(),y("div",nd,[p("span",ad,[te(q(P.label),1),P.required?(f(),y("span",id," *")):R("v-if",!0)]),p("button",{class:Z(["hx-control hx-trigger",{"hx-invalid":T(k)}]),disabled:P.disabled||i.value,"aria-label":T(m)+" "+c.value,"aria-invalid":!!T(k),"aria-expanded":o.value,onClick:w,type:"button"},[p("span",dd,q(c.value),1),cd],10,ud),T(k)?(f(),y("span",pd,q(T(k)),1)):P.hint?(f(),y("span",fd,q(P.hint),1)):R("v-if",!0),o.value?(f(),y("div",{key:2,class:"hx-shade hx-drop",onClick:g},[p("div",{ref_key:"pane",ref:$,class:"hx-pane hx-date-pane",role:"dialog","aria-label":P.label,onClick:C[4]||(C[4]=Ge(()=>{},["stop"]))},[p("div",yd,[p("button",{class:"hx-nav hx-prev",disabled:n.value<=P.min.slice(0,7),"aria-label":"上个月",onClick:C[0]||(C[0]=M=>x(-1)),type:"button"},kd,8,vd),p("span",gd,q(n.value),1),p("button",{class:"hx-nav hx-next",disabled:n.value>=P.max.slice(0,7),"aria-label":"下个月",onClick:C[1]||(C[1]=M=>x(1)),type:"button"},_d,8,bd)]),p("div",qd,[(f(),y(z,null,Y(l,M=>p("span",{key:M},q(M),1)),64))]),p("div",Hd,[(f(!0),y(z,null,Y(d.value,M=>(f(),y("button",{key:M.value,class:Z(["hx-day",{"hx-muted":M.outside,"hx-selected":a.value.includes(M.value),"hx-between":a.value[0]<M.value&&M.value<a.value[1]}]),disabled:M.disabled,"aria-label":M.value,"aria-pressed":a.value.includes(M.value),onClick:G=>H(M.value),type:"button"},q(M.day),11,wd))),128))]),p("span",$d,q(a.value.join(" 至 ")||"请选择日期")+q(P.range&&a.value.length===1?" 至 …":""),1),p("div",Vd,[p("button",{class:"hx-btn hx-clear",onClick:C[2]||(C[2]=M=>_([])),type:"button"},"清空"),p("button",{class:"hx-btn hx-cancel",onClick:g,type:"button"},"取消"),p("button",{class:"hx-btn hx-primary hx-confirm",disabled:a.value.length!==(P.range?2:1),onClick:C[3]||(C[3]=M=>_(a.value)),type:"button"}," 确定 ",8,Pd)])],8,md)])):R("v-if",!0)]))}}),Cd=["aria-label"],Sd={class:"hx-heading"},Ed={key:0,class:"hx-actions"},Dd=["disabled"],Md=["disabled"],Mh=I({__name:"HnDialog",props:{modelValue:{type:Boolean},title:{},confirmDisabled:{type:Boolean},customActions:{type:Boolean},locked:{type:Boolean}},emits:["update:modelValue","confirm","cancel"],setup(e,{emit:t}){const r=e,s=t,{pane:l,dismiss:o}=or(()=>r.modelValue,()=>n(!1),()=>!!r.locked);function n(a){!r.modelValue||r.locked||a&&r.confirmDisabled||(s("update:modelValue",!1),s(a?"confirm":"cancel"))}return(a,i)=>a.modelValue?(f(),y("div",{key:0,class:"hx-shade hx-modal",onClick:i[3]||(i[3]=(...d)=>T(o)&&T(o)(...d))},[p("div",{ref_key:"pane",ref:l,class:"hx-pane hx-dialog-pane",role:"dialog","aria-modal":"true","aria-label":a.title,onClick:i[2]||(i[2]=Ge(()=>{},["stop"]))},[p("span",Sd,q(a.title),1),p("div",{class:Z(["hx-message",{"hx-custom-actions":a.customActions}])},[ae(a.$slots,"default")],2),a.customActions?R("v-if",!0):(f(),y("div",Ed,[p("button",{class:"hx-btn hx-cancel",disabled:a.locked,onClick:i[0]||(i[0]=(...d)=>T(o)&&T(o)(...d)),type:"button"},"取消",8,Dd),p("button",{class:"hx-btn hx-primary hx-confirm",disabled:a.confirmDisabled||a.locked,onClick:i[1]||(i[1]=d=>n(!0)),type:"button"}," 确认 ",8,Md)]))],8,Cd)])):R("v-if",!0)}}),Ad=["aria-label"],Ld={class:"hx-tr hx-head",role:"row"},Rd={key:0,class:"hx-pick-cell",role:"columnheader"},Bd=p("span",{class:"hx-td",role:"columnheader"},"操作",-1),Id={key:0,class:"hx-td hx-pick-cell",role:"cell"},jd=p("span",{class:"hx-mobile-label"},"选择",-1),Od=["aria-label","aria-checked","onClick"],Fd=p("span",{class:"hx-mark","aria-hidden":"true"},null,-1),Nd=[Fd],Ud={class:"hx-mobile-label"},zd={class:"hx-td",role:"cell"},Kd=["aria-label","onClick"],Wd={key:0,class:"hx-empty"},Gd=I({__name:"HnTable",props:{selectable:{type:Boolean},checkedIds:{},label:{},columns:{},rows:{}},emits:["select","update:checkedIds"],setup(e,{emit:t}){const r=e,s=t;function l(a){var i;return((i=r.checkedIds)==null?void 0:i.includes(a))??!1}function o(a){var i;const d=(i=r.columns[0])==null?void 0:i.key,u=d?a[d]:"";return"查看详情："+(u?u+"（"+a.id+"）":a.id)}function n(a){if(!r.selectable)return;const i=r.checkedIds||[];s("update:checkedIds",l(a)?i.filter(d=>d!==a):[...i,a])}return(a,i)=>(f(),y("div",{class:"hx-table",role:"table","aria-label":a.label},[p("div",Ld,[a.selectable?(f(),y("span",Rd,"选择")):R("v-if",!0),(f(!0),y(z,null,Y(a.columns,d=>(f(),y("span",{key:d.key,class:"hx-td",role:"columnheader"},q(d.label),1))),128)),Bd]),(f(!0),y(z,null,Y(a.rows,d=>(f(),y("div",{key:d.id,class:Z(["hx-tr",{"hx-picked":a.selectable&&l(d.id)}]),role:"row"},[a.selectable?(f(),y("div",Id,[jd,p("button",{class:Z(["hx-btn hx-pick",{"hx-checked":l(d.id)}]),role:"checkbox","aria-label":"选择 "+d.id,"aria-checked":l(d.id),onClick:u=>n(d.id),type:"button"},Nd,10,Od)])):R("v-if",!0),(f(!0),y(z,null,Y(a.columns,u=>(f(),y("div",{key:u.key,class:"hx-td",role:"cell"},[p("span",Ud,q(u.label),1),p("span",null,q(d[u.key]),1)]))),128)),p("div",zd,[p("button",{class:"hx-link","aria-label":o(d),onClick:u=>a.$emit("select",d.id),type:"button"}," 查看详情 ",8,Kd)])],2))),128)),a.rows.length?R("v-if",!0):(f(),y("div",Wd,"没有匹配的项目"))],8,Ad))}});function $r(e){return Number.isSafeInteger(e)&&e>0?e:1}function An(e,t){return Math.ceil($r(e)/$r(t))}function Ln(e,t){return Math.min($r(e),t)}const Yd={class:"hx-pagination",role:"group","aria-label":"分页"},Jd={key:0,class:"hx-page-group"},Zd=p("span",null,"每页",-1),Xd=["aria-label","aria-pressed","disabled","onClick"],Qd=p("span",null,"条",-1),ec={class:"hx-page-group"},tc=["disabled"],rc=p("span",{class:"hx-chevron","aria-hidden":"true"},null,-1),sc=[rc],lc={class:"hx-page-count","aria-live":"polite"},oc=["disabled"],nc=p("span",{class:"hx-chevron","aria-hidden":"true"},null,-1),ac=[nc],ic=I({__name:"HnPagination",props:{modelValue:{},total:{},pageSize:{},sizes:{},disabled:{type:Boolean}},emits:["update:modelValue","update:pageSize"],setup(e,{emit:t}){const r=e,s=t,l=U(()=>$r(r.pageSize)),o=U(()=>[...new Set((r.sizes||[]).filter(u=>$r(u)===u))]),n=U(()=>An(r.total,l.value)),a=U(()=>Ln(r.modelValue,n.value));function i(u){const c=a.value+u;!r.disabled&&c>=1&&c<=n.value&&s("update:modelValue",c)}function d(u){r.disabled||u===l.value||(s("update:pageSize",u),s("update:modelValue",1))}return(u,c)=>(f(),y("div",Yd,[o.value.length?(f(),y("div",Jd,[Zd,(f(!0),y(z,null,Y(o.value,v=>(f(),y("button",{key:v,class:Z(["hx-btn hx-size",{"hx-current":l.value===v}]),"aria-label":"每页 "+v+" 条","aria-pressed":l.value===v,disabled:u.disabled,onClick:k=>d(v),type:"button"},q(v),11,Xd))),128)),Qd])):R("v-if",!0),p("div",ec,[p("button",{class:"hx-nav hx-page-prev","aria-label":"上一页",disabled:u.disabled||a.value<=1,onClick:c[0]||(c[0]=v=>i(-1)),type:"button"},sc,8,tc),p("span",lc,"第 "+q(a.value)+" 页，共 "+q(n.value)+" 页",1),p("button",{class:"hx-nav hx-page-next","aria-label":"下一页",disabled:u.disabled||a.value>=n.value,onClick:c[1]||(c[1]=v=>i(1)),type:"button"},ac,8,oc)])]))}}),uc=["role"],Ah=I({__name:"HnEmpty",props:{label:{},action:{},error:{type:Boolean}},emits:["action"],setup(e){return(t,r)=>(f(),y("div",{class:"hx-empty",role:t.error?"alert":"status"},[p("div",{class:Z({"hx-error":t.error})},q(t.label),3),t.action?(f(),y("button",{key:0,class:"hx-btn hx-recover",onClick:r[0]||(r[0]=s=>t.$emit("action")),type:"button"},q(t.action),1)):R("v-if",!0)],8,uc))}}),dc=["aria-label"],Lh=I({__name:"HnSkeleton",props:{rows:{},label:{}},setup(e){const t=e,r=U(()=>t.rows&&Number.isSafeInteger(t.rows)&&t.rows>0?Math.min(t.rows,20):3);return(s,l)=>(f(),y("div",{class:"hx-skeleton",role:"status","aria-busy":"true","aria-label":s.label||"加载中"},[(f(!0),y(z,null,Y(r.value,o=>(f(),y("div",{key:o,class:"hx-placeholder","aria-hidden":"true"}))),128))],8,dc))}}),Rh=I({__name:"HnTag",props:{label:{},kind:{}},setup(e){return(t,r)=>(f(),y("span",{class:Z(["hx-tag",{"hx-tag-success":t.kind==="success","hx-tag-error":t.kind==="error"}])},q(t.label),3))}}),cc=["aria-label","aria-busy"],pc={class:"hx-actions hx-form-actions"},fc=["disabled"],mc=["disabled"],yc=["disabled"],Bh=I({__name:"HnForm",props:{label:{},busy:{type:Boolean},invalid:{type:Boolean},cancelable:{type:Boolean},submitLabel:{}},emits:["reset","cancel","submit"],setup(e,{emit:t}){const r=e,s=t;let l=!1;function o(n){r.busy||l||(n==="reset"?s("reset"):n==="cancel"?s("cancel"):r.invalid||(l=!0,Ue(()=>{l=!1}),s("submit")))}return(n,a)=>(f(),y("div",{class:"hx-form",role:"form","aria-label":n.label,"aria-busy":n.busy},[ae(n.$slots,"default"),p("div",pc,[p("button",{class:"hx-btn hx-reset",disabled:n.busy,onClick:a[0]||(a[0]=i=>o("reset")),type:"button"},"重置",8,fc),n.cancelable?(f(),y("button",{key:0,class:"hx-btn hx-cancel",disabled:n.busy,onClick:a[1]||(a[1]=i=>o("cancel")),type:"button"}," 取消 ",8,mc)):R("v-if",!0),p("button",{class:"hx-btn hx-primary hx-confirm",disabled:n.busy||n.invalid,onClick:a[2]||(a[2]=i=>o("submit")),type:"button"},q(n.busy?"处理中…":n.submitLabel||"确认"),9,yc)])],8,cc))}}),vc=["aria-label"],hc={class:"hx-label"},kc={key:0,class:"hx-required","aria-hidden":"true"},gc=["aria-checked","tabindex","disabled","onClick","onFocus","onKeydown"],bc={class:"hx-mark","aria-hidden":"true"},xc={key:0,class:"hx-error",role:"alert"},_c={key:1,class:"hx-hint"},Ih=I({__name:"HnCheckbox",props:{label:{},modelValue:{},options:{},disabledOptions:{},disabled:{type:Boolean},required:{type:Boolean},resetKey:{},error:{},hint:{}},emits:["update:modelValue"],setup(e,{emit:t}){const r=e,s=t,{message:l,description:o,touch:n}=Cr(r),a=h=>r.modelValue.includes(h),i=h=>{var g;return!!r.disabled||!!((g=r.disabledOptions)!=null&&g.includes(h))},d=E(""),u=U(()=>{const h=r.options.filter(g=>!i(g));return h.includes(d.value)?d.value:h.find(g=>a(g))||h[0]||""});function c(h){i(h)||!r.options.includes(h)||(n(),s("update:modelValue",a(h)?r.modelValue.filter(g=>g!==h):[...r.modelValue,h]))}const v=E(null);function k(h){var g;const $=v.value,w=$&&typeof $=="object"&&"$el"in $?$.$el:$;w instanceof HTMLElement&&((g=w.querySelectorAll('[role="checkbox"]')[h])==null||g.focus())}function m(h,g){const $=r.options.filter(_=>!i(_)),w=$.indexOf(g);if(w<0)return;let x;if(h.key==="Home")x=0;else if(h.key==="End")x=$.length-1;else if(h.key==="ArrowRight"||h.key==="ArrowDown")x=(w+1)%$.length;else if(h.key==="ArrowLeft"||h.key==="ArrowUp")x=(w-1+$.length)%$.length;else return;h.preventDefault();const H=$[x];d.value=H,k(r.options.indexOf(H))}return(h,g)=>(f(),y("div",{class:"hx-field",role:"group","aria-label":T(o)},[p("span",hc,[te(q(h.label),1),h.required?(f(),y("span",kc," *")):R("v-if",!0)]),p("div",{ref_key:"group",ref:v,class:"hx-options"},[(f(!0),y(z,null,Y(h.options,$=>(f(),y("button",{key:$,class:Z(["hx-choice hx-checkbox",{"hx-checked":a($)}]),role:"checkbox","aria-checked":a($),tabindex:$===u.value?0:-1,disabled:i($),onClick:w=>c($),onFocus:w=>d.value=$,onKeydown:w=>m(w,$),type:"button"},[p("span",bc,q(a($)?"✓":""),1),p("span",null,q($),1)],42,gc))),128))],512),T(l)?(f(),y("span",xc,q(T(l)),1)):h.hint?(f(),y("span",_c,q(h.hint),1)):R("v-if",!0)],8,vc))}}),qc=["aria-label"],Hc={class:"hx-label"},wc={key:0,class:"hx-required","aria-hidden":"true"},$c=["aria-checked","tabindex","disabled","onClick","onKeydown"],Vc=p("span",{class:"hx-mark","aria-hidden":"true"},null,-1),Pc={key:0,class:"hx-error",role:"alert"},Tc={key:1,class:"hx-hint"},jh=I({__name:"HnRadio",props:{label:{},modelValue:{},options:{},disabledOptions:{},disabled:{type:Boolean},required:{type:Boolean},resetKey:{},error:{},hint:{}},emits:["update:modelValue"],setup(e,{emit:t}){const r=e,s=t,{message:l,description:o,touch:n}=Cr(r),a=m=>r.modelValue===m,i=m=>{var h;return!!r.disabled||!!((h=r.disabledOptions)!=null&&h.includes(m))},d=U(()=>r.options.find(m=>a(m)&&!i(m))||r.options.find(m=>!i(m))||"");function u(m){i(m)||!r.options.includes(m)||a(m)||(n(),s("update:modelValue",m))}const c=E(null);function v(m){var h;const g=c.value,$=g&&typeof g=="object"&&"$el"in g?g.$el:g;$ instanceof HTMLElement&&((h=$.querySelectorAll('[role="radio"]')[m])==null||h.focus())}function k(m,h){const g=r.options.filter(H=>!i(H)),$=g.indexOf(h);if($<0)return;let w;if(m.key==="Home")w=0;else if(m.key==="End")w=g.length-1;else if(m.key==="ArrowRight"||m.key==="ArrowDown")w=($+1)%g.length;else if(m.key==="ArrowLeft"||m.key==="ArrowUp")w=($-1+g.length)%g.length;else return;m.preventDefault();const x=g[w];a(x)||u(x),v(r.options.indexOf(x))}return(m,h)=>(f(),y("div",{class:"hx-field",role:"radiogroup","aria-label":T(o)},[p("span",Hc,[te(q(m.label),1),m.required?(f(),y("span",wc," *")):R("v-if",!0)]),p("div",{ref_key:"group",ref:c,class:"hx-options"},[(f(!0),y(z,null,Y(m.options,g=>(f(),y("button",{key:g,class:Z(["hx-choice hx-radio",{"hx-checked":a(g)}]),role:"radio","aria-checked":a(g),tabindex:g===d.value?0:-1,disabled:i(g),onClick:$=>u(g),onKeydown:$=>k($,g),type:"button"},[Vc,p("span",null,q(g),1)],42,$c))),128))],512),T(l)?(f(),y("span",Pc,q(T(l)),1)):m.hint?(f(),y("span",Tc,q(m.hint),1)):R("v-if",!0)],8,qc))}}),Cc={class:"hx-line hx-switch-row"},Sc={class:"hx-label"},Ec=["aria-label","aria-checked","disabled"],Dc=p("div",{class:"hx-track"},[p("div",{class:"hx-thumb"})],-1),Mc=[Dc],Ac=I({__name:"HnSwitch",props:{label:{},modelValue:{type:Boolean},disabled:{type:Boolean}},emits:["update:modelValue"],setup(e,{emit:t}){const r=e,s=t;function l(){r.disabled||s("update:modelValue",!r.modelValue)}return(o,n)=>(f(),y("div",Cc,[p("span",Sc,q(o.label),1),p("button",{role:"switch",class:Z(["hx-switch",{"hx-on":o.modelValue}]),"aria-label":o.label,"aria-checked":o.modelValue,disabled:o.disabled,onClick:l,type:"button"},Mc,10,Ec)]))}}),Lc=["aria-label"],Rc={class:"hx-heading"},Bc={class:"hx-popup-body"},Rn=I({__name:"HnPopup",props:{modelValue:{type:Boolean},title:{},position:{},cancelLabel:{}},emits:["update:modelValue","cancel"],setup(e,{emit:t}){const r=e,s=t,{pane:l,dismiss:o}=or(()=>r.modelValue,()=>{s("update:modelValue",!1),s("cancel")});return(n,a)=>n.modelValue?(f(),y("div",{key:0,class:Z(["hx-shade hx-popup",{"hx-bottom":n.position==="bottom"}]),onClick:a[2]||(a[2]=(...i)=>T(o)&&T(o)(...i))},[p("div",{ref_key:"pane",ref:l,class:"hx-pane hx-popup-pane",role:"dialog","aria-modal":"true","aria-label":n.title,onClick:a[1]||(a[1]=Ge(()=>{},["stop"]))},[p("span",Rc,q(n.title),1),p("div",Bc,[ae(n.$slots,"default")]),p("button",{class:"hx-btn hx-popup-cancel",onClick:a[0]||(a[0]=(...i)=>T(o)&&T(o)(...i)),type:"button"},q(n.cancelLabel||"取消"),1)],8,Lc)],2)):R("v-if",!0)}}),Ic={class:"hx-loading-content"},jc=p("div",{class:"hx-spinner","aria-hidden":"true"},null,-1),Oh=I({__name:"HnLoading",props:{active:{type:Boolean},label:{},mask:{type:Boolean}},setup(e){const t=e,r=xs("loading",()=>t.active&&!!t.mask,()=>{});return(s,l)=>s.active?(f(),y("div",{key:0,ref_key:"pane",ref:r,class:Z(["hx-loading",{"hx-loading-mask":s.mask}]),role:"status","aria-live":"polite",tabindex:"-1",onClick:l[0]||(l[0]=Ge(()=>{},["stop"]))},[p("div",Ic,[jc,p("span",null,q(s.label||"加载中…"),1)])],2)):R("v-if",!0)}}),Oc=["role"],Fc={class:"hx-toast-symbol","aria-hidden":"true"},Nc={class:"hx-toast-text"},Fh=I({__name:"HnToast",props:{modelValue:{},kind:{},duration:{}},emits:["update:modelValue"],setup(e,{emit:t}){const r=e,s=t;return de(()=>[r.modelValue,r.kind,r.duration],(l,o,n)=>{if(!r.modelValue||r.duration===0)return;const a=r.duration&&r.duration>0&&Number.isFinite(r.duration)?r.duration:2400,i=setTimeout(()=>s("update:modelValue",""),a);n(()=>clearTimeout(i))},{immediate:!0}),(l,o)=>l.modelValue?(f(),y("div",{key:0,class:Z(["hx-toast",{"hx-toast-error":l.kind==="error","hx-toast-success":l.kind==="success"}]),role:l.kind==="error"?"alert":"status"},[p("span",Fc,q(l.kind==="error"?"!":l.kind==="success"?"✓":"i"),1),p("span",Nc,q(l.modelValue),1)],10,Oc)):R("v-if",!0)}});function Bn(e,t){return e.filter(r=>!r.when||t[r.when.field]===r.when.equals)}function In(e,t){return Object.fromEntries(Bn(e,t).map(r=>{var s;const l=t[r.key]||"";return[r.key,r.required&&!l.trim()?r.label+"不能为空":((s=r.validate)==null?void 0:s.call(r,l))||""]}))}function Uc(e,t,r=!1){return r?t.some(s=>e.includes(s)):t.every(s=>e.includes(s))}function nr(){let e,t=!1;function r(){e==null||e()}Vo()&&Po(()=>{t=!0,r()});function s(l,o=1e4){return r(),t?Promise.resolve({status:"cancelled"}):new Promise(n=>{let a=!1,i;const d=setTimeout(()=>u({status:"timeout"}),o);function u(c){if(!a){if(a=!0,e=void 0,clearTimeout(d),c.status==="timeout"||c.status==="cancelled")try{i==null||i()}catch(v){n({status:"failure",error:v});return}n(c)}}e=()=>u({status:"cancelled"});try{l(c=>{i=c}).then(c=>u({status:"success",value:c}),c=>u({status:"failure",error:c}))}catch(c){u({status:"failure",error:c})}})}return{run:s,cancel:r}}function dr(e){const t={...e};for(const r of Object.keys(t))Array.isArray(e[r])&&Object.assign(t,{[r]:[...e[r]]});return t}function zc(e,t){let r=dr(e);const s=E(dr(e)),l=E(!1),o=E(0),n=U(()=>t(s.value)),a=U(()=>!Object.values(n.value).some(Boolean));function i(){l.value||(s.value=dr(r),o.value++)}function d(c){l.value||(r=dr(c),i())}async function u(c){if(l.value||!a.value)return!1;l.value=!0;try{return await c(dr(s.value)),!0}finally{await Ue(),l.value=!1}}return{values:s,errors:n,valid:a,busy:l,revision:o,begin:d,reset:i,submit:u}}const Kc=["role","aria-label","aria-hidden"],Wc=p("div",{class:"hx-icon-path"},null,-1),Gc=[Wc],Nh=I({__name:"HnIcon",props:{name:{},size:{},color:{},label:{}},setup(e){return(t,r)=>(f(),y("div",{class:Z(["hx-icon","hx-icon-"+t.name]),style:_e({fontSize:Math.min(96,Math.max(12,t.size||20))+"px",color:t.color}),role:t.label?"img":void 0,"aria-label":t.label,"aria-hidden":!t.label},Gc,14,Kc))}}),Yc=["role"],Jc=["aria-expanded"],Uh=I({__name:"HnTypography",props:{kind:{},lines:{},expandable:{type:Boolean}},setup(e){const t=E(!1);return(r,s)=>(f(),y("div",null,[p("div",{class:Z(["hx-type","hx-type-"+(r.kind||"body")]),role:r.kind==="title"?"heading":void 0,style:_e(r.lines&&!t.value?{display:"-webkit-box",WebkitLineClamp:r.lines}:{})},[ae(r.$slots,"default")],14,Yc),r.lines&&r.expandable?(f(),y("button",{key:0,class:"hx-inline","aria-expanded":t.value,onClick:s[0]||(s[0]=l=>t.value=!t.value),type:"button"},q(t.value?"收起":"展开全文"),9,Jc)):R("v-if",!0)]))}}),Fs=760;function qs(){const e=E(!1);let t;return et(()=>{if(typeof window<"u"){const s=window.matchMedia("(max-width: "+(Fs-1)+"px)"),l=()=>{e.value=s.matches};l(),s.addEventListener("change",l),t=()=>s.removeEventListener("change",l);return}e.value=uni.getWindowInfo().windowWidth<Fs;const r=({size:s})=>{e.value=s.windowWidth<Fs};uni.onWindowResize(r),t=()=>uni.offWindowResize(r)}),Ye(()=>t==null?void 0:t()),e}function jn(e){return/^(?:https?:\/\/[a-z0-9](?:[a-z0-9.-]*[a-z0-9])?(?::\d{1,5})?(?:[/?#]|$)|\/(?!\/)|#)/i.test(e)&&!/[\\\s\u0000-\u001f]/.test(e)}function Zc(e,t){jn(e)&&(t?window.open(e,"_blank","noopener,noreferrer"):window.location.assign(e))}function Xc(e,t){let r;function s(a){if(a.button!==0||r!==void 0)return;const i=a.currentTarget;i instanceof Element&&(i.setPointerCapture(a.pointerId),r=a.pointerId)}function l(a){if(r===void 0||r!==a.pointerId)return;const i=e.value,d=i&&typeof i=="object"&&"$el"in i?i.$el:i;if(d instanceof HTMLElement){const u=d.getBoundingClientRect();u.width&&t(Math.round(100*(a.clientX-u.left)/u.width))}}function o(a){r===a.pointerId&&(r=void 0)}let n;et(()=>{const a=e.value,i=a&&typeof a=="object"&&"$el"in a?a.$el:a;i instanceof HTMLElement&&(n=i.querySelector(".hx-split-grip")??void 0,n==null||n.addEventListener("pointerdown",s),n==null||n.addEventListener("pointermove",l),n==null||n.addEventListener("pointerup",o),n==null||n.addEventListener("pointercancel",o),n==null||n.addEventListener("lostpointercapture",o))}),Ye(()=>{r!==void 0&&(n!=null&&n.hasPointerCapture(r))&&n.releasePointerCapture(r),n==null||n.removeEventListener("pointerdown",s),n==null||n.removeEventListener("pointermove",l),n==null||n.removeEventListener("pointerup",o),n==null||n.removeEventListener("pointercancel",o),n==null||n.removeEventListener("lostpointercapture",o)})}const Qc=["disabled"],zh=I({__name:"HnLink",props:{href:{},label:{},disabled:{type:Boolean},block:{type:Boolean},external:{type:Boolean}},emits:["click"],setup(e,{emit:t}){const r=e,s=t,l=U(()=>jn(r.href));function o(){!r.disabled&&l.value&&(s("click",r.href),Zc(r.href,!!r.external))}return(n,a)=>(f(),y("button",{class:Z(["hx-inline hx-hyperlink",{"hx-link-block":n.block}]),disabled:n.disabled||!l.value,onClick:o,type:"button"},q(n.label),11,Qc))}}),ep=["aria-hidden"],tp={key:0},Kh=I({__name:"HnDivider",props:{vertical:{type:Boolean},label:{},gap:{}},setup(e){const t=e,r=U(()=>Math.max(0,t.gap??12)+"px");return(s,l)=>(f(),y("div",{class:Z(["hx-divider",{"hx-divider-v":s.vertical}]),style:_e({margin:s.vertical?"0 "+r.value:r.value+" 0"}),"aria-hidden":!s.label},[s.label?(f(),y("span",tp,q(s.label),1)):R("v-if",!0)],14,ep))}}),Wh=I({__name:"HnSpace",props:{vertical:{type:Boolean},gap:{},nowrap:{type:Boolean}},setup(e){return(t,r)=>(f(),y("div",{class:"hx-space",style:_e({flexDirection:t.vertical?"column":"row",flexWrap:t.nowrap?"nowrap":"wrap",gap:Math.max(0,t.gap??8)+"px"})},[ae(t.$slots,"default")],4))}}),Gh=I({__name:"HnGrid",props:{columns:{},mobile:{},gap:{},cells:{}},setup(e){const t=e,r=qs(),s=U(()=>Math.min(24,Math.max(1,Math.floor((r.value?t.mobile:t.columns)||(r.value?1:3))))),l=U(()=>({display:"grid",gridTemplateColumns:"repeat("+s.value+", minmax(0,1fr))",gap:Math.max(0,t.gap??12)+"px"}));function o(n){const a=Math.min(s.value-1,Math.max(0,Math.floor(n.offset||0))),i=Math.min(s.value-a,Math.max(1,Math.floor(n.span||1)));return{gridColumn:(n.offset!=null?a+1+" / ":"")+"span "+i}}return(n,a)=>(f(),y("div",{class:"hx-grid",style:_e(l.value)},[(f(!0),y(z,null,Y(n.cells,i=>(f(),y("div",{key:i.key,class:"hx-cell",style:_e(o(i))},[ae(n.$slots,"cell",{cell:i},()=>[te(q(i.label),1)])],4))),128)),ae(n.$slots,"default")],4))}}),Yh=I({__name:"HnContainer",props:{width:{},padding:{}},setup(e){return(t,r)=>(f(),y("div",{class:"hx-container",style:_e({maxWidth:Math.max(0,t.width??1120)+"px",padding:"0 "+Math.max(0,t.padding??16)+"px"})},[ae(t.$slots,"default")],4))}}),rp={class:"hx-card hx-panel"},sp={class:"hx-line"},lp={key:0,class:"hx-heading"},op={key:1,class:"hx-type-muted"},Jh=I({__name:"HnCard",props:{title:{},description:{}},setup(e){return(t,r)=>(f(),y("div",rp,[p("div",sp,[p("div",null,[t.title?(f(),y("div",lp,q(t.title),1)):R("v-if",!0),t.description?(f(),y("div",op,q(t.description),1)):R("v-if",!0)]),ae(t.$slots,"actions")]),ae(t.$slots,"default")]))}}),np={class:"hx-side"},ap=["aria-expanded"],ip=["role","aria-modal","aria-label"],Zh=I({__name:"HnSidebar",props:{modelValue:{type:Boolean},title:{},width:{}},emits:["update:modelValue"],setup(e,{emit:t}){const r=e,s=t,l=qs(),{pane:o,dismiss:n}=or(()=>l.value&&r.modelValue,()=>s("update:modelValue",!1));function a(){s("update:modelValue",!r.modelValue)}return(i,d)=>(f(),y("div",np,[p("button",{class:"hx-btn","aria-expanded":i.modelValue,onClick:a,type:"button"},q(i.modelValue?"收起":"展开")+q(i.title||"导航"),9,ap),i.modelValue?(f(),y("div",{key:0,class:Z({"hx-shade hx-side-mask":T(l)}),onClick:d[1]||(d[1]=Ge((...u)=>T(n)&&T(n)(...u),["self"]))},[p("div",{ref_key:"pane",ref:o,class:"hx-side-body",role:T(l)?"dialog":"navigation","aria-modal":T(l)?"true":void 0,"aria-label":i.title||"导航",style:_e({width:Math.max(128,i.width||240)+"px"})},[T(l)?(f(),y("button",{key:0,class:"hx-btn",onClick:d[0]||(d[0]=(...u)=>T(n)&&T(n)(...u)),type:"button"},"关闭导航")):R("v-if",!0),ae(i.$slots,"default")],12,ip)],2)):R("v-if",!0)]))}}),up={key:0,class:"hx-responsive"},Xh=I({__name:"HnResponsive",props:{only:{}},setup(e){const t=qs();return(r,s)=>!r.only||r.only===(T(t)?"narrow":"wide")?(f(),y("div",up,[T(t)?ae(r.$slots,"narrow",{key:0},()=>[ae(r.$slots,"default")]):ae(r.$slots,"default",{key:1})])):R("v-if",!0)}}),dp={class:"hx-split"},cp={class:"hx-space"},pp=["aria-valuenow","aria-valuemin","aria-valuemax","aria-valuetext"],Qh=I({__name:"HnSplitter",props:{modelValue:{},initial:{},min:{},max:{}},emits:["update:modelValue"],setup(e,{emit:t}){const r=e,s=t,l=E(),o=E(50),n=U(()=>Math.max(1,Math.min(99,r.min??15))),a=U(()=>Math.min(99,Math.max(n.value,r.max??85)));function i(m){return Math.min(a.value,Math.max(n.value,m))}const d=U(()=>r.modelValue===0?0:i(r.modelValue)),u=U(()=>d.value===0),c=U(()=>u.value?0:n.value);function v(m){!m&&d.value&&(o.value=d.value),s("update:modelValue",m===0?0:i(m))}function k(m){let h;m.key==="ArrowLeft"?h=u.value?0:i(d.value-5):m.key==="ArrowRight"?h=u.value?n.value:i(d.value+5):m.key==="Home"?h=u.value?0:n.value:m.key==="End"&&(h=a.value),h!==void 0&&(m.preventDefault(),v(h))}return Xc(l,m=>v(i(m))),(m,h)=>(f(),y("div",dp,[p("div",cp,[p("button",{class:"hx-btn",onClick:h[0]||(h[0]=g=>v(m.modelValue?0:o.value)),type:"button"},q(m.modelValue?"折叠":"展开"),1),p("button",{class:"hx-btn",onClick:h[1]||(h[1]=g=>v(m.initial??50)),type:"button"},"复位")]),p("div",{ref_key:"root",ref:l,class:"hx-split-row"},[Ft(p("div",{class:"hx-split-pane",style:_e({flex:d.value+" 1 0%"})},[ae(m.$slots,"first")],4),[[bs,d.value]]),p("div",{class:"hx-split-grip",role:"separator",tabindex:"0","aria-orientation":"vertical","aria-label":"调整面板比例","aria-valuenow":d.value,"aria-valuemin":c.value,"aria-valuemax":a.value,"aria-valuetext":u.value?"已折叠":d.value+"%",onKeydown:k},null,40,pp),p("div",{class:"hx-split-pane",style:_e({flex:100-d.value+" 1 0%"})},[ae(m.$slots,"default")],4)],512)]))}}),fp={class:"hx-field"},mp={class:"hx-label"},yp=["aria-label","value","min","max","step","disabled","onInput","onChange"],vp={class:"hx-line"},hp=I({__name:"HnSlider",props:{modelValue:{},min:{},max:{},step:{},label:{},disabled:{type:Boolean},ticks:{}},emits:["update:modelValue"],setup(e,{emit:t}){const r=e,s=t,l=E();de(()=>r.modelValue,()=>l.value=void 0);const o=U(()=>l.value??(Array.isArray(r.modelValue)?r.modelValue.slice(0,2):[r.modelValue]));function n(d){return d?o.value[0]:r.min??0}function a(d){return!d&&o.value.length>1?o.value[1]:r.max??100}function i(d,u,c){if(r.disabled)return;const v=Number(at(u));if(!Number.isFinite(v))return;const k=[...o.value];if(k[d]=Math.min(a(d),Math.max(n(d),v)),!c){l.value=k;return}l.value=void 0,s("update:modelValue",Array.isArray(r.modelValue)?k:k[0])}return(d,u)=>(f(),y("div",fp,[p("span",mp,q(d.label)+" · "+q(o.value.join(" – ")),1),(f(!0),y(z,null,Y(o.value,(c,v)=>(f(),y("div",{key:v,class:"hx-range"},[p("input",{type:"range","aria-label":d.label+(o.value.length>1?v?"上限":"下限":""),value:c,min:n(v),max:a(v),step:d.step||1,disabled:d.disabled,onInput:k=>i(v,k,!1),onChange:k=>i(v,k,!0)},null,40,yp)]))),128)),p("div",vp,[(f(!0),y(z,null,Y(d.ticks,c=>(f(),y("span",{key:c},q(c),1))),128))])]))}}),kp={class:"hx-field"},gp={class:"hx-label"},bp={class:"hx-line"},xp=["disabled","aria-label","onClick","onPointerdown","onLongpress"],_p=["aria-label","value","disabled"],qp={key:0,class:"hx-error",role:"alert"},ek=I({__name:"HnInputNumber",props:{modelValue:{},label:{},step:{},precision:{},min:{},max:{},disabled:{type:Boolean}},emits:["update:modelValue"],setup(e,{emit:t}){const r=e,s=t,l=E(""),o=E(""),n=U(()=>r.min??-Number.MAX_SAFE_INTEGER),a=U(()=>r.max??Number.MAX_SAFE_INTEGER);de(()=>r.modelValue,w=>{l.value=w==null?"":String(w),o.value=""},{immediate:!0});function i(w){l.value=at(w)}function d(w){if(r.disabled)return;const x=w===null?null:Math.min(a.value,Math.max(n.value,+w.toFixed(Math.min(12,Math.max(0,r.precision??8)))));l.value=x===null?"":String(x),o.value="",x!==r.modelValue&&s("update:modelValue",x)}function u(){const w=l.value.trim();if(!w)return d(null);if(!/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(w)||!Number.isFinite(+w)){o.value="请输入有效数字";return}d(+w)}let c,v=!1;function k(w){d((r.modelValue??0)+w*(r.step||1))}function m(){clearTimeout(c)}function h(w){m(),!(r.disabled||(w>0?(r.modelValue??0)>=a.value:(r.modelValue??0)<=n.value))&&(v=!0,k(w),c=setTimeout(()=>h(w),130))}function g(w){m(),v=!1,c=setTimeout(()=>h(w),500)}function $(w){m(),v||k(w),v=!1}return Ye(m),(w,x)=>(f(),y("div",kp,[p("span",gp,q(w.label),1),p("div",bp,[(f(),y(z,null,Y([-1,1],H=>p("button",{key:H,class:"hx-btn",style:_e({order:H}),disabled:w.disabled||w.modelValue!=null&&(H===1?w.modelValue>=a.value:w.modelValue<=n.value),"aria-label":H===1?"增加":"减少",onClick:_=>$(H),onPointerdown:_=>g(H),onPointerup:m,onPointerleave:m,onPointercancel:m,onLongpress:_=>h(H),onTouchend:m,onTouchcancel:m,type:"button"},q(H===1?"＋":"−"),45,xp)),64)),p("input",{class:"hx-control hx-num","aria-label":w.label,value:l.value,disabled:w.disabled,onInput:i,onBlur:u,onConfirm:u,onKeydown:zr(u,["enter"])},null,40,_p)]),o.value?(f(),y("span",qp,q(o.value),1)):R("v-if",!0)]))}}),Hp={class:"hx-field"},wp={class:"hx-label"},$p=["aria-label","auto-height","maxlength","disabled","value","placeholder"],Vp={class:"hx-hint"},tk=I({__name:"HnTextarea",props:{modelValue:{},label:{},limit:{},disabled:{type:Boolean},autoHeight:{type:Boolean},placeholder:{}},emits:["update:modelValue"],setup(e,{emit:t}){const r=e,s=t;let l=!1;const o=E();function n(){const c=o.value;c instanceof HTMLTextAreaElement&&(c.style.height="auto",c.style.height=c.scrollHeight+2+"px")}function a(c){r.disabled||l||(r.autoHeight&&n(),s("update:modelValue",at(c).slice(0,r.limit)))}function i(c){l=!1,a(c)}let d=0;function u(){d||!r.autoHeight||(d=requestAnimationFrame(()=>{d=0,n()}))}return de(()=>[r.autoHeight,r.modelValue],async([c])=>{c&&(await Ue(),n())}),et(()=>{window.addEventListener("resize",u),r.autoHeight&&n()}),Ye(()=>{window.removeEventListener("resize",u),d&&cancelAnimationFrame(d)}),(c,v)=>(f(),y("div",Hp,[p("span",wp,q(c.label),1),p("textarea",{ref_key:"area",ref:o,class:"hx-control hx-area","aria-label":c.label,"auto-height":c.autoHeight,maxlength:c.limit??-1,disabled:c.disabled,value:c.modelValue,placeholder:c.placeholder,onCompositionstart:v[0]||(v[0]=k=>Me(l)?l.value=!0:l=!0),onCompositionend:i,onInput:a},null,40,$p),p("span",Vp,q(c.modelValue.length)+q(c.limit!=null?" / "+c.limit:""),1)]))}}),Pp={class:"hx-field"},Tp={class:"hx-space"},Cp=["disabled","aria-label","aria-pressed","onClick"],Sp={class:"hx-icon hx-icon-star"},Ep=I({__name:"HnRating",props:{modelValue:{},label:{},half:{type:Boolean},readonly:{type:Boolean},clearable:{type:Boolean}},emits:["update:modelValue"],setup(e,{emit:t}){const r=e,s=t;function l(a){return r.modelValue>=a?"var(--hn-accent)":r.modelValue>=a-.5?"linear-gradient(90deg,var(--hn-accent) 50%,var(--hn-edge) 50%)":"var(--hn-edge)"}function o(a){r.readonly||s("update:modelValue",Math.min(5,Math.max(0,a)))}function n(a){["ArrowRight","ArrowLeft"].includes(a.key)&&(a.preventDefault(),o(r.modelValue+(a.key==="ArrowRight"?1:-1)*(r.half?.5:1)))}return(a,i)=>(f(),y("div",Pp,[p("span",null,q(a.label)+" · "+q(a.modelValue)+" / 5",1),p("div",Tp,[(f(),y(z,null,Y(5,d=>p("button",{key:d,class:"hx-inline hx-rate",disabled:a.readonly,"aria-label":d+" 星","aria-pressed":a.modelValue>=d,onClick:u=>o(a.half&&a.modelValue!==d-.5?d-.5:d),onKeydown:n,type:"button"},[p("div",Sp,[p("div",{class:"hx-icon-path",style:_e({background:l(d)})},null,4)])],40,Cp)),64)),a.clearable&&!a.readonly?(f(),y("button",{key:0,class:"hx-inline",onClick:i[0]||(i[0]=d=>o(0)),type:"button"},"清除")):R("v-if",!0)])]))}});function Dp(e,t,r){var s;if(!t.length||!["ArrowRight","ArrowLeft","Home","End"].includes(e.key))return;e.preventDefault();const l=e.key==="Home"?0:e.key==="End"?t.length-1:(t.indexOf(r)+(e.key==="ArrowRight"?1:-1)+t.length)%t.length,o=e.currentTarget;if(o instanceof HTMLElement){const a=Array.from(((s=o.parentElement)==null?void 0:s.children)||[]).filter(i=>!i.hasAttribute("disabled")&&!i.querySelector("[disabled]"))[l];a instanceof HTMLElement&&a.focus()}return t[l]}const Mp=["aria-label"],Ap=["disabled","aria-pressed","onClick","onKeydown"],rk=I({__name:"HnSegmented",props:{modelValue:{},options:{},disabled:{},label:{}},emits:["update:modelValue"],setup(e,{emit:t}){const r=e,s=t;function l(n){var a;(a=r.disabled)!=null&&a.includes(n)||s("update:modelValue",n)}function o(n,a){const i=Dp(n,r.options.filter(d=>{var u;return!((u=r.disabled)!=null&&u.includes(d))}),a);i&&l(i)}return(n,a)=>(f(),y("div",{class:"hx-segments",role:"group","aria-label":n.label},[(f(!0),y(z,null,Y(n.options,i=>{var d;return f(),y("button",{key:i,class:Z(["hx-btn",{"hx-primary":n.modelValue===i}]),disabled:(d=n.disabled)==null?void 0:d.includes(i),"aria-pressed":n.modelValue===i,onClick:u=>l(i),onKeydown:u=>o(u,i),type:"button"},q(i),43,Ap)}),128))],8,Mp))}}),Lp={class:"hx-field"},Rp=["disabled","aria-expanded"],Bp=["aria-label"],Ip={class:"hx-line"},jp=["aria-pressed","onClick"],Op={class:"hx-space"},Fp=["disabled"],sk=I({__name:"HnTimePicker",props:{modelValue:{},label:{},min:{},max:{},step:{},seconds:{type:Boolean},disabled:{type:Boolean}},emits:["update:modelValue"],setup(e,{emit:t}){const r=e,s=t,l=E(!1),{pane:o,dismiss:n}=or(()=>l.value,()=>l.value=!1),a=U(()=>r.seconds?["时","分","秒"]:["时","分"]),i=E([]);function d(h){const g=h===1?Math.max(1,Math.min(60,Math.round(r.step||1))):1;return Array.from({length:Math.ceil((h?60:24)/g)},($,w)=>String(w*g).padStart(2,"0"))}function u(){if(r.disabled)return;const h=(r.modelValue||r.min||"00:00").split(":");i.value=a.value.map((g,$)=>h[$]||"00"),l.value=!0,Ue(c)}function c(){const h=o.value,g=h&&typeof h=="object"&&"$el"in h?h.$el:h;if(g instanceof HTMLElement)for(const $ of g.querySelectorAll(".hx-time-col")){const w=$.querySelector(".hx-selected");if(!w)continue;const x=$.getBoundingClientRect(),H=w.getBoundingClientRect();$.scrollTop+=H.top-x.top-($.clientHeight-H.height)/2}}const v=U(()=>i.value.join(":")),k=U(()=>i.value.every((h,g)=>d(g).includes(h))&&v.value>=(r.min||"00:00")&&v.value<=(r.max||"23:59:59"));function m(h){!r.disabled&&(!h||k.value)&&(s("update:modelValue",h),l.value=!1)}return de(()=>r.disabled,n),(h,g)=>(f(),y("div",Lp,[p("button",{class:"hx-btn",disabled:h.disabled,"aria-expanded":l.value,onClick:u,type:"button"},q(h.label)+" · "+q(h.modelValue||"选择时间"),9,Rp),l.value?(f(),y("div",{key:0,class:"hx-shade",onClick:g[3]||(g[3]=Ge((...$)=>T(n)&&T(n)(...$),["self"]))},[p("div",{ref_key:"pane",ref:o,class:"hx-pane hx-time",role:"dialog","aria-label":h.label},[p("span",null,q(h.label),1),p("div",Ip,[(f(!0),y(z,null,Y(a.value,($,w)=>(f(),y("div",{key:$,class:"hx-time-col"},[p("span",null,q($),1),(f(!0),y(z,null,Y(d(w),x=>(f(),y("button",{key:x,class:Z(["hx-btn",{"hx-primary":i.value[w]===x,"hx-selected":i.value[w]===x}]),"aria-pressed":i.value[w]===x,onClick:H=>i.value[w]=x,type:"button"},q(x),11,jp))),128))]))),128))]),p("div",Op,[p("button",{class:"hx-btn",onClick:g[0]||(g[0]=$=>m("")),type:"button"},"清空"),p("button",{class:"hx-btn",onClick:g[1]||(g[1]=(...$)=>T(n)&&T(n)(...$)),type:"button"},"取消"),p("button",{class:"hx-btn hx-primary",disabled:!k.value,onClick:g[2]||(g[2]=$=>m(v.value)),type:"button"}," 确认 "+q(v.value),9,Fp)])],8,Bp)])):R("v-if",!0)]))}}),Np={class:"hx-calendar"},Up={class:"hx-line"},zp=["disabled"],Kp=["disabled"],Wp=["aria-label","aria-pressed","tabindex","disabled","onFocus","onKeydown","onClick"],Gp=["disabled"],lk=I({__name:"HnCalendar",props:{modelValue:{},min:{},max:{},marks:{},disabled:{type:Boolean}},emits:["update:modelValue"],setup(e,{emit:t}){const r=e,s=t,l=as(),o=Array.from("一二三四五六日"),n=E(l.slice(0,7)),a=U(()=>r.min||"1000-01-01"),i=U(()=>r.max||"9998-12-31"),d=U(()=>a.value.slice(0,7)),u=U(()=>i.value.slice(0,7));function c(_){const P=_.slice(0,7);n.value=P<d.value?d.value:P>u.value?u.value:P}de(()=>[r.modelValue,r.min,r.max],()=>c(kr(r.modelValue)?r.modelValue:l),{immediate:!0});const v=U(()=>Mn(n.value,a.value,i.value)),k=E(null),m=E(r.modelValue),h=U(()=>{var _,P,C,M;const G=W=>v.value.find(re=>re.value===W&&!re.disabled);return((_=G(m.value))==null?void 0:_.value)||((P=G(r.modelValue))==null?void 0:P.value)||((C=v.value.find(W=>!W.disabled&&!W.outside))==null?void 0:C.value)||((M=v.value.find(W=>!W.disabled))==null?void 0:M.value)||""});de(()=>r.modelValue,_=>{kr(_)&&(m.value=_)});function g(_){r.disabled||c(Dn(n.value,_))}function $(_,P){const C=new Date(_+"T00:00:00Z");return C.setUTCDate(C.getUTCDate()+P),C.toISOString().slice(0,10)}function w(_){const P=k.value,C=P&&typeof P=="object"&&"$el"in P?P.$el:P;if(C instanceof HTMLElement){const M=C.querySelector('[aria-label="'+_+'"]');M==null||M.focus()}}function x(_,P){const C=_.key==="ArrowLeft"?-1:_.key==="ArrowRight"?1:_.key==="ArrowUp"?-7:_.key==="ArrowDown"?7:0;if(!C)return;_.preventDefault();const M=$(P,C);M<a.value||M>i.value||(m.value=M,c(M),Ue(()=>w(M)))}function H(_){!r.disabled&&_>=a.value&&_<=i.value&&(m.value=_,c(_),s("update:modelValue",_))}return(_,P)=>(f(),y("div",Np,[p("div",Up,[p("button",{class:"hx-btn",disabled:_.disabled||n.value<=d.value,onClick:P[0]||(P[0]=C=>g(-1)),type:"button"},"上月",8,zp),p("span",null,q(n.value),1),p("button",{class:"hx-btn",disabled:_.disabled||n.value>=u.value,onClick:P[1]||(P[1]=C=>g(1)),type:"button"},"下月",8,Kp)]),p("div",{ref_key:"grid",ref:k,class:"hx-calendar-grid"},[(f(!0),y(z,null,Y(T(o),C=>(f(),y("span",{key:C},q(C),1))),128)),(f(!0),y(z,null,Y(v.value,C=>{var M,G;return f(),y("button",{key:C.value,class:Z(["hx-inline",{"hx-marked":(M=_.marks)==null?void 0:M.includes(C.value),"hx-current":_.modelValue===C.value,"hx-today":C.value===T(l)}]),"aria-label":C.value,"aria-pressed":C.value===_.modelValue,tabindex:C.value===h.value?0:-1,disabled:_.disabled||C.disabled,onFocus:W=>m.value=C.value,onKeydown:W=>x(W,C.value),onClick:W=>H(C.value),type:"button"},[te(q(C.day),1),(G=_.marks)!=null&&G.includes(C.value)?ae(_.$slots,"mark",{key:0,date:C.value}):R("v-if",!0)],42,Wp)}),128))],512),p("button",{class:"hx-inline",disabled:_.disabled||T(l)<a.value||T(l)>i.value,onClick:P[2]||(P[2]=C=>H(T(l))),type:"button"}," 今天 ",8,Gp)]))}}),Yp={class:"hx-line"},Jp=["disabled"],Zp=["disabled"],Xp={class:"hx-month-grid"},Qp=["aria-pressed","disabled","onClick"],ef=["disabled"],ok=I({__name:"HnYearMonthPicker",props:{modelValue:{},min:{},max:{},disabled:{type:Boolean}},emits:["update:modelValue"],setup(e,{emit:t}){const r=e,s=t,l=as().slice(0,7),o=U(()=>r.min||"1000-01"),n=U(()=>r.max||"9999-12"),a=E(0);Zo(()=>a.value=Math.min(+n.value.slice(0,4),Math.max(+o.value.slice(0,4),+(r.modelValue||l).slice(0,4))));const i=U(()=>Array.from({length:12},(c,v)=>a.value+"-"+String(v+1).padStart(2,"0")));function d(c){r.disabled||(a.value=Math.min(+n.value.slice(0,4),Math.max(+o.value.slice(0,4),a.value+c)))}function u(c){!r.disabled&&c>=o.value&&c<=n.value&&(a.value=+c.slice(0,4),s("update:modelValue",c))}return(c,v)=>(f(),y("div",null,[p("div",Yp,[p("button",{class:"hx-btn",disabled:c.disabled||a.value<=+o.value.slice(0,4),onClick:v[0]||(v[0]=k=>d(-1)),type:"button"},"上年",8,Jp),p("span",null,q(a.value)+" 年",1),p("button",{class:"hx-btn",disabled:c.disabled||a.value>=+n.value.slice(0,4),onClick:v[1]||(v[1]=k=>d(1)),type:"button"}," 下年 ",8,Zp)]),p("div",Xp,[(f(!0),y(z,null,Y(i.value,k=>(f(),y("button",{key:k,class:Z(["hx-btn",{"hx-primary":c.modelValue===k}]),"aria-pressed":c.modelValue===k,disabled:c.disabled||k<o.value||k>n.value,onClick:m=>u(k),type:"button"},q(k.slice(5))+"月 ",11,Qp))),128))]),p("button",{class:"hx-inline",disabled:c.disabled||T(l)<o.value||T(l)>n.value,onClick:v[2]||(v[2]=k=>u(T(l))),type:"button"}," 本月 ",8,ef)]))}});function On(e){const t=E([]),r=wa(Object.create(null)),s=E([]),l=E([]);let o=0;Ye(()=>o++),de(()=>[e.nodes,e.load],()=>{o++,r.value=Object.create(null),s.value=[],l.value=[],t.value=[]});function n(u){return Object.hasOwn(r.value,u.key)?r.value[u.key]:u.children||[]}async function a(u){const c=u.key;if(!(u.disabled||s.value.includes(c))){if(t.value.includes(c)){t.value=t.value.filter(v=>v!==c);return}if(u.lazy&&e.load&&!Object.hasOwn(r.value,c)){const v=o;s.value.push(c),l.value=l.value.filter(k=>k!==c);try{const k=await e.load(u);if(v!==o)return;r.value={...r.value,[c]:k}}catch{v===o&&l.value.push(c);return}finally{v===o&&(s.value=s.value.filter(k=>k!==c))}}t.value.push(c)}}function i(u){if(u.disabled)return[];const c=n(u);return c.length?c.flatMap(i):u.lazy&&!Object.hasOwn(r.value,u.key)?[]:[u.key]}return{rows:U(()=>{var u;const c=(u=e.query)==null?void 0:u.trim().toLowerCase(),v=[];function k(m,h){for(const g of m){const $=n(g),w=t.value.includes(g.key);(!c||g.label.toLowerCase().includes(c))&&v.push({node:g,depth:h,branch:!!$.length||!!g.lazy,expanded:w}),(c||w)&&k($,h+1)}}return k(e.nodes,0),v}),open:t,toggle:a,leaves:i,busy:s,errors:l,children:n,loaded:r}}const tf={role:"tree"},rf=["disabled","aria-expanded","onClick"],sf=["aria-level","aria-checked","disabled","onKeydown","onClick"],lf=I({__name:"HnTree",props:{nodes:{},modelValue:{},load:{type:Function},query:{},single:{type:Boolean}},emits:["update:modelValue"],setup(e,{emit:t}){const r=e,s=t,{rows:l,toggle:o,leaves:n,busy:a,errors:i,open:d,children:u,loaded:c}=On(r);function v($){const w=r.single?[$.key]:n($),x=w.filter(H=>r.modelValue.includes(H)).length;return x?x===w.length?!0:"mixed":!1}function k($){if($.disabled)return;if(r.single){s("update:modelValue",[$.key]);return}const w=n($);w.length&&s("update:modelValue",v($)===!0?r.modelValue.filter(x=>!w.includes(x)):[...new Set([...r.modelValue,...w])])}function m($){const w=new Map,x=_=>{for(const P of _){const C=u(P);if(C.length){const M=n(P);M.length&&w.set(P.key,M)}x(C)}};if(x(r.nodes),!$.some(_=>w.has(_)))return $;const H=[];for(const _ of $)for(const P of w.get(_)||[_])H.includes(P)||H.push(P);return H}function h(){if(r.single)return;const $=m(r.modelValue);$.length===r.modelValue.length&&$.every((w,x)=>w===r.modelValue[x])||s("update:modelValue",$)}de([c,()=>r.modelValue],h,{deep:!0}),et(h);function g($,w){($.key==="ArrowRight"&&!d.value.includes(w.key)||$.key==="ArrowLeft"&&d.value.includes(w.key))&&o(w)}return($,w)=>(f(),y("div",tf,[(f(!0),y(z,null,Y(T(l),x=>(f(),y("div",{class:"hx-tree-row",key:x.node.key,style:_e({paddingLeft:x.depth*16+"px"})},[x.branch?(f(),y("button",{key:0,class:"hx-inline",disabled:x.node.disabled||T(a).includes(x.node.key),"aria-expanded":x.expanded,onClick:H=>T(o)(x.node),type:"button"},q(T(a).includes(x.node.key)?"加载中":T(i).includes(x.node.key)?"重试":x.expanded?"收起":"展开"),9,rf)):R("v-if",!0),p("button",{class:"hx-inline",role:"treeitem","aria-level":x.depth+1,"aria-checked":v(x.node),disabled:x.node.disabled,onKeydown:H=>g(H,x.node),onClick:H=>k(x.node),type:"button"},q(v(x.node)==="mixed"?"部分 · ":v(x.node)?"已选 · ":"")+q(x.node.label),41,sf)],4))),128))]))}}),of={class:"hx-badge-wrap"},nf=["aria-label"],nk=I({__name:"HnBadge",props:{value:{},max:{},dot:{type:Boolean},label:{}},setup(e){return(t,r)=>(f(),y("div",of,[ae(t.$slots,"default"),p("span",{class:Z(["hx-badge",{"hx-dot":t.dot}]),"aria-label":t.label||String(t.value??"新消息")},q(t.dot?"":typeof t.value=="number"&&t.value>(t.max??99)?(t.max??99)+"+":t.value),11,nf)]))}}),af=["aria-label"],uf=["src","alt"],ak=I({__name:"HnAvatar",props:{src:{},name:{},size:{},square:{type:Boolean},stacked:{type:Boolean}},setup(e){const t=e,r=E(!1);de(()=>t.src,()=>r.value=!1);const s=U(()=>({width:(t.size||40)+"px",height:(t.size||40)+"px",borderRadius:t.square?"20%":"50%"}));return(l,o)=>(f(),y("div",{class:Z(["hx-avatar",{"hx-avatar-stack":l.stacked}]),style:_e(s.value),"aria-label":l.name},[l.src&&!r.value?(f(),y("img",{key:0,class:"hx-photo",src:l.src,alt:l.name,onError:o[0]||(o[0]=n=>r.value=!0)},null,40,uf)):ae(l.$slots,"default",{key:1},()=>[te(q(Array.from(l.name)[0]||"?"),1)])],14,af))}}),df={role:"list"},cf={class:"hx-type-muted"},pf={key:0,role:"status"},ff={key:1},ik=I({__name:"HnList",props:{items:{},loading:{type:Boolean},more:{type:Boolean}},emits:["more"],setup(e,{emit:t}){const r=t;return(s,l)=>(f(),y("div",df,[(f(!0),y(z,null,Y(s.items,o=>(f(),y("div",{key:o.key,class:"hx-entry",role:"listitem"},[ae(s.$slots,"default",{item:o},()=>[p("span",null,q(o.title),1),p("div",cf,q(o.description),1)])]))),128)),s.loading?(f(),y("div",pf,[ae(s.$slots,"loading",{},()=>[te("加载中…")])])):s.items.length?s.more?(f(),y("button",{key:2,class:"hx-inline",onClick:l[0]||(l[0]=o=>r("more")),type:"button"},[ae(s.$slots,"more",{},()=>[te("加载更多")])])):R("v-if",!0):(f(),y("div",ff,[ae(s.$slots,"empty",{},()=>[te("暂无记录")])]))]))}}),mf={class:"hx-type-muted"},uk=I({__name:"HnDescriptions",props:{items:{},columns:{},placeholder:{}},setup(e){const t=e,r=qs(),s=U(()=>r.value?1:Math.min(6,Math.max(1,Math.floor(t.columns||2))));return(l,o)=>(f(),y("div",{class:"hx-desc",style:_e({gridTemplateColumns:"repeat("+s.value+",minmax(0,1fr))"})},[(f(!0),y(z,null,Y(l.items,n=>(f(),y("div",{key:n.label,style:_e({gridColumn:"span "+Math.min(s.value,Math.max(1,n.span||1))})},[p("div",mf,q(n.label),1),p("span",null,q(n.value==null||n.value===""?l.placeholder||"—":n.value),1)],4))),128))],4))}}),yf={class:"hx-type-muted"},vf={class:"hx-figure"},hf={key:0},kf={class:"hx-type-muted"},dk=I({__name:"HnStatistic",props:{label:{},value:{},precision:{},trend:{},description:{}},setup(e){const t=e,r=U(()=>{const l=t.trend;return l==null||!Number.isFinite(l)?"":(l>0?"增长":l<0?"下降":"持平")+" "+Math.abs(l)+"%"}),s=U(()=>{if(!Number.isFinite(t.value))return"—";const[l,o]=t.value.toFixed(Math.max(0,Math.min(12,t.precision??0))).split(".");return l.replace(/\B(?=(\d{3})+(?!\d))/g,",")+(o?"."+o:"")});return(l,o)=>(f(),y("div",null,[p("div",yf,q(l.label),1),p("div",vf,q(s.value),1),r.value?(f(),y("span",hf,q(r.value),1)):R("v-if",!0),p("div",kf,q(l.description),1)]))}}),gf={class:"hx-type-muted"},ck=I({__name:"HnTimeline",props:{items:{}},setup(e){return(t,r)=>(f(),y("div",null,[(f(!0),y(z,null,Y(t.items,s=>(f(),y("div",{key:s.key,class:"hx-event"},[p("div",gf,q(s.time)+" · "+q(s.status||"记录"),1),p("span",null,q(s.title),1),ae(t.$slots,"default",{item:s})]))),128))]))}}),bf=["aria-expanded","disabled","onClick"],xf={key:0},pk=I({__name:"HnCollapse",props:{modelValue:{},items:{},accordion:{type:Boolean},destroy:{type:Boolean}},emits:["update:modelValue"],setup(e,{emit:t}){const r=e,s=t;function l(o){const n=r.modelValue;s("update:modelValue",n.includes(o)?n.filter(a=>a!==o):r.accordion?[o]:[...n,o])}return(o,n)=>(f(),y("div",null,[(f(!0),y(z,null,Y(o.items,a=>(f(),y("div",{key:a.key,class:"hx-entry"},[p("button",{class:"hx-inline hx-link-block","aria-expanded":o.modelValue.includes(a.key),disabled:a.disabled,onClick:i=>l(a.key),type:"button"},[ae(o.$slots,"title",{item:a},()=>[te(q(a.title),1)]),p("span",null,q(o.modelValue.includes(a.key)?" · 收起":" · 展开"),1)],8,bf),!o.destroy||o.modelValue.includes(a.key)?Ft((f(),y("div",xf,[ae(o.$slots,"default",{item:a},()=>[te(q(a.content),1)])],512)),[[bs,o.modelValue.includes(a.key)]]):R("v-if",!0)]))),128))]))}}),_f=["aria-label","aria-valuenow"],qf={key:1,class:"hx-meter"},fk=I({__name:"HnProgress",props:{value:{},label:{},circle:{type:Boolean},threshold:{}},setup(e){const t=e,r=U(()=>{if(!(t.value==null||!Number.isFinite(t.value)))return Math.max(0,Math.min(100,t.value))});return(s,l)=>(f(),y("div",{class:"hx-space",role:"progressbar","aria-label":s.label,"aria-valuenow":r.value},[s.circle?(f(),y("div",{key:0,class:"hx-ring",style:_e({background:"conic-gradient(var(--hn-accent) "+(r.value??25)+"%,var(--hn-line) 0)"})},null,4)):(f(),y("div",qf,[p("div",{class:Z(["hx-fill",{"hx-busy-fill":r.value==null}]),style:_e({width:(r.value??33)+"%"})},null,6)])),p("span",null,q(s.label)+" · "+q(r.value==null?"处理中":r.value+"%")+q(r.value!=null&&s.threshold!=null&&r.value>=s.threshold?" · 已达标":""),1)],8,_f))}}),Hf=["scroll-top"],mk=I({__name:"HnVirtualList",props:{items:{},height:{},rowHeight:{},index:{},more:{type:Boolean}},emits:["more"],setup(e,{expose:t,emit:r}){const s=e,l=r,o=E(),n=U(()=>Math.max(16,s.rowHeight||44)),a=U(()=>Math.max(40,s.height||240)),i=U(()=>Math.max(0,s.items.length*n.value-a.value)),d=U(()=>Math.min(i.value,Math.max(0,(s.index||0)*n.value))),u=E(d.value),c=E(d.value);let v=!0;function k(){const P=o.value;if(P instanceof HTMLElement)return P;const C=P&&typeof P=="object"&&"$el"in P?P.$el:P;if(C instanceof HTMLElement)return C.querySelector(".uni-scroll-view > .uni-scroll-view")??C}function m(){const P=k();return P?P.scrollHeight<=P.clientHeight+1:s.items.length*n.value<=a.value}function h(){!s.more||!v||(v=!1,l("more"))}function g(P){u.value=P,c.value=P;const C=k();C&&(C.scrollTop=P)}function $(P){const C=Math.min(i.value,Math.max(0,(Number(P)||0)*n.value));u.value=C;const M=k();if(M){M.scrollTop=C,c.value=C;return}c.value===C?(c.value=C>0?C-1:1,Ue(()=>c.value=C)):c.value=C}t({scrollTo:$});function w(){Ue(()=>{s.more&&m()&&h()})}de(d,P=>g(P),{flush:"post"}),de(()=>s.items.length,()=>{v=!0,u.value=Math.min(u.value,i.value),c.value=Math.min(c.value,i.value),w()}),et(()=>{g(d.value),w()});const x=U(()=>Math.max(0,Math.floor(u.value/n.value)-3)),H=U(()=>s.items.slice(x.value,x.value+Math.ceil(a.value/n.value)+7));function _(P){var C,M;const G=((C=P.detail)==null?void 0:C.scrollTop)??((M=P.target)==null?void 0:M.scrollTop)??0;u.value=G;const W=s.items.length*n.value-(G+a.value);W>n.value?v=!0:W<=n.value&&h()}return(P,C)=>(f(),y("div",{ref_key:"box",ref:o,class:"hx-window","scroll-y":"","scroll-top":c.value,style:_e({height:a.value+"px"}),onScroll:_},[p("div",{style:_e({height:P.items.length*n.value+"px",boxSizing:"border-box",paddingTop:x.value*n.value+"px"})},[(f(!0),y(z,null,Y(H.value,M=>(f(),y("div",{key:M.key,class:"hx-virtual-item",style:_e({height:n.value+"px"})},[ae(P.$slots,"default",{item:M},()=>[te(q(M.label),1)])],4))),128))],4)],44,Hf))}}),wf=["src","alt","loading"],$f={key:1,class:"hx-image-placeholder"},yk=I({__name:"HnImage",props:{src:{},alt:{},ratio:{},preview:{type:Boolean},lazy:{type:Boolean}},emits:["preview"],setup(e,{emit:t}){const r=e,s=t,l=E(!1),o=E(!1);return de(()=>r.src,()=>{l.value=o.value=!1}),(n,a)=>(f(),y("div",{class:"hx-picture",style:_e({aspectRatio:String(n.ratio||1.5)})},[n.src&&!l.value?(f(),y("img",{key:0,class:"hx-photo",src:n.src,alt:n.alt,loading:n.lazy?"lazy":"eager",onLoad:a[0]||(a[0]=i=>o.value=!0),onError:a[1]||(a[1]=i=>l.value=!0)},null,40,wf)):R("v-if",!0),o.value?R("v-if",!0):(f(),y("div",$f,[ae(n.$slots,"placeholder",{},()=>[te(q(l.value||!n.src?"图片不可用":"加载中…"),1)])])),n.preview&&o.value?(f(),y("button",{key:2,class:"hx-btn hx-zoom",onClick:a[2]||(a[2]=i=>s("preview",n.src)),type:"button"}," 预览 ")):R("v-if",!0)],4))}}),Vf={class:"hx-notices","aria-live":"polite"},Pf={class:"hx-line"},Tf={class:"hx-heading"},Cf=p("span",{class:"hx-notice-dot","aria-hidden":"true"},null,-1),Sf=["onClick"],Ef=p("span",{class:"hx-dismiss-stroke"},null,-1),Df=p("span",{class:"hx-dismiss-stroke"},null,-1),Mf=[Ef,Df],Af={class:"hx-notice-body"},vk=I({__name:"HnNotification",props:{items:{}},emits:["close"],setup(e,{emit:t}){const r=e,s=t,l=U(()=>Array.from(new Map(r.items.map(a=>[a.key,a])).values())),o=new Map;function n(a){clearTimeout(o.get(a)),o.delete(a),s("close",a)}return de(l,(a,i)=>{for(const[d,u]of o)a.some(c=>c.key===d&&(i==null?void 0:i.includes(c)))||(clearTimeout(u),o.delete(d));for(const d of a)!o.has(d.key)&&(d.duration??4500)>0&&o.set(d.key,setTimeout(()=>n(d.key),d.duration??4500))},{immediate:!0}),Ye(()=>o.forEach(a=>clearTimeout(a))),(a,i)=>(f(),y("div",Vf,[(f(!0),y(z,null,Y(l.value,d=>(f(),y("div",{class:Z(["hx-notice","hx-notice-"+(d.kind||"info")]),key:d.key},[p("div",Pf,[p("div",Tf,[Cf,p("span",null,q(d.kind==="error"?"错误":d.kind==="success"?"成功":"通知")+" · "+q(d.title),1)]),p("button",{class:"hx-inline hx-dismiss","aria-label":"关闭通知",onClick:u=>n(d.key),type:"button"},Mf,8,Sf)]),p("div",Af,q(d.message),1)],2))),128))]))}}),Lf=["aria-label"],Rf={class:"hx-line hx-drawer-head"},Bf={class:"hx-heading"},If=p("span",{class:"hx-dismiss-stroke"},null,-1),jf=p("span",{class:"hx-dismiss-stroke"},null,-1),Of=[If,jf],Ff={class:"hx-drawer-body"},hk=I({__name:"HnDrawer",props:{modelValue:{type:Boolean},title:{},side:{}},emits:["update:modelValue","cancel"],setup(e,{emit:t}){const r=e,s=t,{pane:l,dismiss:o}=or(()=>r.modelValue,()=>{s("update:modelValue",!1),s("cancel")});return(n,a)=>n.modelValue?(f(),y("div",{key:0,class:Z(["hx-shade hx-drawer","hx-drawer-"+(n.side||"right")]),onClick:a[2]||(a[2]=(...i)=>T(o)&&T(o)(...i))},[p("div",{ref_key:"pane",ref:l,class:"hx-drawer-sheet",role:"dialog","aria-modal":"true","aria-label":n.title,onClick:a[1]||(a[1]=Ge(()=>{},["stop"]))},[p("div",Rf,[p("span",Bf,q(n.title),1),p("button",{class:"hx-inline hx-dismiss","aria-label":"关闭抽屉",onClick:a[0]||(a[0]=(...i)=>T(o)&&T(o)(...i)),type:"button"},Of)]),p("div",Ff,[ae(n.$slots,"default")])],8,Lf)],2)):R("v-if",!0)}}),cr=[];function Hs(e,t,r=!0){const s=E(),l=E();let o;return de(e,n=>{var a;if(o==null||o(),o=void 0,!n)return;const i=g=>g&&typeof g=="object"&&"$el"in g?g.$el:g,d=i(s.value),u=i(l.value);if(!(d instanceof HTMLElement)||!(u instanceof HTMLElement))return;const c=d.querySelector("button,uni-button"),v=()=>{const g=d.getBoundingClientRect(),$=u.offsetWidth,w=u.offsetHeight;u.style.left=Math.max(8,Math.min(g.left,innerWidth-$-8))+"px",u.style.top=(innerHeight-g.bottom>w+12?g.bottom+6:g.top>w+12?g.top-w-6:Math.max(8,(innerHeight-w)/2))+"px"},k=()=>cr[cr.length-1]===t,m=g=>{k()&&g.target instanceof Node&&!d.contains(g.target)&&t()},h=g=>{if(k()&&(g.key==="Escape"&&(g.stopImmediatePropagation(),g.preventDefault(),t(),c==null||c.focus()),g.key==="ArrowDown"||g.key==="ArrowUp")){const $=Array.from(u.querySelectorAll("button:not([disabled]),uni-button:not([disabled])"));$.length&&(g.preventDefault(),$[($.indexOf(document.activeElement)+(g.key==="ArrowDown"?1:-1)+$.length)%$.length].focus())}};cr.push(t),v(),r&&((a=u.querySelector("button:not([disabled]),uni-button:not([disabled])"))==null||a.focus({preventScroll:!0})),document.addEventListener("pointerdown",m,!0),document.addEventListener("keydown",h,!0),window.addEventListener("resize",v),window.addEventListener("scroll",v,!0),o=()=>{const g=cr.indexOf(t);g>=0&&cr.splice(g,1),document.removeEventListener("pointerdown",m,!0),document.removeEventListener("keydown",h,!0),window.removeEventListener("resize",v),window.removeEventListener("scroll",v,!0),r&&document.activeElement===document.body&&(c==null||c.focus({preventScroll:!0}))}},{flush:"post"}),Ye(()=>o==null?void 0:o()),{root:s,panel:l}}function Nf(e,t=!0){if(typeof window<"u"){const r=e?document.getElementById(e):window;if(!r)return!1;const s=t&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches?"smooth":"instant";return r instanceof HTMLElement?r.scrollIntoView({behavior:s}):r.scrollTo({top:0,behavior:s}),!0}return!1}function Uf(){return matchMedia("(hover:hover)").matches}function Fn(e){var t;if(e&&typeof document<"u"){const r=(t=document.getElementById(e))==null?void 0:t.getBoundingClientRect();if(r)return{top:r.top+"px",left:r.left+"px",width:r.width+"px",height:r.height+"px"}}return null}const zf={key:0,class:"hx-error"},Kf={class:"hx-actions"},Wf=["disabled"],Gf=["disabled"],kk=I({__name:"HnPopconfirm",props:{label:{},message:{},danger:{type:Boolean},confirm:{type:Function}},emits:["confirmed"],setup(e,{emit:t}){const r=e,s=t,l=E(!1);function o(){i.value||(l.value=!1)}const{root:n,panel:a}=Hs(l,o),i=E(!1),d=E(!1),u=nr();async function c(){if(i.value)return;i.value=!0;const v=await u.run(async()=>{var k;return(k=r.confirm)==null?void 0:k.call(r)});i.value=!1,d.value=v.status!=="success",d.value||(s("confirmed"),o())}return(v,k)=>(f(),y("div",{ref_key:"root",ref:n,class:"hx-anchor"},[p("button",{class:"hx-btn",onClick:k[0]||(k[0]=m=>l.value=!0),type:"button"},q(v.label),1),l.value?(f(),y("div",{key:0,ref_key:"panel",ref:a,role:"dialog",class:"hx-float"},[p("span",null,q(v.message),1),d.value?(f(),y("span",zf,"操作失败，请重试")):R("v-if",!0),p("div",Kf,[p("button",{class:"hx-btn",disabled:i.value,onClick:o,type:"button"},"取消",8,Wf),p("button",{class:Z(["hx-btn",v.danger?"hx-destructive":"hx-primary"]),disabled:i.value,onClick:c,type:"button"},q(i.value?"处理中":"确认"),11,Gf)])],512)):R("v-if",!0)],512))}}),Yf=["role"],Jf={class:"hx-heading"},gk=I({__name:"HnAlert",props:{title:{},message:{},kind:{},closable:{type:Boolean}},emits:["close"],setup(e,{emit:t}){const r=e,s=t,l=E(!1);return de([()=>r.title,()=>r.message],()=>{l.value=!1}),(o,n)=>l.value?R("v-if",!0):(f(),y("div",{key:0,class:"hx-alert",role:o.kind==="error"?"alert":"status"},[p("span",Jf,q(o.kind==="error"?"错误":o.kind==="success"?"成功":"提示")+" · "+q(o.title),1),p("div",null,q(o.message),1),ae(o.$slots,"default"),o.closable?(f(),y("button",{key:0,class:"hx-inline",onClick:n[0]||(n[0]=a=>{l.value=!0,s("close")}),type:"button"}," 关闭 ")):R("v-if",!0)],8,Yf))}}),Zf={class:"hx-result"},Xf={class:"hx-type-muted"},Qf={class:"hx-heading"},em={class:"hx-space"},bk=I({__name:"HnResult",props:{title:{},description:{},status:{},action:{},secondary:{}},emits:["action","secondary"],setup(e,{emit:t}){const r=t;return(s,l)=>(f(),y("div",Zf,[p("span",Xf,q(s.status==="success"?"已完成":s.status==="error"?"操作失败":"无权限"),1),p("div",Qf,q(s.title),1),p("span",null,q(s.description),1),p("div",em,[p("button",{class:"hx-btn hx-primary",onClick:l[0]||(l[0]=o=>r("action")),type:"button"},q(s.action),1),s.secondary?(f(),y("button",{key:0,class:"hx-btn",onClick:l[1]||(l[1]=o=>r("secondary")),type:"button"},q(s.secondary),1)):R("v-if",!0)])]))}}),tm=["aria-label"],xk=I({__name:"HnTooltip",props:{label:{},content:{}},setup(e){const t=E(!1);function r(){t.value=!1}const{root:s,panel:l}=Hs(t,r,!1);let o=0;function n(){o=Date.now(),t.value=!0}function a(){t.value=!t.value||Uf()||Date.now()-o<250}return(i,d)=>(f(),y("div",{ref_key:"root",ref:s,class:"hx-anchor",onMouseenter:d[1]||(d[1]=u=>t.value=!0),onMouseleave:r},[p("button",{class:"hx-inline",tabindex:"0","aria-label":i.label+" "+i.content,onFocus:n,onBlur:r,onLongpress:d[0]||(d[0]=u=>t.value=!0),onClick:a,type:"button"},q(i.label),41,tm),t.value?(f(),y("div",{key:0,ref_key:"panel",ref:l,role:"tooltip",class:"hx-float",onClick:r},q(i.content),513)):R("v-if",!0)],544))}}),rm=["aria-expanded"],_k=I({__name:"HnPopover",props:{label:{},hover:{type:Boolean}},setup(e){const t=e,r=E(!1);let s=!1;function l(){r.value=!1,s=!1}function o(){!t.hover||r.value||(s=!0,r.value=!0)}function n(){t.hover&&s&&l()}function a(){r.value?s?s=!1:l():(s=!1,r.value=!0)}const{root:i,panel:d}=Hs(r,l,!t.hover);return(u,c)=>(f(),y("div",{ref_key:"root",ref:i,class:"hx-anchor",onMouseenter:o,onMouseleave:n},[p("button",{class:"hx-btn","aria-expanded":r.value,onClick:a,type:"button"},q(u.label),9,rm),r.value?(f(),y("div",{key:0,ref_key:"panel",ref:d,class:"hx-float"},[ae(u.$slots,"default"),p("button",{class:"hx-inline",onClick:l,type:"button"},"关闭")],512)):R("v-if",!0)],544))}}),sm={key:0,class:"hx-guide"},lm={class:"hx-tour"},om={class:"hx-heading"},nm={key:0,class:"hx-type-muted"},am={class:"hx-space"},qk=I({__name:"HnTour",props:{modelValue:{type:Boolean},steps:{}},emits:["update:modelValue","finish"],setup(e,{emit:t}){const r=e,s=t,l=E(0),o=U(()=>r.steps[l.value]),n=E(null);let a,i=!1;function d(){var m;n.value=r.modelValue?Fn((m=o.value)==null?void 0:m.target):null}function u(){a===void 0&&(a=requestAnimationFrame(()=>{a=void 0,d()}))}function c(m){typeof window>"u"||i===m||(i=m,m?(window.addEventListener("scroll",u,!0),window.addEventListener("resize",u)):(window.removeEventListener("scroll",u,!0),window.removeEventListener("resize",u),a!==void 0&&(cancelAnimationFrame(a),a=void 0)))}de(()=>r.modelValue,(m,h)=>{m?(h||(l.value=0),c(!0),d()):(c(!1),n.value=null)},{immediate:!0}),de(()=>r.steps.length,m=>{l.value>m-1&&(l.value=Math.max(0,m-1))}),de(()=>{var m;return[l.value,(m=o.value)==null?void 0:m.target,r.steps.length,r.modelValue]},()=>{r.modelValue&&d()},{flush:"post"}),Ye(()=>c(!1));function v(){l.value===r.steps.length-1?k(!0):l.value++}function k(m){s("update:modelValue",!1),s("finish",m)}return(m,h)=>m.modelValue&&o.value?(f(),y("div",sm,[n.value?(f(),y("div",{key:0,class:"hx-highlight",style:_e(n.value)},null,4)):R("v-if",!0),p("div",lm,[p("div",om,q(l.value+1)+" / "+q(m.steps.length)+" · "+q(o.value.title),1),p("div",null,q(o.value.message),1),o.value.target&&!n.value?(f(),y("span",nm,"当前使用步骤说明")):R("v-if",!0),p("div",am,[p("button",{class:"hx-inline",onClick:h[0]||(h[0]=g=>k(!1)),type:"button"},"跳过"),l.value?(f(),y("button",{key:0,class:"hx-btn",onClick:h[1]||(h[1]=g=>l.value--),type:"button"},"上一步")):R("v-if",!0),p("button",{class:"hx-btn hx-primary",onClick:v,type:"button"},q(l.value===m.steps.length-1?"完成":"下一步"),1)])])])):R("v-if",!0)}});function al(e,t="button:not([disabled]),uni-button:not([disabled])"){if(!["ArrowDown","ArrowRight","ArrowUp","ArrowLeft","Home","End"].includes(e.key))return;const r=e.currentTarget;if(!(r instanceof HTMLElement))return;const s=r.closest("[role=tablist]")||r,l=Array.from(s.querySelectorAll(t));if(!l.length)return;const o=l.findIndex(a=>a===e.target||a.contains(e.target)),n=e.key==="Home"?0:e.key==="End"?l.length-1:(o+l.length+(["ArrowDown","ArrowRight"].includes(e.key)?1:-1))%l.length;return e.preventDefault(),l[n].focus(),n}function Nn(e,t){let r;et(()=>{const s=t==null?void 0:t(),l=s?document.getElementById(s):window;if(!l)return;const o=()=>e(l instanceof HTMLElement?l.scrollTop:window.scrollY);o(),l.addEventListener("scroll",o,{passive:!0}),r=()=>l.removeEventListener("scroll",o)}),Ye(()=>r==null?void 0:r())}async function im(e){return typeof uni<"u"&&/^[a-zA-Z][\w-]*$/.test(e)?new Promise(t=>uni.pageScrollTo({selector:"#"+e,duration:200,success:()=>t(!0),fail:()=>t(!1)})):!1}function um(e,t=!1){typeof uni<"u"&&!e&&uni.pageScrollTo({scrollTop:0,duration:t?0:200});const r=e?document.getElementById(e):window;r==null||r.scrollTo({top:0,behavior:t||matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}const dm=["aria-label"],cm=["aria-expanded","onClick"],pm=["disabled","aria-current","aria-label","onClick"],Hk=I({__name:"HnMenu",props:{modelValue:{},items:{},horizontal:{type:Boolean},collapsed:{type:Boolean},label:{}},emits:["update:modelValue"],setup(e,{emit:t}){const r=e,s=t,l=E([]),o=U(()=>Array.from(new Set(r.items.map(a=>a.group||"")),a=>({key:a,items:r.items.filter(i=>(i.group||"")===a)})));function n(a){l.value=l.value.includes(a)?l.value.filter(i=>i!==a):[...l.value,a]}return(a,i)=>(f(),y("div",{role:"navigation","aria-label":a.label||"菜单",class:Z(a.horizontal?"hx-segments":"hx-field"),onKeydown:i[0]||(i[0]=(...d)=>T(al)&&T(al)(...d))},[(f(!0),y(z,null,Y(o.value,d=>(f(),y("div",{key:d.key},[d.key?(f(),y("button",{key:0,class:"hx-inline","aria-expanded":!l.value.includes(d.key),onClick:u=>n(d.key),type:"button"},q(d.key),9,cm)):R("v-if",!0),l.value.includes(d.key)?R("v-if",!0):(f(),y("div",{key:1,class:Z(a.horizontal?"hx-space":"hx-field")},[(f(!0),y(z,null,Y(d.items,u=>(f(),y("button",{key:u.key,class:Z(["hx-btn",{"hx-primary":a.modelValue===u.key}]),disabled:u.disabled,"aria-current":a.modelValue===u.key,"aria-label":u.label,onClick:c=>s("update:modelValue",u.key),type:"button"},q(a.collapsed?u.label.slice(0,1):u.label),11,pm))),128))],2))]))),128))],42,dm))}}),fm={class:"hx-segments",role:"tablist"},mm=["id","aria-controls","aria-selected","tabindex","onKeydown","onClick"],ym=["aria-label","onClick"],vm=["id","aria-labelledby"],wk=I({__name:"HnTabs",props:{modelValue:{},items:{},keep:{type:Boolean},id:{}},emits:["update:modelValue","close"],setup(e,{emit:t}){const r=e,s=t,l=E([]),o=U(()=>r.items.findIndex(i=>i.key===r.modelValue)),n=U(()=>{var i;return o.value>=0?r.items[o.value].key:(i=r.items[0])==null?void 0:i.key});de(()=>r.modelValue,i=>{l.value.includes(i)||l.value.push(i)},{immediate:!0});function a(i,d){const u=al(i,"[role=tab]");u!=null&&r.items[u]&&s("update:modelValue",r.items[u].key),i.key==="Delete"&&r.items.some(c=>c.key===d&&c.closable)&&s("close",d)}return(i,d)=>(f(),y("div",null,[p("div",fm,[(f(!0),y(z,null,Y(i.items,u=>(f(),y("div",{key:u.key,class:"hx-space"},[p("button",{role:"tab",class:Z(["hx-btn",{"hx-primary":i.modelValue===u.key}]),id:i.id+"-tab-"+u.key,"aria-controls":i.id+"-panel-"+u.key,"aria-selected":i.modelValue===u.key,tabindex:u.key===n.value?0:-1,onKeydown:c=>a(c,u.key),onClick:c=>s("update:modelValue",u.key),type:"button"},q(u.label),43,mm),u.closable?(f(),y("button",{key:0,class:"hx-inline","aria-label":"关闭"+u.label,onClick:c=>s("close",u.key),type:"button"}," 关闭 ",8,ym)):R("v-if",!0)]))),128))]),(f(!0),y(z,null,Y(i.items,u=>(f(),y("div",{key:u.key},[u.key===i.modelValue||i.keep&&l.value.includes(u.key)?Ft((f(),y("div",{key:0,role:"tabpanel",class:"hx-tab-content",id:i.id+"-panel-"+u.key,"aria-labelledby":i.id+"-tab-"+u.key},[ae(i.$slots,"default",{item:u},()=>[te(q(u.label),1)])],8,vm)),[[bs,u.key===i.modelValue]]):R("v-if",!0)]))),128))]))}}),hm={class:"hx-space",role:"navigation","aria-label":"面包屑"},km=["onClick"],gm={key:2,"aria-current":"page"},bm={key:3,"aria-hidden":"true"},$k=I({__name:"HnBreadcrumb",props:{items:{},max:{}},emits:["select"],setup(e,{emit:t}){const r=e,s=t,l=E(!1),o=U(()=>Math.max(3,r.max||5)),n=U(()=>!l.value&&r.items.length>o.value),a=U(()=>{const d=r.items.map((c,v)=>({index:v,label:c,more:!1}));if(!n.value)return d;const u=r.items.length-o.value+2;return[d[0],{index:1,label:"",more:!0},...d.slice(u)]}),i=U(()=>r.items.join(""));return de(()=>i.value+""+r.items.length+""+(r.max??""),()=>{l.value=!1}),(d,u)=>(f(),y("div",hm,[(f(!0),y(z,null,Y(a.value,c=>(f(),y("div",{key:c.index,class:"hx-space"},[c.more?(f(),y("button",{key:0,class:"hx-inline","aria-expanded":"false",onClick:u[0]||(u[0]=v=>l.value=!0),type:"button"}," 更多层级")):c.index<d.items.length-1?(f(),y("button",{key:1,class:"hx-inline",onClick:v=>s("select",c.index),type:"button"},q(c.label),9,km)):R("v-if",!0),c.index===d.items.length-1?(f(),y("span",gm,q(c.label),1)):(f(),y("span",bm,"/"))]))),128))]))}}),xm=["aria-current","disabled","onClick"],_m={class:"hx-step-number","aria-hidden":"true"},Vk=I({__name:"HnSteps",props:{items:{},current:{},error:{type:Boolean},vertical:{type:Boolean},clickable:{type:Boolean}},emits:["select"],setup(e,{emit:t}){const r=t;return(s,l)=>(f(),y("div",{class:Z(["hx-steps",{"hx-steps-vertical":s.vertical}])},[(f(!0),y(z,null,Y(s.items,(o,n)=>(f(),y("button",{key:n,class:Z(["hx-step",{"hx-step-current":s.current===n,"hx-step-error":s.current===n&&s.error,"hx-step-done":n<s.current}]),"aria-current":s.current===n?"step":void 0,disabled:!s.clickable||n>s.current,onClick:a=>s.clickable&&n<=s.current&&r("select",n),type:"button"},[p("span",_m,q(n+1),1),p("span",null,q(o)+" · "+q(n<s.current?"完成":n===s.current?s.error?"错误":"当前":"待办"),1)],10,xm))),128))],2))}}),qm={class:"hx-space",role:"navigation"},Hm=["aria-current","onClick"],wm={key:0,role:"status"},Pk=I({__name:"HnAnchor",props:{items:{},current:{}},emits:["select","missing"],setup(e,{emit:t}){const r=e,s=t,l=E(!1),o=E("");Nn(()=>{var a;const i=r.items.filter(d=>{var u;return parseFloat(((u=Fn(d.id))==null?void 0:u.top)||"9999")<=100});o.value=((a=i.at(-1))==null?void 0:a.id)||""});async function n(a){l.value=!Nf(a)&&!await im(a),s("select",a),l.value&&s("missing",a)}return(a,i)=>(f(),y("div",qm,[(f(!0),y(z,null,Y(a.items,d=>(f(),y("button",{key:d.id,class:"hx-inline","aria-current":(a.current||o.value)===d.id?"location":void 0,onClick:u=>n(d.id),type:"button"},q(d.label),9,Hm))),128)),l.value?(f(),y("span",wm,"未找到目标位置")):R("v-if",!0)]))}}),$m=["aria-expanded"],Vm=["disabled","onClick"],Tk=I({__name:"HnDropdown",props:{label:{},items:{}},emits:["select"],setup(e,{emit:t}){const r=t,s=E(!1);function l(){s.value=!1}const{root:o,panel:n}=Hs(s,l);function a(i){r("select",i),l()}return(i,d)=>(f(),y("div",{ref_key:"root",ref:o,class:"hx-anchor"},[p("button",{class:"hx-btn","aria-expanded":s.value,onClick:d[0]||(d[0]=u=>s.value=!s.value),type:"button"},q(i.label),9,$m),s.value?(f(),y("div",{key:0,ref_key:"panel",ref:n,class:"hx-float",role:"menu"},[(f(!0),y(z,null,Y(i.items,u=>(f(),y("button",{key:u.key,class:Z(["hx-inline",{"hx-destructive":u.danger}]),role:"menuitem",disabled:u.disabled,onClick:c=>a(u.key),type:"button"},q(u.label),11,Vm))),128)),p("button",{class:"hx-inline",onClick:l,type:"button"},"取消")],512)):R("v-if",!0)],512))}}),Ck=I({__name:"HnBackTop",props:{threshold:{},target:{},scrollTop:{},instant:{type:Boolean}},emits:["back"],setup(e,{emit:t}){const r=e,s=t,l=E(0);Nn(n=>l.value=n,()=>r.target);function o(){um(r.target,!!r.instant),s("back")}return(n,a)=>(n.scrollTop??l.value)>=(n.threshold??320)?(f(),y("button",{key:0,class:"hx-btn hx-top",onClick:o,type:"button"}," 回到顶部 ")):R("v-if",!0)}}),Pm={class:"hx-page-head"},Tm={class:"hx-heading"},Cm={class:"hx-type-muted"},Sk=I({__name:"HnPageHeader",props:{title:{},description:{},back:{type:Boolean}},emits:["back"],setup(e,{emit:t}){const r=t;return(s,l)=>(f(),y("div",Pm,[s.back?(f(),y("button",{key:0,class:"hx-inline",onClick:l[0]||(l[0]=o=>r("back")),type:"button"},"返回")):R("v-if",!0),p("div",null,[p("div",Tm,q(s.title),1),p("span",Cm,q(s.description),1)]),ae(s.$slots,"actions")]))}}),Sm={class:"hx-field"},Em=["aria-label","value"],Dm={class:"hx-space"},Mm=["disabled","onClick"],Ek=I({__name:"HnCascader",props:{nodes:{},modelValue:{},load:{type:Function},label:{}},emits:["update:modelValue"],setup(e,{emit:t}){const r=e,s=t,l=E([]),o=E(""),{children:n,toggle:a,busy:i,errors:d,loaded:u}=On(r);function c(_){let P=r.nodes;const C=[];for(const M of _){const G=P.find(W=>W.key===M);if(!G)break;C.push(G.label),P=n(G)}return{list:P,names:C}}const v=U(()=>c(r.modelValue).names);let k=0,m=null;function h(_,P){return _.length===P.length&&_.every((C,M)=>C===P[M])}async function g(_){const P=++k;m=_.slice();let C=r.nodes,M=0,G=!1;for(;M<_.length;){const W=C.find(re=>re.key===_[M]);if(!W||(M++,M===_.length))break;if(W.lazy&&r.load&&!n(W).length&&!Object.hasOwn(u.value,W.key)){if(i.value.includes(W.key)){G=!0;break}if(await a(W),P!==k)return;if(d.value.includes(W.key)||i.value.includes(W.key)){G=!0;break}}C=n(W)}if(P===k){if(M===_.length){l.value=_.slice(0,-1);return}if(G){l.value=[];return}$()}}de(()=>r.modelValue,_=>{m&&h(m,_)||g(_)},{deep:!0,immediate:!0}),de(()=>r.nodes,()=>{if(r.modelValue.length&&c(r.modelValue).names.length!==r.modelValue.length){g(r.modelValue);return}c(l.value).names.length!==l.value.length&&(l.value=r.modelValue.length?r.modelValue.slice(0,-1):[])},{deep:!0});function $(){l.value=[],o.value="",s("update:modelValue",[])}function w(_){o.value=at(_)}const x=U(()=>{const _=[];function P(C,M){for(const G of C){const W=[...M,G.key];G.label.includes(o.value)&&_.push({node:G,keys:W}),o.value&&!G.disabled&&P(n(G),W)}}return P(c(l.value).list,l.value),_});async function H({node:_,keys:P}){_.disabled||_.lazy&&!n(_).length&&(await a(_),d.value.includes(_.key)||!c(P).names.length)||(o.value="",n(_).length?l.value=P:s("update:modelValue",P))}return(_,P)=>(f(),y("div",Sm,[p("span",null,q(_.label)+" · "+q(v.value.join(" / ")),1),p("input",{class:"hx-control",placeholder:"搜索已加载的选项","aria-label":_.label,value:o.value,onInput:w},null,40,Em),p("div",Dm,[l.value.length?(f(),y("button",{key:0,class:"hx-inline",onClick:P[0]||(P[0]=C=>l.value=l.value.slice(0,-1)),type:"button"},"上一级")):R("v-if",!0),p("button",{class:"hx-inline",onClick:$,type:"button"},"清空")]),(f(!0),y(z,null,Y(x.value,C=>(f(),y("button",{key:C.node.key,class:"hx-option",disabled:C.node.disabled||T(i).includes(C.node.key),onClick:M=>H(C),type:"button"},q(C.node.label)+q(T(d).includes(C.node.key)?" · 重试":T(i).includes(C.node.key)?" · 加载中":""),9,Mm))),128))]))}}),Am={class:"hx-field"},Lm=["aria-label"],Rm={class:"hx-heading"},Bm=["value"],Dk=I({__name:"HnTreeSelect",props:{nodes:{},modelValue:{},multiple:{type:Boolean},label:{},load:{type:Function}},emits:["update:modelValue"],setup(e,{emit:t}){const r=e,s=t,l=E(""),o=E(!1);function n(u){l.value=at(u)}const{pane:a,dismiss:i}=or(()=>o.value,()=>{o.value=!1,l.value=""});function d(u){s("update:modelValue",u),r.multiple||i()}return(u,c)=>(f(),y("div",Am,[p("button",{class:"hx-btn",onClick:c[0]||(c[0]=v=>o.value=!0),type:"button"},q(u.label)+" · 已选 "+q(u.modelValue.length)+" 项",1),Ft(p("div",{class:"hx-shade",onClick:c[2]||(c[2]=Ge((...v)=>T(i)&&T(i)(...v),["self"]))},[p("div",{ref_key:"pane",ref:a,class:"hx-float hx-tree-panel",role:"dialog","aria-label":u.label},[p("span",Rm,q(u.label),1),p("input",{class:"hx-control",placeholder:"搜索节点",value:l.value,onInput:n},null,40,Bm),ee(lf,{nodes:u.nodes,"model-value":u.modelValue,query:l.value,single:!u.multiple,load:u.load,"onUpdate:modelValue":d},null,8,["nodes","model-value","query","single","load"]),p("button",{class:"hx-btn",onClick:c[1]||(c[1]=(...v)=>T(i)&&T(i)(...v)),type:"button"},"完成")],8,Lm)],512),[[bs,o.value]])]))}}),Im={class:"hx-field"},jm=["aria-label","value"],Om={key:0,role:"status"},Fm={key:2},Nm=["onClick"],Um={key:0},Mk=I({__name:"HnSearchSelect",props:{modelValue:{},label:{},search:{type:Function},delay:{}},emits:["update:modelValue"],setup(e,{emit:t}){const r=e,s=t,l=E(r.modelValue),o=E([]),n=E(!1),a=E(!1),i=E(!1),d=nr();let u;function c(){clearTimeout(u),u=void 0,d.cancel(),n.value=a.value=i.value=!1}de(()=>r.modelValue,h=>{c(),l.value=h}),Ye(c);function v(h){c(),l.value=at(h),a.value=!0,u=setTimeout(k,r.delay??250)}async function k(){a.value=!0;const h=await d.run(g=>r.search(l.value,g));h.status!=="cancelled"&&(a.value=!1,n.value=!0,i.value=h.status!=="success",o.value=h.status==="success"?h.value:[])}function m(h){c(),l.value=h,s("update:modelValue",h)}return(h,g)=>(f(),y("div",Im,[p("span",null,q(h.label),1),p("input",{class:"hx-control","aria-label":h.label,value:l.value,onInput:v},null,40,jm),a.value?(f(),y("div",Om,"搜索中…")):i.value?(f(),y("button",{key:1,class:"hx-inline",onClick:k,type:"button"},"查询失败，重试")):n.value?(f(),y("div",Fm,[(f(!0),y(z,null,Y(o.value,$=>(f(),y("button",{key:$,class:"hx-option",onClick:w=>m($),type:"button"},q($),9,Nm))),128)),o.value.length?R("v-if",!0):(f(),y("span",Um,"没有匹配项"))])):R("v-if",!0),p("button",{class:"hx-inline",onClick:g[0]||(g[0]=$=>m("")),type:"button"},"清空")]))}}),zm={class:"hx-schema"},Km={key:0,class:"hx-heading"},Wm={class:"hx-label"},Gm=["disabled","aria-label","value","onInput"],Ym={key:1,class:"hx-error"},Jm={key:2,class:"hx-space"},Zm=["disabled","onClick"],Xm=["disabled","onClick"],Qm=["disabled"],Un=I({__name:"HnDynamicForm",props:{fields:{},modelValue:{},editable:{type:Boolean},disabled:{type:Boolean},showErrors:{type:Boolean}},emits:["update:modelValue","update:fields","add"],setup(e,{emit:t}){const r=e,s=t,l=U(()=>Bn(r.fields,r.modelValue)),o=U(()=>In(r.fields,r.modelValue));function n(i,d){r.disabled||s("update:modelValue",{...r.modelValue,[i]:at(d)})}function a(i,d){const u=r.fields.slice(),c=u.findIndex(k=>k.key===i);if(c<0||d&&!c)return;const[v]=u.splice(c,1);d&&u.splice(c-1,0,v),s("update:fields",u)}return(i,d)=>(f(),y("div",zm,[(f(!0),y(z,null,Y(l.value,u=>(f(),y("div",{key:u.key},[u.group?(f(),y("div",Km,q(u.group),1)):R("v-if",!0),p("span",Wm,q(u.label),1),p("input",{class:"hx-control",disabled:i.disabled,"aria-label":u.label,value:i.modelValue[u.key]||"",onInput:c=>n(u.key,c)},null,40,Gm),i.showErrors&&o.value[u.key]?(f(),y("span",Ym,q(o.value[u.key]),1)):R("v-if",!0),i.editable?(f(),y("div",Jm,[p("button",{class:"hx-inline",disabled:i.disabled,onClick:c=>a(u.key,!0),type:"button"},"上移",8,Zm),p("button",{class:"hx-inline",disabled:i.disabled,onClick:c=>a(u.key,!1),type:"button"}," 移除 ",8,Xm)])):R("v-if",!0)]))),128)),i.editable?(f(),y("button",{key:0,class:"hx-btn",disabled:i.disabled,onClick:d[0]||(d[0]=u=>s("add")),type:"button"}," 添加字段 ",8,Qm)):R("v-if",!0)]))}}),ey={class:"hx-field"},ty=["value"],ry={class:"hx-transfer"},sy=["disabled","aria-pressed","onClick"],ly=["onClick"],Ak=I({__name:"HnTransfer",props:{items:{},modelValue:{},disabled:{}},emits:["update:modelValue"],setup(e,{emit:t}){const r=e,s=t,l=E([]),o=E("");function n(u){o.value=at(u)}const a=U(()=>[!0,!1].map(u=>({add:u,title:u?"可选":"已选",items:r.items.filter(c=>c.includes(o.value)&&r.modelValue.includes(c)!==u)})));function i(u){l.value=l.value.includes(u)?l.value.filter(c=>c!==u):[...l.value,u]}function d(u,c){const v=u.filter(k=>{var m;return l.value.includes(k)&&!((m=r.disabled)!=null&&m.includes(k))});s("update:modelValue",c?[...r.modelValue,...v]:r.modelValue.filter(k=>!v.includes(k))),l.value=[]}return(u,c)=>(f(),y("div",ey,[p("input",{class:"hx-control",placeholder:"筛选项目",value:o.value,onInput:n},null,40,ty),p("div",ry,[(f(!0),y(z,null,Y(a.value,v=>(f(),y("div",{key:v.title,class:"hx-field"},[p("span",null,q(v.title),1),(f(!0),y(z,null,Y(v.items,k=>{var m;return f(),y("button",{key:k,class:Z(["hx-btn",{"hx-primary":l.value.includes(k)}]),disabled:(m=u.disabled)==null?void 0:m.includes(k),"aria-pressed":l.value.includes(k),onClick:h=>i(k),type:"button"},q(k),11,sy)}),128)),p("button",{class:"hx-inline",onClick:k=>d(v.items,v.add),type:"button"},q(v.add?"加入所选":"移出所选"),9,ly)]))),128))])]))}}),oy={class:"hx-schema"},ny=["value"],ay={class:"hx-space"},iy=["disabled"],uy={key:0},dy={key:2},Lk=I({__name:"HnProTable",props:{label:{},columns:{},request:{type:Function},pageSize:{}},emits:["batch","select"],setup(e,{emit:t}){const r=e,s=t,l=nr(),o=E(1),n=E(0),a=E([]),i=E([]),d=E(!1),u=E(!1),c=E(""),v=E("");function k(w){c.value=at(w)}function m(w){i.value=[...new Set([...i.value.filter(x=>!a.value.some(H=>H.id===x)),...w])]}function h(w){o.value=w,$()}function g(){v.value=c.value,i.value=[],h(1)}async function $(){d.value=!0;const w=await l.run(H=>r.request({page:o.value,size:r.pageSize||10,query:v.value},H));if(w.status==="cancelled")return;if(w.status!=="success"){d.value=!1,u.value=!0;return}u.value=!1,a.value=w.value.rows,n.value=w.value.total;const x=Ln(o.value,An(n.value,r.pageSize||10));if(x!==o.value){o.value=x,await $();return}d.value=!1}return et($),(w,x)=>(f(),y("div",oy,[p("input",{class:"hx-control",placeholder:"输入关键字",value:c.value,onInput:k},null,40,ny),p("div",ay,[p("button",{class:"hx-btn",onClick:g,type:"button"},"查询"),p("button",{class:"hx-btn",disabled:!i.value.length||d.value,onClick:x[0]||(x[0]=H=>s("batch",i.value.slice())),type:"button"}," 批量处理 "+q(i.value.length),9,iy),ae(w.$slots,"actions")]),d.value?(f(),y("span",uy,"读取中…")):u.value?(f(),y("button",{key:1,class:"hx-inline",onClick:$,type:"button"},"请求失败，重试")):a.value.length?(f(),Re(Gd,{key:3,rows:a.value,columns:w.columns,label:w.label,selectable:"","checked-ids":i.value,"onUpdate:checkedIds":m,onSelect:x[1]||(x[1]=H=>s("select",H))},null,8,["rows","columns","label","checked-ids"])):(f(),y("div",dy,"暂无数据")),ee(ic,{"model-value":o.value,total:n.value,"page-size":w.pageSize||10,"onUpdate:modelValue":h},null,8,["model-value","total","page-size"])]))}}),cy={class:"hx-schema"},py={key:0,role:"status"},fy=["disabled"],my={key:2,class:"hx-space"},yy=["disabled"],vy=["disabled"],Rk=I({__name:"HnProForm",props:{fields:{},read:{type:Function},save:{type:Function},validate:{type:Function}},setup(e){const t=e,r=nr(),{values:s,busy:l,begin:o,reset:n,submit:a}=zc({},m=>In(t.fields,m)),i=E(!1),d=E(!1),u=E(""),c=E(!1);async function v(){i.value=!0;const m=await r.run(()=>t.read());i.value=!1,d.value=m.status==="success",m.status==="success"?(o(m.value),u.value="",c.value=!1):u.value="读取失败，请重试"}et(v);async function k(){if(l.value||!d.value)return;c.value=!0,u.value="",await a(async h=>{const g=await r.run(async()=>{var $;const w=await(($=t.validate)==null?void 0:$.call(t,h));return w||(await t.save(h),"")});g.status!=="success"?u.value="保存失败，草稿已保留":u.value=g.value})&&!u.value&&(d.value=!1,await v(),d.value&&(u.value="已保存并回读"))}return(m,h)=>(f(),y("div",cy,[ee(Un,{fields:m.fields,modelValue:T(s),"onUpdate:modelValue":h[0]||(h[0]=g=>Me(s)?s.value=g:null),disabled:T(l)||i.value||!d.value,"show-errors":c.value},null,8,["fields","modelValue","disabled","show-errors"]),ae(m.$slots,"default"),u.value?(f(),y("span",py,q(u.value),1)):R("v-if",!0),d.value?(f(),y("div",my,[p("button",{class:"hx-btn hx-primary",disabled:T(l),onClick:k,type:"button"},q(T(l)?"保存中":"保存"),9,yy),p("button",{class:"hx-btn",disabled:T(l),onClick:h[1]||(h[1]=(...g)=>T(n)&&T(n)(...g)),type:"button"},"重置",8,vy)])):(f(),y("button",{key:1,class:"hx-btn",disabled:i.value,onClick:v,type:"button"},q(i.value?"读取中":"重新读取"),9,fy))]))}}),hy={class:"hx-schema"},ky=["disabled"],gy={key:0,class:"hx-error"},by={class:"hx-space"},xy=["onClick"],_y=["onClick"],qy=["onClick"],Bk=I({__name:"HnUpload",props:{choose:{type:Function},request:{type:Function},accept:{},maxSize:{}},emits:["preview","success"],setup(e,{emit:t}){const r=e,s=t,l=E(!1),o=E([]),n=E(""),a=nr();let i=0,d=!1,u=!1;Ye(()=>u=!0);async function c(){if(!l.value){l.value=!0,n.value="";try{const h=await r.choose();if(u)return;for(const g of h){if(!Number.isFinite(g.size)||g.size<0||g.size>(r.maxSize??1/0)||r.accept&&!r.accept.includes(g.type)){n.value="文件类型或大小不符合要求";continue}o.value.push({id:++i,file:g,progress:0,status:"等待"})}m()}catch{n.value="选择失败，请重试"}finally{l.value=!1}}}function v(h){h.status==="上传中"&&a.cancel(),o.value=o.value.filter(g=>g.id!==h.id)}function k(h){h.status="等待",h.progress=0,m()}async function m(){if(d||u)return;const h=o.value.find(w=>w.status==="等待");if(!h)return;d=!0,h.status="上传中";let g=!0;const $=await a.run(w=>r.request(h.file,x=>{g&&!u&&Number.isFinite(x)&&(h.progress=Math.max(0,Math.min(100,x)))},w),6e4);g=!1,d=!1,h.status=$.status==="success"?"完成":$.status==="cancelled"?"已取消":"失败",$.status==="success"&&(h.progress=100,s("success",h.file)),m()}return(h,g)=>(f(),y("div",hy,[p("button",{class:"hx-btn",disabled:l.value,onClick:c,type:"button"},"选择文件",8,ky),n.value?(f(),y("span",gy,q(n.value),1)):R("v-if",!0),(f(!0),y(z,null,Y(o.value,$=>(f(),y("div",{key:$.id,class:"hx-entry"},[p("span",null,q($.file.name)+" · "+q($.status)+" "+q($.progress)+"%",1),p("div",by,[p("button",{class:"hx-inline",onClick:w=>s("preview",$.file),type:"button"},"预览",8,xy),$.status==="上传中"?(f(),y("button",{key:0,class:"hx-inline",onClick:g[0]||(g[0]=w=>T(a).cancel()),type:"button"}," 取消")):R("v-if",!0),$.status==="失败"||$.status==="已取消"?(f(),y("button",{key:1,class:"hx-inline",onClick:w=>k($),type:"button"}," 重试",8,_y)):R("v-if",!0),p("button",{class:"hx-inline",onClick:w=>v($),type:"button"},"移除",8,qy)])]))),128))]))}}),Hy={key:0},wy={key:1,class:"hx-disabled",inert:"","aria-disabled":"true"},$y={key:2},Ik=I({__name:"HnAuth",props:{grants:{},requires:{},any:{type:Boolean},disable:{type:Boolean}},setup(e){const t=e,r=U(()=>Uc(t.grants,t.requires,t.any));return(s,l)=>r.value?(f(),y("div",Hy,[ae(s.$slots,"default")])):s.disable?(f(),y("div",wy,[ae(s.$slots,"disabled",{},()=>[te("无权限")])])):(f(),y("div",$y,[ae(s.$slots,"fallback",{},()=>[te("无权限")])]))}}),Vy={class:"hx-schema"},Py={class:"hx-space"},jk=I({__name:"HnSearchForm",props:{fields:{},initial:{},limit:{},serialize:{type:Function}},emits:["search","reset"],setup(e,{emit:t}){const r=e,s=t,l=E({...r.initial}),o=E(!1),n=U(()=>{const d=r.initial||{};return JSON.stringify(Object.keys(d).sort().map(u=>[u,d[u]]))});de(n,()=>{l.value={...r.initial}});function a(){const d={...l.value};s("search",r.serialize?r.serialize(d):d)}function i(){l.value={...r.initial},s("reset",{...l.value})}return(d,u)=>(f(),y("div",Vy,[ee(Un,{modelValue:l.value,"onUpdate:modelValue":u[0]||(u[0]=c=>l.value=c),fields:o.value?d.fields:d.fields.slice(0,d.limit||2)},null,8,["modelValue","fields"]),p("div",Py,[d.fields.length>(d.limit||2)?(f(),y("button",{key:0,class:"hx-inline",onClick:u[1]||(u[1]=c=>o.value=!o.value),type:"button"},q(o.value?"收起":"展开"),1)):R("v-if",!0),p("button",{class:"hx-btn hx-primary",onClick:a,type:"button"},"查询"),p("button",{class:"hx-btn",onClick:i,type:"button"},"重置")])]))}}),Ty=["aria-current","onClick"],Cy={key:0,class:"hx-badge"},Ok=I({__name:"HnTabBar",props:{items:{},modelValue:{},inline:{type:Boolean}},emits:["update:modelValue"],setup(e,{emit:t}){const r=t;return(s,l)=>(f(),y("div",{class:Z(["hx-tabbar",{"hx-docked":!s.inline}]),role:"navigation"},[(f(!0),y(z,null,Y(s.items,o=>(f(),y("button",{key:o.key,class:"hx-inline","aria-current":s.modelValue===o.key?"page":void 0,onClick:n=>r("update:modelValue",o.key),type:"button"},[te(q(o.label),1),o.badge?(f(),y("span",Cy,q(o.badge),1)):R("v-if",!0)],8,Ty))),128))],2))}}),Sy=["disabled","onClick"],Fk=I({__name:"HnActionSheet",props:{modelValue:{type:Boolean},title:{},items:{}},emits:["update:modelValue","select","cancel"],setup(e,{emit:t}){const r=t;function s(){r("update:modelValue",!1),r("cancel")}function l(o){r("select",o),r("update:modelValue",!1)}return(o,n)=>(f(),Re(Rn,{"model-value":o.modelValue,title:o.title,position:"bottom",onCancel:s},{default:_r(()=>[(f(!0),y(z,null,Y(o.items,a=>(f(),y("button",{key:a.label,class:Z(["hx-option",{"hx-destructive":a.danger}]),disabled:a.disabled,onClick:i=>l(a.label),type:"button"},q(a.label),11,Sy))),128))]),_:1},8,["model-value","title"]))}});function Ey(){return typeof window<"u"?matchMedia("(prefers-reduced-motion: reduce)").matches:!1}function Pl(e,t,r=44){let s;const l=E(0);function o(){s=void 0,l.value=0}function n(u){o(),u.touches.length===1&&(s=u.touches[0])}function a(u){if(!s||!u)return;const c=u.clientX-s.clientX,v=u.clientY-s.clientY,k=e==="x"?c:v;if(Math.abs(e==="x"?v:c)>Math.max(8,Math.abs(k)))return o();l.value=Math.round(k)}function i(u){if(u.touches.length!==1)return o();a(u.touches[0])}function d(u){a(u.changedTouches[0]),Math.abs(l.value)>=r&&t(l.value),o()}return{reset:o,start:n,track:i,finish:d,distance:l}}const Dy={class:"hx-slide"},My={class:"hx-space"},Ay=["disabled"],Ly=["disabled"],Nk=I({__name:"HnSwiper",props:{items:{},modelValue:{},loop:{type:Boolean},interval:{}},emits:["update:modelValue"],setup(e,{emit:t}){const r=e,s=t,l=U(()=>Math.max(0,Math.min(r.items.length-1,r.modelValue))),o=E(Ey()),n=U(()=>{const m=Number(r.interval);return Number.isFinite(m)&&m>0?Math.max(1e3,m):0}),a=U(()=>!r.loop&&r.items.length>0&&l.value>=r.items.length-1),i=U(()=>o.value||a.value);de(l,m=>{m!==r.modelValue&&s("update:modelValue",m)},{immediate:!0});function d(m){const h=r.items.length;if(h<2)return;const g=l.value+m;!r.loop&&(g<0||g>=h)||s("update:modelValue",(g+h)%h)}function u(){i.value?(o.value=!1,a.value&&s("update:modelValue",0)):o.value=!0}const{start:c,finish:v,reset:k}=Pl("x",m=>d(m>0?-1:1));return Zo(m=>{if(n.value&&!i.value&&r.items.length>1){const h=setInterval(()=>d(1),n.value);m(()=>clearInterval(h))}}),(m,h)=>(f(),y("div",{class:"hx-carousel",onTouchstart:h[2]||(h[2]=(...g)=>T(c)&&T(c)(...g)),onTouchend:h[3]||(h[3]=(...g)=>T(v)&&T(v)(...g)),onTouchcancel:h[4]||(h[4]=(...g)=>T(k)&&T(k)(...g))},[p("div",Dy,[ae(m.$slots,"default",{index:l.value,item:m.items[l.value]},()=>[te(q(m.items[l.value]||"暂无内容"),1)])]),p("div",My,[p("button",{class:"hx-inline",disabled:!m.loop&&!l.value,onClick:h[0]||(h[0]=g=>d(-1)),type:"button"},"上一页",8,Ay),p("span",null,q(m.items.length?l.value+1:0)+" / "+q(m.items.length),1),p("button",{class:"hx-inline",disabled:!m.loop&&l.value>=m.items.length-1,onClick:h[1]||(h[1]=g=>d(1)),type:"button"}," 下一页",8,Ly),n.value&&m.items.length>1?(f(),y("button",{key:0,class:"hx-inline",onClick:u,type:"button"},q(i.value?"播放":"暂停"),1)):R("v-if",!0)])],32))}}),Ry=["disabled"],Uk=I({__name:"HnPullRefresh",props:{refresh:{type:Function},scrollTop:{},threshold:{}},setup(e){const t=e,r=E("下拉或点击刷新"),s=E(!1),l=nr(),{start:o,track:n,finish:a,reset:i,distance:d}=Pl("y",v=>{v>0&&c()},t.threshold||64);function u(v){!s.value&&!t.scrollTop?o(v):i()}async function c(){if(s.value)return;s.value=!0;const v=await l.run(t.refresh);s.value=!1,r.value=v.status==="success"?"已刷新，点击重载":"刷新失败，重试"}return(v,k)=>(f(),y("div",{onTouchstart:u,onTouchmove:k[0]||(k[0]=(...m)=>T(n)&&T(n)(...m)),onTouchend:k[1]||(k[1]=(...m)=>T(a)&&T(a)(...m)),onTouchcancel:k[2]||(k[2]=(...m)=>T(i)&&T(i)(...m))},[p("button",{class:"hx-inline",disabled:s.value,onClick:c,type:"button"},q(s.value?"刷新中":T(d)>0?"下拉 "+T(d)+"px":r.value),9,Ry),ae(v.$slots,"default")],32))}}),By={class:"hx-line"},Iy={key:0,class:"hx-space"},zk=I({__name:"HnSwipeCell",props:{modelValue:{},itemKey:{},left:{},right:{},danger:{type:Boolean}},emits:["update:modelValue","action"],setup(e,{emit:t}){const r=e,s=t,l=E(!1);de(()=>r.modelValue,()=>l.value=!1);function o(u){l.value=!1,s("update:modelValue",u?r.itemKey:"")}const{start:n,finish:a,reset:i}=Pl("x",u=>o(u>0?r.left?"left":"":r.right?"right":""));function d(u){if(u==="right"&&r.danger&&!l.value){l.value=!0;return}s("action",u),o("")}return(u,c)=>(f(),y("div",{class:"hx-entry",onTouchstart:c[4]||(c[4]=(...v)=>T(n)&&T(n)(...v)),onTouchend:c[5]||(c[5]=(...v)=>T(a)&&T(a)(...v)),onTouchcancel:c[6]||(c[6]=(...v)=>T(i)&&T(i)(...v))},[p("div",By,[ae(u.$slots,"default"),p("button",{class:"hx-inline",onClick:c[0]||(c[0]=v=>o(u.modelValue===u.itemKey?"":u.right?"right":"left")),type:"button"},q(u.modelValue===u.itemKey?"收起":"操作"),1)]),u.modelValue===u.itemKey?(f(),y("div",Iy,[u.left&&!l.value?(f(),y("button",{key:0,class:"hx-inline",onClick:c[1]||(c[1]=v=>d("left")),type:"button"},q(u.left),1)):R("v-if",!0),u.right?(f(),y("button",{key:1,class:Z(["hx-inline",{"hx-destructive":u.danger}]),onClick:c[2]||(c[2]=v=>d("right")),type:"button"},q(l.value?"确认"+u.right:u.right),3)):R("v-if",!0),p("button",{class:"hx-inline",onClick:c[3]||(c[3]=v=>o("")),type:"button"},"取消")])):R("v-if",!0)],32))}}),jy={class:"hx-heading"},Kk=I({__name:"HnNavBar",props:{title:{},fixed:{type:Boolean},back:{type:Boolean}},emits:["back"],setup(e,{emit:t}){const r=t;return(s,l)=>(f(),y("div",{class:Z({"hx-nav-placeholder":s.fixed})},[p("div",{class:Z(["hx-mobile-head",{"hx-fixed":s.fixed}])},[s.back?(f(),y("button",{key:0,class:"hx-inline",onClick:l[0]||(l[0]=o=>r("back")),type:"button"},"返回")):R("v-if",!0),p("span",jy,q(s.title),1),ae(s.$slots,"actions")],2)],2))}}),Oy={key:0,class:"hx-alert hx-line"},Fy={class:"hx-marquee"},Wk=I({__name:"HnNoticeBar",props:{message:{},scroll:{type:Boolean},closable:{type:Boolean}},emits:["close"],setup(e,{emit:t}){const r=e,s=t,l=E(!1),o=E(!1);return de(()=>r.message,()=>{o.value=!1}),(n,a)=>o.value?R("v-if",!0):(f(),y("div",Oy,[p("div",Fy,[p("div",{class:Z({"hx-running":n.scroll&&!l.value})},q(n.message),3)]),n.scroll?(f(),y("button",{key:0,class:"hx-inline",onClick:a[0]||(a[0]=i=>l.value=!l.value),type:"button"},q(l.value?"播放":"暂停"),1)):R("v-if",!0),n.closable?(f(),y("button",{key:1,class:"hx-inline",onClick:a[1]||(a[1]=i=>{o.value=!0,s("close")}),type:"button"}," 关闭 ")):R("v-if",!0)]))}}),Ny=["disabled"],Gk=I({__name:"HnLoadMore",props:{status:{}},emits:["load"],setup(e,{emit:t}){const r=e,s=t,l={ready:"加载更多",loading:"加载中…",end:"没有更多了",error:"加载失败，重试"};function o(){(r.status==="ready"||r.status==="error")&&s("load")}return(n,a)=>(f(),y("button",{class:"hx-inline",disabled:n.status==="loading"||n.status==="end",onClick:o,type:"button"},q(l[n.status]),9,Ny))}}),Uy={class:"hx-line"},zy=["onClick"],Ky=["disabled","onClick"],Wy=["onClick"],Gy=["disabled"],Yk=I({__name:"HnPicker",props:{modelValue:{},label:{},columns:{},step:{}},emits:["update:modelValue"],setup(e,{emit:t}){const r=e,s=t,l=E(!1),o=E([]),n=E(null);function a(){o.value=r.columns.map((v,k)=>{var m;return r.modelValue[k]||((m=v.find(h=>!h.disabled))==null?void 0:m.label)||""}),l.value=!0,Ue(i)}function i(){const v=n.value,k=v&&typeof v=="object"&&"$el"in v?v.$el:v;if(k instanceof HTMLElement)for(const m of k.querySelectorAll(".hx-wheel")){const h=m.querySelector(".hx-selected");if(!h)continue;const g=m.getBoundingClientRect(),$=h.getBoundingClientRect();m.scrollTop+=$.top-g.top-(m.clientHeight-$.height)/2}}const d=U(()=>r.columns.length>0&&r.columns.every((v,k)=>v.some(m=>!m.disabled&&m.label===o.value[k])));function u(){d.value&&(s("update:modelValue",o.value.slice()),l.value=!1)}function c(v,k){const m=r.columns[v].filter(g=>!g.disabled).map(g=>g.label);if(!m.length)return;const h=m.indexOf(o.value[v]);o.value[v]=m[Math.max(0,Math.min(m.length-1,h+k*Math.max(1,Math.floor(r.step||1))))],Ue(i)}return(v,k)=>(f(),y("div",{ref_key:"root",ref:n},[p("button",{class:"hx-btn",onClick:a,type:"button"},q(v.label)+" · "+q(v.modelValue.join(" / ")),1),ee(Rn,{"model-value":l.value,position:"bottom",title:v.label,onCancel:k[0]||(k[0]=m=>l.value=!1)},{default:_r(()=>[p("div",Uy,[(f(!0),y(z,null,Y(v.columns,(m,h)=>(f(),y("div",{key:h,class:"hx-wheel"},[p("button",{class:"hx-inline",onClick:g=>c(h,-1),type:"button"},"上一项",8,zy),(f(!0),y(z,null,Y(m,g=>(f(),y("button",{key:g.label,class:Z(["hx-btn",{"hx-primary":o.value[h]===g.label,"hx-selected":o.value[h]===g.label}]),disabled:g.disabled,onClick:$=>o.value[h]=g.label,type:"button"},q(g.label),11,Ky))),128)),p("button",{class:"hx-inline",onClick:g=>c(h,1),type:"button"},"下一项",8,Wy)]))),128))]),p("button",{class:"hx-btn hx-primary",disabled:!d.value,onClick:u,type:"button"},"确认",8,Gy)]),_:1},8,["model-value","title"])],512))}}),Yy=(e,t)=>{const r=e.__vccOpts||e;for(const[s,l]of t)r[s]=l;return r},Jy={},Zy={class:"stack",viewBox:"0 0 620 465",fill:"none","aria-hidden":"true"};function Xy(e,t){return f(),y("svg",Zy,[...t[0]||(t[0]=[Oi('<defs><linearGradient id="edge"><stop stop-color="#7da6ff"></stop><stop offset=".12" stop-color="#dcefff"></stop><stop offset=".43" stop-color="#90bcff"></stop><stop offset=".5" stop-color="#588ffe"></stop><stop offset=".63" stop-color="#accfff"></stop><stop offset="1" stop-color="#447fff"></stop></linearGradient><linearGradient id="ice" x2=".8" y2="1"><stop stop-color="#fff"></stop><stop offset=".65" stop-color="#e3f1ff"></stop><stop offset="1" stop-color="#bdd7ff"></stop></linearGradient><linearGradient id="face" x1=".1" y1="0" x2=".8" y2="1"><stop stop-color="#fff"></stop><stop offset=".62" stop-color="#f9fcff"></stop><stop offset="1" stop-color="#dfebff"></stop></linearGradient><linearGradient id="blue" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="#83ccff"></stop><stop offset=".45" stop-color="#418fff"></stop><stop offset="1" stop-color="#2455ea"></stop></linearGradient><linearGradient id="rim"><stop stop-color="#599cff"></stop><stop offset=".45" stop-color="#2466f9"></stop><stop offset=".5" stop-color="#1744c9"></stop><stop offset="1" stop-color="#153eae"></stop></linearGradient><radialGradient id="fade"><stop offset=".38" stop-color="white"></stop><stop offset="1" stop-color="white" stop-opacity="0"></stop></radialGradient><mask id="mesh"><ellipse cx="310" cy="242" rx="310" ry="222" fill="url(#fade)"></ellipse></mask><pattern id="wire" patternUnits="userSpaceOnUse" width="94" height="48"><path d="M0 0 94 48 M0 48 94 0" stroke="#89adf9" stroke-width=".8"></path></pattern><filter id="shadow" x="-60%" y="-90%" width="230%" height="300%"><feGaussianBlur stdDeviation="18"></feGaussianBlur></filter><path id="plate" d="M127 182Q104 170 127 158L287 75Q310 63 333 75L493 158Q516 170 493 182L333 265Q310 277 287 265Z"></path><path id="side" d="M115.5 170V186Q115 192 127 198L287 281Q310 293 333 281L493 198Q505 192 504.5 186V170L310 266Z"></path><g id="point"><circle r="10" fill="#639eff" opacity=".14"></circle><circle r="5.5" fill="#578cf6" stroke="white" stroke-width="2"></circle></g></defs><g mask="url(#mesh)"><path fill="url(#wire)" opacity=".42" d="M0 0H620V465H0Z"></path><path d="M0 72 144 146 387 22M0 385 104 332 245 404 596 225 620 237M217 444 83 376V264L452 76 620 162" stroke="#659bff" stroke-dasharray="4 5"></path></g><path d="M45 226 119 264 119 301 191 338 M439 119 534 71 582 96 M439 338 530 292V256L591 225" stroke="#88afff" opacity=".7"></path><use href="#point" x="45" y="226"></use><use href="#point" x="534" y="71"></use><use href="#point" x="530" y="292"></use><g fill="#346aef" filter="url(#shadow)"><use href="#plate" y="141" opacity=".31"></use></g><g transform="translate(0 110)"><use href="#side" fill="url(#edge)"></use><use href="#plate" fill="url(#ice)" stroke="#fff" stroke-width="2"></use><use href="#plate" fill="#2764ff" transform="translate(47 40) scale(.85)" opacity=".6" filter="url(#shadow)"></use></g><g transform="translate(0 53)"><use href="#side" fill="url(#rim)"></use><use href="#plate" fill="url(#blue)" stroke="#8fd4ff" stroke-width="2"></use><use href="#plate" fill="#173fa4" transform="translate(47 32) scale(.85)" opacity=".6" filter="url(#shadow)"></use><path d="M396 242 441 219" stroke="#92ddff" stroke-width="3" stroke-linecap="round"></path></g><g class="top-tile"><use href="#side" fill="url(#edge)"></use><use href="#plate" fill="url(#face)" stroke="white" stroke-width="2"></use><use href="#plate" transform="translate(10 5.5) scale(.968)" stroke="#cbdfff"></use><g transform="translate(309 172) matrix(1.55 .34 -.45 1.15 0 0) translate(-64 -64)"><image href="'+Cn+'" width="128" height="128"></image></g></g><g stroke="#639aff" stroke-width="2" stroke-linecap="round"><path d="M98 107h14m-7-7v14M547 181h12m-6-6v12M165 373h12m-6-6v12M469 375h8m-4-4v8"></path></g>',11)])])}const Qy=Yy(Jy,[["render",Xy]]),ev={class:"snippet"},tv={class:"codebar"},rv={role:"status"},Mt={__name:"Snippet",props:{code:String,label:{type:String,default:"Vue"}},setup(e){const t=e,r=E(""),s=E();let l;const o=U(()=>t.code.split(/("[^"\n]*"|'[^'\n]*'|<\/?[\w-]+|\b(?:import|const|from|ref|true|false|return)\b|[\w@:-]+(?==))/g));async function n(){clearTimeout(l);try{await navigator.clipboard.writeText(t.code),r.value="已复制"}catch{const a=document.createRange();a.selectNodeContents(s.value);const i=window.getSelection();i.removeAllRanges(),i.addRange(a),r.value="请手动复制"}l=setTimeout(()=>r.value="",2500)}return Hl(()=>clearTimeout(l)),(a,i)=>(f(),y("div",ev,[p("div",tv,[ee(Ve,{name:"code"}),te(q(e.label),1),p("button",{onClick:n,"aria-label":"复制代码"},[p("span",rv,q(r.value),1),ee(Ve,{name:r.value==="已复制"?"check":"copy"},null,8,["name"])])]),p("pre",{ref_key:"pre",ref:s,tabindex:"0"},[p("code",null,[(f(!0),y(z,null,Y(o.value,(d,u)=>(f(),y("span",{key:u,class:Z(u%2?d.startsWith("<")?"tag":/^["']/.test(d)?"str":"kw":"")},q(d),3))),128))])],512)]))}},sv={class:"hero"},lv={class:"wrap intro"},ov={class:"pitch"},nv=["href"],av={class:"actions"},iv=["href"],uv=["href"],dv={class:"wrap playground"},cv={class:"heading"},pv=["href"],fv={class:"labbox"},mv={class:"tabs"},yv=["aria-pressed","onClick"],vv={class:"split"},hv={class:"stage"},kv={key:0,class:"buttons"},gv={role:"status"},bv={key:1,class:"mini"},xv=["href"],_v={__name:"Home",props:{dark:Boolean},setup(e){const r=["Button","Switch","Slider","Rating","DatePicker","Select"].map(v=>rt.find(k=>k.name==="Hn"+v)),s=E(0),l=E(0),o=E(!0),n=E(65),a=E(4),i=E(""),d=E("随笔"),u=[`<HnButton primary label="主要按钮" @click="count++" />
<HnButton label="重置" @click="count = 0" />
<HnButton disabled label="禁用按钮" />`,'<HnSwitch v-model="enabled" label="更新提醒" />','<HnSlider v-model="volume" label="音量" />','<HnRating v-model="stars" label="评分" clearable />','<HnDatePicker v-model="date" label="发布日期" />',`<HnSelect v-model="category" label="分类"
  :options="['随笔', '旅行', '摄影']" />`],c=U(()=>u[s.value]);return(v,k)=>(f(),y(z,null,[p("section",sv,[p("div",lv,[p("div",ov,[p("a",{class:"version",href:T(Te)("/changelog/")},[k[7]||(k[7]=p("i",null,null,-1)),te("v"+q(T(Rt))+" 正式版 ",1),ee(Ve,{name:"next"})],8,nv),k[12]||(k[12]=p("h1",null,[p("b",null,"Vuno JS"),te("一套源码，适配多端。")],-1)),p("p",null,[te(" 基于 Vue 3 的跨端 UI 组件库，提供 "+q(T(rt).length)+" 个组件与 "+q(T(Sn).length)+" 个页面模板，",1),k[8]||(k[8]=p("br",{class:"desktop"},null,-1)),k[9]||(k[9]=te("支持 PC Web、移动 H5 和微信小程序。 ",-1))]),p("div",av,[p("a",{class:"cta",href:T(Te)("/guide/")},[k[10]||(k[10]=te("快速开始 ",-1)),ee(Ve,{name:"arrow"})],8,iv),p("a",{class:"cta outline",href:T(Te)("/components/")},[ee(Ve,{name:"grid"}),k[11]||(k[11]=te("浏览组件",-1))],8,uv)])]),ee(Qy)])]),p("section",dv,[p("div",cv,[k[13]||(k[13]=p("h2",null,"组件体验",-1)),p("a",{href:T(Te)("/components/")},[te("查看全部 "+q(T(rt).length)+" 个组件 ",1),ee(Ve,{name:"arrow"})],8,pv)]),p("div",fv,[p("div",mv,[(f(!0),y(z,null,Y(T(r),(m,h)=>(f(),y("button",{key:m.name,"aria-pressed":h===s.value,onClick:g=>s.value=h},q(m.title),9,yv))),128))]),p("div",vv,[p("div",hv,[s.value===0?(f(),y("div",kv,[ee(T(Kr),{primary:"",label:"主要按钮",onClick:k[0]||(k[0]=m=>l.value++)}),ee(T(Kr),{label:"重置",onClick:k[1]||(k[1]=m=>l.value=0)}),ee(T(Kr),{disabled:"",label:"禁用按钮"}),p("span",gv,"已点击 "+q(l.value)+" 次",1)])):(f(),y("div",bv,[s.value===1?(f(),Re(T(Ac),{key:0,modelValue:o.value,"onUpdate:modelValue":k[2]||(k[2]=m=>o.value=m),label:"更新提醒"},null,8,["modelValue"])):R("v-if",!0),s.value===2?(f(),Re(T(hp),{key:1,modelValue:n.value,"onUpdate:modelValue":k[3]||(k[3]=m=>n.value=m),label:"音量"},null,8,["modelValue"])):R("v-if",!0),s.value===3?(f(),Re(T(Ep),{key:2,modelValue:a.value,"onUpdate:modelValue":k[4]||(k[4]=m=>a.value=m),label:"评分",clearable:""},null,8,["modelValue"])):R("v-if",!0),s.value===4?(f(),Re(T(Td),{key:3,modelValue:i.value,"onUpdate:modelValue":k[5]||(k[5]=m=>i.value=m),label:"发布日期"},null,8,["modelValue"])):R("v-if",!0),s.value===5?(f(),Re(T(od),{key:4,modelValue:d.value,"onUpdate:modelValue":k[6]||(k[6]=m=>d.value=m),label:"分类",options:["随笔","旅行","摄影"]},null,8,["modelValue"])):R("v-if",!0)]))]),ee(Mt,{code:c.value,label:T(r)[s.value].name+".vue"},null,8,["code","label"])])]),p("a",{class:"more",href:T(Te)(T(r)[s.value].url)},[te(q(T(r)[s.value].title)+"组件完整示例与 API ",1),ee(Ve,{name:"arrow"})],8,xv)])],64))}},qv="modulepreload",Hv=function(e){return"/VunoJS/"+e},ho={},O=function(t,r,s){let l=Promise.resolve();if(r&&r.length>0){document.getElementsByTagName("link");const o=document.querySelector("meta[property=csp-nonce]"),n=(o==null?void 0:o.nonce)||(o==null?void 0:o.getAttribute("nonce"));l=Promise.all(r.map(a=>{if(a=Hv(a),a in ho)return;ho[a]=!0;const i=a.endsWith(".css"),d=i?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${a}"]${d}`))return;const u=document.createElement("link");if(u.rel=i?"stylesheet":qv,i||(u.as="script",u.crossOrigin=""),u.href=a,n&&u.setAttribute("nonce",n),document.head.appendChild(u),i)return new Promise((c,v)=>{u.addEventListener("load",c),u.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${a}`)))})}))}return l.then(()=>t()).catch(o=>{const n=new Event("vite:preloadError",{cancelable:!0});if(n.payload=o,window.dispatchEvent(n),!n.defaultPrevented)throw o})},wv=["aria-expanded"],$v=["href"],Vv=["href","aria-current"],Pv={key:0},Tv={key:1,class:"detail"},Cv={class:"crumb"},Sv=["href"],Ev={class:"heading"},Dv={key:0},Mv={class:"preview"},Av={key:0},Lv=["href"],Rv={class:"heading"},Bv={class:"picker"},Iv=["onClick","aria-pressed"],jv={key:0},Ov={key:0},Fv={key:0},Nv={key:0},Uv={key:1},zv={key:2},Kv={class:"tiles"},Wv=["href"],Gv={key:0},Yv={__name:"Catalog",props:{path:String,dark:Boolean},setup(e){const t=e,r=rt.find(k=>k.url===t.path),s=Object.assign({"../src/catalog/DemoActionSheet.vue":()=>O(()=>import("./DemoActionSheet-vxUtWyVr.js"),__vite__mapDeps([0,1])),"../src/catalog/DemoAlert.vue":()=>O(()=>import("./DemoAlert-DfVV47XV.js"),__vite__mapDeps([2,3])),"../src/catalog/DemoAnchor.vue":()=>O(()=>import("./DemoAnchor-Dwqufdwr.js"),__vite__mapDeps([4,5])),"../src/catalog/DemoAuth.vue":()=>O(()=>import("./DemoAuth-DXLPNX1K.js"),__vite__mapDeps([6,7])),"../src/catalog/DemoAvatar.vue":()=>O(()=>import("./DemoAvatar-BUbzMXNE.js"),__vite__mapDeps([8,9])),"../src/catalog/DemoBackTop.vue":()=>O(()=>import("./DemoBackTop-D8yBDS9Y.js"),__vite__mapDeps([10,11])),"../src/catalog/DemoBadge.vue":()=>O(()=>import("./DemoBadge-DWwLInrG.js"),__vite__mapDeps([12,13])),"../src/catalog/DemoBreadcrumb.vue":()=>O(()=>import("./DemoBreadcrumb-DksJDmXt.js"),__vite__mapDeps([14,15])),"../src/catalog/DemoButton.vue":()=>O(()=>import("./DemoButton-PTQMhkbH.js"),__vite__mapDeps([16,17])),"../src/catalog/DemoCalendar.vue":()=>O(()=>import("./DemoCalendar-BoASgXvY.js"),__vite__mapDeps([18,19])),"../src/catalog/DemoCard.vue":()=>O(()=>import("./DemoCard-Ds03YBQ7.js"),__vite__mapDeps([20,21])),"../src/catalog/DemoCascader.vue":()=>O(()=>import("./DemoCascader-BPGaHQ5b.js"),__vite__mapDeps([22,23])),"../src/catalog/DemoCheckbox.vue":()=>O(()=>import("./DemoCheckbox-BeHju6ty.js"),__vite__mapDeps([24,25])),"../src/catalog/DemoCollapse.vue":()=>O(()=>import("./DemoCollapse-C37BsZ19.js"),__vite__mapDeps([26,27])),"../src/catalog/DemoContainer.vue":()=>O(()=>import("./DemoContainer-wuxIOSPP.js"),__vite__mapDeps([28,29])),"../src/catalog/DemoDatePicker.vue":()=>O(()=>import("./DemoDatePicker-BY4JBDvd.js"),__vite__mapDeps([30,31])),"../src/catalog/DemoDescriptions.vue":()=>O(()=>import("./DemoDescriptions-BblfJo-g.js"),__vite__mapDeps([32,33])),"../src/catalog/DemoDialog.vue":()=>O(()=>import("./DemoDialog-DV59oRZq.js"),__vite__mapDeps([34,35])),"../src/catalog/DemoDivider.vue":()=>O(()=>import("./DemoDivider-Ct0keCY4.js"),__vite__mapDeps([36,37])),"../src/catalog/DemoDrawer.vue":()=>O(()=>import("./DemoDrawer-Bcq7d3dO.js"),__vite__mapDeps([38,39])),"../src/catalog/DemoDropdown.vue":()=>O(()=>import("./DemoDropdown-rcqCY8xJ.js"),__vite__mapDeps([40,41])),"../src/catalog/DemoDynamicForm.vue":()=>O(()=>import("./DemoDynamicForm-Z5_7MbBK.js"),__vite__mapDeps([42,43])),"../src/catalog/DemoEmpty.vue":()=>O(()=>import("./DemoEmpty-CeTAk67K.js"),__vite__mapDeps([44,45])),"../src/catalog/DemoForm.vue":()=>O(()=>import("./DemoForm-Chc98GeU.js"),__vite__mapDeps([46,47])),"../src/catalog/DemoGrid.vue":()=>O(()=>import("./DemoGrid-BvFRlTn9.js"),__vite__mapDeps([48,49])),"../src/catalog/DemoIcon.vue":()=>O(()=>import("./DemoIcon-B4M60h3j.js"),__vite__mapDeps([50,51])),"../src/catalog/DemoImage.vue":()=>O(()=>import("./DemoImage-CY4V8y6z.js"),__vite__mapDeps([52,53])),"../src/catalog/DemoInput.vue":()=>O(()=>import("./DemoInput-DGOIuN01.js"),__vite__mapDeps([54,55])),"../src/catalog/DemoInputNumber.vue":()=>O(()=>import("./DemoInputNumber-CotUwAn0.js"),__vite__mapDeps([56,57])),"../src/catalog/DemoLink.vue":()=>O(()=>import("./DemoLink-BILMxPo5.js"),__vite__mapDeps([58,59])),"../src/catalog/DemoList.vue":()=>O(()=>import("./DemoList-Dvt7rDoA.js"),__vite__mapDeps([60,61])),"../src/catalog/DemoLoadMore.vue":()=>O(()=>import("./DemoLoadMore-6bUHJ6Tt.js"),__vite__mapDeps([62,63])),"../src/catalog/DemoLoading.vue":()=>O(()=>import("./DemoLoading-Bl9k-Uie.js"),__vite__mapDeps([64,65])),"../src/catalog/DemoMenu.vue":()=>O(()=>import("./DemoMenu-wnL-CMkI.js"),__vite__mapDeps([66,67])),"../src/catalog/DemoNavBar.vue":()=>O(()=>import("./DemoNavBar-Bp056cNJ.js"),__vite__mapDeps([68,69])),"../src/catalog/DemoNoticeBar.vue":()=>O(()=>import("./DemoNoticeBar-tRFPuugL.js"),__vite__mapDeps([70,71])),"../src/catalog/DemoNotification.vue":()=>O(()=>import("./DemoNotification-DG0sZAvJ.js"),__vite__mapDeps([72,73])),"../src/catalog/DemoPageHeader.vue":()=>O(()=>import("./DemoPageHeader-BWnuckMv.js"),__vite__mapDeps([74,75])),"../src/catalog/DemoPagination.vue":()=>O(()=>import("./DemoPagination-3E4qXQeN.js"),__vite__mapDeps([76,77])),"../src/catalog/DemoPicker.vue":()=>O(()=>import("./DemoPicker-C2oEtl52.js"),__vite__mapDeps([78,79])),"../src/catalog/DemoPopconfirm.vue":()=>O(()=>import("./DemoPopconfirm-kWbQiB0e.js"),__vite__mapDeps([80,81])),"../src/catalog/DemoPopover.vue":()=>O(()=>import("./DemoPopover-9zMftgV2.js"),__vite__mapDeps([82,83])),"../src/catalog/DemoPopup.vue":()=>O(()=>import("./DemoPopup-CuQoo81K.js"),__vite__mapDeps([84,85])),"../src/catalog/DemoProForm.vue":()=>O(()=>import("./DemoProForm-BtCknUjG.js"),__vite__mapDeps([86,87])),"../src/catalog/DemoProTable.vue":()=>O(()=>import("./DemoProTable-8tALvBck.js"),__vite__mapDeps([88,89])),"../src/catalog/DemoProgress.vue":()=>O(()=>import("./DemoProgress-DiGrCP-y.js"),__vite__mapDeps([90,91])),"../src/catalog/DemoPullRefresh.vue":()=>O(()=>import("./DemoPullRefresh-CFEAzpVB.js"),__vite__mapDeps([92,93])),"../src/catalog/DemoRadio.vue":()=>O(()=>import("./DemoRadio-CGFJiIpE.js"),__vite__mapDeps([94,95])),"../src/catalog/DemoRating.vue":()=>O(()=>import("./DemoRating-DwYbTT_B.js"),__vite__mapDeps([96,97])),"../src/catalog/DemoResponsive.vue":()=>O(()=>import("./DemoResponsive-DSdjxHxi.js"),__vite__mapDeps([98,99])),"../src/catalog/DemoResult.vue":()=>O(()=>import("./DemoResult-D_YnbX1j.js"),__vite__mapDeps([100,101])),"../src/catalog/DemoSearchForm.vue":()=>O(()=>import("./DemoSearchForm-Dq7xdrgn.js"),__vite__mapDeps([102,103])),"../src/catalog/DemoSearchSelect.vue":()=>O(()=>import("./DemoSearchSelect-AJlnvS7U.js"),__vite__mapDeps([104,105])),"../src/catalog/DemoSegmented.vue":()=>O(()=>import("./DemoSegmented-Dl1RpQm-.js"),__vite__mapDeps([106,107])),"../src/catalog/DemoSelect.vue":()=>O(()=>import("./DemoSelect-6971d5AE.js"),__vite__mapDeps([108,109])),"../src/catalog/DemoSidebar.vue":()=>O(()=>import("./DemoSidebar-BoU7lfwk.js"),__vite__mapDeps([110,111])),"../src/catalog/DemoSkeleton.vue":()=>O(()=>import("./DemoSkeleton-CglmGVtH.js"),__vite__mapDeps([112,113])),"../src/catalog/DemoSlider.vue":()=>O(()=>import("./DemoSlider-CPcsoCDq.js"),__vite__mapDeps([114,115])),"../src/catalog/DemoSpace.vue":()=>O(()=>import("./DemoSpace-B012wZc7.js"),__vite__mapDeps([116,117])),"../src/catalog/DemoSplitter.vue":()=>O(()=>import("./DemoSplitter-ByPkYvXX.js"),__vite__mapDeps([118,119])),"../src/catalog/DemoStatistic.vue":()=>O(()=>import("./DemoStatistic-DwuEdlM-.js"),__vite__mapDeps([120,121])),"../src/catalog/DemoSteps.vue":()=>O(()=>import("./DemoSteps-BV-3BElY.js"),__vite__mapDeps([122,123])),"../src/catalog/DemoSwipeCell.vue":()=>O(()=>import("./DemoSwipeCell-DBGZ9h2M.js"),__vite__mapDeps([124,125])),"../src/catalog/DemoSwiper.vue":()=>O(()=>import("./DemoSwiper-OcLM_gL9.js"),__vite__mapDeps([126,127])),"../src/catalog/DemoSwitch.vue":()=>O(()=>import("./DemoSwitch-CvFBIpWU.js"),__vite__mapDeps([128,129])),"../src/catalog/DemoTabBar.vue":()=>O(()=>import("./DemoTabBar-C4YFXIMX.js"),__vite__mapDeps([130,131])),"../src/catalog/DemoTable.vue":()=>O(()=>import("./DemoTable-BdcTfo5f.js"),__vite__mapDeps([132,133])),"../src/catalog/DemoTabs.vue":()=>O(()=>import("./DemoTabs-CvLDbbE-.js"),__vite__mapDeps([134,135])),"../src/catalog/DemoTag.vue":()=>O(()=>import("./DemoTag-qcv2YD7y.js"),__vite__mapDeps([136,137])),"../src/catalog/DemoTextarea.vue":()=>O(()=>import("./DemoTextarea-C1h4rWZS.js"),__vite__mapDeps([138,139])),"../src/catalog/DemoTimePicker.vue":()=>O(()=>import("./DemoTimePicker-UmKeaXXp.js"),__vite__mapDeps([140,141])),"../src/catalog/DemoTimeline.vue":()=>O(()=>import("./DemoTimeline-CNg4FyV5.js"),__vite__mapDeps([142,143])),"../src/catalog/DemoToast.vue":()=>O(()=>import("./DemoToast-B2gZjZCi.js"),__vite__mapDeps([144,145])),"../src/catalog/DemoTooltip.vue":()=>O(()=>import("./DemoTooltip-BaNW80OE.js"),__vite__mapDeps([146,147])),"../src/catalog/DemoTour.vue":()=>O(()=>import("./DemoTour-AdDJ1W-N.js"),__vite__mapDeps([148,149])),"../src/catalog/DemoTransfer.vue":()=>O(()=>import("./DemoTransfer-DHtB-Chn.js"),__vite__mapDeps([150,151])),"../src/catalog/DemoTree.vue":()=>O(()=>import("./DemoTree-BlJ9ZPBH.js"),__vite__mapDeps([152,153])),"../src/catalog/DemoTreeSelect.vue":()=>O(()=>import("./DemoTreeSelect-DB21lFbh.js"),__vite__mapDeps([154,155])),"../src/catalog/DemoTypography.vue":()=>O(()=>import("./DemoTypography-ACLi3oQW.js"),__vite__mapDeps([156,157])),"../src/catalog/DemoUpload.vue":()=>O(()=>import("./DemoUpload-BTSIIlAV.js"),__vite__mapDeps([158,159])),"../src/catalog/DemoVirtualList.vue":()=>O(()=>import("./DemoVirtualList-CP8hl5rc.js"),__vite__mapDeps([160,161])),"../src/catalog/DemoYearMonthPicker.vue":()=>O(()=>import("./DemoYearMonthPicker-nSQTSV7N.js"),__vite__mapDeps([162,163]))}),l=E(""),o=E("Vue 3"),n=E(0),a=E(!1),i=E(!1),d=E(!1),u=U(()=>Cu.map(k=>({group:k,entries:rt.filter(m=>m.group===k&&En(m,l.value))})).filter(k=>k.entries.length));function c(){const k=s["../src/catalog/Demo"+r.name.slice(2)+".vue"];return Za({loader:k,onError(m,h,g){i.value=!0,g()}})}const v=r&&c();return et(()=>{a.value=!0;const k=document.querySelector("aside [aria-current]"),m=document.querySelector(".library aside");k&&m&&k.offsetTop>m.clientHeight-50&&(m.scrollTop=k.offsetTop-120)}),(k,m)=>(f(),y("div",{class:Z(["wrap library",{overview:!T(r)}])},[p("button",{class:"catalog-menu outline",onClick:m[0]||(m[0]=h=>d.value=!d.value),"aria-expanded":d.value},[ee(Ve,{name:"list"}),m[5]||(m[5]=te("组件目录 ",-1))],8,wv),T(r)?(f(),y("aside",{key:0,class:Z({expanded:d.value})},[p("a",{href:T(Te)("/components/"),class:"all"},"全部组件 · "+q(T(rt).length),9,$v),Ft(p("input",{type:"search","onUpdate:modelValue":m[1]||(m[1]=h=>l.value=h),placeholder:"查找组件","aria-label":"查找组件"},null,512),[[ol,l.value]]),(f(!0),y(z,null,Y(u.value,h=>(f(),y("section",{key:h.group},[p("h3",null,q(h.group),1),(f(!0),y(z,null,Y(h.entries,g=>(f(),y("a",{href:T(Te)(g.url),key:g.name,"aria-current":g===T(r)?"page":null},[te(q(g.title)+" ",1),p("small",null,q(g.name.slice(2)),1)],8,Vv))),128))]))),128)),u.value.length?R("v-if",!0):(f(),y("p",Pv,"无匹配组件"))],2)):R("v-if",!0),T(r)?(f(),y("article",Tv,[p("div",Cv,[p("a",{href:T(Te)("/components/")},"组件",8,Sv),te(" / "+q(T(r).group),1)]),p("h1",null,[te(q(T(r).title)+" ",1),p("small",null,q(T(r).name),1)]),p("p",null,q(T(r).platform),1),p("div",Ev,[p("h2",null,[m[6]||(m[6]=te(" 在线演示 ",-1)),T(nl)!==T(Rt)?(f(),y("small",Dv,"v"+q(T(nl)),1)):R("v-if",!0)]),p("button",{onClick:m[2]||(m[2]=h=>n.value++)},[ee(Ve,{name:"reset"}),m[7]||(m[7]=te("重置示例",-1))])]),p("div",Mv,[i.value?(f(),y("p",Av,[m[8]||(m[8]=te("加载失败，请检查网络后",-1)),p("a",{href:T(Te)(T(r).url)},"重新加载",8,Lv),m[9]||(m[9]=te("。",-1))])):a.value?(f(),Re(Di,{key:1},{fallback:_r(()=>[...m[10]||(m[10]=[te("示例加载中…",-1)])]),default:_r(()=>[(f(),Re(T(v),{key:n.value,dark:e.dark,class:"sample"},null,8,["dark"]))]),_:1})):R("v-if",!0),m[11]||(m[11]=p("noscript",null,"请启用 JavaScript 运行示例。",-1))]),p("div",Rv,[m[12]||(m[12]=p("h2",null,"示例代码",-1)),p("div",Bv,[(f(),y(z,null,Y(["Vue 3","uni-app"],h=>p("button",{key:h,onClick:g=>o.value=h,"aria-pressed":o.value===h},q(h),9,Iv)),64))])]),(f(),Re(Mt,{key:o.value,label:o.value,code:o.value==="Vue 3"?T(r).code:T(r).uni},null,8,["label","code"])),o.value==="uni-app"?(f(),y("p",jv," 此处提供 H5 和微信小程序源码。上方在线演示运行在 Vue 3 浏览器环境。 ")):R("v-if",!0),m[14]||(m[14]=p("h2",null,"API",-1)),(f(!0),y(z,null,Y([["属性",T(r).props],["事件",T(r).events]],([h,g])=>(f(),y("section",{key:h},[p("h3",null,q(h),1),g.length?(f(),y("table",Ov,[p("thead",null,[p("tr",null,[m[13]||(m[13]=p("th",null,"名称",-1)),p("th",null,q(h==="属性"?"类型":"参数"),1),h==="属性"?(f(),y("th",Fv,"是否必填")):R("v-if",!0)])]),p("tbody",null,[(f(!0),y(z,null,Y(g,$=>(f(),y("tr",{key:$.key},[p("td",null,q($.key),1),p("td",null,q($.type),1),h==="属性"?(f(),y("td",Nv,q($.required?"必填":"可选"),1)):R("v-if",!0)]))),128))])])):(f(),y("p",Uv,"无自定义"+q(h),1))]))),128)),m[15]||(m[15]=p("h3",null,"插槽",-1)),p("p",null,q(T(r).slots.join("、")||"无插槽"),1),m[16]||(m[16]=p("h3",null,"使用提示",-1)),p("p",null,q(T(r).error),1)])):(f(),y("article",zv,[m[18]||(m[18]=p("h1",null,"组件总览",-1)),p("p",null,"共 "+q(T(rt).length)+" 个组件，选择组件查看在线演示、源码和 API。",1),Ft(p("input",{type:"search","onUpdate:modelValue":m[3]||(m[3]=h=>l.value=h),placeholder:"输入名称、分类或英文名","aria-label":"查找组件"},null,512),[[ol,l.value]]),(f(!0),y(z,null,Y(u.value,h=>(f(),y("section",{key:h.group},[p("h2",null,[te(q(h.group)+" ",1),p("small",null,q(h.entries.length),1)]),p("div",Kv,[(f(!0),y(z,null,Y(h.entries,g=>(f(),y("a",{href:T(Te)(g.url),key:g.name},[te(q(g.title),1),p("small",null,q(g.name),1),ee(Ve,{name:"next"})],8,Wv))),128))])]))),128)),u.value.length?R("v-if",!0):(f(),y("p",Gv,[m[17]||(m[17]=te("没有匹配项。",-1)),p("button",{onClick:m[4]||(m[4]=h=>l.value="")},"清空搜索")]))]))],2))}},Jv={key:0,class:"wrap article examples"},Zv={class:"tiles"},Xv=["href"],Qv={key:1,class:"wrap library"},eh={class:"page-nav"},th=["href","aria-current"],rh={key:0,class:"detail"},sh={class:"picker"},lh=["aria-pressed","onClick"],oh=["href"],nh=["href"],ah=["href"],ih=["href"],uh={key:1,class:"detail"},dh=["href"],ch={key:2,class:"detail"},ph=["href"],fh={__name:"Pages",props:{path:String,dark:Boolean},setup(e){const t=E("Vue 3"),r=E(!1),s=rt.find(o=>o.name==="HnSwitch"),l=os+"/releases/download/v"+Rt+"/";return(o,n)=>e.path==="/examples/"?(f(),y("section",Jv,[n[1]||(n[1]=p("h1",null,"页面模板",-1)),n[2]||(n[2]=p("p",null," 在新标签页中打开 Vue 3 示例。登录、数据和发布均为本地模拟，请勿输入真实身份信息或选择私人文件。 ",-1)),p("div",Zv,[(f(!0),y(z,null,Y(T(Sn),([a,i,d,u])=>(f(),y("a",{key:a,href:T(Te)("/play/#/"+a),target:"_blank",rel:"noopener"},[ee(Ve,{name:u},null,8,["name"]),p("h2",null,q(i),1),p("p",null,q(d),1),ee(Ve,{name:"external"})],8,Xv))),128))])])):(f(),y("div",Qv,[p("aside",eh,[(f(!0),y(z,null,Y(T(ns),([a,,i])=>(f(),y("a",{key:a,href:T(Te)(a),"aria-current":a===e.path?"page":null},q(i),9,th))),128))]),e.path==="/guide/"?(f(),y("article",rh,[n[7]||(n[7]=p("h1",null,"快速开始",-1)),p("p",null," Vuno JS v"+q(T(Rt))+" 支持 Vue 3.4.21 及以上的 Vue 3 项目。请使用已有的 Vue 3 或 uni-app Vue 3 工程，按目标平台选择对应的安装包。 ",1),p("div",sh,[(f(),y(z,null,Y(["Vue 3","uni-app"],a=>p("button",{key:a,"aria-pressed":t.value===a,onClick:i=>t.value=a},q(a),9,lh)),64))]),n[8]||(n[8]=p("h2",null,"1. 下载并安装",-1)),p("p",null,[te(q(t.value==="Vue 3"?"适用于普通 Vue 3 网页和 PC Web。":"适用于使用 Vue 3 的 uni-app H5 和微信小程序。")+" 从 ",1),p("a",{href:T(yo)},"GitHub Release",8,oh),n[3]||(n[3]=te(" 下载压缩包，放在项目根目录，无需解压。当前未发布到 npm 注册表。 ",-1))]),p("a",{class:"cta",href:l+"vunojs-"+(t.value==="Vue 3"?"vue":"uni")+"-"+T(Rt)+".tgz"},[te("下载 "+q(t.value)+" 安装包 ",1),ee(Ve,{name:"arrow"})],8,nh),p("p",null,[n[4]||(n[4]=te("可对照 ",-1)),p("a",{href:l+"SHA256SUMS"},"SHA256SUMS",8,ah),n[5]||(n[5]=te(" 核对文件摘要，然后在项目根目录执行",-1))]),ee(Mt,{label:"终端",code:"npm install ./vunojs-"+(t.value==="Vue 3"?"vue":"uni")+"-"+T(Rt)+".tgz"},null,8,["code"]),n[9]||(n[9]=p("h2",null,"2. 引入样式",-1)),p("p",null,q(t.value==="Vue 3"?"在应用入口 main.js 或 main.ts 中导入一次公共样式。":"在 App.vue 的全局样式块中导入样式。请勿添加 scoped。"),1),ee(Mt,{label:t.value==="Vue 3"?"main.js":"App.vue",code:t.value==="Vue 3"?'import "@vunojs/vue/style.css"':`<style>
@import "@vunojs/uni/style.css";
</style>`},null,8,["label","code"]),n[10]||(n[10]=p("h2",null,"3. 创建第一个组件",-1)),n[11]||(n[11]=p("p",null,"将下方代码保存为单文件组件并放入页面。点击开关，检查状态文字是否同步更新。",-1)),ee(Mt,{label:"Reminder.vue",code:t.value==="Vue 3"?T(s).code:T(s).uni},null,8,["code"]),p("p",null," 在"+q(t.value==="Vue 3"?"浏览器中运行项目":"H5 或微信开发者工具中编译运行页面")+"。若控件没有样式，请检查公共样式和外层 hx-root。若导入失败，请核对安装包名及路径大小写。 ",1),p("a",{class:"more",href:T(Te)(T(s).url)},[n[6]||(n[6]=te("运行开关示例 ",-1)),ee(Ve,{name:"arrow"})],8,ih)])):e.path==="/design/"?(f(),y("article",uh,[n[13]||(n[13]=p("h1",null,"设计与主题",-1)),n[14]||(n[14]=p("p",null," 用 hx-root 定义组件作用域，在同一节点加入 hx-dark 即可切换深色模式。嵌套的 hx-root 需要单独同步主题。 ",-1)),n[15]||(n[15]=p("h2",null,"局部主题",-1)),p("div",{class:Z(["preview hx-root",{"hx-dark":r.value}])},[ee(T(Kr),{primary:"",label:r.value?"切到浅色":"切到深色",onClick:n[0]||(n[0]=a=>r.value=!r.value)},null,8,["label"])],2),ee(Mt,{label:"Vue",code:'<div class="hx-root'+(r.value?" hx-dark":"")+`">
  <HnButton primary label="保存" />
</div>`},null,8,["code"]),n[16]||(n[16]=p("h2",null,"主题变量",-1)),n[17]||(n[17]=p("p",null,"给根节点添加自定义类，在公共样式之后覆盖对应的 CSS 变量。下列色块随官网主题切换。",-1)),(f(),y(z,null,Y([["canvas","画布"],["surface","卡片"],["ink","正文"],["muted","辅助文字"],["accent","强调色"],["line","边框"]],([a,i])=>p("div",{class:"swatch",key:a},[p("i",{style:_e({background:"var(--hn-"+a+")"})},null,4),te(q(i)+" ",1),p("code",null,"--hn-"+q(a),1)])),64)),ee(Mt,{label:"CSS",code:`.hx-root.my-project {
  --hn-accent: #255bcc;
}`}),n[18]||(n[18]=p("h2",null,"响应式布局",-1)),n[19]||(n[19]=p("p",null," 从 760 像素起使用桌面表格和锚点浮层，窄屏优先使用卡片和底部面板。弹层关闭后恢复触发点焦点，错误状态需配合文字提示。 ",-1)),p("a",{class:"more",href:T(Te)("/components/responsive/")},[n[12]||(n[12]=te("查看响应式组件 ",-1)),ee(Ve,{name:"arrow"})],8,dh)])):(f(),y("article",ch,[n[21]||(n[21]=p("h1",null,"更新日志",-1)),n[22]||(n[22]=p("h2",null,"v1.0.0 · 2026-12-23",-1)),n[23]||(n[23]=p("p",null," 首个正式版包含 82 个组件家族及 6 个页面模板。Vue 3 与 uni-app 分包交付。组件中心可切换示例源码、查询接口和体验交互。 ",-1)),n[24]||(n[24]=p("h2",null,"升级与回退",-1)),n[25]||(n[25]=p("p",null," RC2 用户更新对应安装包即可。早期实验版请将 @huanian-ui/vue 和 @huanian-ui/uni 替换为 @vunojs/vue 和 @vunojs/uni，包括样式和子路径。组件仍使用 Hn 前缀。 ",-1)),n[26]||(n[26]=p("p",null,"升级前备份原包和锁文件。需要回退时，同步恢复原包、导入路径、模板与锁文件，重新安装并构建。",-1)),p("a",{class:"cta",href:T(yo)},[n[20]||(n[20]=te("GitHub Release ",-1)),ee(Ve,{name:"external"})],8,ph)]))]))}},mh={class:"mast"},yh={class:"wrap bar"},vh=["href"],hh=["href","aria-current"],kh=["aria-pressed"],gh=["href"],bh=["aria-expanded"],xh={key:1,class:"wrap article"},_h=["href"],qh={class:"wrap"},Hh=["href"],wh=["href"],$h=["href"],Vh={class:"query"},Ph={class:"results"},Th=["href"],Ch={key:0},Sh={__name:"App",props:{path:String},setup(e){const t=E(!1),r=E(!1),s=E(),l=E(""),o=E(0),n=E(),a=E(),i=E(),d=ns.map(([x,H,_])=>({url:x,title:H,name:"",group:"文档",keywords:_+(x==="/guide/"?" 安装 入门 下载":"")})).concat(rt);function u(){o.value=0,s.value.querySelector(".results").scrollTop=0}const c=U(()=>d.filter(x=>En(x,l.value)));function v(){t.value=!t.value,document.documentElement.classList.toggle("night",t.value);try{localStorage.setItem("vuno-doc-theme",t.value?"dark":"light")}catch{}}function k(){r.value=!1,l.value="",o.value=0,s.value.showModal(),n.value.focus()}function m(){r.value=!r.value,r.value&&Ue(()=>{var x,H;return(H=(x=a.value)==null?void 0:x.querySelector("a"))==null?void 0:H.focus()})}function h(x){r.value&&(r.value=!1,Ue(()=>{var H;return(H=i.value)==null?void 0:H.focus()}))}function g(x){(x.ctrlKey||x.metaKey)&&x.key.toLowerCase()==="k"&&(x.preventDefault(),s.value.open||k()),x.key==="Escape"&&h()}function $(x){const H=c.value.length;H&&(o.value=(o.value+x+H)%H,Ue(()=>{var _;return(_=s.value.querySelector(".chosen"))==null?void 0:_.scrollIntoView({block:"nearest"})}))}function w(){c.value.length&&location.assign(Te(c.value[o.value].url))}return et(()=>{t.value=document.documentElement.classList.contains("night"),window.addEventListener("keydown",g)}),Hl(()=>window.removeEventListener("keydown",g)),(x,H)=>(f(),y("div",{class:Z(["hx-root site",{"hx-dark":t.value}])},[H[12]||(H[12]=p("a",{href:"#content",class:"skip"},"跳到正文",-1)),p("header",mh,[p("div",yh,[p("a",{class:"logo",href:T(Te)("/")},[...H[7]||(H[7]=[p("img",{src:Cn,alt:""},null,-1),te("Vuno JS",-1)])],8,vh),p("nav",{id:"site-nav",ref_key:"nav",ref:a,class:Z({open:r.value}),"aria-label":"主导航"},[(f(!0),y(z,null,Y(T(ns),([_,P])=>(f(),y("a",{key:_,href:T(Te)(_),"aria-current":e.path.startsWith(_)?"page":null},q(P),9,hh))),128))],2),p("button",{class:"find",onClick:k,"aria-label":"搜索文档 Ctrl K","aria-keyshortcuts":"Control+K Meta+K"},[ee(Ve,{name:"search"}),H[8]||(H[8]=p("span",null,"搜索文档",-1)),H[9]||(H[9]=p("kbd",null,"Ctrl K",-1))]),p("button",{class:"tool","aria-label":"切换主题","aria-pressed":t.value,onClick:v},[ee(Ve,{name:t.value?"sun":"moon"},null,8,["name"])],8,kh),p("a",{class:"tool gh",href:T(os),"aria-label":"GitHub"},[ee(Ve,{name:"github"})],8,gh),p("button",{class:"tool burger",ref_key:"burger",ref:i,"aria-expanded":r.value,"aria-controls":"site-nav","aria-label":"导航菜单",onClick:m},[ee(Ve,{name:r.value?"close":"menu"},null,8,["name"])],8,bh)])]),p("main",{id:"content",onClick:H[0]||(H[0]=_=>r.value=!1)},[e.path==="/"?(f(),Re(_v,{key:0,dark:t.value},null,8,["dark"])):Object.hasOwn(T(Su),e.path)?e.path.startsWith("/components/")?(f(),Re(Yv,{key:2,path:e.path,dark:t.value},null,8,["path","dark"])):(f(),Re(fh,{key:3,path:e.path,dark:t.value},null,8,["path","dark"])):(f(),y("section",xh,[H[10]||(H[10]=p("h1",null,"404 · 页面未找到",-1)),H[11]||(H[11]=p("p",null,"链接可能已变更，请搜索组件或返回首页。",-1)),p("a",{class:"cta",href:T(Te)("/")},"返回首页",8,_h)]))]),p("footer",null,[p("div",qh,[p("span",null,"Vuno JS · 演示 v"+q(T(nl)),1),p("a",{href:T(Te)("/changelog/")},"更新日志",8,Hh),p("a",{href:T(Te)("/licenses.txt")},"开源许可",8,wh),p("a",{href:T(os)},"GitHub",8,$h)])]),p("dialog",{ref_key:"dialog",ref:s,"aria-label":"搜索文档",onClick:H[6]||(H[6]=Ge(_=>s.value.close(),["self"]))},[p("div",Vh,[ee(Ve,{name:"search"}),Ft(p("input",{ref_key:"input",ref:n,placeholder:"搜索组件、分类或文档","aria-label":"关键词","onUpdate:modelValue":H[1]||(H[1]=_=>l.value=_),onInput:u,onKeydown:[H[2]||(H[2]=zr(Ge(_=>$(1),["prevent"]),["down"])),H[3]||(H[3]=zr(Ge(_=>$(-1),["prevent"]),["up"])),H[4]||(H[4]=zr(Ge(_=>!_.isComposing&&w(),["prevent"]),["enter"]))]},null,544),[[ol,l.value]]),p("button",{class:"tool","aria-label":"关闭搜索",onClick:H[5]||(H[5]=_=>s.value.close())},[ee(Ve,{name:"close"})])]),p("div",Ph,[(f(!0),y(z,null,Y(c.value,(_,P)=>(f(),y("a",{key:_.url,href:T(Te)(_.url),class:Z({chosen:P===o.value})},[te(q(_.title)+" "+q(_.name),1),p("small",null,q(_.group),1)],10,Th))),128)),c.value.length?R("v-if",!0):(f(),y("p",Ch,"未找到结果，请尝试其他关键词。"))])],512)],2))}},Eh=location.pathname.slice(7).replace(/index\.html$/,"");$u(Sh,{path:Eh}).mount("#app");export{ic as $,Yh as A,Td as B,uk as C,Mh as D,jh as E,hk as F,Tk as G,Un as H,Re as I,Ah as J,Dh as K,Bh as L,Gh as M,Nh as N,yk as O,ek as P,zh as Q,ik as R,Gk as S,Ac as T,Oh as U,Hk as V,Kk as W,Wk as X,vk as Y,Sk as Z,Kr as _,ee as a,Yk as a0,kk as a1,_k as a2,Rn as a3,R as a4,Rk as a5,Lk as a6,fk as a7,Uk as a8,Ep as a9,lf as aA,Dk as aB,Uh as aC,Bk as aD,mk as aE,ok as aF,Xh as aa,bk as ab,jk as ac,Mk as ad,rk as ae,od as af,Zh as ag,Lh as ah,hp as ai,Wh as aj,Qh as ak,dk as al,Vk as am,zk as an,Nk as ao,Ok as ap,Gd as aq,wk as ar,Rh as as,tk as at,sk as au,ck as av,Fh as aw,xk as ax,qk as ay,Ak as az,Fk as b,y as c,I as d,Yy as e,gk as f,Pk as g,p as h,Kh as i,te as j,Ik as k,ak as l,Ck as m,Z as n,f as o,nk as p,$k as q,E as r,lk as s,q as t,T as u,Jh as v,_r as w,Ek as x,Ih as y,pk as z};
