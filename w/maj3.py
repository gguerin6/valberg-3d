s=open('v8/paire.js').read()
def R(a,b):
    global s;assert a in s,a[:70];s=s.replace(a,b,1)
R("float sc=M==0?.62:M==1?1.3:M==2?2.5:M==3?.55:M==4||M==11?.50:1.5;int L=M<3?M:M==3?3:M==4||M==11?4:5;","float sc=M==0?1.2:M==1?1.3:M==2?2.5:M==3?.55:M==4||M==11?.50:M==15?4.:M==13?.8:1.5;int L=M<3?M:M==3?3:M==4||M==11?4:M==15?7:M==13?8:5;")
R("if(M<6||M==11){","""if(M==12){n=normalize(vec3(vT.x-1.,0.,vT.y-1.)+1e-5);float xz=clamp(length(vT-1.),0.,.999);n=normalize(vec3(vT.x-1.,sqrt(1.-xz*xz),vT.y-1.));vec3 g=texture(mn,vec3(vP.xz/1.3,10.)).rgb,g2=texture(mn,vec3(vP.zx/.37+.3,10.)).rgb;float b1=texture2D(no,vP.xz/.55).r,b2=texture2D(no,vP.xz/.16).g;n=normalize(n+vec3(g.g-.5,0.,.5-g.b)*1.3+vec3(g2.g-.5,0.,.5-g2.b)*.8);al=vec3(.86,.875,.90)*(.93+.12*b1)*(.95+.08*b2);al=mix(al,vec3(.42,.36,.29),smoothstep(.70,.86,b1*.55+b2*.45)*.55);gl=.03;ro=.8;}
  else if(M==17){vec3 q=al;al*=.85+.3*texture2D(no,vP.xy/.3).r;}
  else if(M==16){ // tôle ondulée en polyester armé, salie par le bas
   float w1=texture2D(no,vec2(vT.x/.9,vT.y/2.7)).r,w2=texture2D(no,vec2(vT.x/.11,vT.y/2.1)).g,w3=texture2D(no,vT/.085).b,w4=texture2D(no,vT.yx/vec2(.031,.027)).r;float bas=1.-smoothstep(.45,1.25,vT.y-floor(vT.y/50.)*50.+0.);
   al*=.90+.20*w1;al*=.93+.14*w3;al*=.90+.20*w4;al*=1.-.24*smoothstep(.50,.80,w2);al=mix(al,al*vec3(.62,.60,.42),bas*(.35+.65*w2)*.75);al=mix(al,vec3(.30,.33,.17),smoothstep(.55,.80,w1*.5+w3*.5)*bas*.45);gl=.06;ro=.55;vec2 tr=vec2(w3-.5,w4-.5)*.22;n=normalize(fn+vec3(tr.x,tr.y,0.));a+=SUN*.05*(1.-s);}
  else if(M<6||M==11||M==13||M==15){""")
R("al*=M==0?mix(vec3(1.),t,.78)","al*=M==15?mix(vec3(1.),t,.85):M==13?mix(vec3(1.),t,.85):M==0?mix(vec3(1.),t,.95)")
R("M==1?.6:.8)*","M==1?.6:M==15?1.5:M==13?1.6:M==4||M==11?1.2:.8)*")
R("if(M<3||M==5){al*=","if(M<3||M==5||M==15){al*=")
R("else al*=.84+.32*d3;","else al*=.88+.24*d3;")
# court
i=s.index(" const X=J.g.x");j=s.index(" {const g=new T.BufferGeometry(),n=gp.length/3;")
new=open('court.js').read();s=s[:i]+new+s[j:]
s=s.replace("const x=1499.0,z=-1005.75,y=hAt(x,z)","const x=1497.7,z=-1006.42,y=1550.16")
s=s.replace("new T.PlaneGeometry(.82,1.64)","new T.PlaneGeometry(.78,1.56)").replace("m.position.set(x,y+2.35,z+.05)","m.position.set(x+.035,y+3.02,z+.015)").replace("new T.CylinderGeometry(.03,.03,3.3,10)","new T.CylinderGeometry(.03,.03,3.86,10)").replace("k.position.set(x-.04,y+1.6,z)","k.position.set(x,y+1.88,z)").replace("m.rotation.y=.95","m.rotation.y=1.0")
open('v8/paire.js','w').write(s)
