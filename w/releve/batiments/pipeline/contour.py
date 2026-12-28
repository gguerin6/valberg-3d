# contours des toits d'après la classe « bâtiment » du laser
from pans import *;from PIL import Image
BA=np.load('BA.npy',mmap_mode='r')
Xg=np.load('Xg.npy',mmap_mode='r');Zg=np.load('Zg.npy',mmap_mode='r')
def iou(q,m,X,Z):
    d=dans(q,X,Z)>0;return (d&m).sum()/max(1,(d|m).sum())
def fen(q,m=6):
    a=q.min(0)-m;c=q.max(0)+m;s=(slice(max(0,int((a[1]-ZO)*2)),int((c[1]-ZO)*2)+1),slice(max(0,int((a[0]-XO)*2)),int((c[0]-XO)*2)+1));return s
if __name__=='__main__':
    # attribution des pixels batis au bâtiment du jeu le plus proche
    own=np.full(BA.shape,-1);best=np.full(BA.shape,-2.5);ks=list(L)
    for n,k in enumerate(ks):
        q=ring(L[k]);s=fen(q,3);d=dans(q,Xg[s],Zg[s]);m=(d>best[s])&BA[s];own[s][m]=n;best[s][m]=d[m]
    # étend l'attribution au sein d'un même morceau
    for _ in range(12):
        z=(own<0)&BA
        for a,b in((0,1),(0,-1),(1,1),(1,-1)):
            r=np.roll(own,b,a);m=z&(r>=0)&(own<0);own[m]=r[m]
    I={}
    for n,k in enumerate(ks):
        q=ring(L[k]);s=fen(q);I[k]=(float(iou(q,own[s]==n,Xg[s],Zg[s])),int((own[s]==n).sum()/4),L[k]['A'],L[k]['a'])
    np.save('own.npy',own.astype('i2'));json.dump(I,open('iou.json','w'));v=np.array([i[0] for i in I.values() if i[2]>30]);print('IoU grands',np.percentile(v,[5,10,25,50,75]).round(2),'< .75:',(v<.75).sum())
    print('sans bati laser',[k for k,i in I.items() if i[1]<4],'\nfaibles releves',[(k,round(i[0],2),i[1:3]) for k,i in I.items() if i[0]<.72 and i[3] and i[1]>=4]);print('faibles non releves',len([k for k,i in I.items() if i[0]<.75 and not i[3] and i[1]>=4]))
    z=(own<0)&BA;lab=comp(z[:, :]) if z.sum()<60000 else None
    if lab is not None:
        c=np.bincount(lab[lab>0]);l=[(i,int(c[i]/4)) for i in range(1,len(c)) if c[i]>=24];print('absents du jeu',len(l),[(n,round(float(Xg[lab==i].mean())),round(float(Zg[lab==i].mean()))) for i,n in sorted(l,key=lambda t:-t[1])[:60]])
