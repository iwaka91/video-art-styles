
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

