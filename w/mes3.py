from mes2 import *
def W(s):
    u,d,y=[float(t.split('=')[1]) for t in s.split()];p=A_(u,y,d);return s+'  X=%.2f Z=%.2f'%(p[0],p[2])
for n,o in dict(tronc_b=(('s1',(212,580)),('s2',(1190,688)),('s3',(543,665))),tronc_h=(('s2',(1235,385)),('s3',(607,305))),arb1=(('s1',(285,582)),('s3',(735,655))),arb1b=(('s2',(1268,685)),('s3',(735,655))),arb2=(('s1',(405,605)),('s3',(1100,698))),arb3=(('s1',(540,640)),('s3',(1300,695)))).items():
    r=tri(*o);print(n,W(r[0]),r[1])
c=CM['s1']
def gr(k,px,y):o,r=ry(k,px);w=o+r*(y-o[1])/r[1];return w.round(2)
for n,k,a in(('panneau pied','s1',(427,750)),('bordure bois d','s1',(345,745)),('bordure bois g','s1',(20,662)),('bordure retour','s1',(760,650)),('pierres','s1',(560,720)),('allée','s1',(850,640))):print(n,gr(k,a,1550.2),gr(k,a,1550.4))
import launes
from launes import zg
for x,z in((1490,-1003),(1493,-1003),(1496,-1003),(1499,-1005),(1493,-1005),(1496,-1006),(1500,-1007),(1491.4,-1006.8),(1497,-1007),(1491.4,-1010.5),(1489.5,-1007),(1489.5,-1010)):print(x,z,zg(np.array([x]),np.array([z])).round(2))
