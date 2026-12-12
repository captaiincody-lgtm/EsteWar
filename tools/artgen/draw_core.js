// ================= DRAW CORE =================
const INK='#1b1320';
function rr(c,x,y,w,h,r){r=Math.max(0,Math.min(r,Math.abs(w)/2,Math.abs(h)/2));c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
function circ(c,x,y,r,f){c.beginPath();c.arc(x,y,Math.max(0,r),0,Math.PI*2);if(f){c.fillStyle=f;c.fill();}}
function ell(c,x,y,rx,ry,f,rot){c.beginPath();c.ellipse(x,y,Math.max(0,rx),Math.max(0,ry),rot||0,0,Math.PI*2);if(f){c.fillStyle=f;c.fill();}}
function line(c,x1,y1,x2,y2,col,w){c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.stroke();}
function poly(c,pts,f,s,lw){c.beginPath();c.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);c.closePath();if(f){c.fillStyle=f;c.fill();}if(s){c.strokeStyle=s;c.lineWidth=lw||1.2;c.stroke();}}
function shade(hex,amt){let n=parseInt(hex.slice(1),16),r=n>>16,g=n>>8&255,b=n&255;const f=v=>Math.max(0,Math.min(255,Math.round(amt<0?v*(1+amt):v+(255-v)*amt)));return '#'+((1<<24)+(f(r)<<16)+(f(g)<<8)+f(b)).toString(16).slice(1);}
function rgba(hex,a){let n=parseInt(hex.slice(1),16);return `rgba(${n>>16},${n>>8&255},${n&255},${a})`;}
function lg(c,x0,y0,x1,y1,st){const g=c.createLinearGradient(x0,y0,x1,y1);st.forEach(s=>g.addColorStop(s[0],s[1]));return g;}
function rg(c,x0,y0,r0,x1,y1,r1,st){const g=c.createRadialGradient(x0,y0,r0,x1,y1,r1);st.forEach(s=>g.addColorStop(s[0],s[1]));return g;}
function fs(c,fill,stroke,lw){if(fill){c.fillStyle=fill;c.fill();}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw||1.2;c.stroke();}}
const lerp=(a,b,t)=>a+(b-a)*t, clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const ease={io:t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,o:t=>1-(1-t)*(1-t),i:t=>t*t,back:t=>{const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(t-1,3)+c1*Math.pow(t-1,2);}};
function srand(seed){let s=seed>>>0||1;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296;};}

// cached parts: drawn once at high res, blitted at current transform
const PCACHE={};const PRES=4;
function part(c,key,w,h,ox,oy,fn){let p=PCACHE[key];if(!p){const cv=document.createElement('canvas');cv.width=Math.ceil(w*PRES);cv.height=Math.ceil(h*PRES);const k=cv.getContext('2d');k.scale(PRES,PRES);k.translate(ox,oy);k.lineJoin='round';k.lineCap='round';fn(k);p=PCACHE[key]={cv,w,h,ox,oy};}c.drawImage(p.cv,-p.ox,-p.oy,p.w,p.h);}
function glow(c,x,y,r,col,a){c.save();c.translate(x,y);c.scale(r/10,r/10);if(a!=null)c.globalAlpha*=a;part(c,'glow'+col,40,40,20,20,k=>{k.fillStyle=rg(k,0,0,0,0,0,20,[[0,rgba(col,0.95)],[0.25,rgba(col,0.55)],[1,rgba(col,0)]]);k.fillRect(-20,-20,40,40);});c.restore();}
function metal(c,x,y,w,h,r,col,lw){rr(c,x,y,w,h,r);c.fillStyle=lg(c,x,y,x,y+h,[[0,shade(col,0.38)],[0.4,col],[1,shade(col,-0.38)]]);c.fill();c.strokeStyle=INK;c.lineWidth=lw==null?1.2:lw;if(lw!==0)c.stroke();}
function metalH(c,x,y,w,h,r,col){rr(c,x,y,w,h,r);c.fillStyle=lg(c,x,y,x+w,y,[[0,shade(col,-0.3)],[0.3,shade(col,0.3)],[0.55,col],[1,shade(col,-0.45)]]);c.fill();c.strokeStyle=INK;c.lineWidth=1.2;c.stroke();}
function rivet(c,x,y,r){r=r||0.9;circ(c,x,y,r,'#2a2a30');circ(c,x-r*0.3,y-r*0.3,r*0.45,'rgba(255,255,255,0.7)');}
// two-segment limb with union outline
function limb(c,ax,ay,bx,by,cx,cy,w1,w2,col1,col2){
  c.lineCap='round';
  line(c,ax,ay,bx,by,INK,w1+2.4);line(c,bx,by,cx,cy,INK,w2+2.4);
  line(c,ax,ay,bx,by,col1,w1);line(c,bx,by,cx,cy,col2,w2);
  line(c,ax-0.5,ay-0.7,bx-0.5,by-0.7,'rgba(255,255,255,0.18)',w1*0.35);
  line(c,bx-0.5,by-0.7,cx-0.5,cy-0.7,'rgba(255,255,255,0.15)',w2*0.35);
}
function ik(sx,sy,hx,hy,l1,l2,bend){let dx=hx-sx,dy=hy-sy,d=Math.hypot(dx,dy);d=clamp(d,0.5,l1+l2-0.05);const a=Math.atan2(dy,dx);const A=Math.acos(clamp((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1));const e=a+bend*A;return [sx+Math.cos(e)*l1,sy+Math.sin(e)*l1,sx+Math.cos(a)*d,sy+Math.sin(a)*d];}
const pol=(a,r)=>[Math.cos(a)*r,Math.sin(a)*r];

const ESTECOIN_SVG = `<svg class="ec" viewBox="0 0 32 32" aria-hidden="true"><defs><radialGradient id="ecg" cx="38%" cy="32%" r="72%"><stop offset="0" stop-color="#fff6b8"/><stop offset=".45" stop-color="#ffc93a"/><stop offset="1" stop-color="#c47a12"/></radialGradient></defs><circle cx="16" cy="16" r="15.2" fill="#7c4706"/><circle cx="16" cy="16" r="13.8" fill="url(#ecg)"/><circle cx="16" cy="16" r="11" fill="none" stroke="#a8650e" stroke-width="1.1" stroke-dasharray="1.5 1.4"/><path d="M11.6 9.4h9v2.7h-5.9v2.5h5.1v2.7h-5.1v2.5h5.9v2.7h-9z" fill="#7a4306"/><path d="M13.6 7.2v17.6" stroke="#7a4306" stroke-width="1.7" stroke-linecap="round"/><path d="M8 10.5a9.5 9.5 0 0 1 6-4.4" stroke="#fff" stroke-opacity=".7" stroke-width="1.4" fill="none" stroke-linecap="round"/></svg>`;
function drawCoin(c,x,y,r){
  c.save();c.translate(x,y);c.scale(r/16,r/16);
  part(c,'coin',34,34,17,17,k=>{
    circ(k,0,0,15.2,'#7c4706');circ(k,0,0,13.8,rg(k,-5,-6,1,0,0,14,[[0,'#fff6b8'],[0.45,'#ffc93a'],[1,'#c47a12']]));
    k.setLineDash([1.5,1.4]);k.strokeStyle='#a8650e';k.lineWidth=1.1;k.beginPath();k.arc(0,0,11,0,Math.PI*2);k.stroke();k.setLineDash([]);
    k.fillStyle='#7a4306';k.fillRect(-4.4,-6.6,9,2.7);k.fillRect(-4.4,-1.4,8,2.7);k.fillRect(-4.4,3.9,9,2.7);k.fillRect(-4.4,-6.6,3,13);
    line(k,-2.4,-8.8,-2.4,8.8,'#7a4306',1.7);
  });
  c.restore();
}
