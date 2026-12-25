missionInit();home();requestAnimationFrame(frame);
if(isNew())pop(1,'','Ton île t’attend !','Suis la main blanche',[['C’est parti',()=>{save();maj();aller(0,2.5,.44,2.6)}]]);else{if(cadPret())aller(HUB[0],HUB[1],.7,2.6);else aller(0,2.5,.44,2);if(window.claude&&!S.es)setTimeout(()=>{if(mode==='home'&&$('pop').hidden)proposeE()},3500)}

/* l’autorisation de la caméra peut recharger la page : on reprend la chasse */
try{const t=+sessionStorage.getItem('chasse');retient(0);if(t&&Date.now()-t<12e4){noAR=true;camErr='Allume la caméra';H={ph:'scan'};reprise=true;chasse();reprise=false;noAR=true;$('ar').textContent='Allumer la caméra';scanUI()}}catch(e){}
