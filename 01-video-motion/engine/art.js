// ===== Mesin Video Motion 2D: pustaka ilustrasi =====
// Rempah, ombak, matahari, awan, kapal, perahu, pulau, tokoh, unta, istana, benteng, koin, kantong, piala,
// buku, gulungan, bendera, bola dunia, kompas, astrolab, label harga, balon chat, tanda tanya, hati, peta.
// Titik acuan tiap fungsi dijelaskan di komentarnya.
// ===== ilustrasi Eps 1: Harum yang Memanggil (semua digambar dengan kode, orisinal) =====
const BR={brown:'#7A4A2B',brownD:'#4E2E1A',brownL:'#B27A4B',gold:'#F4B63A',goldD:'#C98A12',red:'#E5473A',redD:'#B52E27',sea:'#2E9FB0',seaD:'#1B7186',sand:'#F3D9A4',sandD:'#D9B26B',skin:'#F2C19B',skinD:'#D9A07A',jade:'#3FA98C',cream:'#FFF3D6'};
const OL=`stroke="${C.navy}" stroke-linejoin="round" stroke-linecap="round"`;
const DEFS3=`<defs>
<linearGradient id="gDawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFB88A"/><stop offset=".45" stop-color="#FFE3B8"/><stop offset=".62" stop-color="#FFF4DA"/></linearGradient>
<linearGradient id="gSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#46B7C4"/><stop offset="1" stop-color="#1B7186"/></linearGradient>
<linearGradient id="gSeaN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2F8FA6"/><stop offset="1" stop-color="#14465F"/></linearGradient>
<linearGradient id="gNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2B2A63"/><stop offset=".55" stop-color="#7B4E8F"/><stop offset="1" stop-color="#F0907A"/></linearGradient>
<linearGradient id="gDesert" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD58A"/><stop offset=".6" stop-color="#FFE9BD"/><stop offset="1" stop-color="#F3C77A"/></linearGradient>
<linearGradient id="gGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE07A"/><stop offset="1" stop-color="#E9A21F"/></linearGradient>
<linearGradient id="gFruit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD35C"/><stop offset="1" stop-color="#F2992E"/></linearGradient>
<linearGradient id="gWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A8693B"/><stop offset="1" stop-color="#6A3F22"/></linearGradient>
<linearGradient id="gPaper" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF4D6"/><stop offset="1" stop-color="#F6DFA6"/></linearGradient>
<linearGradient id="gBlue" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#DDF2FA"/><stop offset="1" stop-color="#B9E0F1"/></linearGradient>
<linearGradient id="gTrop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FDCE0"/><stop offset=".5" stop-color="#E6F8E8"/><stop offset="1" stop-color="#FFF2C9"/></linearGradient>
<radialGradient id="gGlowG" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FFF3B0" stop-opacity=".95"/><stop offset="1" stop-color="#FFF3B0" stop-opacity="0"/></radialGradient>
<radialGradient id="gGlobe" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="#7FD3F0"/><stop offset="1" stop-color="#2A7FB8"/></radialGradient>
<filter id="tsh" x="-10%" y="-30%" width="120%" height="160%"><feDropShadow dx="0" dy="6" stdDeviation="6" flood-color="#0B0E22" flood-opacity=".45"/></filter>
<filter id="drop" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="8" stdDeviation="8" flood-color="#1B1E33" flood-opacity=".28"/></filter>
</defs>`;

// ---------- rempah
function clove(){ // cengkih: tangkai meruncing + kepala bulat dengan 4 daun kelopak, tinggi ±300, pusat (0,0)
  let s=`<path d="M-24 -48 C-30 20 -20 100 -11 162 C-5 176 5 176 11 162 C20 100 30 20 24 -48Z" fill="${BR.brown}" ${OL} stroke-width="6"/>`;
  s+=`<path d="M-12 -30 C-16 30 -8 100 -3 150" stroke="${BR.brownL}" stroke-width="9" fill="none" stroke-linecap="round" opacity=".7"/>`;
  s+=[-10,30,70,110].map(y=>`<path d="M-15 ${y} Q0 ${y+9} 15 ${y}" stroke="${BR.brownD}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".55"/>`).join('');
  for(const a of [-72,-26,26,72]) s+=`<path d="M0 0 C-34 -18 -38 -66 0 -88 C38 -66 34 -18 0 0Z" fill="${BR.brownD}" ${OL} stroke-width="5" transform="translate(0 -54) rotate(${a})"/>`;
  s+=`<circle cy="-116" r="40" fill="${BR.brownL}" ${OL} stroke-width="6"/><circle cx="-12" cy="-128" r="10" fill="#fff" opacity=".4"/>`;
  return s;
}
function mace(){ // bunga pala: selubung merah berjumbai
  let s='';
  for(let i=0;i<11;i++){const a=i/11*360;s+=`<ellipse cx="0" cy="-54" rx="17" ry="40" fill="${i%2?BR.red:'#F26A4B'}" ${OL} stroke-width="4" transform="rotate(${a})"/>`;}
  return s;
}
function nutmeg(open=true){ // pala: buah terbelah, biji berselubung bunga pala
  let s='';
  if(open){
    s+=`<path d="M-118 0 C-118 -100 118 -100 118 0 C118 88 -118 88 -118 0Z" fill="url(#gFruit)" ${OL} stroke-width="7"/>`;
    s+=`<path d="M-96 -2 C-96 -72 96 -72 96 -2 C96 62 -96 62 -96 -2Z" fill="#FFE9A8" opacity=".85"/>`;
    s+=`<g transform="translate(0 8) scale(.92)">${mace()}</g>`;
  }
  s+=`<ellipse cx="0" cy="8" rx="46" ry="58" fill="${BR.brown}" ${OL} stroke-width="6"/>`;
  s+=`<path d="M-14 -34 C-24 -4 -22 28 -8 52 M10 -40 C4 -8 6 26 20 50" stroke="${BR.brownD}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".6"/>`;
  s+=`<ellipse cx="-16" cy="-12" rx="10" ry="18" fill="#fff" opacity=".28" transform="rotate(12 -16 -12)"/>`;
  return s;
}
// kartu rempah: ikon + label
function spiceCard(icon,label,col){
  return `<rect x="-150" y="-185" width="300" height="370" rx="44" fill="#fff" ${OL} stroke-width="7" filter="url(#drop)"/>
<rect x="-128" y="-163" width="256" height="256" rx="32" fill="${col}"/>${icon}
<text x="0" y="148" font-family="Poppins" font-weight="700" font-size="42" fill="${C.navy}" text-anchor="middle">${label}</text>`;
}

// ---------- laut dan kapal
function waveRow(t,y,col,amp=14,wl=240,sp=60,op=1){
  let d=`M-60 ${H+20} L-60 ${fmt(y)}`;const n=Math.ceil((W+160)/(wl/4));
  for(let i=0;i<=n;i++){const x=-60+i*wl/4;d+=` L${fmt(x)} ${fmt(y+Math.sin((x+t*sp)/wl*Math.PI*2)*amp)}`;}
  d+=` L${W+100} ${H+20}Z`;
  return `<path d="${d}" fill="${col}"${op<1?` opacity="${op}"`:''}/>`;
}
function wavesBelow(t,y0,cols,gap=70){ // beberapa lapis ombak dari y0 ke bawah
  let s='';cols.forEach((c,i)=>{s+=waveRow(t+i*3,y0+i*gap,c,12+i*3,260-i*20,50+i*14);});return s;
}
function sun(x,y,r,t=0){let s=`<circle cx="${x}" cy="${y}" r="${r*2.1}" fill="url(#gGlowG)"/>`;for(let i=0;i<12;i++)s+=`<path d="M${x-8} ${y-r*1.25} L${x} ${y-r*1.9} L${x+8} ${y-r*1.25}Z" fill="#FFE07A" transform="rotate(${i*30+t*8} ${x} ${y})" opacity=".9"/>`;return s+`<circle cx="${x}" cy="${y}" r="${r}" fill="#FFD04A" ${OL} stroke-width="6"/>`;}
function cloud(x,y,s=1,op=.95){return `<g transform="translate(${fmt(x)} ${fmt(y)}) scale(${s})" opacity="${op}"><path d="M-90 20 Q-110 20 -108 0 Q-106 -22 -80 -20 Q-74 -52 -40 -48 Q-20 -76 14 -56 Q40 -66 58 -40 Q92 -40 96 -10 Q112 10 96 22 Z" fill="#fff"/></g>`;}
function caravel(o={}){ // kapal karavel tampak samping, lebar ±400, pusat (0,0) di garis air
  const sails=o.sails!==false;let s='';
  s+=`<path d="M-200 -2 L196 -2 C178 70 128 96 92 96 L-120 96 C-160 88 -188 52 -200 -2Z" fill="url(#gWood)" ${OL} stroke-width="7"/>`;
  s+=`<path d="M-186 24 H186 M-168 52 H168" stroke="${BR.brownD}" stroke-width="4" opacity=".55"/>`;
  s+=`<path d="M-200 -2 L-214 -52 L-120 -52 L-110 -2Z" fill="${BR.brownL}" ${OL} stroke-width="6"/>`;
  s+=`<path d="M-188 -26 H-124" stroke="${BR.brownD}" stroke-width="4" opacity=".6"/>`;
  s+=`<path d="M196 -2 L222 -30 L168 -30Z" fill="${BR.brownL}" ${OL} stroke-width="6"/>`;
  if(sails){
    s+=`<path d="M-50 -2 V-300" stroke="${BR.brownD}" stroke-width="12" stroke-linecap="round"/><path d="M95 -2 V-228" stroke="${BR.brownD}" stroke-width="12" stroke-linecap="round"/>`;
    // layar segitiga (lateen)
    s+=`<path d="M-190 -44 L58 -290 L-50 -34Z" fill="${BR.cream}" ${OL} stroke-width="7"/><path d="M-118 -52 L-12 -196 M-62 -46 L12 -138" stroke="${BR.sandD}" stroke-width="4" opacity=".9"/>`;
    s+=`<path d="M10 -40 L172 -190 L95 -30Z" fill="${BR.cream}" ${OL} stroke-width="7"/><path d="M60 -52 L134 -128" stroke="${BR.sandD}" stroke-width="4"/>`;
    s+=`<path d="M58 -290 L108 -284 L80 -262Z" fill="${BR.red}" ${OL} stroke-width="4" transform="translate(-4 -4)"/>`;
    s+=`<circle cx="-50" cy="-304" r="9" fill="${BR.red}" ${OL} stroke-width="4"/>`;
  }
  return s;
}
function ship(t,x,y,sc=1,o={}){ // kapal mengapung di ombak
  const bob=Math.sin(t*1.7+(o.ph||0))*7, rot=Math.sin(t*1.3+(o.ph||0))*2.2;
  return `<g transform="translate(${fmt(x)} ${fmt(y+bob)}) rotate(${fmt(rot)}) scale(${fmt(o.flip?-sc:sc)} ${fmt(sc)})">${caravel(o)}</g>`;
}
function perahu(t,x,y,sc=1,o={}){ // perahu layar Nusantara (cadik + layar persegi miring)
  const bob=Math.sin(t*1.9+(o.ph||0))*6, rot=Math.sin(t*1.4+(o.ph||0))*2;
  let s=`<path d="M-170 -10 C-120 48 120 48 170 -10 L150 -26 L-150 -26Z" fill="url(#gWood)" ${OL} stroke-width="7"/>`;
  s+=`<path d="M-150 -26 L-168 -64 M150 -26 L174 -66" stroke="${BR.brownD}" stroke-width="9" stroke-linecap="round"/>`;
  s+=`<path d="M0 -26 V-250" stroke="${BR.brownD}" stroke-width="11" stroke-linecap="round"/>`;
  s+=`<path d="M-12 -236 L128 -64 H-12Z" fill="${o.sail||'#FF8A5B'}" ${OL} stroke-width="7"/><path d="M-12 -150 L66 -150 M-12 -108 L98 -108" stroke="#fff" stroke-width="5" opacity=".55"/>`;
  s+=`<path d="M-26 -226 L-92 -70 H-26Z" fill="${o.sail2||'#F7C04A'}" ${OL} stroke-width="7"/>`;
  s+=`<path d="M-120 -4 L-240 -4 M120 -4 L240 -4" stroke="${BR.brownD}" stroke-width="8" stroke-linecap="round"/><ellipse cx="-262" cy="-4" rx="30" ry="9" fill="${BR.brownL}" ${OL} stroke-width="5"/><ellipse cx="262" cy="-4" rx="30" ry="9" fill="${BR.brownL}" ${OL} stroke-width="5"/>`;
  return `<g transform="translate(${fmt(x)} ${fmt(y+bob)}) rotate(${fmt(rot)}) scale(${fmt(o.flip?-sc:sc)} ${fmt(sc)})">${s}</g>`;
}
function island(w=300,palms=2,col='#5DB36B'){ // pulau kecil dengan pohon kelapa, dasar di y=0
  let s=`<path d="M${-w/2} 8 C${-w/3} -${w*.22} ${w/3} -${w*.22} ${w/2} 8Z" fill="${col}" ${OL} stroke-width="6"/><path d="M${-w/2+10} 12 C${-w/3} 30 ${w/3} 30 ${w/2-10} 12" fill="#F3D9A4" ${OL} stroke-width="5"/>`;
  for(let i=0;i<palms;i++){const px=(i-(palms-1)/2)*w*.34;s+=`<path d="M${px} -${w*.1} C${px+10} -${w*.3} ${px-6} -${w*.42} ${px+4} -${w*.55}" stroke="${BR.brown}" stroke-width="9" fill="none" stroke-linecap="round"/>`;
    for(const a of [-70,-25,25,70]) s+=`<path d="M0 0 C18 -20 52 -16 66 6 C40 -4 18 -4 0 0Z" fill="#3E9B58" ${OL} stroke-width="4" transform="translate(${px+4} ${-w*.55}) rotate(${a-90+ (a<0?-1:1)*0})"/>`;}
  return s;
}

// ---------- tokoh kartun
function person(o={}){ // kaki di (0,0), tinggi ±230
  const robe=o.robe||'#4A7FD0', skin=o.skin||BR.skin;
  let s=`<ellipse cx="0" cy="4" rx="56" ry="10" fill="#000" opacity=".15"/>`;
  s+=`<path d="M-44 0 L-34 -118 Q0 -134 34 -118 L44 0Z" fill="${robe}" ${OL} stroke-width="6"/>`;
  s+=`<path d="M-8 -126 L0 -60 L8 -126Z" fill="${o.trim||'#fff'}" opacity=".85"/>`;
  if(o.belt!==false) s+=`<rect x="-38" y="-70" width="76" height="12" fill="${o.belt||BR.gold}" ${OL} stroke-width="4"/>`;
  s+=`<g>${o.arms||`<path d="M-34 -112 Q-60 -80 -48 -50" stroke="${robe}" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M34 -112 Q60 -80 48 -50" stroke="${robe}" stroke-width="22" fill="none" stroke-linecap="round"/><circle cx="-48" cy="-46" r="12" fill="${skin}" ${OL} stroke-width="4"/><circle cx="48" cy="-46" r="12" fill="${skin}" ${OL} stroke-width="4"/>`}</g>`;
  s+=`<circle cy="-168" r="40" fill="${skin}" ${OL} stroke-width="6"/>`;
  s+=`<circle cx="-14" cy="-170" r="5" fill="${C.navy}"/><circle cx="14" cy="-170" r="5" fill="${C.navy}"/><path d="M-12 -150 Q0 -140 12 -150" stroke="${C.navy}" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="-26" cy="-156" r="7" fill="#F59AA5" opacity=".6"/><circle cx="26" cy="-156" r="7" fill="#F59AA5" opacity=".6"/>`;
  s+=o.hat||'';
  return s;
}
const HAT={
  turban:`<path d="M-42 -176 Q-44 -224 0 -228 Q44 -224 42 -176 Q0 -192 -42 -176Z" fill="#E8DCC4" ${OL} stroke-width="6"/><path d="M-30 -186 Q0 -206 30 -186" stroke="${BR.sandD}" stroke-width="5" fill="none"/><circle cx="0" cy="-204" r="7" fill="${BR.red}" ${OL} stroke-width="3"/>`,
  venice:`<path d="M-40 -178 Q-42 -226 0 -232 Q42 -226 40 -178 Q0 -190 -40 -178Z" fill="#C9433A" ${OL} stroke-width="6"/><path d="M-40 -182 Q0 -196 40 -182" stroke="#fff" stroke-width="7" fill="none" opacity=".8"/>`,
  khan:`<path d="M-48 -176 L-36 -240 L0 -214 L36 -240 L48 -176 Q0 -190 -48 -176Z" fill="${BR.gold}" ${OL} stroke-width="6"/><circle cx="0" cy="-216" r="8" fill="${BR.red}" ${OL} stroke-width="3"/>`,
  crown:`<path d="M-38 -182 L-42 -232 L-20 -210 L0 -240 L20 -210 L42 -232 L38 -182Z" fill="url(#gGold)" ${OL} stroke-width="6"/><circle cy="-206" r="6" fill="${BR.red}"/>`,
  cap:`<path d="M-42 -178 Q-40 -224 0 -226 Q40 -224 42 -178 Q0 -190 -42 -178Z" fill="#2F6B4F" ${OL} stroke-width="6"/><path d="M-6 -224 Q18 -246 40 -232" stroke="${BR.red}" stroke-width="9" fill="none" stroke-linecap="round"/>`,
  band:`<path d="M-42 -190 Q0 -218 42 -190 L42 -176 Q0 -200 -42 -176Z" fill="#D9473A" ${OL} stroke-width="5"/><path d="M40 -184 L64 -166 L44 -168Z" fill="#D9473A" ${OL} stroke-width="4"/><path d="M-38 -176 Q-44 -218 0 -216 Q44 -218 38 -176" fill="${C.navy}" opacity=".9"/>`,
  hair:`<path d="M-42 -172 Q-48 -224 0 -226 Q48 -224 42 -172 Q40 -196 0 -200 Q-40 -196 -42 -172Z" fill="#3A2A20" ${OL} stroke-width="6"/>`
};
// ---------- hewan dan bangunan
function camel(t,ph=0){
  const sw=Math.sin(t*5+ph)*14;
  let s=`<ellipse cx="0" cy="6" rx="110" ry="12" fill="#000" opacity=".13"/>`;
  for(const [x,a] of [[-60,sw],[-30,-sw],[40,-sw],[70,sw]]) s+=`<path d="M${x} -44 L${x+a*.5} 0" stroke="#B9843E" stroke-width="15" stroke-linecap="round"/>`;
  s+=`<path d="M-84 -60 Q-92 -96 -52 -100 Q-30 -122 -6 -100 Q16 -124 40 -98 Q92 -96 88 -62 Q80 -34 40 -38 L-52 -38 Q-82 -34 -84 -60Z" fill="#D9A55B" ${OL} stroke-width="6"/>`;
  s+=`<path d="M70 -86 Q108 -132 120 -168 Q124 -184 144 -178 Q162 -170 150 -154 L136 -148 Q122 -112 100 -66Z" fill="#D9A55B" ${OL} stroke-width="6"/><circle cx="140" cy="-166" r="4.5" fill="${C.navy}"/>`;
  s+=`<path d="M-82 -70 Q-104 -60 -100 -34" stroke="#B9843E" stroke-width="8" fill="none" stroke-linecap="round"/>`;
  s+=`<path d="M-44 -96 Q-14 -76 22 -96 L18 -78 Q-12 -62 -40 -78Z" fill="${BR.red}" ${OL} stroke-width="4"/>`;
  return s;
}
function palace(){ // istana bergaya Tiongkok, dasar di y=0, lebar ±300
  let s=`<path d="M-250 0 L250 0 L230 -26 L-230 -26Z" fill="#E9DCC0" ${OL} stroke-width="6"/><path d="M-210 -26 L210 -26 L190 -48 L-190 -48Z" fill="#F4E8CE" ${OL} stroke-width="6"/>`;
  s+=`<rect x="-170" y="-170" width="340" height="122" fill="#E24B3A" ${OL} stroke-width="6"/>`;
  for(const x of [-150,-70,10,90,150]) s+=`<rect x="${x-10}" y="-166" width="20" height="116" fill="#B8281F"/>`;
  s+=`<rect x="-34" y="-130" width="68" height="82" rx="8" fill="#7B1F18" ${OL} stroke-width="5"/><path d="M0 -130 V-48" stroke="#E2B24A" stroke-width="4"/>`;
  s+=`<path d="M-230 -170 Q-180 -176 -150 -206 L150 -206 Q180 -176 230 -170 Q214 -154 168 -160 L-168 -160 Q-214 -154 -230 -170Z" fill="${BR.gold}" ${OL} stroke-width="6"/>`;
  s+=`<path d="M-140 -206 Q-100 -214 -84 -250 L84 -250 Q100 -214 140 -206Z" fill="#E24B3A" ${OL} stroke-width="6"/>`;
  s+=`<path d="M-190 -252 Q-130 -258 -100 -296 L100 -296 Q130 -258 190 -252 Q170 -234 120 -240 L-120 -240 Q-170 -234 -190 -252Z" fill="${BR.gold}" ${OL} stroke-width="6"/><path d="M0 -296 V-330" stroke="${C.navy}" stroke-width="7" stroke-linecap="round"/><circle cy="-336" r="11" fill="${BR.red}" ${OL} stroke-width="4"/>`;
  return s;
}
function citadel(flag=0){ // Konstantinopel: tembok, menara, kubah; flag 0..1 = bendera bulan sabit naik
  let s=`<path d="M-250 0 V-150 H-210 V-175 H-170 V-150 H-130 V-175 H-90 V-150 H-50 V-175 H-10 V-150 H30 V-175 H70 V-150 H110 V-175 H150 V-150 H190 V-175 H230 V-150 H250 V0Z" fill="#C9B79B" ${OL} stroke-width="6"/>`;
  s+=`<path d="M-200 -150 V-170 M-100 -150 V-170" stroke="${C.navy}" stroke-width="0"/>`;
  s+=`<rect x="-250" y="-250" width="62" height="250" fill="#B4A084" ${OL} stroke-width="6"/><path d="M-258 -250 L-219 -300 L-180 -250Z" fill="#C0463B" ${OL} stroke-width="6"/>`;
  s+=`<rect x="188" y="-250" width="62" height="250" fill="#B4A084" ${OL} stroke-width="6"/><path d="M180 -250 L219 -300 L258 -250Z" fill="#C0463B" ${OL} stroke-width="6"/>`;
  s+=`<path d="M-90 -150 Q-90 -290 0 -300 Q90 -290 90 -150Z" fill="#4FA8B4" ${OL} stroke-width="6"/><path d="M-60 -170 Q-58 -250 0 -262" stroke="#fff" stroke-width="8" fill="none" opacity=".4" stroke-linecap="round"/><path d="M0 -300 V-336" stroke="${C.navy}" stroke-width="6"/>`;
  s+=`<path d="M-30 0 V-70 Q0 -104 30 -70 V0Z" fill="#6B4E36" ${OL} stroke-width="5"/>`;
  if(flag>0){const k=eo(flag);s+=`<g transform="translate(0 ${fmt(-336-60*0)}) scale(${fmt(k)})" style="transform-origin:0 0"><path d="M0 0 V-90" stroke="${C.navy}" stroke-width="7" stroke-linecap="round"/><path d="M0 -90 H92 Q82 -64 92 -40 H0Z" fill="#E03A2F" ${OL} stroke-width="5"/><circle cx="40" cy="-64" r="15" fill="#fff"/><circle cx="46" cy="-64" r="12" fill="#E03A2F"/><path d="M60 -72 l4 8 8 2 -6 6 2 8 -8 -4 -8 4 2 -8 -6 -6 8 -2Z" fill="#fff" transform="scale(.6) translate(40 -42)"/></g>`;}
  return s;
}

// ---------- benda
function coin(r=36,t=0,ph=0){const sq=Math.abs(Math.cos(t*2.5+ph))*.85+.15;return `<g transform="scale(${fmt(sq)} 1)"><circle r="${r}" fill="url(#gGold)" ${OL} stroke-width="5"/><circle r="${r*.68}" fill="none" stroke="${BR.goldD}" stroke-width="4"/><path d="M0 ${-r*.4} V${r*.4} M${-r*.22} ${-r*.18} Q0 ${-r*.4} ${r*.22} ${-r*.18} Q${-r*.22} ${r*.05} ${r*.22} ${r*.22} Q0 ${r*.42} ${-r*.22} ${r*.2}" stroke="${BR.goldD}" stroke-width="4" fill="none" stroke-linecap="round"/></g>`;}
function coinStack(n,w=84){let s='';for(let i=0;i<n;i++){s+=`<ellipse cx="${fmt((i%2?5:-5))}" cy="${-i*15}" rx="${w/2}" ry="${w/5}" fill="url(#gGold)" ${OL} stroke-width="4"/>`;}return s;}
function bag(){return `<path d="M-48 40 C-76 -10 -46 -54 -20 -66 L-30 -88 L30 -88 L20 -66 C46 -54 76 -10 48 40 C30 58 -30 58 -48 40Z" fill="#C79A5B" ${OL} stroke-width="6"/><path d="M-26 -78 L26 -78" stroke="${C.navy}" stroke-width="7" stroke-linecap="round"/><text x="0" y="20" font-family="Poppins" font-weight="800" font-size="52" fill="${BR.brownD}" text-anchor="middle">$</text>`;}
function trophy(){return `<path d="M-50 -70 H50 V-20 C50 20 24 40 0 40 C-24 40 -50 20 -50 -20Z" fill="url(#gGold)" ${OL} stroke-width="7"/><path d="M-50 -56 C-86 -56 -86 -6 -46 0 M50 -56 C86 -56 86 -6 46 0" fill="none" stroke="${BR.goldD}" stroke-width="9" stroke-linecap="round"/><rect x="-10" y="38" width="20" height="30" fill="${BR.goldD}" ${OL} stroke-width="5"/><rect x="-42" y="66" width="84" height="22" rx="6" fill="${BR.gold}" ${OL} stroke-width="6"/><path d="M0 -50 l8 16 18 2 -13 12 4 18 -17 -9 -17 9 4 -18 -13 -12 18 -2Z" fill="#fff" opacity=".85"/>`;}
function openBook(){return `<path d="M-100 -60 Q-50 -80 0 -52 Q50 -80 100 -60 V60 Q50 40 0 70 Q-50 40 -100 60Z" fill="#fff" ${OL} stroke-width="7"/><path d="M0 -52 V70" stroke="${C.navy}" stroke-width="6"/><path d="M-78 -34 Q-48 -44 -18 -28 M-78 -8 Q-48 -18 -18 -2 M-78 18 Q-48 8 -18 24 M78 -34 Q48 -44 18 -28 M78 -8 Q48 -18 18 -2 M78 18 Q48 8 18 24" stroke="${BR.sandD}" stroke-width="5" fill="none" stroke-linecap="round"/>`;}
function scrollSeal(){return `<rect x="-80" y="-70" width="160" height="140" rx="10" fill="url(#gPaper)" ${OL} stroke-width="6"/><rect x="-96" y="-84" width="192" height="28" rx="14" fill="#E9CF92" ${OL} stroke-width="6"/><rect x="-96" y="56" width="192" height="28" rx="14" fill="#E9CF92" ${OL} stroke-width="6"/><path d="M-52 -26 H52 M-52 -4 H52 M-52 18 H20" stroke="${BR.sandD}" stroke-width="7" stroke-linecap="round"/><circle cx="40" cy="38" r="22" fill="${BR.red}" ${OL} stroke-width="5"/><path d="M40 28 l5 8 9 1 -7 6 2 9 -9 -5 -9 5 2 -9 -7 -6 9 -1Z" fill="#fff" opacity=".9"/>`;}
function flagPT(){return `<path d="M0 0 V-190" stroke="${C.navy}" stroke-width="9" stroke-linecap="round"/><path d="M0 -190 H150 V-90 H0Z" fill="#E03A2F" ${OL} stroke-width="5"/><path d="M0 -190 H58 V-90 H0Z" fill="#2E8B57" ${OL} stroke-width="5"/><circle cx="58" cy="-140" r="22" fill="#F4B63A" ${OL} stroke-width="4"/>`;}
function flagES(){return `<path d="M0 0 V-190" stroke="${C.navy}" stroke-width="9" stroke-linecap="round"/><path d="M0 -190 H150 V-90 H0Z" fill="#E8A91B" ${OL} stroke-width="5"/><path d="M0 -190 H150 V-165 H0Z M0 -115 H150 V-90 H0Z" fill="#D9382E"/><rect x="0" y="-190" width="150" height="100" fill="none" ${OL} stroke-width="5"/>`;}
function globe(t,sx=1){ // bola dunia berputar, pusat (0,0), r=130
  let s=`<circle r="130" fill="url(#gGlobe)" ${OL} stroke-width="8"/>`;
  const rot=(t*40)%360;
  const blobs=[[-60,-40,46,26],[10,-60,40,22],[40,10,54,34],[-40,40,36,24],[70,-30,30,18]];
  s+=`<clipPath id="gc"><circle r="124"/></clipPath><g clip-path="url(#gc)">`;
  for(let k=0;k<2;k++)for(const [x,y,rx,ry] of blobs){const xx=((x+rot*1.6+k*380+380)%760)-380;s+=`<ellipse cx="${fmt(xx)}" cy="${y}" rx="${rx}" ry="${ry}" fill="#59B368" ${OL} stroke-width="3"/>`;}
  s+=`</g><ellipse rx="130" ry="46" fill="none" stroke="#fff" stroke-width="3" opacity=".35"/><ellipse rx="60" ry="130" fill="none" stroke="#fff" stroke-width="3" opacity=".3"/><ellipse cx="-42" cy="-48" rx="30" ry="44" fill="#fff" opacity=".22" transform="rotate(35 -42 -48)"/>`;
  s+=`<path d="M-118 96 Q0 164 118 96" fill="none" stroke="${BR.brownD}" stroke-width="12" stroke-linecap="round"/><rect x="-40" y="140" width="80" height="18" rx="6" fill="${BR.brown}" ${OL} stroke-width="5"/>`;
  return s;
}
function compass(t){const sw=Math.sin(t*3)*14*Math.exp(-((t%6)/2.2));return `<circle r="110" fill="url(#gGold)" ${OL} stroke-width="8"/><circle r="88" fill="#FFF8E8" ${OL} stroke-width="5"/>${[...Array(12)].map((_,i)=>`<path d="M0 -88 V-${i%3?74:66}" stroke="${C.navy}" stroke-width="${i%3?3:5}" transform="rotate(${i*30})"/>`).join('')}<text y="-46" font-family="Poppins" font-weight="800" font-size="26" fill="${C.navy}" text-anchor="middle">U</text><g transform="rotate(${fmt(28+sw)})"><path d="M-14 0 L0 -74 L14 0Z" fill="${BR.red}" ${OL} stroke-width="4"/><path d="M-14 0 L0 74 L14 0Z" fill="#fff" ${OL} stroke-width="4"/></g><circle r="9" fill="${C.navy}"/>`;}
function astrolab(t){const a=-35+Math.sin(t*1.6)*12;return `<circle cy="-128" r="22" fill="none" stroke="${BR.goldD}" stroke-width="12"/><circle r="112" fill="url(#gGold)" ${OL} stroke-width="8"/><circle r="86" fill="#FFF3C9" ${OL} stroke-width="5"/>${[...Array(24)].map((_,i)=>`<path d="M0 -112 V-${i%2?100:92}" stroke="${C.navy}" stroke-width="4" transform="rotate(${i*15})"/>`).join('')}<path d="M-62 40 Q0 -40 62 40 M-40 14 Q0 -56 40 14" stroke="${BR.goldD}" stroke-width="5" fill="none"/><g transform="rotate(${fmt(a)})"><rect x="-118" y="-9" width="236" height="18" rx="8" fill="${BR.brownL}" ${OL} stroke-width="5"/><circle cx="-96" cy="0" r="6" fill="${C.navy}"/><circle cx="96" cy="0" r="6" fill="${C.navy}"/></g><circle r="10" fill="${C.navy}"/>`;}
function priceTag(txt,col=BR.red){return `<path d="M-70 -34 H46 L86 0 L46 34 H-70 Q-80 34 -80 24 V-24 Q-80 -34 -70 -34Z" fill="${col}" ${OL} stroke-width="6"/><circle cx="52" cy="0" r="7" fill="#fff"/><text x="-14" y="13" font-family="Poppins" font-weight="800" font-size="38" fill="#fff" text-anchor="middle">${txt}</text>`;}
function chatBubble(t,t0){const dots=[0,1,2].map(i=>{const k=Math.max(0,Math.sin((t-t0)*7-i*.9));return `<circle cx="${-40+i*40}" cy="${-4-k*12}" r="11" fill="${C.navy}"/>`}).join('');return `<path d="M-120 -76 H120 Q140 -76 140 -56 V40 Q140 60 120 60 H-30 L-80 104 L-70 60 H-120 Q-140 60 -140 40 V-56 Q-140 -76 -120 -76Z" fill="#fff" ${OL} stroke-width="7"/>${dots}`;}
function qmark(x,y,s,t,ph=0){return `<text x="${x}" y="${fmt(y+Math.sin(t*3+ph)*8)}" font-family="Poppins" font-weight="800" font-size="${s}" fill="${C.yel}" stroke="${C.navy}" stroke-width="10" paint-order="stroke" text-anchor="middle" transform="rotate(${fmt(Math.sin(t*2+ph)*8)} ${x} ${y})">?</text>`;}
function heartIco(s=1,col='#FF4D7D'){return `<path d="M0 30 C-54 -6 -36 -48 0 -22 C36 -48 54 -6 0 30Z" fill="${col}" ${OL} stroke-width="5" transform="scale(${s})"/>`;}
function peta(w,h,col=BR.sand){ // lembar perkamen
  return `<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="36" fill="url(#gPaper)" ${OL} stroke-width="8" filter="url(#drop)"/><rect x="${-w/2+18}" y="${-h/2+18}" width="${w-36}" height="${h-36}" rx="24" fill="none" stroke="${BR.sandD}" stroke-width="4" stroke-dasharray="3 12" stroke-linecap="round"/>`;
}
function land(d,col='#E6C98C'){return `<path d="${d}" fill="${col}" ${OL} stroke-width="5"/>`;}
function pinLabel(x,y,str,o={}){return G(tr(x,y),undefined,pill(0,0,str,Object.assign({size:34,bg:'#fff',fill:C.navy,padx:22,border:C.ink},o)));}
