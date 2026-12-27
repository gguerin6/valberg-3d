import json,math,numpy as np,sys,collections as C
exec(open('/home/claude/w/pose.py').read().split("NA=512")[0])
A=json.load(open('/home/claude/w/osm/pano.json'));g=C.defaultdict(list)
for x in A:g[x['collection']].append((x['properties']['datetime'],(mx(x['geometry']['coordinates'][0])*K,my(x['geometry']['coordinates'][1])*K),x['id']))
TR={}
for l in g.values():
    l.sort()
    for i,b in enumerate(l):
        a=l[max(0,i-1)];e=l[min(len(l)-1,i+1)];dx,dy=e[1][0]-a[1][0],e[1][1]-a[1][1];TR[b[2]]=(math.degrees(math.atan2(dx,dy)),math.hypot(dx,dy),math.dist(b[1],e[1]),math.dist(a[1],b[1]))
json.dump(TR,open('/home/claude/w/osm/tr.json','w'))
if __name__=='__main__':
    O=[o for o in json.load(open(sys.argv[1])) if 'res' in o];r=[]
    S={s['id']:s for s in json.load(open('/home/claude/w/osm/sel.json'))}
    for o in O:
        t=TR[o['id']]
        if o['res']<1.1:h=t[0]*rad if 0 else t[0]*math.pi/180;r.append((o['t'][:10],o['d'][0]*math.sin(h)-o['d'][1]*math.cos(h),o['d'][0]*math.cos(h)+o['d'][1]*math.sin(h),(math.degrees(o['yaw'])-t[0]+540)%360-180,t[1],o['pt']/math.pi*180,o['rl']/math.pi*180,t[2],o['d'][2],S[o['id']]['az']))
    print(len(O),len(r))
    for d in sorted(set(q[0] for q in r)):
        a=np.array([q[1:] for q in r if q[0]==d]);a=a[a[:,3]>8]
        if len(a):print(d,len(a),'avance',np.percentile(a[:,0],[10,25,50,75,90]).round(1),'latéral',np.percentile(a[:,1],[10,50,90]).round(1),'lacet-trajet',np.percentile((a[:,2]+360)%360,[10,25,50,75,90]).round(0),'tang',np.percentile(a[:,4],[10,50,90]).round(1),'roulis',np.percentile(a[:,5],[10,50,90]).round(1),'dz',np.percentile(a[:,7],[10,50,90]).round(1),'avance/vitesse',np.polyfit(a[:,6],a[:,0],1).round(2))
