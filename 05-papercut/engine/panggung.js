// Panggung Paper Cut: kamera paralaks, lapisan pop-up, latar luar/dalam ruang, aktor, dan judul.
// Diambil dari episode nyata dan dibuat dapat dipakai ulang. Panggil buatPanggung() sekali di setup().
import {W, H, clamp, ease, outBack, lerp, css, makeTexture, finish, loadFont, makeTimeline} from './engine.js';
import * as A from './assets.js';
import * as F from './figures.js';
import {karakter, mulutBuatan} from './karakter.js';

export async function muatHuruf() {
  const [display, small] = await Promise.all([
    loadFont(new URL('./huruf/display.typeface.json', import.meta.url).href),
    loadFont(new URL('./huruf/small.typeface.json', import.meta.url).href),
  ]);
  return {display, small};
}

// Warna latar siap pakai.
export const KULIT = {
  senja: {sky: 0x739098, band: 0x8aa3a8, far: 0x8a9f9c, mid: 0x74876a, hill: 0x66774a, ground: [0x6f7f4f, 0xb07a4a, 0x8f6342, 0x6b4631, 0x4d3324], sun: false},
  biru:  {sky: 0x6f98ab, band: 0xa9c6cb, far: 0x8fa9a0, mid: 0x7d8f62, hill: 0x6f7f4f, ground: [0x7f9457, 0xcf8944, 0xb68455, 0x8b5737, 0x5f3d2a], sun: true},
  tanah: {sky: 0xc9ab82, band: 0xdcc29a, far: 0xb6a07c, mid: 0x9f9a68, hill: 0x8a8a58, ground: [0x8f9a5c, 0xc98a4b, 0xb07a4a, 0x8b5737, 0x5f3d2a], sun: true},
};
const bands = g => [{c: g[0], dy: 0, amp: 10, f: .014, ph: 0}, {c: g[1], dy: 90, amp: 12, f: .011, ph: 1.7}, {c: g[2], dy: 170, amp: 12, f: .012, ph: 3.1}, {c: g[3], dy: 250, amp: 14, f: .010, ph: 4.4}, {c: g[4], dy: 340, amp: 12, f: .013, ph: .8}];
const FAR = [[-220, 1200], [-60, 1000], [120, 1180], [330, 900], [540, 1190], [760, 980], [960, 1200], [1150, 1040], [1320, 1200]];
const MID = [[-200, 1300], [0, 1180], [220, 1300], [470, 1130], [700, 1300], [900, 1190], [1100, 1310], [1300, 1250]];
const HILL = [[-200, 1500], [40, 1370], [260, 1480], [560, 1450], [880, 1500], [1140, 1380], [1320, 1500]];

/**
 * @param ctx      konteks kanvas 2D
 * @param fonts    hasil muatHuruf()
 * @param mouth    daftar bukaan mulut per frame (mouth.json) atau null untuk mulut buatan
 */
export function buatPanggung(ctx, fonts, mouth = null) {
  // S = keadaan frame: t (detik total), local (detik dalam adegan), p (0..1 kemajuan adegan),
  // len (panjang adegan), f (nomor frame), sp (waktu stop-motion 12 gambar/detik), zoom, pan.
  const S = {t: 0, local: 0, p: 0, len: 1, f: 0, sp: 0, zoom: [1, 1.05], pan: [-14, 14]};

  // Kamera: lapisan dekat (d=1) bergeser dan membesar lebih banyak dari lapisan jauh (d=0).
  function cam(d, fn) {
    ctx.save(); ctx.translate(W / 2, H * .62);
    const z = 1 + (lerp(S.zoom[0], S.zoom[1], S.p) - 1) * (.3 + .7 * d); ctx.scale(z, z);
    ctx.translate(-W / 2 - lerp(S.pan[0], S.pan[1], S.p) * d, -H * .62 - 40); fn(); ctx.restore();
  }
  // Lapisan pop-up: muncul setelah `delay` detik, tumbuh dari bawah (atau dari atas bila up).
  // fn menerima l (0,25..1) untuk dipakai sebagai lift/bayangan.
  function Lyr(d, delay, fn, o = {}) {
    const {dist = 800, dur = .55, up = false, fade = true} = o;
    cam(d, () => {
      if (S.local < delay) return;
      const q = outBack((S.local - delay) / dur, 1.2), dy = (1 - q) * dist;
      ctx.save(); ctx.globalAlpha = fade ? clamp((S.local - delay) / .15) : 1; ctx.translate(0, up ? -dy : dy);
      fn(.25 + .75 * clamp(q)); ctx.restore();
    });
  }
  const D = d => .04 + d * .3;   // jeda dasar: lapisan jauh tumbuh lebih dulu

  // Latar luar ruang: langit, matahari, awan, gunung jauh, gunung tengah, bukit, lapisan tanah.
  function luar(kulit = 'biru', {sun = true, ground = true, sunAt = [830, 690]} = {}) {
    const K = KULIT[kulit];
    cam(0, () => A.sky(ctx, K.sky, K.band));
    if (K.sun && sun) Lyr(.05, .05, l => A.sun(ctx, sunAt[0], sunAt[1], 255, S.t, l), {dist: 700});
    [[260, 430, 1, 0, .5], [800, 770, .8, 1, .9], [470, 980, .7, 2, .7]].forEach(([x, y, s, seed, spd], i) =>
      Lyr(.1 + i * .03, .12 + i * .07, l => A.cloud(ctx, x + Math.sin(S.t * .25 * spd + i) * 40, y, s, seed, l * .7), {dist: 900}));
    Lyr(.2, D(.2), l => A.ridge(ctx, FAR, 1500, K.far, {lift: l * .7}), {dist: 700});
    Lyr(.3, D(.3), l => A.ridge(ctx, MID, 1600, K.mid, {lift: l * .8, facet: .16}), {dist: 700});
    if (ground) {
      Lyr(.5, D(.5), l => A.ridge(ctx, HILL, 1700, K.hill, {lift: l * .9, facet: .15}), {dist: 700});
      Lyr(.62, D(.62), l => A.strata(ctx, 1500, bands(K.ground), S.t, l), {dist: 700});
    }
  }
  // Latar dalam ruang: 'arsip' (rak buku) atau 'kelas' (garis dinding).
  function dalam(jenis = 'arsip') {
    const arsip = jenis === 'arsip';
    cam(0, () => { ctx.fillStyle = css(arsip ? 0x758b85 : 0xa1b4b1); ctx.fillRect(-200, -200, W + 400, H + 400); });
    if (arsip) Lyr(.15, .05, l => F.shelving(ctx, 330, 1500, l), {dist: 900});
    else Lyr(.15, .05, l => { F.wallLine(ctx, 1010, l); F.wallLine(ctx, 300, l); }, {dist: 900});
    const wood = arsip ? [0xc59a6a, 0xb98d65, 0x9c6f48, 0x7a4a34, 0x5f3d2a] : [0xc9a67f, 0xbc9670, 0xa27651, 0x865b45, 0x5f3d2a];
    Lyr(.62, D(.62), l => A.strata(ctx, 1500, bands(wood), S.t, l), {dist: 700});
  }
  // Aktor (karakter slot) dengan animasi baku: napas, kedip, mulut, miring kepala.
  // bicara: true = mulut bergerak (dari mouth.json bila ada, bila tidak memakai mulut buatan).
  function aktor(x, y, s, pose, delay, {bicara = true, wave = 0} = {}) {
    Lyr(.8, delay, l => {
      const sp = S.sp, m = !bicara ? 0 : mouth ? (mouth[S.f] || 0) : mulutBuatan(S.t), talk = m > .02;
      const bt = ((sp - 1.2) % 2.4 + 2.4) % 2.4;
      karakter(ctx, {x, y, s, pose, wave, jaw: talk ? m : 0, blink: bt < .13 ? 1 : 0, breath: Math.sin(sp * 3.2),
        tilt: talk ? Math.sin(sp * 9) * 1.6 : Math.sin(sp * 1.5) * .6, lift: l});
    }, {dist: 1100, dur: .7});
  }
  // Papan judul turun dari atas (1 atau 2 baris).
  function judul(lines, delay = .1, w = 900) {
    Lyr(1, delay, () => A.heading(ctx, fonts, lines, 540, 330, 1, w), {dist: 520, up: true, dur: .6});
  }

  // Menyusun fungsi frame dari daftar adegan + kamera per adegan.
  function buatFrame(config, adegan, kamera = {}) {
    const tex = makeTexture(W, H);
    const timeline = makeTimeline(config.shots, config.duration, config.fps);
    return function frame(index) {
      const f = timeline.atFrame(index);
      Object.assign(S, {t: f.time, local: f.local, p: clamp(f.progress), len: f.len, f: index,
        sp: Math.floor(f.local * 12) / 12 + f.start});
      [S.zoom, S.pan] = kamera[f.shot] ?? [[1, 1.05], [-14, 14]];
      ctx.clearRect(0, 0, W, H);
      adegan[f.shot]();
      finish(ctx, tex);
      // masuk dan keluar dari gelap hangat
      const dark = Math.max(1 - ease(0, .25, f.time), 1 - ease(0, .46, Math.max(0, config.duration - f.time)));
      if (dark > 0) { ctx.fillStyle = `rgba(36,20,10,${dark * .92})`; ctx.fillRect(0, 0, W, H); }
    };
  }

  return {S, cam, Lyr, D, luar, dalam, aktor, judul, buatFrame};
}
