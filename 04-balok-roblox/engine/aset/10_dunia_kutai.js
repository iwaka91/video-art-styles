/* Aset baru Episode 1 (Kutai): dunia tepi Sungai Mahakam, rumah panggung, pohon, awan, perahu, yupa,
   tiga raja, brahmana, prajurit, api suci, blok tanda tanya. Butuh 00_inti, 01_orang, 02_karakter, 03_sapi (Episode0). */
const world=grp(scene);
/* tanah kotak-kotak */
{const gt=canvasTex(512,512,(c)=>{const r=rng(3);for(let i=0;i<8;i++)for(let j=0;j<8;j++){const v=r();c.fillStyle=`hsl(${98+v*10},${48+v*8}%,${44+v*6}%)`;c.fillRect(i*64,j*64,64,64)}
 c.strokeStyle='rgba(30,70,20,.18)';c.lineWidth=3;for(let i=0;i<=8;i++){c.beginPath();c.moveTo(i*64,0);c.lineTo(i*64,512);c.moveTo(0,i*64);c.lineTo(512,i*64);c.stroke()}});
 gt.wrapS=gt.wrapT=THREE.RepeatWrapping;gt.repeat.set(60,60);
 const m=new THREE.Mesh(new THREE.PlaneGeometry(480,480),new THREE.MeshStandardMaterial({map:gt,roughness:0.9}));m.rotation.x=-Math.PI/2;m.receiveShadow=true;world.add(m)}
/* Sungai Mahakam (mengalir pada sumbu x) */
const rivTex=canvasTex(512,512,(c)=>{c.fillStyle='#3f93d6';c.fillRect(0,0,512,512);const r=rng(11);
 for(let i=0;i<46;i++){const x=r()*512,y=r()*512,w=40+r()*80;c.fillStyle=i%2?'rgba(255,255,255,.30)':'rgba(20,70,140,.28)';c.fillRect(x,y,w,10)}});
rivTex.wrapS=rivTex.wrapT=THREE.RepeatWrapping;rivTex.repeat.set(14,3);
{const m=new THREE.Mesh(new THREE.PlaneGeometry(300,14),new THREE.MeshStandardMaterial({map:rivTex,roughness:0.25,metalness:0.05}));m.rotation.x=-Math.PI/2;m.position.set(0,0.06,3);m.receiveShadow=true;world.add(m)}
B(world,300,0.12,2.2,0xdcc88e,0,0.05,-5.1,0.04);B(world,300,0.12,2.2,0xdcc88e,0,0.05,11.1,0.04);
/* halaman upacara */
B(world,46,0.12,24,0xcdb27c,0,0.06,-20,0.05);
for(let i=-5;i<=5;i++)B(world,2,0.14,2,i%2?0xc2a56c:0xd6bd8a,i*4,0.07,-8.6,0.03);
/* rumah panggung */
const HS=[];
function house(x,z,ry){const c=grp(world,x,0,z);HS.push(c);c.rotation.y=ry||0;const Wd=0xa26b3c,Wd2=0x8a5530,Rf=0xc9a058;
 for(const sx of[-1,1])for(const sz of[-1,1])B(c,0.3,1.6,0.3,Wd2,sx*2,0.8,sz*1.6,0.05);
 B(c,4.8,0.3,4,Wd2,0,1.7,0,0.06);B(c,4.2,2.2,3.4,Wd,0,2.95,0,0.08);B(c,1,1.5,0.1,0x4a3020,0,2.6,1.72,0.03);
 const r1=B(c,5.4,0.25,3.1,Rf,0,4.75,-1.0,0.08);r1.rotation.x=-0.72;const r2=B(c,5.4,0.25,3.1,Rf,0,4.75,1.0,0.08);r2.rotation.x=0.72;
 B(c,5.4,0.3,0.4,0xb38a45,0,5.75,0,0.08);
 for(let i=0;i<4;i++)B(c,1.2,0.18,0.5,Wd2,0,0.2+i*0.38,2.9-i*0.35,0.03)}
house(-6.5,-6.2,0.2);house(7.2,-6.4,-0.2);house(-17,-9,0.1);house(18,-10,-0.1);house(-28,-12,0.3);house(29,-12,-0.3);
/* pohon */
function palm(x,z,h,r0){const c=grp(world,x,0,z);const r=rng(r0);let px=0,pz=0;const n=Math.round(h/0.7);
 for(let i=0;i<n;i++){B(c,0.42,0.72,0.42,i%2?0x8a6a44:0x7a5c3a,px,0.36+i*0.7,pz,0.06);px+=0.05}
 const top=grp(c,px,n*0.7,pz);for(let k=0;k<7;k++){const a=k/7*Math.PI*2+r();const l=grp(top,0,0,0);l.rotation.y=a;const f=B(l,0.6,0.16,2.6,k%2?0x3f9a3a:0x4fae45,0,-0.25,1.2,0.06);f.rotation.x=0.35}
 B(top,0.5,0.4,0.5,0x6b8a2a,0,-0.2,0,0.06)}
function tree(x,z,s,r0){const c=grp(world,x,0,z);c.scale.setScalar(s);const r=rng(r0);
 B(c,0.7,2.4,0.7,0x7a5636,0,1.2,0,0.08);const G=[0x4caf48,0x3f9c3f,0x5cbf52];
 B(c,2.8,2.2,2.8,G[0],0,3.4,0,0.25);B(c,2.0,1.6,2.0,G[1],0.9*(r()-.5)*2,4.8,0.6*(r()-.5)*2,0.22);B(c,1.6,1.4,1.6,G[2],-1.1,3.2,0.8,0.2)}
{const sp=[[-22,-38],[-14,-40],[-6,-42],[0,-46],[11,-44],[19,-40],[27,-38],[-30,-36],[34,-33],[-38,-28],[40,-26],[-17,-34],[9,-35],[22,-34],[-26,-30],[30,-30],
 [-20,16],[-10,18],[0,17],[10,19],[20,17],[-30,15],[30,16],[-40,2],[42,2],[-38,-14],[40,-14]];
 sp.forEach((p,i)=>{if(i%3==0)palm(p[0],p[1],4.5+(i%4)*0.7,i);else tree(p[0],p[1],0.9+(i%5)*0.1,i)})}
const clouds=grp(world);{const r=rng(9);for(let i=0;i<9;i++){const c=grp(clouds,-90+i*24+r()*10,48+r()*16,-90-r()*60);for(let k=0;k<4;k++)B(c,6+r()*5,2.4+r()*1.6,4+r()*3,0xffffff,k*3.4-5,r()*1.5,r()*2,0.8,{emissive:col(0x99aabb),roughness:1})}}

/* yupa: tugu batu bertulis huruf bergaya (bukan huruf asli) */
const yupaTex=canvasTex(128,512,(c,w,h)=>{c.strokeStyle='#3b362f';c.lineWidth=5;c.lineCap='round';const r=rng(21);
 for(let row=0;row<12;row++){const y=24+row*40;for(let k=0;k<3;k++){const x=18+k*34;c.beginPath();c.arc(x+8,y,7+r()*4,r()*3,r()*3+3.2);c.moveTo(x,y+12);c.lineTo(x+16,y+12+r()*6);c.moveTo(x+8,y-14);c.lineTo(x+8+r()*8-4,y+18);c.stroke()}}});
function yupa(hh){const R={};const g=R.g=new THREE.Group();const S1=0x9c968c,S2=0x7d786f,S3=0xb2ada2;
 B(g,1.9,0.5,1.7,S2,0,0.25,0,0.1);B(g,1.3,hh,1.0,S1,0,0.5+hh/2,0,0.1);B(g,0.9,0.7,0.7,S3,0,0.5+hh+0.2,0,0.1);B(g,0.4,0.4,0.4,S3,0,0.5+hh+0.7,0,0.08);
 R.script=decal(g,yupaTex,0.98,hh*0.92,0,0.5+hh/2,0.505);R.script.material.emissive=col(0xffcf5a);R.script.material.emissiveIntensity=0;R.hh=hh;return R}

/* tokoh raja Kutai: kud (penguasa lokal), asw (nama Sanskerta), mul (raja termasyhur) */
function rajaKutai(k){const G={metalness:0.1,roughness:0.35};
 if(k==='kud')return person({shirt:0x8a5a34,pants:0x5a3d2a,belt:0xb83a2a,feet:SK,face:'smile',extra:(R,tor,hd)=>{
  B(hd,0.78,0.36,0.68,0x1a1410,0,0.62,-0.06,0.1);B(hd,0.78,0.14,0.7,0xb83a2a,0,0.6,0,0.04);
  for(let i=-1;i<=1;i++)B(hd,0.1,0.55+0.1*(i==0),0.06,i%2?0xffffff:0xe04a3a,i*0.2,0.98,-0.05,0.03);
  const bd=[0xe04a3a,0xf2c23a,0xffffff,0x2f8a6a];for(let i=0;i<7;i++)B(tor,0.12,0.12,0.1,bd[i%4],-0.36+i*0.12,0.88-0.1*Math.abs(i-3)*0.5,0.28,0.03)}});
 if(k==='asw')return person({shirt:0x2f6f9a,pants:0xf3efe4,belt:0xf2c23a,feet:0xf2c23a,face:'king',extra:(R,tor,hd)=>{
  B(tor,1.04,0.26,0.56,0xf2c23a,0,0.92,0,0.06,G);B(hd,0.74,0.36,0.62,0x1a1410,0,0.62,-0.06,0.1);
  B(hd,0.8,0.24,0.72,0x2f9aa6,0,0.74,0,0.07);B(hd,0.56,0.3,0.54,0x2f9aa6,0,0.98,0,0.08);B(hd,0.2,0.2,0.2,0xf2c23a,0,0.76,0.36,0.05,G);
  B(R.armL,0.5,0.14,0.52,0xf2c23a,0,-0.1,0,0.04,G);B(R.armR,0.5,0.14,0.52,0xf2c23a,0,-0.1,0,0.04,G)}});
 return person({shirt:0x8e1f2a,pants:0x6e1620,feet:0xf0b832,belt:0xf2c23a,face:'king',extra:(R,tor,hd)=>{
  B(tor,1.04,0.3,0.56,0xf2c23a,0,0.92,0,0.06,G);B(tor,0.7,0.26,0.1,0xf2c23a,0,0.66,0.27,0.05,G);
  B(R.armL,0.5,0.14,0.52,0xf2c23a,0,-0.1,0,0.04,G);B(R.armR,0.5,0.14,0.52,0xf2c23a,0,-0.1,0,0.04,G);
  B(hd,0.78,0.22,0.72,0xf2c23a,0,0.72,0,0.06,G);B(hd,0.6,0.3,0.56,0xf2c23a,0,0.96,0,0.08,G);B(hd,0.42,0.3,0.4,0xf2c23a,0,1.22,0,0.08,G);B(hd,0.22,0.34,0.22,0xf2c23a,0,1.5,0,0.06,G);
  B(hd,0.16,0.16,0.16,0xd83a3a,0,0.74,0.36,0.04,{roughness:0.2});B(hd,0.74,0.36,0.62,0x1a1410,0,0.62,-0.06,0.1);
  B(tor,1.3,1.9,0.1,0xb3202a,0,0.1,-0.34,0.04)}})}
/* brahmana */
function brahmanaB(sash){return person({shirt:SK,pants:0xf3efe4,feet:SK,face:'closed',extra:(R,tor,hd)=>{
 const th=B(tor,0.08,1.35,0.56,0xf8f6ee,0,0.5,0,0.02);th.rotation.z=0.75;
 const sh=B(tor,0.42,1.3,0.58,sash||0xf08a1c,-0.28,0.55,0,0.05);sh.rotation.z=-0.62;
 B(tor,1.04,0.4,0.56,0xf3efe4,0,0.12,0,0.06);
 B(hd,0.74,0.14,0.68,0x2a2018,0,0.62,0,0.05);B(hd,0.3,0.3,0.3,0x2a2018,0,0.82,-0.12,0.1);
 B(hd,0.44,0.2,0.12,0xeeeeee,0,0.03,0.35,0.06);B(hd,0.16,0.06,0.02,0xd83a3a,0,0.55,0.335,0.01)}})}
/* prajurit Kutai Kartanegara */
function prajurit(){return person({shirt:0x2f7a52,pants:0x2a2a2a,belt:0xf2c23a,feet:0x2a2018,face:'king',extra:(R,tor,hd)=>{
 B(hd,0.82,0.3,0.74,0x8a929a,0,0.7,0,0.08);B(hd,0.16,0.3,0.1,0xd83a3a,0,1.0,0,0.04);
 B(R.armL,0.14,0.95,0.7,0xb84a2a,-0.3,-0.4,0.1,0.04);
 const sp=grp(R.armR,0,-0.8,0.15);sp.rotation.x=0.5;B(sp,0.09,3.2,0.09,0x8a6a44,0,0.5,0,0.03);B(sp,0.2,0.5,0.1,0xc8ccd2,0,2.25,0,0.04)}})}
/* perahu Mahakam */
function perahu(){const R={};const g=R.g=new THREE.Group();const W1=0x9a6a3c,W2=0x7a4f2c;
 B(g,1.9,0.55,5.6,W1,0,0.42,0,0.14);B(g,1.5,0.5,1.3,W1,0,0.78,3.0,0.12).rotation.x=-0.4;B(g,1.5,0.5,1.3,W1,0,0.78,-3.0,0.12).rotation.x=0.4;
 B(g,2.0,0.16,0.5,W2,0,0.72,0.5,0.05);B(g,2.0,0.16,0.5,W2,0,0.72,-1.3,0.05);
 for(const sx of[-1,1])for(const sz of[-1,1])B(g,0.12,1.6,0.12,W2,sx*0.8,1.5,0.4+sz*0.9,0.03);
 B(g,2.2,0.2,2.6,0xc9a058,0,2.4,0.4,0.06);B(g,2.0,0.2,2.4,0xb38a45,0,2.58,0.4,0.06);
 const pd=R.paddler=person({shirt:0xc2542a,pants:0x3a2f2a,face:'smile',extra:(R2,t,hd)=>{cyl(hd,0.08,0.75,0.36,8,0xd7b36a,0,0.84,0);
  const pa=grp(R2.armR,0,-0.8,0.1);B(pa,0.1,0.1,2.6,0x8a6a44,0,0,0.4,0.03);B(pa,0.5,0.06,0.9,0x8a6a44,0,0,1.85,0.03)}});
 pd.g.scale.setScalar(0.85);pd.g.position.set(0,0.35,-1.9);pd.g.rotation.y=0;g.add(pd.g);return R}
/* api suci dan asap */
function apiSuci(x,z){const alt=grp(world,x,0,z);const FIRE=[],SMOKE=[];
 B(alt,1.6,0.9,1.6,0x8f8a80,0,0.45,0,0.1);B(alt,1.2,0.25,1.2,0x6f6a62,0,1.0,0,0.06);
 for(let i=0;i<4;i++){const a=i/4*Math.PI*2+0.4;B(alt,0.22,0.16,0.22,[0xffd23f,0xff6a8a,0xffffff,0xffd23f][i],Math.cos(a)*0.95,0.98,Math.sin(a)*0.95,0.06)}
 for(let i=0;i<7;i++){const m=new THREE.Mesh(rb(0.3,0.3,0.3,0.06),new THREE.MeshStandardMaterial({color:col(i%2?0xffb21f:0xff6a1a),emissive:col(i%2?0xffa51a:0xff4d12),emissiveIntensity:1.4,roughness:1}));alt.add(m);FIRE.push(m)}
 for(let i=0;i<14;i++){const m=new THREE.Mesh(rb(0.4,0.4,0.4,0.1),new THREE.MeshStandardMaterial({color:col(0xd8d8de),transparent:true,opacity:0.6,roughness:1,depthWrite:false}));alt.add(m);SMOKE.push(m)}
 return {g:alt,FIRE,SMOKE,update(t){FIRE.forEach((m,i)=>{const a=i/7*Math.PI*2;const f=0.6+0.4*Math.abs(Math.sin(t*9+i*1.7));m.position.set(Math.cos(a)*0.22*(i%3?1:0),1.2+0.18*f+(i%3==0?0.25:0),Math.sin(a)*0.22*(i%3?1:0));m.scale.setScalar(f*(i%3==0?1.2:0.9));m.rotation.y=t*2+i});
  SMOKE.forEach((m,i)=>{const p=((t*0.42+i/14)%1);m.position.set(Math.sin(p*6+i)*0.35*p,1.6+p*5.5,Math.cos(p*5+i)*0.25*p);m.scale.setScalar(0.35+p*1.1);m.rotation.set(p*2+i,p*3,i);m.material.opacity=0.45*Math.sin(Math.PI*p)})}}}
/* balok tanda tanya (selalu menghadap kamera) */
const qTex=canvasTex(128,128,(c)=>{c.fillStyle='#1b1d3a';c.font='900 104px Montserrat,Arial';c.textAlign='center';c.textBaseline='middle';c.fillText('?',64,70)});
function qblok(){const g=new THREE.Group();B(g,0.9,0.9,0.4,0xffd23f,0,0,0,0.12);decal(g,qTex,0.8,0.8,0,0,0.21);return g}
