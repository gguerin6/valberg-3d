import sys,cv2,numpy as np,math
from playwright.sync_api import sync_playwright
v=np.load('/home/claude/w/osm/cam.npy');import sys;sys.path.insert(0,'/home/claude/w');from svc import cam as C_,V as VV
V=[(k,*C_(k)) for k in VV] if sys.argv[1:]==['sv'] else [('ref',*v[:5],math.degrees(2*math.atan(987/2/v[5])))]+[(a.split(',')[0],*map(float,a.split(',')[1:])) for a in sys.argv[1:]]
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=b.new_page(viewport=dict(width=1425,height=846) if sys.argv[1:]==['sv'] else dict(width=1905,height=987));pg.on('pageerror',lambda e:print('ERR',e));pg.on('console',lambda m:m.type in('error','warning') and 'ERR_FAILED' not in m.text and 'GPU' not in m.text and print('C',m.text[:900]));pg.add_init_script('window.__stop=1');pg.route('https://**/*',lambda r:r.abort());pg.goto('http://127.0.0.1:8123/index.html');pg.wait_for_function('window.__v',timeout=240000);pg.evaluate("for(const i of['panel','nav','credit','labels'])document.getElementById(i).style.display='none'")
    for n,X,Y,Z,yw,pt,f in V:
        pg.evaluate('([X,Y,Z,a,e,f])=>{const v=__v,T=v.ctl.target;v.ctl.minDistance=.2;T.set(X+Math.sin(a)*9,v.surf(X+Math.sin(a)*9,Z-Math.cos(a)*9),Z-Math.cos(a)*9);v.cam.position.set(X,Y,Z);v.ctl.update=()=>{v.cam.fov=f;v.cam.near=.15;v.cam.updateProjectionMatrix();v.cam.position.set(X,Y,Z);v.cam.lookAt(X+Math.sin(a)*Math.cos(e)*9,Y+Math.sin(e)*9,Z-Math.cos(a)*Math.cos(e)*9)};v.frame(performance.now(),.001);v.frame(performance.now(),.001)}',[X,Y,Z,yw,pt,f]);pg.screenshot(path=f'/home/claude/w/ref/p_{n}.png',timeout=120000)
    b.close()

if sys.argv[1:]==['sv']:
    R=[np.hstack([cv2.imread(f'/home/claude/w/sv/{k[0]}.jpg'),cv2.imread(f'/home/claude/w/ref/p_{k[0]}.png')]) for k in V];h=[cv2.resize(r,None,fx=.66,fy=.66,interpolation=3) for r in R]
    cv2.imwrite('/home/claude/w/ref/svA.jpg',np.vstack(h[:4]),[1,88]);cv2.imwrite('/home/claude/w/ref/svB.jpg',np.vstack(h[4:]),[1,88])
