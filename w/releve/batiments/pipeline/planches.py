from fac3 import *;from multiprocessing import Pool
def f(a):k,i,ph=a;return redresse(k,i,AI[ph],27,1.2)
if __name__=='__main__':
    T=json.load(open('vus.json'));P=int(sys.argv[1]);L=[(k,i,v[0]) for x,k,e in T for i,v in e]
    with Pool(5) as p:I=p.map(f,L,3)
    # tri par planche de hauteur limitée
    n=0;c=[];h=0;x=0;hm=0;idx=[]
    def sort():
        global n,c
        if c:planche([I[j] for j in c],f'pl/{n:02d}.jpg',1780);idx.append((n,sorted({L[j][0] for j in c})));n+=1;c=[]
    for j,im in enumerate(I):
        if x+im.width>1780:
            x=0;h+=hm+4;hm=0
        hm=max(hm,im.height)
        if h+hm>1750 or(c and False):sort();h=0;x=0;hm=im.height
        c.append(j);x+=im.width+4
    sort();print(idx)
