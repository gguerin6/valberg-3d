// Beuil, entrée de l'avenue du Comté : rampe piétonne entre la chaussée (voie 17) et le haut mur de pierre. Tracé et altitudes lus au laser.
// Dans les données de l'IGN la rampe (voie 88) est une route de 8 m fondue avec l'avenue : ici chaque côté du mur ne connaît que sa voie (roads.js, patch52.py).
const chemin=P=>{const S=[0];for(let i=1;i<P.length;i++)S.push(S[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));return{P,S,L:S[S.length-1]}};
// mur bas, vu de la chaussée, de gauche à droite ; mur haut, vu de la rampe
export const M1=chemin([[2916.9,-1516.5],[2919.7,-1510],[2922.8,-1505],[2924.9,-1500],[2927.8,-1495],[2930.8,-1490],[2933.6,-1485],[2936.6,-1480],[2939.7,-1475],[2943,-1469.5]]);
export const M2=chemin([[2914.6,-1525.3],[2917.9,-1520],[2920.8,-1515],[2923.9,-1510],[2926.3,-1505],[2927.6,-1502.9],[2929.4,-1503.9],[2931.6,-1500],[2935.6,-1495],[2936.8,-1493.1]]);
export const li=(T,v)=>{if(v<=T[0][0])return T[0][1];for(let i=1;i<T.length;i++)if(v<=T[i][0]){const[a,b]=T[i-1],[c,d]=T[i];return b+(d-b)*(v-a)/(c-a)}return T[T.length-1][1]};
const HA=[[0,1443.4],[4,1443.68],[7.1,1443.92],[9.1,1444.15],[13,1444.6],[17,1445],[20.4,1445.33],[24.2,1445.72],[28.2,1446.15],[32,1446.57],[35.7,1446.91],[39.7,1447.3],[43.6,1447.68],[46,1447.95],[47.6,1447.95],[49.4,1447.4],[51.4,1447.12],[54.1,1447]],
 TO=[[0,1444],[2,1445.5],[4.1,1446.35],[6.2,1446.6],[10.2,1446.95],[12,1447.05],[16,1447.45],[19.9,1447.8],[23.5,1447.9],[26,1448],[28.1,1448.4],[32.5,1448.95],[39,1449.45],[41.3,1449.8]];
export const haut=s=>li(HA,s),tete=s=>li(TO,s);
// projection : s le long, k vers celui qui regarde
export const proj=(C,x,z)=>{let b=1e9,s=0,k=0;const n=C.P.length;for(let i=1;i<n;i++){const a=C.P[i-1],q=C.P[i],L=C.S[i]-C.S[i-1],dx=(q[0]-a[0])/L,dz=(q[1]-a[1])/L,u=(x-a[0])*dx+(z-a[1])*dz,t=Math.max(0,Math.min(L,u)),d=Math.hypot(x-a[0]-dx*t,z-a[1]-dz*t);if(d<b){b=d;s=C.S[i-1]+(i===1&&u<0||i===n-1&&u>L?u:t);k=(-(x-a[0])*dz+(z-a[1])*dx>=0?1:-1)*d}}return[s,k]};
const FIN=41; // au-delà, la rampe retrouve la chaussée du jeu devant le 321
// c : 1 côté avenue, 2 rampe, 3 derrière le mur haut ; s, k : le long du mur bas ; y : altitude de la rampe
const Z={c:0,s:0,k:0,y:0,sd:0,s2:0,k2:0};
export const zone=(x,z)=>{if(x<2905||x>2958||z<-1527||z>-1462)return null;const[s,k]=proj(M1,x,z);if(s<0||s>M1.L+.6||k>13||k<-16)return null;Z.s=s;Z.k=k;Z.y=haut(s);if(k>0){Z.c=1;return Z}
 const[a,b]=proj(M2,x,z);Z.s2=a;Z.k2=b;Z.c=a>=0&&a<=M2.L&&b<0?3:2;Z.sd=s<FIN?Math.min(.29,Math.min(s,FIN-s)+.01)+(k<-3?2-k-3:0):-1;return Z};
// une voie à ignorer de ce côté du mur ; ch : numéro de la voie
export const ignore=(Z,ch,s)=>Z.c===1?ch===88:Z.c===3||ch===17||ch===88&&Z.s<FIN;
// terrain : bas au pied du mur, plat sur la rampe, haut derrière le grand mur
export const sol=(x,z,h,ty)=>{const Z=zone(x,z);if(!Z)return h;if(Z.c===1||Z.k>-.85&&Z.s<M1.L-1)return Math.min(h,ty);if(Z.c===3&&Z.k2<-1.2)return Z.k2>-2.4?Math.max(h,tete(Z.s2)-.06):h;
 if(Z.c===3||Z.s2>=0&&Z.s2<27.5)return Z.y-.03;return Z.k>-3.1&&Z.s<46.5?Z.y-.03:h};
export const surRampe=(x,z)=>{const Z=zone(x,z);return!!Z&&Z.c>1&&Z.s<M1.L};
