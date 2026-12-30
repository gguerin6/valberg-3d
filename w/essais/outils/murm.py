# clarté et teinte des murs : photo contre ancienne et nouvelle version (fenêtres relevées sur les planches, repère 300)
import json,statistics as st
from PIL import Image
S='C:/valberg/travail/'
B={p:Image.open(S+f'im/murv_{p}.jpg').convert('RGB') for p in('8126','8125')}
O=json.load(open(S+'tal/murv.json'))
F={1:((170,100,290,150),(60,110,280,170)),7:((60,160,200,220),(95,105,150,140)),60:((20,110,290,280),(0,220,220,295)),64:((20,90,150,140),(20,60,140,150)),14:((130,160,215,240),(30,110,110,220)),13:((200,70,290,130),(80,80,220,200)),49:((20,60,280,240),(20,60,200,220)),53:((60,60,200,200),(5,30,65,150)),63:((180,60,290,200),(30,60,280,180)),36:((30,160,200,230),(10,130,90,195)),33:((110,150,170,290),(45,165,90,250)),40:((200,60,290,250),(60,60,110,150)),30:((150,70,230,120),(10,160,60,260)),29:((0,80,50,200),(270,60,298,200)),0:((215,60,290,130),(20,60,170,130)),4:((235,200,290,290),(90,210,165,290))}
def med(im,b):
    p=list(im.crop(tuple(round(v*1.6) for v in b)).getdata());return tuple(int(st.median(c[i] for c in p)) for i in range(3))
for i,(a,b) in sorted(F.items()):
    ph=med(Image.open(S+f'tal/ref/mu_{i}.png').convert('RGB'),a);x,y=i%6*480,i//6*480;q=[med(B[p].crop((x,y,x+480,y+480)),b) for p in B]
    l=lambda c:c[0]*.3+c[1]*.59+c[2]*.11
    print(i,O[i]['mb'],O[i]['k'],'photo',ph,'ancien',q[0],'neuf',q[1],'albédo x',round((l(ph)/l(q[1]))**1.96,2),'chaleur r/b',round(ph[0]/ph[2],2),round(q[1][0]/q[1][2],2))
