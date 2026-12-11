# Contoh 01 · Teori lahirnya Bumi

Video 74,5 detik (1080x1920, 30 fps, 2.235 frame) dengan efek suara sintetis, tanpa narasi: hook, sapaan Si Bulat, tiga teori (Big Bang, Nebula, Planetesimal), dan ajakan berkomentar. Si Bulat menyapa di tengah, lalu mengecil ke pojok kiri bawah dan berganti pose sesuai tahap.

Diturunkan langsung dari video nyata seri "Dari terbentuknya Bumi sampai manusia purba". Narasi asli tidak disertakan, maskot diganti Si Bulat, dan subtitle hanya diberi contoh untuk hook dan sapaan.

## Render

Dari folder akar repo:

```sh
python3 -m http.server 8000      # pratinjau: http://localhost:8000/02-3d-semu/contoh/01-lahirnya-bumi/

node _umum/alat/render.mjs 02-3d-semu/contoh/01-lahirnya-bumi frames
python3 01-video-motion/engine/sfx_motion.py 02-3d-semu/contoh/01-lahirnya-bumi/sfx.json sfx.wav --durasi 74.5
python3 _umum/alat/rakit.py frames 3d-semu-contoh.mp4 --timeline 02-3d-semu/contoh/01-lahirnya-bumi/timeline.json --sfx sfx.wav
```

Teruji: render penuh ±1 menit dengan dua proses.

## Bila memakai narasi

1. Isi ulang angka `T` dari SRT narasi (fungsi `A()` menambah 3,0 detik untuk sisipan sapaan).
2. Isi `SUBS` dari SRT (`[mulai, selesai, 'teks']`).
3. Untuk mulut yang mengikuti suara, buat `mouth.json` dengan `_umum/alat/mulut.py` dan kirim `jaw` ke `pemandu()`.

## Catatan isi

Nama tokoh teori (Kant dan Laplace untuk Nebula; Chamberlin dan Moulton untuk Planetesimal) mengikuti video asli. Periksa kembali dengan sumber Anda sebelum memakai untuk materi lain.
