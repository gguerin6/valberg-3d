import json,subprocess,os
from concurrent.futures import ThreadPoolExecutor
A=json.load(open('A.json'))
def g(o):
    i=o['id'];f=f'sd/{i}.jpg'
    if os.path.exists(f):return 1
    subprocess.run(['curl','-4','-sS','-f','-m','40','-A','reader/1.0','-o',f,f"https://panoramax-storage-public-fast.s3.gra.perf.cloud.ovh.net/derivates/{i[:2]}/{i[2:4]}/{i[4:6]}/{i[6:8]}/{i[9:]}/sd.jpg"],capture_output=True);return os.path.exists(f)
with ThreadPoolExecutor(10) as p:print(sum(p.map(g,A)),len(A))
