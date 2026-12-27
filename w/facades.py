# facades.txt (relevé à l'œil sur les photos) -> d/facades.json ; numéros : facs.json (bâtiment, côté, longueur, base)
import json,re,sys
F=json.load(open('../facades_ref.json'));out=[]
def bois(h):# les planches sont éclaircies par le shader : teinte assombrie et adoucie
    r=[int(h[i:i+2],16) for i in(0,2,4)];g=sum(r)/3;return '%02x%02x%02x'%tuple(round((v*.72+g*.28)*.68) for v in r)
def mat(k,h):return[k,'#'+(bois(h) if k in'HV' else h)]
for n,l in enumerate(open('../facades.txt',encoding='utf8').read().strip().split('\n')):
    k,m,o=l.split('|');b,e,L,yb=F[int(k)];assert int(k)==n,k
    M=[]
    for t in m.split():
        a=re.fullmatch(r'([PSHV])([0-9a-f]{6})(?:@([\d.]+))?',t);assert a,(k,t);M.append(mat(a[1],a[2])+[float(a[3] or 0)])
    O=[];Z=[]
    for t in filter(None,o.split(';')):
        c=None
        if t[0]=='z':
            a=re.fullmatch(r'z([PSHV])([0-9a-f]{6}):([\d.]+)-([\d.]+):([\d.]+)-([\d.]+)',t);assert a,(k,t);Z.append(mat(a[1],a[2])+[float(x) for x in a.groups()[2:]]);continue
        if '#' in t:t,c=t.split('#');c='#'+c
        h,us=t.split(':');ty=h[0];q=h[1:].split(',')
        for y in[float(x) for x in q[0].split('/')]:
            for u in us.split(','):
                if ty in'bia':
                    a,z=[float(x) for x in u.split('-')];z=min(z,L);O.append([ty,round(a,2),y,round(z-a,2),float(q[1]) if ty=='a' else 0]+([c] if c else []))
                else:w=float(q[2]);O.append([ty,round(float(u)-w/2,2),y,w,float(q[1])]+([c] if c else []))
    out.append([b,e,yb,M,O]+([Z] if Z else []))
json.dump(out,open('site/d/facades.json','w'),separators=(',',':'));print(len(out),'façades')
