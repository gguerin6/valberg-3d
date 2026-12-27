import os
os.chdir('/home/claude/w')
def ed(f,L):
    s=open(f).read()
    for a,b in L:assert a in s,(f,a[:80]);s=s.replace(a,b)
    open(f,'w').write(s)
ed('solp.py',[("Yg=cv2.GaussianBlur(Yg,(0,0),.55)","""dc=-poly_d(MCH,X,Z);zc=(X>1616.4)&(X<1634.5)&(Z<-984)&(Z>-997);bas=np.interp(X,[1616,1634],[1550.62,1550.72]);Yg=np.where(zc&(dc<=.2)&(dc>-3.5),np.minimum(Yg,bas),Yg);Yg=np.where(zc&(dc>.2),np.maximum(Yg,bas+1.12-.10*np.maximum(dc-1.5,0)),Yg)
Yg=cv2.GaussianBlur(Yg,(0,0),.45)"""),
 ("c=np.where(pn>.5,.80-.62*np.clip(tn,0,1),c);c=np.where(ps>.5,.82-.60*np.clip(ts,0,1),c)","c=np.where(pn>.5,.70-.85*np.clip(tn,0,1),c);c=np.where(ps>.5,.74-.85*np.clip(ts,0,1),c)"),
 ("c=cv2.GaussianBlur(c,(0,0),3.5)","c=cv2.GaussianBlur(c,(0,0),1.8)")])
ed('place_m.py',[("[1551.65,1551.45,1551.25])),.45,BL","[1551.86,1551.86,1551.88])),.45,BL"),("(1621,-987.6),(1628,-988.6),(1636,-990.2)","(1621,-986.8),(1628,-987.7),(1636,-990)"),
 ("a*.62,a*.52,a*.5,TR","a*.70,a*.55,a*.56,TR")])
ed('place.py',[("'ENTREEPARKING',-.30,c-.61,.075","'ENTREE PARKING',-.32,c-.61,.074"),("return tuple((g+(c-g)*.62)*.90 for c in t)","return tuple((g+(c-g)*.42)*k for c,k in zip(t,(.86,.875,.90)))"),
 ("range(int(L[-1]*.7))","range(int(L[-1]*1.1))"),("(.17*b2[j,i]+.13*b3[j,i])*min(1,k*2.4)*ht/.3","(.22*b2[j,i]+.24*b3[j,i])*min(1,k*2.4)*ht/.3")])
ed('v8/paire.js',[("M==3?.20:.03","M==3?.05:.03"),
 ("smoothstep(.45,.75,m1.g+rag*.25)","smoothstep(.40,.62,m1.g+rag*.10)"),
 ("al=mix(al*1.45,sna*1.12,ne)","al=mix(al*mix(vec3(1.15,1.02,.92),vec3(1.45),noir),sna*1.12,ne)"),
 ("n=normalize(n+vec3(g.g-.5,0.,.5-g.b)*1.3","{float k=1.-smoothstep(14.,40.,dd);if(k>0.){vec2 q=vP.xz+vP.y*vec2(.7,.4);float e=.02,h0=fb(q*4.3)+.35*fb(q*13.);vec2 d=vec2(fb((q+vec2(e,0.))*4.3)+.35*fb((q+vec2(e,0.))*13.)-h0,fb((q+vec2(0.,e))*4.3)+.35*fb((q+vec2(0.,e))*13.)-h0)/e;n=normalize(n-vec3(d.x,0.,d.y)*k*(.05+.17*smoothstep(.02,.35,1.-n.y)));}}n=normalize(n+vec3(g.g-.5,0.,.5-g.b)*1.3")])
s=open('v8/shell.html').read();a="<p>La case « Photo aérienne »";assert a in s
if 'Place des Launes :' not in s:s=s.replace(a,"<p>Place des Launes : route, îlots, parkings et murets tracés sur la photo aérienne IGN ; chapelle, chalets, abri, kiosque et mobilier mesurés sur 24 panoramas libres de l’IGN (2026), puis comparés aux vues de rue de 2008 à 2024. Approchés : façades arrière, dessin mural (inventé), traces dans la neige, voitures, branches.</p>"+a,1);open('v8/shell.html','w').write(s)
