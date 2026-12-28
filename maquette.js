/* ================ la maquette, 2 : la lumière et la matière ================
   le lieu est reconstruit en vrais volumes. Un fil à part lance des rayons depuis chaque point : la fenêtre, les lampes, la couleur
   du tapis qui remonte sur le mur. Le soleil, lui, est calculé en direct, avec des ombres nettes au pied et floues au loin. */
const MQW=(()=>{let w=null,n=0,zz=0;const at=new Map(),fil=()=>{
 function cuit(m){const{P,N,K,I,x0,z0,W,H,D,c,su,sc,ci,am,La,fe,mu,so,pl,deh,sj}=m,nx=Math.ceil(W/c),ny=Math.ceil(H/c),nz=Math.ceil(D/c),nxz=nx*nz,oc=new Uint8Array(nxz*ny),co=new Float32Array(nxz*ny*3),lin=v=>Math.pow(v/255,2.2),LT=new Float32Array(256);for(let i=0;i<256;i++)LT[i]=lin(i);
  /* le volume, en petits cubes de cinq centimètres */
  for(let t=0;t<I.length;t+=3){const a=I[t]*3,b=I[t+1]*3,d=I[t+2]*3,ax=P[a],ay=P[a+1],az=P[a+2],ux=P[b]-ax,uy=P[b+1]-ay,uz=P[b+2]-az,vx=P[d]-ax,vy=P[d+1]-ay,vz=P[d+2]-az,q=Math.min(60,Math.ceil(Math.max(Math.hypot(ux,uy,uz),Math.hypot(vx,vy,vz))/(c*.8))),k=I[t]*4;if((K[k+3]&63)===20)continue;for(let i=0;i<=q;i++)for(let j=0;j<=q-i;j++){const s=i/q,r=j/q,X=(ax+ux*s+vx*r-x0)/c|0,Y=(ay+uy*s+vy*r)/c|0,Z=(az+uz*s+vz*r-z0)/c|0;if(X<0||Y<0||Z<0||X>=nx||Y>=ny||Z>=nz||ay+uy*s+vy*r<.5)continue;const g=(Y*nz+Z)*nx+X;if(!oc[g]){oc[g]=1;co[g*3]=LT[K[k]];co[g*3+1]=LT[K[k+1]];co[g*3+2]=LT[K[k+2]]}}}
  const dans=(X,Y,Z)=>oc[((Y|0)*nz+(Z|0))*nx+(X|0)];
  /* sort-on par une fenêtre ? */
  const vit=(x,y,z,dx,dy,dz)=>{if(deh)return 1;for(const f of fe){let t,u;if(f.a===0){t=(f.d-z)/dz;u=x+dx*t}else{t=(f.d-x)/dx;u=z+dz*t}if(t<0)continue;const v=y+dy*t;if(u>f.u0&&u<f.u1&&v>f.y0&&v<f.y1)return 1}return 0};
  const marche=(x,y,z,dx,dy,dz,L)=>{let t=c*.6;const cx=1/c;for(;t<L;t+=c*.9){const X=(x+dx*t-x0)*cx,Y=(y+dy*t)*cx,Z=(z+dz*t-z0)*cx;if(X<0||Y<0||Z<0||X>=nx||Y>=ny||Z>=nz)return 0;if(dans(X,Y,Z))return 1}return 0};
  const sol=(x,y,z)=>su[1]>.02&&!marche(x+su[0]*c,y+su[1]*c,z+su[2]*c,su[0],su[1],su[2],400)&&vit(x,y,z,su[0],su[1],su[2])?1:0;
  const sF=new Uint8Array(nxz);for(let j=0;j<nz;j++)for(let i=0;i<nx;i++)sF[j*nx+i]=sol(x0+(i+.5)*c,.4,z0+(j+.5)*c);
  const sV=new Uint8Array(oc.length),out=[0,0,0];
  const lampe=(x,y,z,a,b,d,o)=>{for(const l of La){let dx=l[0]-x,dy=l[1]-y,dz=l[2]-z;const r=Math.hypot(dx,dy,dz)||1;dx/=r;dy/=r;dz/=r;const nl=Math.max(0,a*dx+b*dy+d*dz)*.85+.15;if(nl<=0||r>14&&marche(x+a*c,y+b*c,z+d*c,dx,dy,dz,r-9))continue;const f=nl/(60+r*r*1.0);o[0]+=l[3]*f;o[1]+=l[4]*f;o[2]+=l[5]*f}for(const f of fe)for(let q=0;q<12;q++){const u=f.u0+(f.u1-f.u0)*(q%4+.5)/4,v=f.y0+(f.y1-f.y0)*((q/4|0)+.5)/3;let dx=(f.a?f.d:u)-x,dy=v-y,dz=(f.a?u:f.d)-z;const r=Math.hypot(dx,dy,dz)||1;dx/=r;dy/=r;dz/=r;const nl=a*dx+b*dy+d*dz,nf=Math.abs(f.a?dx:dz);if(nl<=.02||marche(x+a*c,y+b*c,z+d*c,dx,dy,dz,r-c*2))continue;const A=(f.u1-f.u0)*(f.y1-f.y0)/12,e=nl*nf*A/(3.14*(r*r+A*.5));o[0]+=ci[0]*e*3.1;o[1]+=ci[1]*e*3.1;o[2]+=ci[2]*e*3.1}};
  /* les rayons */
  const dirs=n=>{const o=[];for(let i=0;i<n;i++){const y=1-(i+.5)/n*2,r=Math.sqrt(1-y*y),a=i*2.399963;o.push([Math.cos(a)*r,y,Math.sin(a)*r])}return o};
  const eclaire=(x,y,z,a,b,d,DD,of,o)=>{let R=0,G=0,B=0,w=0;const ox=x+a*of,oy=y+b*of,oz=z+d*of,cx=1/c;for(const[dx,dy,dz]of DD){const nl=dx*a+dy*b+dz*d;if(nl<.06)continue;w+=nl;let t=c*.35,st=c*.8,h=0;for(let k=0;k<44;k++){const X=(ox+dx*t-x0)*cx,Y=(oy+dy*t)*cx,Z=(oz+dz*t-z0)*cx;if(X<0||Y<0||Z<0||X>=nx||Y>=ny||Z>=nz){h=2;break}const g=((Y|0)*nz+(Z|0))*nx+(X|0);if(oc[g]){h=1;if(!sV[g])sV[g]=1+sol(x0+((X|0)+.5)*c+su[0]*c,((Y|0)+.5)*c+su[1]*c,z0+((Z|0)+.5)*c+su[2]*c);const s=sV[g]>1?.62:0,q=Math.min(1,.35+t/(c*9));R+=nl*co[g*3]*(am[0]*q+sc[0]*s);G+=nl*co[g*3+1]*(am[1]*q+sc[1]*s);B+=nl*co[g*3+2]*(am[2]*q+sc[2]*s);break}t+=st;st*=1.045}
    if(h===1)continue;const X=ox+dx*t,Y=oy+dy*t,Z=oz+dz*t;if(Y<c){const i=(X-x0)*cx|0,j=(Z-z0)*cx|0,s=i>=0&&j>=0&&i<nx&&j<nz?sF[j*nx+i]:deh?1:0;R+=nl*so[0]*(am[0]+sc[0]*s*.8);G+=nl*so[1]*(am[1]+sc[1]*s*.8);B+=nl*so[2]*(am[2]+sc[2]*s*.8)}
    else if(deh){const e=Math.max(0,dy),f=.55+.45*e;R+=nl*ci[0]*f*(1.25-.35*e);G+=nl*ci[1]*f*(1.1-.12*e);B+=nl*ci[2]*f}
    else if(Y>=H-c*1.5){R+=nl*pl[0]*am[0]*1.5;G+=nl*pl[1]*am[1]*1.5;B+=nl*pl[2]*am[2]*1.5}else{R+=nl*mu[0]*am[0]*1.15;G+=nl*mu[1]*am[1]*1.15;B+=nl*mu[2]*am[2]*1.15}}
   o[0]=R/w+am[0]*.09;o[1]=G/w+am[1]*.09;o[2]=B/w+am[2]*.1;lampe(x,y,z,a,b,d,o)};
  const nv=P.length/3,E=new Uint8Array(nv*3),D1=dirs(44),D3=dirs(150),enc=v=>Math.max(0,Math.min(255,Math.sqrt(v/4)*255+.5))|0;
  for(let i=0;i<nv;i++){if((K[i*4+3]&63)===20||(K[i*4+3]&63)===11){E[i*3]=E[i*3+1]=E[i*3+2]=128;continue}const y=P[i*3+1];eclaire(P[i*3],Math.max(.3,y),P[i*3+2],N[i*3],N[i*3+1],N[i*3+2],i<m.nc?D3:D1,c*1.25,out);E[i*3]=enc(out[0]);E[i*3+1]=enc(out[1]);E[i*3+2]=enc(out[2])}
  /* le sol : une image de sa lumière */
  const D2=dirs(110).filter(d=>d[1]>.06),L0=new Float32Array(nxz*3);for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const g=(j*nx+i)*3,p=[0,0,0];eclaire(x0+(i+.5)*c,.05,z0+(j+.5)*c,0,1,0,D2,.35,p);L0[g]=p[0];L0[g+1]=p[1];L0[g+2]=p[2]}
  const L=new Uint8Array(nxz*4);for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const s=[0,0,0];let n=0;for(let v=-1;v<2;v++)for(let u=-1;u<2;u++){const a=i+u,b=j+v;if(a<0||b<0||a>=nx||b>=nz)continue;const w=(u?1:2)*(v?1:2),g=(b*nx+a)*3;for(let e=0;e<3;e++)s[e]+=L0[g+e]*w;n+=w}const g=(j*nx+i)*4;for(let e=0;e<3;e++)L[g+e]=enc(s[e]/n);L[g+3]=sF[j*nx+i]*255}
  return[{E,L,nx,nz},[E.buffer,L.buffer]]}
 onmessage=e=>{const m=e.data;try{const t0=Date.now(),[o,t]=cuit(m);o.ms=Date.now()-t0;postMessage({n:m.n,o},t)}catch(x){postMessage({n:m.n,x:String(x&&x.stack||x)})}}};
 /* le fil s’arrête quand il ne sert plus depuis un moment ; s’il tombe ou se tait, on le dit au lieu d’attendre pour toujours */
 const arret=x=>{const l=[...at.values()];at.clear();if(w)w.terminate();w=null;for(const q of l){clearTimeout(q.z);q.ko(Error(x))}},repos=()=>{clearTimeout(zz);zz=setTimeout(()=>at.size?repos():arret('fini'),LEGER?2e4:6e4)};
 return{cuit:(m,t=[])=>new Promise((ok,ko)=>{if(!w){const u=URL.createObjectURL(new Blob(['('+fil+')()'],{type:'text/javascript'}));w=new Worker(u);setTimeout(()=>URL.revokeObjectURL(u),2e4);w.onmessage=e=>{const q=at.get(e.data.n);if(!q)return;at.delete(e.data.n);clearTimeout(q.z);repos();e.data.x?q.ko(Error(e.data.x)):q.ok(e.data.o)};w.onerror=e=>{e.preventDefault();arret(e.message||'fil')}}m.n=++n;const q={ok,ko};/* deux fois douze secondes : au retour d’une pause, le fil a encore le temps de répondre */q.z=setTimeout(()=>q.z=setTimeout(()=>arret('trop long'),12e3),12e3);at.set(n,q);w.postMessage(m,t)}),get vif(){return!!w}}})();
/* ---------- la matière ---------- */
const MQBO=`uniform vec4 uBo[4];float bos_(vec2 p){float h=0.;for(int i=0;i<4;i++){vec4 b=uBo[i];vec2 d=p-b.xy;float q=dot(d,d)/max(.01,b.z*b.z);if(q<7.)h+=b.w*exp(-q*1.5);}return h;}
`;
const MQV=`attribute vec4 ck;attribute vec3 ir,nn;uniform mat4 uPo;varying vec3 vQ,vN,vE;varying vec4 vK;varying vec2 vU;void main(){vec4 p=uPo*vec4(position,1.);float mm=mod(floor(ck.a*255.+.5),64.);
#ifdef SOL
p.y+=bos_(p.xz);
#else
if(p.y<1.3&&(mm==16.||mm==25.||mm==19.))p.y+=bos_(p.xz)*smoothstep(0.,.05,p.y);
#endif
vQ=p.xyz;vN=mat3(uPo)*nn;vK=ck;vE=ir;vU=uv;gl_Position=projectionMatrix*viewMatrix*vec4(p.xyz+uGp,1.);}`.replace('varying vec2 vU;','varying vec2 vU;uniform vec3 uGp;\n'+MQBO);
const MQF=`precision highp float;precision highp sampler2D;uniform samplerCube tP;uniform sampler2D tM;uniform highp sampler2D tSm;uniform mat3 uR;uniform mat4 uSm;uniform vec3 uE,uC,uLd,uHa,uB0,uB1,uSo;uniform vec4 uQm;uniform float uHz,uOu,uJo,uEv,uMq,uT;varying vec3 vQ,vN,vE;varying vec4 vK;varying vec2 vU;
#ifdef SOL
uniform sampler2D tL;uniform vec4 uS;
#endif
float lu(vec3 c){return dot(c,vec3(.3,.59,.11));}
float h1(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
vec3 fin_(vec3 c,float d){
#ifdef MAQ
return c;
#else
return mix(c,uHa,uHz*(1.-exp(-d*.0045)));
#endif
}
`+MIME+MQBO+`
/* le soleil : on cherche ce qui le cache, puis on adoucit selon la distance */
float soleil(vec3 p,vec3 n){vec4 q=uSm*vec4(p+n*.16+uLd*.1,1.);vec3 s=q.xyz*.5+.5;if(s.x<.002||s.y<.002||s.x>.998||s.y>.998||s.z>1.)return 1.;float a=h1(gl_FragCoord.xy)*6.283,b=0.,k=0.;vec2 e=vec2(uQm.x,uQm.y);for(int i=0;i<5;i++){float r=sqrt((float(i)+.5)/5.),t=a+float(i)*2.39996;float z=texture2D(tSm,s.xy+vec2(cos(t),sin(t))*r*e*2.2).r;if(z<s.z){b+=z;k+=1.;}}if(k<.5)return 1.;float w=clamp((s.z-b/k)*uQm.z*.055,.09,1.);float o=0.;for(int i=0;i<9;i++){float r=sqrt((float(i)+.5)/9.),t=a+float(i)*2.39996;o+=step(s.z,texture2D(tSm,s.xy+vec2(cos(t),sin(t))*r*e*2.2*w).r+.00004);}return o/9.;}
vec3 bosse(vec3 n,float h,float k){vec3 a=dFdx(vQ),b=dFdy(vQ),r1_=cross(b,n),r2_=cross(n,a);float d=dot(a,r1_);vec3 g=sign(d)*(dFdx(h)*r1_+dFdy(h)*r2_);vec3 o=abs(d)*n-g*k;float l=length(o);return l>1e-9?o/l:n;}
/* un point du décor lointain : le ciel de la fenêtre */
vec3 ciel_(vec2 q){float j=uJo;vec3 h=mix(vec3(.035,.055,.13),vec3(.36,.6,.95),j),b=mix(vec3(.07,.1,.2),vec3(.95,.93,.86),j);vec3 c=mix(b,h,smoothstep(.12,1.,q.y));float n=texture2D(tM,q*vec2(.13,.3)+.1).r*.7+texture2D(tM,q*vec2(.31,.7)).r*.3;c=mix(c,mix(vec3(.12,.14,.22),vec3(1.),j),smoothstep(.42,.66,n)*.7*smoothstep(.2,.6,q.y));float m=.2+.1*sin(q.x*5.+1.)+.05*sin(q.x*13.);c=mix(c,mix(vec3(.02,.035,.06),vec3(.36,.52,.5),j),smoothstep(.02,0.,q.y-m));float a=.1+.05*sin(q.x*8.+2.)+.07*texture2D(tM,vec2(q.x*.2,.3)).r;c=mix(c,mix(vec3(.012,.022,.03),vec3(.16,.33,.12),j)*(.7+.6*texture2D(tM,q*.9).r),smoothstep(.02,-.01,q.y-a));if(j<.5){float s=texture2D(tM,q*2.3).a;c+=pow(s,8.)*step(.35,q.y)*.8;}return c;}
void main(){float m=floor(vK.a*255.+.5);if(m>63.){m-=64.;
#ifdef MAQ
if(uC.x>uB1.x&&vQ.x>uB1.x-5.||uC.x<uB0.x&&vQ.x<uB0.x+5.||uC.z>uB1.z&&vQ.z>uB1.z-5.||uC.z<uB0.z&&vQ.z<uB0.z+5.)discard;
#endif
}vec3 to=vQ-uC;float d=length(to);vec3 V=-to/max(d,.001),n=normalize(vN);if(dot(n,V)<0.&&!gl_FrontFacing)n=-n;vec2 q=vU;float px=length(fwidth(q))*.7+1e-5;vec3 a=pow(vK.rgb,vec3(2.2));float ro=.55,me=0.,sh=0.,tr=0.,h=0.,hk=0.,sp=1.,pr=1.-smoothstep(.02,.22,px);
if(m==20.){vec3 c=ciel_(q);gl_FragColor=vec4(fin_(c*mix(1.,1.15,uJo),d*.2),1.);return;}
if(m==11.){float f=pow(max(0.,dot(n,V)),.6);vec3 c=mix(vec3(1.,.95,.86),vec3(1.,.78,.46),1.-uJo)*mix(.86,1.25,f);c*=mix(1.1,.93,uJo)*vK.rgb*(.95+.1*texture2D(tM,q*.12).r);gl_FragColor=vec4(met_(min(c,1.),n,d,0.),1.);return;}
if(m==0.){float g=texture2D(tM,q*.17).r;h=g*.12;hk=.5;a*=.97+.06*g;ro=.4;}
else if(m==1.||m==13.){vec2 w=q;float jt=0.;if(m==13.){float l=3.5,L=31.,r=floor(q.y/l),o=h1(vec2(r,3.))*L,c=floor((q.x+o)/L),id=h1(vec2(r,c));w=vec2(q.x+id*70.,q.y*.9+id*41.);vec2 f=vec2(fract((q.x+o)/L)*L,fract(q.y/l)*l);f=min(f,vec2(L,l)-f);float e=min(f.x,f.y);jt=1.-smoothstep(.02,.07+px,e);a*=.74+.5*id;h-=smoothstep(.16,.0,e)*.22*pr;hk=.8;}
 float v=texture2D(tM,vec2(w.x*.006,w.y*.034)).b,b=texture2D(tM,vec2(w.x*.021,w.y*.12)+.3).b,g=texture2D(tM,vec2(w.x*.004,w.y*.014)).r,ri=sin(w.y*2.3+(g-.5)*26.+(v-.5)*5.);a*=.62+.5*v+.09*ri*(1.-smoothstep(.3,1.6,px))+.18*(b-.5);a=mix(a,a*vec3(.66,.55,.46),smoothstep(.56,.8,b)*.45*pr);h+=(b*.35+v*.2)*.25*pr;hk=max(hk,.6);ro=m==13.?.26+.24*b:.38+.25*b;a*=1.-jt*.72;ro=mix(ro,.9,jt);}
else if(m==2.||m==22.){vec2 t=q*5.4;float k=mod(floor(t.x)+floor(t.y),2.);vec2 f=fract(t)-.5;float w=k>.5?1.-f.x*f.x*3.2:1.-f.y*f.y*3.2,g=texture2D(tM,q*.31).g;float z=1.-smoothstep(.03,.12,px);a*=mix(.95,.72+.36*w,z)*(.9+.16*texture2D(tM,q*.05).r);h=(w*.1+g*.12)*z;hk=.9;ro=.95;sh=.35;sp=.3;}
else if(m==3.){float g=texture2D(tM,q*.05).r,f=texture2D(tM,q*.42).g,k=texture2D(tM,q.yx*.17+.4).g;a*=.84+.3*g+.14*(f+k-.5)*pr;h=(f+k)*.09*pr;hk=.8;ro=.95;sh=.95;sp=.25;}
else if(m==4.){float g=texture2D(tM,q*.16).r,k=texture2D(tM,q*.045).g;a*=.86+.24*g-.12*k;h=g*.2-k*.05;hk=.9*pr;ro=.36+.18*g;}
else if(m==5.){float g=texture2D(tM,vec2(q.x*.02,q.y*.21)).b;me=1.;ro=.24+.2*g;a*=.9+.16*g;}
else if(m==6.){ro=.1;a*=.99;}
else if(m==7.){ro=.05;}
else if(m==8.){float g=texture2D(tM,q*.23).g;a*=.95+.07*g+.05*texture2D(tM,q*.07).r;h=g*.05;hk=.6*pr;ro=.86;sp=.4;}
else if(m==9.){float g=texture2D(tM,q*.09).r;a*=.8+.36*g;h=texture2D(tM,vec2(q.x*.02,q.y*.09)).b*.2;hk=.7*pr;ro=.36;tr=.75;}
else if(m==10.){float g=texture2D(tM,q*.17).r,k=texture2D(tM,q*.36+.2).r,s=texture2D(tM,q*.11).a;a*=.68+.42*g+.22*k+.25*s*pr;h=(g*.7+k*.3)*.3;hk=pr*.6;ro=.34+.3*g;}
else if(m==12.){float l=6.4;vec2 t=q/l,c=floor(t),f=fract(t);f=min(f,1.-f)*l;float e=min(f.x,f.y),j=smoothstep(.07,.13+px,e),id=h1(c);a*=.9+.14*id+.08*(texture2D(tM,q*.03).r-.5);a=mix(vec3(lu(a)*.62),a,j);h=smoothstep(.05,.3,e)*.16;hk=.8*(1.-smoothstep(.05,.4,px));ro=mix(.85,.09,j);}
else if(m==14.||m==27.){
#ifdef SOL
float g=texture2D(tM,q*.1).r,k=texture2D(tM,q*.35).r,z=texture2D(tM,q*.013).r;a*=(.42+.4*g+.2*k)*(.72+.56*z);a=mix(a,a*vec3(1.5,1.12,.6),smoothstep(.5,.8,texture2D(tM,q*.021+.4).r)*.6);h=g*.4;hk=.3*pr;ro=.85;sp=.3;
#else
float fe=m==27.?4.6:1.;vec3 vq=vQ*fe,w=(texture2D(tM,vq.xz*.043).rgb-.5)*3.2+(texture2D(tM,vq.xy*.031+.3).rgb-.5)*2.6,c1=floor(vq*.62+w),c2=floor(vq*1.7+w*2.3);float g=fract(sin(dot(c1,vec3(12.9,78.2,37.7)))*43758.5),k=fract(sin(dot(c2,vec3(39.3,11.1,83.1)))*24634.6),z=1.-smoothstep(.25,1.1,px);a*=mix(.8,.42+.85*k,z)*mix(.85,.62+.62*g,1.-smoothstep(.8,3.5,px));a=mix(a,a*vec3(1.35,1.18,.5),g*g*.7);vec3 e=fract(c2*.3183+k*7.)-.5;n=normalize(n+e*1.25*z+(fract(c1*.271+g*3.)-.5)*.7);ro=.52;tr=.6;sp=.6;
#endif
}
else if(m==15.){float g=texture2D(tM,q*.19).r,k=texture2D(tM,q*.045).r;a*=.93+.09*g+.05*k;h=g*.16;hk=.7*pr;ro=.92;sp=.35;}
else if(m==16.){vec2 t=q*6.3+(texture2D(tM,q*.07).rg-.5)*1.6;t.x+=mod(floor(t.y),2.)*.5;vec2 f=fract(t)-.5;float id=h1(floor(t)),w=1.-dot(f,f)*2.2,z=1.-smoothstep(.03,.14,px),g=texture2D(tM,q*.3).g;a*=mix(.94,(.7+.34*w)*(.88+.22*id),z)*(.9+.2*texture2D(tM,q*.04).r);h=(w*.1+g*.08)*z;hk=.8;ro=.96;sh=.55;sp=.2;}
else if(m==17.){vec2 l=vec2(6.2,2.1);float r=floor(q.y/l.y);vec2 t=vec2(q.x/l.x+mod(r,2.)*.5,q.y/l.y),f=min(fract(t),1.-fract(t))*l;float e=min(f.x,f.y),j=smoothstep(.12,.2+px,e),id=h1(floor(t)),g=texture2D(tM,q*.13).r;a*=(.72+.4*id)*(.7+.5*g);a=mix(vec3(.5,.47,.43)*(.7+.4*g),a,j);h=j*.3+g*.25;hk=.7*pr;ro=.9;}
else if(m==26.){float r=floor(q.y/.78);vec2 t=vec2(q.x/.66+mod(r,2.)*.5,q.y/.78),f=fract(t);float id=h1(floor(t)),z=1.-smoothstep(.07,.27,px),b=sin(f.x*3.1416);a*=mix(.92,(.74+.34*id)*(.66+.4*smoothstep(0.,.3,f.y))*(.72+.34*b),z);h=(b*.14+(1.-f.y)*.1)*z;hk=.7;ro=.8;sp=.4;}
else if(m==18.||m==19.||m==23.){float g=texture2D(tM,q*.09).r,k=texture2D(tM,q*.41).r,s=texture2D(tM,q*.23).a;a*=m==23.?.84+.2*g+.08*k:m==19.?.8+.26*g+.22*(k-.4)*pr:.55+.6*g+.35*k;if(m==19.)a+=pow(s,5.)*.5*pr;h=(g*.6+k*.4)*(m==23.?.15:.5);hk=(m==19.?.42:.7)*pr;ro=.94;sp=.3;}
else if(m==25.){float g=texture2D(tM,q*.06).r,k=texture2D(tM,q*.31).r,s=texture2D(tM,q*.47).a;a*=.86+.16*g+.08*k;a=mix(a,a*vec3(.86,.94,1.12),.5*(1.-g));h=g*.5+k*.14*pr;hk=.55;ro=.8;sp=.5;sh=.25;if(dot(n,uLd)>0.)a+=pow(s,7.)*3.*pr*step(.6,fract(dot(floor(q*3.),vec2(.37,.71))+dot(V,vec3(3.1,2.7,1.9))));}
else if(m==21.){float g=texture2D(tM,vec2(q.x*.009,q.y*.045)).b,k=texture2D(tM,vec2(q.x*.03,q.y*.05)).r,z=texture2D(tM,q*.2).r;float e=smoothstep(.28,.62,g*.7+k*.3);a*=.36+.85*e+.25*(z-.5)*pr;h=e*.8+z*.2;hk=.9*pr;ro=.95;sp=.2;}
else if(m==24.){vec2 t=vec2(q.y*.95,q.x*1.5);float r=floor(t.y);float w=abs(sin((t.x+mod(r,2.)*.5)*3.1416)),f=1.-pow(abs(fract(t.y)-.5)*2.,2.);float z=1.-smoothstep(.2,.8,px);a*=mix(.7,(.34+.55*w)*(.55+.55*f),z);h=w*f*.5;hk=.8*z;ro=.62;}
if(hk>.0)n=bosse(n,h,hk);
if(vQ.y<3.&&(m==16.||m==19.||m==25.||m==14.||m==18.)){float bh=bos_(vQ.xz);if(bh!=0.)n=bosse(n,bh,1.);}
#ifdef SOL
#ifdef MAQ
if(vQ.x<uB0.x||vQ.x>uB1.x||vQ.z<uB0.z||vQ.z>uB1.z)discard;
#endif
if(vQ.y<-.12){float h_=-.12-vQ.y;vec2 q_=vQ.xz*.05;float a_=texture2D(tM,q_+uT*.011,1.).r,b_=texture2D(tM,q_.yx*1.3-uT*.009,1.).r;a*=mix(vec3(1.),vec3(.7,.86,.84),min(1.,h_*1.6));a+=a*pow(1.-min(1.,abs(a_-b_)*3.4),3.)*1.1*smoothstep(0.,.35,h_);}
vec2 gs=(vQ.xz-uS.xy)/uS.zw;vec4 il=texture2D(tL,clamp(gs,.004,.996));vec3 E=il.rgb*il.rgb*4.;
float mo=mou_(vQ.xz);if(mo>.01){a*=mix(1.,.45,mo);ro=mix(ro,.07,mo);n=normalize(mix(n,normalize(vN),mo*.9));if(uMa.w>.01&&d<34.){n.xz+=rond_(vQ.xz)*.09*mo*exp(-d*.06);n=normalize(n);}}
#else
vec3 E=vE*vE*4.;
#endif
float nl=dot(n,uLd),s=0.;if(uSo.x>.001&&(nl>0.||tr>0.))s=soleil(vQ,n);vec3 So=uSo*s,dif=a*(1.-me)*(E+So*max(0.,nl));if(tr>0.)dif+=a*vec3(1.1,1.2,.45)*So*max(0.,-nl)*tr*.75;
float nv=max(.02,dot(n,V)),lE=lu(E),fr=pow(1.-nv,5.);if(sh>0.){float f=pow(1.-nv,2.6);dif+=sh*f*mix(vec3(lu(a)),a,.65)*(E+So*.45)*.85;}
vec3 F0=mix(vec3(.042),a,me),F=F0+(max(vec3(1.-ro),F0)-F0)*fr;vec3 R=reflect(-V,n),hi;if(uOu>.5)hi=uE+R*400.;else{vec3 t=max((uB0-vQ)/R,(uB1-vQ)/R);hi=vQ+R*min(min(t.x,t.y),t.z);}
vec3 re=vec3(0.);if(uEv>.5){vec3 e=textureCube(tP,uR*(hi-uE),sqrt(ro)*6.6-.6).rgb;re=e*e*(.7+.6*e)*1.15;}else re=E*.6;
float oc=clamp(lE*1.7+.08,0.,1.);dif+=re*F*sp*mix(1.,oc,.85)*(1.-ro*.35);
if(nl>0.&&s>0.){vec3 H=normalize(uLd+V);float nh=max(0.,dot(n,H)),al=max(.004,ro*ro),dd=nh*nh*(al*al-1.)+1.,D=al*al/(3.1416*dd*dd),vh=max(.1,dot(V,H));dif+=So*nl*min(D*.25/(vh*vh*(ro+.35)),14.)*mix(vec3(.04),a,me)*sp;}
vec3 c=dif*uQm.w;c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(.4545));float g=lu(c);c=clamp(mix(vec3(g),c,1.13),0.,1.);
c=met_(imm_(c),uMa.z>.002?normalize(n*.5+normalize(vN)*sign(dot(n,vN)+1e-4)):n,d,0.);c=fin_(c,d);gl_FragColor=vec4(c,1.);}`;
/* ---------- la coque : sol, murs, fenêtre, porte, plafond ---------- */
function mqCoque(A,p){const w=p.w,d=p.d,h=p.h,x0=-w/2,z0=-d/2,cm=(A.mural=64,mqC(p.mur)),k2=p.mur2?mqC(p.mur2):null,fe=p.fen,po=p.porte,E=4.4;A.fe=[];
 const M4=[[0,z0,w,0],[w/2,0,d,-1.5708],[0,d/2,w,3.14159],[x0,0,d,1.5708]];
 M4.forEach(([X,Z,L,ry],i)=>{A.pose(X,Z,ry);const F=fe&&fe.filter(f=>f.m===i)||[],D=po&&po.m===i?po:null,kk=k2&&(p.acc??0)===i?k2:cm,mt=p.mt||'crepi';
  /* le mur, en panneaux autour de ses trous */
  const pan=(a,b,y0,y1)=>{if(b-a<.05||y1-y0<.05)return;A.nappe(Math.max(1,Math.ceil((b-a)/3.2)),Math.max(1,Math.ceil((y1-y0)/3.2)),(u,v)=>[a+(b-a)*u,y0+(y1-y0)*v,0],p.car&&y0<p.car?mt:mt,kk)};
  const tr=[...F.map(f=>({a:f.u-f.w/2,b:f.u+f.w/2,y0:f.y,y1:f.y+f.h})),...(D?[{a:D.u-13,b:D.u+13,y0:0,y1:57}]:[])].sort((a,b)=>a.a-b.a);let c=-L/2;for(const t of tr){pan(c,t.a,0,h);pan(t.a,t.b,0,t.y0);pan(t.a,t.b,t.y1,h);c=t.b}pan(c,L/2,0,h);
  /* plinthe et corniche */
  if(!p.brut){let q=-L/2;for(const t of tr.filter(t=>t.y0<2)){A.bo((q+t.a)/2,0,.3,t.a-q,3.1,.6,'peint',p.pli||'#f4f1ea',{r:.2});q=t.b}A.bo((q+L/2)/2,0,.3,L/2-q,3.1,.6,'peint',p.pli||'#f4f1ea',{r:.2});A.bo(0,h-1.5,.6,L,1.5,1.2,'peint',p.pla||'#fbf9f4',{r:.5})}
  if(p.car){A.bo(0,3,.12,L,p.car-3,.24,'carreau',p.carK||'#dfe9ea',{r:0});A.bo(0,p.car,.3,L,.9,.7,'peint','#ffffff',{r:.25})}
  for(const f of F){const a=f.u-f.w/2,b=f.u+f.w/2,y0=f.y,y1=f.y+f.h,cd=f.k||'#f6f4ee';/* l’embrasure */A.nappe(1,2,(u,v)=>[a,y0+(y1-y0)*v,-E*u],'peint',cd);A.nappe(1,2,(u,v)=>[b,y0+(y1-y0)*v,-E*(1-u)],'peint',cd);A.nappe(2,1,(u,v)=>[a+(b-a)*u,y1,-E*(1-v)],'peint',cd);A.bo((a+b)/2,y0-1,-E/2+.8,b-a+2.4,1,E+2.4,'peint',cd,{r:.3});
   for(const s of[a+.8,b-.8])A.bo(s,y0,-E+1,1.6,y1-y0,1.4,'peint',cd,{r:.25,g:1});for(const y of[y0,y1-1.6])A.bo((a+b)/2,y,-E+1,b-a,1.6,1.4,'peint',cd,{r:.25});A.bo((a+b)/2,y0,-E+1,1.3,y1-y0,1.2,'peint',cd,{r:.25,g:1});if(y1-y0>30)A.bo((a+b)/2,y0+(y1-y0)*.62,-E+1,b-a,1,1.1,'peint',cd,{r:.25});
   A.vues=A.vues||[];const V=[a,b,y0,y1,X,Z,ry];A.vues.push(V);const u0=A.pt(a,0,0),u1=A.pt(b,0,0);A.fe.push(i%2?{a:1,d:i===1?w/2:x0,u0:Math.min(u0[2],u1[2]),u1:Math.max(u0[2],u1[2]),y0,y1,m:i}:{a:0,d:i===0?z0:d/2,u0:Math.min(u0[0],u1[0]),u1:Math.max(u0[0],u1[0]),y0,y1,m:i});
   if(f.rid!==0){const kr=f.rid||'#c86a4a',hb=f.y+f.h+4,rd=(s,e)=>A.nappe(30,18,(u,v)=>{const X0=s>0?b-1:a+1,l=9+3*Math.pow(1-v,1.6)*0+2.4*Math.pow(Math.abs(v-.42)*1.6,1.5),x=X0+s*(-3.2+u*l),z=2.4+Math.sin(u*33)*(.55+.55*(1-v))+.25*Math.sin(u*9+v*4);return[x,.5+v*(hb-.5),z]},'velours',(u,v)=>mqT(kr,.94+.08*Math.sin(u*33)),{dos:1,inv:s<0});A.cy(a-9,hb+.2,2.4,.42,.42,b-a+18,'bois',p.b||'#8a5f3c',{rz:-1.5708,n:10});for(const s of[-9,b-a+9])A.sp(a+s,hb+.2,2.4,.95,.95,.95,'bois',p.b||'#8a5f3c',{n:12});rd(1);A.ouvre('rideau',a-2,hb,2.4,{x:-3,rz:-.1},[a-1,0,11.4,[a-1,.4,2.6]],()=>rd(-1))}}
  if(D){const k=D.k||'#f0ece2';for(const s of[-1,1])A.bo(D.u+s*13.6,0,.2,2.6,58.4,1.2,'peint',k,{r:.3,g:1});A.bo(D.u,57,.2,29.8,2.6,1.2,'peint',k,{r:.3});A.bo(D.u,.7,-.8,25.6,56.2,1.3,'peint',mqT(k,.97),{r:.2,g:1});for(const[y,H]of[[5,20],[29,24]])for(const s of[-1,1])A.bo(D.u+s*6,y,-.05,8.6,H,.4,'peint',mqT(k,.92),{r:.19,g:1});A.sp(D.u+10.6,28,1.4,1.2,1.2,1.2,'metal','#c9a050',{n:16});A.cy(D.u+10.6,28,0,.5,.4,1.4,'metal','#c9a050',{rx:1.5708,n:12});A.bo(D.u,0,-.9,26,.7,1.6,'peint','#15130f',{r:0})}});
 A.pose(0,0,0);A.nc=A.P.length/3;const t0=A.I.length;A.nappe(10,8,(u,v)=>[x0+w*u,h,z0+d*v],p.plm||'peint',p.pla||'#fbf9f4');A.plaf=[t0,A.I.length];A.mural=0;
 return A}
/* ---------- fabriquer ---------- plan : {ty,id,w,d,h,mur,sol:[matière,couleur],fen,porte,pose(A)…} rend un lieu prêt à vivre */
const mqNuit=()=>{const h=new Date();const t=h.getHours()+h.getMinutes()/60;return t>=20||t<6.5?0:t<8?(t-6.5)/1.5:t>18?(20-t)/2:1};
/* un lieu qui rate, ou qu’on quitte pendant qu’il se construit, rend tout ce qu’il avait déjà pris */
async function mqFait(p,dit){const l=[];try{return await mqBatit(p,dit,l)}catch(x){for(const o of l)try{o.dispose()}catch(e){}throw x}}
async function mqBatit(p,dit,pris){const r=miHz(p.id+'q'),A=mqAtelier(r),tm=[performance.now()],M={id:p.id,mq:p,g:new THREE.Group(),je:pris,cx:p.cx||[],th:0,y0:0,HE:p.deh?34:Math.min(44,p.h*.6),deh:!!p.deh,c:p.c||1.4,x0:-p.w/2,x1:p.w/2,z0:-p.d/2,z1:p.d/2,pla:p.deh?null:p.h,so:p.so,sol0:-1.5},je=o=>{M.je.push(o);return o};M.lar=p.w;M.lon=p.d;M.hau=M.pla||120;M.R=new THREE.Matrix3();M.E=V(0,M.HE,0);
 const jo=p.jo??mqNuit();M.jo=jo;const ls=[];const w0=A.pose;const it=(k,x,z,ry=0,o={})=>{A.pose(x,z,ry,o.Y||0);A.mural=/^(cadre|horloge|radiateur|prise)$/.test(k)?64:0;const n=A.ca.length,s=A.sol.length;MQO[k](A,o);for(let i=n;i<A.ca.length;i++)A.ca[i].k=k;ls.push([k,x,z,s,A.sol.length,o])};
 if(!p.deh)mqCoque(A,p);p.pose(A,it,r,p);A.pose(0,0,0);A.mural=0;M.items=ls;M.brut=A;tm.push(performance.now());if(dit)dit(.25);await pcSouffle();
 /* ---------- ce qui arrête les pas ---------- */
 const c=M.c,nx=M.nx=Math.ceil(p.w/c),nz=M.nz=Math.ceil(p.d/c),G=nx*nz,T=M.T=new Float32Array(G),B=M.B=new Float32Array(G),SO=A.sol.slice().sort((a,b)=>a[4]-b[4]);
 for(const[X,Z,w,d,y0,y1,ry,ro]of SO){const C=Math.cos(ry),S1=Math.sin(ry),R1=Math.hypot(w,d)/2,i0=Math.max(0,Math.floor((X-R1-M.x0)/c)),i1=Math.min(nx-1,Math.floor((X+R1-M.x0)/c)),j0=Math.max(0,Math.floor((Z-R1-M.z0)/c)),j1=Math.min(nz-1,Math.floor((Z+R1-M.z0)/c));for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const x=M.x0+(i+.5)*c-X,z=M.z0+(j+.5)*c-Z,a=C*x-S1*z,b=S1*x+C*z,e=c*.32;if(ro?(a*a/(w*w/4+.01)+b*b/(d*d/4+.01)>1):(Math.abs(a)>w/2+(w<3?e:0)||Math.abs(b)>d/2+(d<3?e:0)))continue;const g=j*nx+i;if(y1<1.05)continue;if(!(T[g]>0)){T[g]=y1;B[g]=y0<1.05?0:y0}else if(y0>T[g]+4&&!(B[g]>0)&&T[g]>0&&y0>26){/* un étage au-dessus d’un meuble bas : le bas gagne */}else{if(y0<1.05)B[g]=0;else if(B[g]>0)B[g]=Math.min(B[g],y0);T[g]=Math.max(T[g],y1)}}}
 const lib=M.lib=new Float32Array(G);for(let g=0;g<G;g++)lib[g]=T[g]>0&&!(B[g]>3)?0:99;for(let s=0;s<2;s++){const o=s?-1:1;for(let j=s?nz-1:0;j>=0&&j<nz;j+=o)for(let i=s?nx-1:0;i>=0&&i<nx;i+=o){const g=j*nx+i;let v=lib[g];if(i-o>=0&&i-o<nx)v=Math.min(v,lib[g-o]+1);if(j-o>=0&&j-o<nz)v=Math.min(v,lib[g-o*nx]+1);lib[g]=Math.min(v,i+.5,j+.5,nx-i-.5,nz-j-.5)}}
 /* ---------- la lumière ---------- */
 const f0=(A.fe||[])[0],up=p.deh?[.42,.62,.66]:f0?(f0.m===0?[.3,.62,-.72]:f0.m===2?[-.3,.62,.72]:f0.m===1?[.72,.62,.3]:[-.72,.62,-.3]):[.3,.8,.3],ld=M.ld=V(...up).normalize(),nu=jo<.35,so3=p.deh?(nu?[.16,.22,.42]:[3.3,2.95,2.3]):(nu?[.12,.17,.34]:[5.2*jo,4.4*jo,3.1*jo]),ci=p.deh?(nu?[.10,.15,.32]:[.78,.98,1.28]):(nu?[.10,.15,.32]:[3.7*jo+.2,3.95*jo+.2,4.3*jo+.3]),kl=nu?900:p.deh?0:260*(1-jo)+22,La=(A.la||[]).map(q=>[q[0],q[1],q[2],kl*1.0,kl*.68,kl*.36]),am=p.deh?(nu?[.09,.11,.19]:[.42,.44,.46]):(nu?[.21,.17,.15]:[.36+.12*jo,.35+.12*jo,.34+.13*jo]);M.lampes=A.la||[];
 const ln=c=>mqC(c).map(v=>Math.pow(v/255,2.2)),np=A.P.length/3;let nt=np;for(const d of A.dy)nt+=d.P.length/3;const Pw=new Float32Array(nt*3),Nw=new Float32Array(nt*3),Kw=new Uint8Array(nt*4),Iw=[];Pw.set(A.P);Nw.set(A.N);Kw.set(A.K);let of=np;const ii=A.I;for(const d of A.dy){d.of=of;d.n=d.P.length/3;for(let i=0;i<d.n;i++){for(let e=0;e<3;e++)Pw[(of+i)*3+e]=d.P[i*3+e]+d.o[e];Nw[(of+i)*3]=d.N[i*3];Nw[(of+i)*3+1]=d.N[i*3+1];Nw[(of+i)*3+2]=d.N[i*3+2]}Kw.set(d.K,of*4);of+=d.n}
 let ni=ii.length;for(const d of A.dy)ni+=d.I.length;const Ia=new Uint32Array(ni);Ia.set(ii);{let o=ii.length;for(const d of A.dy)for(const q of d.I)Ia[o++]=q+d.of}M.tri=ni/3;M.som=nt;
 /* la coque ne compte pas comme un obstacle : le plafond et les murs sont les bords du volume */
 const lo=await MQW.cuit({P:Pw,N:Nw,K:Kw,I:Ia,x0:M.x0,z0:M.z0,W:p.w,H:p.deh?84:p.h,D:p.d,c,su:ld.toArray(),sc:so3,ci,am,La,fe:A.fe||[],mu:ln(p.mur||'#ffffff'),so:ln(p.sol[1]),pl:ln(p.pla||'#ffffff'),deh:p.deh?1:0,nc:A.nc||0});if(!POV&&!p.libre)return null;tm.push(performance.now());M.cuit=lo.ms;if(dit)dit(.7);
 /* ---------- les images du sol ---------- */
 const da=(a,W,H,f=THREE.RGBAFormat)=>{const t=je(new THREE.DataTexture(a,W,H,f));t.magFilter=t.minFilter=THREE.LinearFilter;t.needsUpdate=true;return t},so=new Uint8Array(G*4),aa=new Uint8Array(G),hh=new Uint8Array(G*4),sl=mqC(p.sol[1]),tap=A.tap||[];
 for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const g=j*nx+i,x=M.x0+(i+.5)*c,z=M.z0+(j+.5)*c;let k=sl,t=0;for(const q of tap){const C=Math.cos(q[4]),S1=Math.sin(q[4]),a=C*(x-q[0])-S1*(z-q[1]),b=S1*(x-q[0])+C*(z-q[1]);if(Math.abs(a)<q[2]/2-.8&&Math.abs(b)<q[3]/2-.8){k=q[5];t=1}}const E=[0,1,2].map(e=>{const v=lo.L[g*4+e]/255;return v*v*4+(lo.L[g*4+3]?so3[e]*ld.y:0)}),dq=(k,e)=>{let v=Math.pow(k/255,2.2)*e*.92;v=v*(2.51*v+.03)/(v*(2.43*v+.59)+.14);return Math.pow(clamp(v,0,1),.4545)*255};for(let e=0;e<3;e++)so[g*4+e]=dq(k[e],E[e]);so[g*4+3]=p.fib||t?255:t?255:0;aa[g]=Math.min(255,(E[0]+E[1]+E[2])/3*220);hh[g*4]=Math.min(255,T[g]/90*255);hh[g*4+1]=Math.min(255,B[g]/90*255);hh[g*4+2]=Math.min(255,lib[g]*12);hh[g*4+3]=aa[g]}
 M.sg={o:so,a:aa,W:nx,H:nz};M.tS=da(so,nx,nz);M.tH=da(hh,nx,nz);const uS=M.uS=new THREE.Vector4(M.x0,M.z0,nx*c,nz*c),tL=da(lo.L,nx,nz);M.fib=0;M.herbe=0;mqTerre(M,p);
 /* ---------- la matière ---------- */
 M.rt=je(new THREE.WebGLCubeRenderTarget(256,{format:THREE.RGBAFormat,minFilter:THREE.LinearMipmapLinearFilter,magFilter:THREE.LinearFilter,generateMipmaps:false,depthBuffer:true,stencilBuffer:false}));M.rt.texture.generateMipmaps=false;const sr=p.deh?(p.ho||190):Math.hypot(p.w,p.d,p.h)/2+8,SZ=[2048,1536,1024][LEGER];
 M.sm=je(new THREE.WebGLRenderTarget(SZ,SZ,{minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter,stencilBuffer:false,/* seule la profondeur est lue : la couleur reste minuscule */format:ren.capabilities.isWebGL2?THREE.RedFormat:THREE.RGBAFormat}));M.sm.depthTexture=new THREE.DepthTexture(SZ,SZ,THREE.UnsignedIntType);M.sm.depthTexture.minFilter=M.sm.depthTexture.magFilter=THREE.NearestFilter;je(M.sm.depthTexture);
 const sc_=M.sc=new THREE.OrthographicCamera(-sr,sr,sr,-sr,1,sr*2+40),ce=V(0,p.deh?20:p.h/2,0);sc_.position.copy(ce).addScaledVector(ld,sr+20);sc_.up.set(0,1,0);sc_.lookAt(ce);sc_.updateMatrixWorld();sc_.matrixWorldInverse.copy(sc_.matrixWorld).invert();const vp=new THREE.Matrix4().multiplyMatrices(sc_.projectionMatrix,sc_.matrixWorldInverse);
 const mo=new THREE.Color(.5,.5,.5),gp=M.gp=V(0,0,0);M.moy=[.5,.5,.5];M.L=M.lum?V(...M.lum):ld.clone().multiplyScalar(60);
 const U=M.U={tP:{value:M.rt.texture},tM:{value:miGrain()},uR:{value:M.R},uE:{value:M.E},uC:{value:V(0,0,0)},uLd:{value:ld},uHa:{value:mo},uB0:{value:V(M.x0,0,M.z0)},uB1:{value:V(M.x1,M.hau,M.z1)},uHz:{value:p.deh?.42:.05},uOu:{value:p.deh?1:0},uSm:{value:vp},tSm:{value:M.sm.depthTexture},uSo:{value:V(...so3)},uQm:{value:new THREE.Vector4(1/(2*sr),1/(2*sr),sr*2+40,(p.ex||1)*(nu?1.5:p.deh?.6:1))},uJo:{value:nu?0:1},uEv:{value:0},uMq:{value:0},uGp:{value:gp},tL:{value:tL},uS:{value:uS},uT:p.uT={value:0},uBo:{value:Array.from({length:4},()=>new THREE.Vector4(0,0,1,0))},uQ:{value:Array.from({length:5},()=>new THREE.Vector4(0,0,1,0))},tRl:{value:mqRelT(M,p,je)},...miUM()};U.tMh.value=M.tH;U.uMs.value=uS;M.uGp=U.uGp;
 const id4=new THREE.Matrix4(),mat=(po,df,x={})=>je(new THREE.ShaderMaterial({uniforms:{...U,uPo:{value:po}},vertexShader:MQV,fragmentShader:MQF,defines:df||{},toneMapped:false,fog:false,extensions:{derivatives:true},...x}));
 const geo=(P,N,K,Uv,E,I)=>{const g=je(new THREE.BufferGeometry()),n8=new Int8Array(N.length);for(let i=0;i<N.length;i++)n8[i]=clamp(Math.round(N[i]*127),-127,127);g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('nn',new THREE.BufferAttribute(n8,3,true));g.setAttribute('ck',new THREE.BufferAttribute(K,4,true));g.setAttribute('uv',new THREE.BufferAttribute(Uv,2));g.setAttribute('ir',new THREE.BufferAttribute(E,3,true));if(I)g.setIndex(new THREE.BufferAttribute(I,1));return g};
 const fm=mat(id4,null),mf=(g,m,n)=>{const q=new THREE.Mesh(g,m);q.name=n||'';q.matrixAutoUpdate=false;M.g.add(q);return q};M.ob=[];
 /* le décor fixe, par quartiers : on ne dessine que ce qu’on regarde */
 {const P=new Float32Array(A.P),g0=geo(P,A.N,new Uint8Array(A.K),new Float32Array(A.U),lo.E.slice(0,np*3),null),Q=64,sx=Math.ceil(p.w/Q),sz=Math.ceil(p.d/Q),q=Array.from({length:sx*sz+1},()=>[]),pf=A.plaf||[-1,-1];for(let t=0;t<ii.length;t+=3){let k;if(t>=pf[0]&&t<pf[1])k=sx*sz;else{const a=ii[t]*3;k=clamp((P[a+2]-M.z0)/Q|0,0,sz-1)*sx+clamp((P[a]-M.x0)/Q|0,0,sx-1)}q[k].push(ii[t],ii[t+1],ii[t+2])}
  q.forEach((x,k)=>{if(!x.length)return;const g=je(new THREE.BufferGeometry());for(const n in g0.attributes)g.setAttribute(n,g0.attributes[n]);g.setIndex(new THREE.BufferAttribute(new Uint32Array(x),1));const b=new THREE.Box3(),v=V(0,0,0);for(let i=0;i<x.length;i++)b.expandByPoint(v.set(P[x[i]*3],P[x[i]*3+1],P[x[i]*3+2]));g.boundingBox=b;g.boundingSphere=b.getBoundingSphere(new THREE.Sphere());const m=mf(g,fm,k===sx*sz?'plafond':'');m.renderOrder=-2.7;if(k===sx*sz)M.plafond=m;else M.ob.push(m)})}
 /* ce qui s’ouvre */
 M.dy=A.dy.map(d=>{const po=new THREE.Matrix4().makeTranslation(...d.o),g=geo(new Float32Array(d.P),d.N,new Uint8Array(d.K),new Float32Array(d.U),lo.E.slice(d.of*3,(d.of+d.n)*3),new Uint32Array(d.I)),m=mf(g,mat(po),'ouvre');m.frustumCulled=false;m.renderOrder=-2.6;return{m,po,o:V(...d.o),ry:d.ry,mv:d.mv,ty:d.ty,u:0,g}});M.ca=A.ca.map((q,i)=>({...q,n:i}));
 /* le sol */
 if(p.deh){const m=mf(mqTerrain(M,p,geo),mat(id4,{SOL:1}),'sol');m.frustumCulled=false;m.renderOrder=-3;M.solM=m}
 else{const P=[M.x0,0,M.z0,M.x0,0,M.z1,M.x1,0,M.z1,M.x1,0,M.z0],k=mqC(p.sol[1]),mi=MQM[p.sol[0]],K=new Uint8Array(16);for(let i=0;i<4;i++)K.set([...k,mi],i*4);const uv=[];for(let i=0;i<4;i++)uv.push(P[i*3],P[i*3+2]);const g=geo(new Float32Array(P),[0,1,0,0,1,0,0,1,0,0,1,0],K,new Float32Array(uv),new Uint8Array(12).fill(128),new Uint32Array([0,1,2,0,2,3])),m=mf(g,mat(id4,{SOL:1}),'sol');m.frustumCulled=false;m.renderOrder=-3;M.solM=m}
 /* ce qu’on voit par la fenêtre, et le ciel dehors */
 for(const[a,b,y0,y1,X,Z,ry]of A.vues||[]){const B1=mqAtelier(r);B1.pose(X,Z,ry);B1.nappe(1,1,(u,v)=>[a+(b-a)*u,y0+(y1-y0)*v,-4.2],'vue','#ffffff');const g=geo(new Float32Array(B1.P),B1.N,new Uint8Array(B1.K),new Float32Array([0,0,1,0,0,1,1,1]),new Uint8Array(12).fill(128),new Uint32Array(B1.I)),m=mf(g,fm,'vue');m.renderOrder=-2.9}
 if(p.deh)mqDehors(M,p,mf,je,U);mqSocle(M,p,mf,je,geo,fm);mqSols(M,p,U,je);
 /* le soleil dessine ses ombres, une fois */
 M.omM=null;M.ombres=()=>{const v=[];for(const m of M.g.children)if(m.name==='vue'||m.name==='ciel'||!m.isMesh||!m.material.uniforms||!m.material.uniforms.uPo){if(m.visible){v.push(m);m.visible=false}}const o=ren.getRenderTarget(),a=ren.autoClear,k=ren.shadowMap.autoUpdate,S2=M.S2=M.S2||new THREE.Scene(),pa=M.g.parent,dm=M.dmat=M.dmat||je(new THREE.MeshBasicMaterial({colorWrite:false,side:2}));ren.shadowMap.autoUpdate=false;S2.add(M.g);const px=M.g.position.clone();M.g.position.set(0,0,0);M.g.updateMatrixWorld(true);S2.overrideMaterial=dm;for(const d of M.dy){d.m.matrix.copy(d.po)}M.g.updateMatrixWorld(true);ren.setRenderTarget(M.sm);ren.autoClear=true;ren.render(S2,M.sc);ren.setRenderTarget(o);ren.autoClear=a;ren.shadowMap.autoUpdate=k;S2.overrideMaterial=null;M.g.position.copy(px);for(const d of M.dy)d.m.matrix.identity();if(pa)pa.add(M.g);else S2.remove(M.g);for(const m of v)m.visible=true};M.ombres();
 /* les reflets : le lieu photographié de l’intérieur, dans six directions */
 {const S2=M.S2,k=new THREE.PerspectiveCamera(90,1,.3,2400);S2.add(M.g);U.uC.value.copy(M.E);const o=ren.getRenderTarget(),a=ren.autoClear,z=ren.shadowMap.autoUpdate;ren.shadowMap.autoUpdate=false;ren.autoClear=true;k.matrixAutoUpdate=false;for(let i=0;i<6;i++){const[F,S1,Y]=MIF[i];k.matrix.set(S1[0],Y[0],-F[0],M.E.x,S1[1],Y[1],-F[1],M.E.y,S1[2],Y[2],-F[2],M.E.z,0,0,0,1);k.matrixWorld.copy(k.matrix);k.matrixWorldInverse.copy(k.matrix).invert();if(i===5)M.rt.texture.generateMipmaps=true;ren.setRenderTarget(M.rt,i);ren.render(S2,k)}ren.setRenderTarget(o);ren.autoClear=a;ren.shadowMap.autoUpdate=z;S2.remove(M.g);U.uEv.value=1}
 {/* la couleur moyenne de l’air */const t=new THREE.WebGLRenderTarget(16,8,{depthBuffer:false}),m=miMat('uniform samplerCube tP;void main(){float a=(v.x*.5+.5)*6.2831853,e=v.y*1.3;gl_FragColor=vec4(textureCube(tP,vec3(sin(a)*cos(e),sin(e),-cos(a)*cos(e)),4.).rgb,1.);}',{tP:{value:M.rt.texture}});miQ(m,t);const b=new Uint8Array(512);ren.readRenderTargetPixels(t,0,0,16,8,b);const s=[0,0,0];for(let i=0;i<128;i++)for(let e=0;e<3;e++)s[e]+=b[i*4+e]/128/255;M.moy=s;t.dispose();m.dispose();if(p.deh)mo.setRGB(...(nu?[.09,.12,.22]:[.74,.84,.93]));else mo.setRGB(...s.map(v=>Math.min(1,v*1.2+.05)))}
 M.dep=mqDepart(M,p);M.co={ck:new Uint8Array(mqCk(A))};if(dit)dit(.95);tm.push(performance.now());M.tm=tm.slice(1).map((t,i)=>t-tm[i]|0);if(p.vie!==0)miVie(M);return M}
function mqRelT(M,p,je){const N=p.deh?128:2,o=new Uint8Array(N*N*4);for(let j=0;j<N;j++)for(let i=0;i<N;i++)o[(j*N+i)*4]=clamp(((M.rel?M.rel(M.x0+(i+.5)/N*p.w,M.z0+(j+.5)/N*p.d):0)+1.6)/3.2*255+.5,0,255);const T=je(new THREE.DataTexture(o,N,N,THREE.RGBAFormat));T.magFilter=T.minFilter=THREE.LinearFilter;T.needsUpdate=true;return T}
/* le socle : on ne le voit que d’en haut, quand le lieu tient sur la table */
function mqSocle(M,p,mf,je,geo,fm){const A=mqAtelier(miHz('socle')),w=p.w,d=p.d,h=p.h,E=[];A.pose(0,0,0);if(p.deh){A.bo(0,-9,0,w+.2,6.9,d+.2,'terre','#6a4a30',{r:.3});for(const k of[-1,1]){A.bo(k*(w/2+.05),-2.4,0,.5,2.28,d+.6,'terre','#6a4a30',{r:.05});A.bo(0,-2.4,k*(d/2+.05),w+.6,2.28,.5,'terre','#6a4a30',{r:.05})}A.bo(0,-15,0,w+10,6.2,d+10,'bois','#4a3324',{r:1.8})}else{A.bo(0,-7.2,0,w+11,7,d+11,'bois','#5a3d2a',{r:2});A.mural=64;for(const[X,Z,L,ry]of[[0,-d/2,w,0],[w/2,0,d,-1.5708],[0,d/2,w,3.14159],[-w/2,0,d,1.5708]]){A.pose(X,Z,ry);A.bo(0,h-.6,-2.1,L+8.4,1.5,4.2,'peint','#f7f4ed',{r:.35});for(const s of[-1,1])A.bo(s*(L/2+2.1),-.3,-2.1,4.2,h,4.2,'peint','#ece7dc',{r:.3,g:1})}}
 const n=A.P.length/3,q=new Uint8Array(n*3);for(let i=0;i<n;i++){const k=M.jo<.35?[92,96,112]:[134,132,130],v=.72+.28*Math.max(0,A.N[i*3+1])+.08*A.N[i*3];for(let e=0;e<3;e++)q[i*3+e]=k[e]*v}const g=geo(new Float32Array(A.P),A.N,new Uint8Array(A.K),new Float32Array(A.U),q,new Uint32Array(A.I)),m=mf(g,fm,'socle');m.frustumCulled=false;m.visible=false;M.soc=m}
/* passer de la vue d’en haut à la vue minuscule */
function mqVue(M,haut){for(const q of[...M.g.children,...M.sols.children]){const u=q.material&&q.material.uniforms;if(!u||!u.uPo&&!q.material.userData.maq)continue;const D=q.material.defines;if(!!D.MAQ===!!haut)continue;if(haut)D.MAQ=1;else delete D.MAQ;q.material.needsUpdate=true}M.soc.visible=!!haut;if(M.plafond)M.plafond.visible=!haut;if(M.ciel)M.ciel.visible=!haut;if(M.vie)M.vie.visible=!haut;if(M.poils)M.poils.visible=!haut;if(M.air)M.air.visible=!haut}
/* les couleurs du lieu, pour les poussières et les éclats */
const mqCk=A=>{const o=[];for(let i=0;i<48;i++){const k=Math.floor((i+.5)/48*A.K.length/4)*4;o.push(A.K[k],A.K[k+1],A.K[k+2],255)}return o};
/* on arrive là où il y a de la place, face au plus beau */
function mqDepart(M,p){if(p.dep){const q=[p.dep[0],p.dep[1]];return{x:q[0],z:q[1]}}/* de la place autour, une longue vue, de la lumière : la première image doit donner envie */
 const L=M.sg.a,st=Math.max(2,Math.round(Math.max(M.nx,M.nz)/32)),R1=Math.hypot(M.lar,M.lon)/2,cl=(x,z)=>{const g=Math.floor((z-M.z0)/M.c)*M.nx+Math.floor((x-M.x0)/M.c);return x<=M.x0||x>=M.x1||z<=M.z0||z>=M.z1||M.T[g]>0&&!(M.B[g]>15)};let b=null;
 for(let j=3;j<M.nz-3;j+=st)for(let i=3;i<M.nx-3;i+=st){const g=j*M.nx+i;if(M.T[g]>0||M.lib[g]<2.5)continue;const x=M.x0+(i+.5)*M.c,z=M.z0+(j+.5)*M.c;if(M.rel&&M.rel(x,z)<-.25)continue;let far=0,av=0;for(let k=0;k<16;k++){const c=Math.cos(k*.3927),q=Math.sin(k*.3927);let l=2.8;while(l<84&&!cl(x+c*l,z+q*l))l+=2.8;far=Math.max(far,l);av+=Math.min(l,50)/16}
  const s=Math.min(far,72)/72*2.2+av/50*1.7+Math.min(6,M.lib[g])/6*.5+Math.min(1,L[g]/120)*1.5-Math.hypot(x,z)/R1*.2;if(!b||s>b.s)b={x,z,s}}return b||{x:0,z:0}}
/* ouvrir une cachette : tiroir, porte, coussin… chaque pièce a son geste */
const mqQ=new THREE.Quaternion(),mqE=new THREE.Euler(),mqP=new THREE.Vector3(),mqS=new THREE.Vector3(1,1,1),mqR=new THREE.Quaternion();
function mqBouge(d,u,tr=0){d.u=u;const m=d.mv,e=u;let x=0,y=(m.y||0)*e,z=(m.z||0)*e;x=(m.x||0)*e;const t=tr*Math.sin(tr?performance.now()/22:0)*.035;mqR.setFromEuler(mqE.set(0,d.ry,0));mqQ.setFromEuler(mqE.set((m.rx||0)*e+t,(m.ry||0)*e+t*.7,(m.rz||0)*e+t));mqP.set(x,y,z).applyQuaternion(mqR);if(m.coin){/* un coin de tapis qu’on soulève */mqQ.setFromAxisAngle(mqS.set(.7071,0,.7071),0).setFromAxisAngle(mqP.set(-.7071,0,-.7071).normalize(),0);mqQ.setFromAxisAngle(new THREE.Vector3(.7071,0,.7071),1.1*e);mqP.set(0,0,0)}
 /* la rotation se fait dans le repère du meuble */
 const q=mqR.clone().multiply(mqQ).multiply(mqR.clone().invert());d.po.compose(mqP.add(d.o),q,mqS.set(1,1,1))}
