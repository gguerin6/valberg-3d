// Âge de l'enrobé et reprises (rustines, tranchées, bouche-trous) de la chaussée. Âges et reprises marquées « photo » : lus sur les photos de rue de 2026 ;
// ailleurs, enrobé d'âge moyen et reprises tirées au sort. La chaussée (goudC, sols.js) les dessine d'après une petite image de données.
import*as T from'three';
// [voie, début, fin, âge] : -1 neuf (noir, uni), 0 moyen, 1 vieux (gris clair, fissuré)
const AGES=[[14,0,1e4,1],[28,9,1e4,-1],[27,1843,1986,-1],[39,150,1e4,-1],
 [27,0,460,.55],[27,460,1842,.7],[27,1987,2210,.35],[27,2211,3467,.5],[70,0,700,.35],[70,700,1010,.5],[104,0,420,.45],[104,421,1e4,.8],[23,0,1e4,.95],[24,0,1e4,.35],[30,0,1e4,.9],[8,1380,1e4,.6],[92,480,1e4,.6],[32,0,1e4,.6],[40,0,1e4,.6],[36,0,1e4,.7],[26,0,1e4,.25],[73,0,1e4,.4]];
const IA={};for(const a of AGES)(IA[a[0]]??=[]).push(a);
const h1=v=>{const f=Math.sin(v*91.731+3.7)*4375.853;return f-Math.floor(f)};
/** âge de l'enrobé d'une voie à la distance s */
export const age=(ch,s)=>{if(ch<0)return.3;const l=IA[ch];if(l)for(const a of l)if(s>=a[1]&&s<=a[2])return a[3];return-.05+.45*h1(ch+.5)};
// reprises vues sur photo : [voie, distance, écart à l'axe, demi-longueur, demi-largeur, teinte (1 = comme autour), genre (0 sciée, 1 irrégulière), joint au bitume]
const VUES=[[32,460,-1.55,13.5,.42,.48,0,.1],[32,352,1.0,10,.50,.72,0,.3],[27,2300,1.1,6,.26,.86,1,.2],[27,2350.6,2.2,7,.24,.82,1,.1],[104,252.6,.9,2.8,.50,.66,1,.1]];
export function rustines({RF,q,inside,inQ,surPlace,inV}){
 const CH=RF.CH,P=[],R=new Map(),G=new Map(),C=8,cle=(x,z)=>Math.floor(x/C)*65536+Math.floor(z/C);
 // point d'une voie : distance s, écart o (même signe que q().c)
 const pt=(c,s,o)=>{const p=c.p;let i=1;while(i<p.length-1&&p[i][4]<s)i++;const a=p[i-1],b=p[i],L=Math.hypot(b[0]-a[0],b[1]-a[1])||1,t=(s-a[4])/(b[4]-a[4]||1),dx=(b[0]-a[0])/L,dz=(b[1]-a[1])/L;return[a[0]+(b[0]-a[0])*t-dz*o,a[1]+(b[1]-a[1])*t+dx*o,a[5]+(b[5]-a[5])*t]};
 const ajoute=(ch,s,o,L,B,t,g,j)=>{const n=P.length+1;if(n>8000)return;P.push([s,o,L,B,t,g,j,0]);let l=R.get(ch);if(!l)R.set(ch,l=[]);l.push([s-L-2.4,s+L+2.4,o-B-2.4,o+B+2.4,n])};
 // la reprise tient entière sur la chaussée d'une seule voie, hors carrefour
 const libre=(ch,s,o,L,B)=>{const c=CH[ch],n=Math.max(2,Math.ceil(2*(L+1)/1.6));for(let i=0;i<=n;i++)for(const v of[-1,0,1]){const S=s-L-1+(2*L+2)*i/n,[x,z]=pt(c,S,o+v*B),r=q(x,z);if(r.ch!==ch||r.j>0||r.sd>-.12||Math.abs(r.s-S)>1.2||r.w<1.2)return false;if(!i&&!v&&(!inside(x,z,20)||inQ(x,z,3)||surPlace(x,z)))return false}return true};
 for(const[ch,s,o,L,B,t,g,j]of VUES)if(CH[ch])ajoute(ch,s,o,L,B,t,g,j);
 CH.forEach((c,ch)=>{const len=c.p.at(-1)[4];if(len<25)return;let k=0;const A=v=>h1(ch*57.31+k*7.77+v),vu=VUES.filter(v=>v[0]===ch);
  for(let s=6+20*A(.1);s<len-4;){k++;const a=age(ch,s),[x,z,hr]=pt(c,s,0),bourg=inV(x,z);if(a<-.4){s+=10;continue}
   const g=A(1),u=A(2),v=A(3),w=A(4),d=v<.5?-1:1;let L,B,o,ge=0;
   if(g<.36){L=.35+1.35*u*u;B=.25+.50*w;o=d*hr*(.28+.40*A(5))}
   else if(g<.56){L=.16+.22*u;if(w<.5&&hr>1.9){B=hr/2;o=d*hr/2}else{B=hr;o=0}}
   else if(g<.76){L=2.5+10*u*u;B=.20+.24*w;o=d*hr*(.36+.42*A(5))}
   else{L=.45+1.6*u*u;B=.30+.36*w;o=d*hr*(.25+.5*A(5))}
   if(Math.abs(o)+B>hr-.1&&B<hr/2-.05)o=d*Math.max(0,hr-.15-B);
   const te=A(6),t=te<.16?.68+.10*A(7):te<.74?.82+.12*A(7):1.04+.09*A(7),pas=(12+(bourg?1:1.8)*(a>.5?62:a>.2?90:130)*(-Math.log(1-.93*A(8))));
   if(s-L>3&&s+L<len-3&&!vu.some(e=>Math.abs(e[1]-s)<e[3]+L+5.5)&&libre(ch,s,o,L,Math.min(B,hr-.3)))ajoute(ch,s,o,L,B>hr-.1?B+.6:B,t,ge,A(9));
   s+=2*L+5.5+pas}});
 // parkings et parvis : quelques reprises, orientées au hasard
 let nl=0;RF.lots.forEach((l,i)=>{if(!l.r)return;const xs=l.r.map(p=>p[0]),zs=l.r.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),z0=Math.min(...zs),z1=Math.max(...zs),S=(x1-x0)*(z1-z0),n=Math.min(5,Math.floor(S/320));for(let k=0;k<n;k++){const A=v=>h1(i*13.37+k*3.91+v+500),x=x0+(x1-x0)*A(1),z=z0+(z1-z0)*A(2),L=.4+1.5*A(3)**2,B=.28+.7*A(4)**2,D=Math.hypot(L,B)+.5,an=A(5)*Math.PI;let ok=!inQ(x,z,3)&&!surPlace(x,z);const r0=q(x,z);if(r0.ch>=0&&age(r0.ch,r0.s)<-.4)ok=false;for(let a=0;ok&&a<6;a++){const r=q(x+Math.cos(a*1.05)*D,z+Math.sin(a*1.05)*D);if(r.sd>-.2||r.sr<.6&&r.w>1)ok=false}
   if(!ok||P.some(p=>p[5]>2&&Math.hypot(p[0]-x,p[1]-z)<9))continue;const te=A(6),t=te<.15?.70+.10*A(7):te<.75?.83+.12*A(7):1.04+.08*A(7);P.push([x,z,L,B,t,4,A(9),an]);nl++;const m=P.length,E=D+2.4;for(let a=Math.floor((x-E)/C);a<=Math.floor((x+E)/C);a++)for(let b=Math.floor((z-E)/C);b<=Math.floor((z+E)/C);b++){const c=a*65536+b;let g=G.get(c);if(!g)G.set(c,g=[]);g.push([x,z,E,m])}}});
 const W=256,H=Math.max(1,Math.ceil((P.length+1)*2/W)),D=new Float32Array(W*H*4);P.forEach((p,i)=>{const o=(i+1)*8;D.set([p[0],p[1],p[2],p[3],p[4],p[5],p[6],p[7]],o)});
 const tex=new T.DataTexture(D,W,H,T.RGBAFormat,T.FloatType);tex.magFilter=tex.minFilter=T.NearestFilter;tex.needsUpdate=true;TK.value=tex;console.log('reprises',P.length,'dont parkings',nl);
 // numéro de la reprise à dessiner autour d'un sommet, 0 sinon
 return(ch,s,o,x,z)=>{const g=G.get(cle(x,z));if(g)for(const e of g)if(Math.hypot(e[0]-x,e[1]-z)<e[2])return e[3];const l=R.get(ch);if(l)for(const e of l)if(s>e[0]&&s<e[1]&&o>e[2]&&o<e[3])return e[4];return 0}}
export const TK={value:null};
