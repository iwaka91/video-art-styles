/* Episode 2 (Tarumanegara): dunia hijau berhutan, air mengalir, pohon, awan.
   Butuh 00_inti.js dan 01_orang.js. Dimuat SEBELUM 06/07 Episode0 karena keduanya memakai `world`.
   Penempatan pohon (sebarPohon) dipanggil dari adegan.js supaya tiap episode mengatur tata letaknya sendiri. */
const world=grp(scene);
const WATER=[]; // air mengalir: {tex, sp}; digeser di adegan lewat tex.offset
{const gt=canvasTex(512,512,(c)=>{const r=rng(3);for(let i=0;i<8;i++)for(let j=0;j<8;j++){const v=r();c.fillStyle=`hsl(${98+v*10},${48+v*8}%,${44+v*6}%)`;c.fillRect(i*64,j*64,64,64)}
 c.strokeStyle='rgba(30,70,20,.18)';c.lineWidth=3;for(let i=0;i<=8;i++){c.beginPath();c.moveTo(i*64,0);c.lineTo(i*64,512);c.moveTo(0,i*64);c.lineTo(512,i*64);c.stroke()}});
 gt.wrapS=gt.wrapT=THREE.RepeatWrapping;gt.repeat.set(60,60);
 const m=new THREE.Mesh(new THREE.PlaneGeometry(600,600),new THREE.MeshStandardMaterial({map:gt,roughness:0.9}));m.rotation.x=-Math.PI/2;m.receiveShadow=true;world.add(m)}

/* tekstur air bergaris riak */
function airTex(base,hi,seed){const t=canvasTex(256,256,(g,w,h)=>{g.fillStyle=base;g.fillRect(0,0,w,h);g.strokeStyle=hi;g.lineWidth=6;g.lineCap='round';const r=rng(seed||11);
 for(let i=0;i<22;i++){const x=r()*w,y=r()*h,l=26+r()*44;for(const dx of[0,-w]){g.beginPath();g.moveTo(x+dx,y);g.quadraticCurveTo(x+dx+l/2,y-7,x+dx+l,y);g.stroke()}}});
 t.wrapS=t.wrapT=THREE.RepeatWrapping;return t}
/* sungai lurus sepanjang sumbu x lokal (ry memutar). o.laut=true: tanpa tebing (hamparan air) */
function sungai(par,x,z,len,wid,ry,o){o=o||{};const g=grp(par,x,0,z);g.rotation.y=ry||0;
 const tex=airTex(o.base||'#3f8fd0',o.hi||'#a8dcf7',o.seed||11);tex.repeat.set(len/8,wid/8);
 const m=new THREE.Mesh(new THREE.BoxGeometry(len,0.12,wid),new THREE.MeshStandardMaterial({map:tex,roughness:0.25,metalness:0.05}));m.position.y=0.07;m.receiveShadow=true;g.add(m);
 if(!o.laut){B(g,len,0.5,0.7,0x8a6a44,0,0.25,wid/2+0.2,0.1);B(g,len,0.5,0.7,0x8a6a44,0,0.25,-wid/2-0.2,0.1)}
 WATER.push({tex,sp:o.sp||0.3});return {g,water:m,tex}}

/* pohon balok */
function palm(x,z,h,r0){const c=grp(world,x,0,z);const r=rng(r0);let px=0,pz=0;const n=Math.round(h/0.7);
 for(let i=0;i<n;i++){B(c,0.42,0.72,0.42,i%2?0x8a6a44:0x7a5c3a,px,0.36+i*0.7,pz,0.06);px+=0.05;}
 const top=grp(c,px,n*0.7,pz);for(let k=0;k<7;k++){const a=k/7*Math.PI*2+r();const l=grp(top,0,0,0);l.rotation.y=a;const f=B(l,0.6,0.16,2.6,k%2?0x3f9a3a:0x4fae45,0,-0.25,1.2,0.06);f.rotation.x=0.35}
 B(top,0.5,0.4,0.5,0x6b8a2a,0,-0.2,0,0.06)}
function tree(x,z,s,r0){const c=grp(world,x,0,z);c.scale.setScalar(s);const r=rng(r0);
 B(c,0.7,2.4,0.7,0x7a5636,0,1.2,0,0.08);const G=[0x4caf48,0x3f9c3f,0x5cbf52];
 B(c,2.8,2.2,2.8,G[0],0,3.4,0,0.25);B(c,2.0,1.6,2.0,G[1],0.9*(r()-.5)*2,4.8,0.6*(r()-.5)*2,0.22);B(c,1.6,1.4,1.6,G[2],-1.1,3.2,0.8,0.2)}
/* menyebar n pohon di kotak [x0,x1]x[z0,z1] selama boleh(x,z) benar */
function sebarPohon(n,seed,boleh,x0,x1,z0,z1){const r=rng(seed);let k=0,g=0;while(k<n&&g++<n*60){const x=x0+r()*(x1-x0),z=z0+r()*(z1-z0);if(!boleh(x,z))continue;
 if(k%3==0)palm(x,z,4.5+r()*2.5,k+1);else tree(x,z,0.9+r()*0.5,k+1);k++}}
/* awan balok */
const clouds=grp(world);{const r=rng(9);for(let i=0;i<14;i++){const c=grp(clouds,-130+i*20+r()*10,48+r()*16,-110-r()*70+(i%3)*60);for(let k=0;k<4;k++)B(c,6+r()*5,2.4+r()*1.6,4+r()*3,0xffffff,k*3.4-5,r()*1.5,r()*2,0.8,{emissive:col(0x99aabb),roughness:1})}}
