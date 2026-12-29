// Dameuses (modèle d'Astra) : l'hiver, pistes fermées (soir et petit matin), deux engins en décalé vont et viennent sur la piste la plus proche. De jour, rien : on ne sait pas où elles sont garées.
import*as T from'three';import{chemin}from'./circuit.js';
const TAU=Math.PI*2,cl=(v,a,b)=>Math.max(a,Math.min(b,v));
export const ferme=h=>h>=17.5||h<7.5;
export function dameuses({sc,O,PV,GL,surf,arbre,route,murs,cam}){
 if(!PV.GE.dameuse_c0||location.hash==='#s11')return null;
 const G=new T.Group();G.visible=false;sc.add(G);const N=2,C=[0,1,2].map(i=>PV.inst('dameuse_c'+i,N)),B=[0,1,2].map(i=>PV.inst('dameuse_t'+i,N,0));G.add(...C,...B);
 const dh=O.runs.filter(r=>r.type==='downhill'&&r.l.length>2),pen=(a,b)=>Math.abs(surf(a.x,a.z)-surf(b.x,b.z))/Math.max(1,Math.hypot(a.x-b.x,a.z-b.z));
 const E=8.6; // écart à l'axe à garder libre, second engin compris
 const libre=(c,s)=>{const p=c.at(s),q=c.at(s+3);if(pen(p,q)>.36||GL.rel(p.x,p.z)>.05)return false;for(const l of[-E,-4,0,4,E]){const x=p.x+p.dz*l,z=p.z-p.dx*l;if(arbre&&arbre(x,z,2.3)||route(x,z)<2.5)return false}const w=murs&&murs();if(w)for(const u of[0,3])for(let l=-8.4;l<=8.5;l+=2.1){const o=c.at(s+u),x=o.x+o.dz*l,z=o.z-o.dx*l;if(w.un(x,z,surf(x,z)+.6,1.9))return false}return true};
 let cir=null,s=0,att=0,tt=0;const D=O.engins=[];
 const cherche=c=>{let b=null,bd=420;for(const r of dh){let near=1e9;for(const p of r.l)near=Math.min(near,Math.hypot(p[0]-c.x,p[1]-c.z));if(near>520)continue;const k=GL.trace(r);if(k.L<140)continue;for(let q=15;q<k.L-15;q+=15){const p=k.at(q),d=Math.hypot(p.x-c.x,p.z-c.z);if(d<bd&&libre(k,q)){bd=d;b=[k,q]}}}
  if(!b)return null;const[k,q]=b;let a=q,z=q;while(a>12&&q-a<260&&libre(k,a-6))a-=6;while(z<k.L-12&&z-q<260&&libre(k,z+6))z+=6;if(z-a<70)return null;
  const P=[],m=(u,l)=>{const p=k.at(u);P.push([p.x+p.dz*l,p.z-p.dx*l])},R=2.7;for(let u=a+8;u<z-8;u+=3)m(u,R);for(let i=1;i<8;i++){const t=i/8*Math.PI;m(z-8+Math.sin(t)*R*1.6,Math.cos(t)*R)}for(let u=z-8;u>a+8;u-=3)m(u,-R);for(let i=1;i<8;i++){const t=i/8*Math.PI;m(a+8-Math.sin(t)*R*1.6,-Math.cos(t)*R)}P.push(P[0].slice());return chemin(P,true)};
 const M=new T.Matrix4(),Q=new T.Quaternion(),EU=new T.Euler(0,0,0,'YXZ'),U1=new T.Vector3(1,1,1),V=new T.Vector3();
 const maj=(dt,c,ete,S)=>{const on=!ete&&ferme(O.heure??12);O.damOn=on;O.arret=on&&(O.heure>=18||O.heure<7.5);
  if(on&&(att-=dt)<0){att=3;let loin=1e9;if(cir)for(let q=0;q<cir.L;q+=20){const p=cir.at(q);loin=Math.min(loin,Math.hypot(p.x-c.x,p.z-c.z))}if(loin>560){cir=cherche(c);s=cir?cir.L*.3:0}}
  if(!on||!cir){G.visible=false;D.length=0;if(!on)cir=null;return}
  G.visible=true;tt+=dt;const v=2.9;s+=v*dt;PV.chenille(v*dt);const n=[0,0,0];D.length=0;
  for(let i=0;i<N;i++){const ext=i?3.7:0,A=u=>{const p=cir.at(((u%cir.L)+cir.L)%cir.L);return[p.x+p.dz*ext*K,p.z-p.dx*ext*K]},K=1,u=s-i*13,f=A(u+2),b=A(u-2);let x=(f[0]+b[0])/2,z=(f[1]+b[1])/2;const ya=Math.atan2(f[0]-b[0],f[1]-b[1]),sn=Math.sin(ya),cs=Math.cos(ya),h=(a,l)=>surf(x+sn*a+cs*l,z+cs*a-sn*l),a=h(2.1,1.45),d=h(2.1,-1.45),e=h(-2.1,1.45),g=h(-2.1,-1.45),y=(a+d+e+g)/4+.01;
   EU.set(-Math.atan2((a+d-e-g)/2,4.2),ya,Math.atan2((a+e-d-g)/2,2.9));M.compose(V.set(x,y,z),Q.setFromEuler(EU),U1);const q=PV.niv(Math.hypot(x-cam.position.x,y-cam.position.y,z-cam.position.z),1.5),j=n[q]++;C[q].setMatrixAt(j,M);B[q].setMatrixAt(j,M);C[q].geometry.attributes.et.setXYZW(j,1,0,Math.sin(tt*8+i*2)>.1?1:0,.12);
   D.push({x,y,z,fx:sn,fz:cs});
   if(S&&S.on&&S.x!=null&&S.choc){const dx=S.x-x,dz=S.z-z,al=dx*sn+dz*cs,lt=dx*cs-dz*sn,px=4.5+.35-Math.abs(al),py=2.15+.35-Math.abs(lt);if(px>0&&py>0&&S.y<y+3&&S.y>y-2){const la=py<px;S.choc(null,la?Math.sign(lt)*cs:Math.sign(al)*sn,la?-Math.sign(lt)*sn:Math.sign(al)*cs,la?py:px,sn*v,cs*v)}}}
  for(let q=0;q<3;q++){C[q].count=B[q].count=n[q];C[q].visible=B[q].visible=n[q]>0;C[q].instanceMatrix.needsUpdate=B[q].instanceMatrix.needsUpdate=C[q].geometry.attributes.et.needsUpdate=true}};
 return{maj,G,D,get cir(){return cir}}}
