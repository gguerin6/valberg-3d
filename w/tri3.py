from redr import *
from launes import zg
def ray(i,x,y,strip=True): # pixel dans la bande 2000 px -> rayon
    o=PO[i];v=y+270;az=((x+.5)/2000-.5)*2*np.pi;el=(.5-(v+.5)/1000)*np.pi;X,Y,Z=math.cos(el)*math.sin(az),math.cos(el)*math.cos(az),math.sin(el)
    c,s=math.cos(o['pt']),math.sin(o['pt']);Y,Z=c*Y-s*Z,s*Y+c*Z;c,s=math.cos(o['rl']),math.sin(o['rl']);X,Z=c*X-s*Z,s*X+c*Z
    s,c=math.sin(o['yaw']),math.cos(o['yaw']);dx=X*c+Y*s;dy=-X*s+Y*c;return np.array([o['X'],o['Y'],o['Z']]),np.array([dx,Z,-dy])
def T(*P):
    M_=np.zeros((3,3));b=np.zeros(3);R=[]
    for i,x,y in P:a,d=ray(i,x,y);p=np.eye(3)-np.outer(d,d);M_+=p;b+=p@a;R.append((a,p))
    q=np.linalg.solve(M_,b);return q.round(2).tolist(),[round(float(np.linalg.norm(p@(q-a))),2) for a,p in R]
if __name__=='__main__':
    a,d=ray('f33593c8',1017,340);u,v=proj(PO['f33593c8'],*[np.array([k]) for k in a+d*8]);print('vérif',u/2048*2000,v/1024*1000-270)
    f,n,b,c,h,g,dd,s6,ff,cc,d2,c6,d5,c10='f33593c8','997bc64f','bfe6c9b7','c682a874','4160e994','1161f166','db74f8d9','6177d21d','fcfca2d8','cce041a3','d22303f7','c6109405','d5a9d07a','c10e1dea'
    for k,P in dict(
     jaune_ga=((ff,1040,190),(cc,107,170),(s6,896,190-0+0)),jaune_dr=((ff,1203,146),(cc,237,152),(s6,1010,186)),jaune_h=((ff,1040,85),(cc,125,94),(s6,990,147)),
     jaune_o1=((b,1142,240),(s6,970,185)),
     kiosque_g=((b,1079,305),(n,1672,255)),kiosque_d=((b,1113,297),(n,1703,250)),abri_ag=((b,1145,290),(n,1722,258)),abri_ad=((b,1236,290),(n,1786,265)),
     poteau_beton=((b,186,263),(n,1192,242),(g,1630,275)),poteau_beton_h=((b,187,40),(n,1192,30),(g,1632,56)),
     rond_dos=((b,1404,295),(n,1828,290)),sens_i1=((b,1603,296),(n,100,335),(c,1662,230)),
     cabinet=((b,148,250),(n,1140,235),(g,1670,282)),jaune_c=((b,106,250),(n,1083,240),(g,1745,300)),bacs1=((f,1212,263),(n,985,235)),bacs2=((f,1288,262),(n,1055,235)),
     sens_f=((f,1017,340),(c,1662,220)),poteau1=((f,806,215),(d5,680,350),(c10,390,250)),poteau2=((dd,965,315),(g,680,275),(f,1110,235)),poteau3=((dd,1008,320),(g,686,275)),poteau4=((dd,1373,250),(g,915,245)),
     pot_dual=((s6,617,300),(d2,1443,275)),pot_route=((ff,18,300),(cc,735,360)),totem=((d2,747,320),(c6,1568,268)),poteau_ouest=((f,423,245),(c,1465,250)),
     epicea=((c10,585,150),(d5,405,150)),bus=((f,905,250),(c10,65,280))).items():print(k,*T(*P))
