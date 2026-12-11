// Contoh 01 · 3D Semu: "Teori lahirnya Bumi" (74,5 detik: hook, sapaan, Big Bang, Nebula, Planetesimal, ajakan).
// Diturunkan dari video nyata; narasi tidak disertakan, maskot diganti Si Bulat.
// Pola yang ditiru:
//   - T = daftar detik penting (dari SRT narasi). Semua gerak dihitung dari T, jadi ganti narasi = ganti angka T.
//   - Tiap bagian (hook, bigbang, nebula, plan, ajak) menggambar dirinya sendiri hanya di jendela waktunya (onwin).
//   - renderAt(t) menggambar latar, semua bagian, pemandu, lalu subtitle.
// ---------- waktu (detik video) ----------
// Di video aslinya semua angka diambil dari SRT narasi (waktu audio + 3,0 detik sisipan perkenalan).
const A=a=>a+3.0;
const T={ hookSwap:2.1, hookEnd:4.4, introIn:4.4, halo:4.5, yuk:6.23, introOut:7.4,
 bb0:A(4.90), bbNum:A(7.25), bbDense:A(10.58), bbExp:A(15.15), bbCool:A(16.74), bbGrav:A(18.67), bbSolar:A(22.55), bbEnd:A(24.81),
 nb0:A(25.42), nbCloud:A(30.09), nbShrink:A(33.43), nbFlat:A(36.28), nbSun:A(38.51), nbRing:A(40.36), nbEnd:A(44.22),
 pl0:A(44.81), plSun:A(49.03), plStar:A(50.68), plPull:A(53.13), plCool:A(56.10), plMerge:A(60.42), plEarth:A(64.40), plEnd:A(65.31),
 aj0:A(65.92), end:A(71.02) };


// ---------- HOOK + PERKENALAN ----------
function hook(t){const o=1-P(t,T.hookEnd,.6);if(o<=0)return;ctx.save();ctx.globalAlpha=o;
 if(t<T.hookSwap){const e=popA(t,.12,.5);ctx.globalAlpha=o*e.a*(1-P(t,T.hookSwap-.15,.15));txt('Bumi pernah',CX,410,96,WHITE,{st:10,sc:'#0B0E2A'});txt('tidak ada.',CX,512,96,YEL,{st:10,sc:'#0B0E2A'});
  ctx.globalAlpha=o*.6;ctx.setLineDash([22,18]);ctx.lineWidth=5;ctx.strokeStyle='#8FA0FF';ctx.beginPath();ctx.arc(CX,CY,230+6*Math.sin(t*3),0,7);ctx.stroke();ctx.setLineDash([]);
  ctx.globalAlpha=o*.5;txt('?',CX,CY,200,'#8FA0FF');}
 else{const e=popA(t,T.hookSwap,.5);ctx.globalAlpha=o*e.a;txt('Bagaimana Bumi',CX,410+30*(1-eo(e.p)),84,WHITE,{st:10,sc:'#0B0E2A'});txt('ini lahir?',CX,508+30*(1-eo(e.p)),104,YEL,{st:10,sc:'#0B0E2A'});
  ctx.globalAlpha=o;const u=P(t,T.hookSwap,1.0);glow(CX,CY,lerp(40,420,eo(u)),[255,240,200],.9*(1-.5*u));
  const eth=P(t,T.hookSwap+.35,.9);earth(CX,CY,230*back(eth),t*.9,1);
  ctx.globalAlpha=o*(1-P(t,T.hookSwap+.9,.6))*.9;ctx.lineWidth=8;ctx.strokeStyle='rgba(255,255,255,.7)';ctx.beginPath();ctx.arc(CX,CY,lerp(30,520,eo(P(t,T.hookSwap,.9))),0,7);ctx.stroke();}
 ctx.restore();}
// Karakter pemandu (slot karakter): menyapa di tengah, lalu mengecil ke pojok kiri bawah selama isi.
function pemanduMain(t){if(t<T.introIn||t>T.end+.5)return;const e=popA(t,T.introIn,.6);
 const mv=eio(P(t,T.introOut,.7)),mv2=eio(P(t,T.aj0-.4,.6));
 let cx=lerp(CX,170,mv),by=lerp(1250,1290,mv),h=lerp(560,330,mv);
 cx=lerp(cx,250,mv2);h=lerp(h,330,mv2);
 let pose='sapa';if(t>=T.introOut+.5)pose=(t>T.nb0-.1&&t<T.pl0-.2)?'pikir':'tunjuk';if(t>=T.aj0-.4)pose='pikir';
 const bicara=t>T.halo&&t<T.introOut-.2;
 pemandu(pose,cx,by,h,t,{bicara,a:e.a*(1-P(t,T.end+.1,.4)),sx:lerp(.85,1,e.s),sy:lerp(.7,1,e.s)});}

// ---------- BIG BANG ----------
const BBP=(()=>{const r=rr(11),a=[];for(let i=0;i<720;i++)a.push({u:r(),v:r(),w:r(),ang:r()*6.283,arm:i%2,k:r()});return a;})();
function bigbang(t){const t0=T.bb0,t1=T.bbEnd+.2;const o=onwin(t,t0-.1,t1,.4,.5);if(o<=0)return;ctx.save();ctx.globalAlpha=o;
 const hot=[255,248,215],warm=[255,150,50],cool=[120,70,160],blue=[70,90,190];
 // titik awal
 if(t<T.bbExp+.1){const pu=1+.25*Math.sin(t*9);glow(CX,CY,60*pu,[255,240,200],.9);ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(CX,CY,5+2*Math.sin(t*9),0,7);ctx.fill();
  if(t>T.bbNum){const q=P(t,T.bbDense,T.bbExp-T.bbDense);glow(CX,CY,60+110*q*q,[255,250,230],.5+.5*q);}}
 // bola api
 const pe=P(t,T.bbExp,3.2),R=lerp(6,300,eo5(pe)),temp=P(t,T.bbExp+.4,T.bbCool+1.4-(T.bbExp+.4));
 let col=temp<.5?mix(hot,warm,temp*2):mix(warm,cool,(temp-.5)*2);if(t>T.bbCool+1.4)col=mix(cool,blue,P(t,T.bbCool+1.4,2));
 const fade=1-P(t,T.bbGrav+.3,1.6);
 if(t>=T.bbExp&&fade>0){glow(CX,CY,R*1.5,col,.85*fade);sphere(CX,CY,R*.75,rgba(mix(col,[255,255,255],.5),1),rgba(col,.95),rgba(mix(col,[20,10,40],.6),.9),fade);
  ctx.lineWidth=10*(1-pe)+2;ctx.strokeStyle=rgba([255,255,255],.7*(1-pe)*fade);ctx.beginPath();ctx.arc(CX,CY,R*1.12,0,7);ctx.stroke();
  const fl=1-P(t,T.bbExp,.55);if(fl>0){ctx.fillStyle=rgba([255,255,255],.75*fl);ctx.fillRect(0,0,W,H);}}
 // partikel: ledakan -> awan -> galaksi
 ctx.globalCompositeOperation='lighter';
 const spin=(t-T.bbGrav)*.35;const g=eio(P(t,T.bbGrav,2.4));
 for(const p of BBP){if(t<T.bbExp)break;const ex=eo5(P(t,T.bbExp+p.k*.3,2.8));
  const rad=lerp(0,330*(.25+.75*Math.sqrt(p.u)),ex),a0=p.ang+(1-ex)*0;let x=CX+rad*Math.cos(a0),y=CY+rad*Math.sin(a0)*(.9+.1*p.v);
  const rg=40+330*Math.pow(p.u,.7),ag=p.arm*Math.PI+rg*.019+spin+p.v*.35,gx=CX+rg*Math.cos(ag),gy=CY+rg*Math.sin(ag)*.55+(p.w-.5)*30*(1-rg/320);
  x=lerp(x,gx,g);y=lerp(y,gy,g);
  const tc=P(t,T.bbExp+.6,2.4);const c=g>.3?mix([200,220,255],[255,225,160],1-rg/320):mix(mix(hot,warm,tc),blue,P(t,T.bbCool,1.5));
  const a=(.25+.5*p.w)*clamp(ex*3)*(g>0?1:1);ctx.fillStyle=rgba(c,a);ctx.beginPath();ctx.arc(x,y,1.4+p.w*2.2*(1-.4*g),0,7);ctx.fill();}
 ctx.globalCompositeOperation='source-over';
 if(g>.2){glow(CX,CY,130*g,[255,225,160],.65*g);glow(CX,CY,60,[255,250,230],.8*g);
  const mk=P(t,T.bbSolar,.5);if(mk>0){const rg=190,ag=1*Math.PI+rg*.019+spin,mx=CX+rg*Math.cos(ag),my=CY+rg*Math.sin(ag)*.48;const pr=(t*1.4)%1;
   ctx.lineWidth=4;ctx.strokeStyle=rgba([255,200,60],.9*(1-pr)*mk);ctx.beginPath();ctx.arc(mx,my,12+34*pr,0,7);ctx.stroke();ctx.fillStyle=rgba([255,215,70],mk);ctx.beginPath();ctx.arc(mx,my,7,0,7);ctx.fill();}}
 ctx.restore();
 header(t,t0+.05,T.bbEnd+.1,'TEORI 1','BIG BANG','Asal alam semesta');
 caps(t,[[T.bbNum,T.bbExp-.3,'13,8 miliar','tahun lalu'],[T.bbExp,T.bbExp+2.2,'Titik panas & padat','sangat kecil'],[T.bbExp+2.2,T.bbCool-.1,'Mengembang','sangat cepat'],[T.bbCool,T.bbGrav-.2,'Mendingin',''],[T.bbGrav,T.bbSolar-.2,'Gravitasi','mengumpulkan gas'],[T.bbSolar,T.bbEnd,'Bintang & galaksi','tempat Tata Surya lahir']],o);}

// ---------- NEBULA ----------
const NBP=(()=>{const r=rr(23),a=[];for(let i=0;i<820;i++){let x,y,z;do{x=r()*2-1;y=r()*2-1;z=r()*2-1}while(x*x+y*y+z*z>1);const k=Math.pow(Math.hypot(x,y,z),.6)/Math.max(.001,Math.hypot(x,y,z));a.push({x:x*k,y:y*k,z:z*k,ring:i%4,w:r(),j:r()-.5,tone:r()});}return a;})();
const TH=(()=>{const a=[0],dt=1/60;for(let i=1;i<=60*80;i++){const t=i*dt;const w=t<T.nbShrink?.35:t<T.nbFlat?lerp(.35,3.0,eio(P(t,T.nbShrink,T.nbFlat-T.nbShrink))):3.0;a.push(a[i-1]+w*dt);}return a;})();
const th=t=>{const f=clamp(t,0,79.9)*60,i=Math.floor(f);return lerp(TH[i],TH[i+1],f-i);};
const PLN=[{r:110,sz:15,c:['#E8C9A0','#B9885A','#5C3B22'],w:1.7},{r:170,sz:22,c:['#8FD0FF','#3A7BD8','#122E78'],w:1.2},{r:230,sz:30,c:['#F4A576','#C4553A','#5A1F14'],w:.85},{r:290,sz:42,c:['#F6E2B6','#D6A55E','#7A5426'],w:.62}];
function nebula(t){const t0=T.nb0,t1=T.nbEnd+.3;const o=onwin(t,t0-.1,t1,.5,.5);if(o<=0)return;ctx.save();ctx.globalAlpha=o;
 const S=t<T.nbFlat?lerp(330,215,eio(P(t,T.nbShrink,T.nbFlat-T.nbShrink))):lerp(215,285,eio(P(t,T.nbFlat,2.2)));
 const f=lerp(1,.09,eio(P(t,T.nbFlat,2.4)));const tilt=lerp(.25,.62,eio(P(t,T.nbFlat,2.4))),ct=Math.cos(tilt),st=Math.sin(tilt);
 const sunP=P(t,T.nbSun,.9),sunR=70*back(sunP);const e1=eio(P(t,T.nbRing,1.2)),e2=eio(P(t,T.nbRing+1.0,1.3)),e3=P(t,T.nbRing+2.0,.9);
 const TT=th(t);glow(CX,CY,S*1.3,[150,100,220],.28*(1-.7*P(t,T.nbSun,1.5)));
 const pts=[];
 for(const p of NBP){const r0=Math.hypot(p.x,p.z),a0=Math.atan2(p.z,p.x)+TT;let r=r0*S,phi=a0,y=p.y*S*f;
  if(t>T.nbRing){const ring=PLN[p.ring],rR=ring.r+p.j*30*(1-e2);r=lerp(r,rR,e1);y=lerp(y,p.j*10*(1-e2),e1);const pk=T.nbRing+0.0;const phiK=1.3+p.ring*1.7+ring.w*(t-pk);phi=a0+wrap(phiK-a0)*e2;}
  const x=r*Math.cos(phi),z=r*Math.sin(phi);const yy=y*ct-z*st,zz=y*st+z*ct;pts.push([CX+x,CY+yy*1+z*0+(-0)*0,zz,p]);}
 // proyeksi miring: y layar = y*cos - z*sin ; sudah di atas
 ctx.globalCompositeOperation='lighter';
 let gi=0;for(const [x,y,z,p] of pts){if((gi++)%34===0){glow(x,y,60+p.w*70,mix([120,90,230],[255,120,190],p.tone),.13*(1-.9*P(t,T.nbSun,1.5)));}const d=.6+.4*(z/(S+200)+.5);const tn=mix([130,170,255],[255,150,210],p.tone);let a=(.28+.5*p.w)*d*(1-.85*e3);ctx.fillStyle=rgba(tn,a);ctx.beginPath();ctx.arc(x,y,1.6+p.w*2.6,0,7);ctx.fill();}
 ctx.globalCompositeOperation='source-over';
 if(t>T.nbRing+.4){ctx.save();ctx.lineWidth=2;ctx.strokeStyle='rgba(255,255,255,'+(.22*e1)+')';for(const pl of PLN){ctx.beginPath();ctx.ellipse(CX,CY,pl.r,pl.r*st,0,0,7);ctx.stroke();}ctx.restore();}
 if(sunR>0){glow(CX,CY,sunR*2.6,[255,190,70],.8);sphere(CX,CY,sunR,'#FFF6C2','#FFB93C','#D9601A');}
 if(e3>0){const arr=PLN.map((pl,k)=>{const phi=1.3+k*1.7+pl.w*(t-T.nbRing);const x=pl.r*Math.cos(phi),z=pl.r*Math.sin(phi);return [CX+x,CY+z*st,z,pl,k];}).sort((a,b)=>a[2]-b[2]);
  for(const [x,y,z,pl,k] of arr){const s=pl.sz*back(e3);glow(x,y,s*1.9,[200,220,255],.22);sphere(x,y,s,pl.c[0],pl.c[1],pl.c[2]);if(k===3){ctx.save();ctx.strokeStyle='rgba(240,215,160,.8)';ctx.lineWidth=5;ctx.beginPath();ctx.ellipse(x,y,s*1.8,s*.45,-.3,0,7);ctx.stroke();ctx.restore();}}}
 ctx.restore();
 header(t,t0+.05,T.nbEnd+.1,'TEORI 2','NEBULA','Immanuel Kant & Pierre Laplace');
 caps(t,[[T.nbCloud,T.nbShrink-.1,'Kabut gas & debu','berputar'],[T.nbShrink,T.nbFlat-.1,'Menyusut','berputar makin cepat'],[T.nbFlat,T.nbSun-.1,'Pipih','seperti piringan'],[T.nbSun,T.nbRing-.1,'Pusat jadi','Matahari'],[T.nbRing,T.nbEnd,'Cincin materi','memadat jadi planet']],o);}

// ---------- PLANETESIMAL ----------
const PLP=(()=>{const r=rr(41),a=[];for(let i=0;i<84;i++)a.push({te:r(),ang:(r()-.5)*1.6,sp:.7+r()*.6,off:(r()-.5)*40,c:i%14,j:[r()-.5,r()-.5],sz:1.6+r()*2.4});return a;})();
const SUN={x:400,y:800,r:125};
const CLU=(()=>{const r=rr(5),a=[];for(let i=0;i<14;i++)a.push({x:600+r()*260,y:600+r()*380,g:i%4});return a;})();
const MRG=[{x:640,y:700},{x:790,y:790},{x:650,y:900},{x:810,y:930}];
function starPos(t){const u=P(t,T.plStar,4.0);return {x:1250-1500*lerp(u,eio(u),.25),y:470-40*Math.sin(u*3.14)};}
function plan(t){const t0=T.pl0,t1=T.plEnd+.3;const o=onwin(t,t0-.1,t1,.5,.5);if(o<=0)return;ctx.save();ctx.globalAlpha=o;
 const sp=popA(t,T.plSun-.5,.6);const sunPulse=1+.015*Math.sin(t*4);
 if(sp.a>0){glow(SUN.x,SUN.y,SUN.r*2.4,[255,190,70],.7*sp.a);sphere(SUN.x,SUN.y,SUN.r*sunPulse*(.4+.6*sp.s),'#FFF6C2','#FFB93C','#D9601A',sp.a);}
 const sp2=starPos(t),sa=P(t,T.plStar-.3,.4)*(1-P(t,T.plStar+3.8,.3));
 if(sa>0){glow(sp2.x,sp2.y,170,[170,210,255],.7*sa);sphere(sp2.x,sp2.y,64,'#FFFFFF','#9FD0FF','#3A6FD6',sa);}
 // nama penemu (menunggu Matahari muncul)
 for(const [nm,ta,y] of [['Thomas Chamberlin',A(46.7),640],['Forest Moulton',A(47.6),760]]){const e=popA(t,ta,.5),f=1-P(t,T.plSun-.6,.4);if(e.a>0&&f>0){ctx.save();ctx.globalAlpha=e.a*f;ctx.translate(CX,y+20*(1-eo(e.p)));ctx.scale(.85+.15*e.s,.85+.15*e.s);pill(0,0,600,100,'rgba(255,255,255,.96)',{stroke:NAVY,lw:5});txt(nm,0,3,44,NAVY,{w:800});ctx.restore();}}
 // materi tertarik
 const tp=T.plPull;ctx.globalCompositeOperation='lighter';
 for(const p of PLP){const te=lerp(tp-.2,tp+1.9,p.te);if(t<te)continue;const s=starPos(te);let dx=s.x-SUN.x,dy=s.y-SUN.y;const L=Math.hypot(dx,dy);dx/=L;dy/=L;
  const an=Math.atan2(dy,dx)+p.ang*.3,ux=Math.cos(an),uy=Math.sin(an);const p0x=SUN.x+ux*SUN.r,p0y=SUN.y+uy*SUN.r;const tau=t-te,TL=3.6,k=Math.min(tau,TL)*(1-Math.min(tau,TL)/(2*TL));
  let x=p0x+ux*210*p.sp*k+-uy*p.off*k*.6,y=p0y+uy*210*p.sp*k+ux*p.off*k*.6;
  const cl=P(t,T.plCool,2.6),c=CLU[p.c];x=lerp(x,c.x+p.j[0]*26,eio(cl));y=lerp(y,c.y+p.j[1]*26,eio(cl));
  const mg=eio(P(t,T.plMerge+.2,2.6)),m=MRG[c.g];x=lerp(x,m.x,mg);y=lerp(y,m.y,mg);
  const col=mix([255,210,120],[170,150,140],P(t,T.plCool,2.0));ctx.fillStyle=rgba(col,(.8)*(1-.9*P(t,T.plMerge+1.5,1.2)));ctx.beginPath();ctx.arc(x,y,p.sz*(1+.0),0,7);ctx.fill();}
 ctx.globalCompositeOperation='source-over';
 // gumpalan (planetesimal) tampak sebagai batu kecil
 const rk=P(t,T.plCool+1.3,1.4)*(1-P(t,T.plMerge+1.8,.9));
 if(rk>0)for(const c of CLU){const mg=eio(P(t,T.plMerge+.2,2.6)),m=MRG[c.g],x=lerp(c.x,m.x,mg),y=lerp(c.y,m.y,mg);sphere(x,y,9*rk,'#D9CFC4','#8E8277','#4A423B',rk);}
 // planet hasil gabungan
 const pg=P(t,T.plMerge+1.8,1.4);
 if(pg>0)MRG.forEach((m,k)=>{if(k===1){const eP=P(t,T.plEarth+.0,.7);const rE=lerp(38,92,eo(eP));earth(m.x,m.y,rE*back(pg),t*.8,1);return;}const rad=[34,0,40,28][k]*back(pg);const cs=[['#E8C9A0','#B9885A','#5C3B22'],0,['#F4A576','#C4553A','#5A1F14'],['#C9D6E8','#7C93B6','#3B4B68']][k];sphere(m.x,m.y,rad,cs[0],cs[1],cs[2]);
  const fl=1-P(t,T.plMerge+1.8+k*.1,.5);if(fl>0){ctx.lineWidth=6;ctx.strokeStyle=rgba([255,255,255],fl);ctx.beginPath();ctx.arc(m.x,m.y,rad+10+30*(1-fl),0,7);ctx.stroke();}});
 ctx.restore();
 header(t,t0+.05,T.plEnd+.1,'TEORI 3','PLANETESIMAL','Chamberlin & Moulton');
 caps(t,[[T.plSun,T.plStar-.1,'Matahari','sudah ada'],[T.plStar,T.plPull-.1,'Bintang lain','melintas dekat'],[T.plPull,T.plCool-.1,'Tarikannya','menarik materi Matahari'],[T.plCool,T.plMerge-.1,'Materi mendingin','jadi gumpalan: planetesimal'],[T.plMerge,T.plEarth-.05,'Bertabrakan','bergabung, tumbuh jadi planet'],[T.plEarth,T.plEnd,'Termasuk Bumi','']],o);}

// ---------- AJAKAN KOMENTAR ----------
function ajak(t){if(t<T.aj0-.3)return;const o=clamp((t-(T.aj0-.3))/.4)*(1-P(t,T.end+.1,.4));ctx.save();ctx.globalAlpha=o;
 const q=popA(t,T.aj0,.5);ctx.globalAlpha=o*q.a;txt('Teori mana yang',CX,350+20*(1-eo(q.p)),68,WHITE,{st:9,sc:'#0B0E2A'});txt('paling kuat?',CX,432+20*(1-eo(q.p)),82,YEL,{st:9,sc:'#0B0E2A'});
 const items=[['Big Bang','#3FA7A3'],['Nebula','#A06BE0'],['Planetesimal','#F7A623']];
 items.forEach(([s,c],i)=>{const e=popA(t,T.aj0+.5+i*.3,.45);ctx.globalAlpha=o*e.a;ctx.save();ctx.translate(CX,550+i*108+20*(1-eo(e.p)));ctx.scale(.85+.15*e.s,.85+.15*e.s);pill(0,0,560,92,c,{stroke:'#fff',lw:5});txt(s,0,3,46,'#fff',{w:800,st:0});ctx.restore();});
 const e4=popA(t,A(67.97),.5);ctx.globalAlpha=o*e4.a;ctx.save();ctx.translate(CX,896+16*(1-eo(e4.p)));pill(0,0,560,92,'rgba(255,255,255,.08)',{stroke:'#B9C2FF',lw:4,dash:[14,10]});txt('Atau pendapat lain?',0,3,40,'#DDE2FF',{w:700});ctx.restore();
 const e5=popA(t,A(69.94),.55);if(e5.a>0){ctx.globalAlpha=o*e5.a;ctx.save();ctx.translate(690,1150+18*(1-eo(e5.p)));ctx.scale(.8+.2*e5.s,.8+.2*e5.s);pill(0,0,260,120,'#fff',{stroke:NAVY,lw:5});
  ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(-90,50);ctx.lineTo(-130,100);ctx.lineTo(-40,56);ctx.fill();ctx.fillStyle=YEL;[-56,0,56].forEach((dx,i)=>{ctx.beginPath();ctx.arc(dx,Math.sin(t*6+i)*5,15,0,7);ctx.fill();});ctx.restore();}
 ctx.restore();}

// ---------- SUBTITLE (contoh; bila ada narasi, isi dari SRT) ----------
const SUBS=[[.2,2.0,'Bumi pernah tidak ada.'],[2.1,4.3,'Lalu, bagaimana Bumi ini lahir?'],[4.5,6.1,'Halo, aku Si Bulat.'],[6.23,7.3,'Yuk, kita bahas!']];
const subtitles=buatSubtitle(SUBS,['tidak','ada','lahir','Bumi','Si','Bulat']);

// ---------- RAKIT ----------
function renderAt(t){ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
 bg(t);hook(t);bigbang(t);nebula(t);plan(t);ajak(t);pemanduMain(t);subtitles(t);}
window.renderFrame=n=>renderAt(n/30);
window.TL=T;
(async()=>{const f=(n,w)=>new FontFace('Poppins',`url(../../../_umum/huruf/${n})`,{weight:w}).load().then(x=>document.fonts.add(x));
 await Promise.all([f('Poppins-Bold.ttf','700'),f('Poppins-Medium.ttf','500'),f('Poppins-Bold.ttf','800'),f('Poppins-Medium.ttf','600')]);
 renderAt(0);window.ready=true;})();
