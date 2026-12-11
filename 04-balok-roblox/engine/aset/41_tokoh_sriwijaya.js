/* Episode 4 (Sriwijaya): tokoh balok. Butuh 00_inti.js, 01_orang.js, 22_saluran_gomati.js (tokohRaja), 30_balai_jalan.js (EMAS, GLD).
   Tokoh di sini tidak punya setFace (wajah tetap dari person). */

/* biksu berkepala plontos dengan jubah dan selempang. o.cina=true: jubah cokelat berlengan lebar + buntalan di punggung (biksu Cina). o.face: 'smile'/'closed' */
function biksu(jubah,o){o=o||{};return person({shirt:jubah,pants:jubah,feet:0x6a4a2a,arms:o.cina?jubah:SK,face:o.face||'smile',extra:(R,tor,hd)=>{
 const s=B(tor,0.34,1.3,0.58,o.selempang||0xb8561a,0.1,0.5,0,0.06);s.rotation.z=0.62;
 if(o.cina){B(tor,0.8,0.9,0.45,0xc9a058,0,0.6,-0.5,0.1);B(tor,0.9,0.12,0.5,0x6f4520,0,1.05,-0.5,0.04);
  B(R.armL,0.58,0.32,0.6,jubah,0,-0.62,0,0.08);B(R.armR,0.58,0.32,0.6,jubah,0,-0.62,0,0.08)}}})}

/* prajurit berhelm, perisai di lengan kiri, tombak di tangan kanan */
function prajuritS(baju,helm,perisai){return person({shirt:baju,pants:0x4a3020,belt:0xa04a2a,arms:SK,extra:(R,tor,hd)=>{
 B(hd,0.8,0.28,0.74,helm,0,0.74,0,0.08,{metalness:0.3,roughness:0.4});B(hd,0.28,0.32,0.28,helm,0,0.96,0,0.08,{metalness:0.3,roughness:0.4});
 const sh=grp(R.armL,-0.06,-0.5,0.32);B(sh,0.9,1.1,0.14,perisai||0xb08a58,0,0,0,0.06);B(sh,0.3,0.3,0.18,EMAS,0,0,0.05,0.06,GLD);
 const sp=R.tombak=grp(R.armR,0,-0.78,0.18);B(sp,0.09,3.6,0.09,0x6f4520,0,0.9,0,0.02);B(sp,0.18,0.45,0.1,0xcfcfcf,0,2.9,0,0.03,{metalness:0.5,roughness:0.3})}})}

/* Orang Laut: rambut hitam, ikat kepala merah */
function orangLaut(baju){return person({shirt:baju||0x2f8f8f,pants:0x1f3f5a,arms:SK,extra:(R,tor,hd)=>{
 B(hd,0.74,0.3,0.68,0x1a1410,0,0.66,-0.04,0.1);B(hd,0.78,0.14,0.72,0xd8342a,0,0.6,0,0.05);B(hd,0.16,0.5,0.1,0xd8342a,0.25,0.4,-0.36,0.03)}})}

/* pedagang asing bersorban dan berjanggut */
function pedagang(baju,sorban){return person({shirt:baju,pants:0xe8e0cc,arms:baju,belt:0x8a5a2a,extra:(R,tor,hd)=>{
 B(hd,0.82,0.36,0.76,sorban||0xf4f2e8,0,0.74,0,0.16);B(hd,0.6,0.26,0.56,sorban||0xf4f2e8,0,0.98,0,0.12);B(hd,0.5,0.34,0.14,0x2a1a10,0,0.04,0.36,0.06)}})}

/* raja Sriwijaya: 'dapunta' (Dapunta Hyang, merah), 'bala' (Balaputradewa, biru), 'sangrama' (raja yang ditawan, ungu) */
function rajaSriwijaya(jenis){const C={dapunta:{shirt:0x8a1f2a,pants:0x5a1420,cape:0xd8342a},bala:{shirt:0x1f5aa8,pants:0x173f7a,cape:0x2a7ad8},sangrama:{shirt:0x5a2a7a,pants:0x3a1a5a,cape:0x8a3ac8}}[jenis];
 return tokohRaja(C)}
