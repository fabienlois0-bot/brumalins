/* ================ la traque : le monstre est là, mais il se cache ================
   le téléphone vibre : plus tu te rapproches de la bête, plus ça vibre fort et vite */
let yeuxT=null;
/* deux yeux qui brillent dans l’ombre, juste avant de le débusquer */
function yeux(c){if(!yeuxT){const q=document.createElement('canvas');q.width=128;q.height=64;const x=q.getContext('2d');for(const X of[36,92]){const g=x.createRadialGradient(X,32,2,X,32,28);g.addColorStop(0,'#fff');g.addColorStop(.45,'#ffffffd0');g.addColorStop(1,'#fff0');x.fillStyle=g;x.beginPath();x.ellipse(X,32,25,19,X<64?.25:-.25,0,7);x.fill();x.fillStyle='#05030a';x.beginPath();x.ellipse(X,32,4.5,13,0,0,7);x.fill()}yeuxT=new THREE.CanvasTexture(q)}const s=new THREE.Sprite(new THREE.SpriteMaterial({map:yeuxT,color:new THREE.Color(c).convertSRGBToLinear(),transparent:true,depthTest:false,depthWrite:false,toneMapped:false,opacity:0}));s.renderOrder=6;return s}
const dirV=(y,p)=>V(-Math.sin(y)*Math.cos(p),Math.sin(p),-Math.cos(y)*Math.cos(p)),matC=()=>({herbe:'#8ad04a',feuille:'#8ad04a',eau:'#8ae0ff',neige:'#ffffff',sable:'#f0d088'})[ma]||'#d8ccb8';
function dirDoigt(u,v){return V(u*2-1,1-v*2,.5).unproject(cam).sub(cam.position).normalize()}
/* il choisit sa cachette autour de ce que tu filmes ; les rares se cachent plus loin */
function cacher(n){const f=V(0,0,0);cam.getWorldDirection(f);const y=Math.atan2(-f.x,-f.z),p=Math.asin(clamp(f.y,-1,1)),deb=S.mon.length<2&&!cible;H.ph='cache';H.t=0;H.tk=cible?[cible.k,true]:tirage(habitant());const h=H,r=SP[H.tk[0]].r;CR.prep(H.tk[0]).then(()=>h.pr=1);
 H.dg=ar&&!gy;H.te=deb?1e9:30+r*2;H.ten=0;H.be=.4;H.cc=0;H.jo=0;const s=R()<.5?-1:1,a=(deb?.3:.42+r*.05+R()*.3)*s,b=(R()-.55)*.36;
 if(H.dg){do H.cu=[.16+R()*.68,.24+R()*.42];while(!deb&&Math.hypot(H.cu[0]-.5,H.cu[1]-.45)<.17);H.tp=null}else H.cd=dirV(y+a,clamp(p+b,-1,.42));
 H.ye=yeux(r>3?RC[r]:EL[SP[H.tk[0]].e].c);sc.add(H.ye);(H.w=H.w||[]).push(H.ye);$('vise').hidden=true;$('priv').hidden=true;$('lieu').hidden=true;expUI();$('tac').hidden=false;$('tac').style.setProperty('--k',0);
 say(H.dg?'Il se cache ! Glisse ton doigt : plus ça vibre, plus il est près':TACT.IOS?'Il se cache ! Garde un doigt sur l’écran et cherche : plus ça vibre, plus il est près':'Il se cache ! Cherche-le : plus ça vibre, plus il est près');buzz([20,60,20]);jingle([330,415])}
const finTraque=()=>{$('tac').hidden=true;for(const i of['vid','pho'])$(i).style.transform=''};
function traque(dt,t){H.t+=dt;$('arc').setAttribute('stroke-dasharray','0 400');let c=0;if(H.dg){H.cd=dirDoigt(...H.cu);if(H.tp)c=1-clamp((Math.hypot(H.tp[0]/innerWidth-H.cu[0],(H.tp[1]/innerHeight-H.cu[1])*innerHeight/innerWidth)-.055)/.8,0,1)}else{const f=V(0,0,0);cam.getWorldDirection(f);c=1-clamp((f.angleTo(H.cd)-.09)/.85,0,1)}
 H.cc+=(c-H.cc)*Math.min(1,dt*12);c=H.cc;const X=$('tac');
 /* un battement : vibration, choc de l’image, coup sourd ; de plus en plus serré */
 H.be-=dt;if(H.be<0&&(!H.dg||H.tp)){H.be=.06+1.05*Math.pow(1-c,1.5);TACT.coup(c);H.jo=1;tone(62+c*46,.11,'sine',40,.05+c*.2);const p=X.children[H.oi=((H.oi||0)+1)%3];p.style.animation='none';void p.offsetWidth;p.style.animation=''}
 H.jo=Math.max(0,H.jo-dt*9);X.style.setProperty('--k',c.toFixed(2));if(!calm){const q=H.jo*c*c*7,dx=(R()-.5)*q,dy=(R()-.5)*q,s=ar?'translate('+dx.toFixed(1)+'px,'+dy.toFixed(1)+'px)':'';if(ar)for(const i of['vid','pho'])$(i).style.transform=s;else{cam.rotation.z=dx*.004;cam.updateMatrixWorld()}X.lastElementChild.style.transform='translate('+(dx*2).toFixed(1)+'px,'+(dy*2).toFixed(1)+'px) rotate('+(dx*3).toFixed(1)+'deg)'}
 const y=H.ye,v=clamp((c-.8)/.14,0,1),cl=Math.sin(t*1.7)>.93?.06:1;y.position.copy(cam.position).addScaledVector(H.cd,5);y.material.opacity=v*.95;y.scale.set(.6,.3*cl,1);if(v>.2&&R()<dt*9)burst(y.position.clone().add(V((R()-.5)*.6,(R()-.5)*.4,0)),matC(),1,.7,.13);
 if(H.t>4&&H.t-dt<=4&&(!H.dg||H.tp))say('');if(H.t>H.te-7&&H.t-dt<=H.te-7)say('Vite, il va filer !');
 if(c>.955){H.ten+=dt;if(H.ten>.55&&H.pr){const d=H.cd.clone(),u=H.cu;sc.remove(y);y.material.dispose();H.w=[];finTraque();tone(300,.25,'sine',900);buzz([20,30,60]);trouveD=H.dg?{d,u}:null;rencontre(H.tk);expUI();if(EXP)EXP.g.visible=false;return}}else H.ten=Math.max(0,H.ten-dt*2);
 if(H.t>H.te){sc.remove(y);y.material.dispose();finTraque();vider();tone(300,.4,'sine',110);H={ph:'scan',t:0,nx:1.4,vt:{},ch:0};if(ar){H.sg0=cadre(8,.8);H.t0=0;if(FILM)$('vid').play().catch(()=>{})}scanUI();if(EXP)EXP.it=null;say('Trop tard, il a filé !')}}
let trouveD=null;
/* rien ici, mais des traces mènent ailleurs dans le même coin */
const piste=()=>{if(!su||!SUJ[su])return'';const l=Object.keys(SUJ).filter(s=>s!==su&&SUJ[s][2]===SUJ[su][2]&&LOGIS[s].length&&!visites().k.includes(s)&&CR.hs(hK(s+'.0'+Math.floor(Date.now()/VIDE)),3,1)<.55);return l.length?SUJ[l[Math.floor(R()*l.length)]][0].split(',')[0]:''};
{const X=$('tac');TACT.surface(X);let p=null;const f=e=>{if(!H||H.ph!=='cache')return;e.preventDefault();if(H.dg)H.tp=[e.clientX,e.clientY];else if(!ar&&p){const x=e.clientX-p[0],y=e.clientY-p[1];yaw+=x*.0055;pit=clamp(pit+y*.004,-.7,.8)}p=[e.clientX,e.clientY]};X.addEventListener('pointerdown',e=>{wake();p=null;f(e)});X.addEventListener('pointermove',e=>{if(p)f(e)});for(const n of['pointerup','pointercancel'])X.addEventListener(n,()=>{p=null;if(H&&H.dg)H.tp=null})}
