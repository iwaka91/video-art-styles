# Prompt siap salin · 3D Semu

```
Saya ingin membuat video pembelajaran gaya 3D Semu memakai repo
https://github.com/iwaka91/video-art-styles

Baca dulu: AGENTS.md, _umum/ATURAN-UMUM.md, _umum/KARAKTER.md,
02-3d-semu/ATURAN.md, 02-3d-semu/engine/semu.js, dan contoh
02-3d-semu/contoh/01-lahirnya-bumi/scenes.js.

Topik: [contoh: Siklus hidup bintang]
Sasaran: [contoh: siswa SMP kelas IX]
Durasi: [maksimal 90 detik]
Karakter: [Si Bulat | karakter saya sendiri | tanpa karakter]
Suara: [belum ada, buatkan naskah dulu | sudah ada narasi.wav dan naskah.srt]

Langkah:
1. Susun naskah: hook, sapaan, 2-3 tahap/teori, ajakan berkomentar.
   Untuk tiap tahap jelaskan visualnya (partikel, bola, cahaya). Tunggu persetujuan saya.
2. Salin folder contoh 01-lahirnya-bumi. Isi daftar detik T dari naskah/SRT,
   lalu tulis satu fungsi gambar per tahap dengan pola onwin + header.
   Jangan ubah engine.
3. Semua acak memakai rr(benih). Uji beberapa frame tiap tahap sebelum render penuh.
```

## Tips

- Mulai dari satu tahap, cek frame awal, tengah, akhir; baru lanjut tahap berikutnya.
- Ribuan partikel tetap ringan di kanvas 2D; contoh 74,5 detik dirender ±1 menit dengan dua proses.
