D=C:/valberg/travail; cd $D
for p in ${PORTS:-8125 8126}; do [ -n "$NEUF" -o "$p" != "$(cat $TEMP/nav_port)" ] && bash solrech.sh $p | tail -1 | cut -c1-200
 python -I - $p <<'P'
import json,sys
S='C:/valberg/travail/';O=json.load(open(S+'tal/murv.json'));s=open(S+'tal/murv.js').read()
open(S+f'tal/_murv.js','w').write(s.replace('LISTE',json.dumps([[g['px'],g['pz'],g['x'],g['y'],g['z'],g['f']] for g in O])))
P
 timeout 150 node dis2.mjs tal/_murv.js > im/murv_$p.txt; python -I - $p <<'P'
import json,sys,base64
S='C:/valberg/travail/';t=open(S+f'im/murv_{sys.argv[1]}.txt').read().strip()
try:o=json.loads(t);open(S+f'im/murv_{sys.argv[1]}.jpg','wb').write(base64.b64decode(o['i'].split(',')[1]));json.dump(o['E'],open(S+f'tal/murv_e_{sys.argv[1]}.json','w'));print(sys.argv[1],len(o['E']),'vues')
except Exception as e:print('raté',e,t[:300])
P
 [ $p = 8125 ] && [ -z "$NEUF" ] && timeout 30 node dis2.mjs tal/ou.js | cut -c1-2500; done
