from playwright.sync_api import sync_playwright
import sys
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for u in sys.argv[1:]:
        pg=b.new_page(viewport=dict(width=600,height=400));pg.add_init_script('window.__stop=1');pg.route('https://**/*',lambda r:r.abort());pg.goto('http://127.0.0.1:8123/'+u.split(':')[0]);pg.wait_for_function('window.__v',timeout=240000)
        print(u,pg.evaluate('''async(e)=>{const v=__v,g=v.ren.getContext(),px=new Uint8Array(4),o=[];if(e)await v.setSaison(1);const r=v.dh.find(r=>r.name==='La Noire'&&r.len>700);
        for(const k of e?[1,2]:[0,1,2]){if(k===0){v.home();v.jump()}if(k===1){v.ski.on&&v.endSki();document.getElementById('place').click();v.jump()}if(k===2){if(e)v.joue('moto',0);else v.skiRun(r)}for(let i=0;i<3;i++)v.frame(performance.now(),.03);g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,px);const t=performance.now();for(let i=0;i<4;i++)v.frame(performance.now(),.03);g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,px);v.ren.info.autoReset=false;v.ren.info.reset();v.frame(performance.now(),.03);o.push([Math.round((performance.now()-t)/4),v.ren.info.render.triangles,v.ren.info.render.calls]);v.ren.info.autoReset=true}return JSON.stringify(o)}''',':' in u),flush=True);pg.close()
    b.close()
