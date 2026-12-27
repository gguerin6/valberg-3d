# façades dessinées par la carte graphique (à la place des photos floues recopiées), toits en pans plats
def charge(p):
    return open(p,encoding='utf8').read()
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]);s=s.replace(a,b)
p='./v8/app.js';s=charge(p)
# ---- toits : pans plats retrouvés dans le relevé laser
R("  for(let g=0;g<60&&ok.some(v=>!v);g++){const nk=","""  {const V=[];for(let k=0;k<n;k++)if(ok[k])V.push(k);const lab=new Int16Array(n).fill(-1),PL=[];let sd=V.length*7919+1,libres=V.slice();const al=()=>(sd=(sd*48271)%2147483647)/2147483647,co=k=>[k%nx,k/nx|0];
   for(let g=0;g<3&&libres.length>7;g++){let bs=0,bp=null;for(let t=0;t<90;t++){const A=libres[al()*libres.length|0],[ai,aj]=co(A),r3=()=>{for(let e=0;e<8;e++){const i=ai+Math.round((al()-.5)*11),j=aj+Math.round((al()-.5)*11);if(i>=0&&j>=0&&i<nx&&j<nz&&ok[j*nx+i]&&lab[j*nx+i]<0)return j*nx+i}return A},B=r3(),C=r3(),[bi,bj]=co(B),[ci,cj]=co(C),D=(bi-ai)*(cj-aj)-(ci-ai)*(bj-aj);if(Math.abs(D)<5)continue;const zb=a[B]-a[A],zc=a[C]-a[A],px=(zb*(cj-aj)-zc*(bj-aj))/D,pz=(zc*(bi-ai)-zb*(ci-ai))/D;if(Math.hypot(px,pz)>9.5)continue;const c=a[A]-px*ai-pz*aj;let m=0;for(const k of libres){const[i,j]=co(k);if(Math.abs(px*i+pz*j+c-a[k])<2)m++}if(m>bs){bs=m;bp=[px,pz,c]}}
    if(!bp||bs<Math.max(9,V.length*.15))break;
    for(let q=0;q<2;q++){let S=[0,0,0,0,0,0,0,0,0];for(const k of libres){const[i,j]=co(k),z=a[k];if(Math.abs(bp[0]*i+bp[1]*j+bp[2]-z)<2.2){S[0]+=i*i;S[1]+=i*j;S[2]+=i;S[3]+=j*j;S[4]+=j;S[5]++;S[6]+=i*z;S[7]+=j*z;S[8]+=z}}const[a1,b1,c1,d1,e1,f1,u,v,w]=S,det=a1*(d1*f1-e1*e1)-b1*(b1*f1-e1*c1)+c1*(b1*e1-d1*c1);if(Math.abs(det)<1)break;const np=[(u*(d1*f1-e1*e1)-b1*(v*f1-e1*w)+c1*(v*e1-d1*w))/det,(a1*(v*f1-w*e1)-u*(b1*f1-e1*c1)+c1*(b1*w-v*c1))/det,(a1*(d1*w-e1*v)-b1*(b1*w-v*c1)+u*(b1*e1-d1*c1))/det];if(np.every(isFinite)&&Math.hypot(np[0],np[1])<10)bp=np}
    // pan presque horizontal : terrasse
    const id=PL.push(bp)-1;libres=libres.filter(k=>{const[i,j]=co(k);if(Math.abs(bp[0]*i+bp[1]*j+bp[2]-a[k])<2.4){lab[k]=id;return false}return true})}
   if(PL.length&&libres.length<V.length*.75){const a0=a.slice(),ok0=ok.slice();for(let g=0;g<90;g++){const o=lab.slice();let r=0;for(let k=0;k<n;k++){if(lab[k]>=0)continue;const i=k%nx,j=k/nx|0,c={};let b=-1;for(let v=-1;v<2;v++)for(let u=-1;u<2;u++){const I=i+u,J=j+v;if(I<0||J<0||I>=nx||J>=nz)continue;const l=lab[J*nx+I];if(l>=0){c[l]=(c[l]||0)+(u&&v?1:1.5);if(b<0||c[l]>c[b])b=l}}if(b>=0)o[k]=b;else r++}lab.set(o);if(!r)break}
    if(lab.every(l=>l>=0)){for(let g=0;g<5;g++){const o=lab.slice();for(let k=0;k<n;k++){const i=k%nx,j=k/nx|0,c={};let b=lab[k];for(let v=-2;v<3;v++)for(let u=-2;u<3;u++){const I=i+u,J=j+v;if(I<0||J<0||I>=nx||J>=nz)continue;const l=lab[J*nx+I];c[l]=(c[l]||0)+1}for(const l in c)if(c[l]>c[b]+1)b=+l;o[k]=b}lab.set(o)}
     for(let k=0;k<n;k++){const q=PL[lab[k]],i=k%nx,j=k/nx|0;let lo=1e9,hi=-1e9;for(let w=2;w<9&&lo>1e8;w+=2)for(let J=Math.max(0,j-w);J<=Math.min(nz-1,j+w);J++)for(let I=Math.max(0,i-w);I<=Math.min(nx-1,i+w);I++)if(ok0[J*nx+I]){lo=Math.min(lo,a0[J*nx+I]);hi=Math.max(hi,a0[J*nx+I])}a[k]=Math.max(0,Math.min(hi+5,Math.max(lo-5,q[0]*i+q[1]*j+q[2])))}return a}}}
  for(let g=0;g<60&&ok.some(v=>!v);g++){const nk=""")
# ---- couleurs relevées sur les photos partagées
R(" const cen=O.builds.map(b=>b.r[0]);",""" const dp=[],dc=[],dB=[],dF=[],dG=[],NF=new Map();for(const b of O.builds)for(const f of b.F||[]){const k=f[1]+'_'+f[2];(NF.get(k)||NF.set(k,new Set()).get(k)).add(b)}
 const seul=f=>NF.get(f[1]+'_'+f[2]).size===1,cf=mk(1024,Math.round(D.ah/4)),cg=cf.getContext('2d',{willReadFrequently:true});cg.imageSmoothingQuality='high';cg.drawImage(IMG.fac,0,0,1024,cf.height);const px=cg.getImageData(0,0,1024,cf.height).data,TC=new Map();cf.width=0;
 const teinte=f=>{const k=f[1]+'_'+f[2];if(TC.has(k))return TC.get(k);const z=(v0,v1)=>{const l=[];for(let y=f[2]+f[4]*v0;y<f[2]+f[4]*v1;y+=4)for(let x=f[1]+f[3]*.2;x<f[1]+f[3]*.8;x+=4){const i=((y>>2)*1024+(x>>2))*4;l.push([px[i],px[i+1],px[i+2]])}l.sort((a,b)=>a[0]+a[1]+a[2]-b[0]-b[1]-b[2]);const m=l[l.length*.62|0]||[190,175,155],mx=Math.max(...m),mn=Math.min(...m),sat=(mx-mn)/Math.max(20,mx),bois=sat>.30&&m[0]>m[2]*1.25&&mx<205;let q=m.map(v=>v/255);const cible=bois?.50:.80,g=Math.min(6,Math.max(.8,cible/Math.max(.1,mx/255))),gg=g>1?g**.88:g,mo=(q[0]+q[1]+q[2])/3,ds=bois?1:Math.min(1,1.6/g);q=q.map(v=>Math.min(.93,(mo+(v-mo)*ds)*gg));if(q[2]>q[0]){const e=(q[0]+q[2])/2;q[0]=e*1.03;q[2]=e*.95}const c=new T.Color().setRGB(...q,T.SRGBColorSpace);return[c.r,c.g,c.b,bois?1+(f[1]>>3&1):0]};const o=[z(.28,.5),z(.6,.82)];TC.set(k,o);return o};
 const cen=O.builds.map(b=>b.r[0]);""")
R("const F=Fm&&Fm.get(i);","let F=Fm&&Fm.get(i);if(F&&!seul(F))F=null;")
R("  r.forEach((p,i)=>{const q=r[(i+1)%r.length],s=cutE(p,q);","  const tp=b.F&&!b.wc&&teinte(b.F.find(seul)||b.F.reduce((m,f)=>f[3]*(f[7]||1)>m[3]*(m[7]||1)?f:m)),bid=O.builds.indexOf(b);\n  r.forEach((p,i)=>{const q=r[(i+1)%r.length],s=cutE(p,q);")
i=s.index("   quad(V(p,y0),V(q,y0),V(q,mid),V(p,mid),low);if(two)");j=s.index("   if(!old&&A>75&&L>6.5&&hi-gy>1.5")
s=s[:i]+"""   const L=Math.hypot(q[0]-p[0],q[1]-p[1]);if(L<.05)return;const d=[(q[0]-p[0])/L,(q[1]-p[1])/L],o=[d[1],-d[0]],mx=(p[0]+q[0])/2,mz=(p[1]+q[1])/2,gy=Math.min(top-1,Math.max(hAt(mx+o[0],mz+o[1]),hAt(p[0]+o[0],p[1]+o[1]),hAt(q[0]+o[0],q[1]+o[1]),lo)),south=o[1]>.25,nc=L<2.2||bh<2.6?0:Math.max(1,Math.min(30,Math.floor(L/(big?3.3:3)))),st=L/(nc||1);
   const f=(u,off,y)=>[p[0]+d[0]*u+o[0]*off,y,p[1]+d[1]*u+o[1]*off],rc=(u0,u1,ya,yb,off,k)=>quad(f(u0,off,ya),f(u1,off,ya),f(u1,off,yb),f(u0,off,yb),k),at=t=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t];
   const bal=!old&&!holy&&L>5.5&&bh>4.5&&(south||rnd()<.2)&&rnd()<(big?.85:.65),kp=!holy&&!old&&L>4&&rnd()<.45||old&&rnd()<.3?rnd()*nc|0:-1,hc=tp?tp[0]:two?upW:wall,bc=tp?tp[1]:two?wall:low,sp=(tp?gy+Math.max(FL,(top-gy)*.5):two?up:mid)-gy;
   const T=[...new Set([...s.map(c=>Math.hypot(c[0]-p[0],c[1]-p[1])/L),...Array.from({length:nc+1},(_,k)=>k/(nc||1))].map(t=>Math.round(Math.min(1,t)*1e4)/1e4))].sort((a,b)=>a-b);
   for(let k=1;k<T.length;k++){const t0=T[k-1],t1=T[k];if(t1-t0<2e-4)continue;const c=Math.min((nc||1)-1,Math.floor((t0+t1)/2*(nc||1))),uc=(c+.5)*st,hy=Math.min(yR(at((uc-.6)/L)),yR(at((uc+.6)/L)))-gy;let nf=0;if(nc)while(nf<14&&nf*FL+2.4<hy)nf++;if(holy)nf=c%2?0:Math.min(nf,1);
    const a=at(t0),e=at(t1),fg=(!big&&!holy&&st>2.3?1:0)+(bal&&c%2===0?2:0)+(c===kp?4:0)+(old||holy?8:0),w=bid*64+c;for(const[m,y,t]of[[a,y0,t0],[e,y0,t1],[e,yR(e),t1],[a,y0,t0],[e,yR(e),t1],[a,yR(a),t0]]){dp.push(m[0],y,m[1]);dc.push(hc[0],hc[1],hc[2]);dB.push(bc[0],bc[1],bc[2],bc[3]+8*hc[3]);dF.push(t*L-uc,y-gy,nf,w);dG.push(FL,sp,fg,st)}}
   if(L<2.6||bh<2.6||far)return;
   if(bal)for(let y=gy+FL,k=1;k<9&&y+2.3<Math.min(yR(at(.12)),yR(at(.88)));y+=FL,k++){const m=.35;bx([p[0]+d[0]*m,p[1]+d[1]*m],d,o,L-2*m,1.25,y-.1,y+.05,edge,ETE.value?edge:snow);const q0=[p[0]+d[0]*m+o[0]*1.17,p[1]+d[1]*m+o[1]*1.17];if(mobile)bx(q0,d,o,L-2*m,.06,y+.17,y+.97,edge);else{bx(q0,d,o,L-2*m,.08,y+.93,y+1.02,edge);bx(q0,d,o,L-2*m,.06,y+.13,y+.2,edge);const nb=Math.min(90,Math.floor((L-2*m)/.17));for(let g=0;g<=nb;g++){const u=(L-2*m-.09)*g/nb,A=[q0[0]+d[0]*u+o[0]*.05,q0[1]+d[1]*u+o[1]*.05],B=[A[0]+d[0]*.1,A[1]+d[1]*.1];quad(V(A,y+.18),V(B,y+.18),V(B,y+.95),V(A,y+.95),edge)}}}
"""+s[j:]
R("   if(!old&&!big&&L>4&&rnd()<.3){const u=L*(.25+rnd()*.5);rc(u-.5,u+.5,gy-.1,gy+2,.1,edge)}});","   });")
R(" {const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(fpos,3));"," {const g=new T.BufferGeometry(),A=(n,l,k)=>g.setAttribute(n,new T.Float32BufferAttribute(l,k));A('position',dp,3);A('color',dc,3);A('aB',dB,4);A('aF',dF,4);A('aG',dG,4);g.computeVertexNormals();const m=new T.Mesh(g,wallMat(tx,LYR,1));m.castShadow=m.receiveShadow=true;G.builds.add(m);G.dessin=m}\n {const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(fpos,3));")
open(p,'w',encoding='utf8').write(s)

p='./v8/gfx.js';s=charge(p)
R("export function wallMat(tx,LY){const m=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,shadowSide:T.DoubleSide});","export function wallMat(tx,LY,FD){const m=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,shadowSide:T.DoubleSide});m.customProgramCacheKey=()=>FD?'facade':'mur';")
R("'#include <common>\\nattribute float lay;varying float vL;varying vec3 vP;varying vec3 vN2;'","'#include <common>\\nattribute float lay;varying float vL;varying vec3 vP;varying vec3 vN2;'+(FD?'attribute vec4 aB,aF,aG;varying vec4 vB,vF,vG;':'')")
R("vP=position;vN2=normal;vL=lay;')","vP=position;vN2=normal;vL='+(FD?'0.;vB=aB;vF=aF;vG=aG;':'lay;'))")
R("float hgt(vec2 u,float l){return texture(wt,vec3(u,l)).r;}`","""float hgt(vec2 u,float l){return texture(wt,vec3(u,l)).r;}`+(FD?`
varying vec4 vB,vF,vG;float vt=0.,ride=0.,piece=0.;
float ha(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.31);}
float bo(vec2 p,vec2 h,vec2 e){vec2 q=clamp((h-abs(p))/e+.5,0.,1.);return q.x*q.y;}`:'')""")
R("int L=int(vL+.5);vec2 hz","${FD?'int LL=int(vB.w+.5);float hl=clamp((vF.y-vG.y)/max(fwidth(vF.y),1e-4)+.5,0.,1.);int L=hl>.5?LL/8:LL%8;diffuseColor.rgb=mix(vB.rgb,vColor,hl);':'int L=int(vL+.5);'}vec2 hz")
R("wn=normalize(fn+vec3(-t.x,0.,-t.y)*.5+vec3(-b.y,0.,-b.x)*.6);}`)","""wn=normalize(fn+vec3(-t.x,0.,-t.y)*.5+vec3(-b.y,0.,-b.x)*.6);}`+(FD?`
 {vec2 p=vF.xy,e=max(fwidth(p)*1.1,vec2(.0008));int fl=int(vG.z+.5);float j=floor(p.y/vG.x),id=floor(vF.w+.5),bi=floor(id/64.),h1=ha(vec2(id,j*3.+1.)),hb=ha(vec2(bi,7.));bool vieux=(fl&8)!=0,porte=(fl&4)!=0&&j<.5,pf=(fl&2)!=0&&j>.5;vec3 mur=diffuseColor.rgb;
  // soubassement humide, coulures sous le toit
  diffuseColor.rgb*=1.-.22*(1.-smoothstep(.0,.7,p.y))*step(-3.,p.y);
  if(p.y>0.&&j<vF.z&&(h1>.06||porte)){float hw=vieux?.42:.54,y0=.95,y1=vieux?2.02:2.15;if(pf){y0=.08;hw=.68;}if(porte){y0=0.;y1=2.06;hw=.47;}
   vec2 hh=vec2(hw,(y1-y0)*.5),q=p-vec2(0.,j*vG.x+(y0+y1)*.5);vec3 tg=vec3(hz.x,0.,hz.y),V=normalize(cameraPosition-vP);float pro=vieux?.24:.13;vec2 r=q-vec2(dot(V,tg),V.y)/max(dot(V,fn),.16)*pro;
   float ou=bo(q,hh,e),fo=bo(r,hh,e),sn_=dot(sunD,fn);vec2 os=r+vec2(dot(sunD,tg),sunD.y)/max(sn_,.12)*pro;float lum=sn_>0.?bo(os,hh,e+.03):0.;
   vec3 enc=vieux?mur*1.12:mix(mur*1.1,vec3(.70,.66,.58),step(.5,hb));diffuseColor.rgb=mix(diffuseColor.rgb,enc,bo(q,hh+.11,e)*(1.-ou)*.8);
   vec3 vo=hb<.22?vec3(.13,.062,.032):hb<.40?vec3(.065,.10,.075):hb<.52?vec3(.115,.034,.027):hb<.84?vec3(.085,.048,.028):vec3(.085,.11,.14);bool ferme=(fl&1)==1&&h1>.87&&!pf;
   float lt=abs(fract(p.x/.105)-.5);vec3 vb=vo*(.80+.45*texture2D(no,p*vec2(.9,.11)+id*.37).g)*(1.-.45*smoothstep(.44,.49,lt)*(1.-smoothstep(.01,.05,e.x)));
   if((fl&1)==1&&!porte&&!pf&&!ferme&&vG.w*.5>hw*1.9){vec2 qs=vec2(abs(q.x)-hw*1.5-.09,q.y);float w=bo(qs,vec2(hw*.5,hh.y),e),om=bo(qs-vec2(.05,-.05),vec2(hw*.5,hh.y),e+.03);diffuseColor.rgb*=1.-.45*om;float tr=bo(vec2(qs.x,abs(qs.y)-hh.y*.62),vec2(hw*.46,.045),e);diffuseColor.rgb=mix(diffuseColor.rgb,vb*(1.+.25*tr),w);if(w>.5)wn=fn;}
   if(!porte&&!pf){float ap=bo(q+vec2(0.,hh.y+.05),vec2(hw+.13,.045),e),oa=bo(q+vec2(0.,hh.y+.15),vec2(hw+.11,.06),e+.02);diffuseColor.rgb*=1.-.4*oa;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.52,.49,.44),ap);}
   if(ou>0.){vec3 c;float g=0.;if(porte){vec3 pc=vo*1.15*(.8+.4*texture2D(no,p*vec2(.9,.11)).g);vec2 a=vec2(abs(r.x)-.21,r.y);float mo=bo(a-vec2(0.,.5),vec2(.15,.36),e)-bo(a-vec2(0.,.5),vec2(.13,.34),e)+bo(a+vec2(0.,.42),vec2(.15,.45),e)-bo(a+vec2(0.,.42),vec2(.13,.43),e);c=pc*(1.-.5*mo);}
    else if(ferme)c=vb;else{vec3 cad=hb>.5?vec3(.62,.60,.55):vec3(.16,.085,.045);float vi=bo(vec2(abs(r.x)-hw*.5,r.y),vec2(hw*.5-.055,hh.y-.065),e);if(vieux)vi*=1.-bo(vec2(r.x,abs(r.y)-hh.y*.33),vec2(hw,.016),e);c=cad;g=vi;ride=step(.45,ha(vec2(id,j+9.)))*smoothstep(hw*.42,hw*.5,abs(r.x))*(.75+.25*sin(r.x*95.));piece=ha(vec2(id,j+31.));}
    c*=mix(.42,1.,lum);vec3 tab=mur*mix(.42,.8,lum);c=mix(tab,c,fo);diffuseColor.rgb=mix(diffuseColor.rgb,c,ou);vt=g*fo*ou;if(ou>.5)wn=fn;}
  }}`:''))""")
R("  .replace('#include <opaque_fragment>',`if(L==5){","  .replace('#include <color_fragment>',FD?'':'#include <color_fragment>').replace('#include <opaque_fragment>',(FD?`if(vt>0.){vec3 V=normalize(cameraPosition-vP),r=reflect(-V,fn);float f=.07+.93*pow(1.-max(dot(V,fn),0.),4.);vec3 sk=r.y>0.?skyCol(r,sunD):vec3(.24,.27,.26);vec3 ins=mix(vec3(.018,.02,.023),vec3(.075,.062,.05),piece*piece);ins=mix(ins,vec3(.42,.39,.34)*(.35+.4*max(dot(fn,sunD),0.)),ride);outgoingLight=mix(outgoingLight,mix(ins,sk*.85,clamp(f+.12,0.,1.)),vt);}`:'')+`if(L==5){")
open(p,'w',encoding='utf8').write(s)
