/* Mesin Balok 3D (gaya karakter balok). three.js r128, 1080x1920, 30 fps.
   Berkas engine dan aset digabung berurutan menjadi main.js oleh susun.mjs; berkas pertama (ini) membuka
   blok (function(){ ... dan adegan.js milik video menutupnya serta mengisi window.renderFrame(f).
   Isi: renderer, kamera, langit, matahari + bayangan, bahan (mat), balok membulat (rb, B), grup (grp),
   silinder (cyl), tekstur kanvas (canvasTex), stiker (decal), easing, rng berbenih. */
(function(){
const Q=new URLSearchParams(location.search);const W=+(Q.get('w')||1080),H=+(Q.get('h')||1920);
const FPS=30,END=8;
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t;
const ease=x=>{x=clamp(x,0,1);return x*x*(3-2*x)};
const easeOut=x=>{x=clamp(x,0,1);return 1-Math.pow(1-x,3)};
const backOut=x=>{x=clamp(x,0,1);const c=1.9;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
function rng(s){return function(){s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}

/* ---------- renderer ---------- */
const canvas=document.getElementById('c');
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:true});
renderer.setPixelRatio(1);renderer.setSize(W,H);
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.outputEncoding=THREE.sRGBEncoding;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.08;
const ov=document.getElementById('ov');ov.style.transform=`scale(${W/1080})`;
const scene=new THREE.Scene();
const col=h=>new THREE.Color(h).convertSRGBToLinear();
scene.fog=new THREE.Fog(col(0xcfe6f5),70,190);
const camera=new THREE.PerspectiveCamera(40,W/H,0.1,500);

/* langit */
{const g=new THREE.SphereGeometry(300,32,16);
 const m=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:{a:{value:col(0x4aa3f0)},b:{value:col(0xd8eefa)}},
  vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform vec3 a,b;varying vec3 p;void main(){float t=smoothstep(-0.02,0.55,p.y);gl_FragColor=vec4(mix(b,a,t),1.);\n#include <tonemapping_fragment>\n#include <encodings_fragment>\n}'});
 const s=new THREE.Mesh(g,m);s.renderOrder=-1;scene.add(s);scene.userData.sky=s}

scene.add(new THREE.HemisphereLight(col(0xdff0ff),col(0x6f8f4a),0.75));
const sun=new THREE.DirectionalLight(col(0xfff1d6),1.55);sun.castShadow=true;
sun.shadow.mapSize.set(2048,2048);const sc=sun.shadow.camera;sc.left=-20;sc.right=20;sc.top=20;sc.bottom=-20;sc.near=1;sc.far=140;
sun.shadow.bias=-0.0006;sun.shadow.normalBias=0.03;scene.add(sun);scene.add(sun.target);
function aimSun(x,z){sun.target.position.set(x,0,z);sun.position.set(x+32,55,z+30)}

/* ---------- bahan & bentuk ---------- */
const MC={};
function mat(h,o){const k=h+'|'+JSON.stringify(o||{});if(!MC[k])MC[k]=new THREE.MeshStandardMaterial(Object.assign({color:col(h),roughness:0.55,metalness:0},o||{}));return MC[k]}
const GC={};
/* kotak membulat dengan segmen rapat di tepi */
function rb(w,h,d,r){r=Math.min(r,w/2-1e-3,h/2-1e-3,d/2-1e-3);const k='rb'+[w,h,d,r].map(v=>v.toFixed(3)).join(',');if(GC[k])return GC[k];
 const g=new THREE.BoxGeometry(1,1,1,7,7,7);const p=g.attributes.position,n=g.attributes.normal;const v=new THREE.Vector3(),c=new THREE.Vector3();
 const map=(u,L)=>{// u di -0.5..0.5 dengan 8 titik: tepi 3 segmen lengkung, tengah 1 segmen datar
  const s=Math.sign(u),a=Math.abs(u);const idx=Math.round(a*7*2)/2; // 0,0.5? (untuk 7 segmen: posisi -0.5..0.5 langkah 1/7)
  const k=Math.round((u+0.5)*7);const pos=[-L/2,-L/2+r*0.32,-L/2+r*0.72,-L/2+r,L/2-r,L/2-r*0.72,L/2-r*0.32,L/2][k];return pos};
 for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);v.set(map(v.x,w),map(v.y,h),map(v.z,d));
  c.set(clamp(v.x,-w/2+r,w/2-r),clamp(v.y,-h/2+r,h/2-r),clamp(v.z,-d/2+r,d/2-r));v.sub(c);const nn=v.clone().normalize();v.copy(nn).multiplyScalar(r).add(c);
  p.setXYZ(i,v.x,v.y,v.z);n.setXYZ(i,nn.x,nn.y,nn.z)}
 return GC[k]=g}
function B(par,w,h,d,hex,x,y,z,r,o){const m=new THREE.Mesh(rb(w,h,d,r==null?0.07:r),mat(hex,o));m.position.set(x||0,y||0,z||0);m.castShadow=true;m.receiveShadow=true;if(par)par.add(m);return m}
function grp(par,x,y,z){const g=new THREE.Group();g.position.set(x||0,y||0,z||0);if(par)par.add(g);return g}
function cyl(par,rt,rbm,h,seg,hex,x,y,z,o){const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rbm,h,seg),mat(hex,o));m.position.set(x||0,y||0,z||0);m.castShadow=true;m.receiveShadow=true;if(par)par.add(m);return m}
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=4;return t}
function decal(par,tex,w,h,x,y,z,ry){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:tex,transparent:true,roughness:0.6,polygonOffset:true,polygonOffsetFactor:-2,depthWrite:false}));m.position.set(x,y,z);if(ry)m.rotation.y=ry;par.add(m);return m}
