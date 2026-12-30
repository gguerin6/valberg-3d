// Valberg, secteur R : tour et longue barre à murs de refend obliques face au Dôme (1056, 2022), immeuble d'angle à cadre de bois (1660).
// D'après les photos de rue de 2026, regard seulement ; toits et contours au laser. Façade arrière de la tour et de la barre : à peine vue de loin, même dessin que la rue.
// Repère commun B : u du nord vers le sud le long de la rue, k vers la rue, y altitude.
import{outil}from'./immeuble.js';const CREPI_=outil.CREPI,{outils,Q,lin,sc,CIMENT,BOIS,METAL,graine,rn}=outil;
const ME=4,SN=5,PT=9;
export const R={vr_golf:[0,0,250,40],vr_sentier:[254,0,250,40],vr_ecole:[508,0,250,40],vr_beuil:[762,0,250,40],vr_white:[0,42,300,40],vr_lux:[304,42,330,40],vr_val:[638,42,130,60],vr_esf:[772,42,130,60],vr_acc:[0,84,240,74],vr_inter:[244,84,330,56],vr_loc:[638,104,200,30],vr_chr:[842,104,170,30],vr_adonis:[904,42,118,60]};
export const H=160;
export const dessine=(g,Y)=>{g.save();g.clearRect(0,Y,1024,H);g.textBaseline='middle';g.textAlign='center';const f=(n,c)=>{const[x,y,w,h]=R[n];g.fillStyle=c;g.fillRect(x,Y+y,w,h);return[x+w/2,Y+y+h/2,w,h]},t=(s,x,y,p,c,w)=>{g.font=p;g.fillStyle=c;g.fillText(s,x,y,w)};
 let a=f('vr_golf','#2b2a2c');g.textAlign='right';t('Valberg',a[0]-4,a[1],'400 25px Georgia,serif','#8d6f7c');g.textAlign='left';t('Golf Club',a[0]+4,a[1],'400 25px Georgia,serif','#c9c6c8');g.fillStyle='#c9c6c8';g.fillRect(a[0]-1,a[1]-13,2,26);g.textAlign='right';
 a=f('vr_sentier','#2b2a2c');t('Sentier',a[0]-18,a[1],'400 25px Georgia,serif','#8d6f7c');g.textAlign='left';t('Planétaire',a[0]-12,a[1],'400 25px Georgia,serif','#c9c6c8');g.textAlign='center';
 a=f('vr_ecole','#5a1630');t('ÉCOLE DU SKI FRANÇAIS',...a.slice(0,2),'700 19px Arial,sans-serif','#e6dfe2',235);a=f('vr_beuil','#5a1630');t('VALBERG - BEUIL',...a.slice(0,2),'italic 700 23px Arial,sans-serif','#cfc3ca',220);
 a=f('vr_white','#1d1c1d');t('WHITE & CLEAN VALBERG',a[0]+16,a[1],'400 19px Georgia,serif','#c9b98a',250);t('⚜',22,a[1],'400 26px Georgia,serif','#c9a03c');
 a=f('vr_lux','#1d1c1d');g.textAlign='left';t('LUXURY PROPERTY',312,a[1],'400 17px Arial,sans-serif','#a08c60',165);g.textAlign='right';t('VALBERG - NICE - MONACO',628,a[1],'400 10px Arial,sans-serif','#d8d6d2');g.textAlign='center';
 a=f('vr_val','#dfe3e6');t('Valberg',a[0],a[1]+6,'400 30px Georgia,serif','#6c6f74',120);g.strokeStyle='#6c6f74';g.lineWidth=2;g.beginPath();g.moveTo(a[0]-14,a[1]-12);g.lineTo(a[0]-3,a[1]-24);g.lineTo(a[0]+4,a[1]-16);g.lineTo(a[0]+13,a[1]-22);g.stroke();
 a=f('vr_esf','#e4e4e2');t('ESF',a[0]+18,a[1],'italic 900 38px "Arial Black",Arial,sans-serif','#c01f3a',84);g.fillStyle='#27458f';g.beginPath();g.arc(a[0]-42,a[1],15,0,7);g.fill();g.fillStyle='#c01f3a';g.beginPath();g.arc(a[0]-42,a[1],8,0,7);g.fill();
 a=f('vr_acc','#e6e8ea');t('ACCUEIL & VENTE',a[0],a[1]-16,'800 23px Arial,sans-serif','#27336b',225);t('BUREAU ESF',a[0],a[1]+17,'800 23px Arial,sans-serif','#b0263a',200);
 a=f('vr_inter','#d9dbe0');g.textAlign='left';g.font='italic 900 41px "Arial Black",Arial,sans-serif';g.fillStyle='#c4202f';g.fillText('INTER',292,a[1]+2,135);g.fillStyle='#24367f';g.fillText('SPORT',429,a[1]+2,138);g.beginPath();g.arc(258,a[1]-10,6,0,7);g.fillStyle='#c4202f';g.fill();g.strokeStyle='#24367f';g.lineWidth=7;g.beginPath();g.moveTo(256,a[1]+14);g.quadraticCurveTo(272,a[1]+10,284,a[1]-8);g.stroke();g.textAlign='center';
 a=f('vr_loc','#1f2d62');t('LOCATION - RENT',...a.slice(0,2),'400 20px Arial,sans-serif','#c8cbd8',185);a=f('vr_chr','#1f2d62');t('LE CHRISTIANA',...a.slice(0,2),'700 17px Arial,sans-serif','#c8cbd8',160);
 a=f('vr_adonis','#d6d4cf');t('ADONIS VALBERG',a[0],a[1]-2,'600 14px Georgia,serif','#7a4030',112);t('RÉSIDENCE DU GRAND HÔTEL',a[0],a[1]+13,'400 8px Georgia,serif','#4a4644',112);g.restore()};
export const maisons=(K,X,m)=>{const{neige,pas,fin,tube}=X,HX=K.hex,quad=K.quad;
 const repere=(a,d)=>{const o=[-d[1],d[0]],n=[-d[0],-d[1]],at=(u,k=0)=>[a[0]+d[0]*u+o[0]*k,a[1]+d[1]*u+o[1]*k],V=(u,y,k=0)=>{const c=at(u,k);return[c[0],y,c[1]]};
  return{L:0,o,D:d,at,V,b:(u,w,k0,k1,y0,y1,l,c,g0,g1)=>K[Math.min(w,k1-k0,y1-y0)<.3?'box':'box0'](at(u+w,k0),n,o,w,k1-k0,g0??y0,g1??y1,l,typeof c==='string'?HX(c):c,y0,y1)}};
 const ens=(M,u,w,y0,y1,k,n)=>X.ensV(M.V(u,y0,k),M.V(u+w,y0,k),M.V(u+w,y1,k),M.V(u,y1,k),[n]);
 const EN='#e3d4c7',VO='#b5743a',OC='#b27c2e',BA='#5b2a25',GR='#a5643c',BR='#7c4d31',ZI='#a3a7a9',FA='#474c52',NO='#35302c';
 const O0=[-1662.06,-1566],D0=[-.1211,.9926],P=(u,k)=>[O0[0]+D0[0]*u+D0[1]*-k,O0[1]+D0[1]*u+D0[0]*k];
 const W=repere(O0,D0),E=repere(P(0,0),[-D0[0],-D0[1]]);// E : vue de dos, u compté vers le nord, k = −k de W
 const yT=(M,u,k)=>K.yR(...M.at(u,k)),sol=(M,u,k)=>K.hAt(...M.at(u,k));
 const face=(M,u,w,y0,y1,k,l,c)=>quad(M.V(u,y0,k),M.V(u+w,y0,k),M.V(u+w,y1,k),M.V(u,y1,k),l,HX(c));
 const sous=(M,u,w,k0,k1,y,c)=>Q(M.V(u,y,k0),M.V(u+w,y,k0),M.V(u+w,y,k1),M.V(u,y,k1),BOIS,lin(c));
 // bardage vertical dont le haut suit la pente du toit
 const bard=(M,a,b,y0,y1,k,c,p=.3)=>{const n=Math.max(1,Math.round((b-a)/p)),f=typeof y1==='function'?y1:()=>y1,g=typeof y0==='function'?y0:()=>y0;for(let i=0;i<n;i++){const u=a+(b-a)*i/n,v=a+(b-a)*(i+1)/n,q=[g(u),g(v),f(v),f(u)];if(q[2]-q[1]<.02&&q[3]-q[0]<.02)continue;q[2]=Math.max(q[2],q[1]);q[3]=Math.max(q[3],q[0]);Q(M.V(u,q[0],k),M.V(v,q[1],k),M.V(v,q[2],k),M.V(u,q[3],k),BOIS,sc(lin(c),.86+.28*rn()))}};
 // baie : cadre sombre, vitrage ; o.r : part du store baissé
 const baie=(O,u,w,y,h,c,o={})=>{const k=o.k??.02,t=o.t??.06;O.b(u,w,k-.02,k,y,y+h,METAL,o.fond??'#1f2426');if(o.plein)face(O.M,u+t,w-2*t,y+t,y+h-t,k+.012,PT,o.plein);else O.vitre(u+t,w-2*t,y+t,h-2*t,k+.012,o.sd??.3);O.b(u,t,k,k+.05,y,y+h,METAL,c);O.b(u+w-t,t,k,k+.05,y,y+h,METAL,c);O.b(u+t,w-2*t,k,k+.05,y+h-t,y+h,METAL,c);O.b(u+t,w-2*t,k,k+.05,y,y+t,METAL,c);for(let i=1;i<(o.n??1);i++)O.b(u+w*i/o.n-t/2,t,k,k+.05,y+t,y+h-t,METAL,c);if(o.r){const z=(h-2*t)*o.r;for(let v=0;v<z-.02;v+=.2)O.b(u+t,w-2*t,k+.012,k+.035,y+h-t-Math.min(v+.19,z),y+h-t-v,METAL,O.va(o.cr??'#574438',.12))}};
 const outs=M=>{const O=outils(K,M);O.M=M;return O};
 // voile de refend : bord vertical au-dessus de yf, bas en biais jusqu'au nu du mur en yb
 const refend=(M,u,e,kw,k1,yb,yf,top,c=EN)=>{const k=HX(c),V=M.V,t=v=>typeof top==='function'?top(v):top;
  for(const[v,s]of[[u,1],[u+e,-1]]){const p=[V(v,yb,kw),V(v,yf,k1),V(v,t(v),k1),V(v,t(v),kw)];if(s<0)p.reverse();quad(...p,0,k)}
  quad(V(u,yf,k1),V(u+e,yf,k1),V(u+e,t(u+e),k1),V(u,t(u),k1),0,k);quad(V(u,yb,kw),V(u+e,yb,kw),V(u+e,yf,k1),V(u,yf,k1),0,sc(k,.7))};
 // garde-corps : lames verticales de bois, traverse haute et basse
 const barreaux=(M,O,a,b,k,y,h=1.18,p=.19,c=BA)=>{const e=sc(lin(c),.75+.6*rn());O.b(a,b-a,k-.07,k-.02,y+h-.16,y+h-.08,BOIS,e);O.b(a,b-a,k-.07,k-.02,y+.12,y+.2,BOIS,e);fin(()=>{const n=Math.round((b-a)/p),w=.075;for(let i=0;i<n;i++){const u=a+(b-a)*(i+.5)/n-w/2,q=sc(e,.8+.4*rn()),V=M.V,y0=y-.12,y1=y+h;Q(V(u,y0,k+.03),V(u+w,y0,k+.03),V(u+w,y1,k+.03),V(u,y1,k+.03),BOIS,q);Q(V(u,y0,k-.03),V(u,y0,k+.03),V(u,y1,k+.03),V(u,y1,k-.03),BOIS,sc(q,.7));Q(V(u+w,y0,k+.03),V(u+w,y0,k-.03),V(u+w,y1,k-.03),V(u+w,y1,k+.03),BOIS,sc(q,.7))}})};
 const volet=(O,u,w,y,h,k,ouv)=>{O.b(u-.07,w+.14,k-.02,k+.07,y-.07,y,CIMENT,'#d8ccb4');if(ouv){O.b(u,w,k-.02,k+.004,y,y+h,METAL,'#23262a');O.vitre(u+.05,w-.1,y+.05,h-.1,k+.012,.3+.6*rn());O.b(u+w/2-.03,.06,k,k+.03,y,y+h,BOIS,'#3a2c24');O.volet(ouv>0?u+w+.03:u-w-.03,w,y,h,k+.05,VO,{p:.16,bar:0,pent:-1})}else O.volet(u,w,y+.01,h-.02,k+.05,rn()<.7?VO:'#a0652f',{p:.16,bar:0,pent:-1})};
 // travée : u0-u1 entre refends, voiles intermédiaires, dalles à barreaux, logis derrière, pignon de bois sous le toit
 const travee=(M,O,q)=>{const{u:U,kw,k1,ys,yb,yf,top,e=.22}=q,dk=.2;
  U.forEach((u,i)=>refend(M,i?i===U.length-1?u-e:u-e/2:u,e,kw,k1,yb,yf,v=>top(v)-.02));
  for(let i=0;i<U.length-1;i++){const a=U[i]+(i?e/2:e),b=U[i+1]-(i===U.length-2?e:e/2),w=b-a;
   if(q.f1){const[y,h]=q.f1;O.b(a,w,kw,kw+.1,y-.09,y,CIMENT,'#d8ccb4');baie(O,a+.12,w-.24,y,h,NO,{k:kw+.02,n:2,sd:.3+.6*rn(),r:rn()<.7?.98:.55})}
   ys.forEach((y,j)=>{O.b(a,w,kw,k1-.06,y,y+dk,CIMENT,'#cbb994');sous(M,a,w,kw,k1-.06,y-.004,OC);barreaux(M,O,a,b,k1-.03,y+dk,1.05);neige(M,a+.05,w-.1,k1-.6,k1-.1,y+dk,.05);
    const z=ys[j+1]??Math.min(top(a),top(b))-.35,h=Math.min(2.15,z-y-dk-.12);if(h>1.2){const l=Math.min(w-.5,2.7),x=a+(w-l)*(.2+.6*rn());baie(O,x,l,y+dk+.02,h,NO,{k:kw+.02,n:2,sd:.25+.7*rn(),r:rn()<.35?.4+.5*rn():0});if(rn()<.16)O.b(a+.1,w-.2,k1-.5,k1-.05,z-.42,z-.16,CIMENT,'#d9d8d2')}});
   if(q.pig!=null){const c=v=>Math.max(q.pig,top(v)-1.5);bard(M,a,b,c,v=>top(v)-.02,k1-.12,GR);const n=Math.max(1,Math.round(w/1.2));for(let j=0;j<n;j++){const x=a+w*j/n,z=a+w*(j+1)/n;Q(M.V(x,c(x),kw),M.V(z,c(z),kw),M.V(z,c(z),k1-.12),M.V(x,c(x),k1-.12),BOIS,lin(OC))}}}};
 // avancée de toit au-dessus d'une travée : tôle, rive sombre, sous-face ocre ; suit les pans du toit
 const toit=(M,a,b,k0,k1,f,plis=[])=>{const T=[a,...plis.filter(v=>v>a+.05&&v<b-.05),b];for(let i=1;i<T.length;i++){const u=T[i-1],v=T[i],d=.02,y=f(u+d)-0,z=f(v-d),V=M.V,p=[V(u,y,k1),V(v,z,k1),V(v,z,k0),V(u,y,k0)],up=(q,h)=>q.map(c=>[c[0],c[1]+h,c[2]]);quad(...p,ME,HX(ZI));quad(...up(p,.06),SN,[.86,.89,.93]);Q(V(u,y-.2,k0),V(v,z-.2,k0),V(v,z-.2,k1),V(u,y-.2,k1),BOIS,lin(OC));quad(V(u,y-.24,k1),V(v,z-.24,k1),V(v,z+.02,k1),V(u,y+.02,k1),ME,HX(FA))}
  for(const[u,s]of[[a,1],[b,-1]]){const y=f(u+s*.02),p=[M.V(u,y-.24,k0),M.V(u,y-.24,k1),M.V(u,y+.02,k1),M.V(u,y+.02,k0)];if(s<0)p.reverse();quad(...p,ME,HX(FA))}};
 // colonne de bois d'escalier : panneaux, bandes en creux vitrées
 const colonne=(M,O,a,b,k,y0,ys,top,c)=>{let y=y0;for(const z of ys){bard(M,a,b,y,z,k+.1,c);O.b(a,b-a,k,k+.09,z-.04,z,BOIS,sc(lin(c),.7));for(const[u,s]of[[a,1],[b,-1]]){const p=[M.V(u,y,k),M.V(u,y,k+.1),M.V(u,z,k+.1),M.V(u,z,k)];if(s<0)p.reverse();Q(...p,BOIS,sc(lin(c),.7))}face(M,a,b-a,z,z+.45,k+.015,PT,'#4a2c1e');O.vitre(a+(b-a)*.32,(b-a)*.42,z+.03,.38,k+.03,.6);y=z+.45}bard(M,a,b,y,top,k+.1,c)};
 const N=[...Array(9)].map((_,i)=>i);
 return{
 vr_tour(){graine(1056);const O=outs(W),k=.93,F=81.3;
  // travées saillantes B et C, montées jusqu'à la dalle de couverture
  for(const U of[[-18.65,-14.65],[-9.65,-6]]){travee(W,O,{u:U,kw:k,k1:2.6,ys:N.slice(0,7).map(i=>81.45+1600+2.7*i),yb:1678.6,yf:1681.45,top:()=>1700.36,f1:[1679.75,1.5]});toit(W,U[0]-.1,U[1]+.1,k-.02,2.95,()=>1700.58)}
  toit(W,-14.55,-9.75,k-.02,1.65,()=>1700.72);
  // loggias A et D : barreaux au nu du mur, plafonds ocre
  for(const[a,b,n]of[[-22.25,-18.9,7],[-5.85,-2.1,8]]){for(let i=0;i<n;i++){const y=1681.65+2.7*i-(a>-10?.15:0);barreaux(W,O,a,b,k+.02,y,1.05);sous(W,a,b-a,-.55,k-.01,y+2.44,OC)}O.b(a,b-a,k-.06,k-.02,1680.55,1680.62,METAL,'#2e2624');O.b(a,b-a,k-.06,k-.02,1680.15,1680.2,METAL,'#2e2624')}
  for(const[i,a]of[[4,-22.2],[5,-22.2],[2,-22.2]])O.b(a,3.2,k-.25,k+.35,1683.75+2.7*i,1683.95+2.7*i,CIMENT,'#dcdad2');
  // hauts de bois sous le toit ; moitié sud : pignon au-dessus des couvertures
  bard(W,-22.5,-18.65,1700.05,u=>yT(W,u,.8)-.12,k+.04,GR);bard(W,-10.75,-6,1700.75,u=>yT(W,u,.8)-.12,k+.04,GR);bard(W,-6,-1.95,1703.1,u=>yT(W,u,.8)-.12,k+.04,GR);for(let i=0;i<8;i++)O.b(-4.9+i*.3,.13,k+.04,k+.07,1703.9,1704.9,BOIS,'#4a2e24');
  // mur plat : une colonne de volets, deux ouvertures de plus au premier
  N.slice(0,8).forEach(i=>volet(O,-12.05,.8,1679.9+2.7*i,1.55,k,i===5||i===6?1:0));volet(O,-13.95,.75,1679.9,1.6,k);
  // rez-de-chaussée : grande vitrine sombre, deux baies hautes, porche à marches
  {const q=k-1.04;baie(O,-22.22,3.34,1675.1,3.18,'#5a4334',{k:q,n:4,sd:.45,t:.08});O.b(-22.22,3.34,q,q+.07,1677.42,1677.52,METAL,'#5a4334');for(const u of[-21.38,-20.55])O.b(u-.05,.1,q,q+.08,1675.1,1677.45,METAL,'#5a4334');for(const u of[-20.68,-20.46])O.b(u,.03,q+.08,q+.13,1675.95,1676.4,METAL,'#c4c4be');O.b(-22.25,3.4,q-.06,k+.28,1674.9,1675.08,CIMENT,'#8f8c86');pas(W,-22.25,3.4,q-.06,k+.28,1675.08);sous(W,-22.25,3.4,q-.06,k,1678.34,'#cfc6b2')}baie(O,-5.35,2.6,1675.1,2.35,NO,{k:-2.0,n:3,sd:.45});for(const u of[-14.35,-11.85]){baie(O,u,2.1,1675.4,3.1,NO,{k:k+.02,n:2,sd:.02,t:.07});O.b(u,2.1,k,k+.08,1677.75,1677.83,METAL,NO)}
  O.b(-15.6,1,k,k+.03,1675.5,1676,METAL,'#8d8f8c');O.b(-9.1,1,k,k+.03,1675.6,1676.05,METAL,'#8d8f8c');
  {const y=sol(W,-4,1.6);for(let i=0;i<2;i++){const h=1675.05-(i+1)*.12;if(h>y+.04){O.b(-5.9,3.8,k+i*.32,k+(i+1)*.32,y-.3,h,CIMENT,'#8f8a82');pas(W,-5.9,3.8,k+i*.32,k+(i+1)*.32,h)}}}
  // face nord : deux bandes de bois à petites fenêtres, haut de bois en paliers
  {const A=repere(P(-22.5,-20),[-D0[1],-D0[0]].map((v,i)=>i?-.1211:-.9926)),Z=outs(A),y=u=>yT(A,u,-.12)-.12,B=[[5.95,9.4,9],[11.1,14.4,8]];
   for(const[a,b,n]of B){for(let i=0;i<n;i++){const s=1679.8+2.7*i;bard(A,a,b,i?s-1.72:1678.2,s,.05,BR);Z.b(a-.06,b-a+.12,0,.1,s-.06,s,BOIS,'#5c3826');bard(A,a,b,s,s+.98,.03,'#5a3527',.55);const v=rn();if(v<.45){Z.vitre(a+.3+v,.95,s+.08,.82,.045,.5+v);if(v<.2)Z.vitre(b-.75,.6,s+.08,.82,.045,.4)}}}
   bard(A,.1,5.95,1702.2,y,.05,GR);bard(A,5.95,9.4,1702.4,y,.05,GR);bard(A,9.4,11.1,1699.8,y,.05,GR);bard(A,11.1,14.4,1699.68,y,.05,GR);bard(A,14.4,20.85,u=>1699.7-.05*(u-14.4),y,.05,GR)}
  // pignon sud, au-dessus du toit de la barre
  {const A=repere(P(-1.9,.93),[.9926,.1211]),y=u=>yT(A,u,-.12)-.12;bard(A,.1,20.8,1700.6,y,.05,GR)}
  // arrière : même dessin que la rue
  {const A=outs(E),k=20;for(const U of[[5.7,9.4],[14.4,18.5]]){travee(E,A,{u:U,kw:k,k1:21.6,ys:N.slice(2,7).map(i=>1681.45+2.7*i),yb:1684.7,yf:1684.8,top:()=>1700.36});toit(E,U[0]-.1,U[1]+.1,k-.05,21.95,()=>1700.58)}
   bard(E,11,22.4,1700.75,u=>yT(E,u,19.8)-.12,k+.04,GR);for(const u of[3.3,11.6])N.slice(2,8).forEach(i=>volet(A,u,.8,1679.9+2.7*i,1.55,k))}},
 vr_barre(){graine(2022);const O=outs(W),YS=[1680.15,1682.85,1685.55],PL=[4.2,8.97,15.4,22,28,34.26,40.9,50.6],tp=(M,k)=>u=>yT(M,u,k)-.2;
  // rue : U = refends, kw = nu du mur
  const T=[[[.8,4.46,8.05],1],[[16,19.8],0],[[24.7,28.85,33],0],[[36.5,40.8],0],[[46.65,49.95,53.1],-.65]];
  for(const[U,kw]of T){const k1=kw+1.65,f=u=>yT(W,u,kw-.1);travee(W,O,{u:U,kw,k1,ys:YS,yb:1677.75,yf:1680.15,top:u=>f(u)-.2,pig:1688.25,f1:[1678.8,1.28]});toit(W,U[0]-.15,U.at(-1)+.15,kw+.25,k1+.35,f,PL)}
  const F=[1678.6,1681.3,1684,1686.7],col=(u,w,k,o)=>F.forEach((y,i)=>{if(y+1.75<yT(W,u+w/2,k-.1))volet(O,u,w,y+(k>.5?.3:0),i?1.5:1.55,k,o===i?1:0)});
  col(-.5,.75,1);col(8.75,.8,1,3);col(10.9,.8,0);col(20.4,.8,0);col(23,.8,0,1);col(33.05,.65,0);col(34.95,.75,0);col(41.65,.75,-.65);col(53.2,.01,-9);
  bard(W,9.75,11.55,1688.7,u=>tp(W,-.1)(u),.03,GR);bard(W,13.85,15.9,1688.7,u=>tp(W,-.1)(u),.03,GR);bard(W,41.0,43.6,1688.7,u=>tp(W,-.8)(u),-.62,GR);
  // colonnes de bois des escaliers
  for(const[a,b,k,c,y]of[[11.65,13.8,0,'#b5723c',1675.85],[43.7,46.5,-.65,'#b5723c',1675.75]]){colonne(W,O,a,b,k,y,[1678.05,1680.75,1683.45,1686.15],tp(W,k-.1),c);for(let i=0;i<6;i++)O.b(a+1.35+i*.1,.04,k+.1,k+.13,1687.2,1687.95,BOIS,'#3a2318');O.b(a+.25,.5,k,k+.03,y-.55,y-.12,METAL,'#c9c2b2')}
  // rez-de-chaussée : vitrines ; blanc = vitrage occulté par un film blanc
  const BL='#d9dee1',vi=(u,w,y0,y1,k,o,n,x=0,h=0)=>{baie(O,u,w,y0,y1-y0,NO,{k:k+.02,t:.06,...o});if(n)ens(W,u+.08,w-.16,y1-.45,y1-.06,k+.08,n);if(x)ens(W,u+w/2-.5*x,x,y0+.75,y0+.75+x*.46,k+.045,h||'vr_val')};
  vi(-1.4,2.1,1674.98,1677.7,1,{plein:BL,n:2},0,.8);vi(1.2,3,1674.98,1677.7,1,{plein:BL,n:2},0,.95);vi(4.6,3.15,1674.98,1677.75,1,{n:2,sd:.02},'vr_golf');vi(8,1.5,1674.95,1677.7,1,{n:2,plein:'#3f5f86'},'vr_sentier');
  vi(16.35,3.1,1674.95,1677.55,0,{plein:'#b9c6d2',n:2},'vr_ecole');vi(19.75,2.1,1674.7,1677.5,0,{n:2,plein:'#dcdedd'},'vr_beuil');vi(22.1,2.2,1674.6,1677.45,0,{n:2,sd:.02},'vr_white');vi(24.45,3.4,1674.6,1677.45,0,{n:3,sd:.03},'vr_lux');vi(28.3,3.4,1674.55,1677.45,0,{n:3,plein:BL},0,.9);vi(32.05,1.95,1674.5,1677.45,0,{n:2,plein:BL},0,.75);
  for(const[u,w,k,a,b,n]of[[4.6,3.15,1,1675.04,1677.28,'sa_golf'],[8,1.5,1,1675.01,1677.23,'sa_sent'],[16.35,3.1,0,1675.01,1677.08,'sa_ski'],[22.1,2.2,0,1674.66,1676.98,'sa_wc'],[24.45,3.4,0,1674.66,1676.98,'sa_lux']])ens(W,u+.07,w-.14,a,b,k+.045,n);
  // enseigne en drapeau de l'école de ski
  {const A=repere(W.at(16.92,.1),[-D0[1],-.1211].map((v,i)=>i?-.1211:-.9926)),B=repere(W.at(17.02,1.15),[.9926,.1211]);O.b(16.93,.08,.05,1.18,1677.62,1678.42,METAL,'#d4d6d8');ens(A,.02,1.03,1677.65,1678.39,.012,'vr_acc');ens(B,.0,1.03,1677.65,1678.39,.012,'vr_acc')}
  // passage vers la place : pilier, marches ; hall d'entrée
  {const n=(a,w,k,y,p)=>{const g=Math.min(sol(W,a,k+.7),sol(W,a+w,k+.7));for(let i=0;i<p;i++){const h=y-(i+1)*.15;if(h<g+.05)break;O.b(a,w,k+i*.32,k+(i+1)*.32,g-.3,h,CIMENT,'#8f8a82');pas(W,a,w,k+i*.32,k+(i+1)*.32,h);neige(W,a+.03,w-.06,k+i*.32+.03,k+(i+1)*.32-.03,h,.03)}};n(9.75,1.75,0,1675.05,2)}
  {const b0=1673.98,g=1674.95,t=1677.46;for(let i=0;i<4;i++){const h=b0+(g-b0)*(i+1)/5;O.b(36.72,3.66,-.32*(i+1),-.32*i,b0-.1,h,CIMENT,'#8f8a82');pas(W,36.72,3.66,-.32*(i+1),-.32*i,h)}O.b(36.72,3.66,-8.95,-1.28,b0-.1,g,CIMENT,'#8a847b');pas(W,36.72,3.66,-8.95,-1.28,g);
   sous(W,36.72,3.66,-8.9,-.02,t,'#3a2a20');for(let i=0;i<9;i++)O.b(36.72,3.66,-1.1-i*.95,-.98-i*.95,t-.14,t,BOIS,'#2e2019');O.b(36.71,.04,-8.9,-1.3,g,t,CREPI_,'#2f2a26');for(const k of[-1.7,-3.7,-5.7,-7.7])O.b(36.72,.36,k-.38,k,g,t-.02,CREPI_,'#b9ab9b');O.b(40.33,.05,-8.9,-1.6,g,t,BOIS,'#3f2f26');ens(W,36.78,3.54,g,t-.02,-8.84,'sa_fond');
   quad(W.V(34.12,1674.04,0),W.V(36.3,1674.04,0),W.V(36.3,g,-4.14),W.V(34.12,g,-4.14),PT,HX('#8a847b'));sous(W,34.12,2.2,-4.1,-.02,t-.02,'#3a2a20');for(let i=0;i<7;i++)pas(W,34.12,2.2,-.6*(i+1),-.6*i,1674.04+(g-1674.04)*(i+.5)/7)}
  baie(O,9.95,1.35,1675.08,2.25,'#5a3a28',{k:-2.42,sd:.45});baie(O,34.35,1.75,1674.68,2.3,'#5a3a28',{k:-3.92,n:2,sd:.45});
  O.b(36.32,.42,-.02,.1,1674,1675.2,CIMENT,'#cfc3aa');O.b(34.1,6.3,-.02,.05,1677.5,1677.72,BOIS,'#5a3a28');
  // sud : baie basse, volet roulant, grilles techniques
  baie(O,41.05,2.55,1675.85,1.55,NO,{k:-.63,n:1,sd:.4});baie(O,46.9,2.75,1675.8,1.55,NO,{k:-.63,r:.98,cr:'#4a4542'});O.b(46.85,2.85,-.65,-.55,1675.7,1675.8,CIMENT,'#d8ccb4');
  {const y=sol(W,52,.2);O.b(51.35,1.15,-.65,-.61,y+.05,y+2.3,METAL,'#d8cfba');for(let i=0;i<11;i++)O.b(51.4,1.05,-.61,-.58,y+.75+i*.14,y+.83+i*.14,METAL,'#c4b99f');O.b(49.9,1,-.65,-.61,y+.1,y+.45,METAL,'#c4b99f')}
  // arrière : à peine vu de loin, mêmes travées, d'après le laser
  {const A=outs(E);for(const[U,kw,b]of[[[-8.3,-4.2,-.2],14.8,1675],[[-14.2,-10.1],15.95,1674.9],[[-20,-16],15.95,1674.7],[[-26.1,-22.5],15.95,1674.3],[[-38.3,-34.6,-31],15.95,1674.2],[[-50.3,-46.5,-42.8],16.65,1673.8]]){const k1=kw+1.6,f=u=>yT(E,u,kw+.1);travee(E,A,{u:U,kw,k1,ys:YS,yb:1677.75,yf:1680.15,top:u=>f(u)-.2,pig:1688.25,f1:[1678.8,1.28]});toit(E,U[0]-.15,U.at(-1)+.15,kw+.25,k1+.35,f,PL.map(v=>-v).reverse())}
   for(const[u,k]of[[-9.7,14.8],[-15.5,15.95],[-21.6,15.95],[-28.2,15.95],[-30.2,15.95],[-40.1,15.95],[-52.3,16.65]])for(const y of[1676,...F])if(y+1.75<yT(E,u,k-.2))volet(A,u,.8,y,1.45,k)}},
 vr_angle(){graine(1660);const D=1.5,SO='#d9d6cd',DO='#c79c45',ch=(M,O,L,ys,pan,po,c,cb,g0=0)=>{const top=1688.3,y0=ys[0]-.3;
   // cadre : panneaux de planches, poteaux métalliques dorés, dalles et lames
   sous(M,0,L,0,D,y0-.005,SO);O.b(0,L,0,D,y0,y0+.22,CIMENT,'#d5d2c8');O.b(g0,L-g0,D-.02,D+.05,y0-.03,y0+.12,BOIS,cb);for(const y of ys.slice(1)){O.b(0,L,0,D-.05,y-.28,y-.08,CIMENT,'#d5d2c8');O.b(g0,L-g0,D-.1,D-.02,y-.36,y-.04,BOIS,cb)}
   for(const[a,b]of pan){bard(M,a,b,y0,top,D+.05,c,.22);for(const[u,s]of[[a,1],[b,-1]]){const p=[M.V(u,y0,D-.15),M.V(u,y0,D+.05),M.V(u,top,D+.05),M.V(u,top,D-.15)];if(s<0)p.reverse();Q(...p,BOIS,lin(DO))}}for(const u of po)O.b(u-.05,.1,D-.03,D+.07,y0,top,METAL,DO);
   const J=[...pan.map(p=>[p[0],p[1]]),...po.map(u=>[u-.05,u+.05])].sort((a,b)=>a[0]-b[0]);let u=g0;for(const[a,b]of[...J,[L,L]]){if(a-u>.4){for(const y of ys){barreaux(M,O,u+.03,a-.03,D-.02,y-.05,1.0,.2,cb);const w=a-u,l=Math.min(w-.4,2.2);baie(O,u+(w-l)/2,l,y-.05,2.05,'#e4e2dc',{n:2,sd:.3+.6*rn(),r:rn()<.3?.98:0,cr:'#dad8d0'})}}u=Math.max(u,b)}
   O.b(g0,L-g0,D-.12,D+.08,1688.22,1688.42,BOIS,DO)};
  const M=m(6),O=outs(M),S=m(3),Z=outs(S);
  ch(M,O,M.L+1.5,[1680.5,1683.2,1685.9],[[2.4,3.85],[7.0,8.7],[11.0,12.75],[22.2,23.05]],[.1,15.6,18.9],'#8f6b4c','#7d5a42');
  ch(S,Z,S.L,[1677.75,1680.5,1683.2,1685.9],[[-1.5,-.6],[5.2,6.3],[8.6,9.8],[12.4,13.15]],[1.1,3.1],'#b5733f','#94623a',-1.5);
  // premier étage de la rue, bandeau en relief, rez-de-chaussée du magasin
  const BC='#eeece6';for(const[u,w,f]of[[.4,2.8,0],[4.2,2.85,1],[8.4,3.05,0],[12.75,3.3,0],[18.35,2.9,0]]){O.b(u-.05,w+.1,0,.07,1678.75,1678.83,CIMENT,BC);if(f)baie(O,u,w,1678.85,1.75,BC,{r:.99,cr:'#e2e0da'});else{baie(O,u,w,1678.85,1.75,BC,{n:4,sd:.5+.3*rn(),r:.18,cr:'#e2e0da'})}}
  O.b(0,16.1,0,.09,1677.5,1677.62,CIMENT,BC);O.b(16.1,.12,0,.09,1676.9,1677.62,CIMENT,BC);O.b(16.1,5.3,0,.09,1676.9,1677.02,CIMENT,BC);
  O.b(3.8,17.2,0,.12,1676.1,1676.72,METAL,'#1f2d62');ens(M,4.0,3.2,1676.12,1676.7,.14,'vr_inter');ens(M,16.9,3.6,1676.12,1676.7,.14,'vr_inter');ens(M,11,2.2,1676.2,1676.55,.13,'vr_loc');
  const g=u=>sol(M,u,.6);baie(O,4.55,2.15,g(5.5)+.12,1676.0-g(5.5)-.12,BC,{n:3,sd:.02});for(const y of[.55,1.1,1.65,2.2])O.b(4.6,2.05,.045,.066,g(5.5)+.12+y,g(5.5)+.16+y,METAL,BC);baie(O,8.45,2.7,g(9.8)+.55,1676-g(9.8)-.55,'#8f9192',{sd:.02});ens(M,8.52,2.56,g(9.8)+.62,1675.93,.045,'sa_vit');baie(O,12.8,1.7,g(13.6)+.1,1676-g(13.6)-.1,'#6a4630',{plein:'#54789a'});ens(M,12.87,1.56,g(13.6)+.17,1675.93,.045,'sa_aff');baie(O,16.75,2.85,g(18)+.1,1676-g(18)-.1,'#8f9192',{sd:.03});ens(M,16.82,2.71,g(18)+.17,1675.93,.045,'sa_vit');
  // côté esplanade : bandeau et enseignes, vitrines derrière les tentes, peu vues
  Z.b(-1.45,14.6,D-.08,D+.07,1676.93,1677.43,METAL,'#1f2d62');ens(S,-1.2,1.9,1677,1677.36,D+.085,'vr_loc');ens(S,3.1,2.9,1676.95,1677.41,D+.09,'vr_inter');ens(S,7.3,1.4,1677.03,1677.33,D+.085,'vr_chr');
  for(const[u,a]of[[.62,5.05],[6.2,5.05]]){sous(S,u,a,-.78,-.01,1676.5,'#45423f');for(const v of[u+.004,u+a-.034])Z.b(v,.03,-.78,-.03,1672.8,1676.5,CIMENT,'#56524d');Z.b(u,a,-.78,-.68,1675.85,1676.5,CIMENT,'#35363a');for(const[n,v]of u>1?[['sa_devc',.06],['sa_deva',1.72],['sa_devc',3.38]]:[['sa_deva',.06],['sa_devb',1.72],['sa_devc',3.38]]){baie(Z,u+v,1.6,1672.84,3,'#3a3c40',{k:-.64,n:1,sd:.02});ens(S,u+v+.06,1.48,1672.9,1675.78,-.595,n)}}
  // distributeur rouge et blanc au pied du pilier
  Z.b(.02,.58,.04,.42,1672.4,1672.98,METAL,'#a3262b');Z.b(.02,.58,.04,.42,1672.98,1673.88,METAL,'#d9d6cf');Z.b(0,.62,.02,.44,1673.88,1673.96,METAL,'#a3262b');fin(()=>{for(const y of[1673.06,1673.46])for(const v of[.07,.34])Z.b(v,.21,.42,.426,y,y+.32,METAL,y>1673.2?'#8c3a3c':'#6d5a50')});
  {const a=3.1,w=7.2,V=S.V,c=lin('#dcd9d2'),p=[V(a,1676.02,D+.35),V(a+w,1676.02,D+.35),V(a+w,1676.62,.04),V(a,1676.62,.04)];Q(...p,CREPI_,c);Q(p[1],p[0],p[3],p[2],CREPI_,sc(c,.7));Z.b(a,w,D+.33,D+.36,1675.84,1676.03,CREPI_,'#d3d0c9');for(const u of[a+.05,a+w-.08])tube([V(u,1676.3,.05),V(u,1676.03,D+.3)],.018,'#c9cbc9')}},
 vr_residence(){graine(1942);const oe=[.9917,.1286],os=[-.1286,.9917],C=(e,q)=>[-1771.5+oe[0]*e+os[0]*q,-1495.3+oe[1]*e+os[1]*q],BO='#6e4836',BB='#8a5a3a',PI_='#8f8985',ZN='#74797a',CR='#e8e0d2',DA='#cfc8ba',BL='#d6d8d8';
  const S=repere(C(0,0),oe),N_=repere(C(47.5,0),[-oe[0],-oe[1]]),OS=outs(S),ON=outs(N_);// S : u = est, k = sud ; N_ : u depuis l'angle nord-est
  // garde-corps à lisses horizontales jointives
  const lis=(O,u,w,k,y,c=BO,n=5,h=1.05)=>{for(let i=0;i<n;i++)O.b(u,w,k-.035,k,y+i*h/n+.02,y+(i+1)*h/n-.03,BOIS,O.va(c,.2))},cote=(M,u,k0,k1,y,c=BO)=>{for(let i=0;i<5;i++)for(const s of[1,-1]){const a=y+i*.21+.02,p=[M.V(u,a,k0),M.V(u,a,k1),M.V(u,a+.18,k1),M.V(u,a+.18,k0)];if(s<0)p.reverse();Q(...p,BOIS,sc(lin(c),.8))}};
  const dal=(M,O,u,w,k0,k1,y)=>{O.b(u,w,k0,k1,y-.2,y,CIMENT,DA);sous(M,u,w,k0,k1,y-.205,'#b9b4aa');pas(M,u,w,k0,k1,y);neige(M,u+.05,w-.1,k1-.6,k1-.06,y,.05)};
  const pot=(O,u,k,y0,y1)=>{for(const e of[-.13,.05])O.b(u+e,.08,k-.2,k+.08,y0,y1,BOIS,O.va(BB,.14))},gout=(M,u,k,y0,y1)=>tube([M.V(u,y1,k-.05),M.V(u,y1-.5,k+.02),M.V(u,y0,k+.02)],.055,'#7f8488');
  const toitP=(M,a,b,k0,k1,y0,y1,c=ZN)=>{const V=M.V,p=h=>[V(a,y1+h,k1),V(b,y1+h,k1),V(b,y0+h,k0),V(a,y0+h,k0)];quad(...p(0),ME,HX(c));quad(...p(.06),SN,[.86,.89,.93]);Q(...p(-.12).reverse(),BOIS,lin('#7a4e34'));face(M,a,b-a,y1-.14,y1+.02,k1,ME,'#5b5f60');for(const[u,s]of[[a,1],[b,-1]]){const q=[V(u,y0-.12,k0),V(u,y1-.12,k1),V(u,y1,k1),V(u,y0,k0)];if(s<0)q.reverse();quad(...q,PT,HX('#6a4632'))}};
  const JO='#bdb8af',y0_=v=>v;
  // arche : mur percé d'un arc surbaissé entre deux piles
  const arche=(M,a,b,y0,ys,yc,yt,k,e,l,c)=>{const n=8,V=M.V,w=b-a,f=t=>ys+(yc-ys)*Math.sqrt(Math.max(0,1-(2*t-1)**2)),q=typeof yt==='function'?yt:()=>yt;for(let i=0;i<n;i++){const t=i/n,z=(i+1)/n,u=a+w*t,v=a+w*z;quad(V(u,f(t),k),V(v,f(z),k),V(v,q(v),k),V(u,q(u),k),l,HX(c));quad(V(v,f(z),k-e),V(u,f(t),k-e),V(u,q(u),k-e),V(v,q(v),k-e),l,HX(c));quad(V(u,f(t),k-e),V(v,f(z),k-e),V(v,f(z),k),V(u,f(t),k),l,sc(HX(c),.7))}if(l===9)fin(()=>{for(let y=Math.ceil(y0_(ys)/.3)*.3,j=0;y<Math.min(q(a),q(b));y+=.3,j++){const r=(y-ys)/(yc-ys),e_=r<1?.5-.5*Math.sqrt(Math.max(0,1-r*r)):.5,S_=r<1?[[0,e_],[1-e_,1]]:[[0,1]];for(const[t,z]of S_)if(z-t>.02){face(M,a+w*t,w*(z-t),y-.009,y+.009,k+.006,9,JO);for(let u=a+(j%2?.23:.46);u<b;u+=.46)if(u>a+w*t&&u<a+w*z&&y+.3<Math.min(q(a),q(b)))face(M,u-.008,.016,y,y+.3,k+.006,9,JO)}}})};
  const pile=(M,u,w,k,e,y0,y1,l,c)=>{M.b(u,w,k-e,k,y0,y1,l,c);if(l===9)fin(()=>{for(let y=Math.ceil(y0/.3)*.3,j=0;y<y1;y+=.3,j++){face(M,u,w,y-.009,y+.009,k+.006,9,JO);face(M,u+w*(j%2?.36:.64)-.008,.016,y,Math.min(y1,y+.3),k+.006,9,JO)}});X.choc(M,[[u,k-e],[u,k],[u+w,k]],y0,y1)};
  const blanc=(M,a,b,k,y,h=1)=>{for(const v of[.08,h])tube([M.V(a,y+v,k),M.V(b,y+v,k)],.025,BL);fin(()=>{const n=Math.round((b-a)/.17);for(let i=0;i<=n;i++){const u=a+(b-a)*i/n;tube([M.V(u,y+.08,k),M.V(u,y+h,k)],.011,BL,0,4)}});X.choc(M,[[a,k],[b,k]],y,y+h)};
  // façade sud : deux étages de balcons filants sous le débord du toit, galerie basse au premier
  for(const y of[1678.6,1681.35]){dal(S,OS,19.5,27.6,12.5,13.95,y);lis(OS,19.5,27.6,13.98,y+.02);for(let i=1;i<8;i++)OS.b(19.5+i*3.4,.06,12.5,13.9,y,y+1.7,BOIS,OS.va(BB,.15))}
  for(const u of[21.2,30,36.2,42.5]){pot(OS,u,14,1678.1,yT(S,u,13.9)-.12);gout(S,u+.22,14.08,u>40?1675.4:1678.6,yT(S,u,14)-.1)}
  toitP(S,21.6,38.8,13.98,15.0,1678.62,1678.2);for(const u of[24.6,28,33.2,36.2]){OS.b(u-.07,.14,14.75,14.9,1676,1678.2,BOIS,OS.va(BB,.14));for(const s of[-1,1])tube([S.V(u,1677.45,14.82),S.V(u+s*.7,1678.12,14.82)],.055,BB)}
  dal(S,OS,19.4,28,12.5,14.2,1675.65);
  // rez-de-chaussée : arcade de pierre, terrasse et garde-corps blancs, porche
  const G=u=>sol(S,u,16.6),FY=1671.95,AR=[[19.75,.45],[22.9,.5],[25.7,.45],[29.6,.5],[33.4,.5],[38.4,.55]];OS.b(19,19.95,12.5,15.9,1670.6,FY,CIMENT,'#c9bfa8');pas(S,19,19.95,12.5,15.9,FY);
  AR.forEach(([u,w],i)=>{pile(S,u,w,15.9,.4,1670.9,1675.55,9,PI_);const n=AR[i+1];if(n){arche(S,u+w,n[0],0,1673.9,1674.5,i===3?v=>1676.35-Math.abs(v-31.75)*.42:1675.55,15.9,.4,9,PI_);if(i!==3)blanc(S,u+w,n[0],15.8,FY);else{blanc(S,u+w,30.65,15.8,FY);blanc(S,32.85,n[0],15.8,FY)}}});
  toitP(S,18.9,29.4,13.95,16.2,1676.3,1675.5);toitP(S,34.1,39.1,13.95,16.2,1676.3,1675.5);
  for(const s of[-1,1]){const a=31.75,b=31.75+s*2.5,y=1676.55,z=1675.5,V=S.V,p=h=>s>0?[V(a,y+h,16.35),V(b,z+h,16.35),V(b,z+h,14.1),V(a,y+h,14.1)]:[V(b,z+h,16.35),V(a,y+h,16.35),V(a,y+h,14.1),V(b,z+h,14.1)];quad(...p(0),ME,HX(ZN));quad(...p(.06),SN,[.86,.89,.93]);Q(...p(-.14).reverse(),BOIS,lin('#7a4028'));const q=s>0?[V(a,y-.18,16.36),V(b,z-.18,16.36),V(b,z+.02,16.36),V(a,y+.02,16.36)]:[V(b,z-.18,16.36),V(a,y-.18,16.36),V(a,y+.02,16.36),V(b,z+.02,16.36)];quad(...q,PT,HX('#6a4030'))}
  ens(S,30.6,2.3,1674.75,1675.85,15.94,'vr_adonis');for(let i=0;i<3;i++){const h=FY-(i+1)*.16;if(h>G(31.7)+.04){OS.b(30.6,2.3,15.9+i*.32,16.22+i*.32,1670.8,h,CIMENT,'#a39a88');pas(S,30.6,2.3,15.9+i*.32,16.22+i*.32,h)}}
  for(const u of[23.1,29.85,38.65])gout(S,u,15.95,1671.2,1675.5);
  // porche de pierre entre la rotonde et l'arcade : deux arcs, double porte, escalier d'acier
  {const a=18.25,b=20.2,k=17.9,h0=1676.75,h1=1676.25,P=PI_;OS.b(a,b-a,15.9,k,1670.3,FY,CIMENT,'#b9b0a0');pas(S,a,b-a,15.9,k,FY);pile(S,b-.45,.45,k,.4,1670.5,h1,9,P);arche(S,a,b-.45,0,1674.05,1674.75,v=>h0+(h1-h0)*(v-a)/(b-a),k,.4,9,P);
   const E=repere(S.at(b,k),[-os[0],-os[1]]);face(E,0,.4,1670.5,h1,.004,9,P);arche(E,.4,1.6,0,1674.05,1674.65,h1,0,.4,9,P);blanc(E,.4,1.6,-.1,FY);quad(S.V(a,h0+.12,k+.22),S.V(b+.22,h1+.04,k+.22),S.V(b+.22,h1+.04,15.8),S.V(a,h0+.12,15.8),ME,HX(ZN));quad(S.V(a,h0+.18,k+.2),S.V(b+.2,h1+.1,k+.2),S.V(b+.2,h1+.1,15.8),S.V(a,h0+.18,15.8),SN,[.86,.89,.93]);sous(S,a,b-a+.2,15.8,k+.2,h1,'#6a4634');OS.b(a,b-a+.22,k+.18,k+.22,h1-.08,h1+.05,BOIS,'#6a4634');E.b(-.22,2.3,.18,.22,h1-.1,h1+.05,PT,'#6a4634');
   OS.b(18.27,.6,16.58,16.66,FY,FY+2.1,BOIS,'#4b1d20');OS.b(18.89,.6,16.58,16.66,FY,FY+2.1,BOIS,'#4b1d20');
   for(let i=0;i<4;i++){const h=FY-(i+1)*.19;OS.b(18.55,.9,k+.02+i*.27,k+.27+i*.27,h-.04,h,METAL,'#8b8f91');pas(S,18.55,.9,k+.02+i*.27,k+.29+i*.27,h)}for(const u of[18.53,19.47]){tube([S.V(u,FY-.1,k+.02),S.V(u,FY-.9,k+1.15)],.045,'#7d8183');tube([S.V(u,FY+.95,k+.02),S.V(u,FY+.1,k+1.15)],.022,'#8b8f91');for(const[t,q]of[[.02,1],[.55,.6],[1.12,.15]])tube([S.V(u,FY-.1-.8*t/1.15,k+t),S.V(u,FY+.95-.85*t/1.15,k+t)],.02,'#8b8f91')}}
  // travées blanches des commerces, à droite
  for(const[u,w]of[[41.7,.55],[46.4,.6]])pile(S,u,w,14.1,.45,1670.9,1674.6,0,CR);arche(S,38.95,41.7,0,1673.7,1674.2,1674.6,14.1,.45,0,CR);arche(S,42.25,46.4,0,1673.6,1674.2,1674.6,14.1,.45,0,CR);OS.b(38.95,8.05,12.5,14.1,1674.6,1674.8,CIMENT,DA);lis(OS,38.95,8.05,14.13,1674.65,BO,5,1.0);
  OS.b(39.3,7.2,12.5,12.58,1673.75,1674.3,METAL,'#1f2d62');ens(S,43.2,2.4,1673.8,1674.25,12.6,'vr_inter');for(const[u,w]of[[39.7,1.7],[42.2,1.6],[44.6,1.9]]){const y=sol(S,u,13)+.1;if(y<1673)baie(OS,u,w,y,1673.7-y,NO,{k:12.52,sd:.02,n:2})}
  // pignon sud : deux balcons, trois poteaux
  for(const[y,h]of[[1678.6,0],[1681.35,1]]){dal(S,OS,7.6,10.1,16.6,17.95,y);lis(OS,7.6,10.1,17.98,y+.02,'#7d6048');cote(S,7.62,16.6,17.95,y,'#7d6048');cote(S,17.68,16.6,17.95,y,'#7d6048')}for(const u of[7.8,12.8,17.5])pot(OS,u,18,1678.4,yT(S,u,17.9)-.15);
  for(const y of[1672.9,1675.75]){OS.b(8.4,1.7,16.6,17.6,y-.15,y,CIMENT,DA);lis(OS,8.4,1.7,17.62,y,BB);cote(S,8.42,16.6,17.6,y,BB);cote(S,10.08,16.6,17.6,y,BB)}
  // rotonde : neuf pans à pilastres, deux rangs de fenêtres, toit de bardeaux en éventail
  {const RT='#b8ab9a',ce=13.9,cs=19.4,r=4.35,n=9,p=(i,q)=>{const a=Math.PI*(1-i/n);return[ce+Math.cos(a)*q,cs+Math.sin(a)*q]},Y=v=>(e,y)=>[C(...e)[0],y,C(...e)[1]],PV=Y(),ap=[13.9,17],F=[];for(let i=0;i<n;i++)F.push([p(i,r),p(i+1,r)]);F.unshift([[ce-r,16.65],p(0,r)]);F.push([p(n,r),[ce+r,16.65]]);const y0=1670;
   F.forEach(([a,b],i)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),A0=C(...a),B0=C(...b),d=[(B0[0]-A0[0])/l,(B0[1]-A0[1])/l],M=repere(A0,d),O=outs(M),R=i&&i<F.length-1;const g=Math.min(sol(M,0,.3),sol(M,l,.3))-.4;face(M,0,l,g,1678.1,0,0,RT);
    O.b(-.02,l+.04,0,.12,g,1672.7,CIMENT,RT);O.b(-.02,l+.04,.0,.16,1672.7,1672.8,CIMENT,'#aea18f');for(const u of[0,l-.24])O.b(u,.24,0,.16,1672.8,1678,CIMENT,RT);O.b(.24,l-.48,0,.13,1675.05,1675.95,CIMENT,'#bfb2a1');O.b(.24,l-.48,0,.13,1677.7,1678,CIMENT,'#bfb2a1');
    if(R)for(const[y,h]of[[1672.95,2],[1676.1,1.5]]){const w=l-.62;O.b(.31,w,0,.03,y,y+h,BOIS,'#7a4428');O.vitre(.39,w-.16,y+.08,h-.16,.045,.35+.4*rn());for(const t of y<1674?[.35]:[.25,.8])tube([M.V(.22,y+t,.1),M.V(l-.22,y+t,.1)],.018,BL)}
    X.choc(M,[[0,.12],[l,.12]],y0,1678)});
   const E_=[[ce-r-.45,16.6],...[...Array(n+1)].map((_,i)=>p(i,r+.45)),[ce+r+.45,16.6]];for(let i=1;i<E_.length;i++){const a=E_[i-1],b=E_[i],m=(q,t)=>[ap[0]+(q[0]-ap[0])*t,ap[1]+(q[1]-ap[1])*t],y=t=>1680.3-2.35*t,W4=(t0,t1,h)=>[PV(m(a,t1),y(t1)+h),PV(m(b,t1),y(t1)+h),PV(m(b,t0),y(t0)+h),PV(m(a,t0),y(t0)+h)];for(let j=0;j<5;j++)Q(...W4(Math.max(.02,j/5),(j+1)/5,.05*(1-0)),BOIS,sc(lin('#8a8780'),.8+.35*rn()));quad(...W4(.02,1,.12),SN,[.86,.89,.93]);quad(PV(a,y(1)-.18),PV(b,y(1)-.18),PV(b,y(1)+.05),PV(a,y(1)+.05),PT,HX('#4f4a45'));Q(PV(m(a,.8),y(1)-.18),PV(m(b,.8),y(1)-.18),PV(b,y(1)-.18),PV(a,y(1)-.18),BOIS,lin('#6b5a4c'))}}
  // façade nord : avancée bardée, deux étages de balcons à jambes de force
  {const V=N_.V,a=22.55,b=34.6,k=-.3,y1=u=>yT(N_,u,-.35)-.1,n=28;for(let i=0;i<n;i++){const y=1672+i*.5,z=Math.min(y+.5,y1(a));if(z-y<.05)break;Q(V(a,y,k),V(b,y,k),V(b,z,k),V(a,z,k),BOIS,sc(lin('#80503f'),.82+.3*rn()))}
   for(const[u,s]of[[a,1],[b,-1]]){const p=[V(u,1672,-1.3),V(u,1672,k),V(u,y1(u),k),V(u,y1(u),-1.3)];if(s<0)p.reverse();Q(...p,BOIS,lin('#6b4133'))}sous(N_,a,b-a,-1.3,k,1672,'#6b4a38');face(N_,a,b-a,1668,1672,k-.05,0,CR);for(const[u,s]of[[a,1],[b,-1]]){const p=[V(u,1668,-1.3),V(u,1668,k-.05),V(u,1672,k-.05),V(u,1672,-1.3)];if(s<0)p.reverse();quad(...p,0,HX(CR))}
   const f=(u,y,w,h,c)=>{ON.b(u-.05,w+.1,k-.02,k+.03,y-.05,y+h+.05,BOIS,'#96572e');c?ON.volet(u,w,y,h,k+.06,'#a05a2c',{p:.15,bar:0}):ON.vitre(u+.05,w-.1,y+.05,h-.1,k+.045,.3+.6*rn())};for(const y of[1673.9,1676.6,1679.3,1682.0])for(const u of[24.3,27.6,30.7,32.9])f(u+(y>1679?-.4:0),y,.95,1.25);for(const u of[26.7,29.6,31.8])f(u,1670.2,.95,1.25,1);ON.b(24.9,1,k-.05,k,1669.2,1671.4,METAL,'#d8d8d4');gout(N_,22.4,k+.05,1669.4,y1(a));gout(N_,34.75,k+.05,1668.7,y1(b));
   // embrasures profondes de 40 cm : volet de planches brun orangé ou fenêtre de bois au fond, appui gris en saillie
   for(const[u,w,y,h,c]of[[.7,1.25,1670.65,1.48,0],[6.4,1.1,1670.65,1.48,1],[8.15,1.3,1670.65,1.48,1],[12.4,1.3,1670.65,1.48,1],[14.25,1.2,1670.65,1.48,1],[18.05,1.25,1670.65,1.48,2],[20.9,1.25,1670.65,1.48,1],[.9,1.3,1674.3,1.24,0],[6.5,1.4,1674.3,1.24,0],[8.2,1.3,1674.3,1.24,0],[12.3,1,1674.3,1.24,0],[17,1.4,1674.3,1.24,0],[19.4,1.5,1674.3,1.24,0]]){const q=-1.66;ON.b(u,w,q-.01,q+.02,y,y+h,BOIS,'#96572e');ON.vitre(u+.09,w-.18,y+.09,h-.18,q+.03,.3+.5*rn());ON.b(u+w/2-.035,.07,q+.02,q+.06,y,y+h,BOIS,'#96572e');if(c)ON.volet(u+.02,c===2?w*.62:w-.04,y+.02,h-.04,q+.1,'#a8602c',{p:.15,bar:0,pent:-1});ON.b(u-.06,w+.12,-1.32,-1.2,y-.07,y,CIMENT,'#aaa59b')}
   for(const y of[1675.85,1678.6]){dal(N_,ON,.4,22.1,-1.3,-.1,y);lis(ON,.4,22.1,-.07,y+.02,'#6a4238')}for(let i=0;i<7;i++){const u=.7+i*3.6;tube([V(u,1675.05,-1.28),V(u,1675.65,-.25)],.07,BB)}ON.b(.4,22.1,-1.31,-1.2,1675.5,1675.64,BOIS,'#6a4a38');for(const u of[11.75,18.5])pot(ON,u,-.05,1675.4,yT(N_,u,-.2)-.1)}
  // aile basse : balcons de bout, vus de profil
  {const M=repere(C(0,0),os),O=outs(M);for(const y of[1672.95,1675.7,1678.45]){dal(M,O,.8,10,-1.4,-.15,y);lis(O,.8,10,-.12,y+.02,BB)}for(const u of[1,5.8,10.6])pot(O,u,-.1,1670,yT(M,u,-.2)-.1)}}
 }};
