# Shared edge loops across the palm, finger webs and thumb saddle.
def palm(s,c,rows):
    def weight(z):
        if z>.851:return mix('hand'+c,'fingers'+c,(.894-z)/.034)
        return mix('fingers'+c,'fingertips'+c,(.845-z)/.027)
    def pt(i,j):return rows[j][(s*i)%28]
    # Open a window in the thenar eminence. Bridge it to the thumb.
    cut={pt(i,j) for i in range(-5,0) for j in range(1,5)}
    cursor=len(UV)
    for f in reversed(range(len(F))):
        end=cursor;cursor-=len(F[f])
        if set(F[f])<=cut:
            del F[f],smooth[f],UV[cursor:end]
    base=[pt(i,1) for i in range(-5,-1)]+[pt(-1,j) for j in range(1,4)]+[pt(i,4) for i in range(-1,-5,-1)]+[pt(-5,j) for j in range(4,1,-1)]
    thumb_start=len(V)
    old=base
    D=Vec((.57,-.53,-.63)).normalized()
    e1=Vec((.41,.84,-.32));e1=(e1-D*D.dot(e1)).normalized()
    for j,(x,y,z,rad) in enumerate([(94,500,909,16),(101,495,900,14),(106,493,891,12.7),(109,493,884,12),(111,494,879,12.1),(112,495,875,11),(113,497,868,10.6),(113,499,862,9.3),(113,500,859,7),(113,501,857,4),(113,501,856,1.8)]):
        row=[]
        axis=D.lerp(Vec((.04,.26,-.96)),min(1,j/6)).normalized()
        e2=axis.cross(e1).normalized();e1=e2.cross(axis)
        for i in range(14):
            angle=(i-2)*pi/7-pi/2
            q=Vec((x,y,z))+rad*(e1*cos(angle)+e2*sin(angle))
            p=(q.x*.001,s*q.y*.001,q.z*.001)
            row.append(put(p,'hand'+c))
        join(old[::s],row[::s],S,j/11,(j+1)/11)
        old=row
    face(old[::s],S)
    thumb_end=len(V)
    # Dorsal and palmar rail, equidistant along the knuckles
    for j in range(3):
        for i in range(1,14):
            f=(i-1)/12
            x=.103-.081*f
            for sign in (-1,1):
                ix=pt(sign*i,j);p=Vec(V[ix])
                off=sin(pi*f)**.52
                knuckle=sin((i-1)*pi/3)**2
                y=.532-.005*(2*f-1)**2+sign*(.007+.005*off+.0028*knuckle)
                q=Vec((x,s*(y-.006*j),.88+.009*f**3+.0015*knuckle+.012*j))
                if ix not in cut:V[ix]=tuple(p.lerp(q,[1,.69,.19][j]))
    for i in [0,14]:
        ix=pt(i,0)
        V[ix]=(.105 if not i else .02,s*.527,.88 if not i else .89)
    mid=[pt(0,0)]
    for i in range(1,4):
        mid.append(put((.103-.02025*i,s*(.534-.002*(i-2)**2),.868+.001*(i-1)**2),weight(.869)))
    mid.append(pt(14,0))
    for i,(l,r) in enumerate([(.078,.0098),(.086,.0101),(.079,.0095),(.063,.0083)]):
        start=i*3+1
        old=[mid[i]]+[pt(start+j,0) for j in range(4)]+[mid[i+1]]+[pt(-start-j,0) for j in range(3,-1,-1)]
        x=.093-i*.02025;z=.88+.006*(i==3)
        def axis(t):return x+(1.3-i)*.0037*t+.004*t*t,.532-.002*(i-1)**2+.035*t-(.031+.005*i)*t**2.5
        for j,(t,rr) in enumerate([(.185,1.02),(.25,.97),(.34,.93),(.4,1),(.45,1.018),(.5,.97),(.58,.908),(.65,.87),(.709,.945),(.755,.92),(.805,.876),(.89,.84),(.94,.775),(.975,.59),(1,.28)]):
            xx,y=axis(t);row=[]
            for h in range(10):
                a=pi*h/5
                q=(xx+r*rr*signed(cos(a),.92),s*(y+r*rr*signed(sin(a),.95)),z-l*t)
                row.append(put(q,weight(q[2])))
            join(row[::s],old[::s],S,1-(j+1)/16,1-j/16)
            old=row
        face(old[::-s],S)
        prev=None
        for t,wd,rad in [(.79,.25,.88),(.808,.49,.87),(.88,.585,.855),(.938,.53,.76),(.949,.32,.716)]:
            xx,y=axis(t);row=[]
            for j in range(-3,4):
                u=wd*j/3
                row.append(put((xx+r*u,s*(y+r*(rad-.54*u*u)+.00061),z-l*t),weight(z-l*t)))
            if prev:
                for m in range(6):face([prev[m],prev[m+1],row[m+1],row[m]][::s],lip)
            prev=row
    # Relax the shared one-ring vertices, respecting the wrist and nail beds
    adj={}
    for f in F:
        for i,v in enumerate(f):
            if v>=rows[0][0] and .858<V[v][2]<.949:
                adj.setdefault(v,set()).update([f[i-1],f[(i+1)%len(f)]])
    for step in range(3):
        delta={}
        for ix,links in adj.items():
            p=Vec(V[ix]);t=.48 if p.z>.869 else .18
            delta[ix]=tuple(p.lerp(sum((Vec(V[q]) for q in links),Vec())/len(links),t))
        for ix,p in delta.items():V[ix]=p;weights[ix]=weight(p[2]) if not thumb_start<=ix<thumb_end else {'hand'+c:1.}
    cursor=0
    for f in F:
        n=len(f)
        if min(f)>=rows[0][0] and max(V[q][2] for q in f)<.957 and min(V[q][2] for q in f)>.85 and UV[cursor][1]<1536:
            # Local planar charts for creases and veins, one per side
            q0,q1,q2=(Vec(V[ix]) for ix in f[:3])
            side=1 if (q1-q0).cross(q2-q0).y*s>0 else 0
            uv=[(18+240*side+1850*V[q][0],1550+2700*(V[q][2]-.85)) for q in f]
            if abs((uv[1][0]-uv[0][0])*(uv[2][1]-uv[0][1])-(uv[1][1]-uv[0][1])*(uv[2][0]-uv[0][0]))>.01:
                UV[cursor:cursor+n]=uv
        cursor+=n

