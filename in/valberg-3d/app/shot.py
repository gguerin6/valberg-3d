import sys,json
from playwright.sync_api import sync_playwright
shots=json.loads(sys.argv[1]);mob=len(sys.argv)>2
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=b.new_page(viewport=dict(width=390,height=780) if mob else dict(width=1200,height=700));pg.on('console',lambda m:'GPU' in m.text or print('C',m.text[:300]));pg.on('pageerror',lambda e:print('ERR',e))
    pg.add_init_script('window.__stop=1');pg.route('http*://**/*',lambda r:r.abort());pg.goto('file:///home/claude/w/v8/site/index.html')
    try:pg.wait_for_function('window.__v',timeout=100000)
    except Exception:print(pg.inner_text('body')[:300]);sys.exit()
    print(pg.evaluate("document.getElementById('stats').textContent"),pg.evaluate("__v.O.nT"))
    for n,js in shots:
        r=pg.evaluate('()=>{const v=__v;'+js+';v.jump();v.frame(performance.now(),.03);v.frame(performance.now(),.01)}');pg.screenshot(path=n+'.png',timeout=90000)
    b.close()
