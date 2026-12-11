# Aturan gaya · Papan Tulis Doodle

Video berlatar **papan tulis hijau** dengan bingkai kayu dan rak kapur. Gambar dan tulisan muncul seperti **digoreskan kapur** saat itu juga, dan **penghapus** menyapu papan di antara adegan. Rasanya seperti guru menjelaskan di depan kelas.

![pratinjau](pratinjau.jpg)

## Ciri wajib

- **Goresan bertahap.** Setiap garis tergambar dari ujung ke ujung (`P`), setiap tulisan muncul dari kiri ke kanan (`T`). Tidak ada gambar yang tiba-tiba ada.
- **Kapur bergetar halus.** Filter kapur mengganti benih 8 kali per detik sehingga garis tampak hidup dan bertekstur.
- **Garis saja, hampir tanpa isian.** Isian penuh hanya untuk titik kecil, mata, dan hati.
- **Penghapus** menyapu dari kiri ke kanan di jeda antarkalimat (`sapuan`), menghapus adegan lama sambil membuka adegan baru.
- **Satu gagasan per papan.** Judul di atas (y ±400–540), isi di tengah (y 600–1250), subtitle di bawah (y ±1440).
- **Waktu mengikuti narasi.** Angka waktu tiap goresan diambil dari detik kalimat di rekaman.

## Palet kapur

| Nama | Warna | Pemakaian |
|---|---|---|
| Putih | `#f4f1e8` | gambar dan teks utama |
| Kuning | `#ffd95a` | judul, sorotan subtitle |
| Merah muda | `#ff9ec4` | aksen, tanda tanya, hati |
| Biru | `#8ad3ff` | ikon, kata kedua |
| Jingga | `#ffb066` | ikon benda |
| Hijau | `#a8e6a1` | tanda centang, karakter |

Papan: gradasi hijau `#3d7059` → `#21463a`, bingkai kayu `#7a4b22`.

## Tipografi

**Comic Relief Bold** (SIL OFL, disertakan di `engine/huruf/`). Judul 76–110 px, label 44–60 px, subtitle 50 px.

## Larangan

- Warna terang penuh (neon) atau gambar berwarna penuh; ini kapur, bukan spidol.
- Lebih dari ±8 elemen dalam satu papan.
- Teks panjang di papan; teks panjang masuk subtitle.
- Logo resmi media sosial; pakai ikon kapur umum (`penutup()`).

## Engine

| Berkas | Isi |
|---|---|
| `engine/doodle.js` | papan dan bingkai, `buatDoodle()`, pembantu kapur `P` (garis), `Ci` (lingkaran), `T` (tulisan), `G` (meletup), `pop`, `titik`, penghapus, subtitle, `penutup()` |
| `engine/karakter.js` | Si Bulat versi kapur (slot karakter) + `mulutBuatan()` |
| `engine/sfx_kapur.py` | efek "pop" dan desis penghapus dari `sfx.json` |
| `engine/huruf/` | huruf Comic Relief + lisensi OFL |

### Pembantu kapur

```js
P(d, t0, dur, warna, tebal)          // path SVG d tergambar mulai detik t0 selama dur
Ci(cx, cy, r, t0, dur, warna, tebal) // lingkaran
T(teks, x, y, ukuran, warna, t0, dur, 'middle'|'start')   // tulisan muncul
G(t0, x, y, isiSVG)                  // isi meletup membesar di (x, y)
titik(t0, x, y, warna, r)            // titik bulat meletup
```

### Pola satu adegan

```js
function s2() {
  let o = '';
  o += T('3 JENIS SUMBER', 540, 430, 84, C.y, 4.7, 1.0);         // judul
  o += P('M180 470 q60 -16 120 0 t120 0 t120 0', 5.3, .6, C.y, 7); // garis bawah bergelombang
  o += Ci(120, 680, 34, 6.0, .4, C.y, 8);                          // lencana nomor
  o += T('Lisan', 420, 696, 52, C.w, 6.3, .8, 'start');            // label
  return o;
}
```

Daftar adegan, waktu penghapus (`SAPUAN`), dan subtitle (`SUB`) didaftarkan di `scenes.js`. Bila narasi diganti, sesuaikan angka waktu di tiga tempat itu dan di `sfx.json`.
