# essai_mod.sh : après fusion, vérifie hors navigateur (3 s) que tous les modules se chargent dans le bon ordre
D=C:/valberg/travail; cd "C:/valberg/projet/w/v8" || exit 1
npx esbuild app.js --bundle --format=iife --outfile="$D/im/deb.js" --log-level=error 2>&1 | tail -5; node $D/im/deb.cjs $D/im/deb.js | cut -c1-400
