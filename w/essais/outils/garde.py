# 1 si un onglet du navigateur d'essai n'est pas à moi et n'est pas une simple page d'accueil publique
import json,sys,urllib.request
try: L=json.load(urllib.request.urlopen('http://127.0.0.1:9333/json',timeout=3))
except Exception: print(0);sys.exit()
A=[t['url'] for t in L if t['type']=='page' and not any(k in t['url'] for k in('localhost','127.0.0.1','about:blank','chrome://','workspace.google.com/intl/'))]
print(1 if A else 0)
