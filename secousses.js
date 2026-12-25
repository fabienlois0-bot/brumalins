/* ================ les trois secousses : dix-huit mises en scène, trois par rareté ================
   Chaque scène a son geste (pose), ses coups (coup), ce qui flotte (file), son décor de lumière (fs) et l’habit de la carte (ene). */
const LUMC=`vec3 vo(vec2 p){vec2 i=floor(p),f=fract(p);float a=9.,b=9.,h=0.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 g=vec2(float(x),float(y)),o=vec2(h2(i+g),h2(i+g+17.3)),q=g+o-f;float d=length(q);if(d<a){b=a;a=d;h=h2(i+g+3.7);}else if(d<b)b=d;}return vec3(a,b,h);}
`;
const FS={
/* commun : le même rond de lumière, léger */
base:FXS[1],
fleur:FXS[2],glace:FXS[3],orage:FXS[4],soleil:FXS[5],cosmos:FXS[6],
/* une bulle de savon géante */
bulle:`k=.5*smoothstep(.4,4.4,r);float Z=1.08+.05*sin(T*2.2+an*3.)+B*.22+F*3.5,q=clamp(r/Z,0.,1.),fr=pow(q,5.)*step(r,Z);c+=vec3(.1,.5,.7)*(.35+.65*pow(1.-abs(sin(fb(p*.7+T*.12)*6.)),2.5))*exp(-r*.4)*(.22+.35*K+.3*B);
vec3 ir=hu(fb(p*1.2+vec2(T*.2,-T*.3))*1.5+q*.6);c+=ir*fr*(.6+.4*K)*(1.-F)+mix(ir,vec3(1.),.6)*gs(r-Z,.022)*(1.-F)*(.7+.5*B);c+=vec3(1.)*gs(length((p-Z*vec2(-.5,.58))*vec2(1.,1.6)),.13)*.9*(1.-F)+vec3(1.)*gs(length(p-Z*vec2(.55,-.55)),.06)*.6*(1.-F);
c+=vec3(.6,1.,1.)*gs(r-F*6.5,.25+F)*(1.-F)*fo;w=.6;`,
/* un entonnoir de vent */
tornade:`k=.25+.5*smoothstep(.4,4.2,r);float y=p.y-G,W=.5+max(y,0.)*.42+B*.25,x=p.x-sin(y*1.6-T*3.)*.22*max(y,0.),q=x/W,s=sqrt(max(0.,1.-q*q));float n=fb(vec2(asin(clamp(q,-1.,1.))*1.7+T*(2.6+2.*K),y*2.6-T*.8)),m=smoothstep(1.,.75,abs(q))*smoothstep(-.12,.05,y)*smoothstep(4.6,1.6,y);
k=max(k,m*.45);c+=mix(vec3(.1,.55,.4),vec3(.75,1.,.8),smoothstep(.45,.85,n))*m*smoothstep(.36,.72,n)*(.4+.45*K+.3*B)*(.55+.45*s);float n2_=fb(vec2(atan(g.y,g.x)*1.4+T*2.4,d*2.));c+=vec3(.75,1.,.8)*gs(d-1.1-B*.8,.4)*n2_*(.5+.6*K);
c+=vec3(.8,1.,.8)*gs(r-F*6.5,.3+F)*(1.-F)*fo;w=.6;`,
/* la mer monte derrière la carte */
vague:`k=.42+.45*smoothstep(.4,4.,r);float X=abs(p.x),s=G+.18+.1*sin(p.x*1.9+T*1.8)+.05*sin(p.x*4.7-T*2.7)+B*.75*exp(-pow((X-(1.-B)*3.2)*1.6,2.))+K*.25,e=p.y-s,m=smoothstep(.02,-.02,e);
float cs=pow(1.-abs(sin(fb(vec2(p.x*1.1+T*.1,(p.y-s)*2.3-T*.25))*8.5)),6.);vec3 ea=mix(vec3(.1,.62,.85),vec3(.01,.12,.34),smoothstep(0.,2.4,-e))+vec3(.45,.95,1.)*cs*.75*exp(e*.6);c=mix(c+vec3(.1,.4,.7)*exp(-r*.6)*(.4+.5*K),ea,m);k=max(k,m*.92);
float mo=fb(vec2(p.x*5.+T*.6,e*9.));c+=vec3(1.)*smoothstep(.42,.75,mo)*gs(e+.05,.12)*1.1+vec3(.9,1.,1.)*gs(e,.022);c+=vec3(.5,.85,1.)*exp(-max(e,0.)*2.4)*.22*(1.-m);
c+=vec3(.6,.95,1.)*gs(r-F*7.,.25+F)*(1.-F)*fo*1.2;w=.8;`,
/* pluie de comètes */
comete:`k=.5+.4*smoothstep(.2,4.,r);c+=mix(vec3(.05,.1,.36),vec3(.2,.1,.42),fb(p*.5+T*.03))*(.6+.5*K);for(int i=0;i<2;i++){vec2 q=p*(2.6+float(i)*2.4)+float(i)*7.,I=floor(q);float s=h2(I);c+=vec3(.8,.9,1.)*smoothstep(.1,0.,length(fract(q)-.5-(vec2(h2(I+1.),h2(I+2.))-.5)*.7))*step(.8,s)*(.45+.55*sin(T*4.+s*50.));}
vec2 D=normalize(vec2(-.72,-.7)),N=vec2(-D.y,D.x);for(int i=0;i<5;i++){float fi=float(i),h=T*(.42+.1*fi)+fi*.37,ph=fract(h),z=h1(floor(h)*3.1+fi*9.);vec2 o=N*((z-.5)*6.)+D*(ph*9.-4.5);vec2 q=p-o;float a=dot(q,-D),l=abs(dot(q,N));c+=(vec3(.45,.75,1.)*exp(-l*l*320.)+vec3(1.)*exp(-l*l*3000.))*exp(-a*1.5)*step(0.,a)*sin(ph*3.14)*(.35+.75*K);c+=vec3(.8,.95,1.)*exp(-dot(q,q)*90.)*sin(ph*3.14)*(.4+K);}
c+=vec3(.7,.85,1.)*(gs(r-(1.-B)*3.,.12)*B+gs(r-F*7.,.25+F)*(1.-F)*fo*1.2);w=.9;`,
/* le sol s’ouvre, la lave monte */
magma:`k=.38+.55*smoothstep(.1,3.4,r);vec3 V=vo(g*.95+4.);float R2=.7+2.7*K+B*.7+F*4.,ho=smoothstep(G+1.,G+.25,p.y),cr=smoothstep(.16+.1*K,0.,V.y-V.x+.05*(n2(g*7.)-.5))*smoothstep(R2,R2-.9,d)*ho,pu=.7+.3*sin(T*3.+V.z*20.);c+=mix(vec3(1.,.16,.02),vec3(1.,.92,.45),cr)*cr*(1.2+B*1.2)*pu;c+=vec3(.16,.05,.03)*ho*smoothstep(3.4,1.,d)*(1.-cr)*(.4+V.z);k=max(k,ho*smoothstep(3.6,1.4,d)*.88);
float f=fb(vec2(p.x*1.5,p.y*.9-T*1.5)),h=smoothstep(.35,.95,f+.28*K+.35*B-max(p.y-G,0.)*.24-abs(p.x)*.12)*smoothstep(G-.1,G+.3,p.y);c+=mix(vec3(.95,.13,.02),vec3(1.,.78,.25),h*h)*h*(.35+.6*K+.7*B);c+=vec3(1.,.3,.05)*exp(-d*.75)*(.2+.45*K+.8*B)*ho;
c+=vec3(1.,.55,.2)*gs(r-F*7.5,.25+F)*(1.-F)*fo*1.5;w=1.;`,
/* quelque chose griffe de l’intérieur */
griffe:`k=.55+.42*smoothstep(.05,2.8,r);float n=fb(p*.8+vec2(T*.12,-T*.25)),n3=fb(p*1.7-T*.2);c+=mix(vec3(.08,.01,.14),vec3(.5,.04,.32),n)*smoothstep(.35,.85,n+.25*n3)*(.5+.7*K+.5*B);
for(int j=0;j<3;j++){float fj=float(j),on=smoothstep(fj*.333+.1,fj*.333+.3,K);if(on<=0.)continue;float ne=step(K-.4,fj*.333);vec2 q=ro(-.62+fj*1.15+h1(S+fj)*.35)*(p-vec2(h1(S+fj*3.)-.5,h1(S*2.+fj)*.7-.2)*.7);for(int m=0;m<3;m++){float x=q.x-(float(m)-1.)*.42-.16*sin(q.y*1.2),L=1.75-.25*abs(float(m)-1.),ta=max(0.,1.-q.y*q.y/(L*L)),W=.075*ta*on*(1.+B*ne),z=abs(x)+(n2(q*9.)-.5)*.03;float co=smoothstep(W,W*.35,z)*step(.001,ta);c=mix(c,mix(vec3(1.,.12,.5),vec3(1.,.95,1.),co),co*(.55+.45*max(B*ne,.25+.3*sin(T*5.+fj))));c+=vec3(1.,.1,.5)*.012*ta/(z+.03)*on*(.35+.9*B*ne);}}
vec2 E=vec2(abs(p.x)-.62,p.y-1.5-.04*sin(T));E=ro(-.38)*E;float op=.02+.16*smoothstep(.15,.9,K)*(1.-.85*smoothstep(.93,.99,sin(T*.9))),ey=smoothstep(1.,.75,length(E/vec2(.42,op)));c+=mix(vec3(1.,.15,.3),vec3(1.,.9,.5),smoothstep(.2,0.,abs(E.x))) *ey*smoothstep(.03,.07,abs(E.x))*(.6+.6*K)*step(.05,K)*(1.-F);
c+=vec3(1.,.35,.7)*gs(r-F*7.5,.2+F)*(1.-F)*fo*1.5;w=1.;`,
/* la forge d’or : un sceau au sol, des rayons entre les chaînes */
chaine:`k=.36+.55*smoothstep(.2,3.8,r);float A2=atan(g.y,g.x),ho=smoothstep(G+1.,G+.2,p.y),se=gs(d-1.75,.045)+gs(d-1.35,.03)+gs(d-.75-.9*(1.-B),.09)*B*1.6+step(.55,fract(A2*2.546+T*.25))*smoothstep(1.42,1.47,d)*smoothstep(1.68,1.63,d)*.75;for(int i=0;i<3;i++){float a=float(i)*2.0944-T*.3;se+=gs(dot(g,vec2(cos(a),sin(a)))-.62,.025)*smoothstep(1.32,1.28,d)*.8;}c+=vec3(1.,.72,.22)*se*ho*(.45+.8*K+B);
float ra=pow(.5+.5*cos(an*9.+sin(T*.4)*2.),6.)+pow(.5+.5*cos(an*5.-T*.35),9.);c+=vec3(1.,.66,.2)*ra*exp(-r*.34)*(.12+.42*K+.3*B)+vec3(1.,.84,.45)*exp(-r*1.1)*(.3+.6*K+.5*B);float du=fb(vec2(p.x*1.4,p.y*1.2-T*.35));c+=vec3(.75,.38,.08)*smoothstep(.45,.9,du)*(.25+.4*K)*exp(-r*.25);
c+=vec3(1.,.82,.4)*(gs(r-F*8.,.3+F*1.2)+gs(r-F*5.,.1+F*.5))*(1.-F)*fo*1.4;w=1.2;`,
/* un serpent de feu s’enroule */
serpent:`k=.4+.52*smoothstep(.2,3.6,r);float y=p.y-G,am=.92+.22*K+F*3.;for(int i=0;i<2;i++){float ph=y*2.5-T*(3.4+K*2.)+float(i)*3.1416,x=sin(ph)*am*smoothstep(-.3,.5,y),z=cos(ph),n=fb(vec2(p.x*2.4,y*1.7-T*2.6)+float(i)*5.),q=abs(p.x-x)+(n-.5)*.34,W=(.13+.07*z)*(1.+.5*K+.6*B);float b=smoothstep(W*1.9,0.,q)*smoothstep(-.35,.1,y)*smoothstep(4.6,2.2,y);c+=mix(vec3(1.,.2,.02),vec3(1.,.95,.6),b*b)*b*(.62+.3*z)*(.35+.75*K+.5*B);c+=vec3(1.,.3,.04)*.035/(q+.14)*(.3+.6*K)*smoothstep(4.4,2.,y)*smoothstep(-.4,.1,y);}
float f=fb(vec2(atan(g.y,g.x)*2.2,p.y*2.-T*2.2)),ri=smoothstep(.2,.8,f+.5-abs(d-1.35)*1.5-max(0.,p.y-G-.3)*1.2);c+=mix(vec3(1.,.22,.03),vec3(1.,.85,.4),ri*ri)*ri*(.4+.7*K+.8*B)*smoothstep(G+1.3,G+.2,p.y);
c+=vec3(1.,.6,.2)*(gs(r-F*8.,.3+F*1.2)+gs(r-F*5.,.12+F*.5))*(1.-F)*fo*1.4;w=1.2;`,
/* la réalité se fend comme une vitre */
brisure:`float R2=K*3.1+B*.7+F*7.;vec2 q=p+.05*vec2(n2(p*5.),n2(p*5.+9.));vec3 V=vo(q*1.05+S*.37);float E=V.y-V.x,on=smoothstep(R2,R2-.7,r);k=mix(.46,.9,smoothstep(.2,3.,r))*smoothstep(0.,.1,K+F+B);float vi=step(V.z,K*.62+F)*on*smoothstep(.5,.9,r);
vec2 s=ro(T*.12)*p*3.+V.z*9.,I=floor(s);float st=step(.8,h2(I))*smoothstep(.16,0.,length(fract(s)-.5-(vec2(h2(I+1.),h2(I+2.))-.5)*.5));vec3 ga=hu(fb(p*.9+T*.1)*1.3+V.z*.25+T*.05)*(.16+.75*pow(fb(p*1.6-T*.1),2.));c=mix(c,ga+vec3(1.)*st,vi);k=max(k,vi*.98);
vec3 cr=vec3(smoothstep(.055,0.,abs(E-.012)),smoothstep(.05,0.,E),smoothstep(.055,0.,abs(E-.028)));c+=(cr*.7+vec3(1.)*smoothstep(.02,0.,E))*on*(.55+.5*K+1.2*B);float re=smoothstep(.55,1.,sin((p.x+p.y)*1.7+V.z*30.+T*.7));c+=hu(V.z+T*.1)*re*.22*on*(1.-vi)*K;
c+=vec3(1.)*gs(r-(1.-B)*4.,.1)*B*.8;for(int i=0;i<3;i++){float fi=float(i);c+=hu(fi*.3+T*.1)*gs(r-max(0.,F*9.-fi*.9),.2+F*.6)*(1.-F)*fo*1.3;}w=1.6;`,
/* un œil immense s’ouvre derrière la carte */
oeil:`vec2 q=p-vec2(0.,.12);float bl=1.-smoothstep(.55,1.,B)*.55,op=(.1+1.25*smoothstep(0.,1.,K)+F*3.)*bl,x=q.x/2.35,li=op*(1.-x*x)*(1.+.08*sin(q.x*3.)),in_=smoothstep(.05,-.03,abs(q.y)-li)*step(abs(x),1.);k=mix(.5,.97,smoothstep(.0,.5,K+.3))*smoothstep(-.3,1.3,r+K);
float ve=pow(1.-abs(sin(fb(q*1.1+3.)*11.)),7.);c+=vec3(.42,.03,.3)*ve*(1.-in_)*(.35+.6*K+.6*B)*exp(-abs(abs(q.y)-li)*.55);vec2 lo=vec2(sin(T*.8)*.1,cos(T*.63)*.05)*K;float R1=length(q-lo),A1=atan(q.y-lo.y,q.x-lo.x),Z=1.2+.06*B;
vec3 e=mix(vec3(.62,.5,.62),vec3(.2,.04,.2),smoothstep(.9,2.3,R1))+vec3(.6,.05,.12)*pow(1.-abs(sin(fb(q*2.2)*10.)),9.)*smoothstep(1.1,2.,R1);float fi=fb(vec2(A1*5.,R1*1.6-T*.12))*.6+n2(vec2(A1*22.,R1*3.))*.4;vec3 ir=mix(hu(.05+T*.03+R1*.32),hu(.35+T*.03),fi)*(.45+1.1*fi)*(1.1-.55*smoothstep(.5,1.2,R1));ir+=vec3(1.,.85,.5)*gs(R1-.52,.09)*.8;e=mix(e,ir*1.25,smoothstep(Z,Z-.05,R1));e*=1.-.75*gs(R1-Z,.09);
float pu=length((q-lo)/vec2(mix(.62,.2,K)+B*.16,1.05));e=mix(e,vec3(.015,0.,.03),smoothstep(1.,.92,pu));e*=.45+.55*smoothstep(0.,.5,li-abs(q.y));e+=vec3(1.)*gs(length(q-lo-vec2(-.5,.55)),.12)*.9;c=mix(c,e*(.75+.6*B),in_);k=max(k,in_*.96);c+=hu(T*.08+x*.3)*gs(abs(q.y)-li,.05)*step(abs(x),1.)*(.5+.6*K+B);
for(int i=0;i<4;i++){float fj=float(i);c+=hu(fj*.21+T*.1)*gs(r-max(0.,F*9.-fj*.9),.2+F*.6)*(1.-F)*fo*1.3;}w=1.6;`};
/* ---------- l’habit de lumière de la carte : bord qui brille, fissures, givre, braise, reflets ---------- */
const EN={M:{value:0},K:{value:0},B:{value:0},A:{value:0},T:{value:0},C1:{value:new THREE.Color('#fff')},C2:{value:new THREE.Color('#fff')}};
function habit(){const w=.76,h=1.09,z=1.5,m=new THREE.Mesh(new THREE.PlaneGeometry(2*w*z*1.1,2*h*z),new THREE.ShaderMaterial({uniforms:EN,transparent:true,depthTest:false,depthWrite:false,toneMapped:false,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,side:2,vertexShader:'varying vec2 v;void main(){v=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
fragmentShader:FXC.replace(/void main[\s\S]*$/,'').replace('uniform float T,K,B,F,A,G,S;uniform vec2 R;','uniform float T,K,B,A,M;uniform vec3 C1,C2;')+LUMC+`void main(){vec2 p=v,q=abs(p)-vec2(.76,1.09)+.09;float d=length(max(q,0.))+min(max(q.x,q.y),0.)-.09,in_=smoothstep(.01,-.01,d),a=0.;vec3 c=vec3(0.);
c+=C1*C1*exp(-max(d,0.)*(13.-5.*B))*(1.-in_)*(.14+.24*K+.32*B)*smoothstep(.36,.2,d);c+=mix(C1,vec3(1.),.35)*exp(-d*d/.0007)*(.3+.4*K+.5*B);float sw=p.x*.6+p.y-mod(T*1.6,9.)+3.;c+=vec3(1.)*exp(-sw*sw*18.)*in_*.35;
if(M<.5){c+=C1*in_*(.03+.08*K+.16*B);}
else if(M<1.5){vec3 V=vo(p*2.3+3.);float e=V.y-V.x+.03*(n2(p*20.)-.5),R0=K*1.5+B*.25,o=smoothstep(R0,R0-.5,length(p*vec2(1.2,.85))),l=smoothstep(.1,.0,e)*o;c+=(mix(C1,vec3(1.),smoothstep(.05,0.,e))*l*1.3+C2*o*.3*(1.-l)*(.3+V.z)*(K+B))*in_;c+=C1*exp(-e*7.)*o*in_*.45;}
else if(M<2.5){float ed=min(.76-abs(p.x),1.09-abs(p.y)),n=fb(p*5.),f=smoothstep(.0,.12,K*.62+B*.12-ed*(.55+n));vec3 g=mix(C1,vec3(1.),smoothstep(.35,.8,fb(p*13.)));c+=g*f*in_*.85;a=f*in_*.7;}
else if(M<3.5){float ed=min(.76-abs(p.x),1.09-abs(p.y)),n=fb(p*3.6+vec2(0.,-T*.9)),f=smoothstep(.0,.22,K*.4+B*.12-ed*1.15+n*.5-.26);float li=exp(-pow((f-.45)*5.5,2.));c+=(mix(C1,C2,li)*li*1.15+C1*C1*f*(.2+.45*pow(n,1.5)))*in_;a=f*in_*.72;}
else if(M<4.5){vec3 h=hu(p.x*.35+p.y*.3+fb(p*2.)*.5-T*.35);float g=.5+.5*sin((p.x*1.3+p.y)*7.-T*3.);c+=mix(h,vec3(.8),.25)*in_*pow(g,5.)*(.2+.4*K+.4*B)+h*in_*(.03+.06*K);}
else{float y=(p.y+1.09)/2.18,t=0.;for(int i=0;i<5;i++){float fi=float(i),x=(fi-2.)*.3+.16*sin(y*7.+fi*2.+T*.4);t+=smoothstep(.045,.0,abs(p.x-x))*smoothstep(0.,.12,K*1.15+B*.1-y-.08*fi*.5);}c+=mix(C1,vec3(1.),.35)*min(t,1.2)*in_*1.1;}
gl_FragColor=vec4(min(c,vec3(1.4))*A,a*A);}`}));m.position.z=.03;m.renderOrder=5.5;m.frustumCulled=false;m.visible=false;return m}
/* ---------- petites aides ---------- */
const EZ={sort:x=>1-Math.pow(1-x,3),va:x=>x*x*(3-2*x),el:(x,f=26,d=5)=>Math.sin(x*f)*Math.exp(-x*d),cl:x=>Math.sin(clamp(x,0,1)*3.14159)};
const solC=(x=0)=>H.gb.position.clone().addScaledVector(camU(),-1.09*H.c1-(H.lv||0)).addScaledVector(camR(),x);
const ptC=(p,x,y)=>p.clone().addScaledVector(camR(),x*H.c1).addScaledVector(camU(),y*H.c1),sg=()=>R()<.5?-1:1;
const poudre=(n,c,a=.5)=>VFX.e('fumee',n,solC(),1.5,c,{ann:1,r:.35,pl:.3,fr:3.4,g:-.35,vie:.75,t:[.16,.62],a,add:0,ch:0,sp:1.6});
/* ---------- les scènes ---------- */
const SCN=[
/* ===== communs : vifs et rigolos ===== */
{id:'saut',r:1,fs:'base',T:.98,D:.6,m:0,c:['#fff2c8','#ffd23a'],v:.3,
 pose(q,w,i){const h=Math.abs(Math.sin(w*6.283)),s=i%2?-1:1;q.l=h*.34*(1-w*.35);q.a=Math.sin(w*6.283)*.32*s;q.sy=.86+.2*h;q.sx=1.12-.14*h},cp:[.31,.6],
 coup(i,p,j){poudre(6,['#e8dcc0','#cbb99a']);VFX.e('etoile',4+i*2,solC(),2.6,['#ffe27a','#ffffff','#8adfff'],{d:camU(),cone:.8,g:7,vie:.7,t:[.13,.05],sp:7,ch:.4,add:.3});VFX.onde(solC(),'#fff2c8',.55+i*.12,{sol:1,vie:.35,a:.7})}},
{id:'ressort',r:1,fs:'base',T:.98,D:.6,m:0,c:['#d8f4ff','#5ad0ff'],
 pose(q,w,i){const e=EZ.el(w,23,3.6)*(1+i*.18);q.sy=1+e*.36;q.sx=1-e*.24;q.l=Math.max(0,EZ.el(w-.06,23,3.6))*.22;q.ry=w>.1?EZ.va(clamp((w-.1)/.6,0,1))*6.283*(i===2?1:0):0},cp:[.02,.3],
 coup(i,p,j){if(j)return;VFX.onde(solC(),'#8adfff',.75+i*.15,{sol:1,vie:.45});for(const s of[-1,1])VFX.e('trait',3,ptC(p,s*.9,-.2),2.2,'#ffffff',{d:camR().multiplyScalar(s),cone:.45,vie:.22,t:[.09,.03],st:.7});VFX.e('confetti',7+i*3,ptC(p,0,1.1),2.6,['#ff8a7a','#ffd23a','#5ad0ff','#8ae04a'],{d:camU(),cone:.9,g:4.5,fr:1.2,vie:1,m:2,sp:9,t:[.09,.08],add:0,ch:.2})}},
{id:'toupie',r:1,fs:'base',T:1.02,D:.66,m:0,c:['#fff6e0','#ff9a5a'],
 pose(q,w,i){q.ry=EZ.sort(w)*6.283*(2+i);q.l=.05+EZ.cl(w)*.14;q.a=Math.sin(w*16)*.13*(1-w)},cp:[.03],
 coup(i,p){poudre(5,['#efe4cc','#d8c8a8'],.4);VFX.onde(solC(),'#ffd8a8',.8,{sol:1,vie:.5})},
 file(dt,i,w,p){if(w<.8&&R()<dt*46)VFX.e('trait',1,ptC(p,0,(R()-.5)*1.8),2.4,['#ffffff','#ffd8a8'],{ann:1,r:.62*H.c1+.15,pl:.3,tr:2.4,vie:.24,t:[.06,.02],st:.7,a:.8})}},
/* ===== peu communs : la nature s’en mêle ===== */
{id:'fleur',r:2,fs:'fleur',ob:2,T:1.12,D:.7,m:5,c:['#8aff6a','#ffe27a'],
 pose(q,w,i){q.a=Math.sin(w*6.283)*.3*(1-w*.3);q.sy=1+EZ.cl(w)*.08;q.ry=Math.sin(w*6.283)*.35;q.l=EZ.cl(w)*.06},cp:[.12,.42],
 coup(i,p,j){VFX.e('petale',9+i*4,ptC(p,0,.2),2.3,['#ff8ab8','#ffd0e4','#ffe27a','#ff5a98'],{cone:1,g:1.1,fr:1.7,vie:1.25,m:2,sp:6,t:[.15,.1],add:0,ch:.25});VFX.onde(p,'#a8ff8a',.9+i*.2,{vie:.5,a:.7});VFX.e('lueur',8,solC(),1.4,['#d8ff8a','#8aff6a'],{d:camU(),cone:.7,vie:.8,t:[.1,.03]})},
 file(dt,i,w,p){if(R()<dt*14)VFX.e('lueur',1,solC(),.7,['#e8ff9a','#ffe27a'],{ex:[1.1,.1],d:camU(),cone:.3,vie:1.3,t:[.09,.03]})}},
{id:'bulle',r:2,fs:'bulle',T:1.15,D:.74,m:4,c:['#8af4ff','#ffb0f0'],
 repos(q,s,t){q.l=.2*EZ.va(clamp(s*2,0,1))+Math.sin(t*2.2)*.035;q.a=Math.sin(t*1.4)*.05},
 pose(q,w,i){const e=EZ.el(w,21,3.4);q.ry=Math.sin(w*6.283)*.75;q.a+=e*.24;q.sx=1+e*.1;q.sy=1-e*.1;q.l+=EZ.cl(w)*.1},cp:[.04,.4],
 coup(i,p,j){VFX.e('bulle',6+i*3,p,1.5,['#ffffff','#a8f4ff','#ffd0f4'],{r:.35,g:-1,fr:1.3,vie:1.2,t:[.1,.2],a:.9,add:.5,ch:.8});VFX.onde(p,'#a8f4ff',1.05+i*.12,{vie:.4});if(j)VFX.e('lueur',14,p,3.4,['#ffffff','#8af4ff'],{ann:1,r:.7,g:5,vie:.4,t:[.07,.03],st:.12})},
 file(dt,i,w,p){if(R()<dt*12)VFX.e('bulle',1,solC(),.7,['#ffffff','#a8f4ff'],{ex:[1.2,.1],d:camU(),cone:.25,g:-.7,vie:1.5,t:[.05,.16],a:.8,add:.4})}},
{id:'tornade',r:2,fs:'tornade',T:1.15,D:.78,m:0,c:['#d8ffd8','#8affc8'],
 pose(q,w,i){q.ry=EZ.va(w)*6.283*(1+i);q.l=EZ.cl(w)*(.34+i*.07);q.a=Math.sin(w*11)*.24*(1-w*.5);q.o=Math.sin(w*9.4)*.1},cp:[.06,.74],
 coup(i,p,j){if(j){poudre(7,['#dfeedd','#b8d0b8'],.45);VFX.onde(solC(),'#d8ffd8',.95,{sol:1,vie:.4});return}VFX.e('feuille',9+i*4,solC(),2.6,['#8ae04a','#c8f06a','#ffc04a','#5fb03a'],{ann:1,r:.5,pl:.35,tr:1.6,g:-2.6,fr:.7,vie:1.3,m:2,sp:7,t:[.16,.11],add:0,ch:.3})},
 file(dt,i,w,p){if(R()<dt*34)VFX.e('trait',1,ptC(p,0,(R()-.6)*2),2.6,['#ffffff','#c8ffd8'],{ann:1,r:.6,pl:.32,tr:2.6,g:-1.2,vie:.34,t:[.055,.02],st:.6,a:.6})}},
/* ===== rares : l’eau, la glace, le ciel ===== */
{id:'glace',r:3,fs:'glace',ob:3,T:1.3,D:.82,m:2,c:['#bfeaff','#ffffff'],so:'verre',
 pose(q,w,i){const f=w<.72;q.a=f?Math.sin(w*95)*.035*(1+w*2+i*.5):EZ.el(w-.72,60,14)*.3;q.o=f?Math.sin(w*83)*.012*(1+i):0;q.sx=q.sy=w>.72?1+EZ.cl((w-.72)/.28)*.13:1-.05*w},cp:[.04,.6],
 coup(i,p,j){if(!j){VFX.e('flocon',7+i*3,p,1.5,['#ffffff','#bfeaff'],{r:.7,g:.8,fr:1.5,vie:1.4,sp:2,t:[.14,.1],ch:.6});VFX.e('fumee',5,solC(),.9,'#d8f2ff',{ann:1,r:.5,pl:.3,fr:2,vie:1,t:[.3,.85],a:.3,add:.4,ch:0});return}
  VFX.e('eclat',14+i*7,p,3.6,['#eafaff','#8ad8ff','#5ab8f8','#ffffff'],{cone:1,g:6.5,fr:.6,vie:.85,m:2,sp:9,t:[.17,.09],add:.15,ch:.5});VFX.onde(p,'#8ad8ff',1.35+i*.25,{vie:.5});VFX.flash(p,'#bfeaff',2.6,{vie:.25})}},
{id:'vague',r:3,fs:'vague',T:1.35,D:.88,m:4,c:['#7ae4ff','#ffffff'],so:'eau',
 repos(q,s,t){q.l=.05+Math.sin(t*1.8)*.04;q.a=Math.sin(t*1.8+1)*.06},
 pose(q,w,i){q.l+=EZ.cl(w)*(.34+i*.08);q.a+=Math.sin(w*6.283)*.42*(i%2?-1:1);q.rx=-Math.sin(w*6.283)*.55;q.o=Math.sin(w*6.283)*.14},cp:[.05,.5],
 coup(i,p,j){const g=solC((j?-.35:.35)*(i%2?-1:1));VFX.e('lueur',26+i*8,g,4.6,['#ffffff','#a8ecff','#4ac0f4'],{d:camU(),cone:.55,g:9.5,vie:.8,t:[.085,.05],st:.16,ch:.5,add:.6});VFX.e('lueur',18,g,3,['#ffffff','#7ae4ff'],{ann:1,r:.2,pl:.3,d:null,g:4,vie:.55,t:[.07,.04],st:.14});VFX.onde(g,'#bff4ff',1.3,{sol:1,vie:.7});VFX.onde(g,'#7ae4ff',1.9,{sol:1,vie:.95,at:.12,a:.6});VFX.e('fumee',5,g,1.2,'#e8fbff',{d:camU(),cone:.7,fr:2,vie:.7,t:[.2,.7],a:.35,add:.5,ch:0})}},
{id:'comete',r:3,fs:'comete',T:1.35,D:.86,m:1,c:['#a8c8ff','#7a8aff'],so:'cristal',
 pose(q,w,i,s){const h=w-.24;if(h<0){q.l=w*.35;q.a=w*.2;return}q.o=EZ.el(h,17,5)*.42*s;q.a=EZ.el(h,17,4.4)*.42*s;q.ry=EZ.sort(clamp(h/.6,0,1))*6.283*s;q.l=.08*(1-w)},cp:[.0,.207],
 coup(i,p,j,s){const a=ptC(p,s*4.2,5);if(!j){VFX.trait(a,ptC(p,s*.5,.4),'#8ab4ff',.6,{vie:.36,w2:.05,c2:'#ffffff'});return}VFX.flash(ptC(p,s*.5,.3),'#a8c8ff',3.2,{vie:.32,f:'etincelle',ro:.4});VFX.flash(p,'#6a8aff',3,{vie:.4});VFX.onde(p,'#c8dcff',1.5+i*.3,{vie:.5});VFX.e('etincelle',16+i*8,ptC(p,s*.4,.3),4,['#ffffff','#a8c8ff','#c8a8ff'],{cone:1,g:3,fr:1.6,vie:.9,t:[.24,.05],ch:.8});VFX.e('trait',12,ptC(p,s*.4,.3),6,['#ffffff','#8ab4ff'],{cone:1,fr:3,vie:.35,t:[.06,.02],st:.35})}},
/* ===== épiques : la carte souffre ===== */
{id:'orage',r:4,fs:'orage',ob:4,T:1.5,D:.95,m:1,c:['#c08aff','#7a3aff'],el:3,
 pose(q,w,i){const a=EZ.el(w,48,4.6),b=w>.42?EZ.el(w-.42,60,6):0;q.a=(a+b)*(.24+i*.05);q.o=(a-b)*.09;q.l=.1+EZ.cl(w)*.12;q.sx=1+Math.abs(b)*.1;q.sy=1+Math.abs(a)*.1},cp:[.01,.4],
 coup(i,p,j){const t=ptC(p,0,1.05);for(let n=0;n<1+(j?i:0);n++)VFX.eclair(ptC(p,(R()-.5)*5,6.5),n?ptC(p,(R()-.5)*1.5,.6-R()):t,'#b06aff',{w:.13+.03*i,at:n*.07});VFX.eclair(ptC(p,-.75,-.8),ptC(p,.75,.7),'#d8a8ff',{w:.06,n:7,br:0});VFX.onde(solC(),'#c08aff',1.6+i*.3,{sol:1,vie:.45});VFX.e('trait',16+i*5,t,5.5,['#ffffff','#c08aff','#8a4aff'],{cone:1,g:7,fr:1,vie:.5,t:[.05,.02],st:.22});VFX.e('fumee',6,solC(),1.6,'#3a1a5a',{ann:1,r:.3,pl:.3,fr:2.5,vie:.9,t:[.3,.9],a:.45,add:0,ch:0})},
 file(dt,i,w,p){if(R()<dt*(5+i*5))VFX.eclair(ptC(p,sg()*.76,(R()-.5)*2),ptC(p,sg()*(1.1+R()),(R()-.5)*2.4),'#b06aff',{w:.05,n:4,br:0,re:1,vie:.13})}},
{id:'magma',r:4,fs:'magma',T:1.5,D:.98,m:3,c:['#ff4a10','#ffd24a'],el:0,
 pose(q,w,i){let l=0,a=0;for(const[c,s]of[[.06,1],[.36,-1],[.66,1]]){const h=w-c;if(h>0&&h<.32){l+=EZ.cl(h/.32)*(.24+i*.06);a+=EZ.cl(h/.32)*.26*s}}q.l=l;q.a=a;q.rx=a*.5;q.o=a*.12},cp:[.06,.35,.65],
 coup(i,p,j){const g=solC((j-1)*.3);VFX.e('flamme',12+i*4,g,3.6,['#ff5a14','#ffb02a','#ffe27a'],{ex:[.18,0],d:camU(),cone:.32,g:1.5,fr:.8,vie:.62,ro:0,sp:.6,t:[.42,.1],c2:'#c01a04',add:.8,ch:.8});VFX.e('braise',20+i*8,g,4.8,['#ffd24a','#ff7a1a','#ffffff'],{d:camU(),cone:.6,g:6.5,vie:1,t:[.07,.03],st:.08});VFX.e('eclat',5+i*2,g,4,['#3a1c14','#5a2a18'],{d:camU(),cone:.7,g:10,vie:.8,m:2,sp:9,t:[.17,.13],add:0,ch:0});VFX.onde(g,'#ff7a2a',1.4,{sol:1,vie:.45});VFX.flash(g,'#ff6a1a',2.6,{vie:.3})},
 file(dt,i,w,p){if(R()<dt*(18+i*10))VFX.e('braise',1,solC(),1.2,['#ff9a3a','#ffd24a'],{ex:[1.5,.1],d:camU(),cone:.35,g:-.8,vie:1.4,t:[.06,.02]})}},
{id:'griffe',r:4,fs:'griffe',T:1.55,D:1,m:1,c:['#ff3a8a','#7a0a4a'],el:7,
 pose(q,w,i){let z=0,a=0,r=0;for(const[c,s]of[[.05,1],[.33,-1],[.62,1]]){const h=w-c;if(h>0){const e=EZ.el(h,34,9);z+=Math.max(0,e)*.2;a+=e*.3*s;r+=e*.7}}q.sx=q.sy=1+z*(1+i*.3);q.a=a;q.rx=r*.6;q.l=.06},cp:[.05,.33,.62],
 coup(i,p,j){const s=j%2?-1:1,c=['#ff3a8a','#ff6aa8'];for(const n of[-1,0,1]){const x=n*.34;VFX.trait(ptC(p,x-s*.95,1.25-Math.abs(n)*.15),ptC(p,x+s*.75,-1.25+Math.abs(n)*.15),'#ff2a7a',.44,{f:'griffe',at:n*.03+.03,vie:.55,w2:.05});VFX.trait(ptC(p,x-s*.95,1.25),ptC(p,x+s*.75,-1.25),'#ffffff',.14,{f:'griffe',at:n*.03+.03,vie:.4,w2:.02})}VFX.e('trait',16+i*5,p,5.2,[...c,'#ffffff'],{d:camR().multiplyScalar(s).addScaledVector(camU(),-.8),cone:.7,g:5,fr:1,vie:.45,t:[.055,.02],st:.25});VFX.e('fumee',5,p,1.7,'#2a0420',{r:.4,fr:2.2,vie:.9,t:[.35,1],a:.5,add:0,ch:0});VFX.onde(p,'#ff3a8a',1.3+i*.2,{vie:.35,a:.8})}},
/* ===== légendaires : l’or et le feu ===== */
{id:'soleil',r:5,fs:'soleil',ob:5,T:1.65,D:1.05,m:3,c:['#ffc53a','#fff6c0'],el:8,
 repos(q,s,t){q.l=.26*EZ.va(clamp(s*1.6,0,1))+Math.sin(t*2)*.045},
 pose(q,w,i){q.l+=EZ.cl(w)*.12;q.a=EZ.el(w,30,3.4)*.24;q.ry=EZ.va(w)*6.283*(i===2?2:1);q.sx=q.sy=1+EZ.cl(clamp(w*3,0,1))*.16},cp:[.02,.55],
 coup(i,p,j){for(let n=0;n<12;n++){const a=n*.5236+j*.26,c=Math.cos(a),s=Math.sin(a);VFX.trait(ptC(p,c*1.1,s*1.3),ptC(p,c*(3.4+i*.8),s*(3.6+i*.8)),n%2?'#ffd24a':'#fff6c0',.3,{vie:.5,at:n*.008,w2:.04})}VFX.flash(p,'#ffd24a',5,{vie:.5});for(const n of[0,1])VFX.onde(p,n?'#ff9a2a':'#fff0a8',1.8+n*.8+i*.3,{vie:.7,at:n*.1});VFX.e('losange',12+i*6,p,3.8,['#ffe27a','#ffc53a','#ffffff'],{cone:1,g:4,fr:.9,vie:1.1,m:2,sp:9,t:[.12,.07],ch:.6,add:.5})},
 file(dt,i,w,p){if(R()<dt*26)VFX.e('braise',1,solC(),1.3,['#ffe27a','#ffc53a'],{ex:[1.4,.1],d:camU(),cone:.3,g:-.6,vie:1.5,t:[.07,.02]})}},
{id:'chaine',r:5,fs:'chaine',ob:'chaine',T:1.7,D:1.1,m:1,c:['#ffc53a','#fff0a8'],so:'metal',
 repos(q,s,t){q.l=.24*EZ.va(clamp(s*1.6,0,1))},
 pose(q,w,i){const n=i+1;q.a=(EZ.el(w,26,2.4)*.3+Math.sin(w*70)*.02*(1-w))*(1.25-n*.18);q.o=EZ.el(w-.03,21,2.6)*.22;q.l+=EZ.el(w,17,3)*.12;q.rx=Math.sin(w*19)*.2*(1-w)},cp:[.02,.2,.42,.66],
 coup(i,p,j){if(j<2){const s=j?-1:1,b=ptC(p,s*.76,[.75,-.1,-.85][i]);VFX.flash(b,'#ffe27a',2.2,{vie:.28,f:'etincelle'});VFX.e('trait',16,b,5.4,['#ffffff','#ffd24a','#ff9a2a'],{cone:1,g:9,vie:.5,t:[.05,.02],st:.22});SON.touche('metal',.8,{pos:b});return}VFX.onde(solC(),'#ffc53a',1.9,{sol:1,vie:.5});VFX.e('braise',10,p,3,['#ffd24a','#ffffff'],{cone:1,g:6,vie:.7,t:[.07,.03]});if(j===3)VFX.onde(p,'#fff0a8',1.5+i*.4,{vie:.5})},
 file(dt,i,w,p){if(R()<dt*20)VFX.e('braise',1,solC(),1,['#ffc53a','#fff0a8'],{ex:[1.6,.1],d:camU(),cone:.3,g:-.5,vie:1.5,t:[.06,.02]})}},
{id:'serpent',r:5,fs:'serpent',ob:'serpent',T:1.7,D:1.12,m:3,c:['#ff7a1a','#ffe27a'],el:0,
 repos(q,s,t){q.l=.22*EZ.va(clamp(s*1.6,0,1))+Math.sin(t*2.3)*.04},
 pose(q,w,i){q.ry=Math.sin(w*12.566)*.7;q.a=Math.sin(w*12.566+1)*.26*(1-w*.4);q.l+=EZ.cl(w)*.2;q.o=Math.sin(w*12.566+.6)*.12;q.sx=q.sy=1+.05*Math.sin(w*25)},cp:[.04,.36,.72],
 coup(i,p,j){VFX.e('flamme',16+i*4,p,3.6,['#ff5a14','#ffb02a','#fff0a8'],{ann:1,r:.75,tr:1.4,fr:1.6,g:-2,vie:.62,t:[.4,.1],c2:'#c01a04',ch:.8,add:.85});VFX.onde(j%2?solC():p,'#ff9a2a',1.6+i*.3,{sol:j%2,vie:.5});VFX.e('braise',16+i*6,p,4.4,['#ffd24a','#ff7a1a','#ffffff'],{cone:1,g:3,fr:1,vie:1,t:[.075,.03],st:.06});if(j===2)VFX.flash(p,'#ffb02a',4.4,{vie:.4})}},
/* ===== mythiques : plus rien n’est normal ===== */
{id:'cosmos',r:6,fs:'cosmos',ob:6,T:1.95,D:1.3,m:4,c:['#ffffff','#a88aff'],el:22,
 repos(q,s,t){q.l=.32*EZ.va(clamp(s*1.4,0,1))+Math.sin(t*2)*.05;q.a=Math.sin(t*1.3)*.05},
 pose(q,w,i){const x=clamp((w-.4)/.6,0,1);q.sx=q.sy=w<.4?1-.22*EZ.va(w/.4):1+EZ.el(x,18,4)*.24-.22*(1-Math.min(1,x*9));q.ry=EZ.va(w)*6.283*(1+i)*(i%2?-1:1);q.a+=w<.4?Math.sin(w*160)*.03:EZ.el(x,24,4)*.3;q.l+=.14*EZ.cl(w)},cp:[.01,.5],
 coup(i,p,j){const C=['#ff4a5a','#ffb03a','#ffe45a','#5af08a','#5ad8ff','#8a7aff','#ff7af0'];if(!j){VFX.e('trait',40,p,4.4,C,{ann:1,r:2.7,imp:1,vie:.5,t:[.05,.12],st:.28,ch:.6});VFX.e('etincelle',14,p,3,'#ffffff',{r:2.2,imp:1,vie:.5,t:[.06,.2]});return}VFX.flash(p,'#ffffff',5.2,{vie:.35});for(let n=0;n<3;n++)VFX.onde(p,C[(n*2+i)%7],1.8+n*.8,{vie:.75,at:n*.08});VFX.e('etincelle',30+i*8,p,5,C,{cone:1,fr:1.7,vie:1.3,t:[.32,.05],ch:.8});VFX.e('trait',24,p,8,C,{cone:1,fr:3,vie:.5,t:[.07,.02],st:.3})},
 file(dt,i,w,p){if(R()<dt*30)VFX.e('etincelle',1,p,.9,['#ffffff','#a8d8ff','#ffc8f4'],{ann:1,r:1.5+R(),tr:1.2,vie:1.1,t:[.16,.02]})}},
{id:'brisure',r:6,fs:'brisure',T:1.95,D:1.25,m:4,c:['#ffffff','#7af0ff'],so:'verre',
 repos(q,s,t){q.l=.3*EZ.va(clamp(s*1.4,0,1))},
 /* le temps saute : elle passe d’une pose à l’autre sans transition */
 pose(q,w,i){const A=[[.0,0,0],[.26,-.1,.3],[-.2,.12,-.6],[.1,-.05,.9],[-.32,.04,-.3],[.0,0,0]],n=Math.min(5,Math.floor(w*6)),b=A[(n+i*(n%5?1:0))%6];q.a=b[0]+EZ.el(w*6-n,40,9)*.05;q.o=b[1];q.ry=b[2];q.sx=q.sy=1+(1-(w*6-n))*.07},cp:[.02,.42,.84],
 coup(i,p,j){const C=['#ffffff','#7af0ff','#ff8af0','#ffe27a'];VFX.flash(p,'#ffffff',4,{vie:.16});VFX.e('eclat',20+i*8,p,2.6,C,{r:.8,cone:1,fr:2.6,g:.2,vie:1.7,m:2,sp:2.2,t:[.26,.2],a:.85,add:.45,ch:.6});for(let n=0;n<5;n++){const a=R()*6.283;let q=p.clone();for(let m=0;m<3;m++){const z=q.clone().addScaledVector(camR(),Math.cos(a+(R()-.5)*1.1)*.8).addScaledVector(camU(),Math.sin(a+(R()-.5)*1.1)*.8);VFX.trait(q,z,C[(n+m)%4],.1,{at:m*.02,vie:.45,w2:.02,lg:.1});q=z}}VFX.onde(p,'#7af0ff',2.4,{vie:.4,a:.7})}},
{id:'oeil',r:6,fs:'oeil',T:2,D:1.35,m:1,c:['#ff4ac8','#ffd24a'],el:7,
 repos(q,s,t){q.l=.3*EZ.va(clamp(s*1.4,0,1))+Math.sin(t*1.6)*.04},
 pose(q,w,i){const a=Math.exp(-Math.pow((w-.2)*13,2))+Math.exp(-Math.pow((w-.42)*13,2))+Math.exp(-Math.pow((w-.75)*11,2));q.sx=q.sy=1+a*.17;q.a=Math.sin(w*110)*.045*(.4+a);q.rx=Math.sin(w*9.4)*.35;q.l+=.1*EZ.cl(w)},cp:[.24,.55,1],
 coup(i,p,j){VFX.onde(p,'#ff4ac8',2.2+j*.5,{vie:.6});VFX.onde(p,'#ffd24a',1.6+j*.5,{vie:.6,at:.09,a:.7});VFX.e('trait',34,p,3.6,['#ff4ac8','#ffd24a','#ffffff','#7a4aff'],{ann:1,r:2.8,imp:1,vie:.6,t:[.05,.11],st:.3});VFX.e('fumee',6,p,1.4,'#1c0222',{ann:1,r:1.4,fr:1.6,vie:1.2,t:[.5,1.4],a:.55,add:0,ch:0});if(j===2)VFX.flash(p,'#ff4ac8',4.6,{vie:.4})},
 file(dt,i,w,p){if(R()<dt*30)VFX.e('braise',1,p,1.1,['#ff8ae0','#ffd24a','#a86aff'],{ann:1,r:1.7+R(),imp:1,vie:1.2,t:[.05,.08]})}}];
/* on change à chaque fois : jamais deux fois de suite la même */
let scV={};function sceneT(r){const l=SCN.filter(s=>s.r===r),q=l.filter(s=>s.id!==scV[r]),s=q[Math.floor(R()*q.length)]||l[0];scV[r]=s.id;return s}
/* ---------- les objets en volume ---------- */
const VID=()=>()=>{};
const OBS={
/* des chaînes d’or partent du sol et s’accrochent à la carte */
chaine(g){const G=new THREE.TorusGeometry(.085,.028,6,14);G.scale(1,1.5,1);const n=24,P=[...Array(6)].map((_,j)=>{const m=new THREE.InstancedMesh(G,new THREE.MeshStandardMaterial({color:lcol('#ffc53a'),metalness:.85,roughness:.28,emissive:lcol('#a85a08'),emissiveIntensity:.55}),n);m.frustumCulled=false;const s=j%2?-1:1,h=j>>1;m.a=[s*(2.6+h*.5),-1.6-h*.35+(h===0?.2:0),-.4+h*.5];m.b=[s*.76,[.75,-.1,-.85][h]];m.sg=s;g.add(m);return m}),M=new THREE.Matrix4(),Q=new THREE.Quaternion(),E=new THREE.Euler(),A=V(0,0,0),Bz=V(0,0,0),D=V(0,0,0),Y=V(0,1,0),S1=V(1,1,1);
 return(f,T)=>P.forEach((m,j)=>{m.at=f.n>(j>>1)?Math.min(1,(m.at||0)+f.dt*(j%2?4.6:7)):0;const o=m.at;m.visible=o>.01&&f.f<.35&&f.a>.1;if(!m.visible)return;const c=.752,te=EZ.va(o),B=[m.b[0]*c,m.b[1]*c],sl=(1-te)*1.2+.16*Math.sin(T*9+j)*Math.exp(-(1-f.b)*2)+.12,x0=m.a[0],y0=m.a[1]+f.G*.4,z0=m.a[2];
  for(let i=0;i<n;i++){const u=i/(n-1)*te,w=u;A.set(x0+(B[0]-x0)*w,y0+(B[1]-y0)*w-Math.sin(w*3.14)*sl,z0+(.12-z0)*w);const v=Math.min(1,w+.02);Bz.set(x0+(B[0]-x0)*v,y0+(B[1]-y0)*v-Math.sin(v*3.14)*sl,z0+(.12-z0)*v);D.subVectors(Bz,A).normalize();Q.setFromUnitVectors(Y,D);E.set(0,i%2*1.571+.4,0);Q.multiply(new THREE.Quaternion().setFromEuler(E));if(f.f){A.y-=f.f*f.f*30;A.x+=m.sg*f.f*5}M.compose(A,Q,S1);m.setMatrixAt(i,M)}m.instanceMatrix.needsUpdate=true})},
/* la tête du serpent de feu, et ses anneaux */
serpent(g){const n=30,G=new THREE.OctahedronGeometry(.13),m=new THREE.InstancedMesh(facettes(G,['#fff0a8','#ffb02a','#ff6a14','#ffd24a']),mFX({vertexColors:true}),n);m.frustumCulled=false;g.add(m);const te=new THREE.Group(),c=mFX({color:'#ffd24a'}),d=mFX({color:'#ff6a14'}),add=(G,M,p,r,s)=>{const o=new THREE.Mesh(G,M);o.position.set(...p);o.rotation.set(...r);o.scale.set(...s);te.add(o)},Co=new THREE.ConeGeometry(.1,.42,6),Oc=new THREE.OctahedronGeometry(.2);
 add(Oc,d,[0,0,0],[0,0,0],[1.05,.8,1.5]);add(Oc,c,[0,-.03,.24],[0,0,0],[.7,.5,1.1]);for(const s of[-1,1]){add(Co,c,[s*.13,.17,-.2],[-1.1,0,-s*.35],[.8,1.2,.8]);add(Co,d,[s*.2,.02,-.16],[-1.4,0,-s*1],[.7,1,.7]);add(new THREE.OctahedronGeometry(.045),mFX({color:'#ffffff'}),[s*.12,.08,.16],[0,0,0],[1,.6,1])}g.add(te);const M=new THREE.Matrix4(),Q=new THREE.Quaternion(),P=V(0,0,0),P2=V(0,0,0),S1=V(1,1,1),L=(s,o)=>o.set(Math.cos(s)*(1.02+.08*Math.sin(s*3)),Math.sin(s*.43)*.72+.05,Math.sin(s)*.95);let ph=0;
 return(f,T,K)=>{ph+=f.dt*(2.1+K*2.4+f.b*2.2);const a=f.a*clamp(f.f?1-f.f*2.2:1,0,1);for(let i=0;i<n;i++){const s=ph-i*.13;L(s,P);if(f.f)P.multiplyScalar(1+f.f*3);const z=a*(1.15-i/n*.95)*(.9+.35*f.b);Q.setFromAxisAngle(S1.set(0,1,0),-s);M.compose(P,Q,P2.set(z,z*1.1,z));m.setMatrixAt(i,M)}m.instanceMatrix.needsUpdate=true;L(ph+.17,P);if(f.f)P.multiplyScalar(1+f.f*3);L(ph+.35,P2);te.position.copy(P);te.scale.setScalar(Math.max(.001,a*1.25));te.up.set(0,1,0);te.lookAt(g.localToWorld(P2.clone()));if(R()<f.dt*40&&a>.2)VFX.e('flamme',1,g.localToWorld(P.clone()),.6,['#ff7a1a','#ffd24a'],{g:-1.6,vie:.5,t:[.3,.06],c2:'#c01a04',ch:.7})}}};
/* ---------- le clic final : le bouquet dépend de la rareté ---------- */
function final1(p,r){const c=H.sce.c,L=[RC[r],...c,'#ffffff'];VFX.flash(p,'#ffffff',2.4+r*.7,{vie:.25});VFX.flash(p,RC[r],3+r*.9,{vie:.5,f:'etincelle',ro:.3});for(let n=0;n<Math.min(4,1+(r>>1));n++)VFX.onde(p,n%2?c[0]:RC[r],1.6+r*.25+n*.7,{vie:.6,at:n*.09});VFX.onde(solC(),c[0],1.5+r*.3,{sol:1,vie:.6});
 VFX.e('etoile',8+r*4,p,3.4+r*.3,['#ffe27a','#ffffff',RC[r]],{d:camU().multiplyScalar(.6),cone:1,g:5,fr:.6,vie:1.1,sp:6,t:[.17,.06],ch:.5,add:.3});VFX.e('trait',10+r*7,p,5+r,L,{cone:1,fr:2.4,vie:.5,t:[.07,.02],st:.3});if(r<3)return;
 VFX.e('etincelle',14+r*6,p,3+r*.5,L,{cone:1,fr:1.4,g:1,vie:1.4,t:[.3,.05]});if(r<4)return;const n=8+r*3;for(let i=0;i<n;i++){const a=i/n*6.283+R()*.2,l=2.6+R()*1.8+(r-4)*.7;VFX.trait(ptC(p,Math.cos(a)*.6,Math.sin(a)*.8),ptC(p,Math.cos(a)*l*1.4,Math.sin(a)*l*1.5),i%2?RC[r]:c[0],.34,{vie:.7,at:R()*.12,w2:.03})}
 if(r<5)return;for(let q=0;q<5;q++)VFX.e('confetti',12,ptC(p,(q-2)*.9,3.6),1,['#ffe27a','#ffffff',RC[r],c[1]],{ex:[.8,.3],g:1.6,fr:.8,vie:2.4,m:2,sp:7,t:[.11,.1],add:.2,ch:.3,at:.25+q*.1})}
