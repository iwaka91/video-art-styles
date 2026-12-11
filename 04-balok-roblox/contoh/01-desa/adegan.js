/* Contoh 01 · Balok: "Desa balok" (8 detik). Gerak tokoh, kamera per adegan, teks layar, kilat transisi.
   Pola yang ditiru: animate(t) menggerakkan tokoh, SH = daftar shot kamera {t0,t1,f(u)}, overlay(t) = teks HTML. */
/* ---------- animasi ---------- */
function walkPose(R,ph,amp){const s=Math.sin(ph)*amp;R.legL.rotation.x=s;R.legR.rotation.x=-s;R.armL.rotation.x=-s*0.8;R.armR.rotation.x=s*0.8;R.hip.position.y=1.0+Math.abs(Math.cos(ph))*0.06}
function rest(R){['legL','legR','armL','armR','torso','head'].forEach(k=>{R[k].rotation.set(0,0,0)});R.hip.position.y=1.0}
function animate(t){
 // karakter pemandu: muncul (lompat) lalu melambai sambil bicara
 {const R=kar;const u=t-1.55;R.g.rotation.y=0.12;R.body.position.y=0;R.wL.rotation.set(0,0,0);R.wR.rotation.set(0,0,0);R.head.rotation.set(0,0,0);
  const hop=Math.max(0,Math.sin(clamp(u/0.45,0,1)*Math.PI))*0.7;R.g.position.y=hop;
  const sq=u>0.45&&u<0.65?1-Math.sin((u-0.45)/0.2*Math.PI)*0.12:1;R.g.scale.set(1/Math.sqrt(sq),sq,1/Math.sqrt(sq));
  const wv=ease((u-0.35)/0.3);R.wR.rotation.z=lerp(0,2.5,wv)+Math.sin(u*14)*0.35*wv;R.wR.rotation.x=-0.25*wv;
  R.wL.rotation.z=-0.15-Math.sin(u*7)*0.05;R.head.rotation.z=Math.sin(u*5)*0.08;R.head.rotation.y=-0.25+Math.sin(u*3)*0.05;
  R.perbarui({jaw:Math.max(0,Math.sin(u*9))*wv*(u<1.3?1:0),blink:((t%2.4)<0.13)?1:0});R.body.rotation.z=Math.sin(u*7)*0.04}
 // petani mencangkul
 {const R=far1;rest(R);const c=(t*1.6)%1;const sw=c<0.55?ease(c/0.55):1-easeOut((c-0.55)/0.45);
  R.armR.rotation.x=-2.6+sw*2.2;R.armL.rotation.x=-2.4+sw*2.1;R.armL.rotation.z=0.25;R.torso.rotation.x=0.1+sw*0.35;R.head.rotation.x=0.1}
 // petani menanam (membungkuk)
 {const R=far2;rest(R);const c=Math.sin(t*3.2);R.torso.rotation.x=0.75+c*0.08;R.armR.rotation.x=-0.6+c*0.4;R.armL.rotation.x=-0.3-c*0.3;R.legL.rotation.x=0.2;R.legR.rotation.x=-0.1}
 // ibu membawa bakul berjalan di pematang
 {const R=wom;rest(R);const x=SAWAH.x-12+t*1.0;R.g.position.set(x,0.32,SAWAH.z+0.6);R.g.rotation.y=Math.PI/2;walkPose(R,t*7,0.5);R.armR.rotation.x=0;R.armR.rotation.z=2.9;R.armL.rotation.x=0.3}
 // pejalan di desa (latar karakter)
 {const R=walk2;rest(R);const z=-6+t*1.3;R.g.position.set(1.0,0,z);R.g.rotation.y=0;walkPose(R,t*7.5,0.55)}
 // sapi berjalan menyeberang
 {const R=cw;const x=SAWAH.x-7.8+(t-3.0)*1.9;R.g.position.set(x,0,SAWAH.z+8.2);R.g.rotation.y=Math.PI/2;const ph=t*6.5;
  R.legs[0].rotation.x=Math.sin(ph)*0.45;R.legs[3].rotation.x=Math.sin(ph)*0.45;R.legs[1].rotation.x=-Math.sin(ph)*0.45;R.legs[2].rotation.x=-Math.sin(ph)*0.45;
  R.g.position.y=Math.abs(Math.cos(ph))*0.05;R.tail.rotation.z=Math.sin(t*4)*0.4;R.tail.rotation.x=0.25;
  const moo=ease((t-3.55)/0.2)*(1-ease((t-4.3)/0.2));R.head.rotation.x=-0.45*moo+Math.sin(ph*0.5)*0.05;R.head.rotation.y=-0.5*moo}
 // brahmana berdoa
 {const R=brah;rest(R);const u=t-4.5;const up=ease((u+0.05)/0.35)*(1-ease((u-0.8)/0.3));const sp=ease((u-0.85)/0.25);
  R.armL.rotation.x=-2.7*up-0.9*(1-up)*0.0;R.armR.rotation.x=-2.7*up;R.armL.rotation.z=-0.32*up;R.armR.rotation.z=0.32*up;
  if(sp>0){R.armR.rotation.x=lerp(R.armR.rotation.x,-1.2+Math.sin(u*10)*0.25,sp);R.armL.rotation.x=lerp(R.armL.rotation.x,-0.9,sp);R.armL.rotation.z=lerp(R.armL.rotation.z,0.35,sp);R.armR.rotation.z=lerp(R.armR.rotation.z,-0.2,sp)}
  if(up<0.05&&sp<0.05){R.armL.rotation.x=-1.25;R.armR.rotation.x=-1.25;R.armL.rotation.z=-0.5;R.armR.rotation.z=0.5} // sikap sembah di dada
  R.head.rotation.x=-0.25*up+Math.sin(t*6)*0.03;R.torso.rotation.x=-0.05*up}
 // api dan asap
 FIRE.forEach((m,i)=>{const a=i/7*Math.PI*2;const f=0.6+0.4*Math.abs(Math.sin(t*9+i*1.7));m.position.set(Math.cos(a)*0.22*(i%3?1:0),1.2+0.18*f+(i%3==0?0.25:0),Math.sin(a)*0.22*(i%3?1:0));m.scale.setScalar(f*(i%3==0?1.2:0.9));m.rotation.y=t*2+i});
 fireLight.intensity=2.0+Math.sin(t*23)*0.4+Math.sin(t*37)*0.3;
 SMOKE.forEach((m,i)=>{const p=((t*0.42+i/14)%1);m.position.set(Math.sin(p*6+i)*0.35*p,1.6+p*5.5,Math.cos(p*5+i)*0.25*p);m.scale.setScalar(0.35+p*1.1);m.rotation.set(p*2+i,p*3,i);m.material.opacity=0.45*Math.sin(Math.PI*p)});
 // raja: kepala menoleh lalu mengangkat tangan
 {const R=king;R.armL.rotation.set(-1.4,0,0.15);R.armR.rotation.set(-1.4,0,-0.15);R.head.rotation.set(0,0,0);R.torso.rotation.set(0,0,0);
  const u=t-6.0;const g=ease((u-0.5)/0.45);R.armR.rotation.x=lerp(-1.4,-2.55,g);R.armR.rotation.z=lerp(-0.15,0.25,g)+Math.sin(u*6)*0.06*g;R.head.rotation.y=lerp(0.35,0,ease(u/0.6));R.head.rotation.x=-0.06*g;R.torso.rotation.x=-0.04*g}
 clouds.position.x=t*0.8;
}

/* ---------- kamera per adegan ---------- */
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
const SH=[
 {t0:0,t1:1.6,f:(u)=>({p:V(lerp(-6,0,u),lerp(34,15,easeOut(u)),lerp(58,30,easeOut(u))),l:V(0,lerp(3,7,u),-22),fov:42,sun:[0,-14]})},
 {t0:1.6,t1:3.0,f:(u)=>({p:V(TP.x+lerp(4.6,3.6,u),lerp(3.0,2.85,u),TP.z+lerp(7.8,6.4,u)),l:V(TP.x-0.2,2.05,TP.z),fov:38,sun:[TP.x,TP.z]})},
 {t0:3.0,t1:4.5,f:(u)=>({p:V(SAWAH.x-6.5+u*1.8,2.4,SAWAH.z+18.5),l:V(SAWAH.x-5.6+u*1.8,2.5,SAWAH.z+5),fov:44,sun:[SAWAH.x-5,SAWAH.z+7]})},
 {t0:4.5,t1:6.0,f:(u)=>{const a=lerp(0.42,0.12,u);const r=lerp(7.4,6.4,u);return {p:V(ALT.x+Math.sin(a)*r,lerp(3.0,3.4,u),ALT.z+Math.cos(a)*r),l:V(ALT.x-0.8,lerp(2.4,3.2,u),ALT.z-1.0),fov:44,sun:[ALT.x,ALT.z-4]}}},
 {t0:6.0,t1:8.01,f:(u)=>{const e=easeOut(u);return {p:V(PEN.x+lerp(3.2,1.2,e),lerp(2.8,3.3,e),PEN.z+lerp(14,8.6,e)),l:V(PEN.x,lerp(3.6,4.0,e),PEN.z-0.6),fov:40,sun:[PEN.x,PEN.z]}}},
];

/* ---------- teks di layar ---------- */
const $=id=>document.getElementById(id);
function pop(el,t,t0,t1,dy){const a=backOut((t-t0)/0.32);const o=clamp((t-t0)/0.12,0,1)*(1-clamp((t-(t1-0.18))/0.18,0,1));
 el.style.opacity=o;el.style.transform=(el.classList.contains('pill')?'translateX(-50%) ':'')+`translateY(${(1-a)*(dy||60)}px) scale(${0.6+0.4*a})`}
function overlay(t){
 pop($('t0'),t,0.12,1.62,40);pop($('t1'),t,0.28,1.62);pop($('t2'),t,0.44,1.62);
 const w=Math.sin(t*5)*1.5;$('t2').style.transform+=` rotate(${w*0.6}deg)`;
 pop($('e1'),t,6.55,9,80);pop($('e2'),t,6.75,9,80);
 const b=Math.sin((t-7.1)*6)*0.03*clamp(t-7.1,0,1);if(t>7.1){$('e1').style.transform+=` scale(${1+b})`;$('e2').style.transform+=` scale(${1-b})`}
 // kilat putih tipis di tiap pergantian adegan
 let fl=0;[1.6,3.0,4.5,6.0].forEach(c=>{const d=t-c;if(d>=-0.05&&d<0.2)fl=Math.max(fl,d<0?1+d/0.05*1:1-d/0.2)});
 $('flash').style.opacity=0.55*clamp(fl,0,1)}

window.renderFrame=function(f){const t=f/FPS;animate(t);
 const s=SH.find(s=>t>=s.t0&&t<s.t1)||SH[SH.length-1];const c=s.f(clamp((t-s.t0)/(s.t1-s.t0),0,1));
 camera.position.copy(c.p);camera.lookAt(c.l);camera.fov=c.fov;camera.updateProjectionMatrix();aimSun(c.sun[0],c.sun[1]);
 scene.userData.sky.position.copy(camera.position);
 overlay(t);renderer.render(scene,camera)};
// Contoh ini memakai teks HTML di atas kanvas, jadi alat render mengambil tangkapan layar halaman.
window.tangkapLayar=true;
document.fonts.load('900 100px Montserrat').then(()=>{window.renderFrame(0);window.ready=true});
})();
