---
name: video-art-styles
description: Membuat video pembelajaran pendek (vertikal atau horizontal) dengan salah satu gaya visual dari repo publik iwaka91/video-art-styles: Video Motion 2D, 3D Semu, 3D three.js, Balok ala Roblox, Paper Cut, atau Papan Tulis Doodle. Pakai saat pengguna minta video pembelajaran/edukasi dengan gaya-gaya itu atau menyebut repo video-art-styles.
---

# Video pembelajaran dengan video-art-styles

Skill ini hanya jalan pintas. Seluruh aturan, engine, dan contoh ada di repo publik:
https://github.com/iwaka91/video-art-styles

## Langkah

1. **Ambil repo.** Klon `https://github.com/iwaka91/video-art-styles` (atau baca berkasnya lewat web bila tidak bisa mengklon).
2. **Baca `AGENTS.md`** di akar repo dan ikuti urutan bacanya: `_umum/ATURAN-UMUM.md`, `_umum/KARAKTER.md`, lalu `ATURAN.md`, `engine/`, dan satu contoh dari folder gaya yang dipilih saja.
3. **Tanyakan yang belum jelas** (dalam satu kali tanya): gaya, topik, sasaran kelas, durasi, format, karakter (Si Bulat, karakter sendiri, atau tanpa karakter), dan apakah sudah ada narasi.
4. **Naskah dulu.** Susun naskah per adegan beserta visualnya, minta persetujuan sebelum menulis kode.
5. **Salin folder contoh** terdekat menjadi folder video baru; ubah berkas adegan dan `timeline.json` saja. Jangan ubah engine.
6. **Uji beberapa frame** dengan `node _umum/alat/render.mjs <folder> cek <n1,n2,...>`, lihat gambarnya, perbaiki, baru render penuh.
7. **Rakit** dengan `python3 _umum/alat/rakit.py frames hasil.mp4 --timeline <folder>/timeline.json [--narasi ...] [--sfx ...] [--srt ...]`.

## Pilihan gaya

| Folder | Gaya | Cocok untuk |
|---|---|---|
| `01-video-motion` | Kartun vektor bergaris navy, pop, subtitle bersorotan | fakta, sejarah, literasi, numerasi |
| `02-3d-semu` | Bola bercahaya dan partikel di ruang gelap | proses besar: bumi, tata surya, sains |
| `03-3d-threejs` | Adegan 3D sinematik cahaya fajar | pembuka dramatis, prasejarah, lanskap |
| `04-balok-roblox` | Dunia dan tokoh balok membulat | kerajaan, desa, cerita |
| `05-papercut` | Lembaran kertas berlapis, pop-up | pengantar konsep |
| `06-papan-tulis-doodle` | Goresan kapur di papan hijau | penjelasan ala guru |

## Aturan yang tidak boleh dilanggar

- Frame deterministik: gambar frame ke-n hanya bergantung pada n; acak selalu berbenih.
- Jangan memakai tokoh, maskot, atau logo milik pihak lain. Pakai Si Bulat atau karakter buatan pengguna.
- Fakta dan angka harus bersumber; tafsir ditandai sebagai tafsir.
- Tanpa musik latar berhak cipta.
