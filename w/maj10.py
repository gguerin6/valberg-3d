import os,re
os.chdir('/home/claude/w')
# végétation plus légère
s=open('place.py').read()
if 'def tige2' not in s:
    s=s.replace("exec(open('/home/claude/w/place_b.py')","""def tige2(p,az,inc,L,r0,lv,t,feu=0,m=BK,cb=.13):
    P=[np.array(p,float)];n=max(2,int(L/(.24 if L<1 else .46)));d=np.array([math.cos(az)*math.sin(inc),math.cos(inc),math.sin(az)*math.sin(inc)]);dr=rng.normal(0,.06,3);kk=1+rng.normal(0,.12)
    for i in range(n):d=d+rng.normal(0,cb*1.25,3)+dr*.5+[0,.06,0];d/=np.linalg.norm(d);P.append(P[-1]+d*L/n)
    r=np.linspace(r0,r0*.35,n+1);tube(P,r,6 if r0>.03 else 4 if r0>.012 else 3,m,tuple(c*kk for c in t),1.2 if r0>.012 else .8)
    if lv>0:
        for i in range(max(1,int(n*.3)),n+1):
            for _ in range(2 if L>1.6 else 1):tige2(P[i],az+rng.normal(0,1.3),min(1.3,.3+abs(rng.normal(.4,.3))),L*(.28+.22*rng.random())*(1-.3*i/n),max(.0028,r[i]*.5),lv-1,t,feu,m,cb*1.1)
    if feu and lv<=1:
        for _ in range(rng.poisson(feu)):feuille(P[rng.integers(1,n+1)]+rng.normal(0,.03,3),.02+.013*rng.random(),[h('#86623f'),h('#96703f'),h('#6e4c33')][rng.integers(3)])
P0.tige=tige2
exec(open('/home/claude/w/place_b.py')""",1);open('place.py','w').write(s)
# assemblage de la place + format compact (images PNG d'octets)
e=open('emballe.py').read()
i=e.index("g=np.load('/home/claude/w/osm/lg_sun.npy')");j=e.index("n=len(Q);pos=")
tail='''
def compact(S,nom,Q,R,AW,AH,O,sc,of,extra):
    n=len(Q);u=lambda a:np.round(a).astype(np.int64)
    pos=u((np.array([q[0] for q in Q])-O+of)*sc).reshape(n,12);assert pos.min()>=0 and pos.max()<65536,(pos.min(),pos.max())
    tu=np.array([q[3] for q in Q],float).reshape(n,4,2);mt=np.array([q[1] for q in Q]);tu-=np.where((mt==12)[:,None,None],0,np.floor(tu.min(1,keepdims=True)));tu=u(np.clip(tu,0,32)*2000).reshape(n,8);col=np.array([[int(np.clip(c,0,1)*255) for c in q[2]]+[q[1]] for q in Q],np.uint8)
    for a,k in((pos,3),(tu,2)):a[:,k:]-=np.tile(a[:,:k],a.shape[1]//k-1)
    B=[]
    for a in(pos,tu,R.astype(np.int64)):
        a=a%65536
        for c in range(a.shape[1]):B+=[(a[:,c]&255).astype(np.uint8),(a[:,c]>>8).astype(np.uint8)]
    B+=[col[:,c] for c in range(4)];b=np.concatenate(B);W=2048;b=np.pad(b,(0,-len(b)%W)).reshape(-1,W);cv2.imwrite(S+nom+'.png',b,[cv2.IMWRITE_PNG_COMPRESSION,9])
    json.dump(dict(n=n,o=list(map(float,O)),aw=AW,ah=AH,s=sc,f=of,**extra),open(S+nom+'.json','w'),separators=(',',':'));print({f:os.path.getsize(S+f)//1000 for f in(nom+'.png',nom+'.json')})
'''
# maison : mêmes données, format compact
if 'def compact' not in e:
    e2=e[:j]+tail+"c=np.load('/home/claude/w/osm/cour.npz');compact(S,'paire',Q,R,AW,AH,O,1000,32,dict(g=dict(x=c['x'].round(3).tolist(),z=c['z'].round(3).tolist(),y=c['y'].round(3).ravel().tolist())))\n"
    p=e[:i].replace("from paire import Q,GL","from place import Q,GL").replace("from orient import","from orient2 import").replace("atlas_p.pkl","atlas_q.pkl").replace("np.array([1500.,1550.,-1010.])","np.array([1598.,1553.,-982.])").replace("osm/lm_","osm/qlm_").replace("pl_a.webp","ql_a.webp").replace("pl_s.webp","ql_s.webp")
    p+='''from solp import masques,gx,gz,Yn
g=np.load('/home/claude/w/osm/qlg_sun.npy')[...,0]/(E0*s[1]);ga=cv2.GaussianBlur(np.load('/home/claude/w/osm/qlg_ind.npy')+np.load('/home/claude/w/osm/qlg_sky.npy'),(0,0),1.8);tr=cv2.dilate((ga.sum(2)<.10).astype(np.uint8),np.ones((7,7)))>0;ok=(~tr).astype(np.float32);bl=lambda q:cv2.GaussianBlur(q*(ok if q.ndim==2 else ok[...,None]),(0,0),14)/((lambda d:d if q.ndim==2 else d[...,None])(cv2.GaussianBlur(ok,(0,0),14)+1e-4));g=np.where(tr,bl(g.astype(np.float32)),g);ga=np.where(tr[...,None],bl(ga),ga)
cv2.imwrite(S+'qg.webp',np.dstack([enc(ga)[...,2],enc(ga)[...,0],(np.clip(g,0,1)*255).astype(np.uint8)]),[64,90]);a,b_=masques();cv2.imwrite(S+'qm.webp',(np.vstack([a,b_])[...,::-1]*255).clip(0,255).astype(np.uint8),[64,84])
'''+tail+'''y=np.round((Yn-1540)*1000).astype('<u2');compact(S,'place',Q,R,AW,AH,O,500,64,dict(g=dict(x0=float(gx[0]),z0=float(gz[0]),st=float(gx[1]-gx[0]),nx=len(gx),nz=len(gz),y=base64.b64encode(y.tobytes()).decode())))
print({f:os.path.getsize(S+f)//1000 for f in('ql_a.webp','ql_s.webp','qg.webp','qm.webp')})
'''
    open('emballe2.py','w').write(p);open('emballe.py','w').write(e2)
