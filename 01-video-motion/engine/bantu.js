// ===== Mesin Video Motion 2D: pembantu gerak =====
// Balon kata, kilau, ledakan garis, stempel, garis tergambar, panah, jalur kurva, cincin, chip.
// ===== generic helpers =====
function mix(a,b,p){if(Array.isArray(a))return a.map((v,i)=>lerp(v,b[i],p));return lerp(a,b,p);}
function bubble(w,h,tx,ty,o={}){ // rect centered 0,0 with tail to (tx,ty)
  const r=Math.min(46,h/2), x0=-w/2,y0=-h/2, bw=46;
  const tb=Math.max(x0+r+bw/2,Math.min(-x0-r-bw/2,tx*0.4));
  const down=ty>0;
  let d;
  if(down) d=`M${x0+r} ${y0} H${-x0-r} Q${-x0} ${y0} ${-x0} ${y0+r} V${-y0-r} Q${-x0} ${-y0} ${-x0-r} ${-y0} H${tb+bw/2} L${tx} ${ty} L${tb-bw/2} ${-y0} H${x0+r} Q${x0} ${-y0} ${x0} ${-y0-r} V${y0+r} Q${x0} ${y0} ${x0+r} ${y0}Z`;
  else d=`M${x0+r} ${y0} H${tb-bw/2} L${tx} ${ty} L${tb+bw/2} ${y0} H${-x0-r} Q${-x0} ${y0} ${-x0} ${y0+r} V${-y0-r} Q${-x0} ${-y0} ${-x0-r} ${-y0} H${x0+r} Q${x0} ${-y0} ${x0} ${-y0-r} V${y0+r} Q${x0} ${y0} ${x0+r} ${y0}Z`;
  return `<path d="${d}" fill="${o.fill||'#fff'}" stroke="${o.stroke||C.navy}" stroke-width="${o.sw||7}" stroke-linejoin="round" filter="url(#sh)"/>`;
}
function sparkle(x,y,s,t,ph=0,col=C.yel){const k=0.6+0.4*Math.sin(t*5+ph);return `<path d="M0 -30 Q4 -4 30 0 Q4 4 0 30 Q-4 4 -30 0 Q-4 -4 0 -30Z" fill="${col}" transform="translate(${fmt(x)} ${fmt(y)}) rotate(${fmt(t*40+ph*30)}) scale(${fmt(s*k)})"/>`;}
function burst(x,y,t,t0,n=10,R=150,col=C.yel){const p=P(t,t0,.6);if(p<=0||p>=1)return '';let s='';for(let i=0;i<n;i++){const a=i/n*Math.PI*2+0.3;const r1=R*0.55*eo(p)+20,r2=R*eo(p)+30;s+=`<path d="M${fmt(x+Math.cos(a)*r1)} ${fmt(y+Math.sin(a)*r1)} L${fmt(x+Math.cos(a)*r2)} ${fmt(y+Math.sin(a)*r2)}" stroke="${i%2?col:C.red}" stroke-width="${fmt(10*(1-p))}" stroke-linecap="round"/>`;}return s;}
function stamp(t,t0,x,y,lines,o={}){
  const p=P(t,t0,.38); if(p<=0) return '';
  const sc=lerp(2.2,1,eo5(p)), op=clamp(p*4)*(o.fade!=null?1-P(t,o.fade,.3):1);
  const w=o.w||520,h=o.h||(lines.length*92+50); const col=o.col||C.red;
  let s=`<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="22" fill="${o.bg||'rgba(255,255,255,.92)'}" stroke="${col}" stroke-width="12"/><rect x="${-w/2+16}" y="${-h/2+16}" width="${w-32}" height="${h-32}" rx="12" fill="none" stroke="${col}" stroke-width="4"/>`;
  lines.forEach((L,i)=>{s+=T(0,-h/2+25+(i+1)*92-22,L,{size:o.size||76,fill:col,weight:700,ls:2});});
  return G(tr(x,y,sc,o.rot??-7),op,s)+burst(x,y,t,t0+0.12,12,w*0.55,o.bcol||C.yel);
}
function strokeDraw(d,len,p,o={}){return `<path d="${d}" fill="none" stroke="${o.col||C.navy}" stroke-width="${o.w||8}" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${len}" stroke-dashoffset="${fmt(len*(1-p))}"${o.dash?'':''}/>`;}
function arrowDown(x,y1,y2,p,col=C.navy){const yy=lerp(y1,y2,eo(p));if(p<=0)return '';return `<path d="M${x} ${y1} V${fmt(yy)}" stroke="${col}" stroke-width="9" stroke-linecap="round"/><path d="M${x-18} ${fmt(yy-18)} L${x} ${fmt(yy)} L${x+18} ${fmt(yy-18)}" fill="none" stroke="${col}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" opacity="${fmt(clamp(p*3-1))}"/>`;}

// ---------- util
function curve(ctrl,n=70){ // Catmull-Rom -> larik titik
  const P0=ctrl, out=[];
  for(let i=0;i<ctrl.length-1;i++){
    const p0=P0[Math.max(0,i-1)],p1=P0[i],p2=P0[i+1],p3=P0[Math.min(ctrl.length-1,i+2)];
    const m=Math.round(n/(ctrl.length-1));
    for(let k=0;k<m;k++){const u=k/m,u2=u*u,u3=u2*u;
      out.push([0,1].map(d=>.5*((2*p1[d])+(-p0[d]+p2[d])*u+(2*p0[d]-5*p1[d]+4*p2[d]-p3[d])*u2+(-p0[d]+3*p1[d]-3*p2[d]+p3[d])*u3)));}
  }
  out.push(ctrl[ctrl.length-1]);return out;
}
const pathD=pts=>'M'+pts.map(p=>fmt(p[0])+' '+fmt(p[1])).join(' L');
function ptAt(pts,p){const f=clamp(p)*(pts.length-1),i=Math.min(pts.length-2,Math.floor(f)),u=f-i;return [lerp(pts[i][0],pts[i+1][0],u),lerp(pts[i][1],pts[i+1][1],u)];}
function drawPath(pts,p,col,w=10,dash){ // jalur tergambar bertahap (pathLength=1)
  if(p<=0) return '';
  return `<path d="${pathD(pts)}" pathLength="1" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${dash||'1'}" stroke-dashoffset="${dash?0:fmt(1-clamp(p))}"${dash&&p<1?` opacity="1"`:''}/>`;
}
function dashPath(pts,p,col,w=10,gap='20 22'){ // garis putus-putus bertahap
  if(p<=0) return '';
  const k=Math.max(2,Math.floor((pts.length-1)*clamp(p)));
  return `<path d="${pathD(pts.slice(0,k+1))}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${gap}"/>`;
}
function enterScale(t,t0,x,y,content,d=.6){const k=back(P(t,t0,d));if(k<=0.001)return '';return `<g transform="translate(${x} ${y}) scale(${fmt(k)}) translate(${-x} ${-y})">${content}</g>`;}
function ringA(t,t0,x,y,rx,ry,col=C.yel,w=10){const p=P(t,t0,.5);if(p<=0)return '';const L=2*Math.PI*Math.sqrt((rx*rx+ry*ry)/2);return `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="none" stroke="${col}" stroke-width="${w}" stroke-dasharray="${fmt(L)}" stroke-dashoffset="${fmt(L*(1-eo(p)))}" stroke-linecap="round" transform="rotate(-90 ${x} ${y})"/>`;}
function chip2(t,t0,t1,x,y,str,o={}){return pop(t,t0,t1,x,y,pill(0,0,str,Object.assign({size:36,bg:'#fff',fill:C.navy,padx:26,border:C.ink},o)),{rise:24});}
function arrowTo(t,t0,x0,y0,x1,y1,col='#fff',w=9,bend=50){return pointerArrow(t,t0,x0,y0,x1,y1,col,w,bend);}
function pointerArrow(t,t0,x0,y0,x1,y1,col,w,bend){
  const p=eo(P(t,t0,.45)); if(p<=0) return '';
  const mx=(x0+x1)/2+bend, my=(y0+y1)/2-bend;
  const d=`M${x0} ${y0} Q${mx} ${my} ${x1} ${y1}`;
  const L=Math.hypot(x1-x0,y1-y0)*1.3;
  const ang=Math.atan2(y1-my,x1-mx)*180/Math.PI;
  let s=`<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${fmt(L)}" stroke-dashoffset="${fmt(L*(1-p))}" filter="url(#tsh)"/>`;
  if(p>.85) s+=G(tr(x1,y1,1,ang),clamp((p-.85)*7),`<path d="M-26 -16 L0 0 L-26 16" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`);
  return s;
}
