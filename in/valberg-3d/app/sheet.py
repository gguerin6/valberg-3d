import sys
from PIL import Image
n=sys.argv[1:];o=Image.new('RGB',(2400,700*((len(n)+1)//2)))
for i,k in enumerate(n):o.paste(Image.open(k+'.png').convert('RGB'),(i%2*1200,i//2*700))
o.save('all.png')
