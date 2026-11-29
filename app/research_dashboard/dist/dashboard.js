var MT=Object.create;var e0=Object.defineProperty;var bT=Object.getOwnPropertyDescriptor;var TT=Object.getOwnPropertyNames;var CT=Object.getPrototypeOf,AT=Object.prototype.hasOwnProperty;var Ii=(t,e)=>()=>(e||t((e={exports:{}}).exports,e),e.exports);var ET=(t,e,n,a)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of TT(e))!AT.call(t,i)&&i!==n&&e0(t,i,{get:()=>e[i],enumerable:!(a=bT(e,i))||a.enumerable});return t};var Qu=(t,e,n)=>(n=t!=null?MT(CT(t)):{},ET(e||!t||!t.__esModule?e0(n,"default",{value:t,enumerable:!0}):n,t));var h0=Ii(Ue=>{"use strict";var wh=Symbol.for("react.transitional.element"),LT=Symbol.for("react.portal"),wT=Symbol.for("react.fragment"),IT=Symbol.for("react.strict_mode"),RT=Symbol.for("react.profiler"),DT=Symbol.for("react.consumer"),UT=Symbol.for("react.context"),PT=Symbol.for("react.forward_ref"),OT=Symbol.for("react.suspense"),NT=Symbol.for("react.memo"),s0=Symbol.for("react.lazy"),BT=Symbol.for("react.activity"),FT=Symbol.for("react.view_transition"),t0=Symbol.iterator;function zT(t){return t===null||typeof t!="object"?null:(t=t0&&t[t0]||t["@@iterator"],typeof t=="function"?t:null)}var r0={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},o0=Object.assign,l0={};function xr(t,e,n){this.props=t,this.context=e,this.refs=l0,this.updater=n||r0}xr.prototype.isReactComponent={};xr.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};xr.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function u0(){}u0.prototype=xr.prototype;function Ih(t,e,n){this.props=t,this.context=e,this.refs=l0,this.updater=n||r0}var Rh=Ih.prototype=new u0;Rh.constructor=Ih;o0(Rh,xr.prototype);Rh.isPureReactComponent=!0;var n0=Array.isArray;function Lh(){}var _t={H:null,A:null,T:null,S:null},c0=Object.prototype.hasOwnProperty;function Dh(t,e,n){var a=n.ref;return{$$typeof:wh,type:t,key:e,ref:a!==void 0?a:null,props:n}}function HT(t,e){return Dh(t.type,e,t.props)}function Uh(t){return typeof t=="object"&&t!==null&&t.$$typeof===wh}function kT(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var a0=/\/+/g;function Eh(t,e){return typeof t=="object"&&t!==null&&t.key!=null?kT(""+t.key):e.toString(36)}function VT(t){switch(t.status){case"fulfilled":return t.value;case"rejected":throw t.reason;default:switch(typeof t.status=="string"?t.then(Lh,Lh):(t.status="pending",t.then(function(e){t.status==="pending"&&(t.status="fulfilled",t.value=e)},function(e){t.status==="pending"&&(t.status="rejected",t.reason=e)})),t.status){case"fulfilled":return t.value;case"rejected":throw t.reason}}throw t}function gr(t,e,n,a,i){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var r=!1;if(t===null)r=!0;else switch(s){case"bigint":case"string":case"number":r=!0;break;case"object":switch(t.$$typeof){case wh:case LT:r=!0;break;case s0:return r=t._init,gr(r(t._payload),e,n,a,i)}}if(r)return i=i(t),r=a===""?"."+Eh(t,0):a,n0(i)?(n="",r!=null&&(n=r.replace(a0,"$&/")+"/"),gr(i,e,n,"",function(u){return u})):i!=null&&(Uh(i)&&(i=HT(i,n+(i.key==null||t&&t.key===i.key?"":(""+i.key).replace(a0,"$&/")+"/")+r)),e.push(i)),1;r=0;var o=a===""?".":a+":";if(n0(t))for(var l=0;l<t.length;l++)a=t[l],s=o+Eh(a,l),r+=gr(a,e,n,s,i);else if(l=zT(t),typeof l=="function")for(t=l.call(t),l=0;!(a=t.next()).done;)a=a.value,s=o+Eh(a,l++),r+=gr(a,e,n,s,i);else if(s==="object"){if(typeof t.then=="function")return gr(VT(t),e,n,a,i);throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.")}return r}function ju(t,e,n){if(t==null)return t;var a=[],i=0;return gr(t,a,"","",function(s){return e.call(n,s,i++)}),a}function GT(t){if(t._status===-1){var e=t._result,n=e();n.then(function(a){(t._status===0||t._status===-1)&&(t._status=1,t._result=a,n.status===void 0&&(n.status="fulfilled",n.value=a))},function(a){(t._status===0||t._status===-1)&&(t._status=2,t._result=a,n.status===void 0&&(n.status="rejected",n.reason=a))}),t._status===-1&&(t._status=0,t._result=n)}if(t._status===1)return t._result.default;throw t._result}var i0=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)};function f0(t){var e=_t.T,n={};n.types=e!==null?e.types:null,_t.T=n;try{var a=t(),i=_t.S;i!==null&&i(n,a),typeof a=="object"&&a!==null&&typeof a.then=="function"&&a.then(Lh,i0)}catch(s){i0(s)}finally{e!==null&&n.types!==null&&(e.types=n.types),_t.T=e}}function d0(t){var e=_t.T;if(e!==null){var n=e.types;n===null?e.types=[t]:n.indexOf(t)===-1&&n.push(t)}else f0(d0.bind(null,t))}var qT={map:ju,forEach:function(t,e,n){ju(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return ju(t,function(){e++}),e},toArray:function(t){return ju(t,function(e){return e})||[]},only:function(t){if(!Uh(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};Ue.Activity=BT;Ue.Children=qT;Ue.Component=xr;Ue.Fragment=wT;Ue.Profiler=RT;Ue.PureComponent=Ih;Ue.StrictMode=IT;Ue.Suspense=OT;Ue.ViewTransition=FT;Ue.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=_t;Ue.__COMPILER_RUNTIME={__proto__:null,c:function(t){return _t.H.useMemoCache(t)}};Ue.addTransitionType=d0;Ue.cache=function(t){return function(){return t.apply(null,arguments)}};Ue.cacheSignal=function(){return null};Ue.cloneElement=function(t,e,n){if(t==null)throw Error("The argument must be a React element, but you passed "+t+".");var a=o0({},t.props),i=t.key;if(e!=null)for(s in e.key!==void 0&&(i=""+e.key),e)!c0.call(e,s)||s==="key"||s==="__self"||s==="__source"||s==="ref"&&e.ref===void 0||(a[s]=e[s]);var s=arguments.length-2;if(s===1)a.children=n;else if(1<s){for(var r=Array(s),o=0;o<s;o++)r[o]=arguments[o+2];a.children=r}return Dh(t.type,i,a)};Ue.createContext=function(t){return t={$$typeof:UT,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null},t.Provider=t,t.Consumer={$$typeof:DT,_context:t},t};Ue.createElement=function(t,e,n){var a,i={},s=null;if(e!=null)for(a in e.key!==void 0&&(s=""+e.key),e)c0.call(e,a)&&a!=="key"&&a!=="__self"&&a!=="__source"&&(i[a]=e[a]);var r=arguments.length-2;if(r===1)i.children=n;else if(1<r){for(var o=Array(r),l=0;l<r;l++)o[l]=arguments[l+2];i.children=o}if(t&&t.defaultProps)for(a in r=t.defaultProps,r)i[a]===void 0&&(i[a]=r[a]);return Dh(t,s,i)};Ue.createRef=function(){return{current:null}};Ue.forwardRef=function(t){return{$$typeof:PT,render:t}};Ue.isValidElement=Uh;Ue.lazy=function(t){return{$$typeof:s0,_payload:{_status:-1,_result:t},_init:GT}};Ue.memo=function(t,e){return{$$typeof:NT,type:t,compare:e===void 0?null:e}};Ue.startTransition=f0;Ue.unstable_useCacheRefresh=function(){return _t.H.useCacheRefresh()};Ue.use=function(t){return _t.H.use(t)};Ue.useActionState=function(t,e,n){return _t.H.useActionState(t,e,n)};Ue.useCallback=function(t,e){return _t.H.useCallback(t,e)};Ue.useContext=function(t){return _t.H.useContext(t)};Ue.useDebugValue=function(){};Ue.useDeferredValue=function(t,e){return _t.H.useDeferredValue(t,e)};Ue.useEffect=function(t,e){return _t.H.useEffect(t,e)};Ue.useEffectEvent=function(t){return _t.H.useEffectEvent(t)};Ue.useId=function(){return _t.H.useId()};Ue.useImperativeHandle=function(t,e,n){return _t.H.useImperativeHandle(t,e,n)};Ue.useInsertionEffect=function(t,e){return _t.H.useInsertionEffect(t,e)};Ue.useLayoutEffect=function(t,e){return _t.H.useLayoutEffect(t,e)};Ue.useMemo=function(t,e){return _t.H.useMemo(t,e)};Ue.useOptimistic=function(t,e){return _t.H.useOptimistic(t,e)};Ue.useReducer=function(t,e,n){return _t.H.useReducer(t,e,n)};Ue.useRef=function(t){return _t.H.useRef(t)};Ue.useState=function(t){return _t.H.useState(t)};Ue.useSyncExternalStore=function(t,e,n){return _t.H.useSyncExternalStore(t,e,n)};Ue.useTransition=function(){return _t.H.useTransition()};Ue.version="19.3.1"});var _r=Ii((V2,p0)=>{"use strict";p0.exports=h0()});var T0=Ii(Et=>{"use strict";function Bh(t,e){var n=t.length;t.push(e);e:for(;0<n;){var a=n-1>>>1,i=t[a];if(0<$u(i,e))t[a]=e,t[n]=i,n=a;else break e}}function Na(t){return t.length===0?null:t[0]}function tc(t){if(t.length===0)return null;var e=t[0],n=t.pop();if(n!==e){t[0]=n;e:for(var a=0,i=t.length,s=i>>>1;a<s;){var r=2*(a+1)-1,o=t[r],l=r+1,u=t[l];if(0>$u(o,n))l<i&&0>$u(u,o)?(t[a]=u,t[l]=n,a=l):(t[a]=o,t[r]=n,a=r);else if(l<i&&0>$u(u,n))t[a]=u,t[l]=n,a=l;else break e}}return e}function $u(t,e){var n=t.sortIndex-e.sortIndex;return n!==0?n:t.id-e.id}Et.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(m0=performance,Et.unstable_now=function(){return m0.now()}):(Ph=Date,g0=Ph.now(),Et.unstable_now=function(){return Ph.now()-g0});var m0,Ph,g0,ii=[],Ri=[],XT=1,ra=null,fn=3,Fh=!1,Jo=!1,Qo=!1,zh=!1,y0=typeof setTimeout=="function"?setTimeout:null,v0=typeof clearTimeout=="function"?clearTimeout:null,x0=typeof setImmediate<"u"?setImmediate:null;function ec(t){for(var e=Na(Ri);e!==null;){if(e.callback===null)tc(Ri);else if(e.startTime<=t)tc(Ri),e.sortIndex=e.expirationTime,Bh(ii,e);else break;e=Na(Ri)}}function Hh(t){if(Qo=!1,ec(t),!Jo)if(Na(ii)!==null)Jo=!0,vr||(vr=!0,yr());else{var e=Na(Ri);e!==null&&kh(Hh,e.startTime-t)}}var vr=!1,jo=-1,S0=5,M0=-1;function b0(){return zh?!0:!(Et.unstable_now()-M0<S0)}function Oh(){if(zh=!1,vr){var t=Et.unstable_now();M0=t;var e=!0;try{e:{Jo=!1,Qo&&(Qo=!1,v0(jo),jo=-1),Fh=!0;var n=fn;try{t:{for(ec(t),ra=Na(ii);ra!==null&&!(ra.expirationTime>t&&b0());){var a=ra.callback;if(typeof a=="function"){ra.callback=null,fn=ra.priorityLevel;var i=a(ra.expirationTime<=t);if(t=Et.unstable_now(),typeof i=="function"){ra.callback=i,ec(t),e=!0;break t}ra===Na(ii)&&tc(ii),ec(t)}else tc(ii);ra=Na(ii)}if(ra!==null)e=!0;else{var s=Na(Ri);s!==null&&kh(Hh,s.startTime-t),e=!1}}break e}finally{ra=null,fn=n,Fh=!1}e=void 0}}finally{e?yr():vr=!1}}}var yr;typeof x0=="function"?yr=function(){x0(Oh)}:typeof MessageChannel<"u"?(Nh=new MessageChannel,_0=Nh.port2,Nh.port1.onmessage=Oh,yr=function(){_0.postMessage(null)}):yr=function(){y0(Oh,0)};var Nh,_0;function kh(t,e){jo=y0(function(){t(Et.unstable_now())},e)}Et.unstable_IdlePriority=5;Et.unstable_ImmediatePriority=1;Et.unstable_LowPriority=4;Et.unstable_NormalPriority=3;Et.unstable_Profiling=null;Et.unstable_UserBlockingPriority=2;Et.unstable_cancelCallback=function(t){t.callback=null};Et.unstable_forceFrameRate=function(t){0>t||125<t?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):S0=0<t?Math.floor(1e3/t):5};Et.unstable_getCurrentPriorityLevel=function(){return fn};Et.unstable_next=function(t){switch(fn){case 1:case 2:case 3:var e=3;break;default:e=fn}var n=fn;fn=e;try{return t()}finally{fn=n}};Et.unstable_requestPaint=function(){zh=!0};Et.unstable_runWithPriority=function(t,e){switch(t){case 1:case 2:case 3:case 4:case 5:break;default:t=3}var n=fn;fn=t;try{return e()}finally{fn=n}};Et.unstable_scheduleCallback=function(t,e,n){var a=Et.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?a+n:a):n=a,t){case 1:var i=-1;break;case 2:i=250;break;case 5:i=1073741823;break;case 4:i=1e4;break;default:i=5e3}return i=n+i,t={id:XT++,callback:e,priorityLevel:t,startTime:n,expirationTime:i,sortIndex:-1},n>a?(t.sortIndex=n,Bh(Ri,t),Na(ii)===null&&t===Na(Ri)&&(Qo?(v0(jo),jo=-1):Qo=!0,kh(Hh,n-a))):(t.sortIndex=i,Bh(ii,t),Jo||Fh||(Jo=!0,vr||(vr=!0,yr()))),t};Et.unstable_shouldYield=b0;Et.unstable_wrapCallback=function(t){var e=fn;return function(){var n=fn;fn=e;try{return t.apply(this,arguments)}finally{fn=n}}}});var A0=Ii((q2,C0)=>{"use strict";C0.exports=T0()});var w0=Ii(dn=>{"use strict";var WT=_r();function L0(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Di(){}var vn={d:{f:Di,r:function(){throw Error(L0(522))},D:Di,C:Di,L:Di,m:Di,X:Di,S:Di,M:Di},p:0,findDOMNode:null},YT=Symbol.for("react.portal"),ZT=Symbol.for("react.recoverable"),E0=Symbol.for("react.optimistic_key");function KT(t,e,n){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:YT,key:a==null?null:a===E0?E0:""+a,children:t,containerInfo:e,implementation:n}}var $o=WT.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function nc(t,e){if(t==="font")return"";if(typeof e=="string")return e==="use-credentials"?e:""}dn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=vn;dn.browser=function(t){return{$$typeof:ZT,_reason:t}};dn.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(L0(299));return KT(t,e,null,n)};dn.flushSync=function(t){var e=$o.T,n=vn.p;try{if($o.T=null,vn.p=2,t)return t()}finally{$o.T=e,vn.p=n,vn.d.f()}};dn.preconnect=function(t,e){typeof t=="string"&&(e?(e=e.crossOrigin,e=typeof e=="string"?e==="use-credentials"?e:"":void 0):e=null,vn.d.C(t,e))};dn.prefetchDNS=function(t){typeof t=="string"&&vn.d.D(t)};dn.preinit=function(t,e){if(typeof t=="string"&&e&&typeof e.as=="string"){var n=e.as,a=nc(n,e.crossOrigin),i=typeof e.integrity=="string"?e.integrity:void 0,s=typeof e.fetchPriority=="string"?e.fetchPriority:void 0;n==="style"?vn.d.S(t,typeof e.precedence=="string"?e.precedence:void 0,{crossOrigin:a,integrity:i,fetchPriority:s}):n==="script"&&vn.d.X(t,{crossOrigin:a,integrity:i,fetchPriority:s,nonce:typeof e.nonce=="string"?e.nonce:void 0})}};dn.preinitModule=function(t,e){if(typeof t=="string")if(typeof e=="object"&&e!==null){if(e.as==null||e.as==="script"){var n=nc(e.as,e.crossOrigin);vn.d.M(t,{crossOrigin:n,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0})}}else e==null&&vn.d.M(t)};dn.preload=function(t,e){if(typeof t=="string"&&typeof e=="object"&&e!==null&&typeof e.as=="string"){var n=e.as,a=nc(n,e.crossOrigin);vn.d.L(t,n,{crossOrigin:a,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,type:typeof e.type=="string"?e.type:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0,referrerPolicy:typeof e.referrerPolicy=="string"?e.referrerPolicy:void 0,imageSrcSet:typeof e.imageSrcSet=="string"?e.imageSrcSet:void 0,imageSizes:typeof e.imageSizes=="string"?e.imageSizes:void 0,media:typeof e.media=="string"?e.media:void 0})}};dn.preloadModule=function(t,e){if(typeof t=="string")if(e){var n=nc(e.as,e.crossOrigin);vn.d.m(t,{as:typeof e.as=="string"&&e.as!=="script"?e.as:void 0,crossOrigin:n,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0})}else vn.d.m(t)};dn.requestFormReset=function(t){vn.d.r(t)};dn.unstable_batchedUpdates=function(t,e){return t(e)};dn.useFormState=function(t,e,n){return $o.H.useFormState(t,e,n)};dn.useFormStatus=function(){return $o.H.useHostTransitionStatus()};dn.version="19.3.1"});var D0=Ii((W2,R0)=>{"use strict";function I0(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(I0)}catch(t){console.error(t)}}I0(),R0.exports=w0()});var _M=Ii(Ff=>{"use strict";var Xt=A0(),xy=_r(),JT=D0();function W(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function _y(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Hl(t){for(var e=t,n=e;n&&!n.alternate;)e=n,(e.flags&4098)!==0&&(t=e.return),n=e.return;for(;e.return;)e=e.return;return e.tag===3?t:null}function yy(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function vy(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function U0(t){if(Hl(t)!==t)throw Error(W(188))}function QT(t){var e=t.alternate;if(!e){if(e=Hl(t),e===null)throw Error(W(188));return e!==t?null:t}for(var n=t,a=e;;){var i=n.return;if(i===null)break;var s=i.alternate;if(s===null){if(a=i.return,a!==null){n=a;continue}break}if(i.child===s.child){for(s=i.child;s;){if(s===n)return U0(i),t;if(s===a)return U0(i),e;s=s.sibling}throw Error(W(188))}if(n.return!==a.return)n=i,a=s;else{for(var r=!1,o=i.child;o;){if(o===n){r=!0,n=i,a=s;break}if(o===a){r=!0,a=i,n=s;break}o=o.sibling}if(!r){for(o=s.child;o;){if(o===n){r=!0,n=s,a=i;break}if(o===a){r=!0,a=s,n=i;break}o=o.sibling}if(!r)throw Error(W(189))}}if(n.alternate!==a)throw Error(W(190))}if(n.tag!==3)throw Error(W(188));return n.stateNode.current===n?t:e}function Sy(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=Sy(t),e!==null)return e;t=t.sibling}return null}function Pn(t,e,n,a,i,s){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&n(t,a,i,s)||(t.tag!==22||t.memoizedState===null)&&(e||t.tag!==5&&t.tag!==27)&&Pn(t.child,e,n,a,i,s))return!0;t=t.sibling}return!1}function Ys(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function P0(t){var e=!1;for(t=t.return;t!==null&&(t.tag===4&&(e=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return e}function My(t){var e=[null,null],n=Ys(t);return n===null||by(e,t,n.child,{foundSelf:!1}),e}function by(t,e,n,a){for(;n!==null;){if(n===e)a.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(a.foundSelf)return t[1]=n,!0;t[0]=n}else if((n.tag!==22||n.memoizedState===null)&&by(t,e,n.child,a))return!0;n=n.sibling}return!1}function qt(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(W(559))}}var Er=null,yp=null;function jT(t,e,n){return t===n?!0:t===e?(Er=t,!0):!1}function $T(t,e,n){return t===n?(yp=t,!1):t===e?(yp!==null&&(Er=t),!0):!1}function O0(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function vp(t,e,n){for(var a=0,i=t;i;i=n(i))a++;i=0;for(var s=e;s;s=n(s))i++;for(;0<a-i;)t=n(t),a--;for(;0<i-a;)e=n(e),i--;for(;a--;){if(t===e||e!==null&&t===e.alternate)return t;t=n(t),e=n(e)}return null}var mt=Object.assign,eC=Symbol.for("react.element"),ac=Symbol.for("react.transitional.element"),rl=Symbol.for("react.portal"),Lr=Symbol.for("react.fragment"),Ty=Symbol.for("react.strict_mode"),Sp=Symbol.for("react.profiler"),Cy=Symbol.for("react.consumer"),Va=Symbol.for("react.context"),Im=Symbol.for("react.forward_ref"),Mp=Symbol.for("react.suspense"),bp=Symbol.for("react.suspense_list"),Rm=Symbol.for("react.memo"),Ni=Symbol.for("react.lazy");Symbol.for("react.scope");var Tp=Symbol.for("react.activity"),tC=Symbol.for("react.legacy_hidden");Symbol.for("react.tracing_marker");var nC=Symbol.for("react.memo_cache_sentinel"),Cp=Symbol.for("react.view_transition"),aC=Symbol.for("react.recoverable"),N0=Symbol.iterator;function el(t){return t===null||typeof t!="object"?null:(t=N0&&t[N0]||t["@@iterator"],typeof t=="function"?t:null)}var iC=Symbol.for("react.client.reference");function Ap(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===iC?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Lr:return"Fragment";case Sp:return"Profiler";case Ty:return"StrictMode";case Mp:return"Suspense";case bp:return"SuspenseList";case Tp:return"Activity";case Cp:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case rl:return"Portal";case Va:return t.displayName||"Context";case Cy:return(t._context.displayName||"Context")+".Consumer";case Im:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Rm:return e=t.displayName||null,e!==null?e:Ap(t.type)||"Memo";case Ni:e=t._payload,t=t._init;try{return Ap(t(e))}catch{}}return null}var ol=Array.isArray,we=xy.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,tt=JT.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ps={pending:!1,data:null,method:null,action:null},Ep=[],wr=-1;function Ka(t){return{current:t}}function sn(t){0>wr||(t.current=Ep[wr],Ep[wr]=null,wr--)}function St(t,e){wr++,Ep[wr]=t.current,t.current=e}var Wa=Ka(null),Tl=Ka(null),Xi=Ka(null),Gc=Ka(null);function qc(t,e){switch(St(Xi,e),St(Tl,t),St(Wa,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?J_(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=J_(e),t=YS(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}sn(Wa),St(Wa,t)}function Kr(){sn(Wa),sn(Tl),sn(Xi)}function Lp(t){var e=t.memoizedState;e!==null&&(so._currentValue=e.memoizedState,St(Gc,t)),e=Wa.current;var n=YS(e,t.type);e!==n&&(St(Tl,t),St(Wa,n))}function Xc(t){Tl.current===t&&(sn(Wa),sn(Tl)),Gc.current===t&&(sn(Gc),so._currentValue=Ps)}var Vh,B0;function Pi(t){if(Vh===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);Vh=e&&e[1]||"",B0=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Vh+t+B0}var Gh=!1;function qh(t,e){if(!t||Gh)return"";Gh=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(e){var p=function(){throw Error()};if(Object.defineProperty(p.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(p,[])}catch(x){var f=x}Reflect.construct(t,[],p)}else{try{p.call()}catch(x){f=x}p=!1;try{var h=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),p=!0,new t}finally{p&&(h!==void 0?Object.defineProperty(t.prototype,"props",h):delete t.prototype.props)}}}else{try{throw Error()}catch(x){f=x}(p=t())&&typeof p.catch=="function"&&p.catch(function(){})}}catch(x){if(x&&f&&typeof x.stack=="string")return[x.stack,f.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var i=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");i&&i.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var s=a.DetermineComponentFrameRoot(),r=s[0],o=s[1];if(r&&o){var l=r.split(`
`),u=o.split(`
`);for(i=a=0;a<l.length&&!l[a].includes("DetermineComponentFrameRoot");)a++;for(;i<u.length&&!u[i].includes("DetermineComponentFrameRoot");)i++;if(a===l.length||i===u.length)for(a=l.length-1,i=u.length-1;1<=a&&0<=i&&l[a]!==u[i];)i--;for(;1<=a&&0<=i;a--,i--)if(l[a]!==u[i]){if(a!==1||i!==1)do if(a--,i--,0>i||l[a]!==u[i]){var d=`
`+l[a].replace(" at new "," at ");return t.displayName&&d.includes("<anonymous>")&&(d=d.replace("<anonymous>",t.displayName)),d}while(1<=a&&0<=i);break}}}finally{Gh=!1,Error.prepareStackTrace=n}return(n=t?t.displayName||t.name:"")?Pi(n):""}function sC(t,e){switch(t.tag){case 26:case 27:case 5:return Pi(t.type);case 16:return Pi("Lazy");case 13:return t.child!==e&&e!==null?Pi("Suspense Fallback"):Pi("Suspense");case 19:return Pi("SuspenseList");case 0:case 15:return qh(t.type,!1);case 11:return qh(t.type.render,!1);case 1:return qh(t.type,!0);case 31:return Pi("Activity");case 30:return Pi("ViewTransition");default:return""}}function F0(t){try{var e="",n=null;do e+=sC(t,n),n=t,t=t.return;while(t);return e}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var wp=Object.prototype.hasOwnProperty,Dm=Xt.unstable_scheduleCallback,Xh=Xt.unstable_cancelCallback,rC=Xt.unstable_shouldYield,oC=Xt.unstable_requestPaint,Xn=Xt.unstable_now,lC=Xt.unstable_getCurrentPriorityLevel,Ay=Xt.unstable_ImmediatePriority,Ey=Xt.unstable_UserBlockingPriority,Wc=Xt.unstable_NormalPriority,uC=Xt.unstable_LowPriority,Ly=Xt.unstable_IdlePriority,cC=Xt.log,fC=Xt.unstable_setDisableYieldValue,kl=null,Wn=null;function zi(t){if(typeof cC=="function"&&fC(t),Wn&&typeof Wn.setStrictMode=="function")try{Wn.setStrictMode(kl,t)}catch{}}var Yn=Math.clz32?Math.clz32:pC,dC=Math.log,hC=Math.LN2;function pC(t){return t>>>=0,t===0?32:31-(dC(t)/hC|0)|0}var ic=256,sc=262144,rc=4194304;function ws(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function yf(t,e,n){var a=t.pendingLanes;if(a===0)return 0;var i=0,s=t.suspendedLanes,r=t.pingedLanes;t=t.warmLanes;var o=a&134217727;return o!==0?(a=o&~s,a!==0?i=ws(a):(r&=o,r!==0?i=ws(r):n||(n=o&~t,n!==0&&(i=ws(n))))):(o=a&~s,o!==0?i=ws(o):r!==0?i=ws(r):n||(n=a&~t,n!==0&&(i=ws(n)))),i===0?0:e!==0&&e!==i&&(e&s)===0&&(s=i&-i,n=e&-e,s>=n||s===32&&(n&4194048)!==0)?e:i}function Vl(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function wy(t,e){(e&8)!==0&&(e|=e&32);var n=t.entangledLanes;if(n!==0)for(t=t.entanglements,n&=e;0<n;){var a=31-Yn(n),i=1<<a;e|=t[a],n&=~i}return e}function mC(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Iy(){var t=rc;return rc<<=1,(rc&62914560)===0&&(rc=4194304),t}function Wh(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Gl(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function gC(t,e,n,a,i,s){var r=t.pendingLanes;t.pendingLanes=n,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=n,t.entangledLanes&=n,t.errorRecoveryDisabledLanes&=n,t.shellSuspendCounter=0;var o=t.entanglements,l=t.expirationTimes,u=t.hiddenUpdates;for(n=r&~n;0<n;){var d=31-Yn(n),p=1<<d;o[d]=0,l[d]=-1;var f=u[d];if(f!==null)for(u[d]=null,d=0;d<f.length;d++){var h=f[d];h!==null&&(h.lane&=-536870913)}n&=~p}a!==0&&Ry(t,a,0),s!==0&&i===0&&t.tag!==0&&(t.suspendedLanes|=s&~(r&~e))}function Ry(t,e,n){t.pendingLanes|=e,t.suspendedLanes&=~e;var a=31-Yn(e);t.entangledLanes|=e,t.entanglements[a]=t.entanglements[a]|1073741824|n&261930}function Dy(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var a=31-Yn(n),i=1<<a;i&e|t[a]&e&&(t[a]|=e),n&=~i}}function Uy(t,e){var n=e&-e;return n=(n&42)!==0?1:Um(n),(n&(t.suspendedLanes|e))!==0?0:n}function Um(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Pm(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Py(){var t=tt.p;return t!==0?t:(t=window.event,t===void 0?32:mM(t.type))}function z0(t,e){var n=tt.p;try{return tt.p=t,e()}finally{tt.p=n}}var xi=Math.random().toString(36).slice(2),nn="__reactFiber$"+xi,On="__reactProps$"+xi,lo="__reactContainer$"+xi,H0="__reactEvents$"+xi,xC="__reactListeners$"+xi,_C="__reactHandles$"+xi,k0="__reactResources$"+xi,ql="__reactMarker$"+xi,Yc="__reactLoad$"+xi;function vf(t){delete t[nn],delete t[On],delete t[xC],delete t[_C]}function Ds(t){var e;if(e=t[nn])return e;for(var n=t.parentNode;n;){if(e=n[lo]||n[nn]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=iy(t);t!==null;){if(n=t[nn])return n;t=iy(t)}return e}t=n,n=t.parentNode}return null}function uo(t){if(t=t[nn]||t[lo]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function ll(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(W(33))}function zr(t){var e=t[k0];return e||(e=t[k0]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function jt(t){t[ql]=!0}function Oy(t){t[Yc]=void 0}var Ny=new Set,By={};function Zs(t,e){Jr(t,e),Jr(t+"Capture",e)}function Jr(t,e){for(By[t]=e,t=0;t<e.length;t++)Ny.add(e[t])}var yC=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),V0={},G0={};function vC(t){return wp.call(G0,t)?!0:wp.call(V0,t)?!1:yC.test(t)?G0[t]=!0:(V0[t]=!0,!1)}var $e=!1;function q0(){var t=$e;return $e=!1,t}function Tc(t,e,n){if(vC(e))if(n===null)t.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var a=e.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,n)}}function oc(t,e,n){if(n===null)t.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,n)}}function si(t,e,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttributeNS(e,n,a)}}function kn(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Fy(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function SC(t,e,n){var a=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var i=a.get,s=a.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return i.call(this)},set:function(r){n=""+r,s.call(this,r)}}),Object.defineProperty(t,e,{enumerable:a.enumerable}),{getValue:function(){return n},setValue:function(r){n=""+r},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Ip(t){if(!t._valueTracker){var e=Fy(t)?"checked":"value";t._valueTracker=SC(t,e,""+t[e])}}function zy(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),a="";return t&&(a=Fy(t)?t.checked?"true":"false":t.value),t=a,t!==n?(e.setValue(t),!0):!1}var MC=/[\n"\\]/g;function fa(t){return t.replace(MC,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function Rp(t,e,n,a,i,s,r,o){t.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?t.type=r:t.removeAttribute("type"),e!=null?r==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+kn(e)):t.value!==""+kn(e)&&(t.value=""+kn(e)):r!=="submit"&&r!=="reset"||t.removeAttribute("value"),e!=null?r==="number"&&t.value==e?Yh(t,kn(t.value)):Yh(t,kn(e)):n!=null?Yh(t,kn(n)):a!=null&&t.removeAttribute("value"),i==null&&s!=null&&(t.defaultChecked=!!s),i!=null&&(t.checked=i&&typeof i!="function"&&typeof i!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?t.name=""+kn(o):t.removeAttribute("name")}function Hy(t,e,n,a,i,s,r,o){if(s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(t.type=s),e!=null||n!=null){if(!(s!=="submit"&&s!=="reset"||e!=null)){Ip(t);return}n=n!=null?""+kn(n):"",e=e!=null?""+kn(e):n,o||e===t.value||(t.value=e),t.defaultValue=e}a=a??i,a=typeof a!="function"&&typeof a!="symbol"&&!!a,t.checked=o?t.checked:!!a,t.defaultChecked=!!a,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(t.name=r),Ip(t)}function Yh(t,e){t.defaultValue!==""+e&&(t.defaultValue=""+e)}function Hr(t,e,n,a){if(t=t.options,e){e={};for(var i=0;i<n.length;i++)e["$"+n[i]]=!0;for(n=0;n<t.length;n++)i=e.hasOwnProperty("$"+t[n].value),t[n].selected!==i&&(t[n].selected=i),i&&a&&(t[n].defaultSelected=!0)}else{for(n=""+kn(n),e=null,i=0;i<t.length;i++){if(t[i].value===n){t[i].selected=!0,a&&(t[i].defaultSelected=!0);return}e!==null||t[i].disabled||(e=t[i])}e!==null&&(e.selected=!0)}}function ky(t,e,n){if(e!=null&&(e=""+kn(e),e!==t.value&&(t.value=e),n==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=n!=null?""+kn(n):""}function Vy(t,e,n,a){if(e==null){if(a!=null){if(n!=null)throw Error(W(92));if(ol(a)){if(1<a.length)throw Error(W(93));a=a[0]}n=a}n==null&&(n=""),e=n}n=kn(e),t.defaultValue=n,a=t.textContent,a===n&&a!==""&&a!==null&&(t.value=a),Ip(t)}function Qr(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var bC=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function X0(t,e,n){var a=e.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?a?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":a?t.setProperty(e,n):typeof n!="number"||n===0||bC.has(e)?e==="float"?t.cssFloat=n:t[e]=(""+n).trim():t[e]=n+"px"}function Gy(t,e,n){if(e!=null&&typeof e!="object")throw Error(W(62));if(t=t.style,n!=null){for(var a in n)!n.hasOwnProperty(a)||e!=null&&e.hasOwnProperty(a)||(a.indexOf("--")===0?t.setProperty(a,""):a==="float"?t.cssFloat="":t[a]="",$e=!0);for(var i in e)a=e[i],e.hasOwnProperty(i)&&n[i]!==a&&(X0(t,i,a),$e=!0)}else for(var s in e)e.hasOwnProperty(s)&&X0(t,s,e[s])}function Om(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var TC=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),CC=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Cc(t){return CC.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Ga(){}var Dp=null;function Nm(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Ir=null,kr=null;function W0(t){var e=uo(t);if(e&&(t=e.stateNode)){var n=t[On]||null;e:switch(t=e.stateNode,e.type){case"input":if(Rp(t,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+fa(""+e)+'"][type="radio"]'),e=0;e<n.length;e++){var a=n[e];if(a!==t&&a.form===t.form){var i=a[On]||null;if(!i)throw Error(W(90));Rp(a,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(e=0;e<n.length;e++)a=n[e],a.form===t.form&&zy(a)}break e;case"textarea":ky(t,n.value,n.defaultValue);break e;case"select":e=n.value,e!=null&&Hr(t,!!n.multiple,e,!1)}}}var Zh=!1;function qy(t,e,n){if(Zh)return t(e,n);Zh=!0;try{var a=t(e);return a}finally{if(Zh=!1,(Ir!==null||kr!==null)&&(Pf(),Ir&&(e=Ir,t=kr,kr=Ir=null,W0(e),t)))for(e=0;e<t.length;e++)W0(t[e])}}function Cl(t,e){var n=t.stateNode;if(n===null)return null;var a=n[On]||null;if(a===null)return null;n=a[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(t=t.type,a=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!a;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(W(231,e,typeof n));return n}var fi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Up=!1;if(fi)try{Sr={},Object.defineProperty(Sr,"passive",{get:function(){Up=!0}}),window.addEventListener("test",Sr,Sr),window.removeEventListener("test",Sr,Sr)}catch{Up=!1}var Sr,Hi=null,Bm=null,Ac=null;function Xy(){if(Ac)return Ac;var t,e=Bm,n=e.length,a,i="value"in Hi?Hi.value:Hi.textContent,s=i.length;for(t=0;t<n&&e[t]===i[t];t++);var r=n-t;for(a=1;a<=r&&e[n-a]===i[s-a];a++);return Ac=i.slice(t,1<a?1-a:void 0)}function Ec(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function lc(){return!0}function Y0(){return!1}function Tn(t){function e(n,a,i,s,r){this._reactName=n,this._targetInst=i,this.type=a,this.nativeEvent=s,this.target=r,this.currentTarget=null;for(var o in t)t.hasOwnProperty(o)&&(n=t[o],this[o]=n?n(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?lc:Y0,this.isPropagationStopped=Y0,this}return mt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=lc)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=lc)},persist:function(){},isPersistent:lc}),e}var rs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Sf=Tn(rs),Xl=mt({},rs,{view:0,detail:0}),AC=Tn(Xl),Kh,Jh,tl,Mf=mt({},Xl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Fm,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==tl&&(tl&&t.type==="mousemove"?(Kh=t.screenX-tl.screenX,Jh=t.screenY-tl.screenY):Jh=Kh=0,tl=t),Kh)},movementY:function(t){return"movementY"in t?t.movementY:Jh}}),Z0=Tn(Mf),EC=mt({},Mf,{dataTransfer:0}),LC=Tn(EC),wC=mt({},Xl,{relatedTarget:0}),Qh=Tn(wC),IC=mt({},rs,{animationName:0,elapsedTime:0,pseudoElement:0}),RC=Tn(IC),DC=mt({},rs,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),UC=Tn(DC),PC=mt({},rs,{data:0}),K0=Tn(PC),OC={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},NC={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},BC={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function FC(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=BC[t])?!!e[t]:!1}function Fm(){return FC}var zC=mt({},Xl,{key:function(t){if(t.key){var e=OC[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Ec(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?NC[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Fm,charCode:function(t){return t.type==="keypress"?Ec(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Ec(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),HC=Tn(zC),kC=mt({},Mf,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),J0=Tn(kC),VC=mt({},rs,{submitter:0}),GC=Tn(VC),qC=mt({},Xl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Fm}),XC=Tn(qC),WC=mt({},rs,{propertyName:0,elapsedTime:0,pseudoElement:0}),YC=Tn(WC),ZC=mt({},Mf,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),KC=Tn(ZC),JC=mt({},rs,{newState:0,oldState:0,source:0}),QC=Tn(JC),jC=[9,13,27,32],zm=fi&&"CompositionEvent"in window,fl=null;fi&&"documentMode"in document&&(fl=document.documentMode);var $C=fi&&"TextEvent"in window&&!fl,Wy=fi&&(!zm||fl&&8<fl&&11>=fl),Q0=" ",j0=!1;function Yy(t,e){switch(t){case"keyup":return jC.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Zy(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Rr=!1;function e1(t,e){switch(t){case"compositionend":return Zy(e);case"keypress":return e.which!==32?null:(j0=!0,Q0);case"textInput":return t=e.data,t===Q0&&j0?null:t;default:return null}}function t1(t,e){if(Rr)return t==="compositionend"||!zm&&Yy(t,e)?(t=Xy(),Ac=Bm=Hi=null,Rr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Wy&&e.locale!=="ko"?null:e.data;default:return null}}var n1={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function $0(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!n1[t.type]:e==="textarea"}function Ky(t,e,n,a){Ir?kr?kr.push(a):kr=[a]:Ir=a,e=gf(e,"onChange"),0<e.length&&(n=new Sf("onChange","change",null,n,a),t.push({event:n,listeners:e}))}var dl=null,Al=null;function a1(t){qS(t,0)}function bf(t){var e=ll(t);if(zy(e))return t}function e_(t,e){if(t==="change")return e}var Jy=!1;fi&&(fi?(cc="oninput"in document,cc||(jh=document.createElement("div"),jh.setAttribute("oninput","return;"),cc=typeof jh.oninput=="function"),uc=cc):uc=!1,Jy=uc&&(!document.documentMode||9<document.documentMode));var uc,cc,jh;function t_(){dl&&(dl.detachEvent("onpropertychange",Qy),Al=dl=null)}function Qy(t){if(t.propertyName==="value"&&bf(Al)){var e=[];Ky(e,Al,t,Nm(t)),qy(a1,e)}}function i1(t,e,n){t==="focusin"?(t_(),dl=e,Al=n,dl.attachEvent("onpropertychange",Qy)):t==="focusout"&&t_()}function s1(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return bf(Al)}function r1(t,e){if(t==="click")return bf(e)}function o1(t,e){if(t==="input"||t==="change")return bf(e)}function l1(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Kn=typeof Object.is=="function"?Object.is:l1;function El(t,e){if(Kn(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),a=Object.keys(e);if(n.length!==a.length)return!1;for(a=0;a<n.length;a++){var i=n[a];if(!wp.call(e,i)||!Kn(t[i],e[i]))return!1}return!0}function Pp(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function n_(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function a_(t,e){var n=n_(t);t=0;for(var a;n;){if(n.nodeType===3){if(a=t+n.textContent.length,t<=e&&a>=e)return{node:n,offset:e-t};t=a}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=n_(n)}}function jy(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?jy(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function $y(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=Pp(t.document);e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=Pp(t.document)}return e}function Hm(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var u1=fi&&"documentMode"in document&&11>=document.documentMode,Dr=null,Op=null,hl=null,Np=!1;function i_(t,e,n){var a=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Np||Dr==null||Dr!==Pp(a)||(a=Dr,"selectionStart"in a&&Hm(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),hl&&El(hl,a)||(hl=a,a=gf(Op,"onSelect"),0<a.length&&(e=new Sf("onSelect","select",null,e,n),t.push({event:e,listeners:a}),e.target=Dr)))}function Es(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Ur={animationend:Es("Animation","AnimationEnd"),animationiteration:Es("Animation","AnimationIteration"),animationstart:Es("Animation","AnimationStart"),transitionrun:Es("Transition","TransitionRun"),transitionstart:Es("Transition","TransitionStart"),transitioncancel:Es("Transition","TransitionCancel"),transitionend:Es("Transition","TransitionEnd")},$h={},ev={};fi&&(ev=document.createElement("div").style,"AnimationEvent"in window||(delete Ur.animationend.animation,delete Ur.animationiteration.animation,delete Ur.animationstart.animation),"TransitionEvent"in window||delete Ur.transitionend.transition);function Ks(t){if($h[t])return $h[t];if(!Ur[t])return t;var e=Ur[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in ev)return $h[t]=e[n];return t}var tv=Ks("animationend"),nv=Ks("animationiteration"),av=Ks("animationstart"),c1=Ks("transitionrun"),f1=Ks("transitionstart"),d1=Ks("transitioncancel"),iv=Ks("transitionend"),sv=new Map,Bp="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Bp.push("scrollEnd");function La(t,e){sv.set(t,e),Zs(e,[t])}var h1=0;function di(t,e){if(t.name!=null&&t.name!=="auto")return t.name;if(e.autoName!==null)return e.autoName;t=Ea.identifierPrefix;var n=h1++;return t="_"+t+"t_"+n.toString(32)+"_",e.autoName=t}function s_(t){if(t==null||typeof t=="string")return t;var e=null,n=Zr;if(n!==null)for(var a=0;a<n.length;a++){var i=t[n[a]];if(i!=null){if(i==="none")return"none";e=e==null?i:e+(" "+i)}}return e??t.default}function _i(t,e){return t=s_(t),e=s_(e),e==null?t==="auto"?null:t:e==="auto"?null:e}var Zc=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},la=[],Pr=0,km=0;function Tf(){for(var t=Pr,e=km=Pr=0;e<t;){var n=la[e];la[e++]=null;var a=la[e];la[e++]=null;var i=la[e];la[e++]=null;var s=la[e];if(la[e++]=null,a!==null&&i!==null){var r=a.pending;r===null?i.next=i:(i.next=r.next,r.next=i),a.pending=i}s!==0&&rv(n,i,s)}}function Cf(t,e,n,a){la[Pr++]=t,la[Pr++]=e,la[Pr++]=n,la[Pr++]=a,km|=a,t.lanes|=a,t=t.alternate,t!==null&&(t.lanes|=a)}function Vm(t,e,n,a){return Cf(t,e,n,a),Kc(t)}function Js(t,e){return Cf(t,null,null,e),Kc(t)}function rv(t,e,n){t.lanes|=n;var a=t.alternate;a!==null&&(a.lanes|=n);for(var i=!1,s=t.return;s!==null;)s.childLanes|=n,a=s.alternate,a!==null&&(a.childLanes|=n),s.tag===22&&(t=s.stateNode,t===null||t._visibility&1||(i=!0)),t=s,s=s.return;return t.tag===3?(s=t.stateNode,i&&e!==null&&(i=31-Yn(n),t=s.hiddenUpdates,a=t[i],a===null?t[i]=[e]:a.push(e),e.lane=n|536870912),s):null}function Kc(t){if(50<bl)throw bl=0,Bc=null,Error(W(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var Or={};function p1(t,e,n,a){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Dn(t,e,n,a){return new p1(t,e,n,a)}function Gm(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ui(t,e){var n=t.alternate;return n===null?(n=Dn(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&1206910976,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n.refCleanup=t.refCleanup,n}function ov(t,e){t.flags&=1206910978;var n=t.alternate;return n===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,t.type=n.type,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function Lc(t,e,n,a,i,s){var r=0;if(a=t,typeof a=="function")Gm(a)&&(r=1);else if(typeof a=="string")r=HA(t,n,Wa.current)?26:t==="html"||t==="head"||t==="body"?27:5;else e:switch(a){case Tp:return t=Dn(31,n,e,i),t.elementType=Tp,t.lanes=s,t;case Lr:return Os(n.children,i,s,e);case Ty:r=8,i|=24;break;case Sp:return t=Dn(12,n,e,i|2),t.elementType=Sp,t.lanes=s,t;case Mp:return t=Dn(13,n,e,i),t.elementType=Mp,t.lanes=s,t;case bp:return t=Dn(19,n,e,i),t.elementType=bp,t.lanes=s,t;case tC:case Cp:return t=i|32,t=Dn(30,n,e,t),t.elementType=Cp,t.lanes=s,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case Va:r=10;break e;case Cy:r=9;break e;case Im:r=11;break e;case Rm:r=14;break e;case Ni:r=16,a=null;break e}r=29,n=Error(W(130,t===null?"null":typeof t,"")),a=null}return e=Dn(r,n,e,i),e.elementType=t,e.type=a,e.lanes=s,e}function Os(t,e,n,a){return t=Dn(7,t,a,e),t.lanes=n,t}function ep(t,e,n){return t=Dn(6,t,null,e),t.lanes=n,t}function lv(t){var e=Dn(18,null,null,0);return e.stateNode=t,e}function tp(t,e,n){return e=Dn(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var r_=new WeakMap;function da(t,e){if(typeof t=="object"&&t!==null){var n=r_.get(t);return n!==void 0?n:(e={value:t,source:e,stack:F0(e)},r_.set(t,e),e)}return{value:t,source:e,stack:F0(e)}}var Nr=[],Br=0,Jc=null,Ll=0,ua=[],ca=0,ts=null,qa=1,Xa="";function oi(t,e){Nr[Br++]=Ll,Nr[Br++]=Jc,Jc=t,Ll=e}function uv(t,e,n){ua[ca++]=qa,ua[ca++]=Xa,ua[ca++]=ts,ts=t;var a=qa;t=Xa;var i=32-Yn(a)-1;a&=~(1<<i),n+=1;var s=32-Yn(e)+i;if(30<s){var r=i-i%5;s=(a&(1<<r)-1).toString(32),a>>=r,i-=r,qa=1<<32-Yn(e)+i|n<<i|a,Xa=s+t}else qa=1<<s|n<<i|a,Xa=t}function Af(t){t.return!==null&&(oi(t,1),uv(t,1,0))}function qm(t){for(;t===Jc;)Jc=Nr[--Br],Nr[Br]=null,Ll=Nr[--Br],Nr[Br]=null;for(;t===ts;)ts=ua[--ca],ua[ca]=null,Xa=ua[--ca],ua[ca]=null,qa=ua[--ca],ua[ca]=null}function cv(t,e){ua[ca++]=qa,ua[ca++]=Xa,ua[ca++]=ts,qa=e.id,Xa=e.overflow,ts=t}var $t=null,vt=null,Ve=!1,Wi=null,ha=!1,Fp=Error(W(519));function ns(t){var e=Error(W(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw wl(da(e,t)),Fp}function o_(t){var e=t.stateNode,n=t.type,a=t.memoizedProps;switch(e[nn]=t,e[On]=a,n){case"dialog":Xe("cancel",e),Xe("close",e);break;case"iframe":case"object":case"embed":Xe("load",e);break;case"video":case"audio":for(n=0;n<Ul.length;n++)Xe(Ul[n],e);break;case"source":Xe("error",e);break;case"img":case"image":case"link":Xe("error",e),Xe("load",e);break;case"details":Xe("toggle",e);break;case"input":Xe("invalid",e),Hy(e,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":Xe("invalid",e);break;case"textarea":Xe("invalid",e),Vy(e,a.value,a.defaultValue,a.children)}n=a.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||e.textContent===""+n||a.suppressHydrationWarning===!0||WS(e.textContent,n)?(a.popover!=null&&(Xe("beforetoggle",e),Xe("toggle",e)),a.onScroll!=null&&Xe("scroll",e),a.onScrollEnd!=null&&Xe("scrollend",e),a.onClick!=null&&(e.onclick=Ga),e=!0):e=!1,e||ns(t,!0)}function Qc(t){for($t=t.return;$t;)switch($t.tag){case 5:case 31:case 13:ha=!1;return;case 27:case 3:ha=!0;return;default:$t=$t.return}}function Mr(t){if(t!==$t)return!1;if(!Ve)return Qc(t),Ve=!0,!1;var e=t.tag,n;if((n=e!==3&&e!==27)&&((n=e===5)&&(n=t.type,n=!(n!=="form"&&n!=="button")||Mm(t.type,t.memoizedProps)),n=!n),n&&vt&&ns(t),Qc(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(W(317));vt=ay(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(W(317));vt=ay(t)}else e===27?(e=vt,os(t.type)?(t=Am,Am=null,vt=t):vt=e):vt=$t?pa(t.stateNode.nextSibling):null;return!0}function zs(){vt=$t=null,Ve=!1}function np(){var t=Wi;return t!==null&&(In===null?In=t:In.push.apply(In,t),Wi=null),t}function wl(t){Wi===null?Wi=[t]:Wi.push(t)}var zp=Ka(null),Qs=null,li=null;function ki(t,e,n){St(zp,e._currentValue),e._currentValue=n}function ci(t){t._currentValue=zp.current,sn(zp)}function wc(t,e,n){for(;t!==null;){var a=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,a!==null&&(a.childLanes|=e)):a!==null&&(a.childLanes&e)!==e&&(a.childLanes|=e),t===n)break;t=t.return}}function Hp(t,e,n,a){var i=t.child;for(i!==null&&(i.return=t);i!==null;){var s=i.dependencies;if(s!==null){var r=i.child;s=s.firstContext;e:for(;s!==null;){var o=s;s=i;for(var l=0;l<e.length;l++)if(o.context===e[l]){s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),wc(s.return,n,t),a||(r=null);break e}s=o.next}}else if(i.tag===18){if(r=i.return,r===null)throw Error(W(341));r.lanes|=n,s=r.alternate,s!==null&&(s.lanes|=n),wc(r,n,t),r=null}else i.tag===13&&i.memoizedState!==null&&i.memoizedState.dehydrated===null?(i.lanes|=n,r=i.alternate,r!==null&&(r.lanes|=n),wc(i.return,n,t),r=i.child,r=r!==null?r.sibling:null):r=i.child;if(r!==null)r.return=i;else for(r=i;r!==null;){if(r===t){r=null;break}if(i=r.sibling,i!==null){i.return=r.return,r=i;break}r=r.return}i=r}}function Hs(t,e,n,a){t=null;for(var i=e,s=!1;i!==null;){if(!s){if((i.flags&524288)!==0)s=!0;else if((i.flags&262144)!==0)break}if(i.tag===10){var r=i.alternate;if(r===null)throw Error(W(387));if(r=r.memoizedProps,r!==null){var o=i.type;Kn(i.pendingProps.value,r.value)||(t!==null?t.push(o):t=[o])}}else if(i===Gc.current){if(r=i.alternate,r===null)throw Error(W(387));r.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(t!==null?t.push(so):t=[so])}i=i.return}return t!==null&&Hp(e,t,n,a),e.flags|=262144,t!==null}function jc(t){for(t=t.firstContext;t!==null;){if(!Kn(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function ks(t){Qs=t,li=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function an(t){return fv(Qs,t)}function fc(t,e){return Qs===null&&ks(t),fv(t,e)}function fv(t,e){var n=e._currentValue;if(e={context:e,memoizedValue:n,next:null},li===null){if(t===null)throw Error(W(308));li=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else li=li.next=e;return n}var m1=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(n,a){t.push(a)}};this.abort=function(){e.aborted=!0,t.forEach(function(n){return n()})}},g1=Xt.unstable_scheduleCallback,x1=Xt.unstable_NormalPriority,Ht={$$typeof:Va,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Xm(){return{controller:new m1,data:new Map,refCount:0}}function Wl(t){t.refCount--,t.refCount===0&&g1(x1,function(){t.controller.abort()})}function l_(t,e){if((t.pendingLanes&4194048)!==0){var n=t.transitionTypes;for(n===null&&(n=t.transitionTypes=[]),t=0;t<e.length;t++){var a=e[t];n.indexOf(a)===-1&&n.push(a)}}}var ul=null;function _1(t){var e=t.transitionTypes;return t.transitionTypes=null,e}var pl=null,kp=0,Vs=0,Vr=null;function y1(t,e){if(pl===null){var n=pl=[];kp=0,Vs=yg(),Vr={status:"pending",value:void 0,then:function(a){n.push(a)}}}return kp++,e.then(u_,u_),e}function u_(){if(--kp===0&&(ul=null,pl!==null)){Vr!==null&&(Vr.status="fulfilled");var t=pl;pl=null,Vs=0,Vr=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function v1(t,e){var n=[],a={status:"pending",value:null,reason:null,then:function(i){n.push(i)}};return t.then(function(){a.status="fulfilled",a.value=e;for(var i=0;i<n.length;i++)(0,n[i])(e)},function(i){for(a.status="rejected",a.reason=i,i=0;i<n.length;i++)(0,n[i])(void 0)}),a}var c_=we.S;we.S=function(t,e){if(wS=Xn(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&y1(t,e),ul!==null)for(var n=no;n!==null;)l_(n,ul),n=n.next;if(n=t.types,n!==null){for(var a=no;a!==null;)l_(a,n),a=a.next;if(Vs!==0){a=ul,a===null&&(a=ul=[]);for(var i=0;i<n.length;i++){var s=n[i];a.indexOf(s)===-1&&a.push(s)}}}c_!==null&&c_(t,e)};var Ns=Ka(null);function Wm(){var t=Ns.current;return t!==null?t:pt.pooledCache}function Ic(t,e){e===null?St(Ns,Ns.current):St(Ns,e.pool)}function dv(){var t=Wm();return t===null?null:{parent:Ht._currentValue,pool:t}}var co=Error(W(460)),Ym=Error(W(474)),Ef=Error(W(542)),$c={then:function(){}};function f_(t){return t=t.status,t==="fulfilled"||t==="rejected"}function hv(t,e,n){switch(n=t[n],n===void 0?t.push(e):n!==e&&(e.then(Ga,Ga),e=n),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,h_(t),t===void 0&&!("reason"in e)?Error(W(600)):t;default:if(typeof e.status=="string")e.then(Ga,Ga);else{if(t=pt,t!==null&&100<t.shellSuspendCounter)throw Error(W(482));t=e,t.status="pending",t.then(function(a){if(e.status==="pending"){var i=e;i.status="fulfilled",i.value=a}},function(a){if(e.status==="pending"){var i=e;i.status="rejected",i.reason=a}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,h_(t),t}throw Bs=e,co}}function Is(t){try{var e=t._init;return e(t._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(Bs=n,co):n}}var Bs=null;function d_(){if(Bs===null)throw Error(W(459));var t=Bs;return Bs=null,t}function h_(t){if(t===co||t===Ef)throw Error(W(483))}var Gr=null,Il=0;function dc(t){var e=Il;return Il+=1,Gr===null&&(Gr=[]),hv(Gr,t,e)}function Ui(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function hc(t,e){throw e.$$typeof===eC?Error(W(525)):(t=Object.prototype.toString.call(e),Error(W(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function pv(t){function e(c,g){if(t){var _=c.deletions;_===null?(c.deletions=[g],c.flags|=16):_.push(g)}}function n(c,g){if(!t)return null;for(;g!==null;)e(c,g),g=g.sibling;return null}function a(c){for(var g=new Map;c!==null;)c.key===null?g.set(c.index,c):g.set(c.key,c),c=c.sibling;return g}function i(c,g){return c=ui(c,g),c.index=0,c.sibling=null,c}function s(c,g,_){return c.index=_,t?(_=c.alternate,_!==null?(_=_.index,_<g?(c.flags|=2,g):_):(c.flags|=134217730,g)):(c.flags|=1048576,g)}function r(c){return t&&c.alternate===null&&(c.flags|=134217730),c}function o(c,g,_,y){return g===null||g.tag!==6?(g=ep(_,c.mode,y),g.return=c,g):(g=i(g,_),g.return=c,g)}function l(c,g,_,y){var C=_.type;return C===Lr?(c=d(c,g,_.props.children,y,_.key),Ui(c,_),c):g!==null&&(g.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===Ni&&Is(C)===g.type)?(g=i(g,_.props),Ui(g,_),g.return=c,g):(g=Lc(_.type,_.key,_.props,null,c.mode,y),Ui(g,_),g.return=c,g)}function u(c,g,_,y){return g===null||g.tag!==4||g.stateNode.containerInfo!==_.containerInfo||g.stateNode.implementation!==_.implementation?(g=tp(_,c.mode,y),g.return=c,g):(g=i(g,_.children||[]),g.return=c,g)}function d(c,g,_,y,C){return g===null||g.tag!==7?(g=Os(_,c.mode,y,C),g.return=c,g):(g=i(g,_),g.return=c,g)}function p(c,g,_){if(typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint")return g=ep(""+g,c.mode,_),g.return=c,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case ac:return _=Lc(g.type,g.key,g.props,null,c.mode,_),Ui(_,g),_.return=c,_;case rl:return g=tp(g,c.mode,_),g.return=c,g;case Ni:return g=Is(g),p(c,g,_)}if(ol(g)||el(g))return g=Os(g,c.mode,_,null),g.return=c,g;if(typeof g.then=="function")return p(c,dc(g),_);if(g.$$typeof===Va)return p(c,fc(c,g),_);hc(c,g)}return null}function f(c,g,_,y){var C=g!==null?g.key:null;if(typeof _=="string"&&_!==""||typeof _=="number"||typeof _=="bigint")return C!==null?null:o(c,g,""+_,y);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case ac:return _.key===C?l(c,g,_,y):null;case rl:return _.key===C?u(c,g,_,y):null;case Ni:return _=Is(_),f(c,g,_,y)}if(ol(_)||el(_))return C!==null?null:d(c,g,_,y,null);if(typeof _.then=="function")return f(c,g,dc(_),y);if(_.$$typeof===Va)return f(c,g,fc(c,_),y);hc(c,_)}return null}function h(c,g,_,y,C){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return c=c.get(_)||null,o(g,c,""+y,C);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case ac:return c=c.get(y.key===null?_:y.key)||null,l(g,c,y,C);case rl:return c=c.get(y.key===null?_:y.key)||null,u(g,c,y,C);case Ni:return y=Is(y),h(c,g,_,y,C)}if(ol(y)||el(y))return c=c.get(_)||null,d(g,c,y,C,null);if(typeof y.then=="function")return h(c,g,_,dc(y),C);if(y.$$typeof===Va)return h(c,g,_,fc(g,y),C);hc(g,y)}return null}function x(c,g,_,y){for(var C=null,L=null,E=g,I=g=0,T=null;E!==null&&I<_.length;I++){E.index>I?(T=E,E=null):T=E.sibling;var M=f(c,E,_[I],y);if(M===null){E===null&&(E=T);break}t&&E&&M.alternate===null&&e(c,E),g=s(M,g,I),L===null?C=M:L.sibling=M,L=M,E=T}if(I===_.length)return n(c,E),Ve&&oi(c,I),C;if(E===null){for(;I<_.length;I++)E=p(c,_[I],y),E!==null&&(g=s(E,g,I),L===null?C=E:L.sibling=E,L=E);return Ve&&oi(c,I),C}for(E=a(E);I<_.length;I++)T=h(E,c,I,_[I],y),T!==null&&(t&&(M=T.alternate,M!==null&&E.delete(M.key===null?I:M.key)),g=s(T,g,I),L===null?C=T:L.sibling=T,L=T);return t&&E.forEach(function(R){return e(c,R)}),Ve&&oi(c,I),C}function v(c,g,_,y){if(_==null)throw Error(W(151));for(var C=null,L=null,E=g,I=g=0,T=null,M=_.next();E!==null&&!M.done;I++,M=_.next()){E.index>I?(T=E,E=null):T=E.sibling;var R=f(c,E,M.value,y);if(R===null){E===null&&(E=T);break}t&&E&&R.alternate===null&&e(c,E),g=s(R,g,I),L===null?C=R:L.sibling=R,L=R,E=T}if(M.done)return n(c,E),Ve&&oi(c,I),C;if(E===null){for(;!M.done;I++,M=_.next())M=p(c,M.value,y),M!==null&&(g=s(M,g,I),L===null?C=M:L.sibling=M,L=M);return Ve&&oi(c,I),C}for(E=a(E);!M.done;I++,M=_.next())M=h(E,c,I,M.value,y),M!==null&&(t&&(T=M.alternate,T!==null&&E.delete(T.key===null?I:T.key)),g=s(M,g,I),L===null?C=M:L.sibling=M,L=M);return t&&E.forEach(function(z){return e(c,z)}),Ve&&oi(c,I),C}function m(c,g,_,y){if(typeof _=="object"&&_!==null&&_.type===Lr&&_.key===null&&_.props.ref===void 0&&(_=_.props.children),typeof _=="object"&&_!==null){switch(_.$$typeof){case ac:e:{for(var C=_.key;g!==null;){if(g.key===C){if(C=_.type,C===Lr){if(g.tag===7){n(c,g.sibling),y=i(g,_.props.children),Ui(y,_),y.return=c,c=y;break e}}else if(g.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===Ni&&Is(C)===g.type){n(c,g.sibling),y=i(g,_.props),Ui(y,_),y.return=c,c=y;break e}n(c,g);break}else e(c,g);g=g.sibling}_.type===Lr?(y=Os(_.props.children,c.mode,y,_.key),Ui(y,_),y.return=c,c=y):(y=Lc(_.type,_.key,_.props,null,c.mode,y),Ui(y,_),y.return=c,c=y)}return r(c);case rl:e:{for(C=_.key;g!==null;){if(g.key===C)if(g.tag===4&&g.stateNode.containerInfo===_.containerInfo&&g.stateNode.implementation===_.implementation){n(c,g.sibling),y=i(g,_.children||[]),y.return=c,c=y;break e}else{n(c,g);break}else e(c,g);g=g.sibling}y=tp(_,c.mode,y),y.return=c,c=y}return r(c);case Ni:return _=Is(_),m(c,g,_,y)}if(ol(_))return x(c,g,_,y);if(el(_)){if(C=el(_),typeof C!="function")throw Error(W(150));return _=C.call(_),v(c,g,_,y)}if(typeof _.then=="function")return m(c,g,dc(_),y);if(_.$$typeof===Va)return m(c,g,fc(c,_),y);hc(c,_)}return typeof _=="string"&&_!==""||typeof _=="number"||typeof _=="bigint"?(_=""+_,g!==null&&g.tag===6?(n(c,g.sibling),y=i(g,_),y.return=c,c=y):(n(c,g),y=ep(_,c.mode,y),y.return=c,c=y),r(c)):n(c,g)}return function(c,g,_,y){try{Il=0;var C=m(c,g,_,y);return Gr=null,C}catch(E){if(E===co||E===Ef)throw E;var L=Dn(29,E,null,c.mode);return L.lanes=y,L.return=c,L}finally{}}}var Gs=pv(!0),mv=pv(!1),Bi=!1;function Zm(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Vp(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Yi(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Zi(t,e,n){var a=t.updateQueue;if(a===null)return null;if(a=a.shared,(et&2)!==0){var i=a.pending;return i===null?e.next=e:(e.next=i.next,i.next=e),a.pending=e,e=Kc(t),rv(t,null,n),e}return Cf(t,a,e,n),Kc(t)}function ml(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194048)!==0)){var a=e.lanes;a&=t.pendingLanes,n|=a,e.lanes=n,Dy(t,n)}}function ap(t,e){var n=t.updateQueue,a=t.alternate;if(a!==null&&(a=a.updateQueue,n===a)){var i=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var r={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};s===null?i=s=r:s=s.next=r,n=n.next}while(n!==null);s===null?i=s=e:s=s.next=e}else i=s=e;n={baseState:a.baseState,firstBaseUpdate:i,lastBaseUpdate:s,shared:a.shared,callbacks:a.callbacks},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}var Gp=!1;function gl(){if(Gp){var t=Vr;if(t!==null)throw t}}function xl(t,e,n,a){Gp=!1;var i=t.updateQueue;Bi=!1;var s=i.firstBaseUpdate,r=i.lastBaseUpdate,o=i.shared.pending;if(o!==null){i.shared.pending=null;var l=o,u=l.next;l.next=null,r===null?s=u:r.next=u,r=l;var d=t.alternate;d!==null&&(d=d.updateQueue,o=d.lastBaseUpdate,o!==r&&(o===null?d.firstBaseUpdate=u:o.next=u,d.lastBaseUpdate=l))}if(s!==null){var p=i.baseState;r=0,d=u=l=null,o=s;do{var f=o.lane&-536870913,h=f!==o.lane;if(h?(Ke&f)===f:(a&f)===f){f!==0&&f===Vs&&(Gp=!0),d!==null&&(d=d.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});e:{var x=t,v=o;f=e;var m=n;switch(v.tag){case 1:if(x=v.payload,typeof x=="function"){p=x.call(m,p,f);break e}p=x;break e;case 3:x.flags=x.flags&-65537|128;case 0:if(x=v.payload,f=typeof x=="function"?x.call(m,p,f):x,f==null)break e;p=mt({},p,f);break e;case 2:Bi=!0}}f=o.callback,f!==null&&(t.flags|=64,h&&(t.flags|=8192),h=i.callbacks,h===null?i.callbacks=[f]:h.push(f))}else h={lane:f,tag:o.tag,payload:o.payload,callback:o.callback,next:null},d===null?(u=d=h,l=p):d=d.next=h,r|=f;if(o=o.next,o===null){if(o=i.shared.pending,o===null)break;h=o,o=h.next,h.next=null,i.lastBaseUpdate=h,i.shared.pending=null}}while(!0);d===null&&(l=p),i.baseState=l,i.firstBaseUpdate=u,i.lastBaseUpdate=d,s===null&&(i.shared.lanes=0),ss|=r,t.lanes=r,t.memoizedState=p}}function gv(t,e){if(typeof t!="function")throw Error(W(191,t));t.call(e)}function xv(t,e){var n=t.callbacks;if(n!==null)for(t.callbacks=null,t=0;t<n.length;t++)gv(n[t],e)}var as=Ka(null),ef=Ka(0);function p_(t,e){t=gi,St(ef,t),St(as,e),gi=t|e.baseLanes}function qp(){St(ef,gi),St(as,as.current)}function Km(){gi=ef.current,sn(as),sn(ef)}var ln=Ka(null),hn=null;function Ki(t){var e=t.alternate;St(rn,rn.current&1),St(ln,t),hn===null&&(e===null||as.current!==null||e.memoizedState!==null)&&(hn=t)}function Xp(t){St(rn,rn.current),St(ln,t),hn===null&&(hn=t)}function _v(t){t.tag===22?(St(rn,rn.current),St(ln,t),hn===null&&(hn=t)):Ji()}function Ji(){St(rn,rn.current),St(ln,ln.current)}function Vn(t){sn(ln),hn===t&&(hn=null),sn(rn)}var rn=Ka(0);function Rl(t,e){St(ln,ln.current),St(rn,e)}function Jm(t){sn(rn),sn(ln),hn===t&&(hn=null)}function tf(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||Cm(n)||bg(n)))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!=="independent"){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var hi=0,Be=null,ct=null,zt=null,nf=!1,qr=!1,qs=!1,af=0,Dl=0,Xr=null,S1=0;function Pt(){throw Error(W(321))}function Qm(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!Kn(t[n],e[n]))return!1;return!0}function jm(t,e,n,a,i,s){return hi=s,Be=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,we.H=t===null||t.memoizedState===null?Kv:Jv,qs=!1,s=n(a,i),qs=!1,qr&&(s=vv(e,n,a,i)),yv(t),s}function yv(t){we.H=sf;var e=ct!==null&&ct.next!==null;if(hi=0,zt=ct=Be=null,nf=!1,Dl=0,Xr=null,e)throw Error(W(300));t===null||kt||(t=t.dependencies,t!==null&&jc(t)&&(kt=!0))}function vv(t,e,n,a){Be=t;var i=0;do{if(qr&&(Xr=null),Dl=0,qr=!1,25<=i)throw Error(W(301));if(i+=1,zt=ct=null,t.updateQueue!=null){var s=t.updateQueue;s.lastEffect=null,s.events=null,s.stores=null,s.memoCache!=null&&(s.memoCache.index=0)}we.H=w1,s=e(n,a)}while(qr);return s}function M1(){var t=we.H,e=t.useState()[0];return e=typeof e.then=="function"?Yl(e):e,t=t.useState()[0],(ct!==null?ct.memoizedState:null)!==t&&(Be.flags|=1024),e}function $m(){var t=af!==0;return af=0,t}function eg(t,e,n){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~n}function tg(t){if(nf){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}nf=!1}hi=0,zt=ct=Be=null,qr=!1,Dl=af=0,Xr=null}function bn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return zt===null?Be.memoizedState=zt=t:zt=zt.next=t,zt}function Bt(){if(ct===null){var t=Be.alternate;t=t!==null?t.memoizedState:null}else t=ct.next;var e=zt===null?Be.memoizedState:zt.next;if(e!==null)zt=e,ct=t;else{if(t===null)throw Be.alternate===null?Error(W(467)):Error(W(310));ct=t,t={memoizedState:ct.memoizedState,baseState:ct.baseState,baseQueue:ct.baseQueue,queue:ct.queue,next:null},zt===null?Be.memoizedState=zt=t:zt=zt.next=t}return zt}function Lf(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Yl(t){var e=Dl;return Dl+=1,Xr===null&&(Xr=[]),t=hv(Xr,t,e),e=Be,(zt===null?e.memoizedState:zt.next)===null&&(e=e.alternate,we.H=e===null||e.memoizedState===null?Kv:Jv),t}function wf(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Yl(t);if(t.$$typeof===aC)return;if(t.$$typeof===Va)return an(t)}throw Error(W(438,String(t)))}function ng(t){var e=null,n=Be.updateQueue;if(n!==null&&(e=n.memoCache),e==null){var a=Be.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(e={data:a.data.map(function(i){return i.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),n===null&&(n=Lf(),Be.updateQueue=n),n.memoCache=e,n=e.data[e.index],n===void 0)for(n=e.data[e.index]=Array(t),a=0;a<t;a++)n[a]=nC;return e.index++,n}function pi(t,e){return typeof e=="function"?e(t):e}function Rc(t){var e=Bt();return ag(e,ct,t)}function ag(t,e,n){var a=t.queue;if(a===null)throw Error(W(311));a.lastRenderedReducer=n;var i=t.baseQueue,s=a.pending;if(s!==null){if(i!==null){var r=i.next;i.next=s.next,s.next=r}e.baseQueue=i=s,a.pending=null}if(s=t.baseState,i===null)t.memoizedState=s;else{e=i.next;var o=r=null,l=null,u=e,d=!1;do{var p=u.lane&-536870913;if(p!==u.lane?(Ke&p)===p:(hi&p)===p){var f=u.revertLane;if(f===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),p===Vs&&(d=!0);else if((hi&f)===f){u=u.next,f===Vs&&(d=!0);continue}else p={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(o=l=p,r=s):l=l.next=p,Be.lanes|=f,ss|=f;p=u.action,qs&&n(s,p),s=u.hasEagerState?u.eagerState:n(s,p)}else f={lane:p,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(o=l=f,r=s):l=l.next=f,Be.lanes|=p,ss|=p;u=u.next}while(u!==null&&u!==e);if(l===null?r=s:l.next=o,!Kn(s,t.memoizedState)&&(kt=!0,d&&(n=Vr,n!==null)))throw n;t.memoizedState=s,t.baseState=r,t.baseQueue=l,a.lastRenderedState=s}return i===null&&(a.lanes=0),[t.memoizedState,a.dispatch]}function ip(t){var e=Bt(),n=e.queue;if(n===null)throw Error(W(311));n.lastRenderedReducer=t;var a=n.dispatch,i=n.pending,s=e.memoizedState;if(i!==null){n.pending=null;var r=i=i.next;do s=t(s,r.action),r=r.next;while(r!==i);Kn(s,e.memoizedState)||(kt=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,a]}function Sv(t,e,n){var a=Be,i=Bt(),s=Ve;if(s){if(n===void 0)throw Error(W(407));n=n()}else n=e();var r=!Kn((ct||i).memoizedState,n);if(r&&(i.memoizedState=n,kt=!0),i=i.queue,ig(Tv.bind(null,a,i,t),[t]),t=i.getSnapshot!==e||r||zt!==null&&(zt.memoizedState.tag&1)!==0,jr(t?9:8,{destroy:void 0},bv.bind(null,a,i,n,e),null),t){if(a.flags|=2048,pt===null)throw Error(W(349));s||(hi&127)!==0||Mv(a,e,n)}return n}function Mv(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=Be.updateQueue,e===null?(e=Lf(),Be.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function bv(t,e,n,a){e.value=n,e.getSnapshot=a,Cv(e)&&Av(t)}function Tv(t,e,n){return n(function(){Cv(e)&&Av(t)})}function Cv(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!Kn(t,n)}catch{return!0}}function Av(t){var e=Js(t,2);e!==null&&Un(e,t,2)}function Wp(t){var e=bn();if(typeof t=="function"){var n=t;if(t=n(),qs){zi(!0);try{n()}finally{zi(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:pi,lastRenderedState:t},e}function Ev(t,e,n,a){return t.baseState=n,ag(t,ct,typeof a=="function"?a:pi)}function b1(t,e,n,a,i){if(Rf(t))throw Error(W(485));if(t=e.action,t!==null){var s={payload:i,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){s.listeners.push(r)}};we.T!==null?n(!0):s.isTransition=!1,a(s),n=e.pending,n===null?(s.next=e.pending=s,Lv(e,s)):(s.next=n.next,e.pending=n.next=s)}}function Lv(t,e){var n=e.action,a=e.payload,i=t.state;if(e.isTransition){var s=we.T,r={};r.types=s!==null?s.types:null,we.T=r;try{var o=n(i,a),l=we.S;l!==null&&l(r,o),m_(t,e,o)}catch(u){Yp(t,e,u)}finally{s!==null&&r.types!==null&&(s.types=r.types),we.T=s}}else try{s=n(i,a),m_(t,e,s)}catch(u){Yp(t,e,u)}}function m_(t,e,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(a){g_(t,e,a)},function(a){return Yp(t,e,a)}):g_(t,e,n)}function g_(t,e,n){e.status="fulfilled",e.value=n,wv(e),t.state=n,e=t.pending,e!==null&&(n=e.next,n===e?t.pending=null:(n=n.next,e.next=n,Lv(t,n)))}function Yp(t,e,n){var a=t.pending;if(t.pending=null,a!==null){a=a.next;do e.status="rejected",e.reason=n,wv(e),e=e.next;while(e!==a)}t.action=null}function wv(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function Iv(t,e){return e}function x_(t,e){if(Ve){var n=pt.formState;if(n!==null){e:{var a=Be;if(Ve){if(vt){t:{for(var i=vt,s=ha;i.nodeType!==8;){if(!s){i=null;break t}if(i=pa(i.nextSibling),i===null){i=null;break t}}s=i.data,i=s==="F!"||s==="F"?i:null}if(i){vt=pa(i.nextSibling),a=i.data==="F!";break e}}ns(a)}a=!1}a&&(e=n[0])}}return n=bn(),n.memoizedState=n.baseState=e,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Iv,lastRenderedState:e},n.queue=a,n=Wv.bind(null,Be,a),a.dispatch=n,a=Wp(!1),s=lg.bind(null,Be,!1,a.queue),a=bn(),i={state:e,dispatch:null,action:t,pending:null},a.queue=i,n=b1.bind(null,Be,i,s,n),i.dispatch=n,a.memoizedState=t,[e,n,!1]}function __(t){var e=Bt();return Rv(e,ct,t)}function Rv(t,e,n){if(e=ag(t,e,Iv)[0],t=Rc(pi)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var a=Yl(e)}catch(r){throw r===co?Ef:r}else a=e;e=Bt();var i=e.queue,s=i.dispatch;return n!==e.memoizedState&&(Be.flags|=2048,jr(9,{destroy:void 0},T1.bind(null,i,n),null)),[a,s,t]}function T1(t,e){t.action=e}function y_(t){var e=Bt(),n=ct;if(n!==null)return Rv(e,n,t);Bt(),e=e.memoizedState,n=Bt();var a=n.queue.dispatch;return n.memoizedState=t,[e,a,!1]}function jr(t,e,n,a){return t={tag:t,create:n,deps:a,inst:e,next:null},e=Be.updateQueue,e===null&&(e=Lf(),Be.updateQueue=e),n=e.lastEffect,n===null?e.lastEffect=t.next=t:(a=n.next,n.next=t,t.next=a,e.lastEffect=t),t}function Dv(){return Bt().memoizedState}function Dc(t,e,n,a){var i=bn();Be.flags|=t,i.memoizedState=jr(1|e,{destroy:void 0},n,a===void 0?null:a)}function If(t,e,n,a){var i=Bt();a=a===void 0?null:a;var s=i.memoizedState.inst;ct!==null&&a!==null&&Qm(a,ct.memoizedState.deps)?i.memoizedState=jr(e,s,n,a):(Be.flags|=t,i.memoizedState=jr(1|e,s,n,a))}function v_(t,e){Dc(8390656,8,t,e)}function ig(t,e){If(2048,8,t,e)}function C1(t){Be.flags|=4;var e=Be.updateQueue;if(e===null)e=Lf(),Be.updateQueue=e,e.events=[t];else{var n=e.events;n===null?e.events=[t]:n.push(t)}}function Uv(t){var e=Bt().memoizedState;return C1({ref:e,nextImpl:t}),function(){if((et&2)!==0)throw Error(W(440));return e.impl.apply(void 0,arguments)}}function Pv(t,e){return If(4,2,t,e)}function Ov(t,e){return If(4,4,t,e)}function Nv(t,e){if(typeof e=="function"){t=t();var n=e(t);return function(){typeof n=="function"?n():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function Bv(t,e,n){n=n!=null?n.concat([t]):null,If(4,4,Nv.bind(null,e,t),n)}function sg(){}function Fv(t,e){var n=Bt();e=e===void 0?null:e;var a=n.memoizedState;return e!==null&&Qm(e,a[1])?a[0]:(n.memoizedState=[t,e],t)}function zv(t,e){var n=Bt();e=e===void 0?null:e;var a=n.memoizedState;if(e!==null&&Qm(e,a[1]))return a[0];if(a=t(),qs){zi(!0);try{t()}finally{zi(!1)}}return n.memoizedState=[a,e],a}function rg(t,e,n){return n===void 0||(hi&1073741824)!==0&&(Ke&261930)===0?t.memoizedState=e:(t.memoizedState=n,t=RS(),Be.lanes|=t,ss|=t,n)}function Hv(t,e,n,a){return Kn(n,e)?n:as.current!==null?(t=rg(t,n,a),Kn(t,e)||(kt=!0),t):(hi&106)===0||(hi&1073741824)!==0&&(Ke&261930)===0?(kt=!0,t.memoizedState=n):(t=RS(),Be.lanes|=t,ss|=t,e)}function kv(t,e,n,a,i){var s=tt.p;tt.p=s!==0&&8>s?s:8;var r=we.T,o={};o.types=r!==null?r.types:null,we.T=o,lg(t,!1,e,n);try{var l=i(),u=we.S;if(u!==null&&u(o,l),l!==null&&typeof l=="object"&&typeof l.then=="function"){var d=v1(l,a);_l(t,e,d,Zn(t))}else _l(t,e,a,Zn(t))}catch(p){_l(t,e,{then:function(){},status:"rejected",reason:p},Zn())}finally{tt.p=s,r!==null&&o.types!==null&&(r.types=o.types),we.T=r}}function A1(){}function Zp(t,e,n,a){if(t.tag!==5)throw Error(W(476));var i=Vv(t).queue;kv(t,i,e,Ps,n===null?A1:function(){return Gv(t),n(a)})}function Vv(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:Ps,baseState:Ps,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:pi,lastRenderedState:Ps},next:null};var n={};return e.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:pi,lastRenderedState:n},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function Gv(t){var e=Vv(t);e.next===null&&(e=t.alternate.memoizedState),_l(t,e.next.queue,{},Zn())}function og(){return an(so)}function qv(){return Bt().memoizedState}function Xv(){return Bt().memoizedState}function E1(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var n=Zn();t=Yi(n);var a=Zi(e,t,n);a!==null&&(Un(a,e,n),ml(a,e,n)),e={cache:Xm()},t.payload=e;return}e=e.return}}function L1(t,e,n){var a=Zn();n={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Rf(t)?Yv(e,n):(n=Vm(t,e,n,a),n!==null&&(Un(n,t,a),Zv(n,e,a)))}function Wv(t,e,n){var a=Zn();_l(t,e,n,a)}function _l(t,e,n,a){var i={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(Rf(t))Yv(e,i);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var r=e.lastRenderedState,o=s(r,n);if(i.hasEagerState=!0,i.eagerState=o,Kn(o,r))return Cf(t,e,i,0),pt===null&&Tf(),!1}catch{}finally{}if(n=Vm(t,e,i,a),n!==null)return Un(n,t,a),Zv(n,e,a),!0}return!1}function lg(t,e,n,a){if(a={lane:2,revertLane:yg(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Rf(t)){if(e)throw Error(W(479))}else e=Vm(t,n,a,2),e!==null&&Un(e,t,2)}function Rf(t){var e=t.alternate;return t===Be||e!==null&&e===Be}function Yv(t,e){qr=nf=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function Zv(t,e,n){if((n&4194048)!==0){var a=e.lanes;a&=t.pendingLanes,n|=a,e.lanes=n,Dy(t,n)}}var sf={readContext:an,use:wf,useCallback:Pt,useContext:Pt,useEffect:Pt,useImperativeHandle:Pt,useLayoutEffect:Pt,useInsertionEffect:Pt,useMemo:Pt,useReducer:Pt,useRef:Pt,useState:Pt,useDebugValue:Pt,useDeferredValue:Pt,useTransition:Pt,useSyncExternalStore:Pt,useId:Pt,useHostTransitionStatus:Pt,useFormState:Pt,useActionState:Pt,useOptimistic:Pt,useMemoCache:Pt,useCacheRefresh:Pt,useEffectEvent:Pt},Kv={readContext:an,use:wf,useCallback:function(t,e){return bn().memoizedState=[t,e===void 0?null:e],t},useContext:an,useEffect:v_,useImperativeHandle:function(t,e,n){n=n!=null?n.concat([t]):null,Dc(4194308,4,Nv.bind(null,e,t),n)},useLayoutEffect:function(t,e){return Dc(4194308,4,t,e)},useInsertionEffect:function(t,e){Dc(4,2,t,e)},useMemo:function(t,e){var n=bn();e=e===void 0?null:e;var a=t();if(qs){zi(!0);try{t()}finally{zi(!1)}}return n.memoizedState=[a,e],a},useReducer:function(t,e,n){var a=bn();if(n!==void 0){var i=n(e);if(qs){zi(!0);try{n(e)}finally{zi(!1)}}}else i=e;return a.memoizedState=a.baseState=i,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:i},a.queue=t,t=t.dispatch=L1.bind(null,Be,t),[a.memoizedState,t]},useRef:function(t){var e=bn();return t={current:t},e.memoizedState=t},useState:function(t){t=Wp(t);var e=t.queue,n=Wv.bind(null,Be,e);return e.dispatch=n,[t.memoizedState,n]},useDebugValue:sg,useDeferredValue:function(t,e){var n=bn();return rg(n,t,e)},useTransition:function(){var t=Wp(!1);return t=kv.bind(null,Be,t.queue,!0,!1),bn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,n){var a=Be,i=bn();if(Ve){if(n===void 0)throw Error(W(407));n=n()}else{if(n=e(),pt===null)throw Error(W(349));(Ke&127)!==0||Mv(a,e,n)}i.memoizedState=n;var s={value:n,getSnapshot:e};return i.queue=s,v_(Tv.bind(null,a,s,t),[t]),a.flags|=2048,jr(9,{destroy:void 0},bv.bind(null,a,s,n,e),null),n},useId:function(){var t=bn(),e=pt.identifierPrefix;if(Ve){var n=Xa,a=qa;n=(a&~(1<<32-Yn(a)-1)).toString(32)+n,e="_"+e+"R_"+n,n=af++,0<n&&(e+="H"+n.toString(32)),e+="_"}else n=S1++,e="_"+e+"r_"+n.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:og,useFormState:x_,useActionState:x_,useOptimistic:function(t){var e=bn();e.memoizedState=e.baseState=t;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=n,e=lg.bind(null,Be,!0,n),n.dispatch=e,[t,e]},useMemoCache:ng,useCacheRefresh:function(){return bn().memoizedState=E1.bind(null,Be)},useEffectEvent:function(t){var e=bn(),n={impl:t};return e.memoizedState=n,function(){if((et&2)!==0)throw Error(W(440));return n.impl.apply(void 0,arguments)}}},Jv={readContext:an,use:wf,useCallback:Fv,useContext:an,useEffect:ig,useImperativeHandle:Bv,useInsertionEffect:Pv,useLayoutEffect:Ov,useMemo:zv,useReducer:Rc,useRef:Dv,useState:function(){return Rc(pi)},useDebugValue:sg,useDeferredValue:function(t,e){var n=Bt();return Hv(n,ct.memoizedState,t,e)},useTransition:function(){var t=Rc(pi)[0],e=Bt().memoizedState;return[typeof t=="boolean"?t:Yl(t),e]},useSyncExternalStore:Sv,useId:qv,useHostTransitionStatus:og,useFormState:__,useActionState:__,useOptimistic:function(t,e){var n=Bt();return Ev(n,ct,t,e)},useMemoCache:ng,useCacheRefresh:Xv,useEffectEvent:Uv},w1={readContext:an,use:wf,useCallback:Fv,useContext:an,useEffect:ig,useImperativeHandle:Bv,useInsertionEffect:Pv,useLayoutEffect:Ov,useMemo:zv,useReducer:ip,useRef:Dv,useState:function(){return ip(pi)},useDebugValue:sg,useDeferredValue:function(t,e){var n=Bt();return ct===null?rg(n,t,e):Hv(n,ct.memoizedState,t,e)},useTransition:function(){var t=ip(pi)[0],e=Bt().memoizedState;return[typeof t=="boolean"?t:Yl(t),e]},useSyncExternalStore:Sv,useId:qv,useHostTransitionStatus:og,useFormState:y_,useActionState:y_,useOptimistic:function(t,e){var n=Bt();return ct!==null?Ev(n,ct,t,e):(n.baseState=t,[t,n.queue.dispatch])},useMemoCache:ng,useCacheRefresh:Xv,useEffectEvent:Uv};function sp(t,e,n,a){e=t.memoizedState,n=n(a,e),n=n==null?e:mt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Kp={enqueueSetState:function(t,e,n){t=t._reactInternals;var a=Zn(),i=Yi(a);i.payload=e,n!=null&&(i.callback=n),e=Zi(t,i,a),e!==null&&(Un(e,t,a),ml(e,t,a))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var a=Zn(),i=Yi(a);i.tag=1,i.payload=e,n!=null&&(i.callback=n),e=Zi(t,i,a),e!==null&&(Un(e,t,a),ml(e,t,a))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Zn(),a=Yi(n);a.tag=2,e!=null&&(a.callback=e),e=Zi(t,a,n),e!==null&&(Un(e,t,n),ml(e,t,n))}};function S_(t,e,n,a,i,s,r){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(a,s,r):e.prototype&&e.prototype.isPureReactComponent?!El(n,a)||!El(i,s):!0}function M_(t,e,n,a){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,a),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,a),e.state!==t&&Kp.enqueueReplaceState(e,e.state,null)}function Xs(t,e){var n=e;if("ref"in e){n={};for(var a in e)a!=="ref"&&(n[a]=e[a])}if(t=t.defaultProps){n===e&&(n=mt({},n));for(var i in t)n[i]===void 0&&(n[i]=t[i])}return n}function Qv(t){Zc(t)}function jv(t){console.error(t)}function $v(t){Zc(t)}function rf(t,e){try{var n=t.onUncaughtError;n(e.value,{componentStack:e.stack})}catch(a){setTimeout(function(){throw a})}}function b_(t,e,n){try{var a=t.onCaughtError;a(n.value,{componentStack:n.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(i){setTimeout(function(){throw i})}}function Jp(t,e,n){return n=Yi(n),n.tag=3,n.payload={element:null},n.callback=function(){rf(t,e)},n}function eS(t){return t=Yi(t),t.tag=3,t}function tS(t,e,n,a){var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var s=a.value;t.payload=function(){return i(s)},t.callback=function(){b_(e,n,a)}}var r=n.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(t.callback=function(){b_(e,n,a),typeof i!="function"&&(Qi===null?Qi=new Set([this]):Qi.add(this));var o=a.stack;this.componentDidCatch(a.value,{componentStack:o!==null?o:""})})}function I1(t,e,n,a,i){if(n.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(e=n.alternate,e!==null&&Hs(e,n,i,!0),n=ln.current,n!==null){switch(n.tag){case 31:case 13:case 19:return hn===null?pf():n.alternate===null&&Ot===0&&(Ot=3),n.flags&=-257,n.flags|=65536,n.lanes=i,a===$c?n.flags|=16384:(e=n.updateQueue,e===null?n.updateQueue=new Set([a]):e.add(a),dp(t,a,i)),!1;case 22:return n.flags|=65536,a===$c?n.flags|=16384:(e=n.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([a])},n.updateQueue=e):(n=e.retryQueue,n===null?e.retryQueue=new Set([a]):n.add(a)),dp(t,a,i)),!1}throw Error(W(435,n.tag))}return dp(t,a,i),pf(),!1}if(Ve)return e=ln.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=i,a!==Fp&&(t=Error(W(422),{cause:a}),wl(da(t,n)))):(a!==Fp&&(e=Error(W(423),{cause:a}),wl(da(e,n))),t=t.current.alternate,t.flags|=65536,i&=-i,t.lanes|=i,a=da(a,n),i=Jp(t.stateNode,a,i),ap(t,i),Ot!==4&&(Ot=2)),!1;var s=Error(W(520),{cause:a});if(s=da(s,n),Ml===null?Ml=[s]:Ml.push(s),Ot!==4&&(Ot=2),e===null)return!0;a=da(a,n),n=e;do{switch(n.tag){case 3:return n.flags|=65536,t=i&-i,n.lanes|=t,t=Jp(n.stateNode,a,t),ap(n,t),!1;case 1:if(e=n.type,s=n.stateNode,(n.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||s!==null&&typeof s.componentDidCatch=="function"&&(Qi===null||!Qi.has(s))))return n.flags|=65536,i&=-i,n.lanes|=i,i=eS(i),tS(i,t,n,a),ap(n,i),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var ug=Error(W(461)),kt=!1;function Gt(t,e,n,a){e.child=t===null?mv(e,null,n,a):Gs(e,t.child,n,a)}function T_(t,e,n,a,i){n=n.render;var s=e.ref;if("ref"in a){var r={};for(var o in a)o!=="ref"&&(r[o]=a[o])}else r=a;return ks(e),a=jm(t,e,n,r,s,i),o=$m(),t!==null&&!kt?(eg(t,e,i),mi(t,e,i)):(Ve&&o&&Af(e),e.flags|=1,Gt(t,e,a,i),e.child)}function C_(t,e,n,a,i){if(t===null){var s=n.type;return typeof s=="function"&&!Gm(s)&&s.defaultProps===void 0&&n.compare===null?(e.tag=15,e.type=s,nS(t,e,s,a,i)):(t=Lc(n.type,null,a,e,e.mode,i),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!fg(t,i)){var r=s.memoizedProps;if(n=n.compare,n=n!==null?n:El,n(r,a)&&t.ref===e.ref)return mi(t,e,i)}return e.flags|=1,t=ui(s,a),t.ref=e.ref,t.return=e,e.child=t}function nS(t,e,n,a,i){if(t!==null){var s=t.memoizedProps;if(El(s,a)&&t.ref===e.ref)if(kt=!1,e.pendingProps=a=s,fg(t,i))(t.flags&131072)!==0&&(kt=!0);else return e.lanes=t.lanes,mi(t,e,i)}return Qp(t,e,n,a,i)}function aS(t,e,n,a){var i=a.children,s=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((e.flags&128)!==0){if(s=s!==null?s.baseLanes|n:n,t!==null){for(a=e.child=t.child,i=0;a!==null;)i=i|a.lanes|a.childLanes,a=a.sibling;a=i&~s}else a=0,e.child=null;return A_(t,e,s,n,a)}if((n&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&Ic(e,s!==null?s.cachePool:null),s!==null?p_(e,s):qp(),_v(e);else return a=e.lanes=536870912,A_(t,e,s!==null?s.baseLanes|n:n,n,a)}else s!==null?(Ic(e,s.cachePool),p_(e,s),Ji(),e.memoizedState=null):(t!==null&&Ic(e,null),qp(),Ji());return Gt(t,e,i,n),e.child}function yl(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function A_(t,e,n,a,i){var s=Wm();return s=s===null?null:{parent:Ht._currentValue,pool:s},e.memoizedState={baseLanes:n,cachePool:s},t!==null&&Ic(e,null),qp(),_v(e),t!==null&&Hs(t,e,a,!0),e.childLanes=i,null}function Uc(t,e){return e=Df({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function E_(t,e,n){return Gs(e,t.child,null,n),t=Uc(e,e.pendingProps),t.flags|=2,Vn(e),e.memoizedState=null,t}function R1(t,e,n){var a=e.pendingProps,i=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(Ve){if(a.mode==="hidden")return t=Uc(e,a),e.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},yl(null,t);if(Xp(e),(t=vt)?(t=aM(t,ha),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:ts!==null?{id:qa,overflow:Xa}:null,retryLane:536870912,hydrationErrors:null},n=lv(t),n.return=e,e.child=n,$t=e,vt=null)):t=null,t===null)throw ns(e);return e.lanes=536870912,null}return Uc(e,a)}var s=t.memoizedState;if(s!==null){var r=s.dehydrated;if(Xp(e),i)if(e.flags&256)e.flags&=-257,e=E_(t,e,n);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(W(558));else if(kt||Hs(t,e,n,!1),i=(n&t.childLanes)!==0,kt||i){if(as.current===null){if(a=pt,a!==null&&(r=Uy(a,n),r!==0&&r!==s.retryLane))throw s.retryLane=r,Js(t,r),Un(a,t,r),ug;pf()}e=E_(t,e,n)}else t=s.treeContext,vt=pa(r.nextSibling),$t=e,Ve=!0,Wi=null,ha=!1,t!==null&&cv(e,t),e=Uc(e,a),e.flags|=134221824;return e}return t=ui(t.child,{mode:a.mode,children:a.children}),t.ref=e.ref,e.child=t,t.return=e,t}function Tr(t,e){var n=e.ref;if(n===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(W(284));(t===null||t.ref!==n)&&(e.flags|=4194816)}}function Qp(t,e,n,a,i){return ks(e),n=jm(t,e,n,a,void 0,i),a=$m(),t!==null&&!kt?(eg(t,e,i),mi(t,e,i)):(Ve&&a&&Af(e),e.flags|=1,Gt(t,e,n,i),e.child)}function L_(t,e,n,a,i,s){return ks(e),e.updateQueue=null,n=vv(e,a,n,i),yv(t),a=$m(),t!==null&&!kt?(eg(t,e,s),mi(t,e,s)):(Ve&&a&&Af(e),e.flags|=1,Gt(t,e,n,s),e.child)}function w_(t,e,n,a,i){if(ks(e),e.stateNode===null){var s=Or,r=n.contextType;typeof r=="object"&&r!==null&&(s=an(r)),s=new n(a,s),e.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,s.updater=Kp,e.stateNode=s,s._reactInternals=e,s=e.stateNode,s.props=a,s.state=e.memoizedState,s.refs={},Zm(e),r=n.contextType,s.context=typeof r=="object"&&r!==null?an(r):Or,s.state=e.memoizedState,r=n.getDerivedStateFromProps,typeof r=="function"&&(sp(e,n,r,a),s.state=e.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(r=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),r!==s.state&&Kp.enqueueReplaceState(s,s.state,null),xl(e,a,s,i),gl(),s.state=e.memoizedState),typeof s.componentDidMount=="function"&&(e.flags|=4194308),a=!0}else if(t===null){s=e.stateNode;var o=e.memoizedProps,l=Xs(n,o);s.props=l;var u=s.context,d=n.contextType;r=Or,typeof d=="object"&&d!==null&&(r=an(d));var p=n.getDerivedStateFromProps;d=typeof p=="function"||typeof s.getSnapshotBeforeUpdate=="function",o=e.pendingProps!==o,d||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(o||u!==r)&&M_(e,s,a,r),Bi=!1;var f=e.memoizedState;s.state=f,xl(e,a,s,i),gl(),u=e.memoizedState,o||f!==u||Bi?(typeof p=="function"&&(sp(e,n,p,a),u=e.memoizedState),(l=Bi||S_(e,n,l,a,f,u,r))?(d||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(e.flags|=4194308)):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=a,e.memoizedState=u),s.props=a,s.state=u,s.context=r,a=l):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),a=!1)}else{s=e.stateNode,Vp(t,e),r=e.memoizedProps,d=Xs(n,r),s.props=d,p=e.pendingProps,f=s.context,u=n.contextType,l=Or,typeof u=="object"&&u!==null&&(l=an(u)),o=n.getDerivedStateFromProps,(u=typeof o=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(r!==p||f!==l)&&M_(e,s,a,l),Bi=!1,f=e.memoizedState,s.state=f,xl(e,a,s,i),gl();var h=e.memoizedState;r!==p||f!==h||Bi||t!==null&&t.dependencies!==null&&jc(t.dependencies)?(typeof o=="function"&&(sp(e,n,o,a),h=e.memoizedState),(d=Bi||S_(e,n,d,a,f,h,l)||t!==null&&t.dependencies!==null&&jc(t.dependencies))?(u||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(a,h,l),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(a,h,l)),typeof s.componentDidUpdate=="function"&&(e.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof s.componentDidUpdate!="function"||r===t.memoizedProps&&f===t.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||r===t.memoizedProps&&f===t.memoizedState||(e.flags|=1024),e.memoizedProps=a,e.memoizedState=h),s.props=a,s.state=h,s.context=l,a=d):(typeof s.componentDidUpdate!="function"||r===t.memoizedProps&&f===t.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||r===t.memoizedProps&&f===t.memoizedState||(e.flags|=1024),a=!1)}return s=a,Tr(t,e),a=(e.flags&128)!==0,s||a?(s=e.stateNode,n=a&&typeof n.getDerivedStateFromError!="function"?null:s.render(),e.flags|=1,t!==null&&a?(e.child=Gs(e,t.child,null,i),e.child=Gs(e,null,n,i)):Gt(t,e,n,i),e.memoizedState=s.state,t=e.child):t=mi(t,e,i),t}function I_(t,e,n,a){return zs(),e.flags|=256,Gt(t,e,n,a),e.child}var jp={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function $p(t){return{baseLanes:t,cachePool:dv()}}function em(t,e,n){return t=t!==null?t.childLanes&~n:0,e&&(t|=qn),t}function iS(t,e,n){var a=e.pendingProps,i=!1,s=(e.flags&128)!==0,r;if((r=s)||(r=t!==null&&t.memoizedState===null?!1:(rn.current&2)!==0),r&&(i=!0,e.flags&=-129),r=(e.flags&32)!==0,e.flags&=-33,t===null){if(Ve){if(i?Ki(e):Ji(),(t=vt)?(t=aM(t,ha),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:ts!==null?{id:qa,overflow:Xa}:null,retryLane:536870912,hydrationErrors:null},n=lv(t),n.return=e,e.child=n,$t=e,vt=null)):t=null,t===null)throw ns(e);return bg(t)?e.lanes=32:e.lanes=536870912,null}return s=a.children,a=a.fallback,i?(Ji(),i=e.mode,s=Df({mode:"hidden",children:s},i),a=Os(a,i,n,null),s.return=e,a.return=e,s.sibling=a,e.child=s,a=e.child,a.memoizedState=$p(n),a.childLanes=em(t,r,n),e.memoizedState=jp,yl(null,a)):(Ki(e),cg(e,s))}var o=t.memoizedState;if(o!==null){var l=o.dehydrated;if(l!==null)return D1(t,e,s,r,a,l,o,n)}return i?(Ji(),i=a.fallback,s=e.mode,o=t.child,l=o.sibling,a=ui(o,{mode:"hidden",children:a.children}),a.subtreeFlags=o.subtreeFlags&1206910976,l!==null?i=ui(l,i):(i=Os(i,s,n,null),i.flags|=2),i.return=e,a.return=e,a.sibling=i,e.child=a,yl(null,a),a=e.child,i=t.child.memoizedState,i===null?i=$p(n):(s=i.cachePool,s!==null?(o=Ht._currentValue,s=s.parent!==o?{parent:o,pool:o}:s):s=dv(),i={baseLanes:i.baseLanes|n,cachePool:s}),a.memoizedState=i,a.childLanes=em(t,r,n),e.memoizedState=jp,yl(t.child,a)):(Ki(e),n=t.child,t=n.sibling,n=ui(n,{mode:"visible",children:a.children}),n.return=e,n.sibling=null,t!==null&&(r=e.deletions,r===null?(e.deletions=[t],e.flags|=16):r.push(t)),e.child=n,e.memoizedState=null,n)}function cg(t,e){return e=Df({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function Df(t,e){return t=Dn(22,t,null,e),t.lanes=0,t}function pc(t,e,n){return Gs(e,t.child,null,n),t=cg(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function D1(t,e,n,a,i,s,r,o){if(n)return e.flags&256?(Ki(e),e.flags&=-257,pc(t,e,o)):e.memoizedState!==null?(Ji(),e.child=t.child,e.flags|=128,null):(Ji(),s=i.fallback,r=e.mode,i=Df({mode:"visible",children:i.children},r),s=Os(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,Gs(e,t.child,null,o),i=e.child,i.memoizedState=$p(o),i.childLanes=em(t,a,o),e.memoizedState=jp,yl(null,i));if(Ki(e),bg(s)){if(a=s.nextSibling&&s.nextSibling.dataset,a)var l=a.dgst;return a=l,a!==""&&(i=Error(W(419)),i.stack="",i.digest=a,wl({value:i,source:null,stack:null})),pc(t,e,o)}if(kt||Hs(t,e,o,!1),a=(o&t.childLanes)!==0,kt||a){if(as.current!==null)return pc(t,e,o);if(a=pt,a!==null&&(i=Uy(a,o),i!==0&&i!==r.retryLane))throw r.retryLane=i,Js(t,i),Un(a,t,i),ug;return Cm(s)||pf(),pc(t,e,o)}return Cm(s)?(e.flags|=192,e.child=t.child,null):(t=r.treeContext,vt=pa(s.nextSibling),$t=e,Ve=!0,Wi=null,ha=!1,t!==null&&cv(e,t),e=cg(e,i.children),e.flags|=134221824,e)}function R_(t,e,n){t.lanes|=e;var a=t.alternate;a!==null&&(a.lanes|=e),wc(t.return,e,n)}function D_(t){for(var e=null;t!==null;){var n=t.alternate;n!==null&&tf(n)===null&&(e=t),t=t.sibling}return e}function mc(t,e,n,a,i,s){var r=t.memoizedState;r===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:a,tail:n,tailMode:i,treeForkCount:s}:(r.isBackwards=e,r.rendering=null,r.renderingStartTime=0,r.last=a,r.tail=n,r.tailMode=i,r.treeForkCount=s)}function rp(t){var e=t.child;for(t.child=null;e!==null;){var n=e.sibling;e.sibling=t.child,t.child=e,e=n}}function tm(t,e,n){var a=e.pendingProps,i=a.revealOrder,s=a.tail;a=a.children;var r=rn.current;if(e.flags&128)return Rl(e,r),null;var o=(r&2)!==0;if(o?(r=r&1|2,e.flags|=128):r&=1,Rl(e,r),i==="backwards"&&t!==null?(rp(t),Gt(t,e,a,n),rp(t)):Gt(t,e,a,n),a=Ve?Ll:0,!o&&t!==null&&(t.flags&128)!==0)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&R_(t,n,e);else if(t.tag===19)R_(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(i){case"backwards":n=D_(e.child),n===null?(i=e.child,e.child=null):(i=n.sibling,n.sibling=null,rp(e)),mc(e,!0,i,null,s,a);break;case"unstable_legacy-backwards":for(n=null,i=e.child,e.child=null;i!==null;){if(t=i.alternate,t!==null&&tf(t)===null){e.child=i;break}t=i.sibling,i.sibling=n,n=i,i=t}mc(e,!0,n,null,s,a);break;case"together":mc(e,!1,null,null,void 0,a);break;case"independent":e.memoizedState=null;break;default:n=D_(e.child),n===null?(i=e.child,e.child=null):(i=n.sibling,n.sibling=null),mc(e,!1,i,n,s,a)}return e.child}function U_(t,e,n){var a=e.pendingProps;return ki(e,e.type,a.value),Gt(t,e,a.children,n),e.child}function mi(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),ss|=e.lanes,(n&e.childLanes)===0)if(t!==null){if(Hs(t,e,n,!1),(n&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(W(153));if(e.child!==null){for(t=e.child,n=ui(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=ui(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function fg(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&jc(t)))}function U1(t,e,n){switch(e.tag){case 3:qc(e,e.stateNode.containerInfo),ki(e,Ht,t.memoizedState.cache),zs();break;case 27:case 5:Lp(e);break;case 4:qc(e,e.stateNode.containerInfo);break;case 10:ki(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,Xp(e),null;break;case 13:var a=e.memoizedState;if(a!==null){if(a.dehydrated!==null)return Ki(e),e.flags|=128,null;a=Hs(t,e,n,!1);var i=e.child.childLanes;return a||(n&i)!==0?iS(t,e,n):(Ki(e),t=mi(t,e,n),t!==null?t.sibling:null)}Ki(e);break;case 19:if(e.flags&128)return tm(t,e,n);if(i=(t.flags&128)!==0,a=(n&e.childLanes)!==0,a||(Hs(t,e,n,!1),a=(n&e.childLanes)!==0),i){if(a)return tm(t,e,n);e.flags|=128}if(i=e.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),Rl(e,rn.current),a)break;return null;case 22:return e.lanes=0,aS(t,e,n,e.pendingProps);case 24:ki(e,Ht,t.memoizedState.cache)}return mi(t,e,n)}function sS(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps)kt=!0;else{if(!fg(t,n)&&(e.flags&128)===0)return kt=!1,U1(t,e,n);kt=(t.flags&131072)!==0}else kt=!1,Ve&&(e.flags&1048576)!==0&&uv(e,Ll,e.index);switch(e.lanes=0,e.tag){case 16:e:{var a=e.pendingProps;if(t=Is(e.elementType),e.type=t,typeof t=="function")Gm(t)?(a=Xs(t,a),e.tag=1,e=w_(null,e,t,a,n)):(e.tag=0,e=Qp(null,e,t,a,n));else{if(t!=null){var i=t.$$typeof;if(i===Im){e.tag=11,e=T_(null,e,t,a,n);break e}else if(i===Rm){e.tag=14,e=C_(null,e,t,a,n);break e}else if(i===Va){e.tag=10,e.type=t,e=U_(null,e,n);break e}}throw e=Ap(t)||t,Error(W(306,e,""))}}return e;case 0:return Qp(t,e,e.type,e.pendingProps,n);case 1:return a=e.type,i=Xs(a,e.pendingProps),w_(t,e,a,i,n);case 3:e:{if(qc(e,e.stateNode.containerInfo),t===null)throw Error(W(387));a=e.pendingProps;var s=e.memoizedState;i=s.element,Vp(t,e),xl(e,a,null,n);var r=e.memoizedState;if(a=r.cache,ki(e,Ht,a),a!==s.cache&&Hp(e,[Ht],n,!0),gl(),a=r.element,s.isDehydrated)if(s={element:a,isDehydrated:!1,cache:r.cache},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){e=I_(t,e,a,n);break e}else if(a!==i){i=da(Error(W(424)),e),wl(i),e=I_(t,e,a,n);break e}else{switch(t=e.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(vt=pa(t.firstChild),$t=e,Ve=!0,Wi=null,ha=!0,n=mv(e,null,a,n),e.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling}else{if(zs(),a===i){e=mi(t,e,n);break e}Gt(t,e,a,n)}e=e.child}return e;case 26:return Tr(t,e),t===null?(n=ry(e.type,null,e.pendingProps,null))?e.memoizedState=n:Ve||(e.stateNode=ZS(e.type,e.pendingProps,Xi.current,e)):e.memoizedState=ry(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return Lp(e),t===null&&Ve&&(a=e.stateNode=iM(e.type,e.pendingProps,Xi.current),$t=e,ha=!0,i=vt,os(e.type)?(Am=i,vt=pa(a.firstChild)):vt=i),Gt(t,e,e.pendingProps.children,n),Tr(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&Ve&&((i=a=vt)&&(a=CA(a,e.type,e.pendingProps,ha),a!==null?(e.stateNode=a,$t=e,vt=pa(a.firstChild),ha=!1,i=!0):i=!1),i||ns(e)),Lp(e),i=e.type,s=e.pendingProps,r=t!==null?t.memoizedProps:null,a=s.children,Mm(i,s)?a=null:r!==null&&Mm(i,r)&&(e.flags|=32),e.memoizedState!==null&&(i=jm(t,e,M1,null,null,n),so._currentValue=i),Tr(t,e),Gt(t,e,a,n),e.child;case 6:return t===null&&Ve&&((t=n=vt)&&(n=AA(n,e.pendingProps,ha),n!==null?(e.stateNode=n,$t=e,vt=null,t=!0):t=!1),t||ns(e)),null;case 13:return iS(t,e,n);case 4:return qc(e,e.stateNode.containerInfo),a=e.pendingProps,t===null?e.child=Gs(e,null,a,n):Gt(t,e,a,n),e.child;case 11:return T_(t,e,e.type,e.pendingProps,n);case 7:return a=e.pendingProps,Tr(t,e),Gt(t,e,a,n),e.child;case 8:return Gt(t,e,e.pendingProps.children,n),e.child;case 12:return Gt(t,e,e.pendingProps.children,n),e.child;case 10:return U_(t,e,n);case 9:return i=e.type._context,a=e.pendingProps.children,ks(e),i=an(i),a=a(i),e.flags|=1,Gt(t,e,a,n),e.child;case 14:return C_(t,e,e.type,e.pendingProps,n);case 15:return nS(t,e,e.type,e.pendingProps,n);case 19:return tm(t,e,n);case 31:return R1(t,e,n);case 22:return aS(t,e,n,e.pendingProps);case 24:return ks(e),a=an(Ht),t===null?(i=Wm(),i===null&&(i=pt,s=Xm(),i.pooledCache=s,s.refCount++,s!==null&&(i.pooledCacheLanes|=n),i=s),e.memoizedState={parent:a,cache:i},Zm(e),ki(e,Ht,i)):((t.lanes&n)!==0&&(Vp(t,e),xl(e,null,null,n),gl()),i=t.memoizedState,s=e.memoizedState,i.parent!==a?(i={parent:a,cache:a},e.memoizedState=i,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=i),ki(e,Ht,a)):(a=s.cache,ki(e,Ht,a),a!==i.cache&&Hp(e,[Ht],n,!0))),Gt(t,e,e.pendingProps.children,n),e.child;case 30:return e.stateNode===null&&(e.stateNode={autoName:null,paired:null,clones:null,ref:null}),a=e.pendingProps,a.name!=null&&a.name!=="auto"?e.flags|=t===null?18882560:18874368:Ve&&Af(e),t!==null&&t.memoizedProps.name!==a.name?e.flags|=4194816:Tr(t,e),Gt(t,e,a.children,n),e.child;case 29:throw e.pendingProps}throw Error(W(156,e.tag))}function ri(t){t.flags|=4}function op(t,e,n,a,i){var s;if((s=(t.mode&32)!==0)&&(s=n===null?uy(e,a):uy(e,a)&&(a.src!==n.src||a.srcSet!==n.srcSet)),s){if(t.flags|=16777216,(i&335544128)===i)if(t.stateNode.complete)t.flags|=8192;else if(PS())t.flags|=8192;else throw Bs=$c,Ym}else t.flags&=-16777217}function P_(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!lM(e))if(PS())t.flags|=8192;else throw Bs=$c,Ym}function gc(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?Iy():536870912,t.lanes|=e,$r|=e)}function nl(t,e){if(!Ve)switch(t.tailMode){case"visible":break;case"collapsed":for(var n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:a.sibling=null;break;default:for(e=t.tail,n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null}}function yt(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,a=0;if(e)for(var i=t.child;i!==null;)n|=i.lanes|i.childLanes,a|=i.subtreeFlags&1206910976,a|=i.flags&1206910976,i.return=t,i=i.sibling;else for(i=t.child;i!==null;)n|=i.lanes|i.childLanes,a|=i.subtreeFlags,a|=i.flags,i.return=t,i=i.sibling;return t.subtreeFlags|=a,t.childLanes=n,e}function P1(t,e,n){var a=e.pendingProps;switch(qm(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return yt(e),null;case 1:return yt(e),null;case 3:return n=e.stateNode,a=null,t!==null&&(a=t.memoizedState.cache),e.memoizedState.cache!==a&&(e.flags|=2048),ci(Ht),Kr(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(t===null||t.child===null)&&(Mr(e)?ri(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,np())),yt(e),null;case 26:var i=e.type,s=e.memoizedState;return t===null?(ri(e),s!==null?(yt(e),P_(e,s)):(yt(e),op(e,i,null,a,n))):s?s!==t.memoizedState?(ri(e),yt(e),P_(e,s)):(yt(e),e.flags&=-16777217):(t=t.memoizedProps,t!==a&&ri(e),yt(e),op(e,i,t,a,n)),null;case 27:if(Xc(e),n=Xi.current,i=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==a&&ri(e);else{if(!a){if(e.stateNode===null)throw Error(W(166));return yt(e),e.subtreeFlags&=-33554433,null}t=Wa.current,Mr(e)?o_(e,t):(t=iM(i,a,n),e.stateNode=t,ri(e))}return yt(e),e.subtreeFlags&=-33554433,null;case 5:if(Xc(e),i=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==a&&ri(e);else{if(!a){if(e.stateNode===null)throw Error(W(166));return yt(e),e.subtreeFlags&=-33554433,null}if(s=Wa.current,Mr(e))o_(e,s);else{var r=Ol(Xi.current);switch(s){case 1:s=r.createElementNS("http://www.w3.org/2000/svg",i);break;case 2:s=r.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;default:switch(i){case"svg":s=r.createElementNS("http://www.w3.org/2000/svg",i);break;case"math":s=r.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;case"script":s=r.createElement("div"),s.innerHTML="<script><\/script>",s=s.removeChild(s.firstChild);break;case"select":s=typeof a.is=="string"?r.createElement("select",{is:a.is}):r.createElement("select"),a.multiple?s.multiple=!0:a.size&&(s.size=a.size);break;default:s=typeof a.is=="string"?r.createElement(i,{is:a.is}):r.createElement(i)}}s[nn]=e,s[On]=a;e:for(r=e.child;r!==null;){if(r.tag===5||r.tag===6)s.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===e)break e;for(;r.sibling===null;){if(r.return===null||r.return===e)break e;r=r.return}r.sibling.return=r.return,r=r.sibling}e.stateNode=s;e:switch(on(s,i,a),i){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}a&&ri(e)}}return yt(e),e.subtreeFlags&=-33554433,op(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,n),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==a&&ri(e);else{if(typeof a!="string"&&e.stateNode===null)throw Error(W(166));if(t=Xi.current,Mr(e)){if(t=e.stateNode,n=e.memoizedProps,a=null,i=$t,i!==null)switch(i.tag){case 27:case 5:a=i.memoizedProps}t[nn]=e,t=!!(t.nodeValue===n||a!==null&&a.suppressHydrationWarning===!0||WS(t.nodeValue,n)),t||ns(e,!0)}else t=Ol(t).createTextNode(a),t[nn]=e,e.stateNode=t}return yt(e),null;case 31:if(n=e.memoizedState,t===null||t.memoizedState!==null){if(a=Mr(e),n!==null){if(t===null){if(!a)throw Error(W(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(W(557));t[nn]=e}else zs(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;yt(e),t=!1}else n=np(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=n),t=!0;if(!t)return e.flags&256?(Vn(e),e):(Vn(e),null);if((e.flags&128)!==0)throw Error(W(558))}return yt(e),null;case 13:if(a=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(i=Mr(e),a!==null&&a.dehydrated!==null){if(t===null){if(!i)throw Error(W(318));if(i=e.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(W(317));i[nn]=e}else zs(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;yt(e),i=!1}else i=np(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=i),i=!0;if(!i)return e.flags&256?(Vn(e),e):(Vn(e),null)}return Vn(e),(e.flags&128)!==0?(e.lanes=n,e):(n=a!==null,t=t!==null&&t.memoizedState!==null,n&&(a=e.child,i=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(i=a.alternate.memoizedState.cachePool.pool),s=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(s=a.memoizedState.cachePool.pool),s!==i&&(a.flags|=2048)),n!==t&&n&&(e.child.flags|=8192),gc(e,e.updateQueue),yt(e),null);case 4:return Kr(),t===null&&vg(e.stateNode.containerInfo),e.flags|=67108864,yt(e),null;case 10:return ci(e.type),yt(e),null;case 19:if(Jm(e),a=e.memoizedState,a===null)return yt(e),null;if(i=(e.flags&128)!==0,s=a.rendering,s===null)if(i)nl(a,!1);else{if(Ot!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(s=tf(t),s!==null){for(e.flags|=128,nl(a,!1),t=s.updateQueue,e.updateQueue=t,gc(e,t),e.subtreeFlags=0,t=n,n=e.child;n!==null;)ov(n,t),n=n.sibling;return Rl(e,rn.current&1|2),Ve&&oi(e,a.treeForkCount),e.child}t=t.sibling}a.tail!==null&&Xn()>df&&(e.flags|=128,i=!0,nl(a,!1),e.lanes=4194304)}else{if(!i)if(t=tf(s),t!==null){if(e.flags|=128,i=!0,t=t.updateQueue,e.updateQueue=t,gc(e,t),nl(a,!0),a.tail===null&&a.tailMode!=="collapsed"&&a.tailMode!=="visible"&&!s.alternate&&!Ve)return yt(e),null}else 2*Xn()-a.renderingStartTime>df&&n!==536870912&&(e.flags|=128,i=!0,nl(a,!1),e.lanes=4194304);a.isBackwards?(s.sibling=e.child,e.child=s):(t=a.last,t!==null?t.sibling=s:e.child=s,a.last=s)}if(a.tail!==null){t=a.tail;e:{for(n=t;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return a.rendering=t,a.tail=t.sibling,a.renderingStartTime=Xn(),t.sibling=null,s=rn.current,s=i?s&1|2:s&1,a.tailMode==="visible"||a.tailMode==="collapsed"||!n||Ve?Rl(e,s):(n=s,St(ln,e),St(rn,n),hn===null&&(hn=e)),Ve&&oi(e,a.treeForkCount),t}return yt(e),null;case 22:case 23:return Vn(e),Km(),a=e.memoizedState!==null,t!==null?t.memoizedState!==null!==a&&(e.flags|=8192):a&&(e.flags|=8192),a?(n&536870912)!==0&&(e.flags&128)===0&&(yt(e),e.subtreeFlags&6&&(e.flags|=8192)):yt(e),n=e.updateQueue,n!==null&&gc(e,n.retryQueue),n=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),a=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),a!==n&&(e.flags|=2048),t!==null&&sn(Ns),null;case 24:return n=null,t!==null&&(n=t.memoizedState.cache),e.memoizedState.cache!==n&&(e.flags|=2048),ci(Ht),yt(e),null;case 25:return null;case 30:return e.flags|=33554432,yt(e),null}throw Error(W(156,e.tag))}function O1(t,e){switch(qm(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return ci(Ht),Kr(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return Xc(e),null;case 31:if(e.memoizedState!==null){if(Vn(e),e.alternate===null)throw Error(W(340));zs()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(Vn(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(W(340));zs()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Jm(e),t=e.flags,t&65536?(e.flags=t&-65537|128,t=e.memoizedState,t!==null&&(t.rendering=null,t.tail=null),e.flags|=4,e):null;case 4:return Kr(),null;case 10:return ci(e.type),null;case 22:case 23:return Vn(e),Km(),t!==null&&sn(Ns),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return ci(Ht),null;case 25:return null;default:return null}}function rS(t,e){switch(qm(e),e.tag){case 3:ci(Ht),Kr();break;case 26:case 27:case 5:Xc(e);break;case 4:Kr();break;case 31:e.memoizedState!==null&&Vn(e);break;case 13:Vn(e);break;case 19:Jm(e);break;case 10:ci(e.type);break;case 22:case 23:Vn(e),Km(),t!==null&&sn(Ns);break;case 24:ci(Ht)}}function Zl(t,e){try{var n=e.updateQueue,a=n!==null?n.lastEffect:null;if(a!==null){var i=a.next;n=i;do{if((n.tag&t)===t){a=void 0;var s=n.create,r=n.inst;a=s(),r.destroy=a}n=n.next}while(n!==i)}}catch(o){ot(e,e.return,o)}}function is(t,e,n){try{var a=e.updateQueue,i=a!==null?a.lastEffect:null;if(i!==null){var s=i.next;a=s;do{if((a.tag&t)===t){var r=a.inst,o=r.destroy;if(o!==void 0){r.destroy=void 0,i=e;var l=n,u=o;try{u()}catch(d){ot(i,l,d)}}}a=a.next}while(a!==s)}}catch(d){ot(e,e.return,d)}}function oS(t){var e=t.updateQueue;if(e!==null){var n=t.stateNode;try{xv(e,n)}catch(a){ot(t,t.return,a)}}}function lS(t,e,n){n.props=Xs(t.type,t.memoizedProps),n.state=t.memoizedState;try{n.componentWillUnmount()}catch(a){ot(t,e,a)}}function Ha(t,e){try{var n=t.ref;if(n!==null){switch(t.tag){case 26:case 27:case 5:var a=t.stateNode;break;case 30:var i=t.stateNode,s=di(t.memoizedProps,i);(i.ref===null||i.ref.name!==s)&&(i.ref=jS(s)),a=i.ref;break;case 7:if(t.stateNode===null){var r=new Jn(t);Pn(t.child,!1,bA,r,void 0,void 0),t.stateNode=r}a=t.stateNode;break;default:a=t.stateNode}typeof n=="function"?t.refCleanup=n(a):n.current=a}}catch(o){ot(t,e,o)}}function tn(t,e){var n=t.ref,a=t.refCleanup;if(n!==null)if(typeof a=="function")try{a()}catch(i){ot(t,e,i)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(i){ot(t,e,i)}else n.current=null}function of(t,e){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&e!==null)for(var n=0;n<e.length;n++)nM(t.stateNode,e[n])}function O_(t){for(var e=t.return;e!==null&&(hg(e)&&nM(t.stateNode,e.stateNode),!dg(e));)e=e.return}function vl(t){for(var e=t.return;e!==null&&(hg(e)&&TA(t.stateNode,e.stateNode),!dg(e));)e=e.return}function dg(t){return t.tag===5||t.tag===3||t.tag===27}function hg(t){return t&&t.tag===7&&t.stateNode!==null}function nm(t){var e=t.type,n=t.memoizedProps,a=t.stateNode;try{e:switch(e){case"button":case"input":case"select":case"textarea":n.autoFocus&&a.focus();break e;case"img":n.src?a.src=n.src:n.srcSet&&(a.srcset=n.srcSet)}}catch(i){ot(t,t.return,i)}}function lp(t,e,n){try{var a=t.stateNode;sA(a,t.type,n,e),a[On]=e}catch(i){ot(t,t.return,i)}}function uS(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&os(t.type)||t.tag===4}function up(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||uS(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&os(t.type)||t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function am(t,e,n,a){var i=t.tag;if(i===5||i===6)i=t.stateNode,e?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(i,e):(e=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,e.appendChild(i),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=Ga)),of(t,a),$e=!0;else if(i!==4&&(i===27&&(of(t,a),a=null,os(t.type)&&(n=t.stateNode,e=null)),t=t.child,t!==null))for(am(t,e,n,a),t=t.sibling;t!==null;)am(t,e,n,a),t=t.sibling}function lf(t,e,n,a){var i=t.tag;if(i===5||i===6)i=t.stateNode,e?n.insertBefore(i,e):n.appendChild(i),of(t,a),$e=!0;else if(i!==4&&(i===27&&(of(t,a),a=null,os(t.type)&&(n=t.stateNode)),t=t.child,t!==null))for(lf(t,e,n,a),t=t.sibling;t!==null;)lf(t,e,n,a),t=t.sibling}function cS(t){var e=t.stateNode,n=t.memoizedProps;try{for(var a=t.type,i=e.attributes;i.length;)e.removeAttributeNode(i[0]);on(e,a,n),e[nn]=t,e[On]=n}catch(s){ot(t,t.return,s)}}var uf=!1,Gn=null;function N_(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(uf=!0)}var ka=null;function B_(){var t=ka;return ka=null,t}var Rn=0;function fo(t,e,n,a,i){return Rn=0,fS(t.child,e,n,a,i)}function fS(t,e,n,a,i){for(var s=!1;t!==null;){if(t.tag===5){var r=t.stateNode;if(a!==null){var o=bm(r);a.push(o),o.view&&(s=!0)}else s||bm(r).view&&(s=!0);uf=!0,KS(r,Rn===0?e:e+"_"+Rn,n),Rn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&i||fS(t.child,e,n,a,i)&&(s=!0));t=t.sibling}return s}function Za(t,e){for(;t!==null;)t.tag===5?JS(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&e||Za(t.child,e)),t=t.sibling}function Pc(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Pc(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var e=t.memoizedProps;if(e.name==null||e.name==="auto")throw Error(W(544));var n=e.name;e=_i(e.default,e.share),e!=="none"&&(fo(t,n,e,null,!1)||Za(t.child,!1))}t=t.sibling}}function im(t,e){if(t.tag===30){var n=t.stateNode,a=t.memoizedProps,i=di(a,n),s=_i(a.default,n.paired?a.share:a.enter);s!=="none"?fo(t,i,s,null,!1)?(Pc(t),n.paired||e||eo(t,a.onEnter)):Za(t.child,!1):Pc(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)im(t,e),t=t.sibling;else Pc(t)}function sm(t){if(Gn!==null&&Gn.size!==0){var e=Gn;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.memoizedProps,a=n.name;if(a!=null&&a!=="auto"){var i=e.get(a);if(i!==void 0){var s=_i(n.default,n.share);if(s!=="none"&&(fo(t,a,s,null,!1)?(s=t.stateNode,i.paired=s,s.paired=i,eo(t,n.onShare)):Za(t.child,!1)),e.delete(a),e.size===0)break}}}sm(t)}t=t.sibling}}}function rm(t){if(t.tag===30){var e=t.memoizedProps,n=di(e,t.stateNode),a=Gn!==null?Gn.get(n):void 0,i=_i(e.default,a!==void 0?e.share:e.exit);i!=="none"&&(fo(t,n,i,null,!1)?a!==void 0?(i=t.stateNode,a.paired=i,i.paired=a,Gn.delete(n),eo(t,e.onShare)):eo(t,e.onExit):Za(t.child,!1)),Gn!==null&&sm(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)rm(t),t=t.sibling;else Gn!==null&&sm(t)}function dS(t){for(t=t.child;t!==null;){if(t.tag===30){var e=t.memoizedProps,n=di(e,t.stateNode);e=_i(e.default,e.update),t.flags&=-5,e!=="none"&&fo(t,n,e,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&dS(t);t=t.sibling}}function om(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var e=t.stateNode;e.paired!==null&&(e.paired=null,Za(t.child,!1))}om(t)}t=t.sibling}}function Oc(t){if(t.tag===30)t.stateNode.paired=null,Za(t.child,!1),om(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Oc(t),t=t.sibling;else om(t)}function hS(t){for(t=t.child;t!==null;)t.tag===30?Za(t.child,!1):(t.subtreeFlags&33554432)!==0&&hS(t),t=t.sibling}function pg(t,e,n,a,i,s,r){for(var o=!1;e!==null;){if(e.tag===5){var l=e.stateNode;if(s!==null&&Rn<s.length){var u=s[Rn],d=bm(l);(u.view||d.view)&&(o=!0);var p;if(p=(t.flags&4)===0)if(d.clip)p=!0;else{p=u.rect;var f=d.rect;p=p.y!==f.y||p.x!==f.x||p.height!==f.height||p.width!==f.width}p&&(t.flags|=4),d.abs?d=!u.abs:(u=u.rect,d=d.rect,d=u.height!==d.height||u.width!==d.width),d&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&KS(l,Rn===0?n:n+"_"+Rn,i),o&&(t.flags&4)!==0||(ka===null&&(ka=[]),ka.push(l,Rn===0?a:a+"_"+Rn,e.memoizedProps)),Rn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&r?t.flags|=e.flags&32:pg(t,e.child,n,a,i,s,r)&&(o=!0));e=e.sibling}return o}function pS(t,e){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=t.stateNode,i=di(n,a),s=_i(n.default,n.update);if(e){a=a.clones;var r=a===null?null:a.map(fA)}else r=t.memoizedState,t.memoizedState=null;a=t;var o=t.child;Rn=0,i=pg(a,o,i,i,s,r,!1),(t.flags&4)!==0&&i&&(e||eo(t,n.onUpdate))}else(t.subtreeFlags&33554432)!==0&&pS(t,e);t=t.sibling}}var Jt=!1,it=!1,Ba=!1,cp=!1,F_=typeof WeakSet=="function"?WeakSet:Set,Qt=null,Fa=!1,cl=!1,cf=!1,lm=!1;function N1(t,e,n){if(t=t.containerInfo,vm=ro,t=$y(t),Hm(t)){if("selectionStart"in t)var a={start:t.selectionStart,end:t.selectionEnd};else e:{a=(a=t.ownerDocument)&&a.defaultView||window;var i=a.getSelection&&a.getSelection();if(i&&i.rangeCount!==0){a=i.anchorNode;var s=i.anchorOffset,r=i.focusNode;i=i.focusOffset;try{a.nodeType,r.nodeType}catch{a=null;break e}var o=0,l=-1,u=-1,d=0,p=0,f=t,h=null;t:for(;;){for(var x;f!==a||s!==0&&f.nodeType!==3||(l=o+s),f!==r||i!==0&&f.nodeType!==3||(u=o+i),f.nodeType===3&&(o+=f.nodeValue.length),(x=f.firstChild)!==null;)h=f,f=x;for(;;){if(f===t)break t;if(h===a&&++d===s&&(l=o),h===r&&++p===i&&(u=o),(x=f.nextSibling)!==null)break;f=h,h=f.parentNode}f=x}a=l===-1||u===-1?null:{start:l,end:u}}else a=null}a=a||{start:0,end:0}}else a=null;for(Sm={focusedElem:t,selectionRange:a},ro=!1,n=(n&335544064)===n,Qt=e,e=n?9270:1024;Qt!==null;){if(t=Qt,n&&(a=t.deletions,a!==null))for(s=0;s<a.length;s++)n&&rm(a[s]);if(t.alternate===null&&(t.flags&2)!==0)n&&N_(t),xc(n);else{if(t.tag===22){if(a=t.alternate,t.memoizedState!==null){a!==null&&a.memoizedState===null&&n&&rm(a),xc(n);continue}else if(a!==null&&a.memoizedState!==null){n&&N_(t),xc(n);continue}}a=t.child,(t.subtreeFlags&e)!==0&&a!==null?(a.return=t,Qt=a):(n&&dS(t),xc(n))}}Gn=null}function xc(t){for(;Qt!==null;){var e=Qt,n=t,a=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 15:break;case 1:if((i&1024)!==0&&a!==null){n=void 0,i=a.memoizedProps,a=a.memoizedState;var s=e.stateNode;try{var r=Xs(e.type,i);n=s.getSnapshotBeforeUpdate(r,a),s.__reactInternalSnapshotBeforeUpdate=n}catch(o){ot(e,e.return,o)}}break;case 3:if((i&1024)!==0){if(a=e.stateNode.containerInfo,n=a.nodeType,n===9)Tm(a);else if(n===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":Tm(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&a!==null&&(n=di(a.memoizedProps,a.stateNode),i=e.memoizedProps,i=_i(i.default,i.update),i!=="none"&&fo(a,n,i,a.memoizedState=[],!0));break;default:if((i&1024)!==0)throw Error(W(163))}if(a=e.sibling,a!==null){a.return=e.return,Qt=a;break}Qt=e.return}}function mS(t,e,n){var a=n.flags;switch(n.tag){case 0:case 11:case 15:za(t,n),a&4&&Zl(5,n);break;case 1:if(za(t,n),a&4)if(t=n.stateNode,e===null)try{t.componentDidMount()}catch(r){ot(n,n.return,r)}else{var i=Xs(n.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(i,e,t.__reactInternalSnapshotBeforeUpdate)}catch(r){ot(n,n.return,r)}}a&64&&oS(n),a&512&&Ha(n,n.return);break;case 3:if(za(t,n),a&64&&(t=n.updateQueue,t!==null)){if(e=null,n.child!==null)switch(n.child.tag){case 27:case 5:e=n.child.stateNode;break;case 1:e=n.child.stateNode}try{xv(t,e)}catch(r){ot(n,n.return,r)}}break;case 27:e===null&&a&4&&cS(n);case 26:case 5:za(t,n),e===null&&a&4&&nm(n),a&512&&Ha(n,n.return);break;case 12:za(t,n);break;case 31:za(t,n),a&4&&yS(t,n);break;case 13:za(t,n),a&4&&vS(t,n),a&64&&(t=n.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(n=Z1.bind(null,n),EA(t,n))));break;case 22:if(a=n.memoizedState!==null||Jt,!a){var s=e!==null&&e.memoizedState!==null||it;e=Jt,i=it,Jt=a,(it=s)&&!i?(a=2,(n.subtreeFlags&8772)!==0&&(a|=1),Ta(t,n,a)):za(t,n),Jt=e,it=i}break;case 30:za(t,n),a&512&&Ha(n,n.return);break;case 7:a&512&&Ha(n,n.return);default:za(t,n)}}function um(t,e){for(t=t.child;t!==null;)gS(t,e),t=t.sibling}function gS(t,e){switch(t.tag){case 5:case 26:try{var n=t.stateNode;if(e){var a=n.style;typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"}else{var i=t.stateNode,s=t.memoizedProps.style,r=s!=null&&s.hasOwnProperty("display")?s.display:null;i.style.display=r==null||typeof r=="boolean"?"":(""+r).trim()}}catch(l){ot(t,t.return,l)}cm(t,e);break;case 6:try{t.stateNode.nodeValue=e?"":t.memoizedProps,$e=!0}catch(l){ot(t,t.return,l)}break;case 18:try{var o=t.stateNode;e?ey(o,!0):ey(t.stateNode,!1)}catch(l){ot(t,t.return,l)}break;case 22:case 23:t.memoizedState===null&&um(t,e);break;default:um(t,e)}}function cm(t,e){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){e:{var n=t,a=e;switch(n.tag){case 4:gS(n,a);break e;case 22:n.memoizedState===null&&cm(n,a);break e;default:cm(n,a)}}t=t.sibling}}function xS(t){var e=t.alternate;e!==null&&(t.alternate=null,xS(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&vf(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Lt=null,wn=!1;function ba(t,e,n){for(n=n.child;n!==null;)_S(t,e,n),n=n.sibling}function _S(t,e,n){if(Wn&&typeof Wn.onCommitFiberUnmount=="function")try{Wn.onCommitFiberUnmount(kl,n)}catch{}switch(n.tag){case 26:it||tn(n,e),ba(t,e,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!it&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:it||tn(n,e),vl(n);var a=Lt,i=wn;os(n.type)&&(Lt=n.stateNode,wn=!1),ba(t,e,n),sM(n.stateNode,n.type,n.memoizedProps),Lt=a,wn=i;break;case 5:it||tn(n,e),vl(n);case 6:if(n.tag===6&&vl(n),a=Lt,i=wn,Lt=null,ba(t,e,n),Lt=a,wn=i,Lt!==null)if(wn)try{(Lt.nodeType===9?Lt.body:Lt.nodeName==="HTML"?Lt.ownerDocument.body:Lt).removeChild(n.stateNode),$e=!0}catch(s){ot(n,e,s)}else try{Lt.removeChild(n.stateNode),$e=!0}catch(s){ot(n,e,s)}break;case 18:Lt!==null&&(wn?(t=Lt,$_(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,n.stateNode),oo(t)):$_(Lt,n.stateNode));break;case 4:a=Lt,i=wn,Lt=n.stateNode.containerInfo,wn=!0,ba(t,e,n),Lt=a,wn=i;break;case 0:case 11:case 14:case 15:is(2,n,e),it||is(4,n,e),ba(t,e,n);break;case 1:it||(tn(n,e),a=n.stateNode,typeof a.componentWillUnmount=="function"&&lS(n,e,a)),ba(t,e,n);break;case 21:ba(t,e,n);break;case 22:it=(a=it)||n.memoizedState!==null,ba(t,e,n),it=a;break;case 30:tn(n,e),ba(t,e,n);break;case 7:it||tn(n,e),ba(t,e,n);break;default:ba(t,e,n)}}function yS(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{oo(t)}catch(n){ot(e,e.return,n)}}}function vS(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{oo(t)}catch(n){ot(e,e.return,n)}}function B1(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new F_),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new F_),e;default:throw Error(W(435,t.tag))}}function _c(t,e){var n=B1(t);e.forEach(function(a){if(!n.has(a)){n.add(a);var i=K1.bind(null,t,a);a.then(i,i)}})}function Sn(t,e,n){var a=e.deletions;if(a!==null)for(var i=0;i<a.length;i++){var s=a[i],r=t,o=e,l=o;e:for(;l!==null;){switch(l.tag){case 27:if(os(l.type)){Lt=l.stateNode,wn=!1;break e}break;case 5:Lt=l.stateNode,wn=!1;break e;case 3:case 4:Lt=l.stateNode.containerInfo,wn=!0;break e}l=l.return}if(Lt===null)throw Error(W(160));_S(r,o,s),Lt=null,wn=!1,r=s.alternate,r!==null&&(r.return=null),s.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)SS(e,t,n),e=e.sibling}var Ca=null;function SS(t,e,n){var a=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(i&4&&(a=t.updateQueue,a=a!==null?a.events:null,a!==null))for(var s=0;s<a.length;s++){var r=a[s];r.ref.impl=r.nextImpl}Sn(e,t,n),Mn(t),i&4&&(is(3,t,t.return),Zl(3,t),is(5,t,t.return));break;case 1:Sn(e,t,n),Mn(t),i&512&&(it||a===null||tn(a,a.return)),i&64&&Jt&&(t=t.updateQueue,t!==null&&(e=t.callbacks,e!==null&&(n=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=n===null?e:n.concat(e))));break;case 26:if(s=Ca,Sn(e,t,n),Mn(t),i&512&&(it||a===null||tn(a,a.return)),i&4)if(i=a!==null?a.memoizedState:null,n=t.memoizedState,a===null)if(n===null)if(t.stateNode===null)if(Jt)t.stateNode=ZS(t.type,t.memoizedProps,e.containerInfo,t);else{e:{e=t.type,n=t.memoizedProps,i=s.ownerDocument||s;t:switch(e){case"title":a=i.getElementsByTagName("title")[0],(!a||a[ql]||a[nn]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=i.createElement(e),i.head.insertBefore(a,i.querySelector("head > title"))),on(a,e,n),a[nn]=t,jt(a),e=a;break e;case"link":if(s=ly("link","href",i).get(e+(n.href||""))){for(r=0;r<s.length;r++)if(a=s[r],a.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&a.getAttribute("rel")===(n.rel==null?null:n.rel)&&a.getAttribute("title")===(n.title==null?null:n.title)&&a.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){s.splice(r,1);break t}}a=i.createElement(e),on(a,e,n),i.head.appendChild(a);break;case"meta":if(s=ly("meta","content",i).get(e+(n.content||""))){for(r=0;r<s.length;r++)if(a=s[r],a.getAttribute("content")===(n.content==null?null:""+n.content)&&a.getAttribute("name")===(n.name==null?null:n.name)&&a.getAttribute("property")===(n.property==null?null:n.property)&&a.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&a.getAttribute("charset")===(n.charSet==null?null:n.charSet)){s.splice(r,1);break t}}a=i.createElement(e),on(a,e,n),i.head.appendChild(a);break;default:throw Error(W(468,e))}a[nn]=t,jt(a),e=a}t.stateNode=e}else Jt||Em(s,t.type,t.stateNode);else t.stateNode=oy(s,n,t.memoizedProps);else i!==n?(i===null?(e=a.stateNode,e===null||it||e.parentNode.removeChild(e)):i.count--,n===null?Jt||Em(s,t.type,t.stateNode):oy(s,n,t.memoizedProps)):n===null&&t.stateNode!==null&&lp(t,t.memoizedProps,a.memoizedProps);break;case 27:Sn(e,t,n),Mn(t),i&512&&(it||a===null||tn(a,a.return)),a!==null&&i&4&&lp(t,t.memoizedProps,a.memoizedProps);break;case 5:if(s=Ba,Ba=!1,Sn(e,t,n),Ba=s,Mn(t),i&512&&(it||a===null||tn(a,a.return)),t.flags&32){e=t.stateNode;try{Qr(e,""),$e=!0}catch(d){ot(t,t.return,d)}}i&4&&t.stateNode!=null&&(e=t.memoizedProps,lp(t,e,a!==null?a.memoizedProps:e)),i&1024&&(cp=!0);break;case 6:if(Sn(e,t,n),Mn(t),i&4){if(t.stateNode===null)throw Error(W(162));e=t.memoizedProps,n=t.stateNode;try{n.nodeValue=e,$e=!0}catch(d){ot(t,t.return,d)}}break;case 3:if($e=!1,zc=null,s=Ca,Ca=Nl(e.containerInfo),Sn(e,t,n),Ca=s,Mn(t),i&4&&a!==null&&a.memoizedState.isDehydrated)try{oo(e.containerInfo)}catch(d){ot(t,t.return,d)}cp&&(cp=!1,MS(t)),$e=!1;break;case 4:i=Ba,Ba=Jt,a=q0(),s=Ca,Ca=Nl(t.stateNode.containerInfo),Sn(e,t,n),Mn(t),Ca=s,$e&&cl&&(cf=!0),$e=a,Ba=i;break;case 12:Sn(e,t,n),Mn(t);break;case 31:Sn(e,t,n),Mn(t),i&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,_c(t,e)));break;case 13:Sn(e,t,n),Mn(t),t.child.flags&8192&&t.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Uf=Xn()),i&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,_c(t,e)));break;case 22:s=t.memoizedState!==null,r=a!==null&&a.memoizedState!==null;var o=Jt,l=it,u=Ba;Jt=o||s,Ba=u||s,it=l||r,Sn(e,t,n),it=l,Ba=u,Jt=o,Mn(t),i&8192&&(e=t.stateNode,e._visibility=s?e._visibility&-2:e._visibility|1,!s||a===null||r||Jt||it||(e=r||it,n=Jt,a=it,Jt=s||Jt,it=e,Oi(t,2),Jt=n,it=a),!s&&Ba||um(t,s)),i&4&&(e=t.updateQueue,e!==null&&(n=e.retryQueue,n!==null&&(e.retryQueue=null,_c(t,n))));break;case 19:Sn(e,t,n),Mn(t),i&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,_c(t,e)));break;case 30:i&512&&(it||a===null||tn(a,a.return)),i=q0(),s=cl,r=(n&335544064)===n,o=t.memoizedProps,cl=r&&_i(o.default,o.update)!=="none",Sn(e,t,n),Mn(t),r&&a!==null&&$e&&(t.flags|=4),cl=s,$e=i;break;case 21:break;case 7:i&512&&(it||a===null||tn(a,a.return)),a&&a.stateNode!==null&&(a.stateNode._fragmentFiber=t);default:Sn(e,t,n),Mn(t)}}function Mn(t){var e=t.flags;if(e&2){try{for(var n,a=t.return;a!==null;){if(uS(a)){n=a;break}a=a.return}a=null;for(var i=t.return;i!==null;){if(hg(i)){var s=i.stateNode;a===null?a=[s]:a.push(s)}if(dg(i))break;i=i.return}var r=a;if(n==null)throw Error(W(160));switch(n.tag){case 27:var o=n.stateNode,l=up(t);lf(t,l,o,r);break;case 5:var u=n.stateNode;n.flags&32&&(Qr(u,""),n.flags&=-33);var d=up(t);lf(t,d,u,r);break;case 3:case 4:var p=n.stateNode.containerInfo,f=up(t);am(t,f,p,r);break;default:throw Error(W(161))}}catch(h){ot(t,t.return,h)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function MS(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;MS(e),e.tag===5&&e.flags&1024&&(e=e.stateNode,ro=!0,e.reset(),ro=!1),t=t.sibling}}function br(t,e){if(e.subtreeFlags&9270)for(e=e.child;e!==null;)bS(e,t),e=e.sibling;else pS(e,!1)}function bS(t,e){var n=t.alternate;if(n===null)im(t,!1);else switch(t.tag){case 3:if(lm=Fa=!1,B_(),br(e,t),!Fa&&!cf){if(t=ka,t!==null)for(var a=0;a<t.length;a+=3){n=t[a];var i=t[a+1];JS(n,t[a+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+i+")"})}t=e.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),lm=!0}ka=null;break;case 5:br(e,t);break;case 4:a=Fa,Fa=!1,br(e,t),Fa&&(cf=!0),Fa=a;break;case 22:t.memoizedState===null&&(n.memoizedState!==null?im(t,!1):br(e,t));break;case 30:a=Fa,i=B_(),Fa=!1,br(e,t),Fa&&(t.flags|=4);var s=t.memoizedProps,r=t.stateNode;e=di(s,r),r=di(n.memoizedProps,r);var o=_i(s.default,s.update);o==="none"?e=!1:(s=n.memoizedState,n.memoizedState=null,n=t.child,Rn=0,e=pg(t,n,e,r,o,s,!0),Rn!==(s===null?0:s.length)&&(t.flags|=32)),(t.flags&4)!==0&&e?(eo(t,t.memoizedProps.onUpdate),ka=i):i!==null&&(i.push.apply(i,ka),ka=i),Fa=(t.flags&32)!==0?!0:a;break;default:br(e,t)}}function za(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)mS(t,e.alternate,e),e=e.sibling}function Oi(t,e){for(t=t.child;t!==null;){var n=t,a=e;switch(n.tag){case 0:case 11:case 14:case 15:is(4,n,n.return),Oi(n,a);break;case 1:tn(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount=="function"&&lS(n,n.return,i),Oi(n,a);break;case 27:(a&2)!==0&&sM(n.stateNode,n.type,n.memoizedProps);case 5:tn(n,n.return),n.tag!==5&&n.tag!==27||vl(n),Oi(n,a);break;case 6:vl(n);break;case 26:tn(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||it||i.parentNode.removeChild(i),Oi(n,a);break;case 22:n.memoizedState===null&&Oi(n,a);break;case 30:tn(n,n.return),Oi(n,a);break;case 7:tn(n,n.return);default:Oi(n,a)}t=t.sibling}}function Ta(t,e,n){for(n=(e.subtreeFlags&8772)!==0?n:n&-2,e=e.child;e!==null;){var a=e.alternate,i=t,s=e,r=s.flags,o=(n&1)!==0;switch(s.tag){case 0:case 11:case 15:Ta(i,s,n),Zl(4,s);break;case 1:if(Ta(i,s,n),a=s,i=a.stateNode,typeof i.componentDidMount=="function")try{i.componentDidMount()}catch(d){ot(a,a.return,d)}if(a=s,i=a.updateQueue,i!==null){var l=a.stateNode;try{var u=i.shared.hiddenCallbacks;if(u!==null)for(i.shared.hiddenCallbacks=null,i=0;i<u.length;i++)gv(u[i],l)}catch(d){ot(a,a.return,d)}}o&&r&64&&oS(s),Ha(s,s.return);break;case 27:(n&2)!==0&&cS(s);case 5:s.tag!==5&&s.tag!==27||O_(s),Ta(i,s,n),o&&a===null&&r&4&&nm(s),Ha(s,s.return);break;case 6:O_(s);break;case 26:l=s.stateNode,s.memoizedState!==null||l===null||Jt||Em(Nl(l.ownerDocument),s.type,l),Ta(i,s,n),o&&a===null&&r&4&&nm(s),Ha(s,s.return);break;case 12:Ta(i,s,n);break;case 31:Ta(i,s,n),o&&r&4&&yS(i,s);break;case 13:Ta(i,s,n),o&&r&4&&vS(i,s);break;case 22:s.memoizedState===null&&Ta(i,s,n),Ha(s,s.return);break;case 30:Ta(i,s,n),Ha(s,s.return);break;case 7:Ha(s,s.return);default:Ta(i,s,n)}e=e.sibling}}function mg(t,e){var n=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==n&&(t!=null&&t.refCount++,n!=null&&Wl(n))}function gg(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Wl(t))}function oa(t,e,n,a){var i=(n&335544064)===n;if(e.subtreeFlags&(i?10262:10256))for(e=e.child;e!==null;)TS(t,e,n,a),e=e.sibling;else i&&hS(e)}function TS(t,e,n,a){var i=(n&335544064)===n;i&&e.alternate===null&&e.return!==null&&e.return.alternate!==null&&Oc(e);var s=e.flags;switch(e.tag){case 0:case 11:case 15:oa(t,e,n,a),s&2048&&Zl(9,e);break;case 1:oa(t,e,n,a);break;case 3:oa(t,e,n,a),i&&lm&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),s&2048&&(s=null,e.alternate!==null&&(s=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==s&&(e.refCount++,s!=null&&Wl(s)));break;case 12:if(s&2048){oa(t,e,n,a),s=e.stateNode;try{var r=e.memoizedProps,o=r.id,l=r.onPostCommit;typeof l=="function"&&l(o,e.alternate===null?"mount":"update",s.passiveEffectDuration,-0)}catch(u){ot(e,e.return,u)}}else oa(t,e,n,a);break;case 31:oa(t,e,n,a);break;case 13:oa(t,e,n,a);break;case 23:break;case 22:r=e.stateNode,o=e.alternate,e.memoizedState!==null?(i&&o!==null&&o.memoizedState===null&&Oc(o),r._visibility&2?oa(t,e,n,a):Sl(t,e)):(i&&o!==null&&o.memoizedState!==null&&Oc(e),r._visibility&2?oa(t,e,n,a):(r._visibility|=2,Cr(t,e,n,a,(e.subtreeFlags&10256)!==0||!1))),s&2048&&mg(o,e);break;case 24:oa(t,e,n,a),s&2048&&gg(e.alternate,e);break;case 30:i&&(s=e.alternate,s!==null&&(Za(s.child,!0),Za(e.child,!0))),oa(t,e,n,a);break;default:oa(t,e,n,a)}}function Cr(t,e,n,a,i){for(i=i&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var s=t,r=e,o=n,l=a,u=r.flags;switch(r.tag){case 0:case 11:case 15:Cr(s,r,o,l,i),Zl(8,r);break;case 23:break;case 22:var d=r.stateNode;r.memoizedState!==null?d._visibility&2?Cr(s,r,o,l,i):Sl(s,r):(d._visibility|=2,Cr(s,r,o,l,i)),i&&u&2048&&mg(r.alternate,r);break;case 24:Cr(s,r,o,l,i),i&&u&2048&&gg(r.alternate,r);break;default:Cr(s,r,o,l,i)}e=e.sibling}}function Sl(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var n=t,a=e,i=a.flags;switch(a.tag){case 22:Sl(n,a),i&2048&&mg(a.alternate,a);break;case 24:Sl(n,a),i&2048&&gg(a.alternate,a);break;default:Sl(n,a)}e=e.sibling}}var Rs=8192;function Ls(t,e,n){if(t.subtreeFlags&Rs)for(t=t.child;t!==null;)CS(t,e,n),t=t.sibling}function CS(t,e,n){switch(t.tag){case 26:Ls(t,e,n),t.flags&Rs&&(t.memoizedState!==null?kA(n,Ca,t.memoizedState,t.memoizedProps):(t=t.stateNode,(e&335544128)===e&&cy(n,t)));break;case 5:Ls(t,e,n),t.flags&Rs&&(t=t.stateNode,(e&335544128)===e&&cy(n,t));break;case 3:case 4:var a=Ca;Ca=Nl(t.stateNode.containerInfo),Ls(t,e,n),Ca=a;break;case 22:t.memoizedState===null&&(a=t.alternate,a!==null&&a.memoizedState!==null?(a=Rs,Rs=16777216,Ls(t,e,n),Rs=a):Ls(t,e,n));break;case 30:if((t.flags&Rs)!==0&&(a=t.memoizedProps.name,a!=null&&a!=="auto")){var i=t.stateNode;i.paired=null,Gn===null&&(Gn=new Map),Gn.set(a,i)}Ls(t,e,n);break;default:Ls(t,e,n)}}function AS(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function al(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var n=0;n<e.length;n++){var a=e[n];Qt=a,LS(a,t)}AS(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)ES(t),t=t.sibling}function ES(t){switch(t.tag){case 0:case 11:case 15:al(t),t.flags&2048&&is(9,t,t.return);break;case 3:al(t);break;case 12:al(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,Nc(t)):al(t);break;default:al(t)}}function Nc(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var n=0;n<e.length;n++){var a=e[n];Qt=a,LS(a,t)}AS(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:is(8,e,e.return),Nc(e);break;case 22:n=e.stateNode,n._visibility&2&&(n._visibility&=-3,Nc(e));break;default:Nc(e)}t=t.sibling}}function LS(t,e){for(;Qt!==null;){var n=Qt;switch(n.tag){case 0:case 11:case 15:is(8,n,e);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var a=n.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:Wl(n.memoizedState.cache)}if(a=n.child,a!==null)a.return=n,Qt=a;else e:for(n=t;Qt!==null;){a=Qt;var i=a.sibling,s=a.return;if(xS(a),a===n){Qt=null;break e}if(i!==null){i.return=s,Qt=i;break e}Qt=s}}}var F1={getCacheForType:function(t){var e=an(Ht),n=e.data.get(t);return n===void 0&&(n=t(),e.data.set(t,n)),n},cacheSignal:function(){return an(Ht).controller.signal}},z1=typeof WeakMap=="function"?WeakMap:Map,et=0,pt=null,We=null,Ke=0,st=0,Hn=null,Vi=!1,ho=!1,xg=!1,gi=0,Ot=0,ss=0,Fs=0,ff=0,qn=0,$r=0,Ml=null,In=null,fm=!1,Uf=0,wS=0,df=1/0,hf=null,Qi=null,Rt=0,Ea=null,Ws=null,Ya=0,dm=0,hm=null,IS=null,Wr=null,Yr=null,Zr=null,bl=0,Bc=null;function Zn(){return(et&2)!==0&&Ke!==0?Ke&-Ke:we.T!==null?yg():Py()}function RS(){if(qn===0)if((Ke&536870912)===0||Ve){var t=sc;sc<<=1,(sc&3932160)===0&&(sc=262144),qn=t}else qn=536870912;return t=ln.current,t!==null&&(t.flags|=32),qn}function eo(t,e){if(e!=null){var n=t.stateNode,a=n.ref;a===null&&(a=n.ref=jS(di(t.memoizedProps,n))),Yr===null&&(Yr=[]),Yr.push(e.bind(null,a))}}function Un(t,e,n){(t===pt&&(st===2||st===9)||t.cancelPendingCommit!==null)&&(to(t,0),Gi(t,Ke,qn,!1)),Gl(t,n),((et&2)===0||t!==pt)&&(t===pt&&((et&2)===0&&(Fs|=n),Ot===4&&Gi(t,Ke,qn,!1)),Ja(t))}function DS(t,e,n){if((et&6)!==0)throw Error(W(327));var a=!n&&(e&127)===0&&(e&t.expiredLanes)===0||Vl(t,e),i=a?V1(t,e):fp(t,e,!0),s=a;do{if(i===0){ho&&!a&&Gi(t,e,0,!1);break}else{if(n=t.current.alternate,s&&!H1(n)){i=fp(t,e,!1),s=!1;continue}if(i===2){if(s=e,t.errorRecoveryDisabledLanes&s)var r=0;else r=t.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){e=r;e:{var o=t;i=Ml;var l=o.current.memoizedState.isDehydrated;if(l&&(to(o,r).flags|=256),r=fp(o,r,!1),r!==2&&r!==6){if(xg&&!l){o.errorRecoveryDisabledLanes|=s,Fs|=s,i=4;break e}s=In,In=i,s!==null&&(In===null?In=s:In.push.apply(In,s))}i=r}if(s=!1,i!==2)continue}}if(i===1){to(t,0),Gi(t,e,0,!0);break}e:{switch(a=t,s=i,s){case 0:case 1:throw Error(W(345));case 4:if((e&4194048)!==e&&(e&62914560)!==e)break;case 6:Gi(a,e,qn,!Vi);break e;case 2:In=null;break;case 3:case 5:break;default:throw Error(W(329))}if((e&62914560)===e&&(i=Uf+300-Xn(),10<i)){if(Gi(a,e,qn,!Vi),yf(a,0,!0)!==0)break e;Ya=e,a.timeoutHandle=Sg(z_.bind(null,a,n,In,hf,fm,e,qn,Fs,$r,Vi,s,"Throttled",-0,0),i);break e}z_(a,n,In,hf,fm,e,qn,Fs,$r,Vi,s,null,-0,0)}}break}while(!0);Ja(t)}function z_(t,e,n,a,i,s,r,o,l,u,d,p,f,h){t.timeoutHandle=-1;var x=e.subtreeFlags,v=(s&335544064)===s;if(p=null,(v||x&8192||(x&16785408)===16785408)&&(p={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ga},Gn=null,CS(e,s,p),v&&(x=p,v=t.containerInfo,v=(v.nodeType===9?v:v.ownerDocument).__reactViewTransition,v!=null&&(x.count++,x.waitingForViewTransition=!0,x=Bl.bind(x),v.finished.then(x,x))),x=(s&62914560)===s?Uf-Xn():(s&4194048)===s?wS-Xn():0,x=VA(p,x),x!==null)){Ya=s,t.cancelPendingCommit=x(k_.bind(null,t,e,s,n,a,i,r,o,l,u,d,p,null,f,h)),Gi(t,s,r,!u);return}k_(t,e,s,n,a,i,r,o,l,u,d,p)}function H1(t){for(var e=t;;){var n=e.tag;if((n===0||n===11||n===15)&&e.flags&16384&&(n=e.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var a=0;a<n.length;a++){var i=n[a],s=i.getSnapshot;i=i.value;try{if(!Kn(s(),i))return!1}catch{return!1}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Gi(t,e,n,a){e=wy(t,e),e&=~ff,e&=~Fs,t.suspendedLanes|=e,t.pingedLanes&=~e,a&&(t.warmLanes|=e),a=t.expirationTimes;for(var i=e;0<i;){var s=31-Yn(i),r=1<<s;a[s]=-1,i&=~r}n!==0&&Ry(t,n,e)}function Pf(){return(et&6)===0?(Kl(0,!1),!1):!0}function _g(){if(We!==null){if(st===0)var t=We.return;else t=We,li=Qs=null,tg(t),Gr=null,Il=0,t=We;for(;t!==null;)rS(t.alternate,t),t=t.return;We=null}}function to(t,e){var n=t.timeoutHandle;return n!==-1&&(t.timeoutHandle=-1,lA(n)),n=t.cancelPendingCommit,n!==null&&(t.cancelPendingCommit=null,n()),Ya=0,_g(),pt=t,We=n=ui(t.current,null),Ke=e,st=0,Hn=null,Vi=!1,ho=Vl(t,e),xg=!1,$r=qn=ff=Fs=ss=Ot=0,In=Ml=null,fm=!1,gi=wy(t,e),Tf(),n}function US(t,e){Be=null,we.H=sf,e===co||e===Ef?(e=d_(),st=3):e===Ym?(e=d_(),st=4):st=e===ug?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,Hn=e,We===null&&(Ot=1,rf(t,da(e,t.current)))}function PS(){var t=ln.current;return t===null?!0:(Ke&4194048)===Ke?hn===null:(Ke&62914560)===Ke||(Ke&536870912)!==0?t===hn:!1}function OS(){var t=we.H;return we.H=sf,t===null?sf:t}function NS(){var t=we.A;return we.A=F1,t}function pf(){Ot=4,Vi||(Ke&4194048)!==Ke&&ln.current!==null||(ho=!0),(ss&134217727)===0&&(Fs&134217727)===0||pt===null||Gi(pt,Ke,qn,!1)}function fp(t,e,n){var a=et;et|=2;var i=OS(),s=NS();(pt!==t||Ke!==e)&&(hf=null,to(t,e)),e=!1;var r=Ot;e:do try{if(st!==0&&We!==null){var o=We,l=Hn;switch(st){case 8:_g(),r=6;break e;case 3:case 2:case 9:case 6:ln.current===null&&(e=!0);var u=st;if(st=0,Hn=null,Fr(t,o,l,u),n&&ho){r=0;break e}break;default:u=st,st=0,Hn=null,Fr(t,o,l,u)}}k1(),r=Ot;break}catch(d){US(t,d)}while(!0);return e&&t.shellSuspendCounter++,li=Qs=null,et=a,we.H=i,we.A=s,We===null&&(pt=null,Ke=0,Tf()),r}function k1(){for(;We!==null;)BS(We)}function V1(t,e){var n=et;et|=2;var a=OS(),i=NS();pt!==t||Ke!==e?(hf=null,df=Xn()+500,to(t,e)):ho=Vl(t,e);e:do try{if(st!==0&&We!==null){e=We;var s=Hn;t:switch(st){case 1:st=0,Hn=null,Fr(t,e,s,1);break;case 2:case 9:if(f_(s)){st=0,Hn=null,H_(e);break}e=function(){st!==2&&st!==9||pt!==t||(st=7),Ja(t)},s.then(e,e);break e;case 3:st=7;break e;case 4:st=5;break e;case 7:f_(s)?(st=0,Hn=null,H_(e)):(st=0,Hn=null,Fr(t,e,s,7));break;case 5:var r=null;switch(We.tag){case 26:r=We.memoizedState;case 5:case 27:var o=We;if(r?lM(r):o.stateNode.complete){st=0,Hn=null;var l=o.sibling;if(l!==null)We=l;else{var u=o.return;u!==null?(We=u,Of(u)):We=null}break t}}st=0,Hn=null,Fr(t,e,s,5);break;case 6:st=0,Hn=null,Fr(t,e,s,6);break;case 8:_g(),Ot=6;break e;default:throw Error(W(462))}}G1();break}catch(d){US(t,d)}while(!0);return li=Qs=null,we.H=a,we.A=i,et=n,We!==null?0:(pt=null,Ke=0,Tf(),Ot)}function G1(){for(;We!==null&&!rC();)BS(We)}function BS(t){var e=sS(t.alternate,t,gi);t.memoizedProps=t.pendingProps,e===null?Of(t):We=e}function H_(t){var e=t,n=e.alternate;switch(e.tag){case 15:case 0:e=L_(n,e,e.pendingProps,e.type,void 0,Ke);break;case 11:e=L_(n,e,e.pendingProps,e.type.render,e.ref,Ke);break;case 5:tg(e);var a=e;a===$t&&(Ve?(Qc(a),a.tag===5&&a.stateNode!=null&&(vt=a.stateNode)):(Qc(a),Ve=!0));default:rS(n,e),e=We=ov(e,gi),e=sS(n,e,gi)}t.memoizedProps=t.pendingProps,e===null?Of(t):We=e}function Fr(t,e,n,a){li=Qs=null,tg(e),Gr=null,Il=0;var i=e.return;try{if(I1(t,i,e,n,Ke)){Ot=1,rf(t,da(n,t.current)),We=null;return}}catch(s){if(i!==null)throw We=i,s;Ot=1,rf(t,da(n,t.current)),We=null;return}e.flags&32768?(Ve||a===1?t=!0:ho||(Ke&536870912)!==0?t=!1:(Vi=t=!0,(a===2||a===9||a===3||a===6)&&(a=ln.current,a!==null&&a.tag===13&&(a.flags|=16384))),FS(e,t)):Of(e)}function Of(t){var e=t;do{if((e.flags&32768)!==0){FS(e,Vi);return}t=e.return;var n=P1(e.alternate,e,gi);if(n!==null){We=n;return}if(e=e.sibling,e!==null){We=e;return}We=e=t}while(e!==null);Ot===0&&(Ot=5)}function FS(t,e){do{var n=O1(t.alternate,t);if(n!==null){n.flags&=32767,We=n;return}if(n=t.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!e&&(t=t.sibling,t!==null)){We=t;return}We=t=n}while(t!==null);Ot=6,We=null}function k_(t,e,n,a,i,s,r,o,l,u,d,p){t.cancelPendingCommit=null;do Nf();while(Rt!==0);if((et&6)!==0)throw Error(W(327));if(e!==null){if(e===t.current)throw Error(W(177));t===pt&&(We=pt=null,Ke=0),Ws=e,Ea=t,Ya=n,hm=i,IS=a,q1(t,e,n,r,o,l,p)}}function q1(t,e,n,a,i,s,r){var o=e.lanes|e.childLanes;if(dm=o,o|=km,gC(t,n,o,a,i,s),Yr=null,(n&335544064)===n?(Zr=_1(t),a=10262):(Zr=null,a=10256),(e.subtreeFlags&a)!==0||(e.flags&a)!==0?(t.callbackNode=null,t.callbackPriority=0,J1(Wc,function(){return xm(),null})):(t.callbackNode=null,t.callbackPriority=0),uf=!1,a=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||a){a=we.T,we.T=null,i=tt.p,tt.p=2,s=et,et|=4;try{N1(t,e,n)}finally{et=s,tt.p=i,we.T=a}}Rt=1,uf?Wr=pA(r,t.containerInfo,Zr,pm,mm,W1,gm,xm,X1,null,null):(pm(),mm(),gm())}function X1(t){if(Rt!==0){var e=Ea.onRecoverableError;e(t,{componentStack:null})}}function W1(){Rt===3&&(Rt=0,bS(Ws,Ea),Rt=4)}function pm(){if(Rt===1){Rt=0;var t=Ea,e=Ws,n=Ya,a=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||a){a=we.T,we.T=null;var i=tt.p;tt.p=2;var s=et;et|=4;try{cl=cf=!1,SS(e,t,n),n=Sm;var r=$y(t.containerInfo),o=n.focusedElem,l=n.selectionRange;if(r!==o&&o&&o.ownerDocument&&jy(o.ownerDocument.documentElement,o)){if(l!==null&&Hm(o)){var u=l.start,d=l.end;if(d===void 0&&(d=u),"selectionStart"in o)o.selectionStart=u,o.selectionEnd=Math.min(d,o.value.length);else{var p=o.ownerDocument||document,f=p&&p.defaultView||window;if(f.getSelection){var h=f.getSelection(),x=o.textContent.length,v=Math.min(l.start,x),m=l.end===void 0?v:Math.min(l.end,x);!h.extend&&v>m&&(r=m,m=v,v=r);var c=a_(o,v),g=a_(o,m);if(c&&g&&(h.rangeCount!==1||h.anchorNode!==c.node||h.anchorOffset!==c.offset||h.focusNode!==g.node||h.focusOffset!==g.offset)){var _=p.createRange();_.setStart(c.node,c.offset),h.removeAllRanges(),v>m?(h.addRange(_),h.extend(g.node,g.offset)):(_.setEnd(g.node,g.offset),h.addRange(_))}}}}for(p=[],h=o;h=h.parentNode;)h.nodeType===1&&p.push({element:h,left:h.scrollLeft,top:h.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<p.length;o++){var y=p[o];y.element.scrollLeft=y.left,y.element.scrollTop=y.top}}ro=!!vm,Sm=vm=null}finally{et=s,tt.p=i,we.T=a}}t.current=e,Rt=2}}function mm(){if(Rt===2){Rt=0;var t=Ea,e=Ws,n=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||n){n=we.T,we.T=null;var a=tt.p;tt.p=2;var i=et;et|=4;try{mS(t,e.alternate,e)}finally{et=i,tt.p=a,we.T=n}}Rt=3}}function gm(){if(Rt===4||Rt===3){Rt=0;var t=Wr;Wr=null,oC();var e=Ea,n=Ws,a=Ya,i=IS,s=(a&335544064)===a?10262:10256;if((n.subtreeFlags&s)!==0||(n.flags&s)!==0?Rt=5:(Rt=0,Ws=Ea=null,zS(e,e.pendingLanes)),s=e.pendingLanes,s===0&&(Qi=null),Pm(a),n=n.stateNode,Wn&&typeof Wn.onCommitFiberRoot=="function")try{Wn.onCommitFiberRoot(kl,n,void 0,(n.current.flags&128)===128)}catch{}if(i!==null){n=we.T,s=tt.p,tt.p=2,we.T=null;try{for(var r=e.onRecoverableError,o=0;o<i.length;o++){var l=i[o];r(l.value,{componentStack:l.stack})}}finally{we.T=n,tt.p=s}}if(i=Yr,r=Zr,Zr=null,i!==null&&(Yr=null,r===null&&(r=[]),t!==null))for(l=0;l<i.length;l++)n=(0,i[l])(r),n!==void 0&&t.finished.finally(n);(Ya&3)!==0&&Nf(),Ja(e),s=e.pendingLanes,(a&261930)!==0&&(s&42)!==0?e===Bc?bl++:(bl=0,Bc=e):(bl=0,Bc=null),Kl(0,!1)}}function zS(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,Wl(e)))}function Nf(){return Wr!==null&&(Wr.skipTransition(),Wr=null),pm(),mm(),gm(),xm()}function xm(){if(Rt!==5)return!1;var t=Ea,e=dm;dm=0;var n=Pm(Ya),a=we.T,i=tt.p;try{tt.p=32>n?32:n,we.T=null,n=hm,hm=null;var s=Ea,r=Ya;if(Rt=0,Ws=Ea=null,Ya=0,(et&6)!==0)throw Error(W(331));var o=et;if(et|=4,ES(s.current),TS(s,s.current,r,n),et=o,Kl(0,!1),Wn&&typeof Wn.onPostCommitFiberRoot=="function")try{Wn.onPostCommitFiberRoot(kl,s)}catch{}return!0}finally{tt.p=i,we.T=a,zS(t,e)}}function V_(t,e,n){e=da(n,e),e=Jp(t.stateNode,e,2),t=Zi(t,e,2),t!==null&&(Gl(t,2),Ja(t))}function ot(t,e,n){if(t.tag===3)V_(t,t,n);else for(;e!==null;){if(e.tag===3){V_(e,t,n);break}else if(e.tag===1){var a=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(Qi===null||!Qi.has(a))){t=da(n,t),n=eS(2),a=Zi(e,n,2),a!==null&&(tS(n,a,e,t),Gl(a,2),Ja(a));break}}e=e.return}}function dp(t,e,n){var a=t.pingCache;if(a===null){a=t.pingCache=new z1;var i=new Set;a.set(e,i)}else i=a.get(e),i===void 0&&(i=new Set,a.set(e,i));i.has(n)||(xg=!0,i.add(n),t=Y1.bind(null,t,e,n),e.then(t,t))}function Y1(t,e,n){var a=t.pingCache;a!==null&&a.delete(e),t.pingedLanes|=t.suspendedLanes&n,t.warmLanes&=~n,pt===t&&(Ke&n)===n&&((Ot===4||Ot===3&&(Ke&62914560)===Ke&&300>Xn()-Uf)&&(et&2)===0?to(t,0):ff|=n,$r===Ke&&($r=0)),Ja(t)}function HS(t,e){e===0&&(e=Iy()),t=Js(t,e),t!==null&&(Gl(t,e),Ja(t))}function Z1(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),HS(t,n)}function K1(t,e){var n=0;switch(t.tag){case 31:case 13:var a=t.stateNode,i=t.memoizedState;i!==null&&(n=i.retryLane);break;case 19:a=t.stateNode;break;case 22:a=t.stateNode._retryCache;break;default:throw Error(W(314))}a!==null&&a.delete(e),HS(t,n)}function J1(t,e){return Dm(t,e)}var no=null,Ar=null,_m=!1,mf=!1,hp=!1,qi=0;function Ja(t){t!==Ar&&t.next===null&&(Ar===null?no=Ar=t:Ar=Ar.next=t),mf=!0,_m||(_m=!0,j1())}function Kl(t,e){if(!hp&&mf){hp=!0;do for(var n=!1,a=no;a!==null;){if(!e)if(t!==0){var i=a.pendingLanes;if(i===0)var s=0;else{var r=a.suspendedLanes,o=a.pingedLanes;s=(1<<31-Yn(42|t)+1)-1,s&=i&~(r&~o),s=s&201326741?s&201326741|1:s?s|2:0}s!==0&&(n=!0,G_(a,s))}else s=Ke,s=yf(a,a===pt?s:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(s&3)===0||Vl(a,s)||(n=!0,G_(a,s));a=a.next}while(n);hp=!1}}function Q1(){kS()}function kS(){mf=_m=!1;var t=0;qi!==0&&oA()&&(t=qi);for(var e=Xn(),n=null,a=no;a!==null;){var i=a.next,s=VS(a,e);s===0?(a.next=null,n===null?no=i:n.next=i,i===null&&(Ar=n)):(n=a,(t!==0||(s&3)!==0)&&(mf=!0)),a=i}Rt!==0&&Rt!==5||Kl(t,!1),qi!==0&&(qi=0)}function VS(t,e){for(var n=t.suspendedLanes,a=t.pingedLanes,i=t.expirationTimes,s=t.pendingLanes&-62914561;0<s;){var r=31-Yn(s),o=1<<r,l=i[r];l===-1?((o&n)===0||(o&a)!==0)&&(i[r]=mC(o,e)):l<=e&&(t.expiredLanes|=o),s&=~o}if(e=pt,n=Ke,n=yf(t,t===e?n:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),a=t.callbackNode,n===0||t===e&&(st===2||st===9)||t.cancelPendingCommit!==null)return a!==null&&a!==null&&Xh(a),t.callbackNode=null,t.callbackPriority=0;if((n&3)===0||Vl(t,n)){if(e=n&-n,e===t.callbackPriority)return e;switch(a!==null&&Xh(a),Pm(n)){case 2:case 8:n=Ey;break;case 32:n=Wc;break;case 268435456:n=Ly;break;default:n=Wc}return a=GS.bind(null,t),n=Dm(n,a),t.callbackPriority=e,t.callbackNode=n,e}return a!==null&&a!==null&&Xh(a),t.callbackPriority=2,t.callbackNode=null,2}function GS(t,e){if(Rt!==0&&Rt!==5)return t.callbackNode=null,t.callbackPriority=0,null;var n=t.callbackNode;if(Nf()&&t.callbackNode!==n)return null;var a=Ke;return a=yf(t,t===pt?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),a===0?null:(DS(t,a,e),VS(t,Xn()),t.callbackNode!=null&&t.callbackNode===n?GS.bind(null,t):null)}function G_(t,e){if(Nf())return null;DS(t,e,!0)}function j1(){uA(function(){(et&6)!==0?Dm(Ay,Q1):kS()})}function yg(){if(qi===0){var t=Vs;t===0&&(t=ic,ic<<=1,(ic&261888)===0&&(ic=256)),qi=t}return qi}function q_(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Cc(t)}function $1(t,e,n,a,i){if(e==="submit"&&n&&n.stateNode===i){var s=q_((i[On]||null).action),r=a.submitter;r&&(e=(e=r[On]||null)?q_(e.formAction):r.getAttribute("formAction"),e!==null&&(s=e,r=null));var o=new Sf("action","action",null,a,i);t.push({event:o,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(qi!==0){var l=new FormData(i,r);Zp(n,{pending:!0,data:l,method:i.method,action:s},null,l)}}else typeof s=="function"&&(o.preventDefault(),l=new FormData(i,r),Zp(n,{pending:!0,data:l,method:i.method,action:s},s,l))},currentTarget:i}]})}}for(yc=0;yc<Bp.length;yc++)vc=Bp[yc],X_=vc.toLowerCase(),W_=vc[0].toUpperCase()+vc.slice(1),La(X_,"on"+W_);var vc,X_,W_,yc;La(tv,"onAnimationEnd");La(nv,"onAnimationIteration");La(av,"onAnimationStart");La("dblclick","onDoubleClick");La("focusin","onFocus");La("focusout","onBlur");La(c1,"onTransitionRun");La(f1,"onTransitionStart");La(d1,"onTransitionCancel");La(iv,"onTransitionEnd");Jr("onMouseEnter",["mouseout","mouseover"]);Jr("onMouseLeave",["mouseout","mouseover"]);Jr("onPointerEnter",["pointerout","pointerover"]);Jr("onPointerLeave",["pointerout","pointerover"]);Zs("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Zs("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Zs("onBeforeInput",["compositionend","keypress","textInput","paste"]);Zs("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Zs("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Zs("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ul="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),eA=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ul));function qS(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var a=t[n],i=a.event;a=a.listeners;e:{var s=void 0;if(e)for(var r=a.length-1;0<=r;r--){var o=a[r],l=o.instance,u=o.currentTarget;if(o=o.listener,l!==s&&i.isPropagationStopped())break e;s=o,i.currentTarget=u;try{s(i)}catch(d){Zc(d)}i.currentTarget=null,s=l}else for(r=0;r<a.length;r++){if(o=a[r],l=o.instance,u=o.currentTarget,o=o.listener,l!==s&&i.isPropagationStopped())break e;s=o,i.currentTarget=u;try{s(i)}catch(d){Zc(d)}i.currentTarget=null,s=l}}}}function Xe(t,e){var n=e[H0];n===void 0&&(n=e[H0]=new Set);var a=t+"__bubble";n.has(a)||(XS(e,t,2,!1),n.add(a))}function pp(t,e,n){var a=0;e&&(a|=4),XS(n,t,a,e)}var Sc="_reactListening"+Math.random().toString(36).slice(2);function vg(t){if(!t[Sc]){t[Sc]=!0,Ny.forEach(function(n){n!=="selectionchange"&&(eA.has(n)||pp(n,!1,t),pp(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Sc]||(e[Sc]=!0,pp("selectionchange",!1,e))}}function XS(t,e,n,a){switch(mM(e)){case 2:var i=WA;break;case 8:i=YA;break;default:i=Eg}n=i.bind(null,e,n,t),i=void 0,!Up||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(i=!0),a?i!==void 0?t.addEventListener(e,n,{capture:!0,passive:i}):t.addEventListener(e,n,!0):i!==void 0?t.addEventListener(e,n,{passive:i}):t.addEventListener(e,n,!1)}function mp(t,e,n,a,i){var s=a;if((e&1)===0&&(e&2)===0&&a!==null)e:for(;;){if(a===null)return;var r=a.tag;if(r===3||r===4){var o=a.stateNode.containerInfo;if(o===i)break;if(r===4)for(r=a.return;r!==null;){var l=r.tag;if((l===3||l===4)&&r.stateNode.containerInfo===i)return;r=r.return}for(;o!==null;){if(r=Ds(o),r===null)return;if(l=r.tag,l===5||l===6||l===26||l===27){a=s=r;continue e}o=o.parentNode}}a=a.return}qy(function(){var u=s,d=Nm(n),p=[];e:{var f=sv.get(t);if(f!==void 0){var h=Sf,x=t;switch(t){case"keypress":if(Ec(n)===0)break e;case"keydown":case"keyup":h=HC;break;case"focusin":x="focus",h=Qh;break;case"focusout":x="blur",h=Qh;break;case"beforeblur":case"afterblur":h=Qh;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=Z0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=LC;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=XC;break;case tv:case nv:case av:h=RC;break;case iv:h=YC;break;case"scroll":case"scrollend":h=AC;break;case"wheel":h=KC;break;case"copy":case"cut":case"paste":h=UC;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=J0;break;case"submit":h=GC;break;case"toggle":case"beforetoggle":h=QC}var v=(e&4)!==0,m=!v&&(t==="scroll"||t==="scrollend"),c=v?f!==null?f+"Capture":null:f;v=[];for(var g=u,_;g!==null;){var y=g;if(_=y.stateNode,y=y.tag,y!==5&&y!==26&&y!==27||_===null||c===null||(y=Cl(g,c),y!=null&&v.push(Pl(g,y,_))),m)break;g=g.return}0<v.length&&(f=new h(f,x,null,n,d),p.push({event:f,listeners:v}))}}if((e&7)===0){e:{if(h=t==="mouseover"||t==="pointerover",f=t==="mouseout"||t==="pointerout",h&&n!==Dp&&(x=n.relatedTarget||n.fromElement)&&(Ds(x)||x[lo]))break e;(f||h)&&(x=d.window===d?d:(h=d.ownerDocument)?h.defaultView||h.parentWindow:window,f?(h=n.relatedTarget||n.toElement,f=u,h=h?Ds(h):null,h!==null&&(m=Hl(h),v=h.tag,h!==m||v!==5&&v!==27&&v!==6)&&(h=null)):(f=null,h=u),f!==h&&(v=Z0,y="onMouseLeave",c="onMouseEnter",g="mouse",(t==="pointerout"||t==="pointerover")&&(v=J0,y="onPointerLeave",c="onPointerEnter",g="pointer"),m=f==null?x:ll(f),_=h==null?x:ll(h),x=new v(y,g+"leave",f,n,d),x.target=m,x.relatedTarget=_,y=null,Ds(d)===u&&(v=new v(c,g+"enter",h,n,d),v.target=_,v.relatedTarget=m,y=v),m=y,v=f&&h?vp(f,h,tA):null,f!==null&&Y_(p,x,f,v,!1),h!==null&&m!==null&&Y_(p,m,h,v,!0)))}e:{if(f=u?ll(u):window,h=f.nodeName&&f.nodeName.toLowerCase(),h==="select"||h==="input"&&f.type==="file")var C=e_;else if($0(f))if(Jy)C=o1;else{C=s1;var L=i1}else h=f.nodeName,!h||h.toLowerCase()!=="input"||f.type!=="checkbox"&&f.type!=="radio"?u&&Om(u.elementType)&&(C=e_):C=r1;if(C&&(C=C(t,u))){Ky(p,C,n,d);break e}L&&L(t,f,u)}switch(L=u?ll(u):window,t){case"focusin":($0(L)||L.contentEditable==="true")&&(Dr=L,Op=u,hl=null);break;case"focusout":hl=Op=Dr=null;break;case"mousedown":Np=!0;break;case"contextmenu":case"mouseup":case"dragend":Np=!1,i_(p,n,d);break;case"selectionchange":if(u1)break;case"keydown":case"keyup":i_(p,n,d)}var E;if(zm)e:{switch(t){case"compositionstart":var I="onCompositionStart";break e;case"compositionend":I="onCompositionEnd";break e;case"compositionupdate":I="onCompositionUpdate";break e}I=void 0}else Rr?Yy(t,n)&&(I="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(I="onCompositionStart");I&&(Wy&&n.locale!=="ko"&&(Rr||I!=="onCompositionStart"?I==="onCompositionEnd"&&Rr&&(E=Xy()):(Hi=d,Bm="value"in Hi?Hi.value:Hi.textContent,Rr=!0)),L=gf(u,I),0<L.length&&(I=new K0(I,t,null,n,d),p.push({event:I,listeners:L}),E?I.data=E:(E=Zy(n),E!==null&&(I.data=E)))),(E=$C?e1(t,n):t1(t,n))&&(I=gf(u,"onBeforeInput"),0<I.length&&(L=new K0("onBeforeInput","beforeinput",null,n,d),p.push({event:L,listeners:I}),L.data=E)),$1(p,t,u,n,d)}qS(p,e)})}function Pl(t,e,n){return{instance:t,listener:e,currentTarget:n}}function gf(t,e){for(var n=e+"Capture",a=[];t!==null;){var i=t,s=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||s===null||(i=Cl(t,n),i!=null&&a.unshift(Pl(t,i,s)),i=Cl(t,e),i!=null&&a.push(Pl(t,i,s))),t.tag===3)return a;t=t.return}return[]}function tA(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Y_(t,e,n,a,i){for(var s=e._reactName,r=[];n!==null&&n!==a;){var o=n,l=o.alternate,u=o.stateNode;if(o=o.tag,l!==null&&l===a)break;o!==5&&o!==26&&o!==27||u===null||(l=u,i?(u=Cl(n,s),u!=null&&r.unshift(Pl(n,u,l))):i||(u=Cl(n,s),u!=null&&r.push(Pl(n,u,l)))),n=n.return}r.length!==0&&t.push({event:e,listeners:r})}var nA=/\r\n?/g,aA=/\u0000|\uFFFD/g;function Z_(t){return(typeof t=="string"?t:""+t).replace(nA,`
`).replace(aA,"")}function WS(t,e){return e=Z_(e),Z_(t)===e}function rt(t,e,n,a,i,s){switch(n){case"children":if(typeof a=="string")e==="body"||e==="textarea"&&a===""||Qr(t,a);else if(typeof a=="number"||typeof a=="bigint")e!=="body"&&Qr(t,""+a);else return;break;case"className":oc(t,"class",a);break;case"tabIndex":oc(t,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":oc(t,n,a);break;case"style":Gy(t,a,s);return;case"data":if(e!=="object"){oc(t,"data",a);break}case"src":case"href":if(a===""&&(e!=="a"||n!=="href")){t.removeAttribute(n);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){t.removeAttribute(n);break}a=Cc(a),t.setAttribute(n,a);break;case"action":case"formAction":if(typeof a=="function"){t.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof s=="function"&&(n==="formAction"?(e!=="input"&&rt(t,e,"name",i.name,i,null),rt(t,e,"formEncType",i.formEncType,i,null),rt(t,e,"formMethod",i.formMethod,i,null),rt(t,e,"formTarget",i.formTarget,i,null)):(rt(t,e,"encType",i.encType,i,null),rt(t,e,"method",i.method,i,null),rt(t,e,"target",i.target,i,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){t.removeAttribute(n);break}a=Cc(a),t.setAttribute(n,a);break;case"onClick":a!=null&&(t.onclick=Ga);return;case"onScroll":a!=null&&Xe("scroll",t);return;case"onScrollEnd":a!=null&&Xe("scrollend",t);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(W(61));if(n=a.__html,n!=null){if(i.children!=null)throw Error(W(60));s?.__html!==n&&(t.innerHTML=n)}}break;case"multiple":t.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":t.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){t.removeAttribute("xlink:href");break}n=Cc(a),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?t.setAttribute(n,a):t.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?t.setAttribute(n,""):t.removeAttribute(n);break;case"capture":case"download":a===!0?t.setAttribute(n,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?t.setAttribute(n,a):t.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?t.setAttribute(n,a):t.removeAttribute(n);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?t.removeAttribute(n):t.setAttribute(n,a);break;case"popover":Xe("beforetoggle",t),Xe("toggle",t),Tc(t,"popover",a);break;case"xlinkActuate":si(t,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":si(t,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":si(t,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":si(t,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":si(t,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":si(t,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":si(t,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":si(t,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":si(t,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":Tc(t,"is",a);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=TC.get(n)||n,Tc(t,n,a);else return}$e=!0}function ym(t,e,n,a,i,s){switch(n){case"style":Gy(t,a,s);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(W(61));if(n=a.__html,n!=null){if(i.children!=null)throw Error(W(60));s?.__html!==n&&(t.innerHTML=n)}}break;case"children":if(typeof a=="string")Qr(t,a);else if(typeof a=="number"||typeof a=="bigint")Qr(t,""+a);else return;break;case"onScroll":a!=null&&Xe("scroll",t);return;case"onScrollEnd":a!=null&&Xe("scrollend",t);return;case"onClick":a!=null&&(t.onclick=Ga);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!By.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(i=n.endsWith("Capture"),s=n.slice(2,i?n.length-7:void 0),e=t[On]||null,e=e!=null?e[n]:null,typeof e=="function"&&t.removeEventListener(s,e,i),typeof a=="function")){typeof e!="function"&&e!==null&&(n in t?t[n]=null:t.hasAttribute(n)&&t.removeAttribute(n)),t.addEventListener(s,a,i);break e}$e=!0,n in t?t[n]=a:a===!0?t.setAttribute(n,""):Tc(t,n,a)}return}$e=!0}function on(t,e,n){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Xe("error",t),Xe("load",t);var a=!1,i=!1,s;for(s in n)if(n.hasOwnProperty(s)){var r=n[s];if(r!=null)switch(s){case"src":a=!0;break;case"srcSet":i=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(W(137,e));default:rt(t,e,s,r,n,null)}}i&&rt(t,e,"srcSet",n.srcSet,n,null),a&&rt(t,e,"src",n.src,n,null);return;case"input":Xe("invalid",t);var o=s=r=i=null,l=null,u=null;for(a in n)if(n.hasOwnProperty(a)){var d=n[a];if(d!=null)switch(a){case"name":i=d;break;case"type":r=d;break;case"checked":l=d;break;case"defaultChecked":u=d;break;case"value":s=d;break;case"defaultValue":o=d;break;case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(W(137,e));break;default:rt(t,e,a,d,n,null)}}Hy(t,s,o,l,u,r,i,!1);return;case"select":Xe("invalid",t),a=r=s=null;for(i in n)if(n.hasOwnProperty(i)&&(o=n[i],o!=null))switch(i){case"value":s=o;break;case"defaultValue":r=o;break;case"multiple":a=o;default:rt(t,e,i,o,n,null)}e=s,n=r,t.multiple=!!a,e!=null?Hr(t,!!a,e,!1):n!=null&&Hr(t,!!a,n,!0);return;case"textarea":Xe("invalid",t),s=i=a=null;for(r in n)if(n.hasOwnProperty(r)&&(o=n[r],o!=null))switch(r){case"value":a=o;break;case"defaultValue":i=o;break;case"children":s=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(W(91));break;default:rt(t,e,r,o,n,null)}Vy(t,a,i,s);return;case"option":for(l in n)if(n.hasOwnProperty(l)&&(a=n[l],a!=null))switch(l){case"selected":t.selected=a&&typeof a!="function"&&typeof a!="symbol";break;default:rt(t,e,l,a,n,null)}return;case"dialog":Xe("beforetoggle",t),Xe("toggle",t),Xe("cancel",t),Xe("close",t);break;case"iframe":case"object":Xe("load",t);break;case"video":case"audio":for(a=0;a<Ul.length;a++)Xe(Ul[a],t);break;case"image":Xe("error",t),Xe("load",t);break;case"details":Xe("toggle",t);break;case"embed":case"source":case"link":Xe("error",t),Xe("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(u in n)if(n.hasOwnProperty(u)&&(a=n[u],a!=null))switch(u){case"children":case"dangerouslySetInnerHTML":throw Error(W(137,e));default:rt(t,e,u,a,n,null)}return;default:if(Om(e)){for(d in n)n.hasOwnProperty(d)&&(a=n[d],a!==void 0&&ym(t,e,d,a,n,void 0));return}}for(o in n)n.hasOwnProperty(o)&&(a=n[o],a!=null&&rt(t,e,o,a,n,null))}var iA={};function sA(t,e,n,a){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var i=null,s=null,r=null,o=null,l=null,u=null,d=null;for(h in n){var p=n[h];if(n.hasOwnProperty(h)&&p!=null)switch(h){case"checked":break;case"value":break;case"defaultValue":l=p;default:a.hasOwnProperty(h)||rt(t,e,h,null,a,p)}}for(var f in a){var h=a[f];if(p=n[f],a.hasOwnProperty(f)&&(h!=null||p!=null))switch(f){case"type":h!==p&&($e=!0),s=h;break;case"name":h!==p&&($e=!0),i=h;break;case"checked":h!==p&&($e=!0),u=h;break;case"defaultChecked":h!==p&&($e=!0),d=h;break;case"value":h!==p&&($e=!0),r=h;break;case"defaultValue":h!==p&&($e=!0),o=h;break;case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(W(137,e));break;default:h!==p&&rt(t,e,f,h,a,p)}}Rp(t,r,o,l,u,d,s,i);return;case"select":h=r=o=f=null;for(s in n)if(l=n[s],n.hasOwnProperty(s)&&l!=null)switch(s){case"value":break;case"multiple":h=l;default:a.hasOwnProperty(s)||rt(t,e,s,null,a,l)}for(i in a)if(s=a[i],l=n[i],a.hasOwnProperty(i)&&(s!=null||l!=null))switch(i){case"value":s!==l&&($e=!0),f=s;break;case"defaultValue":s!==l&&($e=!0),o=s;break;case"multiple":s!==l&&($e=!0),r=s;default:s!==l&&rt(t,e,i,s,a,l)}e=o,n=r,a=h,f!=null?Hr(t,!!n,f,!1):!!a!=!!n&&(e!=null?Hr(t,!!n,e,!0):Hr(t,!!n,n?[]:"",!1));return;case"textarea":h=f=null;for(o in n)if(i=n[o],n.hasOwnProperty(o)&&i!=null&&!a.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:rt(t,e,o,null,a,i)}for(r in a)if(i=a[r],s=n[r],a.hasOwnProperty(r)&&(i!=null||s!=null))switch(r){case"value":i!==s&&($e=!0),f=i;break;case"defaultValue":i!==s&&($e=!0),h=i;break;case"children":break;case"dangerouslySetInnerHTML":if(i!=null)throw Error(W(91));break;default:i!==s&&rt(t,e,r,i,a,s)}ky(t,f,h);return;case"option":for(var x in n)if(f=n[x],n.hasOwnProperty(x)&&f!=null&&!a.hasOwnProperty(x))switch(x){case"selected":t.selected=!1;break;default:rt(t,e,x,null,a,f)}for(l in a)if(f=a[l],h=n[l],a.hasOwnProperty(l)&&f!==h&&(f!=null||h!=null))switch(l){case"selected":f!==h&&($e=!0),t.selected=f&&typeof f!="function"&&typeof f!="symbol";break;default:rt(t,e,l,f,a,h)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var v in n)f=n[v],n.hasOwnProperty(v)&&f!=null&&!a.hasOwnProperty(v)&&rt(t,e,v,null,a,f);for(u in a)if(f=a[u],h=n[u],a.hasOwnProperty(u)&&f!==h&&(f!=null||h!=null))switch(u){case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(W(137,e));break;default:rt(t,e,u,f,a,h)}return;default:if(Om(e)){for(var m in n)f=n[m],n.hasOwnProperty(m)&&f!==void 0&&!a.hasOwnProperty(m)&&ym(t,e,m,void 0,a,f);for(d in a)f=a[d],h=n[d],!a.hasOwnProperty(d)||f===h||f===void 0&&h===void 0||ym(t,e,d,f,a,h);return}}for(var c in n)f=n[c],n.hasOwnProperty(c)&&f!=null&&!a.hasOwnProperty(c)&&rt(t,e,c,null,a,f);for(p in a)f=a[p],h=n[p],!a.hasOwnProperty(p)||f===h||f==null&&h==null||rt(t,e,p,f,a,h)}function K_(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function rA(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,n=performance.getEntriesByType("resource"),a=0;a<n.length;a++){var i=n[a],s=i.transferSize,r=i.initiatorType,o=i.duration;if(s&&o&&K_(r)){for(r=0,o=i.responseEnd,a+=1;a<n.length;a++){var l=n[a],u=l.startTime;if(u>o)break;var d=l.transferSize,p=l.initiatorType;d&&K_(p)&&(l=l.responseEnd,r+=d*(l<o?1:(o-u)/(l-u)))}if(--a,e+=8*(s+r)/(i.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var vm=null,Sm=null;function Ol(t){return t.nodeType===9?t:t.ownerDocument}function J_(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function YS(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function ZS(t,e,n,a){return n=Ol(n).createElement(t),n[nn]=a,n[On]=e,on(n,t,e),jt(n),n}function Mm(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var gp=null;function oA(){var t=window.event;return t&&t.type==="popstate"?t===gp?!1:(gp=t,!0):(gp=null,!1)}var Sg=typeof setTimeout=="function"?setTimeout:void 0,lA=typeof clearTimeout=="function"?clearTimeout:void 0,Q_=typeof Promise=="function"?Promise:void 0,j_=typeof requestAnimationFrame=="function"?requestAnimationFrame:Sg,uA=typeof queueMicrotask=="function"?queueMicrotask:typeof Q_<"u"?function(t){return Q_.resolve(null).then(t).catch(cA)}:Sg;function cA(t){setTimeout(function(){throw t})}function os(t){return t==="head"}function $_(t,e){var n=e,a=0;do{var i=n.nextSibling;if(t.removeChild(n),i&&i.nodeType===8)if(n=i.data,n==="/$"||n==="/&"){if(a===0){t.removeChild(i),oo(e);return}a--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")a++;else if(n==="html")_p(t.ownerDocument.documentElement);else if(n==="head"){n=t.ownerDocument.head,_p(n);for(var s=n.firstChild;s;){var r=s.nextSibling,o=s.nodeName;s[ql]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&s.rel.toLowerCase()==="stylesheet"||n.removeChild(s),s=r}}else n==="body"&&_p(t.ownerDocument.body);n=i}while(n);oo(e)}function ey(t,e){var n=t;t=0;do{var a=n.nextSibling;if(n.nodeType===1?e?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(e?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),a&&a.nodeType===8)if(n=a.data,n==="/$"){if(t===0)break;t--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||t++;n=a}while(n)}function KS(t,e,n){if(e=CSS.escape(e)!==e?"r-"+btoa(e).replace(/=/g,""):e,t.style.viewTransitionName=e,n!=null&&(t.style.viewTransitionClass=n),n=getComputedStyle(t),n.display==="inline"){if(e=t.getClientRects(),e.length===1)var a=1;else for(var i=a=0;i<e.length;i++){var s=e[i];0<s.width&&0<s.height&&a++}a===1&&(t=t.style,t.display=e.length===1?"inline-block":"block",t.marginTop="-"+n.paddingTop,t.marginBottom="-"+n.paddingBottom)}}function JS(t,e){t=t.style,e=e.style;var n=e!=null?e.hasOwnProperty("viewTransitionName")?e.viewTransitionName:e.hasOwnProperty("view-transition-name")?e["view-transition-name"]:null:null;t.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=e!=null?e.hasOwnProperty("viewTransitionClass")?e.viewTransitionClass:e.hasOwnProperty("view-transition-class")?e["view-transition-class"]:null:null,t.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),t.display==="inline-block"&&(e==null?t.display=t.margin="":(n=e.display,t.display=n==null||typeof n=="boolean"?"":n,n=e.margin,n!=null?t.margin=n:(n=e.hasOwnProperty("marginTop")?e.marginTop:e["margin-top"],t.marginTop=n==null||typeof n=="boolean"?"":n,e=e.hasOwnProperty("marginBottom")?e.marginBottom:e["margin-bottom"],t.marginBottom=e==null||typeof e=="boolean"?"":e)))}function QS(t,e,n){return n=n.ownerDocument.defaultView,{rect:t,abs:e.position==="absolute"||e.position==="fixed",clip:e.clipPath!=="none"||e.overflow!=="visible"||e.filter!=="none"||e.mask!=="none"||e.mask!=="none"||e.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=n.innerHeight&&t.left<=n.innerWidth}}function bm(t){var e=t.getBoundingClientRect(),n=getComputedStyle(t);return QS(e,n,t)}function fA(t){var e=t.getBoundingClientRect();e=new DOMRect(e.x+2e4,e.y+2e4,e.width,e.height);var n=getComputedStyle(t);return QS(e,n,t)}function dA(t){return t.documentElement.clientHeight}function hA(t){this.addEventListener("load",t),this.addEventListener("error",t)}function pA(t,e,n,a,i,s,r,o,l){var u=e.nodeType===9?e:e.ownerDocument;try{var d=u.startViewTransition({update:function(){var f=u.defaultView,h=f.navigation&&f.navigation.transition,x=u.fonts.status;a();var v=[];if(x==="loaded"&&(dA(u),u.fonts.status==="loading"&&v.push(u.fonts.ready)),x=v.length,t!==null)for(var m=t.suspenseyImages,c=0,g=0;g<m.length;g++){var _=m[g];if(!_.complete){var y=_.getBoundingClientRect();if(0<y.bottom&&0<y.right&&y.top<f.innerHeight&&y.left<f.innerWidth){if(c+=uM(_),c>Hc){v.length=x;break}_=new Promise(hA.bind(_)),v.push(_)}}}if(0<v.length)return f=Promise.race([Promise.all(v),new Promise(function(C){return setTimeout(C,500)})]).then(i,i),(h?Promise.allSettled([h.finished,f]):f).then(s,s);if(i(),h)return h.finished.then(s,s);s()},types:n});u.__reactViewTransition=d;var p=[];return d.ready.then(function(){for(var f=u.documentElement.getAnimations({subtree:!0}),h=0;h<f.length;h++){var x=f[h],v=x.effect,m=v.pseudoElement;if(m!=null&&m.startsWith("::view-transition")){p.push(x),x=v.getKeyframes();for(var c=m=void 0,g=!0,_=0;_<x.length;_++){var y=x[_],C=y.width;if(m===void 0)m=C;else if(m!==C){g=!1;break}if(C=y.height,c===void 0)c=C;else if(c!==C){g=!1;break}delete y.width,delete y.height,y.transform==="none"&&delete y.transform}g&&m!==void 0&&c!==void 0&&(v.setKeyframes(x),g=getComputedStyle(v.target,v.pseudoElement),g.width!==m||g.height!==c)&&(g=x[0],g.width=m,g.height=c,g=x[x.length-1],g.width=m,g.height=c,v.setKeyframes(x))}}r()},function(f){u.__reactViewTransition===d&&(u.__reactViewTransition=null);try{if(typeof f=="object"&&f!==null)switch(f.name){case"InvalidStateError":(f.message==="View transition was skipped because document visibility state is hidden."||f.message==="Skipping view transition because document visibility state has become hidden."||f.message==="Skipping view transition because viewport size changed."||f.message==="Transition was aborted because of invalid state")&&(f=null)}f!==null&&l(f)}finally{a(),i(),r()}}),d.finished.finally(function(){for(var f=0;f<p.length;f++)p[f].cancel();u.__reactViewTransition===d&&(u.__reactViewTransition=null),o()}),d}catch{return a(),i(),r(),null}}function Us(t,e){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+e+")"}Us.prototype.animate=function(t,e){return e=typeof e=="number"?{duration:e}:mt({},e),e.pseudoElement=this._selector,this._scope.animate(t,e)};Us.prototype.getAnimations=function(){for(var t=this._scope,e=this._selector,n=t.getAnimations({subtree:!0}),a=[],i=0;i<n.length;i++){var s=n[i].effect;s!==null&&s.target===t&&s.pseudoElement===e&&a.push(n[i])}return a};Us.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function jS(t){return{name:t,group:new Us("group",t),imagePair:new Us("image-pair",t),old:new Us("old",t),new:new Us("new",t)}}function Jn(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}Jn.prototype.addEventListener=function(t,e,n){var a=null,i=null;if(!(n!=null&&typeof n!="boolean"&&(a=n.signal||null,a!==null&&a.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var s=this._eventListeners;if($S(s,t,e,n)===-1){var r=this,o=e;n!=null&&typeof n!="boolean"&&n.once===!0&&(o=function(l){r.removeEventListener(t,e,n),typeof e=="function"?e.call(this,l):e.handleEvent(l)}),a!==null&&(i=r.removeEventListener.bind(r,t,e,n),a.addEventListener("abort",i,{once:!0}),i=a.removeEventListener.bind(a,"abort",i)),a=ao(n),s.push({type:t,listener:e,optionsOrUseCapture:n,attachedListener:o,cleanup:i}),Pn(this._fragmentFiber.child,!1,mA,t,o,a)}this._eventListeners=s}};function mA(t,e,n,a){return qt(t).addEventListener(e,n,a),!1}Jn.prototype.removeEventListener=function(t,e,n){var a=this._eventListeners;if(a!==null&&(e=$S(a,t,e,n),e!==-1)){var i=a[e];n=i.attachedListener;var s=i.cleanup;i=ao(i.optionsOrUseCapture),Pn(this._fragmentFiber.child,!1,gA,t,n,i),a.splice(e,1),s!==null&&s()}};function gA(t,e,n,a){return qt(t).removeEventListener(e,n,a),!1}function ao(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function ty(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function $S(t,e,n,a){if(t.length===0)return-1;a=ty(a);for(var i=0;i<t.length;i++){var s=t[i];if(s.type===e&&s.listener===n&&ty(s.optionsOrUseCapture)===a)return i}return-1}Jn.prototype.dispatchEvent=function(t){var e=Ys(this._fragmentFiber);if(e===null)return!0;e=qt(e);var n=this._eventListeners;if(n!==null&&0<n.length||!t.bubbles){var a=e.nodeType===9?e.createComment(""):document.createTextNode("");if(n)for(var i=0;i<n.length;i++){var s=n[i];a.addEventListener(s.type,s.attachedListener,ao(s.optionsOrUseCapture))}if(e.appendChild(a),t=a.dispatchEvent(t),n)for(i=0;i<n.length;i++)s=n[i],a.removeEventListener(s.type,s.attachedListener,ao(s.optionsOrUseCapture));return e.removeChild(a),t}return e.dispatchEvent(t)};Jn.prototype.focus=function(t){Pn(this._fragmentFiber.child,!0,eM,t,void 0,void 0)};function eM(t,e){return t.tag===6?!1:(t=qt(t),LA(t,e))}Jn.prototype.focusLast=function(t){var e=[];Pn(this._fragmentFiber.child,!0,Mg,e,void 0,void 0);for(var n=e.length-1;0<=n&&!eM(e[n],t);n--);};function Mg(t,e){return e.push(t),!1}Jn.prototype.blur=function(){var t=Ys(this._fragmentFiber);t!==null&&(t=qt(t),t=Ol(t).activeElement,t!==null&&Pn(this._fragmentFiber.child,!1,xA,t,void 0,void 0))};function xA(t,e){return t.tag===6?!1:(t=qt(t),t===e||t.contains(e)?(e.blur(),!0):!1)}Jn.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),Pn(this._fragmentFiber.child,!1,_A,t,void 0,void 0)};function _A(t,e){return t.tag===6||(t=qt(t),e.observe(t)),!1}Jn.prototype.unobserveUsing=function(t){var e=this._observers;if(e!==null&&e.has(t)){e.delete(t),Pn(this._fragmentFiber.child,!1,yA,t,void 0,void 0);for(var n=e=0;n<Aa.length;n++){var a=Aa[n];a.fragmentInstance===this&&a.observer===t?t.unobserve(a.instance):Aa[e++]=a}Aa.length=e}};function yA(t,e){return t.tag===6||(t=qt(t),e.unobserve(t)),!1}var Aa=[],xp=!1;function vA(t,e,n){Aa.push({fragmentInstance:t,observer:e,instance:n}),xp||(xp=!0,wA(function(){xp=!1;var a=Aa;Aa=[];for(var i=0;i<a.length;i++){var s=a[i];s.observer.unobserve(s.instance)}}))}Jn.prototype.getClientRects=function(){var t=[];return Pn(this._fragmentFiber.child,!1,SA,t,void 0,void 0),t};function SA(t,e){if(t.tag===6){t=t.stateNode;var n=t.ownerDocument.createRange();n.selectNodeContents(t),e.push.apply(e,n.getClientRects())}else t=qt(t),e.push.apply(e,t.getClientRects());return!1}Jn.prototype.getRootNode=function(t){var e=Ys(this._fragmentFiber);return e===null?this:qt(e).getRootNode(t)};Jn.prototype.compareDocumentPosition=function(t){var e=Ys(this._fragmentFiber);if(e===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];Pn(this._fragmentFiber.child,!1,Mg,n,void 0,void 0);var a=qt(e);if(n.length===0){if(n=a,P0(this._fragmentFiber)){e:{for(e=this._fragmentFiber.return;e!==null;){if(e.tag===4){e=e.stateNode.containerInfo;break e}if(e.tag===3||e.tag===5||e.tag===27)break;e=e.return}e=null}e!=null&&(n=e)}e=this._fragmentFiber;var i=a=n.compareDocumentPosition(t);return n===t?i=Node.DOCUMENT_POSITION_CONTAINS:a&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=My(e)[1],n===null?i=Node.DOCUMENT_POSITION_PRECEDING:(t=qt(n).compareDocumentPosition(t),i=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}e=qt(n[0]),i=qt(n[n.length-1]);var s=P0(this._fragmentFiber)?e.parentElement:a;if(s==null)return Node.DOCUMENT_POSITION_DISCONNECTED;a=s.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_CONTAINED_BY,s=s.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var r=e.compareDocumentPosition(t),o=i.compareDocumentPosition(t),l=r&Node.DOCUMENT_POSITION_CONTAINED_BY||o&Node.DOCUMENT_POSITION_CONTAINED_BY;return o=a&&s&&r&Node.DOCUMENT_POSITION_FOLLOWING&&o&Node.DOCUMENT_POSITION_PRECEDING,e=a&&e===t||s&&i===t||l||o?Node.DOCUMENT_POSITION_CONTAINED_BY:!a&&e===t||!s&&i===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:r,e&Node.DOCUMENT_POSITION_DISCONNECTED||e&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||MA(e,this._fragmentFiber,n[0],n[n.length-1],t)?e:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function MA(t,e,n,a,i){var s=Ds(i);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!s)e:{for(;s!==null;){if(s.tag===7&&(s===e||s.alternate===e)){n=!0;break e}s=s.return}n=!1}return n}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(s===null)return s=i.ownerDocument,i===s||i===s.documentElement||i===s.body;e:{for(s=e,e=Ys(e);s!==null;){if(!(s.tag!==5&&s.tag!==3&&s.tag!==27||s!==e&&s.alternate!==e)){s=!0;break e}s=s.return}s=!1}return s}return t&Node.DOCUMENT_POSITION_PRECEDING?((e=!!s)&&!(e=s===n)&&(e=vp(n,s,O0),e===null?e=!1:(Pn(e,!0,jT,s,n),s=Er,Er=null,e=s!==null)),e):t&Node.DOCUMENT_POSITION_FOLLOWING?((e=!!s)&&!(e=s===a)&&(e=vp(a,s,O0),e===null?e=!1:(Pn(e,!0,$T,s,a),s=Er,yp=Er=null,e=s!==null)),e):!1}function ny(t,e){var n=t.ownerDocument.createRange();n.selectNodeContents(t),t=n.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,e?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}Jn.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(W(566));var e=[];Pn(this._fragmentFiber.child,!1,Mg,e,void 0,void 0);var n=t!==!1;if(e.length===0){var a=My(this._fragmentFiber);if(a=n?a[1]||a[0]||Ys(this._fragmentFiber):a[0]||a[1],a===null)return;if(a.tag===6){t=qt(a),ny(t,n);return}if(a=qt(a),a.nodeType!==9){if(a.nodeType===11){n="host"in a?a.host:null,n!==null&&n.scrollIntoView(t);return}a.scrollIntoView(t)}}for(a=n?e.length-1:0;a!==(n?-1:e.length);){var i=e[a];i.tag===6?(i=qt(i),ny(i,n)):qt(i).scrollIntoView(t),a+=n?-1:1}};function bA(t,e){return t=qt(t),tM(t,e),!1}function tM(t,e){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(e)}function nM(t,e){var n=e._eventListeners;if(n!==null)for(var a=0;a<n.length;a++){var i=n[a];t.addEventListener(i.type,i.attachedListener,ao(i.optionsOrUseCapture))}t.nodeType!==3&&(n=e._observers,n!==null&&n.forEach(function(s){for(var r=0,o=0;o<Aa.length;o++){var l=Aa[o];(l.fragmentInstance!==e||l.observer!==s||l.instance!==t)&&(Aa[r++]=l)}Aa.length=r,s.observe(t)}),tM(t,e))}function TA(t,e){var n=e._eventListeners;if(n!==null)for(var a=0;a<n.length;a++){var i=n[a];t.removeEventListener(i.type,i.attachedListener,ao(i.optionsOrUseCapture))}t.nodeType!==3&&(n=e._observers,n!==null&&n.forEach(function(s){typeof s.rootMargin=="string"?vA(e,s,t):s.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(e))}function Tm(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var n=e;switch(e=e.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":Tm(n),vf(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}t.removeChild(n)}}function CA(t,e,n,a){for(;t.nodeType===1;){var i=n;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!a&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(a){if(!t[ql])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(s=t.getAttribute("rel"),s==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(s!==i.rel||t.getAttribute("href")!==(i.href==null||i.href===""?null:i.href)||t.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin)||t.getAttribute("title")!==(i.title==null?null:i.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(s=t.getAttribute("src"),(s!==(i.src==null?null:i.src)||t.getAttribute("type")!==(i.type==null?null:i.type)||t.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin))&&s&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var s=i.name==null?null:""+i.name;if(i.type==="hidden"&&t.getAttribute("name")===s)return t}else return t;if(t=pa(t.nextSibling),t===null)break}return null}function AA(t,e,n){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=pa(t.nextSibling),t===null))return null;return t}function aM(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=pa(t.nextSibling),t===null))return null;return t}function Cm(t){return t.data==="$?"||t.data==="$~"}function bg(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function EA(t,e){var n=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||n.readyState!=="loading")e();else{var a=function(){e(),n.removeEventListener("DOMContentLoaded",a)};n.addEventListener("DOMContentLoaded",a),t._reactRetry=a}}function pa(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var Am=null;function ay(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"||n==="/&"){if(e===0)return pa(t.nextSibling);e--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||e++}t=t.nextSibling}return null}function iy(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(e===0)return t;e--}else n!=="/$"&&n!=="/&"||e++}t=t.previousSibling}return null}function LA(t,e){function n(){a=!0}if(t.ownerDocument.activeElement===t)return!0;var a=!1;try{t.ownerDocument.addEventListener("focus",n,!0),(t.focus||HTMLElement.prototype.focus).call(t,e)}finally{t.ownerDocument.removeEventListener("focus",n,!0)}return a}function wA(t){j_(function(){j_(function(e){return t(e)})})}function iM(t,e,n){switch(e=Ol(n),t){case"html":if(t=e.documentElement,!t)throw Error(W(452));return t;case"head":if(t=e.head,!t)throw Error(W(453));return t;case"body":if(t=e.body,!t)throw Error(W(454));return t;default:throw Error(W(451))}}function sM(t,e,n){for(var a in n){var i=n[a];n.hasOwnProperty(a)&&i!=null&&rt(t,e,a,null,iA,i)}n.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Ga&&(t.onclick=null),vf(t)}function _p(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);vf(t)}var ma=new Map,sy=new Set;function Nl(t){if(typeof t.getRootNode=="function"){var e=t.getRootNode();if(e.nodeType===9||e.nodeType===11)return e}return t.nodeType===9?t:t.ownerDocument}var yi=tt.d;tt.d={f:IA,r:RA,D:DA,C:UA,L:PA,m:OA,X:BA,S:NA,M:FA};function IA(){var t=yi.f(),e=Pf();return t||e}function RA(t){var e=uo(t);e!==null&&e.tag===5&&e.type==="form"?Gv(e):yi.r(t)}var po=typeof document>"u"?null:document;function rM(t,e,n){var a=po;if(a&&typeof e=="string"&&e){var i=fa(e);i='link[rel="'+t+'"][href="'+i+'"]',typeof n=="string"&&(i+='[crossorigin="'+n+'"]'),sy.has(i)||(sy.add(i),t={rel:t,crossOrigin:n,href:e},a.querySelector(i)===null&&(e=a.createElement("link"),on(e,"link",t),jt(e),a.head.appendChild(e)))}}function DA(t){yi.D(t),rM("dns-prefetch",t,null)}function UA(t,e){yi.C(t,e),rM("preconnect",t,e)}function PA(t,e,n){yi.L(t,e,n);var a=po;if(a&&t&&e){var i='link[rel="preload"][as="'+fa(e)+'"]';e==="image"&&n&&n.imageSrcSet?(i+='[imagesrcset="'+fa(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(i+='[imagesizes="'+fa(n.imageSizes)+'"]')):i+='[href="'+fa(t)+'"]';var s=i;switch(e){case"style":s=io(t);break;case"script":s=mo(t)}if(!(ma.has(s)||(t=mt({rel:"preload",href:e==="image"&&n&&n.imageSrcSet?void 0:t,as:e},n),ma.set(s,t),a.querySelector(i)!==null||e==="style"&&a.querySelector(Jl(s))||e==="script"&&a.querySelector(Ql(s))))){var r=a.createElement("link");on(r,"link",t),e==="style"&&(r[Yc]=!0,r.onload=r.onerror=function(){Oy(r)}),jt(r),a.head.appendChild(r)}}}function OA(t,e){yi.m(t,e);var n=po;if(n&&t){var a=e&&typeof e.as=="string"?e.as:"script",i='link[rel="modulepreload"][as="'+fa(a)+'"][href="'+fa(t)+'"]',s=i;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":s=mo(t)}if(!ma.has(s)&&(t=mt({rel:"modulepreload",href:t},e),ma.set(s,t),n.querySelector(i)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Ql(s)))return}a=n.createElement("link"),on(a,"link",t),jt(a),n.head.appendChild(a)}}}function NA(t,e,n){yi.S(t,e,n);var a=po;if(a&&t){var i=zr(a).hoistableStyles,s=io(t);e=e||"default";var r=i.get(s);if(!r){var o={loading:0,preload:null};if(r=a.querySelector(Jl(s)))o.loading=5;else{t=mt({rel:"stylesheet",href:t,"data-precedence":e},n),(n=ma.get(s))&&Tg(t,n);var l=r=a.createElement("link");jt(l),on(l,"link",t),l._p=new Promise(function(u,d){l.onload=u,l.onerror=d}),l.addEventListener("load",function(){o.loading|=1}),l.addEventListener("error",function(){o.loading|=2}),o.loading|=4,Fc(r,e,a)}r={type:"stylesheet",instance:r,count:1,state:o},i.set(s,r)}}}function BA(t,e){yi.X(t,e);var n=po;if(n&&t){var a=zr(n).hoistableScripts,i=mo(t),s=a.get(i);s||(s=n.querySelector(Ql(i)),s||(t=mt({src:t,async:!0},e),(e=ma.get(i))&&Cg(t,e),s=n.createElement("script"),jt(s),on(s,"link",t),n.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},a.set(i,s))}}function FA(t,e){yi.M(t,e);var n=po;if(n&&t){var a=zr(n).hoistableScripts,i=mo(t),s=a.get(i);s||(s=n.querySelector(Ql(i)),s||(t=mt({src:t,async:!0,type:"module"},e),(e=ma.get(i))&&Cg(t,e),s=n.createElement("script"),jt(s),on(s,"link",t),n.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},a.set(i,s))}}function ry(t,e,n,a){var i=(i=Xi.current)?Nl(i):null;if(!i)throw Error(W(446));switch(t){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=io(n.href),e=zr(i).hoistableStyles,a=e.get(n),a||(a={type:"style",instance:null,count:0,state:null},e.set(n,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){t=io(n.href);var s=zr(i).hoistableStyles,r=s.get(t);if(r||(i=i.ownerDocument||i,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},s.set(t,r),(s=i.querySelector(Jl(t)))?s._p||(r.instance=s,r.state.loading=5):(s=ma.get(t),s||(s={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},ma.set(t,s)),zA(i,t,s,r.state))),e&&a===null)throw Error(W(528,""));return r}if(e&&a!==null)throw Error(W(529,""));return null;case"script":return e=n.async,n=n.src,typeof n=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(n=mo(n),e=zr(i).hoistableScripts,a=e.get(n),a||(a={type:"script",instance:null,count:0,state:null},e.set(n,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(W(444,t))}}function io(t){return'href="'+fa(t)+'"'}function Jl(t){return'link[rel="stylesheet"]['+t+"]"}function oM(t){return mt({},t,{"data-precedence":t.precedence,precedence:null})}function zA(t,e,n,a){if(e=t.querySelector('link[rel="preload"][as="style"]['+e+"]")){if(e[Yc]!==!0){a.loading=1;return}}else e=t.createElement("link"),e[Yc]=!0,e.onload=e.onerror=Oy.bind(null,e),on(e,"link",n),jt(e),t.head.appendChild(e);a.preload=e,e.addEventListener("load",function(){return a.loading|=1}),e.addEventListener("error",function(){return a.loading|=2})}function mo(t){return'[src="'+fa(t)+'"]'}function Ql(t){return"script[async]"+t}function oy(t,e,n){if(e.count++,e.instance===null)switch(e.type){case"style":var a=t.querySelector('style[data-href~="'+fa(n.href)+'"]');if(a)return e.instance=a,jt(a),a;var i=mt({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return a=(t.ownerDocument||t).createElement("style"),jt(a),on(a,"style",i),Fc(a,n.precedence,t),e.instance=a;case"stylesheet":i=io(n.href);var s=t.querySelector(Jl(i));if(s)return e.state.loading|=4,e.instance=s,jt(s),s;a=oM(n),(i=ma.get(i))&&Tg(a,i),s=(t.ownerDocument||t).createElement("link"),jt(s);var r=s;return r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),on(s,"link",a),e.state.loading|=4,Fc(s,n.precedence,t),e.instance=s;case"script":return s=mo(n.src),(i=t.querySelector(Ql(s)))?(e.instance=i,jt(i),i):(a=n,(i=ma.get(s))&&(a=mt({},n),Cg(a,i)),t=t.ownerDocument||t,i=t.createElement("script"),jt(i),on(i,"link",a),t.head.appendChild(i),e.instance=i);case"void":return null;default:throw Error(W(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(a=e.instance,e.state.loading|=4,Fc(a,n.precedence,t));return e.instance}function Fc(t,e,n){for(var a=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),i=a.length?a[a.length-1]:null,s=i,r=0;r<a.length;r++){var o=a[r];if(o.dataset.precedence===e)s=o;else if(s!==i)break}s?s.parentNode.insertBefore(t,s.nextSibling):(e=n.nodeType===9?n.head:n,e.insertBefore(t,e.firstChild))}function Tg(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function Cg(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var zc=null;function ly(t,e,n){if(zc===null){var a=new Map,i=zc=new Map;i.set(n,a)}else i=zc,a=i.get(n),a||(a=new Map,i.set(n,a));if(a.has(t))return a;for(a.set(t,null),n=n.getElementsByTagName(t),i=0;i<n.length;i++){var s=n[i];if(!(s[ql]||s[nn]||t==="link"&&s.getAttribute("rel")==="stylesheet")&&s.namespaceURI!=="http://www.w3.org/2000/svg"){var r=s.getAttribute(e)||"";r=t+r;var o=a.get(r);o?o.push(s):a.set(r,[s])}}return a}function Em(t,e,n){t=t.ownerDocument||t,t.head.insertBefore(n,e==="title"?t.querySelector("head > title"):null)}function HA(t,e,n){if(n===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;switch(e.rel){case"stylesheet":return t=e.disabled,typeof e.precedence=="string"&&t==null;default:return!0}case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function uy(t,e){return t==="img"&&e.src!=null&&e.src!==""&&e.onLoad==null&&e.loading!=="lazy"}function lM(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function uM(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function cy(t,e){typeof e.decode=="function"&&(t.imgCount++,e.complete||(t.imgBytes+=uM(e),t.suspenseyImages.push(e)),t=GA.bind(t),e.decode().then(t,t))}function kA(t,e,n,a){if(n.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var i=io(a.href),s=e.querySelector(Jl(i));if(s){e=s._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=Bl.bind(t),e.then(t,t)),n.state.loading|=4,n.instance=s,jt(s);return}s=e.ownerDocument||e,a=oM(a),(i=ma.get(i))&&Tg(a,i),s=s.createElement("link"),jt(s);var r=s;r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),on(s,"link",a),n.instance=s}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(n,e),(e=n.state.preload)&&(n.state.loading&3)===0&&(t.count++,n=Bl.bind(t),e.addEventListener("load",n),e.addEventListener("error",n))}}var Hc=0;function VA(t,e){return t.stylesheets&&t.count===0&&kc(t,t.stylesheets),0<t.count||0<t.imgCount?function(n){var a=setTimeout(function(){if(t.stylesheets&&kc(t,t.stylesheets),t.unsuspend){var s=t.unsuspend;t.unsuspend=null,s()}},6e4+e);0<t.imgBytes&&Hc===0&&(Hc=62500*rA());var i=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&kc(t,t.stylesheets),t.unsuspend)){var s=t.unsuspend;t.unsuspend=null,s()}},(t.imgBytes>Hc?50:800)+e);return t.unsuspend=n,function(){t.unsuspend=null,clearTimeout(a),clearTimeout(i)}}:null}function cM(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)kc(t,t.stylesheets);else if(t.unsuspend){var e=t.unsuspend;t.unsuspend=null,e()}}}function Bl(){this.count--,cM(this)}function GA(){this.imgCount--,cM(this)}var xf=null;function kc(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,xf=new Map,e.forEach(qA,t),xf=null,Bl.call(t))}function qA(t,e){if(!(e.state.loading&4)){var n=xf.get(t);if(n)var a=n.get(null);else{n=new Map,xf.set(t,n);for(var i=t.querySelectorAll("link[data-precedence],style[data-precedence]"),s=0;s<i.length;s++){var r=i[s];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(n.set(r.dataset.precedence,r),a=r)}a&&n.set(null,a)}i=e.instance,r=i.getAttribute("data-precedence"),s=n.get(r)||a,s===a&&n.set(null,i),n.set(r,i),this.count++,a=Bl.bind(this),i.addEventListener("load",a),i.addEventListener("error",a),s?s.parentNode.insertBefore(i,s.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(i,t.firstChild)),e.state.loading|=4}}var so={$$typeof:Va,Provider:null,Consumer:null,_currentValue:Ps,_currentValue2:Ps,_threadCount:0};function XA(t,e,n,a,i,s,r,o,l){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Wh(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Wh(0),this.hiddenUpdates=Wh(null),this.identifierPrefix=a,this.onUncaughtError=i,this.onCaughtError=s,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=l,this.transitionTypes=null,this.incompleteTransitions=new Map}function fM(t,e,n,a,i,s,r,o,l,u,d,p){return t=new XA(t,e,n,r,l,u,d,p,o),e=1,s===!0&&(e|=24),s=Dn(3,null,null,e),t.current=s,s.stateNode=t,e=Xm(),e.refCount++,t.pooledCache=e,e.refCount++,s.memoizedState={element:a,isDehydrated:n,cache:e},Zm(s),t}function dM(t){return t?(t=Or,t):Or}function hM(t,e,n,a,i,s){i=dM(i),a.context===null?a.context=i:a.pendingContext=i,a=Yi(e),a.payload={element:n},s=s===void 0?null:s,s!==null&&(a.callback=s),n=Zi(t,a,e),n!==null&&(Un(n,t,e),ml(n,t,e))}function fy(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Ag(t,e){fy(t,e),(t=t.alternate)&&fy(t,e)}function pM(t){if(t.tag===13||t.tag===31){var e=Js(t,67108864);e!==null&&Un(e,t,67108864),Ag(t,67108864)}}function dy(t){if(t.tag===13||t.tag===31){var e=Zn();e=Um(e);var n=Js(t,e);n!==null&&Un(n,t,e),Ag(t,e)}}var ro=!0;function WA(t,e,n,a){var i=we.T;we.T=null;var s=tt.p;try{tt.p=2,Eg(t,e,n,a)}finally{tt.p=s,we.T=i}}function YA(t,e,n,a){var i=we.T;we.T=null;var s=tt.p;try{tt.p=8,Eg(t,e,n,a)}finally{tt.p=s,we.T=i}}function Eg(t,e,n,a){if(ro){var i=Lm(a);if(i===null)mp(t,e,a,_f,n),hy(t,a);else if(KA(i,t,e,n,a))a.stopPropagation();else if(hy(t,a),e&4&&-1<ZA.indexOf(t)){for(;i!==null;){var s=uo(i);if(s!==null)switch(s.tag){case 3:if(s=s.stateNode,s.current.memoizedState.isDehydrated){var r=ws(s.pendingLanes);if(r!==0){var o=s;for(o.pendingLanes|=2,o.entangledLanes|=2;r;){var l=1<<31-Yn(r);o.entanglements[1]|=l,r&=~l}Ja(s),(et&6)===0&&(df=Xn()+500,Kl(0,!1))}}break;case 31:case 13:o=Js(s,2),o!==null&&Un(o,s,2),Pf(),Ag(s,2)}if(s=Lm(a),s===null&&mp(t,e,a,_f,n),s===i)break;i=s}i!==null&&a.stopPropagation()}else mp(t,e,a,null,n)}}function Lm(t){return t=Nm(t),Lg(t)}var _f=null;function Lg(t){if(_f=null,t=Ds(t),t!==null){var e=Hl(t);if(e===null)t=null;else{var n=e.tag;if(n===13){if(t=yy(e),t!==null)return t;t=null}else if(n===31){if(t=vy(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return _f=t,null}function mM(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(lC()){case Ay:return 2;case Ey:return 8;case Wc:case uC:return 32;case Ly:return 268435456;default:return 32}default:return 32}}var wm=!1,ji=null,$i=null,es=null,Fl=new Map,zl=new Map,Fi=[],ZA="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function hy(t,e){switch(t){case"focusin":case"focusout":ji=null;break;case"dragenter":case"dragleave":$i=null;break;case"mouseover":case"mouseout":es=null;break;case"pointerover":case"pointerout":Fl.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":zl.delete(e.pointerId)}}function il(t,e,n,a,i,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:a,nativeEvent:s,targetContainers:[i]},e!==null&&(e=uo(e),e!==null&&pM(e)),t):(t.eventSystemFlags|=a,e=t.targetContainers,i!==null&&e.indexOf(i)===-1&&e.push(i),t)}function KA(t,e,n,a,i){switch(e){case"focusin":return ji=il(ji,t,e,n,a,i),!0;case"dragenter":return $i=il($i,t,e,n,a,i),!0;case"mouseover":return es=il(es,t,e,n,a,i),!0;case"pointerover":var s=i.pointerId;return Fl.set(s,il(Fl.get(s)||null,t,e,n,a,i)),!0;case"gotpointercapture":return s=i.pointerId,zl.set(s,il(zl.get(s)||null,t,e,n,a,i)),!0}return!1}function gM(t){var e=Ds(t.target);if(e!==null){var n=Hl(e);if(n!==null){if(e=n.tag,e===13){if(e=yy(n),e!==null){t.blockedOn=e,z0(t.priority,function(){dy(n)});return}}else if(e===31){if(e=vy(n),e!==null){t.blockedOn=e,z0(t.priority,function(){dy(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Vc(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Lm(t.nativeEvent);if(n===null){n=t.nativeEvent;var a=new n.constructor(n.type,n);Dp=a,n.target.dispatchEvent(a),Dp=null}else return e=uo(n),e!==null&&pM(e),t.blockedOn=n,!1;e.shift()}return!0}function py(t,e,n){Vc(t)&&n.delete(e)}function JA(){wm=!1,ji!==null&&Vc(ji)&&(ji=null),$i!==null&&Vc($i)&&($i=null),es!==null&&Vc(es)&&(es=null),Fl.forEach(py),zl.forEach(py)}function Mc(t,e){t.blockedOn===e&&(t.blockedOn=null,wm||(wm=!0,Xt.unstable_scheduleCallback(Xt.unstable_NormalPriority,JA)))}var bc=null;function my(t){bc!==t&&(bc=t,Xt.unstable_scheduleCallback(Xt.unstable_NormalPriority,function(){bc===t&&(bc=null);for(var e=0;e<t.length;e+=3){var n=t[e],a=t[e+1],i=t[e+2];if(typeof a!="function"){if(Lg(a||n)===null)continue;break}var s=uo(n);s!==null&&(t.splice(e,3),e-=3,Zp(s,{pending:!0,data:i,method:n.method,action:a},a,i))}}))}function oo(t){function e(l){return Mc(l,t)}ji!==null&&Mc(ji,t),$i!==null&&Mc($i,t),es!==null&&Mc(es,t),Fl.forEach(e),zl.forEach(e);for(var n=0;n<Fi.length;n++){var a=Fi[n];a.blockedOn===t&&(a.blockedOn=null)}for(;0<Fi.length&&(n=Fi[0],n.blockedOn===null);)gM(n),n.blockedOn===null&&Fi.shift();if(n=(t.ownerDocument||t).$$reactFormReplay,n!=null)for(a=0;a<n.length;a+=3){var i=n[a],s=n[a+1],r=i[On]||null;if(typeof s=="function")r||my(n);else if(r){var o=null;if(s&&s.hasAttribute("formAction")){if(i=s,r=s[On]||null)o=r.formAction;else if(Lg(i)!==null)continue}else o=r.action;typeof o=="function"?n[a+1]=o:(n.splice(a,3),a-=3),my(n)}}}function xM(){function t(s){s.canIntercept&&s.info==="react-transition"&&s.intercept({handler:function(){return new Promise(function(r){return i=r})},focusReset:"manual",scroll:"manual"})}function e(){i!==null&&(i(),i=null),a||setTimeout(n,20)}function n(){if(!a&&!navigation.transition){var s=navigation.currentEntry;s&&s.url!=null&&navigation.navigate(s.url,{state:s.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,i=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(n,100),function(){a=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),i!==null&&(i(),i=null)}}}function wg(t){this._internalRoot=t}Bf.prototype.render=wg.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(W(409));var n=e.current,a=Zn();hM(n,a,t,e,null,null)};Bf.prototype.unmount=wg.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;hM(t.current,2,null,t,null,null),Pf(),e[lo]=null}};function Bf(t){this._internalRoot=t}Bf.prototype.unstable_scheduleHydration=function(t){if(t){var e=Py();t={blockedOn:null,target:t,priority:e};for(var n=0;n<Fi.length&&e!==0&&e<Fi[n].priority;n++);Fi.splice(n,0,t),n===0&&gM(t)}};var gy=xy.version;if(gy!=="19.3.1")throw Error(W(527,gy,"19.3.1"));tt.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(W(188)):(t=Object.keys(t).join(","),Error(W(268,t)));return t=QT(e),t=t!==null?Sy(t):null,t=t===null?null:t.stateNode,t};var QA={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:we,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(sl=__REACT_DEVTOOLS_GLOBAL_HOOK__,!sl.isDisabled&&sl.supportsFiber))try{kl=sl.inject(QA),Wn=sl}catch{}var sl;Ff.createRoot=function(t,e){if(!_y(t))throw Error(W(299));var n=!1,a="",i=Qv,s=jv,r=$v;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(a=e.identifierPrefix),e.onUncaughtError!==void 0&&(i=e.onUncaughtError),e.onCaughtError!==void 0&&(s=e.onCaughtError),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=fM(t,1,!1,null,null,n,a,null,i,s,r,xM),t[lo]=e.current,vg(t),new wg(e)};Ff.hydrateRoot=function(t,e,n){if(!_y(t))throw Error(W(299));var a=!1,i="",s=Qv,r=jv,o=$v,l=null;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onUncaughtError!==void 0&&(s=n.onUncaughtError),n.onCaughtError!==void 0&&(r=n.onCaughtError),n.onRecoverableError!==void 0&&(o=n.onRecoverableError),n.formState!==void 0&&(l=n.formState)),e=fM(t,1,!0,e,n??null,a,i,l,s,r,o,xM),e.context=dM(null),n=e.current,a=Zn(),a=Um(a),i=Yi(a),i.callback=null,Zi(n,i,a),n=a,e.current.lanes=n,Gl(e,n),Ja(e),t[lo]=e.current,vg(t),new Bf(e)};Ff.version="19.3.1"});var SM=Ii((Z2,vM)=>{"use strict";function yM(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(yM)}catch(t){console.error(t)}}yM(),vM.exports=_M()});var N=Qu(_r()),mT=Qu(SM());var Pa={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ms={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},VM=0,rx=1,GM=2;var ox=1,qM=2,ei=3,Ai=0,un=1,Sa=2,Ei=0,ir=1,lx=2,ux=3,cx=4,XM=5,gs=100,WM=101,YM=102,ZM=103,KM=104,JM=200,QM=201,jM=202,$M=203,id=204,sd=205,eb=206,tb=207,nb=208,ab=209,ib=210,sb=211,rb=212,ob=213,lb=214,Cd=0,Ad=1,Ed=2,sr=3,Ld=4,wd=5,Id=6,Rd=7,fx=0,ub=1,cb=2,Li=0,fb=1,db=2,hb=3,pb=4,mb=5,gb=6,xb=7;var dx=300,lr=301,ur=302,Dd=303,Ud=304,Au=306,rd=1e3,ms=1001,od=1002,ya=1003,_b=1004;var Eu=1005;var Nn=1006,Pd=1007;var bs=1008;var aa=1009,hx=1010,px=1011,Ho=1012,Od=1013,Ts=1014,ti=1015,ko=1016,Nd=1017,Bd=1018,Vo=1020,mx=35902,gx=35899,xx=1021,_x=1022,Ma=1023,Io=1026,Go=1027,Lu=1028,Fd=1029,yx=1030,zd=1031;var Hd=1033,wu=33776,Iu=33777,Ru=33778,Du=33779,kd=35840,Vd=35841,Gd=35842,qd=35843,Xd=36196,Wd=37492,Yd=37496,Zd=37808,Kd=37809,Jd=37810,Qd=37811,jd=37812,$d=37813,eh=37814,th=37815,nh=37816,ah=37817,ih=37818,sh=37819,rh=37820,oh=37821,lh=36492,uh=36494,ch=36495,fh=36283,dh=36284,hh=36285,ph=36286;var iu=2300,ld=2301,ad=2302,jg=2400,$g=2401,ex=2402;var yb=3200,vb=3201;var vx=0,Sb=1,wi="",$n="srgb",rr="srgb-linear",su="linear",lt="srgb";var nr=7680;var tx=519,Mb=512,bb=513,Tb=514,Sx=515,Cb=516,Ab=517,Eb=518,Lb=519,nx=35044;var Mx="300 es",Da=2e3,ru=2001;var Qa=class{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});let a=this._listeners;a[e]===void 0&&(a[e]=[]),a[e].indexOf(n)===-1&&a[e].push(n)}hasEventListener(e,n){let a=this._listeners;return a===void 0?!1:a[e]!==void 0&&a[e].indexOf(n)!==-1}removeEventListener(e,n){let a=this._listeners;if(a===void 0)return;let i=a[e];if(i!==void 0){let s=i.indexOf(n);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let n=this._listeners;if(n===void 0)return;let a=n[e.type];if(a!==void 0){e.target=this;let i=a.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],MM=1234567,nu=Math.PI/180,Ro=180/Math.PI;function qo(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,a=Math.random()*4294967295|0;return(pn[t&255]+pn[t>>8&255]+pn[t>>16&255]+pn[t>>24&255]+"-"+pn[e&255]+pn[e>>8&255]+"-"+pn[e>>16&15|64]+pn[e>>24&255]+"-"+pn[n&63|128]+pn[n>>8&255]+"-"+pn[n>>16&255]+pn[n>>24&255]+pn[a&255]+pn[a>>8&255]+pn[a>>16&255]+pn[a>>24&255]).toLowerCase()}function Ge(t,e,n){return Math.max(e,Math.min(n,t))}function bx(t,e){return(t%e+e)%e}function jA(t,e,n,a,i){return a+(t-e)*(i-a)/(n-e)}function $A(t,e,n){return t!==e?(n-t)/(e-t):0}function au(t,e,n){return(1-n)*t+n*e}function eE(t,e,n,a){return au(t,e,1-Math.exp(-n*a))}function tE(t,e=1){return e-Math.abs(bx(t,e*2)-e)}function nE(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*(3-2*t))}function aE(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10))}function iE(t,e){return t+Math.floor(Math.random()*(e-t+1))}function sE(t,e){return t+Math.random()*(e-t)}function rE(t){return t*(.5-Math.random())}function oE(t){t!==void 0&&(MM=t);let e=MM+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function lE(t){return t*nu}function uE(t){return t*Ro}function cE(t){return(t&t-1)===0&&t!==0}function fE(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function dE(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function hE(t,e,n,a,i){let s=Math.cos,r=Math.sin,o=s(n/2),l=r(n/2),u=s((e+a)/2),d=r((e+a)/2),p=s((e-a)/2),f=r((e-a)/2),h=s((a-e)/2),x=r((a-e)/2);switch(i){case"XYX":t.set(o*d,l*p,l*f,o*u);break;case"YZY":t.set(l*f,o*d,l*p,o*u);break;case"ZXZ":t.set(l*p,l*f,o*d,o*u);break;case"XZX":t.set(o*d,l*x,l*h,o*u);break;case"YXY":t.set(l*h,o*d,l*x,o*u);break;case"ZYZ":t.set(l*x,l*h,o*d,o*u);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Lo(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function Cn(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}var Tx={DEG2RAD:nu,RAD2DEG:Ro,generateUUID:qo,clamp:Ge,euclideanModulo:bx,mapLinear:jA,inverseLerp:$A,lerp:au,damp:eE,pingpong:tE,smoothstep:nE,smootherstep:aE,randInt:iE,randFloat:sE,randFloatSpread:rE,seededRandom:oE,degToRad:lE,radToDeg:uE,isPowerOfTwo:cE,ceilPowerOfTwo:fE,floorPowerOfTwo:dE,setQuaternionFromProperEuler:hE,normalize:Cn,denormalize:Lo},Pe=class t{constructor(e=0,n=0){t.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let n=this.x,a=this.y,i=e.elements;return this.x=i[0]*n+i[3]*a+i[6],this.y=i[1]*n+i[4]*a+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Ge(this.x,e.x,n.x),this.y=Ge(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=Ge(this.x,e,n),this.y=Ge(this.y,e,n),this}clampLength(e,n){let a=this.length();return this.divideScalar(a||1).multiplyScalar(Ge(a,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let a=this.dot(e)/n;return Math.acos(Ge(a,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,a=this.y-e.y;return n*n+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,a){return this.x=e.x+(n.x-e.x)*a,this.y=e.y+(n.y-e.y)*a,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){let a=Math.cos(n),i=Math.sin(n),s=this.x-e.x,r=this.y-e.y;return this.x=s*a-r*i+e.x,this.y=s*i+r*a+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},va=class{constructor(e=0,n=0,a=0,i=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=a,this._w=i}static slerpFlat(e,n,a,i,s,r,o){let l=a[i+0],u=a[i+1],d=a[i+2],p=a[i+3],f=s[r+0],h=s[r+1],x=s[r+2],v=s[r+3];if(o===0){e[n+0]=l,e[n+1]=u,e[n+2]=d,e[n+3]=p;return}if(o===1){e[n+0]=f,e[n+1]=h,e[n+2]=x,e[n+3]=v;return}if(p!==v||l!==f||u!==h||d!==x){let m=1-o,c=l*f+u*h+d*x+p*v,g=c>=0?1:-1,_=1-c*c;if(_>Number.EPSILON){let C=Math.sqrt(_),L=Math.atan2(C,c*g);m=Math.sin(m*L)/C,o=Math.sin(o*L)/C}let y=o*g;if(l=l*m+f*y,u=u*m+h*y,d=d*m+x*y,p=p*m+v*y,m===1-o){let C=1/Math.sqrt(l*l+u*u+d*d+p*p);l*=C,u*=C,d*=C,p*=C}}e[n]=l,e[n+1]=u,e[n+2]=d,e[n+3]=p}static multiplyQuaternionsFlat(e,n,a,i,s,r){let o=a[i],l=a[i+1],u=a[i+2],d=a[i+3],p=s[r],f=s[r+1],h=s[r+2],x=s[r+3];return e[n]=o*x+d*p+l*h-u*f,e[n+1]=l*x+d*f+u*p-o*h,e[n+2]=u*x+d*h+o*f-l*p,e[n+3]=d*x-o*p-l*f-u*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,a,i){return this._x=e,this._y=n,this._z=a,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){let a=e._x,i=e._y,s=e._z,r=e._order,o=Math.cos,l=Math.sin,u=o(a/2),d=o(i/2),p=o(s/2),f=l(a/2),h=l(i/2),x=l(s/2);switch(r){case"XYZ":this._x=f*d*p+u*h*x,this._y=u*h*p-f*d*x,this._z=u*d*x+f*h*p,this._w=u*d*p-f*h*x;break;case"YXZ":this._x=f*d*p+u*h*x,this._y=u*h*p-f*d*x,this._z=u*d*x-f*h*p,this._w=u*d*p+f*h*x;break;case"ZXY":this._x=f*d*p-u*h*x,this._y=u*h*p+f*d*x,this._z=u*d*x+f*h*p,this._w=u*d*p-f*h*x;break;case"ZYX":this._x=f*d*p-u*h*x,this._y=u*h*p+f*d*x,this._z=u*d*x-f*h*p,this._w=u*d*p+f*h*x;break;case"YZX":this._x=f*d*p+u*h*x,this._y=u*h*p+f*d*x,this._z=u*d*x-f*h*p,this._w=u*d*p-f*h*x;break;case"XZY":this._x=f*d*p-u*h*x,this._y=u*h*p-f*d*x,this._z=u*d*x+f*h*p,this._w=u*d*p+f*h*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){let a=n/2,i=Math.sin(a);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(a),this._onChangeCallback(),this}setFromRotationMatrix(e){let n=e.elements,a=n[0],i=n[4],s=n[8],r=n[1],o=n[5],l=n[9],u=n[2],d=n[6],p=n[10],f=a+o+p;if(f>0){let h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(d-l)*h,this._y=(s-u)*h,this._z=(r-i)*h}else if(a>o&&a>p){let h=2*Math.sqrt(1+a-o-p);this._w=(d-l)/h,this._x=.25*h,this._y=(i+r)/h,this._z=(s+u)/h}else if(o>p){let h=2*Math.sqrt(1+o-a-p);this._w=(s-u)/h,this._x=(i+r)/h,this._y=.25*h,this._z=(l+d)/h}else{let h=2*Math.sqrt(1+p-a-o);this._w=(r-i)/h,this._x=(s+u)/h,this._y=(l+d)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let a=e.dot(n)+1;return a<1e-8?(a=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=a):(this._x=0,this._y=-e.z,this._z=e.y,this._w=a)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=a),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ge(this.dot(e),-1,1)))}rotateTowards(e,n){let a=this.angleTo(e);if(a===0)return this;let i=Math.min(1,n/a);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){let a=e._x,i=e._y,s=e._z,r=e._w,o=n._x,l=n._y,u=n._z,d=n._w;return this._x=a*d+r*o+i*u-s*l,this._y=i*d+r*l+s*o-a*u,this._z=s*d+r*u+a*l-i*o,this._w=r*d-a*o-i*l-s*u,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);let a=this._x,i=this._y,s=this._z,r=this._w,o=r*e._w+a*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=r,this._x=a,this._y=i,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let h=1-n;return this._w=h*r+n*this._w,this._x=h*a+n*this._x,this._y=h*i+n*this._y,this._z=h*s+n*this._z,this.normalize(),this}let u=Math.sqrt(l),d=Math.atan2(u,o),p=Math.sin((1-n)*d)/u,f=Math.sin(n*d)/u;return this._w=r*p+this._w*f,this._x=a*p+this._x*f,this._y=i*p+this._y*f,this._z=s*p+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,n,a){return this.copy(e).slerp(n,a)}random(){let e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),a=Math.random(),i=Math.sqrt(1-a),s=Math.sqrt(a);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class t{constructor(e=0,n=0,a=0){t.prototype.isVector3=!0,this.x=e,this.y=n,this.z=a}set(e,n,a){return a===void 0&&(a=this.z),this.x=e,this.y=n,this.z=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(bM.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(bM.setFromAxisAngle(e,n))}applyMatrix3(e){let n=this.x,a=this.y,i=this.z,s=e.elements;return this.x=s[0]*n+s[3]*a+s[6]*i,this.y=s[1]*n+s[4]*a+s[7]*i,this.z=s[2]*n+s[5]*a+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let n=this.x,a=this.y,i=this.z,s=e.elements,r=1/(s[3]*n+s[7]*a+s[11]*i+s[15]);return this.x=(s[0]*n+s[4]*a+s[8]*i+s[12])*r,this.y=(s[1]*n+s[5]*a+s[9]*i+s[13])*r,this.z=(s[2]*n+s[6]*a+s[10]*i+s[14])*r,this}applyQuaternion(e){let n=this.x,a=this.y,i=this.z,s=e.x,r=e.y,o=e.z,l=e.w,u=2*(r*i-o*a),d=2*(o*n-s*i),p=2*(s*a-r*n);return this.x=n+l*u+r*p-o*d,this.y=a+l*d+o*u-s*p,this.z=i+l*p+s*d-r*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let n=this.x,a=this.y,i=this.z,s=e.elements;return this.x=s[0]*n+s[4]*a+s[8]*i,this.y=s[1]*n+s[5]*a+s[9]*i,this.z=s[2]*n+s[6]*a+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Ge(this.x,e.x,n.x),this.y=Ge(this.y,e.y,n.y),this.z=Ge(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=Ge(this.x,e,n),this.y=Ge(this.y,e,n),this.z=Ge(this.z,e,n),this}clampLength(e,n){let a=this.length();return this.divideScalar(a||1).multiplyScalar(Ge(a,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,a){return this.x=e.x+(n.x-e.x)*a,this.y=e.y+(n.y-e.y)*a,this.z=e.z+(n.z-e.z)*a,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){let a=e.x,i=e.y,s=e.z,r=n.x,o=n.y,l=n.z;return this.x=i*l-s*o,this.y=s*r-a*l,this.z=a*o-i*r,this}projectOnVector(e){let n=e.lengthSq();if(n===0)return this.set(0,0,0);let a=e.dot(this)/n;return this.copy(e).multiplyScalar(a)}projectOnPlane(e){return Ig.copy(this).projectOnVector(e),this.sub(Ig)}reflect(e){return this.sub(Ig.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let a=this.dot(e)/n;return Math.acos(Ge(a,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,a=this.y-e.y,i=this.z-e.z;return n*n+a*a+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,a){let i=Math.sin(n)*e;return this.x=i*Math.sin(a),this.y=Math.cos(n)*e,this.z=i*Math.cos(a),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,a){return this.x=e*Math.sin(n),this.y=a,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){let n=this.setFromMatrixColumn(e,0).length(),a=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=a,this.z=i,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,n=Math.random()*2-1,a=Math.sqrt(1-n*n);return this.x=a*Math.cos(e),this.y=n,this.z=a*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ig=new B,bM=new va,Fe=class t{constructor(e,n,a,i,s,r,o,l,u){t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,a,i,s,r,o,l,u)}set(e,n,a,i,s,r,o,l,u){let d=this.elements;return d[0]=e,d[1]=i,d[2]=o,d[3]=n,d[4]=s,d[5]=l,d[6]=a,d[7]=r,d[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let n=this.elements,a=e.elements;return n[0]=a[0],n[1]=a[1],n[2]=a[2],n[3]=a[3],n[4]=a[4],n[5]=a[5],n[6]=a[6],n[7]=a[7],n[8]=a[8],this}extractBasis(e,n,a){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),a.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let a=e.elements,i=n.elements,s=this.elements,r=a[0],o=a[3],l=a[6],u=a[1],d=a[4],p=a[7],f=a[2],h=a[5],x=a[8],v=i[0],m=i[3],c=i[6],g=i[1],_=i[4],y=i[7],C=i[2],L=i[5],E=i[8];return s[0]=r*v+o*g+l*C,s[3]=r*m+o*_+l*L,s[6]=r*c+o*y+l*E,s[1]=u*v+d*g+p*C,s[4]=u*m+d*_+p*L,s[7]=u*c+d*y+p*E,s[2]=f*v+h*g+x*C,s[5]=f*m+h*_+x*L,s[8]=f*c+h*y+x*E,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){let e=this.elements,n=e[0],a=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],u=e[7],d=e[8];return n*r*d-n*o*u-a*s*d+a*o*l+i*s*u-i*r*l}invert(){let e=this.elements,n=e[0],a=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],u=e[7],d=e[8],p=d*r-o*u,f=o*l-d*s,h=u*s-r*l,x=n*p+a*f+i*h;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return e[0]=p*v,e[1]=(i*u-d*a)*v,e[2]=(o*a-i*r)*v,e[3]=f*v,e[4]=(d*n-i*l)*v,e[5]=(i*s-o*n)*v,e[6]=h*v,e[7]=(a*l-u*n)*v,e[8]=(r*n-a*s)*v,this}transpose(){let e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,a,i,s,r,o){let l=Math.cos(s),u=Math.sin(s);return this.set(a*l,a*u,-a*(l*r+u*o)+r+e,-i*u,i*l,-i*(-u*r+l*o)+o+n,0,0,1),this}scale(e,n){return this.premultiply(Rg.makeScale(e,n)),this}rotate(e){return this.premultiply(Rg.makeRotation(-e)),this}translate(e,n){return this.premultiply(Rg.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){let n=Math.cos(e),a=Math.sin(e);return this.set(n,-a,0,a,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){let n=this.elements,a=e.elements;for(let i=0;i<9;i++)if(n[i]!==a[i])return!1;return!0}fromArray(e,n=0){for(let a=0;a<9;a++)this.elements[a]=e[a+n];return this}toArray(e=[],n=0){let a=this.elements;return e[n]=a[0],e[n+1]=a[1],e[n+2]=a[2],e[n+3]=a[3],e[n+4]=a[4],e[n+5]=a[5],e[n+6]=a[6],e[n+7]=a[7],e[n+8]=a[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Rg=new Fe;function Cx(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function ou(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function wb(){let t=ou("canvas");return t.style.display="block",t}var TM={};function Do(t){t in TM||(TM[t]=!0,console.warn(t))}function Ib(t,e,n){return new Promise(function(a,i){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:i();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:a()}}setTimeout(s,n)})}var CM=new Fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),AM=new Fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pE(){let t={enabled:!0,workingColorSpace:rr,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===lt&&(i.r=Ci(i.r),i.g=Ci(i.g),i.b=Ci(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===lt&&(i.r=wo(i.r),i.g=wo(i.g),i.b=wo(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===wi?su:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return Do("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),t.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return Do("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),t.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],a=[.3127,.329];return t.define({[rr]:{primaries:e,whitePoint:a,transfer:su,toXYZ:CM,fromXYZ:AM,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:$n},outputColorSpaceConfig:{drawingBufferColorSpace:$n}},[$n]:{primaries:e,whitePoint:a,transfer:lt,toXYZ:CM,fromXYZ:AM,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:$n}}}),t}var Qe=pE();function Ci(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function wo(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var go,ud=class{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let a;if(e instanceof HTMLCanvasElement)a=e;else{go===void 0&&(go=ou("canvas")),go.width=e.width,go.height=e.height;let i=go.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),a=go}return a.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let n=ou("canvas");n.width=e.width,n.height=e.height;let a=n.getContext("2d");a.drawImage(e,0,0,e.width,e.height);let i=a.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Ci(s[r]/255)*255;return a.putImageData(i,0,0),n}else if(e.data){let n=e.data.slice(0);for(let a=0;a<n.length;a++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[a]=Math.floor(Ci(n[a]/255)*255):n[a]=Ci(n[a]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},mE=0,Uo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:mE++}),this.uuid=qo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):n instanceof VideoFrame?e.set(n.displayHeight,n.displayWidth,0):n!==null?e.set(n.width,n.height,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let a={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?s.push(Dg(i[r].image)):s.push(Dg(i[r]))}else s=Dg(i);a.url=s}return n||(e.images[this.uuid]=a),a}};function Dg(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?ud.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var gE=0,Ug=new B,ea=class t extends Qa{constructor(e=t.DEFAULT_IMAGE,n=t.DEFAULT_MAPPING,a=ms,i=ms,s=Nn,r=bs,o=Ma,l=aa,u=t.DEFAULT_ANISOTROPY,d=wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gE++}),this.uuid=qo(),this.name="",this.source=new Uo(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=a,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ug).x}get height(){return this.source.getSize(Ug).y}get depth(){return this.source.getSize(Ug).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let n in e){let a=e[n];if(a===void 0){console.warn(`THREE.Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let i=this[n];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${n}' does not exist.`);continue}i&&a&&i.isVector2&&a.isVector2||i&&a&&i.isVector3&&a.isVector3||i&&a&&i.isMatrix3&&a.isMatrix3?i.copy(a):this[n]=a}}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let a={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(a.userData=this.userData),n||(e.textures[this.uuid]=a),a}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==dx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case rd:e.x=e.x-Math.floor(e.x);break;case ms:e.x=e.x<0?0:1;break;case od:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case rd:e.y=e.y-Math.floor(e.y);break;case ms:e.y=e.y<0?0:1;break;case od:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ea.DEFAULT_IMAGE=null;ea.DEFAULT_MAPPING=dx;ea.DEFAULT_ANISOTROPY=1;var Dt=class t{constructor(e=0,n=0,a=0,i=1){t.prototype.isVector4=!0,this.x=e,this.y=n,this.z=a,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,a,i){return this.x=e,this.y=n,this.z=a,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let n=this.x,a=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*n+r[4]*a+r[8]*i+r[12]*s,this.y=r[1]*n+r[5]*a+r[9]*i+r[13]*s,this.z=r[2]*n+r[6]*a+r[10]*i+r[14]*s,this.w=r[3]*n+r[7]*a+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,a,i,s,l=e.elements,u=l[0],d=l[4],p=l[8],f=l[1],h=l[5],x=l[9],v=l[2],m=l[6],c=l[10];if(Math.abs(d-f)<.01&&Math.abs(p-v)<.01&&Math.abs(x-m)<.01){if(Math.abs(d+f)<.1&&Math.abs(p+v)<.1&&Math.abs(x+m)<.1&&Math.abs(u+h+c-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let _=(u+1)/2,y=(h+1)/2,C=(c+1)/2,L=(d+f)/4,E=(p+v)/4,I=(x+m)/4;return _>y&&_>C?_<.01?(a=0,i=.707106781,s=.707106781):(a=Math.sqrt(_),i=L/a,s=E/a):y>C?y<.01?(a=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),a=L/i,s=I/i):C<.01?(a=.707106781,i=.707106781,s=0):(s=Math.sqrt(C),a=E/s,i=I/s),this.set(a,i,s,n),this}let g=Math.sqrt((m-x)*(m-x)+(p-v)*(p-v)+(f-d)*(f-d));return Math.abs(g)<.001&&(g=1),this.x=(m-x)/g,this.y=(p-v)/g,this.z=(f-d)/g,this.w=Math.acos((u+h+c-1)/2),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Ge(this.x,e.x,n.x),this.y=Ge(this.y,e.y,n.y),this.z=Ge(this.z,e.z,n.z),this.w=Ge(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=Ge(this.x,e,n),this.y=Ge(this.y,e,n),this.z=Ge(this.z,e,n),this.w=Ge(this.w,e,n),this}clampLength(e,n){let a=this.length();return this.divideScalar(a||1).multiplyScalar(Ge(a,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,a){return this.x=e.x+(n.x-e.x)*a,this.y=e.y+(n.y-e.y)*a,this.z=e.z+(n.z-e.z)*a,this.w=e.w+(n.w-e.w)*a,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cd=class extends Qa{constructor(e=1,n=1,a={}){super(),a=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},a),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=a.depth,this.scissor=new Dt(0,0,e,n),this.scissorTest=!1,this.viewport=new Dt(0,0,e,n);let i={width:e,height:n,depth:a.depth},s=new ea(i);this.textures=[];let r=a.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(a),this.depthBuffer=a.depthBuffer,this.stencilBuffer=a.stencilBuffer,this.resolveDepthBuffer=a.resolveDepthBuffer,this.resolveStencilBuffer=a.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=a.depthTexture,this.samples=a.samples,this.multiview=a.multiview}_setTextureOptions(e={}){let n={minFilter:Nn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let a=0;a<this.textures.length;a++)this.textures[a].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,a=1){if(this.width!==e||this.height!==n||this.depth!==a){this.width=e,this.height=n,this.depth=a;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=n,this.textures[i].image.depth=a,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,a=e.textures.length;n<a;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let i=Object.assign({},e.textures[n].image);this.textures[n].source=new Uo(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ja=class extends cd{constructor(e=1,n=1,a={}){super(e,n,a),this.isWebGLRenderTarget=!0}},lu=class extends ea{constructor(e=null,n=1,a=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:a,depth:i},this.magFilter=ya,this.minFilter=ya,this.wrapR=ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Po=class extends ea{constructor(e=null,n=1,a=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:a,depth:i},this.magFilter=ya,this.minFilter=ya,this.wrapR=ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xs=class{constructor(e=new B(1/0,1/0,1/0),n=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,a=e.length;n<a;n+=3)this.expandByPoint(wa.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,a=e.count;n<a;n++)this.expandByPoint(wa.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,a=e.length;n<a;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){let a=wa.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(a),this.max.copy(e).add(a),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);let a=e.geometry;if(a!==void 0){let s=a.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,wa):wa.fromBufferAttribute(s,r),wa.applyMatrix4(e.matrixWorld),this.expandByPoint(wa);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zf.copy(e.boundingBox)):(a.boundingBox===null&&a.computeBoundingBox(),zf.copy(a.boundingBox)),zf.applyMatrix4(e.matrixWorld),this.union(zf)}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wa),wa.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,a;return e.normal.x>0?(n=e.normal.x*this.min.x,a=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,a=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,a+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,a+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,a+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,a+=e.normal.z*this.min.z),n<=-e.constant&&a>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(jl),Hf.subVectors(this.max,jl),xo.subVectors(e.a,jl),_o.subVectors(e.b,jl),yo.subVectors(e.c,jl),ls.subVectors(_o,xo),us.subVectors(yo,_o),js.subVectors(xo,yo);let n=[0,-ls.z,ls.y,0,-us.z,us.y,0,-js.z,js.y,ls.z,0,-ls.x,us.z,0,-us.x,js.z,0,-js.x,-ls.y,ls.x,0,-us.y,us.x,0,-js.y,js.x,0];return!Pg(n,xo,_o,yo,Hf)||(n=[1,0,0,0,1,0,0,0,1],!Pg(n,xo,_o,yo,Hf))?!1:(kf.crossVectors(ls,us),n=[kf.x,kf.y,kf.z],Pg(n,xo,_o,yo,Hf))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wa).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wa).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},vi=[new B,new B,new B,new B,new B,new B,new B,new B],wa=new B,zf=new xs,xo=new B,_o=new B,yo=new B,ls=new B,us=new B,js=new B,jl=new B,Hf=new B,kf=new B,$s=new B;function Pg(t,e,n,a,i){for(let s=0,r=t.length-3;s<=r;s+=3){$s.fromArray(t,s);let o=i.x*Math.abs($s.x)+i.y*Math.abs($s.y)+i.z*Math.abs($s.z),l=e.dot($s),u=n.dot($s),d=a.dot($s);if(Math.max(-Math.max(l,u,d),Math.min(l,u,d))>o)return!1}return!0}var xE=new xs,$l=new B,Og=new B,Oo=class{constructor(e=new B,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){let a=this.center;n!==void 0?a.copy(n):xE.setFromPoints(e).getCenter(a);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,a.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){let a=this.center.distanceToSquared(e);return n.copy(e),a>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$l.subVectors(e,this.center);let n=$l.lengthSq();if(n>this.radius*this.radius){let a=Math.sqrt(n),i=(a-this.radius)*.5;this.center.addScaledVector($l,i/a),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Og.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($l.copy(e.center).add(Og)),this.expandByPoint($l.copy(e.center).sub(Og))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Si=new B,Ng=new B,Vf=new B,cs=new B,Bg=new B,Gf=new B,Fg=new B,No=class{constructor(e=new B,n=new B(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Si)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);let a=n.dot(this.direction);return a<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,a)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let n=Si.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Si.copy(this.origin).addScaledVector(this.direction,n),Si.distanceToSquared(e))}distanceSqToSegment(e,n,a,i){Ng.copy(e).add(n).multiplyScalar(.5),Vf.copy(n).sub(e).normalize(),cs.copy(this.origin).sub(Ng);let s=e.distanceTo(n)*.5,r=-this.direction.dot(Vf),o=cs.dot(this.direction),l=-cs.dot(Vf),u=cs.lengthSq(),d=Math.abs(1-r*r),p,f,h,x;if(d>0)if(p=r*l-o,f=r*o-l,x=s*d,p>=0)if(f>=-x)if(f<=x){let v=1/d;p*=v,f*=v,h=p*(p+r*f+2*o)+f*(r*p+f+2*l)+u}else f=s,p=Math.max(0,-(r*f+o)),h=-p*p+f*(f+2*l)+u;else f=-s,p=Math.max(0,-(r*f+o)),h=-p*p+f*(f+2*l)+u;else f<=-x?(p=Math.max(0,-(-r*s+o)),f=p>0?-s:Math.min(Math.max(-s,-l),s),h=-p*p+f*(f+2*l)+u):f<=x?(p=0,f=Math.min(Math.max(-s,-l),s),h=f*(f+2*l)+u):(p=Math.max(0,-(r*s+o)),f=p>0?s:Math.min(Math.max(-s,-l),s),h=-p*p+f*(f+2*l)+u);else f=r>0?-s:s,p=Math.max(0,-(r*f+o)),h=-p*p+f*(f+2*l)+u;return a&&a.copy(this.origin).addScaledVector(this.direction,p),i&&i.copy(Ng).addScaledVector(Vf,f),h}intersectSphere(e,n){Si.subVectors(e.center,this.origin);let a=Si.dot(this.direction),i=Si.dot(Si)-a*a,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=a-r,l=a+r;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;let a=-(this.origin.dot(e.normal)+e.constant)/n;return a>=0?a:null}intersectPlane(e,n){let a=this.distanceToPlane(e);return a===null?null:this.at(a,n)}intersectsPlane(e){let n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let a,i,s,r,o,l,u=1/this.direction.x,d=1/this.direction.y,p=1/this.direction.z,f=this.origin;return u>=0?(a=(e.min.x-f.x)*u,i=(e.max.x-f.x)*u):(a=(e.max.x-f.x)*u,i=(e.min.x-f.x)*u),d>=0?(s=(e.min.y-f.y)*d,r=(e.max.y-f.y)*d):(s=(e.max.y-f.y)*d,r=(e.min.y-f.y)*d),a>r||s>i||((s>a||isNaN(a))&&(a=s),(r<i||isNaN(i))&&(i=r),p>=0?(o=(e.min.z-f.z)*p,l=(e.max.z-f.z)*p):(o=(e.max.z-f.z)*p,l=(e.min.z-f.z)*p),a>l||o>i)||((o>a||a!==a)&&(a=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(a>=0?a:i,n)}intersectsBox(e){return this.intersectBox(e,Si)!==null}intersectTriangle(e,n,a,i,s){Bg.subVectors(n,e),Gf.subVectors(a,e),Fg.crossVectors(Bg,Gf);let r=this.direction.dot(Fg),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;cs.subVectors(this.origin,e);let l=o*this.direction.dot(Gf.crossVectors(cs,Gf));if(l<0)return null;let u=o*this.direction.dot(Bg.cross(cs));if(u<0||l+u>r)return null;let d=-o*cs.dot(Fg);return d<0?null:this.at(d/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ft=class t{constructor(e,n,a,i,s,r,o,l,u,d,p,f,h,x,v,m){t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,a,i,s,r,o,l,u,d,p,f,h,x,v,m)}set(e,n,a,i,s,r,o,l,u,d,p,f,h,x,v,m){let c=this.elements;return c[0]=e,c[4]=n,c[8]=a,c[12]=i,c[1]=s,c[5]=r,c[9]=o,c[13]=l,c[2]=u,c[6]=d,c[10]=p,c[14]=f,c[3]=h,c[7]=x,c[11]=v,c[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let n=this.elements,a=e.elements;return n[0]=a[0],n[1]=a[1],n[2]=a[2],n[3]=a[3],n[4]=a[4],n[5]=a[5],n[6]=a[6],n[7]=a[7],n[8]=a[8],n[9]=a[9],n[10]=a[10],n[11]=a[11],n[12]=a[12],n[13]=a[13],n[14]=a[14],n[15]=a[15],this}copyPosition(e){let n=this.elements,a=e.elements;return n[12]=a[12],n[13]=a[13],n[14]=a[14],this}setFromMatrix3(e){let n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,a){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),a.setFromMatrixColumn(this,2),this}makeBasis(e,n,a){return this.set(e.x,n.x,a.x,0,e.y,n.y,a.y,0,e.z,n.z,a.z,0,0,0,0,1),this}extractRotation(e){let n=this.elements,a=e.elements,i=1/vo.setFromMatrixColumn(e,0).length(),s=1/vo.setFromMatrixColumn(e,1).length(),r=1/vo.setFromMatrixColumn(e,2).length();return n[0]=a[0]*i,n[1]=a[1]*i,n[2]=a[2]*i,n[3]=0,n[4]=a[4]*s,n[5]=a[5]*s,n[6]=a[6]*s,n[7]=0,n[8]=a[8]*r,n[9]=a[9]*r,n[10]=a[10]*r,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){let n=this.elements,a=e.x,i=e.y,s=e.z,r=Math.cos(a),o=Math.sin(a),l=Math.cos(i),u=Math.sin(i),d=Math.cos(s),p=Math.sin(s);if(e.order==="XYZ"){let f=r*d,h=r*p,x=o*d,v=o*p;n[0]=l*d,n[4]=-l*p,n[8]=u,n[1]=h+x*u,n[5]=f-v*u,n[9]=-o*l,n[2]=v-f*u,n[6]=x+h*u,n[10]=r*l}else if(e.order==="YXZ"){let f=l*d,h=l*p,x=u*d,v=u*p;n[0]=f+v*o,n[4]=x*o-h,n[8]=r*u,n[1]=r*p,n[5]=r*d,n[9]=-o,n[2]=h*o-x,n[6]=v+f*o,n[10]=r*l}else if(e.order==="ZXY"){let f=l*d,h=l*p,x=u*d,v=u*p;n[0]=f-v*o,n[4]=-r*p,n[8]=x+h*o,n[1]=h+x*o,n[5]=r*d,n[9]=v-f*o,n[2]=-r*u,n[6]=o,n[10]=r*l}else if(e.order==="ZYX"){let f=r*d,h=r*p,x=o*d,v=o*p;n[0]=l*d,n[4]=x*u-h,n[8]=f*u+v,n[1]=l*p,n[5]=v*u+f,n[9]=h*u-x,n[2]=-u,n[6]=o*l,n[10]=r*l}else if(e.order==="YZX"){let f=r*l,h=r*u,x=o*l,v=o*u;n[0]=l*d,n[4]=v-f*p,n[8]=x*p+h,n[1]=p,n[5]=r*d,n[9]=-o*d,n[2]=-u*d,n[6]=h*p+x,n[10]=f-v*p}else if(e.order==="XZY"){let f=r*l,h=r*u,x=o*l,v=o*u;n[0]=l*d,n[4]=-p,n[8]=u*d,n[1]=f*p+v,n[5]=r*d,n[9]=h*p-x,n[2]=x*p-h,n[6]=o*d,n[10]=v*p+f}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_E,e,yE)}lookAt(e,n,a){let i=this.elements;return Qn.subVectors(e,n),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),fs.crossVectors(a,Qn),fs.lengthSq()===0&&(Math.abs(a.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),fs.crossVectors(a,Qn)),fs.normalize(),qf.crossVectors(Qn,fs),i[0]=fs.x,i[4]=qf.x,i[8]=Qn.x,i[1]=fs.y,i[5]=qf.y,i[9]=Qn.y,i[2]=fs.z,i[6]=qf.z,i[10]=Qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let a=e.elements,i=n.elements,s=this.elements,r=a[0],o=a[4],l=a[8],u=a[12],d=a[1],p=a[5],f=a[9],h=a[13],x=a[2],v=a[6],m=a[10],c=a[14],g=a[3],_=a[7],y=a[11],C=a[15],L=i[0],E=i[4],I=i[8],T=i[12],M=i[1],R=i[5],z=i[9],q=i[13],Z=i[2],U=i[6],V=i[10],ee=i[14],G=i[3],oe=i[7],fe=i[11],Te=i[15];return s[0]=r*L+o*M+l*Z+u*G,s[4]=r*E+o*R+l*U+u*oe,s[8]=r*I+o*z+l*V+u*fe,s[12]=r*T+o*q+l*ee+u*Te,s[1]=d*L+p*M+f*Z+h*G,s[5]=d*E+p*R+f*U+h*oe,s[9]=d*I+p*z+f*V+h*fe,s[13]=d*T+p*q+f*ee+h*Te,s[2]=x*L+v*M+m*Z+c*G,s[6]=x*E+v*R+m*U+c*oe,s[10]=x*I+v*z+m*V+c*fe,s[14]=x*T+v*q+m*ee+c*Te,s[3]=g*L+_*M+y*Z+C*G,s[7]=g*E+_*R+y*U+C*oe,s[11]=g*I+_*z+y*V+C*fe,s[15]=g*T+_*q+y*ee+C*Te,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){let e=this.elements,n=e[0],a=e[4],i=e[8],s=e[12],r=e[1],o=e[5],l=e[9],u=e[13],d=e[2],p=e[6],f=e[10],h=e[14],x=e[3],v=e[7],m=e[11],c=e[15];return x*(+s*l*p-i*u*p-s*o*f+a*u*f+i*o*h-a*l*h)+v*(+n*l*h-n*u*f+s*r*f-i*r*h+i*u*d-s*l*d)+m*(+n*u*p-n*o*h-s*r*p+a*r*h+s*o*d-a*u*d)+c*(-i*o*d-n*l*p+n*o*f+i*r*p-a*r*f+a*l*d)}transpose(){let e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,a){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=n,i[14]=a),this}invert(){let e=this.elements,n=e[0],a=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],u=e[7],d=e[8],p=e[9],f=e[10],h=e[11],x=e[12],v=e[13],m=e[14],c=e[15],g=p*m*u-v*f*u+v*l*h-o*m*h-p*l*c+o*f*c,_=x*f*u-d*m*u-x*l*h+r*m*h+d*l*c-r*f*c,y=d*v*u-x*p*u+x*o*h-r*v*h-d*o*c+r*p*c,C=x*p*l-d*v*l-x*o*f+r*v*f+d*o*m-r*p*m,L=n*g+a*_+i*y+s*C;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/L;return e[0]=g*E,e[1]=(v*f*s-p*m*s-v*i*h+a*m*h+p*i*c-a*f*c)*E,e[2]=(o*m*s-v*l*s+v*i*u-a*m*u-o*i*c+a*l*c)*E,e[3]=(p*l*s-o*f*s-p*i*u+a*f*u+o*i*h-a*l*h)*E,e[4]=_*E,e[5]=(d*m*s-x*f*s+x*i*h-n*m*h-d*i*c+n*f*c)*E,e[6]=(x*l*s-r*m*s-x*i*u+n*m*u+r*i*c-n*l*c)*E,e[7]=(r*f*s-d*l*s+d*i*u-n*f*u-r*i*h+n*l*h)*E,e[8]=y*E,e[9]=(x*p*s-d*v*s-x*a*h+n*v*h+d*a*c-n*p*c)*E,e[10]=(r*v*s-x*o*s+x*a*u-n*v*u-r*a*c+n*o*c)*E,e[11]=(d*o*s-r*p*s-d*a*u+n*p*u+r*a*h-n*o*h)*E,e[12]=C*E,e[13]=(d*v*i-x*p*i+x*a*f-n*v*f-d*a*m+n*p*m)*E,e[14]=(x*o*i-r*v*i-x*a*l+n*v*l+r*a*m-n*o*m)*E,e[15]=(r*p*i-d*o*i+d*a*l-n*p*l-r*a*f+n*o*f)*E,this}scale(e){let n=this.elements,a=e.x,i=e.y,s=e.z;return n[0]*=a,n[4]*=i,n[8]*=s,n[1]*=a,n[5]*=i,n[9]*=s,n[2]*=a,n[6]*=i,n[10]*=s,n[3]*=a,n[7]*=i,n[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],a=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,a,i))}makeTranslation(e,n,a){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,a,0,0,0,1),this}makeRotationX(e){let n=Math.cos(e),a=Math.sin(e);return this.set(1,0,0,0,0,n,-a,0,0,a,n,0,0,0,0,1),this}makeRotationY(e){let n=Math.cos(e),a=Math.sin(e);return this.set(n,0,a,0,0,1,0,0,-a,0,n,0,0,0,0,1),this}makeRotationZ(e){let n=Math.cos(e),a=Math.sin(e);return this.set(n,-a,0,0,a,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){let a=Math.cos(n),i=Math.sin(n),s=1-a,r=e.x,o=e.y,l=e.z,u=s*r,d=s*o;return this.set(u*r+a,u*o-i*l,u*l+i*o,0,u*o+i*l,d*o+a,d*l-i*r,0,u*l-i*o,d*l+i*r,s*l*l+a,0,0,0,0,1),this}makeScale(e,n,a){return this.set(e,0,0,0,0,n,0,0,0,0,a,0,0,0,0,1),this}makeShear(e,n,a,i,s,r){return this.set(1,a,s,0,e,1,r,0,n,i,1,0,0,0,0,1),this}compose(e,n,a){let i=this.elements,s=n._x,r=n._y,o=n._z,l=n._w,u=s+s,d=r+r,p=o+o,f=s*u,h=s*d,x=s*p,v=r*d,m=r*p,c=o*p,g=l*u,_=l*d,y=l*p,C=a.x,L=a.y,E=a.z;return i[0]=(1-(v+c))*C,i[1]=(h+y)*C,i[2]=(x-_)*C,i[3]=0,i[4]=(h-y)*L,i[5]=(1-(f+c))*L,i[6]=(m+g)*L,i[7]=0,i[8]=(x+_)*E,i[9]=(m-g)*E,i[10]=(1-(f+v))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,n,a){let i=this.elements,s=vo.set(i[0],i[1],i[2]).length(),r=vo.set(i[4],i[5],i[6]).length(),o=vo.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],Ia.copy(this);let u=1/s,d=1/r,p=1/o;return Ia.elements[0]*=u,Ia.elements[1]*=u,Ia.elements[2]*=u,Ia.elements[4]*=d,Ia.elements[5]*=d,Ia.elements[6]*=d,Ia.elements[8]*=p,Ia.elements[9]*=p,Ia.elements[10]*=p,n.setFromRotationMatrix(Ia),a.x=s,a.y=r,a.z=o,this}makePerspective(e,n,a,i,s,r,o=Da,l=!1){let u=this.elements,d=2*s/(n-e),p=2*s/(a-i),f=(n+e)/(n-e),h=(a+i)/(a-i),x,v;if(l)x=s/(r-s),v=r*s/(r-s);else if(o===Da)x=-(r+s)/(r-s),v=-2*r*s/(r-s);else if(o===ru)x=-r/(r-s),v=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=d,u[4]=0,u[8]=f,u[12]=0,u[1]=0,u[5]=p,u[9]=h,u[13]=0,u[2]=0,u[6]=0,u[10]=x,u[14]=v,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,n,a,i,s,r,o=Da,l=!1){let u=this.elements,d=2/(n-e),p=2/(a-i),f=-(n+e)/(n-e),h=-(a+i)/(a-i),x,v;if(l)x=1/(r-s),v=r/(r-s);else if(o===Da)x=-2/(r-s),v=-(r+s)/(r-s);else if(o===ru)x=-1/(r-s),v=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=d,u[4]=0,u[8]=0,u[12]=f,u[1]=0,u[5]=p,u[9]=0,u[13]=h,u[2]=0,u[6]=0,u[10]=x,u[14]=v,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){let n=this.elements,a=e.elements;for(let i=0;i<16;i++)if(n[i]!==a[i])return!1;return!0}fromArray(e,n=0){for(let a=0;a<16;a++)this.elements[a]=e[a+n];return this}toArray(e=[],n=0){let a=this.elements;return e[n]=a[0],e[n+1]=a[1],e[n+2]=a[2],e[n+3]=a[3],e[n+4]=a[4],e[n+5]=a[5],e[n+6]=a[6],e[n+7]=a[7],e[n+8]=a[8],e[n+9]=a[9],e[n+10]=a[10],e[n+11]=a[11],e[n+12]=a[12],e[n+13]=a[13],e[n+14]=a[14],e[n+15]=a[15],e}},vo=new B,Ia=new Ft,_E=new B(0,0,0),yE=new B(1,1,1),fs=new B,qf=new B,Qn=new B,EM=new Ft,LM=new va,Ua=class t{constructor(e=0,n=0,a=0,i=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=a,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,a,i=this._order){return this._x=e,this._y=n,this._z=a,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,a=!0){let i=e.elements,s=i[0],r=i[4],o=i[8],l=i[1],u=i[5],d=i[9],p=i[2],f=i[6],h=i[10];switch(n){case"XYZ":this._y=Math.asin(Ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,h),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Ge(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ge(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,h),this._z=Math.atan2(-r,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ge(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,u));break;case"YZX":this._z=Math.asin(Ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,u),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-Ge(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-d,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,a===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,a){return EM.makeRotationFromQuaternion(e),this.setFromRotationMatrix(EM,n,a)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return LM.setFromEuler(this),this.setFromQuaternion(LM,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ua.DEFAULT_ORDER="XYZ";var uu=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},vE=0,wM=new B,So=new va,Mi=new Ft,Xf=new B,eu=new B,SE=new B,ME=new va,IM=new B(1,0,0),RM=new B(0,1,0),DM=new B(0,0,1),UM={type:"added"},bE={type:"removed"},Mo={type:"childadded",child:null},zg={type:"childremoved",child:null},xn=class t extends Qa{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vE++}),this.uuid=qo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new B,n=new Ua,a=new va,i=new B(1,1,1);function s(){a.setFromEuler(n,!1)}function r(){n.setFromQuaternion(a,void 0,!1)}n._onChange(s),a._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:a},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ft},normalMatrix:{value:new Fe}}),this.matrix=new Ft,this.matrixWorld=new Ft,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new uu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return So.setFromAxisAngle(e,n),this.quaternion.multiply(So),this}rotateOnWorldAxis(e,n){return So.setFromAxisAngle(e,n),this.quaternion.premultiply(So),this}rotateX(e){return this.rotateOnAxis(IM,e)}rotateY(e){return this.rotateOnAxis(RM,e)}rotateZ(e){return this.rotateOnAxis(DM,e)}translateOnAxis(e,n){return wM.copy(e).applyQuaternion(this.quaternion),this.position.add(wM.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(IM,e)}translateY(e){return this.translateOnAxis(RM,e)}translateZ(e){return this.translateOnAxis(DM,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(e,n,a){e.isVector3?Xf.copy(e):Xf.set(e,n,a);let i=this.parent;this.updateWorldMatrix(!0,!1),eu.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(eu,Xf,this.up):Mi.lookAt(Xf,eu,this.up),this.quaternion.setFromRotationMatrix(Mi),i&&(Mi.extractRotation(i.matrixWorld),So.setFromRotationMatrix(Mi),this.quaternion.premultiply(So.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(UM),Mo.child=e,this.dispatchEvent(Mo),Mo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.remove(arguments[a]);return this}let n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(bE),zg.child=e,this.dispatchEvent(zg),zg.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(UM),Mo.child=e,this.dispatchEvent(Mo),Mo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let a=0,i=this.children.length;a<i;a++){let r=this.children[a].getObjectByProperty(e,n);if(r!==void 0)return r}}getObjectsByProperty(e,n,a=[]){this[e]===n&&a.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,n,a);return a}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eu,e,SE),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eu,ME,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);let n=this.children;for(let a=0,i=n.length;a<i;a++)n[a].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let n=this.children;for(let a=0,i=n.length;a<i;a++)n[a].traverseVisible(e)}traverseAncestors(e){let n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let n=this.children;for(let a=0,i=n.length;a<i;a++)n[a].updateMatrixWorld(e)}updateWorldMatrix(e,n){let a=this.parent;if(e===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let n=e===void 0||typeof e=="string",a={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},a.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let u=0,d=l.length;u<d;u++){let p=l[u];s(e.shapes,p)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(e.animations,l))}}if(n){let o=r(e.geometries),l=r(e.materials),u=r(e.textures),d=r(e.images),p=r(e.shapes),f=r(e.skeletons),h=r(e.animations),x=r(e.nodes);o.length>0&&(a.geometries=o),l.length>0&&(a.materials=l),u.length>0&&(a.textures=u),d.length>0&&(a.images=d),p.length>0&&(a.shapes=p),f.length>0&&(a.skeletons=f),h.length>0&&(a.animations=h),x.length>0&&(a.nodes=x)}return a.object=i,a;function r(o){let l=[];for(let u in o){let d=o[u];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let a=0;a<e.children.length;a++){let i=e.children[a];this.add(i.clone())}return this}};xn.DEFAULT_UP=new B(0,1,0);xn.DEFAULT_MATRIX_AUTO_UPDATE=!0;xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ra=new B,bi=new B,Hg=new B,Ti=new B,bo=new B,To=new B,PM=new B,kg=new B,Vg=new B,Gg=new B,qg=new Dt,Xg=new Dt,Wg=new Dt,ps=class t{constructor(e=new B,n=new B,a=new B){this.a=e,this.b=n,this.c=a}static getNormal(e,n,a,i){i.subVectors(a,n),Ra.subVectors(e,n),i.cross(Ra);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,n,a,i,s){Ra.subVectors(i,n),bi.subVectors(a,n),Hg.subVectors(e,n);let r=Ra.dot(Ra),o=Ra.dot(bi),l=Ra.dot(Hg),u=bi.dot(bi),d=bi.dot(Hg),p=r*u-o*o;if(p===0)return s.set(0,0,0),null;let f=1/p,h=(u*l-o*d)*f,x=(r*d-o*l)*f;return s.set(1-h-x,x,h)}static containsPoint(e,n,a,i){return this.getBarycoord(e,n,a,i,Ti)===null?!1:Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(e,n,a,i,s,r,o,l){return this.getBarycoord(e,n,a,i,Ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ti.x),l.addScaledVector(r,Ti.y),l.addScaledVector(o,Ti.z),l)}static getInterpolatedAttribute(e,n,a,i,s,r){return qg.setScalar(0),Xg.setScalar(0),Wg.setScalar(0),qg.fromBufferAttribute(e,n),Xg.fromBufferAttribute(e,a),Wg.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(qg,s.x),r.addScaledVector(Xg,s.y),r.addScaledVector(Wg,s.z),r}static isFrontFacing(e,n,a,i){return Ra.subVectors(a,n),bi.subVectors(e,n),Ra.cross(bi).dot(i)<0}set(e,n,a){return this.a.copy(e),this.b.copy(n),this.c.copy(a),this}setFromPointsAndIndices(e,n,a,i){return this.a.copy(e[n]),this.b.copy(e[a]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,n,a,i){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,a),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ra.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),Ra.cross(bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return t.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,a,i,s){return t.getInterpolation(e,this.a,this.b,this.c,n,a,i,s)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){let a=this.a,i=this.b,s=this.c,r,o;bo.subVectors(i,a),To.subVectors(s,a),kg.subVectors(e,a);let l=bo.dot(kg),u=To.dot(kg);if(l<=0&&u<=0)return n.copy(a);Vg.subVectors(e,i);let d=bo.dot(Vg),p=To.dot(Vg);if(d>=0&&p<=d)return n.copy(i);let f=l*p-d*u;if(f<=0&&l>=0&&d<=0)return r=l/(l-d),n.copy(a).addScaledVector(bo,r);Gg.subVectors(e,s);let h=bo.dot(Gg),x=To.dot(Gg);if(x>=0&&h<=x)return n.copy(s);let v=h*u-l*x;if(v<=0&&u>=0&&x<=0)return o=u/(u-x),n.copy(a).addScaledVector(To,o);let m=d*x-h*p;if(m<=0&&p-d>=0&&h-x>=0)return PM.subVectors(s,i),o=(p-d)/(p-d+(h-x)),n.copy(i).addScaledVector(PM,o);let c=1/(m+v+f);return r=v*c,o=f*c,n.copy(a).addScaledVector(bo,r).addScaledVector(To,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Rb={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ds={h:0,s:0,l:0},Wf={h:0,s:0,l:0};function Yg(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}var Ye=class{constructor(e,n,a){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,a)}set(e,n,a){if(n===void 0&&a===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,n,a);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=$n){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.colorSpaceToWorking(this,n),this}setRGB(e,n,a,i=Qe.workingColorSpace){return this.r=e,this.g=n,this.b=a,Qe.colorSpaceToWorking(this,i),this}setHSL(e,n,a,i=Qe.workingColorSpace){if(e=bx(e,1),n=Ge(n,0,1),a=Ge(a,0,1),n===0)this.r=this.g=this.b=a;else{let s=a<=.5?a*(1+n):a+n-a*n,r=2*a-s;this.r=Yg(r,s,e+1/3),this.g=Yg(r,s,e),this.b=Yg(r,s,e-1/3)}return Qe.colorSpaceToWorking(this,i),this}setStyle(e,n=$n){function a(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return a(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return a(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,n);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return a(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(r===6)return this.setHex(parseInt(s,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=$n){let a=Rb[e.toLowerCase()];return a!==void 0?this.setHex(a,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ci(e.r),this.g=Ci(e.g),this.b=Ci(e.b),this}copyLinearToSRGB(e){return this.r=wo(e.r),this.g=wo(e.g),this.b=wo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$n){return Qe.workingToColorSpace(mn.copy(this),e),Math.round(Ge(mn.r*255,0,255))*65536+Math.round(Ge(mn.g*255,0,255))*256+Math.round(Ge(mn.b*255,0,255))}getHexString(e=$n){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=Qe.workingColorSpace){Qe.workingToColorSpace(mn.copy(this),n);let a=mn.r,i=mn.g,s=mn.b,r=Math.max(a,i,s),o=Math.min(a,i,s),l,u,d=(o+r)/2;if(o===r)l=0,u=0;else{let p=r-o;switch(u=d<=.5?p/(r+o):p/(2-r-o),r){case a:l=(i-s)/p+(i<s?6:0);break;case i:l=(s-a)/p+2;break;case s:l=(a-i)/p+4;break}l/=6}return e.h=l,e.s=u,e.l=d,e}getRGB(e,n=Qe.workingColorSpace){return Qe.workingToColorSpace(mn.copy(this),n),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=$n){Qe.workingToColorSpace(mn.copy(this),e);let n=mn.r,a=mn.g,i=mn.b;return e!==$n?`color(${e} ${n.toFixed(3)} ${a.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(a*255)},${Math.round(i*255)})`}offsetHSL(e,n,a){return this.getHSL(ds),this.setHSL(ds.h+e,ds.s+n,ds.l+a)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,a){return this.r=e.r+(n.r-e.r)*a,this.g=e.g+(n.g-e.g)*a,this.b=e.b+(n.b-e.b)*a,this}lerpHSL(e,n){this.getHSL(ds),e.getHSL(Wf);let a=au(ds.h,Wf.h,n),i=au(ds.s,Wf.s,n),s=au(ds.l,Wf.l,n);return this.setHSL(a,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let n=this.r,a=this.g,i=this.b,s=e.elements;return this.r=s[0]*n+s[3]*a+s[6]*i,this.g=s[1]*n+s[4]*a+s[7]*i,this.b=s[2]*n+s[5]*a+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new Ye;Ye.NAMES=Rb;var TE=0,_s=class extends Qa{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:TE++}),this.uuid=qo(),this.name="",this.type="Material",this.blending=ir,this.side=Ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=id,this.blendDst=sd,this.blendEquation=gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tx,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=nr,this.stencilZFail=nr,this.stencilZPass=nr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let n in e){let a=e[n];if(a===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let i=this[n];if(i===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(a):i&&i.isVector3&&a&&a.isVector3?i.copy(a):this[n]=a}}toJSON(e){let n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});let a={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.color&&this.color.isColor&&(a.color=this.color.getHex()),this.roughness!==void 0&&(a.roughness=this.roughness),this.metalness!==void 0&&(a.metalness=this.metalness),this.sheen!==void 0&&(a.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(a.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(a.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(a.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(a.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(a.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(a.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(a.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(a.shininess=this.shininess),this.clearcoat!==void 0&&(a.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(a.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(a.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(a.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(a.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,a.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(a.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(a.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(a.dispersion=this.dispersion),this.iridescence!==void 0&&(a.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(a.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(a.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(a.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(a.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(a.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(a.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(a.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(a.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(a.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(a.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(a.lightMap=this.lightMap.toJSON(e).uuid,a.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(a.aoMap=this.aoMap.toJSON(e).uuid,a.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(a.bumpMap=this.bumpMap.toJSON(e).uuid,a.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(a.normalMap=this.normalMap.toJSON(e).uuid,a.normalMapType=this.normalMapType,a.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(a.displacementMap=this.displacementMap.toJSON(e).uuid,a.displacementScale=this.displacementScale,a.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(a.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(a.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(a.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(a.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(a.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(a.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(a.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(a.combine=this.combine)),this.envMapRotation!==void 0&&(a.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(a.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(a.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(a.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(a.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(a.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(a.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(a.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(a.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(a.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(a.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(a.size=this.size),this.shadowSide!==null&&(a.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(a.sizeAttenuation=this.sizeAttenuation),this.blending!==ir&&(a.blending=this.blending),this.side!==Ai&&(a.side=this.side),this.vertexColors===!0&&(a.vertexColors=!0),this.opacity<1&&(a.opacity=this.opacity),this.transparent===!0&&(a.transparent=!0),this.blendSrc!==id&&(a.blendSrc=this.blendSrc),this.blendDst!==sd&&(a.blendDst=this.blendDst),this.blendEquation!==gs&&(a.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(a.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(a.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(a.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(a.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(a.blendAlpha=this.blendAlpha),this.depthFunc!==sr&&(a.depthFunc=this.depthFunc),this.depthTest===!1&&(a.depthTest=this.depthTest),this.depthWrite===!1&&(a.depthWrite=this.depthWrite),this.colorWrite===!1&&(a.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(a.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==tx&&(a.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(a.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(a.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==nr&&(a.stencilFail=this.stencilFail),this.stencilZFail!==nr&&(a.stencilZFail=this.stencilZFail),this.stencilZPass!==nr&&(a.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(a.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(a.rotation=this.rotation),this.polygonOffset===!0&&(a.polygonOffset=!0),this.polygonOffsetFactor!==0&&(a.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(a.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(a.linewidth=this.linewidth),this.dashSize!==void 0&&(a.dashSize=this.dashSize),this.gapSize!==void 0&&(a.gapSize=this.gapSize),this.scale!==void 0&&(a.scale=this.scale),this.dithering===!0&&(a.dithering=!0),this.alphaTest>0&&(a.alphaTest=this.alphaTest),this.alphaHash===!0&&(a.alphaHash=!0),this.alphaToCoverage===!0&&(a.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(a.premultipliedAlpha=!0),this.forceSinglePass===!0&&(a.forceSinglePass=!0),this.wireframe===!0&&(a.wireframe=!0),this.wireframeLinewidth>1&&(a.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(a.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(a.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(a.flatShading=!0),this.visible===!1&&(a.visible=!1),this.toneMapped===!1&&(a.toneMapped=!1),this.fog===!1&&(a.fog=!1),Object.keys(this.userData).length>0&&(a.userData=this.userData);function i(s){let r=[];for(let o in s){let l=s[o];delete l.metadata,r.push(l)}return r}if(n){let s=i(e.textures),r=i(e.images);s.length>0&&(a.textures=s),r.length>0&&(a.images=r)}return a}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let n=e.clippingPlanes,a=null;if(n!==null){let i=n.length;a=new Array(i);for(let s=0;s!==i;++s)a[s]=n[s].clone()}return this.clippingPlanes=a,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},cu=class extends _s{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ua,this.combine=fx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Vt=new B,Yf=new Pe,CE=0,An=class{constructor(e,n,a=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:CE++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=a,this.usage=nx,this.updateRanges=[],this.gpuType=ti,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,a){e*=this.itemSize,a*=n.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=n.array[a+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,a=this.count;n<a;n++)Yf.fromBufferAttribute(this,n),Yf.applyMatrix3(e),this.setXY(n,Yf.x,Yf.y);else if(this.itemSize===3)for(let n=0,a=this.count;n<a;n++)Vt.fromBufferAttribute(this,n),Vt.applyMatrix3(e),this.setXYZ(n,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let n=0,a=this.count;n<a;n++)Vt.fromBufferAttribute(this,n),Vt.applyMatrix4(e),this.setXYZ(n,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let n=0,a=this.count;n<a;n++)Vt.fromBufferAttribute(this,n),Vt.applyNormalMatrix(e),this.setXYZ(n,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let n=0,a=this.count;n<a;n++)Vt.fromBufferAttribute(this,n),Vt.transformDirection(e),this.setXYZ(n,Vt.x,Vt.y,Vt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let a=this.array[e*this.itemSize+n];return this.normalized&&(a=Lo(a,this.array)),a}setComponent(e,n,a){return this.normalized&&(a=Cn(a,this.array)),this.array[e*this.itemSize+n]=a,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=Lo(n,this.array)),n}setX(e,n){return this.normalized&&(n=Cn(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=Lo(n,this.array)),n}setY(e,n){return this.normalized&&(n=Cn(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=Lo(n,this.array)),n}setZ(e,n){return this.normalized&&(n=Cn(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=Lo(n,this.array)),n}setW(e,n){return this.normalized&&(n=Cn(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,a){return e*=this.itemSize,this.normalized&&(n=Cn(n,this.array),a=Cn(a,this.array)),this.array[e+0]=n,this.array[e+1]=a,this}setXYZ(e,n,a,i){return e*=this.itemSize,this.normalized&&(n=Cn(n,this.array),a=Cn(a,this.array),i=Cn(i,this.array)),this.array[e+0]=n,this.array[e+1]=a,this.array[e+2]=i,this}setXYZW(e,n,a,i,s){return e*=this.itemSize,this.normalized&&(n=Cn(n,this.array),a=Cn(a,this.array),i=Cn(i,this.array),s=Cn(s,this.array)),this.array[e+0]=n,this.array[e+1]=a,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==nx&&(e.usage=this.usage),e}};var fu=class extends An{constructor(e,n,a){super(new Uint16Array(e),n,a)}};var du=class extends An{constructor(e,n,a){super(new Uint32Array(e),n,a)}};var _a=class extends An{constructor(e,n,a){super(new Float32Array(e),n,a)}},AE=0,ga=new Ft,Zg=new xn,Co=new B,jn=new xs,tu=new xs,en=new B,$a=class t extends Qa{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:AE++}),this.uuid=qo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Cx(e)?du:fu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,a=0){this.groups.push({start:e,count:n,materialIndex:a})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);let a=this.attributes.normal;if(a!==void 0){let s=new Fe().getNormalMatrix(e);a.applyNormalMatrix(s),a.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ga.makeRotationFromQuaternion(e),this.applyMatrix4(ga),this}rotateX(e){return ga.makeRotationX(e),this.applyMatrix4(ga),this}rotateY(e){return ga.makeRotationY(e),this.applyMatrix4(ga),this}rotateZ(e){return ga.makeRotationZ(e),this.applyMatrix4(ga),this}translate(e,n,a){return ga.makeTranslation(e,n,a),this.applyMatrix4(ga),this}scale(e,n,a){return ga.makeScale(e,n,a),this.applyMatrix4(ga),this}lookAt(e){return Zg.lookAt(e),Zg.updateMatrix(),this.applyMatrix4(Zg.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Co).negate(),this.translate(Co.x,Co.y,Co.z),this}setFromPoints(e){let n=this.getAttribute("position");if(n===void 0){let a=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];a.push(r.x,r.y,r.z||0)}this.setAttribute("position",new _a(a,3))}else{let a=Math.min(e.length,n.count);for(let i=0;i<a;i++){let s=e[i];n.setXYZ(i,s.x,s.y,s.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xs);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let a=0,i=n.length;a<i;a++){let s=n[a];jn.setFromBufferAttribute(s),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,jn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Oo);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let a=this.boundingSphere.center;if(jn.setFromBufferAttribute(e),n)for(let s=0,r=n.length;s<r;s++){let o=n[s];tu.setFromBufferAttribute(o),this.morphTargetsRelative?(en.addVectors(jn.min,tu.min),jn.expandByPoint(en),en.addVectors(jn.max,tu.max),jn.expandByPoint(en)):(jn.expandByPoint(tu.min),jn.expandByPoint(tu.max))}jn.getCenter(a);let i=0;for(let s=0,r=e.count;s<r;s++)en.fromBufferAttribute(e,s),i=Math.max(i,a.distanceToSquared(en));if(n)for(let s=0,r=n.length;s<r;s++){let o=n[s],l=this.morphTargetsRelative;for(let u=0,d=o.count;u<d;u++)en.fromBufferAttribute(o,u),l&&(Co.fromBufferAttribute(e,u),en.add(Co)),i=Math.max(i,a.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let a=n.position,i=n.normal,s=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new An(new Float32Array(4*a.count),4));let r=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<a.count;I++)o[I]=new B,l[I]=new B;let u=new B,d=new B,p=new B,f=new Pe,h=new Pe,x=new Pe,v=new B,m=new B;function c(I,T,M){u.fromBufferAttribute(a,I),d.fromBufferAttribute(a,T),p.fromBufferAttribute(a,M),f.fromBufferAttribute(s,I),h.fromBufferAttribute(s,T),x.fromBufferAttribute(s,M),d.sub(u),p.sub(u),h.sub(f),x.sub(f);let R=1/(h.x*x.y-x.x*h.y);isFinite(R)&&(v.copy(d).multiplyScalar(x.y).addScaledVector(p,-h.y).multiplyScalar(R),m.copy(p).multiplyScalar(h.x).addScaledVector(d,-x.x).multiplyScalar(R),o[I].add(v),o[T].add(v),o[M].add(v),l[I].add(m),l[T].add(m),l[M].add(m))}let g=this.groups;g.length===0&&(g=[{start:0,count:e.count}]);for(let I=0,T=g.length;I<T;++I){let M=g[I],R=M.start,z=M.count;for(let q=R,Z=R+z;q<Z;q+=3)c(e.getX(q+0),e.getX(q+1),e.getX(q+2))}let _=new B,y=new B,C=new B,L=new B;function E(I){C.fromBufferAttribute(i,I),L.copy(C);let T=o[I];_.copy(T),_.sub(C.multiplyScalar(C.dot(T))).normalize(),y.crossVectors(L,T);let R=y.dot(l[I])<0?-1:1;r.setXYZW(I,_.x,_.y,_.z,R)}for(let I=0,T=g.length;I<T;++I){let M=g[I],R=M.start,z=M.count;for(let q=R,Z=R+z;q<Z;q+=3)E(e.getX(q+0)),E(e.getX(q+1)),E(e.getX(q+2))}}computeVertexNormals(){let e=this.index,n=this.getAttribute("position");if(n!==void 0){let a=this.getAttribute("normal");if(a===void 0)a=new An(new Float32Array(n.count*3),3),this.setAttribute("normal",a);else for(let f=0,h=a.count;f<h;f++)a.setXYZ(f,0,0,0);let i=new B,s=new B,r=new B,o=new B,l=new B,u=new B,d=new B,p=new B;if(e)for(let f=0,h=e.count;f<h;f+=3){let x=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(n,x),s.fromBufferAttribute(n,v),r.fromBufferAttribute(n,m),d.subVectors(r,s),p.subVectors(i,s),d.cross(p),o.fromBufferAttribute(a,x),l.fromBufferAttribute(a,v),u.fromBufferAttribute(a,m),o.add(d),l.add(d),u.add(d),a.setXYZ(x,o.x,o.y,o.z),a.setXYZ(v,l.x,l.y,l.z),a.setXYZ(m,u.x,u.y,u.z)}else for(let f=0,h=n.count;f<h;f+=3)i.fromBufferAttribute(n,f+0),s.fromBufferAttribute(n,f+1),r.fromBufferAttribute(n,f+2),d.subVectors(r,s),p.subVectors(i,s),d.cross(p),a.setXYZ(f+0,d.x,d.y,d.z),a.setXYZ(f+1,d.x,d.y,d.z),a.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),a.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let n=0,a=e.count;n<a;n++)en.fromBufferAttribute(e,n),en.normalize(),e.setXYZ(n,en.x,en.y,en.z)}toNonIndexed(){function e(o,l){let u=o.array,d=o.itemSize,p=o.normalized,f=new u.constructor(l.length*d),h=0,x=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?h=l[v]*o.data.stride+o.offset:h=l[v]*d;for(let c=0;c<d;c++)f[x++]=u[h++]}return new An(f,d,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new t,a=this.index.array,i=this.attributes;for(let o in i){let l=i[o],u=e(l,a);n.setAttribute(o,u)}let s=this.morphAttributes;for(let o in s){let l=[],u=s[o];for(let d=0,p=u.length;d<p;d++){let f=u[d],h=e(f,a);l.push(h)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let u=r[o];n.addGroup(u.start,u.count,u.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};let n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let a=this.attributes;for(let l in a){let u=a[l];e.data.attributes[l]=u.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],d=[];for(let p=0,f=u.length;p<f;p++){let h=u[p];d.push(h.toJSON(e.data))}d.length>0&&(i[l]=d,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=e.name;let a=e.index;a!==null&&this.setIndex(a.clone());let i=e.attributes;for(let u in i){let d=i[u];this.setAttribute(u,d.clone(n))}let s=e.morphAttributes;for(let u in s){let d=[],p=s[u];for(let f=0,h=p.length;f<h;f++)d.push(p[f].clone(n));this.morphAttributes[u]=d}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let u=0,d=r.length;u<d;u++){let p=r[u];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},OM=new Ft,er=new No,Zf=new Oo,NM=new B,Kf=new B,Jf=new B,Qf=new B,Kg=new B,jf=new B,BM=new B,$f=new B,En=class extends xn{constructor(e=new $a,n=new cu){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,a=Object.keys(n);if(a.length>0){let i=n[a[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,n){let a=this.geometry,i=a.attributes.position,s=a.morphAttributes.position,r=a.morphTargetsRelative;n.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){jf.set(0,0,0);for(let l=0,u=s.length;l<u;l++){let d=o[l],p=s[l];d!==0&&(Kg.fromBufferAttribute(p,e),r?jf.addScaledVector(Kg,d):jf.addScaledVector(Kg.sub(n),d))}n.add(jf)}return n}raycast(e,n){let a=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(a.boundingSphere===null&&a.computeBoundingSphere(),Zf.copy(a.boundingSphere),Zf.applyMatrix4(s),er.copy(e.ray).recast(e.near),!(Zf.containsPoint(er.origin)===!1&&(er.intersectSphere(Zf,NM)===null||er.origin.distanceToSquared(NM)>(e.far-e.near)**2))&&(OM.copy(s).invert(),er.copy(e.ray).applyMatrix4(OM),!(a.boundingBox!==null&&er.intersectsBox(a.boundingBox)===!1)&&this._computeIntersections(e,n,er)))}_computeIntersections(e,n,a){let i,s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,u=s.attributes.uv,d=s.attributes.uv1,p=s.attributes.normal,f=s.groups,h=s.drawRange;if(o!==null)if(Array.isArray(r))for(let x=0,v=f.length;x<v;x++){let m=f[x],c=r[m.materialIndex],g=Math.max(m.start,h.start),_=Math.min(o.count,Math.min(m.start+m.count,h.start+h.count));for(let y=g,C=_;y<C;y+=3){let L=o.getX(y),E=o.getX(y+1),I=o.getX(y+2);i=ed(this,c,e,a,u,d,p,L,E,I),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,n.push(i))}}else{let x=Math.max(0,h.start),v=Math.min(o.count,h.start+h.count);for(let m=x,c=v;m<c;m+=3){let g=o.getX(m),_=o.getX(m+1),y=o.getX(m+2);i=ed(this,r,e,a,u,d,p,g,_,y),i&&(i.faceIndex=Math.floor(m/3),n.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let x=0,v=f.length;x<v;x++){let m=f[x],c=r[m.materialIndex],g=Math.max(m.start,h.start),_=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let y=g,C=_;y<C;y+=3){let L=y,E=y+1,I=y+2;i=ed(this,c,e,a,u,d,p,L,E,I),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,n.push(i))}}else{let x=Math.max(0,h.start),v=Math.min(l.count,h.start+h.count);for(let m=x,c=v;m<c;m+=3){let g=m,_=m+1,y=m+2;i=ed(this,r,e,a,u,d,p,g,_,y),i&&(i.faceIndex=Math.floor(m/3),n.push(i))}}}};function EE(t,e,n,a,i,s,r,o){let l;if(e.side===un?l=a.intersectTriangle(r,s,i,!0,o):l=a.intersectTriangle(i,s,r,e.side===Ai,o),l===null)return null;$f.copy(o),$f.applyMatrix4(t.matrixWorld);let u=n.ray.origin.distanceTo($f);return u<n.near||u>n.far?null:{distance:u,point:$f.clone(),object:t}}function ed(t,e,n,a,i,s,r,o,l,u){t.getVertexPosition(o,Kf),t.getVertexPosition(l,Jf),t.getVertexPosition(u,Qf);let d=EE(t,e,n,a,Kf,Jf,Qf,BM);if(d){let p=new B;ps.getBarycoord(BM,Kf,Jf,Qf,p),i&&(d.uv=ps.getInterpolatedAttribute(i,o,l,u,p,new Pe)),s&&(d.uv1=ps.getInterpolatedAttribute(s,o,l,u,p,new Pe)),r&&(d.normal=ps.getInterpolatedAttribute(r,o,l,u,p,new B),d.normal.dot(a.direction)>0&&d.normal.multiplyScalar(-1));let f={a:o,b:l,c:u,normal:new B,materialIndex:0};ps.getNormal(Kf,Jf,Qf,f.normal),d.face=f,d.barycoord=p}return d}var ys=class t extends $a{constructor(e=1,n=1,a=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:a,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let l=[],u=[],d=[],p=[],f=0,h=0;x("z","y","x",-1,-1,a,n,e,r,s,0),x("z","y","x",1,-1,a,n,-e,r,s,1),x("x","z","y",1,1,e,a,n,i,r,2),x("x","z","y",1,-1,e,a,-n,i,r,3),x("x","y","z",1,-1,e,n,a,i,s,4),x("x","y","z",-1,-1,e,n,-a,i,s,5),this.setIndex(l),this.setAttribute("position",new _a(u,3)),this.setAttribute("normal",new _a(d,3)),this.setAttribute("uv",new _a(p,2));function x(v,m,c,g,_,y,C,L,E,I,T){let M=y/E,R=C/I,z=y/2,q=C/2,Z=L/2,U=E+1,V=I+1,ee=0,G=0,oe=new B;for(let fe=0;fe<V;fe++){let Te=fe*R-q;for(let qe=0;qe<U;qe++){let gt=qe*M-z;oe[v]=gt*g,oe[m]=Te*_,oe[c]=Z,u.push(oe.x,oe.y,oe.z),oe[v]=0,oe[m]=0,oe[c]=L>0?1:-1,d.push(oe.x,oe.y,oe.z),p.push(qe/E),p.push(1-fe/I),ee+=1}}for(let fe=0;fe<I;fe++)for(let Te=0;Te<E;Te++){let qe=f+Te+U*fe,gt=f+Te+U*(fe+1),Tt=f+(Te+1)+U*(fe+1),nt=f+(Te+1)+U*fe;l.push(qe,gt,nt),l.push(gt,Tt,nt),G+=6}o.addGroup(h,G,T),h+=G,f+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function cr(t){let e={};for(let n in t){e[n]={};for(let a in t[n]){let i=t[n][a];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][a]=null):e[n][a]=i.clone():Array.isArray(i)?e[n][a]=i.slice():e[n][a]=i}}return e}function _n(t){let e={};for(let n=0;n<t.length;n++){let a=cr(t[n]);for(let i in a)e[i]=a[i]}return e}function LE(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Ax(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}var Db={clone:cr,merge:_n},wE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,IE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ta=class extends _s{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wE,this.fragmentShader=IE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cr(e.uniforms),this.uniformsGroups=LE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?n.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?n.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?n.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?n.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?n.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?n.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?n.uniforms[i]={type:"m4",value:r.toArray()}:n.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let a={};for(let i in this.extensions)this.extensions[i]===!0&&(a[i]=!0);return Object.keys(a).length>0&&(n.extensions=a),n}},hu=class extends xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ft,this.projectionMatrix=new Ft,this.projectionMatrixInverse=new Ft,this.coordinateSystem=Da,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},hs=new B,FM=new Pe,zM=new Pe,gn=class extends hu{constructor(e=50,n=1,a=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=a,this.far=i,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let n=.5*this.getFilmHeight()/e;this.fov=Ro*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(nu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ro*2*Math.atan(Math.tan(nu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,a){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hs.x,hs.y).multiplyScalar(-e/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(hs.x,hs.y).multiplyScalar(-e/hs.z)}getViewSize(e,n){return this.getViewBounds(e,FM,zM),n.subVectors(zM,FM)}setViewOffset(e,n,a,i,s,r){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=a,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,n=e*Math.tan(nu*.5*this.fov)/this.zoom,a=2*n,i=this.aspect*a,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,u=r.fullHeight;s+=r.offsetX*i/l,n-=r.offsetY*a/u,i*=r.width/l,a*=r.height/u}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,n,n-a,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},Ao=-90,Eo=1,fd=class extends xn{constructor(e,n,a){super(),this.type="CubeCamera",this.renderTarget=a,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new gn(Ao,Eo,e,n);i.layers=this.layers,this.add(i);let s=new gn(Ao,Eo,e,n);s.layers=this.layers,this.add(s);let r=new gn(Ao,Eo,e,n);r.layers=this.layers,this.add(r);let o=new gn(Ao,Eo,e,n);o.layers=this.layers,this.add(o);let l=new gn(Ao,Eo,e,n);l.layers=this.layers,this.add(l);let u=new gn(Ao,Eo,e,n);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,n=this.children.concat(),[a,i,s,r,o,l]=n;for(let u of n)this.remove(u);if(e===Da)a.up.set(0,1,0),a.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ru)a.up.set(0,-1,0),a.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of n)this.add(u),u.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:a,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,r,o,l,u,d]=this.children,p=e.getRenderTarget(),f=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let v=a.texture.generateMipmaps;a.texture.generateMipmaps=!1,e.setRenderTarget(a,0,i),e.render(n,s),e.setRenderTarget(a,1,i),e.render(n,r),e.setRenderTarget(a,2,i),e.render(n,o),e.setRenderTarget(a,3,i),e.render(n,l),e.setRenderTarget(a,4,i),e.render(n,u),a.texture.generateMipmaps=v,e.setRenderTarget(a,5,i),e.render(n,d),e.setRenderTarget(p,f,h),e.xr.enabled=x,a.texture.needsPMREMUpdate=!0}},pu=class extends ea{constructor(e=[],n=lr,a,i,s,r,o,l,u,d){super(e,n,a,i,s,r,o,l,u,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},dd=class extends ja{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;let a={width:e,height:e,depth:1},i=[a,a,a,a,a,a];this.texture=new pu(i),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let a={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new ys(5,5,5),s=new ta({name:"CubemapFromEquirect",uniforms:cr(a.uniforms),vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,side:un,blending:Ei});s.uniforms.tEquirect.value=n;let r=new En(i,s),o=n.minFilter;return n.minFilter===bs&&(n.minFilter=Nn),new fd(1,10,this).update(e,r),n.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,n=!0,a=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(n,a,i);e.setRenderTarget(s)}},ar=class extends xn{constructor(){super(),this.isGroup=!0,this.type="Group"}},RE={type:"move"},Bo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ar,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ar,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ar,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let n=this._hand;if(n)for(let a of e.hand.values())this._getHandJoint(n,a)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,a){let i=null,s=null,r=null,o=this._targetRay,l=this._grip,u=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(u&&e.hand){r=!0;for(let v of e.hand.values()){let m=n.getJointPose(v,a),c=this._getHandJoint(u,v);m!==null&&(c.matrix.fromArray(m.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,c.jointRadius=m.radius),c.visible=m!==null}let d=u.joints["index-finger-tip"],p=u.joints["thumb-tip"],f=d.position.distanceTo(p.position),h=.02,x=.005;u.inputState.pinching&&f>h+x?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&f<=h-x&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,a),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=n.getPose(e.targetRaySpace,a),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(RE)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=r!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){let a=new ar;a.matrixAutoUpdate=!1,a.visible=!1,e.joints[n.jointName]=a,e.add(a)}return e.joints[n.jointName]}};var mu=class extends xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ua,this.environmentIntensity=1,this.environmentRotation=new Ua,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}};var Jg=new B,DE=new B,UE=new Fe,xa=class{constructor(e=new B(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,a,i){return this.normal.set(e,n,a),this.constant=i,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,a){let i=Jg.subVectors(a,n).cross(DE.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){let a=e.delta(Jg),i=this.normal.dot(a);if(i===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:n.copy(e.start).addScaledVector(a,s)}intersectsLine(e){let n=this.distanceToPoint(e.start),a=this.distanceToPoint(e.end);return n<0&&a>0||a<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){let a=n||UE.getNormalMatrix(e),i=this.coplanarPoint(Jg).applyMatrix4(e),s=this.normal.applyMatrix3(a).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},tr=new Oo,PE=new Pe(.5,.5),td=new B,Fo=class{constructor(e=new xa,n=new xa,a=new xa,i=new xa,s=new xa,r=new xa){this.planes=[e,n,a,i,s,r]}set(e,n,a,i,s,r){let o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(a),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(e){let n=this.planes;for(let a=0;a<6;a++)n[a].copy(e.planes[a]);return this}setFromProjectionMatrix(e,n=Da,a=!1){let i=this.planes,s=e.elements,r=s[0],o=s[1],l=s[2],u=s[3],d=s[4],p=s[5],f=s[6],h=s[7],x=s[8],v=s[9],m=s[10],c=s[11],g=s[12],_=s[13],y=s[14],C=s[15];if(i[0].setComponents(u-r,h-d,c-x,C-g).normalize(),i[1].setComponents(u+r,h+d,c+x,C+g).normalize(),i[2].setComponents(u+o,h+p,c+v,C+_).normalize(),i[3].setComponents(u-o,h-p,c-v,C-_).normalize(),a)i[4].setComponents(l,f,m,y).normalize(),i[5].setComponents(u-l,h-f,c-m,C-y).normalize();else if(i[4].setComponents(u-l,h-f,c-m,C-y).normalize(),n===Da)i[5].setComponents(u+l,h+f,c+m,C+y).normalize();else if(n===ru)i[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),tr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),tr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(tr)}intersectsSprite(e){tr.center.set(0,0,0);let n=PE.distanceTo(e.center);return tr.radius=.7071067811865476+n,tr.applyMatrix4(e.matrixWorld),this.intersectsSphere(tr)}intersectsSphere(e){let n=this.planes,a=e.center,i=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(a)<i)return!1;return!0}intersectsBox(e){let n=this.planes;for(let a=0;a<6;a++){let i=n[a];if(td.x=i.normal.x>0?e.max.x:e.min.x,td.y=i.normal.y>0?e.max.y:e.min.y,td.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(td)<0)return!1}return!0}containsPoint(e){let n=this.planes;for(let a=0;a<6;a++)if(n[a].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var gu=class extends ea{constructor(e,n,a=Ts,i,s,r,o=ya,l=ya,u,d=Io,p=1){if(d!==Io&&d!==Go)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:n,depth:p};super(f,i,s,r,o,l,d,a,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Uo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},xu=class extends ea{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var _u=class t extends $a{constructor(e=1,n=1,a=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:a,heightSegments:i};let s=e/2,r=n/2,o=Math.floor(a),l=Math.floor(i),u=o+1,d=l+1,p=e/o,f=n/l,h=[],x=[],v=[],m=[];for(let c=0;c<d;c++){let g=c*f-r;for(let _=0;_<u;_++){let y=_*p-s;x.push(y,-g,0),v.push(0,0,1),m.push(_/o),m.push(1-c/l)}}for(let c=0;c<l;c++)for(let g=0;g<o;g++){let _=g+u*c,y=g+u*(c+1),C=g+1+u*(c+1),L=g+1+u*c;h.push(_,y,L),h.push(y,C,L)}this.setIndex(h),this.setAttribute("position",new _a(x,3)),this.setAttribute("normal",new _a(v,3)),this.setAttribute("uv",new _a(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}};var yu=class extends _s{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vx,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ua,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var hd=class extends _s{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yb,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},pd=class extends _s{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function nd(t,e){return!t||t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function OE(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}var or=class{constructor(e,n,a,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new n.constructor(a),this.sampleValues=n,this.valueSize=a,this.settings=null,this.DefaultSettings_={}}evaluate(e){let n=this.parameterPositions,a=this._cachedIndex,i=n[a],s=n[a-1];e:{t:{let r;n:{a:if(!(e<i)){for(let o=a+2;;){if(i===void 0){if(e<s)break a;return a=n.length,this._cachedIndex=a,this.copySampleValue_(a-1)}if(a===o)break;if(s=i,i=n[++a],e<i)break t}r=n.length;break n}if(!(e>=s)){let o=n[1];e<o&&(a=2,s=o);for(let l=a-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===l)break;if(i=s,s=n[--a-1],e>=s)break t}r=a,a=0;break n}break e}for(;a<r;){let o=a+r>>>1;e<n[o]?r=o:a=o+1}if(i=n[a],s=n[a-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return a=n.length,this._cachedIndex=a,this.copySampleValue_(a-1)}this._cachedIndex=a,this.intervalChanged_(a,s,i)}return this.interpolate_(a,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let n=this.resultBuffer,a=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)n[r]=a[s+r];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},md=class extends or{constructor(e,n,a,i){super(e,n,a,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jg,endingEnd:jg}}intervalChanged_(e,n,a){let i=this.parameterPositions,s=e-2,r=e+1,o=i[s],l=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case $g:s=e,o=2*n-a;break;case ex:s=i.length-2,o=n+i[s]-i[s+1];break;default:s=e,o=a}if(l===void 0)switch(this.getSettings_().endingEnd){case $g:r=e,l=2*a-n;break;case ex:r=1,l=a+i[1]-i[0];break;default:r=e-1,l=n}let u=(a-n)*.5,d=this.valueSize;this._weightPrev=u/(n-o),this._weightNext=u/(l-a),this._offsetPrev=s*d,this._offsetNext=r*d}interpolate_(e,n,a,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,d=this._offsetPrev,p=this._offsetNext,f=this._weightPrev,h=this._weightNext,x=(a-n)/(i-n),v=x*x,m=v*x,c=-f*m+2*f*v-f*x,g=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*x+1,_=(-1-h)*m+(1.5+h)*v+.5*x,y=h*m-h*v;for(let C=0;C!==o;++C)s[C]=c*r[d+C]+g*r[u+C]+_*r[l+C]+y*r[p+C];return s}},gd=class extends or{constructor(e,n,a,i){super(e,n,a,i)}interpolate_(e,n,a,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,d=(a-n)/(i-n),p=1-d;for(let f=0;f!==o;++f)s[f]=r[u+f]*p+r[l+f]*d;return s}},xd=class extends or{constructor(e,n,a,i){super(e,n,a,i)}interpolate_(e){return this.copySampleValue_(e-1)}},na=class{constructor(e,n,a,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=nd(n,this.TimeBufferType),this.values=nd(a,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let n=e.constructor,a;if(n.toJSON!==this.toJSON)a=n.toJSON(e);else{a={name:e.name,times:nd(e.times,Array),values:nd(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(a.interpolation=i)}return a.type=e.ValueTypeName,a}InterpolantFactoryMethodDiscrete(e){return new xd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new gd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new md(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let n;switch(e){case iu:n=this.InterpolantFactoryMethodDiscrete;break;case ld:n=this.InterpolantFactoryMethodLinear;break;case ad:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let a="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(a);return console.warn("THREE.KeyframeTrack:",a),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return iu;case this.InterpolantFactoryMethodLinear:return ld;case this.InterpolantFactoryMethodSmooth:return ad}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let n=this.times;for(let a=0,i=n.length;a!==i;++a)n[a]+=e}return this}scale(e){if(e!==1){let n=this.times;for(let a=0,i=n.length;a!==i;++a)n[a]*=e}return this}trim(e,n){let a=this.times,i=a.length,s=0,r=i-1;for(;s!==i&&a[s]<e;)++s;for(;r!==-1&&a[r]>n;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let o=this.getValueSize();this.times=a.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let e=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let a=this.times,i=this.values,s=a.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==s;o++){let l=a[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(i!==void 0&&OE(i))for(let o=0,l=i.length;o!==l;++o){let u=i[o];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),n=this.values.slice(),a=this.getValueSize(),i=this.getInterpolation()===ad,s=e.length-1,r=1;for(let o=1;o<s;++o){let l=!1,u=e[o],d=e[o+1];if(u!==d&&(o!==1||u!==e[0]))if(i)l=!0;else{let p=o*a,f=p-a,h=p+a;for(let x=0;x!==a;++x){let v=n[p+x];if(v!==n[f+x]||v!==n[h+x]){l=!0;break}}}if(l){if(o!==r){e[r]=e[o];let p=o*a,f=r*a;for(let h=0;h!==a;++h)n[f+h]=n[p+h]}++r}}if(s>0){e[r]=e[s];for(let o=s*a,l=r*a,u=0;u!==a;++u)n[l+u]=n[o+u];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=n.slice(0,r*a)):(this.times=e,this.values=n),this}clone(){let e=this.times.slice(),n=this.values.slice(),a=this.constructor,i=new a(this.name,e,n);return i.createInterpolant=this.createInterpolant,i}};na.prototype.ValueTypeName="";na.prototype.TimeBufferType=Float32Array;na.prototype.ValueBufferType=Float32Array;na.prototype.DefaultInterpolation=ld;var vs=class extends na{constructor(e,n,a){super(e,n,a)}};vs.prototype.ValueTypeName="bool";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=iu;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var _d=class extends na{constructor(e,n,a,i){super(e,n,a,i)}};_d.prototype.ValueTypeName="color";var yd=class extends na{constructor(e,n,a,i){super(e,n,a,i)}};yd.prototype.ValueTypeName="number";var vd=class extends or{constructor(e,n,a,i){super(e,n,a,i)}interpolate_(e,n,a,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(a-n)/(i-n),u=e*o;for(let d=u+o;u!==d;u+=4)va.slerpFlat(s,0,r,u-o,r,u,l);return s}},vu=class extends na{constructor(e,n,a,i){super(e,n,a,i)}InterpolantFactoryMethodLinear(e){return new vd(this.times,this.values,this.getValueSize(),e)}};vu.prototype.ValueTypeName="quaternion";vu.prototype.InterpolantFactoryMethodSmooth=void 0;var Ss=class extends na{constructor(e,n,a){super(e,n,a)}};Ss.prototype.ValueTypeName="string";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=iu;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Sd=class extends na{constructor(e,n,a,i){super(e,n,a,i)}};Sd.prototype.ValueTypeName="vector";var Md=class{constructor(e,n,a){let i=this,s=!1,r=0,o=0,l,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=a,this.abortController=new AbortController,this.itemStart=function(d){o++,s===!1&&i.onStart!==void 0&&i.onStart(d,r,o),s=!0},this.itemEnd=function(d){r++,i.onProgress!==void 0&&i.onProgress(d,r,o),r===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(d){i.onError!==void 0&&i.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,p){return u.push(d,p),this},this.removeHandler=function(d){let p=u.indexOf(d);return p!==-1&&u.splice(p,2),this},this.getHandler=function(d){for(let p=0,f=u.length;p<f;p+=2){let h=u[p],x=u[p+1];if(h.global&&(h.lastIndex=0),h.test(d))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ub=new Md,bd=class{constructor(e){this.manager=e!==void 0?e:Ub,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,n){let a=this;return new Promise(function(i,s){a.load(e,i,n,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};bd.DEFAULT_MATERIAL_NAME="__DEFAULT";var Su=class extends xn{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=n}dispose(){}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}},Mu=class extends Su{constructor(e,n,a){super(e,a),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}},Qg=new Ft,HM=new B,kM=new B,ax=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pe(512,512),this.mapType=aa,this.map=null,this.mapPass=null,this.matrix=new Ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fo,this._frameExtents=new Pe(1,1),this._viewportCount=1,this._viewports=[new Dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let n=this.camera,a=this.matrix;HM.setFromMatrixPosition(e.matrixWorld),n.position.copy(HM),kM.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(kM),n.updateMatrixWorld(),Qg.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qg,n.coordinateSystem,n.reversedDepth),n.reversedDepth?a.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):a.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),a.multiply(Qg)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var bu=class extends hu{constructor(e=-1,n=1,a=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=a,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,a,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=a,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),a=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=a-e,r=a+e,o=i+n,l=i-n;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,r=s+u*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},ix=class extends ax{constructor(){super(new bu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Tu=class extends Su{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.target=new xn,this.shadow=new ix}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Td=class extends gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Ex="\\[\\]\\.:\\/",NE=new RegExp("["+Ex+"]","g"),Lx="[^"+Ex+"]",BE="[^"+Ex.replace("\\.","")+"]",FE=/((?:WC+[\/:])*)/.source.replace("WC",Lx),zE=/(WCOD+)?/.source.replace("WCOD",BE),HE=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lx),kE=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lx),VE=new RegExp("^"+FE+zE+HE+kE+"$"),GE=["material","materials","bones","map"],sx=class{constructor(e,n,a){let i=a||bt.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,i)}getValue(e,n){this.bind();let a=this._targetGroup.nCachedObjects_,i=this._bindings[a];i!==void 0&&i.getValue(e,n)}setValue(e,n){let a=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=a.length;i!==s;++i)a[i].setValue(e,n)}bind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,a=e.length;n!==a;++n)e[n].bind()}unbind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,a=e.length;n!==a;++n)e[n].unbind()}},bt=class t{constructor(e,n,a){this.path=n,this.parsedPath=a||t.parseTrackName(n),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,a){return e&&e.isAnimationObjectGroup?new t.Composite(e,n,a):new t(e,n,a)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(NE,"")}static parseTrackName(e){let n=VE.exec(e);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let a={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},i=a.nodeName&&a.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=a.nodeName.substring(i+1);GE.indexOf(s)!==-1&&(a.nodeName=a.nodeName.substring(0,i),a.objectName=s)}if(a.propertyName===null||a.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return a}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){let a=e.skeleton.getBoneByName(n);if(a!==void 0)return a}if(e.children){let a=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===n||o.uuid===n)return o;let l=a(o.children);if(l)return l}return null},i=a(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){let a=this.resolvedProperty;for(let i=0,s=a.length;i!==s;++i)e[n++]=a[i]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){let a=this.resolvedProperty;for(let i=0,s=a.length;i!==s;++i)a[i]=e[n++]}_setValue_array_setNeedsUpdate(e,n){let a=this.resolvedProperty;for(let i=0,s=a.length;i!==s;++i)a[i]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){let a=this.resolvedProperty;for(let i=0,s=a.length;i!==s;++i)a[i]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node,n=this.parsedPath,a=n.objectName,i=n.propertyName,s=n.propertyIndex;if(e||(e=t.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(a){let u=n.objectIndex;switch(a){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===u){u=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[a]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[a]}if(u!==void 0){if(e[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let r=e[i];if(r===void 0){let u=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=sx;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var K2=new Float32Array(1);var zo=class{constructor(e=1,n=0,a=0){this.radius=e,this.phi=n,this.theta=a}set(e,n,a){return this.radius=e,this.phi=n,this.theta=a,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ge(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,n,a){return this.radius=Math.sqrt(e*e+n*n+a*a),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,a),this.phi=Math.acos(Ge(n/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Cu=class extends Qa{constructor(e,n=null){super(),this.object=e,this.domElement=n,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function wx(t,e,n,a){let i=qE(a);switch(n){case xx:return t*e;case Lu:return t*e/i.components*i.byteLength;case Fd:return t*e/i.components*i.byteLength;case yx:return t*e*2/i.components*i.byteLength;case zd:return t*e*2/i.components*i.byteLength;case _x:return t*e*3/i.components*i.byteLength;case Ma:return t*e*4/i.components*i.byteLength;case Hd:return t*e*4/i.components*i.byteLength;case wu:case Iu:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Ru:case Du:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Vd:case qd:return Math.max(t,16)*Math.max(e,8)/4;case kd:case Gd:return Math.max(t,8)*Math.max(e,8)/2;case Xd:case Wd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Yd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Zd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Kd:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Jd:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Qd:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case jd:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case $d:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case eh:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case th:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case nh:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case ah:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case ih:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case sh:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case rh:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case oh:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case lh:case uh:case ch:return Math.ceil(t/4)*Math.ceil(e/4)*16;case fh:case dh:return Math.ceil(t/4)*Math.ceil(e/4)*8;case hh:case ph:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function qE(t){switch(t){case aa:case hx:return{byteLength:1,components:1};case Ho:case px:case ko:return{byteLength:2,components:1};case Nd:case Bd:return{byteLength:2,components:4};case Ts:case Od:case ti:return{byteLength:4,components:1};case mx:case gx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function aT(){let t=null,e=!1,n=null,a=null;function i(s,r){n(s,r),a=t.requestAnimationFrame(i)}return{start:function(){e!==!0&&n!==null&&(a=t.requestAnimationFrame(i),e=!0)},stop:function(){t.cancelAnimationFrame(a),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function WE(t){let e=new WeakMap;function n(o,l){let u=o.array,d=o.usage,p=u.byteLength,f=t.createBuffer();t.bindBuffer(l,f),t.bufferData(l,u,d),o.onUploadCallback();let h;if(u instanceof Float32Array)h=t.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)h=t.HALF_FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?h=t.HALF_FLOAT:h=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)h=t.SHORT;else if(u instanceof Uint32Array)h=t.UNSIGNED_INT;else if(u instanceof Int32Array)h=t.INT;else if(u instanceof Int8Array)h=t.BYTE;else if(u instanceof Uint8Array)h=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)h=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:h,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:p}}function a(o,l,u){let d=l.array,p=l.updateRanges;if(t.bindBuffer(u,o),p.length===0)t.bufferSubData(u,0,d);else{p.sort((h,x)=>h.start-x.start);let f=0;for(let h=1;h<p.length;h++){let x=p[f],v=p[h];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++f,p[f]=v)}p.length=f+1;for(let h=0,x=p.length;h<x;h++){let v=p[h];t.bufferSubData(u,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(t.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,n(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");a(u.buffer,o,l),u.version=o.version}}return{get:i,remove:s,update:r}}var YE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ZE=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,KE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,JE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,QE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$E=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,eL=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tL=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,nL=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,aL=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,iL=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sL=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,rL=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,oL=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,lL=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,uL=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cL=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fL=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dL=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hL=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,pL=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,mL=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,gL=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,xL=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,_L=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,yL=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vL=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,SL=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ML=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bL="gl_FragColor = linearToOutputTexel( gl_FragColor );",TL=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,CL=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,AL=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,EL=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,LL=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wL=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,IL=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,RL=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,DL=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,UL=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,PL=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,OL=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,NL=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,BL=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,FL=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,zL=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,HL=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kL=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,VL=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,GL=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qL=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,XL=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,WL=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,YL=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ZL=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,KL=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,JL=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,QL=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jL=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$L=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ew=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tw=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,nw=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,aw=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,iw=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sw=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rw=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ow=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lw=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,uw=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cw=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,fw=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,dw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pw=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,mw=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,gw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_w=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sw=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Mw=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Aw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ew=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lw=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,ww=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Iw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Rw=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Dw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Uw=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Pw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ow=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Nw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zw=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hw=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,kw=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Vw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Gw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,qw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Xw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ww=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yw=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kw=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jw=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,$w=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,eI=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,tI=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,nI=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,aI=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iI=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sI=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,rI=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,oI=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lI=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,uI=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cI=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,fI=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dI=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,hI=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,pI=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,mI=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gI=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,xI=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_I=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,yI=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vI=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,SI=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,MI=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,bI=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,TI=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,CI=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ke={alphahash_fragment:YE,alphahash_pars_fragment:ZE,alphamap_fragment:KE,alphamap_pars_fragment:JE,alphatest_fragment:QE,alphatest_pars_fragment:jE,aomap_fragment:$E,aomap_pars_fragment:eL,batching_pars_vertex:tL,batching_vertex:nL,begin_vertex:aL,beginnormal_vertex:iL,bsdfs:sL,iridescence_fragment:rL,bumpmap_pars_fragment:oL,clipping_planes_fragment:lL,clipping_planes_pars_fragment:uL,clipping_planes_pars_vertex:cL,clipping_planes_vertex:fL,color_fragment:dL,color_pars_fragment:hL,color_pars_vertex:pL,color_vertex:mL,common:gL,cube_uv_reflection_fragment:xL,defaultnormal_vertex:_L,displacementmap_pars_vertex:yL,displacementmap_vertex:vL,emissivemap_fragment:SL,emissivemap_pars_fragment:ML,colorspace_fragment:bL,colorspace_pars_fragment:TL,envmap_fragment:CL,envmap_common_pars_fragment:AL,envmap_pars_fragment:EL,envmap_pars_vertex:LL,envmap_physical_pars_fragment:zL,envmap_vertex:wL,fog_vertex:IL,fog_pars_vertex:RL,fog_fragment:DL,fog_pars_fragment:UL,gradientmap_pars_fragment:PL,lightmap_pars_fragment:OL,lights_lambert_fragment:NL,lights_lambert_pars_fragment:BL,lights_pars_begin:FL,lights_toon_fragment:HL,lights_toon_pars_fragment:kL,lights_phong_fragment:VL,lights_phong_pars_fragment:GL,lights_physical_fragment:qL,lights_physical_pars_fragment:XL,lights_fragment_begin:WL,lights_fragment_maps:YL,lights_fragment_end:ZL,logdepthbuf_fragment:KL,logdepthbuf_pars_fragment:JL,logdepthbuf_pars_vertex:QL,logdepthbuf_vertex:jL,map_fragment:$L,map_pars_fragment:ew,map_particle_fragment:tw,map_particle_pars_fragment:nw,metalnessmap_fragment:aw,metalnessmap_pars_fragment:iw,morphinstance_vertex:sw,morphcolor_vertex:rw,morphnormal_vertex:ow,morphtarget_pars_vertex:lw,morphtarget_vertex:uw,normal_fragment_begin:cw,normal_fragment_maps:fw,normal_pars_fragment:dw,normal_pars_vertex:hw,normal_vertex:pw,normalmap_pars_fragment:mw,clearcoat_normal_fragment_begin:gw,clearcoat_normal_fragment_maps:xw,clearcoat_pars_fragment:_w,iridescence_pars_fragment:yw,opaque_fragment:vw,packing:Sw,premultiplied_alpha_fragment:Mw,project_vertex:bw,dithering_fragment:Tw,dithering_pars_fragment:Cw,roughnessmap_fragment:Aw,roughnessmap_pars_fragment:Ew,shadowmap_pars_fragment:Lw,shadowmap_pars_vertex:ww,shadowmap_vertex:Iw,shadowmask_pars_fragment:Rw,skinbase_vertex:Dw,skinning_pars_vertex:Uw,skinning_vertex:Pw,skinnormal_vertex:Ow,specularmap_fragment:Nw,specularmap_pars_fragment:Bw,tonemapping_fragment:Fw,tonemapping_pars_fragment:zw,transmission_fragment:Hw,transmission_pars_fragment:kw,uv_pars_fragment:Vw,uv_pars_vertex:Gw,uv_vertex:qw,worldpos_vertex:Xw,background_vert:Ww,background_frag:Yw,backgroundCube_vert:Zw,backgroundCube_frag:Kw,cube_vert:Jw,cube_frag:Qw,depth_vert:jw,depth_frag:$w,distanceRGBA_vert:eI,distanceRGBA_frag:tI,equirect_vert:nI,equirect_frag:aI,linedashed_vert:iI,linedashed_frag:sI,meshbasic_vert:rI,meshbasic_frag:oI,meshlambert_vert:lI,meshlambert_frag:uI,meshmatcap_vert:cI,meshmatcap_frag:fI,meshnormal_vert:dI,meshnormal_frag:hI,meshphong_vert:pI,meshphong_frag:mI,meshphysical_vert:gI,meshphysical_frag:xI,meshtoon_vert:_I,meshtoon_frag:yI,points_vert:vI,points_frag:SI,shadow_vert:MI,shadow_frag:bI,sprite_vert:TI,sprite_frag:CI},re={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new Pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},ni={basic:{uniforms:_n([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.fog]),vertexShader:ke.meshbasic_vert,fragmentShader:ke.meshbasic_frag},lambert:{uniforms:_n([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new Ye(0)}}]),vertexShader:ke.meshlambert_vert,fragmentShader:ke.meshlambert_frag},phong:{uniforms:_n([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30}}]),vertexShader:ke.meshphong_vert,fragmentShader:ke.meshphong_frag},standard:{uniforms:_n([re.common,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.roughnessmap,re.metalnessmap,re.fog,re.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag},toon:{uniforms:_n([re.common,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.gradientmap,re.fog,re.lights,{emissive:{value:new Ye(0)}}]),vertexShader:ke.meshtoon_vert,fragmentShader:ke.meshtoon_frag},matcap:{uniforms:_n([re.common,re.bumpmap,re.normalmap,re.displacementmap,re.fog,{matcap:{value:null}}]),vertexShader:ke.meshmatcap_vert,fragmentShader:ke.meshmatcap_frag},points:{uniforms:_n([re.points,re.fog]),vertexShader:ke.points_vert,fragmentShader:ke.points_frag},dashed:{uniforms:_n([re.common,re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ke.linedashed_vert,fragmentShader:ke.linedashed_frag},depth:{uniforms:_n([re.common,re.displacementmap]),vertexShader:ke.depth_vert,fragmentShader:ke.depth_frag},normal:{uniforms:_n([re.common,re.bumpmap,re.normalmap,re.displacementmap,{opacity:{value:1}}]),vertexShader:ke.meshnormal_vert,fragmentShader:ke.meshnormal_frag},sprite:{uniforms:_n([re.sprite,re.fog]),vertexShader:ke.sprite_vert,fragmentShader:ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ke.background_vert,fragmentShader:ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:ke.backgroundCube_vert,fragmentShader:ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ke.cube_vert,fragmentShader:ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ke.equirect_vert,fragmentShader:ke.equirect_frag},distanceRGBA:{uniforms:_n([re.common,re.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ke.distanceRGBA_vert,fragmentShader:ke.distanceRGBA_frag},shadow:{uniforms:_n([re.lights,re.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:ke.shadow_vert,fragmentShader:ke.shadow_frag}};ni.physical={uniforms:_n([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag};var mh={r:0,b:0,g:0},fr=new Ua,AI=new Ft;function EI(t,e,n,a,i,s,r){let o=new Ye(0),l=s===!0?0:1,u,d,p=null,f=0,h=null;function x(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?n:e).get(y)),y}function v(_){let y=!1,C=x(_);C===null?c(o,l):C&&C.isColor&&(c(C,1),y=!0);let L=t.xr.getEnvironmentBlendMode();L==="additive"?a.buffers.color.setClear(0,0,0,1,r):L==="alpha-blend"&&a.buffers.color.setClear(0,0,0,0,r),(t.autoClear||y)&&(a.buffers.depth.setTest(!0),a.buffers.depth.setMask(!0),a.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function m(_,y){let C=x(y);C&&(C.isCubeTexture||C.mapping===Au)?(d===void 0&&(d=new En(new ys(1,1,1),new ta({name:"BackgroundCubeMaterial",uniforms:cr(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(L,E,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(d)),fr.copy(y.backgroundRotation),fr.x*=-1,fr.y*=-1,fr.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(fr.y*=-1,fr.z*=-1),d.material.uniforms.envMap.value=C,d.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(AI.makeRotationFromEuler(fr)),d.material.toneMapped=Qe.getTransfer(C.colorSpace)!==lt,(p!==C||f!==C.version||h!==t.toneMapping)&&(d.material.needsUpdate=!0,p=C,f=C.version,h=t.toneMapping),d.layers.enableAll(),_.unshift(d,d.geometry,d.material,0,0,null)):C&&C.isTexture&&(u===void 0&&(u=new En(new _u(2,2),new ta({name:"BackgroundMaterial",uniforms:cr(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(u)),u.material.uniforms.t2D.value=C,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.toneMapped=Qe.getTransfer(C.colorSpace)!==lt,C.matrixAutoUpdate===!0&&C.updateMatrix(),u.material.uniforms.uvTransform.value.copy(C.matrix),(p!==C||f!==C.version||h!==t.toneMapping)&&(u.material.needsUpdate=!0,p=C,f=C.version,h=t.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null))}function c(_,y){_.getRGB(mh,Ax(t)),a.buffers.color.setClear(mh.r,mh.g,mh.b,y,r)}function g(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,y=1){o.set(_),l=y,c(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,c(o,l)},render:v,addToRenderList:m,dispose:g}}function LI(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),a={},i=f(null),s=i,r=!1;function o(M,R,z,q,Z){let U=!1,V=p(q,z,R);s!==V&&(s=V,u(s.object)),U=h(M,q,z,Z),U&&x(M,q,z,Z),Z!==null&&e.update(Z,t.ELEMENT_ARRAY_BUFFER),(U||r)&&(r=!1,y(M,R,z,q),Z!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function l(){return t.createVertexArray()}function u(M){return t.bindVertexArray(M)}function d(M){return t.deleteVertexArray(M)}function p(M,R,z){let q=z.wireframe===!0,Z=a[M.id];Z===void 0&&(Z={},a[M.id]=Z);let U=Z[R.id];U===void 0&&(U={},Z[R.id]=U);let V=U[q];return V===void 0&&(V=f(l()),U[q]=V),V}function f(M){let R=[],z=[],q=[];for(let Z=0;Z<n;Z++)R[Z]=0,z[Z]=0,q[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:z,attributeDivisors:q,object:M,attributes:{},index:null}}function h(M,R,z,q){let Z=s.attributes,U=R.attributes,V=0,ee=z.getAttributes();for(let G in ee)if(ee[G].location>=0){let fe=Z[G],Te=U[G];if(Te===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(Te=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(Te=M.instanceColor)),fe===void 0||fe.attribute!==Te||Te&&fe.data!==Te.data)return!0;V++}return s.attributesNum!==V||s.index!==q}function x(M,R,z,q){let Z={},U=R.attributes,V=0,ee=z.getAttributes();for(let G in ee)if(ee[G].location>=0){let fe=U[G];fe===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(fe=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(fe=M.instanceColor));let Te={};Te.attribute=fe,fe&&fe.data&&(Te.data=fe.data),Z[G]=Te,V++}s.attributes=Z,s.attributesNum=V,s.index=q}function v(){let M=s.newAttributes;for(let R=0,z=M.length;R<z;R++)M[R]=0}function m(M){c(M,0)}function c(M,R){let z=s.newAttributes,q=s.enabledAttributes,Z=s.attributeDivisors;z[M]=1,q[M]===0&&(t.enableVertexAttribArray(M),q[M]=1),Z[M]!==R&&(t.vertexAttribDivisor(M,R),Z[M]=R)}function g(){let M=s.newAttributes,R=s.enabledAttributes;for(let z=0,q=R.length;z<q;z++)R[z]!==M[z]&&(t.disableVertexAttribArray(z),R[z]=0)}function _(M,R,z,q,Z,U,V){V===!0?t.vertexAttribIPointer(M,R,z,Z,U):t.vertexAttribPointer(M,R,z,q,Z,U)}function y(M,R,z,q){v();let Z=q.attributes,U=z.getAttributes(),V=R.defaultAttributeValues;for(let ee in U){let G=U[ee];if(G.location>=0){let oe=Z[ee];if(oe===void 0&&(ee==="instanceMatrix"&&M.instanceMatrix&&(oe=M.instanceMatrix),ee==="instanceColor"&&M.instanceColor&&(oe=M.instanceColor)),oe!==void 0){let fe=oe.normalized,Te=oe.itemSize,qe=e.get(oe);if(qe===void 0)continue;let gt=qe.buffer,Tt=qe.type,nt=qe.bytesPerElement,K=Tt===t.INT||Tt===t.UNSIGNED_INT||oe.gpuType===Od;if(oe.isInterleavedBufferAttribute){let j=oe.data,pe=j.stride,De=oe.offset;if(j.isInstancedInterleavedBuffer){for(let be=0;be<G.locationSize;be++)c(G.location+be,j.meshPerAttribute);M.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let be=0;be<G.locationSize;be++)m(G.location+be);t.bindBuffer(t.ARRAY_BUFFER,gt);for(let be=0;be<G.locationSize;be++)_(G.location+be,Te/G.locationSize,Tt,fe,pe*nt,(De+Te/G.locationSize*be)*nt,K)}else{if(oe.isInstancedBufferAttribute){for(let j=0;j<G.locationSize;j++)c(G.location+j,oe.meshPerAttribute);M.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let j=0;j<G.locationSize;j++)m(G.location+j);t.bindBuffer(t.ARRAY_BUFFER,gt);for(let j=0;j<G.locationSize;j++)_(G.location+j,Te/G.locationSize,Tt,fe,Te*nt,Te/G.locationSize*j*nt,K)}}else if(V!==void 0){let fe=V[ee];if(fe!==void 0)switch(fe.length){case 2:t.vertexAttrib2fv(G.location,fe);break;case 3:t.vertexAttrib3fv(G.location,fe);break;case 4:t.vertexAttrib4fv(G.location,fe);break;default:t.vertexAttrib1fv(G.location,fe)}}}}g()}function C(){I();for(let M in a){let R=a[M];for(let z in R){let q=R[z];for(let Z in q)d(q[Z].object),delete q[Z];delete R[z]}delete a[M]}}function L(M){if(a[M.id]===void 0)return;let R=a[M.id];for(let z in R){let q=R[z];for(let Z in q)d(q[Z].object),delete q[Z];delete R[z]}delete a[M.id]}function E(M){for(let R in a){let z=a[R];if(z[M.id]===void 0)continue;let q=z[M.id];for(let Z in q)d(q[Z].object),delete q[Z];delete z[M.id]}}function I(){T(),r=!0,s!==i&&(s=i,u(s.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:I,resetDefaultState:T,dispose:C,releaseStatesOfGeometry:L,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:m,disableUnusedAttributes:g}}function wI(t,e,n){let a;function i(u){a=u}function s(u,d){t.drawArrays(a,u,d),n.update(d,a,1)}function r(u,d,p){p!==0&&(t.drawArraysInstanced(a,u,d,p),n.update(d,a,p))}function o(u,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(a,u,0,d,0,p);let h=0;for(let x=0;x<p;x++)h+=d[x];n.update(h,a,1)}function l(u,d,p,f){if(p===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let x=0;x<u.length;x++)r(u[x],d[x],f[x]);else{h.multiDrawArraysInstancedWEBGL(a,u,0,d,0,f,0,p);let x=0;for(let v=0;v<p;v++)x+=d[v]*f[v];n.update(x,a,1)}}this.setMode=i,this.render=s,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function II(t,e,n,a){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");i=t.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(E){return!(E!==Ma&&a.convert(E)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let I=E===ko&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==aa&&a.convert(E)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==ti&&!I)}function l(E){if(E==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=n.precision!==void 0?n.precision:"highp",d=l(u);d!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",d,"instead."),u=d);let p=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=t.getParameter(t.MAX_TEXTURE_SIZE),m=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),c=t.getParameter(t.MAX_VERTEX_ATTRIBS),g=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),_=t.getParameter(t.MAX_VARYING_VECTORS),y=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),C=x>0,L=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:p,reversedDepthBuffer:f,maxTextures:h,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:m,maxAttributes:c,maxVertexUniforms:g,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:C,maxSamples:L}}function RI(t){let e=this,n=null,a=0,i=!1,s=!1,r=new xa,o=new Fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){let h=p.length!==0||f||a!==0||i;return i=f,a=p.length,h},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,f){n=d(p,f,0)},this.setState=function(p,f,h){let x=p.clippingPlanes,v=p.clipIntersection,m=p.clipShadows,c=t.get(p);if(!i||x===null||x.length===0||s&&!m)s?d(null):u();else{let g=s?0:a,_=g*4,y=c.clippingState||null;l.value=y,y=d(x,f,_,h);for(let C=0;C!==_;++C)y[C]=n[C];c.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=g}};function u(){l.value!==n&&(l.value=n,l.needsUpdate=a>0),e.numPlanes=a,e.numIntersection=0}function d(p,f,h,x){let v=p!==null?p.length:0,m=null;if(v!==0){if(m=l.value,x!==!0||m===null){let c=h+v*4,g=f.matrixWorldInverse;o.getNormalMatrix(g),(m===null||m.length<c)&&(m=new Float32Array(c));for(let _=0,y=h;_!==v;++_,y+=4)r.copy(p[_]).applyMatrix4(g,o),r.normal.toArray(m,y),m[y+3]=r.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function DI(t){let e=new WeakMap;function n(r,o){return o===Dd?r.mapping=lr:o===Ud&&(r.mapping=ur),r}function a(r){if(r&&r.isTexture){let o=r.mapping;if(o===Dd||o===Ud)if(e.has(r)){let l=e.get(r).texture;return n(l,r.mapping)}else{let l=r.image;if(l&&l.height>0){let u=new dd(l.height);return u.fromEquirectangularTexture(t,r),e.set(r,u),r.addEventListener("dispose",i),n(u.texture,r.mapping)}else return null}}return r}function i(r){let o=r.target;o.removeEventListener("dispose",i);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:a,dispose:s}}var Wo=4,Pb=[.125,.215,.35,.446,.526,.582],pr=20,Ix=new bu,Ob=new Ye,Rx=null,Dx=0,Ux=0,Px=!1,hr=(1+Math.sqrt(5))/2,Xo=1/hr,Nb=[new B(-hr,Xo,0),new B(hr,Xo,0),new B(-Xo,0,hr),new B(Xo,0,hr),new B(0,hr,-Xo),new B(0,hr,Xo),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],UI=new B,_h=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,a=.1,i=100,s={}){let{size:r=256,position:o=UI}=s;Rx=this._renderer.getRenderTarget(),Dx=this._renderer.getActiveCubeFace(),Ux=this._renderer.getActiveMipmapLevel(),Px=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,a,i,l,o),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zb(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fb(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Rx,Dx,Ux),this._renderer.xr.enabled=Px,e.scissorTest=!1,gh(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===lr||e.mapping===ur?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Rx=this._renderer.getRenderTarget(),Dx=this._renderer.getActiveCubeFace(),Ux=this._renderer.getActiveMipmapLevel(),Px=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let a=n||this._allocateTargets();return this._textureToCubeUV(e,a),this._applyPMREM(a),this._cleanup(a),a}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,a={magFilter:Nn,minFilter:Nn,generateMipmaps:!1,type:ko,format:Ma,colorSpace:rr,depthBuffer:!1},i=Bb(e,n,a);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Bb(e,n,a);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=PI(s)),this._blurMaterial=OI(s,e,n)}return i}_compileMaterial(e){let n=new En(this._lodPlanes[0],e);this._renderer.compile(n,Ix)}_sceneToCubeUV(e,n,a,i,s){let l=new gn(90,1,n,a),u=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],p=this._renderer,f=p.autoClear,h=p.toneMapping;p.getClearColor(Ob),p.toneMapping=Li,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(i),p.clearDepth(),p.setRenderTarget(null));let v=new cu({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),m=new En(new ys,v),c=!1,g=e.background;g?g.isColor&&(v.color.copy(g),e.background=null,c=!0):(v.color.copy(Ob),c=!0);for(let _=0;_<6;_++){let y=_%3;y===0?(l.up.set(0,u[_],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+d[_],s.y,s.z)):y===1?(l.up.set(0,0,u[_]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+d[_],s.z)):(l.up.set(0,u[_],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+d[_]));let C=this._cubeSize;gh(i,y*C,_>2?C:0,C,C),p.setRenderTarget(i),c&&p.render(m,l),p.render(e,l)}m.geometry.dispose(),m.material.dispose(),p.toneMapping=h,p.autoClear=f,e.background=g}_textureToCubeUV(e,n){let a=this._renderer,i=e.mapping===lr||e.mapping===ur;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=zb()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fb());let s=i?this._cubemapMaterial:this._equirectMaterial,r=new En(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;gh(n,0,0,3*l,2*l),a.setRenderTarget(n),a.render(r,Ix)}_applyPMREM(e){let n=this._renderer,a=n.autoClear;n.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Nb[(i-s-1)%Nb.length];this._blur(e,s-1,s,r,o)}n.autoClear=a}_blur(e,n,a,i,s){let r=this._pingPongRenderTarget;this._halfBlur(e,r,n,a,i,"latitudinal",s),this._halfBlur(r,e,a,a,i,"longitudinal",s)}_halfBlur(e,n,a,i,s,r,o){let l=this._renderer,u=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let d=3,p=new En(this._lodPlanes[i],u),f=u.uniforms,h=this._sizeLods[a]-1,x=isFinite(s)?Math.PI/(2*h):2*Math.PI/(2*pr-1),v=s/x,m=isFinite(s)?1+Math.floor(d*v):pr;m>pr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${pr}`);let c=[],g=0;for(let E=0;E<pr;++E){let I=E/v,T=Math.exp(-I*I/2);c.push(T),E===0?g+=T:E<m&&(g+=2*T)}for(let E=0;E<c.length;E++)c[E]=c[E]/g;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=c,f.latitudinal.value=r==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:_}=this;f.dTheta.value=x,f.mipInt.value=_-a;let y=this._sizeLods[i],C=3*y*(i>_-Wo?i-_+Wo:0),L=4*(this._cubeSize-y);gh(n,C,L,3*y,2*y),l.setRenderTarget(n),l.render(p,Ix)}};function PI(t){let e=[],n=[],a=[],i=t,s=t-Wo+1+Pb.length;for(let r=0;r<s;r++){let o=Math.pow(2,i);n.push(o);let l=1/o;r>t-Wo?l=Pb[r-t+Wo-1]:r===0&&(l=0),a.push(l);let u=1/(o-2),d=-u,p=1+u,f=[d,d,p,d,p,p,d,d,p,p,d,p],h=6,x=6,v=3,m=2,c=1,g=new Float32Array(v*x*h),_=new Float32Array(m*x*h),y=new Float32Array(c*x*h);for(let L=0;L<h;L++){let E=L%3*2/3-1,I=L>2?0:-1,T=[E,I,0,E+2/3,I,0,E+2/3,I+1,0,E,I,0,E+2/3,I+1,0,E,I+1,0];g.set(T,v*x*L),_.set(f,m*x*L);let M=[L,L,L,L,L,L];y.set(M,c*x*L)}let C=new $a;C.setAttribute("position",new An(g,v)),C.setAttribute("uv",new An(_,m)),C.setAttribute("faceIndex",new An(y,c)),e.push(C),i>Wo&&i--}return{lodPlanes:e,sizeLods:n,sigmas:a}}function Bb(t,e,n){let a=new ja(t,e,n);return a.texture.mapping=Au,a.texture.name="PMREM.cubeUv",a.scissorTest=!0,a}function gh(t,e,n,a,i){t.viewport.set(e,n,a,i),t.scissor.set(e,n,a,i)}function OI(t,e,n){let a=new Float32Array(pr),i=new B(0,1,0);return new ta({name:"SphericalGaussianBlur",defines:{n:pr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:a},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:qx(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function Fb(){return new ta({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qx(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function zb(){return new ta({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qx(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function qx(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function NI(t){let e=new WeakMap,n=null;function a(o){if(o&&o.isTexture){let l=o.mapping,u=l===Dd||l===Ud,d=l===lr||l===ur;if(u||d){let p=e.get(o),f=p!==void 0?p.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return n===null&&(n=new _h(t)),p=u?n.fromEquirectangular(o,p):n.fromCubemap(o,p),p.texture.pmremVersion=o.pmremVersion,e.set(o,p),p.texture;if(p!==void 0)return p.texture;{let h=o.image;return u&&h&&h.height>0||d&&h&&i(h)?(n===null&&(n=new _h(t)),p=u?n.fromEquirectangular(o):n.fromCubemap(o),p.texture.pmremVersion=o.pmremVersion,e.set(o,p),o.addEventListener("dispose",s),p.texture):null}}}return o}function i(o){let l=0,u=6;for(let d=0;d<u;d++)o[d]!==void 0&&l++;return l===u}function s(o){let l=o.target;l.removeEventListener("dispose",s);let u=e.get(l);u!==void 0&&(e.delete(l),u.dispose())}function r(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:a,dispose:r}}function BI(t){let e={};function n(a){if(e[a]!==void 0)return e[a];let i;switch(a){case"WEBGL_depth_texture":i=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=t.getExtension(a)}return e[a]=i,i}return{has:function(a){return n(a)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(a){let i=n(a);return i===null&&Do("THREE.WebGLRenderer: "+a+" extension not supported."),i}}}function FI(t,e,n,a){let i={},s=new WeakMap;function r(p){let f=p.target;f.index!==null&&e.remove(f.index);for(let x in f.attributes)e.remove(f.attributes[x]);f.removeEventListener("dispose",r),delete i[f.id];let h=s.get(f);h&&(e.remove(h),s.delete(f)),a.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,n.memory.geometries--}function o(p,f){return i[f.id]===!0||(f.addEventListener("dispose",r),i[f.id]=!0,n.memory.geometries++),f}function l(p){let f=p.attributes;for(let h in f)e.update(f[h],t.ARRAY_BUFFER)}function u(p){let f=[],h=p.index,x=p.attributes.position,v=0;if(h!==null){let g=h.array;v=h.version;for(let _=0,y=g.length;_<y;_+=3){let C=g[_+0],L=g[_+1],E=g[_+2];f.push(C,L,L,E,E,C)}}else if(x!==void 0){let g=x.array;v=x.version;for(let _=0,y=g.length/3-1;_<y;_+=3){let C=_+0,L=_+1,E=_+2;f.push(C,L,L,E,E,C)}}else return;let m=new(Cx(f)?du:fu)(f,1);m.version=v;let c=s.get(p);c&&e.remove(c),s.set(p,m)}function d(p){let f=s.get(p);if(f){let h=p.index;h!==null&&f.version<h.version&&u(p)}else u(p);return s.get(p)}return{get:o,update:l,getWireframeAttribute:d}}function zI(t,e,n){let a;function i(f){a=f}let s,r;function o(f){s=f.type,r=f.bytesPerElement}function l(f,h){t.drawElements(a,h,s,f*r),n.update(h,a,1)}function u(f,h,x){x!==0&&(t.drawElementsInstanced(a,h,s,f*r,x),n.update(h,a,x))}function d(f,h,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(a,h,0,s,f,0,x);let m=0;for(let c=0;c<x;c++)m+=h[c];n.update(m,a,1)}function p(f,h,x,v){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let c=0;c<f.length;c++)u(f[c]/r,h[c],v[c]);else{m.multiDrawElementsInstancedWEBGL(a,h,0,s,f,0,v,0,x);let c=0;for(let g=0;g<x;g++)c+=h[g]*v[g];n.update(c,a,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=d,this.renderMultiDrawInstances=p}function HI(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function a(s,r,o){switch(n.calls++,r){case t.TRIANGLES:n.triangles+=o*(s/3);break;case t.LINES:n.lines+=o*(s/2);break;case t.LINE_STRIP:n.lines+=o*(s-1);break;case t.LINE_LOOP:n.lines+=o*s;break;case t.POINTS:n.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:i,update:a}}function kI(t,e,n){let a=new WeakMap,i=new Dt;function s(r,o,l){let u=r.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=d!==void 0?d.length:0,f=a.get(o);if(f===void 0||f.count!==p){let T=function(){E.dispose(),a.delete(o),o.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();let h=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],g=o.morphAttributes.color||[],_=0;h===!0&&(_=1),x===!0&&(_=2),v===!0&&(_=3);let y=o.attributes.position.count*_,C=1;y>e.maxTextureSize&&(C=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let L=new Float32Array(y*C*4*p),E=new lu(L,y,C,p);E.type=ti,E.needsUpdate=!0;let I=_*4;for(let M=0;M<p;M++){let R=m[M],z=c[M],q=g[M],Z=y*C*4*M;for(let U=0;U<R.count;U++){let V=U*I;h===!0&&(i.fromBufferAttribute(R,U),L[Z+V+0]=i.x,L[Z+V+1]=i.y,L[Z+V+2]=i.z,L[Z+V+3]=0),x===!0&&(i.fromBufferAttribute(z,U),L[Z+V+4]=i.x,L[Z+V+5]=i.y,L[Z+V+6]=i.z,L[Z+V+7]=0),v===!0&&(i.fromBufferAttribute(q,U),L[Z+V+8]=i.x,L[Z+V+9]=i.y,L[Z+V+10]=i.z,L[Z+V+11]=q.itemSize===4?i.w:1)}}f={count:p,texture:E,size:new Pe(y,C)},a.set(o,f),o.addEventListener("dispose",T)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",r.morphTexture,n);else{let h=0;for(let v=0;v<u.length;v++)h+=u[v];let x=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(t,"morphTargetBaseInfluence",x),l.getUniforms().setValue(t,"morphTargetInfluences",u)}l.getUniforms().setValue(t,"morphTargetsTexture",f.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",f.size)}return{update:s}}function VI(t,e,n,a){let i=new WeakMap;function s(l){let u=a.render.frame,d=l.geometry,p=e.get(l,d);if(i.get(p)!==u&&(e.update(p),i.set(p,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==u&&(n.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,t.ARRAY_BUFFER),i.set(l,u))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==u&&(f.update(),i.set(f,u))}return p}function r(){i=new WeakMap}function o(l){let u=l.target;u.removeEventListener("dispose",o),n.remove(u.instanceMatrix),u.instanceColor!==null&&n.remove(u.instanceColor)}return{update:s,dispose:r}}var iT=new ea,Hb=new gu(1,1),sT=new lu,rT=new Po,oT=new pu,kb=[],Vb=[],Gb=new Float32Array(16),qb=new Float32Array(9),Xb=new Float32Array(4);function Zo(t,e,n){let a=t[0];if(a<=0||a>0)return t;let i=e*n,s=kb[i];if(s===void 0&&(s=new Float32Array(i),kb[i]=s),e!==0){a.toArray(s,0);for(let r=1,o=0;r!==e;++r)o+=n,t[r].toArray(s,o)}return s}function Wt(t,e){if(t.length!==e.length)return!1;for(let n=0,a=t.length;n<a;n++)if(t[n]!==e[n])return!1;return!0}function Yt(t,e){for(let n=0,a=e.length;n<a;n++)t[n]=e[n]}function vh(t,e){let n=Vb[e];n===void 0&&(n=new Int32Array(e),Vb[e]=n);for(let a=0;a!==e;++a)n[a]=t.allocateTextureUnit();return n}function GI(t,e){let n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function qI(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Wt(n,e))return;t.uniform2fv(this.addr,e),Yt(n,e)}}function XI(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Wt(n,e))return;t.uniform3fv(this.addr,e),Yt(n,e)}}function WI(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Wt(n,e))return;t.uniform4fv(this.addr,e),Yt(n,e)}}function YI(t,e){let n=this.cache,a=e.elements;if(a===void 0){if(Wt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Yt(n,e)}else{if(Wt(n,a))return;Xb.set(a),t.uniformMatrix2fv(this.addr,!1,Xb),Yt(n,a)}}function ZI(t,e){let n=this.cache,a=e.elements;if(a===void 0){if(Wt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Yt(n,e)}else{if(Wt(n,a))return;qb.set(a),t.uniformMatrix3fv(this.addr,!1,qb),Yt(n,a)}}function KI(t,e){let n=this.cache,a=e.elements;if(a===void 0){if(Wt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Yt(n,e)}else{if(Wt(n,a))return;Gb.set(a),t.uniformMatrix4fv(this.addr,!1,Gb),Yt(n,a)}}function JI(t,e){let n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function QI(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Wt(n,e))return;t.uniform2iv(this.addr,e),Yt(n,e)}}function jI(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Wt(n,e))return;t.uniform3iv(this.addr,e),Yt(n,e)}}function $I(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Wt(n,e))return;t.uniform4iv(this.addr,e),Yt(n,e)}}function eR(t,e){let n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function tR(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Wt(n,e))return;t.uniform2uiv(this.addr,e),Yt(n,e)}}function nR(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Wt(n,e))return;t.uniform3uiv(this.addr,e),Yt(n,e)}}function aR(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Wt(n,e))return;t.uniform4uiv(this.addr,e),Yt(n,e)}}function iR(t,e,n){let a=this.cache,i=n.allocateTextureUnit();a[0]!==i&&(t.uniform1i(this.addr,i),a[0]=i);let s;this.type===t.SAMPLER_2D_SHADOW?(Hb.compareFunction=Sx,s=Hb):s=iT,n.setTexture2D(e||s,i)}function sR(t,e,n){let a=this.cache,i=n.allocateTextureUnit();a[0]!==i&&(t.uniform1i(this.addr,i),a[0]=i),n.setTexture3D(e||rT,i)}function rR(t,e,n){let a=this.cache,i=n.allocateTextureUnit();a[0]!==i&&(t.uniform1i(this.addr,i),a[0]=i),n.setTextureCube(e||oT,i)}function oR(t,e,n){let a=this.cache,i=n.allocateTextureUnit();a[0]!==i&&(t.uniform1i(this.addr,i),a[0]=i),n.setTexture2DArray(e||sT,i)}function lR(t){switch(t){case 5126:return GI;case 35664:return qI;case 35665:return XI;case 35666:return WI;case 35674:return YI;case 35675:return ZI;case 35676:return KI;case 5124:case 35670:return JI;case 35667:case 35671:return QI;case 35668:case 35672:return jI;case 35669:case 35673:return $I;case 5125:return eR;case 36294:return tR;case 36295:return nR;case 36296:return aR;case 35678:case 36198:case 36298:case 36306:case 35682:return iR;case 35679:case 36299:case 36307:return sR;case 35680:case 36300:case 36308:case 36293:return rR;case 36289:case 36303:case 36311:case 36292:return oR}}function uR(t,e){t.uniform1fv(this.addr,e)}function cR(t,e){let n=Zo(e,this.size,2);t.uniform2fv(this.addr,n)}function fR(t,e){let n=Zo(e,this.size,3);t.uniform3fv(this.addr,n)}function dR(t,e){let n=Zo(e,this.size,4);t.uniform4fv(this.addr,n)}function hR(t,e){let n=Zo(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function pR(t,e){let n=Zo(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function mR(t,e){let n=Zo(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function gR(t,e){t.uniform1iv(this.addr,e)}function xR(t,e){t.uniform2iv(this.addr,e)}function _R(t,e){t.uniform3iv(this.addr,e)}function yR(t,e){t.uniform4iv(this.addr,e)}function vR(t,e){t.uniform1uiv(this.addr,e)}function SR(t,e){t.uniform2uiv(this.addr,e)}function MR(t,e){t.uniform3uiv(this.addr,e)}function bR(t,e){t.uniform4uiv(this.addr,e)}function TR(t,e,n){let a=this.cache,i=e.length,s=vh(n,i);Wt(a,s)||(t.uniform1iv(this.addr,s),Yt(a,s));for(let r=0;r!==i;++r)n.setTexture2D(e[r]||iT,s[r])}function CR(t,e,n){let a=this.cache,i=e.length,s=vh(n,i);Wt(a,s)||(t.uniform1iv(this.addr,s),Yt(a,s));for(let r=0;r!==i;++r)n.setTexture3D(e[r]||rT,s[r])}function AR(t,e,n){let a=this.cache,i=e.length,s=vh(n,i);Wt(a,s)||(t.uniform1iv(this.addr,s),Yt(a,s));for(let r=0;r!==i;++r)n.setTextureCube(e[r]||oT,s[r])}function ER(t,e,n){let a=this.cache,i=e.length,s=vh(n,i);Wt(a,s)||(t.uniform1iv(this.addr,s),Yt(a,s));for(let r=0;r!==i;++r)n.setTexture2DArray(e[r]||sT,s[r])}function LR(t){switch(t){case 5126:return uR;case 35664:return cR;case 35665:return fR;case 35666:return dR;case 35674:return hR;case 35675:return pR;case 35676:return mR;case 5124:case 35670:return gR;case 35667:case 35671:return xR;case 35668:case 35672:return _R;case 35669:case 35673:return yR;case 5125:return vR;case 36294:return SR;case 36295:return MR;case 36296:return bR;case 35678:case 36198:case 36298:case 36306:case 35682:return TR;case 35679:case 36299:case 36307:return CR;case 35680:case 36300:case 36308:case 36293:return AR;case 36289:case 36303:case 36311:case 36292:return ER}}var Nx=class{constructor(e,n,a){this.id=e,this.addr=a,this.cache=[],this.type=n.type,this.setValue=lR(n.type)}},Bx=class{constructor(e,n,a){this.id=e,this.addr=a,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=LR(n.type)}},Fx=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,a){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let o=i[s];o.setValue(e,n[o.id],a)}}},Ox=/(\w+)(\])?(\[|\.)?/g;function Wb(t,e){t.seq.push(e),t.map[e.id]=e}function wR(t,e,n){let a=t.name,i=a.length;for(Ox.lastIndex=0;;){let s=Ox.exec(a),r=Ox.lastIndex,o=s[1],l=s[2]==="]",u=s[3];if(l&&(o=o|0),u===void 0||u==="["&&r+2===i){Wb(n,u===void 0?new Nx(o,t,e):new Bx(o,t,e));break}else{let p=n.map[o];p===void 0&&(p=new Fx(o),Wb(n,p)),n=p}}}var Yo=class{constructor(e,n){this.seq=[],this.map={};let a=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let i=0;i<a;++i){let s=e.getActiveUniform(n,i),r=e.getUniformLocation(n,s.name);wR(s,r,this)}}setValue(e,n,a,i){let s=this.map[n];s!==void 0&&s.setValue(e,a,i)}setOptional(e,n,a){let i=n[a];i!==void 0&&this.setValue(e,a,i)}static upload(e,n,a,i){for(let s=0,r=n.length;s!==r;++s){let o=n[s],l=a[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,n){let a=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];r.id in n&&a.push(r)}return a}};function Yb(t,e,n){let a=t.createShader(e);return t.shaderSource(a,n),t.compileShader(a),a}var IR=37297,RR=0;function DR(t,e){let n=t.split(`
`),a=[],i=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let r=i;r<s;r++){let o=r+1;a.push(`${o===e?">":" "} ${o}: ${n[r]}`)}return a.join(`
`)}var Zb=new Fe;function UR(t){Qe._getMatrix(Zb,Qe.workingColorSpace,t);let e=`mat3( ${Zb.elements.map(n=>n.toFixed(4))} )`;switch(Qe.getTransfer(t)){case su:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Kb(t,e,n){let a=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(a&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return n.toUpperCase()+`

`+s+`

`+DR(t.getShaderSource(e),o)}else return s}function PR(t,e){let n=UR(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function OR(t,e){let n;switch(e){case fb:n="Linear";break;case db:n="Reinhard";break;case hb:n="Cineon";break;case pb:n="ACESFilmic";break;case gb:n="AgX";break;case xb:n="Neutral";break;case mb:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var xh=new B;function NR(){Qe.getLuminanceCoefficients(xh);let t=xh.x.toFixed(4),e=xh.y.toFixed(4),n=xh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function BR(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Uu).join(`
`)}function FR(t){let e=[];for(let n in t){let a=t[n];a!==!1&&e.push("#define "+n+" "+a)}return e.join(`
`)}function zR(t,e){let n={},a=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let i=0;i<a;i++){let s=t.getActiveAttrib(e,i),r=s.name,o=1;s.type===t.FLOAT_MAT2&&(o=2),s.type===t.FLOAT_MAT3&&(o=3),s.type===t.FLOAT_MAT4&&(o=4),n[r]={type:s.type,location:t.getAttribLocation(e,r),locationSize:o}}return n}function Uu(t){return t!==""}function Jb(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Qb(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var HR=/^[ \t]*#include +<([\w\d./]+)>/gm;function zx(t){return t.replace(HR,VR)}var kR=new Map;function VR(t,e){let n=ke[e];if(n===void 0){let a=kR.get(e);if(a!==void 0)n=ke[a],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,a);else throw new Error("Can not resolve #include <"+e+">")}return zx(n)}var GR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jb(t){return t.replace(GR,qR)}function qR(t,e,n,a){let i="";for(let s=parseInt(e);s<parseInt(n);s++)i+=a.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function $b(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function XR(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===ox?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===qM?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===ei&&(e="SHADOWMAP_TYPE_VSM"),e}function WR(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case lr:case ur:e="ENVMAP_TYPE_CUBE";break;case Au:e="ENVMAP_TYPE_CUBE_UV";break}return e}function YR(t){let e="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case ur:e="ENVMAP_MODE_REFRACTION";break}return e}function ZR(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case fx:e="ENVMAP_BLENDING_MULTIPLY";break;case ub:e="ENVMAP_BLENDING_MIX";break;case cb:e="ENVMAP_BLENDING_ADD";break}return e}function KR(t){let e=t.envMapCubeUVHeight;if(e===null)return null;let n=Math.log2(e)-2,a=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:a,maxMip:n}}function JR(t,e,n,a){let i=t.getContext(),s=n.defines,r=n.vertexShader,o=n.fragmentShader,l=XR(n),u=WR(n),d=YR(n),p=ZR(n),f=KR(n),h=BR(n),x=FR(s),v=i.createProgram(),m,c,g=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x].filter(Uu).join(`
`),m.length>0&&(m+=`
`),c=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x].filter(Uu).join(`
`),c.length>0&&(c+=`
`)):(m=[$b(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+d:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Uu).join(`
`),c=[$b(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.envMap?"#define "+d:"",n.envMap?"#define "+p:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Li?"#define TONE_MAPPING":"",n.toneMapping!==Li?ke.tonemapping_pars_fragment:"",n.toneMapping!==Li?OR("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ke.colorspace_pars_fragment,PR("linearToOutputTexel",n.outputColorSpace),NR(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Uu).join(`
`)),r=zx(r),r=Jb(r,n),r=Qb(r,n),o=zx(o),o=Jb(o,n),o=Qb(o,n),r=jb(r),o=jb(o),n.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,c=["#define varying in",n.glslVersion===Mx?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Mx?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+c);let _=g+m+r,y=g+c+o,C=Yb(i,i.VERTEX_SHADER,_),L=Yb(i,i.FRAGMENT_SHADER,y);i.attachShader(v,C),i.attachShader(v,L),n.index0AttributeName!==void 0?i.bindAttribLocation(v,0,n.index0AttributeName):n.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function E(R){if(t.debug.checkShaderErrors){let z=i.getProgramInfoLog(v)||"",q=i.getShaderInfoLog(C)||"",Z=i.getShaderInfoLog(L)||"",U=z.trim(),V=q.trim(),ee=Z.trim(),G=!0,oe=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(G=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(i,v,C,L);else{let fe=Kb(i,C,"vertex"),Te=Kb(i,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+U+`
`+fe+`
`+Te)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(V===""||ee==="")&&(oe=!1);oe&&(R.diagnostics={runnable:G,programLog:U,vertexShader:{log:V,prefix:m},fragmentShader:{log:ee,prefix:c}})}i.deleteShader(C),i.deleteShader(L),I=new Yo(i,v),T=zR(i,v)}let I;this.getUniforms=function(){return I===void 0&&E(this),I};let T;this.getAttributes=function(){return T===void 0&&E(this),T};let M=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(v,IR)),M},this.destroy=function(){a.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=RR++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=L,this}var QR=0,Hx=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let n=e.vertexShader,a=e.fragmentShader,i=this._getShaderStage(n),s=this._getShaderStage(a),r=this._getShaderCacheForMaterial(e);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(e){let n=this.materialCache.get(e);for(let a of n)a.usedTimes--,a.usedTimes===0&&this.shaderCache.delete(a.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let n=this.materialCache,a=n.get(e);return a===void 0&&(a=new Set,n.set(e,a)),a}_getShaderStage(e){let n=this.shaderCache,a=n.get(e);return a===void 0&&(a=new kx(e),n.set(e,a)),a}},kx=class{constructor(e){this.id=QR++,this.code=e,this.usedTimes=0}};function jR(t,e,n,a,i,s,r){let o=new uu,l=new Hx,u=new Set,d=[],p=i.logarithmicDepthBuffer,f=i.vertexTextures,h=i.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(T){return u.add(T),T===0?"uv":`uv${T}`}function m(T,M,R,z,q){let Z=z.fog,U=q.geometry,V=T.isMeshStandardMaterial?z.environment:null,ee=(T.isMeshStandardMaterial?n:e).get(T.envMap||V),G=ee&&ee.mapping===Au?ee.image.height:null,oe=x[T.type];T.precision!==null&&(h=i.getMaxPrecision(T.precision),h!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",h,"instead."));let fe=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,Te=fe!==void 0?fe.length:0,qe=0;U.morphAttributes.position!==void 0&&(qe=1),U.morphAttributes.normal!==void 0&&(qe=2),U.morphAttributes.color!==void 0&&(qe=3);let gt,Tt,nt,K;if(oe){let at=ni[oe];gt=at.vertexShader,Tt=at.fragmentShader}else gt=T.vertexShader,Tt=T.fragmentShader,l.update(T),nt=l.getVertexShaderID(T),K=l.getFragmentShaderID(T);let j=t.getRenderTarget(),pe=t.state.buffers.depth.getReversed(),De=q.isInstancedMesh===!0,be=q.isBatchedMesh===!0,Je=!!T.map,cn=!!T.matcap,w=!!ee,Ct=!!T.aoMap,Ne=!!T.lightMap,Ie=!!T.bumpMap,xe=!!T.normalMap,At=!!T.displacementMap,_e=!!T.emissiveMap,He=!!T.metalnessMap,Kt=!!T.roughnessMap,Nt=T.anisotropy>0,A=T.clearcoat>0,S=T.dispersion>0,F=T.iridescence>0,Y=T.sheen>0,Q=T.transmission>0,X=Nt&&!!T.anisotropyMap,Me=A&&!!T.clearcoatMap,ie=A&&!!T.clearcoatNormalMap,ye=A&&!!T.clearcoatRoughnessMap,ve=F&&!!T.iridescenceMap,ne=F&&!!T.iridescenceThicknessMap,ce=Y&&!!T.sheenColorMap,Le=Y&&!!T.sheenRoughnessMap,Se=!!T.specularMap,le=!!T.specularColorMap,ze=!!T.specularIntensityMap,D=Q&&!!T.transmissionMap,ae=Q&&!!T.thicknessMap,se=!!T.gradientMap,he=!!T.alphaMap,$=T.alphaTest>0,J=!!T.alphaHash,ge=!!T.extensions,Oe=Li;T.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Oe=t.toneMapping);let xt={shaderID:oe,shaderType:T.type,shaderName:T.name,vertexShader:gt,fragmentShader:Tt,defines:T.defines,customVertexShaderID:nt,customFragmentShaderID:K,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:h,batching:be,batchingColor:be&&q._colorsTexture!==null,instancing:De,instancingColor:De&&q.instanceColor!==null,instancingMorph:De&&q.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:j===null?t.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:rr,alphaToCoverage:!!T.alphaToCoverage,map:Je,matcap:cn,envMap:w,envMapMode:w&&ee.mapping,envMapCubeUVHeight:G,aoMap:Ct,lightMap:Ne,bumpMap:Ie,normalMap:xe,displacementMap:f&&At,emissiveMap:_e,normalMapObjectSpace:xe&&T.normalMapType===Sb,normalMapTangentSpace:xe&&T.normalMapType===vx,metalnessMap:He,roughnessMap:Kt,anisotropy:Nt,anisotropyMap:X,clearcoat:A,clearcoatMap:Me,clearcoatNormalMap:ie,clearcoatRoughnessMap:ye,dispersion:S,iridescence:F,iridescenceMap:ve,iridescenceThicknessMap:ne,sheen:Y,sheenColorMap:ce,sheenRoughnessMap:Le,specularMap:Se,specularColorMap:le,specularIntensityMap:ze,transmission:Q,transmissionMap:D,thicknessMap:ae,gradientMap:se,opaque:T.transparent===!1&&T.blending===ir&&T.alphaToCoverage===!1,alphaMap:he,alphaTest:$,alphaHash:J,combine:T.combine,mapUv:Je&&v(T.map.channel),aoMapUv:Ct&&v(T.aoMap.channel),lightMapUv:Ne&&v(T.lightMap.channel),bumpMapUv:Ie&&v(T.bumpMap.channel),normalMapUv:xe&&v(T.normalMap.channel),displacementMapUv:At&&v(T.displacementMap.channel),emissiveMapUv:_e&&v(T.emissiveMap.channel),metalnessMapUv:He&&v(T.metalnessMap.channel),roughnessMapUv:Kt&&v(T.roughnessMap.channel),anisotropyMapUv:X&&v(T.anisotropyMap.channel),clearcoatMapUv:Me&&v(T.clearcoatMap.channel),clearcoatNormalMapUv:ie&&v(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&v(T.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&v(T.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&v(T.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&v(T.sheenColorMap.channel),sheenRoughnessMapUv:Le&&v(T.sheenRoughnessMap.channel),specularMapUv:Se&&v(T.specularMap.channel),specularColorMapUv:le&&v(T.specularColorMap.channel),specularIntensityMapUv:ze&&v(T.specularIntensityMap.channel),transmissionMapUv:D&&v(T.transmissionMap.channel),thicknessMapUv:ae&&v(T.thicknessMap.channel),alphaMapUv:he&&v(T.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(xe||Nt),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!U.attributes.uv&&(Je||he),fog:!!Z,useFog:T.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:pe,skinning:q.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:Te,morphTextureStride:qe,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:T.dithering,shadowMapEnabled:t.shadowMap.enabled&&R.length>0,shadowMapType:t.shadowMap.type,toneMapping:Oe,decodeVideoTexture:Je&&T.map.isVideoTexture===!0&&Qe.getTransfer(T.map.colorSpace)===lt,decodeVideoTextureEmissive:_e&&T.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(T.emissiveMap.colorSpace)===lt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Sa,flipSided:T.side===un,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:ge&&T.extensions.clipCullDistance===!0&&a.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ge&&T.extensions.multiDraw===!0||be)&&a.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:a.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return xt.vertexUv1s=u.has(1),xt.vertexUv2s=u.has(2),xt.vertexUv3s=u.has(3),u.clear(),xt}function c(T){let M=[];if(T.shaderID?M.push(T.shaderID):(M.push(T.customVertexShaderID),M.push(T.customFragmentShaderID)),T.defines!==void 0)for(let R in T.defines)M.push(R),M.push(T.defines[R]);return T.isRawShaderMaterial===!1&&(g(M,T),_(M,T),M.push(t.outputColorSpace)),M.push(T.customProgramCacheKey),M.join()}function g(T,M){T.push(M.precision),T.push(M.outputColorSpace),T.push(M.envMapMode),T.push(M.envMapCubeUVHeight),T.push(M.mapUv),T.push(M.alphaMapUv),T.push(M.lightMapUv),T.push(M.aoMapUv),T.push(M.bumpMapUv),T.push(M.normalMapUv),T.push(M.displacementMapUv),T.push(M.emissiveMapUv),T.push(M.metalnessMapUv),T.push(M.roughnessMapUv),T.push(M.anisotropyMapUv),T.push(M.clearcoatMapUv),T.push(M.clearcoatNormalMapUv),T.push(M.clearcoatRoughnessMapUv),T.push(M.iridescenceMapUv),T.push(M.iridescenceThicknessMapUv),T.push(M.sheenColorMapUv),T.push(M.sheenRoughnessMapUv),T.push(M.specularMapUv),T.push(M.specularColorMapUv),T.push(M.specularIntensityMapUv),T.push(M.transmissionMapUv),T.push(M.thicknessMapUv),T.push(M.combine),T.push(M.fogExp2),T.push(M.sizeAttenuation),T.push(M.morphTargetsCount),T.push(M.morphAttributeCount),T.push(M.numDirLights),T.push(M.numPointLights),T.push(M.numSpotLights),T.push(M.numSpotLightMaps),T.push(M.numHemiLights),T.push(M.numRectAreaLights),T.push(M.numDirLightShadows),T.push(M.numPointLightShadows),T.push(M.numSpotLightShadows),T.push(M.numSpotLightShadowsWithMaps),T.push(M.numLightProbes),T.push(M.shadowMapType),T.push(M.toneMapping),T.push(M.numClippingPlanes),T.push(M.numClipIntersection),T.push(M.depthPacking)}function _(T,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),T.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),T.push(o.mask)}function y(T){let M=x[T.type],R;if(M){let z=ni[M];R=Db.clone(z.uniforms)}else R=T.uniforms;return R}function C(T,M){let R;for(let z=0,q=d.length;z<q;z++){let Z=d[z];if(Z.cacheKey===M){R=Z,++R.usedTimes;break}}return R===void 0&&(R=new JR(t,M,T,s),d.push(R)),R}function L(T){if(--T.usedTimes===0){let M=d.indexOf(T);d[M]=d[d.length-1],d.pop(),T.destroy()}}function E(T){l.remove(T)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:c,getUniforms:y,acquireProgram:C,releaseProgram:L,releaseShaderCache:E,programs:d,dispose:I}}function $R(){let t=new WeakMap;function e(r){return t.has(r)}function n(r){let o=t.get(r);return o===void 0&&(o={},t.set(r,o)),o}function a(r){t.delete(r)}function i(r,o,l){t.get(r)[o]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:a,update:i,dispose:s}}function e2(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function eT(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function tT(){let t=[],e=0,n=[],a=[],i=[];function s(){e=0,n.length=0,a.length=0,i.length=0}function r(p,f,h,x,v,m){let c=t[e];return c===void 0?(c={id:p.id,object:p,geometry:f,material:h,groupOrder:x,renderOrder:p.renderOrder,z:v,group:m},t[e]=c):(c.id=p.id,c.object=p,c.geometry=f,c.material=h,c.groupOrder=x,c.renderOrder=p.renderOrder,c.z=v,c.group=m),e++,c}function o(p,f,h,x,v,m){let c=r(p,f,h,x,v,m);h.transmission>0?a.push(c):h.transparent===!0?i.push(c):n.push(c)}function l(p,f,h,x,v,m){let c=r(p,f,h,x,v,m);h.transmission>0?a.unshift(c):h.transparent===!0?i.unshift(c):n.unshift(c)}function u(p,f){n.length>1&&n.sort(p||e2),a.length>1&&a.sort(f||eT),i.length>1&&i.sort(f||eT)}function d(){for(let p=e,f=t.length;p<f;p++){let h=t[p];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:n,transmissive:a,transparent:i,init:s,push:o,unshift:l,finish:d,sort:u}}function t2(){let t=new WeakMap;function e(a,i){let s=t.get(a),r;return s===void 0?(r=new tT,t.set(a,[r])):i>=s.length?(r=new tT,s.push(r)):r=s[i],r}function n(){t=new WeakMap}return{get:e,dispose:n}}function n2(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new B,color:new Ye};break;case"SpotLight":n={position:new B,direction:new B,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new B,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":n={direction:new B,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":n={color:new Ye,position:new B,halfWidth:new B,halfHeight:new B};break}return t[e.id]=n,n}}}function a2(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}var i2=0;function s2(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function r2(t){let e=new n2,n=a2(),a={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)a.probe.push(new B);let i=new B,s=new Ft,r=new Ft;function o(u){let d=0,p=0,f=0;for(let T=0;T<9;T++)a.probe[T].set(0,0,0);let h=0,x=0,v=0,m=0,c=0,g=0,_=0,y=0,C=0,L=0,E=0;u.sort(s2);for(let T=0,M=u.length;T<M;T++){let R=u[T],z=R.color,q=R.intensity,Z=R.distance,U=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)d+=z.r*q,p+=z.g*q,f+=z.b*q;else if(R.isLightProbe){for(let V=0;V<9;V++)a.probe[V].addScaledVector(R.sh.coefficients[V],q);E++}else if(R.isDirectionalLight){let V=e.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let ee=R.shadow,G=n.get(R);G.shadowIntensity=ee.intensity,G.shadowBias=ee.bias,G.shadowNormalBias=ee.normalBias,G.shadowRadius=ee.radius,G.shadowMapSize=ee.mapSize,a.directionalShadow[h]=G,a.directionalShadowMap[h]=U,a.directionalShadowMatrix[h]=R.shadow.matrix,g++}a.directional[h]=V,h++}else if(R.isSpotLight){let V=e.get(R);V.position.setFromMatrixPosition(R.matrixWorld),V.color.copy(z).multiplyScalar(q),V.distance=Z,V.coneCos=Math.cos(R.angle),V.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),V.decay=R.decay,a.spot[v]=V;let ee=R.shadow;if(R.map&&(a.spotLightMap[C]=R.map,C++,ee.updateMatrices(R),R.castShadow&&L++),a.spotLightMatrix[v]=ee.matrix,R.castShadow){let G=n.get(R);G.shadowIntensity=ee.intensity,G.shadowBias=ee.bias,G.shadowNormalBias=ee.normalBias,G.shadowRadius=ee.radius,G.shadowMapSize=ee.mapSize,a.spotShadow[v]=G,a.spotShadowMap[v]=U,y++}v++}else if(R.isRectAreaLight){let V=e.get(R);V.color.copy(z).multiplyScalar(q),V.halfWidth.set(R.width*.5,0,0),V.halfHeight.set(0,R.height*.5,0),a.rectArea[m]=V,m++}else if(R.isPointLight){let V=e.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),V.distance=R.distance,V.decay=R.decay,R.castShadow){let ee=R.shadow,G=n.get(R);G.shadowIntensity=ee.intensity,G.shadowBias=ee.bias,G.shadowNormalBias=ee.normalBias,G.shadowRadius=ee.radius,G.shadowMapSize=ee.mapSize,G.shadowCameraNear=ee.camera.near,G.shadowCameraFar=ee.camera.far,a.pointShadow[x]=G,a.pointShadowMap[x]=U,a.pointShadowMatrix[x]=R.shadow.matrix,_++}a.point[x]=V,x++}else if(R.isHemisphereLight){let V=e.get(R);V.skyColor.copy(R.color).multiplyScalar(q),V.groundColor.copy(R.groundColor).multiplyScalar(q),a.hemi[c]=V,c++}}m>0&&(t.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=re.LTC_FLOAT_1,a.rectAreaLTC2=re.LTC_FLOAT_2):(a.rectAreaLTC1=re.LTC_HALF_1,a.rectAreaLTC2=re.LTC_HALF_2)),a.ambient[0]=d,a.ambient[1]=p,a.ambient[2]=f;let I=a.hash;(I.directionalLength!==h||I.pointLength!==x||I.spotLength!==v||I.rectAreaLength!==m||I.hemiLength!==c||I.numDirectionalShadows!==g||I.numPointShadows!==_||I.numSpotShadows!==y||I.numSpotMaps!==C||I.numLightProbes!==E)&&(a.directional.length=h,a.spot.length=v,a.rectArea.length=m,a.point.length=x,a.hemi.length=c,a.directionalShadow.length=g,a.directionalShadowMap.length=g,a.pointShadow.length=_,a.pointShadowMap.length=_,a.spotShadow.length=y,a.spotShadowMap.length=y,a.directionalShadowMatrix.length=g,a.pointShadowMatrix.length=_,a.spotLightMatrix.length=y+C-L,a.spotLightMap.length=C,a.numSpotLightShadowsWithMaps=L,a.numLightProbes=E,I.directionalLength=h,I.pointLength=x,I.spotLength=v,I.rectAreaLength=m,I.hemiLength=c,I.numDirectionalShadows=g,I.numPointShadows=_,I.numSpotShadows=y,I.numSpotMaps=C,I.numLightProbes=E,a.version=i2++)}function l(u,d){let p=0,f=0,h=0,x=0,v=0,m=d.matrixWorldInverse;for(let c=0,g=u.length;c<g;c++){let _=u[c];if(_.isDirectionalLight){let y=a.directional[p];y.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),p++}else if(_.isSpotLight){let y=a.spot[h];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),h++}else if(_.isRectAreaLight){let y=a.rectArea[x];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),r.identity(),s.copy(_.matrixWorld),s.premultiply(m),r.extractRotation(s),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),x++}else if(_.isPointLight){let y=a.point[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let y=a.hemi[v];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:a}}function nT(t){let e=new r2(t),n=[],a=[];function i(d){u.camera=d,n.length=0,a.length=0}function s(d){n.push(d)}function r(d){a.push(d)}function o(){e.setup(n)}function l(d){e.setupView(n,d)}let u={lightsArray:n,shadowsArray:a,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:u,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:r}}function o2(t){let e=new WeakMap;function n(i,s=0){let r=e.get(i),o;return r===void 0?(o=new nT(t),e.set(i,[o])):s>=r.length?(o=new nT(t),r.push(o)):o=r[s],o}function a(){e=new WeakMap}return{get:n,dispose:a}}var l2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,u2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function c2(t,e,n){let a=new Fo,i=new Pe,s=new Pe,r=new Dt,o=new hd({depthPacking:vb}),l=new pd,u={},d=n.maxTextureSize,p={[Ai]:un,[un]:Ai,[Sa]:Sa},f=new ta({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:l2,fragmentShader:u2}),h=f.clone();h.defines.HORIZONTAL_PASS=1;let x=new $a;x.setAttribute("position",new An(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new En(x,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ox;let c=this.type;this.render=function(L,E,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||L.length===0)return;let T=t.getRenderTarget(),M=t.getActiveCubeFace(),R=t.getActiveMipmapLevel(),z=t.state;z.setBlending(Ei),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let q=c!==ei&&this.type===ei,Z=c===ei&&this.type!==ei;for(let U=0,V=L.length;U<V;U++){let ee=L[U],G=ee.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let oe=G.getFrameExtents();if(i.multiply(oe),s.copy(G.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(s.x=Math.floor(d/oe.x),i.x=s.x*oe.x,G.mapSize.x=s.x),i.y>d&&(s.y=Math.floor(d/oe.y),i.y=s.y*oe.y,G.mapSize.y=s.y)),G.map===null||q===!0||Z===!0){let Te=this.type!==ei?{minFilter:ya,magFilter:ya}:{};G.map!==null&&G.map.dispose(),G.map=new ja(i.x,i.y,Te),G.map.texture.name=ee.name+".shadowMap",G.camera.updateProjectionMatrix()}t.setRenderTarget(G.map),t.clear();let fe=G.getViewportCount();for(let Te=0;Te<fe;Te++){let qe=G.getViewport(Te);r.set(s.x*qe.x,s.y*qe.y,s.x*qe.z,s.y*qe.w),z.viewport(r),G.updateMatrices(ee,Te),a=G.getFrustum(),y(E,I,G.camera,ee,this.type)}G.isPointLightShadow!==!0&&this.type===ei&&g(G,I),G.needsUpdate=!1}c=this.type,m.needsUpdate=!1,t.setRenderTarget(T,M,R)};function g(L,E){let I=e.update(v);f.defines.VSM_SAMPLES!==L.blurSamples&&(f.defines.VSM_SAMPLES=L.blurSamples,h.defines.VSM_SAMPLES=L.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new ja(i.x,i.y)),f.uniforms.shadow_pass.value=L.map.texture,f.uniforms.resolution.value=L.mapSize,f.uniforms.radius.value=L.radius,t.setRenderTarget(L.mapPass),t.clear(),t.renderBufferDirect(E,null,I,f,v,null),h.uniforms.shadow_pass.value=L.mapPass.texture,h.uniforms.resolution.value=L.mapSize,h.uniforms.radius.value=L.radius,t.setRenderTarget(L.map),t.clear(),t.renderBufferDirect(E,null,I,h,v,null)}function _(L,E,I,T){let M=null,R=I.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(R!==void 0)M=R;else if(M=I.isPointLight===!0?l:o,t.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let z=M.uuid,q=E.uuid,Z=u[z];Z===void 0&&(Z={},u[z]=Z);let U=Z[q];U===void 0&&(U=M.clone(),Z[q]=U,E.addEventListener("dispose",C)),M=U}if(M.visible=E.visible,M.wireframe=E.wireframe,T===ei?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:p[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let z=t.properties.get(M);z.light=I}return M}function y(L,E,I,T,M){if(L.visible===!1)return;if(L.layers.test(E.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&M===ei)&&(!L.frustumCulled||a.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,L.matrixWorld);let q=e.update(L),Z=L.material;if(Array.isArray(Z)){let U=q.groups;for(let V=0,ee=U.length;V<ee;V++){let G=U[V],oe=Z[G.materialIndex];if(oe&&oe.visible){let fe=_(L,oe,T,M);L.onBeforeShadow(t,L,E,I,q,fe,G),t.renderBufferDirect(I,null,q,fe,L,G),L.onAfterShadow(t,L,E,I,q,fe,G)}}}else if(Z.visible){let U=_(L,Z,T,M);L.onBeforeShadow(t,L,E,I,q,U,null),t.renderBufferDirect(I,null,q,U,L,null),L.onAfterShadow(t,L,E,I,q,U,null)}}let z=L.children;for(let q=0,Z=z.length;q<Z;q++)y(z[q],E,I,T,M)}function C(L){L.target.removeEventListener("dispose",C);for(let I in u){let T=u[I],M=L.target.uuid;M in T&&(T[M].dispose(),delete T[M])}}}var f2={[Cd]:Ad,[Ed]:Id,[Ld]:Rd,[sr]:wd,[Ad]:Cd,[Id]:Ed,[Rd]:Ld,[wd]:sr};function d2(t,e){function n(){let D=!1,ae=new Dt,se=null,he=new Dt(0,0,0,0);return{setMask:function($){se!==$&&!D&&(t.colorMask($,$,$,$),se=$)},setLocked:function($){D=$},setClear:function($,J,ge,Oe,xt){xt===!0&&($*=Oe,J*=Oe,ge*=Oe),ae.set($,J,ge,Oe),he.equals(ae)===!1&&(t.clearColor($,J,ge,Oe),he.copy(ae))},reset:function(){D=!1,se=null,he.set(-1,0,0,0)}}}function a(){let D=!1,ae=!1,se=null,he=null,$=null;return{setReversed:function(J){if(ae!==J){let ge=e.get("EXT_clip_control");J?ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.ZERO_TO_ONE_EXT):ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.NEGATIVE_ONE_TO_ONE_EXT),ae=J;let Oe=$;$=null,this.setClear(Oe)}},getReversed:function(){return ae},setTest:function(J){J?j(t.DEPTH_TEST):pe(t.DEPTH_TEST)},setMask:function(J){se!==J&&!D&&(t.depthMask(J),se=J)},setFunc:function(J){if(ae&&(J=f2[J]),he!==J){switch(J){case Cd:t.depthFunc(t.NEVER);break;case Ad:t.depthFunc(t.ALWAYS);break;case Ed:t.depthFunc(t.LESS);break;case sr:t.depthFunc(t.LEQUAL);break;case Ld:t.depthFunc(t.EQUAL);break;case wd:t.depthFunc(t.GEQUAL);break;case Id:t.depthFunc(t.GREATER);break;case Rd:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}he=J}},setLocked:function(J){D=J},setClear:function(J){$!==J&&(ae&&(J=1-J),t.clearDepth(J),$=J)},reset:function(){D=!1,se=null,he=null,$=null,ae=!1}}}function i(){let D=!1,ae=null,se=null,he=null,$=null,J=null,ge=null,Oe=null,xt=null;return{setTest:function(at){D||(at?j(t.STENCIL_TEST):pe(t.STENCIL_TEST))},setMask:function(at){ae!==at&&!D&&(t.stencilMask(at),ae=at)},setFunc:function(at,ai,Oa){(se!==at||he!==ai||$!==Oa)&&(t.stencilFunc(at,ai,Oa),se=at,he=ai,$=Oa)},setOp:function(at,ai,Oa){(J!==at||ge!==ai||Oe!==Oa)&&(t.stencilOp(at,ai,Oa),J=at,ge=ai,Oe=Oa)},setLocked:function(at){D=at},setClear:function(at){xt!==at&&(t.clearStencil(at),xt=at)},reset:function(){D=!1,ae=null,se=null,he=null,$=null,J=null,ge=null,Oe=null,xt=null}}}let s=new n,r=new a,o=new i,l=new WeakMap,u=new WeakMap,d={},p={},f=new WeakMap,h=[],x=null,v=!1,m=null,c=null,g=null,_=null,y=null,C=null,L=null,E=new Ye(0,0,0),I=0,T=!1,M=null,R=null,z=null,q=null,Z=null,U=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,ee=0,G=t.getParameter(t.VERSION);G.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(G)[1]),V=ee>=1):G.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),V=ee>=2);let oe=null,fe={},Te=t.getParameter(t.SCISSOR_BOX),qe=t.getParameter(t.VIEWPORT),gt=new Dt().fromArray(Te),Tt=new Dt().fromArray(qe);function nt(D,ae,se,he){let $=new Uint8Array(4),J=t.createTexture();t.bindTexture(D,J),t.texParameteri(D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(D,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let ge=0;ge<se;ge++)D===t.TEXTURE_3D||D===t.TEXTURE_2D_ARRAY?t.texImage3D(ae,0,t.RGBA,1,1,he,0,t.RGBA,t.UNSIGNED_BYTE,$):t.texImage2D(ae+ge,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,$);return J}let K={};K[t.TEXTURE_2D]=nt(t.TEXTURE_2D,t.TEXTURE_2D,1),K[t.TEXTURE_CUBE_MAP]=nt(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[t.TEXTURE_2D_ARRAY]=nt(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),K[t.TEXTURE_3D]=nt(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),j(t.DEPTH_TEST),r.setFunc(sr),Ie(!1),xe(rx),j(t.CULL_FACE),Ct(Ei);function j(D){d[D]!==!0&&(t.enable(D),d[D]=!0)}function pe(D){d[D]!==!1&&(t.disable(D),d[D]=!1)}function De(D,ae){return p[D]!==ae?(t.bindFramebuffer(D,ae),p[D]=ae,D===t.DRAW_FRAMEBUFFER&&(p[t.FRAMEBUFFER]=ae),D===t.FRAMEBUFFER&&(p[t.DRAW_FRAMEBUFFER]=ae),!0):!1}function be(D,ae){let se=h,he=!1;if(D){se=f.get(ae),se===void 0&&(se=[],f.set(ae,se));let $=D.textures;if(se.length!==$.length||se[0]!==t.COLOR_ATTACHMENT0){for(let J=0,ge=$.length;J<ge;J++)se[J]=t.COLOR_ATTACHMENT0+J;se.length=$.length,he=!0}}else se[0]!==t.BACK&&(se[0]=t.BACK,he=!0);he&&t.drawBuffers(se)}function Je(D){return x!==D?(t.useProgram(D),x=D,!0):!1}let cn={[gs]:t.FUNC_ADD,[WM]:t.FUNC_SUBTRACT,[YM]:t.FUNC_REVERSE_SUBTRACT};cn[ZM]=t.MIN,cn[KM]=t.MAX;let w={[JM]:t.ZERO,[QM]:t.ONE,[jM]:t.SRC_COLOR,[id]:t.SRC_ALPHA,[ib]:t.SRC_ALPHA_SATURATE,[nb]:t.DST_COLOR,[eb]:t.DST_ALPHA,[$M]:t.ONE_MINUS_SRC_COLOR,[sd]:t.ONE_MINUS_SRC_ALPHA,[ab]:t.ONE_MINUS_DST_COLOR,[tb]:t.ONE_MINUS_DST_ALPHA,[sb]:t.CONSTANT_COLOR,[rb]:t.ONE_MINUS_CONSTANT_COLOR,[ob]:t.CONSTANT_ALPHA,[lb]:t.ONE_MINUS_CONSTANT_ALPHA};function Ct(D,ae,se,he,$,J,ge,Oe,xt,at){if(D===Ei){v===!0&&(pe(t.BLEND),v=!1);return}if(v===!1&&(j(t.BLEND),v=!0),D!==XM){if(D!==m||at!==T){if((c!==gs||y!==gs)&&(t.blendEquation(t.FUNC_ADD),c=gs,y=gs),at)switch(D){case ir:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case lx:t.blendFunc(t.ONE,t.ONE);break;case ux:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case cx:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case ir:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case lx:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case ux:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cx:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}g=null,_=null,C=null,L=null,E.set(0,0,0),I=0,m=D,T=at}return}$=$||ae,J=J||se,ge=ge||he,(ae!==c||$!==y)&&(t.blendEquationSeparate(cn[ae],cn[$]),c=ae,y=$),(se!==g||he!==_||J!==C||ge!==L)&&(t.blendFuncSeparate(w[se],w[he],w[J],w[ge]),g=se,_=he,C=J,L=ge),(Oe.equals(E)===!1||xt!==I)&&(t.blendColor(Oe.r,Oe.g,Oe.b,xt),E.copy(Oe),I=xt),m=D,T=!1}function Ne(D,ae){D.side===Sa?pe(t.CULL_FACE):j(t.CULL_FACE);let se=D.side===un;ae&&(se=!se),Ie(se),D.blending===ir&&D.transparent===!1?Ct(Ei):Ct(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),r.setFunc(D.depthFunc),r.setTest(D.depthTest),r.setMask(D.depthWrite),s.setMask(D.colorWrite);let he=D.stencilWrite;o.setTest(he),he&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),_e(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?j(t.SAMPLE_ALPHA_TO_COVERAGE):pe(t.SAMPLE_ALPHA_TO_COVERAGE)}function Ie(D){M!==D&&(D?t.frontFace(t.CW):t.frontFace(t.CCW),M=D)}function xe(D){D!==VM?(j(t.CULL_FACE),D!==R&&(D===rx?t.cullFace(t.BACK):D===GM?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):pe(t.CULL_FACE),R=D}function At(D){D!==z&&(V&&t.lineWidth(D),z=D)}function _e(D,ae,se){D?(j(t.POLYGON_OFFSET_FILL),(q!==ae||Z!==se)&&(t.polygonOffset(ae,se),q=ae,Z=se)):pe(t.POLYGON_OFFSET_FILL)}function He(D){D?j(t.SCISSOR_TEST):pe(t.SCISSOR_TEST)}function Kt(D){D===void 0&&(D=t.TEXTURE0+U-1),oe!==D&&(t.activeTexture(D),oe=D)}function Nt(D,ae,se){se===void 0&&(oe===null?se=t.TEXTURE0+U-1:se=oe);let he=fe[se];he===void 0&&(he={type:void 0,texture:void 0},fe[se]=he),(he.type!==D||he.texture!==ae)&&(oe!==se&&(t.activeTexture(se),oe=se),t.bindTexture(D,ae||K[D]),he.type=D,he.texture=ae)}function A(){let D=fe[oe];D!==void 0&&D.type!==void 0&&(t.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function S(){try{t.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function F(){try{t.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Y(){try{t.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Q(){try{t.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function X(){try{t.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Me(){try{t.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ie(){try{t.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ye(){try{t.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ve(){try{t.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ne(){try{t.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ce(D){gt.equals(D)===!1&&(t.scissor(D.x,D.y,D.z,D.w),gt.copy(D))}function Le(D){Tt.equals(D)===!1&&(t.viewport(D.x,D.y,D.z,D.w),Tt.copy(D))}function Se(D,ae){let se=u.get(ae);se===void 0&&(se=new WeakMap,u.set(ae,se));let he=se.get(D);he===void 0&&(he=t.getUniformBlockIndex(ae,D.name),se.set(D,he))}function le(D,ae){let he=u.get(ae).get(D);l.get(ae)!==he&&(t.uniformBlockBinding(ae,he,D.__bindingPointIndex),l.set(ae,he))}function ze(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),r.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),d={},oe=null,fe={},p={},f=new WeakMap,h=[],x=null,v=!1,m=null,c=null,g=null,_=null,y=null,C=null,L=null,E=new Ye(0,0,0),I=0,T=!1,M=null,R=null,z=null,q=null,Z=null,gt.set(0,0,t.canvas.width,t.canvas.height),Tt.set(0,0,t.canvas.width,t.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:j,disable:pe,bindFramebuffer:De,drawBuffers:be,useProgram:Je,setBlending:Ct,setMaterial:Ne,setFlipSided:Ie,setCullFace:xe,setLineWidth:At,setPolygonOffset:_e,setScissorTest:He,activeTexture:Kt,bindTexture:Nt,unbindTexture:A,compressedTexImage2D:S,compressedTexImage3D:F,texImage2D:ve,texImage3D:ne,updateUBOMapping:Se,uniformBlockBinding:le,texStorage2D:ie,texStorage3D:ye,texSubImage2D:Y,texSubImage3D:Q,compressedTexSubImage2D:X,compressedTexSubImage3D:Me,scissor:ce,viewport:Le,reset:ze}}function h2(t,e,n,a,i,s,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Pe,d=new WeakMap,p,f=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(A,S){return h?new OffscreenCanvas(A,S):ou("canvas")}function v(A,S,F){let Y=1,Q=Nt(A);if((Q.width>F||Q.height>F)&&(Y=F/Math.max(Q.width,Q.height)),Y<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let X=Math.floor(Y*Q.width),Me=Math.floor(Y*Q.height);p===void 0&&(p=x(X,Me));let ie=S?x(X,Me):p;return ie.width=X,ie.height=Me,ie.getContext("2d").drawImage(A,0,0,X,Me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+X+"x"+Me+")."),ie}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),A;return A}function m(A){return A.generateMipmaps}function c(A){t.generateMipmap(A)}function g(A){return A.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?t.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function _(A,S,F,Y,Q=!1){if(A!==null){if(t[A]!==void 0)return t[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let X=S;if(S===t.RED&&(F===t.FLOAT&&(X=t.R32F),F===t.HALF_FLOAT&&(X=t.R16F),F===t.UNSIGNED_BYTE&&(X=t.R8)),S===t.RED_INTEGER&&(F===t.UNSIGNED_BYTE&&(X=t.R8UI),F===t.UNSIGNED_SHORT&&(X=t.R16UI),F===t.UNSIGNED_INT&&(X=t.R32UI),F===t.BYTE&&(X=t.R8I),F===t.SHORT&&(X=t.R16I),F===t.INT&&(X=t.R32I)),S===t.RG&&(F===t.FLOAT&&(X=t.RG32F),F===t.HALF_FLOAT&&(X=t.RG16F),F===t.UNSIGNED_BYTE&&(X=t.RG8)),S===t.RG_INTEGER&&(F===t.UNSIGNED_BYTE&&(X=t.RG8UI),F===t.UNSIGNED_SHORT&&(X=t.RG16UI),F===t.UNSIGNED_INT&&(X=t.RG32UI),F===t.BYTE&&(X=t.RG8I),F===t.SHORT&&(X=t.RG16I),F===t.INT&&(X=t.RG32I)),S===t.RGB_INTEGER&&(F===t.UNSIGNED_BYTE&&(X=t.RGB8UI),F===t.UNSIGNED_SHORT&&(X=t.RGB16UI),F===t.UNSIGNED_INT&&(X=t.RGB32UI),F===t.BYTE&&(X=t.RGB8I),F===t.SHORT&&(X=t.RGB16I),F===t.INT&&(X=t.RGB32I)),S===t.RGBA_INTEGER&&(F===t.UNSIGNED_BYTE&&(X=t.RGBA8UI),F===t.UNSIGNED_SHORT&&(X=t.RGBA16UI),F===t.UNSIGNED_INT&&(X=t.RGBA32UI),F===t.BYTE&&(X=t.RGBA8I),F===t.SHORT&&(X=t.RGBA16I),F===t.INT&&(X=t.RGBA32I)),S===t.RGB&&(F===t.UNSIGNED_INT_5_9_9_9_REV&&(X=t.RGB9_E5),F===t.UNSIGNED_INT_10F_11F_11F_REV&&(X=t.R11F_G11F_B10F)),S===t.RGBA){let Me=Q?su:Qe.getTransfer(Y);F===t.FLOAT&&(X=t.RGBA32F),F===t.HALF_FLOAT&&(X=t.RGBA16F),F===t.UNSIGNED_BYTE&&(X=Me===lt?t.SRGB8_ALPHA8:t.RGBA8),F===t.UNSIGNED_SHORT_4_4_4_4&&(X=t.RGBA4),F===t.UNSIGNED_SHORT_5_5_5_1&&(X=t.RGB5_A1)}return(X===t.R16F||X===t.R32F||X===t.RG16F||X===t.RG32F||X===t.RGBA16F||X===t.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function y(A,S){let F;return A?S===null||S===Ts||S===Vo?F=t.DEPTH24_STENCIL8:S===ti?F=t.DEPTH32F_STENCIL8:S===Ho&&(F=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ts||S===Vo?F=t.DEPTH_COMPONENT24:S===ti?F=t.DEPTH_COMPONENT32F:S===Ho&&(F=t.DEPTH_COMPONENT16),F}function C(A,S){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==ya&&A.minFilter!==Nn?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function L(A){let S=A.target;S.removeEventListener("dispose",L),I(S),S.isVideoTexture&&d.delete(S)}function E(A){let S=A.target;S.removeEventListener("dispose",E),M(S)}function I(A){let S=a.get(A);if(S.__webglInit===void 0)return;let F=A.source,Y=f.get(F);if(Y){let Q=Y[S.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&T(A),Object.keys(Y).length===0&&f.delete(F)}a.remove(A)}function T(A){let S=a.get(A);t.deleteTexture(S.__webglTexture);let F=A.source,Y=f.get(F);delete Y[S.__cacheKey],r.memory.textures--}function M(A){let S=a.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),a.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(S.__webglFramebuffer[Y]))for(let Q=0;Q<S.__webglFramebuffer[Y].length;Q++)t.deleteFramebuffer(S.__webglFramebuffer[Y][Q]);else t.deleteFramebuffer(S.__webglFramebuffer[Y]);S.__webglDepthbuffer&&t.deleteRenderbuffer(S.__webglDepthbuffer[Y])}else{if(Array.isArray(S.__webglFramebuffer))for(let Y=0;Y<S.__webglFramebuffer.length;Y++)t.deleteFramebuffer(S.__webglFramebuffer[Y]);else t.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&t.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&t.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Y=0;Y<S.__webglColorRenderbuffer.length;Y++)S.__webglColorRenderbuffer[Y]&&t.deleteRenderbuffer(S.__webglColorRenderbuffer[Y]);S.__webglDepthRenderbuffer&&t.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let F=A.textures;for(let Y=0,Q=F.length;Y<Q;Y++){let X=a.get(F[Y]);X.__webglTexture&&(t.deleteTexture(X.__webglTexture),r.memory.textures--),a.remove(F[Y])}a.remove(A)}let R=0;function z(){R=0}function q(){let A=R;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),R+=1,A}function Z(A){let S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function U(A,S){let F=a.get(A);if(A.isVideoTexture&&He(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&F.__version!==A.version){let Y=A.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(F,A,S);return}}else A.isExternalTexture&&(F.__webglTexture=A.sourceTexture?A.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,F.__webglTexture,t.TEXTURE0+S)}function V(A,S){let F=a.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&F.__version!==A.version){K(F,A,S);return}n.bindTexture(t.TEXTURE_2D_ARRAY,F.__webglTexture,t.TEXTURE0+S)}function ee(A,S){let F=a.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&F.__version!==A.version){K(F,A,S);return}n.bindTexture(t.TEXTURE_3D,F.__webglTexture,t.TEXTURE0+S)}function G(A,S){let F=a.get(A);if(A.version>0&&F.__version!==A.version){j(F,A,S);return}n.bindTexture(t.TEXTURE_CUBE_MAP,F.__webglTexture,t.TEXTURE0+S)}let oe={[rd]:t.REPEAT,[ms]:t.CLAMP_TO_EDGE,[od]:t.MIRRORED_REPEAT},fe={[ya]:t.NEAREST,[_b]:t.NEAREST_MIPMAP_NEAREST,[Eu]:t.NEAREST_MIPMAP_LINEAR,[Nn]:t.LINEAR,[Pd]:t.LINEAR_MIPMAP_NEAREST,[bs]:t.LINEAR_MIPMAP_LINEAR},Te={[Mb]:t.NEVER,[Lb]:t.ALWAYS,[bb]:t.LESS,[Sx]:t.LEQUAL,[Tb]:t.EQUAL,[Eb]:t.GEQUAL,[Cb]:t.GREATER,[Ab]:t.NOTEQUAL};function qe(A,S){if(S.type===ti&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Nn||S.magFilter===Pd||S.magFilter===Eu||S.magFilter===bs||S.minFilter===Nn||S.minFilter===Pd||S.minFilter===Eu||S.minFilter===bs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(A,t.TEXTURE_WRAP_S,oe[S.wrapS]),t.texParameteri(A,t.TEXTURE_WRAP_T,oe[S.wrapT]),(A===t.TEXTURE_3D||A===t.TEXTURE_2D_ARRAY)&&t.texParameteri(A,t.TEXTURE_WRAP_R,oe[S.wrapR]),t.texParameteri(A,t.TEXTURE_MAG_FILTER,fe[S.magFilter]),t.texParameteri(A,t.TEXTURE_MIN_FILTER,fe[S.minFilter]),S.compareFunction&&(t.texParameteri(A,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(A,t.TEXTURE_COMPARE_FUNC,Te[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===ya||S.minFilter!==Eu&&S.minFilter!==bs||S.type===ti&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||a.get(S).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");t.texParameterf(A,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),a.get(S).__currentAnisotropy=S.anisotropy}}}function gt(A,S){let F=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",L));let Y=S.source,Q=f.get(Y);Q===void 0&&(Q={},f.set(Y,Q));let X=Z(S);if(X!==A.__cacheKey){Q[X]===void 0&&(Q[X]={texture:t.createTexture(),usedTimes:0},r.memory.textures++,F=!0),Q[X].usedTimes++;let Me=Q[A.__cacheKey];Me!==void 0&&(Q[A.__cacheKey].usedTimes--,Me.usedTimes===0&&T(S)),A.__cacheKey=X,A.__webglTexture=Q[X].texture}return F}function Tt(A,S,F){return Math.floor(Math.floor(A/F)/S)}function nt(A,S,F,Y){let X=A.updateRanges;if(X.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,S.width,S.height,F,Y,S.data);else{X.sort((ne,ce)=>ne.start-ce.start);let Me=0;for(let ne=1;ne<X.length;ne++){let ce=X[Me],Le=X[ne],Se=ce.start+ce.count,le=Tt(Le.start,S.width,4),ze=Tt(ce.start,S.width,4);Le.start<=Se+1&&le===ze&&Tt(Le.start+Le.count-1,S.width,4)===le?ce.count=Math.max(ce.count,Le.start+Le.count-ce.start):(++Me,X[Me]=Le)}X.length=Me+1;let ie=t.getParameter(t.UNPACK_ROW_LENGTH),ye=t.getParameter(t.UNPACK_SKIP_PIXELS),ve=t.getParameter(t.UNPACK_SKIP_ROWS);t.pixelStorei(t.UNPACK_ROW_LENGTH,S.width);for(let ne=0,ce=X.length;ne<ce;ne++){let Le=X[ne],Se=Math.floor(Le.start/4),le=Math.ceil(Le.count/4),ze=Se%S.width,D=Math.floor(Se/S.width),ae=le,se=1;t.pixelStorei(t.UNPACK_SKIP_PIXELS,ze),t.pixelStorei(t.UNPACK_SKIP_ROWS,D),n.texSubImage2D(t.TEXTURE_2D,0,ze,D,ae,se,F,Y,S.data)}A.clearUpdateRanges(),t.pixelStorei(t.UNPACK_ROW_LENGTH,ie),t.pixelStorei(t.UNPACK_SKIP_PIXELS,ye),t.pixelStorei(t.UNPACK_SKIP_ROWS,ve)}}function K(A,S,F){let Y=t.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Y=t.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Y=t.TEXTURE_3D);let Q=gt(A,S),X=S.source;n.bindTexture(Y,A.__webglTexture,t.TEXTURE0+F);let Me=a.get(X);if(X.version!==Me.__version||Q===!0){n.activeTexture(t.TEXTURE0+F);let ie=Qe.getPrimaries(Qe.workingColorSpace),ye=S.colorSpace===wi?null:Qe.getPrimaries(S.colorSpace),ve=S.colorSpace===wi||ie===ye?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let ne=v(S.image,!1,i.maxTextureSize);ne=Kt(S,ne);let ce=s.convert(S.format,S.colorSpace),Le=s.convert(S.type),Se=_(S.internalFormat,ce,Le,S.colorSpace,S.isVideoTexture);qe(Y,S);let le,ze=S.mipmaps,D=S.isVideoTexture!==!0,ae=Me.__version===void 0||Q===!0,se=X.dataReady,he=C(S,ne);if(S.isDepthTexture)Se=y(S.format===Go,S.type),ae&&(D?n.texStorage2D(t.TEXTURE_2D,1,Se,ne.width,ne.height):n.texImage2D(t.TEXTURE_2D,0,Se,ne.width,ne.height,0,ce,Le,null));else if(S.isDataTexture)if(ze.length>0){D&&ae&&n.texStorage2D(t.TEXTURE_2D,he,Se,ze[0].width,ze[0].height);for(let $=0,J=ze.length;$<J;$++)le=ze[$],D?se&&n.texSubImage2D(t.TEXTURE_2D,$,0,0,le.width,le.height,ce,Le,le.data):n.texImage2D(t.TEXTURE_2D,$,Se,le.width,le.height,0,ce,Le,le.data);S.generateMipmaps=!1}else D?(ae&&n.texStorage2D(t.TEXTURE_2D,he,Se,ne.width,ne.height),se&&nt(S,ne,ce,Le)):n.texImage2D(t.TEXTURE_2D,0,Se,ne.width,ne.height,0,ce,Le,ne.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){D&&ae&&n.texStorage3D(t.TEXTURE_2D_ARRAY,he,Se,ze[0].width,ze[0].height,ne.depth);for(let $=0,J=ze.length;$<J;$++)if(le=ze[$],S.format!==Ma)if(ce!==null)if(D){if(se)if(S.layerUpdates.size>0){let ge=wx(le.width,le.height,S.format,S.type);for(let Oe of S.layerUpdates){let xt=le.data.subarray(Oe*ge/le.data.BYTES_PER_ELEMENT,(Oe+1)*ge/le.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,$,0,0,Oe,le.width,le.height,1,ce,xt)}S.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,$,0,0,0,le.width,le.height,ne.depth,ce,le.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,$,Se,le.width,le.height,ne.depth,0,le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?se&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,$,0,0,0,le.width,le.height,ne.depth,ce,Le,le.data):n.texImage3D(t.TEXTURE_2D_ARRAY,$,Se,le.width,le.height,ne.depth,0,ce,Le,le.data)}else{D&&ae&&n.texStorage2D(t.TEXTURE_2D,he,Se,ze[0].width,ze[0].height);for(let $=0,J=ze.length;$<J;$++)le=ze[$],S.format!==Ma?ce!==null?D?se&&n.compressedTexSubImage2D(t.TEXTURE_2D,$,0,0,le.width,le.height,ce,le.data):n.compressedTexImage2D(t.TEXTURE_2D,$,Se,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?se&&n.texSubImage2D(t.TEXTURE_2D,$,0,0,le.width,le.height,ce,Le,le.data):n.texImage2D(t.TEXTURE_2D,$,Se,le.width,le.height,0,ce,Le,le.data)}else if(S.isDataArrayTexture)if(D){if(ae&&n.texStorage3D(t.TEXTURE_2D_ARRAY,he,Se,ne.width,ne.height,ne.depth),se)if(S.layerUpdates.size>0){let $=wx(ne.width,ne.height,S.format,S.type);for(let J of S.layerUpdates){let ge=ne.data.subarray(J*$/ne.data.BYTES_PER_ELEMENT,(J+1)*$/ne.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,J,ne.width,ne.height,1,ce,Le,ge)}S.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,ce,Le,ne.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,Se,ne.width,ne.height,ne.depth,0,ce,Le,ne.data);else if(S.isData3DTexture)D?(ae&&n.texStorage3D(t.TEXTURE_3D,he,Se,ne.width,ne.height,ne.depth),se&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,ce,Le,ne.data)):n.texImage3D(t.TEXTURE_3D,0,Se,ne.width,ne.height,ne.depth,0,ce,Le,ne.data);else if(S.isFramebufferTexture){if(ae)if(D)n.texStorage2D(t.TEXTURE_2D,he,Se,ne.width,ne.height);else{let $=ne.width,J=ne.height;for(let ge=0;ge<he;ge++)n.texImage2D(t.TEXTURE_2D,ge,Se,$,J,0,ce,Le,null),$>>=1,J>>=1}}else if(ze.length>0){if(D&&ae){let $=Nt(ze[0]);n.texStorage2D(t.TEXTURE_2D,he,Se,$.width,$.height)}for(let $=0,J=ze.length;$<J;$++)le=ze[$],D?se&&n.texSubImage2D(t.TEXTURE_2D,$,0,0,ce,Le,le):n.texImage2D(t.TEXTURE_2D,$,Se,ce,Le,le);S.generateMipmaps=!1}else if(D){if(ae){let $=Nt(ne);n.texStorage2D(t.TEXTURE_2D,he,Se,$.width,$.height)}se&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,ce,Le,ne)}else n.texImage2D(t.TEXTURE_2D,0,Se,ce,Le,ne);m(S)&&c(Y),Me.__version=X.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function j(A,S,F){if(S.image.length!==6)return;let Y=gt(A,S),Q=S.source;n.bindTexture(t.TEXTURE_CUBE_MAP,A.__webglTexture,t.TEXTURE0+F);let X=a.get(Q);if(Q.version!==X.__version||Y===!0){n.activeTexture(t.TEXTURE0+F);let Me=Qe.getPrimaries(Qe.workingColorSpace),ie=S.colorSpace===wi?null:Qe.getPrimaries(S.colorSpace),ye=S.colorSpace===wi||Me===ie?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let ve=S.isCompressedTexture||S.image[0].isCompressedTexture,ne=S.image[0]&&S.image[0].isDataTexture,ce=[];for(let J=0;J<6;J++)!ve&&!ne?ce[J]=v(S.image[J],!0,i.maxCubemapSize):ce[J]=ne?S.image[J].image:S.image[J],ce[J]=Kt(S,ce[J]);let Le=ce[0],Se=s.convert(S.format,S.colorSpace),le=s.convert(S.type),ze=_(S.internalFormat,Se,le,S.colorSpace),D=S.isVideoTexture!==!0,ae=X.__version===void 0||Y===!0,se=Q.dataReady,he=C(S,Le);qe(t.TEXTURE_CUBE_MAP,S);let $;if(ve){D&&ae&&n.texStorage2D(t.TEXTURE_CUBE_MAP,he,ze,Le.width,Le.height);for(let J=0;J<6;J++){$=ce[J].mipmaps;for(let ge=0;ge<$.length;ge++){let Oe=$[ge];S.format!==Ma?Se!==null?D?se&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge,0,0,Oe.width,Oe.height,Se,Oe.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge,ze,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?se&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge,0,0,Oe.width,Oe.height,Se,le,Oe.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge,ze,Oe.width,Oe.height,0,Se,le,Oe.data)}}}else{if($=S.mipmaps,D&&ae){$.length>0&&he++;let J=Nt(ce[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,he,ze,J.width,J.height)}for(let J=0;J<6;J++)if(ne){D?se&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,ce[J].width,ce[J].height,Se,le,ce[J].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,ze,ce[J].width,ce[J].height,0,Se,le,ce[J].data);for(let ge=0;ge<$.length;ge++){let xt=$[ge].image[J].image;D?se&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge+1,0,0,xt.width,xt.height,Se,le,xt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge+1,ze,xt.width,xt.height,0,Se,le,xt.data)}}else{D?se&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Se,le,ce[J]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,ze,Se,le,ce[J]);for(let ge=0;ge<$.length;ge++){let Oe=$[ge];D?se&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge+1,0,0,Se,le,Oe.image[J]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge+1,ze,Se,le,Oe.image[J])}}}m(S)&&c(t.TEXTURE_CUBE_MAP),X.__version=Q.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function pe(A,S,F,Y,Q,X){let Me=s.convert(F.format,F.colorSpace),ie=s.convert(F.type),ye=_(F.internalFormat,Me,ie,F.colorSpace),ve=a.get(S),ne=a.get(F);if(ne.__renderTarget=S,!ve.__hasExternalTextures){let ce=Math.max(1,S.width>>X),Le=Math.max(1,S.height>>X);Q===t.TEXTURE_3D||Q===t.TEXTURE_2D_ARRAY?n.texImage3D(Q,X,ye,ce,Le,S.depth,0,Me,ie,null):n.texImage2D(Q,X,ye,ce,Le,0,Me,ie,null)}n.bindFramebuffer(t.FRAMEBUFFER,A),_e(S)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,Y,Q,ne.__webglTexture,0,At(S)):(Q===t.TEXTURE_2D||Q>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,Y,Q,ne.__webglTexture,X),n.bindFramebuffer(t.FRAMEBUFFER,null)}function De(A,S,F){if(t.bindRenderbuffer(t.RENDERBUFFER,A),S.depthBuffer){let Y=S.depthTexture,Q=Y&&Y.isDepthTexture?Y.type:null,X=y(S.stencilBuffer,Q),Me=S.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ie=At(S);_e(S)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ie,X,S.width,S.height):F?t.renderbufferStorageMultisample(t.RENDERBUFFER,ie,X,S.width,S.height):t.renderbufferStorage(t.RENDERBUFFER,X,S.width,S.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,Me,t.RENDERBUFFER,A)}else{let Y=S.textures;for(let Q=0;Q<Y.length;Q++){let X=Y[Q],Me=s.convert(X.format,X.colorSpace),ie=s.convert(X.type),ye=_(X.internalFormat,Me,ie,X.colorSpace),ve=At(S);F&&_e(S)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,ve,ye,S.width,S.height):_e(S)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ve,ye,S.width,S.height):t.renderbufferStorage(t.RENDERBUFFER,ye,S.width,S.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function be(A,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=a.get(S.depthTexture);Y.__renderTarget=S,(!Y.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),U(S.depthTexture,0);let Q=Y.__webglTexture,X=At(S);if(S.depthTexture.format===Io)_e(S)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,Q,0,X):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,Q,0);else if(S.depthTexture.format===Go)_e(S)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,Q,0,X):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Je(A){let S=a.get(A),F=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){let Y=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Y){let Q=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Y.removeEventListener("dispose",Q)};Y.addEventListener("dispose",Q),S.__depthDisposeCallback=Q}S.__boundDepthTexture=Y}if(A.depthTexture&&!S.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");let Y=A.texture.mipmaps;Y&&Y.length>0?be(S.__webglFramebuffer[0],A):be(S.__webglFramebuffer,A)}else if(F){S.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(n.bindFramebuffer(t.FRAMEBUFFER,S.__webglFramebuffer[Y]),S.__webglDepthbuffer[Y]===void 0)S.__webglDepthbuffer[Y]=t.createRenderbuffer(),De(S.__webglDepthbuffer[Y],A,!1);else{let Q=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,X=S.__webglDepthbuffer[Y];t.bindRenderbuffer(t.RENDERBUFFER,X),t.framebufferRenderbuffer(t.FRAMEBUFFER,Q,t.RENDERBUFFER,X)}}else{let Y=A.texture.mipmaps;if(Y&&Y.length>0?n.bindFramebuffer(t.FRAMEBUFFER,S.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=t.createRenderbuffer(),De(S.__webglDepthbuffer,A,!1);else{let Q=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,X=S.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,X),t.framebufferRenderbuffer(t.FRAMEBUFFER,Q,t.RENDERBUFFER,X)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function cn(A,S,F){let Y=a.get(A);S!==void 0&&pe(Y.__webglFramebuffer,A,A.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),F!==void 0&&Je(A)}function w(A){let S=A.texture,F=a.get(A),Y=a.get(S);A.addEventListener("dispose",E);let Q=A.textures,X=A.isWebGLCubeRenderTarget===!0,Me=Q.length>1;if(Me||(Y.__webglTexture===void 0&&(Y.__webglTexture=t.createTexture()),Y.__version=S.version,r.memory.textures++),X){F.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(S.mipmaps&&S.mipmaps.length>0){F.__webglFramebuffer[ie]=[];for(let ye=0;ye<S.mipmaps.length;ye++)F.__webglFramebuffer[ie][ye]=t.createFramebuffer()}else F.__webglFramebuffer[ie]=t.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){F.__webglFramebuffer=[];for(let ie=0;ie<S.mipmaps.length;ie++)F.__webglFramebuffer[ie]=t.createFramebuffer()}else F.__webglFramebuffer=t.createFramebuffer();if(Me)for(let ie=0,ye=Q.length;ie<ye;ie++){let ve=a.get(Q[ie]);ve.__webglTexture===void 0&&(ve.__webglTexture=t.createTexture(),r.memory.textures++)}if(A.samples>0&&_e(A)===!1){F.__webglMultisampledFramebuffer=t.createFramebuffer(),F.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let ie=0;ie<Q.length;ie++){let ye=Q[ie];F.__webglColorRenderbuffer[ie]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,F.__webglColorRenderbuffer[ie]);let ve=s.convert(ye.format,ye.colorSpace),ne=s.convert(ye.type),ce=_(ye.internalFormat,ve,ne,ye.colorSpace,A.isXRRenderTarget===!0),Le=At(A);t.renderbufferStorageMultisample(t.RENDERBUFFER,Le,ce,A.width,A.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ie,t.RENDERBUFFER,F.__webglColorRenderbuffer[ie])}t.bindRenderbuffer(t.RENDERBUFFER,null),A.depthBuffer&&(F.__webglDepthRenderbuffer=t.createRenderbuffer(),De(F.__webglDepthRenderbuffer,A,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(X){n.bindTexture(t.TEXTURE_CUBE_MAP,Y.__webglTexture),qe(t.TEXTURE_CUBE_MAP,S);for(let ie=0;ie<6;ie++)if(S.mipmaps&&S.mipmaps.length>0)for(let ye=0;ye<S.mipmaps.length;ye++)pe(F.__webglFramebuffer[ie][ye],A,S,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ye);else pe(F.__webglFramebuffer[ie],A,S,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);m(S)&&c(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Me){for(let ie=0,ye=Q.length;ie<ye;ie++){let ve=Q[ie],ne=a.get(ve),ce=t.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ce=A.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ce,ne.__webglTexture),qe(ce,ve),pe(F.__webglFramebuffer,A,ve,t.COLOR_ATTACHMENT0+ie,ce,0),m(ve)&&c(ce)}n.unbindTexture()}else{let ie=t.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ie=A.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ie,Y.__webglTexture),qe(ie,S),S.mipmaps&&S.mipmaps.length>0)for(let ye=0;ye<S.mipmaps.length;ye++)pe(F.__webglFramebuffer[ye],A,S,t.COLOR_ATTACHMENT0,ie,ye);else pe(F.__webglFramebuffer,A,S,t.COLOR_ATTACHMENT0,ie,0);m(S)&&c(ie),n.unbindTexture()}A.depthBuffer&&Je(A)}function Ct(A){let S=A.textures;for(let F=0,Y=S.length;F<Y;F++){let Q=S[F];if(m(Q)){let X=g(A),Me=a.get(Q).__webglTexture;n.bindTexture(X,Me),c(X),n.unbindTexture()}}}let Ne=[],Ie=[];function xe(A){if(A.samples>0){if(_e(A)===!1){let S=A.textures,F=A.width,Y=A.height,Q=t.COLOR_BUFFER_BIT,X=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Me=a.get(A),ie=S.length>1;if(ie)for(let ve=0;ve<S.length;ve++)n.bindFramebuffer(t.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ve,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,Me.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ve,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer);let ye=A.texture.mipmaps;ye&&ye.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let ve=0;ve<S.length;ve++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Q|=t.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Q|=t.STENCIL_BUFFER_BIT)),ie){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Me.__webglColorRenderbuffer[ve]);let ne=a.get(S[ve]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,ne,0)}t.blitFramebuffer(0,0,F,Y,0,0,F,Y,Q,t.NEAREST),l===!0&&(Ne.length=0,Ie.length=0,Ne.push(t.COLOR_ATTACHMENT0+ve),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Ne.push(X),Ie.push(X),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,Ie)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Ne))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),ie)for(let ve=0;ve<S.length;ve++){n.bindFramebuffer(t.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ve,t.RENDERBUFFER,Me.__webglColorRenderbuffer[ve]);let ne=a.get(S[ve]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,Me.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ve,t.TEXTURE_2D,ne,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let S=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[S])}}}function At(A){return Math.min(i.maxSamples,A.samples)}function _e(A){let S=a.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function He(A){let S=r.render.frame;d.get(A)!==S&&(d.set(A,S),A.update())}function Kt(A,S){let F=A.colorSpace,Y=A.format,Q=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||F!==rr&&F!==wi&&(Qe.getTransfer(F)===lt?(Y!==Ma||Q!==aa)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),S}function Nt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(u.width=A.naturalWidth||A.width,u.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(u.width=A.displayWidth,u.height=A.displayHeight):(u.width=A.width,u.height=A.height),u}this.allocateTextureUnit=q,this.resetTextureUnits=z,this.setTexture2D=U,this.setTexture2DArray=V,this.setTexture3D=ee,this.setTextureCube=G,this.rebindTextures=cn,this.setupRenderTarget=w,this.updateRenderTargetMipmap=Ct,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=Je,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=_e}function p2(t,e){function n(a,i=wi){let s,r=Qe.getTransfer(i);if(a===aa)return t.UNSIGNED_BYTE;if(a===Nd)return t.UNSIGNED_SHORT_4_4_4_4;if(a===Bd)return t.UNSIGNED_SHORT_5_5_5_1;if(a===mx)return t.UNSIGNED_INT_5_9_9_9_REV;if(a===gx)return t.UNSIGNED_INT_10F_11F_11F_REV;if(a===hx)return t.BYTE;if(a===px)return t.SHORT;if(a===Ho)return t.UNSIGNED_SHORT;if(a===Od)return t.INT;if(a===Ts)return t.UNSIGNED_INT;if(a===ti)return t.FLOAT;if(a===ko)return t.HALF_FLOAT;if(a===xx)return t.ALPHA;if(a===_x)return t.RGB;if(a===Ma)return t.RGBA;if(a===Io)return t.DEPTH_COMPONENT;if(a===Go)return t.DEPTH_STENCIL;if(a===Lu)return t.RED;if(a===Fd)return t.RED_INTEGER;if(a===yx)return t.RG;if(a===zd)return t.RG_INTEGER;if(a===Hd)return t.RGBA_INTEGER;if(a===wu||a===Iu||a===Ru||a===Du)if(r===lt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(a===wu)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(a===Iu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(a===Ru)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(a===Du)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(a===wu)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(a===Iu)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(a===Ru)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(a===Du)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(a===kd||a===Vd||a===Gd||a===qd)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(a===kd)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(a===Vd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(a===Gd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(a===qd)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(a===Xd||a===Wd||a===Yd)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(a===Xd||a===Wd)return r===lt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(a===Yd)return r===lt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(a===Zd||a===Kd||a===Jd||a===Qd||a===jd||a===$d||a===eh||a===th||a===nh||a===ah||a===ih||a===sh||a===rh||a===oh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(a===Zd)return r===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(a===Kd)return r===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(a===Jd)return r===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(a===Qd)return r===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(a===jd)return r===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(a===$d)return r===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(a===eh)return r===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(a===th)return r===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(a===nh)return r===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(a===ah)return r===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(a===ih)return r===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(a===sh)return r===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(a===rh)return r===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(a===oh)return r===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(a===lh||a===uh||a===ch)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(a===lh)return r===lt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(a===uh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(a===ch)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(a===fh||a===dh||a===hh||a===ph)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(a===fh)return s.COMPRESSED_RED_RGTC1_EXT;if(a===dh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(a===hh)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(a===ph)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return a===Vo?t.UNSIGNED_INT_24_8:t[a]!==void 0?t[a]:null}return{convert:n}}var m2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,g2=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Vx=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){let a=new xu(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=a}}getMesh(e){if(this.texture!==null&&this.mesh===null){let n=e.cameras[0].viewport,a=new ta({vertexShader:m2,fragmentShader:g2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new En(new _u(20,20),a)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gx=class extends Qa{constructor(e,n){super();let a=this,i=null,s=1,r=null,o="local-floor",l=1,u=null,d=null,p=null,f=null,h=null,x=null,v=typeof XRWebGLBinding<"u",m=new Vx,c={},g=n.getContextAttributes(),_=null,y=null,C=[],L=[],E=new Pe,I=null,T=new gn;T.viewport=new Dt;let M=new gn;M.viewport=new Dt;let R=[T,M],z=new Td,q=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let j=C[K];return j===void 0&&(j=new Bo,C[K]=j),j.getTargetRaySpace()},this.getControllerGrip=function(K){let j=C[K];return j===void 0&&(j=new Bo,C[K]=j),j.getGripSpace()},this.getHand=function(K){let j=C[K];return j===void 0&&(j=new Bo,C[K]=j),j.getHandSpace()};function U(K){let j=L.indexOf(K.inputSource);if(j===-1)return;let pe=C[j];pe!==void 0&&(pe.update(K.inputSource,K.frame,u||r),pe.dispatchEvent({type:K.type,data:K.inputSource}))}function V(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",ee);for(let K=0;K<C.length;K++){let j=L[K];j!==null&&(L[K]=null,C[K].disconnect(j))}q=null,Z=null,m.reset();for(let K in c)delete c[K];e.setRenderTarget(_),h=null,f=null,p=null,i=null,y=null,nt.stop(),a.isPresenting=!1,e.setPixelRatio(I),e.setSize(E.width,E.height,!1),a.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,a.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,a.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||r},this.setReferenceSpace=function(K){u=K},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return p===null&&v&&(p=new XRWebGLBinding(i,n)),p},this.getFrame=function(){return x},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(_=e.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",V),i.addEventListener("inputsourceschange",ee),g.xrCompatible!==!0&&await n.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(E),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,De=null,be=null;g.depth&&(be=g.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,pe=g.stencil?Go:Io,De=g.stencil?Vo:Ts);let Je={colorFormat:n.RGBA8,depthFormat:be,scaleFactor:s};p=this.getBinding(),f=p.createProjectionLayer(Je),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new ja(f.textureWidth,f.textureHeight,{format:Ma,type:aa,depthTexture:new gu(f.textureWidth,f.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let pe={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(i,n,pe),i.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new ja(h.framebufferWidth,h.framebufferHeight,{format:Ma,type:aa,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),u=null,r=await i.requestReferenceSpace(o),nt.setContext(i),nt.start(),a.isPresenting=!0,a.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ee(K){for(let j=0;j<K.removed.length;j++){let pe=K.removed[j],De=L.indexOf(pe);De>=0&&(L[De]=null,C[De].disconnect(pe))}for(let j=0;j<K.added.length;j++){let pe=K.added[j],De=L.indexOf(pe);if(De===-1){for(let Je=0;Je<C.length;Je++)if(Je>=L.length){L.push(pe),De=Je;break}else if(L[Je]===null){L[Je]=pe,De=Je;break}if(De===-1)break}let be=C[De];be&&be.connect(pe)}}let G=new B,oe=new B;function fe(K,j,pe){G.setFromMatrixPosition(j.matrixWorld),oe.setFromMatrixPosition(pe.matrixWorld);let De=G.distanceTo(oe),be=j.projectionMatrix.elements,Je=pe.projectionMatrix.elements,cn=be[14]/(be[10]-1),w=be[14]/(be[10]+1),Ct=(be[9]+1)/be[5],Ne=(be[9]-1)/be[5],Ie=(be[8]-1)/be[0],xe=(Je[8]+1)/Je[0],At=cn*Ie,_e=cn*xe,He=De/(-Ie+xe),Kt=He*-Ie;if(j.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Kt),K.translateZ(He),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),be[10]===-1)K.projectionMatrix.copy(j.projectionMatrix),K.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let Nt=cn+He,A=w+He,S=At-Kt,F=_e+(De-Kt),Y=Ct*w/A*Nt,Q=Ne*w/A*Nt;K.projectionMatrix.makePerspective(S,F,Y,Q,Nt,A),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function Te(K,j){j===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(j.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let j=K.near,pe=K.far;m.texture!==null&&(m.depthNear>0&&(j=m.depthNear),m.depthFar>0&&(pe=m.depthFar)),z.near=M.near=T.near=j,z.far=M.far=T.far=pe,(q!==z.near||Z!==z.far)&&(i.updateRenderState({depthNear:z.near,depthFar:z.far}),q=z.near,Z=z.far),z.layers.mask=K.layers.mask|6,T.layers.mask=z.layers.mask&3,M.layers.mask=z.layers.mask&5;let De=K.parent,be=z.cameras;Te(z,De);for(let Je=0;Je<be.length;Je++)Te(be[Je],De);be.length===2?fe(z,T,M):z.projectionMatrix.copy(T.projectionMatrix),qe(K,z,De)};function qe(K,j,pe){pe===null?K.matrix.copy(j.matrixWorld):(K.matrix.copy(pe.matrixWorld),K.matrix.invert(),K.matrix.multiply(j.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(j.projectionMatrix),K.projectionMatrixInverse.copy(j.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Ro*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(f===null&&h===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(K){return c[K]};let gt=null;function Tt(K,j){if(d=j.getViewerPose(u||r),x=j,d!==null){let pe=d.views;h!==null&&(e.setRenderTargetFramebuffer(y,h.framebuffer),e.setRenderTarget(y));let De=!1;pe.length!==z.cameras.length&&(z.cameras.length=0,De=!0);for(let w=0;w<pe.length;w++){let Ct=pe[w],Ne=null;if(h!==null)Ne=h.getViewport(Ct);else{let xe=p.getViewSubImage(f,Ct);Ne=xe.viewport,w===0&&(e.setRenderTargetTextures(y,xe.colorTexture,xe.depthStencilTexture),e.setRenderTarget(y))}let Ie=R[w];Ie===void 0&&(Ie=new gn,Ie.layers.enable(w),Ie.viewport=new Dt,R[w]=Ie),Ie.matrix.fromArray(Ct.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(Ct.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),w===0&&(z.matrix.copy(Ie.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),De===!0&&z.cameras.push(Ie)}let be=i.enabledFeatures;if(be&&be.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){p=a.getBinding();let w=p.getDepthInformation(pe[0]);w&&w.isValid&&w.texture&&m.init(w,i.renderState)}if(be&&be.includes("camera-access")&&v){e.state.unbindTexture(),p=a.getBinding();for(let w=0;w<pe.length;w++){let Ct=pe[w].camera;if(Ct){let Ne=c[Ct];Ne||(Ne=new xu,c[Ct]=Ne);let Ie=p.getCameraImage(Ct);Ne.sourceTexture=Ie}}}}for(let pe=0;pe<C.length;pe++){let De=L[pe],be=C[pe];De!==null&&be!==void 0&&be.update(De,j,u||r)}gt&&gt(K,j),j.detectedPlanes&&a.dispatchEvent({type:"planesdetected",data:j}),x=null}let nt=new aT;nt.setAnimationLoop(Tt),this.setAnimationLoop=function(K){gt=K},this.dispose=function(){}}},dr=new Ua,x2=new Ft;function _2(t,e){function n(m,c){m.matrixAutoUpdate===!0&&m.updateMatrix(),c.value.copy(m.matrix)}function a(m,c){c.color.getRGB(m.fogColor.value,Ax(t)),c.isFog?(m.fogNear.value=c.near,m.fogFar.value=c.far):c.isFogExp2&&(m.fogDensity.value=c.density)}function i(m,c,g,_,y){c.isMeshBasicMaterial||c.isMeshLambertMaterial?s(m,c):c.isMeshToonMaterial?(s(m,c),p(m,c)):c.isMeshPhongMaterial?(s(m,c),d(m,c)):c.isMeshStandardMaterial?(s(m,c),f(m,c),c.isMeshPhysicalMaterial&&h(m,c,y)):c.isMeshMatcapMaterial?(s(m,c),x(m,c)):c.isMeshDepthMaterial?s(m,c):c.isMeshDistanceMaterial?(s(m,c),v(m,c)):c.isMeshNormalMaterial?s(m,c):c.isLineBasicMaterial?(r(m,c),c.isLineDashedMaterial&&o(m,c)):c.isPointsMaterial?l(m,c,g,_):c.isSpriteMaterial?u(m,c):c.isShadowMaterial?(m.color.value.copy(c.color),m.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}function s(m,c){m.opacity.value=c.opacity,c.color&&m.diffuse.value.copy(c.color),c.emissive&&m.emissive.value.copy(c.emissive).multiplyScalar(c.emissiveIntensity),c.map&&(m.map.value=c.map,n(c.map,m.mapTransform)),c.alphaMap&&(m.alphaMap.value=c.alphaMap,n(c.alphaMap,m.alphaMapTransform)),c.bumpMap&&(m.bumpMap.value=c.bumpMap,n(c.bumpMap,m.bumpMapTransform),m.bumpScale.value=c.bumpScale,c.side===un&&(m.bumpScale.value*=-1)),c.normalMap&&(m.normalMap.value=c.normalMap,n(c.normalMap,m.normalMapTransform),m.normalScale.value.copy(c.normalScale),c.side===un&&m.normalScale.value.negate()),c.displacementMap&&(m.displacementMap.value=c.displacementMap,n(c.displacementMap,m.displacementMapTransform),m.displacementScale.value=c.displacementScale,m.displacementBias.value=c.displacementBias),c.emissiveMap&&(m.emissiveMap.value=c.emissiveMap,n(c.emissiveMap,m.emissiveMapTransform)),c.specularMap&&(m.specularMap.value=c.specularMap,n(c.specularMap,m.specularMapTransform)),c.alphaTest>0&&(m.alphaTest.value=c.alphaTest);let g=e.get(c),_=g.envMap,y=g.envMapRotation;_&&(m.envMap.value=_,dr.copy(y),dr.x*=-1,dr.y*=-1,dr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(dr.y*=-1,dr.z*=-1),m.envMapRotation.value.setFromMatrix4(x2.makeRotationFromEuler(dr)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=c.reflectivity,m.ior.value=c.ior,m.refractionRatio.value=c.refractionRatio),c.lightMap&&(m.lightMap.value=c.lightMap,m.lightMapIntensity.value=c.lightMapIntensity,n(c.lightMap,m.lightMapTransform)),c.aoMap&&(m.aoMap.value=c.aoMap,m.aoMapIntensity.value=c.aoMapIntensity,n(c.aoMap,m.aoMapTransform))}function r(m,c){m.diffuse.value.copy(c.color),m.opacity.value=c.opacity,c.map&&(m.map.value=c.map,n(c.map,m.mapTransform))}function o(m,c){m.dashSize.value=c.dashSize,m.totalSize.value=c.dashSize+c.gapSize,m.scale.value=c.scale}function l(m,c,g,_){m.diffuse.value.copy(c.color),m.opacity.value=c.opacity,m.size.value=c.size*g,m.scale.value=_*.5,c.map&&(m.map.value=c.map,n(c.map,m.uvTransform)),c.alphaMap&&(m.alphaMap.value=c.alphaMap,n(c.alphaMap,m.alphaMapTransform)),c.alphaTest>0&&(m.alphaTest.value=c.alphaTest)}function u(m,c){m.diffuse.value.copy(c.color),m.opacity.value=c.opacity,m.rotation.value=c.rotation,c.map&&(m.map.value=c.map,n(c.map,m.mapTransform)),c.alphaMap&&(m.alphaMap.value=c.alphaMap,n(c.alphaMap,m.alphaMapTransform)),c.alphaTest>0&&(m.alphaTest.value=c.alphaTest)}function d(m,c){m.specular.value.copy(c.specular),m.shininess.value=Math.max(c.shininess,1e-4)}function p(m,c){c.gradientMap&&(m.gradientMap.value=c.gradientMap)}function f(m,c){m.metalness.value=c.metalness,c.metalnessMap&&(m.metalnessMap.value=c.metalnessMap,n(c.metalnessMap,m.metalnessMapTransform)),m.roughness.value=c.roughness,c.roughnessMap&&(m.roughnessMap.value=c.roughnessMap,n(c.roughnessMap,m.roughnessMapTransform)),c.envMap&&(m.envMapIntensity.value=c.envMapIntensity)}function h(m,c,g){m.ior.value=c.ior,c.sheen>0&&(m.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),m.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(m.sheenColorMap.value=c.sheenColorMap,n(c.sheenColorMap,m.sheenColorMapTransform)),c.sheenRoughnessMap&&(m.sheenRoughnessMap.value=c.sheenRoughnessMap,n(c.sheenRoughnessMap,m.sheenRoughnessMapTransform))),c.clearcoat>0&&(m.clearcoat.value=c.clearcoat,m.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(m.clearcoatMap.value=c.clearcoatMap,n(c.clearcoatMap,m.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,n(c.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(m.clearcoatNormalMap.value=c.clearcoatNormalMap,n(c.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===un&&m.clearcoatNormalScale.value.negate())),c.dispersion>0&&(m.dispersion.value=c.dispersion),c.iridescence>0&&(m.iridescence.value=c.iridescence,m.iridescenceIOR.value=c.iridescenceIOR,m.iridescenceThicknessMinimum.value=c.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=c.iridescenceThicknessRange[1],c.iridescenceMap&&(m.iridescenceMap.value=c.iridescenceMap,n(c.iridescenceMap,m.iridescenceMapTransform)),c.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=c.iridescenceThicknessMap,n(c.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),c.transmission>0&&(m.transmission.value=c.transmission,m.transmissionSamplerMap.value=g.texture,m.transmissionSamplerSize.value.set(g.width,g.height),c.transmissionMap&&(m.transmissionMap.value=c.transmissionMap,n(c.transmissionMap,m.transmissionMapTransform)),m.thickness.value=c.thickness,c.thicknessMap&&(m.thicknessMap.value=c.thicknessMap,n(c.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=c.attenuationDistance,m.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(m.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(m.anisotropyMap.value=c.anisotropyMap,n(c.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=c.specularIntensity,m.specularColor.value.copy(c.specularColor),c.specularColorMap&&(m.specularColorMap.value=c.specularColorMap,n(c.specularColorMap,m.specularColorMapTransform)),c.specularIntensityMap&&(m.specularIntensityMap.value=c.specularIntensityMap,n(c.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,c){c.matcap&&(m.matcap.value=c.matcap)}function v(m,c){let g=e.get(c).light;m.referencePosition.value.setFromMatrixPosition(g.matrixWorld),m.nearDistance.value=g.shadow.camera.near,m.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:a,refreshMaterialUniforms:i}}function y2(t,e,n,a){let i={},s={},r=[],o=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(g,_){let y=_.program;a.uniformBlockBinding(g,y)}function u(g,_){let y=i[g.id];y===void 0&&(x(g),y=d(g),i[g.id]=y,g.addEventListener("dispose",m));let C=_.program;a.updateUBOMapping(g,C);let L=e.render.frame;s[g.id]!==L&&(f(g),s[g.id]=L)}function d(g){let _=p();g.__bindingPointIndex=_;let y=t.createBuffer(),C=g.__size,L=g.usage;return t.bindBuffer(t.UNIFORM_BUFFER,y),t.bufferData(t.UNIFORM_BUFFER,C,L),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,_,y),y}function p(){for(let g=0;g<o;g++)if(r.indexOf(g)===-1)return r.push(g),g;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(g){let _=i[g.id],y=g.uniforms,C=g.__cache;t.bindBuffer(t.UNIFORM_BUFFER,_);for(let L=0,E=y.length;L<E;L++){let I=Array.isArray(y[L])?y[L]:[y[L]];for(let T=0,M=I.length;T<M;T++){let R=I[T];if(h(R,L,T,C)===!0){let z=R.__offset,q=Array.isArray(R.value)?R.value:[R.value],Z=0;for(let U=0;U<q.length;U++){let V=q[U],ee=v(V);typeof V=="number"||typeof V=="boolean"?(R.__data[0]=V,t.bufferSubData(t.UNIFORM_BUFFER,z+Z,R.__data)):V.isMatrix3?(R.__data[0]=V.elements[0],R.__data[1]=V.elements[1],R.__data[2]=V.elements[2],R.__data[3]=0,R.__data[4]=V.elements[3],R.__data[5]=V.elements[4],R.__data[6]=V.elements[5],R.__data[7]=0,R.__data[8]=V.elements[6],R.__data[9]=V.elements[7],R.__data[10]=V.elements[8],R.__data[11]=0):(V.toArray(R.__data,Z),Z+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,z,R.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function h(g,_,y,C){let L=g.value,E=_+"_"+y;if(C[E]===void 0)return typeof L=="number"||typeof L=="boolean"?C[E]=L:C[E]=L.clone(),!0;{let I=C[E];if(typeof L=="number"||typeof L=="boolean"){if(I!==L)return C[E]=L,!0}else if(I.equals(L)===!1)return I.copy(L),!0}return!1}function x(g){let _=g.uniforms,y=0,C=16;for(let E=0,I=_.length;E<I;E++){let T=Array.isArray(_[E])?_[E]:[_[E]];for(let M=0,R=T.length;M<R;M++){let z=T[M],q=Array.isArray(z.value)?z.value:[z.value];for(let Z=0,U=q.length;Z<U;Z++){let V=q[Z],ee=v(V),G=y%C,oe=G%ee.boundary,fe=G+oe;y+=oe,fe!==0&&C-fe<ee.storage&&(y+=C-fe),z.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=y,y+=ee.storage}}}let L=y%C;return L>0&&(y+=C-L),g.__size=y,g.__cache={},this}function v(g){let _={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(_.boundary=4,_.storage=4):g.isVector2?(_.boundary=8,_.storage=8):g.isVector3||g.isColor?(_.boundary=16,_.storage=12):g.isVector4?(_.boundary=16,_.storage=16):g.isMatrix3?(_.boundary=48,_.storage=48):g.isMatrix4?(_.boundary=64,_.storage=64):g.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",g),_}function m(g){let _=g.target;_.removeEventListener("dispose",m);let y=r.indexOf(_.__bindingPointIndex);r.splice(y,1),t.deleteBuffer(i[_.id]),delete i[_.id],delete s[_.id]}function c(){for(let g in i)t.deleteBuffer(i[g]);r=[],i={},s={}}return{bind:l,update:u,dispose:c}}var yh=class{constructor(e={}){let{canvas:n=wb(),context:a=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let h;if(a!==null){if(typeof WebGLRenderingContext<"u"&&a instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=a.getContextAttributes().alpha}else h=r;let x=new Uint32Array(4),v=new Int32Array(4),m=null,c=null,g=[],_=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,C=!1;this._outputColorSpace=$n;let L=0,E=0,I=null,T=-1,M=null,R=new Dt,z=new Dt,q=null,Z=new Ye(0),U=0,V=n.width,ee=n.height,G=1,oe=null,fe=null,Te=new Dt(0,0,V,ee),qe=new Dt(0,0,V,ee),gt=!1,Tt=new Fo,nt=!1,K=!1,j=new Ft,pe=new B,De=new Dt,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Je=!1;function cn(){return I===null?G:1}let w=a;function Ct(b,P){return n.getContext(b,P)}try{let b={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"180"}`),n.addEventListener("webglcontextlost",se,!1),n.addEventListener("webglcontextrestored",he,!1),n.addEventListener("webglcontextcreationerror",$,!1),w===null){let P="webgl2";if(w=Ct(P,b),w===null)throw Ct(P)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Ne,Ie,xe,At,_e,He,Kt,Nt,A,S,F,Y,Q,X,Me,ie,ye,ve,ne,ce,Le,Se,le,ze;function D(){Ne=new BI(w),Ne.init(),Se=new p2(w,Ne),Ie=new II(w,Ne,e,Se),xe=new d2(w,Ne),Ie.reversedDepthBuffer&&f&&xe.buffers.depth.setReversed(!0),At=new HI(w),_e=new $R,He=new h2(w,Ne,xe,_e,Ie,Se,At),Kt=new DI(y),Nt=new NI(y),A=new WE(w),le=new LI(w,A),S=new FI(w,A,At,le),F=new VI(w,S,A,At),ne=new kI(w,Ie,He),ie=new RI(_e),Y=new jR(y,Kt,Nt,Ne,Ie,le,ie),Q=new _2(y,_e),X=new t2,Me=new o2(Ne),ve=new EI(y,Kt,Nt,xe,F,h,l),ye=new c2(y,F,Ie),ze=new y2(w,At,Ie,xe),ce=new wI(w,Ne,At),Le=new zI(w,Ne,At),At.programs=Y.programs,y.capabilities=Ie,y.extensions=Ne,y.properties=_e,y.renderLists=X,y.shadowMap=ye,y.state=xe,y.info=At}D();let ae=new Gx(y,w);this.xr=ae,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){let b=Ne.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Ne.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(b){b!==void 0&&(G=b,this.setSize(V,ee,!1))},this.getSize=function(b){return b.set(V,ee)},this.setSize=function(b,P,H=!0){if(ae.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=b,ee=P,n.width=Math.floor(b*G),n.height=Math.floor(P*G),H===!0&&(n.style.width=b+"px",n.style.height=P+"px"),this.setViewport(0,0,b,P)},this.getDrawingBufferSize=function(b){return b.set(V*G,ee*G).floor()},this.setDrawingBufferSize=function(b,P,H){V=b,ee=P,G=H,n.width=Math.floor(b*H),n.height=Math.floor(P*H),this.setViewport(0,0,b,P)},this.getCurrentViewport=function(b){return b.copy(R)},this.getViewport=function(b){return b.copy(Te)},this.setViewport=function(b,P,H,k){b.isVector4?Te.set(b.x,b.y,b.z,b.w):Te.set(b,P,H,k),xe.viewport(R.copy(Te).multiplyScalar(G).round())},this.getScissor=function(b){return b.copy(qe)},this.setScissor=function(b,P,H,k){b.isVector4?qe.set(b.x,b.y,b.z,b.w):qe.set(b,P,H,k),xe.scissor(z.copy(qe).multiplyScalar(G).round())},this.getScissorTest=function(){return gt},this.setScissorTest=function(b){xe.setScissorTest(gt=b)},this.setOpaqueSort=function(b){oe=b},this.setTransparentSort=function(b){fe=b},this.getClearColor=function(b){return b.copy(ve.getClearColor())},this.setClearColor=function(){ve.setClearColor(...arguments)},this.getClearAlpha=function(){return ve.getClearAlpha()},this.setClearAlpha=function(){ve.setClearAlpha(...arguments)},this.clear=function(b=!0,P=!0,H=!0){let k=0;if(b){let O=!1;if(I!==null){let te=I.texture.format;O=te===Hd||te===zd||te===Fd}if(O){let te=I.texture.type,ue=te===aa||te===Ts||te===Ho||te===Vo||te===Nd||te===Bd,me=ve.getClearColor(),de=ve.getClearAlpha(),Ee=me.r,Re=me.g,Ce=me.b;ue?(x[0]=Ee,x[1]=Re,x[2]=Ce,x[3]=de,w.clearBufferuiv(w.COLOR,0,x)):(v[0]=Ee,v[1]=Re,v[2]=Ce,v[3]=de,w.clearBufferiv(w.COLOR,0,v))}else k|=w.COLOR_BUFFER_BIT}P&&(k|=w.DEPTH_BUFFER_BIT),H&&(k|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),w.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",se,!1),n.removeEventListener("webglcontextrestored",he,!1),n.removeEventListener("webglcontextcreationerror",$,!1),ve.dispose(),X.dispose(),Me.dispose(),_e.dispose(),Kt.dispose(),Nt.dispose(),F.dispose(),le.dispose(),ze.dispose(),Y.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Oa),ae.removeEventListener("sessionend",Zx),Cs.stop()};function se(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function he(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let b=At.autoReset,P=ye.enabled,H=ye.autoUpdate,k=ye.needsUpdate,O=ye.type;D(),At.autoReset=b,ye.enabled=P,ye.autoUpdate=H,ye.needsUpdate=k,ye.type=O}function $(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function J(b){let P=b.target;P.removeEventListener("dispose",J),ge(P)}function ge(b){Oe(b),_e.remove(b)}function Oe(b){let P=_e.get(b).programs;P!==void 0&&(P.forEach(function(H){Y.releaseProgram(H)}),b.isShaderMaterial&&Y.releaseShaderCache(b))}this.renderBufferDirect=function(b,P,H,k,O,te){P===null&&(P=be);let ue=O.isMesh&&O.matrixWorld.determinant()<0,me=gT(b,P,H,k,O);xe.setMaterial(k,ue);let de=H.index,Ee=1;if(k.wireframe===!0){if(de=S.getWireframeAttribute(H),de===void 0)return;Ee=2}let Re=H.drawRange,Ce=H.attributes.position,Ze=Re.start*Ee,ut=(Re.start+Re.count)*Ee;te!==null&&(Ze=Math.max(Ze,te.start*Ee),ut=Math.min(ut,(te.start+te.count)*Ee)),de!==null?(Ze=Math.max(Ze,0),ut=Math.min(ut,de.count)):Ce!=null&&(Ze=Math.max(Ze,0),ut=Math.min(ut,Ce.count));let Ut=ut-Ze;if(Ut<0||Ut===1/0)return;le.setup(O,k,me,H,de);let Mt,ht=ce;if(de!==null&&(Mt=A.get(de),ht=Le,ht.setIndex(Mt)),O.isMesh)k.wireframe===!0?(xe.setLineWidth(k.wireframeLinewidth*cn()),ht.setMode(w.LINES)):ht.setMode(w.TRIANGLES);else if(O.isLine){let Ae=k.linewidth;Ae===void 0&&(Ae=1),xe.setLineWidth(Ae*cn()),O.isLineSegments?ht.setMode(w.LINES):O.isLineLoop?ht.setMode(w.LINE_LOOP):ht.setMode(w.LINE_STRIP)}else O.isPoints?ht.setMode(w.POINTS):O.isSprite&&ht.setMode(w.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Do("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ht.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Ne.get("WEBGL_multi_draw"))ht.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Ae=O._multiDrawStarts,wt=O._multiDrawCounts,je=O._multiDrawCount,Fn=de?A.get(de).bytesPerElement:1,mr=_e.get(k).currentProgram.getUniforms();for(let zn=0;zn<je;zn++)mr.setValue(w,"_gl_DrawID",zn),ht.render(Ae[zn]/Fn,wt[zn])}else if(O.isInstancedMesh)ht.renderInstances(Ze,Ut,O.count);else if(H.isInstancedBufferGeometry){let Ae=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,wt=Math.min(H.instanceCount,Ae);ht.renderInstances(Ze,Ut,wt)}else ht.render(Ze,Ut)};function xt(b,P,H){b.transparent===!0&&b.side===Sa&&b.forceSinglePass===!1?(b.side=un,b.needsUpdate=!0,Ju(b,P,H),b.side=Ai,b.needsUpdate=!0,Ju(b,P,H),b.side=Sa):Ju(b,P,H)}this.compile=function(b,P,H=null){H===null&&(H=b),c=Me.get(H),c.init(P),_.push(c),H.traverseVisible(function(O){O.isLight&&O.layers.test(P.layers)&&(c.pushLight(O),O.castShadow&&c.pushShadow(O))}),b!==H&&b.traverseVisible(function(O){O.isLight&&O.layers.test(P.layers)&&(c.pushLight(O),O.castShadow&&c.pushShadow(O))}),c.setupLights();let k=new Set;return b.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let te=O.material;if(te)if(Array.isArray(te))for(let ue=0;ue<te.length;ue++){let me=te[ue];xt(me,H,O),k.add(me)}else xt(te,H,O),k.add(te)}),c=_.pop(),k},this.compileAsync=function(b,P,H=null){let k=this.compile(b,P,H);return new Promise(O=>{function te(){if(k.forEach(function(ue){_e.get(ue).currentProgram.isReady()&&k.delete(ue)}),k.size===0){O(b);return}setTimeout(te,10)}Ne.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let at=null;function ai(b){at&&at(b)}function Oa(){Cs.stop()}function Zx(){Cs.start()}let Cs=new aT;Cs.setAnimationLoop(ai),typeof self<"u"&&Cs.setContext(self),this.setAnimationLoop=function(b){at=b,ae.setAnimationLoop(b),b===null?Cs.stop():Cs.start()},ae.addEventListener("sessionstart",Oa),ae.addEventListener("sessionend",Zx),this.render=function(b,P){if(P!==void 0&&P.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(P),P=ae.getCamera()),b.isScene===!0&&b.onBeforeRender(y,b,P,I),c=Me.get(b,_.length),c.init(P),_.push(c),j.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),Tt.setFromProjectionMatrix(j,Da,P.reversedDepth),K=this.localClippingEnabled,nt=ie.init(this.clippingPlanes,K),m=X.get(b,g.length),m.init(),g.push(m),ae.enabled===!0&&ae.isPresenting===!0){let te=y.xr.getDepthSensingMesh();te!==null&&Ch(te,P,-1/0,y.sortObjects)}Ch(b,P,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(oe,fe),Je=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,Je&&ve.addToRenderList(m,b),this.info.render.frame++,nt===!0&&ie.beginShadows();let H=c.state.shadowsArray;ye.render(H,b,P),nt===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset();let k=m.opaque,O=m.transmissive;if(c.setupLights(),P.isArrayCamera){let te=P.cameras;if(O.length>0)for(let ue=0,me=te.length;ue<me;ue++){let de=te[ue];Jx(k,O,b,de)}Je&&ve.render(b);for(let ue=0,me=te.length;ue<me;ue++){let de=te[ue];Kx(m,b,de,de.viewport)}}else O.length>0&&Jx(k,O,b,P),Je&&ve.render(b),Kx(m,b,P);I!==null&&E===0&&(He.updateMultisampleRenderTarget(I),He.updateRenderTargetMipmap(I)),b.isScene===!0&&b.onAfterRender(y,b,P),le.resetDefaultState(),T=-1,M=null,_.pop(),_.length>0?(c=_[_.length-1],nt===!0&&ie.setGlobalState(y.clippingPlanes,c.state.camera)):c=null,g.pop(),g.length>0?m=g[g.length-1]:m=null};function Ch(b,P,H,k){if(b.visible===!1)return;if(b.layers.test(P.layers)){if(b.isGroup)H=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(P);else if(b.isLight)c.pushLight(b),b.castShadow&&c.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Tt.intersectsSprite(b)){k&&De.setFromMatrixPosition(b.matrixWorld).applyMatrix4(j);let ue=F.update(b),me=b.material;me.visible&&m.push(b,ue,me,H,De.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Tt.intersectsObject(b))){let ue=F.update(b),me=b.material;if(k&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),De.copy(b.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),De.copy(ue.boundingSphere.center)),De.applyMatrix4(b.matrixWorld).applyMatrix4(j)),Array.isArray(me)){let de=ue.groups;for(let Ee=0,Re=de.length;Ee<Re;Ee++){let Ce=de[Ee],Ze=me[Ce.materialIndex];Ze&&Ze.visible&&m.push(b,ue,Ze,H,De.z,Ce)}}else me.visible&&m.push(b,ue,me,H,De.z,null)}}let te=b.children;for(let ue=0,me=te.length;ue<me;ue++)Ch(te[ue],P,H,k)}function Kx(b,P,H,k){let O=b.opaque,te=b.transmissive,ue=b.transparent;c.setupLightsView(H),nt===!0&&ie.setGlobalState(y.clippingPlanes,H),k&&xe.viewport(R.copy(k)),O.length>0&&Ku(O,P,H),te.length>0&&Ku(te,P,H),ue.length>0&&Ku(ue,P,H),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function Jx(b,P,H,k){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;c.state.transmissionRenderTarget[k.id]===void 0&&(c.state.transmissionRenderTarget[k.id]=new ja(1,1,{generateMipmaps:!0,type:Ne.has("EXT_color_buffer_half_float")||Ne.has("EXT_color_buffer_float")?ko:aa,minFilter:bs,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qe.workingColorSpace}));let te=c.state.transmissionRenderTarget[k.id],ue=k.viewport||R;te.setSize(ue.z*y.transmissionResolutionScale,ue.w*y.transmissionResolutionScale);let me=y.getRenderTarget(),de=y.getActiveCubeFace(),Ee=y.getActiveMipmapLevel();y.setRenderTarget(te),y.getClearColor(Z),U=y.getClearAlpha(),U<1&&y.setClearColor(16777215,.5),y.clear(),Je&&ve.render(H);let Re=y.toneMapping;y.toneMapping=Li;let Ce=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),c.setupLightsView(k),nt===!0&&ie.setGlobalState(y.clippingPlanes,k),Ku(b,H,k),He.updateMultisampleRenderTarget(te),He.updateRenderTargetMipmap(te),Ne.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let ut=0,Ut=P.length;ut<Ut;ut++){let Mt=P[ut],ht=Mt.object,Ae=Mt.geometry,wt=Mt.material,je=Mt.group;if(wt.side===Sa&&ht.layers.test(k.layers)){let Fn=wt.side;wt.side=un,wt.needsUpdate=!0,Qx(ht,H,k,Ae,wt,je),wt.side=Fn,wt.needsUpdate=!0,Ze=!0}}Ze===!0&&(He.updateMultisampleRenderTarget(te),He.updateRenderTargetMipmap(te))}y.setRenderTarget(me,de,Ee),y.setClearColor(Z,U),Ce!==void 0&&(k.viewport=Ce),y.toneMapping=Re}function Ku(b,P,H){let k=P.isScene===!0?P.overrideMaterial:null;for(let O=0,te=b.length;O<te;O++){let ue=b[O],me=ue.object,de=ue.geometry,Ee=ue.group,Re=ue.material;Re.allowOverride===!0&&k!==null&&(Re=k),me.layers.test(H.layers)&&Qx(me,P,H,de,Re,Ee)}}function Qx(b,P,H,k,O,te){b.onBeforeRender(y,P,H,k,O,te),b.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),O.onBeforeRender(y,P,H,k,b,te),O.transparent===!0&&O.side===Sa&&O.forceSinglePass===!1?(O.side=un,O.needsUpdate=!0,y.renderBufferDirect(H,P,k,O,b,te),O.side=Ai,O.needsUpdate=!0,y.renderBufferDirect(H,P,k,O,b,te),O.side=Sa):y.renderBufferDirect(H,P,k,O,b,te),b.onAfterRender(y,P,H,k,O,te)}function Ju(b,P,H){P.isScene!==!0&&(P=be);let k=_e.get(b),O=c.state.lights,te=c.state.shadowsArray,ue=O.state.version,me=Y.getParameters(b,O.state,te,P,H),de=Y.getProgramCacheKey(me),Ee=k.programs;k.environment=b.isMeshStandardMaterial?P.environment:null,k.fog=P.fog,k.envMap=(b.isMeshStandardMaterial?Nt:Kt).get(b.envMap||k.environment),k.envMapRotation=k.environment!==null&&b.envMap===null?P.environmentRotation:b.envMapRotation,Ee===void 0&&(b.addEventListener("dispose",J),Ee=new Map,k.programs=Ee);let Re=Ee.get(de);if(Re!==void 0){if(k.currentProgram===Re&&k.lightsStateVersion===ue)return $x(b,me),Re}else me.uniforms=Y.getUniforms(b),b.onBeforeCompile(me,y),Re=Y.acquireProgram(me,de),Ee.set(de,Re),k.uniforms=me.uniforms;let Ce=k.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ce.clippingPlanes=ie.uniform),$x(b,me),k.needsLights=_T(b),k.lightsStateVersion=ue,k.needsLights&&(Ce.ambientLightColor.value=O.state.ambient,Ce.lightProbe.value=O.state.probe,Ce.directionalLights.value=O.state.directional,Ce.directionalLightShadows.value=O.state.directionalShadow,Ce.spotLights.value=O.state.spot,Ce.spotLightShadows.value=O.state.spotShadow,Ce.rectAreaLights.value=O.state.rectArea,Ce.ltc_1.value=O.state.rectAreaLTC1,Ce.ltc_2.value=O.state.rectAreaLTC2,Ce.pointLights.value=O.state.point,Ce.pointLightShadows.value=O.state.pointShadow,Ce.hemisphereLights.value=O.state.hemi,Ce.directionalShadowMap.value=O.state.directionalShadowMap,Ce.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ce.spotShadowMap.value=O.state.spotShadowMap,Ce.spotLightMatrix.value=O.state.spotLightMatrix,Ce.spotLightMap.value=O.state.spotLightMap,Ce.pointShadowMap.value=O.state.pointShadowMap,Ce.pointShadowMatrix.value=O.state.pointShadowMatrix),k.currentProgram=Re,k.uniformsList=null,Re}function jx(b){if(b.uniformsList===null){let P=b.currentProgram.getUniforms();b.uniformsList=Yo.seqWithValue(P.seq,b.uniforms)}return b.uniformsList}function $x(b,P){let H=_e.get(b);H.outputColorSpace=P.outputColorSpace,H.batching=P.batching,H.batchingColor=P.batchingColor,H.instancing=P.instancing,H.instancingColor=P.instancingColor,H.instancingMorph=P.instancingMorph,H.skinning=P.skinning,H.morphTargets=P.morphTargets,H.morphNormals=P.morphNormals,H.morphColors=P.morphColors,H.morphTargetsCount=P.morphTargetsCount,H.numClippingPlanes=P.numClippingPlanes,H.numIntersection=P.numClipIntersection,H.vertexAlphas=P.vertexAlphas,H.vertexTangents=P.vertexTangents,H.toneMapping=P.toneMapping}function gT(b,P,H,k,O){P.isScene!==!0&&(P=be),He.resetTextureUnits();let te=P.fog,ue=k.isMeshStandardMaterial?P.environment:null,me=I===null?y.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:rr,de=(k.isMeshStandardMaterial?Nt:Kt).get(k.envMap||ue),Ee=k.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Re=!!H.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Ce=!!H.morphAttributes.position,Ze=!!H.morphAttributes.normal,ut=!!H.morphAttributes.color,Ut=Li;k.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Ut=y.toneMapping);let Mt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ht=Mt!==void 0?Mt.length:0,Ae=_e.get(k),wt=c.state.lights;if(nt===!0&&(K===!0||b!==M)){let yn=b===M&&k.id===T;ie.setState(k,b,yn)}let je=!1;k.version===Ae.__version?(Ae.needsLights&&Ae.lightsStateVersion!==wt.state.version||Ae.outputColorSpace!==me||O.isBatchedMesh&&Ae.batching===!1||!O.isBatchedMesh&&Ae.batching===!0||O.isBatchedMesh&&Ae.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Ae.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Ae.instancing===!1||!O.isInstancedMesh&&Ae.instancing===!0||O.isSkinnedMesh&&Ae.skinning===!1||!O.isSkinnedMesh&&Ae.skinning===!0||O.isInstancedMesh&&Ae.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ae.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ae.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ae.instancingMorph===!1&&O.morphTexture!==null||Ae.envMap!==de||k.fog===!0&&Ae.fog!==te||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==ie.numPlanes||Ae.numIntersection!==ie.numIntersection)||Ae.vertexAlphas!==Ee||Ae.vertexTangents!==Re||Ae.morphTargets!==Ce||Ae.morphNormals!==Ze||Ae.morphColors!==ut||Ae.toneMapping!==Ut||Ae.morphTargetsCount!==ht)&&(je=!0):(je=!0,Ae.__version=k.version);let Fn=Ae.currentProgram;je===!0&&(Fn=Ju(k,P,O));let mr=!1,zn=!1,Ko=!1,It=Fn.getUniforms(),ia=Ae.uniforms;if(xe.useProgram(Fn.program)&&(mr=!0,zn=!0,Ko=!0),k.id!==T&&(T=k.id,zn=!0),mr||M!==b){xe.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),It.setValue(w,"projectionMatrix",b.projectionMatrix),It.setValue(w,"viewMatrix",b.matrixWorldInverse);let Ln=It.map.cameraPosition;Ln!==void 0&&Ln.setValue(w,pe.setFromMatrixPosition(b.matrixWorld)),Ie.logarithmicDepthBuffer&&It.setValue(w,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&It.setValue(w,"isOrthographic",b.isOrthographicCamera===!0),M!==b&&(M=b,zn=!0,Ko=!0)}if(O.isSkinnedMesh){It.setOptional(w,O,"bindMatrix"),It.setOptional(w,O,"bindMatrixInverse");let yn=O.skeleton;yn&&(yn.boneTexture===null&&yn.computeBoneTexture(),It.setValue(w,"boneTexture",yn.boneTexture,He))}O.isBatchedMesh&&(It.setOptional(w,O,"batchingTexture"),It.setValue(w,"batchingTexture",O._matricesTexture,He),It.setOptional(w,O,"batchingIdTexture"),It.setValue(w,"batchingIdTexture",O._indirectTexture,He),It.setOptional(w,O,"batchingColorTexture"),O._colorsTexture!==null&&It.setValue(w,"batchingColorTexture",O._colorsTexture,He));let sa=H.morphAttributes;if((sa.position!==void 0||sa.normal!==void 0||sa.color!==void 0)&&ne.update(O,H,Fn),(zn||Ae.receiveShadow!==O.receiveShadow)&&(Ae.receiveShadow=O.receiveShadow,It.setValue(w,"receiveShadow",O.receiveShadow)),k.isMeshGouraudMaterial&&k.envMap!==null&&(ia.envMap.value=de,ia.flipEnvMap.value=de.isCubeTexture&&de.isRenderTargetTexture===!1?-1:1),k.isMeshStandardMaterial&&k.envMap===null&&P.environment!==null&&(ia.envMapIntensity.value=P.environmentIntensity),zn&&(It.setValue(w,"toneMappingExposure",y.toneMappingExposure),Ae.needsLights&&xT(ia,Ko),te&&k.fog===!0&&Q.refreshFogUniforms(ia,te),Q.refreshMaterialUniforms(ia,k,G,ee,c.state.transmissionRenderTarget[b.id]),Yo.upload(w,jx(Ae),ia,He)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Yo.upload(w,jx(Ae),ia,He),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&It.setValue(w,"center",O.center),It.setValue(w,"modelViewMatrix",O.modelViewMatrix),It.setValue(w,"normalMatrix",O.normalMatrix),It.setValue(w,"modelMatrix",O.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){let yn=k.uniformsGroups;for(let Ln=0,Ah=yn.length;Ln<Ah;Ln++){let As=yn[Ln];ze.update(As,Fn),ze.bind(As,Fn)}}return Fn}function xT(b,P){b.ambientLightColor.needsUpdate=P,b.lightProbe.needsUpdate=P,b.directionalLights.needsUpdate=P,b.directionalLightShadows.needsUpdate=P,b.pointLights.needsUpdate=P,b.pointLightShadows.needsUpdate=P,b.spotLights.needsUpdate=P,b.spotLightShadows.needsUpdate=P,b.rectAreaLights.needsUpdate=P,b.hemisphereLights.needsUpdate=P}function _T(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(b,P,H){let k=_e.get(b);k.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),_e.get(b.texture).__webglTexture=P,_e.get(b.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:H,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,P){let H=_e.get(b);H.__webglFramebuffer=P,H.__useDefaultFramebuffer=P===void 0};let yT=w.createFramebuffer();this.setRenderTarget=function(b,P=0,H=0){I=b,L=P,E=H;let k=!0,O=null,te=!1,ue=!1;if(b){let de=_e.get(b);if(de.__useDefaultFramebuffer!==void 0)xe.bindFramebuffer(w.FRAMEBUFFER,null),k=!1;else if(de.__webglFramebuffer===void 0)He.setupRenderTarget(b);else if(de.__hasExternalTextures)He.rebindTextures(b,_e.get(b.texture).__webglTexture,_e.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Ce=b.depthTexture;if(de.__boundDepthTexture!==Ce){if(Ce!==null&&_e.has(Ce)&&(b.width!==Ce.image.width||b.height!==Ce.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(b)}}let Ee=b.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(ue=!0);let Re=_e.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Re[P])?O=Re[P][H]:O=Re[P],te=!0):b.samples>0&&He.useMultisampledRTT(b)===!1?O=_e.get(b).__webglMultisampledFramebuffer:Array.isArray(Re)?O=Re[H]:O=Re,R.copy(b.viewport),z.copy(b.scissor),q=b.scissorTest}else R.copy(Te).multiplyScalar(G).floor(),z.copy(qe).multiplyScalar(G).floor(),q=gt;if(H!==0&&(O=yT),xe.bindFramebuffer(w.FRAMEBUFFER,O)&&k&&xe.drawBuffers(b,O),xe.viewport(R),xe.scissor(z),xe.setScissorTest(q),te){let de=_e.get(b.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+P,de.__webglTexture,H)}else if(ue){let de=P;for(let Ee=0;Ee<b.textures.length;Ee++){let Re=_e.get(b.textures[Ee]);w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0+Ee,Re.__webglTexture,H,de)}}else if(b!==null&&H!==0){let de=_e.get(b.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,de.__webglTexture,H)}T=-1},this.readRenderTargetPixels=function(b,P,H,k,O,te,ue,me=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let de=_e.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ue!==void 0&&(de=de[ue]),de){xe.bindFramebuffer(w.FRAMEBUFFER,de);try{let Ee=b.textures[me],Re=Ee.format,Ce=Ee.type;if(!Ie.textureFormatReadable(Re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ie.textureTypeReadable(Ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=b.width-k&&H>=0&&H<=b.height-O&&(b.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+me),w.readPixels(P,H,k,O,Se.convert(Re),Se.convert(Ce),te))}finally{let Ee=I!==null?_e.get(I).__webglFramebuffer:null;xe.bindFramebuffer(w.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(b,P,H,k,O,te,ue,me=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let de=_e.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ue!==void 0&&(de=de[ue]),de)if(P>=0&&P<=b.width-k&&H>=0&&H<=b.height-O){xe.bindFramebuffer(w.FRAMEBUFFER,de);let Ee=b.textures[me],Re=Ee.format,Ce=Ee.type;if(!Ie.textureFormatReadable(Re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ie.textureTypeReadable(Ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ze=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,Ze),w.bufferData(w.PIXEL_PACK_BUFFER,te.byteLength,w.STREAM_READ),b.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+me),w.readPixels(P,H,k,O,Se.convert(Re),Se.convert(Ce),0);let ut=I!==null?_e.get(I).__webglFramebuffer:null;xe.bindFramebuffer(w.FRAMEBUFFER,ut);let Ut=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await Ib(w,Ut,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,Ze),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,te),w.deleteBuffer(Ze),w.deleteSync(Ut),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,P=null,H=0){let k=Math.pow(2,-H),O=Math.floor(b.image.width*k),te=Math.floor(b.image.height*k),ue=P!==null?P.x:0,me=P!==null?P.y:0;He.setTexture2D(b,0),w.copyTexSubImage2D(w.TEXTURE_2D,H,0,0,ue,me,O,te),xe.unbindTexture()};let vT=w.createFramebuffer(),ST=w.createFramebuffer();this.copyTextureToTexture=function(b,P,H=null,k=null,O=0,te=null){te===null&&(O!==0?(Do("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),te=O,O=0):te=0);let ue,me,de,Ee,Re,Ce,Ze,ut,Ut,Mt=b.isCompressedTexture?b.mipmaps[te]:b.image;if(H!==null)ue=H.max.x-H.min.x,me=H.max.y-H.min.y,de=H.isBox3?H.max.z-H.min.z:1,Ee=H.min.x,Re=H.min.y,Ce=H.isBox3?H.min.z:0;else{let sa=Math.pow(2,-O);ue=Math.floor(Mt.width*sa),me=Math.floor(Mt.height*sa),b.isDataArrayTexture?de=Mt.depth:b.isData3DTexture?de=Math.floor(Mt.depth*sa):de=1,Ee=0,Re=0,Ce=0}k!==null?(Ze=k.x,ut=k.y,Ut=k.z):(Ze=0,ut=0,Ut=0);let ht=Se.convert(P.format),Ae=Se.convert(P.type),wt;P.isData3DTexture?(He.setTexture3D(P,0),wt=w.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(He.setTexture2DArray(P,0),wt=w.TEXTURE_2D_ARRAY):(He.setTexture2D(P,0),wt=w.TEXTURE_2D),w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,P.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,P.unpackAlignment);let je=w.getParameter(w.UNPACK_ROW_LENGTH),Fn=w.getParameter(w.UNPACK_IMAGE_HEIGHT),mr=w.getParameter(w.UNPACK_SKIP_PIXELS),zn=w.getParameter(w.UNPACK_SKIP_ROWS),Ko=w.getParameter(w.UNPACK_SKIP_IMAGES);w.pixelStorei(w.UNPACK_ROW_LENGTH,Mt.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Mt.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Ee),w.pixelStorei(w.UNPACK_SKIP_ROWS,Re),w.pixelStorei(w.UNPACK_SKIP_IMAGES,Ce);let It=b.isDataArrayTexture||b.isData3DTexture,ia=P.isDataArrayTexture||P.isData3DTexture;if(b.isDepthTexture){let sa=_e.get(b),yn=_e.get(P),Ln=_e.get(sa.__renderTarget),Ah=_e.get(yn.__renderTarget);xe.bindFramebuffer(w.READ_FRAMEBUFFER,Ln.__webglFramebuffer),xe.bindFramebuffer(w.DRAW_FRAMEBUFFER,Ah.__webglFramebuffer);for(let As=0;As<de;As++)It&&(w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,_e.get(b).__webglTexture,O,Ce+As),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,_e.get(P).__webglTexture,te,Ut+As)),w.blitFramebuffer(Ee,Re,ue,me,Ze,ut,ue,me,w.DEPTH_BUFFER_BIT,w.NEAREST);xe.bindFramebuffer(w.READ_FRAMEBUFFER,null),xe.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(O!==0||b.isRenderTargetTexture||_e.has(b)){let sa=_e.get(b),yn=_e.get(P);xe.bindFramebuffer(w.READ_FRAMEBUFFER,vT),xe.bindFramebuffer(w.DRAW_FRAMEBUFFER,ST);for(let Ln=0;Ln<de;Ln++)It?w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,sa.__webglTexture,O,Ce+Ln):w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,sa.__webglTexture,O),ia?w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,yn.__webglTexture,te,Ut+Ln):w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,yn.__webglTexture,te),O!==0?w.blitFramebuffer(Ee,Re,ue,me,Ze,ut,ue,me,w.COLOR_BUFFER_BIT,w.NEAREST):ia?w.copyTexSubImage3D(wt,te,Ze,ut,Ut+Ln,Ee,Re,ue,me):w.copyTexSubImage2D(wt,te,Ze,ut,Ee,Re,ue,me);xe.bindFramebuffer(w.READ_FRAMEBUFFER,null),xe.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else ia?b.isDataTexture||b.isData3DTexture?w.texSubImage3D(wt,te,Ze,ut,Ut,ue,me,de,ht,Ae,Mt.data):P.isCompressedArrayTexture?w.compressedTexSubImage3D(wt,te,Ze,ut,Ut,ue,me,de,ht,Mt.data):w.texSubImage3D(wt,te,Ze,ut,Ut,ue,me,de,ht,Ae,Mt):b.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,te,Ze,ut,ue,me,ht,Ae,Mt.data):b.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,te,Ze,ut,Mt.width,Mt.height,ht,Mt.data):w.texSubImage2D(w.TEXTURE_2D,te,Ze,ut,ue,me,ht,Ae,Mt);w.pixelStorei(w.UNPACK_ROW_LENGTH,je),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Fn),w.pixelStorei(w.UNPACK_SKIP_PIXELS,mr),w.pixelStorei(w.UNPACK_SKIP_ROWS,zn),w.pixelStorei(w.UNPACK_SKIP_IMAGES,Ko),te===0&&P.generateMipmaps&&w.generateMipmap(wt),xe.unbindTexture()},this.initRenderTarget=function(b){_e.get(b).__webglFramebuffer===void 0&&He.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?He.setTextureCube(b,0):b.isData3DTexture?He.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?He.setTexture2DArray(b,0):He.setTexture2D(b,0),xe.unbindTexture()},this.resetState=function(){L=0,E=0,I=null,xe.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Da}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let n=this.getContext();n.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),n.unpackColorSpace=Qe._getUnpackColorSpace()}};var lT={type:"change"},Wx={type:"start"},cT={type:"end"},Sh=new No,uT=new xa,S2=Math.cos(70*Tx.DEG2RAD),Zt=new B,Bn=2*Math.PI,ft={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Xx=1e-6,Mh=class extends Cu{constructor(e,n=null){super(e,n),this.state=ft.NONE,this.target=new B,this.cursor=new B,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Pa.ROTATE,MIDDLE:Pa.DOLLY,RIGHT:Pa.PAN},this.touches={ONE:Ms.ROTATE,TWO:Ms.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new B,this._lastQuaternion=new va,this._lastTargetPosition=new B,this._quat=new va().setFromUnitVectors(e.up,new B(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new zo,this._sphericalDelta=new zo,this._scale=1,this._panOffset=new B,this._rotateStart=new Pe,this._rotateEnd=new Pe,this._rotateDelta=new Pe,this._panStart=new Pe,this._panEnd=new Pe,this._panDelta=new Pe,this._dollyStart=new Pe,this._dollyEnd=new Pe,this._dollyDelta=new Pe,this._dollyDirection=new B,this._mouse=new Pe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=b2.bind(this),this._onPointerDown=M2.bind(this),this._onPointerUp=T2.bind(this),this._onContextMenu=R2.bind(this),this._onMouseWheel=E2.bind(this),this._onKeyDown=L2.bind(this),this._onTouchStart=w2.bind(this),this._onTouchMove=I2.bind(this),this._onMouseDown=C2.bind(this),this._onMouseMove=A2.bind(this),this._interceptControlDown=D2.bind(this),this._interceptControlUp=U2.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(lT),this.update(),this.state=ft.NONE}update(e=null){let n=this.object.position;Zt.copy(n).sub(this.target),Zt.applyQuaternion(this._quat),this._spherical.setFromVector3(Zt),this.autoRotate&&this.state===ft.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let a=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(a)&&isFinite(i)&&(a<-Math.PI?a+=Bn:a>Math.PI&&(a-=Bn),i<-Math.PI?i+=Bn:i>Math.PI&&(i-=Bn),a<=i?this._spherical.theta=Math.max(a,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(a+i)/2?Math.max(a,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=r!=this._spherical.radius}if(Zt.setFromSpherical(this._spherical),Zt.applyQuaternion(this._quatInverse),n.copy(this.target).add(Zt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){let o=Zt.length();r=this._clampDistance(o*this._scale);let l=o-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){let o=new B(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let u=new B(this._mouse.x,this._mouse.y,0);u.unproject(this.object),this.object.position.sub(u).add(o),this.object.updateMatrixWorld(),r=Zt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(Sh.origin.copy(this.object.position),Sh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Sh.direction))<S2?this.object.lookAt(this.target):(uT.setFromNormalAndCoplanarPoint(this.object.up,this.target),Sh.intersectPlane(uT,this.target))))}else if(this.object.isOrthographicCamera){let r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Xx||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Xx||this._lastTargetPosition.distanceToSquared(this.target)>Xx?(this.dispatchEvent(lT),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Bn/60*this.autoRotateSpeed*e:Bn/60/60*this.autoRotateSpeed}_getZoomScale(e){let n=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*n)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,n){Zt.setFromMatrixColumn(n,0),Zt.multiplyScalar(-e),this._panOffset.add(Zt)}_panUp(e,n){this.screenSpacePanning===!0?Zt.setFromMatrixColumn(n,1):(Zt.setFromMatrixColumn(n,0),Zt.crossVectors(this.object.up,Zt)),Zt.multiplyScalar(e),this._panOffset.add(Zt)}_pan(e,n){let a=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;Zt.copy(i).sub(this.target);let s=Zt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/a.clientHeight,this.object.matrix),this._panUp(2*n*s/a.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/a.clientWidth,this.object.matrix),this._panUp(n*(this.object.top-this.object.bottom)/this.object.zoom/a.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,n){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let a=this.domElement.getBoundingClientRect(),i=e-a.left,s=n-a.top,r=a.width,o=a.height;this._mouse.x=i/r*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let n=this.domElement;this._rotateLeft(Bn*this._rotateDelta.x/n.clientHeight),this._rotateUp(Bn*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let n=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),n=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),n=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),n=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),n=!0;break}n&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),a=.5*(e.pageX+n.x),i=.5*(e.pageY+n.y);this._rotateStart.set(a,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),a=.5*(e.pageX+n.x),i=.5*(e.pageY+n.y);this._panStart.set(a,i)}}_handleTouchStartDolly(e){let n=this._getSecondPointerPosition(e),a=e.pageX-n.x,i=e.pageY-n.y,s=Math.sqrt(a*a+i*i);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let a=this._getSecondPointerPosition(e),i=.5*(e.pageX+a.x),s=.5*(e.pageY+a.y);this._rotateEnd.set(i,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let n=this.domElement;this._rotateLeft(Bn*this._rotateDelta.x/n.clientHeight),this._rotateUp(Bn*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),a=.5*(e.pageX+n.x),i=.5*(e.pageY+n.y);this._panEnd.set(a,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let n=this._getSecondPointerPosition(e),a=e.pageX-n.x,i=e.pageY-n.y,s=Math.sqrt(a*a+i*i);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let r=(e.pageX+n.x)*.5,o=(e.pageY+n.y)*.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==e.pointerId){this._pointers.splice(n,1);return}}_isTrackingPointer(e){for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==e.pointerId)return!0;return!1}_trackPointer(e){let n=this._pointerPositions[e.pointerId];n===void 0&&(n=new Pe,this._pointerPositions[e.pointerId]=n),n.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let n=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[n]}_customWheelEvent(e){let n=e.deltaMode,a={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(n){case 1:a.deltaY*=16;break;case 2:a.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(a.deltaY*=10),a}};function M2(t){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(t.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(t)&&(this._addPointer(t),t.pointerType==="touch"?this._onTouchStart(t):this._onMouseDown(t)))}function b2(t){this.enabled!==!1&&(t.pointerType==="touch"?this._onTouchMove(t):this._onMouseMove(t))}function T2(t){switch(this._removePointer(t),this._pointers.length){case 0:this.domElement.releasePointerCapture(t.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(cT),this.state=ft.NONE;break;case 1:let e=this._pointers[0],n=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:n.x,pageY:n.y});break}}function C2(t){let e;switch(t.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Pa.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(t),this.state=ft.DOLLY;break;case Pa.ROTATE:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=ft.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=ft.ROTATE}break;case Pa.PAN:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=ft.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=ft.PAN}break;default:this.state=ft.NONE}this.state!==ft.NONE&&this.dispatchEvent(Wx)}function A2(t){switch(this.state){case ft.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(t);break;case ft.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(t);break;case ft.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(t);break}}function E2(t){this.enabled===!1||this.enableZoom===!1||this.state!==ft.NONE||(t.preventDefault(),this.dispatchEvent(Wx),this._handleMouseWheel(this._customWheelEvent(t)),this.dispatchEvent(cT))}function L2(t){this.enabled!==!1&&this._handleKeyDown(t)}function w2(t){switch(this._trackPointer(t),this._pointers.length){case 1:switch(this.touches.ONE){case Ms.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(t),this.state=ft.TOUCH_ROTATE;break;case Ms.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(t),this.state=ft.TOUCH_PAN;break;default:this.state=ft.NONE}break;case 2:switch(this.touches.TWO){case Ms.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(t),this.state=ft.TOUCH_DOLLY_PAN;break;case Ms.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(t),this.state=ft.TOUCH_DOLLY_ROTATE;break;default:this.state=ft.NONE}break;default:this.state=ft.NONE}this.state!==ft.NONE&&this.dispatchEvent(Wx)}function I2(t){switch(this._trackPointer(t),this.state){case ft.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(t),this.update();break;case ft.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(t),this.update();break;case ft.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(t),this.update();break;case ft.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(t),this.update();break;default:this.state=ft.NONE}}function R2(t){this.enabled!==!1&&t.preventDefault()}function D2(t){t.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function U2(t){t.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Th=Qu(_r());var fT=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),bh=(...t)=>t.filter((e,n,a)=>!!e&&e.trim()!==""&&a.indexOf(e)===n).join(" ").trim();var Pu=Qu(_r());var dT={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};var hT=(0,Pu.forwardRef)(({color:t="currentColor",size:e=24,strokeWidth:n=2,absoluteStrokeWidth:a,className:i="",children:s,iconNode:r,...o},l)=>(0,Pu.createElement)("svg",{ref:l,...dT,width:e,height:e,stroke:t,strokeWidth:a?Number(n)*24/Number(e):n,className:bh("lucide",i),...o},[...r.map(([u,d])=>(0,Pu.createElement)(u,d)),...Array.isArray(s)?s:[s]]));var dt=(t,e)=>{let n=(0,Th.forwardRef)(({className:a,...i},s)=>(0,Th.createElement)(hT,{ref:s,iconNode:e,className:bh(`lucide-${fT(t)}`,a),...i}));return n.displayName=`${t}`,n};var Ou=dt("ArrowUpFromLine",[["path",{d:"m18 9-6-6-6 6",key:"kcunyi"}],["path",{d:"M12 3v14",key:"7cf3v8"}],["path",{d:"M5 21h14",key:"11awu3"}]]);var Nu=dt("Box",[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",key:"hh9hay"}],["path",{d:"m3.3 7 8.7 5 8.7-5",key:"g66t2b"}],["path",{d:"M12 22V12",key:"d0xqtd"}]]);var Bu=dt("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);var Fu=dt("ChevronLeft",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]);var zu=dt("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);var Hu=dt("EyeOff",[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]]);var ku=dt("Eye",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);var Vu=dt("Maximize",[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3",key:"1dcmit"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3",key:"1e4gt3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3",key:"wsl5sc"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3",key:"18trek"}]]);var Gu=dt("Moon",[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]]);var qu=dt("MousePointer2",[["path",{d:"M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z",key:"edeuup"}]]);var Xu=dt("Move",[["path",{d:"M12 2v20",key:"t6zp3m"}],["path",{d:"m15 19-3 3-3-3",key:"11eu04"}],["path",{d:"m19 9 3 3-3 3",key:"1mg7y2"}],["path",{d:"M2 12h20",key:"9i4pu4"}],["path",{d:"m5 9-3 3 3 3",key:"j64kie"}],["path",{d:"m9 5 3-3 3 3",key:"l8vdw6"}]]);var Wu=dt("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);var Yu=dt("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);var Zu=dt("ZoomOut",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65",key:"13gj7c"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11",key:"durymu"}]]);var Yx=new WeakMap,P2="varying vec3 vWorld; void main(){vec4 world=modelMatrix*vec4(position,1.0);vWorld=world.xyz;gl_Position=projectionMatrix*viewMatrix*world;}",O2=`precision highp float; precision highp sampler3D;
uniform sampler3D uVolume; uniform vec3 uSize; varying vec3 vWorld;
void main(){
 vec3 ro=cameraPosition/uSize+0.5; vec3 rd=normalize(vWorld-cameraPosition)/uSize;
 vec3 t0=(vec3(0.0)-ro)/rd; vec3 t1=(vec3(1.0)-ro)/rd;
 vec3 mn=min(t0,t1);vec3 mx=max(t0,t1);
 float near=max(max(mn.x,mn.y),mn.z);float far=min(min(mx.x,mx.y),mx.z);
 near=max(near,0.0);if(far<=near)discard;
 vec4 result=vec4(0.0);float stepSize=(far-near)/192.0;
 for(int i=0;i<192;i++){
  vec3 p=ro+rd*(near+(float(i)+0.5)*stepSize);float density=texture(uVolume,p).r;
  float alpha=density*0.17;vec3 color=vec3(0.20,0.72,0.62)*(0.65+0.35*p.z);
  result.rgb+=(1.0-result.a)*color*alpha;result.a+=(1.0-result.a)*alpha;
  if(result.a>0.98)break;
 }
 if(result.a<0.01)discard;gl_FragColor=result;
}`;function N2({asset:t,theme:e,mode:n,show:a,tool:i,resetToken:s,zoomToken:r}){let o=(0,N.useRef)(null),l=(0,N.useRef)(null),u=(0,N.useRef)(null),[d,p]=(0,N.useState)("");return(0,N.useEffect)(()=>{if(!t||!o.current)return;let f=o.current,h;try{h=new yh({antialias:!0,alpha:!1}),p("")}catch{p("WebGL is unavailable. Try a browser with hardware acceleration.");return}h.setPixelRatio(Math.min(devicePixelRatio,2)),f.appendChild(h.domElement);let x=new mu;x.background=new Ye(e==="Dark"?"#17262e":"#f7f9f8");let v=new gn(32,1,.1,1e5);v.up.set(0,0,1);let m=new Mh(v,h.domElement);m.enableDamping=!0;let c=new B(...t.size),g=new $a;g.setAttribute("position",new _a(t.vertices,3)),g.setIndex(new An(new Uint32Array(t.faces),1)),g.computeVertexNormals(),g.computeBoundingBox();let _=new B;g.boundingBox.getCenter(_),_.sub(c.clone().multiplyScalar(.5));let y=new B;g.boundingBox.getSize(y);let C=Math.max(y.x,y.y,y.z,1);g.translate(-c.x/2,-c.y/2,-c.z/2);let L=new yu({color:"#4bc4ae",roughness:.5,metalness:.08,side:Sa}),E=new En(g,L);x.add(E);let I=Uint8Array.from(atob(t.volume),V=>V.charCodeAt(0)),T=new Po(I,...t.shape);T.format=Lu,T.type=aa,T.minFilter=Nn,T.magFilter=Nn,T.unpackAlignment=1,T.needsUpdate=!0;let M=new ys(c.x,c.y,c.z),R=new ta({vertexShader:P2,fragmentShader:O2,uniforms:{uVolume:{value:T},uSize:{value:c}},side:un,transparent:!0}),z=new En(M,R);x.add(z),x.add(new Mu(16777215,4814186,2.6));let q=new Tu(16777215,2.8);q.position.set(C,-C,C*2),x.add(q);function Z(){m.target.copy(_),v.position.copy(_).add(new B(0,-C*2.2,C*.15)),m.update()}Z(),u.current?.key===t.key&&(v.position.fromArray(u.current.position),m.target.fromArray(u.current.target),m.update()),l.current={orbit:m,camera:v,mesh:E,volume:z,reset:Z,renderer:h},E.visible=a&&n==="Mesh",z.visible=a&&n==="Volume";let U=new ResizeObserver(()=>{let V=f.clientWidth,ee=f.clientHeight;!V||!ee||(h.setSize(V,ee),v.aspect=V/ee,v.updateProjectionMatrix())});return U.observe(f),h.setAnimationLoop(()=>{m.update(),h.render(x,v)}),()=>{u.current={key:t.key,position:v.position.toArray(),target:m.target.toArray()},U.disconnect(),h.setAnimationLoop(null),m.dispose(),g.dispose(),L.dispose(),T.dispose(),M.dispose(),R.dispose(),h.dispose(),h.domElement.remove(),l.current=null}},[t?.key,e]),(0,N.useEffect)(()=>{l.current&&(l.current.mesh.visible=a&&n==="Mesh",l.current.volume.visible=a&&n==="Volume")},[a,n,t?.key,e]),(0,N.useEffect)(()=>{if(l.current){let{orbit:f}=l.current;f.mouseButtons.LEFT=i==="pan"?Pa.PAN:Pa.ROTATE}},[i,t?.key,e]),(0,N.useEffect)(()=>{l.current?.reset()},[s]),(0,N.useEffect)(()=>{if(l.current&&r){let{camera:f,orbit:h}=l.current;f.position.sub(h.target).multiplyScalar(1.2).add(h.target),h.update()}},[r]),N.default.createElement(N.default.Fragment,null,N.default.createElement("div",{ref:o,className:"scene","aria-label":"Interactive vessel reconstruction"}),(!t||d)&&N.default.createElement("p",{className:"canvas-message"},d||"No nonempty vessel surface is available for this model."))}function pT({rows:t=[],canScore:e,onScore:n}){let a=(i,s)=>typeof i=="number"&&Number.isFinite(i)?i.toFixed(s==="hd95_mm"?2:4):"\u2014";return N.default.createElement("section",{className:"results panel"},N.default.createElement("div",{className:"results-heading"},N.default.createElement("h2",null,"Results"),N.default.createElement("button",{className:"text-button",disabled:!e,onClick:n},"Calculate metrics")),N.default.createElement("div",{className:"table-scroll"},N.default.createElement("table",null,N.default.createElement("thead",null,N.default.createElement("tr",null,N.default.createElement("th",null,"Model"),N.default.createElement("th",null,"Dice"),N.default.createElement("th",null,"clDice"),N.default.createElement("th",null,"Recall"),N.default.createElement("th",null,"HD95"))),N.default.createElement("tbody",null,t.map(i=>N.default.createElement("tr",{key:i.model},N.default.createElement("td",null,i.model),["dice","cldice","recall","hd95_mm"].map(s=>N.default.createElement("td",{key:s},a(i[s],s)))))))),N.default.createElement("p",{className:"fine-print"},"Full-volume case metrics \xB7 HD95 in mm"))}function B2(){let[t,e]=(0,N.useState)(()=>window.matchMedia("(prefers-color-scheme: dark)").matches?"Dark":"Light");return(0,N.useEffect)(()=>{let n=window.matchMedia("(prefers-color-scheme: dark)"),a=()=>{e(n.matches?"Dark":"Light")};return a(),n.addEventListener("change",a),()=>n.removeEventListener("change",a)},[]),t}function F2({data:t,setStateValue:e,setTriggerValue:n}){let[a,i]=(0,N.useState)(t.ui),[s,r]=(0,N.useState)(.5),[o,l]=(0,N.useState)(!1),[u,d]=(0,N.useState)("Mesh"),[p,f]=(0,N.useState)("rotate"),[h,x]=(0,N.useState)(!0),[v,m]=(0,N.useState)(0),[c,g]=(0,N.useState)(0),[_,y]=(0,N.useState)(t.ui.index??0),C=(0,N.useRef)(null);(0,N.useEffect)(()=>{i(t.ui),y(t.ui.index??0)},[t.ui]);let L=B2(),E=a.themePreference??"Auto",I=E==="Auto"?L:E;(0,N.useEffect)(()=>{if(a.theme!==I){let U={...a,theme:I};i(U),e("ui",U)}},[a,I,e]);function T(U){M({themePreference:U,theme:U==="Auto"?L:U})}function M(U){let V={...a,...U};i(V),e("ui",V)}function R(U){M({index:Math.max(0,Math.min(t.sliceCount-1,U))})}let z=U=>n("action",U),q=[["rotate","Rotate",qu],["reset","Reset view",Wu],["pan","Pan",Xu],["zoom","Zoom out",Zu],["mesh","Show mesh",Nu],["visibility",h?"Hide vessel":"Show vessel",h?ku:Hu],["fullscreen","Fullscreen",Vu]];function Z(U){U==="reset"?m(V=>V+1):U==="zoom"?g(V=>V+1):U==="visibility"?x(V=>!V):U==="mesh"?d("Mesh"):U==="fullscreen"?C.current?.requestFullscreen?.():f(U)}return N.default.createElement("div",{className:"app-shell","data-theme":I},N.default.createElement("header",{className:"topbar"},N.default.createElement("div",{className:"identity"},N.default.createElement("span",{className:"cornell"},"Cornell Tech"),N.default.createElement("span",{className:"brand"},N.default.createElement("strong",null,"Aortic Vessel Explorer"),N.default.createElement("small",null,"Vessel Segmentation Research Application"))),N.default.createElement("nav",{"aria-label":"Main navigation"},["About","Tutorial","Viewer","Experiments"].map(U=>N.default.createElement("button",{key:U,className:a.page===U?"active":"",onClick:()=>M({page:U})},U))),N.default.createElement("div",{className:"theme-switch","aria-label":"Appearance"},N.default.createElement("button",{type:"button",title:"Follow computer appearance","aria-pressed":E==="Auto",className:E==="Auto"?"selected":"",onClick:()=>T("Auto")},"Auto"),N.default.createElement("button",{type:"button",title:"Light mode","aria-label":"Light mode","aria-pressed":E==="Light",className:E==="Light"?"selected":"",onClick:()=>T("Light")},N.default.createElement(Yu,{size:17})),N.default.createElement("button",{type:"button",title:"Dark mode","aria-label":"Dark mode","aria-pressed":E==="Dark",className:E==="Dark"?"selected":"",onClick:()=>T("Dark")},N.default.createElement(Gu,{size:17})))),a.page==="About"?N.default.createElement("main",{className:"information"},N.default.createElement("h1",null,"Aortic Vessel Explorer"),N.default.createElement("p",{className:"intro"},"Explore 3D vessel reconstructions and compare segmentation models on CT angiography scans."),N.default.createElement("div",{className:"about-columns"},N.default.createElement("section",null,N.default.createElement("h2",null,"Our project"),N.default.createElement("p",null,"We study how centerline-aware training affects segmentation of the aorta and its annotated branches. The MONAI 3D U-Net is trained on the Aortic Vessel Tree dataset using a fixed 39 / 8 / 9 training, validation, and test split."),N.default.createElement("button",{className:"primary",onClick:()=>M({page:"Viewer"})},"Open viewer")),N.default.createElement("section",{className:"panel about-models"},N.default.createElement("h2",null,"Training objectives"),N.default.createElement("p",null,N.default.createElement("b",null,"Baseline"),N.default.createElement("br",null),"Dice + cross-entropy"),N.default.createElement("p",null,N.default.createElement("b",null,"Connectivity-aware"),N.default.createElement("br",null),"Dice + soft-clDice"),N.default.createElement("p",null,N.default.createElement("b",null,"Combined"),N.default.createElement("br",null),"Dice + cross-entropy + soft-clDice"))),N.default.createElement("p",{className:"fine-print authors"},"Maanasi Ganapathy \xB7 Imren More \xB7 Kanta Garg \xB7 Cornell Tech CS 5787")):a.page==="Tutorial"?N.default.createElement("main",{className:"information"},N.default.createElement("h1",null,"Explore your first case"),N.default.createElement("ol",{className:"tutorial"},N.default.createElement("li",null,"Choose a case, or upload a CTA scan with its exported masks."),N.default.createElement("li",null,"Compare Baseline with Combined or Connectivity-aware using the comparison selector."),N.default.createElement("li",null,"Drag the vessel to rotate. Use Pan, Zoom out, Reset view, and Fullscreen in the toolbar."),N.default.createElement("li",null,"Choose Mesh for a surface or Volume for a rendering of the vessel-mask volume."),N.default.createElement("li",null,"Move the shared slice slider and choose Axial, Coronal, or Sagittal."),N.default.createElement("li",null,"Enable the reference outline and adjust overlay opacity to inspect vessel boundaries."),N.default.createElement("li",null,"Calculate metrics to fill the Results table. Higher Dice, clDice, and recall are better. Lower HD95 is better.")),N.default.createElement("p",null,"All masks must share the CTA's voxel grid. 3D views may be downsampled for display. Metrics use full-resolution masks."),N.default.createElement("button",{className:"primary",onClick:()=>M({page:"Viewer"})},"Open viewer")):N.default.createElement("main",{className:"workspace"},N.default.createElement("section",{className:"case-banner"},N.default.createElement("div",{className:"banner-title"},N.default.createElement("h1",null,"Aortic Vessel Explorer"),N.default.createElement("p",null,"Interactive visualization and evaluation of aortic vessel segmentation.")),N.default.createElement("label",{className:"case-select"},"Case",N.default.createElement("select",{"aria-label":"Case",value:a.case,onChange:U=>M({case:U.target.value,index:null})},!t.cases.length&&N.default.createElement("option",{value:""},"No cases available"),t.cases.map(U=>N.default.createElement("option",{key:U.id,value:U.id},U.label))),N.default.createElement(Bu,{className:"select-chevron",size:17})),N.default.createElement("button",{className:"primary upload",onClick:()=>z("upload")},N.default.createElement(Ou,{size:19}),"Upload CT Volume")),t.message?N.default.createElement("div",{className:"empty-state",role:"status"},t.message):a.page==="Experiments"?N.default.createElement(N.default.Fragment,null,N.default.createElement("h2",{className:"experiment-title"},"Selected case comparison"),N.default.createElement(pT,{rows:t.results,canScore:t.canScore,onScore:()=>z("metrics")}),N.default.createElement("p",{className:"fine-print"},"Scores here describe the selected scan. Use full-volume evaluation outputs for dataset-wide comparisons.")):N.default.createElement(N.default.Fragment,null,N.default.createElement("div",{className:"work-grid"},N.default.createElement("div",{className:"left-column"},N.default.createElement("section",{className:"mesh-card panel",ref:C},N.default.createElement(N2,{asset:t.mesh,theme:I,mode:u,show:h,tool:p,resetToken:v,zoomToken:c}),N.default.createElement("div",{className:"mesh-toolbar","aria-label":"3D controls"},q.map(([U,V,ee])=>N.default.createElement("button",{key:U,title:V,"aria-label":V,className:p===U?"selected":"",onClick:()=>Z(U),disabled:!t.mesh},N.default.createElement(ee,{size:19})))),N.default.createElement("label",{className:"mesh-selector"},N.default.createElement("select",{"aria-label":"3D model",value:a.mesh,onChange:U=>M({mesh:U.target.value})},!t.meshOptions?.length&&N.default.createElement("option",null,"No mask"),t.meshOptions?.map(U=>N.default.createElement("option",{value:U.id,key:U.id},U.label)))),N.default.createElement("div",{className:"axis-label",title:"Canonical voxel-axis directions"},"x \xB7 y \xB7 z ",N.default.createElement("span",null,"mm")),N.default.createElement("div",{className:"render-switch"},["Mesh","Volume"].map(U=>N.default.createElement("button",{key:U,className:u===U?"selected":"",onClick:()=>d(U)},U)))),N.default.createElement(pT,{rows:t.results,canScore:t.canScore,onScore:()=>z("metrics")})),N.default.createElement("div",{className:"right-column"},t.panels?.map(U=>N.default.createElement("section",{key:U.name,className:"scan-card panel"},N.default.createElement("h2",null,U.name),N.default.createElement("div",{className:"scan-image"},N.default.createElement("img",{src:t.scan,alt:`${U.name} CTA slice`}),U.overlay&&N.default.createElement("img",{className:"overlay",src:U.overlay,style:{opacity:s},alt:""}),o&&t.reference&&N.default.createElement("img",{className:"overlay",src:t.reference,alt:""})),U.note&&N.default.createElement("p",{className:"fine-print",role:"status"},U.note))))),N.default.createElement("div",{className:"view-controls"},N.default.createElement("label",null,"Compare with",N.default.createElement("select",{"aria-label":"Comparison model",value:a.model,onChange:U=>M({model:U.target.value})},N.default.createElement("option",{value:"combined"},"Combined"),N.default.createElement("option",{value:"connectivity"},"Connectivity-aware"))),N.default.createElement("label",null,"Orientation",N.default.createElement("select",{"aria-label":"Orientation",value:a.plane,onChange:U=>M({plane:U.target.value,index:null})},["Axial","Coronal","Sagittal"].map(U=>N.default.createElement("option",{key:U},U)))),N.default.createElement("div",{className:"slice-controls"},N.default.createElement("button",{"aria-label":"Previous slice",disabled:a.index<=0,onClick:()=>R(a.index-1)},N.default.createElement(Fu,{size:17})),N.default.createElement("label",null,"Slice ",_+1," / ",t.sliceCount,N.default.createElement("input",{"aria-label":"Slice",type:"range",min:"0",max:Math.max(0,t.sliceCount-1),value:_,disabled:t.sliceCount<=1,onChange:U=>y(Number(U.target.value)),onPointerUp:()=>R(_),onKeyUp:()=>R(_),onBlur:()=>{_!==a.index&&R(_)}})),N.default.createElement("button",{"aria-label":"Next slice",disabled:a.index>=t.sliceCount-1,onClick:()=>R(a.index+1)},N.default.createElement(zu,{size:17}))),N.default.createElement("label",{className:"opacity-label"},"Overlay",N.default.createElement("input",{"aria-label":"Overlay opacity",type:"range",min:"0",max:"1",step:".05",value:s,onChange:U=>r(Number(U.target.value))})),N.default.createElement("label",{className:"check"},N.default.createElement("input",{type:"checkbox",checked:o,disabled:!t.reference,onChange:U=>l(U.target.checked)}),"Ground-truth outline")))))}function z2(t){let{parentElement:e,data:n}=t,a=Yx.get(e);return a||(a=(0,mT.createRoot)(e.querySelector(".dashboard-root")),Yx.set(e,a)),a.render(N.default.createElement(F2,{data:n,setStateValue:t.setStateValue,setTriggerValue:t.setTriggerValue})),()=>{a.unmount(),Yx.delete(e)}}export{z2 as default};
/*! Bundled license information:

react/cjs/react.production.js:
  (**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.js:
  (**
   * @license React
   * scheduler.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.js:
  (**
   * @license React
   * react-dom.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom-client.production.js:
  (**
   * @license React
   * react-dom-client.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

lucide-react/dist/esm/shared/src/utils.js:
lucide-react/dist/esm/defaultAttributes.js:
lucide-react/dist/esm/Icon.js:
lucide-react/dist/esm/createLucideIcon.js:
lucide-react/dist/esm/icons/arrow-up-from-line.js:
lucide-react/dist/esm/icons/box.js:
lucide-react/dist/esm/icons/chevron-down.js:
lucide-react/dist/esm/icons/chevron-left.js:
lucide-react/dist/esm/icons/chevron-right.js:
lucide-react/dist/esm/icons/eye-off.js:
lucide-react/dist/esm/icons/eye.js:
lucide-react/dist/esm/icons/maximize.js:
lucide-react/dist/esm/icons/moon.js:
lucide-react/dist/esm/icons/mouse-pointer-2.js:
lucide-react/dist/esm/icons/move.js:
lucide-react/dist/esm/icons/rotate-ccw.js:
lucide-react/dist/esm/icons/sun.js:
lucide-react/dist/esm/icons/zoom-out.js:
lucide-react/dist/esm/lucide-react.js:
  (**
   * @license lucide-react v0.468.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/
