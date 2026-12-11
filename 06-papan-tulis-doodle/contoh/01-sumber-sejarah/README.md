# Contoh 01 · Sumber sejarah

Video mini 21,5 detik (1080x1920, 30 fps, 645 frame) tanpa narasi, dengan efek pop dan penghapus. Empat papan: hook dengan Si Bulat berpikir, tiga jenis sumber, primer vs sekunder, dan penutup media sosial. Subtitle digambar langsung oleh engine (gaya kapur).

Diturunkan dari video nyata bergaya papan hijau doodle; isi dan karakter diganti dengan contoh generik.

## Pratinjau dan render

Dari folder akar repo:

```sh
python3 -m http.server 8000      # buka http://localhost:8000/06-papan-tulis-doodle/contoh/01-sumber-sejarah/

node _umum/alat/render.mjs 06-papan-tulis-doodle/contoh/01-sumber-sejarah frames
python3 06-papan-tulis-doodle/engine/sfx_kapur.py 06-papan-tulis-doodle/contoh/01-sumber-sejarah/sfx.json sfx.wav
python3 _umum/alat/rakit.py frames doodle-contoh.mp4 --timeline 06-papan-tulis-doodle/contoh/01-sumber-sejarah/timeline.json --sfx sfx.wav
```

Subtitle sudah ada di gambar, jadi `rakit.py` tidak perlu `--srt`. Bila memakai narasi, tambahkan `--narasi narasi.wav`.

Teruji: render penuh ±50 detik dengan dua proses.
