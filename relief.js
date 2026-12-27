/* ================ relief.js : les cartes gravées ================
   Cadres et dos ne sont plus des dessins plats : on sculpte un relief, on en tire la pente de chaque point,
   et une petite lumière de studio s’y reflète quand la carte s’incline. Unités : une carte fait 300 × 435. */
const BJW=364,BJH=499,bjZ=()=>window.LEGER>0?1.8:2.5;
/* rond : le profil d’un bourrelet, de 0 (bord) à 1 (sommet) */
const bjB=t=>Math.sqrt(1-(1-t)*(1-t)),bjG=h=>{const v=Math.round(clamp(h,0,1)*255);return'rgb('+v+','+v+','+v+')'};
const BJM=['#000000','#555555','#aaaaaa','#ffffff'];/* métal, émail, pierre, fond sombre */
const bjR=(w,h,r,p=new Path2D())=>{p.moveTo(-w+r,-h);p.arcTo(w,-h,w,h,r);p.arcTo(w,h,-w,h,r);p.arcTo(-w,h,-w,-h,r);p.arcTo(-w,-h,w,-h,r);p.closePath();return p};
function bjAtelier(W=BJW,H=BJH,Z=bjZ()){const w=Math.round(W*Z),h=Math.round(H*Z),n=9,mk=()=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.setTransform(w/W,0,0,h/H,w/2,h/2);x.lineJoin='round';x.lineCap='round';return x},X=mk(),M=mk(),A=mk();
 const L={X,M,A,w,h,
  fond(p,z,m=0,re){for(const[x,c]of[[X,bjG(z)],[M,BJM[m]],[A,'#fff']]){x.fillStyle=c;x.fill(p,re||'nonzero')}},
  /* un bourrelet le long d’un tracé */
  jonc(p,e,a,b,m=0){M.strokeStyle=BJM[m];A.strokeStyle='#fff';M.lineWidth=A.lineWidth=e;M.stroke(p);A.stroke(p);for(let i=0;i<=n;i++){const t=i/n;X.lineWidth=Math.max(.3,e*(1-t));X.strokeStyle=bjG(a+(b-a)*bjB(t));X.stroke(p)}},
  /* un sillon, sans toucher à la matière */
  sillon(p,e,z){X.lineWidth=e;X.strokeStyle=bjG(z);X.stroke(p)},
  /* une forme bombée sur ses bords */
  dome(p,e,a,b,m=0){L.fond(p,b,m);X.save();X.clip(p);for(let i=n;i>=0;i--){const t=i/n;X.lineWidth=2*e*t+.3;X.strokeStyle=bjG(a+(b-a)*bjB(t));X.stroke(p)}X.restore()},
  /* une lame à deux pans : cristal, griffe */
  lame(x,y,a,l,e,m=0,z=.95){const C=Math.cos(a),S=Math.sin(a),q=(u,v)=>[x+C*u-S*v,y+S*u+C*v],p=new Path2D();[[0,-e*.55],[l*.62,-e],[l,0],[l*.62,e],[0,e*.55]].forEach((k,i)=>p[i?'lineTo':'moveTo'](...q(...k)));p.closePath();L.fond(p,.5,m);const g=X.createLinearGradient(...q(l/2,-e),...q(l/2,e));g.addColorStop(0,bjG(.25));g.addColorStop(.42,bjG(z));g.addColorStop(1,bjG(.1));X.fillStyle=g;X.fill(p);X.lineWidth=.7;X.strokeStyle=bjG(.08);X.stroke(p)},
  /* une plume gravée, avec son arête */
  plume(x,y,a,l,e,c=.2,m=0){const C=Math.cos(a),S=Math.sin(a),q=(u,v)=>[x+C*u-S*v,y+S*u+C*v],p=new Path2D();p.moveTo(...q(0,-e*.35));p.bezierCurveTo(...q(l*.3,-e),...q(l*.8,-e*.7+c*l*.5),...q(l,c*l));p.bezierCurveTo(...q(l*.8,e*.8+c*l*.55),...q(l*.3,e*.8),...q(0,e*.35));p.closePath();L.dome(p,e*.75,.12,.86,m);const k=new Path2D();k.moveTo(...q(l*.05,0));k.quadraticCurveTo(...q(l*.55,c*l*.12),...q(l*.94,c*l*.9));L.sillon(k,Math.max(.6,e*.13),.4)},
  /* une pierre taillée dans sa monture : n côtés */
  pierre(x,y,rx,ry,n=8,ro=0,mo=2.6){const pt=(k,i)=>{const a=ro+i/n*6.2832;return[x+Math.sin(a)*rx*k,y-Math.cos(a)*ry*k]},po=k=>{const p=new Path2D();for(let i=0;i<n;i++)p[i?'lineTo':'moveTo'](...pt(k,i));p.closePath();return p};if(mo){const p=po(1);L.fond(p,.3,0);L.jonc(p,mo*2,.12,.9,0)}
   for(let i=0;i<n;i++){const a=pt(1,i),b=pt(1,i+1),c=pt(.56,i+1),d=pt(.56,i),p=new Path2D();p.moveTo(...a);p.lineTo(...b);p.lineTo(...c);p.lineTo(...d);p.closePath();const m=[(a[0]+b[0])/2,(a[1]+b[1])/2],o=[(c[0]+d[0])/2,(c[1]+d[1])/2],g=X.createLinearGradient(...m,...o);g.addColorStop(0,bjG(.2));g.addColorStop(1,bjG(.85));X.fillStyle=g;X.fill(p);X.lineWidth=.35;X.strokeStyle=g;X.stroke(p)}
   const t=po(.56);X.fillStyle=bjG(.9);X.fill(t);M.fillStyle=BJM[2];M.fill(po(.97));A.fillStyle='#fff';A.fill(po(1))},
  /* une volute */
  volute(x,y,r,a,tr,s,e){const p=new Path2D();for(let i=0;i<=40;i++){const u=i/40,w=a+s*u*tr*6.2832,q=r*(1-u*.82);p[i?'lineTo':'moveTo'](x+Math.cos(w)*q,y+Math.sin(w)*q)}L.jonc(p,e,.15,.85,0);const b=new Path2D(),w=a+s*tr*6.2832;b.arc(x+Math.cos(w)*r*.18,y+Math.sin(w)*r*.18,e*.95,0,7);L.dome(b,e*.9,.2,.95,0)}};
 return L}
/* du relief aux pentes : R,V = pente, B = matière, A = découpe */
function bjTex(L,force=7.5){const{w,h}=L,X=L.X.getImageData(0,0,w,h).data,M=L.M.getImageData(0,0,w,h).data,A=L.A.getImageData(0,0,w,h).data,n=w*h;let a=new Float32Array(n),b=new Float32Array(n);for(let i=0;i<n;i++)a[i]=X[i*4];
 for(let k=0;k<2;k++){for(let y=0;y<h;y++){const o=y*w;b[o]=a[o];b[o+w-1]=a[o+w-1];for(let x=1;x<w-1;x++)b[o+x]=(a[o+x-1]+2*a[o+x]+a[o+x+1])*.25}for(let y=1;y<h-1;y++){const o=y*w;for(let x=0;x<w;x++)a[o+x]=(b[o+x-w]+2*b[o+x]+b[o+x+w])*.25}}
 const d=new Uint8Array(n*4),K=force*(w/BJW)/2.5;for(let y=0;y<h;y++){const s=(h-1-y)*w,o=y*w,up=y?o-w:o,dn=y<h-1?o+w:o;for(let x=0;x<w;x++){const i=o+x,q=(s+x)*4,l=x?i-1:i,r=x<w-1?i+1:i;let u=(a[l]-a[r])/255*K,v=(a[dn+x]-a[up+x])/255*K;const z=1/Math.sqrt(1+u*u+v*v);d[q]=(u*z*.5+.5)*255;d[q+1]=(v*z*.5+.5)*255;d[q+2]=M[i*4];d[q+3]=A[i*4+3]}}
 const t=new THREE.DataTexture(d,w,h,THREE.RGBAFormat);t.magFilter=THREE.LinearFilter;if(ren.capabilities.isWebGL2){t.generateMipmaps=true;t.minFilter=THREE.LinearMipmapLinearFilter;t.anisotropy=4}else t.minFilter=THREE.LinearFilter;t.needsUpdate=true;return t}
/* ---------- six cadres ---------- */
function bjCadre(r){const L=bjAtelier(),R=bjR,mi=f=>{f(-1);f(1)},co=f=>{for(const s of[-1,1])for(const t of[-1,1])f(s,t)},O=new Path2D();R(150,217.5,17,O);R(133,200.5,6,O);L.fond(O,.22,0,'evenodd');
 L.jonc(R(145,212.5,13),9.5,.18,.82,0);L.jonc(R(137.6,205.1,8.5),5.4,.34,.5,1);L.jonc(R(134,201.5,6),2.8,.2,.66,0);
 const an=(s,t,a)=>Math.atan2(t*Math.sin(a),s*Math.cos(a));
 if(r===1)co((s,t)=>{const p=new Path2D();p.arc(s*139,t*206.5,6.4,0,7);L.dome(p,4.4,.2,.9,0);const q=new Path2D();q.moveTo(s*139-3.2,t*206.5-3.2);q.lineTo(s*139+3.2,t*206.5+3.2);L.sillon(q,1.3,.35)});
 if(r===2)co((s,t)=>{for(const[a,l,e,x,y]of[[.06,50,8,136,212],[1.5,50,8,145,203],[.36,32,6.5,132,206],[1.2,32,6.5,139,199]]){L.plume(s*x,t*y,Math.atan2(-t*Math.sin(a),-s*Math.cos(a)),l,e,.05*s*t*(a>.8?-1:1))}const p=new Path2D();p.arc(s*141.5,t*208.5,7,0,7);L.dome(p,6,.3,1,2)});
 if(r===3){co((s,t)=>{const p=new Path2D();p.moveTo(s*154,t*176);p.lineTo(s*154,t*212);p.lineTo(s*145,t*221.5);p.lineTo(s*108,t*221.5);p.lineTo(s*116,t*211);p.lineTo(s*137,t*209);p.lineTo(s*142,t*204);p.lineTo(s*144,t*184);p.closePath();L.dome(p,3.4,.2,.88,0);L.pierre(s*141,t*208.5,9.5,9.5,8,.39,2);const q=new Path2D();q.moveTo(s*148.5,t*190);q.lineTo(s*148.5,t*198);q.moveTo(s*122,t*216);q.lineTo(s*130,t*216);L.sillon(q,1.4,.3)});mi(s=>{const p=new Path2D();p.moveTo(s*152,-34);p.lineTo(s*156,0);p.lineTo(s*152,34);p.lineTo(s*139,24);p.lineTo(s*136,0);p.lineTo(s*139,-24);p.closePath();L.dome(p,3,.2,.86,0);L.pierre(s*146,0,5.6,13,8,.39,1.6)})}
 if(r===4){co((s,t)=>{[[.2,1.5,46,7,0],[1.42,1.5,46,7,0],[.48,3,36,7.5,2],[1.1,3,36,7.5,2],[.785,2,31,9,0]].forEach(([a,k,l,e,m])=>L.lame(s*(134+k),t*(201.5+k),Math.atan2(t*Math.sin(a),s*Math.cos(a)),a>.3&&a<1.3?l*.98:26,e,m));[[Math.PI-.05,42,6],[-1.62,42,6]].forEach(([a,l,e])=>L.lame(s*(a>0?128:147),t*(a>0?214:196),Math.atan2(t*Math.sin(a),s*Math.cos(a)),l,e,0));L.pierre(s*140,t*207.5,8.5,8.5,6,0,2)});mi(s=>{for(let i=0;i<4;i++)L.lame(s*147,-62+i*42,Math.atan2(-1.3,s*1),20,5,i%2?2:0)});for(const[a,l,e,m]of[[-.95,34,6.5,2],[.95,34,6.5,2],[-.5,36,7.5,0],[.5,36,7.5,0],[0,34,9,2]])L.lame(Math.sin(a)*6,-210,a-1.5708,l*.95,e,m);L.pierre(0,-211,11,9,6,.52,2.4)}
 if(r===5){mi(s=>{for(let i=5;i>=0;i--){const a=.1+i*.17;L.plume(s*(13+i*3),-211-i*1.2,Math.atan2(-Math.sin(a),s*Math.cos(a)),92-i*12,8.6-i*.5,-s*.13)}for(let i=0;i<4;i++)L.plume(s*(24+i*2),212+i,Math.atan2(Math.sin(.02+i*.16),s*Math.cos(.02+i*.16)),74-i*14,7.4-i*.6,s*.06);L.volute(s*141,-168,11,s>0?1.6:1.54,1.15,-s,4.4);L.volute(s*141,172,11,-1.57,1.15,s,4.4);for(const t of[-1,1])for(let i=0;i<5;i++)L.plume(s*147,t*(12+i*22),Math.atan2(-1,s*.36),25,4.6,s*-.1);L.pierre(s*146,0,5,9,8,.39,1.8)});for(const s of[-1,1])L.plume(s*3,-216,-1.5708+s*.34,29,7,s*.05);L.plume(0,-214,-1.5708,33,8.5,0);L.pierre(0,-211,12.5,12.5,10,0,3.2);co((s,t)=>L.pierre(s*142,t*209,6,6,8,.39,2))}
 if(r===6){mi(s=>{for(let i=6;i>=0;i--){const a=-.12+i*.26;L.plume(s*(118+Math.cos(a)*10),-190-Math.sin(a)*12,Math.atan2(-Math.sin(a),s*Math.cos(a)),i<2?44:58-Math.abs(i-3)*3,8,-s*.2)}for(let i=5;i>=0;i--){const a=.05+i*.2;L.plume(s*(10+i*4),-212-i,Math.atan2(-Math.sin(a),s*Math.cos(a)),84-i*11,7.6,-s*.12)}for(let i=0;i<8;i++)L.plume(s*146,150-i*39,Math.atan2(-1,s*.3),38,6.4,-s*.14);for(let i=0;i<5;i++)L.plume(s*(22+i*3),212+i*.8,Math.atan2(Math.sin(i*.17),s*Math.cos(i*.17)),96-i*17,7.2,s*.08);for(let i=0;i<4;i++)L.plume(s*136,200,Math.atan2(Math.sin(.25+i*.33),s*Math.cos(.25+i*.33)),40,7,s*.12);L.pierre(s*139,-206,9,9,8,.39,2.4);L.pierre(s*139,206,7.5,7.5,8,.39,2.2)});for(const[a,l]of[[-.62,30],[.62,30],[-.3,34],[.3,34],[0,37]])L.lame(Math.sin(a)*8,-212,a-1.5708,l,6.8,a?0:2);L.pierre(0,-211,14,12.5,10,0,3)}
 return L}
/* ---------- la lumière de studio, et les quatre matières ---------- */
const BJE=`vec3 ev(vec3 r){vec3 c=mix(vec3(.10,.09,.14),vec3(.60,.66,.80),ss(-.25,.85,r.y));c=mix(c,vec3(.03,.025,.05),ss(.17,.0,abs(r.y+.34))*.85);c+=vec3(.36,.37,.42)*exp(-dot(r.xy,r.xy)*9.);c+=vec3(.42,.30,.22)*ss(-.25,-.95,r.y);
c+=vec3(1.45)*ss(.13,.05,abs(r.x+.40-r.y*.30))*ss(-.15,.25,r.y);c+=vec3(1.05,1.12,1.25)*ss(.07,.025,abs(r.x-.52-r.y*.22))*ss(-.25,.15,r.y);c+=vec3(.9)*ss(.82,.97,r.y);return c;}`,
 BJF=`precision highp float;varying vec2 v;varying vec3 tx,ty,tz;uniform sampler2D N;uniform vec2 P,S;uniform float T,Q,O;uniform vec3 A,D,L,E,G;`+`HASH`+BJE+`
void main(){vec4 t=texture2D(N,v);if(t.a<.01)discard;vec2 p=(v-.5)*S;vec3 n=vec3(t.rg*2.-1.,0.);n.z=sqrt(max(.04,1.-dot(n,n)));
float a=P.x*.62,b=-P.y*.5;n=normalize(n);n.xz=mat2(cos(a),-sin(a),sin(a),cos(a))*n.xz;n.yz=mat2(cos(b),-sin(b),sin(b),cos(b))*n.yz;
n=mat3(tx,ty,gl_FrontFacing?tz:-tz)*n;vec3 V=normalize(vec3(-p*.0026,1.)),r=reflect(-V,normalize(n)),e=ev(r);float l=dot(e,vec3(.3,.55,.15)),fr=pow(1.-max(0.,dot(n,V)),3.);
vec3 k=mix(D*.35,A,ss(.02,.55,l));k=mix(k,L,ss(.5,1.35,l));vec3 me=k*(.34+l*.86)+L*pow(l*.55,4.)*.5;
if(Q>5.5){float h=r.x*.10+(tz.x+P.x*.6)*.55+(tz.y-P.y*.5)*.4+p.y*.0021+p.x*.0013+T*.03;vec3 u=hu(h);u=mix(u,vec3(1.),.22);me=mix(vec3(l),u*(.35+l*1.0),.68)+vec3(1.)*pow(l*.62,4.)*.7;}
vec3 em=E*(.42+.5*ss(-.6,.9,n.y))+E*.35*l+vec3(1.)*pow(l*.6,3.)*.65;
vec3 ge=G*(.22+l*1.05)+G*fr*.6+vec3(1.)*pow(l*.66,3.)*.95+G*(.22+.16*sin(T*2.2+p.y*.03));
float m=t.b*3.;vec3 c=mix(me,em,ss(.35,.65,m));c=mix(c,ge,ss(1.35,1.65,m));c=mix(c,D*.12,ss(2.4,2.7,m));
gl_FragColor=vec4(min(c,vec3(1.)),t.a*O);}`;
const BJH_='float ss(float a,float b,float x){float t=clamp((x-a)/(b-a),0.,1.);return t*t*(3.-2.*t);}vec3 ss(float a,float b,vec3 x){return vec3(ss(a,b,x.x),ss(a,b,x.y),ss(a,b,x.z));}float h1(float n){return fract(sin(n)*43758.5453);}float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1.,0.)),f.x),mix(h2(i+vec2(0.,1.)),h2(i+vec2(1.,1.)),f.x),f.y);}float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n2(p);p=mat2(.8,.6,-.6,.8)*p*2.03+7.1;a*=.5;}return s;}vec3 hu(float a){return .5+.5*cos(6.2831*(a+vec3(0.,.33,.67)));}';
/* une toile qu’on ne montrera plus rend sa mémoire */
const bjLache=(...l)=>{for(const c of l)if(c&&c.getContext&&c.width)c.width=c.height=0};
/* métaux des raretés : moyen, sombre, clair */
const BJC=[0,['#8f98a8','#2e3442','#f2f6ff'],['#4fae5c','#123f22','#e6ffd8'],['#3b8df0','#0c2a6a','#e2f4ff'],['#9a54f0','#2a0c58','#f2dcff'],['#f0a92c','#7a3a04','#fff3c0'],['#ff7ad0','#3a1a7a','#ffffff']];
const BJT={};/* cadres déjà sculptés : trois au plus en mémoire */
function bjN(id,f,s){let t=BJT[id];if(!t){t=bjTex(f(),s);const l=Object.keys(BJT);if(l.length>(window.LEGER>0?1:3)){BJT[l[0]].dispose();delete BJT[l[0]]}}else delete BJT[id];return BJT[id]=t}
const bjC=c=>new THREE.Color(c),bjU=(o)=>({N:{value:o.n},P:{value:o.p||new THREE.Vector2(.12,.1)},S:{value:new THREE.Vector2(o.w||BJW,o.h||BJH)},T:o.t||{value:2},Q:{value:o.q||0},O:{value:1},A:{value:bjC(o.m[0])},D:{value:bjC(o.m[1])},L:{value:bjC(o.m[2])},E:{value:bjC(o.e)},G:{value:bjC(o.g)}});
const BJV='varying vec2 v;varying vec3 tx,ty,tz;void main(){v=uv;tx=normalize(normalMatrix*vec3(1.,0.,0.));ty=normalize(normalMatrix*vec3(0.,1.,0.));tz=normalize(normalMatrix*vec3(0.,0.,1.));gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',bjMat=(u,x={})=>new THREE.ShaderMaterial(Object.assign({uniforms:u,vertexShader:BJV,fragmentShader:BJF.replace('HASH',BJH_),transparent:true,depthWrite:false,toneMapped:false,fog:false},x));
/* peindre avec la carte graphique, sans toucher à l’écran de jeu : rend une toile ordinaire */
let bjS=null;function bjPeint(mat,W,H){if(!bjS){bjS=new THREE.Scene();bjS.c=new THREE.OrthographicCamera(-.5,.5,.5,-.5,-1,1);bjS.q=new THREE.Mesh(new THREE.PlaneGeometry(1,1));bjS.q.frustumCulled=false;bjS.add(bjS.q)}
 const rt=new THREE.WebGLRenderTarget(W,H,{format:THREE.RGBAFormat,depthBuffer:false}),b=new Uint8Array(W*H*4),sh=ren.shadowMap.needsUpdate,bl=mat.blending;mat.blending=THREE.NoBlending;bjS.q.material=mat;ren.setRenderTarget(rt);ren.clear();ren.render(bjS,bjS.c);ren.readRenderTargetPixels(rt,0,0,W,H,b);ren.setRenderTarget(null);ren.shadowMap.needsUpdate=sh;rt.dispose();mat.blending=bl;garde();
 const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),d=x.createImageData(W,H);for(let y=0;y<H;y++)d.data.set(b.subarray((H-1-y)*W*4,(H-y)*W*4),y*W*4);x.putImageData(d,0,0);return c}
/* le cadre d’une carte, prêt à poser : rareté et type */
const BJI={};function bjCadreI(r,e,z=1.32){const id=r+'.'+e+'.'+z;if(BJI[id])return BJI[id];const m=bjMat(bjU({n:bjN('c'+r,()=>bjCadre(r)),m:BJC[r],e:EL[e].c,g:EL[e].c,q:r})),c=bjPeint(m,Math.round(BJW*z),Math.round(BJH*z));m.dispose();const l=Object.keys(BJI);if(l.length>11)delete BJI[l[0]];return BJI[id]=c}
/* ---------- le dos : une médaille gravée. 0 brume 1 étoile 2 soleil 3 lune 4 plume 5 œil du maître ; f : la face encore vide ---------- */
const BJDW=300,BJDH=435,bjCe=(r,p=new Path2D())=>{p.arc(0,0,r,0,7);p.closePath();return p};
function bjDos(q,f){const L=bjAtelier(BJDW,BJDH,window.LEGER>0?1.7:2.3),R=bjR,mi=f=>{f(-1);f(1)},co=f=>{for(const s of[-1,1])for(const t of[-1,1])f(s,t)};L.fond(R(149.5,217,17),.22,0);const ch=R(131,198.5,6);L.fond(ch,.34,1);
 /* guillochis : des rosaces fines, comme sur un billet */
 L.X.save();L.X.clip(ch);for(let i=0;i<26;i++){const p=new Path2D(),R0=44+i*8.6,n=[12,16,12,8,10,18][q],a=.05+.02*Math.sin(i*1.3);for(let k=0;k<=200;k++){const w=k/200*6.2832,z=R0*(1+a*Math.sin(w*n+(i%2?1.571:0)));p[k?'lineTo':'moveTo'](Math.sin(w)*z,-Math.cos(w)*z*1.18)}L.sillon(p,1.15,.2)}L.X.restore();
 L.jonc(R(143,210.5,12.5),12.5,.16,.86,0);L.jonc(R(133.6,201.1,8),3.4,.2,.72,0);
 {const p=new Path2D();for(const s of[-1,1])for(let i=0;i<9;i++){p.moveTo(s*143,-96+i*24-5);p.lineTo(s*143,-96+i*24+5)}for(const t of[-1,1])for(let i=0;i<5;i++){p.moveTo(-48+i*24-5,t*210.5);p.lineTo(-48+i*24+5,t*210.5)}L.sillon(p,2,.42)}
 if(f){const w=R(104,150,14);L.fond(w,.24,1);L.jonc(w,6,.2,.8,0);for(const x of[L.X,L.M]){x.font='400 170px "Lilita One",sans-serif';x.textAlign='center';x.textBaseline='middle'}const n=9;for(let i=0;i<=n;i++){const t=i/n;L.X.lineWidth=12*(1-t)+.5;L.X.strokeStyle=bjG(.2+.6*bjB(t));L.X.strokeText('?',0,8)}L.X.fillStyle=bjG(.8);L.X.fillText('?',0,8);L.M.strokeStyle=L.M.fillStyle=BJM[0];L.M.lineWidth=10;L.M.strokeText('?',0,8);L.M.fillText('?',0,8);co((s,t)=>L.pierre(s*143,t*210.5,8,8,8,.39,2.4));return L}
 co((s,t)=>{const at=a=>Math.atan2(-t*Math.sin(a),-s*Math.cos(a));for(const[a,l,e,c]of[[.12,78,10,.16],[1.45,96,10,-.16],[.42,62,9,.12],[1.14,72,9,-.12],[.78,58,9.5,0]])L.plume(s*124,t*191,at(a),l,e,c*s*t);L.pierre(s*137.5,t*205,11,11,8,.39,2.8)});
 mi(t=>{for(const s of[-1,1])for(let i=0;i<3;i++)L.plume(s*6,t*186,Math.atan2(-t*(.22+i*.42),s),44-i*8,7,s*t*.1);L.pierre(0,t*187,9,12,8,.39,2.6)});
 L.fond(bjCe(88),.2,3);L.jonc(bjCe(84),13,.14,.94,0);{const p=new Path2D();for(let i=0;i<40;i++){const a=i*.15708;p.moveTo(Math.sin(a)*80,Math.cos(a)*80);p.lineTo(Math.sin(a)*88,Math.cos(a)*88)}L.sillon(p,1.7,.5)}L.jonc(bjCe(73),3.4,.2,.75,0);L.fond(bjCe(71),.3,1);{const p=new Path2D();for(let i=0;i<48;i++){const a=i*.1309;p.moveTo(Math.sin(a)*22,Math.cos(a)*22);p.lineTo(Math.sin(a)*70,Math.cos(a)*70)}L.sillon(p,1,.2)}
 const et=(x,y,r,m=0)=>{for(let i=0;i<4;i++)L.lame(x,y,i*1.5708,r,r*.24,m);for(let i=0;i<4;i++)L.lame(x,y,.7854+i*1.5708,r*.5,r*.16,m)};
 if(q===0){for(let a=0;a<3;a++){const p=new Path2D();for(let i=0;i<=44;i++){const u=i/44,r=13+u*47,w=a*2.0944+u*3.7;p[i?'lineTo':'moveTo'](Math.cos(w)*r,Math.sin(w)*r)}L.jonc(p,11.5,.16,.95,0);const w=a*2.0944+3.7,b=new Path2D();b.arc(Math.cos(w)*60,Math.sin(w)*60,7.4,0,7);L.dome(b,7,.2,1,2)}L.pierre(0,0,17,17,10,0,3.4)}
 if(q===1){for(let i=0;i<8;i++)L.lame(0,0,.3927+i*.7854,44,8,0,.8);for(let i=0;i<8;i++)L.lame(0,0,i*.7854,i%2?56:68,i%2?9:11,0);L.pierre(0,0,17,17,8,.39,3.4)}
 if(q===2){for(let i=0;i<16;i++)L.plume(Math.cos(i*.3927)*22,Math.sin(i*.3927)*22,i*.3927,i%2?34:46,8.5,.16);L.jonc(bjCe(29),6,.2,.95,0);for(let i=0;i<8;i++)L.lame(0,0,i*.7854,27,7,0);L.pierre(0,0,13,13,8,.39,3)}
 if(q===3){const p=new Path2D();p.arc(-4,0,58,.72,5.56);p.bezierCurveTo(-14,-30,-14,30,39.6,38.2);p.closePath();L.dome(p,22,.2,.98,0);for(const[x,y,r]of[[-34,-20,6],[-42,14,8],[-20,36,5],[-24,-42,4]]){const c=new Path2D();c.arc(x,y,r,0,7);L.jonc(c,2,.55,.85,0)}et(34,-6,21,2);et(12,-22,9);et(20,22,8);et(50,24,7)}
 if(q===4){L.plume(-34,46,-.62,78,11,-.1);L.plume(34,46,-2.52,78,11,.1);const y0=64;L.plume(0,y0,-1.5708,128,20,0);const p=new Path2D();for(let i=0;i<13;i++){const y=y0-14-i*8.2;for(const s of[-1,1]){p.moveTo(0,y);p.quadraticCurveTo(s*8,y-3,s*17,y-13)}}L.sillon(p,1.3,.4);L.pierre(0,46,8,10,8,.39,2.6)}
 if(q===5){for(let i=0;i<20;i++)L.lame(Math.cos(i*.31416)*40,Math.sin(i*.31416)*33,i*.31416,i%2?20:28,4.6,0);const p=new Path2D();p.moveTo(-60,0);p.quadraticCurveTo(0,-54,60,0);p.quadraticCurveTo(0,54,-60,0);p.closePath();L.fond(p,.2,3);L.jonc(p,8,.16,.96,0);L.jonc(bjCe(25),4,.2,.8,0);L.pierre(0,0,23,23,14,0,2.4);const c=new Path2D();c.ellipse(0,0,4.6,16,0,0,7);L.fond(c,.1,3)}
 co((s,t)=>{if(q>1)L.pierre(s*47,t*108,4.5,4.5,8,.39,1.6)});return L}
/* leurs couleurs : métal (moyen, sombre, clair), émail, pierre, arc-en-ciel ou non */
const BJD=[[['#8fa6c8','#1c2a4a','#f4f9ff'],'#1f62c4','#5ad8ff',0],[['#aab2c4','#33344e','#ffffff'],'#6a3fb8','#d8a0ff',0],[['#f0a92c','#7a3a04','#fff3c0'],'#a8331a','#ffcf4a',0],[['#a8aef0','#24245e','#ffffff'],'#1e1b66','#8aa8ff',0],[['#e8c890','#5a4a2a','#fffbe8'],'#178a70','#8affd8',0],[['#f0c070','#4a2406','#fff6d0'],'#17101f','#ff6ad0',6]];
const bjDosM=(q,f,x)=>bjMat(bjU({n:bjN('d'+(f?'f':q),()=>bjDos(q,f),8.5),w:BJDW,h:BJDH,m:BJD[q][0],e:BJD[q][1],g:BJD[q][2],q:0}),x),bjDosI=(q,f,z=1.7)=>{const m=bjDosM(q,f),c=bjPeint(m,Math.round(BJDW*z),Math.round(BJDH*z));m.dispose();return c};
const C3P=BJC;
/* le dos d’une carte déjà gagnée : le métal de sa rareté */
function bjDosR(r,z=1.2){const u=bjU({n:bjN('d0',()=>bjDos(0,0),8.5),w:BJDW,h:BJDH,m:BJC[r],e:mixC(BJC[r][0],'#0a0618',.5),g:BJC[r][2],q:r}),m=bjMat(u),c=bjPeint(m,Math.round(BJDW*z),Math.round(BJDH*z));m.dispose();return c}
