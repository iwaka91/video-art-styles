// ===== Si Bulat edisi 3D Semu (kanvas 2D, bergradasi seperti bola bercahaya) =====
// Karakter contoh generik (MIT), memenuhi kontrak slot di _umum/KARAKTER.md.
// Ganti isi fungsi karakter() untuk memasang karakter Anda sendiri; pertahankan nama dan parameternya.
//
// karakter(ctx, {x, y, s, pose, jaw, blink, wave, breath, tilt, a})  (x, y) = di antara kaki, tinggi ±520*s px
// pemandu(pose, cx, by, h, t, o)  pembungkus praktis: h = tinggi tokoh dalam piksel, napas dan kedip otomatis,
//   o.bicara = true untuk mulut buatan (atau o.jaw angka 0..1 dari mouth.json), o.a = transparansi, o.sx/o.sy = skala pop.
const SB3 = {pose: {sapa: [118, -62], tunjuk: [118, -8], pikir: [118, -150], senang: [-128, -52]}};

function karakter(ctx, {x, y, s = 1, pose = 'sapa', jaw = 0, blink = 0, wave = 0, breath = 0, tilt = 0, a = 1, sx = 1, sy = 1}) {
  const R = Math.PI / 180, [a1, a2] = SB3.pose[pose] ?? SB3.pose.sapa;
  const bola = (cx, cy, rx, ry, c0, c1, c2) => {
    const g = ctx.createRadialGradient(cx - rx * .35, cy - ry * .4, Math.min(rx, ry) * .05, cx, cy, Math.max(rx, ry) * 1.05);
    g.addColorStop(0, c0); g.addColorStop(.55, c1); g.addColorStop(1, c2);
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, 7); ctx.fill();
  };
  const lengan = (sx0, deg) => {
    const t = deg * R, ex = sx0 + Math.cos(t) * 96, ey = -250 + Math.sin(t) * 96;
    ctx.strokeStyle = '#1f8f82'; ctx.lineWidth = 26; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(sx0, -250); ctx.lineTo(ex, ey); ctx.stroke();
    bola(ex, ey, 21, 21, '#8ff0e2', '#2bb3a3', '#167a6f');
    return [ex, ey];
  };
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s * sx, s * sy);
  ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.beginPath(); ctx.ellipse(0, -4, 150, 18, 0, 0, 7); ctx.fill();
  bola(-50, -22, 48, 20, '#ffd59a', '#f59e3b', '#b8640f'); bola(50, -22, 48, 20, '#ffd59a', '#f59e3b', '#b8640f');
  ctx.translate(0, 40); ctx.rotate(tilt * R * .6); ctx.scale(1 + .006 * breath, 1 + .016 * breath);
  lengan(-118, a1);
  ctx.save(); ctx.translate(0, -452); ctx.rotate((breath * 3 + tilt) * R);
  const gd = ctx.createLinearGradient(0, -60, 60, 0); gd.addColorStop(0, '#b6f07a'); gd.addColorStop(1, '#4e8f2c');
  ctx.fillStyle = gd; ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(0, -42, 36, -66, 70, -60); ctx.bezierCurveTo(62, -20, 32, 0, 0, 0); ctx.fill();
  ctx.restore();
  bola(0, -262, 140, 190, '#9ff3e6', '#2bb3a3', '#126e64');
  bola(0, -202, 88, 108, '#ffffff', '#fff1d6', '#e8cfa4');
  for (const ex of [-45, 45]) {
    if (blink > .5) { ctx.strokeStyle = '#1d1f2b'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(ex - 22, -342); ctx.quadraticCurveTo(ex, -330, ex + 22, -342); ctx.stroke(); }
    else { ctx.fillStyle = '#1d1f2b'; ctx.beginPath(); ctx.arc(ex, -342, 26, 0, 7); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(ex + 8, -351, 9, 0, 7); ctx.fill(); }
  }
  ctx.fillStyle = 'rgba(255,143,163,.85)'; ctx.beginPath(); ctx.ellipse(-78, -300, 20, 12, 0, 0, 7); ctx.ellipse(78, -300, 20, 12, 0, 0, 7); ctx.fill();
  const m = Math.max(0, Math.min(1, jaw));
  if (m < .04) { ctx.strokeStyle = '#1d1f2b'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-26, -298); ctx.quadraticCurveTo(0, -276, 26, -298); ctx.stroke(); }
  else {
    const h = 8 + 34 * m; ctx.fillStyle = '#7a2333';
    ctx.beginPath(); ctx.moveTo(-30, -298); ctx.quadraticCurveTo(0, -300, 30, -298); ctx.quadraticCurveTo(28, -298 + h, 0, -296 + h); ctx.quadraticCurveTo(-28, -298 + h, -30, -298); ctx.fill();
    ctx.fillStyle = '#ff6b81'; ctx.beginPath(); ctx.ellipse(0, -298 + h * .78, 14, 4 + 3 * m, 0, 0, 7); ctx.fill();
  }
  const [hx, hy] = lengan(118, a2 + wave * 22);
  if (pose === 'tunjuk') { ctx.strokeStyle = '#8b5737'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(hx + 120, hy - 14); ctx.stroke(); }
  ctx.restore();
}

function mulutBuatan(t) {
  const v = Math.sin(t * 11.3) * .55 + Math.sin(t * 17.9 + 1.3) * .35 + Math.sin(t * 4.1) * .25;
  return Math.max(0, Math.min(1, v));
}
function pemandu(pose, cx, by, h, t, o = {}) {
  const jaw = o.jaw ?? (o.bicara ? mulutBuatan(t) : 0);
  const blink = ((t + 0.7) % 3.3) < 0.12 ? 1 : 0;
  const wave = pose === 'sapa' ? Math.sin(t * 9) : 0;
  karakter(ctx, {x: cx, y: by + Math.sin(t * 3.1) * 4, s: h / 520, pose, jaw, blink, wave, breath: Math.sin(t * 3.2),
    tilt: jaw > .02 ? Math.sin(t * 9) * 1.6 : Math.sin(t * 1.5) * .6, a: o.a ?? 1, sx: o.sx ?? 1, sy: o.sy ?? 1});
}
