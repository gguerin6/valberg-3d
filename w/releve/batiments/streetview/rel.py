# rel.py sv.txt : relevés en pixels -> lignes facades_*.txt
# @ la,lo,hd,pt   puis   id opts|mats|i[{x0 x1 yb hb yt ht}|(dx,dy)]: t x1 y1 x2 y2 [#c]; =brut; ... |
import re,sys;FI_=sys.argv[1];sys.argv=sys.argv[:1]
exec(open('pj.py',encoding='utf8').read().split('for arg in')[0])
cam_=None;out=[]
for l in open(FI_,encoding='utf8'):
    l=l.strip()
    if not l or l[0]=='#':continue
    if l[0]=='@':
        la,lo,hd,pt=map(float,l[1:].split(','));p=loc(la,lo);y=sol(*p)+2.5;continue
    H,M,*S=[t.strip() for t in l.split('|')];k=H.split()[0].lstrip('+')
    b=LB[k];q=np.array(b['r']).reshape(-1,2);C=cotes(q);R=[H,M]
    for s in S:
        if not s:continue
        t,corps=s.split(':',1);m=re.match(r'(\d+)\s*(\{.*\}|\(.*\))?((?:,\d+)*)\s*(.*)',t);i=int(m[1]);mod=m[2] or '';sup=m[3];ex=m[4]
        a,r,L,d,o=C[i];g0=min(sol(*(a+(r-a)*u+o*.6)) for u in(0,.25,.5,.75,1))
        if mod[:1]=='{':
            X0,X1,YB,HB,YT,HT=map(float,mod[1:-1].split());inv=lambda x,Y:((x-X0)/(X1-X0)*L,HB+(YB-Y)/(YB-YT)*(HT-HB))
        else:
            dx,dy=map(float,mod[1:-1].split(',')) if mod else(0,0)
            def inv(x,Y):
                h=math.radians(hd);t=math.radians(pt);f=np.array([math.sin(h),-math.cos(h)]);rr=np.array([math.cos(h),math.sin(h)]);X=(x+dx-363)/272;U=(272-Y-dy)/272
                F_=math.cos(t)-U*math.sin(t);V=math.sin(t)+U*math.cos(t);D=f*F_+rr*X;n=o;s_=((a-p)@n)/(D@n);Pp=p+D*s_
                u=L-(Pp-a)@d;return (u,y+V*s_-g0)
        # d = sens du contour ; vu de dehors la gauche est a si inversé
        O=[]
        for e in re.sub(r'\s=',';=',' '+corps).split(';'):
            e=e.strip()
            if not e:continue
            if e[0] in '=EF':O.append(e.lstrip('='));continue
            z=e.split();ty=z[0];x1,y1,x2,y2=map(float,z[1:5]);c=z[5] if len(z)>5 else ''
            P=[inv(x,Y) for x in(x1,x2) for Y in(y1,y2)];us=[min(P[0][0],P[2][0]),max(P[1][0],P[3][0])]
            u0=(P[0][0]+P[1][0])/2;u1=(P[2][0]+P[3][0])/2;u0,u1=min(u0,u1),max(u0,u1)
            if mod[:1]!='{' :u0,u1=u0,u1
            h1=(P[0][1]+P[2][1])/2;h0=(P[1][1]+P[3][1])/2;w=min(u1-u0,L-.3);h0=max(0,h0)
            u=min(max((u0+u1)/2,w/2+.15),L-w/2-.15)-w/2;ht=h1-h0
            if ty in'bi' and len(ty)==1:O.append(f'{ty}{u:.1f},{h0:.1f},{w:.1f}{c}')
            else:O.append(f'{ty}{u:.1f},{h0:.1f},{max(.4,w):.1f},{max(.4,ht):.1f}{c}')
        R.append(f'{i}{sup}:'+' '.join(([ex] if ex else [])+O))
    out.append('|'.join(R))
print('\n'.join(out))
