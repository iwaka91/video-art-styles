# video-art-styles

**Bikin video pembelajaran pakai vibe.** Kumpulan gaya visual (art style) untuk membuat video pembelajaran dengan bantuan AI apa pun: Claude, ChatGPT, Gemini, dan lainnya. Tiap gaya berisi aturan, engine (mesin gambar), dan contoh kode yang sudah benar-benar dirender menjadi video.

Semua gaya di sini lahir dari karya nyata di kelas sejarah, literasi, dan numerasi SMA, lalu dirapikan supaya mudah ditiru.

> **English summary.** Open art styles for making short educational videos with any AI assistant. Each style folder contains its rules (`ATURAN.md`), a rendering engine, a ready-to-copy prompt (`PROMPT.md`), and small tested examples. Videos are drawn in a browser frame by frame (HTML canvas, SVG or three.js), captured with Playwright, and encoded with FFmpeg. Start with [`AGENTS.md`](AGENTS.md). Docs are in Indonesian; code comments are mostly Indonesian too. Code is MIT licensed.

## Galeri gaya

| No | Gaya | Cocok untuk | Teknologi | Folder |
|---|---|---|---|---|
| 1 | Video Motion 2D | Seri fakta, literasi, numerasi, cerita kartun | Kanvas 2D / SVG | [`01-video-motion`](01-video-motion/) |
| 2 | 3D Semu | Penjelasan proses (bumi, alam, sains) | Kanvas 2D berlapis | [`02-3d-semu`](02-3d-semu/) |
| 3 | 3D three.js | Adegan 3D sinematik (manusia purba, lanskap) | three.js | [`03-3d-threejs`](03-3d-threejs/) |
| 4 | Balok ala Roblox | Kerajaan, kota, tokoh dari balok | three.js | [`04-balok-roblox`](04-balok-roblox/) |
| 5 | Paper Cut | Konsep dan pengantar, gaya buku pop-up | Kanvas 2D | [`05-papercut`](05-papercut/) |
| 6 | Papan Tulis Doodle | Perkenalan, penjelasan ala guru di papan | Kanvas 2D | [`06-papan-tulis-doodle`](06-papan-tulis-doodle/) |

Status tiap gaya ada di [`PROGRESS.md`](PROGRESS.md).

## Cara memakai (singkat)

1. Pilih gaya dari tabel di atas, lalu buka folder-nya.
2. Salin isi `PROMPT.md` ke AI Anda, ganti bagian topik dan naskah.
3. Minta AI membaca `AGENTS.md`, `_umum/`, dan folder gaya itu di repo ini.
4. Jalankan kode yang dibuat AI dengan alat di `_umum/alat/` untuk mendapat MP4.

Panduan langkah demi langkah ada di [`_umum/MENJALANKAN.md`](_umum/MENJALANKAN.md).

## Isi repo

```
AGENTS.md              pintu masuk untuk AI
_umum/                 aturan bersama semua gaya, slot karakter, alat render
01-video-motion/ ...   satu folder per gaya
   ATURAN.md           ciri gaya, warna, gerak, larangan
   PROMPT.md           prompt siap salin
   engine/             mesin gambar, tanpa karakter khusus
   contoh/             1-2 contoh mini yang sudah diuji
```

## Karakter

Repo ini tidak menyertakan maskot pribadi pembuatnya. Sebagai gantinya ada **slot karakter** dan karakter contoh generik bernama **Si Bulat** yang bebas dipakai. Lihat [`_umum/KARAKTER.md`](_umum/KARAKTER.md).

## Lisensi dan atribusi

Kode: MIT. Huruf: SIL OFL (lihat berkasnya). Anda bebas memakai, mengubah, dan memublikasikan video hasil repo ini. Menyebut sumber sangat dihargai, lihat [`ATRIBUSI.md`](ATRIBUSI.md).

---

Dibuat oleh **Toto Gutomo**, Guru SMA Negeri 3 Maliku. *Ngoding Pakai Vibe, Ngajar Pakai Hati.*

video-art-styles ©2026 | [totogutomo.com](https://totogutomo.com)
