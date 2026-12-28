import{readFileSync as r}from'fs';const D=process.argv[2];
const src=r('w/v8/data.js','utf8').split('\n').slice(0,9).join('\n').replace(/^import.*$/gm,'').replace(/export /g,'');
const P=new Function('location','window',src+';return P')({},{}),W=JSON.parse(r(D+'/rues_noms.json')).elements;
const S=[];for(const w of W){const g=w.geometry.map(p=>P(p.lon,p.lat));for(let i=1;i<g.length;i++)S.push([w.tags.name,g[i-1],g[i]])}
for(const z of['valberg','beuil','launes']){const B=JSON.parse(r(`${D}/murs_${z}.json`)),T={};let tot=0,loin=0;
for(const b of Object.values(B)){let a=0;for(const l of b.L)if(!l[3])a+=l[1]*l[2];if(!a)continue;tot+=a;let m=1e9,n;for(const[k,p,q]of S){const x=q[0]-p[0],y=q[1]-p[1],t=Math.max(0,Math.min(1,((b.x-p[0])*x+(b.z-p[1])*y)/(x*x+y*y||1))),d=Math.hypot(p[0]+t*x-b.x,p[1]+t*y-b.z);if(d<m){m=d;n=k}}if(m>45){loin+=a;continue}const o=T[n]||=[0,0];o[0]+=a;o[1]++}
console.log(z,'jamais vus',Math.round(tot),'m2 ; loin de toute rue nommée',Math.round(100*loin/tot)+'%');Object.entries(T).sort((a,b)=>b[1][0]-a[1][0]).slice(0,12).forEach(([n,o])=>console.log('  ',n,Math.round(o[0]),Math.round(100*o[0]/tot)+'%',o[1]+' bât.'))}
