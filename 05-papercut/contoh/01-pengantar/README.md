# Contoh 01 · Bagaimana kita tahu masa lalu?

Video mini 26 detik (1080x1920, 30 fps, 780 frame) tanpa narasi, dengan foley kertas. Lima adegan: `hook`, `sapaan`, `bukti`, `perjalanan`, `refleksi`. Si Bulat muncul di adegan sapaan dan refleksi dengan mulut buatan.

Diturunkan dari episode nyata seri pengantar ilmu sejarah (gaya Paper Cut V3), dengan maskot asli diganti Si Bulat.

## Pratinjau dan render

Dari folder akar repo:

```sh
python3 -m http.server 8000      # buka http://localhost:8000/05-papercut/contoh/01-pengantar/

node _umum/alat/render.mjs 05-papercut/contoh/01-pengantar frames
python3 05-papercut/engine/sfx_kertas.py foley.wav --cues 05-papercut/contoh/01-pengantar/sfx.json --duration 26
python3 _umum/alat/rakit.py frames paper-cut-contoh.mp4 --timeline 05-papercut/contoh/01-pengantar/timeline.json --sfx foley.wav
```

Teruji: render penuh ±1 menit dengan dua proses di laptop biasa.

## Berkas

| Berkas | Isi |
|---|---|
| `index.html` | memuat `_umum/alat/halaman.js` (pratinjau + kontrak render) |
| `timeline.json` | ukuran, fps, durasi, daftar adegan dengan detik mulai/selesai |
| `scenes.js` | isi tiap adegan dan kamera tiap adegan |
| `sfx.json` | daftar efek kertas: `[jenis, detik, durasi, volume, benih]` |
