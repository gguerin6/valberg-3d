# forêt profonde : les bouquets lointains laissent place aux vrais arbres (relevé LiDAR) près de la caméra, sur téléphone aussi
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
p='./v8/gfx.js';s=open(p,encoding='utf8').read()
R("vNr=(dNr-nr+.8)/.8;vHm=position.y*hh;","if(position.z<9.)dNr=distance(cameraPosition.xz,bp.xz);vNr=(dNr-nr+.8)/.8;vHm=position.y*hh;")
R("clumpM:farMk({value:0})","clumpM:farMk(NR3)")
open(p,'w',encoding='utf8').write(s)
p='./v8/app.js';s=open(p,encoding='utf8').read()
R("else{const n=l.length,a=k=>l.reduce","else{for(const t of l){const q=key(t[0],t[1]);let g=gridC.get(q);if(!g)gridC.set(q,g=[]);g.push(...t)}const n=l.length,a=k=>l.reduce")
R("bk=Array.from({length:B*B*4},()=>[]),grid=new Map(),","bk=Array.from({length:B*B*4},()=>[]),grid=new Map(),gridC=new Map(),")
R("O.nT=nT;TG=","for(const[k,g]of gridC)gridC.set(k,new Float32Array(g));O.nT=nT;TG=")
R("if(d<NR)l.push([d,t])}}","if(d<NR)l.push([d,t])}const w=gridC.get(key(x+a*GS,z+b*GS));if(w&&Math.abs(a)<3&&Math.abs(b)<3)for(let i=0;i<w.length;i+=4){const X=w[i],Z=w[i+1],d=Math.hypot(X-x,Z-z);if(d<NRC&&RF.q(X,Z).sd>=1.5){const q=Math.abs(Math.sin(X*12.9+Z*78.2)*43758.5)%1;l.push([d,[X,hAt(X,Z)-.25,Z,w[i+2],q*6.283,.86+.3*q,w[i+3]]])}}}")
R("let cx=1e9,cz=1e9;refresh=","const NRC=56;let cx=1e9,cz=1e9;refresh=")
# premier balcon de chaque façade : sert à placer l'enseigne d'un commerce sur le garde-corps
R("const m=.35;bx([p[0]+d[0]*m,p[1]+d[1]*m],d,o,L-2*m,1.25,y-.1,y+.05,edge,","const m=.35;if(k===1)(O.BAL??=[]).push([p[0],p[1],d[0],d[1],L,y]);bx([p[0]+d[0]*m,p[1]+d[1]*m],d,o,L-2*m,1.25,y-.1,y+.05,edge,")
open(p,'w',encoding='utf8').write(s)
