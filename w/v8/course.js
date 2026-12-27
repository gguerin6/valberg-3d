// Vie du terrain des Launes : départ à la grille, adversaires, commissaires, public, juges de trial
import*as T from'three';import{mergeGeometries}from'three/examples/jsm/utils/BufferGeometryUtils.js';import{machine}from'./motos2.js';import{REG}from'./reglages.js';
const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),wrap=a=>{a=(a+Math.PI)%(Math.PI*2);return(a<0?a+Math.PI*2:a)-Math.PI};
export const TOURS=3,LIVREES=['#1443a6','#1d8a4a','#e0a516','#d6491a','#7a4aa0'],NOMS=['bleu','vert','jaune','orange','violet'];
export function makeCourse({TR,S,F,mat,sc,Hh,surf,mobile,paintG,ui,SN,gerbe}){const A=TR.A,L=A.L,N=mobile?3:5,G=new T.Group();sc.add(G);G.visible=false;
 // vitesse tenable partout sur la piste : virages relevés, puis freinage et relance
 const n=Math.round(L/2),V=[],K=[];for(let i=0;i<n;i++){let k=0;for(let j=-2;j<=2;j++)k+=Math.abs(A.at((i+j)*2).k);K.push(k/5);V.push(cl(Math.sqrt(11.5/Math.max(.004,k/5)),6.2,17.5))}for(let q=0;q<2;q++){for(let i=n*2-1;i>=0;i--){const a=i%n,b=(i+1)%n;V[a]=Math.min(V[a],Math.sqrt(V[b]**2+2*6.5*2))}for(let i=0;i<n*2;i++){const a=(i+1)%n,b=i%n;V[a]=Math.min(V[a],Math.sqrt(V[b]**2+2*5.2*2))}}
 const vit=s=>V[((Math.round(s/2)%n)+n)%n];
 // motos allégées : un appel pour les plastiques teintés, un pour le reste
 const g=machine('cross',mobile,1),mk=q=>{const m=new T.InstancedMesh(q,mat,N);m.frustumCulled=false;m.castShadow=m.receiveShadow=true;G.add(m);return m},corps=mk(g.G.ch),plast=mk(g.G.pl);for(let i=0;i<N;i++){plast.setColorAt(i,new T.Color(LIVREES[i]))}
 const LK=LIVREES.map(c=>F.look('mx',{z:1+[24,5,88,33,61][LIVREES.indexOf(c)]/1000,v:'#e4e6e8',w:c,g:c,c:c,acc:['casque','visiere']})),R=[];let go=0,grille=0,fini=0,cla=[];
 const place=i=>(i-(N>>1)-.0)*1.42+(i>=(N+1>>1)?1.42:0),lane=()=>((N+1>>1)-(N>>1))*1.42;// une case reste libre pour le joueur
 const neuf=()=>{R.length=0;fini=0;cla=[];grille=1;go=0;for(let i=0;i<N;i++)R.push({i,s:TR.dep,lat:place(i),l0:(i-(N-1)/2)*1.05,v:0,y:null,vy:0,air:0,th:0,ro:0,q:.90+.035*((i*7)%5),t:0,cr:0,cp:.3,re:.10+.05*((i*3)%4)});G.visible=true};
 const M=new T.Matrix4(),Q=new T.Quaternion(),E=new T.Euler(0,0,0,'YXZ'),P3=new T.Vector3(),U1=new T.Vector3(1,1,1);
 const rang=()=>{const a=S.tours*L+((S.ps-TR.dep+L)%L);let r=1;for(const o of R)if(o.s-TR.dep>dj)r++;return r};let dj=0;
 const pas=(dt,sj)=>{dj=sj;if(S.att>0){grille=1}else if(!go){go=1}if(go)grille=Math.max(0,grille-dt*5);const niv=[.86,.97,1.07][REG.aide]??.95;
  for(const o of R){if(o.cr>0){o.cr-=dt;o.v=Math.max(0,o.v-9*dt);if(o.cr<=0)o.v=3}
   else if(go){if((o.re-=dt)<0){const ec=o.s-TR.dep-sj,rb=1-cl(ec/220,-.10,.12);let v=vit(o.s+o.v*.35)*o.q*niv*rb;
     // ne pas percuter celui de devant : lever le pied ou se décaler
     let l=cl(o.l0+A.at(o.s+8).k*28,-3,3);const evite=(s,la,vv)=>{const d=((s-o.s)%L+L*1.5)%L-L/2;if(d>0&&d<5.5&&Math.abs(la-o.lat)<.95){if(d<2.4)v=Math.min(v,vv*.96);l=la+(o.lat>=la?1.25:-1.25)}};for(const p of R)if(p!==o)evite(p.s,p.lat,p.v);if(S.pl!=null)evite(S.ps,S.pl,S.u);
     l=cl(l,-3.3,3.3);if(!o.air)o.v+=cl(v-o.v,-7*dt,(o.v<8?6.8:4.6)*dt);o.lat+=cl(l-o.lat,-1.5*dt,1.5*dt)*Math.min(1,o.v/5)}}
   o.s+=o.v*dt;const c=A.at(o.s),x=c.x+c.dz*o.lat,z=c.z-c.dx*o.lat,ya=Math.atan2(c.dx,c.dz),ga=Hh(x-c.dx*.72,z-c.dz*.72),gf=Hh(x+c.dx*.74,z+c.dz*.74),y=(ga+gf)/2,pe=Math.atan2(gf-ga,1.46);
   if(o.y==null)o.y=y;if(o.air){o.vy-=9.81*dt;o.y+=o.vy*dt;o.t+=dt;if(o.y<=y){o.air=0;o.cp=Math.min(1,.35+Math.max(0,-o.vy)*.09);o.y=y;if(o.t>.4&&Math.hypot(x-S.x,z-S.z)<60)gerbe(x,z,-c.dx,-c.dz,1.6,.5)}}
   else{const vy=o.v*Math.sin(o.pe??pe);if(y<o.y+vy*dt-9.81*dt*dt-.012&&vy>1.1&&o.v>5){o.air=1;o.t=0;o.vy=Math.min(vy,5.4);o.y+=o.vy*dt}else o.y=y}
   if(!o.air)o.pe=pe;o.th+=((o.air?cl(Math.atan2(o.vy,Math.max(4,o.v))*.7,-.5,.6):pe)-o.th)*Math.min(1,dt*(o.air?5:18));const ro=cl(-Math.atan(c.k*o.v*o.v/9.81)*.95,-.72,.72);o.ro+=(ro*(o.air?.5:1)-o.ro)*Math.min(1,dt*7);o.cp+=((o.air?.30:.12+Math.min(.3,Math.abs(pe)*.5))-o.cp)*Math.min(1,dt*4);o.x=x;o.z=z;o.ya=ya;
   if(!o.air&&o.v>5&&Math.random()<dt*7&&Math.hypot(x-S.x,z-S.z)<70)gerbe(x-c.dx*.8,z-c.dz*.8,-c.dx+(Math.random()-.5)*.5,-c.dz+(Math.random()-.5)*.5,1.6+o.v*.08,.55,c.dx*o.v*.3,c.dz*o.v*.3);
   // contact avec le joueur : épaule contre épaule
   if(!(S.crash>0)&&go){const dx=S.x-x,dz=S.z-z,al=dx*c.dx+dz*c.dz,lt=dx*c.dz-dz*c.dx;if(Math.abs(al)<1.5&&Math.abs(lt)<.62&&Math.abs(S.y-.7-o.y)<1.1){const s=Math.sign(lt)||1,p=(.62-Math.abs(lt))*.5;S.x+=c.dz*s*p;S.z-=c.dx*s*p;o.lat-=s*p;S.vx+=c.dz*s*.7;S.vz-=c.dx*s*.7;if(!(o.tc>0)){o.tc=.6;SN.boum(.18)}}o.tc=(o.tc||0)-dt}
   if(o.s-TR.dep>=TOURS*L&&!o.f){o.f=1;cla.push(o.i)}}
  // dessin
  let k=0;for(const o of R){E.set(-o.th,o.ya,o.ro);Q.setFromEuler(E);M.compose(P3.set(o.x,o.y,o.z),Q,U1);corps.setMatrixAt(k,M);plast.setMatrixAt(k,M);k++;const as=!o.air&&Math.abs(o.ro)>.34;F.met(o.x,o.y,o.z,o.ya,-o.th,o.ro,1,as?'mxv':'mx',as?.5+.5*cl(o.ro/.7,-1,1):cl(o.cp,0,1),LK[o.i])}
  corps.instanceMatrix.needsUpdate=plast.instanceMatrix.needsUpdate=true;barre.rotation.x=(1-grille)*1.45;
  let b=1e9,bv=0;for(const o of R){const d=Math.hypot(o.x-S.x,o.z-S.z);if(d<b){b=d;bv=o.v}}SN.riv&&SN.riv(go||S.att>0?cl(.16/(1+b*b*.006),0,.13):0,.55+bv/17)};
 // barrière de départ basculante, une case par pilote
 const barre=new T.Group();{const c=A.at(TR.dep+1.25),l=[],w=(N+1)*1.42;for(let i=0;i<=N;i++){const x=(i-N/2)*1.42;for(const e of[-.52,.52])l.push(paintG(new T.CylinderGeometry(.018,.018,.50,8).translate(x+e,.25,0),'#d9dcde'));for(const y of[.10,.30,.50])l.push(paintG(new T.CylinderGeometry(.018,.018,1.06,8).rotateZ(Math.PI/2).translate(x,y,0),y>.4?'#d6281e':'#d9dcde'))}l.push(paintG(new T.CylinderGeometry(.03,.03,w,8).rotateZ(Math.PI/2),'#5a6064'));const m=new T.Mesh(mergeGeometries(l),new T.MeshLambertMaterial({vertexColors:true}));m.castShadow=true;barre.add(m);const lat=lane()/2-0;const q=(N%2?.71:.71)-(N%2?.71:0);barre.rotation.order='YXZ';barre.position.set(c.x+c.dz*(place(0)+place(N-1))/2,Hh(c.x,c.z)+.03,c.z-c.dx*(place(0)+place(N-1))/2);barre.rotation.y=Math.atan2(c.dx,c.dz);G.add(barre)}
 /* ---------- public et commissaires ---------- */
 const PU=[],dr=(s,l,an,lk,o={})=>{const c=A.at(s),x=c.x+c.dz*l,z=c.z-c.dx*l;PU.push({x,z,y:Hh(x,z),ya:Math.atan2(-c.dz*l,c.dx*l),an,lk,u:PU.length*.37,sc:.94+.12*((PU.length*37%10)/10),...o})};
 const LE=F.LK.ete,JA=F.look('rando',{v:'#e8c21a',w:'#e8c21a',p:'#2f4059',c:'#e8c21a',J:0,acc:['casquette']}),nP=mobile?16:46;
 for(let i=0;i<nP;i++){const f=TR.F[[0,5,8,1][i%4]]||TR.F[0],s=f.s0+(i*3.7)%(f.L+8)-2,l=(i%3?1:-1)*(TR.HW+5.6+((i*5)%7)*.42);dr(s,l,['debout','parle','ecoute','poches','tel'][i%5],LE[i*5%LE.length])}
 const CM=[];for(const f of[TR.F[0],TR.F[2],TR.F[5],TR.F[8],TR.F[9]].filter(Boolean)){dr(f.s0-3,-(TR.HW+2.6),'signal',JA,{co:1,s:f.s0});CM.push(PU.at(-1))}
 const JU=TR.S.map((z,i)=>{const c=TR.B.at(z.s+Math.min(6,z.d/2)),l=3.9,x=c.x+c.dz*l,z_=c.z-c.dx*l;return{x,z:z_,y:Hh(x,z_),ya:Math.atan2(-c.dz,c.dx),i}});
 // drapeaux jaunes agités quand un pilote est à terre plus loin
 const dg=new T.PlaneGeometry(.56,.44,8,4).translate(.30,0,0),dm=new T.InstancedMesh(dg,new T.MeshLambertMaterial({color:'#f0d21c',side:T.DoubleSide}),CM.length);dm.frustumCulled=false;G.add(dm);
 let tp=0;const public_=(dt,mode)=>{tp+=dt;const loin=mobile?90:170;if(mode==='cross'){let k=0;for(const p of PU){const d=Math.hypot(p.x-S.x,p.z-S.z);const al=p.co&&(S.crash>0&&d<90||R.some(o=>o.cr>0&&Math.hypot(o.x-p.x,o.z-p.z)<90));if(p.co){const w=al?Math.sin(tp*9):-.2;E.set(0,p.ya+w*.7,al?.9:-1.1);Q.setFromEuler(E);M.compose(P3.set(p.x+Math.cos(p.ya)*-.30,p.y+(al?1.75:.95),p.z+Math.sin(p.ya)*.30),Q,U1);dm.setMatrixAt(k++,M)}if(d>loin)continue;const e=d<26&&!p.co;let ya=p.ya;if(d<45)ya+=cl(wrap(Math.atan2(S.x-p.x,S.z-p.z)-ya),-.9,.9);F.met(p.x,p.y,p.z,ya,0,0,p.sc,p.co?(al?'signal':'debout'):e&&(p.u*7|0)%2?'bravo':p.an,tp*(e?.9:.11)+p.u,p.lk)}dm.instanceMatrix.needsUpdate=true}
  else for(const j of JU){const d=Math.hypot(j.x-S.x,j.z-S.z);if(d>loin)continue;const z=TR.S[j.i],a=S.zo===z,f=z.f||0,le=a&&f>0&&S.doigt>0;F.met(j.x,j.y,j.z,d<14?Math.atan2(S.x-j.x,S.z-j.z):j.ya,0,0,1,le?'signal':'debout',le?.1:tp*.1+j.i*.3,JA);if(!(j.i%2)&&d<90)for(let q=0;q<3;q++){const x=j.x+(q-1)*1.1,zz=j.z+.9;F.met(x,Hh(x,zz),zz,Math.atan2(S.x-x,S.z-zz),0,0,.95+.05*q,a&&q===1&&S.u>1?'bravo':['parle','ecoute','poches'][q],tp*.13+q*.3,LE[(j.i*3+q)%LE.length])}}};
 const maj=(dt,mode,sj)=>{F.debut(0);if(mode==='cross'){G.visible=true;pas(dt,sj);public_(dt,mode)}else if(mode==='trial'){G.visible=false;public_(dt,mode)}else G.visible=false;ui.foule0?.()};
 const cache=()=>{G.visible=false;F.vide(0);SN.riv&&SN.riv(0,1)};
 return{neuf,maj,cache,rang,lane:()=>place(N>>1)-0,R,N,get cla(){return cla},V,L,caseJ:(()=>{const p=[...Array(N).keys()].map(place).sort((a,b)=>a-b);for(let i=1;i<p.length;i++)if(p[i]-p[i-1]>2)return(p[i]+p[i-1])/2;return p.at(-1)+1.42})()}}
