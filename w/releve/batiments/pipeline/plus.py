from pans2 import *
DEB,PTS=2648,[(2995,-1306),(2464,-1492),(2441,-1487),(2996,-1392),(2362,-1467),(3012,-1904),(3140,-1330),(2403,-1507),(2583,-1680)]
R=pickle.load(open('toits2.pkl','rb'));own=np.load('own2.npy').astype('i2');n=len(L);info={}
for x,z in PTS:
    s=(slice(max(0,int((z-ZO)/.5)-40),int((z-ZO)/.5)+40),slice(max(0,int((x-XO)/.5)-40),int((x-XO)/.5)+40));b=np.array(BA[s])&(own[s]<0);c=comp(b);d=np.hypot(Xg[s]-x,Zg[s]-z)+(c==0)*99;i=c.flat[d.argmin()]
    if d.min()>4:print('vide',x,z);continue
    m=c==i;own[s][m]=n;k=str(DEB+len(info));X,Z=Xg[s][m],Zg[s][m];L[k]=dict(r=[X.min()-1,Z.min()-1,X.max()+1,Z.min()-1,X.max()+1,Z.max()+1,X.min()-1,Z.max()+1],q=int(k)*37%9973,a=0,A=m.sum()/4)
    v=nouveau(k,n,own)
    if v is None:print('rien',k);continue
    t=toit(k,rentre(v[0],.38 if v[3]>40 else .25),n,own);
    if not t:own[own==n]=-1;L.pop(k);print('sans toit',x,z);continue
    R[k]=t;info[k]=None;print(k,round(v[3]),t and round(t['ajus'],2),t and len(t['PL']));n+=1
pickle.dump(R,open('toits2p.pkl','wb'));json.dump(info,open('plus.json','w'))
