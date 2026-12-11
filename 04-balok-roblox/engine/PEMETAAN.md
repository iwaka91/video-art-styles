# Pemetaan aset Balok 3D

Semua aset dibuat dari balok membulat (three.js r128). Berkas digabung berurutan menjadi satu `main.js` per video oleh `susun.mjs`, sesuai daftar di `susun.json` folder video. Aset di `aset/` lahir dari seri kerajaan Hindu-Buddha dan bisa dipakai ulang untuk topik lain.

**Ketergantungan:** semua berkas butuh `00_inti.js`. Tokoh butuh `01_orang.js`. `22_saluran_gomati` dan `21_prasasti` biasanya dipakai bersama `20_dunia_hutan`; tokoh `31`/`41`/`51` memakai pola wajah dari `31_tokoh_kalingga` (susun `31` sebelum `41` dan `51`). Bila ragu, susun berurutan menurut angka.

## Inti dan dunia desa — `engine/`

Berkas digabung berurutan (angka di depan nama = urutan) oleh `susun.mjs` sesuai `susun.json` di folder video.

| Berkas | Aset (fungsi/nama) | Fungsi | Catatan pakai ulang |
|---|---|---|---|
| `00_inti.js` | renderer, kamera, langit, lampu matahari; pembantu `rb`, `B`, `grp`, `cyl`, `canvasTex`, `decal`, `mat`, `aimSun`, easing | Dasar semua aset | Wajib ada di setiap video. `B(induk,lebar,tinggi,dalam,warna,x,y,z,radius)` membuat balok membulat. |
| `01_orang.js` | `faceTex(jenis)`, `person(opsi)` | Tokoh manusia balok (kepala, badan, tangan, kaki berengsel) | Opsi: `shirt`, `pants`, `arms`, `belt`, `face` (`smile`/`closed`/`king`), `extra(R,tor,hd)` untuk atribut. Hasil: `R.g`, `R.legL/legR`, `R.armL/armR`, `R.torso`, `R.head`. |
| `02_karakter.js` | `siBulat()` | Si Bulat balok (slot karakter, ganti dengan karakter Anda) | Hasil: `R.g`, `R.wL/wR` (lengan), `R.head`, `R.jaw`, `R.body`, `R.perbarui({jaw, blink})`. Tanpa animasi; animasi di `adegan.js`. |
| `03_sapi.js` | `cow()` | Sapi balok | `R.legs[0..3]`, `R.tail`, `R.head`. |
| `04_bangunan_alam.js` | tanah kotak-kotak, `candi(x,z,skala)`, `stupa`, `gapura` (candi bentar), `house` (rumah panggung), `palm`, `tree`, awan (`clouds`) | Dunia dan bangunan | Penempatan (posisi pohon, rumah, dan lainnya) di berkas ini adalah tata letak desa contoh; ubah/hapus pemanggilannya untuk tata letak baru. |
| `05_sawah.js` | sawah berpetak, padi (`SAWAH`) | Ladang padi | Padi memakai instancing (ringan). |
| `06_pendopo_raja.js` | pendopo (`PEN`), singgasana, payung kebesaran, `king` | Raja dan singgasana emas | Tokoh raja memakai `person` + mahkota, perhiasan, jubah. |
| `07_brahmana_altar.js` | `brah`, altar api (`ALT`, `FIRE`, `SMOKE`, lampu api) | Brahmana + api dupa dan asap | Api dan asap digerakkan oleh `animate` di `adegan.js`. |
| `penduduk.js` (di contoh) | `far1` (petani mencangkul), `far2` (petani menanam), `wom` (ibu membawa bakul), `walk2` (pejalan), `cw` | Penduduk dan penempatan awal sapi | Pakai ulang dengan mengubah warna baju/topi pada `person`. |

Kode gerak (berjalan, mencangkul, berdoa, melambai), kamera, teks layar, dan kilat transisi ada di `contoh/01-desa/adegan.js` (khusus video, bukan aset).

## Aset Kutai — `engine/aset/`


| Berkas | Aset (fungsi/nama) | Fungsi | Catatan pakai ulang |
|---|---|---|---|
| `10_dunia_kutai.js` | `world` (tanah kotak-kotak), sungai bertekstur mengalir (`rivTex`), tepi pasir, halaman upacara, `house` (rumah panggung, daftar `HS`), `palm`, `tree`, `clouds` | Dunia tepi Sungai Mahakam | Sungai memanjang di sumbu x (z 3 ± 7). Animasi sungai: geser `rivTex.offset.x`. |
| | `yupa(tinggi)` | Tugu batu bertulisan bergaya (bukan huruf asli); `R.script` bisa bersinar lewat `emissiveIntensity` | Dipakai ulang untuk episode lain yang membahas prasasti (Tarumanegara dst.). |
| | `rajaKutai('kud'/'asw'/'mul')` | Tiga raja: penguasa lokal berhias bulu, bernama Sanskerta bermahkota biru-emas, raja termasyhur bermahkota emas dan jubah | Variasi lain: ganti warna dan atribut pada `extra`. |
| | `brahmanaB(warnaSelempang)` | Brahmana (tali suci, selempang, ikat rambut, janggut) | Pakai ulang untuk upacara di episode lain. |
| | `prajurit()` | Prajurit berhelm, perisai, tombak | Tombak dipegang `R.armR`. |
| | `perahu()` | Perahu Mahakam beratap dengan pendayung (`R.paddler`) | Panjang sepanjang sumbu z; putar `rotation.y` untuk arah. |
| | `apiSuci(x,z)` | Altar api dan asap | Panggil `update(t)` tiap bingkai. |
| | `qblok()` | Balok kuning bertanda tanya (menghadap kamera lewat `lookAt`) | Untuk adegan pertanyaan. |


## Aset Tarumanegara — `engine/aset/`


| Berkas | Aset (fungsi/nama) | Fungsi | Catatan pakai ulang |
|---|---|---|---|
| `20_dunia_hutan.js` | `world`, `ground`, `sungai(par,x,z,len,wid,ry,o)` (sungai/laut/saluran), `airTex`, `palm`, `tree`, `sebarPohon(...)`, `clouds` | Dunia hutan tropis, sungai, laut, pohon tersebar dengan zona kosong | Pengganti `04_bangunan_alam.js` untuk episode bertema alam; `sungai` dengan `{laut:true}` untuk laut. |
| `21_prasasti.js` | `telapak`, `aksara` (hiasan mirip aksara, bukan huruf Latin), `batuCiaruteun`, `slabY`, `batuTugu`, `busur`, `cakra` | Batu prasasti telapak kaki (Ciaruteun), prasasti Tugu, busur ukuran, cakra Wisnu | `batuCiaruteun` mengembalikan `{g,slab,ukir,glow}`; `cakra` mengembalikan `{g,sp}`. |
| `22_saluran_gomati.js` | `salur`, `penggali`, `cangkul`, `rumahPanggung`, `petakSawah`, `perahu`, `bendera`, `tokohRaja` | Saluran Gomati digali, penggali, rumah panggung, sawah, perahu, bendera | `salur` bergerak lewat `R.set(frac)`; `petakSawah` lewat `R.set(v)`; `perahu` bisa berlayar dan berbendera. |


## Aset Kalingga — `engine/aset/`


| Berkas | Aset (fungsi/nama) | Fungsi | Catatan pakai ulang |
|---|---|---|---|
| `30_balai_jalan.js` | `balaiKerajaan(par,x,z)`, `jalanBatu(par,x,z,len,wid)`, `lapak(par,x,z,ry,isi)`, `pelataranBelah(par,x,z)`, `candiKecil(par,x,z,s)`, `ukirTex` | Balai kerajaan bersinggasana emas (payung, umbul-umbul, dinding berukir), jalan batu, lapak pasar, pelataran bergerbang yang bisa terbelah, candi kecil | `balaiKerajaan` mengembalikan `seatTop`, `throneZ`, `ban` (umbul-umbul). `pelataranBelah` lewat `R.set(v)` (0 utuh, 1 terbelah, jadi candi bentar). `candiKecil` bisa "tumbuh" dengan `g.scale.y`. |
| `31_tokoh_kalingga.js` | `wajahK`, `pasangWajah`, `ratuShima()`, `putraMahkota()`, `menteri(baju,topi,janggut)`, `rajaSeberang()`, `rakyat('petani'/'ibu',baju,celana)` | Ratu (kemben, kain panjang, mahkota, rambut panjang), putra mahkota, menteri berjubah, raja dari seberang (ikat kepala), rakyat bercaping dan ibu berbakul | Semua tokoh punya `R.setFace(jenis)`: `ratu`/`ratuM` (murka), `senyum`, `mohon`, `murka`, `ibu`. `R.skirt` (ratu, ibu) diputar saat duduk. |
| `32_emas_gulungan.js` | `kantongEmas(par,x,z)`, `gulungan(par,x,z)`, `timbangan(par,x,z,s)`, `cahaya`, `cahayaTex` | Kantong emas bercahaya berkilau (bisa terguling, koin tumpah), gulungan catatan bergaya Cina (goresan hias, bukan tulisan asli), timbangan emas | `kantongEmas`: `R.tip` (miring), `R.koin[]`, `R.update(t,on)`. `gulungan`: `R.set(v)` membuka. `timbangan`: `R.set(sudut)`, piring tetap tegak. |


## Aset Sriwijaya — `engine/aset/`


| Berkas | Aset (fungsi/nama) | Fungsi | Catatan pakai ulang |
|---|---|---|---|
| `40_kapal_dermaga.js` | `kapalBesar`, `dermaga`, `gudang`, `peti`, `kelapa`, `pulauTiga`, `asramaNalanda`, `balokTanya`, `lentera` | Kapal dagang besar, dermaga, gudang, peti barang (tutup bisa dibuka), pulau yang terbelah jadi tiga negara berbendera, asrama Nalanda, balok tanda tanya, lentera | `peti`: `R.buka(v)` (0 tutup, 1 terbuka). `pulauTiga`: `R.set(v)` membelah, `R.flag`, `R.ban`. |
| `41_tokoh_sriwijaya.js` | `biksu`, `prajuritS`, `orangLaut`, `pedagang`, `rajaSriwijaya` | Biksu (jubah), prajurit, Orang Laut, pedagang, raja Sriwijaya | Memakai pola tokoh `01_orang.js`. |


## Aset Mataram Kuno — `engine/aset/`


| Berkas | Aset (fungsi/nama) | Fungsi | Catatan pakai ulang |
|---|---|---|---|
| `50_candi_mataram.js` | `borobudur`, `candiHindu`, `prambanan`, `candiMini`, `stupaKecil`, `reliefTex`, `linggaYoni`, `bukit`, `gunungApi`, `ayamJago`, `petaJawa`, `pelaminan`, `hatiBalok`, `mahkota` | Borobudur (5 teras berelief, 3 teras bundar 72 stupa, stupa induk), kompleks Prambanan (3 candi utama + perwara), candi mini, lingga-yoni, bukit berundak, gunung berapi meletus, ayam jago, peta Jawa dengan panah, pelaminan berjanur, hati, mahkota | `borobudur`: `R.set(v)` bangun bertahap (0..1). `prambanan`: `R.utama[3]`, `R.tinggi[3]`. `gunungApi`: `R.update(t,e)` (e = kekuatan letusan). `ayamJago`: `R.head`, `R.jaw`. `petaJawa`: `R.set(L)` panjang panah, `R.jateng`/`R.jatim` (atur opacity). |
| `51_tokoh_mataram.js` | `rajaMataram('sanjaya'/'samaratungga'/'pikatan'/'bala'/'sindok')`, `putri(kemben,kain,selendang)`, `bandung()`, `pekerja(ikat,kain)`, `brahmanaM(selempang)` | Raja-raja Mataram Kuno (bala = warna seri Sriwijaya), putri bangsawan (Pramodawardhani, Rara Jonggrang), Bandung Bondowoso, pekerja pembangun candi (`R.batu`), brahmana | Semua punya `R.setFace` (`senyum`, `murka`, `mohon`; putri `ratu`, `ratuM`). `bandung` berskala 1,15 (simpan di `R.sc`). |

## Aturan aset

- Setiap aset baru dibuat dari balok membulat (`B`/`rb`); hindari model luar yang bergaya lain.
- Warna jelas dan cerah, tanpa garis tepi (bentuk dan bayangan yang menjelaskan).
- Wajah tokoh berupa stiker datar (`decal` + `canvasTex`) yang selalu terbaca dari kamera.
- Kode aset tidak berisi video, bingkai, atau suara; gerak dan kamera ada di `adegan.js` tiap video.
