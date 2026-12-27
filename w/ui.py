from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);c=b.new_context(viewport=dict(width=390,height=780),has_touch=True,is_mobile=True);pg=c.new_page();pg.on('pageerror',lambda e:print('ERR',e));pg.add_init_script('window.__stop=1');pg.route('https://**/*',lambda r:r.abort());pg.goto('http://127.0.0.1:8123/index.html');pg.wait_for_function('window.__v',timeout=240000)
    pg.tap('#ete');pg.wait_for_function('window.__v.saison===1',timeout=100000);pg.tap('#go');o=[]
    for m in('m5','m6','m7','m8','m2'):
        pg.evaluate("document.getElementById('menu').hidden=false");pg.tap('#'+m);o.append(pg.evaluate('()=>{const S=__v.ski;for(let i=0;i<150;i++)S.step(.033);return [S.on,S.mode,document.getElementById("skn").textContent,document.getElementById("skd").textContent]}'));pg.tap('#skq');o.append(pg.evaluate('()=>[__v.ski.on,document.getElementById("panel").hidden]'))
    pg.evaluate("document.getElementById('fold').click()");pg.fill('#q','giordy');o.append(pg.inner_text('#list'));pg.tap('#ete');pg.wait_for_function('window.__v.saison===0');o.append([pg.inner_text('#go'),pg.evaluate('__v.EH.G.visible')]);print(*o,sep='\n');b.close()
