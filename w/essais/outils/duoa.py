# photo réelle la plus proche | nouvelle version, pour les vues d'avap.json (série la + be)
import json,math,sys
sys.path.insert(0,'C:/valberg/travail/tal')
import aref
from PIL import Image,ImageDraw
S=aref.S;J=json.load(open(S+'tal/avap.json'));V=J['la']+J['be'];b=Image.open(S+'im/av_ete_8125.jpg').convert('RGB');w=b.width//4;h=round(w*.75);o=[]
for i,v in enumerate(V):
    a=sorted((math.hypot(q['x']-v[0],q['z']-v[2]),k) for k,q in aref.A.items())[0]
    print(i,v[0],v[2],round(a[0],1),a[1][:8],aref.A[a[1]]['f'],aref.A[a[1]].get('t'))
    if a[0]>14:continue
    q=aref.A[a[1]];hf=2*math.degrees(math.atan(math.tan(math.radians(v[5]/2))*4/3))
    p=aref.vue(q,v[3],v[4],hf,960,720);c=b.crop((i%4*w,i//4*h,i%4*w+w,i//4*h+h));o.append((i,a[0],p,c))
W,H=520,390;im=Image.new('RGB',(W*4,H*((len(o)+1)//2)))
for k,(i,d,p,c) in enumerate(o):
    r,q=divmod(k,2);p=p.resize((W,H));ImageDraw.Draw(p).text((6,6),f'{i} {d:.1f} m',fill='#ff0',stroke_width=2,stroke_fill='#000');im.paste(p,(q*2*W,r*H));im.paste(c.resize((W,H)),((q*2+1)*W,r*H))
im.save(S+'im/duoa.jpg',quality=85);print(im.size)
