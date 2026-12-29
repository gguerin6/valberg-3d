// Place des Combattants en AFN, Beuil : murs et menuiseries propres aux trois maisons 310, 2389 et 2437.
// Tout est dessiné ici d'après ce qui se voit sur les vues de rue (2024, regard seulement) : aucune image n'en est reprise.
// Un mur est une « peau » percée de ses ouvertures : couleur peinte en mètres dans une planche commune, grain donné par des tuiles.
import*as T from'three';import{sun,SKY}from'./gfx.js';import{Tas}from'./tas.js';
export const COTES={afn:[1,3],voisine:[1,3],pomme:[0,1,3],orange:[1,2],tour:[0],ginette:[0],mairie:[1],ginouest:[0,2],ginest:[0,2],escapade:[0,1,3],grise:[1,2],
 e818:[1,2,6],e818g:[2],e818a:[1,2],e317:[1,2],e317o:[2,3],e1398:[2],
 f2306:[0,1],f2305:[0,3],f2303:[0,1,2,3],f1397:[0,1,2,3],f822:[0,3],f321:[0,1],
 g_creme:[0,1,2,3,4,5],g_cabanon:[1,2,3],g_resto:[0,1,2,3],g_rouge:[0,1],
 c305:[0,3],ctour:[0,1],c811:[0],c2380:[0,2],c2379:[1],c2394:[0,1,3],c784:[0],c2367:[1],c2365:[0],c787:[0,2,5],
 n2424:[1,2,4],n1403:[1,2,3,5],n315:[8],n2409:[2,3],n2406:[4],n1404:[1,2,4,6],n2403:[1,2],n824:[3],n2418:[3,4],n325:[0],n318:[2,3],n323:[2],
 kmerc:[1,4],kcoin:[1,2],kgarage:[9],koffice:[3,4],kterrasse:[7],kpost:[3],kpierre:[2,3],kroute:[0,1],kbleue:[0,1,2],
 ze_placette:[0],ze_bordeaux:[1],ze_demilune:[2],ze_troisbaies:[2],ze_perron:[2],ze_volutes:[2],ze_soleiaire:[2],ze_vert:[2],ze_pignon:[0,1],ze_grise:[2,3],ze_conduit:[1],ze_arc:[0],ze_moellons:[2],
 zc_788:[0,1,2,3],zc_pignon:[2],zc_blanche:[4,6],zc_brune:[1,2],
 zi_2276:[0,3],zi_2293:[0,3],
 zb_313:[1,2,3],zb_312:[1],zb_2393:[3],zb_2275:[3],zb_2429:[0,2,3],zb_2436:[1,2],zb_1393:[],
 zg_creme:[4],zg_brise:[2],zg_galeries:[2],zg_parapet:[4,5],zg_recoin:[2],zg_loge:[3,4],zg_planches:[2],zg_vitree:[2],zg_cabane:[2,3],
 zd_2390:[0,1,2],zd_2391:[2,3],zd_324:[0,1],zd_327:[4],zd_2434:[1,2,3],zd_2433:[0,2,3],zd_819:[0,1,2,3],zd_2648:[2,3],zd_270:[1,2],
 za_madrier:[],za_loggia:[],za_chalet:[],za_blanche:[0,1],za_grange:[1,2],za_escalier:[0,1,2],za_pompiers:[3],za_garages:[3,4],za_residence:[2,4],za_creme:[0,3],za_pignon:[1,2,3],za_parpaing:[1]},RET=.18; // côtés habillés : le mur du chalet y recule de RET, la peau prend sa place
const CREPI=0,CIMENT=1,BOIS=2,METAL=3,PIERRE=4,PEAU=5,MOEL=6,GL=8,lin=h=>{const c=new T.Color(h);return[c.r,c.g,c.b]},sc=(c,k)=>[c[0]*k,c[1]*k,c[2]*k];
let gr=1;const rn=()=>(gr=gr*16807%2147483647)/2147483647,graine=n=>{gr=n*7919+13};
const A={P:new Tas(Float32Array),N:new Tas(Int8Array),D:new Tas(Int8Array),C:new Tas(Uint8Array),U:new Tas(Float32Array),V:new Tas(Float32Array),L:new Tas(Uint8Array)},REG=[];let n0=0;
const oc=v=>Math.min(255,Math.round(Math.sqrt(Math.max(0,v))*255));
// quadrilatère a b c d, matière l, couleur k ; uv en mètres (v suit le fil du bois), at : place dans la planche
export const QUI={mb:''};
const Q=(a,b,c,d,l,k,uv,at,k2,nn)=>{if(!isFinite(a[0]+a[1]+a[2]+b[0]+b[1]+b[2]+c[0]+c[1]+c[2]+d[0]+d[1]+d[2])){if(window.__verif)(window.__nan??={})[QUI.mb]=[(window.__nan[QUI.mb]?.[0]??0)+1,new Error().stack.split('\n').slice(2,6).join(' ')];return}const x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2],X=d[0]-a[0],Y=d[1]-a[1],Z=d[2]-a[2],lx=Math.hypot(x,y,z)||1e-6,ly=Math.hypot(X,Y,Z)||1e-6;let i=y*(c[2]-a[2])-z*(c[1]-a[1]),j=z*(c[0]-a[0])-x*(c[2]-a[2]),e=x*(c[1]-a[1])-y*(c[0]-a[0]);const m=Math.hypot(i,j,e)||1;i/=m;j/=m;e/=m;
 let t=[x/lx,y/lx,z/lx];if(!uv){const o=l===BOIS?rn()*9:0;if(l===BOIS&&lx>ly){uv=[[o,o],[o,o+lx],[o+ly,o+lx],[o+ly,o]];t=[X/ly,Y/ly,Z/ly]}else{const h=Math.abs(y)<.5*lx&&Math.abs(Y)>.5*ly,p=h?a[0]*t[0]+a[2]*t[2]:(a[0]*x+a[2]*z)/lx+o,q=h?a[1]:o+(a[0]*X+a[2]*Z)/ly;uv=[[p,q],[p+lx,q],[p+lx,q+ly],[p,q+ly]]}}
 at??=[[0,0],[0,0],[0,0],[0,0]];k2??=k;const p=[a,b,c,d];for(const s of c===d?[0,1,2]:[0,1,2,0,2,3]){const g=s<2?k:k2;A.P.p3(...p[s]);if(nn)A.N.p3(...nn[s].map(v=>Math.round(v*127)));else A.N.p3(Math.round(i*127),Math.round(j*127),Math.round(e*127));A.D.p3(Math.round(t[0]*127),Math.round(t[1]*127),Math.round(t[2]*127));A.C.p3(oc(g[0]),oc(g[1]),oc(g[2]));A.U.p2(...uv[s]);A.V.p2(...at[s]);A.L.p1(l);n0++}};
const boite=(o,u,w,L,D,y0,y1,l,k,y0b,y1b)=>{y0b??=y0;y1b??=y1;const p=(a,b,y)=>[o[0]+u[0]*a+w[0]*b,y,o[1]+u[1]*a+w[1]*b],B=p(L,0,y0b),C=p(L,D,y0b),E=p(0,D,y0),F=p(0,0,y0),a=p(0,0,y1),b=p(L,0,y1b),c=p(L,D,y1b),e=p(0,D,y1);Q(E,C,c,e,l,k);Q(B,F,a,b,l,k);Q(F,E,e,a,l,k);Q(C,B,b,c,l,k);Q(e,c,b,a,l,k);Q(F,B,C,E,l,sc(k,.8))};
// mêmes outils que ceux de chalet.js : bois, peinture et métal passent par les matières d'ici, la neige et les vitres restent là-bas
export const branche=K=>{let dt=0,f=null;const M=[CREPI,-1,BOIS,BOIS,METAL,-1,BOIS,-1,-1,CIMENT],r=l=>f!=null&&l===9?f:M[l]??-1;
 const quad=(a,b,c,d,l,k,...s)=>{const m=r(l);if(m<0)K.quad(a,b,c,d,l,k,...s);else if(dt!==2)Q(a,b,c,d,m,k)},b_=n=>(o,u,w,L,D,y0,y1,l,k,a,c)=>{const m=r(l);if(m<0)K[n](o,u,w,L,D,y0,y1,l,k,a,c);else if(dt!==2)boite(o,u,w,L,D,y0,y1,m,k,a,c)};
 const R={...K,quad,box:b_('box'),box0:b_('box0'),rang:(n,g)=>{for(let j=0;j<n;j++)g(j)},dtx:v=>{dt=v;K.dtx(v)},force:Object.assign(v=>{f=v;R.force.v=v},{v:null}),K0:K};return R};
export const TUI={value:null}; // tuiles de grain, reprises par chalet.js pour les murs du vieux Beuil
const MU=[];// à dessiner dans la planche
// peau : ho = ouvertures {u,w,y,h,d profondeur,c teinte du tableau}
const peau=(M,o)=>{const{u0,u1,y0,top,ho=[],s,dessin,ret}=o,V=M.V,y1=Math.max(...[...Array(41)].map((_,i)=>top(u0+(u1-u0)*i/40)))+.05,W=Math.ceil((u1-u0)*s)+4,H=Math.ceil((y1-y0)*s)+4,R={W,H,s,u0,y0,y1,dessin};MU.push(R);const q=[];
 const us=new Set([u0,u1]);for(const h of ho){us.add(h.u);us.add(h.u+h.w)}for(let u=u0+.6;u<u1;u+=.6)us.add(u);{let m=u0;for(let i=0;i<=200;i++){const u=u0+(u1-u0)*i/200;if(top(u)>top(m))m=u}us.add(m)}const U=[...us].sort((a,b)=>a-b).filter((v,i,t)=>!i||v-t[i-1]>.004);
 for(let i=1;i<U.length;i++){const a=U[i-1],b=U[i],m=(a+b)/2,c=ho.filter(h=>h.u<m&&h.u+h.w>m).sort((x,y)=>x.y-y.y);let y=y0;for(const h of c){if(h.y>y)q.push([a,b,y,y,h.y,h.y]);y=h.y+h.h}q.push([a,b,y,y,Math.max(y,top(a)),Math.max(y,top(b))])}
 R.pose=(X,Y,TW,TH)=>{const p=(u,y)=>[(X+2+(u-u0)*s)/TW,1-(Y+2+(y1-y)*s)/TH];for(const[a,b,ya,yb,yd,yc]of q)Q(V(a,ya),V(b,yb),V(b,yc),V(a,yd),PEAU,[1,1,1],[[a,ya],[b,yb],[b,yc],[a,yd]],[p(a,ya),p(b,yb),p(b,yc),p(a,yd)])};
 const k=lin(ret);for(const u of[u0,u1])Q(V(u,y0,-(o.dr??RET+.05)),V(u,y0),V(u,top(u)),V(u,top(u),-(o.dr??RET+.05)),CREPI,k);
 for(const h of ho){const e=h.d??.14,c=h.c?lin(h.c):k,g=sc(c,.72),l=h.u,r=h.u+h.w,b=h.y,t=h.y+h.h;Q(V(l,b,-e),V(l,b),V(l,t),V(l,t,-e),CREPI,c);Q(V(r,b),V(r,b,-e),V(r,t,-e),V(r,t),CREPI,c);Q(V(l,t,-e),V(l,t),V(r,t),V(r,t,-e),CREPI,g);Q(V(l,b),V(l,b,-e),V(r,b,-e),V(r,b),CREPI,c);if(h.fond)Q(V(l,b,-e),V(r,b,-e),V(r,t,-e),V(l,t,-e),CIMENT,lin(h.fond))}};
// --- pinceaux, en mètres ---
const pinceau=(g,m)=>{const col=(h,a)=>{const c=new T.Color(h);return`rgba(${c.r*0+parseInt(h.slice(1,3),16)},${parseInt(h.slice(3,5),16)},${parseInt(h.slice(5,7),16)},${a})`};const P={
 bo:(u,y,w,h,k,a=1)=>{g.fillStyle=col(k,a);g.fillRect(u,y,w,h)},
 tache:(u,y,ru,ry,k,a)=>{g.save();g.translate(u,y);g.scale(ru,ry);const d=g.createRadialGradient(0,0,0,0,0,1);d.addColorStop(0,col(k,a));d.addColorStop(.55,col(k,a*.55));d.addColorStop(1,col(k,0));g.fillStyle=d;g.fillRect(-1,-1,2,2);g.restore()},
 // coulure : part de y et descend de h
 coul:(u,y,w,h,k,a)=>{const d=g.createLinearGradient(0,y,0,y-h);d.addColorStop(0,col(k,a));d.addColorStop(.3,col(k,a*.7));d.addColorStop(1,col(k,0));g.fillStyle=d;const n=6;for(let i=0;i<n;i++){const v=w*(1-i/n);g.globalAlpha=.3;g.fillRect(u+w/2-v/2+(rn()-.5)*w*.15,y-h*(.75+.25*rn()),v,h)}g.globalAlpha=1},
 // contour déchiqueté passant par des points, rugosité r
 bord:(p,r)=>{const o=[];p.forEach((a,i)=>{const b=p[(i+1)%p.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(l/.035)),dx=-(b[1]-a[1])/l,dy=(b[0]-a[0])/l;let e=0;for(let j=0;j<n;j++){e=e*.72+(rn()-.5)*r*1.5;const f=j?e:0;o.push([a[0]+(b[0]-a[0])*j/n+dx*f,a[1]+(b[1]-a[1])*j/n+dy*f])}});return o},
 poly:(o,k,a=1,c=g)=>{c.beginPath();o.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.fillStyle=c===g?col(k,a):k;c.fill()},
 trait:(o,l,k,a)=>{g.beginPath();o.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.lineWidth=l;g.strokeStyle=col(k,a);g.lineJoin='round';g.stroke()},
 // grain du crépi : 1 projeté, 0 lissé
 grain:(o,v)=>P.poly(o,`rgb(${Math.round(v*255)},0,0)`,1,m),
 fend:(u,y,L,a0,e=.006,k='#4a3f33')=>{const o=[[u,y]];let a=a0;for(let i=0;i<L/.05;i++){a+=(rn()-.5)*.9;a+=(a0-a)*.3;u+=Math.cos(a)*.05;y+=Math.sin(a)*.05;o.push([u,y])}P.trait(o,e*2.4,k,.18);P.trait(o,e,k,.75);return o},
 // enduit tombé : bord éclairé en bas, ombre en haut, fond gris de chaux
 chute:(p,k='#a3978a',r=.05)=>{const o=P.bord(p,r);P.poly(o.map(q=>[q[0]-.006,q[1]+.012]),'#4c4035',.7);P.poly(o.map(q=>[q[0]+.006,q[1]-.01]),'#efe4cc',.75);P.poly(o,k);P.grain(o,.35);const X=p.map(q=>q[0]),Y=p.map(q=>q[1]),a=Math.min(...X),b=Math.min(...Y),w=Math.max(...X)-a,h=Math.max(...Y)-b;g.save();g.beginPath();o.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.clip();for(let i=0;i<w*h*220;i++)P.bo(a+rn()*w,b+rn()*h,.01+rn()*.05,.008+rn()*.03,i%2?'#837667':'#bcb09c',.35);g.restore()},
 // usure générale d'un mur
 use:(u0,u1,y0,y1,f,s,n=1)=>{const S=(u1-u0)*(y1-y0);for(let i=0;i<S*2.2*n;i++)P.tache(u0+rn()*(u1-u0),y0+rn()*(y1-y0),.15+rn()*.8,.12+rn()*.7,i%2?f:s,.05+rn()*.13);for(let i=0;i<S*26*n;i++)P.tache(u0+rn()*(u1-u0),y0+rn()*(y1-y0),.015+rn()*.07,.012+rn()*.06,i%3?f:s,.10+rn()*.22);for(let i=0;i<S*.7*n;i++)P.coul(u0+rn()*(u1-u0),y1-rn()*(y1-y0)*.7,.04+rn()*.25,.4+rn()*1.6,i%2?f:s,.05+rn()*.10)}};return P};
// --- menuiseries (u,w,y,h : dans l'ouverture ; k : avancée de la face) ---
const outils=(K,M)=>{const b=(u,w,k0,k1,y0,y1,l,c,g0,g1)=>boite(M.at(u+w,k0),[-M.D[0],-M.D[1]],M.o,w,k1-k0,g0??y0,g1??y1,l,typeof c==='string'?lin(c):c,y0,y1),H=lin,
 va=(c,e=.22)=>sc(typeof c==='string'?H(c):c,1-e/2+e*rn());
 const ais=(u,w,y,h,k,c,p=.12,e=.03)=>{const n=Math.max(1,Math.round(w/p));for(let j=0;j<n;j++)b(u+w*j/n+.002,w/n-.004,k-e-rn()*.004,k-rn()*.004,y,y+h,BOIS,va(c))},
 // volet plein : ais, deux traverses, pentures plates
 volet=(u,w,y,h,k,c,o={})=>{ais(u,w,y,h,k,c,o.p??.11);if(o.bar!==0)for(const f of o.bar??[.14,.84])b(u+.01,w-.02,k,k+.022,y+h*f-.05,y+h*f+.05,BOIS,va(c,.1));if(o.pent)for(const f of[.14,.84]){const v=o.pent>0?u+w-.02-w*.62:u-.03;b(v,w*.62+.05,k+(o.bar!==0?.022:0),k+(o.bar!==0?.03:.009),y+h*f-.018,y+h*f+.018,METAL,o.kp??'#2a2522')}},
 // volet à lames : cadre et lames inclinées
 lames=(u,w,y,h,k,c,o={})=>{const e=.032,t=.055,C=()=>va(c,.12);b(u,t,k-e,k,y,y+h,BOIS,C());b(u+w-t,t,k-e,k,y,y+h,BOIS,C());for(const[v,g]of[[0,.09],[h-.07,.07],[o.mi??h*.5,.07]])b(u+t,w-2*t,k-e,k,y+v,y+v+g,BOIS,C());const p=.042;for(let v=.09;v<h-.09;v+=p){if(Math.abs(v+.02-(o.mi??h*.5)-.035)<.045)continue;Q(M.V(u+t,y+v,k-.002),M.V(u+w-t,y+v,k-.002),M.V(u+w-t,y+v+p*.95,k-e+.004),M.V(u+t,y+v+p*.95,k-e+.004),BOIS,C())}if(o.bas)b(u+t,w-2*t,k-e+.004,k-.006,y+.09,y+o.bas,BOIS,C());for(const f of[.12,.88])b(u+(o.g?0:w-.16),.16,k,k+.006,y+h*f-.012,y+h*f+.012,METAL,'#231d1a')},
 vitre=(u,w,y,h,k,sd)=>K.K0.quad(M.V(u+w,y,k),M.V(u,y,k),M.V(u,y+h,k),M.V(u+w,y+h,k),GL,[Math.min(1,w/8),Math.min(1,h/4),sd],[[0,0],[w,0],[w,h],[0,h]]),
 // fenêtre à la française : dormant, vantaux, petits bois, jet d'eau
 fen=(u,w,y,h,k,c,o={})=>{const d=.045,m=.055,v=o.v??2;vitre(u+.02,w-.04,y+.02,h-.04,k-.045,o.sd??.2);const C=()=>va(c,.12);b(u,d,k-.06,k-.012,y,y+h,BOIS,C());b(u+w-d,d,k-.06,k-.012,y,y+h,BOIS,C());b(u,w,k-.06,k-.012,y+h-d,y+h,BOIS,C());b(u,w,k-.06,k+.012,y,y+d,BOIS,C());const W=(w-2*d)/v;for(let i=0;i<v;i++){const x=u+d+W*i+.002,z=W-.004;b(x,m,k-.05,k,y+d,y+h-d,BOIS,C());b(x+z-m,m,k-.05,k,y+d,y+h-d,BOIS,C());b(x,z,k-.05,k,y+h-d-m,y+h-d,BOIS,C());b(x,z,k-.05,k+.004,y+d,y+d+m*(o.bas??1.4),BOIS,C());for(const f of o.pb??[])b(x+m,z-2*m,k-.042,k-.006,y+h*f-.014,y+h*f+.014,BOIS,C())}if(v===2)b(u+w/2-.018,.036,k,k+.012,y+d,y+h-d,BOIS,C())},
 appui=(u,w,y,p=.07,c='#b7ab95',e=.07)=>{roche(K,M,u,u+w,-.1,p,y-e,y,CIMENT,H(c),.012,.004)};return{b,ais,volet,lames,vitre,fen,appui,va}};
// bloc aux arêtes usées et aux faces bosselées ; faces f : matière de chalet.js (pierre appareillée) ou d'ici
const bruit=(x,y,z,s)=>{const h=(a,b,c)=>{const v=Math.sin(a*127.1+b*311.7+c*74.7)*43758.5453;return v-Math.floor(v)},i=Math.floor(x/=s),j=Math.floor(y/=s),k=Math.floor(z/=s),f=t=>t*t*(3-2*t),u=f(x-i),v=f(y-j),w=f(z-k),m=(a,b,t)=>a+(b-a)*t;return m(m(m(h(i,j,k),h(i+1,j,k),u),m(h(i,j+1,k),h(i+1,j+1,k),u),v),m(m(h(i,j,k+1),h(i+1,j,k+1),u),m(h(i,j+1,k+1),h(i+1,j+1,k+1),u),v),w)-.5};
// finesse du maillage des blocs (m) : à relever pour les grands murs simples
const PAS_={v:.09};
const roche=(K,M,u0,u1,k0,k1,y0,y1,l,c,r=.04,a=.03,st)=>{const lo=[u0,y0,k0],hi=[u1,y1,k1],R=Math.min(r,(u1-u0)/2.1,(y1-y0)/2.1,(k1-k0)/2.1),pt=q=>{const i=q.map((v,n)=>Math.min(hi[n]-R,Math.max(lo[n]+R,v))),d=q.map((v,n)=>v-i[n]),L=Math.hypot(...d)||1,p=q.map((v,n)=>i[n]+d[n]/L*(L>1e-5?R:0)),w=M.V(p[0],p[1],p[2]),e=s=>a*1.6*(bruit(w[0]+s,w[1],w[2],.17)*1.3+bruit(w[0]+s,w[1],w[2],.06)*.6);return M.V(p[0]+e(0),p[1]+e(37)*.8,p[2]+e(71))};
 const grid=(v)=>{const n=Math.max(1,Math.min(14,Math.round((hi[v]-lo[v])/PAS_.v)));const o=[lo[v]];if(hi[v]-lo[v]>2.5*R)o.push(lo[v]+R*.35,lo[v]+R);for(let i=1;i<n;i++){const t=lo[v]+(hi[v]-lo[v])*i/n;if(t>lo[v]+R*1.3&&t<hi[v]-R*1.3)o.push(t)}if(hi[v]-lo[v]>2.5*R)o.push(hi[v]-R,hi[v]-R*.35);o.push(hi[v]);return o};
 for(const[x,y,z,s]of[[0,1,2,1],[0,2,1,1],[2,1,0,0],[2,1,0,1]]){const X=grid(x),Y=grid(y);for(let i=1;i<X.length;i++)for(let j=1;j<Y.length;j++){const g=(p,q)=>{const o=[0,0,0];o[x]=p;o[y]=q;o[z]=s?hi[z]:lo[z];return o},q=[g(X[i-1],Y[j-1]),g(X[i],Y[j-1]),g(X[i],Y[j]),g(X[i-1],Y[j])],v=q.map(pt);if(z===0&&!s||z===1)v.reverse();const pierre=st&&z!==1;
  const N=o=>{const e=.012,d=[0,0,0],f=[0,0,0];d[x]=e;f[y]=e;const h=(o,d,g)=>pt(o.map((t,n)=>Math.min(hi[n],Math.max(lo[n],t+g*d[n])))),A=h(o,d,1),B=h(o,d,-1),C=h(o,f,1),D=h(o,f,-1),a=[A[0]-B[0],A[1]-B[1],A[2]-B[2]],b=[C[0]-D[0],C[1]-D[1],C[2]-D[2]];let n=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];const L=Math.hypot(...n)||1;return n.map(t=>t/L)},P=v,o=q.map(p=>p);if(z===0&&!s||z===1)o.reverse();
   const g0=[P[1][0]-P[0][0],P[1][1]-P[0][1],P[1][2]-P[0][2]],g1=[P[3][0]-P[0][0],P[3][1]-P[0][1],P[3][2]-P[0][2]],G=[g0[1]*g1[2]-g0[2]*g1[1],g0[2]*g1[0]-g0[0]*g1[2],g0[0]*g1[1]-g0[1]*g1[0]],nn=o.map(p=>{const n=N(p);return n[0]*G[0]+n[1]*G[1]+n[2]*G[2]<0?n.map(t=>-t):n}),l_=pierre?MOEL:l,c_=pierre?st:c;Q(...P,l_,sc(c_,1+.35*bruit(...P[0],.35)),o.map(p=>[p[x]+(z===0?.37:0),p[y]]),null,null,nn)}}};
export const outil={PAS_,outils,peau,roche,Q,boite,lin,sc,va:0,CREPI,CIMENT,BOIS,METAL,PIERRE,MOEL,graine,rn,pinceau};
// --- tuiles de grain, 512 x 512, raccordées : normale (rg), clarté (b), hauteur (a) ---
const TA=[.8,1.5,.8,1,1.1,1.3],tuiles=()=>{const S=512,D=new Uint8Array(S*S*6*4),pn=(x,y,p,q,g)=>{const h=(a,b)=>{const v=Math.sin(((a%p)+p)%p*127.1+((b%q)+q)%q*311.7+g*17.3)*43758.5453;return v-Math.floor(v)},i=Math.floor(x),j=Math.floor(y);let u=x-i,v=y-j;u=u*u*(3-2*u);v=v*v*(3-2*v);return(h(i,j)*(1-u)+h(i+1,j)*u)*(1-v)+(h(i,j+1)*(1-u)+h(i+1,j+1)*u)*v},fb=(x,y,p,q,o,g)=>{let s=0,a=.5,t=0;for(let k=0;k<o;k++){s+=a*pn(x*p,y*q,p,q,g+k);t+=a;p*=2;q*=2;a*=.55}return s/t};
 const ecrit=(l,h,c,f)=>{for(let j=0;j<S;j++)for(let i=0;i<S;i++){const n=j*S+i,x=(h[j*S+(i+1)%S]-h[j*S+(i+S-1)%S])*f,y=(h[(j+1)%S*S+i]-h[(j+S-1)%S*S+i])*f,m=Math.hypot(x,y,1),o=(l*S*S+n)*4;D[o]=127.5-x/m*127.5;D[o+1]=127.5-y/m*127.5;D[o+2]=Math.max(0,Math.min(255,c[n]*150));D[o+3]=Math.max(0,Math.min(255,h[n]*255))}};
 const N=S*S,h=new Float32Array(N),c=new Float32Array(N),ch=f=>{for(let j=0;j<S;j++)for(let i=0;i<S;i++)f(j*S+i,i/S,j/S)};graine(5);
 // crépi projeté : grains de 4 à 16 mm, agglomérés
 ch((n,u,v)=>{h[n]=.22*fb(u,v,7,7,4,1)});for(let g=0;g<9500;g++){const x=rn()*S,y=rn()*S,r=1.4+rn()*rn()*5.2,b=.08+.055*r*(.6+.8*rn()),e=.65+.7*rn();for(let j=-8;j<9;j++)for(let i=-8;i<9;i++){const d=Math.hypot(i*e,j/e)/r;if(d<1){const n=((y+j|0)+S)%S*S+((x+i|0)+S)%S;h[n]=Math.max(h[n],.12+b*Math.sqrt(1-d*d)+.18*pn(x/S*9,y/S*9,9,9,3))}}}ch((n,u,v)=>{c[n]=.70+.72*Math.min(.62,h[n])+.12*(fb(u,v,24,24,3,8)-.5)});ecrit(0,h,c,4.6);
 // ciment taloché
 ch((n,u,v)=>{const p=pn(u*90,v*90,90,90,4);h[n]=.35*fb(u,v,5,5,5,2)+.10*fb(u,v,60,60,3,6)-(p>.93?.10:0);c[n]=.80+.40*fb(u,v,6,6,5,12)-(p>.93?.10:0)});ecrit(1,h,c,4.2);
 // bois : fil vertical, cernes, quelques nœuds
 ch((n,u,v)=>{const w=u+.035*(fb(u,v,4,2,2,3)-.5),f=fb(w,v,42,3,3,5),r=.5+.5*Math.sin((w*11+1.6*fb(u,v,3,1,2,7))*6.2832);h[n]=.30*f+.10*r;c[n]=.62+.62*f*(.75+.35*r)+.06*(pn(u*200,v*8,200,8,2)-.5)});ecrit(2,h,c,3.4);
 // métal peint ou zinc patiné
 ch((n,u,v)=>{const f=fb(u,v,9,5,5,21);h[n]=.12*f;c[n]=.78+.42*f+.06*(pn(u*120,v*120,120,120,2)-.5)});ecrit(3,h,c,3);
 // pierre usée
 ch((n,u,v)=>{const p=pn(u*46,v*46,46,46,9),q=Math.abs(fb(u,v,5,5,4,14)-.5);h[n]=.42*fb(u,v,6,6,5,31)+.26*fb(u,v,38,38,4,35)-(p>.86?.14:0)-(q<.004?.06:0);c[n]=.52+.68*fb(u,v,7,7,5,33)+.34*fb(u,v,42,42,3,37)-(p>.86?.10:0)-(q<.004?.10:0)});ecrit(4,h,c,3.6);
 // moellons noyés dans un mortier débordant
 {const G=[];for(let j=0;j<9;j++)for(let i=0;i<6;i++)G.push([(i+(j%2)*.5+(rn()-.5)*.55)/6,(j+(rn()-.5)*.5)/9,.55+.7*rn(),rn()]);ch((n,u,v)=>{const U=u+.03*(fb(u,v,9,9,3,41)-.5),W=v+.03*(fb(u,v,9,9,3,51)-.5);let a=9,b=9,g=null;for(const o of G){let x=Math.abs(U-o[0]),y=Math.abs(W-o[1]);x=Math.min(x,1-x)*6;y=Math.min(y,1-y)*9;const d=Math.hypot(x,y);if(d<a){b=a;a=d;g=o}else if(d<b)b=d}const e=(b-a)-.20*g[2]+.10*(fb(u,v,14,14,3,61)-.5),t=Math.max(0,Math.min(1,e/.16)),f=fb(u,v,22,22,4,71),p=t*t*(3-2*t);const q=fb(u,v,48,48,3,81);h[n]=.24*f+.10*q+p*(.13+.12*g[3]);c[n]=(1-p)*(.72+.34*f)+p*(.60+.28*g[3]+.55*(f-.5))+.22*(q-.5)})}ecrit(5,h,c,4.6);
 const t=new T.DataArrayTexture(D,S,S,6);t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;t.anisotropy=8;t.needsUpdate=true;t.onUpdate=()=>{t.image.data=null;t.onUpdate=null};return t};
export function peaux(G){if(!n0&&!MU.length)return;
 // planche : rangées de hauteur décroissante
 const TW=3328;MU.sort((a,b)=>b.H-a.H);let x=0,y=0,h=0;for(const r of MU){if(x+r.W>TW){x=0;y+=h;h=0}r.X=x;r.Y=y;x+=r.W;h=Math.max(h,r.H)}const TH=y+h,c=document.createElement('canvas'),m=document.createElement('canvas');c.width=TW;c.height=TH;m.width=TW/2;m.height=TH/2;const g=c.getContext('2d'),e=m.getContext('2d');e.fillStyle='#f00';e.fillRect(0,0,TW,TH);
 for(const r of MU){for(const[q,f]of[[g,1],[e,.5]]){q.save();q.setTransform(1,0,0,1,0,0);q.beginPath();q.rect(r.X*f,r.Y*f,r.W*f,r.H*f);q.clip();q.setTransform(r.s*f,0,0,-r.s*f,(r.X+2-r.u0*r.s)*f,(r.Y+2+r.y1*r.s)*f)}graine(r.W);r.dessin(pinceau(g,e),r);g.restore();e.restore();r.pose(r.X,r.Y,TW,TH)}
 const tx=(k,s)=>{const t=new T.CanvasTexture(k);if(s)t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.onUpdate=()=>{k.width=k.height=1;t.onUpdate=null};return t},U={at:{value:tx(c,1)},mk:{value:tx(m)},ti:(TUI.value??=tuiles(),TUI),sunD:{value:sun}};
 const mt=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,shadowSide:T.DoubleSide});mt.onBeforeCompile=s=>{Object.assign(s.uniforms,U);
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 ta;attribute vec2 um,ua;attribute float lay;varying vec3 vP,vTa;varying vec2 vM,vA;varying float vL;').replace('#include <begin_vertex>','#include <begin_vertex>\nvP=position;vL=lay;vM=um;vA=ua;vTa=normalMatrix*ta;').replace('#include <color_vertex>','vColor=color*color;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
precision highp sampler2DArray;varying vec3 vP,vTa;varying vec2 vM,vA;varying float vL;uniform sampler2D at,mk;uniform sampler2DArray ti;uniform vec3 sunD;float gS;vec2 gN;${SKY}`)
  .replace('#include <map_fragment>',`int L=int(vL+.5);vec4 d;float dd=length(vViewPosition),k=1.;gS=.02;if(L==5){float g=texture2D(mk,vA).r;diffuseColor.rgb=texture2D(at,vA).rgb;d=mix(texture(ti,vec3(vM/1.5,1.)),texture(ti,vec3(vM/.8,0.)),g);k=mix(.7,.72,g);diffuseColor.rgb*=.86+.24*texture(ti,vec3(vM/6.3,1.)).b*1.7*.6+.06;}
 else{float e=L==0?.8:L==1?1.5:L==2?.8:L==3?1.:L==6?1.3:1.1;d=texture(ti,vec3(vM/e,float(L==6?5:L)));k=L==3?.35:L==2?.8:L==0?.72:1.;gS=L==3?.07:L==2?.045:.02;}
 // la courbe d'image finale pousse les couleurs : on les rentre avant
 diffuseColor.rgb*=d.b*1.7;gN=(d.rg*2.-1.)*k*(1.-smoothstep(25.,110.,dd));`)
  .replace('#include <normal_fragment_maps>','{vec3 t=normalize(vTa-normal*dot(vTa,normal)),b=cross(normal,t);if(!gl_FrontFacing)b=-b;normal=normalize(normal+t*gN.x+b*gN.y);}')
  .replace('#include <color_fragment>',`#include <color_fragment>
 {vec3 q=diffuseColor.rgb;float l=dot(q,vec3(.3,.59,.11));diffuseColor.rgb=L==2?mix(vec3(l),q,.80)*mix(vec3(1.),vec3(.95,1.08,.72),smoothstep(.45,.85,1.-q.b/max(q.r,.001))):L==3?mix(vec3(l),q,.8):L==6?mix(vec3(l),q,.62):mix(vec3(l),q,.80)*vec3(1.05,.985,.94);}`)
  .replace('#include <opaque_fragment>',`{vec3 V=normalize(cameraPosition-vP),w=normalize((vec4(normal,0.)*viewMatrix).xyz),R=reflect(-V,w),H=normalize(V+sunD);float F=pow(1.-max(dot(V,w),0.),5.),li=clamp(reflectedLight.directDiffuse.g/max(diffuseColor.g,.02),0.,1.);vec3 sk=R.y>0.?skyCol(R,sunD):vec3(.36,.36,.36)*jrF(sunD);outgoingLight+=sk*gS*(.35+1.4*F)+vec3(1.,.93,.82)*pow(max(dot(w,H),0.),L==3?60.:28.)*li*gS*4.;outgoingLight+=diffuseColor.rgb*vec3(.115,.120,.130)*jrF(sunD);}
 #include <opaque_fragment>`)};
 const ge=new T.BufferGeometry(),at=(n,k,s,z)=>ge.setAttribute(n,new T.BufferAttribute(A[k].fin(),s,z));at('position','P',3);at('normal','N',3,true);at('ta','D',3,true);at('color','C',3,true);at('um','U',2);at('ua','V',2);at('lay','L',1);const o=new T.Mesh(ge,mt);o.castShadow=o.receiveShadow=true;{const l=ge.attributes.lay.array;o.userData.det=Uint8Array.from({length:l.length/3},(_,t)=>l[t*3]===4?1:0)}o.name='immeuble';G.add(o);MU.length=0;n0=0}
