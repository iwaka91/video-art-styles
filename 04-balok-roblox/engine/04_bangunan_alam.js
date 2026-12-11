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

