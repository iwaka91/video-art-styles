# video-art-styles

**Bikin video pembelajaran pakai vibe.** Kumpulan gaya visual (art style) untuk membuat video pembelajaran dengan bantuan AI apa pun: Claude, ChatGPT, Gemini, dan lainnya. Tiap gaya berisi aturan, engine (mesin gambar), dan contoh kode yang sudah benar-benar dirender menjadi video.

Semua gaya di sini lahir dari karya nyata di kelas sejarah, literasi, dan numerasi SMA, lalu dirapikan supaya mudah ditiru.

> **English summary.** Open art styles for making short educational videos with any AI assistant. Each style folder contains its rules (`ATURAN.md`), a rendering engine, a ready-to-copy prompt (`PROMPT.md`), and small tested examples. Videos are drawn in a browser frame by frame (HTML canvas, SVG or three.js), captured with Playwright, and encoded with FFmpeg. Start with [`AGENTS.md`](AGENTS.md). Docs are in Indonesian; code comments are mostly Indonesian too. Code is MIT licensed.

## Galeri gaya

| No | Gaya | Cocok untuk | Teknologi | Contoh teruji |
|---|---|---|---|---|
| 1 | [Video Motion 2D](01-video-motion/) | seri fakta, sejarah, literasi, numerasi | SVG | rempah (28,5 dtk) |
| 2 | [3D Semu](02-3d-semu/) | proses besar: bumi, tata surya, sains | kanvas 2D + partikel | lahirnya Bumi (74,5 dtk) |
| 3 | [3D three.js](03-3d-threejs/) | pembuka sinematik, prasejarah, lanskap | three.js / WebGL2 | lorong waktu (6 dtk), sungai fajar (10 dtk) |
| 4 | [Balok ala Roblox](04-balok-roblox/) | kerajaan, desa, cerita | three.js | desa balok (8 dtk) |
| 5 | [Paper Cut](05-papercut/) | pengantar konsep, gaya buku pop-up | kanvas 2D | pengantar sejarah (26 dtk) |
| 6 | [Papan Tulis Doodle](06-papan-tulis-doodle/) | penjelasan ala guru di papan | SVG | sumber sejarah (21,5 dtk) |

**Video Motion 2D**
![Video Motion 2D](01-video-motion/pratinjau.jpg)

**3D Semu**
![3D Semu](02-3d-semu/pratinjau.jpg)

**3D three.js**
![3D three.js](03-3d-threejs/pratinjau.jpg)

**Balok ala Roblox**
![Balok](04-balok-roblox/pratinjau.jpg)

**Paper Cut**
![Paper Cut](05-papercut/pratinjau.jpg)

**Papan Tulis Doodle**
![Papan Tulis Doodle](06-papan-tulis-doodle/pratinjau.jpg)

Status pengerjaan ada di [`PROGRESS.md`](PROGRESS.md).

## Cara memakai (singkat)

1. Pilih gaya dari tabel di atas, lalu buka folder-nya.
2. Salin isi `PROMPT.md` ke AI Anda, ganti bagian topik dan naskah.
3. Minta AI membaca `AGENTS.md`, `_umum/`, dan folder gaya itu di repo ini.
4. Jalankan kode yang dibuat AI dengan alat di `_umum/alat/` untuk mendapat MP4.

Panduan langkah demi langkah ada di [`_umum/MENJALANKAN.md`](_umum/MENJALANKAN.md).

## Isi repo

```
AGENTS.md              pintu masuk untuk AI
_umum/                 aturan bersama, slot karakter, alat render, huruf, three.js
01-video-motion/ ...   satu folder per gaya
   ATURAN.md           ciri gaya, warna, gerak, larangan
   PROMPT.md           prompt siap salin
   engine/             mesin gambar, tanpa karakter khusus
   contoh/             1-2 contoh yang sudah dirender dan diuji
   pratinjau.jpg       cuplikan beberapa frame contoh
skill-claude/          skill tipis opsional untuk pengguna Claude
```

## Karakter

Repo ini tidak menyertakan maskot pribadi pembuatnya. Sebagai gantinya ada **slot karakter** dan karakter contoh generik bernama **Si Bulat** yang bebas dipakai. Lihat [`_umum/KARAKTER.md`](_umum/KARAKTER.md).

## Lisensi dan atribusi

Kode: MIT. Huruf: SIL OFL (lihat berkasnya). Anda bebas memakai, mengubah, dan memublikasikan video hasil repo ini. Menyebut sumber sangat dihargai, lihat [`ATRIBUSI.md`](ATRIBUSI.md).

---

Dibuat oleh **Toto Gutomo**, Guru SMA Negeri 3 Maliku. *Ngoding Pakai Vibe, Ngajar Pakai Hati.*

video-art-styles ©2026 | [totogutomo.com](https://totogutomo.com)
