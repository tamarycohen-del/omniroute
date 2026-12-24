# Part 2 (Battleworld): reuses wemby-doom's rig + shots.js, adds open.js -> bw.html
import os,re
H=os.path.dirname(os.path.abspath(__file__)); D=os.path.join(H,'..','..','wemby-doom','source_code')
s=open(os.path.join(D,'wd.html')).read(); k='const spritesP = '; assert k in s
s=s.replace(k,open(os.path.join(H,'open.js')).read()+"\nObject.assign(SPRK, { LBJ: 'lb_neu', LBJ_SM: 'lb_hap', LBJ_SD: 'lb_sad' });\n"+k,1)
i=s.index('window.renderFrame = '); s=s[:i]+re.sub(r'S\[i\]\(t - s0, d\);','opening(t);',s[i:],count=1).replace('const i = lineAt(t);','const i = 0;',1).replace('if (!NOCAP.has(i) && !CLEAN) caption(t);','',1)
open(os.path.join(H,'bw.html'),'w').write(s); print('ok')
