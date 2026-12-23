function __vite__mapDeps(indexes) {
  if (!__vite__mapDeps.viteFileDeps) {
    __vite__mapDeps.viteFileDeps = ["assets/DemoActionSheet-CrP08J3Y.js","assets/DemoActionSheet-DRY9ilA4.css","assets/DemoAlert-CtHxsWVJ.js","assets/DemoAlert-LE-V1Wn-.css","assets/DemoAnchor-11lbBsta.js","assets/DemoAnchor-yYXP3q7v.css","assets/DemoAuth-L1caQ6cu.js","assets/DemoAuth-jtvSrYSp.css","assets/DemoAvatar-BP7YOJtZ.js","assets/DemoAvatar-BytSsk6c.css","assets/DemoBackTop-DWdPlgOw.js","assets/DemoBackTop-BNjeBKWP.css","assets/DemoBadge-BjrB6mbz.js","assets/DemoBadge-BG-D-CGu.css","assets/DemoBreadcrumb-jMlvQtz2.js","assets/DemoBreadcrumb-DdyKA4e6.css","assets/DemoButton-CzIryBIL.js","assets/DemoButton-BnnxerF1.css","assets/DemoCalendar-Cq6IbRrX.js","assets/DemoCalendar-X3P1Q3db.css","assets/DemoCard-Dw9m7k5j.js","assets/DemoCard-sKylb2Ae.css","assets/DemoCascader-9PDCh4-H.js","assets/DemoCascader-Cjbdy8Ts.css","assets/DemoCheckbox-DVltr8gN.js","assets/DemoCheckbox-CvXRZ2Wg.css","assets/DemoCollapse-ZImF7SNL.js","assets/DemoCollapse-BgSsa2qh.css","assets/DemoContainer-Dko_6wTW.js","assets/DemoContainer-CLWjOhxQ.css","assets/DemoDatePicker-eHpRFTA7.js","assets/DemoDatePicker-B-uTu6Y5.css","assets/DemoDescriptions-B9nxs6Hu.js","assets/DemoDescriptions-DI9hWOy2.css","assets/DemoDialog-WLYYC6yq.js","assets/DemoDialog-COQsYZZn.css","assets/DemoDivider-BL8eBfRB.js","assets/DemoDivider-A0nmjgqa.css","assets/DemoDrawer-DKv20htu.js","assets/DemoDrawer-CwuwMYLR.css","assets/DemoDropdown-DW3XBDb4.js","assets/DemoDropdown-rSFpIzxf.css","assets/DemoDynamicForm-A9Tc7YPK.js","assets/DemoDynamicForm-eMR4D-cM.css","assets/DemoEmpty-CxZzGrls.js","assets/DemoEmpty-DSokgyRp.css","assets/DemoForm-DSSSLoLn.js","assets/DemoForm-3zurQbfr.css","assets/DemoGrid-CrPhZE46.js","assets/DemoGrid-B_DpqK1I.css","assets/DemoIcon-CT_AICHo.js","assets/DemoIcon-Bie9Skq9.css","assets/DemoImage-DDEQhzyQ.js","assets/DemoImage-VfqF7np3.css","assets/DemoInput-DGX8l3-r.js","assets/DemoInput-Dp0esVPI.css","assets/DemoInputNumber-C9-mjZzG.js","assets/DemoInputNumber-Cz_qByz4.css","assets/DemoLink-WLvAm9jT.js","assets/DemoLink-CzaautZJ.css","assets/DemoList-C1kXIKkP.js","assets/DemoList-CzYROS68.css","assets/DemoLoadMore-b4ylIxOM.js","assets/DemoLoadMore-yOxz4Woj.css","assets/DemoLoading-7ubhJHU7.js","assets/DemoLoading-BYaXVWqL.css","assets/DemoMenu-D3vU6x-M.js","assets/DemoMenu-CPWHcgik.css","assets/DemoNavBar-DnjiYUOW.js","assets/DemoNavBar-BWNbCrB5.css","assets/DemoNoticeBar-DCI1W0Er.js","assets/DemoNoticeBar-C9M5Vrbg.css","assets/DemoNotification-B90RhEuP.js","assets/DemoNotification-IFga1H5G.css","assets/DemoPageHeader-DTy66Kxp.js","assets/DemoPageHeader-IgDzVoB1.css","assets/DemoPagination-D_grwe3M.js","assets/DemoPagination-MK3UMfAM.css","assets/DemoPicker-CD9YIfbT.js","assets/DemoPicker-BqhGqcH_.css","assets/DemoPopconfirm-Cu7dctKs.js","assets/DemoPopconfirm-BJgf55A9.css","assets/DemoPopover-B5voxJUZ.js","assets/DemoPopover-BpYKLnyy.css","assets/DemoPopup-njXVTGzK.js","assets/DemoPopup-CTAnros9.css","assets/DemoProForm-_mNuoqi0.js","assets/DemoProForm-BmTmV7xa.css","assets/DemoProTable-C0rYJTV4.js","assets/DemoProTable-CFkEjoWa.css","assets/DemoProgress-BBhT_AOX.js","assets/DemoProgress-4auWrc4Y.css","assets/DemoPullRefresh-3G2PGTOr.js","assets/DemoPullRefresh-DDHRnWyB.css","assets/DemoRadio-BuoiMe2z.js","assets/DemoRadio-BMFQHXtr.css","assets/DemoRating-YDTkLhG7.js","assets/DemoRating-C0U4HkVQ.css","assets/DemoResponsive-D8oson5Z.js","assets/DemoResponsive-IQT2Yg6i.css","assets/DemoResult-C7eIvZYs.js","assets/DemoResult-BNPs3Ro7.css","assets/DemoSearchForm-BnbUCqvt.js","assets/DemoSearchForm-DAfekWeb.css","assets/DemoSearchSelect-DA2s9kR1.js","assets/DemoSearchSelect-VwomcpGX.css","assets/DemoSegmented-DxYoGqIR.js","assets/DemoSegmented-LKpQr6dB.css","assets/DemoSelect-D9E2TyFN.js","assets/DemoSelect-hR0L7r6G.css","assets/DemoSidebar-C8YIRvZ2.js","assets/DemoSidebar-CXI2zu76.css","assets/DemoSkeleton-CA-Fs2IO.js","assets/DemoSkeleton-k8a2G6pg.css","assets/DemoSlider-eu-cL0B_.js","assets/DemoSlider-C-qYb2X8.css","assets/DemoSpace-MvSWoeZk.js","assets/DemoSpace-DrX2L4kh.css","assets/DemoSplitter-BfeH7kTZ.js","assets/DemoSplitter-Vtpr24wV.css","assets/DemoStatistic-BzZvv--W.js","assets/DemoStatistic-DLVZWJZk.css","assets/DemoSteps-ChtDTmSZ.js","assets/DemoSteps-C48cL1Ja.css","assets/DemoSwipeCell-o2dxFHGH.js","assets/DemoSwipeCell-CSHGxGW8.css","assets/DemoSwiper-BueMTcz2.js","assets/DemoSwiper-Cy3REOsz.css","assets/DemoSwitch-DJkCMBHu.js","assets/DemoSwitch-D_a8qfdc.css","assets/DemoTabBar-mX8_80Tq.js","assets/DemoTabBar-By5lb6np.css","assets/DemoTable-BSMpp2SN.js","assets/DemoTable-BsMY5d3A.css","assets/DemoTabs-Dp9Qn7B8.js","assets/DemoTabs-DUUX-fc0.css","assets/DemoTag-BqR6_Jgo.js","assets/DemoTag-D_2SDFvp.css","assets/DemoTextarea-BBvB-0Db.js","assets/DemoTextarea-M2NaCLy0.css","assets/DemoTimePicker-ZexVkROw.js","assets/DemoTimePicker-CarjFQMK.css","assets/DemoTimeline-iuW9Wuy-.js","assets/DemoTimeline-BfSjhl8E.css","assets/DemoToast-ChVeDH1F.js","assets/DemoToast-D4fuBRn1.css","assets/DemoTooltip-BmoqzTkv.js","assets/DemoTooltip-DB4t5bip.css","assets/DemoTour-CQYi2_q7.js","assets/DemoTour-BhXhAqGN.css","assets/DemoTransfer-goDiHomq.js","assets/DemoTransfer-Ds1tIbH4.css","assets/DemoTree-BUTfsewO.js","assets/DemoTree-BZB7K5uU.css","assets/DemoTreeSelect-9VhFD2Hu.js","assets/DemoTreeSelect-BbC_LYro.css","assets/DemoTypography-BTuY4fy8.js","assets/DemoTypography-DSmbqXy_.css","assets/DemoUpload-D1soFceP.js","assets/DemoUpload-BU_ZUdAM.css","assets/DemoVirtualList-BcrILhqd.js","assets/DemoVirtualList-DyZvmCS7.css","assets/DemoYearMonthPicker-3P8Bop43.js","assets/DemoYearMonthPicker-CudaA5Jt.css"]
  }
  return indexes.map((i) => __vite__mapDeps.viteFileDeps[i])
}
(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const o of l)if(o.type==="childList")for(const n of o.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&s(n)}).observe(document,{childList:!0,subtree:!0});function r(l){const o={};return l.integrity&&(o.integrity=l.integrity),l.referrerPolicy&&(o.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?o.credentials="include":l.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function s(l){if(l.ep)return;l.ep=!0;const o=r(l);fetch(l.href,o)}})();/**
* @vue/shared v3.5.46
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function al(e){const t=Object.create(null);for(const r of e.split(","))t[r]=1;return r=>r in t}const be={},Mt=[],ct=()=>{},go=()=>!1,wr=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),is=e=>e.startsWith("onUpdate:"),De=Object.assign,il=(e,t)=>{const r=e.indexOf(t);r>-1&&e.splice(r,1)},Un=Object.prototype.hasOwnProperty,pe=(e,t)=>Un.call(e,t),ee=Array.isArray,Pt=e=>rr(e)==="[object Map]",Wr=e=>rr(e)==="[object Set]",Bl=e=>rr(e)==="[object Date]",le=e=>typeof e=="function",$e=e=>typeof e=="string",rt=e=>typeof e=="symbol",ke=e=>e!==null&&typeof e=="object",bo=e=>(ke(e)||le(e))&&le(e.then)&&le(e.catch),xo=Object.prototype.toString,rr=e=>xo.call(e),zn=e=>rr(e).slice(8,-1),_o=e=>rr(e)==="[object Object]",ul=e=>$e(e)&&e!=="NaN"&&e[0]!=="-"&&""+parseInt(e,10)===e,Lt=al(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),Kn=1e4,us=e=>{let t=Object.create(null),r=0;return s=>{const l=t[s];return l!==void 0?l:(++r>Kn&&(t=Object.create(null),r=1),t[s]=e(s))}},Wn=/-\w/g,et=us(e=>e.replace(Wn,t=>t.slice(1).toUpperCase())),Gn=/\B([A-Z])/g,Ct=us(e=>e.replace(Gn,"-$1").toLowerCase()),qo=us(e=>e.charAt(0).toUpperCase()+e.slice(1)),$s=us(e=>e?`on${qo(e)}`:""),dt=(e,t)=>!Object.is(e,t),jr=(e,...t)=>{for(let r=0;r<e.length;r++)e[r](...t)},Ho=(e,t,r,s=!1)=>{Object.defineProperty(e,t,{configurable:!0,enumerable:!1,writable:s,value:r})},dl=e=>{const t=parseFloat(e);return isNaN(t)?e:t},Yn=e=>{const t=$e(e)?Number(e):NaN;return isNaN(t)?e:t};let Ll;const ds=()=>Ll||(Ll=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function xe(e){if(ee(e)){const t={};for(let r=0;r<e.length;r++){const s=e[r],l=$e(s)?Qn(s):xe(s);if(l)for(const o in l)t[o]=l[o]}return t}else if($e(e)||ke(e))return e}const Jn=/;(?![^(]*\))/g,Zn=/:([^]+)/,Xn=/"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;function Qn(e){const t={};return e.replace(Xn,r=>r.startsWith("/*")?"":r).split(Jn).forEach(r=>{if(r){const s=r.split(Zn);s.length>1&&(t[s[0].trim()]=s[1].trim())}}),t}function Y(e){let t="";if($e(e))t=e;else if(ee(e))for(let r=0;r<e.length;r++){const s=Y(e[r]);s&&(t+=s+" ")}else if(ke(e))for(const r in e)e[r]&&(t+=r+" ");return t.trim()}const ea="itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly",ta=al(ea);function wo(e){return!!e||e===""}function ra(e,t,r){if(e.length!==t.length)return!1;let s=!0;for(let l=0;s&&l<e.length;l++)s=cs(e[l],t[l],r);return s}function Rl(e,t,r){if(e.size!==t.size)return!1;const s=Array.from(t),l=new Uint8Array(s.length);for(const o of e){let n=-1;for(let a=0;a<s.length;a++)if(!l[a]&&cs(o,s[a],r)){n=a;break}if(n<0)return!1;l[n]=1}return!0}function sa(e,t,r){let s=Pt(e),l=Pt(t);if(s||l||(s=Wr(e),l=Wr(t),s||l))return s&&l?Rl(e,t,r):!1;const o=Object.keys(e).length,n=Object.keys(t).length;if(o!==n)return!1;for(const a in e){const i=pe(e,a),d=pe(t,a);if(i&&!d||!i&&d||!cs(e[a],t[a],r))return!1}return jl(e)===jl(t)}function Il(e,t,r,s){r||(r=[new Map,new Map]);const[l,o]=r;if(l.has(e)||o.has(t))return l.get(e)===t&&o.get(t)===e;l.set(e,t),o.set(t,e);const n=s(e,t,r);return l.delete(e),o.delete(t),n}function cs(e,t,r){if(e===t)return!0;let s=Bl(e),l=Bl(t);return s||l?s&&l?e.getTime()===t.getTime():!1:(s=rt(e),l=rt(t),s||l?e===t:(s=ee(e),l=ee(t),s||l?s&&l?Il(e,t,r,ra):!1:(s=ke(e),l=ke(t),s||l?!s||!l?!1:Il(e,t,r,sa):String(e)===String(t))))}function jl(e){return Object.getPrototypeOf(e)===null&&e[Symbol.toPrimitive]==null&&typeof e.toString!="function"&&typeof e.valueOf!="function"?rr(e):String(e)}const $o=e=>!!(e&&e.__v_isRef===!0),x=e=>$e(e)?e:e==null?"":ee(e)||ke(e)&&(e.toString===xo||!le(e.toString))?$o(e)?x(e.value):JSON.stringify(e,Vo,2):String(e),Vo=(e,t)=>$o(t)?Vo(e,t.value):Pt(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((r,[s,l],o)=>(r[Vs(s,o)+" =>"]=l,r),{})}:Wr(t)?{[`Set(${t.size})`]:[...t.values()].map(r=>Vs(r))}:rt(t)?Vs(t):ke(t)&&!ee(t)&&!_o(t)?String(t):t,Vs=(e,t="")=>{var r;return rt(e)?`Symbol(${(r=e.description)!=null?r:t})`:e};/**
* @vue/reactivity v3.5.46
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Se;class la{constructor(t=!1){this.detached=t,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!t&&Se&&(Se.active?(this.parent=Se,this.index=(Se.scopes||(Se.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let t,r;if(this.scopes){const s=this.scopes.slice();for(t=0,r=s.length;t<r;t++)s[t].pause()}for(t=0,r=this.effects.length;t<r;t++)this.effects[t].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let t,r;if(this.scopes){const l=this.scopes.slice();for(t=0,r=l.length;t<r;t++)l[t].resume()}const s=this.effects.slice();for(t=0,r=s.length;t<r;t++)s[t].resume()}}run(t){if(this._active){const r=Se;try{return Se=this,t()}finally{Se=r}}}on(){++this._on===1&&(this.prevScope=Se,Se=this)}off(){if(this._on>0&&--this._on===0){if(Se===this)Se=this.prevScope;else{let t=Se;for(;t;){if(t.prevScope===this){t.prevScope=this.prevScope;break}t=t.prevScope}}this.prevScope=void 0}}stop(t){if(this._active){this._active=!1;let r,s;for(r=0,s=this.effects.length;r<s;r++)this.effects[r].stop();for(this.effects.length=0,r=0,s=this.cleanups.length;r<s;r++)this.cleanups[r]();if(this.cleanups.length=0,this.scopes){const l=this.scopes.slice();for(r=0,s=l.length;r<s;r++)l[r].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!t){const l=this.parent.scopes.pop();l&&l!==this&&(this.parent.scopes[this.index]=l,l.index=this.index)}this.parent=void 0}}}function Po(){return Se}function To(e,t=!1){Se&&(Se.active?Se.cleanups.push(e):e())}let qe;const Ps=new WeakSet;class Co{constructor(t){this.fn=t,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Se&&(Se.active?Se.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,Ps.has(this)&&(Ps.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Eo(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Ol(this),Do(this);const t=qe,r=tt;qe=this,tt=!0;try{return this.fn()}finally{Mo(this),qe=t,tt=r,this.flags&=-3}}stop(){if(this.flags&1){for(let t=this.deps;t;t=t.nextDep)fl(t);this.deps=this.depsTail=void 0,Ol(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?Ps.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){Fs(this)&&this.run()}get dirty(){return Fs(this)}}let So=0,fr,mr;function Eo(e,t=!1){if(e.flags|=8,t){e.next=mr,mr=e;return}e.next=fr,fr=e}function cl(){So++}function pl(){if(--So>0)return;if(mr){let t=mr;for(mr=void 0;t;){const r=t.next;t.next=void 0,t.flags&=-9,t=r}}let e;for(;fr;){let t=fr;for(fr=void 0;t;){const r=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(s){e||(e=s)}t=r}}if(e)throw e}function Do(e){for(let t=e.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function Mo(e){let t,r=e.depsTail,s=r;for(;s;){const l=s.prevDep;s.version===-1?(s===r&&(r=l),fl(s),oa(s)):t=s,s.dep.activeLink=s.prevActiveLink,s.prevActiveLink=void 0,s=l}e.deps=t,e.depsTail=r}function Fs(e){for(let t=e.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(Ao(t.dep.computed)||t.dep.version!==t.version))return!0;return!!e._dirty}function Ao(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===hr)||(e.globalVersion=hr,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!Fs(e))))return;e.flags|=2;const t=e.dep,r=qe,s=tt;qe=e,tt=!0;try{Do(e);const l=e.fn(e._value);(t.version===0||dt(l,e._value))&&(e.flags|=128,e._value=l,t.version++)}catch(l){throw t.version++,l}finally{qe=r,tt=s,Mo(e),e.flags&=-3}}function fl(e,t=!1){const{dep:r,prevSub:s,nextSub:l}=e;if(s&&(s.nextSub=l,e.prevSub=void 0),l&&(l.prevSub=s,e.nextSub=void 0),r.subs===e&&(r.subs=s,!s&&r.computed)){r.computed.flags&=-5;for(let o=r.computed.deps;o;o=o.nextDep)fl(o,!0)}!t&&!--r.sc&&r.map&&r.map.delete(r.key)}function oa(e){const{prevDep:t,nextDep:r}=e;t&&(t.nextDep=r,e.prevDep=void 0),r&&(r.prevDep=t,e.nextDep=void 0)}let tt=!0;const Bo=[];function pt(){Bo.push(tt),tt=!1}function ft(){const e=Bo.pop();tt=e===void 0?!0:e}function Ol(e){const{cleanup:t}=e;if(e.cleanup=void 0,t){const r=qe;qe=void 0;try{t()}finally{qe=r}}}let hr=0;class na{constructor(t,r){this.sub=t,this.dep=r,this.version=r.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class ml{constructor(t){this.computed=t,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(t){if(!qe||!tt||qe===this.computed)return;let r=this.activeLink;if(r===void 0||r.sub!==qe)r=this.activeLink=new na(qe,this),qe.deps?(r.prevDep=qe.depsTail,qe.depsTail.nextDep=r,qe.depsTail=r):qe.deps=qe.depsTail=r,Lo(r);else if(r.version===-1&&(r.version=this.version,r.nextDep)){const s=r.nextDep;s.prevDep=r.prevDep,r.prevDep&&(r.prevDep.nextDep=s),r.prevDep=qe.depsTail,r.nextDep=void 0,qe.depsTail.nextDep=r,qe.depsTail=r,qe.deps===r&&(qe.deps=s)}return r}trigger(t){this.version++,hr++,this.notify(t)}notify(t){cl();try{for(let r=this.subs;r;r=r.prevSub)r.sub.notify()&&r.sub.dep.notify()}finally{pl()}}}function Lo(e){if(e.dep.sc++,e.sub.flags&4){const t=e.dep.computed;if(t&&!e.dep.subs){t.flags|=20;for(let s=t.deps;s;s=s.nextDep)Lo(s)}const r=e.dep.subs;r!==e&&(e.prevSub=r,r&&(r.nextSub=e)),e.dep.subs=e}}const Ns=new WeakMap,Rt=Symbol(""),Us=Symbol(""),kr=Symbol("");function Be(e,t,r){if(tt&&qe){let s=Ns.get(e);s||Ns.set(e,s=new Map);let l=s.get(r);l||(s.set(r,l=new ml),l.map=s,l.key=r),l.track()}}function gt(e,t,r,s,l,o){const n=Ns.get(e);if(!n){hr++;return}const a=i=>{i&&i.trigger()};if(cl(),t==="clear")n.forEach(a);else{const i=ee(e),d=i&&ul(r);if(i&&r==="length"){const u=Number(s);n.forEach((c,m)=>{(m==="length"||m===kr||!rt(m)&&m>=u)&&a(c)})}else switch((r!==void 0||n.has(void 0))&&a(n.get(r)),d&&a(n.get(kr)),t){case"add":i?d&&a(n.get("length")):(a(n.get(Rt)),Pt(e)&&a(n.get(Us)));break;case"delete":i||(a(n.get(Rt)),Pt(e)&&a(n.get(Us)));break;case"set":Pt(e)&&a(n.get(Rt));break}}pl()}function Ft(e){const t=ve(e);return t===e||(Be(t,"iterate",kr),Je(e))?t:mt(e)?_t(e)?t.map(r=>Tt(Ze(r))):t.map(Tt):t.map(Ze)}function ps(e){return Be(e=ve(e),"iterate",kr),e}function it(e,t){return mt(e)?Tt(_t(e)?Ze(t):t):Ze(t)}const aa={__proto__:null,[Symbol.iterator](){return Ts(this,Symbol.iterator,e=>it(this,e))},concat(...e){return Ft(this).concat(...e.map(t=>ee(t)?Ft(t):t))},entries(){return Ts(this,"entries",e=>(e[1]=it(this,e[1]),e))},every(e,t){return vt(this,"every",e,t,void 0,arguments)},filter(e,t){return vt(this,"filter",e,t,r=>r.map(s=>it(this,s)),arguments)},find(e,t){return vt(this,"find",e,t,r=>it(this,r),arguments)},findIndex(e,t){return vt(this,"findIndex",e,t,void 0,arguments)},findLast(e,t){return vt(this,"findLast",e,t,r=>it(this,r),arguments)},findLastIndex(e,t){return vt(this,"findLastIndex",e,t,void 0,arguments)},forEach(e,t){return vt(this,"forEach",e,t,void 0,arguments)},includes(...e){return Cs(this,"includes",e)},indexOf(...e){return Cs(this,"indexOf",e)},join(e){return Ft(this).join(e)},lastIndexOf(...e){return Cs(this,"lastIndexOf",e)},map(e,t){return vt(this,"map",e,t,void 0,arguments)},pop(){return ar(this,"pop")},push(...e){return ar(this,"push",e)},reduce(e,...t){return Nl(this,"reduce",e,t)},reduceRight(e,...t){return Nl(this,"reduceRight",e,t)},shift(){return ar(this,"shift")},some(e,t){return vt(this,"some",e,t,void 0,arguments)},splice(...e){return ar(this,"splice",e)},toReversed(){return Ft(this).toReversed()},toSorted(e){return Ft(this).toSorted(e)},toSpliced(...e){return Ft(this).toSpliced(...e)},unshift(...e){return ar(this,"unshift",e)},values(){return Ts(this,"values",e=>it(this,e))}};function Ts(e,t,r){const s=ps(e),l=s[t],o=l.call(s);if(s!==e&&!Je(e)){if(o[Symbol.toStringTag]==="Array Iterator"){const n=Object.create(Object.getPrototypeOf(o));return n.next=()=>Fl(o.next(),r),l!==Ro[t]&&Object.defineProperties(n,{return:{get(){const a=o.return;return typeof a=="function"?a.bind(o):a}},throw:{get(){const a=o.throw;return typeof a=="function"?a.bind(o):a}}}),n}o._next=o.next,o.next=()=>Fl(o._next(),r)}return o}function Fl(e,t){return e.done||(e.value=t(e.value)),e}const Ro=Array.prototype;function vt(e,t,r,s,l,o){const n=ps(e),a=n!==e&&!Je(e),i=n[t];if(i!==Ro[t]){const c=i.apply(e,o);return a?Ze(c):c}let d=r;n!==e&&(a?d=function(c,m){return r.call(this,it(e,c),m,e)}:r.length>2&&(d=function(c,m){return r.call(this,c,m,e)}));const u=i.call(n,d,s);return a&&l?l(u):u}function Nl(e,t,r,s){const l=ps(e),o=l!==e&&!Je(e);let n=r,a=!1;l!==e&&(o?(a=s.length===0,n=function(d,u,c){return a&&(a=!1,d=it(e,d)),r.call(this,d,it(e,u),c,e)}):r.length>3&&(n=function(d,u,c){return r.call(this,d,u,c,e)}));const i=l[t](n,...s);return a?it(e,i):i}function Cs(e,t,r){const s=ve(e);Be(s,"iterate",kr);const l=s[t](...r);return(l===-1||l===!1)&&kl(r[0])?(r[0]=ve(r[0]),s[t](...r)):l}function ar(e,t,r=[]){pt(),cl();const s=ve(e)[t].apply(e,r);return pl(),ft(),s}const ia=al("__proto__,__v_isRef,__isVue"),Io=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!=="arguments"&&e!=="caller").map(e=>Symbol[e]).filter(rt));function ua(e){rt(e)||(e=String(e));const t=ve(this);return Be(t,"has",e),t.hasOwnProperty(e)}class jo{constructor(t=!1,r=!1){this._isReadonly=t,this._isShallow=r}get(t,r,s){if(r==="__v_skip")return t.__v_skip;const l=this._isReadonly,o=this._isShallow;if(r==="__v_isReactive")return!l;if(r==="__v_isReadonly")return l;if(r==="__v_isShallow")return o;if(r==="__v_raw")return s===(l?o?ga:Uo:o?No:Fo).get(t)||Object.getPrototypeOf(t)===Object.getPrototypeOf(s)?t:void 0;const n=ee(t);if(!l){let i;if(n&&(i=aa[r]))return i;if(r==="hasOwnProperty")return ua}const a=Reflect.get(t,r,Me(t)?t:s);if((rt(r)?Io.has(r):ia(r))||(l||Be(t,"get",r),o))return a;if(Me(a)){const i=n&&ul(r)?a:a.value;return l&&ke(i)?Ks(i):i}return ke(a)?l?Ks(a):vl(a):a}}class Oo extends jo{constructor(t=!1){super(!1,t)}set(t,r,s,l){let o=t[r];const n=ee(t)&&ul(r);if(!this._isShallow){const d=mt(o);if(!Je(s)&&!mt(s)&&(o=ve(o),s=ve(s)),!n&&Me(o)&&!Me(s))return d||(o.value=s),!0}const a=n?Number(r)<t.length:pe(t,r),i=Reflect.set(t,r,s,Me(t)?t:l);return t===ve(l)&&i&&(a?dt(s,o)&&gt(t,"set",r,s):gt(t,"add",r,s)),i}deleteProperty(t,r){const s=pe(t,r);t[r];const l=Reflect.deleteProperty(t,r);return l&&s&&gt(t,"delete",r,void 0),l}has(t,r){const s=Reflect.has(t,r);return(!rt(r)||!Io.has(r))&&Be(t,"has",r),s}ownKeys(t){return Be(t,"iterate",ee(t)?"length":Rt),Reflect.ownKeys(t)}}class da extends jo{constructor(t=!1){super(!0,t)}set(t,r){return!0}deleteProperty(t,r){return!0}}const ca=new Oo,pa=new da,fa=new Oo(!0);const zs=e=>e,Sr=e=>Reflect.getPrototypeOf(e);function ma(e,t,r){return function(...s){const l=this.__v_raw,o=ve(l),n=Pt(o),a=e==="entries"||e===Symbol.iterator&&n,i=e==="keys"&&n,d=l[e](...s),u=r?zs:t?Tt:Ze;return!t&&Be(o,"iterate",i?Us:Rt),De(Object.create(d),{next(){const{value:c,done:m}=d.next();return m?{value:c,done:m}:{value:a?[u(c[0]),u(c[1])]:u(c),done:m}}})}}function Er(e){return function(...t){return e==="delete"?!1:e==="clear"?void 0:this}}function ya(e,t){const r={get(l){const o=this.__v_raw,n=ve(o),a=ve(l);e||(dt(l,a)&&Be(n,"get",l),Be(n,"get",a));const{has:i}=Sr(n),d=t?zs:e?Tt:Ze;if(i.call(n,l))return d(o.get(l));if(i.call(n,a))return d(o.get(a));o!==n&&o.get(l)},get size(){const l=this.__v_raw;return!e&&Be(ve(l),"iterate",Rt),l.size},has(l){const o=this.__v_raw,n=ve(o),a=ve(l);return e||(dt(l,a)&&Be(n,"has",l),Be(n,"has",a)),l===a?o.has(l):o.has(l)||o.has(a)},forEach(l,o){const n=this,a=n.__v_raw,i=ve(a),d=t?zs:e?Tt:Ze;return!e&&Be(i,"iterate",Rt),a.forEach((u,c)=>l.call(o,d(u),d(c),n))}};return De(r,e?{add:Er("add"),set:Er("set"),delete:Er("delete"),clear:Er("clear")}:{add(l){const o=ve(this),n=Sr(o),a=ve(l),i=!t&&!Je(l)&&!mt(l)?a:l;return n.has.call(o,i)||dt(l,i)&&n.has.call(o,l)||dt(a,i)&&n.has.call(o,a)||(o.add(i),gt(o,"add",i,i)),this},set(l,o){!t&&!Je(o)&&!mt(o)&&(o=ve(o));const n=ve(this),{has:a,get:i}=Sr(n);let d=a.call(n,l);d||(l=ve(l),d=a.call(n,l));const u=i.call(n,l);return n.set(l,o),d?dt(o,u)&&gt(n,"set",l,o):gt(n,"add",l,o),this},delete(l){const o=ve(this),{has:n,get:a}=Sr(o);let i=n.call(o,l);i||(l=ve(l),i=n.call(o,l)),a&&a.call(o,l);const d=o.delete(l);return i&&gt(o,"delete",l,void 0),d},clear(){const l=ve(this),o=l.size!==0,n=l.clear();return o&&gt(l,"clear",void 0,void 0),n}}),["keys","values","entries",Symbol.iterator].forEach(l=>{r[l]=ma(l,e,t)}),r}function yl(e,t){const r=ya(e,t);return(s,l,o)=>l==="__v_isReactive"?!e:l==="__v_isReadonly"?e:l==="__v_isShallow"?t:l==="__v_raw"?s:Reflect.get(pe(r,l)&&l in s?r:s,l,o)}const va={get:yl(!1,!1)},ha={get:yl(!1,!0)},ka={get:yl(!0,!1)};const Fo=new WeakMap,No=new WeakMap,Uo=new WeakMap,ga=new WeakMap;function ba(e){switch(e){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function vl(e){return mt(e)?e:hl(e,!1,ca,va,Fo)}function xa(e){return hl(e,!1,fa,ha,No)}function Ks(e){return hl(e,!0,pa,ka,Uo)}function hl(e,t,r,s,l){if(!ke(e)||e.__v_raw&&!(t&&e.__v_isReactive)||e.__v_skip||!Object.isExtensible(e))return e;const o=l.get(e);if(o)return o;const n=ba(zn(e));if(n===0)return e;const a=new Proxy(e,n===2?s:r);return l.set(e,a),a}function _t(e){return mt(e)?_t(e.__v_raw):!!(e&&e.__v_isReactive)}function mt(e){return!!(e&&e.__v_isReadonly)}function Je(e){return!!(e&&e.__v_isShallow)}function kl(e){return e?!!e.__v_raw:!1}function ve(e){const t=e&&e.__v_raw;return t?ve(t):e}function _a(e){return!pe(e,"__v_skip")&&Object.isExtensible(e)&&Ho(e,"__v_skip",!0),e}const Ze=e=>ke(e)?vl(e):e,Tt=e=>ke(e)?Ks(e):e;function Me(e){return e?e.__v_isRef===!0:!1}function S(e){return zo(e,!1)}function qa(e){return zo(e,!0)}function zo(e,t){return Me(e)?e:new Ha(e,t)}class Ha{constructor(t,r){this.dep=new ml,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=r?t:ve(t),this._value=r?t:Ze(t),this.__v_isShallow=r}get value(){return this.dep.track(),this._value}set value(t){const r=this._rawValue,s=this.__v_isShallow||Je(t)||mt(t);t=s?t:ve(t),dt(t,r)&&(this._rawValue=t,this._value=s?t:Ze(t),this.dep.trigger())}}function w(e){return Me(e)?e.value:e}const wa={get:(e,t,r)=>t==="__v_raw"?e:w(Reflect.get(e,t,r)),set:(e,t,r,s)=>{const l=e[t];return Me(l)&&!Me(r)?(l.value=r,!0):Reflect.set(e,t,r,s)}};function Ko(e){return _t(e)?e:new Proxy(e,wa)}class $a{constructor(t,r,s){this.fn=t,this.setter=r,this._value=void 0,this.dep=new ml(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=hr-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!r,this.isSSR=s}notify(){if(this.flags|=16,!(this.flags&8)&&qe!==this)return Eo(this,!0),!0}get value(){const t=this.dep.track();return Ao(this),t&&(t.version=this.dep.version),this._value}set value(t){this.setter&&this.setter(t)}}function Va(e,t,r=!1){let s,l;return le(e)?s=e:(s=e.get,l=e.set),new $a(s,l,r)}const Dr={},Gr=new WeakMap;let Et;function Pa(e,t=!1,r=Et){if(r){let s=Gr.get(r);s||Gr.set(r,s=[]),s.push(e)}}function Ta(e,t,r=be){const{immediate:s,deep:l,once:o,scheduler:n,augmentJob:a,call:i}=r,d=V=>l?V:Je(V)||l===!1||l===0?bt(V,1):bt(V);let u,c,m,v,g=!1,h=!1;if(Me(e)?(c=()=>e.value,g=Je(e)):_t(e)?(c=()=>d(e),g=!0):ee(e)?(h=!0,g=e.some(V=>_t(V)||Je(V)),c=()=>e.map(V=>{if(Me(V))return V.value;if(_t(V))return d(V);if(le(V))return i?i(V,2):V()})):le(e)?t?c=i?()=>i(e,2):e:c=()=>{if(m){pt();try{m()}finally{ft()}}const V=Et;Et=u;try{return i?i(e,3,[v]):e(v)}finally{Et=V}}:c=ct,t&&l){const V=c,P=l===!0?1/0:l;c=()=>bt(V(),P)}const b=Po(),H=()=>{u.stop(),b&&b.active&&il(b.effects,u)};if(o&&t){const V=t;t=(...P)=>{try{return V(...P)}finally{H()}}}let $=h?new Array(e.length).fill(Dr):Dr;const q=V=>{if(!(!(u.flags&1)||!u.dirty&&!V))if(t){const P=u.run();if(V||l||g||(h?P.some((A,W)=>dt(A,$[W])):dt(P,$))){const A=Et;pt();try{m&&m(),Et=u;const W=[P,$===Dr?void 0:h&&$[0]===Dr?[]:$,v];$=P,i?i(t,3,W):t(...W)}finally{Et=A,ft()}}}else u.run()};return a&&a(q),u=new Co(c),u.scheduler=n?()=>n(q,!1):q,v=V=>Pa(V,!1,u),m=u.onStop=()=>{const V=Gr.get(u);if(V){if(i)i(V,4);else for(const P of V)P();Gr.delete(u)}},t?s?q(!0):$=u.run():n?n(q.bind(null,!0),!0):u.run(),H.pause=u.pause.bind(u),H.resume=u.resume.bind(u),H.stop=H,H}function bt(e,t=1/0,r){if(t<=0||!ke(e)||e.__v_skip||(r=r||new Map,(r.get(e)||0)>=t))return e;if(r.set(e,t),t--,Me(e))bt(e.value,t,r);else if(ee(e))for(let s=0;s<e.length;s++)bt(e[s],t,r);else if(Wr(e)||Pt(e))e.forEach(s=>{bt(s,t,r)});else if(_o(e)){for(const s in e)bt(e[s],t,r);for(const s of Object.getOwnPropertySymbols(e))Object.prototype.propertyIsEnumerable.call(e,s)&&bt(e[s],t,r)}return e}/**
* @vue/runtime-core v3.5.46
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function $r(e,t,r,s){try{return s?e(...s):e()}catch(l){sr(l,t,r)}}function st(e,t,r,s){if(le(e)){const l=$r(e,t,r,s);return l&&bo(l)&&l.catch(o=>{sr(o,t,r,void 0,!0)}),l}if(ee(e)){const l=[];for(let o=0;o<e.length;o++)l.push(st(e[o],t,r,s));return l}}function sr(e,t,r,s=!0,l=!1){const o=t?t.vnode:null,{errorHandler:n,throwUnhandledErrorInProduction:a}=t&&t.appContext.config||be;if(t){let i=t.parent;const d=t.proxy,u=`https://vuejs.org/error-reference/#runtime-${r}`;for(;i;){const c=i.ec;if(c&&!i.isUnmounted&&(!l||i.scope.active)){for(let m=0;m<c.length;m++)if(c[m](e,d,u)===!1)return}i=i.parent}if(n){pt(),$r(n,null,10,[e,d,u]),ft();return}}Ca(e,r,o,s,a)}function Ca(e,t,r,s=!0,l=!1){if(l)throw e;console.error(e)}const Oe=[];let Xe=-1;const ut=[];let Vt=null,Ut=0;const Wo=Promise.resolve();let Yr=null;function Vr(e){const t=Yr||Wo;return e?t.then(this?e.bind(this):e):t}function Sa(e){let t=Xe+1,r=Oe.length;for(;t<r;){const s=t+r>>>1,l=Oe[s],o=gr(l);o<e||o===e&&l.flags&2?t=s+1:r=s}return t}function gl(e){if(!(e.flags&1)){const t=gr(e),r=Oe[Oe.length-1];!r||!(e.flags&2)&&t>=gr(r)?Oe.push(e):Oe.splice(Sa(t),0,e),e.flags|=1,Go()}}function Go(){Yr||(Yr=Wo.then(Jo))}function At(e){if(!ee(e))Vt&&e.id===-1?Vt.splice(Ut+1,0,e):e.flags&1||(ut.push(e),e.flags|=1);else for(let t=0;t<e.length;t++)ut.push(e[t]);Go()}function Yo(e,t,r,s=Xe+1){for(;s<Oe.length;s++){const l=Oe[s];if(l&&l.flags&2){if(e&&l.id!==e.uid||t!==void 0&&!(l.id>=t))continue;Oe.splice(s,1),s=e?s-1:Xe,l.flags&4&&(l.flags&=-2),l(),l.flags&4||(l.flags&=-2)}}}function Jr(e,t,r=0){if(ut.length){let s=ut,l=0;if(t){s=[];for(let n=0;n<ut.length;n++){const a=ut[n];(a.i!==void 0?!a.i||a.i.uid<r:t.has(a))?ut[l++]=a:s.push(a)}}const o=[...new Set(s)].sort((n,a)=>gr(n)-gr(a));if(ut.length=l,Vt){for(let n=0;n<o.length;n++)Vt.push(o[n]);return}for(Vt=o,Ut=0;Ut<Vt.length;Ut++){const n=Vt[Ut];n.flags&4&&(n.flags&=-2),n.flags&8||n(),n.flags&=-2}Vt=null,Ut=0}}let Ss=!1;function Ea(e,t){if(Ss){e();return}const r=t===void 0?void 0:new Set(ut);e(),Ss=!0;try{Yo(void 0,t),Jr(void 0,r,t)}finally{Ss=!1}}const gr=e=>e.id==null?e.flags&2?-1:1/0:e.id;function Jo(e){try{for(Xe=0;Xe<Oe.length;Xe++){const t=Oe[Xe];t&&!(t.flags&8)&&(t.flags&4&&(t.flags&=-2),$r(t,t.i,t.i?15:14),t.flags&4||(t.flags&=-2))}}finally{for(;Xe<Oe.length;Xe++){const t=Oe[Xe];t&&(t.flags&=-2)}Xe=-1,Oe.length=0,Jr(),Yr=null,(Oe.length||ut.length)&&Jo()}}let Ie=null,Zo=null;function Zr(e){const t=Ie;return Ie=e,Zo=e&&e.type.__scopeId||null,t}function br(e,t=Ie,r){if(!t||e._n)return e;const s=(...l)=>{s._d&&ro(-1);const o=Zr(t),n=qt.length;let a;try{a=e(...l)}finally{for(let i=qt.length;i>n;i--)hs();Zr(o),s._d&&ro(1)}return a};return s._n=!0,s._c=!0,s._d=!0,s}function Xt(e,t){if(Ie===null)return e;const r=gs(Ie),s=e.dirs||(e.dirs=[]);for(let l=0;l<t.length;l++){let[o,n,a,i=be]=t[l];o&&(le(o)&&(o={mounted:o,updated:o}),o.deep&&bt(n),s.push({dir:o,instance:r,value:n,oldValue:void 0,arg:a,modifiers:i}))}return e}function at(e,t,r,s){let l=e;if(s==="beforeMount")e._mount=e;else if(s==="beforeUpdate"){const a=t&&t._mount;a&&(a._latest=e,e._mount=a)}else if(s==="mounted"){const a=e._latest;e._mount=e._latest=void 0,a&&(l=a,a._mount=void 0)}const o=l.dirs,n=t&&t.dirs;for(let a=0;a<o.length;a++){let i=o[a];n?i.oldValue=n[a].value:s==="mounted"&&i.oldValue!==void 0&&(i=De({},i,{oldValue:void 0}));let d=i.dir[s];d&&(pt(),st(d,r,8,[e.el,i,l,t]),ft())}}function Da(e,t){if(Re){let r=Re.provides;const s=Re.parent&&Re.parent.provides;s===r&&(r=Re.provides=Object.create(s)),r[e]=t}}function Or(e,t,r=!1){const s=Ui();if(s||Gt){let l=Gt?Gt._context.provides:s?s.parent==null||s.ce?s.vnode.appContext&&s.vnode.appContext.provides:s.parent.provides:void 0;if(l&&e in l)return l[e];if(arguments.length>1)return r&&le(t)?t.call(s&&s.proxy):t}}const Ma=Symbol.for("v-scx"),Aa=()=>Or(Ma);function bl(e,t){return xl(e,null,t)}function He(e,t,r){return xl(e,t,r)}function xl(e,t,r=be){const{immediate:s,deep:l,flush:o,once:n}=r,a=De({},r),i=t&&s||!t&&o!=="post";let d;if(tr){if(o==="sync"){const v=Aa();d=v.__watcherHandles||(v.__watcherHandles=[])}else if(!i){const v=()=>{};return v.stop=ct,v.resume=ct,v.pause=ct,v}}const u=Re;a.call=(v,g,h)=>st(v,u,g,h);let c=!1;o==="post"?a.scheduler=v=>{v.i=u,Ae(v,u&&u.suspense)}:o!=="sync"&&(c=!0,a.scheduler=(v,g)=>{g?v():gl(v)}),a.augmentJob=v=>{t&&(v.flags|=4),c&&(v.flags|=2,u&&(v.id=u.uid,v.i=u))};const m=Ta(e,t,a);return tr&&(d?d.push(m):i&&m()),m}function Ba(e,t,r){const s=this.proxy,l=$e(e)?e.includes(".")?Xo(s,e):()=>s[e]:e.bind(s,s);let o;le(t)?o=t:(o=t.handler,r=t);const n=Pr(this),a=xl(l,o.bind(s),r);return n(),a}function Xo(e,t){const r=t.split(".");return()=>{let s=e;for(let l=0;l<r.length&&s;l++)s=s[r[l]];return s}}const La=Symbol("_vte"),fs=e=>e.__isTeleport,Es=Symbol("_leaveCb");function Ra(e){let t=e[0];if(e.length>1){for(const r of e)if(r.type!==Fe){t=r;break}}return t}function Qo(e){if(!ms(e))return fs(e.type)&&e.children?Ra(e.children):e;if(e.component)return e.component.subTree;const{shapeFlag:t,children:r}=e;if(r){if(t&16)return r[0];if(t&32&&le(r.default))return r.default()}}function yr(e,t){if(e.shapeFlag&6&&e.component){e.transition=t;const r=e.component.subTree;yr(fs(r.type)&&Qo(r)||r,t)}else if(e.shapeFlag&128){const r=e.suspense;if(r){const s=r.isHydrating?r.pendingBranch:r.activeBranch;s&&yr(s,t.clone(s))}else e.ssContent.transition=t.clone(e.ssContent),e.ssFallback.transition=t.clone(e.ssFallback)}else if(e.transition=t,e.type===F&&ee(e.children)){const r=wl(e.children,!1);r&&yr(r,t)}}function Ws(e){if(e.component)return Ws(e.component.subTree);if(e.type===F){const t=ee(e.children)&&wl(e.children,!1);return t?Ws(t):void 0}if(e.type!==Fe)return e}function L(e,t){return le(e)?De({name:e.name},t,{setup:e}):e}function _l(e){e.ids=[e.ids[0]+e.ids[2]+++"-",0,0]}function Ul(e,t){let r;return!!((r=Object.getOwnPropertyDescriptor(e,t))&&!r.configurable)}const Xr=new WeakMap;function Wt(e,t,r,s,l=!1){if(ee(e)){e.forEach((h,b)=>Wt(h,t&&(ee(t)?t[b]:t),r,s,l));return}if(It(s)&&!l){s.shapeFlag&512&&s.type.__asyncResolved&&s.component.subTree.component&&Wt(e,t,r,s.component.subTree);return}const o=s.shapeFlag&4?gs(s.component):s.el,n=l?null:o,{i:a,r:i}=e,d=t&&t.r,u=a.refs===be?a.refs={}:a.refs,c=a.setupState,m=ve(c),v=c===be?go:h=>Ul(u,h)?!1:pe(m,h),g=(h,b)=>!(b&&Ul(u,b));if(d!=null&&d!==i){if(zl(t),$e(d))u[d]=null,v(d)&&(c[d]=null);else if(Me(d)){const h=t;g(d,h.k)&&(d.value=null),h.k&&(u[h.k]=null)}}if(le(i))$r(i,a,12,[n,u]);else{const h=$e(i),b=Me(i);if(h||b){const H=()=>{if(e.f){const $=h?v(i)?c[i]:u[i]:g()||!e.k?i.value:u[e.k];if(l)ee($)&&il($,o);else if(ee($))$.includes(o)||$.push(o);else if(h)u[i]=[o],v(i)&&(c[i]=u[i]);else{const q=[o];g(i,e.k)&&(i.value=q),e.k&&(u[e.k]=q)}}else h?(u[i]=n,v(i)&&(c[i]=n)):b&&(g(i,e.k)&&(i.value=n),e.k&&(u[e.k]=n))};if(n){const $=()=>{H(),Xr.delete(e)};$.id=-1,Xr.set(e,$),Ae($,r)}else zl(e),H()}}}function zl(e){const t=Xr.get(e);t&&(t.flags|=8,Xr.delete(e))}let Kl=!1;const Nt=()=>{Kl||(console.error("Hydration completed but contains mismatches."),Kl=!0)},Ia=e=>e.namespaceURI.includes("svg")&&e.tagName!=="foreignObject",ja=e=>e.namespaceURI.includes("MathML"),Mr=e=>{if(e.nodeType===1){if(Ia(e))return"svg";if(ja(e))return"mathml"}},Kt=e=>e.nodeType===8;function Oa(e){const{mt:t,p:r,o:{patchProp:s,createText:l,nextSibling:o,parentNode:n,remove:a,insert:i,createComment:d}}=e,u=(q,V)=>{if(!V.hasChildNodes()){r(null,q,V),Jr(),V._vnode=q;return}c(V.firstChild,q,null,null,null),Jr(),V._vnode=q},c=(q,V,P,A,W,U=!1)=>{U=U||!!V.dynamicChildren;const se=Kt(q)&&q.data==="[",ne=()=>h(q,V,P,A,W,se),{type:te,ref:fe,shapeFlag:me,patchFlag:ue}=V;let ye=q.nodeType;V.el=q,ue===-2&&(U=!1,V.dynamicChildren=null);let J=null;switch(te){case jt:ye!==3?V.children===""?(i(V.el=l(""),n(q),q),J=q):J=ne():(q.data!==V.children&&(Nt(),q.data=V.children),J=o(q));break;case Fe:$(q)?(J=o(q),H(V.el=q.content.firstChild,q,P)):ye!==8||se?J=ne():J=o(q);break;case Zt:if(se&&(q=o(q),ye=q.nodeType),ye===1||ye===3){J=q;const ie=!V.children.length;for(let oe=0;oe<V.staticCount;oe++)ie&&(V.children+=J.nodeType===1?J.outerHTML:J.data),oe===V.staticCount-1&&(V.anchor=J),J=o(J);return se?o(J):J}else ne();break;case F:se?J=g(q,V,P,A,W,U):J=ne();break;default:if(me&1)(ye!==1||V.type.toLowerCase()!==q.tagName.toLowerCase())&&!$(q)?J=ne():J=m(q,V,P,A,W,U);else if(me&6){V.slotScopeIds=W;const ie=n(q);if(se?J=b(q):Kt(q)&&q.data==="teleport start"?J=b(q,q.data,"teleport end"):J=o(q),t(V,ie,null,P,A,Mr(ie),U),(It(V)||V.component.asyncDep)&&!V.component.subTree){let oe;se?(oe=X(Zt),oe.anchor=J?J.previousSibling:ie.lastChild):oe=q.nodeType===3?Q(""):X(q.nodeType===8?Fe:"div"),oe.el=q,V.component.subTree=oe}}else me&64?ye!==8?J=ne():J=V.type.hydrate(q,V,P,A,W,U,e,v):me&128&&(J=V.type.hydrate(q,V,P,A,Mr(n(q)),W,U,e,c))}return fe!=null&&Wt(fe,null,A,V),J},m=(q,V,P,A,W,U)=>{U=U||!!V.dynamicChildren;const{type:se,dynamicProps:ne,props:te,patchFlag:fe,shapeFlag:me,dirs:ue,transition:ye}=V,J=se==="input"||se==="option",ie=!!ne;if(J||ie||fe!==-1){ue&&at(V,null,P,"created");let oe=!1;if($(q)){oe=vn(null,ye)&&P&&P.vnode.props&&P.vnode.props.appear;const de=q.content.firstChild;if(oe){const Pe=de.getAttribute("class");Pe&&(de.$cls=Pe),ye.beforeEnter(de)}H(de,q,P),V.el=q=de}if(me&16&&!(te&&(te.innerHTML||te.textContent))){let de=v(q.firstChild,V,q,P,A,W,U);for(de&&!Fr(q,1)&&Nt();de;){const Pe=de;de=de.nextSibling,a(Pe)}}else if(me&8){let de=V.children;de[0]===`
`&&(q.tagName==="PRE"||q.tagName==="TEXTAREA")&&(de=de.slice(1));const{textContent:Pe}=q;Pe!==de&&Pe!==de.replace(/\r\n|\r/g,`
`)&&(Fr(q,0)||Nt(),q.textContent=V.children)}if(te){if(J||ie||!U||fe&48){const de=q.tagName.includes("-"),Pe=q.namespaceURI.includes("svg")?"svg":q.namespaceURI.includes("MathML")?"mathml":void 0;for(const _e in te)if(J&&(_e.endsWith("value")||_e==="indeterminate")||wr(_e)&&!Lt(_e)||_e[0]==="."||de&&!Lt(_e)||ne&&ne.includes(_e)){if(Na(q,_e,te[_e]))continue;s(q,_e,null,te[_e],Pe,P)}}else if(te.onClick)s(q,"onClick",null,te.onClick,void 0,P);else if(fe&4&&_t(te.style))for(const de in te.style)te.style[de]}let we;(we=te&&te.onVnodeBeforeMount)&&Ye(we,P,V),ue&&at(V,null,P,"beforeMount"),((we=te&&te.onVnodeMounted)||ue||oe)&&ts(()=>{we&&Ye(we,P,V),oe&&ye.enter(q),ue&&at(V,null,P,"mounted")},A)}return q.nextSibling},v=(q,V,P,A,W,U,se)=>{se=se||!!V.dynamicChildren;const ne=V.children,te=ne.length;let fe=!1;for(let me=0;me<te;me++){const ue=se?ne[me]:ne[me]=Ke(ne[me]),ye=ue.type===jt;q?(ye&&!se&&me+1<te&&Ke(ne[me+1]).type===jt&&(i(l(q.data.slice(ue.children.length)),P,o(q)),q.data=ue.children),q=c(q,ue,A,W,U,se)):ye&&!ue.children?i(ue.el=l(""),P):(fe||(fe=!0,Fr(P,1)||Nt()),r(null,ue,P,null,A,W,Mr(P),U))}return q},g=(q,V,P,A,W,U)=>{const{slotScopeIds:se}=V;se&&(W=W?W.concat(se):se);const ne=n(q),te=v(o(q),V,ne,P,A,W,U);return te&&Kt(te)&&te.data==="]"?o(V.anchor=te):(Nt(),i(V.anchor=d("]"),ne,te),te)},h=(q,V,P,A,W,U)=>{if(za(q,V)||Nt(),V.el=null,U){const te=b(q);for(;;){const fe=o(q);if(fe&&fe!==te)a(fe);else break}}const se=o(q),ne=n(q);return a(q),r(null,V,ne,se,P,A,Mr(ne),W),P&&P.vnode.el===q&&(P.vnode.el=V.el,vs(P,V.el)),se},b=(q,V="[",P="]")=>{let A=0;for(;q;)if(q=o(q),q&&Kt(q)&&(q.data===V&&A++,q.data===P)){if(A===0)return o(q);A--}return q},H=(q,V,P)=>{const A=V.parentNode;A&&A.replaceChild(q,V);let W=P;for(;W;)W.vnode.el===V&&(W.vnode.el=W.subTree.el=q),W=W.parent},$=q=>q.nodeType===1&&q.tagName==="TEMPLATE";return[u,c]}const Fa=new Set(["src","srcset","href","poster"]);function Na(e,t,r){return Fa.has(t)?e.getAttribute(t)===(r==null?null:`${r}`):!1}const Qr="data-allow-mismatch",Ua={0:"text",1:"children",2:"class",3:"style",4:"attribute"};function Fr(e,t){if(t===0||t===1)for(;e&&!e.hasAttribute(Qr);)e=e.parentElement;return ql(e&&e.getAttribute(Qr),t)}function ql(e,t){if(e==null)return!1;if(e==="")return!0;{const r=e.split(",");return t===0&&r.includes("children")?!0:r.includes(Ua[t])}}function za(e,t){return Fr(e.parentElement,1)||Ka(e)||Wa(t)}function Ka(e){return e.nodeType===1&&ql(e.getAttribute(Qr),1)}function Wa({props:e}){const t=e&&e[Qr];return typeof t=="string"&&ql(t,1)}ds().requestIdleCallback;ds().cancelIdleCallback;function Ga(e,t){if(Kt(e)&&e.data==="["){let r=1,s=e.nextSibling;for(;s;){if(s.nodeType===1){if(t(s)===!1)break}else if(Kt(s))if(s.data==="]"){if(--r===0)break}else s.data==="["&&r++;s=s.nextSibling}}else t(e)}const It=e=>!!e.type.__asyncLoader;function Ya(e){le(e)&&(e={loader:e});const{loader:t,loadingComponent:r,errorComponent:s,delay:l=200,hydrate:o,timeout:n,suspensible:a=!0,onError:i}=e;let d=null,u,c=0;const m=()=>(c++,d=null,v()),v=()=>{let g;return d||(g=d=t().catch(h=>{if(h=h instanceof Error?h:new Error(String(h)),i)return new Promise((b,H)=>{i(h,()=>b(m()),()=>H(h),c+1)});throw h}).then(h=>g!==d&&d?d:(h&&(h.__esModule||h[Symbol.toStringTag]==="Module")&&(h=h.default),u=h,h)))};return L({name:"AsyncComponentWrapper",__asyncLoader:v,__asyncHydrate(g,h,b){const H=g.isConnected;let $=!1;(h.bu||(h.bu=[])).push(()=>$=!0);const q=()=>{$||!g.parentNode||H&&!g.isConnected||b()},V=o?()=>{const P=o(q,A=>Ga(g,A));P&&(h.bum||(h.bum=[])).push(P)}:q;u?V():v().then(()=>!h.isUnmounted&&V())},get __asyncResolved(){return u},setup(){const g=Re;if(_l(g),u)return()=>Ar(u,g);const h=P=>{d=null,sr(P,g,13,!s,!0)};if(a&&g.suspense||tr)return v().then(P=>()=>Ar(P,g)).catch(P=>(h(P),()=>s?X(s,{error:P}):null));const b=S(!1),H=S(),$=S(!!l);let q,V;return To(()=>{q!=null&&clearTimeout(q),V!=null&&clearTimeout(V)}),l&&(V=setTimeout(()=>{g.isUnmounted||($.value=!1)},l)),n!=null&&(q=setTimeout(()=>{if(!g.isUnmounted&&!b.value&&!H.value){const P=new Error(`Async component timed out after ${n}ms.`);h(P),H.value=P}},n)),v().then(()=>{g.isUnmounted||(b.value=!0,g.parent&&ms(g.parent.vnode)&&g.parent.update())}).catch(P=>{if(g.isUnmounted){d=null;return}h(P),H.value=P}),()=>{if(b.value&&u)return Ar(u,g);if(H.value&&s)return X(s,{error:H.value});if(r&&!$.value)return Ar(r,g)}}})}function Ar(e,t){const{ref:r,props:s,children:l,ce:o}=t.vnode,n=X(e,s,l);return n.ref=r,n.ce=o,delete t.vnode.ce,n}const ms=e=>e.type.__isKeepAlive;function Ja(e,t){en(e,"a",t)}function Za(e,t){en(e,"da",t)}function en(e,t,r=Re){const s=e.__wdc||(e.__wdc=()=>{let l=r;for(;l;){if(l.isDeactivated)return;l=l.parent}return e()});if(xr(t,s,r),r){let l=r.parent;for(;l&&l.parent;)ms(l.parent.vnode)&&Xa(s,t,r,l),l=l.parent}}function Xa(e,t,r,s){const l=xr(t,e,s,!0),o=xr("um",()=>il(s[t],l),r);o.flags=16}function xr(e,t,r=Re,s=!1){if(r){const l=r[e]||(r[e]=[]),o=t.__weh||(t.__weh=(...n)=>{pt();const a=Pr(r),i=st(t,r,e,n);return a(),ft(),i});return s?l.unshift(o):l.push(o),o}}const Ht=e=>(t,r=Re)=>{(!tr||e==="sp")&&xr(e,(...s)=>t(...s),r)},Qa=Ht("bm"),wt=Ht("m"),ei=Ht("bu"),ti=Ht("u"),lt=Ht("bum"),Hl=Ht("um"),ri=Ht("sp"),si=Ht("rtg"),li=Ht("rtc");function oi(e,t=Re){xr("ec",e,t)}const ni=Symbol.for("v-ndc");function K(e,t,r,s){let l;const o=r,n=ee(e);if(n||$e(e)){const a=n&&_t(e);let i=!1,d=!1;a&&(i=!Je(e),d=mt(e),e=ps(e)),l=new Array(e.length);for(let u=0,c=e.length;u<c;u++)l[u]=t(i?d?Tt(Ze(e[u])):Ze(e[u]):e[u],u,void 0,o)}else if(typeof e=="number")if(!Number.isInteger(e)||e<0)l=[];else{l=new Array(e);for(let a=0;a<e;a++)l[a]=t(a+1,a,void 0,o)}else if(ke(e))if(e[Symbol.iterator])l=Array.from(e,(a,i)=>t(a,i,void 0,o));else{const a=Object.keys(e);l=new Array(a.length);for(let i=0,d=a.length;i<d;i++){const u=a[i];l[i]=t(e[u],u,i,o)}}else l=[];return l}function ae(e,t,r,s,l,o){if(r==null&&(r={}),Ie.ce||Ie.parent&&It(Ie.parent)&&Ie.parent.ce){const d=r,u=Object.keys(d).length>0;return t!=="default"&&(d.name=t),f(),Le(F,null,[X("slot",d,s&&s())],u?-2:64)}let n=e[t];n&&n._c&&(n._d=!1);const a=qt.length;f();let i;try{const d=n&&tn(n(r)),u=r.key||o||d&&d.key;i=Le(F,{key:(u&&!rt(u)?u:`_${t}`)+(!d&&s?"_fb":"")},d||(s?s():[]),d&&e._===1?64:-2)}catch(d){for(let u=qt.length;u>a;u--)hs();throw d}finally{n&&n._c&&(n._d=!0)}return i.scopeId&&(i.slotScopeIds=[i.scopeId+"-s"]),i}function tn(e){return e.some(t=>ks(t)?!(t.type===Fe||t.type===F&&!tn(t.children)):!0)?e:null}const Gs=e=>e?wn(e)?gs(e):Gs(e.parent):null,vr=De(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>Gs(e.parent),$root:e=>Gs(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>sn(e),$forceUpdate:e=>e.f||(e.f=()=>{gl(e.update)}),$nextTick:e=>e.n||(e.n=Vr.bind(e.proxy)),$watch:e=>Ba.bind(e)}),Ds=(e,t)=>e!==be&&!e.__isScriptSetup&&pe(e,t),ai={get({_:e},t){if(t==="__v_skip")return!0;const{ctx:r,setupState:s,data:l,props:o,accessCache:n,type:a,appContext:i}=e;if(t[0]!=="$"){const m=n[t];if(m!==void 0)switch(m){case 1:return s[t];case 2:return l[t];case 4:return r[t];case 3:return o[t]}else{if(Ds(s,t))return n[t]=1,s[t];if(l!==be&&pe(l,t))return n[t]=2,l[t];if(pe(o,t))return n[t]=3,o[t];if(r!==be&&pe(r,t))return n[t]=4,r[t];Ys&&(n[t]=0)}}const d=vr[t];let u,c;if(d)return t==="$attrs"&&Be(e.attrs,"get",""),d(e);if((u=a.__cssModules)&&(u=u[t]))return u;if(r!==be&&pe(r,t))return n[t]=4,r[t];if(c=i.config.globalProperties,pe(c,t))return c[t]},set({_:e},t,r){const{data:s,setupState:l,ctx:o}=e;return Ds(l,t)?(l[t]=r,!0):s!==be&&pe(s,t)?(s[t]=r,!0):pe(e.props,t)||t[0]==="$"&&t.slice(1)in e?!1:(o[t]=r,!0)},has({_:{data:e,setupState:t,accessCache:r,ctx:s,appContext:l,props:o,type:n}},a){let i;return!!(r[a]||e!==be&&a[0]!=="$"&&pe(e,a)||Ds(t,a)||pe(o,a)||pe(s,a)||pe(vr,a)||pe(l.config.globalProperties,a)||(i=n.__cssModules)&&i[a])},defineProperty(e,t,r){return r.get!=null?e._.accessCache[t]=0:pe(r,"value")&&this.set(e,t,r.value,null),Reflect.defineProperty(e,t,r)}};function Wl(e){return ee(e)?e.reduce((t,r)=>(t[r]=null,t),{}):e}let Ys=!0;function ii(e){const t=sn(e),r=e.proxy,s=e.ctx;Ys=!1,t.beforeCreate&&Gl(t.beforeCreate,e,"bc");const{data:l,computed:o,methods:n,watch:a,provide:i,inject:d,created:u,beforeMount:c,mounted:m,beforeUpdate:v,updated:g,activated:h,deactivated:b,beforeDestroy:H,beforeUnmount:$,destroyed:q,unmounted:V,render:P,renderTracked:A,renderTriggered:W,errorCaptured:U,serverPrefetch:se,expose:ne,inheritAttrs:te,components:fe,directives:me,filters:ue}=t;if(d&&ui(d,s,null),n)for(const ie in n){const oe=n[ie];le(oe)&&(s[ie]=oe.bind(r))}if(l){const ie=l.call(r,r);ke(ie)&&(e.data=vl(ie))}if(Ys=!0,o)for(const ie in o){const oe=o[ie],we=le(oe)?oe.bind(r,r):le(oe.get)?oe.get.bind(r,r):ct,de=!le(oe)&&le(oe.set)?oe.set.bind(r):ct,Pe=z({get:we,set:de});Object.defineProperty(s,ie,{enumerable:!0,configurable:!0,get:()=>Pe.value,set:_e=>Pe.value=_e})}if(a)for(const ie in a)rn(a[ie],s,r,ie);if(i){const ie=le(i)?i.call(r):i;Reflect.ownKeys(ie).forEach(oe=>{Da(oe,ie[oe])})}u&&Gl(u,e,"c");function J(ie,oe){ee(oe)?oe.forEach(we=>ie(we.bind(r))):oe&&ie(oe.bind(r))}if(J(Qa,c),J(wt,m),J(ei,v),J(ti,g),J(Ja,h),J(Za,b),J(oi,U),J(li,A),J(si,W),J(lt,$),J(Hl,V),J(ri,se),ee(ne))if(ne.length){const ie=e.exposed||(e.exposed={});ne.forEach(oe=>{Object.defineProperty(ie,oe,{get:()=>r[oe],set:we=>r[oe]=we,enumerable:!0})})}else e.exposed||(e.exposed={});P&&e.render===ct&&(e.render=P),te!=null&&(e.inheritAttrs=te),fe&&(e.components=fe),me&&(e.directives=me),se&&_l(e)}function ui(e,t,r=ct){ee(e)&&(e=Js(e));for(const s in e){const l=e[s];let o;ke(l)?"default"in l?o=Or(l.from||s,l.default,!0):o=Or(l.from||s):o=Or(l),Me(o)?Object.defineProperty(t,s,{enumerable:!0,configurable:!0,get:()=>o.value,set:n=>o.value=n}):t[s]=o}}function Gl(e,t,r){st(ee(e)?e.map(s=>s.bind(t.proxy)):e.bind(t.proxy),t,r)}function rn(e,t,r,s){let l=s.includes(".")?Xo(r,s):()=>r[s];if($e(e)){const o=t[e];le(o)&&He(l,o)}else if(le(e))He(l,e.bind(r));else if(ke(e))if(ee(e))e.forEach(o=>rn(o,t,r,s));else{const o=le(e.handler)?e.handler.bind(r):t[e.handler];le(o)&&He(l,o,e)}}function sn(e){const t=e.type,{mixins:r,extends:s}=t,{mixins:l,optionsCache:o,config:{optionMergeStrategies:n}}=e.appContext,a=o.get(t);let i;return a?i=a:!l.length&&!r&&!s?i=t:(i={},l.length&&l.forEach(d=>es(i,d,n,!0)),es(i,t,n)),ke(t)&&o.set(t,i),i}function es(e,t,r,s=!1){const{mixins:l,extends:o}=t;o&&es(e,o,r,!0),l&&l.forEach(n=>es(e,n,r,!0));for(const n in t)if(!(s&&n==="expose")){const a=di[n]||r&&r[n];e[n]=a?a(e[n],t[n]):t[n]}return e}const di={data:Yl,props:Jl,emits:Jl,methods:cr,computed:cr,beforeCreate:je,created:je,beforeMount:je,mounted:je,beforeUpdate:je,updated:je,beforeDestroy:je,beforeUnmount:je,destroyed:je,unmounted:je,activated:je,deactivated:je,errorCaptured:je,serverPrefetch:je,components:cr,directives:cr,watch:pi,provide:Yl,inject:ci};function Yl(e,t){return t?e?function(){return De(le(e)?e.call(this,this):e,le(t)?t.call(this,this):t)}:t:e}function ci(e,t){return cr(Js(e),Js(t))}function Js(e){if(ee(e)){const t={};for(let r=0;r<e.length;r++)t[e[r]]=e[r];return t}return e}function je(e,t){return e?[...new Set([].concat(e,t))]:t}function cr(e,t){return e?De(Object.create(null),e,t):t}function Jl(e,t){return e?ee(e)&&ee(t)?[...new Set([...e,...t])]:De(Object.create(null),Wl(e),Wl(t??{})):t}function pi(e,t){if(!e)return t;if(!t)return e;const r=De(Object.create(null),e);for(const s in t)r[s]=je(e[s],t[s]);return r}function ln(){return{app:null,config:{isNativeTag:go,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let fi=0;function mi(e,t){return function(s,l=null){le(s)||(s=De({},s)),l!=null&&!ke(l)&&(l=null);const o=ln(),n=new WeakSet,a=[];let i=!1;const d=o.app={_uid:fi++,_component:s,_props:l,_container:null,_context:o,_instance:null,version:Ji,get config(){return o.config},set config(u){},use(u,...c){return n.has(u)||(u&&le(u.install)?(n.add(u),u.install(d,...c)):le(u)&&(n.add(u),u(d,...c))),d},mixin(u){return o.mixins.includes(u)||o.mixins.push(u),d},component(u,c){return c?(o.components[u]=c,d):o.components[u]},directive(u,c){return c?(o.directives[u]=c,d):o.directives[u]},mount(u,c,m){if(!i){const v=d._ceVNode||X(s,l);return v.appContext=o,m===!0?m="svg":m===!1&&(m=void 0),c&&t?t(v,u):e(v,u,m),i=!0,d._container=u,u.__vue_app__=d,gs(v.component)}},onUnmount(u){a.push(u)},unmount(){i&&(st(a,d._instance,16),e(null,d._container),delete d._container.__vue_app__)},provide(u,c){return o.provides[u]=c,d},runWithContext(u){const c=Gt;Gt=d;try{return u()}finally{Gt=c}}};return d}}let Gt=null;const yi=(e,t)=>t==="modelValue"||t==="model-value"?e.modelModifiers:e[`${t}Modifiers`]||e[`${et(t)}Modifiers`]||e[`${Ct(t)}Modifiers`];function vi(e,t,...r){if(e.isUnmounted)return;const s=e.vnode.props||be;let l=r;const o=t.startsWith("update:"),n=o&&yi(s,t.slice(7));n&&(n.trim&&(l=r.map(u=>$e(u)?u.trim():u)),n.number&&(l=l.map(dl)));let a,i=s[a=$s(t)]||s[a=$s(et(t))];!i&&o&&(i=s[a=$s(Ct(t))]),i&&st(i,e,6,l);const d=s[a+"Once"];if(d){if(!e.emitted)e.emitted={};else if(e.emitted[a])return;e.emitted[a]=!0,st(d,e,6,l)}}const hi=new WeakMap;function on(e,t,r=!1){const s=r?hi:t.emitsCache,l=s.get(e);if(l!==void 0)return l;const o=e.emits;let n={},a=!1;if(!le(e)){const i=d=>{const u=on(d,t,!0);u&&(a=!0,De(n,u))};!r&&t.mixins.length&&t.mixins.forEach(i),e.extends&&i(e.extends),e.mixins&&e.mixins.forEach(i)}return!o&&!a?(ke(e)&&s.set(e,null),null):(ee(o)?o.forEach(i=>n[i]=null):De(n,o),ke(e)&&s.set(e,n),n)}function ys(e,t){return!e||!wr(t)?!1:(t=t.slice(2),t=t==="Once"?t:t.replace(/Once$/,""),pe(e,t[0].toLowerCase()+t.slice(1))||pe(e,Ct(t))||pe(e,t))}function Ms(e){const{type:t,vnode:r,proxy:s,withProxy:l,propsOptions:[o],slots:n,attrs:a,emit:i,render:d,renderCache:u,props:c,data:m,setupState:v,ctx:g,inheritAttrs:h}=e,b=Zr(e);let H,$;try{if(r.shapeFlag&4){const V=l||s,P=V;H=Ke(d.call(P,V,u,c,v,m,g)),$=a}else{const V=t;H=Ke(V.length>1?V(c,{attrs:a,slots:n,emit:i}):V(c,null)),$=t.props?a:ki(a)}}catch(V){qt.length=0,sr(V,e,1),H=X(Fe)}let q=H;if($&&h!==!1){const V=Object.keys($),{shapeFlag:P}=q;V.length&&P&7&&(o&&V.some(is)&&($=gi($,o)),q=er(q,$,!1,!0))}if(r.dirs&&(q=er(q,null,!1,!0),q.dirs=q.dirs?q.dirs.concat(r.dirs):r.dirs),r.transition){const V=fs(q.type)&&Qo(q)||q;yr(V,r.transition)}return H=q,Zr(b),H}function wl(e,t=!0){let r;for(let s=0;s<e.length;s++){const l=e[s];if(ks(l)){if(l.type!==Fe||l.children==="v-if"){if(r)return;r=l}}else return}return r}const ki=e=>{let t;for(const r in e)(r==="class"||r==="style"||wr(r))&&((t||(t={}))[r]=e[r]);return t},gi=(e,t)=>{const r={};for(const s in e)(!is(s)||!(s.slice(9)in t))&&(r[s]=e[s]);return r};function bi(e,t,r){const{props:s,children:l,component:o}=e,{props:n,children:a,patchFlag:i}=t,d=o.emitsOptions;if(t.dirs||t.transition)return!0;if(r&&i>=0){if(i&1024)return!0;if(i&16)return s?Zl(s,n,d):!!n;if(i&8){const u=t.dynamicProps;for(let c=0;c<u.length;c++){const m=u[c];if(nn(n,s,m)&&!ys(d,m))return!0}}}else return(l||a)&&(!a||!a.$stable)?!0:s===n?!1:s?n?Zl(s,n,d):!0:!!n;return!1}function Zl(e,t,r){const s=Object.keys(t);if(s.length!==Object.keys(e).length)return!0;for(let l=0;l<s.length;l++){const o=s[l];if(!pe(e,o)||nn(t,e,o)&&!ys(r,o))return!0}return!1}function nn(e,t,r){const s=e[r],l=t[r];return r==="style"&&ke(s)&&ke(l)?!cs(s,l):s!==l}function vs({vnode:e,parent:t,suspense:r},s){for(;t;){const l=t.subTree;if(l.suspense&&l.suspense.activeBranch===e&&(l.suspense.vnode.el=l.el=s,e=l),l===e)(e=t.vnode).el=s,t=t.parent;else break}r&&r.activeBranch===e&&(r.vnode.el=s)}const an={},un=()=>Object.create(an),dn=e=>Object.getPrototypeOf(e)===an;function xi(e,t,r,s=!1){const l={},o=un();e.propsDefaults=Object.create(null),cn(e,t,l,o);for(const n in e.propsOptions[0])n in l||(l[n]=void 0);r?e.props=s?l:xa(l):e.type.props?e.props=l:e.props=o,e.attrs=o}function _i(e,t,r,s){const{props:l,attrs:o,vnode:{patchFlag:n}}=e,a=ve(l),[i]=e.propsOptions;let d=!1;if((s||n>0)&&!(n&16)){if(n&8){const u=e.vnode.dynamicProps;for(let c=0;c<u.length;c++){let m=u[c];if(ys(e.emitsOptions,m))continue;const v=t[m];if(i)if(pe(o,m))v!==o[m]&&(o[m]=v,d=!0);else{const g=et(m);l[g]=Zs(i,a,g,v,e,!1)}else v!==o[m]&&(o[m]=v,d=!0)}}}else{cn(e,t,l,o)&&(d=!0);let u;for(const c in a)(!t||!pe(t,c)&&((u=Ct(c))===c||!pe(t,u)))&&(i?r&&(r[c]!==void 0||r[u]!==void 0)&&(l[c]=Zs(i,a,c,void 0,e,!0)):delete l[c]);if(o!==a)for(const c in o)(!t||!pe(t,c))&&(delete o[c],d=!0)}d&&gt(e.attrs,"set","")}function cn(e,t,r,s){const[l,o]=e.propsOptions;let n=!1,a;if(t)for(let i in t){if(Lt(i))continue;const d=t[i];let u;l&&pe(l,u=et(i))?!o||!o.includes(u)?r[u]=d:(a||(a={}))[u]=d:ys(e.emitsOptions,i)||(!(i in s)||d!==s[i])&&(s[i]=d,n=!0)}if(o){const i=ve(r),d=a||be;for(let u=0;u<o.length;u++){const c=o[u];r[c]=Zs(l,i,c,d[c],e,!pe(d,c))}}return n}function Zs(e,t,r,s,l,o){const n=e[r];if(n!=null){const a=pe(n,"default");if(a&&s===void 0){const i=n.default;if(n.type!==Function&&!n.skipFactory&&le(i)){const{propsDefaults:d}=l;if(r in d)s=d[r];else{const u=Pr(l);s=d[r]=i.call(null,t),u()}}else s=i;l.ce&&l.ce._setProp(r,s)}n[0]&&(o&&!a?s=!1:n[1]&&(s===""||s===Ct(r))&&(s=!0))}return s}const qi=new WeakMap;function pn(e,t,r=!1){const s=r?qi:t.propsCache,l=s.get(e);if(l)return l;const o=e.props,n={},a=[];let i=!1;if(!le(e)){const u=c=>{i=!0;const[m,v]=pn(c,t,!0);De(n,m),v&&a.push(...v)};!r&&t.mixins.length&&t.mixins.forEach(u),e.extends&&u(e.extends),e.mixins&&e.mixins.forEach(u)}if(!o&&!i)return ke(e)&&s.set(e,Mt),Mt;if(ee(o))for(let u=0;u<o.length;u++){const c=et(o[u]);Xl(c)&&(n[c]=be)}else if(o)for(const u in o){const c=et(u);if(Xl(c)){const m=o[u],v=n[c]=ee(m)||le(m)?{type:m}:De({},m),g=v.type;let h=!1,b=!0;if(ee(g))for(let H=0;H<g.length;++H){const $=g[H],q=le($)&&$.name;if(q==="Boolean"){h=!0;break}else q==="String"&&(b=!1)}else h=le(g)&&g.name==="Boolean";v[0]=h,v[1]=b,(h||pe(v,"default"))&&a.push(c)}}const d=[n,a];return ke(e)&&s.set(e,d),d}function Xl(e){return e[0]!=="$"&&!Lt(e)}const $l=e=>e==="_"||e==="_ctx"||e==="$stable",Vl=e=>ee(e)?e.map(Ke):[Ke(e)],Hi=(e,t,r)=>{if(t._n)return t;const s=br((...l)=>Vl(t(...l)),r);return s._c=!1,s},fn=(e,t,r)=>{const s=e._ctx;for(const l in e){if($l(l))continue;const o=e[l];if(le(o))t[l]=Hi(l,o,s);else if(o!=null){const n=Vl(o);t[l]=()=>n}}},mn=(e,t)=>{const r=Vl(t);e.slots.default=()=>r},yn=(e,t,r)=>{for(const s in t)(r||!$l(s))&&(e[s]=t[s])},wi=(e,t,r)=>{const s=e.slots=un();if(e.vnode.shapeFlag&32){const l=t._;l?(yn(s,t,r),r&&Ho(s,"_",l,!0)):fn(t,s)}else t&&mn(e,t)},$i=(e,t,r)=>{const{vnode:s,slots:l}=e;let o=!0,n=be;if(s.shapeFlag&32){const a=t._;a?r&&a===1?o=!1:yn(l,t,r):(o=!t.$stable,fn(t,l)),n=t}else t&&(mn(e,t),n={default:1});if(o)for(const a in l)!$l(a)&&n[a]==null&&delete l[a]},Ae=ts;function Vi(e){return Pi(e,Oa)}function Pi(e,t){const r=ds();r.__VUE__=!0;const{insert:s,remove:l,patchProp:o,createElement:n,createText:a,createComment:i,setText:d,setElementText:u,parentNode:c,nextSibling:m,setScopeId:v=ct,insertStaticContent:g}=e,h=(k,_,T,B=null,C=null,M=null,O=void 0,j=null,R=!!_.dynamicChildren)=>{if(k===_)return;k&&!xt(k,_)&&(B=Cr(k),_e(k,C,M,!0),k=null),_.patchFlag===-2&&(R=!1,_.dynamicChildren=null),_.dynamicChildren&&k&&k.dynamicChildren&&k.dynamicChildren.hasOnce&&(_.dynamicChildren===Mt&&(_.dynamicChildren=[]),_.dynamicChildren.hasOnce=!0);const{type:E,ref:Z,shapeFlag:N}=_;switch(E){case jt:b(k,_,T,B);break;case Fe:H(k,_,T,B);break;case Zt:k==null&&$(_,T,B,O);break;case F:fe(k,_,T,B,C,M,O,j,R);break;default:N&1?P(k,_,T,B,C,M,O,j,R):N&6?me(k,_,T,B,C,M,O,j,R):(N&64||N&128)&&E.process(k,_,T,B,C,M,O,j,R,Ot)}Z!=null&&C?Wt(Z,k&&k.ref,M,_||k,!_):Z==null&&k&&k.ref!=null&&Wt(k.ref,null,M,k,!0)},b=(k,_,T,B)=>{if(k==null)s(_.el=a(_.children),T,B);else{const C=_.el=k.el;_.children!==k.children&&d(C,_.children)}},H=(k,_,T,B)=>{k==null?s(_.el=i(_.children||""),T,B):_.el=k.el},$=(k,_,T,B)=>{[k.el,k.anchor]=g(k.children,_,T,B,k.el,k.anchor)},q=({el:k,anchor:_},T,B)=>{let C;for(;k&&k!==_;)C=m(k),s(k,T,B),k=C;s(_,T,B)},V=({el:k,anchor:_})=>{let T;for(;k&&k!==_;)T=m(k),l(k),k=T;l(_)},P=(k,_,T,B,C,M,O,j,R)=>{if(_.type==="svg"?O="svg":_.type==="math"&&(O="mathml"),k==null)A(_,T,B,C,M,O,j,R);else{const E=k.el&&k.el._isVueCE?k.el:null;try{E&&E._beginPatch(),se(k,_,C,M,O,j,R)}finally{E&&E._endPatch()}}},A=(k,_,T,B,C,M,O,j)=>{let R,E;const{props:Z,shapeFlag:N,transition:G,dirs:re}=k;if(R=k.el=n(k.type,M,Z&&Z.is,Z),N&8?u(R,k.children):N&16&&U(k.children,R,null,B,C,As(k,M),O,j),re&&at(k,null,B,"created"),W(R,k,k.scopeId,O,B),Z){for(const ge in Z)ge!=="value"&&!Lt(ge)&&o(R,ge,null,Z[ge],M,B);"value"in Z&&o(R,"value",null,Z.value,M),(E=Z.onVnodeBeforeMount)&&Ye(E,B,k)}re&&at(k,null,B,"beforeMount");const ce=vn(C,G);ce?G.beforeEnter(R):G&&!G.persisted&&(R[Qs]=!0),s(R,_,T),((E=Z&&Z.onVnodeMounted)||ce||re)&&Ae(()=>{try{E&&Ye(E,B,k),ce&&G.enter(R),re&&at(k,null,B,"mounted")}finally{}},C)},W=(k,_,T,B,C)=>{if(T&&v(k,T),B)for(let M=0;M<B.length;M++)v(k,B[M]);if(C){let M=C.subTree;if(_===M||gn(M.type)&&(M.ssContent===_||M.ssFallback===_)){const O=C.vnode;W(k,O,O.scopeId,O.slotScopeIds,C.parent)}}},U=(k,_,T,B,C,M,O,j,R=0)=>{for(let E=R;E<k.length;E++){const Z=k[E]=j?kt(k[E]):Ke(k[E]);h(null,Z,_,T,B,C,M,O,j)}},se=(k,_,T,B,C,M,O)=>{const j=_.el=k.el;let{patchFlag:R,dynamicChildren:E,dirs:Z}=_;R|=k.patchFlag&16;const N=k.props||be,G=_.props||be;let re;if(T&&St(T,!1),(re=G.onVnodeBeforeUpdate)&&Ye(re,T,_,k),Z&&at(_,k,T,"beforeUpdate"),T&&St(T,!0),E&&(!k.dynamicChildren||k.dynamicChildren.length!==E.length)&&(R=0,O=!1,E=null),(N.innerHTML&&G.innerHTML==null||N.textContent&&G.textContent==null)&&u(j,""),E?ne(k.dynamicChildren,E,j,T,B,As(_,C),M):O||oe(k,_,j,null,T,B,As(_,C),M,!1),R>0){if(R&16)te(j,N,G,T,C);else if(R&2&&N.class!==G.class&&o(j,"class",null,G.class,C),R&4&&o(j,"style",N.style,G.style,C),R&8){const ce=_.dynamicProps;for(let ge=0;ge<ce.length;ge++){const he=ce[ge],Ce=N[he],Ee=G[he];(Ee!==Ce||he==="value")&&o(j,he,Ce,Ee,C,T)}}R&1&&k.children!==_.children&&u(j,_.children)}else!O&&E==null&&te(j,N,G,T,C);((re=G.onVnodeUpdated)||Z)&&Ae(()=>{re&&Ye(re,T,_,k),Z&&at(_,k,T,"updated")},B)},ne=(k,_,T,B,C,M,O)=>{for(let j=0;j<_.length;j++){const R=k[j],E=_[j],Z=R.el||Yt(R),N=Z&&(R.type===F||!xt(R,E)||R.shapeFlag&198)?c(Z):T;h(R,E,N,null,B,C,M,O,!0)}},te=(k,_,T,B,C)=>{if(_!==T){if(_!==be)for(const M in _)!Lt(M)&&!(M in T)&&o(k,M,_[M],null,C,B);for(const M in T){if(Lt(M))continue;const O=T[M],j=_[M];O!==j&&M!=="value"&&o(k,M,j,O,C,B)}"value"in T&&o(k,"value",_.value,T.value,C)}},fe=(k,_,T,B,C,M,O,j,R)=>{const E=_.el=k?k.el:a(""),Z=_.anchor=k?k.anchor:a("");let{patchFlag:N,dynamicChildren:G,slotScopeIds:re}=_;re&&(j=j?j.concat(re):re),k==null?(s(E,T,B),s(Z,T,B),U(_.children||[],T,Z,C,M,O,j,R)):N>0&&N&64&&G&&k.dynamicChildren&&k.dynamicChildren.length===G.length?(ne(k.dynamicChildren,G,T,C,M,O,j),(_.key!=null||C&&_===C.subTree)&&hn(k,_,!0)):oe(k,_,T,Z,C,M,O,j,R)},me=(k,_,T,B,C,M,O,j,R)=>{_.slotScopeIds=j,k==null?_.shapeFlag&512?C.ctx.activate(_,T,B,O,R):ue(_,T,B,C,M,O,R):ye(k,_,R)},ue=(k,_,T,B,C,M,O)=>{const j=k.component=Ni(k,B,C);if(ms(k)&&(j.ctx.renderer=Ot),zi(j,!1,O),j.asyncDep){if(C&&C.registerDep(j,J,O,M),!k.el){const R=j.subTree=X(Fe);H(null,R,_,T),k.placeholder=R.el}}else J(j,k,_,T,C,M,O)},ye=(k,_,T)=>{const B=_.component=k.component;if(bi(k,_,T))if(B.asyncDep&&!B.asyncResolved){_.el=k.el,_.placeholder=k.placeholder,ie(B,_,T);return}else B.next=_,B.update();else _.el=k.el,_.placeholder=k.placeholder,B.vnode=_},J=(k,_,T,B,C,M,O)=>{const j=()=>{if(k.isMounted){let{next:N,bu:G,u:re,parent:ce,vnode:ge}=k;{const Ue=kn(k);if(Ue){N&&(N.el=ge.el,ie(k,N,O)),Ue.asyncDep.then(()=>{const yt=()=>{k.job.flags&8||(C&&C.pendingBranch?Ae(yt,C):E())};yt.flags=48,Ae(yt,C)});return}}let he=N,Ce;St(k,!1),N?(N.el=ge.el,ie(k,N,O)):N=ge,G&&jr(G),(Ce=N.props&&N.props.onVnodeBeforeUpdate)&&Ye(Ce,ce,N,ge),St(k,!0);const Ee=Ms(k),Ge=k.subTree;k.subTree=Ee,h(Ge,Ee,c(Ge.el||Yt(Ge)),Cr(Ge),k,C,M),N.el=Ee.el,he===null&&vs(k,Ee.el),re&&Ae(re,C),(Ce=N.props&&N.props.onVnodeUpdated)&&Ae(()=>Ye(Ce,ce,N,ge),C)}else{let N;const{el:G,props:re}=_,{bm:ce,m:ge,parent:he,root:Ce,type:Ee}=k,Ge=It(_);if(St(k,!1),ce&&jr(ce),!Ge&&(N=re&&re.onVnodeBeforeMount)&&Ye(N,he,_),St(k,!0),G&&ws){const Ue=()=>{k.subTree=Ms(k),ws(G,k.subTree,k,C,null)};Ge&&Ee.__asyncHydrate?Ee.__asyncHydrate(G,k,Ue):Ue()}else{Ce.ce&&Ce.ce._hasShadowRoot()&&Ce.ce._injectChildStyle(Ee,k.parent?k.parent.type:void 0);const Ue=k.subTree=Ms(k);h(null,Ue,T,B,k,C,M),_.el=Ue.el}if(ge&&Ae(ge,C),!Ge&&(N=re&&re.onVnodeMounted)){const Ue=_;Ae(()=>Ye(N,he,Ue),C)}(_.shapeFlag&256||he&&It(he.vnode)&&he.vnode.shapeFlag&256)&&k.a&&Ae(k.a,C),k.isMounted=!0,_=T=B=null}};k.scope.on();const R=k.effect=new Co(j);k.scope.off();const E=k.update=R.run.bind(R),Z=k.job=R.runIfDirty.bind(R);Z.i=k,Z.id=k.uid,R.scheduler=()=>gl(Z),St(k,!0),E()},ie=(k,_,T)=>{_.component=k;const B=k.vnode.props;k.vnode=_,k.next=null,_i(k,_.props,B,T),$i(k,_.children,T),pt(),Yo(k),ft()},oe=(k,_,T,B,C,M,O,j,R=!1)=>{const E=k&&k.children,Z=k?k.shapeFlag:0,N=_.children,{patchFlag:G,shapeFlag:re}=_;if(G>0){if(G&128){de(E,N,T,B,C,M,O,j,R);return}else if(G&256){we(E,N,T,B,C,M,O,j,R);return}}re&8?(Z&16&&nr(E,C,M),N!==E&&u(T,N)):Z&16?re&16?de(E,N,T,B,C,M,O,j,R):nr(E,C,M,!0):(Z&8&&u(T,""),re&16&&U(N,T,B,C,M,O,j,R))},we=(k,_,T,B,C,M,O,j,R)=>{k=k||Mt,_=_||Mt;const E=k.length,Z=_.length,N=Math.min(E,Z);let G;for(G=0;G<N;G++){const re=_[G]=R?kt(_[G]):Ke(_[G]);h(k[G],re,T,null,C,M,O,j,R)}E>Z?nr(k,C,M,!0,!1,N):U(_,T,B,C,M,O,j,R,N)},de=(k,_,T,B,C,M,O,j,R)=>{let E=0;const Z=_.length;let N=k.length-1,G=Z-1;for(;E<=N&&E<=G;){const re=k[E],ce=_[E]=R?kt(_[E]):Ke(_[E]);if(xt(re,ce))h(re,ce,T,null,C,M,O,j,R);else break;E++}for(;E<=N&&E<=G;){const re=k[N],ce=_[G]=R?kt(_[G]):Ke(_[G]);if(xt(re,ce))h(re,ce,T,null,C,M,O,j,R);else break;N--,G--}if(E>N){if(E<=G){const re=G+1,ce=re<Z?_[re].el:B;for(;E<=G;)h(null,_[E]=R?kt(_[E]):Ke(_[E]),T,ce,C,M,O,j,R),E++}}else if(E>G)for(;E<=N;)_e(k[E],C,M,!0),E++;else{const re=E,ce=E,ge=new Map;for(E=ce;E<=G;E++){const ze=_[E]=R?kt(_[E]):Ke(_[E]);ze.key!=null&&ge.set(ze.key,E)}let he,Ce=0;const Ee=G-ce+1;let Ge=!1,Ue=0;const yt=new Array(Ee);for(E=0;E<Ee;E++)yt[E]=0;for(E=re;E<=N;E++){const ze=k[E];if(Ce>=Ee){_e(ze,C,M,!0);continue}let nt;if(ze.key!=null)nt=ge.get(ze.key);else for(he=ce;he<=G;he++)if(yt[he-ce]===0&&xt(ze,_[he])){nt=he;break}nt===void 0?_e(ze,C,M,!0):(yt[nt-ce]=E+1,nt>=Ue?Ue=nt:Ge=!0,h(ze,_[nt],T,null,C,M,O,j,R),Ce++)}const Dl=Ge?Ti(yt):Mt;for(he=Dl.length-1,E=Ee-1;E>=0;E--){const ze=ce+E,nt=_[ze],Ml=_[ze+1],Al=ze+1<Z?Ml.el||Yt(Ml):B;yt[E]===0?h(null,nt,T,Al,C,M,O,j,R):Ge&&(he<0||E!==Dl[he]?Pe(nt,T,Al,2):he--)}}},Pe=(k,_,T,B,C=null)=>{const{el:M,type:O,transition:j,children:R,shapeFlag:E}=k;if(E&6){Pe(k.component.subTree,_,T,B);return}if(E&128){k.suspense.move(_,T,B);return}if(E&64){O.move(k,_,T,Ot);return}if(O===F){s(M,_,T);for(let N=0;N<R.length;N++)Pe(R[N],_,T,B);s(k.anchor,_,T);return}if(O===Zt){q(k,_,T);return}if(B!==2&&E&1&&j)if(B===0)j.persisted&&!M[Es]?s(M,_,T):(j.beforeEnter(M),s(M,_,T),Ae(()=>j.enter(M),C));else{const{leave:N,delayLeave:G,afterLeave:re}=j,ce=()=>{k.ctx.isUnmounted?l(M):s(M,_,T)},ge=()=>{const he=M._isLeaving||!!M[Es];M._isLeaving&&M[Es](!0),j.persisted&&!he?ce():N(M,()=>{ce(),re&&re()})};G?G(M,ce,ge):ge()}else s(M,_,T)},_e=(k,_,T,B=!1,C=!1)=>{const{type:M,props:O,ref:j,children:R,dynamicChildren:E,shapeFlag:Z,patchFlag:N,dirs:G,cacheIndex:re,memo:ce}=k;if((N===-2||E&&E.hasOnce)&&(C=!1),j!=null&&(pt(),Wt(j,null,T,k,!0),ft()),re!=null&&(!k.ctx||k.ctx===_)&&(_.renderCache[re]=void 0),Z&256&&_.ctx.deactivate(k))return;const ge=Z&1&&G,he=!It(k);let Ce;if(he&&(Ce=O&&O.onVnodeBeforeUnmount)&&Ye(Ce,_,k),Z&6)Nn(k.component,T,B);else{if(Z&128){k.suspense.unmount(T,B);return}ge&&at(k,null,_,"beforeUnmount"),Z&64?k.type.remove(k,_,T,Ot,B):E&&!E.hasOnce&&(M!==F||N>0&&N&64)?nr(E,_,T,!1,!0):(M===F&&N&384||!C&&Z&16)&&nr(R,_,T),B&&Cl(k)}const Ee=ce!=null&&re==null;(he&&(Ce=O&&O.onVnodeUnmounted)||ge||Ee)&&Ae(()=>{Ce&&Ye(Ce,_,k),ge&&at(k,null,_,"unmounted"),Ee&&(k.el=null)},T)},Cl=k=>{const{type:_,el:T,anchor:B,transition:C}=k,M=_===F;if(M&&!C){Sl(T,B);return}if(_===Zt){V(k),C&&!C.persisted&&C.afterLeave&&C.afterLeave();return}const O=M?Ws(k):k,j=()=>{M?c(T)&&Sl(T,B):l(T),C&&!C.persisted&&C.afterLeave&&C.afterLeave()};if(O&&O.shapeFlag&1&&C&&!C.persisted){const{leave:R,delayLeave:E}=C,Z=O.el,N=()=>R(Z,j);E?E(Z,j,N):N()}else j()},Sl=(k,_)=>{let T;for(;k!==_;)T=m(k),l(k),k=T;l(_)},Nn=(k,_,T)=>{const{bum:B,scope:C,job:M,subTree:O,um:j,m:R,a:E}=k;Ql(R),Ql(E),B&&jr(B),C.stop(),M?(M.flags|=8,_e(O,k,_,T)):O&&(O.transition=k.vnode.transition,_e(O,k,_,T)),j&&Ae(j,_);const Z=()=>{k.isUnmounted=!0};Z.flags=16,Ae(Z,_)},nr=(k,_,T,B=!1,C=!1,M=0)=>{for(let O=M;O<k.length;O++)_e(k[O],_,T,B,C)},Cr=k=>{if(k.shapeFlag&6)return Cr(k.component.subTree);if(k.shapeFlag&128)return k.suspense.next();const _=m(k.anchor||k.el),T=_&&_[La];return T?m(T):_},El=(k,_,T)=>{const B=k&&_._vnode?void 0:k&&k.component?k.component.uid:Fi();Ea(()=>{k==null?_._vnode&&_e(_._vnode,null,null,!0):h(_._vnode||null,k,_,null,null,null,T),_._vnode=k},B)},Ot={p:h,um:_e,m:Pe,r:Cl,mt:ue,mc:U,pc:oe,pbc:ne,n:Cr,o:e};let Hs,ws;return t&&([Hs,ws]=t(Ot)),{render:El,hydrate:Hs,createApp:mi(El,Hs)}}function As({type:e,props:t},r){return r==="svg"&&e==="foreignObject"||r==="mathml"&&e==="annotation-xml"&&t&&t.encoding&&t.encoding.includes("html")?void 0:r}function St({effect:e,job:t},r){r?(e.flags|=32,t.flags|=4):(e.flags&=-33,t.flags&=-5)}function vn(e,t){return(!e||e&&!e.pendingBranch)&&t&&!t.persisted}function hn(e,t,r=!1){const s=e.children,l=t.children;if(ee(s)&&ee(l))for(let o=0;o<s.length;o++){const n=s[o];let a=l[o];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=l[o]=kt(l[o]),a.el=n.el),!r&&a.patchFlag!==-2&&hn(n,a)),a.type===jt&&(a.patchFlag===-1&&(a=l[o]=kt(a)),a.el=n.el),a.type===Fe&&!a.el&&(a.el=n.el)}}function Ti(e){const t=e.slice(),r=[0];let s,l,o,n,a;const i=e.length;for(s=0;s<i;s++){const d=e[s];if(d!==0){if(l=r[r.length-1],e[l]<d){t[s]=l,r.push(s);continue}for(o=0,n=r.length-1;o<n;)a=o+n>>1,e[r[a]]<d?o=a+1:n=a;d<e[r[o]]&&(o>0&&(t[s]=r[o-1]),r[o]=s)}}for(o=r.length,n=r[o-1];o-- >0;)r[o]=n,n=t[n];return r}function kn(e){const t=e.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:kn(t)}function Ql(e){if(e)for(let t=0;t<e.length;t++)e[t].flags|=8}function Yt(e){if(e.placeholder)return e.placeholder;const t=e.component;if(t)return Yt(t.subTree);const r=e.suspense;return r&&r.activeBranch?Yt(r.activeBranch):null}const gn=e=>e.__isSuspense;let Xs=0;const Qs=Symbol("_deferredEnter"),Ci={name:"Suspense",__isSuspense:!0,process(e,t,r,s,l,o,n,a,i,d){if(e==null)Ei(t,r,s,l,o,n,a,i,d);else{const u=e.suspense;if(o&&o.deps>0&&!o.isHydrating){const c=u.parentComponent;if(!!c&&c.suspense===o&&c.suspenseId!==o.pendingId?o.pendingBranch&&!xt(t.ssContent,u.pendingBranch||u.activeBranch):!u.isInFallback){t.suspense=u,u.vnode=t,t.el=e.el;return}}Di(e,t,r,s,l,n,a,i,d)}},hydrate:Mi,normalize:Ai},Si=Ci;function _r(e,t){const r=e.props&&e.props[t];le(r)&&r()}function eo(e){const t=[];el(e,t,!0),t.length&&At(t)}function el(e,t,r){const{el:s,transition:l,children:o,shapeFlag:n}=e;if(n&6){el(e.component.subTree,t,r);return}if(!(n&192)&&(n&1&&(!r&&s&&s[Qs]&&(s[Qs]=void 0,l&&!l.persisted&&(l.beforeEnter(s),t.push(()=>l.enter(s)))),r=!1),n&16))for(let a=0;a<o.length;a++)el(o[a],t,r)}function Ei(e,t,r,s,l,o,n,a,i){const{p:d,o:{createElement:u}}=i,c=u("div"),m=e.suspense=bn(e,l,s,t,c,r,o,n,a,i);d(null,m.pendingBranch=e.ssContent,c,null,s,m,o,n),m.deps>0?(_r(e,"onPending"),_r(e,"onFallback"),d(null,e.ssFallback,t,r,s,null,o,n),Jt(m,e.ssFallback)):m.resolve(!1,!0)}function Di(e,t,r,s,l,o,n,a,{p:i,um:d,o:{createElement:u}}){const c=t.suspense=e.suspense;c.vnode=t,t.el=e.el;const m=t.ssContent,v=t.ssFallback,{activeBranch:g,pendingBranch:h,isInFallback:b,isHydrating:H}=c;if(h)c.pendingBranch=m,xt(h,m)?(c.deps++,i(h,m,H?r:c.hiddenContainer,null,l,c,o,n,a),c.deps--,c.deps<=0?c.resolve():b&&!H&&!c.isFallbackMountPending&&(i(g,v,r,s,l,null,o,n,a),Jt(c,v))):(c.pendingId=Xs++,H?(c.isHydrating=!1,c.activeBranch=h):d(h,l,c),c.deps=0,xn(c),c.hiddenContainer=u("div"),b?(i(null,m,c.hiddenContainer,null,l,c,o,n,a),c.deps<=0?c.resolve():c.isFallbackMountPending||(i(g,v,r,s,l,null,o,n,a),Jt(c,v))):g&&xt(g,m)?(i(g,m,r,s,l,c,o,n,a),c.resolve(!0)):(i(null,m,c.hiddenContainer,null,l,c,o,n,a),c.deps<=0&&c.resolve()));else if(g&&xt(g,m))i(g,m,r,s,l,c,o,n,a),Jt(c,m);else if(_r(t,"onPending"),c.pendingBranch=m,c.pendingId=Xs++,i(null,m,c.hiddenContainer,null,l,c,o,n,a),c.deps<=0)c.resolve();else{const{timeout:$}=c;$>0?c.timeoutTimer=setTimeout(()=>{c.timeoutTimer=void 0,c.fallback(c.vnode.ssFallback)},$):$===0&&c.fallback(v)}}function bn(e,t,r,s,l,o,n,a,i,d,u=!1){const{p:c,m,um:v,n:g,o:{parentNode:h,remove:b}}=d;let H;const $=Bi(e);$&&t&&t.pendingBranch&&(H=t.pendingId,t.deps++);const q=e.props?Yn(e.props.timeout):void 0,V=o,P={vnode:e,parent:t,parentComponent:r,namespace:n,container:s,hiddenContainer:l,deps:0,pendingId:Xs++,timeout:typeof q=="number"?q:-1,timeoutTimer:void 0,activeBranch:null,isFallbackMountPending:!1,pendingBranch:null,isInFallback:!u,isHydrating:u,isUnmounted:!1,effects:[],resolve(A=!1,W=!1){const{vnode:U,activeBranch:se,pendingBranch:ne,pendingId:te,effects:fe,parentComponent:me,container:ue,isInFallback:ye}=P;let J=P.parent;for(;J&&!J.pendingBranch;)J=J.parent;let ie=!1;if(P.isHydrating)P.isHydrating=!1;else if(!A){ie=se&&ne.transition&&ne.transition.mode==="out-in";let we=!1;ie&&(se.transition.afterLeave=()=>{if(te===P.pendingId&&!P.isUnmounted){eo(ne),m(ne,ue,o===V&&!we?g(se):o,0);let de=!1;if(J){let Pe=ue,_e;for(;_e=h(Pe);)Pe=_e;de=Pe===J.hiddenContainer}de||At(fe),ye&&U.ssFallback&&(U.ssFallback.el=null)}}),se&&!P.isFallbackMountPending&&(h(se.el||Yt(se))===ue&&(o=g(se),we=!0),v(se,me,P,!0),!ie&&ye&&U.ssFallback&&Ae(()=>U.ssFallback.el=null,P)),ie||(eo(ne),m(ne,ue,o,0))}clearTimeout(P.timeoutTimer),P.timeoutTimer=void 0,P.isFallbackMountPending=!1,Jt(P,ne),P.pendingBranch=null,P.isInFallback=!1;let oe=0;for(let we=0;we<fe.length;we++){const de=fe[we];de.flags&32?At(de):fe[oe++]=de}if(fe.length=oe,J)for(let we=0;we<fe.length;we++)J.effects.push(fe[we]);else ie||At(fe);P.effects=[],$&&t&&t.pendingBranch&&H===t.pendingId&&(H=void 0,t.deps--,t.deps===0&&!W&&t.resolve()),_r(U,"onResolve")},fallback(A){if(P.isUnmounted||!P.pendingBranch)return;const{vnode:W,activeBranch:U,parentComponent:se,container:ne,namespace:te}=P;_r(W,"onFallback");const fe=g(U),me=()=>{if(P.isFallbackMountPending=!1,P.isUnmounted||!P.isInFallback)return;const ye=P.vnode.ssFallback;c(null,ye,ne,fe,se,null,te,a,i),Jt(P,ye)},ue=A.transition&&A.transition.mode==="out-in";ue&&(P.isFallbackMountPending=!0,U.transition.afterLeave=me),P.isInFallback=!0,v(U,se,null,!0),ue||me()},move(A,W,U){P.activeBranch&&m(P.activeBranch,A,W,U),P.container=A},next(){return P.activeBranch&&g(P.activeBranch)},registerDep(A,W,U,se){const ne=!!P.pendingBranch;ne&&P.deps++;const te=A.vnode.el,fe=me=>{A.asyncResolved=!0;const{vnode:ue}=A;rl(A,me),te&&(ue.el=te);const ye=!te&&A.subTree.el;W(A,ue,h(te||A.subTree.el),te?null:g(A.subTree),P,se,U),ye&&(ue.placeholder=null,b(ye)),vs(A,ue.el)};A.asyncDep.catch(me=>(A.scope.active&&sr(me,A,0,!1,!0),()=>null)).then(me=>{if(A.isUnmounted||P.isUnmounted)return;const ue=ne&&P.pendingId===A.suspenseId;if(tl(),!A.scope.active){ue&&--P.deps===0&&P.resolve();return}if(!ue&&P.pendingBranch){const ye=()=>{A.isUnmounted||P.isUnmounted||!A.scope.active||(P.pendingBranch?ts(ye,P):fe(me))};ye.flags=48,ts(ye,P);return}fe(me),ue&&--P.deps===0&&P.resolve()})},unmount(A,W){if(P.isUnmounted=!0,clearTimeout(P.timeoutTimer),P.timeoutTimer=void 0,H!==void 0){const U=P.parent,se=H;H=void 0,At(()=>{U.pendingId===se&&!U.isUnmounted&&--U.deps===0&&U.resolve()})}P.activeBranch&&v(P.activeBranch,r,A,W),P.pendingBranch&&(v(P.pendingBranch,r,P,W),xn(P))}};return P}function Mi(e,t,r,s,l,o,n,a,i){const d=t.suspense=bn(t,s,r,e.parentNode,document.createElement("div"),null,l,o,n,a,!0),u=i(e,d.pendingBranch=t.ssContent,r,d,o,n);return d.deps===0&&d.resolve(!1,!0),u}function Ai(e){const{shapeFlag:t,children:r}=e,s=t&32;e.ssContent=to(s?r.default:r),e.ssFallback=s?to(r.fallback):X(Fe)}function to(e){let t;if(le(e)){const r=Qt&&e._c;r&&(e._d=!1,f()),e=e(),r&&(e._d=!0,t=Ne,hs())}return ee(e)&&(e=wl(e)),e=Ke(e),t&&!e.dynamicChildren&&(e.dynamicChildren=t.filter(r=>r!==e)),e}function xn(e){const{effects:t}=e;for(let r=0;r<t.length;r++){const s=t[r];s.flags&16&&At(s)}t.length=0}function ts(e,t){t&&t.pendingBranch?ee(e)?t.effects.push(...e):t.effects.push(e):At(e)}function Jt(e,t){e.activeBranch=t;const{vnode:r,parentComponent:s}=e;let l=t.el;for(;!l&&t.component;)t=t.component.subTree,l=t.el;r.el=l,s&&s.subTree===r&&(s.vnode.el=l,vs(s,l))}function Bi(e){const t=e.props&&e.props.suspensible;return t!=null&&t!==!1}const F=Symbol.for("v-fgt"),jt=Symbol.for("v-txt"),Fe=Symbol.for("v-cmt"),Zt=Symbol.for("v-stc"),qt=[];let Ne=null;function f(e=!1){qt.push(Ne=e?null:[])}function hs(){qt.pop(),Ne=qt[qt.length-1]||null}let Qt=1;function ro(e,t=!1){Qt+=e,e<0&&Ne&&t&&(Ne.hasOnce=!0)}function _n(e){return e.dynamicChildren=Qt>0?Ne||Mt:null,hs(),Qt>0&&Ne&&Ne.push(e),e}function y(e,t,r,s,l,o){return _n(p(e,t,r,s,l,o,!0))}function Le(e,t,r,s,l){return _n(X(e,t,r,s,l,!0))}function ks(e){return e?e.__v_isVNode===!0:!1}function xt(e,t){return e.type===t.type&&e.key===t.key}const qn=({key:e})=>e??null,Nr=({ref:e,ref_key:t,ref_for:r})=>(typeof e=="number"&&(e=""+e),e!=null?$e(e)||Me(e)||le(e)?{i:Ie,r:e,k:t,f:!!r}:e:null);function p(e,t=null,r=null,s=0,l=null,o=e===F?0:1,n=!1,a=!1){const i={__v_isVNode:!0,__v_skip:!0,type:e,props:t,key:t&&qn(t),ref:t&&Nr(t),scopeId:Zo,slotScopeIds:null,children:r,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:o,patchFlag:s,dynamicProps:l,dynamicChildren:null,appContext:null,ctx:Ie};return a?(rs(i,r),o&128&&e.normalize(i)):r&&(i.shapeFlag|=$e(r)?8:16),Qt>0&&!n&&Ne&&(i.patchFlag>0||o&6)&&i.patchFlag!==32&&Ne.push(i),i}const X=Li;function Li(e,t=null,r=null,s=0,l=null,o=!1){if((!e||e===ni)&&(e=Fe),ks(e)){const a=er(e,t,!0);return r&&rs(a,r),Qt>0&&!o&&Ne&&(a.shapeFlag&6?Ne[Ne.indexOf(e)]=a:Ne.push(a)),a.patchFlag=-2,a}if(Yi(e)&&(e=e.__vccOpts),t){t=Ri(t);let{class:a,style:i}=t;a&&!$e(a)&&(t.class=Y(a)),ke(i)&&(kl(i)&&!ee(i)&&(i=De({},i)),t.style=xe(i))}const n=$e(e)?1:gn(e)?128:fs(e)?64:ke(e)?4:le(e)?2:0;return p(e,t,r,s,l,n,o,!0)}function Ri(e){return e?kl(e)?De({},e):dn(e)?De({},e[Vn]||e):e:null}function er(e,t,r=!1,s=!1){const{props:l,ref:o,patchFlag:n,children:a,transition:i}=e,d=t?ji(l||{},t):l,u={__v_isVNode:!0,__v_skip:!0,type:e.type,props:d,key:d&&qn(d),ref:t&&t.ref?r&&o?ee(o)?o.concat(Nr(t)):[o,Nr(t)]:Nr(t):o,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:a,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:t&&e.type!==F?n===-1?16:n|16:n,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:i,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&er(e.ssContent),ssFallback:e.ssFallback&&er(e.ssFallback),placeholder:e.placeholder,el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce,cacheIndex:e.cacheIndex};return i&&s&&yr(u,i.clone(u)),u}function Q(e=" ",t=0){return X(jt,null,e,t)}function Ii(e,t){const r=X(Zt,null,e);return r.staticCount=t,r}function D(e="",t=!1){return t?(f(),Le(Fe,null,e)):X(Fe,null,e)}function Ke(e){return e==null||typeof e=="boolean"?X(Fe):ee(e)?X(F,null,e.slice()):ks(e)?kt(e):X(jt,null,String(e))}function kt(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:er(e)}function rs(e,t){let r=0;const{shapeFlag:s}=e;if(t==null)t=null;else if(ee(t))r=16;else if(typeof t=="object")if(s&65){const l=t.default;l&&(l._c&&(l._d=!1),rs(e,l()),l._c&&(l._d=!0));return}else{r=32;const l=t._;!l&&!dn(t)?t._ctx=Ie:l===3&&Ie&&(Ie.slots._===1?t._=1:(t._=2,e.patchFlag|=1024))}else if(le(t)){if(s&65){rs(e,{default:t});return}t={default:t,_ctx:Ie},r=32}else t=String(t),s&64?(r=16,t=[Q(t)]):r=8;e.children=t,e.shapeFlag|=r}function ji(...e){const t={};for(let r=0;r<e.length;r++){const s=e[r];for(const l in s)if(l==="class")t.class!==s.class&&(t.class=Y([t.class,s.class]));else if(l==="style")t.style=xe([t.style,s.style]);else if(wr(l)){const o=t[l],n=s[l];n&&o!==n&&!(ee(o)&&o.includes(n))?t[l]=o?[].concat(o,n):n:n==null&&o==null&&!is(l)&&(t[l]=n)}else l!==""&&(t[l]=s[l])}return t}function Ye(e,t,r,s=null){st(e,t,7,[r,s])}const Oi=ln();let Hn=0;function Fi(){return Hn}function Ni(e,t,r){const s=e.type,l=(t?t.appContext:e.appContext)||Oi,o={uid:Hn++,vnode:e,type:s,parent:t,appContext:l,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new la(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:t?t.provides:Object.create(l.provides),ids:t?t.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:pn(s,l),emitsOptions:on(s,l),emit:null,emitted:null,propsDefaults:be,inheritAttrs:s.inheritAttrs,ctx:be,data:be,props:be,attrs:be,slots:be,refs:be,setupState:be,setupContext:null,suspense:r,suspenseId:r?r.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return o.ctx={_:o},o.root=t?t.root:o,o.emit=vi.bind(null,o),e.ce&&e.ce(o),o}let Re=null;const Ui=()=>Re||Ie;let ss,qr;{const e=ds(),t=(r,s)=>{let l;return(l=e[r])||(l=e[r]=[]),l.push(s),o=>{l.length>1?l.forEach(n=>n(o)):l[0](o)}};ss=t("__VUE_INSTANCE_SETTERS__",r=>Re=r),qr=t("__VUE_SSR_SETTERS__",r=>tr=r)}const Pr=e=>{const t=Re;return ss(e),e.scope.on(),()=>{e.scope.off(),ss(t)}},tl=()=>{Re&&Re.scope.off(),ss(null)};function wn(e){return e.vnode.shapeFlag&4}let tr=!1;function zi(e,t=!1,r=!1){t&&qr(t);const{props:s,children:l}=e.vnode,o=wn(e);xi(e,s,o,t),wi(e,l,r||t);const n=o?Ki(e,t):void 0;return t&&qr(!1),n}function Ki(e,t){const r=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,ai);const{setup:s}=r;if(s){pt();const l=e.setupContext=s.length>1?Gi(e):null,o=Pr(e),n=$r(s,e,0,[e.props,l]),a=bo(n);if(ft(),o(),(a||e.sp)&&!It(e)&&_l(e),a){if(n.then(tl,tl),t)return n.then(i=>{qr(!0);try{rl(e,i,t)}finally{qr(!1)}}).catch(i=>{sr(i,e,0,void 0,!0),e.ssrRender=(d,u)=>u("<!---->")});e.asyncDep=n}else rl(e,n)}else $n(e)}function rl(e,t,r){le(t)?e.type.__ssrInlineRender?e.ssrRender=t:e.render=t:ke(t)&&(e.setupState=Ko(t)),$n(e)}function $n(e,t,r){const s=e.type;e.render||(e.render=s.render||ct);{const l=Pr(e);pt();try{ii(e)}finally{ft(),l()}}}const Vn=Symbol(),Wi={get(e,t){return Be(e,"get",""),t===Vn?e:e[t]}};function Gi(e){const t=r=>{e.exposed=r||{}};return{attrs:new Proxy(e.attrs,Wi),slots:e.slots,emit:e.emit,expose:t}}function gs(e){return e.exposed?e.exposeProxy||(e.exposeProxy=new Proxy(Ko(_a(e.exposed)),{get(t,r){if(r in t)return t[r];if(r in vr)return vr[r](e)},has(t,r){return r in t||r in vr}})):e.proxy}function Yi(e){return le(e)&&"__vccOpts"in e}const z=(e,t)=>Va(e,t,tr),Ji="3.5.46";/**
* @vue/runtime-dom v3.5.46
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let sl;const so=typeof window<"u"&&window.trustedTypes;if(so)try{sl=so.createPolicy("vue",{createHTML:e=>e})}catch{}const Pn=sl?e=>sl.createHTML(e):e=>e,Zi="http://www.w3.org/2000/svg",Xi="http://www.w3.org/1998/Math/MathML",ht=typeof document<"u"?document:null,lo=ht&&ht.createElement("template"),Qi={insert:(e,t,r)=>{t.insertBefore(e,r||null)},remove:e=>{const t=e.parentNode;t&&t.removeChild(e)},createElement:(e,t,r,s)=>{const l=t==="svg"?ht.createElementNS(Zi,e):t==="mathml"?ht.createElementNS(Xi,e):r?ht.createElement(e,{is:r}):ht.createElement(e);return e==="select"&&s&&s.multiple!=null&&l.setAttribute("multiple",s.multiple),l},createText:e=>ht.createTextNode(e),createComment:e=>ht.createComment(e),setText:(e,t)=>{e.nodeValue=t},setElementText:(e,t)=>{e.textContent=t},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>ht.querySelector(e),setScopeId(e,t){e.setAttribute(t,"")},insertStaticContent(e,t,r,s,l,o){const n=r?r.previousSibling:t.lastChild;if(l&&(l===o||l.nextSibling))for(;t.insertBefore(l.cloneNode(!0),r),!(l===o||!(l=l.nextSibling)););else{lo.innerHTML=Pn(s==="svg"?`<svg>${e}</svg>`:s==="mathml"?`<math>${e}</math>`:e);const a=lo.content;if(s==="svg"||s==="mathml"){const i=a.firstChild;for(;i.firstChild;)a.appendChild(i.firstChild);a.removeChild(i)}t.insertBefore(a,r)}return[n?n.nextSibling:t.firstChild,r?r.previousSibling:t.lastChild]}},eu=Symbol("_vtc");function tu(e,t,r){const s=e[eu];s&&(t=(t?[t,...s]:[...s]).join(" ")),t==null?e.removeAttribute("class"):r?e.setAttribute("class",t):e.className=t}const ls=Symbol("_vod"),Tn=Symbol("_vsh"),Pl={name:"show",beforeMount(e,{value:t},{transition:r}){e[ls]=e.style.display==="none"?"":e.style.display,r&&t?r.beforeEnter(e):ir(e,t)},mounted(e,{value:t},{transition:r}){r&&t&&r.enter(e)},updated(e,{value:t,oldValue:r},{transition:s}){!t!=!r&&(s?t?(s.beforeEnter(e),ir(e,!0),s.enter(e)):s.leave(e,()=>{ir(e,!1)}):ir(e,t))},beforeUnmount(e,{value:t}){ir(e,t)}};function ir(e,t){e.style.display=t?e[ls]:"none",e[Tn]=!t}const ru=Symbol(""),su=/(?:^|;)\s*display\s*:/;function lu(e,t,r){const s=e.style,l=$e(r);let o=!1;if(r&&!l){if(t)if($e(t))for(const n of t.split(";")){const a=n.slice(0,n.indexOf(":")).trim();r[a]==null&&pr(s,a,"")}else for(const n in t)r[n]==null&&pr(s,n,"");for(const n in r){n==="display"&&(o=!0);const a=r[n];a!=null?nu(e,n,!$e(t)&&t?t[n]:void 0,a)||pr(s,n,a):pr(s,n,"")}}else if(l){if(t!==r){const n=s[ru];n&&(r+=";"+n),s.cssText=r,o=su.test(r)}}else t&&e.removeAttribute("style");ls in e&&((!l||t!==r)&&(e[ls]=o?s.display:""),e[Tn]&&(s.display="none"))}const Br=/\s*!important$/;function pr(e,t,r){if(ee(r))r.forEach(s=>pr(e,t,s));else if(r==null&&(r=""),t.startsWith("--"))Br.test(r)?e.setProperty(t,r.replace(Br,""),"important"):e.setProperty(t,r);else{const s=ou(e,t);Br.test(r)?e.setProperty(Ct(s),r.replace(Br,""),"important"):e[s]=r}}const oo=["Webkit","Moz","ms"],Bs={};function ou(e,t){const r=Bs[t];if(r)return r;let s=et(t);if(s!=="filter"&&s in e)return Bs[t]=s;s=qo(s);for(let l=0;l<oo.length;l++){const o=oo[l]+s;if(o in e)return Bs[t]=o}return t}function nu(e,t,r,s){return e.tagName==="TEXTAREA"&&(t==="width"||t==="height")&&$e(s)&&r===s}const no="http://www.w3.org/1999/xlink";function ao(e,t,r,s,l,o=ta(t)){s&&t.startsWith("xlink:")?r==null?e.removeAttributeNS(no,t.slice(6,t.length)):e.setAttributeNS(no,t,r):r==null||o&&!wo(r)?e.removeAttribute(t):e.setAttribute(t,o?"":rt(r)?String(r):r)}function io(e,t,r,s,l){if(t==="innerHTML"||t==="textContent"){r!=null&&(e[t]=t==="innerHTML"?Pn(r):r);return}const o=e.tagName;if(t==="value"&&o!=="PROGRESS"&&!o.includes("-")){const a=o==="OPTION"?e.getAttribute("value")||"":e.value,i=r==null?e.type==="checkbox"?"on":"":String(r);(a!==i||!("_value"in e))&&(e.value=i),r==null&&e.removeAttribute(t),e._value=r;return}let n=!1;if(r===""||r==null){const a=typeof e[t];a==="boolean"?r=wo(r):r==null&&a==="string"?(r="",n=!0):a==="number"&&(r=0,n=!0)}try{e[t]=r}catch{}n&&e.removeAttribute(l||t)}function zt(e,t,r,s){e.addEventListener(t,r,s)}function au(e,t,r,s){e.removeEventListener(t,r,s)}const uo=Symbol("_vei");function iu(e,t,r,s,l=null){const o=e[uo]||(e[uo]={}),n=o[t];if(s&&n)n.value=s;else{const[a,i]=cu(t);if(s){const d=o[t]=mu(s,l);zt(e,a,d,i)}else n&&(au(e,a,n,i),o[t]=void 0)}}const uu=/(Once|Passive|Capture)$/,du=/^on:?(?:Once|Passive|Capture)$/;function cu(e){let t,r;for(;(r=e.match(uu))&&!du.test(e);)t||(t={}),e=e.slice(0,e.length-r[1].length),t[r[1].toLowerCase()]=!0;return[e[2]===":"?e.slice(3):Ct(e.slice(2)),t]}let Ls=0;const pu=Promise.resolve(),fu=()=>Ls||(pu.then(()=>Ls=0),Ls=Date.now());function mu(e,t){const r=s=>{if(!s._vts)s._vts=Date.now();else if(s._vts<=r.attached)return;const l=r.value;if(ee(l)){const o=s.stopImmediatePropagation;s.stopImmediatePropagation=()=>{o.call(s),s._stopped=!0};const n=l.slice(),a=[s];for(let i=0;i<n.length&&!s._stopped;i++){const d=n[i];d&&st(d,t,5,a)}}else st(l,t,5,[s])};return r.value=e,r.attached=fu(),r}const co=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,yu=(e,t,r,s,l,o)=>{const n=l==="svg";t==="class"?tu(e,s,n):t==="style"?lu(e,r,s):wr(t)?is(t)||iu(e,t,r,s,o):(t[0]==="."?(t=t.slice(1),!0):t[0]==="^"?(t=t.slice(1),!1):vu(e,t,s,n))?(io(e,t,s),!e.tagName.includes("-")&&(t==="value"||t==="checked"||t==="selected")&&ao(e,t,s,n,o,t!=="value")):e._isVueCE&&(hu(e,t)||e._def.__asyncLoader&&(/[A-Z]/.test(t)||!$e(s)))?io(e,et(t),s,o,t):(t==="true-value"?e._trueValue=s:t==="false-value"&&(e._falseValue=s),ao(e,t,s,n))};function vu(e,t,r,s){if(s)return!!(t==="innerHTML"||t==="textContent"||t in e&&co(t)&&le(r));if(t==="spellcheck"||t==="draggable"||t==="translate"||t==="autocorrect"||t==="sandbox"&&e.tagName==="IFRAME"||t==="form"||t==="list"&&e.tagName==="INPUT"||t==="type"&&e.tagName==="TEXTAREA")return!1;if(t==="width"||t==="height"){const l=e.tagName;if(l==="IMG"||l==="VIDEO"||l==="CANVAS"||l==="SOURCE")return!1}return co(t)&&$e(r)?!1:t in e}function hu(e,t){const r=e._def.props;if(!r)return!1;const s=et(t);return Array.isArray(r)?r.some(l=>et(l)===s):Object.keys(r).some(l=>et(l)===s)}const po=e=>{const t=e.props["onUpdate:modelValue"]||!1;return ee(t)?r=>jr(t,r):t};function ku(e){e.target.composing=!0}function fo(e){const t=e.target;t.composing&&(t.composing=!1,t.dispatchEvent(new Event("input")))}const Lr=Symbol("_assign"),Rr=Symbol("_initialValue");function Rs(e,t,r){return t&&(e=e.trim()),r&&(e=dl(e)),e}const ll={created(e,{modifiers:{lazy:t,trim:r,number:s}},l){e.parentNode&&(e.type==="text"?e[Rr]=e.defaultValue.replace(/[\r\n]/g,""):e.type==="textarea"&&(e[Rr]=e.defaultValue.replace(/\r\n?/g,`
`))),e[Lr]=po(l);const o=s||l.props&&l.props.type==="number";zt(e,t?"change":"input",n=>{n.target.composing||e[Lr](Rs(e.value,r,o))}),(r||o)&&zt(e,"change",()=>{e.value=Rs(e.value,r,o)}),t||(zt(e,"compositionstart",ku),zt(e,"compositionend",fo),zt(e,"change",fo))},mounted(e,{value:t,modifiers:{trim:r,number:s}}){const l=t??"",o=e[Rr];delete e[Rr],o!==void 0&&(e.type==="text"||e.type==="textarea")&&e.value!==o?e[Lr](Rs(e.value,r,s)):e.value=l},beforeUpdate(e,{value:t,oldValue:r,modifiers:{lazy:s,trim:l,number:o}},n){if(e[Lr]=po(n),e.composing)return;const a=(o||e.type==="number")&&!/^0\d/.test(e.value)?dl(e.value):e.value,i=t??"";if(a===i)return;const d=e.getRootNode();(d instanceof Document||d instanceof ShadowRoot)&&d.activeElement===e&&e.type!=="range"&&(s&&t===r||l&&e.value.trim()===i)||(e.value=i)}},gu=["ctrl","shift","alt","meta"],bu={stop:e=>e.stopPropagation(),prevent:e=>e.preventDefault(),self:e=>e.target!==e.currentTarget,ctrl:e=>!e.ctrlKey,shift:e=>!e.shiftKey,alt:e=>!e.altKey,meta:e=>!e.metaKey,left:e=>"button"in e&&e.button!==0,middle:e=>"button"in e&&e.button!==1,right:e=>"button"in e&&e.button!==2,exact:(e,t)=>gu.some(r=>e[`${r}Key`]&&!t.includes(r))},We=(e,t)=>{if(!e)return e;const r=e._withMods||(e._withMods={}),s=t.join(".");return r[s]||(r[s]=(l,...o)=>{for(let n=0;n<t.length;n++){const a=bu[t[n]];if(a&&a(l,t))return}return e(l,...o)})},xu={esc:"escape",space:" ",up:"arrow-up",left:"arrow-left",right:"arrow-right",down:"arrow-down",delete:"backspace"},Ur=(e,t)=>{const r=e._withKeys||(e._withKeys={}),s=t.join(".");return r[s]||(r[s]=l=>{if(!("key"in l))return;const o=Ct(l.key);if(t.some(n=>n===o||xu[n]===o))return e(l)})},_u=De({patchProp:yu},Qi);let Is,mo=!1;function qu(){return Is=mo?Is:Vi(_u),mo=!0,Is}const Hu=(...e)=>{const t=qu().createApp(...e),{mount:r}=t;return t.mount=s=>{const l=$u(s);if(l)return r(l,!0,wu(l))},t};function wu(e){if(e instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&e instanceof MathMLElement)return"mathml"}function $u(e){return $e(e)?document.querySelector(e):e}const Cn="/VunoJS/assets/vuno-CrvRUn8u.svg",Vu=[{name:"HnButton",title:"按钮",group:"基础",platform:"Vue 端使用原生按钮，H5 与微信端使用 uni 按钮。均监听 click。",error:"保存中仍可重复点击时，绑定 loading，并在提交逻辑中加锁。",props:[{key:"label",required:!0,type:"string"},{key:"primary",required:!1,type:"boolean"},{key:"disabled",required:!1,type:"boolean"},{key:"loading",required:!1,type:"boolean"}],events:[{key:"click",required:!0,type:"[]"}],slots:[],code:`<template>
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
</style>`},{name:"HnStatistic",title:"统计数值",group:"数据展示",platform:"默认精度 0，趋势按百分数输入。",error:"请传有限数字。",props:[{key:"label",required:!0,type:"string"},{key:"value",required:!0,type:"number"},{key:"precision",required:!1,type:"number"},{key:"trend",required:!1,type:"number"},{key:"description",required:!1,type:"string"}],events:[],slots:[],code:`<template>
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
</style>`},{name:"HnProgress",title:"进度条",group:"数据展示",platform:"支持 circle，不传 value 表示忙碌。",error:"数值使用 0 至 100。",props:[{key:"value",required:!1,type:"number"},{key:"label",required:!0,type:"string"},{key:"circle",required:!1,type:"boolean"},{key:"threshold",required:!1,type:"number"}],events:[],slots:[],code:`<template>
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
</style>`},{name:"HnVirtualList",title:"虚拟列表",group:"数据展示",platform:"默认固定行高 44px，可通过 index 定位。",error:"不支持变高内容。",props:[{key:"items",required:!0,type:"{ key: string; label: string }[]"},{key:"height",required:!1,type:"number"},{key:"rowHeight",required:!1,type:"number"},{key:"index",required:!1,type:"number"},{key:"more",required:!1,type:"boolean"}],events:[{key:"more",required:!0,type:"[]"}],slots:["default"],code:`<template>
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
</style>`},{name:"HnTour",title:"引导",group:"反馈",platform:"target 为元素 ID，微信或缺少目标时显示步骤卡。",error:"不要将引导作为必经流程。",props:[{key:"modelValue",required:!0,type:"boolean"},{key:"steps",required:!0,type:"{ title: string; message: string; target?: string }[]"}],events:[{key:"update:modelValue",required:!0,type:"[open: boolean]"},{key:"finish",required:!0,type:"[complete: boolean]"}],slots:[],code:`<template>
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
</style>`},{name:"HnMenu",title:"菜单",group:"导航",platform:"默认纵向，group 分组可折叠。",error:"选中键由宿主控制。",props:[{key:"modelValue",required:!0,type:"string"},{key:"items",required:!0,type:"{ key: string; label: string; group?: string; disabled?: boolean }[]"},{key:"horizontal",required:!1,type:"boolean"},{key:"collapsed",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[key: string]"}],slots:[],code:`<template>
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
</style>`},{name:"HnTabs",title:"标签页",group:"导航",platform:"默认仅挂载当前项，keep 保留访问过的内容。",error:"不同组件实例提供唯一 id。",props:[{key:"modelValue",required:!0,type:"string"},{key:"items",required:!0,type:"{ key: string; label: string; closable?: boolean }[]"},{key:"keep",required:!1,type:"boolean"},{key:"id",required:!0,type:"string"}],events:[{key:"update:modelValue",required:!0,type:"[key: string]"},{key:"close",required:!0,type:"[key: string]"}],slots:["default"],code:`<template>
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
</style>`},{name:"HnBreadcrumb",title:"面包屑",group:"导航",platform:"默认超过五层折叠，末项为当前页。",error:"宿主监听 select 处理导航。",props:[{key:"items",required:!0,type:"string[]"},{key:"max",required:!1,type:"number"}],events:[{key:"select",required:!0,type:"[index: number]"}],slots:[],code:`<template>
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
</style>`},{name:"HnSwiper",title:"轮播",group:"移动端",platform:"默认手动切换，interval 毫秒开启播放。",error:"索引从 0 开始。",props:[{key:"items",required:!0,type:"string[]"},{key:"modelValue",required:!0,type:"number"},{key:"loop",required:!1,type:"boolean"},{key:"interval",required:!1,type:"number"}],events:[{key:"update:modelValue",required:!0,type:"[index: number]"}],slots:["default"],code:`<template>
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
</style>`},{name:"HnNoticeBar",title:"公告栏",group:"移动端",platform:"默认静态，开启滚动后可暂停。",error:"关键信息还需提供固定入口。",props:[{key:"message",required:!0,type:"string"},{key:"scroll",required:!1,type:"boolean"},{key:"closable",required:!1,type:"boolean"}],events:[{key:"close",required:!0,type:"[]"}],slots:[],code:`<template>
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
</style>`}],yo=[{name:"HnButton",title:"按钮",group:"基础",platform:"Vue 端使用原生按钮，H5 与微信端使用 uni 按钮。均监听 click。",error:"保存中仍可重复点击时，绑定 loading，并在提交逻辑中加锁。",props:[{key:"label",required:!0,type:"string"},{key:"primary",required:!1,type:"boolean"},{key:"disabled",required:!1,type:"boolean"},{key:"loading",required:!1,type:"boolean"}],events:[{key:"click",required:!0,type:"[]"}],slots:[],code:`<template>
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
</style>`},{name:"HnStatistic",title:"统计数值",group:"数据展示",platform:"默认精度 0，趋势按百分数输入。",error:"请传有限数字。",props:[{key:"label",required:!0,type:"string"},{key:"value",required:!0,type:"number"},{key:"precision",required:!1,type:"number"},{key:"trend",required:!1,type:"number"},{key:"description",required:!1,type:"string"}],events:[],slots:[],code:`<template>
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
</style>`},{name:"HnProgress",title:"进度条",group:"数据展示",platform:"支持 circle，不传 value 表示忙碌。",error:"数值使用 0 至 100。",props:[{key:"value",required:!1,type:"number"},{key:"label",required:!0,type:"string"},{key:"circle",required:!1,type:"boolean"},{key:"threshold",required:!1,type:"number"}],events:[],slots:[],code:`<template>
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
</style>`},{name:"HnVirtualList",title:"虚拟列表",group:"数据展示",platform:"默认固定行高 44px，可通过 index 定位。",error:"不支持变高内容。",props:[{key:"items",required:!0,type:"{ key: string; label: string }[]"},{key:"height",required:!1,type:"number"},{key:"rowHeight",required:!1,type:"number"},{key:"index",required:!1,type:"number"},{key:"more",required:!1,type:"boolean"}],events:[{key:"more",required:!0,type:"[]"}],slots:["default"],code:`<template>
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
</style>`},{name:"HnTour",title:"引导",group:"反馈",platform:"target 为元素 ID，微信或缺少目标时显示步骤卡。",error:"不要将引导作为必经流程。",props:[{key:"modelValue",required:!0,type:"boolean"},{key:"steps",required:!0,type:"{ title: string; message: string; target?: string }[]"}],events:[{key:"update:modelValue",required:!0,type:"[open: boolean]"},{key:"finish",required:!0,type:"[complete: boolean]"}],slots:[],code:`<template>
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
</style>`},{name:"HnMenu",title:"菜单",group:"导航",platform:"默认纵向，group 分组可折叠。",error:"选中键由宿主控制。",props:[{key:"modelValue",required:!0,type:"string"},{key:"items",required:!0,type:"{ key: string; label: string; group?: string; disabled?: boolean }[]"},{key:"horizontal",required:!1,type:"boolean"},{key:"collapsed",required:!1,type:"boolean"}],events:[{key:"update:modelValue",required:!0,type:"[key: string]"}],slots:[],code:`<template>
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
</style>`},{name:"HnTabs",title:"标签页",group:"导航",platform:"默认仅挂载当前项，keep 保留访问过的内容。",error:"不同组件实例提供唯一 id。",props:[{key:"modelValue",required:!0,type:"string"},{key:"items",required:!0,type:"{ key: string; label: string; closable?: boolean }[]"},{key:"keep",required:!1,type:"boolean"},{key:"id",required:!0,type:"string"}],events:[{key:"update:modelValue",required:!0,type:"[key: string]"},{key:"close",required:!0,type:"[key: string]"}],slots:["default"],code:`<template>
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
</style>`},{name:"HnBreadcrumb",title:"面包屑",group:"导航",platform:"默认超过五层折叠，末项为当前页。",error:"宿主监听 select 处理导航。",props:[{key:"items",required:!0,type:"string[]"},{key:"max",required:!1,type:"number"}],events:[{key:"select",required:!0,type:"[index: number]"}],slots:[],code:`<template>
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
</style>`},{name:"HnSwiper",title:"轮播",group:"移动端",platform:"默认手动切换，interval 毫秒开启播放。",error:"索引从 0 开始。",props:[{key:"items",required:!0,type:"string[]"},{key:"modelValue",required:!0,type:"number"},{key:"loop",required:!1,type:"boolean"},{key:"interval",required:!1,type:"number"}],events:[{key:"update:modelValue",required:!0,type:"[index: number]"}],slots:["default"],code:`<template>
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
</style>`},{name:"HnNoticeBar",title:"公告栏",group:"移动端",platform:"默认静态，开启滚动后可暂停。",error:"关键信息还需提供固定入口。",props:[{key:"message",required:!0,type:"string"},{key:"scroll",required:!1,type:"boolean"},{key:"closable",required:!1,type:"boolean"}],events:[{key:"close",required:!0,type:"[]"}],slots:[],code:`<template>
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
</style>`}],Te=e=>"/VunoJS/"+e.slice(1),Bt="1.0.0",ol="1.0.1-rc.3",os="https://github.com/2041996029/VunoJS",vo=os+"/releases/tag/v"+Bt,ns=[["/guide/","开发指南","快速开始"],["/components/","组件","组件总览"],["/design/","设计","设计与主题"],["/examples/","示例","页面模板"],["/changelog/","更新日志","更新日志"]],Qe=Vu.map((e,t)=>{if(yo[t].name!==e.name)throw Error(e.name);const r=e.name.slice(2).replace(/([a-z])([A-Z])/g,"$1-$2").toLowerCase();return{...e,url:"/components/"+r+"/",uni:yo[t].code}}),Pu=[...new Set(Qe.map(e=>e.group))],Tu=Object.fromEntries([["/","Vuno前端框架 - Vue 3 跨端 UI 组件库"],...ns.map(([e,,t])=>[e,t+" · Vuno JS"]),...Qe.map(e=>[e.url,e.title+" "+e.name+" · Vuno JS"])]),Sn=[["admin","管理后台","项目统计、团队分工、编辑与归档","panel"],["login","登录","验证码、表单校验与失败重试","key"],["dashboard","工作台","趋势、指标与明细联动","chart"],["detail","项目详情","状态、时间线与归档确认","list"],["settings","设置","偏好回填、保存和重置","slider"],["editor","编辑器","草稿恢复与封面预览","edit"]];function En(e,t){return(e.title+e.name+e.group+e.url+(e.keywords||"")).toLowerCase().includes(t.trim().toLowerCase())}const Cu={viewBox:"0 0 24 24",width:"20",height:"20",fill:"none",stroke:"currentColor","stroke-linejoin":"round","stroke-linecap":"round","stroke-width":"1.8","aria-hidden":"true"},Su={key:0,fill:"currentColor",stroke:"none",d:"M12 1a11 11 0 0 0-3.5 21.44c.55.1.75-.24.75-.53V20c-3.13.67-3.78-1.33-3.78-1.33-.5-1.3-1.24-1.65-1.24-1.65-1-.7.08-.69.08-.69 1.12.08 1.71 1.15 1.71 1.15.98 1.72 2.6 1.21 3.25.93.1-.74.39-1.22.71-1.5-2.5-.28-5.1-1.25-5.1-5.55 0-1.23.43-2.24 1.15-3.03-.11-.28-.5-1.43.11-3 0 0 .95-.31 3.1 1.15a10.7 10.7 0 0 1 5.62 0c2.15-1.46 3.09-1.15 3.09-1.15.62 1.57.23 2.72.12 3 .72.79 1.15 1.8 1.15 3.03 0 4.31-2.62 5.26-5.12 5.54.41.35.76 1.04.76 2.11v2.9c0 .3.2.64.77.53A11 11 0 0 0 12 1Z"},Eu=["d"],Ve={__name:"Icon",props:{name:String},setup(e){const t={search:"M16 16l5 5 M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0",moon:"M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z",sun:"M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0 M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5M20 4l-1.5 1.5M4 20l1.5-1.5M20 20l-1.5-1.5",arrow:"M4 12h16m-7-7 7 7-7 7",close:"M5 5l14 14M19 5 5 19",menu:"M3 5h18M3 12h18M3 19h18",grid:"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",copy:"M9 9h12v12H9zM15 6V3H3v12h3",code:"m7 6-6 6 6 6M17 6l6 6-6 6M14 3l-4 18",panel:"M2 4h20v16H2zM8 4v16",key:"M14 4a6 6 0 1 1-3 11l-6 6H2v-4l6-6a6 6 0 0 1 6-7 M16 8h.1",chart:"M4 20V9m8 11V3m8 17v-7",list:"M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5",slider:"M2 7h4m4 0h12M6 5h4v4H6zM2 17h12m4 0h4M14 15h4v4h-4z",edit:"M14 5l5 5M4 15 17 2l5 5L9 20l-6 1z",reset:"M3 4v6h6M3 10a9 9 0 1 1 2 8",phone:"M6 2h12v20H6zM11 19h2",desktop:"M2 3h20v14H2zM8 21h8m-4-4v4",next:"M9 5l7 7-7 7",check:"M4 12l5 5L20 6",external:"M8 5H4v15h15v-5M13 4h7v7M20 4 10 14"};return(r,s)=>(f(),y("svg",Cu,[e.name==="github"?(f(),y("path",Su)):(f(),y("path",{key:1,d:t[e.name]},null,8,Eu))]))}},Du=["disabled","aria-busy"],zr=L({__name:"HnButton",props:{label:{},primary:{type:Boolean},disabled:{type:Boolean},loading:{type:Boolean}},emits:["click"],setup(e,{emit:t}){const r=e,s=t;function l(){!r.disabled&&!r.loading&&s("click")}return(o,n)=>(f(),y("button",{class:Y(["hx-btn",{"hx-primary":o.primary}]),disabled:o.disabled||o.loading,"aria-busy":o.loading,onClick:l,type:"button"},x(o.loading?"处理中…":o.label),11,Du))}});function Tr(e,t){const r=S(!1);He(()=>e.resetKey,()=>{r.value=!1});const s=z(()=>{const n=(t==null?void 0:t())||e.error;if(n)return n;const a=e.modelValue,i=Array.isArray(a)?!a.length:typeof a=="string"?!a.trim():a==null;return e.required&&r.value&&!e.disabled&&i?e.label+"不能为空":""}),l=z(()=>[e.label,e.required&&"必填",s.value||e.hint].filter(Boolean).join("，"));function o(){e.disabled||(r.value=!0)}return{message:s,description:l,touch:o}}const $t=[];let js=null,Ir;function Mu(){var e,t;const r=document.documentElement,s=document.body,l=[];function o(m,v,g){const h=m.style.getPropertyValue(v),b=m.style.getPropertyPriority(v);l.push(()=>m.style.setProperty(v,h,b)),m.style.setProperty(v,g)}const n=r.clientWidth,a=getComputedStyle(r),i=a.overflowY==="auto"||a.overflowY==="scroll";innerWidth>n&&!((e=a.scrollbarGutter)!=null&&e.includes("stable"))&&o(r,"scrollbar-gutter","stable");const d=s.clientWidth,u=parseFloat(getComputedStyle(s).width);i&&o(r,"overflow-y","hidden"),o(s,"overflow-x","hidden"),o(s,"overflow-y","hidden"),i&&s.clientWidth>d&&!((t=getComputedStyle(s).scrollbarGutter)!=null&&t.includes("stable"))&&o(s,"scrollbar-gutter","stable"),s.clientWidth>d&&parseFloat(getComputedStyle(s).width)>u&&o(s,"max-width","calc(100% - "+(r.clientWidth-u)+"px)");const c=s.clientWidth-d;if(c>0){const m=parseFloat(getComputedStyle(s).paddingInlineEnd)||0;o(s,"padding-inline-end",m+c+"px")}return()=>l.reverse().forEach(m=>m())}function Au(e,t,r){var s;const l=r&&typeof r=="object"&&"$el"in r?r.$el:r;if(!(l instanceof HTMLElement))return()=>{};const o=l,n=((s=o.closest(".hx-field"))==null?void 0:s.querySelector(".hx-trigger"))||(document.activeElement instanceof HTMLElement?document.activeElement:null);$t.length||(Ir=Mu(),js=n),$t.push(o);function a(){if(!n||e==="dialog"||e==="loading"||(o.style.removeProperty("left"),o.style.removeProperty("top"),o.style.removeProperty("width"),innerWidth<760))return;const m=n.getBoundingClientRect();e==="select"&&(o.style.width=m.width+"px"),o.style.left=Math.max(8,Math.min(m.left,innerWidth-o.offsetWidth-8))+"px";const v=m.bottom+6+o.offsetHeight<=innerHeight?m.bottom+6:m.top-o.offsetHeight-6;o.style.top=Math.max(8,Math.min(v,innerHeight-o.offsetHeight-8))+"px"}a(),window.addEventListener("resize",a);function i(){const m=[...o.querySelectorAll("button,uni-button,input,textarea,select,a[href],[tabindex]")].filter(v=>!v.matches(":disabled,[disabled],[tabindex='-1']")&&v.getClientRects().length);for(const v of m)v.tagName==="UNI-BUTTON"&&v.tabIndex<0&&(v.tabIndex=0);return m}function d(m){var v,g,h,b,H;if($t.at(-1)!==o||m.defaultPrevented||m.isComposing)return;const $=i(),q=$.findIndex(V=>V===document.activeElement);if(m.key==="Escape"){m.preventDefault(),t();return}if(!$.length){m.key==="Tab"&&m.preventDefault();return}if(m.key==="Tab"){m.preventDefault();const V=q<0?m.shiftKey?$.length-1:0:q+(m.shiftKey?-1:1);$[(V+$.length)%$.length].focus()}if((v=$[q])!=null&&v.matches("input,textarea")){e==="select"&&m.key==="ArrowDown"&&(m.preventDefault(),(g=$.find(V=>V.classList.contains("hx-option")))==null||g.focus());return}if(e!=="dialog"&&["ArrowDown","ArrowUp","ArrowLeft","ArrowRight"].includes(m.key)){m.preventDefault();const V=e==="date"&&((h=$[q])!=null&&h.classList.contains("hx-day"))?7:1,P={ArrowDown:V,ArrowUp:-V,ArrowLeft:-1,ArrowRight:1}[m.key]||0;(b=$[q+P])==null||b.focus()}((H=$[q])==null?void 0:H.tagName)==="UNI-BUTTON"&&["Enter"," "].includes(m.key)&&(m.preventDefault(),$[q].click())}const u=i();return(innerWidth>=760&&o.querySelector(".hx-search input,input.hx-search")||u.find(m=>m.classList.contains("hx-selected"))||u[0]||o).focus({preventScroll:!0}),document.addEventListener("keydown",d),()=>{document.removeEventListener("keydown",d),window.removeEventListener("resize",a);const m=$t.indexOf(o);if(m<0)return;$t.splice(m,1);const v=$t.length?n:js;$t.length||(Ir==null||Ir(),Ir=void 0,js=null),m===$t.length&&(v!=null&&v.isConnected)&&v.focus({preventScroll:!0})}}function ho(e,t,r){return Au(e,t,r)}function ot(e){return"detail"in e&&typeof e.detail=="object"&&e.detail?e.detail.value:"target"in e?e.target.value:""}const Bu={class:"hx-field"},Lu={class:"hx-label"},Ru={key:0,class:"hx-required","aria-hidden":"true"},Iu=["aria-label","aria-invalid","value","placeholder","disabled","maxlength"],ju={key:0,class:"hx-error",role:"alert"},Ou={key:1,class:"hx-hint"},Fu=p("span",{class:"hx-hint","aria-hidden":"true"}," ",-1),Bh=L({__name:"HnInput",props:{label:{},modelValue:{},disabled:{type:Boolean},required:{type:Boolean},resetKey:{},error:{},hint:{},placeholder:{},limit:{default:64}},emits:["update:modelValue"],setup(e,{emit:t}){const r=e,s=t,{message:l,description:o,touch:n}=Tr(r);function a(i){r.disabled||s("update:modelValue",ot(i))}return(i,d)=>(f(),y("div",Bu,[p("span",Lu,[Q(x(i.label),1),i.required?(f(),y("span",Ru," *")):D("v-if",!0)]),p("input",{class:Y(["hx-control",{"hx-invalid":w(l)}]),"aria-label":w(o),"aria-invalid":!!w(l),value:i.modelValue,placeholder:i.placeholder,disabled:i.disabled,maxlength:i.limit,onInput:a,onBlur:d[0]||(d[0]=(...u)=>w(n)&&w(n)(...u))},null,42,Iu),w(l)?(f(),y("span",ju,x(w(l)),1)):i.hint?(f(),y("span",Ou,x(i.hint),1)):i.required&&!i.disabled?(f(),y(F,{key:2},[D(" 失焦与下一控件的按下、松开可能交错，预留必填校验行避免点击目标位移。 "),Fu],2112)):D("v-if",!0)]))}});function bs(e,t,r){const s=S(null);let l;return wt(()=>{t()&&!l&&(l=ho(e,r,s.value))}),He(t,o=>{l==null||l(),l=o?ho(e,r,s.value):void 0},{flush:"post"}),lt(()=>l==null?void 0:l()),s}function lr(e,t,r){let s=!1;function l(){!e()||s||r!=null&&r()||(s=!0,Vr(()=>{s=!1}),t())}return{pane:bs("dialog",e,l),dismiss:l}}const Nu={class:"hx-field"},Uu={class:"hx-label"},zu={key:0,class:"hx-required","aria-hidden":"true"},Ku=["aria-label","aria-invalid","aria-expanded","disabled"],Wu={class:"hx-value"},Gu=p("span",{class:"hx-chevron","aria-hidden":"true"},null,-1),Yu={key:0,class:"hx-error",role:"alert"},Ju={key:1,class:"hx-hint"},Zu=["aria-label"],Xu={class:"hx-label"},Qu=["aria-label","value"],ed=["aria-pressed","onClick"],td={key:0},rd={key:1,class:"hx-label hx-no-results",role:"status"},sd=L({__name:"HnSelect",props:{label:{},modelValue:{},multiple:{type:Boolean},options:{},disabled:{type:Boolean},required:{type:Boolean},resetKey:{},error:{},hint:{},searchable:{type:Boolean}},emits:["update:modelValue"],setup(e,{emit:t}){const r=e,s=t,{message:l,description:o,touch:n}=Tr(r),a=S(!1),i=S(""),d=z(()=>{const b=i.value.trim().toLowerCase();return b&&r.searchable?r.options.filter(H=>H.toLowerCase().includes(b)):r.options});function u(b){i.value=ot(b)}function c(){a.value&&n(),i.value="",a.value=!1}He(()=>r.disabled,c);const m=bs("select",()=>a.value,c),v=z(()=>Array.isArray(r.modelValue)?r.modelValue.join("、"):r.modelValue);function g(b){return r.multiple&&Array.isArray(r.modelValue)?r.modelValue.includes(b):r.modelValue===b}function h(b){if(r.multiple&&!r.disabled){const H=Array.isArray(r.modelValue)?r.modelValue:[];s("update:modelValue",H.includes(b)?H.filter($=>$!==b):[...H,b]);return}r.disabled||s("update:modelValue",b),c()}return(b,H)=>(f(),y("div",Nu,[p("span",Uu,[Q(x(b.label),1),b.required?(f(),y("span",zu," *")):D("v-if",!0)]),p("button",{class:Y(["hx-control hx-trigger",{"hx-invalid":w(l)}]),"aria-label":w(o)+" "+b.modelValue,"aria-invalid":!!w(l),"aria-expanded":a.value,disabled:b.disabled,onClick:H[0]||(H[0]=$=>a.value=!a.value),type:"button"},[p("span",Wu,x(v.value||"请选择"),1),Gu],10,Ku),w(l)?(f(),y("span",Yu,x(w(l)),1)):b.hint?(f(),y("span",Ju,x(b.hint),1)):D("v-if",!0),a.value?(f(),y("div",{key:2,class:"hx-shade hx-drop",onClick:c},[p("div",{ref_key:"pane",ref:m,class:"hx-pane hx-select-pane",role:"dialog","aria-label":b.label,onClick:H[1]||(H[1]=We(()=>{},["stop"]))},[p("span",Xu,x(b.label),1),b.searchable?(f(),y("input",{key:0,class:"hx-control hx-search","aria-label":"搜索"+b.label,placeholder:"搜索选项",value:i.value,onInput:u},null,40,Qu)):D("v-if",!0),(f(!0),y(F,null,K(d.value,$=>(f(),y("button",{key:$,class:Y(["hx-option",{"hx-selected":g($)}]),"aria-pressed":g($),onClick:q=>h($),type:"button"},[p("span",null,x($),1),g($)?(f(),y("span",td,"✓")):D("v-if",!0)],10,ed))),128)),d.value.length?D("v-if",!0):(f(),y("span",rd,x(b.options.length?"没有匹配的选项":"暂无选项"),1)),p("button",{class:"hx-btn hx-cancel",onClick:c,type:"button"},x(b.multiple?"完成":"取消"),1)],8,Zu)])):D("v-if",!0)]))}}),xs=e=>e.toISOString().slice(0,10);function as(){const e=new Date;return xs(new Date(Date.UTC(e.getFullYear(),e.getMonth(),e.getDate())))}function Kr(e){const t=new Date(e+"T00:00:00Z");return/^\d{4}-\d\d-\d\d$/.test(e)&&Number.isFinite(+t)&&xs(t)===e}function Dn(e,t){return xs(new Date(Date.UTC(+e.slice(0,4),+e.slice(5,7)-1+t,1))).slice(0,7)}function Mn(e,t,r){const s=+e.slice(5,7)-1,l=+e.slice(0,4),o=(new Date(Date.UTC(l,s,1)).getUTCDay()+6)%7;return Array.from({length:42},(n,a)=>{const i=new Date(Date.UTC(l,s,a-o+1)),d=xs(i);return{value:d,day:i.getUTCDate(),outside:!d.startsWith(e),disabled:d<t||d>r}})}const ld={class:"hx-field"},od={class:"hx-label"},nd={key:0,class:"hx-required","aria-hidden":"true"},ad=["disabled","aria-label","aria-invalid","aria-expanded"],id={class:"hx-value"},ud=p("span",{class:"hx-calendar-icon"},null,-1),dd={key:0,class:"hx-error",role:"alert"},cd={key:1,class:"hx-hint"},pd=["aria-label"],fd={class:"hx-line"},md=["disabled"],yd=p("span",{class:"hx-chevron","aria-hidden":"true"},null,-1),vd=[yd],hd={class:"hx-heading"},kd=["disabled"],gd=p("span",{class:"hx-chevron","aria-hidden":"true"},null,-1),bd=[gd],xd={class:"hx-week"},_d={class:"hx-days"},qd=["disabled","aria-label","aria-pressed","onClick"],Hd={class:"hx-label hx-draft"},wd={class:"hx-actions"},$d=["disabled"],Vd=L({__name:"HnDatePicker",props:{modelValue:{},label:{},range:{type:Boolean},disabled:{type:Boolean},required:{type:Boolean},resetKey:{},error:{},hint:{},min:{default:"1900-01-01"},max:{default:"2100-12-31"}},emits:["update:modelValue"],setup(e,{emit:t}){const r=e,s=t,l=["一","二","三","四","五","六","日"],o=S(!1),n=S(as().slice(0,7)),a=S([]),i=z(()=>!Kr(r.min)||!Kr(r.max)||r.min>r.max||r.min<"1900-01-01"||r.max>"2100-12-31"),d=z(()=>Mn(n.value,r.min,r.max)),u=z(()=>Array.isArray(r.modelValue)?r.modelValue:[r.modelValue]),c=z(()=>u.value.join(" 至 ")||"选择日期"),m=A=>Kr(A)&&A>=r.min&&A<=r.max,{message:v,description:g,touch:h}=Tr(r,()=>{if(i.value)return"日期边界无效";const A=r.modelValue;return A===""||!u.value.length?"":!!r.range!==Array.isArray(A)||u.value.length!==(r.range?2:1)||!u.value.every(m)?"日期格式无效或超出范围":r.range&&u.value[0]>u.value[1]?"开始日期不能晚于结束日期":""});function b(){o.value&&h(),o.value=!1}const H=bs("date",()=>o.value,b);He(()=>[r.modelValue,r.disabled,r.min,r.max,r.range],b);function $(){if(r.disabled||i.value)return;const A=as();a.value=u.value.length===(r.range?2:1)&&u.value.every(m)?[...u.value].sort():[],n.value=(a.value[0]||(A<r.min?r.min:A>r.max?r.max:A)).slice(0,7),o.value=!0}function q(A){n.value=Dn(n.value,A)}function V(A){m(A)&&(a.value=r.range&&a.value.length===1?[a.value[0],A].sort():[A])}function P(A){r.disabled||!A.every(m)||r.range&&A.length===1||(b(),s("update:modelValue",r.range?[...A]:A[0]||""))}return(A,W)=>(f(),y("div",ld,[p("span",od,[Q(x(A.label),1),A.required?(f(),y("span",nd," *")):D("v-if",!0)]),p("button",{class:Y(["hx-control hx-trigger",{"hx-invalid":w(v)}]),disabled:A.disabled||i.value,"aria-label":w(g)+" "+c.value,"aria-invalid":!!w(v),"aria-expanded":o.value,onClick:$,type:"button"},[p("span",id,x(c.value),1),ud],10,ad),w(v)?(f(),y("span",dd,x(w(v)),1)):A.hint?(f(),y("span",cd,x(A.hint),1)):D("v-if",!0),o.value?(f(),y("div",{key:2,class:"hx-shade hx-drop",onClick:b},[p("div",{ref_key:"pane",ref:H,class:"hx-pane hx-date-pane",role:"dialog","aria-label":A.label,onClick:W[4]||(W[4]=We(()=>{},["stop"]))},[p("div",fd,[p("button",{class:"hx-nav hx-prev",disabled:n.value<=A.min.slice(0,7),"aria-label":"上个月",onClick:W[0]||(W[0]=U=>q(-1)),type:"button"},vd,8,md),p("span",hd,x(n.value),1),p("button",{class:"hx-nav hx-next",disabled:n.value>=A.max.slice(0,7),"aria-label":"下个月",onClick:W[1]||(W[1]=U=>q(1)),type:"button"},bd,8,kd)]),p("div",xd,[(f(),y(F,null,K(l,U=>p("span",{key:U},x(U),1)),64))]),p("div",_d,[(f(!0),y(F,null,K(d.value,U=>(f(),y("button",{key:U.value,class:Y(["hx-day",{"hx-muted":U.outside,"hx-selected":a.value.includes(U.value),"hx-between":a.value[0]<U.value&&U.value<a.value[1]}]),disabled:U.disabled,"aria-label":U.value,"aria-pressed":a.value.includes(U.value),onClick:se=>V(U.value),type:"button"},x(U.day),11,qd))),128))]),p("span",Hd,x(a.value.join(" 至 ")||"请选择日期")+x(A.range&&a.value.length===1?" 至 …":""),1),p("div",wd,[p("button",{class:"hx-btn hx-clear",onClick:W[2]||(W[2]=U=>P([])),type:"button"},"清空"),p("button",{class:"hx-btn hx-cancel",onClick:b,type:"button"},"取消"),p("button",{class:"hx-btn hx-primary hx-confirm",disabled:a.value.length!==(A.range?2:1),onClick:W[3]||(W[3]=U=>P(a.value)),type:"button"}," 确定 ",8,$d)])],8,pd)])):D("v-if",!0)]))}}),Pd=["aria-label"],Td={class:"hx-heading"},Cd={key:0,class:"hx-actions"},Sd=["disabled"],Ed=["disabled"],Lh=L({__name:"HnDialog",props:{modelValue:{type:Boolean},title:{},confirmDisabled:{type:Boolean},customActions:{type:Boolean},locked:{type:Boolean}},emits:["update:modelValue","confirm","cancel"],setup(e,{emit:t}){const r=e,s=t,{pane:l,dismiss:o}=lr(()=>r.modelValue,()=>n(!1),()=>!!r.locked);function n(a){!r.modelValue||r.locked||a&&r.confirmDisabled||(s("update:modelValue",!1),s(a?"confirm":"cancel"))}return(a,i)=>a.modelValue?(f(),y("div",{key:0,class:"hx-shade hx-modal",onClick:i[3]||(i[3]=(...d)=>w(o)&&w(o)(...d))},[p("div",{ref_key:"pane",ref:l,class:"hx-pane hx-dialog-pane",role:"dialog","aria-modal":"true","aria-label":a.title,onClick:i[2]||(i[2]=We(()=>{},["stop"]))},[p("span",Td,x(a.title),1),p("div",{class:Y(["hx-message",{"hx-custom-actions":a.customActions}])},[ae(a.$slots,"default")],2),a.customActions?D("v-if",!0):(f(),y("div",Cd,[p("button",{class:"hx-btn hx-cancel",disabled:a.locked,onClick:i[0]||(i[0]=(...d)=>w(o)&&w(o)(...d)),type:"button"},"取消",8,Sd),p("button",{class:"hx-btn hx-primary hx-confirm",disabled:a.confirmDisabled||a.locked,onClick:i[1]||(i[1]=d=>n(!0)),type:"button"}," 确认 ",8,Ed)]))],8,Pd)])):D("v-if",!0)}}),Dd=["aria-label"],Md={class:"hx-tr hx-head",role:"row"},Ad={key:0,class:"hx-pick-cell",role:"columnheader"},Bd=p("span",{class:"hx-td",role:"columnheader"},"操作",-1),Ld={key:0,class:"hx-td hx-pick-cell",role:"cell"},Rd=p("span",{class:"hx-mobile-label"},"选择",-1),Id=["aria-label","aria-checked","onClick"],jd=p("span",{class:"hx-mark","aria-hidden":"true"},null,-1),Od=[jd],Fd={class:"hx-mobile-label"},Nd={class:"hx-td",role:"cell"},Ud=["aria-label","onClick"],zd={key:0,class:"hx-empty"},Kd=L({__name:"HnTable",props:{selectable:{type:Boolean},checkedIds:{},label:{},columns:{},rows:{}},emits:["select","update:checkedIds"],setup(e,{emit:t}){const r=e,s=t;function l(n){var a;return((a=r.checkedIds)==null?void 0:a.includes(n))??!1}function o(n){if(!r.selectable)return;const a=r.checkedIds||[];s("update:checkedIds",l(n)?a.filter(i=>i!==n):[...a,n])}return(n,a)=>(f(),y("div",{class:"hx-table",role:"table","aria-label":n.label},[p("div",Md,[n.selectable?(f(),y("span",Ad,"选择")):D("v-if",!0),(f(!0),y(F,null,K(n.columns,i=>(f(),y("span",{key:i.key,class:"hx-td",role:"columnheader"},x(i.label),1))),128)),Bd]),(f(!0),y(F,null,K(n.rows,i=>(f(),y("div",{key:i.id,class:Y(["hx-tr",{"hx-picked":n.selectable&&l(i.id)}]),role:"row"},[n.selectable?(f(),y("div",Ld,[Rd,p("button",{class:Y(["hx-btn hx-pick",{"hx-checked":l(i.id)}]),role:"checkbox","aria-label":"选择 "+i.id,"aria-checked":l(i.id),onClick:d=>o(i.id),type:"button"},Od,10,Id)])):D("v-if",!0),(f(!0),y(F,null,K(n.columns,d=>(f(),y("div",{key:d.key,class:"hx-td",role:"cell"},[p("span",Fd,x(d.label),1),p("span",null,x(i[d.key]),1)]))),128)),p("div",Nd,[p("button",{class:"hx-link","aria-label":"查看 "+i.id,onClick:d=>n.$emit("select",i.id),type:"button"}," 查看详情 ",8,Ud)])],2))),128)),n.rows.length?D("v-if",!0):(f(),y("div",zd,"没有匹配的项目"))],8,Dd))}});function Hr(e){return Number.isSafeInteger(e)&&e>0?e:1}function Wd(e,t){return Math.ceil(Hr(e)/Hr(t))}function Gd(e,t){return Math.min(Hr(e),t)}const Yd={class:"hx-pagination",role:"group","aria-label":"分页"},Jd={key:0,class:"hx-page-group"},Zd=p("span",null,"每页",-1),Xd=["aria-label","aria-pressed","disabled","onClick"],Qd=p("span",null,"条",-1),ec={class:"hx-page-group"},tc=["disabled"],rc=p("span",{class:"hx-chevron","aria-hidden":"true"},null,-1),sc=[rc],lc={class:"hx-page-count","aria-live":"polite"},oc=["disabled"],nc=p("span",{class:"hx-chevron","aria-hidden":"true"},null,-1),ac=[nc],ic=L({__name:"HnPagination",props:{modelValue:{},total:{},pageSize:{},sizes:{},disabled:{type:Boolean}},emits:["update:modelValue","update:pageSize"],setup(e,{emit:t}){const r=e,s=t,l=z(()=>Hr(r.pageSize)),o=z(()=>[...new Set((r.sizes||[]).filter(u=>Hr(u)===u))]),n=z(()=>Wd(r.total,l.value)),a=z(()=>Gd(r.modelValue,n.value));function i(u){const c=a.value+u;!r.disabled&&c>=1&&c<=n.value&&s("update:modelValue",c)}function d(u){r.disabled||u===l.value||(s("update:pageSize",u),s("update:modelValue",1))}return(u,c)=>(f(),y("div",Yd,[o.value.length?(f(),y("div",Jd,[Zd,(f(!0),y(F,null,K(o.value,m=>(f(),y("button",{key:m,class:Y(["hx-btn hx-size",{"hx-current":l.value===m}]),"aria-label":"每页 "+m+" 条","aria-pressed":l.value===m,disabled:u.disabled,onClick:v=>d(m),type:"button"},x(m),11,Xd))),128)),Qd])):D("v-if",!0),p("div",ec,[p("button",{class:"hx-nav hx-page-prev","aria-label":"上一页",disabled:u.disabled||a.value<=1,onClick:c[0]||(c[0]=m=>i(-1)),type:"button"},sc,8,tc),p("span",lc,"第 "+x(a.value)+" 页，共 "+x(n.value)+" 页",1),p("button",{class:"hx-nav hx-page-next","aria-label":"下一页",disabled:u.disabled||a.value>=n.value,onClick:c[1]||(c[1]=m=>i(1)),type:"button"},ac,8,oc)])]))}}),uc=["role"],Rh=L({__name:"HnEmpty",props:{label:{},action:{},error:{type:Boolean}},emits:["action"],setup(e){return(t,r)=>(f(),y("div",{class:"hx-empty",role:t.error?"alert":"status"},[p("div",{class:Y({"hx-error":t.error})},x(t.label),3),t.action?(f(),y("button",{key:0,class:"hx-btn hx-recover",onClick:r[0]||(r[0]=s=>t.$emit("action")),type:"button"},x(t.action),1)):D("v-if",!0)],8,uc))}}),dc=["aria-label"],Ih=L({__name:"HnSkeleton",props:{rows:{},label:{}},setup(e){const t=e,r=z(()=>t.rows&&Number.isSafeInteger(t.rows)&&t.rows>0?Math.min(t.rows,20):3);return(s,l)=>(f(),y("div",{class:"hx-skeleton",role:"status","aria-busy":"true","aria-label":s.label||"加载中"},[(f(!0),y(F,null,K(r.value,o=>(f(),y("div",{key:o,class:"hx-placeholder","aria-hidden":"true"}))),128))],8,dc))}}),jh=L({__name:"HnTag",props:{label:{},kind:{}},setup(e){return(t,r)=>(f(),y("span",{class:Y(["hx-tag",{"hx-tag-success":t.kind==="success","hx-tag-error":t.kind==="error"}])},x(t.label),3))}}),cc=["aria-label","aria-busy"],pc={class:"hx-actions hx-form-actions"},fc=["disabled"],mc=["disabled"],yc=["disabled"],Oh=L({__name:"HnForm",props:{label:{},busy:{type:Boolean},invalid:{type:Boolean},cancelable:{type:Boolean},submitLabel:{}},emits:["reset","cancel","submit"],setup(e,{emit:t}){const r=e,s=t;let l=!1;function o(n){r.busy||l||(n==="reset"?s("reset"):n==="cancel"?s("cancel"):r.invalid||(l=!0,Vr(()=>{l=!1}),s("submit")))}return(n,a)=>(f(),y("div",{class:"hx-form",role:"form","aria-label":n.label,"aria-busy":n.busy},[ae(n.$slots,"default"),p("div",pc,[p("button",{class:"hx-btn hx-reset",disabled:n.busy,onClick:a[0]||(a[0]=i=>o("reset")),type:"button"},"重置",8,fc),n.cancelable?(f(),y("button",{key:0,class:"hx-btn hx-cancel",disabled:n.busy,onClick:a[1]||(a[1]=i=>o("cancel")),type:"button"}," 取消 ",8,mc)):D("v-if",!0),p("button",{class:"hx-btn hx-primary hx-confirm",disabled:n.busy||n.invalid,onClick:a[2]||(a[2]=i=>o("submit")),type:"button"},x(n.busy?"处理中…":n.submitLabel||"确认"),9,yc)])],8,cc))}}),vc=["aria-label"],hc={class:"hx-label"},kc={key:0,class:"hx-required","aria-hidden":"true"},gc={class:"hx-options"},bc=["aria-checked","disabled","onClick"],xc={class:"hx-mark","aria-hidden":"true"},_c={key:0,class:"hx-error",role:"alert"},qc={key:1,class:"hx-hint"},Fh=L({__name:"HnCheckbox",props:{label:{},modelValue:{},options:{},disabledOptions:{},disabled:{type:Boolean},required:{type:Boolean},resetKey:{},error:{},hint:{}},emits:["update:modelValue"],setup(e,{emit:t}){const r=e,s=t,{message:l,description:o,touch:n}=Tr(r),a=u=>r.modelValue.includes(u),i=u=>{var c;return!!r.disabled||!!((c=r.disabledOptions)!=null&&c.includes(u))};function d(u){i(u)||!r.options.includes(u)||(n(),s("update:modelValue",a(u)?r.modelValue.filter(c=>c!==u):[...r.modelValue,u]))}return(u,c)=>(f(),y("div",{class:"hx-field",role:"group","aria-label":w(o)},[p("span",hc,[Q(x(u.label),1),u.required?(f(),y("span",kc," *")):D("v-if",!0)]),p("div",gc,[(f(!0),y(F,null,K(u.options,m=>(f(),y("button",{key:m,class:Y(["hx-choice hx-checkbox",{"hx-checked":a(m)}]),role:"checkbox","aria-checked":a(m),disabled:i(m),onClick:v=>d(m),type:"button"},[p("span",xc,x(a(m)?"✓":""),1),p("span",null,x(m),1)],10,bc))),128))]),w(l)?(f(),y("span",_c,x(w(l)),1)):u.hint?(f(),y("span",qc,x(u.hint),1)):D("v-if",!0)],8,vc))}}),Hc=["aria-label"],wc={class:"hx-label"},$c={key:0,class:"hx-required","aria-hidden":"true"},Vc={class:"hx-options"},Pc=["aria-checked","disabled","onClick"],Tc=p("span",{class:"hx-mark","aria-hidden":"true"},null,-1),Cc={key:0,class:"hx-error",role:"alert"},Sc={key:1,class:"hx-hint"},Nh=L({__name:"HnRadio",props:{label:{},modelValue:{},options:{},disabledOptions:{},disabled:{type:Boolean},required:{type:Boolean},resetKey:{},error:{},hint:{}},emits:["update:modelValue"],setup(e,{emit:t}){const r=e,s=t,{message:l,description:o,touch:n}=Tr(r),a=u=>r.modelValue===u,i=u=>{var c;return!!r.disabled||!!((c=r.disabledOptions)!=null&&c.includes(u))};function d(u){i(u)||!r.options.includes(u)||a(u)||(n(),s("update:modelValue",u))}return(u,c)=>(f(),y("div",{class:"hx-field",role:"radiogroup","aria-label":w(o)},[p("span",wc,[Q(x(u.label),1),u.required?(f(),y("span",$c," *")):D("v-if",!0)]),p("div",Vc,[(f(!0),y(F,null,K(u.options,m=>(f(),y("button",{key:m,class:Y(["hx-choice hx-radio",{"hx-checked":a(m)}]),role:"radio","aria-checked":a(m),disabled:i(m),onClick:v=>d(m),type:"button"},[Tc,p("span",null,x(m),1)],10,Pc))),128))]),w(l)?(f(),y("span",Cc,x(w(l)),1)):u.hint?(f(),y("span",Sc,x(u.hint),1)):D("v-if",!0)],8,Hc))}}),Ec={class:"hx-line hx-switch-row"},Dc={class:"hx-label"},Mc=["aria-label","aria-checked","disabled"],Ac=p("div",{class:"hx-track"},[p("div",{class:"hx-thumb"})],-1),Bc=[Ac],Lc=L({__name:"HnSwitch",props:{label:{},modelValue:{type:Boolean},disabled:{type:Boolean}},emits:["update:modelValue"],setup(e,{emit:t}){const r=e,s=t;function l(){r.disabled||s("update:modelValue",!r.modelValue)}return(o,n)=>(f(),y("div",Ec,[p("span",Dc,x(o.label),1),p("button",{role:"switch",class:Y(["hx-switch",{"hx-on":o.modelValue}]),"aria-label":o.label,"aria-checked":o.modelValue,disabled:o.disabled,onClick:l,type:"button"},Bc,10,Mc)]))}}),Rc=["aria-label"],Ic={class:"hx-heading"},jc={class:"hx-popup-body"},An=L({__name:"HnPopup",props:{modelValue:{type:Boolean},title:{},position:{},cancelLabel:{}},emits:["update:modelValue","cancel"],setup(e,{emit:t}){const r=e,s=t,{pane:l,dismiss:o}=lr(()=>r.modelValue,()=>{s("update:modelValue",!1),s("cancel")});return(n,a)=>n.modelValue?(f(),y("div",{key:0,class:Y(["hx-shade hx-popup",{"hx-bottom":n.position==="bottom"}]),onClick:a[2]||(a[2]=(...i)=>w(o)&&w(o)(...i))},[p("div",{ref_key:"pane",ref:l,class:"hx-pane hx-popup-pane",role:"dialog","aria-modal":"true","aria-label":n.title,onClick:a[1]||(a[1]=We(()=>{},["stop"]))},[p("span",Ic,x(n.title),1),p("div",jc,[ae(n.$slots,"default")]),p("button",{class:"hx-btn hx-popup-cancel",onClick:a[0]||(a[0]=(...i)=>w(o)&&w(o)(...i)),type:"button"},x(n.cancelLabel||"取消"),1)],8,Rc)],2)):D("v-if",!0)}}),Oc={class:"hx-loading-content"},Fc=p("div",{class:"hx-spinner","aria-hidden":"true"},null,-1),Uh=L({__name:"HnLoading",props:{active:{type:Boolean},label:{},mask:{type:Boolean}},setup(e){const t=e,r=bs("loading",()=>t.active&&!!t.mask,()=>{});return(s,l)=>s.active?(f(),y("div",{key:0,ref_key:"pane",ref:r,class:Y(["hx-loading",{"hx-loading-mask":s.mask}]),role:"status","aria-live":"polite",tabindex:"-1",onClick:l[0]||(l[0]=We(()=>{},["stop"]))},[p("div",Oc,[Fc,p("span",null,x(s.label||"加载中…"),1)])],2)):D("v-if",!0)}}),Nc=["role"],Uc={class:"hx-toast-symbol","aria-hidden":"true"},zc={class:"hx-toast-text"},zh=L({__name:"HnToast",props:{modelValue:{},kind:{},duration:{}},emits:["update:modelValue"],setup(e,{emit:t}){const r=e,s=t;return He(()=>[r.modelValue,r.kind,r.duration],(l,o,n)=>{if(!r.modelValue||r.duration===0)return;const a=r.duration&&r.duration>0&&Number.isFinite(r.duration)?r.duration:2400,i=setTimeout(()=>s("update:modelValue",""),a);n(()=>clearTimeout(i))},{immediate:!0}),(l,o)=>l.modelValue?(f(),y("div",{key:0,class:Y(["hx-toast",{"hx-toast-error":l.kind==="error","hx-toast-success":l.kind==="success"}]),role:l.kind==="error"?"alert":"status"},[p("span",Uc,x(l.kind==="error"?"!":l.kind==="success"?"✓":"i"),1),p("span",zc,x(l.modelValue),1)],10,Nc)):D("v-if",!0)}});function Bn(e,t){return e.filter(r=>!r.when||t[r.when.field]===r.when.equals)}function Ln(e,t){return Object.fromEntries(Bn(e,t).map(r=>{var s;const l=t[r.key]||"";return[r.key,r.required&&!l.trim()?r.label+"不能为空":((s=r.validate)==null?void 0:s.call(r,l))||""]}))}function Kc(e,t,r=!1){return r?t.some(s=>e.includes(s)):t.every(s=>e.includes(s))}function or(){let e,t=!1;function r(){e==null||e()}Po()&&To(()=>{t=!0,r()});function s(l,o=1e4){return r(),t?Promise.resolve({status:"cancelled"}):new Promise(n=>{let a=!1,i;const d=setTimeout(()=>u({status:"timeout"}),o);function u(c){if(!a){if(a=!0,e=void 0,clearTimeout(d),c.status==="timeout"||c.status==="cancelled")try{i==null||i()}catch(m){n({status:"failure",error:m});return}n(c)}}e=()=>u({status:"cancelled"});try{l(c=>{i=c}).then(c=>u({status:"success",value:c}),c=>u({status:"failure",error:c}))}catch(c){u({status:"failure",error:c})}})}return{run:s,cancel:r}}function ur(e){const t={...e};for(const r of Object.keys(t))Array.isArray(e[r])&&Object.assign(t,{[r]:[...e[r]]});return t}function Wc(e,t){let r=ur(e);const s=S(ur(e)),l=S(!1),o=S(0),n=z(()=>t(s.value)),a=z(()=>!Object.values(n.value).some(Boolean));function i(){l.value||(s.value=ur(r),o.value++)}function d(c){l.value||(r=ur(c),i())}async function u(c){if(l.value||!a.value)return!1;l.value=!0;try{return await c(ur(s.value)),!0}finally{await Vr(),l.value=!1}}return{values:s,errors:n,valid:a,busy:l,revision:o,begin:d,reset:i,submit:u}}const Gc=["role","aria-label","aria-hidden"],Yc=p("div",{class:"hx-icon-path"},null,-1),Jc=[Yc],Kh=L({__name:"HnIcon",props:{name:{},size:{},color:{},label:{}},setup(e){return(t,r)=>(f(),y("div",{class:Y(["hx-icon","hx-icon-"+t.name]),style:xe({fontSize:Math.min(96,Math.max(12,t.size||20))+"px",color:t.color}),role:t.label?"img":void 0,"aria-label":t.label,"aria-hidden":!t.label},Jc,14,Gc))}}),Zc=["role"],Xc=["aria-expanded"],Wh=L({__name:"HnTypography",props:{kind:{},lines:{},expandable:{type:Boolean}},setup(e){const t=S(!1);return(r,s)=>(f(),y("div",null,[p("div",{class:Y(["hx-type","hx-type-"+(r.kind||"body")]),role:r.kind==="title"?"heading":void 0,style:xe(r.lines&&!t.value?{display:"-webkit-box",WebkitLineClamp:r.lines}:{})},[ae(r.$slots,"default")],14,Zc),r.lines&&r.expandable?(f(),y("button",{key:0,class:"hx-inline","aria-expanded":t.value,onClick:s[0]||(s[0]=l=>t.value=!t.value),type:"button"},x(t.value?"收起":"展开全文"),9,Xc)):D("v-if",!0)]))}}),Os=760;function _s(){const e=S(!1);let t;return wt(()=>{if(typeof window<"u"){const s=window.matchMedia("(max-width: "+(Os-1)+"px)"),l=()=>{e.value=s.matches};l(),s.addEventListener("change",l),t=()=>s.removeEventListener("change",l);return}e.value=uni.getWindowInfo().windowWidth<Os;const r=({size:s})=>{e.value=s.windowWidth<Os};uni.onWindowResize(r),t=()=>uni.offWindowResize(r)}),lt(()=>t==null?void 0:t()),e}function Rn(e){return/^(?:https?:\/\/[a-z0-9](?:[a-z0-9.-]*[a-z0-9])?(?::\d{1,5})?(?:[/?#]|$)|\/(?!\/)|#)/i.test(e)&&!/[\\\s\u0000-\u001f]/.test(e)}function Qc(e,t){Rn(e)&&(t?window.open(e,"_blank","noopener,noreferrer"):window.location.assign(e))}function ep(e,t){let r;function s(a){if(a.button!==0||r!==void 0)return;const i=a.currentTarget;i instanceof Element&&(i.setPointerCapture(a.pointerId),r=a.pointerId)}function l(a){if(r===void 0||r!==a.pointerId)return;const i=e.value,d=i&&typeof i=="object"&&"$el"in i?i.$el:i;if(d instanceof HTMLElement){const u=d.getBoundingClientRect();u.width&&t(Math.round(100*(a.clientX-u.left)/u.width))}}function o(a){r===a.pointerId&&(r=void 0)}let n;wt(()=>{const a=e.value,i=a&&typeof a=="object"&&"$el"in a?a.$el:a;i instanceof HTMLElement&&(n=i.querySelector(".hx-split-grip")??void 0,n==null||n.addEventListener("pointerdown",s),n==null||n.addEventListener("pointermove",l),n==null||n.addEventListener("pointerup",o),n==null||n.addEventListener("pointercancel",o),n==null||n.addEventListener("lostpointercapture",o))}),lt(()=>{r!==void 0&&(n!=null&&n.hasPointerCapture(r))&&n.releasePointerCapture(r),n==null||n.removeEventListener("pointerdown",s),n==null||n.removeEventListener("pointermove",l),n==null||n.removeEventListener("pointerup",o),n==null||n.removeEventListener("pointercancel",o),n==null||n.removeEventListener("lostpointercapture",o)})}const tp=["disabled"],Gh=L({__name:"HnLink",props:{href:{},label:{},disabled:{type:Boolean},block:{type:Boolean},external:{type:Boolean}},emits:["click"],setup(e,{emit:t}){const r=e,s=t,l=z(()=>Rn(r.href));function o(){!r.disabled&&l.value&&(s("click",r.href),Qc(r.href,!!r.external))}return(n,a)=>(f(),y("button",{class:Y(["hx-inline hx-hyperlink",{"hx-link-block":n.block}]),disabled:n.disabled||!l.value,onClick:o,type:"button"},x(n.label),11,tp))}}),rp=["aria-hidden"],sp={key:0},Yh=L({__name:"HnDivider",props:{vertical:{type:Boolean},label:{},gap:{}},setup(e){const t=e,r=z(()=>Math.max(0,t.gap??12)+"px");return(s,l)=>(f(),y("div",{class:Y(["hx-divider",{"hx-divider-v":s.vertical}]),style:xe({margin:s.vertical?"0 "+r.value:r.value+" 0"}),"aria-hidden":!s.label},[s.label?(f(),y("span",sp,x(s.label),1)):D("v-if",!0)],14,rp))}}),Jh=L({__name:"HnSpace",props:{vertical:{type:Boolean},gap:{},nowrap:{type:Boolean}},setup(e){return(t,r)=>(f(),y("div",{class:"hx-space",style:xe({flexDirection:t.vertical?"column":"row",flexWrap:t.nowrap?"nowrap":"wrap",gap:Math.max(0,t.gap??8)+"px"})},[ae(t.$slots,"default")],4))}}),Zh=L({__name:"HnGrid",props:{columns:{},mobile:{},gap:{},cells:{}},setup(e){const t=e,r=_s(),s=z(()=>Math.min(24,Math.max(1,Math.floor((r.value?t.mobile:t.columns)||(r.value?1:3))))),l=z(()=>({display:"grid",gridTemplateColumns:"repeat("+s.value+", minmax(0,1fr))",gap:Math.max(0,t.gap??12)+"px"}));function o(n){const a=Math.min(s.value-1,Math.max(0,Math.floor(n.offset||0))),i=Math.min(s.value-a,Math.max(1,Math.floor(n.span||1)));return{gridColumn:(n.offset!=null?a+1+" / ":"")+"span "+i}}return(n,a)=>(f(),y("div",{class:"hx-grid",style:xe(l.value)},[(f(!0),y(F,null,K(n.cells,i=>(f(),y("div",{key:i.key,class:"hx-cell",style:xe(o(i))},[ae(n.$slots,"cell",{cell:i},()=>[Q(x(i.label),1)])],4))),128)),ae(n.$slots,"default")],4))}}),Xh=L({__name:"HnContainer",props:{width:{},padding:{}},setup(e){return(t,r)=>(f(),y("div",{class:"hx-container",style:xe({maxWidth:Math.max(0,t.width??1120)+"px",padding:"0 "+Math.max(0,t.padding??16)+"px"})},[ae(t.$slots,"default")],4))}}),lp={class:"hx-card hx-panel"},op={class:"hx-line"},np={key:0,class:"hx-heading"},ap={key:1,class:"hx-type-muted"},Qh=L({__name:"HnCard",props:{title:{},description:{}},setup(e){return(t,r)=>(f(),y("div",lp,[p("div",op,[p("div",null,[t.title?(f(),y("div",np,x(t.title),1)):D("v-if",!0),t.description?(f(),y("div",ap,x(t.description),1)):D("v-if",!0)]),ae(t.$slots,"actions")]),ae(t.$slots,"default")]))}}),ip={class:"hx-side"},up=["aria-expanded"],dp=["role","aria-modal","aria-label"],ek=L({__name:"HnSidebar",props:{modelValue:{type:Boolean},title:{},width:{}},emits:["update:modelValue"],setup(e,{emit:t}){const r=e,s=t,l=_s(),{pane:o,dismiss:n}=lr(()=>l.value&&r.modelValue,()=>s("update:modelValue",!1));function a(){s("update:modelValue",!r.modelValue)}return(i,d)=>(f(),y("div",ip,[p("button",{class:"hx-btn","aria-expanded":i.modelValue,onClick:a,type:"button"},x(i.modelValue?"收起":"展开")+x(i.title||"导航"),9,up),i.modelValue?(f(),y("div",{key:0,class:Y({"hx-shade hx-side-mask":w(l)}),onClick:d[1]||(d[1]=We((...u)=>w(n)&&w(n)(...u),["self"]))},[p("div",{ref_key:"pane",ref:o,class:"hx-side-body",role:w(l)?"dialog":"navigation","aria-modal":w(l),"aria-label":i.title||"导航",style:xe({width:Math.max(128,i.width||240)+"px"})},[w(l)?(f(),y("button",{key:0,class:"hx-btn",onClick:d[0]||(d[0]=(...u)=>w(n)&&w(n)(...u)),type:"button"},"关闭导航")):D("v-if",!0),ae(i.$slots,"default")],12,dp)],2)):D("v-if",!0)]))}}),cp={key:0,class:"hx-responsive"},tk=L({__name:"HnResponsive",props:{only:{}},setup(e){const t=_s();return(r,s)=>!r.only||r.only===(w(t)?"narrow":"wide")?(f(),y("div",cp,[w(t)?ae(r.$slots,"narrow",{key:0},()=>[ae(r.$slots,"default")]):ae(r.$slots,"default",{key:1})])):D("v-if",!0)}}),pp={class:"hx-split"},fp={class:"hx-space"},mp=["aria-valuenow","aria-valuemin","aria-valuemax"],rk=L({__name:"HnSplitter",props:{modelValue:{},initial:{},min:{},max:{}},emits:["update:modelValue"],setup(e,{emit:t}){const r=e,s=t,l=S(),o=S(50),n=z(()=>Math.max(1,Math.min(99,r.min??15))),a=z(()=>Math.min(99,Math.max(n.value,r.max??85)));function i(m){return Math.min(a.value,Math.max(n.value,m))}const d=z(()=>r.modelValue===0?0:i(r.modelValue));function u(m){!m&&d.value&&(o.value=d.value),s("update:modelValue",m===0?0:i(m))}function c(m){const v={ArrowLeft:d.value-5,ArrowRight:d.value+5,Home:n.value,End:a.value};Object.hasOwn(v,m.key)&&(m.preventDefault(),u(i(v[m.key])))}return ep(l,m=>u(i(m))),(m,v)=>(f(),y("div",pp,[p("div",fp,[p("button",{class:"hx-btn",onClick:v[0]||(v[0]=g=>u(m.modelValue?0:o.value)),type:"button"},x(m.modelValue?"折叠":"展开"),1),p("button",{class:"hx-btn",onClick:v[1]||(v[1]=g=>u(m.initial??50)),type:"button"},"复位")]),p("div",{ref_key:"root",ref:l,class:"hx-split-row"},[Xt(p("div",{class:"hx-split-pane",style:xe({flex:d.value+" 1 0%"})},[ae(m.$slots,"first")],4),[[Pl,d.value]]),p("div",{class:"hx-split-grip",role:"separator",tabindex:"0","aria-orientation":"vertical","aria-label":"调整面板比例","aria-valuenow":d.value,"aria-valuemin":n.value,"aria-valuemax":a.value,onKeydown:c},null,40,mp),p("div",{class:"hx-split-pane",style:xe({flex:100-d.value+" 1 0%"})},[ae(m.$slots,"default")],4)],512)]))}}),yp={class:"hx-field"},vp={class:"hx-label"},hp=["aria-label","value","min","max","step","disabled","onInput","onChange"],kp={class:"hx-line"},gp=L({__name:"HnSlider",props:{modelValue:{},min:{},max:{},step:{},label:{},disabled:{type:Boolean},ticks:{}},emits:["update:modelValue"],setup(e,{emit:t}){const r=e,s=t,l=S();He(()=>r.modelValue,()=>l.value=void 0);const o=z(()=>l.value??(Array.isArray(r.modelValue)?r.modelValue.slice(0,2):[r.modelValue]));function n(d){return d?o.value[0]:r.min??0}function a(d){return!d&&o.value.length>1?o.value[1]:r.max??100}function i(d,u,c){if(r.disabled)return;const m=Number(ot(u));if(!Number.isFinite(m))return;const v=[...o.value];if(v[d]=Math.min(a(d),Math.max(n(d),m)),!c){l.value=v;return}l.value=void 0,s("update:modelValue",Array.isArray(r.modelValue)?v:v[0])}return(d,u)=>(f(),y("div",yp,[p("span",vp,x(d.label)+" · "+x(o.value.join(" – ")),1),(f(!0),y(F,null,K(o.value,(c,m)=>(f(),y("div",{key:m,class:"hx-range"},[D(" #ifdef VUNO_WEB "),p("input",{type:"range","aria-label":d.label+(o.value.length>1?m?"上限":"下限":""),value:c,min:n(m),max:a(m),step:d.step||1,disabled:d.disabled,onInput:v=>i(m,v,!1),onChange:v=>i(m,v,!0)},null,40,hp),D(" #endif ")]))),128)),p("div",kp,[(f(!0),y(F,null,K(d.ticks,c=>(f(),y("span",{key:c},x(c),1))),128))])]))}}),bp={class:"hx-field"},xp={class:"hx-label"},_p={class:"hx-line"},qp=["disabled","aria-label","onClick","onPointerdown","onLongpress"],Hp=["aria-label","value","disabled"],wp={key:0,class:"hx-error",role:"alert"},sk=L({__name:"HnInputNumber",props:{modelValue:{},label:{},step:{},precision:{},min:{},max:{},disabled:{type:Boolean}},emits:["update:modelValue"],setup(e,{emit:t}){const r=e,s=t,l=S(""),o=S(""),n=z(()=>r.min??-Number.MAX_SAFE_INTEGER),a=z(()=>r.max??Number.MAX_SAFE_INTEGER);He(()=>r.modelValue,$=>{l.value=$==null?"":String($),o.value=""},{immediate:!0});function i($){l.value=ot($)}function d($){if(r.disabled)return;const q=$===null?null:Math.min(a.value,Math.max(n.value,+$.toFixed(Math.min(12,Math.max(0,r.precision??8)))));l.value=q===null?"":String(q),o.value="",q!==r.modelValue&&s("update:modelValue",q)}function u(){const $=l.value.trim();if(!$)return d(null);if(!/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test($)||!Number.isFinite(+$)){o.value="请输入有效数字";return}d(+$)}let c,m=!1;function v($){d((r.modelValue??0)+$*(r.step||1))}function g(){clearTimeout(c)}function h($){g(),!(r.disabled||($>0?(r.modelValue??0)>=a.value:(r.modelValue??0)<=n.value))&&(m=!0,v($),c=setTimeout(()=>h($),130))}function b($){g(),m=!1,c=setTimeout(()=>h($),500)}function H($){g(),m||v($),m=!1}return lt(g),($,q)=>(f(),y("div",bp,[p("span",xp,x($.label),1),p("div",_p,[(f(),y(F,null,K([-1,1],V=>p("button",{key:V,class:"hx-btn",style:xe({order:V}),disabled:$.disabled||$.modelValue!=null&&(V===1?$.modelValue>=a.value:$.modelValue<=n.value),"aria-label":V===1?"增加":"减少",onClick:P=>H(V),onPointerdown:P=>b(V),onPointerup:g,onPointerleave:g,onPointercancel:g,onLongpress:P=>h(V),onTouchend:g,onTouchcancel:g,type:"button"},x(V===1?"＋":"−"),45,qp)),64)),p("input",{class:"hx-control hx-num","aria-label":$.label,value:l.value,disabled:$.disabled,onInput:i,onBlur:u,onConfirm:u,onKeydown:Ur(u,["enter"])},null,40,Hp)]),o.value?(f(),y("span",wp,x(o.value),1)):D("v-if",!0)]))}});function $p(e){const t=e.target;t instanceof HTMLTextAreaElement&&(t.style.height="auto",t.style.height=t.scrollHeight+2+"px")}function Vp(e,t,r){var s;if(!t.length||!["ArrowRight","ArrowLeft","Home","End"].includes(e.key))return;e.preventDefault();const l=e.key==="Home"?0:e.key==="End"?t.length-1:(t.indexOf(r)+(e.key==="ArrowRight"?1:-1)+t.length)%t.length,o=e.currentTarget;if(o instanceof HTMLElement){const a=Array.from(((s=o.parentElement)==null?void 0:s.children)||[]).filter(i=>!i.hasAttribute("disabled")&&!i.querySelector("[disabled]"))[l];a instanceof HTMLElement&&a.focus()}return t[l]}const Pp={class:"hx-field"},Tp={class:"hx-label"},Cp=["aria-label","auto-height","maxlength","disabled","value","placeholder"],Sp={class:"hx-hint"},lk=L({__name:"HnTextarea",props:{modelValue:{},label:{},limit:{},disabled:{type:Boolean},autoHeight:{type:Boolean},placeholder:{}},emits:["update:modelValue"],setup(e,{emit:t}){const r=e,s=t;let l=!1;function o(a){r.disabled||l||(r.autoHeight&&$p(a),s("update:modelValue",ot(a).slice(0,r.limit)))}function n(a){l=!1,o(a)}return(a,i)=>(f(),y("div",Pp,[p("span",Tp,x(a.label),1),p("textarea",{class:"hx-control hx-area","aria-label":a.label,"auto-height":a.autoHeight,maxlength:a.limit??-1,disabled:a.disabled,value:a.modelValue,placeholder:a.placeholder,onCompositionstart:i[0]||(i[0]=d=>Me(l)?l.value=!0:l=!0),onCompositionend:n,onInput:o},null,40,Cp),p("span",Sp,x(a.modelValue.length)+x(a.limit!=null?" / "+a.limit:""),1)]))}}),Ep={class:"hx-field"},Dp={class:"hx-space"},Mp=["disabled","aria-label","aria-pressed","onClick"],Ap={class:"hx-icon hx-icon-star"},Bp=L({__name:"HnRating",props:{modelValue:{},label:{},half:{type:Boolean},readonly:{type:Boolean},clearable:{type:Boolean}},emits:["update:modelValue"],setup(e,{emit:t}){const r=e,s=t;function l(a){return r.modelValue>=a?"var(--hn-accent)":r.modelValue>=a-.5?"linear-gradient(90deg,var(--hn-accent) 50%,var(--hn-edge) 50%)":"var(--hn-edge)"}function o(a){r.readonly||s("update:modelValue",Math.min(5,Math.max(0,a)))}function n(a){["ArrowRight","ArrowLeft"].includes(a.key)&&(a.preventDefault(),o(r.modelValue+(a.key==="ArrowRight"?1:-1)*(r.half?.5:1)))}return(a,i)=>(f(),y("div",Ep,[p("span",null,x(a.label)+" · "+x(a.modelValue)+" / 5",1),p("div",Dp,[(f(),y(F,null,K(5,d=>p("button",{key:d,class:"hx-inline hx-rate",disabled:a.readonly,"aria-label":d+" 星","aria-pressed":a.modelValue>=d,onClick:u=>o(a.half&&a.modelValue!==d-.5?d-.5:d),onKeydown:n,type:"button"},[p("div",Ap,[p("div",{class:"hx-icon-path",style:xe({background:l(d)})},null,4)])],40,Mp)),64)),a.clearable&&!a.readonly?(f(),y("button",{key:0,class:"hx-inline",onClick:i[0]||(i[0]=d=>o(0)),type:"button"},"清除")):D("v-if",!0)])]))}}),Lp=["aria-label"],Rp=["disabled","aria-pressed","onClick","onKeydown"],ok=L({__name:"HnSegmented",props:{modelValue:{},options:{},disabled:{},label:{}},emits:["update:modelValue"],setup(e,{emit:t}){const r=e,s=t;function l(n){var a;(a=r.disabled)!=null&&a.includes(n)||s("update:modelValue",n)}function o(n,a){const i=Vp(n,r.options.filter(d=>{var u;return!((u=r.disabled)!=null&&u.includes(d))}),a);i&&l(i)}return(n,a)=>(f(),y("div",{class:"hx-segments",role:"group","aria-label":n.label},[(f(!0),y(F,null,K(n.options,i=>{var d;return f(),y("button",{key:i,class:Y(["hx-btn",{"hx-primary":n.modelValue===i}]),disabled:(d=n.disabled)==null?void 0:d.includes(i),"aria-pressed":n.modelValue===i,onClick:u=>l(i),onKeydown:u=>o(u,i),type:"button"},x(i),43,Rp)}),128))],8,Lp))}}),Ip={class:"hx-field"},jp=["disabled","aria-expanded"],Op=["aria-label"],Fp={class:"hx-line"},Np=["aria-pressed","onClick"],Up={class:"hx-space"},zp=["disabled"],nk=L({__name:"HnTimePicker",props:{modelValue:{},label:{},min:{},max:{},step:{},seconds:{type:Boolean},disabled:{type:Boolean}},emits:["update:modelValue"],setup(e,{emit:t}){const r=e,s=t,l=S(!1),{pane:o,dismiss:n}=lr(()=>l.value,()=>l.value=!1),a=z(()=>r.seconds?["时","分","秒"]:["时","分"]),i=S([]);function d(g){const h=g===1?Math.max(1,Math.min(60,Math.round(r.step||1))):1;return Array.from({length:Math.ceil((g?60:24)/h)},(b,H)=>String(H*h).padStart(2,"0"))}function u(){if(r.disabled)return;const g=(r.modelValue||r.min||"00:00").split(":");i.value=a.value.map((h,b)=>g[b]||"00"),l.value=!0}const c=z(()=>i.value.join(":")),m=z(()=>i.value.every((g,h)=>d(h).includes(g))&&c.value>=(r.min||"00:00")&&c.value<=(r.max||"23:59:59"));function v(g){!r.disabled&&(!g||m.value)&&(s("update:modelValue",g),l.value=!1)}return He(()=>r.disabled,n),(g,h)=>(f(),y("div",Ip,[p("button",{class:"hx-btn",disabled:g.disabled,"aria-expanded":l.value,onClick:u,type:"button"},x(g.label)+" · "+x(g.modelValue||"选择时间"),9,jp),l.value?(f(),y("div",{key:0,class:"hx-shade",onClick:h[3]||(h[3]=We((...b)=>w(n)&&w(n)(...b),["self"]))},[p("div",{ref_key:"pane",ref:o,class:"hx-pane hx-time",role:"dialog","aria-label":g.label},[p("span",null,x(g.label),1),p("div",Fp,[(f(!0),y(F,null,K(a.value,(b,H)=>(f(),y("div",{key:b,class:"hx-time-col"},[p("span",null,x(b),1),(f(!0),y(F,null,K(d(H),$=>(f(),y("button",{key:$,class:Y(["hx-btn",{"hx-primary":i.value[H]===$}]),"aria-pressed":i.value[H]===$,onClick:q=>i.value[H]=$,type:"button"},x($),11,Np))),128))]))),128))]),p("div",Up,[p("button",{class:"hx-btn",onClick:h[0]||(h[0]=b=>v("")),type:"button"},"清空"),p("button",{class:"hx-btn",onClick:h[1]||(h[1]=(...b)=>w(n)&&w(n)(...b)),type:"button"},"取消"),p("button",{class:"hx-btn hx-primary",disabled:!m.value,onClick:h[2]||(h[2]=b=>v(c.value)),type:"button"}," 确认 "+x(c.value),9,zp)])],8,Op)])):D("v-if",!0)]))}}),Kp={class:"hx-calendar"},Wp={class:"hx-line"},Gp=["disabled"],Yp=["disabled"],Jp={class:"hx-calendar-grid"},Zp=["aria-label","aria-pressed","disabled","onClick"],Xp=["disabled"],ak=L({__name:"HnCalendar",props:{modelValue:{},min:{},max:{},marks:{},disabled:{type:Boolean}},emits:["update:modelValue"],setup(e,{emit:t}){const r=e,s=t,l=as(),o=Array.from("一二三四五六日"),n=S(l.slice(0,7)),a=z(()=>r.min||"1000-01-01"),i=z(()=>r.max||"9998-12-31"),d=z(()=>a.value.slice(0,7)),u=z(()=>i.value.slice(0,7));function c(h){const b=h.slice(0,7);n.value=b<d.value?d.value:b>u.value?u.value:b}He(()=>[r.modelValue,r.min,r.max],()=>c(Kr(r.modelValue)?r.modelValue:l),{immediate:!0});const m=z(()=>Mn(n.value,a.value,i.value));function v(h){c(Dn(n.value,h))}function g(h){!r.disabled&&h>=a.value&&h<=i.value&&(c(h),s("update:modelValue",h))}return(h,b)=>(f(),y("div",Kp,[p("div",Wp,[p("button",{class:"hx-btn",disabled:n.value<=d.value,onClick:b[0]||(b[0]=H=>v(-1)),type:"button"},"上月",8,Gp),p("span",null,x(n.value),1),p("button",{class:"hx-btn",disabled:n.value>=u.value,onClick:b[1]||(b[1]=H=>v(1)),type:"button"},"下月",8,Yp)]),p("div",Jp,[(f(!0),y(F,null,K(w(o),H=>(f(),y("span",{key:H},x(H),1))),128)),(f(!0),y(F,null,K(m.value,H=>{var $,q;return f(),y("button",{key:H.value,class:Y(["hx-inline",{"hx-marked":($=h.marks)==null?void 0:$.includes(H.value),"hx-current":h.modelValue===H.value,"hx-today":H.value===w(l)}]),"aria-label":H.value,"aria-pressed":H.value===h.modelValue,disabled:h.disabled||H.disabled,onClick:V=>g(H.value),type:"button"},[Q(x(H.day),1),(q=h.marks)!=null&&q.includes(H.value)?ae(h.$slots,"mark",{key:0,date:H.value}):D("v-if",!0)],10,Zp)}),128))]),p("button",{class:"hx-inline",disabled:h.disabled||w(l)<a.value||w(l)>i.value,onClick:b[2]||(b[2]=H=>g(w(l))),type:"button"}," 今天 ",8,Xp)]))}}),Qp={class:"hx-line"},ef=["disabled"],tf=["disabled"],rf={class:"hx-month-grid"},sf=["aria-pressed","disabled","onClick"],lf=["disabled"],ik=L({__name:"HnYearMonthPicker",props:{modelValue:{},min:{},max:{},disabled:{type:Boolean}},emits:["update:modelValue"],setup(e,{emit:t}){const r=e,s=t,l=as().slice(0,7),o=z(()=>r.min||"1000-01"),n=z(()=>r.max||"9999-12"),a=S(0);bl(()=>a.value=Math.min(+n.value.slice(0,4),Math.max(+o.value.slice(0,4),+(r.modelValue||l).slice(0,4))));const i=z(()=>Array.from({length:12},(u,c)=>a.value+"-"+String(c+1).padStart(2,"0")));function d(u){!r.disabled&&u>=o.value&&u<=n.value&&(a.value=+u.slice(0,4),s("update:modelValue",u))}return(u,c)=>(f(),y("div",null,[p("div",Qp,[p("button",{class:"hx-btn",disabled:a.value<=+o.value.slice(0,4),onClick:c[0]||(c[0]=m=>a.value--),type:"button"},"上年",8,ef),p("span",null,x(a.value)+" 年",1),p("button",{class:"hx-btn",disabled:a.value>=+n.value.slice(0,4),onClick:c[1]||(c[1]=m=>a.value++),type:"button"}," 下年 ",8,tf)]),p("div",rf,[(f(!0),y(F,null,K(i.value,m=>(f(),y("button",{key:m,class:Y(["hx-btn",{"hx-primary":u.modelValue===m}]),"aria-pressed":u.modelValue===m,disabled:u.disabled||m<o.value||m>n.value,onClick:v=>d(m),type:"button"},x(m.slice(5))+"月 ",11,sf))),128))]),p("button",{class:"hx-inline",disabled:u.disabled||w(l)<o.value||w(l)>n.value,onClick:c[2]||(c[2]=m=>d(w(l))),type:"button"}," 本月 ",8,lf)]))}});function In(e){const t=S([]),r=qa(Object.create(null)),s=S([]),l=S([]);let o=0;lt(()=>o++),He(()=>[e.nodes,e.load],()=>{o++,r.value=Object.create(null),s.value=[],l.value=[],t.value=[]});function n(u){return Object.hasOwn(r.value,u.key)?r.value[u.key]:u.children||[]}async function a(u){const c=u.key;if(!(u.disabled||s.value.includes(c))){if(t.value.includes(c)){t.value=t.value.filter(m=>m!==c);return}if(u.lazy&&e.load&&!Object.hasOwn(r.value,c)){const m=o;s.value.push(c),l.value=l.value.filter(v=>v!==c);try{const v=await e.load(u);if(m!==o)return;r.value={...r.value,[c]:v}}catch{m===o&&l.value.push(c);return}finally{m===o&&(s.value=s.value.filter(v=>v!==c))}}t.value.push(c)}}function i(u){if(u.disabled)return[];const c=n(u);return c.length?c.flatMap(i):[u.key]}return{rows:z(()=>{var u;const c=(u=e.query)==null?void 0:u.trim().toLowerCase(),m=[];function v(g,h){for(const b of g){const H=n(b),$=t.value.includes(b.key);(!c||b.label.toLowerCase().includes(c))&&m.push({node:b,depth:h,branch:!!H.length||!!b.lazy,expanded:$}),(c||$)&&v(H,h+1)}}return v(e.nodes,0),m}),open:t,toggle:a,leaves:i,busy:s,errors:l,children:n}}const of={role:"tree"},nf=["disabled","aria-expanded","onClick"],af=["aria-level","aria-checked","disabled","onKeydown","onClick"],uf=L({__name:"HnTree",props:{nodes:{},modelValue:{},load:{type:Function},query:{},single:{type:Boolean}},emits:["update:modelValue"],setup(e,{emit:t}){const r=e,s=t,{rows:l,toggle:o,leaves:n,busy:a,errors:i,open:d}=In(r);function u(v){const g=r.single?[v.key]:n(v),h=g.filter(b=>r.modelValue.includes(b)).length;return h?h===g.length?!0:"mixed":!1}function c(v){if(v.disabled)return;const g=n(v);s("update:modelValue",r.single?[v.key]:u(v)===!0?r.modelValue.filter(h=>!g.includes(h)):[...new Set([...r.modelValue,...g])])}function m(v,g){(v.key==="ArrowRight"&&!d.value.includes(g.key)||v.key==="ArrowLeft"&&d.value.includes(g.key))&&o(g)}return(v,g)=>(f(),y("div",of,[(f(!0),y(F,null,K(w(l),h=>(f(),y("div",{class:"hx-tree-row",key:h.node.key,style:xe({paddingLeft:h.depth*16+"px"})},[h.branch?(f(),y("button",{key:0,class:"hx-inline",disabled:h.node.disabled||w(a).includes(h.node.key),"aria-expanded":h.expanded,onClick:b=>w(o)(h.node),type:"button"},x(w(a).includes(h.node.key)?"加载中":w(i).includes(h.node.key)?"重试":h.expanded?"收起":"展开"),9,nf)):D("v-if",!0),p("button",{class:"hx-inline",role:"treeitem","aria-level":h.depth+1,"aria-checked":u(h.node),disabled:h.node.disabled,onKeydown:b=>m(b,h.node),onClick:b=>c(h.node),type:"button"},x(u(h.node)==="mixed"?"部分 · ":u(h.node)?"已选 · ":"")+x(h.node.label),41,af)],4))),128))]))}}),df={class:"hx-badge-wrap"},cf=["aria-label"],uk=L({__name:"HnBadge",props:{value:{},max:{},dot:{type:Boolean},label:{}},setup(e){return(t,r)=>(f(),y("div",df,[ae(t.$slots,"default"),p("span",{class:Y(["hx-badge",{"hx-dot":t.dot}]),"aria-label":t.label||String(t.value??"新消息")},x(t.dot?"":typeof t.value=="number"&&t.value>(t.max??99)?(t.max??99)+"+":t.value),11,cf)]))}}),pf=["aria-label"],ff=["src","alt"],dk=L({__name:"HnAvatar",props:{src:{},name:{},size:{},square:{type:Boolean},stacked:{type:Boolean}},setup(e){const t=e,r=S(!1);He(()=>t.src,()=>r.value=!1);const s=z(()=>({width:(t.size||40)+"px",height:(t.size||40)+"px",borderRadius:t.square?"20%":"50%"}));return(l,o)=>(f(),y("div",{class:Y(["hx-avatar",{"hx-avatar-stack":l.stacked}]),style:xe(s.value),"aria-label":l.name},[l.src&&!r.value?(f(),y("img",{key:0,class:"hx-photo",src:l.src,alt:l.name,mode:"aspectFill",onError:o[0]||(o[0]=n=>r.value=!0)},null,40,ff)):ae(l.$slots,"default",{key:1},()=>[Q(x(Array.from(l.name)[0]||"?"),1)])],14,pf))}}),mf={role:"list"},yf={class:"hx-type-muted"},vf={key:0,role:"status"},hf={key:1},ck=L({__name:"HnList",props:{items:{},loading:{type:Boolean},more:{type:Boolean}},emits:["more"],setup(e,{emit:t}){const r=t;return(s,l)=>(f(),y("div",mf,[(f(!0),y(F,null,K(s.items,o=>(f(),y("div",{key:o.key,class:"hx-entry",role:"listitem"},[ae(s.$slots,"default",{item:o},()=>[p("span",null,x(o.title),1),p("div",yf,x(o.description),1)])]))),128)),s.loading?(f(),y("div",vf,[ae(s.$slots,"loading",{},()=>[Q("加载中…")])])):s.items.length?s.more?(f(),y("button",{key:2,class:"hx-inline",onClick:l[0]||(l[0]=o=>r("more")),type:"button"},[ae(s.$slots,"more",{},()=>[Q("加载更多")])])):D("v-if",!0):(f(),y("div",hf,[ae(s.$slots,"empty",{},()=>[Q("暂无记录")])]))]))}}),kf={class:"hx-type-muted"},pk=L({__name:"HnDescriptions",props:{items:{},columns:{},placeholder:{}},setup(e){const t=e,r=_s(),s=z(()=>r.value?1:Math.min(6,Math.max(1,Math.floor(t.columns||2))));return(l,o)=>(f(),y("div",{class:"hx-desc",style:xe({gridTemplateColumns:"repeat("+s.value+",minmax(0,1fr))"})},[(f(!0),y(F,null,K(l.items,n=>(f(),y("div",{key:n.label,style:xe({gridColumn:"span "+Math.min(s.value,Math.max(1,n.span||1))})},[p("div",kf,x(n.label),1),p("span",null,x(n.value==null||n.value===""?l.placeholder||"—":n.value),1)],4))),128))],4))}}),gf={class:"hx-type-muted"},bf={class:"hx-figure"},xf={key:0},_f={class:"hx-type-muted"},fk=L({__name:"HnStatistic",props:{label:{},value:{},precision:{},trend:{},description:{}},setup(e){const t=e,r=z(()=>{if(!Number.isFinite(t.value))return"—";const[s,l]=t.value.toFixed(Math.max(0,Math.min(12,t.precision??0))).split(".");return s.replace(/\B(?=(\d{3})+(?!\d))/g,",")+(l?"."+l:"")});return(s,l)=>(f(),y("div",null,[p("div",gf,x(s.label),1),p("div",bf,x(r.value),1),s.trend!=null?(f(),y("span",xf,x(s.trend>0?"增长":s.trend<0?"下降":"持平")+" "+x(Math.abs(s.trend))+"%",1)):D("v-if",!0),p("div",_f,x(s.description),1)]))}}),qf={class:"hx-type-muted"},mk=L({__name:"HnTimeline",props:{items:{}},setup(e){return(t,r)=>(f(),y("div",null,[(f(!0),y(F,null,K(t.items,s=>(f(),y("div",{key:s.key,class:"hx-event"},[p("div",qf,x(s.time)+" · "+x(s.status||"记录"),1),p("span",null,x(s.title),1),ae(t.$slots,"default",{item:s})]))),128))]))}}),Hf=["aria-expanded","disabled","onClick"],wf={key:0},yk=L({__name:"HnCollapse",props:{modelValue:{},items:{},accordion:{type:Boolean},destroy:{type:Boolean}},emits:["update:modelValue"],setup(e,{emit:t}){const r=e,s=t;function l(o){const n=r.modelValue;s("update:modelValue",n.includes(o)?n.filter(a=>a!==o):r.accordion?[o]:[...n,o])}return(o,n)=>(f(),y("div",null,[(f(!0),y(F,null,K(o.items,a=>(f(),y("div",{key:a.key,class:"hx-entry"},[p("button",{class:"hx-inline hx-link-block","aria-expanded":o.modelValue.includes(a.key),disabled:a.disabled,onClick:i=>l(a.key),type:"button"},[ae(o.$slots,"title",{item:a},()=>[Q(x(a.title),1)]),p("span",null,x(o.modelValue.includes(a.key)?" · 收起":" · 展开"),1)],8,Hf),!o.destroy||o.modelValue.includes(a.key)?Xt((f(),y("div",wf,[ae(o.$slots,"default",{item:a},()=>[Q(x(a.content),1)])],512)),[[Pl,o.modelValue.includes(a.key)]]):D("v-if",!0)]))),128))]))}}),$f=["aria-label","aria-valuenow"],Vf={key:1,class:"hx-meter"},vk=L({__name:"HnProgress",props:{value:{},label:{},circle:{type:Boolean},threshold:{}},setup(e){const t=e,r=z(()=>t.value==null?void 0:Math.max(0,Math.min(100,t.value)));return(s,l)=>(f(),y("div",{class:"hx-space",role:"progressbar","aria-label":s.label,"aria-valuenow":r.value},[s.circle?(f(),y("div",{key:0,class:"hx-ring",style:xe({background:"conic-gradient(var(--hn-accent) "+(r.value??25)+"%,var(--hn-line) 0)"})},null,4)):(f(),y("div",Vf,[p("div",{class:Y(["hx-fill",{"hx-busy-fill":r.value==null}]),style:xe({width:(r.value??33)+"%"})},null,6)])),p("span",null,x(s.label)+" · "+x(r.value==null?"处理中":r.value+"%")+x(r.value!=null&&s.threshold!=null&&r.value>=s.threshold?" · 已达标":""),1)],8,$f))}});function nl(e,t="button:not([disabled]),uni-button:not([disabled])"){if(!["ArrowDown","ArrowRight","ArrowUp","ArrowLeft","Home","End"].includes(e.key))return;const r=e.currentTarget;if(!(r instanceof HTMLElement))return;const s=r.closest("[role=tablist]")||r,l=Array.from(s.querySelectorAll(t));if(!l.length)return;const o=l.findIndex(a=>a===e.target||a.contains(e.target)),n=e.key==="Home"?0:e.key==="End"?l.length-1:(o+l.length+(["ArrowDown","ArrowRight"].includes(e.key)?1:-1))%l.length;return e.preventDefault(),l[n].focus(),n}function jn(e,t){let r;wt(()=>{const s=t==null?void 0:t(),l=s?document.getElementById(s):window;if(!l)return;const o=()=>e(l instanceof HTMLElement?l.scrollTop:window.scrollY);o(),l.addEventListener("scroll",o,{passive:!0}),r=()=>l.removeEventListener("scroll",o)}),lt(()=>r==null?void 0:r())}async function Pf(e){return typeof uni<"u"&&/^[a-zA-Z][\w-]*$/.test(e)?new Promise(t=>uni.pageScrollTo({selector:"#"+e,duration:200,success:()=>t(!0),fail:()=>t(!1)})):!1}function Tf(e,t){e instanceof HTMLElement&&(e.scrollTop=t)}function Cf(e,t=!1){typeof uni<"u"&&!e&&uni.pageScrollTo({scrollTop:0,duration:t?0:200});const r=e?document.getElementById(e):window;r==null||r.scrollTo({top:0,behavior:t||matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}const Sf=["scroll-top"],hk=L({__name:"HnVirtualList",props:{items:{},height:{},rowHeight:{},index:{},more:{type:Boolean}},emits:["more"],setup(e,{emit:t}){const r=e,s=t,l=S(),o=S(0),n=z(()=>Math.max(16,r.rowHeight||44)),a=z(()=>Math.max(40,r.height||240)),i=z(()=>Math.min(Math.max(0,r.items.length*n.value-a.value),Math.max(0,(r.index||0)*n.value)));bl(()=>Tf(l.value,i.value),{flush:"post"}),He(()=>r.items.length,()=>{o.value=Math.min(o.value,Math.max(0,r.items.length*n.value-a.value))}),He(i,v=>o.value=v,{immediate:!0});const d=z(()=>Math.max(0,Math.floor(o.value/n.value)-3)),u=z(()=>r.items.slice(d.value,d.value+Math.ceil(a.value/n.value)+7));let c=-1;function m(v){var g,h;o.value=((g=v.detail)==null?void 0:g.scrollTop)??((h=v.target)==null?void 0:h.scrollTop)??0,r.more&&c!==r.items.length&&o.value+a.value>=r.items.length*n.value-n.value&&(c=r.items.length,s("more"))}return(v,g)=>(f(),y("div",{ref_key:"box",ref:l,class:"hx-window","scroll-y":"","scroll-top":i.value,style:xe({height:a.value+"px"}),onScroll:m},[p("div",{style:xe({height:v.items.length*n.value+"px",boxSizing:"border-box",paddingTop:d.value*n.value+"px"})},[(f(!0),y(F,null,K(u.value,h=>(f(),y("div",{key:h.key,class:"hx-virtual-item",style:xe({height:n.value+"px"})},[ae(v.$slots,"default",{item:h},()=>[Q(x(h.label),1)])],4))),128))],4)],44,Sf))}}),Ef=["src","alt","lazy-load","loading"],Df={key:1,class:"hx-image-placeholder"},kk=L({__name:"HnImage",props:{src:{},alt:{},ratio:{},preview:{type:Boolean},lazy:{type:Boolean}},emits:["preview"],setup(e,{emit:t}){const r=e,s=t,l=S(!1),o=S(!1);return He(()=>r.src,()=>{l.value=o.value=!1}),(n,a)=>(f(),y("div",{class:"hx-picture",style:xe({aspectRatio:String(n.ratio||1.5)})},[n.src&&!l.value?(f(),y("img",{key:0,class:"hx-photo",src:n.src,alt:n.alt,mode:"aspectFill","lazy-load":n.lazy,loading:n.lazy?"lazy":"eager",onLoad:a[0]||(a[0]=i=>o.value=!0),onError:a[1]||(a[1]=i=>l.value=!0)},null,40,Ef)):D("v-if",!0),o.value?D("v-if",!0):(f(),y("div",Df,[ae(n.$slots,"placeholder",{},()=>[Q(x(l.value||!n.src?"图片不可用":"加载中…"),1)])])),n.preview&&o.value?(f(),y("button",{key:2,class:"hx-btn hx-zoom",onClick:a[2]||(a[2]=i=>s("preview",n.src)),type:"button"}," 预览 ")):D("v-if",!0)],4))}}),Mf={class:"hx-notices","aria-live":"polite"},Af={class:"hx-line"},Bf={class:"hx-heading"},Lf=p("span",{class:"hx-notice-dot","aria-hidden":"true"},null,-1),Rf=["onClick"],If=p("span",{class:"hx-dismiss-stroke"},null,-1),jf=p("span",{class:"hx-dismiss-stroke"},null,-1),Of=[If,jf],Ff={class:"hx-notice-body"},gk=L({__name:"HnNotification",props:{items:{}},emits:["close"],setup(e,{emit:t}){const r=e,s=t,l=z(()=>Array.from(new Map(r.items.map(a=>[a.key,a])).values())),o=new Map;function n(a){clearTimeout(o.get(a)),o.delete(a),s("close",a)}return He(l,(a,i)=>{for(const[d,u]of o)a.some(c=>c.key===d&&(i==null?void 0:i.includes(c)))||(clearTimeout(u),o.delete(d));for(const d of a)!o.has(d.key)&&(d.duration??4500)>0&&o.set(d.key,setTimeout(()=>n(d.key),d.duration??4500))},{immediate:!0}),lt(()=>o.forEach(a=>clearTimeout(a))),(a,i)=>(f(),y("div",Mf,[(f(!0),y(F,null,K(l.value,d=>(f(),y("div",{class:Y(["hx-notice","hx-notice-"+(d.kind||"info")]),key:d.key},[p("div",Af,[p("div",Bf,[Lf,p("span",null,x(d.kind==="error"?"错误":d.kind==="success"?"成功":"通知")+" · "+x(d.title),1)]),p("button",{class:"hx-inline hx-dismiss","aria-label":"关闭通知",onClick:u=>n(d.key),type:"button"},Of,8,Rf)]),p("div",Ff,x(d.message),1)],2))),128))]))}}),Nf=["aria-label"],Uf={class:"hx-line hx-drawer-head"},zf={class:"hx-heading"},Kf=p("span",{class:"hx-dismiss-stroke"},null,-1),Wf=p("span",{class:"hx-dismiss-stroke"},null,-1),Gf=[Kf,Wf],Yf={class:"hx-drawer-body"},bk=L({__name:"HnDrawer",props:{modelValue:{type:Boolean},title:{},side:{}},emits:["update:modelValue","cancel"],setup(e,{emit:t}){const r=e,s=t,{pane:l,dismiss:o}=lr(()=>r.modelValue,()=>{s("update:modelValue",!1),s("cancel")});return(n,a)=>n.modelValue?(f(),y("div",{key:0,class:Y(["hx-shade hx-drawer","hx-drawer-"+(n.side||"right")]),onClick:a[2]||(a[2]=(...i)=>w(o)&&w(o)(...i))},[p("div",{ref_key:"pane",ref:l,class:"hx-drawer-sheet",role:"dialog","aria-modal":"true","aria-label":n.title,onClick:a[1]||(a[1]=We(()=>{},["stop"]))},[p("div",Uf,[p("span",zf,x(n.title),1),p("button",{class:"hx-inline hx-dismiss","aria-label":"关闭抽屉",onClick:a[0]||(a[0]=(...i)=>w(o)&&w(o)(...i)),type:"button"},Gf)]),p("div",Yf,[ae(n.$slots,"default")])],8,Nf)],2)):D("v-if",!0)}}),dr=[];function qs(e,t,r=!0){const s=S(),l=S();let o;return He(e,n=>{var a;if(o==null||o(),o=void 0,!n)return;const i=b=>b&&typeof b=="object"&&"$el"in b?b.$el:b,d=i(s.value),u=i(l.value);if(!(d instanceof HTMLElement)||!(u instanceof HTMLElement))return;const c=d.querySelector("button,uni-button"),m=()=>{const b=d.getBoundingClientRect(),H=u.offsetWidth,$=u.offsetHeight;u.style.left=Math.max(8,Math.min(b.left,innerWidth-H-8))+"px",u.style.top=(innerHeight-b.bottom>$+12?b.bottom+6:b.top>$+12?b.top-$-6:Math.max(8,(innerHeight-$)/2))+"px"},v=()=>dr[dr.length-1]===t,g=b=>{v()&&b.target instanceof Node&&!d.contains(b.target)&&t()},h=b=>{if(v()&&(b.key==="Escape"&&(b.stopImmediatePropagation(),b.preventDefault(),t(),c==null||c.focus()),b.key==="ArrowDown"||b.key==="ArrowUp")){const H=Array.from(u.querySelectorAll("button:not([disabled]),uni-button:not([disabled])"));H.length&&(b.preventDefault(),H[(H.indexOf(document.activeElement)+(b.key==="ArrowDown"?1:-1)+H.length)%H.length].focus())}};dr.push(t),m(),r&&((a=u.querySelector("button:not([disabled]),uni-button:not([disabled])"))==null||a.focus({preventScroll:!0})),document.addEventListener("pointerdown",g,!0),document.addEventListener("keydown",h,!0),window.addEventListener("resize",m),window.addEventListener("scroll",m,!0),o=()=>{const b=dr.indexOf(t);b>=0&&dr.splice(b,1),document.removeEventListener("pointerdown",g,!0),document.removeEventListener("keydown",h,!0),window.removeEventListener("resize",m),window.removeEventListener("scroll",m,!0),r&&document.activeElement===document.body&&(c==null||c.focus({preventScroll:!0}))}},{flush:"post"}),lt(()=>o==null?void 0:o()),{root:s,panel:l}}function Jf(e,t=!0){if(typeof window<"u"){const r=e?document.getElementById(e):window;if(!r)return!1;const s=t&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches?"smooth":"instant";return r instanceof HTMLElement?r.scrollIntoView({behavior:s}):r.scrollTo({top:0,behavior:s}),!0}return!1}function Zf(){return matchMedia("(hover:hover)").matches}function On(e){var t;if(e&&typeof document<"u"){const r=(t=document.getElementById(e))==null?void 0:t.getBoundingClientRect();if(r)return{top:r.top+"px",left:r.left+"px",width:r.width+"px",height:r.height+"px"}}return null}const Xf={key:0,class:"hx-error"},Qf={class:"hx-actions"},em=["disabled"],tm=["disabled"],xk=L({__name:"HnPopconfirm",props:{label:{},message:{},danger:{type:Boolean},confirm:{type:Function}},emits:["confirmed"],setup(e,{emit:t}){const r=e,s=t,l=S(!1);function o(){i.value||(l.value=!1)}const{root:n,panel:a}=qs(l,o),i=S(!1),d=S(!1),u=or();async function c(){if(i.value)return;i.value=!0;const m=await u.run(async()=>{var v;return(v=r.confirm)==null?void 0:v.call(r)});i.value=!1,d.value=m.status!=="success",d.value||(s("confirmed"),o())}return(m,v)=>(f(),y("div",{ref_key:"root",ref:n,class:"hx-anchor"},[p("button",{class:"hx-btn",onClick:v[0]||(v[0]=g=>l.value=!0),type:"button"},x(m.label),1),l.value?(f(),y("div",{key:0,ref_key:"panel",ref:a,role:"dialog",class:"hx-float"},[p("span",null,x(m.message),1),d.value?(f(),y("span",Xf,"操作失败，请重试")):D("v-if",!0),p("div",Qf,[p("button",{class:"hx-btn",disabled:i.value,onClick:o,type:"button"},"取消",8,em),p("button",{class:Y(["hx-btn",m.danger?"hx-destructive":"hx-primary"]),disabled:i.value,onClick:c,type:"button"},x(i.value?"处理中":"确认"),11,tm)])],512)):D("v-if",!0)],512))}}),rm=["role"],sm={class:"hx-heading"},_k=L({__name:"HnAlert",props:{title:{},message:{},kind:{},closable:{type:Boolean}},emits:["close"],setup(e,{emit:t}){const r=t,s=S(!1);return(l,o)=>s.value?D("v-if",!0):(f(),y("div",{key:0,class:"hx-alert",role:l.kind==="error"?"alert":"status"},[p("span",sm,x(l.kind==="error"?"错误":l.kind==="success"?"成功":"提示")+" · "+x(l.title),1),p("div",null,x(l.message),1),ae(l.$slots,"default"),l.closable?(f(),y("button",{key:0,class:"hx-inline",onClick:o[0]||(o[0]=n=>{s.value=!0,r("close")}),type:"button"}," 关闭 ")):D("v-if",!0)],8,rm))}}),lm={class:"hx-result"},om={class:"hx-type-muted"},nm={class:"hx-heading"},am={class:"hx-space"},qk=L({__name:"HnResult",props:{title:{},description:{},status:{},action:{},secondary:{}},emits:["action","secondary"],setup(e,{emit:t}){const r=t;return(s,l)=>(f(),y("div",lm,[p("span",om,x(s.status==="success"?"已完成":s.status==="error"?"操作失败":"无权限"),1),p("div",nm,x(s.title),1),p("span",null,x(s.description),1),p("div",am,[p("button",{class:"hx-btn hx-primary",onClick:l[0]||(l[0]=o=>r("action")),type:"button"},x(s.action),1),s.secondary?(f(),y("button",{key:0,class:"hx-btn",onClick:l[1]||(l[1]=o=>r("secondary")),type:"button"},x(s.secondary),1)):D("v-if",!0)])]))}}),im=["aria-label"],Hk=L({__name:"HnTooltip",props:{label:{},content:{}},setup(e){const t=S(!1);function r(){t.value=!1}const{root:s,panel:l}=qs(t,r,!1);let o=0;function n(){o=Date.now(),t.value=!0}function a(){t.value=!t.value||Zf()||Date.now()-o<250}return(i,d)=>(f(),y("div",{ref_key:"root",ref:s,class:"hx-anchor",onMouseenter:d[1]||(d[1]=u=>t.value=!0),onMouseleave:r},[p("button",{class:"hx-inline",tabindex:"0","aria-label":i.label+" "+i.content,onFocus:n,onBlur:r,onLongpress:d[0]||(d[0]=u=>t.value=!0),onClick:a,type:"button"},x(i.label),41,im),t.value?(f(),y("div",{key:0,ref_key:"panel",ref:l,role:"tooltip",class:"hx-float",onClick:r},x(i.content),513)):D("v-if",!0)],544))}}),um=["aria-expanded"],wk=L({__name:"HnPopover",props:{label:{},hover:{type:Boolean}},setup(e){const t=S(!1);function r(){t.value=!1}const{root:s,panel:l}=qs(t,r);return(o,n)=>(f(),y("div",{ref_key:"root",ref:s,class:"hx-anchor",onMouseenter:n[1]||(n[1]=a=>o.hover&&(t.value=!0)),onMouseleave:n[2]||(n[2]=a=>o.hover&&r())},[p("button",{class:"hx-btn","aria-expanded":t.value,onClick:n[0]||(n[0]=a=>t.value=!t.value),type:"button"},x(o.label),9,um),t.value?(f(),y("div",{key:0,ref_key:"panel",ref:l,class:"hx-float"},[ae(o.$slots,"default"),p("button",{class:"hx-inline",onClick:r,type:"button"},"关闭")],512)):D("v-if",!0)],544))}}),dm={key:0,class:"hx-guide"},cm={class:"hx-tour"},pm={class:"hx-heading"},fm={key:0,class:"hx-type-muted"},mm={class:"hx-space"},$k=L({__name:"HnTour",props:{modelValue:{type:Boolean},steps:{}},emits:["update:modelValue","finish"],setup(e,{emit:t}){const r=e,s=t,l=S(0),o=z(()=>r.steps[l.value]),n=z(()=>{var d;return r.modelValue?On((d=o.value)==null?void 0:d.target):null});He(()=>[r.modelValue,r.steps],()=>l.value=0);function a(){l.value===r.steps.length-1?i(!0):l.value++}function i(d){s("update:modelValue",!1),s("finish",d)}return(d,u)=>d.modelValue&&o.value?(f(),y("div",dm,[n.value?(f(),y("div",{key:0,class:"hx-highlight",style:xe(n.value)},null,4)):D("v-if",!0),p("div",cm,[p("div",pm,x(l.value+1)+" / "+x(d.steps.length)+" · "+x(o.value.title),1),p("div",null,x(o.value.message),1),o.value.target&&!n.value?(f(),y("span",fm,"当前使用步骤说明")):D("v-if",!0),p("div",mm,[p("button",{class:"hx-inline",onClick:u[0]||(u[0]=c=>i(!1)),type:"button"},"跳过"),l.value?(f(),y("button",{key:0,class:"hx-btn",onClick:u[1]||(u[1]=c=>l.value--),type:"button"},"上一步")):D("v-if",!0),p("button",{class:"hx-btn hx-primary",onClick:a,type:"button"},x(l.value===d.steps.length-1?"完成":"下一步"),1)])])])):D("v-if",!0)}}),ym=["aria-expanded","onClick"],vm=["disabled","aria-current","aria-label","onClick"],Vk=L({__name:"HnMenu",props:{modelValue:{},items:{},horizontal:{type:Boolean},collapsed:{type:Boolean}},emits:["update:modelValue"],setup(e,{emit:t}){const r=e,s=t,l=S([]),o=z(()=>Array.from(new Set(r.items.map(a=>a.group||"")),a=>({key:a,items:r.items.filter(i=>(i.group||"")===a)})));function n(a){l.value=l.value.includes(a)?l.value.filter(i=>i!==a):[...l.value,a]}return(a,i)=>(f(),y("div",{role:"navigation",class:Y(a.horizontal?"hx-segments":"hx-field"),onKeydown:i[0]||(i[0]=(...d)=>w(nl)&&w(nl)(...d))},[(f(!0),y(F,null,K(o.value,d=>(f(),y("div",{key:d.key},[d.key?(f(),y("button",{key:0,class:"hx-inline","aria-expanded":!l.value.includes(d.key),onClick:u=>n(d.key),type:"button"},x(d.key),9,ym)):D("v-if",!0),l.value.includes(d.key)?D("v-if",!0):(f(),y("div",{key:1,class:Y(a.horizontal?"hx-space":"hx-field")},[(f(!0),y(F,null,K(d.items,u=>(f(),y("button",{key:u.key,class:Y(["hx-btn",{"hx-primary":a.modelValue===u.key}]),disabled:u.disabled,"aria-current":a.modelValue===u.key,"aria-label":u.label,onClick:c=>s("update:modelValue",u.key),type:"button"},x(a.collapsed?u.label.slice(0,1):u.label),11,vm))),128))],2))]))),128))],34))}}),hm={class:"hx-segments",role:"tablist"},km=["id","aria-controls","aria-selected","tabindex","onKeydown","onClick"],gm=["aria-label","onClick"],bm=["id","aria-labelledby"],Pk=L({__name:"HnTabs",props:{modelValue:{},items:{},keep:{type:Boolean},id:{}},emits:["update:modelValue","close"],setup(e,{emit:t}){const r=e,s=t,l=S([]);He(()=>r.modelValue,n=>{l.value.includes(n)||l.value.push(n)},{immediate:!0});function o(n,a){const i=nl(n,"[role=tab]");i!=null&&r.items[i]&&s("update:modelValue",r.items[i].key),n.key==="Delete"&&r.items.some(d=>d.key===a&&d.closable)&&s("close",a)}return(n,a)=>(f(),y("div",null,[p("div",hm,[(f(!0),y(F,null,K(n.items,i=>(f(),y("div",{key:i.key,class:"hx-space"},[p("button",{role:"tab",class:Y(["hx-btn",{"hx-primary":n.modelValue===i.key}]),id:n.id+"-tab-"+i.key,"aria-controls":n.id+"-panel-"+i.key,"aria-selected":n.modelValue===i.key,tabindex:n.modelValue===i.key?0:-1,onKeydown:d=>o(d,i.key),onClick:d=>s("update:modelValue",i.key),type:"button"},x(i.label),43,km),i.closable?(f(),y("button",{key:0,class:"hx-inline","aria-label":"关闭"+i.label,onClick:d=>s("close",i.key),type:"button"}," 关闭 ",8,gm)):D("v-if",!0)]))),128))]),(f(!0),y(F,null,K(n.items,i=>(f(),y("div",{key:i.key},[i.key===n.modelValue||n.keep&&l.value.includes(i.key)?Xt((f(),y("div",{key:0,role:"tabpanel",class:"hx-tab-content",id:n.id+"-panel-"+i.key,"aria-labelledby":n.id+"-tab-"+i.key},[ae(n.$slots,"default",{item:i},()=>[Q(x(i.label),1)])],8,bm)),[[Pl,i.key===n.modelValue]]):D("v-if",!0)]))),128))]))}}),xm={class:"hx-space",role:"navigation","aria-label":"面包屑"},_m=["onClick"],qm={key:2,"aria-current":"page"},Hm={key:3,"aria-hidden":"true"},Tk=L({__name:"HnBreadcrumb",props:{items:{},max:{}},emits:["select"],setup(e,{emit:t}){const r=e,s=t,l=S(!1),o=z(()=>Math.max(3,r.max||5)),n=z(()=>!l.value&&r.items.length>o.value);return(a,i)=>(f(),y("div",xm,[(f(!0),y(F,null,K(a.items,(d,u)=>(f(),y("div",{key:u,class:"hx-space"},[u===1&&n.value?(f(),y("button",{key:0,class:"hx-inline",onClick:i[0]||(i[0]=c=>l.value=!0),type:"button"},"更多层级")):u<a.items.length-1&&(!n.value||u===0||u>=a.items.length-o.value+2)?(f(),y("button",{key:1,class:"hx-inline",onClick:c=>s("select",u),type:"button"},x(d),9,_m)):D("v-if",!0),u===a.items.length-1?(f(),y("span",qm,x(d),1)):!n.value||u<2||u>=a.items.length-o.value+2?(f(),y("span",Hm,"/")):D("v-if",!0)]))),128))]))}}),wm=["aria-current","disabled","onClick"],$m={class:"hx-step-number","aria-hidden":"true"},Ck=L({__name:"HnSteps",props:{items:{},current:{},error:{type:Boolean},vertical:{type:Boolean},clickable:{type:Boolean}},emits:["select"],setup(e,{emit:t}){const r=t;return(s,l)=>(f(),y("div",{class:Y(["hx-steps",{"hx-steps-vertical":s.vertical}])},[(f(!0),y(F,null,K(s.items,(o,n)=>(f(),y("button",{key:n,class:Y(["hx-step",{"hx-step-current":s.current===n,"hx-step-error":s.current===n&&s.error,"hx-step-done":n<s.current}]),"aria-current":s.current===n?"step":void 0,disabled:!s.clickable||n>s.current,onClick:a=>s.clickable&&n<=s.current&&r("select",n),type:"button"},[p("span",$m,x(n+1),1),p("span",null,x(o)+" · "+x(n<s.current?"完成":n===s.current?s.error?"错误":"当前":"待办"),1)],10,wm))),128))],2))}}),Vm={class:"hx-space",role:"navigation"},Pm=["aria-current","onClick"],Tm={key:0,role:"status"},Sk=L({__name:"HnAnchor",props:{items:{},current:{}},emits:["select","missing"],setup(e,{emit:t}){const r=e,s=t,l=S(!1),o=S("");jn(()=>{var a;const i=r.items.filter(d=>{var u;return parseFloat(((u=On(d.id))==null?void 0:u.top)||"9999")<=100});o.value=((a=i.at(-1))==null?void 0:a.id)||""});async function n(a){l.value=!Jf(a)&&!await Pf(a),s("select",a),l.value&&s("missing",a)}return(a,i)=>(f(),y("div",Vm,[(f(!0),y(F,null,K(a.items,d=>(f(),y("button",{key:d.id,class:"hx-inline","aria-current":(a.current||o.value)===d.id?"location":void 0,onClick:u=>n(d.id),type:"button"},x(d.label),9,Pm))),128)),l.value?(f(),y("span",Tm,"未找到目标位置")):D("v-if",!0)]))}}),Cm=["aria-expanded"],Sm=["disabled","onClick"],Ek=L({__name:"HnDropdown",props:{label:{},items:{}},emits:["select"],setup(e,{emit:t}){const r=t,s=S(!1);function l(){s.value=!1}const{root:o,panel:n}=qs(s,l);function a(i){r("select",i),l()}return(i,d)=>(f(),y("div",{ref_key:"root",ref:o,class:"hx-anchor"},[p("button",{class:"hx-btn","aria-expanded":s.value,onClick:d[0]||(d[0]=u=>s.value=!s.value),type:"button"},x(i.label),9,Cm),s.value?(f(),y("div",{key:0,ref_key:"panel",ref:n,class:"hx-float",role:"menu"},[(f(!0),y(F,null,K(i.items,u=>(f(),y("button",{key:u.key,class:Y(["hx-inline",{"hx-destructive":u.danger}]),role:"menuitem",disabled:u.disabled,onClick:c=>a(u.key),type:"button"},x(u.label),11,Sm))),128)),p("button",{class:"hx-inline",onClick:l,type:"button"},"取消")],512)):D("v-if",!0)],512))}}),Dk=L({__name:"HnBackTop",props:{threshold:{},target:{},scrollTop:{},instant:{type:Boolean}},emits:["back"],setup(e,{emit:t}){const r=e,s=t,l=S(0);jn(n=>l.value=n,()=>r.target);function o(){Cf(r.target,!!r.instant),s("back")}return(n,a)=>(n.scrollTop??l.value)>=(n.threshold??320)?(f(),y("button",{key:0,class:"hx-btn hx-top",onClick:o,type:"button"}," 回到顶部 ")):D("v-if",!0)}}),Em={class:"hx-page-head"},Dm={class:"hx-heading"},Mm={class:"hx-type-muted"},Mk=L({__name:"HnPageHeader",props:{title:{},description:{},back:{type:Boolean}},emits:["back"],setup(e,{emit:t}){const r=t;return(s,l)=>(f(),y("div",Em,[s.back?(f(),y("button",{key:0,class:"hx-inline",onClick:l[0]||(l[0]=o=>r("back")),type:"button"},"返回")):D("v-if",!0),p("div",null,[p("div",Dm,x(s.title),1),p("span",Mm,x(s.description),1)]),ae(s.$slots,"actions")]))}}),Am={class:"hx-field"},Bm=["aria-label","value"],Lm={class:"hx-space"},Rm=["disabled","onClick"],Ak=L({__name:"HnCascader",props:{nodes:{},modelValue:{},load:{type:Function},label:{}},emits:["update:modelValue"],setup(e,{emit:t}){const r=e,s=t,l=S([]),o=S(""),{children:n,toggle:a,busy:i,errors:d}=In(r);function u(b){let H=r.nodes;const $=[];for(const q of b){const V=H.find(P=>P.key===q);if(!V)break;$.push(V.label),H=n(V)}return{list:H,names:$}}const c=z(()=>u(r.modelValue).names);He(()=>r.nodes,()=>{l.value=[],c.value.length!==r.modelValue.length&&m()});function m(){l.value=[],o.value="",s("update:modelValue",[])}function v(b){o.value=ot(b)}const g=z(()=>{const b=[];function H($,q){for(const V of $){const P=[...q,V.key];V.label.includes(o.value)&&b.push({node:V,keys:P}),o.value&&!V.disabled&&H(n(V),P)}}return H(u(l.value).list,l.value),b});async function h({node:b,keys:H}){b.disabled||b.lazy&&!n(b).length&&(await a(b),d.value.includes(b.key)||!u(H).names.length)||(o.value="",n(b).length?l.value=H:(l.value=[],s("update:modelValue",H)))}return(b,H)=>(f(),y("div",Am,[p("span",null,x(b.label)+" · "+x(c.value.join(" / ")),1),p("input",{class:"hx-control",placeholder:"搜索已加载的选项","aria-label":b.label,value:o.value,onInput:v},null,40,Bm),p("div",Lm,[l.value.length?(f(),y("button",{key:0,class:"hx-inline",onClick:H[0]||(H[0]=$=>l.value=l.value.slice(0,-1)),type:"button"},"上一级")):D("v-if",!0),p("button",{class:"hx-inline",onClick:m,type:"button"},"清空")]),(f(!0),y(F,null,K(g.value,$=>(f(),y("button",{key:$.node.key,class:"hx-option",disabled:$.node.disabled||w(i).includes($.node.key),onClick:q=>h($),type:"button"},x($.node.label)+x(w(d).includes($.node.key)?" · 重试":w(i).includes($.node.key)?" · 加载中":""),9,Rm))),128))]))}}),Im={class:"hx-field"},jm=["aria-label"],Om={class:"hx-heading"},Fm=["value"],Bk=L({__name:"HnTreeSelect",props:{nodes:{},modelValue:{},multiple:{type:Boolean},label:{},load:{type:Function}},emits:["update:modelValue"],setup(e,{emit:t}){const r=e,s=t,l=S(""),o=S(!1);function n(u){l.value=ot(u)}const{pane:a,dismiss:i}=lr(()=>o.value,()=>{o.value=!1,l.value=""});function d(u){s("update:modelValue",u),r.multiple||i()}return(u,c)=>(f(),y("div",Im,[p("button",{class:"hx-btn",onClick:c[0]||(c[0]=m=>o.value=!0),type:"button"},x(u.label)+" · 已选 "+x(u.modelValue.length)+" 项",1),o.value?(f(),y("div",{key:0,class:"hx-shade",onClick:c[2]||(c[2]=We((...m)=>w(i)&&w(i)(...m),["self"]))},[p("div",{ref_key:"pane",ref:a,class:"hx-float hx-tree-panel",role:"dialog","aria-label":u.label},[p("span",Om,x(u.label),1),p("input",{class:"hx-control",placeholder:"搜索节点",value:l.value,onInput:n},null,40,Fm),X(uf,{nodes:u.nodes,"model-value":u.modelValue,query:l.value,single:!u.multiple,load:u.load,"onUpdate:modelValue":d},null,8,["nodes","model-value","query","single","load"]),p("button",{class:"hx-btn",onClick:c[1]||(c[1]=(...m)=>w(i)&&w(i)(...m)),type:"button"},"完成")],8,jm)])):D("v-if",!0)]))}}),Nm={class:"hx-field"},Um=["aria-label","value"],zm={key:0,role:"status"},Km={key:2},Wm=["onClick"],Gm={key:0},Lk=L({__name:"HnSearchSelect",props:{modelValue:{},label:{},search:{type:Function},delay:{}},emits:["update:modelValue"],setup(e,{emit:t}){const r=e,s=t,l=S(r.modelValue),o=S([]),n=S(!1),a=S(!1),i=S(!1),d=or();let u;function c(){clearTimeout(u),d.cancel(),n.value=a.value=i.value=!1}He(()=>r.modelValue,h=>{c(),l.value=h}),lt(c);function m(h){c(),l.value=ot(h),a.value=!0,u=setTimeout(v,r.delay??250)}async function v(){a.value=!0;const h=await d.run(b=>r.search(l.value,b));h.status!=="cancelled"&&(a.value=!1,n.value=!0,i.value=h.status!=="success",o.value=h.status==="success"?h.value:[])}function g(h){c(),l.value=h,s("update:modelValue",h)}return(h,b)=>(f(),y("div",Nm,[p("span",null,x(h.label),1),p("input",{class:"hx-control","aria-label":h.label,value:l.value,onInput:m},null,40,Um),a.value?(f(),y("div",zm,"搜索中…")):i.value?(f(),y("button",{key:1,class:"hx-inline",onClick:v,type:"button"},"查询失败，重试")):n.value?(f(),y("div",Km,[(f(!0),y(F,null,K(o.value,H=>(f(),y("button",{key:H,class:"hx-option",onClick:$=>g(H),type:"button"},x(H),9,Wm))),128)),o.value.length?D("v-if",!0):(f(),y("span",Gm,"没有匹配项"))])):D("v-if",!0),p("button",{class:"hx-inline",onClick:b[0]||(b[0]=H=>g("")),type:"button"},"清空")]))}}),Ym={class:"hx-schema"},Jm={key:0,class:"hx-heading"},Zm={class:"hx-label"},Xm=["disabled","aria-label","value","onInput"],Qm={key:1,class:"hx-error"},ey={key:2,class:"hx-space"},ty=["disabled","onClick"],ry=["disabled","onClick"],sy=["disabled"],Fn=L({__name:"HnDynamicForm",props:{fields:{},modelValue:{},editable:{type:Boolean},disabled:{type:Boolean},showErrors:{type:Boolean}},emits:["update:modelValue","update:fields","add"],setup(e,{emit:t}){const r=e,s=t,l=z(()=>Bn(r.fields,r.modelValue)),o=z(()=>Ln(r.fields,r.modelValue));function n(i,d){r.disabled||s("update:modelValue",{...r.modelValue,[i]:ot(d)})}function a(i,d){const u=r.fields.slice(),c=u.findIndex(v=>v.key===i);if(c<0||d&&!c)return;const[m]=u.splice(c,1);d&&u.splice(c-1,0,m),s("update:fields",u)}return(i,d)=>(f(),y("div",Ym,[(f(!0),y(F,null,K(l.value,u=>(f(),y("div",{key:u.key},[u.group?(f(),y("div",Jm,x(u.group),1)):D("v-if",!0),p("span",Zm,x(u.label),1),p("input",{class:"hx-control",disabled:i.disabled,"aria-label":u.label,value:i.modelValue[u.key]||"",onInput:c=>n(u.key,c)},null,40,Xm),i.showErrors&&o.value[u.key]?(f(),y("span",Qm,x(o.value[u.key]),1)):D("v-if",!0),i.editable?(f(),y("div",ey,[p("button",{class:"hx-inline",disabled:i.disabled,onClick:c=>a(u.key,!0),type:"button"},"上移",8,ty),p("button",{class:"hx-inline",disabled:i.disabled,onClick:c=>a(u.key,!1),type:"button"}," 移除 ",8,ry)])):D("v-if",!0)]))),128)),i.editable?(f(),y("button",{key:0,class:"hx-btn",disabled:i.disabled,onClick:d[0]||(d[0]=u=>s("add")),type:"button"}," 添加字段 ",8,sy)):D("v-if",!0)]))}}),ly={class:"hx-field"},oy=["value"],ny={class:"hx-transfer"},ay=["disabled","aria-pressed","onClick"],iy=["onClick"],Rk=L({__name:"HnTransfer",props:{items:{},modelValue:{},disabled:{}},emits:["update:modelValue"],setup(e,{emit:t}){const r=e,s=t,l=S([]),o=S("");function n(u){o.value=ot(u)}const a=z(()=>[!0,!1].map(u=>({add:u,title:u?"可选":"已选",items:r.items.filter(c=>c.includes(o.value)&&r.modelValue.includes(c)!==u)})));function i(u){l.value=l.value.includes(u)?l.value.filter(c=>c!==u):[...l.value,u]}function d(u,c){const m=u.filter(v=>{var g;return l.value.includes(v)&&!((g=r.disabled)!=null&&g.includes(v))});s("update:modelValue",c?[...r.modelValue,...m]:r.modelValue.filter(v=>!m.includes(v))),l.value=[]}return(u,c)=>(f(),y("div",ly,[p("input",{class:"hx-control",placeholder:"筛选项目",value:o.value,onInput:n},null,40,oy),p("div",ny,[(f(!0),y(F,null,K(a.value,m=>(f(),y("div",{key:m.title,class:"hx-field"},[p("span",null,x(m.title),1),(f(!0),y(F,null,K(m.items,v=>{var g;return f(),y("button",{key:v,class:Y(["hx-btn",{"hx-primary":l.value.includes(v)}]),disabled:(g=u.disabled)==null?void 0:g.includes(v),"aria-pressed":l.value.includes(v),onClick:h=>i(v),type:"button"},x(v),11,ay)}),128)),p("button",{class:"hx-inline",onClick:v=>d(m.items,m.add),type:"button"},x(m.add?"加入所选":"移出所选"),9,iy)]))),128))])]))}}),uy={class:"hx-schema"},dy=["value"],cy={class:"hx-space"},py=["disabled"],fy={key:0},my={key:2},Ik=L({__name:"HnProTable",props:{label:{},columns:{},request:{type:Function},pageSize:{}},emits:["batch","select"],setup(e,{emit:t}){const r=e,s=t,l=or(),o=S(1),n=S(0),a=S([]),i=S([]),d=S(!1),u=S(!1),c=S(""),m=S("");function v($){c.value=ot($)}function g($){i.value=[...new Set([...i.value.filter(q=>!a.value.some(V=>V.id===q)),...$])]}function h($){o.value=$,H()}function b(){m.value=c.value,i.value=[],h(1)}async function H(){d.value=!0;const $=await l.run(q=>r.request({page:o.value,size:r.pageSize||10,query:m.value},q));$.status!=="cancelled"&&(d.value=!1,u.value=$.status!=="success",$.status==="success"&&(a.value=$.value.rows,n.value=$.value.total))}return wt(H),($,q)=>(f(),y("div",uy,[p("input",{class:"hx-control",placeholder:"输入关键字",value:c.value,onInput:v},null,40,dy),p("div",cy,[p("button",{class:"hx-btn",onClick:b,type:"button"},"查询"),p("button",{class:"hx-btn",disabled:!i.value.length||d.value,onClick:q[0]||(q[0]=V=>s("batch",i.value.slice())),type:"button"}," 批量处理 "+x(i.value.length),9,py),ae($.$slots,"actions")]),d.value?(f(),y("span",fy,"读取中…")):u.value?(f(),y("button",{key:1,class:"hx-inline",onClick:H,type:"button"},"请求失败，重试")):a.value.length?(f(),Le(Kd,{key:3,rows:a.value,columns:$.columns,label:$.label,selectable:"","checked-ids":i.value,"onUpdate:checkedIds":g,onSelect:q[1]||(q[1]=V=>s("select",V))},null,8,["rows","columns","label","checked-ids"])):(f(),y("div",my,"暂无数据")),X(ic,{"model-value":o.value,total:n.value,"page-size":$.pageSize||10,"onUpdate:modelValue":h},null,8,["model-value","total","page-size"])]))}}),yy={class:"hx-schema"},vy={key:0,role:"status"},hy=["disabled"],ky={key:2,class:"hx-space"},gy=["disabled"],by=["disabled"],jk=L({__name:"HnProForm",props:{fields:{},read:{type:Function},save:{type:Function},validate:{type:Function}},setup(e){const t=e,r=or(),{values:s,busy:l,begin:o,reset:n,submit:a}=Wc({},g=>Ln(t.fields,g)),i=S(!1),d=S(!1),u=S(""),c=S(!1);async function m(){i.value=!0;const g=await r.run(()=>t.read());i.value=!1,d.value=g.status==="success",g.status==="success"?(o(g.value),u.value="",c.value=!1):u.value="读取失败，请重试"}wt(m);async function v(){if(l.value||!d.value)return;c.value=!0,u.value="",await a(async h=>{const b=await r.run(async()=>{var H;const $=await((H=t.validate)==null?void 0:H.call(t,h));return $||(await t.save(h),"")});b.status!=="success"?u.value="保存失败，草稿已保留":u.value=b.value})&&!u.value&&(d.value=!1,await m(),d.value&&(u.value="已保存并回读"))}return(g,h)=>(f(),y("div",yy,[X(Fn,{fields:g.fields,modelValue:w(s),"onUpdate:modelValue":h[0]||(h[0]=b=>Me(s)?s.value=b:null),disabled:w(l)||i.value||!d.value,"show-errors":c.value},null,8,["fields","modelValue","disabled","show-errors"]),ae(g.$slots,"default"),u.value?(f(),y("span",vy,x(u.value),1)):D("v-if",!0),d.value?(f(),y("div",ky,[p("button",{class:"hx-btn hx-primary",disabled:w(l),onClick:v,type:"button"},x(w(l)?"保存中":"保存"),9,gy),p("button",{class:"hx-btn",disabled:w(l),onClick:h[1]||(h[1]=(...b)=>w(n)&&w(n)(...b)),type:"button"},"重置",8,by)])):(f(),y("button",{key:1,class:"hx-btn",disabled:i.value,onClick:m,type:"button"},x(i.value?"读取中":"重新读取"),9,hy))]))}}),xy={class:"hx-schema"},_y=["disabled"],qy={key:0,class:"hx-error"},Hy={class:"hx-space"},wy=["onClick"],$y=["onClick"],Vy=["onClick"],Ok=L({__name:"HnUpload",props:{choose:{type:Function},request:{type:Function},accept:{},maxSize:{}},emits:["preview","success"],setup(e,{emit:t}){const r=e,s=t,l=S(!1),o=S([]),n=S(""),a=or();let i=0,d=!1,u=!1;lt(()=>u=!0);async function c(){if(!l.value){l.value=!0,n.value="";try{const h=await r.choose();if(u)return;for(const b of h){if(!Number.isFinite(b.size)||b.size<0||b.size>(r.maxSize??1/0)||r.accept&&!r.accept.includes(b.type)){n.value="文件类型或大小不符合要求";continue}o.value.push({id:++i,file:b,progress:0,status:"等待"})}g()}catch{n.value="选择失败，请重试"}finally{l.value=!1}}}function m(h){h.status==="上传中"&&a.cancel(),o.value=o.value.filter(b=>b.id!==h.id)}function v(h){h.status="等待",h.progress=0,g()}async function g(){if(d||u)return;const h=o.value.find($=>$.status==="等待");if(!h)return;d=!0,h.status="上传中";let b=!0;const H=await a.run($=>r.request(h.file,q=>{b&&!u&&Number.isFinite(q)&&(h.progress=Math.max(0,Math.min(100,q)))},$),6e4);b=!1,d=!1,h.status=H.status==="success"?"完成":H.status==="cancelled"?"已取消":"失败",H.status==="success"&&(h.progress=100,s("success",h.file)),g()}return(h,b)=>(f(),y("div",xy,[p("button",{class:"hx-btn",disabled:l.value,onClick:c,type:"button"},"选择文件",8,_y),n.value?(f(),y("span",qy,x(n.value),1)):D("v-if",!0),(f(!0),y(F,null,K(o.value,H=>(f(),y("div",{key:H.id,class:"hx-entry"},[p("span",null,x(H.file.name)+" · "+x(H.status)+" "+x(H.progress)+"%",1),p("div",Hy,[p("button",{class:"hx-inline",onClick:$=>s("preview",H.file),type:"button"},"预览",8,wy),H.status==="上传中"?(f(),y("button",{key:0,class:"hx-inline",onClick:b[0]||(b[0]=$=>w(a).cancel()),type:"button"}," 取消")):D("v-if",!0),H.status==="失败"||H.status==="已取消"?(f(),y("button",{key:1,class:"hx-inline",onClick:$=>v(H),type:"button"}," 重试",8,$y)):D("v-if",!0),p("button",{class:"hx-inline",onClick:$=>m(H),type:"button"},"移除",8,Vy)])]))),128))]))}}),Py={key:0},Ty={key:1,class:"hx-disabled",inert:"","aria-disabled":"true"},Cy={key:2},Fk=L({__name:"HnAuth",props:{grants:{},requires:{},any:{type:Boolean},disable:{type:Boolean}},setup(e){const t=e,r=z(()=>Kc(t.grants,t.requires,t.any));return(s,l)=>r.value?(f(),y("div",Py,[ae(s.$slots,"default")])):s.disable?(f(),y("div",Ty,[ae(s.$slots,"disabled",{},()=>[Q("无权限")])])):(f(),y("div",Cy,[ae(s.$slots,"fallback",{},()=>[Q("无权限")])]))}}),Sy={class:"hx-schema"},Ey={class:"hx-space"},Nk=L({__name:"HnSearchForm",props:{fields:{},initial:{},limit:{},serialize:{type:Function}},emits:["search","reset"],setup(e,{emit:t}){const r=e,s=t,l=S({...r.initial}),o=S(!1);function n(){const i={...l.value};s("search",r.serialize?r.serialize(i):i)}function a(){l.value={...r.initial},s("reset",{...l.value})}return(i,d)=>(f(),y("div",Sy,[X(Fn,{modelValue:l.value,"onUpdate:modelValue":d[0]||(d[0]=u=>l.value=u),fields:o.value?i.fields:i.fields.slice(0,i.limit||2)},null,8,["modelValue","fields"]),p("div",Ey,[i.fields.length>(i.limit||2)?(f(),y("button",{key:0,class:"hx-inline",onClick:d[1]||(d[1]=u=>o.value=!o.value),type:"button"},x(o.value?"收起":"展开"),1)):D("v-if",!0),p("button",{class:"hx-btn hx-primary",onClick:n,type:"button"},"查询"),p("button",{class:"hx-btn",onClick:a,type:"button"},"重置")])]))}}),Dy=["aria-current","onClick"],My={key:0,class:"hx-badge"},Uk=L({__name:"HnTabBar",props:{items:{},modelValue:{},inline:{type:Boolean}},emits:["update:modelValue"],setup(e,{emit:t}){const r=t;return(s,l)=>(f(),y("div",{class:Y(["hx-tabbar",{"hx-docked":!s.inline}]),role:"navigation"},[(f(!0),y(F,null,K(s.items,o=>(f(),y("button",{key:o.key,class:"hx-inline","aria-current":s.modelValue===o.key?"page":void 0,onClick:n=>r("update:modelValue",o.key),type:"button"},[Q(x(o.label),1),o.badge?(f(),y("span",My,x(o.badge),1)):D("v-if",!0)],8,Dy))),128))],2))}}),Ay=["disabled","onClick"],zk=L({__name:"HnActionSheet",props:{modelValue:{type:Boolean},title:{},items:{}},emits:["update:modelValue","select","cancel"],setup(e,{emit:t}){const r=t;function s(){r("update:modelValue",!1),r("cancel")}function l(o){r("select",o),r("update:modelValue",!1)}return(o,n)=>(f(),Le(An,{"model-value":o.modelValue,title:o.title,position:"bottom",onCancel:s},{default:br(()=>[(f(!0),y(F,null,K(o.items,a=>(f(),y("button",{key:a.label,class:Y(["hx-option",{"hx-destructive":a.danger}]),disabled:a.disabled,onClick:i=>l(a.label),type:"button"},x(a.label),11,Ay))),128))]),_:1},8,["model-value","title"]))}});function By(){return typeof window<"u"?matchMedia("(prefers-reduced-motion: reduce)").matches:!1}function Tl(e,t,r=44){let s;const l=S(0);function o(){s=void 0,l.value=0}function n(u){o(),u.touches.length===1&&(s=u.touches[0])}function a(u){if(!s||!u)return;const c=u.clientX-s.clientX,m=u.clientY-s.clientY,v=e==="x"?c:m;if(Math.abs(e==="x"?m:c)>Math.max(8,Math.abs(v)))return o();l.value=Math.round(v)}function i(u){if(u.touches.length!==1)return o();a(u.touches[0])}function d(u){a(u.changedTouches[0]),Math.abs(l.value)>=r&&t(l.value),o()}return{reset:o,start:n,track:i,finish:d,distance:l}}const Ly={class:"hx-slide"},Ry={class:"hx-space"},Iy=["disabled"],jy=["disabled"],Kk=L({__name:"HnSwiper",props:{items:{},modelValue:{},loop:{type:Boolean},interval:{}},emits:["update:modelValue"],setup(e,{emit:t}){const r=e,s=t,l=z(()=>Math.max(0,Math.min(r.items.length-1,r.modelValue))),o=S(By());He(l,u=>{u!==r.modelValue&&s("update:modelValue",u)},{immediate:!0});function n(u){const c=r.items.length;if(c<2)return;const m=l.value+u;if(!r.loop&&(m<0||m>=c)){o.value=!0;return}s("update:modelValue",(m+c)%c)}const{start:a,finish:i,reset:d}=Tl("x",u=>n(u>0?-1:1));return bl(u=>{if(r.interval&&!o.value&&r.items.length>1){const c=setInterval(()=>n(1),Math.max(1e3,r.interval));u(()=>clearInterval(c))}}),(u,c)=>(f(),y("div",{class:"hx-carousel",onTouchstart:c[3]||(c[3]=(...m)=>w(a)&&w(a)(...m)),onTouchend:c[4]||(c[4]=(...m)=>w(i)&&w(i)(...m)),onTouchcancel:c[5]||(c[5]=(...m)=>w(d)&&w(d)(...m))},[p("div",Ly,[ae(u.$slots,"default",{index:l.value,item:u.items[l.value]},()=>[Q(x(u.items[l.value]||"暂无内容"),1)])]),p("div",Ry,[p("button",{class:"hx-inline",disabled:!u.loop&&!l.value,onClick:c[0]||(c[0]=m=>n(-1)),type:"button"},"上一页",8,Iy),p("span",null,x(u.items.length?l.value+1:0)+" / "+x(u.items.length),1),p("button",{class:"hx-inline",disabled:!u.loop&&l.value>=u.items.length-1,onClick:c[1]||(c[1]=m=>n(1)),type:"button"}," 下一页",8,jy),u.interval?(f(),y("button",{key:0,class:"hx-inline",onClick:c[2]||(c[2]=m=>o.value=!o.value),type:"button"},x(o.value?"播放":"暂停"),1)):D("v-if",!0)])],32))}}),Oy=["disabled"],Wk=L({__name:"HnPullRefresh",props:{refresh:{type:Function},scrollTop:{},threshold:{}},setup(e){const t=e,r=S("下拉或点击刷新"),s=S(!1),l=or(),{start:o,track:n,finish:a,reset:i,distance:d}=Tl("y",m=>{m>0&&c()},t.threshold||64);function u(m){!s.value&&!t.scrollTop?o(m):i()}async function c(){if(s.value)return;s.value=!0;const m=await l.run(t.refresh);s.value=!1,r.value=m.status==="success"?"已刷新，点击重载":"刷新失败，重试"}return(m,v)=>(f(),y("div",{onTouchstart:u,onTouchmove:v[0]||(v[0]=(...g)=>w(n)&&w(n)(...g)),onTouchend:v[1]||(v[1]=(...g)=>w(a)&&w(a)(...g)),onTouchcancel:v[2]||(v[2]=(...g)=>w(i)&&w(i)(...g))},[p("button",{class:"hx-inline",disabled:s.value,onClick:c,type:"button"},x(s.value?"刷新中":w(d)>0?"下拉 "+w(d)+"px":r.value),9,Oy),ae(m.$slots,"default")],32))}}),Fy={class:"hx-line"},Ny={key:0,class:"hx-space"},Gk=L({__name:"HnSwipeCell",props:{modelValue:{},itemKey:{},left:{},right:{},danger:{type:Boolean}},emits:["update:modelValue","action"],setup(e,{emit:t}){const r=e,s=t,l=S(!1);He(()=>r.modelValue,()=>l.value=!1);function o(u){l.value=!1,s("update:modelValue",u?r.itemKey:"")}const{start:n,finish:a,reset:i}=Tl("x",u=>o(u>0?r.left?"left":"":r.right?"right":""));function d(u){if(u==="right"&&r.danger&&!l.value){l.value=!0;return}s("action",u),o("")}return(u,c)=>(f(),y("div",{class:"hx-entry",onTouchstart:c[4]||(c[4]=(...m)=>w(n)&&w(n)(...m)),onTouchend:c[5]||(c[5]=(...m)=>w(a)&&w(a)(...m)),onTouchcancel:c[6]||(c[6]=(...m)=>w(i)&&w(i)(...m))},[p("div",Fy,[ae(u.$slots,"default"),p("button",{class:"hx-inline",onClick:c[0]||(c[0]=m=>o(u.modelValue===u.itemKey?"":u.right?"right":"left")),type:"button"},x(u.modelValue===u.itemKey?"收起":"操作"),1)]),u.modelValue===u.itemKey?(f(),y("div",Ny,[u.left&&!l.value?(f(),y("button",{key:0,class:"hx-inline",onClick:c[1]||(c[1]=m=>d("left")),type:"button"},x(u.left),1)):D("v-if",!0),u.right?(f(),y("button",{key:1,class:Y(["hx-inline",{"hx-destructive":u.danger}]),onClick:c[2]||(c[2]=m=>d("right")),type:"button"},x(l.value?"确认"+u.right:u.right),3)):D("v-if",!0),p("button",{class:"hx-inline",onClick:c[3]||(c[3]=m=>o("")),type:"button"},"取消")])):D("v-if",!0)],32))}}),Uy={class:"hx-heading"},Yk=L({__name:"HnNavBar",props:{title:{},fixed:{type:Boolean},back:{type:Boolean}},emits:["back"],setup(e,{emit:t}){const r=t;return(s,l)=>(f(),y("div",{class:Y({"hx-nav-placeholder":s.fixed})},[p("div",{class:Y(["hx-mobile-head",{"hx-fixed":s.fixed}])},[s.back?(f(),y("button",{key:0,class:"hx-inline",onClick:l[0]||(l[0]=o=>r("back")),type:"button"},"返回")):D("v-if",!0),p("span",Uy,x(s.title),1),ae(s.$slots,"actions")],2)],2))}}),zy={key:0,class:"hx-alert hx-line"},Ky={class:"hx-marquee"},Jk=L({__name:"HnNoticeBar",props:{message:{},scroll:{type:Boolean},closable:{type:Boolean}},emits:["close"],setup(e,{emit:t}){const r=t,s=S(!1),l=S(!1);return(o,n)=>l.value?D("v-if",!0):(f(),y("div",zy,[p("div",Ky,[p("div",{class:Y({"hx-running":o.scroll&&!s.value})},x(o.message),3)]),o.scroll?(f(),y("button",{key:0,class:"hx-inline",onClick:n[0]||(n[0]=a=>s.value=!s.value),type:"button"},x(s.value?"播放":"暂停"),1)):D("v-if",!0),o.closable?(f(),y("button",{key:1,class:"hx-inline",onClick:n[1]||(n[1]=a=>{l.value=!0,r("close")}),type:"button"}," 关闭 ")):D("v-if",!0)]))}}),Wy=["disabled"],Zk=L({__name:"HnLoadMore",props:{status:{}},emits:["load"],setup(e,{emit:t}){const r=e,s=t,l={ready:"加载更多",loading:"加载中…",end:"没有更多了",error:"加载失败，重试"};function o(){(r.status==="ready"||r.status==="error")&&s("load")}return(n,a)=>(f(),y("button",{class:"hx-inline",disabled:n.status==="loading"||n.status==="end",onClick:o,type:"button"},x(l[n.status]),9,Wy))}}),Gy={class:"hx-line"},Yy=["onClick"],Jy=["disabled","onClick"],Zy=["onClick"],Xy=["disabled"],Xk=L({__name:"HnPicker",props:{modelValue:{},label:{},columns:{},step:{}},emits:["update:modelValue"],setup(e,{emit:t}){const r=e,s=t,l=S(!1),o=S([]);function n(){o.value=r.columns.map((u,c)=>{var m;return r.modelValue[c]||((m=u.find(v=>!v.disabled))==null?void 0:m.label)||""}),l.value=!0}const a=z(()=>r.columns.length>0&&r.columns.every((u,c)=>u.some(m=>!m.disabled&&m.label===o.value[c])));function i(){a.value&&(s("update:modelValue",o.value.slice()),l.value=!1)}function d(u,c){const m=r.columns[u].filter(g=>!g.disabled).map(g=>g.label);if(!m.length)return;const v=m.indexOf(o.value[u]);o.value[u]=m[Math.max(0,Math.min(m.length-1,v+c*Math.max(1,Math.floor(r.step||1))))]}return(u,c)=>(f(),y("div",null,[p("button",{class:"hx-btn",onClick:n,type:"button"},x(u.label)+" · "+x(u.modelValue.join(" / ")),1),X(An,{"model-value":l.value,position:"bottom",title:u.label,onCancel:c[0]||(c[0]=m=>l.value=!1)},{default:br(()=>[p("div",Gy,[(f(!0),y(F,null,K(u.columns,(m,v)=>(f(),y("div",{key:v,class:"hx-wheel"},[p("button",{class:"hx-inline",onClick:g=>d(v,-1),type:"button"},"上一项",8,Yy),(f(!0),y(F,null,K(m,g=>(f(),y("button",{key:g.label,class:Y(["hx-btn",{"hx-primary":o.value[v]===g.label}]),disabled:g.disabled,onClick:h=>o.value[v]=g.label,type:"button"},x(g.label),11,Jy))),128)),p("button",{class:"hx-inline",onClick:g=>d(v,1),type:"button"},"下一项",8,Zy)]))),128))]),p("button",{class:"hx-btn hx-primary",disabled:!a.value,onClick:i,type:"button"},"确认",8,Xy)]),_:1},8,["model-value","title"])]))}}),Qy=(e,t)=>{const r=e.__vccOpts||e;for(const[s,l]of t)r[s]=l;return r},ev={},tv={class:"stack",viewBox:"0 0 620 465",fill:"none","aria-hidden":"true"};function rv(e,t){return f(),y("svg",tv,[...t[0]||(t[0]=[Ii('<defs><linearGradient id="edge"><stop stop-color="#7da6ff"></stop><stop offset=".12" stop-color="#dcefff"></stop><stop offset=".43" stop-color="#90bcff"></stop><stop offset=".5" stop-color="#588ffe"></stop><stop offset=".63" stop-color="#accfff"></stop><stop offset="1" stop-color="#447fff"></stop></linearGradient><linearGradient id="ice" x2=".8" y2="1"><stop stop-color="#fff"></stop><stop offset=".65" stop-color="#e3f1ff"></stop><stop offset="1" stop-color="#bdd7ff"></stop></linearGradient><linearGradient id="face" x1=".1" y1="0" x2=".8" y2="1"><stop stop-color="#fff"></stop><stop offset=".62" stop-color="#f9fcff"></stop><stop offset="1" stop-color="#dfebff"></stop></linearGradient><linearGradient id="blue" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="#83ccff"></stop><stop offset=".45" stop-color="#418fff"></stop><stop offset="1" stop-color="#2455ea"></stop></linearGradient><linearGradient id="rim"><stop stop-color="#599cff"></stop><stop offset=".45" stop-color="#2466f9"></stop><stop offset=".5" stop-color="#1744c9"></stop><stop offset="1" stop-color="#153eae"></stop></linearGradient><radialGradient id="fade"><stop offset=".38" stop-color="white"></stop><stop offset="1" stop-color="white" stop-opacity="0"></stop></radialGradient><mask id="mesh"><ellipse cx="310" cy="242" rx="310" ry="222" fill="url(#fade)"></ellipse></mask><pattern id="wire" patternUnits="userSpaceOnUse" width="94" height="48"><path d="M0 0 94 48 M0 48 94 0" stroke="#89adf9" stroke-width=".8"></path></pattern><filter id="shadow" x="-60%" y="-90%" width="230%" height="300%"><feGaussianBlur stdDeviation="18"></feGaussianBlur></filter><path id="plate" d="M127 182Q104 170 127 158L287 75Q310 63 333 75L493 158Q516 170 493 182L333 265Q310 277 287 265Z"></path><path id="side" d="M115.5 170V186Q115 192 127 198L287 281Q310 293 333 281L493 198Q505 192 504.5 186V170L310 266Z"></path><g id="point"><circle r="10" fill="#639eff" opacity=".14"></circle><circle r="5.5" fill="#578cf6" stroke="white" stroke-width="2"></circle></g></defs><g mask="url(#mesh)"><path fill="url(#wire)" opacity=".42" d="M0 0H620V465H0Z"></path><path d="M0 72 144 146 387 22M0 385 104 332 245 404 596 225 620 237M217 444 83 376V264L452 76 620 162" stroke="#659bff" stroke-dasharray="4 5"></path></g><path d="M45 226 119 264 119 301 191 338 M439 119 534 71 582 96 M439 338 530 292V256L591 225" stroke="#88afff" opacity=".7"></path><use href="#point" x="45" y="226"></use><use href="#point" x="534" y="71"></use><use href="#point" x="530" y="292"></use><g fill="#346aef" filter="url(#shadow)"><use href="#plate" y="141" opacity=".31"></use></g><g transform="translate(0 110)"><use href="#side" fill="url(#edge)"></use><use href="#plate" fill="url(#ice)" stroke="#fff" stroke-width="2"></use><use href="#plate" fill="#2764ff" transform="translate(47 40) scale(.85)" opacity=".6" filter="url(#shadow)"></use></g><g transform="translate(0 53)"><use href="#side" fill="url(#rim)"></use><use href="#plate" fill="url(#blue)" stroke="#8fd4ff" stroke-width="2"></use><use href="#plate" fill="#173fa4" transform="translate(47 32) scale(.85)" opacity=".6" filter="url(#shadow)"></use><path d="M396 242 441 219" stroke="#92ddff" stroke-width="3" stroke-linecap="round"></path></g><g class="top-tile"><use href="#side" fill="url(#edge)"></use><use href="#plate" fill="url(#face)" stroke="white" stroke-width="2"></use><use href="#plate" transform="translate(10 5.5) scale(.968)" stroke="#cbdfff"></use><g transform="translate(309 172) matrix(1.55 .34 -.45 1.15 0 0) translate(-64 -64)"><image href="'+Cn+'" width="128" height="128"></image></g></g><g stroke="#639aff" stroke-width="2" stroke-linecap="round"><path d="M98 107h14m-7-7v14M547 181h12m-6-6v12M165 373h12m-6-6v12M469 375h8m-4-4v8"></path></g>',11)])])}const sv=Qy(ev,[["render",rv]]),lv={class:"snippet"},ov={class:"codebar"},nv={role:"status"},Dt={__name:"Snippet",props:{code:String,label:{type:String,default:"Vue"}},setup(e){const t=e,r=S(""),s=S();let l;const o=z(()=>t.code.split(/("[^"\n]*"|'[^'\n]*'|<\/?[\w-]+|\b(?:import|const|from|ref|true|false|return)\b|[\w@:-]+(?==))/g));async function n(){clearTimeout(l);try{await navigator.clipboard.writeText(t.code),r.value="已复制"}catch{const a=document.createRange();a.selectNodeContents(s.value);const i=window.getSelection();i.removeAllRanges(),i.addRange(a),r.value="请手动复制"}l=setTimeout(()=>r.value="",2500)}return Hl(()=>clearTimeout(l)),(a,i)=>(f(),y("div",lv,[p("div",ov,[X(Ve,{name:"code"}),Q(x(e.label),1),p("button",{onClick:n,"aria-label":"复制代码"},[p("span",nv,x(r.value),1),X(Ve,{name:r.value==="已复制"?"check":"copy"},null,8,["name"])])]),p("pre",{ref_key:"pre",ref:s,tabindex:"0"},[p("code",null,[(f(!0),y(F,null,K(o.value,(d,u)=>(f(),y("span",{key:u,class:Y(u%2?d.startsWith("<")?"tag":/^["']/.test(d)?"str":"kw":"")},x(d),3))),128))])],512)]))}},av={class:"hero"},iv={class:"wrap intro"},uv={class:"pitch"},dv=["href"],cv={class:"actions"},pv=["href"],fv=["href"],mv={class:"wrap playground"},yv={class:"heading"},vv=["href"],hv={class:"labbox"},kv={class:"tabs"},gv=["aria-pressed","onClick"],bv={class:"split"},xv={class:"stage"},_v={key:0,class:"buttons"},qv={role:"status"},Hv={key:1,class:"mini"},wv=["href"],$v={__name:"Home",props:{dark:Boolean},setup(e){const r=["Button","Switch","Slider","Rating","DatePicker","Select"].map(m=>Qe.find(v=>v.name==="Hn"+m)),s=S(0),l=S(0),o=S(!0),n=S(65),a=S(4),i=S(""),d=S("随笔"),u=[`<HnButton primary label="主要按钮" @click="count++" />
<HnButton label="重置" @click="count = 0" />
<HnButton disabled label="禁用按钮" />`,'<HnSwitch v-model="enabled" label="更新提醒" />','<HnSlider v-model="volume" label="音量" />','<HnRating v-model="stars" label="评分" clearable />','<HnDatePicker v-model="date" label="发布日期" />',`<HnSelect v-model="category" label="分类"
  :options="['随笔', '旅行', '摄影']" />`],c=z(()=>u[s.value]);return(m,v)=>(f(),y(F,null,[p("section",av,[p("div",iv,[p("div",uv,[p("a",{class:"version",href:w(Te)("/changelog/")},[v[7]||(v[7]=p("i",null,null,-1)),Q("v"+x(w(Bt))+" 正式版 ",1),X(Ve,{name:"next"})],8,dv),v[12]||(v[12]=p("h1",null,[p("b",null,"Vuno JS"),Q("一套源码，适配多端。")],-1)),p("p",null,[Q(" 基于 Vue 3 的跨端 UI 组件库，提供 "+x(w(Qe).length)+" 个组件与 "+x(w(Sn).length)+" 个页面模板，",1),v[8]||(v[8]=p("br",{class:"desktop"},null,-1)),v[9]||(v[9]=Q("支持 PC Web、移动 H5 和微信小程序。 ",-1))]),p("div",cv,[p("a",{class:"cta",href:w(Te)("/guide/")},[v[10]||(v[10]=Q("快速开始 ",-1)),X(Ve,{name:"arrow"})],8,pv),p("a",{class:"cta outline",href:w(Te)("/components/")},[X(Ve,{name:"grid"}),v[11]||(v[11]=Q("浏览组件",-1))],8,fv)])]),X(sv)])]),p("section",mv,[p("div",yv,[v[13]||(v[13]=p("h2",null,"组件体验",-1)),p("a",{href:w(Te)("/components/")},[Q("查看全部 "+x(w(Qe).length)+" 个组件 ",1),X(Ve,{name:"arrow"})],8,vv)]),p("div",hv,[p("div",kv,[(f(!0),y(F,null,K(w(r),(g,h)=>(f(),y("button",{key:g.name,"aria-pressed":h===s.value,onClick:b=>s.value=h},x(g.title),9,gv))),128))]),p("div",bv,[p("div",xv,[s.value===0?(f(),y("div",_v,[X(w(zr),{primary:"",label:"主要按钮",onClick:v[0]||(v[0]=g=>l.value++)}),X(w(zr),{label:"重置",onClick:v[1]||(v[1]=g=>l.value=0)}),X(w(zr),{disabled:"",label:"禁用按钮"}),p("span",qv,"已点击 "+x(l.value)+" 次",1)])):(f(),y("div",Hv,[s.value===1?(f(),Le(w(Lc),{key:0,modelValue:o.value,"onUpdate:modelValue":v[2]||(v[2]=g=>o.value=g),label:"更新提醒"},null,8,["modelValue"])):D("v-if",!0),s.value===2?(f(),Le(w(gp),{key:1,modelValue:n.value,"onUpdate:modelValue":v[3]||(v[3]=g=>n.value=g),label:"音量"},null,8,["modelValue"])):D("v-if",!0),s.value===3?(f(),Le(w(Bp),{key:2,modelValue:a.value,"onUpdate:modelValue":v[4]||(v[4]=g=>a.value=g),label:"评分",clearable:""},null,8,["modelValue"])):D("v-if",!0),s.value===4?(f(),Le(w(Vd),{key:3,modelValue:i.value,"onUpdate:modelValue":v[5]||(v[5]=g=>i.value=g),label:"发布日期"},null,8,["modelValue"])):D("v-if",!0),s.value===5?(f(),Le(w(sd),{key:4,modelValue:d.value,"onUpdate:modelValue":v[6]||(v[6]=g=>d.value=g),label:"分类",options:["随笔","旅行","摄影"]},null,8,["modelValue"])):D("v-if",!0)]))]),X(Dt,{code:c.value,label:w(r)[s.value].name+".vue"},null,8,["code","label"])])]),p("a",{class:"more",href:w(Te)(w(r)[s.value].url)},[Q(x(w(r)[s.value].title)+"组件完整示例与 API ",1),X(Ve,{name:"arrow"})],8,wv)])],64))}},Vv="modulepreload",Pv=function(e){return"/VunoJS/"+e},ko={},I=function(t,r,s){let l=Promise.resolve();if(r&&r.length>0){document.getElementsByTagName("link");const o=document.querySelector("meta[property=csp-nonce]"),n=(o==null?void 0:o.nonce)||(o==null?void 0:o.getAttribute("nonce"));l=Promise.all(r.map(a=>{if(a=Pv(a),a in ko)return;ko[a]=!0;const i=a.endsWith(".css"),d=i?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${a}"]${d}`))return;const u=document.createElement("link");if(u.rel=i?"stylesheet":Vv,i||(u.as="script",u.crossOrigin=""),u.href=a,n&&u.setAttribute("nonce",n),document.head.appendChild(u),i)return new Promise((c,m)=>{u.addEventListener("load",c),u.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${a}`)))})}))}return l.then(()=>t()).catch(o=>{const n=new Event("vite:preloadError",{cancelable:!0});if(n.payload=o,window.dispatchEvent(n),!n.defaultPrevented)throw o})},Tv=["aria-expanded"],Cv=["href"],Sv=["href","aria-current"],Ev={key:0},Dv={key:1,class:"detail"},Mv={class:"crumb"},Av=["href"],Bv={class:"heading"},Lv={key:0},Rv={class:"preview"},Iv={key:0},jv=["href"],Ov={class:"heading"},Fv={class:"picker"},Nv=["onClick","aria-pressed"],Uv={key:0},zv={key:0},Kv={key:0},Wv={key:0},Gv={key:1},Yv={key:2},Jv={class:"tiles"},Zv=["href"],Xv={key:0},Qv={__name:"Catalog",props:{path:String,dark:Boolean},setup(e){const t=e,r=Qe.find(v=>v.url===t.path),s=Object.assign({"../src/catalog/DemoActionSheet.vue":()=>I(()=>import("./DemoActionSheet-CrP08J3Y.js"),__vite__mapDeps([0,1])),"../src/catalog/DemoAlert.vue":()=>I(()=>import("./DemoAlert-CtHxsWVJ.js"),__vite__mapDeps([2,3])),"../src/catalog/DemoAnchor.vue":()=>I(()=>import("./DemoAnchor-11lbBsta.js"),__vite__mapDeps([4,5])),"../src/catalog/DemoAuth.vue":()=>I(()=>import("./DemoAuth-L1caQ6cu.js"),__vite__mapDeps([6,7])),"../src/catalog/DemoAvatar.vue":()=>I(()=>import("./DemoAvatar-BP7YOJtZ.js"),__vite__mapDeps([8,9])),"../src/catalog/DemoBackTop.vue":()=>I(()=>import("./DemoBackTop-DWdPlgOw.js"),__vite__mapDeps([10,11])),"../src/catalog/DemoBadge.vue":()=>I(()=>import("./DemoBadge-BjrB6mbz.js"),__vite__mapDeps([12,13])),"../src/catalog/DemoBreadcrumb.vue":()=>I(()=>import("./DemoBreadcrumb-jMlvQtz2.js"),__vite__mapDeps([14,15])),"../src/catalog/DemoButton.vue":()=>I(()=>import("./DemoButton-CzIryBIL.js"),__vite__mapDeps([16,17])),"../src/catalog/DemoCalendar.vue":()=>I(()=>import("./DemoCalendar-Cq6IbRrX.js"),__vite__mapDeps([18,19])),"../src/catalog/DemoCard.vue":()=>I(()=>import("./DemoCard-Dw9m7k5j.js"),__vite__mapDeps([20,21])),"../src/catalog/DemoCascader.vue":()=>I(()=>import("./DemoCascader-9PDCh4-H.js"),__vite__mapDeps([22,23])),"../src/catalog/DemoCheckbox.vue":()=>I(()=>import("./DemoCheckbox-DVltr8gN.js"),__vite__mapDeps([24,25])),"../src/catalog/DemoCollapse.vue":()=>I(()=>import("./DemoCollapse-ZImF7SNL.js"),__vite__mapDeps([26,27])),"../src/catalog/DemoContainer.vue":()=>I(()=>import("./DemoContainer-Dko_6wTW.js"),__vite__mapDeps([28,29])),"../src/catalog/DemoDatePicker.vue":()=>I(()=>import("./DemoDatePicker-eHpRFTA7.js"),__vite__mapDeps([30,31])),"../src/catalog/DemoDescriptions.vue":()=>I(()=>import("./DemoDescriptions-B9nxs6Hu.js"),__vite__mapDeps([32,33])),"../src/catalog/DemoDialog.vue":()=>I(()=>import("./DemoDialog-WLYYC6yq.js"),__vite__mapDeps([34,35])),"../src/catalog/DemoDivider.vue":()=>I(()=>import("./DemoDivider-BL8eBfRB.js"),__vite__mapDeps([36,37])),"../src/catalog/DemoDrawer.vue":()=>I(()=>import("./DemoDrawer-DKv20htu.js"),__vite__mapDeps([38,39])),"../src/catalog/DemoDropdown.vue":()=>I(()=>import("./DemoDropdown-DW3XBDb4.js"),__vite__mapDeps([40,41])),"../src/catalog/DemoDynamicForm.vue":()=>I(()=>import("./DemoDynamicForm-A9Tc7YPK.js"),__vite__mapDeps([42,43])),"../src/catalog/DemoEmpty.vue":()=>I(()=>import("./DemoEmpty-CxZzGrls.js"),__vite__mapDeps([44,45])),"../src/catalog/DemoForm.vue":()=>I(()=>import("./DemoForm-DSSSLoLn.js"),__vite__mapDeps([46,47])),"../src/catalog/DemoGrid.vue":()=>I(()=>import("./DemoGrid-CrPhZE46.js"),__vite__mapDeps([48,49])),"../src/catalog/DemoIcon.vue":()=>I(()=>import("./DemoIcon-CT_AICHo.js"),__vite__mapDeps([50,51])),"../src/catalog/DemoImage.vue":()=>I(()=>import("./DemoImage-DDEQhzyQ.js"),__vite__mapDeps([52,53])),"../src/catalog/DemoInput.vue":()=>I(()=>import("./DemoInput-DGX8l3-r.js"),__vite__mapDeps([54,55])),"../src/catalog/DemoInputNumber.vue":()=>I(()=>import("./DemoInputNumber-C9-mjZzG.js"),__vite__mapDeps([56,57])),"../src/catalog/DemoLink.vue":()=>I(()=>import("./DemoLink-WLvAm9jT.js"),__vite__mapDeps([58,59])),"../src/catalog/DemoList.vue":()=>I(()=>import("./DemoList-C1kXIKkP.js"),__vite__mapDeps([60,61])),"../src/catalog/DemoLoadMore.vue":()=>I(()=>import("./DemoLoadMore-b4ylIxOM.js"),__vite__mapDeps([62,63])),"../src/catalog/DemoLoading.vue":()=>I(()=>import("./DemoLoading-7ubhJHU7.js"),__vite__mapDeps([64,65])),"../src/catalog/DemoMenu.vue":()=>I(()=>import("./DemoMenu-D3vU6x-M.js"),__vite__mapDeps([66,67])),"../src/catalog/DemoNavBar.vue":()=>I(()=>import("./DemoNavBar-DnjiYUOW.js"),__vite__mapDeps([68,69])),"../src/catalog/DemoNoticeBar.vue":()=>I(()=>import("./DemoNoticeBar-DCI1W0Er.js"),__vite__mapDeps([70,71])),"../src/catalog/DemoNotification.vue":()=>I(()=>import("./DemoNotification-B90RhEuP.js"),__vite__mapDeps([72,73])),"../src/catalog/DemoPageHeader.vue":()=>I(()=>import("./DemoPageHeader-DTy66Kxp.js"),__vite__mapDeps([74,75])),"../src/catalog/DemoPagination.vue":()=>I(()=>import("./DemoPagination-D_grwe3M.js"),__vite__mapDeps([76,77])),"../src/catalog/DemoPicker.vue":()=>I(()=>import("./DemoPicker-CD9YIfbT.js"),__vite__mapDeps([78,79])),"../src/catalog/DemoPopconfirm.vue":()=>I(()=>import("./DemoPopconfirm-Cu7dctKs.js"),__vite__mapDeps([80,81])),"../src/catalog/DemoPopover.vue":()=>I(()=>import("./DemoPopover-B5voxJUZ.js"),__vite__mapDeps([82,83])),"../src/catalog/DemoPopup.vue":()=>I(()=>import("./DemoPopup-njXVTGzK.js"),__vite__mapDeps([84,85])),"../src/catalog/DemoProForm.vue":()=>I(()=>import("./DemoProForm-_mNuoqi0.js"),__vite__mapDeps([86,87])),"../src/catalog/DemoProTable.vue":()=>I(()=>import("./DemoProTable-C0rYJTV4.js"),__vite__mapDeps([88,89])),"../src/catalog/DemoProgress.vue":()=>I(()=>import("./DemoProgress-BBhT_AOX.js"),__vite__mapDeps([90,91])),"../src/catalog/DemoPullRefresh.vue":()=>I(()=>import("./DemoPullRefresh-3G2PGTOr.js"),__vite__mapDeps([92,93])),"../src/catalog/DemoRadio.vue":()=>I(()=>import("./DemoRadio-BuoiMe2z.js"),__vite__mapDeps([94,95])),"../src/catalog/DemoRating.vue":()=>I(()=>import("./DemoRating-YDTkLhG7.js"),__vite__mapDeps([96,97])),"../src/catalog/DemoResponsive.vue":()=>I(()=>import("./DemoResponsive-D8oson5Z.js"),__vite__mapDeps([98,99])),"../src/catalog/DemoResult.vue":()=>I(()=>import("./DemoResult-C7eIvZYs.js"),__vite__mapDeps([100,101])),"../src/catalog/DemoSearchForm.vue":()=>I(()=>import("./DemoSearchForm-BnbUCqvt.js"),__vite__mapDeps([102,103])),"../src/catalog/DemoSearchSelect.vue":()=>I(()=>import("./DemoSearchSelect-DA2s9kR1.js"),__vite__mapDeps([104,105])),"../src/catalog/DemoSegmented.vue":()=>I(()=>import("./DemoSegmented-DxYoGqIR.js"),__vite__mapDeps([106,107])),"../src/catalog/DemoSelect.vue":()=>I(()=>import("./DemoSelect-D9E2TyFN.js"),__vite__mapDeps([108,109])),"../src/catalog/DemoSidebar.vue":()=>I(()=>import("./DemoSidebar-C8YIRvZ2.js"),__vite__mapDeps([110,111])),"../src/catalog/DemoSkeleton.vue":()=>I(()=>import("./DemoSkeleton-CA-Fs2IO.js"),__vite__mapDeps([112,113])),"../src/catalog/DemoSlider.vue":()=>I(()=>import("./DemoSlider-eu-cL0B_.js"),__vite__mapDeps([114,115])),"../src/catalog/DemoSpace.vue":()=>I(()=>import("./DemoSpace-MvSWoeZk.js"),__vite__mapDeps([116,117])),"../src/catalog/DemoSplitter.vue":()=>I(()=>import("./DemoSplitter-BfeH7kTZ.js"),__vite__mapDeps([118,119])),"../src/catalog/DemoStatistic.vue":()=>I(()=>import("./DemoStatistic-BzZvv--W.js"),__vite__mapDeps([120,121])),"../src/catalog/DemoSteps.vue":()=>I(()=>import("./DemoSteps-ChtDTmSZ.js"),__vite__mapDeps([122,123])),"../src/catalog/DemoSwipeCell.vue":()=>I(()=>import("./DemoSwipeCell-o2dxFHGH.js"),__vite__mapDeps([124,125])),"../src/catalog/DemoSwiper.vue":()=>I(()=>import("./DemoSwiper-BueMTcz2.js"),__vite__mapDeps([126,127])),"../src/catalog/DemoSwitch.vue":()=>I(()=>import("./DemoSwitch-DJkCMBHu.js"),__vite__mapDeps([128,129])),"../src/catalog/DemoTabBar.vue":()=>I(()=>import("./DemoTabBar-mX8_80Tq.js"),__vite__mapDeps([130,131])),"../src/catalog/DemoTable.vue":()=>I(()=>import("./DemoTable-BSMpp2SN.js"),__vite__mapDeps([132,133])),"../src/catalog/DemoTabs.vue":()=>I(()=>import("./DemoTabs-Dp9Qn7B8.js"),__vite__mapDeps([134,135])),"../src/catalog/DemoTag.vue":()=>I(()=>import("./DemoTag-BqR6_Jgo.js"),__vite__mapDeps([136,137])),"../src/catalog/DemoTextarea.vue":()=>I(()=>import("./DemoTextarea-BBvB-0Db.js"),__vite__mapDeps([138,139])),"../src/catalog/DemoTimePicker.vue":()=>I(()=>import("./DemoTimePicker-ZexVkROw.js"),__vite__mapDeps([140,141])),"../src/catalog/DemoTimeline.vue":()=>I(()=>import("./DemoTimeline-iuW9Wuy-.js"),__vite__mapDeps([142,143])),"../src/catalog/DemoToast.vue":()=>I(()=>import("./DemoToast-ChVeDH1F.js"),__vite__mapDeps([144,145])),"../src/catalog/DemoTooltip.vue":()=>I(()=>import("./DemoTooltip-BmoqzTkv.js"),__vite__mapDeps([146,147])),"../src/catalog/DemoTour.vue":()=>I(()=>import("./DemoTour-CQYi2_q7.js"),__vite__mapDeps([148,149])),"../src/catalog/DemoTransfer.vue":()=>I(()=>import("./DemoTransfer-goDiHomq.js"),__vite__mapDeps([150,151])),"../src/catalog/DemoTree.vue":()=>I(()=>import("./DemoTree-BUTfsewO.js"),__vite__mapDeps([152,153])),"../src/catalog/DemoTreeSelect.vue":()=>I(()=>import("./DemoTreeSelect-9VhFD2Hu.js"),__vite__mapDeps([154,155])),"../src/catalog/DemoTypography.vue":()=>I(()=>import("./DemoTypography-BTuY4fy8.js"),__vite__mapDeps([156,157])),"../src/catalog/DemoUpload.vue":()=>I(()=>import("./DemoUpload-D1soFceP.js"),__vite__mapDeps([158,159])),"../src/catalog/DemoVirtualList.vue":()=>I(()=>import("./DemoVirtualList-BcrILhqd.js"),__vite__mapDeps([160,161])),"../src/catalog/DemoYearMonthPicker.vue":()=>I(()=>import("./DemoYearMonthPicker-3P8Bop43.js"),__vite__mapDeps([162,163]))}),l=S(""),o=S("Vue 3"),n=S(0),a=S(!1),i=S(!1),d=S(!1),u=z(()=>Pu.map(v=>({group:v,entries:Qe.filter(g=>g.group===v&&En(g,l.value))})).filter(v=>v.entries.length));function c(){const v=s["../src/catalog/Demo"+r.name.slice(2)+".vue"];return Ya({loader:v,onError(g,h,b){i.value=!0,b()}})}const m=r&&c();return wt(()=>{a.value=!0;const v=document.querySelector("aside [aria-current]"),g=document.querySelector(".library aside");v&&g&&v.offsetTop>g.clientHeight-50&&(g.scrollTop=v.offsetTop-120)}),(v,g)=>(f(),y("div",{class:Y(["wrap library",{overview:!w(r)}])},[p("button",{class:"catalog-menu outline",onClick:g[0]||(g[0]=h=>d.value=!d.value),"aria-expanded":d.value},[X(Ve,{name:"list"}),g[5]||(g[5]=Q("组件目录 ",-1))],8,Tv),w(r)?(f(),y("aside",{key:0,class:Y({expanded:d.value})},[p("a",{href:w(Te)("/components/"),class:"all"},"全部组件 · "+x(w(Qe).length),9,Cv),Xt(p("input",{type:"search","onUpdate:modelValue":g[1]||(g[1]=h=>l.value=h),placeholder:"查找组件","aria-label":"查找组件"},null,512),[[ll,l.value]]),(f(!0),y(F,null,K(u.value,h=>(f(),y("section",{key:h.group},[p("h3",null,x(h.group),1),(f(!0),y(F,null,K(h.entries,b=>(f(),y("a",{href:w(Te)(b.url),key:b.name,"aria-current":b===w(r)?"page":null},[Q(x(b.title)+" ",1),p("small",null,x(b.name.slice(2)),1)],8,Sv))),128))]))),128)),u.value.length?D("v-if",!0):(f(),y("p",Ev,"无匹配组件"))],2)):D("v-if",!0),w(r)?(f(),y("article",Dv,[p("div",Mv,[p("a",{href:w(Te)("/components/")},"组件",8,Av),Q(" / "+x(w(r).group),1)]),p("h1",null,[Q(x(w(r).title)+" ",1),p("small",null,x(w(r).name),1)]),p("p",null,x(w(r).platform),1),p("div",Bv,[p("h2",null,[g[6]||(g[6]=Q(" 在线演示 ",-1)),w(ol)!==w(Bt)?(f(),y("small",Lv,"v"+x(w(ol)),1)):D("v-if",!0)]),p("button",{onClick:g[2]||(g[2]=h=>n.value++)},[X(Ve,{name:"reset"}),g[7]||(g[7]=Q("重置示例",-1))])]),p("div",Rv,[i.value?(f(),y("p",Iv,[g[8]||(g[8]=Q("加载失败，请检查网络后",-1)),p("a",{href:w(Te)(w(r).url)},"重新加载",8,jv),g[9]||(g[9]=Q("。",-1))])):a.value?(f(),Le(Si,{key:1},{fallback:br(()=>[...g[10]||(g[10]=[Q("示例加载中…",-1)])]),default:br(()=>[(f(),Le(w(m),{key:n.value,dark:e.dark,class:"sample"},null,8,["dark"]))]),_:1})):D("v-if",!0),g[11]||(g[11]=p("noscript",null,"请启用 JavaScript 运行示例。",-1))]),p("div",Ov,[g[12]||(g[12]=p("h2",null,"示例代码",-1)),p("div",Fv,[(f(),y(F,null,K(["Vue 3","uni-app"],h=>p("button",{key:h,onClick:b=>o.value=h,"aria-pressed":o.value===h},x(h),9,Nv)),64))])]),(f(),Le(Dt,{key:o.value,label:o.value,code:o.value==="Vue 3"?w(r).code:w(r).uni},null,8,["label","code"])),o.value==="uni-app"?(f(),y("p",Uv," 此处提供 H5 和微信小程序源码。上方在线演示运行在 Vue 3 浏览器环境。 ")):D("v-if",!0),g[14]||(g[14]=p("h2",null,"API",-1)),(f(!0),y(F,null,K([["属性",w(r).props],["事件",w(r).events]],([h,b])=>(f(),y("section",{key:h},[p("h3",null,x(h),1),b.length?(f(),y("table",zv,[p("thead",null,[p("tr",null,[g[13]||(g[13]=p("th",null,"名称",-1)),p("th",null,x(h==="属性"?"类型":"参数"),1),h==="属性"?(f(),y("th",Kv,"是否必填")):D("v-if",!0)])]),p("tbody",null,[(f(!0),y(F,null,K(b,H=>(f(),y("tr",{key:H.key},[p("td",null,x(H.key),1),p("td",null,x(H.type),1),h==="属性"?(f(),y("td",Wv,x(H.required?"必填":"可选"),1)):D("v-if",!0)]))),128))])])):(f(),y("p",Gv,"无自定义"+x(h),1))]))),128)),g[15]||(g[15]=p("h3",null,"插槽",-1)),p("p",null,x(w(r).slots.join("、")||"无插槽"),1),g[16]||(g[16]=p("h3",null,"使用提示",-1)),p("p",null,x(w(r).error),1)])):(f(),y("article",Yv,[g[18]||(g[18]=p("h1",null,"组件总览",-1)),p("p",null,"共 "+x(w(Qe).length)+" 个组件，选择组件查看在线演示、源码和 API。",1),Xt(p("input",{type:"search","onUpdate:modelValue":g[3]||(g[3]=h=>l.value=h),placeholder:"输入名称、分类或英文名","aria-label":"查找组件"},null,512),[[ll,l.value]]),(f(!0),y(F,null,K(u.value,h=>(f(),y("section",{key:h.group},[p("h2",null,[Q(x(h.group)+" ",1),p("small",null,x(h.entries.length),1)]),p("div",Jv,[(f(!0),y(F,null,K(h.entries,b=>(f(),y("a",{href:w(Te)(b.url),key:b.name},[Q(x(b.title),1),p("small",null,x(b.name),1),X(Ve,{name:"next"})],8,Zv))),128))])]))),128)),u.value.length?D("v-if",!0):(f(),y("p",Xv,[g[17]||(g[17]=Q("没有匹配项。",-1)),p("button",{onClick:g[4]||(g[4]=h=>l.value="")},"清空搜索")]))]))],2))}},eh={key:0,class:"wrap article examples"},th={class:"tiles"},rh=["href"],sh={key:1,class:"wrap library"},lh={class:"page-nav"},oh=["href","aria-current"],nh={key:0,class:"detail"},ah={class:"picker"},ih=["aria-pressed","onClick"],uh=["href"],dh=["href"],ch=["href"],ph=["href"],fh={key:1,class:"detail"},mh=["href"],yh={key:2,class:"detail"},vh=["href"],hh={__name:"Pages",props:{path:String,dark:Boolean},setup(e){const t=S("Vue 3"),r=S(!1),s=Qe.find(o=>o.name==="HnSwitch"),l=os+"/releases/download/v"+Bt+"/";return(o,n)=>e.path==="/examples/"?(f(),y("section",eh,[n[1]||(n[1]=p("h1",null,"页面模板",-1)),n[2]||(n[2]=p("p",null," 在新标签页中打开 Vue 3 示例。登录、数据和发布均为本地模拟，请勿输入真实身份信息或选择私人文件。 ",-1)),p("div",th,[(f(!0),y(F,null,K(w(Sn),([a,i,d,u])=>(f(),y("a",{key:a,href:w(Te)("/play/#/"+a),target:"_blank",rel:"noopener"},[X(Ve,{name:u},null,8,["name"]),p("h2",null,x(i),1),p("p",null,x(d),1),X(Ve,{name:"external"})],8,rh))),128))])])):(f(),y("div",sh,[p("aside",lh,[(f(!0),y(F,null,K(w(ns),([a,,i])=>(f(),y("a",{key:a,href:w(Te)(a),"aria-current":a===e.path?"page":null},x(i),9,oh))),128))]),e.path==="/guide/"?(f(),y("article",nh,[n[7]||(n[7]=p("h1",null,"快速开始",-1)),p("p",null," Vuno JS v"+x(w(Bt))+" 支持 Vue 3.4.21 及以上的 Vue 3 项目。请使用已有的 Vue 3 或 uni-app Vue 3 工程，按目标平台选择对应的安装包。 ",1),p("div",ah,[(f(),y(F,null,K(["Vue 3","uni-app"],a=>p("button",{key:a,"aria-pressed":t.value===a,onClick:i=>t.value=a},x(a),9,ih)),64))]),n[8]||(n[8]=p("h2",null,"1. 下载并安装",-1)),p("p",null,[Q(x(t.value==="Vue 3"?"适用于普通 Vue 3 网页和 PC Web。":"适用于使用 Vue 3 的 uni-app H5 和微信小程序。")+" 从 ",1),p("a",{href:w(vo)},"GitHub Release",8,uh),n[3]||(n[3]=Q(" 下载压缩包，放在项目根目录，无需解压。当前未发布到 npm 注册表。 ",-1))]),p("a",{class:"cta",href:l+"vunojs-"+(t.value==="Vue 3"?"vue":"uni")+"-"+w(Bt)+".tgz"},[Q("下载 "+x(t.value)+" 安装包 ",1),X(Ve,{name:"arrow"})],8,dh),p("p",null,[n[4]||(n[4]=Q("可对照 ",-1)),p("a",{href:l+"SHA256SUMS"},"SHA256SUMS",8,ch),n[5]||(n[5]=Q(" 核对文件摘要，然后在项目根目录执行",-1))]),X(Dt,{label:"终端",code:"npm install ./vunojs-"+(t.value==="Vue 3"?"vue":"uni")+"-"+w(Bt)+".tgz"},null,8,["code"]),n[9]||(n[9]=p("h2",null,"2. 引入样式",-1)),p("p",null,x(t.value==="Vue 3"?"在应用入口 main.js 或 main.ts 中导入一次公共样式。":"在 App.vue 的全局样式块中导入样式。请勿添加 scoped。"),1),X(Dt,{label:t.value==="Vue 3"?"main.js":"App.vue",code:t.value==="Vue 3"?'import "@vunojs/vue/style.css"':`<style>
@import "@vunojs/uni/style.css";
</style>`},null,8,["label","code"]),n[10]||(n[10]=p("h2",null,"3. 创建第一个组件",-1)),n[11]||(n[11]=p("p",null,"将下方代码保存为单文件组件并放入页面。点击开关，检查状态文字是否同步更新。",-1)),X(Dt,{label:"Reminder.vue",code:t.value==="Vue 3"?w(s).code:w(s).uni},null,8,["code"]),p("p",null," 在"+x(t.value==="Vue 3"?"浏览器中运行项目":"H5 或微信开发者工具中编译运行页面")+"。若控件没有样式，请检查公共样式和外层 hx-root。若导入失败，请核对安装包名及路径大小写。 ",1),p("a",{class:"more",href:w(Te)(w(s).url)},[n[6]||(n[6]=Q("运行开关示例 ",-1)),X(Ve,{name:"arrow"})],8,ph)])):e.path==="/design/"?(f(),y("article",fh,[n[13]||(n[13]=p("h1",null,"设计与主题",-1)),n[14]||(n[14]=p("p",null," 用 hx-root 定义组件作用域，在同一节点加入 hx-dark 即可切换深色模式。嵌套的 hx-root 需要单独同步主题。 ",-1)),n[15]||(n[15]=p("h2",null,"局部主题",-1)),p("div",{class:Y(["preview hx-root",{"hx-dark":r.value}])},[X(w(zr),{primary:"",label:r.value?"切到浅色":"切到深色",onClick:n[0]||(n[0]=a=>r.value=!r.value)},null,8,["label"])],2),X(Dt,{label:"Vue",code:'<div class="hx-root'+(r.value?" hx-dark":"")+`">
  <HnButton primary label="保存" />
</div>`},null,8,["code"]),n[16]||(n[16]=p("h2",null,"主题变量",-1)),n[17]||(n[17]=p("p",null,"给根节点添加自定义类，在公共样式之后覆盖对应的 CSS 变量。下列色块随官网主题切换。",-1)),(f(),y(F,null,K([["canvas","画布"],["surface","卡片"],["ink","正文"],["muted","辅助文字"],["accent","强调色"],["line","边框"]],([a,i])=>p("div",{class:"swatch",key:a},[p("i",{style:xe({background:"var(--hn-"+a+")"})},null,4),Q(x(i)+" ",1),p("code",null,"--hn-"+x(a),1)])),64)),X(Dt,{label:"CSS",code:`.hx-root.my-project {
  --hn-accent: #255bcc;
}`}),n[18]||(n[18]=p("h2",null,"响应式布局",-1)),n[19]||(n[19]=p("p",null," 从 760 像素起使用桌面表格和锚点浮层，窄屏优先使用卡片和底部面板。弹层关闭后恢复触发点焦点，错误状态需配合文字提示。 ",-1)),p("a",{class:"more",href:w(Te)("/components/responsive/")},[n[12]||(n[12]=Q("查看响应式组件 ",-1)),X(Ve,{name:"arrow"})],8,mh)])):(f(),y("article",yh,[n[21]||(n[21]=p("h1",null,"更新日志",-1)),n[22]||(n[22]=p("h2",null,"v1.0.0 · 2026-12-23",-1)),n[23]||(n[23]=p("p",null," 首个正式版包含 82 个组件家族及 6 个页面模板。Vue 3 与 uni-app 分包交付。组件中心可切换示例源码、查询接口和体验交互。 ",-1)),n[24]||(n[24]=p("h2",null,"升级与回退",-1)),n[25]||(n[25]=p("p",null," RC2 用户更新对应安装包即可。早期实验版请将 @huanian-ui/vue 和 @huanian-ui/uni 替换为 @vunojs/vue 和 @vunojs/uni，包括样式和子路径。组件仍使用 Hn 前缀。 ",-1)),n[26]||(n[26]=p("p",null,"升级前备份原包和锁文件。需要回退时，同步恢复原包、导入路径、模板与锁文件，重新安装并构建。",-1)),p("a",{class:"cta",href:w(vo)},[n[20]||(n[20]=Q("GitHub Release ",-1)),X(Ve,{name:"external"})],8,vh)]))]))}},kh={class:"mast"},gh={class:"wrap bar"},bh=["href"],xh=["href","aria-current"],_h=["href"],qh=["aria-expanded"],Hh={key:1,class:"wrap article"},wh=["href"],$h={class:"wrap"},Vh=["href"],Ph=["href"],Th=["href"],Ch={class:"query"},Sh={class:"results"},Eh=["href"],Dh={key:0},Mh={__name:"App",props:{path:String},setup(e){const t=S(!1),r=S(!1),s=S(),l=S(""),o=S(0),n=S(),a=ns.map(([h,b,H])=>({url:h,title:b,name:"",group:"文档",keywords:H+(h==="/guide/"?" 安装 入门 下载":"")})).concat(Qe);function i(){o.value=0,s.value.querySelector(".results").scrollTop=0}const d=z(()=>a.filter(h=>En(h,l.value)));function u(){t.value=!t.value,document.documentElement.classList.toggle("night",t.value);try{localStorage.setItem("vuno-doc-theme",t.value?"dark":"light")}catch{}}function c(){r.value=!1,l.value="",o.value=0,s.value.showModal(),n.value.focus()}function m(h){(h.ctrlKey||h.metaKey)&&h.key.toLowerCase()==="k"&&(h.preventDefault(),s.value.open||c()),h.key==="Escape"&&(r.value=!1)}function v(h){const b=d.value.length;b&&(o.value=(o.value+h+b)%b,Vr(()=>{var H;return(H=s.value.querySelector(".chosen"))==null?void 0:H.scrollIntoView({block:"nearest"})}))}function g(){d.value.length&&location.assign(Te(d.value[o.value].url))}return wt(()=>{t.value=document.documentElement.classList.contains("night"),window.addEventListener("keydown",m)}),Hl(()=>window.removeEventListener("keydown",m)),(h,b)=>(f(),y("div",{class:Y(["hx-root site",{"hx-dark":t.value}])},[b[13]||(b[13]=p("a",{href:"#content",class:"skip"},"跳到正文",-1)),p("header",kh,[p("div",gh,[p("a",{class:"logo",href:w(Te)("/")},[...b[8]||(b[8]=[p("img",{src:Cn,alt:""},null,-1),Q("Vuno JS",-1)])],8,bh),p("nav",{class:Y({open:r.value}),"aria-label":"主导航"},[(f(!0),y(F,null,K(w(ns),([H,$])=>(f(),y("a",{key:H,href:w(Te)(H),"aria-current":e.path.startsWith(H)?"page":null},x($),9,xh))),128))],2),p("button",{class:"find",onClick:c,"aria-label":"搜索文档"},[X(Ve,{name:"search"}),b[9]||(b[9]=p("span",null,"搜索文档",-1)),b[10]||(b[10]=p("kbd",null,"Ctrl K",-1))]),p("button",{class:"tool","aria-label":"切换主题",onClick:u},[X(Ve,{name:t.value?"sun":"moon"},null,8,["name"])]),p("a",{class:"tool gh",href:w(os),"aria-label":"GitHub"},[X(Ve,{name:"github"})],8,_h),p("button",{class:"tool burger","aria-expanded":r.value,"aria-label":"导航菜单",onClick:b[0]||(b[0]=H=>r.value=!r.value)},[X(Ve,{name:r.value?"close":"menu"},null,8,["name"])],8,qh)])]),p("main",{id:"content",onClick:b[1]||(b[1]=H=>r.value=!1)},[e.path==="/"?(f(),Le($v,{key:0,dark:t.value},null,8,["dark"])):Object.hasOwn(w(Tu),e.path)?e.path.startsWith("/components/")?(f(),Le(Qv,{key:2,path:e.path,dark:t.value},null,8,["path","dark"])):(f(),Le(hh,{key:3,path:e.path,dark:t.value},null,8,["path","dark"])):(f(),y("section",Hh,[b[11]||(b[11]=p("h1",null,"404 · 页面未找到",-1)),b[12]||(b[12]=p("p",null,"链接可能已变更，请搜索组件或返回首页。",-1)),p("a",{class:"cta",href:w(Te)("/")},"返回首页",8,wh)]))]),p("footer",null,[p("div",$h,[p("span",null,"Vuno JS · 演示 v"+x(w(ol)),1),p("a",{href:w(Te)("/changelog/")},"更新日志",8,Vh),p("a",{href:w(Te)("/licenses.txt")},"开源许可",8,Ph),p("a",{href:w(os)},"GitHub",8,Th)])]),p("dialog",{ref_key:"dialog",ref:s,"aria-label":"搜索文档",onClick:b[7]||(b[7]=We(H=>s.value.close(),["self"]))},[p("div",Ch,[X(Ve,{name:"search"}),Xt(p("input",{ref_key:"input",ref:n,placeholder:"搜索组件、分类或文档","aria-label":"关键词","onUpdate:modelValue":b[2]||(b[2]=H=>l.value=H),onInput:i,onKeydown:[b[3]||(b[3]=Ur(We(H=>v(1),["prevent"]),["down"])),b[4]||(b[4]=Ur(We(H=>v(-1),["prevent"]),["up"])),b[5]||(b[5]=Ur(We(H=>!H.isComposing&&g(),["prevent"]),["enter"]))]},null,544),[[ll,l.value]]),p("button",{class:"tool","aria-label":"关闭搜索",onClick:b[6]||(b[6]=H=>s.value.close())},[X(Ve,{name:"close"})])]),p("div",Sh,[(f(!0),y(F,null,K(d.value,(H,$)=>(f(),y("a",{key:H.url,href:w(Te)(H.url),class:Y({chosen:$===o.value})},[Q(x(H.title)+" "+x(H.name),1),p("small",null,x(H.group),1)],10,Eh))),128)),d.value.length?D("v-if",!0):(f(),y("p",Dh,"未找到结果，请尝试其他关键词。"))])],512)],2))}},Ah=location.pathname.slice(7).replace(/index\.html$/,"");Hu(Mh,{path:Ah}).mount("#app");export{ic as $,Xh as A,Vd as B,pk as C,Lh as D,Nh as E,bk as F,Ek as G,Fn as H,Le as I,Rh as J,Bh as K,Oh as L,Zh as M,Kh as N,kk as O,sk as P,Gh as Q,ck as R,Zk as S,Lc as T,Uh as U,Vk as V,Yk as W,Jk as X,gk as Y,Mk as Z,zr as _,X as a,Xk as a0,xk as a1,wk as a2,An as a3,D as a4,jk as a5,Ik as a6,vk as a7,Wk as a8,Bp as a9,uf as aA,Bk as aB,Wh as aC,Ok as aD,hk as aE,ik as aF,tk as aa,qk as ab,Nk as ac,Lk as ad,ok as ae,sd as af,ek as ag,Ih as ah,gp as ai,Jh as aj,rk as ak,fk as al,Ck as am,Gk as an,Kk as ao,Uk as ap,Kd as aq,Pk as ar,jh as as,lk as at,nk as au,mk as av,zh as aw,Hk as ax,$k as ay,Rk as az,zk as b,y as c,L as d,Qy as e,_k as f,Sk as g,p as h,Yh as i,Q as j,Fk as k,dk as l,Dk as m,Y as n,f as o,uk as p,Tk as q,S as r,ak as s,x as t,w as u,Qh as v,br as w,Ak as x,Fh as y,yk as z};
