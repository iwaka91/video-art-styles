/* pendopo raja */
const PEN={x:26,z:-14};
const pen=grp(world,PEN.x,0,PEN.z);
{const St=0xa39d90,Rd=0x9e2b25,Rf=0x6b3b2a;
 B(pen,11,1.0,9,St,0,0.5,0,0.1);for(let i=0;i<3;i++)B(pen,3,0.33,0.8,St,0,0.17+i*0.33,5.2-i*0.4,0.04);
 for(const sx of[-1,1])for(const sz of[-1,1])B(pen,0.55,7.0,0.55,Rd,sx*4.6,4.5,sz*3.6,0.08);
 B(pen,11.4,0.6,9.4,Rf,0,8.2,0,0.1);B(pen,8.4,1.2,7,0x7d4632,0,9.1,0,0.12);B(pen,5,1.1,4,Rf,0,10.2,0,0.12);B(pen,2,0.9,1.6,0x7d4632,0,11.1,0,0.1);B(pen,0.5,0.8,0.5,0xf2c23a,0,11.9,0,0.06);
 // singgasana
 const G={metalness:0.1,roughness:0.35};
 B(pen,2.4,0.9,1.8,0xf0b832,0,1.45,-0.6,0.1,G);B(pen,2.0,0.25,1.5,0xb3202a,0,1.98,-0.55,0.06);
 B(pen,2.4,3.0,0.4,0xf0b832,0,2.6,-1.4,0.1,G);B(pen,1.4,0.9,0.42,0xf0b832,0,4.4,-1.4,0.18,G);B(pen,1.8,2.4,0.1,0xb3202a,0,2.7,-1.18,0.03);
 B(pen,0.4,1.0,1.6,0xf0b832,-1.3,2.3,-0.6,0.08,G);B(pen,0.4,1.0,1.6,0xf0b832,1.3,2.3,-0.6,0.08,G);
 // payung kebesaran
 for(const sx of[-1,1]){cyl(pen,0.07,0.07,5,6,0x8a6a2a,sx*2.6,3.5,-1.0);const u=cyl(pen,0.05,1.5,0.7,8,0xf2c23a,sx*2.6,6.1,-1.0,G);B(pen,0.3,0.3,0.3,0xf2c23a,sx*2.6,6.55,-1.0,0.08,G);cyl(pen,1.5,1.52,0.25,8,0xb3202a,sx*2.6,5.65,-1.0)}
}
const king=person({shirt:0x8e1f2a,pants:0x6e1620,feet:0xf0b832,arms:SK,belt:0xf2c23a,face:'king',extra:(R,tor,hd)=>{const G={metalness:0.1,roughness:0.35};
 B(tor,1.04,0.3,0.56,0xf2c23a,0,0.92,0,0.06,G);B(tor,0.7,0.26,0.1,0xf2c23a,0,0.66,0.27,0.05,G);
 B(R.armL,0.5,0.14,0.52,0xf2c23a,0,-0.1,0,0.04,G);B(R.armR,0.5,0.14,0.52,0xf2c23a,0,-0.1,0,0.04,G);
 B(hd,0.78,0.22,0.72,0xf2c23a,0,0.72,0,0.06,G);B(hd,0.6,0.3,0.56,0xf2c23a,0,0.96,0,0.08,G);B(hd,0.42,0.3,0.4,0xf2c23a,0,1.22,0,0.08,G);B(hd,0.22,0.34,0.22,0xf2c23a,0,1.5,0,0.06,G);
 B(hd,0.16,0.16,0.16,0xd83a3a,0,0.74,0.36,0.04,{roughness:0.2});
 B(hd,0.08,0.24,0.08,0xf2c23a,-0.4,0.18,0.05,0.03,G);B(hd,0.08,0.24,0.08,0xf2c23a,0.4,0.18,0.05,0.03,G);
 B(hd,0.74,0.36,0.62,0x1a1410,0,0.62,-0.06,0.1); // rambut
 const cape=B(tor,1.3,1.9,0.1,0xb3202a,0,0.1,-0.34,0.04);}});
king.g.position.set(PEN.x,1.0,PEN.z-0.55);pen.parent.add(king.g);king.g.position.y=1.98-0.98+0.0;king.g.position.set(PEN.x,1.1,PEN.z-0.45);
king.legL.rotation.x=-Math.PI/2;king.legR.rotation.x=-Math.PI/2;king.hip.position.y=0.95;

