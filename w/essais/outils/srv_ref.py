# sert D/prof/ref/index.html (version en ligne reconstruite) avec les données du site
import http.server,os,functools
P="C:/valberg/projet/w/v8/site";D='C:/valberg/travail/prof/ref'
class H(http.server.SimpleHTTPRequestHandler):
    def translate_path(self,p):
        p=p.split('?')[0].lstrip('/')
        return os.path.join(D,'index.html') if p in('','index.html') else os.path.join(P,p)
    def log_message(self,*a):pass
http.server.ThreadingHTTPServer(('',8126),H).serve_forever()
