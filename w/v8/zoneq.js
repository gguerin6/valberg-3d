// place des Launes : sol relevé (laser + photo aérienne IGN), remplace le terrain et les routes génériques
let G=null;export const QR=[1541,1661,-1023,-941];
export const inQ=(x,z,m=2)=>x>QR[0]+m&&x<QR[1]-m&&z>QR[2]+m&&z<QR[3]-m;
export const setQ=g=>{const b=atob(g.y),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);const v=new Uint16Array(u.buffer);G={...g,v}};
export const qy=(x,z)=>{const u=Math.max(0,Math.min(G.nx-1.001,(x-G.x0)/G.st)),v=Math.max(0,Math.min(G.nz-1.001,(z-G.z0)/G.st)),a=u|0,b=v|0,s=u-a,t=v-b,q=b*G.nx+a,V=G.v;return 1540+((V[q]*(1-s)+V[q+1]*s)*(1-t)+(V[q+G.nx]*(1-s)+V[q+G.nx+1]*s)*t)/1000};
const sm=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)},ed=(x,z)=>Math.min(x-QR[0],QR[1]-x,z-QR[2],QR[3]-z);
export const qe=(x,z)=>sm((ed(x,z)-.5)/4),qs=(x,z)=>sm((ed(x,z)-1)/3)*.55;
// terrain : abaissé sous le sol relevé
export const sousQ=(x,z,h)=>ed(x,z)<=0?h:h+(qy(x,z)-h)*qe(x,z)-qs(x,z);
// arbres du modèle laser remplacés par les feuillus nus modélisés, et abords dégagés
const AR=[[1618.6,-959.8,4.5],[1598.4,-951,4],[1605.2,-957,3],[1565,-972.6,2.2],[1563.6,-967.4,2.2],[1561.6,-962.4,2.2],[1610.6,-1003.2,3.5],[1599,-1012.6,2.5],[1644,-976.5,6],[1622.8,-967,3.6],[1616.6,-967.5,3],[1613.4,-957.5,6],[1622,-1003,8.5],[1591,-1022.6,6.5],[1546.5,-1031,7.5],[1597,-1018,4],[1570,-999.6,4]];
export const pasArbre=(x,z)=>AR.some(a=>Math.hypot(a[0]-x,a[1]-z)<a[2])||inQ(x,z,0)&&(x>1571&&x<1604&&z>-1002&&z<-957||x>1606&&x<1637&&z>-994&&z<-963);
