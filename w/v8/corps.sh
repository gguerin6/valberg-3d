#!/bin/bash
# corps.mjs -> d/corps.png (à relancer seulement si l'anatomie change)
set -e
cd "$(dirname "$0")"
T=$(mktemp -d)
node corps.mjs "$T/c.bin"
python3 - "$T/c.bin" <<'P'
import sys,math
from PIL import Image
b=open(sys.argv[1],'rb').read();w=1024;h=math.ceil(len(b)/w);Image.frombytes('L',(w,h),b+bytes(w*h-len(b))).save('site/d/corps.png',optimize=True)
P
rm -r "$T"
