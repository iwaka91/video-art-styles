# Daftar periksa sebelum render penuh

## Isi
- [ ] Naskah sudah disetujui, satu gagasan per adegan.
- [ ] Fakta dan angka punya sumber; tafsir ditandai sebagai tafsir.
- [ ] Hook 3–5 detik pertama cukup menarik.
- [ ] Ada penutup nilai dan kartu penutup.

## Visual
- [ ] Frame awal, tengah, dan akhir tiap adegan sudah dicek sebagai gambar.
- [ ] Tidak ada benda penting di zona aman (±250 px atas, ±450 px bawah, ±150 px kanan pada 1080x1920).
- [ ] Sampul: teks dan wajah karakter di dalam kotak aman (x 110–970, y 300–1620), pojok kiri bawah bebas; sudah diuji dipotong 3:4 (lihat `ATURAN-UMUM.md` bagian 10).
- [ ] Teks terbaca di layar HP (judul ≥ 60 px, label ≥ 36 px pada 1080 lebar).
- [ ] Setiap benda masuk dengan gerak; kamera tidak diam total.
- [ ] Warna dan huruf konsisten dengan `ATURAN.md` gaya.
- [ ] Tidak ada karakter atau logo milik pihak lain.

## Suara
- [ ] Mulut karakter bergerak hanya saat ada suara.
- [ ] Jeda antaradegan 0,5–0,8 detik.
- [ ] Tidak ada musik latar; efek suara pelan.

## Teknis
- [ ] Frame deterministik (render ulang frame yang sama menghasilkan gambar sama).
- [ ] `timeline.json`: `totalFrames` = durasi × fps.
- [ ] Hasil akhir H.264 `yuv420p` dengan trek audio.

## Arsip
- [ ] Video disimpan bersama dokumen arsip riset (sumber, naskah final, catatan angka).
