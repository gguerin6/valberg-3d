// Beuil, place des Combattants en AFN et boulevard du Colonel Marcel Pourchier : dctail propre à ces maisons, mesuré sur Street View
// (nov. 2024 et visite de juin 2024 ; regard seulement) et au laser. Appelé par chalet.js pour les maisons qui portent mb=.
// m(i) : repère du côté i ; u depuis la gauche vu de dehors, y altitude, k avancée vers la rue.
import{POTS,PARA,CHAI,ETEQ}from'./feuillus.js';import{branche,peaux,COTES,outil,QUI}from'./immeuble.js';import{faces}from'./facades3.js';import{boulevard,dessine,RB,HB}from'./boulevard.js';import{ginette,dessineG,RG}from'./bd_ginette.js';import{escapade,dessineH,RH}from'./bd_escapade.js';import{murs17}from'./bd_murs.js';import{sud17}from'./bd_sud.js';import*as be_haut from'./be_haut.js';import*as be_comte from'./be_comte.js';import*as be_bas from'./be_bas.js';import*as be_castel from'./be_castel.js';import*as be_nice from'./be_nice.js';import*as be_entree from'./be_entree.js';import*as be_ruelles from'./be_ruelles.js';import{abords}from'./be_abords.js';import*as b2_e from'./b2_e.js';import*as b2_c from'./b2_c.js';import*as b2_b from'./b2_b.js';import*as b2_g from'./b2_g.js';import*as b2_d from'./b2_d.js';import*as b2_h from'./b2_h.js';import*as b2_a from'./b2_a.js';import*as b2_i from'./b2_i.js';import*as va_a from'./va_a.js';import*as va_b from'./va_b.js';import*as va_c from'./va_c.js';import*as va_d from'./va_d.js';import*as va_e from'./va_e.js';import*as va_f from'./va_f.js';import*as va_g from'./va_g.js';import*as va_j from'./va_j.js';import*as va_l from'./va_l.js';import*as va_p from'./va_p.js';import*as va_i from'./va_i.js';import*as va_n from'./va_n.js';import*as va_o from'./va_o.js';import*as va_q from'./va_q.js';import*as va_k from'./va_k.js';import*as va_h from'./va_h.js';import*as va_m from'./va_m.js';import*as va_t from'./va_t.js';import*as va_w from'./va_w.js';import*as va_u from'./va_u.js';import*as va_r from'./va_r.js';import*as va_s from'./va_s.js';import*as va_x from'./va_x.js';import*as va_y from'./va_y.js';import*as va_v from'./va_v.js';import*as va_z from'./va_z.js';import*as va_xd from'./va_xd.js';import*as va_xc from'./va_xc.js';import*as va_xa from'./va_xa.js';import*as va_xb from'./va_xb.js';import*as va_xe from'./va_xe.js';import*as va_ya from'./va_ya.js';import*as va_yd from'./va_yd.js';import*as va_yc from'./va_yc.js';import*as va_yb from'./va_yb.js';import*as va_ue from'./va_ue.js';import*as va_uf from'./va_uf.js';import*as va_ud from'./va_ud.js';import*as va_ua from'./va_ua.js';import*as va_ub from'./va_ub.js';import*as va_uh from'./va_uh.js';import*as va_uc from'./va_uc.js';import*as va_ug from'./va_ug.js';import*as va_wd from'./va_wd.js';import*as va_wa from'./va_wa.js';import*as va_wb from'./va_wb.js';import*as va_wc from'./va_wc.js';import{sect}from'./va_s_d.js';import*as va_sa from'./va_sa.js';import*as va_sb from'./va_sb.js';import*as va_sc from'./va_sc.js';import*as va_sd from'./va_sd.js';import*as va_se from'./va_se.js';import*as va_sf from'./va_sf.js';import*as va_sg from'./va_sg.js';import*as va_sh from'./va_sh.js';import*as va_si from'./va_si.js';import*as va_sj from'./va_sj.js';import*as va_sk from'./va_sk.js';import*as va_sl from'./va_sl.js';const BE=[be_haut,be_comte,be_bas,be_castel,be_nice,be_entree,be_ruelles,b2_e,b2_c,b2_b,b2_g,b2_d,b2_h,b2_a,b2_i,va_a,va_b,va_c,va_d,va_e,va_f,va_g,va_j,va_l,va_p,va_i,va_n,va_o,va_q,va_k,va_h,va_m,va_t,va_w,va_u,va_r,va_s,va_x,va_y,va_v,va_z,va_wd,va_xd,va_xc,va_xa,va_xb,va_xe,va_ya,va_yd,va_yc,va_yb,va_ue,va_uf,va_ud,va_ua,va_ub,va_uh,va_uc,va_ug,va_wa,va_wb,va_wc,va_sa,va_sb,va_sc,va_sd,va_se,va_sf,va_sg,va_sh,va_si,va_sj,va_sk,va_sl];import*as T from'three';
export const CHOCS=[]; // murs et clôtures hors maisons [ax,az,bx,bz,bas,haut], repris par murs.js
export const PAS=[]; // marches praticables, reprises par rues.js
const PL=0,ST=1,HP=2,ME=4,SN=5,SH=6,PT=9,SOM=[.13,.125,.12];
const NOIR='#24211f',ZINC='#8d8f8e',BOIS='#5a2a20',CIM='#8f8a82',BRUN='#4a2c20';
// une planche pour toutes les enseignes : relevées telles quelles
let PLA=null;const SG=[];
const R_={pin:[0,0,1024,150],pin2:[0,150,768,120],cad:[768,150,256,60],sou:[768,210,256,60],proxi:[0,270,512,320],kodak:[512,270,150,320],afn:[662,270,362,200],fl:[0,590,1024,434],hot:[0,1024,1024,150],bar:[0,1180,512,76],mot:[520,1180,340,150],prx:[0,1266,256,256],bou:[264,1266,250,190],reg:[520,1340,500,66],pos:[520,1414,250,110],ho2:[776,1414,244,110],plq:[264,1462,250,64],wc:[870,1190,150,46],cha:[0,1536,800,1300]},Y0=2848,Y1=Y0+HB,Y2=Y1+260,YB=BE.reduce((l,b)=>[...l,l.at(-1)+b.H],[Y2+180]),PH=YB.at(-1);for(const[B,Y]of[[RB,Y0],[RG,Y1],[RH,Y2],...BE.map((b,i)=>[b.R,YB[i]])])for(const n in B){const[x,y,w,h]=B[n];R_[n]=[x,y+Y,w,h]}
// façade peinte de la chapelle des Pénitents Blancs, redessinée d'après photo : 100 points par mètre, de 1460 à 1473 m ; CHA : hauteur du mur à gauche, au faîte, à droite
let CHA=null;
const peint=g=>{const X=u=>u*100,Y=y=>1536+(1473-y)*100,L=CHA.L,bo=(u,y,w,h,k)=>{g.fillStyle=k;g.fillRect(X(u),Y(y+h),w*100,h*100)},ci=(u,y,r,k,ry=r)=>{g.fillStyle=k;g.beginPath();g.ellipse(X(u),Y(y),r*100,ry*100,0,0,7);g.fill()},cin=(u,y,w,h,k,e=1)=>{g.fillStyle=k;g.beginPath();g.moveTo(X(u),Y(y));g.lineTo(X(u),Y(y+h));g.ellipse(X(u+w/2),Y(y+h),w*50,w*50*e,0,Math.PI,2*Math.PI);g.lineTo(X(u+w),Y(y));g.fill()};let q=9;const r=()=>(q=q*16807%2147483647)/2147483647;
 g.save();g.clearRect(0,1536,800,1300);g.beginPath();g.moveTo(X(0),Y(1460));for(const[u,y]of CHA.h)g.lineTo(X(u),Y(y));g.lineTo(X(L),Y(1460));g.closePath();g.clip();
 bo(0,1460,L,13,'#ddd2bb');bo(0,1463.2,L,3.85,'#d9bd90');bo(0,1467.5,L,6,'#e0d8c6');bo(0,1463.2,.12,4.5,'#e4dccb');bo(L-.12,1463.2,.12,4.5,'#e4dccb');
 for(const u of[2.52,5.28]){bo(u,1463.3,.8,3.85,'#c8b692');bo(u+.04,1463.34,.72,3.77,'#e6dfcf')}
 for(const u of[.64,1.74,5.98,6.98]){const w=.7;bo(u-.05,1463.2,w+.1,.16,'#cdbfa4');bo(u,1463.36,w,3.5,'#e3d9c4');for(let i=0;i<5;i++){bo(u+.08+i*.12,1463.5,.05,3.2,'#b9a98c');bo(u+.13+i*.12,1463.5,.02,3.2,'#f1eadb')}bo(u-.05,1466.84,w+.1,.14,'#d3c6ac');bo(u-.05,1466.96,w+.1,.03,'#a8987c')}
 for(const u of[.5,5.86]){bo(u,1467,2.05,.5,'#e2d8c3');bo(u+.12,1467.1,1.8,.27,'#bd8574');for(let i=0;i<30;i++)bo(u+.14+r()*1.7,1467.11+r()*.22,.06,.02,i%2?'#d3a595':'#a86c5e');bo(u-.06,1467.48,2.17,.1,'#cfc2a8');bo(u-.06,1467.46,2.17,.025,'#96876d');
  for(const v of[.38,1.66]){const a=u+v;bo(a-.1,1467.58,.2,.1,'#a5705c');ci(a,1467.9,.15,'#b47c62',.2);ci(a,1468.18,.09,'#a5705c',.13);bo(a-.03,1468.28,.06,.2,'#b98a68')}}
 bo(0,1463.08,L,.16,'#cbbda2');bo(0,1463.06,L,.03,'#93856c');bo(0,1461.9,L,.09,'#cabca2');
 for(const u of[.68,5.98]){bo(u-.05,1462.24,1.65,.66,'#cdbfa4');bo(u,1462.29,1.55,.56,'#b9796a');for(let i=0;i<60;i++)bo(u+.02+r()*1.45,1462.3+r()*.5,.05+r()*.12,.02,i%2?'#cd9a8b':'#a3614f')}
 // soubassement de pierre
 for(let j=0;j<7;j++)for(let i=0;i<20;i++){const v=138+r()*48;bo(i*.42-(j%2)*.2,1460+j*.27,.39,.245,`rgb(${v|0},${v*.95|0},${v*.85|0})`)}
 // fenêtre, niche, cartouche, oculus, porte
 cin(3.42,1464.55,1.42,1.65,'#b9977a');cin(3.47,1464.6,1.32,1.6,'#dcc7a6');cin(3.63,1464.7,1,1.48,'#8f7f68');cin(3.68,1464.75,.9,1.43,'#23282c');for(let i=1;i<4;i++)bo(3.68+i*.225-.015,1464.75,.03,1.86,'#8d9290');for(let i=0;i<7;i++)bo(3.68,1464.95+i*.26,.9,.025,'#8d9290');
 cin(3.8,1463.2,.62,.98,'#cdbfa5');cin(3.87,1463.24,.48,.94,'#7f93a0');ci(4.11,1464.02,.06,'#ebe8e0',.075);bo(4.03,1463.3,.16,.64,'#e6e2d8');bo(3.98,1463.24,.26,.09,'#cfc8b8');
 {const u=4.1,y=1467.85;ci(u,y,.62,'#c2ac88',.66);ci(u,y,.55,'#ece5d6',.6);for(let i=0;i<14;i++){const a=i*.449;ci(u+Math.cos(a)*.58,y+Math.sin(a)*.62,.1,i%2?'#e6dcc8':'#bda988')}ci(u,y,.36,'#dccfb5',.42);bo(u-.03,y-.28,.06,.56,'#a88f6c');bo(u-.17,y+.02,.34,.06,'#a88f6c');ci(u,y+.7,.16,'#dfd2b9',.12)}
 ci(4.05,1469.66,.62,'#cfae7e');ci(4.05,1469.66,.52,'#e8dfcc');ci(4.05,1469.66,.4,'#a8977b');ci(4.05,1469.66,.36,'#272c30');for(const v of[-.16,0,.16]){bo(4.05+v-.012,1469.32,.024,.68,'#8d9290');bo(3.71,1469.66+v-.012,.68,.024,'#8d9290')}
 bo(3.24,1460,1.78,3.06,'#bdb29b');cin(3.46,1460,1.34,2.5,'#8d826d',.3);cin(3.52,1460,1.22,2.48,'#4d3020',.3);for(let i=0;i<9;i++)bo(3.52+i*.135,1460.45,.012,2.2,'#2f1c12');bo(4.115,1460.4,.03,2.4,'#26170f');for(const y of[1461,1461.9])bo(3.6,y,1.06,.05,'#3a2417');
 // patine : coulures et enduit usé
 for(let i=0;i<420;i++){const u=r()*L,y=1460+r()*11.5,h=.2+r()*1.3;g.fillStyle=`rgba(${r()<.5?'90,76,58':'240,232,216'},${.02+r()*.05})`;g.fillRect(X(u),Y(y),4+r()*26,h*100)}for(let i=0;i<70;i++){g.fillStyle=`rgba(120,106,86,${.05+r()*.1})`;g.beginPath();g.ellipse(X(r()*L),Y(1461.8+r()*2),8+r()*45,5+r()*18,0,0,7);g.fill()}
 g.restore()};
const planche=()=>{const c=document.createElement('canvas');c.width=1024;c.height=PH;const g=c.getContext('2d'),t=(s,x,y,f,k,w)=>{g.font=f;g.fillStyle=k;g.fillText(s,x,y,w)};g.textAlign='center';g.textBaseline='middle';
 g.fillStyle='#e2bb1e';g.fillRect(0,0,1024,150);g.fillStyle='#c39a12';for(let i=0;i<34;i++)g.fillRect(i*30.6,0,1.5,150);
 t('LA POMME DE PIN',520,72,'900 84px Georgia,serif','#1e1a12',560);t('Parfumerie',120,48,'italic 700 34px Georgia,serif','#2a2414');t('Cadeaux',120,92,'italic 700 34px Georgia,serif','#2a2414');t('Photos',925,48,'italic 700 34px Georgia,serif','#2a2414');t('Souvenirs',925,92,'italic 700 34px Georgia,serif','#2a2414');
 g.fillStyle='#e8e4d6';g.fillRect(0,136,1024,14);
 g.fillStyle='#3a2a22';g.fillRect(0,150,768,120);t('LA POMME DE PIN',384,214,'900 88px Georgia,serif','#e9e6df',700);
 g.fillStyle='#d9a01c';g.fillRect(768,150,256,120);t('CADEAUX',896,181,'900 46px Arial,sans-serif','#b5281c',236);t('SOUVENIRS',896,241,'900 46px Arial,sans-serif','#b5281c',240);
 g.fillStyle='#4a2a26';g.fillRect(0,270,512,320);g.fillStyle='#7a1f3c';g.fillRect(16,286,480,104);g.fillStyle='#8fbf2c';g.fillRect(16,390,480,184);g.fillStyle='#f4f2ee';g.fillRect(150,300,212,74);t('Proxi',256,338,'900 66px Arial,sans-serif','#7a1f3c',196);
 t('Épicerie',256,418,'700 30px Arial,sans-serif','#20301a');t('Fromages et produits de pays',256,456,'700 30px Arial,sans-serif','#20301a',440);t('Charcuterie artisanale',256,494,'700 30px Arial,sans-serif','#20301a',440);g.fillStyle='#20301a';g.fillRect(150,534,170,12);g.beginPath();g.moveTo(320,518);g.lineTo(368,540);g.lineTo(320,562);g.fill();
 g.fillStyle='#e9e4d8';g.fillRect(512,270,150,320);g.fillStyle='#d9a21c';g.fillRect(520,278,134,304);t('Kodak',587,540,'900 44px Arial,sans-serif','#a8261c',122);g.fillStyle='#b5281c';g.fillRect(536,300,20,190);g.beginPath();g.moveTo(556,395);g.lineTo(640,300);g.lineTo(640,490);g.fill();
 g.fillStyle='#6e2430';g.fillRect(662,270,362,200);g.strokeStyle='#d8c9c0';g.lineWidth=5;g.strokeRect(672,280,342,180);t('Place des',843,316,'700 30px Georgia,serif','#e8ddd4');t('Combattants',843,358,'700 38px Georgia,serif','#e8ddd4');t('en Afrique du Nord',843,402,'700 30px Georgia,serif','#e8ddd4',320);t('1952 – 1962',843,438,'700 24px Georgia,serif','#e8ddd4');
 ['←  Mairie','←  P  Parking','←  Tables de Pique-Nique','←  Salle des Fêtes','←  Point de Vue','←  Jeux d’Enfants','Toilettes Publiques  →','Églises  →'].forEach((s,i)=>{const y=590+i*54;g.fillStyle='#4c2a20';g.fillRect(0,y,1024,50);g.textAlign=i<6?'left':'right';t(s,i<6?40:984,y+27,'700 38px Arial,sans-serif','#f0ece4',940)});
 const bo=(x,y,w,h,k)=>{g.fillStyle=k;g.fillRect(x,y,w,h)};g.textAlign='center';
 bo(0,1024,1024,150,'#3b241c');t('HOTEL MILLOU',512,1102,'900 104px "Arial Black",Arial,sans-serif','#c9504a',900);g.fillStyle='#1d1210';for(const X of[26,998])for(const Y of[1050,1148]){g.beginPath();g.arc(X,Y,9,0,7);g.fill()}
 bo(0,1180,512,76,'#4a2c22');t('bar • restaurant',256,1220,'italic 700 56px Georgia,serif','#b8403c',430);
 bo(520,1180,340,150,'#d9a93a');t('RELAIS',690,1212,'900 50px "Arial Black",Arial,sans-serif','#1d1a16',300);t('MOTARDS',690,1262,'900 50px "Arial Black",Arial,sans-serif','#1d1a16',310);bo(520,1290,340,40,'#e8ddc0');bo(720,1298,90,22,'#b8352c');
 bo(0,1266,256,256,'#6d1730');g.fillStyle='#8fbf2c';g.beginPath();g.arc(128,1356,58,0,7);g.fill();g.beginPath();g.arc(222,1428,13,0,7);g.fill();g.strokeStyle='#f4f2ee';g.lineWidth=7;g.beginPath();g.moveTo(94,1332);g.lineTo(106,1332);g.lineTo(116,1374);g.lineTo(156,1374);g.moveTo(110,1342);g.lineTo(162,1342);g.lineTo(154,1362);g.lineTo(114,1362);g.stroke();g.fillStyle='#f4f2ee';for(const X of[122,150]){g.beginPath();g.arc(X,1386,6,0,7);g.fill()}t('Proxi',122,1466,'900 78px Arial,sans-serif','#f4f2ee',212);
 bo(264,1266,250,190,'#33241c');for(const[i,q]of['BOUCHERIE','CHARCUTERIE','ÉPICERIE'].entries())t(q,389,1302+i*58,'700 34px Arial,sans-serif','#a79c88',226);
 bo(520,1340,500,66,'#3f2a20');t('PRODUITS RÉGIONAUX',770,1375,'700 42px Arial,sans-serif','#cfc6b2',460);
 bo(520,1414,250,110,'#45474a');g.fillStyle='#e8b92a';g.beginPath();g.ellipse(645,1444,40,22,0,0,7);g.fill();g.fillStyle='#2c3f73';g.fillRect(622,1440,44,6);t('AGENCE POSTALE',645,1484,'700 24px Arial,sans-serif','#e9e6df',220);t('COMMUNALE',645,1508,'700 24px Arial,sans-serif','#e9e6df',200);
 bo(870,1190,150,46,'#54382a');t('W.C',945,1214,'700 40px Arial,sans-serif','#e9e4d6',120);
 bo(776,1414,244,110,'#d8cfc0');t('HOTEL',898,1472,'900 60px Arial,sans-serif','#a8413a',210);
 bo(264,1462,250,64,'#d9d2c2');t('BOULEVARD DU COLONEL',389,1480,'700 17px Georgia,serif','#4a4238',236);t('MARCEL POURCHIER',389,1506,'700 20px Georgia,serif','#4a4238',230);
 if(CHA)peint(g);dessine(g,Y0);dessineG(g,Y1);dessineH(g,Y2);BE.forEach((b,i)=>b.dessine(g,YB[i]));
 const x=new T.CanvasTexture(c);x.colorSpace=T.SRGBColorSpace;x.anisotropy=8;return x};
export function enseignes(G){peaux(G);va_d.inox(G);if(!SG.length)return;const P=[],N=[],U=[];for(const[a,b,c,d,r]of SG){const q=R_[r[0]].slice(),n=r[1];if(n!=null){q[1]+=n*54;q[3]=50}const u0=q[0]/1024,u1=(q[0]+q[2])/1024,v0=1-(q[1]+q[3])/PH,v1=1-q[1]/PH,A=new T.Vector3(...a),n3=new T.Vector3(...b).sub(A).cross(new T.Vector3(...d).sub(A)).normalize();for(const[p,u,v]of[[a,u0,v0],[b,u1,v0],[c,u1,v1],[a,u0,v0],[c,u1,v1],[d,u0,v1]]){P.push(...p);N.push(n3.x,n3.y,n3.z);U.push(u,v)}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));PLA=planche();const m=new T.Mesh(g,new T.MeshLambertMaterial({map:PLA,alphaTest:.5}));m.receiveShadow=true;G.add(m);SG.length=0}
// vert, rose, jaune, blanc
const FL=[[.34,.52,.2],[1.7,.42,.75],[1.7,1.15,.3],[.42,.6,.24]];
export function detail(b,K){QUI.mb=b.mb;if(COTES[b.mb])K=branche(K);const{quad,box,box0,hex,sc,dtx}=K,H=hex;
 const m=i=>{const f=K.cote(i),D=[-f.d[0],-f.d[1]],at=(u,k=0)=>f.at(f.L-u,k),V=(u,y,k=0)=>{const c=at(u,k);return[c[0],y,c[1]]};
  return{L:f.L,o:f.o,D,at,V,
   // plan vu de face, boîte (u,largeur,avancée de k0 à k1,y0,y1), boîte à deux altitudes (gauche, droite)
   r:(u,w,y0,y1,k,l,c)=>quad(V(u+w,y0,k),V(u,y0,k),V(u,y1,k),V(u+w,y1,k),l,typeof c==='string'?H(c):c),
   b:(u,w,k0,k1,y0,y1,l,c,g0,g1)=>{const kc=typeof c==='string'?H(c):c;(Math.min(w,k1-k0,y1-y0)<.3?box:box0)(at(u+w,k0),f.d,f.o,w,k1-k0,g0??y0,g1??y1,l,kc,y0,y1)},
   ens:(u,w,y0,y1,k,n)=>SG.push([V(u,y0,k),V(u+w,y0,k),V(u+w,y1,k),V(u,y1,k),n]),
   // panneau perpendiculaire au mur, lisible des deux côtés (oriflamme)
   croix:(u,k,y0,y1,w,n)=>{const a=V(u,y0,k),b=V(u,y0,k+w),c=V(u,y1,k+w),d=V(u,y1,k);SG.push([a,b,c,d,n],[b,a,d,c,n])}}};
 const fin=f=>{dtx(1);f();dtx(0)},c_=k=>typeof k==='string'?H(k):k;
 // tuyau : suite de points, rayon ; ouv : demi-rond ouvert vers le haut (gouttière)
 const tube=(p,r,k,ouv,n=8)=>fin(()=>{const F0=K.force&&K.force.v;if(F0==null)K.force?.(3);const kc=c_(k);const F=p.map((a,i)=>{const q=p[Math.max(0,i-1)],s=p[Math.min(p.length-1,i+1)],t=new T.Vector3(s[0]-q[0],s[1]-q[1],s[2]-q[2]).normalize(),x=new T.Vector3(0,1,0).cross(t);if(x.lengthSq()<1e-4)x.set(1,0,0);x.normalize();const y=new T.Vector3().crossVectors(t,x);return{a,x,y}});const an=j=>ouv?Math.PI+Math.PI*j/n:2*Math.PI*j/n,q=(f,j,R=r)=>{const A=an(j),c=Math.cos(A)*R,s=Math.sin(A)*R;return[f.a[0]+f.x.x*c+f.y.x*s,f.a[1]+f.x.y*c+f.y.y*s,f.a[2]+f.x.z*c+f.y.z*s]};
  for(let i=1;i<F.length;i++)for(let j=0;j<n;j++){const l=.78+.3*Math.abs(Math.cos(an(j+.5)-.9));quad(q(F[i-1],j),q(F[i],j),q(F[i],j+1),q(F[i-1],j+1),PT,sc(kc,l));if(ouv)quad(q(F[i],j,r*.9),q(F[i-1],j,r*.9),q(F[i-1],j+1,r*.9),q(F[i],j+1,r*.9),PT,sc(kc,.55))}if(F0==null)K.force?.(null)});
 // tôle ondulée entre deux bords (a→b en bas, d→c en haut)
 const onde=(a,b,c,d,k,pas=.1,amp=.016)=>fin(()=>{K.force?.(3);const kc=c_(k),L=Math.hypot(b[0]-a[0],b[2]-a[2]),n=Math.round(L/pas)*4,m=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t,p[2]+(q[2]-p[2])*t],h=j=>Math.sin(j*Math.PI/2)*amp;for(let j=0;j<n;j++){const A=m(a,b,j/n),B=m(a,b,(j+1)/n),C=m(d,c,(j+1)/n),E=m(d,c,j/n);A[1]+=h(j);E[1]+=h(j);B[1]+=h(j+1);C[1]+=h(j+1);quad(A,B,C,E,PT,sc(kc,[1.18,.92,.74,1.0][j%4]*(.94+.12*K.rn())))}K.force?.(null)});
 // volute de fer forgé
 const vol=(M,u,y,r,k,s,kc)=>{let p=null;for(let j=0;j<=11;j++){const t=j/11,a=t*Math.PI*2.6,R=r*(1-t*.78),q=[u+s*Math.sin(a)*R,y-Math.cos(a)*R];if(p){const w=.011;quad(M.V(p[0]-w,p[1]-w,k),M.V(q[0]-w,q[1]-w,k),M.V(q[0]+w,q[1]+w,k),M.V(p[0]+w,p[1]+w,k),PT,kc)}p=q}};
 const grille=(M,u,w,y0,y1,nv=7)=>{M.r(u,w,y0,y1,.012,PT,[.018,.02,.022]);fin(()=>{for(let j=0;j<=nv;j++)M.b(u+w*j/nv-.008,.016,.02,.036,y0,y1,PT,'#2c3334')});for(const[a,c]of[[y0,y0+.05],[y1-.05,y1],[y1-.17,y1-.14]])M.b(u-.02,w+.04,.02,.05,a,c,PT,'#2c3334')};
 const neige=(M,u,w,k0,k1,y,e=.09)=>M.b(u,w,k0,k1,y-.01,y+e,SN,SOM);
 const pas=(M,u,w,k0,k1,y)=>{const c=M.at(u+w/2,(k0+k1)/2);PAS.push({x:c[0],z:c[1],dx:M.D[0],dz:M.D[1],l:w/2,w:(k1-k0)/2,y})};
 // ferrures d'un volet fermé
 const pent=(M,u,w,y0,y1,k='#1e1a18')=>fin(()=>{for(const f of[.14,.84])for(const s of[-.06,w-.12])M.b(u+s,.18,.03,.045,y0+(y1-y0)*f-.02,y0+(y1-y0)*f+.02,PT,k)});
 // plein seul de loin, dctail seul de près
 const loin=f=>{dtx(2);f();dtx(0)},q2=(a,b,c,d,l,k)=>{quad(a,b,c,d,l,k);quad(b,a,d,c,l,k)};
 // pièce cintrée : suite de points [avancée, altitude], largeur w, épaisseur e
 const cintre=(M,u,w,p,e,k)=>{const kc=c_(k),N=p.map((a,i)=>{const q=p[Math.max(0,i-1)],r=p[Math.min(p.length-1,i+1)],x=r[0]-q[0],y=r[1]-q[1],l=Math.hypot(x,y);return[-y/l*e/2,x/l*e/2]}),P=(i,s,v)=>M.V(v,p[i][1]+s*N[i][1],p[i][0]+s*N[i][0]);
  for(let i=1;i<p.length;i++){q2(P(i-1,-1,u),P(i,-1,u),P(i,1,u),P(i-1,1,u),HP,kc);q2(P(i-1,-1,u+w),P(i,-1,u+w),P(i,1,u+w),P(i-1,1,u+w),HP,kc);for(const s of[-1,1])q2(P(i-1,s,u),P(i,s,u),P(i,s,u+w),P(i-1,s,u+w),HP,sc(kc,s<0?.72:1.05))}};
 const bez=(a,b,c,n=7)=>[...Array(n+1)].map((_,i)=>{const t=i/n,s=1-t;return[0,1].map(j=>s*s*a[j]+2*s*t*b[j]+t*t*c[j])});
 // arc plein cintre vu de face : anneau de claveaux entre deux rayons
 const arc=(M,c,y,R0,R1,k,n,l,f,e=1)=>{for(let j=0;j<n;j++){const a=j/n*Math.PI,b=(j+1)/n*Math.PI,q=(a,R,k)=>M.V(c-Math.cos(a)*R,y+Math.sin(a)*R*e,k);quad(q(b,R0,k),q(a,R0,k),q(a,R1,k),q(b,R1,k),l,f(j));if(k>.03){quad(q(a,R0,k),q(b,R0,k),q(b,R0,0),q(a,R0,0),l,sc(f(j),.7));quad(q(b,R1,k),q(a,R1,k),q(a,R1,0),q(b,R1,0),l,sc(f(j),.9))}}};
 const demi=(M,c,y,R,k,l,kc,e=1,n=14)=>{for(let j=0;j<n;j++){const q=a=>M.V(c-Math.cos(a)*R,y+Math.sin(a)*R*e,k),o=M.V(c,y,k);quad(o,q(j/n*Math.PI),q((j+1)/n*Math.PI),o,l,c_(kc))}};
 // planche chantournée : bords ondulés, couchée (h) ou debout
 const ond=(M,u,y,L,l,k,h,kc)=>{kc=c_(kc);loin(()=>h?M.b(u,L,k-.012,k+.012,y-l/2,y+l/2,HP,kc):M.b(u-l/2,l,k-.012,k+.012,y,y+L,HP,kc));fin(()=>{const n=Math.round(L/.045),e=j=>l/2*(.8+.2*Math.cos(j/n*Math.PI*2*Math.round(L/.18)));for(let j=0;j<n;j++){const a=j/n*L,b=(j+1)/n*L,p=e(j),q=e(j+1);for(const s of[1,-1]){const K_=k+s*.012,V=h?[[u+a,y-p],[u+b,y-q],[u+b,y+q],[u+a,y+p]]:[[u-p,y+a],[u+p,y+a],[u+q,y+b],[u-q,y+b]],W=V.map(v=>M.V(v[0],v[1],K_));quad(...(s>0?[W[1],W[0],W[3],W[2]]:W),HP,kc)}}})};
 // maison jaune, face sur la petite place : agence postale communale, galerie de bois sous le grand toit
 const arriere=()=>{const M0=m(2),dc=1,M={...M0,at:(u,k)=>M0.at(u+dc,k),V:(u,y,k)=>M0.V(u+dc,y,k),r:(u,...a)=>M0.r(u+dc,...a),b:(u,...a)=>M0.b(u+dc,...a),ens:(u,...a)=>M0.ens(u+dc,...a)},L=M0.L-dc,W='#6a4c3a',G2='#d6d6d0';
  const plk=(a,b,y0,y1,k=.05)=>{loin(()=>M.b(a,b-a,0,k,y0,y1,HP,'#6a5040'));fin(()=>{for(let u=a;u<b-.02;u+=.17)M.b(u+.006,Math.min(.158,b-u-.01),0,k,y0+(K.rn()-.5)*.08,y1+(K.rn()-.5)*.14,HP,sc(H('#6e5644'),.8+.35*K.rn()))})};
  // galeries : fond sombre, garde-corps de planches, poteaux penchés jusqu'à l'avant-toit
  M.r(.15-dc,L-.3+dc,1467.05,1468.95,.012,HP,[.05,.038,.03]);plk(.1-dc,L-.1,1465.95,1467.1);M.b(-dc,L+dc,0,.09,1468.95,1469.15,HP,W);
  for(const u of[.12-dc,2.6,5.1,7.7,9.9,12.1,L-.25]){M.b(u,.13,0,.12,1465.7,1469.2,HP,'#5a4030');const y=K.yR(...M.at(u,1.75))-.2;cintre(M,u,.12,[[.08,1466.9],[1.75,y]],.13,'#5a4030')}
  // balcon de gauche
  {const y=1463.12,D=1.05,l=7.75+dc,a=.08-dc;M.b(a,l,0,D,y-.1,y,HP,'#6a4a38');for(const u of[-.6,1.4,3.4,5.4,7.4]){M.b(u,.16,0,D-.06,y-.3,y-.1,HP,'#5a3e2e');cintre(M,u+.02,.12,[[.05,y-.75],[.7,y-.3]],.12,'#5a3e2e')}for(const[v,w]of[[.9,.98],[.1,.17]]){M.b(a,l,D-.07,D,y+v,y+w,HP,'#7a563f');for(const u of[a,a+l-.07])M.b(u,.07,0,D,y+v,y+w,HP,'#7a563f')}for(const u of[a,a+l/2,a+l-.09])M.b(u,.09,D-.08,D+.01,y-.12,y+1.02,HP,'#6a4a38');K.rang(Math.ceil((l-.2)/.15),j=>{const A=[M.at(a+.12+j*.15,D-.055),[-M.D[0],-M.D[1]],M.o,.075,.03,y+.16,y+.92,HP,sc(H('#7a563f'),.88+.24*K.rn())];box(...A);return A});fin(()=>{for(const u of[a,a+l-.06])for(let k=.12;k<D-.1;k+=.15)M.b(u,.05,k,k+.07,y+.16,y+.92,HP,'#7a563f')});neige(M,a+.05,l-.1,.04,D-.1,y,.05)}
  // appuis de fenêtres en bandeau
  M.b(9.4,4.3,0,.07,1460.5,1460.58,PT,'#ddd5c2');M.b(9.4,4.3,0,.07,1463.55,1463.63,PT,'#ddd5c2');
  // agence postale : porte, encadrements clairs, grille croisée, enseigne
  const cad=(u,w,y0,y1,e,k=.04,kc=G2)=>{M.b(u-e,e,0,k,y0,y1+e,PT,kc);M.b(u+w,e,0,k,y0,y1+e,PT,kc);M.b(u,w,0,k,y1,y1+e,PT,kc)};
  cad(10.25,.68,1456.45,1458.82,.3);M.ens(10.17,.84,1458.84,1459.12,.045,['pos']);fin(()=>{for(const[y,h]of[[1457.75,.75]]){M.b(10.37,.44,-.09,-.07,y,y+h,PT,[.06,.065,.07]);for(let j=0;j<4;j++)M.b(10.4+j*.12,.014,-.07,-.05,y,y+h,PT,NOIR)}});M.b(9.9,1.35,0,.5,1455.6,1456.5,PT,'#98927f');pas(M,9.9,1.35,0,.5,1456.5);neige(M,9.95,1.25,.03,.45,1456.5,.05);
  cad(11.98,1.15,1457.65,1458.9,.24);M.b(11.72,1.67,0,.06,1457.42,1457.65,PT,G2);M.b(11.9,1.31,0,.14,1457.65,1457.75,PT,'#b5a58c');
  const cro=(u,w,y0,y1,p)=>fin(()=>{for(let d=-(y1-y0);d<w;d+=p)for(const s of[0,1]){let a=Math.max(0,d),b=Math.min(w,d+y1-y0);if(b-a<.05)continue;const f=x=>s?w-x:x;tube([M.V(u+f(a),y0+a-d,.05),M.V(u+f(b),y0+b-d,.05)],.009,NOIR,0,4)}for(const y of[y0,y1])M.b(u,w,.03,.06,y-.012,y+.012,PT,NOIR)});cro(12.0,1.11,1457.8,1458.88,.27);cro(.37,1.11,1458.15,1459.25,.2);cro(4.37,.46,1457.95,1459.15,.18);
  M.b(.28,1.29,0,.08,1458.0,1458.1,PT,'#c5c3ba');
  // entrée de pierre de taille et panneaux d'information (formes relevées, textes non lisibles)
  const pi=()=>sc(H('#a59a82'),.85+.25*K.rn());for(const x of[6.0,7.1]){loin(()=>M.b(x,.3,0,.07,1456.6,1459.25,PL,'#a0957e'));fin(()=>{for(let v=1456.6,j=0;v<1459.2;v+=.34,j++)M.b(x-(x<6.5?(j%2)*.08:0),.3+(j%2)*.08,0,.07,v+.008,v+.33,PL,pi())})}M.b(5.95,1.5,0,.08,1459.0,1459.3,PL,'#a59a82');
  M.b(8.1,.6,0,.025,1458.5,1459.0,PT,'#dcdad2');fin(()=>{for(let j=0;j<5;j++)M.b(8.16,.48-(j%3)*.07,.025,.028,1458.58+j*.08,1458.6+j*.08,PT,'#8a8a86')});M.b(8.15,.5,0,.025,1457.9,1458.4,PT,'#b9ab8c');M.b(8.2,.4,.025,.03,1458.02,1458.3,PT,'#6f7a6c');
  // bordure de pierre en deux gradins, qui suit la pente
  for(let u=-dc;u<9.6;u+=1.2){const g=K.hAt(...M.at(u+.6,.95));M.b(u,1.19,0,.38,g-.6,g+.34,PT,sc(H('#87867f'),.92+.12*K.rn()));M.b(u,1.19,.38,.8,g-.6,g+.17,PT,sc(H('#807f79'),.92+.12*K.rn()));neige(M,u+.02,1.16,.02,.36,g+.34,.05);neige(M,u+.02,1.16,.4,.76,g+.17,.05);pas(M,u,1.2,0,.38,g+.34);pas(M,u,1.2,.38,.8,g+.17)}
  // chaîne d'angle, descente et gouttière de zinc
  const N=m(1),ch=()=>sc(H('#aaa698'),.85+.25*K.rn());fin(()=>{for(let v=1459.85,j=0;v<1468.6;v+=.42,j++){const a=j%2?.62:.36,b=j%2?.36:.62;M.b(L-a,a+.03,0,.035,v+.01,v+.41,PL,ch());N.b(-.03,b+.03,0,.035,v+.01,v+.41,PL,ch())}});
  const yg=K.yR(...M.at(L-.4,1.95))-.12;tube([M.V(-.2-dc,K.yR(...M.at(.4-dc,1.95))-.08,2.24),M.V(L+.3,yg,2.24)],.075,'#7a7f82',1);tube([M.V(L-.75,yg-.05,2.2),M.V(L-.78,yg-.5,1.5),M.V(L-.8,1467.6,.2),M.V(L-.8,1456.6,.12)],.06,'#7f8a92');fin(()=>{for(const y of[1457.9,1460.2,1462.8,1465.4])M.b(L-.89,.18,0,.2,y,y+.06,PT,'#5a6066')});
  // petite place : muret de pierre, jardinière et sa haie (Street View, juil. 2015)
  const mu=(P,w,h,l,k,k2)=>{for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i],x=Math.hypot(b[0]-a[0],b[1]-a[1]),d=[(b[0]-a[0])/x,(b[1]-a[1])/x],o=[d[1],-d[0]],g0=K.hAt(...a),g1=K.hAt(...b),g=Math.min(g0,g1);box0(a,d,o,x+w*.4,w,g-.7,g0+h,l,H(k),g-.7,g1+h);if(k2)box0([a[0]-o[0]*.03,a[1]-o[1]*.03],d,o,x+w*.4,w+.06,g0+h,g0+h+.06,PT,H(k2),g1+h,g1+h+.06);box0(a,d,o,x,w,g0+h+.05,g0+h+.13,SN,SOM,g1+h+.05,g1+h+.13)}};
  mu([[3219.4,-1352.6],[3217.9,-1353.7],[3216.0,-1354.2],[3214.4,-1354.9]],.35,.45,ST,'#968f80','#9c7f70');
  // côté église : mur de soutènement et porte des W.C., escalier à limon et rampe de bois, mur de lierre (hauteurs du relevé laser)
  const pan=(a,b,w,ya,yb,ba,bb,l,k)=>{const x=Math.hypot(b[0]-a[0],b[1]-a[1]),d=[(b[0]-a[0])/x,(b[1]-a[1])/x],o=[-d[1],d[0]].map(v=>-v);box0(a,d,o,x,w,ba,ya,l,H(k),bb,yb);return{x,d,o,P:(u,v=0)=>[a[0]+d[0]*u+o[0]*v,a[1]+d[1]*u+o[1]*v]}};
  {const A=[3224.75,-1364.65],B=[3235,-1358.2],w=pan(A,B,1.9,1460.45,1460.75,1455.6,1457,ST,'#978c78'),y=u=>1460.45+.3*u/w.x;
   {const f=w,q=(u,v,L_,D,y0,y1,l,k)=>(D<.3||y1-y0<.3?box:box0)(f.P(u,v),f.d,f.o,L_,D,y0,y1,l,H(k));q(-.05,-.06,w.x+.1,.42,1460.6,1460.72,PT,'#a49b8b');
    const u=1.3,g=1457;q(u,-.03,1.05,.06,g,g+2.02,HP,'#4a3024');q(u-.02,-.02,1.1,.04,g+2.3,g+2.75,PT,'#2a2a28');q(u-.45,-.14,1.95,.3,g+2.02,g+2.28,HP,'#54382a');SG.push([f.P(u+.2,-.146),f.P(u+.85,-.146),f.P(u+.85,-.146),f.P(u+.2,-.146)].map((p,i)=>[p[0],g+(i<2?2.05:2.25),p[1]]).concat([['wc']]));
    fin(()=>{for(let i=0;i<=Math.floor(w.x/1.4);i++)q(i*1.4,.12,.04,.04,1460.7,1461.65,PT,'#6f7274');for(let i=0;i<w.x/.13;i++)q(i*.13,.13,.014,.014,1460.8,1461.5,PT,'#7d8082');for(const v of[.12,.8])q(0,.12,w.x,.03,1460.68+v,1460.71+v,PT,'#6f7274')});q(0,.06,w.x,.12,1461.6,1461.7,HP,'#6a4632');neige({b:(a,b,c,d,e,f_)=>q(a,c,b,d-c,e,f_,SN,SOM)},0,w.x,-.05,.35,1460.73,.1)}
   const C=[3225.55,-1361.25],E=[3233.05,-1355.45],m=pan(C,E,.32,1457.05,1459.75,1455.4,1455.6,ST,'#958a77'),h=u=>1457.05+2.7*u/m.x;box(m.P(-.05,-.04),m.d,m.o,m.x+.1,.4,h(0),h(0)+.1,PT,H('#a8a193'),h(m.x),h(m.x)+.1);
   for(let i=0;i<=6;i++){const u=i*m.x/6;box(m.P(u-.02,.14),m.d,m.o,.045,.045,h(u),h(u)+.98,PT,H('#7a4a3a'))}box(m.P(0,.09),m.d,m.o,m.x,.13,h(0)+.95,h(0)+1.05,HP,H('#74503a'),h(m.x)+.95,h(m.x)+1.05);fin(()=>{for(let i=0;i<m.x/.14;i++){const u=i*.14;box(m.P(u,.155),m.d,m.o,.014,.014,h(u)+.1,h(u)+.95,PT,H('#7a4a3a'))}});
   pan([3233.05,-1355.5],[3232.9,-1349.9],.4,1459.6,1459.4,1455.5,1455.4,ST,'#7d7a66');mu([[3230.7,-1357.5],[3231.4,-1356.6],[3231.1,-1355],[3230.9,-1353],[3231.1,-1351],[3231.9,-1349.9]],.34,.42,ST,'#968f80','#a19a8b')}
  const jr=[[3215.5,-1358.1],[3210.4,-1359.8],[3209.6,-1357.4],[3214.7,-1355.9],[3215.5,-1358.1]];mu(jr,.32,.5,ST,'#968f80','#a19a8b');
  // lanterne à l'angle
  fin(()=>{const u=L-.1,y=1465.0;tube([M.V(u,y,.05),M.V(u+.1,y+.35,.5),M.V(u+.1,y+.2,.75)],.022,NOIR);M.b(u,.22,.64,.86,y-.22,y+.14,PT,'#e6e2d0');M.b(u-.02,.26,.62,.88,y+.14,y+.2,PT,NOIR);M.b(u,.22,.64,.86,y-.26,y-.22,PT,NOIR)})};
 const X={tube,neige,pas,fin},bloc=(...a)=>outil.roche(K,...a);
 const G={
 hotel(){// hôtel Millou : boiseries rouges et vertes, balcon à planches chantournées, entrée en galets sous un arc de brique
  const M=m(0),L=M.L,R='#a4343a',Vt='#2f7a66',B='#442a20',BL='#e4e4da';
  // clôture de bois rouge au pied de l'arbre, côté boulevard
  {const a=[3183.6,-1388],b=[3178,-1392.3],x=Math.hypot(b[0]-a[0],b[1]-a[1]),d=[(b[0]-a[0])/x,(b[1]-a[1])/x],o=[d[1],-d[0]],n=Math.round(x/.16),P=u=>[a[0]+d[0]*u,a[1]+d[1]*u],h=u=>K.hAt(...P(u));
   fin(()=>{for(let i=0;i<n;i++){const u=i*x/n,g=h(u);box(P(u),d,o,.13,.03,g+.08,g+1.0+.03*(i%2),HP,sc(H('#7a3f2c'),.88+.2*((i*7%5)/5)))}});for(let i=0;i<5;i++){const u=i*x/4,g=h(u);box0(P(u),d,o,.1,.1,g-.4,g+1.12,HP,H('#5a3022'))}for(const v of[.3,.8])box(P(0),d,o,x,.05,h(0)+v,h(0)+v+.08,HP,H('#6a3626'),h(x)+v,h(x)+v+.08)}
  // câbles tendus au-dessus de la rue, d'une maison à l'autre
  {const A=M.V(.4,1467.6,.1);for(const[B,f]of[[[3201.2,1466.6,-1391.4],.55],[[3190.6,1466.2,-1402.6],.7]]){const p=[];for(let i=0;i<=14;i++){const t=i/14;p.push([A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t-f*4*t*(1-t),A[2]+(B[2]-A[2])*t])}tube(p,.012,'#1d1d1d',0,4)}}
  // étage de bois : poutre rouge, dentelure verte
  M.b(0,L,0,.13,1467.0,1467.2,HP,'#ad4a42');for(const[a,c]of[[.05,1.3],[3.35,4.9],[6.65,7.55],[9.25,10.7]])for(let u=a;u<c;u+=.36){M.b(u,.11,0,.12,1466.74,1467.0,HP,Vt);fin(()=>M.b(u-.02,.15,0,.13,1466.86,1466.91,HP,sc(H(Vt),1.15)))}
  // consoles doubles sous l'avant-toit
  for(const u of[.75,3.9,7.05,9.95])for(const d of[0,.24]){const y=K.yR(...M.at(u,.75))-.16;M.b(u+d,.1,0,.1,1467.35,1468.5,HP,B);cintre(M,u+d,.1,bez([.06,1467.5],[.18,1468.55],[.78,y]),.16,B);cintre(M,u+d+.015,.07,bez([.15,1467.5],[.27,1468.5],[.86,y-.02]),.05,R)}
  // volets : blancs à cadre vert, ou bruns à barres vertes
  const vo=(u,w,y,h,b)=>{if(b){M.b(u,w,.01,.05,y,y+h,HP,B);fin(()=>{for(const f of[.1,.8])M.b(u,w,.05,.062,y+h*f,y+h*f+.12,HP,Vt);M.b(u+w/2-.006,.012,.05,.054,y,y+h,PT,[.03,.02,.015])})}else{M.b(u,w,.01,.045,y,y+h,PT,BL);for(const[x,l]of[[0,.045],[w-.045,.045]])M.b(u+x,l,.045,.058,y,y+h,HP,Vt);for(const v of[0,h-.05])M.b(u,w,.045,.058,y+v,y+v+.05,HP,Vt)}};
  const pai=(u,w,y,h,g,d)=>{const l=w/2+.03;vo(u-l-.03,l,y,h,g);vo(u+w+.03,l,y,h,d);M.b(u-.05,w+.1,0,.09,y-.07,y,HP,R);fin(()=>{for(const x of[u-.02,u+w-.04])M.b(x,.06,-.02,.02,y,y+h,HP,'#8a3a2c');M.b(u,w,-.02,.02,y+h-.05,y+h,HP,'#8a3a2c')})};
  pai(2.1,.65,1468,1.1,0,0);pai(5.45,.6,1468,1.1,0,1);pai(8.05,.7,1468,1.1,0,0);pai(2.0,.62,1465.85,1.1,0,1);pai(8.05,.6,1465.85,1.1,0,1);pai(1.95,.85,1462.93,2.05,0,1);
  for(const[u,w,y,h]of[[5.55,.72,1465.8,1.2],[5.43,.9,1462.95,2.1],[8.05,1,1462.95,2.1]])for(const x of[0,w/2+.008]){M.b(u+x,w/2-.008,-.02,.03,y,y+h,HP,B);for(const f of[.06,.84])M.b(u+x,w/2-.008,.03,.042,y+h*f,y+h*f+.13,HP,Vt)}
  // enseigne de bois clouté
  M.b(3.95,3.7,0,.06,1465.1,1465.72,HP,B);for(const u of[3.82,7.33])M.b(u,.45,0,.08,1465.0,1465.82,HP,B);M.ens(4.05,3.5,1465.13,1465.69,.066,['hot']);
  // balcon : dalle, garde-corps de tube rouge, planches vertes
  const y=1462.9,D=1.15,u0=.75,l=9.5,P=[0,1.39,2.75,4.28,5.89,7.6,9.5].map(v=>v+u0);
  M.b(u0,l,0,D,y-.17,y,PT,'#b5ab9a');M.b(u0+.1,l-.2,.02,D-.05,y-.24,y-.17,HP,'#3d2a22');neige(M,u0+.05,l-.1,.04,D-.1,y,.08);
  P.forEach((u,j)=>M.b(u-.022,.045,D-.07,D-.025,y-.12,y+1.02,PT,R));for(const a of[.98,.8,.1])M.b(u0,l,D-.07,D-.025,y+a,y+a+.045,PT,R);for(const u of[u0,u0+l-.045])for(const a of[.98,.8,.1])M.b(u,.045,0,D-.03,y+a,y+a+.045,PT,R);
  for(let j=0;j<6;j++){const a=P[j]+.08,w=P[j+1]-P[j]-.16;if(j===2||j===3){const n=6;for(let i=0;i<n;i++)ond(M,a+w*(i+.5)/n,y+.12,.72,.15,D-.015,0,Vt)}else for(const v of[.22,.46,.7])ond(M,a,y+v,w,.15,D-.015,1,Vt)}
  for(const u of[u0+.02,u0+l-.05])for(const v of[.22,.46,.7])M.b(u,.025,.06,D-.06,y+v-.065,y+v+.065,HP,Vt);
  // corbeaux du balcon : petits aux bouts, grands de part et d'autre de l'entrée
  for(const u of[.95,9.9])cintre(M,u,.14,bez([.05,1462.05],[.2,1462.55],[.95,1462.6]),.26,B);
  for(const u of[4.22,7.12]){M.b(u,.2,0,.16,1458.7,1462.66,HP,B);cintre(M,u+.02,.16,bez([.12,1461.3],[.3,1462.35],[1.0,1462.5]),.3,B);M.b(u+.01,.18,.96,1.12,1462.3,1462.66,HP,R)}
  // lanternes de bois
  for(const u of[2.3,5.8,8.95]){M.b(u-.26,.52,.55,.95,1462.42,1462.62,HP,'#50302a');M.b(u-.2,.4,.6,.9,1462.32,1462.42,PT,'#d9c8a0');fin(()=>{for(const d of[-.12,0,.12])M.b(u+d-.02,.04,.95,.965,1462.38,1462.62,HP,R)})}
  // fenêtres du bar : encadrement de bois à dents arrondies
  for(const[u,w,a,b]of[[1.98,1.0,1460.25,1462.2],[8.5,1.1,1460.15,1462.2]]){for(const x of[u-.26,u+w])M.b(x,.26,-.02,.08,a-.05,b,HP,B);M.b(u-.5,w+1,0,.1,b,b+.24,HP,B);M.ens(u-.3,w+.6,b+.02,b+.22,.105,['bar']);M.b(u-.26,w+.52,0,.12,a-.12,a-.03,PT,'#8f887c');
   for(let j=0;j<4;j++){const v=a+.12+j*.48;for(const[x,s]of[[u-.52,-1],[u+w+.22,1]]){M.b(x,.3,0,.09,v,v+.15,HP,B);fin(()=>{const c=x+(s<0?0:.3);for(let i=0;i<6;i++){const e=-Math.PI/2+i*Math.PI/6,f=e+Math.PI/6,q=t=>M.V(c+s*Math.cos(t)*.075,v+.075+Math.sin(t)*.075,.09);q2(q(e),q(f),M.V(c,v+.075,.09),M.V(c,v+.075,.09),HP,H(B))}})}}}
  for(const v of[.08,.3,.52])M.b(2.0,.96,.02,.05,1460.25+v,1460.25+v+.045,PT,R);fin(()=>{for(let j=0;j<6;j++)M.b(2.08+j*.155,.016,.03,.046,1460.3,1460.8,PT,'#3a2a28');for(let j=0;j<10;j++)M.b(8.52+j*.117,.016,.05,.066,1460.18,1461.12,PT,NOIR)});for(const v of[1460.2,1461.1])M.b(8.48,1.14,.045,.07,v,v+.025,PT,NOIR);
  // entrée : galets, arc de brique, porte vitrée à barres rouges
  M.b(4.45,2.65,0,.03,1458.6,1462.68,PT,'#8f8878');const c=5.77,ys=1461.74,yb=1460.03;
  fin(()=>{for(let v=1458.75,j=0;v<1462.6;v+=.235,j++)for(let u=4.58+(j%2)*.13;u<7.02;u+=.27){const x=u+(K.rn()-.5)*.09,z=v+(K.rn()-.5)*.07,d=Math.hypot(x-c,Math.max(0,z-ys));if(d<.86||x>7.0)continue;const a=.125+K.rn()*.035,b=.095+K.rn()*.03,t=K.rn()*3,kc=sc(H(['#aaa08d','#9b9485','#b3a68e','#8e8c86'][K.rn()*4|0]),.85+.3*K.rn()),q=(e,f,k)=>{const p=Math.cos(e)*a*f,r=Math.sin(e)*b*f;return M.V(x+p*Math.cos(t*.3)-r*Math.sin(t*.3),z+p*Math.sin(t*.3)+r*Math.cos(t*.3),k)};for(let i=0;i<8;i++){const e=i*Math.PI/4,f=e+Math.PI/4,g=1.06-.22*Math.sin(-e-.4);quad(q(e,1,.03),q(f,1,.03),q(f,.62,.085),q(e,.62,.085),PT,sc(kc,g));quad(q(e,.62,.085),q(f,.62,.085),q(f,.001,.1),q(e,.001,.1),PT,sc(kc,1.05))}}});
  const br=()=>sc(H(['#a68a70','#98795f','#b09880'][K.rn()*3|0]),.9+.2*K.rn());M.b(c-.62,1.24,0,.035,1459.5,ys,PL,'#ddd2b8');demi(M,c,ys,.62,.036,PL,'#ddd2b8');arc(M,c,ys,.6,.83,.12,26,PL,br);for(const x of[c-.83,c+.6]){loin(()=>M.b(x,.23,0,.12,1458.9,ys,PL,'#a0846a'));fin(()=>{for(let v=1458.9;v<ys-.02;v+=.082)M.b(x,.23,0,.12,v,v+.074,PL,br())})}
  M.b(c-.42,.84,.03,.06,yb,ys,HP,'#5a3020');demi(M,c,ys,.42,.061,HP,'#5a3020');for(let j=0;j<5;j++){const v=yb+.62+j*.27;M.b(c-.3,.6,.06,.066,v,v+.19,PT,j%2?'#3c3b36':'#45443e');M.b(c-.34,.68,.06,.085,v-.07,v-.02,HP,R)}demi(M,c,ys+.18,.27,.067,PT,'#403f3a',.75);fin(()=>{M.b(c-.32,.64,.06,.075,yb+.08,yb+.46,HP,'#6a3a26');M.b(c-.37,.03,.06,.12,yb+.95,yb+1.15,PT,'#2a2624')});
  // marches de pierre : trois étroites, trois larges
  const pi=(u,w,k0,k1,v)=>{M.b(u,w,k0,k1,1458.0,v-.02,PT,'#b8a582');fin(()=>{for(let x=u;x<u+w-.06;){const q=Math.min(.2+K.rn()*.18,u+w-x);M.b(x+.012,q-.024,k1-.2,k1+.012,v-.17,v,PT,sc(H('#6e6963'),.8+.4*K.rn()));x+=q}});neige(M,u+.03,w-.06,k0,k1-.04,v,.05);pas(M,u,w,k0,k1,v)};
  pi(c-.56,1.12,0,.3,1460.0);pi(c-.58,1.16,.3,.55,1459.8);pi(c-.6,1.2,.55,.8,1459.6);pi(4.3,2.95,.02,1.08,1459.4);pi(4.25,3.05,1.08,1.36,1459.19);pi(4.2,3.15,1.36,1.64,1458.98);pi(4.2,3.15,1.64,1.92,1458.78);
  // lattes le long du soubassement, plaque, petites enseignes
  for(const[u,w]of[[.25,3.85],[7.4,2.95]]){for(const v of[1459.3,1459.58,1459.86])M.b(u,w,.05,.1,v,v+.16,HP,'#4a2e24');for(let x=u+.25;x<u+w;x+=1.1)M.b(x,.08,0,.05,1459.2,1460.05,HP,'#38231c')}
  M.b(7.36,.7,.0,.02,1460.77,1461.08,PT,'#d9a93a');M.ens(7.37,.68,1460.78,1461.07,.022,['mot']);
  {const q=(k,y,d)=>{const v=M.V(.02,y,k);return[v[0]-M.D[0]*d,v[1],v[2]-M.D[1]*d]};M.b(0,.04,.08,.75,1461.0,1461.32,PT,'#cfc5b4');SG.push([q(.75,1461.01,-.024),q(.09,1461.01,-.024),q(.09,1461.31,-.024),q(.75,1461.31,-.024),['ho2']]);SG.push([q(.09,1461.01,.024),q(.75,1461.01,.024),q(.75,1461.31,.024),q(.09,1461.31,.024),['ho2']])}
  // verre à vin en tôle, à l'angle droit de la façade
  {const X=.5,E=.09,Z=(k,y,s)=>M.V(k,y,X+s*E),yv=1461.45,k0=L+.42,pro=[[.0,-.42],[.17,-.36],[.27,-.12],[.27,.12],[.22,.42]];for(const s of[-1,1])for(let i=1;i<pro.length;i++){const[a,b]=pro[i-1],[e,f]=pro[i],kc=H(b<.0?'#8a2430':'#e3dfd4');q2(Z(k0-a,yv+b,s),Z(k0+a,yv+b,s),Z(k0+e,yv+f,s),Z(k0-e,yv+f,s),PT,kc)}for(let i=1;i<pro.length;i++)for(const s of[-1,1]){const[a,b]=pro[i-1],[e,f]=pro[i];q2(Z(k0+s*a,yv+b,-1),Z(k0+s*a,yv+b,1),Z(k0+s*e,yv+f,1),Z(k0+s*e,yv+f,-1),PT,H('#3a3533'))}M.b(k0-.03,.06,X-.03,X+.03,1460.78,1461.05,PT,'#d5d0c5');M.b(k0-.2,.4,X-.07,X+.07,1460.7,1460.79,PT,'#d5d0c5');fin(()=>{for(const v of[1461.2,1461.7])M.b(L-.05,.3,X-.05,X-.02,v,v+.03,PT,'#4a4a4a');M.b(L-.05,.03,0,X,1461.2,1461.23,PT,'#4a4a4a')})}
  // pignon ouest : dentelure et vieille enseigne
  const N=m(3);N.b(0,N.L,0,.1,1467.0,1467.18,HP,'#ad4a42');fin(()=>{for(let u=.2;u<N.L-.2;u+=.36)N.b(u,.11,0,.1,1466.78,1467.0,HP,Vt)})},
 epicerie(){// épicerie Proxi : store bordeaux, enseigne en drapeau ; derrière, porte cintrée sur la petite place
  const M=m(0),W='#6d1730',yt=1461.38,yf=1460.5,D=1.15,u0=4.45,l=5.15,N=6,p=j=>{const t=j/N;return[D*t,yt-(yt-yf)*t-.14*Math.sin(t*Math.PI)]};
  for(let j=0;j<N;j++){const[a,b]=p(j),[c,d]=p(j+1),q=[M.V(u0+l,d,c),M.V(u0,d,c),M.V(u0,b,a),M.V(u0+l,b,a)];quad(...q,PT,sc(H(W),.95+.05*(j%2)));quad(q[1],q[0],q[3],q[2],PT,sc(H(W),.55));quad(...q.map(v=>[v[0],v[1]+.07,v[2]]),SN,SOM)}
  M.b(u0,l,D-.03,D+.03,yf-.02,yf+.05,PT,'#dcd8ce');M.b(u0+.02,l-.04,D-.005,D+.005,yf-.07,yf-.02,PT,'#6fae62');M.b(u0+.02,l-.04,D-.005,D+.005,yf-.3,yf-.07,PT,W);M.b(u0,l,0,.1,yt-.04,yt+.06,PT,'#dcd8ce');for(const u of[u0+.6,u0+l-.7])q2(M.V(u,yt-.35,.02),M.V(u+.04,yt-.35,.02),M.V(u+.04,yf+.02,D-.04),M.V(u,yf+.02,D-.04),PT,H('#c9c6bd'));
  // devanture sous le store : porte vitrée et vitrine basse (formes supposées, cachées sur les photos)
  const g=K.hAt(...M.at(8.9,.5));M.r(8.42,.95,g+.02,g+2.15,.015,PT,[.05,.055,.06]);for(const[u,w]of[[8.36,.08],[9.35,.08]])M.b(u,w,0,.06,g-.1,g+2.23,HP,'#4a2c22');M.b(8.36,1.07,0,.06,g+2.15,g+2.25,HP,'#4a2c22');M.b(8.42,.95,.01,.04,g,g+.35,HP,'#4a2c22');M.b(8.2,1.4,0,.45,g-.5,g+.03,PT,'#8f887c');
  const h=K.hAt(...M.at(5.7,.5));M.r(4.95,1.7,h+.95,h+2.15,.015,PT,[.05,.055,.06]);for(const u of[4.87,5.76,6.65])M.b(u,.08,0,.06,h+.87,h+2.23,HP,'#4a2c22');for(const v of[h+.85,h+2.15])M.b(4.87,1.86,0,.07,v,v+.09,HP,'#4a2c22');
  // panneaux de bois peints
  M.b(7.25,.9,0,.03,1459.5,1460.3,HP,'#33241c');M.ens(7.27,.86,1459.52,1460.28,.034,['bou']);M.b(9.62,1.15,0,.03,1459.78,1459.99,HP,'#3f2a20');M.ens(9.64,1.11,1459.79,1459.98,.034,['reg']);M.b(10.14,.48,0,.02,1461.05,1461.4,PT,'#cfc7b5');M.ens(10.16,.44,1461.12,1461.33,.022,['plq']);
  // auvent de vieilles planches au-dessus de la porte
  quad(M.V(9.75,1460.62,.55),M.V(8.75,1460.62,.55),M.V(8.75,1460.95,0),M.V(9.75,1460.95,0),HP,H('#5e4a3c'));quad(M.V(8.75,1460.58,.55),M.V(9.75,1460.58,.55),M.V(9.75,1460.9,0),M.V(8.75,1460.9,0),HP,H('#3a2c24'));
  // enseigne carrée perpendiculaire au mur
  {const u=9.35,q=(k,y,d)=>{const v=M.V(u,y,k);return[v[0]+M.D[0]*d,v[1],v[2]+M.D[1]*d]};M.b(u-.06,.12,.12,.9,1461.42,1462.2,PT,'#4a1022');SG.push([q(.9,1461.42,.064),q(.12,1461.42,.064),q(.12,1462.2,.064),q(.9,1462.2,.064),['prx']]);SG.push([q(.12,1461.42,-.064),q(.9,1461.42,-.064),q(.9,1462.2,-.064),q(.12,1462.2,-.064),['prx']]);fin(()=>{for(const v of[1461.52,1462.05])M.b(u-.02,.04,0,.12,v,v+.05,PT,'#9a9c9a')})}
  // appuis, volet, lampe col de cygne, descentes de zinc
  for(const[u,w,y]of[[5.5,.42,1466.85],[5.95,.5,1464.4],[8.15,.85,1461.55]])M.b(u-.08,w+.16,0,.09,y-.08,y,PT,'#9c8f7c');fin(()=>{M.b(8.15+.42,.012,.03,.05,1461.55,1463.3,PT,'#5a646c')});tube([M.V(10.35,1461.0,.03),M.V(10.35,1461.0,.3),M.V(10.35,1460.8,.36),M.V(10.35,1460.65,.36)],.018,'#7a7c7d');M.b(10.24,.22,.26,.46,1460.55,1460.65,PT,'#3a3c3e');
  const e=K.yR(...M.at(M.L-.05,.1));tube([M.V(M.L-.04,e-.1,.45),M.V(M.L-.06,e-.5,.12),M.V(M.L-.08,1458.0,.08)],.05,'#7d8284');fin(()=>{for(const y of[1459.2,1461.6,1463.8])M.b(M.L-.16,.17,0,.15,y,y+.05,PT,'#5a5e60')});
  // fils et coffrets sur le mur de côté
  const O=m(7);fin(()=>{O.b(.5,.35,0,.16,1461.2,1461.75,PT,'#cfcbc0');tube([O.V(.7,1461.2,.05),O.V(.7,1457.4,.05)],.03,'#cfcabd');tube([O.V(.3,1461.0,.03),O.V(2.6,1460.7,.03),O.V(6,1460.9,.03)],.012,'#4a4a48')});
  // face sur la petite place : porte cintrée à entourage de pierre, imposte de fer forgé, banc de pierre
  const B=m(1),c=3.5,ys=1458.9,yb=1457.34,pi=()=>sc(H('#b9b2a2'),.88+.22*K.rn());loin(()=>{for(const x of[c-.7,c+.42])B.b(x,.28,0,.05,yb,ys,PL,'#b0a999')});fin(()=>{for(const x of[c-.7,c+.42])for(let v=yb,j=0;v<ys-.05;v+=.31,j++)B.b(x-(x<c?(j%2)*.08:0),.28+(j%2)*.08,0,.05,v+.008,Math.min(ys,v+.302),PL,pi())});arc(B,c,ys,.42,.7,.05,9,PL,pi);
  B.b(c-.42,.84,.0,.012,yb,ys,HP,'#7f888c');demi(B,c,ys,.42,.013,PT,'#23272a');B.b(c-.42,.84,.01,.04,ys-.04,ys+.03,HP,'#8c9599');fin(()=>{B.b(c-.006,.012,.012,.016,yb,ys-.04,PT,[.05,.055,.06]);for(const x of[c-.35,c+.07])for(const[a,b]of[[.12,.62],[.74,1.44]]){B.b(x,.28,.012,.02,yb+a,yb+b,HP,'#8a9397')}for(const s of[-1,1]){vol(B,c+s*.16,ys+.17,.12,.03,s,H(NOIR));vol(B,c+s*.05,ys+.3,.07,.03,-s,H(NOIR))}B.b(c+.05,.05,.02,.06,yb+.98,yb+1.03,PT,'#2a2a2a')});
  B.b(c-.75,1.55,0,.75,1456.2,yb-.02,PT,'#8d877b');neige(B,c-.7,1.4,.02,.7,yb-.02,.05);pas(B,c-.75,1.55,0,.75,yb-.02);B.b(.05,c-.85,0,.6,1456.2,1457.2,ST,'#8f887a');B.b(.03,c-.8,0,.64,1457.2,1457.28,PT,'#a19a8c');neige(B,.1,c-.95,.02,.6,1457.28,.06);
  for(const[u,w,y]of[[.78,.85,1463.95],[2.75,.9,1463.95],[.72,.78,1461.15],[2.85,.72,1461.15],[1.2,.52,1458.3]])B.b(u-.06,w+.12,0,.07,y-.06,y,PT,'#b5afa2');fin(()=>{tube([B.V(.05,1463.3,.02),B.V(4.1,1463.28,.02),B.V(4.35,1463.5,.02),B.V(4.4,1465.2,.02)],.014,'#3a3a38')});
  const f=K.yR(...B.at(B.L-.3,.2));tube([B.V(B.L-.6,f-.1,.5),B.V(B.L-.6,f-.45,.1),B.V(B.L-.6,1457.2,.08)],.05,'#a3a8aa');tube([B.V(-.05,K.yR(...B.at(.3,.4))-.06,.66),B.V(B.L+.3,K.yR(...B.at(B.L-.4,.4))-.08,.66)],.07,'#8d9294',1);
  const Q=m(3);for(const[u,w,y]of[[.54,.85,1462.9],[.24,1.45,1461.25],[.78,.85,1458.55]])Q.b(u-.08,w+.16,0,.09,y-.07,y,PT,'#cfc3a6')},
 mairie(){// mairie à arcades : bandeaux, encadrements, menuiseries rouge sombre, appuis
  const M=m(3),L=M.L,cl='#e3dcc8';M.b(0,L,0,.06,1462.42,1462.6,PT,cl);M.b(0,L,0,.04,1466.3,1466.38,PT,'#c79a5c');
  for(const x of[1.95,4.8,7.65,10.5,13.35]){M.b(x-.1,1.02,0,.1,1463.32,1463.4,PT,cl);M.b(x-.08,.94,0,.09,1467.48,1467.55,PT,cl);fin(()=>{for(const[u,w,y,h,n]of[[x,.82,1463.4,2.1,4],[x+.02,.78,1467.55,1.3,3]]){for(const v of[u,u+w/2-.03,u+w-.05])M.b(v,.055,-.09,-.05,y,y+h,HP,'#5a2424');for(let j=0;j<=n;j++)M.b(u,w,-.09,-.06,y+(h-.05)*j/n,y+(h-.05)*j/n+.045,HP,'#5a2424')}})}
  // arcs : anneau d'enduit clair, pilier entre deux baies, ombre de la galerie
  for(const[u,w]of[[2.2,1.5],[4.3,2.2],[7.15,2],[10.2,2.15],[13.2,2]])arc(M,u+w/2,1462.05-w/2,w/2,w/2+.09,.02,16,PL,()=>H('#d8b173'));
  const e=(u)=>K.yR(...M.at(u,.3))-.1;tube([M.V(.05,e(.5),.62),M.V(L,e(L-.5),.62)],.075,'#6a5a48',1);tube([M.V(L-.1,e(L-.5)-.1,.55),M.V(L-.1,e(L-.5)-.5,.1),M.V(L-.1,1459.5,.08)],.05,'#77797a')},
 chapelle(){// chapelle des Pénitents Blancs : façade peinte, corniches et encadrement en léger relief
  const M=m(2),L=M.L,h=[];for(let i=0;i<=24;i++){const u=L*i/24;h.push([u,K.yR(...M.at(u,.05))-.1])}CHA={L,h};SG.push([M.V(0,1460,.03),M.V(8,1460,.03),M.V(8,1473,.03),M.V(0,1473,.03),['cha']]);
  M.b(0,3.2,0,.09,1463.09,1463.22,PT,'#cfc2a8');M.b(5.06,L-5.06,0,.09,1463.09,1463.22,PT,'#cfc2a8');for(const u of[.44,5.8])M.b(u,2.17,0,.12,1467.5,1467.6,PT,'#d3c7ae');
  M.b(3.22,.26,0,.1,1460.2,1462.75,PT,'#b8ad97');M.b(4.78,.26,0,.1,1460.2,1462.75,PT,'#b8ad97');M.b(3.16,1.94,0,.14,1462.75,1463.02,PT,'#bfb49e');neige(M,3.2,1.86,0,.13,1463.03,.06);M.b(3.3,1.7,0,.6,1460.1,1460.62,PT,'#9a9484');pas(M,3.3,1.7,0,.6,1460.62)},
 blanche(){// place Joseph Garnier : balcon de fer blanc puis de bois, porte cintrée, plaque
  const M=m(0),L=M.L,y=1457.42,D=.95,BL='#d9d6cc',B='#7a4224';M.b(.14,L-.14,0,D,y-.16,y,PT,'#8a7d6a');neige(M,.2,L-.3,.05,D-.08,y,.08);
  for(let j=0;j<8;j++)M.b(.3+j*(L-.6)/7,.14,0,D-.1,y-.3,y-.16,HP,'#4a3426');
  for(const v of[.05,.95])M.b(.14,5.3,D-.05,D-.02,y+v,y+v+.03,PT,BL);for(const v of[.1,.5,.92])M.b(5.46,L-5.46,D-.08,D-.02,y+v,y+v+.08,HP,B);
  fin(()=>{for(let j=0;j<44;j++)M.b(.16+j*.12,.014,D-.045,D-.03,y+.05,y+.95,PT,BL);for(let j=0;j<4;j++)for(const u of[.5+j*1.35,1.05+j*1.35])vol(M,u,y+.5,.16,D-.03,j%2?1:-1,H(BL));for(let j=0;j<10;j++){const u=5.6+j*(L-5.75)/9;M.b(u-.06,.12,D-.06,D-.035,y+.18,y+.92,HP,B);if(j<9)M.b(u+.09,.1,D-.055,D-.04,y+.58,y+.72,HP,B)}});for(const u of[.14,5.42,L-.08])M.b(u,.08,D-.1,D-.01,y,y+1.05,u>5?HP:PT,u>5?B:BL);
  const c=6.35,R0=.5,ys=1456.2;arc(M,c,ys,R0,R0+.2,.05,11,ST,()=>H('#8d8370'));demi(M,c,ys,R0,.02,HP,'#4a3326');M.r(c-R0,R0*2,1454.5,ys,.02,HP,H('#4a3326'));fin(()=>{for(let j=1;j<6;j++)M.b(c-R0+j*R0/3-.01,.02,.02,.03,1454.5,ys+.3,PT,'#2c1f18');M.b(4.95,.5,.01,.03,1455.9,1456.3,PT,'#b8ab86');M.b(4.05,.42,.01,.03,1458.6,1459,PT,'#4a5f80')});
  for(const u of[2.3,3.5])M.b(u-.12,1,0,.05,1456.56,1456.7,HP,'#5a4030')},
 auberge(){// grande maison d'enduit gris : arc de pierre au-dessus d'une devanture de bois, porte cintrée
  const M=m(0),B='#5a3524',c=12.2,ys=1457.4;arc(M,c,ys,1.12,1.42,.09,17,ST,()=>H('#7a6c5a'),.8);demi(M,c,ys,1.12,.01,PL,'#b0a78f',.8);M.b(10.45,3.5,0,.16,1457.18,1457.42,HP,B);
  M.b(10.75,.24,0,.12,1454.5,1457.18,HP,B);M.b(12.12,.22,0,.12,1454.5,1457.18,HP,B);M.b(13.85,.2,0,.12,1455.6,1457.18,HP,B);M.b(12.3,1.75,0,.16,1455.62,1455.92,HP,B);
  M.r(10.98,1.15,1454.5,1457.18,.03,HP,H('#74432a'));fin(()=>{for(let i=0;i<2;i++)for(const[a,b]of[[1454.95,1455.8],[1456,1456.95]])M.b(11.1+i*.5,.42,.03,.055,a,b,HP,'#5f3420');M.b(10.8,.14,.12,.2,1455.95,1456.25,PT,'#a03028');tube([M.V(c,1458.05,.05),M.V(c,1458.02,.28),M.V(c,1457.92,.3)],.014,'#2a2a2a');M.b(c-.08,.16,.22,.38,1457.68,1457.92,PT,'#2c2c2a')});
  const a=9.3,y2=1456.6;arc(M,a,y2,.42,.62,.06,9,ST,()=>H('#8d8370'));demi(M,a,y2,.42,.015,PT,'#2a2520');M.r(a-.42,.84,1454.5,y2,.015,PT,H('#2a2520'));for(const u of[a-.62,a+.42])for(let j=0;j<5;j++)M.b(u,.2,0,.06,1454.6+j*.4,1454.6+j*.4+.385,ST,sc(H('#8d8370'),.9+.2*(j%2)));
  tube([M.V(6.65,1464.2,.12),M.V(6.65,1455,.1)],.05,'#6d6f6c');
  // jardinières de bois fleuries devant la maison
  for(const[u,k]of[[14.0,2.4],[8.2,2.2]]){const g=K.hAt(...M.at(u+.9,k+.2));M.b(u,1.9,k,k+.55,g+.32,g+.75,HP,'#8a5232');for(const x of[u-.04,u+1.82])for(const z of[k-.03,k+.46])M.b(x,.12,z,z+.12,g-.2,g+.95,HP,'#7a4528');neige(M,u,1.9,k,k+.55,g+.76,.1);for(let j=0;j<6;j++){const p=M.at(u+.2+j*.3,k+.28);POTS.push([p[0],p[1],g+.62,.5,.3,FL[j%4]])}}},
 brique(){// 1388 : rez-de-chaussée à cadres blancs, balcon à lisses ; pignon de pierre et de brique
  const M=m(0),L=M.L,B='#5c3526',C='#ddd8cc',P='#7d6b5e';M.b(0,L,0,.03,1460.12,1460.28,PT,C);M.b(0,L,0,.03,1458.38,1458.48,PT,C);
  for(const[u,w]of[[.12,1.15],[2.42,.9],[5.32,L-5.44]]){M.b(u-.12,w+.24,0,.02,1458.48,1460.12,PT,C);M.r(u,w,1458.6,1460.05,.024,PT,P);fin(()=>{for(const[x,y]of[[u,1458.6],[u+w-.14,1458.6],[u,1459.91],[u+w-.14,1459.91]])M.b(x,.14,.02,.028,y,y+.14,PT,C)})}
  for(const u of[1.38,2.32])M.b(u,.1,0,.035,1457.8,1460.12,PT,C);for(const u of[3.38,5.15])M.b(u,.12,0,.035,1458.48,1460.12,PT,C);M.b(3.3,2.05,0,.16,1458.42,1458.55,PT,C);M.b(3.4,1.85,0,.05,1457.5,1458.42,PT,'#5f5049');M.b(1.3,1.3,0,.55,1457.2,1457.8,PT,'#98907f');neige(M,1.32,1.2,.03,.5,1457.8,.05);pas(M,1.3,1.3,0,.55,1457.8);
  fin(()=>{for(const x of[3.5,4.02,4.56,5.08])M.b(x,.07,-.06,-.01,1458.55,1460.13,HP,'#8a4a2c');M.b(.62,.3,.02,.15,1458.95,1459.2,PT,'#22201f');M.b(1.62,.1,.02,.14,1460.35,1460.5,PT,'#3a3026');M.b(4.3,.8,.03,.05,1461.75,1461.78,PT,NOIR);M.b(4.3,.8,.03,.05,1461.55,1461.57,PT,NOIR)});
  // balcon de béton à lisses de bois
  const y=1463.2,D=1.15;M.b(.1,L-.3,0,D,y-.2,y,PT,'#c9b48a');neige(M,.15,L-.4,.03,D-.1,y,.08);for(const v of[.12,.36,.6,.84]){M.b(.1,L-.3,D-.06,D-.02,y+v,y+v+.14,HP,B);for(const u of[.1,L-.24])M.b(u,.04,0,D-.03,y+v,y+v+.14,HP,B)}for(let j=0;j<5;j++)M.b(.12+j*(L-.42)/4,.08,D-.12,D-.05,y,y+1.02,HP,'#4a2a1e');
  tube([M.V(L-.08,1466.8,.6),M.V(L-.08,1466.4,.12),M.V(L-.08,1457.6,.08)],.05,'#8d9294');
  // pignon est : rangs de brique au-dessus du moellon
  const N=m(1);fin(()=>{const t=u=>K.yR(...N.at(u,.4))-.25;for(let v=1462.68;v<1469;v+=.115){let a=null;for(let u=.05;u<=N.L;u+=.25){const ok=t(u)>v;if(ok&&a==null)a=u;if(a!=null&&(!ok||u+.25>N.L)){N.r(a,u-a,v,v+.014,.006,PT,H('#c4b3a2'));a=null}}}for(let j=0;j<150;j++){const u=.1+K.rn()*(N.L-.5),v=1462.7+Math.floor(K.rn()*46)*.115;if(t(u)>v+.1)N.r(u,.24,v+.014,v+.112,.005,PL,sc(H('#b58d7a'),.78+.4*K.rn()))}})},
 afn(){// la maison de la place : face sur la place (côté 1), face sur le boulevard (côté 3)
  const M=m(1),L=M.L,s0=1462.45,yp=1463.42;
  faces.afnPlace(K,X,M);
  // toit : tôles ondulées rouges posées en deux rangs, faîtage, gouttière de zinc et sa descente de biais
  const Y=(u,k)=>{const c=M.at(u,-k);return K.yR(c[0],c[1])},P=(u,k,e)=>{const c=M.at(u,-k);return[c[0],K.yR(c[0],c[1])+e,c[1]]};
  onde(P(L-.02,-.34,.03),P(.02,-.34,.03),P(.02,1.5,.03),P(L-.02,1.5,.03),'#56312f');onde(P(L-.75,1.2,.075),P(.5,1.2,.075),P(.5,3.3,.055),P(L-.75,3.3,.055),'#5d3432');onde(P(L-.4,3.0,.095),P(1.2,3.0,.095),P(1.2,4.5,.06),P(L-.4,4.5,.06),'#593230');
  tube([.02,.25,.5,.75,1].map(f=>{const u=-.05+(L+.15)*f;return M.V(u,Y(.5+(L-1)*f,-.3)-.09-.07*f,.42)}),.075,ZINC,1);
  {const y=Y(L-.4,-.3)-.18;tube([M.V(L-.12,y,.42),M.V(L-.1,y-.22,.42),M.V(L+.02,y-.36,.44),M.V(L+.78,y-.86,.42),M.V(L+.86,y-.98,.2),M.V(L+.86,y-1.4,.06),M.V(L+.86,1462.6,.06)],.05,ZINC)}
  // bavette de tôle grise entre le toit rouge et celui de la voisine
  {const a=P(L-.02,-.3,.05),c=P(L-.02,2.9,.06),e=[a[0],a[1]+.75,a[2]];quad(a,c,[c[0],c[1]+.05,c[2]],e,ME,H('#9aa0a2'))}
  // grand tuyau de zinc à l'angle de la mairie annexe
  tube([M.V(.02,1467.0,.12),M.V(.02,1462.5,.12)],.06,'#6f7270');fin(()=>{for(const y of[1463.3,1464.6,1466])M.b(-.06,.16,.03,.19,y,y+.05,PT,'#55585a')});
  // plaque de rue sur le mur de la maison voisine
  {const D=[.768,.641],O=[.641,-.768],P=(s,y,k=0)=>[3216.19+D[0]*s-O[0]*(.31-k),y,-1379.09+D[1]*s-O[1]*(.31-k)];SG.push([P(1.15,1465.05),P(.53,1465.05),P(.53,1465.4),P(1.15,1465.4),['afn']])}
  // face sur le boulevard : deux balcons de bois, porte de cave, meurtrière, descente blanche
  const B=m(3),W='#7a4a34';for(const[u0,l,y]of[[.55,3.9,1463.92],[.15,3.7,1466.42]]){const D=.98;B.b(u0,l,0,D,y-.1,y,HP,sc(H(W),.8));for(const u of[u0+.25,u0+l/2,u0+l-.35]){B.b(u,.14,0,D-.08,y-.27,y-.1,HP,sc(H(W),.7));fin(()=>B.b(u+.02,.1,0,.42,y-.42,y-.27,HP,sc(H(W),.62)))}
   const g=(q,w,k0,k1)=>{B.b(q,w,k0,k1,y+.9,y+.97,HP,W);B.b(q,w,k0,k1,y+.1,y+.16,HP,W)};g(u0,l,D-.07,D);for(const u of[u0,u0+l-.07]){g(u,.07,0,D);fin(()=>{for(let k=.15;k<D-.1;k+=.15)B.b(u+.01,.045,k,k+.035,y+.14,y+.92,HP,sc(H(W),.95))});B.b(u-.01,.09,D-.08,D+.01,y-.12,y+1.02,HP,W)}
   K.rang(Math.ceil((l-.16)/.14),j=>{const A=[B.at(u0+.12+j*.14,D-.055),[-B.D[0],-B.D[1]],B.o,.05,.03,y+.14,y+.92,HP,sc(H(W),.9+.2*K.rn())];box(...A);return A});neige(B,u0+.05,l-.1,.04,D-.1,y,.08)}
  faces.afnRue(K,X,B);
  tube([B.V(B.L-.25,1467.5,.55),B.V(B.L-.25,1467.2,.3),B.V(B.L-.25,1466.8,.07),B.V(B.L-.25,1456.9,.07)],.05,'#d8d4ca');tube([B.V(-.1,K.yR(...B.at(.3,.7))-.08,.86),B.V(B.L,K.yR(...B.at(B.L-.4,.7))-.12,.86)],.075,'#6b5a50',1)},
 voisine(){// maison au balcon : pilier de cheminée à gauche, balcon de bois rouge sombre, quatre marches
  const M=m(1),L=M.L,s0=1462.3,cr='#c6baa0';
  fin(()=>M.b(.12,.36,.3,.312,1462.42,1462.62,PT,'#4a2a20'));
  // cheminée enduite, cerclée de fer, couverte d'une dalle
  const C=(a,c,y0,y1,l,k)=>M.b(a,c-a,-.62,.02,y0,y1,l,k);C(.06,.68,1467.6,1471.45,PL,'#b8a78c');C(.03,.71,1468.3,1469.0,ME,'#8f979c');fin(()=>{for(const y of[1469.95,1471.0])M.b(.04,.66,-.64,.04,y,y+.045,PT,'#c9c7c0')});for(const u of[.06,.56])M.b(u,.12,-.62,.02,1471.45,1471.72,PL,'#b8a78c');C(.02,.72,1471.72,1471.8,PT,'#7d766b');neige(M,.03,.68,-.62,.02,1471.8,.12);
  // antenne râteau et parabole sur leur mât
  tube([M.V(-.06,1468.9,-.2),M.V(-.06,1472.5,-.2)],.018,'#4e4f50');fin(()=>{M.b(-.075,.03,-.75,.35,1472.3,1472.33,PT,'#77787a');for(let j=0;j<9;j++)M.b(-.32,.52,-.72+j*.12,-.705+j*.12,1472.31,1472.32,PT,'#8a8b8d')});
  const par=(M,u,y,k,r,kc)=>fin(()=>{const n=16,c=[u,y,k],q=(a,R,e)=>M.V(u+Math.cos(a)*R,y+Math.sin(a)*R*.98,k+.12+e-Math.sin(a)*R*.3);for(let j=0;j<n;j++){const a=j/n*6.283,e=(j+1)/n*6.283;quad(q(e,r,0),q(a,r,0),q(a,r*.55,-.07),q(e,r*.55,-.07),PT,H(kc));quad(q(e,r*.55,-.07),q(a,r*.55,-.07),q(a,.001,-.1),q(e,.001,-.1),PT,sc(H(kc),.94))}M.b(u-.012,.024,k+.05,k+.55,y-r*.75,y-r*.7,PT,'#6a6b6c');M.b(u-.04,.08,k+.5,k+.6,y-r*.75,y-r*.6,PT,'#3a3b3c')});
  par(M,-.05,1471.4,.05,.36,'#a9acad');tube([M.V(.95,1466.0,.86),M.V(.95,1468.05,.86)],.018,'#6d6e70');par(M,.95,1467.6,.95,.33,'#8d9092');
  // balcon
  const y=1465.86,D=1.0,W='#4a2a22',u0=.72,l=L-.78;M.b(u0,l,0,D,y-.09,y,HP,sc(H(W),.8));for(let j=0;j<4;j++){const u=u0+.25+j*(l-.6)/3;M.b(u,.17,0,D-.1,y-.29,y-.09,HP,sc(H(W),.7))}
  for(const[a,c]of[[.92,1.0],[.1,.16]]){M.b(u0,l,D-.07,D,y+a,y+c,HP,W);for(const u of[u0,u0+l-.07])M.b(u,.07,0,D,y+a,y+c,HP,W)}for(const u of[u0-.01,u0+l*.5,u0+l-.08])M.b(u,.09,D-.08,D+.01,y-.14,y+1.04,HP,W);
  K.rang(Math.ceil((l-.16)/.17),j=>{const A=[M.at(u0+.12+j*.17,D-.055),[-M.D[0],-M.D[1]],M.o,.055,.035,y+.14,y+.94,HP,sc(H(W),.9+.2*K.rn())];box(...A);return A});fin(()=>{for(const u of[u0,u0+l-.06])for(let k=.15;k<D-.1;k+=.17)M.b(u,.05,k,k+.035,y+.14,y+.94,HP,W)});neige(M,u0+.05,l-.1,.04,D-.1,y,.08);
  faces.voisinePlace(K,X,M);
  [[1462.96,.34],[1462.76,.66],[1462.56,.98],[1462.36,1.3]].forEach(([y,k],j)=>{bloc(M,.84-j*.03,2.28+j*.04,j?k-.36:-.03,k,s0-.8,y,1,H(j%2?'#8d867c':'#958e83'),.025,.012);neige(M,.86,1.4,Math.max(0,k-.32),k-.02,y,.05);pas(M,.84,1.5,k-.34,k,y)});
  tube([M.V(L-.05,1467.5,.75),M.V(L-.05,1467.2,.4),M.V(L-.05,1466.9,.07),M.V(L-.05,1463.4,.07)],.05,'#d9d6cd');tube([M.V(L-.05,1463.4,.07),M.V(L-.05,1462.3,.07),M.V(L-.05,1462.12,.22)],.058,'#5c4438');tube([M.V(-.1,K.yR(...M.at(.4,.75))-.1,.92),M.V(L+.05,K.yR(...M.at(L-.4,.75))-.14,.92)],.075,'#4c4a48',1);
  // face sur le boulevard : ancienne boutique, auvent de tôle brune sur trois consoles cintrées
  const B=m(3),bd=1457.35,b0='#5a3d2c',yv=1461.35;onde(B.V(5.45,yv-.42,1.02),B.V(-.05,yv-.42,1.02),B.V(-.05,yv,0),B.V(5.45,yv,0),'#3a2d29',.13,.02);quad(B.V(5.45,yv-.45,1.0),B.V(-.05,yv-.45,1.0),B.V(-.05,yv-.03,0),B.V(5.45,yv-.03,0),HP,H('#4a3428'));B.b(-.05,5.5,.95,1.02,yv-.52,yv-.42,HP,'#46322a');quad(B.V(5.4,yv-.34,1.0),B.V(0,yv-.34,1.0),B.V(0,yv+.07,.02),B.V(5.4,yv+.07,.02),SN,SOM);
  for(const u of[.45,2.45,4.35])for(let j=0;j<7;j++){const a=j/7*1.571,e=(j+1)/7*1.571,p=(t,R)=>[.93-R*Math.cos(t),yv-1.42+R*Math.sin(t)],W=(u,q)=>B.V(u,q[1],q[0]),k=H('#4a3024'),A=p(a,.9),C=p(e,.9),D=p(a,.8),E=p(e,.8);quad(W(u,D),W(u,E),W(u,C),W(u,A),HP,k);quad(W(u+.1,A),W(u+.1,C),W(u+.1,E),W(u+.1,D),HP,k);quad(W(u+.1,D),W(u,D),W(u,E),W(u+.1,E),HP,sc(k,.8));quad(W(u,A),W(u+.1,A),W(u+.1,C),W(u,C),HP,k)}
  faces.voisineRue(K,X,B,m(0));
  tube([B.V(.1,1467.4,.6),B.V(.1,1467.1,.3),B.V(.1,1466.8,.07),B.V(.1,1457.5,.07)],.055,'#77797a');tube([B.V(0,K.yR(...B.at(.4,.7))-.08,.86),B.V(B.L+.1,K.yR(...B.at(B.L-.4,.7))-.08,.86)],.075,'#6b5a50',1)},
 jaune(){// maison jaune : porche de bois sur deux poteaux, lucarnes, descentes de zinc, soupirail
  const M=m(0),W='#4a2a22',g0=K.hAt(...M.at(7.4,1.3)),yb=g0+2.55,ya=yb+1.15,u0=6.1,u1=8.85,c=(u0+u1)/2,D=1.75;
  for(const u of[6.4,8.35]){M.b(u,.2,1.3,1.5,g0-.4,yb,HP,'#52261d');M.b(u-.02,.24,0,1.6,yb,yb+.14,HP,W)}M.b(u0+.15,u1-u0-.3,1.34,1.48,yb,yb+.14,HP,W);M.b(u0-.1,u1-u0+.3,0,1.7,g0-.4,g0+.08,PT,'#9a9184');
  for(const s of[0,1]){const e=s?u1:u0,q=(u,y,k)=>M.V(u,y,k),A=[q(e,yb+.05,D),q(e,yb+.05,.02),q(c,ya,.02),q(c,ya,D)],P=s?A:[A[1],A[0],A[3],A[2]];quad(...P,HP,H('#77695c'));quad(...[P[1],P[0],P[3],P[2]].map(p=>[p[0],p[1]-.05,p[2]]),HP,H('#4c3428'));quad(...P.map(p=>[p[0],p[1]+.08,p[2]]),SN,SOM);const a=q(e,yb+.05,D),b=q(c,ya,D),lo=p=>[p[0],p[1]-.16,p[2]],F=s?[lo(a),lo(b),b,a]:[lo(b),lo(a),a,b];quad(...F,HP,H(W));fin(()=>{for(let j=1;j<11;j++){const f=j/11,y=yb+.05+(ya-yb-.05)*f+.012,u=e+(c-e)*f;M.b(u-.012,.024,.02,D,y-.012,y+.006,HP,'#4f453c')}})}
  {const t=M.V(c,ya-.12,1.42),l=M.V(6.4,yb+.12,1.42),r=M.V(8.55,yb+.12,1.42);quad(r,l,t,t,HP,H('#5a3024'))}
  arriere();
  M.b(13.8,.36,0,.02,1462.55,1462.95,PT,[.03,.03,.03]);tube([M.V(M.L-.12,1469.3,.33),M.V(M.L-.12,1468.7,.3),M.V(M.L-.12,1468.4,.08),M.V(M.L-.12,1462.6,.08)],.06,'#6f7270');fin(()=>{for(const y of[1463.4,1464.9,1466.5])M.b(M.L-.2,.16,.0,.15,y,y+.05,PT,'#55585a')});tube([M.V(.75,1469.3,.33),M.V(.75,1468.8,.08),M.V(.75,1462.4,.08)],.055,'#7a7c7b');
  tube([M.V(.05,K.yR(...M.at(.4,.3))-.08,.42),M.V(M.L,K.yR(...M.at(M.L-.4,.3))-.08,.42)],.07,'#777a7a',1);
  // lucarnes à pignon de bois
  for(const[u,w,k]of[[12.9,2.1,-1.1],[4.6,1.9,-1.1]]){const y=(a,b)=>K.yR(...M.at(a,b)),yp=y(u,k),h=yp+1.05,t=h+1.15;let r=k;while(r>-5&&y(u,r)<t)r-=.1;let e=k;while(e>-5&&y(u,e)<h)e-=.1;const l=u-w/2,d=u+w/2,o=.22,H_=H(W);
   M.r(l,w,yp-.3,h,k,HP,W);quad(M.V(d,h,k),M.V(l,h,k),M.V(u,t,k),M.V(u,t,k),HP,H_);M.b(u-.36,.72,k,k+.05,h-.72,h+.28,HP,'#7a4a34');fin(()=>{for(const s of[-.3,.03])M.r(u+s,.27,h-.66,h+.22,k+.055,PT,[.10,.115,.13])});
   quad(M.V(l,yp-.3,k),M.V(l,yp-.3,e),M.V(l,h,e),M.V(l,h,k),HP,H_);quad(M.V(d,yp-.3,e),M.V(d,yp-.3,k),M.V(d,h,k),M.V(d,h,e),HP,H_);quad(M.V(l,yp-.3,e),M.V(l,yp-.3,k),M.V(l,h,k),M.V(l,h,e),HP,H_);quad(M.V(d,yp-.3,k),M.V(d,yp-.3,e),M.V(d,h,e),M.V(d,h,k),HP,H_);
   for(const s of[-1,1]){const f=1.2,b=u+s*(w/2+o),yb_=h-(t-h)*o/(w/2),P=[M.V(b,yb_,k+.3),M.V(b,yb_,e-.1),M.V(u,t+.02,r),M.V(u,t+.02,k+.3)],Q=s>0?P:[P[1],P[0],P[3],P[2]];quad(...Q,ME,H('#8a625c'));quad(Q[1],Q[0],Q[3],Q[2],HP,H('#4a3226'));quad(...Q.map(p=>[p[0],p[1]+.1,p[2]]),SN,SOM)}}},
 pomme(){// boutique La Pomme de Pin : store, balcon de fer forgé, pignon et sa terrasse
  const M=m(3),L=M.L,sol=1458.4;
  // auvent de tôle, bandeau jaune, enseigne de bois, jambes de force
  const yv=1461.95,D=1.02;onde(M.V(5.15,yv-.5,D),M.V(.38,yv-.5,D),M.V(.38,yv,.02),M.V(5.15,yv,.02),'#8d8874',.12,.012);quad(M.V(5.15,yv-.53,D),M.V(.38,yv-.53,D),M.V(.38,yv-.03,0),M.V(5.15,yv-.03,0),HP,H('#5a4032'));quad(M.V(5.1,yv-.42,D),M.V(.42,yv-.42,D),M.V(.42,yv+.08,.03),M.V(5.1,yv+.08,.03),SN,SOM);
  M.ens(.42,4.7,1461.02,1461.42,D+.01,['pin']);M.b(.42,4.7,D-.02,D,1461.02,1461.42,PT,'#c9a51c');fin(()=>{for(let j=0;j<24;j++){const u=.42+j*4.7/24;quad(M.V(u+4.7/24,1461.02,D),M.V(u,1461.02,D),M.V(u+.03,1460.95,D),M.V(u+4.7/24-.03,1460.95,D),PT,H('#d9b21e'))}});
  M.b(1.72,2.2,.86,.9,1460.62,1460.95,HP,'#3a2a22');M.ens(1.74,2.16,1460.63,1460.94,.905,['pin2']);M.ens(.62,.98,1460.78,1460.98,.95,['cad']);M.ens(4.0,.98,1460.78,1460.98,.95,['sou']);
  for(const u of[.45,4.95]){for(let j=0;j<1;j++){const q=[M.V(u,1460.3,.02),M.V(u+.12,1460.3,.02),M.V(u+.12,yv-.58,D-.08),M.V(u,yv-.58,D-.08)],w=q.map(p=>[p[0],p[1]+.16,p[2]]);quad(q[1],q[0],q[3],q[2],HP,H(BRUN));quad(w[0],w[1],w[2],w[3],HP,H(BRUN));quad(q[0],w[0],w[3],q[3],HP,H(BRUN));quad(w[1],q[1],q[2],w[2],HP,H(BRUN))}M.b(u,.12,0,.1,1460.25,yv-.05,HP,BRUN)}
  // balcon : dalle de béton, fer forgé à volutes
  const y=1463.95,u0=.42,l=4.6,E=1.1,F=H(NOIR);M.b(u0,l,0,E,y-.2,y,PT,'#aaa496');neige(M,u0+.05,l-.1,.04,E-.1,y,.09);M.b(u0,l,E-.05,E-.02,y+.96,y+1.0,PT,F);M.b(u0,l,E-.05,E-.02,y+.06,y+.09,PT,F);for(const u of[u0,u0+1.25,u0+2.4,u0+3.5,u0+l-.03])M.b(u,.03,E-.05,E-.02,y,y+1.0,PT,F);
  fin(()=>{const n=18,e=l/n;for(let j=0;j<n;j++){const u=u0+e*(j+.5),s=j%2?1:-1;vol(M,u,y+.74,.115,E-.035,s,F);vol(M,u,y+.5,.115,E-.035,-s,F);vol(M,u,y+.26,.115,E-.035,s,F)}});
  for(const u of[u0,u0+l-.03]){M.b(u,.03,0,E-.03,y+.96,y+1.0,PT,F);M.b(u,.03,0,E-.03,y+.06,y+.09,PT,F);fin(()=>{for(let k=.12;k<E-.1;k+=.12)M.b(u+.005,.016,k,k+.016,y+.08,y+.97,PT,F)})}
  // parabole sur le balcon, descentes, coffret, compteur, enseignes
  tube([M.V(.75,y,E-.1),M.V(.75,1466.6,E-.1)],.02,'#9a9b9a');fin(()=>{const n=18,q=(a,R,e)=>M.V(.75+Math.cos(a)*R,1466.5+Math.sin(a)*R,E+.02+e-Math.sin(a)*R*.25);for(let j=0;j<n;j++){const a=j/n*6.283,e=(j+1)/n*6.283;quad(q(e,.44,0),q(a,.44,0),q(a,.24,-.09),q(e,.24,-.09),PT,H('#a8a69e'));quad(q(e,.24,-.09),q(a,.24,-.09),q(a,.001,-.12),q(e,.001,-.12),PT,H('#9d9b94'))}M.b(.74,.02,E,E+.55,1466.15,1466.17,PT,'#6a6b6c')});
  tube([M.V(4.62,1468.9,.45),M.V(4.62,1468.5,.2),M.V(4.62,1468.2,.07),M.V(4.62,1464.0,.07)],.05,'#c9bfa4');tube([M.V(5.0,1463.7,.6),M.V(5.4,1463.68,.3),M.V(5.45,1463.5,.07),M.V(5.45,1459.3,.07)],.05,'#d5d0c4');tube([M.V(5.45,1459.3,.07),M.V(5.45,1458.0,.07)],.056,'#5a4236');tube([M.V(-.35,K.yR(...M.at(.3,.4))-.1,.58),M.V(L+.1,K.yR(...M.at(L-.3,.4))-.1,.58)],.07,'#a49a84',1);
  M.b(5.02-.12,.42,.01,.1,1459.25,1460.25,HP,'#5b3a2a');fin(()=>M.b(5.06,.1,.1,.108,1459.55,1460.05,PT,[.02,.02,.02]));M.b(5.12,.2,0,.1,1461.65,1462.25,PT,'#cfcabf');
  M.b(4.56,.92,.02,.07,1462.42,1463.02,HP,'#4a2a26');M.ens(4.57,.9,1462.43,1463.01,.075,['proxi']);
  // caisson lumineux perpendiculaire au mur
  {const u=.5,q=(k,y)=>M.V(u,y,k),r=(k,y)=>M.V(u+.14,y,k);M.b(u,.14,.12,.46,1462.3,1462.96,PT,'#d8d3c4');SG.push([q(.13,1462.32),q(.45,1462.32),q(.45,1462.94),q(.13,1462.94),['kodak']].map((v,i)=>i<4?[v[0]-M.D[0]*.004,v[1],v[2]-M.D[1]*.004]:v));SG.push([r(.45,1462.32),r(.13,1462.32),r(.13,1462.94),r(.45,1462.94),['kodak']].map((v,i)=>i<4?[v[0]+M.D[0]*.004,v[1],v[2]+M.D[1]*.004]:v));fin(()=>{for(const y of[1462.45,1462.8])M.b(u+.05,.04,0,.12,y,y+.03,PT,'#6d6a62')})}
  faces.pommeRue(K,X,M);faces.pommePlace(K,X,m(1));M.b(1.5,2.2,0,.55,sol-.6,sol+.02,PT,'#a29883',sol-.6,sol+.1);
  // souches : brique, puis enduit clair
  const ch=(x,z,w,y1,k)=>{const cu=M.D,o=M.o,y0=K.yR(x,z)-.5,p=(a,c)=>[x+cu[0]*a+o[0]*c,z+cu[1]*a+o[1]*c];box0(p(w/2,-w/2),[-cu[0],-cu[1]],o,w,w,y0,y1,PL,H(k));fin(()=>{if(k[1]==='8')for(let y=y1-.08;y>y0+.5;y-=.085)box0(p(w/2+.004,-w/2-.004),[-cu[0],-cu[1]],o,w+.008,w+.008,y,y+.012,PT,H('#b9a896'))});for(const a of[-1,1])box0(p(a*(w/2-.06)+.06,-w/2),[-cu[0],-cu[1]],o,.12,w,y1,y1+.2,PL,H(k));box0(p(w/2+.07,-w/2-.07),[-cu[0],-cu[1]],o,w+.14,w+.14,y1+.2,y1+.28,PT,H('#8f897c'));box0(p(w/2+.07,-w/2-.07),[-cu[0],-cu[1]],o,w+.14,w+.14,y1+.28,y1+.42,SN,SOM)};ch(3204.55,-1388.18,.75,1471.15,'#8a4a3a');ch(3205.95,-1386.35,.62,1471.05,'#c9c3b4');
  // pignon nord : auvent de la porte, jambes de force, boîte aux lettres
  const N=m(0),ya=1464.3,t0=1461.2;quad(N.V(2.45,ya-.55,1.35),N.V(-.2,ya-.55,1.35),N.V(-.2,ya,0),N.V(2.45,ya,0),ME,H('#6b5a50'));quad(N.V(-.2,ya-.62,1.35),N.V(2.45,ya-.62,1.35),N.V(2.45,ya-.07,0),N.V(-.2,ya-.07,0),HP,H('#4a3024'));N.b(-.2,2.65,1.31,1.38,ya-.72,ya-.53,HP,BRUN);quad(N.V(2.4,ya-.46,1.33),N.V(-.15,ya-.46,1.33),N.V(-.15,ya+.09,.03),N.V(2.4,ya+.09,.03),SN,SOM);
  for(const u of[.1,2.15]){const q=[N.V(u,1462.85,.02),N.V(u+.13,1462.85,.02),N.V(u+.13,ya-.72,1.2),N.V(u,ya-.72,1.2)],w=q.map(p=>[p[0],p[1]+.18,p[2]]);quad(q[1],q[0],q[3],q[2],HP,H(BRUN));quad(...w,HP,H(BRUN));quad(q[0],w[0],w[3],q[3],HP,H(BRUN));quad(w[1],q[1],q[2],w[2],HP,H(BRUN))}
  N.b(1.75,.28,.01,.13,1462.35,1462.75,PT,'#4a3a2c');faces.pommePignon(K,X,N);
  // terrasse : pilier de pierre à l'angle, lisses de bois, panneaux de direction à son pied
  const A=[3202.35,-1391.1],Z=[3201.75,-1396],l0=Math.hypot(Z[0]-A[0],Z[1]-A[1]),d=[(Z[0]-A[0])/l0,(Z[1]-A[1])/l0],o=[d[1],-d[0]].map(v=>-v),p=(s,k)=>[A[0]+d[0]*s-o[0]*k,A[1]+d[1]*s-o[1]*k],yt=1461.2;
  box0(p(-.05,-.05),d,[-o[0],-o[1]],.5,.5,yt-2.2,yt+1.05,ST,H('#968b76'));box0(p(-.1,-.1),d,[-o[0],-o[1]],.6,.6,yt+1.05,yt+1.13,PT,H('#a59d8e'));box0(p(-.1,-.1),d,[-o[0],-o[1]],.6,.6,yt+1.12,yt+1.24,SN,SOM);
  // parement de pierre jusqu'au couronnement
  for(const[a,c]of[[A,Z],[Z,[3205.4,-1396.3]],[[3205.4,-1396.3],[3206.9,-1393.3]]]){const L=Math.hypot(c[0]-a[0],c[1]-a[1]),e=[(c[0]-a[0])/L,(c[1]-a[1])/L],w=[-e[1],e[0]],o=(w[0]*(3204.3-a[0])+w[1]*(-1393.8-a[1]))>0?[-w[0],-w[1]]:w,x=[a[0]-o[0]*.1,a[1]-o[1]*.1],y=[a[0]+e[0]*L-o[0]*.1,a[1]+e[1]*L-o[1]*.1],r=e[0]*o[1]-e[1]*o[0]>0;box0(r?x:y,r?e:[-e[0],-e[1]],o,L,.14,yt-.85,yt+.02,ST,H('#968b76'));box0(r?x:y,r?e:[-e[0],-e[1]],o,L,.17,yt+.02,yt+.07,PT,H('#a59d8e'))}
  for(const s of[2.3,4.55])box0(p(s,.08),d,[-o[0],-o[1]],.12,.12,yt-.05,yt+1.0,HP,H('#6e4c36'));for(const y of[.18,.5,.82])box(p(.45,.1),d,[-o[0],-o[1]],4.3,.07,yt+y,yt+y+.14,HP,H('#7a563c'));box(p(.45,.06),d,[-o[0],-o[1]],4.3,.16,yt+.98,yt+1.03,HP,H('#7a563c'));box(p(.45,.06),d,[-o[0],-o[1]],4.3,.16,yt+1.02,yt+1.1,SN,SOM);
  {const q=[3201.35,-1393.2],e=[-.35,.937],n=[-.937,-.35],g=K.hAt(...q);box0([q[0]-.05,q[1]-.05],[1,0],[0,1],.1,.1,g-.3,g+2.75,HP,H('#5a3226'));for(let i=0;i<8;i++){const y=g+2.68-i*.17,w=.62,P=(s,yy)=>[q[0]+e[0]*s+n[0]*.075,yy,q[1]+e[1]*s+n[1]*.075];box([q[0]-e[0]*w+n[0]*.04,q[1]-e[1]*w+n[1]*.04],e,n,w*2,.03,y-.145,y,HP,H('#4c2a20'));SG.push([P(-w,y-.143),P(w,y-.143),P(w,y-.002),P(-w,y-.002),['fl',i]])}}
 }};
 const X2={...X,ensV:(a,b,c,d,n)=>SG.push([a,b,c,d,n]),lanterne:K.lanterne,choc:(M,p,y0,y1)=>{for(let i=1;i<p.length;i++)CHOCS.push([...M.at(...p[i-1]),...M.at(...p[i]),y0,y1,outil.ete?1:0])},vol,para:PARA,chai:CHAI,ete:f=>{outil.ete=ETEQ;f();outil.ete=null},pots:(M,u,w,k,y,r)=>{for(let j=0,n=Math.max(2,Math.round(w/.3));j<n;j++){const p=M.at(u+w*(j+.5)/n,k);POTS.push([p[0],p[1],y,...(Array.isArray(r)?r:[.5,.28,FL[r?1:j%4]])])}}};
 for(const f of[boulevard,ginette,escapade,murs17,...BE.map(b=>b.maisons)])Object.assign(G,f(K,X2,m));
 for(const[a,b]of[['vn_loges','ud_velux'],['mairie','zh_mairie'],['ginouest','zh_ginouest'],['ginest','zh_ginest'],['g_creme','zh_creme'],['c787','zh_787'],['kroute','zh_jardin257'],['f1397','zh_1397'],['c2365','zh_2365'],['n1404','zh_1404'],['sideral','zh_2320'],['zb_2275','zi_rampe'],['n2424','zi_parc'],['va_2212','vg_ouest'],['vf_garage','vg_lacet'],['vf_garage','wb_clotures'],['ve_blanc','vg_est'],['vs_chapelle','vg_centre'],['vt_panneaux','vg_1220'],['ve_miel','wa_garages'],['ve_sapins','wa_portillon'],['vu_atelier','wa_baies'],['vq_blanc','wd_planches'],['vq_abri','yc_abri'],/*x*/['vs_chapelle','xa_chapelle'],['vt_refuge','xa_refuge'],['vs_precision','xa_commerces'],['vs_precision','xa_carrefour'],['vq_blanc','xe_parking'],['vq_blanc','xe_mur'],['vq_blanc','xe_carriere'],['vq_blanc','xe_jardinieres'],['vq_blanc','xe_blanc'],['vq_escalier','xe_parapets'],/*x*/['vl_verre','xc_roches'],/*x*/['vu_gypaete','xd_gypaete'],['vu_gypaete','xd_haut'],['vt_panneaux','xd_panneaux'],['vt_schiste','xd_schiste'],['vy_loges','xd_loges'],['vv_moellons','uc_route'],['vv_moellons','xd_bas'],['vv_oculus','xd_parking'],['vq_blanc','wd_ouest'],['vy_eden','wd_eden'],['vy_eden','wd_avenue'],['vs_long','wd_cadres'],['vy_long','wd_bandes'],['vy_brun','wd_brun'],['vs_authentique','wc_talus'],['vs_authentique','wc_emily'],['vq_lagopede','wc_lagopede'],['vr_residence','wc_jardinieres'],['vs_chapelle','wc_bornes'],['vj_parking','wc_tertre'],['vr_barre','wc_barre'],['vs_authentique','ua_730'],['vh_verts','ua_1051'],['vs_chapelle','ua_689'],['vr_angle','wc_angle'],['vx_valbergan','xb_veranda'],['va_2212','xb_bardeaux'],['vs_poteaux','xb_terrasse'],['zk_2400','recoin'],...sect('apres')]){const v=G[a];if(!v||!G[b])throw Error('façade absente '+a+' '+b);G[a]=()=>{v();G[b]()}}
 {const r=G.g_resto;G.g_resto=()=>{r();G.resto_nord()}}{const v=G.veranda;G.veranda=()=>{v();sud17(K,X2,m);abords(K,X2,m);be_ruelles.vieux(K,X2)}}
 G[b.mb]?.()}
