/* Episode 4 (Sriwijaya): kapal dagang besar, dermaga, gudang, peti hasil bumi, pulau tiga negara, asrama Nalanda, balok tanda tanya, lentera.
   Butuh 00_inti.js, 22_saluran_gomati.js (bendera), 30_balai_jalan.js (EMAS, GLD). */

/* kapal dagang besar bertiang dua, layar anyaman berbilah. Haluan di +x lokal.
   o: layar, batang (bilah layar), lambung, bendera. Hasil: g (posisi/arah), h (badan, untuk oleng), sails[], deck (tinggi geladak), rock(t,ph) */
function kapalBesar(par,x,z,o){o=o||{};const R={};const g=R.g=grp(par,x,0,z);const h=R.h=grp(g);const W=o.lambung||0x7a4a24,W2=0x5e3618,D=0xb08a58;
 B(h,9.4,1.2,3.0,W,0,0.75,0,0.35);B(h,8.0,0.7,2.6,W2,0,0.3,0,0.3);
 B(h,1.8,1.6,2.8,W2,4.9,1.25,0,0.35);B(h,1.8,1.9,2.8,W2,-4.8,1.4,0,0.35);
 B(h,9.0,0.2,2.6,D,0,1.42,0,0.06);
 B(h,9,0.35,0.16,W2,0,1.7,1.35,0.05);B(h,9,0.35,0.16,W2,0,1.7,-1.35,0.05);
 B(h,2.2,1.4,2.2,0x9a5a2a,-3.6,2.25,0,0.12);B(h,2.6,0.3,2.6,o.atap||0xc9a058,-3.6,3.05,0,0.1);
 [[0.0,0.55],[1.7,-0.55],[2.6,0.55]].forEach((p,i)=>B(h,0.9,0.8,0.9,[0xc9a45a,0xa04a2a,0x5cbf52][i],p[0],1.95,p[1],0.08));
 const L=o.layar||0xd8b27a,Bt=o.batang||0x6f4520;R.sails=[];
 [[0.9,6.4,3.4,3.8],[3.7,4.6,2.6,2.8]].forEach(([mx,ht,sw,sh])=>{cyl(h,0.13,0.15,ht,6,W2,mx,1.5+ht/2,0);
  const s=grp(h,mx+0.16,1.5+ht*0.56,0);B(s,0.1,sh,sw,L,0,0,0,0.04);for(let k=0;k<5;k++)B(s,0.14,0.09,sw+0.2,Bt,0.04,-sh/2+k*sh/4,0,0.03);R.sails.push(s)});
 if(o.bendera)R.flag=B(h,0.06,0.7,1.2,o.bendera,0.9,8.3,0.6,0.03);
 const kd=B(h,0.2,2.2,0.5,W2,-5.7,0.9,0.9,0.05);kd.rotation.z=0.3;
 R.deck=1.52;
 R.rock=function(t,ph){ph=ph||0;h.position.y=Math.sin(t*1.7+ph)*0.08;h.rotation.x=Math.sin(t*1.3+ph)*0.03;h.rotation.z=Math.sin(t*1.1+ph*1.7)*0.015;R.sails.forEach((s,i)=>s.rotation.y=Math.sin(t*1.2+i+ph)*0.08)};
 return R}

/* dermaga papan bertiang dari (x,z) ke arah -z sepanjang len. Hasil: g, top (tinggi lantai) */
function dermaga(par,x,z,len,wid){const R={};wid=wid||4;const g=R.g=grp(par,x,0,z);const W=0x9a6a3a,W2=0x6f4520;
 B(g,wid,0.25,len,W,0,1.0,-len/2,0.05);
 for(let i=1;i<len/1.0;i++)B(g,wid+0.02,0.03,0.07,0x6f4a2a,0,1.125,-i*1.0,0.01);
 for(let i=0;i<=len/3;i++)for(const s of[-1,1])B(g,0.32,1.6,0.32,W2,s*(wid/2-0.2),0.4,-i*3-0.3,0.05);
 for(let i=0;i<=len/6;i++)for(const s of[-1,1])cyl(g,0.18,0.2,0.7,8,W2,s*(wid/2-0.15),1.45,-i*6-1.5);
 R.top=1.125;return R}

/* gudang beratap pelana, sisi terbuka di +z lokal */
function gudang(par,x,z,ry){const g=grp(par,x,0,z);g.rotation.y=ry||0;const W=0x9a6a3a,W2=0x6f4520,Rf=0xc9a058;
 B(g,6,0.3,5,W2,0,0.15,0,0.05);B(g,6,3,0.3,W,0,1.8,-2.35,0.05);B(g,0.3,3,4.6,W,-2.85,1.8,0,0.05);B(g,0.3,3,4.6,W,2.85,1.8,0,0.05);
 for(const s of[-1,1])B(g,0.3,3,0.3,W2,s*2.85,1.8,2.35,0.05);
 const r1=B(g,6.8,0.25,3.3,Rf,0,3.9,-1.2,0.08);r1.rotation.x=-0.6;const r2=B(g,6.8,0.25,3.3,Rf,0,3.9,1.2,0.08);r2.rotation.x=0.6;B(g,6.8,0.3,0.4,0xb38a45,0,4.85,0,0.08);
 [[-1.6,-1.4],[-0.6,-1.5],[1.4,-1.3]].forEach((p,i)=>B(g,0.9,0.9,0.8,[0xc9a45a,0xd8c08a,0xa07a4a][i],p[0],0.75,p[1],0.3));
 cyl(g,0.35,0.28,0.9,10,0xa0522d,1.6,0.75,0.4);return g}

/* peti hasil bumi bertutup: isi 'kapur' (kapur barus), 'cendana' (kayu), 'pala'. R.buka(v) membuka tutup (0..1) */
function peti(par,x,z,isi){const R={};const g=R.g=grp(par,x,0,z);const W=0x8a5a2a,W2=0x6f4520;
 B(g,1.4,0.8,1.05,W,0,0.4,0,0.06);B(g,1.46,0.12,1.11,W2,0,0.74,0,0.03);B(g,1.46,0.12,1.11,W2,0,0.1,0,0.03);
 const s=R.isi=grp(g,0,0.78,0);const r=rng(isi.length*7+3);
 if(isi==='kapur'){for(let k=0;k<14;k++)B(s,0.22+r()*0.1,0.16+r()*0.16,0.22,0xf6f8ff,(r()-0.5)*0.95,0.04+r()*0.12,(r()-0.5)*0.7,0.05,{emissive:col(0x8899aa),roughness:0.15})}
 else if(isi==='cendana'){[[0,-0.28],[0,0],[0,0.28],[0.2,-0.14],[0.2,0.14]].forEach(([y,z0],k)=>{const c=cyl(s,0.13,0.13,1.2,8,k%2?0xb07a44:0xc08a50,0,0.06+y,z0);c.rotation.z=Math.PI/2})}
 else{const sg=new THREE.SphereGeometry(0.15,10,8);for(let k=0;k<12;k++){const m=new THREE.Mesh(sg,mat(0x8a5a2e));m.position.set((r()-0.5)*0.95,0.06+r()*0.14,(r()-0.5)*0.7);m.castShadow=true;s.add(m);
  if(k%3==0)B(s,0.14,0.08,0.12,0xd8342a,m.position.x+0.06,m.position.y+0.13,m.position.z,0.03)}}
 R.tutup=grp(g,0,0.8,-0.53);B(R.tutup,1.46,0.1,1.11,W,0,0.05,0.555,0.04);B(R.tutup,1.5,0.06,0.14,W2,0,0.1,0.555,0.02);
 R.buka=v=>{R.tutup.rotation.x=-3.0*clamp(v,0,1)};return R}

/* pohon kelapa kecil yang bisa ditempel ke grup mana pun */
function kelapa(par,x,z,ht,seed){const c=grp(par,x,0,z);const n=Math.round(ht/0.7);let px=0;
 for(let i=0;i<n;i++){B(c,0.42,0.72,0.42,i%2?0x8a6a44:0x7a5c3a,px,0.36+i*0.7,0,0.06);px+=0.06}
 const top=grp(c,px,n*0.7,0);top.rotation.y=seed||0;for(let k=0;k<7;k++){const l=grp(top,0,0,0);l.rotation.y=k/7*Math.PI*2;const f=B(l,0.6,0.16,2.6,k%2?0x3f9a3a:0x4fae45,0,-0.25,1.2,0.06);f.rotation.x=0.35}
 B(top,0.5,0.4,0.5,0x6b8a2a,0,-0.2,0,0.06);return c}

/* satu pulau yang terbelah tiga. nama[3] untuk bendera, warna[i]=[latar,garis] (css).
   R.set(v) 0 utuh .. 1 terpisah; R.flag(i,k) memunculkan bendera (0..1); R.ban = umbul-umbul kerajaan (sebelum terbelah); R.top = tinggi rumput */
function pulauTiga(par,x,z,nama,warna){const R={};const g=R.g=grp(par,x,0,z);
 const D=[[-3.8,0,6.4,10,[-1.8,0,4.6]],[3.4,-2.6,7.2,4.8,[1.6,0,-6.0]],[3.4,2.6,7.2,4.8,[3.0,0,1.6]]];
 R.pcs=D.map((d,i)=>{const p=grp(g,d[0],0,d[1]);B(p,d[2],0.7,d[3],0xe6d29a,0,0.2,0,0.25);B(p,d[2]-1.0,0.4,d[3]-1.0,0x5cbf52,0,0.6,0,0.15);
  kelapa(p,-d[2]/2+1.3,i?d[3]/2-1.3:-d[3]/2+1.3,3.6+i*0.4,i);kelapa(p,d[2]/2-1.3,-d[3]/2+1.3,3.0,i+2);
  const f=bendera(p,-0.6,0,nama[i],warna[i][0],warna[i][1]);f.g.position.y=0.8;f.g.scale.setScalar(0.0001);
  return {p,base:new THREE.Vector3(d[0],0,d[1]),off:new THREE.Vector3(d[4][0],0,d[4][2]),f}});
 R.ban=grp(g,0,0.8,0);cyl(R.ban,0.14,0.16,10,8,0x6f4520,0,5,0);B(R.ban,0.4,0.4,0.4,EMAS,0,10.2,0,0.1,GLD);
 B(R.ban,1.6,5.2,0.1,0xf2c23a,0.86,6.9,0,0.05,GLD);B(R.ban,0.3,5.2,0.12,0xd8342a,1.55,6.9,0,0.03);
 R.set=v=>{R.pcs.forEach(c=>c.p.position.copy(c.base).addScaledVector(c.off,v))};
 R.flag=(i,k)=>{R.pcs[i].f.g.scale.setScalar(Math.max(0.0001,k*1.0))};
 R.top=0.8;R.set(0);return R}

/* asrama bata merah bergaya biara Nalanda: bilik-bilik mengelilingi halaman, tangga di depan (+z), stupa kecil di tengah */
function asramaNalanda(par,x,z){const g=grp(par,x,0,z);const Bt=0xb5562f,Bt2=0x9a4526,Bt3=0xc96a3e,Dk=0x3a1a10;
 B(g,18,0.9,14,Bt2,0,0.45,0,0.1);
 B(g,17,4,1.4,Bt,0,2.9,-5.8,0.1);B(g,1.4,4,11,Bt,-7.8,2.9,-0.2,0.1);B(g,1.4,4,11,Bt,7.8,2.9,-0.2,0.1);
 B(g,17,2.0,1.4,Bt3,0,5.9,-5.8,0.1);
 B(g,17.8,0.4,2.0,Bt2,0,4.95,-5.8,0.06);B(g,2.0,0.4,11.4,Bt2,-7.8,4.95,-0.2,0.06);B(g,2.0,0.4,11.4,Bt2,7.8,4.95,-0.2,0.06);B(g,17.8,0.4,2.0,Bt2,0,7.0,-5.8,0.06);
 for(let i=0;i<6;i++){B(g,1.1,2.0,0.1,Dk,-6+i*2.4,1.9,-5.06,0.03);B(g,0.9,1.0,0.1,Dk,-6+i*2.4,5.9,-5.06,0.03)}
 for(const s of[-1,1])for(let i=0;i<4;i++)B(g,0.1,2.0,1.1,Dk,s*7.06,1.9,-3.5+i*2.4,0.03);
 for(let i=0;i<3;i++)B(g,5,0.3,0.8,Bt3,0,0.15+i*0.3,7.6-i*0.6,0.04);
 const s=grp(g,0,0.9,-1.2);B(s,2.6,0.6,2.6,Bt3,0,0.3,0,0.08);const d=new THREE.Mesh(new THREE.SphereGeometry(1.1,16,10,0,Math.PI*2,0,Math.PI/2),mat(0xe8dcc0));d.position.y=0.6;d.castShadow=true;s.add(d);
 B(s,0.5,0.5,0.5,0xe8dcc0,0,1.9,0,0.08);cyl(s,0.08,0.18,1.0,8,EMAS,0,2.6,0,GLD);
 return g}

/* balok tanda tanya kuning (menghadap +z) */
function balokTanya(par,warna){const g=grp(par);const c=warna||0xffd23f,o={emissive:col(0x806010)};
 B(g,0.55,0.55,0.55,c,0,0,0,0.16,o);B(g,0.5,0.9,0.5,c,0,0.95,0,0.12,o);B(g,0.5,0.5,0.5,c,0.42,1.55,0,0.12,o);B(g,0.5,1.0,0.5,c,0.72,2.25,0,0.12,o);
 B(g,1.3,0.5,0.5,c,0.12,2.95,0,0.14,o);B(g,0.5,0.6,0.5,c,-0.5,2.55,0,0.12,o);return g}

/* lentera tiang: R.lamp (balok bercahaya, atur emissiveIntensity) */
function lentera(par,x,y,z){const R={};const g=R.g=grp(par,x,y,z);cyl(g,0.07,0.08,1.6,6,0x5e3618,0,0.8,0);
 R.lamp=B(g,0.42,0.5,0.42,0xffd27a,0,1.75,0,0.08,{emissive:col(0xffa030),emissiveIntensity:0});B(g,0.56,0.12,0.56,0x5e3618,0,2.06,0,0.03);return R}
