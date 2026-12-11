/* Episode 3 (Kalingga): wajah tambahan dan tokoh Ratu Shima, putra mahkota, menteri, raja seberang, rakyat.
   Butuh 00_inti.js dan 01_orang.js. Setiap tokoh punya R.setFace(jenis) untuk mengganti ekspresi. */
/* wajah: ratu (lembut, bulu mata, bibir merah), murka (alis turun), mohon (alis naik), senyum2 (pria) */
function wajahK(kind){return canvasTex(256,256,(g)=>{g.lineCap='round';g.strokeStyle='#1b1b1b';g.fillStyle='#1b1b1b';
 const fem=kind==='ratu'||kind==='ratuM'||kind==='ibu';
 const eye=(x)=>{g.fillStyle='#1b1b1b';g.beginPath();g.ellipse(x,106,14,22,0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x+5,97,6,0,7);g.fill();
  if(fem){g.lineWidth=6;g.beginPath();g.moveTo(x-14,92);g.lineTo(x-24,82);g.moveTo(x-6,86);g.lineTo(x-12,74);g.stroke()}};
 eye(88);eye(168);g.lineWidth=9;g.beginPath();
 if(kind==='murka'||kind==='ratuM'){g.moveTo(60,66);g.lineTo(108,82);g.moveTo(196,66);g.lineTo(148,82)}
 else if(kind==='mohon'){g.moveTo(64,74);g.lineTo(106,62);g.moveTo(192,74);g.lineTo(150,62)}
 else{g.moveTo(66,70);g.quadraticCurveTo(88,60,108,68);g.moveTo(190,70);g.quadraticCurveTo(168,60,148,68)}
 g.stroke();
 if(kind==='murka'||kind==='ratuM'){g.lineWidth=10;g.beginPath();g.arc(128,186,30,Math.PI*1.15,Math.PI*1.85);g.stroke()}
 else if(kind==='mohon'){g.fillStyle='#1b1b1b';g.beginPath();g.ellipse(128,170,14,10,0,0,7);g.fill()}
 else{g.lineWidth=10;g.beginPath();g.arc(128,146,40,Math.PI*0.2,Math.PI*0.8);g.stroke()}
 if(fem){g.fillStyle='#d8344a';g.beginPath();if(kind==='ratuM')g.ellipse(128,180,16,7,0,0,7);else g.ellipse(128,184,18,8,0,0,7);g.fill()}
 g.fillStyle='rgba(255,120,120,.38)';g.beginPath();g.ellipse(60,152,18,10,0,0,7);g.ellipse(196,152,18,10,0,0,7);g.fill()})}
const WJ={};['ratu','ratuM','murka','mohon','senyum','ibu'].forEach(k=>WJ[k]=wajahK(k));
/* pasang beberapa wajah pada kepala; wajah bawaan person disembunyikan */
function pasangWajah(R,kinds){R.faces={};kinds.forEach((k,i)=>{const d=decal(R.head,WJ[k],0.6,0.6,0,0.33,0.338+i*0.001);d.visible=i===0;R.faces[k]=d});
 R.head.children.forEach(m=>{if(m.material&&m.material.map&&Object.values(FACE).includes(m.material.map))m.visible=false});
 R.setFace=k=>{Object.keys(R.faces).forEach(n=>R.faces[n].visible=n===k)}}

/* Ratu Shima: kemben hijau, kain panjang merah keunguan, selendang, mahkota tinggi, rambut panjang */
function ratuShima(){const R=person({shirt:0x1f7a5a,pants:0x8a1f4a,feet:0xf0b832,arms:SK,belt:EMAS,extra:(R,tor,hd)=>{const G=GLD;
  B(tor,1.04,0.34,0.56,EMAS,0,0.94,0,0.06,G);B(tor,0.62,0.22,0.1,EMAS,0,0.7,0.27,0.05,G);B(tor,0.16,0.16,0.08,0xd83a3a,0,0.7,0.33,0.04);
  const sl=B(tor,0.26,1.3,0.58,0xf2c23a,0.12,0.5,0.0,0.05,{roughness:0.6});sl.rotation.z=0.62;
  R.skirt=B(R.hip,1.12,1.02,0.66,0x8a1f4a,0,-0.47,0,0.1);B(R.hip,1.14,0.12,0.68,EMAS,0,-0.92,0,0.04,G);
  B(R.armL,0.5,0.14,0.52,EMAS,0,-0.1,0,0.04,G);B(R.armR,0.5,0.14,0.52,EMAS,0,-0.1,0,0.04,G);B(R.armL,0.48,0.1,0.5,EMAS,0,-0.62,0,0.03,G);B(R.armR,0.48,0.1,0.5,EMAS,0,-0.62,0,0.03,G);
  B(hd,0.78,0.34,0.7,0x1a1410,0,0.62,-0.04,0.12);B(hd,0.76,1.25,0.22,0x1a1410,0,-0.02,-0.36,0.1);B(hd,0.46,0.4,0.4,0x1a1410,0,0.86,-0.28,0.16);
  B(hd,0.8,0.18,0.74,EMAS,0,0.78,0,0.05,G);for(const s of[-1,0,1])B(hd,0.18,0.42-Math.abs(s)*0.14,0.1,EMAS,s*0.24,1.02-Math.abs(s)*0.07,0.32,0.04,G);B(hd,0.13,0.13,0.06,0xd83a3a,0,0.98,0.38,0.03);
  B(hd,0.07,0.22,0.07,EMAS,-0.39,0.16,0.04,0.03,G);B(hd,0.07,0.22,0.07,EMAS,0.39,0.16,0.04,0.03,G);
  R.cape=B(tor,1.3,2.2,0.1,0x14583f,0,-0.05,-0.34,0.04)}});
 pasangWajah(R,['ratu','ratuM']);return R}

/* putra mahkota: baju biru, mahkota kecil */
function putraMahkota(){const R=person({shirt:0x2f6fbf,pants:0x1f3f7a,feet:0xf0b832,arms:SK,belt:EMAS,extra:(R,tor,hd)=>{const G=GLD;
  B(tor,1.04,0.26,0.56,EMAS,0,0.94,0,0.05,G);B(R.armL,0.5,0.12,0.52,EMAS,0,-0.1,0,0.04,G);B(R.armR,0.5,0.12,0.52,EMAS,0,-0.1,0,0.04,G);
  B(hd,0.76,0.3,0.68,0x1a1410,0,0.62,-0.05,0.1);B(hd,0.8,0.16,0.72,EMAS,0,0.74,0,0.05,G);B(hd,0.22,0.3,0.1,EMAS,0,0.92,0.32,0.04,G);B(hd,0.12,0.12,0.06,0x3aa0e8,0,0.9,0.38,0.03);
  B(tor,1.1,1.5,0.1,0x1f4f9a,0,0.25,-0.33,0.04)}});
 pasangWajah(R,['senyum','mohon']);return R}

/* menteri: jubah panjang, tutup kepala, janggut (opsional) */
function menteri(baju,topi,janggut){const R=person({shirt:baju,pants:baju,feet:0x3a2a1e,arms:baju,belt:0xf2c23a,extra:(R,tor,hd)=>{
  B(R.hip,1.1,1.0,0.64,baju,0,-0.47,0,0.1);B(tor,0.3,1.0,0.58,0xf2e2b0,0,0.5,0.02,0.04);
  B(hd,0.8,0.32,0.74,topi,0,0.66,-0.02,0.1);B(hd,0.5,0.24,0.5,topi,0,0.88,-0.04,0.1);
  if(janggut)B(hd,0.5,0.32,0.14,janggut,0,0.04,0.36,0.06)}});
 pasangWajah(R,['senyum','mohon']);return R}

/* raja dari seberang lautan: ikat kepala putih bersulam emas, jubah hijau toska, janggut */
function rajaSeberang(){const R=person({shirt:0x167a7a,pants:0x0f4f5a,feet:0xf0b832,arms:0x167a7a,belt:EMAS,extra:(R,tor,hd)=>{const G=GLD;
  B(R.hip,1.1,1.0,0.64,0x0f5f66,0,-0.47,0,0.1);B(tor,0.62,0.22,0.1,EMAS,0,0.8,0.27,0.05,G);
  B(hd,0.86,0.42,0.8,0xf4f0e6,0,0.72,0,0.18);B(hd,0.62,0.3,0.6,0xf4f0e6,0,0.98,0,0.16);B(hd,0.88,0.1,0.82,EMAS,0,0.56,0,0.03,G);B(hd,0.16,0.16,0.06,0x2aa060,0,0.76,0.41,0.03);
  B(hd,0.6,0.38,0.14,0x2a1a12,0,0.02,0.36,0.08);B(tor,1.3,2.0,0.1,0x0c3f48,0,0.05,-0.34,0.04)}});
 pasangWajah(R,['senyum','murka']);return R}

/* rakyat: 'petani' (caping) atau 'ibu' (bakul di kepala) */
function rakyat(jenis,baju,celana){const fem=jenis==='ibu';const R=person({shirt:baju,pants:celana,arms:fem?SK:baju,extra:(R,tor,hd)=>{
  if(fem){R.skirt=B(R.hip,1.08,1.0,0.64,celana,0,-0.47,0,0.1);B(hd,0.74,0.3,0.68,0x1a1410,0,0.6,-0.05,0.1);B(hd,0.4,0.34,0.34,0x1a1410,0,0.74,-0.3,0.14);
   R.bakul=grp(hd,0,1.0,0);cyl(R.bakul,0.55,0.4,0.42,10,0xc9a45a,0,0,0);for(let k=0;k<4;k++)B(R.bakul,0.24,0.24,0.24,[0xe8a33a,0xd8463a,0x5cbf52,0xf2d03a][k],(k%2-0.5)*0.32,0.26,(k>1?0.14:-0.14),0.09)}
  else{B(hd,0.74,0.24,0.68,0x1a1410,0,0.6,-0.05,0.08);cyl(hd,0.06,0.82,0.36,10,0xd7b36a,0,0.86,0);B(tor,1.04,0.14,0.56,0x7a4a2a,0,0.1,0,0.04)}}});
 pasangWajah(R,[fem?'ibu':'senyum','mohon']);return R}
