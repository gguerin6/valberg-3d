import sys;sys.path.insert(0,'/home/claude/w')
import dl,math
la0=(44.046+44.118)/2;K=math.cos(math.radians(la0));x=(dl.mx(6.89)+dl.mx(7.01))/2;y=(dl.my(44.046)+dl.my(44.118))/2;h=22000/K
inv=lambda x,y:(math.degrees(x/dl.R),math.degrees(2*math.atan(math.exp(y/dl.R))-math.pi/2))
a,b=inv(x-h,y-h),inv(x+h,y+h);bb=(a[0],a[1],b[0],b[1]);print(bb)
dl.fetch('ELEVATION.ELEVATIONGRIDCOVERAGE.HIGHRES',2048,'/home/claude/w/ign/far_z.npy','f',bb,1024)
dl.fetch('ORTHOIMAGERY.ORTHOPHOTOS.IRC',2048,'/home/claude/w/ign/far_irc.npy','rgb',bb,1024)
dl.fetch('ORTHOIMAGERY.ORTHOPHOTOS',2048,'/home/claude/w/ign/far_o.npy','rgb',bb,1024)
