import subprocess;from mns import *;from PIL import Image
s=.5;W2,H2=W,H
def g(a):
    i,j=a;t=500;x0=BX[0]+i*t*s;z0=BX[2]+j*t*s;w=min(t,W2-i*t);h=min(t,H2-j*t);b=(x0/K+cx,-(z0+h*s)/K+cy,(x0+w*s)/K+cx,-z0/K+cy);f=f'c_{i}_{j}.png'
    for _ in range(3):
        subprocess.run(['curl','-4','-sS','-m','40','-A','reader/1.0','-o',f,f"https://data.geopf.fr/wms-r/wms?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=IGNF_LIDAR-HD_CLASS&STYLES=cartes-classes&CRS=EPSG:3857&BBOX={','.join('%.3f'%v for v in b)}&WIDTH={w}&HEIGHT={h}&FORMAT=image/png"])
        try:return i,j,Image.open(f).convert('RGB')
        except Exception:e=open(f,'rb').read()[-300:]
    print(a,e)
with ThreadPoolExecutor(4) as p:R=list(p.map(g,[(i,j) for i in range(-(-W2//500)) for j in range(-(-H2//500))]))
im=Image.new('RGB',(W2,H2))
for r in R:
    if r:im.paste(r[2],(r[0]*500,r[1]*500))
im.save('classe.png');c=im.getcolors(1<<24);c.sort(reverse=True);print(c[:14])
im.crop((900,1000,2100,2000)).save('cl.png')
