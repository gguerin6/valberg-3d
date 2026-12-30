# profcons.sh : page non réduite dans D/prof (mêmes données que le site), pour lire les noms de fonctions
P="C:/valberg/projet"; D=C:/valberg/travail; cd "$P/w/v8"
node_modules/.bin/esbuild app.js --bundle --format=iife --outfile="$D/prof/o.js" --log-level=error || exit 1; ls -la "$D/prof/o.js" | awk '{print $5}'
