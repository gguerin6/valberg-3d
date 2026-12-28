import*as T from'three';
// préparation sans à-coup : envoi à la carte graphique par petites tranches, pendant que le jeu tourne
export const image=()=>new Promise(r=>{let f=0;const g=()=>{if(!f){f=1;r()}};requestAnimationFrame(g);setTimeout(g,40)});
let t0=0;
/** à appeler entre deux étapes d'une longue construction : rend la main dès que ms sont écoulées */
export const so=async(ms=12)=>{if(performance.now()-t0>ms){await image();t0=performance.now()}};
let R=null;
// une seule scène de préparation : ses lumières doivent déjà être en place, sinon les ombres seraient préparées pour une scène sans soleil
let S=null;export const regle=o=>{R=o;S=new T.Scene();S.fog=o.sc.fog;S.matrixWorldAutoUpdate=false;dessine([])};
const tex_=(ren,m)=>{const l=[],u=ren.properties.get(m).uniforms;for(const k in m)if(m[k]&&m[k].isTexture)l.push(m[k]);if(u)for(const k in u){const v=u[k]&&u[k].value;if(v&&v.isTexture)l.push(v)}return l.filter(t=>!t.isRenderTargetTexture&&t.version>0&&ren.properties.get(t).__version!==t.version)};
/** textures, une par image */
export const images=async l=>{if(!R)return;for(const t of l)if(t&&t.isTexture&&!t.isRenderTargetTexture&&t.version>0&&R.ren.properties.get(t).__version!==t.version){R.ren.initTexture(t);await image()}};
const VU=new WeakSet(),dessine=l=>{const{ren,sc,cam,cible,lum}=R,sm=ren.shadowMap,au=sm.autoUpdate,e=[],c=ren.getRenderTarget(),a0=ren.attente;
 for(const o of l){const d=o.geometry.drawRange;e.push([o.visible,o.frustumCulled,o.children,0,d.count]);o.visible=true;o.frustumCulled=false;o.children=[];d.count=Math.min(3,d.count)}/* un triangle suffit */S.children=[...lum,...l];sm.autoUpdate=true;ren.setRenderTarget(cible);
 try{ren.render(S,cam)}finally{ren.setRenderTarget(c);sm.autoUpdate=au;for(let i=l.length-1;i>=0;i--){const o=l[i];[o.visible,o.frustumCulled,o.children]=e[i];o.geometry.drawRange.count=e[i][4]}S.children=[]}return ren.attente===a0};
const liste=(racines,vus)=>{const L=[];for(const g of racines){if(!g)continue;g[vus?'traverseVisible':'traverse'](o=>{if((o.isMesh||o.isPoints||o.isLine)&&o.geometry&&o.material&&o.layers.test(R.cam.layers))L.push(o)})}return L};
// une image par objet au plus ; doux : ne prend que le temps qui reste
async function passe(L,max){const{ren}=R;let n=2;
 for(let tour=0;tour<400&&L.length;tour++){const reste=[];for(let i=0;i<L.length;){const l=L.slice(i,i+n);i+=l.length;const t=performance.now();
   for(const o of l)for(const m of[].concat(o.material,o.customDepthMaterial||[]))for(const x of tex_(ren,m)){ren.initTexture(x);if(performance.now()-t>5)await image()}
   const b=performance.now();if(dessine(l))for(const o of l)VU.add(o);else reste.push(...l);const d=performance.now()-b;n=d>max?Math.max(1,n>>1):d<max*.4?Math.min(32,n*2):n;await image()}
  if(reste.length===L.length)await new Promise(r=>setTimeout(r,30));L=reste}}
const suite=async f=>{try{await f()}catch(e){console.warn('préparation',e)}};
/** programmes d'ombre de tout le décor, caché compris : lancés ensemble, sans attendre */
export const ombres=sc=>{const vus=new Set(),L=[];for(const o of liste([sc])){if(!o.castShadow||Array.isArray(o.material))continue;const m=o.customDepthMaterial||o.material,k=m.id+'_'+(o.isInstancedMesh?1:0)+(o.instanceColor?2:0);if(!vus.has(k)){vus.add(k);L.push(o)}}if(L.length)dessine(L)};
/** décor visible mais hors champ */
export const decor=racines=>suite(()=>passe(liste(racines,1).filter(o=>!VU.has(o)&&!(o.isInstancedMesh&&!o.count)),3));
/** prépare tout ce qui est sous ces racines (volumes, images, programmes), même caché ; l'affichage n'en montre rien */
export const prepare=(...racines)=>{if(!R)return Promise.resolve();return suite(()=>{for(const g of racines)g&&g.updateMatrixWorld(true);return passe(liste(racines),13)})};
