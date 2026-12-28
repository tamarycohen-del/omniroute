# stand-in heads (drawn by us) until the owner's face sheets arrive
import json,asyncio
import subprocess,os
def svg(sk,hair,m,beard,cap):
    d='#2a1a12'; P=sk
    ey={'neu':0,'det':1,'pain':2,'hap':3,'sad':4,'wor':4}[m]
    eye=lambda x,s: (f'<path d="M{x-70} 500 q70 -40 140 0 M{x-60} 520 q60 -30 120 0" stroke="{d}" stroke-width="16" fill="none"/>' if ey==2 else f'<ellipse cx="{x}" cy="500" rx="62" ry="{30 if ey==1 else 40}" fill="#fff"/><circle cx="{x}" cy="502" r="27" fill="{d}"/>')
    b=lambda x,s:{0:f'M{x-85} 415 q85 -34 170 0',1:f'M{x-85*s} 395 L{x+75*s} 440',2:f'M{x-85*s} 390 L{x+75*s} 450',3:f'M{x-85} 400 q85 -44 170 0',4:f'M{x-85*s} 430 L{x+75*s} 385'}[ey]
    mo={0:'M320 780 h160',1:'M310 785 h180',2:'M290 750 h220 v60 h-220 z',3:'M290 750 q110 110 220 0 z',4:'M310 800 q90 -50 180 0'}[ey]
    f='#fff' if ey in(2,3) else 'none'
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="800" height="1175"><rect x="290" y="820" width="220" height="355" fill="{P}"/><rect x="290" y="960" width="220" height="60" fill="rgba(0,0,0,.25)"/>
<ellipse cx="75" cy="530" rx="50" ry="90" fill="{P}"/><ellipse cx="725" cy="530" rx="50" ry="90" fill="{P}"/><path d="M90 420 Q90 90 400 80 Q710 90 710 420 L700 640 Q670 900 400 985 Q130 900 100 640 Z" fill="{P}"/>
<path d="M78 470 Q50 40 400 20 Q750 40 722 470 Q700 300 640 260 Q400 200 160 260 Q100 300 78 470 Z" fill="{hair}"/>{'<path d="M250 700 Q400 650 550 700 L560 800 Q540 950 400 985 Q260 950 240 800 Z" fill="'+hair+'" opacity=".85"/><path d="M300 735 q100 -30 200 0 v95 q-100 40 -200 0z" fill="'+P+'"/>' if beard else ''}
{eye(255,1)}{eye(545,-1)}<path d="{b(255,1)}" stroke="{hair}" stroke-width="30" fill="none" stroke-linecap="round"/><path d="{b(545,-1)}" stroke="{hair}" stroke-width="30" fill="none" stroke-linecap="round"/>
<path d="M400 520 q-50 110 -40 130 q40 26 80 0" stroke="rgba(0,0,0,.35)" stroke-width="12" fill="none"/><path d="{mo}" stroke="#5b2418" stroke-width="14" fill="{f}" stroke-linejoin="round"/></svg>'''
L={'kt_neu':('#c58a62','#1c1410','neu',1),'kt_det':('#c58a62','#1c1410','det',1),'kt_pain':('#c58a62','#1c1410','pain',1),'kt_hap':('#c58a62','#1c1410','hap',1),'kt_sad':('#c58a62','#1c1410','sad',1),'sc_neu':('#d09a70','#3a2418','neu',1),'sc_wor':('#d09a70','#3a2418','wor',1),'kr_neu':('#eab08e','#b9a48a','neu',0),'kr_wor':('#eab08e','#b9a48a','wor',0)}
M={}
S={}
for k,(sk,hr,m,bd) in L.items(): S[k]=svg(sk,hr,m,bd,0); M[k]=dict(cx=400,chin=985,headH=985,eye=500,faceW=640,w=800,h=1175,skin=sk)
json.dump(S,open('svg.json','w')); json.dump(M,open('faces/sprites.json','w'),indent=1)
