# rendus depuis les caméras s1,s2,s3 (cabane) + f1.. côte à côte
import sys;K=sys.argv[1:] or ['s1','s2','s3'];sys.argv=['x']
import math,subprocess,cv2,numpy as np
from mes4 import CM,V
a=[]
for k in K:c=CM[k];h,e,f=V[k][:3];a.append(','.join([k]+['%.4f'%t for t in(c[0],c[1],c[2],math.radians(h)+c[3],math.radians(e)+c[4],f)]))
print(subprocess.run(['python3','gcmp.py']+a,capture_output=True,text=True).stdout[-1500:])
for k in K:
    r=cv2.imread(f'ref/p_{k}.png');h,w=r.shape[:2];q=int(round(h*1425/846));x=(w-q)//2;r=cv2.resize(r[:,max(0,x):x+q],(1425,846),interpolation=3);cv2.imwrite(f'ref/c_{k}.jpg',np.vstack([cv2.imread(f'sv/{k}.jpg'),r]),[1,90])
