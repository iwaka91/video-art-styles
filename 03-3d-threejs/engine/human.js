/* ===== Mesin 3D three.js: manusia purba prosedural =====
   class Human(opsi): tubuh menyatu, wajah berpahat, rambut/janggut, rok kulit, properti (tombak, kapak).
   Opsi utama: s (skala), tone (warna kulit), sex (m/f/c), headScale, skull, face{brow,nose,prog,chin,slope},
   prop, f (frekuensi langkah), ph (fase). Pakai: const h=new Human(o); world.add(h.root); h.update(t);
   rimify(bahan, k) menambah cahaya tepi hangat (RIM). */
const RIM={uSunV:{value:new THREE.Vector3(0,0,1)},uRimCol:{value:new THREE.Color(1.0,0.55,0.28)},uRimK:{value:1.0}};
function rimify(mat,k){
 mat.onBeforeCompile=sh=>{
  sh.uniforms.uSunV=RIM.uSunV;sh.uniforms.uRimCol=RIM.uRimCol;sh.uniforms.uRimK={value:k};
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nuniform vec3 uSunV;uniform vec3 uRimCol;uniform float uRimK;')
   .replace('gl_FragColor = vec4( outgoingLight, diffuseColor.a );',
   'vec3 nn=normalize(normal);float rimF=pow(1.0-clamp(dot(nn,normalize(vViewPosition)),0.0,1.0),2.6);float bk=smoothstep(-0.25,0.7,dot(nn,uSunV));outgoingLight+=uRimCol*rimF*(0.12+0.88*bk)*uRimK;\ngl_FragColor = vec4( outgoingLight, diffuseColor.a );');
 };
 return mat;
}
function noiseTexture(size,seed,scaleA,scaleB){
 const c=document.createElement('canvas');c.width=c.height=size;const x=c.getContext('2d');const id=x.createImageData(size,size);
 for(let j=0;j<size;j++)for(let i=0;i<size;i++){
  const u=i/size,v=j/size;
  // dibuat bisa diulang: noise periodik sederhana
  const a=n2(Math.cos(u*TAU)*scaleA+seed,Math.sin(u*TAU)*scaleA+Math.cos(v*TAU)*scaleA)*0.5+n2(Math.sin(v*TAU)*scaleA+seed*2,Math.cos(v*TAU)*scaleA)*0.5;
  const b=n2(i*scaleB*0.11+seed,j*scaleB*0.11);
  const val=clamp((a*0.55+b*0.45),0,1)*255;
  const o=(j*size+i)*4;id.data[o]=id.data[o+1]=id.data[o+2]=val;id.data[o+3]=255;
 }
 x.putImageData(id,0,0);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t;
}

function headGeo(P){
 const g=new THREE.SphereGeometry(1,64,44);const pa=g.attributes.position;
 const B=[
  [ 0.42,0.30,0.86,0.24,0.15*P.brow],[-0.42,0.30,0.86,0.24,0.15*P.brow],[0,0.33,0.92,0.22,0.12*P.brow],
  [ 0.36,0.13,0.92,0.13,-0.10],[-0.36,0.13,0.92,0.13,-0.10],
  [0,-0.02,1.0,0.14,0.21*P.nose],[0,0.14,0.96,0.12,0.07*P.nose],[0.15,-0.10,0.96,0.09,0.10*P.nose],[-0.15,-0.10,0.96,0.09,0.10*P.nose],
  [0.62,-0.10,0.74,0.22,0.09],[-0.62,-0.10,0.74,0.22,0.09],
  [0,-0.34,0.93,0.22,0.10*P.prog],[0,-0.40,0.99,0.10,0.04],[0,-0.50,0.88,0.10,-0.02],
  [0,-0.72,0.70,0.20,0.075*P.chin],
  [0.72,-0.55,0.30,0.26,0.05],[-0.72,-0.55,0.30,0.26,0.05],
  [0,0.62,0.78,0.35,-0.10*P.slope],
  [0,0.12,-0.92,0.42,0.06*P.occ]
 ];
 const v=new THREE.Vector3();
 for(let i=0;i<pa.count;i++){
  v.fromBufferAttribute(pa,i);let d=0;
  for(const b of B){const dx=v.x-b[0],dy=v.y-b[1],dz=v.z-b[2];d+=b[4]*Math.exp(-(dx*dx+dy*dy+dz*dz)/(2*b[3]*b[3]))}
  const r=1+d;pa.setXYZ(i,v.x*r*P.rx,v.y*r*P.ry,v.z*r*P.rz);
 }
 g.computeVertexNormals();
 const na=g.attributes.normal,W=65,Hh=45;
 for(let j=0;j<Hh;j++){const a=j*W,b=j*W+W-1;const x=(na.getX(a)+na.getX(b))/2,y=(na.getY(a)+na.getY(b))/2,z=(na.getZ(a)+na.getZ(b))/2;na.setXYZ(a,x,y,z);na.setXYZ(b,x,y,z)}
 return g;
}
function hairGeo(P,seed,mode){ // mode: 'cap' | 'beard'
 const g=new THREE.SphereGeometry(1,48,32);const pa=g.attributes.position;const v=new THREE.Vector3();
 for(let i=0;i<pa.count;i++){
  v.fromBufferAttribute(pa,i);
  let vis=false;
  if(mode==='cap'){vis=(v.z>0.3)?(v.y>0.46+0.25*(1-v.z)):(v.y>-0.45+0.5*Math.max(0,Math.abs(v.x)-0.55))}
  else {vis=(v.y<-0.28&&v.z>0.05&&v.y>-0.98);}
  const clump=1+0.05*(n3(v.x*7+seed,v.y*7,v.z*7)-0.5)*2;
  let r=vis?(mode==='cap'?1.075:1.07)*clump:0.82;
  if(mode==='beard'&&vis)r*=1+0.18*(1-v.z)*0.0;
  pa.setXYZ(i,v.x*r*P.rx,v.y*r*P.ry*(mode==='beard'&&vis?1.04:1),v.z*r*P.rz);
 }
 g.computeVertexNormals();return g;
}
function handGeometry(){
 const m=new Merger();const I=M4();const col=[1,1,1];
 m.add(ellipsoid(0.037,0.052,0.016,12,10),compose(0,-0.05,0,0,0,0,1,1,1),col);
 const xs=[-0.026,-0.009,0.009,0.026],ls=[0.9,1.05,1.0,0.85];
 xs.forEach((x,i)=>{const L=ls[i];
  m.add(limbGeo(0.034*L,0.0095,0.0082,0,1,6),compose(x,-0.098,0.002,-0.35,0,0,1,1,1),col);
  m.add(limbGeo(0.028*L,0.0082,0.007,0,1,6),compose(x,-0.098-0.034*L*Math.cos(0.35),0.002+0.034*L*Math.sin(0.35),-1.15,0,0,1,1,1),col);
 });
 m.add(limbGeo(0.035,0.011,0.009,0,1,6),compose(0.036,-0.035,0.004,-0.2,0,-0.75,1,1,1),col);
 m.add(limbGeo(0.028,0.009,0.0075,0,1,6),compose(0.036+0.035*Math.sin(0.75)*0.95,-0.035-0.035*Math.cos(0.75)*0.95,0.012,-0.9,0,-0.45,1,1,1),col);
 return m.build();
}
function footGeometry(){
 const m=new Merger();const col=[1,1,1];
 m.add(ellipsoid(0.044,0.03,0.112,14,10),compose(0,-0.028,0.05,0,0,0,1,1,1),col);
 m.add(ellipsoid(0.034,0.034,0.04,10,8),compose(0,-0.03,-0.045,0,0,0,1,1,1),col);
 m.add(ellipsoid(0.038,0.026,0.04,10,8),compose(0,-0.012,0.0,0,0,0,1,1,1),col);
 [-0.026,-0.013,0.0,0.012,0.022].forEach((x,i)=>{const L=0.022-i*0.0025;m.add(ellipsoid(0.0105+(i==0?0.005:0),0.011,L,8,6),compose(x*1.0,-0.036,0.165-i*0.006,0,0,0,1,1,1),col)});
 return m.build();
}
function torsoGeo(o){
 const hip=o.hip,ch=o.chest,wa=o.waist;
 const pts=[[0.0,-0.08],[0.10*hip,-0.075],[0.15*hip,-0.02],[0.158*hip,0.07],[0.138*hip,0.16],[0.122*wa,0.235],[0.132*wa,0.31],[0.152*ch,0.40],[0.168*ch,0.49],[0.152*ch,0.565],[0.092,0.61],[0.058,0.645],[0.0,0.66]].map(p=>new THREE.Vector2(p[0],p[1]));
 const sp=new THREE.SplineCurve(pts);const P=sp.getPoints(48).map(p=>new THREE.Vector2(Math.max(0,p.x),p.y));
 const g=new THREE.LatheGeometry(P,28);g.scale(1,1,o.depth);return g;
}
function skirtGeo(seed,len){
 const pts=[new THREE.Vector2(0.158,0.02),new THREE.Vector2(0.17,-0.05),new THREE.Vector2(0.19,-0.14),new THREE.Vector2(0.205,-len)];
 const g=new THREE.LatheGeometry(new THREE.SplineCurve(pts).getPoints(12),30);const pa=g.attributes.position;
 for(let i=0;i<pa.count;i++){const x=pa.getX(i),y=pa.getY(i),z=pa.getZ(i);const a=Math.atan2(z,x);
  const k=clamp((0.0-y)/len,0,1);const j=(n2(a*5+seed,seed)-0.5)*0.09*k+(Math.sin(a*11+seed)*0.02*k);
  pa.setXYZ(i,x*(1+0.1*k*Math.sin(a*3+seed)),y+j-0.015*Math.sin(a*2+0.5)*k,z*(1+0.06*k));}
 g.computeVertexNormals();return g;
}

const HAND_G=handGeometry(),FOOT_G=footGeometry();
const SKIN_BUMP=noiseTexture(256,3.3,6,30);

class Human{
 constructor(o){
  this.o=o;this.s=o.s;const s=o.s;
  const tone=o.tone;
  const skin=rimify(new THREE.MeshStandardMaterial({color:new THREE.Color(tone[0],tone[1],tone[2]),roughness:0.62,metalness:0}),0.9);
  const hairM=rimify(new THREE.MeshStandardMaterial({color:new THREE.Color(0.035,0.025,0.02),roughness:0.55,metalness:0}),0.9);
  const hideM=rimify(new THREE.MeshStandardMaterial({color:new THREE.Color(0.2,0.12,0.07),roughness:0.9,metalness:0,side:THREE.DoubleSide,bumpMap:SKIN_BUMP,bumpScale:1.2}),0.7);
  const eyeW=new THREE.MeshStandardMaterial({color:new THREE.Color(0.7,0.62,0.55),roughness:0.35});
  const eyeI=new THREE.MeshStandardMaterial({color:new THREE.Color(0.02,0.012,0.008),roughness:0.2});
  this.mats=[skin,hairM,hideM];
  const R=new THREE.Group();this.root=R;R.scale.setScalar(s);
  const hips=new THREE.Group();R.add(hips);this.hips=hips;
  const mk=(g,m)=>{const me=new THREE.Mesh(g,m);me.castShadow=true;me.receiveShadow=true;return me};
  // panggul & pantat
  const pel=mk(ellipsoid(0.165,0.115,0.125,20,14),skin);pel.position.set(0,-0.01,-0.01);hips.add(pel);
  // tulang belakang & badan
  const spine=new THREE.Group();spine.position.set(0,0.0,0);hips.add(spine);this.spine=spine;
  const tg=torsoGeo({hip:o.hipW,chest:o.chestW,waist:o.waistW,depth:0.66});
  spine.add(mk(tg,skin));
  if(o.sex==='f'){[-1,1].forEach(sd=>{const b=mk(ellipsoid(0.06,0.065,0.055,14,10),skin);b.position.set(sd*0.075,0.43,0.095);spine.add(b)})}
  // leher
  const neck=new THREE.Group();neck.position.set(0,0.63,0.005);spine.add(neck);
  neck.add(mk(limbGeo(0.12,0.05,0.046,0,0.95,10),skin).translateY(0.0));
  neck.children[0].rotation.x=0; neck.children[0].position.y=0.0;
  const head=new THREE.Group();head.position.set(0,0.095,0.02);neck.add(head);this.head=head;this.neck=neck;
  const hs=o.headScale;const HP=Object.assign({rx:0.082*hs,ry:0.108*hs,rz:0.1*hs*o.skull},o.face);
  const hg=headGeo(HP);const hm=mk(hg,skin);hm.position.set(0,0.095*hs,0);head.add(hm);
  // mata
  [-1,1].forEach(sd=>{
   const ex=sd*0.36*HP.rx,ey=0.13*HP.ry,ez=0.86*HP.rz;
   const w=mk(new THREE.SphereGeometry(0.0125*hs,12,10),eyeW);w.position.set(ex,0.095*hs+ey,ez);head.add(w);
   const ir=mk(new THREE.SphereGeometry(0.0085*hs,10,8),eyeI);ir.position.set(ex,0.095*hs+ey,ez+0.0065*hs);head.add(ir);
   const ear=mk(ellipsoid(0.012*hs,0.03*hs,0.02*hs,10,8),skin);ear.position.set(sd*(HP.rx*0.98),0.095*hs-0.005,-0.012*hs);head.add(ear);
  });
  if(!o.noHair){const hh=mk(hairGeo(HP,o.seed,'cap'),hairM);hh.position.set(0,0.095*hs,0);head.add(hh);
   if(o.hairLen>0){const back=mk(ellipsoid(0.07*hs,o.hairLen*hs,0.045*hs,12,10),hairM);back.position.set(0,0.095*hs-o.hairLen*hs*0.62+0.02,-0.075*hs);head.add(back);
    [-1,1].forEach(sd=>{const lock=mk(ellipsoid(0.022*hs,o.hairLen*0.7*hs,0.026*hs,8,8),hairM);lock.position.set(sd*0.075*hs,0.095*hs-o.hairLen*0.55*hs,-0.03*hs);head.add(lock)})}}
  if(o.beard){const bd=mk(hairGeo(HP,o.seed+9,'beard'),hairM);bd.position.set(0,0.095*hs,0);head.add(bd)}
  // bahu & lengan
  this.arms=[];
  for(let k=0;k<2;k++){
   const sd=k===0?-1:1;
   const sh=new THREE.Group();sh.position.set(sd*0.19*o.shW,0.525,0);spine.add(sh);
   const cap=mk(new THREE.SphereGeometry(0.064,16,12),skin);sh.add(cap);
   const ua=mk(limbGeo(0.3,0.055,0.042,0.1,1,12),skin);sh.add(ua);
   const el=new THREE.Group();el.position.set(0,-0.3,0);sh.add(el);
   const fa=mk(limbGeo(0.26,0.042,0.031,0.1,1,12),skin);el.add(fa);
   const wr=new THREE.Group();wr.position.set(0,-0.27,0);el.add(wr);
   const hand=mk(HAND_G,skin);hand.scale.x=sd>0?1:-1;wr.add(hand);hand.rotation.y=sd*0.0;
   this.arms.push({sh,el,wr,sd});
  }
  // kaki
  this.legs=[];
  const hw=0.095;
  for(let k=0;k<2;k++){
   const sd=k===0?-1:1;
   const hp=new THREE.Group();hp.position.set(sd*hw,-0.02,0);hips.add(hp);
   const th=mk(limbGeo(0.45,0.092,0.06,0.07,0.96,14),skin);hp.add(th);
   const kn=new THREE.Group();kn.position.set(0,-0.45,0);hp.add(kn);
   const sh=mk(limbGeo(0.44,0.06,0.038,0.14,1,14),skin);kn.add(sh);
   const an=new THREE.Group();an.position.set(0,-0.44,0);kn.add(an);
   const ft=mk(FOOT_G,skin);ft.scale.x=sd>0?1:-1;an.add(ft);
   this.legs.push({hp,kn,an,sd});
  }
  // kain kulit
  const sk=mk(skirtGeo(o.seed,o.skirtLen),hideM);sk.position.set(0,0.0,0);hips.add(sk);this.skirt=sk;
  const belt=mk(new THREE.TorusGeometry(0.158,0.009,8,28),hideM);belt.rotation.x=Math.PI/2;belt.position.set(0,0.022,0);belt.scale.set(1,0.8,1);hips.add(belt);
  if(o.necklace){const nk=mk(new THREE.TorusGeometry(0.075,0.008,8,24),new THREE.MeshStandardMaterial({color:new THREE.Color(0.55,0.5,0.4),roughness:0.5}));nk.rotation.x=Math.PI/2-0.25;nk.position.set(0,0.6,0.03);nk.scale.set(1,0.9,1);spine.add(nk)}
  // properti
  this.prop=null;
  if(o.prop){
   const g=new THREE.Group();
   const wood=rimify(new THREE.MeshStandardMaterial({color:new THREE.Color(0.2,0.12,0.07),roughness:0.85}),0.8);
   if(o.prop==='spear'){
    const sh=mk(new THREE.CylinderGeometry(0.014,0.017,1.9,8),wood);sh.position.set(0,0.1,0);g.add(sh);
    const tip=mk(new THREE.ConeGeometry(0.03,0.16,6),new THREE.MeshStandardMaterial({color:new THREE.Color(0.25,0.24,0.22),roughness:0.6}));tip.position.set(0,1.1,0);tip.scale.z=0.45;g.add(tip);
   } else if(o.prop==='axe'){
    const st=mk(new THREE.CylinderGeometry(0.012,0.014,0.38,8),wood);st.position.set(0,-0.06,0);g.add(st);
    const hd=mk(ellipsoid(0.06,0.085,0.022,10,8),new THREE.MeshStandardMaterial({color:new THREE.Color(0.2,0.19,0.17),roughness:0.6}));hd.position.set(0,0.15,0);g.add(hd);
   } else if(o.prop==='stick'){
    const st=mk(new THREE.CylinderGeometry(0.012,0.016,1.0,8),wood);st.position.set(0,-0.15,0);g.add(st);
   }
   this.prop=g;this.arms[1].wr.add(g);
  }
  this.f=o.f;this.ph=o.ph;
  this.pitch=o.pitch;this.amp=o.amp;
 }
 update(t,mode){
  const o=this.o;const phi=TAU*this.f*t+this.ph;
  let need=0;
  const lk=[];
  for(let k=0;k<2;k++){
   const ph=phi+k*Math.PI;const L=this.legs[k];
   const hip=-this.amp*Math.sin(ph);
   const kn=0.12+o.kneeK*Math.pow(Math.max(0,Math.cos(ph)),1.2);
   L.hp.rotation.x=hip;L.kn.rotation.x=kn;
   L.an.rotation.x=-(hip+kn)*0.92+0.35*Math.max(0,-Math.sin(ph))*0.6;
   L.hp.rotation.z=L.sd*0.025;
   need=Math.max(need,0.45*Math.cos(hip)+0.44*Math.cos(hip+kn));
  }
  this.hips.position.y=need+0.075-0.02;
  this.hips.position.x=0.012*Math.sin(phi);
  this.hips.rotation.y=0.10*Math.sin(phi);
  this.hips.rotation.z=0.035*Math.sin(phi+0.5);
  this.spine.rotation.y=-0.16*Math.sin(phi);
  this.spine.rotation.x=this.pitch+0.02*Math.sin(2*phi);
  this.spine.rotation.z=-0.04*Math.sin(phi+0.5);
  this.neck.rotation.x=-this.pitch*0.5;
  this.head.rotation.x=-this.pitch*0.5+0.03*Math.sin(2*phi+0.6)+(o.headDown||0);
  this.head.rotation.y=(o.lookYaw||0)*Math.sin(t*0.7+this.ph)+0.12*Math.sin(phi)*0.0;
  this.head.rotation.z=0.03*Math.sin(phi+1.0);
  const br=1+0.006*Math.sin(t*2.1);this.spine.scale.set(br,1,br);
  for(let k=0;k<2;k++){
   const A=this.arms[k];const ph=phi+k*Math.PI;
   let a1=o.armAmp*Math.sin(ph),a2=-(0.28+0.22*(1-Math.sin(ph))*0.5),az=A.sd*0.07;
   if(k===1&&o.prop==='spear'){a1=-0.45;a2=-0.85;az=0.0}
   if(k===1&&o.prop==='axe'){a1=-0.25+0.1*Math.sin(ph);a2=-0.9}
   if(k===1&&o.prop==='stick'){a1=-0.3;a2=-0.7}
   if(o.holdLeft&&k===0){a1=-0.15;a2=-0.5;az=-0.2}
   A.sh.rotation.set(a1,0,az);A.el.rotation.x=a2;A.wr.rotation.x=-0.15;
  }
  if(this.prop){const k=this.o.prop;
   if(k==='spear'){this.prop.rotation.set(1.15+0.0,0,0);this.prop.position.set(0,-0.06,0.03)}
   if(k==='axe'){this.prop.rotation.set(1.1,0,0)}
   if(k==='stick'){this.prop.rotation.set(0.9,0,0)}
  }
  this.root.updateMatrixWorld(true);
 }
 footWorld(k){const v=new THREE.Vector3();this.legs[k].an.getWorldPosition(v);return v}
}
