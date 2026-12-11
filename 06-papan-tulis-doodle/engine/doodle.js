// Mesin Papan Tulis Doodle: papan hijau, bingkai kayu, goresan kapur yang tergambar perlahan,
// tulisan muncul dari kiri ke kanan, penghapus menyapu papan antaradegan, subtitle di zona aman.
// Semua gambar adalah SVG; satu frame dibangun ulang dari waktu A (detik), jadi deterministik.
//
// Pakai:
//   const k = buatDoodle(elemen, config);
//   k.render(detik, {adegan: [fnAdegan1, ...], sapuan: [[mulai, selesai], ...], sub: [[mulai, selesai, 'teks *sorot*'], ...]});
// Di dalam fungsi adegan, panggil pembantu k.P, k.Ci, k.T, k.G, k.pop dan pakai k.A (detik sekarang).

export const C = {w: '#f4f1e8', y: '#ffd95a', p: '#ff9ec4', b: '#8ad3ff', o: '#ffb066', g: '#a8e6a1'};
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const ease = x => x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
export const back = x => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
export const HURUF = 'Comic Relief';

export async function muatHuruf() {
  const f = new FontFace(HURUF, `url(${new URL('./huruf/ComicRelief-Bold.ttf', import.meta.url).href})`, {weight: '700'});
  document.fonts.add(await f.load());
}

function papanSVG(W, H) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
<defs>
<radialGradient id="bgg" cx=".5" cy=".42" r=".85"><stop offset="0" stop-color="#3d7059"/><stop offset="1" stop-color="#21463a"/></radialGradient>
<filter id="smudge" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".004 .018" numOctaves="3" seed="3"/><feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1.3 -.5"/></filter>
<filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" seed="11"/><feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .5 -.2"/></filter>
</defs>
<rect width="${W}" height="${H}" fill="url(#bgg)"/>
<rect width="${W}" height="${H}" filter="url(#smudge)" opacity=".16"/>
<rect width="${W}" height="${H}" filter="url(#grain)" opacity=".25"/>
<rect x="22" y="22" width="${W - 44}" height="${H - 44}" fill="none" stroke="#7a4b22" stroke-width="44"/>
<rect x="46" y="46" width="${W - 92}" height="${H - 92}" fill="none" stroke="#a8713a" stroke-width="6"/>
<rect x="0" y="0" width="${W}" height="${H}" fill="none" stroke="#5a3515" stroke-width="6"/>
<rect x="46" y="${H - 132}" width="${W - 92}" height="46" rx="8" fill="#9a6a38"/>
<rect x="46" y="${H - 132}" width="${W - 92}" height="10" fill="#c58f55"/>
<rect x="130" y="${H - 154}" width="70" height="22" rx="6" fill="#f4f1e8"/>
<rect x="225" y="${H - 150}" width="60" height="18" rx="6" fill="#ffd95a"/>
<rect x="310" y="${H - 152}" width="64" height="20" rx="6" fill="#ff9ec4"/>
<rect x="${W - 340}" y="${H - 170}" width="150" height="38" rx="8" fill="#2c2c2c"/>
<rect x="${W - 340}" y="${H - 170}" width="150" height="16" rx="6" fill="#d2b27a"/>
</svg>`;
}

export function buatDoodle(el, config) {
  const W = config.width ?? 1080, H = config.height ?? 1920;
  el.innerHTML = '<div style="position:absolute;inset:0"></div><div style="position:absolute;inset:0"></div>';
  const [bg, fg] = el.children;
  bg.innerHTML = papanSVG(W, H);
  const k = {A: 0, W, H};
  let uid = 0;

  // Goresan kapur: path d tergambar dari awal ke akhir mulai detik t0 selama dur.
  k.P = (d, t0, dur, col = C.w, w = 9) => {
    const p = clamp((k.A - t0) / dur); if (p <= 0) return '';
    return `<path d="${d}" pathLength="1" stroke-dasharray="1 2" stroke-dashoffset="${(1 - ease(p)).toFixed(4)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  };
  // Lingkaran kapur.
  k.Ci = (cx, cy, r, t0, dur, col = C.w, w = 9) =>
    k.P(`M${cx - r} ${cy}a${r} ${r} 0 1 1 ${2 * r} 0a${r} ${r} 0 1 1 ${-2 * r} 0`, t0, dur, col, w);
  // Tulisan muncul dari kiri ke kanan (anchor 'middle' atau 'start').
  k.T = (s, x, y, size, col, t0, dur = .7, anchor = 'middle') => {
    const p = clamp((k.A - t0) / dur); if (p <= 0) return '';
    const w0 = s.length * size * .68 + 24, left = anchor === 'middle' ? x - w0 / 2 : x - 8, id = 'c' + (uid++);
    return `<clipPath id="${id}"><rect x="${left}" y="${y - size * 1.1}" width="${(w0 * p).toFixed(1)}" height="${size * 1.6}"/></clipPath><text x="${x}" y="${y}" font-size="${size}" fill="${col}" text-anchor="${anchor}" clip-path="url(#${id})" font-family="${HURUF}" font-weight="700">${s}</text>`;
  };
  // Grup yang "meletup" membesar di titik (x, y).
  k.G = (t0, x, y, inner, dur = .45) => {
    const p = clamp((k.A - t0) / dur); if (p <= 0) return '';
    const s = Math.max(.01, back(p));
    return `<g transform="translate(${x} ${y}) scale(${s.toFixed(3)}) translate(${-x} ${-y})">${inner}</g>`;
  };
  // Teks biasa (dipakai di dalam G).
  k.pop = (s, x, y, size, col) => `<text x="${x}" y="${y}" font-size="${size}" fill="${col}" text-anchor="middle" font-family="${HURUF}" font-weight="700">${s}</text>`;
  // Titik warna yang meletup.
  k.titik = (t0, x, y, col, r = 20) => k.G(t0, x, y, `<circle cx="${x}" cy="${y}" r="${r}" fill="${col}"/>`);

  function penghapus(p) {
    const x = -200 + (W + 400) * ease(p), tri = 1 - Math.abs(2 * ((p * 2.5) % 1) - 1), y = H * .17 + tri * H * .44;
    return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(Math.sin(p * 20) * 4).toFixed(1)})"><rect x="-95" y="-70" width="190" height="140" rx="18" fill="#2f2f2f"/><rect x="-95" y="-70" width="190" height="52" rx="18" fill="#d2b27a"/><rect x="-95" y="-40" width="190" height="22" fill="#d2b27a"/></g>`;
  }

  // Subtitle kapur: *kata* disorot kuning. Diletakkan di zona aman (agak ke kiri, di atas rak kapur).
  function subtitle(SUB) {
    const s = SUB?.find(c => k.A >= c[0] - .04 && k.A <= c[1] + .3); if (!s) return '';
    const words = []; let prevEnd = true;
    for (const seg of s[2].split(/(\*[^*]+\*)/).filter(Boolean)) {
      const h = seg[0] === '*', raw = h ? seg.slice(1, -1) : seg;
      raw.split(' ').forEach((t, i) => {
        if (!t) return;
        const sp = i === 0 ? (raw[0] === ' ' || prevEnd) : true;
        words.push({t, h, sp: words.length ? sp : false});
      });
      prevEnd = raw.endsWith(' ');
    }
    // pecah baris maksimal ±30 huruf, hanya di spasi
    const lines = []; let cur = [], len = 0;
    for (const w of words) {
      const add = w.t.length + (cur.length && w.sp ? 1 : 0);
      if (len + add > 30 && cur.length && w.sp) { lines.push(cur); cur = []; len = 0; }
      cur.push(w); len += w.t.length + (cur.length > 1 && w.sp ? 1 : 0);
    }
    if (cur.length) lines.push(cur);
    const lh = 64, y0 = H * .75 - (lines.length - 1) * lh, fi = clamp((k.A - (s[0] - .04)) / .12);
    return `<g opacity="${fi}">` + lines.map((ln, i) => `<text x="${W / 2 - 60}" y="${y0 + i * lh}" font-size="50" text-anchor="middle" font-family="${HURUF}" font-weight="700" style="paint-order:stroke;stroke:#15301f;stroke-width:11px;stroke-linejoin:round">${ln.map((w, j) => `<tspan fill="${w.h ? C.y : '#ffffff'}">${j > 0 && w.sp ? ' ' : ''}${w.t}</tspan>`).join('')}</text>`).join('') + '</g>';
  }

  // Menggambar satu frame pada detik t.
  // adegan: daftar fungsi () => stringSVG; sapuan: [mulai, selesai] penghapus di antara adegan.
  k.render = (t, {adegan, sapuan = [], sub = []}) => {
    k.A = t; uid = 0;
    let idx = sapuan.filter(s => k.A >= s[1]).length, sw = null;
    sapuan.forEach(([a, b], i) => { if (k.A >= a && k.A < b) { idx = i; sw = (k.A - a) / (b - a); } });
    const seed = (Math.floor(k.A * 8) % 3) + 1;     // kapur sedikit "bergetar" 8x per detik
    const scene = adegan[Math.min(idx, adegan.length - 1)]();
    let clip = '', er = '';
    if (sw !== null) {
      const x = -200 + (W + 400) * ease(sw);
      clip = `<clipPath id="swc"><rect x="${x.toFixed(1)}" y="0" width="${Math.max(0, W - x).toFixed(1)}" height="${H}"/></clipPath>`;
      er = penghapus(sw);
    }
    fg.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><defs>
<filter id="ch" x="-3%" y="-3%" width="106%" height="106%"><feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="2" seed="${seed}" result="n1"/><feDisplacementMap in="SourceGraphic" in2="n1" scale="6" xChannelSelector="R" yChannelSelector="G" result="d"/><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="7" result="n2"/><feColorMatrix in="n2" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.4 2.0" result="m"/><feComposite in="d" in2="m" operator="in"/></filter>${clip}</defs>
<g ${sw !== null ? 'clip-path="url(#swc)"' : ''}><g filter="url(#ch)">${scene}</g></g>${er}${subtitle(sub)}</svg>`;
  };
  return k;
}

// Kartu penutup kapur: ajakan, 4 ikon media sosial umum (bukan logo resmi), nama akun sekali, alamat situs.
export function penutup(k, t0, {ajakan = 'IKUTI TERUS YA!', nama = 'Nama Anda', situs = 'situsanda.com'} = {}) {
  const {P, Ci, T} = k; let o = '';
  o += T(ajakan, 540, 420, 80, C.y, t0, 1.0);
  const xs = [240, 420, 600, 780], y = 720, ts = [.6, 1.0, 1.4, 1.8].map(d => t0 + d);
  // Instagram (kotak membulat + lensa)
  o += P(`M${xs[0] - 48} ${y - 48} h96 a26 26 0 0 1 26 26 v70 a26 26 0 0 1 -26 26 h-96 a26 26 0 0 1 -26 -26 v-70 a26 26 0 0 1 26 -26 z`, ts[0], .5, C.p, 8)
    + Ci(xs[0] + 13, y, 24, ts[0] + .3, .3, C.p, 8);
  // TikTok (not musik)
  o += P(`M${xs[1] + 6} ${y - 56} V${y + 22} M${xs[1] + 6} ${y - 56} C${xs[1] + 8} ${y - 26} ${xs[1] + 34} ${y - 24} ${xs[1] + 46} ${y - 22}`, ts[1], .5, C.b, 10)
    + Ci(xs[1] - 18, y + 28, 24, ts[1] + .25, .3, C.b, 10);
  // YouTube (layar + segitiga)
  o += P(`M${xs[2] - 50} ${y - 42} h100 a22 22 0 0 1 22 22 v40 a22 22 0 0 1 -22 22 h-100 a22 22 0 0 1 -22 -22 v-40 a22 22 0 0 1 22 -22 z`, ts[2], .5, C.o, 8)
    + P(`M${xs[2] - 12} ${y - 22} L${xs[2] + 26} ${y} L${xs[2] - 12} ${y + 22} Z`, ts[2] + .3, .3, C.o, 8);
  // Facebook (lingkaran + huruf f)
  o += Ci(xs[3], y, 56, ts[3], .5, C.b, 8) + P(`M${xs[3] + 16} ${y - 34} h-14 q-14 0 -14 14 V${y + 50} M${xs[3] - 26} ${y} h40`, ts[3] + .3, .4, C.b, 9);
  o += T(nama, 540, 930, 72, C.w, t0 + 2.2, .9);
  o += T(situs, 540, 1060, 60, C.b, t0 + 2.9, 1.0);
  o += P('M240 1090 q60 -14 120 0 t120 0 t120 0 t120 0', t0 + 3.6, .5, C.b, 7);
  return o;
}
