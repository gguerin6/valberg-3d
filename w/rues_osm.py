# escaliers, stops et cédez-le-passage relevés dans OpenStreetMap -> v8/rues_data.js ; python -I w/rues_osm.py export.json w/v8/data.js w/v8/rues_data.js
# (requête Overpass : way/node["highway"](44.085,6.915,44.102,6.999) ; out tags geom)
import json,sys,re,math
J=json.load(open(sys.argv[1],encoding='utf8'))['elements'];L=[e for e in J if e['type']=='way']
esc=[];pan=[]
for e in L:
    t=e['tags']
    if t.get('highway')=='steps' and 'sac_scale' not in t:esc.append([1 if 'metal' in(t.get('surface'),t.get('material')) else 0,[[p['lon'],p['lat']] for p in e['geometry']]])
for e in J:
    t=e.get('tags',{})
    if e['type']!='node' or t.get('highway') not in('stop','give_way'):continue
    for w in L:
        g=w['geometry'];k=next((i for i,p in enumerate(g) if abs(p['lat']-e['lat'])<1e-7 and abs(p['lon']-e['lon'])<1e-7),None)
        if k is None:continue
        a,b=g[max(0,k-1)],g[min(len(g)-1,k+1)];s=1 if t.get('direction')!='backward' else -1
        if s<0:a,b=b,a
        pan.append([1 if t['highway']=='stop' else 0,e['lon'],e['lat'],round(b['lon']-a['lon'],7),round(b['lat']-a['lat'],7)]);break
open(sys.argv[3],'w',encoding='utf8').write('// Relevé OpenStreetMap (27 décembre 2026), fabriqué par w/rues_osm.py : escaliers [métal, [[lon,lat]…]], panneaux [1 stop 0 cédez, lon, lat, sens dlon, dlat]\nexport const ESC='+json.dumps(esc,separators=(',',':'))+',PAN='+json.dumps(pan,separators=(',',':'))+';\n');print(len(esc),len(pan))
