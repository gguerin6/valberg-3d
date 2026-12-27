import sys
from vue import *
from playwright.sync_api import sync_playwright
x,z=AP(6.968757,44.091079);J=[(a.split(',')[0],*map(float,a.split(',')[1:])) for a in sys.argv[2:]];R=[]
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=b.new_page(viewport=dict(width=950,height=620));pg.on('pageerror',lambda e:print('ERR',e));pg.add_init_script('window.__stop=1');pg.route('https://**/*',lambda r:r.abort());pg.goto('http://127.0.0.1:8123/index.html');pg.wait_for_function('window.__v',timeout=240000);pg.evaluate("for(const i of['panel','nav','credit','labels'])document.getElementById(i).style.display='none'")
    for i,tx,tz,f,el in J:
        o=next(q for q in P.values() if q['id'].startswith(i));fv=math.degrees(2*math.atan(math.tan(math.radians(f)/2)*620/950));az=math.atan2(x+tx-o['X'],-(z+tz-o['Z']))
        pg.evaluate('([X,Y,Z,a,e,f])=>{const v=__v,T=v.ctl.target;v.ctl.minDistance=.5;T.set(X+Math.sin(a)*20,v.surf(X+Math.sin(a)*20,Z-Math.cos(a)*20),Z-Math.cos(a)*20);v.cam.position.set(X,Y,Z);v.ctl.update=()=>{v.cam.fov=f;v.cam.updateProjectionMatrix();v.cam.position.set(X,Y,Z);v.cam.lookAt(X+Math.sin(a)*9,Y+Math.tan(e)*9,Z-Math.cos(a)*9)};v.frame(performance.now(),.001);v.frame(performance.now(),.001)}',[o['X'],o['Y'],o['Z'],az,el,fv]);pg.screenshot(path='/tmp/q.png',timeout=120000);R.append(np.hstack([hd(o,x+tx,z+tz,w=950,h=620,f=f,el=el),cv2.imread('/tmp/q.png')]))
    b.close()
cv2.imwrite(sys.argv[1],np.vstack(R))
