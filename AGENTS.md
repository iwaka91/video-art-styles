# AGENTS.md · Petunjuk untuk AI

Berkas ini ditujukan untuk asisten AI (Claude, ChatGPT, Gemini, Copilot, dan lainnya) yang diminta membuat video pembelajaran dengan gaya dari repo ini.

> **English summary.** You are helping a teacher make a short educational video. (1) Ask which style folder to use if not stated. (2) Read `_umum/ATURAN-UMUM.md`, `_umum/KARAKTER.md`, then the style's `ATURAN.md`, `engine/` and one example in `contoh/`. (3) Copy the example folder and change only the scenes, text and timing; keep the engine untouched. (4) Each example exposes `window.renderFrame(n)` and `window.ready`; frames are deterministic by frame number. Render with `node _umum/alat/render.mjs <example-folder>` and encode with `python3 _umum/alat/rakit.py`. Never use any third-party mascot or copyrighted character.

## Urutan baca

1. `_umum/ATURAN-UMUM.md`: format, struktur babak, naskah, audio, subtitle, penutup.
2. `_umum/KARAKTER.md`: slot karakter dan karakter contoh Si Bulat.
3. `<folder-gaya>/ATURAN.md`: ciri wajib gaya itu.
4. `<folder-gaya>/engine/`: fungsi yang tersedia (baca komentar di atas tiap berkas).
5. Satu contoh di `<folder-gaya>/contoh/`: pola adegan yang harus ditiru.

Baca hanya folder gaya yang dipilih. Jangan mencampur engine dua gaya dalam satu video.

## Cara kerja yang diharapkan

1. **Tanyakan dulu** bila belum jelas: gaya, topik, sasaran (jenjang kelas), durasi, format (vertikal 9:16 atau horizontal 16:9), dan apakah sudah ada naskah atau rekaman suara.
2. **Naskah dulu, video kemudian.** Susun naskah per adegan, minta persetujuan, baru tulis kode.
3. **Salin contoh, jangan mulai dari nol.** Salin folder contoh terdekat menjadi folder baru, lalu ubah `scenes.js` (atau berkas adegan sejenis) dan `timeline.json`.
4. **Jangan mengubah engine** kecuali benar-benar perlu. Bila perlu aset baru, tambahkan di berkas adegan atau berkas aset baru di folder video itu.
5. **Frame harus deterministik.** Gambar frame ke-n hanya bergantung pada n (tanpa `Date.now()`, tanpa acak tanpa benih). Ini syarat render yang benar.
6. **Uji beberapa frame** (awal, tengah, akhir tiap adegan) sebelum merender semuanya.

## Kontrak teknis setiap contoh

- Dibuka sebagai halaman HTML dari server lokal yang berakar di folder repo.
- Mengisi `window.ready = true` setelah siap.
- Menyediakan `window.renderFrame(n)` yang menggambar frame ke-n.
- Ukuran dan durasi dibaca dari `timeline.json` (`width`, `height`, `fps`, `totalFrames`).
- Bila halaman memakai `<canvas>`, frame diambil dari kanvas itu; bila tidak (atau bila `window.tangkapLayar = true`, mis. kanvas 3D dengan teks HTML di atasnya), alat render mengambil tangkapan layar halaman.

## Batasan

- Jangan memakai karakter, logo, atau maskot milik pihak lain (kartun terkenal, logo platform resmi, dan sejenisnya). Pakai Si Bulat atau karakter buatan pengguna sendiri.
- Fakta sejarah dan angka wajib bisa dipertanggungjawabkan. Catat sumbernya (lihat bagian arsip riset di `_umum/ATURAN-UMUM.md`).
- Tidak memakai musik latar berhak cipta.

## Bila pengguna memakai Claude

Tersedia skill tipis yang mengarahkan Claude ke berkas ini. Skill hanya jalan pintas; isi aturan tetap di repo ini.
