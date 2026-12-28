# rues des bourgs : trottoirs sur le vrai bord de chaussée, abords terrassés à leur niveau, chaussée urbaine
def ouvre(f):
    global p,s
    p=f;s=open(p,encoding='utf8').read()
def R(a,b,c=1):
    global s
    assert s.count(a)==c,(s.count(a),a[:90]);s=s.replace(a,b)
def ferme():open(p,'w',encoding='utf8').write(s)
ouvre('./v8/roads.js')
R("import{W,H,RD,RN,IMG}from'./data.js';","import{W,H,RD,RN,IMG}from'./data.js';import{bourg}from'./rues.js';")
R("const t0=fin?.7:2.9,B=","const bg=bourg(x,z)*Math.max(0,Math.min(1,(r.w-2.2)/.5)),t0=(fin?.7:2.9)+(fin?1.6:0)*bg,ty=r.y-.24+.30*bg*(fin?Math.max(0,Math.min(1,(r.sd-.75)/.9)):0),B=")
R("return(r.y-.24)*(1-k)+h*k}","return ty*(1-k)+h*k}")
ferme()
ouvre('./v8/roadmesh.js')
R("import{inQ}from'./zoneq.js';","import{inQ}from'./zoneq.js';import{rues}from'./rues.js';import{PAN}from'./rues_data.js';")
R(" if(pt.idx.length)mesh(pt,M.paint);",""" // lignes de stop relevées
 for(const[st,lo,la,u,v]of PAN){if(!st)continue;const[x,z]=P(lo,la),b=P(lo+u,la+v),l=Math.hypot(b[0]-x,b[1]-z)||1,dx=(b[0]-x)/l,dz=(b[1]-z)/l,L=[];for(let k=.12;k<4.4;k+=.35){const X=x-dz*k,Z=z+dx*k;if(q(X,Z).sd>-.28)break;L.push([X,Z])}if(L.length>2)strip(L,.5)}
 if(pt.idx.length)mesh(pt,M.paint);""")
R("for(let o=.25;o<h-.3;o+=1){","if(!PAN.some(p=>{if(!p[0])return false;const c=P(p[1],p[2]);return Math.hypot(c[0]-x,c[1]-z)<10}))for(let o=.25;o<h-.3;o+=1){")
R("peinC(vR.y,vS.x,hr,vS.z","peinC(vR.y,vS.x,mix(hr,min(hr,2.66),step(.5,vS.w)),vS.z")
# tampons de regard dans les rues des bourgs
R("as=mix(as,vec3(.60,.605,.595)*(.82+.3*hh),pt);","""as=mix(as,vec3(.60,.605,.595)*(.82+.3*hh),pt);
 if(ok>.5&&vS.w>.5&&hr>1.7&&dd<120.){float ce=floor(vS.x/41.),h0=fract(sin(ce*91.7+vS.y*13.)*4375.5),sx=vS.x-ce*41.-6.-28.*h0,r=length(vec2(sx,vR.y-(h0>.5?.36:-.36)*hr)),pp=max(dd*.0012,.003);if(r<.62){vec2 f=fract(vec2(sx,vR.y)/.058)-.5;float dm=mix(.5,step(length(f),.33),1.-smoothstep(4.,12.,dd));vec3 fo=vec3(.082,.078,.074)*(.75+.55*dm)*(.8+.4*n3.g);as=mix(as,as*.82,1.-smoothstep(.56,.56+pp,r));as=mix(as,fo,1.-smoothstep(.33,.33+pp,r));as*=1.-.6*(1.-smoothstep(.008,.008+pp,abs(r-.335)));}}""")
R(" /* congères le long du bord extérieur"," const RUE=rues({q,O,hAt,bd,inP:RF.inP,shade,litAt,tx,LYR,W,H,mobile,NB,NZ,head,mesh});\n /* congères le long du bord extérieur")
# ni accotement ni congère là où il y a un trottoir
R("if(len<3)continue;acco(p,L,len);","if(len<3)continue;RUE.chaine(p,L,len);acco(p,L,len);")
R("if(v<.5||inQ(x,z,1.6)||","if(v<.5||RUE.rue(x+g[0]*.5,z+g[1]*.5,.1)!=null||inQ(x,z,1.6)||")
R("w=r.w,lot=w<1,v=inV(x,z);","w=r.w,lot=w<1,v=inV(x,z);if(RUE.rue(x+g[0]*.5,z+g[1]*.5,.1)!=null){pr=null;continue}")
R(" for(const t of bt.values())G.hiver.push"," RUE.fini();for(let i=parkSpots.length;i--;){const[c,a]=parkSpots[i],s=Math.sin(a),o=Math.cos(a);if([[0,0],[.85,1.9],[-.85,1.9],[.85,-1.9],[-.85,-1.9]].some(([u,v])=>RUE.rue(c[0]+o*u+s*v,c[1]-s*u+o*v)!=null)||Math.abs(hAt(c[0]+o,c[1]-s)-hAt(c[0]-o,c[1]+s))>.42)parkSpots.splice(i,1)}\n for(const t of bt.values())G.hiver.push")
# lampadaires et glissières au fond du trottoir
R("for(const s of[sd,-sd]){const X=x-uz*(h+.75)*s,Z=z+ux*(h+.75)*s,","for(const s of[sd,-sd]){const la=RUE.rue(x-uz*(h+.75)*s,z+ux*(h+.75)*s)!=null?1.38:.75,X=x-uz*(h+la)*s,Z=z+ux*(h+la)*s,")
R("const nx=-uz*s,nz=ux*s,X=x+nx*(h+.62),Z=z+nz*(h+.62),","const nx=-uz*s,nz=ux*s,lg=RUE.rue(x+nx*(h+.62),z+nz*(h+.62))!=null?1.78:.62,X=x+nx*(h+lg),Z=z+nz*(h+lg),")
R("for(let o=-h+.55;o<=h-.5;o+=1.0){const X=x-uz*o,Z=z+ux*o;","for(let o=-h+.55;o<=h-.5;o+=1.0){const X=x-uz*o,Z=z+ux*o;if(q(X-ux,Z-uz).sd>-.34||q(X+ux,Z+uz).sd>-.34)continue;")
R("console.log('poteaux'","O.cross=cross;O.voies=q;console.log('trottoirs km',O.rueKm);console.log('poteaux'")
ferme()
ouvre('./v8/app.js')
R("import{pans,murs}from'./toits.js';","import{pans,murs}from'./toits.js';import{bourg}from'./rues.js';")
# pas d'arbre sur un trottoir ni sur la chaussée des bourgs
R("bk[c*4+k*2+la].push(t);return t};","if(O.rue(x,z,.7)!=null||bourg(x,z)>.5&&RF.q(x,z).sd<.8)return null;bk[c*4+k*2+la].push(t);return t};")
R("if(!g)grid.set(q,g=[[],[]]);g[la].push(y);nT++","if(!g)grid.set(q,g=[[],[]]);if(y)g[la].push(y);nT++")
# terrain ramené sous les trottoirs, comme sous la chaussée
R("for(const o of[-1,-.55,0,.55,1])mal.push([a[0]+ux*t-uz*o*w,a[1]+uz*t+ux*o*w])}","{for(const o of[-1,-.55,0,.55,1])mal.push([a[0]+ux*t-uz*o*w,a[1]+uz*t+ux*o*w]);if(w>2.75&&bourg(a[0],a[1])>.3)for(const k of[.4,.95,1.5,2])for(const g of[-1,1])mal.push([a[0]+ux*t-uz*g*(w+k),a[1]+uz*t+ux*g*(w+k)])}}")
R("if(r.sd>.15)continue;const e=hRaw(x,z)-r.y+.07;","if(r.sd>(r.w>2.5&&bourg(x,z)>.5?2.05:.15))continue;const e=hRaw(x,z)-r.y+(r.sd>.15?-.05:.07);")
ferme()
