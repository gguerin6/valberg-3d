import json,subprocess,os
from concurrent.futures import ThreadPoolExecutor
a=(6.9572,6.9742,44.0845,44.0940);F=[x for x in json.load(open('/home/claude/w/osm/pano.json')) if a[0]<x['geometry']['coordinates'][0]<a[1] and a[2]<x['geometry']['coordinates'][1]<a[3]]
def go(x):
    f=f"/home/claude/w/hd/{x['id']}.jpg"
    for _ in range(3):
        if os.path.exists(f) and os.path.getsize(f)>3e6:return 1
        subprocess.run(['curl','-sSL','-m','170','-o',f,x['assets']['hd']['href']],capture_output=True)
    return 0
with ThreadPoolExecutor(6) as p:print(sum(p.map(go,F)),'/',len(F))
