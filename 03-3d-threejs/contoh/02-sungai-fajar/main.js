/* Contoh 02 · 3D three.js: "Sungai fajar" (10 detik). Rombongan manusia purba menyeberang sungai dangkal saat fajar.
   Pola yang ditiru: dunia (world.js) + tokoh prosedural (human.js) + jalur kamera CAMK (spline) + pasca-proses (bloom, sinar matahari, nada film).
   Diturunkan dari tester seri manusia purba; maskot asli diganti Si Bulat (engine/karakter.js) yang mendarat di samping batang kayu. */
(function(){
const Q=new URLSearchParams(location.search);
const W=+Q.get('w')||1080,H=+Q.get('h')||1920;
const cv=document.getElementById('c');
const renderer=new THREE.WebGLRenderer({canvas:cv,antialias:false,preserveDrawingBuffer:true,alpha:false,powerPreference:'high-performance'});
renderer.setPixelRatio(1);renderer.setSize(W,H,false);
renderer.outputEncoding=THREE.LinearEncoding;renderer.toneMapping=THREE.NoToneMapping;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.setClearColor(0x000000,1);
const HF=THREE.HalfFloatType;
const msRT=new THREE.WebGLMultisampleRenderTarget(W,H,{type:HF,format:THREE.RGBAFormat,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter});
const reflRT=new THREE.WebGLRenderTarget(W>>1,H>>1,{type:HF,format:THREE.RGBAFormat,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter});
reflRT.depthBuffer=true;

const scene=new THREE.Scene();
const FOGC=new THREE.Color(0.52,0.40,0.38);
scene.fog=new THREE.FogExp2(FOGC,0.0055);
const camera=new THREE.PerspectiveCamera(55,W/H,0.05,900);
const world=new THREE.Group();scene.add(world);

/* langit & dunia */
const sky=makeSky();scene.add(sky);
world.add(makeTerrain());
world.add(makeFarJungle());
world.add(makeNearFoliage());
world.add(makeRocks());
const LOG={x:-2.5,z:0.5};
const log=makeLog(LOG.x,LOG.z);world.add(log);
const water=makeWater(reflRT.texture,new THREE.Vector2(W>>1,H>>1));scene.add(water);
const mist=makeMist();scene.add(mist);

/* cahaya */
const hemi=new THREE.HemisphereLight(new THREE.Color(0.40,0.50,0.72),new THREE.Color(0.40,0.27,0.19),0.6);scene.add(hemi);
const sun=new THREE.DirectionalLight(new THREE.Color(1.0,0.62,0.36),3.0);
const sunTarget=new THREE.Object3D();sunTarget.position.set(-2,0,-4);scene.add(sunTarget);sun.target=sunTarget;
sun.position.copy(SUN_DIR).multiplyScalar(90).add(sunTarget.position);
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
const sc=sun.shadow.camera;sc.left=-14;sc.right=14;sc.top=14;sc.bottom=-14;sc.near=20;sc.far=170;sun.shadow.bias=-0.0006;sun.shadow.normalBias=0.03;sun.shadow.radius=3;
scene.add(sun);
const fill=new THREE.DirectionalLight(new THREE.Color(0.95,0.72,0.64),0.28);fill.position.set(-3,2,12);fill.target.position.set(-2,0.8,-4);scene.add(fill);scene.add(fill.target);

/* debu halus di udara */
const dust=(()=>{const n=900,P=new Float32Array(n*3),rng=mulberry(21);for(let i=0;i<n;i++){P[i*3]=-12+rng()*20;P[i*3+1]=rng()*5;P[i*3+2]=6-rng()*30}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));
 const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d');const gr=x.createRadialGradient(16,16,0,16,16,16);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=gr;x.fillRect(0,0,32,32);
 const m=new THREE.PointsMaterial({size:0.035,map:new THREE.CanvasTexture(c),color:new THREE.Color(1.0,0.78,0.55).multiplyScalar(1.6),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,sizeAttenuation:true,fog:false});
 const p=new THREE.Points(g,m);p.frustumCulled=false;p.renderOrder=7;p.userData.base=P.slice();return p})();
scene.add(dust);

/* ---------- Tokoh: rombongan ---------- */
const DIR=new THREE.Vector3(-0.35,0,0.94).normalize();
const HEAD=Math.atan2(DIR.x,DIR.z);
const PERP=new THREE.Vector3(DIR.z,0,-DIR.x);
const P0=new THREE.Vector3(1.6,0,-13.5),VW=1.05;
const FIGS=[
 {a:0.0,b:0.0,o:{s:1.0,tone:[0.15,0.085,0.055],sex:'m',beard:true,hairLen:0.20,hipW:1.0,chestW:1.06,waistW:1.0,shW:1.08,headScale:1.0,skull:1.12,face:{brow:1.5,nose:1.1,prog:1.0,chin:0.2,slope:1.3,occ:1.0},prop:'spear',necklace:false,skirtLen:0.26,f:0.86,ph:0.4,pitch:0.07,amp:0.40,kneeK:1.1,armAmp:0.38,seed:3,lookYaw:0.25}},
 {a:1.7,b:0.85,o:{s:0.92,tone:[0.17,0.095,0.062],sex:'f',beard:false,hairLen:0.26,hipW:1.12,chestW:0.94,waistW:0.9,shW:0.95,headScale:0.97,skull:1.08,face:{brow:0.95,nose:0.95,prog:0.8,chin:0.35,slope:1.0,occ:0.9},prop:null,necklace:true,skirtLen:0.24,f:0.9,ph:2.2,pitch:0.06,amp:0.38,kneeK:1.05,armAmp:0.30,seed:5,lookYaw:0.2,holdLeft:false}},
 {a:1.4,b:-0.45,o:{s:0.56,tone:[0.18,0.10,0.066],sex:'c',beard:false,hairLen:0.0,hipW:1.0,chestW:1.0,waistW:1.0,shW:0.95,headScale:1.32,skull:1.0,face:{brow:0.5,nose:0.8,prog:0.6,chin:0.3,slope:0.6,occ:0.5},prop:null,necklace:false,skirtLen:0.16,f:1.25,ph:1.1,pitch:0.03,amp:0.42,kneeK:1.2,armAmp:0.4,seed:8,lookYaw:0.5}},
 {a:3.5,b:0.25,o:{s:0.84,tone:[0.16,0.09,0.058],sex:'m',beard:false,hairLen:0.12,hipW:0.95,chestW:0.98,waistW:0.96,shW:0.98,headScale:1.08,skull:1.08,face:{brow:1.2,nose:1.0,prog:0.9,chin:0.25,slope:1.1,occ:0.9},prop:'axe',necklace:false,skirtLen:0.22,f:1.0,ph:3.6,pitch:0.05,amp:0.40,kneeK:1.1,armAmp:0.34,seed:11,lookYaw:0.3}},
 {a:3.1,b:-0.95,o:{s:0.46,tone:[0.185,0.105,0.07],sex:'c',beard:false,hairLen:0.0,hipW:1.0,chestW:1.0,waistW:1.0,shW:0.95,headScale:1.38,skull:1.0,face:{brow:0.4,nose:0.75,prog:0.5,chin:0.3,slope:0.5,occ:0.4},prop:null,necklace:false,skirtLen:0.14,f:1.4,ph:5.0,pitch:0.02,amp:0.44,kneeK:1.25,armAmp:0.45,seed:13,lookYaw:0.6}}
];
const humans=FIGS.map(f=>{const h=new Human(f.o);world.add(h.root);return h});
function placeFigures(t){
 FIGS.forEach((f,i)=>{
  const h=humans[i];
  const x=P0.x+DIR.x*VW*t-DIR.x*f.a+PERP.x*f.b;
  const z=P0.z+DIR.z*VW*t-DIR.z*f.a+PERP.z*f.b;
  h.root.position.set(x,groundH(x,z)+0.0,z);
  h.root.rotation.y=HEAD+0.0;
  h.update(t);
 });
}
/* riak air di tiap entakan kaki */
const EVENTS=[];
(function(){
 FIGS.forEach((f,i)=>{const h=humans[i];
  for(let k=0;k<2;k++){
   for(let n=0;n<40;n++){
    const phi=Math.PI/2-k*Math.PI+n*TAU;const t=(phi-f.o.ph)/(TAU*f.o.f);
    if(t<-0.5||t>11)continue;
    placeFigures(t);const fp=h.footWorld(k);
    EVENTS.push({x:fp.x,z:fp.z,t:t,strong:f.o.s});
   }}});
})();

/* ---------- Karakter pemandu (slot karakter): Si Bulat melompat ke air dangkal di samping batang kayu lalu menyapa ---------- */
const kar=buatKarakter();world.add(kar.root);
function updateKarakter(t){
 const u=sstep(6.3,6.9,t),jatuh=(1-u)*1.6,pant=Math.max(0,Math.sin(clamp((t-6.9)/0.35,0,1)*Math.PI))*0.12;
 kar.root.visible=t>6.25;
 const kx=LOG.x+0.75,kz=LOG.z+0.25;kar.root.position.set(kx,Math.max(0,groundH(kx,kz))+jatuh+pant,kz);kar.root.rotation.y=0.15;kar.root.scale.setScalar(0.85);
 const bicara=t>7.6&&t<9.4,jaw=bicara?Math.max(0,Math.sin(t*11.3)*.55+Math.sin(t*17.9+1.3)*.35+Math.sin(t*4.1)*.25):0;
 kar.perbarui({t,pose:'sapa',jaw,blink:((t%2.4)<0.13)?1:0,wave:t>7.1?Math.sin(t*9):0});
}

/* ---------- Spline Catmull-Rom untuk jalur kamera ---------- */
function cr(keys,t){
 const n=keys.length;let i=0;while(i<n-2&&t>=keys[i+1].t)i++;
 const k0=keys[Math.max(i-1,0)],k1=keys[i],k2=keys[Math.min(i+1,n-1)],k3=keys[Math.min(i+2,n-1)];
 const u=clamp((t-k1.t)/Math.max(1e-6,k2.t-k1.t),0,1);const out=[];
 for(let d=0;d<k1.v.length;d++){
  const dt=k2.t-k1.t;
  const m1=(k2.v[d]-k0.v[d])/Math.max(1e-6,(k2.t-k0.t))*dt, m2=(k3.v[d]-k1.v[d])/Math.max(1e-6,(k3.t-k1.t))*dt;
  const u2=u*u,u3=u2*u;
  out.push((2*u3-3*u2+1)*k1.v[d]+(u3-2*u2+u)*m1+(-2*u3+3*u2)*k2.v[d]+(u3-u2)*m2);
 }
 return out;
}
/* ---------- Kamera ---------- */
const CAMK=[
 {t:0.0,v:[-3.6,0.40,3.5, 0.5,1.1,-30, 58]},
 {t:2.5,v:[-3.3,0.55,3.5, -0.1,1.0,-14, 54]},
 {t:4.6,v:[-2.8,0.75,3.5, -1.0,0.85,-5.5, 50]},
 {t:6.8,v:[-2.2,0.80,3.5, -1.8,0.65,-3.0, 47]},
 {t:8.8,v:[-1.9,0.78,3.4, -2.3,0.60,-3.2, 46]},
 {t:10.0,v:[-1.85,0.76,3.35, -2.4,0.60,-3.3, 45]}];
function setCamera(t){
 let k=cr(CAMK,t);if(window.CAMOVR)k=window.CAMOVR;
 camera.position.set(k[0],k[1],k[2]);
 const roll=0.012*Math.sin(t*0.9)*(1-sstep(8,10,t));
 camera.up.set(Math.sin(roll),Math.cos(roll),0);
 camera.fov=k[6];camera.updateProjectionMatrix();
 camera.lookAt(k[3],k[4],k[5]);camera.updateMatrixWorld(true);
}

/* ---------- Pasca-proses ---------- */
const quadCam=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
const quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2));const pscene=new THREE.Scene();pscene.add(quad);
const VS='varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
function pm(fs,uni){return new THREE.ShaderMaterial({uniforms:uni,vertexShader:VS,fragmentShader:'precision highp float;varying vec2 vUv;'+fs,depthTest:false,depthWrite:false})}
const mBright=pm('uniform sampler2D uT;void main(){vec3 c=texture2D(uT,vUv).rgb;float l=max(c.r,max(c.g,c.b));float k=smoothstep(3.5,10.0,l);gl_FragColor=vec4(c*k,1.);}',{uT:{value:null}});
const mDown=pm('uniform sampler2D uT;uniform vec2 uPx;void main(){vec3 c=texture2D(uT,vUv+uPx*vec2(-1.,-1.)).rgb+texture2D(uT,vUv+uPx*vec2(1.,-1.)).rgb+texture2D(uT,vUv+uPx*vec2(-1.,1.)).rgb+texture2D(uT,vUv+uPx*vec2(1.,1.)).rgb;gl_FragColor=vec4(c*.25,1.);}',{uT:{value:null},uPx:{value:new THREE.Vector2()}});
const mBlur=pm('uniform sampler2D uT;uniform vec2 uDir;void main(){vec3 c=texture2D(uT,vUv).rgb*0.227027;c+=(texture2D(uT,vUv+uDir*1.3846).rgb+texture2D(uT,vUv-uDir*1.3846).rgb)*0.3162162;c+=(texture2D(uT,vUv+uDir*3.2308).rgb+texture2D(uT,vUv-uDir*3.2308).rgb)*0.0702703;gl_FragColor=vec4(c,1.);}',{uT:{value:null},uDir:{value:new THREE.Vector2()}});
const mComp=pm(`uniform sampler2D uScene,uBright,uB1,uB2,uB3,uB4;uniform vec2 uSunUV;uniform float uSunVis,uTime,uFade,uRays,uBK;
float h12(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
void main(){
 vec2 uv=vUv;vec2 cc=uv-.5;float ca=0.0014*dot(cc,cc)*4.;
 vec3 c=vec3(texture2D(uScene,uv+cc*ca).r,texture2D(uScene,uv).g,texture2D(uScene,uv-cc*ca).b);
 vec3 bl=texture2D(uB1,uv).rgb*0.55+texture2D(uB2,uv).rgb*0.55+texture2D(uB3,uv).rgb*0.4+texture2D(uB4,uv).rgb*0.3;
 vec3 gr=vec3(0.);vec2 d=(uSunUV-uv)*(1./44.)*0.95;vec2 s=uv;float ill=1.;
 for(int i=0;i<44;i++){s+=d;gr+=texture2D(uBright,s).rgb*ill;ill*=0.955;}
 gr*=(1./44.)*0.9*uSunVis*uRays;
 vec3 st=vec3(0.);for(int i=-12;i<=12;i++){float w=exp(-float(i*i)/60.);st+=texture2D(uB2,uv+vec2(float(i)*0.006,0.)).rgb*w;}
 st*=0.05*vec3(0.8,0.9,1.2);
 c+=(bl*0.22+gr*0.28+st*0.35)*uBK;
 c*=0.78;
 vec3 x=c;c=(x*(2.51*x+0.03))/(x*(2.43*x+0.59)+0.14);c=clamp(c,0.,1.);
 float l=dot(c,vec3(0.2126,0.7152,0.0722));
 c=mix(vec3(l),c,1.12);
 c=mix(c*vec3(0.90,1.0,1.08),c*vec3(1.07,1.0,0.90),smoothstep(0.08,0.65,l));
 c=pow(c,vec3(0.94));
 float vg=1.-0.5*pow(length(cc*vec2(1.0,0.72))*1.3,2.2);c*=clamp(vg,0.,1.);
 c=pow(c,vec3(1./2.2));
 float g=h12(gl_FragCoord.xy+fract(uTime*7.13)*100.)-0.5;c+=g*0.03+(h12(gl_FragCoord.xy*1.7)-0.5)/255.;
 c*=uFade;
 gl_FragColor=vec4(c,1.);}`,
 {uScene:{value:null},uBright:{value:null},uB1:{value:null},uB2:{value:null},uB3:{value:null},uB4:{value:null},uSunUV:{value:new THREE.Vector2()},uSunVis:{value:1},uTime:{value:0},uFade:{value:1},uRays:{value:1},uBK:{value:1}});
function mkRT(w,h){return new THREE.WebGLRenderTarget(w,h,{type:HF,format:THREE.RGBAFormat,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,depthBuffer:false})}
const LV=[];{let lw=W>>1,lh=H>>1;for(let i=0;i<5;i++){LV.push({w:lw,h:lh,a:mkRT(lw,lh),b:mkRT(lw,lh)});lw=Math.max(1,lw>>1);lh=Math.max(1,lh>>1)}}
function pass(mat,target){quad.material=mat;renderer.setRenderTarget(target);renderer.render(pscene,quadCam)}

/* ---------- Render satu frame ---------- */
const MIRROR=new THREE.Plane(new THREE.Vector3(0,-1,0),0);
const tmpV=new THREE.Vector3();
function renderFrame(fi){
 const t=fi/30;
 SWAY_T.value=t;
 sky.material.uniforms.uTime.value=t;water.material.uniforms.uTime.value=t;water.material.uniforms.uNow.value=t;
 setCamera(t);
 placeFigures(t);updateKarakter(t);
 // riak
 const act=EVENTS.filter(e=>t-e.t>0&&t-e.t<2.6).sort((a,b)=>a.t-b.t).slice(-32);
 const arr=water.material.uniforms.uRings.value;
 for(let i=0;i<32;i++){const e=act[i];if(e)arr[i].set(e.x,e.z,e.t);else arr[i].set(0,0,-100)}
 // kabut bergerak, debu
 mist.children.forEach((m,i)=>{m.quaternion.copy(camera.quaternion);m.position.x+=0.0;m.position.x=((m.position.x+ m.userData.drift/30+40)%80)-40});
 const dp=dust.geometry.attributes.position,bs=dust.userData.base;
 for(let i=0;i<dp.count;i++){dp.setXYZ(i,bs[i*3]+Math.sin(t*0.4+i)*0.3,(bs[i*3+1]+t*0.08*(1+(i%5)*0.3))%5,bs[i*3+2]+Math.cos(t*0.3+i*1.3)*0.3)}
 dp.needsUpdate=true;
 RIM.uSunV.value.copy(SUN_DIR).transformDirection(camera.matrixWorldInverse);
 // ---- pantulan
 sky.position.copy(camera.position);
 water.visible=false;mist.visible=false;dust.visible=false;
 world.scale.y=-1;world.updateMatrixWorld(true);
 const sy=sun.position.y;sun.position.y=-sy;const hs=hemi.color.clone();hemi.color.copy(hemi.groundColor);hemi.groundColor.copy(hs);
 sky.material.uniforms.uMirror.value=1;
 renderer.clippingPlanes=[MIRROR];renderer.shadowMap.enabled=false;
 renderer.setRenderTarget(reflRT);renderer.clear();renderer.render(scene,camera);
 renderer.clippingPlanes=[];renderer.shadowMap.enabled=true;
 sky.material.uniforms.uMirror.value=0;
 sun.position.y=sy;hemi.groundColor.copy(hemi.color);hemi.color.copy(hs);
 world.scale.y=1;world.updateMatrixWorld(true);
 water.visible=true;mist.visible=true;dust.visible=true;
 sky.position.copy(camera.position);
 // ---- utama
 renderer.setRenderTarget(msRT);renderer.clear();renderer.render(scene,camera);
 // ---- bloom
 const L0=LV[0];mBright.uniforms.uT.value=msRT.texture;pass(mBright,L0.a);
 for(let i=0;i<4;i++){const A=LV[i+1];mDown.uniforms.uT.value=LV[i].a.texture;mDown.uniforms.uPx.value.set(0.5/LV[i].w,0.5/LV[i].h);pass(mDown,A.a);
  for(let k=0;k<2;k++){mBlur.uniforms.uT.value=A.a.texture;mBlur.uniforms.uDir.value.set(1/A.w,0);pass(mBlur,A.b);mBlur.uniforms.uT.value=A.b.texture;mBlur.uniforms.uDir.value.set(0,1/A.h);pass(mBlur,A.a)}}
 // matahari di layar
 tmpV.copy(SUN_DIR).multiplyScalar(1000).add(camera.position).project(camera);
 const fwd=new THREE.Vector3();camera.getWorldDirection(fwd);const vis=fwd.dot(SUN_DIR)>0?1:0;
 const U=mComp.uniforms;U.uScene.value=msRT.texture;U.uBright.value=LV[0].a.texture;U.uB1.value=LV[1].a.texture;U.uB2.value=LV[2].a.texture;U.uB3.value=LV[3].a.texture;U.uB4.value=LV[4].a.texture;
 U.uSunUV.value.set(tmpV.x*0.5+0.5,tmpV.y*0.5+0.5);U.uSunVis.value=vis;U.uBK.value=(window.DBG&&window.DBG.bk!==undefined)?window.DBG.bk:1;U.uRays.value=(window.DBG&&window.DBG.rays!==undefined)?window.DBG.rays:1;U.uTime.value=t;
 U.uFade.value=sstep(0,0.4,t)*(1-sstep(9.6,10.0,t));
 pass(mComp,null);
}
window.renderFrame=renderFrame;
window.ready=true;
})();
