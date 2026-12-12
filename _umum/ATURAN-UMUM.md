# Aturan umum (berlaku untuk semua gaya)

Aturan ini disarikan dari puluhan video pembelajaran yang sudah jadi dan tayang. Aturan khusus tiap gaya ada di `ATURAN.md` folder gayanya; bila bertentangan, aturan gaya yang menang.

## 1. Format

| Format | Ukuran | Kecepatan | Pemakaian |
|---|---|---|---|
| Vertikal 9:16 | 1080 x 1920 | 30 fps | TikTok, Reels, Shorts (utama) |
| Horizontal 16:9 | 1920 x 1080 | 30 fps | YouTube, layar kelas (IFP/proyektor) |

- Buat vertikal dulu, horizontal menyusul bila perlu.
- Durasi: video pendek 60–90 detik; video penjelasan maksimal ±3 menit. Contoh mini di repo ini 15–30 detik.

## 2. Struktur babak

1. **Hook** (3–5 detik): pertanyaan atau fakta mengejutkan yang membuat penonton bertahan.
2. **Perkenalan pemandu dan topik**: karakter menyapa singkat, lalu menyebut apa yang akan dibahas.
3. **Isi**: 3–7 adegan, satu gagasan per adegan.
4. **Penutup nilai**: satu pesan yang bisa dibawa pulang, ajakan berkomentar.
5. **Kartu penutup** (5–6 detik): ajakan mengikuti akun + alamat situs.

## 3. Naskah

- Urutan kerja: **naskah → aset karakter → video**. Naskah disetujui dulu sebelum kode ditulis.
- Kalimat pendek dan lisan (sekitar 8–15 kata), satu gagasan per kalimat.
- Istilah sulit dijelaskan dengan contoh sehari-hari.
- Bedakan fakta dan tafsir. Bila para ahli masih berbeda pendapat, katakan begitu.

## 4. Suara dan jeda

- Narasi boleh suara asli atau suara AI, direkam **satu berkas utuh**, lalu dipotong dan dijeda per adegan.
- Jeda antaradegan 0,5–0,8 detik; setelah ajakan pembuka ("Yuk, kita cari tahu!") 1–1,5 detik.
- **Tanpa musik latar** di dalam video. Musik dipilih langsung di platform agar bebas masalah hak cipta.
- Efek suara (SFX) halus saja: kertas, kapur, wus, klik. Contoh alat sintesis SFX ada di folder gaya masing-masing.
- Kekerasan suara akhir sekitar -14 sampai -17,5 LUFS (`loudnorm` di FFmpeg).

## 5. Subtitle dan teks di layar

- Subtitle dibakar langsung ke video bila naskah bertimestamp tersedia (`.srt`). Kata penting boleh diberi warna.
- **Zona aman vertikal 1080x1920**: hindari ±250 px atas, ±450 px bawah, dan ±150 px kanan (tertutup tombol aplikasi).
- Subtitle diletakkan di sekitar y 1570–1700; jangan menaruh benda penting di area itu.
- Keterangan akademik (catatan istilah, dasar angka) ditulis kecil dan redup di bawah frame (±y 1650), bukan di tengah.

## 6. Gerak dan kualitas

- Setiap benda masuk dengan gerak (muncul, tumbuh, geser), tidak tiba-tiba ada.
- Kamera bergerak pelan (dorong atau geser sedikit) supaya adegan tidak mati.
- Karakter bernapas, berkedip, dan mulutnya mengikuti suara (lihat `KARAKTER.md`).
- Target kualitas visual dan gerak minimal 9/10. Periksa frame awal, tengah, dan akhir tiap adegan.

## 7. Penutup

Pola penutup yang dipakai:

```
[Ajakan singkat]                 contoh: "Suka videonya? Yuk, belajar bareng!"
[4 ikon media sosial umum]       Instagram, TikTok, YouTube, Facebook
[Nama akun sekali]               contoh: "Nama Anda"
[Alamat situs]                   contoh: situsanda.com
```

Gunakan ikon umum buatan sendiri, bukan logo resmi platform. Logo asli bisa ditempel belakangan di penyunting video bila perlu.

## 8. Arsip riset (tanggung jawab ilmiah)

Setiap video jadi disimpan bersama satu dokumen arsip yang memuat:

- hasil riset singkat dan **daftar sumber**;
- naskah final;
- catatan angka (dasar konversi kurs, emas, satuan lama);
- klaim yang beredar tetapi bukan fakta ("viral, bukan fakta").

## 9. Teknis

- Satu frame hanya bergantung pada nomor frame (deterministik). Acak selalu pakai benih (`rng(seed)`).
- Render: halaman HTML → Playwright mengambil gambar per frame → FFmpeg merakit MP4 (H.264, `yuv420p`, AAC). Lihat `MENJALANKAN.md`.
- Hasil render (`frames/`, `*.mp4`) tidak disimpan di repo.

## 10. Sampul (cover) dan zona aman grid profil

Grid profil (TikTok, dan serupa di Reels) menampilkan sampul 9:16 sebagai potongan 3:4 yang dipusatkan, dan tepi kiri-kanan ikut terpotong sedikit. Angka jumlah tayang juga menutup pojok kiri bawah. Akibatnya sampul yang tampak pas di YouTube bisa terpotong di grid. Untuk sampul 1080x1920:

- **Kotak aman**: semua teks dan wajah karakter berada di dalam x 110–970 dan y 300–1620 (±10% kiri-kanan, ±15% atas-bawah).
- **Pojok kiri bawah** (x < 400, y > 1500) bebas dari teks dan wajah karakter (tertutup angka tayang).
- Latar dan hiasan boleh meluber sampai tepi; hanya isi penting yang masuk kotak aman.
- Judul besar dibuat maksimal ±860 px lebarnya, bukan memenuhi lebar frame. Label seri, subjudul, dan kredit juga dipindah ke dalam kotak aman (bukan di tepi atas atau bawah).
- **Uji**: potong sampul ke 3:4 (1080x1440 bagian tengah), lalu persempit ±5% kiri dan kanan; semua teks harus tetap utuh dan terbaca.
- Sampul horizontal 16:9 untuk YouTube tidak dipotong grid, tetapi tetap dibuat dari tata letak yang sama agar mudah dibuat ulang.
