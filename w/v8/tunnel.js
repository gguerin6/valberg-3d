// Tunnel des deux tapis de Garibeuil, l'hiver (l'été, ete.js dessine le sien) : toile translucide sur arceaux, deux entrées noires, neige sur le dessus.
import*as T from'three';
export function tunnelHiver(tapis,hAt){const g0=new T.Group(),a=tapis[0],b=tapis[1],V=(x,y,z)=>new T.Vector3(x,y,z);let q0=7;const rn=()=>(q0=q0*16807%2147483647)/2147483647;
 const A=V((a[0][0]+b[0][0])/2,0,(a[0][1]+b[0][1])/2),B=V((a.at(-1)[0]+b.at(-1)[0])/2,0,(a.at(-1)[1]+b.at(-1)[1])/2),L=A.distanceTo(B),t=B.clone().sub(A).normalize(),s=V(t.z,0,-t.x),R=2.25,h=d=>hAt(A.x+t.x*d,A.z+t.z*d);
 const sm=d=>{let y=0;for(const o of[-8,-4,0,4,8])y+=h(Math.max(0,Math.min(L,d+o)))/5;const q=A.clone().addScaledVector(t,d);q.y=y+.1;return q};
 const nappe=(m0,m1,M,r0,dy,cl)=>{const pos=[],col=[],ix=[],N=Math.round(L/1.1);for(let i=0;i<=N;i++){const q=sm(4+(L-9)*i/N);for(let m=0;m<=M;m++){const x=Math.PI*(m0+(m1-m0)*m/M),r=r0*(1+(i%2?.018:0));pos.push(q.x+s.x*Math.cos(x)*r,q.y+Math.sin(x)*r*.98+dy,q.z+s.z*Math.cos(x)*r);col.push(...cl(i,m/M));if(i&&m){const c=i*(M+1)+m;ix.push(c-M-2,c-M-1,c-1,c-1,c-M-1,c)}}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setIndex(ix);g.computeVertexNormals();const m=new T.Mesh(g,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}));m.castShadow=m.receiveShadow=true;g0.add(m)};
 nappe(0,1,14,R,-.05,i=>{const e=(i%2?.60:.48)+.06*rn();return[e*.97,e,e*1.03]});
 nappe(.30,.70,7,R+.10,-.03,(i,u)=>{const e=.80+.06*rn();return[e*.98,e,e*1.03]});
 for(const[d,r1]of[[3.7,2.75],[L-5.2,2.45]]){const q=sm(d),sh=new T.Shape();sh.absarc(0,0,r1,0,Math.PI);sh.absarc(0,0,1.95,Math.PI,0,true);const m=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:.35,bevelEnabled:false,curveSegments:18}),new T.MeshLambertMaterial({color:'#17191b'}));m.rotation.y=Math.atan2(t.x,t.z);m.position.set(q.x,q.y-.05,q.z);m.castShadow=true;g0.add(m)}
 return g0}
