/*!
 * GSAP 3.12.5
 * https://gsap.com
 * 
 * @license Copyright 2024, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license or for Club GSAP members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
 */

!function(t,e){"object"==typeof exports&&"undefined"!=typeof module?e(exports):"function"==typeof define&&define.amd?define(["exports"],e):e((t=t||self).window=t.window||{})}(this,function(e){"use strict";function _inheritsLoose(t,e){t.prototype=Object.create(e.prototype),(t.prototype.constructor=t).__proto__=e}function _assertThisInitialized(t){if(void 0===t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return t}function r(t){return"string"==typeof t}function s(t){return"function"==typeof t}function t(t){return"number"==typeof t}function u(t){return void 0===t}function v(t){return"object"==typeof t}function w(t){return!1!==t}function x(){return"undefined"!=typeof window}function y(t){return s(t)||r(t)}function P(t){return(i=yt(t,ot))&&ze}function Q(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")}function R(t,e){return!e&&console.warn(t)}function S(t,e){return t&&(ot[t]=e)&&i&&(i[t]=e)||ot}function T(){return 0}function ea(t){var e,r,i=t[0];if(v(i)||s(i)||(t=[t]),!(e=(i._gsap||{}).harness)){for(r=gt.length;r--&&!gt[r].targetTest(i););e=gt[r]}for(r=t.length;r--;)t[r]&&(t[r]._gsap||(t[r]._gsap=new Vt(t[r],e)))||t.splice(r,1);return t}function fa(t){return t._gsap||ea(Mt(t))[0]._gsap}function ga(t,e,r){return(r=t[e])&&s(r)?t[e]():u(r)&&t.getAttribute&&t.getAttribute(e)||r}function ha(t,e){return(t=t.split(",")).forEach(e)||t}function ia(t){return Math.round(1e5*t)/1e5||0}function ja(t){return Math.round(1e7*t)/1e7||0}function ka(t,e){var r=e.charAt(0),i=parseFloat(e.substr(2));return t=parseFloat(t),"+"===r?t+i:"-"===r?t-i:"*"===r?t*i:t/i}function la(t,e){for(var r=e.length,i=0;t.indexOf(e[i])<0&&++i<r;);return i<r}function ma(){var t,e,r=dt.length,i=dt.slice(0);for(ct={},t=dt.length=0;t<r;t++)(e=i[t])&&e._lazy&&(e.render(e._lazy[0],e._lazy[1],!0)._lazy=0)}function na(t,e,r,i){dt.length&&!L&&ma(),t.render(e,r,i||L&&e<0&&(t._initted||t._startAt)),dt.length&&!L&&ma()}function oa(t){var e=parseFloat(t);return(e||0===e)&&(t+"").match(at).length<2?e:r(t)?t.trim():t}function pa(t){return t}function qa(t,e){for(var r in e)r in t||(t[r]=e[r]);return t}function ta(t,e){for(var r in e)"__proto__"!==r&&"constructor"!==r&&"prototype"!==r&&(t[r]=v(e[r])?ta(t[r]||(t[r]={}),e[r]):e[r]);return t}function ua(t,e){var r,i={};for(r in t)r in e||(i[r]=t[r]);return i}function va(t){var e=t.parent||I,r=t.keyframes?function _setKeyframeDefaults(i){return function(t,e){for(var r in e)r in t||"duration"===r&&i||"ease"===r||(t[r]=e[r])}}(Z(t.keyframes)):qa;if(w(t.inherit))for(;e;)r(t,e.vars.defaults),e=e.parent||e._dp;return t}function xa(t,e,r,i,n){void 0===r&&(r="_first"),void 0===i&&(i="_last");var a,s=t[i];if(n)for(a=e[n];s&&s[n]>a;)s=s._prev;return s?(e._next=s._next,s._next=e):(e._next=t[r],t[r]=e),e._next?e._next._prev=e:t[i]=e,e._prev=s,e.parent=e._dp=t,e}function ya(t,e,r,i){void 0===r&&(r="_first"),void 0===i&&(i="_last");var n=e._prev,a=e._next;n?n._next=a:t[r]===e&&(t[r]=a),a?a._prev=n:t[i]===e&&(t[i]=n),e._next=e._prev=e.parent=null}function za(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0}function Aa(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var r=t;r;)r._dirty=1,r=r.parent;return t}function Ca(t,e,r,i){return t._startAt&&(L?t._startAt.revert(ht):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,i))}function Ea(t){return t._repeat?Tt(t._tTime,t=t.duration()+t._rDelay)*t:0}function Ga(t,e){return(t-e._start)*e._ts+(0<=e._ts?0:e._dirty?e.totalDuration():e._tDur)}function Ha(t){return t._end=ja(t._start+(t._tDur/Math.abs(t._ts||t._rts||X)||0))}function Ia(t,e){var r=t._dp;return r&&r.smoothChildTiming&&t._ts&&(t._start=ja(r._time-(0<t._ts?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),Ha(t),r._dirty||Aa(r,t)),t}function Ja(t,e){var r;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(r=Ga(t.rawTime(),e),(!e._dur||Ot(0,e.totalDuration(),r)-e._tTime>X)&&e.render(r,!0)),Aa(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(r=t;r._dp;)0<=r.rawTime()&&r.totalTime(r._tTime),r=r._dp;t._zTime=-X}}function Ka(e,r,i,n){return r.parent&&za(r),r._start=ja((t(i)?i:i||e!==I?xt(e,i,r):e._time)+r._delay),r._end=ja(r._start+(r.totalDuration()/Math.abs(r.timeScale())||0)),xa(e,r,"_first","_last",e._sort?"_start":0),bt(r)||(e._recent=r),n||Ja(e,r),e._ts<0&&Ia(e,e._tTime),e}function La(t,e){return(ot.ScrollTrigger||Q("scrollTrigger",e))&&ot.ScrollTrigger.create(e,t)}function Ma(t,e,r,i,n){return Qt(t,e,n),t._initted?!r&&t._pt&&!L&&(t._dur&&!1!==t.vars.lazy||!t._dur&&t.vars.lazy)&&f!==Rt.frame?(dt.push(t),t._lazy=[n,i],1):void 0:1}function Ra(t,e,r,i){var n=t._repeat,a=ja(e)||0,s=t._tTime/t._tDur;return s&&!i&&(t._time*=a/t._dur),t._dur=a,t._tDur=n?n<0?1e10:ja(a*(n+1)+t._rDelay*n):a,0<s&&!i&&Ia(t,t._tTime=t._tDur*s),t.parent&&Ha(t),r||Aa(t.parent,t),t}function Sa(t){return t instanceof Xt?Aa(t):Ra(t,t._dur)}function Va(e,r,i){var n,a,s=t(r[1]),o=(s?2:1)+(e<2?0:1),u=r[o];if(s&&(u.duration=r[1]),u.parent=i,e){for(n=u,a=i;a&&!("immediateRender"in n);)n=a.vars.defaults||{},a=w(a.vars.inherit)&&a.parent;u.immediateRender=w(n.immediateRender),e<2?u.runBackwards=1:u.startAt=r[o-1]}return new $t(r[0],u,r[1+o])}function Wa(t,e){return t||0===t?e(t):e}function Ya(t,e){return r(t)&&(e=st.exec(t))?e[1]:""}function _a(t,e){return t&&v(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&v(t[0]))&&!t.nodeType&&t!==h}function cb(r){return r=Mt(r)[0]||R("Invalid scope")||{},function(t){var e=r.current||r.nativeElement||r;return Mt(t,e.querySelectorAll?e:e===r?R("Invalid scope")||a.createElement("div"):r)}}function db(t){return t.sort(function(){return.5-Math.random()})}function eb(t){if(s(t))return t;var p=v(t)?t:{each:t},_=jt(p.ease),m=p.from||0,g=parseFloat(p.base)||0,y={},e=0<m&&m<1,T=isNaN(m)||e,b=p.axis,w=m,x=m;return r(m)?w=x={center:.5,edges:.5,end:1}[m]||0:!e&&T&&(w=m[0],x=m[1]),function(t,e,r){var i,n,a,s,o,u,h,l,f,d=(r||p).length,c=y[d];if(!c){if(!(f="auto"===p.grid?0:(p.grid||[1,U])[1])){for(h=-U;h<(h=r[f++].getBoundingClientRect().left)&&f<d;);f<d&&f--}for(c=y[d]=[],i=T?Math.min(f,d)*w-.5:m%f,n=f===U?0:T?d*x/f-.5:m/f|0,l=U,u=h=0;u<d;u++)a=u%f-i,s=n-(u/f|0),c[u]=o=b?Math.abs("y"===b?s:a):K(a*a+s*s),h<o&&(h=o),o<l&&(l=o);"random"===m&&db(c),c.max=h-l,c.min=l,c.v=d=(parseFloat(p.amount)||parseFloat(p.each)*(d<f?d-1:b?"y"===b?d/f:f:Math.max(f,d/f))||0)*("edges"===m?-1:1),c.b=d<0?g-d:g,c.u=Ya(p.amount||p.each)||0,_=_&&d<0?Yt(_):_}return d=(c[t]-c.min)/c.max||0,ja(c.b+(_?_(d):d)*c.v)+c.u}}function fb(i){var n=Math.pow(10,((i+"").split(".")[1]||"").length);return function(e){var r=ja(Math.round(parseFloat(e)/i)*i*n);return(r-r%1)/n+(t(e)?0:Ya(e))}}function gb(h,e){var l,f,r=Z(h);return!r&&v(h)&&(l=r=h.radius||U,h.values?(h=Mt(h.values),(f=!t(h[0]))&&(l*=l)):h=fb(h.increment)),Wa(e,r?s(h)?function(t){return f=h(t),Math.abs(f-t)<=l?f:t}:function(e){for(var r,i,n=parseFloat(f?e.x:e),a=parseFloat(f?e.y:0),s=U,o=0,u=h.length;u--;)(r=f?(r=h[u].x-n)*r+(i=h[u].y-a)*i:Math.abs(h[u]-n))<s&&(s=r,o=u);return o=!l||s<=l?h[o]:e,f||o===e||t(e)?o:o+Ya(e)}:fb(h))}function hb(t,e,r,i){return Wa(Z(t)?!e:!0===r?!!(r=0):!i,function(){return Z(t)?t[~~(Math.random()*t.length)]:(r=r||1e-5)&&(i=r<1?Math.pow(10,(r+"").length-2):1)&&Math.floor(Math.round((t-r/2+Math.random()*(e-t+.99*r))/r)*r*i)/i})}function lb(e,r,t){return Wa(t,function(t){return e[~~r(t)]})}function ob(t){for(var e,r,i,n,a=0,s="";~(e=t.indexOf("random(",a));)i=t.indexOf(")",e),n="["===t.charAt(e+7),r=t.substr(e+7,i-e-7).match(n?at:tt),s+=t.substr(a,e-a)+hb(n?r:+r[0],n?0:+r[1],+r[2]||1e-5),a=i+1;return s+t.substr(a,t.length-a)}function rb(t,e,r){var i,n,a,s=t.labels,o=U;for(i in s)(n=s[i]-e)<0==!!r&&n&&o>(n=Math.abs(n))&&(a=i,o=n);return a}function tb(t){return za(t),t.scrollTrigger&&t.scrollTrigger.kill(!!L),t.progress()<1&&Ct(t,"onInterrupt"),t}function wb(t){if(t)if(t=!t.name&&t.default||t,x()||t.headless){var e=t.name,r=s(t),i=e&&!r&&t.init?function(){this._props=[]}:t,n={init:T,render:he,add:Wt,kill:ce,modifier:fe,rawVars:0},a={targetTest:0,get:0,getSetter:ne,aliases:{},register:0};if(Ft(),t!==i){if(pt[e])return;qa(i,qa(ua(t,n),a)),yt(i.prototype,yt(n,ua(t,a))),pt[i.prop=e]=i,t.targetTest&&(gt.push(i),ft[e]=1),e=("css"===e?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}S(e,i),t.register&&t.register(ze,i,_e)}else At.push(t)}function zb(t,e,r){return(6*(t+=t<0?1:1<t?-1:0)<1?e+(r-e)*t*6:t<.5?r:3*t<2?e+(r-e)*(2/3-t)*6:e)*St+.5|0}function Ab(e,r,i){var n,a,s,o,u,h,l,f,d,c,p=e?t(e)?[e>>16,e>>8&St,e&St]:0:zt.black;if(!p){if(","===e.substr(-1)&&(e=e.substr(0,e.length-1)),zt[e])p=zt[e];else if("#"===e.charAt(0)){if(e.length<6&&(e="#"+(n=e.charAt(1))+n+(a=e.charAt(2))+a+(s=e.charAt(3))+s+(5===e.length?e.charAt(4)+e.charAt(4):"")),9===e.length)return[(p=parseInt(e.substr(1,6),16))>>16,p>>8&St,p&St,parseInt(e.substr(7),16)/255];p=[(e=parseInt(e.substr(1),16))>>16,e>>8&St,e&St]}else if("hsl"===e.substr(0,3))if(p=c=e.match(tt),r){if(~e.indexOf("="))return p=e.match(et),i&&p.length<4&&(p[3]=1),p}else o=+p[0]%360/360,u=p[1]/100,n=2*(h=p[2]/100)-(a=h<=.5?h*(u+1):h+u-h*u),3<p.length&&(p[3]*=1),p[0]=zb(o+1/3,n,a),p[1]=zb(o,n,a),p[2]=zb(o-1/3,n,a);else p=e.match(tt)||zt.transparent;p=p.map(Number)}return r&&!c&&(n=p[0]/St,a=p[1]/St,s=p[2]/St,h=((l=Math.max(n,a,s))+(f=Math.min(n,a,s)))/2,l===f?o=u=0:(d=l-f,u=.5<h?d/(2-l-f):d/(l+f),o=l===n?(a-s)/d+(a<s?6:0):l===a?(s-n)/d+2:(n-a)/d+4,o*=60),p[0]=~~(o+.5),p[1]=~~(100*u+.5),p[2]=~~(100*h+.5)),i&&p.length<4&&(p[3]=1),p}function Bb(t){var r=[],i=[],n=-1;return t.split(Et).forEach(function(t){var e=t.match(rt)||[];r.push.apply(r,e),i.push(n+=e.length+1)}),r.c=i,r}function Cb(t,e,r){var i,n,a,s,o="",u=(t+o).match(Et),h=e?"hsla(":"rgba(",l=0;if(!u)return t;if(u=u.map(function(t){return(t=Ab(t,e,1))&&h+(e?t[0]+","+t[1]+"%,"+t[2]+"%,"+t[3]:t.join(","))+")"}),r&&(a=Bb(t),(i=r.c).join(o)!==a.c.join(o)))for(s=(n=t.replace(Et,"1").split(rt)).length-1;l<s;l++)o+=n[l]+(~i.indexOf(l)?u.shift()||h+"0,0,0,0)":(a.length?a:u.length?u:r).shift());if(!n)for(s=(n=t.split(Et)).length-1;l<s;l++)o+=n[l]+u[l];return o+n[s]}function Fb(t){var e,r=t.join(" ");if(Et.lastIndex=0,Et.test(r))return e=Dt.test(r),t[1]=Cb(t[1],e),t[0]=Cb(t[0],e,Bb(t[1])),!0}function Ob(t){var e=(t+"").split("("),r=Lt[e[0]];return r&&1<e.length&&r.config?r.config.apply(null,~t.indexOf("{")?[function _parseObjectInString(t){for(var e,r,i,n={},a=t.substr(1,t.length-3).split(":"),s=a[0],o=1,u=a.length;o<u;o++)r=a[o],e=o!==u-1?r.lastIndexOf(","):r.length,i=r.substr(0,e),n[s]=isNaN(i)?i.replace(Bt,"").trim():+i,s=r.substr(e+1).trim();return n}(e[1])]:function _valueInParentheses(t){var e=t.indexOf("(")+1,r=t.indexOf(")"),i=t.indexOf("(",e);return t.substring(e,~i&&i<r?t.indexOf(")",r+1):r)}(t).split(",").map(oa)):Lt._CE&&It.test(t)?Lt._CE("",t):r}function Qb(t,e){for(var r,i=t._first;i;)i instanceof Xt?Qb(i,e):!i.vars.yoyoEase||i._yoyo&&i._repeat||i._yoyo===e||(i.timeline?Qb(i.timeline,e):(r=i._ease,i._ease=i._yEase,i._yEase=r,i._yoyo=e)),i=i._next}function Sb(t,e,r,i){void 0===r&&(r=function easeOut(t){return 1-e(1-t)}),void 0===i&&(i=function easeInOut(t){return t<.5?e(2*t)/2:1-e(2*(1-t))/2});var n,a={easeIn:e,easeOut:r,easeInOut:i};return ha(t,function(t){for(var e in Lt[t]=ot[t]=a,Lt[n=t.toLowerCase()]=r,a)Lt[n+("easeIn"===e?".in":"easeOut"===e?".out":".inOut")]=Lt[t+"."+e]=a[e]}),a}function Tb(e){return function(t){return t<.5?(1-e(1-2*t))/2:.5+e(2*(t-.5))/2}}function Ub(r,t,e){function Jm(t){return 1===t?1:i*Math.pow(2,-10*t)*H((t-a)*n)+1}var i=1<=t?t:1,n=(e||(r?.3:.45))/(t<1?t:1),a=n/N*(Math.asin(1/i)||0),s="out"===r?Jm:"in"===r?function(t){return 1-Jm(1-t)}:Tb(Jm);return n=N/n,s.config=function(t,e){return Ub(r,t,e)},s}function Vb(e,r){function Rm(t){return t?--t*t*((r+1)*t+r)+1:0}void 0===r&&(r=1.70158);var t="out"===e?Rm:"in"===e?function(t){return 1-Rm(1-t)}:Tb(Rm);return t.config=function(t){return Vb(e,t)},t}var F,L,l,I,h,n,a,i,o,f,d,c,p,_,m,g,b,O,k,M,C,A,z,E,D,B,Y,j,q={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},V={duration:.5,overwrite:!1,delay:0},U=1e8,X=1/U,N=2*Math.PI,G=N/4,W=0,K=Math.sqrt,J=Math.cos,H=Math.sin,$="function"==typeof ArrayBuffer&&ArrayBuffer.isView||function(){},Z=Array.isArray,tt=/(?:-?\.?\d|\.)+/gi,et=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,rt=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,it=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,nt=/[+-]=-?[.\d]+/,at=/[^,'"\[\]\s]+/gi,st=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,ot={},ut={suppressEvents:!0,isStart:!0,kill:!1},ht={suppressEvents:!0,kill:!1},lt={suppressEvents:!0},ft={},dt=[],ct={},pt={},_t={},mt=30,gt=[],vt="",yt=function _merge(t,e){for(var r in e)t[r]=e[r];return t},Tt=function _animationCycle(t,e){var r=Math.floor(t/=e);return t&&r===t?r-1:r},bt=function _isFromOrFromStart(t){var e=t.data;return"isFromStart"===e||"isStart"===e},wt={_start:0,endTime:T,totalDuration:T},xt=function _parsePosition(t,e,i){var n,a,s,o=t.labels,u=t._recent||wt,h=t.duration()>=U?u.endTime(!1):t._dur;return r(e)&&(isNaN(e)||e in o)?(a=e.charAt(0),s="%"===e.substr(-1),n=e.indexOf("="),"<"===a||">"===a?(0<=n&&(e=e.replace(/=/,"")),("<"===a?u._start:u.endTime(0<=u._repeat))+(parseFloat(e.substr(1))||0)*(s?(n<0?u:i).totalDuration()/100:1)):n<0?(e in o||(o[e]=h),o[e]):(a=parseFloat(e.charAt(n-1)+e.substr(n+1)),s&&i&&(a=a/100*(Z(i)?i[0]:i).totalDuration()),1<n?_parsePosition(t,e.substr(0,n-1),i)+a:h+a)):null==e?h:+e},Ot=function _clamp(t,e,r){return r<t?t:e<r?e:r},kt=[].slice,Mt=function toArray(t,e,i){return l&&!e&&l.selector?l.selector(t):!r(t)||i||!n&&Ft()?Z(t)?function _flatten(t,e,i){return void 0===i&&(i=[]),t.forEach(function(t){return r(t)&&!e||_a(t,1)?i.push.apply(i,Mt(t)):i.push(t)})||i}(t,i):_a(t)?kt.call(t,0):t?[t]:[]:kt.call((e||a).querySelectorAll(t),0)},Pt=function mapRange(e,t,r,i,n){var a=t-e,s=i-r;return Wa(n,function(t){return r+((t-e)/a*s||0)})},Ct=function _callback(t,e,r){var i,n,a,s=t.vars,o=s[e],u=l,h=t._ctx;if(o)return i=s[e+"Params"],n=s.callbackScope||t,r&&dt.length&&ma(),h&&(l=h),a=i?o.apply(n,i):o.call(n),l=u,a},At=[],St=255,zt={aqua:[0,St,St],lime:[0,St,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,St],navy:[0,0,128],white:[St,St,St],olive:[128,128,0],yellow:[St,St,0],orange:[St,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[St,0,0],pink:[St,192,203],cyan:[0,St,St],transparent:[St,St,St,0]},Et=function(){var t,e="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b";for(t in zt)e+="|"+t+"\\b";return new RegExp(e+")","gi")}(),Dt=/hsl[a]?\(/,Rt=(k=Date.now,M=500,C=33,A=k(),z=A,D=E=1e3/240,g={time:0,frame:0,tick:function tick(){yl(!0)},deltaRatio:function deltaRatio(t){return b/(1e3/(t||60))},wake:function wake(){o&&(!n&&x()&&(h=n=window,a=h.document||{},ot.gsap=ze,(h.gsapVersions||(h.gsapVersions=[])).push(ze.version),P(i||h.GreenSockGlobals||!h.gsap&&h||{}),At.forEach(wb)),m="undefined"!=typeof requestAnimationFrame&&requestAnimationFrame,p&&g.sleep(),_=m||function(t){return setTimeout(t,D-1e3*g.time+1|0)},c=1,yl(2))},sleep:function sleep(){(m?cancelAnimationFrame:clearTimeout)(p),c=0,_=T},lagSmoothing:function lagSmoothing(t,e){M=t||1/0,C=Math.min(e||33,M)},fps:function fps(t){E=1e3/(t||240),D=1e3*g.time+E},add:function add(n,t,e){var a=t?function(t,e,r,i){n(t,e,r,i),g.remove(a)}:n;return g.remove(n),B[e?"unshift":"push"](a),Ft(),a},remove:function remove(t,e){~(e=B.indexOf(t))&&B.splice(e,1)&&e<=O&&O--},_listeners:B=[]}),Ft=function _wake(){return!c&&Rt.wake()},Lt={},It=/^[\d.\-M][\d.\-,\s]/,Bt=/["']/g,Yt=function _invertEase(e){return function(t){return 1-e(1-t)}},jt=function _parseEase(t,e){return t&&(s(t)?t:Lt[t]||Ob(t))||e};function yl(t){var e,r,i,n,a=k()-z,s=!0===t;if((M<a||a<0)&&(A+=a-C),(0<(e=(i=(z+=a)-A)-D)||s)&&(n=++g.frame,b=i-1e3*g.time,g.time=i/=1e3,D+=e+(E<=e?4:E-e),r=1),s||(p=_(yl)),r)for(O=0;O<B.length;O++)B[O](i,b,n,t)}function gn(t){return t<j?Y*t*t:t<.7272727272727273?Y*Math.pow(t-1.5/2.75,2)+.75:t<.9090909090909092?Y*(t-=2.25/2.75)*t+.9375:Y*Math.pow(t-2.625/2.75,2)+.984375}ha("Linear,Quad,Cubic,Quart,Quint,Strong",function(t,e){var r=e<5?e+1:e;Sb(t+",Power"+(r-1),e?function(t){return Math.pow(t,r)}:function(t){return t},function(t){return 1-Math.pow(1-t,r)},function(t){return t<.5?Math.pow(2*t,r)/2:1-Math.pow(2*(1-t),r)/2})}),Lt.Linear.easeNone=Lt.none=Lt.Linear.easeIn,Sb("Elastic",Ub("in"),Ub("out"),Ub()),Y=7.5625,j=1/2.75,Sb("Bounce",function(t){return 1-gn(1-t)},gn),Sb("Expo",function(t){return t?Math.pow(2,10*(t-1)):0}),Sb("Circ",function(t){return-(K(1-t*t)-1)}),Sb("Sine",function(t){return 1===t?1:1-J(t*G)}),Sb("Back",Vb("in"),Vb("out"),Vb()),Lt.SteppedEase=Lt.steps=ot.SteppedEase={config:function config(t,e){void 0===t&&(t=1);var r=1/t,i=t+(e?0:1),n=e?1:0;return function(t){return((i*Ot(0,.99999999,t)|0)+n)*r}}},V.ease=Lt["quad.out"],ha("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(t){return vt+=t+","+t+"Params,"});var qt,Vt=function GSCache(t,e){this.id=W++,(t._gsap=this).target=t,this.harness=e,this.get=e?e.get:ga,this.set=e?e.getSetter:ne},Ut=((qt=Animation.prototype).delay=function delay(t){return t||0===t?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+t-this._delay),this._delay=t,this):this._delay},qt.duration=function duration(t){return arguments.length?this.totalDuration(0<this._repeat?t+(t+this._rDelay)*this._repeat:t):this.totalDuration()&&this._dur},qt.totalDuration=function totalDuration(t){return arguments.length?(this._dirty=0,Ra(this,this._repeat<0?t:(t-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},qt.totalTime=function totalTime(t,e){if(Ft(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(Ia(this,t),!r._dp||r.parent||Ja(r,this);r&&r.parent;)r.parent._time!==r._start+(0<=r._ts?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(0<this._ts&&t<this._tDur||this._ts<0&&0<t||!this._tDur&&!t)&&Ka(this._dp,this,this._start-this._delay)}return(this._tTime!==t||!this._dur&&!e||this._initted&&Math.abs(this._zTime)===X||!t&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=t),na(this,t,e)),this},qt.time=function time(t,e){return arguments.length?this.totalTime(Math.min(this.totalDuration(),t+Ea(this))%(this._dur+this._rDelay)||(t?this._dur:0),e):this._time},qt.totalProgress=function totalProgress(t,e){return arguments.length?this.totalTime(this.totalDuration()*t,e):this.totalDuration()?Math.min(1,this._tTime/this._tDur):0<this.rawTime()?1:0},qt.progress=function progress(t,e){return arguments.length?this.totalTime(this.duration()*(!this._yoyo||1&this.iteration()?t:1-t)+Ea(this),e):this.duration()?Math.min(1,this._time/this._dur):0<this.rawTime()?1:0},qt.iteration=function iteration(t,e){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(t-1)*r,e):this._repeat?Tt(this._tTime,r)+1:1},qt.timeScale=function timeScale(t,e){if(!arguments.length)return this._rts===-X?0:this._rts;if(this._rts===t)return this;var r=this.parent&&this._ts?Ga(this.parent._time,this):this._tTime;return this._rts=+t||0,this._ts=this._ps||t===-X?0:this._rts,this.totalTime(Ot(-Math.abs(this._delay),this._tDur,r),!1!==e),Ha(this),function _recacheAncestors(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t}(this)},qt.paused=function paused(t){return arguments.length?(this._ps!==t&&((this._ps=t)?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(Ft(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,1===this.progress()&&Math.abs(this._zTime)!==X&&(this._tTime-=X)))),this):this._ps},qt.startTime=function startTime(t){if(arguments.length){this._start=t;var e=this.parent||this._dp;return!e||!e._sort&&this.parent||Ka(e,this,t-this._delay),this}return this._start},qt.endTime=function endTime(t){return this._start+(w(t)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},qt.rawTime=function rawTime(t){var e=this.parent||this._dp;return e?t&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Ga(e.rawTime(t),this):this._tTime:this._tTime},qt.revert=function revert(t){void 0===t&&(t=lt);var e=L;return L=t,(this._initted||this._startAt)&&(this.timeline&&this.timeline.revert(t),this.totalTime(-.01,t.suppressEvents)),"nested"!==this.data&&!1!==t.kill&&this.kill(),L=e,this},qt.globalTime=function globalTime(t){for(var e=this,r=arguments.length?t:e.rawTime();e;)r=e._start+r/(Math.abs(e._ts)||1),e=e._dp;return!this.parent&&this._sat?this._sat.globalTime(t):r},qt.repeat=function repeat(t){return arguments.length?(this._repeat=t===1/0?-2:t,Sa(this)):-2===this._repeat?1/0:this._repeat},qt.repeatDelay=function repeatDelay(t){if(arguments.length){var e=this._time;return this._rDelay=t,Sa(this),e?this.time(e):this}return this._rDelay},qt.yoyo=function yoyo(t){return arguments.length?(this._yoyo=t,this):this._yoyo},qt.seek=function seek(t,e){return this.totalTime(xt(this,t),w(e))},qt.restart=function restart(t,e){return this.play().totalTime(t?-this._delay:0,w(e))},qt.play=function play(t,e){return null!=t&&this.seek(t,e),this.reversed(!1).paused(!1)},qt.reverse=function reverse(t,e){return null!=t&&this.seek(t||this.totalDuration(),e),this.reversed(!0).paused(!1)},qt.pause=function pause(t,e){return null!=t&&this.seek(t,e),this.paused(!0)},qt.resume=function resume(){return this.paused(!1)},qt.reversed=function reversed(t){return arguments.length?(!!t!==this.reversed()&&this.timeScale(-this._rts||(t?-X:0)),this):this._rts<0},qt.invalidate=function invalidate(){return this._initted=this._act=0,this._zTime=-X,this},qt.isActive=function isActive(){var t,e=this.parent||this._dp,r=this._start;return!(e&&!(this._ts&&this._initted&&e.isActive()&&(t=e.rawTime(!0))>=r&&t<this.endTime(!0)-X))},qt.eventCallback=function eventCallback(t,e,r){var i=this.vars;return 1<arguments.length?(e?(i[t]=e,r&&(i[t+"Params"]=r),"onUpdate"===t&&(this._onUpdate=e)):delete i[t],this):i[t]},qt.then=function then(t){var i=this;return new Promise(function(e){function Co(){var t=i.then;i.then=null,s(r)&&(r=r(i))&&(r.then||r===i)&&(i.then=t),e(r),i.then=t}var r=s(t)?t:pa;i._initted&&1===i.totalProgress()&&0<=i._ts||!i._tTime&&i._ts<0?Co():i._prom=Co})},qt.kill=function kill(){tb(this)},Animation);function Animation(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,Ra(this,+t.duration,1,1),this.data=t.data,l&&(this._ctx=l).data.push(this),c||Rt.wake()}qa(Ut.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-X,_prom:0,_ps:!1,_rts:1});var Xt=function(i){function Timeline(t,e){var r;return void 0===t&&(t={}),(r=i.call(this,t)||this).labels={},r.smoothChildTiming=!!t.smoothChildTiming,r.autoRemoveChildren=!!t.autoRemoveChildren,r._sort=w(t.sortChildren),I&&Ka(t.parent||I,_assertThisInitialized(r),e),t.reversed&&r.reverse(),t.paused&&r.paused(!0),t.scrollTrigger&&La(_assertThisInitialized(r),t.scrollTrigger),r}_inheritsLoose(Timeline,i);var e=Timeline.prototype;return e.to=function to(t,e,r){return Va(0,arguments,this),this},e.from=function from(t,e,r){return Va(1,arguments,this),this},e.fromTo=function fromTo(t,e,r,i){return Va(2,arguments,this),this},e.set=function set(t,e,r){return e.duration=0,e.parent=this,va(e).repeatDelay||(e.repeat=0),e.immediateRender=!!e.immediateRender,new $t(t,e,xt(this,r),1),this},e.call=function call(t,e,r){return Ka(this,$t.delayedCall(0,t,e),r)},e.staggerTo=function staggerTo(t,e,r,i,n,a,s){return r.duration=e,r.stagger=r.stagger||i,r.onComplete=a,r.onCompleteParams=s,r.parent=this,new $t(t,r,xt(this,n)),this},e.staggerFrom=function staggerFrom(t,e,r,i,n,a,s){return r.runBackwards=1,va(r).immediateRender=w(r.immediateRender),this.staggerTo(t,e,r,i,n,a,s)},e.staggerFromTo=function staggerFromTo(t,e,r,i,n,a,s,o){return i.startAt=r,va(i).immediateRender=w(i.immediateRender),this.staggerTo(t,e,i,n,a,s,o)},e.render=function render(t,e,r){var i,n,a,s,o,u,h,l,f,d,c,p,_=this._time,m=this._dirty?this.totalDuration():this._tDur,g=this._dur,v=t<=0?0:ja(t),y=this._zTime<0!=t<0&&(this._initted||!g);if(this!==I&&m<v&&0<=t&&(v=m),v!==this._tTime||r||y){if(_!==this._time&&g&&(v+=this._time-_,t+=this._time-_),i=v,f=this._start,u=!(l=this._ts),y&&(g||(_=this._zTime),!t&&e||(this._zTime=t)),this._repeat){if(c=this._yoyo,o=g+this._rDelay,this._repeat<-1&&t<0)return this.totalTime(100*o+t,e,r);if(i=ja(v%o),v===m?(s=this._repeat,i=g):((s=~~(v/o))&&s===v/o&&(i=g,s--),g<i&&(i=g)),d=Tt(this._tTime,o),!_&&this._tTime&&d!==s&&this._tTime-d*o-this._dur<=0&&(d=s),c&&1&s&&(i=g-i,p=1),s!==d&&!this._lock){var T=c&&1&d,b=T===(c&&1&s);if(s<d&&(T=!T),_=T?0:v%g?g:v,this._lock=1,this.render(_||(p?0:ja(s*o)),e,!g)._lock=0,this._tTime=v,!e&&this.parent&&Ct(this,"onRepeat"),this.vars.repeatRefresh&&!p&&(this.invalidate()._lock=1),_&&_!==this._time||u!=!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(g=this._dur,m=this._tDur,b&&(this._lock=2,_=T?g:-1e-4,this.render(_,!0),this.vars.repeatRefresh&&!p&&this.invalidate()),this._lock=0,!this._ts&&!u)return this;Qb(this,p)}}if(this._hasPause&&!this._forcing&&this._lock<2&&(h=function _findNextPauseTween(t,e,r){var i;if(e<r)for(i=t._first;i&&i._start<=r;){if("isPause"===i.data&&i._start>e)return i;i=i._next}else for(i=t._last;i&&i._start>=r;){if("isPause"===i.data&&i._start<e)return i;i=i._prev}}(this,ja(_),ja(i)))&&(v-=i-(i=h._start)),this._tTime=v,this._time=i,this._act=!l,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=t,_=0),!_&&i&&!e&&!s&&(Ct(this,"onStart"),this._tTime!==v))return this;if(_<=i&&0<=t)for(n=this._first;n;){if(a=n._next,(n._act||i>=n._start)&&n._ts&&h!==n){if(n.parent!==this)return this.render(t,e,r);if(n.render(0<n._ts?(i-n._start)*n._ts:(n._dirty?n.totalDuration():n._tDur)+(i-n._start)*n._ts,e,r),i!==this._time||!this._ts&&!u){h=0,a&&(v+=this._zTime=-X);break}}n=a}else{n=this._last;for(var w=t<0?t:i;n;){if(a=n._prev,(n._act||w<=n._end)&&n._ts&&h!==n){if(n.parent!==this)return this.render(t,e,r);if(n.render(0<n._ts?(w-n._start)*n._ts:(n._dirty?n.totalDuration():n._tDur)+(w-n._start)*n._ts,e,r||L&&(n._initted||n._startAt)),i!==this._time||!this._ts&&!u){h=0,a&&(v+=this._zTime=w?-X:X);break}}n=a}}if(h&&!e&&(this.pause(),h.render(_<=i?0:-X)._zTime=_<=i?1:-1,this._ts))return this._start=f,Ha(this),this.render(t,e,r);this._onUpdate&&!e&&Ct(this,"onUpdate",!0),(v===m&&this._tTime>=this.totalDuration()||!v&&_)&&(f!==this._start&&Math.abs(l)===Math.abs(this._ts)||this._lock||(!t&&g||!(v===m&&0<this._ts||!v&&this._ts<0)||za(this,1),e||t<0&&!_||!v&&!_&&m||(Ct(this,v===m&&0<=t?"onComplete":"onReverseComplete",!0),!this._prom||v<m&&0<this.timeScale()||this._prom())))}return this},e.add=function add(e,i){var n=this;if(t(i)||(i=xt(this,i,e)),!(e instanceof Ut)){if(Z(e))return e.forEach(function(t){return n.add(t,i)}),this;if(r(e))return this.addLabel(e,i);if(!s(e))return this;e=$t.delayedCall(0,e)}return this!==e?Ka(this,e,i):this},e.getChildren=function getChildren(t,e,r,i){void 0===t&&(t=!0),void 0===e&&(e=!0),void 0===r&&(r=!0),void 0===i&&(i=-U);for(var n=[],a=this._first;a;)a._start>=i&&(a instanceof $t?e&&n.push(a):(r&&n.push(a),t&&n.push.apply(n,a.getChildren(!0,e,r)))),a=a._next;return n},e.getById=function getById(t){for(var e=this.getChildren(1,1,1),r=e.length;r--;)if(e[r].vars.id===t)return e[r]},e.remove=function remove(t){return r(t)?this.removeLabel(t):s(t)?this.killTweensOf(t):(ya(this,t),t===this._recent&&(this._recent=this._last),Aa(this))},e.totalTime=function totalTime(t,e){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=ja(Rt.time-(0<this._ts?t/this._ts:(this.totalDuration()-t)/-this._ts))),i.prototype.totalTime.call(this,t,e),this._forcing=0,this):this._tTime},e.addLabel=function addLabel(t,e){return this.labels[t]=xt(this,e),this},e.removeLabel=function removeLabel(t){return delete this.labels[t],this},e.addPause=function addPause(t,e,r){var i=$t.delayedCall(0,e||T,r);return i.data="isPause",this._hasPause=1,Ka(this,i,xt(this,t))},e.removePause=function removePause(t){var e=this._first;for(t=xt(this,t);e;)e._start===t&&"isPause"===e.data&&za(e),e=e._next},e.killTweensOf=function killTweensOf(t,e,r){for(var i=this.getTweensOf(t,r),n=i.length;n--;)Nt!==i[n]&&i[n].kill(t,e);return this},e.getTweensOf=function getTweensOf(e,r){for(var i,n=[],a=Mt(e),s=this._first,o=t(r);s;)s instanceof $t?la(s._targets,a)&&(o?(!Nt||s._initted&&s._ts)&&s.globalTime(0)<=r&&s.globalTime(s.totalDuration())>r:!r||s.isActive())&&n.push(s):(i=s.getTweensOf(a,r)).length&&n.push.apply(n,i),s=s._next;return n},e.tweenTo=function tweenTo(t,e){e=e||{};var r,i=this,n=xt(i,t),a=e.startAt,s=e.onStart,o=e.onStartParams,u=e.immediateRender,h=$t.to(i,qa({ease:e.ease||"none",lazy:!1,immediateRender:!1,time:n,overwrite:"auto",duration:e.duration||Math.abs((n-(a&&"time"in a?a.time:i._time))/i.timeScale())||X,onStart:function onStart(){if(i.pause(),!r){var t=e.duration||Math.abs((n-(a&&"time"in a?a.time:i._time))/i.timeScale());h._dur!==t&&Ra(h,t,0,1).render(h._time,!0,!0),r=1}s&&s.apply(h,o||[])}},e));return u?h.render(0):h},e.tweenFromTo=function tweenFromTo(t,e,r){return this.tweenTo(e,qa({startAt:{time:xt(this,t)}},r))},e.recent=function recent(){return this._recent},e.nextLabel=function nextLabel(t){return void 0===t&&(t=this._time),rb(this,xt(this,t))},e.previousLabel=function previousLabel(t){return void 0===t&&(t=this._time),rb(this,xt(this,t),1)},e.currentLabel=function currentLabel(t){return arguments.length?this.seek(t,!0):this.previousLabel(this._time+X)},e.shiftChildren=function shiftChildren(t,e,r){void 0===r&&(r=0);for(var i,n=this._first,a=this.labels;n;)n._start>=r&&(n._start+=t,n._end+=t),n=n._next;if(e)for(i in a)a[i]>=r&&(a[i]+=t);return Aa(this)},e.invalidate=function invalidate(t){var e=this._first;for(this._lock=0;e;)e.invalidate(t),e=e._next;return i.prototype.invalidate.call(this,t)},e.clear=function clear(t){void 0===t&&(t=!0);for(var e,r=this._first;r;)e=r._next,this.remove(r),r=e;return this._dp&&(this._time=this._tTime=this._pTime=0),t&&(this.labels={}),Aa(this)},e.totalDuration=function totalDuration(t){var e,r,i,n=0,a=this,s=a._last,o=U;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-t:t));if(a._dirty){for(i=a.parent;s;)e=s._prev,s._dirty&&s.totalDuration(),o<(r=s._start)&&a._sort&&s._ts&&!a._lock?(a._lock=1,Ka(a,s,r-s._delay,1)._lock=0):o=r,r<0&&s._ts&&(n-=r,(!i&&!a._dp||i&&i.smoothChildTiming)&&(a._start+=r/a._ts,a._time-=r,a._tTime-=r),a.shiftChildren(-r,!1,-Infinity),o=0),s._end>n&&s._ts&&(n=s._end),s=e;Ra(a,a===I&&a._time>n?a._time:n,1,1),a._dirty=0}return a._tDur},Timeline.updateRoot=function updateRoot(t){if(I._ts&&(na(I,Ga(t,I)),f=Rt.frame),Rt.frame>=mt){mt+=q.autoSleep||120;var e=I._first;if((!e||!e._ts)&&q.autoSleep&&Rt._listeners.length<2){for(;e&&!e._ts;)e=e._next;e||Rt.sleep()}}},Timeline}(Ut);qa(Xt.prototype,{_lock:0,_hasPause:0,_forcing:0});function ac(t,e,i,n,a,o){var u,h,l,f;if(pt[t]&&!1!==(u=new pt[t]).init(a,u.rawVars?e[t]:function _processVars(t,e,i,n,a){if(s(t)&&(t=Kt(t,a,e,i,n)),!v(t)||t.style&&t.nodeType||Z(t)||$(t))return r(t)?Kt(t,a,e,i,n):t;var o,u={};for(o in t)u[o]=Kt(t[o],a,e,i,n);return u}(e[t],n,a,o,i),i,n,o)&&(i._pt=h=new _e(i._pt,a,t,0,1,u.render,u,0,u.priority),i!==d))for(l=i._ptLookup[i._targets.indexOf(a)],f=u._props.length;f--;)l[u._props[f]]=h;return u}function gc(t,r,e,i){var n,a,s=r.ease||i||"power1.inOut";if(Z(r))a=e[t]||(e[t]=[]),r.forEach(function(t,e){return a.push({t:e/(r.length-1)*100,v:t,e:s})});else for(n in r)a=e[n]||(e[n]=[]),"ease"===n||a.push({t:parseFloat(t),v:r[n],e:s})}var Nt,Gt,Wt=function _addPropTween(t,e,i,n,a,o,u,h,l,f){s(n)&&(n=n(a||0,t,o));var d,c=t[e],p="get"!==i?i:s(c)?l?t[e.indexOf("set")||!s(t["get"+e.substr(3)])?e:"get"+e.substr(3)](l):t[e]():c,_=s(c)?l?re:te:Zt;if(r(n)&&(~n.indexOf("random(")&&(n=ob(n)),"="===n.charAt(1)&&(!(d=ka(p,n)+(Ya(p)||0))&&0!==d||(n=d))),!f||p!==n||Gt)return isNaN(p*n)||""===n?(c||e in t||Q(e,n),function _addComplexStringPropTween(t,e,r,i,n,a,s){var o,u,h,l,f,d,c,p,_=new _e(this._pt,t,e,0,1,ue,null,n),m=0,g=0;for(_.b=r,_.e=i,r+="",(c=~(i+="").indexOf("random("))&&(i=ob(i)),a&&(a(p=[r,i],t,e),r=p[0],i=p[1]),u=r.match(it)||[];o=it.exec(i);)l=o[0],f=i.substring(m,o.index),h?h=(h+1)%5:"rgba("===f.substr(-5)&&(h=1),l!==u[g++]&&(d=parseFloat(u[g-1])||0,_._pt={_next:_._pt,p:f||1===g?f:",",s:d,c:"="===l.charAt(1)?ka(d,l)-d:parseFloat(l)-d,m:h&&h<4?Math.round:0},m=it.lastIndex);return _.c=m<i.length?i.substring(m,i.length):"",_.fp=s,(nt.test(i)||c)&&(_.e=0),this._pt=_}.call(this,t,e,p,n,_,h||q.stringFilter,l)):(d=new _e(this._pt,t,e,+p||0,n-(p||0),"boolean"==typeof c?se:ae,0,_),l&&(d.fp=l),u&&d.modifier(u,this,t),this._pt=d)},Qt=function _initTween(t,e,r){var i,n,a,s,o,u,h,l,f,d,c,p,_,m=t.vars,g=m.ease,v=m.startAt,y=m.immediateRender,T=m.lazy,b=m.onUpdate,x=m.runBackwards,O=m.yoyoEase,k=m.keyframes,M=m.autoRevert,P=t._dur,C=t._startAt,A=t._targets,S=t.parent,z=S&&"nested"===S.data?S.vars.targets:A,E="auto"===t._overwrite&&!F,D=t.timeline;if(!D||k&&g||(g="none"),t._ease=jt(g,V.ease),t._yEase=O?Yt(jt(!0===O?g:O,V.ease)):0,O&&t._yoyo&&!t._repeat&&(O=t._yEase,t._yEase=t._ease,t._ease=O),t._from=!D&&!!m.runBackwards,!D||k&&!m.stagger){if(p=(l=A[0]?fa(A[0]).harness:0)&&m[l.prop],i=ua(m,ft),C&&(C._zTime<0&&C.progress(1),e<0&&x&&y&&!M?C.render(-1,!0):C.revert(x&&P?ht:ut),C._lazy=0),v){if(za(t._startAt=$t.set(A,qa({data:"isStart",overwrite:!1,parent:S,immediateRender:!0,lazy:!C&&w(T),startAt:null,delay:0,onUpdate:b&&function(){return Ct(t,"onUpdate")},stagger:0},v))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(L||!y&&!M)&&t._startAt.revert(ht),y&&P&&e<=0&&r<=0)return void(e&&(t._zTime=e))}else if(x&&P&&!C)if(e&&(y=!1),a=qa({overwrite:!1,data:"isFromStart",lazy:y&&!C&&w(T),immediateRender:y,stagger:0,parent:S},i),p&&(a[l.prop]=p),za(t._startAt=$t.set(A,a)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(L?t._startAt.revert(ht):t._startAt.render(-1,!0)),t._zTime=e,y){if(!e)return}else _initTween(t._startAt,X,X);for(t._pt=t._ptCache=0,T=P&&w(T)||T&&!P,n=0;n<A.length;n++){if(h=(o=A[n])._gsap||ea(A)[n]._gsap,t._ptLookup[n]=d={},ct[h.id]&&dt.length&&ma(),c=z===A?n:z.indexOf(o),l&&!1!==(f=new l).init(o,p||i,t,c,z)&&(t._pt=s=new _e(t._pt,o,f.name,0,1,f.render,f,0,f.priority),f._props.forEach(function(t){d[t]=s}),f.priority&&(u=1)),!l||p)for(a in i)pt[a]&&(f=ac(a,i,t,c,o,z))?f.priority&&(u=1):d[a]=s=Wt.call(t,o,a,"get",i[a],c,z,0,m.stringFilter);t._op&&t._op[n]&&t.kill(o,t._op[n]),E&&t._pt&&(Nt=t,I.killTweensOf(o,d,t.globalTime(e)),_=!t.parent,Nt=0),t._pt&&T&&(ct[h.id]=1)}u&&pe(t),t._onInit&&t._onInit(t)}t._onUpdate=b,t._initted=(!t._op||t._pt)&&!_,k&&e<=0&&D.render(U,!0,!0)},Kt=function _parseFuncOrString(t,e,i,n,a){return s(t)?t.call(e,i,n,a):r(t)&&~t.indexOf("random(")?ob(t):t},Jt=vt+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,autoRevert",Ht={};ha(Jt+",id,stagger,delay,duration,paused,scrollTrigger",function(t){return Ht[t]=1});var $t=function(D){function Tween(e,r,i,n){var a;"number"==typeof r&&(i.duration=r,r=i,i=null);var s,o,u,h,l,f,d,c,p=(a=D.call(this,n?r:va(r))||this).vars,_=p.duration,m=p.delay,g=p.immediateRender,T=p.stagger,b=p.overwrite,x=p.keyframes,O=p.defaults,k=p.scrollTrigger,M=p.yoyoEase,P=r.parent||I,C=(Z(e)||$(e)?t(e[0]):"length"in r)?[e]:Mt(e);if(a._targets=C.length?ea(C):R("GSAP target "+e+" not found. https://gsap.com",!q.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=b,x||T||y(_)||y(m)){if(r=a.vars,(s=a.timeline=new Xt({data:"nested",defaults:O||{},targets:P&&"nested"===P.data?P.vars.targets:C})).kill(),s.parent=s._dp=_assertThisInitialized(a),s._start=0,T||y(_)||y(m)){if(h=C.length,d=T&&eb(T),v(T))for(l in T)~Jt.indexOf(l)&&((c=c||{})[l]=T[l]);for(o=0;o<h;o++)(u=ua(r,Ht)).stagger=0,M&&(u.yoyoEase=M),c&&yt(u,c),f=C[o],u.duration=+Kt(_,_assertThisInitialized(a),o,f,C),u.delay=(+Kt(m,_assertThisInitialized(a),o,f,C)||0)-a._delay,!T&&1===h&&u.delay&&(a._delay=m=u.delay,a._start+=m,u.delay=0),s.to(f,u,d?d(o,f,C):0),s._ease=Lt.none;s.duration()?_=m=0:a.timeline=0}else if(x){va(qa(s.vars.defaults,{ease:"none"})),s._ease=jt(x.ease||r.ease||"none");var A,S,z,E=0;if(Z(x))x.forEach(function(t){return s.to(C,t,">")}),s.duration();else{for(l in u={},x)"ease"===l||"easeEach"===l||gc(l,x[l],u,x.easeEach);for(l in u)for(A=u[l].sort(function(t,e){return t.t-e.t}),o=E=0;o<A.length;o++)(z={ease:(S=A[o]).e,duration:(S.t-(o?A[o-1].t:0))/100*_})[l]=S.v,s.to(C,z,E),E+=z.duration;s.duration()<_&&s.to({},{duration:_-s.duration()})}}_||a.duration(_=s.duration())}else a.timeline=0;return!0!==b||F||(Nt=_assertThisInitialized(a),I.killTweensOf(C),Nt=0),Ka(P,_assertThisInitialized(a),i),r.reversed&&a.reverse(),r.paused&&a.paused(!0),(g||!_&&!x&&a._start===ja(P._time)&&w(g)&&function _hasNoPausedAncestors(t){return!t||t._ts&&_hasNoPausedAncestors(t.parent)}(_assertThisInitialized(a))&&"nested"!==P.data)&&(a._tTime=-X,a.render(Math.max(0,-m)||0)),k&&La(_assertThisInitialized(a),k),a}_inheritsLoose(Tween,D);var e=Tween.prototype;return e.render=function render(t,e,r){var i,n,a,s,o,u,h,l,f,d=this._time,c=this._tDur,p=this._dur,_=t<0,m=c-X<t&&!_?c:t<X?0:t;if(p){if(m!==this._tTime||!t||r||!this._initted&&this._tTime||this._startAt&&this._zTime<0!=_){if(i=m,l=this.timeline,this._repeat){if(s=p+this._rDelay,this._repeat<-1&&_)return this.totalTime(100*s+t,e,r);if(i=ja(m%s),m===c?(a=this._repeat,i=p):((a=~~(m/s))&&a===ja(m/s)&&(i=p,a--),p<i&&(i=p)),(u=this._yoyo&&1&a)&&(f=this._yEase,i=p-i),o=Tt(this._tTime,s),i===d&&!r&&this._initted&&a===o)return this._tTime=m,this;a!==o&&(l&&this._yEase&&Qb(l,u),this.vars.repeatRefresh&&!u&&!this._lock&&this._time!==s&&this._initted&&(this._lock=r=1,this.render(ja(s*a),!0).invalidate()._lock=0))}if(!this._initted){if(Ma(this,_?t:i,r,e,m))return this._tTime=0,this;if(!(d===this._time||r&&this.vars.repeatRefresh&&a!==o))return this;if(p!==this._dur)return this.render(t,e,r)}if(this._tTime=m,this._time=i,!this._act&&this._ts&&(this._act=1,this._lazy=0),this.ratio=h=(f||this._ease)(i/p),this._from&&(this.ratio=h=1-h),i&&!d&&!e&&!a&&(Ct(this,"onStart"),this._tTime!==m))return this;for(n=this._pt;n;)n.r(h,n.d),n=n._next;l&&l.render(t<0?t:l._dur*l._ease(i/this._dur),e,r)||this._startAt&&(this._zTime=t),this._onUpdate&&!e&&(_&&Ca(this,t,0,r),Ct(this,"onUpdate")),this._repeat&&a!==o&&this.vars.onRepeat&&!e&&this.parent&&Ct(this,"onRepeat"),m!==this._tDur&&m||this._tTime!==m||(_&&!this._onUpdate&&Ca(this,t,0,!0),!t&&p||!(m===this._tDur&&0<this._ts||!m&&this._ts<0)||za(this,1),e||_&&!d||!(m||d||u)||(Ct(this,m===c?"onComplete":"onReverseComplete",!0),!this._prom||m<c&&0<this.timeScale()||this._prom()))}}else!function _renderZeroDurationTween(t,e,r,i){var n,a,s,o=t.ratio,u=e<0||!e&&(!t._start&&function _parentPlayheadIsBeforeStart(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||_parentPlayheadIsBeforeStart(e))}(t)&&(t._initted||!bt(t))||(t._ts<0||t._dp._ts<0)&&!bt(t))?0:1,h=t._rDelay,l=0;if(h&&t._repeat&&(l=Ot(0,t._tDur,e),a=Tt(l,h),t._yoyo&&1&a&&(u=1-u),a!==Tt(t._tTime,h)&&(o=1-u,t.vars.repeatRefresh&&t._initted&&t.invalidate())),u!==o||L||i||t._zTime===X||!e&&t._zTime){if(!t._initted&&Ma(t,e,i,r,l))return;for(s=t._zTime,t._zTime=e||(r?X:0),r=r||e&&!s,t.ratio=u,t._from&&(u=1-u),t._time=0,t._tTime=l,n=t._pt;n;)n.r(u,n.d),n=n._next;e<0&&Ca(t,e,0,!0),t._onUpdate&&!r&&Ct(t,"onUpdate"),l&&t._repeat&&!r&&t.parent&&Ct(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===u&&(u&&za(t,1),r||L||(Ct(t,u?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)}(this,t,e,r);return this},e.targets=function targets(){return this._targets},e.invalidate=function invalidate(t){return t&&this.vars.runBackwards||(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(t),D.prototype.invalidate.call(this,t)},e.resetTo=function resetTo(t,e,r,i,n){c||Rt.wake(),this._ts||this.play();var a,s=Math.min(this._dur,(this._dp._time-this._start)*this._ts);return this._initted||Qt(this,s),a=this._ease(s/this._dur),function _updatePropTweens(t,e,r,i,n,a,s,o){var u,h,l,f,d=(t._pt&&t._ptCache||(t._ptCache={}))[e];if(!d)for(d=t._ptCache[e]=[],l=t._ptLookup,f=t._targets.length;f--;){if((u=l[f][e])&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==e&&u.fp!==e;)u=u._next;if(!u)return Gt=1,t.vars[e]="+=0",Qt(t,s),Gt=0,o?R(e+" not eligible for reset"):1;d.push(u)}for(f=d.length;f--;)(u=(h=d[f])._pt||h).s=!i&&0!==i||n?u.s+(i||0)+a*u.c:i,u.c=r-u.s,h.e&&(h.e=ia(r)+Ya(h.e)),h.b&&(h.b=u.s+Ya(h.b))}(this,t,e,r,i,a,s,n)?this.resetTo(t,e,r,i,1):(Ia(this,0),this.parent||xa(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function kill(t,e){if(void 0===e&&(e="all"),!(t||e&&"all"!==e))return this._lazy=this._pt=0,this.parent?tb(this):this;if(this.timeline){var i=this.timeline.totalDuration();return this.timeline.killTweensOf(t,e,Nt&&!0!==Nt.vars.overwrite)._first||tb(this),this.parent&&i!==this.timeline.totalDuration()&&Ra(this,this._dur*this.timeline._tDur/i,0,1),this}var n,a,s,o,u,h,l,f=this._targets,d=t?Mt(t):f,c=this._ptLookup,p=this._pt;if((!e||"all"===e)&&function _arraysMatch(t,e){for(var r=t.length,i=r===e.length;i&&r--&&t[r]===e[r];);return r<0}(f,d))return"all"===e&&(this._pt=0),tb(this);for(n=this._op=this._op||[],"all"!==e&&(r(e)&&(u={},ha(e,function(t){return u[t]=1}),e=u),e=function _addAliasesToVars(t,e){var r,i,n,a,s=t[0]?fa(t[0]).harness:0,o=s&&s.aliases;if(!o)return e;for(i in r=yt({},e),o)if(i in r)for(n=(a=o[i].split(",")).length;n--;)r[a[n]]=r[i];return r}(f,e)),l=f.length;l--;)if(~d.indexOf(f[l]))for(u in a=c[l],"all"===e?(n[l]=e,o=a,s={}):(s=n[l]=n[l]||{},o=e),o)(h=a&&a[u])&&("kill"in h.d&&!0!==h.d.kill(u)||ya(this,h,"_pt"),delete a[u]),"all"!==s&&(s[u]=1);return this._initted&&!this._pt&&p&&tb(this),this},Tween.to=function to(t,e,r){return new Tween(t,e,r)},Tween.from=function from(t,e){return Va(1,arguments)},Tween.delayedCall=function delayedCall(t,e,r,i){return new Tween(e,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:t,onComplete:e,onReverseComplete:e,onCompleteParams:r,onReverseCompleteParams:r,callbackScope:i})},Tween.fromTo=function fromTo(t,e,r){return Va(2,arguments)},Tween.set=function set(t,e){return e.duration=0,e.repeatDelay||(e.repeat=0),new Tween(t,e)},Tween.killTweensOf=function killTweensOf(t,e,r){return I.killTweensOf(t,e,r)},Tween}(Ut);qa($t.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0}),ha("staggerTo,staggerFrom,staggerFromTo",function(r){$t[r]=function(){var t=new Xt,e=kt.call(arguments,0);return e.splice("staggerFromTo"===r?5:4,0,0),t[r].apply(t,e)}});function oc(t,e,r){return t.setAttribute(e,r)}function wc(t,e,r,i){i.mSet(t,e,i.m.call(i.tween,r,i.mt),i)}var Zt=function _setterPlain(t,e,r){return t[e]=r},te=function _setterFunc(t,e,r){return t[e](r)},re=function _setterFuncWithParam(t,e,r,i){return t[e](i.fp,r)},ne=function _getSetter(t,e){return s(t[e])?te:u(t[e])&&t.setAttribute?oc:Zt},ae=function _renderPlain(t,e){return e.set(e.t,e.p,Math.round(1e6*(e.s+e.c*t))/1e6,e)},se=function _renderBoolean(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},ue=function _renderComplexString(t,e){var r=e._pt,i="";if(!t&&e.b)i=e.b;else if(1===t&&e.e)i=e.e;else{for(;r;)i=r.p+(r.m?r.m(r.s+r.c*t):Math.round(1e4*(r.s+r.c*t))/1e4)+i,r=r._next;i+=e.c}e.set(e.t,e.p,i,e)},he=function _renderPropTweens(t,e){for(var r=e._pt;r;)r.r(t,r.d),r=r._next},fe=function _addPluginModifier(t,e,r,i){for(var n,a=this._pt;a;)n=a._next,a.p===i&&a.modifier(t,e,r),a=n},ce=function _killPropTweensOf(t){for(var e,r,i=this._pt;i;)r=i._next,i.p===t&&!i.op||i.op===t?ya(this,i,"_pt"):i.dep||(e=1),i=r;return!e},pe=function _sortPropTweensByPriority(t){for(var e,r,i,n,a=t._pt;a;){for(e=a._next,r=i;r&&r.pr>a.pr;)r=r._next;(a._prev=r?r._prev:n)?a._prev._next=a:i=a,(a._next=r)?r._prev=a:n=a,a=e}t._pt=i},_e=(PropTween.prototype.modifier=function modifier(t,e,r){this.mSet=this.mSet||this.set,this.set=wc,this.m=t,this.mt=r,this.tween=e},PropTween);function PropTween(t,e,r,i,n,a,s,o,u){this.t=e,this.s=i,this.c=n,this.p=r,this.r=a||ae,this.d=s||this,this.set=o||Zt,this.pr=u||0,(this._next=t)&&(t._prev=this)}ha(vt+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger",function(t){return ft[t]=1}),ot.TweenMax=ot.TweenLite=$t,ot.TimelineLite=ot.TimelineMax=Xt,I=new Xt({sortChildren:!1,defaults:V,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0}),q.stringFilter=Fb;function Ec(t){return(ye[t]||Te).map(function(t){return t()})}function Fc(){var t=Date.now(),o=[];2<t-Oe&&(Ec("matchMediaInit"),ge.forEach(function(t){var e,r,i,n,a=t.queries,s=t.conditions;for(r in a)(e=h.matchMedia(a[r]).matches)&&(i=1),e!==s[r]&&(s[r]=e,n=1);n&&(t.revert(),i&&o.push(t))}),Ec("matchMediaRevert"),o.forEach(function(e){return e.onMatch(e,function(t){return e.add(null,t)})}),Oe=t,Ec("matchMedia"))}var me,ge=[],ye={},Te=[],Oe=0,Me=0,Pe=((me=Context.prototype).add=function add(t,i,n){function Gw(){var t,e=l,r=a.selector;return e&&e!==a&&e.data.push(a),n&&(a.selector=cb(n)),l=a,t=i.apply(a,arguments),s(t)&&a._r.push(t),l=e,a.selector=r,a.isReverted=!1,t}s(t)&&(n=i,i=t,t=s);var a=this;return a.last=Gw,t===s?Gw(a,function(t){return a.add(null,t)}):t?a[t]=Gw:Gw},me.ignore=function ignore(t){var e=l;l=null,t(this),l=e},me.getTweens=function getTweens(){var e=[];return this.data.forEach(function(t){return t instanceof Context?e.push.apply(e,t.getTweens()):t instanceof $t&&!(t.parent&&"nested"===t.parent.data)&&e.push(t)}),e},me.clear=function clear(){this._r.length=this.data.length=0},me.kill=function kill(i,t){var n=this;if(i?function(){for(var t,e=n.getTweens(),r=n.data.length;r--;)"isFlip"===(t=n.data[r]).data&&(t.revert(),t.getChildren(!0,!0,!1).forEach(function(t){return e.splice(e.indexOf(t),1)}));for(e.map(function(t){return{g:t._dur||t._delay||t._sat&&!t._sat.vars.immediateRender?t.globalTime(0):-1/0,t:t}}).sort(function(t,e){return e.g-t.g||-1/0}).forEach(function(t){return t.t.revert(i)}),r=n.data.length;r--;)(t=n.data[r])instanceof Xt?"nested"!==t.data&&(t.scrollTrigger&&t.scrollTrigger.revert(),t.kill()):t instanceof $t||!t.revert||t.revert(i);n._r.forEach(function(t){return t(i,n)}),n.isReverted=!0}():this.data.forEach(function(t){return t.kill&&t.kill()}),this.clear(),t)for(var e=ge.length;e--;)ge[e].id===this.id&&ge.splice(e,1)},me.revert=function revert(t){this.kill(t||{})},Context);function Context(t,e){this.selector=e&&cb(e),this.data=[],this._r=[],this.isReverted=!1,this.id=Me++,t&&this.add(t)}var Ce,Ae=((Ce=MatchMedia.prototype).add=function add(t,e,r){v(t)||(t={matches:t});var i,n,a,s=new Pe(0,r||this.scope),o=s.conditions={};for(n in l&&!s.selector&&(s.selector=l.selector),this.contexts.push(s),e=s.add("onMatch",e),s.queries=t)"all"===n?a=1:(i=h.matchMedia(t[n]))&&(ge.indexOf(s)<0&&ge.push(s),(o[n]=i.matches)&&(a=1),i.addListener?i.addListener(Fc):i.addEventListener("change",Fc));return a&&e(s,function(t){return s.add(null,t)}),this},Ce.revert=function revert(t){this.kill(t||{})},Ce.kill=function kill(e){this.contexts.forEach(function(t){return t.kill(e,!0)})},MatchMedia);function MatchMedia(t){this.contexts=[],this.scope=t,l&&l.data.push(this)}var Se={registerPlugin:function registerPlugin(){for(var t=arguments.length,e=new Array(t),r=0;r<t;r++)e[r]=arguments[r];e.forEach(function(t){return wb(t)})},timeline:function timeline(t){return new Xt(t)},getTweensOf:function getTweensOf(t,e){return I.getTweensOf(t,e)},getProperty:function getProperty(i,t,e,n){r(i)&&(i=Mt(i)[0]);var a=fa(i||{}).get,s=e?pa:oa;return"native"===e&&(e=""),i?t?s((pt[t]&&pt[t].get||a)(i,t,e,n)):function(t,e,r){return s((pt[t]&&pt[t].get||a)(i,t,e,r))}:i},quickSetter:function quickSetter(r,e,i){if(1<(r=Mt(r)).length){var n=r.map(function(t){return ze.quickSetter(t,e,i)}),a=n.length;return function(t){for(var e=a;e--;)n[e](t)}}r=r[0]||{};var s=pt[e],o=fa(r),u=o.harness&&(o.harness.aliases||{})[e]||e,h=s?function(t){var e=new s;d._pt=0,e.init(r,i?t+i:t,d,0,[r]),e.render(1,e),d._pt&&he(1,d)}:o.set(r,u);return s?h:function(t){return h(r,u,i?t+i:t,o,1)}},quickTo:function quickTo(t,i,e){function $x(t,e,r){return n.resetTo(i,t,e,r)}var r,n=ze.to(t,yt(((r={})[i]="+=0.1",r.paused=!0,r),e||{}));return $x.tween=n,$x},isTweening:function isTweening(t){return 0<I.getTweensOf(t,!0).length},defaults:function defaults(t){return t&&t.ease&&(t.ease=jt(t.ease,V.ease)),ta(V,t||{})},config:function config(t){return ta(q,t||{})},registerEffect:function registerEffect(t){var i=t.name,n=t.effect,e=t.plugins,a=t.defaults,r=t.extendTimeline;(e||"").split(",").forEach(function(t){return t&&!pt[t]&&!ot[t]&&R(i+" effect requires "+t+" plugin.")}),_t[i]=function(t,e,r){return n(Mt(t),qa(e||{},a),r)},r&&(Xt.prototype[i]=function(t,e,r){return this.add(_t[i](t,v(e)?e:(r=e)&&{},this),r)})},registerEase:function registerEase(t,e){Lt[t]=jt(e)},parseEase:function parseEase(t,e){return arguments.length?jt(t,e):Lt},getById:function getById(t){return I.getById(t)},exportRoot:function exportRoot(t,e){void 0===t&&(t={});var r,i,n=new Xt(t);for(n.smoothChildTiming=w(t.smoothChildTiming),I.remove(n),n._dp=0,n._time=n._tTime=I._time,r=I._first;r;)i=r._next,!e&&!r._dur&&r instanceof $t&&r.vars.onComplete===r._targets[0]||Ka(n,r,r._start-r._delay),r=i;return Ka(I,n,0),n},context:function context(t,e){return t?new Pe(t,e):l},matchMedia:function matchMedia(t){return new Ae(t)},matchMediaRefresh:function matchMediaRefresh(){return ge.forEach(function(t){var e,r,i=t.conditions;for(r in i)i[r]&&(i[r]=!1,e=1);e&&t.revert()})||Fc()},addEventListener:function addEventListener(t,e){var r=ye[t]||(ye[t]=[]);~r.indexOf(e)||r.push(e)},removeEventListener:function removeEventListener(t,e){var r=ye[t],i=r&&r.indexOf(e);0<=i&&r.splice(i,1)},utils:{wrap:function wrap(e,t,r){var i=t-e;return Z(e)?lb(e,wrap(0,e.length),t):Wa(r,function(t){return(i+(t-e)%i)%i+e})},wrapYoyo:function wrapYoyo(e,t,r){var i=t-e,n=2*i;return Z(e)?lb(e,wrapYoyo(0,e.length-1),t):Wa(r,function(t){return e+(i<(t=(n+(t-e)%n)%n||0)?n-t:t)})},distribute:eb,random:hb,snap:gb,normalize:function normalize(t,e,r){return Pt(t,e,0,1,r)},getUnit:Ya,clamp:function clamp(e,r,t){return Wa(t,function(t){return Ot(e,r,t)})},splitColor:Ab,toArray:Mt,selector:cb,mapRange:Pt,pipe:function pipe(){for(var t=arguments.length,e=new Array(t),r=0;r<t;r++)e[r]=arguments[r];return function(t){return e.reduce(function(t,e){return e(t)},t)}},unitize:function unitize(e,r){return function(t){return e(parseFloat(t))+(r||Ya(t))}},interpolate:function interpolate(e,i,t,n){var a=isNaN(e+i)?0:function(t){return(1-t)*e+t*i};if(!a){var s,o,u,h,l,f=r(e),d={};if(!0===t&&(n=1)&&(t=null),f)e={p:e},i={p:i};else if(Z(e)&&!Z(i)){for(u=[],h=e.length,l=h-2,o=1;o<h;o++)u.push(interpolate(e[o-1],e[o]));h--,a=function func(t){t*=h;var e=Math.min(l,~~t);return u[e](t-e)},t=i}else n||(e=yt(Z(e)?[]:{},e));if(!u){for(s in i)Wt.call(d,e,s,"get",i[s]);a=function func(t){return he(t,d)||(f?e.p:e)}}}return Wa(t,a)},shuffle:db},install:P,effects:_t,ticker:Rt,updateRoot:Xt.updateRoot,plugins:pt,globalTimeline:I,core:{PropTween:_e,globals:S,Tween:$t,Timeline:Xt,Animation:Ut,getCache:fa,_removeLinkedListItem:ya,reverting:function reverting(){return L},context:function context(t){return t&&l&&(l.data.push(t),t._ctx=l),l},suppressOverwrites:function suppressOverwrites(t){return F=t}}};ha("to,from,fromTo,delayedCall,set,killTweensOf",function(t){return Se[t]=$t[t]}),Rt.add(Xt.updateRoot),d=Se.to({},{duration:0});function Jc(t,e){for(var r=t._pt;r&&r.p!==e&&r.op!==e&&r.fp!==e;)r=r._next;return r}function Lc(t,a){return{name:t,rawVars:1,init:function init(t,n,e){e._onInit=function(t){var e,i;if(r(n)&&(e={},ha(n,function(t){return e[t]=1}),n=e),a){for(i in e={},n)e[i]=a(n[i]);n=e}!function _addModifiers(t,e){var r,i,n,a=t._targets;for(r in e)for(i=a.length;i--;)(n=(n=t._ptLookup[i][r])&&n.d)&&(n._pt&&(n=Jc(n,r)),n&&n.modifier&&n.modifier(e[r],t,a[i],r))}(t,n)}}}}var ze=Se.registerPlugin({name:"attr",init:function init(t,e,r,i,n){var a,s,o;for(a in this.tween=r,e)o=t.getAttribute(a)||"",(s=this.add(t,"setAttribute",(o||0)+"",e[a],i,n,0,0,a)).op=a,s.b=o,this._props.push(a)},render:function render(t,e){for(var r=e._pt;r;)L?r.set(r.t,r.p,r.b,r):r.r(t,r.d),r=r._next}},{name:"endArray",init:function init(t,e){for(var r=e.length;r--;)this.add(t,r,t[r]||0,e[r],0,0,0,0,0,1)}},Lc("roundProps",fb),Lc("modifiers"),Lc("snap",gb))||Se;$t.version=Xt.version=ze.version="3.12.5",o=1,x()&&Ft();function vd(t,e){return e.set(e.t,e.p,Math.round(1e4*(e.s+e.c*t))/1e4+e.u,e)}function wd(t,e){return e.set(e.t,e.p,1===t?e.e:Math.round(1e4*(e.s+e.c*t))/1e4+e.u,e)}function xd(t,e){return e.set(e.t,e.p,t?Math.round(1e4*(e.s+e.c*t))/1e4+e.u:e.b,e)}function yd(t,e){var r=e.s+e.c*t;e.set(e.t,e.p,~~(r+(r<0?-.5:.5))+e.u,e)}function zd(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)}function Ad(t,e){return e.set(e.t,e.p,1!==t?e.b:e.e,e)}function Bd(t,e,r){return t.style[e]=r}function Cd(t,e,r){return t.style.setProperty(e,r)}function Dd(t,e,r){return t._gsap[e]=r}function Ed(t,e,r){return t._gsap.scaleX=t._gsap.scaleY=r}function Fd(t,e,r,i,n){var a=t._gsap;a.scaleX=a.scaleY=r,a.renderTransform(n,a)}function Gd(t,e,r,i,n){var a=t._gsap;a[e]=r,a.renderTransform(n,a)}function Jd(t,e){var r=this,i=this.target,n=i.style,a=i._gsap;if(t in ar&&n){if(this.tfm=this.tfm||{},"transform"===t)return dr.transform.split(",").forEach(function(t){return Jd.call(r,t,e)});if(~(t=dr[t]||t).indexOf(",")?t.split(",").forEach(function(t){return r.tfm[t]=yr(i,t)}):this.tfm[t]=a.x?a[t]:yr(i,t),t===pr&&(this.tfm.zOrigin=a.zOrigin),0<=this.props.indexOf(cr))return;a.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(pr,e,"")),t=cr}(n||e)&&this.props.push(t,e,n[t])}function Kd(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))}function Ld(){var t,e,r=this.props,i=this.target,n=i.style,a=i._gsap;for(t=0;t<r.length;t+=3)r[t+1]?i[r[t]]=r[t+2]:r[t+2]?n[r[t]]=r[t+2]:n.removeProperty("--"===r[t].substr(0,2)?r[t]:r[t].replace(hr,"-$1").toLowerCase());if(this.tfm){for(e in this.tfm)a[e]=this.tfm[e];a.svg&&(a.renderTransform(),i.setAttribute("data-svg-origin",this.svgo||"")),(t=Be())&&t.isStart||n[cr]||(Kd(n),a.zOrigin&&n[pr]&&(n[pr]+=" "+a.zOrigin+"px",a.zOrigin=0,a.renderTransform()),a.uncache=1)}}function Md(t,e){var r={target:t,props:[],revert:Ld,save:Jd};return t._gsap||ze.core.getCache(t),e&&e.split(",").forEach(function(t){return r.save(t)}),r}function Od(t,e){var r=De.createElementNS?De.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):De.createElement(t);return r&&r.style?r:De.createElement(t)}function Pd(t,e,r){var i=getComputedStyle(t);return i[e]||i.getPropertyValue(e.replace(hr,"-$1").toLowerCase())||i.getPropertyValue(e)||!r&&Pd(t,mr(e)||e,1)||""}function Sd(){(function _windowExists(){return"undefined"!=typeof window})()&&window.document&&(Ee=window,De=Ee.document,Re=De.documentElement,Le=Od("div")||{style:{}},Od("div"),cr=mr(cr),pr=cr+"Origin",Le.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Ye=!!mr("perspective"),Be=ze.core.reverting,Fe=1)}function Td(t){var e,r=Od("svg",this.ownerSVGElement&&this.ownerSVGElement.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=this.parentNode,n=this.nextSibling,a=this.style.cssText;if(Re.appendChild(r),r.appendChild(this),this.style.display="block",t)try{e=this.getBBox(),this._gsapBBox=this.getBBox,this.getBBox=Td}catch(t){}else this._gsapBBox&&(e=this._gsapBBox());return i&&(n?i.insertBefore(this,n):i.appendChild(this)),Re.removeChild(r),this.style.cssText=a,e}function Ud(t,e){for(var r=e.length;r--;)if(t.hasAttribute(e[r]))return t.getAttribute(e[r])}function Vd(e){var r;try{r=e.getBBox()}catch(t){r=Td.call(e,!0)}return r&&(r.width||r.height)||e.getBBox===Td||(r=Td.call(e,!0)),!r||r.width||r.x||r.y?r:{x:+Ud(e,["x","cx","x1"])||0,y:+Ud(e,["y","cy","y1"])||0,width:0,height:0}}function Wd(t){return!(!t.getCTM||t.parentNode&&!t.ownerSVGElement||!Vd(t))}function Xd(t,e){if(e){var r,i=t.style;e in ar&&e!==pr&&(e=cr),i.removeProperty?("ms"!==(r=e.substr(0,2))&&"webkit"!==e.substr(0,6)||(e="-"+e),i.removeProperty("--"===r?e:e.replace(hr,"-$1").toLowerCase())):i.removeAttribute(e)}}function Yd(t,e,r,i,n,a){var s=new _e(t._pt,e,r,0,1,a?Ad:zd);return(t._pt=s).b=i,s.e=n,t._props.push(r),s}function _d(t,e,r,i){var n,a,s,o,u=parseFloat(r)||0,h=(r+"").trim().substr((u+"").length)||"px",l=Le.style,f=lr.test(e),d="svg"===t.tagName.toLowerCase(),c=(d?"client":"offset")+(f?"Width":"Height"),p="px"===i,_="%"===i;if(i===h||!u||gr[i]||gr[h])return u;if("px"===h||p||(u=_d(t,e,r,"px")),o=t.getCTM&&Wd(t),(_||"%"===h)&&(ar[e]||~e.indexOf("adius")))return n=o?t.getBBox()[f?"width":"height"]:t[c],ia(_?u/n*100:u/100*n);if(l[f?"width":"height"]=100+(p?h:i),a=~e.indexOf("adius")||"em"===i&&t.appendChild&&!d?t:t.parentNode,o&&(a=(t.ownerSVGElement||{}).parentNode),a&&a!==De&&a.appendChild||(a=De.body),(s=a._gsap)&&_&&s.width&&f&&s.time===Rt.time&&!s.uncache)return ia(u/s.width*100);if(!_||"height"!==e&&"width"!==e)!_&&"%"!==h||vr[Pd(a,"display")]||(l.position=Pd(t,"position")),a===t&&(l.position="static"),a.appendChild(Le),n=Le[c],a.removeChild(Le),l.position="absolute";else{var m=t.style[e];t.style[e]=100+i,n=t[c],m?t.style[e]=m:Xd(t,e)}return f&&_&&((s=fa(a)).time=Rt.time,s.width=a[c]),ia(p?n*u/100:n&&u?100/n*u:0)}function be(t,e,r,i){if(!r||"none"===r){var n=mr(e,t,1),a=n&&Pd(t,n,1);a&&a!==r?(e=n,r=a):"borderColor"===e&&(r=Pd(t,"borderTopColor"))}var s,o,u,h,l,f,d,c,p,_,m,g=new _e(this._pt,t.style,e,0,1,ue),v=0,y=0;if(g.b=r,g.e=i,r+="","auto"===(i+="")&&(f=t.style[e],t.style[e]=i,i=Pd(t,e)||i,f?t.style[e]=f:Xd(t,e)),Fb(s=[r,i]),i=s[1],u=(r=s[0]).match(rt)||[],(i.match(rt)||[]).length){for(;o=rt.exec(i);)d=o[0],p=i.substring(v,o.index),l?l=(l+1)%5:"rgba("!==p.substr(-5)&&"hsla("!==p.substr(-5)||(l=1),d!==(f=u[y++]||"")&&(h=parseFloat(f)||0,m=f.substr((h+"").length),"="===d.charAt(1)&&(d=ka(h,d)+m),c=parseFloat(d),_=d.substr((c+"").length),v=rt.lastIndex-_.length,_||(_=_||q.units[e]||m,v===i.length&&(i+=_,g.e+=_)),m!==_&&(h=_d(t,e,f,_)||0),g._pt={_next:g._pt,p:p||1===y?p:",",s:h,c:c-h,m:l&&l<4||"zIndex"===e?Math.round:0});g.c=v<i.length?i.substring(v,i.length):""}else g.r="display"===e&&"none"===i?Ad:zd;return nt.test(i)&&(g.e=0),this._pt=g}function de(t){var e=t.split(" "),r=e[0],i=e[1]||"50%";return"top"!==r&&"bottom"!==r&&"left"!==i&&"right"!==i||(t=r,r=i,i=t),e[0]=Tr[r]||r,e[1]=Tr[i]||i,e.join(" ")}function ee(t,e){if(e.tween&&e.tween._time===e.tween._dur){var r,i,n,a=e.t,s=a.style,o=e.u,u=a._gsap;if("all"===o||!0===o)s.cssText="",i=1;else for(n=(o=o.split(",")).length;-1<--n;)r=o[n],ar[r]&&(i=1,r="transformOrigin"===r?pr:cr),Xd(a,r);i&&(Xd(a,cr),u&&(u.svg&&a.removeAttribute("transform"),Or(a,1),u.uncache=1,Kd(s)))}}function ie(t){return"matrix(1, 0, 0, 1, 0, 0)"===t||"none"===t||!t}function je(t){var e=Pd(t,cr);return ie(e)?wr:e.substr(7).match(et).map(ia)}function ke(t,e){var r,i,n,a,s=t._gsap||fa(t),o=t.style,u=je(t);return s.svg&&t.getAttribute("transform")?"1,0,0,1,0,0"===(u=[(n=t.transform.baseVal.consolidate().matrix).a,n.b,n.c,n.d,n.e,n.f]).join(",")?wr:u:(u!==wr||t.offsetParent||t===Re||s.svg||(n=o.display,o.display="block",(r=t.parentNode)&&t.offsetParent||(a=1,i=t.nextElementSibling,Re.appendChild(t)),u=je(t),n?o.display=n:Xd(t,"display"),a&&(i?r.insertBefore(t,i):r?r.appendChild(t):Re.removeChild(t))),e&&6<u.length?[u[0],u[1],u[4],u[5],u[12],u[13]]:u)}function le(t,e,r,i,n,a){var s,o,u,h=t._gsap,l=n||ke(t,!0),f=h.xOrigin||0,d=h.yOrigin||0,c=h.xOffset||0,p=h.yOffset||0,_=l[0],m=l[1],g=l[2],v=l[3],y=l[4],T=l[5],b=e.split(" "),w=parseFloat(b[0])||0,x=parseFloat(b[1])||0;r?l!==wr&&(o=_*v-m*g)&&(u=w*(-m/o)+x*(_/o)-(_*T-m*y)/o,w=w*(v/o)+x*(-g/o)+(g*T-v*y)/o,x=u):(w=(s=Vd(t)).x+(~b[0].indexOf("%")?w/100*s.width:w),x=s.y+(~(b[1]||b[0]).indexOf("%")?x/100*s.height:x)),i||!1!==i&&h.smooth?(y=w-f,T=x-d,h.xOffset=c+(y*_+T*g)-y,h.yOffset=p+(y*m+T*v)-T):h.xOffset=h.yOffset=0,h.xOrigin=w,h.yOrigin=x,h.smooth=!!i,h.origin=e,h.originIsAbsolute=!!r,t.style[pr]="0px 0px",a&&(Yd(a,h,"xOrigin",f,w),Yd(a,h,"yOrigin",d,x),Yd(a,h,"xOffset",c,h.xOffset),Yd(a,h,"yOffset",p,h.yOffset)),t.setAttribute("data-svg-origin",w+" "+x)}function oe(t,e,r){var i=Ya(e);return ia(parseFloat(e)+parseFloat(_d(t,"x",r+"px",i)))+i}function ve(t,e,i,n,a){var s,o,u=360,h=r(a),l=parseFloat(a)*(h&&~a.indexOf("rad")?sr:1)-n,f=n+l+"deg";return h&&("short"===(s=a.split("_")[1])&&(l%=u)!==l%180&&(l+=l<0?u:-u),"cw"===s&&l<0?l=(l+36e9)%u-~~(l/u)*u:"ccw"===s&&0<l&&(l=(l-36e9)%u-~~(l/u)*u)),t._pt=o=new _e(t._pt,e,i,n,l,wd),o.e=f,o.u="deg",t._props.push(i),o}function we(t,e){for(var r in e)t[r]=e[r];return t}function xe(t,e,r){var i,n,a,s,o,u,h,l=we({},r._gsap),f=r.style;for(n in l.svg?(a=r.getAttribute("transform"),r.setAttribute("transform",""),f[cr]=e,i=Or(r,1),Xd(r,cr),r.setAttribute("transform",a)):(a=getComputedStyle(r)[cr],f[cr]=e,i=Or(r,1),f[cr]=a),ar)(a=l[n])!==(s=i[n])&&"perspective,force3D,transformOrigin,svgOrigin".indexOf(n)<0&&(o=Ya(a)!==(h=Ya(s))?_d(r,n,a,h):parseFloat(a),u=parseFloat(s),t._pt=new _e(t._pt,i,n,o,u-o,vd),t._pt.u=h||0,t._props.push(n));we(i,l)}var Ee,De,Re,Fe,Le,Ie,Be,Ye,qe=Lt.Power0,Ve=Lt.Power1,Ue=Lt.Power2,Xe=Lt.Power3,Ne=Lt.Power4,Ge=Lt.Linear,We=Lt.Quad,Qe=Lt.Cubic,Ke=Lt.Quart,Je=Lt.Quint,He=Lt.Strong,$e=Lt.Elastic,Ze=Lt.Back,tr=Lt.SteppedEase,er=Lt.Bounce,rr=Lt.Sine,ir=Lt.Expo,nr=Lt.Circ,ar={},sr=180/Math.PI,or=Math.PI/180,ur=Math.atan2,hr=/([A-Z])/g,lr=/(left|right|width|margin|padding|x)/i,fr=/[\s,\(]\S/,dr={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},cr="transform",pr=cr+"Origin",_r="O,Moz,ms,Ms,Webkit".split(","),mr=function _checkPropPrefix(t,e,r){var i=(e||Le).style,n=5;if(t in i&&!r)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);n--&&!(_r[n]+t in i););return n<0?null:(3===n?"ms":0<=n?_r[n]:"")+t},gr={deg:1,rad:1,turn:1},vr={grid:1,flex:1},yr=function _get(t,e,r,i){var n;return Fe||Sd(),e in dr&&"transform"!==e&&~(e=dr[e]).indexOf(",")&&(e=e.split(",")[0]),ar[e]&&"transform"!==e?(n=Or(t,i),n="transformOrigin"!==e?n[e]:n.svg?n.origin:kr(Pd(t,pr))+" "+n.zOrigin+"px"):(n=t.style[e])&&"auto"!==n&&!i&&!~(n+"").indexOf("calc(")||(n=br[e]&&br[e](t,e,r)||Pd(t,e)||ga(t,e)||("opacity"===e?1:0)),r&&!~(n+"").trim().indexOf(" ")?_d(t,e,n,r)+r:n},Tr={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},br={clearProps:function clearProps(t,e,r,i,n){if("isFromStart"!==n.data){var a=t._pt=new _e(t._pt,e,r,0,0,ee);return a.u=i,a.pr=-10,a.tween=n,t._props.push(r),1}}},wr=[1,0,0,1,0,0],xr={},Or=function _parseTransform(t,e){var r=t._gsap||new Vt(t);if("x"in r&&!e&&!r.uncache)return r;var i,n,a,s,o,u,h,l,f,d,c,p,_,m,g,v,y,T,b,w,x,O,k,M,P,C,A,S,z,E,D,R,F=t.style,L=r.scaleX<0,I="deg",B=getComputedStyle(t),Y=Pd(t,pr)||"0";return i=n=a=u=h=l=f=d=c=0,s=o=1,r.svg=!(!t.getCTM||!Wd(t)),B.translate&&("none"===B.translate&&"none"===B.scale&&"none"===B.rotate||(F[cr]=("none"!==B.translate?"translate3d("+(B.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+("none"!==B.rotate?"rotate("+B.rotate+") ":"")+("none"!==B.scale?"scale("+B.scale.split(" ").join(",")+") ":"")+("none"!==B[cr]?B[cr]:"")),F.scale=F.rotate=F.translate="none"),m=ke(t,r.svg),r.svg&&(M=r.uncache?(P=t.getBBox(),Y=r.xOrigin-P.x+"px "+(r.yOrigin-P.y)+"px",""):!e&&t.getAttribute("data-svg-origin"),le(t,M||Y,!!M||r.originIsAbsolute,!1!==r.smooth,m)),p=r.xOrigin||0,_=r.yOrigin||0,m!==wr&&(T=m[0],b=m[1],w=m[2],x=m[3],i=O=m[4],n=k=m[5],6===m.length?(s=Math.sqrt(T*T+b*b),o=Math.sqrt(x*x+w*w),u=T||b?ur(b,T)*sr:0,(f=w||x?ur(w,x)*sr+u:0)&&(o*=Math.abs(Math.cos(f*or))),r.svg&&(i-=p-(p*T+_*w),n-=_-(p*b+_*x))):(R=m[6],E=m[7],A=m[8],S=m[9],z=m[10],D=m[11],i=m[12],n=m[13],a=m[14],h=(g=ur(R,z))*sr,g&&(M=O*(v=Math.cos(-g))+A*(y=Math.sin(-g)),P=k*v+S*y,C=R*v+z*y,A=O*-y+A*v,S=k*-y+S*v,z=R*-y+z*v,D=E*-y+D*v,O=M,k=P,R=C),l=(g=ur(-w,z))*sr,g&&(v=Math.cos(-g),D=x*(y=Math.sin(-g))+D*v,T=M=T*v-A*y,b=P=b*v-S*y,w=C=w*v-z*y),u=(g=ur(b,T))*sr,g&&(M=T*(v=Math.cos(g))+b*(y=Math.sin(g)),P=O*v+k*y,b=b*v-T*y,k=k*v-O*y,T=M,O=P),h&&359.9<Math.abs(h)+Math.abs(u)&&(h=u=0,l=180-l),s=ia(Math.sqrt(T*T+b*b+w*w)),o=ia(Math.sqrt(k*k+R*R)),g=ur(O,k),f=2e-4<Math.abs(g)?g*sr:0,c=D?1/(D<0?-D:D):0),r.svg&&(M=t.getAttribute("transform"),r.forceCSS=t.setAttribute("transform","")||!ie(Pd(t,cr)),M&&t.setAttribute("transform",M))),90<Math.abs(f)&&Math.abs(f)<270&&(L?(s*=-1,f+=u<=0?180:-180,u+=u<=0?180:-180):(o*=-1,f+=f<=0?180:-180)),e=e||r.uncache,r.x=i-((r.xPercent=i&&(!e&&r.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-i)?-50:0)))?t.offsetWidth*r.xPercent/100:0)+"px",r.y=n-((r.yPercent=n&&(!e&&r.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-n)?-50:0)))?t.offsetHeight*r.yPercent/100:0)+"px",r.z=a+"px",r.scaleX=ia(s),r.scaleY=ia(o),r.rotation=ia(u)+I,r.rotationX=ia(h)+I,r.rotationY=ia(l)+I,r.skewX=f+I,r.skewY=d+I,r.transformPerspective=c+"px",(r.zOrigin=parseFloat(Y.split(" ")[2])||!e&&r.zOrigin||0)&&(F[pr]=kr(Y)),r.xOffset=r.yOffset=0,r.force3D=q.force3D,r.renderTransform=r.svg?zr:Ye?Sr:Mr,r.uncache=0,r},kr=function _firstTwoOnly(t){return(t=t.split(" "))[0]+" "+t[1]},Mr=function _renderNon3DTransforms(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,Sr(t,e)},Pr="0deg",Cr="0px",Ar=") ",Sr=function _renderCSSTransforms(t,e){var r=e||this,i=r.xPercent,n=r.yPercent,a=r.x,s=r.y,o=r.z,u=r.rotation,h=r.rotationY,l=r.rotationX,f=r.skewX,d=r.skewY,c=r.scaleX,p=r.scaleY,_=r.transformPerspective,m=r.force3D,g=r.target,v=r.zOrigin,y="",T="auto"===m&&t&&1!==t||!0===m;if(v&&(l!==Pr||h!==Pr)){var b,w=parseFloat(h)*or,x=Math.sin(w),O=Math.cos(w);w=parseFloat(l)*or,b=Math.cos(w),a=oe(g,a,x*b*-v),s=oe(g,s,-Math.sin(w)*-v),o=oe(g,o,O*b*-v+v)}_!==Cr&&(y+="perspective("+_+Ar),(i||n)&&(y+="translate("+i+"%, "+n+"%) "),!T&&a===Cr&&s===Cr&&o===Cr||(y+=o!==Cr||T?"translate3d("+a+", "+s+", "+o+") ":"translate("+a+", "+s+Ar),u!==Pr&&(y+="rotate("+u+Ar),h!==Pr&&(y+="rotateY("+h+Ar),l!==Pr&&(y+="rotateX("+l+Ar),f===Pr&&d===Pr||(y+="skew("+f+", "+d+Ar),1===c&&1===p||(y+="scale("+c+", "+p+Ar),g.style[cr]=y||"translate(0, 0)"},zr=function _renderSVGTransforms(t,e){var r,i,n,a,s,o=e||this,u=o.xPercent,h=o.yPercent,l=o.x,f=o.y,d=o.rotation,c=o.skewX,p=o.skewY,_=o.scaleX,m=o.scaleY,g=o.target,v=o.xOrigin,y=o.yOrigin,T=o.xOffset,b=o.yOffset,w=o.forceCSS,x=parseFloat(l),O=parseFloat(f);d=parseFloat(d),c=parseFloat(c),(p=parseFloat(p))&&(c+=p=parseFloat(p),d+=p),d||c?(d*=or,c*=or,r=Math.cos(d)*_,i=Math.sin(d)*_,n=Math.sin(d-c)*-m,a=Math.cos(d-c)*m,c&&(p*=or,s=Math.tan(c-p),n*=s=Math.sqrt(1+s*s),a*=s,p&&(s=Math.tan(p),r*=s=Math.sqrt(1+s*s),i*=s)),r=ia(r),i=ia(i),n=ia(n),a=ia(a)):(r=_,a=m,i=n=0),(x&&!~(l+"").indexOf("px")||O&&!~(f+"").indexOf("px"))&&(x=_d(g,"x",l,"px"),O=_d(g,"y",f,"px")),(v||y||T||b)&&(x=ia(x+v-(v*r+y*n)+T),O=ia(O+y-(v*i+y*a)+b)),(u||h)&&(s=g.getBBox(),x=ia(x+u/100*s.width),O=ia(O+h/100*s.height)),s="matrix("+r+","+i+","+n+","+a+","+x+","+O+")",g.setAttribute("transform",s),w&&(g.style[cr]=s)};ha("padding,margin,Width,Radius",function(e,r){var t="Right",i="Bottom",n="Left",o=(r<3?["Top",t,i,n]:["Top"+n,"Top"+t,i+t,i+n]).map(function(t){return r<2?e+t:"border"+t+e});br[1<r?"border"+e:e]=function(e,t,r,i,n){var a,s;if(arguments.length<4)return a=o.map(function(t){return yr(e,t,r)}),5===(s=a.join(" ")).split(a[0]).length?a[0]:s;a=(i+"").split(" "),s={},o.forEach(function(t,e){return s[t]=a[e]=a[e]||a[(e-1)/2|0]}),e.init(t,s,n)}});var Er,Dr,Rr,Fr={name:"css",register:Sd,targetTest:function targetTest(t){return t.style&&t.nodeType},init:function init(t,e,i,n,a){var s,o,u,h,l,f,d,c,p,_,m,g,v,y,T,b,w=this._props,x=t.style,O=i.vars.startAt;for(d in Fe||Sd(),this.styles=this.styles||Md(t),b=this.styles.props,this.tween=i,e)if("autoRound"!==d&&(o=e[d],!pt[d]||!ac(d,e,i,n,t,a)))if(l=typeof o,f=br[d],"function"===l&&(l=typeof(o=o.call(i,n,t,a))),"string"===l&&~o.indexOf("random(")&&(o=ob(o)),f)f(this,t,d,o,i)&&(T=1);else if("--"===d.substr(0,2))s=(getComputedStyle(t).getPropertyValue(d)+"").trim(),o+="",Et.lastIndex=0,Et.test(s)||(c=Ya(s),p=Ya(o)),p?c!==p&&(s=_d(t,d,s,p)+p):c&&(o+=c),this.add(x,"setProperty",s,o,n,a,0,0,d),w.push(d),b.push(d,0,x[d]);else if("undefined"!==l){if(O&&d in O?(s="function"==typeof O[d]?O[d].call(i,n,t,a):O[d],r(s)&&~s.indexOf("random(")&&(s=ob(s)),Ya(s+"")||"auto"===s||(s+=q.units[d]||Ya(yr(t,d))||""),"="===(s+"").charAt(1)&&(s=yr(t,d))):s=yr(t,d),h=parseFloat(s),(_="string"===l&&"="===o.charAt(1)&&o.substr(0,2))&&(o=o.substr(2)),u=parseFloat(o),d in dr&&("autoAlpha"===d&&(1===h&&"hidden"===yr(t,"visibility")&&u&&(h=0),b.push("visibility",0,x.visibility),Yd(this,x,"visibility",h?"inherit":"hidden",u?"inherit":"hidden",!u)),"scale"!==d&&"transform"!==d&&~(d=dr[d]).indexOf(",")&&(d=d.split(",")[0])),m=d in ar)if(this.styles.save(d),g||((v=t._gsap).renderTransform&&!e.parseTransform||Or(t,e.parseTransform),y=!1!==e.smoothOrigin&&v.smooth,(g=this._pt=new _e(this._pt,x,cr,0,1,v.renderTransform,v,0,-1)).dep=1),"scale"===d)this._pt=new _e(this._pt,v,"scaleY",v.scaleY,(_?ka(v.scaleY,_+u):u)-v.scaleY||0,vd),this._pt.u=0,w.push("scaleY",d),d+="X";else{if("transformOrigin"===d){b.push(pr,0,x[pr]),o=de(o),v.svg?le(t,o,0,y,0,this):((p=parseFloat(o.split(" ")[2])||0)!==v.zOrigin&&Yd(this,v,"zOrigin",v.zOrigin,p),Yd(this,x,d,kr(s),kr(o)));continue}if("svgOrigin"===d){le(t,o,1,y,0,this);continue}if(d in xr){ve(this,v,d,h,_?ka(h,_+o):o);continue}if("smoothOrigin"===d){Yd(this,v,"smooth",v.smooth,o);continue}if("force3D"===d){v[d]=o;continue}if("transform"===d){xe(this,o,t);continue}}else d in x||(d=mr(d)||d);if(m||(u||0===u)&&(h||0===h)&&!fr.test(o)&&d in x)u=u||0,(c=(s+"").substr((h+"").length))!==(p=Ya(o)||(d in q.units?q.units[d]:c))&&(h=_d(t,d,s,p)),this._pt=new _e(this._pt,m?v:x,d,h,(_?ka(h,_+u):u)-h,m||"px"!==p&&"zIndex"!==d||!1===e.autoRound?vd:yd),this._pt.u=p||0,c!==p&&"%"!==p&&(this._pt.b=s,this._pt.r=xd);else if(d in x)be.call(this,t,d,s,_?_+o:o);else if(d in t)this.add(t,d,s||t[d],_?_+o:o,n,a);else if("parseTransform"!==d){Q(d,o);continue}m||(d in x?b.push(d,0,x[d]):b.push(d,1,s||t[d])),w.push(d)}T&&pe(this)},render:function render(t,e){if(e.tween._time||!Be())for(var r=e._pt;r;)r.r(t,r.d),r=r._next;else e.styles.revert()},get:yr,aliases:dr,getSetter:function getSetter(t,e,r){var i=dr[e];return i&&i.indexOf(",")<0&&(e=i),e in ar&&e!==pr&&(t._gsap.x||yr(t,"x"))?r&&Ie===r?"scale"===e?Ed:Dd:(Ie=r||{})&&("scale"===e?Fd:Gd):t.style&&!u(t.style[e])?Bd:~e.indexOf("-")?Cd:ne(t,e)},core:{_removeProperty:Xd,_getMatrix:ke}};ze.utils.checkPrefix=mr,ze.core.getStyleSaver=Md,Rr=ha((Er="x,y,z,scale,scaleX,scaleY,xPercent,yPercent")+","+(Dr="rotation,rotationX,rotationY,skewX,skewY")+",transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective",function(t){ar[t]=1}),ha(Dr,function(t){q.units[t]="deg",xr[t]=1}),dr[Rr[13]]=Er+","+Dr,ha("0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY",function(t){var e=t.split(":");dr[e[1]]=Rr[e[0]]}),ha("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(t){q.units[t]="px"}),ze.registerPlugin(Fr);var Lr=ze.registerPlugin(Fr)||ze,Ir=Lr.core.Tween;e.Back=Ze,e.Bounce=er,e.CSSPlugin=Fr,e.Circ=nr,e.Cubic=Qe,e.Elastic=$e,e.Expo=ir,e.Linear=Ge,e.Power0=qe,e.Power1=Ve,e.Power2=Ue,e.Power3=Xe,e.Power4=Ne,e.Quad=We,e.Quart=Ke,e.Quint=Je,e.Sine=rr,e.SteppedEase=tr,e.Strong=He,e.TimelineLite=Xt,e.TimelineMax=Xt,e.TweenLite=$t,e.TweenMax=Ir,e.default=Lr,e.gsap=Lr;if (typeof(window)==="undefined"||window!==e){Object.defineProperty(e,"__esModule",{value:!0})} else {delete e.default}});


;
//---------------------------------------------------------------------
//
// QR Code Generator for JavaScript
//
// Copyright (c) 2009 Kazuhiko Arase
//
// URL: http://www.d-project.com/
//
// Licensed under the MIT license:
//  http://www.opensource.org/licenses/mit-license.php
//
// The word 'QR Code' is registered trademark of
// DENSO WAVE INCORPORATED
//  http://www.denso-wave.com/qrcode/faqpatent-e.html
//
//---------------------------------------------------------------------

var qrcode = function() {

  //---------------------------------------------------------------------
  // qrcode
  //---------------------------------------------------------------------

  /**
   * qrcode
   * @param typeNumber 1 to 40
   * @param errorCorrectionLevel 'L','M','Q','H'
   */
  var qrcode = function(typeNumber, errorCorrectionLevel) {

    var PAD0 = 0xEC;
    var PAD1 = 0x11;

    var _typeNumber = typeNumber;
    var _errorCorrectionLevel = QRErrorCorrectionLevel[errorCorrectionLevel];
    var _modules = null;
    var _moduleCount = 0;
    var _dataCache = null;
    var _dataList = [];

    var _this = {};

    var makeImpl = function(test, maskPattern) {

      _moduleCount = _typeNumber * 4 + 17;
      _modules = function(moduleCount) {
        var modules = new Array(moduleCount);
        for (var row = 0; row < moduleCount; row += 1) {
          modules[row] = new Array(moduleCount);
          for (var col = 0; col < moduleCount; col += 1) {
            modules[row][col] = null;
          }
        }
        return modules;
      }(_moduleCount);

      setupPositionProbePattern(0, 0);
      setupPositionProbePattern(_moduleCount - 7, 0);
      setupPositionProbePattern(0, _moduleCount - 7);
      setupPositionAdjustPattern();
      setupTimingPattern();
      setupTypeInfo(test, maskPattern);

      if (_typeNumber >= 7) {
        setupTypeNumber(test);
      }

      if (_dataCache == null) {
        _dataCache = createData(_typeNumber, _errorCorrectionLevel, _dataList);
      }

      mapData(_dataCache, maskPattern);
    };

    var setupPositionProbePattern = function(row, col) {

      for (var r = -1; r <= 7; r += 1) {

        if (row + r <= -1 || _moduleCount <= row + r) continue;

        for (var c = -1; c <= 7; c += 1) {

          if (col + c <= -1 || _moduleCount <= col + c) continue;

          if ( (0 <= r && r <= 6 && (c == 0 || c == 6) )
              || (0 <= c && c <= 6 && (r == 0 || r == 6) )
              || (2 <= r && r <= 4 && 2 <= c && c <= 4) ) {
            _modules[row + r][col + c] = true;
          } else {
            _modules[row + r][col + c] = false;
          }
        }
      }
    };

    var getBestMaskPattern = function() {

      var minLostPoint = 0;
      var pattern = 0;

      for (var i = 0; i < 8; i += 1) {

        makeImpl(true, i);

        var lostPoint = QRUtil.getLostPoint(_this);

        if (i == 0 || minLostPoint > lostPoint) {
          minLostPoint = lostPoint;
          pattern = i;
        }
      }

      return pattern;
    };

    var setupTimingPattern = function() {

      for (var r = 8; r < _moduleCount - 8; r += 1) {
        if (_modules[r][6] != null) {
          continue;
        }
        _modules[r][6] = (r % 2 == 0);
      }

      for (var c = 8; c < _moduleCount - 8; c += 1) {
        if (_modules[6][c] != null) {
          continue;
        }
        _modules[6][c] = (c % 2 == 0);
      }
    };

    var setupPositionAdjustPattern = function() {

      var pos = QRUtil.getPatternPosition(_typeNumber);

      for (var i = 0; i < pos.length; i += 1) {

        for (var j = 0; j < pos.length; j += 1) {

          var row = pos[i];
          var col = pos[j];

          if (_modules[row][col] != null) {
            continue;
          }

          for (var r = -2; r <= 2; r += 1) {

            for (var c = -2; c <= 2; c += 1) {

              if (r == -2 || r == 2 || c == -2 || c == 2
                  || (r == 0 && c == 0) ) {
                _modules[row + r][col + c] = true;
              } else {
                _modules[row + r][col + c] = false;
              }
            }
          }
        }
      }
    };

    var setupTypeNumber = function(test) {

      var bits = QRUtil.getBCHTypeNumber(_typeNumber);

      for (var i = 0; i < 18; i += 1) {
        var mod = (!test && ( (bits >> i) & 1) == 1);
        _modules[Math.floor(i / 3)][i % 3 + _moduleCount - 8 - 3] = mod;
      }

      for (var i = 0; i < 18; i += 1) {
        var mod = (!test && ( (bits >> i) & 1) == 1);
        _modules[i % 3 + _moduleCount - 8 - 3][Math.floor(i / 3)] = mod;
      }
    };

    var setupTypeInfo = function(test, maskPattern) {

      var data = (_errorCorrectionLevel << 3) | maskPattern;
      var bits = QRUtil.getBCHTypeInfo(data);

      // vertical
      for (var i = 0; i < 15; i += 1) {

        var mod = (!test && ( (bits >> i) & 1) == 1);

        if (i < 6) {
          _modules[i][8] = mod;
        } else if (i < 8) {
          _modules[i + 1][8] = mod;
        } else {
          _modules[_moduleCount - 15 + i][8] = mod;
        }
      }

      // horizontal
      for (var i = 0; i < 15; i += 1) {

        var mod = (!test && ( (bits >> i) & 1) == 1);

        if (i < 8) {
          _modules[8][_moduleCount - i - 1] = mod;
        } else if (i < 9) {
          _modules[8][15 - i - 1 + 1] = mod;
        } else {
          _modules[8][15 - i - 1] = mod;
        }
      }

      // fixed module
      _modules[_moduleCount - 8][8] = (!test);
    };

    var mapData = function(data, maskPattern) {

      var inc = -1;
      var row = _moduleCount - 1;
      var bitIndex = 7;
      var byteIndex = 0;
      var maskFunc = QRUtil.getMaskFunction(maskPattern);

      for (var col = _moduleCount - 1; col > 0; col -= 2) {

        if (col == 6) col -= 1;

        while (true) {

          for (var c = 0; c < 2; c += 1) {

            if (_modules[row][col - c] == null) {

              var dark = false;

              if (byteIndex < data.length) {
                dark = ( ( (data[byteIndex] >>> bitIndex) & 1) == 1);
              }

              var mask = maskFunc(row, col - c);

              if (mask) {
                dark = !dark;
              }

              _modules[row][col - c] = dark;
              bitIndex -= 1;

              if (bitIndex == -1) {
                byteIndex += 1;
                bitIndex = 7;
              }
            }
          }

          row += inc;

          if (row < 0 || _moduleCount <= row) {
            row -= inc;
            inc = -inc;
            break;
          }
        }
      }
    };

    var createBytes = function(buffer, rsBlocks) {

      var offset = 0;

      var maxDcCount = 0;
      var maxEcCount = 0;

      var dcdata = new Array(rsBlocks.length);
      var ecdata = new Array(rsBlocks.length);

      for (var r = 0; r < rsBlocks.length; r += 1) {

        var dcCount = rsBlocks[r].dataCount;
        var ecCount = rsBlocks[r].totalCount - dcCount;

        maxDcCount = Math.max(maxDcCount, dcCount);
        maxEcCount = Math.max(maxEcCount, ecCount);

        dcdata[r] = new Array(dcCount);

        for (var i = 0; i < dcdata[r].length; i += 1) {
          dcdata[r][i] = 0xff & buffer.getBuffer()[i + offset];
        }
        offset += dcCount;

        var rsPoly = QRUtil.getErrorCorrectPolynomial(ecCount);
        var rawPoly = qrPolynomial(dcdata[r], rsPoly.getLength() - 1);

        var modPoly = rawPoly.mod(rsPoly);
        ecdata[r] = new Array(rsPoly.getLength() - 1);
        for (var i = 0; i < ecdata[r].length; i += 1) {
          var modIndex = i + modPoly.getLength() - ecdata[r].length;
          ecdata[r][i] = (modIndex >= 0)? modPoly.getAt(modIndex) : 0;
        }
      }

      var totalCodeCount = 0;
      for (var i = 0; i < rsBlocks.length; i += 1) {
        totalCodeCount += rsBlocks[i].totalCount;
      }

      var data = new Array(totalCodeCount);
      var index = 0;

      for (var i = 0; i < maxDcCount; i += 1) {
        for (var r = 0; r < rsBlocks.length; r += 1) {
          if (i < dcdata[r].length) {
            data[index] = dcdata[r][i];
            index += 1;
          }
        }
      }

      for (var i = 0; i < maxEcCount; i += 1) {
        for (var r = 0; r < rsBlocks.length; r += 1) {
          if (i < ecdata[r].length) {
            data[index] = ecdata[r][i];
            index += 1;
          }
        }
      }

      return data;
    };

    var createData = function(typeNumber, errorCorrectionLevel, dataList) {

      var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, errorCorrectionLevel);

      var buffer = qrBitBuffer();

      for (var i = 0; i < dataList.length; i += 1) {
        var data = dataList[i];
        buffer.put(data.getMode(), 4);
        buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber) );
        data.write(buffer);
      }

      // calc num max data.
      var totalDataCount = 0;
      for (var i = 0; i < rsBlocks.length; i += 1) {
        totalDataCount += rsBlocks[i].dataCount;
      }

      if (buffer.getLengthInBits() > totalDataCount * 8) {
        throw 'code length overflow. ('
          + buffer.getLengthInBits()
          + '>'
          + totalDataCount * 8
          + ')';
      }

      // end code
      if (buffer.getLengthInBits() + 4 <= totalDataCount * 8) {
        buffer.put(0, 4);
      }

      // padding
      while (buffer.getLengthInBits() % 8 != 0) {
        buffer.putBit(false);
      }

      // padding
      while (true) {

        if (buffer.getLengthInBits() >= totalDataCount * 8) {
          break;
        }
        buffer.put(PAD0, 8);

        if (buffer.getLengthInBits() >= totalDataCount * 8) {
          break;
        }
        buffer.put(PAD1, 8);
      }

      return createBytes(buffer, rsBlocks);
    };

    _this.addData = function(data, mode) {

      mode = mode || 'Byte';

      var newData = null;

      switch(mode) {
      case 'Numeric' :
        newData = qrNumber(data);
        break;
      case 'Alphanumeric' :
        newData = qrAlphaNum(data);
        break;
      case 'Byte' :
        newData = qr8BitByte(data);
        break;
      case 'Kanji' :
        newData = qrKanji(data);
        break;
      default :
        throw 'mode:' + mode;
      }

      _dataList.push(newData);
      _dataCache = null;
    };

    _this.isDark = function(row, col) {
      if (row < 0 || _moduleCount <= row || col < 0 || _moduleCount <= col) {
        throw row + ',' + col;
      }
      return _modules[row][col];
    };

    _this.getModuleCount = function() {
      return _moduleCount;
    };

    _this.make = function() {
      if (_typeNumber < 1) {
        var typeNumber = 1;

        for (; typeNumber < 40; typeNumber++) {
          var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, _errorCorrectionLevel);
          var buffer = qrBitBuffer();

          for (var i = 0; i < _dataList.length; i++) {
            var data = _dataList[i];
            buffer.put(data.getMode(), 4);
            buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber) );
            data.write(buffer);
          }

          var totalDataCount = 0;
          for (var i = 0; i < rsBlocks.length; i++) {
            totalDataCount += rsBlocks[i].dataCount;
          }

          if (buffer.getLengthInBits() <= totalDataCount * 8) {
            break;
          }
        }

        _typeNumber = typeNumber;
      }

      makeImpl(false, getBestMaskPattern() );
    };

    _this.createTableTag = function(cellSize, margin) {

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      var qrHtml = '';

      qrHtml += '<table style="';
      qrHtml += ' border-width: 0px; border-style: none;';
      qrHtml += ' border-collapse: collapse;';
      qrHtml += ' padding: 0px; margin: ' + margin + 'px;';
      qrHtml += '">';
      qrHtml += '<tbody>';

      for (var r = 0; r < _this.getModuleCount(); r += 1) {

        qrHtml += '<tr>';

        for (var c = 0; c < _this.getModuleCount(); c += 1) {
          qrHtml += '<td style="';
          qrHtml += ' border-width: 0px; border-style: none;';
          qrHtml += ' border-collapse: collapse;';
          qrHtml += ' padding: 0px; margin: 0px;';
          qrHtml += ' width: ' + cellSize + 'px;';
          qrHtml += ' height: ' + cellSize + 'px;';
          qrHtml += ' background-color: ';
          qrHtml += _this.isDark(r, c)? '#000000' : '#ffffff';
          qrHtml += ';';
          qrHtml += '"/>';
        }

        qrHtml += '</tr>';
      }

      qrHtml += '</tbody>';
      qrHtml += '</table>';

      return qrHtml;
    };

    _this.createSvgTag = function(cellSize, margin, alt, title) {

      var opts = {};
      if (typeof arguments[0] == 'object') {
        // Called by options.
        opts = arguments[0];
        // overwrite cellSize and margin.
        cellSize = opts.cellSize;
        margin = opts.margin;
        alt = opts.alt;
        title = opts.title;
      }

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      // Compose alt property surrogate
      alt = (typeof alt === 'string') ? {text: alt} : alt || {};
      alt.text = alt.text || null;
      alt.id = (alt.text) ? alt.id || 'qrcode-description' : null;

      // Compose title property surrogate
      title = (typeof title === 'string') ? {text: title} : title || {};
      title.text = title.text || null;
      title.id = (title.text) ? title.id || 'qrcode-title' : null;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var c, mc, r, mr, qrSvg='', rect;

      rect = 'l' + cellSize + ',0 0,' + cellSize +
        ' -' + cellSize + ',0 0,-' + cellSize + 'z ';

      qrSvg += '<svg version="1.1" xmlns="http://www.w3.org/2000/svg"';
      qrSvg += !opts.scalable ? ' width="' + size + 'px" height="' + size + 'px"' : '';
      qrSvg += ' viewBox="0 0 ' + size + ' ' + size + '" ';
      qrSvg += ' preserveAspectRatio="xMinYMin meet"';
      qrSvg += (title.text || alt.text) ? ' role="img" aria-labelledby="' +
          escapeXml([title.id, alt.id].join(' ').trim() ) + '"' : '';
      qrSvg += '>';
      qrSvg += (title.text) ? '<title id="' + escapeXml(title.id) + '">' +
          escapeXml(title.text) + '</title>' : '';
      qrSvg += (alt.text) ? '<description id="' + escapeXml(alt.id) + '">' +
          escapeXml(alt.text) + '</description>' : '';
      qrSvg += '<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>';
      qrSvg += '<path d="';

      for (r = 0; r < _this.getModuleCount(); r += 1) {
        mr = r * cellSize + margin;
        for (c = 0; c < _this.getModuleCount(); c += 1) {
          if (_this.isDark(r, c) ) {
            mc = c*cellSize+margin;
            qrSvg += 'M' + mc + ',' + mr + rect;
          }
        }
      }

      qrSvg += '" stroke="transparent" fill="black"/>';
      qrSvg += '</svg>';

      return qrSvg;
    };

    _this.createDataURL = function(cellSize, margin) {

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var min = margin;
      var max = size - margin;

      return createDataURL(size, size, function(x, y) {
        if (min <= x && x < max && min <= y && y < max) {
          var c = Math.floor( (x - min) / cellSize);
          var r = Math.floor( (y - min) / cellSize);
          return _this.isDark(r, c)? 0 : 1;
        } else {
          return 1;
        }
      } );
    };

    _this.createImgTag = function(cellSize, margin, alt) {

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;

      var img = '';
      img += '<img';
      img += '\u0020src="';
      img += _this.createDataURL(cellSize, margin);
      img += '"';
      img += '\u0020width="';
      img += size;
      img += '"';
      img += '\u0020height="';
      img += size;
      img += '"';
      if (alt) {
        img += '\u0020alt="';
        img += escapeXml(alt);
        img += '"';
      }
      img += '/>';

      return img;
    };

    var escapeXml = function(s) {
      var escaped = '';
      for (var i = 0; i < s.length; i += 1) {
        var c = s.charAt(i);
        switch(c) {
        case '<': escaped += '&lt;'; break;
        case '>': escaped += '&gt;'; break;
        case '&': escaped += '&amp;'; break;
        case '"': escaped += '&quot;'; break;
        default : escaped += c; break;
        }
      }
      return escaped;
    };

    var _createHalfASCII = function(margin) {
      var cellSize = 1;
      margin = (typeof margin == 'undefined')? cellSize * 2 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var min = margin;
      var max = size - margin;

      var y, x, r1, r2, p;

      var blocks = {
        '██': '█',
        '█ ': '▀',
        ' █': '▄',
        '  ': ' '
      };

      var blocksLastLineNoMargin = {
        '██': '▀',
        '█ ': '▀',
        ' █': ' ',
        '  ': ' '
      };

      var ascii = '';
      for (y = 0; y < size; y += 2) {
        r1 = Math.floor((y - min) / cellSize);
        r2 = Math.floor((y + 1 - min) / cellSize);
        for (x = 0; x < size; x += 1) {
          p = '█';

          if (min <= x && x < max && min <= y && y < max && _this.isDark(r1, Math.floor((x - min) / cellSize))) {
            p = ' ';
          }

          if (min <= x && x < max && min <= y+1 && y+1 < max && _this.isDark(r2, Math.floor((x - min) / cellSize))) {
            p += ' ';
          }
          else {
            p += '█';
          }

          // Output 2 characters per pixel, to create full square. 1 character per pixels gives only half width of square.
          ascii += (margin < 1 && y+1 >= max) ? blocksLastLineNoMargin[p] : blocks[p];
        }

        ascii += '\n';
      }

      if (size % 2 && margin > 0) {
        return ascii.substring(0, ascii.length - size - 1) + Array(size+1).join('▀');
      }

      return ascii.substring(0, ascii.length-1);
    };

    _this.createASCII = function(cellSize, margin) {
      cellSize = cellSize || 1;

      if (cellSize < 2) {
        return _createHalfASCII(margin);
      }

      cellSize -= 1;
      margin = (typeof margin == 'undefined')? cellSize * 2 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var min = margin;
      var max = size - margin;

      var y, x, r, p;

      var white = Array(cellSize+1).join('██');
      var black = Array(cellSize+1).join('  ');

      var ascii = '';
      var line = '';
      for (y = 0; y < size; y += 1) {
        r = Math.floor( (y - min) / cellSize);
        line = '';
        for (x = 0; x < size; x += 1) {
          p = 1;

          if (min <= x && x < max && min <= y && y < max && _this.isDark(r, Math.floor((x - min) / cellSize))) {
            p = 0;
          }

          // Output 2 characters per pixel, to create full square. 1 character per pixels gives only half width of square.
          line += p ? white : black;
        }

        for (r = 0; r < cellSize; r += 1) {
          ascii += line + '\n';
        }
      }

      return ascii.substring(0, ascii.length-1);
    };

    _this.renderTo2dContext = function(context, cellSize) {
      cellSize = cellSize || 2;
      var length = _this.getModuleCount();
      for (var row = 0; row < length; row++) {
        for (var col = 0; col < length; col++) {
          context.fillStyle = _this.isDark(row, col) ? 'black' : 'white';
          context.fillRect(row * cellSize, col * cellSize, cellSize, cellSize);
        }
      }
    }

    return _this;
  };

  //---------------------------------------------------------------------
  // qrcode.stringToBytes
  //---------------------------------------------------------------------

  qrcode.stringToBytesFuncs = {
    'default' : function(s) {
      var bytes = [];
      for (var i = 0; i < s.length; i += 1) {
        var c = s.charCodeAt(i);
        bytes.push(c & 0xff);
      }
      return bytes;
    }
  };

  qrcode.stringToBytes = qrcode.stringToBytesFuncs['default'];

  //---------------------------------------------------------------------
  // qrcode.createStringToBytes
  //---------------------------------------------------------------------

  /**
   * @param unicodeData base64 string of byte array.
   * [16bit Unicode],[16bit Bytes], ...
   * @param numChars
   */
  qrcode.createStringToBytes = function(unicodeData, numChars) {

    // create conversion map.

    var unicodeMap = function() {

      var bin = base64DecodeInputStream(unicodeData);
      var read = function() {
        var b = bin.read();
        if (b == -1) throw 'eof';
        return b;
      };

      var count = 0;
      var unicodeMap = {};
      while (true) {
        var b0 = bin.read();
        if (b0 == -1) break;
        var b1 = read();
        var b2 = read();
        var b3 = read();
        var k = String.fromCharCode( (b0 << 8) | b1);
        var v = (b2 << 8) | b3;
        unicodeMap[k] = v;
        count += 1;
      }
      if (count != numChars) {
        throw count + ' != ' + numChars;
      }

      return unicodeMap;
    }();

    var unknownChar = '?'.charCodeAt(0);

    return function(s) {
      var bytes = [];
      for (var i = 0; i < s.length; i += 1) {
        var c = s.charCodeAt(i);
        if (c < 128) {
          bytes.push(c);
        } else {
          var b = unicodeMap[s.charAt(i)];
          if (typeof b == 'number') {
            if ( (b & 0xff) == b) {
              // 1byte
              bytes.push(b);
            } else {
              // 2bytes
              bytes.push(b >>> 8);
              bytes.push(b & 0xff);
            }
          } else {
            bytes.push(unknownChar);
          }
        }
      }
      return bytes;
    };
  };

  //---------------------------------------------------------------------
  // QRMode
  //---------------------------------------------------------------------

  var QRMode = {
    MODE_NUMBER :    1 << 0,
    MODE_ALPHA_NUM : 1 << 1,
    MODE_8BIT_BYTE : 1 << 2,
    MODE_KANJI :     1 << 3
  };

  //---------------------------------------------------------------------
  // QRErrorCorrectionLevel
  //---------------------------------------------------------------------

  var QRErrorCorrectionLevel = {
    L : 1,
    M : 0,
    Q : 3,
    H : 2
  };

  //---------------------------------------------------------------------
  // QRMaskPattern
  //---------------------------------------------------------------------

  var QRMaskPattern = {
    PATTERN000 : 0,
    PATTERN001 : 1,
    PATTERN010 : 2,
    PATTERN011 : 3,
    PATTERN100 : 4,
    PATTERN101 : 5,
    PATTERN110 : 6,
    PATTERN111 : 7
  };

  //---------------------------------------------------------------------
  // QRUtil
  //---------------------------------------------------------------------

  var QRUtil = function() {

    var PATTERN_POSITION_TABLE = [
      [],
      [6, 18],
      [6, 22],
      [6, 26],
      [6, 30],
      [6, 34],
      [6, 22, 38],
      [6, 24, 42],
      [6, 26, 46],
      [6, 28, 50],
      [6, 30, 54],
      [6, 32, 58],
      [6, 34, 62],
      [6, 26, 46, 66],
      [6, 26, 48, 70],
      [6, 26, 50, 74],
      [6, 30, 54, 78],
      [6, 30, 56, 82],
      [6, 30, 58, 86],
      [6, 34, 62, 90],
      [6, 28, 50, 72, 94],
      [6, 26, 50, 74, 98],
      [6, 30, 54, 78, 102],
      [6, 28, 54, 80, 106],
      [6, 32, 58, 84, 110],
      [6, 30, 58, 86, 114],
      [6, 34, 62, 90, 118],
      [6, 26, 50, 74, 98, 122],
      [6, 30, 54, 78, 102, 126],
      [6, 26, 52, 78, 104, 130],
      [6, 30, 56, 82, 108, 134],
      [6, 34, 60, 86, 112, 138],
      [6, 30, 58, 86, 114, 142],
      [6, 34, 62, 90, 118, 146],
      [6, 30, 54, 78, 102, 126, 150],
      [6, 24, 50, 76, 102, 128, 154],
      [6, 28, 54, 80, 106, 132, 158],
      [6, 32, 58, 84, 110, 136, 162],
      [6, 26, 54, 82, 110, 138, 166],
      [6, 30, 58, 86, 114, 142, 170]
    ];
    var G15 = (1 << 10) | (1 << 8) | (1 << 5) | (1 << 4) | (1 << 2) | (1 << 1) | (1 << 0);
    var G18 = (1 << 12) | (1 << 11) | (1 << 10) | (1 << 9) | (1 << 8) | (1 << 5) | (1 << 2) | (1 << 0);
    var G15_MASK = (1 << 14) | (1 << 12) | (1 << 10) | (1 << 4) | (1 << 1);

    var _this = {};

    var getBCHDigit = function(data) {
      var digit = 0;
      while (data != 0) {
        digit += 1;
        data >>>= 1;
      }
      return digit;
    };

    _this.getBCHTypeInfo = function(data) {
      var d = data << 10;
      while (getBCHDigit(d) - getBCHDigit(G15) >= 0) {
        d ^= (G15 << (getBCHDigit(d) - getBCHDigit(G15) ) );
      }
      return ( (data << 10) | d) ^ G15_MASK;
    };

    _this.getBCHTypeNumber = function(data) {
      var d = data << 12;
      while (getBCHDigit(d) - getBCHDigit(G18) >= 0) {
        d ^= (G18 << (getBCHDigit(d) - getBCHDigit(G18) ) );
      }
      return (data << 12) | d;
    };

    _this.getPatternPosition = function(typeNumber) {
      return PATTERN_POSITION_TABLE[typeNumber - 1];
    };

    _this.getMaskFunction = function(maskPattern) {

      switch (maskPattern) {

      case QRMaskPattern.PATTERN000 :
        return function(i, j) { return (i + j) % 2 == 0; };
      case QRMaskPattern.PATTERN001 :
        return function(i, j) { return i % 2 == 0; };
      case QRMaskPattern.PATTERN010 :
        return function(i, j) { return j % 3 == 0; };
      case QRMaskPattern.PATTERN011 :
        return function(i, j) { return (i + j) % 3 == 0; };
      case QRMaskPattern.PATTERN100 :
        return function(i, j) { return (Math.floor(i / 2) + Math.floor(j / 3) ) % 2 == 0; };
      case QRMaskPattern.PATTERN101 :
        return function(i, j) { return (i * j) % 2 + (i * j) % 3 == 0; };
      case QRMaskPattern.PATTERN110 :
        return function(i, j) { return ( (i * j) % 2 + (i * j) % 3) % 2 == 0; };
      case QRMaskPattern.PATTERN111 :
        return function(i, j) { return ( (i * j) % 3 + (i + j) % 2) % 2 == 0; };

      default :
        throw 'bad maskPattern:' + maskPattern;
      }
    };

    _this.getErrorCorrectPolynomial = function(errorCorrectLength) {
      var a = qrPolynomial([1], 0);
      for (var i = 0; i < errorCorrectLength; i += 1) {
        a = a.multiply(qrPolynomial([1, QRMath.gexp(i)], 0) );
      }
      return a;
    };

    _this.getLengthInBits = function(mode, type) {

      if (1 <= type && type < 10) {

        // 1 - 9

        switch(mode) {
        case QRMode.MODE_NUMBER    : return 10;
        case QRMode.MODE_ALPHA_NUM : return 9;
        case QRMode.MODE_8BIT_BYTE : return 8;
        case QRMode.MODE_KANJI     : return 8;
        default :
          throw 'mode:' + mode;
        }

      } else if (type < 27) {

        // 10 - 26

        switch(mode) {
        case QRMode.MODE_NUMBER    : return 12;
        case QRMode.MODE_ALPHA_NUM : return 11;
        case QRMode.MODE_8BIT_BYTE : return 16;
        case QRMode.MODE_KANJI     : return 10;
        default :
          throw 'mode:' + mode;
        }

      } else if (type < 41) {

        // 27 - 40

        switch(mode) {
        case QRMode.MODE_NUMBER    : return 14;
        case QRMode.MODE_ALPHA_NUM : return 13;
        case QRMode.MODE_8BIT_BYTE : return 16;
        case QRMode.MODE_KANJI     : return 12;
        default :
          throw 'mode:' + mode;
        }

      } else {
        throw 'type:' + type;
      }
    };

    _this.getLostPoint = function(qrcode) {

      var moduleCount = qrcode.getModuleCount();

      var lostPoint = 0;

      // LEVEL1

      for (var row = 0; row < moduleCount; row += 1) {
        for (var col = 0; col < moduleCount; col += 1) {

          var sameCount = 0;
          var dark = qrcode.isDark(row, col);

          for (var r = -1; r <= 1; r += 1) {

            if (row + r < 0 || moduleCount <= row + r) {
              continue;
            }

            for (var c = -1; c <= 1; c += 1) {

              if (col + c < 0 || moduleCount <= col + c) {
                continue;
              }

              if (r == 0 && c == 0) {
                continue;
              }

              if (dark == qrcode.isDark(row + r, col + c) ) {
                sameCount += 1;
              }
            }
          }

          if (sameCount > 5) {
            lostPoint += (3 + sameCount - 5);
          }
        }
      };

      // LEVEL2

      for (var row = 0; row < moduleCount - 1; row += 1) {
        for (var col = 0; col < moduleCount - 1; col += 1) {
          var count = 0;
          if (qrcode.isDark(row, col) ) count += 1;
          if (qrcode.isDark(row + 1, col) ) count += 1;
          if (qrcode.isDark(row, col + 1) ) count += 1;
          if (qrcode.isDark(row + 1, col + 1) ) count += 1;
          if (count == 0 || count == 4) {
            lostPoint += 3;
          }
        }
      }

      // LEVEL3

      for (var row = 0; row < moduleCount; row += 1) {
        for (var col = 0; col < moduleCount - 6; col += 1) {
          if (qrcode.isDark(row, col)
              && !qrcode.isDark(row, col + 1)
              &&  qrcode.isDark(row, col + 2)
              &&  qrcode.isDark(row, col + 3)
              &&  qrcode.isDark(row, col + 4)
              && !qrcode.isDark(row, col + 5)
              &&  qrcode.isDark(row, col + 6) ) {
            lostPoint += 40;
          }
        }
      }

      for (var col = 0; col < moduleCount; col += 1) {
        for (var row = 0; row < moduleCount - 6; row += 1) {
          if (qrcode.isDark(row, col)
              && !qrcode.isDark(row + 1, col)
              &&  qrcode.isDark(row + 2, col)
              &&  qrcode.isDark(row + 3, col)
              &&  qrcode.isDark(row + 4, col)
              && !qrcode.isDark(row + 5, col)
              &&  qrcode.isDark(row + 6, col) ) {
            lostPoint += 40;
          }
        }
      }

      // LEVEL4

      var darkCount = 0;

      for (var col = 0; col < moduleCount; col += 1) {
        for (var row = 0; row < moduleCount; row += 1) {
          if (qrcode.isDark(row, col) ) {
            darkCount += 1;
          }
        }
      }

      var ratio = Math.abs(100 * darkCount / moduleCount / moduleCount - 50) / 5;
      lostPoint += ratio * 10;

      return lostPoint;
    };

    return _this;
  }();

  //---------------------------------------------------------------------
  // QRMath
  //---------------------------------------------------------------------

  var QRMath = function() {

    var EXP_TABLE = new Array(256);
    var LOG_TABLE = new Array(256);

    // initialize tables
    for (var i = 0; i < 8; i += 1) {
      EXP_TABLE[i] = 1 << i;
    }
    for (var i = 8; i < 256; i += 1) {
      EXP_TABLE[i] = EXP_TABLE[i - 4]
        ^ EXP_TABLE[i - 5]
        ^ EXP_TABLE[i - 6]
        ^ EXP_TABLE[i - 8];
    }
    for (var i = 0; i < 255; i += 1) {
      LOG_TABLE[EXP_TABLE[i] ] = i;
    }

    var _this = {};

    _this.glog = function(n) {

      if (n < 1) {
        throw 'glog(' + n + ')';
      }

      return LOG_TABLE[n];
    };

    _this.gexp = function(n) {

      while (n < 0) {
        n += 255;
      }

      while (n >= 256) {
        n -= 255;
      }

      return EXP_TABLE[n];
    };

    return _this;
  }();

  //---------------------------------------------------------------------
  // qrPolynomial
  //---------------------------------------------------------------------

  function qrPolynomial(num, shift) {

    if (typeof num.length == 'undefined') {
      throw num.length + '/' + shift;
    }

    var _num = function() {
      var offset = 0;
      while (offset < num.length && num[offset] == 0) {
        offset += 1;
      }
      var _num = new Array(num.length - offset + shift);
      for (var i = 0; i < num.length - offset; i += 1) {
        _num[i] = num[i + offset];
      }
      return _num;
    }();

    var _this = {};

    _this.getAt = function(index) {
      return _num[index];
    };

    _this.getLength = function() {
      return _num.length;
    };

    _this.multiply = function(e) {

      var num = new Array(_this.getLength() + e.getLength() - 1);

      for (var i = 0; i < _this.getLength(); i += 1) {
        for (var j = 0; j < e.getLength(); j += 1) {
          num[i + j] ^= QRMath.gexp(QRMath.glog(_this.getAt(i) ) + QRMath.glog(e.getAt(j) ) );
        }
      }

      return qrPolynomial(num, 0);
    };

    _this.mod = function(e) {

      if (_this.getLength() - e.getLength() < 0) {
        return _this;
      }

      var ratio = QRMath.glog(_this.getAt(0) ) - QRMath.glog(e.getAt(0) );

      var num = new Array(_this.getLength() );
      for (var i = 0; i < _this.getLength(); i += 1) {
        num[i] = _this.getAt(i);
      }

      for (var i = 0; i < e.getLength(); i += 1) {
        num[i] ^= QRMath.gexp(QRMath.glog(e.getAt(i) ) + ratio);
      }

      // recursive call
      return qrPolynomial(num, 0).mod(e);
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // QRRSBlock
  //---------------------------------------------------------------------

  var QRRSBlock = function() {

    var RS_BLOCK_TABLE = [

      // L
      // M
      // Q
      // H

      // 1
      [1, 26, 19],
      [1, 26, 16],
      [1, 26, 13],
      [1, 26, 9],

      // 2
      [1, 44, 34],
      [1, 44, 28],
      [1, 44, 22],
      [1, 44, 16],

      // 3
      [1, 70, 55],
      [1, 70, 44],
      [2, 35, 17],
      [2, 35, 13],

      // 4
      [1, 100, 80],
      [2, 50, 32],
      [2, 50, 24],
      [4, 25, 9],

      // 5
      [1, 134, 108],
      [2, 67, 43],
      [2, 33, 15, 2, 34, 16],
      [2, 33, 11, 2, 34, 12],

      // 6
      [2, 86, 68],
      [4, 43, 27],
      [4, 43, 19],
      [4, 43, 15],

      // 7
      [2, 98, 78],
      [4, 49, 31],
      [2, 32, 14, 4, 33, 15],
      [4, 39, 13, 1, 40, 14],

      // 8
      [2, 121, 97],
      [2, 60, 38, 2, 61, 39],
      [4, 40, 18, 2, 41, 19],
      [4, 40, 14, 2, 41, 15],

      // 9
      [2, 146, 116],
      [3, 58, 36, 2, 59, 37],
      [4, 36, 16, 4, 37, 17],
      [4, 36, 12, 4, 37, 13],

      // 10
      [2, 86, 68, 2, 87, 69],
      [4, 69, 43, 1, 70, 44],
      [6, 43, 19, 2, 44, 20],
      [6, 43, 15, 2, 44, 16],

      // 11
      [4, 101, 81],
      [1, 80, 50, 4, 81, 51],
      [4, 50, 22, 4, 51, 23],
      [3, 36, 12, 8, 37, 13],

      // 12
      [2, 116, 92, 2, 117, 93],
      [6, 58, 36, 2, 59, 37],
      [4, 46, 20, 6, 47, 21],
      [7, 42, 14, 4, 43, 15],

      // 13
      [4, 133, 107],
      [8, 59, 37, 1, 60, 38],
      [8, 44, 20, 4, 45, 21],
      [12, 33, 11, 4, 34, 12],

      // 14
      [3, 145, 115, 1, 146, 116],
      [4, 64, 40, 5, 65, 41],
      [11, 36, 16, 5, 37, 17],
      [11, 36, 12, 5, 37, 13],

      // 15
      [5, 109, 87, 1, 110, 88],
      [5, 65, 41, 5, 66, 42],
      [5, 54, 24, 7, 55, 25],
      [11, 36, 12, 7, 37, 13],

      // 16
      [5, 122, 98, 1, 123, 99],
      [7, 73, 45, 3, 74, 46],
      [15, 43, 19, 2, 44, 20],
      [3, 45, 15, 13, 46, 16],

      // 17
      [1, 135, 107, 5, 136, 108],
      [10, 74, 46, 1, 75, 47],
      [1, 50, 22, 15, 51, 23],
      [2, 42, 14, 17, 43, 15],

      // 18
      [5, 150, 120, 1, 151, 121],
      [9, 69, 43, 4, 70, 44],
      [17, 50, 22, 1, 51, 23],
      [2, 42, 14, 19, 43, 15],

      // 19
      [3, 141, 113, 4, 142, 114],
      [3, 70, 44, 11, 71, 45],
      [17, 47, 21, 4, 48, 22],
      [9, 39, 13, 16, 40, 14],

      // 20
      [3, 135, 107, 5, 136, 108],
      [3, 67, 41, 13, 68, 42],
      [15, 54, 24, 5, 55, 25],
      [15, 43, 15, 10, 44, 16],

      // 21
      [4, 144, 116, 4, 145, 117],
      [17, 68, 42],
      [17, 50, 22, 6, 51, 23],
      [19, 46, 16, 6, 47, 17],

      // 22
      [2, 139, 111, 7, 140, 112],
      [17, 74, 46],
      [7, 54, 24, 16, 55, 25],
      [34, 37, 13],

      // 23
      [4, 151, 121, 5, 152, 122],
      [4, 75, 47, 14, 76, 48],
      [11, 54, 24, 14, 55, 25],
      [16, 45, 15, 14, 46, 16],

      // 24
      [6, 147, 117, 4, 148, 118],
      [6, 73, 45, 14, 74, 46],
      [11, 54, 24, 16, 55, 25],
      [30, 46, 16, 2, 47, 17],

      // 25
      [8, 132, 106, 4, 133, 107],
      [8, 75, 47, 13, 76, 48],
      [7, 54, 24, 22, 55, 25],
      [22, 45, 15, 13, 46, 16],

      // 26
      [10, 142, 114, 2, 143, 115],
      [19, 74, 46, 4, 75, 47],
      [28, 50, 22, 6, 51, 23],
      [33, 46, 16, 4, 47, 17],

      // 27
      [8, 152, 122, 4, 153, 123],
      [22, 73, 45, 3, 74, 46],
      [8, 53, 23, 26, 54, 24],
      [12, 45, 15, 28, 46, 16],

      // 28
      [3, 147, 117, 10, 148, 118],
      [3, 73, 45, 23, 74, 46],
      [4, 54, 24, 31, 55, 25],
      [11, 45, 15, 31, 46, 16],

      // 29
      [7, 146, 116, 7, 147, 117],
      [21, 73, 45, 7, 74, 46],
      [1, 53, 23, 37, 54, 24],
      [19, 45, 15, 26, 46, 16],

      // 30
      [5, 145, 115, 10, 146, 116],
      [19, 75, 47, 10, 76, 48],
      [15, 54, 24, 25, 55, 25],
      [23, 45, 15, 25, 46, 16],

      // 31
      [13, 145, 115, 3, 146, 116],
      [2, 74, 46, 29, 75, 47],
      [42, 54, 24, 1, 55, 25],
      [23, 45, 15, 28, 46, 16],

      // 32
      [17, 145, 115],
      [10, 74, 46, 23, 75, 47],
      [10, 54, 24, 35, 55, 25],
      [19, 45, 15, 35, 46, 16],

      // 33
      [17, 145, 115, 1, 146, 116],
      [14, 74, 46, 21, 75, 47],
      [29, 54, 24, 19, 55, 25],
      [11, 45, 15, 46, 46, 16],

      // 34
      [13, 145, 115, 6, 146, 116],
      [14, 74, 46, 23, 75, 47],
      [44, 54, 24, 7, 55, 25],
      [59, 46, 16, 1, 47, 17],

      // 35
      [12, 151, 121, 7, 152, 122],
      [12, 75, 47, 26, 76, 48],
      [39, 54, 24, 14, 55, 25],
      [22, 45, 15, 41, 46, 16],

      // 36
      [6, 151, 121, 14, 152, 122],
      [6, 75, 47, 34, 76, 48],
      [46, 54, 24, 10, 55, 25],
      [2, 45, 15, 64, 46, 16],

      // 37
      [17, 152, 122, 4, 153, 123],
      [29, 74, 46, 14, 75, 47],
      [49, 54, 24, 10, 55, 25],
      [24, 45, 15, 46, 46, 16],

      // 38
      [4, 152, 122, 18, 153, 123],
      [13, 74, 46, 32, 75, 47],
      [48, 54, 24, 14, 55, 25],
      [42, 45, 15, 32, 46, 16],

      // 39
      [20, 147, 117, 4, 148, 118],
      [40, 75, 47, 7, 76, 48],
      [43, 54, 24, 22, 55, 25],
      [10, 45, 15, 67, 46, 16],

      // 40
      [19, 148, 118, 6, 149, 119],
      [18, 75, 47, 31, 76, 48],
      [34, 54, 24, 34, 55, 25],
      [20, 45, 15, 61, 46, 16]
    ];

    var qrRSBlock = function(totalCount, dataCount) {
      var _this = {};
      _this.totalCount = totalCount;
      _this.dataCount = dataCount;
      return _this;
    };

    var _this = {};

    var getRsBlockTable = function(typeNumber, errorCorrectionLevel) {

      switch(errorCorrectionLevel) {
      case QRErrorCorrectionLevel.L :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 0];
      case QRErrorCorrectionLevel.M :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 1];
      case QRErrorCorrectionLevel.Q :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 2];
      case QRErrorCorrectionLevel.H :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 3];
      default :
        return undefined;
      }
    };

    _this.getRSBlocks = function(typeNumber, errorCorrectionLevel) {

      var rsBlock = getRsBlockTable(typeNumber, errorCorrectionLevel);

      if (typeof rsBlock == 'undefined') {
        throw 'bad rs block @ typeNumber:' + typeNumber +
            '/errorCorrectionLevel:' + errorCorrectionLevel;
      }

      var length = rsBlock.length / 3;

      var list = [];

      for (var i = 0; i < length; i += 1) {

        var count = rsBlock[i * 3 + 0];
        var totalCount = rsBlock[i * 3 + 1];
        var dataCount = rsBlock[i * 3 + 2];

        for (var j = 0; j < count; j += 1) {
          list.push(qrRSBlock(totalCount, dataCount) );
        }
      }

      return list;
    };

    return _this;
  }();

  //---------------------------------------------------------------------
  // qrBitBuffer
  //---------------------------------------------------------------------

  var qrBitBuffer = function() {

    var _buffer = [];
    var _length = 0;

    var _this = {};

    _this.getBuffer = function() {
      return _buffer;
    };

    _this.getAt = function(index) {
      var bufIndex = Math.floor(index / 8);
      return ( (_buffer[bufIndex] >>> (7 - index % 8) ) & 1) == 1;
    };

    _this.put = function(num, length) {
      for (var i = 0; i < length; i += 1) {
        _this.putBit( ( (num >>> (length - i - 1) ) & 1) == 1);
      }
    };

    _this.getLengthInBits = function() {
      return _length;
    };

    _this.putBit = function(bit) {

      var bufIndex = Math.floor(_length / 8);
      if (_buffer.length <= bufIndex) {
        _buffer.push(0);
      }

      if (bit) {
        _buffer[bufIndex] |= (0x80 >>> (_length % 8) );
      }

      _length += 1;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qrNumber
  //---------------------------------------------------------------------

  var qrNumber = function(data) {

    var _mode = QRMode.MODE_NUMBER;
    var _data = data;

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return _data.length;
    };

    _this.write = function(buffer) {

      var data = _data;

      var i = 0;

      while (i + 2 < data.length) {
        buffer.put(strToNum(data.substring(i, i + 3) ), 10);
        i += 3;
      }

      if (i < data.length) {
        if (data.length - i == 1) {
          buffer.put(strToNum(data.substring(i, i + 1) ), 4);
        } else if (data.length - i == 2) {
          buffer.put(strToNum(data.substring(i, i + 2) ), 7);
        }
      }
    };

    var strToNum = function(s) {
      var num = 0;
      for (var i = 0; i < s.length; i += 1) {
        num = num * 10 + chatToNum(s.charAt(i) );
      }
      return num;
    };

    var chatToNum = function(c) {
      if ('0' <= c && c <= '9') {
        return c.charCodeAt(0) - '0'.charCodeAt(0);
      }
      throw 'illegal char :' + c;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qrAlphaNum
  //---------------------------------------------------------------------

  var qrAlphaNum = function(data) {

    var _mode = QRMode.MODE_ALPHA_NUM;
    var _data = data;

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return _data.length;
    };

    _this.write = function(buffer) {

      var s = _data;

      var i = 0;

      while (i + 1 < s.length) {
        buffer.put(
          getCode(s.charAt(i) ) * 45 +
          getCode(s.charAt(i + 1) ), 11);
        i += 2;
      }

      if (i < s.length) {
        buffer.put(getCode(s.charAt(i) ), 6);
      }
    };

    var getCode = function(c) {

      if ('0' <= c && c <= '9') {
        return c.charCodeAt(0) - '0'.charCodeAt(0);
      } else if ('A' <= c && c <= 'Z') {
        return c.charCodeAt(0) - 'A'.charCodeAt(0) + 10;
      } else {
        switch (c) {
        case ' ' : return 36;
        case '$' : return 37;
        case '%' : return 38;
        case '*' : return 39;
        case '+' : return 40;
        case '-' : return 41;
        case '.' : return 42;
        case '/' : return 43;
        case ':' : return 44;
        default :
          throw 'illegal char :' + c;
        }
      }
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qr8BitByte
  //---------------------------------------------------------------------

  var qr8BitByte = function(data) {

    var _mode = QRMode.MODE_8BIT_BYTE;
    var _data = data;
    var _bytes = qrcode.stringToBytes(data);

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return _bytes.length;
    };

    _this.write = function(buffer) {
      for (var i = 0; i < _bytes.length; i += 1) {
        buffer.put(_bytes[i], 8);
      }
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qrKanji
  //---------------------------------------------------------------------

  var qrKanji = function(data) {

    var _mode = QRMode.MODE_KANJI;
    var _data = data;

    var stringToBytes = qrcode.stringToBytesFuncs['SJIS'];
    if (!stringToBytes) {
      throw 'sjis not supported.';
    }
    !function(c, code) {
      // self test for sjis support.
      var test = stringToBytes(c);
      if (test.length != 2 || ( (test[0] << 8) | test[1]) != code) {
        throw 'sjis not supported.';
      }
    }('\u53cb', 0x9746);

    var _bytes = stringToBytes(data);

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return ~~(_bytes.length / 2);
    };

    _this.write = function(buffer) {

      var data = _bytes;

      var i = 0;

      while (i + 1 < data.length) {

        var c = ( (0xff & data[i]) << 8) | (0xff & data[i + 1]);

        if (0x8140 <= c && c <= 0x9FFC) {
          c -= 0x8140;
        } else if (0xE040 <= c && c <= 0xEBBF) {
          c -= 0xC140;
        } else {
          throw 'illegal char at ' + (i + 1) + '/' + c;
        }

        c = ( (c >>> 8) & 0xff) * 0xC0 + (c & 0xff);

        buffer.put(c, 13);

        i += 2;
      }

      if (i < data.length) {
        throw 'illegal char at ' + (i + 1);
      }
    };

    return _this;
  };

  //=====================================================================
  // GIF Support etc.
  //

  //---------------------------------------------------------------------
  // byteArrayOutputStream
  //---------------------------------------------------------------------

  var byteArrayOutputStream = function() {

    var _bytes = [];

    var _this = {};

    _this.writeByte = function(b) {
      _bytes.push(b & 0xff);
    };

    _this.writeShort = function(i) {
      _this.writeByte(i);
      _this.writeByte(i >>> 8);
    };

    _this.writeBytes = function(b, off, len) {
      off = off || 0;
      len = len || b.length;
      for (var i = 0; i < len; i += 1) {
        _this.writeByte(b[i + off]);
      }
    };

    _this.writeString = function(s) {
      for (var i = 0; i < s.length; i += 1) {
        _this.writeByte(s.charCodeAt(i) );
      }
    };

    _this.toByteArray = function() {
      return _bytes;
    };

    _this.toString = function() {
      var s = '';
      s += '[';
      for (var i = 0; i < _bytes.length; i += 1) {
        if (i > 0) {
          s += ',';
        }
        s += _bytes[i];
      }
      s += ']';
      return s;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // base64EncodeOutputStream
  //---------------------------------------------------------------------

  var base64EncodeOutputStream = function() {

    var _buffer = 0;
    var _buflen = 0;
    var _length = 0;
    var _base64 = '';

    var _this = {};

    var writeEncoded = function(b) {
      _base64 += String.fromCharCode(encode(b & 0x3f) );
    };

    var encode = function(n) {
      if (n < 0) {
        // error.
      } else if (n < 26) {
        return 0x41 + n;
      } else if (n < 52) {
        return 0x61 + (n - 26);
      } else if (n < 62) {
        return 0x30 + (n - 52);
      } else if (n == 62) {
        return 0x2b;
      } else if (n == 63) {
        return 0x2f;
      }
      throw 'n:' + n;
    };

    _this.writeByte = function(n) {

      _buffer = (_buffer << 8) | (n & 0xff);
      _buflen += 8;
      _length += 1;

      while (_buflen >= 6) {
        writeEncoded(_buffer >>> (_buflen - 6) );
        _buflen -= 6;
      }
    };

    _this.flush = function() {

      if (_buflen > 0) {
        writeEncoded(_buffer << (6 - _buflen) );
        _buffer = 0;
        _buflen = 0;
      }

      if (_length % 3 != 0) {
        // padding
        var padlen = 3 - _length % 3;
        for (var i = 0; i < padlen; i += 1) {
          _base64 += '=';
        }
      }
    };

    _this.toString = function() {
      return _base64;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // base64DecodeInputStream
  //---------------------------------------------------------------------

  var base64DecodeInputStream = function(str) {

    var _str = str;
    var _pos = 0;
    var _buffer = 0;
    var _buflen = 0;

    var _this = {};

    _this.read = function() {

      while (_buflen < 8) {

        if (_pos >= _str.length) {
          if (_buflen == 0) {
            return -1;
          }
          throw 'unexpected end of file./' + _buflen;
        }

        var c = _str.charAt(_pos);
        _pos += 1;

        if (c == '=') {
          _buflen = 0;
          return -1;
        } else if (c.match(/^\s$/) ) {
          // ignore if whitespace.
          continue;
        }

        _buffer = (_buffer << 6) | decode(c.charCodeAt(0) );
        _buflen += 6;
      }

      var n = (_buffer >>> (_buflen - 8) ) & 0xff;
      _buflen -= 8;
      return n;
    };

    var decode = function(c) {
      if (0x41 <= c && c <= 0x5a) {
        return c - 0x41;
      } else if (0x61 <= c && c <= 0x7a) {
        return c - 0x61 + 26;
      } else if (0x30 <= c && c <= 0x39) {
        return c - 0x30 + 52;
      } else if (c == 0x2b) {
        return 62;
      } else if (c == 0x2f) {
        return 63;
      } else {
        throw 'c:' + c;
      }
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // gifImage (B/W)
  //---------------------------------------------------------------------

  var gifImage = function(width, height) {

    var _width = width;
    var _height = height;
    var _data = new Array(width * height);

    var _this = {};

    _this.setPixel = function(x, y, pixel) {
      _data[y * _width + x] = pixel;
    };

    _this.write = function(out) {

      //---------------------------------
      // GIF Signature

      out.writeString('GIF87a');

      //---------------------------------
      // Screen Descriptor

      out.writeShort(_width);
      out.writeShort(_height);

      out.writeByte(0x80); // 2bit
      out.writeByte(0);
      out.writeByte(0);

      //---------------------------------
      // Global Color Map

      // black
      out.writeByte(0x00);
      out.writeByte(0x00);
      out.writeByte(0x00);

      // white
      out.writeByte(0xff);
      out.writeByte(0xff);
      out.writeByte(0xff);

      //---------------------------------
      // Image Descriptor

      out.writeString(',');
      out.writeShort(0);
      out.writeShort(0);
      out.writeShort(_width);
      out.writeShort(_height);
      out.writeByte(0);

      //---------------------------------
      // Local Color Map

      //---------------------------------
      // Raster Data

      var lzwMinCodeSize = 2;
      var raster = getLZWRaster(lzwMinCodeSize);

      out.writeByte(lzwMinCodeSize);

      var offset = 0;

      while (raster.length - offset > 255) {
        out.writeByte(255);
        out.writeBytes(raster, offset, 255);
        offset += 255;
      }

      out.writeByte(raster.length - offset);
      out.writeBytes(raster, offset, raster.length - offset);
      out.writeByte(0x00);

      //---------------------------------
      // GIF Terminator
      out.writeString(';');
    };

    var bitOutputStream = function(out) {

      var _out = out;
      var _bitLength = 0;
      var _bitBuffer = 0;

      var _this = {};

      _this.write = function(data, length) {

        if ( (data >>> length) != 0) {
          throw 'length over';
        }

        while (_bitLength + length >= 8) {
          _out.writeByte(0xff & ( (data << _bitLength) | _bitBuffer) );
          length -= (8 - _bitLength);
          data >>>= (8 - _bitLength);
          _bitBuffer = 0;
          _bitLength = 0;
        }

        _bitBuffer = (data << _bitLength) | _bitBuffer;
        _bitLength = _bitLength + length;
      };

      _this.flush = function() {
        if (_bitLength > 0) {
          _out.writeByte(_bitBuffer);
        }
      };

      return _this;
    };

    var getLZWRaster = function(lzwMinCodeSize) {

      var clearCode = 1 << lzwMinCodeSize;
      var endCode = (1 << lzwMinCodeSize) + 1;
      var bitLength = lzwMinCodeSize + 1;

      // Setup LZWTable
      var table = lzwTable();

      for (var i = 0; i < clearCode; i += 1) {
        table.add(String.fromCharCode(i) );
      }
      table.add(String.fromCharCode(clearCode) );
      table.add(String.fromCharCode(endCode) );

      var byteOut = byteArrayOutputStream();
      var bitOut = bitOutputStream(byteOut);

      // clear code
      bitOut.write(clearCode, bitLength);

      var dataIndex = 0;

      var s = String.fromCharCode(_data[dataIndex]);
      dataIndex += 1;

      while (dataIndex < _data.length) {

        var c = String.fromCharCode(_data[dataIndex]);
        dataIndex += 1;

        if (table.contains(s + c) ) {

          s = s + c;

        } else {

          bitOut.write(table.indexOf(s), bitLength);

          if (table.size() < 0xfff) {

            if (table.size() == (1 << bitLength) ) {
              bitLength += 1;
            }

            table.add(s + c);
          }

          s = c;
        }
      }

      bitOut.write(table.indexOf(s), bitLength);

      // end code
      bitOut.write(endCode, bitLength);

      bitOut.flush();

      return byteOut.toByteArray();
    };

    var lzwTable = function() {

      var _map = {};
      var _size = 0;

      var _this = {};

      _this.add = function(key) {
        if (_this.contains(key) ) {
          throw 'dup key:' + key;
        }
        _map[key] = _size;
        _size += 1;
      };

      _this.size = function() {
        return _size;
      };

      _this.indexOf = function(key) {
        return _map[key];
      };

      _this.contains = function(key) {
        return typeof _map[key] != 'undefined';
      };

      return _this;
    };

    return _this;
  };

  var createDataURL = function(width, height, getPixel) {
    var gif = gifImage(width, height);
    for (var y = 0; y < height; y += 1) {
      for (var x = 0; x < width; x += 1) {
        gif.setPixel(x, y, getPixel(x, y) );
      }
    }

    var b = byteArrayOutputStream();
    gif.write(b);

    var base64 = base64EncodeOutputStream();
    var bytes = b.toByteArray();
    for (var i = 0; i < bytes.length; i += 1) {
      base64.writeByte(bytes[i]);
    }
    base64.flush();

    return 'data:image/gif;base64,' + base64;
  };

  //---------------------------------------------------------------------
  // returns qrcode function.

  return qrcode;
}();

// multibyte support
!function() {

  qrcode.stringToBytesFuncs['UTF-8'] = function(s) {
    // http://stackoverflow.com/questions/18729405/how-to-convert-utf8-string-to-byte-array
    function toUTF8Array(str) {
      var utf8 = [];
      for (var i=0; i < str.length; i++) {
        var charcode = str.charCodeAt(i);
        if (charcode < 0x80) utf8.push(charcode);
        else if (charcode < 0x800) {
          utf8.push(0xc0 | (charcode >> 6),
              0x80 | (charcode & 0x3f));
        }
        else if (charcode < 0xd800 || charcode >= 0xe000) {
          utf8.push(0xe0 | (charcode >> 12),
              0x80 | ((charcode>>6) & 0x3f),
              0x80 | (charcode & 0x3f));
        }
        // surrogate pair
        else {
          i++;
          // UTF-16 encodes 0x10000-0x10FFFF by
          // subtracting 0x10000 and splitting the
          // 20 bits of 0x0-0xFFFFF into two halves
          charcode = 0x10000 + (((charcode & 0x3ff)<<10)
            | (str.charCodeAt(i) & 0x3ff));
          utf8.push(0xf0 | (charcode >>18),
              0x80 | ((charcode>>12) & 0x3f),
              0x80 | ((charcode>>6) & 0x3f),
              0x80 | (charcode & 0x3f));
        }
      }
      return utf8;
    }
    return toUTF8Array(s);
  };

}();

(function (factory) {
  if (typeof define === 'function' && define.amd) {
      define([], factory);
  } else if (typeof exports === 'object') {
      module.exports = factory();
  }
}(function () {
    return qrcode;
}));

;
const BUILD = "61cff9aee5";
const FIRST = { "at": 0, "slides": [{ "adjust": {}, "badge": "New", "end": "", "id": "shelby", "items": [{ "name": "Clipper", "photo": "assets/photos/shelby-clipper.webp", "price": 349.99 }, { "name": "Trimmer", "photo": "assets/photos/shelby-trimmer.webp", "price": 326.99 }], "layers": [], "logos": ["assets/photos/cocco-white.webp", "assets/photos/shelby-white.webp"], "motion": "full", "on": true, "seconds": 10, "start": "", "tab": "Shelby Cobra", "title": "Shelby Cobra", "type": "race", "world": ["#2f6bff", "#0b36c9", "#0a2bb0", "#030d45"] }, { "adjust": {}, "brand": "BaBylissPRO", "end": "", "id": "lopro", "layers": [], "motion": "full", "on": true, "photo": "assets/photos/lopro-trimmer.webp", "photo2": "assets/photos/lopro-shaver.webp", "price": 199.99, "seconds": 10, "start": "", "tab": "Lo-Pro Deal", "title": "Lo-Pro Trimmer + Foil Shaver", "type": "shave", "was": 269.98, "world": ["#ff5b45", "#e01f2b", "#c8101f", "#5e0411"] }, { "adjust": {}, "end": "", "id": "reuzel", "items": [{ "from": true, "name": "Surf Tonic", "photo": "assets/photos/surf-tonic.webp", "price": 6.89, "size": 1, "was": null }, { "from": true, "name": "Fiber Pomade", "photo": "assets/photos/fiber-pomade.webp", "price": 9.59, "size": 0.52, "was": null }, { "from": false, "name": "Hair Tonic", "photo": "assets/photos/hair-tonic.webp", "price": 14.59, "size": 1, "was": null }, { "from": true, "name": "Grooming Tonic", "photo": "assets/photos/grooming-tonic.webp", "price": 7.49, "size": 1, "was": null }], "layers": [], "motion": "full", "on": true, "seconds": 11, "start": "", "tab": "Reuzel", "title": "Save 10% On Reuzel", "type": "shelf", "world": ["#ffd75e", "#ffb01f", "#ffb21a", "#e27a00"] }, { "adjust": {}, "brand": "BaBylissPRO", "end": "", "id": "camo", "items": [{ "name": "Clipper", "photo": "assets/photos/camo-clipper.webp" }, { "name": "Trimmer", "photo": "assets/photos/camo-trimmer.webp" }], "layers": [], "motion": "full", "on": true, "price": 99.99, "seconds": 9, "start": "", "tab": "Camo Deal", "title": "CoreFX Camo", "type": "camo", "was": 127.49, "world": ["#ff9a3d", "#f2660f", "#e4570a", "#7a2503"] }, { "adjust": {}, "end": "2027-01-01", "id": "hours", "items": [{ "date": "2026-12-31", "hours": "9 AM \u2013 6 PM", "why": "New Year\u2019s Eve" }, { "date": "2027-01-01", "hours": "Closed", "why": "New Year\u2019s Day" }], "layers": [], "motion": "full", "on": true, "seconds": 11, "start": "", "tab": "Hours", "title": "Holiday Hours", "type": "hours", "world": ["#27b583", "#0b7a56", "#046247", "#002b20"] }, { "adjust": {}, "desktop": "assets/photos/site-desktop.webp", "end": "", "id": "shop", "layers": [], "motion": "full", "on": true, "perk": "Free Shipping", "perk2": "Over $99, Canada-Wide", "phone": "assets/photos/site-phone.webp", "seconds": 9, "start": "", "tab": "Shop Online", "title": "Shop Online", "type": "shop", "url": "www.empirebarber.ca", "world": ["#dba63c", "#4a340d", "#1a130a", "#080604"] }, { "adjust": {}, "date": "2027-05-02", "end": "2027-05-02", "id": "expo", "layers": [], "motion": "full", "on": true, "place": "Big Four Roadhouse, Calgary", "qrLabel": "Tickets", "seconds": 11, "start": "", "tab": "Expo", "title": "The Empire Barber Expo", "type": "expo", "url": "https://barberexpo.ca/", "when": "Sunday, May 2", "world": ["#5a4014", "#2a1d08", "#1b140a", "#070503"] }, { "adjust": {}, "end": "", "free": "$0 a month", "id": "barberos", "items": [{ "kind": "Fade", "name": "Marcus", "time": "9:00" }, { "kind": "Beard", "name": "Dev", "time": "9:30" }, { "kind": "Taper", "name": "Sam", "time": "10:15" }, { "kind": "Fade", "name": "Luis", "time": "10:30" }, { "kind": "Taper", "name": "Owen", "time": "11:00" }, { "kind": "Shave", "name": "Andre", "time": "11:30" }, { "kind": "Fade", "name": "Chris", "time": "1:00" }], "layers": [], "motion": "full", "on": true, "scan": "Scan to get your booking page", "seconds": 11, "start": "", "tab": "Barber-OS", "tag": "Barber-OS", "title": "Online booking", "type": "bos", "url": "https://www.barber-os.com/", "world": ["#0f3d4e", "#0b2a36", "#06141c", "#0b2a36"] }], "photos": {} };
const SHEETS = "https://docs.google.com/spreadsheets/d/";
(() => {
  const add = (o, k, v) => {
    if (!o[k]) Object.defineProperty(o, k, { value: v, writable: true, configurable: true });
  };
  add(Object, "fromEntries", (it) => {
    const o = {};
    for (const [k, v] of it) o[k] = v;
    return o;
  });
  add(Object, "hasOwn", (o, k) => Object.prototype.hasOwnProperty.call(o, k));
  add(Array.prototype, "flat", function() {
    return [].concat(...this);
  });
  add(Array.prototype, "flatMap", function(f) {
    return [].concat(...this.map(f));
  });
  add(Array.prototype, "at", function(i) {
    return this[i < 0 ? this.length + i : i];
  });
  add(Element.prototype, "replaceChildren", function(...n) {
    while (this.firstChild) this.removeChild(this.firstChild);
    this.append(...n);
  });
  add(HTMLImageElement.prototype, "decode", function() {
    return new Promise((y, n) => {
      if (this.complete && this.naturalWidth) return y();
      this.addEventListener("load", () => y());
      this.addEventListener("error", n);
    });
  });
  if (!window.ResizeObserver) window.ResizeObserver = class {
    constructor(f) {
      this.f = f;
    }
    observe() {
      addEventListener("resize", this.f);
    }
    disconnect() {
      removeEventListener("resize", this.f);
    }
  };
  const d = document.createElement("div");
  d.style.cssText = "display:flex;flex-direction:column;row-gap:1px;position:absolute";
  d.append(document.createElement("i"), document.createElement("i"));
  document.body.append(d);
  if (d.scrollHeight !== 1) document.documentElement.classList.add("nogap");
  d.remove();
})();
const SCREEN = { page: "https://akmalgfx.github.io/empire-store-tv/", sheet: "1ej-NRoIESHUpFw-ujA0zqy97IcZ3L9QZmqCfFa5qQZ4" };
const PX = "assets/photos/";
const TYPES = {
  shave: {
    name: "Big price drop",
    secs: 10,
    min: 7,
    about: "One product, or a pair. A trimmer drives across the screen, shaves the old price off and leaves the new one. Needs an old price and a tall trimmer photo.",
    fields: [["brand", "text", "Brand"], ["title", "text", "Product"], ["price", "money", "Price now"], ["was", "money", "Old price"], ["photo", "photo", "Trimmer photo"], ["photo2", "photo", "Second photo"]],
    parts: { brand: "Brand", title: "Title", price: "Price", was: "Old price line", save: "Save badge", photo: "Trimmer photo", photo2: "Second photo" }
  },
  race: {
    name: "Race stripes",
    secs: 10,
    min: 7,
    about: "One or two tall tools race up big stripes. Good for a new arrival.",
    fields: [["title", "text", "Title"], ["badge", "text", "Badge"], ["logos", "photos", "Logos"], ["items", "items", "Products", 2, [["name", "text", "Name"], ["price", "money", "Price"], ["photo", "photo", "Photo"]]]],
    parts: { logos: "Logos and badge", title: "Title", prices: "Price cards", photos: "Photos", stripes: "Stripes" }
  },
  camo: {
    name: "Camo reveal",
    secs: 9,
    min: 6,
    about: "A camouflage pattern fills the screen and parts to show one to three tools at one shared price, which counts down from the old price.",
    fields: [["brand", "text", "Brand"], ["title", "text", "Title"], ["price", "money", "Price each"], ["was", "money", "Old price"], ["items", "items", "Products", 3, [["name", "text", "Name"], ["photo", "photo", "Photo"]]]],
    parts: { brand: "Brand", title: "Title", price: "Price", was: "Old price line", save: "Save badge", photos: "Photos" }
  },
  shelf: {
    name: "Product shelf",
    secs: 11,
    min: 8,
    about: "Products drop on a shelf with swinging price tags. Four fit on one screen, more continue on the next.",
    fields: [["title", "text", "Title"], ["items", "items", "Products", 24, [["name", "text", "Name"], ["price", "money", "Price"], ["was", "money", "Old price"], ["from", "check", "Show \u201CFrom\u201D"], ["size", "size", "Photo size"], ["photo", "photo", "Photo"]]]],
    parts: { title: "Title", products: "Products and tags", shelf: "Shelf" }
  },
  shop: {
    name: "Website on screens",
    secs: 9,
    min: 4,
    about: "The website on a laptop and a phone with a QR code.",
    fields: [["title", "text", "Title"], ["url", "text", "Web address"], ["perk", "text", "Perk"], ["perk2", "text", "Perk details"], ["desktop", "picture", "Laptop picture"], ["phone", "picture", "Phone picture"]],
    parts: { title: "Title", url: "Web address", qr: "QR code", perk: "Perk", laptop: "Laptop", phone: "Phone" }
  },
  bos: {
    name: "Booking calendar",
    secs: 11,
    min: 8,
    about: "The Barber-OS promo: big lines on the left, a day of bookings filling up on the right.",
    fields: [["tag", "text", "Label"], ["title", "text", "Line 1"], ["free", "text", "Line 2"], ["scan", "text", "Beside the QR code"], ["url", "text", "QR code opens"], ["items", "items", "Bookings", 7, [["time", "text", "Time"], ["name", "text", "Name"], ["kind", "text", "Service"]]]],
    parts: { words: "Words and QR code", calendar: "Calendar" }
  },
  expo: {
    name: "Event countdown",
    secs: 11,
    min: 8,
    about: "Counts the days to an event, with a gold ticket and QR code.",
    fields: [["title", "text", "Event name"], ["date", "date", "Event date"], ["when", "text", "Date on the ticket"], ["place", "text", "Place"], ["url", "text", "QR code opens"], ["qrLabel", "text", "Under the QR code"]],
    parts: { days: "Day count", label: "Days To Go", ticket: "Ticket" }
  },
  hours: {
    name: "Store hours",
    secs: 11,
    min: 8,
    about: "A door sign flips between Open and Closed beside one to four rows of hours. Type Closed as the hours for a closed day.",
    fields: [["title", "text", "Title"], ["items", "items", "Days", 4, [["date", "date", "Date"], ["why", "text", "Occasion"], ["hours", "text", "Hours"]]]],
    parts: { sign: "Door sign", title: "Title", rows: "Hours" }
  },
  free: { name: "Blank", secs: 9, min: 4, about: "An empty screen. Everything on it is a layer.", fields: [], parts: {} }
};
const LAYER = { kinds: ["text", "price", "pill", "card", "box", "photo", "qr"], enters: ["fade", "rise", "drop", "left", "right", "pop", "none"], fonts: ["main", "anton", "grotesk"] };
const HEX = /^#[0-9a-f]{6}$/i, DAY = /^\d{4}-\d\d-\d\d$/;
const num = (v, a, b, d) => {
  v = typeof v === "string" ? parseFloat(v.replace(/[^0-9.\-]/g, "")) : v;
  return Number.isFinite(v) ? Math.min(b, Math.max(a, v)) : d;
};
const str = (v, n = 120) => v == null ? "" : String(v).replace(/[\u0000-\u0009\u000b-\u001f]/g, " ").slice(0, n);
const okPhoto = (v) => typeof v === "string" && (/^assets\/photos\/[\w.-]+$/.test(v) || /^blob:[\w-]{8,64}$/.test(v)) ? v : "";
const realDay = (v) => {
  if (!DAY.test(v || "")) return "";
  const d = /* @__PURE__ */ new Date(v + "T12:00");
  return isNaN(d) || d.getDate() !== +v.slice(8) ? "" : v;
};
const newId = () => Math.random().toString(36).slice(2, 10);
function cleanField([k, kind, , max, sub], v) {
  if (kind === "text") return str(v);
  if (kind === "money") {
    const n = num(v, 0, 99999, null);
    return n === null || v === "" ? null : Math.round(n * 100) / 100;
  }
  if (kind === "photo" || kind === "picture") return okPhoto(v);
  if (kind === "photos") return (Array.isArray(v) ? v : []).map(okPhoto).filter(Boolean).slice(0, 3);
  if (kind === "date") return realDay(v);
  if (kind === "check") return !!v;
  if (kind === "size") return num(v, 0.3, 1.3, 1);
  if (kind === "items") return (Array.isArray(v) ? v : []).filter((x) => x && typeof x === "object").slice(0, max).map((x) => Object.fromEntries(sub.map((f) => [f[0], cleanField(f, x[f[0]])])));
}
function cleanSlide(s, old = {}) {
  s = s && typeof s === "object" ? s : {};
  const type = Object.hasOwn(TYPES, s.type) ? s.type : Object.hasOwn(TYPES, old.type) ? old.type : "free", T = TYPES[type], o = { type };
  o.tab = str(s.tab, 24) || "Slide";
  const w = Array.isArray(s.world) ? s.world : [], b = old.world || ["#3a3a40", "#232327", "#1c1c20", "#0b0b0d"];
  o.world = [0, 1, 2, 3].map((i) => HEX.test(w[i]) ? w[i].toLowerCase() : b[i]);
  o.seconds = Math.round(num(s.seconds, T.min, 60, T.secs));
  o.motion = s.motion === "calm" ? "calm" : "full";
  o.on = s.on !== false;
  o.start = realDay(s.start);
  o.end = realDay(s.end);
  for (const f of T.fields) o[f[0]] = cleanField(f, s[f[0]]);
  o.adjust = {};
  for (const p of Object.keys(T.parts)) {
    const a = s.adjust && s.adjust[p];
    if (!a || typeof a !== "object") continue;
    const r = {}, x = num(a.x, -1900, 1900, 0), y = num(a.y, -1060, 1060, 0), k = num(a.scale, 0.2, 4, 1), t = num(a.rotate, -180, 180, 0);
    if (x) r.x = x;
    if (y) r.y = y;
    if (k !== 1) r.scale = k;
    if (t) r.rotate = t;
    if (HEX.test(a.color)) r.color = a.color;
    if (HEX.test(a.bg)) r.bg = a.bg;
    if (a.hide === true) r.hide = true;
    if (Object.keys(r).length) o.adjust[p] = r;
  }
  o.layers = (Array.isArray(s.layers) ? s.layers : []).filter((l) => l && LAYER.kinds.includes(l.kind)).slice(0, 24).map((l) => {
    const k = l.kind, r = { id: /^[\w-]{1,20}$/.test(l.id || "") ? l.id : newId(), kind: k, x: num(l.x, -600, 1900, 100), y: num(l.y, -600, 1060, 100), w: num(l.w, 20, 2600, k === "qr" ? 280 : 700) };
    const h = num(l.h, 10, 1700, 0);
    if (h || k === "box" || k === "card" || k === "photo") r.h = h || 400;
    if (k === "text" || k === "price" || k === "pill") {
      r.text = str(l.text, 240);
      r.size = num(l.size, 24, 560, k === "price" ? 260 : k === "pill" ? 60 : 90);
      r.align = ["left", "center", "right"].includes(l.align) ? l.align : "left";
      r.font = LAYER.fonts.includes(l.font) ? l.font : "main";
      r.weight = num(l.weight, 400, 800, k === "text" ? 680 : 740);
      if (l.strike) r.strike = true;
      if (l.caps) r.caps = true;
    }
    if (k === "photo") r.photo = okPhoto(l.photo);
    if (k === "qr") r.url = str(l.url, 300);
    if (HEX.test(l.color)) r.color = l.color;
    if (HEX.test(l.bg)) r.bg = l.bg;
    if (HEX.test(l.bg2)) r.bg2 = l.bg2;
    if (l.radius != null) r.radius = num(l.radius, 0, 600, 0);
    if (l.rotate) r.rotate = num(l.rotate, -180, 180, 0);
    if (l.opacity != null && l.opacity !== 1) r.opacity = num(l.opacity, 0.05, 1, 1);
    r.enter = LAYER.enters.includes(l.enter) ? l.enter : "rise";
    if (l.delay != null) r.delay = num(l.delay, 0, 8, 0);
    if (l.float) r.float = true;
    if (l.behind) r.behind = true;
    return r;
  });
  return o;
}
const canon = (v) => Array.isArray(v) ? "[" + v.map(canon).join() + "]" : v && typeof v === "object" ? "{" + Object.keys(v).filter((k) => v[k] !== void 0).sort().map((k) => k + ":" + canon(v[k])).join() + "}" : JSON.stringify(v);
const today = () => {
  const d = /* @__PURE__ */ new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
const status = (s, t = today()) => !s.on ? "off" : s.end && s.end < t ? "ended" : s.start && s.start > t ? "waiting" : "on";
const everyPhoto = (s) => {
  const r = [];
  for (const [k, kind, , , sub] of TYPES[s.type].fields) {
    if (kind === "photo" || kind === "picture") r.push(s[k]);
    if (kind === "photos") r.push(...s[k]);
    if (kind === "items" && sub.some((f) => f[1] === "photo")) r.push(...s[k].map((i) => i.photo));
  }
  return r.concat(s.layers.map((l) => l.photo)).filter(Boolean);
};
function worldFrom(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255), mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
  let h = 0, s = 0;
  if (d) {
    s = d / (1 - Math.abs(2 * l - 1));
    h = mx === r ? ((g - b) / d + 6) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
    h *= 60;
  }
  const to = (h2, s2, l2) => {
    const a = s2 * Math.min(l2, 1 - l2), f = (n) => {
      const k = (n + h2 / 30) % 12;
      return Math.round(255 * (l2 - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))).toString(16).padStart(2, "0");
    };
    return "#" + f(0) + f(8) + f(4);
  };
  const c = (v, a = 0, b2 = 1) => Math.min(b2, Math.max(a, v));
  return [to(h, s, c(l + 0.13, 0, 0.9)), to(h, s, c(l, 0, 0.82)), to(h, s, c(l - 0.04)), to(h, s, c(l - 0.25, 0.04))];
}
const lum = (hex) => {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const esc = (t) => String(t != null ? t : "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt()};`);
const money = (n) => "$" + (+n || 0).toFixed(2).replace(/\B(?=(\d{3})+\.)/g, ",");
const pct = (a, b) => Math.round((1 - a / b) * 100);
const at = (x, y, extra = "") => `style="left:${x}px;top:${y}px;${extra}"`;
const src = (p) => p ? p.startsWith("blob:") ? window.blobURL ? window.blobURL(p.slice(5)) : "/_blob/" + p.slice(5) : p : "";
const img = (p, extra = "") => p ? `<img src="${esc(src(p))}" alt="" decoding="sync" ${extra}>` : "";
const part = (s, n, ox, oy, inner) => {
  const a = s.adjust[n];
  let st = "", c = "part";
  if (a) {
    st = `transform-origin:${ox}px ${oy}px;`;
    if (a.x || a.y || a.scale || a.rotate) st += `transform:translate(${a.x || 0}px,${a.y || 0}px) rotate(${a.rotate || 0}deg) scale(${a.scale || 1});`;
    if (a.color) {
      st += `--pc:${a.color};`;
      c += " pc";
    }
    if (a.bg) {
      st += `--pb:${a.bg};`;
      c += " pb";
    }
    if (a.hide) st += "visibility:hidden;";
  }
  return `<div class="${c}" data-part="${n}" style="${st}">${inner}</div>`;
};
const cut = (photo, cls, style, { center, gleam, name = "Photo" } = {}) => `<div class="cut ${cls}${center ? " mid" : ""}" style="${style}"><span class="ph" data-n="${esc(name)}">${img(photo)}${gleam && photo ? `<div class="gleam" style="-webkit-mask-image:url('${esc(src(photo))}');mask-image:url('${esc(src(photo))}')"><i></i></div>` : ""}</span></div>`;
const title = (t, x, y, size, w, h, extra = "") => `<h1 data-n="Title" data-t data-fit="${w} ${h}" ${at(x, y, `font-size:${size}px;width:${w}px;${extra}`)}>${esc(t).split(" ").map((w2) => `<span class="w">${w2}</span>`).join(" ")}</h1>`;
const localDay = (v) => /* @__PURE__ */ new Date(v + "T12:00");
const daysTo = (v) => {
  const n = /* @__PURE__ */ new Date(), d = localDay(v);
  return Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(n.getFullYear(), n.getMonth(), n.getDate())) / 864e5);
};
const dayName = (v) => v ? localDay(v).toLocaleDateString("en-CA", { weekday: "long", month: "short", day: "numeric" }).replace(/\./g, "") : "";
const shut = (r) => /closed/i.test(r.hours);
const web = (u) => {
  u = String(u || "").trim();
  return u && !/^[a-z]+:/i.test(u) ? "https://" + u : u;
};
const qr = (u) => {
  u = web(u);
  if (!/^https?:\/\/[^\s.]+\.[^\s]+/i.test(u)) return "";
  const q = qrcode(0, "M");
  q.addData(/^https?:\/\/[^/]+$/.test(u) ? u + "/" : u);
  q.make();
  return q.createSvgTag({ cellSize: 4, margin: 0, scalable: true });
};
let STILL = false;
const OUT = "expo.out", IN = "power3.in", IO = "power3.inOut";
const words = (tl, q, t, st = 0.09) => tl.fromTo(q, { opacity: 0, filter: "blur(12px)" }, { opacity: 1, filter: "blur(0px)", duration: 0.45, ease: "power2.out", stagger: st }, t);
const pop = (tl, q, t, st = 0) => tl.fromTo(q, { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(1.7)", stagger: st }, t);
const soft = (tl, q, t) => tl.fromTo(q, { opacity: 0, filter: "blur(8px)" }, { opacity: 1, filter: "blur(0px)", duration: 0.45, ease: "power2.out" }, t);
const forever = (q, from, to) => {
  if (STILL) return gsap.set(q, to);
  gsap.fromTo(q, from, { ...to, ease: "sine.inOut", yoyo: true, repeat: -1 });
};
const hover = (q, y = 9, d = 2.6) => {
  if (!STILL && q.length !== 0) gsap.to(q, { y: "-=" + y, duration: d, ease: "sine.inOut", yoyo: true, repeat: -1 });
};
const LAYOUT = {
  /* The trimmer shaves the old price off and leaves the new one. */
  shave: {
    html: (s) => `${part(s, "brand", 98, 104, `<p class="brand" data-n="Brand" data-t data-fit="1000 70" ${at(98, 74)}>${esc(s.brand)}</p>`)}${part(s, "title", 96, 138, title(s.title, 96, 138, 112, 1040, 262))}
      ${part(s, "price", 88, 622, `<div class="num newp" data-n="Price" data-t data-fit="1540 420" style="top:420px">${money(s.price)}</div><div class="num oldp" data-fit="1540 420" style="top:420px">${money(s.was || s.price)}</div>`)}
      ${s.was ? part(s, "was", 100, 800, `<div class="was" data-n="Old price" data-t ${at(100, 770)}>Was <s>${money(s.was)}</s></div>`) + (s.was > s.price ? part(s, "save", 640, 804, `<div class="pill" data-n="Save badge" data-t ${at(520, 750)}>Save ${pct(s.price, s.was)}%</div>`) : "") : ""}
      ${s.photo2 ? part(s, "photo2", 1640, 575, `<div class="floor" ${at(1430, 806, "width:430px;height:60px")}></div>${cut(s.photo2, "shaver", "left:1482px;top:310px;height:530px", { name: "Second photo" })}`) : ""}
      ${part(s, "photo", 1334, 466, `<div class="floor" ${at(1170, 806, "width:330px;height:60px")}></div>${cut(s.photo, "blade", "left:1220px;top:92px;height:748px", { name: "Trimmer photo" })}`)}
      ${'<i class="bit"></i>'.repeat(STILL ? 0 : 70)}`,
    play(tl, $, el, s) {
      const old = $(".oldp")[0], nu = $(".newp")[0], W = old.offsetWidth || 1, L = 88, b = $(".blade")[0], bw = b.offsetWidth, bh = b.offsetHeight;
      const A = s.adjust.price || {}, k = A.scale || 1, dx = A.x || 0, dy = A.y || 0, P = s.adjust.photo || {}, pk = P.scale || 1;
      const toX = (X) => (88 + (X - 88) * k + dx - (P.x || 0) - 1334) / pk + 1334, row0 = 420 + old.offsetHeight / 2, row = (622 + (row0 - 622) * k + dy - (P.y || 0) - 466) / pk + 466, rowS = 622 + (row0 - 622) * k + dy;
      const cx = 1220 + bw / 2, cy = 92 + bh / 2, tip = bh / 2 * pk / k, st = { x: -520 };
      words(tl, $("h1 .w"), 0.15);
      soft(tl, $(".brand"), 0.1);
      tl.fromTo(old, { opacity: 0, scale: 1.12, transformOrigin: "30% 50%" }, { opacity: 1, scale: 1, duration: 0.6, ease: OUT }, 0.35);
      gsap.set(nu, { clipPath: "inset(-20% 100% -20% 0)" });
      gsap.set($(".was,.pill,.floor"), { opacity: 0 });
      gsap.set($(".shaver"), { y: -1e3 });
      const bits = $(".bit");
      let n = 0;
      const spawn = (X) => {
        if (!bits.length) return;
        const e = bits[n++ % bits.length], a = gsap.utils.random;
        gsap.killTweensOf(e);
        X = 88 + (X - 88) * k + dx;
        gsap.fromTo(e, { x: X, y: rowS + a(-150, 150) * k, opacity: 1, scale: a(0.4, 1.5), rotation: a(0, 180) }, { x: X + a(-90, 150), duration: a(0.6, 1.1), ease: "none" });
        gsap.to(e, { y: 1150, rotation: "+=" + a(-400, 400), duration: a(0.6, 1.1), ease: "power2.in" });
      };
      let last = -1;
      const draw = () => {
        const X = st.x, cutAt = gsap.utils.clamp(0, W, X + tip - L - 26), p = cutAt / W * 100;
        gsap.set(b, { x: toX(X) - cx, y: row - cy + Math.sin(X * 0.9) * 3, rotation: 90, scale: 0.98 });
        old.style.clipPath = `inset(-20% -5% -20% ${p}%)`;
        nu.style.clipPath = `inset(-20% ${100 - p}% -20% -5%)`;
        if (cutAt > 0 && cutAt < W && Math.abs(X - last) > 17 && !tl.paused()) {
          last = X;
          spawn(X + tip - 10);
          spawn(X + tip - 10);
        }
      };
      draw();
      tl.to(st, { x: 2500, duration: 2.15, ease: "power1.inOut", onUpdate: draw }, 1.35);
      tl.set(nu, { clipPath: "none" }, 3.5);
      tl.set(old, { opacity: 0 }, 3.5);
      tl.to(nu, { scale: 0.7, transformOrigin: "0% 100%", y: -62, duration: 0.8, ease: IO }, 3.3);
      tl.fromTo(b, { x: 300, y: -1e3, rotation: 14 }, { x: 0, y: 0, rotation: 0, scale: 1, duration: 1, ease: OUT, immediateRender: false }, 3.75);
      tl.to($(".shaver"), { y: 0, duration: 1, ease: OUT }, 3.95);
      tl.to($(".floor"), { opacity: 1, duration: 0.5 }, 4.2);
      soft(tl, $(".was"), 4.1);
      pop(tl, $(".pill"), 4.35);
      tl.add(() => {
        hover($(".blade"), 10, 2.4);
        hover($(".shaver"), 10, 2.9);
      }, 5);
    }
  },
  /* Drag race up the stripes: one leads, the other overtakes, both brake level. */
  race: {
    html: (s) => {
      const one = s.items.length < 2, X = (i) => one ? 1454 : 1256 + i * 396;
      return `${part(s, "stripes", 1454, 540, s.items.map((_, i) => `<div class="lane" style="left:${X(i) - 126}px"><i></i></div>`).join(""))}
      ${part(s, "logos", 98, 150, `<div class="logos" ${at(98, 84, "display:flex;align-items:center;gap:34px;height:132px")}>${s.logos.map((l, i) => img(l, `style="height:${i ? 132 : 58}px;max-width:420px"`)).join("")}${s.badge ? `<span class="pill" data-n="Badge" data-t>${esc(s.badge)}</span>` : ""}</div>`)}
      ${part(s, "title", 92, 252, title(s.title, 92, 252, 196, 960, 404))}
      ${part(s, "prices", 96, 770, s.items.map((p, i) => `<div class="glass pr" ${at(96 + i * 486, 668)}><p data-n="${esc(p.name) || "Name"}" data-t data-fit="390 58">${esc(p.name)}</p><span class="num" data-n="Price ${i + 1}" data-t data-fit="390 110">${money(p.price)}</span></div>`).join(""))}
      ${part(s, "photos", 1454, 475, s.items.map((p, i) => cut(p.photo, "t" + i, `left:${X(i)}px;top:70px;height:810px`, { center: 1, gleam: 1, name: (p.name || "Product") + " photo" })).join(""))}`;
    },
    play(tl, $) {
      const a = $(".t0"), b = $(".t1");
      tl.fromTo($(".lane"), { scaleY: 0 }, { scaleY: 1, duration: 0.55, ease: "power4.inOut", stagger: 0.1 }, 0.05);
      tl.fromTo($(".lane i"), { y: -2400 }, { y: 0, duration: 2.3, ease: "power2.out" }, 0.3).to($(".lane i"), { opacity: 0, duration: 0.5 }, 1.9);
      if (b.length) tl.fromTo(b, { y: 1150 }, { y: 250, duration: 0.55, ease: "power2.out" }, 0.6).to(b, { y: 0, duration: 1.15, ease: "power3.inOut" }, 1.15);
      if (a.length) tl.fromTo(a, { y: 1150 }, { y: -150, duration: 0.95, ease: "power3.out" }, 0.95).to(a, { y: 0, duration: 0.8, ease: "back.out(1.6)" }, 1.8);
      soft(tl, $(".logos"), 0.7);
      words(tl, $("h1 .w"), 0.85, 0.14);
      tl.fromTo($(".pr"), { x: -1100 }, { x: 0, duration: 0.9, ease: OUT, stagger: 0.12 }, 2.1);
      const g = (t) => tl.fromTo($(".gleam i"), { xPercent: -160 }, { xPercent: 420, duration: 1.3, ease: "power2.inOut", stagger: 0.18, immediateRender: false }, t);
      g(3);
      g(6.6);
      tl.add(() => {
        hover(a, 9, 2.4);
        hover(b, 9, 2.9);
      }, 2.8);
    }
  },
  /* Camouflage fills the screen, then parts to show the tools. */
  camo: {
    html: (s) => {
      const B = [
        ["#4b4a2a", "M-200 -100 C 300 -160 620 40 560 330 C 520 560 180 480 120 760 C 60 1000 -200 900 -240 700Z", -1, -0.4],
        ["#b89f6c", "M1200 -200 C 1500 -240 2100 -120 2140 160 C 2160 420 1820 360 1640 480 C 1420 620 1100 420 1080 200Z", 1, -0.6],
        ["#2f3020", "M500 -200 C 800 -220 1240 -120 1220 180 C 1200 460 900 380 760 520 C 600 660 420 300 440 80Z", -0.1, -1.3],
        ["#7d7044", "M-160 640 C 160 520 420 620 620 560 C 860 480 1040 700 900 940 C 780 1180 -100 1260 -240 1080Z", -0.7, 1],
        ["#39391f", "M820 620 C 1060 440 1320 560 1560 480 C 1860 380 2180 560 2120 860 C 2080 1200 1000 1260 840 1080Z", 0.7, 1],
        ["#c9b586", "M420 380 C 640 260 980 420 1180 360 C 1400 300 1500 560 1300 700 C 1080 840 760 640 600 740 C 440 820 260 520 420 380Z", 0.1, 1.6]
      ];
      const n = s.items.length, X = (i) => n === 1 ? 495 : n === 2 ? 300 + i * 390 : 210 + i * 285, h = n > 2 ? 600 : 784, top = 860 - h;
      return `${part(s, "photos", 495, 860, s.items.map((_, i) => `<div class="floor" ${at(X(i) - 180, 820, "width:360px;height:60px")}></div>`).join("") + s.items.map((p, i) => cut(p.photo, "g g" + i, `left:${X(i)}px;top:${top}px;height:${h}px`, { center: 1, name: (p.name || "Product") + " photo" })).join(""))}
      ${part(s, "brand", 962, 122, `<p class="brand" data-n="Brand" data-t data-fit="860 66" ${at(962, 92)}>${esc(s.brand)}</p>`)}${part(s, "title", 958, 160, title(s.title, 958, 160, 150, 900, 306))}
      ${part(s, "price", 948, 650, `<div class="num np" data-n="Price" data-t ${at(948, 476, "font-size:300px")}>${money(s.price)}</div>`)}
      ${s.was ? part(s, "was", 964, 814, `<div class="was" data-n="Old price" data-t ${at(964, 784)}>${n > 1 ? "Each, Was" : "Was"} <s>${money(s.was)}</s></div>`) : n > 1 ? part(s, "was", 964, 814, `<div class="was" data-n="Each" data-t ${at(964, 784)}>Each</div>`) : ""}
      ${s.was > s.price ? part(s, "save", 1650, 414, `<div class="pill" data-n="Save badge" data-t ${at(1478, 360)}>Save ${pct(s.price, s.was)}%</div>`) : ""}
      <svg class="camo-art" viewBox="0 0 1920 1080">${B.map((b) => `<path fill="${b[0]}" d="${b[1]}" data-x="${b[2]}" data-y="${b[3]}"/>`).join("")}</svg>`;
    },
    play(tl, $, el, s) {
      const P = $(".camo-art path"), G = $(".g");
      tl.fromTo(P, { scale: 1.9, transformOrigin: "50% 50%", opacity: 0 }, { scale: 1.62, opacity: 1, duration: 0.5, ease: "power2.out", stagger: 0.04 }, 0);
      P.forEach((p, i) => tl.to(p, { x: p.dataset.x * 1900, y: p.dataset.y * 1150, scale: 1, rotation: p.dataset.x * 24, duration: 1.35, ease: "power3.inOut" }, 0.85 + i * 0.07));
      G.forEach((g, i) => tl.fromTo(g, { scale: 0.72, y: 120 }, { scale: 1, y: 0, duration: 1.3, ease: OUT }, 1.15 + i * 0.12));
      tl.fromTo($(".floor"), { opacity: 0 }, { opacity: 1, duration: 0.5 }, 1.5);
      tl.to(G, { keyframes: { x: [0, -4, 4, -4, 4, -3, 3, 0] }, duration: 0.4, ease: "none", stagger: 0.22 }, 2.75);
      soft(tl, $(".brand"), 1.75);
      words(tl, $("h1 .w"), 1.85, 0.12);
      const o = { v: s.was || s.price }, e = $(".np")[0], room = 876, show = () => e.textContent = money(o.v);
      e.textContent = money(s.price);
      const end = Math.min(1, room / (e.offsetWidth || 1));
      show();
      const start = Math.min(end, room / (e.offsetWidth || 1));
      gsap.set(e, { transformOrigin: "0% 60%", scale: start });
      soft(tl, e, 2.2);
      tl.to(o, { v: s.price || 0, duration: 1.1, ease: "power3.inOut", onUpdate: show }, 2.75).to(e, { scale: end, duration: 0.45, ease: "back.out(1.6)" }, 3.85);
      soft(tl, $(".was"), 3.5);
      pop(tl, $(".pill"), 3.8);
      tl.add(() => G.forEach((g, i) => hover(g, 12, 2.3 + i * 0.5)), 3.6);
    }
  },
  /* The day fills up, and the last chair is booked online. */
  bos: {
    html: (s) => `${part(s, "words", 96, 500, `<div class="txt">${s.tag ? `<span class="tagline" data-n="Label" data-t>${esc(s.tag)}</span>` : ""}<h2 data-n="Line 1" data-t data-fit="1030 180">${esc(s.title)}</h2><p class="bigline" data-n="Line 2" data-t data-fit="1030 240">${esc(s.free)}</p>
      <div class="scan">${qr(s.url) ? `<div class="qr" data-n="QR code">${qr(s.url)}</div>` : ""}<span data-n="Beside the QR code" data-t data-fit="660 290">${esc(s.scan)}</span></div></div>`)}
      ${part(s, "calendar", 1484, 502, `<div class="cal" data-n="Calendar"><b>Today</b>${s.items.map((b) => `<i>${esc(b.name)}<small>${esc(b.time + " " + b.kind)}</small></i>`).join("")}<i class="new">Booked online<small>just now</small></i></div>`)}`,
    play(tl, $) {
      const stamp = (q, t, st = 0) => tl.fromTo(q, { opacity: 0, scale: 1.22 }, { opacity: 1, scale: 1, duration: 0.5, ease: OUT, stagger: st }, t);
      tl.fromTo($(".tagline,h2"), { opacity: 0, y: 90 }, { opacity: 1, y: 0, duration: 0.9, ease: OUT, stagger: 0.09 }, 0.1);
      tl.fromTo($(".cal"), { opacity: 0, y: 90 }, { opacity: 1, y: 0, duration: 0.9, ease: OUT }, 0.2);
      stamp($(".bigline"), 0.5);
      tl.fromTo($(".scan"), { opacity: 0, y: 90 }, { opacity: 1, y: 0, duration: 0.9, ease: OUT }, 0.7);
      stamp($(".cal i"), 0.95, 0.5);
    }
  },
  /* Products drop on the shelf and the tags swing. */
  shelf: {
    html: (s) => {
      const n = s.items.length || 1, W = 1728 / n;
      return `${part(s, "title", 960, 132, title(s.title, 96, 64, 136, 1728, 150, "text-align:center"))}
      ${part(s, "products", 960, 664, s.items.map((p, i) => {
        const x = 96 + W * (i + 0.5), h = Math.round(424 * p.size);
        return `${cut(p.photo, "it", `left:${x}px;top:${664 - h}px;height:${h}px`, { center: 1, name: (p.name || "Product") + " photo" })}
        <div class="glass tag" ${at(x - 186, 716)}><p data-n="${esc(p.name) || "Name"}" data-t data-fit="340 48">${esc(p.name)}</p><span class="num" data-n="Price ${i + 1}" data-t data-fit="346 124">${p.was > p.price ? `<s>${money(p.was)}</s>` : p.from ? "<small>From</small>" : ""}${money(p.price)}</span></div>`;
      }).join(""))}
      ${part(s, "shelf", 960, 675, '<div class="board"></div>')}`;
    },
    play(tl, $) {
      words(tl, $("h1 .w"), 0.2);
      tl.fromTo($(".board"), { scaleX: 0 }, { scaleX: 1, duration: 0.8, ease: "power4.inOut" }, 0.1);
      $(".it").forEach((e, i) => {
        const t = 0.85 + i * 0.34;
        gsap.set(e, { transformOrigin: "50% 100%" });
        tl.fromTo(e, { y: -900, rotation: i % 2 ? 9 : -9 }, { y: 0, rotation: 0, duration: 0.5, ease: "power2.in" }, t).to(e, { scaleY: 0.9, scaleX: 1.07, duration: 0.08, ease: "power1.out" }, t + 0.5).to(e, { scaleY: 1, scaleX: 1, duration: 0.7, ease: "elastic.out(1.1,.4)" }, t + 0.58);
        tl.to($(".board"), { y: 9, duration: 0.07 }, t + 0.5).to($(".board"), { y: 0, duration: 0.35, ease: "back.out(3)" }, t + 0.57);
        const g = $(".tag")[i];
        tl.fromTo(g, { opacity: 0, rotation: i % 2 ? -38 : 38 }, { opacity: 1, duration: 0.12 }, t + 0.52).to(g, { rotation: 0, duration: 2.4, ease: "elastic.out(1.2,.28)" }, t + 0.52);
      });
      $(".it").forEach((e, i) => {
        const t = 5.4 + i * 0.16;
        tl.to(e, { y: -24, duration: 0.26, ease: "power2.out" }, t).to(e, { y: 0, duration: 0.24, ease: "power2.in" }, t + 0.26).to(e, { scaleY: 0.94, scaleX: 1.04, duration: 0.07 }, t + 0.5).to(e, { scaleY: 1, scaleX: 1, duration: 0.5, ease: "elastic.out(1,.4)" }, t + 0.57);
        tl.to($(".tag")[i], { keyframes: { rotation: [0, 7, -5, 3, 0] }, duration: 1.3, ease: "sine.inOut" }, t + 0.5);
      });
    }
  },
  /* The real homepage on a laptop and a phone. One entrance, then still. */
  shop: {
    html: (s) => `${part(s, "title", 93, 92, title(s.title, 93, 92, 172, 680, 356))}${part(s, "url", 98, 496, `<p class="url" data-n="Web address" data-t data-fit="690 84" ${at(98, 456)}>${esc(s.url)}</p>`)}
      ${qr(s.url) ? part(s, "qr", 232, 758, `<div class="qr" data-n="QR code" ${at(96, 622)}>${qr(s.url)}</div>`) : ""}
      ${part(s, "perk", 404, 740, `<p class="perk" ${at(404, 676)}><b data-n="Perk" data-t data-fit="400 74">${esc(s.perk)}</b><span data-n="Perk details" data-t data-fit="400 90">${esc(s.perk2)}</span></p>`)}
      ${part(s, "laptop", 1306, 450, `<div class="laptop" data-n="Laptop" ${at(826, 120)}><div class="lid">${img(s.desktop)}</div><i class="base"></i></div>`)}
      ${part(s, "phone", 1695, 583, `<div class="phone" data-n="Phone" ${at(1546, 266)}>${img(s.phone)}</div>`)}`,
    play(tl, $) {
      words(tl, $("h1 .w"), 0.15, 0.14);
      soft(tl, $(".url"), 0.55);
      soft(tl, $(".qr"), 0.8);
      soft(tl, $(".perk"), 0.95);
      tl.fromTo($(".laptop"), { y: 90, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: OUT }, 0.4);
      tl.fromTo($(".phone"), { y: 140, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: OUT }, 0.7);
    }
  },
  /* The days roll down and the ticket lands. */
  expo: {
    html: (s) => {
      const n = s.date ? Math.max(0, daysTo(s.date)) : 0, d = String(n);
      return `<div class="beam b0"></div><div class="beam b1"></div><div class="beam b2"></div>
      ${part(s, "days", 78, 410, `<div class="num odo" data-n="Day count" data-t ${at(78, 176)}>${[...d].map((n2) => `<div>${Array.from({ length: 21 }, (_, k) => `<span>${(+n2 + 20 - k) % 10}</span>`).join("")}</div>`).join("")}</div>`)}
      ${part(s, "label", 100, 674, title(n === 0 ? "Today" : n === 1 ? "Day To Go" : "Days To Go", 100, 674, 140, 860, 150, ""))}
      ${part(s, "ticket", 1410, 470, `<div class="ticket" ${at(1e3, 150)}><h1 data-n="Event name" data-t data-fit="720 236">${esc(s.title)}</h1><hr><p data-n="Date" data-t data-fit="500 180" style="top:362px;font-size:86px;line-height:1;width:500px">${esc(s.when)}</p><p data-n="Place" data-t data-fit="480 84" style="top:548px;font-size:35px;line-height:1.15;width:480px">${esc(s.place)}</p>${qr(s.url) ? `<div class="qr" data-n="QR code">${qr(s.url)}<b>${esc(s.qrLabel)}</b></div>` : ""}<div class="shine"></div></div>`)}`;
    },
    play(tl, $) {
      forever($(".b0"), { rotation: 42 }, { rotation: 14, duration: 4.2 });
      forever($(".b1"), { rotation: -40 }, { rotation: -8, duration: 5.1 });
      forever($(".b2"), { rotation: -12 }, { rotation: 26, duration: 6 });
      tl.fromTo($(".beam"), { opacity: 0 }, { opacity: 0.6, duration: 0.9, stagger: 0.15 }, 0);
      soft(tl, $(".odo"), 0.2);
      $(".odo div").forEach((e, i) => tl.fromTo(e, { y: 0 }, { y: -470 * 20, duration: 2.1 + i * 0.35, ease: "power3.inOut" }, 0.35));
      words(tl, $("[data-part=label] h1 .w"), 1.5, 0.12);
      tl.fromTo($(".ticket"), { x: 1100, y: -240, rotation: 28 }, { x: 0, y: 0, rotation: -4, duration: 1.25, ease: "back.out(1.1)" }, 2.1);
      tl.to($(".shine"), { x: 1500, duration: 1.1, ease: "power2.inOut" }, 3.5).fromTo($(".shine"), { x: 0 }, { x: 1500, duration: 1.1, ease: "power2.inOut", immediateRender: false }, 7);
      tl.add(() => {
        if (!STILL) gsap.to($(".ticket"), { rotation: -2.6, y: -10, duration: 2.8, ease: "sine.inOut", yoyo: true, repeat: -1 });
      }, 3.4);
    }
  },
  /* The door sign follows the days, then goes back to how the store is today. */
  hours: {
    html: (s) => {
      const n = s.items.length || 1, H = (672 - (n - 1) * 24) / n;
      return `${part(s, "sign", 460, 565, `<div class="sign" data-n="Door sign" ${at(110, 350)}><svg viewBox="0 0 700 120"><path d="M90 118 L350 6 L610 118" fill="none" stroke="#fff" stroke-width="6"/></svg><div class="face">Open</div><div class="face shut">Closed</div></div>`)}
      ${part(s, "title", 908, 74, title(s.title, 908, 74, 118, 920, 128))}${part(s, "rows", 910, 550, s.items.map((r, i) => `<div class="glass row${shut(r) ? " x" : ""}" ${at(910, 218 + i * (H + 24), `height:${H}px;--h:${Math.min(140, H * 0.44)}px`)}><p><span data-n="Day ${i + 1}" data-t>${esc(dayName(r.date))}</span><small data-n="Occasion ${i + 1}" data-t>${esc(r.why)}</small></p><b data-n="Hours ${i + 1}" data-t data-fit="806 170">${esc(r.hours)}</b></div>`).join(""))}`;
    },
    play(tl, $, el, s) {
      const F = $(".face"), R = $(".row");
      gsap.set(F, { transformPerspective: 1400 });
      gsap.set(F[1], { rotationX: -90 });
      tl.fromTo($(".sign"), { y: -1e3, rotation: -20 }, { y: 0, duration: 0.75, ease: "power3.out" }, 0.1).to($(".sign"), { rotation: 0, duration: 2.4, ease: "elastic.out(1.1,.24)" }, 0.3);
      words(tl, $("h1 .w"), 0.4, 0.12);
      if (!R.length) return;
      tl.fromTo(R, { x: 1100 }, { x: 0, duration: 0.9, ease: OUT, stagger: 0.12 }, 0.6);
      let now = false;
      const flip = (c, t) => {
        if (c === now) return;
        now = c;
        const [a, b] = c ? F : [F[1], F[0]];
        tl.to(a, { rotationX: 90, duration: 0.22, ease: "power2.in" }, t).fromTo(b, { rotationX: -90 }, { rotationX: 0, duration: 0.6, ease: "back.out(2)", immediateRender: false }, t + 0.22).to($(".sign"), { keyframes: { rotation: [0, 5, -4, 2.5, -1.2, 0] }, duration: 1.7, ease: "sine.inOut" }, t + 0.1);
      };
      const step = 5.2 / R.length;
      R.forEach((r, i) => {
        const t = 2.7 + i * step;
        tl.to(R, { opacity: 0.72, scale: 0.965, duration: 0.35, transformOrigin: "0% 50%" }, t).to(r, { opacity: 1, scale: 1, duration: 0.35 }, t);
        flip(shut(s.items[i]), t + 0.05);
      });
      const end = 2.7 + R.length * step;
      tl.to(R, { opacity: 1, scale: 1, duration: 0.5 }, end);
      flip(s.items.some((r) => shut(r) && r.date && daysTo(r.date) === 0), end);
    }
  },
  free: { html: () => "", play() {
  } }
};
const FONT = { main: "", anton: "font-family:Anton,Impact,sans-serif;letter-spacing:0;", grotesk: 'font-family:"Space Grotesk",Arial,sans-serif;letter-spacing:-.02em;' };
const layer = (l) => {
  const k = l.kind, name = esc((l.text || { photo: "Photo", qr: "QR code", box: "Shape", card: "Card" }[k] || k).slice(0, 28)), fill = l.bg ? `background:${l.bg2 ? `linear-gradient(160deg,${l.bg},${l.bg2})` : l.bg};` : "";
  const box = `left:${l.x}px;top:${l.y}px;${l.rotate ? `rotate:${l.rotate}deg;` : ""}${l.opacity ? `opacity:${l.opacity};` : ""}`;
  let inner = "";
  if (k === "text" || k === "price") {
    const lines = esc(l.text).replace(/\n/g, "<br>");
    inner = `<div class="${k === "price" ? "num" : "lt"}" data-n="${name}" data-t data-fit="${l.w} ${l.h || 1040}" style="width:${l.w}px;font-size:${l.size}px;font-weight:${l.font === "anton" ? 400 : l.weight};text-align:${l.align};${FONT[l.font]}${l.color ? `color:${l.color};` : ""}${l.strike ? "text-decoration:line-through;text-decoration-thickness:.07em;" : ""}${l.caps ? "text-transform:uppercase;" : ""}">${lines}</div>`;
  }
  if (k === "pill") inner = `<div style="width:${l.w}px;text-align:${l.align}"><span class="pill" data-n="${name}" data-t style="display:inline-block;font-size:${l.size}px;padding:.4em .7em .43em;${FONT[l.font]}${fill}${l.color ? `color:${l.color};` : ""}${l.radius != null ? `border-radius:${l.radius}px;` : ""}">${esc(l.text)}</span></div>`;
  if (k === "box" || k === "card") inner = `<div class="${k === "card" ? "glass" : ""}" style="width:${l.w}px;height:${l.h}px;${fill || (k === "box" ? "background:#ffffff33;" : "")}${l.radius != null ? `border-radius:${l.radius}px;` : ""}"></div>`;
  if (k === "photo") inner = `<div class="lp" data-n="Photo" style="width:${l.w}px;height:${l.h}px;${l.radius ? `border-radius:${l.radius}px;overflow:hidden;` : ""}">${img(l.photo)}</div>`;
  if (k === "qr") {
    const q = qr(l.url);
    inner = q ? `<div class="lq" data-n="QR code" style="width:${l.w}px;height:${l.w}px">${q}</div>` : "";
  }
  return `<div class="ly" data-layer="${l.id}" style="${box}"><div class="lm">${inner}</div></div>`;
};
function playLayers(tl, $, s) {
  s.layers.forEach((l, i) => {
    var _a;
    const e = $(`[data-layer="${l.id}"] .lm`);
    if (!e.length) return;
    const t = (_a = l.delay) != null ? _a : 0.2 + i * 0.14, go = (a, b = {}, d = 0.85, ease = OUT) => tl.fromTo(e, { opacity: 0, ...a }, { opacity: 1, x: 0, y: 0, scale: 1, duration: d, ease, ...b }, t);
    ({ fade: () => go({}, {}, 0.5, "power2.out"), rise: () => go({ y: 90 }), drop: () => go({ y: -900 }, {}, 0.8, "back.out(1.1)"), left: () => go({ x: -1100 }), right: () => go({ x: 1100 }), pop: () => go({ scale: 0.4 }, {}, 0.5, "back.out(1.7)"), none: () => {
    } })[l.enter]();
    if (l.float) tl.add(() => hover(e, 10, 2.4 + i % 3 * 0.4), t + 1);
  });
}
const TV = (() => {
  gsap.config({ nullTargetWarn: false });
  const pics = /* @__PURE__ */ new Map();
  const load = (p) => {
    const u = src(p);
    if (!u) return Promise.resolve();
    if (!pics.has(u)) {
      const i = new Image();
      i.src = u;
      pics.set(u, { i, p: i.decode().then(() => true, () => {
        pics.delete(u);
        return false;
      }) });
    }
    return pics.get(u).p;
  };
  const wait = (p, ms) => Promise.race([p, new Promise((r) => setTimeout(r, ms))]);
  const ready = (s, ms = 6e3) => wait(Promise.all(everyPhoto(s).map(load)), ms);
  const fonts = () => wait(Promise.all(["700 40px Archivo", "400 40px Anton", '700 40px "Space Grotesk"'].map((f) => document.fonts.load(f))).then(() => document.fonts.ready), 6e3);
  function pages(s) {
    if (s.type !== "shelf" || s.items.length <= 4) return [s];
    const n = Math.ceil(s.items.length / 4), per = Math.ceil(s.items.length / n);
    return Array.from({ length: n }, (_, i) => ({ ...s, items: s.items.slice(i * per, (i + 1) * per) }));
  }
  const secs = (s) => Math.max(s.seconds, TYPES[s.type].min);
  const box = (host) => {
    const f = () => {
      const w = host.clientWidth, h = host.clientHeight, k = Math.min(w / 1920, h / 1080) || 0.1, t = host.querySelector(":scope > .tv");
      if (t) t.style.transform = `translate(${(w - 1920 * k) / 2}px,${(h - 1080 * k) / 2}px) scale(${k})`;
    };
    host.classList.add("tvbox");
    if (!host._ro) {
      host._ro = new ResizeObserver(f);
      host._ro.observe(host);
    }
    f();
    return f;
  };
  const world = (s) => {
    const w = document.createElement("div");
    w.className = "wl";
    w.style.cssText = ["a", "b", "c", "d"].map((k, i) => `--${k}:${s.world[i]}`).join(";");
    w.innerHTML = '<i class="l1"></i><i class="l2"></i>';
    return w;
  };
  function fitWords(el) {
    el.querySelectorAll("[data-fit]").forEach((e) => {
      const [w, h] = e.dataset.fit.split(" ").map(Number), size = parseFloat(getComputedStyle(e).fontSize);
      if (!e.textContent.trim()) return;
      let k = 1;
      const nowrap = getComputedStyle(e).whiteSpace === "nowrap", inline = getComputedStyle(e).display === "inline";
      if (inline && nowrap) e.style.display = "block";
      const big = () => (nowrap ? natural(e) : e.scrollWidth > e.clientWidth + 2 ? e.scrollWidth : 0) > w + 2 || e.scrollHeight > h + size * k * 0.16 || [...e.querySelectorAll(".w")].some((x) => x.offsetWidth > w + 2);
      while (big() && k > 0.2) {
        k *= 0.95;
        e.style.fontSize = size * k + "px";
      }
      if (k < 1) e.dataset.shrunk = k.toFixed(2);
    });
  }
  const natural = (e) => {
    const r = document.createRange();
    r.selectNodeContents(e);
    let k = 1;
    const tv = e.closest(".tv");
    if (tv) {
      k = tv.getBoundingClientRect().width / 1920 || 1;
    }
    const rot = e.closest(".ticket");
    return rot ? e.scrollWidth : r.getBoundingClientRect().width / k / partScale(e);
  };
  const partScale = (e) => {
    var _a;
    const m = /scale\(([\d.]+)\)/.exec(((_a = e.closest(".part")) == null ? void 0 : _a.style.transform) || "");
    return m ? +m[1] : 1;
  };
  function scene(s) {
    const el = document.createElement("section");
    el.className = `sc ${s.type}${lum(s.world[1]) > 0.42 ? " light" : ""}`;
    el.innerHTML = s.layers.filter((l) => l.behind).map(layer).join("") + LAYOUT[s.type].html(s) + s.layers.filter((l) => !l.behind).map(layer).join("");
    el.querySelectorAll("img").forEach((i) => {
      const bad = () => {
        (i.closest(".ph,.lp") || i.parentNode).classList.add("miss");
        i.remove();
      };
      i.onerror = bad;
    });
    el.querySelectorAll(".ph,.lp").forEach((p) => {
      if (!p.querySelector("img")) p.classList.add("miss");
    });
    return el;
  }
  function script(el, s) {
    const $ = (q) => [...el.querySelectorAll(q)], tl = gsap.timeline({ paused: true }), n = secs(s);
    if (s.motion === "calm") {
      const was = STILL;
      STILL = true;
      const t = gsap.timeline({ paused: true });
      LAYOUT[s.type].play(t, $, el, s);
      playLayers(t, $, s);
      t.time(TYPES[s.type].secs, false);
      t.kill();
      STILL = was;
      tl.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.7, ease: "power2.out" }, 0);
    } else {
      LAYOUT[s.type].play(tl, $, el, s);
      playLayers(tl, $, s);
    }
    tl.to({}, { duration: 0.01 }, n);
    return tl;
  }
  const stop = (el) => {
    gsap.killTweensOf(el);
    gsap.killTweensOf(el.querySelectorAll("*"));
  };
  function still(host, s, page = 0) {
    s = pages(s)[page] || s;
    const was = STILL;
    STILL = true;
    const tv = document.createElement("div");
    tv.className = "tv";
    const w = world(s), el = scene(s);
    w.style.opacity = 1;
    tv.append(w, el);
    host.replaceChildren(tv);
    box(host);
    try {
      fitWords(el);
      const tl = script(el, s);
      tl.time(secs(s), false);
      tl.kill();
      stop(el);
    } finally {
      STILL = was;
    }
    return el;
  }
  class Show {
    constructor(host, { onSlide = () => {
    }, onEnd = null, onTick = () => {
    } } = {}) {
      Object.assign(this, { host, onSlide, onEnd, onTick, list: [], at: null, page: 0, paused: false });
      host.innerHTML = `<div class="tv"><div class="world"></div><div class="scenes"></div><div class="strip"><i class="lens"><b></b></i><img src="assets/empire-logo.webp" alt="Empire Barber Supply"><div class="tabs"></div></div></div>`;
      const q = (x) => host.querySelector(x);
      this.q = q;
      this.edge = { l: 0, r: 0 };
      this.fit = box(host);
      this.tick = () => {
        if (this.tl && !this.paused) this.onTick(this.tl.time(), this.secs);
      };
      gsap.ticker.add(this.tick);
    }
    /* list: slides in the order they play */
    tabs(list, on) {
      const k = list.map((s) => s.id + s.tab).join("|");
      if (k !== this.tabKey) {
        this.tabKey = k;
        const t = this.q(".tabs");
        t.replaceChildren(...list.map((s) => {
          const d = document.createElement("div");
          d.className = "tab";
          d.dataset.id = s.id;
          d.textContent = s.tab;
          return d;
        }));
        const tabs2 = [...t.children], room = 1500;
        let g = 0, w = 0;
        tabs2.forEach((d) => {
          const x = d.offsetWidth + 2;
          if (w + x > room) {
            g++;
            w = 0;
          }
          w += x;
          d.dataset.g = g;
        });
        this.fresh = true;
      }
      const tabs = [...this.q(".tabs").children], T = tabs.find((t) => t.dataset.id === on);
      if (!T) return;
      if (this.fresh || this.group !== T.dataset.g) {
        this.group = T.dataset.g;
        tabs.forEach((t) => t.style.display = t.dataset.g === this.group ? "" : "none");
        this.glass();
        this.jump = true;
      }
      tabs.forEach((t) => t.classList.toggle("on", t === T));
      this.flow(T, this.fresh || this.jump);
      this.fresh = this.jump = false;
    }
    /* the capsule: the front edge leaves first and the back edge catches up, so it stretches like a drop */
    flow(t, cutTo) {
      const e = this.edge, l = t.offsetLeft, r = l + t.offsetWidth, fwd = l >= e.l, lens = this.q(".lens"), place = () => {
        lens.style.width = e.r - e.l + "px";
        lens.style.transform = `translateX(${e.l}px)`;
      };
      gsap.killTweensOf(e);
      if (cutTo) {
        e.l = l;
        e.r = r;
        return place();
      }
      gsap.to(e, { [fwd ? "r" : "l"]: fwd ? r : l, duration: 0.5, ease: "power3.out", onUpdate: place });
      gsap.to(e, { [fwd ? "l" : "r"]: fwd ? l : r, duration: 0.75, ease: "back.out(1.25)", delay: 0.1, onUpdate: place });
    }
    /* the glass: a map that tells the browser how far to bend the picture near the rim. Chrome-type browsers only, others get plain frosted glass */
    glass() {
      var _a;
      if (!window.chrome && !/Chrom(e|ium)/.test(navigator.userAgent)) return;
      const s = this.q(".strip"), w = s.offsetWidth, h = s.offsetHeight, r = h / 2, rim = 24;
      if (!w || w === this.glassW) return;
      this.glassW = w;
      const c = document.createElement("canvas");
      c.width = w;
      c.height = h;
      const x = c.getContext("2d"), D = x.createImageData(w, h);
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
        const px = i + 0.5, py = j + 0.5, cx = Math.max(r, Math.min(w - r, px)), dx = px - cx, dy = py - r, q = Math.hypot(dx, dy) || 1, k = Math.max(0, 1 - (r - q) / rim), m = Math.min(1, k) ** 2, o = (j * w + i) * 4;
        D.data[o] = 128 - 127 * m * dx / q;
        D.data[o + 1] = 128 - 127 * m * dy / q;
        D.data[o + 2] = 128;
        D.data[o + 3] = 255;
      }
      x.putImageData(D, 0, 0);
      (_a = this.q(".bendbox")) == null ? void 0 : _a.remove();
      s.insertAdjacentHTML("afterend", `<svg class="bendbox" width="0" height="0" style="position:absolute"><filter id="bend" x="0" y="0" width="${w}" height="${h}" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feImage href="${c.toDataURL()}" x="0" y="0" width="${w}" height="${h}" preserveAspectRatio="none" result="m"/><feDisplacementMap in="SourceGraphic" in2="m" scale="70" xChannelSelector="R" yChannelSelector="G"/></filter></svg>`);
      s.classList.add("bend");
    }
    /* put a slide on. {page, hold: go straight to the finished frame, cut: no cross-fade} */
    async show(s, list, { page = 0, hold = false, cutTo = false } = {}) {
      const turn = this.turn = (this.turn || 0) + 1;
      await ready(s);
      if (turn !== this.turn) return false;
      this.clear();
      const P = pages(s);
      page = Math.min(page, P.length - 1);
      const d = P[page], W = this.q(".world"), old = [...W.children], w = world(d);
      W.append(w);
      gsap.fromTo(w, { opacity: 0 }, { opacity: 1, duration: cutTo || hold || !old.length ? 0 : 0.9, ease: "power2.inOut", onComplete: () => old.forEach((o) => {
        stop(o);
        o.remove();
      }) });
      gsap.to(w.children[0], { x: -420, y: 220, duration: 9, ease: "sine.inOut", yoyo: true, repeat: -1 });
      gsap.to(w.children[1], { x: 400, y: -200, duration: 11, ease: "sine.inOut", yoyo: true, repeat: -1 });
      this.s = s;
      this.at = s.id;
      this.page = page;
      this.pages = P.length;
      this.d = d;
      this.secs = secs(d);
      if (hold || cutTo) this.jump = true;
      this.tabs(list, s.id);
      this.build(hold);
      if (hold) {
        this.paused = true;
        this.time(this.secs);
      } else {
        this.paused = false;
        this.tl.play();
        this.bar.play();
      }
      this.onSlide(this);
      return true;
    }
    build(quiet) {
      const was = STILL;
      STILL = quiet;
      this.quiet = quiet;
      const el = this.el = scene(this.d);
      this.q(".scenes").replaceChildren(el);
      try {
        fitWords(el);
        this.tl = script(el, this.d);
      } finally {
        STILL = was;
      }
      const a = this.page / this.pages, b = (this.page + 1) / this.pages;
      this.bar = gsap.fromTo(this.q(".lens b"), { scaleX: a }, { scaleX: b, duration: this.secs, ease: "none", paused: true });
      this.tl.eventCallback("onComplete", () => this.onEnd && !this.paused && this.onEnd(this));
    }
    clear() {
      var _a;
      if (this.tl) {
        this.tl.kill();
        this.bar.kill();
        (_a = this.out) == null ? void 0 : _a.kill();
        stop(this.el);
      }
    }
    /* leave the screen, then call back */
    leave(then) {
      this.out = gsap.to(this.el, { opacity: 0, filter: "blur(14px)", scale: 0.97, duration: 0.35, ease: "power2.in", onComplete: then });
    }
    time(t) {
      if (!this.quiet) {
        this.clear();
        this.build(true);
      }
      this.paused = true;
      this.tl.pause();
      this.bar.pause();
      const was = STILL;
      STILL = true;
      this.tl.time(Math.min(t, this.secs), false);
      STILL = was;
      this.bar.time(Math.min(t, this.secs));
      this.onTick(this.tl.time(), this.secs);
    }
    play() {
      const t = this.tl.time();
      if (t >= this.secs - 0.05 || this.quiet) {
        this.clear();
        this.build(false);
        const from = t >= this.secs - 0.05 ? 0 : t;
        if (from) {
          STILL = true;
          this.tl.time(from, true);
          STILL = false;
          this.bar.time(from);
        }
      }
      this.paused = false;
      this.tl.play();
      this.bar.play();
    }
    pause() {
      var _a, _b;
      this.paused = true;
      (_a = this.tl) == null ? void 0 : _a.pause();
      (_b = this.bar) == null ? void 0 : _b.pause();
    }
    destroy() {
      var _a;
      this.turn++;
      this.clear();
      gsap.ticker.remove(this.tick);
      (_a = this.host._ro) == null ? void 0 : _a.disconnect();
      this.host._ro = null;
      this.host.replaceChildren();
    }
  }
  function look(s, page = 0) {
    var _a;
    const host = document.createElement("div");
    host.style.cssText = "position:fixed;left:-5000px;top:0;width:1920px;height:1080px;pointer-events:none";
    document.body.append(host);
    try {
      const el = still(host, s, page), o = host.getBoundingClientRect(), r = [];
      el.querySelectorAll("[data-n]").forEach((e) => {
        if (getComputedStyle(e).visibility === "hidden") return;
        let b = e.getBoundingClientRect();
        const text = "t" in e.dataset;
        if (text) {
          if (!e.textContent.trim()) return;
          const g = document.createRange();
          g.selectNodeContents(e);
          const c = g.getBoundingClientRect(), line = getComputedStyle(e).display.startsWith("inline");
          if (!e.classList.contains("pill")) b = line ? { left: c.left, top: c.top + c.height * 0.14, width: c.width, height: c.height * 0.72 } : { left: c.left, top: b.top, width: c.width, height: b.height };
        }
        if (!b.width) return;
        const k = partScale(e);
        r.push({ e, name: e.dataset.n, text, x: Math.round(b.left - o.left), y: Math.round(b.top - o.top), w: Math.round(b.width), h: Math.round(b.height), size: text ? Math.round(parseFloat(getComputedStyle(e).fontSize) * k) : 0, shrunk: +e.dataset.shrunk || 1 });
      });
      const missing = [...el.querySelectorAll(".miss")].length;
      return { boxes: r, missing };
    } finally {
      stop(host);
      (_a = host._ro) == null ? void 0 : _a.disconnect();
      host.remove();
    }
  }
  async function check(s) {
    const P = [], add = (m, bad = true) => {
      if (!P.some((p) => p.m === m)) P.push({ m, bad });
    }, F = TYPES[s.type].fields.map((f) => f[0]);
    if (s.start && s.end && s.end < s.start) add("The end date is before the start date.");
    else if (status(s) === "ended") add("The end date has passed, so this slide is not on the TV.", false);
    const sale = (p, w, n) => {
      if (p === null) add(`${n} has no price.`);
      else if (w != null && w <= p) add(`${n}: the old price is not higher than the new price.`);
    };
    if (F.includes("price")) sale(s.price, s.was, s.title || "This product");
    if (s.type === "shelf") s.items.forEach((i) => sale(i.price, i.was, i.name || "A product"));
    if (s.type === "race") s.items.forEach((i) => sale(i.price, null, i.name || "A product"));
    if (F.includes("items") && !s.items.length) add(s.type === "hours" ? "Add at least one day." : s.type === "bos" ? "Add at least one booking." : "Add at least one product.");
    if (F.includes("title") && !s.title.trim()) add("The title is empty.");
    if (s.type === "expo" && !s.date) add("Pick the event date.");
    if (s.type === "hours" && s.items.some((i) => !i.date)) add("One of the days has no date.");
    if (F.includes("url") && !qr(s.url) || s.layers.some((l) => l.kind === "qr" && !qr(l.url))) add("The QR code has no working web address.");
    if (s.type === "free" && !s.layers.length) add("This slide is empty.");
    await fonts();
    const all = everyPhoto(s), ok = await wait(Promise.all(all.map(load)), 6e3);
    if (Array.isArray(ok) && ok.includes(false)) add("A photo did not load. Upload it again.");
    pages(s).forEach((_, pg) => {
      const { boxes, missing } = look(s, pg);
      if (missing && !(Array.isArray(ok) && ok.includes(false))) add("A photo is missing.");
      for (const b of boxes) {
        if (b.text && (b.x < -3 || b.y < -3 || b.x + b.w > 1924)) add(`\u201C${b.name}\u201D goes off the screen.`);
        else if (b.text && b.y + b.h > 1002) add(`\u201C${b.name}\u201D sits behind the bottom bar.`);
        if (b.text && b.size < (b.shrunk < 1 ? 34 : 28)) add(`\u201C${b.name}\u201D is too small to read across the store.`);
      }
      const T = boxes.filter((b) => b.text);
      T.forEach((a, i) => T.slice(i + 1).forEach((b) => {
        if (a.e.contains(b.e) || b.e.contains(a.e)) return;
        const w = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x), h = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
        if (w > 0 && h > 0 && w * h > 0.22 * Math.min(a.w * a.h, b.w * b.h)) add(`\u201C${a.name}\u201D and \u201C${b.name}\u201D overlap.`);
      }));
    });
    return P;
  }
  return { Show, still, look, check, ready, fonts, pages, load, secs };
})();
class Loop {
  constructor(show, list, onEmpty = () => {
  }) {
    Object.assign(this, { show, list, onEmpty, i: -1 });
    show.onEnd = () => show.leave(() => this.next());
  }
  async next(d = 1) {
    const L = this.list(), v = this.show;
    if (this.dead) return;
    if (!L.length) {
      v.clear();
      v.at = null;
      this.onEmpty(true);
      clearTimeout(this.t);
      this.t = setTimeout(() => this.next(), 2e4);
      return;
    }
    this.onEmpty(false);
    let i = L.findIndex((s) => s.id === v.at), page = 0;
    if (i >= 0 && d === 1 && v.page + 1 < TV.pages(L[i]).length) page = v.page + 1;
    else i = i < 0 ? Math.min(Math.max(this.i, 0), L.length - 1) : (i + d + L.length) % L.length;
    this.i = i;
    try {
      await v.show(L[i], L, { page });
      this.bad = 0;
      TV.ready(L[(i + 1) % L.length]);
    } catch (e) {
      console.error("slide skipped", L[i].id, e);
      v.at = L[i].id;
      v.page = 99;
      this.bad = (this.bad || 0) + 1;
      this.t = setTimeout(() => this.next(), this.bad > L.length ? 5e3 : 50);
    }
  }
  from(id) {
    const L = this.list(), i = L.findIndex((s) => s.id === id);
    this.show.at = null;
    this.i = i < 0 ? 0 : i;
    return this.next();
  }
  stop() {
    this.dead = true;
    clearTimeout(this.t);
    this.show.onEnd = null;
  }
}
{
  gsap.config({ force3D: true });
  const glow = (t) => {
    const e = t && t.length !== void 0 ? t[0] : t;
    return e && e.parentNode && e.parentNode.classList && e.parentNode.classList.contains("wl");
  };
  const plain = (v) => {
    if (!v || !("filter" in v)) return v;
    v = { ...v };
    delete v.filter;
    return v;
  };
  for (const o of [gsap, gsap.core.Timeline.prototype]) {
    const to = o.to, both = o.fromTo;
    o.to = function(t, v, p) {
      return to.call(this, glow(t) && v.repeat === -1 ? {} : t, plain(v), p);
    };
    o.fromTo = function(t, a, b, p) {
      return both.call(this, t, plain(a), plain(b), p);
    };
  }
  const shave = LAYOUT.shave.html;
  LAYOUT.shave.html = (s) => {
    let n = 0;
    return shave(s).replace(/<i class="bit"><\/i>/g, (m) => ++n <= 22 ? m : "");
  };
  const race = LAYOUT.race.html;
  LAYOUT.race.html = (s) => race(s).replace(/<div class="gleam".*?<\/i><\/div>/g, "");
  const camo = LAYOUT.camo, html = camo.html, play = camo.play, sizes = {};
  const size = (d) => {
    if (!sizes[d]) {
      const v = document.createElementNS("http://www.w3.org/2000/svg", "svg"), p = document.createElementNS("http://www.w3.org/2000/svg", "path");
      p.setAttribute("d", d);
      v.append(p);
      v.style.cssText = "position:absolute;visibility:hidden";
      document.body.append(v);
      const b = p.getBBox();
      sizes[d] = [b.x, b.y, b.width, b.height].map(Math.round);
      v.remove();
    }
    return sizes[d];
  };
  camo.html = (s) => html(s).replace(/<svg class="camo-art"[^>]*>(.*?)<\/svg>/, (_, all) => all.replace(/<path fill="([^"]+)" d="([^"]+)" data-x="([^"]+)" data-y="([^"]+)"\/>/g, (_2, c, d, x, y) => {
    const [l, t, w, h] = size(d);
    return `<svg class="blot" data-x="${x}" data-y="${y}" viewBox="${l} ${t} ${w} ${h}" style="left:${l}px;top:${t}px;width:${w}px;height:${h}px"><path fill="${c}" d="${d}"/></svg>`;
  }));
  camo.play = (tl, $, el, s) => play(tl, (q) => $(q === ".camo-art path" ? ".blot" : q), el, s);
  TV.Show.prototype.glass = () => {
  };
}
const governor = {
  level: 0,
  fps: 0,
  bad: 0,
  off: false,
  start() {
    let a = 0, n = 0, t = 0;
    const f = (now) => {
      requestAnimationFrame(f);
      const d = now - a;
      a = now;
      if (document.hidden || d > 1500) {
        n = t = 0;
        return;
      }
      n++;
      t += d;
      if (t > 4e3) {
        this.fps = Math.round(n * 1e3 / t);
        n = t = 0;
        this.judge();
      }
    };
    requestAnimationFrame(f);
  },
  judge() {
    if (this.off) return;
    if (this.level === 0 && this.fps < 50 && ++this.bad > 1) {
      this.level = 1;
      this.bad = 0;
      gsap.ticker.fps(30);
    } else if (this.level === 1 && this.fps < 20 && ++this.bad > 2) this.level = 2;
    else if (this.fps >= 50 || this.level === 1 && this.fps >= 20) this.bad = 0;
    this.tell && this.tell();
  }
};
{
  let use2 = function(doc) {
    live = doc;
    cache.set(doc);
    $("#start").hidden = true;
    if (show) return list().forEach((s) => TV.ready(s));
    show = new TV.Show($("#tvhost"));
    loop = new Loop(show, list, (none) => {
      const e = $("#tvhost .empty");
      if (none && !e) $("#tvhost .tv").insertAdjacentHTML("beforeend", '<div class="empty"><img src="assets/empire-logo.webp" alt="Empire Barber Supply"></div>');
      else if (!none && e) e.remove();
    });
    loop.next();
  };
  var use = use2;
  const $ = (q) => document.querySelector(q), EVERY = 8e3, HOLD = 5;
  const photos = /* @__PURE__ */ new Map();
  window.blobURL = (id) => photos.get(id) || "";
  const cache = { get() {
    try {
      return JSON.parse(localStorage.getItem("tv-live"));
    } catch (e) {
      return null;
    }
  }, set(v) {
    try {
      localStorage.setItem("tv-live", JSON.stringify(v));
    } catch (e) {
    }
  } };
  let live = null, show, loop, misses = 0;
  async function row(tab, n) {
    const c = window.AbortController ? new AbortController() : null, t = setTimeout(() => c && c.abort(), 2e4);
    try {
      const r = await fetch(`${SHEETS}${SCREEN.sheet}/gviz/tq?tqx=out:json&headers=0&sheet=${tab}&range=A${n}:Z${n}`, { credentials: "omit", cache: "no-store", signal: c ? c.signal : void 0 });
      if (!r.ok) throw new Error("sheet " + r.status);
      const x = await r.text(), d = JSON.parse(x.slice(x.indexOf("{"), x.lastIndexOf("}") + 1));
      if (d.status === "error") throw new Error("sheet");
      const R = d.table.rows[0];
      return R ? R.c.map((k) => k && typeof k.v === "string" ? k.v.slice(1, -1) : "") : [];
    } finally {
      clearTimeout(t);
    }
  }
  async function photo(id, n) {
    if (photos.has(id)) return;
    const [got, type, ...p] = await row("Photos", n);
    if (got !== id) throw new Error("photo " + id);
    const s = atob(p.join("")), b = new Uint8Array(s.length);
    for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i);
    photos.set(id, URL.createObjectURL(new Blob([b], { type: /^image\/(webp|png|jpeg)$/.test(type) ? type : "image/webp" })));
  }
  const list = () => live.slides.map((s) => ({ ...cleanSlide(s), id: String(s.id), ...governor.level > 1 ? { motion: "calm" } : {} })).filter((s) => status(s) === "on");
  async function look() {
    const [at2, ...p] = await row("Live", 1);
    if (!at2 || live && String(live.at) === at2) return;
    const doc = JSON.parse(p.join(""));
    if (!doc || !Array.isArray(doc.slides)) throw new Error("live");
    const got = await Promise.all(Object.entries(doc.photos || {}).map(([id, n]) => photo(id, n).then(() => true, () => false)));
    if (got.includes(false) && ++misses < HOLD && live) return;
    misses = 0;
    use2(doc);
  }
  async function watch() {
    let wait = EVERY;
    try {
      await look();
    } catch (e) {
      console.warn(e);
      wait = EVERY * 3;
    }
    setTimeout(watch, wait);
  }
  async function renew() {
    try {
      const r = await fetch("build.json?" + Date.now(), { cache: "no-store" });
      const b = (await r.json()).build;
      if (b && b !== BUILD && !location.search.includes(b)) location.replace(location.pathname + "?v=" + b);
    } catch (e) {
    }
  }
  const full = () => {
    const d = document, r = d.documentElement;
    if (d.fullscreenElement || d.webkitFullscreenElement) return (d.exitFullscreen || d.webkitExitFullscreen).call(d);
    const f = r.requestFullscreen || r.webkitRequestFullscreen;
    if (f) {
      const p = f.call(r);
      if (p && p.catch) p.catch(() => {
      });
    }
  };
  const awake = () => {
    if (navigator.wakeLock && !document.hidden) navigator.wakeLock.request("screen").catch(() => {
    });
  };
  let idle;
  const stir = () => {
    document.body.classList.remove("idle");
    clearTimeout(idle);
    idle = setTimeout(() => {
      document.body.classList.add("idle");
      $("#full").blur();
    }, 5e3);
  };
  $("#full").onclick = full;
  $("#tvhost").ondblclick = full;
  $("#full").hidden = !(document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen);
  addEventListener("pointermove", stir);
  addEventListener("pointerdown", () => {
    stir();
    awake();
  });
  document.addEventListener("visibilitychange", awake);
  addEventListener("keydown", (e) => {
    const was = document.body.classList.contains("idle");
    stir();
    if (!show) return;
    if (e.key === "ArrowRight") show.leave(() => loop.next(1));
    else if (e.key === "ArrowLeft") show.leave(() => loop.next(-1));
    else if (e.key === "f" || e.key === "Enter" && (was || e.target === document.body)) {
      e.preventDefault();
      full();
    }
  });
  (async () => {
    governor.tell = () => $("#speed").textContent = `${governor.fps} fps${["", ", steady 30", ", fades only"][governor.level]}`;
    stir();
    awake();
    await TV.fonts();
    try {
      await look();
    } catch (e) {
      console.warn(e);
    }
    if (!live) {
      const c = cache.get();
      use2(c && Array.isArray(c.slides) ? c : FIRST);
    }
    governor.start();
    setTimeout(watch, EVERY);
    setInterval(renew, 3e5);
  })();
  window.tv = { get live() {
    return live;
  }, get show() {
    return show;
  }, look };
}
