/* ce qui change, montré une fois après chaque mise à jour */
var NOUV=['Mise à jour 2 · 25 décembre',['Les monstres se <b>cachent</b> : plus ça vibre, plus il est près','Captures plus dures : il se débat, dévie ta carte ou <b>s’enfuit</b>','<b>Nouvelles cartes</b>, et des descriptions n’importe quoi','Tailles réalistes, et bouton <b>RA / 3D</b>','<b>Salle des unions</b> : tu choisis les deux parents','<b>52 types</b>, 24 nouveaux enclos, 62 nouveaux monstres','Une progression bien plus longue']];
function nouveautes(){pop(21,'','Nouveautés','<span class="nvl">'+NOUV[1].map(x=>'<span>'+x+'</span>').join('')+'</span><small>'+NOUV[0]+'</small>',[['C’est parti',()=>{}]])}
missionInit();home();requestAnimationFrame(frame);
if(isNew())S.nv=NOUV[0];
if(isNew())pop(1,'','Ton île t’attend !','Suis la main blanche',[['C’est parti',()=>{save();maj();aller(0,2.5,.44,2.6)}]]);else{if(S.nv!==NOUV[0]){S.nv=NOUV[0];save();nouveautes()}if(cadPret())aller(HUB[0],HUB[1],.7,2.6);else aller(0,2.5,.44,2);if(window.claude&&!S.es)setTimeout(()=>{if(mode==='home'&&$('pop').hidden)proposeE()},3500)}

/* l’autorisation de la caméra peut recharger la page : on reprend la chasse */
try{const t=+sessionStorage.getItem('chasse');retient(0);if(t&&Date.now()-t<12e4){noAR=true;camErr='Allume la caméra';H={ph:'scan'};reprise=true;chasse();reprise=false;noAR=true;$('ar').textContent='Allumer la caméra';scanUI()}}catch(e){}

/* nouvelle version en ligne : le jeu se met à jour tout seul, même lancé depuis l’icône */
if(window.VERS){let oc=0;const neuve=async()=>{if(oc||mode!=='home'||!$('pop').hidden||!$('sheet').hidden)return;oc=1;try{const r=await fetch('version.txt?'+Date.now(),{cache:'no-store'}),v=(await r.text()).trim();if(r.ok&&/^\w{6,12}$/.test(v)&&v!==VERS&&sessionStorage.getItem('maj')!==v){sessionStorage.setItem('maj',v);location.replace(location.pathname+'?v='+v)}}catch(e){}oc=0};setTimeout(neuve,1500);document.addEventListener('visibilitychange',()=>document.hidden||neuve());setInterval(neuve,12e4)}
