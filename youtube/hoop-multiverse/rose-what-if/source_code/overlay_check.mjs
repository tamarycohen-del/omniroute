// node ov.mjs <head.js> <fn> <out.png> [mode]  : overlay the drawn head on the reference photo (photo coords)
import { chromium } from 'playwright'; import fs from 'fs';
const [,, js, fn, out, mode = 'overlay'] = process.argv;
const S = '/tmp/claude-0/-home-user-omniroute/15d9757d-ec8c-501a-9cf6-046c47f37ef5/scratchpad/ov/';
const ref = 'data:image/jpeg;base64,' + fs.readFileSync(S + 'ref.jpg').toString('base64'), edg = 'data:image/png;base64,' + fs.readFileSync(S + 'edges.png').toString('base64');
const code = fs.readFileSync(js, 'utf8');
const html = `<canvas id=c width=590 height=689></canvas><script>const c=document.getElementById('c'),g=c.getContext('2d');const hash=(n)=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x);};
${code}
const ld=(s)=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.src=s;});
Promise.all([ld('${ref}'),ld('${edg}')]).then(([R,E])=>{ const M='${mode}';
 if(M==='overlay'){ g.drawImage(R,0,0); g.fillStyle='rgba(0,0,0,0.35)'; g.fillRect(0,0,590,689);} else { g.fillStyle='#6a4a90'; g.fillRect(0,0,590,689); }
 g.save(); g.globalAlpha = M==='overlay'?0.55:1; ${fn}({skin:'#b07a55', skinD:'#7a4c33'}, M !== 'serious'); g.restore();
 if(M==='overlay'){ g.globalCompositeOperation='screen'; g.globalAlpha=0.9; const t=document.createElement('canvas'); t.width=590; t.height=689; const tg=t.getContext('2d'); tg.drawImage(E,0,0); const d=tg.getImageData(0,0,590,689); for(let i=0;i<d.data.length;i+=4){ const v=d.data[i]; d.data[i]=0; d.data[i+1]=v; d.data[i+2]=v>0?80:0; d.data[i+3]=255;} tg.putImageData(d,0,0); g.drawImage(t,0,0);} window.done=true; });
</script>`;
const br = await chromium.launch(); const pg = await br.newPage({ viewport: { width: 590, height: 689 } }); pg.on('pageerror', (e) => console.log('ERR', e.message));
await pg.setContent(html); await pg.waitForFunction(() => window.done);
const d = await pg.evaluate(() => document.getElementById('c').toDataURL('image/png')); fs.writeFileSync(out, Buffer.from(d.split(',')[1], 'base64')); await br.close(); console.log('ok', out);
