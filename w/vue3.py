from vue import *
x,z=AP(6.968757,44.091079);R=[]
def v(i,tx,tz,f,el=.06):o=next(p for p in P.values() if p['id'].startswith(i));return hd(o,x+tx,z+tz,w=950,h=620,f=f,el=el)
R=[[v('13e65e8b',14,-6,62,.1),v('13e65e8b',-4,-6,48,.08)],[v('0840d5b6',12,-1,38,.1),v('0840d5b6',-12,-3,95,.2)],[v('f33593c8',22,-3,38,.04),v('53630705',12,-14,70,.1)],[v('ff3f5545',6,-11,60,.12),v('ff3f5545',44,-8,80,.1)]]
cv2.imwrite('ref/adr3.jpg',np.vstack([np.hstack(r) for r in R]))
