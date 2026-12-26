/* ================ le rythme de la chasse : arrêts sur image, gestes, un mot discret ================ */
const FO={off:0,gel:0,len:0,mode:0};
/* un arrêt sur image, puis un court ralenti : le coup se sent dans les doigts */
function tempsF(dt){let d=dt;if(FO.gel>0){FO.gel-=dt;d=dt*.03}else if(FO.len>0){FO.len-=dt;d=dt*.45}FO.off+=dt-d;return d}
const gele=(g,l=0)=>{if(calm)return;FO.gel=Math.max(FO.gel,g);FO.len=Math.max(FO.len,l)};
const ecr=v=>{const q=v.clone().project(cam);return[(q.x+1)/2*LGE,(1-q.y)/2*HTE,q.z<1]};
/* un seul petit mot à la fois, net, qui s’efface tout seul */
let noT=0;function note(t,c){const b=$('note');if(!b)return;clearTimeout(noT);b.hidden=!t;if(!t)return;b.textContent=t;b.style.setProperty('--c',c||'#fff');b.style.animation='none';void b.offsetWidth;b.style.animation='';noT=setTimeout(()=>b.hidden=true,1250)}
/* sa voix, sans texte */
function parle(q,o={}){if(!H||!H.kk||o.son===0)return;SON.voix(H.kk,o.v||PERSO[persoK(H.kk)].v,{pos:mon&&mon.visible?mon.position:null,v:o.carte?.45:.7,sourd:o.carte?900:0,at:o.at||0});H.ln=6+R()*5}
const gesteF=(n,v)=>CR.geste(mon,n,v);
/* une rencontre commence */
function folieDeb(){FO.off=0;FO.gel=FO.len=0;H.prs=persoK(H.kk);H.rec=1;H.ln=99;H.cf=novice()?6:3+R()*3}
function folieEntre(){setTimeout(()=>{if(H&&H.kk&&H.ph!=='flee')parle('i')},120)}
function folieCatch(){H.ln=2.6+R()*2}
/* à chaque image : son caractère se voit dans ses gestes */
function folieF(raw,dt){if(!H||H.ph!=='catch'||H.st!=='pret'||H.plo||!mon)return;if((H.cf-=dt)<0){H.cf=5+R()*5;if(!mon.userData.ge)gesteF(PERSO[H.prs].g)}if((H.ln-=dt)<0)parle('n')}
function folieTouche(n){say('');gele([.05,.06,.08,.11][n],n>1?.12:0);note(['','Bien','Super','Parfait'][n],['','#fff','#ffe08a','#ffd23a'][n]);if(H.v0.e)H.bn*=1.05}
function folieRate(m){note(m)}
function folieDans(i){if(i<2)parle('c',{carte:1})}
function folieLibre(){if(H.ok3>1)note('Presque')}
function folieGagne(){S.sr=(S.sr||0)+1;H.rec=(H.rec||1)*(1+Math.min(1,(S.sr-1)*.1));gele(.06,.15);save()}
function folieFuit(){S.sr=0;parle('f');save()}
const folieCap=()=>folieFin();
function folieFin(){FO.mode=0;FO.gel=FO.len=FO.off=0;note('')}
/* on le touche : il répond */
{let a=null;const on=()=>mode==='hunt'&&H&&H.ph==='catch'&&H.st==='pret'&&mon;
cv.addEventListener('pointerdown',e=>{a=on()&&e.isPrimary?[e.clientX,e.clientY,e.timeStamp,0]:null});
cv.addEventListener('pointermove',e=>{if(a&&e.isPrimary)a[3]=Math.max(a[3],Math.hypot(e.clientX-a[0],e.clientY-a[1]))});
cv.addEventListener('pointerup',e=>{const q=a;a=null;if(!q||!e.isPrimary||!on()||q[3]>14||e.timeStamp-q[2]>450||H.plo||mon.userData.ge)return;const C=ecr(centre()),b=ecr(centre().addScaledVector(camU(),H.hh*.5));if(Math.hypot(e.clientX-C[0],e.clientY-C[1])>Math.max(58,Math.hypot(b[0]-C[0],b[1]-C[1])*1.25))return;H.boop=(H.boop||0)+1;buzz(10);gesteF(H.boop%3?'recul':PERSO[H.prs].g);if(H.boop%2)parle('n')})}
/* dans les enclos, de temps en temps, l’un d’eux donne de la voix */
const teteV=(b,E)=>()=>{if(mode!=='home'||!city||!b.s)return null;const e=ecr(PV(E,b.x,(b.y||0)+(b.ht||1.1)*1.04,b.z));return e[2]&&e[0]>-30&&e[0]<LGE+30&&e[1]>60&&e[1]<HTE?[e[0],e[1],86]:null};
function bulleV(b,E,q='n',o={}){if(!teteV(b,E)())return false;if(o.son)SON.voix(b.m.k,PERSO[persoK(b.m.k)].v,{v:.35,st:stage(b.m.l)});return true}
let caT=6;function causeV(dt){if(!VIS&&zoom<.55)return;caT-=dt;if(caT>0||!$('pop').hidden||!$('sheet').hidden)return;caT=8+R()*8;const L=[];for(const e of ENC)for(const b of e.l)if(b.g&&!b.dodo&&!b.tomb&&teteV(b,e)())L.push([b,e]);if(!L.length)return;const[b,e]=L[Math.floor(R()*L.length)];if(bulleV(b,e,'n',{son:1})&&!b.g.userData.ge)gst(b,PERSO[persoK(b.m.k)].g)}
