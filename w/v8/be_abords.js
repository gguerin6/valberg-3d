// Beuil, abords des rues : poteaux, lampes et câbles de l'avenue du Comté et de la route de Nice, garde-corps de l'avenue côté vallée.
// Places calées sur les photos de rue (IGN 2026 ; regard seulement) et le laser. Avenue : à 1 m près ; route de Nice : à 2 m près ; hauteurs à 50 cm près.
// Suite du poteau (3047.5,-1450.9) de bd_murs.js, qui n'est pas redessiné ici.
import{presEscalier}from'./rues.js';
const HP=2,ME=4,CI=9;
// têtes des lampes [x,y,z], pour la lumière de nuit (rempli à la construction)
export const LAMPES=[];
// x, z, hauteur au-dessus du sol, lampes [direction x, direction z], matière (b bois, g gris)
const PO={P00:[2898.6,-1528,8,[[.4,-.92]],'b'],P0:[2909.9,-1507.6,8.6,[[.86,-.5],[-.86,.5]],'b'],P1:[2921.6,-1487.2,8.9,[[.86,-.5],[-.86,.5]],'b'],P2:[2938.5,-1461.3,8.6,[[.5,-.87]],'b'],P3:[2960.3,-1460.2,8.4,[[.08,1]],'b'],P4:[2984,-1458.3,8.4,[],'b'],P5:[3000,-1446.4,8.2,[],'b'],P5b:[3010.1,-1456.9,8.4,[],'b'],P6:[3031,-1453.2,8.4,[],'b'],
 N1:[2854.2,-1536,8.2,[[.86,-.5]],'g'],N2:[2866.4,-1515,8.2,[[.86,-.5]],'g'],N3:[2872.7,-1521.9,7.3,[],'b'],
 R1:[3005,-1391.8,9.4,[[.8,-.6]],'b'],R2:[3017.6,-1376.9,8,[],'b'],R3:[3027.5,-1366.3,8,[],'b'],
 S1:[3064,-1323.3,8.4,[[.7,-.7]],'b'],S2:[3081,-1304.8,8.5,[[-.6,-.8]],'b'],S3:[3089,-1316.6,5.5,[],'b']};
// câbles : de, à, flèche ; X = attache du poteau déjà dessiné
const CA=[['P00','P0',.6],['P0','P1',.7],['P1','P2',.8],['P2','P3',.6],['P3','P4',.6],['P4','P5b',.7],['P5b','P6',.5],['P6','X',.4],['P4','P5',.4],['P5','P6',.8],['N1','N2',.6],['R1','R2',.5],['R2','R3',.4],['S1','S2',.6]];
// garde-corps brun de l'avenue, juste derrière les frênes, du carrefour au poteau P2
const GC=[[2898.4,-1526.6],[2906.4,-1513.1],[2912.4,-1502.6],[2919.9,-1489.1],[2926.4,-1477.6],[2930.4,-1470.6],[2933.9,-1465]];
// poteaux dessinés par be_bas.js : attaches des câbles
const DEJA={P4:[2983.1,1456.4,-1457.2],P5b:[3007.95,1456.9,-1455.95],P6:[3032.25,1457.8,-1452.8]};
export const abords=(K,X,m)=>{const{tube,fin}=X,h=(x,z)=>K.hAt(x,z),A={X:[3047.55,1458.35,-1450.9],...DEJA};for(let i=LAMPES.length;i--;)if(!LAMPES[i].fixe)LAMPES.splice(i,1);
 for(let[n,[x,z,H,L,k]]of Object.entries(PO)){if(DEJA[n])continue;if(presEscalier(x,z,1.1))for(let i=0;i<30;i++){const X=x+Math.cos(i*2.399)*(.3+i*.05),Z=z+Math.sin(i*2.399)*(.3+i*.05);if(!presEscalier(X,Z,1.15)){x=X;z=Z;break}}const y=h(x,z),t=y+H,e=.02+.05*Math.abs(Math.sin(x*7.3)),g=k==='g';
  tube([[x,y-.5,z],[x+e*.5,y+H/2,z],[x+e,t,z]],g?.075:.12,g?'#7f8486':'#6d5c4b',0,8);if(!g)tube([[x+e,t,z],[x+e,t+.05,z]],.13,'#4d5052',0,8);A[n]=[x+e,t-.25,z];
  for(const[i,[a,b]]of L.entries()){const w=t-(i?2.1:1.1),q=[x+a*1.25,w+.42,z+b*1.25],r=[q[0]+a*.6,q[1]+.03,q[2]+b*.6];tube([[x,w,z],[x+a*.35,w+.3,z+b*.35],q],.026,'#a4a7a8',0,6);tube([q,r],.075,'#c3c5c4',1,8);LAMPES.push([(q[0]+r[0])/2,q[1]-.04,(q[2]+r[2])/2])}}
 for(const[a,b,f]of CA){if((DEJA[a]||a==='X')&&(DEJA[b]||b==='X'))continue;const p=A[a],q=A[b];tube([...Array(17)].map((_,i)=>{const t=i/16;return[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t-4*f*t*(1-t),p[2]+(q[2]-p[2])*t]}),.011,'#1d1c1b',0,4)}
 // garde-corps : longrine de ciment, poteaux, main courante, barreaux ; plaques pleines (le dessin découpé n'est pas repris)
 const H=K.hex,FE=H('#3f2a25'),MC=H('#5d3a2e'),PL=H('#3a2723'),BE=H('#96918a');let s=0;
 for(let i=1;i<GC.length;i++){const a=GC[i-1],b=GC[i],L=Math.hypot(b[0]-a[0],b[1]-a[1]),d=[(b[0]-a[0])/L,(b[1]-a[1])/L],o=[-d[1],d[0]],n=Math.max(1,Math.round(L/2.4)),w=L/n,at=(u,k=0)=>[a[0]+d[0]*u+o[0]*k,a[1]+d[1]*u+o[1]*k];
  // boîte de longueur l à partir de u ; bas et haut suivent la pente entre g0 et g1
  const bo=(u,l,e,y0,y1,z0,z1,M,c)=>K.box(at(u+l,-e/2),[-d[0],-d[1]],o,l,e,z0,z1,M,c,y0,y1);
  for(let j=0;j<n;j++,s++){const u=j*w,g=h(...at(u)),q=h(...at(u+w)),y=t=>g+(q-g)*t;
   bo(u,w,.3,g-.3,g+.1,q-.3,q+.1,CI,BE);bo(u,w,.055,g+1.08,g+1.135,q+1.08,q+1.135,ME,MC);bo(u-.025,.05,.05,g+.05,g+1.08,g+.05,g+1.08,ME,FE);
   bo(u,w,.03,g+.93,g+.96,q+.93,q+.96,ME,FE);bo(u,w,.03,g+.2,g+.23,q+.2,q+.23,ME,FE);
   const pq=s%4===2;if(pq){const c=y(.5);bo(w*.5+u-.36,.72,.02,c+.24,c+.92,c+.24,c+.92,ME,PL)}
   fin(()=>{const N=Math.round(w/.135);for(let t=1;t<N;t++){const f=t/N;if(pq&&Math.abs(f-.5)*w<.38)continue;const c=y(f);bo(u+w*f-.007,.014,.014,c+.22,c+.94,c+.22,c+.94,ME,FE)}})}}
 X.choc?.({at:(u,k)=>[u,k]},GC,h(...GC[0])-3,h(...GC[0])+9)};
// à moins de 14 m d'une ligne relevée : le jeu n'y ajoute ni poteau ni lampadaire automatique (roadmesh.js)
// Valberg entier : lampadaires relevés un par un (mobilier_vues.txt, type lpd), aucun semis automatique
export const releve=(x,z)=>x>-2750&&x<-250&&z>-2750&&z<-400||Math.hypot(x-2994.5,z+1358.5)<7||x<-1360&&(Math.hypot(x+1661,z+1607)<7||Math.hypot(x+1511,z+1793)<11||Math.hypot(x+1592,z+1794)<9||Math.hypot(x+1370,z+1755)<14||Math.hypot(x+1418,z+1745)<16||Math.hypot(x+1376,z+1771)<8)||CA.some(([a,b])=>{const p=PO[a],q=PO[b]||[3047.5,-1450.9],u=q[0]-p[0],v=q[1]-p[1],t=Math.max(0,Math.min(1,((x-p[0])*u+(z-p[1])*v)/(u*u+v*v)));return Math.hypot(p[0]+u*t-x,p[1]+v*t-z)<14});
