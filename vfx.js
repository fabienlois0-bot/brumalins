/* ================ les effets : particules calculées par la puce graphique, éclairs, rayons, ondes ================
   Un seul dessin pour tout : mille particules coûtent autant qu’une. */
const VFX=(()=>{
const N=2600,ST=28,C=16;let mesh=null,buf=null,at=0,clk=0,fin=0,lo=N,hi=0,U=null;
/* planche de formes. Rouge : cœur qui blanchit. Vert : ombrage. Transparence : la forme. */
const F={lueur:0,etincelle:1,fumee:2,anneau:3,feuille:4,eclat:5,flamme:6,bulle:7,flocon:8,trait:9,etoile:10,petale:11,losange:12,confetti:13,braise:14,griffe:15};
function planche(){const q=document.createElement('canvas');q.width=q.height=512;const x=q.getContext('2d'),c=(i,f)=>{x.save();x.beginPath();x.rect(i%4*128,(i>>2)*128,128,128);x.clip();x.translate(i%4*128+64,(i>>2)*128+64);f();x.restore()},rad=(r,l)=>{const g=x.createRadialGradient(0,0,0,0,0,r);for(const[a,b]of l)g.addColorStop(a,b);x.fillStyle=g;x.fillRect(-64,-64,128,128)},k=(r,g,a)=>'rgba('+r+','+g+',0,'+a+')';
 c(0,()=>rad(62,[[0,k(255,255,1)],[.12,k(180,255,.85)],[.35,k(30,255,.32)],[.7,k(0,255,.07)],[1,k(0,255,0)]]));
 c(1,()=>{rad(40,[[0,k(255,255,1)],[.2,k(200,255,.7)],[1,k(0,255,0)]]);for(let i=0;i<2;i++){x.rotate(Math.PI/2);const g=x.createLinearGradient(-62,0,62,0);g.addColorStop(0,k(0,255,0));g.addColorStop(.5,k(255,255,1));g.addColorStop(1,k(0,255,0));x.fillStyle=g;x.beginPath();x.moveTo(-62,0);x.quadraticCurveTo(0,-1,0,-6);x.quadraticCurveTo(0,-1,62,0);x.quadraticCurveTo(0,1,0,6);x.quadraticCurveTo(0,1,-62,0);x.fill()}});
 c(2,()=>{for(let i=0;i<26;i++){const a=i*2.4,r=i/26*30,X=Math.cos(a)*r,Y=Math.sin(a)*r,s=16+i%5*4,g=x.createRadialGradient(X,Y-3,0,X,Y,s);g.addColorStop(0,k(0,200+i%4*18,.24));g.addColorStop(1,k(0,150,0));x.fillStyle=g;x.fillRect(-64,-64,128,128)}});
 c(3,()=>{for(const[w,a,r]of[[14,.12,0],[6,.3,40],[2.4,1,220]]){x.strokeStyle=k(r,255,a);x.lineWidth=w;x.beginPath();x.arc(0,0,52,0,7);x.stroke()}});
 c(4,()=>{x.beginPath();x.moveTo(0,-58);x.quadraticCurveTo(44,-6,0,58);x.quadraticCurveTo(-44,-6,0,-58);x.fillStyle=k(0,235,1);x.fill();x.beginPath();x.moveTo(0,-58);x.quadraticCurveTo(44,-6,0,58);x.fillStyle=k(0,165,1);x.fill();x.strokeStyle=k(60,255,1);x.lineWidth=4;x.beginPath();x.moveTo(0,-50);x.lineTo(0,56);x.stroke()});
 c(5,()=>{x.beginPath();x.moveTo(-6,-60);x.lineTo(34,20);x.lineTo(-28,52);x.closePath();x.fillStyle=k(40,240,1);x.fill();x.beginPath();x.moveTo(-6,-60);x.lineTo(34,20);x.lineTo(0,12);x.closePath();x.fillStyle=k(200,255,1);x.fill();x.beginPath();x.moveTo(-28,52);x.lineTo(0,12);x.lineTo(34,20);x.fillStyle=k(0,150,1);x.fill()});
 c(6,()=>{for(const[s,r,a]of[[1,0,.35],[.78,60,.6],[.5,255,.95]]){x.save();x.translate(0,20*(1-s));x.scale(s,s);x.beginPath();x.moveTo(0,-62);x.bezierCurveTo(16,-24,40,-2,34,28);x.bezierCurveTo(26,60,-26,60,-34,28);x.bezierCurveTo(-40,0,-10,-18,0,-62);x.shadowColor=k(r,255,a);x.shadowBlur=10;x.fillStyle=k(r,255,a);x.fill();x.restore()}});
 c(7,()=>{rad(58,[[0,k(0,255,.04)],[.72,k(0,255,.1)],[.9,k(60,255,.5)],[.97,k(160,255,.9)],[1,k(0,255,0)]]);x.fillStyle=k(255,255,.95);x.beginPath();x.ellipse(-22,-26,13,7,-.7,0,7);x.fill();x.beginPath();x.arc(24,26,4,0,7);x.fill()});
 c(8,()=>{x.strokeStyle=k(200,255,1);x.lineCap='round';for(let i=0;i<6;i++){x.rotate(Math.PI/3);x.lineWidth=5;x.beginPath();x.moveTo(0,0);x.lineTo(0,-56);x.stroke();x.lineWidth=4;for(const h of[26,42]){x.beginPath();x.moveTo(-13,-h-11);x.lineTo(0,-h);x.lineTo(13,-h-11);x.stroke()}}});
 c(9,()=>{const g=x.createLinearGradient(-62,0,62,0);g.addColorStop(0,k(0,255,0));g.addColorStop(.25,k(255,255,1));g.addColorStop(.75,k(255,255,1));g.addColorStop(1,k(0,255,0));for(const[h,a]of[[40,.1],[22,.22],[10,.5],[5,1]]){x.globalAlpha=a;x.fillStyle=g;x.beginPath();x.ellipse(0,0,62,h/2,0,0,7);x.fill()}});
 const et=(n,R0,r0)=>{x.beginPath();for(let i=0;i<n*2;i++){const a=i*Math.PI/n-Math.PI/2,r=i%2?r0:R0;x[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}x.closePath()};
 c(10,()=>{x.lineJoin='round';et(5,54,25);x.fillStyle=k(40,245,1);x.fill();et(5,34,16);x.fillStyle=k(220,255,1);x.fill()});
 c(11,()=>{x.beginPath();x.moveTo(0,56);x.bezierCurveTo(52,20,44,-56,0,-44);x.bezierCurveTo(-44,-56,-52,20,0,56);const g=x.createLinearGradient(0,-50,0,56);g.addColorStop(0,k(150,255,1));g.addColorStop(1,k(0,190,1));x.fillStyle=g;x.fill()});
 c(12,()=>{x.beginPath();x.moveTo(0,-58);x.lineTo(30,0);x.lineTo(0,58);x.lineTo(-30,0);x.closePath();x.fillStyle=k(70,230,1);x.fill();x.beginPath();x.moveTo(0,-58);x.lineTo(30,0);x.lineTo(0,0);x.closePath();x.fillStyle=k(230,255,1);x.fill();x.beginPath();x.moveTo(-30,0);x.lineTo(0,58);x.lineTo(0,0);x.closePath();x.fillStyle=k(0,150,1);x.fill()});
 c(13,()=>{x.fillStyle=k(0,240,1);x.fillRect(-40,-26,80,52);x.fillStyle=k(110,255,1);x.fillRect(-40,-26,80,16)});
 c(14,()=>rad(60,[[0,k(255,255,1)],[.25,k(255,255,1)],[.34,k(40,255,.5)],[1,k(0,255,0)]]));
 c(15,()=>{x.rotate(0);for(const[h,r,a]of[[20,0,.35],[11,70,.8],[5,255,1]]){x.beginPath();x.moveTo(-62,0);x.quadraticCurveTo(-6,-h,62,0);x.quadraticCurveTo(-6,h,-62,0);x.fillStyle=k(r,255,a);x.fill()}});
 const t=new THREE.CanvasTexture(q);t.minFilter=THREE.LinearFilter;t.generateMipmaps=false;t.flipY=false;t.premultiplyAlpha=false;return t}
function init(){const g=new THREE.InstancedBufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3));g.setIndex([0,1,2,0,2,3]);g.instanceCount=N;
 buf=new THREE.InstancedInterleavedBuffer(new Float32Array(N*ST),ST,1);buf.setUsage(THREE.DynamicDrawUsage);['aP','aV','aA','aT','aS','aC','aD'].forEach((n,i)=>g.setAttribute(n,new THREE.InterleavedBufferAttribute(buf,4,i*4)));
 U={T:{value:0},tx:{value:planche()}};const m=new THREE.ShaderMaterial({uniforms:U,transparent:true,depthTest:false,depthWrite:false,toneMapped:false,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,
 /* aP : départ, mode · aV : élan, cœur · aA : pesanteur, frein · aT : heure, vie, tour, angle · aS : tailles, étirement, forme · aC, aD : couleurs, force, lumière */
 vertexShader:`uniform float T;attribute vec4 aP,aV,aA,aT,aS,aC,aD;varying vec2 u;varying vec4 c;varying float hot,add;
void main(){float t=T-aT.x,k=t/aT.y;if(k<0.||k>=1.){gl_Position=vec4(2.,2.,2.,1.);return;}
float md=aP.w,s=mix(aS.x,aS.y,1.-(1.-k)*(1.-k));vec2 q=position.xy;float a=min(1.,k*9.)*(1.-smoothstep(.55,1.,k));vec4 m;
if(md>2.5){vec4 A=viewMatrix*vec4(aP.xyz,1.),B=viewMatrix*vec4(aP.xyz+aV.xyz,1.);vec2 d=normalize(B.xy-A.xy+1e-5);m=mix(A,B,q.x*(1.+aS.z)+.5);m.xy+=vec2(-d.y,d.x)*q.y*s;a=md>3.5?1.-smoothstep(.6,1.,k):(1.-k)*(.45+.55*step(.35,fract(sin(floor(t*34.)+aT.w)*917.3)));}
else{float f=aA.w;vec3 w=aP.xyz+(f>0.?aV.xyz*(1.-exp(-f*t))/f:aV.xyz*t)+.5*aA.xyz*t*t,v=aV.xyz*exp(-f*t)+aA.xyz*t;m=viewMatrix*vec4(w,1.);
if(aS.z>0.){vec2 d=(viewMatrix*vec4(v,0.)).xy;float L=length(d);d=L>1e-4?d/L:vec2(0.,1.);q=d*q.x*(1.+aS.z*L)+vec2(-d.y,d.x)*q.y;}
else{float g=aT.w+aT.z*t;if(md>1.5&&md<2.5)q.x*=cos(g*1.7+aT.w*3.);float C=cos(g),S=sin(g);q=mat2(C,S,-S,C)*q;if(md>.5&&md<1.5)q.y*=.3;}
m.xy+=q*s;}
gl_Position=projectionMatrix*m;float i=aS.w;u=(vec2(mod(i,4.),floor(i/4.))+clamp(vec2(position.x,-position.y)+.5,.01,.99))*.25;c=vec4(mix(aC.rgb,aD.rgb,k),a*aC.a);hot=aV.w;add=aD.a;}`,
 fragmentShader:`precision mediump float;uniform sampler2D tx;varying vec2 u;varying vec4 c;varying float hot,add;
void main(){vec4 t=texture2D(tx,u);float a=t.a*c.a;if(a<.004)discard;vec3 r=mix(c.rgb*t.g,vec3(1.),t.r*hot);gl_FragColor=vec4(r*a,a*(1.-add));}`});
 mesh=new THREE.Mesh(g,m);mesh.frustumCulled=false;mesh.renderOrder=7}
const cv={},col=c=>{if(typeof c!=='string')return[c.r,c.g,c.b];let v=cv[c];if(!v){const q=new THREE.Color(c);v=cv[c]=[q.r,q.g,q.b]}return v},un=a=>Array.isArray(a)?a[Math.floor(Math.random()*a.length)]:a,rnd=()=>Math.random()*2-1;
function pose(p,mo,v,hot,g,fr,t0,vie,sp,ro,s0,s1,st,f,c0,al,c1,ad){const a=buf.array,o=at*ST;at=(at+1)%N;a[o]=p[0];a[o+1]=p[1];a[o+2]=p[2];a[o+3]=mo;a[o+4]=v[0];a[o+5]=v[1];a[o+6]=v[2];a[o+7]=hot;a[o+8]=g[0];a[o+9]=g[1];a[o+10]=g[2];a[o+11]=fr;a[o+12]=t0;a[o+13]=vie;a[o+14]=sp;a[o+15]=ro;a[o+16]=s0;a[o+17]=s1;a[o+18]=st;a[o+19]=f;a.set(c0,o+20);a[o+23]=al;a.set(c1,o+24);a[o+27]=ad;const i=o/ST;lo=Math.min(lo,i);hi=Math.max(hi,i+1);fin=Math.max(fin,t0+vie)}
const pret=()=>{if(!mesh)init();if(mesh.parent!==sc)sc.add(mesh);if(clk>fin){clk=0;fin=0}};
const X=new THREE.Vector3(),Y=new THREE.Vector3(),Z=new THREE.Vector3();const axes=()=>{X.set(1,0,0).applyQuaternion(cam.quaternion);Y.set(0,1,0).applyQuaternion(cam.quaternion);Z.set(0,0,1).applyQuaternion(cam.quaternion)};
/* lance n particules. p : point · v : vitesse · o : {d direction, cone, r rayon de départ, ann anneau, imp vers le centre, g pesanteur, fr frein, vie, t taille ou [avant, après], a force, add lumière, st étirement, sp tour, m mode, ch cœur blanc, at retard, ex [x,y,z] étendue sur les axes de l’écran} */
function e(f,n,p,v,c,o={}){pret();axes();const fi=F[f]??0,t=Array.isArray(o.t)?o.t:[o.t??.2,(o.t??.2)*.35],co=o.cone??1,g=o.g||0,vie=o.vie??.7,ad=o.add??1;n=calme()?Math.ceil(n*.5):n;
 for(let i=0;i<n;i++){let a=Math.random()*6.283,dx,dy,dz;if(o.ann){dx=X.x*Math.cos(a)+Y.x*Math.sin(a)*(o.pl??1);dy=X.y*Math.cos(a)+Y.y*Math.sin(a)*(o.pl??1);dz=X.z*Math.cos(a)+Y.z*Math.sin(a)*(o.pl??1)}else{dx=rnd();dy=rnd();dz=rnd();const l=Math.hypot(dx,dy,dz)||1;dx/=l;dy/=l;dz/=l}
  const r=o.r?(o.ann?o.r*(.92+Math.random()*.16):o.r*Math.cbrt(Math.random())):0,P=[p.x+dx*r,p.y+dy*r,p.z+dz*r];if(o.ex){const q=rnd()*o.ex[0],w=rnd()*o.ex[1],z=rnd()*(o.ex[2]||0);P[0]+=X.x*q+Y.x*w+Z.x*z;P[1]+=X.y*q+Y.y*w+Z.y*z;P[2]+=X.z*q+Y.z*w+Z.z*z}
  let vx,vy,vz;const s=v*(.45+Math.random()*.75);if(o.imp){vx=-dx;vy=-dy;vz=-dz}else if(o.d){vx=o.d.x+dx*co;vy=o.d.y+dy*co;vz=o.d.z+dz*co}else{vx=dx;vy=dy;vz=dz}if(o.tr){const l=o.tr;vx+=(-X.x*Math.sin(a)+Y.x*Math.cos(a))*l;vy+=(-X.y*Math.sin(a)+Y.y*Math.cos(a))*l;vz+=(-X.z*Math.sin(a)+Y.z*Math.cos(a))*l}
  const k=.65+Math.random()*.7,vi=o.imp&&o.r?r/Math.max(.05,s):vie*(.6+Math.random()*.8),c0=col(un(c)),c1=o.c2?col(un(o.c2)):c0;pose(P,o.m??0,[vx*s,vy*s,vz*s],o.ch??1,[Y.x*-g,Y.y*-g,Y.z*-g],o.fr||0,clk+(o.at||0)*(o.ec?Math.random():1),Math.max(.05,vi),(o.sp||0)*rnd(),o.ro??a,t[0]*k,t[1]*k,o.st||0,fi,c0,o.a??1,c1,ad)}}
/* une onde qui s’ouvre ; sol : couchée par terre */
function onde(p,c,r,o={}){pret();axes();const k=col(c);pose([p.x,p.y,p.z],o.sol?1:0,[0,0,0],o.ch??.8,[0,0,0],0,clk+(o.at||0),o.vie??.55,0,o.sol?0:Math.random()*6,(o.r0??.1)*2.4,r*2.4,0,F.anneau,k,(o.a??1)*.6,o.c2?col(o.c2):k,o.add??1)}
/* un grand éclat de lumière au même endroit */
function flash(p,c,s,o={}){pret();const k=col(c);pose([p.x,p.y,p.z],0,[0,0,0],1,[0,0,0],0,clk+(o.at||0),o.vie??.32,0,o.ro??Math.random()*6,s*(o.k??.55),s,0,F[o.f||'lueur'],k,o.a??1,k,1)}
/* un trait tendu entre deux points (rayon, griffe, chaîne de lumière) */
function trait(a,b,c,w,o={}){pret();const k=col(c),d=[b.x-a.x,b.y-a.y,b.z-a.z];pose([a.x,a.y,a.z],o.vif?3:4,d,o.ch??1,[0,0,0],0,clk+(o.at||0),o.vie??.3,0,Math.random()*99,w,o.w2??w*.3,o.lg||0,F[o.f||'trait'],k,o.a??1,o.c2?col(o.c2):k,o.add??1)}
/* un éclair : une ligne brisée, son halo, ses branches */
function eclair(a,b,c,o={}){pret();axes();const w=o.w??.16,L=a.distanceTo(b),n=o.n??Math.max(4,Math.min(12,Math.round(L*3.2))),j=(o.j??.16)*L,l=[a.clone()];for(let i=1;i<n;i++){const u=i/n,k=Math.sin(u*3.14)*.7+.3;l.push(a.clone().lerp(b,u).addScaledVector(X,rnd()*j*k*.55).addScaledVector(Y,rnd()*j*k*.3))}l.push(b.clone());
 const re=o.re??2;for(let r=0;r<re;r++){const at0=(o.at||0)+r*.055;for(let i=0;i<n;i++){const q=l[i].clone(),z=l[i+1].clone();if(r){q.addScaledVector(X,i?rnd()*j*.12:0);z.addScaledVector(X,i<n-1?rnd()*j*.12:0)}trait(q,z,c,w*3.4,{vif:1,at:at0,vie:o.vie??.2,a:.55,ch:.1,lg:.35,w2:w*2});trait(q,z,'#ffffff',w,{vif:1,at:at0,vie:o.vie??.2,lg:.3,w2:w*.4})}}
 if(o.br!==0)for(let i=1;i<n;i++)if(Math.random()<(o.br??.35)){const z=l[i].clone().addScaledVector(X,rnd()*L*.24).addScaledVector(Y,(Math.random()-.8)*L*.2);eclair(l[i],z,c,{w:w*.55,n:3,br:0,re:1,j:.2,at:o.at||0,vie:.16})}
 flash(b,c,w*13,{vie:.24,at:o.at||0});return l}
const calme=()=>typeof calm!=='undefined'&&calm;
/* le temps passe ; on n’envoie à la puce que ce qui a changé */
function f(dt){if(!mesh)return;if(clk>fin){if(mesh.visible)mesh.visible=false;if(lo>=hi)return}else mesh.visible=true;clk+=dt;U.T.value=clk;if(lo<hi){/* si l’image d’avant n’a pas été dessinée, son envoi attend encore : on l’ajoute */if(buf.updateRange.count>0){lo=Math.min(lo,buf.updateRange.offset/ST);hi=Math.max(hi,(buf.updateRange.offset+buf.updateRange.count)/ST)}buf.updateRange.offset=lo*ST;buf.updateRange.count=(hi-lo)*ST;buf.needsUpdate=true;lo=N;hi=0}}
function vide(){if(!mesh)return;buf.array.fill(0);lo=0;hi=N;fin=0;clk=1;mesh.visible=false}
return{e,onde,flash,trait,eclair,f,vide,F,get n(){return Math.max(0,fin-clk)},init:()=>{pret()}}})();
/* l’étincelle toute simple, utilisée partout dans le jeu */
function burst(p,c,n=14,v=4,s=.12){VFX.e('lueur',n,p,v,c,{g:5,vie:.62,t:[s*1.7,s*.25],ch:.75})}
const parts=dt=>VFX.f(dt);
