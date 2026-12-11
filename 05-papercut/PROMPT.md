# Prompt siap salin · Paper Cut

Salin teks di bawah ke AI Anda. Ganti bagian dalam kurung siku.

```
Saya ingin membuat video pembelajaran gaya Paper Cut memakai repo
https://github.com/iwaka91/video-art-styles

Baca dulu: AGENTS.md, _umum/ATURAN-UMUM.md, _umum/KARAKTER.md,
05-papercut/ATURAN.md, isi 05-papercut/engine/, dan contoh
05-papercut/contoh/01-pengantar/ (scenes.js dan timeline.json).

Topik: [contoh: Prasasti Yupa, bukti tertua Kerajaan Kutai]
Sasaran: [contoh: siswa SMA kelas X]
Format: [vertikal 1080x1920 | horizontal 1920x1080]
Durasi: [contoh: 60 detik]
Karakter: [Si Bulat | karakter saya sendiri | tanpa karakter]
Suara: [belum ada, buatkan naskah dulu | sudah ada narasi.wav dan naskah.srt]

Langkah:
1. Susun naskah per adegan (hook, sapaan, isi 3-5 adegan, refleksi) dan
   daftar benda kertas tiap adegan. Tunggu persetujuan saya.
2. Setelah saya setujui, salin folder contoh 01-pengantar menjadi folder
   baru, ubah scenes.js, timeline.json, dan sfx.json saja. Jangan ubah engine.
3. Pakai aset yang sudah ada di engine. Bila perlu benda baru, buat di
   scenes.js dengan layer() mengikuti ATURAN.md (lembaran datar, tanpa gradasi).
4. Beri tahu saya perintah untuk mengecek beberapa frame dan merender video.
```

## Tips

- Minta AI menampilkan daftar adegan beserta detik mulai dan selesai sebelum menulis kode.
- Bila sudah ada rekaman, buat `mouth.json` dengan `_umum/alat/mulut.py` agar mulut karakter mengikuti suara, lalu ubah `buatPanggung(ctx, fonts, mouth)`.
- Waktu adegan sebaiknya mengikuti jeda kalimat pada rekaman.
