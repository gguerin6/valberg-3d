# bâtiments vus depuis un point : numéro, distance, caps gauche-droite, côtés visibles
import sys;from fac3 import *
sys.path.insert(0,W+'releve');import com
def go(la,lo,h0,h1,rm=70,F=LB):
    x,z=com.P(lo,la);o=[]
    for k,b in F.items():
        if str(k)[0]=='_':continue
        q=np.array(b['r']).reshape(-1,2);e=q-[x,z];d=np.hypot(*e.T)
        if d.min()>rm:continue
        m=q.mean(0)-[x,z];c=math.degrees(math.atan2(m[0],-m[1]))%360;a=[(math.degrees(math.atan2(u,-v))-c+180)%360-180 for u,v in e]
        if (c-h0)%360>(h1-h0)%360:continue
        S=[]
        for i,(p,r,l,D,O) in enumerate(cotes(q)):
            n=np.array([x,z])-(p+r)/2
            if l>2.2 and n@O>0:S.append((round((math.degrees(math.atan2(-n[0],n[1])))%360),i,round(l,1)))
        o.append((d.min(),f"{k} A{b['A']} d{d.min():.0f} [{(c+min(a))%360:.0f}..{(c+max(a))%360:.0f}] côtés(cap,n,l) {sorted(S)}"))
    print(f'== {x:.0f},{z:.0f}');[print(' ',t) for _,t in sorted(o)]
if __name__=='__main__':
    for a in sys.argv[1:]:go(*map(float,a.split(',')))
