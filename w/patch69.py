# patch 69 : sols d'été. Accotement élargi (0,3 à 1,5 m de gravier et de terre, ruban de 2,2 m), ombre portée du relief des talus rocheux (gOm, calculée dans solete.js)
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
p='./v8/roadmesh.js';s=open(p,encoding='utf8').read()
R("pf=[0,.35,.85,1.45].map(","pf=[0,.35,.85,1.45,2.2].map(")
R("b=P[Math.min(3,m+1)],sl=","b=P[Math.min(4,m+1)],sl=")
R("if(pr)for(let m=0;m<3;m++){const a=pr.b+m,c=b+m;","if(pr)for(let m=0;m<4;m++){const a=pr.b+m,c=b+m;")
R("(1.-smoothstep(.25,1.25,dh+(n2.r-.5)*1.1+(n3.g-.5)*.6))","(1.-smoothstep(mix(.25,.95,ete),mix(1.25,2.05,ete),dh+(n2.r-.5)*1.1+(n3.g-.5)*.6))")
open(p,'w',encoding='utf8').write(s)
p='./v8/gfx.js';s=open(p,encoding='utf8').read()
R(" {if(ete<.5){vec3 d0=reflectedLight.directDiffuse,d1=d0*gSh;"," if(ete>.5&&gOm<.999){vec3 d0=reflectedLight.directDiffuse;outgoingLight-=d0*(1.-gOm);reflectedLight.directDiffuse=d0*gOm;}\n {if(ete<.5){vec3 d0=reflectedLight.directDiffuse,d1=d0*gSh;")
open(p,'w',encoding='utf8').write(s)
