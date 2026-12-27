import*as T from'three';import{REG}from'./reglages.js';
// Caméra commune : recul qui suit l'accélération, vibration douce, jamais dans un mur
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
export function makeCam({cam,MU}){let t=0,vl=0,zo=1,orb=0,orv=0;const V=new T.Vector3();
 const bruit=(a,b)=>Math.sin(t*a)+Math.sin(t*a*1.37+b)*.6+Math.sin(t*a*2.11+b*2)*.35;
 return{neuf(){vl=0;zo=1;orb=orv=0},
  // regard libre au stick droit, revient tout seul
  orbite(x,y,dt){const k=Math.min(1,dt*7);orb+=(x*2.5-orb)*k;orv+=(y*.7-orv)*k},get orb(){return orb},get orv(){return orv},
  recul(v,dt){t+=dt;vl+=(v-vl)*Math.min(1,dt*1.5);return cl((v-vl)*.20,-.6,1.2)*REG.vit},
  vitesse:v=>v*REG.vit,
  // (x,y,z) point suivi, place voulue dans cam.position ; ramène la caméra devant l'obstacle et la relâche doucement
  mur(x,z,yo,dt,min=.12){const p=cam.position,h=Math.min(yo,p.y),dx=p.x-x,dz=p.z-z,ray=a=>{const c=Math.cos(a),s=Math.sin(a);return MU().vue(x,z,x+dx*c-dz*s,z+dz*c+dx*s,h)},q=ray(0);
   // rayons de part et d'autre : on commence à se rapprocher avant que le mur ne coupe la vue
   let v=q;for(const[a,m]of[[.16,.12],[.34,.36],[.55,.66]]){const r=Math.min(ray(a),ray(-a));v=Math.min(v,r+(1-r)*m)}zo+=(v-zo)*Math.min(1,dt*(v<zo?9:2.5));if(q<zo)zo=q;if(zo<.999){const e=Math.max(min,zo);p.x=x+(p.x-x)*e;p.z=z+(p.z-z)*e;p.y=Math.min(p.y,yo+.35+(p.y-yo)*e)}return zo},
  tremble(a){a*=REG.sec;if(a<=0)return;V.set(bruit(23,1)*a*.5,bruit(29,4)*a*.5,0).applyQuaternion(cam.quaternion);cam.position.add(V);cam.rotateZ(bruit(19,2)*a*.10)}}}
