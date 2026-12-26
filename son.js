/* ================ les sons : tout est fabriqué en direct, rien n’est enregistré ================ */
const SON=(()=>{
let C=null,M=null,BUS={},REV=null,GRD=null,NZ={},SATU=null,nb=0,lieuR='',hors=false;
const R=Math.random,rr=(a,b)=>a+R()*(b-a),un=l=>l[Math.floor(R()*l.length)],cl=(v,a,b)=>v<a?a:v>b?b:v,mx=(a,b,k)=>a+(b-a)*k,exp2=n=>Math.pow(2,n/12);
const hs=(s,n=0)=>{let h=2166136261+n*7919;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);h^=h>>>15;h=Math.imul(h,2246822519);h^=h>>>13;return(h>>>0)/4294967296};

/* ---------- la table de mixage ---------- */
const gain=(v,o)=>{const g=C.createGain();g.gain.value=v;if(o)g.connect(o);return g},filtre=(ty,f,q,o)=>{const b=C.createBiquadFilter();b.type=ty;b.frequency.value=f;b.Q.value=q;if(o)b.connect(o);return b};
function buffer(d,fn,ch=1){const n=Math.floor(d*C.sampleRate),b=C.createBuffer(ch,n,C.sampleRate);for(let c=0;c<ch;c++)fn(b.getChannelData(c),n,c);return b}
/* une pièce : premiers échos, puis une traîne qui perd ses aigus */
function piece1(d,am,pre,ech,li){return buffer(d,(a,n,c)=>{const sr=C.sampleRate;let y=0,z=0;for(let i=0;i<n;i++){const t=i/sr,k=t/d,co=Math.exp(-6.9*k)*(t<pre?t/pre:1);const co2=cl(1-am*k*2,.02,1);y+=(((R()*2-1))-y)*co2;z+=(y-z)*(li||1);a[i]=z*co}for(const[t,v]of ech){const i=Math.floor((t+c*.0037)*sr);if(i<n-3){a[i]+=v*3;a[i+1]-=v*1.6;a[i+2]+=v*.7}}let e=0;for(let i=0;i<n;i++)e+=a[i]*a[i];const g=1/Math.sqrt(e);for(let i=0;i<n;i++)a[i]*=g},2)}
const PIECES={cuisine:[.55,.35,.004,[[.007,.5],[.013,.4],[.021,.3]]],bains:[1.5,.12,.004,[[.006,.7],[.011,.6],[.017,.5],[.026,.4]]],salon:[.5,.7,.005,[[.012,.4],[.02,.25]]],chambre:[.35,.9,.004,[[.01,.35]]],bureau:[.45,.6,.004,[[.009,.4],[.018,.3]]],garage:[1.3,.35,.006,[[.015,.6],[.031,.5],[.047,.4]]],grenier:[.6,.8,.005,[[.012,.4],[.025,.3]]],rue:[1.4,.6,.03,[[.09,.5],[.17,.35],[.28,.2]]],jardin:[.9,.8,.04,[[.11,.2],[.21,.12]]],nature:[1.6,.75,.05,[[.16,.25],[.33,.16]]],ile:[1.1,.7,.03,[[.12,.2]]],arene:[1.9,.5,.02,[[.05,.4],[.09,.3]]],grotte:[2.6,.45,.015,[[.04,.6],[.075,.5],[.13,.4]]],union:[1.8,.4,.02,[]]},IRS={};
function lieu(n){if(!C||!PIECES[n]||lieuR===n)return;lieuR=n;REV.buffer=IRS[n]=IRS[n]||piece1(...PIECES[n])}
function branche(c,off){C=c;hors=!!off;nb=0;AM_=NA=ant=null;lieuR='';for(const k in IRS)delete IRS[k];const out=gain(.92,C.destination),L=C.createDynamicsCompressor();L.threshold.value=-9;L.knee.value=6;L.ratio.value=12;L.attack.value=.002;L.release.value=.16;L.connect(out);
 M=gain(.62,filtre('highpass',34,.6,L));BUS={fx:gain(1,M),voix:gain(1,M),amb:gain(.0001,M),ui:gain(.8,M),gb:null};
 {const lp=filtre('lowpass',6200,.5,M);BUS.gb=gain(.6,lp)}
 REV=C.createConvolver();REV.connect(gain(.55,M));GRD=C.createConvolver();GRD.connect(gain(.6,M));const gr=()=>{GRD.buffer=piece1(3,.42,.02,[[.03,.3],[.062,.25]])};if(hors)gr();else{setTimeout(()=>lieuR||lieu('ile'),350);setTimeout(gr,900)}if(hors)lieu('ile');
 NZ.b=buffer(2.7,(a,n)=>{for(let i=0;i<n;i++)a[i]=R()*2-1});
 NZ.r=buffer(3.1,(a,n)=>{let q=0,w=0,e=0;for(let i=0;i<n;i++){const x=R()*2-1;q=.997*q+x*.03;w=.963*w+x*.075;e=.57*e+x*.3;a[i]=(q+w+e+x*.06)*.9}});
 NZ.m=buffer(3.7,(a,n)=>{let y=0;for(let i=0;i<n;i++){y=(y+(R()*2-1)*.045)/1.0022;a[i]=y*2.1}});
 NZ.k=buffer(3.3,(a,n)=>{const sr=C.sampleRate;for(let j=0;j<120;j++){let i=Math.floor(R()*(n-900));const v=Math.pow(R(),2.2),l=20+R()*260;for(let q=0;q<l;q++)a[i+q]+=(R()*2-1)*v*Math.exp(-q/l*5)}});
 SATU=new Float32Array(1025);for(let i=0;i<1025;i++){const x=i/512-1;SATU[i]=Math.tanh(x*3.2)*.92}}

/* où part un son : centre, gauche-droite, ou un vrai point autour de la tête */
let fin=0;
function sortie(o={}){const g=gain(o.v??1);let n=g;if(o.sourd){const f=filtre('lowpass',o.sourd,.5);n.connect(f);n=f}
 if(o.pos&&!hors){const p=C.createPanner();p.panningModel='HRTF';p.distanceModel='inverse';p.refDistance=3.5;p.rolloffFactor=.7;pose(p,o.pos);n.connect(p);n=p}else if(o.pan&&C.createStereoPanner){const p=C.createStereoPanner();p.pan.value=cl(o.pan,-1,1);n.connect(p);n=p}
 n.connect(BUS[o.bus||'fx']);const s=o.rev??.22;if(s)n.connect(gain(s,REV));if(o.gr)n.connect(gain(o.gr,GRD));if(!hors)setTimeout(()=>{try{n.disconnect()}catch(e){}},((o.vie||6)+1)*1000);return g}
const pose=(p,v)=>{const q=[v.x,v.y,v.z];if(p.positionX){p.positionX.value=q[0];p.positionY.value=q[1];p.positionZ.value=q[2]}else p.setPosition(...q)};
/* un point du monde, vu depuis la caméra */
const tete=v=>v&&v.isVector3?v.clone().applyMatrix4(cam.matrixWorldInverse):v;
const compte1=s=>{nb++;s.onended=()=>{nb--}};

/* ---------- les briques ---------- */
/* un long morceau se prépare au fur et à mesure : le téléphone ne porte jamais tout d’un coup */
let FILE=null;const plusTard=(t,g,a)=>FILE&&t>C.currentTime+.4?(FILE.push([t,g,a]),1):0;
function osc(t,f,d,o={}){if(plusTard(t,osc,[t,f,d,o]))return;const s=C.createOscillator(),g=C.createGain(),v=o.v??.2,a=Math.min(o.a??.004,d*.7);s.type=o.ty||'sine';s.frequency.setValueAtTime(Math.max(16,f),t);if(o.cx)for(const[k,q]of o.cx)s.frequency.exponentialRampToValueAtTime(Math.max(16,q),t+k*d);else if(o.f2)s.frequency.exponentialRampToValueAtTime(Math.max(16,o.f2),t+d*(o.gl||1));if(o.de)s.detune.value=o.de;
 g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);if(o.ten)g.gain.setValueAtTime(v,t+Math.max(a,d-(o.r??d*.4)));g.gain.exponentialRampToValueAtTime(.0003,t+d);
 if(o.fm){const m=C.createOscillator(),h=C.createGain();m.frequency.value=f*o.fm[0];h.gain.setValueAtTime(f*o.fm[1],t);h.gain.exponentialRampToValueAtTime(Math.max(.01,f*o.fm[1]*(o.fm[2]??.05)),t+d*(o.fm[3]??.7));m.connect(h);h.connect(s.frequency);m.start(t);m.stop(t+d+.03)}
 if(o.vib){const m=C.createOscillator(),h=C.createGain();m.frequency.value=o.vib[0];h.gain.setValueAtTime(o.vib[2]?0:f*o.vib[1],t);if(o.vib[2])h.gain.linearRampToValueAtTime(f*o.vib[1],t+o.vib[2]);m.connect(h);h.connect(s.frequency);m.start(t);m.stop(t+d+.03)}
 let n=s;if(o.sat){const w=C.createWaveShaper();w.curve=SATU;n.connect(w);n=w}if(o.lp){const l=filtre('lowpass',o.lp,o.lq??.7);if(o.lp2)l.frequency.setValueAtTime(o.lp,t),l.frequency.exponentialRampToValueAtTime(o.lp2,t+d*(o.lg||.8));n.connect(l);n=l}n.connect(g);g.connect(o.out);s.start(t);s.stop(t+d+.03);compte1(s);return g}
function nz(t,d,o={}){if(plusTard(t,nz,[t,d,o]))return;const s=C.createBufferSource(),g=C.createGain(),v=o.v??.2,a=Math.min(o.a??.003,d*.8);s.buffer=NZ[o.c||'b'];s.loop=true;s.playbackRate.value=o.vit||1;if(o.vit2)s.playbackRate.setValueAtTime(o.vit||1,t),s.playbackRate.exponentialRampToValueAtTime(o.vit2,t+d);const f=filtre(o.ty||'bandpass',o.f||1000,o.q??1);f.frequency.setValueAtTime(o.f||1000,t);if(o.cx)for(const[k,q]of o.cx)f.frequency.exponentialRampToValueAtTime(q,t+k*d);else if(o.f2)f.frequency.exponentialRampToValueAtTime(o.f2,t+d);
 g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);if(o.ten)g.gain.setValueAtTime(v,t+Math.max(a,d-(o.r??d*.4)));g.gain.exponentialRampToValueAtTime(.0003,t+d);let n=f;s.connect(f);
 if(o.am){const h=gain(1-o.am[1]*.5),m=C.createOscillator(),k=gain(o.am[1]*.5,h.gain);m.type=o.am[2]||'sine';m.frequency.setValueAtTime(o.am[0],t);if(o.am[3])m.frequency.exponentialRampToValueAtTime(o.am[3],t+d);m.connect(k);m.start(t);m.stop(t+d+.03);n.connect(h);n=h}
 n.connect(g);g.connect(o.out);s.start(t,R()*2);s.stop(t+d+.03);compte1(s);return g}
/* un objet qu’on frappe : il sonne avec ses propres notes */
const corps=(t,f,l,v,out,o={})=>{for(const[r,d,a]of l){const q=f*r*(1+(R()-.5)*(o.flou??.012));if(q<15500)osc(t,q,d*(o.lg||1),{v:v*a,a:.001,out,f2:o.ch?q*o.ch:0})}};
const grains=(t,d,n,fn,p=1)=>{for(let i=0;i<n;i++)fn(t+Math.pow((i+R())/n,p)*d,i/n)};
/* le grave qu’on entend même sur un petit haut-parleur */
const boum=(t,f,f2,d,v,out)=>{osc(t,f,d,{f2,gl:.6,v:v*.8,a:.002,out});osc(t,f*1.01,d*.6,{f2:f2*1.4,gl:.6,v:v*.34,a:.002,sat:1,lp:900,lp2:220,out});nz(t,.03,{c:'b',f:1500,q:.7,v:v*.3,out})};
const cloche=(t,f,d,v,out,n=2.4)=>{osc(t,f,d,{v,a:.002,fm:[3.5,n,.02,.4],out});osc(t,f*2.003,d*.6,{v:v*.25,out})};
const bois1=(t,f,v,out,d=.35)=>{corps(t,f,[[1,d,1],[3.93,d*.35,.28],[9.2,d*.14,.12]],v,out);nz(t,.012,{f:2600,q:1,v:v*.5,out})};
/* un chœur : des voix qui font « ah » */
const CHO={a:[[760,7,1],[1180,9,.55],[2650,10,.22]],o:[[470,7,1],[830,9,.5],[2450,10,.12]],i:[[310,7,1],[2150,10,.35],[2900,10,.2]],u:[[330,7,1],[720,9,.35],[2300,10,.06]]};
function choeur(t,fs,d,v,out,vo='a',at=.35){const b=gain(1);for(const[f,q,g]of CHO[vo]){const x=filtre('bandpass',f,q*.55);b.connect(x);x.connect(gain(g*3.2,out))}for(const f of fs)for(const de of[-9,4,11])osc(t+R()*.03,f,d,{ty:'sawtooth',de:de+rr(-3,3),v:v/fs.length*.6,a:at,ten:1,r:d*.45,vib:[rr(4.6,5.8),.006,.5],out:b})}
/* des cuivres : le filtre s’ouvre avec le souffle */
const cuivre=(t,fs,d,v,out)=>{for(const f of fs)for(const de of[-6,6])osc(t,f,d,{ty:'sawtooth',de,v:v/fs.length*.7,a:.05,ten:1,r:d*.4,lp:Math.min(9000,f*7),lp2:f*1.8,lg:1,out})};

/* ---------- les matières : ce que ça fait quand on tape dedans ---------- */
const CP={
 herbe(t,v,o){grains(t,.22,7,(q,k)=>nz(q,rr(.03,.09),{f:rr(3200,7200),q:1.3,v:v*rr(.18,.42)*(1-k*.6),a:.008,out:o}));nz(t,.09,{c:'m',f:260,q:.8,v:v*.7,out:o})},
 feuille(t,v,o){grains(t,.32,11,(q,k)=>nz(q,rr(.012,.05),{c:'k',ty:'highpass',f:rr(1800,4200),q:.7,v:v*rr(.5,1.1)*(1-k*.6),out:o}));nz(t,.24,{f:4200,f2:2400,q:.8,v:v*.22,a:.02,out:o})},
 bois(t,v,o){const f=rr(170,300);corps(t,f,[[1,.16,1],[2.57,.11,.6],[4.3,.07,.4],[6.6,.04,.25]],v*.62,o);nz(t,.02,{f:1700,q:.8,v:v*.7,out:o})},
 roche(t,v,o){boum(t,rr(105,135),52,.22,v*.75,o);nz(t,.12,{c:'r',f:900,f2:320,q:.7,v:v*.8,out:o});grains(t+.05,.42,8,(q,k)=>corps(q,rr(700,2100),[[1,.035,1],[1.7,.02,.6]],v*rr(.12,.34)*(1-k*.7),o),1.4)},
 terre(t,v,o){boum(t,rr(85,110),44,.2,v*.7,o);nz(t,.26,{c:'m',f:420,f2:180,q:.6,v:v*1.2,out:o});grains(t+.04,.3,7,q=>nz(q,.03,{c:'r',f:rr(500,1300),q:1.5,v:v*rr(.15,.35),out:o}))},
 sable(t,v,o){nz(t,.45,{f:5200,f2:2600,q:.5,v:v*.38,a:.012,out:o});nz(t,.12,{c:'m',f:300,q:.7,v:v*.8,out:o})},
 metal(t,v,o){const f=rr(290,620);corps(t,f,[[1,.9,.5],[2.76,.75,.45],[5.4,.5,.35],[8.93,.3,.22],[13.3,.16,.12]],v*.42,o);nz(t,.018,{f:4200,q:.6,v:v*.8,out:o});boum(t,150,80,.09,v*.35,o)},
 verre(t,v,o){grains(t,.26,6,(q,k)=>corps(q,rr(1900,4600),[[1,.42,1],[2.32,.22,.5],[4.25,.1,.2]],v*rr(.13,.26)*(1-k*.4),o),1.5);nz(t,.05,{ty:'highpass',f:5200,q:.6,v:v*.55,out:o})},
 glace(t,v,o){for(let i=0;i<3;i++)nz(t+i*rr(.02,.05),rr(.012,.03),{ty:'highpass',f:2600,q:.9,v:v*(1-i*.25),out:o});corps(t+.02,rr(1300,1900),[[1,.3,1],[1.52,.35,.7],[2.9,.2,.45]],v*.22,o,{ch:.97});nz(t,.3,{f:7600,f2:4200,q:1.4,v:v*.16,a:.03,out:o})},
 neige(t,v,o){grains(t,.17,9,q=>nz(q,.022,{c:'r',f:rr(700,1900),q:1.1,v:v*rr(.3,.6),out:o}));nz(t,.14,{c:'m',f:360,q:.6,v:v*.7,out:o})},
 eau(t,v,o){nz(t,.34,{c:'r',f:2600,f2:700,q:.7,v:v*.75,a:.006,out:o});boum(t,190,70,.13,v*.35,o);grains(t+.05,.42,7,(q,k)=>{const f=rr(380,980);osc(q,f,rr(.045,.09),{f2:f*rr(1.7,2.5),v:v*rr(.1,.24)*(1-k*.6),a:.004,out:o})})},
 tissu(t,v,o){nz(t,.12,{c:'m',f:340,q:.6,v:v*1.2,a:.006,out:o});nz(t,.2,{c:'r',f:1500,f2:700,q:.7,v:v*.24,a:.02,out:o})},
 papier(t,v,o){grains(t,.26,12,(q,k)=>nz(q,rr(.006,.03),{f:rr(1700,6200),q:1.6,v:v*rr(.3,.85)*(1-k*.5),out:o}),.8)},
 plastique(t,v,o){const f=rr(420,760);corps(t,f,[[1,.09,1],[1.83,.06,.6],[3.1,.03,.4]],v*.6,o,{ch:.86});nz(t,.02,{f:2300,q:1.2,v:v*.6,out:o})},
 os(t,v,o){for(let i=0;i<3;i++)corps(t+i*rr(.045,.08),rr(620,1250),[[1,.075,1],[2.9,.035,.4],[5.6,.018,.2]],v*.42*(1-i*.2),o)},
 feu(t,v,o){nz(t,.6,{c:'r',f:500,cx:[[.2,1900],[1,260]],q:.6,v:v*.95,a:.03,out:o});nz(t,.75,{c:'k',ty:'highpass',f:1400,q:.7,v:v*.95,a:.02,out:o});boum(t,120,48,.28,v*.5,o)},
 foudre(t,v,o){for(let i=0;i<4;i++){const q=t+i*rr(.018,.05);osc(q,rr(1800,3600),rr(.02,.06),{ty:'sawtooth',f2:rr(70,240),v:v*.26,out:o});nz(q,.025,{ty:'highpass',f:3400,q:.6,v:v*.6,out:o})}osc(t,98,.32,{ty:'sawtooth',vib:[61,.4],v:v*.2,lp:3400,lp2:500,out:o});boum(t,140,46,.24,v*.5,o)},
 vent(t,v,o){nz(t,.55,{c:'r',f:420,cx:[[.35,1700],[1,300]],q:1.6,v:v*.95,a:.12,out:o});nz(t,.4,{f:5200,f2:2400,q:.8,v:v*.14,a:.1,out:o})},
 ombre(t,v,o){osc(t,150,.7,{ty:'triangle',f2:44,v:v*.4,out:o});osc(t,157,.7,{ty:'sawtooth',f2:46,v:v*.13,lp:900,lp2:160,out:o});nz(t,.6,{c:'m',f:700,f2:140,q:2.4,v:v*1.1,a:.03,out:o});boum(t,90,38,.35,v*.5,o)},
 lumiere(t,v,o){[1,1.5,2,2.52].forEach((r,i)=>cloche(t+i*.025,740*r,.75-i*.08,v*.12,o,1.4));nz(t,.4,{ty:'highpass',f:6800,q:.6,v:v*.14,a:.05,out:o});boum(t,170,90,.12,v*.3,o)},
 poison(t,v,o){grains(t,.42,9,q=>{const f=rr(110,340);osc(q,f,rr(.06,.13),{f2:f*rr(1.4,2.2),v:v*rr(.18,.34),a:.012,lp:1200,out:o})});nz(t,.5,{f:2900,f2:1700,q:2.2,v:v*.16,a:.05,out:o})},
 son(t,v,o){osc(t,82,.5,{ty:'sawtooth',v:v*.34,lp:300,lp2:2600,lq:9,lg:.35,sat:1,out:o});osc(t,164,.4,{ty:'square',v:v*.12,vib:[11,.05],lp:1800,out:o});boum(t,130,50,.25,v*.6,o)},
 magie(t,v,o){const f=un([523,587,659,698]);for(let i=0;i<5;i++)cloche(t+i*.045,f*exp2([0,4,7,11,16][i]),.5,v*.11,o,3);nz(t,.5,{f:3200,f2:8200,q:3,v:v*.18,a:.08,out:o});boum(t,120,60,.16,v*.35,o)},
 machine(t,v,o){osc(t,190,.16,{ty:'square',f2:60,v:v*.2,lp:1900,out:o});corps(t,rr(210,330),[[1,.2,.8],[2.4,.14,.6],[5.1,.07,.4]],v*.42,o);nz(t,.22,{ty:'highpass',f:3000,q:.6,v:v*.3,a:.03,out:o})},
 insecte(t,v,o){nz(t,.34,{f:4400,q:5,v:v*.8,am:[88,1,'square'],a:.02,out:o});osc(t,210,.34,{ty:'sawtooth',vib:[34,.09],v:v*.15,lp:2600,out:o});boum(t,150,80,.08,v*.35,o)},
 cosmos(t,v,o){osc(t,1500,.8,{f2:110,v:v*.16,vib:[7,.05],out:o});osc(t,60,.7,{f2:120,v:v*.3,sat:1,lp:700,out:o});for(let i=0;i<4;i++)cloche(t+.08+i*.07,rr(1200,2800),.6,v*.06,o,5);nz(t,.7,{f:900,f2:5200,q:4,v:v*.2,a:.2,out:o})},
 temps(t,v,o){for(let i=0;i<5;i++)corps(t+i*.055*(1+i*.14),i%2?1500:2100,[[1,.03,1],[2.7,.015,.5]],v*.4*(1-i*.12),o);osc(t,220,.6,{f2:880,v:v*.14,a:.35,out:o});boum(t+.02,140,55,.2,v*.5,o)},
 griffe(t,v,o){for(let i=0;i<3;i++)nz(t+i*.05,.085,{f:5200,f2:1500,q:1.8,v:v*.75,a:.004,out:o});boum(t+.03,170,70,.13,v*.6,o)},
 or(t,v,o){for(let i=0;i<6;i++)corps(t+i*rr(.028,.06),rr(2400,3700),[[1,.26,1],[1.505,.2,.6],[2.62,.1,.35]],v*.16,o);boum(t,150,80,.1,v*.3,o)},
 mou(t,v,o){osc(t,280,.14,{f2:90,v:v*.5,out:o});osc(t+.05,150,.12,{f2:330,v:v*.3,out:o});nz(t,.12,{c:'r',f:750,f2:300,q:2,v:v*.55,out:o})},
 fete(t,v,o){boum(t,210,70,.12,v*.6,o);for(let i=0;i<3;i++)nz(t+.06+i*.07,.05,{c:'k',ty:'highpass',f:2600,q:.7,v:v*1.1,out:o});osc(t+.02,900,.22,{f2:2100,v:v*.1,out:o})},
 coup(t,v,o){boum(t,165,58,.17,v,o);nz(t,.06,{c:'r',f:1100,f2:420,q:.7,v:v*.9,out:o})}
};
/* même force à l’oreille pour toutes les matières */
{const TR={herbe:2.4,feuille:3,bois:1.3,sable:1.8,neige:2.2,tissu:2.3,papier:1.9,plastique:2.2,insecte:2,fete:1.7,machine:1.5,mou:1.35,eau:1.4,terre:1.1,os:1.1,verre:.8,lumiere:.95,ombre:.85,cosmos:.8,poison:.85,or:.85};for(const k in TR){const f=CP[k];CP[k]=(t,v,o)=>f(t,v*TR[k],o)}}
/* ce que ça fait quand ça dure : une charge, un souffle, un grattement */
const TX={feu:[['r',420,1500,.6,.8],['k',2600,2600,.7,1]],eau:[['r',900,2200,1,.5],['m',420,700,.8,.8]],glace:[['b',6200,8600,3,.25],['k',5200,5200,1,.7]],vent:[['r',380,1500,1.8,1]],foudre:[['k',3400,3400,.6,1.2],['b',5000,7000,2,.16]],roche:[['m',240,420,.8,1.4],['k',900,900,1,1]],terre:[['m',260,380,.8,1.6],['k',700,700,1,.8]],sable:[['b',4200,5400,.7,.3]],metal:[['b',2700,4600,6,.4],['m',300,500,1,.5]],herbe:[['b',4200,5400,1,.26],['k',3000,3000,.8,.6]],bois:[['k',900,900,1.6,1.4],['m',420,420,1,.5]],ombre:[['m',240,140,2,1.6]],magie:[['b',2200,6800,5,.3]],machine:[['r',800,2600,2.6,.5]],insecte:[['b',4300,4900,6,.6]],papier:[['k',3000,3600,1,1.3]],tissu:[['r',900,1300,1,.4]],poison:[['m',500,300,2,1]],verre:[['b',5200,7800,5,.3],['k',6000,6000,1,.6]],son:[['m',160,520,3,1.2]]};
const TXA={neige:'glace',feuille:'herbe',lumiere:'magie',cosmos:'magie',temps:'machine',plastique:'papier',os:'bois',griffe:'vent',or:'metal',mou:'poison',fete:'magie',coup:'vent'};
const AMT={insecte:[92,1,'square'],machine:[31,.7,'square'],roche:[17,.6],terre:[13,.5],bois:[9,.8,'sawtooth'],son:[7,.9],vent:[5,.4],ombre:[4,.5],feu:[11,.4]};
function texture(b,t,d,v,out,up=1){const l=TX[TX[b]?b:TXA[b]||'vent'],am=AMT[TX[b]?b:TXA[b]];for(const[c,f,f2,q,g]of l)nz(t,d,{c,f,f2:up?f2:f,q,v:v*g,a:up?d*.8:d*.15,ten:!up,r:d*.5,am:am&&[am[0],am[1],am[2]],out})}
/* ce qu’on filme → la matière qu’on entend */
const MAT={};('herbe:herbe mousse fougere lierre paille champignon jardin algue|feuille:feuille morte fleur plume arbre|bois:bois ecorce bambou osier table porte escalier chaise meuble echelle crayon carton instrument piano balai|roche:pierre caillou rocher brique platre beton pave graffiti immeuble statue pont|terre:terre argile pot|sable:sable cendre poussiere plageobj|metal:metal rouille cuivre grillage chaine couverts couteau canette casserole ciseaux cle outil vis horlogerie voiture velo moto train poubelle egout barriere robinet evier four frigo laver radiateur panneau clochette epee|or:or piece bijou montre|verre:verre vitrail ceramique carrelage mosaique cristal bouteille tasse theiere assiette coupe miroir lampe lunettes porcelaine|eau:eau goutte bain fontaine corail coquillage poisson bateau wc savon|glace:glace|neige:neige|tissu:tissu laine jean dentelle ecossais cuir tapis fourrure peluche lit canape rideau serviette chaussure sac valise chapeau vetement gant drapeau tente chat chien|papier:papier livre papiertoil stylo photo toile|plastique:plastique jouet ballon baudruche bebe seau cadeau manette casque telecommande de brosse|foudre:cable ordi clavier clavierp telephone pile tele micro enceinte ventilo aspirateur feurouge|feu:flamme bougie fumee|os:os|griffe:oiseau insecte|mou:fruit legume pain gateau pizza fromage chocolat viande pates creme oeuf cactus corde|vent:ciel avion parapluie|temps:horloge|son:tambour').split('|').forEach(l=>{const[a,b]=l.split(':');b.split(' ').forEach(x=>MAT[x]=a)});
const matD=(s,m)=>MAT[s]||MAT[m]||'terre';
/* le type d’un monstre → son élément */
const ELB='feu herbe terre foudre eau glace metal ombre lumiere vent roche verre poison insecte feu son plastique mou machine tissu magie magie cosmos griffe bois papier ombre metal sable verre verre plastique or feuille poison machine metal eau machine metal coup mou eau temps metal os vent tissu feu bois eau fete'.split(' ');

/* ---------- les voix ---------- */
/* une gorge : une source, un grondement, des formants qui bougent */
function gorge(t,o){const d=o.d,g=C.createGain(),src=gain(1),v=o.v??.5,a=Math.min(o.a??.03,d*.4),n=[];g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.setValueAtTime(v,t+Math.max(a,d*(o.te??.45)));g.gain.exponentialRampToValueAtTime(.0003,t+d);
 for(const[ty,k,vv]of o.src){const s=C.createOscillator();s.type=ty;o.f.forEach((f,i)=>i?s.frequency.exponentialRampToValueAtTime(Math.max(18,f*k),t+d*i/(o.f.length-1)):s.frequency.setValueAtTime(Math.max(18,f*k),t));if(o.vib){const m=C.createOscillator(),h=gain(o.f[0]*k*o.vib[1],s.frequency);m.frequency.value=o.vib[0];m.connect(h);n.push(m)}if(o.jit){const m=C.createBufferSource(),h=gain(o.f[0]*k*o.jit,s.frequency);m.buffer=NZ.m;m.loop=true;m.connect(filtre('lowpass',40,.5,h));n.push(m)}s.connect(gain(vv,src));n.push(s)}
 if(o.bru){const s=C.createBufferSource();s.buffer=NZ.r;s.loop=true;s.connect(gain(o.bru,src));n.push(s)}
 let e=src;if(o.rug){const h=gain(1-o.rug*.5),m=C.createOscillator();m.type='sawtooth';m.frequency.setValueAtTime(o.ruf||28,t);m.frequency.linearRampToValueAtTime((o.ruf||28)*(o.ru2||.7),t+d);m.connect(gain(o.rug*.5,h.gain));n.push(m);src.connect(h);e=h}
 for(const F of o.F){const b=filtre('bandpass',F[0][0],F[1]);F[0].forEach((f,i)=>i?b.frequency.exponentialRampToValueAtTime(f,t+d*i/(F[0].length-1)):b.frequency.setValueAtTime(f,t));e.connect(b);b.connect(gain(F[2]*Math.sqrt(F[1])*.9,g))}
 if(o.dir)e.connect(gain(o.dir,g));g.connect(o.out);n.forEach(s=>{s.start(t);s.stop(t+d+.04)});compte1(n[0])}
const VOY={a:[800,1250],e:[480,1900],i:[300,2350],o:[480,880],u:[320,760],y:[300,1750],ou:[340,820]};
/* chaque forme de corps a sa famille de voix */
const PLV={};('grogne:quad ours hedge loup scorp centaur cerf mammouth rhino taupe cerbere|rugit:dragon hydre kraken raptor vouivre lung croc gorille volcan griffon rage effroi des|pepie:bird abeille phenix ruban papillon colibri|croasse:owl ptero faucheur heron manta|couine:lapin penguin renard hippocampe nuage paresseux panda|coasse:frog turtle boue snail cameleon|siffle:serpent cobra fossile gorgone cocatrix|stridule:bug mantis scarabe mille crab insecte|bulle:pieuvre poisson koi requin baleine larme meduse|meca:automate bolide moto train destrier drone|fantome:wisp ombre drap momie nuit lune oeil|pierre:golem moellon mammout|creuse:arbre plante cactus sapin rose totem|chante:chevalier sphinx mage djinn mariachi rockeur poupee echasse porteur bonhomme joie masque stetson coeur|chat:felin chat|instru:piano saxo violon tambours enceinte vinyle manette|objet:mimic etoile roue bidon tenaille chandelier horloge couteau crayon baudruche parapluie sac haltere ciseaux cadeau livre basket miroir theiere sablier echecs valise navire phare').split('|').forEach(l=>{const[a,b]=l.split(':');b.split(' ').forEach(x=>PLV[x]=a)});
const VC={};
/* la carte d’identité vocale d’une espèce : toujours la même, jamais deux pareilles */
function timbre(k){if(VC[k])return VC[k];const s=typeof SP!=='undefined'&&SP[k]||{r:1,e:0,el:[0]},p=typeof COD!=='undefined'&&COD[k]?COD[k].split('.')[0]:['quad','golem','lapin','chevalier','frog','dragon'][Math.floor(hs(k,9)*6)];return VC[k]={k,p,fa:PLV[p]||'grogne',h:[0,1,2,3,4,5,6,7].map(i=>hs(k,i)),r:s.r,e:s.el?s.el[0]:s.e||0,e2:s.el&&s.el[1]}}
/* humeurs : hauteur, durée, rugosité, pente, nombre de syllabes */
const HUM={salut:[1,1,1,1,0],content:[1.18,.85,.55,1.25,1],colere:[.84,1.15,1.7,.8,0],mal:[1.35,.5,1.3,.62,-9],peur:[1.5,.5,.6,1.35,1],ko:[.95,1.7,1,.42,-9],fier:[.86,1.7,1.35,1.2,0],cache:[1.1,.6,.5,1.1,-1],miam:[1,.45,.5,.9,1],defi:[.92,1.2,1.4,.9,0]};
const NIV={grogne:1.75,pierre:.65,stridule:3,rugit:.8,coasse:1.8,fantome:.55,croasse:1.9,meca:2.8,chante:.58,pepie:2,couine:.95,siffle:1.15};
function voix(k,hu='salut',o={}){if(!pret(o.p?40:0))return 0;const T=timbre(k),h=T.h,H=HUM[hu]||HUM.salut,st=o.st||0,t=C.currentTime+(o.at||0)+.01,out=sortie({bus:o.bus||'voix',v:(o.v??1)*.9*(NIV[T.fa]||1),pan:o.pan,pos:tete(o.pos),rev:o.rev??.26,gr:o.gr,sourd:o.sourd,vie:4}),gr=Math.pow(.88,st)*H[0]*(1+(R()-.5)*.05),D=H[1]*(1+st*.09),ru=H[2],pe=H[3];let n=0,q=t;
 const syl=(a,b)=>Math.max(1,a+Math.floor(h[2]*(b-a+.99))+H[4]),va=(i,x=.12)=>1+(hs(k,20+i)-.5)*x*2;
 const f3=(i,b)=>[b,b*mx(1,pe,.6)*va(i,.18),b*pe*va(i+3,.1)];
 switch(T.fa){
 case'grogne':{const b=mx(88,205,h[0])*gr,f1=mx(380,720,h[1]);n=syl(1,2);for(let i=0;i<n;i++){const d=mx(.26,.5,h[3])*D*(i?.7:1);gorge(q,{f:f3(i,b*(i?1.08:1)),d,src:[['sawtooth',1,.6],['square',.5,.25]],bru:.35*ru,rug:cl(.62*ru,0,.95),ruf:mx(20,38,h[4]),jit:.12,F:[[[f1*.75,f1*1.3,f1*.8],4,1],[[f1*2.3,f1*2.9,f1*2.1],6,.55],[[2500,3000,2300],7,.2]],v:.62,out});q+=d*.8}break}
 case'rugit':{const b=mx(46,98,h[0])*gr,d=mx(.75,1.25,h[3])*D,f1=mx(300,560,h[1]);gorge(q,{f:[b*.8,b*1.25*va(1),b*1.1,b*pe*.7],d,src:[['sawtooth',1,.7],['sawtooth',1.498,.3],['square',.5,.3]],bru:.8*ru,rug:cl(.8*ru,0,.98),ruf:mx(18,42,h[4]),jit:.25,a:.06,F:[[[f1*.6,f1*1.6,f1*1.2,f1*.5],3,1.1],[[f1*2,f1*3.6,f1*2.6,f1*1.6],4,.65],[[2100,3300,2400,1500],5,.35]],v:.72,out});boum(q,b*1.6,b*.8,d*.6,.35,out);q+=d;break}
 case'pepie':{const b=mx(1700,3900,h[0])*gr;n=syl(2,5);for(let i=0;i<n;i++){const d=mx(.045,.12,hs(k,30+i))*D,f=b*exp2(Math.round((hs(k,40+i)-.4)*9));osc(q,f,d,{cx:[[.5,f*mx(.7,1.5,hs(k,50+i))*pe],[1,f*mx(.75,1.2,h[5])]],v:.3,a:.006,fm:[h[6]>.5?2:.5,.35*ru,.5],out});if(h[7]>.6)osc(q,f*.5,d,{ty:'triangle',f2:f*.6,v:.1,out});q+=d+mx(.02,.09,h[4])}break}
 case'croasse':{const b=mx(210,420,h[0])*gr;n=syl(1,3);for(let i=0;i<n;i++){const d=mx(.2,.36,h[3])*D;gorge(q,{f:f3(i,b),d,src:[['sawtooth',1,.7],['square',1.01,.3]],bru:.6*ru,rug:.85,ruf:mx(45,80,h[4]),F:[[[900,1500,1000],4,1],[[2100,2700,1900],6,.7]],v:.5,out});q+=d+.06}break}
 case'couine':{const b=mx(480,980,h[0])*gr;n=syl(1,3);for(let i=0;i<n;i++){const d=mx(.1,.22,h[3])*D;gorge(q,{f:[b,b*1.5*pe*va(i,.2),b*1.15*pe],d,src:[['triangle',1,.8],['sawtooth',1,.25]],bru:.1,rug:.15*ru,ruf:44,vib:[mx(9,17,h[6]),.03],F:[[[b*1.3,b*2.3,b*1.5],3,1],[[2600,3400,2700],6,.4]],dir:.12,v:.5,out});q+=d+mx(.03,.08,h[4])}break}
 case'coasse':{const b=mx(85,190,h[0])*gr;n=syl(1,3);for(let i=0;i<n;i++){const d=mx(.14,.34,h[3])*D;gorge(q,{f:[b,b*1.15*pe,b*.9],d,src:[['sawtooth',1,.8]],rug:.97,ruf:mx(28,62,h[4]),ru2:1.4,F:[[[mx(380,700,h[1]),mx(600,980,h[1])],8,1.2],[[1500,1900],9,.6]],v:.62,out});q+=d+.07}break}
 case'siffle':{const d=mx(.45,.9,h[3])*D,b=mx(3800,7400,h[0]);nz(q,d,{f:b*.8,cx:[[.4,b*1.15],[1,b*.7]],q:2.2,v:.55,a:d*.25,ten:1,am:[mx(18,42,h[4]),.5*ru],out});if(h[6]>.4)nz(q+.05,d*.8,{c:'k',f:2600,q:2,v:.8,am:[mx(22,34,h[5]),1,'square'],out});gorge(q,{f:[70*gr,95*gr,60*gr],d:d*.8,src:[['sawtooth',1,.5]],bru:.5,rug:.6,ruf:24,F:[[[320,620,300],4,1]],v:.3,out});q+=d;break}
 case'stridule':{const b=mx(2500,5200,h[0])*gr;n=syl(2,5);for(let i=0;i<n;i++){const d=mx(.05,.15,h[3])*D;nz(q,d,{f:b,q:16,v:.9,am:[mx(60,150,h[4]),1,'square'],out});osc(q,b,d,{v:.11,vib:[mx(50,110,h[5]),.05*ru],out});q+=d+mx(.02,.06,h[6])}osc(t,b*.05+90,q-t,{ty:'sawtooth',vib:[mx(26,52,h[1]),.1],v:.08,lp:1500,out});break}
 case'bulle':{const b=mx(170,520,h[0])*gr;n=syl(2,6);for(let i=0;i<n;i++){const d=mx(.06,.15,hs(k,60+i))*D,f=b*mx(.8,1.7,hs(k,70+i));osc(q,f,d,{f2:f*mx(1.5,2.6,h[4])*pe,v:.4,a:.01,out});osc(q,f*2.02,d*.7,{f2:f*3.6,v:.09,out});q+=d*.8}gorge(t,{f:[b*.5,b*.75,b*.45*pe],d:Math.max(.3,(q-t)*1.1),src:[['triangle',1,.8],['sawtooth',1,.2]],rug:.4,ruf:13,F:[[[300,900,350],5,1.2]],v:.42,out});break}
 case'meca':{const b=mx(140,460,h[0])*gr;n=syl(2,4);const ga=[0,3,5,7,10,12];for(let i=0;i<n;i++){const d=mx(.05,.14,h[3])*D,f=b*exp2(ga[Math.floor(hs(k,80+i)*6)])*(i===n-1?pe:1);osc(q,f*2,d,{ty:'square',v:.14,lp:3600,fm:[mx(.5,3,h[4]),.8*ru,.6],out});q+=d+.025}osc(q,b*.6,.22*D,{ty:'sawtooth',f2:b*1.7*pe,v:.16,lp:1500,lq:6,out});nz(q,.2,{f:1900,f2:3400,q:4,v:.22,out});q+=.2;break}
 case'fantome':{const b=mx(190,430,h[0])*gr,d=mx(.8,1.3,h[3])*D,v1=[VOY.ou,VOY.a,VOY.o,VOY.i][Math.floor(h[1]*4)],v2=[VOY.a,VOY.ou,VOY.u][Math.floor(h[5]*3)];gorge(q,{f:[b*.9,b*1.2*pe,b*.75*pe],d,src:[['triangle',1,.7],['triangle',1.006,.6],['sawtooth',2,.1]],bru:.55,vib:[mx(4,7.5,h[4]),.028],a:d*.3,te:.5,F:[[[v1[0],v2[0],v1[0]],5,1],[[v1[1],v2[1],v1[1]],7,.6],[[3100,3600,2900],6,.2]],v:.55,out});q+=d;break}
 case'pierre':{const d=mx(.5,.9,h[3])*D,b=mx(38,70,h[0])*gr;gorge(q,{f:[b,b*1.3,b*pe],d,src:[['sawtooth',1,.8],['square',2.01,.3]],bru:1.1,rug:.9,ruf:mx(9,19,h[4]),jit:.3,F:[[[180,360,190],3,1.3],[[640,980,560],4,.7]],v:.75,out});grains(q+.05,d*.85,7,x=>corps(x,rr(500,1500),[[1,.05,1],[1.7,.03,.6]],.13,out));q+=d;break}
 case'creuse':{const d=mx(.45,.8,h[3])*D;gorge(q,{f:[mx(16,30,h[0]),mx(48,82,h[1])*gr,mx(20,32,h[4])],d,src:[['sawtooth',1,1]],F:[[[mx(520,900,h[5]),mx(700,1200,h[5])],12,1.3],[[1500,1900],14,1],[[2700,2500],14,.6]],v:.7,out});gorge(q+d*.3,{f:[120*gr,165*gr*pe,110*gr],d:d*.7,src:[['triangle',1,1]],bru:.4,F:[[[330,560,300],4,1]],v:.4,out});if(h[6]>.5)CP.feuille(q+d*.2,.3,out);q+=d;break}
 case'chante':{const b=mx(125,360,h[0])*gr,L=Object.values(VOY);n=syl(2,4);for(let i=0;i<n;i++){const d=mx(.1,.2,h[3])*D*(i===n-1?1.6:1),a=L[Math.floor(hs(k,90+i)*7)],c=L[Math.floor(hs(k,95+i)*7)],f=b*exp2([0,2,4,5,7,-3][Math.floor(hs(k,100+i)*6)]);gorge(q,{f:[f,f*1.06,f*(i===n-1?pe:.98)],d,src:[['sawtooth',1,.7],['triangle',1,.3]],bru:.12*ru,rug:.2*(ru-.4),ruf:32,vib:[5.6,.012],a:.018,te:.6,F:[[[a[0],c[0]],6,1],[[a[1],c[1]],8,.6],[[2900,3000],9,.2]],v:.6,out});q+=d*.95}break}
 case'chat':{const b=mx(300,560,h[0])*gr,d=mx(.4,.75,h[3])*D;if(hu==='colere'||hu==='defi'||hu==='fier'){gorge(q,{f:[b*.5,b*.75,b*.4],d:d*1.3,src:[['sawtooth',1,.8]],bru:1,rug:.8,ruf:34,F:[[[700,1500,800],4,1],[[2600,3400,2400],5,.7]],v:.6,out})}else{gorge(q,{f:[b*.85,b*1.45*pe,b*1.2,b*.8*pe],d,src:[['sawtooth',1,.6],['triangle',1,.5]],bru:.08,vib:[6,.014],a:.05,F:[[[420,1150,900,450],5,1],[[1900,2500,1700,1200],7,.7],[[3500,3900,3300,3000],8,.25]],v:.55,out});if(hu==='content')gorge(q+d,{f:[52,58,50],d:.7,src:[['sawtooth',1,.6]],bru:.7,rug:1,ruf:25,F:[[[260,340,260],3,1]],v:.4,out})}q+=d;break}
 case'instru':q=t+instru(T,t,gr,D,pe,out);break;
 default:{/* objets vivants : ils tintent, puis une petite voix sort de l’intérieur */const m=ELB[T.e];CP[CP[m]?m:'bois'](q,.32,out);n=syl(1,3);const b=mx(300,820,h[0])*gr,L=Object.values(VOY);q+=.06;for(let i=0;i<n;i++){const d=mx(.08,.17,h[3])*D,a=L[Math.floor(hs(k,90+i)*7)];gorge(q,{f:[b,b*1.2*va(i,.3),b*pe],d,src:[['square',1,.4],['triangle',1,.6]],rug:.25*ru,ruf:50,F:[[[a[0]*1.3,a[0]*1.6],5,1],[[a[1]*1.2,a[1]*1.1],8,.7]],dir:.05,v:.5,out});if(h[6]>.45)corps(q,b*3.1,[[1,.16,1],[2.76,.1,.4]],.09,out);q+=d+.03}}}
 /* son élément se glisse dans sa voix */
 const m=ELB[T.e];if(hu!=='cache'&&hu!=='miam'){if(st>1||hu==='fier'||hu==='colere')CP[m]&&CP[m](t+.03,.2+st*.05,out);else texture(m,t,Math.max(.3,q-t),.11,out,0)}
 if(st>2&&(hu==='fier'||hu==='defi')){boum(t,95,38,.8,.4,out);const b=mx(80,130,h[0]);choeur(t+.08,[b,b*1.5,b*2],1.4,.12,out,'o',.2)}return q-t}
function instru(T,t,gr,D,pe,out){const h=T.h,b=mx(170,330,h[0])*gr,ga=h[1]>.5?[0,3,5,7,10,12,15]:[0,2,4,7,9,12,14],n=3+Math.floor(h[2]*3),no=i=>b*exp2(ga[Math.floor(hs(T.k,110+i)*7)])*(i===n-1?pe:1),d=mx(.09,.18,h[3])*D;
 for(let i=0;i<n;i++){const q=t+i*d,f=no(i),l=i===n-1?d*3.5:d*1.3;switch(T.p){
 case'piano':osc(q,f*2,l+.3,{v:.24,a:.002,fm:[1,1.4,.05,.5],out});osc(q,f*4,l*.5,{v:.07,out});break;
 case'violon':osc(q,f*2,l,{ty:'sawtooth',v:.16,a:.05,ten:1,vib:[5.8,.012,.08],lp:3800,out});nz(q,l,{f:f*6,q:3,v:.03,out});break;
 case'saxo':gorge(q,{f:[f*.94,f,f*.98],d:l,src:[['sawtooth',1,.8],['square',1,.2]],bru:.15,rug:.18,ruf:30,vib:[5.2,.014],F:[[[700,1100],3,1],[[1700,2100],5,.6]],dir:.1,v:.5,out});break;
 case'tambours':i%2?nz(q,.13,{f:1900,q:.7,v:.5,out}):boum(q,150-i*12,60,.2,.6,out);if(i===n-1)nz(q,.7,{ty:'highpass',f:6200,q:.5,v:.22,out});break;
 case'enceinte':osc(q,b*.5,l,{ty:'sawtooth',v:.4,lp:220+i*260,lp2:2200-i*300,lq:11,sat:1,out});break;
 case'vinyle':nz(q,d*.8,{c:'r',f:i%2?700:2300,f2:i%2?2600:600,q:3.2,v:.6,out});osc(q,f*(i%2?1:2.6),d*.8,{ty:'sawtooth',f2:f*(i%2?2.6:1),v:.1,lp:2500,out});break;
 default:osc(q,f*2,l,{ty:'square',v:.13,lp:5200,out});osc(q,f*4,l*.4,{ty:'square',v:.05,out})}}return n*d}

/* ---------- jouer ---------- */
const pret=(m=60)=>C&&(hors||C.state==='running')&&(hors||typeof S==='undefined'||!S.mute)&&nb<70+m,maint=()=>C.currentTime+.006;
/* une matière qu’on touche, dans la bonne direction */
const touche=(m,v=.7,o={})=>{if(!pret(0))return;const b=CP[m]?m:matD(m,o.ma);CP[b](maint()+(o.at||0),v,sortie({pan:o.pan,pos:tete(o.pos),rev:o.rev??.25,sourd:o.sourd,bus:o.bus,vie:2}))};
const frotte=(m,d=.5,v=.5,o={})=>{if(!pret(-20))return;const b=CP[m]||TX[m]?m:matD(m,o.ma);texture(b,maint()+(o.at||0),d,v,sortie({pan:o.pan,pos:tete(o.pos),rev:o.rev??.2,vie:d+1}),o.up?1:0)};

/* ---------- l’interface : du bois, de la peau, du verre, jamais deux fois pareil ---------- */
const UI={
 clic(t,o){const f=un([410,440,466,494]);osc(t,f,.07,{f2:f*.72,v:.34,out:o});corps(t,f*3.1,[[1,.03,1],[2.6,.014,.5]],.16,o);nz(t,.008,{f:3400,q:.8,v:.25,out:o})},
 tac(t,o){corps(t,rr(900,1080),[[1,.028,1],[2.7,.014,.5]],.24,o);nz(t,.006,{f:4200,q:.8,v:.2,out:o})},
 onglet(t,o){nz(t,.07,{f:2200,f2:5200,q:1.4,v:.16,out:o});bois1(t+.012,587,.2,o,.18)},
 ouvre(t,o){nz(t,.2,{c:'r',f:600,f2:2600,q:1.1,v:.4,a:.05,out:o});bois1(t+.03,392,.2,o,.22);bois1(t+.09,587,.18,o,.26)},
 ferme(t,o){nz(t,.16,{c:'r',f:2200,f2:500,q:1.1,v:.32,a:.02,out:o});bois1(t+.02,523,.16,o,.16);bois1(t+.07,349,.18,o,.2)},
 refus(t,o){for(let i=0;i<2;i++){osc(t+i*.095,150,.085,{f2:112,v:.42,sat:1,lp:900,out:o});nz(t+i*.095,.03,{c:'r',f:500,q:1,v:.35,out:o})}},
 prend(t,o){osc(t,240,.12,{f2:520,v:.28,out:o});nz(t,.09,{c:'r',f:900,f2:2600,q:1.2,v:.22,out:o});corps(t+.03,1240,[[1,.05,1]],.12,o)},
 pose(t,o){boum(t,150,62,.18,.62,o);CP.terre(t+.01,.4,o);CP.bois(t+.015,.34,o);grains(t+.06,.25,5,q=>nz(q,.03,{f:rr(1500,4200),q:1.5,v:.1,out:o}))},
 tourne(t,o){for(let i=0;i<4;i++)corps(t+i*.032,980+i*70,[[1,.018,1],[2.3,.01,.5]],.26,o)},
 achat(t,o){CP.or(t,.75,o);cloche(t+.09,1568,.6,.12,o,1.2);cloche(t+.17,2093,.75,.12,o,1.2);bois1(t,330,.2,o,.12)},
 vend(t,o){for(let i=0;i<9;i++)corps(t+i*.036+R()*.012,rr(2300,3600)*(1+i*.02),[[1,.22,1],[1.505,.16,.5]],.085,o);boum(t,140,80,.09,.3,o)},
 fruit(t,o){osc(t,300,.09,{f2:760,v:.34,out:o});nz(t,.05,{c:'r',f:1300,q:1.6,v:.35,out:o});for(let i=0;i<4;i++)bois1(t+.07+i*.055,[523,659,784,1047][i],.15,o,.24)},
 graine(t,o){grains(t,.22,6,q=>nz(q,.026,{c:'r',f:rr(600,1600),q:1.6,v:.34,out:o}));osc(t+.16,330,.12,{f2:620,v:.2,out:o})},
 piece(t,o,i=0){corps(t,1980*exp2([0,2,4,7,9,12,14,16][i%8]),[[1,.2,1],[1.505,.13,.5],[2.6,.06,.25]],.11,o)},
 bravo(t,o){[523,659,784,1047].forEach((f,i)=>{bois1(t+i*.085,f,.26,o,.5);cloche(t+i*.085,f*2,.5,.05,o,1.2)});nz(t+.25,.6,{ty:'highpass',f:7200,q:.6,v:.05,a:.1,out:o})},
 petitbravo(t,o){[659,784,1047].forEach((f,i)=>bois1(t+i*.07,f,.24,o,.36));cloche(t+.21,2093,.5,.05,o)},
 niveau(t,o){boum(t,110,50,.4,.5,o);[[392,494,587],[440,554,659],[523,659,784,1047]].forEach((a,i)=>cuivre(t+[0,.17,.34][i],a,[.17,.17,1.1][i],.36,o));for(let i=0;i<12;i++)cloche(t+.36+i*.045,[1047,1319,1568,2093,2637,3136][i%6],.6,.035,o,1.5);nz(t+.34,1.3,{ty:'highpass',f:5600,q:.5,v:.14,out:o})},
 etoile(t,o){boum(t,130,56,.3,.4,o);for(let i=0;i<7;i++)cloche(t+i*.06,784*exp2([0,4,7,12,16,19,24][i]),.9,.08,o,1.8);nz(t,.5,{f:2600,f2:9000,q:2,v:.16,a:.3,out:o})},
 cadeau(t,o){grains(t,.32,14,q=>nz(q,rr(.008,.035),{f:rr(1800,6000),q:1.7,v:rr(.2,.5),out:o}));boum(t+.33,190,80,.12,.5,o);for(let i=0;i<8;i++)cloche(t+.36+i*.05,[1047,1319,1568,1976,2093,2637,3136,3951][i],.7,.055,o,1.6)},
 caisse(t,o){nz(t,.07,{c:'r',f:1500,q:1,v:.4,out:o});corps(t+.07,2350,[[1,.9,1],[2.02,.6,.4],[3.01,.35,.25]],.2,o);UI.vend(t+.1,o)},
 page(t,o){nz(t,.17,{f:2600,f2:4800,q:1,v:.2,a:.05,out:o});CP.papier(t+.05,.2,o)},
 coeur(t,o){boum(t,92,58,.16,.7,o);boum(t+.17,82,50,.2,.5,o)},
 bave(t,o){osc(t,rr(480,620),.045,{ty:'triangle',v:.12,out:o})},
 chut(t,o){osc(t,330,.28,{f2:165,v:.2,ty:'triangle',out:o});nz(t,.25,{c:'r',f:900,f2:300,q:1,v:.2,out:o})},
 appareil(t,o){corps(t,2600,[[1,.012,1]],.4,o);nz(t,.03,{f:3800,q:1,v:.5,out:o});nz(t+.07,.035,{f:2600,q:1,v:.4,out:o})},
 alarme(t,o){for(let i=0;i<4;i++){osc(t+i*.17,i%2?660:880,.15,{ty:'square',v:.16,lp:2600,out:o});cloche(t+i*.17,i%2?1320:1760,.25,.05,o,1.2)}boum(t,120,60,.2,.4,o)},
 soin(t,o){for(let i=0;i<6;i++)cloche(t+i*.08,523*exp2([0,4,7,11,12,16][i]),.8,.07,o,1);nz(t,.8,{f:1800,f2:6200,q:2.5,v:.1,a:.4,out:o})}
};
const ui=(n,...a)=>{if(!pret(0)||!UI[n])return;const x=C.currentTime;if(n==='clic'&&x-(ui.t||0)<.045)return;ui.t=x;UI[n](maint(),sortie({bus:'ui',rev:/bravo|niveau|etoile|soin|cadeau/.test(n)?.3:.07,vie:3}),...a)};

/* ---------- la chasse ---------- */
/* il est caché : on l’entend respirer et bouger là où il est vraiment */
let ant=null;
function antre(k,dir,c,cs,dt){if(!pret(20)||!k){if(ant){ant.g.gain.setTargetAtTime(.0001,C.currentTime,.08);const a=ant;ant=null;setTimeout(()=>{try{a.s.forEach(x=>x.stop());a.p.disconnect()}catch(e){}},500)}return}
 const T=timbre(k),t=C.currentTime;if(!ant||ant.k!==k){if(ant)antre(null);const p=C.createPanner();p.panningModel='HRTF';p.distanceModel='linear';p.rolloffFactor=0;const g=gain(.0001,p);p.connect(BUS.fx);p.connect(gain(.35,REV));const s=C.createBufferSource();s.buffer=NZ.r;s.loop=true;const f=filtre('bandpass',mx(260,680,T.h[1]),1.4),a=gain(.5);s.connect(f);f.connect(a);a.connect(g);const l=C.createOscillator(),lg=gain(.5,a.gain),lf=gain(260,f.frequency);l.frequency.value=mx(.55,1.25,T.h[0]);l.connect(lg);l.connect(lf);const o=C.createOscillator(),og=gain(.22,g);o.type='sawtooth';o.frequency.value=mx(38,74,T.h[2]);const ol=filtre('lowpass',240,2,a);o.connect(ol);s.start(t,R()*2);l.start();o.start();ant={k,g,p,s:[s,l,o],n:.8,l,c:0,cs}}
 const A=ant;A.vu=t;pose(A.p,tete(dir));A.c+=(c-A.c)*Math.min(1,dt*8);A.g.gain.setTargetAtTime(.05+A.c*A.c*.85,t,.05);A.l.frequency.setTargetAtTime(mx(.55,1.25,T.h[0])*(1+A.c*1.3),t,.2);A.n-=dt*(.35+A.c*1.6);if(A.n<0){A.n=rr(.5,1.1);const q=R();if(q<.55)touche(cs,.12+A.c*.4,{pos:dir,sourd:900+A.c*5200});else if(q<.85)frotte(cs,rr(.18,.5),.14+A.c*.45,{pos:dir});else voix(k,'cache',{pos:dir,v:.1+A.c*.5,sourd:500+A.c*3400})}}
/* il sort : chaque façon de sortir a son bruit */
function surgit(sty,cs,k,pos,ht=1){if(!pret(30))return;const t=maint(),o=sortie({pos:tete(pos),rev:.35,vie:4}),b=CP[cs]?cs:matD(cs);
 antre(null);if(sty==='jaillit'){texture(b,t,.32,.7,o,1);nz(t+.26,.4,{c:'r',f:400,f2:2600,q:.9,v:.8,a:.06,out:o});CP[b](t+.3,1.1,o);boum(t+.3,140,46,.42,.9,o)}
 else if(sty==='grimpe'){[.08,.2,.72,.84,1.36,1.48].forEach((q,i)=>{CP[b](t+q+R()*.03,.45+i*.08,o);nz(t+q,.07,{f:3200,f2:1200,q:2,v:.35,out:o})});boum(t+1.72,130,55,.25,.6,o)}
 else if(sty==='guette'){grains(t,.45,4,q=>CP[b](q,.3,o));CP[b](t+1.08,.35,o);CP[b](t+1.46,.95,o);nz(t+1.44,.3,{c:'r',f:700,f2:3000,q:1,v:.7,out:o})}
 else if(sty==='perce'){texture(b,t,1,.9,o,1);osc(t,52,1,{ty:'sawtooth',f2:110,v:.28,a:.7,sat:1,lp:600,out:o});CP[b](t+.9,1.1,o);boum(t+.9,120,42,.5,.9,o)}
 else{osc(t,140,.8,{ty:'sawtooth',f2:620,v:.2,vib:[17,.12],lp:2200,out:o});nz(t,.85,{c:'r',f:500,f2:3600,q:1.5,v:.8,a:.5,am:[13,.8,'sine',34],out:o});CP[b](t+.7,1,o);boum(t+.7,150,52,.35,.8,o)}}
/* la rareté s’entend tout de suite */
function presage(r,at=0){if(!pret(30))return;const t=maint()+at,o=sortie({rev:.2,gr:.35+r*.08,vie:6});
 if(r===1){bois1(t,523,.3,o,.4);bois1(t+.09,784,.3,o,.5)}
 if(r===2){[392,523,659,784].forEach((f,i)=>bois1(t+i*.07,f,.26,o,.5));nz(t,.7,{c:'r',f:500,cx:[[.5,2400],[1,700]],q:1.6,v:.35,a:.3,out:o})}
 if(r===3){[1175,1397,1760,2349].forEach((f,i)=>corps(t+i*.06,f,[[1,1.3,1],[2.32,.7,.4]],.13,o));CP.glace(t,.6,o);boum(t,120,46,.5,.5,o)}
 if(r===4){boum(t,105,34,.9,.95,o);tonnerre(t+.05,1.4,.7,o);choeur(t+.1,[147,220,294,349],1.7,.3,o,'a',.15)}
 if(r===5){boum(t,98,34,1,.95,o);cuivre(t+.02,[131,196,262,330,392],1.6,.5,o);choeur(t+.1,[262,392,523,659],2.3,.32,o,'a',.25);for(let i=0;i<10;i++)cloche(t+.15+i*.06,1047*exp2([0,4,7,12,16][i%5]),1,.035,o,1.6)}
 if(r===6){osc(t,1800,.9,{f2:46,v:.3,sat:1,lp:2600,out:o});boum(t+.75,92,28,1.6,1.1,o);choeur(t+.7,[110,165,220,277,330,415],3,.4,o,'o',.3);nz(t+.5,2.2,{f:700,cx:[[.4,6200],[1,1400]],q:3.5,v:.4,a:.6,out:o});for(let i=0;i<14;i++)cloche(t+.8+i*.085,rr(900,3400),1.6,.03,o,5)}}
/* ---------- un petit thème par rareté : on la reconnaît les yeux fermés ---------- */
let TH=null;const mi=m=>440*Math.pow(2,(m-69)/12);
function coupeTheme(d=.25){if(!TH)return;const g=TH.gain,t=C.currentTime;g.cancelScheduledValues(t);g.setValueAtTime(g.value,t);g.linearRampToValueAtTime(0,t+d);if(TH.q)TH.q.length=0;TH=null}
const cordes=(t,fs,d,v,o,a=.12)=>{for(const f of fs)for(const de of[-8,7])osc(t,f,d,{ty:'sawtooth',de,v:v/fs.length*.55,a,ten:1,r:d*.35,lp:Math.min(5200,f*5),lp2:Math.min(3600,f*3),lg:1,vib:[5.3,.004,.3],out:o})},
 kali=(t,f,v,o)=>{corps(t,f,[[1,1.1,1],[2.99,.3,.16],[5.8,.12,.1]],v,o);nz(t,.01,{f:3000,q:1,v:v*.5,out:o})},
 taiko=(t,v,o,f=96)=>{boum(t,f,f*.42,.42,v,o);nz(t,.09,{c:'m',f:420,q:.7,v:v*.9,out:o})},
 cym=(t,d,v,o)=>nz(t,d,{ty:'highpass',f:5200,q:.5,v,out:o}),
 montee=(t,d,v,o)=>nz(t,d,{c:'r',f:400,cx:[[.6,2400],[1,8200]],q:1.2,v,a:d*.92,out:o});
function theme(r,at=0){if(!pret(40))return;coupeTheme(.12);const t=maint()+at,o=sortie({rev:.16+r*.02,gr:.1+r*.075,vie:14});TH=o;silence([0,1.5,2.5,3.5,5,7,9][r]);const F0=o.q=[];if(!hors){FILE=F0;const iv=setInterval(()=>{const n=C.currentTime+.4;let k=0;for(let i=0;i<F0.length;i++){const e=F0[i];if(e[0]<n){if(e[0]>C.currentTime-.2)e[1](...e[2])}else F0[k++]=e}F0.length=k;if(!k)clearInterval(iv)},90)}try{const M=(b,l,fn)=>{for(const[q,m,d,v]of l)fn(t+q*b,m,(d??1)*b,v??1)};
 if(r===1){const b=.115;M(b,[[0,72],[1,76],[2,79],[4,84,1,1.2],[6,81],[7,83],[8,84,2,1.35]],(q,m,d,v)=>{bois1(q,mi(m),.3*v,o,.4);bois1(q,mi(m-12),.14*v,o,.5)});M(b,[[0,48],[4,43],[8,48]],(q,m)=>osc(q,mi(m),.26,{ty:'triangle',v:.3,a:.004,out:o}));CP.fete(t+8*b,.35,o)}
 if(r===2){const b=.125;M(b,[[0,67],[1,71],[2,74],[3,79,1,1.1],[5,78],[6,79],[7,83,1,1.2],[9,81],[10,79],[11,81],[12,86,3,1.4]],(q,m,d,v)=>{kali(q,mi(m),.24*v,o);osc(q,mi(m+12),.35,{v:.035*v,out:o})});M(b,[[0,43,4],[4,48,4],[8,50,4],[12,43,5]],(q,m,d)=>{osc(q,mi(m),d,{ty:'triangle',v:.26,a:.01,out:o});cordes(q,[mi(m+12),mi(m+19),mi(m+24)],d*1.1,.16,o)});for(let i=0;i<13;i++)nz(t+i*b,.04,{ty:'highpass',f:6500,q:.6,v:i%4===2?.12:.05,out:o});CP.feuille(t+12*b,.6,o)}
 if(r===3){const b=.13;const A=[74,81,85,88,86,81,78,81,76,83,86,90,88,83,79,83,81,85,88,93];A.forEach((m,i)=>corps(t+i*b,mi(m),[[1,1.2,1],[2.32,.6,.35],[4.25,.25,.1]],.105+i*.002,o));M(b,[[0,38,8],[8,40,8],[16,45,9]],(q,m,d)=>{osc(q,mi(m),d,{ty:'triangle',v:.34,a:.02,out:o});cordes(q,[mi(m+24),mi(m+28),mi(m+31)],d,.24,o,.25)});M(b,[[0,0],[6,0],[8,0],[14,0],[16,0]],q=>taiko(q,.45,o,110));M(b,[[4,0],[12,0]],q=>nz(q,.16,{f:1900,q:.7,v:.3,out:o}));montee(t+11*b,5*b,.22,o);const e=t+16*b;cym(e,1.8,.2,o);M(b,[[16,86,4,1],[18,90,4,1],[20,93,10,1.2]],(q,m,d,v)=>{cloche(q,mi(m),1.8,.13*v,o,1.6);osc(q,mi(m),d,{ty:'triangle',v:.07,a:.02,vib:[5.6,.007,.2],out:o})});CP.glace(e+4*b,.7,o)}
 if(r===4){const b=.15,B=[38,38,41,38,43,38,46,45];for(let i=0;i<26;i++){const m=B[i%8]-(i>15&&i<24?2:0);osc(t+i*b,mi(m),b*.92,{ty:'sawtooth',v:.2,a:.004,sat:1,lp:900+i*50,lp2:300,out:o});cordes(t+i*b,[mi(m+24)],b*.9,.13,o,.01)}M(b,[[0,0,0,1],[3,0,0,.6],[4,0,0,.8],[6,0,0,.6],[8,0,0,1],[11,0,0,.6],[12,0,0,.8],[14,0,0,.7],[15,0,0,.7],[16,0,0,1],[19,0,0,.6],[20,0,0,.8],[22,0,0,.8],[23,0,0,.8],[24,0,0,1.25]],(q,m,d,v)=>taiko(q,v*.85,o,92));M(b,[[4,0],[12,0],[20,0]],q=>nz(q,.2,{f:1700,q:.6,v:.42,out:o}));
  M(b,[[0,62,3],[3,69,3],[6,70,2],[8,69,4],[12,65,2],[14,67,2],[16,69,3],[19,72,3],[22,73,2],[24,74,9,1.2]],(q,m,d,v)=>cuivre(q,[mi(m),mi(m-12)],d*1.06,.36*v,o));choeur(t+8*b,[mi(57),mi(62),mi(65)],8*b,.26,o,'o',.3);choeur(t+16*b,[mi(57),mi(60),mi(65)],8*b,.32,o,'a',.2);const e=t+24*b;montee(e-5*b,5*b,.32,o);cym(e,2.6,.32,o);choeur(e,[mi(62),mi(66),mi(69),mi(74)],2,.46,o,'a',.08);cordes(e,[mi(38),mi(50),mi(54),mi(57)],2,.5,o,.02)}
 if(r===5){const b=.145,Q=[[0,67,1.5],[1.5,67,.5],[2,72,3,1.1],[5,67,1],[6,76,3,1.1],[9,74,.5],[9.5,72,.5],[10,74,2],[12,77,2],[14,79,2],[16,81,3,1.15],[19,79,1],[20,77,1],[21,76,1],[22,79,2],[24,84,12,1.35]];for(let i=0;i<8;i++)boum(t+i*.03,120,70,.1,.14+i*.05,o);M(b,Q,(q,m,d,v)=>{cuivre(q,[mi(m),mi(m-5),mi(m-12)],d*1.04,.46*v,o);if(d>=2)cordes(q,[mi(m+12)],d,.14,o)});
  M(b,[[0,48,6,[60,64,67]],[6,45,4,[57,60,64]],[10,43,4,[55,62,67]],[14,41,2,[57,60,65]],[16,41,4,[57,60,65]],[20,43,4,[55,59,65]],[24,36,12,[60,64,67,72]]],(q,m,d,ac)=>{osc(q,mi(m),d,{ty:'sawtooth',v:.2,a:.01,ten:1,lp:700,lp2:260,out:o});osc(q,mi(m-12),d,{v:.24,a:.02,out:o});cordes(q,ac.map(mi),d*1.05,.38,o,.05)});M(b,[[0,0,0,1],[2,0,0,.9],[5,0,0,.5],[6,0,0,.9],[9,0,0,.4],[10,0,0,.8],[12,0,0,.7],[14,0,0,.8],[16,0,0,1],[19,0,0,.5],[20,0,0,.8],[21,0,0,.6],[22,0,0,.7],[23,0,0,.8],[24,0,0,1.3]],(q,m,d,v)=>taiko(q,v*.8,o,100));for(let i=0;i<16;i++)nz(t+(20+i*.25)*b,.05,{f:2400,q:.6,v:.06+i*.022,out:o});
  const e=t+24*b;montee(e-6*b,6*b,.3,o);cym(t,1.4,.24,o);cym(t+16*b,1.6,.2,o);cym(e,3.4,.4,o);choeur(t+10*b,[mi(62),mi(67),mi(71)],6*b,.24,o,'a',.3);choeur(e,[mi(60),mi(64),mi(67),mi(72),mi(76)],2.8,.5,o,'a',.1);for(let i=0;i<20;i++)cloche(e+.08+i*.07,mi(84+[0,4,7,12,7,4][i%6]+(i>11?12:0)),1.2,.035,o,1.5);M(b,[[28,79,2],[30,84,2],[32,88,5]],(q,m,d)=>cloche(q,mi(m),2,.12,o,1.8))}
 if(r===6){const b=.17,O=[40,40,47,40,48,40,47,43],L=[[0,64],[8,60],[16,57],[24,59]];for(let i=0;i<32;i++){const m=O[i%8]-[0,4,7,5][i>>3];osc(t+i*b,mi(m),b*.95,{ty:'sawtooth',v:.17,a:.004,sat:1,lp:600+i*60,lp2:240,out:o});cordes(t+i*b,[mi(m+24)],b*.85,.12+i*.002,o,.008);if(i>7)cloche(t+i*b,mi([76,79,83,88][i%4]+(i>15?12:0)-[0,4,7,5][i>>3]),.7,.022,o,2.4)}
  for(const[q,m]of L){choeur(t+q*b,[mi(m-12),mi(m-5),mi(m),mi(m+3)],8.4*b,.36+q*.005,o,q>8?'a':'o',.12);osc(t+q*b,mi(m-24),8*b,{v:.28,a:.02,out:o})}
  M(b,[[0,0,0,1.1],[3,0,0,.6],[6,0,0,.8],[8,0,0,1.1],[11,0,0,.6],[13,0,0,.6],[14,0,0,.8],[16,0,0,1.1],[18,0,0,.6],[19,0,0,.6],[22,0,0,.8],[24,0,0,1.1],[26,0,0,.7],[27,0,0,.7],[28,0,0,.9],[29,0,0,.8],[30,0,0,1],[31,0,0,1],[32,0,0,1.5]],(q,m,d,v)=>taiko(q,v*.85,o,84));M(b,[[4,0],[12,0],[20,0],[28,0]],q=>{nz(q,.3,{f:1500,q:.5,v:.5,out:o});boum(q,170,80,.16,.5,o)});
  M(b,[[8,71,3],[11,72,1],[12,71,2],[14,67,2],[16,69,3],[19,71,1],[20,72,2],[22,76,2],[24,75,4],[28,78,2],[30,81,2],[32,80,14,1.3]],(q,m,d,v)=>cuivre(q,[mi(m),mi(m-12)],d*1.05,.42*v,o));const e=t+32*b;montee(e-8*b,8*b,.42,o);cym(t,2,.25,o);cym(e,4,.45,o);
  /* la lumière : tout passe en majeur */choeur(e,[52,59,64,68,71,76].map(mi),3.6,.62,o,'a',.06);cordes(e,[40,52,56,59,64].map(mi),3.4,.55,o,.02);osc(e,mi(28),3,{v:.34,a:.01,out:o});for(let i=0;i<26;i++)cloche(e+.1+i*.075,mi(88+[0,4,7,11,12,16][i%6]),1.7,.03,o,3);M(b,[[36,83,3],[39,88,3],[42,92,6]],(q,m)=>cloche(q,mi(m),2.6,.13,o,2))}}finally{FILE=null}}
/* l’ouverture : ça monte, ça monte, ça s’arrête… */
const PACK={
 entre(){if(!pret())return;coupeTheme(.2);const t=maint(),o=sortie({rev:.3,vie:3});nz(t,.42,{c:'r',f:3200,f2:500,q:1.1,v:.6,a:.3,out:o});osc(t,900,.4,{f2:180,ty:'triangle',v:.12,out:o})},
 pose(){if(!pret())return;const t=maint(),o=sortie({rev:.3,gr:.2,vie:3});boum(t,150,48,.35,.95,o);CP.papier(t,.8,o);corps(t,1320,[[1,.5,1],[2.4,.3,.4]],.1,o)},
 cran(n,r){if(!pret(6))return;const t=maint(),o=sortie({rev:.22,gr:.08*n,vie:4}),R0=[0,60,64,67,71,74,79][n];boum(t,130-n*8,44,.24+n*.04,.8+n*.06,o);nz(t,.22+n*.05,{c:'r',f:900+n*300,f2:300,q:.8,v:.55+n*.08,out:o});[0,7,12,16].slice(0,2+(n>1)+(n>3)).forEach((k,i)=>cloche(t+i*.045,mi(R0+12+k),.9+n*.12,.13,o,1.3+n*.2));cordes(t,[mi(R0-12),mi(R0),mi(R0+(n>3?3:4))],.7+n*.08,.2+n*.04,o,.02);
  if(n===2)CP.feuille(t,.4,o);if(n===3)CP.glace(t+.03,.7,o);if(n===4){CP.foudre(t,.7,o);nz(t,.9,{c:'m',f:180,q:.6,v:1.2,out:o})}if(n===5){cuivre(t,[mi(55),mi(62),mi(67),mi(74)],.8,.5,o);cym(t,1.3,.24,o)}if(n===6){choeur(t,[mi(52),mi(59),mi(64),mi(67)],1.2,.5,o,'a',.04);tonnerre(t,1.3,.7,o)}
  /* la note suivante se fait attendre */osc(t+.12,mi(R0),.75,{ty:'sawtooth',f2:mi(R0+(n<r?5:7)),v:.05+n*.012,a:.6,lp:700+n*500,vib:[11+n*2,.012],out:o})},
 noir(r){if(!pret(6))return;const t=maint(),d=[.8,1,1.35][r-4],o=sortie({rev:.3,gr:.4,vie:4});nz(t,d,{c:'r',f:7000,f2:300,q:1.2,v:.55,a:d*.9,out:o});osc(t,70,d,{ty:'sawtooth',f2:34,v:.2,sat:1,lp:300,out:o});osc(t+d*.35,1900,d*.62,{f2:5200,v:.03,a:d*.55,out:o})},
 coeur(u){if(!pret(-10))return;const t=maint(),o=sortie({rev:.2,vie:2});boum(t,72+u*14,40,.2,.8+u*.3,o);boum(t+.13,64+u*12,38,.17,.5+u*.2,o)},
 boum(r){if(!pret(10))return;const t=maint(),o=sortie({rev:.35,gr:.15+r*.08,vie:6});boum(t,150-r*10,30,.5+r*.2,1+r*.05,o);nz(t,.35+r*.12,{c:'r',f:2600,f2:200,q:.6,v:.9,out:o});CP.verre(t,.5+r*.08,o);if(r>3)tonnerre(t,1.2+r*.2,.8,o)},
 tic(k){if(!pret(-5))return;const t=maint();osc(t,900+k*1500,.035,{ty:'triangle',v:.09,out:sortie({bus:'ui',rev:.05,vie:1})})},
 compte(r){if(!pret())return;const t=maint(),o=sortie({bus:'ui',rev:.2,vie:2});[79,84,88].forEach((m,i)=>cloche(t+i*.05,mi(m),.6,.12,o,1.4))},
 fini(f){if(!pret(6))return;const t=maint(),o=sortie({rev:.3,gr:.1*f,vie:4});CP.papier(t,.8,o);boum(t,180,70,.18,.7,o);for(let i=0;i<4+f*3;i++)cloche(t+.04+i*.055,mi(84+[0,2,4,7,9,12][i%6]+(i>5?12:0)),.9,.06+f*.01,o,1.4)}};
function tonnerre(t,d,v,o){for(let i=0;i<5;i++)nz(t+i*rr(.012,.045),rr(.02,.06),{ty:'highpass',f:rr(1400,3200),q:.6,v:v*(1-i*.13),out:o});nz(t+.04,d,{c:'m',f:520,f2:90,q:.5,v:v*2,a:.02,out:o});nz(t+.2,d*1.2,{c:'m',f:200,f2:70,q:.7,v:v*1.6,a:.25,am:[7,.6],out:o})}

/* ---------- la carte ---------- */
const CARTE={
 lance(v=1,ef=0,pan=0){if(!pret())return;const t=maint(),o=sortie({pan,v:2.6,rev:.2,vie:2}),d=cl(.62-v*.07,.24,.6);nz(t,d,{c:'r',f:700+v*260,cx:[[.3,2200+v*900],[1,600]],q:1.3,v:.7,a:.04,am:[mx(22,46,cl(v/5,0,1))*(1+Math.abs(ef)*.8),.75,'triangle',18],out:o});osc(t,320,d,{f2:900+v*120,v:.09,out:o});CP.papier(t,.35,o);if(Math.abs(ef)>.2)osc(t,700,d,{ty:'triangle',f2:1500,vib:[26,.09],v:.06,out:o})},
 touche(n,pos){if(!pret())return;const t=maint(),o=sortie({pos:tete(pos),rev:.3,vie:3});CP.papier(t,.7,o);boum(t,190+n*20,70,.16,.75,o);if(n)[784,988,1319].slice(0,n).forEach((f,i)=>cloche(t+.03+i*.055,f,.55,.12,o,1.6));if(n===3){nz(t,.5,{f:2600,f2:9000,q:1.6,v:.26,a:.02,out:o});cloche(t+.2,2637,1,.1,o,1.2)}},
 /* le monstre est aspiré : sa voix part avec lui */
 aspire(k,r,d=.8){if(!pret(30))return;const t=maint(),T=timbre(k),b=mx(180,420,T.h[0]),o=sortie({rev:.3,gr:.2,vie:3});nz(t,d,{c:'r',f:300,cx:[[.6,1800],[1,5200]],q:2.2,v:.95,a:d*.75,am:[9,.5,'sine',46],out:o});gorge(t,{f:[b*1.3,b*1.9,b*3.4],d,src:[['sawtooth',1,.6],['triangle',2,.3]],bru:.3,rug:.5,ruf:22,ru2:2.4,F:[[[500,1100,2600],4,1],[[1500,2500,4600],6,.5]],v:.42,te:.8,out:o});osc(t,70+r*6,d,{ty:'sawtooth',f2:260+r*40,v:.2,a:d*.8,sat:1,lp:500,lp2:2600,out:o});boum(t+d,170,50,.22,.95,o);CP.papier(t+d,.6,o);nz(t+d-.02,.05,{ty:'highpass',f:3000,q:.7,v:.7,out:o})},
 tombe(){if(!pret())return;const t=maint(),o=sortie({rev:.25,vie:2});CP.papier(t,.4,o);CP.bois(t,.3,o)},
 ratee(cs){if(!pret())return;const t=maint(),o=sortie({rev:.25,vie:2});CP.papier(t,.3,o);CP[matD(cs)](t,.35,o)},
 renvoi(){if(!pret())return;const t=maint(),o=sortie({rev:.3,vie:2});CP.griffe(t,.9,o);osc(t,700,.22,{f2:180,ty:'triangle',v:.2,out:o})},
 /* trois secousses : chaque fois plus grave, plus près, plus chargé */
 secoue(i,r){if(!pret(30))return;silence(1.5);const t=maint(),o=sortie({rev:.24,gr:.12+i*.1,vie:4}),v=.62+i*.13;for(let j=0;j<3;j++){boum(t+j*.13,150-i*14,58-i*6,.13,v*(1-j*.18),o);CP.papier(t+j*.13,.4,o);corps(t+j*.13,320+i*40,[[1,.07,1],[2.8,.04,.5]],.2,o)}
  osc(t,52+i*7,.75,{ty:'sawtooth',f2:88+i*20,v:.13+i*.05,a:.5,sat:1,lp:260,lp2:900+i*500,out:o});
  if(r===1)bois1(t+.05,440+i*70,.16,o);if(r===2){CP.feuille(t+.05,.5,o);bois1(t+.05,494+i*98,.24,o,.4)}
  if(r===3){CP.glace(t+.04,.55+i*.2,o);corps(t+.06,1568*exp2(i*2),[[1,.9,1],[2.32,.5,.4]],.13,o)}
  if(r===4){for(let j=0;j<2+i;j++)CP.foudre(t+j*.11,.22+i*.1,o);nz(t,.7,{c:'m',f:180,q:.6,v:1+i*.4,a:.2,out:o})}
  if(r===5){choeur(t,[[196,294],[220,330,440],[247,370,494,587]][i],.95,.2+i*.08,o,'a',.2);for(let j=0;j<3;j++)boum(t+.4+j*.09,120,64,.12,.3+i*.1,o)}
  if(r===6){osc(t,1400-i*200,.8,{f2:90,vib:[9,.1],v:.14,out:o});choeur(t,[[110,117],[110,165,175],[98,147,196,208]][i],1.1,.26+i*.08,o,'o',.3);for(let j=0;j<5;j++)cloche(t+j*.08,rr(700,2600),.9,.04,o,6)}},
 /* la carte retombe sur le décor */
 rebond(i,m){if(!pret())return;const t=maint(),o=sortie({rev:.24,vie:2}),v=1/(i+1);boum(t,135-i*18,56,.15,.8*v,o);CP.papier(t,.5*v,o);(CP[m]||CP.terre)(t,.5*v,o)},
 /* le fruit bat dans la main : plus il est près, plus c’est fort et serré */
 bat(c){if(!pret(-10))return;const t=maint(),o=sortie({rev:.06,vie:1});boum(t,72+c*26,42,.13,.14+c*.5,o);if(c>.6)boum(t+.1,66+c*20,40,.1,.1+c*.25,o)},
 coeur(i,q=0){if(!pret())return;const t=maint();boum(t,84-i*4,46,.17,.95-q*.25,sortie({rev:.08,vie:1}))},
 cran(i){if(!pret())return;const t=maint(),o=sortie({bus:'ui',rev:.2,vie:2});corps(t,1900+i*260,[[1,.02,1],[2.4,.012,.6]],.35,o);cloche(t+.01,[659,784,988][i]||988,.5,.14,o,1.4)},
 /* il s’échappe */
 brise(k,q){if(!pret(30))return;const t=maint(),o=sortie({rev:.35,vie:4});CP.verre(t,1.1,o);CP.papier(t,.9,o);boum(t,170,44,.35,1,o);nz(t,.45,{c:'r',f:2600,f2:300,q:.8,v:.9,out:o});osc(t,620,.6,{ty:'triangle',f2:150,v:.16,out:o});voix(k,'colere',{at:.12,v:.9,p:1})},
 /* le final */
 gagne(r){if(!pret(60))return;const t=maint(),o=sortie({rev:.24,gr:.25+r*.07,vie:9});corps(t,1500,[[1,.03,1],[2.4,.02,.6]],.5,o);boum(t,150,60,.16,.8,o);const q=t+.1;
  if(r===1){[523,659,784,1047].forEach((f,i)=>bois1(q+i*.09,f,.32,o,.5));CP.fete(q+.27,.5,o)}
  if(r===2){[392,494,587,784,988,1175].forEach((f,i)=>{bois1(q+i*.075,f,.3,o,.6);osc(q+i*.075,f*2,.4,{v:.05,out:o})});nz(q,1.4,{c:'r',f:500,cx:[[.4,3000],[1,600]],q:1.4,v:.5,a:.4,out:o});CP.feuille(q+.1,.7,o);for(let i=0;i<3;i++)osc(q+.6+i*.11,3000+i*300,.07,{f2:4200,v:.07,out:o})}
  if(r===3){CP.glace(q,1,o);texture('glace',q,.9,.6,o,1);[587,880,1175,1760,2349].forEach((f,i)=>corps(q+.12+i*.1,f,[[1,1.9,1],[2.32,1,.35],[4.25,.4,.12]],.17,o));boum(q+.12,105,40,.8,.7,o);choeur(q+.3,[294,440,587],1.9,.16,o,'i',.5)}
  if(r===4){tonnerre(q,2.2,1.1,o);boum(q,110,32,1.3,1.1,o);[[147,220],[175,262],[220,330,440]].forEach((a,i)=>osc(q+i*.24,a[0],i>1?1.8:.3,{ty:'sawtooth',v:.3,sat:1,lp:2600,lp2:700,out:o}));choeur(q+.48,[220,277,330,440,554],2.5,.42,o,'a',.18);for(let i=0;i<4;i++)CP.foudre(q+.5+i*.3+R()*.1,.3,o)}
  if(r===5){for(let i=0;i<9;i++)boum(q+i*.055,118,66,.13,.24+i*.06,o);const p=q+.52;boum(p,98,34,1.6,1.15,o);corps(p,92,[[1,3.4,1],[1.52,2.8,.6],[2.45,2.2,.4],[3.9,1.4,.25]],.3,o);cuivre(p,[131,196,262,330,392,523],2.6,.62,o);cuivre(p+.62,[175,262,349,440,523],1,.4,o);cuivre(p+1.1,[196,294,392,494,587,784],2.3,.6,o);choeur(p+.05,[262,330,392,523,659],3.6,.46,o,'a',.25);for(let i=0;i<22;i++)cloche(p+.3+i*.075,1047*exp2([0,4,7,12,16,19,24][i%7]),1.2,.03,o,1.5);nz(p,2.4,{ty:'highpass',f:4800,q:.5,v:.3,out:o})}
  if(r===6){/* tout est aspiré, le silence, puis le ciel s’ouvre */nz(q,.7,{c:'r',f:5200,f2:260,q:1.4,v:.8,a:.6,out:o});osc(q,900,.7,{f2:60,v:.25,a:.4,sat:1,lp:2400,out:o});const p=q+1.05;boum(p,88,24,2.6,1.3,o);osc(p,55,3.4,{ty:'sawtooth',v:.24,sat:1,lp:1800,lp2:120,out:o});choeur(p,[110,165,220,277,330,440],4.6,.6,o,'o',.5);choeur(p+.9,[277,330,415,554,659,831],4,.5,o,'a',.7);cuivre(p+.9,[110,220,277,330,415],3,.4,o);for(let i=0;i<34;i++)cloche(p+.2+i*.09,[831,1109,1245,1661,2217,2489,3322][Math.floor(R()*7)],1.8,.028,o,4.5);nz(p+.1,4,{f:500,cx:[[.35,7200],[1,900]],q:3,v:.5,a:1.2,out:o});for(let i=0;i<3;i++)boum(p+1.6+i*.5,84,40,.3,.5,o)}}
};

/* ---------- les pouvoirs : son élément, sa force, sa signature ---------- */
function pouvoir(e,ph,nom='',f=.6,o={}){if(!pret(10))return;const t=maint()+(o.at||0),b=ELB[e]||'coup',h=hs(nom||e),out=sortie({pan:o.pan,rev:.3,bus:o.bus,vie:3});
 if(ph==='charge'){texture(b,t,.42,.6,out,1);osc(t,mx(110,240,h),.42,{ty:h>.5?'triangle':'sawtooth',f2:mx(420,980,h),v:.14,a:.34,lp:2200,vib:[mx(6,24,h),.05],out})}
 if(ph==='tir'){nz(t,.3,{c:'r',f:mx(400,1100,h),cx:[[.35,mx(1800,4200,h)],[1,500]],q:1.2,v:.65,a:.05,out});texture(b,t,.34,.6,out,0);if(h>.4)osc(t,mx(280,900,h),.26,{f2:mx(900,240,h),ty:'triangle',v:.12,out})}
 if(ph==='impact'){(CP[b]||CP.coup)(t,.55+f*.6,out);if(f>.25)CP.coup(t,.3+f*.5,out);const b2=['roche','verre','feu','foudre','vent','magie'][Math.floor(h*6)];if(f>.6&&b2!==b)CP[b2](t+.05,.3,out);if(f>.95){boum(t+.02,100,32,.8,.9,out);nz(t,.7,{c:'m',f:300,f2:80,q:.6,v:1.4,out})}}
 if(ph==='soin'){UI.soin(t,out);texture(b,t,.5,.2,out,1)}
 if(ph==='bouclier'){corps(t,mx(420,700,h),[[1,.8,1],[1.5,.7,.6],[2.76,.4,.4]],.22,out,{ch:1.02});nz(t,.35,{f:1500,f2:5200,q:2.4,v:.3,a:.1,out})}
 if(ph==='rate'){nz(t,.22,{c:'r',f:1400,f2:3800,q:1.6,v:.45,a:.06,out})}}
/* la foule */
const foule1=(v=.5,cri=0)=>{if(!pret(0))return;const t=maint(),o=sortie({rev:.4,vie:4});for(let i=0;i<4;i++)nz(t+i*.05,cri?1.7:1,{c:'r',f:rr(500,1100),cx:[[.3,rr(1100,1900)],[1,rr(500,800)]],q:1.4,v:v*.32,a:.25,am:[rr(5,9),.4],out:o});for(let i=0;i<(cri?7:3);i++){const f=rr(210,520);gorge(t+R()*.3,{f:[f,f*1.35,f*.95],d:rr(.5,1.1),src:[['sawtooth',1,.6]],bru:.3,vib:[5,.02],F:[[[700,950,600],4,1],[[1300,1700,1200],6,.5]],v:v*.13,out:o})}};

/* ---------- les ambiances : le lieu respire ---------- */
let AM_=null,tA=0,cibleA=.0001,baisse=0;
const EVA={
 oiseau(o,l=1){const t=maint(),b=rr(2200,4300),n=2+Math.floor(R()*5),k=R();let q=t;for(let i=0;i<n;i++){const d=rr(.04,.13),f=b*exp2(un([-4,-2,0,3,5]));osc(q,f,d,{f2:f*(k>.5?1.3:.78),v:.055*l,a:.008,out:o});q+=d+rr(.02,.12)}},
 grillon(o){const t=maint(),f=rr(3900,4700);for(let i=0;i<3;i++)osc(t+i*.055,f,.04,{v:.03,a:.008,out:o})},
 chouette(o){const t=maint(),f=rr(330,410);[[0,.2],[.36,.12],[.52,.5]].forEach(([a,d])=>osc(t+a,f,d,{f2:f*.92,v:.09,a:.05,ten:1,out:o}))},
 goutte(o){const t=maint(),f=rr(700,1500);osc(t,f,.07,{f2:f*2,v:.12,a:.002,out:o});if(R()<.4)osc(t+.11,f*1.2,.05,{f2:f*2.1,v:.05,out:o})},
 tic(o){const t=maint();corps(t,2300,[[1,.018,1],[2.6,.01,.5]],.05,o);corps(t+.5,1900,[[1,.018,1],[2.6,.01,.5]],.05,o)},
 craque(o){gorge(maint(),{f:[14,rr(30,60),18],d:rr(.25,.6),src:[['sawtooth',1,1]],F:[[[rr(500,900),rr(700,1100)],13,1],[[1700,1900],14,.7]],v:.12,out:o})},
 voiture(o){nz(maint(),rr(2.4,3.6),{c:'m',f:220,cx:[[.5,520],[1,180]],q:.8,v:.5,a:1.4,ten:1,r:1.4,out:o})},
 frigo(o){nz(maint(),2.2,{c:'m',f:118,q:6,v:.5,a:.7,ten:1,r:.8,out:o})},
 mouette(o){const t=maint();for(let i=0;i<3;i++)gorge(t+i*.3,{f:[900,1300,800],d:.24,src:[['sawtooth',1,.5]],F:[[[1500,2300,1400],5,1]],v:.06,out:o})},
 lave(o){const t=maint();boum(t,rr(60,90),36,.4,.3,o);nz(t,.6,{c:'r',f:420,f2:160,q:1.6,v:.3,a:.05,out:o})},
 cristal(o){cloche(maint(),rr(1300,3200),1.6,.035,o,3)},
 rire(o){const t=maint(),f=rr(260,520),n=3+Math.floor(R()*3);for(let i=0;i<n;i++)gorge(t+i*.12,{f:[f*(1.2-i*.05),f*(1-i*.05)],d:.09,src:[['sawtooth',1,.6]],bru:.2,F:[[[700,850],5,1],[[1300,1500],7,.5]],v:.07,out:o})},
 cri(o){const t=maint(),f=rr(380,700);gorge(t,{f:[f,f*1.5,f*1.2],d:rr(.3,.7),src:[['sawtooth',1,.6]],bru:.15,vib:[5,.02],F:[[[800,1000],5,1],[[1500,1800],7,.5]],v:.045,out:o})},
 harpe(o){const t=maint(),b=un([262,294,330]);for(let i=0;i<7;i++)osc(t+i*.085,b*exp2([0,4,7,11,12,16,19][i]),1.1,{ty:'triangle',v:.05,a:.003,out:o})}
};
/* nappes : [couleur, filtre, fréquence, q, volume, vagues par seconde, profondeur], puis ce qui arrive de temps en temps */
const NAP={
 jour:[[['r','bandpass',520,.6,.16,.07,.6]],[['oiseau',2.6],['oiseau',5]]],nuit:[[['m','lowpass',420,.5,.3,.06,.5]],[['grillon',.8],['grillon',1.3],['chouette',19]]],
 cuisine:[[['m','bandpass',120,5,.4,.02,.2]],[['frigo',14],['goutte',9]]],bains:[[['r','bandpass',2400,.7,.03,.1,.4]],[['goutte',1.7]]],salon:[[['m','lowpass',300,.5,.22,.04,.3]],[['tic',1],['craque',17]]],chambre:[[['m','lowpass',240,.5,.2,.05,.4]],[['tic',1],['craque',21]]],bureau:[[['r','bandpass',210,3,.12,.03,.2]],[['tic',1]]],
 jardin:[[['r','bandpass',900,.6,.12,.09,.7]],[['oiseau',2.4],['oiseau',6]]],nature:[[['r','bandpass',640,.7,.2,.08,.8]],[['oiseau',3],['craque',13],['chouette',30]]],rue:[[['m','lowpass',300,.6,.6,.05,.5]],[['voiture',7],['oiseau',12]]],garage:[[['m','bandpass',100,7,.6,.02,.1],['r','bandpass',3000,1,.012,.1,.4]],[['goutte',7],['craque',15]]],grenier:[[['r','bandpass',420,1.6,.13,.11,.9]],[['craque',5],['chouette',24]]],
 eau:[[['r','bandpass',1300,.6,.22,.3,.4],['r','bandpass',420,.9,.24,.17,.5]],[['goutte',2.2],['mouette',16]]],feu:[[['k','highpass',1500,.6,.3,.2,.3],['m','lowpass',420,.6,.8,.12,.5]],[['lave',2.4]]],glace:[[['r','bandpass',900,2.6,.24,.09,.9]],[['cristal',3],['craque',12]]],sucre:[[['r','bandpass',1100,.6,.08,.1,.6]],[['cristal',1.5],['rire',9]]],ombre:[[['m','bandpass',210,2,1,.07,.8]],[['chouette',9],['craque',7]]],
 arene:[[['r','bandpass',640,.8,.2,.13,.5],['r','bandpass',1100,1.2,.07,.21,.6]],[['cri',1.5],['cri',2.4],['rire',7]]],union:[[['r','bandpass',1500,1,.04,.1,.6]],[['harpe',4.5],['cristal',2.4]]],grotte:[[['m','bandpass',170,1.6,.9,.06,.6]],[['goutte',1.9]]]};
function ambiance(n,v=.5){if(!C)return;cibleA=n?v:.0001;if(AM_&&AM_.n===n||!n&&!AM_)return;const t=C.currentTime;if(AM_){const a=AM_;a.g.gain.setTargetAtTime(.0001,t,.5);setTimeout(()=>{a.s.forEach(s=>{try{s.stop()}catch(e){}});a.g.disconnect()},2600);AM_=null}if(!NAP[n])return;const g=gain(.0001,BUS.amb),s=[];g.gain.setTargetAtTime(1,t+.05,.8);g.connect(gain(.25,REV));
 for(const[c,ty,f,q,vv,l,p]of NAP[n][0])for(const pa of[-.7,.7]){const b=C.createBufferSource();b.buffer=NZ[c];b.loop=true;const x=filtre(ty,f*rr(.93,1.07),q),y=gain(vv*(1-p*.5)),m=C.createOscillator(),k=gain(vv*p*.5,y.gain),kf=gain(f*p*.35,x.frequency);m.frequency.value=l*rr(.8,1.25);m.connect(k);m.connect(kf);b.connect(x);x.connect(y);if(C.createStereoPanner){const w=C.createStereoPanner();w.pan.value=pa;y.connect(w);w.connect(g)}else y.connect(g);b.start(t,R()*2);m.start();s.push(b,m)}
 AM_={n,g,s,ev:NAP[n][1].map(([e,p])=>({e,p,t:rr(.2,1)*p}))}}
/* la foule du parc et l’eau, dosées selon ce qu’on regarde */
let NA=null;
function parc(gens,eau){if(!C||hors)return;if(!NA){const f=(c,fr,q)=>{const b=C.createBufferSource(),g=gain(.0001,BUS.amb);b.buffer=NZ[c];b.loop=true;const x=filtre('bandpass',fr,q);b.connect(x);x.connect(g);b.start(C.currentTime,R());return g};NA={g:f('r',720,1.1),e:f('r',1500,.5),e2:f('m',500,.7),c:2,d:[1,1.6]}}const t=C.currentTime;NA.g.gain.setTargetAtTime(Math.max(.0001,gens*.2),t,.4);NA.e.gain.setTargetAtTime(Math.max(.0001,eau*.3),t,.3);NA.e2.gain.setTargetAtTime(Math.max(.0001,eau*.8),t,.3);NA.gens=gens}
/* appelé à chaque image */
function vit(dt){if(!C||C.state!=='running')return;if(ant&&C.currentTime-ant.vu>.3)antre(null);baisse=Math.max(0,baisse-dt);const m=typeof S!=='undefined'&&S.mute,v=m?.0001:cibleA*(baisse>0?.12:1);BUS.amb.gain.setTargetAtTime(Math.max(.0001,v),C.currentTime,baisse>0?.08:.5);if(m||!AM_)return;for(const e of AM_.ev){e.t-=dt;if(e.t<0){e.t=e.p*rr(.55,1.5);if(nb<45)EVA[e.e](sortie({bus:'amb',pan:rr(-.9,.9),rev:.35,vie:4}))}}
 if(NA&&NA.gens>.12&&AM_){NA.c-=dt*NA.gens*1.6;if(NA.c<0){NA.c=rr(.6,2.2);if(nb<45)EVA[un(['rire','cri','cri'])](sortie({bus:'amb',v:.5+NA.gens,pan:rr(-.8,.8),rev:.3,vie:3}))}}}
/* tout s’éteint autour : on retient son souffle */
/* une bouchée */
const croque=(k,n=0)=>{if(!pret(0))return;const t=maint(),o=sortie({rev:.12,vie:2});CP.mou(t,.7,o);CP.papier(t+.01,.5,o);nz(t,.05,{f:1500+n*200,q:1.4,v:.6,out:o});if(k)voix(k,'miam',{at:.1,v:.45})};
/* la coquille qui craque, de plus en plus */
const coquille=k=>{if(!pret(0))return;const t=maint(),o=sortie({rev:.2,vie:2});boum(t,120+k*50,70,.09,.35+k*.3,o);for(let i=0;i<1+Math.floor(k*4);i++)nz(t+i*rr(.02,.05),.012,{f:rr(1400,3800),q:2.2,v:.5+k*.5,out:o});corps(t,rr(820,980),[[1,.05,1],[2.7,.03,.4]],.2+k*.2,o)};
/* éclosion : la coquille vole, la lumière sort */
function eclosion(k){if(!pret(40))return;const t=maint(),T=timbre(k),o=sortie({rev:.3,gr:.3,vie:5});CP.verre(t,.8,o);CP.os(t,1,o);CP.fete(t+.05,.6,o);presage(T.r,.12);voix(k,'salut',{at:.55,p:1})}
/* évolution : il se replie dans la lumière, puis revient plus grand, voix plus grave */
function evolue(k,st=1){if(!pret(40))return;const t=maint(),T=timbre(k),o=sortie({rev:.25,gr:.45,vie:7});silence(3);for(let i=0;i<14;i++){const q=t+1.25*(1-Math.pow(1-i/14,1.6));cloche(q,392*exp2(i*1.5),.35,.09+i*.008,o,2)}osc(t,65,1.3,{ty:'sawtooth',f2:260,v:.24,a:1.1,sat:1,lp:400,lp2:3600,out:o});nz(t,1.3,{c:'r',f:400,f2:6200,q:1.6,v:.7,a:1.2,out:o});const p=t+1.32;boum(p,104,30,1.2,1.1,o);CP[ELB[T.e]]&&CP[ELB[T.e]](p,.9,o);cuivre(p,[[196,294,392],[220,330,440],[262,392,523],[294,440,587]][Math.min(3,st-1)]||[196,294,392],1.4,.45,o);choeur(p+.05,[262,392,523,659].map(f=>f*exp2(st)),2.2,.34,o,'a',.2);voix(k,'fier',{at:1.6,st,p:1,gr:.4,v:1.15})}
const silence=s=>{baisse=Math.max(baisse,s)};

/* ---------- la petite console : ondes carrées et bruit, comme avant ---------- */
const GB={
 pas(b){const f={neige:1500,desert:2600,plage:2400,foret:1900,herbe:3000}[b]||1700;nz(maint(),.035,{f,q:1.4,v:.16,out:BUS.gb})},
 herbe(){const t=maint();for(let i=0;i<3;i++)nz(t+i*.028,.03,{f:3600+i*700,q:1.6,v:.3,vit:.5,out:BUS.gb})},
 mur(){osc(maint(),110,.09,{ty:'square',f2:70,v:.28,out:BUS.gb})},
 porte(){const t=maint();[330,440,554].forEach((f,i)=>osc(t+i*.05,f,.06,{ty:'square',v:.16,out:BUS.gb}));nz(t,.12,{c:'r',f:700,q:1,v:.4,out:BUS.gb})},
 texte(h=0){osc(maint(),mx(330,880,h)*exp2(un([0,0,2,-2])),.032,{ty:'square',v:.075,out:BUS.gb})},
 choix(){const t=maint();osc(t,988,.045,{ty:'square',v:.15,out:BUS.gb});osc(t+.045,1319,.09,{ty:'square',v:.15,out:BUS.gb})},
 vu(){const t=maint();osc(t,660,.05,{ty:'square',v:.2,out:BUS.gb});osc(t+.05,1320,.16,{ty:'square',v:.2,out:BUS.gb})},
 combat(){const t=maint();for(let i=0;i<9;i++)osc(t+i*.055,[220,330,247,370,277,415,311,466,622][i],.06,{ty:'square',f2:[220,330,247,370,277,415,311,466,622][i]*1.3,v:.2,out:BUS.gb});nz(t+.5,.4,{f:900,f2:4200,q:.8,v:.5,vit:.4,out:BUS.gb})},
 escalier(){const t=maint();for(let i=0;i<4;i++)osc(t+i*.08,500-i*80,.06,{ty:'square',v:.16,out:BUS.gb})}
};
/* ---------- les bruits bêtes : ceux qui font rire ---------- */
const MEME={
 boum(v=1){const t=maint(),o=sortie({rev:.4,vie:4});boum(t,86,27,1.5,1.25*v,o);osc(t,43,1.3,{f2:30,v:.5*v,sat:1,lp:300,out:o});nz(t,.5,{c:'r',f:260,f2:80,q:.8,v:.7*v,out:o})},
 klaxon(n=3){const t=maint(),o=sortie({rev:.2,vie:4});let q=t;for(let i=0;i<n;i++){const d=i===n-1?.62:.12;for(const f of[466,587,698])osc(q,f*(1+R()*.004),d,{ty:'sawtooth',f2:f*.985,v:.15,a:.006,ten:1,r:.06,sat:1,lp:3400,out:o});nz(q,d,{f:2600,q:.8,v:.08,out:o});q+=d+.035}},
 bonk(){const t=maint(),o=sortie({rev:.14,vie:2});corps(t,410,[[1,.22,1],[2.76,.1,.5],[5.2,.05,.25]],.6,o,{ch:.92});boum(t,190,70,.2,.8,o);nz(t,.03,{f:1800,q:1,v:.6,out:o})},
 boing(k=1){const t=maint(),o=sortie({rev:.16,vie:3});osc(t,150*k,.72,{ty:'triangle',cx:[[.12,420*k],[1,210*k]],vib:[19,.13],v:.42,a:.004,out:o});osc(t,300*k,.6,{cx:[[.12,840*k],[1,420*k]],vib:[19,.13],v:.12,out:o})},
 pouet(){const t=maint(),o=sortie({rev:.12,vie:2});for(const[a,f]of[[0,330],[.17,247]]){osc(t+a,f,.15,{ty:'sawtooth',f2:f*.94,v:.3,a:.008,lp:1700,lq:5,out:o});osc(t+a,f*2.01,.12,{ty:'square',v:.06,lp:2400,out:o})}},
 trombone(){const t=maint(),o=sortie({rev:.25,vie:5});[[0,311,.26],[.3,294,.26],[.6,277,.26],[.9,262,1.05]].forEach(([a,f,d],i)=>{for(const m of[1,1.005])osc(t+a,f*m,d,{ty:'sawtooth',f2:i>2?f*.93:f,vib:i>2?[6.5,.035,.2]:0,v:.15,a:.03,lp:1300,lp2:700,out:o})})},
 raye(){const t=maint(),o=sortie({rev:.08,vie:2});nz(t,.3,{f:900,cx:[[.3,4200],[.5,700],[1,2600]],q:5,v:1,out:o});osc(t,280,.3,{ty:'sawtooth',cx:[[.3,900],[.5,180],[1,620]],v:.14,lp:2600,out:o})},
 caisse(){const t=maint(),o=sortie({rev:.2,vie:3});nz(t,.05,{f:3000,q:1,v:.5,out:o});for(const f of[2093,2637,3136])corps(t+.09,f,[[1,.9,1],[2.4,.3,.3]],.16,o)},
 prout(){const t=maint(),o=sortie({rev:.1,vie:2});osc(t,92,.46,{ty:'sawtooth',cx:[[.3,118],[.7,76],[1,58]],vib:[31,.22],v:.5,sat:1,lp:620,lq:3,out:o});nz(t,.42,{c:'r',f:300,f2:160,q:2,v:.6,am:[34,.9],out:o})},
 plaf(){const t=maint(),o=sortie({rev:.1,vie:2});CP.mou(t,1,o);nz(t,.22,{f:1400,f2:300,q:.8,v:1,out:o});nz(t+.05,.4,{f:700,f2:260,q:2,v:.4,am:[22,.8],out:o})},
 bug(){const t=maint(),o=sortie({rev:.05,vie:2});for(let i=0;i<9;i++)osc(t+i*.04,rr(180,2200),.034,{ty:'square',v:.11,out:o});nz(t+.12,.1,{f:4000,q:.6,v:.35,am:[60,1,'square'],out:o})},
 erreur(){const t=maint(),o=sortie({rev:.1,vie:2});for(const f of[523,392])osc(t+(f<500?.13:0),f,.16,{ty:'square',v:.13,lp:2600,out:o})},
 bisou(){const t=maint(),o=sortie({rev:.12,vie:2});nz(t,.09,{f:2400,f2:5200,q:3,v:.7,a:.06,out:o});osc(t+.09,900,.07,{f2:2300,v:.3,out:o})},
 vole(){const t=maint(),o=sortie({rev:.12,vie:2});osc(t,240,.2,{ty:'triangle',f2:1500,v:.4,a:.01,out:o});nz(t,.16,{f:1600,f2:5200,q:1.4,v:.5,out:o})},
 oh(v=1){const t=maint(),o=sortie({rev:.45,vie:4});for(let i=0;i<9;i++){const f=rr(150,420);gorge(t+R()*.12,{f:[f,f*1.22,f*.86],d:rr(.8,1.3),src:[['sawtooth',1,.6]],bru:.35,vib:[5,.02],F:[[[480,720,500],4,1],[[900,1250,880],6,.6]],v:.17*v,out:o})}nz(t,1.2,{c:'r',f:600,cx:[[.4,1300],[1,500]],q:1.2,v:.35*v,a:.2,out:o})},
 tic(h=0){const t=maint(),o=sortie({rev:.05,vie:1});corps(t,mx(700,1700,h),[[1,.05,1],[2.7,.02,.4]],.3,o)},
 compte(n){const t=maint(),o=sortie({rev:.14,vie:2});const f=392*exp2([0,2,4,7,9,12,14,16,19,21,24][Math.min(10,n)]);osc(t,f,.13,{ty:'square',v:.12,lp:3800,out:o});osc(t+.05,f*1.5,.16,{ty:'square',v:.12,lp:4200,out:o})},
 couic(){const t=maint(),o=sortie({rev:.1,vie:1});osc(t,1300,.1,{ty:'triangle',cx:[[.4,2500],[1,1500]],v:.4,out:o})},
 plein(){const t=maint(),o=sortie({rev:.3,vie:4});osc(t,110,.7,{ty:'sawtooth',f2:880,v:.26,a:.5,sat:1,lp:600,lp2:5200,out:o});cuivre(t+.68,[392,494,587,784],.9,.5,o);boum(t+.68,110,34,.7,1,o);for(let i=0;i<10;i++)cloche(t+.7+i*.05,1175*exp2([0,4,7,12][i%4]),.6,.05,o,2)},
 /* une batterie qui tourne : n = numéro du demi-temps */
 temps(n,k=1){const t=maint(),o=sortie({rev:.06,vie:1.5}),b=n%8;if(b%2===0)boum(t,150,44,.2,.8*k,o);if(b===2||b===6){nz(t,.13,{f:1900,q:.7,v:.85*k,out:o});nz(t,.2,{ty:'highpass',f:3200,q:.6,v:.3*k,out:o})}nz(t,b%2?.09:.035,{ty:'highpass',f:7400,q:.7,v:.3*k,out:o});const f=[55,55,65.4,55,73.4,73.4,65.4,49][Math.floor(n/2)%8];osc(t,b%4===3?f*2:f,.17,{ty:'sawtooth',v:.27*k,sat:1,lp:1100,lp2:200,out:o});if(b===0||b===3||b===6)for(const h of[4,4.757,5.993])osc(t,f*h,.09,{ty:'square',v:.045*k,lp:3600,out:o})}
};
const meme=(n,...a)=>{if(pret(0)&&MEME[n])MEME[n](...a)};
const gb=(n,...a)=>{if(pret(0)&&GB[n])GB[n](...a)};
return{branche,lieu,meme,voix,croque,coquille,eclosion,evolue,touche,frotte,ui,antre,surgit,presage,theme,coupeTheme,pack:PACK,carte:CARTE,pouvoir,foule:foule1,ambiance,parc,vit,silence,gb,timbre,matD,mat:m=>matD(m),el:e=>ELB[e],get pret(){return pret(0)},get n(){return nb},UI,CP,ELB,PLV,
 /* note simple, adoucie, pour les petits riens */
 note(f,d,ty,to,v,at){if(!pret(0))return;const t=maint()+at,b=typeof mode!=='undefined'&&mode==='monde',o=b?BUS.gb:sortie({bus:'ui',rev:.16,vie:d+1});osc(t,f,d,{ty:ty==='sawtooth'||ty==='square'?b?'square':'triangle':ty,f2:to,v:v*(b?1.4:1.8),a:b?.002:.005,out:o});if(!b&&d<.14)corps(t,f*2.9,[[1,.03,1]],v*.5,o)}}
})();
