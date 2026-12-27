import sys;sys.path.insert(0,'/home/claude/w')
from side import *
from playwright.sync_api import sync_playwright
V=[]
for a in sys.argv[2:]:
    q=a.split(',');lo,la,az=map(float,q[:3]);y=q[3] if len(q)>3 else '2026'
    from pose import mx,my,K,X0,X1,Y0,Y1
    X=(mx(lo)-(X0+X1)/2)*K;Z=-(my(la)-(Y0+Y1)/2)*K;o=min([p for p in P.values() if p['t'].startswith(y) and p['inl']>.5],key=lambda p:math.hypot(p['X']-X,p['Z']-Z));V.append((o,math.radians(az)))
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=b.new_page(viewport=dict(width=900,height=560));pg.on('console',lambda m:m.type=='error' and 'ERR_FAILED' not in m.text and print('C',m.text[:200]));pg.on('pageerror',lambda e:print('ERR',e));pg.add_init_script('window.__stop=1');pg.route('https://**/*',lambda r:r.abort());pg.goto('http://127.0.0.1:8123/index.html');pg.wait_for_function('window.__v',timeout=240000);pg.evaluate("for(const i of['panel','nav','credit','labels'])document.getElementById(i).style.display='none'")
    R=[]
    for o,az in V:
        print(o['t'],round(o['inl'],2));el=.10
        pg.evaluate('([X,Y,Z,a,e])=>{const v=__v,T=v.ctl.target;v.cam.fov=60;v.ctl.minDistance=.5;T.set(X+Math.sin(a)*20,v.surf(X+Math.sin(a)*20,Z-Math.cos(a)*20),Z-Math.cos(a)*20);v.cam.position.set(X,Y,Z);v.cam.updateProjectionMatrix();const o=v.cam.position.clone();v.ctl.update=()=>{v.cam.position.set(X,Y,Z);v.cam.lookAt(X+Math.sin(a)*9,Y+Math.tan(e)*9,Z-Math.cos(a)*9)};v.frame(performance.now(),.001);v.frame(performance.now(),.001)}',[o['X'],o['Y'],o['Z'],az,el])
        pg.screenshot(path='/tmp/q.png',timeout=120000);R.append(np.hstack([persp(o,az,el),cv2.imread('/tmp/q.png')[:560,:900]]))
    cv2.imwrite(sys.argv[1],np.vstack(R));b.close()
