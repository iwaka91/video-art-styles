// Alat render bersama: membuka halaman contoh, menggambar tiap frame, menyimpan JPEG.
//
// Pakai (dari folder akar repo):
//   node _umum/alat/render.mjs <folder-contoh> [folder-keluaran=frames] [rentang]
// Contoh:
//   node _umum/alat/render.mjs 05-papercut/contoh/01-pengantar frames
//   node _umum/alat/render.mjs 05-papercut/contoh/01-pengantar frames 0:90     (frame 0..89)
//   node _umum/alat/render.mjs 05-papercut/contoh/01-pengantar cek 0,45,300    (frame tertentu)
//
// Halaman contoh wajib: window.ready = true dan window.renderFrame(n) (boleh async).
// Opsional: window.tangkapLayar = true agar frame diambil dari tangkapan layar (kanvas + teks HTML di atasnya).
// Ukuran dan jumlah frame dibaca dari <folder-contoh>/timeline.json.
// Variabel lingkungan: CHROMIUM_PATH (lokasi Chrome/Chromium), RESUME=1 (lewati frame yang sudah ada).
import { chromium } from 'playwright-core';
import { createServer } from 'node:http';
import { createReadStream, existsSync } from 'node:fs';
import { mkdir, readFile, rename, stat, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../../', import.meta.url));
const [folder, out = 'frames', range] = process.argv.slice(2);
if (!folder) { console.error('Pakai: node _umum/alat/render.mjs <folder-contoh> [keluaran] [rentang]'); process.exit(1); }
const dir = folder.replace(/\\/g, '/').replace(/\/$/, '');
const cfg = JSON.parse(await readFile(path.join(root, dir, 'timeline.json'), 'utf8'));
const width = cfg.width ?? 1080, height = cfg.height ?? 1920;
const total = cfg.totalFrames ?? Math.round(cfg.duration * cfg.fps);

const type = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.glb': 'model/gltf-binary',
  '.ttf': 'font/ttf', '.woff2': 'font/woff2', '.wav': 'audio/wav', '.mp3': 'audio/mpeg' };
const server = createServer(async (req, res) => {
  try {
    const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    const file = path.resolve(root, '.' + p);
    if (!file.startsWith(root) || !(await stat(file)).isFile()) throw 0;
    res.writeHead(200, { 'content-type': type[path.extname(file)] ?? 'application/octet-stream' });
    createReadStream(file).pipe(res);
  } catch { res.writeHead(404); res.end(); }
});
await new Promise(r => server.listen(0, '127.0.0.1', r));

// Cari Chrome: CHROMIUM_PATH, lalu bawaan Playwright, lalu lokasi umum.
function chromePath() {
  const c = [process.env.CHROMIUM_PATH, '/usr/bin/chromium', '/usr/bin/chromium-browser', '/usr/bin/google-chrome',
    'C:/Program Files/Google/Chrome/Application/chrome.exe', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'];
  return c.find(p => p && existsSync(p));
}
let browser;
try {
  const args = ['--disable-dev-shm-usage', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'];
  try { browser = await chromium.launch({ args, chromiumSandbox: false }); }
  catch { browser = await chromium.launch({ executablePath: chromePath(), args, chromiumSandbox: false }); }
  const page = await browser.newPage({ viewport: { width, height } });
  const errors = [];
  page.on('pageerror', e => { errors.push(e.message); console.error(e); });
  page.on('console', m => { if (m.type() === 'error') console.error('[halaman]', m.text()); });
  await page.goto(`http://127.0.0.1:${server.address().port}/${encodeURI(dir)}/index.html?batch=1`);
  await page.waitForFunction(() => window.ready === true, null, { timeout: 120000 });
  await mkdir(out, { recursive: true });

  const jobs = !range ? [...Array(total).keys()]
    : range.includes(':') ? (([a, b]) => Array.from({ length: b - a }, (_, i) => a + i))(range.split(':').map(Number))
    : range.split(',').map(Number);
  const t0 = Date.now();
  for (const n of jobs) {
    const name = path.join(out, `f_${String(n).padStart(5, '0')}.jpg`);
    if (process.env.RESUME === '1' && await stat(name).then(f => f.size > 100, () => false)) continue;
    const data = await page.evaluate(async n => {
      await window.renderFrame(n);
      if (window.captureFrame) return await window.captureFrame();
      if (window.tangkapLayar) return null;           // halaman berlapis (kanvas + teks HTML): pakai tangkapan layar
      const c = document.querySelector('canvas');
      return c ? c.toDataURL('image/jpeg', .93).split(',')[1] : null;
    }, n);
    if (errors.length) throw Error(errors.join('\n'));
    const buf = data ? Buffer.from(data, 'base64') : await page.screenshot({ type: 'jpeg', quality: 93 });
    await writeFile(name + '.tmp', buf); await rename(name + '.tmp', name);
    if (n % 30 === 0) console.log(`frame ${n}/${total}  ${Math.round((Date.now() - t0) / 1000)} dtk`);
  }
  console.log(`${jobs.length} frame selesai dalam ${Math.round((Date.now() - t0) / 1000)} detik -> ${out}`);
} finally { await browser?.close(); server.close(); }
