# Slot karakter dan Si Bulat

Engine di repo ini tidak terikat pada satu maskot. Karakter dipasang lewat **slot**: satu fungsi gambar dengan parameter yang sama di semua gaya. Siapa pun bisa mengganti isinya dengan karakter buatannya sendiri.

## Kontrak slot (gaya 2D: Motion, Paper Cut, Doodle, 3D Semu)

```js
karakter(ctx, {
  x, y,        // titik acuan: tengah, di antara kedua kaki (dasar tokoh)
  s,           // skala (1 = tinggi sekitar 520 px)
  pose,        // 'sapa' | 'tunjuk' | 'pikir' | 'senang'
  jaw,         // bukaan mulut 0..1 (dari mouth.json)
  blink,       // 0..1, 1 = mata tertutup
  wave,        // -1..1, ayunan tangan untuk pose 'sapa'
  breath,      // -1..1, napas (sin waktu)
  tilt,        // derajat, miring kepala
  lift         // 0..1, untuk efek muncul (dipakai Paper Cut)
});
```

Gaya 3D (three.js, Balok) memakai kontrak serupa dalam bentuk objek: `buatKarakter()` mengembalikan grup 3D dengan `perbarui({pose, jaw, blink, wave, breath})`.

## Animasi baku

Dihitung dari waktu `t` (detik) supaya deterministik:

```js
const breath = Math.sin(t * 3.2);
const kedip  = ((t - 1.2) % 2.4 + 2.4) % 2.4 < 0.13 ? 1 : 0;   // kedip tiap 2,4 detik
const jaw    = mouth[frame] || 0;                                // 0..1 per frame
const tilt   = jaw > .02 ? Math.sin(t * 9) * 1.6 : Math.sin(t * 1.5) * .6;
```

## Gerak mulut (`mouth.json`)

Daftar angka 0..1, satu angka per frame, dibuat dari rekaman suara:

```sh
python3 _umum/alat/mulut.py narasi.wav mouth.json --fps 30
```

Nilai di bawah 0,02 dianggap diam. Untuk contoh tanpa suara, mulut digerakkan dengan pola buatan (lihat contoh di tiap gaya).

## Si Bulat (karakter contoh generik)

Si Bulat bebas dipakai dan diubah (MIT). Desainnya sengaja sederhana supaya mudah digambar di semua gaya:

- Badan bulat telur, warna **hijau toska** `#2bb3a3`, perut krem `#fff1d6`.
- Dua mata bulat hitam dengan kilau putih, pipi merah muda `#ff8fa3`.
- Mulut setengah lingkaran; bagian dalam merah tua `#7a2333` terlihat saat terbuka.
- Dua lengan kecil berujung bulat, dua kaki oval jingga `#f59e3b`.
- Satu helai daun kecil di puncak kepala sebagai ciri.

Acuan gambar: [`karakter/si-bulat.svg`](karakter/si-bulat.svg). Tiap gaya memiliki versi Si Bulat sendiri:

| Gaya | Berkas | Fungsi |
|---|---|---|
| 01 Video Motion 2D | `01-video-motion/engine/karakter.js` | `karakter({...})` → SVG, `hidup(t, {...})` |
| 02 3D Semu | `02-3d-semu/engine/karakter.js` | `karakter(ctx, {...})`, `pemandu(pose, x, y, tinggi, t, opsi)` |
| 03 3D three.js | `03-3d-threejs/engine/karakter.js` | `buatKarakter()` → `{root, perbarui({...})}` |
| 04 Balok | `04-balok-roblox/engine/02_karakter.js` | `siBulat()` → `{g, body, head, wL, wR, jaw, perbarui({jaw, blink})}` |
| 05 Paper Cut | `05-papercut/engine/karakter.js` | `karakter(ctx, {...})` |
| 06 Papan Tulis Doodle | `06-papan-tulis-doodle/engine/karakter.js` | `karakter(k, {...})` → goresan kapur |

## Memasang karakter Anda sendiri

1. Salin `engine/karakter.js` gaya yang dipakai.
2. Ganti isi fungsi gambarnya, pertahankan nama fungsi dan parameternya.
3. Ubah impor di berkas adegan Anda ke berkas karakter baru.

Jangan memakai tokoh kartun, maskot, atau karakter milik pihak lain.
