from fac3 import *
sys.path.insert(0,W+'releve');import com
NT=com.Net(W+'releve/reseau.json')
def inv(x,z):X=x/com.K+com.cx;Y=-z/com.K+com.cy;return math.degrees(2*math.atan(math.exp(Y/com.R))-math.pi/2),math.degrees(X/com.R)
T=[]
for k,b in LB.items():
    if b.get('a') or b['A']<34 or 'T' not in b:continue
    q=np.array(b['r']).reshape(-1,2);c=q.mean(0);B=[]
    for i,s in enumerate(NT.C):
        S=NT.S[i];d=np.hypot(s[:,0]-c[0],s[:,1]-c[1])
        if d.min()>140:continue
        for u in np.arange(0,S[-1],4):
            p,_=NT.at(i,u);p=np.array(p[:2]);D=float(np.hypot(*(p-c)))
            if not 7<D<62:continue
            v=np.mean([libre(p[0],p[1],q[j]*.8+c*.2+(p-c)/D*1.) for j in range(len(q))])
            B.append((v/(1+abs(D-19)/16),D,v,p,NT.W[i]))
    if not B:continue
    B.sort(key=lambda t:-t[0]);s,D,v,p,w=B[0]
    if s<.12:continue
    hd=math.degrees(math.atan2(c[0]-p[0],-(c[1]-p[1])))%360;la,lo=inv(*p);TT=Toit(b['T']);h=max(TT.y(*r) for r in q)-sol(*p)
    # côtés vus, de gauche à droite
    E=[]
    for i,(a,r,l,d,o) in enumerate(cotes(q)):
        m=(a+r)/2
        if l>2.2 and (p-m)@o/np.hypot(*(p-m))>.2:E.append((round((math.degrees(math.atan2(m[0]-p[0],-(m[1]-p[1])))-hd+180)%360-180),i,round(l,1)))
    E.sort();T.append(dict(k=k,A=b['A'],D=round(D),v=round(float(v),2),x=round(float(p[0])),z=round(float(p[1])),la=round(la,6),lo=round(lo,6),hd=round(hd),h=round(h,1),E=E))
T.sort(key=lambda t:(t['x']//150,t['z']));json.dump(T,open('sv.json','w'));print(len(T))
for t in T:print(t['k'],t['A'],'d',t['D'],t['x'],t['z'],'hd',t['hd'],t['E'])
