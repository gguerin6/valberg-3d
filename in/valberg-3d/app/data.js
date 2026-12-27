const J=JSON.parse(document.getElementById('data').textContent);
// Emprise et projection : Web Mercator ramené en mètres réels
export const BB={w:6.890,s:44.046,e:7.010,n:44.118};
const R=6378137,rad=Math.PI/180;
export const mx=lon=>R*lon*rad, my=lat=>R*Math.log(Math.tan(Math.PI/4+lat*rad/2));
const M={x0:mx(BB.w),x1:mx(BB.e),y0:my(BB.s),y1:my(BB.n)};
const cx=(M.x0+M.x1)/2,cy=(M.y0+M.y1)/2,K=Math.cos((BB.s+BB.n)/2*rad);
export const W=(M.x1-M.x0)*K,H=(M.y1-M.y0)*K;
export const P=(lon,lat)=>[(mx(lon)-cx)*K,-(my(lat)-cy)*K];
export const FAR=22000; // demi-côté du décor lointain (m)

const dec=s=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return Float32Array.from(new Uint16Array(u.buffer),v=>v/10)};
export const NX=J.nx,NY=J.ny,NF=J.nf;
export const D={dem:{d:dec(J.dem)},far:{d:dec(J.far)},osm:{d:J.osm},bat:{d:J.bat}};

// zones de sol fin (3,3 m) des villages
const cx_=W/NX,cz_=H/NY;export const PA=J.pa.map(p=>({i:p.i,j:p.j,w:p.w,h:p.h,z:dec(p.z),dx:cx_/3,dz:cz_/3,x0:(p.i+.5)*cx_-W/2,z0:(p.j+.5)*cz_-H/2,x1:(p.i+.5)*cx_-W/2+(p.w-1)*cx_/3,z1:(p.j+.5)*cz_-H/2+(p.h-1)*cz_/3}));

export const RD=J.rd,RN=J.rn;
export const FO=J.fo;export const LL=(x,z)=>[(x/K+cx)/R/rad,(2*Math.atan(Math.exp((cy-z/K)/R))-Math.PI/2)/rad];
