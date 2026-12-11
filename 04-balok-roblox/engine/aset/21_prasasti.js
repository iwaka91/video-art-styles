/* Episode 2: prasasti (Ciaruteun bertelapak kaki, Tugu), busur (satuan panjang prasasti), cakra Wisnu.
   Butuh 00_inti.js (B, grp, cyl, canvasTex, decal, mat, col, rng). */
function telapak(g,cx,cy,s,kiri){ // telapak kaki, ujung jari ke atas; kiri=true: jempol di sisi kanan (dalam)
 g.beginPath();g.ellipse(cx,cy+s*0.35,s*0.4,s*0.78,0,0,7);g.fill();
 const T=[[0.3,-0.64,0.17],[0.08,-0.74,0.14],[-0.12,-0.7,0.13],[-0.29,-0.62,0.12],[-0.43,-0.47,0.1]];
 T.forEach(t=>{const dx=kiri?t[0]:-t[0];g.beginPath();g.ellipse(cx+dx*s*1.05,cy+t[1]*s,t[2]*s,t[2]*s*1.15,0,0,7);g.fill()})}
function aksara(g,x,y,w,h,seed,n){ // deretan huruf bergaya Pallawa (hanya hiasan, sengaja tidak menyerupai huruf Latin)
 const r=rng(seed);const cw=w/n;g.lineWidth=5;g.lineCap='round';g.lineJoin='round';
 for(let i=0;i<n;i++){const x0=x+i*cw+cw*0.15,x1=x+(i+1)*cw-cw*0.15,cx=(x0+x1)/2,rr=(x1-x0)*0.32;g.beginPath();
  const k=Math.floor(r()*5);
  if(k==0){g.arc(cx,y+h*0.4,rr,0,7);g.moveTo(cx+rr*0.6,y+h*0.62);g.quadraticCurveTo(cx+rr*1.2,y+h*1.05,cx-rr*0.4,y+h)}
  else if(k==1){g.arc(cx,y+h*0.3,rr,Math.PI,0);g.arc(cx,y+h*0.72,rr,Math.PI,0)}
  else if(k==2){g.arc(cx-rr*0.2,y+h*0.55,rr,Math.PI*0.7,Math.PI*2.1);g.moveTo(cx+rr*0.7,y+h*0.12);g.lineTo(cx+rr*0.75,y+h*0.16)}
  else if(k==3){g.moveTo(x0,y+h*0.25);g.lineTo(cx,y+h*0.85);g.lineTo(cx+rr*0.2,y+h*0.3);g.quadraticCurveTo(x1,y+h*0.1,x1,y+h*0.7)}
  else{g.arc(cx,y+h*0.58,rr*0.8,0,7);g.moveTo(x0,y+h*0.58);g.lineTo(x1,y+h*0.58)}
  g.stroke()}}
/* batu Ciaruteun: tapak kaki di permukaan miring menghadap +z. Hasil: g, ukir (tapak berukir), glow (tapak emas, opacity digerakkan adegan) */
function batuCiaruteun(par,x,z){const g=grp(par,x,0,z);const A=0x8d8a82,A2=0x77746c,A3=0x9b978e;const R={g};
 B(g,6.4,2.2,4.8,A2,0,1.1,0,0.5);B(g,2.2,1.1,2.4,A2,3.4,0.55,2.4,0.4);B(g,2.0,0.9,1.7,A,-3.5,0.45,2.6,0.4);B(g,2.6,1.4,2.0,A3,-1.6,2.2,-2.0,0.4);
 const sl=R.slab=grp(g,0,2.45,0);sl.rotation.x=0.3;B(sl,5.4,0.5,3.8,A,0,0,0,0.12);
 const mk=(draw,o)=>{const t=canvasTex(640,440,draw);const m=new THREE.Mesh(new THREE.PlaneGeometry(5.0,3.44),new THREE.MeshStandardMaterial(Object.assign({map:t,transparent:true,roughness:0.8,polygonOffset:true,polygonOffsetFactor:-2,depthWrite:false},o||{})));m.rotation.x=-Math.PI/2;m.position.y=0.27;sl.add(m);return m};
 R.ukir=mk((c,w,h)=>{c.fillStyle='rgba(255,255,255,0.28)';telapak(c,243+4,250+4,110,true);telapak(c,397+4,250+4,110,false);
  c.fillStyle='rgba(38,30,26,0.88)';telapak(c,243,250,110,true);telapak(c,397,250,110,false);
  c.strokeStyle='rgba(38,30,26,0.8)';aksara(c,60,34,520,40,5,13);aksara(c,60,388,520,36,8,13);
  c.strokeStyle='rgba(38,30,26,0.8)';c.lineWidth=5;c.beginPath();c.arc(64,214,16,0,7);c.moveTo(64,230);c.lineTo(64,262);c.stroke()});
 R.glow=mk((c,w,h)=>{c.fillStyle='#ffd23f';c.shadowColor='#ffb21f';c.shadowBlur=26;telapak(c,243,250,110,true);telapak(c,397,250,110,false)},{emissive:col(0xffa51a),emissiveIntensity:1.1,blending:THREE.AdditiveBlending});
 R.glow.position.y=0.29;R.ukir.material.opacity=0;R.glow.material.opacity=0;
 return R}
/* tinggi permukaan batu Ciaruteun di titik (0,dz) relatif pusat batu */
const slabY=dz=>2.45+0.27*Math.cos(0.3)-dz*Math.sin(0.3);
/* batu Tugu: batu tegak dengan baris aksara di muka depan */
function batuTugu(par,x,z){const g=grp(par,x,0,z);const A=0x8a867e,A2=0x74716a,A3=0x9d998f;
 B(g,4.2,1.4,3.2,A2,0,0.7,0,0.45);B(g,3.4,3.6,2.6,A,0,3.0,0,0.5);B(g,2.4,1.8,2.0,A3,0.1,5.4,0,0.45);B(g,0.9,0.7,0.9,A2,2.6,0.35,1.9,0.3);B(g,1.2,0.8,1.0,A2,-2.5,0.4,1.7,0.3);
 const tex=canvasTex(512,640,(c)=>{c.strokeStyle='rgba(38,30,26,0.82)';for(let i=0;i<9;i++)aksara(c,34,30+i*66,444,46,20+i,11)});
 decal(g,tex,2.3,2.9,0,3.0,1.31,0);return g}
/* busur: satuan panjang di prasasti. Tinggi ±3,7 satuan pada s=1 */
function busur(par,x,y,z,s){const g=grp(par,x,y,z);g.scale.setScalar(s||1);const W=0x8a5a2b;
 for(let i=0;i<9;i++){const a=(i/8-0.5)*2*1.15;const b=B(g,0.2,0.66,0.2,W,Math.cos(a)*1.5-1.2,Math.sin(a)*1.5,0,0.06);b.rotation.z=a}
 const ex=Math.cos(1.15)*1.5-1.2;B(g,0.04,2.72,0.04,0xe9e2d0,ex,0,0,0.01);
 B(g,0.07,0.07,3.0,0xb08a58,0.1,0,0,0.02);B(g,0.2,0.2,0.4,0x888888,0.1,0,1.6,0.05);
 return g}
/* cakra Wisnu emas (menghadap +z). Hasil: g, sp (bagian yang berputar, rotation.z) */
function cakra(par,x,y,z,s){const g=grp(par,x,y,z);g.scale.setScalar(s||1);const G={metalness:0.2,roughness:0.3,emissive:col(0xffa51a),emissiveIntensity:0.8};
 const sp=grp(g,0,0,0);for(let i=0;i<16;i++){const a=i/16*Math.PI*2;const b=B(sp,0.8,0.55,0.3,0xf2c23a,Math.cos(a)*2.0,Math.sin(a)*2.0,0,0.08,G);b.rotation.z=a+Math.PI/2}
 for(let i=0;i<4;i++){const b=B(sp,0.2,3.6,0.22,0xf7d25a,0,0,0,0.06,G);b.rotation.z=i*Math.PI/4}
 B(sp,0.9,0.9,0.4,0xf2c23a,0,0,0,0.2,G);B(sp,0.4,0.4,0.5,0xd83a3a,0,0,0.05,0.1,{roughness:0.2});
 return {g,sp}}
