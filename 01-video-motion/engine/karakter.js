// ===== Si Bulat edisi Video Motion (kartun bergaris tepi navy) =====
// Karakter contoh generik (MIT) yang memenuhi kontrak slot di _umum/KARAKTER.md.
// Ganti isi fungsi karakter() untuk memasang karakter Anda sendiri; pertahankan nama dan parameternya.
//
// karakter({x, y, s, pose, jaw, blink, wave, breath, tilt}) -> string SVG
//   (x, y) = titik di antara kedua kaki; tinggi sekitar 520*s px.
//   pose: 'sapa' | 'tunjuk' | 'pikir' | 'senang'
// hidup(t, {x, y, s, pose, bicara, mouth, wave}) -> karakter dengan napas, kedip, mulut otomatis.

const SB = {toska: '#2BB3A3', toskaT: '#21998B', krem: '#FFF1D6', jingga: '#F59E3B', pipi: '#FF8FA3', mulut: '#7A2333', lidah: '#FF6B81', daun: '#7CC24A'};
const SB_POSE = {sapa: [118, -62], tunjuk: [118, -8], pikir: [118, -150], senang: [-128, -52]};

function karakter({x, y, s = 1, pose = 'sapa', jaw = 0, blink = 0, wave = 0, breath = 0, tilt = 0}) {
  const ol = `stroke="${C.navy}" stroke-width="7" stroke-linejoin="round"`;
  const lengan = (sx, deg) => {
    const a = deg * Math.PI / 180, ex = sx + Math.cos(a) * 96, ey = -250 + Math.sin(a) * 96;
    return `<path d="M${sx} -250 L${fmt(ex)} ${fmt(ey)}" stroke="${C.navy}" stroke-width="34" stroke-linecap="round"/><path d="M${sx} -250 L${fmt(ex)} ${fmt(ey)}" stroke="${SB.toskaT}" stroke-width="20" stroke-linecap="round"/><circle cx="${fmt(ex)}" cy="${fmt(ey)}" r="20" fill="${SB.toska}" ${ol}/>`;
  };
  const [a1, a2] = SB_POSE[pose] ?? SB_POSE.sapa;
  const m = clamp(jaw), h = 8 + 34 * m;
  const mata = ex => blink > .5
    ? `<path d="M${ex - 22} -342 Q${ex} -330 ${ex + 22} -342" stroke="${C.navy}" stroke-width="8" fill="none" stroke-linecap="round"/>`
    : `<circle cx="${ex}" cy="-342" r="26" fill="${C.navy}"/><circle cx="${ex + 8}" cy="-351" r="9" fill="#fff"/>`;
  const mulut = m < .04
    ? `<path d="M-26 -298 Q0 -276 26 -298" stroke="${C.navy}" stroke-width="8" fill="none" stroke-linecap="round"/>`
    : `<path d="M-30 -298 Q0 -300 30 -298 Q28 ${-298 + h} 0 ${-296 + h} Q-28 ${-298 + h} -30 -298Z" fill="${SB.mulut}" ${ol} stroke-width="5"/><ellipse cx="0" cy="${fmt(-298 + h * .78)}" rx="14" ry="${fmt(4 + 3 * m)}" fill="${SB.lidah}"/>`;
  let g = '';
  g += `<ellipse cx="0" cy="4" rx="150" ry="22" fill="#000" opacity=".14"/>`;
  g += `<ellipse cx="-50" cy="-22" rx="48" ry="20" fill="${SB.jingga}" ${ol}/><ellipse cx="50" cy="-22" rx="48" ry="20" fill="${SB.jingga}" ${ol}/>`;
  g += `<g transform="translate(0 40) rotate(${fmt(tilt * .6)}) scale(${fmt(1 + .006 * breath)} ${fmt(1 + .016 * breath)})">`;
  g += lengan(-118, a1);
  g += `<g transform="translate(0 -452) rotate(${fmt(breath * 3 + tilt)})"><path d="M0 0 C0 -42 36 -66 70 -60 C62 -20 32 0 0 0Z" fill="${SB.daun}" ${ol} stroke-width="6"/></g>`;
  g += `<ellipse cx="0" cy="-262" rx="140" ry="190" fill="${SB.toska}" ${ol} stroke-width="8"/>`;
  g += `<ellipse cx="0" cy="-202" rx="88" ry="108" fill="${SB.krem}"/>`;
  g += mata(-45) + mata(45);
  g += `<ellipse cx="-78" cy="-300" rx="20" ry="12" fill="${SB.pipi}"/><ellipse cx="78" cy="-300" rx="20" ry="12" fill="${SB.pipi}"/>`;
  g += mulut;
  g += lengan(118, a2 + wave * 22);
  if (pose === 'tunjuk') { const a = (a2 + wave * 22) * Math.PI / 180; const hx = 118 + Math.cos(a) * 96, hy = -250 + Math.sin(a) * 96; g += `<path d="M${fmt(hx)} ${fmt(hy)} l120 -14" stroke="${C.navy}" stroke-width="12" stroke-linecap="round"/>`; }
  g += `</g>`;
  return `<g transform="translate(${fmt(x)} ${fmt(y)}) scale(${fmt(s)})">${g}</g>`;
}

// Gerak mulut buatan untuk contoh tanpa rekaman suara (deterministik).
function mulutBuatan(t) {
  const v = Math.sin(t * 11.3) * .55 + Math.sin(t * 17.9 + 1.3) * .35 + Math.sin(t * 4.1) * .25;
  return clamp(v);
}
// Karakter hidup: napas, kedip tiap 2,4 detik, mulut dari mouth.json (mouth) atau mulut buatan.
function hidup(t, {x, y, s = 1, pose = 'sapa', bicara = false, mouth = null, wave = 0}) {
  const m = !bicara ? 0 : mouth ? (mouth[Math.round(t * FPS)] || 0) : mulutBuatan(t), talk = m > .02;
  const kedip = ((t - 1.2) % 2.4 + 2.4) % 2.4 < .13 ? 1 : 0;
  return karakter({x, y, s, pose, jaw: talk ? m : 0, blink: kedip, wave, breath: Math.sin(t * 3.2),
    tilt: talk ? Math.sin(t * 9) * 1.6 : Math.sin(t * 1.5) * .6});
}
