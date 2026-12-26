/* ce qui change, montré une fois après chaque mise à jour */
var NOUV=['Mise à jour 24 · 26 décembre',[['<svg viewBox="0 0 24 24" fill="#ff5a6a" stroke="#0b1a33" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><rect x="3" y="7" width="18" height="11" rx="5"/><path d="M7 11v3M5.500 12.500h3" stroke="#fff"/><circle cx="16" cy="12.500" r="1.200" fill="#fff"/></svg>','<b>273 monstres culture</b> redessinés'],['<svg viewBox="0 0 24 24" fill="#ffb84a" stroke="#0b1a33" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><rect x="3" y="9" width="18" height="11" rx="2"/><path d="m3 9 2-5 16 2-1 3Z"/><path d="m8 5-1 4m6-3.500L12 9m5-2.500L16 9" fill="none"/></svg>','<b>Jeux, films, musique, marques</b>'],['<svg viewBox="0 0 24 24" fill="#8a5bff" stroke="#0b1a33" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M8 18V5l12-2v13"/><circle cx="5.500" cy="18" r="2.500"/><circle cx="17.500" cy="16" r="2.500"/></svg>','<b>Reconnais-les tous</b>']].map(x=>'<span class="nvi">'+x[0]+'<i>'+x[1]+'</i></span>')];
function nouveautes(){pop(21,'','Nouveautés','<span class="nvl">'+NOUV[1].map(x=>'<span>'+x+'</span>').join('')+'</span><small>'+NOUV[0]+'</small>',[['Plus tard',()=>{}],['Chasser',()=>chasse()]])}
missionInit();home();requestAnimationFrame(frame);
if(isNew())S.nv=NOUV[0];
if(isNew())pop(1,'','Ton île !','',[['C’est parti',()=>{save();maj();aller(COUV[0],COUV[1],.46,2.6)}]]);else{if(S.nv!==NOUV[0]){S.nv=NOUV[0];save();nouveautes()}if(cadPret())aller(HUB[0],HUB[1],.6,2.6);else{zoom=.085;aller(...vueEns(),2.4)}if(window.claude&&!S.es)setTimeout(()=>{if(mode==='home'&&$('pop').hidden)proposeE()},3500)}

if(!isNew())setTimeout(assaut,9000);setInterval(assaut,9e4);
/* l’autorisation de la caméra peut recharger la page : on reprend la chasse */
try{const t=+sessionStorage.getItem('chasse');retient(0);if(t&&Date.now()-t<12e4){noAR=true;camErr='Allume la caméra';H={ph:'scan'};reprise=true;chasse();reprise=false;noAR=true;$('ar').textContent='Allumer la caméra';scanUI()}}catch(e){}

/* nouvelle version en ligne : le jeu se met à jour tout seul, même lancé depuis l’icône */
if(window.VERS){let oc=0;const neuve=async()=>{if(oc||mode!=='home'||!$('pop').hidden||!$('sheet').hidden)return;oc=1;try{const r=await fetch('version.txt?'+Date.now(),{cache:'no-store'}),v=(await r.text()).trim();if(r.ok&&/^\w{6,12}$/.test(v)&&v!==VERS&&sessionStorage.getItem('maj')!==v){sessionStorage.setItem('maj',v);location.replace(location.pathname+'?v='+v)}}catch(e){}oc=0};setTimeout(neuve,1500);document.addEventListener('visibilitychange',()=>document.hidden||neuve());setInterval(neuve,12e4)}
/* iOS peut reprendre la mémoire de l’écran 3D : on relance au lieu de rester sur une image cassée */
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();try{save()}catch(_){}const n=Date.now(),l=+(sessionStorage.getItem('perdu')||0);if(n-l<2e4)return;sessionStorage.setItem('perdu',n);setTimeout(()=>location.reload(),400)});
