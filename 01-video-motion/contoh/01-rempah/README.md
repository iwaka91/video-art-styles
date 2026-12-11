# Contoh 01 · Kenapa rempah dulu mahal?

Video mini 28,5 detik (1080x1920, 30 fps, 855 frame) tanpa narasi, dengan efek suara sintetis. Empat adegan (hook, jalur dagang, harga naik, penutup nilai) ditambah kartu penutup. Si Bulat muncul di hook, penutup nilai, dan kartu penutup.

Diturunkan dari episode nyata seri sejarah bergaya Video Motion (engine yang sama), dengan maskot asli diganti Si Bulat dan penutup dibuat generik.

## Pratinjau dan render

Dari folder akar repo:

```sh
python3 -m http.server 8000      # buka http://localhost:8000/01-video-motion/contoh/01-rempah/

node _umum/alat/render.mjs 01-video-motion/contoh/01-rempah frames
python3 01-video-motion/engine/sfx_motion.py 01-video-motion/contoh/01-rempah/sfx.json sfx.wav --durasi 28.5
python3 _umum/alat/rakit.py frames motion-contoh.mp4 --timeline 01-video-motion/contoh/01-rempah/timeline.json --sfx sfx.wav
```

Subtitle sudah digambar oleh engine. Teruji: render penuh ±1 menit dengan dua proses.

## Catatan isi

Kenaikan harga rempah sepanjang jalur dagang ditampilkan secara kualitatif (tanpa angka), sesuai tujuan contoh.
