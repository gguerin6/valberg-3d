import sys
from playwright.sync_api import sync_playwright
W,H=(390,780) if 'tel' in sys.argv else (1100,700)
J=[a for a in sys.argv[1:] if a!='tel']
exec(open('/home/claude/w/vues.py').read())
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    c=b.new_context(viewport=dict(width=W,height=H),has_touch='tel' in sys.argv,is_mobile='tel' in sys.argv)
    pg=c.new_page();pg.on('pageerror',lambda e:print('ERR',e));pg.on('console',lambda m:print('C',m.text[:900]) if m.type in('error','warning') and 'GPU stall' not in m.text and 'ERR_FAILED' not in m.text else 0);pg.add_init_script('window.__stop=1');pg.route('https://**/*',lambda r:r.abort());pg.goto('http://127.0.0.1:8123/index.html');pg.wait_for_function('window.__v',timeout=300000)
    e=lambda j:pg.evaluate('async()=>{const v=__v,S=v.ski,K=S.K,f=(n,d)=>{for(let i=0;i<n;i++)v.frame(performance.now(),d)},st=(n,d=.033)=>{for(let i=0;i<n;i++)S.step(d)},ab=(a,b,y=0)=>{v.endSki();v.home();v.jump();v.ctl.minDistance=.5;v.ctl.target.set(b[0],b[2]??v.surf(b[0],b[1])+1,b[1]);v.cam.position.set(a[0],a[2]!==undefined?v.surf(a[0],a[1])+a[2]:v.surf(a[0],a[1])+2,a[1])};'+j+'}')
    if not any(k.startswith('h') for k in J):e('await v.setSaison(1)')
    for k in J:
        r=e(VUES[k]+';f(2,.02)' if 'return' not in VUES[k] else VUES[k])
        if r is not None:print(k,r)
        if k.startswith('q_') or k.startswith('hiv_q'):continue
        pg.wait_for_timeout(300);pg.screenshot(path=f'/home/claude/w/ref/t_{k}{"_t" if W<500 else ""}.jpg',type='jpeg',quality=85,timeout=240000)
    b.close()
