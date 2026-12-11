// Si Bulat edisi kapur: karakter contoh generik (MIT), digambar sebagai goresan kapur.
// Ganti isi fungsi ini untuk karakter Anda sendiri; pertahankan nama dan parameternya.
//
// karakter(k, {x, y, s, t0, pose, jaw, blink, wave})
//   k  = hasil buatDoodle(); (x, y) = titik di antara kedua kaki; tinggi sekitar 520*s px.
//   t0 = detik mulai tergambar (goresan muncul bertahap selama ±1,4 detik).
//   pose: 'sapa' | 'tunjuk' | 'pikir' | 'senang';  jaw 0..1;  blink 0..1;  wave -1..1.
import {C} from './doodle.js';

const RAD = Math.PI / 180;
const POSE = {sapa: [118, -62], tunjuk: [118, -8], pikir: [118, -150], senang: [-128, -52]};

export function karakter(k, {x, y, s = 1, t0 = 0, pose = 'sapa', jaw = 0, blink = 0, wave = 0} = {}) {
  const {P, Ci} = k;
  const X = v => (x + v * s).toFixed(1), Y = v => (y + v * s).toFixed(1), R = v => (v * s).toFixed(1);
  const w = Math.max(5, 9 * s);
  let o = '';
  // badan (elips) dan perut
  o += P(`M${X(-140)} ${Y(-222)} a${R(140)} ${R(190)} 0 1 1 ${R(280)} 0 a${R(140)} ${R(190)} 0 1 1 ${R(-280)} 0`, t0, .7, C.g, w);
  o += P(`M${X(-80)} ${Y(-150)} q${R(80)} ${R(150)} ${R(160)} 0`, t0 + .5, .3, C.w, w * .7);
  // daun
  o += P(`M${X(0)} ${Y(-412)} C${X(0)} ${Y(-454)} ${X(36)} ${Y(-478)} ${X(70)} ${Y(-472)} C${X(62)} ${Y(-432)} ${X(32)} ${Y(-412)} ${X(0)} ${Y(-412)}`, t0 + .6, .3, C.g, w * .8);
  // mata
  for (const ex of [-45, 45]) {
    o += blink > .5 ? P(`M${X(ex - 20)} ${Y(-300)} q${R(20)} ${R(12)} ${R(40)} 0`, t0 + .7, .15, C.w, w)
      : k.titik(t0 + .7, +X(ex), +Y(-302), C.w, 15 * s);
  }
  // mulut: senyum saat diam, bentuk "O" saat bicara
  const m = Math.max(0, Math.min(1, jaw));
  o += m < .05 ? P(`M${X(-26)} ${Y(-252)} q${R(26)} ${R(22)} ${R(52)} 0`, t0 + .8, .2, C.p, w * .8)
    : P(`M${X(-22)} ${Y(-256)} q${R(22)} ${R(-6)} ${R(44)} 0 q${R(-4)} ${R(14 + 30 * m)} ${R(-22)} ${R(14 + 30 * m)} q${R(-18)} 0 ${R(-22)} ${R(-14 - 30 * m)}`, t0 + .8, .2, C.p, w * .8);
  // lengan dan kaki
  const [a1, a2] = POSE[pose] ?? POSE.sapa;
  for (const [sx, deg] of [[-125, a1], [125, a2 + wave * 22]]) {
    const ex = sx + Math.cos(deg * RAD) * 96, ey = -210 + Math.sin(deg * RAD) * 96;
    o += P(`M${X(sx)} ${Y(-210)} L${X(ex)} ${Y(ey)}`, t0 + .9, .25, C.g, w) + Ci(+X(ex), +Y(ey), 14 * s, t0 + 1.1, .15, C.g, w);
  }
  o += P(`M${X(-50)} ${Y(-32)} v${R(28)} h${R(-30)} M${X(50)} ${Y(-32)} v${R(28)} h${R(30)}`, t0 + 1.0, .3, C.o, w);
  return o;
}

// Gerak mulut buatan untuk contoh tanpa rekaman suara (deterministik).
export function mulutBuatan(t) {
  const v = Math.sin(t * 11.3) * .55 + Math.sin(t * 17.9 + 1.3) * .35 + Math.sin(t * 4.1) * .25;
  return Math.max(0, Math.min(1, v));
}
