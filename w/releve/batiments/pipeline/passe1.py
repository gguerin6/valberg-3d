from pans2 import *
if __name__=='__main__':
    from multiprocessing import Pool
    N=pickle.load(open('anneaux.pkl','rb'))
    with Pool(5,init,('own.npy',)) as p:R=dict(zip(N,p.map(u2,list(N.items()),2)))
    pickle.dump(R,open('toits.pkl','wb'));a=np.array([r['ajus'] for r in R.values() if r]);print(len(R),a.mean())
