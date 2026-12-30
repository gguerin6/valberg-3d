// Place Charles Ginésy, Valberg : dalles de pierre grises et roses en bandes biaises, dessinées dans la matière du terrain (patch54.py).
// Contour et bandes lus sur la photo aérienne de l'IGN (0,2 m), format des dalles lu sur les photos de rue de 2026.
import{sect}from'./va_s_d.js';
export const PLG=[[-1682,-1467],[-1668.5,-1489.5],[-1655,-1489.5],[-1651,-1492],[-1651,-1520],[-1650,-1564],[-1641,-1561],[-1612,-1546],[-1598,-1551],[-1592,-1557.5],[-1581,-1567],[-1570,-1560],[-1560,-1552],[-1546,-1548],[-1521.6,-1541],[-1521.6,-1512],[-1539,-1512],[-1539,-1479],[-1527,-1477.8],[-1527,-1453.6],[-1531.5,-1449.4],[-1556,-1449.2],[-1556.5,-1452.4],[-1565,-1453],[-1585,-1457],[-1598,-1461],[-1615,-1463],[-1626,-1467],[-1657,-1469]];
const COUR=[[-1650.5,-1518],[-1616,-1512],[-1616,-1492],[-1650.5,-1491]]; // cour goudronnée derrière les maisons
const de=(P,x,z)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++)if((P[i][1]>z)!==(P[j][1]>z)&&x<(P[j][0]-P[i][0])*(z-P[i][1])/(P[j][1]-P[i][1])+P[i][0])c=!c;return c};
/** le point est sur les dalles de la place */
export const surDalles=(x,z)=>x>-1690&&x<-1521&&z>-1568&&z<-1449&&de(PLG,x,z);
// limites des bandes roses, en travers (m) : grande place (37°), aile nord-ouest (126°)
const A=[-2220,-2216,-2209.5,-2205,-2200,-2197,-2193,-2189,-2182,-2172.5,-2167,-2163.5,-2156,-2151.5,-2143,-2139.5];
const B=[-325.2,-319.6,-317,-309];
const f=v=>v.toFixed(2),t2=(n,L)=>`const vec2 ${n}[${L.length}]=vec2[${L.length}](${L.map(p=>`vec2(${f(p[0])},${f(p[1])})`)});`,t1=(n,L)=>`const float ${n}[${L.length}]=float[${L.length}](${L.map(f)});`;
// trottoirs d'enrobé rouge du carrefour du Dôme (photo de rue c35a7f55 et vue aérienne) : jardin de la tour, devant l'école
const ROUG=[[[-1658.7,-1597],[-1658.7,-1604.5],[-1657.6,-1607.6],[-1655,-1609.3],[-1651.7,-1608],[-1650.6,-1605.3],[-1652.3,-1603.4],[-1655,-1604.4],[-1657.4,-1602.6],[-1657.4,-1597]],
 [[-1657,-1642],[-1657.1,-1627.4],[-1652,-1622],[-1648,-1617.6],[-1643,-1615.4],[-1636,-1609.6],[-1630,-1604],[-1628.6,-1605.6],[-1637,-1614],[-1645.6,-1623.4],[-1651.6,-1630],[-1655.3,-1636.5],[-1655.6,-1642]],
 // trottoir rouge devant le 728 (photos de rue e61174, 782c67)
 [[-1455.6,-1457.4],[-1475,-1463.6],[-1492.4,-1468.2],[-1494.9,-1469.4],[-1498.4,-1470.6],[-1502.2,-1472.3],[-1506,-1475.6],[-1506.5,-1479.5],[-1489,-1477.6],[-1458.1,-1470.7],[-1452,-1467.1]],
 // avenue Saint-Bernard, plateau devant la chapelle (photos de rue 971bc4, c675e0)
 [[-1295.6,-1359.6],[-1316.7,-1372.9],[-1319.9,-1367.5],[-1298.8,-1354.4]],
 // pointe entre l'avenue et la rue du Dôme, devant la brasserie (photo de rue du carrefour)
 [[-1686.3,-1482.5],[-1687.4,-1484],[-1689,-1484.95],[-1691,-1485.85],[-1693,-1486.65],[-1695,-1487.2],[-1697.3,-1487.9],[-1697.6,-1478.4],[-1695,-1478.55],[-1693,-1478.85],[-1691,-1479.35],[-1689,-1480.05],[-1687.3,-1481]]];
const zR=(n,L)=>`d=1e9;s=1.;for(int i=0,j=${L.length-1};i<${L.length};j=i,i++){vec2 e=${n}[j]-${n}[i],w=p-${n}[i],b=w-e*clamp(dot(w,e)/dot(e,e),0.,1.);d=min(d,dot(b,b));bvec3 q=bvec3(p.y>=${n}[i].y,p.y<${n}[j].y,e.x*w.y>e.y*w.x);if(all(q)||all(not(q)))s=-s;}k=max(k,-s*sqrt(d));`;
/** passages piétons dessinés à la main : a, b (traversée), longueur des bandes */
export const ZEBRES=[[-1653,-1623,-1653,-1608.8,2.7],[-1680.8,-1490.4,-1677.8,-1489.8,2.3],...sect('zebres')]; // place Ginésy : bandes vers la droite de la rue du Dôme
export const DALG=`${ROUG.map((L,i)=>t2('ROU'+i,L)).join('')}
void rougeD(inout vec3 c,vec2 p,vec3 n2){if((p.x<-1664.||p.x>-1626.||p.y<-1645.||p.y>-1594.)&&(p.x<-1507.5||p.x>-1451.0||p.y<-1480.5||p.y>-1456.4)&&(p.x<-1321.||p.x>-1294.||p.y<-1374.||p.y>-1353.)&&(p.x<-1698.||p.x>-1685.||p.y<-1489.||p.y>-1477.))return;float d,s,k=-1e9;${ROUG.map((L,i)=>zR('ROU'+i,L)).join('')}
 if(k<-.02)return;vec3 e=(p.x>-1400.?vec3(.165,.134,.127):p.y>-1500.?vec3(.160,.139,.132):vec3(.131,.073,.067))*(.86+.20*n2.g+.10*n2.r);{float gd=length(p-cameraPosition.xz);if(gd<26.)e*=1.+(1.-smoothstep(9.,26.,gd))*((texture2D(no,p/.17).g-.5)*.46+(texture2D(no,p.yx/.061).r-.5)*.36);}e=mix(vec3(.40,.385,.36)*(.85+.3*n2.g),e,smoothstep(.17,.20,k));c=mix(c,e,smoothstep(-.02,.02,k));}
${t2('PLG',PLG)}${t2('PLC',COUR)}${t1('PLA',A)}${t1('PLB',B)}
float dlH(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
void dalles(inout vec3 c,vec2 p,float dd,vec3 n2){rougeD(c,p,n2);if(p.x<-1690.||p.x>-1521.||p.y<-1568.||p.y>-1449.)return;
 float d=1e9,s=1.;for(int i=0,j=${PLG.length-1};i<${PLG.length};j=i,i++){vec2 e=PLG[j]-PLG[i],w=p-PLG[i],b=w-e*clamp(dot(w,e)/dot(e,e),0.,1.);d=min(d,dot(b,b));bvec3 q=bvec3(p.y>=PLG[i].y,p.y<PLG[j].y,e.x*w.y>e.y*w.x);if(all(q)||all(not(q)))s=-s;}
 float k=smoothstep(-.04,.04,-s*sqrt(d));d=1e9;s=1.;for(int i=0,j=3;i<4;j=i,i++){vec2 e=PLC[j]-PLC[i],w=p-PLC[i],b=w-e*clamp(dot(w,e)/dot(e,e),0.,1.);d=min(d,dot(b,b));bvec3 q=bvec3(p.y>=PLC[i].y,p.y<PLC[j].y,e.x*w.y>e.y*w.x);if(all(q)||all(not(q)))s=-s;}
 k*=1.-smoothstep(-.04,.04,-s*sqrt(d));if(k<=0.)return;
 bool ai=p.x<-1613.&&p.y<-1522.&&(p.x+1613.)*.62<(-1527.-p.y);vec2 u=ai?vec2(-.5878,.8090):vec2(.7986,.6018),v=vec2(-u.y,u.x);float b=dot(p,u),a=dot(p,v),r=0.;
 if(ai){for(int i=0;i<${B.length};i+=2)r=max(r,step(PLB[i],b)*step(b,PLB[i+1]));}else{for(int i=0;i<${A.length};i+=2)r=max(r,step(PLA[i],b)*step(b,PLA[i+1]));if(p.x>-1572.)r=0.;}
 float q=b/.42,l=floor(q),h=dlH(vec2(l,3.)),L=.75+.55*h,g=a/L+h*7.,m=floor(g),n=dlH(vec2(l,m)),o=dlH(vec2(m,l+17.));vec2 jt=vec2(min(fract(q),1.-fract(q))*.42,min(fract(g),1.-fract(g))*L);float w=fwidth(a)+fwidth(b),jo=1.-smoothstep(.006,.012+w*.6,min(jt.x,jt.y));jo*=min(1.,.02/max(w,.001));
 vec3 e=mix(vec3(.262,.258,.243),vec3(.262,.192,.166),r);e*=.80+.40*n;e=mix(e,r>.5?vec3(.27,.245,.21):vec3(.285,.235,.17),step(.90,o)*.7);e*=.80+.24*n2.g+.18*n2.b;e*=1.-.45*jo;c=mix(c,e,k);}`;
