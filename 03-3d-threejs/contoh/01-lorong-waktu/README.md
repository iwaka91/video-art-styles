# Contoh 01 · Lorong waktu

Pembuka 6 detik (1080x1920, 30 fps, 180 frame): kamera melaju di lorong batu berpasir menembus cincin-cincin waktu keemasan; manusia purba berjalan berurutan (Australopithecus, Homo habilis, Homo erectus, Neanderthal), lalu Homo sapiens pembawa obor berhenti di depan kamera. Debu bercahaya, sinar matahari, bloom, dan nada film.

Ini tester pembuka asli seri manusia purba (tanpa maskot), memakai **WebGL2 murni** tanpa three.js.

## Render

Dari folder akar repo:

```sh
python3 03-3d-threejs/contoh/01-lorong-waktu/scene_gen.py        # (sudah tersedia) membuat scene.js dan scene.json
node _umum/alat/render.mjs 03-3d-threejs/contoh/01-lorong-waktu frames
python3 03-3d-threejs/contoh/01-lorong-waktu/sfx.py sfx.wav      # butuh numpy dan scipy
python3 _umum/alat/rakit.py frames lorong-waktu.mp4 --timeline 03-3d-threejs/contoh/01-lorong-waktu/timeline.json --sfx sfx.wav
```

Teruji: ±5 detik per frame per proses dengan WebGL perangkat lunak (lebih cepat dengan kartu grafis).

## Berkas

| Berkas | Isi |
|---|---|
| `scene_gen.py` | sumber tunggal kamera, tokoh, dan gerbang waktu (ubah di sini) |
| `scene.js` / `scene.json` | hasil `scene_gen.py` (untuk halaman dan untuk efek suara) |
| `index.html` | seluruh mesin WebGL2: shader langit, medan, batu, tokoh, cincin, partikel, bayangan, bloom, komposit |
| `sfx.py` | efek suara yang mengikuti waktu lewat gerbang dan langkah |
