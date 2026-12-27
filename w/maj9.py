import os
os.chdir('/home/claude/w')
def ed(f,L):
    s=open(f).read()
    for a,b in L:assert a in s,(f,a[:80]);s=s.replace(a,b)
    open(f,'w').write(s)
ed('patch6.py',[("p.z[j*p.w+i],p.n>3);\")","p.z[j*p.w+i],p.n>3);{const x=p.x0+i*p.dx,z=p.z0+j*p.dz,k=j*p.w+i;if(p.n>3&&x>1499.4&&x<1508.4&&z<-1012.5&&z>-1021)o[k]=Math.min(o[k],z>-1019.2?1552.35:1554.2)}\")")])
s=open('patch6.py').read();s=s.replace("o[j*p.w+i]=RF.grade(p.x0+i*p.dx,p.z0+j*p.dz,p.z[j*p.w+i],p.n>3);{","{o[j*p.w+i]=RF.grade(p.x0+i*p.dx,p.z0+j*p.dz,p.z[j*p.w+i],p.n>3);{").replace("1552.35:1554.2)}","1552.35:1554.2)}}");open('patch6.py','w').write(s)
ed('v8/paire.js',[
 (" vec3 refl(vec3 r)"," float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}\n float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1.,0.)),f.x),mix(h2(i+vec2(0.,1.)),h2(i+1.),f.x),f.y);}\n float fb(vec2 p){return vn(p)*.55+vn(p*2.13+7.7)*.29+vn(p*4.7+3.1)*.16;}\n vec3 refl(vec3 r)"),
 ("float k=texture2D(no,vec2(w.x*3.1,vP.y*.13)).r*.45+texture2D(no,vec2(w.x*8.3,vP.y*.21)).g*.35+texture2D(no,vec2(w.x*.9,vP.y*.30+.4)).b*.20;","float k=fb(vec2(w.x*62.,vP.y*1.5))*.50+fb(vec2(w.x*11.,vP.y*.7+5.))*.34+vn(vec2(w.x*2.3,vP.y*.6))*.16;"),
 ("smoothstep(.535-.13*bas,.64-.10*bas,k)","smoothstep(.56-.14*bas,.70-.08*bas,k)"),
 ("smoothstep(.60,.75,texture2D(no,vec2(w.x*5.7,vP.y*.17+.3)).b)","smoothstep(.55,.75,fb(vec2(w.x*47.+3.,vP.y*.9)))"),
 ("float f1=texture2D(no,vec2(w.x/.31,w.y/3.9)).r*.6+texture2D(no,vec2(w.x/.083,w.y/2.3)).g*.4,n1=texture2D(no,w/1.7).r,n2=texture2D(no,w/.43).b,n3=texture2D(no,w/.09).g;","float f1=fb(vec2(w.x*17.,w.y*.8)),n1=fb(w*1.9),n2=fb(w*6.+9.),n3=fb(w*23.);"),
 ("al*=1.-.42*jo;","al*=1.-.24*jo;"),
 ("al*=M==2?max(vec3(.28),1.+(t-1.06)*2.1)","al*=M==2?max(vec3(.42),1.02+(mix(vec3(dot(t,vec3(.3,.59,.11))),t,.35)*vec3(.99,1.,1.05)-1.05)*1.25)"),
 ("float d1=texture2D(no,w/vec2(7.,3.6)).r,d2=texture2D(no,w/vec2(.75,5.2)).g,d3=texture2D(no,w/1.9).b;","float d1=fb(w/vec2(2.4,1.3)),d2=fb(w/vec2(.13,1.7)),d3=fb(w/.55);")])
ed('maj1.py',[('"#a47660"','"#a07261"'),('"#a3745e"','"#9f715f"')])
ed('veg.py',[("rf_=h('#857e72')","rf_=h('#857e72')")])
