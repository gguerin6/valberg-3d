# navq.py clé file places [attente max s] : premier arrivé, premier servi ; écrit le verrou obtenu. Relancée dans les 90 s, la même clé garde sa place. Les clés P… passent devant.
import os,sys,time
T=os.environ['TEMP'].replace('\\','/');k,q,n=sys.argv[1],sys.argv[2],int(sys.argv[3]);M=float(sys.argv[4]) if len(sys.argv)>4 else 560
Q=f'{T}/file_{q}';os.makedirs(Q,exist_ok=True);t=f'{Q}/{k}';d0=time.time()
V=[f'{T}/verrou_{q}'] if n==1 else [f'{T}/verrou_{q}{i}' for i in range(n)]
try:vif=d0-os.stat(t).st_mtime<90
except OSError:vif=False
if not vif:open(t,'w').write(repr(d0))
while time.time()-d0<M:
    os.utime(t);L=[]
    for f in os.listdir(Q):
        p=f'{Q}/{f}'
        try:
            if time.time()-os.stat(p).st_mtime>90:os.remove(p);continue
            L.append((f[0]!='P',float(open(p).read() or 0),f))
        except (OSError,ValueError):pass
    L.sort();r=[x[2] for x in L].index(k) if any(x[2]==k for x in L) else 99
    if r<n:
        for v in V:
            try:os.mkdir(v);os.remove(t);print(v);sys.exit(0)
            except FileExistsError:
                try:
                    if time.time()-os.stat(v).st_mtime>480:os.rmdir(v)
                except OSError:pass
    time.sleep(1.2)
print('occupé : relance la même commande dans la minute, ta place est gardée',file=sys.stderr);sys.exit(75)
