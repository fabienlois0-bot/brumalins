/* ce qui change, montré une fois après chaque mise à jour */
var NOUV=['Mise à jour 34 · 27 décembre',[['<svg viewBox="0 0 24 24" fill="#c9a6ff" stroke="#0b1a33" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M6 21h12M8 21v-7h8v7M6 14h12M12 2l4 5-4 5-4-5Z"/></svg>','<b>Les totems.</b> Chaque type dort dans une statue du monde 3D. Réveille-les.'],['<svg viewBox="0 0 24 24" fill="#ff8a5a" stroke="#0b1a33" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M12 3c5 0 8 4 8 9s-3 9-8 9-8-4-8-9 3-9 8-9ZM9 11v2M15 11v2M9 16h6"/></svg>','<b>Le gardien.</b> Un monstre rare sort à chaque réveil.'],['<svg viewBox="0 0 24 24" fill="#ffd23a" stroke="#0b1a33" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M3 11c0-4 2-6 5-6h8c3 0 5 2 5 6v8H3ZM3 11h18M12 9v5"/></svg>','<b>Des coffres.</b> Cherche-les, ils reviennent chaque jour.']].map(x=>'<span class="nvi">'+x[0]+'<i>'+x[1]+'</i></span>')];
function nouveautes(){pop(21,'','Nouveautés','<span class="nvl">'+NOUV[1].map(x=>'<span>'+x+'</span>').join('')+'</span><small>'+NOUV[0]+'</small>',[['Repartir de zéro',zeroP],['Chasser',()=>chasse()]])}
/* repartir de zéro : l’ancienne partie reste gardée sur le téléphone, on peut la reprendre */
const zeroL=()=>{try{const l=JSON.parse(localStorage.getItem('brumalins-avant')||'[]');return Array.isArray(l)?l:[]}catch(e){return[]}};
function zeroP(){pop(21,'','Repartir de zéro ?','Ta partie actuelle reste gardée. Tu la retrouves en touchant ton niveau.',[['Annuler',()=>{}],['Repartir',()=>zero()]])}
function zero(vieille){const l=zeroL(),p=S.p+1;let n;try{if(vieille){n=monte(l.shift());delete n.ze}else{n=monte({p:-1});n.ze=1}n.mute=S.mute;if(S.mon.length)l.push(JSON.parse(JSON.stringify(S)));l.sort((a,b)=>(b.xp||0)-(a.xp||0));localStorage.setItem('brumalins-avant',JSON.stringify(l.slice(0,3)))}catch(e){return pop(0,'','Impossible','La mémoire du téléphone est pleine.',[['D’accord',()=>{}]])}n.p=p;S=n;save();try{sessionStorage.removeItem('chasse');localStorage.removeItem('brt');rfL=[]}catch(e){}setTimeout(()=>location.reload(),60)}
/* une sauvegarde abîmée se répare toute seule */
for(const q of S.enc)if(!(q.ts>0))q.ts=Date.now();for(const k of['sh','xp','fo'])if(k in S&&!Number.isFinite(S[k]))S[k]=0;
missionInit();home();requestAnimationFrame(frame);
if(isNew())S.nv=NOUV[0];
if(isNew())pop(1,'','Ton île !','',[['C’est parti',()=>{delete S.ze;save();maj();aller(COUV[0],COUV[1],.46,2.6)}]]);else{if(S.nv!==NOUV[0]){S.nv=NOUV[0];save();nouveautes()}if(cadPret())aller(HUB[0],HUB[1],.6,2.6);else{zoom=.085;aller(...vueEns(),2.4)}if(window.claude&&!S.es)setTimeout(()=>{if(mode==='home'&&$('pop').hidden)proposeE()},3500)}

if(!isNew())setTimeout(assaut,9000);setInterval(assaut,9e4);
/* l’autorisation de la caméra peut recharger la page : on reprend la chasse */
try{const t=+sessionStorage.getItem('chasse');retient(0);if(t&&Date.now()-t<12e4){noAR=true;camErr='Allume la caméra';H={ph:'scan'};reprise=true;chasse();reprise=false;noAR=true;$('ar').textContent='Allumer la caméra';scanUI()}}catch(e){}

/* nouvelle version en ligne : le jeu se met à jour tout seul, même lancé depuis l’icône */
if(window.VERS){let oc=0;const neuve=async()=>{if(oc||mode!=='home'||!$('pop').hidden||!$('sheet').hidden)return;oc=1;try{const r=await fetch('version.txt?'+Date.now(),{cache:'no-store'}),v=(await r.text()).trim();if(r.ok&&/^\w{6,12}$/.test(v)&&v!==VERS&&sessionStorage.getItem('maj')!==v){sessionStorage.setItem('maj',v);location.replace(location.pathname+'?v='+v)}}catch(e){}oc=0};setTimeout(neuve,1500);document.addEventListener('visibilitychange',()=>document.hidden||neuve());setInterval(neuve,12e4)}
/* iOS peut reprendre la mémoire de l’écran 3D : on relance au lieu de rester sur une image cassée */
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();try{save()}catch(_){}const n=Date.now(),l=+(sessionStorage.getItem('perdu')||0);if(n-l<2e4)return;sessionStorage.setItem('perdu',n);setTimeout(()=>location.reload(),400)});
