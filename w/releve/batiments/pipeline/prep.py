import json,os,re,shutil,numpy as np
S='C:/valberg/travail/';PR='C:/valberg/projet/'
P=json.load(open(PR+'w/v8/site/d/plan.json'))['bat'];LA=set(json.load(open(PR+'w/v8/site/d/launes.json')))
Q={str(i):np.array(b['w'],float).reshape(-1,2)[:-1]/100 for i,b in enumerate(P[:2629]) if 'w' in b}
A=dict(launes=(480,-1440,2030,-180),valberg=(-2060,-2220,-300,-560),beuil=(1960,-1920,3460,-1120))
dans=lambda q,b,m:b[0]+m<q[:,0].min() and q[:,0].max()<b[2]-m and b[1]+m<q[:,1].min() and q[:,1].max()<b[3]-m
ex={k:n for k,q in Q.items() if k not in LA for n,b in A.items() if dans(q,b,20)};print('laissés exprès dans les bourgs',len(ex),ex)
Z=dict(h1=(-3650,-4000),h2=(2520,-1720),h3=(-2160,-2260),h4=(1890,-750),h5=(-4780,-850),h6=(400,-1250),h7=(2760,-3020))
pris=set(ex)|LA;out={}
for z,(x,y) in Z.items():
    b=(x,y,x+1450,y+1450);K=[k for k,q in Q.items() if k not in pris and dans(q,b,8)];pris|=set(K);out[z]=K
    d=S+z+'/';os.makedirs(d,exist_ok=True)
    for f in os.listdir(S+'be'):
        if f.endswith('.py'):
            s=open(S+'be/'+f,encoding='utf8').read().replace('BX=(1960,3460,-1920,-1120)',f'BX=({x},{x+1450},{y},{y+1450})').replace('XO,ZO,X1,Z1=1960,-1920,3460,-1120',f'XO,ZO,X1,Z1={x},{y},{x+1450},{y+1450}').replace('toits_beuil',f'toits_{z}')
            if f=='base.py':
                s=re.sub(r"_s=set\(.*\)\n",f"_s=set(json.load(open(S+'zones.json'))['{z}'])\n",s);s=re.sub(r"    if str\(_i\) in _s or not\(.*\):continue","    if str(_i) not in _s:continue",s)
            open(d+f,'w',encoding='utf8').write(s)
    print(z,len(K))
json.dump(out,open(S+'zones.json','w'));print('total',sum(map(len,out.values())))
