# duree.sh : temps de chargement de l'ancienne (8126) et de la nouvelle page (8125), navigateur neuf à chaque fois, en alternance
D=C:/valberg/travail; cd $D
(cd "$1" && exec python -m http.server 8125 >/dev/null 2>&1) & A=$!; (cd "$D/ancien" && exec python -m http.server 8126 >/dev/null 2>&1) & B=$!; sleep 1
for p in 8126 8125 8126 8125; do powershell -NoProfile -File "$TEMP/ferme.ps1"; sleep 1
 ("/c/Program Files/Google/Chrome/Application/chrome.exe" --user-data-dir=$D/chr_b --remote-debugging-port=9333 --no-first-run --no-default-browser-check --disable-session-crashed-bubble --disable-background-timer-throttling --disable-renderer-backgrounding --disable-backgrounding-occluded-windows --window-size=1280,800 about:blank >/dev/null 2>&1 &)
 for i in $(seq 20); do curl -s -m 1 http://localhost:9333/json/version >/dev/null && break; sleep .5; done; sleep 1
timeout 175 node tal/duree.mjs "http://localhost:$p/index.html"; done
powershell -NoProfile -File "$TEMP/ferme.ps1"; kill $A $B 2>/dev/null; wait 2>/dev/null
