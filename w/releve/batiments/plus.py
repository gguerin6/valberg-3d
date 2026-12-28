from pans2 import *
R=pickle.load(open('toits2_0.pkl','rb'));own=np.load('own2.npy').astype(int);n=int(own.max())+1;n=max(n,len(L));IX={k:i for i,k in enumerate(L)};new=2629;info={}
def bloc(k,m,src):
    global n
    own[m]=n;x,z=Xg[m],Zg[m];r=[x.min()-1,z.min()-1,x.max()+1,z.min()-1,x.max()+1,z.max()+1,x.min()-1,z.max()+1];L[k]=dict(L[src],r=r) if src else dict(r=[float(v) for v in r],q=int(k)*37%9973,a=0);v=nouveau(k,n,own)
    if v is None:print(k,'rien');return
    N={k:v};t=un(k,n,own,N);R[k]=t;print(k,src,'aire',round(v[3]),'ajust',t and round(t['ajus'],2),len(t['PL']) if t else 0);n+=1
def coupe(k,lignes):# lignes : (point, normale) ; bloc = nombre de lignes dépassées
    global new
    m=own==IX[k];c=np.zeros(own.shape,int)
    for (x,z),(a,b) in lignes:c+=((Xg-x)*a+(Zg-z)*b>0)
    for i in range(len(lignes)+1):
        s=m&(c==i)
        if i==0:q=k
        else:q=str(new);new+=1;info[q]=k
        bloc(q,s,k)
coupe('36',[((1680,-858),(.05,1)),((1676,-843),(-.1,1))]);coupe('2516',[((1654.5,-780.5),(.77,-.64))])
B0=(BA>.5)&(own<0)
for x,z in[(1463,-1136),(1155,-917),(1324,-571),(1512,-755),(1130,-778),(502,-400),(547,-387)]:
    s=(slice(max(0,int((z+1440)/.5)-40),int((z+1440)/.5)+40),slice(max(0,int((x-480)/.5)-40),int((x-480)/.5)+40));c=comp(B0[s]);d=np.hypot(Xg[s]-x,Zg[s]-z)+(c==0)*99;i=c.flat[d.argmin()];m=np.zeros(own.shape,bool);m[s]=c==i
    if d.min()>4:print('vide',x,z);continue
    k=str(new);new+=1;info[k]=None;bloc(k,m,None)
pickle.dump(R,open('toits2.pkl','wb'));json.dump(info,open('plus.json','w'));np.save('own3.npy',own.astype('i2'));print(info)
