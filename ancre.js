/* ---------- ancrage : le monstre reste posé sur ce que tu filmes ---------- */
/* le gyroscope donne la rotation ; l’image, suivie point par point, corrige tout le reste (pas, tremblements, retard) */
const ANC=(()=>{
 const W=120;let Hs=0,c=null,x=null,A=null,B=null,pts=[],P=null,S=1,qa=null,T0=null,n0=0,bon=0,perdu=0,raw=null,fov=62;
 const V3=THREE.Vector3,Q=THREE.Quaternion,v=new V3(),qi=new Q(),R=[];
 let lag=.075;/* retard de l’image sur le gyroscope, mesuré en jeu */
 const cal={n:0,a:0,b:0,c:0,d:0,e:0,px:0,py:0,pt:0};
 /* mémoire courte du gyroscope */
 const note=(q,t)=>{R.push([t,q.clone()]);while(R.length>90||R.length>2&&t-R[0][0]>.6)R.shift()};
 const quand=(t,o)=>{if(!R.length)return null;let i=R.length-1;while(i>0&&R[i][0]>t)i--;const a=R[i],b=R[i+1];if(!b||a[0]>t)return o.copy(a[1]);return o.copy(a[1]).slerp(b[1],Math.min(1,(t-a[0])/Math.max(1e-4,b[0]-a[0])))};
 const tf=()=>Math.tan(fov*Math.PI/360),ray=(u,w,o)=>{const k=tf();return o.set((2*u/W-1)*k*W/Hs,(1-2*w/Hs)*k,-1)};
 const proj=(d,q,o)=>{v.copy(d).applyQuaternion(qi.copy(q).invert());if(v.z>-.05)return null;const k=tf();o[0]=(v.x/-v.z/(k*W/Hs)+1)*W/2;o[1]=(1-v.y/-v.z/k)*Hs/2;return o};
 /* image de la caméra, telle qu’elle est à l’écran, en petit et en gris */
 function saisit(e,w,h){const hs=Math.min(230,Math.round(W*innerHeight/innerWidth/2)*2);if(!c||hs!==Hs){Hs=hs;c=document.createElement('canvas');c.width=W;c.height=Hs;x=c.getContext('2d',{willReadFrequently:true});A=B=null;raw=null}
  const s=Math.max(innerWidth/w,innerHeight/h),cw=innerWidth/s,ch=innerHeight/s;x.drawImage(e,(w-cw)/2,(h-ch)/2,cw,ch,0,0,W,Hs);const d=x.getImageData(0,0,W,Hs).data,t=raw||new Float32Array(W*Hs);raw=t;for(let i=0,j=0;j<t.length;i+=4,j++)t[j]=d[i]*.3+d[i+1]*.6+d[i+2]*.1;return pyra(t)}
 function flou(s,w,h){const t=new Float32Array(w*h),o=new Float32Array(w*h);for(let y=0;y<h;y++)for(let i=0;i<w;i++){const k=y*w+i;t[k]=(s[k-(i?1:0)]+2*s[k]+s[k+(i<w-1?1:0)])*.25}for(let y=0;y<h;y++)for(let i=0;i<w;i++){const k=y*w+i;o[k]=(t[k-(y?w:0)]+2*t[k]+t[k+(y<h-1?w:0)])*.25}return o}
 function pyra(s){const L=[{w:W,h:Hs,d:flou(s,W,Hs)}];for(let l=1;l<3;l++){const a=L[l-1],w=a.w>>1,h=a.h>>1,d=new Float32Array(w*h);for(let y=0;y<h;y++)for(let i=0;i<w;i++){const k=y*2*a.w+i*2;d[y*w+i]=(a.d[k]+a.d[k+1]+a.d[k+a.w]+a.d[k+a.w+1])*.25}L.push({w,h,d})}return L}
 const lit=(I,X,Y)=>{const i=X|0,j=Y|0,a=X-i,b=Y-j,k=j*I.w+i,d=I.d;return(d[k]*(1-a)+d[k+1]*a)*(1-b)+(d[k+I.w]*(1-a)+d[k+I.w+1]*a)*b};
 /* suit un point d’une image à l’autre */
 function suit(X,Y,gx,gy){let dx=gx-X,dy=gy-Y;for(let l=2;l>=0;l--){const a=A[l],b=B[l],k=1/(1<<l),x0=X*k,y0=Y*k,r=l?3:4;if(x0<r+2||y0<r+2||x0>a.w-r-3||y0>a.h-r-3){if(l)continue;return null}let ux=dx*k,uy=dy*k,xx=0,xy=0,yy=0;const g=[];for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){const p=x0+i,q=y0+j,ix=(lit(a,p+1,q)-lit(a,p-1,q))*.5,iy=(lit(a,p,q+1)-lit(a,p,q-1))*.5;xx+=ix*ix;xy+=ix*iy;yy+=iy*iy;g.push(ix,iy,lit(a,p,q))}const D=xx*yy-xy*xy;if(D<1)return null;let er=0;
   for(let it=0;it<7;it++){let bx=0,by=0,m=0;er=0;if(x0+ux<r+1||y0+uy<r+1||x0+ux>b.w-r-2||y0+uy>b.h-r-2)return null;/* la lumière peut changer : on compare sans la moyenne */for(let j=-r,z=0;j<=r;j++)for(let i=-r;i<=r;i++,z+=3)m+=lit(b,x0+ux+i,y0+uy+j)-g[z+2];const N=(2*r+1)*(2*r+1);m/=N;for(let j=-r,z=0;j<=r;j++)for(let i=-r;i<=r;i++,z+=3){const e=lit(b,x0+ux+i,y0+uy+j)-g[z+2]-m;bx+=e*g[z];by+=e*g[z+1];er+=Math.abs(e)}er/=N;const sx=(yy*bx-xy*by)/D,sy=(xx*by-xy*bx)/D;ux-=sx;uy-=sy;if(Math.abs(sx)+Math.abs(sy)<.02)break}
   dx=ux/k;dy=uy/k;if(!l&&er>14)return null}return[X+dx,Y+dy]}
 /* choisit des coins bien nets autour de l’ancre */
 function coins(n,ra){const I=A[0],l=[],X0=Math.max(7,P[0]-ra),X1=Math.min(W-8,P[0]+ra),Y0=Math.max(7,P[1]-ra),Y1=Math.min(Hs-8,P[1]+ra);for(let y=Math.ceil(Y0);y<Y1;y+=2)for(let i=Math.ceil(X0);i<X1;i+=2){let xx=0,xy=0,yy=0;for(let b=-2;b<=2;b++)for(let a=-2;a<=2;a++){const k=(y+b)*W+i+a,gx=I.d[k+1]-I.d[k-1],gy=I.d[k+W]-I.d[k-W];xx+=gx*gx;xy+=gx*gy;yy+=gy*gy}const t=(xx+yy)/2,e=t-Math.sqrt((xx-yy)*(xx-yy)/4+xy*xy);if(e>60)l.push([e/(1+Math.hypot(i-P[0],y-P[1])/ra),i,y])}l.sort((a,b)=>b[0]-a[0]);for(const[,X,Y]of l){if(pts.length>=n)break;if(pts.every(p=>Math.hypot(p[0]-X,p[1]-Y)>5))pts.push([X,Y])}}
 const med=a=>{a.sort((p,q)=>p-q);return a[a.length>>1]};
 /* l’image de départ sert de repère : pas de dérive, et on retrouve l’endroit après l’avoir perdu de vue */
 function modele(){const r=11,I=A[0];if(P[0]<r+2||P[1]<r+2||P[0]>W-r-3||P[1]>Hs-r-3){T0=null;return}const d=[];let m=0,s=0,xx=0,xy=0,yy=0;for(let j=-r;j<=r;j+=2)for(let i=-r;i<=r;i+=2){const X=P[0]+i,Y=P[1]+j,gx=lit(I,X+1,Y)-lit(I,X-1,Y),gy=lit(I,X,Y+1)-lit(I,X,Y-1);xx+=gx*gx;xy+=gx*gy;yy+=gy*gy;d.push(lit(I,X,Y))}/* un simple bord glisse sur lui-même : il ne peut pas servir de repère */const co=(xx+yy)/2-Math.sqrt((xx-yy)*(xx-yy)/4+xy*xy);if(co<2500||co<(xx+yy)*.06){T0=null;return}d.forEach(e=>m+=e);m/=d.length;d.forEach(e=>s+=(e-m)*(e-m));s=Math.sqrt(s);T0=s<40?null:{d:d.map(e=>(e-m)/s),r,S}}
 const ncc=(X,Y,k)=>{const r=T0.r*k,I=A[0];if(X<r+2||Y<r+2||X>W-r-3||Y>Hs-r-3)return-1;let m=0,s=0,o=0,z=0;const b=[];for(let j=-T0.r;j<=T0.r;j+=2)for(let i=-T0.r;i<=T0.r;i+=2){const e=lit(I,X+i*k,Y+j*k);b.push(e);m+=e}m/=b.length;for(const e of b){o+=(e-m)*T0.d[z++];s+=(e-m)*(e-m)}return s<1?-1:o/Math.sqrt(s)};
 function cherche(ra,pas){if(!T0)return null;const k=S/T0.S;let m=-1,bx=0,by=0;for(let j=-ra;j<=ra;j+=pas)for(let i=-ra;i<=ra;i+=pas){const s=ncc(P[0]+i,P[1]+j,k);if(s>m){m=s;bx=i;by=j}}for(let p=pas/2;p>=.25;p/=2){let q=[bx,by];for(const[i,j]of[[p,0],[-p,0],[0,p],[0,-p]]){const s=ncc(P[0]+bx+i,P[1]+by+j,k);if(s>m){m=s;q=[bx+i,by+j]}}[bx,by]=q}return{m,x:P[0]+bx,y:P[1]+by}}
 /* le retard et l’angle réel de la caméra se règlent tout seuls */
 function regle(dx,dy,rx,ry,dt,t){if(t-cal.pt>.2||dt>.1){cal.pt=t;cal.px=dx/dt;cal.py=dy/dt;return}const a=(dx/dt-cal.px)*.999,b=(dy/dt-cal.py)*.999;cal.pt=t;cal.px=dx/dt;cal.py=dy/dt;for(const[r,u,g]of[[rx,a,dx],[ry,b,dy]]){if(Math.abs(r)>6)continue;cal.a+=u*u;cal.b+=u*g;cal.c+=g*g;cal.d+=u*r;cal.e+=g*r}cal.n++;for(const k of'abcde')cal[k]*=.995;
  if(cal.n%20===0&&cal.a>9e3){const D=cal.a*cal.c-cal.b*cal.b,e=D>1?(cal.d*cal.c-cal.e*cal.b)/D:cal.d/cal.a,g=D>1?(cal.a*cal.e-cal.b*cal.d)/D:0;const l=Math.max(0,Math.min(.2,lag-e*.5));lag=l;if(!api.fige&&cal.c>400){fov=Math.max(50,Math.min(76,2*Math.atan(tf()/(1+Math.max(-.05,Math.min(.05,g*.4))))*180/Math.PI))}for(const k of'abcde')cal[k]*=.4}}
 const api={get S(){return S},get lag(){return lag},get fov(){return fov},get bon(){return bon},get P(){return P},get n(){return pts.length},get vu(){return perdu<4},fige:false,note,quand,
  /* pose l’ancre au point (u, w) de l’écran, de 0 à 1 */
  pose(u,w){if(!Hs)return;P=[u*W,w*Hs];S=1;pts=[];perdu=0;n0=0;bon=0;T0=null;if(A){coins(30,W*.24);modele()}},
  oublie(){A=B=null;P=null;pts=[];R.length=0;T0=null;api.fige=false},
  /* une nouvelle image ; q est l’orientation du téléphone à cet instant */
  image(e,w,h,q,t){if(!w)return;B=saisit(e,w,h);if(!A||!qa){A=B;qa=q.clone();api.t=t;if(!P)P=[W/2,Hs/2];pts=[];coins(30,W*.24);modele();return}
   const dt=Math.max(.008,t-api.t);api.t=t;const o=[0,0],pr=p=>{const d=ray(p[0],p[1],new V3()).applyQuaternion(qa);return proj(d,q,o)?[o[0],o[1]]:null},Pp=pr(P)||P.slice(),ok=[];
   for(const p of pts){const g=pr(p);if(!g)continue;const s=suit(p[0],p[1],g[0],g[1]);if(s)ok.push([g,s])}
   let done=false;if(ok.length>4){const mx=med(ok.map(k=>k[1][0]-k[0][0])),my=med(ok.map(k=>k[1][1]-k[0][1])),L=ok.filter(k=>Math.hypot(k[1][0]-k[0][0]-mx,k[1][1]-k[0][1]-my)<2.4);
    if(L.length>4&&L.length>ok.length*.45){let ax=0,ay=0,bx=0,by=0;for(const[a,b]of L){ax+=a[0];ay+=a[1];bx+=b[0];by+=b[1]}const n=L.length;ax/=n;ay/=n;bx/=n;by/=n;let u=0,z=0;for(const[a,b]of L){const p=a[0]-ax,s=a[1]-ay;u+=p*(b[0]-bx)+s*(b[1]-by);z+=p*p+s*s}const k=z>n*16?Math.max(.94,Math.min(1.06,u/z)):1;regle(Pp[0]-P[0],Pp[1]-P[1],mx,my,dt,t);P=[bx+k*(Pp[0]-ax),by+k*(Pp[1]-ay)];S=Math.max(.4,Math.min(2.6,S*k));pts=L.map(k=>k[1]);bon=Math.min(1,n/14);perdu=0;done=true}}
   if(!done){P=Pp;pts=[];bon*=.8;perdu++}
   A=B;qa.copy(q);n0++;
   const dans=P[0]>4&&P[1]>4&&P[0]<W-4&&P[1]<Hs-4;
   if(T0&&dans){const k=S/T0.S;if(perdu>2){if(n0%3===0){const s=cherche(16,2);if(s&&s.m>.84){P=[s.x,s.y];perdu=0;bon=.5}}}else if(n0%6===0){const s=cherche(3,1);if(s&&s.m>.86){P[0]+=(s.x-P[0])*.4;P[1]+=(s.y-P[1])*.4}}if(k>1.45||k<.7)modele()}
   if(dans&&pts.length<16&&(perdu<1||n0%4===0)){pts=pts.filter(p=>p[0]>6&&p[1]>6&&p[0]<W-7&&p[1]<Hs-7);coins(30,W*.24*Math.max(.7,Math.min(1.6,S)))}},
  /* direction de l’ancre dans le monde */
  dir(q,o){return ray(P[0],P[1],o).applyQuaternion(q).normalize()},
  pret:()=>!!Hs&&!!A,
  libre(){return!P||P[0]<W*.28||P[0]>W*.72||P[1]<Hs*.28||P[1]>Hs*.72||perdu>3},
  /* pour les essais */
  _:{reset(l,f){lag=l;fov=f;for(const k in cal)cal[k]=0},W,get Hs(){return Hs}}};return api})();
