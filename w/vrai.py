from rec import *
def g(k,x0,x1,y0,y1,pp,i='0840d5b6'):
    F[k]=((x0,x1),(y0,y1),F[k][2]);return rect(i,k,pp)
if __name__=='__main__':
    c=g('A',1491.1,1493.6,1553.6,1557.1,320);cv2.imwrite('ref/v1.png',c)
    c=g('A',1490.9,1494.6,1558.0,1560.4,250);cv2.imwrite('ref/v2.png',c)
    c=g('A',1491.0,1494.6,1550.3,1553.6,300);cv2.imwrite('ref/v3.png',c)
