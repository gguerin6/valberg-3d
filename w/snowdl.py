import json,subprocess,os,cv2,zipfile,glob
from concurrent.futures import ThreadPoolExecutor
os.chdir('/home/claude/w/tex/snow')
C=lambda u,f:subprocess.run(['curl','-sSL','-m','110','-A','Mozilla/5.0','-o',f,u])
def ph(n):
    j=json.loads(subprocess.run(['curl','-sS','-m','40','-A','Mozilla/5.0',f'https://api.polyhaven.com/files/{n}'],capture_output=True,text=True).stdout)
    for m,a in(('Diffuse','d'),('Displacement','h'),('nor_gl','n'),('Rough','r')):
        if m in j:q=j[m]['2k'];k='png' if a=='h' and 'png' in q else 'jpg' if 'jpg' in q else 'png';C(q[k]['url'],f'{n}_{a}.{k}')
def ac(n):
    f=n+'.zip';C(f'https://ambientcg.com/get?file={n}_2K-JPG.zip',f)
    try:zipfile.ZipFile(f).extractall('.')
    except Exception as e:print(n,e)
with ThreadPoolExecutor(6) as p:list(p.map(lambda t:t[0](t[1]),[(ph,n) for n in('snow_01','snow_02','snow_03','snow_04','snow_05','snow_field_aerial','snow_floor')]+[(ac,n) for n in('Snow015','Snow014','Snow013','Snow010A','Snow012','Snow011','Snow006','Snow008A','Snow009A','Snow005','Snow004','Footsteps005')]))
