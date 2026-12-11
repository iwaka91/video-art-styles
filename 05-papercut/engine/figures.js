// Aset sejarah Paper Cut: semua lembaran datar. Titik acuan (x, y) di dasar benda, menggambar ke atas.
import {W,H,layer,strip,line,P,ellipse,circle,roundRect,css,rng,lerp,clamp,text,textPath} from './engine.js';
const RAD=Math.PI/180;
const at=(ctx,x,y,s,fn)=>{ctx.save();ctx.translate(x,y);ctx.scale(s,s);fn();ctx.restore();};

// ---------- Buku terbuka / tertutup ----------
export function book(ctx,x,y,s,{open=1,lift=.8,w=380,cover=0x7a4a34}={}){
  at(ctx,x,y,s,()=>{
    if(open<.12){
      layer(ctx,roundRect(-w*.3,-62,w*.6,62,8),cover,{lift});
      layer(ctx,roundRect(-w*.3+10,-52,w*.6-34,42,4),0xf4e3bd,{lift:.1,rim:.1});
      layer(ctx,roundRect(w*.3-30,-62,30,62,5),0xe8ad51,{lift:.2});
      return;
    }
    layer(ctx,roundRect(-w/2-16,-40,w+32,40,12),cover,{lift});
    const pw=w/2*clamp(open),lift2=lift*.7;
    for(const sd of [-1,1]){
      const top=-118-30*open;
      layer(ctx,P(`M0 -40 L${sd*pw} -40 L${sd*pw} ${top+30} Q${sd*pw/2} ${top-10} 0 ${top+24}Z`),0xf4e3bd,{lift:lift2,rim:.35});
      layer(ctx,P(`M0 -34 L${sd*(pw-6)} -34 L${sd*(pw-6)} -44 L0 -44Z`),0xd9c08e,{lift:0,rim:0,shadow:false});
      if(open>.35)for(let i=0;i<5;i++){
        const yy=top+70+i*20,a=pw*.14,b=pw*(.86-(i%2?.14:0));
        line(ctx,P(`M${sd*a} ${yy} L${sd*b} ${yy}`),4,0xb9a07a);
      }
    }
    strip(ctx,P(`M0 -40 L0 ${-118-30*open+24}`),5,0xb89a68,.1);
    layer(ctx,P(`M${w*.15} -40 L${w*.15} -10 L${w*.15+12} -22 L${w*.15+24} -10 L${w*.15+24} -40Z`),0xc9482f,{lift:.3});
  });
}

// ---------- Jejak tertulis ----------
export function stone(ctx,x,y,s,lift=.8){
  at(ctx,x,y,s,()=>{
    layer(ctx,roundRect(-100,-30,200,30,8),0x8d806b,{lift});
    layer(ctx,P('M-72 -30 L-72 -200 Q-72 -270 0 -270 Q72 -270 72 -200 L72 -30Z'),0xb7aa92,{lift,rim:.35});
    layer(ctx,P('M-72 -30 L-72 -120 Q-30 -135 0 -120 Q40 -105 72 -125 L72 -30Z'),0xa99c83,{lift:0,rim:0,shadow:false});
    const r=rng(5);
    for(let row=0;row<4;row++)for(let c=0;c<4;c++){
      const gx=-46+c*31,gy=-205+row*38;
      line(ctx,r()<.5?P(`M${gx} ${gy} l0 20 M${gx-6} ${gy+6} l12 0`):P(`M${gx-6} ${gy} l12 0 l-12 20 l12 0`),4.5,0x6f6454);
    }
  });
}
export function lontar(ctx,x,y,s,lift=.8){
  at(ctx,x,y,s,()=>{
    [[0xb69358,0],[0xd4b574,1],[0xe1c486,2]].forEach(([c,i])=>{
      layer(ctx,roundRect(-170+i*8,-56-i*44,340,36,10),c,{lift:lift*(.7+i*.1),rim:.3});
      for(let k=0;k<5;k++)line(ctx,P(`M${-140+i*8+k*60} ${-46-i*44} l36 0`),3,0x94764d);
    });
    for(const cx of [-112,112]){
      strip(ctx,P(`M${cx} -150 L${cx} -8`),7,0x5e3a24,.3);
      layer(ctx,circle(cx,-150,9),0x5e3a24,{lift:.2,rim:0});
    }
  });
}
export function sheet(ctx,x,y,s,{lift=.8,lines=5,w=280,h=210,rot=0}={}){
  at(ctx,x,y,s,()=>{
    ctx.rotate(rot*RAD);
    layer(ctx,P(`M${-w/2} ${-h} L${w/2-40} ${-h} L${w/2} ${-h+40} L${w/2} 0 L${-w/2} 0Z`),0xfff3d6,{lift,rim:.3});
    layer(ctx,P(`M${w/2-40} ${-h} L${w/2-40} ${-h+40} L${w/2} ${-h+40}Z`),0xe3cfa0,{lift:.15,rim:.1});
    for(let i=0;i<lines;i++)line(ctx,P(`M${-w/2+26} ${-h+46+i*(h-70)/lines} L${w/2-26-(i%3)*34} ${-h+46+i*(h-70)/lines}`),5,0xb9a07a);
  });
}
export function scroll(ctx,x,y,s,lift=.7,rot=0){
  at(ctx,x,y,s,()=>{
    ctx.rotate(rot*RAD);
    layer(ctx,roundRect(-120,-76,240,76,14),0xf1deb0,{lift});
    for(const sd of [-1,1])layer(ctx,ellipse(sd*120,-38,22,40),0xd9bf8a,{lift:lift*.6,rim:.2});
    for(let i=0;i<3;i++)line(ctx,P(`M${-84} ${-54+i*18} L${70-i*18} ${-54+i*18}`),4,0xb9a07a);
  });
}
export function pottery(ctx,x,y,s,lift=.8,color=0xb9593a){
  at(ctx,x,y,s,()=>{
    layer(ctx,P('M-42 0 Q-76 -52 -56 -104 Q-48 -128 -32 -138 L-32 -158 Q-32 -168 -20 -168 L20 -168 Q32 -168 32 -158 L32 -138 Q48 -128 56 -104 Q76 -52 42 0Z'),color,{lift,rim:.3});
    line(ctx,P('M-58 -72 Q0 -52 58 -72'),6,0xe8ad51);line(ctx,P('M-52 -100 Q0 -80 52 -100'),6,0xe8ad51);
    layer(ctx,P('M-36 -118 Q-52 -78 -34 -34 Q-48 -80 -36 -118Z'),css(0xffffff,1,.16),{lift:0,rim:0,shadow:false});
  });
}

// ---------- Bangunan, pohon, patung ----------
export function house(ctx,x,y,s,lift=.8){
  at(ctx,x,y,s,()=>{
    for(const px of [-120,-40,40,120])layer(ctx,roundRect(px-8,-100,16,100,4),0x6b4a2f,{lift:lift*.6,rim:.2});
    layer(ctx,roundRect(-160,-118,320,22,6),0x946047,{lift,rim:.3});
    layer(ctx,roundRect(-128,-228,256,112,4),0xc98a4b,{lift,rim:.3});
    for(let i=1;i<5;i++)line(ctx,P(`M${-128+i*51} -228 L${-128+i*51} -116`),3,0xa8703a);
    layer(ctx,P('M-24 -118 L-24 -176 Q0 -200 24 -176 L24 -118Z'),0x4d3226,{lift:.1,rim:.1});
    for(const wx of [-92,92])layer(ctx,roundRect(wx-22,-196,44,44,5),0x4d3226,{lift:.1,rim:.1});
    layer(ctx,P('M-210 -214 L0 -360 L210 -214Z'),0x7d5a30,{lift:lift*1.1,rim:.3});
    layer(ctx,P('M-176 -222 L0 -344 L176 -222Z'),0x9a7442,{lift:.2,rim:.2});
    for(let i=0;i<6;i++)line(ctx,P(`M${-150+i*60} -224 L${-60+i*24} -330`),3,0x6a4a26);
    line(ctx,P('M-18 -358 L-34 -392 M18 -358 L34 -392'),8,0x6a4a26);
  });
}
function blob(cx,cy,rx,ry,n,bump,seed){
  const r=rng(seed),p=new Path2D(),pts=[];
  for(let i=0;i<n;i++){const a=i/n*Math.PI*2;pts.push([cx+Math.cos(a)*rx*(.92+r()*.12),cy+Math.sin(a)*ry*(.92+r()*.12)]);}
  p.moveTo(...pts[0]);
  for(let i=0;i<n;i++){
    const a=pts[i],b=pts[(i+1)%n],mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;
    p.quadraticCurveTo(cx+(mx-cx)*(1+bump),cy+(my-cy)*(1+bump),b[0],b[1]);
  }
  return p;
}
export function tree(ctx,x,y,s,t=0,seed=1,lift=.8){
  at(ctx,x,y,s,()=>{
    layer(ctx,P('M-18 0 Q-10 -140 -28 -230 L28 -230 Q10 -140 18 0Z'),0x8b5a3a,{lift:lift*.8,rim:.3});
    const sw=Math.sin(t*1.1+seed)*4;
    layer(ctx,blob(sw,-300,150,120,13,.14,seed),0x5f7a43,{lift,rim:.3});
    layer(ctx,blob(sw-26,-318,102,80,11,.15,seed+3),0x6f8a4e,{lift:lift*.6,rim:.3});
    layer(ctx,blob(sw+46,-282,70,56,9,.16,seed+6),0x7f9a58,{lift:lift*.5,rim:.3});
  });
}
export function statue(ctx,x,y,s,lift=.8){
  at(ctx,x,y,s,()=>{
    layer(ctx,roundRect(-120,-34,240,34,6),0x8d806b,{lift});
    layer(ctx,roundRect(-98,-70,196,36,6),0x9b8f7d,{lift:lift*.8});
    const lotus=new Path2D();lotus.moveTo(-90,-70);for(let i=0;i<5;i++)lotus.arc(-72+i*36,-70,18,Math.PI,Math.PI*2);lotus.closePath();
    layer(ctx,lotus,0xb7aa92,{lift:.5});
    layer(ctx,circle(0,-262,70),0xe3d6b9,{lift:.4,rim:.3});
    layer(ctx,P('M-72 -70 Q-86 -190 -34 -232 L34 -232 Q86 -190 72 -70Z'),0xcdbfa3,{lift,rim:.35});
    layer(ctx,P('M-34 -232 Q0 -150 34 -232 Q60 -170 0 -110 Q-60 -170 -34 -232Z'),0xbfb092,{lift:0,rim:0,shadow:false});
    layer(ctx,ellipse(0,-100,52,20),0xb7aa92,{lift:.4});
    layer(ctx,circle(0,-262,40),0xcdbfa3,{lift:.5,rim:.3});
    layer(ctx,P('M-12 -296 Q0 -336 12 -296Z'),0xbfb092,{lift:.3});
    line(ctx,P('M-14 -266 q6 -4 12 0 M2 -266 q6 -4 12 0 M-8 -246 q8 5 16 0'),3.5,0x6f6454);
  });
}
export function columns(ctx,x,y,s,lift=.8){
  at(ctx,x,y,s,()=>{
    for(let i=0;i<3;i++)layer(ctx,roundRect(-300+i*14,-18-i*18,600-i*28,18,3),0xe6d6b0,{lift:lift*(.5+i*.15),rim:.3});
    for(const cx of [-210,-70,70,210]){
      layer(ctx,roundRect(cx-34,-70,68,16,3),0xf0e2c0,{lift:lift*.7});
      layer(ctx,roundRect(cx-24,-380,48,312,3),0xf0e2c0,{lift,rim:.3});
      line(ctx,P(`M${cx-8} -372 L${cx-8} -76 M${cx+9} -372 L${cx+9} -76`),3,0xc9b88f);
      layer(ctx,roundRect(cx-36,-398,72,20,3),0xe6d6b0,{lift:lift*.7});
    }
    layer(ctx,roundRect(-270,-430,540,34,3),0xe6d6b0,{lift});
    layer(ctx,P('M-286 -430 L0 -540 L286 -430Z'),0xf0e2c0,{lift,rim:.3});
    layer(ctx,P('M-200 -440 L0 -516 L200 -440Z'),0xd9c79c,{lift:0,rim:0,shadow:false});
  });
}
export function ship(ctx,x,y,s,t=0,lift=.8,flip=1){
  at(ctx,x,y,s,()=>{
    ctx.scale(flip,1);
    layer(ctx,roundRect(-6,-300,12,260,5),0x6b4a2f,{lift:lift*.6});
    layer(ctx,roundRect(-118,-292,236,200,6),0xfff0d2,{lift,rim:.3});
    layer(ctx,roundRect(-118,-232,236,34,0),0xc9482f,{lift:0,rim:0,shadow:false});
    layer(ctx,roundRect(-118,-160,236,34,0),0xc9482f,{lift:0,rim:0,shadow:false});
    layer(ctx,circle(0,-196,16),0xe8ad51,{lift:.2,rim:.2});
    for(let i=0;i<5;i++){const ox=-110+i*55,a=Math.sin(t*2.2+i)*.12;
      ctx.save();ctx.translate(ox,-6);ctx.rotate(.55+a);strip(ctx,P('M0 0 L0 120'),7,0xa0724c,.3);ctx.restore();}
    layer(ctx,P('M-200 -44 L200 -44 Q176 40 100 52 L-120 52 Q-180 32 -200 -44Z'),0x7a4a34,{lift:lift*1.1,rim:.3});
    layer(ctx,P('M200 -44 Q236 -70 216 -120 Q190 -80 176 -44Z'),0x7a4a34,{lift:lift*.8,rim:.3});
    line(ctx,P('M-182 -22 L190 -22'),6,0xe8ad51);
  });
}

// ---------- Latar ruang ----------
export function shelving(ctx,top,bottom,lift=.7){
  layer(ctx,P(`M-100 ${top} L${W+100} ${top} L${W+100} ${bottom} L-100 ${bottom}Z`),0x78948b,{lift:.3,rim:.15});
  for(let i=0;i<16;i++)line(ctx,P(`M${i*72-20} ${top+10} L${i*72-20} ${bottom}`),4,0x8aa398);
  const r=rng(11),cols=[0xa6654a,0x566e6a,0xcbb089,0x795144,0x8b3a2d,0x3f6a6e];
  for(const [by,off] of [[top+(bottom-top)*.42,0],[top+(bottom-top)*.8,1]]){
    layer(ctx,roundRect(-60,by,W+120,24,4),0xbd895e,{lift,rim:.3});
    for(const side of [-1,1]){
      let bx=side<0?20:W-24;
      for(let i=0;i<5;i++){
        const bh=84+r()*56,bw=36+r()*14;
        ctx.save();ctx.translate(bx,by);ctx.rotate(side*(-.02-.012*i));
        layer(ctx,roundRect(side<0?0:-bw,-bh,bw,bh,3),cols[(i+off*2+(side>0?1:0))%6],{lift:lift*.6,rim:.25});ctx.restore();
        bx+=side*(bw+4);
      }
      pottery(ctx,side<0?bx+70:bx-70,by,.52,lift*.7,off?0xb9593a:0x8b6a4a);
    }
  }
}
export function slate(ctx,x,y,w,h,lift=.7){
  layer(ctx,roundRect(x-w/2-16,y-h/2-16,w+32,h+32,20),0x9b7352,{lift});
  layer(ctx,roundRect(x-w/2,y-h/2,w,h,10),0x657b75,{lift:.2,rim:.2});
  line(ctx,P(`M${x-w/2+60} ${y-h/2+70} q60 -24 120 0 t120 0`),6,css(0xffffff,1,.45));
  line(ctx,P(`M${x+w/2-240} ${y+h/2-70} l180 0 M${x+w/2-220} ${y+h/2-40} l130 0`),6,css(0xffffff,1,.4));
}
export function wallLine(ctx,y,lift=.5){layer(ctx,roundRect(-60,y,W+120,26,4),0xc29164,{lift,rim:.3});}

// ---------- Tokoh ----------
// o: robe, skin, hair, beard (warna atau null), arm (derajat), head (derajat), child, pen
export function person(ctx,x,y,s,o={}){
  const {robe=0xbc875e,skin=0xe6c99b,hair=0x4a3426,beard=null,arm=20,head=0,child=false,pen=false,face=1,lift=.9}=o;
  at(ctx,x,y,s,()=>{
    ctx.scale(face,1);
    layer(ctx,ellipse(0,-16,104,30),css(robe,.82),{lift:lift*.8});
    layer(ctx,P('M-74 -8 Q-90 -130 -42 -196 L42 -196 Q90 -130 74 -8Z'),robe,{lift,rim:.3});
    layer(ctx,P('M-30 -196 L30 -196 L0 -150Z'),css(robe,1.25),{lift:0,rim:0,shadow:false});
    // lengan kiri diam
    layer(ctx,P('M-58 -176 Q-96 -120 -70 -62 L-40 -72 Q-60 -120 -36 -170Z'),css(robe,.92),{lift:lift*.7,rim:.25});
    layer(ctx,circle(-56,-58,17),skin,{lift:.3,rim:.2});
    // kepala
    ctx.save();ctx.translate(0,-196);ctx.rotate(head*RAD);
    layer(ctx,roundRect(-14,-6,28,22,6),css(skin,.9),{lift:.2,rim:0});
    layer(ctx,circle(0,-44,child?46:44),skin,{lift:lift*.8,rim:.3});
    layer(ctx,P(child?'M-46 -52 Q-44 -98 0 -98 Q44 -98 46 -52 Q22 -78 0 -74 Q-22 -78 -46 -52Z':'M-45 -50 Q-46 -96 0 -96 Q46 -96 45 -50 Q24 -72 0 -70 Q-24 -72 -45 -50Z'),hair,{lift:.4,rim:.25});
    if(child)layer(ctx,circle(0,-104,16),hair,{lift:.3,rim:.2});
    if(beard)layer(ctx,P('M-40 -34 Q-38 14 0 26 Q38 14 40 -34 Q22 -14 0 -14 Q-22 -14 -40 -34Z'),beard,{lift:.4,rim:.25});
    for(const ex of [-16,16])layer(ctx,ellipse(ex,-46,5,7),0x2a2018,{lift:0,rim:0,shadow:false});
    line(ctx,P('M-24 -60 q8 -5 16 -1 M8 -61 q8 -4 16 1'),3.5,css(hair,1));
    line(ctx,P('M-8 -22 q8 6 16 0'),3.5,0x7a4a34);
    layer(ctx,ellipse(-30,-34,8,5),css(0xffb3c1,1,.7),{lift:0,rim:0,shadow:false});
    ctx.restore();
    // lengan kanan bergerak
    ctx.save();ctx.translate(46,-172);ctx.rotate(arm*RAD);
    layer(ctx,P('M-20 -4 Q-30 70 -16 112 L20 112 Q34 60 18 -4Z'),css(robe,.96),{lift:lift*.8,rim:.3});
    layer(ctx,circle(0,118,18),skin,{lift:.3,rim:.2});
    if(pen)strip(ctx,P('M4 120 L26 52'),7,0x6f4e3d,.3);
    ctx.restore();
  });
}
export function desk(ctx,x,y,s,lift=.9){
  at(ctx,x,y,s,()=>{
    layer(ctx,roundRect(-210,-110,420,110,10),0x865b45,{lift,rim:.3});
    layer(ctx,roundRect(-184,-92,368,74,6),0x946047,{lift:.2,rim:.2});
    layer(ctx,P('M-232 -108 L-188 -152 L188 -152 L232 -108Z'),0xa27651,{lift:lift*.8,rim:.3});
  });
}

// ---------- Perangkat dan kartu ----------
export function phone(ctx,fonts,x,y,s,lift=.9){
  at(ctx,x,y,s,()=>{
    layer(ctx,roundRect(-190,-380,380,760,54),0x2c2a34,{lift,rim:.3});
    layer(ctx,roundRect(-168,-356,336,712,36),0xffe5ba,{lift:0,rim:.15,shadow:false});
    layer(ctx,P('M-168 -320 Q-168 -356 -132 -356 L132 -356 Q168 -356 168 -320 L168 -264 L-168 -264Z'),0x567b79,{lift:.3,rim:.2});
    layer(ctx,circle(-128,-310,22),0xc7d1a6,{lift:.1,rim:0,shadow:false});
    text(ctx,fonts.small,'GRUP KELAS',34,20,-296,0xeaf6ff,{spacing:3,lift:.1,rim:0});
    layer(ctx,roundRect(-148,-236,190,40,12),0xc7d1a6,{lift:.2,rim:.2});
    text(ctx,fonts.small,'Diteruskan',24,-53,-208,0x4a5a3a,{lift:0,rim:0});
    layer(ctx,roundRect(-148,-170,296,420,22),0xfffbe6,{lift:.4,rim:.3});
    layer(ctx,roundRect(-120,-146,240,40,10),0x8c493d,{lift:.3,rim:.2});
    text(ctx,fonts.small,'PENGUMUMAN',26,0,-118,0xffe9c2,{spacing:2,lift:0,rim:0});
    text(ctx,fonts.display,'Libur satu',64,0,-30,0x4a2f22,{lift:.2,rim:.1});
    text(ctx,fonts.display,'minggu?',64,0,52,0x4a2f22,{lift:.2,rim:.1});
    for(let i=0;i<3;i++)line(ctx,P(`M${-100} ${110+i*26} L${100-i*36} ${110+i*26}`),6,0xb9a07a);
    layer(ctx,roundRect(-148,274,296,52,26),0xc8b396,{lift:.2,rim:.2});
    for(let i=0;i<3;i++)layer(ctx,circle(-30+i*30,300,6),0x735546,{lift:0,rim:0,shadow:false});
  });
}
export function iconCard(ctx,fonts,x,y,s,label,icon,color,lift=.9){
  at(ctx,x,y,s,()=>{
    [[0x9c6b49,0],[0xd7a66e,12],[0xffeac5,24]].forEach(([c,m],i)=>layer(ctx,roundRect(-170+m,-190+m,340-m*2,380-m*2,44-m*.6),c,{lift:lift*(1-i*.3),rim:.3}));
    layer(ctx,circle(0,-52,92),color,{lift:.5,rim:.3});
    const w=0xffeac5;
    if(icon==='search'){
      strip(ctx,P('M-8 -66 a36 36 0 1 0 0.01 0'),11,w,.3);strip(ctx,P('M10 -42 L52 0'),14,w,.3);
    }else if(icon==='check'){
      strip(ctx,P('M-44 -50 L-12 -16 L48 -86'),20,w,.3);
    }else{
      layer(ctx,roundRect(-62,-98,70,92,8),w,{lift:.3,rim:.2});layer(ctx,roundRect(-8,-70,70,92,8),css(w,.92),{lift:.3,rim:.2});
      line(ctx,P('M-48 -76 l40 0 M-48 -58 l40 0 M6 -48 l40 0 M6 -30 l40 0'),5,css(color,.8));
    }
    const m=textPath(fonts.display,label,100).width;
    text(ctx,fonts.display,label,Math.min(64,100*270/m),0,128,0x4a2f22,{lift:.2,rim:.1});
  });
}
export function clock(ctx,x,y,s,spin=0,lift=.9){
  at(ctx,x,y,s,()=>{
    [[260,0x896041],[244,0xc6965f],[226,0xd5b37d],[202,0xefd3a2]].forEach(([r,c],i)=>layer(ctx,circle(0,0,r),c,{lift:lift*(1-i*.2),rim:.3}));
    for(let i=0;i<12;i++){ctx.save();ctx.rotate(i*30*RAD);layer(ctx,roundRect(-7,-188,14,36,4),0x8c5f48,{lift:.2,rim:.15});ctx.restore();}
    ctx.save();ctx.rotate(spin*RAD);strip(ctx,P('M0 0 L0 -150'),12,0x805444,.3);ctx.restore();
    ctx.save();ctx.rotate(spin*RAD/12);strip(ctx,P('M0 0 L0 -96'),16,0x805444,.3);ctx.restore();
    layer(ctx,circle(0,0,17),0xb77952,{lift:.4});
  });
}
export function marker(ctx,fonts,x,y,s,pulse=1){
  at(ctx,x,y,s*pulse,()=>{layer(ctx,circle(0,0,48),0xbb704f,{lift:.7});text(ctx,fonts.display,'!',78,0,28,0xffeac5,{lift:.2,rim:.1});});
}
export function heart(ctx,x,y,s,color=0xff4d7d){
  at(ctx,x,y,s,()=>layer(ctx,P('M0 25 C-45 -5 -30 -40 0 -18 C30 -40 45 -5 0 25Z'),color,{lift:.4}));
}
