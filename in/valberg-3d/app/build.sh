cd /home/claude/w/v8 && node_modules/.bin/esbuild app.js --bundle --minify --format=iife --charset=utf8 --outfile=o.js --log-level=error && python3 - <<'P'
h=open('shell.html').read().replace('/*APP*/',open('o.js').read().replace('</script','<\\/script')).replace('/*DATA*/',open('data.json').read())
import os;os.makedirs('site',exist_ok=True);open('site/index.html','w').write(h);print(len(h))
P
