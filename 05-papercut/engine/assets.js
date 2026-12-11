// Pustaka aset Paper Cut 2D: semua bentuk datar, bertumpuk, berbayangan.
import {W,H,layer,strip,line,P,ellipse,circle,roundRect,css,rng,lerp,clamp,text,textPath} from './engine.js';

const RAD=Math.PI/180;

// ---------- Langit & matahari ----------
export function sky(ctx,c1=0x6f98ab,c2=0xa9c6cb){
  ctx.save();ctx.fillStyle=css(c1);ctx.fillRect(-200,-200,W+400,H+400);ctx.restore();
  const band=new Path2D();band.moveTo(-200,1000);
  for(let x=-200;x<=W+200;x+=20)band.lineTo(x,1000+14*Math.sin(x*.012)+8*Math.sin(x*.031));
  band.lineTo(W+200,H+200);band.lineTo(-200,H+200);band.closePath();
  layer(ctx,band,c2,{lift:.35,rim:.2});
}
export function sun(ctx,x,y,r,t,lift=.8){
  const rings=[[1,0xf4d58f,30],[.78,0xeec26a,26],[.56,0xe8ad51,22],[.34,0xf6cf86,16]];
  rings.forEach(([k,c,n],i)=>{
    const p=new Path2D(),rot=t*(i%2?.10:-.08)+i*.4;
    for(let a=0;a<=n*2;a++){
      const th=a/(n*2)*Math.PI*2+rot,rr=r*k*(a%2?1:.93);
      const px=x+Math.cos(th)*rr,py=y+Math.sin(th)*rr;
      a?p.lineTo(px,py):p.moveTo(px,py);
    }
    p.closePath();layer(ctx,p,c,{lift:lift*(.5+i*.15),rim:.25});
  });
}
// Awan: setengah lingkaran berjajar, dasar rata, dua lembar bertumpuk.
export function cloud(ctx,x,y,s,seed=1,lift=.6){
  const radii=[[46,70,88,64,50],[54,84,60,44],[40,66,92,70,48,36]][seed%3];
  const total=radii.reduce((a,b)=>a+b*2,0);
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.translate(-total/2,0);
  const build=(grow)=>{
    const p=new Path2D();let px=0;p.moveTo(px,0);
    for(const r of radii){p.arc(px+r,0,r*grow,Math.PI,Math.PI*2);px+=r*2;}
    p.lineTo(px,26);p.lineTo(0,26);p.closePath();return p;
  };
  ctx.save();ctx.translate(14,16);layer(ctx,build(1),0xdcc79c,{lift:lift*.6,rim:.15});ctx.restore();
  layer(ctx,build(1),0xfff0d2,{lift,rim:.3});
  ctx.restore();
}

// ---------- Pegunungan, bukit, lapisan tanah ----------
export function ridge(ctx,pts,base,color,{lift=.8,facet=.13}={}){
  const p=new Path2D();p.moveTo(pts[0][0],pts[0][1]);
  for(let i=1;i<pts.length-1;i++){
    const mx=(pts[i][0]+pts[i+1][0])/2,my=(pts[i][1]+pts[i+1][1])/2;
    p.quadraticCurveTo(pts[i][0],pts[i][1],mx,my);
  }
  const last=pts[pts.length-1];p.lineTo(last[0],last[1]);
  p.lineTo(last[0],base);p.lineTo(pts[0][0],base);p.closePath();
  layer(ctx,p,color,{lift,rim:.28});
  // Bidang lipatan: lereng kanan lebih gelap seperti kertas terlipat.
  ctx.save();ctx.clip(p);ctx.fillStyle=`rgba(40,22,12,${facet})`;
  for(let i=1;i<pts.length-1;i++){
    if(pts[i][1]<pts[i-1][1]&&pts[i][1]<pts[i+1][1]){
      const f=new Path2D();f.moveTo(pts[i][0],pts[i][1]);f.lineTo(pts[i+1][0],pts[i+1][1]);
      f.lineTo(pts[i+1][0],base);f.lineTo(pts[i][0]+(pts[i+1][0]-pts[i][0])*.1,base);f.closePath();ctx.fill(f);
    }
  }
  ctx.restore();
}
export function strata(ctx,top,bands,t,lift=.9){
  bands.forEach((b,i)=>{
    const p=new Path2D();const y0=top+b.dy;
    p.moveTo(-200,H+200);
    for(let x=-200;x<=W+200;x+=14){
      p.lineTo(x,y0+b.amp*Math.sin(x*b.f+b.ph+t*(b.sp||0))+b.amp*.45*Math.sin(x*b.f*2.3+b.ph*1.7));
    }
    p.lineTo(W+200,H+200);p.closePath();
    layer(ctx,p,b.c,{lift:lift*(.55+i*.12),rim:.3});
  });
}
// Air: pita bergelombang setengah lingkaran, bergeser perlahan.
export function water(ctx,y,t){
  const rows=[[0x86adb3,0,34],[0x74a0a8,34,30],[0x62919b,64,28]];
  rows.forEach(([c,dy,r],i)=>{
    const p=new Path2D(),sh=(t*(18+i*9))%(r*2);
    p.moveTo(-200-r*2,H);p.lineTo(-200-r*2,y+dy);
    for(let x=-200-r*2+sh-r*2;x<W+260;x+=r*2){
      if(x<-200-r*2)continue;
      p.arc(x+r,y+dy,r,Math.PI,Math.PI*2);
    }
    p.lineTo(W+260,H);p.closePath();
    layer(ctx,p,c,{lift:.45,rim:.25});
  });
}

// ---------- Objek penunjang ----------
export function candi(ctx,x,y,s=1,lift=.6){
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  const tier=(w,h,yy,c)=>layer(ctx,roundRect(-w/2,yy-h,w,h,4),c,{lift,rim:.3});
  tier(250,44,0,0xc98a4b);tier(200,44,-44,0xd7a062);tier(150,46,-88,0xc98a4b);
  // pintu
  layer(ctx,P('M-24 -88 L-24 -122 Q0 -150 24 -122 L24 -88Z'),0x4d3226,{lift:.2,rim:.1});
  // atap undak
  const roof=new Path2D();roof.moveTo(-86,-134);roof.lineTo(-62,-134);roof.lineTo(-62,-164);roof.lineTo(-38,-164);roof.lineTo(-38,-194);
  roof.lineTo(-16,-194);roof.lineTo(-16,-224);roof.lineTo(0,-250);roof.lineTo(16,-224);roof.lineTo(16,-194);roof.lineTo(38,-194);roof.lineTo(38,-164);
  roof.lineTo(62,-164);roof.lineTo(62,-134);roof.lineTo(86,-134);roof.closePath();
  layer(ctx,roof,0xe0aa6a,{lift,rim:.3});
  ctx.restore();
}
export function palm(ctx,x,y,s,t,seed=1,lift=.7){
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  const trunk=new Path2D();trunk.moveTo(-16,0);trunk.bezierCurveTo(-22,-120,18,-210,-4,-330);
  trunk.lineTo(18,-330);trunk.bezierCurveTo(38,-210,0,-120,22,0);trunk.closePath();
  layer(ctx,trunk,0x8b5a3a,{lift,rim:.3});
  for(let i=0;i<6;i++){const yy=-40-i*48;line(ctx,P(`M${-18+i*2} ${yy} Q2 ${yy+10} ${22-i*2} ${yy}`),3,0x5e3a24);}
  const r=rng(seed*13);
  ctx.translate(6,-330);
  for(let i=0;i<7;i++){
    const ang=(-160+i*53)*RAD+Math.sin(t*1.3+i)*.05,L=150+r()*40;
    ctx.save();ctx.rotate(ang);
    const f=new Path2D();f.moveTo(0,0);f.quadraticCurveTo(L*.5,-34,L,10);f.quadraticCurveTo(L*.55,-6,0,6);f.closePath();
    layer(ctx,f,i%2?0x6f8a4e:0x5f7a43,{lift:lift*.7,rim:.25});
    ctx.restore();
  }
  layer(ctx,circle(-2,6,12),0x6b4a2f,{lift:.4});layer(ctx,circle(18,14,10),0x6b4a2f,{lift:.4});
  ctx.restore();
}
export function boat(ctx,x,y,s,t,lift=.7){
  ctx.save();ctx.translate(x,y+Math.sin(t*1.6)*7);ctx.rotate(Math.sin(t*1.2)*.035);ctx.scale(s,s);
  layer(ctx,P('M-6 -20 L-6 -250 L132 -48 Z'),0xfff0d2,{lift,rim:.3});
  layer(ctx,P('M-14 -34 L-14 -200 L-110 -40 Z'),0xf0d9a8,{lift:lift*.8,rim:.3});
  line(ctx,P('M-6 -150 L100 -72'),5,0xc9482f);line(ctx,P('M-6 -190 L50 -135'),5,0xc9482f);
  layer(ctx,roundRect(-12,-258,12,250,5),0x6b4a2f,{lift:lift*.6});
  layer(ctx,P('M-150 -26 L150 -26 Q122 40 70 46 L-80 46 Q-128 38 -150 -26Z'),0x8b4a32,{lift,rim:.3});
  line(ctx,P('M-134 -10 L134 -10'),5,0xe8ad51);
  ctx.restore();
}
export function books(ctx,x,y,s,lift=.7){
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  const book=(w,h,yy,rot,c,band)=>{
    ctx.save();ctx.translate(0,yy);ctx.rotate(rot*RAD);
    layer(ctx,roundRect(-w/2,-h,w,h,6),c,{lift,rim:.3});
    layer(ctx,roundRect(-w/2+10,-h+10,w-30,h-20,3),0xf4e3bd,{lift:.15,rim:.1});   // sisi halaman
    layer(ctx,roundRect(w/2-26,-h,26,h,4),band,{lift:.2,rim:.2});                 // punggung buku
    ctx.restore();
  };
  book(250,46,0,-1.5,0x8b3a2d,0xe8ad51);
  book(215,42,-46,2,0x3f6a6e,0xf4e3bd);
  book(180,38,-88,-2,0xc98a4b,0x6b3b2a);
  ctx.restore();
}
export function grass(ctx,x,y,s,t,seed=1,c=0x6f8a4e){
  const r=rng(seed*7);ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  for(let i=0;i<7;i++){
    const h=60+r()*70,bx=(i-3)*17,sw=Math.sin(t*1.8+i)*5+(i-3)*5;
    layer(ctx,P(`M${bx-9} 0 Q${bx-2+sw*.4} ${-h*.6} ${bx+sw} ${-h} Q${bx+4+sw*.4} ${-h*.5} ${bx+9} 0Z`),c,{lift:.45,rim:.25,k:1+(i%3)*-.06});
  }
  ctx.restore();
}
export function star(ctx,x,y,s,rot=0,color=0xffc843,lift=.5){
  ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);
  layer(ctx,P('M0 -30 Q4 -4 30 0 Q4 4 0 30 Q-4 4 -30 0 Q-4 -4 0 -30Z'),color,{lift,rim:.35});
  ctx.restore();
}
export function dot(ctx,x,y,r,color=0xfff0d2){layer(ctx,circle(x,y,r),color,{lift:.35,rim:.3});}

// ---------- Papan judul & teks sapaan ----------
export function plaque(ctx,fonts,x,y,s,small,big){
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  const w=860,h=330,cols=[0x69513d,0xb58b58,0x644432,0x4f3d33];
  cols.forEach((c,i)=>{const m=i*17;layer(ctx,roundRect(-w/2+m,-h/2+m,w-m*2,h-m*2,46-i*7),c,{lift:1-i*.22,rim:.3});});
  line(ctx,roundRect(-w/2+64,-h/2+64,w-128,h-128,22),4,0xc5955f);
  text(ctx,fonts.small,small,44,0,-52,0xf6cd8d,{spacing:7,lift:.4});
  text(ctx,fonts.display,big,118,0,52,0xffe4b1,{lift:.6});
  for(const sd of [-1,1]){
    ctx.save();ctx.translate(sd*330,-70);ctx.rotate(45*RAD);
    layer(ctx,roundRect(-13,-13,26,26,4),0xd5a573,{lift:.3});ctx.restore();
  }
  ctx.restore();
}
export function caption(ctx,fonts,x,y,s,str){
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  const w=820,h=150;
  layer(ctx,roundRect(-w/2,-h/2,w,h,36),0x8b5737,{lift:.9,rim:.3});
  layer(ctx,roundRect(-w/2+14,-h/2+14,w-28,h-28,26),0xffe9c2,{lift:.35,rim:.3});
  text(ctx,fonts.display,str,76,0,26,0x4a2f22,{lift:.3,rim:.15});
  ctx.restore();
}

// Papan judul 1 atau 2 baris (huruf serif seri), lebar teks disesuaikan otomatis.
export function heading(ctx,fonts,lines,x,y,s=1,width=860){
  const n=lines.length,h=n===1?190:300;
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  [0x69513d,0xb58b58,0x644432,0x4f3d33].forEach((c,i)=>{const m=i*15;layer(ctx,roundRect(-width/2+m,-h/2+m,width-m*2,h-m*2,42-i*7),c,{lift:1-i*.22,rim:.3});});
  line(ctx,roundRect(-width/2+58,-h/2+58,width-116,h-116,20),4,0xc5955f);
  lines.forEach((str,i)=>{
    const m=textPath(fonts.display,str,100).width,size=Math.min(n===1?104:96,100*(width-170)/m);
    text(ctx,fonts.display,str,size,0,n===1?size*.34:(i?78:-26),0xffe4b1,{lift:.6});
  });
  ctx.restore();
}
