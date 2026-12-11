# Aturan gaya · 3D three.js (sinematik)

Adegan 3D **sinematik** dengan cahaya fajar atau senja yang hangat: kabut tipis, sinar matahari menembus udara (god rays), debu bercahaya, pantulan air, bloom, dan nada warna film. Tokoh dibuat **prosedural** (tanpa model unduhan). Cocok untuk prasejarah, lanskap, dan momen "wow" pembuka video.

![pratinjau](pratinjau.jpg)

## Ciri wajib

- **Cahaya keemasan rendah:** matahari dekat cakrawala di depan kamera (cahaya dari belakang tokoh), cahaya tepi hangat pada tubuh (`rimify`).
- **Kedalaman udara:** kabut eksponensial, lapisan kabut tipis bergerak, gunung/hutan jauh memudar ke warna langit.
- **Pasca-proses lengkap:** bloom bertingkat, sinar matahari radial, garis cahaya anamorfik, nada film (ACES), vinyet, butir halus, masuk/keluar dari gelap.
- **Kamera pelan dan bersinambung:** jalur kamera dari titik kunci (spline Catmull-Rom `CAMK`) atau dihitung di Python (`scene_gen.py`), dengan sedikit goyang dan kemiringan.
- **Tokoh bergerak alami:** siklus jalan dari sudut pinggul/lutut, tidak melayang; jejak kaki memberi riak air.
- **Tanpa teks besar di atas adegan sinematik.** Teks/judul ditempel di gaya lain atau di tahap penyuntingan.

## Palet

Langit fajar: jingga `#FF8A3C`, merah muda keunguan, biru tua di puncak. Kulit tokoh cokelat tua (nilai linear ±0,15/0,09/0,06). Kabut merah muda keabu-abuan. Cahaya obor/matahari jingga terang.

## Larangan

- Cahaya rata tengah hari tanpa bayangan (hilang kesan sinematik).
- Model 3D unduhan dengan gaya berbeda; tokoh dibuat dari geometri prosedural.
- Kamera berputar cepat atau memotong tiba-tiba di tengah gerak.
- `Math.random()`; gunakan `mulberry(benih)`.

## Engine

| Berkas | Isi |
|---|---|
| `engine/lib.js` | acak berbenih, easing, derau (fbm), penggabung geometri, matriks, geometri anggota tubuh |
| `engine/human.js` | `class Human`: manusia purba prosedural (tubuh, wajah, rambut, rok kulit, tombak/kapak), `rimify` |
| `engine/world.js` | dunia sungai hutan saat fajar: langit, tanah, air memantul beriak, hutan jauh, tumbuhan bergoyang, batu, batang kayu, kabut |
| `engine/karakter.js` | Si Bulat three.js (slot karakter): `buatKarakter()` → `{root, perbarui({t, pose, jaw, blink, wave})}` |

three.js r128 ada di `_umum/pustaka/three.min.js`.

## Dua contoh, dua cara

| Contoh | Teknik | Isi |
|---|---|---|
| `contoh/01-lorong-waktu` | **WebGL2 murni** (tanpa three.js), semua shader di `index.html`; kamera dan tokoh dari `scene_gen.py` | 6 detik: kamera melaju di lorong batu melewati cincin waktu; manusia purba berurutan dari Australopithecus sampai Homo sapiens pembawa obor |
| `contoh/02-sungai-fajar` | **three.js** dengan engine di atas | 10 detik: rombongan manusia purba menyeberang sungai saat fajar; Si Bulat melompat masuk dan menyapa |

Keduanya memakai bahasa visual yang sama (cahaya fajar, bloom, sinar matahari, nada film). Untuk video baru, mulailah dari contoh 02 (lebih mudah diubah); pakai contoh 01 sebagai acuan bila butuh efek lorong/portal.

### Pola jalur kamera (contoh 02)

```js
const CAMK = [
  {t: 0.0, v: [-3.6, 0.40, 3.5,   0.5, 1.1, -30,   58]},   // [posisi x,y,z,  sasaran x,y,z,  fov]
  {t: 4.6, v: [-2.8, 0.75, 3.5,  -1.0, 0.85, -5.5, 50]},
  {t: 10,  v: [-1.85, 0.76, 3.35, -2.4, 0.60, -3.3, 45]},
];
```

Waktu render 3D lebih lama: ±2–5 detik per frame dengan WebGL perangkat lunak. Uji beberapa frame dulu, lalu render dengan dua proses.
