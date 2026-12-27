import json,subprocess,cv2,numpy as np,os
from concurrent.futures import ThreadPoolExecutor
N=dict(plaster='plastered_wall',stone='old_stone_wall',hplank='weathered_brown_planks',vplank='brown_planks_03',metal='box_profile_metal_sheet',snow='snow_02',shutter='wood_shutter',asphalt='asphalt_02',snow1='snow_01')
def g(k):
    n=N[k];j=json.loads(subprocess.run(['curl','-sS','-m','40','-A','Mozilla/5.0',f'https://api.polyhaven.com/files/{n}'],capture_output=True,text=True).stdout);r=[]
    for m,a in(('Diffuse','d'),('nor_gl','n'),('Rough','r'),('AO','a')):
        if m in j:
            u=j[m]['1k'].get('jpg',j[m]['1k'].get('png'))['url'];f=f'{k}_{a}.jpg';subprocess.run(['curl','-sS','-m','90','-A','Mozilla/5.0','-o',f,u]);r.append((a,os.path.getsize(f)))
    return k,r
with ThreadPoolExecutor(6) as p:
    for r in p.map(g,N):print(r)
j=json.loads(subprocess.run(['curl','-sS','-m','40','-A','Mozilla/5.0','https://api.polyhaven.com/files/horn-koppe_snow'],capture_output=True,text=True).stdout)
subprocess.run(['curl','-sS','-m','170','-A','Mozilla/5.0','-o','sky.hdr',j['hdri']['2k']['hdr']['url']]);h=cv2.imread('sky.hdr',-1);print(h.shape,np.unravel_index(h.sum(2).argmax(),h.shape[:2]))
for y in(20,200,350,450,490,520,600,900):print(y,np.median(h[y],0)[::-1].round(3))
