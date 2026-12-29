import*as T from'three';import{Ld,DET}from'./allege.js';
// Pièces de façade et de toit d'Astra (lot 9) : volets, fenêtres, portes, balcons, cheminées… posées d'après la liste de chalet.js, seulement sur les dalles affichées en version de près
export function pieces({PV,L,gr}){
 for(const k of[0,1,2])for(const n of['volet_barres','volet_lames','volet_z']){if(!PV.GE[n+k])continue;PV.miroir(n+k);PV.GE[n+'m'+k]=PV.GE[n+k+'m'];PV.J[n+'m'+k]=PV.J[n+k]}
 const N=new Map();for(const p of L)N.set(p.n,(N.get(p.n)||0)+1);const TY=[...N.keys()],F={},E=new Float32Array(L.length*16),C=new Float32Array(L.length*3),Q=new Uint8Array(L.length);
 // distance d'effacement des plus petites
 const FIN={lanterne:70,lanterne_potence:110,debord_toit:140,chaine_angle:260,console_bois:90,arret_neige:120,descente:110,gouttiere:130,store_bras:120};const fin=TY.map(n=>(FIN[n]||1e4)**2);
 L.forEach((p,i)=>{const e=p.e;E.set([e[0],e[1],e[2],0,e[3],e[4],e[5],0,e[6],e[7],e[8],0,e[9],e[10],e[11],1],i*16);C.set(p.c,i*3);Q[i]=TY.indexOf(p.n)});L.length=0;
 // tas de bois : obstacle ; lanternes : lumière et verre allumé la nuit
 const murs=[],lan=[];for(let i=0;i<Q.length;i++){const n=TY[Q[i]],o=i*16,x=E[o+12],y=E[o+13],z=E[o+14];if(n==='tas_bois'){const u=[E[o],E[o+2]],v=[E[o+8],E[o+10]],q=[[-1,0],[1,0],[1,.46],[-1,.46]].map(([a,b])=>[x+u[0]*a+v[0]*b,z+u[1]*a+v[1]*b]);q.forEach((a,k)=>{const b=q[(k+1)%4];murs.push([...a,...b,y-.5,y+1.3])})}else if(n==='lanterne'||n==='lanterne_potence'){const v=n==='lanterne'?[.2,.1]:[.55,.3];C[i*3+2]=.5;lan.push([x+E[o+8]*v[0],y+v[1],z+E[o+10]*v[0]])}}
 const M=TY.map(n=>[0,1,2].map(k=>{const q=PV.inst(n+k,Math.min(N.get(n),k?1500:250),0,k<2||/balcon|chem|tas|store_ba|poteau_bois/.test(n),1);q.name=n;q.userData.n=n+k;gr.add(q);return q}));
 const place=(t,k,n)=>{const q=M[t][k],a=n*2|0,m=new T.InstancedBufferAttribute(new Float32Array(a*16),16),c=new T.InstancedBufferAttribute(new Float32Array(a*3),3);m.array.set(q.instanceMatrix.array);c.array.set(q.instanceColor.array);m.setUsage(T.DynamicDrawUsage);c.setUsage(T.DynamicDrawUsage);q.instanceMatrix=m;q.instanceColor=c;q.dispose()};
 let sg=-1,px=1e9,py=0,pz=0,pf=0;const S={murs,lan,types:N,n:Q.length,E,Q,TY,vus:0,M,maj(cam){const p=cam.position,f=PV.foc;if(sg===DET.n&&Math.abs(p.x-px)+Math.abs(p.y-py)+Math.abs(p.z-pz)<1.5&&Math.abs(f-pf)<.03)return;sg=DET.n;px=p.x;py=p.y;pz=p.z;pf=f;
  const c=M.map(()=>[0,0,0]);S.vus=0;
  for(const z of Ld){if(z.l||!z.ids)continue;for(let h=0;h<z.ids.length;h+=2)for(let i=z.ids[h];i<z.ids[h+1];i++){const o=i*16,x=E[o+12]-px,y=E[o+13]-py,w=E[o+14]-pz,d=(x*x+y*y+w*w)*f*f,t=Q[i];if(d>fin[t])continue;const k=d<150?0:d<1900?1:2,n=c[t][k]++;let m=M[t][k];if(n>=m.instanceMatrix.count)place(t,k,n);const A=m.instanceMatrix.array,G=m.instanceColor.array;for(let q=0;q<16;q++)A[n*16+q]=E[o+q];G[n*3]=C[i*3];G[n*3+1]=C[i*3+1];G[n*3+2]=C[i*3+2];S.vus++}}
  M.forEach((l,t)=>l.forEach((m,k)=>{const n=c[t][k];m.count=n;m.visible=n>0;if(n)for(const a of[m.instanceMatrix,m.instanceColor]){a.clearUpdateRanges();a.addUpdateRange(0,n*a.itemSize);a.needsUpdate=true}}))}};
 return S}
