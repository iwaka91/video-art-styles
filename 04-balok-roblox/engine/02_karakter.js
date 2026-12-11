
/* Si Bulat balok: karakter contoh generik (MIT), memenuhi kontrak slot 3D di _umum/KARAKTER.md.
   Ganti isi fungsi siBulat() untuk karakter Anda sendiri; pertahankan bagian hasilnya.
   Hasil R: g (seluruh tokoh, alas di y=0, tinggi ±2,9), body (badan, untuk napas/goyang),
   head (kepala, untuk menoleh/miring), wL/wR (lengan kiri/kanan, berporos di bahu; rotation.z mengangkat),
   jaw (mulut, untuk bicara), perbarui({jaw, blink}) mengatur bukaan mulut 0..1 dan kedip 0..1. */
function siBulat(){
 const R={};const g=R.g=new THREE.Group();const TS=0x2bb3a3,TS2=0x21998b,KR=0xfff1d6,JG=0xf59e3b;
 B(g,0.5,0.18,0.6,JG,-0.36,0.09,0.06,0.07);B(g,0.5,0.18,0.6,JG,0.36,0.09,0.06,0.07);
 const body=R.body=grp(g,0,0,0);
 B(body,1.5,1.15,1.15,TS,0,0.78,0,0.24);
 const perut=canvasTex(256,256,(c)=>{c.fillStyle='#fff1d6';c.beginPath();c.ellipse(128,128,104,112,0,0,7);c.fill()});
 decal(body,perut,0.95,0.95,0,0.72,0.58);
 const lengan=(x)=>{const p=grp(body,x,1.18,0);B(p,0.3,0.78,0.38,TS2,0,-0.36,0,0.12);B(p,0.34,0.26,0.4,TS,0,-0.78,0,0.12);return p};
 R.wL=lengan(-0.9);R.wR=lengan(0.9);
 const hd=R.head=grp(body,0,1.36,0);
 B(hd,1.5,1.05,1.15,TS,0,0.5,0,0.3);
 // daun di puncak kepala
 const dn=grp(hd,0.05,1.05,0);dn.rotation.z=-0.5;B(dn,0.14,0.5,0.14,0x4e8f2c,0,0.18,0,0.05);B(dn,0.46,0.22,0.12,0x7cc24a,0.22,0.42,0,0.08);
 // wajah: mata dan pipi (dua tekstur untuk kedip)
 const wajah=(tutup)=>canvasTex(256,256,(c)=>{
  c.fillStyle='#1d1f2b';c.strokeStyle='#1d1f2b';c.lineCap='round';
  [80,176].forEach(x=>{if(tutup){c.lineWidth=12;c.beginPath();c.arc(x,104,22,Math.PI*1.15,Math.PI*1.85);c.stroke()}
   else{c.beginPath();c.ellipse(x,100,22,28,0,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(x+8,90,8,0,7);c.fill();c.fillStyle='#1d1f2b'}});
  c.fillStyle='rgba(255,143,163,.9)';c.beginPath();c.ellipse(40,160,22,13,0,0,7);c.ellipse(216,160,22,13,0,0,7);c.fill()});
 const W0=wajah(false),W1=wajah(true);
 const muka=decal(hd,W0,1.3,1.0,0,0.52,0.585);
 // mulut: senyum (stiker) + rongga merah yang membesar saat bicara
 const senyum=canvasTex(128,64,(c)=>{c.strokeStyle='#1d1f2b';c.lineWidth=10;c.lineCap='round';c.beginPath();c.arc(64,8,40,Math.PI*0.2,Math.PI*0.8);c.stroke()});
 const sm=decal(hd,senyum,0.4,0.2,0,0.22,0.59);
 const jaw=R.jaw=grp(hd,0,0.26,0.58);
 B(jaw,0.36,0.24,0.06,0x7a2333,0,-0.12,0,0.05);B(jaw,0.2,0.08,0.07,0xff6b81,0,-0.2,0.01,0.03);
 R.perbarui=({jaw:m=0,blink=0}={})=>{
  const b=Math.max(0,Math.min(1,m));jaw.visible=b>0.04;sm.visible=!jaw.visible;jaw.scale.set(0.8+0.3*b,0.25+0.9*b,1);
  muka.material.map=blink>0.5?W1:W0;};
 R.perbarui({});
 return R}
