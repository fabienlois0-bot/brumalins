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
ebroue:[1.2,(p,o,S)=>{const e=cloche(p),w=S(p*62)*e;o.rz+=w*.2;o.hz+=S(p*62-.9)*e*.55;o.ty+=S(p*62-1.8)*e*.8;o.q*=1+S(p*124)*.03*e;o.er+=w*.8;o.ec=1;o.eb=e;o.ebp=p*62}],
etire:[2.4,(p,o,S)=>{const e=pas3(p,.05,.35)-pas3(p,.65,.95);o.q*=1+e*.16;o.hx-=e*.55;o.j+=e*.75;o.al+=e*1.3;o.tx+=e*.35;o.lid=Math.max(o.lid,e*.9);o.x+=S(p*20)*.012*e;o.bw+=e;o.dx-=e*.22;o.po=e*.5}],
gratte:[1.6,(p,o,S)=>{const e=pas3(p,0,.15)-pas3(p,.85,1),w=S(p*75);o.hz+=e*(.42+w*.07)*o.s;o.hx+=e*.12;o.rz-=e*.1*o.s;o[o.s>0?'aRz':'aLz']+=e*(-1.2+w*.35)*o.s;o.ty+=e*w*.12;o.lid=Math.max(o.lid,e*.5)}],
renifle:[2.2,(p,o,S)=>{const e=pas3(p,0,.2)-pas3(p,.8,1),w=Math.max(0,S(p*40));o.sol=Math.max(o.sol,e*.9);o.bx+=e*.2;o.hx+=e*(.5+w*.12);o.hy+=S(p*6)*e*.4;o.z+=e*.08;o.q*=1+w*.015*e;o.tx-=e*.25}],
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
mange:[1.7,(p,o,S)=>{const e=pas3(p,0,.14)-pas3(p,.88,1),w=Math.max(0,S(p*TAU*4));o.sol=Math.max(o.sol,e);o.bx+=e*.26;o.hx+=e*(.5+w*.18);o.j+=e*(.15+w*.6);o.z+=e*.1;o.q*=1+w*.03*e;o.ty+=S(p*40)*.4*e}],
content:[1.2,(p,o,S)=>{const w=p*TAU*2;o.y+=Math.abs(S(w))*.24*(1-p*.4);o.q*=1+Math.cos(w*2)*.06*(1-p);o.hx-=.2*cloche(p);o.ty+=S(p*60)*.7*cloche(p);o.lid=Math.max(o.lid,cloche(p)*.7);o.al+=cloche(p)*.7}],
peur:[1.4,(p,o,S)=>{const e=pas3(p,0,.1)-pas3(p,.8,1);o.q*=1-e*.22;o.x+=S(p*130)*.02*e;o.hx+=e*.3;o.er-=e*.7;o.al-=e*.3}],
/* gestes d’animal : bâiller, tendre une patte, frémir, se lécher, s’étirer vers le ciel */
baille:[2.7,(p,o,S)=>{const e=pas3(p,.06,.42)-pas3(p,.66,.9),r=cloche((p-.86)*7);o.j+=e*1.25;o.hx-=e*.42;o.hz+=e*.1*o.s;o.lid=Math.max(o.lid,e*.95);o.dx-=e*.14;o.q*=1+e*.04;o.er-=e*.5;o.hz+=S(p*95)*.05*r;o.po=e*.4}],
patte:[2.6,(p,o,S)=>{const e=pas3(p,0,.16)-pas3(p,.82,1);o.pl=e*(1+S(p*22)*.12);o.hx-=e*.12;o.hy+=e*.25*o.s;o.er+=e*.35;o.x-=e*.05*o.s;o.dz+=e*.06*o.s;o.ty+=S(p*30)*.12*e}],
fremit:[1.3,(p,o,S)=>{const e=cloche(p);o.eb=e*.55;o.ebp=p*95;o.er-=e*.25;o.lid=Math.max(o.lid,e*.4);o.ty+=S(p*110)*.18*e;o.hz+=S(p*95)*.06*e}],
lèche:[2.8,(p,o,S)=>{const e=pas3(p,0,.18)-pas3(p,.84,1),w=S(p*44);o.pl=e*.95;o.hx+=e*(.6+w*.1);o.hy+=e*.3*o.s;o.dx+=e*.18;o.dy+=e*.16*o.s;o.j+=e*(.16+Math.max(0,w)*.14);o.lid=Math.max(o.lid,e*.6)}],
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
marche(o,t,S,w,u){if(!u.pat)return rampe(o,S,w,u,1);const P=u.pat,f=P?(u.fa||0)*6.283:u.pasV||0,k=u.q?1.5:P?.55:.75,m=P&&u.pav?0:brasK(u);o.aLx+=S(f)*.75*k*w*m;o.aRx-=S(f)*.75*k*w*m;o.y+=P?0:Math.abs(S(f))*.06*w;o.rz+=S(f)*(P?.03:.055)*w;o.hz-=S(f)*.06*w;o.hx+=(.04+Math.abs(S(f))*.05)*w;o.ty+=S(f*.5)*.5*w},
course(o,t,S,w,u){if(!u.pat)return rampe(o,S,w,u,1.6);const P=u.pat,f=P?(u.fa||0)*6.283:u.pasV||0,k=u.q?2.2:P?.8:1.1,h=Math.max(0,S(f)),m=P&&u.pav?0:brasK(u);o.aLx+=S(f)*k*w*m;o.aRx+=(P&&!u.q?-S(f):S(f-.9))*k*w*m;o.y+=P?0:h*.2*w;o.bx+=.16*w;o.rx+=(S(f+.6)*.13+(u.q?0:.16))*w;o.hx-=(.1+S(f+.6)*.12)*w;o.q*=1+(h*.09-.05)*w;o.er-=.5*w;o.tx+=(.18+S(f)*.12)*w;o.j+=.12*w},
broute(o,t,S,w,u){const m=Math.max(0,S(t*9));o.sol=Math.max(o.sol,w);o.bx+=(u.q?.24:.34)*w;o.rx+=(u.q?.1:.24)*w;o.hx+=(.78+m*.13)*w;o.hy+=S(t*.9)*.18*w;o.j+=(.12+m*.5)*w;o.ty+=S(t*2.4)*.55*w;o.er+=S(t*3.1)*.12*w;o.aLx-=.25*w;o.aRx-=.25*w},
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
const GEC=['saut','pirouette','ebroue','etire','baille','fremit','renifle','rugit','regarde','gonfle','eternue','dansette','hoche','ricane','ecoute','recul','clin','tape','assis','tourne','roulade','salto','glisse','charge','tremble'],GEB=['gratte','salue','applaudit','tape','dansette'],GEV=['vrille','boucle','pirouette','etire','ebroue','regarde','gonfle','charge','ricane','clin','glisse','recul','eternue'],
GEA={lourd:['tape','rugit','etire'],sautille:['saut','salto','eternue'],danse:['dansette','pirouette','ricane'],dort:['baille','etire','assis'],nerveux:['ecoute','recul','tremble'],rodeur:['renifle','rugit','gratte'],robot:['regarde','charge','salue'],gelee:['gonfle','roulade','saut'],fantome:['vrille','ricane','glisse'],flamme:['charge','gonfle','pirouette'],toupie:['tourne','pirouette','vrille'],papier:['vrille','salto','tremble'],horloge:['hoche','tape','regarde'],plante:['ebroue','etire','salue'],fier:['rugit','etire','clin'],joyeux:['tourne','saut','content'],dandine:['eternue','glisse','roulade'],furtif:['ecoute','recul','glisse'],meduse:['gonfle','boucle','pirouette'],ondule:['tourne','etire','glisse'],flotte:['boucle','vrille','regarde'],culbuto:['roulade','ricane','tourne'],pantin:['salue','applaudit','tremble'],souffle:['etire','baille','ebroue']};
function allure(k,u){let i=7;for(const c of k)i=Math.imul(i,33)+c.charCodeAt(0)|0;i=Math.abs(i);const r=j=>CR.hs(i%99991,j,77),pl=typeof COD!=='undefined'&&COD[k]?COD[k].split('.')[0]:'',l=(ALP[pl]||(u.fl?'flotte fantome toupie':u.q?'rodeur fier joyeux':'sautille danse culbuto lourd joyeux')).split(' '),e=typeof SP!=='undefined'&&SP[k]?SP[k].el:[],et=e.map(x=>ALE[x]).filter(Boolean);let a=l[Math.floor(r(1)*l.length)];if(et.length&&r(2)<.42)a=et[Math.floor(r(3)*et.length)];if(u.fl&&/lourd|dandine|culbuto|sautille|rodeur/.test(a))a='flotte';
 const b=u.by,P=new Set([...GEA[a],...(u.fl?GEV:[...GEC,...(b.aL&&!u.q?GEB:[])])]),P2=!u.fl&&u.pat&&u.pat[0].n===2?(P.add('patte'),P.add('lèche')):0,L=[...P].map((g,j)=>[g,r(20+j)+(j<3?-.35:0)]).sort((x,y)=>x[1]-y[1]).map(x=>x[0]).filter(g=>!(u.q&&/^(gratte|salue|applaudit)$/.test(g))&&!(!b.jaw&&g==='rugit')).slice(0,4);if(typeof persoK!=='undefined'&&typeof SP!=='undefined'&&SP[k]){const f=PERSO[persoK(k)].g;if(L[0]!==f)L.unshift(f)}
 return{pl,a,v:.78+r(4)*.5,A:1+r(5)*.7,s:r(6)<.5?1:-1,p:r(7)*9,g:L,w:4.5+r(8)*5,hc:(u.yc||1)}}
{const Z=()=>({x:0,y:0,z:0,rx:0,ry:0,rz:0,fx:0,fz:0,q:1,g:1,bx:0,hx:0,hy:0,hz:0,j:0,al:0,aLx:0,aRx:0,aLz:0,aRz:0,tx:0,ty:0,er:0,lid:0,wk:0,s:1,fig:0,dx:0,dy:0,dz:0,pl:0,bw:0,sol:0,dso:0});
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
/* ---- élan : vitesse, virage, coups de frein, mesurés sur la vraie position du monstre ---- */
const cla=(x,a,b)=>x<a?a:x>b?b:x,doux=x=>{x=cla(x,0,1);return x*x*(3-2*x)};
function elanF(u,g,dt){const p=g.position,k=g.scale.x||1,ry=g.rotation.y,D=dt>.001?dt:.016;let dx=(p.x-(u.qx??p.x))/k,dz=(p.z-(u.qz??p.z))/k,dr=ry-(u.qr??ry),dy=(p.y-(u.qy??p.y))/k;u.tp=u.fige||Math.hypot(dx,dz)>.9||u.qk&&Math.abs(k/u.qk-1)>.02;u.qx=p.x;u.qz=p.z;u.qy=p.y;u.qr=ry;u.qk=k;dr=Math.atan2(Math.sin(dr),Math.cos(dr));if(u.tp)dx=dz=dr=dy=0;const s=Math.sin(ry),c=Math.cos(ry),f=dx*s+dz*c,l=dx*c-dz*s,q=Math.min(1,D*10),v0=u.vf||0;
 u.d=Math.hypot(dx,dz);u.vs=(u.vs||0)+(u.d/D-(u.vs||0))*q;u.vf=v0+(f/D-v0)*q;u.vl=(u.vl||0)+(l/D-(u.vl||0))*q;u.tr=(u.tr||0)+(cla(dr/D,-6,6)-(u.tr||0))*Math.min(1,D*7);u.ac=(u.ac||0)+(cla((u.vf-v0)/D,-14,14)-(u.ac||0))*Math.min(1,D*12);u.dr=dr;u.fd=(u.fd||0)+u.d;
 /* tout ce qui pend (poils, plumes, voiles, tentacules) traîne derrière, dépasse, puis revient */
 const T=u.tl=u.tl||[0,0,0,0,0,0],n=dt>.045?3:dt>.022?2:1,h=Math.min(.033,dt/n),w=[-u.vl*.075-u.tr*.03,-dy/D*.05,-u.vf*.06];for(let i=0;i<3;i++){const z=cla(w[i],-.24,.24);for(let j=0;j<n;j++){T[i+3]+=((z-T[i])*95-T[i+3]*7)*h;T[i]+=T[i+3]*h}T[i]=cla(T[i],-.32,.32)}
 /* il se penche au démarrage et pique du nez au freinage */
 const e=u.el=u.el||[0,0],z=cla(-u.ac*.018,-.13,.17);for(let j=0;j<n;j++){e[1]+=((z-e[0])*120-e[1]*13)*h;e[0]+=e[1]*h}}
/* ---- la marche : chaque pied se pose et reste collé au sol pendant que le corps passe au-dessus, puis il se lève et va se poser devant. À l’arrêt, il replace ses pieds un par un ---- */
const M1=new THREE.Matrix4(),MI=new THREE.Matrix4(),QI=new THREE.Quaternion(),VI=new THREE.Vector3();let NF=0;
const mI=b=>{if(b.fn===NF)return b.mi;b.updateMatrix();const q=b.parent;b.mi=b.mi||new THREE.Matrix4();if(q&&q.isBone)b.mi.multiplyMatrices(mI(q),b.matrix);else b.mi.copy(b.matrix);b.fn=NF;return b.mi};
const coude=(l,y,z,dm)=>{const di=cla(Math.hypot(y,z),Math.abs(l.a-l.b)+.01,dm*.999),ft=Math.atan2(z,-y),A=Math.acos(cla((l.a*l.a+di*di-l.b*l.b)/(2*l.a*di),-1,1)),f1=ft+l.g*A;return[f1,Math.atan2(Math.sin(ft)*di-l.a*Math.sin(f1),Math.cos(ft)*di-l.a*Math.cos(f1))]};
function pasF(u,g,I,o,dt){const P=u.pat;if(u.pav==null){u.pav=P.some(l=>l.ar);u.fa=Math.random();u.wm=0;u.gal=0;u.lh=P.map(l=>l.L).sort((a,b)=>a-b)[(P.length-1)>>1];u.pp=P.map(()=>({m:-1,x:0,z:0,sx:0,sz:0,q:0,q0:0,tm:0,fx:0,fz:0,fy:0}))}
 const D=dt>.001?dt:.016,L=Math.min(P[0].L,u.lh*1.3),vr=u.vs/Math.sqrt(L),tour=Math.min(1.6,Math.abs(u.tr))*.16,w0=doux((u.vs/L+tour*2-.12)/.5);u.wm+=(w0-u.wm)*Math.min(1,D*9);const w=u.wm,run=u.run=doux((vr-1.5)/1.6);u.sens=u.vs>.02?cla(u.vf/u.vs,-1,1):0;
 const be=u.be=.64-.24*run,st=u.st=L*(.72+.75*run)*(P[0].k?1:.8);u.fa=(u.fa+Math.min(D*3.4,(u.d+tour*D*L)/(st/be)))%1;u.gal+=((run>.55?1:0)-u.gal)*Math.min(1,D*5);
 const fa=u.fa,nb=P[0].n,F=fa*6.2832;if(u.fl)return;
 u.cr=L*(.05+.06*run)*w;I.position.y+=(nb<2?-Math.cos(F*2)*(.03+.05*run):nb<3?Math.sin(F*(run>.6?1:2))*(.014+.06*run):0)*L*w-u.cr-(u.ab||0);
 /* le poids passe d’une jambe sur l’autre */
 const po=Math.cos(F-be*3.1416)*w*(1-run*.7);if(nb<2){I.position.x+=po*L*.07;I.rotation.z-=po*.035}else if(nb===2){I.position.x+=po*L*.03;if(w>.02)I.rotation.x+=Math.sin(F+.6)*.07*u.gal*w}
 I.rotation.x+=u.el[0]*(nb<2?1:.6);I.rotation.z-=cla(u.tr*u.vs*.02,-.16,.16)}
function pattesF(u,g,I,o,dt,t){const P=u.pat,b=u.by,D=dt>.001?dt:.016,w=u.wm,run=u.run,be=u.be,st=u.st,fa=u.fa,p=g.position,k=g.scale.x||1,s=Math.sin(g.rotation.y),c=Math.cos(g.rotation.y),nb=P[0].n;
 const air=Math.max(0,I.position.y+(u.cr||0)-(u.fl||0)),vol=u.fl||o.fx||o.fz||air>Math.max(u.lh*.14,.05),vs=u.vs,ux=vs>.02?u.vl/vs:0,uz=vs>.02?u.vf/vs:0,marche=w>.22&&vs>.03;
 QI.copy(I.quaternion).conjugate();const Ie=M1.makeRotationFromQuaternion(I.quaternion).elements,ip=vol&&(o.fx||o.fz)?0:-Math.asin(cla(Ie[9],-1,1)),ir=vol&&(o.fx||o.fz)?0:Math.asin(cla(Ie[1],-1,1));let leve=0,ab=0;for(const S of u.pp)if(S.m===1)leve++;
 P.forEach((l,n)=>{const h=b[l.h],S=u.pp[n];if(!h)return;const rx=l.P[0],rz=l.P[2],L=l.L;let lx,lz,y=0,pi=0;
  const wx=(x,z)=>p.x+(x*c+z*s)*k,wz=(x,z)=>p.z+(z*c-x*s)*k;
  if(vol){/* en l’air : les pattes se replient, puis se tendent pour se poser */const re=u.fl?0:Math.min(1,air/(L*.8)),e=Math.min(1,D*12);if(S.m>=0||S.m===-1){S.m=-2}S.fx+=(0-S.fx)*e;S.fz+=((u.fl?-L*(.14+.05*Math.sin(t*2.2+l.i+l.s)):-re*L*.16*(l.g||1))-S.fz)*e;S.fy+=((u.fl?L*.1:re*L*.24)-S.fy)*e;lx=rx+S.fx;lz=rz+S.fz;y=S.fy;pi=re*.4}
  else{/* deux pattes : l’une puis l’autre · quatre : pas, trot, galop · six et plus : en zigzag */
   const a=l.s<0?.5:0;let ph=l.n<2?a:l.n===2?(l.i?a:a+.25)*(1-u.gal)+(l.i?a*.24:.5+a*.24)*u.gal:((l.i%2)*.5+a+l.i*.04);ph=(fa+ph)%1;
   if(S.m<0||u.tp){S.m=0;S.x=wx(rx+(u.tp?0:S.fx),rz+(u.tp?0:S.fz));S.z=wz(rx+(u.tp?0:S.fx),rz+(u.tp?0:S.fz));S.fy=0}
   const loc=(X,Z)=>{const a=(X-p.x)/k,b=(Z-p.z)/k;lx=a*c-b*s;lz=a*s+b*c},part=(tm,q0)=>{S.m=1;S.tm=tm;S.q=0;S.q0=q0;S.sx=S.x;S.sz=S.z;leve++};
   const qp=(ph-be)/(1-be);loc(S.x,S.z);
   if(S.m===0){const e=Math.hypot(lx-rx,lz-rz),li=st*.5+L*.5+.02;if(e>li){lx=rx+(lx-rx)*li/e;lz=rz+(lz-rz)*li/e;S.x=wx(lx,lz);S.z=wz(lx,lz)}if(marche){if(qp>=0&&qp<.6)part(0,qp);else if(e>st*.55+L*.3)part(1,0)}else if(e>L*.13&&(leve<(nb>1?2:1)||e>L*.55))part(1,0)}
   if(S.m===1){if(!S.tm&&!marche){S.tm=1;S.q=cla(qp,0,.9);S.q0=0;}let q,ax,az;if(S.tm){S.q+=D/(.2+.06*L);q=S.q;ax=rx+(u.vl*.12+u.tr*rz*.1);az=rz+(u.vf*.12-u.tr*rx*.1)}else{q=qp<0?1:(qp-S.q0)/(1-S.q0);const m=(st*.5+(1-cla(qp,0,1))*(1-be)/be*st)*w;ax=rx+ux*m;az=rz+uz*m}
    if(q>=1){S.m=0;S.x=wx(S.tm?ax:rx+ux*st*.5*w,S.tm?az:rz+uz*st*.5*w);S.z=wz(S.tm?ax:rx+ux*st*.5*w,S.tm?az:rz+uz*st*.5*w);loc(S.x,S.z)}
    else{const v=doux(q);S.x=S.sx+(wx(ax,az)-S.sx)*v;S.z=S.sz+(wz(ax,az)-S.sz)*v;loc(S.x,S.z);const bo=Math.sin(Math.pow(q,.82)*3.1416);y=bo*L*(S.tm?.13:.17+.2*run);pi=(S.tm?.2:.5*u.sens)*(q<.42?1-q/.42:-.55*Math.sin((q-.42)/.58*3.1416))}}
   else if(marche&&qp<0){const r=ph/be;pi=Math.max(0,(r-.7)/.3)*.5*w*u.sens;y=0}
   if(o.pl&&l.i===0&&l.n>1&&l.s===o.s){y+=o.pl*L*.34;lz+=o.pl*L*.1;pi+=o.pl*.5}
   if(!l.f)pi=0}
  /* la cible, vue depuis la hanche qui bouge avec le bassin */
  const ft=l.ft??(l.ft=l.o&&b[l.o]?Math.max(.03,b[l.o].position.z):.08);let ty=l.P[1]+y;if(pi>0&&!vol&&S.m!==1){ty+=Math.sin(pi)*ft;lz+=(1-Math.cos(pi))*ft}
  VI.set(lx,ty,lz).sub(I.position).applyQuaternion(QI);VI.x/=I.scale.x;VI.y/=I.scale.y;VI.z/=I.scale.z;const pm=mI(h.parent);VI.applyMatrix4(MI.copy(pm).invert());
  if(l.py==null){l.py=h.position.y;l.px=h.position.x;l.pz=h.position.z}const X=VI.x-l.px,Y=Math.min(-.02,VI.y-l.py),Z=VI.z-l.pz,e=pm.elements,pp=Math.asin(cla(-e[9]/Math.hypot(e[8],e[9],e[10]),-1,1)),pr=Math.asin(cla(e[1]/Math.hypot(e[0],e[1],e[2]),-1,1)),z0=l.z0??(l.z0=Math.atan2(l.P[0]-l.H[0],l.H[1]-l.P[1])),dz=cla(Math.atan2(X,-Y)-z0,-.75,.75),yy=Y*Math.cos(dz)-X*Math.sin(dz);h.rotation.order='ZXY';
  if(l.k){const kn=b[l.k],an=b[l.f],dm=l.a+l.b,R=l.f0||(l.f0=coude(l,l.P[1]-l.H[1],l.P[2]-l.H[2],dm)),A=coude(l,yy,Z,dm),m=vol?1:Math.max(w,Math.min(1,air*4/L)),ex=Math.hypot(yy,Z)-dm*.995;if(ex>0&&S.m===0&&!vol)ab=Math.max(ab,ex);
   const hx=(l.r1-R[0])*m+R[0]-A[0],kx=(l.r2-R[1])*m+R[1]-A[1]-hx;h.rotation.set(hx,0,dz);kn.rotation.x=kx;an.rotation.order='ZXY';an.rotation.set((vol&&!u.fl?-(hx+kx)*.6:-(hx+kx)-cla(pp+ip,-.7,.7))+pi,0,vol?0:-cla(dz+pr+ir,-.6,.6));if(l.o&&b[l.o])b[l.o].rotation.x=pi>0?-pi*.95:-pi*.3}
  else{/* petit pied sans genou : il reste à plat et avance d’un bloc */h.rotation.set(pi*.6-cla(pp+ip,-.5,.5),0,-cla(pr+ir,-.4,.4));const ex=cla(X-(l.P[0]-l.H[0]),-L*.9,L*.9),ey=cla(VI.y-l.py-(l.P[1]-l.H[1]),-L*.5,L*.9),ez=cla(Z-(l.P[2]-l.H[2]),-L*1.4,L*1.4);h.position.set(l.px+ex,l.py+ey,l.pz+ez)}});
 u.ab=(u.ab||0)+(Math.min(ab*.9,u.lh*.22)-(u.ab||0))*Math.min(1,D*(ab>(u.ab||0)?14:3))}
/* ---- la queue : chaque vertèbre est un ressort. Le corps tourne, elle reste en arrière, puis elle fouette ---- */
function queueF(u,b,o,F,T0,f1,w,dt,na){const n=F.q.length,A=u.qa=u.qa||F.q.map(()=>[0,0,0,0]),I=u.inner,yw=(u.q0y??o.ry)-o.ry,vy=dt>.001?(o.y-(u.q0h??o.y))/dt:0,dv=cla(vy-(u.q0v||0),-3,3);u.q0y=o.ry;u.q0h=o.y;u.q0v=vy;const dr=cla(u.dr-yw,-.4,.4),h=Math.min(.033,dt/(dt>.045?3:dt>.022?2:1)),N=dt>.045?3:dt>.022?2:1,c=2/n,mxi=1.5/n+.18,gr=b.t3||n>3?1:.75;
 for(let i=0;i<n;i++){const q=A[i],d=F.qd[i],v=(i+1)/n,k=190-120*v,am=8.5-3*v,Y=(S(T0*1.5-i*.75)*.13*na+o.ty*.8)*c*gr+S(f1-i*.7)*.16*c*w*(1+(u.run||0)),X=(S(T0*1.3-i*.65)*.05+o.tx*.8+S(f1*2-i*.8)*.05*w)*c-.1*c*(u.run||0)*w*0;q[1]-=dr*(.55+.6*v)*c*1.1;q[3]-=dv*.5*c;if(u.eb0)q[3]+=0;
  for(let j=0;j<N;j++){q[2]+=((X-q[0])*k-q[2]*am)*h;q[0]+=q[2]*h;const e=((Y-q[1])*k-(q[4]||0)*am)*h;q[4]=(q[4]||0)+e;q[1]+=q[4]*h}q[2]-=dv*.6*c;q[0]=cla(q[0],-mxi,mxi);q[1]=cla(q[1],-mxi,mxi);b[F.q[i]].rotation.set(q[0],-d[2]*q[1],d[1]*q[1])}}
/* ---- serpents, dragons longs, vers : une onde court de la tête à la queue, au rythme du chemin parcouru ---- */
function longF(u,b,o,F,T0,P0){const L=F.L||3,mv=u.ml=(u.ml||0)+(doux(u.vs/.5)-(u.ml||0))*.12,ph=u.fd*(9/L)+T0*(u.fl?1.5:.55),na=F.av.length,nr=F.ar.length,A=(u.fl?.17:.07)+.15*mv,cv=cla(u.tr*.2,-.6,.6),T=u.tl;b.body.rotation.set(0,S(ph-na*.72)*A*(F.lov?.05:.6),0);if(F.lov)b.root.rotation.y=S(ph*.5)*A*.8;
 F.av.forEach((q,i)=>{const d=F.avd[i],j=na-1-i,y=S(ph-j*.72)*A+cv/na+o.dy/na,x=((P0+o.hx*.45+o.dx)/na+S(T0*1.1-i*.6)*.03)*(d[1]>.5||d[2]>0?1:-1);b[q].rotation.set(x,d[2]*y,-d[1]*y)});
 F.ar.forEach((q,i)=>{const d=F.ard[i],j=na+1+i,pl=Math.hypot(d[0],d[2]),y=-S(ph-j*.72)*A*(u.fl?1:F.lov?(i>nr-3?.75:.04):.75)*(1+.4*i/nr)-cv*.5/nr+o.ty*.12;b[q].rotation.set(u.fl?S(T0*1.2-i*.7)*.06-T[1]*.5:0,(u.fl||pl>.6)?y:y*.3,u.fl?T[0]*.4:0)})}
/* les yeux bougent sous les paupières */
function gazeF(u,rv,o,na){const x=cla(rv[1]*.5,-.14,.14),y=cla((u.rc?u.rc[0]:0)*.45-rv[0]*.2+(u.tr||0)*.05,-.26,.26);u.gx=(u.gx||0)+(x-(u.gx||0))*.35;u.gy=(u.gy||0)+(y-(u.gy||0))*.35;for(const l of u.lids){const m=l.parent&&l.parent.children[0];if(m)m.rotation.set(u.gx*na,u.gy*na,0)}}
/* rien ne passe sous le sol : quand il penche, roule ou tombe, tout le corps reste posé dessus */
function solA(u,I){let B=u.bo;if(!B){const m=I.children.find(c=>c.isSkinnedMesh);if(!m)return;const g=m.geometry;if(!g.boundingBox)g.computeBoundingBox();const b=g.boundingBox;B=u.bo={c:b.getCenter(new THREE.Vector3()),h:b.getSize(new THREE.Vector3()).multiplyScalar(.5),m:Math.min(0,b.min.y)}}
 const e=M1.makeRotationFromQuaternion(I.quaternion).elements,s=I.scale,x=e[1]*s.x,y=e[5]*s.y,z=e[9]*s.z,X=Math.abs(x)*B.h.x,Y=Math.abs(y)*B.h.y,Z=Math.abs(z)*B.h.z,l=I.position.y+x*B.c.x+y*B.c.y+z*B.c.z-.7*Math.hypot(X,Y,Z)-.3*(X+Y+Z);if(l<B.m)I.position.y+=(B.m-l)*(u.pat?doux((Math.acos(cla(e[5],-1,1))-.3)/.4):1)}
/* fait faire un geste tout de suite ; renvoie sa durée */
CR.geste=(g,n,v=1)=>{const G=GESTE[n];if(!G||!g)return 0;const u=g.userData;u.ge={n,p:0,d:G[0]/v,s:Math.random()<.5?-1:1};return G[0]/v};
CR.live=function(g,t){const u=g.userData;if(u.im)return vieux(g,t);const b=u.by,L=u.an=u.an||allure(u.k,u),dt=Math.min(.1,Math.max(0,t-(u.t0??t)));u.t0=t;NF++;elanF(u,g,dt);if(u.orb)for(const h of u.orb){const v=h.v,q=h.t||h;q.rotation.x+=v[0]*dt;q.rotation.y+=v[1]*dt;q.rotation.z+=v[2]*dt}const T=t*L.v+L.p+u.ph*.35,o=Z(),H=u.ten;let wt=0;if(H)for(const k in H)wt=Math.max(wt,H[k]);const n=(u.repos?.25:1)*(1-.85*wt);ST[L.a](o,T,L.A*n,S);if(H)for(const k in H)if(H[k]>.01)TENUE[k](o,t+L.p,S,H[k],u);
 /* un geste à lui, de temps en temps */
 if(u.ge){const G=u.ge;G.p+=dt/G.d;o.s=G.s;if(G.p>=1)u.ge=null;else GESTE[G.n][1](G.p,o,S,L)}else if(!u.repos&&!u.sage&&!u.maitre){u.gt=(u.gt??1.5+Math.random()*L.w)-dt;if(u.gt<0){u.gt=L.w*(.6+Math.random()*.8);const l=L.g,q=l[Math.min(l.length-1,Math.floor(Math.pow(Math.random(),1.5)*l.length))];CR.geste(g,q)}}
 const a=u.att||0,na=o.nat??1,T0=T,R=(k,x,y,z)=>b[k]&&b[k].rotation.set(x,y,z);
 if(b.h2)b.h2.rotation.set(S(T0*1.3+2)*.1+o.hx*.6,S(T0*.6+2)*.24-o.hy*.5,o.hz*.5);if(b.h3)b.h3.rotation.set(S(T0*1.2+4)*.1+o.hx*.5,S(T0*.5+4)*.24+o.hy*.4,-o.hz*.4);
 const F=u.fin,w=u.wm||0,run=u.run||0,f1=(u.fa||0)*6.2832,P0=a*.22+o.bx,X0=S(T0*1.1)*.06*na-a*.15+o.hx,cv=cla(u.tr*.13,-.42,.42),Y0=S(T0*.55)*.2*(1-a)*na+o.hy+(F?cv*.7:0),Z0=S(T0*.8)*.05*na+o.hz,re=1+S(T0*2.1+w*f1)*.02*(1+run),el=u.el[0];let hx=X0,hy=Y0,hz=Z0;
 /* le regard part avant la tête */
 if(!u.sage||u.reg){u.rt=(u.rt??1)-dt;if(u.rt<0){u.rt=.7+Math.random()*2.8;u.rc=Math.random()<.4?[0,0]:[(Math.random()-.5)*.9,(Math.random()-.5)*.3]}}const rc=u.rc||[0,0],rv=u.rv=u.rv||[0,0];rv[0]+=(rc[0]-rv[0])*Math.min(1,dt*5);rv[1]+=(rc[1]-rv[1])*Math.min(1,dt*5);if(!wt){hy+=rv[0]*.7*na;hx+=rv[1]*.6*na}
 if(F&&F.or==='S')longF(u,b,o,F,T0,P0);else if(F&&F.do.length){const n=F.do.length,m=F.re.length;
  if(F.or==='H'){/* à quatre pattes : le dos ondule, se plie dans les virages, se tend et se ramasse au galop */
   const G=u.gal||0,on=S(f1+.5)*(.07+.05*run)*w*(1-G),ga=S(f1+1.1)*.2*G*w,ro=S(f1-.6)*.05*w*(1-G);b.body.rotation.set(P0*.5+o.dx*.3-o.bw*.16,on*.3+cv*.2+o.dy*.2,o.dz*.3+ro*.3);
   F.do.forEach((q,i)=>R(q,(P0*.5+ga+o.dx*.7-el*.5)/n-o.bw*.12/n+S(T0*2.1-i)*.008,(-on+cv+o.dy)/n,(-ro+o.dz)/n+(o.eb?S(o.ebp-i*.8-1)*o.eb*.13:0)));F.re.forEach((q,i)=>R(q,(-P0*.25-ga+o.dx*.4)/m+o.bw*.16/m,(on*1.3-cv*.7-o.dy*.6)/m,(ro*1.4-o.dz*.5)/m+(o.eb?S(o.ebp-i*.8-2.6)*o.eb*.13:0)))}
  else{/* debout : bassin et épaules tournent en sens contraire, le buste se penche et respire */
   const tw=S(f1)*(.13+.12*run)*w,ro=Math.cos(f1-(u.be||.6)*3.14)*.055*w;b.body.rotation.set(P0*.35+o.dx*.2,tw*.25+cv*.15+o.dy*.2,o.dz*.25-ro*.3);F.do.forEach((q,i)=>R(q,(P0*.65+o.dx*.8+run*w*.1-el*.4+S(T0*2.1-i*.7)*.012)/n,(-tw*1.3+cv*.8+o.dy*.8)/n+S(T0*.43+i)*.018*na,(ro*1.5+o.dz*.75)/n+S(T0*.7-i*.6)*.014*na+(o.eb?S(o.ebp-i*.9-1)*o.eb*.12:0)));F.re.forEach(q=>R(q,-P0*.2,tw*.8-cv*.3,-ro-o.dz*.2));
   }const c=b[F.do[n-1]];c.scale.set(1+(re-1)*.9,1+(re-1)*.5,1+(re-1)*1.5)}
 else if(b.body){b.body.scale.set(1+S(T0*2.1)*.018,1+S(T0*2.1)*.022,1+S(T0*2.1)*.03);b.body.rotation.set(P0,cv*.25+o.dy*.4,o.dz*.4)}
 /* brouter, flairer : on cherche une fois l’angle qui amène le museau au sol, puis tout l’avant-main y va */
 if(o.sol>.01&&F&&F.bo&&F.or!=='S'){const e=Math.min(1,o.sol),H=F.or==='H',C=(F.cou.find(c=>c.t==='head')||{l:[]}).l,nd=F.do.length,nc=C.length,Z=F.sol||(F.sol=(()=>{const ch=[['body',H?.14:.3],...F.do.map(q=>[q,(H?.3:.5)/nd]),...C.map(q=>[q,(H?.95:.5)/nc]),['head',nc>1?.12:nc?.3:.6]];const R0=[];for(let q=b.head;q&&q.isBone;q=q.parent){const v=u.r0[q.name];R0.unshift([q.name,v[1],v[2]])}const f=s=>{let a=0,Y=0,X=0,py=0,pz=0;R0.forEach(([n,yy,zz],i)=>{const dy=yy-py,dz=zz-pz;Y+=dy*Math.cos(a)-dz*Math.sin(a);X+=dy*Math.sin(a)+dz*Math.cos(a);py=yy;pz=zz;const c=ch.find(x=>x[0]===n);if(c)a+=c[1]*s});const dy=F.bo[0]-py,dz=F.bo[1]-pz;return Y+dy*Math.cos(a)-dz*Math.sin(a)};let s=0;while(s<(H?.98:.7)&&f(s)>.14)s+=.03;return{s,r:Math.max(0,f(s)-.14),ch}})());const k=Z.s*(H?1:.75);
  for(const[q,c]of Z.ch){if(q==='head'){hx=hx*(1-e*.8)+(c*k+S(t*9)*.05)*e}else b[q].rotation.x=b[q].rotation.x*(1-e*.7)+c*k*e}o.dso=H?Z.r*e:0}
 /* le cou partage le mouvement de la tête, qui garde l’équilibre pendant la marche */
 if(F&&F.cou.length)for(const C of F.cou){const n=C.l.length;if(!n)continue;const j=C.t==='head'?0:C.t==='h2'?1.7:3.9,bas=cla(o.hx,0,1),pa=.42+.2*bas,lo=1+Math.min(1,(n-1)*.3)*bas*.55;const so=!j&&F.sol&&o.sol>.01?Math.min(1,o.sol):0;C.l.forEach((q,i)=>{const x1=b[q].rotation.x;R(q,X0*pa*lo/n+S(T0*1.05-i*.7+j)*.022*na-P0*.12*w/n+S(f1*2-i*.6)*.025*w*(1-run),hy*.5/n+S(T0*.62-i*.8+j)*.03*na+(j?S(T0*.6+j)*.1:0),hz*.35/n+S(T0*.71-i*.5+j)*.018*na);if(so)b[q].rotation.x=F.sol.s*(F.or==='H'?.95:.38)/n*so+b[q].rotation.x*(1-so)});if(so){hy*=.55;hz*=.7}else if(!j){hx=X0*(1-pa*.95*(lo>1.2?1.1:1))-S(f1*2)*.02*w;hy*=.55;hz*=.7}}
 R('head',hx,hy,hz);R('jaw',.04+Math.max(0,S(T0*.9))*.07*na+a*.55+o.j,0,0);if(b.h2&&F){b.h2.rotation.y+=rv[0]*.3}
 const m=(u.q?.035:.13)*na;R('aL',S(T0*1.5)*m-a*(u.q?.25:1.1)+o.aLx*(u.q?.4:1),0,(u.q?0:S(T0*1.2)*.05+o.aLz+o.al*.8));R('aR',S(T0*1.5+2)*m-a*(u.q?.25:1.1)+o.aRx*(u.q?.4:1),0,(u.q?0:-S(T0*1.2)*.05+o.aRz-o.al*.8));
 if(u.pav){R('aL',0,0,0);R('aR',0,0,0)}
 if(F&&F.q.length)queueF(u,b,o,F,T0,f1,w,dt,na);R('tail',S(T0*1.3)*.06+o.tx,S(T0*1.5)*.2*na+o.ty*.7,0);if(!F||!F.or){R('t2',S(T0*1.3-.7)*.1+o.tx*.6,S(T0*1.5-.8)*.3*na+o.ty*.8,0);R('t3',S(T0*1.3-1.4)*.1+o.tx*.5,S(T0*1.5-1.6)*.4*na+o.ty*.8,0)}
 R('eL',0,0,(S(T0*3.1)>.96?.25:S(T0*.7)*.06)-o.er*.5);R('eR',0,0,(S(T0*2.7)>.96?-.25:-S(T0*.7)*.06)+o.er*.5);
 for(let i=0;i<13;i++){const q=b['n'+i];if(!q)continue;const K=F&&F.n['n'+i];q.rotation.set((S(T0*1.6+i*1.3)*.22+(o.nk||0))*(K?.45:1),0,(S(T0*1.2+i*2)*.2+o.ty*.15)*(K?.45:1));if(K){const T=u.tl,D=F.nd['n'+i];K.forEach((n,j)=>{const d=D[j],s=.1+.03*j,A=S(T0*1.6+i*1.3-j*.95)*s*na+(o.nk||0)*.45,B=S(T0*1.2+i*2-j*.8)*s*na,x=T[0]*1.5,y=T[1]*1.2,z=T[2]*1.5;b[n].rotation.set(A+d[1]*z-d[2]*y,d[2]*x-d[0]*z,B+d[0]*y-d[1]*x)})}}
 const c=(T0+L.p)%(3.1+L.A),bl=c<.16?S(c/.16*3.14):0;u.lids.forEach((l,i)=>{let k=Math.max(bl,o.lid);if(o.wk&&u.lids.length>1&&(i%2?-1:1)*o.wk>0)k=Math.max(k,Math.abs(o.wk));l.rotation.x=mx(l.userData.o,1.35,Math.min(1,k));if(l.userData.am)l.userData.am.scale.y=Math.max(.07,1-Math.max(0,k))});
 const fw=u.flap||(u.k==='zigrelet'?11:3.4);u.wings.forEach(w=>{const q=w.userData.s;w.rotation.z=q*(S(T0*fw)*.38+.1+o.al*.35);w.rotation.y=q*(.35+S(T0*3.4+1)*.2)});
 const I=u.inner,k=Math.max(.3,o.q),hs=1/Math.sqrt(k);I.scale.set(hs*o.g,k*o.g,hs*o.g);const ry=u.sage?0:1;I.rotation.set(o.rx,o.ry*ry,o.rz);I.position.set(o.x*ry,(u.fl?u.fl+S(T0*1.7)*.09:0)+Math.max(u.fl?-.2:0,o.y),o.z);if(o.bw&&!u.fl)I.rotation.x+=o.bw*.2;if(o.dso&&u.pat){const d=Math.min(o.dso*.75,u.pat[0].L*.42);I.rotation.x+=d*.75-o.rx*.8;I.position.y-=d*.4}if(u.pat)pasF(u,g,I,o,dt);else{I.rotation.x+=el*(u.fl?-1.1:.8)+(u.fl?cla(u.vf*.05,-.12,.2):0);I.rotation.z-=cla(u.tr*(u.fl?.09:.04),-.3,.3)}
 /* galipettes : on tourne autour du ventre, pas autour des pieds */
 if(o.fx||o.fz){Q1.setFromEuler(E1.set(o.fx,0,o.fz));I.quaternion.premultiply(Q1);C1.set(0,L.hc*k,0);C2.copy(C1).applyQuaternion(Q1);I.position.x+=C1.x-C2.x;I.position.y+=C1.y-C2.y;I.position.z+=C1.z-C2.z}
 solA(u,I);
 if(u.pat)pattesF(u,g,I,o,dt,t);gazeF(u,rv,o,na);
 if(u.bras)for(const c of u.bras){const q=b[c.n];if(!q)continue;const x=c.s>0?o.aLx:o.aRx,z=Math.abs(c.s>0?o.aLz:o.aRz),r=u.run||0,m=u.wm||0;if(c.bas>.45)q.rotation.x=-(.1+.05*S(T0*1.3+c.s)+m*(.14+.62*r)*c.bas*c.bas+Math.max(0,-x)*.45+Math.min(1.1,z*.45)+a*.5);else q.rotation.x=-(.06*S(T0*1.6+c.s*2)+Math.max(0,-x)*.25+a*.2);/* le poignet traîne, les doigts se referment */if(c.m){const p=b[c.m];p.rotation.set(-.08+S(T0*1.3+c.s-.9)*.07+S(f1+(c.s>0?-.9:2.24))*.22*w-Math.max(0,-x)*.15+z*.12,0,c.s*(S(T0*1.1+c.s*2)*.05-z*.1));if(c.d)b[c.d].rotation.x=-(.12+.1*S(T0*.9+c.s*1.4)+run*w*.35+(o.po||0))}}
 u.po=o;CR.NT.value=t;const TL=u.tl;u.mats.forEach(m=>{const U=m.userData.U;U.uT.value=t;U.uIn.value.set(TL[0],TL[1],TL[2])})}}
