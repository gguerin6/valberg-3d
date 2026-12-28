# positions recalées d'un retard : lag.py rel releve tau_juillet tau_avril dossier
import sys,datetime;D,H,TJ,TA,OUT=sys.argv[1:6];TJ=float(TJ);TA=float(TA);sys.path.insert(0,H)
from com import *
import os,shutil
N=Net(D+'/net.json');F=json.load(open(D+'/pano.json'));A={o['id']:o for o in json.load(open(D+'/acc.json'))}
T=lambda x:datetime.datetime.fromisoformat(x['properties']['datetime'].replace('Z','+00:00')).timestamp()
S=collections.defaultdict(list)
for x in F:
    if x['id'] in A:x['t']=T(x);x['xz']=np.array(P(*x['geometry']['coordinates'][:2]));S[x['collection']].append(x)
O=[]
for l in S.values():
    l.sort(key=lambda x:x['t']);
    for i,x in enumerate(l):
        o=dict(A[x['id']]);tau=TJ if o['j'] else TA;t=x['t']+tau;k=i
        while k<len(l)-2 and l[k+1]['t']<=t:k+=1
        if tau and k+1<len(l):
            a,b=l[k],l[k+1];dt=b['t']-a['t'];d=np.hypot(*(b['xz']-a['xz']))
            if dt<30 and d<140 and dt>0:
                w=min((t-a['t'])/dt,1.5);p0=l[k-1] if k and a['t']-l[k-1]['t']<30 else None;p3=l[k+2] if k+2<len(l) and l[k+2]['t']-b['t']<30 else None
                ma=(b['xz']-p0['xz'])*dt/(b['t']-p0['t']) if p0 else b['xz']-a['xz'];mb=(p3['xz']-a['xz'])*dt/(p3['t']-a['t']) if p3 else b['xz']-a['xz']
                q=a['xz']*(2*w**3-3*w*w+1)+ma*(w**3-2*w*w+w)+b['xz']*(-2*w**3+3*w*w)+mb*(w**3-w*w);v=a['xz']*(6*w*w-6*w)+ma*(3*w*w-4*w+1)+b['xz']*(-6*w*w+6*w)+mb*(3*w*w-2*w);v=v/(np.hypot(*v) or 1)
                c,s,of,dd,tt=N.near(*q,v);g=1 if tt[0]*v[0]+tt[1]*v[1]>0 else -1
                o.update(x=float(q[0]),z=float(q[1]),c=c,s=round(s,2),d=round(dd,2),g=g,o=round(of*g,2),hd=[float(v[0]),float(v[1])],al=round(abs(tt[0]*v[0]+tt[1]*v[1]),3),dep=round(float(np.hypot(*(q-x['xz']))),1))
        O.append(o)
os.makedirs(OUT,exist_ok=True);json.dump(O,open(OUT+'/acc.json','w'))
for f in('net.json','det.json'):shutil.copy(D+'/'+f,OUT+'/'+f)
