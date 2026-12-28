import zlib,struct
from pathlib import Path
root=Path(__file__).resolve().parents[1]
for name in 'pave_beuil pierre_beuil bardeaux_beuil tole_rouillee'.split():
    for suffix in ('couleur','normales','ORM','hauteur'):
        p=root/'livraison'/'surfaces'/(name+'_'+suffix+'.png')
        a=p.read_bytes();assert a[12:16]==b'IHDR' and a[37:41]==b'IDAT'
        w,h=struct.unpack_from('>II',a,16);assert w==h==2048
        channels=1 if suffix=='hauteur' else 3
        assert a[25]==(0 if channels==1 else 2)
        d=zlib.decompress(a[41:]);stride=1+channels*w
        assert len(d)==stride*h and d[:stride]==d[-stride:]
        for row in range(h):
            i=row*stride
            assert d[i]==0 and d[i+1:i+1+channels]==d[i+stride-channels:i+stride]
        print(p.name,'edges match')

