// Contoh 01 · Papan Tulis Doodle: "Sumber sejarah" (21,5 detik, 4 adegan, tanpa narasi).
// Pola yang ditiru:
//   - Tiap adegan adalah fungsi yang mengembalikan potongan SVG dari pembantu kapur (P, Ci, T, G).
//   - Angka kedua tiap pembantu = detik mulai tergambar. Samakan dengan detik kalimat di narasi.
//   - SAPUAN = waktu penghapus di antara adegan (taruh di jeda antarkalimat).
//   - SUB = subtitle; *kata* disorot kuning.
import {buatDoodle, muatHuruf, penutup, C, clamp, back} from '../../engine/doodle.js';
import {karakter, mulutBuatan} from '../../engine/karakter.js';

const SAPUAN = [[4.0, 4.5], [10.2, 10.7], [15.8, 16.3]];
const SUB = [
  [0.2, 3.8, 'Dari mana kita tahu *masa lalu*?'],
  [4.6, 7.2, 'Lewat *sumber sejarah*.'],
  [7.3, 10.0, 'Ada *lisan*, *tulisan*, dan *benda*.'],
  [10.8, 15.6, '*Primer* dari saksi, *sekunder* dari pihak lain.'],
  [16.4, 19.0, '*Ikuti terus* ya!'],
];
// Kapan karakter berbicara (mulut bergerak). Bila ada rekaman, pakai mouth.json.
const BICARA = [[0.3, 3.8], [10.9, 15.5]];

export async function setup(el, config) {
  await muatHuruf();
  const k = buatDoodle(el, config);
  const {P, Ci, T, G, pop, titik} = k;
  const bicara = () => BICARA.some(([a, b]) => k.A >= a && k.A <= b) ? mulutBuatan(k.A) : 0;
  const kedip = () => ((k.A % 2.4) < .13 ? 1 : 0);

  // 1. Hook: judul, tanda tanya besar, Si Bulat berpikir.
  function s1() {
    let o = '';
    o += T('SUMBER', 540, 410, 110, C.y, .1, .6);
    o += T('SEJARAH', 540, 535, 110, C.w, .5, .8);
    o += P('M200 580 q40 -22 80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0', 1.2, .7, C.p, 8);
    o += P('M200 800 C200 680 420 680 420 800 C420 900 310 900 310 1000', .8, 1.0, C.p, 16);
    o += Ci(310, 1085, 10, 1.7, .3, C.p, 16);
    o += karakter(k, {x: 760, y: 1230, s: .75, t0: .4, pose: 'pikir', jaw: bicara(), blink: kedip()});
    o += G(1.8, 900, 700, pop('?', 900, 730, 80, C.y));
    o += G(2.2, 620, 690, pop('?', 620, 715, 60, C.b));
    return o;
  }
  // 2. Daftar bernomor: tiga jenis sumber dengan ikon.
  function s2() {
    let o = '';
    const cy = [680, 920, 1160];
    o += T('3 JENIS SUMBER', 540, 430, 84, C.y, 4.7, 1.0);
    o += P('M180 470 q60 -16 120 0 t120 0 t120 0 t120 0', 5.3, .6, C.y, 7);
    const lencana = (i, t0) => Ci(120, cy[i], 34, t0, .4, C.y, 8) + T(String(i + 1), 120, cy[i] + 19, 52, C.y, t0 + .25, .3);
    // 1 lisan: balon kata
    let c = cy[0];
    o += lencana(0, 6.0);
    o += P(`M190 ${c - 60} h170 q20 0 20 20 v70 q0 20 -20 20 h-110 l-40 34 v-34 h-20 q-20 0 -20 -20 v-70 q0 -20 20 -20 z`, 6.2, .8, C.b, 8);
    o += P(`M225 ${c - 18} h100 M225 ${c + 12} h70`, 6.9, .4, C.w, 6);
    o += T('Lisan', 420, c + 16, 52, C.w, 6.3, .8, 'start');
    // 2 tulisan: lembar bergaris
    c = cy[1];
    o += lencana(1, 7.4);
    o += P(`M200 ${c - 75} h130 l30 30 v120 h-160 z M330 ${c - 75} v30 h30`, 7.6, .8, C.o, 8);
    o += P(`M225 ${c - 20} h100 M225 ${c + 10} h100 M225 ${c + 40} h60`, 8.3, .4, C.w, 6);
    o += T('Tulisan', 420, c + 16, 52, C.w, 7.7, .8, 'start');
    // 3 benda: gerabah
    c = cy[2];
    o += lencana(2, 8.8);
    o += P(`M250 ${c - 80} h60 M260 ${c - 80} q-8 30 -40 50 q-40 40 -10 100 h120 q30 -60 -10 -100 q-32 -20 -40 -50`, 9.0, .9, C.p, 8);
    o += P(`M215 ${c} q65 20 130 0`, 9.7, .3, C.y, 6);
    o += T('Benda', 420, c + 16, 52, C.w, 9.1, .8, 'start');
    return o;
  }
  // 3. Perbandingan dua kolom + Si Bulat menunjuk.
  function s3() {
    let o = '';
    o += T('PRIMER', 290, 470, 76, C.y, 10.9, .7);
    o += T('SEKUNDER', 790, 470, 76, C.b, 12.6, .8);
    o += P('M540 420 V1000', 10.8, .5, C.w, 5);
    // mata = saksi langsung
    o += P('M170 700 q120 -110 240 0 q-120 110 -240 0', 11.4, .7, C.y, 9) + Ci(290, 700, 30, 11.9, .3, C.y, 9);
    o += T('saksi langsung', 290, 880, 44, C.w, 12.0, .8);
    // buku = ditulis kemudian
    o += P('M790 640 C740 610 680 615 650 630 V760 C680 745 740 745 790 775 C840 745 900 745 930 760 V630 C900 615 840 610 790 640 M790 640 V775', 13.2, .9, C.b, 8);
    o += T('ditulis kemudian', 790, 880, 44, C.w, 13.8, .9);
    o += karakter(k, {x: 540, y: 1300, s: .5, t0: 10.9, pose: 'tunjuk', jaw: bicara(), blink: kedip()});
    return o;
  }
  // 4. Penutup: ikon sosmed umum, nama sekali, situs, hati berdetak.
  function s4() {
    let o = penutup(k, 16.4, {nama: 'Nama Anda', situs: 'situsanda.com'});
    if (k.A > 20.3) {
      const p = clamp((k.A - 20.3) / .5), s = back(p) * (1 + .05 * Math.sin(k.A * 8));
      o += `<g transform="translate(540 1220) scale(${s.toFixed(3)}) translate(-540 -1220)">${P('M540 1260 C490 1225 490 1180 518 1180 C532 1180 540 1190 540 1198 C540 1190 548 1180 562 1180 C590 1180 590 1225 540 1260 Z', 20.3, .5, C.p, 9)}</g>`;
    }
    return o;
  }

  return {frame: n => k.render(n / config.fps, {adegan: [s1, s2, s3, s4], sapuan: SAPUAN, sub: SUB})};
}
