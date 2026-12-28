import json,math,os,sys,numpy as np
PR='C:/valberg/projet/';S='C:/valberg/travail/'
XO,ZO,X1,Z1=1960,-1920,3460,-1120
L={}
_s=set(json.load(open(PR+'w/releve/launes_v1.json')))
for _i,_b in enumerate(json.load(open(PR+'w/v8/site/d/plan.json'))['bat'][:2629]):
    _q=np.array(_b['w'],float).reshape(-1,2)[:-1]/100
    if str(_i) in _s or not(XO+20<_q[:,0].min() and _q[:,0].max()<X1-20 and ZO+20<_q[:,1].min() and _q[:,1].max()<Z1-20):continue
    _a=abs((_q[:,0]*np.roll(_q[:,1],-1)-np.roll(_q[:,0],-1)*_q[:,1]).sum()/2);L[str(_i)]=dict(r=_q.ravel().tolist(),q=_i*7919%9973,a=0,A=_a,k=_b['k'],z=_b.get('z',0),p=_b.get('p',0),o=_b.get('o',0),t=_b.get('t',0))
def ring(b):return np.array(b['r']).reshape(-1,2)
