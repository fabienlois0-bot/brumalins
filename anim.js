/* ================ chaque espèce a sa façon de bouger ================
   une allure (24 possibles, réglées pour l’espèce) + trois gestes à elle, qu’elle fait de temps en temps */
const ALL=['souffle','sautille','dandine','ondule','flotte','meduse','robot','pantin','papier','flamme','gelee','rodeur','fier','nerveux','lourd','danse','culbuto','plante','fantome','horloge','furtif','dort','joyeux','toupie'];
const ALP={quad:'rodeur fier joyeux souffle lourd',raptor:'nerveux rodeur sautille joyeux',hedge:'dandine furtif sautille gelee',golem:'lourd robot culbuto',dragon:'fier rodeur lourd',ape:'lourd danse dandine joyeux',bird:'sautille nerveux flotte',cerf:'fier souffle nerveux',centaur:'fier lourd danse',croc:'rodeur dandine lourd dort',lapin:'sautille nerveux joyeux',serpent:'ondule rodeur danse',frog:'sautille gelee dort',crab:'furtif danse dandine',abeille:'flotte nerveux',turtle:'dort lourd dandine',chevalier:'robot fier horloge',penguin:'dandine culbuto joyeux',poisson:'flotte ondule',wisp:'flamme fantome toupie',pieuvre:'meduse ondule gelee',sphinx:'fier dort souffle',mage:'flotte fier fantome',manta:'flotte ondule',ptero:'flotte rodeur',mantis:'furtif robot danse',automate:'robot horloge pantin',owl:'dort nerveux flotte',bug:'furtif nerveux',snail:'dort ondule gelee',mimic:'gelee nerveux pantin',ruban:'ondule fantome',oeil:'flotte toupie nerveux',vouivre:'rodeur flotte fier',lung:'ondule flotte',felin:'rodeur fier joyeux',arbre:'plante lourd',ver:'ondule gelee',ombre:'fantome furtif',totem:'culbuto robot',mille:'ondule furtif',scorp:'furtif rodeur',hydre:'ondule rodeur',etoile:'toupie danse',nuage:'flotte gelee fantome',faucheur:'fantome fier',bolide:'nerveux robot',drap:'fantome papier',echasse:'pantin culbuto',cactus:'plante danse',loup:'rodeur fier',boue:'gelee dort',bidon:'culbuto lourd',lune:'dort flotte',horloge:'horloge',heron:'fier nerveux',couteau:'robot furtif',baudruche:'flotte gelee',manette:'danse sautille',ours:'lourd dort dandine',plante:'plante',momie:'pantin',roue:'culbuto toupie',crayon:'sautille papier',parapluie:'toupie flotte',enceinte:'danse',sac:'gelee sautille',bonhomme:'culbuto dandine',cadeau:'gelee sautille',sapin:'plante',piano:'danse robot',tambours:'danse',rockeur:'danse',vinyle:'toupie danse',coeur:'gelee',larme:'gelee dort',rage:'flamme nerveux',effroi:'fantome',cobra:'ondule',meduse:'meduse',kraken:'meduse',livre:'papier',sablier:'horloge culbuto',mariachi:'danse',panda:'danse dort',paresseux:'dort',poupee:'culbuto',valise:'gelee dandine',basket:'sautille',rose:'danse plante',djinn:'fantome fier',phenix:'flamme fier',papillon:'flotte papier'};
/* le type change aussi la façon de bouger */
const ALE={0:'flamme',1:'plante',3:'nerveux',7:'fantome',9:'flotte',15:'danse',16:'pantin',17:'gelee',18:'robot',19:'pantin',20:'dort',25:'papier',26:'fantome',35:'nerveux',37:'gelee',38:'robot',40:'joyeux',43:'horloge',45:'pantin',46:'flotte',47:'fier',49:'culbuto',51:'danse',24:'plante',33:'plante',34:'gelee',4:'ondule',50:'meduse'};
/* gestes : [durée, effet(p de 0 à 1, o la pose, S sinus, a l’allure)] ; e = montée puis descente douce */
const cloche=p=>Math.sin(Math.min(1,Math.max(0,p))*Math.PI),pas3=(p,a,b)=>{const x=Math.min(1,Math.max(0,(p-a)/(b-a)));return x*x*(3-2*x)},TAU=Math.PI*2;
const GESTE={
saut:[.95,(p,o)=>{const c=pas3(p,0,.2)-pas3(p,.2,.3),v=Math.min(1,Math.max(0,(p-.25)/.55)),r=pas3(p,.8,.86)-pas3(p,.86,1);o.y+=Math.sin(v*Math.PI)*.75;o.q*=1-c*.24-r*.2+cloche(v)*.12;o.bx-=c*.25;o.al+=cloche(v)*.9;o.tx+=cloche(v)*.5}],
pirouette:[1.1,(p,o)=>{const c=pas3(p,0,.18)-pas3(p,.18,.28),v=Math.min(1,Math.max(0,(p-.24)/.6));o.y+=Math.sin(v*Math.PI)*.55;o.ry+=pas3(v,0,1)*TAU;o.q*=1-c*.22+cloche(v)*.08;o.al+=cloche(v)*1.2}],
salto:[1.15,(p,o)=>{const c=pas3(p,0,.2)-pas3(p,.2,.3),v=Math.min(1,Math.max(0,(p-.26)/.56)),r=pas3(p,.82,.88)-pas3(p,.88,1);o.y+=Math.sin(v*Math.PI)*1.05;o.fx-=pas3(v,.04,.96)*TAU;o.q*=1-c*.26-r*.22}],
roulade:[1.5,(p,o)=>{const v=pas3(p,.12,.88);o.fz+=Math.sin(v*Math.PI*2)*0+v*TAU*(o.s>0?1:-1);o.x+=Math.sin(v*Math.PI*2)*-.42*(o.s>0?1:-1);o.y+=cloche(v*2%1)*.1;o.hx+=cloche(p)*.4}],
ebroue:[1.2,(p,o,S)=>{const e=cloche(p),w=S(p*62)*e;o.rz+=w*.2;o.hz+=S(p*62-.9)*e*.55;o.ty+=S(p*62-1.8)*e*.8;o.q*=1+S(p*124)*.03*e;o.er+=w*.8;o.ec=1;o.eb=e}],
etire:[2.4,(p,o,S)=>{const e=pas3(p,.05,.35)-pas3(p,.65,.95);o.q*=1+e*.16;o.hx-=e*.55;o.j+=e*.75;o.al+=e*1.3;o.tx-=e*.4;o.lid=Math.max(o.lid,e*.9);o.x+=S(p*20)*.012*e}],
gratte:[1.6,(p,o,S)=>{const e=pas3(p,0,.15)-pas3(p,.85,1),w=S(p*75);o.hz+=e*(.42+w*.07)*o.s;o.hx+=e*.12;o.rz-=e*.1*o.s;o[o.s>0?'aRz':'aLz']+=e*(-1.2+w*.35)*o.s;o.ty+=e*w*.12;o.lid=Math.max(o.lid,e*.5)}],
renifle:[2.2,(p,o,S)=>{const e=pas3(p,0,.2)-pas3(p,.8,1),w=Math.max(0,S(p*40));o.bx+=e*.2;o.hx+=e*(.5+w*.12);o.hy+=S(p*6)*e*.4;o.z+=e*.08;o.q*=1+w*.015*e;o.tx-=e*.25}],
rugit:[1.7,(p,o,S)=>{const c=pas3(p,0,.25)-pas3(p,.25,.36),e=pas3(p,.28,.38)-pas3(p,.82,1);o.q*=1-c*.12+e*.09;o.z-=c*.12-e*.1;o.hx+=c*.35-e*.45;o.j+=e*1.1;o.rz+=S(p*130)*.018*e;o.al+=e*.8;o.gr=e}],
salue:[1.8,(p,o,S)=>{const e=pas3(p,0,.18)-pas3(p,.82,1);o[o.s>0?'aLz':'aRz']+=e*(1.9+S(p*32)*.38)*o.s;o.rz+=e*.09*o.s;o.hz-=e*.2*o.s;o.j+=e*.25;o.q*=1+Math.abs(S(p*16))*.025*e}],
assis:[3.4,(p,o,S)=>{const e=pas3(p,0,.12)-pas3(p,.88,1);o.q*=1-e*.13;o.bx-=e*.16;o.hy+=S(p*9)*.55*e;o.hx+=e*.08;o.ty+=S(p*26)*.35*e}],
tourne:[1.7,(p,o)=>{o.ry+=pas3(p,.05,.95)*TAU*2*o.s;o.rz+=cloche(p)*.2*o.s;o.hy+=cloche(p)*.7*o.s;o.y+=Math.abs(Math.sin(p*25))*.06}],
gonfle:[1.9,(p,o,S)=>{const e=pas3(p,0,.45)-pas3(p,.62,.78),k=p>.72?S((p-.72)*60)*(1-p)*.35:0;o.g*=1+e*.26+k*.3;o.rz+=S(p*90)*.02*e;o.lid=Math.max(o.lid,e*.4);o.er+=e*.4}],
eternue:[1.6,(p,o)=>{const c=pas3(p,0,.45)-pas3(p,.5,.55),e=pas3(p,.5,.56)-pas3(p,.62,1);o.hx-=c*.6;o.j+=c*.45;o.lid=Math.max(o.lid,Math.max(c*.8,e));o.q*=1+c*.08-e*.18;o.hx+=e*.7;o.z-=e*.18;o.y+=cloche((p-.55)*4)*.12;o.ete=p>.52&&p<.6}],
regarde:[2.6,(p,o)=>{const a=pas3(p,0,.12)-pas3(p,.3,.42)-(pas3(p,.42,.54)-pas3(p,.74,.88));o.hy+=a*1.05*o.s;o.ry+=a*.18*o.s;o.hx-=cloche((p-.42)*2)*.12;o.er+=Math.abs(a)*.25}],
tape:[1.6,(p,o)=>{const n=Math.min(2,Math.floor(p*3)),u=p*3-n;if(p<1){o.y+=cloche(u*1.6)*.16;const r=u>.62?cloche((u-.62)*2.6):0;o.q*=1-r*.16;o.rz+=(n%2?-1:1)*cloche(u*1.6)*.13;o.cho=r}}],
dansette:[2.6,(p,o,S)=>{const e=pas3(p,0,.1)-pas3(p,.9,1),w=p*TAU*3;o.x+=S(w)*.17*e;o.rz-=S(w)*.17*e;o.y+=Math.abs(S(w))*.1*e;o.hz+=S(w)*.28*e;o.aLz+=S(w)*.8*e;o.aRz+=S(w)*.8*e;o.ry+=S(w/2)*.4*e;o.ty+=S(w)*.5*e}],
clin:[1.3,(p,o)=>{const e=pas3(p,.1,.3)-pas3(p,.7,.95);o.hz+=e*.35*o.s;o.wk=e*o.s;o.j+=e*.2}],
ecoute:[1.8,(p,o)=>{const e=pas3(p,0,.07)-pas3(p,.85,1);o.er+=e*.55;o.hx-=e*.22;o.hy+=(p<.45?.45:-.45)*o.s*e;o.q*=1+e*.05;o.fig=e}],
vrille:[1.2,(p,o)=>{o.fz+=pas3(p,0,1)*TAU*o.s;o.y+=cloche(p)*.32;o.x+=Math.sin(p*TAU)*.2}],
boucle:[1.7,(p,o)=>{const a=pas3(p,.05,.95)*TAU;o.fx-=a;o.y+=(1-Math.cos(a))*.42;o.z+=Math.sin(a)*.42}],
charge:[1.8,(p,o,S)=>{const c=pas3(p,0,.6)-pas3(p,.62,.68),e=pas3(p,.62,.68)-pas3(p,.75,1);o.x+=S(p*170)*.022*c;o.g*=1-c*.1+e*.14;o.bx+=c*.2;o.al+=e*1.3;o.j+=e*.6;o.ecl=p>.64&&p<.7}],
recul:[1.2,(p,o)=>{const v=pas3(p,0,.3),r=pas3(p,.6,1);o.z-=(v-r)*.35;o.y+=cloche(p*3.2)*.24;o.q*=1+(v-r)*.1;o.er+=(v-r)*.5;o.j+=(v-r)*.35}],
ricane:[1.8,(p,o,S)=>{const e=cloche(p),w=Math.abs(S(p*28));o.q*=1+w*.06*e;o.hx-=e*(.15+w*.1);o.j+=e*(.25+w*.35);o.lid=Math.max(o.lid,e*.72);o.rz+=S(p*14)*.05*e}],
applaudit:[1.5,(p,o,S)=>{const e=cloche(p),w=Math.max(0,S(p*46));o.aLx-=e*1.2;o.aRx-=e*1.2;o.aLz-=w*e*.8;o.aRz+=w*e*.8;o.y+=w*.05*e;o.j+=.3*e}],
glisse:[1.7,(p,o,S)=>{const a=pas3(p,.05,.35),b=pas3(p,.6,.95);o.x+=(a-b)*.4*o.s;o.rz-=(cloche(p*2.8)-cloche((p-.58)*2.6))*.24*o.s;o.ry+=(a-b)*.3*o.s}],
hoche:[1.3,(p,o,S)=>{const e=cloche(p);o.hx+=S(p*24)*.3*e;o.tx+=S(p*24)*.2*e}],
tremble:[1.5,(p,o,S)=>{const e=cloche(p);o.x+=S(p*150)*.025*e;o.q*=1-e*.1;o.er-=e*.5;o.hx+=e*.2;o.lid=Math.max(o.lid,e*.3)}],
mange:[1.7,(p,o,S)=>{const e=pas3(p,0,.14)-pas3(p,.88,1),w=Math.max(0,S(p*TAU*4));o.bx+=e*.26;o.hx+=e*(.5+w*.18);o.j+=e*(.15+w*.6);o.z+=e*.1;o.q*=1+w*.03*e;o.ty+=S(p*40)*.4*e}],
content:[1.2,(p,o,S)=>{const w=p*TAU*2;o.y+=Math.abs(S(w))*.24*(1-p*.4);o.q*=1+Math.cos(w*2)*.06*(1-p);o.hx-=.2*cloche(p);o.ty+=S(p*60)*.7*cloche(p);o.lid=Math.max(o.lid,cloche(p)*.7);o.al+=cloche(p)*.7}],
peur:[1.4,(p,o,S)=>{const e=pas3(p,0,.1)-pas3(p,.8,1);o.q*=1-e*.22;o.x+=S(p*130)*.02*e;o.hx+=e*.3;o.er-=e*.7;o.al-=e*.3}],
/* gestes de caractère */
flexe:[2.4,(p,o,S)=>{const e=pas3(p,0,.1)-pas3(p,.9,1),n=p*4,i=Math.floor(n),u=cloche(n-i);o.bx-=.2*e;o.hx-=.12*e;o.g*=1+u*.07*e;o.aLz+=(i%2?1.9:.9)*e+u*.3;o.aRz-=(i%2?.9:1.9)*e+u*.3;o.aLx-=.5*e;o.aRx-=.5*e;o.rz+=(i%2?-.1:.1)*u*e;o.hy+=(i%2?.55:-.55)*e;o.al+=.8*u*e;o.tx+=.3*e}],
rire:[2.4,(p,o,S)=>{const e=pas3(p,0,.12)-pas3(p,.85,1),w=S(p*62);o.fz+=S(p*TAU*1.5)*.34*e;o.q*=1+Math.abs(w)*.07*e;o.j+=(.45+Math.abs(w)*.35)*e;o.hx-=(.35+w*.08)*e;o.lid=Math.max(o.lid,.85*e);o.aLx-=(.6+w*.4)*e;o.aRx-=(.6-w*.4)*e;o.ty+=w*.4*e}],
evanoui:[3.4,(p,o,S)=>{const r=p<.12?cloche(p/.12)*.12:0,a=pas3(p,.1,.24)-pas3(p,.82,.96);o.fz+=a*1.42*o.s;o.y-=a*.3;o.q*=1+r;o.aLz+=a*1.3;o.aRz-=a*1.3;o.lid=Math.max(o.lid,a);o.j+=a*.5;o.aLx+=S(p*90)*.12*a;o.y+=p>.24&&p<.34?cloche((p-.24)*10)*.12:0}],
tpose:[2.4,(p,o,S)=>{const e=p<.05||p>.95?0:1;o.nat=0;o.aLz+=1.55*e;o.aRz-=1.55*e;o.lid=0;o.y+=.1*e;o.ry+=Math.floor(p*8)*TAU/8*e;o.x+=S(p*400)*.012*e}],
glitch:[1.7,(p,o,S)=>{const T=Math.floor(p*17),h=q=>{const v=Math.sin((T*3.7+q)*127.1)*43758.5;return v-Math.floor(v)},e=p<.04||p>.96?0:1;o.nat=0;o.x+=(h(1)-.5)*.9*e;o.q*=e?h(2)<.25?.4:h(2)>.8?1.7:1:1;o.rz+=e*(h(3)<.2?1.571:h(3)>.86?3.1416:0);o.ry+=e*Math.floor(h(4)*4)*1.571;o.aLz+=h(5)*2*e;o.aRz-=h(6)*2*e;o.j+=h(7)*.8*e;o.y+=e*h(8)*.35}],
bisou:[1.9,(p,o,S)=>{const a=pas3(p,.08,.4),b=pas3(p,.5,.6),e=a-pas3(p,.75,1);o.z+=e*.35;o.bx+=e*.25;o.hx-=e*.2;o.hz+=e*.25*o.s;o.lid=Math.max(o.lid,e*.9);o.j+=(b-pas3(p,.62,.75))*.5;o.q*=1+cloche((p-.45)*4)*.1;o.ty+=S(p*50)*.5*e;o.aLx-=e*1.1;o.aRx-=e*1.1}],
headbang:[2.3,(p,o,S)=>{const e=pas3(p,0,.08)-pas3(p,.9,1),w=S(p*TAU*7);o.hx+=(.2+w*.75)*e;o.bx+=(.1+w*.18)*e;o.y+=Math.max(0,-w)*.08*e;o.j+=.4*e;o.aLx-=(1+w*.3)*e;o.aRx-=(1+w*.3)*e;o.er+=w*.6*e;o.tx+=w*.3*e}],
gigote:[3,(p,o,S)=>{const e=pas3(p,0,.06)-pas3(p,.94,1),w=p*TAU*5,k=Math.floor(p*5)%2?1:-1;o.y+=Math.abs(S(w))*.16*e;o.rz+=S(w)*.2*e;o.x+=S(w*.5)*.22*e;o.q*=1-Math.pow(Math.abs(Math.cos(w)),5)*.16*e;o.aLz+=(1+S(w)*1.1)*e;o.aRz-=(1-S(w)*1.1)*e;o.aLx-=(.4+Math.abs(S(w))*.9)*e;o.aRx-=(.4+Math.abs(Math.cos(w))*.9)*e;o.hz-=S(w)*.35*e;o.hy+=k*.4*e;o.ry+=k*.35*e;o.ty+=S(w*2)*.9*e;o.lid=Math.max(o.lid,.25*e)}],
marche2:[2.8,(p,o,S)=>{const e=pas3(p,0,.08)-pas3(p,.92,1),w=p*TAU*6;o.ry+=1.4*o.s*e;o.x+=(pas3(p,.05,.5)-pas3(p,.5,.95))*-.8*o.s;o.rx-=.16*e;o.aLx+=S(w)*.7*e;o.aRx-=S(w)*.7*e;o.hx-=.1*e;o.hy+=S(w*.5)*.3*e;o.y+=Math.abs(S(w))*.02*e}]};
/* tenues : une pose gardée tant que l’action dure (brouter, courir, creuser, dormir…). o la pose, t l’heure, S sinus, w le dosage, u le modèle */
/* un bras déjà levé se balance moins qu’un bras le long du corps */
const brasK=u=>u.bras?.35+.65*Math.max(0,u.bras[0].bas):1;
/* sans pattes : les longs ondulent, les mous se tirent, les objets bondissent en s’écrasant */
const LONG=/^(serpent|cobra|ver|lung|snail|mille|koi|requin|baleine|hippocampe|poisson|ruban|hydre)$/,MOU=/^(pieuvre|kraken|meduse|boue|wisp|ombre|drap|nuage|manta|gorgone|etoile)$/;
function rampe(o,S,w,u,k){const f=u.pasV||0,pl=u.an?u.an.pl:'';if(u.fl){o.rx+=.14*k*w;o.ty+=S(f)*.4*w;return}if(LONG.test(pl)){o.ry+=S(f)*.2*k*w;o.hy-=S(f+.7)*.3*k*w;o.x+=S(f)*.07*w;o.ty+=S(f-1)*1.1*k*w;o.nk=(o.nk||0)+S(f-.6)*.2*w;o.q*=1+S(f*2)*.03*w;return}
 if(MOU.test(pl)){const h=S(f);o.q*=1+h*.13*k*w;o.y+=Math.max(0,h)*.05*w;o.rx+=S(f+.8)*.12*w;o.nk=(o.nk||0)+S(f+1.2)*.45*k*w;return}
 const h=Math.max(0,S(f)),p=S(f)<0?-S(f):0;o.y+=h*.17*k*w;o.q*=1+(h*.12-p*.17)*k*w;o.rx+=S(f+.5)*.12*w;o.rz+=S(f*.5)*.06*w;o.aLz+=h*.5*w;o.aRz-=h*.5*w;o.hx-=S(f+.4)*.1*w}
const TENUE={
marche(o,t,S,w,u){if(!u.pat)return rampe(o,S,w,u,1);const P=u.pat,f=P?(u.fa||0)*6.283:u.pasV||0,k=u.q?1.5:.75,m=P&&u.pav?0:brasK(u);o.aLx+=S(f)*.75*k*w*m;o.aRx-=S(f)*.75*k*w*m;o.y+=P?0:Math.abs(S(f))*.06*w;o.rz+=S(f)*(P?.03:.055)*w;o.hz-=S(f)*.06*w;o.hx+=(.04+Math.abs(S(f))*.05)*w;o.ty+=S(f*.5)*.5*w},
course(o,t,S,w,u){if(!u.pat)return rampe(o,S,w,u,1.6);const P=u.pat,f=P?(u.fa||0)*6.283:u.pasV||0,k=u.q?2.2:1.1,h=Math.max(0,S(f)),m=P&&u.pav?0:brasK(u);o.aLx+=S(f)*k*w*m;o.aRx+=(P&&!u.q?-S(f):S(f-.9))*k*w*m;o.y+=P?0:h*.2*w;o.bx+=.16*w;o.rx+=(S(f+.6)*.13+(u.q?0:.16))*w;o.hx-=(.1+S(f+.6)*.12)*w;o.q*=1+(h*.09-.05)*w;o.er-=.5*w;o.tx+=(.25+S(f)*.3)*w;o.j+=.12*w},
broute(o,t,S,w,u){const m=Math.max(0,S(t*9));o.bx+=(u.q?.24:.34)*w;o.rx+=(u.q?.1:.24)*w;o.hx+=(.78+m*.13)*w;o.hy+=S(t*.9)*.18*w;o.j+=(.12+m*.5)*w;o.ty+=S(t*2.4)*.55*w;o.er+=S(t*3.1)*.12*w;o.aLx-=.25*w;o.aRx-=.25*w},
mache(o,t,S,w){const m=S(t*10);o.j+=(.12+Math.max(0,m)*.28)*w;o.hy+=S(t*.8)*.4*w;o.hz+=m*.035*w;o.hx-=.05*w;o.lid=Math.max(o.lid,.3*w);o.ty+=S(t*2)*.4*w},
dort(o,t,S,w){o.q*=1-w*(.27-S(t*1.25)*.028);o.g*=1+.05*w;o.hx+=(.5+S(t*1.25)*.05)*w;o.hz+=.18*w;o.bx+=.08*w;o.lid=Math.max(o.lid,w);o.er-=.55*w;o.tx-=.35*w;o.ty+=.8*w;o.al-=.35*w;o.aLx-=.5*w;o.aRx-=.5*w;o.dod=w},
garde(o,t,S,w){o.q*=1-.09*w;o.bx+=.13*w;o.hx+=(.12+S(t*3)*.05)*w;o.x+=S(t*4.2)*.07*w;o.rz+=S(t*4.2)*.05*w;o.er-=.45*w;o.j+=(.16+Math.max(0,S(t*5))*.12)*w;o.ty+=S(t*6)*.35*w;o.al+=.25*w},
pousse(o,t,S,w,u){o.bx+=.24*w;o.rx+=(u.q?.08:.22)*w;o.hx+=.34*w;o.q*=1-.06*w;o.x+=S(t*41)*.018*w;o.aLx-=(.5+S(t*11)*.35)*w;o.aRx-=(.5-S(t*11)*.35)*w;o.er-=.5*w;o.j+=.18*w;o.lid=Math.max(o.lid,.3*w)},
creuse(o,t,S,w,u){const f=t*19;o.bx+=.26*w;o.rx+=(u.q?.1:.24)*w;o.hx+=(.42+S(f*.5)*.08)*w;o.aLx-=(.5+S(f)*(u.q?2:.8))*w;o.aRx-=(.5-S(f)*(u.q?2:.8))*w;o.y+=Math.abs(S(f))*.03*w;o.rz+=S(f)*.05*w;o.ty+=S(t*8)*.6*w},
nage(o,t,S,w){o.y+=S(t*2.1)*.06*w;o.rz+=S(t*1.5)*.08*w;o.rx+=S(t*1.1)*.05*w;o.aLz+=(.5+S(t*4)*.5)*w;o.aRz-=(.5+S(t*4)*.5)*w;o.hx-=.18*w;o.lid=Math.max(o.lid,.35*w);o.ty+=S(t*3)*.6*w},
leche(o,t,S,w){o.hx+=(.12+S(t*7)*.16)*w;o.hz+=S(t*3.5)*.09*w;o.j+=.22*w;o.lid=Math.max(o.lid,.45*w);o.z+=S(t*7)*.02*w;o.ty+=S(t*2)*.4*w},
assis(o,t,S,w){o.q*=1-(.12-S(t*1.9)*.015)*w;o.bx-=.15*w;o.hx+=.06*w;o.ty+=S(t*4)*.45*w},
calin(o,t,S,w){o.q*=1-(.08-Math.abs(S(t*2.6))*.05)*w;o.hx-=.14*w;o.hz+=S(t*1.7)*.22*w;o.lid=Math.max(o.lid,.88*w);o.ty+=S(t*11)*.6*w;o.er+=S(t*3)*.2*w;o.rz+=S(t*1.7)*.06*w},
vole(o,t,S,w){const f=S(t*15);o.al+=(.7+f*1)*w;o.aLz+=(.9+f*.7)*w;o.aRz-=(.9+f*.7)*w;o.rx+=.28*w;o.hx-=.16*w;o.tx+=.35*w;o.y+=f*.02*w},
boude(o,t,S,w){o.q*=1-.13*w;o.hx+=.28*w;o.hy+=.35*w;o.er-=.6*w;o.lid=Math.max(o.lid,.5*w);o.ty+=(S(t*2)>.7?.5:0)*w},
froid(o,t,S,w){o.x+=S(t*47)*.022*w;o.q*=1-.13*w;o.hx+=.25*w;o.er-=.7*w;o.lid=Math.max(o.lid,.25*w)}};
/* gestes possibles selon le corps */
const GEC=['saut','pirouette','ebroue','etire','renifle','rugit','regarde','gonfle','eternue','dansette','hoche','ricane','ecoute','recul','clin','tape','assis','tourne','roulade','salto','glisse','charge','tremble'],GEB=['gratte','salue','applaudit','tape','dansette'],GEV=['vrille','boucle','pirouette','etire','ebroue','regarde','gonfle','charge','ricane','clin','glisse','recul','eternue'],
GEA={lourd:['tape','rugit','etire'],sautille:['saut','salto','eternue'],danse:['dansette','pirouette','ricane'],dort:['etire','assis','hoche'],nerveux:['ecoute','recul','tremble'],rodeur:['renifle','rugit','gratte'],robot:['regarde','charge','salue'],gelee:['gonfle','roulade','saut'],fantome:['vrille','ricane','glisse'],flamme:['charge','gonfle','pirouette'],toupie:['tourne','pirouette','vrille'],papier:['vrille','salto','tremble'],horloge:['hoche','tape','regarde'],plante:['ebroue','etire','salue'],fier:['rugit','salue','clin'],joyeux:['tourne','saut','content'],dandine:['eternue','glisse','roulade'],furtif:['ecoute','recul','glisse'],meduse:['gonfle','boucle','pirouette'],ondule:['tourne','etire','glisse'],flotte:['boucle','vrille','regarde'],culbuto:['roulade','ricane','tourne'],pantin:['salue','applaudit','tremble'],souffle:['etire','renifle','ebroue']};
function allure(k,u){let i=7;for(const c of k)i=Math.imul(i,33)+c.charCodeAt(0)|0;i=Math.abs(i);const r=j=>CR.hs(i%99991,j,77),pl=typeof COD!=='undefined'&&COD[k]?COD[k].split('.')[0]:'',l=(ALP[pl]||(u.fl?'flotte fantome toupie':u.q?'rodeur fier joyeux':'sautille danse culbuto lourd joyeux')).split(' '),e=typeof SP!=='undefined'&&SP[k]?SP[k].el:[],et=e.map(x=>ALE[x]).filter(Boolean);let a=l[Math.floor(r(1)*l.length)];if(et.length&&r(2)<.42)a=et[Math.floor(r(3)*et.length)];if(u.fl&&/lourd|dandine|culbuto|sautille|rodeur/.test(a))a='flotte';
 const b=u.by,P=new Set([...GEA[a],...(u.fl?GEV:[...GEC,...(b.aL&&!u.q?GEB:[])])]),L=[...P].map((g,j)=>[g,r(20+j)+(j<3?-.35:0)]).sort((x,y)=>x[1]-y[1]).map(x=>x[0]).filter(g=>!(u.q&&/^(gratte|salue|applaudit)$/.test(g))&&!(!b.jaw&&g==='rugit')).slice(0,4);if(typeof persoK!=='undefined'&&typeof SP!=='undefined'&&SP[k]){const f=PERSO[persoK(k)].g;if(L[0]!==f)L.unshift(f)}
 return{pl,a,v:.78+r(4)*.5,A:1+r(5)*.7,s:r(6)<.5?1:-1,p:r(7)*9,g:L,w:4.5+r(8)*5,hc:(u.yc||1)}}
{const Z=()=>({x:0,y:0,z:0,rx:0,ry:0,rz:0,fx:0,fz:0,q:1,g:1,bx:0,hx:0,hy:0,hz:0,j:0,al:0,aLx:0,aRx:0,aLz:0,aRz:0,tx:0,ty:0,er:0,lid:0,wk:0,s:1,fig:0});
/* allures : ce qui s’ajoute à la respiration, sans jamais s’arrêter */
const ST={
souffle(o,t,A,S){o.x+=S(t*.7)*.035*A;o.rz+=S(t*.7)*.03*A;o.q*=1+S(t*1.6)*.02*A;o.hy+=S(t*.35)*.2},
sautille(o,t,A,S){const c=t*1.5%2.2,p=c/.62;if(p<1){o.y+=S(p*Math.PI)*.26*A;o.q*=1+S(p*Math.PI)*.08-(p<.12||p>.9?.1:0);o.al+=S(p*Math.PI)*.6;o.ry+=S(Math.floor(t*1.5/2.2)*2.1)*.22}else o.q*=1-Math.exp(-(p-1)*7)*.12;o.ry+=S(Math.floor(t*1.5/2.2)*2.1)*.12},
dandine(o,t,A,S){const w=t*2.6;o.rz+=S(w)*.1*A;o.x+=S(w)*.04*A;o.y+=Math.abs(S(w))*.05*A;o.hz-=S(w)*.12;o.aLz+=S(w)*.25;o.aRz+=S(w)*.25;o.ty+=S(w-.6)*.4},
ondule(o,t,A,S){o.ry+=S(t*1.5)*.22*A;o.x+=S(t*1.5+1.4)*.07*A;o.hy-=S(t*1.5)*.32*A;o.hx+=S(t*3)*.06;o.ty+=S(t*1.5-1)*.6*A;o.q*=1+S(t*3)*.025},
flotte(o,t,A,S){o.x+=S(t*.9)*.13*A;o.y+=S(t*1.8)*.09*A+.05;o.rz-=S(t*.9+.4)*.12*A;o.rx+=S(t*1.8+.6)*.07;o.ty+=S(t*1.1)*.3},
meduse(o,t,A,S){const c=t*1.05%1,p=c<.3?S(c/.3*1.571):Math.cos((c-.3)/.7*1.571);o.q*=1+p*.14*A;o.y+=p*.2*A;o.tx+=p*.5;o.nk=p*.5;o.rz+=S(t*.6)*.07},
robot(o,t,A,S){const n=Math.floor(t*1.25),f=Math.min(1,(t*1.25-n)*7),h=q=>Math.sin(q*12.9898)*43758.5453%1,a=h(n-1),b=h(n),m=a+(b-a)*f;o.hy+=m*.75;o.hz+=(h(n+7)>.4?.12:0)*f;o.ry+=(h(n+3)-h(n+2))*0+m*.12;o.y+=f<1?.03*S(f*3.14):0;o.aLx-=Math.max(0,h(n+11))*.8*f;o.aRx-=Math.max(0,h(n+17))*.8*f;o.nat=.25},
pantin(o,t,A,S){const T=Math.floor(t*9)/9;o.rz+=S(T*1.9)*.1*A;o.hz+=S(T*2.7+1)*.26*A;o.hx+=S(T*3.4)*.12;o.aLz+=(.35+S(T*2.3)*.7)*A;o.aRz-=(.35+S(T*2.3+2.1)*.7)*A;o.y+=Math.abs(S(T*1.9))*.06;o.nat=.4},
papier(o,t,A,S){const T=Math.floor(t*8)/8;o.rz+=S(T*7.3)*.045*A;o.rx+=S(T*5.1)*.05*A;o.ry+=S(T*2.2)*.2*A;o.y+=Math.abs(S(T*2.2))*.08;o.q*=1+S(T*9.7)*.022;o.er+=S(T*11)*.2;o.nat=.4},
flamme(o,t,A,S){const f=S(t*9)*.5+S(t*14.3+1)*.3+S(t*23)*.2;o.q*=1+f*.055*A;o.x+=S(t*5.2)*.018;o.rz+=S(t*3.1)*.05*A;o.hx+=f*.05;o.tx+=f*.3;o.ty+=S(t*7)*.35;o.y+=Math.max(0,f)*.02},
gelee(o,t,A,S){const c=t%2.6,d=Math.exp(-c*1.9);o.q*=1+S(c*13)*d*.17*A+S(t*2)*.02;o.rz+=S(c*9)*d*.09;o.x+=S(c*9)*d*.03},
rodeur(o,t,A,S){o.q*=.95;o.bx+=.06;o.x+=S(t*.55)*.1*A;o.ry+=S(t*.55+1.2)*.22*A;o.hy+=S(t*.8)*.45*A;o.hx+=.12+S(t*.8*2)*.05;o.ty+=S(t*.9)*.6;o.aLx+=S(t*1.1)*.1;o.aRx-=S(t*1.1)*.1},
fier(o,t,A,S){o.q*=1.03+S(t*1.2)*.018;o.bx-=.07;o.hx-=.12;o.hy+=S(t*.45)*.35*A;o.al+=.12+Math.max(0,S(t*.45))*.15;o.tx-=.2;o.ry+=S(t*.3)*.12},
nerveux(o,t,A,S){const n=Math.floor(t*1.9),f=Math.min(1,(t*1.9-n)*9),h=q=>Math.sin(q*78.233)*43758.5453%1,a=h(n-1),m=a+(h(n)-a)*f;o.hy+=m*.85*A;o.hx+=h(n+5)*.14*f;o.x+=S(t*47)*.006;o.q*=1+S(t*6.5)*.018;o.er+=h(n+2)>.3?S(t*30)*.25:0;o.ty+=S(t*9)*.15},
lourd(o,t,A,S){const c=t*.75%1;o.q*=1+S(t*1.35)*.03*A;const s=c<.2?S(c/.2*3.14):0,n=Math.floor(t*.75)%2?1:-1;o.rz+=s*.09*n*A;o.y+=s*.05;if(c>.2&&c<.45)o.q*=1-Math.exp(-(c-.2)*22)*.06;o.hx+=c>.2&&c<.4?.06:0;o.aLx+=S(t*.75*3.14)*.2;o.aRx-=S(t*.75*3.14)*.2},
danse(o,t,A,S){const w=t*Math.PI*1.9;o.y+=Math.abs(S(w))*.09*A;o.q*=1-Math.pow(Math.abs(Math.cos(w)),6)*.07;o.rz+=S(w)*.07*A;o.hz-=S(w)*.16*A;o.hx+=Math.abs(S(w))*.14;o.ry+=S(w/2)*.24*A;o.aLz+=.3+S(w)*.45;o.aRz-=.3-S(w)*.45;o.ty+=S(w)*.45},
culbuto(o,t,A,S){const c=t%4.4,d=Math.exp(-c*.75);o.rz+=S(c*4.6)*d*.3*A;o.rx+=S(c*3.9+1)*d*.1;o.x+=S(c*4.6)*d*.06;o.hz-=S(c*4.6-.5)*d*.15},
plante(o,t,A,S){const v=S(t*.9)*.6+S(t*2.1+1)*.25+S(t*.37)*.4;o.rz+=v*.075*A;o.x+=v*.02;o.hz+=S(t*.9-.6)*.14*A;o.hx+=S(t*1.3)*.05;o.aLz+=S(t*1.1-.4)*.22;o.aRz+=S(t*1.1-.9)*.22;o.nk=S(t*.9-1)*.3},
fantome(o,t,A,S){o.y+=.08+S(t*1.1)*.12*A;o.x+=S(t*.6)*.17*A;o.rz-=S(t*.6+1.1)*.1;o.q*=1+S(t*1.1+1.2)*.06*A;o.ry+=S(t*.42)*.3*A;o.tx+=S(t*1.1-1)*.35;o.nk=S(t*1.3)*.25},
horloge(o,t,A,S){const n=Math.floor(t*1.6),f=Math.min(1,(t*1.6-n)*6),m=(n%2?1:-1)*(f*2-1),k=m+(f>=1?Math.exp(-(t*1.6-n-.16)*9)*S(t*44)*.2:0);o.rz+=k*.085*A;o.hz-=k*.2;o.ty+=k*.6;o.hy+=(Math.floor(n/8)%2?1:-1)*.12;o.nat=.35},
furtif(o,t,A,S){const n=Math.floor(t*.8),f=Math.min(1,(t*.8-n)*3.6),h=q=>Math.sin(q*39.42)*43758.5453%1,a=h(n-1),m=a+(h(n)-a)*(f*f*(3-2*f));o.x+=m*.2*A;o.ry+=(h(n)-a)*(f<1?1-f:0)*.4;o.y+=f<1?Math.abs(S(t*34))*.035:0;o.q*=f<1?.94:.97;o.aLx+=f<1?S(t*34)*.3:0;o.aRx-=f<1?S(t*34)*.3:0},
dort(o,t,A,S){const c=t%6.5;o.q*=1+S(t*1.05)*.035*A;o.hx+=.1+(c<4.6?c*.075:.35*Math.exp(-(c-4.6)*9));o.lid=Math.max(o.lid,c<4.6?.42+c*.11:c<5?0:.36);o.rz+=S(t*.5)*.04;o.nat=.5},
joyeux(o,t,A,S){o.ty+=S(t*9.5)*.55*A;o.rz+=S(t*9.5)*.022;o.y+=Math.max(0,S(t*2.4))*.06*A;o.q*=1+S(t*4.8)*.028;o.er+=S(t*4.8)*.16;o.hz+=S(t*1.2)*.16;o.j+=.1},
toupie(o,t,A,S){const c=t%7;o.ry+=S(t*.9)*.35*A+(c<1.1?(1-Math.pow(1-c/1.1,3))*6.283:0);o.rz+=S(t*2.2)*.06*A;o.rx+=Math.cos(t*2.2)*.06*A;o.y+=c<1.1?S(c/1.1*3.14)*.18:0}};
const S=Math.sin,E1=new THREE.Euler(),Q1=new THREE.Quaternion(),C1=new THREE.Vector3(),C2=new THREE.Vector3(),mx=(a,b,u)=>a+(b-a)*u,vieux=CR.live;
/* ---- la marche : chaque pied se pose, pousse, se lève et repasse devant. Le pas suit la vraie distance parcourue : rien ne glisse ---- */
const cla=(x,a,b)=>x<a?a:x>b?b:x,doux=x=>{x=cla(x,0,1);return x*x*(3-2*x)};
function pattesF(u,g,I,o,dt,t){const P=u.pat,b=u.by;if(u.pav==null){u.pav=P.some(l=>l.ar);u.fa=Math.random();u.vs=u.vf=0;u.wm=0;u.gal=0;u.lh=P.reduce((m,l)=>Math.min(m,l.L),9)}
 /* vitesse réelle, dans ses propres unités */
 const p=g.position,k=g.scale.x||1,ry=g.rotation.y;let dx=p.x-(u.qx??p.x),dz=p.z-(u.qz??p.z),dr=ry-(u.qr??ry);u.qx=p.x;u.qz=p.z;u.qr=ry;dr=Math.atan2(Math.sin(dr),Math.cos(dr));let d=Math.hypot(dx,dz)/k;if(d>.9||u.fige)d=dx=dz=0;const f=(dx*Math.sin(ry)+dz*Math.cos(ry))/k,D=dt>.001?dt:.016;
 u.vs+=(d/D-u.vs)*Math.min(1,D*10);u.vf+=(f/D-u.vf)*Math.min(1,D*10);const L=P[0].L,vr=u.vs/Math.sqrt(L),tour=Math.min(1.6,Math.abs(dr)/D)*.16;
 const w0=doux((u.vs/L+tour*2-.12)/.5);u.wm+=(w0-u.wm)*Math.min(1,D*9);const w=u.wm,run=doux((vr-1.5)/1.6),sens=u.vs>.02?cla(u.vf/u.vs,-1,1):0;u.run=run;
 const be=.64-.24*run,st=L*(.72+.75*run)*(P[0].k?1:.8);u.fa=(u.fa+Math.min(D*3.4,(d+tour*D*L)/(st/be)))%1;
 const fa=u.fa,air=Math.max(0,I.position.y-(u.fl||0)),nb=P[0].n,cr=L*(.05+.07*run)*w,bob=(nb<2?-Math.cos(fa*12.566)*(.028+.05*run):nb<3?Math.sin(fa*6.283*(run>.6?1:2))*(.014+.06*run):0)*L*w;
 u.gal+=((run>.55?1:0)-u.gal)*Math.min(1,D*5);
 if(!u.fl){I.position.y+=bob-cr;if(nb===2&&w>.02)I.rotation.x+=Math.sin(fa*6.283+.6)*.07*u.gal*w}
 for(const l of P){const h=b[l.h];if(!h)continue;
  /* deux pattes : l’une puis l’autre · quatre : pas chassé, trot, galop · six et plus : en zigzag */
  const s=l.s<0?.5:0;let ph=l.n<2?s:l.n===2?(l.i?s:s+.25)*(1-u.gal)+(l.i?s*.24:.5+s*.24)*u.gal:((l.i%2)*.5+s+l.i*.04);ph=(fa+ph)%1;
  let z,y=0,pi=0;if(ph<be){z=st*(.5-ph/be);pi=Math.max(0,(ph/be-.72)/.28)*.55}else{const q=(ph-be)/(1-be);z=st*(-.5+doux(q));y=Math.sin(q*3.1416)*L*(.2+.2*run);pi=q<.4?.55*(1-q/.4):-.28*Math.sin((q-.4)/.6*3.1416)}
  z*=sens;pi*=sens*(l.f?1:0);z*=w;y*=w;pi*=w;
  /* en l’air, les pattes se replient ; un vol les laisse pendre */
  const re=u.fl?0:Math.min(1,air/(L*.8))*(1-w*.6);y+=re*L*.24;z-=re*L*.16*(l.g||1);pi+=re*.4;if(u.fl){y+=L*.1;z-=L*(.14+.05*Math.sin(t*2.2+l.i+l.s))}
  if(l.k){const kn=b[l.k],an=b[l.f],ty=-l.L+(u.fl?0:cr-bob)+y,tz=l.dz+z,dm=l.a+l.b,di=cla(Math.hypot(ty,tz),Math.abs(l.a-l.b)+.01,dm*.999),ft=Math.atan2(tz,-ty),A=Math.acos(cla((l.a*l.a+di*di-l.b*l.b)/(2*l.a*di),-1,1)),f1=ft+l.g*A,f2=Math.atan2(Math.sin(ft)*di-l.a*Math.sin(f1),Math.cos(ft)*di-l.a*Math.cos(f1));
   /* au repos on garde la pose sculptée ; dès qu’il bouge, les angles calculés prennent la main */
   const m=Math.max(w,re,u.fl?1:0),hx=(l.r1-f1)*m,kx=(l.r2-f2)*m-hx;h.rotation.x=hx;kn.rotation.x=kx;an.rotation.x=-(hx+kx)*.92+pi}
  else{h.rotation.x=-Math.atan2(z,l.L)*.9+pi*.4;h.position.y=(l.py??(l.py=h.position.y))+y*.9}
 }}
/* rien ne passe sous le sol : quand il penche, roule ou tombe, tout le corps reste posé dessus */
const M1=new THREE.Matrix4();function solA(u,I){let B=u.bo;if(!B){const m=I.children.find(c=>c.isSkinnedMesh);if(!m)return;const g=m.geometry;if(!g.boundingBox)g.computeBoundingBox();const b=g.boundingBox;B=u.bo={c:b.getCenter(new THREE.Vector3()),h:b.getSize(new THREE.Vector3()).multiplyScalar(.5),m:Math.min(0,b.min.y)}}
 const e=M1.makeRotationFromQuaternion(I.quaternion).elements,s=I.scale,x=e[1]*s.x,y=e[5]*s.y,z=e[9]*s.z,X=Math.abs(x)*B.h.x,Y=Math.abs(y)*B.h.y,Z=Math.abs(z)*B.h.z,l=I.position.y+x*B.c.x+y*B.c.y+z*B.c.z-.7*Math.hypot(X,Y,Z)-.3*(X+Y+Z);if(l<B.m)I.position.y+=B.m-l}
/* fait faire un geste tout de suite ; renvoie sa durée */
CR.geste=(g,n,v=1)=>{const G=GESTE[n];if(!G||!g)return 0;const u=g.userData;u.ge={n,p:0,d:G[0]/v,s:Math.random()<.5?-1:1};return G[0]/v};
CR.live=function(g,t){const u=g.userData;if(u.im)return vieux(g,t);const b=u.by,L=u.an=u.an||allure(u.k,u),dt=Math.min(.1,Math.max(0,t-(u.t0??t)));u.t0=t;if(u.orb)for(const h of u.orb){const v=h.v,q=h.t||h;q.rotation.x+=v[0]*dt;q.rotation.y+=v[1]*dt;q.rotation.z+=v[2]*dt}const T=t*L.v+L.p+u.ph*.35,o=Z(),H=u.ten;let wt=0;if(H)for(const k in H)wt=Math.max(wt,H[k]);const n=(u.repos?.25:1)*(1-.85*wt);ST[L.a](o,T,L.A*n,S);if(H)for(const k in H)if(H[k]>.01)TENUE[k](o,t+L.p,S,H[k],u);
 /* un geste à lui, de temps en temps */
 if(u.ge){const G=u.ge;G.p+=dt/G.d;o.s=G.s;if(G.p>=1)u.ge=null;else GESTE[G.n][1](G.p,o,S,L)}else if(!u.repos&&!u.sage&&!u.maitre){u.gt=(u.gt??1.5+Math.random()*L.w)-dt;if(u.gt<0){u.gt=L.w*(.6+Math.random()*.8);const l=L.g,q=l[Math.min(l.length-1,Math.floor(Math.pow(Math.random(),1.5)*l.length))];CR.geste(g,q)}}
 const a=u.att||0,na=o.nat??1,T0=T,R=(k,x,y,z)=>b[k]&&b[k].rotation.set(x,y,z);
 if(b.h2)b.h2.rotation.set(S(T0*1.3+2)*.1+o.hx*.6,S(T0*.6+2)*.24-o.hy*.5,o.hz*.5);if(b.h3)b.h3.rotation.set(S(T0*1.2+4)*.1+o.hx*.5,S(T0*.5+4)*.24+o.hy*.4,-o.hz*.4);
 if(b.body){b.body.scale.set(1+S(T0*2.1)*.018,1+S(T0*2.1)*.022,1+S(T0*2.1)*.03);b.body.rotation.x=a*.22+o.bx}
 R('head',S(T0*1.1)*.06*na-a*.15+o.hx,S(T0*.55)*.2*(1-a)*na+o.hy,S(T0*.8)*.05*na+o.hz);R('jaw',.04+Math.max(0,S(T0*.9))*.07*na+a*.55+o.j,0,0);
 const m=(u.q?.035:.13)*na;R('aL',S(T0*1.5)*m-a*(u.q?.25:1.1)+o.aLx*(u.q?.4:1),0,(u.q?0:S(T0*1.2)*.05+o.aLz+o.al*.8));R('aR',S(T0*1.5+2)*m-a*(u.q?.25:1.1)+o.aRx*(u.q?.4:1),0,(u.q?0:-S(T0*1.2)*.05+o.aRz-o.al*.8));
 R('tail',S(T0*1.3)*.06+o.tx,S(T0*1.5)*.2*na+o.ty*.7,0);R('t2',S(T0*1.3-.7)*.1+o.tx*.6,S(T0*1.5-.8)*.3*na+o.ty*.8,0);R('t3',S(T0*1.3-1.4)*.1+o.tx*.5,S(T0*1.5-1.6)*.4*na+o.ty*.8,0);
 R('eL',0,0,(S(T0*3.1)>.96?.25:S(T0*.7)*.06)-o.er*.5);R('eR',0,0,(S(T0*2.7)>.96?-.25:-S(T0*.7)*.06)+o.er*.5);
 for(let i=0;i<9;i++)b['n'+i]&&b['n'+i].rotation.set(S(T0*1.6+i*1.3)*.22+(o.nk||0),0,S(T0*1.2+i*2)*.2+o.ty*.15);
 const c=(T0+L.p)%(3.1+L.A),bl=c<.16?S(c/.16*3.14):0;u.lids.forEach((l,i)=>{let k=Math.max(bl,o.lid);if(o.wk&&u.lids.length>1&&(i%2?-1:1)*o.wk>0)k=Math.max(k,Math.abs(o.wk));l.rotation.x=mx(l.userData.o,1.35,Math.min(1,k))});
 const fw=u.flap||(u.k==='zigrelet'?11:3.4);u.wings.forEach(w=>{const q=w.userData.s;w.rotation.z=q*(S(T0*fw)*.38+.1+o.al*.35);w.rotation.y=q*(.35+S(T0*3.4+1)*.2)});
 const I=u.inner,k=Math.max(.3,o.q),hs=1/Math.sqrt(k);I.scale.set(hs*o.g,k*o.g,hs*o.g);const ry=u.sage?0:1;I.rotation.set(o.rx,o.ry*ry,o.rz);I.position.set(o.x*ry,(u.fl?u.fl+S(T0*1.7)*.09:0)+Math.max(u.fl?-.2:0,o.y),o.z);
 /* galipettes : on tourne autour du ventre, pas autour des pieds */
 if(o.fx||o.fz){Q1.setFromEuler(E1.set(o.fx,0,o.fz));I.quaternion.premultiply(Q1);C1.set(0,L.hc*k,0);C2.copy(C1).applyQuaternion(Q1);I.position.x+=C1.x-C2.x;I.position.y+=C1.y-C2.y;I.position.z+=C1.z-C2.z}
 solA(u,I);
 if(u.pat)pattesF(u,g,I,o,dt,t);
 if(u.bras)for(const c of u.bras){const q=b[c.n];if(!q)continue;const x=c.s>0?o.aLx:o.aRx,z=Math.abs(c.s>0?o.aLz:o.aRz),r=u.run||0,m=u.wm||0;if(c.bas>.45)q.rotation.x=-(.1+.05*S(T0*1.3+c.s)+m*(.22+.75*r)*c.bas*c.bas+Math.max(0,-x)*.45+Math.min(1.1,z*.45)+a*.5);else q.rotation.x=-(.06*S(T0*1.6+c.s*2)+Math.max(0,-x)*.25+a*.2)}
 u.po=o;CR.NT.value=t;u.mats.forEach(m=>m.userData.U.uT.value=t)}}
