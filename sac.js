/* ================ le sac : un objet en main, on vise, on lâche. La carte touche le monstre là où il est ================ */
/* cartes : 0 vierge, 1 argent, 2 or, puis nuit, plume et maître */
GLO.push(['Carte de nuit','#8d88ff',1.2],['Carte plume','#6fe0b8',1.5],['Carte maître','#ffd9f4',99]);
const GLN=[1,1,1,6,9,20],multG=q=>q===3?(night()?3:1.2):q===4?(H&&(H.sur||H.ap)?3:1.5):GLO[q][2];
/* outils : [nom, niveau, geste, prix] — t : on le lance, m : on s’en sert dans la main */
const OBC=[['Encens',3,'t',120],['Filet',5,'t',90],['Fumigène',8,'t',110],['Grelot',11,'m',100],['Toupie',14,'t',140]];
const OBM=[
 g=>{g.add(obj(GE.cyl,mt('#d8a24a'),[0,.13,0],[.34,.2,.34]),obj(GE.tor,mt('#f0c878'),[0,.24,0],[.33,.33,.8],[1.571,0,0]),obj(GE.cyl,mm('#6a4a3a'),[0,.24,0],[.29,.03,.29]));for(const[a,h]of[[-.22,.8],[.04,.95],[.26,.74]])g.add(obj(GE.cyl,mm('#8a4a6a'),[a*.8,.24+h*.42,a*.2],[.022,h,.022],[0,0,-a*.5]),obj(GE.ball,gl('#ff8a3a',1.4),[a*.8+a*h*.24,.24+h*.88,a*.2],.045))},
 g=>{const c=mm('#f2e2bc'),r=mt('#8f9ab0');for(let i=0;i<5;i++){const y=(i-2)*.17,w=Math.sqrt(Math.max(.02,.2-y*y));g.add(obj(GE.tor,c,[0,.5+y,0],[w,w,.42],[1.571,0,0]))}for(let i=0;i<4;i++)g.add(obj(GE.tor,c,[0,.5,0],[.445,.445,.42],[0,i*.785,0]));for(let i=0;i<6;i++){const a=i*1.047;g.add(obj(GE.ball,r,[Math.sin(a)*.4,.24,Math.cos(a)*.4],.08))}},
 g=>{g.add(obj(GE.cyl,mm('#3f4a5c',{roughness:.45}),[0,.38,0],[.2,.56,.2]),obj(GE.cyl,mm('#dfe7f2'),[0,.42,0],[.206,.16,.206]),obj(GE.cyl,mt('#aab4c6'),[0,.71,0],[.12,.12,.12]),obj(GE.tor,mt('#e2e8f2'),[.2,.76,0],[.085,.085,.8]),obj(GE.box,mt('#aab4c6'),[-.13,.68,0],[.05,.32,.1],[0,0,.14]))},
 g=>{const o=mt('#f2c04a');g.add(obj(GE.ball,o,[0,.42,0],.34),obj(GE.tor,mt('#ffe29a'),[0,.42,0],[.34,.34,.7],[1.571,0,0]),obj(GE.ball,mm('#3a2410'),[0,.16,.21],[.07,.06,.05]),obj(GE.box,mm('#3a2410'),[0,.13,.13],[.035,.03,.28]),obj(GE.tor,o,[0,.8,0],[.09,.09,1]));for(const q of[-1,1])g.add(obj(GE.tor,mm('#d8323f'),[q*.15,.9,0],[.15,.1,.9],[0,0,q*.3]),obj(GE.box,mm('#d8323f'),[q*.12,.7,.05],[.07,.28,.03],[0,0,q*.35]))},
 g=>{g.add(obj(GE.cone,mm('#e8443a',{roughness:.35}),[0,.24,0],[.36,.42,.36],[3.1416,0,0]),obj(GE.cyl,mm('#ffd23a',{roughness:.35}),[0,.48,0],[.38,.09,.38]),obj(GE.cyl,mm('#3f8fe0',{roughness:.35}),[0,.56,0],[.3,.08,.3]),obj(GE.cyl,mm('#f4e6cc'),[0,.72,0],[.045,.3,.045]),obj(GE.ball,mm('#e8443a'),[0,.88,0],.08),obj(GE.cyl,mt('#c8d0dc'),[0,.03,0],[.03,.09,.03]))}];
const obG=i=>{const g=new THREE.Group(),q=new THREE.Group(),an=anims.length;OBM[i](g);anims.length=an;const b=new THREE.Box3().setFromObject(g),s=b.getSize(V(0,0,0)),c=b.getCenter(V(0,0,0));g.position.set(-c.x,-c.y,-c.z);q.add(g);q.bas=s.y*.5;q.traverse(o=>{if(o.isMesh)o.castShadow=false});return q};
function vueOb(i){const id='sc'+i;if(th[id])return th[id];const g=new THREE.Group(),an=anims.length;OBM[i](g);anims.length=an;g.rotation.y=.4;return th[id]=photoB(g,200,h=>{h.updateMatrixWorld(true);const b=new THREE.Box3();h.traverse(o=>{if(o.isMesh)b.expandByObject(o)});const s=b.getSize(V(0,0,0)),c=b.getCenter(V(0,0,0)),r=Math.max(s.y*.56,s.x*.56)*1.1,D=r/Math.tan(tc.fov*.00873);visB(0,c.y+D*.28,D*.96,0,c.y,0,.3)})}
const DOI={},dosI=q=>DOI[q]=DOI[q]||dosC(q).image.toDataURL();
/* ---------- ce qu’on possède ; l’objet en main s’appelle c0 (carte), f2 (fruit), o1 (outil) ---------- */
function sacS(){while(S.gl.length<GLO.length)S.gl.push(0);if(!S.ob){const n=niv();S.ob=OBC.map(o=>n>=o[1]?3:0);if(n>=GLN[3])S.gl[3]+=3;if(n>=GLN[4])S.gl[4]+=3;if(n>=GLN[5])S.gl[5]+=1}while(S.ob.length<OBC.length)S.ob.push(0);return S}
const nbS=id=>{const i=+id.slice(1);return id[0]==='c'?S.gl[i]:id[0]==='f'?i?S.fr[i]||0:99:S.ob[i]},imS=id=>{const i=+id.slice(1);return id[0]==='c'?dosI(i):id[0]==='f'?FRI[i]:vueOb(i)},nomS=id=>{const i=+id.slice(1);return id[0]==='c'?GLO[i][0]:id[0]==='f'?FR[i][0]:OBC[i][0]};
/* l’objet donné à chaque niveau */
function sacNiv(n){sacS();GLN.forEach((v,q)=>{if(q>2&&v===n)S.gl[q]+=q===5?1:3});if(n>20&&n%10===0)S.gl[5]++;OBC.forEach((o,i)=>{if(o[1]===n)S.ob[i]+=3});if(n>PGN[0]&&PGN.includes(n))S.ob[5]++}
const sacOuvre=n=>[...GLN.map((v,q)=>q>2&&v===n?GLO[q][0].toLowerCase():0),...OBC.map(o=>o[1]===n?o[0].toLowerCase():0),n>20&&n%10===0?'carte maître':0].filter(Boolean);
function sacUI(){sacS();if(!S.mn||!nbS(S.mn))S.mn=S.gl[0]?'c0':'c'+Math.max(0,S.gl.findIndex(Boolean));const b=$('pvF'),n=nbS(S.mn);b.innerHTML='<img alt="" class="'+S.mn[0]+'" src="'+imS(S.mn)+'">'+(S.mn==='f0'?'':'<b>'+n+'</b>');b.setAttribute('aria-label','Lancer : '+nomS(S.mn));b.classList.toggle('vide',!n);fermeS()}
function fermeS(){$('pvS').hidden=true;$('pov').classList.remove('sac')}
function ouvreS(){sacS();const L=[[],[],[]];for(let i=0;i<GLO.length;i++)if(S.gl[i]||!i)L[0].push('c'+i);FR.forEach((f,i)=>{if(!i||S.fr[i])L[1].push('f'+i)});OBC.forEach((o,i)=>{if(S.ob[i])L[2].push('o'+i)});
 const b=$('pvS');b.innerHTML=L.filter(l=>l.length).map(l=>'<div>'+l.map(id=>'<button data-s="'+id+'" class="'+(id===S.mn?'on ':'')+(nbS(id)?'':'no')+'" aria-label="'+nomS(id)+'"><img alt="" class="'+id[0]+'" src="'+imS(id)+'">'+(id==='f0'?'':'<b>'+nbS(id)+'</b>')+'</button>').join('')+'</div>').join('');b.hidden=false;$('pov').classList.add('sac');SON.ui('page');
 b.querySelectorAll('button').forEach(e=>e.onclick=()=>{if(!nbS(e.dataset.s)){SON.ui('refus');return}S.mn=e.dataset.s;save();SON.ui('tac');buzz(10);sacUI();const n=$('pvN');n.textContent=nomS(S.mn);n.hidden=false;n.classList.remove('on');void n.offsetWidth;n.classList.add('on');clearTimeout(ouvreS.t);ouvreS.t=setTimeout(()=>n.hidden=true,1300)});const o=b.querySelector('.on');if(o)b.scrollLeft=o.offsetLeft-b.clientWidth/2+o.offsetWidth/2}
/* ---------- ce qu’il perçoit : on l’approche de dos, dans l’herbe, sans courir ---------- */
const angP=a=>Math.atan2(Math.sin(a),Math.cos(a)),occD=e=>/mange|dodo|net|danse/.test(e.st)||e.fum>0;
function sensP(e,d,X,Z,dt,he){if(e.ga>0)e.ga-=dt;else if((e.al||0)>=1&&!occD(e)&&!e.ev&&d<11&&!novice()&&(e.gd=(e.gd??1+R()*2)-dt)<0){const r=SP[e.k].r;e.ga=.7+r*.05;e.gd=2.3+R()*2.6+(r<2?1.6:0);e.sa=.001;SON.voix(e.k,'colere',{v:.45,pos:V(X*UC,e.mc||.5,Z*UC)})}const P=POV,av=Math.abs(angP(Math.atan2(-X,-Z)-e.cap)),o=occD(e)||e.st==='cache',por=(he?3.4:8)+SP[e.k].r*.35,voit=!o&&d<por&&av<1.1&&vueP(e.x,e.z),ouit=!o&&(P.v>3.1&&d<5.5&&!he||d<1);
 e.al=clamp((e.al||0)+dt*(voit||ouit?Math.max(.25,1.15-d/por)*(voit&&ouit?1.6:1):-.3),0,novice()?.9:1);if(e.al>=1&&!e.sait){e.sait=1;reagitP(e,X,Z)}if(e.al<.25)e.sait=0}
/* repéré ! le peureux file, le curieux s’approche, les autres te fixent */
function reagitP(e,X,Z){const p=V(X*UC,e.mc||.5,Z*UC);e.sa=.001;SON.voix(e.k,e.hu==='peur'?'peur':'salut',{pos:p,v:.6});if(e.hu==='peur'){e.st='fuit';e.t=1.7;e.a=Math.atan2(X,Z)+(R()-.5)*.9}else{e.st='face';e.t=e.hu==='vient'?7+R()*4:2.6+R()*2}}
/* il jaillit des herbes quand on marche dessus */
function surgitP(e,X,Z){const p=V(X*UC,.4,Z*UC);e.st='face';e.t=3;e.al=1;e.sait=1;e.sa=.001;VFX.e('feuille',16,p,3.4,['#6fc24a','#a8e070','#3f8a34'],{cone:1,g:6,vie:.9,t:[.16,.1],sp:8});SON.touche('feuille',.7,{pos:p});SON.voix(e.k,'salut',{pos:p,v:.8});buzz([24,30,40]);if(e.hu==='peur'&&!novice()){e.st='fuit';e.t=1.6;e.a=Math.atan2(X,Z)}}
/* ce qui multiplie la chance : la surprise, la faim, le filet, la distance */
function bonusD(e){let b=1;if((e.al||0)<1||occD(e))b*=1.7;if(e.st==='mange')b*=fav(e.k)===e.fb?1.7:1.35;if(e.st==='net')b*=1.7;if(e.st==='danse')b*=1.3;if(e.d>6)b*=1.15;return b}
const chanceD=(e,q)=>{if(novice()||q===5)return 1;const h=H.sur;H.sur=(e.al||0)<1||occD(e);const m=multG(q);H.sur=h;return Math.min(.97,1-Math.pow(1-CP[SP[e.k].r]*.74/(1+.06*(e.nv-1)),m*bonusD(e)))};
/* ---------- viser ---------- */
const mcP=e=>V((e.x-POV.x)*UC,(e.mc||.5)+(e.sautB||0),(e.z-POV.z)*UC);
function cibleP(){const P=POV,f=cam.getWorldDirection(V(0,0,0));let b=null,bs=9;for(const e of P.L){if(!e.g||e.ev||!(e.d<13)||e.st==='cache'&&e.d>3.4)continue;const v=mcP(e).sub(cam.position),l=v.length(),a=f.angleTo(v.divideScalar(l)),m=(e===P.lo?.44:.32)+.35/l;if(a<m&&a+l*.012<bs&&vueP(e.x,e.z,e)){bs=a+l*.012;b=e}}return b}
let ARC=null;function arcP(a,b,T,on){if(!ARC){if(!on)return;ARC=new THREE.InstancedMesh(new THREE.SphereGeometry(1,8,6),new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.9,toneMapped:false,fog:false}),15);ARC.frustumCulled=false;ARC.renderOrder=5}if(!on){if(ARC.parent)sc.remove(ARC);return}if(!ARC.parent)sc.add(ARC);const M=new THREE.Matrix4(),o=(performance.now()/420)%1;for(let i=0;i<15;i++){const u=(i+o)/15,p=balP(a,b,T,u*T),s=(.018+.03*u)*Math.min(1,u*5)*Math.min(1,(1-u)*6);M.makeScale(s,s,s);M.setPosition(p);ARC.setMatrixAt(i,M)}ARC.instanceMatrix.needsUpdate=true}
/* une cloche tendue, de la main jusqu’à lui */
const balP=(a,b,T,t)=>{const u=t/T;return a.clone().lerp(b,u).add(V(0,.5*11*t*(T-t),0))},dureeP=l=>clamp(l/15,.26,.85);
/* le point visé : lui, là où il sera ; sinon le sol devant toi */
function butV(a,e){if(e){const b=mcP(e),T=dureeP(b.distanceTo(a));if(e.v>.05)b.add(V(Math.sin(e.cap),0,Math.cos(e.cap)).multiplyScalar(e.v*UC*T*.9));return[b,T]}const f=cam.getWorldDirection(V(0,0,0));let l=f.y<-.03?-(P_oeil()-.05)/f.y:14;l=clamp(l,2,14);const b=cam.position.clone().addScaledVector(f,l);if(l>=14||b.y>1.2)b.y=.05;return[b,dureeP(l)*1.15]}
const mainV=(x=0)=>V(.13+x,-.33,-.9).applyQuaternion(cam.quaternion).add(cam.position);
/* l’anneau respire : lâcher quand il est petit vaut bien plus */
const anneauD=t=>.6+.4*Math.cos(t*3.5),NOTD=q=>q<.38?['Parfait',1.9]:q<.62?['Super',1.45]:q<.8?['Bien',1.15]:['',1];
function cercleD(e,t){const L=$('pvL');L.hidden=!e;if(!e)return;const p=mcP(e),w=p.clone().project(cam),q=S.mn[0]==='c'?chanceD(e,+S.mn.slice(1)):.99,s=clamp((e.hh||1)*HTE/(2*Math.tan(cam.fov*Math.PI/360)*p.distanceTo(cam.position))*1.25,54,300)/100,g=e.ga>0;L.style.transform='translate('+((w.x+1)/2*LGE).toFixed(1)+'px,'+((1-w.y)/2*HTE).toFixed(1)+'px) scale('+(s*(g?1.12:1)).toFixed(3)+')';L.style.setProperty('--c',g?'#ff2d46':q>.5?'#74f58a':q>.25?'#ffe066':q>.12?'#ffab4a':'#ff6a5a');L.style.setProperty('--a',(occD(e)?0:e.al||0).toFixed(3));L.style.setProperty('--q',g?1:anneauD(t).toFixed(3));L.classList.toggle('ga',g)}
/* on tient l’objet : il suit le doigt, la vue se cale sur le monstre */
function mireF(dt,t){const P=POV,v=P.vi;if(P.vo){cercleD(P.vo.id[0]==='c'&&!P.vo.ra&&P.L.includes(P.vo.e)?P.vo.e:null,t);if(P.mg0){sc.remove(P.mg0);P.mg0=null;P.mi0=''}$('pov').classList.toggle('vis',!P.vo.ra);return}
 P.lo=cibleP();const e=P.lo;if(!v){$('pov').classList.remove('vis');$('pvL').hidden=true;if(P.mg0){sc.remove(P.mg0);P.mg0=null;P.mi0=''}return}
 v.t+=dt;if(!v.ok){if(v.t<.07&&!v.b)return;v.ok=1;$('pov').classList.add('vis');SON.ui('prend');TACT.coup(.2)}
 if(e){const c=mcP(e),X=c.x,Z=c.z,k=Math.min(1,dt*5);yaw+=angP(Math.atan2(-X,-Z)-yaw)*k;pit+=(clamp(Math.atan2(c.y-cam.position.y,Math.hypot(X,Z)),-.8,.6)-pit)*k}
 if(e!==v.lo){v.lo=e;if(e){SON.ui('onglet');TACT.coup(.35)}}
 if(P.mi0!==S.mn){if(P.mg0)sc.remove(P.mg0);P.mi0=S.mn;P.mg0=objetV(S.mn);sc.add(P.mg0);v.s=0}v.s=Math.min(1,(v.s||0)+dt*7);
 const g=P.mg0,d=V(v.x/LGE*2-1,1-(v.y-26)/HTE*2,.5).unproject(cam).sub(cam.position).normalize(),m=cam.position.clone().addScaledVector(d,.92/Math.max(.4,d.dot(cam.getWorldDirection(V(0,0,0)))));if(!v.p)v.p=m.clone().addScaledVector(camU(),-.25);v.p.lerp(m,Math.min(1,dt*22));g.position.copy(v.p);
 v.ro=(v.ro||0)+((v.ef||0)*16-(v.ro||0))*Math.min(1,dt*6);v.an=(v.an||0)+v.ro*dt;if(S.mn[0]==='c'){g.scale.setScalar(.075+.045*v.s);poseC(g,-.35,.2+Math.sin(t*1.9)*.08,-.1+v.an)}else{g.scale.setScalar(.105);g.quaternion.copy(cam.quaternion);g.rotateY(t*.9)}
 cercleD(e,t)}
/* la hauteur du sol : zéro dans le monde, le vrai relief dans ta pièce */
const solD=(x,z)=>POV&&POV.pc?pcSol(x*UC,z*UC):0,P_oeil=()=>POV&&POV.pc?1.6-pcSol(0,0):1.55;
/* ---------- lancer ---------- */
const objetV=id=>{const i=+id.slice(1);if(id[0]==='c')return globe(i);if(id[0]==='f'){const g=fruitG(i);g.traverse(o=>{if(o.isMesh)o.castShadow=false});return g}return obG(i)};
/* le geste décide de tout : sa vitesse donne la distance, son angle donne la direction, une boucle du doigt donne l’effet */
const porteeD=v=>1.6+5.5*Math.pow(v/2.4,1.3),TOLD=[0,.4,.35,.31,.27,.24,.21];
function jetteD(G){const P=POV,id=S.mn,i=+id.slice(1);if(!P||P.vo||!H||H.ph!=='pov')return;if(!nbS(id)){SON.ui('refus');buzz([15,30,15]);ouvreS();return}
 if(id==='o3'){S.ob[3]--;save();sacUI();return grelotP()}
 if(!G)return;const no=novice(),e=P.lo=cibleP(),a=G.p||mainV(),g=objetV(id);let y=yaw-clamp(G.an,-1.1,1.1)*.8,l=clamp(porteeD(G.v),1.4,20),h=.06;
 if(e){const c=mcP(e),D=Math.hypot(c.x,c.z),r=SP[e.k].r,dA=angP(Math.atan2(-c.x,-c.z)-y),aide=no?.85:id[0]==='c'?.3:.6;if(Math.abs(dA)<.7)y+=dA*aide;if(Math.abs(l-D)<D*(no?.8:id[0]==='c'?TOLD[r]:.5)){l=D+(l-D)*(no?0:.2);h=c.y}}
 if(!e){const q=ttVise(y,l);if(q){y=q.y;l=q.l;h=q.h}}
 if(P.pc&&h===.06)h=solD(P.x-Math.sin(y)*l/UC,P.z-Math.cos(y)*l/UC)+.06;let b=V(-Math.sin(y)*l,h,-Math.cos(y)*l);const T=dureeP(l)*1.08;
 if(id[0]==='c')S.gl[i]--;else if(id[0]==='o')S.ob[i]--;else if(i)S.fr[i]--;S.lan=(S.lan||0)+1;save();const m=S.mn;sacUI();if(m[0]!=='c'&&S.gl[0])S.mn='c0',sacUI();
 /* un fruit se pose juste devant lui */
 if(e&&(h>.1||P.pc)&&id[0]!=='c'&&id!=='o1')b=V(b.x*Math.max(.4,(l-.9*UC)/l),P.pc?(e.y0||0)+.1:.1,b.z*Math.max(.4,(l-.9*UC)/l));
 if(P.mg0){sc.remove(P.mg0);P.mg0=null;P.mi0=''}sc.add(g);const q=x=>[P.x+x.x/UC,x.y,P.z+x.z/UC];P.vo={id,i,g,a:q(a),b:q(b),T,t:0,e,ef:no?0:G.ef||0,cy:y,sol:h<.1};
 /* il t’a vu : il peut sauter de côté */
 if(e&&id[0]==='c'&&!no&&(e.al||0)>=1&&!occD(e)&&R()<.14+SP[e.k].r*.06+(e.hu==='peur'?.14:0))P.vo.dod=T*.5;
 SON.carte.lance(.5+Math.min(1,G.v/4),P.vo.ef,G.an);buzz(14);$('pvA').hidden=true}
/* il se défend : la carte est renvoyée d’un coup */
function repousseD(e,v,p){v.ra=1;v.p=[POV.x+p.x/UC,p.y,POV.z+p.z/UC];const l=Math.hypot(p.x,p.z)||1;v.v=[-p.x/l*4.2+(R()-.5)*2,3.4,-p.z/l*4.2+(R()-.5)*2];e.sa=.001;VFX.onde(p,'#ff5a6a',2.2,{vie:.35});VFX.e('trait',12,p,5,['#ffffff','#ff8a7a'],{fr:3,vie:.28,t:[.07,.012]});SON.touche('metal',.8,{pos:p});SON.voix(e.k,'colere',{pos:p,v:.7});buzz([40,20,20]);note('Repoussé','#ff8a7a')}
function volD(dt,t){const P=POV,v=P.vo;if(!v)return;const g=v.g,q=w=>V((w[0]-P.x)*UC,w[1],(w[2]-P.z)*UC);
 if(!v.ra){v.t+=dt;const u=Math.min(1,v.t/v.T),p=balP(q(v.a),q(v.b),v.T,v.t);if(v.ef)p.add(V(Math.cos(v.cy),0,-Math.sin(v.cy)).multiplyScalar(v.ef*Math.sin(u*3.1416)*1.1));const X=P.x+p.x/UC,Z=P.z+p.z/UC;if(v.dod&&v.t>v.dod){v.dod=0;const e=v.e;if(P.L.includes(e)){e.esq=.34;e.eq=(R()<.5?-1:1);e.sa=.001;SON.ui('chut')}}
  g.position.copy(p);if(v.id[0]==='c'){g.scale.setScalar(.12+.1*u);poseC(g,-1.05+(v.ef?.5:0),0,-v.t*26*(v.ef||1));VFX.e('lueur',1,p,.05,GLO[v.i][1],{vie:.28,t:[.13,.02],a:.5})}else{g.scale.setScalar(v.id==='o1'?.24+u*.3:.24+u*.12);g.rotation.x+=dt*8;g.rotation.z+=dt*5}
  if(u>.12&&ttTape(v,p))return;/* il touche tout ce qu’il croise */
  if(u>.25)for(const e of P.L){if(!e.g||e.ev||e.st==='cache'&&e.d>3.4)continue;const c=mcP(e),h=(e.hh||1)*(novice()?.65:.42)+.16;if(Math.abs(p.y-c.y)<h+.1&&Math.hypot(p.x-c.x,p.z-c.z)<h){if(v.id[0]==='c'){if(e.ga>0&&!novice())return repousseD(e,v,p);const n=novice()?['',1]:NOTD(anneauD(t));e.rk=n[1]*(v.ef?1.25:1);e.rn=n[0]+(v.ef?n[0]?', effet':'Effet':'');P.vo=null;return saisitP(e,g,v.i)}if(v.id==='o1'){P.vo=null;sc.remove(g);return filetP(e)}break}}
  if((P.pc?pcMur(v,p):murP(Math.floor(X),Math.floor(Z))&&p.y<1.4)&&u>.12){v.ra=1;v.p=[X,p.y,Z];v.v=[(v.a[0]-X)*.5,1.2,(v.a[2]-Z)*.5];SON.touche('bois',.5,{pos:p})}else if(u>=1||p.y<solD(X,Z)+.06){v.ra=1;v.p=[X,Math.max(solD(X,Z)+.06,p.y),Z];const k=.55/v.T;v.v=[(v.b[0]-v.a[0])*k,p.y>.2?1:1.6,(v.b[2]-v.a[2])*k];if(v.e&&v.id[0]==='c'&&v.e.esq>0)note('Esquivé')}return}
 /* au sol : la carte attend d’être ramassée, le reste s’active */
 v.v[1]-=11*dt;for(let i=0;i<3;i++)v.p[i]+=v.v[i]*dt;const o={x:v.p[0],z:v.p[2]};pousseP(o,.12);const s0=solD(o.x,o.z);v.p[0]=o.x;v.p[2]=o.z;g.position.copy(q(v.p));if(v.id[0]==='c')poseC(g,-1.2,0,v.t+=dt*9);
 if(v.p[1]<s0+.08){v.p[1]=s0+.08;if(v.v[1]<-1.6&&!v.rb){v.rb=1;v.v=[v.v[0]*.4,-v.v[1]*.35,v.v[2]*.4];SON.touche('mou',.4,{pos:g.position});return}P.vo=null;sc.remove(g);poseV(v)}}
/* ce qui est posé dans le monde */
function poseV(v){const P=POV,[x,,z]=v.p,s0=solD(x,z),p=V((x-P.x)*UC,s0+.08,(z-P.z)*UC),ty=v.id[0];
 if(ty==='c')return perdP(v.i,x,z);
 if(ty==='f'){if(P.fr){P.g.remove(P.fr.g)}const g=fruitG(v.i);g.scale.setScalar(.34);g.traverse(o=>{if(o.isMesh)o.castShadow=false});P.g.add(g);P.fr={i:v.i,g,x,z,y:s0+.17,st:'pose',t:0};if(P.pc)pcFruit(P.fr);SON.touche('mou',.4,{pos:p});VFX.onde(p,FR[v.i][6],1.1,{sol:1,vie:.7});return}
 if(v.i===1)return perdP('o1',x,z);if(v.i===5)return pgPose3(x,z);const g=obG(v.i);g.scale.setScalar(v.i===4?.5:.42);g.position.set(x*UC,s0+g.bas*(v.i===4?.5:.42),z*UC);P.g.add(g);P.obs=P.obs||[];const o={ty:v.i,g,x,z,s0,t:[45,0,11,0,16][v.i]};P.obs.push(o);if(P.pc&&v.i===4)pcToupie(o);
 if(v.i===0){SON.frotte('vent',.5,.6,{pos:p});VFX.onde(p,'#ffb0d8',5,{sol:1,vie:1.2})}
 if(v.i===2){SON.frotte('vent',.9,.8,{pos:p});buzz(30);VFX.e('fumee',26,p,3.4,['#f2f4fa','#cfd6e6'],{r:.4,fr:2,vie:1.6,t:[.8,2.6],a:.7,add:.1,ch:0})}
 if(v.i===4){SON.ui('etoile');VFX.onde(p,'#ffd23a',3,{sol:1,vie:.8})}}
/* une carte manquée n’est pas perdue : on la ramasse en passant */
function perdP(q,x,z){const P=POV,s0=solD(x,z);P.per=P.per||[];if(P.per.length>7){const o=P.per.shift();P.g.remove(o.m)}let m;if(typeof q==='string'){m=obG(1);m.scale.setScalar(.36);m.position.set(x*UC,s0+.16,z*UC)}else{m=new THREE.Mesh(perdP.g=perdP.g||new THREE.PlaneGeometry(.42,.6),new THREE.MeshBasicMaterial({map:dosC(q),transparent:true,toneMapped:false,side:2}));m.rotation.set(-1.571,0,R()*6);m.position.set(x*UC,s0+.05,z*UC)}P.g.add(m);P.per.push({q,x,z,m,s0,t:0})}
function obsF(dt,t){const P=POV;pgF3(dt,t);pcPorteF(dt,t);ttF(dt,t);
 for(const o of P.per?[...P.per]:[]){o.t+=dt;const X=(o.x-P.x)*UC,Z=(o.z-P.z)*UC,d=Math.hypot(X,Z);if(R()<dt*2.4&&d<14)VFX.e('etincelle',1,V(X+(R()-.5)*.3,o.s0+.12+R()*.3,Z+(R()-.5)*.3),.25,['#ffffff',typeof o.q==='string'?'#ffe9b0':GLO[o.q][1]],{d:V(0,1,0),vie:.8,t:[.09,.01]});if(o.t>.4&&d<1.5||P.pc&&o.t>1.6||o.t>90){P.per.splice(P.per.indexOf(o),1);P.g.remove(o.m);if(o.t<=90){typeof o.q==='string'?S.ob[1]++:S.gl[o.q]++;save();SON.ui('piece');buzz(12);VFX.e('etincelle',7,V(X,o.s0+.3,Z),1.6,['#ffffff'],{cone:1,vie:.4,t:[.1,.02]});sacUI()}}}
 for(const o of P.obs?[...P.obs]:[]){o.t-=dt;const p=V((o.x-P.x)*UC,(o.s0||0)+.1,(o.z-P.z)*UC),r=(n,f)=>{for(let i=Math.floor(dt*n+R());i>0;i--)f()};
  if(o.ty===0)r(9,()=>VFX.e('fumee',1,p.clone().add(V((R()-.5)*.1,.4,(R()-.5)*.1)),.35,['#f4c8e4','#e8d8ff'],{d:V((R()-.5)*.4,1,(R()-.5)*.4),vie:2.2,t:[.12,.7],a:.32,add:.4,ch:0}));
  if(o.ty===2){r(26,()=>{const a=R()*6.28,q=Math.sqrt(R())*4.2;VFX.e('fumee',1,p.clone().add(V(Math.cos(a)*q,.3+R()*.9,Math.sin(a)*q)),.25,['#f2f4fa','#d8deea'],{vie:1.5,t:[1,2.4],a:.42*Math.min(1,o.t/2),add:.1,ch:0})});for(const e of P.L)if(Math.hypot(e.x-o.x,e.z-o.z)<3.6)e.fum=.3}
  if(o.ty===4){o.g.rotation.y+=dt*(8+o.t*1.6);o.g.rotation.z=Math.sin(t*5)*.09*(1+Math.max(0,3-o.t));if((o.s=(o.s||0)-dt)<0){o.s=.5;SON.touche('bois',.12,{pos:p})}r(8,()=>VFX.e('etoile',1,p.clone().add(V((R()-.5)*.5,.3,(R()-.5)*.5)),1.2,['#ffd23a','#ff7a6a','#7ac8ff'],{d:V((R()-.5),1.4,(R()-.5)),g:3,vie:.7,t:[.12,.02]}))}
  if(o.t<=0){P.obs.splice(P.obs.indexOf(o),1);P.g.remove(o.g);VFX.e('fumee',6,p,1,'#ffffff',{r:.2,fr:2,vie:.6,t:[.2,.6],a:.4,ch:0})}}
 for(const e of P.L){if(e.fum>0)e.fum-=dt;if(e.rev>0){e.rev-=dt;if(e.d<20&&R()<dt*13)VFX.e('lueur',1,V((e.x-P.x)*UC+(R()-.5)*.3,(e.y0||0)+.4+R()*3.4,(e.z-P.z)*UC+(R()-.5)*.3),.9,[PKC[SP[e.k].r],'#ffffff'],{d:V(0,1,0),vie:.9,t:[.34,.05],a:.75})}
  if(e.fil){e.fil.position.set(e.x*UC,e.y0||0,e.z*UC);e.fil.scale.set(e.hh*.75,e.hh*(1.05+Math.sin(t*22)*.03*(e.t>0?1:0)),e.hh*.75);if(e.st!=='net'){P.g.remove(e.fil);e.fil=null}}}}
const obP=ty=>POV.obs&&POV.obs.find(o=>o.ty===ty);
/* le filet : il se débat quelques secondes */
function filetP(e){const P=POV,c=mcP(e);e.st='net';e.t=7;if(e.m){e.m.st='net';e.m.t=0;e.m.cap=e.m.ry}e.al=0;e.sait=0;e.v=0;const g=e.fil=new THREE.Group(),m=mm('#f2e2bc');for(let i=0;i<5;i++){const a=i*.314;g.add(obj(GE.tor,m,[0,Math.sin(a)*.98,0],[Math.cos(a)*.9,Math.cos(a)*.9,.16],[1.571,0,0]))}for(let i=0;i<5;i++)g.add(obj(GE.tor,m,[0,.06,0],[.9,.94,.16],[0,i*.628,0]));for(let i=0;i<8;i++)g.add(obj(GE.ball,mt('#8f9ab0'),[Math.sin(i*.785)*.92,.05,Math.cos(i*.785)*.92],.07));g.traverse(o=>{if(o.isMesh)o.castShadow=false});P.g.add(g);SON.touche('tissu',.9,{pos:c});SON.voix(e.k,'peur',{pos:c,v:.8});buzz([30,20,30]);VFX.e('trait',10,c,3.6,['#f2e2bc','#ffffff'],{cone:1,fr:3,vie:.3,t:[.05,.012],st:.3});note('Coincé')}
/* le grelot : tous ceux qui se cachent se montrent */
function grelotP(){const P=POV,p=V(0,.1,0);let n=0;for(let i=0;i<3;i++)SON.touche('metal',.5-i*.12,{at:i*.16});SON.ui('etoile');buzz([14,40,14,40,14]);for(let i=0;i<3;i++)setTimeout(()=>{if(POV===P&&P.on)VFX.onde(p.clone(),'#ffe08a',16,{sol:1,vie:1.5})},i*240);for(const e of P.L)if(!e.ev){e.rev=16;n++;if(e.m){if(e.m.st==='cache')scVa(e.m)}else if(e.st==='cache'){e.st='erre';e.t=0;e.b=.3;e.sa=.001}}for(let i=0;i<3&&P.L.length<9;i++){const l=P.L.length;if(P.pc)break;naitP(1);if(P.L.length>l){const e=P.L[l];e.rev=16;e.st='erre';n++}}if(!n)note('Personne')}
/* ---------- touché : la capture se joue ici même, sans changer d’écran ---------- */
function saisitP(e,g,q){const P=POV;if(e.m)pcSaisit(e);const X=e.x-P.x,Z=e.z-P.z,D=Math.max(1.4,Math.hypot(X,Z)*UC),yA=Math.atan2(-X,-Z),b=bonusD(e),su0=(e.al||0)<1||occD(e),oc=occD(e),z=P.pc?null:casP(Math.floor(e.x),Math.floor(e.z))[0],cs=z?PX_.BIO[z.bi].g:P.pc.cs;
 if(z){[pl,ma]=PBI[z.bi];ob='';su=e.su}else[ma,ob,su,pl]=e.m.cx;vrai=true;P.L.splice(P.L.indexOf(e),1);if(e.fil){P.g.remove(e.fil);e.fil=null}P.vi=null;$('pvL').hidden=$('pvA').hidden=true;arcP(0,0,0,false);fermeS();
 const m0=e.g,u=m0.userData;P.g.remove(m0);sc.add(m0);m0.position.set(X*UC,0,Z*UC);u.sage=false;u.ten={};u.gt=99;const m=nouveau(e.k,e.nv);if(e.chr)m.g.t=3;
 const an=new THREE.Group(),ai=new THREE.Mesh(new THREE.BufferGeometry(),new THREE.MeshBasicMaterial());an.add(ai);an.visible=false;
 H={ph:'catch',st:'vol',s:0,t:0,lib:1,pov:1,e0:e,sur:su0,m,nv:e.nv,cos:e.nv>2+niv()*.6,k:e.k,kk:e.k,im:null,ms:e.s0,tf:e.s0/e.sb,ht:e.ht,mc:e.mc,hh:clamp(e.hh,.6,3.2),bo:false,chr:!!e.chr,cs,co:cs,D,sk:e.y0||0,pen:0,yA,y:yA,y1:0,dy:0,h:0,u:1,vis:1,pr0:0,mv:9,cy:1.55-(P.bs||0),dep:V(-Math.sin(yA),0,-Math.cos(yA)),q,gb:g,un:1,fb:1,ap:0,v0:{e:0,a:g.position.clone()},w:[an],an,ai};H.R=clamp(H.hh*.45,.42,.95);H.pt=clamp(H.hh/2.2,.35,1);
 mon=m0;P.cib=[e.x,e.z];P.cli=1;$('pov').hidden=true;$('msg').hidden=false;$('pvR').hidden=true;P.ra='';folieDeb();folieCatch();touche(0,su0?oc?.3:.5:.7);H.bn=b*(e.rk||1);H.dos=angP(e.cap-yA);note(e.rn?e.rn:e.st==='net'?'Coincé':e.st==='mange'?'Bien joué':su0?'Par surprise':'Touché',e.rk>1.8?'#ffd23a':su0?'#ffe08a':'#fff')}
/* la vue avance vers lui pendant que la carte l’aspire */
function vueLib(dt){devantC(H.gb,/chute|tient|clos/.test(H.st));const P=POV,m=!P.pc&&H.D>4.3&&/pris|chute|tient/.test(H.st)?(H.D-4.3)*Math.min(1,dt*3.6):0;if(m){const a=H.yA,s=V(Math.sin(a)*m,0,Math.cos(a)*m);H.D-=m;P.x-=Math.sin(a)*m/UC;P.z-=Math.cos(a)*m/UC;for(const p of[H.a,H.b1,H.p1,H.c0,H.gb&&H.gb.position,mon&&mon.position])if(p)p.add(s)}P.g.position.set(-P.x*UC,0,-P.z*UC);if(P.pc)return pcVise(dt);
 /* personne ne passe devant l’objectif */
 const ux=-Math.sin(H.yA),uz=-Math.cos(H.yA);for(const[e,m]of P.en){const x=(e.x+.5-P.x)*UC,z=(e.y+.5-P.z)*UC,l=x*ux+z*uz;m.visible=!(l>-1.6&&l<H.D+.6&&Math.abs(x*uz-z*ux)<1.5)}for(const e of P.L)if(e.g){const x=(e.x-P.x)*UC,z=(e.z-P.z)*UC,l=x*ux+z*uz;e.g.visible=!(l>-1.2&&l<H.D-.3&&Math.abs(x*uz-z*ux)<1)}
 const p=H.gb&&H.st!=='libre'?H.gb.position:mon.position,l=Math.hypot(p.x,p.z)||1,k=Math.min(1,dt*5);yaw+=angP(Math.atan2(-p.x,-p.z)-yaw)*k;pit+=(clamp(Math.atan2(p.y-1.55,l),-.7,.5)-pit)*k}
const devantC=(g,on)=>{if(g&&g.userData.garde&&g.dv!==on){g.dv=on;g.traverse(o=>{if(o.isMesh&&o.material.map)o.material.depthTest=!on})}};
/* fini : on reprend la marche au même endroit. fuit : 1 il s’en va, 0 il reste */
function repartP(garde,fuit){const P=POV,h=H,e=h.e0,z0=cam.view&&cam.view.enabled?LZ.z||1:1;aspR();if(h.gb){devantC(h.gb,false);vide(h.gb)}for(const w of h.w)sc.remove(w);h.ai.geometry.dispose();h.ai.material.dispose();
 if(P.pc)pcReprend(e,garde,fuit);else if(garde){const g=mon,u=g.userData;sc.remove(g);g.visible=true;g.scale.setScalar(e.s0);g.rotation.set(0,e.cap,0);u.sage=true;u.att=0;u.fige=false;P.g.add(g);e.x=P.x-Math.sin(h.y)*h.D/UC;e.z=P.z-Math.cos(h.y)*h.D/UC;e.al=1;e.sait=1;e.esq=0;e.v=0;e.st=fuit?'fuit':'face';e.a=Math.atan2(e.x-P.x,e.z-P.z)+(R()-.5)*.8;e.t=fuit?2.4:2.2;e.vie=fuit?2.4:Math.max(e.vie,20);e.d=h.D/UC;if(fuit){e.adieu=1;cxS().f++;SON.voix(e.k,'peur',{pos:mon.position,v:.8});note('Il s’enfuit')}P.L.push(e)}else free(mon);
 mon=null;for(const[,m]of P.en)m.visible=true;for(const e of P.L)if(e.g)e.g.visible=true;fxFerme();finLoupe();folieFin();lueurV();for(const i of['sus','atr','lhi','pcs','msg'])$(i).hidden=true;P.fv=2*Math.atan(Math.tan(P.fv*Math.PI/360)/z0)*180/Math.PI;P.cib=null;P.jx=P.jz=P.vx=P.vz=0;P.but=null;P.dg=0;P.ly=0;H={ph:'pov',t:0};H.cy=1.55-(P.bs||0);scanUI();$('vise').hidden=true;$('exb').hidden=$('exl').hidden=$('msg').hidden=true;$('pov').hidden=false;$('hunt').classList.remove('lance');$('hunt').classList.add('enpov');ret(false);raUI();sacUI();P.ra='';if(P.pc)pcUI()}
/* une espèce déjà connue rejoint le sac tout de suite ; les nouvelles et les rares gardent leur grande ouverture */
function rapideP(m,n,sh,x){if(!H||!H.lib||n||SP[m.k].r>2||m.fi>2||H.chr||HZ)return false;repartP(0);const d=$('pvN');clearTimeout(ouvreS.t);d.innerHTML=imgM(m)+'<span></span><i>+'+x+'</i>';d.querySelector('span').textContent=SP[m.k].n;fillPics();d.hidden=false;d.classList.remove('on');void d.offsetWidth;d.classList.add('on');ouvreS.t=setTimeout(()=>d.hidden=true,2200);SON.ui('piece');return true}
/* il a brisé la carte */
function briseP(){const e=H.e0,r=SP[H.kk].r;e.nb=(e.nb||0)+1;repartP(1,!novice()&&R()<FU[r]*(1+.55*e.nb))}
/* tout ranger en quittant */
function videV(){const P=POV;if(!P)return;if(P.vo){if(P.vo.id[0]==='c')S.gl[P.vo.i]++;sc.remove(P.vo.g);P.vo=null}if(P.mg0){sc.remove(P.mg0);P.mg0=null;P.mi0=''}P.vi=null;arcP(0,0,0,false);$('pvL').hidden=$('pvA').hidden=$('pvN').hidden=true;fermeS()}
/* ---------- chaque image ---------- */
function sacF(dt,t){const P=POV;mireF(dt,t);volD(dt,t);if(!POV||H.ph!=='pov')return;obsF(dt,t);const a=$('pvA'),n=S.lan||0;if(n<5&&!P.vo&&!HZ){const e=P.lo,x=e||P.vi&&P.vi.ok?'Glisse vers le haut':'';if(a.t!==x){a.t=x;a.hidden=!x;a.textContent=x;$('pvF').classList.toggle('appel',!!x)}}else if(!a.hidden||a.t){a.hidden=true;a.t='';$('pvF').classList.remove('appel')}}
/* toucher un monstre du doigt : la vue se tourne vers lui */
function toucheD(x,y){const P=POV,d=dirP(x,y);let b=null,bd=9;for(const e of P.L){if(!e.g||e.ev||!(e.d<12)||e.st==='cache')continue;const v=mcP(e).sub(cam.position),l=v.length(),a=d.angleTo(v.divideScalar(l));if(a<.05+(e.hh||1)*.6/l&&a<bd&&vueP(e.x,e.z,e)){bd=a;b=e}}if(!b||S.mn==='o3')return false;const c=mcP(b);yaw+=angP(Math.atan2(-c.x,-c.z)-yaw)*.6;cam.rotation.set(pit,yaw,0);cam.updateMatrixWorld();P.lo=b;SON.ui('onglet');return true}
/* la carte : on la prend, on la jette d’un vrai geste vers le haut */
{const b=$('pvF');b.addEventListener('pointerdown',e=>{const P=POV;if(!P||!H||H.ph!=='pov'||P.vi)return;e.preventDefault();wake();try{b.setPointerCapture(e.pointerId)}catch(_){}fermeS();P.vi={id:e.pointerId,x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,t:0,h:[[e.clientX,e.clientY,e.timeStamp]]}});
 b.addEventListener('pointermove',e=>{const P=POV,v=P&&P.vi;if(!v||v.id!==e.pointerId)return;v.x=e.clientX;v.y=e.clientY;v.h.push([v.x,v.y,e.timeStamp]);if(v.h.length>40)v.h.shift();if(Math.hypot(v.x-v.x0,v.y-v.y0)>10)v.b=1;v.ef=courbe(v.h)});
 b.addEventListener('pointerup',e=>{const P=POV,v=P&&P.vi;if(!v||v.id!==e.pointerId)return;P.vi=null;if(!H||H.ph!=='pov')return;if(S.mn==='o3')return jetteD();v.h.push([e.clientX,e.clientY,e.timeStamp]);const n=e.timeStamp,h=v.h,l=h.filter((q,i)=>n-q[2]<150||i>=h.length-2),a=l[0],dt=Math.max(16,n-a[2]),X=e.clientX-a[0],Y=a[1]-e.clientY,vi=Y/HTE/dt*1000;if(Y<14||vi<.55){if(!nbS(S.mn))return jetteD();if(v.t<.4||(S.lan||0)<8){note('Glisse vers le haut');SON.ui('chut')}return}jetteD({v:vi,an:Math.atan2(X,Y),ef:v.ef||0,p:v.p})});b.addEventListener('pointercancel',e=>{const P=POV;if(P&&P.vi&&P.vi.id===e.pointerId)P.vi=null});b.addEventListener('contextmenu',e=>e.preventDefault());
 $('pvB').onclick=()=>{wake();$('pvS').hidden?ouvreS():(fermeS(),SON.ui('page'))}}
