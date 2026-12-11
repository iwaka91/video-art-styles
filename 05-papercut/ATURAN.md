# Aturan gaya · Paper Cut

Semua benda adalah **lembaran kertas datar** yang digunting, ditumpuk berlapis, dan diberi bayangan jatuh, seperti buku pop-up atau diorama kertas. Tidak ada bentuk bervolume, kamera perspektif 3D, atau efek tanah liat.

![pratinjau](pratinjau.jpg)

## Ciri wajib

- **Lembaran datar.** Setiap bagian berwarna rata tanpa gradasi. Volume hanya dari urutan tumpukan dan bayangan.
- **Bayangan jatuh** dari kiri-atas ke kanan-bawah. Lapisan lebih tinggi (`lift` besar) memberi bayangan lebih jauh dan lembut.
- **Tepi potong:** garis terang tipis di tepi kiri-atas dan garis gelap tipis di kanan-bawah (otomatis oleh `layer()`).
- **Serat kertas dan vinyet hangat** ditempel di akhir tiap frame (`finish()`).
- **Lapisan kedalaman:** langit, gunung jauh, gunung tengah, bukit, air, tanah, tokoh, benda depan. Kamera menggeser tiap lapisan sesuai kedalamannya (paralaks) dan mendorong pelan.
- **Pop-up:** tiap adegan dibuka dengan lapisan yang tumbuh dari bawah, belakang dulu lalu depan. Papan judul turun dari atas.
- **Stop-motion halus:** tokoh bergerak 12 gambar per detik (`S.sp`), latar tetap mulus 30 fps.
- **Foley kertas** (`turn`, `fold`, `sweep`) mengiringi pergantian adegan (`engine/sfx_kertas.py`).

## Palet

Ivory, krem, kraft, oker, terakota, emas hangat, hijau zaitun, biru redup.

| Nama | Warna |
|---|---|
| Langit biru keabu-abuan | `#6f98ab` |
| Bukit zaitun | `#7f9457` |
| Tanah oker | `#cf8944` |
| Kraft | `#b68455` |
| Cokelat tua | `#8b5737` |
| Huruf krem | `#ffe4b1` |

Karakter boleh memberi aksen warna cerah (Si Bulat: toska, jingga, merah muda).

## Tipografi

- Judul: **Diorama Serif** (`huruf/display.typeface.json`), digambar sebagai potongan kertas krem di papan cokelat berlapis (`A.heading`, `A.plaque`).
- Label kecil: **Diorama Sans** (`huruf/small.typeface.json`).
- Judul 1 baris atau 2 baris pendek, maksimal ±20 huruf per baris.
- Bagian bawah frame (y 1570–1700) dibiarkan lapang untuk subtitle.

## Larangan

- Gradasi warna, kilap, atau bayangan lembut ala 3D pada benda.
- Kamera berputar atau perspektif miring.
- Foto asli atau gambar bertekstur tempelan di dalam adegan.
- Lebih dari ±7 benda baru dalam satu adegan (tumpukan jadi ramai).

## Engine

| Berkas | Isi |
|---|---|
| `engine/engine.js` | ukuran kanvas, easing, warna (`css`), `layer()` lembar kertas, `strip()`, `line()`, huruf, tekstur serat, `makeTimeline()` |
| `engine/assets.js` | langit, matahari, awan, gunung berlipat (`ridge`), lapisan tanah (`strata`), air, candi, palem, perahu, buku, rumput, bintang, papan judul |
| `engine/figures.js` | buku, prasasti batu, daun lontar, kertas, gulungan, gerabah, rumah panggung, pohon, arca, pilar Yunani, kapal, rak, papan tulis, tokoh sederhana (`person`), meja, ponsel, kartu ikon, jam, hati |
| `engine/karakter.js` | Si Bulat versi kertas (slot karakter) + `mulutBuatan()` |
| `engine/panggung.js` | kamera paralaks, `Lyr()` pop-up, latar `luar()`/`dalam()`, `aktor()`, `judul()`, `buatFrame()` |
| `engine/sfx_kertas.py` | sintesis foley kertas dari daftar `sfx.json` |

### Cara kerja satu lembar

```js
layer(ctx, P('M0 0 L120 0 L60 -90Z'), 0xcf8944, {lift: .8});
```

`lift` makin besar berarti lapisan makin tinggi (bayangan makin jauh). `k<1` menggelapkan warna, `k>1` mencerahkan.

Fungsi aset menerima `(ctx, x, y, skala, …)` dengan titik acuan **di dasar benda** dan menggambar ke atas. Selalu panggil dari belakang ke depan, karena urutan menentukan tumpukan.

### Pola satu adegan

```js
nama() {
  luar('biru');                                            // latar
  Lyr(.5, .34, l => F.house(ctx, 175, 1500, .78, l));       // benda tengah (kedalaman .5, muncul 0,34 dtk)
  judul(['Judul adegan']);                                  // papan judul
  aktor(540, 1570, 1.05, 'sapa', .45);                      // karakter
  Lyr(.85, 1.9, l => F.lontar(ctx, 540, 1444, 1, l), {dist: 600, dur: .5});   // benda depan, muncul belakangan
}
```

Kedalaman `d`: 0 = paling jauh (tidak bergeser), 1 = paling dekat (paling bergeser). Gunakan jeda bertahap supaya benda muncul satu per satu mengikuti narasi.
