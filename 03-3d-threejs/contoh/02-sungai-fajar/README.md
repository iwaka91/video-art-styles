# Contoh 02 · Sungai fajar

Adegan 10 detik (1080x1920, 30 fps, 300 frame): rombongan manusia purba (lelaki bertombak, perempuan, anak-anak, lelaki berkapak) menyeberang sungai dangkal saat fajar. Air memantulkan langit dan beriak di setiap langkah, tumbuhan bergoyang, kabut dan debu melayang. Si Bulat melompat masuk di detik ke-6 dan menyapa kamera.

Diturunkan dari tester seri manusia purba (three.js r128); maskot asli diganti Si Bulat.

## Render

Dari folder akar repo:

```sh
python3 -m http.server 8000      # pratinjau: http://localhost:8000/03-3d-threejs/contoh/02-sungai-fajar/
node _umum/alat/render.mjs 03-3d-threejs/contoh/02-sungai-fajar frames
python3 _umum/alat/rakit.py frames sungai-fajar.mp4 --timeline 03-3d-threejs/contoh/02-sungai-fajar/timeline.json
```

Halaman ini tidak punya penggeser pratinjau; di Console browser, panggil `renderFrame(150)` untuk melihat frame tertentu.

## Bagian yang biasa diubah

| Di `main.js` | Isi |
|---|---|
| `FIGS` | anggota rombongan: posisi dalam barisan (`a`, `b`) dan opsi tubuh `Human` |
| `DIR`, `P0`, `VW` | arah, titik awal, dan kecepatan berjalan |
| `updateKarakter(t)` | kapan dan di mana karakter muncul, pose, mulut |
| `CAMK` | titik kunci kamera |
| `U.uFade` di `renderFrame` | masuk/keluar dari gelap |
