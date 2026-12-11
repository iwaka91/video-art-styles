/* penduduk desa contoh: petani, ibu membawa bakul, pejalan, sapi, karakter pemandu */
const hat=(R,hd,c)=>{const h=cyl(hd,0.08,0.75,0.36,8,c||0xd7b36a,0,0.84,0)};
const far1=person({shirt:SK,pants:0x5a3d2a,belt:0xa04a2a,extra:(R,t,hd)=>{hat(R,hd);const hoe=R.hoe=grp(R.armR,0,-0.8,0.1);B(hoe,0.1,0.1,1.9,0x8a6a44,0,0,0.6,0.03);B(hoe,0.4,0.5,0.08,0x777777,0,-0.22,1.52,0.03)}});
far1.g.position.set(SAWAH.x+1.5,0,SAWAH.z+0.4);far1.g.rotation.y=0.5;world.add(far1.g);
const far2=person({shirt:0x3f6fae,pants:0x2f2a3e,arms:0x3f6fae,belt:0xc9a058,extra:(R,t,hd)=>{hat(R,hd,0xc9a45a)}});
far2.g.position.set(SAWAH.x-4.5,0,SAWAH.z-1.0);far2.g.rotation.y=0.9;world.add(far2.g);
const wom=person({shirt:0xb84a6a,pants:0x6a3a5a,arms:SK,belt:0xe6c34a,extra:(R,t,hd)=>{B(hd,0.76,0.3,0.7,0x1a1410,0,0.6,-0.04,0.1);const bs=grp(hd,0,0.86,0);cyl(bs,0.55,0.4,0.42,8,0xc9a058,0,0.2,0);B(bs,0.3,0.24,0.3,0x5cbf52,0,0.5,0,0.08);B(bs,0.24,0.2,0.24,0xff9a3a,0.2,0.48,0.12,0.06)}});
world.add(wom.g);
const walk2=person({shirt:0x2f8a6a,pants:0x3a2f2a,arms:0x2f8a6a,extra:(R,t,hd)=>{B(hd,0.76,0.2,0.7,0x7a3a2a,0,0.64,0,0.05)}});world.add(walk2.g);
const cw=cow();world.add(cw.g);
// karakter pemandu (slot karakter): Si Bulat balok
const kar=siBulat();world.add(kar.g);const TP={x:5,z:8};kar.g.position.set(TP.x,0,TP.z);

