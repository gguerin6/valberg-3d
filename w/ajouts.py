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
    R['1047']=terrasse([(-1441.0,-1439.2),(-1430.6,-1435.8),(-1432.5,-1429.4),(-1443.0,-1432.0)],1678.1)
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
    R['1043']=terrasse([(-1230.95,-1144.92),(-1226.85,-1146.66),(-1229.99,-1154.09),(-1208.68,-1163.1),(-1202.59,-1148.71),(-1228,-1137.96)],1654.35,'#565c3c')
    R['975']=terrasse([(-1130.3,-1075.43),(-1125.85,-1071.41),(-1124.91,-1072.46),(-1111.9,-1060.72),(-1114.3,-1058.07),(-1113.09,-1056.98),(-1117.65,-1051.94),(-1136.3,-1068.77)],1655.2,'#4a5038')
    R['1227']=terrasse([(-1161.97,-1106.97),(-1158.13,-1109.13),(-1154.59,-1102.84),(-1158.43,-1100.68)],1653.75,'#4a5038')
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
    dome_737(R);rue_e(R);R.update(saint_jean_f_neufs());R.update(saint_jean_b_neufs());R.update(neuve_z());R.update(chantaigle_w_neufs());R.update(wb_neufs());R.update(ud_neufs());R.update(grands_v_neufs());R.update(place_est_neufs());R.update(sports_w_neufs());R.update(ug_neufs());R.update(place_ginesy_neufs());R.update(adrech_n_neufs());R.update(saint_bernard_i_neufs());R.update(jean_mineur_neufs());R.update(sect_neufs());return R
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
    san_bastia(T);rue_napoleon(T)
def recoupe(b,mur,deb):# nouveau contour, mêmes pans de toit (le plus bas l'emporte)
    t,u0,w0=b['T'][:3];c,s=math.cos(t),math.sin(t);m=np.array(mur,float);n=len(m);O=[]
    for i in range(n):e=m[(i+1)%n]-m[i];e/=np.hypot(*e);O.append(np.array([e[1],-e[0]]))
    q=[np.linalg.solve(np.array([O[i-1],O[i]]),[O[i-1]@m[i]+deb[i-1],O[i]@m[i]+deb[i]]) if abs(O[i-1][0]*O[i][1]-O[i-1][1]*O[i][0])>.05 else m[i]+O[i]*deb[i] for i in range(n)]
    P=[(a,e,k-a*u0-e*w0) for a,e,k in b['T'][8]];N=toit(q,t,P,lambda u,w:min(range(len(P)),key=lambda i:P[i][0]*u+P[i][1]*w+P[i][2]),b['pc'][0]);N.pop('ch');N['pc']=b['pc'];b.update(N)
def san_bastia(T):# place San-Bastia et rue Napoléon III : murs mesurés sur les vues à pied de juillet 2015, toits au laser. Le relevé d'origine laissait des fentes entre 2309, 2310 et 2311, et entre 808 et 807
    t=.11849;g=(-math.sin(t),math.cos(t));f=(3137.51,-1352.58);R=[(*f,.9507*g[0],.9507*g[1],1450.92),(*f,-.8647*g[0],-.8647*g[1],1450.92)]
    T['2311'].update(maison([(3129.44,-1356.335),(3136.9,-1355.45),(3136.326,-1350.634),(3129.18,-1351.487)],[.6,.5,.8,0],t,R,lambda x,z:min((0,1),key=lambda i:R[i][4]+R[i][2]*(x-f[0])+R[i][3]*(z-f[1])),[T['2311']['pc'][0]]*2,T['2311']['ch']))
    garde_pans(T['2310'],[(3123.62,-1357.44),(3129.48,-1357.16),(3129.0,-1348.06),(3123.3,-1348.35)]);garde_pans(T['2309'],[(3118.5,-1357.67),(3123.62,-1357.44),(3123.35,-1349.7),(3118.23,-1349.88)])
    garde_pans(T['808'],[(3143.45,-1350.22),(3154.02,-1346.34),(3150.31,-1336.68),(3139.95,-1340.84)])
def rue_napoleon(T):# rue Napoléon III : contours, faîtes et pentes au laser, murs calés sur les vues à pied de juillet 2015 (la rue était trop étroite d'un mètre). a, b : pentes de part et d'autre du faîte (côté des w croissants, puis décroissants)
    def deux(k,q,cap,f,H,a,b,col,ch=None):
        t=math.radians(cap);w0=-f[0]*math.sin(t)+f[1]*math.cos(t);n=toit(q,t,[(0,-a,H+a*w0),(0,b,H-b*w0)],lambda u,w:0 if w>w0 else 1,col);n['ch']=T[k]['ch'] if ch is None else ch;n['f']=T[k].get('f',[]);T[k].update(n)
    deux('2400',[(3107.75,-1371.35),(3118.35,-1368.2),(3118.35,-1363.0),(3117.45,-1359.98),(3106.2,-1363.4)],103.4,(3112.64,-1365.7),1451.9,.65,.64,'#7f7d7a')
    deux('316',[(3118.15,-1367.95),(3128.2,-1367.6),(3128.2,-1359.7),(3118.05,-1359.25)],0,(3123,-1363.7),1453.05,.91,.91,'#8d8e8d')
    deux('816',[(3127.95,-1370.3),(3130.8,-1369.85),(3130.65,-1368.9),(3133.35,-1368.45),(3133.1,-1358.6),(3127.9,-1358.85)],8.9,(3130.6,-1363.67),1452.86,.38,.317,'#a39a90',[[3132.6,-1364.85,.8,1453.75]])
    deux('2402',[(3133.15,-1366.7),(3141.0,-1365.6),(3139.6,-1357.78),(3132.9,-1358.93)],8,(3136.83,-1362.25),1452.43,.62,.71,'#a39a90')
    deux('793',[(3111.0,-1358.3),(3116.45,-1357.55),(3115.05,-1347.9),(3109.95,-1348.6)],97.2,(3113.24,-1353.43),1445.65,1.1,1.21,'#6d7078')
    deux('791',[(3105.95,-1359.75),(3111.05,-1358.4),(3109.6,-1351.3),(3104.1,-1352.7)],104.8,(3107.67,-1355.59),1445.65,.85,.82,'#a5a6a1')
    deux('790',[(3100.68,-1363.4),(3106.8,-1360.78),(3103.87,-1353.88),(3097.75,-1356.57)],113.5,(3101.94,-1358.57),1449.15,.55,.55,'#77787a')
    deux('2312',[(3094.2,-1367.25),(3101.2,-1363.2),(3096.05,-1353.95),(3088.75,-1358.25)],121.2,(3095.14,-1360.45),1446.24,.85,.85,'#6b645c')
def san_bastia_neufs():# 2743 : petite aile au sud de la maison 2311, sous un toit plus plat ; son coin est reste ouvert
    t=.11849;e=(math.cos(t),math.sin(t));g=(-e[1],e[0]);P=lambda u,w:(3136.9+e[0]*u+g[0]*w,-1355.45+e[1]*u+g[1]*w)
    return{'2743':dict(maison([P(-7.198,4.862),P(-1.35,4.862),P(-1.35,6.9),P(-7.06,6.9)],[0,1.35,.2,0],t,[(*P(0,5.6),-.4*g[0],-.4*g[1],1448.42)],lambda x,z:0,['#5c5560'],[]),x='')}
def beuil():return{'2679':dict(terrasse([(3203.1,-1390.95),(3202.35,-1391.1),(3201.75,-1396),(3205.4,-1396.3),(3206.9,-1393.3)],1461.05,'#8a7f6c'),x=''),
 # boulevard : avant-corps de 2381, terrasse au-dessus des boutiques de 2320, garage et remise de part et d'autre de la maison orange (2412)
 '2680':dict(terrasse([(3150.93,-1400.14),(3163.42,-1393.06),(3162.35,-1391.16),(3149.86,-1398.24)],1461.05,'#a3a19a'),x=''),
 '2681':dict(terrasse([(3118.72,-1435.07),(3139.18,-1427.55),(3137.83,-1423.89),(3117.37,-1431.41)],1457.72,'#a39a8c'),x=''),
 '2682':dict(terrasse([(3176.0,-1406.6),(3178.5,-1405.25),(3176.2,-1401.05),(3173.7,-1402.4)],1460.2,'#8f887c'),x=''),
 '2683':dict(terrasse([(3158.35,-1415.1),(3160.6,-1413.9),(3158.9,-1410.8),(3156.65,-1412.0)],1459.2,'#8f887c'),x=''),**genepi(),**ginette_neufs(),**grise_annexe(),**haut_comte(),**comte_neufs(),**bas_ouest_neufs(),**castel_neufs(),**nice_neufs(),**entree_neufs(),**san_bastia_neufs()}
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
    if z in('h3','h9'):ug_corrige(T)
    if z=='valberg':saint_jean_a(T);saint_jean_f(T);saint_jean_b(T);grands_u(T);sports_w(T);est_t(T);av_chapelle(T);place_ginesy(T);barbier_k(T);rouya_p(T);combarionne(T);adrech_n(T);saint_bernard_i(T);lagas_p(T);rue_entasse(T);jean_mineur(T);place_est(T);tour_r(T);residence_r(T);centre_x(T);laisses_y(T);grands_v(T);centre_x(T);jonctions_e(T);wb_corrige(T);xc_corrige(T);xa_corrige(T);yc_corrige(T);ya_corrige(T);yd_corrige(T);yc_corrige(T);yb_corrige(T);ug_corrige(T);uc_corrige(T);ue_corrige(T);uf_corrige(T);ud_corrige(T);ua_corrige(T);ub_corrige(T);uh_corrige(T);sect_corrige(T)
def corrige2(z,T):# 982 : le relevé prenait la terrasse du rez-de-chaussée pour un pan de toit bas
    if z=='valberg' and '982' in T:
        t=T['982']['T'];L=np.frombuffer(base64.b64decode(t[7]),'u1').reshape(t[6],t[5]).copy()
        for j in range(1,t[6]):L[j]=np.where(L[j]==2,L[j-1],L[j])
        t[7]=base64.b64encode(L.tobytes()).decode()
    if z=='valberg' and '676' in T:
        t=T['676']['T'];U=t[5]*t[3];P=[t[8][0],t[8][1],[-.78,0.,round(1695.2+.78*U,3)],[.8724,0.,1695.3467]]
        L=bytes(min(range(4),key=lambda i:P[i][0]*(a+.5)*t[3]+P[i][1]*(b+.5)*t[4]+P[i][2]) for b in range(t[6]) for a in range(t[5]))
        t[7]=base64.b64encode(L).decode();t[8]=P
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
def saint_jean_a(T):# rue Saint-Jean, secteur A : 541 et 1938 = un seul immeuble (deux pans, avant-toit droit plus avancé de 1,2 m), contour et pans au laser ; à appeler dans corrige() pour z=='valberg'
    if '541' not in T or '1938' not in T:return
    t=-.72182;b=toit(uw(t,[(-214.6,-2434.2),(-228.6,-2434.2),(-228.6,-2449.8),(-226.3,-2449.8),(-226.3,-2457.6),(-213.35,-2457.6),(-213.35,-2444.2),(-214.6,-2444.2)]),t,[(0,.3969,2665.79),(0,-.3877,748.93)],lambda u,w:int(w>-2443.1),['#a79f92','#d3cabb'])
    f=T['541'].get('f',[])+T['1938'].get('f',[]);T['541'].update(b,ch=T['541']['ch'],f=[x for x in f if x!='1938']+['1938']);T.pop('1938')
# --- rue Saint-Jean, secteur E : à coller dans ajouts.py ; dans valberg(), avant « return R » : rue_e(R) ; N1 à N4 : quatre numéros neufs, contigus
def rue_e(R):
    # 2136 : la maison seule (le relevé la confondait avec sa plate-forme) ; faîtage nord-sud, grand avant-toit au sud
    g=lambda x,z:(x+1654.8)*.9197+(z+1823.3)*.3926;f=(-1654.8,-1823.3)
    R['2136']=maison([(-1653.5,-1842.9),(-1641.8,-1837.9),(-1648.45,-1821.35),(-1660.15,-1826.35)],[0]*4,.40338,[(*f,.61*.9197,.61*.3926,1737.1),(*f,-.584*.9197,-.584*.3926,1737.1)],lambda x,z:int(g(x,z)>0),['#a39d94','#8d8880'],[[-1652.66,-1827.49,1.5,1738.21]])
    N={'2703':terrasse([(-1657.2,-1834.3),(-1660,-1834.75),(-1664.55,-1824),(-1664.05,-1823.5),(-1648.35,-1817),(-1645.5,-1823)],1725.85,'#4a5038'), # herbe au-dessus du mur de gros blocs
     '2704':terrasse([(-1646.35,-1814.95),(-1641.75,-1813.05),(-1643.6,-1817.4),(-1648.15,-1816.8)],1725.35,'#8f887c'), # terrasse au store
     '2705':terrasse([(-1684.4,-1838.65),(-1671.1,-1829.25),(-1666.7,-1834.2),(-1669.2,-1837),(-1680.8,-1842.4)],1725.05,'#4a5038'), # garage blanc sous la pelouse du 1959
     '2706':terrasse([(-1513.9,-1795.2),(-1506.75,-1794.6),(-1507.3,-1802.2),(-1514.3,-1802.8)],1728.35,'#a39d92')} # garages du 673
    for k,b in N.items():R[k]=dict(b,x='')
    # 1689 : chalet bâti après le laser (il n'en a vu que la dalle) ; contour et faîtage sur la photo aérienne, HAUTEURS SUPPOSÉES
    R['1689']=toit([(-1561.8,-1828),(-1549,-1828),(-1549,-1816),(-1561.8,-1816)],0,[(.42,0,1747.2+.42*1555.5),(-.42,0,1747.2-.42*1555.5)],lambda u,w:int(u>-1555.5),['#77777a','#b5b0a6'])
# Rue Saint-Jean, secteur F : à coller dans w/ajouts.py ; saint_jean_f(T) à appeler dans corrige2 (z=='valberg'), **saint_jean_f_neufs() à ajouter au dictionnaire rendu par valberg()
def saint_jean_f(T):
    # 717 : le relevé prenait la terrasse du coin nord pour un pan de toit ; 716 : corps au rectangle, façade reculée de 1,6 m, garage à part (N1)
    if '717' in T:garde_pans(T['717'],[(-1828.85,-2038.87),(-1820.62,-2044.09),(-1813.46,-2032.81),(-1821.71,-2027.58)])
    if '716' in T:
        b=T['716'];t=b['T'];P=t[8][:2];L=lambda u,w:int(P[0][1]*(w-t[2])+P[0][2]>P[1][1]*(w-t[2])+P[1][2]) # deux pans : le plus bas l'emporte
        n=toit([(-1794.08,-2079.45),(-1788.76,-2083.86),(-1781.09,-2074.61),(-1786.41,-2070.21)],t[0],[(a,e,k-a*t[1]-e*t[2]) for a,e,k in P],L,'#a5a196');n.pop('ch');b.update(n)
    # 671 et 769 : une seule villa sous un seul toit à une pente
    if '671' in T:garde_pans(T['671'],[(-1839.74,-2139.55),(-1832.39,-2144.18),(-1833.06,-2145.51),(-1830.96,-2146.57),(-1832.57,-2149.76),(-1827.6,-2152.27),(-1820.57,-2138.31),(-1834.76,-2131.17)]);T['671']['f']=T['671'].get('f',[])+['769'];T.pop('769',None)
def saint_jean_f_neufs():# N1 : garage de pierre devant le 716, dalle à 1713,95
    return{'2702':dict(terrasse([(-1792.66,-2069.69),(-1789.93,-2071.95),(-1787.64,-2069.19),(-1790.37,-2066.93)],1713.8,'#97928a'),x='')}
def dome_737(R):# Maison Valbergane (737), rénovée avec le Dôme : faîtes au laser, égouts d'après les photos de 2026
    t=.36756;U0,W0=-2196.919,-931.364;F=[(-.36,1685.53),(8.07,1688.45),(15.66,1688.45),(23.18,1688.45)] # faîtes : w, altitude ; pans à 45°, vers le nord puis vers le sud
    P7=[p for w,y in F for p in((0,1,y-(w+W0)),(0,-1,y+(w+W0)))]
    def ch7(u,w):
        w-=W0;i=max(range(4),key=lambda i:F[i][1]-abs(w-F[i][0]));return 2*i+int(w>F[i][0])
    R['737']=toit(uw(t,[(U0+1.5,W0-4.5),(U0+18,W0-4.5),(U0+18,W0+32),(U0+1.5,W0+32)]),t,P7,ch7,['#8f8b85']*7+['#7e868a'],0,.25)
# Secteur B, rue Saint-Jean : à coller dans ajouts.py ; appeler saint_jean_b(T) dans corrige() quand z=='valberg',
# et ajouter **saint_jean_b_neufs() au dictionnaire rendu par valberg() (remplacer '2707' par le prochain numéro libre).
def saint_jean_b(T):
    bas=lambda R:lambda x,z:min(range(len(R)),key=lambda i:R[i][4]+R[i][2]*(x-R[i][0])+R[i][3]*(z-R[i][1]))
    # 1042 : corps principal en rectangle entier (le contour du plan était entamé au nord), pentes et faîte au laser
    P=_p1042;w=_w1042;f=P(5.4,7.1);R=[(*f,.47*w[0],.47*w[1],1727.35),(*f,-.44*w[0],-.44*w[1],1727.35)];T['1042'].update(maison([P(.62,.62),P(10.2,.62),P(10.2,13.2),P(.62,13.2)],[.62]*4,-.579,R,bas(R),['#a39e97']*2,T['1042']['ch']))
    # 729 : corps central, 60 cm plus large à l'ouest ; faîte et pentes au laser
    f0=list(T['729']['f']);f=(-1584,-1683.5);R=[(*f,0,.5,1695.2),(*f,0,-.62,1695.2)];T['729'].update(maison([(-1586.15,-1688.0),(-1581.7,-1688.0),(-1581.7,-1679.6),(-1586.15,-1679.6)],[.3,.1,.5,0],0.,R,bas(R),['#cbcabd']*2,[]))
    T['729']['f']=f0+['691','1048'] # fondus : sinon ils reviendraient du plan IGN
    for k in('691','1048'):T.pop(k,None) # balcons du 729 et auvent du 1646, pris pour des maisons : dessinés par va_b.js
    recoupe(T['1670'],[(-1625.3,-1621.9),(-1613.4,-1619),(-1616.7,-1605.5),(-1619.4,-1604.2),(-1622.2,-1604.3),(-1625.4,-1605.7),(-1628.6,-1608.5)],[0]*7) # bout sud arrondi, vu sur la photo aérienne
    a=np.array(T['538']['r']).reshape(-1,2);b=np.array(T['1935']['r']).reshape(-1,2);recoupe(T['1935'],[a[1],b[1],b[2],a[2]],[0]*4) # 538 et 1935 : une seule maison, les deux moitiés se touchent au faîte (70 cm d'écart avant)
_w1042=(-math.sin(-.579),math.cos(-.579))
def _p1042(u,w):c,s=math.cos(-.579),math.sin(-.579);u-=264.71;w-=2203.56;return(u*c-w*s,u*s+w*c)
def saint_jean_b_neufs():# N1 : porche d'entrée à pignon du 1042, au nord-est
    P=_p1042;w=_w1042;f=P(12,4.3);R=[(*f,.45*w[0],.45*w[1],1723.2),(*f,-.45*w[0],-.45*w[1],1723.2)]
    return{'2707':dict(maison([P(10.2,1.3),P(12.7,1.3),P(12.7,7.3),P(10.2,7.3)],[.5,.5,.5,0],-.579,R,lambda x,z:min((0,1),key=lambda i:R[i][4]+R[i][2]*(x-R[i][0])+R[i][3]*(z-R[i][1])),['#a39e97']*2,[]),x='')}
# Route de Péone et rue Jean Mineur (secteur J) : jean_mineur(T) à appeler dans corrige() pour z=='valberg' ; **jean_mineur_neufs() à ajouter au dictionnaire rendu par valberg()
def rep_j(x,z,t):e,o=np.array([math.cos(t),math.sin(t)]),np.array([-math.sin(t),math.cos(t)]);A=np.array([x,z]);return(lambda u,k:tuple(A+e*u+o*k)),e,o # u vers l'est, k vers le sud
def jean_mineur(T):
    # 528 : corps principal seul (deux pans et pignon au sud) ; annexes de l'ouest et du nord-est à part (2708, 2709). Laser.
    if '528' in T:
        P,e,o=rep_j(-1719,-1504.3,.108);pk=lambda k,y,p:(*P(0,k),p*o[0],p*o[1],y);pu=lambda u,y,p:(*P(u,0),p*e[0],p*e[1],y);R=[pk(-7,1685.65,-.455),pk(-7,1685.65,.455),pu(9.2,1685.75,.93),pu(9.2,1685.75,-.93)]
        def ch(x,z):h=[y+a*(x-X)+b*(z-Z) for X,Z,a,b,y in R];m=min(h[:2]);g=min(h[2:]);k=(np.array([x,z])-P(0,0))@o;return h.index(g if k>-7 and g>m else m)
        T['528'].update(maison([P(17.7,-1.2),P(.95,-1.2),P(.95,-12.2),P(17.7,-12.2)],[1.5,2.5,1.1,1.25],.108,R,ch,['#c8c5b8']*4,[c for c in T['528']['ch'][:4]]))
    # 532 : trois couvertures ; la terrasse au-dessus des vitrines est à part (2710)
    if '532' in T:
        P,e,o=rep_j(-1692.9,-1495.3,.115);pk=lambda k,y,p:(*P(0,k),p*o[0],p*o[1],y);R=[pk(-2.6,1682.55,.238),pk(-14,1678.95,.21),(*P(10,0),-.26*e[0],-.26*e[1],1683.65)]
        def ch(x,z):d=np.array([x,z])-P(0,0);u,k=d@e,d@o;return 2 if u>9.35 and k>-16.5 else 0 if k>-13.4 else 1
        T['532'].update(maison([P(15.7,-4.1),P(.6,-4.1),P(.6,-19.7),P(9.8,-19.7),P(9.8,-15.9),P(15.7,-15.9)],[1.55,.6,.6,.5,.5,.6],.115,R,ch,['#c5c5c1','#b1ab9f','#c5c5c1'],[c for c in T['532']['ch'] if c[3]>1682.4]))
    # 699 : entrée du parking souterrain ; bloc plat seul, l'auvent de l'entrée et la tour ronde sont dessinés par va_j.js
    if '699' in T:
        P,e,o=rep_j(-1700.3,-1567.8,.154);T['699'].update(maison([P(16.6,-1.9),P(14.6,-1.9),P(14.6,.1),P(.1,.1),P(.1,-7.9),P(16.6,-7.9)],[0]*6,.154,[(*P(0,0),0,0,1678.15)],lambda x,z:0,['#a89f93'],[]));T['699']['pt']=[1]
def jean_mineur_neufs():
    P=rep_j(-1719,-1504.3,.108)[0];Q=rep_j(-1692.9,-1495.3,.115)[0]
    return{'2708':dict(terrasse([P(0,2),P(-8.3,2),P(-8.3,-6.5),P(-4.5,-6.5),P(-4.5,-17.4),P(5.8,-17.4),P(5.8,-12.3),P(1.05,-12.3),P(1.05,-1.3),P(0,-1.3)],1675.5,'#9f998e'),x=''), # annexe ouest de La Résidence
     '2709':dict(terrasse([P(18.1,-12.3),P(10,-12.3),P(10,-17.3),P(18.1,-17.3)],1675.65,'#9f998e'),x=''), # annexe nord-est, terrasse dessus
     '2710':dict(terrasse([Q(15.7,.15),Q(.3,.15),Q(.3,-4.2),Q(15.7,-4.2)],1675.8,'#a99e99'),x='')} # vitrines de la pharmacie et du Schuss, terrasse dessus
# Rue de l'Entasse, secteur L : à coller dans w/ajouts.py ; rue_entasse(T) à appeler dans corrige() pour z=='valberg'
def rue_entasse(T):
    # 2021, 1269, 1145 : le relevé prolongeait le toit sur l'auvent d'entrée, le porche ou le mur du jardin ; corps au rectangle, deux pans (auvents dessinés par va_l.js)
    for k,q in(('2021',[(-1233.38,-1646.09),(-1226.83,-1652.52),(-1219.79,-1645.35),(-1226.34,-1638.91)]),('1269',[(-1196.87,-1620.89),(-1189.92,-1627.84),(-1182.72,-1620.64),(-1189.65,-1613.65)]),('1145',[(-1154.0,-1574.2),(-1146.56,-1578.47),(-1141.69,-1569.99),(-1149.05,-1565.76)])):
        if k in T:
            b=T[k];b['T'][8]=b['T'][8][:2];b['pc']=b['pc'][:2];recoupe(b,q,[0]*4);b['pt']=b['pt'][:2]
# Route du Lagas, rue des Prés (secteur P) : à coller dans w/ajouts.py ; lagas_p(T) à appeler dans corrige2 (z=='valberg')
def pousse_p(b,dep):# avance des côtés du contour (numéro : mètres), pans de toit prolongés
    q=np.array(b['r'],float).reshape(-1,2);n=len(q);D=[(q[(i+1)%n]-q[i])/np.hypot(*(q[(i+1)%n]-q[i])) for i in range(n)];O=[np.array([d[1],-d[0]]) for d in D]
    garde_pans(b,[tuple(np.linalg.solve(np.array([O[i-1],O[i]]),[O[i-1]@q[i]+dep.get((i-1)%n,0),O[i]@q[i]+dep.get(i,0)])) for i in range(n)])
def lagas_p(T):# le laser a laissé un vide de 60 à 90 cm entre les deux moitiés d'un même bâtiment : 984 et 2181 (ferme), 1150 et 2169 (chalet rouge), 1160 et 946 (grange)
    for k,d in(('984',{3:.42}),('2181',{1:.42}),('1150',{0:.78,1:.78,2:.76,3:.9,4:.27}),('946',{2:.68})):
        if k in T:pousse_p(T[k],d)
    # 970 : terrasse de bois du 2174 (le laser y avait pris un arbre pour un toit)
    if '970' in T:T['970'].update(terrasse(np.array(T['970']['r']).reshape(-1,2),1681.15,'#8a7260'))
    # 1226 : petit chalet à deux pans très raides (le laser avait mêlé un sapin au toit) ; faîtage à 1680,6
    if '1226' in T:
        n=np.array([.671,.741]);d=np.array([.741,-.671]);c=np.array([-529.,-788.9])-n*0;e=c+d*float((np.array([-529.1,-787.7])-c)@d);P=lambda a,b:tuple(e+d*a+n*b);T['1226'].update(maison([P(-5.7,-3.35),P(5.7,-3.35),P(5.7,3.35),P(-5.7,3.35)],[0]*4,math.atan2(d[1],d[0]),[(*c,*(1.8*n),1680.6),(*c,*(-1.8*n),1680.6)],lambda x,z:int((np.array([x,z])-c)@n>0),['#4a4c4e']*2,[]))
# Avenue Saint-Bernard, secteur I : à coller dans w/ajouts.py ; saint_bernard_i(T) à appeler dans corrige2 (z=='valberg'), **saint_bernard_i_neufs() à ajouter au dictionnaire rendu par valberg()
def saint_bernard_i(T):
    I2=lambda a,u,b,v:(lambda s:(a[0]+u[0]*s,a[1]+u[1]*s))(float(np.linalg.solve(np.array([[u[0],-v[0]],[u[1],-v[1]]]),[b[0]-a[0],b[1]-a[1]])[0]))
    # 1068 : la dalle de parking côté rue n'est pas un toit de la maison (2711) ; mur nord droit d'un bout à l'autre ; pignon de l'entrée et quatre lucarnes sud, au laser et sur la photo aérienne
    if '1068' in T:
        b=T['1068'];o=b['T'];t,u0,w0,du,dw,nu,nw=o[:7];L=np.frombuffer(base64.b64decode(o[7]),'u1').reshape(nw,nu);q=np.array(b['r']).reshape(-1,2);a=q[0];d=(q[1]-q[0])/np.hypot(*(q[1]-q[0]))
        E=I2(a,d,q[7],q[8]-q[7]);N=np.vstack([a,E,q[8:]]);P=[(p,e,k-p*u0-e*w0) for p,e,k in o[8]];c,s=math.cos(t),math.sin(t);ua=a[0]*c+a[1]*s;G=[(ua+x,z,m,n) for x,z,m,n in((21.3,1693.5,.68,0),(4.3,1693.6,1.5,2),(13.9,1693.6,1.5,2),(29.8,1693.6,1.5,2),(39.,1693.6,1.5,2))]
        for x,z,m,n in G:P+=[(m,0,z-m*x),(-m,0,z+m*x)]
        def ch(u,w):
            l=int(L[max(0,min(nw-1,int((w-w0)/dw))),max(0,min(nu-1,int((u-u0)/du)))]);h=lambda i:P[i][0]*u+P[i][1]*w+P[i][2]
            if l==1:return 1
            for i,(x,z,m,n) in enumerate(G):
                j=3+2*i+int(u>x)
                if n==l and h(j)>h(l) and abs(u-x)<3.5:l=j
            return l
        n=toit([tuple(p) for p in N],t,P,ch,['#a9a49b','#8f8c86','#a9a49b']+['#a9a49b']*10);n.pop('ch');f=b.get('f',[]);b.update(n);b['pt']=[0,1]+[0]*11;b['f']=f
    # 2058 : toit rectangle, l'avant est un abri ouvert (mur en retrait de 5,2 m, voir r=)
    if '2058' in T:
        q=np.array(T['2058']['r']).reshape(-1,2);garde_pans(T['2058'],[I2(q[2],q[3]-q[2],q[5],q[0]-q[5]),tuple(q[3]),tuple(q[4]),tuple(q[5])])
def saint_bernard_i_neufs():
    D,V=(.829,.559),(.559,-.829);F=(-1295.2,-1366.1);p=lambda s,m:(F[0]+D[0]*s+V[0]*m,F[1]+D[1]*s+V[1]*m);A,B=p(7.9,0),p(-5.25,0);t=math.atan2(D[1],D[0])
    G=lambda c,k,h:[(*c,k*D[0],k*D[1],h),(*c,-k*D[0],-k*D[1],h)];s=lambda x,z:(x-F[0])*D[0]+(z-F[1])*D[1]
    def ch(x,z):
        u=s(x,z);v=(x-F[0])*V[0]+(z-F[1])*V[1];return int(u>-5.25) if u<0 and (v>6.6 or u<-.6) else 2+int(u>7.9)
    return{
     '2711':dict(terrasse([(-1161.2,-1301.55),(-1160.16,-1306.07),(-1146.4,-1302.87),(-1145.38,-1307.28),(-1137.43,-1305.43),(-1138.51,-1300.79),(-1134.51,-1299.86),(-1133.7,-1295.3)],1688.02,'#6f6b69'),x=''), # dalle de parking du 1068
     '2712':dict(terrasse([(-1279.2,-1353.6),(-1273.3,-1350.7),(-1271.5,-1354.5),(-1277.5,-1357.5)],1686.2,'#a39d92'),x=''), # garage crépi du 1022
     # immeuble neuf à droite de la chapelle, en chantier en juillet 2026, absent du plan et du laser : place et hauteurs recoupées sur deux photos (à 1,5 m près), arrière supposé
     '2713':dict(maison([p(-10.5,16.5),p(15.8,16.5),p(15.8,1.7),p(0,1.7),p(0,6.9),p(-10.5,6.9)][::1],[.5,.7,1.5,.5,1.4,.7],t,G(B,.5,1700.2)+G(A,.4,1698.8),ch,['#8b8d90']*4,[]),x=''),
     '2714':dict(terrasse([p(0,0),p(15.8,0),p(15.8,1.7),p(0,1.7)],1688.45,'#b5b1a8'),x='')}
# Route de l'Adrech, secteur N : à coller dans w/ajouts.py ; adrech_n(T) à appeler dans corrige2 (z=='valberg'),
# **adrech_n_neufs() à ajouter au dictionnaire rendu par valberg() ; 2715, 2716 : deux numéros neufs, contigus.
def adrech_n(T):
    # 992 : la rangée de garages finit 2,5 m plus loin au sud-est et commence après l'escalier (photo de la route Saint-Jean)
    b=T['992'];recoupe(b,[(-727.23,-771.02),(-722.03,-774.29),(-715.08,-763.27),(-720.28,-760.0)],[0]*4);b['pc']=['#6d6a48']
def adrech_n_neufs():
    # 2715 : chalet neuf, absent du laser et de la photo aérienne ; place par recoupement de trois photos (à 1 m près environ), hauteurs approchées
    e=(-.712,-.703);w=(-.712,.703) # e : le long du pignon, vers le nord-ouest ; w : vers le sud-ouest
    E=(-568.9,-830.1);A=lambda s,t:(E[0]+e[0]*s+w[0]*t,E[1]+e[1]*s+w[1]*t)
    F=(*A(4.7,0),);p=.46;R=[(*F,-p*e[0],-p*e[1],1673.1),(*F,p*e[0],p*e[1],1673.1)]
    c=toit([A(0,0),A(11.9,0),A(11.9,10.6),A(0,10.6)],0.,[(0,0,0)],lambda x,z:0,'#8d8a86') # sens des sommets
    t=math.atan2(e[1],e[0]);k=lambda r:(lambda a,b:(a*math.cos(t)+b*math.sin(t),-a*math.sin(t)+b*math.cos(t),r[4]-a*r[0]-b*r[1]))(r[2],r[3])
    N=toit([A(0,0),A(11.9,0),A(11.9,10.6),A(0,10.6)],t,[k(R[0]),k(R[1])],lambda u,v:int((u*math.cos(t)-v*math.sin(t)-F[0])*e[0]+(u*math.sin(t)+v*math.cos(t)-F[1])*e[1]<0),'#8d8a86')
    N['ch']=[[*[round(v,2) for v in A(3.5,8.4)],.8,1674.2]]
    # 2716 : cour remblayée entre la route et le chalet
    return{'2715':dict(N,x=''),'2716':dict(terrasse([(-569.6,-830.2),(-565.3,-826.0),(-560.3,-822.6),(-559.7,-831.5),(-562.6,-838.8),(-568.5,-845.5),(-577.9,-839.0)],1666.75,'#8b8781'),x='')}
# Route de Combarionne (secteur O) : combarionne(T) à appeler dans corrige() pour z=='valberg'
def combarionne(T):# rangée du pré, au laser. 2185 : l'appentis de planches (toit à 1636) était pris pour le bord du grand toit, mur du pré reculé de 1,4 m (l'appentis est dessiné par va_o.js) ; 2185 et 2184 allongés d'un mètre jusqu'au 1215 : les toits se touchent
    for k,P in(('2185',((0,-.95),(6.6,-.95),(6.6,13.6),(0,13.6))),('2184',((0,0),(7.8,0),(7.8,9.4),(0,9.4)))):
        if k in T:b=T[k];o=b['T'];garde_pans(b,uw(o[0],[(o[1]+u,o[2]+w) for u,w in P]))
# secteur Q : à appeler à la fin de corrige2 (ou de corrige) quand z=='valberg'
def rouya_p(T):
    # le porche de la caserne était un bâtiment à murs pleins : il est dessiné avec le 1223
    if '991' in T:T.pop('991');T['1223'].setdefault('f',[]).append('991')
    # 1148 : tôle blanche au nord, vieilles planches au sud
    T['1148']['pc']=['#d9dbda','#6d665c','#6d665c']
# Rue Georges Barbier, secteur K : à coller dans ajouts.py ; appeler barbier_k(T) dans corrige() quand z=='valberg'. Aucun numéro neuf.
def barbier_k(T):
    def refait(k,P,deux=None):# P : coins (u,w) comptés depuis l'origine de la grille du laser ; deux : garder seulement ces pans, le plus bas l'emporte
        if k not in T:return
        b=T[k];t,u0,w0=b['T'][:3];q=uw(t,[(u0+u,w0+w) for u,w in P])
        if not deux:garde_pans(b,q);return
        L=[b['T'][8][i] for i in deux];R=[(a,e,c-a*u0-e*w0) for a,e,c in L];n=toit(q,t,R,lambda u,w:min(range(len(R)),key=lambda i:R[i][0]*u+R[i][1]*w+R[i][2]),b['pc'][0]);n.pop('ch');n['f']=b.get('f',[]);b.update(n)
    refait('2130',[(0,0),(16.9,0),(16.9,5.3),(14.5,5.3),(14.5,8.4),(0,8.4)],(0,1)) # la terrasse sur garages était prise pour un pan de toit : dessinée par va_k.js
    refait('578',[(0,0),(15.3,0),(15.3,11.5),(0,11.5)],(0,1)) # balcon au sud-ouest pris pour un pan
    refait('1637',[(3.75,0),(19.8,0),(19.8,11.4),(3.75,11.4)],(0,1)) # garage et terrasse à l'ouest : dessinés
    refait('720',[(0,0),(11.6,0),(11.6,9.5),(0,9.5)],(0,1)) # terrasse au sud : dessinée
    b=T.get('719')
    if b:# porche du nord : pignon bas à part, dessiné
        r=np.array(b['r']).reshape(-1,2);refait_=[tuple(r[i]) for i in(0,5,6,7)];t,u0,w0=b['T'][:3];c,s=math.cos(t),math.sin(t);refait('719',[(x*c+z*s-u0,-x*s+z*c-w0) for x,z in refait_],(0,1))
    b=T.get('1961')
    if b:# remise du nord-est : à part, dessinée
        r=np.array(b['r']).reshape(-1,2);t,u0,w0=b['T'][:3];c,s=math.cos(t),math.sin(t);refait('1961',[(x*c+z*s-u0,-x*s+z*c-w0) for x,z in(r[0],r[1],r[6],r[7])],(0,1))
    if '2131' in T:refait('2131',[(0,0),(14.9,0),(14.9,9.4),(0,9.4)],(0,1))
    # 1954 : le toit file d'un bout à l'autre au-dessus des paliers ; 566 : la tour ne fait que 3,1 m de large, le reste du contour est le portique et la passerelle (dessinés)
    if '1954' in T:garde_pans(T['1954'],[(-1842.2,-1853.1),(-1815.6,-1837.0),(-1821.7,-1826.7),(-1848.4,-1842.7)])
    if '566' in T:
        A,d,o=(-1824.3,-1845.9),(-.859,-.512),(.515,-.857);p=lambda u,k:(A[0]+d[0]*u+o[0]*k,A[1]+d[1]*u+o[1]*k);garde_pans(T['566'],[p(3.76,0),p(.62,0),p(.62,-3.75),p(3.76,-3.75)])
# Place Charles Ginésy, secteur H : à coller dans w/ajouts.py ; place_ginesy(T) à appeler dans corrige2 (z=='valberg'), **place_ginesy_neufs() à ajouter au dictionnaire rendu par valberg()
_pg=lambda o,a:(lambda c,s:lambda u,b:(o[0]+c*u-s*b,o[1]+s*u+c*b))(math.cos(a),math.sin(a))
_pgs=lambda u,k:(-1526-.725*u+.689*k,-1577.3-.689*u-.725*k) # « Cœur de station » : u depuis le bout sud-est le long de la route, k vers la route
def place_ginesy(T):
    # immeuble de bardage brun : 2017, 2016 et 692 se chevauchaient ; un seul bâtiment, toits au laser
    if '2017' in T:
        P=_pg((-1568,-1517.6),.1274);inv=lambda x,z:((x+1568)*.9919+(z+1517.6)*.1271,-(x+1568)*.1271+(z+1517.6)*.9919);e,s=(.9919,.1271),(-.1271,.9919)
        G=lambda u,b,pu,pb,h:(*P(u,b),pu*e[0]+pb*s[0],pu*e[1]+pb*s[1],h)
        R=[G(0,8,-.15,0,1688.5),G(14,.6,0,-.1,1688.5),G(24,1.2,0,-.12,1687.1),G(15,14,0,0,1686.85)]
        def ch(x,z):
            u,b=inv(x,z)
            return 0 if u<8 else 2 if u>21.5 else 1 if b<9 else 3
        T['2017'].update(maison([P(0,0),P(0,23.6),P(14.5,23.6),P(14.5,17),P(22.5,17),P(22.5,11.5),P(27.2,11.5),P(27.2,1.2),P(21.5,1.2),P(21.5,.6),P(8,.6),P(8,0)][::-1],[0]*12,.1274,R,ch,['#b9ab9a']*4,[]))
        f=T['2017'].setdefault('f',[])
        for k in('2016','692'):
            f+=T.get(k,{}).get('f',[])+[k];T.pop(k,None)
    # 688 : bloc nord-est en retrait, bloc central en avant, toit à une seule pente
    if '688' in T:garde_pans(T['688'],[(-1575.3,-1451.6),(-1567.2,-1450.7),(-1567,-1452.9),(-1550.1,-1451.1),(-1550.4,-1448.6),(-1542.9,-1447.8),(-1544.8,-1435.3),(-1576.7,-1438.9)])
    # 1650 : la moitié nord est une aile basse (2723), le corps à deux pans s'arrête à z -1486
    if '1650' in T:garde_pans(T['1650'],[(-1549.5,-1486.8),(-1535.8,-1485.4),(-1536.9,-1474.7),(-1550.6,-1476.1)])
def place_ginesy_neufs():
    p=_pgs;t=math.atan2(.689,.725);d=(-.725,-.689);n=(.689,-.725)
    G=lambda u,k,pu,pk,h:(*p(u,k),pu*d[0]+pk*n[0],pu*d[1]+pk*n[1],h);U=lambda x,z:((x+1526)*-.725+(z+1577.3)*-.689,(x+1526)*.689+(z+1577.3)*-.725)
    def bloc(u0,u1,k0,k1,R,ch,col):return dict(maison([p(u0,k1),p(u1,k1),p(u1,k0),p(u0,k0)][::-1],[0]*4,t,R,ch,col,[]),x='')
    Z='#8e9192'
    return{
     '2717':bloc(-.62,10.02,-12,.62,[G(0,.8,.075,0,1680.35),G(4,-3,0,.06,1683.3)],lambda x,z:int(U(x,z)[1]<-2.8 and U(x,z)[0]>1.5),['#7f8385']*2), # « Cœur de station », bloc bas de bois
     '2718':bloc(8.78,30.12,-13,2.35,[G(20,2.3,0,.07,1685.75)],lambda x,z:0,[Z]), # aile à deux étages de balcons
     '2719':bloc(28.88,44.62,-13,.62,[G(34,0,0,.07,1685.5),G(40,0,0,0,1682.1)],lambda x,z:int(U(x,z)[0]>34.4 and U(x,z)[1]>-4.6),[Z,'#8f8a82']), # tour de bois et terrasse sur mur de pierre
     '2720':bloc(43.38,73.12,-13,2.35,[G(50,2.3,0,.08,1685.3)],lambda x,z:0,[Z]), # aile à un étage de balcons
     '2721':bloc(71.88,83.8,-14,1.8,[G(83.8,1.8,.09,.1,1687.4)],lambda x,z:0,[Z]), # corps du supermarché
     '2722':dict(terrasse([p(80.4,.12),p(84.12,.12),p(84.12,-14),p(80.4,-14)],1681.35,'#8f8a82'),x=''), # son avancée de pierre, terrasse au-dessus
     '2723':dict(toit([(-1548.9,-1492.4),(-1535.2,-1491),(-1535.8,-1485.4),(-1549.5,-1486.8)],.1018,[(0,.355,2147.18)],lambda u,w:0,'#a59a8a'),x=''), # aile basse du 1650
     '2724':dict(terrasse([(-1578.5,-1452),(-1576,-1451.7),(-1576.6,-1443.3),(-1579.1,-1443.6)],1677,'#9a968e'),x='')} # appentis du 688
# Avenue Tanguy de Poulpiquet, secteur M : à coller dans w/ajouts.py ; av_chapelle(T) à appeler dans corrige() pour z=='valberg'
def av_chapelle(T):
    # 1091 et 1228 : le relevé prolongeait le toit sur le grand balcon ou la terrasse (laser : l'égout est en retrait) ; 2581 : corps au rectangle
    for k,deb,n in(('1091',[0,0,-2.2,0],2),('1228',[0,0,-1.4,0],9),('2581',[0]*4,9),('2566',[0,.42,0,0],9),('1167',[0,0,0,.42],9)): # 2566 et 1167 : même chalet, les deux moitiés se touchent sous le faîte
        if k in T:
            b=T[k];q=np.array(b['r'] if 'r' in b else b['q'],float).reshape(-1,2)
            if k=='2581':
                X=lambda a,b_,c,d:(lambda M,v:a+(b_-a)*np.linalg.solve(M,v)[0])(np.array([b_-a,c-d]).T,c-a)
                q=np.array([q[0],q[1],q[2],X(q[2],q[3],q[5],q[0])])
            P=b['T'][8]
            if len(P)>n:b['T'][8]=P[:n];b['pc']=b['pc'][:n]
            recoupe(b,q,deb)
            if len(b.get('pt') or[])>n:b['pt']=b['pt'][:n]
    if '973' in T:T.pop('973');T['2576'].setdefault('f',[]).append('973') # abri à voitures ouvert, dessiné par va_m.js
# Valberg est, secteur T : à coller dans ajouts.py ; appeler est_t(T) dans corrige2() quand z=='valberg' ; ajouter **est_t_neufs() au dictionnaire rendu par valberg(). 2725 : numéro neuf
def rep_t(x,z,dx,dz):# u le long de la façade, v vers la rue
    l=math.hypot(dx,dz);a,e,o=np.array([x,z]),np.array([dx,dz])/l,np.array([-dz,dx])/l;return lambda u,v:tuple(a+e*u+o*v)
def est_t(T):
    # 1025 et 2007 : un seul immeuble de 73 m, toit en dents de scie, deux cours ouvertes sur le parking ; tout au laser. Le mur est au fond des loges, le reste est dessiné par va_t.js
    if '1025' in T:
        p=rep_t(-1355.48,-1351.21,.756,.655);t=math.atan2(.655,.756);O=uw(-t,[(-1355.48,-1351.21)])[0]
        q=[p(*c) for c in[(.3,-17.6),(73.3,-17.6),(73.3,-2.3),(64.4,-2.3),(64.4,-4.5),(59.4,-4.5),(59.4,-2.3),(24.2,-2.3),(24.2,-4.5),(20.7,-4.5),(20.7,-2.3),(12.4,-2.3),(12.4,-4.5),(9.7,-4.5),(9.7,-2.3),(.3,-2.3)]]
        s=.272;loc=[(0,.19,82.4+.19*17),(0,-.165,84.12-.165*13.4)]+[(g*s,0,h-g*s*c) for g,c,h in[(1,9.6,84.25),(-1,12.4,84.25),(1,31.2,84.2),(-1,31.2,84.2),(1,43.4,84.2),(-1,43.4,84.2),(1,59,84.2),(-1,64.5,84.2)]]+[(0,0,81.4),(0,0,81.85)]
        P=[(a,b,1600+c-a*O[0]-b*O[1]) for a,b,c in loc]
        def ch(U,W):
            u,v=U-O[0],W-O[1]
            if v<-14.2:return 0
            g=2 if u<9.7 else 3 if u<20 else 4 if u<31.2 else 5 if u<37.4 else 6 if u<43.4 else 7 if u<50.8 else 8 if u<59.4 else 9
            if v<-9.6:
                r=max((g,1),key=lambda i:loc[i][0]*u+loc[i][1]*v+loc[i][2]);return r
            if 9.7<u<12.4 or 59.4<u<64.4:return 11
            if u<2.4 or 19.6<u<24.2 or 49.5<u<52.4 or u>71.4:return 10
            return g
        n=toit(q,t,P,ch,'#6f6863');n['pt']=[0]*10+[1]*2;n['pc']=['#6f6863']*10+['#a39d92']*2
        C=[(6.3,-15.2,85.2),(18.4,-15.2,85.2),(31,-15,85),(43.6,-15,85.2),(55.6,-15.2,85.1),(67.7,-16.2,85.2),(12.8,-11.9,85),(25,-12.2,85.1),(37.3,-12.3,84.9),(49.7,-12.1,85.1),(62,-12.1,85.1),(31.6,-9,85),(43.3,-9,85.5)]
        n['ch']=[[*[round(float(v),2) for v in p(u,v)],1.05,1600+h] for u,v,h in C];n['f']=T['1025'].get('f',[])+['2007'];T.pop('2007',None);T['1025'].update(n)
    # 1067 : le bord du toit est au-dessus des balcons, pas devant eux
    if '1067' in T:
        r=np.array(T['1067']['r']).reshape(-1,2);o=np.array([-.561,.828]);r[8]-=o*1.4;r[9]-=o*1.4;garde_pans(T['1067'],[tuple(c) for c in r])
    # 1154 : la passerelle rouge et le porche de pierre étaient pris pour un morceau de la maison (dessinés par va_t.js)
    if '1154' in T:
        p=rep_t(-1106.4,-1298.1,.7105,.7037);garde_pans(T['1154'],[p(*c) for c in[(0,0),(15.3,0),(15.3,2.2),(20.5,2.2),(20.5,.7),(32.2,.7),(32.2,15.3),(0,15.1)]])
# Complexe sportif, secteur W : à coller dans w/ajouts.py ; sports_w(T) à appeler dans corrige2 (z=='valberg'), R.update(sports_w_neufs()) à la fin de valberg()
def _sens_w(m,*a):
    try:return maison(m,*a)
    except AssertionError:return maison(m[::-1],*a)
def sports_w(T):
    # 1279, Espace Mounier : le grand mur nord est un pan de tôle penché (dessiné par va_w.js), le mur droit recule donc de 2,5 m ; l'édicule 1044 est le bout de l'annexe est
    if '1279' in T:
        garde_pans(T['1279'],[(-1274.17,-1126.85),(-1240.59,-1140.86),(-1237.2,-1132.75),(-1230.8,-1135.42),(-1225.06,-1121.67),(-1231.47,-1118.99),(-1230.28,-1116.16),(-1234.4,-1114.44),(-1233.78,-1112.98),(-1236.04,-1112.04),(-1236.74,-1113.69),(-1252.63,-1107.06),(-1255.11,-1112.99),(-1266.42,-1108.27)])
        T['1279'].setdefault('f',[]).extend(T.get('1044',{}).get('f',[])+['1044']);T.pop('1044',None)
    # 2469, piscine : seulement la grande verrière ; coque pleine sous les panneaux dessinés, en cordes de l'arc relevé au laser. Le rond (W1), le passage (W2) et l'annexe blanche (W3) sont à part
    if '2469' in T:
        P=lambda a,b:(-1242.46+.9769*a+.2138*b,-1074.9-.2138*a+.9769*b);H=[(0,56),(3,55.7),(6,54.6),(8,53.5),(9,52.6),(9.9,49.8)];R=[]
        for (d0,h0),(d1,h1) in zip(H,H[1:]):
            for s in(1,-1):
                g=(h1-h0)/(d1-d0);x,z=P(10.25+s*d0,0);R.append((x,z,g*s*.9769,-g*s*.2138,1599.65+h0))
        q=[P(.3,.35),P(20.2,.35),P(20.2,35.3),P(.3,35.3)]
        T['2469'].update(_sens_w(q,[0]*4,-.21552,R,lambda x,z:min(range(10),key=lambda i:R[i][4]+R[i][2]*(x-R[i][0])+R[i][3]*(z-R[i][1])),['#8f9a9e']*10,[]))
def sports_w_neufs():
    rd=[(-1203+10.8*math.cos(math.pi*(2*i+1)/16),-1067.7+10.8*math.sin(math.pi*(2*i+1)/16)) for i in range(16)]
    def plat(q,h,c):return dict(toit(q,0,[(0,0,h)],lambda u,w:0,c,1),x='')
    return{'2725':plat(rd,1652.62,'#9b968b'), # bâtiment rond, sous son auvent de béton
     '2726':plat([(-1221.8,-1073.8),(-1213,-1075.7),(-1210.6,-1065),(-1219.5,-1063.1)],1652.6,'#8d8980'), # passage entre le rond et le bassin
     '2727':plat([(-1250.6,-1057.8),(-1241.4,-1059.9),(-1237.4,-1040.7),(-1246.6,-1038.7)],1652.95,'#dedbd3')} # annexe blanche, bâtie après le laser : hauteur supposée
# Secteur U : à coller dans w/ajouts.py ; appeler grands_u(T) dans corrige() quand z=='valberg'
def grands_u(T):
    # 1305 : résidence en arc ; contour de toit lissé au laser (les décrochements du plan de l'IGN n'existent pas), mêmes pans
    if '1305' in T:garde_pans(T['1305'],[(-1188.0,-1436.2),(-1176.0,-1429.4),(-1168.0,-1427.2),(-1151.0,-1425.6),(-1144.0,-1430.6),(-1137.0,-1430.6),(-1128.2,-1438.9),(-1123.0,-1449.2),(-1112.0,-1444.3),(-1114.6,-1436.2),(-1118.4,-1429.4),(-1126.5,-1421.0),(-1139.0,-1414.9),(-1151.4,-1412.5),(-1165.0,-1412.3),(-1178.3,-1415.2),(-1193.4,-1424.0)])
    # 1153 « Le Gypaète » : deux corps francs (laser et photos), sans les redents du plan ; l'appentis bas à l'ouest n'est pas gardé
    if '1153' in T:
        t=T['1153']['T'];L=np.frombuffer(base64.b64decode(t[7]),'u1').reshape(t[6],t[5]).copy()
        for j in range(t[6]):
            h=[t[8][L[j,i]][0]*(i+.5)*t[3]+t[8][L[j,i]][1]*(j+.5)*t[4]+t[8][L[j,i]][2] for i in range(t[5])];ok=[i for i in range(t[5]) if h[i]>1706]
            if ok:L[j]=[L[j,i] if h[i]>1706 else L[j,min(ok,key=lambda k:abs(k-i))] for i in range(t[5])]
        t[7]=base64.b64encode(L.tobytes()).decode()
        garde_pans(T['1153'],[(-1086.3,-1408.6),(-1074.6,-1416.3),(-1065.2,-1401.7),(-1067.4,-1400.3),(-1064.4,-1382.6),(-1078.6,-1382.0),(-1080.6,-1392.0),(-1077.3,-1393.9)])
# ligne d’essai, à ne pas coller :
# Secteur R : tour (1056 + 743), barre (2022 + 740 + 741) et leur lien bas ; à coller dans ajouts.py ; appeler tour_r(T);residence_r(T) dans corrige() quand z=='valberg'.
# Aucun numéro neuf : le 743 devient le lien bas entre la tour et le 701 ; 740 et 741 rejoignent le 2022. (Retirer l'ancien bloc « 1056 » de place_ginesy.)
def tour_r(T):
    A,d,o=np.array([-1662.06,-1566.]),np.array([-.1211,.9926]),np.array([-.9926,-.1211]);P=lambda u,k:tuple(A+d*u+o*k);t=math.atan2(-d[0],d[1]);I=lambda x,z:((x-A[0])*d[0]+(z-A[1])*d[1],(x-A[0])*o[0]+(z-A[1])*o[1])
    U=lambda u,y,p:(*P(u,-6),p*d[0],p*d[1],1600+y);V=lambda k,y,p:(*P(-12,k),p*o[0],p*o[1],1600+y) # plans montant vers u (sud) ou vers k (ouest)
    def fait(k,Q,R,ch,col,abs_=(),chem=()):
        if k not in T:return
        q=[P(*a) for a in Q];f=T[k].get('f',[])
        b=maison(q[::-1],[0]*len(q),t,R,lambda x,z:ch(*I(x,z)),col,[list(c) for c in chem]);T[k].update(b);T[k]['f']=f
        for a in abs_:
            if a in T:T[k]['f']=T[k]['f']+T[a].get('f',[])+[a];T.pop(a)
    # tour : deux pentes opposées, faîte à l'est pour la moitié nord, à l'ouest pour la moitié sud
    fait('1056',[(-22.85,.95),(-1.65,.95),(-1.65,-20.1),(-22.85,-20.1)],[V(-10,104.11,-.287),V(-9.07,103.94,.274)],lambda u,k:int(u>-10.8),['#a3a7a9']*2,(),[(-1654,-1580,1.4,1705.4),(-1654,-1576.4,1.6,1704.6)])
    # barre : pans en accordéon, faîtes à u 15,4 (décrochement), 28 et 40,9, noues à 22 et 34,3
    R=[U(0,88.5,0),U(8.97,90.7,.27),U(18.4,90.34,-.254),U(25.1,90.32,.289),U(30.56,90.45,-.279),U(36.77,90.13,.284),U(45.2,90.15,-.27),U(52,88.1,0),U(4.2,89.41,-.27),U(51.2,88.53,.27)]
    def ch(u,k):
        if u<4.2 and k>-1:return 8
        if u>50.6 and k<-3:return 7
        if u>51.2:return 9
        for i,l in enumerate((.82,15.4,22,28,34.26,40.9)):
            if u<l:return i
        return 6
    fait('2022',[(-1.9,1.5),(10.65,1.5),(10.65,.3),(40.8,.3),(40.8,-.3),(53.2,-.3),(53.2,-16.95),(40.8,-16.95),(40.8,-16.25),(10,-16.25),(10,-15.1),(-1.9,-15.1)],R,ch,['#a3a7a9']*10,('740','741'),[(-1660,-1552.6,1.6,1693.4),(-1662,-1522,1.4,1692.6),(-1657,-1518,1,1690.7)])
    if '743' in T:
        f=T['743'].get('f',[]);T['743']=terrasse([P(-21.4,-20.2),P(-21.4,-22.6),P(-2,-22.6),P(-2,-20.2)],1684.7,'#8d8f8e');T['743']['f']=f
def residence_r(T): # 1942 : la croupe sud s'arrêtait 5 m trop loin (rotonde basse prise pour le grand pignon) ; aile basse à l'ouest
    if '1942' not in T:return
    P=lambda e,s:(-1771.5+.9917*e-.1286*s,-1495.3+.1286*e+.9917*s);I=lambda x,z:((x+1771.5)*.9917+(z+1495.3)*.1286,-(x+1771.5)*.1286+(z+1495.3)*.9917);O=P(0,0)
    A=lambda y,p:(*O,p*.9917,p*.1286,1600+y);B=lambda y,p:(*O,-p*.1286,p*.9917,1600+y) # pentes selon e (est), selon s (sud)
    R=[B(86.44,.542),B(92.715,-.513),A(95.439,-.451),A(84.066,.436),B(80.432,.503),B(86.987,-.561)]
    def ch(x,z):
        e,s=I(x,z)
        if e<5.35:return 4 if s<6.16 else 5
        if s<5.95:return 0
        c=min(95.439-.451*e,84.066+.436*e);return 1 if e>19.2 or 92.715-.513*s>c else 2 if e>12.82 else 3
    f=T['1942'].get('f',[]);T['1942'].update(maison([P(*q) for q in[(0,0),(47.5,0),(47.5,14.1),(19.2,14.1),(19.2,18.1),(6,18.1),(6,11.5),(0,11.5)]],[0]*8,.12913,R,ch,['#75797b']*6,[]));T['1942']['f']=f
# Place Charles Ginésy côté est et nord, secteur S : à coller dans w/ajouts.py ; place_est(T) à appeler dans corrige2 (z=='valberg'), **place_est_neufs() à ajouter au dictionnaire rendu par valberg()
def place_est(T):
    # 1662 : corps central de pierre en avant, deux bouts en retrait sous le même toit à deux pans (faîte en travers), débords inégaux ; mesuré au laser et sur deux photos
    if '1662' in T:
        A,d,o=(-1481.65,-1416.11),(-.7581,-.6521),(.6521,-.7581);p=lambda u,k:(A[0]+d[0]*u+o[0]*k,A[1]+d[1]*u+o[1]*k);ch=T['1662'].get('ch',[])
        m=[p(5.7,0),p(5.7,-2.8),p(-1.62,-2.8),p(-1.62,-10.34),p(57.37,-10.34),p(57.37,-2.5),p(38.3,-2.5),p(38.3,0)]
        G=lambda g:(*p(23.2,0),g*d[0],g*d[1],1689.8)
        T['1662'].update(maison(m,[1,1.2,.62,.95,.62,1.85,3.6,.62],.7104,[G(.354),G(-.345)],lambda x,z:int((x-A[0])*d[0]+(z-A[1])*d[1]>23.2),['#7f888b','#a3a8a8'],[]))
    # 730 : façade droite, un peu de biais, 2,4 m plus au sud que le plan ; garage et terrasse bas à part (2729)
    if '730' in T:
        b=T['730'];ch=b.get('ch',[]);R=[(-1535,-1536.6,.004,.138,1690.75)]
        b.update(maison([(-1551,-1539.6),(-1520.0,-1536.3),(-1520.4,-1549.5),(-1545,-1550.9),(-1557.9,-1545),(-1557.9,-1541.3)][::-1],[.4,.4,.4,.4,1.05,1.05],.105,R,lambda x,z:0,['#b9b3a6'],ch))
def place_est_neufs():
    return{
     '2728':dict(terrasse([(-1424.9,-1364.4),(-1416.9,-1357.5),(-1413.1,-1354.4),(-1410,-1349.4),(-1408.4,-1343.1),(-1408.75,-1336.9),(-1412.4,-1337.2),(-1410.95,-1346.55),(-1420.8,-1360.1),(-1428.95,-1354.2),(-1432.8,-1356.2),(-1429.9,-1361)],1675.5,'#b9b5ab'),x=''), # commerces sous la terrasse courbe du 742
     '2729':dict(terrasse([(-1520.2,-1558.4),(-1520.2,-1553.1),(-1526.2,-1552.9),(-1526.2,-1556.6)],1679.6,'#a5a096'),x='')} # garage bas au nord du 730
# À placer dans ajouts.py ; appeler centre_x(T) à la fin de corrige(), après residence_r(T)
def centre_x(T):
    # 743 : la liaison de la tour se prolonge au nord (travée vitrée vue sur e008fe3d, bord au laser) ; toit plat sans garde-corps
    if '743' in T:
        O,d=(-1662.06,-1566.),(-.1211,.9926);P=lambda u,k:(O[0]+d[0]*u-d[1]*k,O[1]+d[1]*u+d[0]*k)
        f=T['743'].get('f',[]);b=terrasse([P(-24.1,-20.2),P(-24.1,-23.5),P(-20.5,-23.5),P(-20.5,-22.6),P(-2,-22.6),P(-2,-20.2)],1684.95,'#8d8f8e');b.pop('te');b['f']=f;T['743']=b
    # 2126 : versant brun très raide au-dessus des balcons (photos 53f180f1, 4020825f), sur 1,4 m derrière le bord
    if '2126' in T:
        b=T['2126'];t=b['T'];c,s=math.cos(t[0]),math.sin(t[0]);q=np.array(b['r'],float).reshape(-1,2);L=np.frombuffer(base64.b64decode(t[7]),'u1').reshape(t[6],t[5]).copy();N=len(q);P=list(t[8])
        for i in(19,21,23,24,26,28,30):
            a,e=q[i],q[(i+1)%N];l=math.hypot(*(e-a));dx,dz=(e-a)/l;ix,iz=-dz,dx # vers l'intérieur
            g=2.45/1.4;gx,gz=ix*g,iz*g;A,B=gx*c+gz*s,-gx*s+gz*c;y=77.95+1600-gx*a[0]-gz*a[1]
            P.append([round(A,4),round(B,4),round(y+A*t[1]+B*t[2],3)]);k=len(P)-1
            for j in range(t[6]):
                for m in range(t[5]):
                    u,w=t[1]+(m+.5)*t[3],t[2]+(j+.5)*t[4];x,z=u*c-w*s-a[0],u*s+w*c-a[1];p=x*dx+z*dz;h=x*ix+z*iz
                    if -.3<p<l+.3 and -.4<h<1.4:L[j,m]=k
        n=len(P)-len(t[8]);t[8]=P;t[7]=base64.b64encode(L.tobytes()).decode();b['pc']=list(b['pc'])+['#4f342b']*n;b['pt']=list(b['pt'])+[0]*n
# Secteur Y : à coller dans w/ajouts.py ; appeler laisses_y(T) à la fin de la ligne « valberg » de corrige()
def laisses_y(T):
    # 1257, 1027 et 2008 : un seul immeuble de 34 m, deux toits à une pente vers l'arrière, décrochés de 1,1 m (laser)
    if '1257' in T:
        a,d=(-1311.63,-1637.5),(-.6335,.7737);p=rep_t(*a,*d);t=math.atan2(d[1],d[0]);c,s=math.cos(t),math.sin(t);o=(-d[1],d[0]);g=.2375
        P=[(g*(o[0]*c+o[1]*s),g*(-o[0]*s+o[1]*c),h-g*(o[0]*a[0]+o[1]*a[1])) for h in(1736.35,1735.25)];u0=a[0]*c+a[1]*s
        N=toit([p(25.3,-1.1),p(-8.7,-1.1),p(-8.7,-13.2),p(25.3,-13.2)],t,P,lambda u,w:int(u-u0>9.1),T['1257']['pc'][0])
        N['ch']=[h for k in('1257','1027','2008') if k in T for h in T[k].get('ch',[])];N['f']=list(T['1257']['f'])
        for k in('1027','2008'):
            if k in T:N['f']+=[k]+list(T.pop(k)['f'])
        T['1257'].update(N)
# Secteur V : à coller dans w/ajouts.py ; appeler grands_v(T) en fin de corrige() quand z=='valberg', et ajouter R.update(grands_v_neufs()) avant « return R » de valberg()
def _rep_v(a,b):# u depuis b vers a (gauche du dehors), k vers le dehors : repère d'un côté a->b du contour
    a,b=np.array(a,float),np.array(b,float);d=(a-b)/np.hypot(*(a-b));o=np.array([-d[1],d[0]]);return lambda u,k:tuple(b+d*u+o*k)
def grands_v(T):
    if '982' in T:# le contour prenait la terrasse au-dessus des commerces ; corps au laser
        p=_rep_v((-1042.33,-991.26),(-1067.32,-1007.2));garde_pans(T['982'],[p(2.3,-3.2),p(31.5,-3.2),p(32.3,-24.7),p(17.7,-24.7),p(17.7,-14.7),p(2.3,-14.7)]);T['982']['ch']=[c for c in T['982']['ch'] if c[3]>1655]
    if '2666' in T:# deux terrasses en gradins, bord bas arrondi ; la basse est dessinée par va_v.js
        p=_rep_v((-1042.33,-991.26),(-1067.32,-1007.2));T['2666'].update(terrasse([p(-.2,.2),p(30.4,.2),p(30.4,-3.5),p(-.2,-3.5)],1649.9,'#b5b0a6'))
    if '1180' in T:# annexe basse de l'est sortie du corps
        p=_rep_v((-891.97,-856.6),(-914.36,-869.85));garde_pans(T['1180'],[p(0,-.2),p(25.8,-.2),p(25.8,-17.2),p(1.6,-17.2),p(1.6,-13.3),p(0,-13.3)])
    if '1322' in T:# chalet neuf : faîte remonté d'après photo, second pignon plus bas vers la route (porche)
        t=.779;q=[(-609,-765.4),(-606.8,-767.4),(-597.3,-757.5),(-603.9,-750.9),(-606.4,-753),(-609.2,-750),(-615.6,-755.9),(-614.6,-757),(-620.5,-762.8),(-613.5,-769.9)]
        T['1322'].update({k:v for k,v in toit(q,t,[(.42,0,1657.2+.42*970.4),(-.42,0,1657.2-.42*970.4),(.38,0,1655.45+.38*966.3)],lambda u,w:0 if u<-970.4 and not(w<-115.2 and u>-971.6 and u<-966.3 and w<-116.9) else 2 if w<-115.2 and u<-966.3 else 1,'#6f4a42').items() if k in('r','T','pt','pc')})
def grands_v_neufs(n=2730):
    p=_rep_v((-891.97,-856.6),(-914.36,-869.85));q=_rep_v((-920.6,-956.1),(-929.3,-959.9))
    N=[terrasse([p(25.0,-6.6),p(30.1,-6.6),p(30.1,-12),p(25.0,-12)],1638.55,'#cfcac0'), # 2730 : annexe basse à l'est du 1180
     terrasse([q(-1.6,-1.6),q(0,0),q(9.4,0),q(10.2,-7.4),q(-.2,-6.6)],1659.05,'#8d877c'), # 2731 : garages sous le pavillon de bois, à l'ouest du 2662
     terrasse([_rep_v((-1042.33,-991.26),(-1067.32,-1007.2))(u,k) for u,k in((-.2,0),(-.2,3.1),(5.0,3.5),(5.1,5.2),(13.3,5.2),(14.0,3.9),(26.3,3.5),(28.6,2.6),(29.6,.9),(29.6,0))],1646.85,'#b5b0a6')] # 2732 : terrasse basse du 982, bord arrondi à l'est
    return{str(n+i):dict(b,x='') for i,b in enumerate(N)}
def neuve_z():# 2733 : maison finie après le laser ; contour du plan IGN prolongé jusqu'à la charpente vue sur la photo aérienne, hauteurs mesurées sur la photo 0a69f762
    q=[(-1232.4,-1301.6),(-1238.9,-1289.3),(-1246.9,-1293.7),(-1240.4,-1306)];x,z=-1239.65,-1297.65;R=[(x,z,-.0895,.1677,1686.5),(x,z,.0895,-.1677,1686.5)]
    return{'2733':dict(maison(q,[.5]*4,math.atan2(-.47,-.883),R,lambda X,Z:0 if (X-x)*-.0895+(Z-z)*.1677<0 else 1,['#7b7068','#7b7068'],[]),x='')}
# Secteur wA : voie 27
def chantaigle_w_neufs(n=2734):# voie 27 : deux maisons neuves, absentes du laser ; places et hauteurs calées sur quatre photos et la photo aérienne
    bas=lambda *P:lambda x,z:min(range(len(P)),key=lambda i:P[i][4]+P[i][2]*(x-P[i][0])+P[i][3]*(z-P[i][1]))
    def pignon(x,z,t,w,l,g,f,deb,col):# x,z : coin gauche du pignon vu de face ; t : direction de la façade ; largeur, profondeur, égout, faîte
        c,s=math.cos(t),math.sin(t);V=lambda u,k:(x+c*u+s*k,z+s*u-c*k);p=2*(f-g)/w;m=V(w/2,0);P=[(*m,p*c,p*s,f),(*m,-p*c,-p*s,f)]
        return maison([V(w,0),V(0,0),V(0,l),V(w,l)],[deb]*4,t,P,bas(*P),col,[])
    N=[pignon(-1434.88,-1761.22,.35,9.49,10.25,1731.9,1734.9,.14,['#777b7e','#777b7e']), # N1 : maison de bois à la grande baie
     terrasse([(-1441.79,-1760.95),(-1434.43,-1758.21),(-1434.33,-1758.49),(-1429.80,-1756.81),(-1429.91,-1756.52),(-1428.85,-1756.13),(-1428.52,-1757.02),(-1426.92,-1756.43),(-1427.26,-1755.54),(-1425.92,-1755.04),(-1419.40,-1769.60),(-1431.60,-1774.60),(-1438.40,-1770.40)],1725.8,'#a8a296'), # N2 : terrasse sur le garage, porte et garage en retrait
     pignon(-1416.56,-1751.05,.554,8.66,13.54,1731.72,1734.35,.06,['#777b7e','#777b7e'])] # N3 : maison au cadre gris
    return{str(n+i):dict(b,x='') for i,b in enumerate(N)}
# Secteur wB (Valberg ouest) : à coller dans w/ajouts.py ; wb_corrige(T) à la fin de la ligne « valberg » de corrige(), R.update(wb_neufs()) avant « return R » de valberg(). n : premier numéro libre
def _wb(x,z,ux,uz):return lambda u,n:(x+u*ux-n*uz,z+u*uz+n*ux)
def wb_corrige(T):
    # 684 et 2194 : une seule maison, deux pans raides et une annexe basse derrière (laser et photo f0f7738f)
    if '684' in T:
        H=_wb(-1707,-1958.5,.923,.385);o=H(0,0)
        P=[(*o,1.03*-.385,1.03*.923,1730.8),(*o,.92*.385,-.92*.923,1730.8),(*o,0,0,1726.45)]
        def ch(x,z):
            u=(x-o[0])*.923+(z-o[1])*.385;n=-(x-o[0])*.385+(z-o[1])*.923
            return 2 if u>4.15 else int(n>0)
        c=[h for k in('684','2194') if k in T for h in T[k].get('ch',[]) if h[3]>1729];f=list(T['684']['f'])
        T['684'].update(maison([H(*p) for p in[(-3.8,-3),(3.6,-3),(3.6,-1.1),(6.6,-1.1),(6.6,2.4),(3.6,2.4),(3.6,3.45),(-3.8,3.45)]],[.4,.55,.2,.2,.2,.55,.5,1.2],math.atan2(.385,.923),P,ch,['#a9a8a4','#a9a8a4','#a09c94'],c[:1]))
        if '2194' in T:f+=['2194']+list(T.pop('2194')['f'])
        T['684']['f']=f
    # 2129 : la façade en gradins était prise pour un pan très raide ; deux décrochés dans le corps ouest, comme le laser les montre dans le corps est, et porche sorti du contour
    if '2129' in T:
        b=T['2129'];t,u0,w0,du,dw,nu,nw,l,Pl=b['T'];L=np.frombuffer(base64.b64decode(l),'u1').reshape(nw,nu);k0=len(Pl);P=[(a,e,k-a*u0-e*w0) for a,e,k in Pl]+[(0,-.36,1697.9+.36*(w0+16.8)),(0,-.38,1695.0+.38*(w0+18.2))]
        def cg(u,w):
            U,W=u-u0,w-w0;v=int(L[max(0,min(nw-1,int(W/dw))),max(0,min(nu-1,int(U/du)))])
            return (k0 if W<18.2 else k0+1) if U<16.6 and W>16.8 else 2 if v==4 and W>16.8 else v
        N=toit([(u*math.cos(t)-w*math.sin(t),u*math.sin(t)+w*math.cos(t)) for u,w in((u0+a,w0+c) for a,c in[(0,3),(12.6,3),(12.6,0),(17.5,0),(17.5,8.1),(31.7,8.1),(31.7,22.2),(30.3,22.2),(30.3,26.6),(16.6,26.6),(16.6,21.9),(0,21.9)])],t,P,cg,b['pc'][0]);b.update({k:N[k] for k in('r','T','pc','pt')})
    def bloc(a,autres,t,q,plans,choix,col,ch):# réunit plusieurs morceaux d'une même maison ; q et plans dans les axes du toit
        c,s=math.cos(t),math.sin(t);f=list(T[a]['f'])
        for k in autres:
            if k in T:f+=[k]+list(T.pop(k)['f'])
        N=toit([(u*c-w*s,u*s+w*c) for u,w in q],t,plans,choix,col);N['ch']=[[round(u*c-w*s,2),round(u*s+w*c,2),l,y] for u,w,l,y in ch];N['f']=f;T[a].update(N)
    bas=lambda P:lambda u,w:min(range(len(P)),key=lambda i:P[i][0]*u+P[i][1]*w+P[i][2])
    if '2006' in T:# 2006 et 681 : une seule maison à deux pans
        w0=-2725.1;P=[(0,.4629,1725.48-.4629*w0),(0,-.5900,1729.55+.59*w0)]
        bloc('2006',['681'],-.7227,[(48.4,w0),(57.4,w0),(57.4,-2714.7),(48.4,-2714.7)],P,bas(P),'#b9b7ae',[(53.4,-2719.7,.75,1728.4)])
    if '574' in T:# 574 et 575 : une seule maison, pignon vers le sud-ouest
        P=[(.55,0,1695.8+.55*2480.4),(-.45,0,1695.8-.45*2480.4),(-.2,.15,1694.95-.2*2477.2+.15*407.5)]
        bloc('574',['575'],.62,[(-2486.2,-411.8),(-2474.0,-411.8),(-2474.0,-401.0),(-2486.2,-401.0)],P,lambda u,w:0 if u<-2480.4 else 2 if u>-2477.4 and w<-404.4 else 1,'#d2c9be',T['574']['ch'] and [(-2478.6,-408.6,.76,1696.2)])
    if '713' in T:# 713, 1638 et 715 : une seule maison à quatre pans, jumelle du 674
        t=.5577;c,s=math.cos(t),math.sin(t);V=[(x*c+z*s,-x*s+z*c) for k in('713','1638','715') if k in T for x,z in np.array(T[k]['r']).reshape(-1,2)]
        a,b=min(v[0] for v in V),max(v[0] for v in V);e,f=min(v[1] for v in V),max(v[1] for v in V);P=[]
        for k,i,g in(('1638',0,(0,.7139)),('713',0,(0,-.6961)),('713',1,(1.064,0)),('715',0,(-.9035,0))):
            if k not in T:continue
            t0,u0,w0,du,dw,nu,nw,l,Q=T[k]['T'];L=np.frombuffer(base64.b64decode(l),'u1').reshape(nw,nu);j,m=[r.mean()+.5 for r in np.nonzero(L==i)];y=Q[i][0]*m*du+Q[i][1]*j*dw+Q[i][2];U,W=u0+m*du,w0+j*dw;x,z=U*math.cos(t0)-W*math.sin(t0),U*math.sin(t0)+W*math.cos(t0);P.append((*g,y-g[0]*(x*c+z*s)-g[1]*(-x*s+z*c)))
        bloc('713',['1638','715'],t,[(a,e),(b,e),(b,f),(a,f)],P,bas(P),'#a9a698',[(-1860.1*c-1942.28*s,1860.1*s-1942.28*c,1.5,1702.8)])
def wb_neufs(n=2737):
    C=_wb(-1721.7,-1946.1,.8833,.4688);G=_wb(-1721.2,-1956.4,.923,.385);o=C(0,3.5)
    P=[(*o,.35*-.4688,.35*.8833,1727.4),(*o,.35*.4688,-.35*.8833,1727.4)]
    N=[maison([C(1.1,-.65),C(8.4,-.65),C(8.4,8.5),C(1.1,8.5)],[.8,.8,.7,1.4],math.atan2(.4688,.8833),P,lambda x,z:int(-(x-o[0])*.4688+(z-o[1])*.8833>0),['#5f6062','#5f6062'],[]), # N1 : chalet miel, bâti après le laser ; contour du plan IGN, hauteurs d'après photo
       terrasse([G(.03,-3.82),G(5.02,-3.82),G(5.02,.12),G(.03,.12)],1719.05,'#a9a59c')] # N2 : garage du 684
    return{str(n+i):dict(b,x='') for i,b in enumerate(N)}

# Jonctions (secteur wE) : à coller à la fin de w/ajouts.py ; appeler jonctions_e(T) en DERNIER sur la ligne « if z=='valberg': » de corrige()
def jonctions_e(T):
    def fond(k,n):# morceau du laser en double : fondu dans son voisin
        if n in T and k in T:T[k].setdefault('f',[]).extend(T[n].get('f',[])+[n]);T.pop(n)
    fond('1042','723') # le porche du chalet est déjà le 2707 : rien d'autre sur la photo b9b6b240
    fond('1287','1288') # un seul cabanon au-dessus du garage (photo c675e0e0)
    if '1287' in T:# cabanon de bois à deux pans, pignon vers la rue
        a,d,o=np.array([-1262.2,-1345.1]),np.array([4.1,2.3])/math.hypot(4.1,2.3),np.array([-2.3,4.1])/math.hypot(4.1,2.3);P=lambda u,k:tuple(a+d*u+o*k);c=P(2.35,-2.4);f=T['1287'].get('f',[])
        T['1287'].update(maison([P(.15,-4.7),P(4.55,-4.7),P(4.55,-.25),P(.15,-.25)],[.25,.3,.35,.3],math.atan2(d[1],d[0]),[(*c,.65*d[0],.65*d[1],1691.1),(*c,-.65*d[0],-.65*d[1],1691.1)],lambda x,z:int((x-c[0])*d[0]+(z-c[1])*d[1]>0),['#4d6a5c']*2,[]));T['1287']['f']=f
    if '1281' in T:# bords en dents de scie du laser remis droits ; le 1283 est la bande de balcons du même toit
        q=np.array(T['1281']['r'],float).reshape(-1,2)
        garde_pans(T['1281'],[tuple(q[i]) for i in(0,1,2,3)]+[(-1281.0,-1161.0),(-1289.5,-1151.7),(-1303.55,-1162.6),tuple(q[25])]);fond('1281','1283')
    if '1303' in T:# façade nord : deux longs murs droits, pas de dents (plan et laser)
        q=np.array(T['1303']['r'],float).reshape(-1,2);garde_pans(T['1303'],[(-828.75,-1666.35),(-798.9,-1661.2),tuple(q[17]),(-778.95,-1657.7),(-749.35,-1652.1),tuple(q[35])])
    if '1300' in T:# le petit bras bas à l'ouest est une cour, pas une aile
        q=np.array(T['1300']['r'],float).reshape(-1,2);garde_pans(T['1300'],[(-830.35,-1671.65)]+[tuple(q[i]) for i in(6,7,8,9,10)])
    if '2716' in T:T['2716'].update({k:v for k,v in terrasse([(-569.6,-830.2),(-565.3,-826.0),(-560.8,-822.9),(-560.2,-831.5),(-563.0,-838.6),(-568.7,-845.1),(-577.9,-839.0)],1666.75,'#8b8781').items()}) # 40 cm de moins au bord de la voie 69
    if '2067' in T:# bout nord : le laser et la photo aérienne montrent le mur collé au 1289, sans les redents
        q=np.array(T['2067']['r'],float).reshape(-1,2)
        for i in range(5,10):q[i][1]=-1578.92+(q[i][0]+1371.6)*.2035
        garde_pans(T['2067'],[tuple(c) for c in q])
# agent xC : à mettre dans ajouts.py, xc_corrige(T) appelée à la fin de corrige() pour z=='valberg' (après les autres)
def xc_corrige(T):# 1274 et 2233 : la bande de loggias, à l'ouest de 1274, portait le toit de 2233 (1,7 m trop haut) ; elle revient à 1274, toits au laser
    import math
    if '1274' in T and '2233' in T:
        def rep(o,d,e):return lambda k,s:(o[0]+d[0]*k+e[0]*s,o[1]+d[1]*k+e[1]*s)
        P=rep((-1265.91,-1633.86),(.9591,.2831),(-.2831,.9591));Q=rep((-1275.33,-1620.42),(.9654,.2607),(-.2607,.9654))
        A,B=Q(0,0),Q(12.2,0);g=lambda k:(lambda p,v:(lambda t:(p[0]+v[0]*t,p[1]+v[1]*t))(((A[0]-p[0])*(B[1]-A[1])-(A[1]-p[1])*(B[0]-A[0]))/(v[0]*(B[1]-A[1])-v[1]*(B[0]-A[0]))))(P(k,0),(-.2831,.9591)) # rencontre avec le mur nord de 2233
        T['1274'].update(maison([P(-1.85,0),P(8.8,0),g(8.8),g(-1.85)],[.05,.62,0,.85],math.atan2(.2831,.9591),[(*P(0,0),-.15*.9591,-.15*.2831,1738.1)],lambda x,z:0,['#a39e97'],T['1274']['ch']))
        T['2233'].update(maison([Q(.85,0),Q(11.5,0),Q(11.5,13.28),Q(.85,13.28)],[.05,.62,.62,.85],math.atan2(.2607,.9654),[(*Q(0,0),-.1717*.9654,-.1717*.2607,1740.35)],lambda x,z:0,['#a39e97'],T['2233']['ch']))
# Secteur xA (centre) : à coller dans w/ajouts.py ; xa_corrige(T) à la fin de la ligne « valberg » de corrige()
def xa_corrige(T):
    # 689 : les murs de la chapelle commencent derrière le porche ouvert ; l'avant du toit est dessiné par va_xa.js. Le toit (T) ne change pas
    if '689' in T:
        r=T['689']['r']
        for i in(0,22):r[i]=round(r[i]+2.85*.9463,2);r[i+1]=round(r[i+1]+2.85*.3232,2)
# --- secteur yA
def ya_toit(b,plans,choix,col=None):# même contour, nouveaux pans
    o=b['T'];q=[(b['r'][i],b['r'][i+1]) for i in range(0,len(b['r']),2)];N=toit(q,o[0],plans,choix,col or b['pc'][0]);b.update({k:v for k,v in N.items() if k in('T','pt','pc')})
def ya_corrige(T):
    if '2226' in T:# l'aile ouest a son propre toit à deux pans, plus bas (laser)
        u0,w0=-1962.63,-1309.095
        ya_toit(T['2226'],[(.4073,0,1683.337-.4073*u0),(-.4028,0,1691.669+.4028*u0),(0,.36,1684.3-.36*(w0+3.2)),(0,-.36,1684.3+.36*(w0+3.2))],lambda u,w:(2 if w-w0<3.2 else 3) if u-u0<4.4 else int(u-u0>10.3))
    if '2059' in T:# deux grands pignons, aile basse à l'ouest, petit pignon au sud (laser)
        u0,w0=-2221.63,-859.96;P=lambda a,b,x,z:(a,b,z-a*(u0+x)-b*(w0+x))
        def ch(u,w):
            u-=u0;w-=w0
            if 8.9<=u<=16 and w>(11.5 if u<13.4 else 10.9):return 7+int(u>11.7)
            if u<3.4:return 6 if w>9.2 else 4+int(w>4.9)
            return int(u>9.05) if u<13.6 else 2+int(u>18.1)
        ya_toit(T['2059'],[P(.45,0,9.05,1697.85),P(-.45,0,9.05,1697.85),P(.45,0,18.1,1698.25),P(-.45,0,18.1,1698.25),P(0,.44,4.9,1694.65),P(0,-.44,4.9,1694.65),P(0,-.4,9.2,1690.7),P(.45,0,11.7,1694.),P(-.45,0,11.7,1694.)],ch)
    if '1049' in T:# appentis à deux pans, faîte nord-sud (laser) ; le reste du contour du plan était un vide au pied du 1653
        a,b=(-1643.26,-1633.07),(-1650.35,-1634.1);n=(.1438*3.6,-.9896*3.6);q=[a,b,(b[0]+n[0],b[1]+n[1]),(a[0]+n[0],a[1]+n[1])];t=math.atan2(1.03,7.09);c,s=math.cos(t),math.sin(t);uf=a[0]*c+a[1]*s-4.75
        N=toit(q,t,[(.42,0,1680.5-.42*uf),(-.34,0,1680.5+.34*uf)],lambda u,w:int(u>uf),'#a9adb0');T['1049'].update({k:N[k] for k in('r','T','pt','pc','ch')})
# Secteur yD (est) : à coller dans w/ajouts.py ; yd_corrige(T) à la fin de la ligne « valberg » de corrige()
def yd_corrige(T):
    # 2577 : remise à deux pans égaux (laser : faîte 1640,35, pente .55) ; 2179 : appentis collé contre elle
    if '2577' in T:
        n,d=np.array([.826,.5638]),np.array([-.5638,.826]);o=np.array([-930.97,-883.47])
        q=[o+n*a+d*b for a,b in[(.3,.2),(3.65,.2),(3.65,5.85),(.3,5.85)]];f=o+n*1.95
        T['2577'].update(maison([tuple(p) for p in q],[.2,.35,.5,.3],math.atan2(n[1],n[0]),[(*f,.55*n[0],.55*n[1],1640.35),(*f,-.55*n[0],-.55*n[1],1640.35)],lambda x,z:int((x-f[0])*n[0]+(z-f[1])*n[1]>0),['#b9b6b0','#b9b6b0'],[]))
    if '2179' in T:
        r=T['2179']['r']
        for i in(0,6):r[i]=round(r[i]-.5*.826,2);r[i+1]=round(r[i+1]-.5*.5638,2)
    # 1206 : deux pans raides (laser : faîte 1687,25, bords 1685,4)
    if '1206' in T:
        n,d=np.array([.8367,.5477]),np.array([-.5477,.8367]);o=np.array([-856.52,-1053.62]);f=o+n*1.94
        q=[o+n*a+d*b for a,b in[(.2,.2),(3.74,.2),(3.74,5.7),(.2,5.7)]]
        T['1206'].update(maison([tuple(p) for p in q],[.2]*4,math.atan2(n[1],n[0]),[(*f,.95*n[0],.95*n[1],1687.25),(*f,-.95*n[0],-.95*n[1],1687.25)],lambda x,z:int((x-f[0])*n[0]+(z-f[1])*n[1]>0),['#80503f','#80503f'],[]))
    # 1020 : la dalle s'arrête derrière les glissières stockées (bande de 2,4 m à l'ouest à ciel ouvert)
    if '1020' in T:
        r=T['1020']['r']
        for i in(0,10):r[i]=round(r[i]+2.09,2);r[i+1]=round(r[i+1]+1.18,2)
    # 1281 : souche blanche adossée à la façade est (laser : 1668,2 en -1288.8,-1168.9)
    if '1281' in T:T['1281']['ch'].append([-1288.8,-1168.9,.95,1668.3])
def yc_neufs():return{}
def yc_corrige(T):# toits relus au laser : 2219 (tôle à deux pans, relevé plat à tort), 1943, 1946
    if '2219' in T:
        P=T['2219'];r=np.array(P['r']).reshape(-1,2);t=P['T'][0]
        P.update({k:v for k,v in toit([tuple(x) for x in r],t,[(.2,0,1673.85+.2*2270.4),(-.19,0,1673.85-.19*2270.4)],lambda u,w:int(u>-2270.4),['#8f98a3','#8f98a3']).items() if k in('T','pt','pc')},ch=[])
    # 1943 et 1946 : pavillons bas à quatre pans, faîtes et pentes relevés au laser (les anciens plans étaient plats et déchiquetés)
    def pav(n,zones,col):# zones : (condition(a,b), plans (pente a, pente b, altitude à a=b=0)) ; a, b depuis le coin de la boîte du toit ; le plan le plus bas l'emporte
        if n not in T:return
        P=T[n];r=np.array(P['r']).reshape(-1,2);t=P['T'][0];c,s=math.cos(t),math.sin(t);u0=(r[:,0]*c+r[:,1]*s).min();w0=(-r[:,0]*s+r[:,1]*c).min();pl=[];id=[]
        for f,p in zones:id.append((f,list(range(len(pl),len(pl)+len(p)))));pl+=[(x,y,z-x*u0-y*w0) for x,y,z in p]
        def ch(u,w):
            for f,i in id:
                if f(u-u0,w-w0):return min(i,key=lambda j:pl[j][0]*u+pl[j][1]*w+pl[j][2])
        P.update({k:v for k,v in toit([tuple(x) for x in r],t,pl,ch,[col]*len(pl)).items() if k in('T','pt','pc')})
    cr=lambda a,b,h,p,q:[(p,0,h-p*a),(-p,0,h+p*a),(0,q,h-q*b),(0,-q,h+q*b)]
    pav('1943',[(lambda a,b:a<16.8 and b>14,[(0,0,1685.8)]),(lambda a,b:a<8.4,[(.24,0,1687.3-.24*4.9),(-.24,0,1687.3+.24*4.9)]),
        (lambda a,b:a<16.6,[(.2,0,1686.2-.2*8.6),(-.2,0,1687-.05+.2*13.7),(0,-.25,1689.17)]),(lambda a,b:b>13,cr(22.4,17.2,1687.1,.22,.2)),
        (lambda a,b:a<18.4 or b>11.6 and a<22.6,[(0,0,1685.75)]),(lambda a,b:True,cr(23.6,6.3,1687.2,.2,.18))],'#b3aba2')
    pav('1946',[(lambda a,b:a<2.5,[(0,.3,1684.95)]),(lambda a,b:True,cr(6.9,4.1,1688.4,.2,.2))],'#b5b0a6')
# Secteur yB (centre de Valberg) : à coller à la fin de w/ajouts.py ; yb_corrige(T) à la fin de la ligne « valberg » de corrige()
def yb_corrige(T):
    # 1651 (Hôtel Les Mélèzes) : la bosse de 2 m devant la façade sud était le store de la terrasse, pas un mur ; toit inchangé
    if '1651' in T:
        q=np.array(T['1651']['r'],float).reshape(-1,2)
        if len(q)==10:garde_pans(T['1651'],[tuple(q[i]) for i in range(5)]+[(-1638.36,-1485.56)]+[tuple(q[i]) for i in(8,9)])
    # 2729 : portique du parking, 7,7 m de front (laser et photo da688ea2)
    if '2729' in T:T['2729'].update(terrasse([(-1519.5,-1559.8),(-1519.5,-1552.1),(-1526.2,-1552.3),(-1526.2,-1557.0)],1679.6,'#a5a096'))
# Secteur uE (Valberg, haut du versant est) : à coller à la fin de w/ajouts.py ; ue_corrige(T) à la fin de la ligne « valberg » de corrige()
def ue_corrige(T):
    # 2068 : le décroché de la façade ouest est à 3,9 m de l'angle sud, pas à 9,8 m (laser et photo 3eb786a1) ; toit inchangé
    if '2068' in T:
        q=np.array(T['2068']['r'],float).reshape(-1,2)
        if len(q)==12:garde_pans(T['2068'],[tuple(q[i]) for i in range(10)]+[(-1368.69,-1421.64),(-1370.02,-1422.43)])
    # 2013 : pignon collé au mur de 1270, comme avant le dessin (une façade mb= ne pivote plus dans mitoyens.py, tout le décor glissait de 1,1 m)
    if '2013' in T:
        q=np.array(T['2013']['r'],float).reshape(-1,2)
        if len(q)==8:garde_pans(T['2013'],[(-1343.06,-1554.3),(-1332.07,-1556.57)]+[tuple(q[i]) for i in range(2,8)])
    # souches redessinées par va_ue.js (mêmes places, laser) : 1267, 1268, deux de 1278 ; la troisième de 1278 est la tour d'enduit ; 2020 : les « souches » étaient le grand toit de la maison
    for n in('1267','1268','2020'):
        if n in T:T[n]['ch']=[]
    if '1278' in T:T['1278']['ch']=[c for c in T['1278']['ch'] if abs(c[0]+1345.27)<.5]
    # 1285 : toit de tôle sombre à faible pente, pas une toiture-terrasse
    if '1285' in T:T['1285']['pt'][0]=0
# Secteur uF (versant est de Valberg, partie basse) : à coller à la fin de w/ajouts.py ; uf_corrige(T) à la fin de la ligne « valberg » de corrige()
def uf_corrige(T):
    # 1321 : la photo aérienne et les photos de rue montrent un auvent sur poteaux et un chalet au dernier niveau, bâtis après le laser ; s le long de la façade depuis l'angle ouest, k vers la rue
    if '1321' in T:
        W=np.array([-1209.84,-1237.71]);d=np.array([.8128,.5826]);o=np.array([-.5826,.8128]);at=lambda s,k:tuple(W+d*s+o*k)
        pl=lambda s,k,ps,pk,h:(*at(s,k),*(d*ps+o*pk),h)
        P=[pl(0,-6,0,0,1671.75),pl(6.2,-12,.4,0,1677.6),pl(6.2,-12,-.4,0,1677.6),pl(20,-10,0,0,1672.1),pl(20,.3,0,-.37,1671.8),pl(13.1,0,.6,0,1673.4),pl(13.1,0,-.6,0,1673.4)]
        def choix(x,z):
            q=np.array([x,z])-W;s=float(q@d);k=float(q@o)
            if k>-4.1 and 4.1<s<23.75:return 4 if 1673.4-.6*abs(s-13.1)<1671.8+.37*(.3-k) else 5+int(s>13.1)
            if k<-10 and s<12:return 1+int(s>6.2)
            return 0 if s<13.4 else 3
        b=maison([at(*p) for p in((0,-18),(28.4,-18),(28.4,-2.4),(23.7,-2.4),(23.7,-2),(4.2,-2),(4.2,-2.4),(0,-2.4))],[.1,.1,.1,.1,2.4,.1,.1,.1],math.atan2(d[1],d[0]),P,choix,['#d9d4cc','#857d76','#a39b93','#c9c2b9','#8d857d','#8d857d','#a8a098'],[[*map(lambda v:round(float(v),2),at(3.7,-12)),.9,1678.2],[-1192.0,-1238.5,1.05,1673.45],[-1182.6,-1231.4,1.05,1673.37]])
        b['pt']=[1,0,0,1,0,0,0];T['1321'].update(b)
    # 1301 : ailes décalées relevées au laser (le plan simplifiait en un rectangle à une encoche) ; u depuis l'angle nord-est vers l'ouest, v vers le fond
    if '1301' in T:
        A=np.array([-1248.78,-1316.05]);d=np.array([-.892,-.452]);n=np.array([-.454,.891]);at=lambda u,v:tuple(A+d*u+n*v)
        P=[(*at(3.75,5),*(d*.52),1687.6),(*at(3.75,5),*(d*-.52),1687.6)]
        T['1301'].update(maison([at(*p) for p in((8.4,0),(0,0),(0,3.94),(-2.7,3.94),(-2.7,10.2),(1.2,10.2),(1.2,12.9),(10.4,12.9),(10.4,3.3),(8.4,3.3))],[0]*10,math.atan2(.452,.892),P,lambda x,z:int(float((np.array([x,z])-A)@d)>3.75),'#8b8a86',[[-1256.65,-1314.08,.36,1687.75]]))
    # 1271 : le mur côté 1318 va jusqu'à la voisine (photo de rue) ; une grande souche blanche, l'autre n'est qu'un évent
    if '1271' in T:
        b=toit([(-1213.37,-1394.61),(-1205.12,-1402.23),(-1196.1,-1392.48),(-1203.32,-1383.73)],-.74589,[(-.1494,0,1726.038)],lambda u,w:0,'#dce0e1')
        T['1271'].update({k:b[k] for k in('r','T','pc','pt')});T['1271']['ch']=[[-1210.65,-1395.67,1.0,1719.33],[-1204.38,-1392.66,.36,1718.3]]
    # 2678 : terrasse du 2015, contour lu sur la photo aérienne
    if '2678' in T:T['2678'].update(terrasse([(-1222.8,-1242.0),(-1225.1,-1236.5),(-1219.5,-1233.1),(-1216.6,-1236.8),(-1215.9,-1239.15)],1662.2,'#b5a08a'))
# Descente vers Beuil, secteur uD : à coller à la fin de w/ajouts.py ; ud_corrige(T) à la fin de la ligne « valberg » de corrige() ; R.update(ud_neufs()) avant « return R » de valberg(). n : premier numéro libre (N1, N2)
def ud_pans(b,q,I=None):# nouveau contour (ou le même), pans I de l'ancien toit prolongés, le plus bas l'emporte ; faîte posé entre deux cases
    o=b['T'];t,u0,w0=o[:3];I=list(I if I is not None else range(len(o[8])));q=q or [(b['r'][i],b['r'][i+1]) for i in range(0,len(b['r']),2)];Q=np.array(q,float);c,s=math.cos(t),math.sin(t)
    P=[(o[8][i][0],o[8][i][1],o[8][i][2]-o[8][i][0]*u0-o[8][i][1]*w0) for i in I];f=lambda u,w:min(range(len(P)),key=lambda j:P[j][0]*u+P[j][1]*w+P[j][2]);pas=.5
    if len(P)==2:# pas ajusté pour que le faîte tombe sur un bord de case
        k=0 if abs(P[0][0]-P[1][0])>abs(P[0][1]-P[1][1]) else 1;v=(Q[:,0]*c+Q[:,1]*s) if k==0 else (-Q[:,0]*s+Q[:,1]*c);d=(P[1][2]-P[0][2])/(P[0][k]-P[1][k]);L=v.max()-v.min();best=9
        for n in range(max(4,int(L/.6)),int(L/.28)+2):
            e=abs((d-v.min())/(L/n)-round((d-v.min())/(L/n)))*L/n
            if e<best-.02:best=e;pas=L/n
    N=toit(q,t,P,f,'#000000',0,pas);b.update({k:N[k] for k in('r','T','pt')},pc=[b['pc'][i] for i in I])
def ud_sapet(s,t):return(-705.83+.683*s-.7305*t,-643.32+.7305*s+.683*t)# caisse de la Tête du Sapet : s le long de la route depuis le coin nord, t vers l'arrière
def ud_pl(k,x,z,a,b,h):c,s=math.cos(k),math.sin(k);return(a*c+b*s,-a*s+b*c,h-a*x-b*z)# pan donné par un point, ses pentes en x et z et son altitude
def ud_corrige(T):
    A=ud_sapet
    if '1132' in T:# caisse : un seul pan montant vers l'arrière ; tour et abri à part (N1, N2), avant-toit devant la tour
        b=T['1132'];b.update({k:v for k,v in toit([A(.25,.06),A(3.4,.06),A(3.4,0),A(16.53,0),A(16.53,8),A(3.32,8),A(3.32,5),A(.25,5)],-.752,[ud_pl(-.752,*A(0,0),.206*-.7305,.206*.683,1622.92)],lambda u,w:0,'#aaa59d').items() if k in('r','T','pt','pc')},ch=[],f=[])
    if '2048' in T:# le relevé prenait le grand balcon pour un volume couvert
        ud_pans(T['2048'],[(-635.61,-652.84),(-628.88,-657.73),(-620.87,-646.7),(-627.61,-641.8)],[0,1])
    if '2554' in T:# le pan sud descend 1,6 m plus bas au-dessus de la loge (laser, photo aérienne)
        ud_pans(T['2554'],[(-692.62,-683.39),(-682.69,-688.57),(-680.62,-684.61),(-679.06,-685.42),(-676.96,-681.41),(-678.23,-680.74),(-676.35,-677.13),(-680.37,-675.03),(-679.63,-673.61),(-685.83,-670.38)],[0,1])
    if '912' in T:# ancien hôtel : un seul grand pan montant vers le sud ; terrasses ouvertes retirées des volumes
        f=lambda P:[(u*.99305-w*.11773,u*.11773+w*.99305) for u,w in P]
        ud_pans(T['912'],f([(-896.27,-573.35),(-879.83,-573.35),(-879.83,-562.4),(-890.6,-562.4),(-890.6,-566.7),(-896.27,-566.7)]),[0])
        ud_pans(T['2557'],f([(-879.83,-573.2),(-874.1,-573.2),(-874.1,-562.3),(-879.83,-562.3)]),[0])
        b=T['1316'];b.update({k:v for k,v in terrasse([(-818.1,-661.75),(-809.46,-660.75),(-809.75,-658.25),(-818.4,-659.25)],1631.05,'#cfccc4').items() if k in('r','T','pt','pc','te')},ch=[],f=[])
    if '1171' in T:# le pan de bardeaux monte jusqu'au faîte du 969 : plus de vide entre les deux toits
        b=T['1171'];o=b['T'];b['T']=[*o[:7],base64.b64encode(bytes(o[5]*o[6])).decode(),[[1.6,0.,1636.35]]];b['pt']=[0];b['pc']=b['pc'][:1]
    if '987' in T:# le laser arrête le toit 1,3 m plus tôt au-dessus de la terrasse ; souche oubliée
        p=lambda u,n:(-836.7+.862*u-.507*n,-831.0+.507*u+.862*n);b=T['987'];q=[(b['r'][i],b['r'][i+1]) for i in range(0,len(b['r']),2)]
        ud_pans(b,[(x-.507*-1.28*(k>.2),z+.862*-1.28*(k>.2)) for x,z in q for k in[(x+836.7)*-.507+(z+831.0)*.862]],None);b['ch']=[[-829.2,-837.45,1.2,1643.7]]
        if '2667' in T:# terrasse sur garages : du mur du chalet au bord relevé par le laser, 11 m
            b=T['2667'];b.update({k:v for k,v in terrasse([p(-.5,.97),p(-.5,-1.95),p(10.6,-1.95),p(10.6,.97)],1633.83,'#a39d92').items() if k in('r','T','pt','pc','te')},f=[])
    for n in('1226','2172'):# faîte en dents de scie : deux pans francs
        if n in T:ud_pans(T[n],None)
    if '1226' in T:# faîte décalé de 50 cm vers l'est, comme le laser
        b=T['1226'];b['T'][8]=[[x[0],x[1],x[2]+(-.45 if x[0]*math.cos(b['T'][0])-x[1]*math.sin(b['T'][0])>0 else .85)] for x in b['T'][8]];ud_pans(b,None)
    for n,c in(('1311',[[-874.7,-657.2,.9,1635.68],[-871.8,-656.9,1.2,1636.73]]),('1306',[[-937.5,-688.0,.9,1653.09],[-935.0,-688.8,.9,1653.11]]),('2569',[[-467.6,-770.7,1.2,1685.17]])):# souches vues au laser, absentes du relevé
        if n in T:T[n]['ch']=[*T[n].get('ch',[]),*c]
    if '954' in T and '2172' in T:# 954 prolonge le toit du 2172
        b=T['954'];q=[(b['r'][i],b['r'][i+1]) for i in range(0,len(b['r']),2)];K=dict(T=T['2172']['T'],r=b['r'],pc=T['2172']['pc'],pt=[0,0]);ud_pans(K,q);b.update({k:K[k] for k in('r','T','pt')},pc=b['pc'])
def ud_neufs(n=2739):# N1 : tour de la Tête du Sapet ; N2 : abri de lames à l'arrière de la caisse
    A=ud_sapet;q=[A(0,1.85),A(3.5,1.85),A(3.5,5.56),A(0,5.56)];k=-.752;g=(-.7305,.683);pl=lambda *a:ud_pl(k,*a)
    t1=toit(q,k,[pl(*A(0,1.85),-.19*g[0],-.19*g[1],1628.65)],lambda u,w:0,'#8f8b86')
    s=(.683,.7305);P=[pl(*A(10.48,8),-.19*g[0],-.19*g[1],1623.95),pl(*A(16.55,11.73),-.3*s[0],-.3*s[1],1623.24)]
    t2=toit([A(10.48,8.02),A(16.55,8.02),A(16.55,11.73),A(10.48,11.73)],k,P,lambda u,w:min((0,1),key=lambda j:P[j][0]*u+P[j][1]*w+P[j][2]),['#8b918f','#9aa09c'],0,.4)
    return{str(n+i):dict(b,x='') for i,b in enumerate((t1,t2))}
# --- secteur centre (uA) : à coller à la fin de ajouts.py ; dans corrige(), pour z=='valberg', après les autres : ua_corrige(T)
def ua_corrige(T):
    # 2214 : façade nord-est en ligne brisée, aile est à angle rentrant, loge ouverte à l'angle sud-est (laser et photos c0b26d9d, e17a89b2, 581f5289)
    if '2214' in T:garde_pans(T['2214'],[(-1611.75,-1562.8),(-1604.97,-1555.60),(-1604.83,-1555.74),(-1600.53,-1551.27),(-1600.8,-1549.1),(-1595.2,-1548.0),(-1595.55,-1543.4),(-1596.1,-1543.5),(-1597.185,-1535.7),(-1602.13,-1536.44),(-1602.145,-1536.34),(-1614.5,-1538.2)]);T['2214']['ch'][0]=[-1602.1,-1551.12,1.25,1686.1]
    # 1051 : loges d'angle de 1,75 m au pignon ouest, sous le même toit (e008fe3d, 42175254) ; deux côtés de plus : 3 à 7 deviennent 5 à 9
    if '1051' in T:garde_pans(T['1051'],[(-1613.07,-1597.04),(-1608.92,-1601.12),(-1610.45,-1602.68),(-1608.76,-1604.34),(-1608.83,-1604.41),(-1603.07,-1610.07),(-1559.5,-1565.75),(-1569.55,-1555.86),(-1572.2,-1558.55),(-1573.74,-1557.04)])
    # 1661 : le corps haut avance de 2,6 m au nord-est, au-dessus du toit de 1662
    if '1661' in T:garde_pans(T['1661'],[(-1494.71,-1415.92),(-1485.14,-1407.68),(-1496.25,-1395.24),(-1505.64,-1403.69)])
    # 689 : une seule souche, petite, près du faîte est ; 731 : la souche du milieu est l'édicule du toit, déjà dans les pans (couverture brun rose)
    if '689' in T:T['689']['ch']=[[-1453.6,-1435.0,1.0,1682.8]]
    if '731' in T:
        T['731']['ch']=[c for c in T['731'].get('ch',[]) if math.hypot(c[0]+1530.62,c[1]+1506.89)>.5]
        if len(T['731'].get('pc',[]))>1:T['731']['pc'][1]='#a5604e'
    # 1645 : deux souches hautes et étroites au fond du toit (2dc63903)
    if '1645' in T:T['1645']['ch']=[[-1540.98,-1429.34,1.05,1682.1],[-1543.36,-1429.62,1.05,1682.1]]
# --- secteur uB : nord et haut de Valberg. À coller dans w/ajouts.py ; ub_corrige(T) à la fin de la ligne « valberg » de corrige()
def ub_boite(t,u0,u1,w0,w1,deb,plans,col,ch=(),faite='w',f=None):# murs dans les axes du toit ; deb : débords (w0,u1,w1,u0) ; plans (pente u, pente w, altitude) comptés depuis (f sur l'axe, 0)
    c,s=math.cos(t),math.sin(t);m=[(u0,w0),(u1,w0),(u1,w1),(u0,w1)];q=uw(t,[(u0-deb[3],w0-deb[0]),(u1+deb[1],w0-deb[0]),(u1+deb[1],w1+deb[2]),(u0-deb[3],w1+deb[2])])
    P=[(a,b,h-(a*f if faite=='u' else b*f)) for a,b,h in plans]
    return dict(toit(q,t,P,(lambda u,w:int(u>f)) if faite=='u' else (lambda u,w:int(w>f)),col),ch=[list(x) for x in ch])
def ub_corrige(T):
    def met(k,N):T[k].update({a:N[a] for a in('r','T','pt','pc','ch')})
    # 767 : chalet au grand pignon sur la route ; le laser, gêné par les mélèzes, avait découpé le contour ; pans au laser, longueur d'après photos et plan
    if '767' in T:t=-.4333;met('767',ub_boite(t,-717.5,-710.1,-2538.05,-2528.3,(1.,.6,1.,.4),[(0,.53,1727.5),(0,-.53,1727.5)],'#a89a88',[[-1709.5,-1998.5,1.25,1728.1]],'w',-2533.6))
    # 561 : carré du plan, deux pans raides au laser (faîte 1731,75)
    if '561' in T:t=-.7423;met('561',ub_boite(t,10.6,18.8,-2554.2,-2546.3,(.95,.95,1.1,.8),[(0,.975,1731.75),(0,-.93,1731.75)],T['561']['pc'][0],T['561']['ch'][:1],'w',-2550.37))
    # 683 : deux pans ; le balcon sud avait été pris pour un pan bas
    if '683' in T:t=.4181;met('683',ub_boite(t,-2238.1,-2228.1,-1022.3,-1013.9,(.7,.75,.95,.75),[(.47,0,1744.65),(-.52,0,1744.65)],T['683']['pc'][0],T['683']['ch'],'u',-2232.55))
    # 675 : rectangle du laser, sans les échancrures dues aux arbres
    if '675' in T:t=-.5003;met('675',ub_boite(t,-598.65,-592.4,-2507.9,-2497.7,(.6,.6,.7,.62),[(0,.532,1730.92),(0,-.635,1730.92)],T['675']['pc'][0],T['675']['ch'],'w',-2502.58))
    # 1962 : garage sous dalle au bord de la route, entrée du laser et du plan
    if '1962' in T:t=-.6301;met('1962',dict(toit(uw(t,[(-284.1,-2512.9),(-279.2,-2512.9),(-279.2,-2507.6),(-284.1,-2507.6)]),t,[(0,0,1722.7)],lambda u,w:0,'#8f8b84',1)))
    # 1689 : chalet fini après le relevé laser ; contour du plan de 2024, hauteurs d'après photo
    if '1689' in T:
        t=-.112;H,f,g,p=1747.2,-1341.7,-1337.5,.33;q=uw(t,[(-1348.1,-1990.4),(-1341.4,-1990.4),(-1341.4,-1997.2),(-1333.6,-1997.2),(-1333.6,-1988.7),(-1335.4,-1988.7),(-1335.4,-1978.8),(-1348.1,-1978.8)])
        met('1689',toit(q,t,[(p,0,H-p*f),(-p,0,H+p*f),(p,0,H-.9-p*g),(-p,0,H-.9+p*g)],lambda u,w:int(u>f) if w>-1989.6 else 2+int(u>g),'#77777a'))
def uh_corrige(T):# ouest et sud de Valberg
    # 560 : débords réels au laser, avancée et loge des balcons ; petit pan nord du pignon de devant dans va_uh.js
    if '560' in T:
        P=lambda s,w:(-1898.36-.431*s+.902*w,-1683.3-.902*s-.431*w)
        garde_pans(T['560'],[P(11.7,1.76),P(11.7,6.75),P(13.9,6.75),P(13.9,12.24),P(.6,12.24),P(.6,1.2),P(4.4,1.2),P(4.4,1.7),P(6.2,1.7),P(6.2,1.76)])
    # 539 : rive sud d'un seul trait, cachée par les épicéas au laser (mesurée sur deux photos)
    if '539' in T:garde_pans(T['539'],[(-1852.02,-1660.04),(-1842.11,-1666.4),(-1836.93,-1658.32),(-1846.84,-1651.97)])
    # 685 : façade sud d'un seul alignement, faîtage sans le pan parasite
    if '685' in T:
        b=T['685'];garde_pans(b,[(-1609.18,-1148.04),(-1588.05,-1147.46),(-1587.97,-1150.66),(-1577.0,-1150.36),(-1577.43,-1134.03),(-1609.53,-1134.9)])
        o=list(b['T']);nu,nw=o[5:7];M=np.frombuffer(base64.b64decode(o[7]),'u1').reshape(nw,nu).copy();h=lambda q,i,j:q[0]*(i+.5)*o[3]+q[1]*(j+.5)*o[4]+q[2]
        for j in range(nw):
            for i in range(nu):
                if M[j,i]==4:M[j,i]=0 if h(o[8][0],i,j)<h(o[8][1],i,j) else 1
        o[7]=base64.b64encode(M.tobytes()).decode();b['T']=o
    # 2661 : le bord du parking est un peu de biais par rapport au plan (laser)
    if '2661' in T:garde_pans(T['2661'],[(-1435.74,-1327.27),(-1428.61,-1331.91),(-1416.09,-1308.85),(-1421.46,-1305.35)])
def uc_corrige(T):# secteur est : maisons du plan qui n'en font qu'une au laser, cheminées dessinées à part
    import math
    def fond(a,b,n):f=T[a].get('f',[])+T[b].get('f',[])+[b];T[a].update(n);T[a]['f']=f;T.pop(b)
    def cadre(o,n):d=(-n[1],n[0]);return lambda a,b:(round(o[0]+n[0]*a+d[0]*b,2),round(o[1]+n[1]*a+d[1]*b,2))
    # 1160 et 946 : une seule grange, un faîte ; l'appentis de tôle du coin sud-est est dessiné par va_uc.js
    n=(.9395,.3427);P=cadre((-716.07,-992.23),n);f=P(2.765,0)
    fond('1160','946',maison([P(.3,.2),P(6.03,.2),P(6.03,14.39),P(.3,14.39)],[.2,.3,.2,.3],math.atan2(n[1],n[0]),[(*f,n[0],n[1],1686.6),(*f,-n[0],-n[1],1686.6)],lambda x,z:int((x-f[0])*n[0]+(z-f[1])*n[1]>0),'#b8ad98',[]))
    # 1191 et 1192 : une maison à deux pans, sans marche au faîte
    n2=(.9716,.2368);P2=cadre((-596.06,-732.78),n2);g=P2(3.78,0)
    fond('1191','1192',maison([P2(.45,.45),P2(7.15,.45),P2(7.15,11.1),P2(.45,11.1)],[.45]*4,math.atan2(n2[1],n2[0]),[(*g,n2[0]*.62,n2[1]*.62,1658.0),(*g,-n2[0]*.62,-n2[1]*.62,1658.0)],lambda x,z:int((x-g[0])*n2[0]+(z-g[1])*n2[1]>0),'#978d87',[[-592.75,-727.96,.76,1658.6]]))
    # 1036 et 1035 : un seul pan qui descend vers l'est
    fond('1036','1035',dict(toit([(-1373.7,-1627.0),(-1360.3,-1624.81),(-1360.74,-1622.25),(-1363.38,-1622.7),(-1365.67,-1609.54),(-1376.0,-1611.4)],.17257,[(-.152,0,1475.52)],lambda u,w:0,'#6d6761'),ch=[]))
    T['1041']['ch']=[];T['2647']['pc']=['#9f9a90']*len(T['2647']['pc'])
    T['2583'].update(ch=[],te=1) # fausse cheminée : poteau de la clôture
# Secteur uG (Valberg, nord-est) : à coller à la fin de w/ajouts.py ; ug_corrige(T) à la fin de la ligne « valberg » de corrige() ; **ug_neufs() dans le dictionnaire rendu par valberg()
def ug_corrige(T):
    def pts(k):return[(T[k]['r'][i],T[k]['r'][i+1]) for i in range(0,len(T[k]['r']),2)]
    def rep(a,d):d=np.array(d,float)/np.hypot(*d);a=np.array(a,float);return lambda u,k:tuple(a+d*u+np.array([-d[1],d[0]])*k)
    def pousse(k,dep):# côté : déplacement vers le dehors, en mètres ; mêmes pans
        q=np.array(pts(k),float);n=len(q);D_=np.roll(q,-1,0)-q;D_/=np.hypot(*D_.T)[:,None];O=np.stack([D_[:,1],-D_[:,0]],1);r=[]
        for i in range(n):
            a,b=O[i-1],O[i];A=np.array([a,b]);v=np.array([a@q[i]+dep.get((i-1)%n,0),b@q[i]+dep.get(i,0)]);r.append(tuple(np.linalg.solve(A,v)) if abs(np.linalg.det(A))>.05 else tuple(q[i]+b*dep.get(i,0)))
        garde_pans(T[k],r)
    def etiq(b,f,plan,col,plat=0):# pan de plus, là où f(x,z)
        o=b['T'];t,u0,w0,du,dw,nu,nw=o[:7];L=bytearray(base64.b64decode(o[7]));c,s=math.cos(t),math.sin(t);n=len(o[8])
        for j in range(nw):
            for i in range(nu):
                u,w=u0+(i+.5)*du,w0+(j+.5)*dw
                if f(u*c-w*s,u*s+w*c):L[j*nu+i]=n
        gx,gz,h=plan;o[7]=base64.b64encode(bytes(L)).decode();o[8]=list(o[8])+[[round(gx*c+gz*s,4),round(-gx*s+gz*c,4),round(h+gx*(u0*c-w0*s)+gz*(u0*s+w0*c),3)]];b['pc']=list(b['pc'])+[col];b['pt']=list(b['pt'])+[plat]
    if '1303' in T:# école de neige : le losange nord porte un petit toit à deux pans, faîte à plat, au lieu du prolongement du grand pan
        b=T['1303'];t=b['T'][0];c,s=math.cos(t),math.sin(t);a0,w0=b['T'][1],b['T'][2];p=b['T'][8][0];G=(p[0],p[1],p[2]-p[0]*a0-p[1]*w0);N,F,g,d=[(x*c+z*s,-x*s+z*c) for x,z in((-787.1,-1669.35),(-788.95,-1658.75),(-793.7,-1664.6),(-782.6,-1663))]
        def par(q):
            A=np.array([[*N,1],[*F,1],[*q,1]]);return tuple(np.linalg.solve(A,[1651.5,1651.5,G[0]*q[0]+G[1]*q[1]+G[2]]))
        P=[G,par(g),par(d)];cote=lambda u,w:(F[0]-N[0])*(w-N[1])-(F[1]-N[1])*(u-N[0]);sg=cote(*g)>0
        def choix(u,w):
            k=1 if (cote(u,w)>0)==sg else 2;x,z=u*c-w*s,u*s+w*c
            return k if z<-1658.4 and -797<x<-779 and P[k][0]*u+P[k][1]*w+P[k][2]>G[0]*u+G[1]*w+G[2] else 0
        ya_toit(b,P,choix,'#baada4')
    if '1302' in T:# la terrasse et la remise basse (côtés 2 à 6) étaient prises pour le grand toit
        m=rep((-697.26,-1770.01),(10.98,6.61));garde_pans(T['1302'],[m(0,-8.44),m(14.03,-8.44),m(14.03,-1.75),m(0,-1.75)])
    if '1244' in T:# le grand pan sud descend 1,8 m plus bas, jusqu'au toit bas du 1243 ; plus d'aile à l'est
        m=rep((-618,-1701.2),(9.2,3.6));garde_pans(T['1244'],[m(-.27,-5.36),m(14.44,-5.1),m(14.3,.8),m(-.4,.75)])
        o=T['1244']['T'];o[8]=o[8][:2];o[7]=base64.b64encode(bytes(int(o[8][1][0]*u+o[8][1][1]*w+o[8][1][2]<o[8][0][0]*u+o[8][0][1]*w+o[8][0][2]) for w in[(j+.5)*o[4] for j in range(o[6])] for u in[(i+.5)*o[3] for i in range(o[5])])).decode();T['1244'].update(pc=['#a89f95']*2,pt=[0,0])
    for k,dep in(('1238',{5:-1.45}),('1236',{3:-1.35}),('1240',{4:-1.0}),('1999',{7:-1.2})):# bords de toit trop larges au laser
        if k in T:pousse(k,dep)
    if '1004' in T:q=pts('1004');garde_pans(T['1004'],[(-919.17,-2189.79),q[3],q[4],q[5]]) # l'annexe nord-ouest est une terrasse au ras du sol
    if '996' in T:q=pts('996');garde_pans(T['996'],q[:4]+[(-1125.75,-1951.69),(-1128.3,-1953.94),(-1129.49,-1952.59),q[5],q[6],q[7]])
    if '1006' in T:garde_pans(T['1006'],[(-944.9,-2047.9),(-939.6,-2048.25),(-939.3,-2043.95),(-944.6,-2043.55)])
    if '1999' in T:etiq(T['1999'],lambda x,z:z>-2045.75+(x+936.8)*.133,(0,0,1666.95),'#b9b1a4',1) # terrasse sud, à plat, sous l'avant-toit
    if '1005' in T:etiq(T['1005'],lambda x,z:z>-2048.95 and x<-944.3,(0,0,1666.7),'#a9a7a2',1)
    # teintes : un pan photographié à l'ombre avait gardé la couleur de l'ombre ; ici celle du pan éclairé, ou celle vue sur les photos de rue de 2026
    for k,c in{'2000':'#b3aaa1','2071':'#a59c90','1242':'#c4c4c0','996':'#c6c6c2','1996':'#c6c6c2','1006':'#b7b3ac','1069':'#a8abaa','1004':'#c5bdb2','2190':'#94705f','1088':'#bbb5aa','1302':'#bdb6ac','770':'#94705f','2239':'#bbb1a5'}.items():
        if k in T:T[k]['pc']=[c]*len(T[k]['pc'])
    if '770' in T:# un mètre du versant ouest dépassait derrière le pignon nord
        T['770']['pc'][0]='#a8aaab';o=T['770']['T'];L=bytearray(base64.b64decode(o[7]))
        for j in(6,7):
            for i in range(11,19):L[j*o[5]+i]=3 if i<15 else 0
        o[7]=base64.b64encode(bytes(L)).decode()
    for k,c in{'2000':[[-861.5,-1819.2,1.15,1640]],'2190':[],'1088':[[-700.2,-1778.5,1.15,1640]]}.items():# souches : photo de 2026 (une seule au 2000 ; celle du 2190 est dessinée par va_ug.js)
        if k in T:T[k]['ch']=c
    if '2239' in T:T['2239']['pc'][2]='#8f8e8a'
    if '2000' in T:T['2000']['pc'][2]='#aaa297'
def ug_neufs():
    def rep(a,d):d=np.array(d,float)/np.hypot(*d);a=np.array(a,float);return lambda u,k:tuple(a+d*u+np.array([-d[1],d[0]])*k)
    m=rep((-697.26,-1770.01),(10.98,6.61))
    return{'2741':dict(terrasse([m(.2,-2.6),m(12.7,-2.6),m(12.7,.2),m(.2,.2)],1638.75,'#9a9186'),x=''), # terrasse devant le 1302, sur son mur
     '2742':dict(toit([m(12.75,-5.9),m(17.0,-5.9),m(17.0,.05),m(12.75,.05)],math.atan2(6.61,10.98),[(0,-.09,1639.45-.09*1161.25)],lambda u,w:0,'#c3bcb0'),x='')} # remise basse à l'est du 1302
# --- Valberg rue par rue : chaque secteur a son fichier releve/ajouts_s?.py (neufs() et corrige(T)) et son relevé releve/facades_s?.txt. Un bâtiment neuf s'y appelle N1, N2… : il reçoit ici son numéro définitif, à la suite
import glob,importlib,os,re,sys
PREMIER=2744 # premier numéro libre
def secteurs():
    sys.path.insert(0,'releve');return[importlib.import_module(os.path.basename(f)[:-3]) for f in sorted(glob.glob('releve/ajouts_s?.py'))]
def sect_neufs():
    R={};n=PREMIER
    for m in secteurs():
        d=m.neufs();m.NUM={}
        for k in sorted(d,key=lambda k:int(k[1:])):m.NUM[k]=str(n);R[str(n)]=d[k];n+=1
    return R
def sect_corrige(T):
    for m in secteurs():m.corrige(T)
def sect_releve():
    L=[]
    for m in secteurs():
        f='releve/facades_s'+m.__name__[-1]+'.txt'
        if os.path.exists(f):L+=[re.sub(r'^([~+]?)(N\d+)',lambda q:q[1]+m.NUM[q[2]],l.rstrip('\n')) for l in open(f,encoding='utf8')]
    return L
