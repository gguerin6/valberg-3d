from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for n,kw in(('d',dict(viewport=dict(width=1280,height=720))),('t',{k:v for k,v in p.devices['iPhone 14'].items() if k!='default_browser_type'})):
        if n=='t':kw['device_scale_factor']=1.5
        pg=b.new_context(**kw).new_page();pg.on('pageerror',lambda e:print('ERR',e));pg.on('console',lambda m:m.type in('error','warning') and 'ERR_FAILED' not in m.text and 'GPU' not in m.text and print('C',m.text[:500]));pg.add_init_script('window.__stop=1');pg.route('https://**/*',lambda r:r.abort());pg.goto('http://127.0.0.1:8123/index.html');pg.wait_for_function('window.__v',timeout=240000)
        if n=='t':pg.click('#fold')
        pg.click('#place');pg.wait_for_timeout(1700);pg.evaluate("()=>{for(let i=0;i<4;i++)__v.frame(performance.now(),.03)}");pg.screenshot(path=f'/home/claude/w/ref/finp_{n}.png',timeout=120000);print(n,pg.evaluate("[__v.cam.position.y.toFixed(1),__v.ctl.target.y.toFixed(1)]"))
    b.close()
