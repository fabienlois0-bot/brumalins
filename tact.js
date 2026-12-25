/* ================ vibrations ================
   Android : le moteur du téléphone. iPhone : l’interrupteur natif de Safari, sous le doigt.
   La partie iPhone vient de ios-haptics 3.4.0 (tijn.dev) :
MIT License Copyright (c) 2025 tijn

Permission is hereby granted, free of
charge, to any person obtaining a copy of this software and associated
documentation files (the "Software"), to deal in the Software without
restriction, including without limitation the rights to use, copy, modify, merge,
publish, distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to the
following conditions:

The above copyright notice and this permission notice
(including the next paragraph) shall be included in all copies or substantial
portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF
ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO
EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR
OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
const HAPT=(()=>{function e(){return typeof navigator>`u`?!1:/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform===`MacIntel`&&navigator.maxTouchPoints>1}function t(t){return!!t&&typeof window<`u`&&e()}function n(){let e=document.createElement(`input`);return e.type=`checkbox`,e.setAttribute(`switch`,``),e.style.position=`absolute`,e.style.margin=`0`,e.addEventListener(`click`,e=>e.stopPropagation()),e}function r(e,t,n){let r=e.style.position,i=getComputedStyle(e).position===`static`;return i&&(e.style.position=`relative`),t.setAttribute(`aria-hidden`,`true`),t.style.position=`absolute`,t.style.inset=`0`,t.append(n),e.append(t),()=>{t.remove(),i&&e.style.position===`relative`&&(e.style.position=r)}}const i=new WeakMap;function a(){}function o(e){if(!t(e))return{trigger:a,destroy:a};let o=i.get(e);if(o)return o;let s=n();if(!(`switch`in s)||s.switch!==!0)return{trigger:a,destroy:a};let c=document.createElement(`div`);c.setAttribute(`data-haptic-drag`,``),Object.assign(c.style,{overflow:`clip`,pointerEvents:`none`,opacity:`0.01`}),s.tabIndex=-1,Object.assign(s.style,{top:`0`,left:`-14%`,width:`400%`,height:`100%`,direction:`ltr`,pointerEvents:`auto`,touchAction:`none`});let l=r(e,c,s),u=new AbortController,{signal:d}=u,f,p=0,m=!1,h=!1,g,_=0;function v(e){m=e,s.style.left=e?`-286%`:`-14%`}function y(){f?.abort(),f=void 0,window.clearTimeout(g),g=void 0}function b(e){if(!e.isTrusted||e.touches.length!==1)return;y(),cancelAnimationFrame(_),s.removeAttribute(`switch`),s.setAttribute(`switch`,``),v(s.checked),p=performance.now(),h=!1,f=new AbortController;let t={signal:f.signal,capture:!0,passive:!0};document.addEventListener(`touchstart`,y,t),document.addEventListener(`visibilitychange`,y,t),window.addEventListener(`blur`,y,t)}function x(){g=void 0,f&&(v(!m),s.getBoundingClientRect(),h=!0)}function S(){if(!f||g!==void 0)return;let e=225-(performance.now()-p);e>0?g=window.setTimeout(x,e):x()}function C(e){(!f||!h||e.type===`touchcancel`||e.touches.length)&&(e.cancelable&&e.preventDefault(),s.removeAttribute(`switch`)),y(),cancelAnimationFrame(_),_=requestAnimationFrame(()=>{s.setAttribute(`switch`,``),v(s.checked)})}s.addEventListener(`touchstart`,b,{passive:!0,signal:d}),s.addEventListener(`touchend`,C,{passive:!1,signal:d}),s.addEventListener(`touchcancel`,C,{passive:!1,signal:d});let w={trigger:S,destroy(){d.aborted||(u.abort(),y(),cancelAnimationFrame(_),l(),i.delete(e))}};return i.set(e,w),w}function s(e){if(!t(e)||e.querySelector(`:scope > [data-haptic-trigger]`))return;let i=document.createElement(`label`);i.setAttribute(`data-haptic-trigger`,``),i.style.touchAction=`manipulation`,i.style.setProperty(`-webkit-tap-highlight-color`,`transparent`);let a=n();Object.assign(a.style,{width:`1px`,height:`1px`,visibility:`hidden`}),r(e,i,a)}return{tire:o};})();
const TACT=(()=>{const IOS=/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1,AND=!IOS&&typeof navigator.vibrate==='function';let l=null,d=null,doigt=0;
 /* iPhone sans doigt posé : on bascule un interrupteur caché (selon la version d’iOS) */
 const clic=()=>{if(!IOS)return;if(!l){l=document.createElement('label');l.style.cssText='position:fixed;left:-99px;top:0;width:1px;height:1px;overflow:hidden;opacity:0;pointer-events:none';l.setAttribute('aria-hidden','true');const i=document.createElement('input');i.type='checkbox';i.setAttribute('switch','');i.tabIndex=-1;l.append(i);l.addEventListener('click',e=>e.stopPropagation());document.body.append(l)}try{l.click()}catch(e){}};
 const bat=p=>{try{if(AND)return navigator.vibrate(p);if(!IOS)return;let t=0;(Array.isArray(p)?p:[p]).forEach((v,i)=>{if(i%2===0)for(let q=0;q<Math.max(1,Math.min(4,v/22));q++)setTimeout(clic,t+q*34);t+=v})}catch(e){}};
 return{IOS,AND,bat,
  /* une surface plein écran qui vibre tant qu’on la touche */
  surface(e){if(!IOS)return;d=HAPT.tire(e);const n=v=>q=>{doigt=v?q.touches.length:q.touches.length};for(const k of['touchstart','touchend','touchcancel'])e.addEventListener(k,n(k==='touchstart'),{passive:true})},
  /* un coup, de force f (0 à 1) */
  coup(f){if(AND){try{navigator.vibrate(Math.round(10+f*42))}catch(e){}}else if(IOS){if(doigt&&d)d.trigger();else clic()}}}})();
