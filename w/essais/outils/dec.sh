D=C:/valberg/travail
timeout ${3:-60} node $D/dis.mjs "$TEMP/$1" > $D/im/t.txt; python -c "
import base64,sys;s=open(sys.argv[1]).read().strip();open(sys.argv[2],'wb').write(base64.b64decode(s.split(',')[1])) if s.startswith('data') else print(s[:600])" $D/im/t.txt $D/im/$2.jpg
