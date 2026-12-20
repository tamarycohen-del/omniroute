// usage: node render.mjs <outdir>   (serves this folder over http, renders drill.html frames to JPG)
import http from 'http'; import fs from 'fs'; import path from 'path'; import { createRequire } from 'module';
const require = createRequire(import.meta.url); const { chromium } = require('playwright');
const ROOT = path.dirname(new URL(import.meta.url).pathname); const out = process.argv[2];
const T = { '.html': 'text/html', '.ttf': 'font/ttf' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': T[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); }).listen(0);
const port = srv.address().port; const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
await p.goto(`http://localhost:${port}/drill.html`); await p.evaluate(() => window.READY); const dur = await p.evaluate(() => window.DUR);
for (let f = 0; f < Math.round(dur * 30); f++) { await p.evaluate((t) => window.seek(t), f / 30); await p.locator('canvas').screenshot({ path: `${out}/f${String(f).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 92 }); }
await b.close(); srv.close(); console.log('done', dur);
