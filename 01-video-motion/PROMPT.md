# Prompt siap salin · Video Motion 2D

```
Saya ingin membuat video pembelajaran gaya Video Motion 2D memakai repo
https://github.com/iwaka91/video-art-styles

Baca dulu: AGENTS.md, _umum/ATURAN-UMUM.md, _umum/KARAKTER.md,
01-video-motion/ATURAN.md, semua berkas di 01-video-motion/engine/,
dan contoh 01-video-motion/contoh/01-rempah/ (scenes.js, index.html, sfx.json).

Topik: [contoh: 5 fakta unik pala dari Banda]
Jenis: [fakta | penjelasan konsep | numerasi soal cerita | literasi]
Sasaran: [contoh: siswa SMA kelas XI]
Durasi: [contoh: 90 detik]
Karakter: [Si Bulat | karakter saya sendiri | tanpa karakter]
Suara: [belum ada, buatkan naskah dulu | sudah ada narasi.wav dan naskah.srt]
Penutup: nama akun [Nama Anda], situs [situsanda.com]

Langkah:
1. Susun naskah per adegan (hook, perkenalan, isi, penutup nilai) beserta
   ilustrasi tiap adegan. Tunggu persetujuan saya.
2. Salin folder contoh 01-rempah menjadi folder baru. Ubah scenes.js,
   timeline.json, dan sfx.json saja. Jangan ubah engine.
3. Pakai ilustrasi dari engine/art.js. Ilustrasi baru dibuat di scenes.js
   dengan gaya yang sama (warna rata, garis tepi navy OL).
4. Waktu muncul benda, CAP (subtitle), dan sfx.json mengikuti detik kalimat narasi.
5. Beri tahu saya perintah untuk mengecek beberapa frame dan merender video.
```

## Tips

- Untuk numerasi, tulis angka dengan `T()` besar dan tampilkan langkah hitung satu per satu dengan `pop()`.
- Kata yang ingin disorot di subtitle cukup didaftarkan di `SOROT`, tidak perlu ditandai di setiap kalimat.
- Bila ada rekaman, buat `mouth.json` lalu panggil `hidup(t, {..., bicara: true, mouth})`.
