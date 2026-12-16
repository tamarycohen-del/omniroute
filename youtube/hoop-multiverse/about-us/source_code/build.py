import os
HERE = os.path.dirname(os.path.abspath(__file__))
js = open(os.path.join(HERE, 'au.src.js')).read()
open(os.path.join(HERE, 'au.html'), 'w').write('<!doctype html><html><head><meta charset="utf-8"></head><body style="margin:0;background:#000"><canvas id="c" width="1440" height="2560"></canvas><script>\n' + js + '\n</script></body></html>\n')
print('ok')
