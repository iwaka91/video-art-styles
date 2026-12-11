# Aturan gaya · 3D Semu

Kesan 3D tanpa mesin 3D: **bola bergradasi**, **cahaya berpendar** (glow), perspektif miring, dan **ribuan partikel** di atas langit gelap berbintang, semuanya digambar di kanvas 2D. Cocok untuk penjelasan proses yang besar dan abstrak: lahirnya bumi, tata surya, atom, siklus alam.

![pratinjau](pratinjau.jpg)

## Ciri wajib

- **Latar luar angkasa:** gradasi biru tua gelap, 300 bintang berkelip dan bergeser pelan, vinyet.
- **Volume dari cahaya:** benda bulat memakai `sphere()` (sorot terang kiri-atas, gelap kanan-bawah) dan `glow()` di sekelilingnya.
- **Partikel sebagai materi:** debu, gas, dan ledakan digambar sebagai ratusan titik bercahaya (`globalCompositeOperation = 'lighter'`) yang bergerak menurut rumus waktu.
- **Perspektif miring:** piringan dan orbit digambar sebagai elips (y dikali `sin(kemiringan)`), urutan gambar menurut kedalaman z.
- **Judul berlencana** di atas (`header('TEORI 1', 'BIG BANG', 'subjudul')`), satu tahap per jendela waktu.
- **Subtitle kotak putih** bergaris navy, kata kunci merah (`buatSubtitle`).
- **Waktu dari narasi:** semua gerak membaca daftar detik `T` yang diambil dari SRT.

## Palet

Langit `#090B1F` → `#12163A`, putih `#FFFFFF`, kuning `#FFC843`, merah `#F05A3B`, navy `#23263F`. Benda langit memakai gradasi tiga warna (terang, tengah, gelap), mis. Matahari `#FFF6C2` → `#FFB93C` → `#D9601A`, Bumi `#8FD0FF` → `#2F7BE0` → `#0E3A9A`.

## Tipografi

**Poppins** 700/800 (di `_umum/huruf/`). Judul hook 84–104 px bergaris gelap, judul berlencana 46–56 px, subtitle 42 px.

## Larangan

- Latar terang; gaya ini hidup dari kontras cahaya di ruang gelap.
- Benda datar tanpa gradasi (itu gaya lain).
- Partikel acak tanpa benih (`Math.random`); selalu `rr(benih)` agar frame deterministik.
- Lebih dari satu peristiwa besar dalam satu jendela waktu.

## Engine

| Berkas | Isi |
|---|---|
| `engine/semu.js` | konstanta, easing, `rr` (acak berbenih), `rgba`, `mix`, `txt`, `pill`, `popA`, `onwin`, `bg` (luar angkasa), `glow`, `sphere`, `earth` (Bumi berputar dengan benua dan awan), `header`, `buatSubtitle` |
| `engine/karakter.js` | Si Bulat bergradasi (slot karakter) dan `pemandu(pose, x, y, tinggi, t, opsi)` |

Efek suara bisa dibuat dengan `01-video-motion/engine/sfx_motion.py` (dipakai juga oleh contoh ini).

### Pola satu bagian

```js
function nebula(t) {
  const o = onwin(t, T.nb0 - .1, T.nbEnd + .3, .5, .5);     // hanya tampil di jendelanya, masuk/keluar memudar
  if (o <= 0) return;
  ctx.save(); ctx.globalAlpha = o;
  // ... partikel, glow, sphere menurut t dan angka T ...
  ctx.restore();
  header(t, T.nb0 + .05, T.nbEnd + .1, 'TEORI 2', 'NEBULA', 'Immanuel Kant & Pierre Laplace');
}
```

`renderAt(t)` memanggil semua bagian berurutan; bagian yang di luar jendelanya langsung kembali.
