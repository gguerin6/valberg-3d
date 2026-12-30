# Sols d'été : herbe, grave, pierraille, sous-bois, pied des murs et accotements (v8/solete.js)
def lire(p):return open(p,encoding='utf8').read()
def ecrire(p,s):open(p,'w',encoding='utf8',newline='\n').write(s)
def un(s,a,b):
    assert s.count(a)==1,(s.count(a),a[:80]);return s.replace(a,b)
def entre(s,a,z,b): # de a (compris) à z (compris)
    assert s.count(a)==1,(s.count(a),a[:80]);i=s.index(a);j=s.index(z,i)+len(z);return s[:i]+b+s[j:]
p='v8/gfx.js';s=lire(p)
s=entre(s,'export const SOLETE=`','`;',"import{SE,SOLETE,SOLBLOC,SOLNOR}from'./solete.js';export{SOLETE};")
s=un(s,"uVi:VIL,...U});\n   s.vertexShader","uVi:VIL,...U});SE.pose(s.uniforms);\n   s.vertexShader")
s=entre(s,'if(ete>.5){vec3 c=gPh;float cour=0.;','gRock=1.;}','${SOLBLOC}')
s=entre(s,'if(ete>.5){vec2 h1=texture2D(sn,vP.xz/1.3).rg-.5,','c*.25-gE;','if(ete>.5){${SOLNOR}')
ecrire(p,s)
p='v8/roadmesh.js';s=lire(p)
s="import{SE,SOLVO}from'./solete.js';"+s
s=un(s,"head(s);s.vertexShader=s.vertexShader.replace('attribute vec4 aR;','attribute vec4 aR,aS;varying vec4 vS;')","Object.assign(s.uniforms,SE.un());head(s);s.vertexShader=s.vertexShader.replace('attribute vec4 aR;','attribute vec4 aR,aS;varying vec4 vS;')")
s=un(s,"varying vec4 vS;float gLoc;vec2 gG;'+","varying vec4 vS;float gLoc;vec2 gG;'+SOLVO+")
s=un(s,'float o2,h2;vec3 gr=terreC(vP.xz,9.,0.,dd,no,g2,o2,h2);gr=mix(gr,vec3(dot(gr,vec3(.33))),.45)*.92;',"float o2,h2;vec3 gr;if(ete>.5)gr=accoE(vP.xz,dd,${bord?'max(-vR.x,0.)+max(W-vS.y,0.)*(1.-min(vS.z*2.5,1.))':'al-hr'},abs(normalize(vNw).y),n3,no,g2);else{gr=terreC(vP.xz,9.,0.,dd,no,g2,o2,h2);gr=mix(gr,vec3(dot(gr,vec3(.33))),.45)*.92;}")
s=entre(s,"${bord?'float herb=0.;':","herb*.85*ete);",'')
# en ville la chaussée va jusqu'au bord : poussière en feston sur les derniers centimètres, et la bande de rive le sait
s=un(s,"as=mix(as,gr,ac);g=mix(g*.55,g2,ac);lis*=1.-ac;}","as=mix(as,gr,ac);g=mix(g*.55,g2,ac);lis*=1.-ac;}\n ${bord?'':'if(ete>.5&&vS.w>.01){float e=al-W+.05+(n3.g-.5)*.34+(n2.r-.5)*.16+(texture2D(no,vP.xz/.37).r-.5)*.12;as=mix(as,vec3(.160,.151,.134)*(.55+.9*hh),.8*vS.w*(1.-lot)*(1.-max(vR.w,0.))*smoothstep(-.015,.03,e));}'}")
i=s.index('const ur=(x,z)=>{');j=s.index('};',i)+2;u=s[i:j]
s=un(s,"const at=new Map(),acco=",u.replace('const ur=','const urB=')+"const at=new Map(),acco=")
s=un(s,"t.aS.push(s,Math.min(hr,w-.1),0,0)","t.aS.push(s,Math.min(hr,w-.1),.4*urB(c[0],c[2]),0)")
ecrire(p,s)
