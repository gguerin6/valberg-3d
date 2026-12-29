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
    # boulevard : pignon gauche de la maison beige (2387) ramené à sa place, mairie à arcades (820) dégagée des arbres que le laser prenait pour le toit
    q=np.array(T['2387']['r']).reshape(-1,2);recoupe(T['2387'],[q[0],q[1],(3200.72,-1367.74),(3204.36,-1365.72),(3201.06,-1359.47),q[7],q[8],q[9]],[0]*8)
    recoupe(T['820'],[(3184.08,-1409.35),(3191.27,-1416.48),(3203.43,-1404.23),(3196.23,-1397.32)],[.5,.6,.5,.65])
def recoupe(b,mur,deb):# nouveau contour, mêmes pans de toit (le plus bas l'emporte)
    t,u0,w0=b['T'][:3];c,s=math.cos(t),math.sin(t);m=np.array(mur,float);n=len(m);O=[]
    for i in range(n):e=m[(i+1)%n]-m[i];e/=np.hypot(*e);O.append(np.array([e[1],-e[0]]))
    q=[np.linalg.solve(np.array([O[i-1],O[i]]),[O[i-1]@m[i]+deb[i-1],O[i]@m[i]+deb[i]]) if abs(O[i-1][0]*O[i][1]-O[i-1][1]*O[i][0])>.05 else m[i]+O[i]*deb[i] for i in range(n)]
    P=[(a,e,k-a*u0-e*w0) for a,e,k in b['T'][8]];N=toit(q,t,P,lambda u,w:min(range(len(P)),key=lambda i:P[i][0]*u+P[i][1]*w+P[i][2]),b['pc'][0]);N.pop('ch');N['pc']=b['pc'];b.update(N)
def beuil():return{'2679':dict(terrasse([(3203.1,-1390.95),(3202.35,-1391.1),(3201.75,-1396),(3205.4,-1396.3),(3206.9,-1393.3)],1461.05,'#8a7f6c'),x='')} # terrasse en pierre de la Pomme de Pin
def corrige(z,T):
    if z=='beuil':place_beuil(T)
    if z=='valberg' and '1261' in T:# le jardin en pente devant l'immeuble était pris pour un pan de toit
        t=T['1261']['T'];b,c=t[8][0][1:];T['1261'].update({k:v for k,v in toit([(-1270.4,-1470.9),(-1248.7,-1450.8),(-1258.5,-1440.2),(-1280.2,-1460.3)],t[0],[(0,b,c-b*t[2])],lambda u,w:0,T['1261']['pc'][0]).items() if k in('r','T','pt','pc')},ch=T['1261']['ch'][:5])
    corrige2(z,T)
def corrige2(z,T):# 982 : le relevé prenait la terrasse du rez-de-chaussée pour un pan de toit bas
    if z=='valberg' and '982' in T:
        t=T['982']['T'];L=np.frombuffer(base64.b64decode(t[7]),'u1').reshape(t[6],t[5]).copy()
        for j in range(1,t[6]):L[j]=np.where(L[j]==2,L[j-1],L[j])
        t[7]=base64.b64encode(L.tobytes()).decode()
