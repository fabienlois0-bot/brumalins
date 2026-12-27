/* ================ la capture : on lance la carte pour de vrai, elle tombe, elle bouge une, deux, trois fois ================ */
const GR0=9,TV0=.8,FINT=[0,1.3,1.5,1.8,2.1,2.7,3.3];let effet0=0;
/* le doigt a dessiné une boucle : la carte part en courbe */
function courbe(h){let s=0,p=null;for(let i=1;i<h.length;i++){const x=h[i][0]-h[i-1][0],y=h[i][1]-h[i-1][1];if(Math.hypot(x,y)<3)continue;const a=Math.atan2(y,x);if(p!=null)s+=Math.atan2(Math.sin(a-p),Math.cos(a-p));p=a}return Math.abs(s)>3.6?Math.sign(s):0}
const centre=()=>{const a=H.pen||0;return mon.position.clone().add(V(-Math.sin(H.y)*H.mc*Math.sin(a),H.mc*Math.cos(a),-Math.cos(H.y)*H.mc*Math.sin(a)))};
/* v : vitesse du doigt en hauteurs d’écran par seconde ; ex, ey : là où il lâche ; pe : penchant du geste.
   La carte suit le geste et la gravité. Rien ne la ramène vers le monstre. */
function envoie(v,ex,ey,pe){if(!H||H.st!=='pret'||!S.gl[H.q]||0)return;if(v<.8){note('Plus fort');SON.ui('chut');return}
 const no=novice(),C=centre(),q=C.clone().project(cam),ty=(1-q.y)/2*HTE;let X=(ex+clamp(pe,-3,3)*.85*(ey-ty))/LGE*2-1,f=Math.pow(v/2.4,.22);if(no){X=q.x+(X-q.x)*.4;f=1+(f-1)*.45}f=clamp(f,.55,1.6);
 S.gl[H.q]--;H.un=(H.un||0)+1;S.lan=(S.lan||0)+1;save();const a=H.gb.position.clone(),b=V(X,q.y,q.z).unproject(cam),u=b.clone().sub(a),L=u.length();u.divideScalar(L);const U=V(0,1,0).applyQuaternion(cam.quaternion);U.addScaledVector(u,-U.dot(u)).normalize();
 H.v0={a,u,U,W:u.clone().cross(U),L,f,t:0,e:no?0:effet0};effet0=0;H.st='vol';H.s=0;SON.carte.lance(v,H.v0.e,X*.6);buzz(12);glUI();say('');$('lhi').hidden=true;
 const B=new THREE.Box3().setFromObject(mon),c=Math.abs(Math.cos(H.y)),s=Math.abs(Math.sin(H.y));H.hw=clamp((c*(B.max.x-B.min.x)+s*(B.max.z-B.min.z))*.42,.3,.62)}
/* de combien la carte doit avancer pour rester devant tout le monstre, sans jamais le traverser */
const avanceC=()=>{const B=new THREE.Box3().setFromObject(mon),C=centre(),d=cam.position.clone().sub(C),L=d.length()||1,s=B.getSize(V(0,0,0)).multiplyScalar(.5);d.divideScalar(L);return clamp((Math.abs(d.x)*s.x+Math.abs(d.y)*s.y+Math.abs(d.z)*s.z+.22)/L,.14,.5)};
const volP=t=>{const v=H.v0,s=v.L*v.f*t/TV0,y=.5*GR0*t*(TV0*v.f-t),x=v.e*1.15*Math.sin(Math.PI*Math.min(1,s/v.L));return v.a.clone().addScaledVector(v.u,s).addScaledVector(v.U,y).addScaledVector(v.W,x)};
function rate(m,k=1){const v=H.v0;H.st='rate';H.s=0;H.sol=Math.min(H.sk+.12,H.gb.position.y-.1);H.v=v.u.clone().multiplyScalar(v.L*v.f/TV0*k).addScaledVector(v.U,.5*GR0*TV0*v.f-GR0*v.t);say('');folieRate(m)}
/* ---------- il suit ta carte : la tête et les yeux la cherchent, puis il réagit selon son caractère ---------- */
const REASC={bagarreur:'rugit',vedette:'flexe',joueur:'dansette',dormeur:'baille',timide:'tremble',curieux:'ecoute',gourmand:'lèche'};
function suisC(g,k,p,o,dt){const u=g&&g.userData;if(!u)return;if(!p){if(o.sc){o.sc=0;u.rc=[0,0];u.rt=.6}return}
 const q=g.worldToLocal(p.clone()),l=g.worldToLocal(cam.position.clone()),a0=Math.atan2(l.x,l.z);if(Math.abs(a0)>1.3)return suisC(g,k,null,o,dt);u.rc=[clamp(a0+(Math.atan2(q.x,q.z)-a0)*14,-1,1),clamp(-Math.atan2(q.y-1,Math.hypot(q.x,q.z))*.6,-.3,.3)];u.rt=1;
 const a=o.sc||0;o.sc=a+dt;if(a<.6&&o.sc>=.6&&!u.ge)CR.geste(g,REASC[(PERSO[persoK(k)]||{}).base]||'ecoute',1.25)}
function attrape(dt,t){if(mon)suisC(mon,H.kk,H.st==='pret'&&dg&&dg.b&&H.gb?H.gb.position:null,H,dt);H.s+=dt*(H.lib&&/chute|tient/.test(H.st)&&vu(H.kk)&&SP[H.kk].r<3?1.8:1);const C=centre(),p=H.gb&&H.gb.position,st=H.st,no=novice();$('pcs').style.opacity=/pris|chute|tient/.test(st)?0:'';
 /* la créature bouge, saute ou crie : à toi de choisir le moment */
 if(st==='pret'||st==='vol'){H.mv-=dt*(H.tur?2.4:1);if(H.plo)plongeF(dt,t);else if(H.mv<0&&st==='pret'){const x=R();if(!no&&!H.ap&&x<plongeP())plonge();else if(x<.4)H.y1=(H.dy>.02?-1:H.dy<-.02?1:R()<.5?-1:1)*(.07+R()*.09)*H.pt;else if(x<.75){H.sa=.001;if(R()<.5)SON.voix(H.kk,'content',{pos:C,v:.55})}else{H.cr=.75+SP[H.kk].r*.07;SON.voix(H.kk,'colere',{pos:C,p:1})}H.mv=(H.ap?3.2:2-SP[H.kk].r*.13)+R()*2.2}H.dy+=(H.y1-H.dy)*Math.min(1,dt*(H.tur?7:H.cdf?9:3));if(H.sa){H.sa+=dt*1.5;H.h=Math.sin(Math.min(1,H.sa)*3.14)*.85*H.pt;if(H.sa>=1){H.sa=0;H.h=0;if(!mon.userData.fl)SON.touche(matS(),.5,{pos:mon.position})}}}
 H.cr=Math.max(0,(H.cr||0)-dt);mon.userData.att+=((H.cr>0?1:0)-(mon.userData.att||0))*Math.min(1,dt*10);
 const k=1-(H.t*.5%1)*.86;H.an.visible=(st==='pret'||st==='vol')&&!esqui();H.an.position.copy(C).lerp(cam.position,.12);H.an.quaternion.copy(cam.quaternion);H.an.scale.setScalar(H.R*.88);H.ai.scale.setScalar(k);const pb=proba(H.kk,1);H.ai.material.color.set(pb>.5?'#6cff5a':pb>.25?'#ffe03a':pb>.12?'#ff9a2a':'#ff4a3a');
 if(!p)return;const sc0=.15+.11*H.pt;
 if(st==='pret'){const o=V(0,-.53,-1.35),tk=dg&&dg.b;if(tk){o.x=(dg.x/LGE*2-1)*.81*cam.aspect;o.y=Math.max(-.72,(1-dg.y/HTE*2)*.81)}else o.y+=Math.sin(t*3)*.012;p.lerp(o.applyMatrix4(cam.matrixWorld),tk?1:Math.min(1,dt*(H.s<.3?60:26)));H.gb.scale.setScalar(.15*Math.min(1,H.s*5+.1));const vx=tk?clamp((dg.x-(H.vx??dg.x))*.05,-.7,.7):0;H.vx=tk?dg.x:null;H.inc=(H.inc||0)+(vx-(H.inc||0))*Math.min(1,dt*12);poseC(H.gb,-.32+Math.sin(t*2.2)*.05,Math.sin(t*1.7)*.12+H.inc*1.2,-.06-H.inc*.6);$('lhi').hidden=!((S.lan||0)<4&&!tk&&H.s>.7)}
 if(st==='vol'){const v=H.v0;v.t+=dt;const tc=TV0/v.f,s=Math.min(1,v.t/tc);if(v.t>=tc){const c=volP(tc),d=c.clone().sub(C),dx=Math.abs(d.dot(v.W)),dy=d.dot(v.U),of=Math.hypot(dx,dy);p.copy(c);
   if(esqui()){rate('Esquivé',.7)}else if(H.cr>0&&!no&&dx<H.hw*1.4&&Math.abs(dy)<H.hh){rate('Déviée',-.5);H.v.addScaledVector(v.W,(R()-.5)*3);H.v.y=3.2;SON.carte.renvoi();buzz([15,30,15]);burst(p,'#ffffff',20,5);H.choc=.3}
   else if(dx<H.hw*(no?1.4:1)+.1&&Math.abs(dy)<clamp(H.hh*(no?.75:.5)+.1,.4,no?.9:.5))touche(of,k);
   else rate(dx<H.hw+.1?dy>0?'Trop haut':'Trop court':'À côté')}
  else{p.copy(volP(v.t));if(s<.92&&.5*GR0*v.t*(TV0*v.f-v.t)<-H.mc*.85){rate('Trop court',.6);H.sol=p.y-.02;SON.carte.ratee(matS())}}
  H.gb.scale.setScalar(.15+.11*s*H.pt);poseC(H.gb,-1.05,v.e*s*1.2,-v.t*26);VFX.e('lueur',1,p,.05,GLO[H.q][1],{vie:.28,t:[.13,.02],a:.5});return}
 if(st==='rate'){H.v.y-=GR0*dt;p.addScaledVector(H.v,dt);if(p.y<H.sol&&H.v.y<0){p.y=H.sol;H.v.y*=-.35;H.v.x*=.55;H.v.z*=.55;if(H.s<.6)SON.carte.ratee(matS())}poseC(H.gb,-1.2,0,H.s*9);H.gb.scale.setScalar(sc0*clamp((1.05-H.s)*5,.01,1));if(H.s>1.05)neuf();return}
 if(st==='pris')return prisF(dt,t,p);if(st==='chute')return chuteF(dt,t,p);if(st==='tient')return tientF(dt,t,p)}
/* il esquive, toujours entier : un grand saut de côté, ou il disparaît d’un coup et revient ailleurs */
const plongeP=()=>{const u=mon.userData;return u.fl?0:({nerveux:.34,furtif:.4,lourd:.1,gelee:.3,plante:.12}[u.an&&u.an.a]??.2)+SP[H.kk].r*.02},esqui=()=>H.plo&&(H.plo.p?H.plo.t<.62:H.plo.t>.08&&H.plo.t<.66);
function nuageV(B,n=10){VFX.e('fumee',n,B,1.5,'#ffffff',{r:H.ht*.3,fr:2.2,vie:.6,t:[H.ht*.22,H.ht*.6],a:.5,add:.25,ch:0})}
function plonge(){const a=mon.userData.an&&mon.userData.an.a;H.plo={t:0,p:a==='furtif'||persoK(H.kk)==='ninja'||R()<.35?1:0,a:H.dy,f:0,z:(H.dy>.02?-1:H.dy<-.02?1:R()<.5?-1:1)*(.1+R()*.1)*H.pt};H.sa=0;H.cr=0;SON.voix(H.kk,'peur',{pos:mon.position,v:.6});nuageV(centre(),H.plo.p?14:7);SON.ui('chut');buzz(16)}
function plongeF(dt,t){const q=H.plo,T=q.t+=dt,s=x=>{x=clamp(x,0,1);return x*x*(3-2*x)};let fin=.85;
 if(q.p){H.kg=T<.16?1-s(T/.16):T<.5?0:Math.min(1.1,s((T-.5)/.16)*1.1)-.1*s((T-.66)/.14);if(T>.18&&T<.5)H.dy=H.y1=q.z;if(T>=.5&&!q.f){q.f=1;const C=centre();nuageV(C,12);VFX.onde(C,'#ffffff',H.ht,{vie:.35});SON.touche('mou',.8,{pos:C});buzz(20)}}
 else{const u=clamp(T/.7,0,1);H.h=Math.sin(u*3.14)*H.ht*.62;H.dy=H.y1=q.a+(q.z-q.a)*s(u);H.dos=Math.sign(q.z-q.a)*6.283*s(u);if(u>=1&&!q.f){q.f=1;H.h=0;H.dos=0;eclat3(mon.position.clone(),H.cs,10,1.8,.06,debU());SON.touche(matS(),.9,{pos:mon.position});H.sec=1;H.choc=.12;buzz(22)}}
 if(T>=fin){H.h=0;H.kg=1;H.dos=0;H.mv=1.2+R()*1.6;H.plo=null}}
/* la fuite : ceux qui volent filent au ciel, les autres détalent en bondissant et disparaissent au loin */
function fuiteF(dt,t){const T=H.t,a=H.pen||0;if(!H.fd){H.fd=R()<.5?-1:1;H.plo=null;H.hf=H.h||0;H.dir=null;H.kg=1}const v=dt*(T<.22?0:1.5+T*9);H.D+=v*Math.cos(a);if(!mon.userData.fl)H.sk-=v*Math.sin(a)*.5;H.dy+=dt*H.fd*(mon.userData.fl?.5:.34)*(T<.22?0:1);
 if(mon.userData.fl)H.h=H.hf+Math.pow(T,1.6)*H.ht*2.2;else{const b=T*3.4%1;H.h=H.hf*Math.max(0,1-T*4)+Math.sin(b*3.14)*H.ht*.3;if(b<(H.b0||0)){eclat3(mon.position.clone(),H.cs,8,1.8,.06,debU());SON.touche(matS(),.8,{pos:mon.position})}H.b0=b}
 H.dos=(1-Math.pow(1-clamp(T/.24,0,1),3))*3.14*H.fd;H.kg=T<1.02?1:Math.max(.001,1-(T-1.02)/.18);if(T>1.12&&!H.ff){H.ff=1;const C=centre();VFX.flash(C,'#ffffff',H.ht*1.3,{vie:.25});VFX.e('etoile',8,C,2.6,['#ffffff','#ffe27a'],{cone:1,fr:2,vie:.6,t:[H.ht*.22,.02]});nuageV(C,8);SON.frotte('vent',.6,.35,{at:0});buzz([20,30,20])}}
/* touché ! Plus le cercle est petit, plus le lancer compte */
function touche(of,k){const n=of<H.R*k*1.1?k>.68?1:k>.36?2:3:0,C=centre(),r=SP[H.kk].r;H.bn=[1,1.15,1.5,1.9][n]*(H.v0.e?1.3:1);H.nb=n;H.parf=n===3;SON.carte.touche(n,C);buzz(26+n*12);H.choc=.16+n*.05;H.plo=null;H.kg=null;H.dos=0;H.st='pris';H.s=0;H.a=H.gb.position.clone();H.h1=H.h||0;H.c0=C.clone();H.dv=avanceC();H.a.lerp(cam.position,H.dv);H.an.visible=false;H.pr0=0;
 /* où la carte va s’ouvrir : juste au-dessus de lui, toujours dans l’écran */
 const U=camU(),v=cam.position.clone().sub(C).normalize(),B=H.b1=C.clone().addScaledVector(U,H.hh*.5+.42*H.pt+.1).addScaledVector(v,.22);for(let i=0;i<40&&B.clone().project(cam).y>.52;i++)B.addScaledVector(U,-.05);
 VFX.flash(H.a,'#ffffff',.9+n*.15,{vie:.12});VFX.onde(H.a,n>2?'#ffd98a':'#ffffff',.95+n*.12,{vie:.5});VFX.e('trait',9+n*3,H.a,4.6,['#ffffff',GLO[H.q][1]],{cone:1,fr:3.2,vie:.32,t:[.045,.012],st:.32});CR.geste(mon,'recul',1.5);folieTouche(n)}
/* 1. le choc, le recul, la carte s’ouvre au-dessus de lui, l’aspire, puis claque */
const lisF=u=>{u=clamp(u,0,1);return u*u*(3-2*u)},TP=[.07,.5,.66,1.34,1.56];
function prisF(dt,t,p){const s=H.s,r=SP[H.kk].r,sc=.15+.11*H.pt,e1=1-Math.pow(1-clamp((s-TP[0])/(TP[1]-TP[0]),0,1),3),o=lisF((s-TP[1]+.06)/(TP[2]-TP[1])),a=clamp((s-TP[2])/(TP[3]-TP[2]),0,1),f=clamp((s-TP[3])/(TP[4]-TP[3]),0,1),v=cam.position.clone().sub(H.b1).normalize(),tc=EL[SP[H.kk].e].c;
 /* lui : écrasé, repoussé, puis étiré vers la carte */
 const w=clamp((s-.02)/.4,0,1),q=.2*Math.exp(-w*5)*Math.cos(w*15);mon.scale.set(H.ms*(1+q*.7),H.ms*(1-q),H.ms*(1+q*.7));H.avc=-.07*Math.sin(Math.PI*Math.pow(clamp(s/TP[2],0,1),.6));H.h=H.h1*(1-e1)+.1*H.pt*lisF((s-TP[1])/.4);H.asp=a>0?a*a*(1.6-.6*a):0;H.at=p;
 /* elle : plaquée, elle rebondit en tournant une fois, se penche au-dessus de lui */
 p.lerpVectors(H.a,H.b1,e1).addScaledVector(v,Math.sin(e1*Math.PI)*.28);if(o>0)p.addScaledVector(camU(),Math.sin(t*5)*.012*o);const pl=1-Math.exp(-s*16)*Math.cos(s*46)*.24,z=sc*(1+.55*e1)*(1+.05*Math.sin(a*Math.PI*7)*a),k=f>0?1+.2*Math.sin(f*Math.PI)*(1-f):1;H.gb.scale.set(z*(2-pl)*k,z*pl*k,z*k);poseC(H.gb,(1-e1)*-6.283+.92*e1*(1-lisF(f*1.6)),0,.14*Math.sin(e1*Math.PI));
 porteF(o*(1-lisF(f*3)),dt,tc,a);
 if(s>=TP[1]&&!H.pr0){H.pr0=1;fxOuvre(r);H.sce=FX.sce;FX.at=.6;FX.b=.2;SON.carte.aspire(H.kk,r,TP[3]-TP[1]);buzz(12)}
 if(a>0&&a<.9&&R()<dt*(18+r*5))VFX.e('trait',1,p,2.2,['#ffffff',tc],{r:H.hh*(1.15-a*.5),imp:1,vie:.45,t:[.012,.05],st:.4});if(a>0&&a<1)H.choc=Math.max(H.choc,.015+.02*a);
 if(a>=1&&mon.visible){mon.visible=false;H.asp=0;aspR();VFX.onde(p,tc,.9,{vie:.5});VFX.e('trait',10+r*2,p,4,['#ffffff',tc],{cone:1,fr:3,vie:.34,t:[.04,.012],st:.3});buzz(40);H.choc=.14}
 if(f>=1){H.h=0;H.avc=0;H.st='chute';H.s=0;H.a=p.clone();H.rb=0;H.c1=clamp(H.hh*.95,.95,1.5)/2.18;porteF(0);
  /* le sort est jeté ici : combien de fois la carte va tenir */
  const q=Math.pow(proba(H.kk,H.bn),1/3);H.nt=0;H.ok3=0;while(H.ok3<3&&R()<q)H.ok3++;say('');ombreG(H.kk)}}
/* le tourbillon ouvert dans la carte, et la lumière qui en descend */
let PORT=null;function porteF(k,dt=0,c,a=0){if(!PORT){if(!k)return;const u={T:{value:0},K:{value:0},C:{value:new THREE.Color()}},vs='varying vec2 v;varying vec3 n,w;void main(){v=uv*2.-1.;n=normalize(normalMatrix*normal);vec4 m=modelViewMatrix*vec4(position,1.);w=normalize(m.xyz);gl_Position=projectionMatrix*m;}',M=(fs,o)=>new THREE.ShaderMaterial({uniforms:u,vertexShader:vs,fragmentShader:'uniform float T,K;uniform vec3 C;varying vec2 v;varying vec3 n,w;'+fs,transparent:true,depthWrite:false,toneMapped:false,...o});
  const d=new THREE.Mesh(new THREE.PlaneGeometry(1.36,1.36),M('void main(){float r=length(v)/max(.001,K);if(r>1.)discard;float a=atan(v.y,v.x),b=.5+.5*sin(a*3.+log(r+.05)*7.+T*9.),e=smoothstep(.78,1.,r);vec3 c=mix(C*.06,C*1.15,b*smoothstep(.08,.75,r));c=mix(c,vec3(1.),smoothstep(.75,1.,b)*.55*r);c=mix(c,vec3(1.),e*.9);gl_FragColor=vec4(c,smoothstep(1.,.96,r));}'));d.position.z=.03;d.renderOrder=6;
  const l=new THREE.Mesh(new THREE.CylinderGeometry(.3,1,1,40,1,true).translate(0,-.5,0),M('void main(){float h=v.y*.5+.5,f=pow(abs(dot(n,w)),1.6);gl_FragColor=vec4(mix(C,vec3(1.),.45),K*f*.34*pow(h,1.4));}',{side:2,blending:THREE.AdditiveBlending}));l.renderOrder=4;PORT={d,l,u}}
 const P=PORT;if(!k||!H||!H.gb){sc.remove(P.l);P.d.parent&&P.d.parent.remove(P.d);return}if(P.d.parent!==H.gb){H.gb.add(P.d);sc.add(P.l)}P.u.T.value+=dt*(1+a);P.u.K.value=k;P.u.C.value.copy(lcol(c));const p=H.gb.position,b=mon.position.clone().addScaledVector(camU(),-.05),D=p.clone().sub(b),L=D.length();P.l.position.copy(p);P.l.quaternion.setFromUnitVectors(V(0,1,0),D.divideScalar(L));P.l.scale.set(H.hh*.55*(1-a*.5),L,H.hh*.55*(1-a*.5))}
/* tout son squelette file vers la carte : le plus proche part le premier, le reste s’étire et suit */
const AS={m:new THREE.Matrix4(),q:new THREE.Quaternion()};
function aspR(){if(!H||!H.asr)return;for(const[b,p,s]of H.asr){b.position.copy(p);b.scale.copy(s)}H.asr=null}
function aspF(){const u=H.asp,T=H.at,g=mon;g.updateMatrixWorld(true);if(!H.asl||H.asl.g!==g){H.asl=[];H.asl.g=g;g.traverse(o=>{if(o.isBone)H.asl.push(o)})}const L=H.asl;if(!L.length){g.position.lerp(T,u);g.scale.multiplyScalar(1-u*.97);return}
 const P=L.map(b=>new THREE.Vector3().setFromMatrixPosition(b.matrixWorld)),d=P.map(p=>p.distanceTo(T)),a=Math.min(...d),z=Math.max(...d)-a||1,X=V(0,0,1).applyQuaternion(cam.quaternion),F=new Map();H.asr=[];
 L.forEach((b,i)=>{H.asr.push([b,b.position.clone(),b.scale.clone()]);const k=lisF(u*1.8-(d[i]-a)/z*.8),f=1-.95*k,v=P[i].sub(T).applyQuaternion(AS.q.setFromAxisAngle(X,k*2.1)).multiplyScalar(1-k).add(T);b.position.copy(v.applyMatrix4(AS.m.copy(b.parent.matrixWorld).invert()));b.scale.multiplyScalar(f/(F.get(b.parent)||1));F.set(b,f);b.updateMatrix();b.matrixWorld.multiplyMatrices(b.parent.matrixWorld,b.matrix)})}
const camU=()=>V(0,1,0).applyQuaternion(cam.quaternion),camR=()=>V(1,0,0).applyQuaternion(cam.quaternion);
/* debout au sol, sur son bord ; a : penchée, o : décalée, z : gonflée, l : en l’air */
function debout(p,a,o=0,z=1,l=0,q=null){H.lv=l;const c=H.c1*z*(q?q.sy:1),h=1.09*c,w=.76*H.c1*z*(q?q.sx:1),b=mon.position.clone();b.x+=Math.sin(H.y)*.3;b.z+=Math.cos(H.y)*.3;const U=camU(),W=camR(),s=Math.sign(a),A=Math.abs(a);
 /* elle bascule autour de son coin, pas autour de son centre */
 const x=s*(w-w*Math.cos(A)+h*Math.sin(A)),y=h*Math.cos(A)+w*Math.sin(A);p.copy(b).addScaledVector(W,x+o).addScaledVector(U,y+l);H.gb.scale.set(w/.76,c,c);poseC(H.gb,q?q.rx:0,q?q.ry:0,-a)}
/* 2. elle tombe et rebondit */
function chuteF(dt,t,p){const T=.85,u=Math.min(1,H.s/T),r=SP[H.kk].r,n=7.5625,d=2.75,b=u<1/d?n*u*u:u<2/d?n*(u-1.5/d)*(u-1.5/d)+.75:u<2.5/d?n*(u-2.25/d)*(u-2.25/d)+.9375:n*(u-2.625/d)*(u-2.625/d)+.984375;debout(p,(1-u)*.5*Math.sin(u*9));const g=p.clone();p.copy(H.a).lerp(g,Math.min(1,u*2.2));p.y=H.a.y+(g.y-H.a.y)*b;FX.at=1;
 const m=[1/d,2/d,2.5/d];while(H.rb<3&&u>=m[H.rb]){SON.carte.rebond(H.rb,matS());buzz(30-H.rb*9);H.choc=.16/(H.rb+1);burst(g.clone().addScaledVector(camU(),-1.09*H.c1),'#e8dcc8',9-H.rb*3,1.8,.15);H.rb++}
 if(u>=1){H.st='tient';H.s=0;pepins(0)}}
/* 3. une fois… deux fois… trois fois. Il peut ressortir à chaque fois. Chaque scène a son geste et ses effets */
function tientF(dt,t,p){const r=SP[H.kk].r,S0=H.sce,T=S0.T,D=S0.D,s=H.s-.5,i=Math.floor(s/T),u=(s/T-i)*T,q={a:0,o:0,l:0,rx:0,ry:0,sx:1,sy:1};let z=1;FX.kt=Math.min(3,H.nt)/3;
 /* une image sautée ne doit jamais faire rater la sortie : s’il devait sortir, il sort */
 const sortir=()=>{H.sort1=0;debout(p,0);pepins(Math.max(0,H.nt-1),1);return libere(p)};if(H.sort1&&i>=H.nt||s>3*T&&H.ok3<3)return sortir();
 if(S0.repos)S0.repos(q,H.s,t);
 if(s>0&&i<3){if(H.nt<=i){H.nt=i+1;FX.s++;H.bc=0;H.cpn=0;H.sg=R()<.5?-1:1;secoue(i,r);folieDans(i);if(i>=H.ok3)H.sort1=1}
  const w=u/D;if(w<1)S0.pose(q,w,i,H.sg);while(H.cpn<S0.cp.length&&w>=S0.cp[H.cpn]){const j=H.cpn++;FX.b=1;H.choc=Math.max(H.choc,.05+.035*r*(1+i*.4));buzz(14+r*5+i*8);if(j&&S0.so)SON.touche(S0.so,.7+i*.15,{pos:p});if(j&&S0.el!=null)SON.pouvoir(S0.el,'coup',S0.id,.35+i*.2,{at:0});S0.coup(i,p,j,H.sg)}
  if(S0.file)S0.file(dt,i,w,p);
  if(w>=1){/* le silence, le cœur qui bat */if(H.bc<2&&u>D+.08+H.bc*.17){H.bc++;SON.carte.coeur(i,H.bc-1);buzz(9);FX.b=Math.max(FX.b,.3)}z=1+.035*Math.max(0,Math.sin((u-D)*18));
   if(H.sort1){const g=clamp((u-D)/Math.min(.34,(T-D)*.8),0,1);z=1+g*g*.35;q.a+=(R()-.5)*.14*g;FX.b=Math.max(FX.b,g);if(R()<dt*60)VFX.e('trait',1,p,3.4,['#ffffff',S0.c[0]],{cone:1,vie:.25,t:[.05,.02],st:.3});if(g>=1)return sortir()}else if(u>D+.1&&H.pp!==i+1){H.pp=i+1;pepins(i+1);SON.carte.cran(i)}}}
 debout(p,q.a,q.o,z,q.l,q);if(s>3*T-.1&&H.ok3>2)clos(p)}
/* le bruit et la force de chaque secousse, selon la rareté */
function secoue(i,r){const n=i+1;SON.carte.secoue(i,r);H.choc=.03*r*n/2;}
/* il sort : la carte éclate */
function libere(q){const p=q.clone(),r=SP[H.kk].r;H.st='libre';H.s=0;mon.visible=true;folieLibre();SON.carte.brise(H.kk);buzz([40,30,40]);{const c=H.sce?H.sce.c:['#ffffff',GLO[H.q][1]];VFX.flash(p,'#ffffff',4,{vie:.22});VFX.onde(p,c[0],2.2,{vie:.5});VFX.e('eclat',18,p,5,[GLO[H.q][1],'#ffffff',c[0]],{cone:1,g:8,vie:.9,m:2,sp:10,t:[.2,.12],add:.1,ch:.4});VFX.e('trait',22,p,7,['#ffffff',...c],{cone:1,fr:2.5,vie:.4,t:[.07,.02],st:.3});VFX.e('fumee',6,p,1.6,'#ffffff',{r:.3,fr:2,vie:.8,t:[.35,1.1],a:.35,add:.3,ch:0})}H.choc=.2;porteF(0);H.asp=1;H.at=p.clone();if(H.gb)vide(H.gb);H.gb=null;H.w=[H.an];if(H.g0)H.w.push(H.g0);FX.at=0;FX.kt=0;setTimeout(()=>{if(H&&H.st!=='tient')$('sus').hidden=true},700)}
/* 4. c’est fermé : le final dépend de la rareté */
function clos(p){const r=SP[H.kk].r;H.st='clos';H.ph='win';H.t=0;H.p1=p.clone();FX.f=.0001;FX.b=1;FX.kt=1;SON.silence(FINT[r]+2);SON.carte.gagne(r);buzz([20,30,90]);H.choc=.15*r;$('sus').hidden=true;$('gl').hidden=true;final1(p,r);$('pcs').hidden=true;SON.coupeTheme(.6);folieGagne(p,r)}
function annC(r,a){const b=$('atr');b.dataset.a=a||'';b.innerHTML=(a?'':emb(r))+(a?['','','','Rare','Épique','Légendaire','Mythique'][r]:'Attrapé !');b.style.setProperty('--r',RC[r]);b.className='r'+r;b.hidden=false}
/* la carte s’élève, tourne et vient vers toi */
function closF(dt,t){const r=SP[H.kk].r,u=clamp(H.t/FINT[r],0,1),p=H.gb.position;H.s+=dt;const e=u*u*(3-2*u),q=clamp((u-.55)/.45,0,1);const l=e*(.5+r*.08);debout(p,0,0,1+.12*Math.sin(Math.min(1,u*5)*3.14),l);p.lerp(cam.position,q*q*.55);poseC(H.gb,0,e*Math.PI*2*(1+Math.floor(r/2)),0);if(R()<dt*30)burst(p.clone().add(V((R()-.5)*1.4,(R()-.5)*1.6,0)),R()<.5?'#ffe27a':RC[r],1,.6,.15);
 if(u>=1){H.ph='end';H.st='fini';vide(H.gb);H.gb=null;$('atr').hidden=true;burst(p,'#ffffff',20,3);caught()}}
/* les trois points au-dessus de la carte */
function pepins(n,x){const s=$('sus');s.hidden=false;s.style.setProperty('--r',RC[SP[H.kk].r]);[...s.children].forEach((e,i)=>e.className=i<n?'on':x&&i===n?'x':'')}
/* ---------- on s’approche : la même loupe pour la caméra et pour le décor ---------- */
const LZ={on:0};
function loupe(dt){const st=H&&H.st,ok=H&&(H.ph==='catch'||H.ph==='win'),w=LGE,h=HTE,gr=H&&H.c1?2.18*H.c1/(2*Math.tan(cam.fov*Math.PI/360)*Math.max(.5,mon?mon.position.distanceTo(cam.position):5)):1,c=ok?st==='pris'?1.12:/chute|tient|clos/.test(st||'')?clamp((st==='chute'?.27:st==='clos'?.29:.29+.018*(H.nt||0))/gr,1,2.6):1:1;LZ.z=(LZ.z||1)+(c-(LZ.z||1))*Math.min(1,dt*(c>(LZ.z||1)?2.6:7));const z=LZ.z;
 if(z<1.004){if(LZ.on)finLoupe();return}
 if(cam.view)cam.view.enabled=false;cam.updateProjectionMatrix();const q=(H.gb&&H.st!=='pret'?H.gb.position:mon&&H.mc?centre():cam.position).clone();if(H.gb||mon){q.project(cam);const x=clamp((q.x+1)/2*w,0,w),y=clamp((1-q.y)/2*h,0,h);if(!LZ.on){LZ.x=x;LZ.y=y}else{LZ.x+=(x-LZ.x)*Math.min(1,dt*8);LZ.y+=(y-LZ.y)*Math.min(1,dt*8)}}LZ.on=1;
 const j=calm?0:(H.choc||0)*16,x0=clamp(LZ.x-w/z*.5+(R()-.5)*j,0,w-w/z),y0=clamp(LZ.y-h/z*.5+(R()-.5)*j,0,h-h/z);cam.setViewOffset(w,h,x0,y0,w/z,h/z);if(ar||LZ.v){const s=ar?'translate('+((w*z-w)/2-x0*z).toFixed(1)+'px,'+((h*z-h)/2-y0*z).toFixed(1)+'px) scale('+z.toFixed(4)+')':'';LZ.v=ar;for(const i of['vid','pho'])$(i).style.transform=s}}
function finLoupe(){LZ.on=0;LZ.z=1;if(cam.view){cam.clearViewOffset();size()}if(LZ.v){LZ.v=0;for(const i of['vid','pho'])$(i).style.transform=''}}
/* ================ une mise en scène par rareté ================ */
const FXC=`precision highp float;varying vec2 v;uniform float T,K,B,F,A,G,S;uniform vec2 R;
float h1(float n){return fract(sin(n)*43758.5453);}float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1.,0.)),f.x),mix(h2(i+vec2(0.,1.)),h2(i+vec2(1.,1.)),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n2(p);p=p*2.03+7.1;a*=.5;}return s;}
mat2 ro(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}float gs(float d,float w){return exp(-d*d/(w*w));}
vec3 hu(float a){return .5+.5*cos(6.2831*(a+vec3(0.,.33,.67)));}
void main(){vec2 p=v;float r=length(p),an=atan(p.y,p.x),k=0.,fo=step(.0005,F),w=0.;vec2 u=p/max(r,.001),g=vec2(p.x,(p.y-G)*3.3);float d=length(g);vec3 c=vec3(0.);
`,FXS=[,
/* commun : un rond de poussière et une petite étoile */
`k=.42*smoothstep(.5,4.5,r);c+=vec3(1.,.95,.85)*exp(-r*1.5)*(.22+.35*K);float n=fb(g*1.6+T*.2);c+=vec3(.95,.88,.74)*gs(d-(1.-B)*2.6,.34)*B*(.4+n);float s=pow(abs(cos(an*3.+T*.4)),50.)*exp(-r*.9);c+=vec3(1.,.94,.78)*s*(.12+.6*K);
c+=vec3(1.,.95,.82)*(pow(abs(cos(an*5.+T*.25)),6.)*exp(-r*.32)*.55*smoothstep(0.,.5,F)+gs(r-F*6.,.3+F)*(1.-F)*fo);w=.5;`,
/* peu commun : le vent tourne et une fleur s’ouvre */
`k=.52*smoothstep(.4,4.4,r);vec2 q=ro(T*.9+2.6/(r+.5))*p;float n=fb(q*1.3);c+=mix(vec3(.2,.7,.3),vec3(.85,1.,.5),n)*smoothstep(.45,.78,n)*exp(-r*.42)*(.35+.6*K+.6*B);
for(int i=0;i<2;i++){float fi=float(i),pe=pow(abs(cos(an*(4.-fi)+T*(-.2+fi*.42))),.7),R0=(1.1+1.4*K-fi*(.25+.55*K)+F*(1.5-fi*.7)+B*.12)*(.35+.65*pe),fl=smoothstep(.1,-.12,r-R0)*smoothstep(0.,.25,K+F);vec3 pc=fi<.5?mix(vec3(.05,.42,.16),vec3(.5,1.,.3),r/max(R0,.01)):mix(vec3(1.,.9,.35),vec3(1.,.36,.68),smoothstep(.25,.95,r/max(R0,.01)));c=mix(c,pc*1.25,fl*.85);k=max(k,fl*.86);c+=vec3(1.,1.,.8)*gs(r-R0,.05)*.5*smoothstep(0.,.25,K+F);}
c+=vec3(.9,1.,.6)*gs(r-F*6.5,.3+F)*(1.-F)*fo;w=.6;`,
/* rare : l’eau gèle, un grand flocon, le givre gagne l’écran */
`k=.4+.45*smoothstep(.3,4.2,r);c+=vec3(.08,.35,.85)*exp(-r*.5)*(.5+.5*K);float m=smoothstep(.25,-.15,p.y-G);c+=vec3(.2,.68,1.)*m*(.5+.5*sin(d*7.-T*6.))*exp(-d*.45)*(.25+.5*K+B*.8);
float a6=abs(mod(an+T*.12+3.1416,1.0472)-.5236),R1=.9+2.4*K+F*1.6;vec2 z=r*vec2(cos(a6),sin(a6));float fl=gs(z.y,.032);for(int i=1;i<6;i++){float xi=float(i)*.55;fl+=gs((z.y*.5-(z.x-xi)*.866),.028)*step(xi,z.x+.05)*step(z.y,.52-abs(float(i)-3.)*.1);}c+=vec3(.7,.93,1.)*min(fl,1.3)*smoothstep(R1,R1-.35,r)*(.35+.4*K+B*.6);
vec2 s=gl_FragCoord.xy/R;float e=min(min(s.x,1.-s.x)*R.x/R.y,min(s.y,1.-s.y)),n=fb(s*vec2(R.x/R.y,1.)*10.),fr=smoothstep(0.,.1,K*.1+B*.03+F*.02-e*(.5+n));c+=vec3(.72,.9,1.)*fr*(.25+.8*n);k=max(k,fr*.6);
c+=vec3(.7,.95,1.)*gs(r-F*7.,.25+F)*(1.-F)*fo*1.2;w=.8;`,
/* épique : l’orage violet et la foudre */
`k=.24+.62*smoothstep(.1,3.3,r);float n=fb(p*.6+vec2(T*.3,-T*.12)),cl=smoothstep(.3,.8,n)*smoothstep(-1.5,2.8,p.y+n);c+=mix(vec3(.2,.06,.4),vec3(.78,.45,1.),n)*cl*(.4+.9*B+.25*K);c+=vec3(.55,.2,1.)*exp(-r*.9)*(.35+.6*K);
for(int i=0;i<4;i++){float fi=float(i),sd=S*3.17+fi*7.7,on=smoothstep(.12+fi*.14,.55+fi*.1,max(B,F*(1.-F)*3.6))+.55*K*step(.965-.05*K,h1(floor(T*9.)+fi*3.)),y=clamp(p.y/4.2,0.,1.),x=(h1(sd)-.5)*6.*y+((n2(vec2(p.y*1.9+sd,floor(T*16.)))-.5)*1.3+(n2(vec2(p.y*6.+sd,floor(T*16.)))-.5)*.45)*smoothstep(0.,.18,y),q=abs(p.x-x);c+=(vec3(.72,.42,1.)*.05/(q+.02)*exp(-q*.8)+vec3(1.)*smoothstep(.05,.0,q))*step(-.1,p.y)*on;}
float a=abs(r-1.5-(n2(u*3.5+floor(T*14.))-.5)*.8);c+=vec3(.75,.45,1.)*(.03/(a+.02))*step(h1(floor(T*12.)),.2+.7*K)*(.2+.5*K+B);
c+=vec3(.85,.6,1.)*gs(r-F*7.5,.2+F)*(1.-F)*fo*1.5+vec3(.7,.35,1.)*pow(abs(cos(an*7.+T*.3)),5.)*exp(-r*.3)*.5*smoothstep(.1,.6,F);w=1.;`,
/* légendaire : un soleil se lève derrière la carte */
`k=.18+.56*smoothstep(.2,4.,r);float y=pow(.5+.5*cos(an*7.+T*.5),3.)+pow(.5+.5*cos(an*11.-T*.75),5.);c+=mix(vec3(1.,.5,.08),vec3(1.,.88,.45),exp(-r*.5))*y*exp(-r*.26)*smoothstep(.2,1.5,r)*(.14+.34*K+.2*F);
float wi=.3+.75*K+B*.4+F*.8;c+=vec3(1.,.8,.38)*gs(p.x,wi)*smoothstep(G-.3,G+.4,p.y)*(.08+.26*K+.12*F)*(.75+.4*n2(vec2(p.x*7.,p.y*1.3-T*4.)));
float f=fb(u*2.6+vec2(T*.15,-T*1.1)+r*.7),co=smoothstep(0.,.7,f*1.6+.3+K*.65+B*.35+F*.4-r);c+=mix(vec3(1.,.32,.04),vec3(1.,.93,.6),co)*co*.42*(.35+.5*K);
vec2 e=vec2(p.x*2.1+sin(p.y+T)*.2,p.y*2.1-T*1.6),ei=floor(e),ef=fract(e)-.5;float h=h2(ei);c+=vec3(1.,.82,.4)*smoothstep(.15,0.,length(ef-vec2(sin(T*2.+h*9.)*.25,(h2(ei+3.)-.5)*.5)))*step(.7,h)*(.35+K);
c+=vec3(1.,.85,.4)*(gs(r-F*8.,.3+F*1.2)+gs(r-F*5.,.12+F*.5))*(1.-F)*fo*1.4;w=1.2;`,
/* mythique : le ciel se déchire, tout tourne autour de la carte */
`k=mix(.5,.97,smoothstep(0.,.3,K+F))*smoothstep(-.2,1.2,r+K*2.);vec2 q=ro(2.9/(r+.35)+T*.65)*p;float n=fb(q*1.15),m=fb(q*2.4+4.);vec3 h=hu(n*1.1+r*.12-T*.12);c+=h*smoothstep(.38,.9,n+.3*m)*exp(-abs(r-1.8)*.5)*(.4+1.*K+.7*B);
float z=1.45+.1*sin(T*2.)+B*.35+F*.6;c+=vec3(1.)*(.03/(abs(r-z)+.025))*(.2+.55*K)+hu(an*.159+T*.2)*.1/(abs(r-z)+.14)*(.3+K);
for(int i=0;i<2;i++){vec2 e=p*(3.+float(i)*2.5)+float(i)*9.,ei=floor(e);float s=h2(ei);c+=vec3(1.)*smoothstep(.13,0.,length(fract(e)-.5-(vec2(h2(ei+1.),h2(ei+2.))-.5)*.6))*step(.86,s)*(.5+.5*sin(T*3.+s*40.))*(.3+K);}
float y=p.y-1.5-.4*sin(p.x*1.3+T*.7)-.5*n2(vec2(p.x*1.1,T*.4));c+=hu(p.x*.14+T*.07)*smoothstep(0.,.3,y)*exp(-max(y,0.)*.8)*(.1+.45*K+.3*F)*(.55+.6*n2(vec2(p.x*9.,T)));
for(int i=0;i<4;i++){float fi=float(i);c+=hu(fi*.21+T*.1)*gs(r-max(0.,F*9.-fi*.9),.2+F*.6)*(1.-F)*fo*1.3;}w=1.6;`],FXE=`
c*=mix(.5,1.,smoothstep(.2,1.3,r));c=1.-exp(-c*1.25);c+=vec3(1.)*w*.55*exp(-F*20.)*fo;gl_FragColor=vec4(min(c,vec3(1.3))*A,k*A);}`;
let FX=null;const FXM=[];
/* une feuille, un cristal, une gemme : chaque facette a sa teinte */
function facettes(g,cs){if(g.index)g=g.toNonIndexed();const n=g.attributes.position.count,c=new Float32Array(n*3);for(let i=0;i<n;i+=3){const k=new THREE.Color(cs[(i/3)%cs.length]);for(let j=0;j<3;j++)c.set([k.r,k.g,k.b],(i+j)*3)}g.setAttribute('color',new THREE.BufferAttribute(c,3));return g}
const mFX=(o={})=>new THREE.MeshBasicMaterial({side:2,toneMapped:false,transparent:true,...o});
function runes(){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.translate(128,128);x.strokeStyle=x.fillStyle='#fff';x.lineCap='round';for(const[r,l]of[[122,5],[98,3]]){x.lineWidth=l;x.beginPath();x.arc(0,0,r,0,7);x.stroke()}x.lineWidth=4;for(let i=0;i<14;i++){x.save();x.rotate(i*Math.PI/7);x.translate(0,-110);x.beginPath();const q=[[-6,-6],[6,6],[6,-6],[-6,6],[0,-8],[0,8]],a=(i*5)%6,b=(i*3+1)%6;x.moveTo(...q[a]);x.lineTo(...q[b]);x.lineTo(...q[(i*2+3)%6]);x.stroke();x.restore()}const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t}
const FXP=[,
 /* commun : des confettis de papier au final */
 g=>{const G=new THREE.PlaneGeometry(.1,.07),P=[...Array(16)].map((_,i)=>{const m=new THREE.Mesh(G,mFX({color:['#ffffff','#ffd23a','#5ad0ff','#ff8a7a'][i%4]}));m.v=[(R()-.5)*3,2+R()*2.4,R()*6];g.add(m);return m});return(f,T)=>P.forEach((m,i)=>{const t=f.f*1.6;m.visible=f.f>0&&f.f<1;m.position.set(m.v[0]*t,.2+m.v[1]*t-3*t*t,.3);m.rotation.set(T*7+i,T*5+i,i)})},
 /* peu commun : des feuilles qui montent en vrille */
 g=>{const s=new THREE.Shape();s.moveTo(0,-.16);s.quadraticCurveTo(.13,0,0,.18);s.quadraticCurveTo(-.13,0,0,-.16);const G=new THREE.ShapeGeometry(s,5),P=[...Array(26)].map((_,i)=>{const m=new THREE.Mesh(G,mFX({color:['#5fd04a','#a8f05a','#2fa04a','#ffe05a','#ff8ab8'][i%5]}));g.add(m);return m});return(f,T,K)=>P.forEach((m,i)=>{const q=i/26,a=q*18.8+T*(1.6+K*1.4),y=((q*3+T*(.35+K*.4))%1)*3.2+f.G,r=.85+.35*Math.sin(i*2.1)-f.b*.25+f.f*(3+i%5);m.position.set(Math.cos(a)*r,y,Math.sin(a)*r*.7);m.rotation.set(a*1.3,a,i+T*2);m.scale.setScalar(f.a*(.5+.6*K)*(1-f.f*.5))})},
 /* rare : des cristaux de glace poussent, trois à chaque secousse */
 g=>{const G=facettes(new THREE.OctahedronGeometry(1),['#eafaff','#8ad8ff','#bff0ff','#3a9af0','#d4f4ff','#5ab8f8','#a0e4ff','#2a7fdc']);G.translate(0,.8,0);const P=[...Array(9)].map((_,i)=>{const m=new THREE.Mesh(G,mFX({vertexColors:true,opacity:.95}));const a=[2.6,.5,4.2,1.9,5.2,3.4,.1,2.2,4.8][i],h=.42+((i*7)%5)*.11;m.v=[Math.cos(a),Math.sin(a),h,i];g.add(m);return m});return(f,T,K)=>P.forEach((m,i)=>{const o=clamp(f.n*3+Math.min(3,(1-f.b)*7)-i-(f.n?3:9),0,1),e=o<1?o*(1+1.6*(1-o)):1,F=f.f,[x,z,h]=m.v;m.visible=o>0&&F<1;m.position.set(x*(.95+F*4),f.G-.05+F*2.4*h-F*F*2,z*.55+.15);m.rotation.set(F*7*z,0,-x*.45+F*6*x);const A=Math.min(1,f.a*1.3);m.scale.set(.15*(1-F*.5)*A,h*e*(1-F*.4)*A,.15*(1-F*.5)*A)})},
 /* épique : trois cercles de runes se referment */
 g=>{const G=new THREE.PlaneGeometry(1,1),t=runes(),P=[0,1,2].map(i=>{const m=new THREE.Mesh(G,mFX({map:t,color:['#d08aff','#8a6aff','#ff9af0'][i],blending:THREE.AdditiveBlending,depthWrite:false}));g.add(m);return m});return(f,T,K)=>P.forEach((m,i)=>{const o=clamp(f.n+(1-f.b)*2-1-i+(f.n>i+1?1:0),0,1),s=(3.6-i*.55)*(1+.6*(1-o))*(1-f.b*.1)*(f.f?f.f<.25?1-f.f*3:.25+(f.f-.25)*7:1);m.visible=o>0;m.material.opacity=o*.9*(1-f.f*.9)*f.a;m.scale.setScalar(s);m.rotation.set(1.15+Math.sin(T*.9+i*2)*.5*(i?1:.2),Math.sin(T*.7+i*2.1)*.6*(i?1:0),T*(i%2?-1.4:1.1))})},
 /* légendaire : une couronne d’or se déploie derrière la carte */
 g=>{const s=new THREE.Shape();s.moveTo(-.09,0);s.lineTo(0,1);s.lineTo(.09,0);const G=new THREE.ShapeGeometry(s),D=facettes(new THREE.OctahedronGeometry(.11),['#fff6c0','#ffc53a','#ffe27a','#c8761a']),P=[...Array(24)].map((_,i)=>{const m=new THREE.Mesh(G,mFX({color:i%2?'#ffc53a':'#fff0a8',depthWrite:false}));g.add(m);return m}),Q=[...Array(10)].map(()=>{const m=new THREE.Mesh(D,mFX({vertexColors:true}));g.add(m);return m});return(f,T,K)=>{P.forEach((m,i)=>{const a=i*Math.PI/12+T*.25,l=(i%2?.55:1.05)*clamp(K*1.15+f.b*.25*K,0,1.5)*(1+f.f*1.2),r=.98+f.f*.5;m.visible=K>.02;m.position.set(Math.cos(a)*r,Math.sin(a)*r,-.4);m.rotation.z=a-Math.PI/2;m.scale.set(1+f.f,l,1);m.material.opacity=f.a*(1-f.f*.35)});Q.forEach((m,i)=>{const a=i*.628-T*(1.1+K*2),r=1.25+Math.sin(T*2+i)*.08+f.f*3.4;m.position.set(Math.cos(a)*r,Math.sin(a)*.38*r+Math.sin(T*1.6+i)*.1+f.f*1.2,Math.sin(a)*r);m.rotation.set(T*2+i,T*3,0);m.scale.setScalar(f.a*(.6+K*.6))})}},
 /* mythique : sept gemmes tournent, se resserrent et entrent dans la carte */
 g=>{const G=facettes(new THREE.OctahedronGeometry(.15),['#ffffff','#b8b8c8','#e8e8f4','#787890']),P=['#ff4a5a','#ff9a3a','#ffe45a','#5af08a','#5ad8ff','#7a7aff','#ff7af0'].map(c=>{const m=new THREE.Mesh(G,mFX({vertexColors:true,color:c}));m.c=c;m.h=spr(c,.8,.7);m.h.renderOrder=6;g.add(m,m.h);return m});return(f,T,K)=>P.forEach((m,i)=>{const a=i*.8976+T*(1.2+K*3.2),t=i*.45+T*.15,q=f.f?f.f<.3?1-f.f*3.2:(f.f-.3)*7:1,r=(1.95-K*.6-f.b*.2)*q,x=Math.cos(a)*r,y=Math.sin(a)*r;m.position.set(x,y*Math.sin(t)*.9,y*Math.cos(t));m.rotation.set(T*3+i,T*2,0);m.scale.setScalar(f.a*(1+f.b*.5)*(1-f.f*.6));m.h.position.copy(m.position);m.h.scale.setScalar(f.a*(.7+f.b*.7+K*.3));m.h.material.opacity=.7*(1-f.f)})}];
function fxOuvre(r,sce){if(FX&&FX.r===r&&(!sce||FX.sce===sce))return;const S0=sce||sceneT(r);fxFerme();let e=FXM[S0.id];if(!e){const g=new THREE.Group(),u={T:{value:0},K:{value:0},B:{value:0},F:{value:0},A:{value:0},G:{value:-.6},S:{value:0},R:{value:new THREE.Vector2(1,1)}},b=new THREE.Mesh(new THREE.PlaneGeometry(18,18),new THREE.ShaderMaterial({uniforms:u,vertexShader:'varying vec2 v;void main(){v=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:FXC.replace('void main()',LUMC+'void main()')+FS[S0.fs]+FXE,transparent:true,depthTest:false,depthWrite:false,toneMapped:false,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor}));b.position.z=-.9;b.renderOrder=3;b.frustumCulled=false;g.add(b);const m=(typeof S0.ob==='string'?OBS[S0.ob]:S0.ob?FXP[S0.ob]:r<2?FXP[1]:VID)(g);g.traverse(o=>{if(o!==b&&o!==g){o.renderOrder=6;o.frustumCulled=false}});e=FXM[S0.id]={g,u,m,b}}
 EN.M.value=S0.m;EN.C1.value.set(S0.c[0]);EN.C2.value.set(S0.c[1]);FX={...e,r,sce:S0,dt:0,a:0,at:1,k:0,kt:0,b:0,f:0,s:Math.floor(R()*50),n:0,T:R()*20,G:-.6,I:[]};sc.add(e.g);fxF(0)}
function fxFerme(){if(!FX)return;sc.remove(FX.g);FX.I.forEach(i=>sc.remove(i.m));if(FX.o){sc.remove(FX.o);FX.o.material.map.dispose();FX.o.material.dispose()}FX=null}
/* un fantôme géant du monstre se lève derrière la carte : légendaires et mythiques */
function ombreG(k){const r=SP[k].r;if(r<5)return;const f=FX;CR.prep(k,0,0).then(()=>{const i=new Image;i.onload=()=>{if(FX!==f)return;const t=new THREE.Texture(i);t.encoding=THREE.sRGBEncoding;t.needsUpdate=true;const m=f.o=new THREE.Mesh(new THREE.PlaneGeometry(2.7,2.7*i.height/i.width),mFX({map:t,color:RC[r],opacity:0,depthTest:false,depthWrite:false,blending:THREE.AdditiveBlending}));m.renderOrder=4;sc.add(m)};try{i.src=pic(k,0,0)}catch(_){}})}
function fxF(dt){const f=FX;if(!f)return;f.T+=dt;f.dt=dt;const L=Math.min(1,dt*4);f.a+=(f.at-f.a)*Math.min(1,dt*(f.at?5:7));f.k+=(f.kt-f.k)*L;f.b*=Math.exp(-dt*2.6);if(f.f)f.f=Math.min(1,f.f+dt/FINT[f.r]);f.n=H&&H.nt||0;
 if(!f.at&&f.a<.02&&!f.I.length)return fxFerme();
 const P=f.g.position;if(H&&H.ph==='end'){P.copy(V(0,.35,-6).applyMatrix4(cam.matrixWorld));f.G=-1.4;f.kt=.8}else if(H&&H.gb&&(H.st==='chute'||H.st==='tient'||H.st==='clos')){const q=H.gb.position;f.G=-1.09*H.c1;H.st==='chute'?P.lerp(q,Math.min(1,dt*14)):P.copy(q)}else if(H&&mon&&H.D)P.copy(centre()),f.G=-(H.mc||.6);
 /* tant que le monstre est là, l’effet reste derrière lui */const ca=enCarte(),pl=f.g.children[0];pl.material.depthTest=!ca;pl.position.z=ca||!H?-.9:-Math.max(.9,(H.ht||1)*1.3);{const z=H&&H.c1&&/chute|tient|clos/.test(H.st||'')?1.33*H.c1:1;f.z=(f.z||z)+(z-(f.z||z))*Math.min(1,dt*9);f.g.scale.setScalar(f.z);f.G/=f.z}f.g.quaternion.copy(cam.quaternion);const u=f.u;u.T.value=f.T%600;u.K.value=f.k;u.B.value=f.b;u.F.value=f.f;u.A.value=f.a;u.G.value=f.G;u.S.value=f.s%60;ren.getDrawingBufferSize(u.R.value);f.m(f,f.T,f.k);EN.K.value=f.k;EN.B.value=f.b;EN.T.value=f.T%600;{const h=H&&H.gb&&H.gb.ene;if(h){h.visible=enCarte();H.gb.hal.material.opacity=h.visible?.1:.55;EN.A.value=clamp(f.a,0,1)*(H.st==='chute'?.6:1)}}
 if(f.o){const g=f.o;g.position.copy(P).addScaledVector(camU(),.45+f.k*.5).addScaledVector(V(0,0,-1).applyQuaternion(cam.quaternion),.7);g.quaternion.copy(cam.quaternion);g.scale.setScalar(1+f.f*.5);g.material.opacity=f.a*(1-f.f)*(f.k*.3+f.b*.35)}
 f.I=f.I.filter(i=>{i.l+=dt;i.v.y-=9*dt;i.m.position.addScaledVector(i.v,dt);i.m.rotation.x+=dt*9;i.m.rotation.z+=dt*7;i.m.scale.setScalar(Math.max(.01,1-i.l));if(i.l>1){sc.remove(i.m);i.m.material.dispose();return false}return true})}
const enCarte=()=>!!H&&(H.ph==='end'||H.ph==='win'||['chute','tient','clos'].includes(H.st));
/* il apparaît : on devine tout de suite sa rareté */
function fxArrive(k){fxOuvre(SP[k].r);FX.k=FX.kt=.35;FX.b=1;FX.at=.9;const f=FX;setTimeout(()=>{if(FX===f&&!enCarte()){f.at=0;f.kt=0}},1500+SP[k].r*120)}
