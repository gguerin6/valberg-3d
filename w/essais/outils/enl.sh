# enl.sh URL : page publique dans un navigateur neuf
D=C:/valberg/travail; cd $D; powershell -NoProfile -File "$TEMP/ferme.ps1"; sleep 1
 ("/c/Program Files/Google/Chrome/Application/chrome.exe" --user-data-dir=$D/chr_b --remote-debugging-port=9333 --no-first-run --no-default-browser-check --disable-session-crashed-bubble --disable-background-timer-throttling --disable-renderer-backgrounding --disable-backgrounding-occluded-windows --window-size=1280,800 about:blank >/dev/null 2>&1 &)
 for i in $(seq 20); do curl -s -m 1 http://localhost:9333/json/version >/dev/null && break; sleep .5; done; sleep 1
timeout 175 node tal/enligne.mjs "$1"; powershell -NoProfile -File "$TEMP/ferme.ps1"
