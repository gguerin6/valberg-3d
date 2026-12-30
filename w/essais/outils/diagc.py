import json
D='C:/valberg/travail/prof/'
a,b=[json.load(open(D+f'g_{p}.json',encoding='utf8')) for p in('8126','8125')]
for n,x in(('en ligne',a),('neuve',b)):
    g=x[0].get
    print(n,'| fin %.0f s'%g('fin'),g('ses'),g('dim'),g('hash'),g('nan'),g('mem'),'journal',len(x[1]));print('   ',x[1][:8])
print('REG identiques',a[0].get('REG')==b[0].get('REG'));print('cale',a[0].get('cale'));print('cale',b[0].get('cale'))
for k in sorted(set(a[0]['R'])|set(b[0]['R'])):
    u,v=a[0]['R'].get(k),b[0]['R'].get(k);print(k,u,v,'' if u==v else '  <<<')
print('autres',len(a[0]['L']),len(b[0]['L']));print([x for x in a[0]['L'] if x not in b[0]['L']][:12]);print([x for x in b[0]['L'] if x not in a[0]['L']][:12])
print('gros');[print('  ',x) for x in a[0]['gros'][:16]];print('  ----');[print('  ',x) for x in b[0]['gros'][:16]]
