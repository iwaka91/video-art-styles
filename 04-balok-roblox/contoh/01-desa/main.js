/* ===== ../../engine/00_inti.js ===== */
/* Mesin Balok 3D (gaya karakter balok). three.js r128, 1080x1920, 30 fps.
   Berkas engine dan aset digabung berurutan menjadi main.js oleh susun.mjs; berkas pertama (ini) membuka
   blok (function(){ ... dan adegan.js milik video menutupnya serta mengisi window.renderFrame(f).
   Isi: renderer, kamera, langit, matahari + bayangan, bahan (mat), balok membulat (rb, B), grup (grp),
   silinder (cyl), tekstur kanvas (canvasTex), stiker (decal), easing, rng berbenih. */
(function(){
const Q=new URLSearchParams(location.search);const W=+(Q.get('w')||1080),H=+(Q.get('h')||1920);
const FPS=30,END=8;
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t;
const ease=x=>{x=clamp(x,0,1);return x*x*(3-2*x)};
const easeOut=x=>{x=clamp(x,0,1);return 1-Math.pow(1-x,3)};
const backOut=x=>{x=clamp(x,0,1);const c=1.9;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
function rng(s){return function(){s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}

/* ---------- renderer ---------- */
const canvas=document.getElementById('c');
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:true});
renderer.setPixelRatio(1);renderer.setSize(W,H);
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.outputEncoding=THREE.sRGBEncoding;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.08;
const ov=document.getElementById('ov');ov.style.transform=`scale(${W/1080})`;
const scene=new THREE.Scene();
const col=h=>new THREE.Color(h).convertSRGBToLinear();
scene.fog=new THREE.Fog(col(0xcfe6f5),70,190);
const camera=new THREE.PerspectiveCamera(40,W/H,0.1,500);

/* langit */
{const g=new THREE.SphereGeometry(300,32,16);
 const m=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:{a:{value:col(0x4aa3f0)},b:{value:col(0xd8eefa)}},
  vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform vec3 a,b;varying vec3 p;void main(){float t=smoothstep(-0.02,0.55,p.y);gl_FragColor=vec4(mix(b,a,t),1.);\n#include <tonemapping_fragment>\n#include <encodings_fragment>\n}'});
 const s=new THREE.Mesh(g,m);s.renderOrder=-1;scene.add(s);scene.userData.sky=s}

scene.add(new THREE.HemisphereLight(col(0xdff0ff),col(0x6f8f4a),0.75));
const sun=new THREE.DirectionalLight(col(0xfff1d6),1.55);sun.castShadow=true;
sun.shadow.mapSize.set(2048,2048);const sc=sun.shadow.camera;sc.left=-20;sc.right=20;sc.top=20;sc.bottom=-20;sc.near=1;sc.far=140;
sun.shadow.bias=-0.0006;sun.shadow.normalBias=0.03;scene.add(sun);scene.add(sun.target);
function aimSun(x,z){sun.target.position.set(x,0,z);sun.position.set(x+32,55,z+30)}

/* ---------- bahan & bentuk ---------- */
const MC={};
function mat(h,o){const k=h+'|'+JSON.stringify(o||{});if(!MC[k])MC[k]=new THREE.MeshStandardMaterial(Object.assign({color:col(h),roughness:0.55,metalness:0},o||{}));return MC[k]}
const GC={};
/* kotak membulat dengan segmen rapat di tepi */
function rb(w,h,d,r){r=Math.min(r,w/2-1e-3,h/2-1e-3,d/2-1e-3);const k='rb'+[w,h,d,r].map(v=>v.toFixed(3)).join(',');if(GC[k])return GC[k];
 const g=new THREE.BoxGeometry(1,1,1,7,7,7);const p=g.attributes.position,n=g.attributes.normal;const v=new THREE.Vector3(),c=new THREE.Vector3();
 const map=(u,L)=>{// u di -0.5..0.5 dengan 8 titik: tepi 3 segmen lengkung, tengah 1 segmen datar
  const s=Math.sign(u),a=Math.abs(u);const idx=Math.round(a*7*2)/2; // 0,0.5? (untuk 7 segmen: posisi -0.5..0.5 langkah 1/7)
  const k=Math.round((u+0.5)*7);const pos=[-L/2,-L/2+r*0.32,-L/2+r*0.72,-L/2+r,L/2-r,L/2-r*0.72,L/2-r*0.32,L/2][k];return pos};
 for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);v.set(map(v.x,w),map(v.y,h),map(v.z,d));
  c.set(clamp(v.x,-w/2+r,w/2-r),clamp(v.y,-h/2+r,h/2-r),clamp(v.z,-d/2+r,d/2-r));v.sub(c);const nn=v.clone().normalize();v.copy(nn).multiplyScalar(r).add(c);
  p.setXYZ(i,v.x,v.y,v.z);n.setXYZ(i,nn.x,nn.y,nn.z)}
 return GC[k]=g}
function B(par,w,h,d,hex,x,y,z,r,o){const m=new THREE.Mesh(rb(w,h,d,r==null?0.07:r),mat(hex,o));m.position.set(x||0,y||0,z||0);m.castShadow=true;m.receiveShadow=true;if(par)par.add(m);return m}
function grp(par,x,y,z){const g=new THREE.Group();g.position.set(x||0,y||0,z||0);if(par)par.add(g);return g}
function cyl(par,rt,rbm,h,seg,hex,x,y,z,o){const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rbm,h,seg),mat(hex,o));m.position.set(x||0,y||0,z||0);m.castShadow=true;m.receiveShadow=true;if(par)par.add(m);return m}
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=4;return t}
function decal(par,tex,w,h,x,y,z,ry){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:tex,transparent:true,roughness:0.6,polygonOffset:true,polygonOffsetFactor:-2,depthWrite:false}));m.position.set(x,y,z);if(ry)m.rotation.y=ry;par.add(m);return m}

/* ===== ../../engine/01_orang.js ===== */

/* wajah balok */
function faceTex(kind){return canvasTex(256,256,(g,w,h)=>{
 g.fillStyle='#1b1b1b';g.strokeStyle='#1b1b1b';g.lineCap='round';
 const eye=(x)=>{if(kind==='closed'){g.lineWidth=11;g.beginPath();g.arc(x,108,20,Math.PI*1.1,Math.PI*1.9);g.stroke()}
  else{g.beginPath();g.ellipse(x,104,15,24,0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x+5,95,6,0,7);g.fill();g.fillStyle='#1b1b1b'}};
 eye(88);eye(168);
 if(kind==='king'){g.lineWidth=9;g.beginPath();g.moveTo(62,62);g.lineTo(108,70);g.moveTo(194,62);g.lineTo(148,70);g.stroke()}
 if(kind==='closed'){g.lineWidth=8;g.beginPath();g.moveTo(66,70);g.lineTo(106,64);g.moveTo(190,70);g.lineTo(150,64);g.stroke()}
 g.lineWidth=10;g.beginPath();
 if(kind==='closed'){g.ellipse(128,176,16,12,0,0,7);g.fill()} else {g.arc(128,150,44,Math.PI*0.18,Math.PI*0.82);g.stroke()}
 g.fillStyle='rgba(255,120,120,.35)';g.beginPath();g.ellipse(60,150,18,10,0,0,7);g.ellipse(196,150,18,10,0,0,7);g.fill();
})}
const FACE={smile:faceTex('smile'),closed:faceTex('closed'),king:faceTex('king')};

/* ---------- tokoh balok ---------- */
const SK=0xc58a5a; // warna kulit
function person(o){
 const R={};const g=R.g=new THREE.Group();
 const hip=R.hip=grp(g,0,1.0,0);
 const leg=(x)=>{const p=grp(hip,x,0,0);B(p,0.48,0.82,0.5,o.pants,0,-0.41,0,0.08);B(p,0.5,0.2,0.54,o.feet||0x3a2a1e,0,-0.9,0.02,0.07);return p};
 R.legL=leg(-0.26);R.legR=leg(0.26);
 const tor=R.torso=grp(hip,0,0,0);
 B(tor,1.0,1.0,0.52,o.shirt,0,0.5,0,0.09);
 if(o.belt)B(tor,1.04,0.16,0.56,o.belt,0,0.08,0,0.05);
 const arm=(x,s)=>{const p=grp(tor,x,0.9,0);B(p,0.46,0.74,0.48,o.arms||SK,0,-0.33,0,0.09);B(p,0.44,0.26,0.46,SK,0,-0.78,0,0.09);return p};
 R.armL=arm(-0.75,-1);R.armR=arm(0.75,1);
 const hd=R.head=grp(tor,0,1.02,0);
 B(hd,0.72,0.68,0.66,SK,0,0.34,0,0.14);
 decal(hd,FACE[o.face||'smile'],0.6,0.6,0,0.33,0.335);
 if(o.extra)o.extra(R,tor,hd);
 return R}


/* ===== ../../engine/02_karakter.js ===== */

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

/* ===== ../../engine/03_sapi.js ===== */
/* sapi balok */
function cow(){const R={};const g=R.g=new THREE.Group();const C=0xefe5d3,D=0x3b302a;
 B(g,1.15,1.0,2.2,C,0,1.4,0,0.16);B(g,0.6,0.46,0.6,C,0,2.0,0.55,0.16);
 B(g,0.9,0.3,0.7,0xe4d6bf,0,0.95,0.55,0.12); // gelambir
 const hd=R.head=grp(g,0,1.75,1.15);
 B(hd,0.62,0.66,0.8,C,0,0,0.3,0.14);B(hd,0.5,0.34,0.3,0xd9a8a0,0,-0.17,0.75,0.1);
 B(hd,0.12,0.3,0.12,0x777066,-0.22,0.42,0.12,0.05).rotation.z=0.4;B(hd,0.12,0.3,0.12,0x777066,0.22,0.42,0.12,0.05).rotation.z=-0.4;
 B(hd,0.3,0.14,0.2,C,-0.42,0.1,0.15,0.05);B(hd,0.3,0.14,0.2,C,0.42,0.1,0.15,0.05);
 const eyeT=canvasTex(64,64,(c)=>{c.fillStyle='#1b1b1b';c.beginPath();c.ellipse(32,32,14,18,0,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(37,26,5,0,7);c.fill()});
 decal(hd,eyeT,0.18,0.18,-0.315,0.1,0.42,-Math.PI/2);decal(hd,eyeT,0.18,0.18,0.315,0.1,0.42,Math.PI/2);
 const leg=(x,z)=>{const p=grp(g,x,1.0,z);B(p,0.3,0.84,0.3,C,0,-0.42,0,0.07);B(p,0.32,0.16,0.32,D,0,-0.9,0,0.05);return p};
 R.legs=[leg(-0.36,0.75),leg(0.36,0.75),leg(-0.36,-0.75),leg(0.36,-0.75)];
 R.tail=grp(g,0,1.8,-1.1);B(R.tail,0.1,0.8,0.1,C,0,-0.4,0,0.04);B(R.tail,0.16,0.2,0.16,D,0,-0.85,0,0.05);
 return R}


/* ===== ../../engine/04_bangunan_alam.js ===== */
/* ---------- dunia ---------- */
const world=grp(scene);
const ground=canvasTex(512,512,(c)=>{const r=rng(3);for(let i=0;i<8;i++)for(let j=0;j<8;j++){const v=r();c.fillStyle=`hsl(${98+v*10},${48+v*8}%,${44+v*6}%)`;c.fillRect(i*64,j*64,64,64)}
 c.strokeStyle='rgba(30,70,20,.18)';c.lineWidth=3;for(let i=0;i<=8;i++){c.beginPath();c.moveTo(i*64,0);c.lineTo(i*64,512);c.moveTo(0,i*64);c.lineTo(512,i*64);c.stroke()}});
ground.wrapS=ground.wrapT=THREE.RepeatWrapping;ground.repeat.set(60,60);
{const m=new THREE.Mesh(new THREE.PlaneGeometry(480,480),new THREE.MeshStandardMaterial({map:ground,roughness:0.9}));m.rotation.x=-Math.PI/2;m.receiveShadow=true;world.add(m)}
// jalan tanah
B(world,4,0.08,40,0xcfae78,0,0.04,0,0.03);B(world,40,0.08,3,0xcfae78,0,0.04,10,0.03);

/* candi Hindu (balok) */
function candi(x,z,s){const c=grp(world,x,0,z);c.scale.setScalar(s);const A=0x948f86,A2=0x7d786f,A3=0xa8a397;
 B(c,16,1.4,16,A3,0,0.7,0,0.12);B(c,12.4,1.4,12.4,A,0,2.1,0,0.12);B(c,8,5.6,8,A2,0,5.6,0,0.14);
 for(const sx of[-1,1])for(const sz of[-1,1])B(c,1.6,1.6,1.6,A,sx*6.4,2.6,sz*6.4,0.1);
 B(c,2.4,3.6,0.6,0x3d3a36,0,4.6,4.0,0.05);B(c,3.4,0.6,0.9,A3,0,6.7,4.1,0.08); // pintu
 B(c,3.2,2.8,4,A3,0,1.4,9.0,0.1);for(let i=0;i<4;i++)B(c,3.2,0.35,1,A3,0,0.17+i*0.35,11.4-i*0.6,0.04); // tangga
 let y=8.4,w=8.8;for(let i=0;i<4;i++){B(c,w,1.2,w,i%2?A2:A,0,y+0.6,0,0.12);for(const sx of[-1,1])for(const sz of[-1,1])B(c,0.9,1.1,0.9,A3,sx*(w/2-0.3),y+1.75,sz*(w/2-0.3),0.08);y+=1.9;w*=0.74}
 B(c,1.6,1.2,1.6,A3,0,y+0.6,0,0.1);B(c,0.8,1.4,0.8,A,0,y+1.9,0,0.08);
 return c}
candi(0,-41,1);
/* stupa kecil */
function stupa(x,z,s){const c=grp(world,x,0,z);c.scale.setScalar(s);const A=0x9a958c;
 B(c,6,1,6,A,0,0.5,0,0.1);B(c,4.6,0.8,4.6,A,0,1.4,0,0.1);cyl(c,1.4,2.1,2.6,8,A,0,3.1,0);cyl(c,0.6,1.4,0.9,8,A,0,4.85,0);B(c,0.8,0.6,0.8,A,0,5.6,0,0.06);cyl(c,0.05,0.35,1.6,6,A,0,6.7,0)}
stupa(-36,-22,1.1);
/* gapura candi bentar */
function gapura(x,z){const c=grp(world,x,0,z);const Bk=0xb5553a,Bk2=0x9c4430;
 for(const sx of[-1,1]){let y=0,w=3.2;for(let i=0;i<5;i++){const h=i==0?3.2:1.2;B(c,w,h,3,i%2?Bk2:Bk,sx*(2.1+w/2-0.2),y+h/2,0,0.1);y+=h;w*=0.8}
  B(c,0.8,0.8,0.8,Bk2,sx*3.1,y+0.4,0,0.06)}}
gapura(0,-13);
/* rumah panggung */
function house(x,z,ry){const c=grp(world,x,0,z);c.rotation.y=ry||0;const Wd=0xa26b3c,Wd2=0x8a5530,Rf=0xc9a058;
 for(const sx of[-1,1])for(const sz of[-1,1])B(c,0.3,1.6,0.3,Wd2,sx*2,0.8,sz*1.6,0.05);
 B(c,4.8,0.3,4,Wd2,0,1.7,0,0.06);B(c,4.2,2.2,3.4,Wd,0,2.95,0,0.08);B(c,1,1.5,0.1,0x4a3020,0,2.6,1.72,0.03);
 const r1=B(c,5.4,0.25,3.1,Rf,0,4.75,-1.0,0.08);r1.rotation.x=-0.72;const r2=B(c,5.4,0.25,3.1,Rf,0,4.75,1.0,0.08);r2.rotation.x=0.72;
 B(c,5.4,0.3,0.4,0xb38a45,0,5.75,0,0.08);
 for(let i=0;i<4;i++)B(c,1.2,0.18,0.5,Wd2,0,0.2+i*0.38,2.3+i*0.0,0.03).position.z=2.9-i*0.35}
house(11,-4,-0.4);house(15.5,3,-0.9);house(-9,-5,0.5);house(-14,-12,0.2);
/* pohon */
function palm(x,z,h,r0){const c=grp(world,x,0,z);const r=rng(r0);let px=0,pz=0;const n=Math.round(h/0.7);
 for(let i=0;i<n;i++){B(c,0.42,0.72,0.42,i%2?0x8a6a44:0x7a5c3a,px,0.36+i*0.7,pz,0.06);px+=0.05;}
 const top=grp(c,px,n*0.7,pz);for(let k=0;k<7;k++){const a=k/7*Math.PI*2+r();const l=grp(top,0,0,0);l.rotation.y=a;const f=B(l,0.6,0.16,2.6,k%2?0x3f9a3a:0x4fae45,0,-0.25,1.2,0.06);f.rotation.x=0.35}
 B(top,0.5,0.4,0.5,0x6b8a2a,0,-0.2,0,0.06)}
function tree(x,z,s,r0){const c=grp(world,x,0,z);c.scale.setScalar(s);const r=rng(r0);
 B(c,0.7,2.4,0.7,0x7a5636,0,1.2,0,0.08);const G=[0x4caf48,0x3f9c3f,0x5cbf52];
 B(c,2.8,2.2,2.8,G[0],0,3.4,0,0.25);B(c,2.0,1.6,2.0,G[1],0.9*(r()-.5)*2,4.8,0.6*(r()-.5)*2,0.22);B(c,1.6,1.4,1.6,G[2],-1.1,3.2,0.8,0.2)}
{const r=rng(7);const spots=[[-6,-18],[7,-20],[-18,-26],[16,-24],[22,-30],[-24,-32],[30,-6],[34,4],[-30,-6],[20,14],[-5,16],[9,18],[-40,6],[-42,-14],[38,-20],[26,24],[-16,24],[4,26],[-26,22],[-10,-30],[12,-30]];
 spots.forEach((p,i)=>{if(i%3==0)palm(p[0],p[1],4.5+r()*2.5,i);else tree(p[0],p[1],0.9+r()*0.5,i)})}
// awan balok
const clouds=grp(world);{const r=rng(9);for(let i=0;i<9;i++){const c=grp(clouds,-90+i*24+r()*10,48+r()*16,-90-r()*60);for(let k=0;k<4;k++)B(c,6+r()*5,2.4+r()*1.6,4+r()*3,0xffffff,k*3.4-5,r()*1.5,r()*2,0.8,{emissive:col(0x99aabb),roughness:1})}}


/* ===== ../../engine/05_sawah.js ===== */
/* sawah */
const SAWAH={x:-26,z:4};
{const s=grp(world,SAWAH.x,0,SAWAH.z);
 for(let i=0;i<3;i++)for(let j=0;j<2;j++){const px=-8+i*8,pz=-3+j*7;
  const wm=new THREE.Mesh(new THREE.BoxGeometry(7.4,0.1,6.4),new THREE.MeshStandardMaterial({color:col(0x7f9e74),roughness:0.15,metalness:0.1}));wm.position.set(px,0.06,pz);wm.receiveShadow=true;s.add(wm);
  B(s,7.8,0.32,0.4,0x8c6a3e,px,0.16,pz-3.4,0.06);B(s,0.4,0.32,6.8,0x8c6a3e,px-3.9,0.16,pz,0.06)}
 const geo=rb(0.22,0.6,0.22,0.06);const im=new THREE.InstancedMesh(geo,mat(0x58b83f),600);let k=0;const M=new THREE.Matrix4(),r=rng(5);
 for(let i=0;i<3;i++)for(let j=0;j<2;j++)for(let a=0;a<10;a++)for(let b=0;b<9;b++){if(k>=600)break;const px=-8+i*8-3.1+a*0.68,pz=-3+j*7-2.8+b*0.68;const h=0.7+r()*0.5;
  if(j==1&&a>5&&b>3)continue; M.compose(new THREE.Vector3(px,0.3*h,pz),new THREE.Quaternion().setFromEuler(new THREE.Euler(0,r()*1.5,0)),new THREE.Vector3(1,h,1));im.setMatrixAt(k++,M)}
 im.count=k;im.castShadow=true;im.receiveShadow=true;s.add(im)}


/* ===== ../../engine/06_pendopo_raja.js ===== */
/* pendopo raja */
const PEN={x:26,z:-14};
const pen=grp(world,PEN.x,0,PEN.z);
{const St=0xa39d90,Rd=0x9e2b25,Rf=0x6b3b2a;
 B(pen,11,1.0,9,St,0,0.5,0,0.1);for(let i=0;i<3;i++)B(pen,3,0.33,0.8,St,0,0.17+i*0.33,5.2-i*0.4,0.04);
 for(const sx of[-1,1])for(const sz of[-1,1])B(pen,0.55,7.0,0.55,Rd,sx*4.6,4.5,sz*3.6,0.08);
 B(pen,11.4,0.6,9.4,Rf,0,8.2,0,0.1);B(pen,8.4,1.2,7,0x7d4632,0,9.1,0,0.12);B(pen,5,1.1,4,Rf,0,10.2,0,0.12);B(pen,2,0.9,1.6,0x7d4632,0,11.1,0,0.1);B(pen,0.5,0.8,0.5,0xf2c23a,0,11.9,0,0.06);
 // singgasana
 const G={metalness:0.1,roughness:0.35};
 B(pen,2.4,0.9,1.8,0xf0b832,0,1.45,-0.6,0.1,G);B(pen,2.0,0.25,1.5,0xb3202a,0,1.98,-0.55,0.06);
 B(pen,2.4,3.0,0.4,0xf0b832,0,2.6,-1.4,0.1,G);B(pen,1.4,0.9,0.42,0xf0b832,0,4.4,-1.4,0.18,G);B(pen,1.8,2.4,0.1,0xb3202a,0,2.7,-1.18,0.03);
 B(pen,0.4,1.0,1.6,0xf0b832,-1.3,2.3,-0.6,0.08,G);B(pen,0.4,1.0,1.6,0xf0b832,1.3,2.3,-0.6,0.08,G);
 // payung kebesaran
 for(const sx of[-1,1]){cyl(pen,0.07,0.07,5,6,0x8a6a2a,sx*2.6,3.5,-1.0);const u=cyl(pen,0.05,1.5,0.7,8,0xf2c23a,sx*2.6,6.1,-1.0,G);B(pen,0.3,0.3,0.3,0xf2c23a,sx*2.6,6.55,-1.0,0.08,G);cyl(pen,1.5,1.52,0.25,8,0xb3202a,sx*2.6,5.65,-1.0)}
}
const king=person({shirt:0x8e1f2a,pants:0x6e1620,feet:0xf0b832,arms:SK,belt:0xf2c23a,face:'king',extra:(R,tor,hd)=>{const G={metalness:0.1,roughness:0.35};
 B(tor,1.04,0.3,0.56,0xf2c23a,0,0.92,0,0.06,G);B(tor,0.7,0.26,0.1,0xf2c23a,0,0.66,0.27,0.05,G);
 B(R.armL,0.5,0.14,0.52,0xf2c23a,0,-0.1,0,0.04,G);B(R.armR,0.5,0.14,0.52,0xf2c23a,0,-0.1,0,0.04,G);
 B(hd,0.78,0.22,0.72,0xf2c23a,0,0.72,0,0.06,G);B(hd,0.6,0.3,0.56,0xf2c23a,0,0.96,0,0.08,G);B(hd,0.42,0.3,0.4,0xf2c23a,0,1.22,0,0.08,G);B(hd,0.22,0.34,0.22,0xf2c23a,0,1.5,0,0.06,G);
 B(hd,0.16,0.16,0.16,0xd83a3a,0,0.74,0.36,0.04,{roughness:0.2});
 B(hd,0.08,0.24,0.08,0xf2c23a,-0.4,0.18,0.05,0.03,G);B(hd,0.08,0.24,0.08,0xf2c23a,0.4,0.18,0.05,0.03,G);
 B(hd,0.74,0.36,0.62,0x1a1410,0,0.62,-0.06,0.1); // rambut
 const cape=B(tor,1.3,1.9,0.1,0xb3202a,0,0.1,-0.34,0.04);}});
king.g.position.set(PEN.x,1.0,PEN.z-0.55);pen.parent.add(king.g);king.g.position.y=1.98-0.98+0.0;king.g.position.set(PEN.x,1.1,PEN.z-0.45);
king.legL.rotation.x=-Math.PI/2;king.legR.rotation.x=-Math.PI/2;king.hip.position.y=0.95;


/* ===== ../../engine/07_brahmana_altar.js ===== */
/* brahmana + altar api */
const ALT={x:0,z:-22.5};
const brah=person({shirt:SK,pants:0xf3efe4,feet:SK,face:'closed',extra:(R,tor,hd)=>{
 const th=B(tor,0.08,1.35,0.56,0xf8f6ee,0,0.5,0,0.02);th.rotation.z=0.75;
 const sh=B(tor,0.42,1.3,0.58,0xf08a1c,-0.28,0.55,0,0.05);sh.rotation.z=-0.62;
 B(tor,1.04,0.4,0.56,0xf3efe4,0,0.12,0,0.06);
 B(hd,0.74,0.14,0.68,0x2a2018,0,0.62,0,0.05);B(hd,0.3,0.3,0.3,0x2a2018,0,0.82,-0.12,0.1); // ikat rambut
 B(hd,0.44,0.2,0.12,0xeeeeee,0,0.03,0.35,0.06); // janggut putih
 B(hd,0.16,0.06,0.02,0xd83a3a,0,0.55,0.335,0.01); // tanda dahi
}});
brah.g.position.set(ALT.x+0.5,0,ALT.z-1.3);brah.g.rotation.y=-0.35;world.add(brah.g);
const alt=grp(world,ALT.x-1.5,0,ALT.z-0.2);
B(alt,1.6,0.9,1.6,0x8f8a80,0,0.45,0,0.1);B(alt,1.2,0.25,1.2,0x6f6a62,0,1.0,0,0.06);
for(let i=0;i<4;i++){const a=i/4*Math.PI*2+0.4;B(alt,0.22,0.16,0.22,[0xffd23f,0xff6a8a,0xffffff,0xffd23f][i],Math.cos(a)*0.95,0.98,Math.sin(a)*0.95,0.06)}
const FIRE=[];for(let i=0;i<7;i++){const m=new THREE.Mesh(rb(0.3,0.3,0.3,0.06),new THREE.MeshStandardMaterial({color:col(i%2?0xffb21f:0xff6a1a),emissive:col(i%2?0xffa51a:0xff4d12),emissiveIntensity:1.4,roughness:1}));alt.add(m);FIRE.push(m)}
const fireLight=new THREE.PointLight(col(0xff9a3a),2.2,9,2);fireLight.position.set(0,1.8,0);alt.add(fireLight);
const SMOKE=[];for(let i=0;i<14;i++){const m=new THREE.Mesh(rb(0.4,0.4,0.4,0.1),new THREE.MeshStandardMaterial({color:col(0xd8d8de),transparent:true,opacity:0.6,roughness:1,depthWrite:false}));alt.add(m);SMOKE.push(m)}
// wadah dupa kecil
B(world,0.5,0.5,0.5,0x8f8a80,-1.6,0.25,ALT.z+0.2,0.08);B(world,0.5,0.5,0.5,0x8f8a80,1.6,0.25,ALT.z+0.2,0.08);


/* ===== penduduk.js ===== */
/* penduduk desa contoh: petani, ibu membawa bakul, pejalan, sapi, karakter pemandu */
const hat=(R,hd,c)=>{const h=cyl(hd,0.08,0.75,0.36,8,c||0xd7b36a,0,0.84,0)};
const far1=person({shirt:SK,pants:0x5a3d2a,belt:0xa04a2a,extra:(R,t,hd)=>{hat(R,hd);const hoe=R.hoe=grp(R.armR,0,-0.8,0.1);B(hoe,0.1,0.1,1.9,0x8a6a44,0,0,0.6,0.03);B(hoe,0.4,0.5,0.08,0x777777,0,-0.22,1.52,0.03)}});
far1.g.position.set(SAWAH.x+1.5,0,SAWAH.z+0.4);far1.g.rotation.y=0.5;world.add(far1.g);
const far2=person({shirt:0x3f6fae,pants:0x2f2a3e,arms:0x3f6fae,belt:0xc9a058,extra:(R,t,hd)=>{hat(R,hd,0xc9a45a)}});
far2.g.position.set(SAWAH.x-4.5,0,SAWAH.z-1.0);far2.g.rotation.y=0.9;world.add(far2.g);
const wom=person({shirt:0xb84a6a,pants:0x6a3a5a,arms:SK,belt:0xe6c34a,extra:(R,t,hd)=>{B(hd,0.76,0.3,0.7,0x1a1410,0,0.6,-0.04,0.1);const bs=grp(hd,0,0.86,0);cyl(bs,0.55,0.4,0.42,8,0xc9a058,0,0.2,0);B(bs,0.3,0.24,0.3,0x5cbf52,0,0.5,0,0.08);B(bs,0.24,0.2,0.24,0xff9a3a,0.2,0.48,0.12,0.06)}});
world.add(wom.g);
const walk2=person({shirt:0x2f8a6a,pants:0x3a2f2a,arms:0x2f8a6a,extra:(R,t,hd)=>{B(hd,0.76,0.2,0.7,0x7a3a2a,0,0.64,0,0.05)}});world.add(walk2.g);
const cw=cow();world.add(cw.g);
// karakter pemandu (slot karakter): Si Bulat balok
const kar=siBulat();world.add(kar.g);const TP={x:5,z:8};kar.g.position.set(TP.x,0,TP.z);


/* ===== adegan.js ===== */
/* Contoh 01 · Balok: "Desa balok" (8 detik). Gerak tokoh, kamera per adegan, teks layar, kilat transisi.
   Pola yang ditiru: animate(t) menggerakkan tokoh, SH = daftar shot kamera {t0,t1,f(u)}, overlay(t) = teks HTML. */
/* ---------- animasi ---------- */
function walkPose(R,ph,amp){const s=Math.sin(ph)*amp;R.legL.rotation.x=s;R.legR.rotation.x=-s;R.armL.rotation.x=-s*0.8;R.armR.rotation.x=s*0.8;R.hip.position.y=1.0+Math.abs(Math.cos(ph))*0.06}
function rest(R){['legL','legR','armL','armR','torso','head'].forEach(k=>{R[k].rotation.set(0,0,0)});R.hip.position.y=1.0}
function animate(t){
 // karakter pemandu: muncul (lompat) lalu melambai sambil bicara
 {const R=kar;const u=t-1.55;R.g.rotation.y=0.12;R.body.position.y=0;R.wL.rotation.set(0,0,0);R.wR.rotation.set(0,0,0);R.head.rotation.set(0,0,0);
  const hop=Math.max(0,Math.sin(clamp(u/0.45,0,1)*Math.PI))*0.7;R.g.position.y=hop;
  const sq=u>0.45&&u<0.65?1-Math.sin((u-0.45)/0.2*Math.PI)*0.12:1;R.g.scale.set(1/Math.sqrt(sq),sq,1/Math.sqrt(sq));
  const wv=ease((u-0.35)/0.3);R.wR.rotation.z=lerp(0,2.5,wv)+Math.sin(u*14)*0.35*wv;R.wR.rotation.x=-0.25*wv;
  R.wL.rotation.z=-0.15-Math.sin(u*7)*0.05;R.head.rotation.z=Math.sin(u*5)*0.08;R.head.rotation.y=-0.25+Math.sin(u*3)*0.05;
  R.perbarui({jaw:Math.max(0,Math.sin(u*9))*wv*(u<1.3?1:0),blink:((t%2.4)<0.13)?1:0});R.body.rotation.z=Math.sin(u*7)*0.04}
 // petani mencangkul
 {const R=far1;rest(R);const c=(t*1.6)%1;const sw=c<0.55?ease(c/0.55):1-easeOut((c-0.55)/0.45);
  R.armR.rotation.x=-2.6+sw*2.2;R.armL.rotation.x=-2.4+sw*2.1;R.armL.rotation.z=0.25;R.torso.rotation.x=0.1+sw*0.35;R.head.rotation.x=0.1}
 // petani menanam (membungkuk)
 {const R=far2;rest(R);const c=Math.sin(t*3.2);R.torso.rotation.x=0.75+c*0.08;R.armR.rotation.x=-0.6+c*0.4;R.armL.rotation.x=-0.3-c*0.3;R.legL.rotation.x=0.2;R.legR.rotation.x=-0.1}
 // ibu membawa bakul berjalan di pematang
 {const R=wom;rest(R);const x=SAWAH.x-12+t*1.0;R.g.position.set(x,0.32,SAWAH.z+0.6);R.g.rotation.y=Math.PI/2;walkPose(R,t*7,0.5);R.armR.rotation.x=0;R.armR.rotation.z=2.9;R.armL.rotation.x=0.3}
 // pejalan di desa (latar karakter)
 {const R=walk2;rest(R);const z=-6+t*1.3;R.g.position.set(1.0,0,z);R.g.rotation.y=0;walkPose(R,t*7.5,0.55)}
 // sapi berjalan menyeberang
 {const R=cw;const x=SAWAH.x-7.8+(t-3.0)*1.9;R.g.position.set(x,0,SAWAH.z+8.2);R.g.rotation.y=Math.PI/2;const ph=t*6.5;
  R.legs[0].rotation.x=Math.sin(ph)*0.45;R.legs[3].rotation.x=Math.sin(ph)*0.45;R.legs[1].rotation.x=-Math.sin(ph)*0.45;R.legs[2].rotation.x=-Math.sin(ph)*0.45;
  R.g.position.y=Math.abs(Math.cos(ph))*0.05;R.tail.rotation.z=Math.sin(t*4)*0.4;R.tail.rotation.x=0.25;
  const moo=ease((t-3.55)/0.2)*(1-ease((t-4.3)/0.2));R.head.rotation.x=-0.45*moo+Math.sin(ph*0.5)*0.05;R.head.rotation.y=-0.5*moo}
 // brahmana berdoa
 {const R=brah;rest(R);const u=t-4.5;const up=ease((u+0.05)/0.35)*(1-ease((u-0.8)/0.3));const sp=ease((u-0.85)/0.25);
  R.armL.rotation.x=-2.7*up-0.9*(1-up)*0.0;R.armR.rotation.x=-2.7*up;R.armL.rotation.z=-0.32*up;R.armR.rotation.z=0.32*up;
  if(sp>0){R.armR.rotation.x=lerp(R.armR.rotation.x,-1.2+Math.sin(u*10)*0.25,sp);R.armL.rotation.x=lerp(R.armL.rotation.x,-0.9,sp);R.armL.rotation.z=lerp(R.armL.rotation.z,0.35,sp);R.armR.rotation.z=lerp(R.armR.rotation.z,-0.2,sp)}
  if(up<0.05&&sp<0.05){R.armL.rotation.x=-1.25;R.armR.rotation.x=-1.25;R.armL.rotation.z=-0.5;R.armR.rotation.z=0.5} // sikap sembah di dada
  R.head.rotation.x=-0.25*up+Math.sin(t*6)*0.03;R.torso.rotation.x=-0.05*up}
 // api dan asap
 FIRE.forEach((m,i)=>{const a=i/7*Math.PI*2;const f=0.6+0.4*Math.abs(Math.sin(t*9+i*1.7));m.position.set(Math.cos(a)*0.22*(i%3?1:0),1.2+0.18*f+(i%3==0?0.25:0),Math.sin(a)*0.22*(i%3?1:0));m.scale.setScalar(f*(i%3==0?1.2:0.9));m.rotation.y=t*2+i});
 fireLight.intensity=2.0+Math.sin(t*23)*0.4+Math.sin(t*37)*0.3;
 SMOKE.forEach((m,i)=>{const p=((t*0.42+i/14)%1);m.position.set(Math.sin(p*6+i)*0.35*p,1.6+p*5.5,Math.cos(p*5+i)*0.25*p);m.scale.setScalar(0.35+p*1.1);m.rotation.set(p*2+i,p*3,i);m.material.opacity=0.45*Math.sin(Math.PI*p)});
 // raja: kepala menoleh lalu mengangkat tangan
 {const R=king;R.armL.rotation.set(-1.4,0,0.15);R.armR.rotation.set(-1.4,0,-0.15);R.head.rotation.set(0,0,0);R.torso.rotation.set(0,0,0);
  const u=t-6.0;const g=ease((u-0.5)/0.45);R.armR.rotation.x=lerp(-1.4,-2.55,g);R.armR.rotation.z=lerp(-0.15,0.25,g)+Math.sin(u*6)*0.06*g;R.head.rotation.y=lerp(0.35,0,ease(u/0.6));R.head.rotation.x=-0.06*g;R.torso.rotation.x=-0.04*g}
 clouds.position.x=t*0.8;
}

/* ---------- kamera per adegan ---------- */
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
const SH=[
 {t0:0,t1:1.6,f:(u)=>({p:V(lerp(-6,0,u),lerp(34,15,easeOut(u)),lerp(58,30,easeOut(u))),l:V(0,lerp(3,7,u),-22),fov:42,sun:[0,-14]})},
 {t0:1.6,t1:3.0,f:(u)=>({p:V(TP.x+lerp(4.6,3.6,u),lerp(3.0,2.85,u),TP.z+lerp(7.8,6.4,u)),l:V(TP.x-0.2,2.05,TP.z),fov:38,sun:[TP.x,TP.z]})},
 {t0:3.0,t1:4.5,f:(u)=>({p:V(SAWAH.x-6.5+u*1.8,2.4,SAWAH.z+18.5),l:V(SAWAH.x-5.6+u*1.8,2.5,SAWAH.z+5),fov:44,sun:[SAWAH.x-5,SAWAH.z+7]})},
 {t0:4.5,t1:6.0,f:(u)=>{const a=lerp(0.42,0.12,u);const r=lerp(7.4,6.4,u);return {p:V(ALT.x+Math.sin(a)*r,lerp(3.0,3.4,u),ALT.z+Math.cos(a)*r),l:V(ALT.x-0.8,lerp(2.4,3.2,u),ALT.z-1.0),fov:44,sun:[ALT.x,ALT.z-4]}}},
 {t0:6.0,t1:8.01,f:(u)=>{const e=easeOut(u);return {p:V(PEN.x+lerp(3.2,1.2,e),lerp(2.8,3.3,e),PEN.z+lerp(14,8.6,e)),l:V(PEN.x,lerp(3.6,4.0,e),PEN.z-0.6),fov:40,sun:[PEN.x,PEN.z]}}},
];

/* ---------- teks di layar ---------- */
const $=id=>document.getElementById(id);
function pop(el,t,t0,t1,dy){const a=backOut((t-t0)/0.32);const o=clamp((t-t0)/0.12,0,1)*(1-clamp((t-(t1-0.18))/0.18,0,1));
 el.style.opacity=o;el.style.transform=(el.classList.contains('pill')?'translateX(-50%) ':'')+`translateY(${(1-a)*(dy||60)}px) scale(${0.6+0.4*a})`}
function overlay(t){
 pop($('t0'),t,0.12,1.62,40);pop($('t1'),t,0.28,1.62);pop($('t2'),t,0.44,1.62);
 const w=Math.sin(t*5)*1.5;$('t2').style.transform+=` rotate(${w*0.6}deg)`;
 pop($('e1'),t,6.55,9,80);pop($('e2'),t,6.75,9,80);
 const b=Math.sin((t-7.1)*6)*0.03*clamp(t-7.1,0,1);if(t>7.1){$('e1').style.transform+=` scale(${1+b})`;$('e2').style.transform+=` scale(${1-b})`}
 // kilat putih tipis di tiap pergantian adegan
 let fl=0;[1.6,3.0,4.5,6.0].forEach(c=>{const d=t-c;if(d>=-0.05&&d<0.2)fl=Math.max(fl,d<0?1+d/0.05*1:1-d/0.2)});
 $('flash').style.opacity=0.55*clamp(fl,0,1)}

window.renderFrame=function(f){const t=f/FPS;animate(t);
 const s=SH.find(s=>t>=s.t0&&t<s.t1)||SH[SH.length-1];const c=s.f(clamp((t-s.t0)/(s.t1-s.t0),0,1));
 camera.position.copy(c.p);camera.lookAt(c.l);camera.fov=c.fov;camera.updateProjectionMatrix();aimSun(c.sun[0],c.sun[1]);
 scene.userData.sky.position.copy(camera.position);
 overlay(t);renderer.render(scene,camera)};
// Contoh ini memakai teks HTML di atas kanvas, jadi alat render mengambil tangkapan layar halaman.
window.tangkapLayar=true;
document.fonts.load('900 100px Montserrat').then(()=>{window.renderFrame(0);window.ready=true});
})();
