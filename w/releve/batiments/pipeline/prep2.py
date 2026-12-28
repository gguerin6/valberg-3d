import json,os,re,numpy as np
S='C:/valberg/travail/';PR='C:/valberg/projet/'
P=json.load(open(PR+'w/v8/site/d/plan.json'))['bat'];L=json.load(open(PR+'w/v8/site/d/launes.json'));LA=set(L)|set(map(str,L['_f']))
Q={str(i):np.array(b['w'],float).reshape(-1,2)[:-1]/100 for i,b in enumerate(P[:2629]) if str(i) not in LA}
T=1450;ks=list(Q);lo=np.array([Q[k].min(0) for k in ks]);hi=np.array([Q[k].max(0) for k in ks]);r=set(range(len(ks)));Z={};out=json.load(open(S+'zones.json'));out={k:v for k,v in out.items() if int(k[1:])<8};n=8
while r:
    I=np.array(sorted(r));b=None
    for i in I:
        for j in I:
            if abs(lo[j,0]-lo[i,0])>T:continue
            x=np.floor(lo[i,0])-12;y=np.floor(lo[j,1])-12;m=(lo[I,0]>=x+10)&(hi[I,0]<x+T-10)&(lo[I,1]>=y+10)&(hi[I,1]<y+T-10)
            if b is None or m.sum()>b[0]:b=(m.sum(),int(x),int(y),I[m])
    z=f'h{n}';n+=1;Z[z]=(b[1],b[2]);out[z]=[ks[i] for i in b[3]];r-=set(b[3].tolist())
json.dump(out,open(S+'zones.json','w'));json.dump(Z,open(S+'zxy.json','w'))
for z,(x,y) in Z.items():
    d=S+z+'/';os.makedirs(d,exist_ok=True)
    for f in os.listdir(S+'be'):
        if not f.endswith('.py'):continue
        s=open(S+'be/'+f,encoding='utf8').read().replace('BX=(1960,3460,-1920,-1120)',f'BX=({x},{x+T},{y},{y+T})').replace('XO,ZO,X1,Z1=1960,-1920,3460,-1120',f'XO,ZO,X1,Z1={x},{y},{x+T},{y+T}').replace('toits_beuil',f'toits_{z}')
        if f=='base.py':
            s=re.sub(r"_s=set\(.*\)\n",f"_s=set(json.load(open(S+'zones.json'))['{z}'])\n",s);s=re.sub(r"    if str\(_i\) in _s or not\(.*\):continue","    if str(_i) not in _s:continue",s)
        if f=='mns.py':
            s=s.replace("def go(a):","from base import L as _L,ring as _r\nU=set()\nfor _b in _L.values():\n    _q=_r(_b);_a=_q.min(0)-12;_c=_q.max(0)+12\n    U|={(i,j) for i in range(int(max(0,_a[0]-BX[0])//250),int((_c[0]-BX[0])//250)+1) for j in range(int(max(0,_a[1]-BX[2])//250),int((_c[1]-BX[2])//250)+1) if i<6 and j<6}\ndef go(a):")
            s=s.replace("N=[(k,i,j) for k in'ST' for i in range(-(-W//T)) for j in range(-(-H//T))]","N=[(k,i,j) for k in'ST' for i,j in sorted(U)]").replace("A=np.zeros((H,W),'f4')","A=np.full((H,W),np.nan,'f4')").replace("np.save(f'MN{k}.npy',A);print(k,A.shape,np.nanmin(A),np.nanmax(A),np.isnan(A).sum())","mn=np.nanmin(A);print(k,len(U),mn,np.nanmax(A));A[np.isnan(A)]=mn;np.save(f'MN{k}.npy',A)");assert 'sorted(U)' in s and 'mn=np' in s
        if f in('cls.py','orth.py'):
            a=s;s=re.sub(r"\[\(i,j\) for i in range\(.*?\) for j in range\(.*?\)\)\]","sorted(U)",s);assert s!=a,f
        open(d+f,'w',encoding='utf8').write(s)
    print(z,x,y,len(out[z]))
