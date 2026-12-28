import json,math,os,sys,numpy as np
PR='C:/valberg/projet/';S='C:/valberg/travail/'
sys.path.insert(0,S);from com import P,Net
L=json.load(open(PR+'w/releve/launes_v1.json'));A=json.load(open(S+'lagf/acc.json'));NT=Net(PR+'w/releve/reseau.json')
BB=(575,1936,-1335,-277)
A=[o for o in A if BB[0]-60<o['x']<BB[1]+60 and BB[2]-60<o['z']<BB[3]+60]
def ring(b):return np.array(b['r']).reshape(-1,2)
SEG=[];SB=[]
for k,b in L.items():
    q=ring(b)
    for i in range(len(q)):SEG.append((*q[i],*q[(i+1)%len(q)]));SB.append(k)
SEG=np.array(SEG);SB=np.array(SB)
def libre(o,p,k):# aucun autre batiment entre la photo et le point
    a=np.array([o['x'],o['z']]);d=p-a;D=np.hypot(*d);e=SEG[:,2:]-SEG[:,:2];w=SEG[:,:2]-a;c=d[0]*e[:,1]-d[1]*e[:,0]
    with np.errstate(all='ignore'):t=(w[:,0]*e[:,1]-w[:,1]*e[:,0])/c;u=(w[:,0]*d[1]-w[:,1]*d[0])/c
    h=(t>.01)&(t<1-.25/D)&(u>=0)&(u<=1);return not h.any()
