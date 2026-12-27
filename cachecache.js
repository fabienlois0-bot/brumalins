/* ================ cache-cache ================
   la carte de profondeur dit où finit ton canapé et où commence le mur : le monstre se glisse derrière,
   sort la tête, disparaît, revient ailleurs. On le touche : il saute par-dessus et atterrit devant toi. */
let CC=null;
/* bords où l’on peut se cacher : devant c’est près, derrière c’est loin */
function planques(M){const{W,H:h,d}=M,at=(x,y)=>d[y*W+x],m=(x0,x1,y0,y1)=>{let s=0,n=0;for(let y=y0;y<=y1;y+=2)for(let x=x0;x<=x1;x+=2){s+=at(x,y);n++}return s/n},L=[];
 const haut=(x,y)=>m(x-2,x+2,y+4,y+9)-m(x-2,x+2,y-9,y-4),cote=(x,y)=>m(x+4,x+9,y-2,y+2)-m(x-9,x-4,y-2,y+2);
 for(let x=20;x<W-20;x+=5){let b=0,by=0;for(let y=h*.2|0;y<h*.72;y+=3){const j=haut(x,y);if(j>b){b=j;by=y}}if(b<.1)continue;let n=1;for(const s of[-1,1])for(let k=1;k<6;k++){const X=x+s*k*4;if(X<12||X>W-12)break;let q=0;for(let e=-8;e<9;e+=4)q=Math.max(q,haut(X,Math.min(h-12,Math.max(12,by+e))));if(q<b*.55)break;n++}
  if(n<4||m(x-3,x+3,by-26,by-10)>m(x-3,x+3,by+4,by+9)-.07)continue;L.push({u:x/W,v:by/h,dx:0,dy:1,n:m(x-2,x+2,by+4,by+9),f:m(x-2,x+2,by-9,by-4),s:b*Math.min(9,n)*(1.15-Math.abs(x/W-.5))})}
 for(let y=h*.3|0;y<h*.68;y+=8)for(const s of[-1,1]){let b=0,bx=0;for(let x=24;x<W-24;x+=3){const j=cote(x,y)*s;if(j>b){b=j;bx=x}}if(b<.2)continue;let n=1;for(const e of[-1,1])for(let k=1;k<5;k++){const Y=y+e*k*7;if(Y<12||Y>h-12)break;let q=0;for(let z=-6;z<7;z+=3)q=Math.max(q,cote(Math.min(W-12,Math.max(12,bx+z)),Y)*s);if(q<b*.55)break;n++}
  if(n<4)continue;L.push({u:bx/W,v:y/h,dx:-s,dy:0,n:m(...(s>0?[bx+4,bx+9]:[bx-9,bx-4]),y-2,y+2),f:m(...(s>0?[bx-9,bx-4]:[bx+4,bx+9]),y-2,y+2),s:b*n*.8*(1.15-Math.abs(bx/W-.5))})}
 L.sort((a,b)=>b.s-a.s);const o=[];for(const q of L){if(o.every(z=>Math.hypot(z.u-q.u,(z.v-q.v)*1.8)>.17))o.push(q);if(o.length>4)break}return o}
/* repère de la carte vers l’écran : translation et échelle suivies par l’ancre */
const ccE=(M,u,v)=>{const k=ANC.S/M.S,P=ANC.P||M.P,w=ANC._.W,h=ANC._.Hs||1;return[P[0]/w+(u-M.P[0]/w)*k,P[1]/h+(v-M.P[1]/h)*k,k]};
async function ccCarte(){const{e,w,h}=vueC();let P=null,s=1;const M=await PRF.lis(e,w,h,LGE,HTE,160,288,()=>{P=(ANC.P||[ANC._.W/2,(ANC._.Hs||2)/2]).slice();s=ANC.S;ccCarte.S=ANC.serie});if(!M||ccCarte.S!==ANC.serie)return null;M.P=P;M.S=s;M.L=planques(M);return M}
function rideauG(){const u={tV:{value:null},tM:{value:null},E:{value:new THREE.Vector4(0,0,1,1)},K:{value:new THREE.Vector4()},k:{value:1},th:{value:.5},A:{value:1},G:{value:new THREE.Vector4()}},m=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial({uniforms:u,transparent:true,depthTest:false,depthWrite:false,toneMapped:false,blending:THREE.CustomBlending,blendSrc:THREE.SrcAlphaFactor,blendDst:THREE.OneMinusSrcAlphaFactor,blendSrcAlpha:THREE.OneFactor,blendDstAlpha:THREE.OneMinusSrcAlphaFactor,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
fragmentShader:`precision highp float;varying vec2 v;uniform sampler2D tV,tM;uniform vec4 E,K,G;uniform float k,th,A;
void main(){vec2 s=vec2(v.x,1.-v.y),q=K.xy+(s-K.zw)*k;float e=dot(s-G.xy,G.zw),d=texture2D(tM,clamp(q,0.,1.)).r+clamp(e*2.4-.03,0.,.28)+smoothstep(.055,.085,e),a=smoothstep(th-.035,th+.035,d)*A;if(a<.01)discard;vec2 w=vec2(E.x+s.x*E.z,E.y+s.y*E.w);w.y=1.-w.y;gl_FragColor=vec4(texture2D(tV,w).rgb,a);}`}));m.frustumCulled=false;m.renderOrder=5;return m}
const ccPret=()=>ar&&!PHO&&!FILM&&/^ok/.test(PRF.et);
/* essaie de cacher l’habitant derrière un vrai meuble */
async function ccEssai(n){const h=H;if(!ccPret()||h.cce)return false;h.cce=1;let M=null;try{M=await ccCarte()}catch(e){}h.cce=0;if(!M||!M.L.length||H!==h||h.ph!=='scan'||h.nid!==n||CC||CA||!AP||AP.st!=='main')return false;
 await(n.prm||CR.prep(n.k[0],stage(n.k[2]),0));if(H!==h||h.ph!=='scan'||h.nid!==n||CC||!AP||AP.st!=='main')return false;
 const k=n.k[0],g=make(k,stage(n.k[2]),{lo:2});g.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(g),q=b.getSize(V(0,0,0)),hn=q.y||2,ht=2*5.6*Math.tan(Math.max(.13,part(k))*62*Math.PI/360)*hn/Math.max(hn,q.x*.72,q.z*.6),E=new THREE.Group();g.position.set(-(b.min.x+b.max.x)/2,-b.min.y,-(b.min.z+b.max.z)/2);const P=new THREE.Group();P.add(g);E.add(P);P.scale.setScalar(ht/hn);sc.add(E);E.visible=false;
 CC={h,n,k,g,E,ht,lw:q.x*ht/hn,M,i:0,st:'cache',t:0,T:.5,e:0,nb:0,j:0,ry:0,vu:0,o:rideauG(),mt:null,cs:teintes(M.L[0].u,M.L[0].v)};sc.add(CC.o);ccMasque();AP.g.visible=false;if(AP.y){sc.remove(AP.y);AP.y=null}$('apb').hidden=$('lhi').hidden=true;$('tac').hidden=false;say((S.cc||0)<3?'Il se cache… touche-le !':'');return true}
function ccMasque(){const c=CC,M=c.M,D=new Uint8Array(M.d.length);for(let i=0;i<D.length;i++)D[i]=M.d[i]*255;if(c.mt)c.mt.dispose();const t=c.mt=new THREE.DataTexture(D,M.W,M.H,THREE.LuminanceFormat);t.minFilter=t.magFilter=THREE.LinearFilter;t.unpackAlignment=1;t.needsUpdate=true;c.o.material.uniforms.tM.value=t}
function finCC(){const c=CC;CC=null;if(!c)return;sc.remove(c.E);sc.remove(c.o);c.o.geometry.dispose();c.o.material.dispose();if(c.mt)c.mt.dispose();free(c.g);if(H===c.h&&H&&H.ph==='scan'&&AP&&AP.g){AP.g.visible=true;apUI();say('')}}
/* où il est à l’écran, de 0 à 1 */
const ccS=()=>{const c=CC,q=c.M.L[c.i],[u,v]=ccE(c.M,q.u,q.v);return[u,v]};
const ccPlace=(u,v)=>cam.position.clone().addScaledVector(dirDoigt(u,v),5.6);
function ccTape(e){const c=CC;if(!c||c.st==='saut')return;wake();const p=c.E.position.clone().addScaledVector(camU(),c.ht*(c.q.dy?.78:.55)).project(cam),x=(p.x+1)/2*LGE,y=(1-p.y)/2*HTE,d=Math.hypot(e.clientX-x,e.clientY-y);
 if(c.E.visible&&c.e>.3&&d<Math.max(74,c.ht/11*HTE)){c.st='saut';c.t=0;c.f=0;SON.voix(c.k,'peur',{pos:c.E.position,p:1});SON.ui('etoile');buzz([20,20,45]);VFX.flash(c.E.position.clone().addScaledVector(camU(),c.ht*.7),'#ffffff',c.ht*1.6,{vie:.25});VFX.onde(c.E.position.clone().addScaledVector(camU(),c.ht*.7),'#ffffff',c.ht*1.3,{vie:.45});say('');S.cc=(S.cc||0)+1;save();return}
 const Q=ccPlace(e.clientX/LGE,e.clientY/HTE);eclat3(Q,teintes(e.clientX/LGE,e.clientY/HTE),6,1.3,.05);SON.touche(matS(),.6,{pos:Q});buzz(12);if(c.st==='vu'&&c.t>.15){c.t=9;SON.voix(c.k,'content',{v:.6,pos:c.E.position})}}
/* la profondeur se charge après les autres yeux, quand la chasse est bien lancée */
const ccCharge=()=>{if(!PRF.et&&ar&&!PHO&&!FILM&&H.t>3&&vueC().w&&(OE.w||(OE.ra||0)>2||H.t>25))PRF.pret()};
function ccF(dt,t){const c=CC;if(!c)return false;if(c.h!==H||H.ph!=='scan'||!ar||!AP||AP.st!=='main'){finCC();return false}c.t+=dt;AP.g.visible=false;const r=SP[c.k].r,no=novice(),M=c.M,q=c.q=M.L[c.i];
 let[u,v,k]=ccE(M,q.u,q.v);const U=c.o.material.uniforms,{w,h}=vueC(),z=Math.max(LGE/w,HTE/h),cw=LGE/z/w,ch=HTE/z/h,tx=texVue();if(tx){tx.needsUpdate=true;U.tV.value=tx}U.E.value.set((1-cw)/2,(1-ch)/2,cw,ch);U.th.value=q.f+(q.n-q.f)*.52;U.k.value=1/k;U.G.value.set(u,v,-q.dx,q.dy);{const P=ANC.P||M.P,W=ANC._.W,Hh=ANC._.Hs||1;U.K.value.set(M.P[0]/W,M.P[1]/Hh,P[0]/W,P[1]/Hh)}
 const dans=u>.06&&u<.94&&v>.12&&v<.82,el=x=>x>=1?1:1+Math.pow(2,-9*x)*Math.sin((x*9-.75)*2.09);
 /* nouvelle carte pendant qu’il est caché : le décor bouge, ses cachettes aussi */
 if(c.st==='cache'&&!c.lit&&(!dans||c.nb>0&&c.nb!==c.nm)){c.lit=1;c.nm=c.nb;ccCarte().then(m=>{if(CC!==c)return;c.lit=0;if(m&&m.L.length&&c.st==='cache'){const o=m.L.length>1&&c.nb?1+ri(m.L.length-1):0;c.M=m;c.i=o;ccMasque();c.vide=0;c.t=0;c.T=.35+R()*.7}else if(!m||!m.L.length){c.vide=(c.vide||0)+1;c.nm=-1}}).catch(()=>{if(CC===c)c.lit=0})}
 if((c.vide||0)>7||c.st==='cache'&&c.t>14){const n=H;finCC();n.nid=null;return true}
 if(c.st==='cache'){c.e=0;c.E.visible=false;if(dans&&!c.lit){if(!c.br&&c.t>c.T*.4){c.br=1;const Q=ccPlace(u,v);SON.touche(matS(),.5,{pos:Q,sourd:1500});SON.voix(c.k,'cache',{v:.55,pos:Q,sourd:1100,at:.1});eclat3(Q,teintes(u,v),4,1.2,.045);TACT.coup(.35)}if(c.t>c.T){c.st='monte';c.t=0;c.br=0;c.ry=(R()-.5)*.8;c.nb++;c.D=(no?3.2:[0,2.3,2,1.7,1.45,1.2,1][r])*(1+.06*Math.min(5,c.nb))}}}
 else if(c.st==='monte'){c.e=el(c.t/.34);if(c.t>.34){c.st='vu';c.t=0;c.vu++;TACT.coup(.6)}}
 else if(c.st==='vu'){c.e=1+.03*Math.sin(t*5);c.ry+=((Math.sin(c.t*2.6+c.nb)*.75)-c.ry)*Math.min(1,dt*5);if(!dans||c.t>c.D){c.st='rentre';c.t=0;if(c.t<9)SON.touche('vent',.35,{pos:c.E.position})}}
 else if(c.st==='rentre'){c.e=1-Math.min(1,c.t/.15);if(c.t>.15){c.st='cache';c.t=0;c.T=.7+R()*1.1;if(M.L.length>1&&R()<.75)c.i=(c.i+1+ri(M.L.length-1))%M.L.length}}
 const s=.82+.36*q.f,hs=c.ht*s,vis=q.dy?.5:.62;U.A.value=1;let B,rz=0,ry=c.ry,sq=1,ech=s;
 if(c.st==='saut'){const a=Math.min(1,c.t/.26),b=clamp((c.t-.26)/.5,0,1);if(!c.L)c.L=[clamp(u+(.5-u)*.5,.2,.8),clamp(v+.2,.5,.74)];const X=c.L,e=vis+(q.dy?.62:0)*Math.sin(a*1.57);
  if(b<=0)B=q.dy?ccPlace(u,v).addScaledVector(camU(),-hs+e*hs):ccPlace(u,v).addScaledVector(camU(),-hs*.5+hs*.3*a).addScaledVector(camR(),q.dx*c.lw*s*(.5*(vis*2-1)+a*.5));
  else{if(!c.dep){c.dep=1;SON.touche(matS(),.9,{pos:c.E.position});eclat3(ccPlace(u,v),teintes(u,v),12,2,.06);H.choc=.1}const p0=q.dy?ccPlace(u,v).addScaledVector(camU(),hs*.12):ccPlace(u,v).addScaledVector(camU(),-hs*.2).addScaledVector(camR(),q.dx*c.lw*s*.55),p1=ccPlace(...X);B=p0.lerp(p1,b).addScaledVector(camU(),Math.sin(b*3.1416)*c.ht*.75);ry=b*6.283*(q.u<.5?1:-1);ech=s+(1-s)*b;U.A.value=0;sq=1+.2*Math.sin(b*3.14)}
  if(b>=1){const n=c.n,L=c.L;finCC();ambuscade(n,L[0],L[1],1);return true}}
 else if(q.dy)B=ccPlace(u,v).addScaledVector(camU(),-hs+c.e*vis*hs);
 else{B=ccPlace(u,v).addScaledVector(camU(),-hs*.5).addScaledVector(camR(),q.dx*c.lw*s*(c.e*vis-.5));rz=-q.dx*.22*c.e}
 c.E.visible=c.st!=='cache';c.o.visible=c.E.visible&&U.A.value>0;c.E.position.copy(B);c.E.quaternion.copy(cam.quaternion);c.E.rotateZ(rz);c.E.rotateY(ry);c.E.scale.set(ech/Math.sqrt(sq),ech*sq,ech/Math.sqrt(sq));
 if(c.E.visible){light(B.x,B.z);for(const l of[key,rim]){l.position.y+=B.y;l.target.position.y+=B.y}c.g.userData.fige=true;live(c.g,t)}
 return true}
