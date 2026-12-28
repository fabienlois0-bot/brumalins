/* ================ l’appât ================
   on prend un fruit sous le doigt et on le promène sur l’image : il frémit et le téléphone vibre là où un monstre se cache.
   On le lâche : quelque chose bouge SOUS le décor, le monstre en sort et vient manger. */
let yeuxT=null;
/* deux yeux qui brillent dans l’ombre */
function yeux(c){if(!yeuxT){const q=document.createElement('canvas');q.width=128;q.height=64;const x=q.getContext('2d');for(const X of[36,92]){const g=x.createRadialGradient(X,32,2,X,32,28);g.addColorStop(0,'#fff');g.addColorStop(.45,'#ffffffd0');g.addColorStop(.6,'#ffffff30');g.addColorStop(1,'#fff0');x.fillStyle=g;x.fillRect(X-28,4,56,56);x.globalCompositeOperation='destination-out';x.beginPath();x.ellipse(X,32,3.4,12,0,0,7);x.fill();x.globalCompositeOperation='source-over'}yeuxT=new THREE.CanvasTexture(q)}
 const s=new THREE.Sprite(new THREE.SpriteMaterial({map:yeuxT,color:lcol(c),transparent:true,opacity:0,depthTest:false,depthWrite:false,toneMapped:false}));s.renderOrder=8;return s}
const dirV=(y,p)=>V(-Math.sin(y)*Math.cos(p),Math.sin(p),-Math.cos(y)*Math.cos(p));
/* point de l’écran (0 à 1) vers direction dans le monde, et retour */
function dirDoigt(u,v){return V(u*2-1,1-v*2,.5).unproject(cam).sub(cam.position).normalize()}
const ecranD=d=>{const p=cam.position.clone().add(d).project(cam);return[(p.x+1)/2,(1-p.y)/2,p.z<1]};
/* rien ici, mais des traces mènent ailleurs dans le même coin */
const piste=()=>{if(!su||!SUJ[su])return'';const l=Object.keys(SUJ).filter(s=>s!==su&&SUJ[s][2]===SUJ[su][2]&&LOGIS[s].length&&!visites().k.includes(s)&&CR.hs(hK(s+'.0'+Math.floor(Date.now()/VIDE)),3,1)<.55);return l.length?SUJ[l[Math.floor(R()*l.length)]][0].split(',')[0]:''};

/* ---------- le vrai décor : ses couleurs, et sa matière qui se déforme ---------- */
const MATC={herbe:['#5a9a3a','#79b84a','#3f7a2c'],eau:['#bfe8f4','#8ccfe6','#e8f8ff'],terre:['#7a5638','#94694a','#5a3e28'],pierre:['#8f8a80','#aaa498','#6e6a62'],bois:['#a8764a','#8a5c36','#c49060'],tissu:['#b85a5a','#d88a7a','#8a3e48'],metal:['#aab2bc','#d0d6dc','#7c848e'],carrelage:['#e8eef0','#cfd8dc','#b4c2c8'],poussiere:['#a89c8c','#c4b8a6','#857a6c']};
/* couleurs réelles autour d’un point de l’écran */
function teintes(u,v){if(!ar||!vueC().w)return MATC[ma]||MATC.pierre;try{const{e,w,h}=vueC(),c=teintes.c=teintes.c||document.createElement('canvas');c.width=c.height=6;const x=c.getContext('2d',{willReadFrequently:true}),s=Math.max(LGE/w,HTE/h),q=LGE*.34/s,X=(w-LGE/s)/2+u*LGE/s,Y=(h-HTE/s)/2+v*HTE/s;x.drawImage(e,X-q/2,Y-q/2,q,q,0,0,6,6);const d=x.getImageData(0,0,6,6).data,o=[];for(const i of[14,8,27,21,12,33,3,18])o.push('#'+[0,1,2].map(j=>d[i*4+j].toString(16).padStart(2,'0')).join(''));return o}catch(e){return MATC.pierre}}
/* éclats solides, à la couleur du décor (les étincelles, elles, brillent) */
const DEB={n:64,l:[],m:null,i:0};
function eclat3(p,cs,n=8,v=2,s=.07,U=null){if(!DEB.m){DEB.m=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,0),new THREE.MeshBasicMaterial({toneMapped:false}),DEB.n);DEB.m.frustumCulled=false;for(let i=0;i<DEB.n;i++)DEB.m.setMatrixAt(i,new THREE.Matrix4().makeScale(0,0,0));DEB.m.setColorAt(0,new THREE.Color('#fff'));DEB.g=[DEB.m.material]}
 if(DEB.m.parent!==sc)sc.add(DEB.m);const up=U||V(0,1,0);for(let k=0;k<n;k++){const i=DEB.i=(DEB.i+1)%DEB.n,d=V(R()-.5,R()-.5,R()-.5).multiplyScalar(1.6).addScaledVector(up,.75+R()*.7);DEB.l[i]={p:p.clone(),v:d.multiplyScalar(v),U:up,s:s*(.5+R()*1.1),t:0,d:.55+R()*.5,r:V(R(),R(),R()).normalize(),w:4+R()*9,k:cs===MATC.herbe||ma==='herbe'?2.6:1};DEB.m.setColorAt(i,lcol(cs[ri(cs.length)]).multiplyScalar(.8+R()*.35))}DEB.m.instanceColor.needsUpdate=true}
const mE=new THREE.Matrix4(),qE=new THREE.Quaternion(),sE=new THREE.Vector3();
function eclatF(dt){if(!DEB.m||!DEB.l.length)return;let n=0;for(let i=0;i<DEB.n;i++){const e=DEB.l[i];if(!e)continue;e.t+=dt;e.v.addScaledVector(e.U,-8.5*dt);e.p.addScaledVector(e.v,dt);const k=e.t>=e.d?0:Math.min(1,(e.d-e.t)*5);if(k)n++;qE.setFromAxisAngle(e.r,e.t*e.w);mE.compose(e.p,qE,sE.set(e.s*k,e.s*k*e.k,e.s*k));DEB.m.setMatrixAt(i,mE);if(!k)DEB.l[i]=null}DEB.m.instanceMatrix.needsUpdate=true;if(!n){DEB.l.length=0;sc.remove(DEB.m)}}
/* la bosse : l’image de la caméra se gonfle pour de vrai, comme si quelque chose passait dessous */
let texC=null,texE=null;function texVue(){const{e,w}=vueC();if(!w)return null;if(texE!==e){if(texC)texC.dispose();texE=e;texC=new THREE.Texture(e);texC.minFilter=texC.magFilter=THREE.LinearFilter;texC.generateMipmaps=false}return texC}
/* en 3D : une vraie motte, avec le sol du lieu dessus, et un trou bien noir */
function motte(){const g=new THREE.Group(),so=env.children[0].material,n=40,G=new THREE.CircleGeometry(1,n,0,6.2832),m=new THREE.Mesh(new THREE.RingGeometry(.001,1,n,10),so.clone());m.material.transparent=false;m.material.depthWrite=true;m.material.onBeforeCompile=()=>{};m.material.customProgramCacheKey=()=>'motte';m.material.map=so.map;m.rotation.x=-Math.PI/2;m.castShadow=m.receiveShadow=true;const P=m.geometry.attributes.position,b=P.array.slice();
 const t=new THREE.Mesh(G,new THREE.MeshBasicMaterial({color:'#050302',polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,toneMapped:false}));{const q=G.attributes.position;for(let i=1;i<q.count;i++){const k=.86+Math.sin(i*1.9)*.07+Math.sin(i*4.3)*.06;q.setXY(i,q.getX(i)*k,q.getY(i)*k)}}t.rotation.x=-Math.PI/2;t.position.y=.012;t.renderOrder=1;t.visible=false;g.add(m,t);
 g.maj=(p,s,a,h,tp)=>{g.position.set(p.x,.004,p.z);const U=m.geometry.attributes.uv,re=1/44;for(let i=0;i<P.count;i++){const x=b[i*3],y=b[i*3+1],r=Math.hypot(x,y),k=Math.max(0,1-r),bo=k*k*(3-2*k),z=(bo*.62+Math.exp(-Math.pow((r-.62)/.16,2))*.3*h)*(1+.16*Math.sin(x*7+tp*8)*Math.cos(y*6-tp*7))*a*s*(1-h*.85*(r<.5?1:0));P.setXYZ(i,x*s,y*s,z);U.setXY(i,.5+(p.x+x*s)*re,.5+(-p.z+y*s)*re)}P.needsUpdate=U.needsUpdate=true;m.geometry.computeVertexNormals();m.visible=a>.01;t.visible=h>.02;t.scale.setScalar(s*.56*Math.max(.01,h));ren.shadowMap.needsUpdate=true};
 g.fin=()=>{m.geometry.dispose();m.material.dispose();G.dispose();t.material.dispose()};g.traverse(o=>o.frustumCulled=false);return g}
const finB=o=>{const b=o&&o.b;if(!b)return;sc.remove(b);b.fin?b.fin():(b.geometry.dispose(),b.material.dispose());o.b=null};
function bosse(){if(!ar)return motte();const u={tV:{value:null},F:{value:new THREE.Vector2(1,1)},E:{value:new THREE.Vector4(0,0,1,1)},A:{value:0},T:{value:0},H:{value:0},C:{value:new THREE.Color('#888')},B:{value:0}},m=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,toneMapped:false,vertexShader:'varying vec2 v;varying vec4 c;void main(){v=uv*2.-1.;c=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position=c;}',
fragmentShader:`precision highp float;varying vec2 v;varying vec4 c;uniform sampler2D tV;uniform vec2 F;uniform vec4 E;uniform float A,T,H,B;uniform vec3 C;
float n(vec2 p){return sin(p.x*3.1+T*2.)*sin(p.y*2.7-T*1.3);}
void main(){vec2 p=v;p.x+=n(p*1.4)*.05;p.y=p.y*1.35+.12;float r=length(p),k=1.-smoothstep(0.,1.,r);float h=k*k*(3.-2.*k)*A;
vec2 s=c.xy/c.w*.5+.5,d=p*h*F*.2;d+=vec2(sin(r*17.-T*10.),cos(r*15.-T*9.))*.0035*A*k;vec2 q=(s-d);vec2 w=vec2(E.x+q.x*E.z,E.y+(1.-q.y)*E.w);w.y=1.-w.y;
vec3 t=B>.5?texture2D(tV,w).rgb:C;float g=(p.y*.55-p.x*.28)*(1.-r)*h*2.1;t*=1.+g;t*=1.-.42*A*smoothstep(.62,.8,r)*(1.-smoothstep(.8,1.,r))*(1.-smoothstep(-.35,.75,p.y));
float o=H*(1.-smoothstep(.34,.6,length(vec2(p.x,(p.y+.18)*1.9))+n(p*4.)*.06));t=mix(t,t*.12,o);
gl_FragColor=vec4(t,(1.-smoothstep(.86,1.,r))*min(1.,A*3.));}`}));m.renderOrder=3;if(ar){const k=m.material;k.transparent=false;k.depthTest=false;k.blending=THREE.CustomBlending;k.blendSrc=THREE.SrcAlphaFactor;k.blendDst=THREE.OneMinusSrcAlphaFactor;k.blendSrcAlpha=THREE.OneFactor;k.blendDstAlpha=THREE.OneMinusSrcAlphaFactor;m.renderOrder=-10}m.frustumCulled=false;return m}
function bosseF(m,p,s,a,h=0){if(!m)return;if(m.maj)return m.maj(p,s*.62,a*.85,h,performance.now()/1000%600);const u=m.material.uniforms,t=ar?texVue():null;m.position.copy(p);m.quaternion.copy(cam.quaternion);m.scale.setScalar(s);u.A.value=a;u.H.value=h;u.T.value=performance.now()/1000%600;u.B.value=t?1:0;if(t){t.needsUpdate=true;u.tV.value=t;const{w,h:hh}=vueC(),k=Math.max(LGE/w,HTE/hh),cw=LGE/k/w,ch=HTE/k/hh;u.E.value.set((1-cw)/2,(1-ch)/2,cw,ch);const d=p.distanceTo(cam.position),T=Math.tan(cam.fov*Math.PI/360)*d*2;u.F.value.set(s*2/(T*cam.aspect),s*2/T)}else u.C.value.copy(lcol((MATC[ma]||MATC.pierre)[0]))}

/* ---------- le petit théâtre posé sur le décor ---------- */
/* axe « debout » au point d’ancrage : penché vers toi quand tu filmes le sol */
const debU=(y=H.yA??H.y??0)=>{const a=H.pen||0;return V(-Math.sin(a)*Math.sin(y),Math.cos(a),-Math.sin(a)*Math.cos(y))};
/* tout ce qui accompagne le monstre : ombre de contact, touffes, ronds dans l’eau */
function theatre(cs,ht,hw,hz=hw){const g=new THREE.Group(),r=clamp(hw*.62,.16,1.2);g.r=r;g.ht=ht;g.cs=cs;
 if(!theatre.t){const q=document.createElement('canvas');q.width=q.height=128;const x=q.getContext('2d'),f=x.createRadialGradient(64,64,4,64,64,62);f.addColorStop(0,'rgba(0,0,0,.95)');f.addColorStop(.35,'rgba(0,0,0,.6)');f.addColorStop(.7,'rgba(0,0,0,.18)');f.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=f;x.fillRect(0,0,128,128);theatre.t=new THREE.CanvasTexture(q)}
 const so=lcol(cs[0]).multiplyScalar(.16);g.omb=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.MeshBasicMaterial({map:theatre.t,color:so,transparent:true,opacity:0,depthWrite:false,toneMapped:false}));g.omb.rotation.x=-1.35;g.omb.position.set(0,.012,.02);g.omb.scale.set(r*1.75,r*1.05,1);g.omb.renderOrder=-1;g.add(g.omb);
 /* touffes : elles passent devant ses pieds, à la couleur de ce que tu filmes */
 const bru=['herbe'].includes(ma)||/herbe|feuille|mousse|fougere|lierre|paille|tapis|fourrure|laine|algue/.test(su);if(bru){const n=34,G=new THREE.ConeGeometry(.5,1,3,1);G.translate(0,.5,0);const m=g.tou=new THREE.InstancedMesh(G,new THREE.MeshBasicMaterial({toneMapped:false}),n);m.l=[];for(let i=0;i<n;i++){const a=i*2.4,d=r*(.75+R()*.55),q={x:Math.sin(a)*d,z:Math.abs(Math.cos(a))*d*.75*(i%5?1:-1),h:ht*(.1+R()*.15),w:ht*(.022+R()*.02),a:(R()-.5)*.7,p:R()*6};m.l.push(q);m.setColorAt(i,lcol(cs[ri(cs.length)]).multiplyScalar(.75+R()*.5))}g.add(m)}
 if(ma==='eau'||/eau|goutte|fontaine|evier|piscine|mer|flaque|pluie/.test(su)){g.eau=[0,1,2].map(i=>{const m=new THREE.Mesh(new THREE.RingGeometry(.93,1,48),new THREE.MeshBasicMaterial({color:lcol(cs[2]||'#e8f8ff').lerp(new THREE.Color(1,1,1),.55),transparent:true,opacity:0,depthWrite:false,toneMapped:false,side:2}));m.rotation.x=-1.35;m.position.y=.015;m.renderOrder=2;m.p=i/3;g.add(m);return m})}
 g.bri=/^(metal|carrelage)$/.test(ma)||/verre|ceramique|miroir|vitre|glace|marbre|plastique|ecran/.test(su);g.traverse(o=>o.frustumCulled=false);return g}
function theatreF(g,dt,t,vis,h){if(!g||!H)return;g.position.set(-Math.sin(H.yA)*H.D,H.sk,-Math.cos(H.yA)*H.D);g.rotation.set(-(H.pen||0),H.yA,0,'YXZ');const o=clamp(vis,0,1)*clamp(1-Math.max(0,h)/(g.ht*.9),.25,1),x=(H.dy||0)*H.D;g.omb.material.opacity=o*(ar?LUM.o:.5);g.omb.position.x=x;g.omb.scale.set(g.r*1.75*(1+Math.max(0,h)*.25),g.r*1.05*(1+Math.max(0,h)*.25),1);
 if(g.tou){const m=g.tou;m.l.forEach((q,i)=>{const e=clamp(vis*1.4-i*.01,0,1),b=Math.sin(t*2.1+q.p)*.12+(H.sec||0)*Math.sin(t*30+q.p)*.5;qE.setFromEuler(new THREE.Euler(q.z>0?.28:-.1,0,q.a+b));mE.compose(sE.set(q.x+x,0,q.z).clone(),qE,V(q.w,q.h*e+.0001,q.w));m.setMatrixAt(i,mE)});m.instanceMatrix.needsUpdate=true}
 if(g.eau)for(const m of g.eau){m.p=(m.p+dt*(.42+(H.sec||0)))%1;const s=g.r*(.8+m.p*1.9);m.scale.set(s,s*.62,1);m.position.x=x;m.material.opacity=(1-m.p)*.6*vis}
 H.sec=Math.max(0,(H.sec||0)-dt*1.8)}

/* ses pieds prennent la couleur du sol ; le monstre, lui, reste toujours entier */
const clU=new THREE.Vector3(),clP=new THREE.Vector3(),clW=new THREE.Vector3();
function coupeSol(on){if(!mon)return;const U=debU(),B=mon0();clU.copy(U).transformDirection(cam.matrixWorldInverse);clP.copy(B).applyMatrix4(cam.matrixWorldInverse);const w=-clU.dot(clP)+(on?0:1e3),so=H.so=H.so||lcol(H.cs[0]),f=ar&&!/^(metal|carrelage)$/.test(ma)?.6:0;mon.userData.mats.forEach(m=>{const u=m.userData.U;u.uCp.value.set(clU.x,clU.y,clU.z,w);u.uSo.value.set(so.r,so.g,so.b,on?f:0)});
}

/* ---------- la lumière de la pièce : le monstre prend la même, en continu ---------- */
const LUM={o:.5,t:0,c:new THREE.Color(1,1,1),m:new THREE.Color(.5,.5,.5),l:.5,x:0,y:.4,c2:new THREE.Color(1,1,1),m2:new THREE.Color(.5,.5,.5),l2:.5,x2:0,o2:.5};
function lumiere(dt,force){if(!ar)return;LUM.t-=dt;if((LUM.t<0||force)&&vueC().w){LUM.t=.45;try{const c=LUM.cv=LUM.cv||Object.assign(document.createElement('canvas'),{width:16,height:20}),x=c.getContext('2d',{willReadFrequently:true}),{e,w,h}=vueC(),s=Math.max(LGE/w,HTE/h);x.drawImage(e,(w-LGE/s)/2,(h-HTE/s)/2,LGE/s,HTE/s,0,0,16,20);const d=x.getImageData(0,0,16,20).data;let r=0,g=0,b=0,L=0,gx=0,mi=0,mxx=0;const l=[];for(let i=0;i<320;i++){const R0=d[i*4]/255,G0=d[i*4+1]/255,B0=d[i*4+2]/255,q=R0*.3+G0*.59+B0*.11;r+=R0;g+=G0;b+=B0;L+=q;gx+=q*(i%16-7.5);l.push(q)}l.sort((a,z)=>a-z);r/=320;g/=320;b/=320;L/=320;mi=l[16];mxx=l[304];LUM.l2=L;LUM.x2=clamp(gx/320/Math.max(.05,L)*1.4,-1,1);LUM.m2.setRGB(r,g,b).convertSRGBToLinear();
  /* teinte de la lumière : les parties claires de l’image, adoucies */const k=1/Math.max(.02,(r+g+b)/3);LUM.c2.setRGB(clamp(1+(r*k-1)*.55,.6,1.5),clamp(1+(g*k-1)*.55,.6,1.5),clamp(1+(b*k-1)*.55,.6,1.5));LUM.o2=clamp(.22+(mxx-mi)*.62,.28,.78)}catch(e){}if(force){LUM.c.copy(LUM.c2);LUM.m.copy(LUM.m2);LUM.l=LUM.l2;LUM.x=LUM.x2;LUM.o=LUM.o2}}
 const k=Math.min(1,dt*2.5);LUM.c.lerp(LUM.c2,k);LUM.m.lerp(LUM.m2,k);LUM.l+=(LUM.l2-LUM.l)*k;LUM.x+=(LUM.x2-LUM.x)*k;LUM.o+=(LUM.o2-LUM.o)*k;arL=.55+LUM.l*3.1;key.intensity=arL;key.color.copy(LUM.c);rim.color.copy(LUM.c).lerp(LUM.m,.35);rim.intensity=.35+LUM.l*1.1;if(sc.fog)sc.fog.color.copy(LUM.m)}

/* ---------- le fruit dans la main ---------- */
var AP=null;const dispoF=i=>i===0||(S.fr[i]||0)>0,doigtA=()=>AP&&AP.st==='doigt';
function fruitG(i){const g=new THREE.Group();fruit3(g,i,0,0,0,.5);const b=new THREE.Box3().setFromObject(g),s=b.getSize(V(0,0,0)),c=b.getCenter(V(0,0,0)),q=new THREE.Group();g.position.copy(c).multiplyScalar(-1);q.add(g);q.k=1/Math.max(s.x,s.y,s.z);q.bas=s.y*.5*q.k;q.traverse(o=>{o.frustumCulled=false;if(o.isMesh)o.castShadow=true});const h=spr('#ffffff',2.4,0);h.renderOrder=4;q.add(h);q.h=h;q.scale.setScalar(.001);return q}
function vireAP(){if(!AP)return;finB(AP);for(const o of[AP.g,AP.y])if(o)sc.remove(o);AP=null;$('tac').hidden=true;$('apb').hidden=true;for(const i of['vid','pho'])$(i).style.transform=''}
function mainF(i){if(AP&&AP.g)sc.remove(AP.g);if(i==null)i=dispoF(S.ap||0)?S.ap||0:0;const o=AP||{};AP=o;o.pg=null;o.i=i;o.g=fruitG(i);o.st='main';o.s=0;o.c=0;o.be=.4;o.jo=0;sc.add(o.g);apUI()}
function apUI(){const v=!!AP&&!!H&&H.ph==='scan'&&!PGV&&(AP.st==='main'||AP.st==='doigt'),b=$('apb');b.hidden=!v||!!AP.pg||FR.filter((_,i)=>dispoF(i)).length<2;if(!b.hidden)b.innerHTML=fru(AP.i)+'<b>'+(S.fr[AP.i]?'x '+S.fr[AP.i]:'∞')+'</b>';$('tac').hidden=!v}
$('apb').onclick=()=>{if(!AP||AP.st!=='main')return;wake();for(let q=1;q<10;q++){const i=(AP.i+q)%10;if(dispoF(i)){S.ap=i;SON.ui('graine');mainF(i);break}}};
/* où le monstre se cache : contre un bord bien visible de l’image */
function coinV(r){const W=22,Hh=Math.round(W*HTE/LGE);let l=[];try{const{e,w,h}=vueC(),c=document.createElement('canvas');c.width=W;c.height=Hh;const x=c.getContext('2d'),s=Math.max(LGE/w,HTE/h);x.drawImage(e,(w-LGE/s)/2,(h-HTE/s)/2,LGE/s,HTE/s,0,0,W,Hh);const d=x.getImageData(0,0,W,Hh).data,L=i=>d[i*4]*.3+d[i*4+1]*.6+d[i*4+2]*.1;for(let y=2;y<Hh-2;y++)for(let X=2;X<W-2;X++){const u=(X+.5)/W,v=(y+.5)/Hh;if(u<.12||u>.88||v<.2||v>.7||Math.hypot(u-.5,(v-.46)*1.4)<.13)continue;const i=y*W+X;l.push([Math.abs(L(i+1)-L(i-1))+Math.abs(L(i+W)-L(i-W))+R()*9,u,v])}}catch(e){}
 l.sort((a,b)=>b[0]-a[0]);const n=Math.max(1,l.length*.22|0),q=l[Math.floor(R()*n)];return q?[q[1],q[2]]:[R()<.5?.24:.76,.34+R()*.26]}
/* un nid : ce lieu a (ou n’a pas) un habitant */
function nid(K,bon){const o={K,bon,t:H.t,ma,ob,su,pl};if(bon){o.k=habM();CR.prep(o.k[0],stage(o.k[2]),0).then(()=>o.pr=1);const r=SP[o.k[0]].r,deb=S.mon.length<2;if(ar){let[u,v]=coinV(r);if(gy&&r>3&&!deb)u+=(u<.5?-1:1)*.55;o.u=[u,v];o.d=dirDoigt(u,v)}}H.nid=o;return o}
const nidD=()=>{const n=H&&H.nid;if(!n||!n.bon)return null;return n.o?V(n.o.x,(n.o.h||.5)-1.6,n.o.z).normalize():gy||!ar?n.d:n.u?dirDoigt(...n.u):n.d};
/* de 0 (loin) à 1 (dessus) */
function chaud(d){if(EXP&&!ar){let b=0;for(const o of EXP.l){if(o.fait)continue;if(!o.nid)nidE(o);if(!o.nid.bon&&!o.f)continue;const c=1-clamp((d.angleTo(V(o.x,o.h-1.6,o.z).normalize())-.09)/.62,0,1);if(c>b){b=c;H.nid=o.nid}}return b}const n=nidD();return n?1-clamp((d.angleTo(n)-.07)/.55,0,1):0}
/* lieux en 3D : chaque objet a son habitant, ou personne */
function nidE(o){const z=[ma,ob,su,pl,vrai];ma=o.ma;ob=o.ob;su=o.su;pl=EXP.pl;vrai=!!ob;const s=cible&&SP[cible.k];o.nid={K:'',o,ma,ob,su,pl,bon:o.f?false:s?plait(cible.k):occupe()&&spawns().length>0};if(o.nid.bon){o.nid.k=habM();o.nid.t=0}[ma,ob,su,pl,vrai]=z}

/* ---------- chercher : une image de la caméra après l’autre, en silence ---------- */
async function veille(){if(CA||CC||!ar||H.bz||H.t<H.nx||!vueC().w||!AP||PGV||AP.st==='vol'||AP.st==='pose'&&(H.nid||AP.pg))return;const h=H,ok=()=>H===h&&H.ph==='scan'&&ar&&mode==='hunt',g=cadre(8,.8);
 if(H.sg&&oui(g,H.sg)>34){H.vt={};if(window.OUBLIE)OUBLIE()}H.sg=g;H.bz=1;const d=performance.now();let s=0;try{s=await lire()}catch(e){}if(!ok())return;H.bz=0;H.nx=H.t+Math.max(.22,(performance.now()-d)/500);if(s===null){H.nx=H.t+.5;return}
 const z=[ma,ob,pl,su,vrai],K=surF?'feuille':su||ma+ob;H.vt[K]=(H.vt[K]||0)+(s?1.5:.8);if(H.vt[K]<2.4)return;
 /* aucune photo ne quitte le téléphone pendant la chasse */if(false&&smp&&!s&&!window.VOIR&&(H.nc||0)<14&&H.t-(H.cl??-99)>4){H.bz=1;await confirme();H.bz=0;if(!ok())return}else[ma,ob,pl,su,vrai]=z;H.vt={};H.lu=1;H.nx=H.t+1;
 if(surF){if(AP.st==='main'&&magie()){H.nid=null;return papier()}H.nid={K,bon:false};return}
 const n=H.nid,f=V(0,0,0);cam.getWorldDirection(f);if(n&&n.K===K&&(!n.bon||!gy||n.d.angleTo(f)<.75))return;if(doigtA()&&n&&n.bon&&H.t-n.t<6)return;
 const bon=cible?plait(cible.k):S.mon.length<2&&spawns().length>0||occupe()&&spawns().length>0;nid(K,bon);if(bon&&AP.st==='main'&&!AP.pg){const vc=cachoir();if(vc&&!(ccPret()&&/^(canape|lit)$/.test(ob||su)))return cacDebut(H.nid,vc);if(vc||(S.cc||0)<3||CR.hs(hK(K+tranche()),7,3)<.72)ccEssai(H.nid);AP.jo=1;{const d=nidD();if(d)SON.touche(matS(),.35,{pos:cam.position.clone().addScaledVector(d,4),sourd:1400})}if(!S.apn)say(AIDE[0])}else if(!bon&&cible)say(matN()+' : il aime '+aime(cible.k))}
const AIDE=['Prends le fruit et promène-le : il vibre près d’un monstre','Ça chauffe… plus près !','Il est là ! Lâche le fruit'];

/* une image de plus pour le fruit */
function appatF(dt,t){if(!AP)mainF();if(PGV&&ar)return pgCherche(dt,t);if(CA&&cacF(dt,t)||CC&&ccF(dt,t))return;ccCharge();const o=AP,g=o.g,p=g.position;o.s+=dt;if(!EXP&&!ar)return;const q=clamp(o.s*5,0,1);let c=0;
 if(o.st==='main'||o.st==='doigt'){const tk=o.st==='doigt',w=V(0,-.5,-1.35);if(tk){const[x,y]=o.p;w.x=(x/LGE*2-1)*1.35*Math.tan(cam.fov*Math.PI/360)*cam.aspect;w.y=(1-(y-62)/HTE*2)*1.35*Math.tan(cam.fov*Math.PI/360)}else w.y+=Math.sin(t*2.6)*.014;
  if(tk&&!o.pg){c=chaud(dirDoigt(o.p[0]/LGE,(o.p[1]-62)/HTE))}o.c+=(c-o.c)*Math.min(1,dt*11);c=o.c;
  /* un battement : vibration, choc du fruit, coup sourd ; de plus en plus serré */
  if(tk){o.be-=dt;if(o.be<0&&(c>.06)){o.be=.07+1.0*Math.pow(1-c,1.6);TACT.coup(c);o.jo=1;SON.carte.bat(c)}
   const n=nidD();if(n&&H.nid&&H.nid.k&&c>.05)SON.antre(H.nid.k[0],cam.position.clone().addScaledVector(n,4),c,matS(),dt);if(n&&c>.62){const P=cam.position.clone().addScaledVector(n,5);if(R()<dt*(c-.6)*30)eclat3(P,teintes(...ecranD(n)),1,1.1,.05);if(!o.y){o.y=yeux(SP[H.nid.k[0]].r>3?RC[SP[H.nid.k[0]].r]:'#fff2b0');sc.add(o.y)}o.y.position.copy(P).addScaledVector(V(0,1,0).applyQuaternion(cam.quaternion),.42)}
   if(!S.apn||S.apn<3){const a=c>.86?2:c>.45?1:0;if(!o.pg&&o.ai!==a&&(H.nid&&H.nid.bon)){o.ai=a;say(AIDE[a])}}}
  if(o.y){const cl=Math.sin(t*1.7)>.93?.06:1,v=tk?clamp((c-.7)/.2,0,1):0;o.y.material.opacity+=(v-o.y.material.opacity)*Math.min(1,dt*8);o.y.scale.set(.5,.25*cl,1)}
  o.jo=Math.max(0,o.jo-dt*7);const j=o.jo*(.25+c)*(calm?.3:1);p.lerp(w.applyMatrix4(cam.matrixWorld),tk?1:Math.min(1,dt*(o.s<.3?60:26)));p.add(V((R()-.5)*.03*j,(R()-.5)*.03*j,0));g.scale.setScalar(g.k*(.17+(tk?.02:0)+.03*j)*q);g.quaternion.copy(cam.quaternion).multiply(qE.setFromEuler(new THREE.Euler(.25+Math.sin(t*2)*.06,t*.7,Math.sin(t*46)*.38*j)));g.h.material.opacity=tk?.12+c*.5:.1;g.h.material.color.set(c>.8?'#ff6a2a':c>.4?'#ffd04a':'#ffffff');
  $('lhi').hidden=!((S.apn||0)<3&&!tk&&o.s>1.2&&H.nid&&H.nid.bon);return}
 g.h.material.opacity=0;
 if(o.st==='vol'){const u=Math.min(1,o.s/o.T),P=o.a.clone().lerp(o.z,u).addScaledVector(V(0,1,0).applyQuaternion(cam.quaternion),Math.sin(u*Math.PI)*o.L);p.copy(P);g.rotation.set(o.s*9,o.s*4,0);g.scale.setScalar(g.k*(o.t0+(o.t1-o.t0)*u));if(u>=1)atterrit();return}
 if(o.st==='retour'){const u=Math.min(1,o.s/.55);p.copy(o.a).lerp(V(0,-.5,-1.35).applyMatrix4(cam.matrixWorld),u*u*(3-2*u)).add(V(0,Math.sin(u*Math.PI)*.8,0));g.rotation.x=o.s*12;g.scale.setScalar(g.k*(o.t1+(.17-o.t1)*u));if(u>=1){o.st='main';o.s=1;apUI()}return}
 if(o.st==='pose'){placeF(dt,t);if(o.pg)return pgPoseC(dt,t);
  /* personne n’a encore été reconnu : on regarde ce qu’il y a dessous */
  if(H.ph==='scan'){const n=H.nid;if(n&&n.bon&&(n.pr||o.s>9))return arrive();if(o.s>(ar&&!H.lu?6:2.3)&&!(n&&n.bon)){say(cible?'Il aime : '+aime(cible.k):fouille()?'Tu as déjà fouillé ici. Va ailleurs !':'Aucun monstre caché ici. Lance ton fruit ailleurs !');SON.ui('chut');H.nid=null;H.sg=null;H.nx=H.t+.8;retourF()}}}}
function retourF(){const o=AP;o.st='retour';o.s=0;o.a=o.g.position.clone();ANC.fige=false;H.dir=null;H.D=null;if(FILM)$('vid').play().catch(()=>{});SON.ui('prend')}
/* le fruit posé sur le décor, ancré comme le monstre */
function placeF(dt,t){const o=AP,g=o.g;if(H.D==null)return;const U=debU(H.yA),b=V(-Math.sin(H.yA)*H.D,H.sk,-Math.cos(H.yA)*H.D),X=V(Math.cos(H.yA),0,-Math.sin(H.yA)),Z=X.clone().cross(U);o.r+=((o.r1||0)-o.r)*Math.min(1,dt*6);o.vy-=9*dt;o.h+=o.vy*dt;if(o.h<0){o.h=0;if(o.vy<-1.1){o.vy*=-.42;SON.touche(matS(),.4,{pos:b});eclat3(b,o.cs,3,1.2,.045,U)}else o.vy=0}
 const T=o.t1*(o.reste??1),ec=1-clamp(-o.vy*.02,0,.2);g.position.copy(b).addScaledVector(U,g.bas*o.t1*(o.reste??1)+o.h).addScaledVector(X,o.x||0).addScaledVector(Z,o.r);g.rotation.set(-(H.pen||0),H.yA,0,'YXZ');g.rotateY(.5);g.rotateX(o.r*4+(o.tr||0)*Math.sin(t*40)*.2);g.scale.set(g.k*T/ec,g.k*T*ec,g.k*T/ec)}
/* on lâche : le fruit tombe là où tu le montres ; un petit coup de doigt l’envoie plus loin */
function lacheF(){const o=AP,l=o.tr0||[],n=l.length,a=l[Math.max(0,n-5)],b=l[n-1];let x=o.p[0],y=o.p[1]-62,vx=0,vy=0;if(a&&b&&b[2]-a[2]>12){vx=(b[0]-a[0])/(b[2]-a[2]);vy=(b[1]-a[1])/(b[2]-a[2])}
 if(y>HTE*.72&&vy>-.35){o.st='main';o.s=1;o.c=0;$('lhi').hidden=true;return apUI()}
 x=clamp(x+vx*170,LGE*.08,LGE*.92);y=clamp(y+vy*170,HTE*.16,HTE*.8);const u=x/LGE,v=y/HTE;let d=dirDoigt(u,v);o.uv=[u,v];S.apn=(S.apn||0)+1;save();if(o.y){sc.remove(o.y);o.y.material.dispose();o.y=null}say('');
 if(EXP&&!ar){let b0=null,bd=.4;for(const e of EXP.l){if(e.fait)continue;const g=d.angleTo(V(e.x,e.h-1.6,e.z).normalize());if(g<bd){bd=g;b0=e}}o.e=b0;const y0=Math.atan2(-d.x,-d.z),p=Math.asin(d.y);if(b0){H.yA=Math.atan2(-b0.x,-b0.z);H.D=3.5}else{H.yA=y0;H.D=clamp(1.6/Math.tan(Math.max(.16,-p)),2.2,6)}H.sk=0;H.pen=0;H.dir=null;o.z=V(-Math.sin(H.yA)*H.D,.1,-Math.cos(H.yA)*H.D);o.t1=.34;H.nid=b0?b0.nid||(nidE(b0),b0.nid):null}
 else{if(!gy&&FILM)$('vid').pause();if(ANC.pret()&&!PHO){ANC.pose(u,v);ANC.fige=true}H.dir=d.clone();H.A=5.6;H.ds=0;H.mc=0;poseA(1);o.z=cam.position.clone().addScaledVector(d,5.6);o.t1=clamp(2*5.6*Math.tan(part((H.nid&&H.nid.k||['galetin'])[0])*62*Math.PI/360)*.34,.16,.42)}
 if(o.pg){H.nid=null;pgLache()}o.cs=teintes(u,v);o.a=o.g.position.clone();o.t0=.17;o.L=.55+o.a.distanceTo(o.z)*.08;o.T=.5+o.a.distanceTo(o.z)*.035;o.st='vol';o.s=0;o.r=o.r1=0;o.x=0;o.reste=1;SON.carte.lance(.5,0,u*1.6-.8);buzz(12);apUI();$('lhi').hidden=true}
function atterrit(){const o=AP;o.st='pose';o.s=0;o.h=.02;o.vy=2.1;const U=debU(H.yA);eclat3(o.z,o.cs,10,1.7,.06,U);SON.touche(matS(),.85,{pos:o.z});SON.touche('mou',.35,{pos:o.z});buzz(22);if(EXP&&!ar){const e=o.e;if(e){e.fait=1;if(e.f){S.fm=1;save();SON.ui('etoile');buzz([30,40,90]);vireAP();return papier()}H.nid=e.nid;[ma,ob,su,pl]=[e.ma,e.ob,e.su,EXP.pl];vrai=!!ob;if(e.nid.bon)CR.prep(e.nid.k[0],stage(e.nid.k[2]),0).then(()=>e.nid.pr=1)}}else H.nx=Math.min(H.nx,H.t)}

/* ---------- il arrive par-dessous ---------- */
function arrive(){const o=AP,n=H.nid;[ma,ob,su,pl]=[n.ma??ma,n.ob??ob,n.su??su,n.pl??pl];const D=nidD(),dir=H.dir,ds=H.ds,yA=H.yA,DD=H.D,sk=H.sk,pen=H.pen;if(!o.b&&!SC){o.b=bosse();sc.add(o.b)}rencontre(n.k,{dir,ds,yA,D:DD,sk,pen});const r=SP[n.k[0]].r;H.dep=D?D.clone():H.dir?H.dir.clone():V(-Math.sin(yA),-.3,-Math.cos(yA));H.arr=[0,0,1,1,2,2,3][r];if(novice())H.arr=0;H.u=0;H.ha=H.arr?.25+R()*.2:9;H.pe=0;H.agi=0;H.q0=cam.quaternion.clone();expUI();if(EXP)for(const e of EXP.l)e.g.visible=e===o.e}
/* la bosse avance vers le fruit, s’arrête, écoute, repart */
function vientF(dt,t){const o=AP;if(!o){/* le fruit n’est plus là : il se montre quand même */if(H.pr0){H.ph='monte';H.t=0;H.mt={n:0,s:.05,no:-1};SON.antre(null)}return}const b=o.b,no=novice();theatreF(H.g0,dt,t,0,0);
 if(gy&&!no){const w=2*Math.acos(Math.min(1,Math.abs(cam.quaternion.dot(H.q0))))/Math.max(dt,.008);H.q0.copy(cam.quaternion);H.agi=Math.max(0,H.agi+(w>1.9?dt*3:-dt*.6));if(H.agi>.75){H.agi=0;H.pe++;H.stop=1.1;H.u=Math.max(0,H.u-.3);say(H.pe>2?'':'Doucement, il a peur !');SON.voix(H.kk,'peur',{v:.7,pos:o.b?o.b.position:null,sourd:1900});if(H.pe>2){say('Il a eu peur !');if(!cible)vider();finB(o);const c=H.w||[];c.forEach(w=>sc.remove(w));free(mon);mon=null;const k=o;H={ph:'scan',t:0,nx:2,vt:{},ch:0};k.st='main';k.s=1;ANC.fige=false;apUI();if(FILM)$('vid').play().catch(()=>{});return}}}
 const sp=no?.75:.55-SP[H.kk].r*.02;if(H.stop>0)H.stop-=dt;else{H.u=Math.min(1,H.u+dt*sp);if(H.arr>0&&H.u>H.ha){H.arr--;H.ha=H.u+.15+R()*.3;H.stop=.5+R()*.55;if(R()<.6)o.tr=1}}
 const B=mon0(),A=cam.position.clone().addScaledVector(H.dep,H.dir?5.6*Math.exp(-(H.ds||0)):B.distanceTo(cam.position)),P=A.lerp(B,H.u*H.u*(3-2*H.u)),m=H.stop>0?0:1;P.addScaledVector(camR(),Math.sin(H.u*13)*.16*(1-H.u));
 const s=H.ht*(.62+.12*Math.sin(t*9)*m);if(b)bosseF(b,P,s*1.25,.85*clamp(H.t*4,0,1)*(1+Math.sin(t*22)*.08*m));if(m&&R()<dt*14)eclat3(P,H.cs,1,1.2,.045,debU(H.yA));o.tr=Math.max(0,(o.tr||0)-dt*1.2);H.sec=Math.max(H.sec||0,H.u*.5*m);SON.antre(H.kk,P,.3+H.u*.6*(m?1:.35),matS(),dt);
 if((o.be-=dt)<0){o.be=.6-.42*H.u;TACT.coup(.25+H.u*.75);SON.carte.bat(.3+.6*H.u);if(m)H.choc=.03}
 if(H.u>=1&&H.pr0){H.ph='monte';H.t=0;H.mt={n:0,s:.05,no:-1};SON.antre(null)}}
/* ---------- la lumière monte : blanc, vert, bleu, violet, or… on ne sait jamais où elle s’arrête ---------- */
let LU=null;function lueurO(){if(!LU){const u={T:{value:0},K:{value:0},B:{value:0},N:{value:0},P:{value:new THREE.Vector4(0,0,1,1)},C:{value:new THREE.Color()},H:{value:0}};
 const m=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial({uniforms:u,transparent:true,depthTest:false,depthWrite:false,toneMapped:false,fog:false,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,vertexShader:'varying vec2 v;void main(){v=uv*2.-1.;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`precision highp float;varying vec2 v;uniform float T,K,B,N,H;uniform vec4 P;uniform vec3 C;
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1.,0.)),f.x),mix(h2(i+vec2(0.,1.)),h2(i+vec2(1.,1.)),f.x),f.y);}
vec3 hu(float a){return .5+.5*cos(6.2831*(a+vec3(0.,.33,.67)));}
void main(){vec2 p=(v-P.xy)*vec2(P.z,1.)/P.w;float r=length(p*vec2(1.,2.6)),x=abs(p.x),up=smoothstep(-.12,.1,p.y);vec3 c0=mix(C,hu(p.y*.25+p.x*.2-T*.35)*1.1,H),c=vec3(0.);
float w=.1+.3*K+B*.22,n=n2(vec2(p.x*7.,p.y*1.6-T*5.)),n3=n2(vec2(p.x*17.+4.,p.y*.7-T*8.));
c+=c0*exp(-x/w)*up*(.55+.75*n)*K*1.25;c+=mix(c0,vec3(1.),.75)*exp(-x*x/(w*w*.12))*up*(.6+.5*n3)*K;
c+=mix(c0,vec3(1.),.4)*step(.72,n3)*exp(-x/(w*1.7))*up*K*.5;
c+=c0*exp(-r*1.7)*(.5*K+B);c+=mix(c0,vec3(1.),.4)*exp(-pow((r-(1.-B)*2.8)*6.,2.))*B;
float e=smoothstep(.35,1.35,length(v*vec2(.92,.8)));c+=c0*e*(.16*K+.4*B);
float k=max(N,.62*K*smoothstep(.0,1.2,length(p)));c*=1.-N;gl_FragColor=vec4(min(c,vec3(1.3)),clamp(k,0.,.94));}`}));m.frustumCulled=false;m.renderOrder=6;LU={m,u,k:0}}
 if(LU.m.parent!==sc)sc.add(LU.m);return LU}
const lueurV=()=>{if(LU){sc.remove(LU.m);LU.k=0;LU.u.K.value=LU.u.B.value=LU.u.N.value=0}};
function lueurF(dt,k,n){const l=LU;if(!l||!l.m.parent)return;const u=l.u,B=mon0(),q=B.clone().project(cam),e=B.clone().addScaledVector(camU(),H.ht).project(cam);u.T.value=(u.T.value+dt)%600;u.P.value.set(q.x,q.y,cam.aspect,Math.max(.12,Math.abs(e.y-q.y))*1.35);u.K.value+=(k-u.K.value)*Math.min(1,dt*(k?9:3.4));u.N.value+=(n-u.N.value)*Math.min(1,dt*(n?16:5));u.B.value*=Math.exp(-dt*3.6);if(!k&&!n&&u.K.value<.015&&u.B.value<.02&&u.N.value<.02)lueurV()}
function monteF(dt,t){const o=AP,M=H.mt,r=SP[H.kk].r,B=mon0(),U=debU();if(o&&o.cc)mon.visible=true,H.vis=1;M.s-=dt;if(o&&o.b)bosseF(o.b,B.clone().addScaledVector(U,.02),H.ht*.9,.55+.3*M.n/6+.1*Math.sin(t*34));
 if(M.n<r){if(M.s<=0){const n=++M.n,l=lueurO(),c=PKC[n];l.u.C.value.set(c);l.u.B.value=1;l.u.H.value=n>5?1:0;M.k=.3+.7*n/6;M.s=n===r?(r<4?.24:.42):[0,.2,.24,.3,.38,.46][n];SON.pack.cran(n,r);buzz(n<4?[12+n*9]:[30,20,40+n*8]);H.choc=.05+n*.035;H.sec=1;
   VFX.onde(B,c,H.ht*(.9+n*.18),{sol:1,vie:.6});VFX.e('etincelle',5+n*4,B,2+n*.5,[c,'#ffffff'],{d:U,cone:.45,r:H.ht*.4,vie:.8,t:[H.ht*.2,.02]});VFX.e('braise',6+n*3,B,1.6+n*.3,[c,'#ffffff'],{d:U,cone:.2,r:H.ht*.6,g:-1,vie:1.1,t:[H.ht*.05,H.ht*.08]});eclat3(B,H.cs,4+n*2,1.4+n*.25,.06,U)}}
 else if(M.s<=0){if(r>3&&M.no<0){M.no=[.45,.65,1][r-4];M.s=M.no;SON.pack.noir(r)}else return monteFin()}
 const no=M.no>0;if(no&&(M.bt=(M.bt||0)-dt)<0){M.bt=.26;SON.pack.coeur(1-M.s/M.no);buzz(26)}if(M.k&&R()<dt*(10+M.n*9)&&!no)VFX.e('trait',1,B,3+M.n*.5,[PKC[M.n],'#ffffff'],{d:U,cone:.05,r:H.ht*.45,vie:.5,t:[H.ht*.05,.01],st:.3});lueurF(dt,no?.12:M.k||0,no?.9:0)}
function monteFin(){const o=AP,r=SP[H.kk].r,B=mon0(),U=debU(),c=PKC[r];H.ph='show';H.t=0;H.sty=o&&o.cc?'vu':o&&o.amb?'jaillit':sortieDe(H.kk);H.sp0=0;if(o){o.r1=H.ht*.42+.12;o.vy=1.9}H.choc=.14+r*.05;buzz(r<4?[20,30,50]:[60,30,60,30,140]);if(LU){LU.u.B.value=1.2;LU.u.N.value=0}
 const L=r>5?['#ff4a5a','#ffb03a','#ffe45a','#5af08a','#5ad8ff','#8a7aff','#ff7af0']:[c,'#ffffff'];VFX.flash(B,'#ffffff',H.ht*(2+r*.5),{vie:.25});for(let n=0;n<1+(r>>1);n++){VFX.onde(B,n%2?'#ffffff':c,H.ht*(1.4+n*.6),{sol:1,vie:.7,at:n*.09});if(r>2)VFX.onde(B.clone().addScaledVector(U,H.ht*.5),c,H.ht*(1.2+n*.5),{vie:.6,at:n*.1})}VFX.e('trait',8+r*8,B,3+r*.8,L,{d:U,cone:.9,fr:2,vie:.6,t:[H.ht*.07,.01],st:.32});if(r>3)VFX.e('eclat',r*5,B,4+r*.3,L,{d:U,cone:.7,g:7,vie:1.1,m:2,sp:9,t:[H.ht*.12,.04],add:.2,ch:.4});if(r===4||r===6)for(let i=0;i<4;i++)VFX.eclair(B.clone().addScaledVector(U,5).addScaledVector(camR(),(R()-.5)*3),B,r>5?L[i*2]:c,{w:H.ht*.12,vie:.35,at:i*.09});
 SON.theme(r,.05);if(r>2){annC(r,1);const b=$('atr');setTimeout(()=>{if(H&&H.ph!=='win'&&b.dataset.a)b.hidden=true},1500+r*150)}ficheS(1)}
/* sa fiche : nom, types, points de combat */
function ficheS(v){const b=$('pcs');b.hidden=!v;if(!v||!H||!H.m)return;const s=SP[H.kk],p=pc(H.m);b.style.setProperty('--r',RC[s.r]);b.className=(H.cos?'cos ':'')+'r'+s.r;b.innerHTML=emb(s.r)+'<div><small>PC</small><b>0</b></div><p>'+s.el.map(e=>'<i style="--c:'+EL[e].c+'">'+ico(e)+'</i>').join('')+s.n+(vu(H.kk)?'':' <u>Nouveau</u>')+'</p>';const q=b.querySelector('b'),t0=performance.now(),f=()=>{const u=Math.min(1,(performance.now()-t0)/900);q.textContent=nb(Math.round(p*(1-Math.pow(1-u,3))));if(u<1&&!b.hidden)setTimeout(f,40)};f()}

const mon0=()=>V(-Math.sin(H.yA)*H.D,H.sk,-Math.cos(H.yA)*H.D);
/* chacun sort à sa manière */
const SOR=['jaillit','grimpe','guette','perce','vrille'];
function sortieDe(k){const u=mon.userData;if(u.fl)return'vrille';let i=3;for(const c of k)i=Math.imul(i,31)+c.charCodeAt(0)|0;const a=u.an?u.an.a:'';return a==='plante'||a==='dort'?'perce':a==='nerveux'||a==='furtif'?'guette':a==='lourd'||a==='gelee'?'grimpe':SOR[Math.abs(i)%4]}
const DUS={jaillit:1.35,grimpe:2,guette:2.5,perce:1.7,vrille:1.6,vu:1.05};
/* hauteur, taille et rotation pendant la sortie : il jaillit tout petit et tout entier, jamais coupé par le sol */
function sortieF(dt,t){const o=AP,n=H.sty||'jaillit',D=DUS[n],p=Math.min(1,H.t/D),ht=H.ht*1.12,U=debU(),B=mon0();let h=0,k=1,ry=0,rx=0,g=1;const el=x=>x<=0?.001:x>=1?1:1+Math.pow(2,-9*x)*Math.sin((x*9-.75)*2.09),po=(a,b)=>{const x=clamp((p-a)/(b-a),0,1);return x*x*(3-2*x)};
 /* il saute en l’air en grandissant et retombe sur ses pattes */
 if(n==='jaillit'){const v=clamp(p/.72,0,1);g=.04+.96*po(0,.3);h=Math.sin(v*Math.PI)*ht*.95;ry=po(.04,.7)*6.283*(H.kk.length%2?1:-1);k=1+.22*Math.sin(clamp(p/.3,0,1)*3.14)-Math.sin(clamp((p-.72)/.2,0,1)*3.14)*.3}
 /* il gonfle en trois bonds : petit, moyen, énorme */
 else if(n==='grimpe'){const j=p<.3?0:p<.6?1:2,q=clamp((p-j*.3)/(j<2?.26:.34),0,1);g=[.04,.36,.64][j]+([.36,.64,1][j]-[.04,.36,.64][j])*el(q);h=Math.sin(q*3.14)*ht*[.1,.16,.26][j];rx=.12*Math.sin(p*30)*(1-p);mon.userData.att=.5*(po(.6,.7)-po(.9,1))}
 /* tout petit, il regarde à gauche, à droite… et BOUM */
 else if(n==='guette'){g=.04+.3*el(p/.16)+(p>.58?.66*el((p-.58)/.3):0);h=p<.16?Math.sin(p/.16*3.14)*ht*.16:p>.58?Math.sin(clamp((p-.58)/.3,0,1)*3.14)*ht*.5:0;ry=1.1*(po(.2,.26)-2*po(.34,.42)+po(.5,.56))}
 /* il pousse comme une plante, en se tortillant */
 else if(n==='perce'){g=.04+.96*po(0,.72);k=.7+.3*po(0,.6)+Math.sin(clamp((p-.55)/.45,0,1)*9.4)*.16*(1-p);ry=(1-po(0,.8))*4.6;rx=.18*Math.sin(p*22)*(1-p)}
 /* il descend du ciel en vrille */
 else if(n==='vu'){h=Math.sin(clamp(p/.7,0,1)*3.1416)*ht*.42;ry=po(.05,.68)*6.283;k=1+.16*Math.sin(clamp(p/.3,0,1)*3.14)-Math.sin(clamp((p-.7)/.2,0,1)*3.14)*.26}
 else{const a=po(0,.86);g=.04+.96*po(0,.45);h=(1-a)*ht*1.9+Math.sin(clamp((p-.86)/.14,0,1)*3.14)*ht*.06;ry=a*12.566}
 H.kg=g;
 H.h=h;H.kq=k;H.ryS=ry;H.rxS=rx;mon.visible=true;const vis=n==='vu'?1:po(0,.25);H.vis=vis;
 if(o&&o.b){const a=clamp(1-(p-.25)/.5,0,1);bosseF(o.b,B.clone().addScaledVector(U,.04),H.ht*.95*(.8+.35*po(0,.12)),a*.8*(1-po(.1,.4)),0)}
 if(p<.62&&R()<dt*46)eclat3(B.clone().addScaledVector(camR(),(R()-.5)*H.ht*.7),H.cs,1,1.8,.06,U);if(!H.sp0){H.sp0=1;eclat3(B,H.cs,20,2.6,.08,U);fxArrive(H.kk);SON.surgit(n,matS(),H.kk,B);SON.voix(H.kk,SP[H.kk].r>3?'fier':'salut',{at:D*.55,pos:B,p:1,gr:SP[H.kk].r>3?.35:0});H.sec=1;say(H.chr?'Couleurs rarissimes !':'')}
 const pose=n==='jaillit'?.72:n==='guette'?.88:n==='grimpe'?.92:0;if(pose&&p>pose&&H.sp0<2){H.sp0=2;eclat3(B,H.cs,14,2,.07,U);SON.touche(matS(),1,{pos:B});SON.touche('coup',.6,{pos:B});buzz(35);H.choc=.22;H.sec=1}
 lueurF(dt,0,0);if(p>=1){H.h=0;H.kq=1;H.kg=1;H.ryS=H.rxS=0;H.t=0;if(o&&o.b){finB(o)}folieEntre();if(o&&o.amb){vireAP();catchStart()}else if(o&&o.st==='pose'){H.ph='mange';H.nb0=0;CR.geste(mon,'renifle',1.9);SON.frotte('vent',.35,.22,{at:.3});SON.frotte('vent',.3,.2,{at:.9})}else catchStart()}}
/* il mange le fruit, bouchée par bouchée */
function mangeF(dt,t){const o=AP;if(!o)return catchStart();const T=H.t;if(T>1.0&&!H.m1){H.m1=1;CR.geste(mon,'mange')}const n=clamp(Math.floor((T-1.25)/.38)+1,0,4);if(T>1.25&&n>H.nb0){H.nb0=n;o.reste=[1,.78,.52,.26,0][n];eclat3(o.g.position,[FR[o.i][6],'#fff4dc'],7,1.5,.045,debU());SON.croque(H.kk,n);buzz(12);if(n>3)o.g.visible=false}
 if(T>2.75&&!H.m2){H.m2=1;const f=fav(H.kk)===o.i;H.ap=f?1:0;H.fb=(1+.05*o.i)*(f?1.6:1);if(S.fr[o.i]>0){S.fr[o.i]--;save()}CR.geste(mon,f?'content':'regarde',f?1:1.6);if(f){parle('a',{at:.3,son:0});note('Son fruit préféré');SON.ui('coeur');SON.voix(H.kk,'content',{at:.3,pos:mon.position,p:1});burst(centre(),'#ff7a9a',14,2.4)}}
 if(T>(H.ap?3.6:3.3)){vireAP();catchStart()}}

/* ---------- les doigts ---------- */
{const X=$('tac');TACT.surface(X);let id=null,vue=null;const pt=e=>[e.clientX,e.clientY,e.timeStamp];
X.addEventListener('pointerdown',e=>{if(CA)return toque();if(CC)return ccTape(e);if(!H||H.ph!=='scan'||!AP)return;wake();if(id!==null)return;const main=[LGE/2,HTE*.83],pr=Math.hypot(e.clientX-main[0],e.clientY-main[1])<125;if(AP.st!=='main')return;id=e.pointerId;try{X.setPointerCapture(id)}catch(_){}if(EXP&&!ar&&!pr){vue=[e.clientX,e.clientY];return}AP.st='doigt';AP.p=pt(e);AP.tr0=[AP.p];AP.ai=null;$('lhi').hidden=true;$('apb').hidden=true;SON.ui('prend');buzz(8)});
X.addEventListener('pointermove',e=>{if(e.pointerId!==id)return;e.preventDefault();if(vue){yaw+=(e.clientX-vue[0])*.0055;pit=clamp(pit+(e.clientY-vue[1])*.004,-.7,.8);vue=[e.clientX,e.clientY];return}if(!doigtA())return;AP.p=pt(e);AP.tr0.push(AP.p);if(AP.tr0.length>8)AP.tr0.shift();
 /* dans les lieux en 3D, le bord de l’écran fait tourner la vue */if(EXP&&!ar){const u=e.clientX/LGE;AP.to=u<.16?1:u>.84?-1:0}});
for(const n of['pointerup','pointercancel'])X.addEventListener(n,e=>{if(e.pointerId!==id)return;id=null;if(vue){vue=null;return}if(!doigtA())return;AP.to=0;AP.p=[...pt(e).slice(0,2),e.timeStamp];if(n==='pointercancel'){AP.st='main';AP.s=1;return apUI()}lacheF()})}
