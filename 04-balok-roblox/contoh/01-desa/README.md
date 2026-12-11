# Contoh 01 · Desa balok

Video pratinjau 8 detik (1080x1920, 30 fps, 240 frame) dengan efek suara: desa balok dari udara, karakter pemandu melompat dan melambai, petani di sawah dan sapi lewat, brahmana berdoa di altar api, lalu raja di singgasana. Lima shot kamera dengan kilat transisi dan teks HTML tebal.

Diturunkan langsung dari video pratinjau seri kerajaan yang sudah tayang; maskot asli diganti Si Bulat balok dan teksnya dibuat generik.

## Render

Dari folder akar repo:

```sh
node 04-balok-roblox/engine/susun.mjs 04-balok-roblox/contoh/01-desa      # buat main.js
python3 -m http.server 8000      # pratinjau: http://localhost:8000/04-balok-roblox/contoh/01-desa/

node _umum/alat/render.mjs 04-balok-roblox/contoh/01-desa frames
python3 04-balok-roblox/contoh/01-desa/sfx.py sfx.wav                     # butuh numpy dan scipy
python3 _umum/alat/rakit.py frames balok-contoh.mp4 --timeline 04-balok-roblox/contoh/01-desa/timeline.json --sfx sfx.wav
```

Halaman ini memakai `window.tangkapLayar = true` karena teks HTML berada di atas kanvas 3D. Teruji: ±70 detik untuk 240 frame dengan dua proses (WebGL perangkat lunak).

## Berkas

| Berkas | Isi |
|---|---|
| `susun.json` | urutan berkas engine + `penduduk.js` + `adegan.js` |
| `penduduk.js` | penempatan petani, ibu, pejalan, sapi, karakter |
| `adegan.js` | gerak (`animate`), shot kamera (`SH`), teks (`overlay`), `renderFrame` |
| `main.js` | hasil susun (jangan diedit langsung) |
| `sfx.py` | efek suara khusus video ini: angin, kicau, wus, pop, langkah, lenguh sapi, api, gong |
