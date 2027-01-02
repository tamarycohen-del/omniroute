// usage: node trial_colors.mjs <outdir> <from> <to> <pal,pal,…> [f,f,…]  one browser, every colour set of a frame -> one mp4 part per set; with a frame list: jpg stills
import http from 'http'; import fs from 'fs'; import path from 'path'; import { spawn } from 'child_process'; import { createRequire } from 'module';
const require = createRequire(import.meta.url); const { chromium } = require('playwright');
const ROOT = path.dirname(new URL(import.meta.url).pathname), [out, a, b, pals, list] = process.argv.slice(2), P = pals.split(',');
const types = { '.html': 'text/html', '.json': 'application/json', '.ttf': 'font/ttf', '.png': 'image/png' };
const srv = http.createServer((q, r) => { const nm = decodeURIComponent(q.url.split('?')[0]); let f = path.join(ROOT, nm); if (!fs.existsSync(f)) f = path.join(ROOT, '../../wemby-doom/source_code', nm); if (nm.includes('..') || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
await new Promise((res) => srv.listen(0, '127.0.0.1', res)); const br = await chromium.launch(), pg = await br.newPage({ viewport: { width: 1440, height: 2560 } });
pg.on('pageerror', (e) => console.error('PAGEERR', e.message)); await pg.goto(`http://127.0.0.1:${srv.address().port}/bw.html?v=4`); await pg.waitForFunction(() => window.ready === true && window.P2W && window.P2A, null, { timeout: 30000 });
if (process.env.MINT || process.env.ENDT) await pg.evaluate(([m, e]) => { window.MINT = +m || 0; if (e) window.ENDT = e.split('|'); }, [process.env.MINT, process.env.ENDT || '']);
if (process.env.NOCAP) await pg.evaluate(() => { window.P2W = []; });   // the first frames after a join: no word left over from the line that was cut
if (process.env.WHO) await pg.evaluate(() => { window.WHO = 1; });   // the man at Steph's door stays a shadow
fs.mkdirSync(out, { recursive: true });
const shot = async (f) => (await pg.evaluate(([f, P]) => P.map((n) => { window.setPal(n); window.renderFrame(f); return document.getElementById('c').toDataURL('image/jpeg', 0.95); }), [f, P])).map((d) => Buffer.from(d.split(',')[1], 'base64'));
if (list) for (const f of list.split(',')) (await shot(+f)).forEach((d, i) => fs.writeFileSync(path.join(out, `${P[i]}_${f.padStart(4, '0')}.jpg`), d));
else { const ff = P.map((n) => spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', '30', '-i', '-', '-vf', 'scale=1080:1920:flags=lanczos,format=yuv420p', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '16', '-threads', '1', path.join(out, `${n}_${String(a).padStart(4, '0')}.mp4`)], { stdio: ['pipe', 'inherit', 'inherit'] }));
  for (let f = +a; f <= +b; f++) for (const [i, d] of (await shot(f)).entries()) if (!ff[i].stdin.write(d)) await new Promise((r) => ff[i].stdin.once('drain', r));
  await Promise.all(ff.map((p) => new Promise((r) => { p.on('close', r); p.stdin.end(); }))); }
await br.close(); srv.close(); console.log('done', a, b);
