/* ================ silhouettes et évolutions ================
   1. chaque espèce d’une même famille a son propre gabarit (trapu, élancé, long cou, grosse tête…)
   2. à chaque forme, le monstre gagne une vraie tenue, taillée dans la matière de son type et posée sur sa peau */
const EVO=(()=>{
 const T=THREE,hs=CR.hs,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),mx=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)},fr=x=>x-Math.floor(x);
 /* matière de la tenue pour chaque type */
 const FA='flamme feuille roc eclair nageoire cristal acier epine plume plume roc cristal epine epine os eclair ruban ruban acier plume plume ruban cristal os feuille ruban epine acier roc cristal cristal ruban acier feuille feuille eclair roc nageoire eclair roc ruban feuille nageoire acier acier os plume plume flamme feuille nageoire ruban'.split(' ');
 const tc=new T.Color(),hx=(c,h=0,s=1,l=0)=>{const o={};tc.set(c).getHSL(o);return'#'+tc.setHSL((o.h+h+1)%1,cl(o.s*s,0,1),cl(o.l+l,.03,.96)).getHexString()};
 let RANG=null;const rang=k=>{if(!RANG){RANG={};const n={};if(typeof COD!=='undefined')for(const q in COD){const p=COD[q].split('.')[0];RANG[q]=[p,n[p]=(n[p]??-1)+1]}}return RANG[k]};
 /* gabarits : pattes, tronc haut, long, large, tête, cou, queue */
 const GAB=[[1,1,1,1,1,0,1],[.62,1.02,1.02,1.26,1.2,0,.8],[1.5,.94,.9,.84,.86,.1,1.2],[1.12,.95,.92,.9,.8,.62,1],[.66,.92,1.42,.98,.95,.08,1.5],[.7,1.16,.8,1.16,1.42,-.05,.7],[1.02,1.32,1.08,1.36,.76,.05,.85],[.86,1.2,.86,1.42,.88,-.06,.6],[1.36,1.12,1.22,.98,1.08,.28,1.35],[.95,.82,.92,.86,1.5,.06,1.1],[1.22,.9,1.34,.92,.78,.36,1.7]];
 const SANS=new Set('couteau crayon baudruche manette parapluie enceinte sac haltere ciseaux masque stetson des dessin bonhomme cadeau sapin roue bidon tenaille bolide horloge chandelier piano saxo violon tambours rockeur vinyle coeur larme rage effroi joie navire phare livre basket miroir theiere sablier echecs poupee moto train valise lune etoile nuage ombre mimic totem oeil drap cactus porteur arbre plante'.split(' '));
 const TIGE=new Set('mille ver snail serpent lung hydre ruban manta poisson wisp pieuvre meduse baleine requin koi cobra hippocampe'.split(' '));
 /* ceux qui ont un vrai cou à allonger */
 const COU=new Set('quad raptor dragon cerf centaur croc heron bird echasse griffon felin destrier vouivre lung hydre ptero renard loup turtle chat rhino ours mammouth cameleon'.split(' '));
 const st2=s=>[.8,.9,1,1.08,1.15][s];

 function EVO(spec,st,A){const k=spec.id,{pr,hn,bn,ix,extra,H,E,C,BX,W,low}=A;if(!k||spec.hd||k[0]==='_'||!pr.length)return null;
  const rg=rang(k),plan=rg?rg[0]:'',va=rg?rg[1]:0;let sd=7;for(const c of k)sd=sd*31+c.charCodeAt(0)>>>0;sd%=9973;const r=i=>hs(sd,i,77),gd=(i,n)=>Math.floor(fr(va*[.618034,.414214,.732051,.302776,.236068,.561553,.645751,.854102][i%8]+(rg?i*.37:0)+r(i+20)*(rg?.12:1))*n*.99999);
  const sp=typeof SP!=='undefined'&&SP[k],els=sp?sp.el:[23],e1=els[0]??23,e2=els[1]??e1,fam=FA[e1]||'os',fa2=FA[e2]||fam,EC=i=>EL[i]?EL[i].c:'#d0a060';
  /* ---- qui est la tête, qui est le corps ---- */
  const enf=n=>{const s=new Set(),i0=ix[n];if(i0==null)return s;s.add(i0);for(let z=0;z<4;z++)bn.forEach((b,i)=>{if(s.has(b.q))s.add(i)});return s},vol=p=>p.sub?0:p.t?p.b[0]*p.b[1]*p.b[2]:p.r1*p.r2*(Math.hypot(p.b[0]-p.a[0],p.b[1]-p.a[1],p.b[2]-p.a[2])+p.r1),ce=p=>p.t?p.a.slice():p.a.map((v,i)=>(v+p.b[i])/2),ray=p=>p.t?p.b:[p.r1,p.r1,p.r1];
  let T1=ix.head!=null?enf('head'):new Set();const gros=f=>pr.filter(p=>!p.sub&&f(p)).reduce((a,b)=>!a||vol(b)>vol(a)?b:a,null);let mt=T1.size?gros(p=>T1.has(p.b0)):null,mc=gros(p=>!T1.has(p.b0));if(!mc){mc=mt;T1=new Set()}if(!mt||ix.head===ix.body){mt=mc}
  /* ---- 1. le gabarit ---- */
  {const B0=ce(mc),h0=bn[ix.head]?bn[ix.head].p.slice():ce(mt),y0=Math.max(.12,(B0[1]-ray(mc)[1]*.55)),rigid=SANS.has(plan)||!rg,tg=TIGE.has(plan);let g=GAB[0];if(rg&&!rigid)g=GAB[(va*7+Math.floor(va/11)*3)%11];
   const f=st2(st),j=(i)=>1+(r(i)-.5)*(rigid?0:.12);let[J,V,L,G,Hh,N,Q]=[g[0]*j(1),g[1]*j(2),g[2]*j(3),g[3]*j(4),g[4]*j(5),g[5],g[6]*j(6)];if(!COU.has(plan))N*=.12;if(tg){J=1;N*=.3;V=mx(1,V,.6)}if(rigid){J=mx(1,f,.5);V=mx(1,f,.3)}else{J*=f;V*=[.94,.97,1,1.04,1.07][st];G*=[1.08,1.03,1,1.02,1.05][st];Hh*=[1.08,1.02,1,.98,.98][st];N+=[-.04,0,0,.05,.1][st]}
   /* jamais une tête sans corps */{const m=a=>Math.cbrt(a[0]*a[1]*a[2]),h2=[1.32,1.14,1,.97,.94][st];if(T1.size&&!rigid)Hh=Math.min(Hh,Math.max(.82,1.04*m(ray(mc))/(m(ray(mt))*h2)))}
   if(!rigid||f!==1){const zt=B0[2]-ray(mc)[2]*.75,dh=[h0[0]-B0[0],h0[1]-B0[1],h0[2]-B0[2]],lh=Math.hypot(...dh)||1,u=dh.map(v=>v/lh),haut=T1.size&&lh>.3?1:0,ry=ray(mc)[1]+.3;
    const M0=p=>{let[x,y,z]=p;const s=((x-B0[0])*u[0]+(y-B0[1])*u[1]+(z-B0[2])*u[2])/lh,w=haut?ss(.35,1,s)*ss(y0*.7,y0*1.25,y):0,Y=y<y0?y*J:y0*J+(y-y0)*V,Z=z<zt?zt*L+(z-zt)*Q:z*L;return[x*G,Y+u[1]*N*w*ry*1.2+N*w*ry*.5,Z+u[2]*N*w*ry*.7]},h1=M0(h0),Mt=p=>p.map((v,i)=>h1[i]+(v-h0[i])*Hh),mr=(G+V+L)/3;
    for(const p of pr){const te=T1.has(p.b0),m=te?Mt:M0;if(p.t){const bas=p.a[1]<y0*.8,a=p.a;p.a=m(a);p.b=te?p.b.map(v=>v*Hh):[p.b[0]*mx(1,G,.8),p.b[1]*(bas?mx(1,J,.5):V),p.b[2]*(a[2]<zt?mx(1,Q,.5):mx(1,L,bas?.5:.9))]}else{const mid=(p.a[1]+p.b[1])/2;p.a=m(p.a);p.b=m(p.b);const q=te?Hh:mid<y0?mx(1,G,.75)*mx(1,1/Math.sqrt(J),.45):mx(1,mr,.8);p.r1*=q;p.r2*=q}}
    for(const h of hn){const te=T1.has(h.b);h.p=(te?Mt:M0)(h.p);const q=te?Hh:mx(1,mr,.7);h.len*=q;h.r*=q}
    for(const e of extra){const te=T1.has(ix[e.bone||'head']);e.p=(te?Mt:M0)(e.p);if(e.r)e.r*=te?Hh:mr;if(e.wing){const R0=e.R,q=mx(1,(G+V)/2,.6);e.R=u=>R0(u)*q}if(e.halo)e.halo*=te?Hh:mr}
    bn.forEach((b,i)=>{if(i)b.p=(T1.has(i)?Mt:M0)(b.p)})}}
  /* la tête reste toujours attachée au corps */
  if(T1.size){const a=ce(mc),b=ce(mt),L=pr.filter(p=>!p.sub);let g=0;const D0=P=>{let d=9;for(const p of L){const q=A.pd(p,...P);if(q<d)d=q}return d};for(let i=1;i<12;i++)g=Math.max(g,D0(a.map((v,j)=>mx(v,b[j],i/12))));A.gap=g;if(g>.015&&!SANS.has(plan)){const R=Math.min(...ray(mt),...ray(mc))*.42;pr.push({t:0,a,b,r1:R*1.25,r2:R,c:mc.c,b0:mc.b0,k:.14,s:mc.s,ro:mc.ro,g:0,f:mc.f,sub:0,ob:1})}}
  /* les ornements de naissance poussent avec l’âge */
  for(const h of hn)if(!h.o.fix){h.len*=[.62,.86,1,1.16,1.34][st];h.r*=[.8,.92,1,1.08,1.18][st]}for(const e of extra)if(e.wing&&st>2){const R0=e.R;e.R=u=>R0(u)*(st>3?1.28:1.12)}
  if(!st)return null;

  /* ---- 2. la tenue ---- */
  const HB=T1.size?'head':bn[mc.b0].n,BB=bn[mc.b0].n,hc=ce(mt),hr=ray(mt),bc=ce(mc),br=ray(mc),hR=cl((hr[0]+hr[1]+hr[2])/3,.16,.75),bR=cl((br[0]+br[1]+br[2])/3,.22,.95),PH=pr.filter(p=>!p.sub&&(T1.size?T1.has(p.b0):1)),PB=pr.filter(p=>!p.sub&&!T1.has(p.b0)),lg=T1.size?PB:PH;
  const dis=(L,x,y,z)=>{let d=9;for(const p of L){const q=A.pd(p,x,y,z);if(q<d)d=q}return d};
  /* un rayon vient toucher la peau */
  const tir=(L,o,d,m=6)=>{const n=Math.hypot(...d)||1,u=d.map(v=>v/n);let t=0;for(let i=0;i<60;i++){const x=o[0]+u[0]*t,y=o[1]+u[1]*t,z=o[2]+u[2]*t,q=dis(L,x,y,z);if(q<.006)return[x+u[0]*.03,y+u[1]*.03,z+u[2]*.03];t+=Math.max(.008,q*.9);if(t>m)return null}return null};
  const vers=(L,c,d)=>{const n=Math.hypot(...d)||1,u=d.map(v=>v/n);return tir(L,c.map((v,i)=>v+u[i]*3),u.map(v=>-v),3.4)};
  const C1=EC(e1),C2=EC(e2);
  const TON={flamme:c=>['#4a1008',hx(c,.03,1.4,.08)],feuille:c=>[hx(c,0,1,-.34),hx(c,.02,1.1,.06)],roc:c=>[hx(c,0,.7,-.36),hx(c,0,.8,.04)],eclair:c=>[hx(c,-.02,1.1,-.3),hx(c,0,1.3,.14)],nageoire:c=>[hx(c,.02,1.1,-.36),hx(c,-.03,1.2,.16)],cristal:c=>[hx(c,.02,1.1,-.24),hx(c,0,1,.26)],acier:c=>['#30343c',hx(c,0,.35,.2)],epine:c=>['#120c18',hx(c,0,1.2,.02)],plume:c=>[hx(c,0,1,-.24),hx(c,0,.7,.2)],os:()=>['#6e5836','#fff2d8'],ruban:c=>[hx(c,0,1.2,-.2),hx(c,.08,1.2,.1)]};
  const mk=(f,c)=>{const[a,b]=TON[f](c);
   /* une pointe dans la matière du type */
   return(p,d,len,ra,bone,be=[0,0,0],i=0)=>{if(!p)return;const h=(dd,l,q,bb,o)=>H(p,dd,l,q,bb,a,b,bone,{fix:1,...o}),pl=(x)=>[d[0]+x*(Math.abs(d[2])>Math.abs(d[0])?.8:.1),d[1],d[2]+x*(Math.abs(d[2])>Math.abs(d[0])?.1:.8)];
    if(f==='flamme'){h(d,len*1.1,ra*1.3,[be[0],be[1]+1.1,be[2]],{g:1.5,gt:1,ro:.4,flat:.7});if(!low||i%2)h(pl(.35),len*.7,ra*.9,[be[0],be[1]+1.3,be[2]],{g:1.7,gt:1,ro:.4,flat:.7})}
    else if(f==='feuille'){h(d,len*1.05,ra*2.1,[be[0],be[1]-.5,be[2]],{flat:.15,ro:.55,g:.12,gt:1});if(!low&&i%2===0)h(pl(-.5),len*.62,ra*1.5,[be[0],be[1]-.9,be[2]],{flat:.15,ro:.55})}
    else if(f==='roc'){h(d,len*.85,ra*1.75,be,{seg:4,s:1.7,ro:.88});if(!low)h(pl(.55),len*.45,ra*1.3,be,{seg:3,s:1.7,ro:.88})}
    else if(f==='eclair'){const n=Math.hypot(...d)||1,u=d.map(v=>v/n),z=.32;let q=p.slice();for(let j=0;j<3;j++){const s=j%2?-1:1,w=[u[0]+(Math.abs(u[0])<.5?s*z:0),u[1],u[2]+(Math.abs(u[0])<.5?0:s*z)],m=Math.hypot(...w),l=len*(.46-j*.06);H(q,w,l*(j<2?1.5:1.3),ra*(1.25-j*.3),[0,0,0],j?b:a,b,bone,{fix:1,seg:4,flat:.5,g:.5+j*.5,ro:.15,s:.1});q=q.map((v,i)=>v+w[i]/m*l*.8)}}
    else if(f==='nageoire'){h(d,len*1.1,ra*2.4,[be[0],be[1]-.3,be[2]-.5],{flat:.11,ro:.12,g:.6,gt:1})}
    else if(f==='cristal'){h(d,len,ra*1.35,0,{seg:3,s:0,ro:.05,g:.45,gt:1,shade:1});if(!low||i%2)h(pl(i%2?.6:-.6),len*.55,ra,0,{seg:3,s:0,ro:.05,g:.3,gt:1,shade:1})}
    else if(f==='acier'){h(d,len*1.02,ra*1.9,[be[0]*.5,be[1]*.5,be[2]*.5],{flat:.2,ro:.13,s:.1,seg:6});if(!low)h(d,len*.3,ra*2.2,0,{ro:.2,s:.2,seg:3})}
    else if(f==='epine'){h(d,len*1.2,ra*.95,[be[0]*1.5,be[1]+.5,be[2]*1.5-.6],{ro:.28,g:.7,gt:1})}
    else if(f==='plume'){h(d,len*1.05,ra*1.9,[be[0],be[1]-.6,be[2]-.4],{flat:.16,ro:.6});if(!low)h(pl(.4),len*.78,ra*1.5,[be[0],be[1]-.8,be[2]-.5],{flat:.16,ro:.6})}
    else if(f==='os'){h(d,len,ra*1.3,[be[0]*1.2,be[1]*1.2,be[2]*1.2],{rid:1,ro:.4,s:.5})}
    else{h(d,len*.95,ra*1.25,[be[0]*1.4,be[1]*1.4,be[2]*1.4],{ro:.25,s:.1,flat:.75});}}};
  const P1=mk(fam,C1),P2=mk(fa2,C2),gl=hx(C1,0,1.3,.1),gl2=hx(C2,0,1.3,.1),k1=[0,.62,.9,1.12,1.4][st],nh=hn.filter(h=>T1.has(h.b)&&h.len>hR*.7&&h.p[1]>hc[1]-hR*.1).length;
  const pc=(x,y,z)=>vers(PH,hc,[x,y,z]);
  /* cornes et couronnes de tête */
  const cornes=(n,s)=>{const L=hR*s,R=hR*.17*Math.sqrt(s);if(n===4){P1(pc(0,.75,.75),[0,1,.75],L*1.5,R*1.15,HB,[0,.4,0]);return}
   if(n===5){for(let i=0;i<5;i++){const x=(i-2)/2;P1(pc(x*.8,1,-.05),[x*.8,1,-.12],L*(1.15-Math.abs(x)*.35),R*.95,HB,[0,0,0],i)}return}
   if(n===9){for(let i=0;i<4;i++)P1(pc(0,1,.55-i*.45),[0,1,-.35-i*.12],L*[.75,1.15,1,.7][i],R*1.05,HB,[0,-.2,-.7],i);return}
   for(const q of[1,-1]){
    if(n===0)P1(pc(q*.5,1,-.1),[q*.35,1,-.3],L*1.35,R,HB,[0,-.1,-.7]);
    if(n===1)P1(pc(q*1,.55,0),[q*1,.2,.1],L*1.45,R*1.1,HB,[-q*.9,1.7,.5]);
    if(n===2){H(pc(q*.75,.75,-.1)||hc,[q*.7,.6,-.9],L*2.5,R*1.45,[q*.55,-3.4,2.1],...TON[fam](C1),HB,{fix:1,rid:1,seg:low?9:15,ro:.4,s:.6,g:.25,gt:1})}
    if(n===3){const p=pc(q*.45,1,-.1);P1(p,[q*.6,1,-.25],L*1.7,R*.9,HB,[-q*.5,.6,0]);if(p)for(let j=0;j<3;j++)P1([p[0]+q*L*(.2+j*.22),p[1]+L*(.38+j*.36),p[2]-L*(.1+j*.05)],[q*(.9-j*.3),.6+j*.3,j%2?-.6:.7],L*(.62-j*.08),R*.6,HB,[0,.8,0],j)}
    if(n===6)P1(pc(q*.6,.8,.35),[q*.35,.5,1],L*1.3,R,HB,[0,1.2,.2]);
    if(n===7){const p=pc(q*.4,1,.1);P1(p,[q*.5,1,.1],L*1.5,R*.55,HB,[q*.5,-.3,.6]);if(p){const g=[p[0]+q*L*.62,p[1]+L*1.15,p[2]+L*.3];E(g,[R*1.1,R*1.1,R*1.1],hx(gl,0,1.3,-.1),HB,{k:.01,f:0,g:.5,s:0,ro:.1})}}
    if(n===8){P1(pc(q*.45,1,.05),[q*.3,1,-.15],L*1.1,R*.9,HB,[0,0,-.5]);P1(pc(q*.95,.55,-.15),[q*1,.55,-.5],L*.95,R*.85,HB,[0,.8,-.3],1)}}};
  /* le long du dos */
  const bz=PB.filter(p=>bn[p.b0].n===BB||/tail|t\d|q\d/.test(bn[p.b0].n)),z0=bc[2]+br[2]*.7,z1=Math.min(bc[2]-br[2]*.85,...bz.map(p=>ce(p)[2])),haut=(x,z)=>tir(PB,[bc[0]+x,bc[1]+br[1]+2.2,z],[0,-1,0],3.6);
  const os0=(p)=>{let b=mc.b0,d=9;for(const q of PB){const e=A.pd(q,...p);if(e<d){d=e;b=q.b0}}return bn[b].n};
  const dos=(n,s)=>{const L=bR*s*.95,R=bR*.14*Math.sqrt(s),N0=n===4?11:n===3?3:6;for(let i=0;i<N0;i++){const u=i/(N0-1),z=mx(z0,z1,n===3?u*.35:u*.92),be=Math.sin((u*.8+.18)*3.14),x=n===1?bR*.26:0;for(const q of n===1?[1,-1]:[1]){const p=haut(q*x,z);if(!p||p[1]<bc[1]-br[1]*.5)continue;const bo=os0(p);
     if(n===0)P2(p,[0,1,-.45],L*(.6+be*.75),R,bo,[0,-.2,-.6],i);if(n===1)P2(p,[q*.6,1,-.45],L*(.5+be*.6),R*.9,bo,[q*.2,0,-.6],i);
     if(n===2){const s2=i%2?1:-1;P2([p[0]+s2*bR*.07,p[1],p[2]],[s2*.3,1,-.2],L*(.55+be*.85),R*1.7,bo,[0,0,-.2],i)}
     if(n===3)for(const s2 of[0,1,-1])P2([p[0]+s2*bR*.3,p[1]-Math.abs(s2)*bR*.06,p[2]],[s2*.75,1,-.6-i*.2],L*(1.35-i*.28-Math.abs(s2)*.25),R*1.25,bo,[s2*.2,.1,-.5],i);
     if(n===4)P2(p,[0,1,-.55-u*.4],L*(.35+be*1.15),R*1.05,bo,[0,-.1,-.5],i);
     if(n===5)P2(p,[(i%2?.35:-.35),.75,-1],L*(.9+be*.8),R*.75,bo,[0,-.5,-.9],i)}}};
  /* collerette autour du cou */
  const col=s=>{const ax=[0,hc[1]-bc[1],hc[2]-bc[2]],l=Math.hypot(...ax);if(!T1.size||l<.25)return;const u=ax.map(v=>v/l),c=[hc[0]-u[0]*hR*.55,hc[1]-u[1]*hR*.55,hc[2]-u[2]*hR*.55],n=low?9:13;for(let i=0;i<n;i++){const t=(i/(n-1)-.5)*4.4,sx=Math.sin(t),cy=Math.cos(t),d=[sx,cy*u[2],-cy*u[1]],p=vers(pr.filter(p=>!p.sub),c,d);if(p&&Math.hypot(p[0]-c[0],p[1]-c[1],p[2]-c[2])<hR*2)P1(p,[d[0]-u[0]*.55,d[1]-u[1]*.55+.1,d[2]-u[2]*.55],hR*s*(1.1+.45*cy),hR*.17,HB,[0,-.3,-.5],i)}};
  /* épaulières */
  const ep=(n,s)=>{for(const q of[1,-1]){const p=tir(PB,[bc[0]+q*(br[0]+2),bc[1]+br[1]*.45,bc[2]+br[2]*.42],[-q,-.12,0],3.5);if(!p)continue;const b=os0(p),L=bR*s*.92,R=bR*.15;
    if(n===0||n===3)for(let j=0;j<3;j++)P1([p[0],p[1]+j*.03,p[2]-(j-1)*bR*.2],[q*1,.75-Math.abs(j-1)*.2,-(j-1)*.5-.2],L*(j===1?1.15:.75),R,b,[0,.6,0],j);
    if(n===1||n===3){const[a,c]=TON[fam](C1);E([p[0]-q*.02,p[1]+.02,p[2]],[bR*.2,bR*.3,bR*.34],hx(a,0,1,.12),b,{k:.02,f:0,ro:fam==='acier'?.15:.4,s:.3});E([p[0]+q*bR*.13,p[1]+.02,p[2]],[bR*.1,bR*.13,bR*.13],hx(gl,0,1.3,-.1),b,{k:.02,f:0,g:.6,s:0,ro:.1})}
    if(n===2)for(let j=0;j<5;j++)P1([p[0],p[1]+(j-2)*-bR*.09,p[2]-j*bR*.05],[q*1,.7-j*.38,-.55],L*(1.05-j*.1),R*.95,b,[0,-.5,-.6],j)}};
  /* bout de la queue */
  const qu=(n,s)=>{let b=null,z=1e9,l=PB.filter(p=>/tail|^q\d|^t\d/.test(bn[p.b0].n));if(!l.length)l=PB;let q0=null;for(const p of l)for(const e of p.t?[[p.a[0],p.a[1],p.a[2]-p.b[2]*.7]]:[p.a,p.b])if(e[2]<z){z=e[2];q0=e;b=bn[p.b0].n}if(!q0||z>bc[2]-br[2]*.9)return;const L=bR*s*.95,R=bR*.15,p=q0;
    if(n===0)for(let i=0;i<7;i++){const t=i*.8976;P2(p,[Math.sin(t),Math.cos(t)*.9+.15,-.75],L*.75,R*.95,b,[0,0,0],i)}
    if(n===1){P2(p,[0,.35,-1],L*1.6,R*1.6,b,[0,1,0]);for(const q of[1,-1])P2(p,[q*.8,.2,-.8],L*.8,R,b,[-q*.3,.7,-.3],1)}
    if(n===2)for(let i=0;i<5;i++)P2(p,[(i-2)*.42,.75-Math.abs(i-2)*.12,-1],L*(1.35-Math.abs(i-2)*.17),R*1.1,b,[0,.5,0],i);
    if(n===3){E(p,[bR*.24,bR*.24,bR*.26],hx(TON[fa2](C2)[0],0,1,.1),b,{k:.03,f:0,ro:.35});for(let i=0;i<9;i++){const t=i*2.4,y=1-i/4.5,m=Math.sqrt(Math.max(0,1-y*y)),d=[Math.sin(t)*m,y,Math.cos(t)*m];P2([p[0]+d[0]*bR*.16,p[1]+d[1]*bR*.16,p[2]+d[2]*bR*.16],d,L*.55,R*.85,b,[0,0,0],i)}}
    if(n===4)E(p,[bR*.17,bR*.17,bR*.17],hx(gl2,0,1.3,-.1),b,{k:.02,f:0,g:.8,s:0,ro:.05})};
  /* bracelets à pointes */
  const br0=s=>{const y=(bc[1]-br[1]*.6)*.55,l=PB.filter(p=>!p.t&&Math.min(p.a[1],p.b[1])<y&&Math.max(p.a[1],p.b[1])<bc[1]&&p.r1<bR*.6&&Math.abs(p.a[1]-p.b[1])>.12).sort((a,b)=>vol(b)-vol(a)).slice(0,4);for(const p of l){const b=bn[p.b0].n,c=ce(p),q=Math.sign(c[0])||1,R=Math.max(p.r1,p.r2)*1.18;E(c,[R*1.05,R*.34,R*1.05],hx(TON[fam](C1)[0],0,1,.1),b,{k:.015,f:0,ro:.3,s:.2});for(let j=0;j<2;j++)P1([c[0]+q*R*.8,c[1],c[2]-(j?R*.5:0)],[q*1,.5,j?-1:-.2],R*2*s,R*.34,b,[0,.6,-.2],j)}};
  const gemme=(p,s,b)=>{if(!p)return;E(p,[s*1.35,s*1.5,s*.8],hx(TON[fam](C1)[0],0,1,.06),b,{k:.02,f:0,ro:.3,s:.2});E([p[0],p[1],p[2]+s*.42],[s*.9,s*1.05,s*.75],hx(gl,0,1.3,-.08),b,{k:.008,f:0,g:.7,s:0,ro:.04})};
  /* ailes */
  const RF={flamme:u=>(1-.3*u)*(1-.34*Math.abs(Math.sin(u*9.42))),feuille:u=>(.7+.3*Math.sin(u*3.14))*(1-.1*Math.abs(Math.sin(u*28))),roc:u=>(1-.35*u)*(1-.22*(fr(u*4)>.8?1:0)),eclair:u=>(1-.25*u)*(1-.42*fr(u*5)),nageoire:u=>(1-.2*u)*(1-.12*Math.abs(Math.sin(u*15.7))),cristal:u=>(1-.3*u)*(1-.42*Math.abs(fr(u*5)-.5)*2),acier:u=>(1-.4*u)*(fr(u*6)<.16?.55:1),epine:u=>(1-.3*u)*(1-.36*Math.pow(Math.abs(Math.sin(u*12.57)),.7)),plume:u=>(1-.22*u)*(1-.13*Math.abs(Math.sin(u*25))),os:u=>(1-.32*u)*(1-.3*Math.abs(Math.sin(u*12.57))),ruban:u=>.55+.45*Math.pow(Math.abs(Math.cos(u*3.6)),.7)};
  const ailes=(s,bas=0)=>{const f=fam,p=haut(0,bc[2]+br[2]*.1);if(!p)return;const[a,b]=TON[f](C1),c=hx(C2,0,1.1,0),R=(bR*1.9+hR*.9)*s,ha=f==='plume'||f==='feuille';for(const q of[1,-1])W({bone:BB,p:[q*br[0]*.3,p[1]-br[1]*(.16+bas*.3),p[2]-br[2]*(.12+bas*.35)],s:q,a0:bas?.35:1.3,a1:bas?-1.1:-.55,rib:ha?6:4,cv:.32,ry:bas?.5:.28,R:u=>R*(RF[f]||RF.os)(u),tx:'evo'+f+e1+'_'+e2,draw:x=>{const g=x.createLinearGradient(0,0,0,512);g.addColorStop(0,a);g.addColorStop(.45,hx(b,0,1.1,-.16));g.addColorStop(.8,c);g.addColorStop(1,b);x.fillStyle=g;x.fillRect(0,0,512,512);if(ha)for(let j=0;j<5;j++)for(let i=-1;i<17;i++){const X=i*32+(j%2)*16,Y=40+j*105;x.fillStyle=i%2?'#0000001c':'#ffffff1c';x.beginPath();x.ellipse(X,Y,15,95,0,0,7);x.fill();x.strokeStyle='#0000004a';x.lineWidth=2;x.beginPath();x.moveTo(X,Y-85);x.lineTo(X,Y+92);x.stroke()}else{for(let i=0;i<=5;i++){x.strokeStyle=a;x.lineWidth=16;x.beginPath();x.moveTo(i*102,0);x.lineTo(i*102,512);x.stroke();x.strokeStyle=b+'90';x.lineWidth=4;x.beginPath();x.moveTo(i*102,60);x.lineTo(i*102,512);x.stroke()}for(let i=0;i<46;i++){let X=hs(i,1,sd)*512,Y=90+hs(i,2,sd)*380;x.strokeStyle=i%3?a:b;x.globalAlpha=.42;x.lineWidth=2;x.beginPath();x.moveTo(X,Y);for(let j=0;j<5;j++){X+=(hs(i,j,8)-.5)*50;Y+=hs(i,j,9)*28;x.lineTo(X,Y)}x.stroke()}x.globalAlpha=1}}})};
  /* ---- le choix de chaque espèce ---- */
  const aA=extra.some(e=>e.wing),tn=gd(0,10),dn=gd(1,6),en=gd(2,5),qn=gd(3,6),coll0=gd(4,10)<4,ail0=!aA&&(['plume','flamme'].includes(fam)||e1===14||e2===14?gd(5,10)<7:gd(5,10)<3),brc=gd(6,10)<5,gm=gd(7,10)<5,/* une forme finale n’est jamais timide */pe=(coll0?1:0)+(ail0||aA?1.5:0)+(en<4?1:0),ail=ail0||!aA&&(/^(tisonou|gazonard|fournaxe|givrelin)$/.test(k)||pe<2.5&&r(41)<(rg?.55:.7)),coll=coll0||pe+(ail&&!ail0?1.5:0)<2.5;
  const cor=nh<2;if(cor)cornes(tn,k1);else if(st>2)cornes([9,5,4][tn%3],k1*.75);
  if(st>1)dos(dn,[0,0,.72,1,1.3][st]);if(st>1&&gm)gemme(pc(0,.45,1),hR*.13*(st>2?1.25:1),HB);
  if(st>1&&brc)br0([0,0,.7,1,1.25][st]);
  if(st>2){if(coll)col(st>3?1.35:1);if(en<4)ep(en,st>3?1.35:1);if(qn<5)qu(qn,st>3?1.4:1.05);if(ail){ailes(st>3?1.4:.95);if(st>3&&r(43)<.6)ailes(.85,1)}else if(aA&&st>3&&r(43)<.5)ailes(.95,1)}
  if(st>3){if(!coll&&en>3)col(1.1);const p=tir(PB,[bc[0],bc[1]+br[1]*.1,bc[2]+br[2]+2.5],[0,0,-1],3.6);if(p&&p[2]>bc[2])gemme(p,bR*.17,BB);
   const au=(va*3+Math.floor(r(9)*8))%8;extra.push({aur:au,fam,c:gl,c2:gl2,bone:au===6||au<3?HB:'root',p:au===6||au<3?[hc[0],hc[1]+hR*.25,hc[2]-hR*(au===6?0:.95)]:[bc[0],bc[1],bc[2]],R:au===6?hR*.85:au<3?hR*2.05:Math.max(br[0],br[2],hR)*1.55,y:hR*1.45})}
  /* yeux qui s’allument */if(st>2)for(const e of extra)if(e.r&&e.c1)e.g=Math.max(e.g||0,st>3?1.5:.8);

  /* ---- la robe : couleurs plus profondes, motifs de lumière ---- */
  const li=c=>{tc.set(c).convertSRGBToLinear();return[tc.r,tc.g,tc.b]},ac=li(hx(C2===C1?C1:C2,C2===C1?.05:0,1.35,-.26)),fo=li(TON[fam](C1)[0]),gL=li(gl),mo=({flamme:[0,5],feuille:[0,6],roc:[0,6],eclair:[3,1],nageoire:[4,2],cristal:[0,2],acier:[3,6],epine:[1,2],plume:[6,4],os:[1,4],ruban:[2,6]}[fam])[gd(5,2)],ro=gd(2,5),am=[0,.22,.5,.8,1][st],mg=[0,0,.4,.8,1][st],ym=bc[1]+br[1],yl=Math.max(.2,bc[1]-br[1]),S=Math.sin,lu=c=>c[0]*.3+c[1]*.6+c[2]*.1+.004,ma=(sp&&/couteau|horloge/.test(plan));
  return(x,y,z,c,N,ny)=>{const L=lu(c),q=N(x*2.2+sd,y*2.2,z*2.2)-.5;let n=0,t=ac;
    if(ro===0){n=ss(.1,.75,ny+q*.7);t=fo}else if(ro===1){n=1-ss(yl*.25,yl*1.15,y+q*.35);t=ac}else if(ro===2){n=ss(.25,.6,S((z*1.5+y*.9)*6.2+q*5)*.5+.5)*ss(-.5,.3,ny);t=fo}else if(ro===3){n=ss(ym*.9,ym*1.25,y+q*.3);t=ac}else{n=ss(.52,.6,N(x*4+sd,y*4,z*4))*ss(-.6,.1,ny);t=ac}
    const k=cl(L/lu(t),.35,2.4),m=n*am*.82;c=c.map((v,i)=>mx(v,t[i]*k,m));if(st>2){/* forme finale : robe profonde, comme passée à la forge */const f=st>3?.42:.14,k2=cl(L/lu(fo),.5,2.6);c=c.map((v,i)=>mx(v,fo[i]*k2,f)*(st>3?.92:.95))}
    if(!mg)return[c,0];let w=0;if(mo===0){w=1-Math.abs(N(x*3.1+2,y*3.1+5,z*3.1)-.5)*(st>3?17:24)}else if(mo===1)w=1-Math.abs(S((z*1.1+y*.8)*8+q*6))*(st>3?4.6:6.5);else if(mo===2){const a=S(x*7+q*2)*S(y*7+1)*S(z*7+2);w=1-Math.abs(a-.32)*(st>3?9:13)}else if(mo===3){const g=v=>Math.abs(fr(v)-.5),b=Math.floor(y*3.2)%2;w=1-Math.min(g(y*1.7+.2)*(st>3?17:24),g((x+(b?.13:0))*2.1+.5)*20+(Math.floor(z*3)%2?0:9))}else if(mo===4)w=1-Math.abs(S(y*7.5+S(x*3+z*3)*.8))*(st>3?4:6);else if(mo===5)w=(1-ss(yl*.1,yl*.95,y+q*.5))*.9;else w=1-Math.abs(S((z*1.6-Math.abs(x)*2.2+y)*5.2))*(st>3?4.6:7);
    w=cl(w,0,1)*mg*(mo===5?1:ss(-.85,0,ny));return[c.map((v,i)=>v*(1-w*.75)+gL[i]*w*.85),w*(st>2?1.05:.45)]}}
 /* couronnes, orbes, anneaux : ce qui flotte autour des formes finales */
 function aura(e){const g=new T.Group(),m=(c,i=.85)=>{const q=new T.Color(hx(c,0,1.5,-.12)).convertSRGBToLinear();return new T.MeshStandardMaterial({color:q,emissive:q,emissiveIntensity:i,roughness:.3})},R=e.R,A=m(e.c),B=m(e.c2,.6),n=e.aur,ad=(G,M,p,r0,s)=>{const o=new T.Mesh(G,M);if(p)o.position.set(...p);if(r0)o.rotation.set(...r0);if(s)o.scale.set(...s);(g.t||g).add(o);return o};
  const bit={flamme:()=>new T.ConeGeometry(.1,.3,6),feuille:()=>new T.SphereGeometry(.12,8,6),roc:()=>new T.DodecahedronGeometry(.12),eclair:()=>new T.TetrahedronGeometry(.14),nageoire:()=>new T.SphereGeometry(.11,12,9),cristal:()=>new T.OctahedronGeometry(.14),acier:()=>new T.BoxGeometry(.06,.34,.1),epine:()=>new T.ConeGeometry(.06,.34,5),plume:()=>new T.SphereGeometry(.12,8,6),os:()=>new T.ConeGeometry(.08,.3,6),ruban:()=>new T.TorusGeometry(.09,.035,6,14)}[e.fam]||(()=>new T.SphereGeometry(.1,10,8));
  if(n===0){ad(new T.TorusGeometry(R,R*.05,8,40),A);for(let i=0;i<12;i++){const a=i*.5236;ad(new T.ConeGeometry(R*.075,R*(i%2?.34:.55),5),i%2?B:A,[Math.sin(a)*R*(i%2?1.22:1.32),Math.cos(a)*R*(i%2?1.22:1.32),0],[0,0,-a])}g.v=[0,0,.25]}
  else if(n===1){for(const s of[1,.72])ad(new T.TorusGeometry(R*s,R*.06*s,8,30,4.5),s<1?B:A,null,[0,0,-3.82]);ad(new T.OctahedronGeometry(R*.16),A,[0,R*1.02,0]);g.v=0}
  else if(n===2){for(const s of[0,.785])ad(new T.TorusGeometry(R*(s?.92:1),R*.045,4,4),s?B:A,null,[0,0,s]);ad(new T.TorusGeometry(R*.62,R*.03,6,32),A);g.v=[0,0,-.3]}
  else if(n===3){g.t=new T.Group();ad(new T.TorusGeometry(R,R*.028,6,48),A,null,[1.2,0,0]);ad(new T.TorusGeometry(R*1.12,R*.022,6,48),B,null,[1.9,.4,0]);g.add(g.t);g.v=[0,.8,0]}
  else if(n===4||n===7){g.t=new T.Group();const q=n===4?5:3,b=bit();for(let i=0;i<q;i++){const a=i/q*6.283,s=R*(n===4?1.25:1.9);ad(b,i%2?B:A,[Math.sin(a)*R*1.08,(i%2-.5)*R*.35,Math.cos(a)*R*1.08],[.3,a,.3],[s,s,s])}g.add(g.t);g.v=[0,1.1,0]}
  else if(n===5){g.t=new T.Group();ad(new T.TorusGeometry(R,R*.02,6,48),A,[0,-R*.25,0],[1.571,0,0]);const b=new T.BoxGeometry(R*.07,R*.2,R*.03);for(let i=0;i<10;i++){const a=i*.6283;ad(b,i%2?B:A,[Math.sin(a)*R,-R*.25,Math.cos(a)*R],[0,a,i%3?.5:0])}g.add(g.t);g.v=[0,-.6,0]}
  else{g.t=new T.Group();ad(new T.TorusGeometry(R*.62,R*.07,8,30),A,null,[1.571,0,0]);for(let i=0;i<7;i++){const a=i*.8976;ad(new T.ConeGeometry(R*.1,R*(i%2?.42:.68),5),i%2?B:A,[Math.sin(a)*R*.62,R*(i%2?.2:.33),Math.cos(a)*R*.62])}g.t.position.y=e.y;g.add(g.t);g.v=[0,.7,0]}
  return g}
 EVO.aura=aura;return EVO})();
