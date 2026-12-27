import re
def ed(f,L):
    p='./v8/'+f;s=open(p).read()
    for a,b in L:
        assert s.count(a)==1,(f,s.count(a),a[:80]);s=s.replace(a,b)
    open(p,'w').write(s)
ed('roadmesh.js',[
("if(!inV(x,z)||rnd()>.055)return;","if(!inV(x,z)||rnd()>.055)return;if(inL(x,z)&&bd2(x,z)>16)return;"),
("inV=(x,z)=>vil.some(","inL=(x,z)=>x>575&&x<1935&&z>-1335&&z<-277,bd2=(x,z)=>{let d=1e9;for(const b of O.builds){const p=b.r[0];d=Math.min(d,Math.hypot(p[0]-x,p[1]-z))}return d},inV=(x,z)=>vil.some("),
("for(const c of RF.CH){let sd=1;walk(c,27,","for(const c of RF.CH){let sd=1;{const pl=[];walk(c,41,(x,z,ux,uz,h)=>{if(!inL(x,z)||h>3.3)return;for(const s of[1,-1]){const X=x-uz*(h+1.7)*s,Z=z+ux*(h+1.7)*s;if(q(X,Z).sd<1||bd(X,Z)<1.2||poles.some(l=>Math.hypot(l[0]-X,l[2]-Z)<24))continue;pl.push([X,hAt(X,Z),Z,Math.atan2(ux,uz)]);poles.push(pl.at(-1));break}},12);for(let i=1;i<pl.length;i++)if(Math.hypot(pl[i][0]-pl[i-1][0],pl[i][2]-pl[i-1][2])<75)spans.push([pl[i-1],pl[i]])}walk(c,27,"),
("if(!inV(x,z)||h<1.9)return;","if(!inV(x,z)||h<1.9||inL(x,z)&&h<=3.3)return;"),
("rail={pos:[],nor:[],idx:[]},","rail={pos:[],nor:[],idx:[]},poles=[],spans=[],"),
(" console.log('routes',",""" {const w=[];for(const[a,b]of spans)for(const[dy,o]of[[8.0,-.35],[8.0,.35],[6.9,0]]){const L=Math.hypot(b[0]-a[0],b[2]-a[2]),n=10,sg=L*L*(dy>7?.00026:.0004),f=t=>[a[0]+(b[0]-a[0])*t+Math.cos(a[3])*o,a[1]+(b[1]-a[1])*t+dy-sg*4*t*(1-t),a[2]+(b[2]-a[2])*t-Math.sin(a[3])*o];for(let k=0;k<n;k++)w.push(...f(k/n),...f((k+1)/n))}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(w,3));G.deco.add(new T.LineSegments(g,new T.LineBasicMaterial({color:'#1c1f22',transparent:true,opacity:.8})));inst(mergeGeometries([paintG(new T.CylinderGeometry(.10,.155,9.4,9).translate(0,3.6,0),'#5d4a3a'),paintG(new T.BoxGeometry(1.0,.08,.08).translate(0,8.0,0),'#6e757a'),...[-.35,.35].map(x=>paintG(new T.CylinderGeometry(.035,.05,.13,8).translate(x,8.1,0),'#c9ced0')),paintG(new T.CylinderGeometry(.11,.09,.07,9).translate(0,8.33,0),'#f2f6fb')]),poles,vm)}
 console.log('poteaux',poles.length,'routes',""")])
ed('gfx.js',[("vP.xz/3.7,5.)).rg-.5)*1.25*","vP.xz/3.7,5.)).rg-.5)*.62*"),("vP.zx/14.3+.3,7.)).rg-.5)*1.15*","vP.zx/14.3+.3,5.)).rg-.5)*.42*"),("vP.xz/61.,5.)).rg-.5)*.8*","vP.xz/61.,5.)).rg-.5)*.40*"),("vec2 q=d1*.45*","vec2 q=d1*.20*"),("d2*.58*","d2*.42*"),("c=film(c*.90)","c=film(c*1.0)"),("c=mix(vec3(l),c,1.06);","c=mix(vec3(l),c,.97);")])
