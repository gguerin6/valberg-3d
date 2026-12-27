// mémoire carte graphique : à charger avant la page (voir _hook dans _q.html)
(()=>{if(window.GMEM)return;const M=window.GMEM={tex:new Map(),buf:new Map(),rb:new Map(),id:0};const P=WebGL2RenderingContext.prototype;const cur={};let bT=null,bR=null,act={};
const bpp=f=>({0x8058:4,0x8C43:4,0x881A:8,0x8814:16,0x8229:1,0x822B:2,0x822F:4,0x822D:2,0x8C3A:4,0x81A6:4,0x81A5:2,0x88F0:4,0x8CAC:4,0x8230:8,0x822E:4,0x8D62:2,0x8059:4})[f]||4;
const w=(n,f)=>{const o=P[n];P[n]=function(...a){const r=o.apply(this,a);try{f.call(this,a)}catch(e){}return r}};
let unit=0;w('activeTexture',a=>unit=a[0]);w('bindTexture',a=>{cur[unit+'_'+a[0]]=a[1]});const T=t=>cur[unit+'_'+(t>=0x8515&&t<=0x851A?0x8513:t)];
w('texStorage2D',([t,l,f,W,H])=>M.tex.set(T(t),[W*H*bpp(f)*(l>1?1.333:1),W+'x'+H+' f'+f.toString(16)+' m'+l]));w('texStorage3D',([t,l,f,W,H,D])=>M.tex.set(T(t),[W*H*D*bpp(f)*(l>1?1.333:1),W+'x'+H+'x'+D+' f'+f.toString(16)+' m'+l]));
w('texImage2D',a=>{if(a[1]===0&&a.length>=9)M.tex.set(T(a[0]),[a[3]*a[4]*bpp(a[2]),a[3]+'x'+a[4]+' i'+a[2].toString(16)])});w('deleteTexture',a=>M.tex.delete(a[0]));
const B={};w('bindBuffer',a=>B[a[0]]=a[1]);w('bufferData',a=>M.buf.set(B[a[0]],typeof a[1]==='number'?a[1]:a[4]?a[4]*a[1].BYTES_PER_ELEMENT:a[1].byteLength));w('deleteBuffer',a=>M.buf.delete(a[0]));
w('bindRenderbuffer',a=>bR=a[1]);w('renderbufferStorage',a=>M.rb.set(bR,a[2]*a[3]*bpp(a[1])));w('renderbufferStorageMultisample',a=>M.rb.set(bR,a[1]*a[3]*a[4]*bpp(a[2])));
window.MEM=()=>{const s=m=>Math.round([...m.values()].reduce((a,b)=>a+(b[0]??b),0)/1048576);return{tex:s(M.tex),buf:s(M.buf),rb:s(M.rb),js:Math.round((performance.memory?.usedJSHeapSize||0)/1048576),total:Math.round((performance.memory?.totalJSHeapSize||0)/1048576),top:[...M.tex.values()].sort((a,b)=>b[0]-a[0]).slice(0,26).map(t=>Math.round(t[0]/1048576)+' '+t[1])}}})();
