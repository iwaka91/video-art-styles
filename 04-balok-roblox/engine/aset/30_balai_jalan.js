/* Episode 3 (Kalingga): balai kerajaan, jalan batu, lapak pasar, pelataran yang terbelah, candi kecil.
   Butuh 00_inti.js dan 20_dunia_hutan.js (world); pelataranBelah memakai bendera() dari 22_saluran_gomati.js. */
const BATU=0xb8ae9a,BATU2=0x9d937f,EMAS=0xf2c23a,GLD={metalness:0.15,roughness:0.35};

/* ukiran hias dinding (pola lingkaran-belah ketupat, bukan huruf) */
function ukirTex(bg,fg){return canvasTex(512,256,(c,w,h)=>{c.fillStyle=bg;c.fillRect(0,0,w,h);c.strokeStyle=fg;c.fillStyle=fg;c.lineWidth=6;
 c.strokeRect(12,12,w-24,h-24);for(let i=0;i<6;i++)for(let j=0;j<3;j++){const x=52+i*82,y=58+j*70;c.beginPath();c.ellipse(x,y,22,14,0,0,7);c.stroke();c.beginPath();c.ellipse(x,y,14,22,0,0,7);c.stroke();c.beginPath();c.arc(x,y,5,0,7);c.fill()}})}

/* balai kerajaan menghadap +z; R.seatTop = tinggi dudukan singgasana, R.throneZ = z lokal singgasana */
function balaiKerajaan(par,x,z){const R={};const g=R.g=grp(par,x,0,z);
 const Rd=0xa3262a,Rf=0x5e3424,Rf2=0x7d4632;
 B(g,17.6,0.25,13.6,BATU2,0,0.12,0,0.06);B(g,17,1.2,13,BATU,0,0.6,0,0.12);
 for(let k=1;k<=3;k++)B(g,5.2,0.3*k,0.7,BATU,0,0.15*k,6.5+(4-k)*0.7-0.35,0.04);
 B(g,3.2,0.06,8.6,Rd,0,1.23,1.6,0.02);
 for(const px of[-7,-2.6,2.6,7])for(const pz of[-4.9,4.9]){if(pz>0&&Math.abs(px)<3)continue;
  B(g,0.62,7,0.62,Rd,px,4.7,pz,0.08);B(g,0.9,0.35,0.9,EMAS,px,1.38,pz,0.06,GLD);B(g,0.9,0.35,0.9,EMAS,px,8.0,pz,0.06,GLD)}
 B(g,18,0.6,14,Rf,0,8.5,0,0.12);B(g,18.2,0.18,14.2,EMAS,0,8.14,0,0.05,GLD);
 B(g,14,1.4,10.5,Rf2,0,9.5,0,0.15);B(g,10,1.3,7.5,Rf,0,10.8,0,0.15);B(g,6,1.2,4.5,Rf2,0,12.0,0,0.14);B(g,2.6,1.0,2,Rf,0,13.0,0,0.12);
 B(g,0.6,1.2,0.6,EMAS,0,14.0,0,0.1,GLD);
 B(g,15,6.8,0.4,0x7a2a22,0,4.6,-5.7,0.08);decal(g,ukirTex('#7a2a22','#e8b847'),14,6.3,0,4.6,-5.48);
 // singgasana emas
 B(g,3,1.0,2.2,EMAS,0,1.7,-3.4,0.12,GLD);B(g,2.6,0.25,1.9,Rd,0,2.33,-3.35,0.06);
 B(g,3,3.4,0.45,EMAS,0,3.9,-4.45,0.12,GLD);B(g,1.8,1.0,0.47,EMAS,0,6.0,-4.45,0.2,GLD);B(g,2.2,2.5,0.1,Rd,0,3.85,-4.2,0.03);
 for(const s of[-1,1])B(g,0.45,1.0,2.0,EMAS,s*1.45,2.6,-3.4,0.1,GLD);
 for(const s of[-1,1]){cyl(g,0.07,0.07,5,6,0x8a6a2a,s*3.3,3.7,-3.9);cyl(g,0.05,1.5,0.7,8,EMAS,s*3.3,6.3,-3.9,GLD);B(g,0.3,0.3,0.3,EMAS,s*3.3,6.75,-3.9,0.08,GLD);cyl(g,1.5,1.52,0.25,8,0xb3202a,s*3.3,5.85,-3.9)}
 // umbul-umbul di kanan-kiri tangga
 R.ban=[];for(const s of[-1,1]){cyl(g,0.09,0.11,8,6,0x6f4520,s*3.6,4,9.2);const b=grp(g,s*3.6,7.6,9.2);B(b,0.95,0.6,0.08,0xd83a3a,0.5,0,0,0.03);B(b,0.95,3.0,0.08,0xf2c23a,0.5,-1.8,0,0.03);R.ban.push(b)}
 R.seatTop=2.455;R.throneZ=-3.3;return R}

/* jalan batu sepanjang sumbu z */
function jalanBatu(par,x,z,len,wid){const g=grp(par,x,0,z);
 const tx=canvasTex(256,256,(c,w,h)=>{c.fillStyle='#8f8470';c.fillRect(0,0,w,h);const r=rng(21);
  for(let j=0;j<4;j++)for(let i=-1;i<4;i++){const ox=(j%2)*43;const v=r();c.fillStyle=`hsl(${32+v*10},${16+v*10}%,${60+v*12}%)`;c.fillRect(i*86+ox+4,j*64+4,78,56)}});
 tx.wrapS=tx.wrapT=THREE.RepeatWrapping;tx.repeat.set(wid/2.4,len/1.8);
 const m=new THREE.Mesh(new THREE.PlaneGeometry(wid,len),new THREE.MeshStandardMaterial({map:tx,roughness:0.85}));m.rotation.x=-Math.PI/2;m.position.y=0.04;m.receiveShadow=true;g.add(m);
 for(const s of[-1,1])B(g,0.35,0.22,len,0x8a7f6a,s*(wid/2+0.17),0.11,0,0.06);return g}

/* lapak pasar beratap; isi = daftar warna dagangan */
function lapak(par,x,z,ry,isi){const g=grp(par,x,0,z);g.rotation.y=ry||0;const W=0x8a5a30;
 for(const sx of[-1,1])for(const sz of[-1,1]){B(g,0.16,0.9,0.16,W,sx*1.15,0.45,sz*0.6,0.03);B(g,0.14,2.6,0.14,W,sx*1.35,1.3,sz*0.8,0.03)}
 B(g,2.6,0.16,1.4,0xa26b3c,0,0.95,0,0.04);const rf=B(g,3.1,0.18,2.1,0xc9a058,0,2.7,0,0.06);rf.rotation.x=0.12;
 (isi||[0xe8a33a,0x5cbf52,0xd8463a]).forEach((c,i)=>{const bx=-0.8+i*0.8;cyl(g,0.32,0.26,0.28,8,0xb08a58,bx,1.17,0.1);for(let k=0;k<3;k++)B(g,0.2,0.2,0.2,c,bx+(k-1)*0.14,1.38,0.1+(k%2)*0.08,0.08)});return g}

/* pelataran batu dengan gerbang, bisa terbelah: R.set(v) v=0 utuh, v=1 terbelah */
function pelataranBelah(par,x,z){const R={};const g=R.g=grp(par,x,0,z);
 const half=s=>{const h=grp(g,0,0,0);B(h,7,0.8,14,BATU,s*3.5,0.4,0,0.06);B(h,7.2,0.14,14.2,BATU2,s*3.5,0.07,0,0.03);
  // separuh gerbang (menara berundak)
  B(h,2.4,2.2,3,BATU2,s*1.2,1.9,-3,0.08);B(h,2.0,2.0,2.6,BATU,s*1.05,4.0,-3,0.08);B(h,1.6,1.6,2.2,BATU2,s*0.85,5.8,-3,0.08);B(h,1.1,1.2,1.6,BATU,s*0.6,7.2,-3,0.08);B(h,0.5,0.8,0.5,EMAS,s*0.45,8.2,-3,0.06,GLD);
  const f=bendera(h,s*3.4,2.5,'KALINGGA','#c8322a','#f2c23a');f.g.position.y=0.8;if(s<0){f.cl.rotation.y=Math.PI}return {h,f}};
 R.L=half(-1);R.R=half(1);
 R.gap=B(g,0.3,0.4,14,0x3a2a1e,0,0.2,0,0.03);R.gap.visible=false;
 R.set=function(v){const k=ease(v);R.L.h.position.set(-1.7*k,-0.22*k,0);R.L.h.rotation.z=0.05*k;R.R.h.position.set(1.7*k,-0.3*k,0);R.R.h.rotation.z=-0.06*k;
  R.gap.visible=k>0.02;R.gap.scale.x=Math.max(0.01,k*10)};
 R.set(0);return R}

/* candi kecil batu (untuk Mataram Kuno); R.g.scale.y diatur untuk efek muncul */
function candiKecil(par,x,z,s){const R={};const g=R.g=grp(par,x,0,z);const c=grp(g);c.scale.setScalar(s||1);
 const S1=0x8f877a,S2=0xa59c8c;
 B(c,9,1.0,9,S1,0,0.5,0,0.1);B(c,7.6,1.0,7.6,S2,0,1.5,0,0.1);for(let k=1;k<=3;k++)B(c,2.2,0.33*k,0.6,S2,0,0.165*k,4.5+(3-k)*0.6+0.3,0.04);
 B(c,5.4,3.6,5.4,S1,0,3.8,0,0.12);B(c,1.6,2.4,0.3,0x3a332c,0,3.2,2.62,0.04);B(c,2.2,0.5,0.4,S2,0,4.65,2.6,0.06);
 B(c,6.2,0.6,6.2,S2,0,5.9,0,0.1);B(c,4.6,1.4,4.6,S1,0,6.9,0,0.12);B(c,3.4,1.2,3.4,S2,0,8.2,0,0.12);B(c,2.2,1.1,2.2,S1,0,9.35,0,0.12);B(c,0.9,1.4,0.9,S2,0,10.6,0,0.1);
 for(const sx of[-1,1])for(const sz of[-1,1])B(c,0.8,0.9,0.8,S2,sx*2.5,6.65,sz*2.5,0.12);return R}
