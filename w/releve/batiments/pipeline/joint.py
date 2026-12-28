from base import *;import pickle
R={};O={}
for i in range(4):
    a,b=pickle.load(open(f'part{i}.pkl','rb'));R.update(a);O.update(b)
pickle.dump(R,open('toits3.pkl','wb'));O=dict(sorted(O.items(),key=lambda t:int(t[0])));json.dump(O,open(PR+'w/releve/toits_beuil.json','w'),separators=(',',':'));print(len(O),os.path.getsize(PR+'w/releve/toits_beuil.json')//1000,'Ko')
