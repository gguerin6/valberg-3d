import subprocess;from mns import *;from PIL import Image
s=.2;T2=1250;W2=int((BX[1]-BX[0])/s);H2=int((BX[3]-BX[2])/s)
def g(a):
    i,j=a;x0=BX[0]+i*T2*s;z0=BX[2]+j*T2*s;w=min(T2,W2-i*T2);h=min(T2,H2-j*T2);b=(x0/K+cx,-(z0+h*s)/K+cy,(x0+w*s)/K+cx,-z0/K+cy);f=f'o_{i}_{j}.jpg'
    for _ in range(3):
        subprocess.run(['curl','-4','-sS','-m','40','-A','reader/1.0','-o',f,f"https://data.geopf.fr/wms-r/wms?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=HR.ORTHOIMAGERY.ORTHOPHOTOS&STYLES=normal&CRS=EPSG:3857&BBOX={','.join('%.3f'%v for v in b)}&WIDTH={w}&HEIGHT={h}&FORMAT=image/jpeg"])
        try:return i,j,Image.open(f).convert('RGB')
        except Exception:pass
    print(a)
with ThreadPoolExecutor(4) as p:R=list(p.map(g,[(i,j) for i in range(-(-W2//T2)) for j in range(-(-H2//T2))]))
im=Image.new('RGB',(W2,H2))
for r in R:
    if r:im.paste(r[2],(r[0]*T2,r[1]*T2))
im.save('ortho.jpg',quality=93)
