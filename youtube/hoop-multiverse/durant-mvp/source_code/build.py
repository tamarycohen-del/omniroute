# Durant "The Real MVP": reuses the QA'd KD rig (kdg2.html, lines 1-135: helpers, env, VFX, kd()) in Thunder colours + new shots (shots.js).
import os
HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, '..', '..', '..', 'you-experiment', 'kd-galactus', 'source_code', 'kdg2.html')
L = open(SRC).read().split('\n')
end = [i for i, l in enumerate(L) if l.startswith('const ghost')][0]
head = '\n'.join(L[:end])
head = head.replace("blue: '#1d428a', blue2: '#14306a', gold: '#ffc72c'", "blue: '#007ac1', blue2: '#005a91', gold: '#ef3b24'")
head = head.replace("'rgba(185,150,255,0.45)'", "'rgba(255,214,150,0.35)'")  # warm stage rim light instead of cosmic violet
shots = open(os.path.join(HERE, 'shots.js')).read()
html = head + '\n' + shots + '\n</script></body></html>\n'
open(os.path.join(HERE, 'dm.html'), 'w').write(html)
print('ok', len(html))
