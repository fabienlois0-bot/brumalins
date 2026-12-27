/* ce qui change, montré une fois après chaque mise à jour */
var NOUV=['Mise à jour 42 · 27 décembre',[['<svg viewBox="0 0 24 24" fill="#ffc53a" stroke="#0b1a33" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><rect x="5" y="2.500" width="14" height="19" rx="2"/><path d="m12 7 1.500 3.200 3.500.5-2.500 2.500.6 3.500L12 15l-3.100 1.700.6-3.500L7 10.700l3.500-.5Z" fill="#fff"/></svg>','<b>Cartes refaites.</b> Gravées, brillantes. Touche une carte : elle se retourne'],['<svg viewBox="0 0 24 24" fill="#5ad0ff" stroke="#0b1a33" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><rect x="4" y="3" width="13" height="17" rx="2" transform="rotate(-9 10 11)"/><path d="M10.500 8a3.500 3.500 0 103.400 4" fill="none" stroke="#fff"/></svg>','<b>Six nouveaux dos.</b> Un bijou différent pour chaque carte à lancer'],['<svg viewBox="0 0 24 24" fill="#ff9a4a" stroke="#0b1a33" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M12 2.500C8 2.500 5 9 5 14a7 7 0 0014 0c0-5-3-11.500-7-11.500Z"/><path d="m6 12 3 2 3-2 3 2 3-2" fill="none"/></svg>','<b>Boutique.</b> Vrais œufs, objets en or et en gemmes'],['<svg viewBox="0 0 24 24" fill="#8ade5a" stroke="#0b1a33" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M4 12.500 9.500 18 20 6.500" fill="none" stroke="#8ade5a" stroke-width="4"/></svg>','<b>Moins de plantages.</b> Le jeu garde moins de choses en mémoire']].map(x=>'<span class="nvi">'+x[0]+'<i>'+x[1]+'</i></span>')];
function nouveautes(){pop(21,'','Nouveautés','<span class="nvl">'+NOUV[1].map(x=>'<span>'+x+'</span>').join('')+'</span><small>'+NOUV[0]+'</small>',[zeroL().length?['Plus tard',()=>{}]:['Repartir de zéro',zeroP],['Chasser',()=>chasse()]])}
/* repartir de zéro : l’ancienne partie reste gardée sur le téléphone, on peut la reprendre */
var ZL=null;function zeroL(){if(ZL)return ZL.slice();try{const l=JSON.parse(localStorage.getItem('brumalins-avant')||'[]');return Array.isArray(l)?l:[]}catch(e){return[]}}
function zeroG(l){l=l.sort((a,b)=>(b.xp||0)-(a.xp||0));for(const n of[3,2,1])try{localStorage.setItem('brumalins-avant',JSON.stringify(l.slice(0,n)));ZL=null;return true}catch(e){}ZL=l.slice(0,3);return false}
function zeroK(o){const l=zeroL(),c=JSON.parse(JSON.stringify(o)),i=l.findIndex(q=>(q.xp||0)===(c.xp||0)&&q.mon&&c.mon&&q.mon.length===c.mon.length);if(i>=0)l.splice(i,1);l.push(c);return zeroG(l)}
function zeroP(){pop(21,'','Repartir de zéro ?','Ta partie actuelle reste gardée. Tu la retrouves en touchant ton niveau.',[['Annuler',()=>{}],['Repartir',()=>zero()]])}
/* mémoire du jeu pleine : l’ancienne partie va dans la grande mémoire du téléphone, avec les pièces */
const zeroM=async()=>{while(typeof pcMet==='undefined')await new Promise(r=>setTimeout(r,40))},zeroB=async l=>{await zeroM();return pcMet('avant',JSON.stringify(l.slice(0,3)))};
function zero(vieille){const l=zeroL(),p=S.p+1;let n;if(vieille){n=monte(l.shift());delete n.nf}else{n=monte({p:-1});n.nf=1}n.rz=vieille?2:1;n.mute=S.mute;if(S.mon.length)l.push(JSON.parse(JSON.stringify(S)));const suite=()=>{n.p=p;const a=zeroL()[0];S=n;save();oublie0();
 /* dans Claude, la sauvegarde en ligne doit être à jour avant de relancer */
 let ok=0;const go=()=>{if(!ok){ok=1;location.reload()}};if(ref){clearTimeout(tm);const c=JSON.parse(JSON.stringify(S));Promise.all([ref.set(c),a&&DB?DB.doc('data/users/'+ME+'/avant').set(a):0]).then(go,go);setTimeout(go,4000)}else setTimeout(go,60)};
 if(zeroG(l)||ref)suite();else zeroB(l).then(suite,()=>pop(0,'','Impossible','La mémoire du téléphone est pleine.',[['D’accord',()=>{}]]))}
function oublie0(){try{sessionStorage.removeItem('chasse');localStorage.removeItem('brt');rfL=[]}catch(e){}}
/* la remise à zéro demandée par le joueur : une seule fois, l’ancienne partie reste gardée */
{const vieux=S.mon.length||S.enc.length||S.xp>0,rate=S.rz===1&&!S.nf&&S.t<17983803e5&&vieux&&!zeroL().length&&(()=>{try{localStorage.setItem('brz','x'.repeat(JSON.stringify(S).length+40));localStorage.removeItem('brz');return false}catch(e){return true}})();
 const neuf=()=>{const m=S.mute;S=monte({p:-1});S.mute=m;S.nf=1;S.rz=1;save();oublie0();let o=null;try{o=JSON.parse(localStorage.getItem('brumalins'))}catch(e){}if(o&&o.rz&&o.nf)location.reload()};
 if(!S.rz||rate){if(!vieux){S.rz=1;save()}else if(zeroK(S)||window.claude)neuf();else zeroB(zeroL()).then(neuf,()=>{})}
 /* l’ancienne partie rangée dans la grande mémoire */
 let la=null;try{la=localStorage.getItem('brumalins-avant')}catch(e){}if(la===null&&!ZL)zeroM().then(()=>pcLis('avant')).then(v=>{if(v&&!ZL&&!zeroL().length)ZL=JSON.parse(v)}).catch(()=>{})}
window.PRET=1;
/* une sauvegarde abîmée se répare toute seule */
for(const q of S.enc)if(!(q.ts>0))q.ts=Date.now();for(const k of['sh','xp','fo'])if(k in S&&!Number.isFinite(S[k]))S[k]=0;
missionInit();home();requestAnimationFrame(frame);
if(isNew())S.nv=NOUV[0];
if(isNew())pop(1,'','Ton île !','',[['C’est parti',()=>{delete S.nf;save();maj();aller(COUV[0],COUV[1],.46,2.6)}]]);else{if(S.nv!==NOUV[0]){S.nv=NOUV[0];save();nouveautes()}if(cadPret())aller(HUB[0],HUB[1],.6,2.6);else{zoom=.085;aller(...vueEns(),2.4)}}

if(!isNew())setTimeout(assaut,9000);setInterval(assaut,9e4);
/* l’autorisation de la caméra peut recharger la page : on reprend la chasse */
try{const t=+sessionStorage.getItem('chasse');retient(0);if(t&&Date.now()-t<12e4){noAR=true;camErr='Allume la caméra';H={ph:'scan'};reprise=true;chasse();reprise=false;noAR=true;$('ar').textContent='Allumer la caméra';scanUI()}}catch(e){}

/* nouvelle version en ligne : le jeu se met à jour tout seul, même lancé depuis l’icône */
if(window.VERS){let oc=0;const neuve=async tot=>{if(oc||mode!=='home'||tot!==1&&(!$('pop').hidden||!$('sheet').hidden))return;oc=1;try{const r=await fetch('version.txt?'+Date.now(),{cache:'no-store'}),v=(await r.text()).trim();if(r.ok&&/^\w{6,12}$/.test(v)&&v!==VERS&&sessionStorage.getItem('maj')!==v){sessionStorage.setItem('maj',v);location.replace(location.pathname+'?v='+v)}}catch(e){}oc=0};setTimeout(neuve,700,1);document.addEventListener('visibilitychange',()=>document.hidden||neuve());setInterval(()=>neuve(),12e4)}
/* iOS peut reprendre la mémoire de l’écran 3D : on relance au lieu de rester sur une image cassée */
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();try{save()}catch(_){}const n=Date.now(),l=+(sessionStorage.getItem('perdu')||0);if(n-l<2e4)return;sessionStorage.setItem('perdu',n);setTimeout(()=>location.reload(),400)});
