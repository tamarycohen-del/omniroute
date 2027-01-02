import os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
js = open(os.path.join(HERE, (sys.argv[1] if len(sys.argv)>1 else 'au.src.js'))).read()
open(os.path.join(HERE, (sys.argv[2] if len(sys.argv)>2 else 'au.html')), 'w').write('<!doctype html><html><head><meta charset="utf-8"></head><body style="margin:0;background:#000"><canvas id="c" width="1440" height="2560"></canvas><script>\n' + js + '\n</script></body></html>\n')
print('ok')
