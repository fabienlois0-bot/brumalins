/* ================ la boîte noire ================
   ce qui s’est passé avant un plantage, gardé sur ce téléphone et nulle part ailleurs : écran, erreurs, mémoire.
   Si la page est morte à l’écran, la partie suivante démarre allégée : LEGER vaut 0 (normal), 1 (allégé) ou 2 (minimum). */
var LEGER=0;
const JN='brumalins-journal',jnD=(()=>{let d=null;try{d=JSON.parse(localStorage.getItem(JN))}catch(e){}if(Array.isArray(d))d={f:d.slice(-12).map(String)};if(!d||typeof d!=='object')d={};for(const k of['f','c','m'])if(!Array.isArray(d[k]))d[k]=[];d.l=Math.min(2,Math.max(0,d.l|0));d.n=d.n|0;return d})();
/* ---------- écrire : trente faits au plus, jamais deux fois le même à la suite ---------- */
const jnH=t=>{const d=new Date(t||Date.now()),z=n=>String(n).padStart(2,'0');return z(d.getDate())+'/'+z(d.getMonth()+1)+' '+z(d.getHours())+':'+z(d.getMinutes())};
let jnT=0,jnR=0;function jnEcrit(){clearTimeout(jnR);jnR=0;jnT=Date.now();for(const n of[30,12,4])try{localStorage.setItem(JN,JSON.stringify({...jnD,f:jnD.f.slice(-n)}));return true}catch(e){}return false}
/* une rafale d’erreurs ne doit pas ralentir le jeu : une écriture par seconde suffit */
const jnBientot=()=>{if(jnR)return;const a=Date.now()-jnT;if(a>1000)jnEcrit();else jnR=setTimeout(jnEcrit,1000-a)};
function jnNote(t){t=String(t).slice(0,420);const l=jnD.f,z=l[l.length-1],m=z&&/^(\d\d\/\d\d \d\d:\d\d [^·]*· )([^]*?)(?: ×(\d+))?$/.exec(z);if(m&&m[2]===t)l[l.length-1]=m[1]+t+' ×'+((+m[3]||1)+1);else l.push(jnH()+' '+jnE()+' · '+t);if(l.length>30)l.splice(0,l.length-30);jnBientot()}
const jnP=e=>{if(!e)return'erreur';const p=String(e.stack||'').split('\n').map(s=>s.trim().replace(/\w+:\/\/[^\s)]*\/([\w.-]*)(\?[^\s:)]*)?:/g,(_,f)=>(f||'page')+':')).filter(Boolean),m=String(e.message||e);return[m,...p.filter(s=>!s.includes(m)).slice(0,3)].join(' < ')};
/* le reste du jeu écrit par ici */
const JOURNAL={push:jnNote,slice:()=>jnD.f.slice()};
/* ---------- où en est le joueur ---------- */
function jnE(){try{let e=mode;if(mode==='home')e=OBV?'enclos':VIS?'visite':AM?'aménager':'île';else if(mode==='hunt')e=RLX?'filmer chez moi':H&&H.ph==='maq'?'maquette '+(HB_&&HB_.sel||''):(POV&&POV.on?POV.mi?'lieu '+(POV.mi.mq?POV.mi.mq.ty:'')+' ':POV.pc?'ma pièce':'monde 3D':ar?'caméra':'chasse')+(H?' '+H.ph+(H.st?'/'+H.st:''):'');else if(mode==='book')e='page '+$('bt').textContent;else if(mode==='musee')e=MU&&MU.ca?'infiltration':'musée';else if(mode==='monde')e='monde pixel';else if(mode==='fight')e='combat';if(RFL)e='pluie';return e+(PK?' + paquet':'')+(C3?' + carte':'')}catch(e){return'ouverture'}}
/* ---------- la mémoire : textures, formes, toiles ---------- */
const jnC=[];if(self.WeakRef){const f=Document.prototype.createElement;Document.prototype.createElement=function(n,o){const e=f.call(this,n,o);if(n==='canvas')jnC.push(new WeakRef(e));return e}}
function jnMem(){let n=0,o=0,j=0;const v=c=>{n++;o+=c.width*c.height*4};for(const r of jnC){const c=r.deref();if(c){jnC[j++]=r;v(c)}}jnC.length=j;for(const c of document.querySelectorAll('canvas'))if(!self.WeakRef||c.id==='cv')v(c);let t='';try{const i=ren.info;t=i.memory.textures+' tex '+i.memory.geometries+' formes '+i.programs.length+' prog '}catch(e){}return t+n+' toiles '+Math.round(o/1e6)+' Mo'}
/* une toile qu’on ne montrera plus : iOS ne rend sa mémoire que si on la vide */
const lacheC=(...l)=>{for(const c of l)if(c&&c.getContext&&c.width){c.width=c.height=0}};
/* ---------- la session d’avant : bien fermée, ou morte à l’écran ? ---------- */
{const o=jnD.o;if(o&&o.v&&!o.b&&o.t){const p=jnD.c[jnD.c.length-1],pres=p&&Date.now()-p.t<2592e5;jnD.c.push({t:o.t,e:o.e,m:o.m||''});jnD.c=jnD.c.slice(-6);jnD.l=pres?Math.min(2,jnD.l+1):Math.max(1,jnD.l);jnD.n=0;jnD.f.push(jnH(o.t)+' '+o.e+' · PLANTAGE '+(o.m||''))}
 /* quatre vraies parties sans plantage : on rend un cran de beauté */
 else if(o&&o.t-o.t0>12e4&&jnD.l&&++jnD.n>3){jnD.l--;jnD.n=0}
 LEGER=jnD.l;jnD.o={t0:Date.now(),t:Date.now(),e:'ouverture',v:document.hidden?0:1};jnEcrit()}
/* ---------- veille : une fois par seconde, presque rien ---------- */
{const o=jnD.o,vu=v=>{o.v=v;o.b=0;o.t=Date.now();o.e=jnE();jnEcrit()};let n=0;
 setInterval(()=>{if(document.hidden)return;try{if(ren.getContext().isContextLost())jnPerdu()}catch(e){}const e=jnE();n++;if(e!==o.e){const a=o.e.split(' ')[0]!==e.split(' ')[0];o.e=e;o.t=Date.now();if(a)jnNote('écran');else jnBientot()}if(n%20===5){o.m=jnMem();o.t=Date.now();jnD.m.push(jnH()+' '+e+' · '+o.m);jnD.m=jnD.m.slice(-8);jnBientot()}},1000);
 let parti=0;addEventListener('pagehide',()=>{parti=1;vu(0)});addEventListener('pageshow',()=>{parti=0;vu(document.hidden?0:1)});document.addEventListener('visibilitychange',()=>parti||vu(document.hidden?0:1));
 /* quitter l’app depuis le sélecteur n’est pas un plantage */
 addEventListener('blur',()=>{o.b=1;jnEcrit()});addEventListener('focus',()=>{o.b=0;jnBientot()});addEventListener('pointerdown',()=>{if(o.b){o.b=0;jnBientot()}},{passive:true,capture:true});
 addEventListener('error',e=>{if(e.target&&e.target!==window&&(e.target.src||e.target.href))return jnNote('fichier absent '+String(e.target.src||e.target.href).split('/').pop().slice(0,60));jnNote('ERREUR '+(e.error?jnP(e.error):(e.message||'?')+' < '+String(e.filename||'').split('/').pop()+':'+(e.lineno||0)))},true);
 addEventListener('unhandledrejection',e=>jnNote('PROMESSE '+jnP(e.reason)))}
/* ---------- l’image 3D s’est perdue ----------
   jamais d’écran figé : la partie est écrite, la page repart un cran plus légère et revient où l’on était.
   Si ça recommence trois fois en deux minutes, ou si la page ne repart pas, un seul bouton : Reprendre. */
let jnPp=0,jnVu=document.hidden?0:-1e9;document.addEventListener('visibilitychange',()=>{jnVu=Date.now()});
/* la mémoire du téléphone est pleine : la partie passe avant le journal */
function jnGarde(){const ok=()=>{try{save();return JSON.parse(localStorage.getItem('brumalins')).p===S.p}catch(e){return false}};if(ok())return true;for(const k of['brt',JN])try{localStorage.removeItem(k)}catch(e){}return ok()}
function jnEcran(bouton){let d=document.getElementById('jnV');if(!d){d=document.createElement('div');d.id='jnV';d.setAttribute('role','alert');d.style.cssText='position:fixed;inset:0;z-index:99999;display:grid;place-content:center;justify-items:center;background:#0d1838;color:#fff;font:700 30px/1.1 -apple-system,BlinkMacSystemFont,system-ui,sans-serif;letter-spacing:-.03em;text-align:center;touch-action:manipulation';(document.body||document.documentElement).appendChild(d)}if(!bouton||d.firstChild)return;
 d.innerHTML='<b>Petite pause</b><small style="margin:12px 0 30px;font-size:17px;font-weight:500;letter-spacing:-.01em;opacity:.72">Ta partie est gardée.</small><button style="min-width:220px;height:60px;border:0;border-radius:999px;background:#fff;color:#1c1c1e;font:inherit;font-size:21px;letter-spacing:-.02em">Reprendre</button>';d.lastChild.onclick=()=>{d.lastChild.disabled=true;try{sessionStorage.removeItem('perdus')}catch(e){}if(typeof S!=='undefined'&&S)jnGarde();location.reload()}}
function jnPerdu(){if(jnPp)return;jnPp=1;const n=Date.now();
 /* perdue pendant que le jeu était caché : c’est iOS qui a repris la place, le jeu n’y est pour rien */
 const cache=document.hidden||n-jnVu<4e3;if(!cache){jnD.l=Math.min(2,jnD.l+1);jnD.n=0}jnNote('IMAGE PERDUE'+(cache?' en arrière-plan ':' ')+jnMem());
 /* un monstre attrapé reste attrapé */
 try{if(H&&H.m&&!H.don&&/clos|fini/.test(H.st||'')){H.don=1;ajoute(H.m)}}catch(e){}jnGarde();
 let l=[n,n,n];try{l=JSON.parse(sessionStorage.getItem('perdus')||'[]').filter(t=>n-t<12e4);l.push(n);sessionStorage.setItem('perdus',JSON.stringify(l))}catch(e){}
 /* les combats dessinés à plat n’ont pas besoin de la 3D : on les laisse finir */
 const plat=()=>{try{return!!DIR||mode==='monde'&&!!MONDE.jeu().D}catch(e){return false}};
 const go=()=>{if(plat()){try{if(self.liPlat)liPlat()}catch(e){}return setTimeout(go,500)}jnPp=2;try{sessionStorage.setItem('reprend',(mode==='hunt'||mode==='monde'?mode:'')+'|'+Date.now())}catch(e){}jnGarde();jnEcrit();if(l.length>2)return jnEcran(1);jnEcran(0);
  const re=()=>{setTimeout(()=>location.reload(),350);setTimeout(()=>jnEcran(1),6e3)};if(!document.hidden)return re();const h=()=>{if(document.hidden)return;document.removeEventListener('visibilitychange',h);re()};document.addEventListener('visibilitychange',h)};go()}
/* on revient où l’on était ; et si le jeu n’a pas pu démarrer du tout, un bouton plutôt qu’un écran noir */
addEventListener('load',()=>{const vit=()=>window.PRET===1&&window.last>0;if(!vit())return setTimeout(()=>vit()||jnEcran(1),1200);try{const[k,t]=(sessionStorage.getItem('reprend')||'').split('|');sessionStorage.removeItem('reprend');if(k&&Date.now()-t<6e4&&S.mon.length){if(!$('pop').hidden)ferme();k==='monde'?MONDE.ouvre():chasse()}}catch(e){}});
/* ---------- « Signaler un bug » : un texte à copier, c’est tout ---------- */
function jnTexte(){const u=navigator.userAgent,v=(/OS (\d+[_.]\d+)/.exec(u)||[])[1];jnD.o.m=jnMem();return['BRUMALINS '+(typeof NOUV!=='undefined'?NOUV[0]:'')+(self.VERS?' '+VERS:''),(v?'iOS '+v.replace('_','.'):u.slice(0,90))+(/CriOS/.test(u)?' Chrome':navigator.standalone?' icône':'')+' '+innerWidth+'×'+innerHeight+' ×'+(devicePixelRatio||1)+' rendu '+(typeof pr==='number'?pr.toFixed(2):'?')+' allégé '+LEGER,'','PLANTAGES '+(jnD.c.length||'aucun'),...jnD.c.map(c=>jnH(c.t)+' '+c.e+' · '+c.m),'','MÉMOIRE',...jnD.m,'maintenant · '+jnD.o.m,'','FAITS',...jnD.f].join('\n')}
function jnSignale(){const t=jnTexte(),n=jnD.c.length,d=jnD.c[n-1];feuille('<h2>Signaler un bug</h2><p>'+(d?'Dernier plantage : '+jnH(d.t)+', '+d.e+'.':'Aucun plantage noté.')+'</p><textarea id="jnX" readonly aria-label="Résumé"></textarea><button class="big" id="jnK">Copier</button><p class="lb">Rien ne quitte ton téléphone.</p>','jnS');const x=$('jnX');x.value=t;$('jnK').onclick=async()=>{let k=false;try{await navigator.clipboard.writeText(t);k=true}catch(e){x.focus();x.select();try{k=document.execCommand('copy')}catch(_){}}$('jnK').textContent=k?'Copié':'Copie le texte'}}
