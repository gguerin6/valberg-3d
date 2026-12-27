# pistes damées (emprises OSM + couloirs sans arbres), pylônes, gares, canons
import os
exec(open('/home/claude/w/prep1.py').read().split("MNT=np.load")[0])
import shapely
from shapely.geometry import LineString
S='/home/claude/w/v8/site/d/';J=json.load(open('/home/claude/w/osm/o.json'))['elements']
G2=lambda e:[[p['lon'],p['lat']] for p in e['geometry'] if p]
MNH=np.load(I+'MNH.npy',mmap_mode='r');bm=np.load(I+'bm.npy',mmap_mode='r');w,h=4096,round(4096*NY/NX);k=w/NX
free=(cv2.resize((np.asarray(MNH)>1.6).astype(np.float32),(w,h),interpolation=cv2.INTER_AREA)<.35)&(cv2.resize(np.asarray(bm).astype(np.float32),(w,h),interpolation=cv2.INTER_AREA)<60)
ar=np.zeros((h,w),np.uint8);ln=np.zeros((h,w),np.uint8);nar=np.zeros((h,w),np.uint8)
old=json.load(open('/home/claude/w/v8/data.json'))['osm'];lines=[[[g['lon'],g['lat']] for g in e['geometry']] for e in old if e['tags'].get('piste:type')=='downhill'];n0=len(lines)
for e in J:
    t=e['tags']
    if e['type']!='way' or t.get('piste:type') not in('downhill','snow_park','connection','playground'):continue
    q=px(G2(e))*k
    if t.get('area')=='yes' or (t['piste:type']!='downhill' and len(q)>4 and np.hypot(*(q[0]-q[-1]))<1):cv2.fillPoly(ar,[np.round((q-.5)*8).astype(np.int32)],255,shift=3)
    else:lines.append(G2(e))
for l in lines:
    q=[np.round((px(l)*k-.5)*8).astype(np.int32)];cv2.polylines(ln,q,False,255,max(1,round(44*k)),shift=3);cv2.polylines(nar,q,False,255,max(1,round(9*k)),shift=3)
c=((ln>0)&free).astype(np.uint8);c=cv2.morphologyEx(c,cv2.MORPH_OPEN,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(5,5)))
n,lab=cv2.connectedComponents(c|(nar>0).astype(np.uint8));g=((lab>0)|(ar>0)).astype(np.float32);g=cv2.GaussianBlur(g,(0,0),1.1)
cv2.imwrite(S+'damage.webp',np.clip(g*255,0,255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,45]);print('damé (ha)',round((g>.5).sum()*(9596/w)**2/1e4),os.path.getsize(S+'damage.webp') if 'os' in globals() else '')
R5=lambda v:round(v,6)
py=[[R5(e['lon']),R5(e['lat'])] for e in J if e['type']=='node' and e['tags'].get('aerialway')=='pylon']
can=[[R5(e['lon']),R5(e['lat'])] for e in J if e['tags'].get('man_made')=='snow_cannon' and e['type']=='node']
occ={e['tags']['name']:int(e['tags']['aerialway:occupancy']) for e in J if e['tags'].get('aerialway:occupancy') and e['tags'].get('name')}
json.dump(dict(pyl=py,can=can,occ=occ),open(I+'osm2.json','w'));print(len(py),len(can),occ)
