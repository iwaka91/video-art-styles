# Aturan gaya · Balok ala Roblox

Dunia 3D dari **balok bersudut membulat**: tanah kotak-kotak, rumah panggung, candi, pohon kubus, dan tokoh balok berwajah stiker datar. Gaya ini **hanya terinspirasi** permainan dunia balok; tidak memakai nama, logo, atau aset dari permainan mana pun. Cocok untuk kerajaan, kota, cerita rakyat, dan suasana desa.

![pratinjau](pratinjau.jpg)

## Ciri wajib

- **Semua benda dari balok membulat** (`B(induk, lebar, tinggi, dalam, warna, x, y, z, radius)`), silinder seperlunya. Tanpa model luar.
- **Tanpa garis tepi.** Bentuk dijelaskan oleh warna cerah, cahaya matahari, dan bayangan lembut.
- **Wajah stiker datar** di kepala tokoh (`faceTex`, `decal`) dan selalu terbaca dari kamera: mata lonjong hitam dengan kilau, senyum, pipi merah muda.
- **Tokoh berengsel:** kaki, lengan, badan, kepala bisa diputar untuk berjalan, mencangkul, berdoa, melambai.
- **Kamera sinematik per shot:** tiap shot punya posisi dan sasaran kamera yang bergerak pelan (`SH = [{t0, t1, f(u)}]`).
- **Teks layar tebal** (Montserrat Black, garis tepi gelap tebal, bayangan jatuh) dari HTML di atas kanvas, muncul dengan pantulan.
- **Kilat putih tipis** di setiap pergantian shot.
- **Suasana hidup:** awan bergeser, asap dan api bergerak, tokoh latar bekerja.

## Palet

Langit biru `#4aa3f0` → `#d8eefa`, rumput hijau cerah, tanah krem, kulit `#c58a5a`, kayu cokelat, bata merah candi, emas `#e6c34a`. Teks putih, kuning `#ffd23f`, jingga `#ff9a1f`, garis tepi teks `#1b1d3a`.

## Tipografi

**Montserrat** 900 (Black), disertakan di `engine/huruf/` (SIL OFL). Judul 110–150 px, pil label 52 px dengan jarak huruf lebar.

## Larangan

- Nama, logo, atau tokoh dari permainan dunia balok mana pun.
- Model 3D halus/realistis dicampur dengan balok.
- Wajah tokoh membelakangi kamera saat berbicara.
- Kamera berputar cepat; gerak kamera selalu pelan dan mulus (`ease`, `easeOut`).

## Engine

| Berkas | Isi |
|---|---|
| `engine/00_inti.js` | renderer three.js, langit, matahari + bayangan, bahan, balok membulat, grup, silinder, tekstur kanvas, stiker, easing |
| `engine/01_orang.js` | `person(opsi)`: tokoh manusia balok, wajah `smile`/`closed`/`king` |
| `engine/02_karakter.js` | Si Bulat balok (slot karakter) |
| `engine/03_sapi.js` – `07_brahmana_altar.js` | sapi, dunia desa (candi, stupa, gapura, rumah panggung, palem, pohon, awan), sawah, pendopo raja, brahmana dan altar api |
| `engine/aset/` | pustaka aset tambahan: sungai, yupa, raja, prajurit, perahu, hutan, prasasti, saluran, balai kerajaan, ratu, emas, kapal, dermaga, biksu, Borobudur, Prambanan, gunung api, dan lainnya |
| `engine/PEMETAAN.md` | daftar lengkap fungsi aset, hasilnya, dan cara pakai ulang |
| `engine/susun.mjs` | menggabungkan berkas engine + adegan menjadi `main.js` |

three.js r128 ada di `_umum/pustaka/three.min.js` (dipakai bersama gaya 3D lain).

### Cara menyusun satu video

1. Folder video berisi `susun.json` (urutan berkas), berkas penempatan (mis. `penduduk.js`), `adegan.js`, `index.html`, `timeline.json`.
2. `node 04-balok-roblox/engine/susun.mjs <folder-video>` menghasilkan `main.js`.
3. `adegan.js` berisi `animate(t)` (gerak tokoh), `SH` (shot kamera), `overlay(t)` (teks HTML), dan `window.renderFrame(f)`; diakhiri `})();` yang menutup blok dari `00_inti.js`.

### Pola shot kamera

```js
const SH = [
  {t0: 0, t1: 1.6, f: u => ({p: V(lerp(-6, 0, u), lerp(34, 15, easeOut(u)), 58), l: V(0, 5, -22), fov: 42, sun: [0, -14]})},
  {t0: 1.6, t1: 3.0, f: u => ({p: V(TP.x + 4.6, 3.0, TP.z + 7.8), l: V(TP.x, 2.05, TP.z), fov: 38, sun: [TP.x, TP.z]})},
];
```

`p` = posisi kamera, `l` = titik yang dilihat, `u` = kemajuan 0..1 dalam shot, `sun` = pusat bayangan matahari.
