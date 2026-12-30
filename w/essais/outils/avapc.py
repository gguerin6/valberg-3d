# planches ancienne | nouvelle
from PIL import Image
import sys
D='C:/valberg/travail/im/'
for s in ('ete','hiv','nui'):
    a=Image.open(D+f'av_{s}_8126.jpg').convert('RGB');b=Image.open(D+f'av_{s}_8125.jpg').convert('RGB');w=a.width//4;h=round(w*.75);n=a.height//h
    o=[]
    for r in range(n):
        for c in range(4):o.append((a.crop((c*w,r*h,c*w+w,r*h+h)),b.crop((c*w,r*h,c*w+w,r*h+h))))
    W=520;H=390
    for k in range(0,len(o),8):
        im=Image.new('RGB',(W*4,H*4))
        for i,(x,y) in enumerate(o[k:k+8]):
            r,c=divmod(i,2);im.paste(x.resize((W,H)),(c*2*W,r*H));im.paste(y.resize((W,H)),((c*2+1)*W,r*H))
        im.save(D+f'avc_{s}{k//8}.jpg',quality=85);print(f'avc_{s}{k//8}')
