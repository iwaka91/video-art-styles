// Mesin Paper Cut 2D: lembaran kertas datar, bayangan jatuh, tepi potong, serat kertas.
export const W=1080,H=1920,FPS=30;
export const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
export const ease=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t);};
export const outBack=(t,s=1.55)=>{t=clamp(t)-1;return t*t*((s+1)*t+s)+1;};
export const lerp=(a,b,t)=>a+(b-a)*t;
export function rng(seed=7){return()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296;};}

// Warna: k<1 menggelapkan, k>1 mencerahkan ke arah putih.
export function css(c,k=1,a=1){
  const ch=[(c>>16)&255,(c>>8)&255,c&255].map(v=>k<=1?v*k:v+(255-v)*(k-1));
  return `rgba(${ch[0]|0},${ch[1]|0},${ch[2]|0},${a})`;
}
export const P=d=>new Path2D(d);
export const ellipse=(cx,cy,rx,ry,rot=0)=>{const p=new Path2D();p.ellipse(cx,cy,Math.max(.01,rx),Math.max(.01,ry),rot,0,Math.PI*2);return p;};
export const circle=(cx,cy,r)=>ellipse(cx,cy,r,r);
export function roundRect(x,y,w,h,r){
  const p=new Path2D();p.roundRect(x,y,w,h,r);return p;
}

// Satu lembar kertas: bayangan jatuh + cahaya tepi kiri-atas + tepi gelap kanan-bawah.
export function layer(ctx,path,color,o={}){
  const {lift=1,rim=.30,shadow=true,k=1,rule='nonzero'}=o;
  const fill=typeof color==='number'?css(color,k):color;
  ctx.save();
  if(shadow&&lift>0){
    ctx.shadowColor='rgba(52,28,14,.46)';
    ctx.shadowOffsetX=4*lift;ctx.shadowOffsetY=8*lift;ctx.shadowBlur=7*lift;
  }
  ctx.fillStyle=fill;ctx.fill(path,rule);
  ctx.restore();
  if(rim>0){
    ctx.save();ctx.clip(path,rule);ctx.lineJoin='round';ctx.lineWidth=4;
    ctx.translate(2.4,3.2);ctx.strokeStyle=`rgba(255,247,226,${rim})`;ctx.stroke(path);
    ctx.translate(-4.8,-6.4);ctx.strokeStyle=`rgba(40,20,10,${rim*.55})`;ctx.stroke(path);
    ctx.restore();
  }
}
// Garis tebal sebagai potongan kertas (mis. simbol </>).
export function strip(ctx,path,w,color,lift=.5){
  ctx.save();
  ctx.shadowColor='rgba(52,28,14,.42)';ctx.shadowOffsetX=3*lift;ctx.shadowOffsetY=6*lift;ctx.shadowBlur=5*lift;
  ctx.lineWidth=w;ctx.lineCap='round';ctx.lineJoin='round';
  ctx.strokeStyle=typeof color==='number'?css(color):color;ctx.stroke(path);
  ctx.restore();
}
// Garis tipis tanpa bayangan (guratan potong).
export function line(ctx,path,w,color){
  ctx.save();ctx.lineWidth=w;ctx.lineCap='round';ctx.lineJoin='round';
  ctx.strokeStyle=typeof color==='number'?css(color):color;ctx.stroke(path);ctx.restore();
}

// Huruf dari outline typeface seri (format facetype), digambar sebagai potongan kertas.
const glyphCache=new Map();
function glyphPath(o){
  const t=o.split(' '),p=new Path2D();let i=0;
  while(i<t.length){
    const c=t[i++];
    if(c==='m')p.moveTo(+t[i++],+t[i++]);
    else if(c==='l')p.lineTo(+t[i++],+t[i++]);
    else if(c==='q'){const x=+t[i++],y=+t[i++],cx=+t[i++],cy=+t[i++];p.quadraticCurveTo(cx,cy,x,y);}
    else if(c==='b'){const x=+t[i++],y=+t[i++],a=+t[i++],b=+t[i++],c2=+t[i++],d=+t[i++];p.bezierCurveTo(a,b,c2,d,x,y);}
  }
  return p;
}
export async function loadFont(url){const f=await (await fetch(url)).json();f.id=url;return f;}
export function textPath(font,str,size,spacing=0){
  const s=size/font.resolution,p=new Path2D();let x=0;
  for(const ch of str){
    const g=font.glyphs[ch]||font.glyphs['?'];if(!g)continue;
    if(g.o){
      const key=font.id+ch;
      if(!glyphCache.has(key))glyphCache.set(key,glyphPath(g.o));
      p.addPath(glyphCache.get(key),new DOMMatrix([s,0,0,-s,x,0]));
    }
    x+=g.ha*s+spacing;
  }
  return {path:p,width:x-spacing};
}
export function text(ctx,font,str,size,x,y,color,o={}){
  const {path,width}=textPath(font,str,size,o.spacing||0);
  ctx.save();ctx.translate(x-width/2,y);
  layer(ctx,path,color,{lift:o.lift??.5,rim:o.rim??.25,rule:'evenodd'});
  ctx.restore();return width;
}

// Serat kertas halus dan vinyet, ditempel sekali di akhir tiap frame.
export function makeTexture(w,h,seed=5){
  const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');
  const r=rng(seed),img=g.createImageData(w,h);
  for(let i=0;i<w*h;i++){const v=128+(r()-.5)*34;img.data[i*4]=img.data[i*4+1]=img.data[i*4+2]=v;img.data[i*4+3]=255;}
  g.putImageData(img,0,0);g.lineCap='round';
  for(let i=0;i<11000;i++){
    const x=r()*w,y=r()*h,a=(r()-.5)*1.2,l=8+r()*26;
    g.strokeStyle=r()<.5?'rgba(255,255,255,.12)':'rgba(0,0,0,.10)';g.lineWidth=.6+r()*1.2;
    g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l*.6);g.stroke();
  }
  return c;
}
export function finish(ctx,tex){
  ctx.save();
  ctx.globalCompositeOperation='overlay';ctx.globalAlpha=.55;ctx.drawImage(tex,0,0);
  ctx.globalCompositeOperation='multiply';ctx.globalAlpha=1;
  const g=ctx.createRadialGradient(W/2,H*.5,H*.28,W/2,H*.5,H*.72);
  g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(1,'rgba(214,176,140,1)');
  ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  ctx.restore();
}

// Pembagi waktu ke adegan berdasarkan nomor frame (sama dengan timeline.json).
export function makeTimeline(shots,duration,fps){
  return {
    fps,duration,totalFrames:Math.round(duration*fps),
    atFrame(frame){
      const time=frame/fps;
      const shot=shots.findLast(s=>time>=s.start);
      return {frame,time,shot:shot.id,start:shot.start,len:shot.end-shot.start,local:time-shot.start,progress:(time-shot.start)/(shot.end-shot.start)};
    }
  };
}
