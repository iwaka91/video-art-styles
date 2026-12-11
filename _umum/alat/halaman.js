// Pemuat halaman bersama untuk semua contoh berbasis kanvas.
// Dipakai di index.html contoh:  <script type="module" src="../../../_umum/alat/halaman.js"></script>
//
// - Membaca ./timeline.json di folder contoh (width, height, fps, totalFrames, module).
// - Mengimpor modul adegan (default "scenes.js") yang mengekspor async setup(canvas, config) -> {frame(n)}.
// - Mengisi window.renderFrame dan window.ready (kontrak alat render).
// - Di luar mode render (?batch), menampilkan penggeser frame dan tombol putar.
const base = new URL('./', location.href);
const config = await fetch(new URL('timeline.json', base)).then(r => r.json());
config.totalFrames ??= Math.round(config.duration * config.fps);
const canvas = document.querySelector('canvas') ?? document.body.appendChild(document.createElement('canvas'));
canvas.width = config.width ?? 1080;
canvas.height = config.height ?? 1920;
const mod = await import(new URL(config.module ?? 'scenes.js', base).href);
const video = await mod.setup(canvas, config);
window.renderFrame = n => video.frame(n);
window.timeline = config;

if (!new URLSearchParams(location.search).has('batch')) {
  document.body.style.cssText = 'margin:0;background:#1d1d22;display:grid;place-items:center;min-height:100svh;font:14px sans-serif;color:#ddd';
  canvas.style.cssText = 'max-width:100vw;max-height:calc(100svh - 60px);display:block';
  const bar = document.body.appendChild(document.createElement('div'));
  bar.style.cssText = 'position:fixed;bottom:12px;display:flex;gap:10px;align-items:center';
  bar.innerHTML = '<button>▶</button><input type="range" min="0" style="width:min(70vw,460px)"><span></span>';
  const [btn, slider, info] = bar.children;
  slider.max = config.totalFrames - 1;
  let playing = false, start = 0, from = 0;
  const show = async n => { slider.value = n; info.textContent = `${n} · ${(n / config.fps).toFixed(2)} dtk`; await video.frame(n); };
  slider.oninput = () => { playing = false; btn.textContent = '▶'; show(+slider.value); };
  btn.onclick = () => { playing = !playing; btn.textContent = playing ? '❚❚' : '▶'; start = performance.now(); from = +slider.value; if (playing) loop(); };
  async function loop() {
    if (!playing) return;
    const n = Math.min(config.totalFrames - 1, from + Math.floor((performance.now() - start) / 1000 * config.fps));
    await show(n);
    if (n >= config.totalFrames - 1) { playing = false; btn.textContent = '▶'; return; }
    requestAnimationFrame(loop);
  }
  await show(0);
}
window.ready = true;
