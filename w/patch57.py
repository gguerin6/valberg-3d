# Verts d'été ramenés à ceux des photos de rue (rouge/vert mesuré 0,96 sur les photos, 0,76 dans le jeu) : prairie, épicéas, mélèzes.
def rem(p,L):
    s=open(p,encoding='utf8').read()
    for a,b in L:
        assert s.count(a)==1,(p,a[:60],s.count(a));s=s.replace(a,b)
    open(p,'w',encoding='utf8',newline='').write(s)
rem('v8/gfx.js',[
 ("a.b=min(a.b,(a.r+a.g)*.36);","a=mix(a,a*vec3(1.27,.985,1.10)*.86,gr*(sai>.5?.4:1.));a.b=min(a.b,(a.r+a.g)*.39);"),
 ("vec3(.085,.105,.040)*(.7+.6*g1.g)","vec3(.096,.103,.044)*(.7+.6*g1.g)"),
 ("vec3(.030,.044,.018)*(.7+.6*vSd)","vec3(.037,.044,.020)*(.7+.6*vSd)"),
 ("mix(vec3(.006,.012,.005),vec3(.050,.068,.026)","mix(vec3(.009,.012,.006),vec3(.060,.066,.029)"),
 ("mix(vec3(.013,.023,.007)","mix(vec3(.018,.023,.009)"),
 (":vec3(.100,.126,.042)",":vec3(.116,.123,.047)"),
 # mélèzes de près : feuillage olive, tronc gris-brun
 ("float tr=step(.68,vMapUv.x),cd=length(vViewPosition)","if(ete>.5&&vMapUv.x>.334&&vMapUv.x<.667&&(sai<.5||sai>1.5))diffuseColor.rgb*=vec3(.66,.52,.52);float tr=step(.68,vMapUv.x),cd=length(vViewPosition)"),
 ("diffuseColor.rgb*vec3(1.06,1.,.92),tr*ete)","mix(vec3(dot(diffuseColor.rgb,vec3(.333))),diffuseColor.rgb,.55)*vec3(.60,.57,.53),tr*ete)"),
 # talus raides autour des bourgs : roche en bancs, fissures, herbe sèche entre les blocs
 ("c=solEte(c,vP.xz,dd,no);{float gv","c=solEte(c,vP.xz,dd,no);{float vz=0.;for(int i=0;i<4;i++)vz=max(vz,1.-smoothstep(1.6,2.6,distance(vP.xz,uVi[i].xy)/uVi[i].z));float rs=smoothstep(.08,.23,1.-gN.y+(n1.g-.5)*.22+(fn-.5)*.12)*vz;if(rs>.01){float rw=smoothstep(.35,.65,abs(gN.x)/(abs(gN.x)+abs(gN.z)+1e-4));vec2 ra=vec2(vP.x*.8+vP.z*.35,vP.y),rq=vec2(vP.z*.8-vP.x*.35,vP.y);vec3 r1=mix(texture2D(no,ra*vec2(.045,.11)).rgb,texture2D(no,rq*vec2(.045,.11)).rgb,rw),r2=mix(texture2D(no,ra*vec2(.13,.30)).rgb,texture2D(no,rq*vec2(.13,.30)).rgb,rw),r3=mix(texture2D(no,ra*vec2(.55,.95)).rgb,texture2D(no,rq*vec2(.55,.95)).rgb,rw);float ly=rq.y*.95+(r1.g-.5)*5.+(r2.r-.5)*1.7,fw=fwidth(ly),fi=mix(1.,mix(smoothstep(.0,.20,abs(fract(ly)-.5)),.85,smoothstep(.3,.9,fw)),smoothstep(.35,.6,r2.b));float bk=smoothstep(.36,.66,r2.g*.6+r3.r*.4);vec3 ro=mix(vec3(.098,.080,.062),vec3(.292,.258,.212),bk)*(.42+.58*fi)*(.80+.4*r1.b);float he=smoothstep(.46,.60,r1.r*.45+r2.b*.35+r3.g*.20+(1.-rs)*.16);vec3 hs=mix(c*vec3(.92,.80,.80),vec3(.128,.114,.058)*(.5+1.*r3.g),.62);c=mix(c,mix(ro,hs,he),rs);}}{float gv")])
# faux clocher de l'ancienne version : le vrai est dans va_s.js
rem('v8/app.js',[("const v=tw(6.932055,44.094881,1.7,13,st,.5,0);{const{c,u,w,y}=v;bx([c[0]-u[0]*.18-w[0]*.18,c[1]-u[1]*.18-w[1]*.18],u,w,.36,.36,y+13,y+17,wd);bx([c[0]-u[0]*1.25-w[0]*.17,c[1]-u[1]*1.25-w[1]*.17],u,w,2.5,.34,y+15.3,y+15.66,wd)}","")])
