import os
os.chdir('/home/claude/w')
def ed(f,L):
    s=open(f).read()
    for a,b in L:assert a in s,(f,a[:80]);s=s.replace(a,b)
    open(f,'w').write(s)
ed('orient.py',[("if l<4e-4 or Q[i][1] in(12,17):","if l<4e-4 or Q[i][1] in(12,17,0,1,2,15):"),
("n/=l;c=P.mean(0);o=[0,0]","n/=l;o=[0,0];tot=0"),
("""            for s in(0,1):
                m=n if s==0 else -n;q=Vector(c+m*.004)
                for d in D:
                    d=d if d@m>0 else -d
                    if abs(d@m)<.15:continue
                    if B.ray_cast(q,Vector(d),1.6)[0] is None:o[s]+=1
            F[i]=o[0]<=1 and o[1]>=4""","""            for a,b in((.5,.5),(.15,.2),(.85,.2),(.85,.8),(.15,.8)):
                c=(P[0]*(1-a)+P[1]*a)*(1-b)+(P[3]*(1-a)+P[2]*a)*b
                for s in(0,1):
                    m=n if s==0 else -n;q=Vector(c+m*.004)
                    for d in D[:9]:
                        d=d if d@m>0 else -d
                        if abs(d@m)<.15:continue
                        tot+=s
                        if B.ray_cast(q,Vector(d),1.6)[0] is None:o[s]+=1
            F[i]=o[0]<=.03*tot and o[1]>=.4*tot""")])
ed('maj1.py',[('"#a57d6c"','"#a47660"'),('"#a67b69"','"#a3745e"'),('"#937060"','"#8f6853"'),("stA=h('#b5a88f')","stA=h('#afa596')"),("CO,h('#a3947a'),55,'b')","CO,h('#968b79'),55,'b')"),
 ("# --- passe « vues anciennes »","R(\"tt=h('#cdbfa4')\",\"tt=h('#d8d0c1')\");R(\"tube([sx,sx+[0,.26,0]],[.12,.15],14,ME,h('#e9e9e4'),30)\",\"pass\")\n# --- passe « vues anciennes »")])
ed('veg.py',[("1552.9,1554.55,-7.6,-7.25","1552.9,1555.25,-7.6,-7.25"),("1554.55,1554.63,-7.7","1555.25,1555.33,-7.7"),("1554.60+.07*math.sin(u*2.1+d)*0","1555.30+0"),
 ("rng.poisson(9 if i<9 else 6)","rng.poisson(21 if i<9 else 14)"),(".024+.022*rng.random())",".011+.017*rng.random())"),
 ("n=6;b=rng.normal(0,.16,(n,n))","n=7;b=cv2.GaussianBlur(rng.normal(0,.30,(n,n)),(0,0),.8)")])
ed('core.py',[("\nr=cv2.resize(c3,(r.shape[1]","\nter=(XX>1499.6)&(XX<1507.9)&(ZZ>-1021.0)&(ZZ<-1015.5);c3=np.where(ter,np.minimum(c3,1552.35),c3)\nr=cv2.resize(c3,(r.shape[1]")])
ed('v8/paire.js',[("gl=.42;ro=.18;}","gl=.20;ro=.25;}"),
 ("vec2(w.x*7.3,vP.y*.42)).r*.40+texture2D(no,vec2(w.x*23.,vP.y*1.1)).g*.35+texture2D(no,vec2(w.x*1.1,vP.y*.33+.4)).b*.25","vec2(w.x*3.1,vP.y*.13)).r*.45+texture2D(no,vec2(w.x*8.3,vP.y*.21)).g*.35+texture2D(no,vec2(w.x*.9,vP.y*.30+.4)).b*.20"),
 ("smoothstep(.60-.16*bas,.80-.14*bas,k)","smoothstep(.535-.13*bas,.64-.10*bas,k)"),("vec3(.50,.415,.315)","vec3(.56,.47,.36)"),
 ("vec2(w.x*17.,vP.y*.6+.3)","vec2(w.x*5.7,vP.y*.17+.3)"),
 ("gl_FragColor=vec4(c,1.);\n  #include <fog_fragment>\n }`);\n const glass","if(M==14)c=mix(vec3(dot(c,vec3(.3,.59,.11)))*vec3(.98,1.,1.02),c,.35);\n  gl_FragColor=vec4(c,1.);\n  #include <fog_fragment>\n }`);\n const glass"),
 ("al*=M==15?","al*=M==2?max(vec3(.28),1.+(t-1.06)*2.1):M==15?"),("M==2?1.3:","M==2?.85:")])
