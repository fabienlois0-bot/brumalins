/* ce qui change, montré une fois après chaque mise à jour */
var NOUV=['Mise à jour 29 · 26 décembre',[['<svg viewBox="0 0 24 24" fill="#c8ccd6" stroke="#0b1a33" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M6 21V3h12v18M4 21h16"/><circle cx="14.500" cy="12.500" r="1.200" fill="#0b1a33"/></svg>','<b>Un secret</b> est caché quelque part. Personne ne te dira où'],['<svg viewBox="0 0 24 24" fill="#5ad06a" stroke="#0b1a33" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M4 12.500l5 5L20 6.500" fill="none" stroke="#5ad06a" stroke-width="3"/></svg>','<b>Monde 3D</b> : les histoires ne se coupent plus en plein milieu']].map(x=>'<span class="nvi">'+x[0]+'<i>'+x[1]+'</i></span>')];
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
