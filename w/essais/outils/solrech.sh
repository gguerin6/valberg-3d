# solrech.sh PORT : page neuve de la copie servie sur PORT (à appeler sous nav.sh)
D=C:/valberg/travail; cd $D; if [ "$(python -I tal/garde.py)" = 1 ]; then echo "onglet de Guillaume : navigateur gardé"; GARDE=1; else powershell -NoProfile -File "$TEMP/ferme.ps1"; fi; sleep 1
[ -z "$GARDE" ] && ("/c/Program Files/Google/Chrome/Application/chrome.exe" --user-data-dir=$D/chr_b --remote-debugging-port=9333 --no-first-run --no-default-browser-check --disable-session-crashed-bubble --disable-background-timer-throttling --disable-renderer-backgrounding --disable-backgrounding-occluded-windows --window-size=1280,800 --enable-logging=stderr about:blank >$TEMP/chr.log 2>&1 &)
for i in $(seq 20); do curl -s -m 1 http://localhost:9333/json/version >/dev/null && break; sleep .5; done; sleep 1
(node dis2.mjs -u "http://localhost:$1/index.html" v > /dev/null 2>&1 &); sleep 22
for i in $(seq 16); do r=$(timeout 8 node dis.mjs et.js 2>/dev/null|tail -1); case "$r" in "[true,true"*|*rror*) break;; esac; sleep 3; done; echo "$r" | cut -c1-1500; echo "$1" > $TEMP/nav_port
grep "TypeError\|ReferenceError\|perdue" $TEMP/chr.log | cut -c1-250 | head -4
