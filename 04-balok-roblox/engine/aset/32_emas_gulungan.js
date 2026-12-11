/* Episode 3 (Kalingga): kantong emas bercahaya, gulungan catatan (berita Cina), timbangan keadilan.
   Butuh 00_inti.js. */
/* cahaya lembut (sprite aditif) */
function cahayaTex(hex){return canvasTex(128,128,(c,w,h)=>{const gr=c.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,hex);gr.addColorStop(0.35,hex+'88');gr.addColorStop(1,hex+'00');c.fillStyle=gr;c.fillRect(0,0,w,h)})}
function cahaya(par,hex,s){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:cahayaTex(hex),blending:THREE.AdditiveBlending,depthWrite:false,transparent:true}));sp.scale.setScalar(s);par.add(sp);return sp}

/* kantong emas: R.tip (grup isi, bisa dimiringkan), R.glow, R.kilau[], R.koin[] (koin tumpah, sembunyi di awal) */
function kantongEmas(par,x,z){const R={};const g=R.g=grp(par,x,0,z);const KG=0x9a5528,Kc=0x7d4320,Au={metalness:0.55,roughness:0.25,emissive:col(0x6a4a00)};
 const tp=R.tip=grp(g,0,0,0);
 B(tp,1.1,0.95,1.0,KG,0,0.5,0,0.38);B(tp,0.56,0.3,0.52,Kc,0,1.06,0,0.12);B(tp,0.82,0.26,0.78,KG,0,1.3,0,0.12);
 B(tp,0.62,0.1,0.58,0xf2c23a,0,1.1,0,0.04,Au);
 for(let k=0;k<5;k++){const c=cyl(tp,0.17,0.17,0.06,12,0xf6c838,(k%3-1)*0.2,1.44+(k%2)*0.05,(k>2?0.12:-0.1),Au);c.rotation.set(0.4*(k%2?1:-1),0,0.3*(k-2))}
 decal(tp,canvasTex(128,128,(c)=>{c.fillStyle='#f6c838';c.beginPath();c.arc(64,64,40,0,7);c.fill();c.fillStyle='#9a5528';c.beginPath();c.arc(64,64,24,0,7);c.fill();c.fillStyle='#f6c838';c.fillRect(56,40,16,48)}),0.5,0.5,0,0.55,0.505);
 R.glow=cahaya(g,'#ffd84a',3.4);R.glow.position.y=1.0;
 R.kilau=[];for(let k=0;k<6;k++){const m=B(g,0.12,0.12,0.12,0xfff2a0,0,0,0,0.03,{emissive:col(0xffe070),emissiveIntensity:1.5});m.castShadow=false;R.kilau.push(m)}
 R.koin=[];for(let k=0;k<4;k++){const c=cyl(g,0.17,0.17,0.06,12,0xf6c838,0,0.04,0,Au);c.visible=false;R.koin.push(c)}
 R.update=function(t,on){R.glow.material.opacity=on*(0.75+0.25*Math.sin(t*3));R.glow.scale.setScalar(3.2+0.3*Math.sin(t*2.2));
  R.kilau.forEach((m,i)=>{const a=t*1.3+i*1.05,r=0.9+0.15*Math.sin(t*2+i);m.position.set(Math.cos(a)*r,0.8+0.5*Math.sin(t*1.7+i*2),Math.sin(a)*r);m.rotation.set(t*2+i,t*3,0);const s=on*(0.5+0.5*Math.abs(Math.sin(t*4+i)));m.scale.setScalar(Math.max(0.01,s))})};
 return R}

/* gulungan catatan bergaya Cina: R.set(v) membuka (0 tergulung, 1 terbuka). Goresan hias, bukan tulisan asli. */
function gulungan(par,x,z){const R={};const g=R.g=grp(par,x,0,z);const W=0x6f3a1e;
 // tiang penyangga
 for(const s of[-1,1]){B(g,0.2,4.6,0.2,W,s*1.7,2.3,-0.1,0.05);B(g,0.6,0.16,0.6,W,s*1.7,0.08,-0.1,0.05)}
 B(g,3.8,0.2,0.2,W,0,4.55,-0.1,0.05);
 const top=R.top=grp(g,0,4.25,0);cyl(top,0.11,0.11,3.0,10,0x8a2a1e,0,0,0).rotation.z=Math.PI/2;for(const s of[-1,1])cyl(top,0.14,0.14,0.16,10,0xf2c23a,s*1.56,0,0,GLD).rotation.z=Math.PI/2;
 const tex=canvasTex(256,384,(c,w,h)=>{c.fillStyle='#f3e6c4';c.fillRect(0,0,w,h);c.strokeStyle='#c9a86a';c.lineWidth=6;c.strokeRect(10,10,w-20,h-20);
  c.strokeStyle='#2a2018';c.lineCap='round';const r=rng(33);
  for(let col_=0;col_<5;col_++){const x0=200-col_*40;for(let y=44;y<296;y+=36){const n=3+Math.floor(r()*3);
   for(let k=0;k<n;k++){const ty=r(),ox=(r()-0.5)*14,oy=(r()-0.5)*16;c.lineWidth=4+r()*3;c.beginPath();
    if(ty<0.3){c.moveTo(x0-13+ox*0.3,y+oy);c.quadraticCurveTo(x0,y+oy-4,x0+13,y+oy+3)}
    else if(ty<0.55){c.moveTo(x0+ox,y-14);c.lineTo(x0+ox,y+10);c.lineTo(x0+ox-5,y+6)}
    else if(ty<0.75){c.moveTo(x0+ox+6,y-10);c.quadraticCurveTo(x0+ox,y+2,x0+ox-10,y+12)}
    else if(ty<0.9){c.moveTo(x0+ox-4,y+oy-4);c.quadraticCurveTo(x0+ox+4,y+oy,x0+ox+9,y+oy+10)}
    else{c.arc(x0+ox,y+oy,3,0,7)}c.stroke()}}}
  c.fillStyle='#c8322a';c.fillRect(30,300,46,46);c.fillStyle='#f3e6c4';c.fillRect(40,310,10,10);c.fillRect(56,326,10,10)});
 const pm=new THREE.Mesh(new THREE.PlaneGeometry(2.9,3.6),new THREE.MeshStandardMaterial({map:tex,roughness:0.8,side:THREE.DoubleSide}));
 const kert=R.kert=grp(g,0,4.25,0.01);pm.position.y=-1.8;kert.add(pm);
 const bot=R.bot=grp(g,0,0,0.02);cyl(bot,0.13,0.13,3.1,10,0x8a2a1e,0,0,0).rotation.z=Math.PI/2;for(const s of[-1,1])cyl(bot,0.16,0.16,0.16,10,0xf2c23a,s*1.6,0,0,GLD).rotation.z=Math.PI/2;
 R.set=function(v){const k=Math.max(0.01,v);kert.scale.y=k;bot.position.y=4.25-3.6*k-0.05};R.set(0);return R}

/* timbangan emas: R.set(a) memiringkan lengan (radian), piring tetap tegak */
function timbangan(par,x,z,s){const R={};const g=R.g=grp(par,x,0,z);g.scale.setScalar(s||1);const G=GLD;
 B(g,1.6,0.3,1.0,0x6f3a1e,0,0.15,0,0.08);B(g,1.1,0.25,0.7,EMAS,0,0.42,0,0.06,G);B(g,0.24,3.0,0.24,EMAS,0,2.0,0,0.06,G);B(g,0.4,0.4,0.4,EMAS,0,3.6,0,0.12,G);
 const bm=R.beam=grp(g,0,3.45,0);B(bm,3.4,0.16,0.18,EMAS,0,0,0,0.05,G);
 R.pans=[-1,1].map(sd=>{const p=grp(bm,sd*1.6,0,0);cyl(p,0.02,0.02,1.2,4,0x8a6a2a,0,-0.6,0);const d=cyl(p,0.55,0.4,0.14,14,EMAS,0,-1.22,0,G);return p});
 R.set=function(a){bm.rotation.z=a;R.pans.forEach(p=>p.rotation.z=-a)};R.set(0);return R}
