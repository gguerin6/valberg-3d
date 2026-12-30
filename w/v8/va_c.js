// Valberg, rue Saint-Jean, secteur C : 1957 (volets menthe), 577 (chalet bas en bois), 2133 (rives rouges), 676 (gîtes), 2128 (grand chalet blanc et bois), 580 (chalet aux trois balcons), 564 (résidence).
// D'après les photos de rue (IGN 2026 ; regard seulement) pour l'aspect et le laser pour les places et les altitudes.
// Repères : u depuis la gauche vu du dehors, k vers le dehors (0 = mur), y altitude. Noms mb : vc_menthe, vc_bois, vc_rouge, vc_ubagon, vc_sapin, vc_balcons, vc_gentianes.
import{outil}from'./immeuble.js';const{PAS_,outils,peau,roche,Q,lin,sc,CREPI,CIMENT,BOIS,METAL,PIERRE,graine,rn}=outil;
const ST=1,ME=4,SN=5,PT=9,HP=2,FER='#2b2826',ZINC='#7f8588';
export const R={vc_gites:[0,0,240,150],vc_gent:[250,0,400,120]};
export const H=150;
export const dessine=(g,Y)=>{g.textAlign='center';g.fillStyle='#e9e8e4';g.fillRect(0,Y,240,150);g.fillStyle='#6c6a66';g.beginPath();g.arc(120,Y+38,15,0,7);g.fill();g.fillStyle='#8a8880';g.font='500 24px Arial,sans-serif';g.fillText('GÎTES',120,Y+82);g.fillStyle='#4a4844';g.font='700 32px Arial,sans-serif';g.fillText('UBAGON',120,Y+118,170);
 g.clearRect(250,Y,400,120);g.fillStyle='#3a2f28';g.textAlign='left';g.font='700 44px "Arial Narrow",Arial,sans-serif';g.fillText('LES',256,Y+42);g.fillText('GENTIANES',350,Y+104,290);g.textAlign='center'};
export const maisons=(K,X,m)=>{const{neige,pas,fin,tube}=X,H=K.hex,quad=K.quad;
 const chemin=(M,p)=>{const q=p.map(([u,k])=>M.at(u,k)),S=[0],N=[];for(let i=1;i<q.length;i++)S.push(S[i-1]+Math.hypot(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1]));const L=S[S.length-1];
  q.forEach((_,i)=>{const a=q[Math.max(0,i-1)],b=q[Math.min(q.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]);N.push([-(b[1]-a[1])/l,(b[0]-a[0])/l])});
  return{L,V:(s,y,e=0)=>{let i=1;while(i<S.length-1&&s>S[i])i++;const t=(s-S[i-1])/(S[i]-S[i-1]),f=j=>q[i-1][j]+(q[i][j]-q[i-1][j])*t,g=j=>N[i-1][j]+(N[i][j]-N[i-1][j])*t;return[f(0)+g(0)*e,y,f(1)+g(1)*e]}}};
 const haut=(M,e=.16)=>u=>K.yR(...M.at(u,-.06))-e;
 // repère libre : a point de départ (à gauche vu du dehors), d direction
 const repere=(a,d)=>{const o=[-d[1],d[0]],at=(u,k=0)=>[a[0]+d[0]*u+o[0]*k,a[1]+d[1]*u+o[1]*k];return{L:0,o,D:d,at,V:(u,y,k=0)=>{const c=at(u,k);return[c[0],y,c[1]]}}};
 // gros blocs bruts pris dans un ciment de même teinte : une seule surface bosselée, maille de 12 cm ; yt dessus, yb pied (altitudes)
 const murBlocs=(W,yt,yb)=>{const fr=v=>v-Math.floor(v),h2=(i,j)=>fr(Math.sin(i*127.1+j*311.7+17.3)*43758.5453),nb=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),a=x-i,b=y-j,s=a*a*(3-2*a),t=b*b*(3-2*b);return(h2(i,j)*(1-s)+h2(i+1,j)*s)*(1-t)+(h2(i,j+1)*(1-s)+h2(i+1,j+1)*s)*t},L=W.L,nu=Math.round(L/.12),FA=.46,
   TP=['#9a907e','#8d8474','#a89c86','#7d766b','#94866f','#86807a','#a08c78'].map(lin),CI=lin('#8c8475');
  // relief brut ; blocs, joints et grain viennent de l'appareil 0 agrandi (matieres.js), la teinte change par grandes taches
  const ES=2.5,KP=[10],pt=(u,y)=>{const g=nb(u*.9,y*1.3),g2=nb(u*2.7+3,y*2.7),g3=nb(u*6.3+7,y*6.3),e=.13*(g-.4)+.09*(g2-.5)+.035*(g3-.5),t=nb(u*.8+21,y*1.1+5),r=nb(u*1.3+40,y*1.6),l=FA*(.80+.40*g2),k=t<.42?TP[3]:t<.60?TP[0]:r>.62?TP[6]:TP[2];return[e,[0,1,2].map(i=>l*(k[i]*.75+CI[i]*.25))]};
  const nv=16,G=[],hy=[];for(let i=0;i<=nu;i++){const u=L*i/nu,a=yb(u),b=yt(u)+.10*(nb(u*2.3,3)-.5);G.push([]);hy.push([a,b]);for(let j=0;j<=nv;j++)G[i].push(pt(u,a+(b-a)*j/nv))}
  const Y=(i,j)=>hy[i][0]+(hy[i][1]-hy[i][0])*j/nv,v=(i,j)=>W.V(L*i/nu,Y(i,j),G[i][j][0]),n=(i,j)=>{const a=Math.max(0,i-1),b=Math.min(nu,i+1),c=Math.max(0,j-1),d=Math.min(nv,j+1),p=1.5*(G[b][j][0]-G[a][j][0])/((b-a)*L/nu),q=1.5*(G[i][d][0]-G[i][c][0])/Math.max(.05,Y(i,d)-Y(i,c)),x=W.o[0]-p*W.D[0],z=W.o[1]-p*W.D[1],l=Math.hypot(x,q,z);return[x/l,-q/l,z/l]},RO=[[9,0],[9,0],[9,0],[9,0]],uv=(i,j)=>[L*i/nu/ES,Y(i,j)/ES];
  for(let i=0;i<nu;i++){for(let j=0;j<nv;j++){const q=[[i,j],[i+1,j],[i+1,j+1],[i,j+1]];Q(...q.map(p=>v(...p)),KP[Math.floor(i/nu*KP.length)],G[i][j][1],q.map(p=>uv(...p)),RO,q.map(([a,b])=>G[a][b][1]),q.map(p=>n(...p)))}
   const a=L*i/nu,b=L*(i+1)/nu,k=sc(CI,FA*(.8+.3*rn()));Q(v(i,nv),v(i+1,nv),W.V(b,hy[i+1][1]+.02,-.45),W.V(a,hy[i][1]+.02,-.45),CIMENT,k)}
  for(const[u,s,i]of[[0,1,0],[L,0,nu]]){const a=W.V(u,hy[i][0],0),b=W.V(u,hy[i][0],-.45),c=W.V(u,hy[i][1],-.45),d=W.V(u,hy[i][1],0),k=sc(CI,FA*.9),uv=[[0,0],[.45,0],[.45,2],[0,2]];s?Q(b,a,d,c,PIERRE,k,uv,RO):Q(a,b,c,d,PIERRE,k,uv,RO)}};
 const T2=(a,b,c,d,l,k)=>{quad(a,b,c,d,l,k);quad(b,a,d,c,l,k)};
 const ferme=(O,h,c,o={})=>{const w=h.w/2;for(const s of[0,1])O.volet(h.u+.01+s*w,w-.015,h.y+.01,h.h-.02,o.k??-.05,c,{p:o.p??.12,pent:s?-1:1,bar:o.bar})};
 const ouvre=(O,h,l,c,o={})=>{const y=h.y-.02,H=h.h+.04;if(o.g!==0)O.volet(h.u-l-.02,l,y,H,.045,c,{p:.13,pent:1});if(o.d!==0)O.volet(h.u+h.w+.02,l,y,H,.045,c,{p:.13,pent:-1})};
 const fenetre=(O,h,c,o={})=>O.fen(h.u+.01,h.w-.02,h.y+.01,h.h-.02,-.09,c,o);
 const descente=(M,u,y0,y1,c,k=.07)=>{tube([M.V(u,y0,k),M.V(u,y1,k)],.045,c);fin(()=>{for(let y=y0+.6;y<y1;y+=1.6)M.b(u-.06,.12,0,k+.05,y,y+.035,ME,c)})};
 const gout=(M,u0,u1,y,k,c=ZINC)=>tube([M.V(u0,y,k),M.V(u1,y,k)],.07,c,1,7);
 const vieux=(P,u0,u1,y0,y1,f,s,n)=>{P.use(u0,u1,y0,y1,f,s,n);for(let i=0;i<(u1-u0)*1.6;i++)P.coul(u0+rn()*(u1-u0),y1-.05,.15+rn()*.5,.5+rn()*1.8,f,.18)};
 const garde=(M,O,u,w,k,y,h,c,o={})=>{const e=o.e??.05,p=o.p??.15,l=o.l??.1,{b}=O;b(u,w,k-.07,k+.03,y+h-.06,y+h,BOIS,O.va(c,.1));b(u,w,k-.05,k,y+.08,y+.15,BOIS,O.va(c,.1));b(u,w,k-.05,k,y+h-.2,y+h-.13,BOIS,O.va(c,.1));for(const x of o.po??[])b(x-.05,.1,k-.07,k+.03,y-.02,y+h,BOIS,o.cp??c);
  fin(()=>{for(let x=u+p/2;x<u+w-l/2;x+=p)b(x-l/2,l,k,k+.025,y+.02,y+h-.07,BOIS,O.va(c,.25))});
  if(o.ret)for(const[x,s]of[[u,-1],[u+w,1]].filter((_,i)=>o.ret===1||o.ret===2+i)){b(x-.03,.06,o.k0??0,k,y+h-.06,y+h,BOIS,O.va(c,.1));b(x-.03,.06,o.k0??0,k,y+.08,y+.15,BOIS,O.va(c,.1));fin(()=>{for(let q=(o.k0??0)+p/2;q<k-l/2;q+=p)b(s<0?x-.025:x,.025,q-l/2,q+l/2,y+.02,y+h-.07,BOIS,O.va(c,.25))})}};
 const bardage=(M,O,u0,u1,y0,t,c,o={})=>{const p=o.p??.16,k=o.k??.03;for(let u=u0;u<u1-.02;u+=p){const w=Math.min(p-.004,u1-u),a=t(u),b=t(u+w),l=typeof y0==='function'?y0(u+w/2):y0,q=O.va(c,.22);if(Math.min(a,b)<l+.02)continue;Q(M.V(u,l,k),M.V(u+w,l,k),M.V(u+w,b,k),M.V(u,a,k),BOIS,q);fin(()=>{Q(M.V(u,l,0),M.V(u+w,l,0),M.V(u+w,l,k),M.V(u,l,k),BOIS,sc(q,.6))})}};
 const jambe=(M,O,u,y,c,D=.5)=>{const w=.06;for(const s of[0,1]){const k=s?.12:0;T2(M.V(u-w,y-.75+k,.02),M.V(u-w,y-.63+k,.02),M.V(u-w,y+k*.2,D),M.V(u-w,y-.12+k*.2,D),BOIS,lin(c))}Q(M.V(u-w,y-.7,.05),M.V(u+w,y-.7,.05),M.V(u+w,y-.05,D),M.V(u-w,y-.05,D),BOIS,lin(c));T2(M.V(u+w,y-.75,.02),M.V(u+w,y-.51,.02),M.V(u+w,y+.02,D),M.V(u+w,y-.12,D),BOIS,lin(c))};
 const grille=(M,h,c,o={})=>fin(()=>{const n=Math.max(4,Math.round(h.w/.13)),d=o.d??.16;for(let j=0;j<=n;j++){const u=h.u+h.w*j/n;tube(o.plat?[M.V(u,h.y,.05),M.V(u,h.y+h.h,.05)]:[M.V(u,h.y+h.h+.04,.03),M.V(u,h.y+h.h*.6,.06),M.V(u,h.y+h.h*.32,d+.06),M.V(u,h.y+h.h*.1,d+.03),M.V(u,h.y-.05,.05)],.008,c,0,4)}for(const f of[.03,.5,.97])tube([M.V(h.u,h.y+h.h*f,.05),M.V(h.u+h.w,h.y+h.h*f,.05)],.01,c,0,4)});
 const cadreb=(O,h,c,e=.09)=>{O.b(h.u-e,e,-.02,.025,h.y,h.y+h.h,BOIS,c);O.b(h.u+h.w,e,-.02,.025,h.y,h.y+h.h,BOIS,c);O.b(h.u-e,h.w+2*e,-.02,.03,h.y+h.h,h.y+h.h+e,BOIS,c)};
 // bardage horizontal à clins, du bas y0 au toit t(u), percé des baies ho
 const clins=(M,O,u0,u1,y0,t,c,ho=[],o={})=>{const p=o.p??.17,k=o.k??0,N=240,X=[...Array(N+1)].map((_,i)=>u0+(u1-u0)*i/N),Y=X.map(t),ym=Math.max(...Y);
  const bornes=y=>{let a=null,b=null;for(let i=0;i<=N;i++)if(Y[i]>=y-1e-6){if(a==null)a=i&&Y[i]>Y[i-1]?X[i-1]+(X[i]-X[i-1])*(y-Y[i-1])/(Y[i]-Y[i-1]):X[i];b=i<N&&Y[i+1]<y?X[i]+(X[i+1]-X[i])*(Y[i]-y)/(Y[i]-Y[i+1]):X[i]}return[a,b]};
  for(let y=y0;y<ym-.01;y+=p){const y1=Math.min(ym-.001,y+p),A=bornes(y),B=bornes(y1),q=O.va(c,o.e??.22);if(A[0]==null)break;const bl=(a,b,v,w,a1=a,b1=b)=>{if(b-a<.01||w-v<.004)return;const f=(v-y)/p,g=(w-y)/p;Q(M.V(a,v,k-.03*f),M.V(b,v,k-.03*f),M.V(b1,w,k-.03*g),M.V(a1,w,k-.03*g),BOIS,q);if(v===y)Q(M.V(a,v,k-.035),M.V(b,v,k-.035),M.V(b,v,k),M.V(a,v,k),BOIS,sc(q,.45))};
   const L=ho.filter(h=>h.y<y1-.003&&h.y+h.h>y+.003).sort((a,b)=>a.u-b.u);let a=A[0],a1=B[0];for(const h of L){bl(a,h.u,y,y1,a1,h.u);bl(h.u,h.u+h.w,y,Math.max(y,h.y));bl(h.u,h.u+h.w,Math.min(y1,h.y+h.h),y1);a=a1=h.u+h.w}bl(a,A[1],y,y1,a1,B[1])}
  if(o.bouts!==0)for(const u of[u0,u1])T2(M.V(u,y0,-.25),M.V(u,y0,k),M.V(u,t(u),k),M.V(u,t(u),-.25),BOIS,sc(lin(c),.8));
  for(const h of ho){const e=h.d??.12,g=lin(h.c??c),l=h.u,r=l+h.w,b=h.y,w=b+h.h;Q(M.V(l,b,k),M.V(l,b,-e),M.V(l,w,-e),M.V(l,w,k),BOIS,g);Q(M.V(r,b,-e),M.V(r,b,k),M.V(r,w,k),M.V(r,w,-e),BOIS,g);Q(M.V(l,w,k),M.V(l,w,-e),M.V(r,w,-e),M.V(r,w,k),BOIS,sc(g,.6));Q(M.V(l,b,-e),M.V(l,b,k),M.V(r,b,k),M.V(r,b,-e),BOIS,g)}};
 // enduit sous une altitude, bois au-dessus
 const enduit=(M,o)=>peau(M,{u0:o.u0??0,u1:o.u1??M.L,y0:o.y0,top:u=>Math.min(o.t(u),typeof o.yh==='function'?o.yh(u):o.yh??1e4),ho:o.ho,s:o.s??60,ret:o.c,dessin:P=>{P.bo(-3,o.y0-1,M.L+6,30,o.c);vieux(P,0,M.L,o.ys??o.y0+1,o.yt,o.f??'#a39b8c',o.g??'#f0ece2',o.n??.7);for(const h of o.ho)P.coul(h.u-.05,h.y-.05,h.w+.1,.7,o.f??'#a39b8c',.25);P.bo(-3,o.y0-1,M.L+6,(o.ys??o.y0+1)-o.y0+1.12,'#8b867b',.28);o.plus?.(P)}});
 const plein=(M,p,l,c)=>{const n=p.length;for(let i=1;i<n-1;i++)Q(M.V(...p[0]),M.V(...p[i]),M.V(...p[i+1]),M.V(...p[i+1]),l,typeof c==='string'?lin(c):c)};
 // contrefort incliné perpendiculaire au mur : profondeur db en bas, dh en haut
 const contrefort=(M,u,w,y0,y1,db,dh,l,c)=>{const k=typeof c==='string'?lin(c):c;for(const x of[u,u+w])T2(M.V(x,y0,-.05),M.V(x,y0,db),M.V(x,y1,dh),M.V(x,y1,-.05),l,sc(k,.94));Q(M.V(u,y0,db),M.V(u+w,y0,db),M.V(u+w,y1,dh),M.V(u,y1,dh),l,k);T2(M.V(u,y1,-.05),M.V(u+w,y1,-.05),M.V(u+w,y1,dh),M.V(u,y1,dh),l,k)};
 // clôture de rondins : lisse haute et basse, montants
 const rondins=(M,p,y,h,c,o={})=>{const W=chemin(M,p),n=Math.round(W.L/(o.p??.3)),m=Math.max(1,Math.round(W.L/(o.po??3.3)));for(let j=0;j<=m;j++){const s=W.L*j/m;tube([W.V(s,y(s)-.3),W.V(s,y(s)+h+.22)],.11*(o.e??1),c,0,7)}for(const v of[.12,h])for(let j=0;j<m;j++){const a=W.L*j/m,b=W.L*(j+1)/m;tube([W.V(a,y(a)+v),W.V(b,y(b)+v)],.06*(o.e??1),c,0,6)}
  fin(()=>{if(o.mo!==0)for(let j=1;j<n;j++){const s=W.L*j/n;tube([W.V(s,y(s)+.12),W.V(s,y(s)+h)],.045*(o.e??1),c,0,5)}});return W};
 const soupir=(M,u,y,k=0)=>{tube([M.V(u,y+.12,k),M.V(u,y+.16,k+.16),M.V(u,y+.08,k+.22)],.018,'#d8d6cf',0,5);fin(()=>roche(K,M,u-.17,u+.17,k+.1,k+.36,y-.02,y+.07,METAL,lin('#d5d3cb'),.05,0))};
 const baie=(O,h,c,cv,l,o={})=>{fenetre(O,h,c,o);if(cv)ouvre(O,h,l,cv,o)};
return{
 // ------------------------------------------------ 1957 : crépi beige, volets menthe, pignon de bois sombre sur la rue
 vc_menthe(){graine(1957);const E='#d3cabb',V='#a3bcad',B='#3f322b';
  {const M=m(1),O=outils(K,M),t=haut(M,.1),yb=1691.3,ho=[{u:3.87,w:.6,y:1690.5,h:.55},{u:8.8,w:1.05,y:1690.15,h:.8},{u:3.85,w:.5,y:1688.2,h:.75},{u:6.2,w:.95,y:1687.7,h:1.15},{u:9.1,w:.5,y:1688.1,h:.7},{u:3.75,w:.5,y:1685.55,h:.65},{u:8.95,w:.5,y:1685.4,h:.7}],D={u:7.55,w:.85,y:1684.5,h:1.9,d:.165,c:'#cbbfa9',fond:'#17120f'};
   enduit(M,{y0:1681.5,t,yh:yb,ho:[...ho,D],c:E,ys:1684.1,yt:1691,plus:P=>{P.trait([[8.4,1686.4],[M.L,1686.25]],.018,'#9b9080',.7);P.trait([[7.6,1686.4],[7.8,1691]],.012,'#a79d8d',.5)}});
   for(const h of ho){ferme(O,h,V,{k:-.02});O.appui(h.u-.1,h.w+.2,h.y,.09,'#cfc8ba',.06);fin(()=>{for(const s of[-.22,h.w+.14])O.b(h.u+s,.08,0,.05,h.y+.02,h.y+.05,METAL,FER)})}
   O.ais(D.u+.02,D.w-.04,D.y+.02,D.h-.04,-.11,'#3a302a',.14);O.b(D.u+.2,.45,-.1,-.085,D.y+1.0,D.y+1.65,METAL,'#20262a');
   clins(M,O,2.2,M.L-2.2,yb-.02,t,B,[{u:6.35,w:.45,y:1692.45,h:.45,d:.08}],{k:.05,p:.14});O.b(6.35,.45,-.06,-.03,1692.45,1692.9,BOIS,'#2a211c');
   for(const u of[.55,2.3,4.4,9.7,11.9,M.L-.55])jambe(M,O,u,t(u)-.03,B,.5);
   // seuil et deux marches : hauteur vue sur la photo, marches supposées
   for(const[k,y]of[[.38,1684.48],[.68,1684.2]]){O.b(D.u-.25,1.35,-.02,k,y-.55,y,CIMENT,'#9c968a');pas(M,D.u-.25,1.35,0,k,y);neige(M,D.u-.2,1.25,Math.max(.03,k-.28),k-.03,y,.04)}}
  {const M=m(0),O=outils(K,M),t=haut(M,.1),ho=[{u:1.55,w:1,y:1687.75,h:1.2},{u:6.3,w:.92,y:1687.65,h:1.18},{u:1.6,w:1,y:1684.9,h:1.18},{u:6.32,w:.92,y:1684.85,h:1.2}];
   enduit(M,{y0:1680.6,t,yh:1689.32,ho,c:E,ys:1684.3,yt:1689.2});for(const h of ho){ferme(O,h,V,{k:-.02});O.appui(h.u-.12,h.w+.24,h.y,.12,'#d6cfc1',.07);fin(()=>{for(const s of[-.25,h.w+.17])O.b(h.u+s,.08,0,.05,h.y+.02,h.y+.05,METAL,FER)})}
   clins(M,O,0,M.L,1689.3,t,B,[],{k:.06,p:.15});O.b(0,.3,-.02,.16,1683.7,1689.3,CREPI,E);descente(M,.42,1684.2,1689.4,'#c9c2b4');gout(M,-.5,M.L+.5,K.yR(...M.at(2,.55))-.1,.68);
   // toit de graviers du local en contrebas, bordure de ciment (tracé pris sur la photo)
   const g=u=>1684.1;for(let i=0;i<4;i++){const a=.6+i*1.75;K.quad(M.V(a,1684.05,2.7),M.V(a+1.75,1684.05,2.7),M.V(a+1.75,1684.12,.12),M.V(a,1684.12,.12),11,lin('#99938a'))}
   O.b(.6,7.2,2.7,2.95,1681.6,1684.2,CIMENT,'#a19b90');O.b(7.6,.22,0,2.95,1681.6,1684.2,CIMENT,'#a19b90');O.b(.45,.2,.5,2.95,1682.6,1684.16,CIMENT,'#a19b90');X.choc(M,[[.5,2.85],[7.7,2.85],[7.7,.1]],1681.6,1684.2)}},
 // ------------------------------------------------ 577 : chalet bas, clins bruns, fenêtres à vantaux, plancher de bois au pied
 vc_bois(){graine(577);const B='#745646',V='#785742',F='#7c4636';
  const mur=(i,ho,y0)=>{const M=m(i),O=outils(K,M),t=haut(M,.1);for(const h of ho)h.d=.11;clins(M,O,0,M.L,y0,t,B,ho);for(const h of ho){fenetre(O,h,F,{sd:.35});ouvre(O,h,h.v??.52,V);O.b(h.u-.05,h.w+.1,-.02,.05,h.y-.06,h.y,BOIS,F);fin(()=>{for(const u of[h.u-.04,h.u+h.w-.03])O.b(u,.07,-.01,.035,y0,h.y-.06,BOIS,sc(lin(B),.8))})}for(const u of[0,M.L-.09])O.b(u,.09,-.02,.04,y0,t(u+.05)-.02,BOIS,sc(lin(B),.85));return[M,O,t]};
  {const[M,O]=mur(2,[1.4,4.4,7.4,10].map(c=>({u:c-.5,w:1,y:1688.75,h:1.2})),1687.0);for(const u of[2.9,5.9,8.75])soupir(M,u,1689.85);gout(M,-.5,M.L+.5,K.yR(...M.at(3,.55))-.1,.66,'#4d4743');descente(M,M.L-.1,1687.2,1690,'#4d4743');
   for(let u=-.2,j=0;u<M.L;u+=2.2,j++)O.b(u,2.18,.02,.95,1687.2,1687.38,BOIS,O.va('#8d8880',.12));{const n=Math.ceil((M.L+.8)/.7),A=i=>-.4+(M.L+.8)*i/n,li=k=>1687.12-.62*(k-.7),E=[];for(let i=0;i<=n;i++){let k=.7;while(k<4.4&&K.hAt(...M.at(A(i),k))<li(k))k+=.1;E.push(k)}const F=E.map((e,i)=>Math.max(e,((E[i-1]??e)+e+(E[i+1]??e))/3)),P=(i,j)=>{const k=.7+(F[i]-.7)*j/3,u=A(i),t=K.hAt(...M.at(u,k));return M.V(u,j===3?t-.05:Math.max(t+.02,li(k)+(j?.03*Math.sin(u*1.3+j*2):0)),k)};for(let i=0;i<n;i++)if(F[i]>.95||F[i+1]>.95)for(let j=0;j<3;j++)K.quad(P(i,j),P(i+1,j),P(i+1,j+1),P(i,j+1),11,sc(lin('#5b5d38'),.9+.16*rn()))}neige(M,0,M.L-.2,.06,.9,1687.38,.07)}
  {const[M,O]=mur(4,[{u:2.45,w:.85,y:1688.4,h:.9,v:.45}],1687.0);soupir(M,4.35,1689.35);O.b(.2,.55,.02,.2,1688.2,1688.5,METAL,'#d9d7d0');gout(M,-.5,M.L-.4,K.yR(...M.at(2,.55))-.1,.66,'#4d4743');descente(M,.08,1687.2,1689.2,'#4d4743');for(let u=-.6;u<M.L-.2;u+=2)O.b(u,1.98,.02,.95,1687.2,1687.38,BOIS,O.va('#8d8880',.12));neige(M,-.5,M.L,.06,.9,1687.38,.07)}
  {const[M]=mur(5,[{u:1.4,w:.8,y:1688.5,h:.95,v:.42}],1687.0);soupir(M,.4,1689.45);soupir(M,2.95,1689.45)}
  mur(1,[],1687.0);mur(3,[],1687.0)},
 // ------------------------------------------------ 2133 : murs blancs, pignon de bois sombre, rives rouges, grilles bombées
 vc_rouge(){graine(2133);const E='#e6e3db',B='#46352a',R_='#a5233a',F='#5d3a28',S='#77736b';
  const niche=(M,O,h,c)=>{const r=h.w/2,n=9,y=h.y+h.h-r;for(let j=0;j<n;j++)for(const s of[-1,1]){const a=j/n*Math.PI/2,b=(j+1)/n*Math.PI/2,p=[h.u+r+s*Math.cos(a)*r,y+Math.sin(a)*r],q=[h.u+r+s*Math.cos(b)*r,y+Math.sin(b)*r],x=h.u+r+s*r;const[A,Z]=s<0?[p,q]:[q,p];Q(M.V(A[0],A[1],-.005),M.V(Z[0],Z[1],-.005),M.V(Z[0],h.y+h.h+.01,-.005),M.V(A[0],h.y+h.h+.01,-.005),CREPI,lin(c));T2(M.V(p[0],p[1],-.005),M.V(q[0],q[1],-.005),M.V(q[0],q[1],-.14),M.V(p[0],p[1],-.14),CREPI,sc(lin(c),.7))}};
  {const M=m(0),O=outils(K,M),t=haut(M,.1),yb=1685.9,a={u:2.85,w:.85,y:1684.65,h:.75},b={u:4.86,w:.34,y:1684.8,h:.7},c={u:8.4,w:.85,y:1684.65,h:.75},D={u:5.5,w:.95,y:1683.5,h:1.95,d:.165,c:E,fond:'#2a1c14'},D2={u:3.98,w:.5,y:1683.5,h:1.95,d:.165,c:E,fond:'#2a1c14'};
   enduit(M,{y0:1679.6,t,yh:yb,ho:[a,b,c,D,D2],c:E,ys:1683.2,yt:1685.8,plus:P=>{P.bo(4.0,1683.4,3.7,2.5,'#c9c4b9',.4);for(const u of[4,7.7])P.tache(u,1684.6,.12,1.3,'#8f897d',.5)}});
   for(const h of[D,D2]){O.ais(h.u+.02,h.w-.04,h.y+.02,h.h-.04,-.1,'#80572f',.13);niche(M,O,h,E)}O.b(D.u+.3,.32,-.1,-.08,1684.75,1685.0,BOIS,'#2e2018');for(const h of[a,b,c]){fenetre(O,h,F,{sd:.3,v:h===b?1:2});O.appui(h.u-.1,h.w+.2,h.y,.09,'#cbc6bb',.06)}grille(M,{u:a.u-.1,w:a.w+.2,y:a.y-.05,h:a.h+.2},FER,{d:.2});grille(M,{u:c.u-.1,w:c.w+.2,y:c.y-.05,h:c.h+.2},FER,{d:.2});grille(M,b,FER,{plat:1});
   const f={u:5.6,w:1.0,y:1687.2,h:.72,d:.12,c:R_};clins(M,O,.02,M.L-.02,yb-.02,t,B,[f],{k:.05,p:.15});fenetre(O,{...f,w:.52},'#7a2430',{v:1,sd:.4});cadreb(O,f,R_,.07);O.volet(f.u+.53,.46,f.y+.01,f.h-.02,.03,R_,{p:.12});
   for(const u of[.5,2.4,4.4,8.3,10.3,M.L-.5])O.b(u-.07,.14,-.05,.56,t(u)-.24,t(u)-.06,BOIS,R_);
   for(let i=0;i<24;i++){const x=v=>-.62+(M.L+1.24)*v,p=x(i/24),q=x((i+1)/24),y=u=>K.yR(...M.at(u,.55));T2(M.V(p,y(p)-.2,.64),M.V(q,y(q)-.2,.64),M.V(q,y(q)+.04,.64),M.V(p,y(p)+.04,.64),BOIS,lin(R_))}
   O.b(3.8,3.95,-.02,.8,1682.6,1683.45,CIMENT,'#a39d92');pas(M,3.8,3.95,0,.8,1683.45);neige(M,3.9,3.75,.2,.76,1683.45,.05);
   // lisse rouge en bord de rue
   const W=chemin(M,[[1.5,2.5],[-4.1,2.5],[-9.6,1.9]]),sy=s=>{const p=W.V(s,0);return K.hAt(p[0],p[2])};for(const s of[0,W.L*.5,W.L]){const y=sy(s);tube([W.V(s,y-.4),W.V(s,y+(s?1:1.75))],.05,'#7c3a30',0,6)}for(const v of[.42,.88])for(let j=0;j<6;j++){const p=W.L*j/6,q=W.L*(j+1)/6;tube([W.V(p,sy(p)+v),W.V(q,sy(q)+v)],.04,'#7c3a30',0,5)}X.choc(M,[[1.5,2.5],[-4.1,2.5],[-9.6,1.9]],sy(W.L)-.3,sy(0)+1)}
  // long pans : soubassement de pierre, bandeau de bois sous le toit
  const yp=1683.45,flanc=(i,ho,plus)=>{const M=m(i),O=outils(K,M),t=haut(M,.1);enduit(M,{y0:yp,t,yh:1685.45,ho,c:E,ys:yp+.1,yt:1685.4,n:.6});O.b(0,M.L,-.3,.03,1679.6,yp,ST,S);clins(M,O,0,M.L,1685.43,t,B,[],{k:.05,p:.15});plus(M,O);gout(M,-.6,M.L+.6,K.yR(...M.at(3,.55))-.08,.68,'#b9bcbc')};
  // balcon : dalle, lisses rouges horizontales
  const balc=(M,O,p)=>{const W=chemin(M,p);for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i];for(const v of[.22,.48,.74,1])tube([M.V(a[0],1683.2+v,a[1]),M.V(b[0],1683.2+v,b[1])],v===1?.045:.035,R_,0,5)}for(const q of p)O.b(q[0]-.05,.1,q[1]-.05,q[1]+.05,1683.0,1684.25,BOIS,R_);X.choc(M,p,1683.1,1684.2)};
  const v1={u:3.75,w:1.8,y:1684.65,h:.75},p1={u:1.05,w:.75,y:1683.5,h:1.9,d:.16},v3={u:1.2,w:2.1,y:1684.65,h:.75};
  flanc(1,[p1,v1],(M,O)=>{baie(O,p1,F);baie(O,v1,F,null,0,{v:3});O.appui(v1.u-.1,v1.w+.2,v1.y,.09,'#cbc6bb',.06);grille(M,{u:v1.u-.1,w:v1.w+.2,y:v1.y-.05,h:v1.h+.15},FER,{d:.2});O.b(-1.6,4.1,.02,1.05,1683.0,1683.2,CIMENT,'#b4aea2');balc(M,O,[[-1.6,1.0],[2.5,1.0],[2.5,.05]]);neige(M,-1.5,3.9,.06,1,1683.2,.07);
   O.b(3.9,1.0,-.02,.04,1682.45,1682.95,BOIS,R_);O.b(3.0,1.05,.9,1.75,1681.0,1682.75,ST,S);O.b(2.95,1.15,.85,1.8,1682.75,1682.85,CIMENT,'#8e887c');contrefort(M,-.02,.45,1680,1683,1.1,.75,ST,S)});
  flanc(3,[v3],(M,O)=>{const L=M.L;baie(O,v3,F,null,0,{v:3});O.appui(v3.u-.1,v3.w+.2,v3.y,.09,'#cbc6bb',.06);grille(M,{u:v3.u-.1,w:v3.w+.2,y:v3.y-.05,h:v3.h+.15},FER,{d:.2});O.b(L-1.3,2.9,.02,1.05,1683.0,1683.2,CIMENT,'#b4aea2');balc(M,O,[[L-1.3,.05],[L-1.3,1],[L+1.6,1]]);neige(M,L-1.2,2.7,.06,1,1683.2,.07)});
  // côté vallée, vu seulement par ses bouts : balcon filant
  {const M=m(2),O=outils(K,M);O.b(-.05,M.L+.1,.02,1.6,1683.0,1683.2,CIMENT,'#b4aea2');balc(M,O,[[0,1.55],[M.L*.33,1.55],[M.L*.67,1.55],[M.L,1.55]]);for(const u of[.1,M.L*.5,M.L-.5])contrefort(M,u,.4,1679.8,1683,1.4,1.2,ST,S);neige(M,.05,M.L-.1,.05,1.5,1683.2,.07)}},
 // ------------------------------------------------ 676 : gîtes, auvent sur poteaux, perron, volets bruns
 vc_ubagon(){graine(676);const E='#cfba9a',B='#5a2d1f',G='#3c464a',OR='#8f4d24';
  {const M=m(1),O=outils(K,M),t=haut(M,.1),y0=1692.12,a={u:4.12,w:.92,y:1693.35,h:1.22},b={u:7.06,w:.4,y:1693.7,h:.62},c={u:10.05,w:.86,y:1693.35,h:1.2},D={u:8.34,w:.9,y:y0+.02,h:2.33,d:.12,c:E},D0={u:1.0,w:.7,y:1690.5,h:2.05,d:.15,c:E};
   enduit(M,{y0:1688,t,yh:1695.6,ho:[a,b,c,D,D0],c:E,ys:1691,yt:1695,f:'#a08a68',g:'#e6d6b8'});baie(O,a,G,B,.48);baie(O,c,G,B,.5);fenetre(O,b,'#2e3436',{v:1});for(const h of[a,b,c])O.appui(h.u-.08,h.w+.16,h.y,.07,'#bfae92',.05);
   for(const h of[D,D0]){O.b(h.u+.01,h.w-.02,-.1,-.05,h.y,h.y+h.h,METAL,G);O.b(h.u+h.w-.14,.04,-.05,.01,h.y+1,h.y+1.15,METAL,'#1d2224')}
   M.ens(5.86,.78,1693.68,1694.22,.03,['vc_gites']);
   // galerie : dallage, parapet, poteaux, poutre et fermes de l'avant-toit
   const L=M.L,k1=1.38;O.b(2.3,10.1,0,k1,1690.2,y0,CIMENT,'#a59a88');pas(M,2.3,10.1,0,k1,y0);O.b(2.3,6.0,k1-.02,k1+.14,1689.6,y0+.02,CREPI,E);O.b(10.25,2.15,k1-.02,k1+.14,1689.6,y0+.02,CREPI,E);O.b(2.5,5.8,k1,k1+.12,y0+.14,y0+.24,BOIS,B);X.choc(M,[[2.3,k1],[8.3,k1]],1690,y0+.9);
   contrefort(M,2.2,.3,1689.6,1694.05,k1+.15,.75,CREPI,E);contrefort(M,12.35,.3,1689.6,1694.05,k1+.15,.75,CREPI,E);
   const yt=u=>K.yR(...M.at(u,k1-.05))-.12;for(const u of[4.83,7.18,9.8])O.b(u,.22,k1-.16,k1+.06,1691.6,Math.min(1695.0,yt(u+.1)-.2),BOIS,B);{const y=Math.min(1695.02,yt(7)-.02);O.b(3.6,8.15,k1-.18,k1+.08,y-.22,y,BOIS,OR);gout(M,3.5,11.9,y+.06,1.72,'#6d6e68')}
   for(const[u0,u1]of[[-.4,3.7],[L+.4,L-3.7]])for(let i=0;i<8;i++){const f=j=>u0+(u1-u0)*j/8,p=Math.min(f(i),f(i+1)),q=Math.max(f(i),f(i+1)),w=[M.V(p,yt(p)-.3,1.5),M.V(q,yt(q)-.3,1.5),M.V(q,yt(q)+.02,1.5),M.V(p,yt(p)+.02,1.5)];if(Math.abs(yt(p)-yt(q))<.9)T2(...w,BOIS,lin(B))}
   // perron et sa rampe
   const n=6;for(let i=0;i<n;i++){const y=y0-(i+1)*(y0-1690.95)/(n+1),k=k1+.3*(i+1);O.b(8.4,1.75,k-.32,k,1690.2,y,CIMENT,'#a29a8c');pas(M,8.4,1.75,k-.3,k,y);neige(M,8.45,1.65,k-.27,k-.03,y,.04)}
   for(const u of[8.32,10.1]){const kb=k1+.3*n,p=(k,y)=>M.V(u,y,k);O.b(u,.1,k1-.05,k1+.07,y0,y0+1.0,BOIS,B);O.b(u,.1,kb-.12,kb,1690.7,1691.85,BOIS,B);for(const v of[.88,.42])for(const w of[u,u+.08])T2(p(k1,y0+v).map((q,j)=>j===1?q:M.V(w,0,k1)[j]),M.V(w,1690.95+v,kb),M.V(w,1691.09+v,kb),M.V(w,y0+v+.14,k1),BOIS,lin(B))}O.b(7.35,1.0,k1,k1+.1,y0+.9,y0+1.0,BOIS,B);
   // plate-bande : bordure et rosiers
   O.b(2.3,6.0,2.15,2.3,1690.1,1690.95,CIMENT,'#aba598');X.pots(M,2.6,1.6,1.8,1690.85,[.8,.35,[.85,.5,.35]]);X.pots(M,5.2,2.8,1.75,1690.9,[1.2,.5,[.34,.5,.2]]);X.pots(M,10.6,1.8,1.7,1690.95,[1.1,.5,[.34,.5,.2]])}
  {const M=m(2),O=outils(K,M),t=haut(M,.1),a={u:2.9,w:.55,y:1687.95,h:1.3},b={u:4.5,w:.9,y:1690.85,h:1.15};enduit(M,{y0:1682.6,t,ho:[a,b],c:E,ys:1685,yt:1692,f:'#a08a68',g:'#e6d6b8',plus:P=>P.bo(-1,1690.9,M.L+2,2.4,'#a99f8c',.45)});baie(O,a,'#2e2a26','#a5602e',.55);ferme(O,b,'#8a5430',{k:-.02});O.b(0,M.L,-.02,.05,1690.84,1690.94,CREPI,E);for(const h of[a])O.appui(h.u-.1,h.w+.2,h.y,.08,'#bfae92',.06);O.b(-.3,M.L+.6,.1,.55,t(2)-.12,t(2),BOIS,B);gout(M,-.5,M.L+.5,K.yR(...M.at(3,.55))-.1,.68,'#6d6e68')}},
 // ------------------------------------------------ 2128 : grand chalet blanc, étage de bois, abri de pierre
 vc_sapin(){graine(2128);const E='#e3e1da',B='#5b2c20',S='#7d786e',V='#4d2822',A='#d5d2ca';
  {const M=m(1),O=outils(K,M),L=M.L,t=haut(M,.1),pt=(u,y,w=.5,h=.58)=>({u,w,y,h}),J=[7.8,9.0,10.2].flatMap(u=>[pt(u,1689.55),pt(u,1686.72)]),P2=[1690.4,1687.85,1685.2].flatMap(y=>[pt(15.8,y,.36,.62),pt(16.68,y,.36,.62)]),esc=[pt(13.5,1690,.75,1),pt(13.5,1687.4,.75,1.05)],gr=pt(18,1689.9,1.08,1.05),bas=pt(7.8,1684.8,.55,.6),yb=u=>u<6.95?1688.5:1692.02,ho=[...J,...P2,...esc,gr,bas];
   enduit(M,{y0:1681,t,yh:u=>u<6.93?1688.5:u<6.97?1688.5+(u-6.93)*88:1692.02,ho,c:E,ys:1683.9,yt:1691.8,n:.5,plus:P=>{P.bo(11.42,1683,.07,9,'#a9a69d',.6);P.bo(11.5,1683,1.2,9,'#c4c1b8',.35)}});
   for(const h of[...J,...P2,bas]){fenetre(O,h,'#5a4236',{v:1,sd:.25});O.appui(h.u-.06,h.w+.12,h.y,.08,A,.05)}for(const h of esc){fenetre(O,h,'#5a4236',{v:1});O.appui(h.u-.06,h.w+.12,h.y,.08,A,.05)}ferme(O,gr,V,{k:-.02});O.appui(gr.u-.1,gr.w+.2,gr.y,.08,A,.05);
   // étage de bois : planches debout ; trois petites baies
   const h3=[7.7,8.9,10.1];bardage(M,O,0,6.95,1688.48,u=>Math.min(t(u),1692.05),B,{k:.1,p:.3});bardage(M,O,0,L,1692,t,'#4a2620',{k:.1,p:.3});O.b(6.9,L-6.9-2.2,0,.1,1691.96,1692.02,BOIS,'#3f211b');
   for(const u of h3){O.vitre(u,.4,1692.45,.5,.16,.3);O.b(u-.07,.07,.09,.17,1692.4,1693,BOIS,B);O.b(u+.4,.07,.09,.17,1692.4,1693,BOIS,B);O.b(u-.12,.64,.09,.2,1692.37,1692.45,CIMENT,A)}for(const[u,y,w]of[[4.8,1690.1,1.3],[11.8,1693.3,1.1]]){O.vitre(u,w,y+.05,.42,.16,.3);O.b(u-.06,w+.12,.09,.2,y-.04,y+.04,CIMENT,A);O.b(u-.06,w+.12,.09,.17,y+.47,y+.54,BOIS,B)}
   // abri d'entrée : murs de pierre, porte, fenêtre, dalle en pente
   const g=1683.35,k=1.55,u0=11.0,u1=16.0;O.b(u0,.35,0,k,g-.6,1686.35,ST,S);O.b(u1-.35,.35,0,k,g-.6,1686.75,ST,S);O.b(u0+.35,.55,k-.3,k,g-.6,1686.4,ST,S);O.b(u0+.9,1.15,k-.3,k,g-.6,1684.75,ST,S);O.b(u0+.9,1.15,k-.3,k,1686.05,1686.45,ST,S);O.b(u0+2.05,1.0,k-.3,k,g-.6,1686.5,ST,S);O.b(u0+3.05,1.1,k-.3,k,1686.15,1686.6,ST,S);O.b(u0+4.15,.5,k-.3,k,g-.6,1686.65,ST,S);
   {const a={u:u0+.9,w:1.15,y:1684.75,h:1.3},d={u:u0+3.05,w:1.1,y:g+.3,h:2.5};O.fen(a.u,a.w,a.y,a.h,k-.12,'#4a3a30',{v:2});O.appui(a.u-.1,a.w+.2,a.y,k+.05,A,.07);O.ais(d.u,d.w,d.y,d.h,k-.12,'#6a3322',.15);O.b(d.u-.1,d.w+.2,k-.3,k+.25,g-.4,g+.3,CIMENT,'#a29c90');pas(M,d.u-.1,d.w+.2,k-.3,k+.25,g+.3)}
   {const a=u0-.8,b=u1+.45,e=k+.6,y=u=>1686.42+(u-a)*.085;O.b(a,b-a,-.02,e,y(a),y(a)+.16,CIMENT,'#6e6b66',y(b),y(b)+.16);M.b(a+.05,b-a-.1,.05,e-.05,y(a)+.15,y(a)+.25,SN,[.13,.125,.12],y(b)+.15,y(b)+.25)}X.choc(M,[[u0,0],[u0,k],[u1,k],[u1,0]],g-.6,1686.4)}
  const banc=(M,O,yb,t)=>bardage(M,O,0,M.L,yb,t,B,{k:.12,p:.26});
  {const M=m(0),O=outils(K,M),L=M.L,t=haut(M,.1),ho=[[1.1,1687.35,1.05],[3.2,1687.35,1.15],[1.1,1684.8,1.05],[3.2,1684.8,1.2]].map(([u,y,w])=>({u,w,y,h:1.0}));enduit(M,{y0:1679.6,t,yh:1688.42,ho,c:E,ys:1683.7,yt:1688.2,n:.5,plus:P=>P.bo(-1,1679,L+2,4.65,'#8d877b',.55)});for(const h of ho){ferme(O,h,V,{k:-.02});O.appui(h.u-.12,h.w+.24,h.y,.1,A,.06)}banc(M,O,1688.4,t);
   // joue de bois sous l'avancée du toit, mur de pierre en éperon
   const kt=K.yR(...M.at(L+2.4,0))-.2;plein(M,[[L-.02,1688.4,.1],[L+2.9,kt-.35,.1],[L+2.9,kt,.1],[L-.02,t(L-.1),.1]],BOIS,B);plein(M,[[L-.02,1688.4,.06],[L-.02,t(L-.1),.06],[L+2.9,kt,.06],[L+2.9,kt-.35,.06]],BOIS,'#46231b');
   for(const s of[-.4,-.02])T2(M.V(L-.05,1679.4,s),M.V(L+2.3,1679.4,s),M.V(L+1.5,1687.4,s),M.V(L-.05,1687.4,s),ST,lin(S));Q(M.V(L+2.3,1679.4,-.02),M.V(L+2.3,1679.4,-.4),M.V(L+1.5,1687.4,-.4),M.V(L+1.5,1687.4,-.02),ST,lin(S));T2(M.V(L-.05,1687.4,-.4),M.V(L+1.5,1687.4,-.4),M.V(L+1.5,1687.4,-.02),M.V(L-.05,1687.4,-.02),CIMENT,lin('#a29c90'));X.choc(M,[[L,-.2],[L+2.2,-.2]],1679.4,1687)}
  {const M=m(2),O=outils(K,M),L=M.L,t=haut(M,.1),f1={u:4.85,w:1.3,y:1687.5,h:1.15},f2={u:4.85,w:1.3,y:1684.6,h:1.12},s1={u:.85,w:1.05,y:1682.05,h:1.12},s2={u:3.1,w:.75,y:1682.2,h:.62},s3={u:4.85,w:1.15,y:1682.0,h:1.05};enduit(M,{y0:1679,t,yh:1688.72,ho:[f1,f2,s1,s2,s3],c:E,ys:1681,yt:1688.5,n:.5,plus:P=>{P.bo(-1,1678,5.0,5.5,'#7b766b');for(let j=0;j<14;j++)for(let i=0;i<11;i++){const v=['#8d887c','#6c675d','#9a9488','#767166'][rn()*4|0];P.bo(-.4+i*.4+(j%2)*.2,1679.2+j*.31,.36,.27,v,.9)}}});
   for(const h of[f1,f2,s1]){ferme(O,h,V,{k:-.02});O.appui(h.u-.12,h.w+.24,h.y,.1,A,.06)}fenetre(O,s2,'#3a2a24',{v:1});O.ais(s3.u,s3.w,s3.y,s3.h,-.08,V,.15);O.b(4.0,1.9,0,.18,1683.2,1683.5,CIMENT,A);banc(M,O,1688.7,t);
   fin(()=>{O.b(L-.95,.4,0,.14,1685.0,1685.75,METAL,'#5c5f5e');for(const u of[L-.9,L-.75,L-.6])tube([M.V(u,1685.7,.08),M.V(u,1686.5,.08)],.012,'#2f3130',0,4)})}
  // vallée : balcons vus seulement par leurs bouts, filants par supposition
  {const M=m(3),O=outils(K,M),L=M.L;for(const y of[1686.7,1683.8]){O.b(.15,L-.3,.02,1.75,y-.18,y,CIMENT,A);garde(M,O,.2,L-.4,1.7,y,1.0,V,{p:.5,l:.2,ret:1,po:[.25,L*.25,L*.5,L*.75,L-.25]});neige(M,.3,L-.6,.06,1.6,y,.07)}}
  // muret de pierre de l'allée, garde-corps de bois au bout
  {const M=m(0),O=outils(K,M),p=[[1.9,.7],[3.1,2.2],[4.3,3.7]];for(let i=1;i<3;i++){const[a,ka]=p[i-1],[b,kb]=p[i],y=u=>1683.95-(u-1.9)*.23;const d=.3;for(const s of[0,d])T2(M.V(a,1680.4,ka+s),M.V(b,1680.4,kb+s),M.V(b,y(b),kb+s),M.V(a,y(a),ka+s),ST,lin(S));T2(M.V(a,y(a),ka),M.V(b,y(b),kb),M.V(b,y(b),kb+d),M.V(a,y(a),ka+d),CIMENT,lin('#9b958a'));if(i===2)T2(M.V(b,1680.4,kb),M.V(b,1680.4,kb+d),M.V(b,y(b),kb+d),M.V(b,y(b),kb),ST,lin(S))}X.choc(M,p,1680.4,1683.7)}},
 // ------------------------------------------------ 580 : chalet rouge sombre, trois niveaux de balcons sous un grand pignon
 vc_balcons(){graine(580);const B='#4b1a13',C='#5b2417',CL='#8a451f',P_='#46190f',Z='#8f8a80',V='#451a11';
  {const M=m(4),O=outils(K,M),L=M.L,D=1.9,y1=1686.35,y2=1689.2,y3=1692.05,g1=3.35,g2=L-3.6,t=haut(M,.1),
    bas=[[1.7,1.3],[4.6,1.3],[9.7,1.3],[12.2,1.3]].flatMap(([u,w])=>[y1,y2].map(y=>({u,w,y:y+.04,h:2.0,d:.1}))),pt={u:7.0,w:1.35,y:y1+.04,h:2.1,d:.1},pm={u:7.0,w:1.35,y:y2+.04,h:2.0,d:.1},ha=[{u:4.7,w:1.3,y:y3+.04,h:1.95,d:.1},{u:8.6,w:1.3,y:y3+.04,h:1.95,d:.1}];
   clins(M,O,0,L,1684.6,t,B,[...bas,pt,pm,...ha],{p:.19});for(const h of[...bas,pm])for(const s of[0,1])O.ais(h.u+.01+s*h.w/2,h.w/2-.02,h.y+.01,h.h-.02,-.04,V,.16,.03);for(const h of[pt,...ha])fenetre(O,h,'#5a3022',{v:2,sd:.3});
   // ailes : étage en avancée, joues, sous-face claire
   const tf=u=>K.yR(...M.at(u,D-.06))-.12,yw=1691.6;for(const[a,b]of[[0,g1],[g2,L]]){const N={...M,at:(u,k=0)=>M.at(u,k+D),V:(u,y,k=0)=>M.V(u,y,k+D)};clins(N,outils(K,N),a,b,yw,tf,B,[],{p:.19});for(const u of[a,b])for(let i=0;i<3;i++){const p=D*i/3,q=D*(i+1)/3,h=k=>K.yR(...M.at(Math.min(L-.05,Math.max(.05,u)),k-.06))-.12;T2(M.V(u,yw,p),M.V(u,yw,q),M.V(u,h(q),q),M.V(u,h(p),p),BOIS,sc(lin(B),.85))}
     Q(M.V(a,yw,0),M.V(b,yw,0),M.V(b,yw,D),M.V(a,yw,D),BOIS,lin('#a85c28'));O.b(a-.03,b-a+.06,D-.04,D+.04,yw-.12,yw+.04,BOIS,P_);const x=a?a-.12:b-.06;O.b(x,.18,D-.02,D+.14,yw-.05,tf(x+.09)-.15,BOIS,'#54301f');
     // rive avancée des ailes
     const e0=a?b+.62:a-.62,e1=a?a-.18:b+.18;for(let i=0;i<5;i++){const f=j=>e0+(e1-e0)*j/5,p=f(i),q=f(i+1),y=u=>{const v=Math.min(L-.1,Math.max(.1,u));return K.yR(...M.at(v,D-.05))+(K.yR(...M.at(a?L-1:1,D-.05))-K.yR(...M.at(a?L-2:2,D-.05)))*(a?u-v:v-u)};const R0=[M.V(p,y(p)+.03,D+1.3),M.V(q,y(q)+.03,D+1.3),M.V(q,y(q)+.03,D+.5),M.V(p,y(p)+.03,D+.5)];T2(...R0,METAL,lin(Z));T2(...R0.map(v=>[v[0],v[1]-.1,v[2]]),BOIS,lin('#a85c28'));T2(...R0.map(v=>[v[0],v[1]+.05,v[2]]),SN,[.13,.125,.12]);K.quad(M.V(p,y(p)-.2,D+1.31),M.V(q,y(q)-.2,D+1.31),M.V(q,y(q)+.06,D+1.31),M.V(p,y(p)+.06,D+1.31),ME,H('#a39d92'))}}
   // planchers, poteaux, garde-corps
   for(const[y,a,b]of[[y1,-.05,L+.05],[y2,-.05,L+.05],[y3,g1,g2]]){O.b(a,b-a,.02,D,y-.1,y,BOIS,'#6a3526');O.b(a,b-a,D-.06,D+.04,y-.24,y+.02,BOIS,'#8b6a50');fin(()=>{for(let u=a+.4;u<b;u+=.8)O.b(u,.1,.02,D-.06,y-.26,y-.1,BOIS,P_)});neige(M,a+.1,b-a-.2,D-.5,D-.08,y,.05)}pas(M,0,L,0,D,y1);
   for(const u of[.05,3.2,6.4,11.65,L-.18])O.b(u,.13,D-.14,D-.01,y1-1.2,u>3.5&&u<11?y3-.24:yw-.1,BOIS,P_);O.b(7.6,.1,D-.13,D-.03,y2,y3-.24,BOIS,P_);tube([M.V(8.75,y1-.8,D+.06),M.V(8.75,y3-.1,D+.06)],.045,'#4a4a4c',0,7);O.b(8.75,.13,D-.13,D,y3,tf(8.8)-.05,BOIS,'#80553c');
   garde(M,O,0,L,D,y1+.02,.95,C,{p:.2,l:.1,po:[1.6,4.8,10.3,13.4],ret:1});garde(M,O,0,L,D,y2+.02,1.0,C,{p:.2,l:.1,po:[1.6,4.8,10.3,13.4],ret:1});garde(M,O,g1,g2-g1,D,y3+.02,.95,CL,{p:.2,l:.1,po:[g1+1.35,g1+2.8,g1+4.1,g1+6.8]});X.choc(M,[[0,D],[L,D]],y1-.5,y1+.95);
   fin(()=>{for(const[u,y]of[[3.9,y1+1.6],[11.2,y1+1.6],[3.9,y2+1.35],[11.2,y2+1.35],[6.3,y3+1.2],[9.1,y3+1.2]])roche(K,M,u,u+.14,0,.1,y,y+.2,METAL,lin('#cfcdc4'),.05,0)});
   // mur de gros blocs au bord de la rue (place et hauteurs au laser, photo H22.1), terre-plein derrière, clôture de rondins
   {const W=repere([-1814.95,-1785.55],[.6112,.7915]);W.L=19.35;const L=W.L,yt=u=>u<9?1685.55-.02*u:u<16?1685.37-.03*(u-9):1685.16-.05*(u-16),yb=u=>K.hAt(...W.at(u,.35))-.25;murBlocs(W,yt,yb);
    const yq=(u,k)=>Math.max(yt(u)-.05,K.hAt(...W.at(u,k))+.04);for(let i=0;i<10;i++){const a=L*i/10,b=L*(i+1)/10;for(const[k,l]of[[-.42,-1.5],[-1.5,-2.7]])K.quad(W.V(a,yq(a,k),k),W.V(b,yq(b,k),k),W.V(b,yq(b,l),l),W.V(a,yq(a,l),l),11,[.165,.158,.145]);pas(W,a,b-a,-2.6,-.1,yt((a+b)/2)-.05);K.quad(W.V(a,yt(a)+.05,.06),W.V(b,yt(b)+.05,.06),W.V(b,yt(b)+.05,-.42),W.V(a,yt(a)+.05,-.42),5,[.13,.125,.12])}
    rondins(W,[[.5,-.2],[L-.75,-.2]],u=>yt(u+.5)-.03,.84,'#6f6052',{p:.165,po:1.85,e:.62});X.choc(W,[[0,-.15],[L,-.15]],1682.6,1686.5)}}
  for(const[i,ho]of[[5,[{u:3.2,w:1.1,y:1687.6,h:1.05},{u:7,w:1.0,y:1687.6,h:1.05},{u:4.4,w:1.0,y:1690.2,h:1.0}]],[3,[]]]){const M=m(i),O=outils(K,M),t=haut(M,.1);clins(M,O,0,M.L,1684.4,t,B,[],{p:.19});for(const h of ho){for(const s of[0,1])O.volet(h.u+s*h.w/2,h.w/2-.01,h.y,h.h,.045,C,{p:.12});cadreb(O,h,P_,.07)}for(const u of[0,M.L-.12])O.b(u,.12,-.02,.05,1684.4,t(1)-.05,BOIS,P_);gout(M,-.5,M.L+2.6,K.yR(...M.at(3,.55))-.1,.68,'#77716a')}},
 // ------------------------------------------------ 564 : résidence, contreforts blancs, poteaux de bois torsadés, perron de pierre
 vc_gentianes(){graine(564);const M=m(0),O=outils(K,M),L=M.L,t=haut(M,.1),E='#ddd6c6',B='#6d533c',P_='#4d3226',S='#77756f',D={u:4.3,w:1.95,y:1720.42,h:2.3,d:.165,c:'#6d2a1e',fond:'#1c1210'},yb=1722.62,yt=Math.min(...[1,3,9,10.5].map(t))-.02;
  enduit(M,{y0:1711.5,t,yh:yb,ho:[D],c:E,ys:1719.1,yt:1722.5,n:.5});
  clins(M,O,0,D.u,yb-.02,t,B,[],{k:.05,p:.14});clins(M,O,D.u,D.u+D.w,1722.75,t,B,[],{k:.05,p:.14});clins(M,O,D.u+D.w,L,yb-.02,t,B,[],{k:.05,p:.14});
  O.b(D.u,.5,-.13,-.07,D.y,D.y+D.h,BOIS,'#6b2a1d');O.ais(D.u+.5,1.42,D.y+.02,D.h-.05,-.08,'#8a3826',.18);O.b(D.u+.95,.62,-.075,-.06,D.y+.75,D.y+2.0,METAL,'#23282a');fin(()=>{for(let j=0;j<4;j++)X.vol(M,D.u+1.26,D.y+.95+j*.28,.13,-.05,j%2?1:-1,lin('#4a4d4c'))});tube([M.V(D.u+.6,D.y+1,-.04),M.V(D.u+.6,D.y+1.25,-.04)],.02,'#b9b3a4',0,5);
  fin(()=>roche(K,M,5.27,5.6,.05,.17,1723.25,1723.55,METAL,lin('#dad8cf'),.12,0));M.ens(7.8,1.35,1721.45,1721.86,.02,['vc_gent']);
  for(const u of[.95,3.95,6.6,10.75])contrefort(M,u,.3,1718,yt,.95,.32,CREPI,E);
  // poteaux de bois inclinés au bord de l'avant-toit
  for(const[u,y]of[[-.1,1721.25],[3.45,1720.95],[6.95,1720.95],[10.55,1720.6]]){const n=9,k0=.62,k1=.98,ye=K.yR(...M.at(u>3&&u<8?1.5:Math.max(.1,u),.55))-.28;O.b(u-.05,.36,.3,k0+.32,y-.22,y,CIMENT,'#8c877c');for(let j=0;j<n;j++){const f=j/n,g=(j+1)/n,w=v=>.09+.05*v+.012*(j%2),a=[y+(ye-y)*f,y+(ye-y)*g],q=v=>k0+(k1-k0)*v*.4,c=O.va(P_,.15);for(const s of[-1,1]){Q(M.V(u+.13+s*w(f),a[0],q(f)+s*.12),M.V(u+.13+s*w(f),a[0],q(f)-s*.12),M.V(u+.13+s*w(g),a[1],q(g)-s*.12),M.V(u+.13+s*w(g),a[1],q(g)+s*.12),BOIS,c);Q(M.V(u+.13-s*w(f),a[0],q(f)+s*.12),M.V(u+.13+s*w(f),a[0],q(f)+s*.12),M.V(u+.13+s*w(g),a[1],q(g)+s*.12),M.V(u+.13-s*w(g),a[1],q(g)+s*.12),BOIS,c)}}}
  // perron : cinq marches entre deux murets de pierre
  const g=1718.98;for(let i=0;i<6;i++){const y=1720.4-i*.24,k=.75+i*.3;O.b(3.85,2.85,i?k-.32:-.02,k,g-.9,y,CIMENT,'#7e7c78');pas(M,3.85,2.85,i?k-.3:0,k,y);neige(M,3.95,2.65,Math.max(.05,k-.27),k-.03,y,.04)}
  for(const u of[3.0,6.7]){O.b(u,.85,0,1.25,g-1.2,1720.88,ST,S);O.b(u,.85,1.25,2.0,g-1.2,1720.1,ST,S);O.b(u-.04,.93,0,1.3,1720.88,1720.96,CIMENT,'#8f8b82');O.b(u-.04,.93,1.3,2.04,1720.1,1720.18,CIMENT,'#8f8b82');X.choc(M,[[u,0],[u,2],[u+.85,2],[u+.85,0]],g-1,1720.9)}
  // lucarne en retrait : l'égout du grand toit file devant elle
  {const ye=K.yR(...M.at(1.5,.6)),a=3.2,b=7.7;T2(M.V(a,ye+.03,.64),M.V(b,ye+.03,.64),M.V(b,ye+.36,.02),M.V(a,ye+.36,.02),METAL,lin('#66676a'));T2(M.V(a,ye-.08,.62),M.V(b,ye-.08,.62),M.V(b,ye+.2,.02),M.V(a,ye+.2,.02),BOIS,lin(P_));T2(M.V(a,ye+.08,.66),M.V(b,ye+.08,.66),M.V(b,ye+.42,.02),M.V(a,ye+.42,.02),SN,[.13,.125,.12]);for(const s of[0,1])O.volet(5.0+s*.56,.55,ye+.5,.55,.08,'#8a7355',{p:.14})}
  gout(M,-.6,L+.6,K.yR(...M.at(1.5,.55))-.08,.7,'#77787a');descente(M,L-.25,1718.8,1723.9,'#8a8780')},
}};
