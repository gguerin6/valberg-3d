import http.server,os
P="C:/valberg/projet/w/v8/site";D='C:/valberg/travail/prof'
class H(http.server.SimpleHTTPRequestHandler):
    def translate_path(self,p):
        p=p.split('?')[0].lstrip('/');return os.path.join(P if p.startswith('d/') else D,p or 'index.html')
    def log_message(self,*a):pass
http.server.ThreadingHTTPServer(('',8127),H).serve_forever()
