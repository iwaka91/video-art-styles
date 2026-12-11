// Contoh 01 · Paper Cut: "Bagaimana kita tahu masa lalu?" (26 detik, 5 adegan, tanpa narasi).
// Pola yang ditiru: tiap adegan menyusun lapisan dari belakang ke depan dengan Lyr(kedalaman, jeda, gambar).
// Waktu adegan ada di timeline.json; kamera tiap adegan di KAMERA di bawah.
import {ease, lerp, layer, roundRect, text} from '../../engine/engine.js';
import * as A from '../../engine/assets.js';
import * as F from '../../engine/figures.js';
import {buatPanggung, muatHuruf} from '../../engine/panggung.js';

export async function setup(canvas, config) {
  const ctx = canvas.getContext('2d');
  const fonts = await muatHuruf();
  // Bila ada rekaman suara: const mouth = await fetch(new URL('mouth.json', import.meta.url)).then(r => r.json());
  const P = buatPanggung(ctx, fonts, null);
  const {S, Lyr, luar, dalam, aktor, judul} = P;

  const adegan = {
    // 1. Hook: jam berputar, buku terbuka, prasasti muncul.
    hook() {
      luar('senja', {sun: false});
      Lyr(.45, .3, l => F.tree(ctx, 150, 1500, .62, S.t, 2, l));
      Lyr(.45, .34, l => A.palm(ctx, 950, 1500, .8, S.t, 4, l));
      Lyr(.6, .2, l => F.clock(ctx, 540, 800, .5 + .38 * ease(.04, .55, S.p), -S.p * 264, l), {dist: 1100});
      judul(['Bagaimana kita tahu?'], .05);
      Lyr(.8, .35, l => {
        const k = ease(.2, .78, S.p);
        ctx.save(); ctx.translate(0, -40 * k); F.stone(ctx, 540, 1570, .001 + k, l); ctx.restore();
        F.book(ctx, 540, 1600, 1.35, {open: ease(0, .6, S.p), w: 440, lift: l});
      }, {dist: 700});
      Lyr(.9, .55, l => F.pottery(ctx, 135, 1590, 1.1, l), {dist: 500});
      Lyr(.9, .65, l => F.scroll(ctx, 945, 1585, 1.0, l, -12), {dist: 500});
    },
    // 2. Sapaan: papan judul seri + karakter melambai.
    sapaan() {
      luar('biru');
      Lyr(.5, .34, l => F.house(ctx, 175, 1500, .78, l));
      Lyr(.5, .4, l => F.tree(ctx, 935, 1500, .7, S.t, 8, l));
      Lyr(1, .2, () => A.plaque(ctx, fonts, 540, 330, 1, 'CONTOH PAPER CUT', 'Si Bulat'), {dist: 520, up: true, dur: .6});
      const wv = Math.sin(S.sp * 7.2) * ease(.3, .7, S.local) * (1 - ease(S.len - .5, S.len, S.local));
      aktor(540, 1570, 1.05, 'sapa', .45, {wave: wv});
      Lyr(.9, 1.2, () => {
        const tw = ease(0, .4, S.local - 1.2);
        A.star(ctx, 830, 810 + Math.sin(S.t * 3) * 8, .9 * tw * (1 + .12 * Math.sin(S.t * 6)), S.t * .5);
        A.star(ctx, 205, 880, .55 * tw, -S.t * .4); A.dot(ctx, 900, 930, 9 * tw);
      }, {dist: 0, fade: false});
    },
    // 3. Bukti: tiga alas pamer muncul bergantian (batu, daun lontar, kertas).
    bukti() {
      dalam('arsip');
      judul(['Jejak masa lalu']);
      const alas = (x, label, l) => {
        layer(ctx, roundRect(x - 150, 1444, 300, 92, 8), 0xca9867, {lift: l, rim: .3});
        layer(ctx, roundRect(x - 120, 1466, 240, 50, 8), 0x584337, {lift: .1, rim: .15});
        text(ctx, fonts.small, label, 34, x, 1502, 0xffe4b1, {lift: 0, rim: 0, spacing: 2});
      };
      Lyr(.85, .5, l => { alas(210, 'Batu', l); F.stone(ctx, 210, 1444, .92, l); }, {dist: 600, dur: .5});
      Lyr(.85, 1.9, l => { alas(540, 'Daun lontar', l); F.lontar(ctx, 540, 1444, 1.0, l); }, {dist: 600, dur: .5});
      Lyr(.85, 3.3, l => { alas(870, 'Kertas', l); F.sheet(ctx, 870, 1444, 1.15, {lift: l, rot: -6}); }, {dist: 600, dur: .5});
    },
    // 4. Perjalanan: kapal menyeberang di antara dua daratan.
    perjalanan() {
      luar('biru', {ground: false, sunAt: [800, 640]});
      Lyr(.4, .2, l => A.water(ctx, 1270, S.t), {dist: 600});
      Lyr(.45, .34, l => F.columns(ctx, 130, 1360, .5, l * .7), {dist: 600});
      Lyr(.45, .4, l => { F.house(ctx, 985, 1345, .5, l * .7); A.palm(ctx, 800, 1350, .5, S.t, 2, l * .6); }, {dist: 600});
      Lyr(.55, .5, l => F.ship(ctx, lerp(260, 820, ease(0, 1, S.p)), 1470 + Math.sin(S.t * 2.4) * 8, 1.3, S.t, l), {dist: 700});
      Lyr(.7, .25, l => A.water(ctx, 1470, S.t + 2), {dist: 600});
      judul(['Kisah perjalanan']);
    },
    // 5. Refleksi: karakter mengajak, hati dan bintang, pertanyaan penutup.
    refleksi() {
      luar('biru', {sunAt: [830, 700]});
      Lyr(.5, .34, l => F.tree(ctx, 150, 1500, .7, S.t, 7, l));
      Lyr(.5, .4, l => A.palm(ctx, 960, 1500, .82, S.t, 5, l));
      aktor(540, 1570, 1.05, 'senang', .4, {wave: Math.sin(S.sp * 8) * .5});
      Lyr(.95, .9, () => {
        const k = ease(0, .5, S.local - .9), bob = Math.sin(S.t * 2.6) * 10;
        F.heart(ctx, 150, 930 + bob, 1.1 * k); F.heart(ctx, 930, 880 - bob, .95 * k, 0xff8fb0);
        A.star(ctx, 980, 1010, .6 * k, S.t * .4); A.star(ctx, 95, 1060, .5 * k, -S.t * .4);
      }, {dist: 0, fade: false});
      Lyr(1, 1.2, () => A.heading(ctx, fonts, ['Menurutmu,', 'apa guna sejarah?'], 540, 330, 1, 900), {dist: 200, up: true, dur: .5});
    },
  };
  // Dorongan zoom [awal, akhir] dan geser [awal, akhir] per adegan; arahnya dibuat bergantian.
  const KAMERA = {
    hook: [[1, 1.07], [-18, 18]], sapaan: [[1, 1.05], [16, -10]], bukti: [[1, 1.04], [-24, 24]],
    perjalanan: [[1, 1.04], [-20, 20]], refleksi: [[1, 1.06], [-12, 10]],
  };
  return {frame: P.buatFrame(config, adegan, KAMERA)};
}
