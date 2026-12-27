import cv2,sys,numpy as np
o=sys.argv[1];I=[cv2.imread(f'/home/claude/w/ref/t_{k}.jpg') for k in sys.argv[2:]];h=max(i.shape[0] for i in I);w=max(i.shape[1] for i in I);n=2 if w>500 else 4
I=[cv2.copyMakeBorder(i,0,h-i.shape[0]+6,0,w-i.shape[1]+6,0) for i in I]
while len(I)%n:I.append(I[0]*0)
cv2.imwrite(f'/home/claude/w/ref/{o}.jpg',np.vstack([np.hstack(I[k:k+n]) for k in range(0,len(I),n)]),[1,86])
