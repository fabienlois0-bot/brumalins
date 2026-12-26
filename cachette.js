/* ================ cachettes ================
   une porte, un frigo, un sac fermé… ça cogne derrière et la vraie image se bosse.
   On ouvre pour de bon : deux yeux dans le coin le plus sombre, puis il bondit. Aucune image ne sort du téléphone. */
let CA=null;
const CACS={porte:'Ouvre',frigo:'Ouvre',four:'Ouvre',laver:'Ouvre',valise:'Ouvre',sac:'Ouvre',poubelle:'Ouvre',rideau:'Tire',carton:'Ouvre',cadeau:'Ouvre',casserole:'Ouvre',theiere:'Ouvre',seau:'Regarde dedans',wc:'Ouvre',livre:'Ouvre',lit:'Soulève',canape:'Soulève'};
const CAI={Ouvre:'<path d="M5 21V4l9-2v20l-9-1Z"/><path d="M14 4h5v16h-5" fill="none"/><circle cx="11.300" cy="12.500" r="1.100" fill="#0b1a33" stroke="none"/>',Tire:'<path d="M3 4h18" fill="none"/><path d="M5 4c1 6 0 12-1 17h6c1-5 1-11 0-17Zm9 0c-1 6-1 12 0 17h6c-1-5-2-11-1-17Z"/>',Soulève:'<path d="M3 20h18" fill="none"/><path d="M12 16V5m-5 5 5-5 5 5" fill="none"/>'};
/* petite empreinte de l’image : 20 × 30, corrigée de l’exposition */
const CAW=20,CAH=30;
function empreinte(){const{e,w,h}=vueC();if(!w)return null;const c=empreinte.c=empreinte.c||Object.assign(document.createElement('canvas'),{width:CAW,height:CAH}),x=c.getContext('2d',{willReadFrequently:true}),s=Math.max(LGE/w,HTE/h),l=LGE/s,H0=HTE/s;try{x.drawImage(e,(w-l)/2+l*.06,(h-H0)/2+H0*.1,l*.88,H0*.72,0,0,CAW,CAH);const d=x.getImageData(0,0,CAW,CAH).data,n=CAW*CAH,L=new Float32Array(n),A=new Float32Array(n),B=new Float32Array(n);let m=0;for(let i=0;i<n;i++){const r=d[i*4],g=d[i*4+1],b=d[i*4+2];L[i]=r*.3+g*.59+b*.11;A[i]=r-g;B[i]=b-g;m+=L[i]}m/=n;return{L,A,B,m,g:105/Math.max(24,m)}}catch(_){return null}}
/* part de l’image qui a changé */
const change=(a,b)=>{let n=0;for(let i=0;i<a.L.length;i++)if(Math.abs(a.L[i]*a.g-b.L[i]*b.g)>27||Math.abs(a.A[i]-b.A[i])+Math.abs(a.B[i]-b.B[i])>38)n++;return n/a.L.length};
/* un grand bord vertical bien droit : une porte de placard, un tiroir, un meuble */
function bordDroit(){const q=empreinte();if(!q)return false;for(let x=3;x<CAW-3;x++){let a=0,b=0;for(let y=2;y<CAH-2;y++){const d=(q.L[y*CAW+x+1]-q.L[y*CAW+x-1])*q.g;if(d>13)a++;else if(d<-13)b++}if(Math.max(a,b)>(CAH-4)*.6)return true}return false}
const cachoir=()=>{if(!ar||PHO)return'';if(CACS[su])return CACS[su];if(!gy||!['bois','metal','plastique','platre','carton'].includes(su))return'';const f=cam.getWorldDirection(V(0,0,0));return f.y>-.4&&f.y<.6&&bordDroit()?'Ouvre':''};
function cacDebut(n,v){finCac();const u=.5,w=.46;n.u=[u,w];n.d=dirDoigt(u,w);CA={h:H,n,v,k:n.k[0],d:n.d.clone(),u,w,st:'toc',t:0,s:.5,i:0,a:0,te:0,ch:0,q0:cam.quaternion.clone(),b:null,cs:teintes(u,w)};
 if(AP&&AP.g)AP.g.visible=false;if(AP&&AP.y){sc.remove(AP.y);AP.y=null}say('');const b=$('ouvC');b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+(CAI[v]||CAI.Ouvre)+'</svg><span>'+v+' !</span>';b.hidden=true;$('lhi').hidden=true;$('apb').hidden=true}
function finCac(){const c=CA;CA=null;$('ouvC').hidden=true;$('cav').className='';if(!c)return;if(c.b){sc.remove(c.b);c.b.geometry.dispose();c.b.material.dispose()}if(c.y){sc.remove(c.y);c.y.material.dispose()}SON.antre(null);if(H===c.h&&H&&H.ph==='scan'&&AP&&AP.g){AP.g.visible=true;apUI()}}
const cacD=()=>gy?CA.d:dirDoigt(CA.u,CA.w),cacP=(l=5.6)=>cam.position.clone().addScaledVector(cacD(),l);
/* un coup contre la porte, venu de l’intérieur */
function coupC(f){const c=CA,P=cacP(),r=SP[c.k].r;c.a=f;c.x=(R()-.5)*.9;c.y0=(R()-.5)*.9;SON.touche(matS(),.55+.45*f,{pos:P,sourd:900+500*f});SON.touche('coup',.3+.4*f,{pos:P,sourd:700});TACT.coup(.45+.5*f);H.choc=Math.max(H.choc||0,.05*f);const p=P.clone().addScaledVector(camR(),c.x).addScaledVector(camU(),c.y0);eclat3(p,c.cs,3+Math.round(f*4),1.3,.045);if(r>3)VFX.flash(p,RC[r],1.1+.3*r,{vie:.28})}
/* tu toques, il répond */
function toque(){const c=CA;if(!c||c.st!=='toc')return;wake();SON.touche(matS(),.7);buzz(10);c.s=.38;c.rep=2}
function ouvreC(q){const c=CA;if(!c||c.st!=='toc')return;q=q||empreinte();c.st='noir';c.t=0;$('ouvC').hidden=true;
 /* le coin le plus sombre, plutôt vers le milieu */
 let m=1e9;if(q)for(let y=5;y<CAH-5;y++)for(let x=3;x<CAW-3;x++){let s=0;for(let j=-2;j<3;j++)for(let i=-2;i<3;i++)s+=q.L[(y+j)*CAW+x+i];s=s/25+46*Math.hypot((x+.5)/CAW-.5,((y+.5)/CAH-.5)*1.2);if(s<m){m=s;c.u=.06+.88*(x+.5)/CAW;c.w=.1+.72*(y+.5)/CAH}}
 c.d=dirDoigt(c.u,c.w);c.cs=teintes(c.u,c.w);const r=SP[c.k].r,v=$('cav');v.style.setProperty('--x',c.u*100+'%');v.style.setProperty('--y',c.w*100+'%');v.className='on';SON.touche(matS(),.8);SON.pack.noir(Math.max(4,r));buzz([14,30,14]);c.y=yeux(r>3?RC[r]:'#fff2b0');sc.add(c.y);S.cac=(S.cac||0)+1;save()}
function bondit(){const c=CA,n=c.n,u=c.u,w=Math.min(.74,c.w+.1);finCac();ambuscade(n,u,w)}
/* la rencontre commence là, sans fruit */
function ambuscade(n,u,w,cc,ou){const o=AP,cs=teintes(u,w),d=ou?ou.d.clone():dirDoigt(u,w);if(!o)return;o.cc=cc?1:0;if(o.y){sc.remove(o.y);o.y=null}o.amb=1;o.st='pose';o.s=0;o.h=0;o.vy=0;o.r=o.r1=0;o.x=0;o.reste=1;o.c=0;o.t1=.3;o.t0=.17;o.g.visible=false;o.uv=[u,w];o.cs=cs;o.a=o.g.position.clone();if(ANC.pret()&&!PHO){ANC.pose(u,w);ANC.fige=true}H.dir=d.clone();H.A=ou?ou.A:5.6;H.ds=0;H.mc=0;poseA(1);o.z=cam.position.clone().addScaledVector(d,5.6);n.d=d.clone();n.u=[u,w];H.nid=n;arrive();H.u=1;H.arr=0;H.stop=0}
function cacF(dt,t){const c=CA;if(!c)return false;if(c.h!==H||H.ph!=='scan'||!ar||!AP||AP.st!=='main'){finCac();return false}c.t+=dt;if(AP.g)AP.g.visible=false;
 const f=cam.getWorldDirection(V(0,0,0)),v=c.a;c.a*=Math.exp(-dt*(v>.5?7:10));
 if(!c.b){c.b=bosse();sc.add(c.b)}const P=cacP();
 c.b.visible=c.a>.02&&c.st==='toc';if(c.b.visible)bosseF(c.b,P.clone().addScaledVector(camR(),c.x||0).addScaledVector(camU(),c.y0||0),1.9+.5*c.a,c.a*1.15*(1+.25*Math.sin(t*60)*c.a));
 if(c.st==='toc'){
  if(gy&&f.angleTo(c.d)>.85&&c.t>1){const n=H;finCac();n.nid=null;return true}
  /* deux ou trois coups, un silence, une plainte étouffée */
  if((c.s-=dt)<0){const n=c.rep||2+(c.i%5===4?2:c.i%2);c.j=(c.j||0)+1;coupC(clamp(.55+.12*c.j+Math.min(.25,c.t*.02),0,1));if(c.j>=n){c.j=0;c.rep=0;c.i++;c.s=1.1+R()*.9;const k=c.k;SON.voix(k,c.i%3===2?'colere':'cache',{v:.55,at:.35,pos:P,sourd:620});if(c.i===1){$('ouvC').hidden=false}}else c.s=.17+R()*.08}
  /* l’ouverture : une grande part de l’image change alors que le téléphone n’a presque pas tourné */
  if((c.te-=dt)<0){c.te=.1;const q=empreinte();if(q){if(!c.r){c.r=q;c.p=q}const d0=change(c.r,q),d1=change(c.p,q),ro=gy?cam.quaternion.angleTo(c.q0):0;c.p=q;c.dg=[d0,d1,ro];
    if(ro>.24){if(d1<.14){c.r=q;c.q0.copy(cam.quaternion)}c.ch=0}
    else if(d0>.36&&c.t>1.6){c.ch+=.1;if(c.ch>.25&&d1<.22||c.ch>.9){ouvreC(q)}}
    else{c.ch=Math.max(0,c.ch-.05);if(d0<.2){for(let i=0;i<q.L.length;i++){c.r.L[i]+=(q.L[i]-c.r.L[i])*.05;c.r.A[i]+=(q.A[i]-c.r.A[i])*.05;c.r.B[i]+=(q.B[i]-c.r.B[i])*.05}c.r.g+=(q.g-c.r.g)*.05;c.q0.slerp(cam.quaternion,.05)}}}}
  return true}
 /* dedans : le noir, deux yeux, un battement… */
 const T=1.35+SP[c.k].r*.17,y=c.y,cl=c.t>.62&&c.t<.72||c.t>.86&&c.t<.94?.05:1;y.position.copy(P);y.material.opacity=clamp((c.t-.3)*5,0,1);const g=.6+.12*c.t+(c.t>T-.2?(c.t-T+.2)*3:0);y.scale.set(g,g*.5*cl,1);
 if((c.s-=dt)<0){c.s=.42-.2*clamp(c.t/T,0,1);SON.pack.coeur(clamp(c.t/T,0,1));TACT.coup(.3+.6*clamp(c.t/T,0,1))}
 if(c.t>T&&(c.n.pr||c.t>7))bondit();return true}
$('ouvC').onclick=()=>{if(CA&&CA.t>1)ouvreC()};
