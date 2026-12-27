# « vraie carte » indépendante : sommets IGN bruts, projection Web Mercator standard, puis pose par deux repères comme un utilisateur
import math,subprocess
from PIL import Image,ImageDraw
from playwright.sync_api import sync_playwright
Z=17;n=256*2**Z*2
px=lambda lo,la:((lo+180)/360*n,(1-math.asinh(math.tan(math.radians(la)))/math.pi)/2*n)
x0,y0=px(6.9235,44.0985);x1,y1=px(6.9455,44.0865);S=(round(x1-x0),round(y1-y0));im=Image.new('RGB',S,'#f3efe6');d=ImageDraw.Draw(im);f=lambda lo,la:tuple(a-b for a,b in zip(px(lo,la),(x0,y0)))
D='/home/claude/w/d/';mpp=156543.034/2**Z/2*math.cos(math.radians(44.09))
import json
for l in open(D+'v1.txt'):
    h,p=l.strip().split(';');d.polygon([f(6.9+int(q.split()[0])/1e5,44+int(q.split()[1])/1e5) for q in p.split(',')],fill='#e07b39',outline='#7a3300')
for l in open(D+'rn.txt'):
    w,c=l.strip().split(';');P=[tuple(map(int,q.split())) for q in c.split(',')];d.line([f(7+a/1e5 if a<1000 else 6.9+a/1e5,44+b/1e5 if b>5000 else 44.1+b/1e5) for a,b in P],fill='#d1006c',width=max(2,round(float(w)/mpp)),joint='curve')
im.save('carte.png');print('carte',S,round(mpp,3),'m/px')
A=(6.92727,44.09487);A=(6.93583,44.09497);A=(6.92905,44.09534);B=(6.93569,44.09155)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=b.new_page(viewport=dict(width=1200,height=800));pg.on('pageerror',lambda e:print('ERR',e));pg.add_init_script('window.__stop=1');pg.route('http*://**/*',lambda r:r.abort());pg.goto('file:///home/claude/w/v8/site/index.html');pg.wait_for_function('window.__v',timeout=150000)
    fr="v.jump();v.frame(performance.now(),.03);v.frame(performance.now(),.01)"
    pg.evaluate("()=>{const v=__v;document.getElementById('ly4').click();document.getElementById('ly5').click();const p=v.P(6.9325,44.0934);v.ctl.target.set(p[0],v.hAt(...p),p[1]);v.cam.position.set(p[0],v.hAt(...p)+1000,p[1]+1);"+fr+"}")
    pg.click('#cmp summary');pg.set_input_files('#mapf','carte.png');pg.wait_for_selector('#mapdlg:not([hidden])')
    for q in(A,B):
        r=pg.evaluate("()=>{const r=mapc.getBoundingClientRect();return[r.left,r.top,r.width/mapc.width]}");u=f(*q);pg.mouse.click(r[0]+u[0]*r[2],r[1]+u[1]*r[2])
        s=pg.evaluate("q=>{const v=__v,p=v.P(...q);const t=v.ctl.target.clone().set(p[0],v.RF.q(...p).y,p[1]).project(v.cam);return[(t.x+1)/2*innerWidth,(1-t.y)/2*innerHeight]}",list(q));pg.mouse.click(*s);pg.wait_for_timeout(300)
    print(pg.inner_text('#mapinfo'),'| résiduel m :',pg.evaluate("a=>{const v=__v,m=v.uMap.uM.value;return a.map(([lo,la,x,y])=>{const p=v.P(lo,la);return +Math.hypot(m.x*x-m.y*y+m.z-p[0],m.y*x+m.x*y+m.w-p[1]).toFixed(2)})}",[[*q,*f(*q)] for q in[(6.924,44.098),(6.945,44.098),(6.945,44.087),(6.924,44.087),(6.9325,44.0934)]]))
    print(pg.inner_text('#pos'),pg.get_attribute('#osm','href'))
    pg.evaluate("()=>{const v=__v;"+fr+"}");pg.screenshot(path='a.png')
    pg.evaluate("()=>{const v=__v;document.getElementById('panel').hidden=true;document.getElementById('ly3').click();const p=v.P(6.9301,44.0953);v.ctl.target.set(p[0],v.hAt(...p),p[1]);v.cam.position.set(p[0],v.hAt(...p)+330,p[1]+1);"+fr+"}");pg.screenshot(path='b.png')
    b.close()
