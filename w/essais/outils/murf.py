# planches photo | ancien | nouveau
import json,sys
from PIL import Image,ImageDraw
S='C:/valberg/travail/';O=json.load(open(S+'tal/murv.json'));import os
P=[p for p in('8126','8125') if os.path.exists(S+f'im/murv_{p}.jpg')];B={p:Image.open(S+f'im/murv_{p}.jpg').convert('RGB') for p in P}
W=300;C=2;n=len(P)+1;L=[i for i in range(len(O)) if len(sys.argv)<2 or i in json.loads(sys.argv[1])];R=6;k=0
for a in range(0,len(L),C*R):
    im=Image.new('RGB',(W*n*C,W*R))
    for j,i in enumerate(L[a:a+C*R]):
        x0=j%C*n*W;y0=j//C*W;f=S+f'tal/ref/mu_{i}.png'
        if 'ph' in O[i] and os.path.exists(f):im.paste(Image.open(f).resize((W,W)),(x0,y0))
        for t,p in enumerate(P):im.paste(B[p].crop((i%6*480,i//6*480,i%6*480+477,i//6*480+477)).resize((W-2,W-2)),(x0+(t+1)*W,y0))
        ImageDraw.Draw(im).text((x0+5,y0+5),f"{i} {O[i]['mb']}",fill='#ff0',stroke_width=2,stroke_fill='#000')
    im.save(S+f'im/murf_{k}.jpg',quality=84);print(k,im.size);k+=1
