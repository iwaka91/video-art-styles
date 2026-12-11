# Menjalankan dan merender

Semua gaya dirender dengan cara yang sama: halaman HTML menggambar frame, Playwright mengambil gambarnya, FFmpeg merakit video. Komputer biasa (laptop sekolah) cukup; tidak perlu kartu grafis khusus.

## Prasyarat (sekali saja)

| Alat | Kegunaan | Cek |
|---|---|---|
| Node.js 18+ | menjalankan alat render | `node -v` |
| Google Chrome atau Chromium | menggambar halaman | sudah terpasang |
| Python 3 + numpy | perakitan dan gerak mulut | `python3 -c "import numpy"` |
| FFmpeg (dengan libass) | membuat MP4 dan subtitle | `ffmpeg -version` |

Di folder akar repo:

```sh
npm install
```

Bila Chrome tidak ditemukan otomatis, beri tahu lokasinya:

```sh
# Linux / macOS
export CHROMIUM_PATH="/lokasi/chrome"
# Windows PowerShell
$env:CHROMIUM_PATH="C:\Program Files\Google\Chrome\Application\chrome.exe"
```

## Pratinjau di browser

```sh
python3 -m http.server 8000
```

Buka `http://localhost:8000/05-papercut/contoh/01-pengantar/` (ganti dengan folder contoh). Geser penggeser di bawah untuk melihat frame mana pun.

## Render

```sh
# 1. Uji beberapa frame dulu
node _umum/alat/render.mjs 05-papercut/contoh/01-pengantar cek 0,60,200

# 2. Render semua frame
node _umum/alat/render.mjs 05-papercut/contoh/01-pengantar frames

# 3. Rakit jadi MP4 (narasi, efek suara, dan subtitle opsional)
python3 _umum/alat/rakit.py frames hasil.mp4 --timeline 05-papercut/contoh/01-pengantar/timeline.json
```

Render bisa dibagi dua proses (lebih cepat di laptop berinti banyak) dengan rentang berbeda ke folder yang sama:

```sh
node _umum/alat/render.mjs <folder> frames 0:300 &
node _umum/alat/render.mjs <folder> frames 300:600
```

## Dengan suara

```sh
python3 _umum/alat/mulut.py narasi.wav <folder>/mouth.json      # gerak mulut karakter
python3 _umum/alat/rakit.py frames hasil.mp4 --timeline <folder>/timeline.json --narasi narasi.wav --srt naskah.srt
```

Di berkas `.srt`, kata yang diapit bintang (`*rempah*`) diberi warna sorotan.

## Masalah umum

- **Layar 3D hitam**: pastikan memakai alat render ini (sudah menyalakan WebGL perangkat lunak).
- **`window.ready` tidak muncul**: buka pratinjau di browser dan lihat Console untuk pesan galat.
- **Huruf berbeda**: subtitle memakai DejaVu Sans; pasang hurufnya atau ganti nama huruf di `rakit.py`.
