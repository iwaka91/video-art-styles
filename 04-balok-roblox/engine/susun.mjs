// Menyusun main.js untuk satu video balok: menggabungkan berkas engine/aset + berkas adegan, lalu cek sintaks.
// Pakai (dari akar repo): node 04-balok-roblox/engine/susun.mjs 04-balok-roblox/contoh/01-desa
// Urutan berkas ditulis di <folder>/susun.json (jalur relatif terhadap folder itu).
import { readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
const dir = process.argv[2];
if (!dir) { console.error('Pakai: node susun.mjs <folder-video>'); process.exit(1); }
const daftar = JSON.parse(readFileSync(path.join(dir, 'susun.json'), 'utf8'));
const isi = daftar.map(f => `/* ===== ${f} ===== */\n` + readFileSync(path.join(dir, f), 'utf8')).join('\n');
const out = path.join(dir, 'main.js');
writeFileSync(out, isi);
execFileSync(process.execPath, ['--check', out], { stdio: 'inherit' });
console.log(`main.js siap (${daftar.length} berkas)`);
