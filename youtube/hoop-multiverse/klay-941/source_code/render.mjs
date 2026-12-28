// usage: node render.mjs <outdir> <from> <to> [step]   (serves this folder over http, renders kl.html frames to JPG)
import http from 'http'; import fs from 'fs'; import path from 'path'; import { createRequire } from 'module';
const require = createRequire(import.meta.url); const { chromium } = require('playwright');
const ROOT = path.dirname(new URL(import.meta.url).pathname); const [out, a, b, st] = process.argv.slice(2); const step = +(st || 1);
const types = { '.html': 'text/html', '.json': 'application/json', '.ttf': 'font/ttf', '.png': 'image/png' };
const srv = http.createServer((q, r) => { const nm = decodeURIComponent(q.url.split('?')[0]); let f = path.join(ROOT, nm); if (!fs.existsSync(f)) f = [ROOT, path.join(ROOT, '../../wemby-battleworld/source_code'), path.join(ROOT, '../../wemby-doom/source_code')].map((d) => path.join(d, nm)).find((q) => fs.existsSync(q)) || f; if (nm.includes('..') || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
await new Promise((res) => srv.listen(0, res)); const port = srv.address().port;
const br = await chromium.launch(); const pg = await br.newPage({ viewport: { width: 1440, height: 2560 } });
pg.on('pageerror', (e) => console.error('PAGEERR', e.message));
await pg.goto(`http://127.0.0.1:${port}/kl.html${process.env.QS || ''}`); await pg.waitForFunction(() => window.ready === true, null, { timeout: 30000 });
const MP4 = out.endsWith('.mp4'); if (!MP4) fs.mkdirSync(out, { recursive: true });
const ff = MP4 && (await import('child_process')).spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', '30', '-i', '-', '-vf', 'scale=1080:1920:flags=lanczos,format=yuv420p', '-c:v', 'libx264', '-preset', 'medium', '-crf', '16', '-threads', '1', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', out], { stdio: ['pipe', 'inherit', 'inherit'] });   // out.mp4 = straight to video, no frames on disk
const LIST = process.env.FRAMES ? process.env.FRAMES.split(',').map(Number) : Array.from({ length: Math.floor((b - a) / step) + 1 }, (_, i) => +a + i * step);   // FRAMES=1,5,9 renders only those
const WP = JSON.parse(fs.readFileSync(path.join(ROOT, 'kl_warp.json'))); const wf = (n) => { const t = n / 30; let i = 0; while (i < WP.length - 2 && t >= WP[i + 1][0]) i++; const [p, q] = [WP[i], WP[i + 1]]; return 30 * (p[1] + (t - p[0]) / (q[0] - p[0]) * (q[1] - p[1])); };   // real time -> shot clock
for (const f of LIST) { const t0 = Date.now(); const d = await pg.evaluate((f) => { window.renderFrame(f); return document.getElementById('c').toDataURL('image/jpeg', 0.97); }, wf(f)); if (MP4) { if (!ff.stdin.write(Buffer.from(d.split(',')[1], 'base64'))) await new Promise((z) => ff.stdin.once('drain', z)); } else fs.writeFileSync(path.join(out, `f${String(f).padStart(4, '0')}.jpg`), Buffer.from(d.split(',')[1], 'base64')); if (process.env.TIME) console.log(f, Date.now() - t0); }
if (MP4) { ff.stdin.end(); await new Promise((z) => ff.on('close', z)); } await br.close(); srv.close(); console.log('done', a, b);
