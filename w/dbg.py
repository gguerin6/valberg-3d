import sys,re
a,b,cam,out=sys.argv[1:5]
from playwright.sync_api import sync_playwright
H=open('v8/site/index.html').read();assert a in H,'absent';H=H.replace(a,b.replace("\\n","\n"))
X,Y,Z,yw,pt,f=map(float,cam.split(','))
with sync_playwright() as p:
    br=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=br.new_page(viewport=dict(width=1000,height=600));pg.on('console',lambda m:m.type=='error' and 'ERR_F' not in m.text and print(m.text[:600]));pg.add_init_script('window.__stop=1');pg.route('https://**/*',lambda r:r.abort());pg.route('**/index.html',lambda r:r.fulfill(body=H,content_type='text/html'));pg.goto('http://127.0.0.1:8123/index.html');pg.wait_for_function('window.__v',timeout=240000);pg.evaluate("for(const i of['panel','nav','credit','labels'])document.getElementById(i).style.display='none'")
    pg.evaluate('([X,Y,Z,a,e,f])=>{const v=__v,T=v.ctl.target;v.ctl.minDistance=.2;T.set(X+Math.sin(a)*9,v.surf(X+Math.sin(a)*9,Z-Math.cos(a)*9),Z-Math.cos(a)*9);v.cam.position.set(X,Y,Z);v.ctl.update=()=>{v.cam.fov=f;v.cam.near=.15;v.cam.updateProjectionMatrix();v.cam.position.set(X,Y,Z);v.cam.lookAt(X+Math.sin(a)*Math.cos(e)*9,Y+Math.sin(e)*9,Z-Math.cos(a)*Math.cos(e)*9)};v.frame(performance.now(),.001);v.frame(performance.now(),.001)}',[X,Y,Z,yw,pt,f]);pg.screenshot(path=out,timeout=120000)
