# vues de la place : usage vz.py nom... ; caméras IGN (panoramas) ou libres
import sys,math,cv2,numpy as np,glob
from playwright.sync_api import sync_playwright
from redr import PO,proj,hd
C=dict(cap=(1583,1601,-920,14,-38,50),a1=('f33593c8',35,4,75),a2=('997bc64f',-15,4,75),a3=('bfe6c9b7',110,4,75),a4=('db74f8d9',-20,8,75),a5=('38c9723d',-60,6,75),a6=('fcfca2d8',-55,5,75),a7=('d22303f7',10,8,75),h1=(1572,1551.9,-985.5,40,3,56),h2=(1611.5,1552.0,-977.3,330,4,56),h3=(1611.5,1552.0,-977.3,125,3,56))
W,H=1200,800
def cam(k):
    v=C[k]
    if isinstance(v[0],str):o=PO[v[0]];return o['X'],o['Y'],o['Z'],v[1],v[2],v[3]
    return v
def photo(k):
    v=C[k]
    if isinstance(v[0],str):
        o=PO[v[0]];im=hd(v[0]);a,e,f=[math.radians(t) for t in v[1:]];F=H/2/math.tan(f/2);U,V_=np.meshgrid((np.arange(W)-W/2)/F,(H/2-np.arange(H))/F);b=math.cos(e)-V_*math.sin(e);y=math.sin(e)+V_*math.cos(e);X=o['X']+(U*math.cos(a)+b*math.sin(a))*50;Z=o['Z']+(U*math.sin(a)-b*math.cos(a))*50;u,w=proj(o,X,o['Y']+y*50,Z);s=im.shape[1]/2048;return cv2.remap(im,((u+.5)*s).astype(np.float32),((w+.5)*s).astype(np.float32),cv2.INTER_LINEAR,borderMode=cv2.BORDER_WRAP)
    if k=='cap':return cv2.resize(cv2.imread('/mnt/user-data/uploads/1d6f4f87-image.png')[:,:],(1133,800))
    return cv2.resize(cv2.imread(f'sv/{k}.jpg'),(839,800))
if __name__=='__main__':
    K=sys.argv[1:]
    with sync_playwright() as p:
        b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=b.new_page(viewport=dict(width=W,height=H));pg.on('pageerror',lambda e:print('ERR',str(e)[:900]));pg.on('console',lambda m:(m.type=='error' or 'poteaux' in m.text) and 'ERR_FAILED' not in m.text and print('C',m.text[:900]));pg.add_init_script('window.__stop=1');pg.route('https://**/*',lambda r:r.abort());pg.goto('http://127.0.0.1:8123/index.html');pg.wait_for_function('window.__v',timeout=200000);pg.evaluate("for(const i of['panel','nav','credit','labels'])document.getElementById(i).style.display='none'")
        for k in K:
            x,y,z,a,e,f=cam(k);a,e=math.radians(a),math.radians(e);pg.evaluate('([X,Y,Z,a,e,f])=>{const v=__v,T=v.ctl.target;v.ctl.minDistance=.2;T.set(X+Math.sin(a)*9,Y,Z-Math.cos(a)*9);v.cam.position.set(X,Y,Z);v.ctl.update=()=>{v.cam.fov=f;v.cam.near=.15;v.cam.updateProjectionMatrix();v.cam.position.set(X,Y,Z);v.cam.lookAt(X+Math.sin(a)*Math.cos(e)*9,Y+Math.sin(e)*9,Z-Math.cos(a)*Math.cos(e)*9)};v.frame(performance.now(),.001);v.frame(performance.now(),.001)}',[x,y,z,a,e,f]);pg.screenshot(path=f'ref/v_{k}.png',timeout=120000);cv2.imwrite(f'ref/w_{k}.jpg',np.hstack([photo(k),cv2.imread(f'ref/v_{k}.png')]),[1,90])
        b.close()
