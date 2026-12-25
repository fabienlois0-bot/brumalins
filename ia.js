/* reconnaissance sur l’appareil : aucune image n’est envoyée */
/* un œil général (MobileNet) donne 1280 mesures ; une tête entraînée pour le jeu y reconnaît matières et objets */
var VOIR=null,iaP=null,iaMode='';
const LIB=(n,p)=>document.querySelector('link[rel="manifest"]')?new URL('lib/'+n,location.href).href:'https://cdn.jsdelivr.net/npm/@tensorflow/'+p;
const TFU=()=>LIB('tf.min.js','tfjs@4.22.0/dist/tf.min.js'),TFW=()=>LIB('tf-backend-wasm.min.js','tfjs-backend-wasm@4.22.0/dist/tf-backend-wasm.min.js'),TFD=()=>TFW().replace(/[^/]*$/,'');
const calcul=()=>{let net,nd;const go=async(d,n)=>{const t=tf.tidy(()=>net.execute(tf.tensor(d,[n,224,224,3]),nd).reshape([n,1280]));const v=await t.data();t.dispose();return v};return{async init(j,b,w){if(w)try{importScripts(w.js);tf.wasm.setWasmPaths(w.dir);await tf.setBackend('wasm');await tf.ready()}catch(e){await tf.setBackend('webgl').catch(()=>{})}
 net=await tf.loadGraphModel({load:async()=>({modelTopology:j.modelTopology,format:j.format,generatedBy:j.generatedBy,convertedBy:j.convertedBy,weightSpecs:j.weightsManifest.flatMap(m=>m.weights),weightData:b})});nd=j.modelTopology.node.find(n=>/AvgPool$/.test(n.name)).name;const z=new Float32Array(301056);await go(z,2);const t=performance.now();await go(z,2);return performance.now()-t},go}};
/* deux regards : le grand carré du milieu, puis le centre de plus près */
const regards=(()=>{const c=document.createElement('canvas');c.width=448;c.height=224;const x=c.getContext('2d',{willReadFrequently:true});return v=>{const w=v.videoWidth||v.naturalWidth||v.width,h=v.videoHeight||v.naturalHeight||v.height,q=Math.min(w,h),s=q*.52;x.drawImage(v,(w-q)/2,(h-q)/2,q,q,0,0,224,224);x.drawImage(v,(w-s)/2,(h-s)/2,s,s,224,0,224,224);const o=new Float32Array(301056);for(let k=0;k<2;k++){const d=x.getImageData(k*224,0,224,224).data;for(let i=0,j=k*150528;i<d.length;i+=4){o[j++]=d[i]/255;o[j++]=d[i+1]/255;o[j++]=d[i+2]/255}}return o}})();
var IA=()=>iaP=iaP||(async()=>{try{
 const lit=async u=>{const r=await fetch(u+(window.VERS?'?v='+VERS:''));if(!r.ok)throw Error(u);return r},[j,tj,tb]=await Promise.all([lit('modele/model.json').then(r=>r.json()),lit('modele/tete.json').then(r=>r.json()),lit('modele/tete.bin').then(r=>r.arrayBuffer())]),bs=await Promise.all(j.weightsManifest.flatMap(m=>m.paths).map(async q=>new Uint8Array(await(await lit('modele/'+q)).arrayBuffer()))),b=new Uint8Array(bs.reduce((s,q)=>s+q.length,0));let o=0;for(const q of bs){b.set(q,o);o+=q.length}
 const W=new Int8Array(tb),M=tj.k.length,tete=(e,k)=>{const z=new Float32Array(M);for(let i=0;i<1280;i++){const x=e[k*1280+i];if(x)for(let m=0,q=i*M;m<M;m++)z[m]+=x*W[q+m]}for(let m=0;m<M;m++)z[m]=z[m]*tj.s[m]+tj.b[m];return z};
 const doux=z=>{let a=-1e9,t=0;for(const v of z)a=Math.max(a,v);const p=z.map(v=>Math.exp(v-a));for(const v of p)t+=v;return p.map(v=>v/t)};
 let voit=null;
 try{const src='importScripts('+JSON.stringify(TFU())+');const C=('+calcul+')();onmessage=async e=>{const{n,j,b,d,w}=e.data;try{if(j){const ms=await C.init(j,b,w);postMessage({n,k:tf.getBackend(),ms})}else{const r=await C.go(d,2);postMessage({n,r},[r.buffer])}}catch(x){postMessage({n,x:String(x&&x.message||x)})}}',w=new Worker(URL.createObjectURL(new Blob([src],{type:'text/javascript'})));
  let n=0;const at=new Map(),tue=x=>{for(const q of at.values())q[1](x);at.clear()};w.onerror=e=>{e.preventDefault();tue(Error('fil '+e.message))};w.onmessage=e=>{const q=at.get(e.data.n);at.delete(e.data.n);if(q)e.data.x?q[1](Error(e.data.x)):q[0](e.data)};
  const dem=(m,t,ms)=>new Promise((ok,ko)=>{m.n=++n;at.set(n,[ok,ko]);setTimeout(()=>ko(Error('trop long')),ms);w.postMessage(m,t)});
  const k=await dem({j,b:b.buffer.slice(0),w:{js:TFW(),dir:TFD()}},[],45e3);iaMode='fil '+k.k+' '+Math.round(k.ms)+' ms';voit=async v=>{const d=regards(v);return(await dem({d},[d.buffer],8e3)).r}}
 catch(e){console.warn('sans fil séparé',e&&e.message);await new Promise((ok,ko)=>{const s=document.createElement('script');s.src=TFU();s.onload=ok;s.onerror=ko;document.head.append(s)});const C=calcul();await C.init(j,b.buffer);iaMode='page';voit=v=>C.go(regards(v),2)}
 /* les images récentes votent ensemble : l’avis ne saute plus d’un objet à l’autre */
 let mem=null,mt=0;
 window.classe=async(v,seul)=>{const e=await voit(v),a=tete(e,0),c=tete(e,1),z=a.map((x,i)=>x*.5+c[i]*.5),t=performance.now();const L=!seul&&mem&&t-mt<2500?mem.map((x,i)=>x*.45+z[i]*.55):z;if(!seul){mem=L;mt=t}const p=doux(L),o=[...p.keys()].sort((x,y)=>p[y]-p[x]).slice(0,5).map(i=>[tj.k[i],p[i]]),fa={};p.forEach((x,i)=>{const s=SUJ[tj.k[i]];if(s)fa[s[1]]=(fa[s[1]]||0)+x});return{o,fa:Object.entries(fa).sort((x,y)=>y[1]-x[1]),p,k:tj.k}};
 let force='';window.PLUTOT=q=>{force=q;return prend(q,true)};window.OUBLIE=()=>{force='';mem=null};
 const prend=(q,sur)=>{su=q;const S0=SUJ[q];pl=S0[2];if(WD.MA.some(m=>m[0]===S0[1]))ma=S0[1];const l=(S0[5]||'').split(' ').filter(z=>z&&heureOK(z));ob=q==='ciel'?ob:l[0]||'';vrai=sur;return sur};
 VOIR=async v=>{const{o,fa,p,k}=await classe(v),[[s,x]]=o;window.AUTRES=o.filter(q=>SUJ[q[0]]&&q[1]>.05).map(q=>q[0]);if(force)return prend(force,true);if(s==='personne'&&x>.3)return null;if(!cible&&(s==='papier'||o[1][0]==='papier'&&o[1][1]>.2)&&estFeuille()){surF=true;return true}
  if(SUJ[s]&&x>.3)return prend(s,true);
  /* pas sûr de l’objet : la famille de matière, elle, est souvent claire */
  if(fa[0]&&fa[0][1]>.42){let b='',m=0;p.forEach((v,i)=>{const S0=SUJ[k[i]];if(S0&&S0[1]===fa[0][0]&&v*(S0[4]==='m'?1.3:1)>m){m=v*(S0[4]==='m'?1.3:1);b=k[i]}});if(m>.13)return prend(b,true)}
  const q=o.find(z=>SUJ[z[0]]);if(q)return prend(q[0],false);
  return false};window.VOIR=VOIR}catch(e){console.warn('reconnaissance simple',e&&e.message)}})();
