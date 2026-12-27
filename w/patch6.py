p='./v8/app.js';s=open(p).read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
rep("i<p.i+(p.w-1)/3&&j>=p.j&&j<p.j+(p.h-1)/3)","i<p.i+(p.w-1)/p.n&&j>=p.j&&j<p.j+(p.h-1)/p.n)")
rep("PA.forEach((p,i)=>p.z=pz[i]);","""PA.forEach((p,i)=>p.z=pz[i]);{const c=PA[0],p=PA.at(-1),ox=(c.i-p.i)*3,oz=(c.j-p.j)*3,f=(i,j)=>{const u=ox+i/2,v=oz+j/2,a=Math.min(p.w-2,u|0),b=Math.min(p.h-2,v|0),s=u-a,t=v-b,q=b*p.w+a;return(p.z[q]*(1-s)+p.z[q+1]*s)*(1-t)+(p.z[q+p.w]*(1-s)+p.z[q+p.w+1]*s)*t};for(let i=0;i<c.w;i++)for(const j of[0,c.h-1])c.z[j*c.w+i]=f(i,j);for(let j=0;j<c.h;j++)for(const i of[0,c.w-1])c.z[j*c.w+i]=f(i,j)}""")
rep("if(i&&j){const a=k-p.w-1;","const C=PA[0];if(i&&j&&!(p===PA.at(-1)&&i>(C.i-p.i)*3&&j>(C.j-p.j)*3&&i<=(C.i-p.i)*3+(C.w-1)/2&&j<=(C.j-p.j)*3+(C.h-1)/2)){const a=k-p.w-1;")
rep("for(const[i,p]of PA.entries())try{","for(const[i,p]of PA.slice(1).entries())try{")
open(p,'w').write(s)
q='./v8/roads.js';r=open(q).read()
for a,b in(("const grade=(x,z,h)=>{","const grade=(x,z,h,fin)=>{"),("const t0=2.9,B=Math.max(3,Math.min(10.4,Math.abs(r.y-h)*2.3+2.4))","const t0=fin?.7:2.9,B=fin?Math.max(1,Math.min(3,Math.abs(r.y-h)*.7+.8)):Math.max(3,Math.min(10.4,Math.abs(r.y-h)*2.3+2.4))")):
    assert r.count(a)==1,a;r=r.replace(a,b)
open(q,'w').write(r)
rep("o[j*p.w+i]=RF.grade(p.x0+i*p.dx,p.z0+j*p.dz,p.z[j*p.w+i]);","{o[j*p.w+i]=RF.grade(p.x0+i*p.dx,p.z0+j*p.dz,p.z[j*p.w+i],p.n>3);{const x=p.x0+i*p.dx,z=p.z0+j*p.dz,k=j*p.w+i;if(p.n>3&&x>1499.4&&x<(z>-1018.3?1511.5:1508.6)&&z<-1012.5&&z>-1021)o[k]=Math.min(o[k],z>-1019.2?1552.35:1554.2)}}")
open(p,'w').write(s)
# les deux maisons de la route des Launes
rep("import{chalets,chaletMat,matArrays}from'./chalet.js';","import{chalets,chaletMat,matArrays}from'./chalet.js';import{paire}from'./paire.js';")
rep("for(const b of O.builds){if(b.L)continue;","for(const b of O.builds){if(b.L||b.PA)continue;")
rep("O.builds=D.bat.map((b,i)=>{b.L=LA[i];","O.builds=D.bat.map((b,i)=>{b.L=LA[i];b.PA=i===9||i===1734||i===1735||i===2506;")
rep("O.chal=chalets({LA,hAt,mobile,mat:M,G:G.builds})}","O.chal=chalets({LA,hAt,mobile,mat:M,G:G.builds});paire({J:IMG.pj,im:IMG,mobile,noise:tx.noise,hAt,G:G.builds})}")
open(p,'w').write(s)
d=open('./v8/data.js').read()
if 'paire.json' not in d:open('./v8/data.js','w').write(d.replace("tc:picture('arbres_c.webp'),","tc:picture('arbres_c.webp'),pj:need('paire.json').then(r=>r.json()),pc:picture('pm_c.webp'),pn:picture('pm_n.webp'),pa:picture('pl_a.webp'),ps:picture('pl_s.webp'),pg:picture('pg.webp'),"))
q='./v8/roadmesh.js';r=open(q).read()
for a,b in(("const pl=pk.get(pkey(x,z));if(pl","const cour=x>1487.5&&x<1518&&z<-1002.6&&z>-1011;if(cour)h=.0;const pl=pk.get(pkey(x,z));if(pl"),("if(inL(x,z)&&bd2(x,z)>16)return;","if(inL(x,z)&&(bd2(x,z)>16||x>1486&&x<1519&&z>-1012&&z<-990))return;")):
    assert r.count(a)==1,a;r=r.replace(a,b)
open(q,'w').write(r)
rep("$('home').onclick=home;","$('home').onclick=home;$('paire').onclick=()=>{const X=1505.2,Z=-992,po=innerWidth<innerHeight;cam.fov=po?86:56;cam.updateProjectionMatrix();fly={a:cam.position.clone(),b:ctl.target.clone(),t:new T.Vector3(1503,1555,-1010.8),p:new T.Vector3(X,surf(X,Z)+2.2,Z),s:performance.now()};if(po){fly.p.z=-991;fly.t.y=1554}keepY=true;fold(true)};")
rep("const goto=(x,z,d,yaw=.4,el=.55)=>{","const goto=(x,z,d,yaw=.4,el=.55)=>{keepY=false;if(cam.fov!==46){cam.fov=46;cam.updateProjectionMatrix()}")
rep("ctl.maxPolarAngle=1.5;","ctl.maxPolarAngle=1.9;")
rep("if(!fly){const y=(surf(","if(!fly&&!keepY){const y=(surf(")
rep("let fly=null,ride=null;","let fly=null,ride=null,keepY=false;")
rep("ren.domElement.addEventListener('wheel',()=>fly=null,{passive:true});","ren.domElement.addEventListener('wheel',()=>fly=null,{passive:true});ren.domElement.addEventListener('pointerdown',e=>{if(e.button===2||e.shiftKey||e.pointerType==='touch')keepY=false});")
open(p,'w').write(s)
_g=open('./v8/gfx.js').read();open('./v8/gfx.js','w').write(_g.replace("-.66,.43,.62","-.30,.42,.94")) # soleil de mi-novembre, 13 h 30, comme sur les vues de rue

_g=open('./v8/gfx.js').read() # ciel de novembre, plus franc
_g=_g.replace("mix(vec3(.30,.47,.72),vec3(.034,.088,.255),1.-exp(-t*2.9))","mix(vec3(.215,.42,.80),vec3(.036,.125,.36),1.-exp(-t*2.4))").replace("vec3(.52,.64,.79),exp(-t*11.)*.75","vec3(.48,.64,.84),exp(-t*13.)*.7")
open('./v8/gfx.js','w').write(_g)

# route devant les deux maisons : enrobé brun sec et fissuré, presque sans neige, reflet moins bleu
_f='./v8/roadmesh.js';_r=open(_f).read()
if 'rLoc' not in _r:
    _r=_r.replace(" as*=1.-.42*gWet;"," as*=1.-.42*gWet;") 
    a_="float cov=(1.-bare)*.95+nm*.75+e*.55-.10*n1.b;gSnow=";assert a_ in _r
    _r=_r.replace(a_,"float rLoc=1.-smoothstep(30.,58.,distance(vP.xz,vec2(1506.,-1002.)));gLoc=rLoc;float cov=(1.-bare)*.95+nm*.75+e*.55-.10*n1.b-rLoc*(.44-.16*e);gSnow=")
    b_=" vec3 sc=mix(vec3(.60,.63,.68)";assert b_ in _r
    _r=_r.replace(b_,""" {vec2 q=vP.xz+(n2.rg-.5)*.5+(n3.rg-.5)*.12;float c1=abs(texture2D(no,q/3.3).r-.5),c2=abs(texture2D(no,q/1.25+.3).g-.5);float cr=max((1.-smoothstep(.004,.016,c1))*smoothstep(.42,.6,n1.b),(1.-smoothstep(.006,.022,c2))*smoothstep(.55,.70,n0.g*.5+n1.g*.5));vec3 vieux=mix(vec3(.150,.135,.112),vec3(.245,.222,.186),clamp(n1.r*.6+n2.g*.5-.05,0.,1.))*(.80+.40*n4.g)*(.88+.24*n3.b);vieux=mix(vieux,vec3(.105,.094,.080)*(.8+.4*n4.g),smoothstep(.58,.66,n0.r*.55+n1.g*.45)*.7);vieux*=1.-.6*cr*(1.-smoothstep(5.,20.,dd));as=mix(as,vieux*1.35,rLoc);gWet*=1.-rLoc*.85;}
 vec3 sc=mix(vec3(.60,.63,.68)""",1)
    _r=_r.replace("vec3(.42,.56,.78)*F*mix(.10,.55,gWet)","mix(vec3(.42,.56,.78),vec3(.34,.37,.42)*.5,gLoc)*F*mix(.10,.55,gWet)",1)
    for a_,b_ in(('(.022+.60*gSnow)','(.022+.60*gSnow*(1.-.75*gLoc))'),('a*=1.-smoothstep(25.,160.,dd);','a*=1.-smoothstep(25.,160.,dd);a*=.3+.7*smoothstep(30.,58.,distance(vP.xz,vec2(1506.,-1002.)));')):assert a_ in _r,a_;_r=_r.replace(a_,b_) # neige moins bleue
    i_=_r.index("varying vec3 vNw;'+NZ");_r=_r[:i_]+"varying vec3 vNw;float gLoc;'+NZ"+_r[i_+len("varying vec3 vNw;'+NZ"):]
    open(_f,'w').write(_r)
# sentier cartographié qui traverse la terrasse et les murs des deux maisons : coupé
_f='./v8/roadmesh.js';_r=open(_f).read();_a="g.setIndex(t.idx);const o=new T.Mesh(g,m);"
if 'coupeT' not in _r:
    assert _a in _r
    _r=_r.replace(_a,"const coupeT=k=>{const x=t.pos[k*3],z=t.pos[k*3+2];return x>1489.5&&x<1510.5&&z>-1021&&z<-1011.1},ix=[];for(let i=0;i<t.idx.length;i+=3)if(!(coupeT(t.idx[i])||coupeT(t.idx[i+1])||coupeT(t.idx[i+2])))ix.push(t.idx[i],t.idx[i+1],t.idx[i+2]);g.setIndex(ix);const o=new T.Mesh(g,m);");open(_f,'w').write(_r)
