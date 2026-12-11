/* ===== Mesin 3D three.js: dunia sungai hutan saat fajar =====
   groundH(x,z) tinggi tanah, makeSky (langit + matahari), makeTerrain, makeWater (air memantul + riak),
   makeFarJungle, makeNearFoliage (tumbuhan bergoyang, SWAY_T), makeRocks, makeLog, makeMist. Arah matahari SUN_DIR. */
function bankZ(x){return 1.6+0.9*Math.sin(x*0.11+0.7)+0.5*Math.sin(x*0.29+2.0)}
function groundH(x,z){
 const zb=bankZ(x);let h;
 if(z>zb){const d=z-zb;h=-0.03+Math.min(d,6)*0.05+Math.max(0,d-6)*0.02+0.10*fbm2(x*0.5,z*0.5)*Math.min(1,d*0.5)+sstep(14,40,d)*fbm2(x*0.1,z*0.1)*5}
 else{const d=zb-z;h=-0.04-0.10*sstep(0,1.5,d)-2.1*sstep(14,22,d)+0.03*(fbm2(x*0.7,z*0.7)-0.5)*sstep(0,1,d)*(1-sstep(10,14,d))}
 const e=Math.max(0,-76-z);
 const far=-0.15+e*0.09+(e>25?(e-25)*0.04:0)+sstep(20,120,e)*9*fbm2(x*0.05,z*0.05);
 return lerp(h,far,sstep(-72,-80,z));
}
const SUN_DIR=new THREE.Vector3(0.62,0.12,-1).normalize();

/* ---- langit ---- */
const COMMON_GLSL=`
float hash13(vec3 p){p=fract(p*0.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float vnoise(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 float a=hash13(i),b=hash13(i+vec3(1,0,0)),c=hash13(i+vec3(0,1,0)),d=hash13(i+vec3(1,1,0)),
 e=hash13(i+vec3(0,0,1)),g=hash13(i+vec3(1,0,1)),h=hash13(i+vec3(0,1,1)),k=hash13(i+vec3(1,1,1));
 return mix(mix(mix(a,b,f.x),mix(c,d,f.x),f.y),mix(mix(e,g,f.x),mix(h,k,f.x),f.y),f.z);}
float fbm(vec3 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*vnoise(p);p*=2.03;a*=.5;}return s;}
vec3 skyDawn(vec3 d,vec3 sun){
 float sd=max(dot(d,sun),0.);float e=clamp(d.y,0.,1.);
 vec3 horizon=mix(vec3(0.30,0.24,0.28),vec3(1.0,0.58,0.36),smoothstep(0.80,0.996,sd))*0.9;
 vec3 low=mix(vec3(0.15,0.21,0.33),vec3(0.62,0.44,0.46),smoothstep(0.85,0.997,sd));
 vec3 mid=vec3(0.05,0.13,0.25);
 vec3 zen=vec3(0.02,0.07,0.15);
 vec3 c=mix(horizon,low,smoothstep(0.0,0.11,e));
 c=mix(c,mid,smoothstep(0.07,0.40,e));
 c=mix(c,zen,smoothstep(0.30,0.95,e));
 c+=vec3(1.0,0.62,0.30)*pow(sd,7.)*0.85;
 c+=vec3(1.0,0.80,0.55)*pow(sd,50.)*2.0;
 return c;
}
vec3 skyBase(vec3 d,vec3 sun){
 float se=sun.y;float dayK=smoothstep(0.10,0.55,se);float nightK=smoothstep(0.02,-0.28,se);
 vec3 dawn=skyDawn(d,sun);float e=clamp(d.y,0.,1.);float sd=max(dot(d,sun),0.);
 vec3 day=mix(vec3(0.80,0.86,0.90),vec3(0.16,0.38,0.74),smoothstep(0.0,0.6,e));
 day+=vec3(1.0,0.9,0.7)*pow(sd,8.)*0.35+vec3(1.0,0.95,0.8)*pow(sd,60.)*1.5;
 vec3 night=mix(vec3(0.05,0.07,0.14),vec3(0.006,0.014,0.045),smoothstep(0.0,0.7,e));
 vec3 c=mix(dawn,day,dayK);c=mix(c,night,nightK);return c;
}`;
function makeSky(){
 const mat=new THREE.ShaderMaterial({
  uniforms:{uSun:{value:SUN_DIR.clone()},uTime:{value:0},uMirror:{value:0}},
  vertexShader:'varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w*0.9999;}',
  fragmentShader:`precision highp float;varying vec3 vD;uniform vec3 uSun;uniform float uTime,uMirror;
  ${COMMON_GLSL}
  void main(){
   vec3 d=normalize(vD);if(uMirror>0.5)d.y=-d.y;
   vec3 c=skyBase(d,uSun);
   float raw=clamp(dot(d,uSun),-1.,1.);float ang=acos(raw);
   c+=vec3(1.0,0.82,0.58)*(1.-smoothstep(0.040,0.050,ang))*9.;
   float nk2=smoothstep(0.02,-0.28,uSun.y);float mang=acos(clamp(dot(d,-uSun),-1.,1.));
   c+=vec3(0.80,0.86,1.0)*(1.-smoothstep(0.050,0.058,mang))*2.4*nk2;
   float sg=hash13(floor(d*230.));c+=vec3(1.0,0.95,0.9)*step(0.9968,sg)*smoothstep(0.02,0.25,d.y)*nk2*1.8;
   float el=asin(clamp(d.y,-1.,1.));float az=atan(d.x,-d.z);
   if(d.y>0.04){
    vec2 p=d.xz/(d.y+0.07);p*=vec2(0.7,2.8);
    float n=fbm(vec3(p*1.2+vec2(uTime*0.012,0.),0.7));
    float cov=smoothstep(0.44,0.74,n)*smoothstep(0.10,0.26,d.y)*(1.-smoothstep(0.5,0.9,d.y));
    float sd=max(raw,0.);
    vec3 cc=mix(vec3(0.20,0.20,0.30),vec3(1.0,0.50,0.30)*1.5,clamp(pow(sd,1.0)*0.9+0.25*n,0.,1.));
    c=mix(c,cc,cov*0.8);
   }
   vec3 hz=skyBase(normalize(vec3(d.x,0.0,d.z)),uSun);
   // gunung berapi
   float dv=abs(az-(-0.40));float cone=0.112*pow(max(0.,1.-dv/0.36),1.25)+0.004*fbm(vec3(az*30.,1.,2.));
   for(int i=0;i<3;i++){
    float fi=float(i);float fr=2.2+fi*1.8;
    float valley=0.45+0.55*smoothstep(0.0,0.8,abs(az-0.1));
    float h=0.002+0.006*fi+(0.014+0.010*fi)*valley*(fbm(vec3(az*fr+fi*9.,fi*1.7,2.))*2.0-0.3);
    if(i==0)h=max(h,cone);
    if(el<h){vec3 rc=mix(hz,vec3(0.28,0.34,0.46),0.45+0.18*fi);rc=mix(rc,vec3(0.07,0.09,0.12),0.08*fi);rc+=vec3(1.0,0.5,0.25)*0.18*exp(-(h-el)*60.)*pow(max(raw,0.),2.);c=rc;}
   }
   c=mix(c,hz*1.05,exp(-max(el,0.)*55.)*0.5);
   gl_FragColor=vec4(c,1.);
  }`,
  side:THREE.BackSide,depthWrite:false,depthTest:false,fog:false});
 const m=new THREE.Mesh(new THREE.SphereGeometry(500,32,20),mat);m.frustumCulled=false;m.renderOrder=-10;return m;
}

/* ---- tanah ---- */
function makeTerrain(){
 const nx=170,nz=250,P=[],C=[],I=[],U=[];
 for(let i=0;i<=nz;i++){const z=12-312*Math.pow(i/nz,1.35);
  for(let j=0;j<=nx;j++){const u=-1+2*j/nx;const x=Math.sign(u)*Math.pow(Math.abs(u),1.6)*200;
   const h=groundH(x,z);P.push(x,h,z);U.push(x*0.5,z*0.5);
   const zb=bankZ(x);const d=z-zb;let c;
   const nn=fbm2(x*0.6,z*0.6),n2_=fbm2(x*2.1+7,z*2.1);
   if(z<-76){c=[0.035+0.03*nn,0.075+0.05*nn,0.03+0.02*nn]}
   else if(d<0){const sand=[0.40,0.34,0.25],dark=[0.10,0.12,0.09];const k=sstep(0.1,1.6,-h);c=[lerp(sand[0],dark[0],k),lerp(sand[1],dark[1],k),lerp(sand[2],dark[2],k)];
     const pb=0.75+0.5*n2_;c=c.map(v=>v*pb)}
   else if(d<0.9){c=[0.20,0.15,0.11].map(v=>v*(0.8+0.4*n2_))}
   else if(d<3.2){c=[0.52,0.42,0.30].map(v=>v*(0.8+0.4*n2_))}
   else {const g=sstep(3.0,6.0,d+nn*2.0);const sand=[0.45,0.37,0.26],gr=[0.09,0.16,0.05].map(v=>v*(0.6+0.8*nn));c=[lerp(sand[0],gr[0],g),lerp(sand[1],gr[1],g),lerp(sand[2],gr[2],g)]}
   C.push(c[0],c[1],c[2]);}}
 for(let i=0;i<nz;i++)for(let j=0;j<nx;j++){const a=i*(nx+1)+j,b=a+nx+1;I.push(a,b,a+1,b,b+1,a+1)}
 const g=new THREE.BufferGeometry();
 g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));
 g.setIndex(I);g.computeVertexNormals();
 const tex=noiseTexture(256,7.1,9,22);tex.repeat.set(1.4,1.4);
 const mat=new THREE.MeshStandardMaterial({vertexColors:true,roughness:0.95,metalness:0,map:tex,bumpMap:tex,bumpScale:1.5});
 const m=new THREE.Mesh(g,mat);m.receiveShadow=true;m.castShadow=false;return m;
}

/* ---- sungai ---- */
function makeWater(reflTex,res){
 const rings=[];for(let i=0;i<32;i++)rings.push(new THREE.Vector3(0,0,-100));
 const mat=new THREE.ShaderMaterial({
  uniforms:{uRefl:{value:reflTex},uRes:{value:res},uTime:{value:0},uSun:{value:SUN_DIR.clone()},uFog:{value:new THREE.Color(0.52,0.40,0.38)},uFogD:{value:0.0055},uRings:{value:rings},uNow:{value:0}},
  vertexShader:'varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
  fragmentShader:`precision highp float;varying vec3 vW;uniform sampler2D uRefl;uniform vec2 uRes;uniform float uTime,uFogD,uNow;uniform vec3 uSun,uFog;uniform vec3 uRings[32];
  ${COMMON_GLSL}
  float bedDepth(vec2 p){float zb=1.6+0.9*sin(p.x*0.11+0.7)+0.5*sin(p.x*0.29+2.0);float d=zb-p.y;
   float h=0.04+0.10*smoothstep(0.,1.5,d)+2.1*smoothstep(14.,22.,d);if(d<0.)h=0.0;return h;}
  void main(){
   vec2 p=vW.xz;float t=uTime;vec3 V0=cameraPosition-vW;float dist=length(V0);vec3 V=V0/dist;
   vec2 g=vec2(0.);
   g+=vec2(0.012*cos(p.x*0.9+t*0.7)+0.006*cos((p.x*0.6+p.y*0.8)*1.3+t*0.9),0.010*cos(p.y*1.1-t*0.6)+0.007*cos((p.x*0.6+p.y*0.8)*1.3+t*0.9));
   vec2 q=p*2.6+vec2(t*0.22,t*0.08);float e=0.06;
   float n0=fbm(vec3(q,t*0.15)),nx=fbm(vec3(q+vec2(e,0.),t*0.15)),nz=fbm(vec3(q+vec2(0.,e),t*0.15));
   g+=vec2(nx-n0,nz-n0)/e*0.045;
   vec2 q2=p*9.0+vec2(-t*0.35,t*0.2);float m0=vnoise(vec3(q2,t*0.3)),mx=vnoise(vec3(q2+vec2(0.1,0.),t*0.3)),mz=vnoise(vec3(q2+vec2(0.,0.1),t*0.3));
   g+=vec2(mx-m0,mz-m0)*0.025;
   for(int i=0;i<32;i++){vec3 r=uRings[i];float age=uNow-r.z;if(age>0.&&age<2.6){vec2 dv=p-r.xy;float d=length(dv);float rr=age*0.85;float w=exp(-pow((d-rr)*7.,2.))*(1.-age/2.6);g+=(dv/(d+1e-4))*cos((d-rr)*38.)*0.10*w;}}
   g*=1./(1.+dist*0.02);
   vec3 n=normalize(vec3(-g.x,1.,-g.y));
   float ndv=max(dot(n,V),0.0);float F=0.02+0.98*pow(1.-ndv,5.);
   vec2 uv=gl_FragCoord.xy/uRes+vec2(g.x,-g.y*0.0)*0.9*0.0+g*0.55;
   uv=clamp(uv,0.002,0.998);
   vec3 refl=texture2D(uRefl,uv).rgb;
   vec3 R=reflect(-V,n);
   float spk=pow(max(dot(R,uSun),0.),500.);
   float sparkle=spk*(0.4+0.6*vnoise(vec3(p*14.,t*1.5)))*70.;
   float depth=bedDepth(p);
   vec3 deep=vec3(0.018,0.05,0.055),shallow=vec3(0.16,0.20,0.15);
   vec3 body=mix(shallow,deep,smoothstep(0.05,1.0,depth))+vec3(0.55,0.35,0.25)*0.04*pow(max(dot(n,uSun),0.),1.);
   vec3 col=mix(body,refl,clamp(F+0.05,0.,1.))+sparkle*vec3(1.0,0.72,0.42);
   float alpha=mix(0.28,0.97,smoothstep(0.03,0.5,depth));alpha=max(alpha,clamp(F*1.1,0.,1.));
   float fg=1.-exp(-pow(dist*uFogD,2.));
   col=mix(col,uFog,fg*0.75);
   gl_FragColor=vec4(col,alpha);
  }`,
  transparent:true,depthWrite:false});
 const m=new THREE.Mesh(new THREE.PlaneGeometry(900,900,1,1).rotateX(-Math.PI/2),mat);m.position.y=0;m.renderOrder=5;m.frustumCulled=false;return m;
}

/* ---- tumbuhan ---- */
const SWAY_T={value:0};
function swayify(mat,amp){
 mat.onBeforeCompile=sh=>{
  sh.uniforms.uTimeS=SWAY_T;
  sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nuniform float uTimeS;')
   .replace('#include <begin_vertex>','vec3 transformed=vec3(position);float sw=smoothstep(0.0,1.0,transformed.y*'+amp.toFixed(3)+');transformed.x+=sin(uTimeS*1.6+position.x*2.3+position.z*1.7)*0.05*sw;transformed.z+=cos(uTimeS*1.3+position.x*1.9)*0.04*sw;');
 };return mat}
function frondGeo(len,wid,droop,segs){
 const P=[],N=[],I=[];
 for(let j=0;j<=segs;j++){const u=j/segs;const x=u*len,y=-droop*u*u*len+0.12*Math.sin(u*2.0)*len*0.3;const w=wid*Math.sin(Math.PI*Math.min(1,0.15+0.85*u)*0.95)*(1-0.25*u);
  P.push(x,y+0.012,0, x,y-0.02*w*8,-w, x,y-0.02*w*8,w);}
 for(let j=0;j<segs;j++){const a=j*3,b=a+3;I.push(a,b,a+1,b,b+1,a+1,a,a+2,b,b,a+2,b+2)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();return g;
}
function palm(m,rng,x,z,h,lean,col,fronds){
 const y0=groundH(x,z);const segs=8;
 for(let i=0;i<segs;i++){const u0=i/segs,u1=(i+1)/segs,um=(u0+u1)/2;
  const g=new THREE.CylinderGeometry(0.10*(1-u1*0.35),0.115*(1-u0*0.35),h/segs*1.08,7);
  const cx=x+lean*h*um*um,cy=y0+h*um,cz=z;
  m.add(g,compose(cx,cy,cz,0,0,-Math.atan(2*lean*um),1,1,1),[0.14,0.10,0.07],0.3,rng)}
 const topx=x+lean*h,topy=y0+h;
 for(let f=0;f<fronds;f++){
  const a=f/fronds*TAU+rng()*0.3;const L=h*0.5*(0.8+0.4*rng());
  const fg=frondGeo(L,L*0.13,0.5+0.4*rng(),9);
  m.add(fg,compose(topx,topy,z,0,a,0.30+0.25*rng(),1,1,1),(i,v)=>col,0.3,rng);
 }
}
function makeFarJungle(){
 const rng=mulberry(77);const m=new Merger();
 const layers=[{z0:-82,z1:-98,step:2.4,hmin:8,hmax:15,col:[0.05,0.11,0.05]},{z0:-120,z1:-160,step:4,hmin:14,hmax:30,col:[0.045,0.085,0.055]}];
 for(const L of layers){
  for(let x=-260;x<260;x+=L.step*(0.7+0.6*rng())){
   const z=L.z0+(L.z1-L.z0)*rng();const base=groundH(x,z);const gapF=1-0.85*Math.exp(-Math.pow((x-18)/24,2));const h=lerp(L.hmin,L.hmax,rng())*gapF;
   const nb=3+Math.floor(rng()*3);
   for(let b=0;b<nb;b++){const r=h*(0.22+0.16*rng());const bx=x+(rng()-.5)*h*0.7,by=base+h*(0.35+0.55*rng()),bz=z+(rng()-.5)*3;
    const ge=new THREE.IcosahedronGeometry(1,1);
    const mm=compose(bx,by,bz,0,rng()*6,0,r*(1.0+0.3*rng()),r*(0.7+0.3*rng()),r);
    m.add(ge,mm,(i,v,n)=>{const k=clamp(n.y*0.5+0.5,0,1);return [L.col[0]*(0.7+0.9*k),L.col[1]*(0.7+0.9*k),L.col[2]*(0.7+0.7*k)]},0.35,rng);}
  }
 }
 const palms=new Merger();
 for(let i=0;i<34;i++){const x=-110+rng()*220;const z=-78-rng()*14;if(Math.abs(x-18)<26)continue;palm(palms,rng,x,z,10+rng()*7,(rng()-.5)*0.25,[0.06,0.12,0.05],9)}
 const mat=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide});
 const g=new THREE.Group();g.add(new THREE.Mesh(m.build(),mat));g.add(new THREE.Mesh(palms.build(),mat));return g;
}
function makeNearFoliage(){
 const rng=mulberry(31);const m=new Merger();
 // pohon palem besar kiri-depan & kanan
 palm(m,rng,-7.2,2.0,6.2,0.28,[0.05,0.16,0.04],11);
 palm(m,rng,4.8,3.0,5.0,-0.22,[0.06,0.17,0.05],10);
 palm(m,rng,-13,-1.0,8.0,0.1,[0.05,0.14,0.05],10);
 palm(m,rng,11,0.5,7.0,-0.08,[0.05,0.15,0.05],10);
 const mat=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide});swayify(mat,0.12);
 const g=new THREE.Group();g.add(new THREE.Mesh(m.build(),mat));
 // alang-alang
 const R=new Merger();
 function clump(cx,cz,r,n,hmin,hmax){
  for(let i=0;i<n;i++){const a=rng()*TAU,d=Math.sqrt(rng())*r;const x=cx+Math.cos(a)*d,z=cz+Math.sin(a)*d;const y=groundH(x,z)-0.03;
   const h=hmin+(hmax-hmin)*rng();const w=0.0055+0.005*rng();const bend=(rng()-.5)*0.5;
   const P=[],I=[],n_=[];
   const geo=new THREE.BufferGeometry();const pos=[];const segs=4;
   for(let j=0;j<=segs;j++){const u=j/segs;const yy=h*u,xx=bend*u*u*h*0.5;const ww=w*(1-u*0.92);pos.push(xx-ww,yy,0,xx+ww,yy,0)}
   const idx=[];for(let j=0;j<segs;j++){const a0=j*2;idx.push(a0,a0+1,a0+2,a0+1,a0+3,a0+2)}
   geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setIndex(idx);geo.computeVertexNormals();
   R.add(geo,compose(x,y,z,0,rng()*TAU,0,1,1,1),(ii,v)=>{const u=clamp((v.y-y)/h,0,1);return [lerp(0.03,0.30,u),lerp(0.06,0.38,u),lerp(0.02,0.10,u)]},0.4,rng);
  }}
 clump(-4.35,0.9,0.30,90,0.55,1.0);clump(-2.85,0.7,0.28,80,0.5,0.9);
 for(let k=0;k<22;k++){const x=-14+rng()*26;if(Math.abs(x+3.2)<4.8)continue;clump(x,bankZ(x)+0.1+rng()*0.4,1.0,70,0.5,1.2)}
 for(let k=0;k<26;k++){const x=-24+rng()*48;if(Math.abs(x+3.2)<4.8)continue;clump(x,bankZ(x)+1.5+rng()*5,1.2,60,0.4,1.1)}
 const rmat=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide});swayify(rmat,1.0);
 g.add(new THREE.Mesh(R.build(),rmat));
 return g;
}
function makeRocks(){
 const rng=mulberry(5);const m=new Merger();
 const spots=[[-0.2,-1.2,0.3],[2.2,0.6,0.22],[-6.0,0.2,0.28],[3.8,-0.9,0.4],[-2.2,2.4,0.2],[7.0,0.4,0.36]];
 spots.forEach(([x,z,s])=>{
  const ge=new THREE.IcosahedronGeometry(1,2);const pa=ge.attributes.position;
  for(let i=0;i<pa.count;i++){const vx=pa.getX(i),vy=pa.getY(i),vz=pa.getZ(i);const d=1+0.22*(n3(vx*2+x,vy*2,vz*2)-0.5)*2;pa.setXYZ(i,vx*d,vy*d*0.65,vz*d)}
  ge.computeVertexNormals();
  m.add(ge,compose(x,groundH(x,z)+s*0.2,z,rng(),rng()*6,0,s,s,s*1.2),(i,v,n)=>{const k=0.7+0.5*n3(v.x*3,v.y*3,v.z*3);return [0.20*k,0.17*k,0.14*k]},0.2,rng);
 });
 const mat=new THREE.MeshStandardMaterial({vertexColors:true,roughness:0.9});
 const me=new THREE.Mesh(m.build(),mat);me.castShadow=true;me.receiveShadow=true;return me;
}
function makeLog(x,z){
 const g=new THREE.Group();
 const ge=new THREE.IcosahedronGeometry(1,3);const pa=ge.attributes.position;
 for(let i=0;i<pa.count;i++){const vx=pa.getX(i),vy=pa.getY(i),vz=pa.getZ(i);const d=1+0.16*(n3(vx*2.2+3,vy*2.2,vz*2.2)-0.5)*2+0.05*(n3(vx*7,vy*7,vz*7)-0.5);pa.setXYZ(i,vx*d*0.55,Math.max(vy*d*0.36,-0.2),vz*d*0.46)}
 ge.computeVertexNormals();
 const mat=new THREE.MeshStandardMaterial({color:new THREE.Color(0.17,0.145,0.12),roughness:0.92,metalness:0});
 const r=new THREE.Mesh(ge,mat);r.castShadow=true;r.receiveShadow=true;r.rotation.y=0.5;g.add(r);
 [[0.62,0.0,0.15,0.2],[-0.58,0.0,-0.2,0.16],[0.2,0,0.5,0.14]].forEach(([dx,dy,dz,s])=>{const ge2=new THREE.IcosahedronGeometry(1,2);const p2=ge2.attributes.position;for(let i=0;i<p2.count;i++){const vx=p2.getX(i),vy=p2.getY(i),vz=p2.getZ(i);const d=1+0.2*(n3(vx*2+9,vy*2,vz*2)-0.5)*2;p2.setXYZ(i,vx*d,vy*d*0.6,vz*d)}ge2.computeVertexNormals();
  const m2=new THREE.Mesh(ge2,mat);m2.scale.setScalar(s);m2.position.set(dx,dy-0.02,dz);m2.castShadow=true;m2.receiveShadow=true;g.add(m2)});
 g.position.set(x,groundH(x,z)+0.12,z);return g;
}
function makeMist(){
 const c=document.createElement('canvas');c.width=256;c.height=64;const x=c.getContext('2d');const id=x.createImageData(256,64);
 for(let j=0;j<64;j++)for(let i=0;i<256;i++){const u=i/255*2-1,v=j/63*2-1;const e=Math.max(0,1-u*u)*Math.max(0,1-v*v);const nn=n2(i*0.06,j*0.12)*0.6+n2(i*0.16+4,j*0.3)*0.4;const a=Math.pow(e,1.3)*(0.35+0.9*nn);const o=(j*256+i)*4;id.data[o]=255;id.data[o+1]=255;id.data[o+2]=255;id.data[o+3]=clamp(a,0,1)*255}
 x.putImageData(id,0,0);const tex=new THREE.CanvasTexture(c);
 const grp=new THREE.Group();const rng=mulberry(12);
 for(let i=0;i<14;i++){
  const mat=new THREE.MeshBasicMaterial({map:tex,color:new THREE.Color(1.0,0.78,0.62).multiplyScalar(0.55),transparent:true,opacity:0.5,depthWrite:false,fog:false});
  const p=new THREE.Mesh(new THREE.PlaneGeometry(1,1),mat);
  const z=-16-i*5.5-rng()*6;const w=40+rng()*40;p.scale.set(w,2.4+rng()*2.0,1);p.position.set(-30+rng()*40,0.9+rng()*1.8,z);p.renderOrder=6;p.userData.drift=0.12+0.2*rng();grp.add(p)}
 return grp;
}
