// hachc.mjs A B : contenus présents d'un côté seulement (tableaux envoyés ou encore en mémoire)
import fs from'fs';const L=process.argv.slice(2,4).map(f=>JSON.parse(fs.readFileSync(f,'utf8')));const S=L.map(a=>new Set([...a[0],...a[2]].map(x=>x.slice(3))));const G=L.map(a=>new Set(a[2]));const t=x=>+x.split(':')[0];
const d=(a,b)=>[...a].filter(x=>!b.has(x)).sort((x,y)=>t(y)-t(x));const A=d(S[0],S[1]),B=d(S[1],S[0]),co=[...S[0]].filter(x=>S[1].has(x));const mo=l=>(l.reduce((s,x)=>s+t(x),0)/1e6).toFixed(1);
console.log('communs',co.length,mo(co),'Mo ; seulement 1er',A.length,mo(A),'Mo ; seulement 2e',B.length,mo(B),'Mo ; objets',L[0][3],L[1][3]);console.log('1er :',A.slice(0,24).join(' '));console.log('2e  :',B.slice(0,24).join(' '));
