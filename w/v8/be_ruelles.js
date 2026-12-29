// Ruelles du vieux Beuil : ce qui dépasse des façades ou les relie, d'après les vues à pied de 2015 (regard seulement) et le laser.
// Rue des Plattes et la Placette : passage couvert, terrasse et sa porte, mur de soutien, pièce vitrée en avancée ; rue du Verger : galerie de bois.
// Places à 1 m près, hauteurs à 30 cm près. Repères : u depuis la gauche vu du dehors, k vers le dehors, y altitude.
import{outil,branche}from'./immeuble.js';const{outils,peau,roche,Q,lin,sc,CREPI,CIMENT,BOIS,METAL,PIERRE,graine,rn,PAS_}=outil;
export const R={vpla:[0,0,250,92],vver:[260,0,250,92],vcha:[520,0,250,92],vsan:[780,0,240,92],vtho:[0,96,420,70],vrei:[430,96,420,70]};
export const H=170;
export const dessine=(g,Y)=>{const F='"Arial Narrow",Arial,sans-serif',pl=(x,w,a,b,n)=>{g.fillStyle='#efe9df';g.fillRect(x,Y,w,92);g.fillStyle='#6e2a24';g.fillRect(x+5,Y+5,w-10,82);g.fillStyle='#efe9df';g.beginPath();g.moveTo(x+15,Y+14);g.lineTo(x+43,Y+14);g.lineTo(x+43,Y+34);g.lineTo(x+29,Y+44);g.lineTo(x+15,Y+34);g.fill();g.textAlign='center';if(a){g.font='700 27px '+F;g.fillText(a,x+w/2+12,Y+38)}g.font='700 '+n+'px '+F;g.fillText(b,x+w/2,Y+(a?74:66),w-24)};
 pl(0,250,'','LA PLACETTE',36);pl(260,250,'Rue','du VERGER',34);pl(520,250,'Escalier','du CHAMPIER',32);pl(780,240,'Place','SAN-BASTIA',32);
 for(const[x,s]of[[0,'Arcade de Thoumas'],[430,'Arcade de la reine Jeanne']]){g.fillStyle='#6b4327';g.fillRect(x,Y+96,420,70);for(let i=0;i<26;i++){g.fillStyle=i%2?'rgba(40,22,10,.25)':'rgba(190,140,90,.18)';g.fillRect(x,Y+97+i*2.7,420,1.2)}g.fillStyle='#e2cfa6';g.font='italic 700 36px Georgia,serif';g.textAlign='center';g.fillText(s,x+210,Y+143,396)}};
export const maisons=()=>({});
// lanternes noires à potence : pied de mur [x, z], sens du mur vu du dehors, hauteur au-dessus du sol
const LAN=[[3251.42,-1297.89,.372,-.928,3.6],[3273.94,-1294.47,.994,.109,3.9],[3284.59,-1320.58,.998,.057,4],[3313.75,-1317.57,.009,-1,3.9],[3209.37,-1319.1,-.324,.946,3.6],[3182.95,-1327.84,-.334,.943,3.6],[3158.14,-1343.79,-.933,-.359,3.5],[3157.76,-1353.39,-.388,.922,3.4]];
// câbles torsadés tendus d'une façade à l'autre
const CAB=[[[3249.2,1456.6,-1323.2],[3252.3,1457,-1321.5],.15],[[3256.9,1455.6,-1316.3],[3251,1456.3,-1314.4],.25],[[3203.6,1446.2,-1322.3],[3207.6,1446.9,-1318.6],.2],[[3158.1,1444.3,-1344],[3160.2,1444.7,-1348.2],.2],[[3283,1449,-1304.6],[3280.2,1449.4,-1300.2],.2]];
export const vieux=(K,X)=>{const{tube,fin,ensV,lanterne}=X;if(!K.K0)K=branche(K);graine(2342);
 const rep=(a,d)=>{const o=[-d[1],d[0]],at=(u,k=0)=>[a[0]+d[0]*u+o[0]*k,a[1]+d[1]*u+o[1]*k],V=(u,y,k=0)=>{const c=at(u,k);return[c[0],y,c[1]]};return{o,D:d,at,V}},
  ens=(M,u,w,y0,y1,k,n)=>ensV(M.V(u,y0,k),M.V(u+w,y0,k),M.V(u+w,y1,k),M.V(u,y1,k),n),va=(c,e=.2)=>sc(lin(c),1-e/2+e*rn());
 // --- 2342 : pièce vitrée en avancée sur la Placette ---
 {const M=rep([3250.43,-1321.84],[.896,.444]),{b,fen}=outils(K,M),L=5.58,u0=.18,u1=L-.12,P=1.2,y0=1453.56,y1=1453.76,a=1454.62,h=1455.98,BR='#4a2f22',CR='#a69e90';
  roche(K,M,u0-.05,u1+.05,-.05,P+.05,y0,y1,CIMENT,lin('#8d877c'),.02,.012);
  for(let i=0;i<5;i++){const u=u0+.4+i*1.12;b(u,.05,.02,P-.1,y0-.05,y0,METAL,'#4c3a30');tube([M.V(u+.02,y0-.75,.02),M.V(u+.02,y0-.06,P*.72)],.013,'#3f2f28',0,5)}
  b(u0,u1-u0,P-.12,P,y1,a,CREPI,CR);for(const u of[u0,u1-.12])b(u,.12,0,P-.12,y1,a,CREPI,CR);
  b(u0,u1-u0,P-.13,P+.03,a,a+.05,BOIS,va(BR));
  const n=7,w=(u1-u0-.1)/n;fin(()=>{for(let i=0;i<n;i++)fen(u0+.05+w*i+.03,w-.06,a+.05,h-a-.05,P-.02,BR,{v:1,pb:[.68],sd:.3+.09*i})});for(let i=0;i<=n;i++)b(u0+w*i+(i===n?.04:0),.07,P-.13,P+.005,a+.05,h,BOIS,va(BR));
  // retours vitrés
  for(const[s,A]of[[0,M.at(u0,0)],[1,M.at(u1,P)]]){const N=rep(A,s?[-M.o[0],-M.o[1]]:M.o),O=outils(K,N);for(const x of[.1,P/2+.03])O.fen(x,P/2-.12,a+.05,h-a-.05,-.02,BR,{v:1,sd:.55});for(const x of[.02,P/2-.04,P-.08])O.b(x,.07,-.09,0,a+.05,h,BOIS,va(BR));O.b(0,P,-.1,.01,h,h+.32,BOIS,va(BR))}
  b(u0,u1-u0,P-.13,P+.01,h,h+.22,BOIS,va(BR));
  // petit toit de tôle et sa rive
  Q(M.V(u0-.15,h+.2,P+.28),M.V(u1+.15,h+.2,P+.28),M.V(u1+.15,h+.62,0),M.V(u0-.15,h+.62,0),METAL,lin('#7b7168'));Q(M.V(u1+.15,h+.16,P+.28),M.V(u0-.15,h+.16,P+.28),M.V(u0-.15,h+.58,0),M.V(u1+.15,h+.58,0),BOIS,lin('#4f3a2c'));b(u0-.15,u1-u0+.3,P+.25,P+.29,h+.08,h+.21,BOIS,va('#5a4030'));
  // guirlande de fleurs au coin de la ruelle
  X.pots(M,.02,.3,.12,1452.3,[.16,.2,[.34,.52,.2]]);X.pots(M,.02,.3,.12,1453,[.16,.2,[1.6,.42,.7]])}
 // --- mur de soutien de la rue des Plattes, terrasse et sa porte ---
 const LM=[[3241.5,-1330],[3243.2,-1329.2],[3244.7,-1328.5],[3246,-1327.6],[3247.3,-1327.2],[3248.3,-1327],[3249.3,-1326.1],[3250.3,-1324.9],[3251.85,-1324.35]],S=[0];for(let i=1;i<LM.length;i++)S.push(S[i-1]+Math.hypot(LM[i][0]-LM[i-1][0],LM[i][1]-LM[i-1][1]));
 const LT=S.at(-1),ou=(s,k)=>{let i=1;while(i<S.length-1&&s>S[i])i++;const t=(s-S[i-1])/(S[i]-S[i-1]),nm=j=>{const a=LM[Math.max(0,j-1)],b=LM[Math.min(LM.length-1,j+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]);return[-(b[1]-a[1])/l,(b[0]-a[0])/l]},p=nm(i-1),q=nm(i);return[LM[i-1][0]+(LM[i][0]-LM[i-1][0])*t+(p[0]+(q[0]-p[0])*t)*k,LM[i-1][1]+(LM[i][1]-LM[i-1][1])*t+(p[1]+(q[1]-p[1])*t)*k]},
  W={o:[0,1],D:[1,0],at:(u,k=0)=>ou(u,k),V:(u,y,k=0)=>{const c=ou(u,k);return[c[0],y,c[1]]}},ip=(P,v)=>{if(v<=P[0][0])return P[0][1];for(let i=1;i<P.length;i++)if(v<=P[i][0])return P[i-1][1]+(P[i][1]-P[i-1][1])*(v-P[i-1][0])/(P[i][0]-P[i-1][0]);return P.at(-1)[1]};
 {const top=s=>ip([[0,1453.35],[S[1],1453.75],[S[2],1454.1],[S[3],1454.4],[S[4],1454.55],[LT,1454.62]],s),dp=S[7]-.72,D={u:dp,w:.9,y:1451.62,h:1.86,d:.16,c:'#9a9080',fond:'#171310'},ni={u:dp+.75,w:.32,y:1453.72,h:.42,d:.15,c:'#8b8375',fond:'#2a2622'};
  peau(W,{u0:0,u1:LT,y0:1451,top,ho:[D,ni],s:70,ret:'#8f877a',dr:.3,dessin:(P)=>{P.bo(0,1450.5,LT,5,'#958d80');P.use(0,LT,1451,1454.7,'#aca496','#6f675b',1.5);P.grain([[0,1450],[LT,1450],[LT,1456],[0,1456]],1);for(let s=0;s<LT;s+=.22)P.coul(s,top(s),.12+rn()*.2,.5+rn()*1.3,rn()<.5?'#5f584d':'#b8b1a3',.22);for(let s=0;s<LT;s+=.3)P.tache(s,top(s)-.06,.2,.08+rn()*.1,'#59603f',.4);
   P.chute([[S[5]+.2,1451.4],[S[5]+.9,1451.4],[S[5]+.8,1452.1],[S[5]+.3,1452.2]],'#8c8376',.08)}});
  // couvertine, porte, linteau
  const c=lin('#8d867a');for(let s=0;s<LT-.01;s+=.35){const e=Math.min(LT,s+.35),g=sc(c,.9+.2*rn()),A=(x,y,k)=>W.V(x,top(x)+y,k);Q(A(s,.05,.05),A(e,.05,.05),A(e,.05,-.32),A(s,.05,-.32),CIMENT,g);Q(A(s,-.03,.05),A(e,-.03,.05),A(e,.05,.05),A(s,.05,.05),CIMENT,g);Q(A(e,-.6,-.32),A(s,-.6,-.32),A(s,.05,-.32),A(e,.05,-.32),CIMENT,sc(g,.9));
   for(let j=0;j<5;j++){const k0=-.3-j*.32,k1=k0-.32,h=s=>top(s)-.02,z=sc(lin('#8f887c'),.88+.2*rn());Q(W.V(s,h(s),k0),W.V(e,h(e),k0),W.V(e,h(e),k1),W.V(s,h(s),k1),PIERRE,z)}}
  const A=W.at(dp,0),B=W.at(dp+.9,0),l=Math.hypot(B[0]-A[0],B[1]-A[1]),N=rep(A,[(B[0]-A[0])/l,(B[1]-A[1])/l]),O=outils(K,N);O.ais(.02,l-.04,D.y,D.h,-.1,'#3a2c22',.16);O.b(.04,l-.08,-.1,-.075,D.y+.4,D.y+.5,BOIS,va('#33261d'));O.b(.04,l-.08,-.1,-.075,D.y+1.4,D.y+1.5,BOIS,va('#33261d'));roche(K,N,-.22,l+.2,-.1,.07,D.y+D.h,D.y+D.h+.17,PIERRE,lin('#a19684'),.03,.02);roche(K,N,-.05,l+.05,-.12,.12,D.y-.14,D.y,PIERRE,lin('#948a7a'),.02,.015);
  // garde-corps : large lisse de bois sur barreaux clairs
  fin(()=>{const ra=(s0,s1,mc)=>{const A=(s,y,k=-.14)=>W.V(s,top(s)+y,k);for(let s=s0;s<s1-.01;s+=.5){const e=Math.min(s1,s+.5),g=va(mc);Q(A(s,.98,-.05),A(e,.98,-.05),A(e,.98,-.23),A(s,.98,-.23),BOIS,g);Q(A(s,.9,-.05),A(e,.9,-.05),A(e,.98,-.05),A(s,.98,-.05),BOIS,sc(g,.85));Q(A(e,.9,-.23),A(s,.9,-.23),A(s,.98,-.23),A(e,.98,-.23),BOIS,sc(g,.85));Q(A(s,.9,-.23),A(e,.9,-.23),A(e,.9,-.05),A(s,.9,-.05),BOIS,sc(g,.6));tube([A(s,.16),A(e,.16)],.014,'#77604f',0,5)}for(let s=s0+.06;s<s1;s+=.13)tube([A(s,.04),A(s,.9)],Math.round((s-s0)/.13)%9?.009:.02,Math.round((s-s0)/.13)%9?'#b9b1a4':'#5b4436',0,4)};ra(.3,S[4]-.1,'#5a3f30');ra(S[5]+.35,LT-.05,'#54382a');
   // main courante basse le long de la ruelle
   tube([...Array(12)].map((_,i)=>{const s=.3+(S[4]-.3)*i/11;return W.V(s,ip([[0,1453.95],[S[4],1453.25]],s),.09)}),.022,'#6a5144',0,6)});
  X.choc(W,LM.map((_,i)=>[S[i],-.1]),1450.5,1455.6);X.choc(W,LM.map((_,i)=>[S[i],-1.75]),1453,1455.6)}
 // --- passage couvert : une pièce portée par des poutres, de la maison 2337 au 2344 ---
 {const M=rep([3248.55,-1324.79],[.348,-.938]),U=3.95,E=2.1,Y=1457,AR=[[0,1453.95],[.12,1454.35],[.42,1454.78],[.85,1455.05],[1.3,1454.98],[1.75,1454.66],[2.12,1454.35],[2.13,1454.3],[U,1454.3]],y=u=>ip(AR,u),us=[...new Set([...AR.map(a=>a[0]),.27,.6,1.05,1.5,2.7,3.3])].sort((a,b)=>a-b),c=lin('#a0968a'),to=u=>Y-.08*u/U;
  for(let i=1;i<us.length;i++){const a=us[i-1],e=us[i];if(e-a<.02)continue;Q(M.V(a,y(a)),M.V(e,y(e)),M.V(e,to(e)),M.V(a,to(a)),CREPI,c);Q(M.V(e,y(e),-E),M.V(a,y(a),-E),M.V(a,to(a),-E),M.V(e,to(e),-E),CREPI,sc(c,.95));
   if(a<2.12)for(let k=0;k<E-.01;k+=.3){const g=va('#4a3a2e',.35);Q(M.V(a,y(a),-k),M.V(a,y(a),-k-.305),M.V(e,y(e),-k-.305),M.V(e,y(e),-k),BOIS,g)}
   // habillage de bois de l'arc
   if(a<2.12)for(const[k0,k1]of[[-.02,.05],[-E-.05,-E+.02]]){const g=va('#5c4634'),h=.11;Q(M.V(a,y(a)-.02,k1),M.V(e,y(e)-.02,k1),M.V(e,y(e)+h,k1),M.V(a,y(a)+h,k1),BOIS,g);Q(M.V(e,y(e)-.02,k0),M.V(a,y(a)-.02,k0),M.V(a,y(a)+h,k0),M.V(e,y(e)+h,k0),BOIS,g);Q(M.V(a,y(a)-.02,k0),M.V(e,y(e)-.02,k0),M.V(e,y(e)-.02,k1),M.V(a,y(a)-.02,k1),BOIS,sc(g,.7))}}
  const{b}=outils(K,M);for(const k of[-.5,-1.15,-1.75]){b(.02,2.1,k-.09,k+.09,1454.86,1455.06,BOIS,va('#3a2c22'))}b(1.9,.5,-E+.1,-.1,1454.2,1454.36,BOIS,va('#4a382a'));
  // couverture de tôle, posée au ras des deux murs
  const t=(u,k,d=0)=>M.V(u,to(u)+.12+d+(k+E/2)*.0,k);Q(t(-.1,.28),t(U,.28),t(U,-E-.28),t(-.1,-E-.28),METAL,lin('#6d5c50'));Q(t(U,.28,-.05),t(-.1,.28,-.05),t(-.1,-E-.28,-.05),t(U,-E-.28,-.05),BOIS,lin('#4a382c'));for(const k of[.25,-E-.29])b(-.1,U+.1,k,k+.04,Y-.02,Y+.13,BOIS,va('#5a4434'));
  tube([M.V(.25,1456.3,.03),M.V(1.4,1456.25,.03),M.V(2.6,1456.4,.03),M.V(U-.1,1456.5,.03)],.012,'#1f1d1b',0,4)}
 // --- 2362 : galerie de bois au-dessus de la rue du Verger ---
 {const M=rep([3205.46,-1322.97],[.422,-.906]),{b,vitre}=outils(K,M),L=4.29,BO='#7a5030',y0=1446.02,y1=1447.72;b(-.12,L+.12,.0,.34,y0-.1,y0,BOIS,va(BO));b(-.12,L+.12,.0,.32,y1,y1+.12,BOIS,va(BO));
  const n=6,w=L/n;for(let i=0;i<=n;i++)b(Math.min(L-.1,i*w-.05),.1,.02,.32,y0,y1,BOIS,va(BO));for(let i=0;i<n;i++){const u=i*w+.05,z=w-.1;if(i===1||i===3){vitre(u,z,y0+.5,y1-y0-.55,.2,.3+i*.1);b(u,z,.16,.24,y0+.45,y0+.52,BOIS,va(BO));b(u,z,.12,.2,y0,y0+.45,BOIS,va('#a58c68'))}else b(u,z,.12,.2,y0,y1,BOIS,va('#b09a78'))}
  for(let i=0;i<4;i++){const u=.4+i*1.15;tube([M.V(u,y0-.65,.02),M.V(u,y0-.1,.28)],.035,'#5f3f28',0,5)}
  // tôle ondulée
  const N=26;for(let i=0;i<N;i++){const a=-.3+(L+.4)*i/N,e=-.3+(L+.4)*(i+1)/N,h=j=>j%2?.03:0;Q(M.V(a,y1+.12+h(i),.62),M.V(e,y1+.12+h(i+1),.62),M.V(e,y1+.42+h(i+1),-.35),M.V(a,y1+.42+h(i),-.35),METAL,lin('#8a8078'))}
  ens(M,.35,.62,1444.62,1444.85,.05,['vver']);X.pots(M,1.2,1.6,.12,1444.4,[.3,.35,[.34,.52,.2]]);X.pots(M,.1,.6,.12,1445.1,[.3,.35,[.42,.58,.24]])}
 // --- plaques émaillées et enseignes de bois ---
 {const P=rep([3255.95,-1318.9],[.326,-.945]);
  const T=rep([3260.68,-1327.16],[-.326,.945]);ens(T,8.05,.6,1453.42,1453.64,.05,['vpla']);
  const C=rep([3277.67,-1315.17],[.231,.973]);ens(C,1.2,.62,1450.6,1450.83,.05,['vcha']);
  const B=rep([3149.2,-1357.75],[.961,.276]);ens(B,.28,.6,1443.95,1444.18,.06,['vsan'])}
 for(const[x,z,ux,uz,y,n]of[[3258.1,-1318.22,.945,.326,1453.75,'vtho'],[3196.3,-1326.02,.908,.42,1443.05,'vrei']]){const v=[-uz,ux],w=.55,p=(s,h,k)=>[x+v[0]*s+ux*k,h,z+v[1]*s+uz*k];for(const s of[-1,1]){const A=p(-w*s,y,.012*s),D=p(w*s,y,.012*s);ensV(A,D,[D[0],y+.19,D[2]],[A[0],y+.19,A[2]],[n])}for(const s of[-.4,.4])tube([p(s,y+.19,0),p(s,y+.42,0)],.006,'#2a2623',0,4)}
 PAS_.v=.45;
 // --- place San-Bastia : mur, terrasse et marches, terrasse haute au garde-corps violet, perron du 302, banc de rondins ---
 {const M=rep([3149.2,-1357.75],[.961,.276]),{b}=outils(K,M),top=u=>u<3.3?1444.32:1444.32-(u-3.3)*.36,PI_=lin('#9d9482'),RO='#6b4a3a';
  for(const[u,e]of[[0,3.41],[3.4,4.26],[4.25,5.11],[5.1,6]]){const t=u<3.2?top(0):top((u+e)/2);roche(K,M,u?u-.15:0,e,-.34,.01,1441.3,t,CIMENT,PI_,.03,.03,PI_);roche(K,M,u-.01,e+.01,-.38,.05,t,t+.07,CIMENT,sc(lin('#a59c8b'),.9+.2*rn()),.02,.012)}
  // marches de la terrasse vers la rue du Four
  for(let i=0;i<6;i++){const y=1444.2-.16*(i+1),u=3.3+i*.44;roche(K,M,u,u+.47,-1.65,-.36,1442.6,y+.08,CIMENT,sc(lin('#a39c90'),.92+.16*rn()),.02,.01)}
  fin(()=>{const g=(u0,u1,k)=>{const h=u=>top(u)+.07;tube([M.V(u0,h(u0)+.92,k),M.V(u1,h(u1)+.92,k)],.02,RO,0,6);tube([M.V(u0,h(u0)+.1,k),M.V(u1,h(u1)+.1,k)],.012,RO,0,4);const n=Math.round((u1-u0)/.13);for(let i=0;i<=n;i++){const u=u0+(u1-u0)*i/n;tube([M.V(u,h(u),k),M.V(u,h(u)+.92,k)],i%8?.008:.018,RO,0,4)}};g(.1,3.25,-.17);g(3.25,5.85,-.17);
   tube([M.V(3.6,1443.35,.09),M.V(5.9,1443.0,.09)],.022,'#6a5144',0,6);tube([M.V(5.95,1442.9,.02),M.V(5.95,1444.05,.02)],.03,'#2f2b29',0,6);
   // panneau du sentier
   b(1.72,.46,.0,.05,1443.02,1443.85,METAL,'#c9bda4');b(1.74,.16,.05,.056,1443.06,1443.5,METAL,'#7a2420')});
  // bordure des dalles
  for(let k=.1;k<2.7;k+=.65){const p=M.at(5.95,k+.33),y=K.hAt(...p);roche(K,M,5.82,6.02,k,k+.66,y-.3,y+.1,CIMENT,sc(lin('#a9a294'),.92+.14*rn()),.03,.012)}
  // banc de rondins à dossier, contre le mur
  {const g=K.hAt(...M.at(1.6,.75)),C='#8d7440',L=(u0,u1,k,y,r)=>tube([M.V(u0,y,k),M.V(u1,y,k)],r,C,1,9);for(const k of[.6,.74,.88])L(.75,2.65,k,g+.44,.075);for(const h of[.72,.86])L(.75,2.65,.36,g+h,.065);for(const u of[1.05,2.35]){tube([M.V(u,g+.1,.2),M.V(u,g+.1,1.15)],.085,C,1,8);tube([M.V(u,g+.08,.62),M.V(u,g+.4,.62)],.08,C,1,8);tube([M.V(u,g+.3,.5),M.V(u,g+.95,.3)],.05,C,1,7)}}
  X.choc(M,[[0,-.15],[5.95,-.15]],1441.5,1445.3)}
 {const M=rep([3152.5,-1357.95],[.986,.165]),{b}=outils(K,M),P_=lin('#948a78'),VI='#8a4f82',T=1446.32;
  roche(K,M,0,3.2,-.4,.015,1442.9,T,CIMENT,P_,.04,.035,P_);for(const[u0,u1]of[[0,.4],[2.8,3.2]])roche(K,M,u0,u1,-2.56,-.2,1442.9,T,CIMENT,P_,.04,.035,P_);
  b(0,3.2,-2.56,.0,T,T+.08,CIMENT,'#a39b8d');
  fin(()=>{const g=(a,q)=>{const n=Math.round(Math.hypot(q[0]-a[0],q[1]-a[1])/.12),p=(f,y)=>M.V(a[0]+(q[0]-a[0])*f,T+.08+y,a[1]+(q[1]-a[1])*f);tube([p(0,.95),p(1,.95)],.022,VI,0,6);tube([p(0,.12),p(1,.12)],.012,VI,0,4);for(let i=0;i<=n;i++)tube([p(i/n,0),p(i/n,.95)],i%9?.009:.02,VI,0,4)};g([.08,-.08],[3.12,-.08]);g([.08,-.08],[.08,-2.4]);g([3.12,-.08],[3.12,-2.4])});
  X.pots(M,.5,.9,-.3,T+.1,[.35,.3,[1.5,.4,.55]]);X.choc(M,[[0,-2.5],[0,0],[3.2,0],[3.2,-2.5]],1442.5,1447.3)}
 {const M=rep([3157.76,-1353.39],[-.388,.922]),{b}=outils(K,M),c=lin('#a79f90'),T=1443.2;roche(K,M,.7,3,0,1.15,1441.6,T,CIMENT,lin('#988f7e'),.04,.03,lin('#988f7e'));roche(K,M,.68,3.02,0,1.18,T-.08,T+.01,CIMENT,c,.02,.01);
  // deux marches côté rue du Four
  for(let i=0;i<2;i++)roche(K,M,.7-.36*(i+1),.72-.36*i,0,1.15,1442,T-.15*(i+1),CIMENT,c,.02,.012);
  fin(()=>{const g=(a,q)=>{const n=Math.round(Math.hypot(q[0]-a[0],q[1]-a[1])/.12),p=(f,y)=>M.V(a[0]+(q[0]-a[0])*f,T+y,a[1]+(q[1]-a[1])*f);for(let i=0;i<=n;i++)tube([p(i/n,0),p(i/n,.85)],i%7?.009:.018,'#8a6a3c',0,4);tube([p(0,.85),p(1,.85)],.02,'#8a6a3c',0,5)};g([1.9,1.08],[2.94,1.08]);g([2.94,1.08],[2.94,.05]);b(1.85,1.14,.86,1.16,T+.85,T+.93,BOIS,va('#9a6a3e'))});
  for(const u of[2.75,3.75]){const p=M.at(u+.45,1.75),g=K.hAt(...p);for(let j=0;j<3;j++)b(u,.9,1.5,2,g+.03+j*.14,g+.16+j*.14,BOIS,va('#7d5a42'));X.pots(M,u+.05,.8,1.75,g+.42,[.42,.24,[.6,.85,.42]])}
  X.choc(M,[[.7,1.15],[3,1.15],[3,0]],1441.5,1444.1);X.choc(M,[[2.75,2],[4.65,2]],1441.5,1442.8)}
 // --- 283 : perron de six marches et son portillon ---
 {const M=rep([3241.57,-1302.47],[.906,.423]),{b}=outils(K,M),c=lin('#9c958a'),T=1442.8;for(let i=0;i<6;i++)roche(K,M,.5,1.92,.02+i*.27,.31+i*.27,1440.6,T-.17*i,CIMENT,sc(c,.9+.18*rn()),.025,.015);
  fin(()=>{tube([M.V(1.9,T+.9,.05),M.V(1.9,T-.85+.85,1.6)],.018,'#6b6660',0,5);for(let i=0;i<7;i++){const k=.1+i*.25;tube([M.V(1.9,T-k*.6,k),M.V(1.9,T+.88-k*.56,k)],.01,'#6b6660',0,4)}for(let i=0;i<6;i++)b(.55+i*.21,.13,.12,.15,T+.02,T+.98,BOIS,va('#8a6440'));b(.55,1.2,.09,.12,T+.25,T+.34,BOIS,va('#7a5636'));b(.55,1.2,.09,.12,T+.7,T+.79,BOIS,va('#7a5636'))})}
 PAS_.v=.09;
 // --- 281 : avancée de planches sur la ruelle, portée par des jambes de force ---
 {const M=rep([3249,-1298.86],[.928,.372]),{b,ais}=outils(K,M),L=2.62,P=1.28,Y=1444.62,S='#4c3527';
  for(let i=0;i<11;i++)b(i*L/11,L/11-.006,.02,P,Y,Y+.05,BOIS,va('#b98350'));for(const u of[.04,1.24,L-.16])b(u,.12,.0,P+.06,Y-.13,Y,BOIS,va(S));b(0,L,P-.1,P,Y-.1,Y,BOIS,va(S));
  ais(0,L,Y-.05,1.2,P+.03,'#8d4f35',.13);for(const s of[0,L-.03])for(let i=0;i<8;i++)b(s,.03,.02+i*.157,.17+i*.157,Y-.05,Y+1.15,BOIS,va('#8d4f35'));b(-.03,L+.06,P-.03,P+.07,Y+1.15,Y+1.21,BOIS,va('#6d3f2b'));
  for(const u of[.0,L-.1])b(u,.1,P-.1,P,Y+1.2,Y+2.25,BOIS,va(S));b(-.1,L+.2,P-.1,P+.02,Y+2.25,Y+2.37,BOIS,va(S));
  const N=20;for(let i=0;i<N;i++){const a=-.2+(L+.4)*i/N,e=-.2+(L+.4)*(i+1)/N,h=j=>j%2?.03:0;Q(M.V(a,Y+2.38+h(i),P+.3),M.V(e,Y+2.38+h(i+1),P+.3),M.V(e,Y+2.75+h(i+1),0),M.V(a,Y+2.75+h(i),0),METAL,lin('#8d857c'));Q(M.V(e,Y+2.36+h(i+1),P+.3),M.V(a,Y+2.36+h(i),P+.3),M.V(a,Y+2.73+h(i),0),M.V(e,Y+2.73+h(i+1),0),METAL,lin('#6d655c'))}}
 // --- câbles torsadés posés sur les façades, jardinières, bancs ---
 const F=(x,z,a,b)=>rep([x,z],[a,b]),lon=(M,u0,u1,h)=>{const n=Math.max(2,Math.round((u1-u0)/.8)),y=K.hAt(...M.at((u0+u1)/2,.6))+h;tube([...Array(n*2+1)].map((_,i)=>{const t=i/n/2;return M.V(u0+(u1-u0)*t,y-(i%2?.05:0),.035)}),.012,'#1f1e1c',0,4)};
 for(const[M,a,b,h]of[[F(3256.88,-1316.24,.961,.276),.2,8,4.2],[F(3246.09,-1313.82,.908,.419),.2,8.8,4],[F(3273.94,-1294.47,.994,.109),.3,9.4,3.6],[F(3274.83,-1302.5,-.109,.994),.3,7.8,4],[F(3277.67,-1315.17,.231,.973),.4,11,4.4],[F(3249,-1298.86,.928,.372),.1,2.5,3.9],[F(3182.95,-1327.84,-.334,.943),.3,8.8,4.6]])lon(M,a,b,h);
 X.pots(F(3249,-1298.86,.928,.372),.5,1.3,.12,1444.75,[.3,.35,[.34,.52,.2]]);
 for(const[x,z,a,b]of[[3296.4,-1319.9,.99,.05]]){const g=K.hAt(x,z);tube([[x-a*.95,g+.42,z-b*.95],[x+a*.95,g+.42,z+b*.95]],.17,'#7d6146',1,10);for(const s of[-.6,.6])tube([[x+a*s,g-.1,z+b*s],[x+a*s,g+.3,z+b*s]],.13,'#6a5039',0,8)}
 // banc et pots devant le 2334 (vus en 2015, place le long du mur approchée)
 {const M=F(3256.55,-1314.02,-.909,-.418),y=(u,k)=>K.hAt(...M.at(u,k))+.45,p=(u,k,h=0)=>M.V(u,y(u,.45)+h,k);for(const k of[.32,.47,.62])tube([p(5.1,k),p(6.7,k)],.055,'#7a5a3e',1,7);for(const h of[.24,.4])tube([p(5.1,.2,h),p(6.7,.2,h)],.05,'#7a5a3e',1,7);for(const u of[5.25,6.55]){tube([p(u,.3,-.55),p(u,.3,0)],.05,'#5f4631',0,6);tube([p(u,.62,-.55),p(u,.62,0)],.05,'#5f4631',0,6);tube([p(u,.26,-.1),p(u,.17,.45)],.04,'#5f4631',0,6)}
  for(const u of[2.09,3.65,6.95]){const g=y(u,.4)-.45;tube([M.V(u,g-.05,.4),M.V(u,g+.32,.4)],.17,'#a5583a',1,12);X.pots(M,u-.12,.24,.4,g+.32,[.34,.3,u>4&&u<5?[1.5,.4,.55]:[.36,.55,.2]])}}
 // --- lanternes à leur vraie place, câbles ---
 for(const[x,z,ux,uz,h]of LAN){const o=[-uz,ux],px=x+ux*.12,pz=z+uz*.12;lanterne?.(px,K.hAt(x+o[0]*.8,z+o[1]*.8)+h,pz,[-ux,-uz])}
 for(const[a,q,f]of CAB)tube([...Array(9)].map((_,i)=>{const t=i/8;return[a[0]+(q[0]-a[0])*t,a[1]+(q[1]-a[1])*t-4*f*t*(1-t),a[2]+(q[2]-a[2])*t]}),.014,'#1c1b1a',0,4);
};
