// ===== Mesin Video Motion 2D: inti =====
// Warna, easing, animasi muncul/hilang (inout, pop), transformasi SVG, teks, pil, kartu, ikon.
// Semua fungsi mengembalikan potongan SVG (string). t = detik video.
const W=1080,H=1920,FPS=30;
const C={navy:'#23263F',ink:'#1B1E33',cream:'#FFF6E6',yel:'#FFC843',red:'#F05A3B',org:'#F7A623',pink:'#FFB3C1',white:'#FFFFFF',
 stone:'#B3A592',stoneL:'#CFC3B1',stoneD:'#7E705F',leaf:'#6DB37A',leafD:'#3F8A5C',sea:'#BFE6EC',seaD:'#8FD0DA',teal:'#3FA7A3',paper:'#FFF1CF',paperD:'#E9CF92',muted:'#8A8DA8'};
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const lerp=(a,b,x)=>a+(b-a)*x;
const P=(t,t0,d)=>clamp((t-t0)/d);
const eo=x=>1-Math.pow(1-x,3);
const eo5=x=>1-Math.pow(1-x,5);
const ei=x=>x*x*x;
const eio=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const back=(x,s=1.70158)=>{if(x<=0)return 0;if(x>=1)return 1;const c3=s+1;return 1+c3*Math.pow(x-1,3)+s*Math.pow(x-1,2)};
const elastic=x=>{if(x<=0)return 0;if(x>=1)return 1;return Math.pow(2,-10*x)*Math.sin((x*10-0.75)*(2*Math.PI)/3)+1};
// appear/disappear envelope -> {s:scale progress, o:opacity}
function inout(t,t0,t1,din=.5,dout=.35,ease=back){
  const a=P(t,t0,din), b=t1==null?0:P(t,t1,dout);
  return {s:ease(a)*(1-eio(b)*0.15), o:clamp(a*3)*(1-eio(b)), a, b, on: t>=t0 && (t1==null||t<t1+dout)};
}
const fmt=n=>n.toFixed(2);
function tr(x,y,s=1,r=0){return `translate(${fmt(x)} ${fmt(y)})${r?` rotate(${fmt(r)})`:''}${s!==1?` scale(${fmt(s)})`:''}`;}
function G(transform,opacity,content){ if(opacity!==undefined && opacity<=0.001) return ''; return `<g transform="${transform}"${opacity!==undefined&&opacity<1?` opacity="${fmt(opacity)}"`:''}>${content}</g>`;}
// pop element centered at (x,y)
function pop(t,t0,t1,x,y,content,opt={}){const e=inout(t,t0,t1,opt.din||.5,opt.dout||.35,opt.ease||back); if(!e.on) return ''; const dy=(opt.rise??40)*(1-eo(e.a)); return G(tr(x,y+dy,Math.max(0.001,lerp(opt.from??0.4,1,e.s)),opt.rot?opt.rot*(1-eo(e.a)):0),e.o,content);}
// ===== text =====
const _cv=document.createElement('canvas').getContext('2d');
function measure(str,size,weight=700,fam='Poppins'){_cv.font=`${weight} ${size}px ${fam}`;return _cv.measureText(str).width;}
function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;');}
function T(x,y,str,o={}){
  const size=o.size||48, w=o.weight||700, fam=o.fam||'Poppins';
  const st=o.stroke?` stroke="${o.stroke}" stroke-width="${o.sw||8}" stroke-linejoin="round" paint-order="stroke"`:'';
  return `<text x="${fmt(x)}" y="${fmt(y)}" font-family="${fam}" font-weight="${w}" font-size="${size}" fill="${o.fill||C.navy}" text-anchor="${o.anchor||'middle'}"${o.ls?` letter-spacing="${o.ls}"`:''}${st}${o.op!=null?` opacity="${o.op}"`:''}>${esc(str)}</text>`;
}
// pill label: centered at x,y
function pill(x,y,str,o={}){
  const size=o.size||40, padx=o.padx||30, h=o.h||size*1.75; const w=measure(str,size,o.weight||700)+padx*2+(o.icon?size*1.5:0);
  let s=`<rect x="${fmt(-w/2)}" y="${fmt(-h/2)}" width="${fmt(w)}" height="${fmt(h)}" rx="${fmt(h/2)}" fill="${o.bg||C.navy}"${o.border?` stroke="${o.border}" stroke-width="5"`:''} ${o.shadow===false?'':'filter="url(#sh)"'}/>`;
  const tx=o.icon?size*0.75:0;
  if(o.icon) s+=G(tr(-w/2+padx+size*0.55,0,size/72),undefined,o.icon);
  s+=T(tx,size*0.35,str,{size,fill:o.fill||'#fff',weight:o.weight||700});
  return G(tr(x,y),undefined,s);
}
function card(x,y,w,h,o={}){return `<rect x="${fmt(x)}" y="${fmt(y)}" width="${fmt(w)}" height="${fmt(h)}" rx="${o.r||36}" fill="${o.fill||'#fff'}" ${o.stroke?`stroke="${o.stroke}" stroke-width="${o.sw||5}"`:''} ${o.shadow===false?'':'filter="url(#sh)"'}/>`;}
// ===== icons (approx 100x100 centered at 0,0) =====
const ICON={
 check:`<circle r="46" fill="${C.leafD}"/><path d="M-22 2 L-6 18 L24 -16" fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>`,
 cross:`<circle r="46" fill="${C.red}"/><path d="M-18 -18 L18 18 M18 -18 L-18 18" stroke="#fff" stroke-width="13" stroke-linecap="round"/>`,
 warn:`<path d="M0 -46 L48 40 L-48 40Z" fill="${C.yel}" stroke="${C.navy}" stroke-width="7" stroke-linejoin="round"/><path d="M0 -12 V14" stroke="${C.navy}" stroke-width="10" stroke-linecap="round"/><circle cy="28" r="6" fill="${C.navy}"/>`,
 mag:`<circle cx="-8" cy="-8" r="30" fill="#DFF3FF" stroke="${C.navy}" stroke-width="10"/><path d="M14 14 L38 38" stroke="${C.navy}" stroke-width="14" stroke-linecap="round"/><path d="M-22 -16 a16 16 0 0 1 14 -12" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>`,
 bulb:`<path d="M0 -44 C28 -44 40 -22 34 0 C30 14 20 18 18 30 H-18 C-20 18 -30 14 -34 0 C-40 -22 -28 -44 0 -44Z" fill="${C.yel}" stroke="${C.navy}" stroke-width="7"/><rect x="-16" y="30" width="32" height="14" rx="5" fill="${C.navy}"/><path d="M-10 -6 q10 -14 20 0" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>`,
 heart:`<path d="M0 30 C -54 -6 -36 -48 0 -22 C 36 -48 54 -6 0 30Z" fill="#FF4D7D"/>`,
 pencil:`<g transform="rotate(-40)"><rect x="-12" y="-46" width="24" height="70" rx="4" fill="${C.org}" stroke="${C.navy}" stroke-width="6"/><path d="M-12 24 L0 46 L12 24Z" fill="${C.cream}" stroke="${C.navy}" stroke-width="6" stroke-linejoin="round"/><rect x="-12" y="-46" width="24" height="14" fill="${C.pink}" stroke="${C.navy}" stroke-width="6"/></g>`,
 book:`<path d="M-44 -30 Q-20 -40 0 -28 Q20 -40 44 -30 V34 Q20 24 0 36 Q-20 24 -44 34Z" fill="#fff" stroke="${C.navy}" stroke-width="7" stroke-linejoin="round"/><path d="M0 -28 V36" stroke="${C.navy}" stroke-width="6"/><path d="M-32 -14 h20 M-32 0 h20 M12 -14 h20 M12 0 h20" stroke="${C.muted}" stroke-width="5" stroke-linecap="round"/>`,
 eye:`<path d="M-48 0 Q0 -40 48 0 Q0 40 -48 0Z" fill="#fff" stroke="${C.navy}" stroke-width="7"/><circle r="16" fill="${C.navy}"/><circle cx="-5" cy="-5" r="5" fill="#fff"/>`,
 chat:`<path d="M-44 -34 H44 Q52 -34 52 -26 V18 Q52 26 44 26 H-8 L-28 44 V26 H-44 Q-52 26 -52 18 V-26 Q-52 -34 -44 -34Z" fill="#fff" stroke="${C.navy}" stroke-width="7" stroke-linejoin="round"/><circle cx="-20" cy="-4" r="6" fill="${C.navy}"/><circle cy="-4" r="6" fill="${C.navy}"/><circle cx="20" cy="-4" r="6" fill="${C.navy}"/>`,
 trans:`<rect x="-50" y="-40" width="56" height="44" rx="10" fill="${C.org}"/><text x="-22" y="-8" font-family="Poppins" font-weight="700" font-size="26" fill="#fff" text-anchor="middle">Sa</text><rect x="-6" y="-4" width="56" height="44" rx="10" fill="${C.teal}"/><text x="22" y="28" font-family="Poppins" font-weight="700" font-size="26" fill="#fff" text-anchor="middle">Id</text>`,
 scale:`<path d="M0 -40 V36 M-30 40 H30 M-42 -26 H42" stroke="${C.navy}" stroke-width="7" stroke-linecap="round"/><path d="M-42 -26 L-56 6 H-28Z M42 -26 L28 6 H56Z" fill="${C.yel}" stroke="${C.navy}" stroke-width="6" stroke-linejoin="round"/><circle cy="-44" r="7" fill="${C.navy}"/>`,
 gift:`<rect x="-38" y="-10" width="76" height="50" rx="6" fill="${C.red}" stroke="${C.navy}" stroke-width="6"/><rect x="-44" y="-26" width="88" height="20" rx="5" fill="${C.org}" stroke="${C.navy}" stroke-width="6"/><path d="M0 -26 V40" stroke="${C.yel}" stroke-width="10"/><path d="M0 -26 C-20 -50 -36 -30 0 -26 C36 -30 20 -50 0 -26" fill="none" stroke="${C.navy}" stroke-width="6"/>`,
 scroll:`<rect x="-36" y="-40" width="72" height="80" rx="6" fill="${C.paper}" stroke="${C.navy}" stroke-width="6"/><path d="M-24 -20 h48 M-24 -4 h48 M-24 12 h30" stroke="${C.org}" stroke-width="6" stroke-linecap="round"/><rect x="-44" y="-48" width="88" height="14" rx="7" fill="${C.org}" stroke="${C.navy}" stroke-width="6"/><rect x="-44" y="36" width="88" height="14" rx="7" fill="${C.org}" stroke="${C.navy}" stroke-width="6"/>`,
 handshake:`<circle cx="-20" cy="0" r="30" fill="${C.org}" opacity=".9"/><circle cx="20" cy="0" r="30" fill="${C.teal}" opacity=".9"/><path d="M-6 -12 q6 -6 12 0 v20 q-6 6 -12 0z" fill="#fff"/>`,
 camera:`<rect x="-44" y="-34" width="88" height="70" rx="22" fill="none" stroke="${C.navy}" stroke-width="9"/><circle r="17" fill="none" stroke="${C.navy}" stroke-width="9"/><circle cx="25" cy="-17" r="6" fill="${C.navy}"/>`,
 note:`<path d="M-6 -40 V18" stroke="${C.navy}" stroke-width="11" stroke-linecap="round"/><circle cx="-22" cy="22" r="18" fill="${C.navy}"/><path d="M-6 -40 Q8 -18 30 -20" stroke="${C.navy}" stroke-width="11" fill="none" stroke-linecap="round"/>`,
 play:`<rect x="-48" y="-34" width="96" height="68" rx="22" fill="none" stroke="${C.navy}" stroke-width="9"/><path d="M-12 -16 L18 0 L-12 16Z" fill="${C.navy}" stroke="${C.navy}" stroke-width="5" stroke-linejoin="round"/>`,
 globe:`<circle r="40" fill="none" stroke="${C.navy}" stroke-width="8"/><ellipse rx="16" ry="40" fill="none" stroke="${C.navy}" stroke-width="7"/><path d="M-40 0 H40 M-34 -20 H34 M-34 20 H34" stroke="${C.navy}" stroke-width="6"/>`,
 hourglass:`<path d="M-30 -44 H30 M-30 44 H30" stroke="${C.navy}" stroke-width="9" stroke-linecap="round"/><path d="M-24 -44 Q-24 -10 0 0 Q-24 10 -24 44 H24 Q24 10 0 0 Q24 -10 24 -44Z" fill="#fff" stroke="${C.navy}" stroke-width="7"/><path d="M-14 -30 H14 L0 -6Z M-16 40 Q0 18 16 40Z" fill="${C.yel}"/>`,
 person:`<circle cy="-22" r="20" fill="${C.navy}"/><path d="M-36 44 Q-36 6 0 6 Q36 6 36 44Z" fill="${C.navy}"/>`,
};
// cow head icon
function cow(){return `<path d="M-34 -22 q-18 -6 -24 4 q10 8 24 6Z M34 -22 q18 -6 24 4 q-10 8 -24 6Z" fill="#E9DCCB" stroke="${C.navy}" stroke-width="4"/><path d="M-20 -34 q-6 -14 -16 -14 M20 -34 q6 -14 16 -14" stroke="${C.cream}" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M-20 -34 q-6 -14 -16 -14 M20 -34 q6 -14 16 -14" stroke="${C.navy}" stroke-width="3" fill="none"/><ellipse cx="0" cy="-6" rx="34" ry="38" fill="#fff" stroke="${C.navy}" stroke-width="4"/><path d="M-30 -24 q12 -10 20 4 q-4 12 -18 8Z" fill="#5B4A3E"/><path d="M14 -34 q16 2 16 16 q-12 4 -18 -6Z" fill="#5B4A3E"/><ellipse cy="18" rx="28" ry="18" fill="${C.pink}" stroke="${C.navy}" stroke-width="4"/><circle cx="-10" cy="18" r="4" fill="${C.navy}"/><circle cx="10" cy="18" r="4" fill="${C.navy}"/><circle cx="-12" cy="-10" r="5" fill="${C.navy}"/><circle cx="12" cy="-10" r="5" fill="${C.navy}"/>`;}
// stylised Pallava-like glyphs (box ~40x50)
const GLY=["M5 10 H35 M20 10 V36 Q20 46 9 46","M6 18 Q18 2 32 18 Q18 32 6 18 M19 28 V48","M5 46 Q5 14 20 14 Q35 14 35 46 M5 30 H35","M10 8 V46 M10 26 Q30 14 34 36 M28 8 H38","M5 32 A12 12 0 1 1 29 32 M29 32 V48 M5 10 Q20 2 35 10","M5 12 H35 M12 12 Q6 42 22 44 Q34 44 32 28","M8 46 L20 14 L32 46 M12 34 H28","M5 22 Q20 2 35 22 V44 M5 22 V42 Q14 48 20 38","M6 10 H34 M10 10 Q4 30 20 30 Q36 30 30 48","M20 6 V20 M6 20 H34 M6 20 Q6 46 20 46 Q34 46 34 20"];
function glyphLine(n,seed,scale=1,col='#5E5246',hi='#E3D9C9',prog=1){let s='';const k=Math.floor(n*prog+1e-6);for(let i=0;i<k;i++){const g=GLY[(seed*7+i*3)%GLY.length];const g2=g+" M13 4 H27";s+=`<g transform="translate(${i*46*scale} 0) scale(${scale})"><path d="${g2}" fill="none" stroke="${hi}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" transform="translate(1.5 2)"/><path d="${g2}" fill="none" stroke="${col}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>`;}return s;}
// yupa stone pillar: base at (0,0), height h, width w
function yupa(h,w,seed=0,o={}){
  const r=(i)=>Math.sin(seed*13.7+i*5.3)*0.5;
  const pts=[[-w/2,0],[-w/2+w*0.04*r(1),-h*0.35],[-w/2+w*0.06+w*0.05*r(2),-h*0.75],[-w*0.30,-h*0.93],[-w*0.05,-h*(1+0.02*r(3))],[w*0.22,-h*0.96],[w/2-w*0.04,-h*0.8],[w/2+w*0.03*r(4),-h*0.4],[w/2,0]];
  let d=`M${pts[0][0]} ${pts[0][1]}`;for(let i=1;i<pts.length;i++){const p=pts[i-1],q=pts[i];d+=` Q${fmt(p[0])} ${fmt(p[1])} ${fmt((p[0]+q[0])/2)} ${fmt((p[1]+q[1])/2)}`;}d+=` L${w/2} 0Z`;
  let s=`<ellipse cx="0" cy="4" rx="${w*0.75}" ry="${w*0.16}" fill="#000" opacity=".12"/>`;
  s+=`<path d="${d}" fill="url(#stoneG)" stroke="${C.stoneD}" stroke-width="${Math.max(3,w*0.025)}" stroke-linejoin="round"/>`;
  s+=`<path d="M${-w*0.3} ${-h*0.85} Q${-w*0.36} ${-h*0.5} ${-w*0.33} ${-h*0.12}" stroke="#fff" stroke-opacity=".35" stroke-width="${w*0.07}" fill="none" stroke-linecap="round"/>`;
  for(let i=0;i<5;i++){const yy=-h*(0.15+0.16*i)+r(i+7)*10, xx=w*0.25*r(i+3);s+=`<ellipse cx="${fmt(xx)}" cy="${fmt(yy)}" rx="${fmt(w*0.05)}" ry="${fmt(w*0.03)}" fill="${C.stoneD}" opacity=".35"/>`;}
  if(o.text){const lines=o.lines||6;for(let L=0;L<lines;L++){const sc=w/430;const n=Math.floor(7*(1-Math.abs(L-lines/2)/lines*0.4));const lp=clamp((o.text*lines)-L);if(lp<=0)continue;s+=G(tr(-n*46*sc/2+4*sc,-h*0.86+L*h*0.115,1),undefined,glyphLine(n,L+seed,sc,undefined,undefined,lp));}}
  return s;
}

// Definisi bersama: bayangan (sh, sh2), blur, gradien batu/langit/kertas/penutup, pola titik.
const DEFS=`<defs>
<linearGradient id="stoneG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#C9BCA9"/><stop offset=".55" stop-color="#B2A48F"/><stop offset="1" stop-color="#94866F"/></linearGradient>
<linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE9B8"/><stop offset=".55" stop-color="#FFF3DC"/><stop offset="1" stop-color="#FFF6E6"/></linearGradient>
<linearGradient id="paperG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF4D8"/><stop offset="1" stop-color="#FBE6B4"/></linearGradient>
<linearGradient id="endG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2C3156"/><stop offset="1" stop-color="#1B1E33"/></linearGradient>
<filter id="sh" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="10" stdDeviation="12" flood-color="#23263F" flood-opacity=".16"/></filter>
<filter id="sh2" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="5" stdDeviation="5" flood-color="#23263F" flood-opacity=".22"/></filter>
<filter id="blur8"><feGaussianBlur stdDeviation="8"/></filter>
<pattern id="dots" width="44" height="44" patternUnits="userSpaceOnUse"><circle cx="22" cy="22" r="3" fill="#E9D7B4" opacity=".55"/></pattern>
</defs>`;
