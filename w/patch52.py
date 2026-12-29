# Beuil, entrée de l'avenue du Comté : la rampe piétonne n'est plus fondue avec la chaussée, un mur les sépare (rampe.js)
def rem(p,L):
    s=open(p,encoding='utf8').read()
    for a,b in L:
        assert s.count(a)==1,(p,a[:60],s.count(a));s=s.replace(a,b)
    open(p,'w',encoding='utf8',newline='').write(s)
rem('v8/roads.js',[
 ("import{devant}from'./devant.js';","import{devant}from'./devant.js';import{zone,ignore,sol as solRampe}from'./rampe.js';"),
 ("if(!l&&!m)return Q;\n","if(!l&&!m)return Q;const ZR=zone(x,z);if(ZR&&ZR.c>1&&ZR.sd>=0){Q.sd=Q.sr=ZR.c===3?1e3:ZR.sd;Q.y=ZR.y;return Q}\n"),
 ("const s=l[i],o=s*15,","const s=l[i];if(ZR&&ignore(ZR,SC[s]))continue;const o=s*15,"),
 ("Q.sd=tot;Q.sr=sr;Q.y=sy/sw;","if(ZR)tot=Math.max(tot,.66-Math.abs(ZR.k));Q.sd=tot;Q.sr=sr;Q.y=sw?sy/sw:ZR?ZR.y:0;"),
 ("const grade=(x,z,h,fin)=>{h=devant(x,z,h);","const grade=(x,z,h,fin)=>{const ZR=zone(x,z);if(ZR){const c=ZR.c,d=ZR.k;if(c>1||d<.9){const u=c===1||d>-.85?avenue(x,z):0;return solRampe(x,z,h,u)}}return grade0(x,z,h,fin)};\n const grade0=(x,z,h,fin)=>{h=devant(x,z,h);"),
 (" // terrassement : plat"," // altitude de l'avenue au pied du mur de la rampe\n const avenue=(x,z)=>{let b=1e9,y=0;for(const p of CH[17].p){const d=(p[0]-x)**2+(p[1]-z)**2;if(d<b){b=d;y=p[2]}}{let d1=1e9;const p=CH[17].p;for(let i=1;i<p.length;i++){const a=p[i-1],c=p[i],ex=c[0]-a[0],ez=c[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*ex+(z-a[1])*ez)/(ex*ex+ez*ez||1))),d=Math.hypot(x-a[0]-ex*t,z-a[1]-ez*t);if(d<d1){d1=d;y=a[2]+(c[2]-a[2])*t}}}return y-.12};\n // terrassement : plat"),
])
rem('v8/roadmesh.js',[
 ("import{releve}from'./be_abords.js';","import{releve}from'./be_abords.js';import{zone as zoneR}from'./rampe.js';"),
 ("gx=(g(i-1,j)-g(i+1,j))/(2*st),gz=(g(i,j-1)-g(i,j+1))/(2*st)","pe=(a,b)=>{const c=g(i,j);let u=a-c,v=c-b;if(Math.abs(u-v)>.5&&zoneR(x0+i*st,z0+j*st)){if(Math.abs(u)>.5)u=Math.abs(v)>.5?0:v;else if(Math.abs(v)>.5)v=u}return(u+v)/(2*st)},gx=pe(g(i-1,j),g(i+1,j)),gz=pe(g(i,j-1),g(i,j+1))"),
 ("   v=push(x,m(1),z,n1.map","   v=push(x,Math.abs(val[a+1]-val[b+1])>.4&&zoneR(x,z)?val[(val[a]<0?a:b)+1]:m(1),z,n1.map"),
 ("if(r.sd<.85||r.sd>1.5||r.j>0||","if(r.sd<.85||r.sd>1.5||r.j>0||surPlace(X,Z)||"),
])
