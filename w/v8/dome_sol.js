// Valberg, abords du Dôme : altitudes de la place, de la pelouse et de l'allée du 737, tracé du pied de l'aile courbe. Lu par va_d.js (dessin) et roads.js (terrain).
// Mesuré sur les photos de rue IGN 2026 (rayons croisés, calés sur les faîtes laser du 737) : ± 0,2 m ; la pelouse, moins vue, ± 0,4 m.
const li=(T,v)=>{if(v<=T[0][0])return T[0][1];for(let i=1;i<T.length;i++)if(v<=T[i][0]){const[a,b]=T[i-1],[c,d]=T[i];return b+(d-b)*(v-a)/(c-a)}return T[T.length-1][1]},cl=t=>t<0?0:t>1?1:t,ds=t=>{t=cl(t);return t*t*(3-2*t)};
export{li};
export const CX=-1679.85,CZ=-1635.15,plan=(x,z)=>1679.4-.066*(x-CX)-.066*(z-CZ); // disque incliné, il monte vers le nord-ouest
const RUE=[[-1656,1678.46],[-1646.3,1677.94],[-1638.9,1677.54],[-1631.5,1677.13],[-1624.2,1676.72],[-1615.8,1676.3],[-1611.8,1676.14],[-1604.7,1675.87],[-1596.9,1675.61],[-1588.9,1675.36],[-1581,1675.15],[-1573.7,1674.96]];
export const rue=z=>li(RUE,z); // chaussée de la voie 28
export const xE=z=>li([[-1645.5,-1667.4],[-1640,-1666.8],[-1627.5,-1666.9],[-1616,-1667.4],[-1607,-1669],[-1597,-1670],[-1587,-1671.2],[-1577,-1673.4]],z); // limite dalles / trottoir rouge
// trottoir rouge devant la place : largeur du bord de chaussée (x, z) aux dalles, dans le sens (gx, gz) ; 0 ailleurs. rues.js le dessine d'une seule pièce
export const large=(x,z,gx,gz)=>{if(x>-1658||x<-1672||z>-1577.6||z<-1646.2||gx>-.6)return 0;let W=3;for(let i=0;i<4;i++)W=(xE(z+gz*W)-x)/gx;return W>1.2&&W<7?W:0};
// pied de la façade de l'aile, du sud au nord ; k > 0 vers la place
export const AILE=[[-1684,-1586.5],[-1686.2,-1590.5],[-1688,-1594.7],[-1689.8,-1600],[-1690.9,-1605],[-1691.6,-1610.9],[-1692.9,-1616],[-1693.4,-1621],[-1692.9,-1626.5],[-1691.4,-1631.5],[-1689.6,-1635.5]];
export const S_=[0];for(let i=1;i<AILE.length;i++)S_.push(S_[i-1]+Math.hypot(AILE[i][0]-AILE[i-1][0],AILE[i][1]-AILE[i-1][1]));
export const proj=(x,z)=>{let b=1e9,s=0,k=0;const n=AILE.length;for(let i=1;i<n;i++){const a=AILE[i-1],q=AILE[i],L=S_[i]-S_[i-1],dx=(q[0]-a[0])/L,dz=(q[1]-a[1])/L,u=(x-a[0])*dx+(z-a[1])*dz,t=Math.max(0,Math.min(L,u)),d=Math.hypot(x-a[0]-dx*t,z-a[1]-dz*t);if(d<b){b=d;s=S_[i-1]+(i===1&&u<0||i===n-1&&u>L?u:t);k=(-(x-a[0])*dz+(z-a[1])*dx>=0?1:-1)*d}}return[s,k]};
// bord ouest des dalles, au sud de l'aile : mur ouest de la promenade
export const xO=z=>li([[-1586.5,-1687.6],[-1578.6,-1682.6]],z);
// place : descend du trottoir vers l'aile
export const place=(x,z)=>{const e=rue(z)+.24,w=li([[-1626,1676.1],[-1600,1676],[-1587,1675.65],[-1577,1675.3]],z),t=ds((xE(z)-x)/6.5);return e+(w-e)*t};
const PT=[[-1699,-1645,1681],[-1702,-1636,1681],[-1706,-1626,1681],[-1698,-1619,1680.75],[-1697,-1609,1680.5],[-1695.5,-1602,1679.6],[-1693.5,-1596,1678.6],[-1691,-1590,1677.4],[-1687.5,-1583,1676.4],[-1692,-1642,1680.7],[-1686,-1647,1680.35],[-1679.5,-1648.5,1680],[-1672.5,-1645.5,1679],[-1668.5,-1640,1677.95],[-1669.5,-1634,1677.6],[-1668.4,-1629.5,1677.25],[-1667.4,-1645.5,1678.2],[-1669.5,-1649.5,1678.6],[-1673.5,-1651.8,1679],[-1677.8,-1653,1679.6],[-1684,-1654.3,1679.9],[-1690.5,-1655.8,1680.15],[-1694,-1654,1680.3],[-1697,-1657.4,1680.05]];
export const pelouse=(x,z)=>{let a=0,b=0;for(const p of PT){const d=(x-p[0])**2+(z-p[1])**2+.3,w=1/(d*d);a+=w*p[2];b+=w}return a/b};
const Z=[[-1666.9,-1627.5],[-1666.8,-1640],[-1667.4,-1645.5],[-1669.5,-1649.5],[-1673.5,-1651.8],[-1677.8,-1653.2],[-1690.5,-1656.3],[-1697.3,-1657.4],[-1698.6,-1652],[-1711.6,-1619],[-1704,-1613],[-1700,-1600],[-1694.5,-1588],[-1689,-1580.5],[-1683.4,-1577],[-1673.4,-1577],[-1671.2,-1587],[-1670,-1597],[-1669,-1607],[-1667.4,-1616]],OU=[9,14]; // OU : côtés qui se fondent dans le terrain d'origine
const de=(x,z)=>{let c=false;for(let i=0,j=Z.length-1;i<Z.length;j=i++)if((Z[i][1]>z)!==(Z[j][1]>z)&&x<(Z[j][0]-Z[i][0])*(z-Z[i][1])/(Z[j][1]-Z[i][1])+Z[i][0])c=!c;return c};
const TAL=[[-1878.5,-1696],[-1877,-1690],[-1873.8,-1682],[-1870,-1674],[-1865.8,-1666],[-1864.9,-1662],[-1865.5,-1654],[-1861,-1650],[-1850,-1650],[-1846,-1655],[-1851,-1664],[-1855,-1672],[-1868,-1696]],enTalus=(x,z)=>{if(x<-1879||x>-1845||z<-1697||z>-1649)return false;let c=false;for(let i=0,j=TAL.length-1;i<TAL.length;j=i++){const a=TAL[i],b=TAL[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])c=!c}return c}; // crête de talus : relief du laser, sans la pente automatique de la voie
const MARGE=3.5; // une maille du relief de Valberg (3,3 m) : le sol reste bas d'autant derrière les façades
// altitude du terrain, ou null hors du secteur ; h : terrain d'origine
// creux au pied d'un mur longé par une route en remblai (le talus automatique de la route l'enterrait) :
// gauche et droite du mur vu de face, altitude du pied, distance du mur au bord de route, terrain d'origine selon la distance au mur
const FO=[[-1675.4,-1814.5,-1683.6,-1820.6,1719.2,3.6,[[-6,1717.7],[-4,1719.2],[-2,1720.4],[-.5,1720.95],[.5,1721.1],[1.5,1721.25],[3.6,1721.35]]] // 1952
 ].map(([ax,az,bx,bz,y,p,o])=>{const L=Math.hypot(bx-ax,bz-az);return{ax,az,ux:(bx-ax)/L,uz:(bz-az)/L,L,y,p,o}});
const fosse=(x,z)=>{for(const f of FO){const X=x-f.ax,Z=z-f.az,u=X*f.ux+Z*f.uz,k=-X*f.uz+Z*f.ux;if(k>f.p||k<-5||u<-4||u>f.L+4)continue;let i=1;while(i<f.o.length-1&&k>f.o[i][0])i++;const[a,b]=f.o[i-1],[c,d]=f.o[i],o=b+(d-b)*(k-a)/(c-a),t=Math.max(0,(k-1)/(f.p-1)),h=f.y+(f.o.at(-1)[1]-f.y)*t*t*(3-2*t)+Math.max(0,-u-.5,u-f.L-.5)*1.1;if(h<o-.03)return h}return null};
export const solDome=(x,z,h)=>{const fo=fosse(x,z);if(fo!==null)return fo;if(enTalus(x,z))return h;if(x<-1712||x>-1666||z<-1658||z>-1576||!de(x,z))return null;const r=Math.hypot(x-CX,z-CZ),[s,k]=proj(x,z);
 const bas=z>-1587?x>xO(z)-1:k>-MARGE&&z>-1639&&(x<CX||z>-1632.5)||r<11.6&&z>-1639;
 if(bas)return place(x,z)-.16;
 let y=pelouse(x,z);if(r<12.6)y=Math.min(y,plan(x,z)-.42);
 let d=1e9;for(let i=OU[0];i<OU[1];i++){const a=Z[i],b=Z[i+1],ex=b[0]-a[0],ez=b[1]-a[1],t=cl(((x-a[0])*ex+(z-a[1])*ez)/(ex*ex+ez*ez));d=Math.min(d,Math.hypot(x-a[0]-ex*t,z-a[1]-ez*t))}
 const f=ds(d/4);return h+(y-.05-h)*f};
// rien de l'ancien mobilier ni d'arbre ici : place, aile, dôme et pelouse
export const surDome=(x,z)=>x>-1712&&x<-1664&&z>-1658&&z<-1576&&(de(x,z)||x>-1673.4&&x<xE(z)+3.4&&z>-1650);
