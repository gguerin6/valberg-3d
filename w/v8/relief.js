import{W,H,NX,NY,fine}from'./data.js';
// Boucles lourdes du relief, sorties de main() pour être compilées à part : mêmes calculs, mêmes résultats.
// mailles dont le relief laser à 5 m s'écarte de plus de lim du plan à 10 m
export function ruptures(Z,ft,PA,lim){const cs=W/NX,U=[.5,.25,.75,.25,.75],V=[.5,.25,.25,.75,.75],pa=PA.map(p=>[p.i,p.i+(p.w-1)/p.n,p.j,p.j+(p.h-1)/p.n]),np=pa.length;
 for(let j=1;j<NY-2;j++)for(let i=1;i<NX-2;i++){const q=j*NX+i;let dans=false;for(let k=0;k<np;k++){const p=pa[k];if(i>=p[0]&&i<p[1]&&j>=p[2]&&j<p[3]){dans=true;break}}if(dans)continue;
  const a=Z[q],b=Z[q+1],c=Z[q+NX],d=Z[q+NX+1];let e=0;for(let k=0;k<5;k++){const u=U[k],v=V[k],x=(i+u+.5)*cs-W/2,z=(j+v+.5)/NY*H-H/2,f=Math.abs(fine(x,z)-((a*(1-u)+b*u)*(1-v)+(c*(1-u)+d*u)*v));if(f>e)e=f}if(e>lim&&!ft.has(q))ft.add(q)}}
// ombres portées du relief
export function ombres(Z,sun,zmax){const cs=W/NX,sx=sun.x/cs,sz=sun.z/cs,L=30,lit=new Float32Array(NX*NY),X=new Float64Array(90),Y=new Float64Array(90),D=new Float64Array(90);for(let k=1;k<90;k++){const d=L*k*(1+k*.02);X[k]=sx*d;Y[k]=sz*d;D[k]=sun.y*d}
 for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){let s=1;const h=Z[j*NX+i];for(let k=1;k<90;k++){const x=i+X[k]|0,y=j+Y[k]|0;if(x<0||y<0||x>=NX||y>=NY)break;const r=h+3+D[k];if(r>zmax)break;const o=Z[y*NX+x]-r;if(o>0){s=Math.min(s,Math.max(0,1-o/12));if(!s)break}}lit[j*NX+i]=s}
 return lit}
