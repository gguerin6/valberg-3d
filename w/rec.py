# façades des 2 maisons redressées depuis les photos libres de l'IGN en pleine définition
from fac import *
import sys
P={o['id'][:8]:o for o in loadposes()}
F={'A':((1489.0,1500.6),(1550,1561.5),lambda x:-1010.9+.021*(x-1495.4)),'B':((1506.8,1516.0),(1549.6,1560.6),lambda x:-1010.35+.09*(x-1511.3))}
def rect(i,k,pp,dp=(0,0,0),dyaw=0,dpt=0,drl=0):
    o=dict(P[i]);o['X']+=dp[0];o['Y']+=dp[1];o['Z']+=dp[2];o['yaw']+=dyaw;o['pt']+=dpt;o['rl']+=drl;(x0,x1),(y0,y1),zf=F[k];w=int((x1-x0)*pp);h=int((y1-y0)*pp);X,Y=np.meshgrid(x0+(np.arange(w)+.5)/pp,y1-(np.arange(h)+.5)/pp);u,v=proj(o,X,Y,zf(X));f=[q for q in os.listdir('hd') if q.startswith(i)][0];im=cv2.imread('hd/'+f);s=im.shape[1]/2048;return cv2.remap(im,((u+.5)*s-.5).astype(np.float32),((v+.5)*s-.5).astype(np.float32),cv2.INTER_CUBIC,borderMode=cv2.BORDER_WRAP)
if __name__=='__main__':
    for i in('0840d5b6','13e65e8b','f33593c8'):
        o=P[i];print(i,round(o['X'],1),round(o['Y'],1),round(o['Z'],1))
        for k in'AB':
            m=rect(i,k,70);m=np.clip(m*1.35,0,255).astype(np.uint8)
            for g in range(0,int(m.shape[1]/70)+1):cv2.line(m,(g*70,0),(g*70,12),(0,0,255),2);cv2.putText(m,str(int(F[k][0][0])+g),(g*70+3,24),0,.5,(0,0,255),1)
            for g in range(int(m.shape[0]/70)+1):cv2.line(m,(0,g*70),(12,g*70),(0,0,255),2);cv2.putText(m,'%.1f'%(F[k][1][1]-g),(14,g*70+5),0,.5,(0,0,255),1)
            cv2.imwrite(f'ref/r_{k}_{i}.jpg',m)
    a=[cv2.imread(f'ref/r_{k}_{i}.jpg') for i,k in(('0840d5b6','A'),('13e65e8b','A'),('0840d5b6','B'),('13e65e8b','B'))]
    cv2.imwrite('ref/rA.jpg',np.hstack(a[:2]));cv2.imwrite('ref/rB.jpg',np.hstack(a[2:]))
