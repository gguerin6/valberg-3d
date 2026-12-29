# Bâtiments que le laser n'a pas donnés : maisons construites depuis, garages sous un talus, terrasses portées par des commerces.
# Contours : plan de l'IGN et photo aérienne ; hauteurs : sol au laser et photos de rue. Lu par batiments.py (charge), même forme que releve/toits_*.json
import math,base64,numpy as np
def sens(q):# extérieur à droite du sens de parcours, comme les contours du jeu
    q=np.array(q,float);s=(q[:,0]*np.roll(q[:,1],-1)-np.roll(q[:,0],-1)*q[:,1]).sum();return q if s>0 else q[::-1]
def toit(q,t,plans,choix,col,plat=0,pas=.5):# plans : z = a*u + b*w + c (u, w : axes du toit) ; choix(u,w) : numéro du plan
    q=sens(q);c,s=math.cos(t),math.sin(t);u=q[:,0]*c+q[:,1]*s;w=-q[:,0]*s+q[:,1]*c;u0,w0=u.min(),w.min();nu=max(1,round((u.max()-u0)/pas));nw=max(1,round((w.max()-w0)/pas));du=(u.max()-u0)/nu;dw=(w.max()-w0)/nw
    L=bytes(choix(u0+(i+.5)*du,w0+(j+.5)*dw) for j in range(nw) for i in range(nu));P=[[round(a,4),round(b,4),round(k+a*u0+b*w0,3)] for a,b,k in plans]
    return dict(r=[round(float(v),2) for v in q.ravel()],T=[round(t,5),round(float(u0),3),round(float(w0),3),round(float(du),4),round(float(dw),4),nu,nw,base64.b64encode(L).decode(),P],ch=[],pc=(col if isinstance(col,list) else [col]*len(P)),pt=[plat]*len(P),f=[])
def uw(t,P):c,s=math.cos(t),math.sin(t);return[(u*c-w*s,u*s+w*c) for u,w in P]
def terrasse(q,h,col='#8f887c'):q=sens(q);e=np.roll(q,-1,0)-q;i=int(np.hypot(*e.T).argmax());t=math.atan2(e[i][1],e[i][0]);return dict(toit(q,t,[(0,0,h+.15)],lambda u,w:0,col,1),te=1)
def rect(t,a,b,c,d):return uw(t,[(a,c),(b,c),(b,d),(a,d)])
def valberg():
    R={}
    # 951 : petite maison à deux pans, plans mesurés au laser
    t=-.566;R['951']=toit(rect(t,-32.2,-24.35,-1379.6,-1369.6),t,[(-.02+.19,0,1693.05+.17*28.6),(-.19,0,1693.05-.19*28.6)],lambda u,w:int(u>-28.6),'#8f8d89')
    # 1671 : corps principal au pignon sur route, aile basse au nord
    t=-.253;W0,U0=-1651.1,-1539.9
    def ch(u,w):
        if w>-1656.7:return int(w>W0)
        return 2+int(u>U0)
    R['1671']=toit(uw(t,[(-1545.4,-1668.2),(-1534.4,-1668.2),(-1534.4,-1656.7),(-1532.7,-1656.7),(-1532.7,-1645.4),(-1545.4,-1645.4)]),t,[(0,.58,1677.3-.58*W0),(0,-.58,1677.3+.58*W0),(.5,0,1674.55-.5*U0),(-.5,0,1674.55+.5*U0)],ch,'#4c4a4b')
    # 1322 : chalet bâti après le laser ; faîtage vers le nord-ouest, long pan vers la route
    t=.779;U0=-970.4;R['1322']=toit([(-609,-765.4),(-606.8,-767.4),(-597.3,-757.5),(-603.9,-750.9),(-606.4,-753),(-609.2,-750),(-615.6,-755.9),(-614.6,-757),(-620.5,-762.8),(-613.5,-769.9)],t,[(.42,0,1656.4-.42*U0),(-.42,0,1656.4+.42*U0)],lambda u,w:int(u>U0),'#6f4a42')
    # 1287 : petit chalet au-dessus de son garage
    t=.516;R['1287']=toit(rect(t,-1761.6,-1756.8,-552.2,-547.2),t,[(.55,0,1690.3+.55*1759.2),(-.55,0,1690.3-.55*1759.2)],lambda u,w:int(u>-1759.2),'#2f5a4c')
    # garages sous un talus et terrasses au-dessus de locaux ; numéros à la suite des bâtiments ajoutés au plan
    R['1073']=terrasse([(-1125.4,-1355.6),(-1115.2,-1355.4),(-1115.3,-1349.7),(-1125.5,-1349.9)],1702.0,'#d9cdb8')
    R['1047']=terrasse(rect(.299,-1800,-1789.7,-949.6,-943.3),1678.13)
    p=np.array([-852.73,-849.77]);e=np.array([-.5015,.8652]);o=np.array([.8652,.5015]);at=lambda a,k:tuple(p+e*a+o*k)
    N=[terrasse([at(-.3,-.8),at(-.3,12.6),at(7.5,12.6),at(7.5,-.8)],1633.6,'#8f887c'), # 1213, garages
     terrasse([(-1461.9,-1394.5),(-1446.6,-1381.5),(-1460.3,-1367.1),(-1471.5,-1377.4),(-1469,-1384.6)],1676.2), # terrasse du Blanche Neige, commerces dessous
     terrasse([(-1765.6,-2046.9),(-1759,-2040.1),(-1755.8,-2043.2),(-1762.4,-2050.0)],1715.3), # 2623, garages
     terrasse(rect(.516,-1761.9,-1756.2,-547.9,-543.3),1686.4), # 1287, garage
     terrasse([(-1199.37,-1378.77),(-1193.76,-1374.15),(-1196.92,-1370.32),(-1202.53,-1374.94)],1707.75,'#77805a'), # 1318, jardin
     terrasse([(-1435.74,-1327.27),(-1429.03,-1331.64),(-1414.75,-1309.72),(-1421.46,-1305.35)],1678.06,'#85817a'), # 700, restaurant sous l'esplanade
     toit(rect(.313,-1170,-1162,-637.2,-625.6),.313,[(0,-.30,1663.1-.30*636.9)],lambda u,w:0,'#4d4d50'), # 1063, partie basse
     terrasse(rect(.624,-820.3,-812.2,-238.4,-232.9),1670.05), # 1134
     terrasse(uw(.106,[(-1741.1,-1254.7),(-1729.5,-1254.7),(-1729.5,-1266.2),(-1726,-1266.2),(-1726,-1252.4),(-1741.1,-1252.4)]),1680.7)] # 1644
    # avenue de Valberg : toits plats au niveau de la chaussée (herbe, gravier), relevés sur la photo aérienne et au laser
    R['1203']=terrasse([(-1127.85,-1015.92),(-1103.1,-994.88),(-1096.22,-1002.98),(-1087.87,-995.88),(-1100.56,-980.96),(-1133.66,-1009.08)],1645.1,'#69645a')
    R['1294']=terrasse([(-1133.3,-1008.3),(-1128.3,-1003.6),(-1136,-995.3),(-1141.1,-1000)],1645.0,'#b8ad99')
    R['1043']=terrasse([(-1230.95,-1144.92),(-1226.85,-1146.66),(-1229.99,-1154.09),(-1208.68,-1163.1),(-1202.59,-1148.71),(-1228,-1137.96)],1654.35,'#6f7f4c')
    R['975']=terrasse([(-1130.3,-1075.43),(-1125.85,-1071.41),(-1124.91,-1072.46),(-1111.9,-1060.72),(-1114.3,-1058.07),(-1113.09,-1056.98),(-1117.65,-1051.94),(-1136.3,-1068.77)],1655.2,'#6f7a4c')
    R['1227']=terrasse([(-1161.97,-1106.97),(-1158.13,-1109.13),(-1154.59,-1102.84),(-1158.43,-1100.68)],1653.75,'#6f7a4c')
    # terrasses et garages en bord d'avenue, devant leur bâtiment ; bande(a,b,p) : le long du mur a-b, p mètres vers la rue
    def bande(a,b,p,rentre=0):a,b=np.array(a,float),np.array(b,float);d=(b-a)/np.hypot(*(b-a));o=np.array([d[1],-d[0]]);return[tuple(a-o*rentre),tuple(b-o*rentre),tuple(b+o*p),tuple(a+o*p)]
    N+=[terrasse([(-1174.8,-1152),(-1171.5,-1137),(-1163,-1139),(-1162.1,-1146),(-1167.9,-1157.2)],1656.75,'#a39d92'), # 2242, garages
     terrasse(bande((-1067.32,-1007.2),(-1042.33,-991.26),3.2,.3),1650.3,'#a39d92'), # 982, commerces
     terrasse(bande((-826.52,-824.27),(-838.2,-831.21),2.1,.2),1633.6,'#a39d92'),terrasse(bande((-1240.32,-1247.13),(-1248.73,-1251),.1,1.9),1663.7,'#8f887c'),terrasse(bande((-1109.04,-1041.16),(-1116.12,-1047.39),2.4,.2),1649.75,'#8f887c')] # 987, 2061, 986
    # avenue Jean Ray : jardins en terrasse tenus par un mur de pierre, relevés sur la photo aérienne et au laser
    G_='#5d6040'
    N+=[terrasse([(-1323.9,-1521.3),(-1316.7,-1508.8),(-1314.8,-1509.9),(-1307.4,-1497),(-1313.9,-1493.2),(-1328.5,-1518.6)],1719.6,'#a39d92'), # 2670, devant 2065
     terrasse([(-1330.3,-1534.1),(-1323.4,-1522.3),(-1328.5,-1519.4),(-1335.4,-1531.2)],1719.4,'#a39d92'), # 2671, devant 1053
     terrasse([(-1243.7,-1432.6),(-1233.7,-1422.3),(-1238.5,-1417.6),(-1248.5,-1427.9)],1711.5,G_), # 2672, devant 2199
     terrasse([(-1256.3,-1441.3),(-1245.7,-1431.4),(-1248.6,-1428.3),(-1259.2,-1438.2)],1711.6,G_), # 2673, devant 2009
     terrasse([(-1228.5,-1415.8),(-1221.4,-1407.4),(-1226.3,-1403.1),(-1233.4,-1411.5)],1710.2,G_), # 2674, devant 1038
     dict(toit([(-1272.9,-1454.5),(-1258,-1440.7),(-1261.1,-1437.4),(-1274.6,-1450)],.7481,[(0,-.7248,1571.52)],lambda u,w:0,G_,1),te=1), # 2675, devant 1261
     terrasse([(-1287.6,-1470.1),(-1280.7,-1463),(-1284.4,-1459.4),(-1291.3,-1466.5)],1715.2,G_), # 2676, devant 1032
     terrasse([(-1366,-1565),(-1362,-1565.8),(-1361,-1561),(-1365,-1560.2)],1723.9,'#b9b0a0'), # 2677, local en bord de parking
     terrasse([(-1219.2,-1240.4),(-1211.8,-1237.3),(-1213.4,-1233.4),(-1220.8,-1236.5)],1662.2,'#6f5a45')] # 2678, terrasse de bois du 2015
    for i,b in enumerate(N):R[str(2656+i)]=dict(b,x='')
    return R
def maison(mur,deb,t,plans,choix,col,ch):# mur : contour des murs ; deb : débord du toit côté par côté ; plans donnés à partir d'un point (x,z,pente x,pente z,altitude)
    m=np.array(mur,float);n=len(m);D=[];O=[]
    for i in range(n):
        e=m[(i+1)%n]-m[i];e/=np.hypot(*e);D.append(e);O.append(np.array([e[1],-e[0]]))
    q=[]
    for i in range(n):
        a,b=O[i-1],O[i];q.append(tuple(np.linalg.solve(np.array([a,b]),[a@m[i]+deb[i-1],b@m[i]+deb[i]])))
    c,s=math.cos(t),math.sin(t);P=[(gx*c+gz*s,-gx*s+gz*c,h-gx*x-gz*z) for x,z,gx,gz,h in plans]
    b=toit(q,t,P,lambda u,w:choix(u*c-w*s,u*s+w*c),col);assert np.allclose(np.array(b['r']).reshape(-1,2),np.round(q,2)),'contour à inverser';b['ch']=ch;return b
def place_beuil(T):# 2 place des Combattants en AFN (310), sa voisine (2389) et la Pomme de Pin (2437) : limites entre maisons mesurées sur Street View des deux côtés, pentes au laser
    bas=lambda *P:lambda x,z:min(range(len(P)),key=lambda i:P[i][4]+P[i][2]*(x-P[i][0])+P[i][3]*(z-P[i][1]))
    A=[(3205.84,-1389.285,-.443,.297,1469.671),(3205.84,-1389.285,.493,-.266,1471.256)]
    B=[(3207.7675,-1383.6175,-.468,.304,1470.559),(3207.7675,-1383.6175,.644,-.333,1471.247)]
    C=[(3212.83,-1383.53,-.632,.3845,1467.25),(3206.71,-1377.75,.63,-.372,1468.3)];t=1.0241
    N=dict([('2437',maison([(3203.1,-1390.95),(3206.9,-1393.3),(3210.36,-1387.59),(3203.0,-1385.3)],[.45,.4,0,.5],t,A,bas(*A),['#7d6a62','#6b5f5c'],[])),
     ('2389',maison([(3202.47,-1385.0),(3210.36,-1387.59),(3212.83,-1383.53),(3206.71,-1377.75)],[.12,.85,0,.8],t,B,bas(*B),['#8a6f66','#6b5f5c'],[])),
     ('310',maison([(3206.71,-1377.75),(3212.83,-1383.53),(3215.75,-1378.75),(3210.1,-1371.95)],[0,.35,0,.8],t,C,bas(*C),['#6a3a34','#7a5a50'],[]))])
    for k,b in N.items():T[k].update(b)
    # boulevard du Colonel Marcel Pourchier : pentes, bords de toit et pignons au laser, murs calés sur les photos ; cad = repère d'une façade (u de gauche à droite, k vers la rue)
    cad=lambda k,i:(lambda q,n:(lambda a,b:(lambda d:(a,d,-np.array([-d[1],d[0]])*(1 if (np.mean(q,0)-a)@np.array([-d[1],d[0]])>0 else -1)))((b-a)/np.hypot(*(b-a))))(q[(i+1)%n],q[i]))(np.array(T[k]['r']).reshape(-1,2),len(T[k]['r'])//2)
    def pt(F):a,d,o=F;return lambda u,k:tuple(a+d*u+o*k)
    def pans(F,k0,y0,av,ar):a,d,o=F;f=a+o*k0;return[(f[0],f[1],-av*o[0],-av*o[1],y0),(f[0],f[1],ar*o[0],ar*o[1],y0)] # faîte parallèle à la rue, à k0 et y0
    F=cad('2412',2);P=pt(F);R=pans(F,-6.75,1475.55,.835,.83);T['2412'].update(maison([P(.22,-11.75),P(16.52,-11.75),P(16.52,-1.32),P(.22,-1.32)],[.6,.8,1.12,1.0],T['2412']['T'][0],R,bas(*R),['#6f6e6e','#6f6e6e'],T['2412']['ch'])) # maison orange
    F=cad('2381',0);P=pt(F);R=pans(F,-8.1,1473.85,.53,.48);T['2381'].update(maison([P(17.05,-2.42),P(.6,-2.42),P(.6,-13.4),P(17.05,-13.4)],[.52,.55,.5,.5],T['2381']['T'][0],R,bas(*R),['#acaba7','#a89c94'],T['2381']['ch'])) # sans sa tour ni son avant-corps
    F=cad('2410',6);recoupe(T['2410'],np.array(T['2410']['r']).reshape(-1,2),[0,0,0,0,0,0,-.4,.75])
    F=((lambda q:(q,np.array([-.9386,-.3451]),np.array([.3451,-.9386])))(np.array([3130.61,-1412.58])));P=pt(F);t=T['823']['T'][0] # Le Génépi : grande maison, véranda à l'ouest
    R=pans(F,-6,1467.45,.86,.86);T['823'].update(maison([P(9.0,-1.35),P(0,-1.35),P(0,-10.6),P(9.0,-10.6)],[.55,.45,.5,.45],t,R,bas(*R),['#7f7a75','#7f7a75'],T['823']['ch'][1:]))
    R=pans(F,-6,1460.0,.46,.46);T['1401'].update(maison([P(16.1,-.35),P(9.0,-.35),P(9.0,-10.6),P(16.1,-10.6)],[.35,0,.35,.45],t,R,bas(*R),['#8f9393','#8f9393'],[]))
    ginette(T);b2_c(T);T.pop('322',None)
    F=(np.array([3067.74,-1447.57]),np.array([.91516,.40309]),np.array([-.40309,.91516]));P=pt(F);f=P(0,-3.2) # L'Escapade : un seul pan, haut côté rue ; terrasse sortie du contour
    T['1402'].update(maison([P(14.95,-4.4),P(0,-4.4),P(0,-12),P(14.95,-12)],[1.2,.5,.5,.45],T['1402']['T'][0],[(f[0],f[1],-.33*.40309,.33*.91516,1463.95)],lambda x,z:0,['#a1a1a1'],T['1402']['ch']))
    # maison grise (1400) et son annexe (GC3), 788 : murs, pentes et faîtes au laser. À coller à la fin de place_beuil(T), qui reçoit déjà cad, pt, pans, bas
    F=cad('1400',4);P=pt(F);R=pans(F,-3.7,1462.85,.83,.83);T['1400'].update(maison([P(4.85,-7.0),P(12.82,-7.0),P(12.82,-.62),P(4.85,-.62)],[.55,.6,.55,.5],T['1400']['T'][0],R,bas(*R),['#74797c','#74797c'],[]))
    F=cad('788',2);P=pt(F);a,d,o=F;f=P(.7,0);R=[(*f,-.57*d[0],-.57*d[1],1464.05),(*f,.57*d[0],.57*d[1],1464.05)];T['788'].update(maison([P(-2.4,-9.0),P(6.85,-9.0),P(6.85,-.62),P(-2.4,-.62)],[.6,.55,.62,.6],T['788']['T'][0],R,bas(*R),['#7b7f80','#7b7f80'],T['788']['ch']))
    # boulevard : pignon gauche de la maison beige (2387) ramené à sa place, mairie à arcades (820) dégagée des arbres que le laser prenait pour le toit
    q=np.array(T['2387']['r']).reshape(-1,2);recoupe(T['2387'],[q[0],q[1],(3200.72,-1367.74),(3204.36,-1365.72),(3201.06,-1359.47),q[7],q[8],q[9]],[0]*8)
    recoupe(T['820'],[(3184.08,-1409.35),(3191.27,-1416.48),(3203.43,-1404.23),(3196.23,-1397.32)],[.5,.6,.5,.65])
    # rue du Souvenir Français et rue du Castel : murs calés sur les photos (caméras recalées), toits au laser. À la fin de place_beuil(T), qui reçoit déjà cad, pt, pans, bas
    F=cad('305',0);P=pt(F);a,d,o=F;R=pans(F,-4.6,1482.3,.76,.73);f=P(7.15,0);R+=[(*f,-1.38*d[0],-1.38*d[1],1482.1),(*f,1.38*d[0],1.38*d[1],1482.1)] # grande maison : pignon central en travers côté rue
    yy=lambda q,x,z:q[4]+q[2]*(x-q[0])+q[3]*(z-q[1])
    def ch305(x,z,R=R,f=P(0,-4.6),o=o):
        h=[yy(q,x,z) for q in R];i=0 if h[0]<h[1] else 1;j=2 if h[2]<h[3] else 3;return j if h[j]>h[i] and (x-f[0])*o[0]+(z-f[1])*o[1]>0 else i
    c=T['305']['ch'];T['305'].update(maison([P(13.5,-.52),P(1.1,-.52),P(1.1,-9.2),P(13.5,-9.2)],[.72,.2,.6,.82],T['305']['T'][0],R,ch305,['#6d4a40']*4,[[*map(float,P(1.75,-4.7)),.7,1483.4],[*map(float,P(1.6,-6.3)),.5,1482.7]]))
    F=cad('811',0);P=pt(F);a,d,o=F;R=pans(F,-.7,1473.9,.24,.065);f=P(3.2,-2.1);R+=[(*f,-1.25*g*v[0],-1.25*g*v[1],1475.8) for v in(d,o) for g in(1,-1)] # maison basse au toit presque plat, pavillon de bardeaux au bout est
    def ch811(x,z,R=R):
        h=[yy(q,x,z) for q in R];i=0 if h[0]<h[1] else 1;j=min(range(2,6),key=lambda n:h[n]);return j if h[j]>h[i] else i
    T['811'].update(maison([P(13.3,.15),P(1.9,.15),P(1.9,-4.9),P(13.3,-4.9)],[.6,.3,.35,0],T['811']['T'][0],R,ch811,['#4e5254']*2+['#77736a']*4,[]))
    F=cad('2380',2);P=pt(F);R=pans(F,-4.1,1477.25,.93,.93)+pans(F,-5.2,1475.25,.7,.7);f=P(8.3,0);d=F[1] # maison à lucarnes et son aile ouest en retrait
    ch2380=lambda x,z,R=R,f=f,d=d:min((2,3) if (x-f[0])*d[0]+(z-f[1])*d[1]>0 else (0,1),key=lambda i:yy(R[i],x,z))
    T['2380'].update(maison([P(10.65,-2.5),P(8.25,-2.5),P(8.25,-.34),P(.1,-.34),P(.1,-8.1),P(10.65,-8.1)],[.3,.1,.34,.1,.6,.4],T['2380']['T'][0],R,ch2380,['#74797c']*2+['#6e7274']*2,T['2380']['ch']))
    a,d,o=cad('787',0);q=np.array(T['787']['r']).reshape(-1,2);recoupe(T['787'],[q[0]+o*1.3,q[1]+o*1.3,*q[2:]],[0]*6) # avant-corps nord avancé de 1,3 m
    F=cad('2365',0);P=pt(F);recoupe(T['2365'],[P(8.25,-.6),P(.9,-.6),P(.9,-2.36),P(8.25,-2.36)],[.6,.7,0,.1]) # annexe de pierre
    a,d,o=cad('2367',1);q=np.array(T['2367']['r']).reshape(-1,2);recoupe(T['2367'],[q[0]+d*.5,q[1]+d*.5,*q[2:]],[0]*6)
    # entrée ouest de Beuil : 2280 (immeuble du Mercantour), 1357 (chalet de l'office de tourisme), 2292, 259 (maison bleue entière), 2286 (sa remise de ciment). À coller à la fin de place_beuil(T)
    ang=lambda v:(math.atan2(v[1],v[0])+math.pi/4)%(math.pi/2)-math.pi/4
    F=(np.array([2917.03,-1572.0]),np.array([-.16432,.98641]),np.array([-.98641,-.16432]));P=pt(F);R=pans(F,-5.4,1457.03,.29,.297) # u vers le sud, k vers la route
    T['2280'].update(maison([P(.15,-13.05),P(14.5,-13.05),P(14.5,-5.0),P(10.1,-5.0),P(10.1,-.6),P(.15,-.6)],[.7,.85,1.0,.5,.45,1.35],ang(F[1]),R,bas(*R),['#6f6a64','#6a655f'],T['2280']['ch'][:1]))
    F,_=entree_reperes();P=pt(F);a,d,o=F;f=P(7.15,0);R=[(*f,.39*d[0],.39*d[1],1452.55),(*f,-.385*d[0],-.385*d[1],1452.55)]
    T['1357'].update(maison([P(1.23,-11.1),P(14.9,-11.1),P(14.9,-4.4),P(13.15,-4.4),P(13.15,-1.26),P(1.23,-1.26)],[.6,.7,.2,.8,1.26,1.23],ang(d),R,bas(*R),['#6b625b','#665d57'],T['1357']['ch'][:3]))
    F=(np.array([2879.52,-1540.53]),np.array([-.6607,-.7506]),np.array([.7506,-.6607]));P=pt(F);R=pans(F,-4.3,1446.35,.61,.61)
    T['2292'].update(maison([P(-2.9,-8.1),P(9.3,-8.1),P(9.3,-.6),P(-2.9,-.6)],[.6,.6,.7,.5],ang(F[1]),R,bas(*R),['#5b6064','#5b6064'],T['2292']['ch'][:1]))
    F=(np.array([2868.5,-1549.68]),np.array([.7764,-.6302]),np.array([.6302,.7764]));P=pt(F);a,d,o=F;f=P(4.4,0);R=[(*f,.9*d[0],.9*d[1],1451.5),(*f,-.86*d[0],-.86*d[1],1451.5)]
    T['259'].update(maison([P(.9,-14.1),P(8.23,-14.1),P(8.23,-.4),P(.9,-.4)],[.4,.87,.3,.9],ang(d),R,bas(*R),['#8d979c','#8d979c'],T['259']['ch']))
    f=P(0,-.4);T['2286'].update(maison([P(4.6,-.4),P(8.5,-.4),P(8.5,2.2),P(4.6,2.2)],[0,.12,.2,.12],ang(d),[(*f,-.38*o[0],-.38*o[1],1444.5)],lambda x,z:0,['#7f7b76'],[]))
    bas_ouest(T);nice_condamine(T);comte_beuil(T);haut_comte(T);T.pop('319',None);T.pop('2404',None) # pointe du toit de la salle des fêtes, avancée de toit du 317
    q=np.array([(3179.92,-1319.27),(3182.96,-1327.85),(3191.57,-1325.4),(3188.69,-1316.61)]);c=q.mean(0);garde_pans(T['805'],c+(q-c)*1.067) # 805 : murs du plan IGN, sans l'avancée posée sur la terrasse
    # vieux village est (agent G) : bords de toit sud relevés au laser. À coller à la fin de place_beuil(T)
    # 1375 : le toit s'arrête à z -1284,4 (le modèle allait 1,4 m trop loin), annexe basse à l'est ; faces : 0 nord, 1 est de l'annexe, 2 redent, 3 est, 4 sud, 5 ouest
    R=[(3280,-1290,.08,.78,1450.1),(3280,-1286.5,0,-.86,1450.0),(3284,-1286.5,0,-.72,1449.25),(3286.5,-1290.5,-.2,-.42,1446.3)]
    yy=lambda p,x,z:p[4]+p[2]*(x-p[0])+p[3]*(z-p[1]);c1375=lambda x,z,R=R,yy=yy:3 if x>3285.8 and z<-1288.7 else min((0,2 if x>3282.6 else 1),key=lambda i:yy(R[i],x,z))
    T['1375'].update(maison([(3276.89,-1292.2),(3287.25,-1292.55),(3287.35,-1288.86),(3285.85,-1288.8),(3286.0,-1284.5),(3277.0,-1284.25)],[0]*6,T['1375']['T'][0],R,c1375,['#adacaa','#a89088','#a89088','#7f7a74'],T['1375']['ch']))
    garde_pans(T['2335'],[(3269.38,-1292.45),(3276.47,-1291.75),(3275.95,-1286.2),(3268.85,-1286.75)]) # 2 m de moins au sud
    garde_pans(T['800'],[(3260.89,-1294.81),(3269.0,-1292.86),(3267.48,-1286.52),(3259.37,-1288.47)]) # 0,8 m de moins au sud
    garde_pans(T['282'],[(3252.52,-1294.57),(3258.66,-1292.76),(3257.59,-1289.15),(3260.12,-1288.4),(3258.51,-1282.91),(3249.84,-1285.48)]) # idem
    garde_pans(T['2300'],[(3253.08, -1389.36), (3256.32, -1386.6), (3254.4, -1384.35), (3251.16, -1387.12)]) # cabane : débords du toit de bardeaux, murs inchangés
def recoupe(b,mur,deb):# nouveau contour, mêmes pans de toit (le plus bas l'emporte)
    t,u0,w0=b['T'][:3];c,s=math.cos(t),math.sin(t);m=np.array(mur,float);n=len(m);O=[]
    for i in range(n):e=m[(i+1)%n]-m[i];e/=np.hypot(*e);O.append(np.array([e[1],-e[0]]))
    q=[np.linalg.solve(np.array([O[i-1],O[i]]),[O[i-1]@m[i]+deb[i-1],O[i]@m[i]+deb[i]]) if abs(O[i-1][0]*O[i][1]-O[i-1][1]*O[i][0])>.05 else m[i]+O[i]*deb[i] for i in range(n)]
    P=[(a,e,k-a*u0-e*w0) for a,e,k in b['T'][8]];N=toit(q,t,P,lambda u,w:min(range(len(P)),key=lambda i:P[i][0]*u+P[i][1]*w+P[i][2]),b['pc'][0]);N.pop('ch');N['pc']=b['pc'];b.update(N)
def beuil():return{'2679':dict(terrasse([(3203.1,-1390.95),(3202.35,-1391.1),(3201.75,-1396),(3205.4,-1396.3),(3206.9,-1393.3)],1461.05,'#8a7f6c'),x=''),
 # boulevard : avant-corps de 2381, terrasse au-dessus des boutiques de 2320, garage et remise de part et d'autre de la maison orange (2412)
 '2680':dict(terrasse([(3150.93,-1400.14),(3163.42,-1393.06),(3162.35,-1391.16),(3149.86,-1398.24)],1461.05,'#a3a19a'),x=''),
 '2681':dict(terrasse([(3118.72,-1435.07),(3139.18,-1427.55),(3137.83,-1423.89),(3117.37,-1431.41)],1457.72,'#a39a8c'),x=''),
 '2682':dict(terrasse([(3176.0,-1406.6),(3178.5,-1405.25),(3176.2,-1401.05),(3173.7,-1402.4)],1460.2,'#8f887c'),x=''),
 '2683':dict(terrasse([(3158.35,-1415.1),(3160.6,-1413.9),(3158.9,-1410.8),(3156.65,-1412.0)],1459.2,'#8f887c'),x=''),**genepi(),**ginette_neufs(),**grise_annexe(),**haut_comte(),**comte_neufs(),**bas_ouest_neufs(),**castel_neufs(),**nice_neufs(),**entree_neufs()}
# --- dans place_beuil(T), après le Génépi : crêperie Mémé Ginette (1370) et immeuble derrière elle, coupé en deux (797 ouest, 796 est) ---
def ginette(T):
    F=(np.array([3102.94,-1431.83]),np.array([.94115,.33798]),np.array([-.33798,.94115]));P=pt_g(F);d,o=F[1],F[2];t=.34482
    x,z=P(0,-.2);T['1370'].update(maison([P(9.8,-.75),P(-.25,-.75),P(-.25,-2.75),P(9.8,-2.75)],[.55,.12,0,.12],t,[(x,z,-.2*o[0],-.2*o[1],1456.6)],lambda x,z:0,['#77787a'],[]))
    x,z=P(0,-12.1);R=[(x,z,-.42*o[0],-.42*o[1],1469.05),(x,z,.45*o[0],.45*o[1],1469.05)];b=lambda x,z:min((0,1),key=lambda i:R[i][3]*(z-R[i][1])+R[i][2]*(x-R[i][0]))
    c=T['797']['ch'];T['797'].update(maison([P(-1.45,-9),P(-12.0,-9),P(-12.0,-18.9),P(-1.45,-18.9)],[.8,.65,.5,0],t,R,b,['#6f7172']*2,c[1:]))
    T['796'].update(maison([P(8.05,-9),P(-1.45,-9),P(-1.45,-18.9),P(8.05,-18.9)],[.8,0,.5,.9],t,R,b,['#6f7172']*2,[c[0],[*map(float,P(7.0,-11.0)),.5,1470.2]]))
def pt_g(F):a,d,o=F;return lambda u,k:tuple(a+d*u+o*k)
def ginette_neufs():# à ajouter au dictionnaire rendu par beuil() : **ginette_neufs()
    F=(np.array([3102.94,-1431.83]),np.array([.94115,.33798]),np.array([-.33798,.94115]));P=pt_g(F);d=F[1];x,z=P(-16.3,-12)
    g=terrasse([P(-1.45,-2.76),P(13.6,-2.76),P(13.6,-4.8),P(-1.45,-4.8)],1457.45,'#a39a8c');g.pop('te')# son garde-corps est dessiné par bd_ginette.js
    return{'2686':dict(g,x=''),'2687':dict(maison([P(-12.0,-9.5),P(-16.3,-9.5),P(-16.3,-22.3),P(-12.0,-22.3)],[.3,.3,.3,0],.34482,[(x,z,-.3*d[0],-.3*d[1],1462.0)],lambda x,z:0,['#77787a'],[]),x='')}
def grise_annexe():# annexe basse à gauche de la maison grise
    a,d,o=np.array([3049.52,-1459.44]),np.array([.93785,.34705]),np.array([-.34705,.93785]);P=lambda u,k:tuple(a+d*u+o*k);f=P(0,-3.7);R=[(*f,-.68*o[0],-.68*o[1],1460.55),(*f,.72*o[0],.72*o[1],1460.55)]
    return{'2688':dict(maison([P(.62,-6.9),P(4.85,-6.9),P(4.85,-.62),P(.62,-.62)],[.5,0,.55,.6],.3544,R,lambda x,z:min(range(2),key=lambda i:R[i][4]+R[i][2]*(x-R[i][0])+R[i][3]*(z-R[i][1])),['#74797c','#74797c'],[]),x='')}
def genepi():# remise de pierre et arrière du Génépi
    a,d,o=np.array([3130.61,-1412.58]),np.array([-.9386,-.3451]),np.array([.3451,-.9386]);P=lambda u,k:tuple(a+d*u+o*k);b=lambda R:lambda x,z:min(range(2),key=lambda i:R[i][4]+R[i][2]*(x-R[i][0])+R[i][3]*(z-R[i][1]))
    R=[(*P(0,-4),-.37*o[0],-.37*o[1],1459.35),(*P(0,-4),.29*o[0],.29*o[1],1459.35)];S=[(*P(4.2,-14),-.22*d[0],-.22*d[1],1459.0),(*P(4.2,-14),.22*d[0],.22*d[1],1459.0)]
    return{'2684':dict(maison([P(0,-1.1),P(-4.9,-1.1),P(-4.9,-9.6),P(0,-9.6)],[.6,.4,.4,0],.35256,R,b(R),['#9a9d9b','#9a9d9b'],[]),x=''),
     '2685':dict(maison([P(8.6,-10.6),P(.4,-10.6),P(.4,-17.2),P(8.6,-17.2)],[0,.4,.4,.4],.35256,S,b(S),['#a6a39f','#aaa299'],[]),x='')} # terrasse en pierre de la Pomme de Pin
def b2_c(T):# secteur C : 2317 (aile et corps) et 2315 (avec 2314 : une seule maison), contours et toits au laser MNS 0,5 m ; à appeler en fin de place_beuil(T)
    bas=lambda R:lambda x,z:min(range(2),key=lambda i:R[i][4]+R[i][2]*(x-R[i][0])+R[i][3]*(z-R[i][1]))
    def rep(x,z,t):a,d,o=np.array([x,z]),np.array([math.cos(t),math.sin(t)]),np.array([-math.sin(t),math.cos(t)]);return lambda u,k:tuple(a+d*u+o*k),o
    P,o=rep(2960.43,-1425.27,.1997);f=P(0,-5.25);R=[(*f,-.29*o[0],-.29*o[1],1444.85),(*f,.355*o[0],.355*o[1],1444.85)]
    T['2317'].update(maison([P(.6,-10.2),P(10.1,-10.2),P(10.1,-5.9),P(12.35,-5.9),P(12.35,.45),P(8.5,.45),P(8.5,-2.6),P(.6,-2.6)],[.6,.5,.2,.12,.7,.35,.6,.6],.1997,R,bas(R),['#a1a09f','#a1a09f'],T['2317']['ch']))
    P,o=rep(2973.78,-1420.3,.05);d=np.array([math.cos(.05),math.sin(.05)]);f=P(3.4,0);R=[(*f,.52*d[0],.52*d[1],1442.5),(*f,-.55*d[0],-.55*d[1],1442.5)]
    T['2315'].update(maison([P(-1.25,-9.1),P(8.6,-9.1),P(8.6,-1.4),P(-1.25,-1.4)],[.5,.9,.7,.25],.05,R,bas(R),['#8f9294','#8f9294'],T['2315']['ch']))
    for k in('2314','2407'):T.pop(k,None)# 2314 : moitié est du 2315 ; 2407 : une haie, pas un bâtiment
def versant_beuil(T):# versant ouest de Beuil : deux couvertures sur la longue maison de pierre (313), loge creusée dans le toit du chalet en A (1393)
    import numpy as np,base64,math
    def cad(k,i):# coin gauche, sens, dehors d'un côté du contour
        q=np.array(T[k]['r']).reshape(-1,2);n=len(q);a,b=q[(i+1)%n],q[i];d=(b-a)/np.hypot(*(b-a));o=np.array([-d[1],d[0]]);return a,d,o*(-1 if (q.mean(0)-a)@o>0 else 1)
    def grille(b):# b['T'] : [angle, u0, w0, du, dw, nu, nw, étiquettes, pentes] ; rend les étiquettes et le centre de chaque case
        t=b['T'];l=np.frombuffer(base64.b64decode(t[7]),'u1').reshape(t[6],t[5]).copy();j,i=np.mgrid[:t[6],:t[5]];u=(i+.5)*t[3]+t[1];w=(j+.5)*t[4]+t[2];c,s=math.cos(t[0]),math.sin(t[0]);return t,l,u*c-w*s,u*s+w*c
    ecrit=lambda b,t,l,p:b.__setitem__('T',[*t[:7],base64.b64encode(l.astype('u1').tobytes()).decode(),p])
    b=T['313'];a,d,o=cad('313',2);t,l,X,Z=grille(b);n=len(t[8]);l[((X-a[0])*d[0]+(Z-a[1])*d[1])>9.2]+=n;ecrit(b,t,l,[*t[8],*[list(p) for p in t[8]]]);b['pc']=['#8b918b']*n+['#a29a97']*n;b['pt']=[0]*2*n # tôle nervurée à l'est, vieilles plaques à l'ouest
    b=T['1393'];a,d,o=cad('1393',2);t,l,X,Z=grille(b);n=len(t[8]);u=(X-a[0])*d[0]+(Z-a[1])*d[1];k=(X-a[0])*o[0]+(Z-a[1])*o[1];l[(u>1.65)&(u<6.15)&(k>-2.37)]=n;ecrit(b,t,l,[*t[8],[0,0,1413.9]]);b['pc']=[*b['pc'][:n],'#7a6350'];b['pt']=[*(b.get('pt') or [0]*n)[:n],0]
# --- versant sud de Beuil (agent D) : à coller dans ajouts.py, puis appeler versant_sud(T) dans corrige() quand z=='beuil' ---
def versant_sud(T):
    def refait(k,t,P,plans,choix,col,ch=None):
        if k not in T:return
        N=toit(uw(t,P),t,plans,choix,col);N['ch']=ch or [];T[k].update(N)
    def elargi(k,e):# bords du toit repoussés de e mètres, mêmes pans
        if k not in T:return
        q=sens(np.array(T[k]['r'],float).reshape(-1,2));n=len(q);R=[]
        for i in range(n):
            a,b,c=q[i-1],q[i],q[(i+1)%n];d,f=(b-a)/np.hypot(*(b-a)),(c-b)/np.hypot(*(c-b));o,p=np.array([d[1],-d[0]]),np.array([f[1],-f[0]]);R.append(tuple(b+(o+p)*e/(1+o@p)))
        garde_pans(T[k],R)
    # 2390 : chalet simple à deux pans de tuiles ; les redans du relevé étaient des arbres
    U=2807.76;refait('2390',.13474,[(2807.4,-1724.0),(2817.4,-1724.0),(2817.4,-1713.0),(2807.4,-1713.0)],[(-.9003,0,1424.7975+.9003*U),(1.1113,0,1414.4743-1.1113*U)],lambda u,w:int(u<2812.89),'#93604c')
    # 2391 : terrasse portée par des piliers, dallée à 1412,5
    if '2391' in T:
        N=terrasse(uw(.13474,[(2807.7,-1714.45),(2816.6,-1714.45),(2816.6,-1710.9),(2807.7,-1710.9)]),1412.35,'#8f877b');T['2391'].update(N)
    # 2433 : grand toit à deux pans (le relevé l'avait coupé en trois) ; l'appentis voisin est dessiné par b2_d.js
    refait('2433',-.392,[(3243.0,-2.4),(3248.0,-2.4),(3248.0,6.2),(3243.0,6.2)],[(.43,0,1411.5-.43*3245.65),(-.36,0,1411.5+.36*3245.65)],lambda u,w:int(u>3245.65),'#77766f')
    # 327 : deux pans, le versant ouest manquait
    refait('327',.35624,[(2405.7,-2301.9),(2410.5,-2301.9),(2410.5,-2300.0),(2412.4,-2300.0),(2412.4,-2293.8),(2405.7,-2293.8)],[(-.78,0,1419.98+.78*2408.8),(.85,0,1419.98-.85*2408.8)],lambda u,w:int(u<2408.8),'#a9aaa8')
    # 2648 : cabane rectangulaire
    refait('2648',0,[(2990.7,-1309.95),(2997.9,-1309.95),(2997.9,-1302.75),(2990.7,-1302.75)],[(-.3793,0,1408.5+.3793*2994.35),(.3899,0,1408.5-.3899*2994.35)],lambda u,w:int(u<2994.35),'#8f9294')
    elargi('324',.35);elargi('2434',.3)
    for k in('324','819'):
        if k in T:T[k]['ch']=[] # 324 : aucune souche sur la photo ; 819 : conduits dessinés par b2_d.js
# --- à coller dans ajouts.py ; appeler entree_ouest(T) à la fin de place_beuil(T) (garde_pans, maison et toit sont déjà dans le fichier) ---
def entree_ouest(T):
    # 1343 : la partie plate du contour est une terrasse (dessinée par b2_a.js), pas un morceau de maison
    if '1343' in T:garde_pans(T['1343'],[(2843.6,-1535.9),(2852.6,-1531.0),(2849.6,-1525.3),(2855.8,-1521.93),(2850.1,-1511.7),(2834.9,-1520.0)])
    # 258 : loggias en avant sous le grand toit, auvents bas de part et d'autre (photos) ; l'étage recule de 1,5 m ailleurs
    if '258' in T:
        b=T['258'];o=b['T'];t,u0,w0,du,dw,nu,nw=o[:7];L=np.frombuffer(base64.b64decode(o[7]),'u1').reshape(nw,nu);q=[tuple(p) for p in np.array(b['r']).reshape(-1,2)];n=len(q)
        U=[x*math.cos(t)+z*math.sin(t)-u0 for x,z in q];um=max(U);wm=max(-x*math.sin(t)+z*math.cos(t)-w0 for x,z in q)
        def ch(u,w):
            u-=u0;w-=w0;l=int(L[max(0,min(nw-1,int(w/dw))),max(0,min(nu-1,int(u/du)))]);h=wm-.62-w # h : le long de la façade, depuis la gauche vu du parking
            if l==3 or u<um-6 or h<4.3:return l
            return 1 if 8.3<h<19.1 or u<um-1.5 else 2
        P=[(a,e,k-a*u0-e*w0) for a,e,k in o[8]];N=toit(q,t,P,ch,b['pc'][0]);N.pop('ch');N['pc']=b['pc'];N['pt']=b['pt'];b.update(N)
    # 359 : cabanon à deux pans, faîtage nord-sud ; 2255 : garage à deux pans très faibles, faîtage nord-sud (laser)
    for k,h,s in(('359',1451.35,1.0),('2255',1446.68,.17)):
        if k not in T:continue
        b=T[k];q=np.array(b['r']).reshape(-1,2);e=q[2]-q[1];e/=np.hypot(*e);c=q.mean(0);o=np.array([-e[1],e[0]]);p=[(*c,s*o[0],s*o[1],h),(*c,-s*o[0],-s*o[1],h)]
        b.update(maison([tuple(v) for v in q],[0]*4,(math.atan2(e[1],e[0])+math.pi/4)%(math.pi/2)-math.pi/4,p,lambda x,z:min((0,1),key=lambda i:p[i][4]+p[i][2]*(x-p[i][0])+p[i][3]*(z-p[i][1])),['#7d8183','#7d8183'],b.get('ch',[])))
    # 2290 : ce que le laser prenait pour un toit plat, ce sont le store et les parasols du restaurant (terrasse dessinée par b2_a.js)
    T.pop('2290',None)
    T.pop('2283',None) # hangar ouvert : tôle sur poteaux, dessiné par b2_i.js
def corrige(z,T):
    if z=='beuil':place_beuil(T);versant_beuil(T);versant_sud(T);entree_ouest(T);T['325']['ch']=[] # grange : aucune cheminée sur la photo
    if z=='valberg' and '1261' in T:# le jardin en pente devant l'immeuble était pris pour un pan de toit
        t=T['1261']['T'];b,c=t[8][0][1:];T['1261'].update({k:v for k,v in toit([(-1270.4,-1470.9),(-1248.7,-1450.8),(-1258.5,-1440.2),(-1280.2,-1460.3)],t[0],[(0,b,c-b*t[2])],lambda u,w:0,T['1261']['pc'][0]).items() if k in('r','T','pt','pc')},ch=T['1261']['ch'][:5])
    corrige2(z,T)
def corrige2(z,T):# 982 : le relevé prenait la terrasse du rez-de-chaussée pour un pan de toit bas
    if z=='valberg' and '982' in T:
        t=T['982']['T'];L=np.frombuffer(base64.b64decode(t[7]),'u1').reshape(t[6],t[5]).copy()
        for j in range(1,t[6]):L[j]=np.where(L[j]==2,L[j-1],L[j])
        t[7]=base64.b64encode(L.tobytes()).decode()
def haut_comte(T=None):# haut de l'avenue du Comté de Beuil, derrière la mairie (laser) : 818, 317, 1398, salle des fêtes 2415. T : relevé des toits, modifié sur place ; rend les bâtiments nouveaux
    L=math.hypot(.697,.717);A,d=np.array([3201.54,-1431.76]),np.array([.697,.717])/L;o=np.array([-d[1],d[0]]);t=math.atan2(d[1],d[0]);W=lambda u,k:tuple(A+d*u+o*k);G='#4b4e50'
    pk=lambda k,y,p:(*W(0,k),p*o[0],p*o[1],1400+y);pu=lambda u,y,p:(*W(u,0),p*d[0],p*d[1],1400+y)# plan montant vers k (p>0) ou vers u, passant par y
    bas=lambda R:(lambda x,z:min(range(len(R)),key=lambda i:R[i][4]+R[i][2]*(x-R[i][0])+R[i][3]*(z-R[i][1])))
    M=lambda q,deb,R,ch=[]:maison([W(*p) for p in q],deb,t,R,bas(R),[G]*len(R),ch)
    rc=lambda u0,u1,k0,k1:[(u0,k0),(u1,k0),(u1,k1),(u0,k1)]
    if T is not None:
        T['818'].update(M([(0,-11.6),(16.6,-11.6),(16.6,-.2),(9.02,-.2),(9.02,-1.55),(5.55,-1.55),(5.55,-.2),(0,-.2)],[.5,.5,.5,0,1.05,0,.5,.3],[pk(-6.2,81.7,-.84),pk(-6.2,81.7,.84)],[[3217.37,-1427.59,1.05,1480.48]]))
        T['317'].update(M(rc(-21.4,-9,-1.7,9.95),[.4,2.25,.55,0],[pk(2.3,78,-.8),pk(2.3,78,.8),pu(-6.8,69.75,-.83)],[]))
        T['1398'].update(M(rc(-9,0,-3.4,-1.1),[0,.7,2.6,0],[pk(1.5,69.75,-.827)]))
        L=math.hypot(.821,.571);B,e=np.array([3099.62,-1470.31]),np.array([.821,-.571])/L;f=np.array([-e[1],e[0]]);S=lambda u,k:tuple(B+e*u+f*k);R=[]
        for a,b,y in((4.6,-5.3,70.25),(-.1,-10.2,70.4)):R.append([(*S(a,b),s*.62*v[0],s*.62*v[1],1400+y) for v in(e,f) for s in(1,-1)])
        # deux pyramides : la plus haute gagne, son pan le plus bas
        def ch(x,z):
            g=lambda r:min(range(4),key=lambda i:r[i][4]+r[i][2]*(x-r[i][0])+r[i][3]*(z-r[i][1]));v=lambda r,i:r[i][4]+r[i][2]*(x-r[i][0])+r[i][3]*(z-r[i][1]);i,j=g(R[0]),g(R[1]);return i if v(R[0],i)>=v(R[1],j) else 4+j
        h=4.6;T['2415'].update(maison([S(-.1-h+1.5,-10.2-h+1.5),S(-.1+h-1.5,-10.2-h+1.5),S(-.1+h-1.5,-5.3-h+1.5),S(4.6+h-1.5,-5.3-h+1.5),S(4.6+h-1.5,-5.3+h-1.5),S(4.6-h+1.5,-5.3+h-1.5),S(4.6-h+1.5,-10.2+h-1.5),S(-.1-h+1.5,-10.2+h-1.5)],[1.4]*8,math.atan2(e[1],e[0]),R[0]+R[1],ch,['#cfd1ce']*8,[]))
    return{'2689':dict(M(rc(-10,0,-11,-3.4),[.4,0,.4,.45],[pk(-7.9,80.4,-.82),pk(-7.9,80.4,.82)]),x=''),
     '2690':dict(M(rc(16.6,21.4,-6,-.7),[.35,.5,.35,0],[pk(-3,71.3,-.64),pk(-3,71.3,.64),pu(21.9,69.6,-.64)]),x=''),
     '2691':dict(M(rc(16.6,18.4,-12.2,-6.75),[.4,.5,.45,0],[pk(-7.2,80.3,-.84),pk(-7.2,80.3,.45)]),x=''),
     '2692':dict(M(rc(-31.6,-20.9,1.6,10),[.5,.3,.55,.6],[pk(4.4,79,-.78),pk(4.4,79,.78),pu(-32.2,73.5,.85)],[[3181.25,-1445.89,1.37,1479.13]]),x='')}
# Bas de l'avenue du Comté de Beuil : à coller dans w/ajouts.py ; comte_beuil(T) à appeler à la fin de place_beuil(T), **comte_neufs() dans beuil()
# ordre des murs partout : côté 0 façade sud (rue du bas ou avenue), 1 gauche vu de cette façade, 2 arrière, 3 droite (321 : 2 à 4 arrière, 5 droite)
def comte_beuil(T):
    def rep(a,b):a,b=np.array(a,float),np.array(b,float);d=(b-a)/np.hypot(*(b-a));o=np.array([-d[1],d[0]]);return(lambda u,k:tuple(a+d*u+o*k)),math.atan2(d[1],d[0])
    bas=lambda R:lambda x,z:min(range(len(R)),key=lambda i:R[i][4]+R[i][2]*(x-R[i][0])+R[i][3]*(z-R[i][1]))
    P,t=rep((2976.9,-1480.31),(2997.16,-1479.89)) # 2306 et 2305 : même alignement, joint à u=9.25
    R=[(2981.87,-1482.22,0,-.6,1462.64),(2982.25,-1487.0,0,.61,1462.71)]
    T['2306'].update(maison([P(9.25,-.8),P(2.18,-.8),P(2.18,-8.2),P(9.25,-8.2)],[.75,.55,.5,0],t,R,bas(R),['#77797a','#77797a'],T['2306']['ch']))
    S=[(2990,-1484.3,0,-.84,1463.65),(2990,-1484.3,0,.745,1463.65),(2995,-1484.3,0,-.02,1460.32)]
    T['2305'].update(maison([P(19.8,-.8),P(9.25,-.8),P(9.25,-8.3),P(19.8,-8.3)],[.75,0,.45,.4],t,S,lambda x,z:2 if x>2993.5 else int(z<-1484.3),['#77797a','#77797a','#8b8782'],[[2992.0,-1481.8,.6,1463.1],[2993.0,-1481.0,.5,1462.7]]))
    P,t=rep((2948.85,-1479.81),(2951.74,-1477.34)) # 822, collée à 321
    R=[(2951.28,-1479.94,.682,-.778,1457.59),(2954.44,-1482.5,-.694,.697,1456.85)]
    T['822'].update(maison([P(3.1,0),P(-2.15,0),P(-2.15,-6.9),P(3.1,-6.9)],[.3,0,.45,.5],t,R,bas(R),['#8b8f91','#8b8f91'],T['822']['ch']))
    P,t=rep((2935.4,-1490.88),(2947.38,-1479.76)) # 321
    R=[(2943.02,-1486.54,.314,-.322,1458.08),(2946.81,-1490.75,-.334,.369,1456.83)]
    T['321'].update(maison([P(15.25,-.9),P(2.0,-.9),P(2.0,-9.9),P(6.0,-9.9),P(6.0,-8.2),P(15.25,-8.2)],[.9,1.6,.5,.5,.5,0],t,R,bas(R),['#6d5f57','#6d5f57'],[c for c in T['321']['ch'] if c[0]<2948]))
    P,t=rep((2946.74,-1465.88),(2954.43,-1462.69)) # 1397
    R=[(2951.34,-1466.29,.259,-.612,1456.98),(2953.32,-1470.53,-.228,.647,1457.33)]
    T['1397'].update(maison([P(7.88,-1),P(.45,-1),P(.45,-8.18),P(7.88,-8.18)],[1,.45,.75,.45],t,R,bas(R),['#7f857f','#7f857f'],T['1397']['ch']))
    P,t=rep((2970.2,-1460.85),(2982.62,-1459.3)) # 2303
    R=[(2976.72,-1462.68,.114,-.954,1457.32),(2977.33,-1468.48,-.105,.918,1457.51)]
    T['2303'].update(maison([P(12.37,-.9),P(.15,-.9),P(.15,-10.6),P(12.37,-10.6)],[.9,.15,.4,.15],t,R,bas(R),['#85898b','#85898b'],T['2303']['ch']))
def comte_neufs(): # GF1 appentis du 2306, GF2 annexe du 822
    def rep(a,b):a,b=np.array(a,float),np.array(b,float);d=(b-a)/np.hypot(*(b-a));o=np.array([-d[1],d[0]]);return(lambda u,k:tuple(a+d*u+o*k)),math.atan2(d[1],d[0]),d,o
    bas=lambda R:lambda x,z:min(range(len(R)),key=lambda i:R[i][4]+R[i][2]*(x-R[i][0])+R[i][3]*(z-R[i][1]))
    P,t,d,o=rep((2976.9,-1480.31),(2997.16,-1479.89));R=[(2977.33,-1484.9,.388,0,1459.91)]
    B=dict(maison([P(2.18,-1.9),P(.5,-1.9),P(.5,-8.0),P(2.18,-8.0)],[1.0,.5,.4,0],t,R,lambda x,z:0,['#77797a'],[]),x='')
    P,t,d,o=rep((2948.85,-1479.81),(2951.74,-1477.34));f=P(5.2,-4.14);R=[(*f,-.566*o[0],-.566*o[1],1454.1)]
    D=dict(maison([P(7.25,-3.0),P(3.1,-3.0),P(3.1,-6.9),P(7.25,-6.9)],[.3,0,.35,.3],t,R,lambda x,z:0,['#8b8f91'],[]),x='')
    return{'2693':B,'2694':D}
# --- à coller dans ajouts.py ---
# dans place_beuil(T) : appeler bas_ouest(T) après ginette(T) et les lignes 1402/788 ; dans beuil() : ajouter **bas_ouest_neufs()
def bas_ouest(T):# bout ouest du boulevard Pourchier : 2304, cabanon 267, restaurant 265 (le 266, sa terrasse, est dessiné par be_bas.js), 2396 et 2457
    R=lambda x,z,t:(np.array([x,z]),np.array([math.cos(t),math.sin(t)]),np.array([-math.sin(t),math.cos(t)]))
    bas=lambda *P:lambda x,z:min(range(len(P)),key=lambda i:P[i][4]+P[i][2]*(x-P[i][0])+P[i][3]*(z-P[i][1]))
    def deux(F,axe,c,h,s1,s2=None):# deux pans : faîtage à la cote c de l'axe ('u' ou 'k'), pentes s1 et s2
        a,d,o=F;v=d if axe=='u' else o;f=a+v*c;s2=s1 if s2 is None else s2;return[(*f,s1*v[0],s1*v[1],h),(*f,-s2*v[0],-s2*v[1],h)]
    F=R(3012.85,-1457.72,.22006);P=pt_g(F);p=deux(F,'u',3.75,1460.95,.4)
    T['2304'].update(maison([P(-1,-11.2),P(11.35,-11.2),P(11.35,-6.3),P(9.6,-6.3),P(9.6,-3),P(-1,-3)],[.75,.9,.1,1.15,1.0,.95],.22006,p,bas(*p),['#4c4b4a','#4c4b4a'],T['2304']['ch']))
    p=deux(F,'u',20.88,1454.62,.42)
    T['267'].update(maison([P(18.95,-5.3),P(22.8,-5.3),P(22.8,-2.4),P(18.95,-2.4)],[.2,.35,.65,.35],.22006,p,bas(*p),['#4b4d50','#4b4d50'],[]))
    F=R(2986.54,-1460.61,.09573);P=pt_g(F);p=deux(F,'k',-3.75,1464.75,.84)
    T['265'].update(maison([P(0,-8.5),P(16.75,-8.5),P(16.75,.9),P(0,.9)],[.8,.45,1.15,.4],.09573,p,bas(*p),['#5b5653','#5b5653'],[c for c in T['265']['ch'] if c[1]>-1468]));T.pop('266',None)
    F=R(2975.3,-1443.47,.10674);P=pt_g(F);p=deux(F,'k',-3.9,1451.2,.28,.36)
    T['2396'].update(maison([P(.1,-7.8),P(11.35,-7.8),P(11.35,-.15),P(.1,-.15)],[.55,.35,.35,.35],.10674,p,bas(*p),['#7a5450','#7a5450'],[]))
    F=R(3036.92,-1427.33,.38936);P=pt_g(F);p=deux(F,'k',-5.2,1452.5,.28)# bâti après le laser : pente et hauteur lues sur les photos de rue
    T['2457'].update(maison([P(.4,-11.2),P(13.3,-11.2),P(13.3,-10),P(18,-10),P(18,-.5),P(.4,-.5)],[.35]*6,.38936,p,bas(*p),['#45484b','#45484b'],[]))
def bas_ouest_neufs():# petite maison derrière la véranda du restaurant, vue au laser seulement
    a,d,o=F=(np.array([2986.54,-1460.61]),np.array([math.cos(.09573),math.sin(.09573)]),np.array([-math.sin(.09573),math.cos(.09573)]));P=pt_g(F);f=a-o*12.7
    p=[(*f,.6*o[0],.6*o[1],1457.25),(*f,-.6*o[0],-.6*o[1],1457.25)]
    return{'2695':dict(maison([P(16.1,-14.2),P(22.9,-14.2),P(22.9,-11.2),P(16.1,-11.2)],[.45]*4,.09573,p,lambda x,z:min((0,1),key=lambda i:p[i][4]+p[i][2]*(x-p[i][0])+p[i][3]*(z-p[i][1])),['#6b6764','#6b6764'],[[3007.3,-1470.53,1.0,1457.3]]),x='')}
# --- route de Nice et de la Condamine (agent 5) : à coller dans ajouts.py ---
def garde_pans(b,q):# nouveau contour, mêmes pans aux mêmes endroits
    o=b['T'];t,u0,w0,du,dw,nu,nw=o[:7];L=np.frombuffer(base64.b64decode(o[7]),'u1').reshape(nw,nu);P=[(a,e,k-a*u0-e*w0) for a,e,k in o[8]]
    N=toit(q,t,P,lambda u,w:int(L[max(0,min(nw-1,int((w-w0)/dw))),max(0,min(nu-1,int((u-u0)/du)))]),b['pc'][0]);N.pop('ch');N['pc']=b['pc'];N['pt']=b['pt'];b.update(N)
def nice_condamine(T):
    # 2424 : l'avancée du plan est un garage bas (GJ1), pas un pan de toit ; le mur de pierre est 49 cm en retrait du mur de ciment
    if '2424' in T:garde_pans(T['2424'],[(3054.4,-1354.74),(3074.86,-1345.58),(3071.61,-1338.33),(3061.24,-1342.97),(3061.04,-1342.525),(3050.96,-1347.05)])
    # 1404 : façade sud en deux ailes, milieu en retrait de 1,35 m (creux du toit au laser)
    if '1404' in T:
        a,d,o=(2981.39,-1362.11),(.9562,.2928),(-.2928,.9562);p=lambda u,k:(a[0]+d[0]*u+o[0]*k,a[1]+d[1]*u+o[1]*k)
        garde_pans(T['1404'],[(2985.15,-1374.4),(2997.86,-1370.5),(2994.1,-1358.22),p(7.75,0),p(7.75,-1.35),p(4.55,-1.35),p(4.55,0),a])
    # 1403 : la moitié crépie du pignon avance de 75 cm sur la moitié en pierre (bord du toit au laser)
    if '1403' in T:
        A,D,O=(3065.6,-1340.9),(-.6824,.7309),(-.7309,-.6824);p=lambda u,k:(A[0]+D[0]*u+O[0]*k,A[1]+D[1]*u+O[1]*k)
        garde_pans(T['1403'],[A,(3072.24,-1334.69),(3066.89,-1328.96),p(7.84,.75),p(3.9,.75),p(3.9,0)])
def nice_neufs():# GJ1 : garage bas devant 2424, dalle à 1424,05 ; GJ2 : garage et palier à l'est de 1404, dalle à 1419,2
    f=lambda a,d,o:lambda u,k:(a[0]+d[0]*u+o[0]*k,a[1]+d[1]*u+o[1]*k);R={}
    p=f((3050.96,-1347.05),(.9123,.4095),(-.4095,.9123));q=f((2994.1,-1358.22),(.2928,-.9564),(.9564,.2928))
    for n,P,h,c in(('2697',[p(6.2,-.55),p(10.9,-.55),p(10.9,1.9),p(6.2,1.9)],1423.9,'#8d877c'),('2698',[q(6.4,-.55),q(12.6,-.55),q(12.6,3.4),q(6.4,3.4)],1419.05,'#9a968c')):
        R[n]=dict(terrasse(P,h,c),x='');R[n].pop('te')
    return R
def entree_reperes():# u vers la droite, k vers la route : chalet de l'office de tourisme (tourné de 7,3° par rapport au plan), puis mur du 1357 le long du parking
    a=np.array([2913.57,-1551.64]);d=np.array([.10696,.99426]);o=np.array([-.99426,.10696]);n=math.hypot(1,.128);e=(d-.128*o)/n;q=(o+.128*d)/n
    return(a+15*d+.3*o-7.15*e,e,q),(a,d,o)
def entree_neufs():# à ajouter au dictionnaire rendu par beuil() : **entree_neufs()
    a,d,o=np.array([2917.03,-1572.0]),np.array([-.16432,.98641]),np.array([-.98641,-.16432]);P=lambda u,k:tuple(a+d*u+o*k)
    g=terrasse([P(10.1,-5.0),P(14.5,-5.0),P(14.5,-.6),P(10.1,-.6)],1452.0,'#8b8680') # angle du 2280 : terrasse du dernier étage
    a2,d2,o2=entree_reperes()[1];S=lambda u,k:tuple(a2+d2*u+o2*k)
    h=terrasse([S(0,-.38),S(0,-2.9),S(2.35,-2.9),S(2.35,-7.1),S(4.7,-7.1),S(4.7,-11.8),S(9.1,-11.8),S(9.1,-.38)],1445.6,'#9a948a') # garage et terrasse devant le chalet
    b,e,k=np.array([2868.5,-1549.68]),np.array([.7764,-.6302]),np.array([.6302,.7764]);W=lambda u,v:tuple(b+e*u+k*v);f=W(0,-14.1)
    l=dict(maison([W(1.2,-17.6),W(6.2,-17.6),W(6.2,-14.1),W(1.2,-14.1)],[.4,.2,0,.2],(math.atan2(e[1],e[0])+math.pi/4)%(math.pi/2)-math.pi/4,[(*f,.56*k[0],.56*k[1],1442.25)],lambda x,z:0,['#6d6a68'],[])) # appentis de bardeaux au nord-ouest du 259
    for q in(g,h):q.pop('te') # garde-corps dessinés par be_entree.js
    return{'2699':dict(g,x=''),'2700':dict(h,x=''),'2701':dict(l,x='')}
def castel_neufs():# à ajouter au dictionnaire rendu par beuil() : **castel_neufs()
    d=np.array([-.99953,.03067]);F=(np.array([3320.59,-1344.65]),d,np.array([-.03067,-.99953]));P=pt_g(F);a,d,o=F;f=P(1.1,0);t=math.atan2(d[1],d[0])
    return{'2696':dict(maison([P(1.1,-1.35),P(-.15,-1.35),P(-.15,-5.35),P(1.1,-5.35)],[.06,.08,.06,0],t,[(*f,.4*d[0],.4*d[1],1478.25)],lambda x,z:0,['#8b8f90'],[]),x='')} # petite tour carrée collée au pignon est
