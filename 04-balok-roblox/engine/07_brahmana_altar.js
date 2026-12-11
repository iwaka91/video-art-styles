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

