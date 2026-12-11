/* Episode 2: saluran Gomati yang digali (tumbuh dari ujung dekat), penggali, rumah panggung, petak sawah, perahu.
   Butuh 00_inti.js, 01_orang.js, 20_dunia_hutan.js (airTex, WATER). */
/* saluran sepanjang sumbu x lokal, tumbuh dari x=-len/2. R.set(frac) mengatur panjang air, tebing, dan gundukan tanah galian */
function salur(par,x,z,len,wid,ry){const g=grp(par,x,0,z);g.rotation.y=ry||0;
 const tex=airTex('#3f8fd0','#a8dcf7',21);
 const water=new THREE.Mesh(new THREE.BoxGeometry(1,0.12,wid),new THREE.MeshStandardMaterial({map:tex,roughness:0.25,metalness:0.05}));water.position.y=0.07;water.receiveShadow=true;g.add(water);
 const bl=B(g,1,0.5,0.7,0x8a6a44,0,0.25,wid/2+0.2,0.1),br=B(g,1,0.5,0.7,0x8a6a44,0,0.25,-wid/2-0.2,0.1);
 const R={g,water,len,wid,frac:0,mounds:[]};const r=rng(4);
 for(let i=0;i<44;i++){const mx=-len/2+2+i*(len-4)/43,side=i%2?1:-1;const m=B(g,1.8+r()*0.8,0.9+r()*0.5,1.4+r()*0.6,[0x7a5a36,0x8a6a44,0x6d4f2e][i%3],mx,0.4,side*(wid/2+2.5+r()*0.5),0.3);R.mounds.push({m,x:mx})}
 R.set=function(f){f=clamp(f,0,1);R.frac=f;const L=Math.max(0.01,len*f);const cx=-len/2+L/2;
  [water,bl,br].forEach(m=>{m.scale.x=L;m.position.x=cx;m.visible=f>0.001});tex.repeat.set(L/8,wid/8);
  R.mounds.forEach(o=>{const s=clamp((-len/2+L-o.x)/4,0,1);o.m.scale.setScalar(Math.max(0.001,s));o.m.visible=s>0.001})};
 WATER.push({tex,sp:0.3});R.set(0);return R}
/* penggali bercaping dengan cangkul */
function penggali(par,x,z,ry,shirt){const R=person({shirt:shirt||SK,pants:0x5a3d2a,belt:0xa04a2a,extra:(R,t,hd)=>{cyl(hd,0.08,0.75,0.36,8,0xd7b36a,0,0.84,0);
 const hoe=R.hoe=grp(R.armR,0,-0.8,0.1);B(hoe,0.1,0.1,1.9,0x8a6a44,0,0,0.6,0.03);B(hoe,0.4,0.5,0.08,0x777777,0,-0.22,1.52,0.03)}});
 R.g.position.set(x,0,z);R.g.rotation.y=ry||0;par.add(R.g);return R}
function cangkul(R,t,ph){const c=((t*1.6)+ph)%1;const sw=c<0.55?ease(c/0.55):1-easeOut((c-0.55)/0.45);
 R.armR.rotation.set(-2.6+sw*2.2,0,0);R.armL.rotation.set(-2.4+sw*2.1,0,0.25);R.torso.rotation.set(0.1+sw*0.35,0,0);R.head.rotation.set(0.1,0,0);R.legL.rotation.x=0;R.legR.rotation.x=0}
/* rumah panggung (balok) */
function rumahPanggung(par,x,z,ry){const c=grp(par,x,0,z);c.rotation.y=ry||0;const Wd=0xa26b3c,Wd2=0x8a5530,Rf=0xc9a058;
 for(const sx of[-1,1])for(const sz of[-1,1])B(c,0.3,1.6,0.3,Wd2,sx*2,0.8,sz*1.6,0.05);
 B(c,4.8,0.3,4,Wd2,0,1.7,0,0.06);B(c,4.2,2.2,3.4,Wd,0,2.95,0,0.08);B(c,1,1.5,0.1,0x4a3020,0,2.6,1.72,0.03);
 const r1=B(c,5.4,0.25,3.1,Rf,0,4.75,-1.0,0.08);r1.rotation.x=-0.72;const r2=B(c,5.4,0.25,3.1,Rf,0,4.75,1.0,0.08);r2.rotation.x=0.72;
 B(c,5.4,0.3,0.4,0xb38a45,0,5.75,0,0.08);
 for(let i=0;i<4;i++)B(c,1.2,0.18,0.5,Wd2,0,0.2+i*0.38,2.9-i*0.35,0.03);return c}
/* petak sawah: R.set(v) v=0 kering, v=1 berair dan padi tumbuh */
function petakSawah(par,x,z,w,d){const R={};const g=R.g=grp(par,x,0,z);
 const wm=R.wm=new THREE.Mesh(new THREE.BoxGeometry(w,0.1,d),new THREE.MeshStandardMaterial({color:col(0x7a5a36),roughness:0.5}));wm.position.y=0.06;wm.receiveShadow=true;g.add(wm);
 B(g,w+0.5,0.32,0.4,0x8c6a3e,0,0.16,-d/2-0.1,0.06);B(g,w+0.5,0.32,0.4,0x8c6a3e,0,0.16,d/2+0.1,0.06);B(g,0.4,0.32,d,0x8c6a3e,-w/2-0.1,0.16,0,0.06);B(g,0.4,0.32,d,0x8c6a3e,w/2+0.1,0.16,0,0.06);
 const nx=Math.floor(w/0.7),nz=Math.floor(d/0.7);const im=R.im=new THREE.InstancedMesh(rb(0.22,0.6,0.22,0.06),mat(0x58b83f),nx*nz);
 const M=new THREE.Matrix4(),r=rng(5);R.pos=[];for(let a=0;a<nx;a++)for(let b=0;b<nz;b++)R.pos.push([-w/2+0.5+a*0.7,-d/2+0.5+b*0.7,0.7+r()*0.5,r()*1.5]);
 im.castShadow=true;g.add(im);const c0=col(0x7a5a36),c1=col(0x5fa8d0);
 R.set=function(v){wm.material.color.copy(c0).lerp(c1,clamp(v*2,0,1));const s=clamp((v-0.3)/0.7,0,1);
  R.pos.forEach((p,i)=>{M.compose(new THREE.Vector3(p[0],0.3*p[2]*s+0.02,p[1]),new THREE.Quaternion().setFromEuler(new THREE.Euler(0,p[3],0)),new THREE.Vector3(1,Math.max(0.01,p[2]*s),1));im.setMatrixAt(i,M)});im.instanceMatrix.needsUpdate=true};
 R.set(0);return R}
/* perahu layar balok; layar = warna layar, bendera = warna bendera kecil di puncak tiang (opsional) */
function perahu(par,x,z,layar,bendera){const R={};const g=R.g=grp(par,x,0,z);const W=0x8b5a2b,W2=0x6f4520;
 B(g,4.6,0.7,1.7,W,0,0.55,0,0.3);B(g,0.9,1.0,1.5,W2,2.35,0.9,0,0.2);B(g,0.9,1.0,1.5,W2,-2.35,0.9,0,0.2);
 B(g,3.6,0.2,1.3,0xb08a58,0,0.95,0,0.06);cyl(g,0.09,0.09,4.0,6,0x6f4520,0,2.95,0);
 const sl=R.sail=grp(g,0,2.1,0);B(sl,2.1,2.6,0.08,layar||0xf1e8d4,0.1,1.3,0.05,0.04);
 B(g,0.9,0.7,0.9,0xc9a45a,-0.9,1.4,0.1,0.08);B(g,0.8,0.6,0.8,0xa04a2a,0.6,1.35,-0.2,0.08);B(g,0.7,0.6,0.7,0x5cbf52,0.1,1.3,0.4,0.08);
 if(bendera)B(g,0.9,0.55,0.06,bendera,0.55,4.7,0,0.03);
 return R}
/* tiang bendera dengan kain bertulisan; R.cl.position.y = tinggi kain (naik-turun) */
function bendera(par,x,z,teks,c1,c2){const R={};const g=R.g=grp(par,x,0,z);cyl(g,0.12,0.14,9,8,0x6f4520,0,4.5,0);B(g,0.4,0.4,0.4,0xf2c23a,0,9.2,0,0.1);
 const tex=canvasTex(512,320,(c,w,h)=>{c.fillStyle=c1;c.fillRect(0,0,w,h);c.fillStyle=c2;c.fillRect(0,0,w,30);c.fillRect(0,h-30,w,30);let fs=104;c.font='900 '+fs+'px Montserrat';while(c.measureText(teks).width>w-50){fs-=4;c.font='900 '+fs+'px Montserrat'}
  c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.fillText(teks,w/2,h/2+4)});
 const sm=()=>new THREE.MeshStandardMaterial({map:tex,roughness:0.8});const gm=mat(0x888888);
 const cl=R.cl=grp(g,0,7.4,0);const m=new THREE.Mesh(new THREE.BoxGeometry(3.4,2.1,0.1),[gm,gm,gm,gm,sm(),sm()]);m.position.set(1.8,0,0);m.castShadow=true;cl.add(m);return R}
/* tokoh raja berhias (mahkota, ikat dada, jubah) dengan warna sendiri. o: shirt,pants,cape,crown,hair,beard,face */
function tokohRaja(o){const G={metalness:0.1,roughness:0.35};const cr=o.crown||0xf2c23a;
 return person({shirt:o.shirt,pants:o.pants,feet:0xf0b832,arms:SK,belt:0xf2c23a,face:o.face||'king',extra:(R,tor,hd)=>{
  B(tor,1.04,0.3,0.56,0xf2c23a,0,0.92,0,0.06,G);B(tor,0.7,0.26,0.1,0xf2c23a,0,0.66,0.27,0.05,G);
  B(R.armL,0.5,0.14,0.52,0xf2c23a,0,-0.1,0,0.04,G);B(R.armR,0.5,0.14,0.52,0xf2c23a,0,-0.1,0,0.04,G);
  B(hd,0.78,0.22,0.72,cr,0,0.72,0,0.06,G);B(hd,0.6,0.3,0.56,cr,0,0.96,0,0.08,G);B(hd,0.42,0.3,0.4,cr,0,1.22,0,0.08,G);B(hd,0.22,0.34,0.22,cr,0,1.5,0,0.06,G);
  B(hd,0.16,0.16,0.16,0xd83a3a,0,0.74,0.36,0.04,{roughness:0.2});
  B(hd,0.74,0.36,0.62,o.hair||0x1a1410,0,0.62,-0.06,0.1);
  if(o.beard)B(hd,0.5,0.3,0.14,o.beard,0,0.04,0.36,0.06);
  B(tor,1.3,1.9,0.1,o.cape,0,0.1,-0.34,0.04)}})}
