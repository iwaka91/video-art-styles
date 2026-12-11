// Contoh 01 · Video Motion 2D: "Kenapa rempah dulu mahal?" (28,5 detik: 4 adegan + kartu penutup, tanpa narasi).
// Pola yang ditiru:
//   - Tiap adegan = fungsi (t) yang mengembalikan SVG. t = detik video (bukan detik adegan).
//   - Benda muncul dengan pop(t, mulai, selesai, x, y, isiSVG) atau pembantu sejenis (heading, chip2, stamp).
//   - Waktu "mulai" disamakan dengan detik kalimat di CAP (subtitle). Bila ada narasi, CAP diambil dari .srt.
//   - Fungsi engine dimuat global lewat <script> di index.html (core, bantu, art, dasar, karakter).

const BATAS = [0, 5.5, 12, 18.5];      // detik mulai tiap adegan
const AKHIR = 22.5;                    // detik mulai kartu penutup
const CAP = [
  {t0: .3, t1: 2.6, text: 'Kenapa rempah dulu sangat mahal?'},
  {t0: 2.9, t1: 4.9, text: 'Yuk, kita cari tahu!'},
  {t0: 5.9, t1: 8.6, text: 'Rempah dari Maluku menempuh jalan panjang.'},
  {t0: 8.9, t1: 11.6, text: 'Berpindah dari satu pedagang ke pedagang lain.'},
  {t0: 12.4, t1: 15.0, text: 'Di setiap perpindahan, harganya naik.'},
  {t0: 15.3, t1: 18.0, text: 'Sampai di Eropa, rempah jadi sangat mahal!'},
  {t0: 18.8, t1: 22.0, text: 'Rempah itu kekayaan negeri kita.'},
];
const SOROT = {kuning: ['rempah', 'maluku', 'jalan panjang', 'kekayaan negeri kita'], merah: ['sangat mahal', 'harganya naik']};
const BICARA = [[.3, 4.9], [18.8, 22.0]];    // kapan karakter bicara (tanpa rekaman: mulut buatan)
const bicara = t => BICARA.some(([a, b]) => t >= a && t <= b);

// 1. Hook: judul, cengkih besar berputar pelan, tanda tanya, karakter berpikir.
function adegan0(t) {
  let s = bgPaper(t);
  s += judul(t, .2, null, 'Fakta Rempah');
  s += pop(t, .5, null, 560, 820, `<g transform="rotate(${fmt(Math.sin(t * 1.2) * 8)}) scale(1.5)">${clove()}</g>`, {rise: 60});
  s += qmark(840, 640, 140, t) + (t > 1.4 ? qmark(300, 560, 100, t, 1.3) : '');
  s += sparkle(780, 980, .9, t) + sparkle(330, 900, .6, t, 2);
  s += hidup(t, {x: 250, y: 1290, s: .55, pose: 'pikir', bicara: bicara(t)});
  return s;
}
// 2. Jalur dagang: laut, kapal lewat, tiga titik singgah dengan panah.
function adegan1(t) {
  let s = bgSea(t, 'trop', 1040);
  s += heading(t, 5.9, null, 1, 'Jalan yang panjang');
  const x = lerp(-250, 1330, P(t, 5.5, 6.5));
  s += ship(t, x, 1060, .9);
  s += chip2(t, 6.4, null, 190, 820, 'Maluku', {bg: C.yel, size: 44});
  s += pointerArrow(t, 7.4, 320, 800, 430, 800, C.navy, 9, -50);
  s += chip2(t, 8.2, null, 535, 820, 'Arab', {size: 44});
  s += pointerArrow(t, 9.1, 640, 800, 730, 800, C.navy, 9, -50);
  s += chip2(t, 9.9, null, 875, 820, 'Venesia', {size: 44});
  return s;
}
// 3. Harga naik: tumpukan koin makin tinggi, stempel "MAHAL!".
function adegan2(t) {
  let s = bgPaper(t);
  s += heading(t, 12.3, null, 2, 'Harga terus naik');
  [[260, 3, 12.8, 'Maluku'], [540, 7, 13.6, 'Arab'], [820, 12, 14.4, 'Eropa']].forEach(([x, n, t0, label]) => {
    s += pop(t, t0, null, x, 1120, `<g transform="scale(1.7)">${coinStack(Math.max(1, Math.round(n * eo(P(t, t0, .8)))))}</g>`, {rise: 40});
    s += chip2(t, t0 + .2, null, x, 1220, label, {size: 44});
  });
  s += stamp(t, 15.6, 540, 660, ['MAHAL!'], {w: 460});
  return s;
}
// 4. Penutup nilai: karakter senang, hati dan kilau.
function adegan3(t) {
  let s = bgPaper(t, '#FFF1DA');
  s += pop(t, 18.7, null, 540, 520, T(0, 0, 'Kekayaan Nusantara', {size: 72, fill: C.navy}), {rise: 30});
  s += pop(t, 19.4, null, 260, 760, `<g transform="scale(.8)">${spiceCard(`<g transform="translate(0 -35) scale(.55)">${clove()}</g>`, 'Cengkih', '#FFE3B0')}</g>`);
  s += pop(t, 19.8, null, 820, 760, `<g transform="scale(.8)">${spiceCard(`<g transform="translate(0 -35) scale(.9)">${nutmeg(true)}</g>`, 'Pala', '#FFD9CF')}</g>`);
  s += hidup(t, {x: 540, y: 1300, s: .7, pose: 'senang', bicara: bicara(t), wave: Math.sin(t * 7) * .5});
  s += pop(t, 20.3, null, 300, 1000, heartIco(1.1)) + pop(t, 20.6, null, 800, 1000, heartIco(.9, C.pink));
  s += sparkle(160, 1100, .8, t) + sparkle(930, 1120, .7, t, 1.7);
  return s;
}

export async function setup(el, config) {
  // Huruf Poppins dari _umum/huruf (tidak bergantung pada huruf terpasang di komputer).
  const url = f => new URL(`../../../_umum/huruf/${f}`, import.meta.url).href;
  for (const [f, w] of [['Poppins-Bold.ttf', '700'], ['Poppins-Medium.ttf', '500']]) {
    const font = new FontFace('Poppins', `url(${url(f)})`, {weight: w});
    document.fonts.add(await font.load());
  }
  const frameSVG = buatFrame({
    adegan: [adegan0, adegan1, adegan2, adegan3], batas: BATAS, akhir: AKHIR,
    penutup: t => endCard(t, AKHIR, {nama: 'Nama Anda', situs: 'situsanda.com', karakterSVG: hidup(t, {x: 0, y: 0, s: .45, pose: 'sapa', wave: Math.sin(t * 8)})}),
    captions: buatCaptions(CAP, SOROT, AKHIR),
    wipe: buatWipe(BATAS.slice(1).concat(AKHIR), () => clove()),
  });
  return {frame: n => { el.innerHTML = frameSVG(n / config.fps); }};
}
