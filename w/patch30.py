# bourgs : couleurs réelles des murs et des toits, toits complexes à pans plans, abords nets
p='./v8/app.js';s=open(p,encoding='utf8').read()
def R(a,b,c=1):
    global s
    assert s.count(a)==c,(s.count(a),a[:90]);s=s.replace(a,b)
R("import{mobilier,surTerrain}from'./mobilier.js';","import{mobilier,surTerrain}from'./mobilier.js';import{pans,murs}from'./toits.js';")
# formes de toit
R("wm=mono?c0-50:w0+(b.k===1?b.o:0)*(c1-c0)/2,gr=b.H&&(()=>{","wm=mono?c0-50:w0+(b.k===1?b.o:0)*(c1-c0)/2,RP=b.H&&pans(b.H,r,b.s),gr=RP?p=>RP.h(p):b.H&&(()=>{")
R("const cutE=(p,q)=>{if(gr){","const cutE=(p,q)=>{if(RP)return RP.bord(p,q);if(gr){")
R("  if(gr){const cut=(P,a,v,s)=>","  if(RP)RP.toit(r,th,lo+1.5,tri,roofC,wall);else if(gr){const cut=(P,a,v,s)=>")
R("roofC=C('#'+b.c,7);","roofC=(()=>{const k=C('#'+b.c,7),l=(k[0]+k[1]+k[2])/3;for(let i=0;i<3;i++)k[i]=Math.min(.50,Math.max(.12,(k[i]*.6+l*.4)*.52));return k})();")
R("  big2.forEach((p,i)=>{const s=cutE(","  if(RP)RP.debord(r,big2,th,lo+1.5,quad,edge,roofC);else big2.forEach((p,i)=>{const s=cutE(")
# murs
i=s.index("stoneUp=!b.wc&&holy||");j=s.index("\n",i);l=s[i:j]
import re
l=re.sub(r"\bwall\b","wall_",l);l=l.replace("upW=","upW_=");assert l.rstrip().endswith(";")
l+="const W_=murs(b,O.builds.indexOf(b),old,holy,C),wall=W_?W_.w:wall_,upW=W_?W_.u:upW_;if(W_)low=W_.l;"
s=s[:i]+l+s[j:]
R("if(b.wc)low=wall;const V=","const V=")
R("const two=big||up<top;","const two=W_?!!W_.t:big||up<top;")
R("sp=(tp?gy+Math.max(FL,(top-gy)*.5):two?up:mid)-gy;","sp=(tp?gy+Math.max(FL,(top-gy)*.5):two?(W_?Math.max(gy+FL,bh>5.2?top-FL*.95:top):up):mid)-gy;")
open(p,'w',encoding='utf8').write(s)
p='./v8/gfx.js';s=open(p,encoding='utf8').read()
# abords des bourgs : enrobé usé et gravier d'un seul tenant, au lieu de taches
R("uniform float ete,sai;vec3 solEte(","uniform float ete,sai;float gVil=0.;vec3 solEte(")
R("mi*=smoothstep(.30,.52,texture2D(no,p/9.7).r*.45+texture2D(no,p/2.3).g*.35+.5*mi);","float m0=mi;mi*=smoothstep(.30,.52,texture2D(no,p/9.7).r*.45+texture2D(no,p/2.3).g*.35+.5*mi);mi=mix(mi,smoothstep(.22,.42,m0+(texture2D(no,p/2.3).g-.5)*.30+(texture2D(no,p/.7).r-.5)*.16),gVil);")
R("mi*=1.-.75*smoothstep(.54,.68,s2.g*.6+s1.r*.4);}","mi*=1.-.75*(1.-gVil)*smoothstep(.54,.68,s2.g*.6+s1.r*.4);if(gVil>.01){float f0=texture2D(no,p/.21).g,f1=texture2D(no,p/5.3).b,f2=texture2D(no,p.yx/41.).r;vec3 en=mix(vec3(.158,.155,.150),vec3(.205,.194,.176),smoothstep(.40,.62,f2*.6+f1*.4))*(.80+.40*f0)*(.92+.16*f1);go=mix(go,en,gVil*.8);}}")
R("smoothstep(.48,.72,k1.b*.55+k2.r*.45)*.55*gr);","smoothstep(.48,.72,k1.b*.55+k2.r*.45)*.55*gr*(1.-.6*gVil));")
R("a.b=min(a.b,(a.r+a.g)*.36);","a.b=min(a.b,(a.r+a.g)*.36);a=mix(a,mix(a,vec3(.085,.105,.040)*(.7+.6*g1.g),.65),gVil*smoothstep(.10,.22,a.r));")
R("  c=solEte(c,vP.xz,dd,no);","  for(int i=0;i<4;i++)gVil=max(gVil,1.-smoothstep(.85,1.15,distance(vP.xz,uVi[i].xy)/uVi[i].z));gVil*=1.-smoothstep(.05,.13,1.-gN.y);c=solEte(c,vP.xz,dd,no);")
open(p,'w',encoding='utf8').write(s)
