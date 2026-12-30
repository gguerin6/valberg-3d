from pathlib import Path
import numpy as np,zipfile
root=Path(__file__).resolve().parents[1]
src=root/'livraison/feuillages'
assert len(list(src.glob('*14_??.blend')))==32
a=np.load(root/'rendus/lot14/feuillage14_16.npy')
assert np.max(np.ptp(a[:,:,:3],axis=2))==0
mask=a[:,:,3]>0
cs=[]
for y,x in zip(*np.where(mask)):
    if mask[y,x]:
        stack=[(int(y),int(x))];n=0
        while stack:
            r,c=stack.pop()
            if mask[r,c]:
                n+=1;mask[r,c]=False
                stack.extend([(r+i,c+j) for i in (-1,0,1) for j in (-1,0,1) if mask[r+i,c+j]])
        if n>100:cs.append(n)
print('fleurs',cs)
assert len(cs)==7
with zipfile.ZipFile(root/'lot14_textures.zip','w',zipfile.ZIP_STORED) as z:
    for p in src.glob('*14_*.png'):z.write(p,p.name)
with zipfile.ZipFile(root/'lot14_textures.zip') as z:assert z.testzip()==None and len(z.namelist())==6
