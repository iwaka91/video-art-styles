// ===== Mesin 3D Semu (kanvas 2D) =====
// Kesan 3D dari bola bergradasi, cahaya (glow), perspektif miring, dan ribuan partikel, tanpa WebGL.
// Dimuat sebagai skrip biasa; butuh <canvas id="c" width="1080" height="1920"> di halaman.
// Isi: konstanta, easing (eo, eo5, eio, back), rng berbenih (rr), warna (rgba, mix), teks (txt), pil (pill),
// muncul (popA, onwin), latar luar angkasa (bg), cahaya (glow), bola berbayang (sphere), Bumi berputar (earth),
// judul berlencana (header), subtitle kotak putih (buatSubtitle).
const W=1080,H=1920,CX=520,CY=800;
const cv=document.getElementById('c'),ctx=cv.getContext('2d');
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,x)=>a+(b-a)*x,P=(t,t0,d)=>clamp((t-t0)/d);
const eo=x=>1-Math.pow(1-x,3),eo5=x=>1-Math.pow(1-x,5),eio=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const back=x=>{if(x<=0)return 0;if(x>=1)return 1;const c=2.2;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const rr=(s=>()=>(s=(s*1664525+1013904223)%4294967296)/4294967296);
const rgba=(c,a)=>`rgba(${c[0]|0},${c[1]|0},${c[2]|0},${clamp(a)})`;
const mix=(a,b,x)=>[lerp(a[0],b[0],x),lerp(a[1],b[1],x),lerp(a[2],b[2],x)];
const wrap=a=>{while(a>Math.PI)a-=2*Math.PI;while(a<-Math.PI)a+=2*Math.PI;return a};
const NAVY='#23263F',YEL='#FFC843',RED='#F05A3B',WHITE='#FFFFFF';

function txt(s,x,y,size,col,o={}){ctx.save();ctx.font=`${o.w||700} ${size}px Poppins`;ctx.textAlign=o.al||'center';ctx.textBaseline='middle';ctx.globalAlpha=o.a??1;
 if(o.st){ctx.lineWidth=o.st;ctx.strokeStyle=o.sc||NAVY;ctx.lineJoin='round';ctx.strokeText(s,x,y);}ctx.fillStyle=col;ctx.fillText(s,x,y);ctx.restore();}
function pill(x,y,w,h,fill,o={}){ctx.save();ctx.globalAlpha=o.a??1;ctx.fillStyle=fill;ctx.beginPath();ctx.roundRect(x-w/2,y-h/2,w,h,o.r??h/2);ctx.fill();if(o.stroke){ctx.lineWidth=o.lw||5;ctx.strokeStyle=o.stroke;if(o.dash)ctx.setLineDash(o.dash);ctx.stroke();}ctx.restore();}
function popA(t,t0,d=.45){const p=P(t,t0,d);return {p,s:back(p),a:clamp(p*3)};}
function onwin(t,t0,t1,fin=.4,fout=.35){return clamp((t-t0)/fin)*(1-clamp((t-t1)/fout));}

// ---------- latar ----------
const STARS=(()=>{const r=rr(7),a=[];for(let i=0;i<300;i++)a.push({x:r()*W,y:r()*H,z:.2+r()*.8,ph:r()*6.28,s:.6+r()*1.8});return a;})();
function bg(t){const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#090B1F');g.addColorStop(.5,'#12163A');g.addColorStop(1,'#0A0C22');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 ctx.save();for(const s of STARS){const tw=.55+.45*Math.sin(t*1.6+s.ph);const y=(s.y+t*6*s.z)%H;ctx.globalAlpha=.25+.6*s.z*tw;ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(s.x,y,s.s*s.z,0,7);ctx.fill();}ctx.restore();
 const v=ctx.createRadialGradient(W/2,H/2,H*.25,W/2,H/2,H*.75);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.45)');ctx.fillStyle=v;ctx.fillRect(0,0,W,H);}
function glow(x,y,r,c,a){if(r<=0||a<=0)return;const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,rgba(c,a));g.addColorStop(.4,rgba(c,a*.35));g.addColorStop(1,rgba(c,0));ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();}
function sphere(x,y,r,c0,c1,c2,a=1){if(r<=0.3)return;ctx.save();ctx.globalAlpha=a;const g=ctx.createRadialGradient(x-r*.38,y-r*.4,r*.04,x,y,r*1.02);g.addColorStop(0,c0);g.addColorStop(.5,c1);g.addColorStop(1,c2);ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.restore();}

// ---------- Bumi 3D semu ----------
const LAND=[[0.2,0.5,.28,.2],[0.7,.15,.2,.28],[1.6,.4,.3,.18],[2.1,-.1,.22,.3],[2.9,.55,.26,.16],[3.6,.1,.3,.22],[4.4,-.35,.22,.2],[5.2,.35,.28,.2],[5.8,-.15,.2,.26],[1.1,-.7,.3,.1]];
function earth(x,y,r,rot,a=1){if(r<1||a<=0)return;ctx.save();ctx.globalAlpha=a;glow(x,y,r*1.55,[90,170,255],.45);
 sphere(x,y,r,'#8FD0FF','#2F7BE0','#0E3A9A');
 ctx.save();ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.clip();
 for(const [lon,lat,sx,sy] of LAND){const L=lon+rot,c=Math.cos(L);if(c<-.25)continue;const px=x+r*Math.cos(lat)*Math.sin(L),py=y-r*Math.sin(lat);const w=r*sx*Math.max(.12,c),h=r*sy;
  const g=ctx.createRadialGradient(px-w*.2,py-h*.3,1,px,py,Math.max(w,h));g.addColorStop(0,'#9AD86A');g.addColorStop(1,'#3E9250');ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(px,py,w,h,Math.sin(lon*3)*.5,0,7);ctx.fill();}
 for(let i=0;i<5;i++){const L=rot*1.25+i*1.3,c=Math.cos(L);if(c<0)continue;ctx.globalAlpha=a*.5*c;ctx.fillStyle='#fff';ctx.beginPath();ctx.ellipse(x+r*.8*Math.sin(L),y+r*(.5-i*.25),r*.28*c,r*.05,0,0,7);ctx.fill();}
 ctx.globalAlpha=a;const sh=ctx.createRadialGradient(x-r*.45,y-r*.45,r*.3,x+r*.25,y+r*.25,r*1.15);sh.addColorStop(0,'rgba(0,0,20,0)');sh.addColorStop(.6,'rgba(0,0,25,.08)');sh.addColorStop(1,'rgba(0,0,30,.55)');ctx.fillStyle=sh;ctx.fillRect(x-r,y-r,2*r,2*r);
 ctx.restore();
 ctx.lineWidth=r*.04;ctx.strokeStyle='rgba(140,200,255,.55)';ctx.beginPath();ctx.arc(x,y,r*1.01,0,7);ctx.stroke();
 const hl=ctx.createRadialGradient(x-r*.45,y-r*.5,0,x-r*.45,y-r*.5,r*.35);hl.addColorStop(0,'rgba(255,255,255,.35)');hl.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=hl;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();
 ctx.restore();}

// ---------- komponen teks layar ----------
// caps(t, daftar, o): tempat keterangan kecil per tahap. Di video asli sengaja dimatikan (cukup subtitle); boleh diisi.
function caps(){}
function header(t,t0,t1,badge,title,sub){const e=popA(t,t0,.55),o=onwin(t,t0,t1,.01,.4);if(e.a<=0||o<=0)return;const y=330+40*(1-eo(e.p));
 ctx.save();ctx.globalAlpha=o*e.a;
 pill(CX,y,760,116,'rgba(255,255,255,.96)',{stroke:NAVY,lw:5});
 pill(CX-250,y,190,84,YEL,{});txt(badge,CX-250,y+2,34,NAVY,{w:800});
 txt(title,CX+90,y+2,title.length>10?46:56,NAVY,{w:800});
 ctx.restore();
 if(sub){const e2=popA(t,t0+.9,.5);if(e2.a>0){ctx.save();ctx.globalAlpha=o*e2.a;pill(CX,y+92,Math.max(380,sub.length*21+70),56,'rgba(35,38,63,.92)',{stroke:YEL,lw:3});txt(sub,CX,y+94,28,'#FFE9A8',{w:600});ctx.restore();}}}

// ---------- SUBTITLE (dibakar, gaya Kutai) ----------
// SUBS = [[mulai, selesai, 'teks'], ...]; kata yang ada di KUNCI ditulis merah.
function buatSubtitle(SUBS,KUNCI=[]){const KEY=new Set(KUNCI);return function subtitles(t){const S=SUBS;let ci=-1;for(let i=0;i<S.length;i++){if(t>=S[i][0]-.02)ci=i;}if(ci<0)return;const c=S[ci],nx=S[ci+1];const end=Math.min(c[1]+.12,nx?nx[0]-.04:999);if(t>end)return;
 const a=P(t,c[0],.16),b=P(t,end-.1,.1);const size=42,maxW=900,lh=58;ctx.save();ctx.font=`700 ${size}px Poppins`;
 const words=c[2].split(' '),sp=ctx.measureText(' ').width,lines=[[]];let lw=0;for(const w of words){const ww=ctx.measureText(w).width;if(lw+ww>maxW&&lines[lines.length-1].length){lines.push([]);lw=0;}lines[lines.length-1].push(w);lw+=ww+sp;}
 const widths=lines.map(L=>ctx.measureText(L.join(' ')).width);const bw=Math.max(...widths)+70,bh=lines.length*lh+40;
 ctx.globalAlpha=clamp(a*1.5)*(1-b);ctx.translate(500,1380+14*(1-eo(a)));const sc=lerp(.94,1,eo(a));ctx.scale(sc,sc);
 ctx.shadowColor='rgba(0,0,0,.4)';ctx.shadowBlur=18;ctx.shadowOffsetY=8;pill(0,0,bw,bh,'#fff',{r:30,stroke:NAVY,lw:5});ctx.shadowColor='transparent';
 ctx.textAlign='left';ctx.textBaseline='middle';lines.forEach((L,i)=>{const y=-bh/2+20+lh*(i+.5)+3;let x=-widths[i]/2;L.forEach(w=>{const clean=w.replace(/[.,?!:]/g,'');ctx.fillStyle=KEY.has(clean)?RED:NAVY;ctx.fillText(w,x,y);x+=ctx.measureText(w).width+sp;});});
 ctx.restore();}}
