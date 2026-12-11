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

