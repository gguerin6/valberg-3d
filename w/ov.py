import sys,json,cv2,numpy as np;from pose import *
O={o['id']:o for o in json.load(open('/home/claude/w/osm/pose2.json')) if 'res' in o};ids=sys.argv[2:] or list(O)[:6];T_=[]
for i in ids:
    o=O[i];im=cv2.imread(f'/home/claude/w/pan/{i}.jpg');e=seg(im);px=(o['X']+W2/2)/M;py=(o['Z']+H2/2)/M;L=local(px,py);mod=sky(L,px,py,o['Y'],far(px,py,o['Y']))
    a,el=cost(e,(o['yaw'],o['pt'],o['rl']))
    # horizon modèle ramené dans l'image
    A=AZ;x,y,z=np.cos(mod)*np.sin(A-o['yaw']),np.cos(mod)*np.cos(A-o['yaw']),np.sin(mod);c,s=math.cos(-o['rl']),math.sin(-o['rl']);x,z=c*x-s*z,s*x+c*z;c,s=math.cos(-o['pt']),math.sin(-o['pt']);y,z=c*y-s*z,s*y+c*z
    u=(np.arctan2(x,y)/(2*np.pi)+.5)*2048;v=(.5-np.arcsin(np.clip(z,-1,1))/np.pi)*1024
    for q in zip(u,v):cv2.circle(im,(int(q[0]),int(q[1])),3,(0,0,255),-1)
    for k in range(NA):cv2.circle(im,(int((k+.5)*4),int((.5-e[k]/np.pi)*1024)),2,(0,255,0),-1)
    cv2.putText(im,f"{o['res']:.2f} {o['t'][:10]} {o['d']}",(20,40),0,1,(255,255,255),2);T_.append(im[:640])
cv2.imwrite(sys.argv[1],np.vstack(T_)[::1])
