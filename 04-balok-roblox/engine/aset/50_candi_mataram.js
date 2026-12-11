/* Episode 5 (Mataram Kuno): Borobudur, Prambanan, lingga-yoni, bukit, candi mini (legenda), gunung berapi, ayam jago, peta Jawa, pelaminan, hati, mahkota.
   Butuh 00_inti.js, 20_dunia_hutan.js (world, sungai), 30_balai_jalan.js (EMAS, GLD), 32_emas_gulungan.js (cahaya).
   Bentuk candi bergaya balok (disederhanakan), bukan model arsitektur yang akurat. */

/* tekstur relief: panel berbingkai berisi tokoh sederhana (hiasan, bukan salinan relief asli) */
function reliefTex(seed,bg,np){np=np||4;return canvasTex(128*np,128,(c,w,h)=>{const r=rng(seed||5);c.fillStyle=bg||'#9d9585';c.fillRect(0,0,w,h);
 for(let p=0;p<np;p++){const x0=p*128+6;c.fillStyle='rgba(40,34,26,.28)';c.fillRect(x0,8,116,112);c.fillStyle=bg||'#9d9585';c.fillRect(x0+5,13,106,102);
  const n=2+Math.floor(r()*2);c.fillStyle='rgba(52,44,34,.62)';
  for(let k=0;k<n;k++){const cx=x0+26+k*(66/(n-0.5))+r()*6,b=110;c.beginPath();c.arc(cx,b-64,9,0,7);c.fill();c.fillRect(cx-8,b-54,16,30);c.fillRect(cx-9,b-24,7,24);c.fillRect(cx+2,b-24,7,24);
   c.save();c.translate(cx+6,b-50);c.rotate(-0.9+r()*1.4);c.fillRect(0,0,20,5);c.restore()}
  if(r()<0.5){c.beginPath();c.moveTo(x0+88,112);c.lineTo(x0+100,44);c.lineTo(x0+112,112);c.fill();c.beginPath();c.arc(x0+100,42,15,0,7);c.fill()}}})}

/* stupa kecil berbentuk lonceng balok */
function stupaKecil(par,x,y,z,s,hx){const g=grp(par,x,y,z);g.scale.setScalar(s||1);const c=hx||0x9d9585;
 B(g,1.3,0.3,1.3,0x8a8273,0,0.15,0,0.06);B(g,1.05,1.15,1.05,c,0,0.85,0,0.4);B(g,0.42,0.3,0.42,0x8a8273,0,1.55,0,0.08);B(g,0.2,0.55,0.2,c,0,1.95,0,0.06);return g}

/* Borobudur: lima teras persegi berelief, tiga teras bundar berstupa (32, 24, 16), stupa induk di puncak.
   Hasil: g, c (isi berskala), parts[] (urutan bangun), set(v) 0..1 (bagian muncul satu per satu), top (tinggi puncak, skala 1), relief[] (bidang relief depan) */
function borobudur(par,x,z,s){const R={};const g=R.g=grp(par,x,0,z);const c=R.c=grp(g);c.scale.setScalar(s||1);
 const S1=0x8a8273,S2=0x9d9585,S3=0x7a7366,DK=0x3a332c;R.parts=[];R.relief=[];
 const T=[[34,1.6],[29,1.9],[25,1.9],[21,1.9],[17,1.9]];let y=0;
 T.forEach(([w,h],i)=>{const t=grp(c,0,y,0);R.parts.push(t);B(t,w,h,w,i%2?S2:S1,0,h/2,0,0.14);
  if(i>0){const tex=reliefTex(11+i,'#a39b8b',Math.round(w/6));const rel=[];
   for(let k=0;k<4;k++){const a=k*Math.PI/2;const d=decal(t,tex,w-3.2,h*0.62,Math.sin(a)*(w/2+0.02),h*0.47,Math.cos(a)*(w/2+0.02),a);rel.push(d)}R.relief.push(rel)}
  // gapura tangga di empat sisi
  for(let k=0;k<4;k++){const a=k*Math.PI/2,ca=Math.cos(a),sa=Math.sin(a);const m=B(t,2.6,h+0.5,1.0,S3,sa*(w/2+0.25),(h+0.5)/2,ca*(w/2+0.25),0.1);m.rotation.y=a;
   const d=B(t,1.2,h*0.72,0.12,DK,sa*(w/2+0.78),h*0.38,ca*(w/2+0.78),0.03);d.rotation.y=a}
  // langkan dan relung di tepi teras
  if(i<T.length-1){const e=w/2-0.35;for(let k=0;k<4;k++){const a=k*Math.PI/2;const L=grp(t,0,h,0);L.rotation.y=a;B(L,w-0.4,0.55,0.32,S3,0,0.27,e,0.06);
    const n=Math.floor((w-4)/3.2);for(let j=0;j<n;j++){const xx=-(n-1)*1.6+j*3.2;if(Math.abs(xx)<2)continue;B(L,0.55,0.55,0.5,S2,xx,0.75,e,0.14);B(L,0.22,0.3,0.22,S2,xx,1.15,e,0.05)}}}
  y+=h});
 const Y0=y;R.parts.push(grp(c,0,0,0));
 // teras bundar
 [[7.4,32],[5.7,24],[4.0,16]].forEach(([r,n],i)=>{const t=grp(c,0,Y0+i*0.9,0);R.parts.push(t);cyl(t,r+1.25,r+1.45,0.9,28,i%2?S1:S2,0,0.45,0);
  for(let k=0;k<n;k++){const a=k/n*Math.PI*2;stupaKecil(t,Math.cos(a)*r,0.9,Math.sin(a)*r,0.82,0xa69e8e)}});
 const top=grp(c,0,Y0+2.7,0);R.parts.push(top);B(top,5.4,0.7,5.4,S1,0,0.35,0,0.12);B(top,4.6,3.4,4.6,S2,0,2.2,0,1.5);B(top,1.5,0.9,1.5,S1,0,4.3,0,0.12);B(top,0.5,2.4,0.5,S2,0,5.9,0,0.1);B(top,0.75,0.3,0.75,S1,0,5.3,0,0.06);
 R.top=Y0+2.7+7.2;R.Y0=Y0;
 R.set=function(v){const n=R.parts.length;R.parts.forEach((p,i)=>{const k=clamp(v*n-i,0,1);p.visible=k>0.001;p.scale.set(1,Math.max(0.001,easeOut(k)),1)})};
 return R}

/* candi Hindu menjulang (gaya Prambanan): kaki, tubuh berpintu, atap bertingkat dengan ratna di sudut, puncak runcing. Tinggi ±17,5 pada s=1 */
function candiHindu(par,x,z,s,hx){const g=grp(par,x,0,z);g.scale.setScalar(s||1);const S1=hx||0x8c8577,S2=0xa09889,S3=0x7a7366,DK=0x2e2822;
 B(g,10,1.4,10,S3,0,0.7,0,0.12);B(g,8.6,0.7,8.6,S2,0,1.75,0,0.1);
 for(let k=1;k<=4;k++)B(g,2.4,0.35*k,0.7,S2,0,0.175*k,5.0+(4-k)*0.7+0.35,0.04);
 B(g,2.6,1.0,1.2,S3,0,1.9,4.6,0.08);
 B(g,5.6,5.4,5.6,S1,0,4.8,0,0.12);
 for(let k=0;k<4;k++){const a=k*Math.PI/2;const m=B(g,3.0,4.6,1.0,S2,Math.sin(a)*3.0,4.6,Math.cos(a)*3.0,0.1);m.rotation.y=a}
 B(g,1.4,2.6,0.2,DK,0,3.6,3.52,0.04);B(g,2.2,0.7,0.4,S3,0,5.3,3.5,0.08);
 B(g,6.6,0.6,6.6,S2,0,7.8,0,0.1);
 let y=8.1;[[5.2,1.5],[4.4,1.35],[3.6,1.25],[2.8,1.15],[2.0,1.05],[1.3,0.95]].forEach(([w,h],i)=>{B(g,w,h,w,i%2?S2:S1,0,y+h/2,0,0.12);
  for(const sx of[-1,1])for(const sz of[-1,1])B(g,0.45,0.85,0.45,S2,sx*(w/2+0.05),y+h+0.32,sz*(w/2+0.05),0.12);
  for(let k=0;k<4;k++){const a=k*Math.PI/2;B(g,0.42,0.75,0.42,S3,Math.sin(a)*(w/2+0.05),y+h+0.3,Math.cos(a)*(w/2+0.05),0.12)}
  y+=h});
 B(g,0.9,1.3,0.9,S2,0,y+0.65,0,0.2);B(g,0.5,1.3,0.5,S1,0,y+1.9,0,0.12);B(g,0.24,0.9,0.24,S2,0,y+2.9,0,0.06);
 g.userData.h=(y+3.35)*(s||1);return g}

/* candi kecil sederhana (5 balok), untuk candi perwara dan seribu candi legenda */
function candiMini(par,x,z,s,hx){const g=grp(par,x,0,z);g.scale.setScalar(s||1);const S=hx||0x958d7e;
 B(g,3.0,0.7,3.0,0x7a7366,0,0.35,0,0.08);B(g,2.1,2.0,2.1,S,0,1.7,0,0.1);B(g,0.7,1.1,0.1,0x2e2822,0,1.3,1.07,0.03);B(g,2.4,0.4,2.4,0x7a7366,0,2.9,0,0.06);
 B(g,1.6,0.9,1.6,S,0,3.5,0,0.1);B(g,0.9,0.8,0.9,S,0,4.3,0,0.1);B(g,0.36,0.8,0.36,0x7a7366,0,5.1,0,0.06);return g}

/* kompleks Prambanan: halaman batu, tiga candi utama (Brahma, Siwa, Wisnu dari kiri), candi perwara di tepi.
   Hasil: g, utama[3] (urut kiri-tengah-kanan; tengah = Siwa), tinggi[3] */
function prambanan(par,x,z){const R={};const g=R.g=grp(par,x,0,z);
 B(g,40,0.3,30,0xb8ae9a,0,0.15,0,0.04);for(let k=0;k<4;k++){const a=k*Math.PI/2,L=k%2?30:40;const w=grp(g);w.rotation.y=a;B(w,L,0.9,0.6,0x8a8273,0,0.45,(k%2?40:30)/2,0.08)}
 R.utama=[[-12.5,0.9],[0,1.2],[12.5,0.9]].map(([dx,s])=>candiHindu(g,dx,-3,s));R.tinggi=R.utama.map(c=>c.userData.h);
 for(let i=0;i<7;i++){candiMini(g,-17+i*5.67,11.5,0.8);}for(let i=0;i<4;i++){candiMini(g,-18,-12+i*6.5,0.8);candiMini(g,18,-12+i*6.5,0.8)}
 return R}

/* lingga-yoni (lambang pemujaan Siwa). Tinggi ±3 pada s=1 */
function linggaYoni(par,x,y,z,s){const g=grp(par,x,y,z);g.scale.setScalar(s||1);
 B(g,2.2,0.9,2.2,0x8a8273,0,0.45,0,0.1);B(g,2.6,0.28,2.6,0x9d9585,0,1.02,0,0.08);B(g,0.7,0.36,0.6,0x9d9585,1.55,0.98,0,0.08);
 cyl(g,0.42,0.42,1.6,16,0x958d7e,0,1.95,0);B(g,0.84,0.6,0.84,0x958d7e,0,2.75,0,0.36);return g}

/* bukit berundak berumput dengan batu. Hasil: g, top (tinggi puncak) */
function bukit(par,x,z,r,h,seed){const g=grp(par,x,0,z);const q=rng(seed||7);const n=5;
 for(let i=0;i<n;i++){const w=r*2*(1-i/n*0.78),hh=h/n;B(g,w,hh+0.2,w*(0.9+q()*0.1),[0x4caf48,0x45a542,0x55b84c][i%3],(q()-0.5)*0.6,hh*i+hh/2,(q()-0.5)*0.6,Math.min(1.2,hh*0.45))}
 for(let i=0;i<14;i++){const a=q()*Math.PI*2,rr=r*(0.4+q()*0.55);const yy=h*(1-rr/r)*0.9;B(g,0.8+q()*0.8,0.6+q()*0.5,0.8+q()*0.7,0x8a8273,Math.cos(a)*rr,Math.max(0.3,yy),Math.sin(a)*rr,0.2)}
 return {g,top:h}}

/* gunung berapi berundak. update(t,e): e 0..1 kekuatan letusan (asap, lava, batu pijar). Hasil: g, top */
function gunungApi(par,x,z,s){const R={};const g=R.g=grp(par,x,0,z);g.scale.setScalar(s||1);
 const L=[[84,6,0x6a8a62],[68,6,0x6f8266],[54,6,0x76786a],[42,6,0x7a7268],[32,6,0x766c66],[23,6,0x6e6460],[15,5,0x625a58]];let y=0;const ys=[];
 L.forEach(([w,h,c],i)=>{ys.push(y);B(g,w,h,w*0.92,c,0,y+h/2,0,Math.min(2.2,h*0.4));y+=h});
 B(g,8,0.6,8,0x2a2522,0,y+0.05,0,0.2);R.top=y;
 const lm={color:col(0xff5a12),emissive:col(0xff3a00),emissiveIntensity:0,roughness:0.8};const LM=new THREE.MeshStandardMaterial(lm);
 R.lava=new THREE.Mesh(rb(7,0.5,7,0.2),LM);R.lava.position.y=y+0.1;g.add(R.lava);
 R.aliran=[];for(let j=L.length-1;j>0;j--){const zf=L[j][0]*0.46,zb=L[j-1][0]*0.46,k=L.length-1-j;
  const a=new THREE.Mesh(rb(2.6,L[j][1]+0.2,0.7,0.25),LM);a.position.set(0.6+k*0.25,ys[j]+L[j][1]/2,zf+0.2);g.add(a);a.visible=false;R.aliran.push({m:a,i:k*2});
  const f=new THREE.Mesh(rb(2.6,0.5,zb-zf+0.4,0.2),LM);f.position.set(0.6+k*0.25,ys[j]+0.1,(zf+zb)/2);g.add(f);f.visible=false;R.aliran.push({m:f,i:k*2+1})}
 R.light=new THREE.PointLight(col(0xff6a1a),0,120,1.5);R.light.position.set(0,y+6,6);g.add(R.light);
 const SM=[];for(let i=0;i<22;i++){const m=new THREE.Mesh(rb(3,3,3,0.9),new THREE.MeshStandardMaterial({color:col(i%3?0x6a6460:0x4a4440),transparent:true,opacity:0,roughness:1,depthWrite:false}));g.add(m);SM.push(m)}
 const RK=[];for(let i=0;i<10;i++){const m=new THREE.Mesh(rb(1,1,1,0.25),LM);g.add(m);RK.push(m)}
 R.update=function(t,e){LM.emissiveIntensity=2.2*e;R.lava.visible=e>0.01;R.light.intensity=6*e;
  R.aliran.forEach(a=>{a.m.visible=e>0.12+a.i*0.06});
  SM.forEach((m,i)=>{const p=((t*0.16+i/22)%1);m.position.set(Math.sin(p*5+i)*(2+p*12),y+1+p*40,Math.cos(p*4+i*1.3)*(2+p*9));m.scale.setScalar(0.8+p*4.5);m.rotation.set(p*2+i,p*3,i);m.material.opacity=0.85*e*Math.sin(Math.PI*p)});
  RK.forEach((m,i)=>{const p=((t*0.7+i/10)%1);const a=i*2.4;m.position.set(Math.cos(a)*p*18,y+p*22-p*p*26,Math.sin(a)*p*12+p*6);m.visible=e>0.3;m.rotation.set(t*3+i,t*2,i)})};
 return R}

/* ayam jago balok. Hasil: g, head (dongak saat berkokok), jaw (paruh bawah) */
function ayamJago(par,x,z,s){const R={};const g=R.g=grp(par,x,0,z);g.scale.setScalar(s||1);
 for(const sx of[-0.18,0.18]){B(g,0.1,0.6,0.1,0xf2a51d,sx,0.3,0,0.03);B(g,0.3,0.06,0.36,0xf2a51d,sx,0.03,0.08,0.02)}
 const b=R.body=grp(g,0,0.6,0);B(b,0.8,0.75,1.1,0xb8401e,0,0.35,0,0.3);B(b,0.84,0.5,0.7,0x2a5a2a,0,0.3,-0.15,0.2);
 [[0x1f6a3a,0.25],[0x2a2a7a,-0.05],[0xd8a21e,-0.35]].forEach(([c,a],i)=>{const f=B(b,0.18,1.2,0.4,c,(i-1)*0.12,0.9,-0.6,0.08);f.rotation.x=a-0.4});
 const h=R.head=grp(b,0,0.6,0.42);B(h,0.48,0.5,0.48,0xd8742a,0,0.25,0,0.16);B(h,0.12,0.35,0.36,0xe8282a,0,0.62,0,0.05);B(h,0.2,0.24,0.14,0xe8282a,0,-0.05,0.22,0.05);
 decal(h,FACE.smile,0.36,0.36,0,0.3,0.245);B(h,0.24,0.1,0.26,0xf7c12e,0,0.2,0.32,0.04);R.jaw=grp(h,0,0.14,0.22);B(R.jaw,0.2,0.08,0.22,0xe8a31e,0,0,0.1,0.03);
 return R}

/* peta Jawa bergaya balok di atas laut (koordinat lokal: Jawa Tengah x ±-4,5, Jawa Timur x ±17). Hasil: g, jateng, jatim (penanda wilayah, atur material.opacity), panah, set(L) panjang panah dari Jawa Tengah ke timur, top */
function petaJawa(par,x,z){const R={};const g=R.g=grp(par,x,0,z);
 const segs=[[-30,0.2,5,6.5],[-25,0.4,5.5,7.5],[-19.5,0.8,6,7.8],[-13.5,1.2,6,8.4],[-7.5,1.4,6,9],[-1.5,1.0,6,8.6],[4.5,0.6,6,8.2],[10.5,0.8,6,8.6],[16.5,1.2,6,9],[22.5,1.6,6,8],[27.5,2.2,4.5,6.2],[31,2.6,3,4.4]];
 segs.forEach(([sx,sz,w,d],i)=>B(g,w+0.4,0.8,d,i%2?0x5cbf52:0x52b44a,sx,0.4,sz,0.35));
 B(g,9,0.7,2.6,0x5cbf52,24,0.35,-5.4,0.3);
 for(let i=0;i<7;i++){const xx=-26+i*8.6;cyl(g,0.2,1.3,1.6,6,0x6f7a56,xx,1.6,1.4+(i%2)*1.2)}
 const mk=(cx,w,hx)=>{const m=B(g,w,0.12,8.6,hx,cx,0.88,1.2,0.05,{transparent:true,opacity:0.0,emissive:col(hx),emissiveIntensity:0.4});return m};
 R.jateng=mk(-4.5,12,0xffd23f);R.jatim=mk(17,20,0xff8a3a);
 const P=R.panah=grp(g,-4.5,1.7,1.2);const PC={emissive:col(0xb03010)};const sh=grp(P);B(sh,1,0.6,1.0,0xe23b3b,0.5,0,0,0.05,PC);const hd=grp(P);const hb=B(hd,1.8,0.6,1.8,0xe23b3b,0,0,0,0.2,PC);hb.rotation.y=Math.PI/4;
 R.set=function(L){sh.scale.set(Math.max(0.01,L),1,1);hd.position.x=L+0.3;P.visible=L>0.05};R.set(0);R.top=0.8;return R}

/* pelaminan: panggung, dinding belakang bermotif, janur kuning di kiri-kanan, pot bunga */
function pelaminan(par,x,z){const g=grp(par,x,0,z);
 B(g,12,0.6,6,0x8a5a2a,0,0.3,0,0.08);B(g,11,0.1,5,0xa3262a,0,0.65,0.2,0.02);
 const tx=canvasTex(512,256,(c,w,h)=>{c.fillStyle='#6a1f2a';c.fillRect(0,0,w,h);c.strokeStyle='#f2c23a';c.lineWidth=6;for(let i=0;i<9;i++)for(let j=0;j<5;j++){const cx=28+i*58,cy=26+j*52;c.beginPath();c.ellipse(cx,cy,18,12,0,0,7);c.stroke();c.beginPath();c.arc(cx,cy,4,0,7);c.stroke()}});
 B(g,11,5,0.5,0x6a1f2a,0,3.1,-2.6,0.08);decal(g,tx,10.4,4.4,0,3.1,-2.33);B(g,11.6,0.6,0.7,EMAS,0,5.8,-2.6,0.08,GLD);
 B(g,2.4,1.0,1.0,0xf2c23a,-1.3,1.15,-1.2,0.18);B(g,2.4,1.0,1.0,0xf2c23a,1.3,1.15,-1.2,0.18);
 for(const sx of[-1,1]){const j=grp(g,sx*7,0,1.5);cyl(j,0.12,0.15,6.5,6,0x8a6a3a,0,3.25,0);
  for(let k=0;k<7;k++){const l=grp(j,0,6.3,0);l.rotation.y=k/7*Math.PI*2;const f=B(l,0.25,0.12,2.2,0xf4d64a,0,-0.4,0.9,0.04);f.rotation.x=0.6}
  for(let k=0;k<4;k++)B(j,0.5,0.5,0.5,[0xe23b3b,0xf2f2f2,0xff8ab8,0xf2c23a][k],(k%2-0.5)*0.5,0.3+Math.floor(k/2)*0.45,0.4,0.2)}
 return g}

/* hati balok (piksel) dan mahkota mengambang */
function hatiBalok(par){const g=grp(par);const M=['01100110','11111111','11111111','01111110','00111100','00011000'];const o={emissive:col(0xa01030)};
 M.forEach((r,j)=>[...r].forEach((v,i)=>{if(v==='1')B(g,0.3,0.3,0.3,0xe23b5a,(i-3.5)*0.3,(5-j)*0.3,0,0.05,o)}));return g}
function mahkota(par){const g=grp(par);B(g,1.2,0.4,1.2,EMAS,0,0.2,0,0.08,GLD);for(const s of[-1,0,1])B(g,0.3,0.55-Math.abs(s)*0.15,0.3,EMAS,s*0.42,0.6-Math.abs(s)*0.07,0.46,0.06,GLD);
 B(g,0.4,0.7,0.4,EMAS,0,0.65,0,0.08,GLD);B(g,0.2,0.2,0.1,0xd83a3a,0,0.25,0.62,0.04);return g}
