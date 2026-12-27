import sys,cv2,numpy as np,math
# compare une capture vue de dessus à la photo IGN de même emprise : cmp.py img lon lat largeur_m
sys.path.insert(0,'/home/claude/w');import dl
im=cv2.imread(sys.argv[1]);lo,la,w=map(float,sys.argv[2:5]);o=np.load('/home/claude/w/ign/ortho.npy',mmap_mode='r');h,W=im.shape[:2]
x=(dl.mx(lo)-dl.mx(6.89))/(dl.mx(7.01)-dl.mx(6.89))*19200;y=(dl.my(44.118)-dl.my(la))/(dl.my(44.118)-dl.my(44.046))*16037;p=w*2/2;q=p*h/W
c=np.asarray(o[int(y-q):int(y+q),int(x-p):int(x+p)]);cv2.imwrite(sys.argv[5],np.vstack([im,cv2.resize(c,(W,h),interpolation=3)]))
