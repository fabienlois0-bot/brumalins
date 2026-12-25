/* ================ la vie dans les enclos : chaque monstre décide seul de ce qu’il fait ================
   besoins (faim, sommeil, ennui, compagnie) + caractère + relations => il choisit l’action qui lui manque le plus */
const CARA=[['gourmand','Gourmand'],['dormeur','Paresseux'],['joueur','Joueur'],['bagarreur','Bagarreur'],['timide','Timide'],['curieux','Curieux'],['vedette','Vedette']],CERV={},BOL=[1.2,1.05],LIT=[[-1.25,-.1],[-.35,-.55],[.75,-.5],[-1.3,.75],[1.35,.15],[.1,1.3],[-.6,.5]];
const caraM=m=>{let h=7;for(const c of m.id)h=(h*31+c.charCodeAt(0))%99991;return CARA[h%7]};
function cerveau(m){let b=CERV[m.id];if(!b){b=CERV[m.id]={x:(R()-.5)*2,z:R()*1.2-.2,ry:R()*6,act:'explore',t:R()*2,faim:R()*.6,som:R()*.5,ennui:R()*.6,seul:R()*.6,rel:{},toi:0,fache:0,saut:0,h:0,vx:0,vz:0,n:0};b.c=caraM(m)[0]}b.m=m;return b}
const nomV=b=>SP[b.m.k].n,PHR={explore:b=>'se promène',dort:b=>'dort',mange:b=>'mange',joue:b=>b.p?'joue avec '+nomV(b.p):'joue',fuitjeu:b=>b.p?'se fait courser par '+nomV(b.p):'court',parle:b=>b.p?'bavarde avec '+nomV(b.p):'bavarde',bagarre:b=>b.p?'se bat avec '+nomV(b.p):'se bat',spectacle:b=>'fait le show pour les visiteurs',cache:b=>'se cache des visiteurs',pouvoir:b=>'s’entraîne',boude:b=>'boude',calin:b=>'réclame des caresses',charge:b=>'est furieux contre toi',regarde:b=>'regarde la bagarre',peur:b=>'a peur'};
const etatV=m=>{const b=CERV[m.id];return b&&PHR[b.act]?PHR[b.act](b):'se repose'};
/* bulles d’humeur */
const bulT={};function bulle(b,k,d=1.8){b.bu=k;b.bt=d;b.b0=0}
function texBulle(k){if(bulT[k])return bulT[k];const c=document.createElement('canvas');c.width=c.height=96;const x=c.getContext('2d');x.fillStyle='#fff';x.strokeStyle='#0b1a33';x.lineWidth=6;x.lineJoin='round';x.beginPath();x.arc(48,42,34,1.9,1.25+6.283);x.lineTo(48,90);x.closePath();x.stroke();x.fill();x.textAlign='center';x.textBaseline='middle';
 const T=(t,c,s=46)=>{x.fillStyle=c;x.font='900 '+s+'px Nunito,sans-serif';x.fillText(t,48,44)};if(k==='coeur'){x.translate(24,20);x.scale(2,2);x.fillStyle='#ff3a5a';x.fill(new Path2D(DES.coeur))}else if(k==='faim'){x.fillStyle='#f0384a';x.beginPath();x.arc(41,47,13,0,7);x.arc(55,47,13,0,7);x.fill();x.fillStyle='#3a9a3a';x.beginPath();x.ellipse(54,27,9,5,-.6,0,7);x.fill()}else if(k==='colere'){x.strokeStyle='#e8202a';x.lineWidth=7;x.lineCap='round';for(const[a,b2,e,f]of[[28,30,42,36],[68,30,54,36]]){x.beginPath();x.moveTo(a,b2);x.lineTo(e,f);x.stroke()}x.beginPath();x.moveTo(34,58);x.quadraticCurveTo(48,44,62,58);x.stroke()}else if(k==='zzz')T('Zz','#2a62d8',38);else if(k==='jeu')T('♪','#ff8a1a',50);else if(k==='quoi')T('?','#8a34f0');else if(k==='peur')T('!!','#e8202a',44);else if(k==='parle')T('...','#3a4a6a',52);else T('!','#ff8a1a',50);
 const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return bulT[k]=t}
/* ---------- choix de l’action ---------- */
const libreV=b=>!['bagarre','joue','fuitjeu','parle','dort','charge'].includes(b.act),amis=(a,b)=>a.rel[b.m.id]||0,lien=(a,b,v)=>{a.rel[b.m.id]=clamp(amis(a,b)+v,-1,1);b.rel[a.m.id]=clamp(amis(b,a)+v,-1,1)},rival=(a,b)=>faible(SP[a.m.k].el).some(e=>SP[b.m.k].el.includes(e))?.22:0;
const visN=e=>foule?foule.v.filter(v=>v.w&&v.t>0&&v.but&&v.but[0]===e.c[0]&&v.but[1]===e.c[1]):[];
function decide(b,e){const c=b.c,L=e.l.filter(o=>o!==b&&libreV(o)),v=visN(e).length,nu=night()!==!!SP[b.m.k].nuit,al=()=>R()*.28,o=[['explore',.22+al()],['pouvoir',.12+b.ennui*.35+al()]],bag=e.l.some(q=>q.act==='bagarre');for(const k in b.rel)b.rel[k]*=.93;
 b.p=null;o.push(['dort',b.som*1.25+(nu?.45:0)+(c==='dormeur'?.22:0)-.25+al()],['mange',b.faim*1.3+(c==='gourmand'?.25:0)-.12+al()]);
 if(bag)return prend(b,c==='timide'?'peur':'regarde',3);
 if(v){if(c==='timide')o.push(['cache',.75+al()]);else o.push(['spectacle',.2+(c==='vedette'?.6:c==='curieux'?.35:.1)+b.seul*.3+al()])}
 if(zoom>.8&&b.toi>.3)o.push(['calin',.3+b.toi*.4+al()]);
 if(L.length){const p=L.slice().sort((x,y)=>amis(b,y)-amis(b,x)+(R()-.5)*.6)[0],q=L.slice().sort((x,y)=>amis(b,x)-amis(b,y))[0],h=-amis(b,q)*.8+rival(b,q)+(c==='bagarreur'?.38:0)+b.faim*.15-(c==='timide'?.6:0);o.push(['joue',b.ennui*.9+(c==='joueur'?.4:0)+amis(b,p)*.3+al(),p],['parle',b.seul*.95+(c==='curieux'?.15:0)+al(),p],['bagarre',performance.now()<(e.paix||0)?-1:h*.85+al()-.18,q])}
 o.sort((x,y)=>y[1]-x[1]);const[a,,p]=o[0];prend(b,a,0,p,e)}
function prend(b,a,t,p,e){b.act=a;b.n=0;b.ph=0;b.but=null;b.p=p||null;b.t=t||{explore:3+R()*4,dort:9+R()*12,mange:5+R()*2,joue:6+R()*5,parle:4+R()*4,bagarre:9,spectacle:4+R()*3,cache:4+R()*4,pouvoir:2.6,calin:4,boude:9,charge:3.2,regarde:3,peur:3}[a]||3;
 if(p){p.p=b;p.act=a==='joue'?'fuitjeu':a;p.t=b.t;p.n=0;p.but=null;p.ph=0}
 if(a==='dort'){const l=LIT[(e?e.l.indexOf(b):0)%LIT.length];b.but=l.slice()}if(a==='mange'){b.but=[BOL[0]-.55+R()*.15,BOL[1]-.2];bulle(b,'faim')}if(a==='cache'||a==='peur'){b.but=[(R()-.5)*1.6,-.7];bulle(b,'peur')}if(a==='bagarre'){bulle(b,'colere',2.5);bulle(p,'colere',2.5)}if(a==='parle')bulle(b,'parle',2.4);if(a==='joue')bulle(b,'jeu');if(a==='calin')bulle(b,'coeur')}
/* ---------- déplacement ---------- */
function vers(b,X,Z,v,D){const dx=X-b.x,dz=Z-b.z,d=Math.hypot(dx,dz);if(d<.08)return true;const p=Math.min(d,v*D);b.x+=dx/d*p;b.z+=dz/d*p;b.cap=Math.atan2(dx,dz);b.mar=v;return d<.14}
const cadreV=b=>{const z=b.z-.35,d=Math.hypot(b.x,z*1.15);if(d>1.6){b.x*=1.6/d;b.z=.35+z*1.6/d}},hasard2=()=>{const a=R()*6.283,r=Math.sqrt(R())*1.5;return[Math.sin(a)*r,.35+Math.cos(a)*r*.85]},regarde=(b,x,z)=>b.cap=Math.atan2(x-b.x,z-b.z);
const eclat=(e,b,n=6,s=2)=>{if(zoom>.35&&proche(e))burst(V(e.c[0]+b.x,1,e.c[1]+b.z),EL[SP[b.m.k].e].c,n,s,.22)},proche=e=>Math.hypot(e.c[0]-cx,e.c[1]-cz)<9/Math.max(.4,zoom)*.6,ouS=(e,b)=>({pan:clamp((e.c[0]+(b?b.x:0)-cx)/7,-.8,.8),v:clamp((zoom-.45)*.9,.12,.6)}),cri=(e,b,h)=>{if(zoom>.5&&proche(e))SON.voix(b.m.k,h,{...ouS(e,b),st:stage(b.m.l)})},bruit=(e,m,n=1)=>{if(zoom>.5&&proche(e)){const o=ouS(e);SON.touche(m,o.v*n,o)}},visN0=()=>foule?foule.v.reduce((n,v)=>n+(Math.hypot(v.x-cx,v.z-cz)<11/Math.max(.4,zoom)*.7?1:0),0):0;let tCri=3;
/* de temps en temps, un habitant qu’on voit donne de la voix */
function crisF(D){if((tCri-=D)>0)return;tCri=3+R()*5;if(zoom<.5)return;const l=[];for(const e of ENC)if(proche(e))for(const b of e.l)if(!b.dodo)l.push([e,b]);if(l.length){const[e,b]=l[Math.floor(R()*l.length)];cri(e,b,b.act==='bagarre'||b.act==='boude'?'colere':b.act==='joue'||b.act==='fuitjeu'||b.act==='calin'?'content':b.act==='cache'||b.act==='peur'?'peur':'salut')}}

/* ---------- un pas de vie ---------- */
function vit1(b,e,D,t){const c=b.c;b.mar=0;b.att=Math.max(0,(b.att||0)-D*3);b.t-=D;b.n+=D;b.faim=Math.min(1,b.faim+D*.011*(c==='gourmand'?1.6:1));b.som=Math.min(1,b.som+D*.007*(c==='dormeur'?1.7:1));b.ennui=Math.min(1,b.ennui+D*.024);b.seul=Math.min(1,b.seul+D*.017);b.fache=Math.max(0,b.fache-D*.12);
 b.x+=b.vx*D;b.z+=b.vz*D;b.vx*=Math.exp(-D*5);b.vz*=Math.exp(-D*5);const p=b.p,v=.55+(c==='joueur'?.12:0)-(c==='dormeur'?.15:0),fin=()=>decide(b,e);
 if(p&&(!e.l.includes(p)||p.p!==b))return fin();
 switch(b.act){
 case'explore':if(!b.but||vers(b,...b.but,v,D)){if(b.ph>0){b.ph-=D;if(R()<D*.4)b.cap=R()*6.28}else{b.but=hasard2();b.ph=.6+R()*1.6}}if(b.t<0)fin();break;
 case'dort':if(vers(b,...b.but,v*.7,D)){b.dodo=1;b.som=Math.max(0,b.som-D*.075);b.bz=(b.bz||0)-D;if(b.bz<0){b.bz=3.2;bulle(b,'zzz',2.2)}if(b.t<0&&!(night()&&!SP[b.m.k].nuit&&R()<.97)){b.dodo=0;b.saut=1;fin()}}else b.t+=D;break;
 case'mange':if(b.n>12)return fin();if(vers(b,...b.but,v*1.4,D)){regarde(b,...BOL);b.faim=Math.max(0,b.faim-D*.22);b.att=.35+.35*Math.sin(t*9);const o=e.l.find(q=>q!==b&&q.act==='mange'&&Math.hypot(q.x-b.x,q.z-b.z)<.8);if(o&&(b.c==='gourmand'||b.c==='bagarreur')&&R()<D*.25){lien(b,o,-.35);return prend(b,'bagarre',0,o,e)}if(b.faim<.03||b.t<0){bulle(b,'coeur');fin()}}else b.t+=D;break;
 case'joue':if(vers(b,p.x,p.z,1.45,D)||Math.hypot(p.x-b.x,p.z-b.z)<.55){b.saut=1;p.saut=1;b.ennui=p.ennui=Math.max(0,b.ennui-.3);lien(b,p,.09);b.act='fuitjeu';p.act='joue';p.t=b.t;eclat(e,b,3,1.2)}if(b.t<0){b.ennui=p.ennui=.05;bulle(b,'coeur');p.act='explore';p.p=null;p.t=1;fin()}break;
 case'fuitjeu':if(!b.but||vers(b,...b.but,1.3,D)||Math.hypot(p.x-b.x,p.z-b.z)<.8&&R()<D*3){let m=null,md=-1;for(let i=0;i<5;i++){const q=hasard2(),d=Math.hypot(q[0]-p.x,q[1]-p.z);if(d>md){md=d;m=q}}b.but=m}break;
 case'parle':{const d=Math.hypot(p.x-b.x,p.z-b.z);if(d>.95)vers(b,p.x,p.z,v,D);else{regarde(b,p.x,p.z);b.seul=Math.max(0,b.seul-D*.16);b.ph+=D;if(b.ph>1.5){b.ph=-R();b.att=.6;const bon=amis(b,p)+R()*.9-rival(b,p)>.12;lien(b,p,bon?.07:-.08);bulle(b,bon?R()<.4?'coeur':'parle':'quoi');if(!bon&&amis(b,p)<-.25&&(c==='bagarreur'||R()<.3))return prend(b,'bagarre',0,p,e)}}if(b.t<0){p.act='explore';p.p=null;p.t=1;fin()}break}
 case'bagarre':bat(b,e,D,t);break;
 case'spectacle':{if(vers(b,b.bx??(b.bx=(R()-.5)*1.4),1.4,v*1.5,D)||b.n>2.5){const l=visN(e);if(!l.length)return fin();const q=l[Math.floor(t*.4)%l.length];regarde(b,q.x-e.c[0],q.z-e.c[1]);b.ph+=D;if(b.ph>1){b.ph=0;b.saut=1;b.tour=R()<.4?1:0;b.seul=Math.max(0,b.seul-.12);if(R()<.4)eclat(e,b,5,1.6);if(R()<.7)coeur(l[Math.floor(R()*l.length)])}}if(b.t<0){b.bx=null;fin()}break}
 case'pouvoir':b.ph+=D;if(b.ph<.9)b.cap=(b.cap||0)+D*1.2;else if(b.ph<9){b.ph=9;b.att=1;b.saut=.7;b.ennui=Math.max(0,b.ennui-.4);eclat(e,b,12,3.2);bruit(e,SON.el(SP[b.m.k].e),1.3);cri(e,b,'fier')}if(b.t<0)fin();break;
 case'calin':if(vers(b,.2,1.45,v*1.7,D)){b.cap=YAW;b.ph+=D;if(b.ph>.8){b.ph=0;b.saut=.6}}if(b.t<0){b.toi*=.6;fin()}break;
 case'charge':b.cap=YAW;if(vers(b,.3,1.5,3.2,D)){b.ph+=D;if(b.ph>.45){b.ph=0;b.att=1;b.z-=.35;bulle(b,'colere');eclat(e,b,6,2.4);bruit(e,'metal',1.2);cri(e,b,'colere');if(zoom>.8&&proche(e))buzz(25);affole(e,3.2)}}b.cap=YAW;if(b.t<0)prend(b,'boude',9);break;
 case'boude':if(!b.but)b.but=[-1.1+R()*.6,-.55];if(vers(b,...b.but,v,D))b.cap=YAW+3.14;if(b.t<0){b.toi=0;fin()}break;
 case'cache':case'peur':if(vers(b,...b.but,1.7,D)){b.cap=YAW;b.trem=1}if(b.t<0){b.trem=0;fin()}break;
 case'regarde':{const q=e.l.find(o=>o.act==='bagarre');if(!q)return fin();const d=Math.hypot(q.x-b.x,q.z-b.z);if(d<1.15){const X=b.x+(b.x-q.x),Z=b.z+(b.z-q.z);vers(b,X,Z,.9,D)}regarde(b,q.x,q.z);b.ph+=D;if(b.ph>1.1){b.ph=0;b.saut=.5;if(R()<.5)bulle(b,c==='timide'?'peur':'jeu')}if(b.t<0)b.t=1;break}
 default:fin()}}
/* bagarre : on se toise, on charge, on encaisse ; le perdant file, ou le gardien les sépare */
function bat(b,e,D,t){const p=b.p,d=Math.hypot(p.x-b.x,p.z-b.z)||.01;regarde(b,p.x,p.z);if(b.n<1.1){if(d>1.25)vers(b,p.x,p.z,.8,D);b.trem=1;return}b.trem=0;if(b.m.id>p.m.id){b.ph+=D;if(!e.alerte){e.alerte=1;affole(e,5.5);gardien(e)}
  if(b.ph>.95){b.ph=0;const f=force(b.m)*maxhp(b.m),g=force(p.m)*maxhp(p.m),A=R()<f/(f+g)?b:p,B2=A===b?p:b;A.att=1;A.saut=.5;A.x+=(B2.x-A.x)*.45;A.z+=(B2.z-A.z)*.45;const k=3.4/d;B2.vx=(B2.x-A.x)*k;B2.vz=(B2.z-A.z)*k;B2.choc=1;B2.pv=(B2.pv??3)-1;eclat(e,A,9,3);bruit(e,'coup',1.4);cri(e,B2,'mal');if(B2.pv<=0)finBagarre(b,p,e,A)}
  if(b.t<0)finBagarre(b,p,e,null)}else if(d>1.5)vers(b,p.x,p.z,.7,D)}
function finBagarre(a,b,e,g){e.paix=performance.now()+25e3+R()*3e4;for(const q of[a,b]){q.pv=3;q.trem=0;q.p=null;q.ennui=0}lien(a,b,g?-.14:.05);if(g){const l=g===a?b:a;prend(g,'spectacle',3);g.saut=1;bulle(g,'jeu');prend(l,'peur',5)}else{prend(a,'boude',5);prend(b,'boude',5);b.but=[1.2,-.4]}}
/* les visiteurs s’enfuient en courant */
function affole(e,r){if(!foule)return;for(const v of foule.v){const dx=v.x-e.c[0],dz=v.z-e.c[1],d=Math.hypot(dx,dz);if(d>r+1.5||v.pan)continue;v.pan=1;v.K=null;v.w=0;v.t=0;v.vt*=2.3;v.l=[[v.x+(v.hub[0]-v.x)*.55+v.d*2,v.z+(v.hub[1]-v.z)*.55+v.d*2],[v.hub[0]+v.d*3,v.hub[1]+v.d*2.4]]}}
function calmeF(){if(foule)for(const v of foule.v)if(v.pan&&!v.l.length){v.pan=0;v.vt/=2.3}}
/* ---------- le gardien ---------- */
let GAR=null;function gardien(e){if(!GAR||GAR.e||!foule)return;const h=hubDe(ilP(e.q.s));GAR.e=e;GAR.x=h[0];GAR.z=h[1];const a=Math.atan2(h[0]-e.c[0],h[1]-e.c[1]);GAR.but=[e.c[0]+Math.sin(a)*3.4,e.c[1]+Math.cos(a)*3.4];GAR.t=0;GAR.ph=0;GAR.o.visible=true}
function gardienF(D,t){const G=GAR;if(!G||!G.e)return;const o=G.o,[X,Z]=G.ph<2?G.but:G.home||(G.home=[G.x,G.z]),dx=X-G.x,dz=Z-G.z,d=Math.hypot(dx,dz);if(d>.12){const p=Math.min(d,(G.ph<2?4.2:1.8)*D);G.x+=dx/d*p;G.z+=dz/d*p;o.rotation.y=Math.atan2(dx,dz);o.position.y=.08+Math.abs(Math.sin(t*13))*.12}else if(!G.ph){G.ph=1;G.t=1.1;o.rotation.y=Math.atan2(G.e.c[0]-G.x,G.e.c[1]-G.z);{if(zoom>.5&&proche(G.e))tone(2100,.32,'sine',2350,.05)}}else if(G.ph===1){G.t-=D;o.position.y=.08+Math.abs(Math.sin(t*16))*.09;if(G.t<0){const b=G.e.l.find(q=>q.act==='bagarre'&&q.p);if(b){finBagarre(b,b.p,G.e,null)}G.ph=2;G.home=[...hubDe(ilP(G.e.q.s))]}}else{G.e=null;G.home=null;o.visible=false}o.position.x=G.x;o.position.z=G.z}
/* ---------- installation et boucle ---------- */
let ENC=[],DDD=new Map(),vieT=0;
function vieInit(){for(const[,g]of DDD)jette(g);DDD.clear();const E={};for(const s of sprs){const u=s.userData,m=u.m;if(!m)continue;const b=cerveau(m);b.s=s;b.g=null;if(b.p&&!sprs.some(q=>q.userData.m.id===b.p.m.id))b.p=null;const e=E[m.en]=E[m.en]||{c:u.c,q:u.q,l:[]};e.l.push(b);b.bs=new THREE.Sprite(new THREE.SpriteMaterial({transparent:true,depthTest:false,toneMapped:false}));b.bs.renderOrder=8;b.bs.visible=false;b.bs.scale.setScalar(.9);b.bs.userData.v=1;city.add(b.bs)}
 ENC=Object.values(E);for(const k in CERV)if(!S.mon.some(m=>m.id===k))delete CERV[k];
 GAR=null;if(ENC.length){const o=new THREE.Group();o.userData.v=1;o.add(obj(GE.box,mm('#1c2c5a'),[0,.17,0],[.34,.34,.24]),obj(GE.tr,mm('#2a62d8'),[0,.6,0],[.32,.6,.27]),obj(GE.ball,mm('#ffd8b0'),[0,1.1,0],[.29,.3,.29]),obj(GE.dome,mm('#1c2c5a'),[0,1.16,0],[.32,.3,.32]),obj(GE.box,mm('#1c2c5a'),[0,1.18,.3],[.42,.05,.26]),obj(GE.ball,mt('#ffd23a'),[0,1.28,.28],.07));o.traverse(q=>{q.castShadow=false});o.scale.setScalar(1.15);o.visible=false;city.add(o);GAR={o,e:null}}}
const jette=g=>{if(g.parent)g.parent.remove(g);g.userData.mats.forEach(m=>m.dispose())};
/* de près, les vignettes laissent la place à de vrais modèles animés */
function pres(){if(zoom<.72){if(DDD.size){for(const[b,g]of DDD){jette(g);b.g=null}DDD.clear()}return}
 const e=ENC.map(e=>[Math.hypot(e.c[0]-cx,e.c[1]-cz),e]).filter(x=>x[0]<6.5).sort((a,b)=>a[0]-b[0]).slice(0,2).flatMap(x=>x[1].l).slice(0,slow>30?3:6);for(const[b,g]of DDD)if(!e.includes(b)){jette(g);b.g=null;DDD.delete(b)}
 if(dg||vol||elan.x||elan.z)return;const b=e.find(q=>!q.g);if(!b)return;const m=b.m;if(b.w!==2){if(!b.w){b.w=1;CR.prep(m.k,stage(m.l)).then(()=>b.w=2)}return}const g=make(m.k,stage(m.l),{lo:1,t:tq(m)}),x=new THREE.Box3().setFromObject(g),z=x.getSize(V(0,0,0));b.sc=1.95/Math.max(z.y,z.x*.8,z.z*.62,.8)*g.scale.x*(1+stage(m.l)*.05);b.ht=Math.min(2.6,(x.max.y)*b.sc/g.scale.x);contourM(g);g.traverse(o=>{o.castShadow=o.receiveShadow=false});g.userData.v=1;city.add(g);b.g=g;DDD.set(b,g)}
const DRX=Math.cos(YAW),DRZ=-Math.sin(YAW);
function vieF(dt,t){const D=Math.min(dt,.12),far=zoom<.2;crisF(D);if(far){for(const e of ENC)for(const b of e.l){b.bs.visible=false;poseM(b,e,t,D)}return}
 vieT+=dt;if(vieT>.3){vieT=0;pres();calmeF()}
 for(const e of ENC){for(const b of e.l)vit1(b,e,D,t);if(e.alerte&&!e.l.some(b=>b.act==='bagarre'))e.alerte=0;
  /* personne ne se marche dessus */
  for(let i=0;i<e.l.length;i++)for(let j=i+1;j<e.l.length;j++){const a=e.l[i],b=e.l[j],dx=b.x-a.x,dz=b.z-a.z,d=Math.hypot(dx,dz)||.01,m=1.02;if(d<m){const k=(m-d)/d*.5*Math.min(1,D*9);if(!a.dodo){a.x-=dx*k;a.z-=dz*k}if(!b.dodo){b.x+=dx*k;b.z+=dz*k}}}
  for(const b of e.l){cadreV(b);poseM(b,e,t,D)}}
 gardienF(D,t)}
function poseM(b,e,t,D){const s=b.s,u=s.userData,X=e.c[0]+b.x,Z=e.c[1]+b.z;if(b.act!=='dort')b.dodo=0;if(b.cap!=null){let d=(b.cap-b.ry)%6.2832;if(d>3.1416)d-=6.2832;if(d<-3.1416)d+=6.2832;b.ry+=d*Math.min(1,D*8)}b.saut=Math.max(0,(b.saut||0)-D*1.9);b.choc=Math.max(0,(b.choc||0)-D*2.6);if(b.tour)b.tour=Math.max(0,b.tour-D*1.6);
 const v=b.mar||0,pas=v?Math.abs(Math.sin(t*(5+v*4)+u.ph))*.05*(1+v):0,h=Math.sin(Math.min(1,b.saut)*3.1416)*.55+pas,tr=b.trem?Math.sin(t*38+u.ph)*.03:0,ec=b.dodo?.8+Math.sin(t*1.8+u.ph)*.03:1-b.choc*.22+(b.saut>0?.06:0);
 u.b.position.set(X,.33,Z);u.b.visible=s.visible||!!b.g;u.b.scale.setScalar((1-h*.4)*(b.g?1:u.ap||.01));
 if(b.g){s.material.visible=false;const g=b.g;g.position.set(X+tr,.33+h,Z);g.rotation.set(0,b.ry+(b.tour||0)*6.283,v?Math.sin(t*(5+v*4)+u.ph)*.06:b.choc*.35);g.scale.set(b.sc*(2-ec),b.sc*ec,b.sc*(2-ec));g.userData.att=b.att||0;live(g,t);if(b.dodo)g.userData.lids.forEach(l=>l.rotation.x=1.35)}
 else{s.material.visible=true;const c=Math.sin(b.ry)*DRX+Math.cos(b.ry)*DRZ;if(Math.abs(c)>.15)b.sens=c>0?1:-1;const i=u.e||{h:.9,w:.9,b:.05,x:0},ag=1+stage(b.m.l)*.05;b.sx=(b.sx??b.sens??1)+((b.sens||1)-(b.sx??1))*Math.min(1,D*12);u.ap=Math.min(1,(u.ap||0)+D*3.2);const po=u.ap<1?Math.sin(u.ap*1.5708)*(1+Math.sin(u.ap*3.1416)*.22):1,w=Math.min(2.6,1.95*ag*i.h/Math.max(i.h,i.w*.8))/i.h*(1+(b.att||0)*.08)*(1+.25*clamp((.72-zoom)/.3,0,1))*po,sx=Math.abs(b.sx)<.12?.12*Math.sign(b.sx||1):b.sx;s.position.set(X+tr-i.x*w*sx,.33+h+w*ec*(.5-i.b),Z);s.scale.set(sx*w*(2-ec),w*ec,1);s.material.rotation=v?Math.sin(t*(5+v*4)+u.ph)*.05:b.choc*.3*(b.sens||1)}
 if(b.bt>0&&zoom>.4&&(s.visible||b.g)){b.bt-=D;b.b0=Math.min(1,b.b0+D*6);const q=b.bs;if(b.bk!==b.bu){b.bk=b.bu;q.material.map=texBulle(b.bu);q.material.needsUpdate=true}q.visible=true;q.position.set(X,(b.g?.5+b.ht:2.75)+h+.35,Z);q.scale.setScalar(.85*b.b0*(zoom>.9?.8:1.15));q.material.opacity=Math.min(1,b.bt*3)}else b.bs.visible=false}
/* ---------- ton doigt ---------- */
function tapVie(p){if(zoom<.72)return false;let b=null,bd=.75,E=null;for(const e of ENC)for(const q of e.l){/* le corps se dresse vers la caméra : on vise un peu derrière les pieds */const d=Math.min(Math.hypot(e.c[0]+q.x-p.x,e.c[1]+q.z-p.z),Math.hypot(e.c[0]+q.x-YS*.8-p.x,e.c[1]+q.z-YC*.8-p.z));if(d<bd){bd=d;b=q;E=e}}if(!b)return false;
 const n=performance.now();b.tapN=n-(b.tapT||0)<2600?(b.tapN||0)+1:1;b.tapT=n;const N='<b>'+nomV(b)+'</b> ';
 if(b.p&&b.act==='bagarre'){finBagarre(b,b.p,E,null);bulleT(N+'arrête de se battre.');SON.ui('tac');return true}
 if(b.act==='boude'){bulle(b,'colere');bulleT(N+'boude');SON.voix(b.m.k,'colere',{v:.7,st:stage(b.m.l),p:1});return true}
 if(b.act==='charge')return true;
 if(b.dodo&&b.c!=='dormeur'||b.dodo&&b.tapN>1){b.dodo=0;b.saut=1;b.toi-=.2;bulle(b,'quoi');prend(b,'explore',3);bulleT(N+'se réveille en sursaut !');SON.voix(b.m.k,'peur',{v:.8,st:stage(b.m.l),p:1});return true}
 if(b.dodo){bulle(b,'zzz');bulleT(N+'grogne et se rendort.');return true}
 if(b.tapN>(b.c==='bagarreur'?3:5)){b.tapN=0;b.toi=-.5;prend(b,'charge');bulle(b,'colere',3);bulleT(N+'en a assez et charge !');buzz([40,30,60]);return true}
 b.toi=Math.min(1,b.toi+.18);b.saut=1;b.cap=YAW;b.seul=Math.max(0,b.seul-.2);if(b.p){b.p.p=null;b.p.act='explore';b.p.t=1;b.p=null}prend(b,'calin',2.5);bulle(b,b.faim>.75?'faim':'coeur');bulleT(N+(b.faim>.75?'a très faim !':b.c==='timide'?'rougit, mais il aime ça.':'adore tes caresses.'));if(b.faim>.75)prend(b,'mange');SON.voix(b.m.k,'content',{v:.8,st:stage(b.m.l),p:1});buzz(15);return true}
let buTm=0;function bulleT(h){const d=$('dit');d.innerHTML=h;d.hidden=false;clearTimeout(buTm);buTm=setTimeout(()=>d.hidden=true,2400)}
