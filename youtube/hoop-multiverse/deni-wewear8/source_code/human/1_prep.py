import json,numpy as np,os
M=os.path.dirname(os.path.abspath(__file__)); D=M+'/mh/'
V=[];F=[];grp=None
for l in open(D+'base.obj'):
    if l[:2]=='v ': V.append([float(x) for x in l.split()[1:4]])
    elif l[:2]=='g ': grp=l.split()[1]
    elif l[:2]=='f ': F.append((grp,[int(p.split('/')[0])-1 for p in l.split()[1:]]))
V=np.array(V)
def tgt(n,k):
    for l in open(D+n):
        if l[0]!='#' and l.strip():
            i,*d=l.split(); V[int(i)]+=k*np.array([float(x) for x in d])
tgt('caucasian-male-young.target',1)
for m,k in(('maxmuscle',.55),('averagemuscle',.45)):
    tgt(f'universal-male-young-{m}-averageweight.target',k); tgt(f'male-young-{m}-averageweight-maxheight.target',.62*k); tgt(f'male-young-{m}-averageweight-idealproportions.target',.8*k)
S=json.load(open(D+'default.mhskel')); W=json.load(open(D+'default_weights.mhw'))['weights']
J={k:V[v].mean(0) for k,v in S['joints'].items()}
B=S['bones']
# reduce to the bones that move
MAIN=['root','spine05','spine04','spine03','spine02','spine01','neck01','neck02','neck03','head']+[b+s for s in('.L','.R') for b in('clavicle','shoulder01','upperarm01','upperarm02','lowerarm01','lowerarm02','wrist','pelvis','upperleg01','upperleg02','lowerleg01','lowerleg02','foot')]
FING=[k for k in B if k.startswith('finger')]
KEEP=MAIN+FING
def up(b):
    while b not in KEEP: b=B[b]['parent']
    return b
w=np.zeros((len(V),len(KEEP)))
for b,l in W.items():
    if not b in B: continue
    j=KEEP.index(up(b))
    for i,x in l: w[i,j]+=x
np.savez(M+'/base.npz',V=V,w=w); 
bones=[{'n':k,'p':(KEEP.index(up(B[k]['parent'])) if B[k]['parent'] else -1),'h':J[B[k]['head']].tolist(),'t':J[B[k]['tail']].tolist()} for k in KEEP]
json.dump({'bones':bones,'F':[[g,f] for g,f in F]},open(M+'/base.json','w'))
print(V[:13380].min(0),V[:13380].max(0),len(KEEP)); print({b['n']:np.round(b['h'],2).tolist() for b in bones if b['n'] in('head','upperarm01.L','lowerarm01.L','wrist.L','upperleg01.L','lowerleg01.L','foot.L')}); print('unweighted body',(w[:13380].sum(1)<.5).sum(), 'tights',(w.sum(1)<.5).sum()); print({g:(min(min(f) for q,f in F if q==g),max(max(f) for q,f in F if q==g)) for g in('body','helper-tights','helper-skirt','helper-hair','helper-l-eye','helper-r-eye')})
