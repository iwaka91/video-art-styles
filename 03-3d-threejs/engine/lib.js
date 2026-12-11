/* ===== Mesin 3D three.js: pembantu umum =====
   Acak berbenih (mulberry), easing (sstep), derau (n2, fbm2, n3), penggabung geometri (Merger),
   matriks (compose), geometri anggota tubuh (limbGeo) dan elipsoid. Dipakai human.js dan world.js. */
const TAU=Math.PI*2;
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function clamp(x,a,b){return Math.min(b,Math.max(a,x))}
function lerp(a,b,t){return a+(b-a)*t}
function sstep(a,b,x){x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)}
function fract(x){return x-Math.floor(x)}
function h2(x,y){return fract(Math.sin(x*127.1+y*311.7)*43758.5453)}
function n2(x,y){const ix=Math.floor(x),iy=Math.floor(y);let fx=x-ix,fy=y-iy;fx=fx*fx*(3-2*fx);fy=fy*fy*(3-2*fy);
 return (h2(ix,iy)*(1-fx)+h2(ix+1,iy)*fx)*(1-fy)+(h2(ix,iy+1)*(1-fx)+h2(ix+1,iy+1)*fx)*fy}
function fbm2(x,y){let s=0,a=.5;for(let i=0;i<4;i++){s+=a*n2(x,y);x*=2.03;y*=2.03;a*=.5}return s}
function n3(x,y,z){return (n2(x+z*1.7,y-z*2.3)+n2(y*1.3+z,x*0.7-z*1.1))*0.5}

/* Penggabung geometri: banyak bentuk jadi satu mesh (cepat dirender) */
class Merger{
 constructor(){this.p=[];this.n=[];this.c=[]}
 add(geo,mat,color,jit,rng){
  const g=geo.index?geo.toNonIndexed():geo;
  const pa=g.attributes.position,na=g.attributes.normal;
  const nm=new THREE.Matrix3().getNormalMatrix(mat);
  const v=new THREE.Vector3(),n=new THREE.Vector3();
  const J=jit?(1+(rng()-.5)*jit):1;
  for(let i=0;i<pa.count;i++){
   v.fromBufferAttribute(pa,i).applyMatrix4(mat);
   n.fromBufferAttribute(na,i).applyMatrix3(nm).normalize();
   this.p.push(v.x,v.y,v.z);this.n.push(n.x,n.y,n.z);
   let c=color;if(typeof color==='function')c=color(i,v,n);
   this.c.push(c[0]*J,c[1]*J,c[2]*J);
  }
 }
 build(){
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(this.p,3));
  g.setAttribute('normal',new THREE.Float32BufferAttribute(this.n,3));
  g.setAttribute('color',new THREE.Float32BufferAttribute(this.c,3));
  return g;
 }
}
function M4(){return new THREE.Matrix4()}
function compose(px,py,pz,rx,ry,rz,sx,sy,sz){
 const m=new THREE.Matrix4();const q=new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz,'YXZ'));
 m.compose(new THREE.Vector3(px,py,pz),q,new THREE.Vector3(sx,sy,sz));return m}

/* geometri tungkai: kapsul meruncing dengan tonjolan otot */
function limbGeo(len,r0,r1,bulge,zr,seg){
 const pts=[];const capN=6;
 for(let i=0;i<=capN;i++){const th=(i/capN)*Math.PI/2;pts.push(new THREE.Vector2(r0*Math.sin(th),r0*Math.cos(th)))}
 const N=seg||14;
 for(let i=1;i<=N;i++){const u=i/N;const r=lerp(r0,r1,u)*(1+bulge*Math.sin(Math.PI*clamp(u*1.0,0,1)));pts.push(new THREE.Vector2(r,-len*u))}
 for(let i=1;i<=capN;i++){const ph=(i/capN)*Math.PI/2;pts.push(new THREE.Vector2(r1*Math.cos(ph),-len-r1*Math.sin(ph)))}
 pts.reverse();const g=new THREE.LatheGeometry(pts,18);g.scale(1,1,zr||1);return g}
function ellipsoid(rx,ry,rz,ws,hs){const g=new THREE.SphereGeometry(1,ws||16,hs||12);g.scale(rx,ry,rz);return g}
