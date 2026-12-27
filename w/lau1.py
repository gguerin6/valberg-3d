import pickle,sys
src=open('/home/claude/w/fac2.py').read().split("def jobs(")[0].replace("CM,VM,LM=.13,.3,.4","CM,VM,LM=.2,.3,.4")
exec(src)
exec("def jobs("+open('/home/claude/w/fac2.py').read().split("def jobs(")[1].split("if __name__")[0])
import fac2
P=loadposes();x0,z1=AP(6.9572,44.0845);x1,z0=AP(6.9742,44.0940)
P=[p for p in P if x0-60<p['X']<x1+60 and z0-60<p['Z']<z1+60 and os.path.exists(f"hd/{p['id']}.jpg")]
J=jobs(P,(x0,x1,z0,z1));print(len(P),'photos',len(J),'murs')
def pick(a):
    bi,ei,p,q,yb,yt,n,L,cand,ring,yR=a;best=[]
    for o in cand:
        dx,dz=o['X']-(p[0]+q[0])/2,o['Z']-(p[1]+q[1])/2;d=math.hypot(dx,dz);c=(dx*n[0]+dz*n[1])/d
        if c<.24 or d<4.5:continue
        V_=vis(o,p,q,yb,yt);v=V_.mean()
        if v<.42:continue
        best.append((v**1.5*min(60,2210/d*c**.5)*(.4+o['inl']),o,V_))
    best.sort(key=lambda t:-t[0]);best=[(lambda o2:(s*(.25+o2.get('loc',.3)),o2,V_))(localpose(o,bi,ring)) for s,o,V_ in best[:6]];best=[t for t in best if t[1].get('loc',0)>.45];best.sort(key=lambda t:-t[0])
    return (a[:8]+(ring,),[(s,o) for s,o,_ in best[:2]]) if best else None
if __name__=='__main__':
    with Pool(2) as p:R=[r for r in p.imap(pick,J,8) if r]
    R=[r for r in R if r[1][0][0]>4];print(len(R),'murs retenus',len({r[0][0] for r in R}),'bâtiments');pickle.dump(R,open('osm/l1.pkl','wb'))
    # rendu HD
    by={}
    for k,(a,b) in enumerate(R):by.setdefault(b[0][1]['id'],[]).append(k)
    out={}
    for id_,ks in by.items():
        im=cv2.imread(f'hd/{id_}.jpg');h_,w_=im.shape[:2]
        for k in ks:
            (bi,ei,p,q,yb,yt,n,L,ring),b=R[k];o=b[0][1];pp=min(48,2210/max(4,math.hypot(o['X']-(p[0]+q[0])/2,o['Z']-(p[1]+q[1])/2))*1.2);mg=1.0
            w=int((L+2*mg)*pp);h=int((yt-yb+1.6)*pp);u=(np.arange(w)+.5)/pp-mg;v=yt+1-(np.arange(h)+.5)/pp;U,Vv=np.meshgrid(u,v);d=(q-p)/L;X=p[0]+d[0]*U;Z=p[1]+d[1]*U
            a,e=proj(o,X,Vv,Z);s=w_/2048;f=cv2.remap(im,((a+.5)*s-.5).astype(np.float32),((e+.5)*s-.5).astype(np.float32),cv2.INTER_AREA if 0 else cv2.INTER_LINEAR,borderMode=cv2.BORDER_WRAP)
            out[(bi,ei)]=dict(im=f,pp=pp,L=L,yb=yb,yt=yt,mg=mg,s=b[0][0],o=o,p=p,q=q)
    pickle.dump(out,open('osm/l_hd.pkl','wb'));print(len(out))
