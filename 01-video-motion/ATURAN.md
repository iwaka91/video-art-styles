# Aturan gaya · Video Motion 2D

Kartun vektor datar yang cerah dengan **garis tepi navy tebal**, latar kertas krem bertitik, benda yang **meletup masuk** (pop dengan pantulan), subtitle besar dengan **kata sorotan berwarna**, dan sapuan miring berwarna di antara adegan. Gaya andalan untuk seri fakta, sejarah, literasi, dan numerasi di media sosial.

![pratinjau](pratinjau.jpg)

## Ciri wajib

- **Garis tepi navy** `#23263F` tebal (5–8 px) pada hampir semua benda (`OL`), sudut membulat.
- **Bayangan lembut** di bawah kartu dan pil (`filter="url(#sh)"` atau `#drop`).
- **Masuk dengan pop:** benda tumbuh dari 40% ke 100% dengan pantulan (`back`) sambil naik sedikit. Keluar dengan memudar. Gunakan `pop()`, `chip2()`, `heading()`, `stamp()`.
- **Latar hidup:** awan bergerak, ombak bergelombang, kilau berkedip, benda bergoyang pelan (`Math.sin(t)`).
- **Satu adegan = satu gagasan** dengan judul poin bernomor (`heading`) di atas (y ±330).
- **Subtitle dibakar** di y ±1408 dengan kata kunci kuning `#FFD23F` dan kata peringatan merah `#FF6A5A`.
- **Sapuan miring** empat warna di setiap batas adegan, boleh membawa ikon topik (mis. cengkih).
- **Kartu penutup** gelap dengan konfeti, ajakan, karakter melambai, 4 ikon media sosial umum, nama, dan situs.

## Palet

| Nama | Warna | | Nama | Warna |
|---|---|---|---|---|
| Navy (garis) | `#23263F` | | Kuning | `#FFC843` |
| Tinta | `#1B1E33` | | Merah | `#F05A3B` |
| Krem | `#FFF6E6` | | Jingga | `#F7A623` |
| Toska laut | `#46B7C4` | | Merah muda | `#FFB3C1` |
| Hijau daun | `#6DB37A` | | Kertas | `#FFF1CF` |

## Tipografi

**Poppins** Bold (700) untuk judul, label, dan subtitle; Medium (500) untuk teks kecil. Disertakan di `_umum/huruf/` (SIL OFL, dipakai bersama gaya 3D Semu). Judul 50–80 px, label pil 36–44 px, subtitle 44–56 px.

## Tata letak 1080x1920

| Zona | y | Isi |
|---|---|---|
| Aman atas | 0–250 | kosong (tertutup tampilan aplikasi) |
| Judul | ±330 | `heading()` / `judul()` |
| Panggung | 450–1300 | ilustrasi utama, karakter |
| Subtitle | ±1408 | `captions` |
| Aman bawah | 1480–1920 | kosong |

Karakter pemandu biasanya kecil di kiri bawah (x ±250, y ±1290, skala ±0,55) agar tidak menutup isi.

## Larangan

- Gradasi rumit atau tekstur foto pada benda; cukup warna rata + garis tepi.
- Teks kecil di bawah 34 px.
- Lebih dari ±6 benda yang muncul bersamaan.
- Logo resmi media sosial; pakai `IKON_SOSMED`.

## Engine

Dimuat sebagai skrip biasa (fungsi global) dengan urutan di `index.html`:

| Berkas | Isi |
|---|---|
| `engine/core.js` | warna `C`, easing (`eo`, `eio`, `back`, `elastic`), `inout`, `pop`, `tr`, `G`, teks `T`, `measure`, `pill`, `card`, ikon `ICON`, `DEFS` |
| `engine/bantu.js` | `bubble`, `sparkle`, `burst`, `stamp`, `strokeDraw`, `arrowDown`, `curve`, `drawPath`, `dashPath`, `enterScale`, `ringA`, `chip2`, `pointerArrow` |
| `engine/art.js` | ilustrasi: cengkih, pala, ombak, matahari, awan, kapal karavel, perahu, pulau, tokoh, unta, istana, benteng, koin, kantong, piala, buku, gulungan, bendera, bola dunia, kompas, astrolab, label harga, balon chat, tanda tanya, hati, perkamen |
| `engine/dasar.js` | `bgPaper`, `bgSea`, `heading`, `judul`, `buatCaptions`, `buatWipe`, `vignette`, `endCard`, `buatFrame` |
| `engine/karakter.js` | Si Bulat bergaris navy (slot karakter), `hidup()` dengan napas, kedip, mulut |
| `engine/sfx_motion.py` | efek suara sintetis: pop, wus, denting, stempel, boing, dan lainnya |

### Pola satu adegan

```js
function adegan1(t) {
  let s = bgSea(t, 'trop', 1040);                                  // latar
  s += heading(t, 5.9, null, 1, 'Jalan yang panjang');             // judul poin muncul di detik 5,9
  s += ship(t, lerp(-250, 1330, P(t, 5.5, 6.5)), 1060, .9);         // kapal melintas
  s += chip2(t, 6.4, null, 190, 820, 'Maluku', {bg: C.yel});        // label meletup di detik 6,4
  s += pointerArrow(t, 7.4, 320, 800, 430, 800, C.navy, 9, -50);    // panah tergambar
  return s;
}
```

`t` selalu detik video, bukan detik adegan. `P(t, mulai, durasi)` memberi kemajuan 0..1 untuk gerak apa pun.
