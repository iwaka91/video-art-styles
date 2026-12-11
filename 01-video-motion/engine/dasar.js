// ===== Mesin Video Motion 2D: dasar video =====
// Latar (kertas bertitik, laut), judul poin bernomor, subtitle dibakar dengan sorotan kata,
// transisi sapuan antaradegan, vinyet, kartu penutup, dan perakit frame.
// Butuh core.js, bantu.js, art.js dimuat lebih dulu.

const SAFE = {top: 250, bottom: 1480, right: 930};   // zona aman 1080x1920

// Judul poin (1, 2, 3, ...) di zona aman atas.
function heading(t, t0, t1, n, title) {
  const w = measure(title, 50) + 150;
  const s = `<g filter="url(#drop)"><rect x="${-w / 2}" y="-50" width="${w}" height="100" rx="50" fill="#fff" ${OL} stroke-width="7"/></g><circle cx="${-w / 2 + 50}" cy="0" r="40" fill="${C.yel}" ${OL} stroke-width="6"/>${T(-w / 2 + 50, 17, String(n), {size: 50, fill: C.navy, weight: 800})}${T(30, 17, title, {size: 50, fill: C.navy})}`;
  return pop(t, t0, t1, 540, 330, s, {rise: 20, din: .45});
}
// Judul biasa tanpa nomor (pil putih).
function judul(t, t0, t1, title, o = {}) {
  return pop(t, t0, t1, 540, o.y ?? 330, pill(0, 0, title, {size: o.size ?? 50, bg: '#fff', fill: C.navy, border: C.navy, padx: 40}), {rise: 20, din: .45});
}

// ---------- subtitle dibakar (zona aman: hindari ±250 px atas, ±450 px bawah, ±150 px kanan)
// CAP = [{t0, t1, text}], SOROT = {kuning: ['kata', 'dua kata'], merah: [...]}
function buatCaptions(CAP, SOROT = {}, END = 1e9) {
  const list = [...(SOROT.kuning || []).map(p => [p.toLowerCase().split(' '), '#FFD23F']),
    ...(SOROT.merah || []).map(p => [p.toLowerCase().split(' '), '#FF6A5A'])].sort((a, b) => b[0].length - a[0].length);
  function hlWords(text) {
    const words = text.split(' '), norm = words.map(w => w.toLowerCase().replace(/[^a-z0-9\-]/g, '')), col = words.map(() => null);
    for (const [pw, cc] of list) for (let i = 0; i + pw.length <= norm.length; i++) {
      if (col.slice(i, i + pw.length).some(x => x)) continue;
      if (pw.every((x, j) => norm[i + j] === x)) for (let j = 0; j < pw.length; j++) col[i + j] = cc;
    }
    return words.map((w, i) => ({w, c: col[i]}));
  }
  const CAPX = 520, MAXW = 840;
  return function captions(t) {
    if (t >= END - 0.05) return '';
    let k = -1; for (let i = 0; i < CAP.length; i++) if (t >= CAP[i].t0 - 0.08) k = i;
    if (k < 0) return '';
    const cur = CAP[k], nxt = CAP[k + 1], tEnd = Math.min(nxt ? nxt.t0 - 0.1 : 999, cur.t1 + 0.45);
    if (t > tEnd) return '';
    const a = P(t, cur.t0 - 0.08, .16), b = P(t, tEnd - 0.12, .12), ws = hlWords(cur.text);
    let size = 56, lines;
    for (; size >= 44; size -= 2) {
      lines = [[]]; let lw = 0; const sp = measure(' ', size);
      for (const w of ws) { const ww = measure(w.w, size); if (lw + ww > MAXW && lines[lines.length - 1].length) { lines.push([]); lw = 0; } lines[lines.length - 1].push(w); lw += ww + sp; }
      if (lines.length <= 2) break;
    }
    const lh = size * 1.22, n = lines.length;
    let s = '';
    lines.forEach((L, i) => {
      const y = (i - (n - 1) / 2) * lh + size * .36;
      const tsp = L.map((w, j) => `<tspan${w.c ? ` fill="${w.c}"` : ''}>${esc(w.w)}${j < L.length - 1 ? ' ' : ''}</tspan>`).join('');
      s += `<text x="0" y="${fmt(y)}" font-family="Poppins" font-weight="700" font-size="${size}" fill="#fff" text-anchor="middle" stroke="${C.ink}" stroke-width="13" stroke-linejoin="round" paint-order="stroke" xml:space="preserve">${tsp}</text>`;
    });
    return G(tr(CAPX, 1408 + 14 * (1 - eo(a)), lerp(.93, 1, eo(a))), clamp(a * 1.6) * (1 - b), `<g filter="url(#tsh)">${s}</g>`);
  };
}

// ---------- transisi sapuan miring berwarna di setiap batas adegan (pusat sapuan = batas)
// ikon (opsional) = fungsi yang mengembalikan SVG kecil yang ikut lewat, mis. () => clove()
function buatWipe(batas, ikon = null, warna = [C.yel, '#F05A3B', '#1B7186', '#46B7C4']) {
  return function wipe(t) {
    let s = '';
    for (const b of batas) {
      const p = P(t, b - 0.35, .7); if (p <= 0 || p >= 1) continue;
      const cx = lerp(-1260, W + 1260, eio(p));
      const poly = (x0, w, col) => `<path d="M${fmt(x0 - w / 2 + 257)} 0 L${fmt(x0 + w / 2 + 257)} 0 L${fmt(x0 + w / 2 - 257)} ${H} L${fmt(x0 - w / 2 - 257)} ${H}Z" fill="${col}"/>`;
      s += poly(cx + 940, 140, warna[0]) + poly(cx + 860, 60, warna[1]) + poly(cx, 1800, warna[2]) + poly(cx - 940, 110, warna[3]);
      if (ikon) s += G(tr(cx, H / 2, .9, -20), undefined, `<g transform="scale(1.6)">${ikon()}</g>`);
    }
    return s;
  };
}
function vignette() { return `<rect width="${W}" height="${H}" fill="url(#vg2)"/>`; }
const DEFS4 = `<defs><linearGradient id="vg2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#10142A" stop-opacity=".30"/><stop offset=".2" stop-color="#10142A" stop-opacity="0"/><stop offset=".74" stop-color="#10142A" stop-opacity="0"/><stop offset="1" stop-color="#10142A" stop-opacity=".5"/></linearGradient></defs>`;

// Latar kertas krem bertitik dengan cahaya lembut di tengah.
function bgPaper(t, col = '#FFF6E3') { return `<rect width="${W}" height="${H}" fill="${col}"/><rect width="${W}" height="${H}" fill="url(#dots)"/><ellipse cx="540" cy="760" rx="620" ry="560" fill="url(#gGlowG)" opacity=".55"/>`; }
// Latar langit + matahari + awan + laut berombak. kind: 'dawn' | 'night' | 'trop' | 'desert'; hy = garis cakrawala.
function bgSea(t, kind = 'dawn', hy = 1040) {
  const sky = {dawn: 'gDawn', night: 'gNight', trop: 'gTrop', desert: 'gDesert'}[kind] || 'gDawn';
  let s = `<rect width="${W}" height="${H}" fill="url(#${sky})"/>`;
  if (kind === 'dawn') s += sun(540, hy - 40, 120, t);
  if (kind === 'trop') s += sun(820, 560, 90, t);
  if (kind === 'night') {
    for (let i = 0; i < 40; i++) { const x = (Math.sin(i * 91.3) * .5 + .5) * W, y = (Math.sin(i * 37.7) * .5 + .5) * hy * .8, k = .6 + .4 * Math.sin(t * 3 + i); s += `<circle cx="${fmt(x)}" cy="${fmt(y)}" r="${fmt(2 + k * 2.5)}" fill="#FFF6D6" opacity="${fmt(.5 + .4 * k)}"/>`; }
    s += `<circle cx="840" cy="420" r="70" fill="#FFF0B8"/>`;
  }
  s += cloud(((t * 14 + 180) % 1500) - 200, 380, 1.1, .9) + cloud(((t * 9 + 800) % 1500) - 200, 560, .8, .8);
  s += wavesBelow(t, hy, kind === 'night' ? ['#2F8FA6', '#257A92', '#1A6280', '#124B66'] : ['#46B7C4', '#35A3B5', '#2A8DA3', '#1F778F'], kind === 'night' ? 100 : 84);
  return s;
}

// ---------- kartu penutup: ajakan, 4 ikon media sosial umum (bukan logo resmi), nama akun sekali, situs
const IKON_SOSMED = [
  `<rect x="-34" y="-34" width="68" height="68" rx="20" fill="none" stroke="#fff" stroke-width="8"/><circle r="15" fill="none" stroke="#fff" stroke-width="8"/><circle cx="20" cy="-20" r="5" fill="#fff"/>`,
  `<path d="M4 -36 V18" stroke="#fff" stroke-width="10" stroke-linecap="round"/><circle cx="-12" cy="20" r="16" fill="none" stroke="#fff" stroke-width="9"/><path d="M4 -36 Q10 -14 32 -14" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round"/>`,
  `<rect x="-40" y="-28" width="80" height="56" rx="18" fill="none" stroke="#fff" stroke-width="8"/><path d="M-10 -14 L16 0 L-10 14Z" fill="#fff"/>`,
  `<circle r="36" fill="none" stroke="#fff" stroke-width="8"/><path d="M12 -20 h-8 q-10 0 -10 10 V36 M-16 2 h28" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round"/>`,
];
function endCard(t, t0, {ajakan1 = 'Suka videonya?', ajakan2 = 'Yuk, belajar bareng!', nama = 'Nama Anda', situs = 'situsanda.com', karakterSVG = null} = {}) {
  let s = `<rect width="${W}" height="${H}" fill="url(#endG)"/>`;
  s += `<g transform="translate(540 900) rotate(${fmt(t * 6)})" opacity=".07">${[...Array(16)].map((_, i) => `<path d="M0 0 L-90 -1400 L90 -1400Z" fill="#fff" transform="rotate(${i * 22.5})"/>`).join('')}</g>`;
  for (let i = 0; i < 46; i++) {
    const sd = Math.sin(i * 91.3) * 0.5 + 0.5, sd2 = Math.sin(i * 17.7) * 0.5 + 0.5;
    const x = sd * 1080 + Math.sin(t * 1.5 + i) * 30, y = ((sd2 * 2000 + (t - t0) * (120 + sd * 140)) % 2100) - 100;
    const col = [C.yel, C.red, C.pink, C.org, '#fff'][i % 5];
    s += `<rect x="-9" y="-5" width="18" height="10" rx="3" fill="${col}" transform="translate(${fmt(x)} ${fmt(y)}) rotate(${fmt(t * 120 * (sd - .5) + i * 30)})" opacity=".6"/>`;
  }
  s += pop(t, t0 + .25, null, 540, 330, T(0, 0, ajakan1, {size: 66, fill: '#fff', stroke: '#262A47', sw: 16}), {rise: 20});
  s += pop(t, t0 + .5, null, 540, 450, T(0, 0, ajakan2, {size: 80, fill: C.yel, stroke: '#262A47', sw: 16}), {rise: 20});
  if (karakterSVG) s += pop(t, t0 + .4, null, 540, 1040, karakterSVG, {rise: 60, from: .6});
  IKON_SOSMED.forEach((ic, i) => { s += pop(t, t0 + 1.0 + i * .18, null, 270 + i * 180, 1200, `<circle r="62" fill="#ffffff22"/>${ic}`, {rise: 30}); });
  s += pop(t, t0 + 1.9, null, 540, 1350, T(0, 0, nama, {size: 64, fill: '#fff'}), {rise: 20});
  s += pop(t, t0 + 2.3, null, 540, 1440, T(0, 0, situs, {size: 48, fill: C.yel, weight: 500}), {rise: 20});
  return s;
}

// Perakit satu frame SVG penuh: adegan aktif + vinyet + subtitle + sapuan.
// adegan = [fn(t), ...], batas = [0, b1, b2, ...] detik mulai tiap adegan, akhir = detik kartu penutup.
function buatFrame({adegan, batas, akhir, penutup, captions = () => '', wipe = () => ''}) {
  return function frameSVG(t) {
    let k = 0; for (let i = 1; i < batas.length; i++) if (t >= batas[i]) k = i;
    const body = t >= akhir ? penutup(t) : adegan[k](t) + vignette();
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${DEFS}${DEFS3}${DEFS4}${body}${captions(t)}${wipe(t)}</svg>`;
  };
}
