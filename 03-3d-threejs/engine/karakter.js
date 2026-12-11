/* ===== Si Bulat edisi three.js (r128) =====
   Karakter contoh generik (MIT), memenuhi kontrak slot 3D di _umum/KARAKTER.md.
   Ganti isi buatKarakter() untuk memasang karakter Anda sendiri; pertahankan hasilnya.
   const k = buatKarakter();  world.add(k.root);  k.root.position.set(x, y, z);
   k.perbarui({t, pose, jaw, blink, wave})   pose: 'sapa' | 'tunjuk' | 'pikir' | 'senang'; jaw 0..1; blink 0..1; wave -1..1
   Tinggi tokoh ±1 satuan (alas di y=0). Butuh three.js; memakai rimify() dari human.js bila ada. */
function buatKarakter(){
 const mat=(hex,o)=>{const m=new THREE.MeshStandardMaterial(Object.assign({color:new THREE.Color(hex).convertSRGBToLinear(),roughness:0.55,metalness:0},o||{}));if(typeof rimify==='function')rimify(m,0.6);return m};
 const bola=(r,sx,sy,sz,m)=>{const g=new THREE.SphereGeometry(r,28,20);const me=new THREE.Mesh(g,m);me.scale.set(sx,sy,sz);me.castShadow=true;me.receiveShadow=true;return me};
 const root=new THREE.Group(),badan=new THREE.Group();root.add(badan);
 const TS=mat(0x2bb3a3),KR=mat(0xfff1d6),JG=mat(0xf59e3b),HT=mat(0x1d1f2b,{roughness:0.3}),PT=mat(0xffffff,{emissive:new THREE.Color(0.6,0.6,0.6)}),
  PP=mat(0xff8fa3),MR=mat(0x7a2333),DN=mat(0x7cc24a);
 // kaki
 for(const x of [-0.1,0.1]){const k=bola(0.09,1,0.45,1.3,JG);k.position.set(x,0.04,0.03);root.add(k)}
 // badan dan perut
 const b=bola(0.3,1,1.32,0.9,TS);b.position.y=0.46;badan.add(b);
 const p=bola(0.2,1,1.2,0.5,KR);p.position.set(0,0.36,0.17);badan.add(p);
 // mata (dua set: terbuka dan tertutup)
 const mata=[],tutup=[];
 for(const x of [-0.095,0.095]){
  const m=bola(0.055,1,1.15,0.6,HT);m.position.set(x,0.62,0.235);badan.add(m);mata.push(m);
  const k=bola(0.018,1,1,0.6,PT);k.position.set(x+0.018,0.645,0.27);badan.add(k);mata.push(k);
  const tt=bola(0.052,1,0.25,0.5,HT);tt.position.set(x,0.61,0.24);tt.visible=false;badan.add(tt);tutup.push(tt);
 }
 for(const x of [-0.17,0.17]){const c=bola(0.04,1,0.6,0.3,PP);c.position.set(x,0.53,0.22);badan.add(c)}
 // mulut: rongga yang membesar saat bicara
 const mulut=bola(0.05,1,0.35,0.4,MR);mulut.position.set(0,0.52,0.26);badan.add(mulut);
 // daun di puncak
 const daun=new THREE.Group();daun.position.set(0,0.85,0);daun.rotation.z=-0.6;badan.add(daun);
 const dn=bola(0.08,1.6,0.6,0.35,DN);dn.position.set(0.1,0.06,0);daun.add(dn);
 // lengan berporos di bahu
 const lengan=(x)=>{const g=new THREE.Group();g.position.set(x,0.5,0);badan.add(g);
  const a=new THREE.Mesh(new THREE.CylinderGeometry(0.035,0.04,0.2,12),mat(0x21998b));a.position.y=-0.1;a.castShadow=true;g.add(a);
  const h=bola(0.05,1,1,1,TS);h.position.y=-0.21;g.add(h);return g};
 const lk=lengan(-0.29),lka=lengan(0.29);
 const POSE={sapa:[0.35,2.4],tunjuk:[0.35,1.45],pikir:[0.35,2.75],senang:[-2.4,2.4]};
 return {root,perbarui({t=0,pose='sapa',jaw=0,blink=0,wave=0}={}){
  const [a1,a2]=POSE[pose]||POSE.sapa;
  lk.rotation.z=-a1;lka.rotation.z=a2+wave*0.35;
  const br=Math.sin(t*3.2);badan.scale.set(1+0.006*br,1+0.016*br,1);
  daun.rotation.z=-0.6+br*0.05;
  const m=Math.max(0,Math.min(1,jaw));mulut.scale.set(1,0.25+1.1*m,0.4);
  mata.forEach(x=>x.visible=blink<0.5);tutup.forEach(x=>x.visible=blink>=0.5);
 }};
}
