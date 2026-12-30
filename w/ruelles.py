# Vieux Beuil : relief fin au laser (0,83 m) et tracé des ruelles pavées. À lancer depuis w/ :
#   python ruelles.py DOSSIER   (DOSSIER contient MNT.npy, laser IGN à 50 cm, origine x 1960, z -1920 ; non fourni)
# Sorties : v8/site/d/village4.png (altitudes) et v8/site/d/ruelles.png (tracé, axe des pavés, distance aux murs)
import json,sys,math,numpy as np
from PIL import Image,ImageDraw
I,J_,CW,CH,N=768,244,47,30,12   # case de départ et taille en cases de 10 m
E=json.load(open('releve/ruelles_beuil.json'))
W,H,NX,NY=9595.894481236453,8015.0048537295725,960,802
a,b=W/NX,H/NY;w,h=CW*N+1,CH*N+1;x0,z0=(I+.5)*a-W/2,(J_+.5)*b-H/2;dx,dz=a/N,b/N
print('terrain',w,h,'x',round(x0),round(x0+(w-1)*dx),'z',round(z0),round(z0+(h-1)*dz),'pas',round(dx,3))
M=np.load(sys.argv[1]+'/MNT.npy').astype(float)
def flou(M,n):
    for _ in range(n):
        for ax in(0,1):M=(np.roll(M,1,ax)+2*M+np.roll(M,-1,ax))/4
    return M
R=flou(M,2)
def lis(R,X,Z):
    u=(X-1960)*2-.5;v=(Z+1920)*2-.5;i=np.floor(u).astype(int);j=np.floor(v).astype(int);s=u-i;t=v-j
    return(R[j,i]*(1-s)+R[j,i+1]*s)*(1-t)+(R[j+1,i]*(1-s)+R[j+1,i+1]*s)*t
X,Z=np.meshgrid(x0+np.arange(w)*dx,z0+np.arange(h)*dz);G=lis(R,X,Z)
# place Joseph Garnier : le lissage du relief déborde au pied des murs de soutènement ; sol ramené à sa vraie altitude jusque sous le mur
def dans(l):
    c=np.zeros(X.shape,bool)
    for(ax,az),(bx,bz) in zip(l,l[1:]+l[:1]):
        if az!=bz:c^=((az>Z)!=(bz>Z))&(X<(bx-ax)*(Z-az)/(bz-az)+ax)
    return c
def replat_C(X,Z,G):
    import numpy as np
    I=np.interp
    # A : maison grise, grand mur de la rue, escaliers
    u=(X-3050.317)*.93785+(Z+1459.806)*.34705;k=-(X-3050.317)*.34705+(Z+1459.806)*.93785
    F=I(u,[-3,-1,.5,2,3.5,5,8,11,12.5,14,19.8],[9.25,8.65,8.3,8,7.8,7.35,7.1,6.8,6.7,6.45,6.4]);R=I(u,[-3,.5,6.5,12.5,17,21],[1449.75,1450,1450.45,1450.75,1451.1,1451.35]);H=I(u,[-3,.5,5,17],[1452.5,1452.7,1452.8,1452.97])
    m=(u>-3)&(u<21.3)&(k>F-1)&(k<F+2.5);G=np.where(m,np.minimum(G,R+.03),G)
    m=(u>16.9)&(u<19.9)&(k>4.3)&(k<=F-1);G=np.where(m,np.minimum(G,1451.2),G)
    m=(u>-3)&(u<16.9)&(k<=F-1)&(k>np.where(u<-.5,3.2,2.7));G=np.where(m,H,G)
    m=(u>-.5)&(u<15.6)&(k<=2.7)&(k>-.3);G=np.where(m,1454.45,G)
    m=(u>6.9)&(u<9.0)&(k>.9)&(k<3.6);G=np.where(m,1452.9,G)
    m=(u>12.2)&(u<18.4)&(k>=-1.7)&(k<0);G=np.where(m,np.minimum(G,1454.45),G)
    m=(u>12.4)&(u<18.0)&(k<-1.7)&(k>-4);G=np.where(m,1457.0,G)
    m=(u>=15.6)&(u<18.9)&(k>.4)&(k<=2.7);G=np.where(m,np.minimum(G,1453.0),G)
    m=(u>=18.5)&(u<20.3)&(k>.3)&(k<4);G=np.where(m,np.minimum(G,1454.4),G)
    m=(u>18.2)&(u<20.1)&(k<=.3)&(k>-3.2);G=np.where(m,np.minimum(G,1454.4+(.75-k)*.6),G)
    # B : garage, talus, murs jusqu'à la crêperie
    u=(X-3084)*.94342+(Z+1440.6)*.33161;k=-(X-3084)*.33161+(Z+1440.6)*.94342
    F=I(u,[4.9,6.3,9,12,14],[1.35,1.3,1.3,1.72,2]);R=I(u,[0,9,14,21],[1452.05,1452.4,1452.85,1453.3]);U=I(u,[12,14,17,19.5],[-1.7,-1.35,-1.05,-1.3]);a=I(u,[12,13.4,17,17.9,20],[1454.9,1455.62,1455.72,1456,1456.15]);z=I(u,[11,14,17,20],[1456.2,1456.7,1457.15,1457.35])
    m=(u>.2)&(u<20.6)&(k>F-1)&(k<F+2.5);G=np.where(m,np.minimum(G,R),G)
    m=(u>.3)&(u<6.4)&(k>-1.2)&(k<=F-1);G=np.where(m&((u<4.9)|(k>-.3)),np.minimum(G,R),G)
    m=(u>.5)&(u<4.9)&(k<=-1.2)&(k>-5);G=np.where(m,1454.95,G)
    m=(u>12.3)&(u<20)&(k<=F-1)&(k>U-1);G=np.where(m,a+(z-a)*np.clip((F-.35-k)/(F-.35-U),0,1)-.1,G)
    m=(u>11.3)&(u<19.5)&(k<=U-1)&(k>-5);G=np.where(m,1458.3,G)
    return G
def replat_I(X,Z,G):# rue du Souvenir Français, rue du Castel, haut de la rue des Plattes. Dans replat(G) : G=replat_I(X,Z,G) ; X, Z à la forme de G
    import numpy as np
    I=np.interp
    def F(a,d,o):return (X-a[0])*d[0]+(Z-a[1])*d[1],(X-a[0])*o[0]+(Z-a[1])*o[1]
    f=lambda k,a,b,c,d:np.clip((k-a)/(b-a),0,1)*np.clip((d-k)/(d-c),0,1) # plein entre b et c, raccord doux de part et d'autre
    # 305 : trottoir et rue au pied de la façade (le laser y descend d'un mètre)
    u,k=F((3319.5,-1344.09),(-.99953,.03067),(-.03067,-.99953));t=f(k,-1.2,-.7,1.6,3.2)*f(u,-1,.2,12.6,13.4);G=G+(I(u,[0,12.5],[1470.72,1471.0])-G)*t
    # 811 : seuil des portes ; le terrain garde sa chute sous la barrière
    u,k=F((3332.84,-1344.51),(-.99994,.01),(-.01,-.99994));t=f(k,-1.2,-.7,1.6,3)*f(u,4.6,6.2,13.2,14.2);G=G+(1470.74-G)*t
    # 2380 et 2379 : devant des portes, avant la rampe pavée
    u,k=F((3283.4,-1344.55),(-.757,-.653),(.653,-.757));t=f(k,-1,-.5,1.0,2.6)*f(u,-.4,.3,5.4,8.0);G=G+(1469.12-G)*t
    u,k=F((3285.88,-1340.93),(-.7407,-.6718),(.6718,-.7407));t=f(k,-.9,-.4,1.0,2.4)*f(u,.2,1.6,3.6,4.2);G=G+(np.maximum(G,1468.75)-G)*t
    # mur de soutien de la rue des Plattes : chaussée nette au pied, terre tenue derrière
    p=[(0,0),(5,-1.3),(9,-2.9),(12,-4.2),(14.3,-5.1),(16.8,-6.2),(18.7,-8.3),(20.6,-10.6)];U=X-3326;V=Z+1322.4;b=np.full(X.shape,1e9);e=np.zeros(X.shape);x=np.zeros(X.shape)
    for (a,c),(g,h) in zip(p,p[1:]):
        L=np.hypot(g-a,h-c);d=((g-a)/L,(h-c)/L);s=np.clip((U-a)*d[0]+(V-c)*d[1],0,L);n=np.hypot(U-a-s*d[0],V-c-s*d[1]);q=(U-a)*-d[1]+(V-c)*d[0];m=n<b;b=np.where(m,n,b);e=np.where(m,np.sign(q)*n,e);x=np.where(m,a+s*d[0],x)
    m=(U>-.5)&(U<21.5);G=np.where(m&(e>-.45)&(e<1.9),np.minimum(G,I(x,[0,5,9,12,14.3,16.8,18.7,20.6],[1452.6,1452.35,1451.6,1451.05,1450.7,1450.3,1450.0,1449.9])),G)
    G=np.where(m&(e<=-.45)&(e>-1.6),np.minimum(np.maximum(G,I(x,[0,10,14.4,20.6],[1455.6,1455.7,1453.4,1452.9])),I(x,[0,10,14.4,20.6],[1455.8,1455.9,1453.8,1453.3])),G)
    return G
def replat_E(X,Z,G):# haut de l'avenue du Comté de Beuil : rampe et mur du 317, cour, voie du 818, seuil de la salle des fêtes
    import numpy as np
    I=np.interp;L=.99995;a,b=.697/L,.717/L
    u=(X-3201.54)*a+(Z+1431.76)*b;k=-(X-3201.54)*b+(Z+1431.76)*a
    W=I(u,[-31.4,-29.6,-28.1,-26.6,-24,-22,-20,-17,-15,-13,-11,-9,-7.5,-5.6,-5],[10.25,12.3,14.2,15.9,15.8,15.6,15,14.3,13.7,13.4,13.2,13,12.6,12.2,12.2])
    R=I(u,[-32,-27,-24,-20,-18,-16,-14,-12,-10,-8,-6,-4,4],[1467.65,1467.65,1467.55,1467.4,1467.2,1467,1466.7,1466.4,1466.1,1465.9,1465.6,1465.35,1465.5])
    F=I(u,[-31.4,-29.6,-28.1,-26.6,-25,-20,-15,-10,-6,-3],[1467,1465.9,1464.6,1463.6,1463.55,1463.9,1464.2,1464.6,1464.95,1465.15])
    m=(u>-31.4)&(u<-5)&(k>W-1.15)&(k<W+2);G=np.where(m,np.minimum(G,F),G)
    m=(u>-31.4)&(u<-5)&(k<=W-1.15)&(k>8.8);G=np.where(m,R-.03,G)
    m=(u>-9)&(u<-5)&(k>8.0)&(k<=np.minimum(W-1.15,10));G=np.where(m,R-.03,G)
    m=(u>=-5)&(u<.7)&(k>8.0)&(k<12);G=np.where(m,R+(I(u,[-5,2],[1465.1,1465.3])-R)*np.clip((k-10.5)/1.5,0,1),G)
    m=(u>-9.2)&(u<3.1)&(k>-3)&(k<=np.where(u<.7,8.0,8.0-(u-.7)*2.1));G=np.where(m,1467.42,G)
    B=I(u,[3,5,8,11,14,16.6,21.5],[1467.1,1467.3,1467.45,1467.3,1467,1466.7,1466.55])
    m=(u>=.7)&(u<22)&(k>np.where(u<3.1,8.0-(u-.7)*2.1,-1))&(k<11);t=B-(B-1465.9)*np.clip((k-1)/11,0,1);G=np.where(m&~((u<3.1)&(k<3)),t,G)
    u=(X-3099.62)*.82098-(Z+1470.31)*.57098;k=(X-3099.62)*.57098+(Z+1470.31)*.82098 # salle des fêtes
    m=(u>1.5)&(u<11)&(k>-2.3)&(k<2.5);G=np.where(m,1464.6,G)
    return G
def replat_P(X,Z,G):# vieux village : rue des Plattes, terrasse et rampe tenues par un mur (tracé repris dans be_ruelles.js)
    import numpy as np
    p=[(3241.5,-1330),(3243.2,-1329.2),(3244.7,-1328.5),(3246,-1327.6),(3247.3,-1327.2),(3248.3,-1327),(3249.3,-1326.1),(3250.3,-1324.9),(3251.85,-1324.35)];S=[0]
    for a,b in zip(p,p[1:]):S.append(S[-1]+np.hypot(b[0]-a[0],b[1]-a[1]))
    B=np.full(X.shape,1e9);e=np.zeros(X.shape);x=np.zeros(X.shape)
    for i,(a,b) in enumerate(zip(p,p[1:])):
        L=S[i+1]-S[i];d=((b[0]-a[0])/L,(b[1]-a[1])/L);s=np.clip((X-a[0])*d[0]+(Z-a[1])*d[1],0,L);n=np.hypot(X-a[0]-s*d[0],Z-a[1]-s*d[1]);q=(X-a[0])*-d[1]+(Z-a[1])*d[0];m=n<B;B=np.where(m,n,B);e=np.where(m,np.sign(q)*n,e);x=np.where(m,S[i]+s,x)
    m=(x>.05)&(x<S[-1]-.05)
    b=np.interp(x,S,[1453.2,1452.85,1452.65,1452.5,1452.35,1452.15,1451.85,1451.62,1451.5]);h=np.interp(x,S,[1453.3,1453.65,1454.0,1454.3,1454.45,1454.5,1454.52,1454.52,1454.52])
    # Placette : bosse du laser sous l'avancée vitrée du 2342
    u=(X-3250.43)*.896+(Z+1321.84)*.444;k=(X-3250.43)*-.444+(Z+1321.84)*.896;q=(k>-1.2)&(k<2.9)&(u>-.4)&(u<7.5);R=2.95
    qx=X+(R-k)*-.444;qz=Z+(R-k)*.896;i=np.clip(np.round((qx-x0)/dx).astype(int),0,G.shape[1]-1);j=np.clip(np.round((qz-z0)/dz).astype(int),0,G.shape[0]-1);G=np.where(q,np.minimum(G,G[j,i]+.05*(R-k)),G)
    G=np.where(m&(e>-.95)&(e<1.7),np.minimum(G,b),G);G=np.where(m&(e<=-.95)&(e>-2.6),np.minimum(np.maximum(G,h),h+.05),G)
    return G
def replat_S(X,Z,G):# place San-Bastia : terrasse tenue par un mur (laser), marches le long, devant de la maison 302 (repères repris dans be_ruelles.js)
    import numpy as np
    I=np.interp;u=(X-3149.2)*.961+(Z+1357.75)*.276;k=(X-3149.2)*-.276+(Z+1357.75)*.961
    m=(u>.2)&(u<6.2)&(k>-.75)&(k<1.7);G=np.where(m,np.minimum(G,I(u,[0,2,4,5,6.2],[1442.02,1442.18,1442.55,1442.85,1443.2])),G)
    m=(u>.2)&(u<6.2)&(k<=-.75)&(k>-3);G=np.where(m,I(u,[3.3,6],[1444.2,1443.25]),G)
    return G
def replat_B(X,Z,G):# San-Bastia, angle sud-ouest (repères repris dans b2_j.js) : pente pavée, passage de béton, ruelle vers l'ouest et le long du pignon de la 808. Sol du laser, que l'abaissement sous les maisons avait creusé de plus d'un mètre
    import numpy as np
    I=np.interp;Y=lis(R,X,Z);c=lambda *p:dans(list(p))
    m=c((3129.0,-1350.8),(3136.2,-1350.9),(3139.9,-1352.9),(3141.2,-1353.6),(3143.9,-1352.4),(3144.4,-1350.3),(3141.0,-1341.2),(3139.0,-1344.4),(3132.5,-1347.3),(3129.0,-1344.6));G=np.where(m,Y,G)
    y=I(X,[3136.3,3137.2,3138.4,3139.5,3140.6],[1440.55,1440.7,1440.78,1441.15,1441.45]);m=c((3140.6,-1354.1),(3141.2,-1353.5),(3139.9,-1352.86),(3136.2,-1350.7),(3136.5,-1354.6));G=np.where(m,y-.08,G)
    m=c((3136.9,-1348.3),(3140.5,-1348.3),(3140.9,-1343.4),(3136.9,-1343.4));G=np.where(m,np.minimum(G,I(Z,[-1348.3,-1347,-1346,-1345,-1344],[39.35,38.95,38.45,38.05,37.8])+1400),G) # sous la terrasse
    m=c((3140.3,-1349.3),(3143.9,-1349.7),(3143.4,-1347.9),(3140.3,-1347.9));G=np.where(m,np.minimum(Y,1440.3-.47*np.maximum(0,X-3141.4)),G) # sous le palier et les marches
    m=c((3142.1,-1352.08),(3141.25,-1353.5),(3139.9,-1352.86),(3140.75,-1351.44));G=np.where(m,np.minimum(Y,1441.3),G)
    m=c((3129.2,-1349.3),(3137.3,-1348.6),(3137.3,-1344.9),(3132.5,-1346.9),(3129.0,-1345.6));G=np.where(m,np.minimum(G,1437.2+.1*np.clip(X-3132.5,-3,5)),G) # recoin entre l'aile 2743 et la 2313
    U=(X-3143.6)*.9398+(Z+1349.6)*.3417;K=(X-3143.6)*.3417-(Z+1349.6)*.9398 # pied de la 808 : de plain-pied avec la chaussée, plus haute que le laser d'une vingtaine de cm
    G=np.where((U>np.where(K<0,.9,.4))&(U<11.3)&(K>-1.3)&(K<1.6),I(U,[0,.95,1.9,2.85,3.8,4.75,5.7,6.65,7.6,8.55,9.5,10.45],[1441.42,1441.52,1441.62,1441.71,1441.78,1441.83,1441.88,1441.91,1441.94,1441.94,1441.93,1441.88])+.04*K,G)
    return G
def replat_K(X,Z,G):# rue Napoléon III (repères repris dans b2_k.js) : sous les marches du passage 2402/2401, pied du mur du jardin à l'ouest du 2400 et terre derrière, sous les marches du pignon
    import numpy as np
    I=np.interp;c=lambda *p:dans(list(p));Y=lis(R,X,Z)
    x=X-3139.12;z=Z+1358.88;d=x*.176-z*.984;k=x*.984+z*.176 # d : avancée dans le passage, k : depuis le mur du 2402
    m=(d>-.1)&(d<8.2)&(k>-.6)&(k<3.6);G=np.where(m,np.minimum(Y,I(d,[0,.98,1.9,2.9,3.9,4.9,5.9,6.9,7.9],[1441.7,1442.1,1442.52,1442.95,1443.36,1443.68,1444.0,1444.36,1444.75])-.14),G)
    m=(d<=-.1)&(d>-1.4)&(k>-.6)&(k<3.6);G=np.where(m,np.minimum(G,1441.68),G)
    S=[(3096.6,-1370.95),(3098.2,-1369.75),(3102.2,-1366.75),(3103.6,-1366.32),(3106.18,-1365.22)];e=np.full(X.shape,99.);r=np.full(X.shape,0.)
    for a,b in zip(S,S[1:]):# e : distance au mur, r : du côté du jardin
        L=math.hypot(b[0]-a[0],b[1]-a[1]);u=((b[0]-a[0])/L,(b[1]-a[1])/L);t=np.clip((X-a[0])*u[0]+(Z-a[1])*u[1],0,L);q=np.hypot(X-a[0]-t*u[0],Z-a[1]-t*u[1]);s_=(X-a[0])*u[1]-(Z-a[1])*u[0];r=np.where(q<e,s_,r);e=np.minimum(e,q)
    w=c((3097.4,-1371.5),(3098.2,-1366),(3103,-1363.4),(3106.4,-1364.2),(3106.18,-1365.22),(3105.6,-1369.4),(3103,-1371));f=(e<1.5)&(r<.95)&w
    G=np.where(f,np.minimum(G,I(X,[3096,3102,3107],[1440.96,1441.02,1441.07])),G);G=np.where((r>=.95)&(e<4.5)&w,np.maximum(np.minimum(Y,1443.3),1443.02),G)
    t=(X-3106.98)*.1914-(Z+1364.0)*.9815;q=-(X-3106.98)*.9815-(Z+1364.0)*.1914 # t : le long du pignon ouest du 2400, q : depuis ce mur
    m=(t>-.2)&(t<5.2)&(q>-.7)&(q<1.35);G=np.where(m,np.minimum(G,1441.12+.56*np.maximum(0,t-1.25)),G)
    return G
def replat_V(X,Z,G):# Soleïaire : dessous de la terrasse de galets du 805 et des marches (repère repris dans b2_e.js, ze_pignon)
    import numpy as np
    x=X-3174.4;z=Z+1327.0;u=x*.9513+z*.3083;y=x*.3083-z*.9513
    m=(u>-.15)&(u<8.3)&(y>-.15)&(y<4.62-.148*u);G=np.where(m,np.minimum(G,1439.04+.02*u-.16),G)
    m=(u>-2.3)&(u<1.0)&(y>-.3)&(y<4.7);G=np.where(m,np.minimum(G,1438.5-1.6*np.clip((4.6-y)/4.6,0,1)-.25),G)
    return G
def replat(G):
    for l,y in(([(3214,-1361.5),(3222.5,-1361.8),(3225.9,-1362),(3233.7,-1356.3),(3233.4,-1349.5),(3228,-1350.5),(3222,-1352),(3214,-1356.5)],1456.32),([(3222.6,-1363),(3224.6,-1367.6),(3229,-1364.6),(3226.4,-1361.9)],1457.0)):
        m=dans(l);G=np.where(m,np.minimum(G,y),G)
    # sous l'agence postale (309) : le sol prolonge la place au lieu de remonter contre le mur
    A,B=(3221.17,-1359.97),(3208.83,-1370.27);L_=math.hypot(B[0]-A[0],B[1]-A[1]);u=((B[0]-A[0])/L_,(B[1]-A[1])/L_);t=(X-A[0])*u[0]+(Z-A[1])*u[1];e=(X-A[0])*-u[1]+(Z-A[1])*u[0]
    if (3216-A[0])*-u[1]+(-1370-A[1])*u[0]<0:e=-e
    m=(e>.3)&(e<4.6)&(t>-.6)&(t<L_+.4)
    s_=1 if (3216-A[0])*-u[1]+(-1370-A[1])*u[0]>0 else -1;qx=X-(-u[1]*s_)*(e+.3);qz=Z-(u[0]*s_)*(e+.3)
    i=np.clip(np.round((qx-x0)/dx).astype(int),0,G.shape[1]-1);j=np.clip(np.round((qz-z0)/dz).astype(int),0,G.shape[0]-1);G=np.where(m,np.minimum(G,G[j,i]+.02),G)
    # le long de l'escalier : le sol suit les marches jusque sous le mur des W.C.
    u=(.8504,.5261);t=(X-3225)*u[0]+(Z+1363.1)*u[1];e=(X-3225)*u[1]-(Z+1363.1)*u[0];m=(t>-3.8)&(t<11)&(e>-.9)&(e<2.7);G=np.where(m,np.minimum(G,1456.98+np.clip(t,0,11.4)*.262),G)
    m=dans([(3220.3,-1363),(3221.4,-1367.6),(3224.4,-1367.9),(3226.1,-1366.6),(3228.9,-1364.7),(3227.3,-1362.7),(3224.5,-1362.3)]);G=np.where(m,np.minimum(G,1456.85),G)
    # boulevard : les boutiques sous la terrasse de 2320 sont de plain-pied avec la rue
    a,d,o=(3122.94,-1433.52),(.9386,.3451),(-.3451,.9386);u=(X-a[0])*d[0]+(Z-a[1])*d[1];k=(X-a[0])*o[0]+(Z-a[1])*o[1]
    m=(u>-5.5)&(u<18.6)&(k>1.4)&(k<6.2);G=np.where(m,np.minimum(G,1454.58+.04*np.clip(u-6,0,12)),G)
    # cour de la mairie : plate à 1460 m derrière son mur, boulevard au pied (laser)
    u=(X-3159.39)*.880+(Z+1410.36)*.4747;k=-(X-3159.39)*.4747+(Z+1410.36)*.880;m=(u>19.2)&(u<35.9)&(k<=-1.9)&(k>-9);G=np.where(m,1460.0,G)
    q=(X-3183.26)*.711+(Z+1409.24)*.703;e=(X-3183.26)*-.703+(Z+1409.24)*.711;m=(q>-1)&(q<17.6)&(e>-1.5)&(e<2.2)&(k<=-1.9);G=np.where(m,1460.0,G)
    m=(u>18.6)&(u<36.4)&(k>-1.9)&(k<4);G=np.where(m,np.minimum(G,1457.62+.05*np.clip(u-18,0,18)),G)
    # crêperie Mémé Ginette : le talus ne remonte pas sur ses bacs ni devant sa porte ; la terrasse derrière est plate
    a,d,o=(3102.94,-1431.83),(.94115,.33798),(-.33798,.94115);u=(X-a[0])*d[0]+(Z-a[1])*d[1];k=(X-a[0])*o[0]+(Z-a[1])*o[1]
    m=(u>-1.1)&(u<10.3)&(k>-1.6)&(k<.8);G=np.where(m,np.minimum(G,1453.17+.062*np.clip(u,0,10)),G)
    m=(u>-1.4)&(u<13.6)&(k>-9.1)&(k<=-2.9);G=np.where(m,np.minimum(G,1457.55),G)
    # L'Escapade : terrasse de plain-pied avec la rue, jusqu'aux murs
    a,d,o=(3067.74,-1447.57),(.91516,.40309),(-.40309,.91516);u=(X-a[0])*d[0]+(Z-a[1])*d[1];k=(X-a[0])*o[0]+(Z-a[1])*o[1]
    m=(u>-1.9)&(u<18.2)&(k<1.6)&(k>np.where(u<0,-4.5,np.where(u<15,-5.2,-4.25)));G=np.where(m,np.minimum(G,1451.42+.027*u),G)
    MURP=[(3066,-1437.6),(3069.6,-1435.9),(3072.5,-1433.9),(3076.3,-1431.9),(3079.6,-1430.2),(3081.8,-1427.9),(3083.6,-1424.8),(3085.3,-1422.6),(3087.6,-1420.2),(3089.8,-1417.6),(3091.4,-1415.4)]
    # boulevard, côté vallée : le relief lissé déborde au pied du mur de pierre du parking ; plat devant, plein derrière
    for (ax,az),(bx,bz) in zip(MURP,MURP[1:]):
        L_=math.hypot(bx-ax,bz-az);u=((bx-ax)/L_,(bz-az)/L_);t=(X-ax)*u[0]+(Z-az)*u[1];e=-(X-ax)*u[1]+(Z-az)*u[0]
        for m,f,g in(((t>-.5)&(t<L_+.5)&(e>.05)&(e<3.2),3.4,np.minimum),((t>-.5)&(t<L_+.5)&(e<=.05)&(e>-1.6),-1.8,np.maximum)):
            i=np.clip(np.round((X-u[1]*(f-e)-x0)/dx).astype(int),0,G.shape[1]-1);j=np.clip(np.round((Z+u[0]*(f-e)-z0)/dz).astype(int),0,G.shape[0]-1);G=np.where(m,g(G,G[j,i]),G)
    G=replat_K(X,Z,replat_B(X,Z,G))
    return replat_V(X,Z,replat_S(X,Z,replat_P(X,Z,replat_E(X,Z,replat_I(X,Z,replat_C(X,Z,G))))))
G=replat(G)
def ecrit(G,n,u):
    q=np.round(G*u).astype(np.int64);d=np.zeros_like(q);k=np.pad(q,((1,0),(1,0)));d=q-k[1:,:-1]-k[:-1,1:]+k[:-1,:-1]
    e=np.where(d<0,-2*d-1,2*d);assert e.max()<65536
    Image.fromarray(np.vstack([e&255,e>>8]).astype(np.uint8)).save(n,optimize=True)
# tracé : 0,25 m par point
P=.25;mw,mh=int((w-1)*dx/P),int((h-1)*dz/P);K=2
L=json.load(open('v8/site/d/launes.json'))
def poly(l,v=1,im=None):
    im=im or Image.new('L',(mw*K,mh*K));ImageDraw.Draw(im).polygon([((x-x0)/P*K,(z-z0)/P*K) for x,z in l],fill=v);return im
def red(im):return np.asarray(im.resize((mw,mh),Image.BOX)).astype(float)
im=Image.new('L',(mw*K,mh*K))
for k_,c in L.items():
    if k_[0]=='_':continue
    r=c['r'];r=[(r[i],r[i+1]) for i in range(0,len(r),2)] if not isinstance(r[0],list) else r
    I_=c.get('i') or []
    if len(I_)==len(r) and (max(I_)>1.2 or k_ in ('2400','316','816','2402','790','791','793','2312')): # mur très en retrait sous son toit (309) : le pavage va jusqu'au mur
        n=len(r);sg_=1 if sum(r[i][0]*r[(i+1)%n][1]-r[(i+1)%n][0]*r[i][1] for i in range(n))>0 else -1;D_=[]
        for i in range(n):
            (ax,az),(bx,bz)=r[i],r[(i+1)%n];q=math.hypot(bx-ax,bz-az);u=((bx-ax)/q,(bz-az)/q);D_.append((ax-u[1]*I_[i]*sg_,az+u[0]*I_[i]*sg_,*u))
        q=[]
        for i in range(n):
            (ax,az,ux,uz),(bx,bz,vx_,vz)=D_[i-1],D_[i];k=ux*vz-uz*vx_
            q.append(r[i] if abs(k)<.05 else (ax+ux*((bx-ax)*vz-(bz-az)*vx_)/k,az+uz*((bx-ax)*vz-(bz-az)*vx_)/k))
        r=q
    if x0-30<r[0][0]<x0+w*dx+30 and z0-30<r[0][1]<z0+h*dz+30:poly(r,255,im)
B=red(im)>127
def dist(M):# distance (m) au plus proche point vrai, exacte par balayage
    F=np.where(M,0.,1e9).astype(np.float32)
    for ax in(1,0):
        F=np.moveaxis(F,ax,-1);n=F.shape[-1];O=np.full_like(F,1e9);m=60
        for k in range(-m,m+1):
            if k>=0:np.minimum(O[...,k:],F[...,:n-k]+k*k,out=O[...,k:])
            else:np.minimum(O[...,:k],F[...,-k:]+k*k,out=O[...,:k])
        F=np.moveaxis(O,-1,ax)
    return np.sqrt(np.minimum(F,3600))*P
im=Image.new('L',(mw*K,mh*K));d=ImageDraw.Draw(im);pl=Image.new('L',(mw*K,mh*K));AN=np.zeros((mh,mw));DA=np.full((mh,mw),1e9);XX,ZZ=np.meshgrid(x0+(np.arange(mw)+.5)*P,z0+(np.arange(mh)+.5)*P)
for t,n,l in E:
    if 'Gouarge' in n:continue # sentier à marches dans le pré
    if t=='pedestrian' and l[0]==l[-1]:poly(l,255,pl);continue
    for(ax,az),(bx,bz) in zip(l,l[1:]):
        q=math.hypot(bx-ax,bz-az)
        if q<.05:continue
        ux,uz=(bx-ax)/q,(bz-az)/q;s=np.clip((XX-ax)*ux+(ZZ-az)*uz,0,q);D=np.hypot(XX-ax-s*ux,ZZ-az-s*uz);g=D<DA;DA[g]=D[g];AN[g]=math.atan2(uz,ux)%math.pi
poly([(3141.5,-1357.6),(3149.4,-1358),(3155.4,-1356.4),(3159.6,-1358.9),(3160,-1355.2),(3142.5,-1355.2)],255,pl) # place San-Bastia : jusqu'au mur de la terrasse et rue du Four
PL=red(pl)>127;pa=Image.new('L',(mw*K,mh*K));dp=ImageDraw.Draw(pa)
for ax,az,bx,bz,w_,_ in json.load(open('releve/passages_beuil.json')).values():
    q=math.hypot(bx-ax,bz-az);ux,uz=(bx-ax)/q,(bz-az)/q;e=.8
    dp.polygon([((x-x0)/P*K,(z-z0)/P*K) for x,z in [(ax-ux*e-uz*w_/2,az-uz*e+ux*w_/2),(bx+ux*e-uz*w_/2,bz+uz*e+ux*w_/2),(bx+ux*e+uz*w_/2,bz+uz*e-ux*w_/2),(ax-ux*e+uz*w_/2,az-uz*e-ux*w_/2)]],fill=255)
PA_=red(pa)>127
dB=dist(B)
# entre deux murs proches : fermeture des bâtiments à 2,2 m
F=dB<2.2;ferme=(dist(~F)>2.2)&~B
libre=~B
F=dB<3.1;ferme2=(dist(~F)>3.1)&~B
S=libre&((DA<1.5)|PL|(ferme&(DA<5.5))|(ferme2&(DA<3.6)))
# la ruelle va jusqu'au mur quand il est tout près
S|=libre&(dB<1.1)&(DA<3.2)
S=flou(S.astype(float),3)>.5
# morceaux isolés écartés
from collections import deque
vu=np.zeros_like(S);g0=(DA<.4)
for y,x in zip(*np.nonzero(g0&S)):
    if vu[y,x]:continue
    Q=deque([(y,x)]);vu[y,x]=1
    while Q:
        a_,b_=Q.popleft()
        for c,e in((a_+1,b_),(a_-1,b_),(a_,b_+1),(a_,b_-1)):
            if 0<=c<mh and 0<=e<mw and S[c,e] and not vu[c,e]:vu[c,e]=1;Q.append((c,e))
S=vu.astype(bool)
S|=libre&(dist(S)<1.3)&(dB<1.5)&(DA<6) # jusqu'au pied des murs
F=dist(S)<.9;S|=libre&(dist(~F)>.9) # petits trous bouchés
# recoins fermés de moins de 14 m² entre murs et pavés : pavés aussi, au lieu d'un carré d'herbe
vu=np.zeros_like(S)
for y,x in zip(*np.nonzero(libre&~S&(DA<9))):
    if vu[y,x]:continue
    Q=deque([(y,x)]);vu[y,x]=1;l=[]
    while Q:
        a_,b_=Q.popleft();l.append((a_,b_))
        for c,e in((a_+1,b_),(a_-1,b_),(a_,b_+1),(a_,b_-1)):
            if 0<=c<mh and 0<=e<mw and libre[c,e] and not S[c,e] and not vu[c,e]:vu[c,e]=1;Q.append((c,e))
    if len(l)*P*P<14:
        for q in l:S[q]=1
print('pavé :',round(S.sum()*P*P),'m²')
# vus a pied : Soleïaire pavé de mur à mur, ruelle du 2338 pavée jusqu'à la palissade, jardin en herbe derrière
zone=lambda *p:red(poly(list(p),255))>127
S|=libre&(zone((3172.3,-1336.3),(3182.2,-1331.0),(3183.4,-1329.6),(3183.0,-1327.8),(3181.8,-1324.5),(3174.3,-1326.9),(3172.4,-1327.5),(3173.8,-1332.0))|zone((3227.7,-1313.4),(3227.3,-1312.2),(3229.4,-1309.4),(3231.5,-1306.9),(3233.0,-1305.4),(3234.4,-1305.6),(3233.5,-1307.5),(3234.2,-1309.7),(3229.3,-1313.0)))
S|=libre&zone((3140.2,-1354.4),(3144.4,-1354.8),(3144.5,-1349.2),(3143.2,-1346.5),(3141.8,-1343.5),(3139.6,-1343.8),(3132.6,-1347.0),(3129.2,-1347.6),(3129.2,-1351.0),(3136.9,-1350.3),(3139.9,-1352.7)) # pente de San-Bastia vers la ruelle
# rue Napoléon III : pavée d'un mur à l'autre jusqu'au poteau de béton de l'ouest (vues à pied de 2015)
S|=libre&zone((3094.3,-1367.2),(3096.9,-1371.2),(3098.3,-1369.6),(3102.2,-1366.6),(3103.6,-1366.2),(3106.2,-1365.1),(3107.6,-1364.4),(3118,-1361.1),(3118.5,-1360.4),(3128.4,-1360.6),(3133.3,-1360.4),(3139.3,-1359.2),(3142.2,-1358.4),(3142.6,-1355.2),(3136.6,-1355),(3129.4,-1356.1),(3118.6,-1356.6),(3116.4,-1356.9),(3111,-1357.6),(3106,-1358.8),(3106.8,-1360.6),(3101.2,-1362.7))
S&=~zone((3227.2,-1312.0),(3229.3,-1309.25),(3231.4,-1306.75),(3232.9,-1305.2),(3232.6,-1303),(3224,-1303.6))
# prolongé de 40 cm sous les murs pour ne laisser aucun liseré
S2=S|PA_|(B&(dist(S)<.5))
# sol lissé sous le pavage : le laser garde des bosses que de vraies places n'ont pas
def grille(A):# trace (0,25 m) vers grille du terrain
    u=np.clip(((X-x0)/P-.5).round().astype(int),0,mw-1);v=np.clip(((Z-z0)/P-.5).round().astype(int),0,mh-1);return A[v,u]
sg=grille(S2).astype(float);pg=grille((PL|(dist(PL)<1.5))&S2).astype(float)
def liss(G,m,n):return flou(G*(m+1e-6),n)/flou(m+1e-6,n)
g1=liss(G,sg,4);g2=liss(G,pg,60)
a1=flou(sg,1)*(sg>0);G=G*(1-a1)+g1*a1;a2=flou(pg,3)*(pg>0);G=G*(1-a2)+g2*a2
# pied des murs : le laser y garde des bosses (balcons, avancées, bacs) ; le sol y prolonge celui du milieu de la ruelle
bg=grille(np.minimum(dB,9));wm=np.clip(bg-.35,0,1.2)*(sg>0);dw=flou(wm,2);g3=flou(G*wm,2)/(dw+1e-6);t=np.clip((1.5-bg)/.8,0,1)*(sg>0)*np.clip(dw/.12,0,1);G=G*(1-t)+g3*t
# seconde passe, plus large : seul le milieu de la ruelle (plus de 70 cm d'un mur) compte, le bas des murs le prolonge
wm=np.clip(bg-.7,0,1.3)**2*(sg>0);dw=flou(wm,5);g3=flou(G*wm,5)/(dw+1e-6);t=np.clip((2-bg)/.9,0,1)*(sg>0)*np.clip(dw/.10,0,1);G0=G;G=G*(1-t)+g3*t;print('pieds de murs : corrigés de plus de 15 cm',int((abs(G-G0)>.15).sum()),'cases, au plus',round(float(abs(G-G0).max()),2),'m',file=sys.stderr)
# bosses étroites (moins de 3 m) entre deux murs proches : rabotées, la pente générale reste
def fen(A,f,n):
    for ax in(0,1):A=f.reduce([np.roll(A,k,ax) for k in range(-n,n+1)])
    return A
m_=sg>0;b_=liss(G,sg,40);r_=G-b_;e_=fen(np.where(m_,r_,9),np.minimum,2);o_=fen(np.where(m_,e_,-9),np.maximum,2);x_=np.where(m_,np.clip(r_-o_-.05,0,None),0);x_=np.minimum(flou(x_,1)*1.15,x_+.04)*m_
print('bosses rabotées de plus de 15 cm',int((x_>.15).sum()),'cases, au plus',round(float(x_.max()),2),'m',file=sys.stderr);G=G-x_
# sous les maisons : le relief ne remonte plus contre le mur (dents de scie au pied des façades), il prolonge le sol du dehors
ib=grille(B)>0;we=(~ib).astype(float);dw=flou(we,3);g4=flou(G*we,3)/(dw+1e-6);t=ib*np.clip(dw/.12,0,1);G=np.where(t>0,np.minimum(G,G*(1-t)+g4*t),G)
# sous les passages voûtés : sol à plat en travers, pente régulière d'un bout à l'autre
for ax,az,bx,bz,w_,_ in json.load(open('releve/passages_beuil.json')).values():
    L=math.hypot(bx-ax,bz-az);u,v=(bx-ax)/L,(bz-az)/L;t=(X-ax)*u+(Z-az)*v;o=np.abs(-(X-ax)*v+(Z-az)*u);h=[]
    for e in(-1.2,L+1.2):m=(np.hypot(X-ax-u*e,Z-az-v*e)<.9);h.append(float(G[m].mean()))
    k=np.clip((w_/2+1.7-o)/.9,0,1)*np.clip((np.minimum(t,L-t)+2.4)/1.4,0,1);G=G*(1-k)+(h[0]+(h[1]-h[0])*np.clip((t+1.2)/(L+2.4),0,1))*k
# devant chaque porte posée de travers dans la pente (plus de 22 cm d'un bord à l'autre) : petit palier plat de 1,3 m
def seuils(G):
    n=0
    for k_,c in json.load(open('v8/site/d/launes.json')).items():
        if k_[0]=='_' or c.get('mb') or c.get('te') or not c.get('w'):continue
        r=c['r'];r=[(r[i],r[i+1]) for i in range(0,len(r),2)]
        if not all(X[0,12]<x<X[0,-12] and Z[12,0]<z<Z[-12,0] for x,z in r):continue
        for i,w_ in enumerate(c['w']):
            (ax,az),(bx,bz)=r[i],r[(i+1)%len(r)];q=math.hypot(bx-ax,bz-az)
            if q<.8:continue
            u=((bx-ax)/q,(bz-az)/q);o=(u[1],-u[0])
            for e in w_ or []:
                if e[0] not in 'dg':continue
                m=e[1]+e[3]/2;h=lambda a,k:float(lis2(G,ax+u[0]*a+o[0]*k,az+u[1]*a+o[1]*k))
                g=[h(m-e[3]/2,.4),h(m,.4),h(m+e[3]/2,.4),h(m,1.3)]
                if max(g)-min(g)<.22 or abs(e[2]-g[1])>1.7:continue
                i0=max(0,int((ax+u[0]*m-x0)/dx)-8);j0=max(0,int((az+u[1]*m-z0)/dz)-8);s_=np.s_[j0:j0+17,i0:i0+17]
                x_=X[s_]-(ax+u[0]*m);z_=Z[s_]-(az+u[1]*m);U_=np.abs(x_*u[0]+z_*u[1]);K_=x_*o[0]+z_*o[1]
                y=g[1]*.5+g[3]*.5;t=np.clip((e[3]/2+1.5-U_)/.9,0,1)*np.clip((2.4-K_)/.9,0,1)*np.clip((K_+1.6)/.6,0,1)
                G[s_]=G[s_]*(1-t)+y*t;n+=1
    print('seuils aplanis',n,file=sys.stderr);return G
def lis2(G,x,z):
    u=(x-x0)/dx;v=(z-z0)/dz;i=int(u);j=int(v);s,t=u-i,v-j
    return(G[j,i]*(1-s)+G[j,i+1]*s)*(1-t)+(G[j+1,i]*(1-s)+G[j+1,i+1]*s)*t
G=seuils(G)
G=replat(G)
ecrit(G-1300,'v8/site/d/village4.png',100) # mètres au-dessus de 1300, au centimètre
sd=np.where(S2,dist(~S2),-dist(S2))
o=np.vstack([np.clip(128+sd*80,0,255),np.clip(dB*100,0,255),AN/math.pi*255]).astype(np.uint8)
Image.fromarray(o).save('v8/site/d/ruelles.png',optimize=True)
json.dump({'x':round(x0,3),'z':round(z0,3),'w':mw,'h':mh,'p':P},sys.stdout);print()
np.save(sys.argv[1]+'/S.npy',S2)
v=np.zeros((mh,mw,3),np.uint8)+90;v[S2]=(225,205,170);v[B]=(60,60,75);v[(DA<.2)]=(255,60,40);Image.fromarray(v).save(sys.argv[1]+'/trace.png')

# garde-corps : bord de ruelle sans maison où le sol tombe de plus de 90 cm à 1,4 m
gz=lambda x,z:lis(R,np.float64(x),np.float64(z))
gy,gx=np.gradient(flou(S.astype(float),6));c=S&~(np.roll(S,1,0)&np.roll(S,-1,0)&np.roll(S,1,1)&np.roll(S,-1,1))&(dB>.7)
c&=~(zone((3171.5,-1333.5),(3176.5,-1333),(3185,-1328),(3182.5,-1323),(3171,-1326))|zone((3226,-1313.5),(3229,-1312),(3234,-1306.5),(3233.5,-1303.5),(3225,-1306))|zone((3129,-1352),(3136,-1352),(3139,-1355),(3145,-1355),(3145,-1341),(3129,-1341)))
pts=[]
for j,i in zip(*np.nonzero(c)):
    n=math.hypot(gx[j,i],gy[j,i])
    if n<1e-4 or not(4<i<mw-5 and 4<j<mh-5):continue
    ox,oz=-gx[j,i]/n,-gy[j,i]/n;x,z=XX[j,i],ZZ[j,i];a=gz(x-ox*.4,z-oz*.4)
    if a-min(gz(x+ox*1.4,z+oz*1.4),gz(x+ox*1.9,z+oz*1.9))>.9:pts.append((x-ox*.12,z-oz*.12))
pts=set(pts);RB=[]
while pts:
    l=[pts.pop()]
    for s_ in(0,1):
        while pts:
            q=min(pts,key=lambda p:(p[0]-l[-1][0])**2+(p[1]-l[-1][1])**2)
            if math.dist(q,l[-1])>.8:break
            pts.discard(q);l.append(q)
        l.reverse()
    # un point tous les 1,5 m, lissé
    if len(l)<9:continue
    for _ in range(6):l=[l[0]]+[tuple((l[k-1][m]+2*l[k][m]+l[k+1][m])/4 for m in(0,1)) for k in range(1,len(l)-1)]+[l[-1]]
    o=[l[0]]
    for p_ in l:
        if math.dist(p_,o[-1])>=1.5:o.append(p_)
    if len(o)>2:RB.append([[round(v,2) for v in p_] for p_ in o])
print('garde-corps',len(RB),round(sum(len(l)*1.5 for l in RB)),'m')
open('v8/ruelles_data.js','w',encoding='utf8').write('// fabriqué par w/ruelles.py : cadre du tracé et garde-corps (supposés d\'après la pente)\nexport const RU='+json.dumps({'x':round(x0,3),'z':round(z0,3),'w':mw,'h':mh,'p':P,'i':I,'j':J_,'cw':CW,'ch':CH,'n':N,'gc':RB},separators=(',',':'))+';\n')
