/* Episode 5 (Mataram Kuno): tokoh balok. Butuh 00_inti.js, 01_orang.js, 22_saluran_gomati.js (tokohRaja), 30_balai_jalan.js (EMAS, GLD), 31_tokoh_kalingga.js (pasangWajah).
   Semua tokoh punya R.setFace(jenis). */

/* raja: 'sanjaya' (jingga, berjanggut), 'samaratungga' (kuning, berjanggut), 'pikatan' (hijau toska, muda), 'bala' (biru, sama dengan Episode 4), 'sindok' (ungu, janggut kelabu) */
function rajaMataram(jenis){const C={sanjaya:{shirt:0xc8501e,pants:0x7a2a12,cape:0xe8742a,beard:0x2a1a10},samaratungga:{shirt:0xe0a81a,pants:0x8a5a12,cape:0xf2d04a,beard:0x3a2a1a},
  pikatan:{shirt:0x1f7a5a,pants:0x14503a,cape:0x2aa07a},bala:{shirt:0x1f5aa8,pants:0x173f7a,cape:0x2a7ad8},sindok:{shirt:0x6a2a8a,pants:0x3f1a5a,cape:0x9a4ac8,beard:0x8a8a8a}}[jenis];
 const R=tokohRaja(C);pasangWajah(R,['senyum','murka','mohon']);return R}

/* putri / perempuan bangsawan: kemben, kain panjang, selendang, mahkota kecil, rambut panjang. Pakai: Pramodawardhani, Rara Jonggrang */
function putri(kemben,kain,selendang){const R=person({shirt:kemben,pants:kain,feet:0xf0b832,arms:SK,belt:EMAS,extra:(R,tor,hd)=>{const G=GLD;
  B(tor,1.04,0.3,0.56,EMAS,0,0.94,0,0.06,G);B(tor,0.56,0.2,0.1,EMAS,0,0.72,0.27,0.05,G);
  const sl=B(tor,0.24,1.3,0.58,selendang,0.12,0.5,0.0,0.05);sl.rotation.z=0.62;
  R.skirt=B(R.hip,1.12,1.02,0.66,kain,0,-0.47,0,0.1);B(R.hip,1.14,0.1,0.68,EMAS,0,-0.92,0,0.04,G);
  B(R.armL,0.5,0.12,0.52,EMAS,0,-0.1,0,0.04,G);B(R.armR,0.5,0.12,0.52,EMAS,0,-0.1,0,0.04,G);
  B(hd,0.78,0.34,0.7,0x1a1410,0,0.62,-0.04,0.12);B(hd,0.76,1.2,0.22,0x1a1410,0,-0.02,-0.36,0.1);B(hd,0.46,0.4,0.4,0x1a1410,0,0.86,-0.28,0.16);
  B(hd,0.8,0.14,0.74,EMAS,0,0.76,0,0.05,G);B(hd,0.2,0.3,0.1,EMAS,0,0.92,0.32,0.04,G);B(hd,0.11,0.11,0.06,0xd83a3a,0,0.9,0.38,0.03);
  B(hd,0.07,0.2,0.07,EMAS,-0.39,0.16,0.04,0.03,G);B(hd,0.07,0.2,0.07,EMAS,0.39,0.16,0.04,0.03,G)}});
 pasangWajah(R,['ratu','ratuM']);return R}

/* Bandung Bondowoso (tokoh legenda): bertelanjang dada, kain kotak-kotak, ikat kepala merah, kumis */
function bandung(){const R=person({shirt:SK,pants:0x3a2a5a,feet:0x3a2a1e,arms:SK,belt:EMAS,extra:(R,tor,hd)=>{
  B(R.hip,1.1,0.7,0.64,0x5a3a8a,0,-0.3,0,0.1);B(tor,1.06,0.22,0.58,0x2a1a10,0,0.95,0,0.06);
  B(hd,0.78,0.3,0.72,0x1a1410,0,0.6,-0.04,0.1);B(hd,0.82,0.16,0.76,0xb8282a,0,0.58,0,0.05);B(hd,0.16,0.5,0.1,0xb8282a,0.26,0.4,-0.38,0.03);
  B(hd,0.46,0.08,0.08,0x1a1410,0,0.13,0.345,0.03);B(R.armL,0.5,0.12,0.52,EMAS,0,-0.1,0,0.04,GLD);B(R.armR,0.5,0.12,0.52,EMAS,0,-0.1,0,0.04,GLD)}});
 R.g.scale.setScalar(1.15);pasangWajah(R,['senyum','murka']);return R}

/* pekerja pembangun candi: ikat kepala, kain. R.batu = balok batu di pundak (sembunyikan bila tak perlu) */
function pekerja(ikat,kain){const R=person({shirt:SK,pants:kain||0x5a3d2a,arms:SK,belt:0x8a5a2a,extra:(R,tor,hd)=>{
  B(hd,0.76,0.26,0.7,0x1a1410,0,0.6,-0.04,0.08);B(hd,0.8,0.14,0.74,ikat||0xd8a21e,0,0.56,0,0.05);
  R.batu=B(tor,1.2,0.7,0.8,0x9d9585,0,1.85,0,0.1)}});pasangWajah(R,['senyum','mohon']);return R}

/* brahmana (pendeta Hindu): kain putih, tali suci, selempang, ikat rambut, janggut */
function brahmanaM(sash){const R=person({shirt:SK,pants:0xf3efe4,feet:SK,face:'closed',extra:(R,tor,hd)=>{
  const th=B(tor,0.08,1.35,0.56,0xf8f6ee,0,0.5,0,0.02);th.rotation.z=0.75;
  const sh=B(tor,0.42,1.3,0.58,sash||0xf08a1c,-0.28,0.55,0,0.05);sh.rotation.z=-0.62;
  B(tor,1.04,0.4,0.56,0xf3efe4,0,0.12,0,0.06);B(hd,0.74,0.14,0.68,0x2a2018,0,0.62,0,0.05);B(hd,0.3,0.3,0.3,0x2a2018,0,0.82,-0.12,0.1);
  B(hd,0.44,0.2,0.12,0xeeeeee,0,0.03,0.35,0.06);B(hd,0.16,0.06,0.02,0xd83a3a,0,0.55,0.335,0.01)}});
 R.setFace=()=>{};return R}
