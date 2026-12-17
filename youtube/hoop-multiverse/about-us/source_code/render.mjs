// usage: node render.mjs <outdir> <from> <to> [step]   (serves this folder over http, renders jb.html frames to JPG)
import http from 'http'; import fs from 'fs'; import path from 'path'; import { createRequire } from 'module';
const require = createRequire(import.meta.url); const { chromium } = require('playwright');
const ROOT = path.dirname(new URL(import.meta.url).pathname); const [out, a, b, st] = process.argv.slice(2); const step = +(st || 1);
const types = { '.html': 'text/html', '.json': 'application/json', '.ttf': 'font/ttf', '.png': 'image/png', '.jpg': 'image/jpeg' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
await new Promise((res) => srv.listen(0, res)); const port = srv.address().port;
const br = await chromium.launch(); const pg = await br.newPage({ viewport: { width: 1440, height: 2560 } });
pg.on('pageerror', (e) => console.error('PAGEERR', e.message));
await pg.goto(`http://127.0.0.1:${port}/${process.env.PAGE || 'au.html'}`); await pg.waitForFunction(() => window.ready === true, null, { timeout: 30000 });
fs.mkdirSync(out, { recursive: true });
for (let f = +a; f <= +b; f += step) { const d = await pg.evaluate((f) => { window.renderFrame(f); return document.getElementById('c').toDataURL('image/jpeg', 0.97); }, f); fs.writeFileSync(path.join(out, `f${String(f).padStart(4, '0')}.jpg`), Buffer.from(d.split(',')[1], 'base64')); }
await br.close(); srv.close(); console.log('done', a, b);
