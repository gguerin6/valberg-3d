import sys,json,numpy as np
from PIL import Image
from base import *
from toit import dans
z=sys.argv[1];CL=np.array(Image.open('classe.png'));H,W=CL.shape[:2];BA=(CL==[180,20,20]).all(-1)
Xg=np.broadcast_to((np.arange(W)*.5+XO+.25).astype('f4'),(H,W));Zg=np.broadcast_to((np.arange(H)*.5+ZO+.25).astype('f4')[:,None],(H,W))
# bâtiments déjà faits : leur emprise n'est plus à prendre
for k,b in json.load(open(PR+'w/v8/site/d/launes.json')).items():
    if k in L or 'r' not in b:continue
    q=np.array(b['r']).reshape(-1,2);a=q.min(0)-2;c=q.max(0)+2
    if c[0]<XO or c[1]<ZO or a[0]>X1 or a[1]>Z1:continue
    s=(slice(max(0,int((a[1]-ZO)*2)),max(0,int((c[1]-ZO)*2)+1)),slice(max(0,int((a[0]-XO)*2)),max(0,int((c[0]-XO)*2)+1)))
    if BA[s].size:BA[s]&=dans(q,Xg[s],Zg[s])<-.6
# toit bien présent au laser mais mal classé : pris d'après sa hauteur
FORCE={'1164','222','226','1761','2506','1593'};MS=np.load('MNS.npy',mmap_mode='r');MT=np.load('MNT.npy',mmap_mode='r')
for k in FORCE&set(L):
    q=ring(L[k]);a=q.min(0)-4;c=q.max(0)+4;s=(slice(int((a[1]-ZO)*2),int((c[1]-ZO)*2)+1),slice(int((a[0]-XO)*2),int((c[0]-XO)*2)+1));m=(dans(q,Xg[s],Zg[s])>-1.2)&(MS[s]-MT[s]>1.8);print('forcé',k,m.sum()/4,L[k]['A']);BA[s]|=m
np.save('BA.npy',BA);np.save('Xg.npy',Xg);np.save('Zg.npy',Zg)
M=np.load('MNT.npy');h,w=H//2,W//2;g=M[:h*2,:w*2].reshape(h,2,w,2).mean((1,3));p=np.pad(g,((1,0),(1,0)),mode='edge');n=(p[:-1,:-1]+p[1:,:-1]+p[:-1,1:]+p[1:,1:])/4
b=int(n.min()//100*100);print('trop haut',(n-b>=655).sum());np.savez_compressed(PR+f'w/releve/sol_{z}.npz',s=(np.clip(n-b,0,655)*100).round().astype('u2'),b=b);print(z,'sol',n.min(),n.max(),b,BA.sum())
