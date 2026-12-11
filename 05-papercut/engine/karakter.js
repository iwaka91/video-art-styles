// Si Bulat edisi Paper Cut: karakter contoh generik (MIT), memenuhi kontrak slot di _umum/KARAKTER.md.
// Ganti isi fungsi ini untuk memasang karakter Anda sendiri; pertahankan nama dan parameternya.
//
// karakter(ctx, {x, y, s, pose, jaw, blink, wave, breath, tilt, lift})
//   (x, y) = titik di antara kedua kaki. Tinggi tokoh sekitar 520*s px.
//   pose: 'sapa' | 'tunjuk' | 'pikir' | 'senang'
import {layer, strip, line, P, ellipse, circle} from './engine.js';

const RAD = Math.PI / 180;
const TOSKA = 0x2bb3a3, TOSKA_TUA = 0x21998b, KREM = 0xfff1d6, JINGGA = 0xf59e3b,
  HITAM = 0x1d1f2b, PIPI = 0xff8fa3, MULUT = 0x7a2333, LIDAH = 0xff6b81, DAUN = 0x7cc24a;

// Sudut lengan (derajat, 0 = kanan, 90 = bawah) untuk [lengan kiri, lengan kanan].
const POSE = {
  sapa:   [118, -62],
  tunjuk: [118, -8],
  pikir:  [118, -150],
  senang: [-128, -52],
};

function lengan(ctx, sx, sy, deg, lift, panjang = 96) {
  const a = deg * RAD, ex = sx + Math.cos(a) * panjang, ey = sy + Math.sin(a) * panjang;
  const mx = sx + Math.cos(a) * panjang * .5 - Math.sin(a) * 10, my = sy + Math.sin(a) * panjang * .5 + Math.cos(a) * 10;
  strip(ctx, P(`M${sx} ${sy} Q${mx} ${my} ${ex} ${ey}`), 24, TOSKA_TUA, .5 * lift);
  layer(ctx, circle(ex, ey, 19), TOSKA, {lift: .6 * lift});
  return [ex, ey];
}

export function karakter(ctx, o) {
  const {x, y, s = 1, pose = 'sapa', jaw = 0, blink = 0, wave = 0, breath = 0, tilt = 0, lift = 1} = o;
  const [kiri, kanan] = POSE[pose] ?? POSE.sapa;
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  // kaki (tidak ikut miring)
  for (const fx of [-50, 50]) layer(ctx, ellipse(fx, -22, 48, 20), JINGGA, {lift: .45 * lift});
  ctx.translate(0, 40);           // badan sedikit menimpa kaki
  ctx.rotate(tilt * RAD * .6);
  // napas: badan mengembang dari pangkal
  ctx.scale(1 + .006 * breath, 1 + .016 * breath);
  // lengan belakang (kiri)
  lengan(ctx, -118, -250, kiri, lift);
  // daun di kepala, bergoyang sedikit mengikuti napas
  ctx.save(); ctx.translate(0, -452); ctx.rotate((breath * 3 + tilt) * RAD);
  layer(ctx, P('M0 0 C0 -42 36 -66 70 -60 C62 -20 32 0 0 0Z'), DAUN, {lift: .55 * lift});
  line(ctx, P('M0 0 C14 -22 36 -40 62 -52'), 4, 0x4e8f2c);
  ctx.restore();
  // badan dan perut
  layer(ctx, ellipse(0, -262, 140, 190), TOSKA, {lift});
  layer(ctx, ellipse(0, -202, 88, 108), KREM, {lift: .45 * lift});
  // mata
  for (const ex of [-45, 45]) {
    if (blink > .5) line(ctx, P(`M${ex - 22} -342 Q${ex} -330 ${ex + 22} -342`), 7, HITAM);
    else {
      layer(ctx, circle(ex, -342, 26), HITAM, {lift: .3 * lift, rim: .15});
      layer(ctx, circle(ex + 8, -351, 9), 0xffffff, {lift: 0, rim: 0, shadow: false});
    }
  }
  // pipi
  for (const cx of [-78, 78]) layer(ctx, ellipse(cx, -300, 20, 12), PIPI, {lift: .2 * lift, rim: .15});
  // mulut: tertutup = senyum, terbuka = rongga merah dengan lidah
  const m = Math.max(0, Math.min(1, jaw));
  if (m < .04) line(ctx, P('M-26 -298 Q0 -276 26 -298'), 7, HITAM);
  else {
    const h = 8 + 34 * m;
    layer(ctx, P(`M-30 -298 Q0 -300 30 -298 Q28 ${-298 + h} 0 ${-296 + h} Q-28 ${-298 + h} -30 -298Z`), MULUT, {lift: .2 * lift, rim: .1});
    layer(ctx, ellipse(0, -298 + h * .78, 14, 4 + 3 * m), LIDAH, {lift: 0, rim: 0, shadow: false});
  }
  // lengan depan (kanan): melambai saat 'sapa', memegang tongkat saat 'tunjuk'
  const [hx, hy] = lengan(ctx, 118, -250, kanan + wave * 22, lift);
  if (pose === 'tunjuk') strip(ctx, P(`M${hx} ${hy} l120 -14`), 9, 0x8b5737, .4 * lift);
  ctx.restore();
}

// Gerak mulut buatan untuk contoh tanpa rekaman suara: suku kata semu yang deterministik.
export function mulutBuatan(t) {
  const v = Math.sin(t * 11.3) * .55 + Math.sin(t * 17.9 + 1.3) * .35 + Math.sin(t * 4.1) * .25;
  return Math.max(0, Math.min(1, v));
}
