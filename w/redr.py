# façades redressées à l'échelle depuis les panoramas libres IGN en pleine définition
import sys,pickle;sys.path.insert(0,'/home/claude/w')
from fac import *
import glob
PO={o['id'][:8]:o for o in loadposes()}
OUT=pickle.load(open('/home/claude/w/osm/refoot.pkl','rb'));BB_=buildings()
def foot(i):return np.array(OUT[i]['q'] if i in OUT else BB_[i][1])
_h={}
def hd(i):
    if i not in _h:
        if len(_h)>3:_h.pop(next(iter(_h)))
        _h[i]=cv2.imread(glob.glob(f'/home/claude/w/hd/{i}*')[0])
    return _h[i]
def mur(i,p,r,y0,y1,pp=60,ext=.8,off=0,dX=0,dY=0,dZ=0,dyaw=0):
    o=dict(PO[i]);o['X']+=dX;o['Y']+=dY;o['Z']+=dZ;o['yaw']+=dyaw;p,r=np.array(p,float),np.array(r,float);L=np.hypot(*(r-p));u=(r-p)/L;n=np.array([-u[1],u[0]]) # vu de l'extérieur : gauche->droite
    w=int((L+2*ext)*pp);h=int((y1-y0)*pp);U,Y=np.meshgrid(-ext+(np.arange(w)+.5)/pp,y1-(np.arange(h)+.5)/pp);X=p[0]+u[0]*U+n[0]*off;Z=p[1]+u[1]*U+n[1]*off;a,b=proj(o,X,Y,Z);im=hd(i);s=im.shape[1]/2048
    return cv2.remap(im,((a+.5)*s-.5).astype(np.float32),((b+.5)*s-.5).astype(np.float32),cv2.INTER_LINEAR,borderMode=cv2.BORDER_WRAP)
def regle(m,y1,pp,ext,txt):
    m=np.clip(m.astype(np.float32)*1.25,0,255).astype(np.uint8)
    for g in range(-1,int(m.shape[1]/pp)+1):
        x=int((g+ext)*pp);cv2.line(m,(x,0),(x,m.shape[0]),(255,255,0) if g%5==0 else (120,120,0),1);cv2.putText(m,str(g),(x+2,11),0,.4,(0,255,255),1)
    y=math.floor(y1)
    while (y1-y)*pp<m.shape[0]:cv2.line(m,(0,int((y1-y)*pp)),(m.shape[1],int((y1-y)*pp)),(120,120,0),1);cv2.putText(m,str(y%100),(2,int((y1-y)*pp)-2),0,.4,(0,255,255),1);y-=1
    cv2.putText(m,txt,(20,m.shape[0]-8),0,.5,(0,0,255),2);return m
def aretes(i): # arêtes orientées gauche->droite vues de dehors, avec panoramas qui les voient
    q=foot(i);n=len(q);R=[]
    for e in range(n):
        a,b=q[e],q[(e+1)%n];L=np.hypot(*(b-a));nn=np.array([(b-a)[1],-(b-a)[0]])/L;c=(a+b)/2;V=[]
        for k,o in PO.items():
            if k=='3de3c13e':continue
            d=np.array([o['X'],o['Z']])-c;D=np.hypot(*d);cs=d@nn/D
            if D<45 and cs>.2:V.append((round(D/cs**.7,1),k,round(D,1),round(float(cs),2)))
        R.append((e,b,a,L,nn,sorted(V)[:3]))
    return R
def pile(L,out,W=1900):
    rows=[];cur=[];w=0
    for m in L:
        if w+m.shape[1]>W and cur:rows.append(cur);cur=[];w=0
        cur.append(m);w+=m.shape[1]+6
    rows.append(cur);H=[]
    for r in rows:
        h=max(m.shape[0] for m in r);H.append(np.hstack([np.pad(m,((0,h-m.shape[0]),(0,6),(0,0))) for m in r]))
    w=max(h.shape[1] for h in H);cv2.imwrite(out,np.vstack([np.pad(h,((0,6),(0,w-h.shape[1]),(0,0))) for h in H]),[1,88])
if __name__=='__main__':
    for i in map(int,sys.argv[1:]):
        b=BB_[i][0];y1=(b.get('z') or b.get('g') or b['s']+4)+.8;y0=b['s']-1.8;L=[]
        print(i,foot(i).round(2).tolist(),{k:v for k,v in b.items() if k not in('r','f')})
        for e,p,r,Le,nn,V in aretes(i):
            print('  arête',e,'L %.1f'%Le,'n',nn.round(2).tolist(),p.round(2).tolist(),V)
            if Le>1.8:
                for v in V[:2]:pp=55;L.append(regle(mur(v[1],p,r,y0,y1,pp),y1,pp,.8,f'{i} e{e} {v[1]} D{v[2]} c{v[3]}'))
        pile(L,f'ref/m_{i}.jpg')
