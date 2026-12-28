/* ================ la profondeur ================
   d’une seule image, une carte « près / loin ». Tout se calcule sur le téléphone, dans un fil à part. */
const PRF=(()=>{let w=null,et='',n=0,occ=0,ms=0,att=null,avc=0,zz=0;const LW=160,LH=288;
 const fil=()=>{const D=Float32Array;let T=null,K=null;
  const lit=(buf)=>{const dv=new DataView(buf),hl=dv.getUint32(4,true),J=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,8,hl))),b0=8+hl;for(const q of J.o)if(q[0]==='c'||q[0]==='d'){const s=q[3],z=s[0]*s[1]*s[2]*s[3],I=new Int8Array(buf,b0+q[6],z),oc=q[0]==='d'?s[2]:s[3],sc=new D(buf,b0+q[7],oc),F=new D(z);for(let i=0;i<z;i++)F[i]=I[i]*sc[i%oc];q.W=tf.tensor4d(F,s);q.B=tf.tensor1d(new D(buf,b0+q[8],oc).slice())}K=J;const L={};J.o.forEach((q,i)=>{for(const t of q[0]==='+'?[q[1],q[2]]:[q[1]])L[t]=i});J.L=L};
  const net=(px,W,H)=>tf.tidy(()=>{const V={0:tf.tensor4d(px,[1,H,W,3])},A={6:'relu6',r:'relu','':'linear'};K.o.forEach((q,i)=>{const x=V[q[1]];let o,d;
    if(q[0]==='c'||q[0]==='d'){const p=q[5],a={x,filter:q.W,strides:q[4],pad:p.some(v=>v)?[[0,0],[p[0],p[2]],[p[1],p[3]],[0,0]]:'valid',bias:q.B,activation:A[q[9]]};o=q[0]==='c'?tf.fused.conv2d(a):tf.fused.depthwiseConv2d(a);d=q[2]}
    else if(q[0]==='6'){o=x.clipByValue(0,6);d=q[2]}else if(q[0]==='r'){o=x.relu();d=q[2]}
    else if(q[0]==='+'){o=x.add(V[q[2]]);d=q[3]}
    else if(q[0]==='p'){const p=q[3];o=x.pad([[0,0],[p[2],p[6]],[p[3],p[7]],[0,0]]);d=q[2]}
    else{o=tf.image.resizeBilinear(x,[x.shape[1]*2,x.shape[2]*2],true);d=q[2]}
    V[d]=o;for(const t of q[0]==='+'?[q[1],q[2]]:[q[1]])if(K.L[t]===i&&V[t]&&t!==K.s){V[t].dispose();delete V[t]}});return V[K.s].reshape([-1])});
  onmessage=async e=>{const m=e.data;try{if(m.b){importScripts(m.js);try{importScripts(m.wjs);tf.wasm.setWasmPaths(m.dir);await tf.setBackend('wasm');await tf.ready()}catch(x){await tf.setBackend('webgl')}lit(m.b);postMessage({n:m.n,k:tf.getBackend()});return}
    const t=performance.now(),{W,H}=m,d=new Uint8ClampedArray(m.px),f=new D(W*H*3),M=[.485,.456,.406],S=[.229,.224,.225];for(let i=0,j=0;i<d.length;i+=4)for(let c=0;c<3;c++)f[j++]=(d[i+c]/255-M[c])/S[c];
    const o=net(f,W,H),r=await o.data();o.dispose();postMessage({n:m.n,r:r.buffer,ms:performance.now()-t},[r.buffer])}catch(x){postMessage({n:m.n,x:String(x&&x.message||x)})}}};
 const dem=(m,t,l)=>new Promise((ok,ko)=>{m.n=++n;const k=n,f=w,h=e=>{if(e.data.n!==k)return;f.removeEventListener('message',h);clearTimeout(z);e.data.x?ko(Error(e.data.x)):ok(e.data)},z=setTimeout(()=>{f.removeEventListener('message',h);ko(Error('trop long'))},l);f.addEventListener('message',h);f.postMessage(m,t)});
 const pret=()=>att=att||(async()=>{try{et='charge';const b=typeof gros==='function'?await gros('modele/prof.bin','prof-1',n=>{avc=Math.min(1,n/16861824)}):await(await fetch('modele/prof.bin')).arrayBuffer();{const u=URL.createObjectURL(new Blob(['('+fil+')()'],{type:'text/javascript'}));w=new Worker(u);setTimeout(()=>URL.revokeObjectURL(u),2e4)}const k=await dem({b,js:TFU(),wjs:TFW(),dir:TFD()},[b],6e4);et='ok '+k.k;repos();return true}catch(e){console.warn('profondeur',e&&e.message);et='non';if(w)w.terminate();w=null;return false}})();
 /* image visible à l’écran → {W,H,d} ; d de 0 (loin) à 1 (près) */
 async function lis(src,sw,sh,rw=LGE,rh=HTE,W=LW,H=LH,pris,brut){if(occ||!(await pret())||occ)return null;occ=1;try{const c=lis.c=lis.c||document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d',{willReadFrequently:true}),s=Math.max(rw/sw,rh/sh);x.drawImage(src,(sw-rw/s)/2,(sh-rh/s)/2,rw/s,rh/s,0,0,W,H);if(pris)pris();const im=x.getImageData(0,0,W,H).data.buffer,q=await dem({px:im,W,H},[im],12e3),d=new Float32Array(q.r);ms=q.ms;const l=Float32Array.from(d).sort(),a=l[l.length*.01|0],b=l[l.length*.99|0]-a||1;for(let i=0;i<d.length;i++)d[i]=brut?(d[i]-a)/b:Math.min(1,Math.max(0,(d[i]-a)/b));return{W,H,d,a,b}}catch(e){console.warn('profondeur',e&&e.message);return null}finally{occ=0;repos()}}
 /* rendre la mémoire : le prochain appel la rechargera du téléphone */
 const fin=()=>{if(!w||!/^ok/.test(et))return;const f=w;w=null;att=null;et='';f.terminate();f.dispatchEvent(new MessageEvent('message',{data:{n,x:'arrêt'}}))};
 /* rien à mesurer depuis un moment : le fil s’arrête tout seul */
 const repos=()=>{clearTimeout(zz);if(w)zz=setTimeout(()=>occ?repos():fin(),LEGER?25e3:6e4)};
 return{lis,pret,fin,get et(){return et},get ms(){return ms},get p(){return avc},get occ(){return occ}}})();
