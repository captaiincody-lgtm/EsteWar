// ================= ROBOTS (drawn facing +x; caller flips) =================
const PUNCH=[[0,{e:0,l:0}],[0.28,{e:-0.45,l:-0.1},ease.o],[0.44,{e:1,l:0.16},ease.i],[0.62,{e:0.85,l:0.1}],[1,{e:0,l:0},ease.io]];
function bip(c,a,o){
  const walk=a.walk;let maxE=0;const L=[];
  for(let i=0;i<2;i++){const pp=o.ph+i*Math.PI;const th=walk?Math.sin(pp)*(o.amp||0.45):(i?-0.1:0.1);const kn=(walk?Math.max(0,Math.cos(pp))*0.85+0.14:0.14)*(o.rev?-1:1);
    maxE=Math.max(maxE,o.l1*Math.cos(th)+o.l2*Math.cos(th-kn)+(o.fh||3));L.push({th,kn});}
  const hy=-maxE;
  for(const i of [1,0]){const {th,kn}=L[i];const H=[(i?-1:1)*o.sp,hy];const K=[H[0]+Math.sin(th)*o.l1,H[1]+Math.cos(th)*o.l1];const A=[K[0]+Math.sin(th-kn)*o.l2,K[1]+Math.cos(th-kn)*o.l2];
    const col=i?shade(o.col,-0.28):o.col;
    limb(c,H[0],H[1],K[0],K[1],A[0],A[1],o.w,o.w*0.82,col,shade(col,-0.12));
    if(o.piston){line(c,H[0]+o.w*0.4,H[1]+2,A[0]+o.w*0.3,A[1]-4,INK,2.4);line(c,H[0]+o.w*0.4,H[1]+2,A[0]+o.w*0.3,A[1]-4,'#c8ced6',1.2);}
    circ(c,K[0],K[1],o.w*0.58,shade(col,0.12));c.strokeStyle=INK;c.lineWidth=0.9;c.stroke();circ(c,K[0]-0.4,K[1]-0.4,o.w*0.2,'rgba(255,255,255,0.4)');
    c.save();c.translate(A[0],A[1]);c.rotate(walk?(th-kn)*0.3:0);const fw=o.fw||o.w*2;rr(c,-fw*0.38,-1.2,fw,(o.fh||3)+1.2,1.2);fs(c,lg(c,0,-1,0,o.fh||3,[[0,shade(o.fcol||o.col,0.1)],[1,shade(o.fcol||o.col,-0.4)]]),INK,1);c.restore();}
  return hy;
}
function rArm(c,sx,sy,hx,hy,w,col,bend){const [ex,ey,ax,ay]=ik(sx,sy,hx,hy,Math.hypot(hx-sx,hy-sy)*0.55+2,Math.hypot(hx-sx,hy-sy)*0.55+2,bend||1);limb(c,sx,sy,ex,ey,ax,ay,w,w*0.85,col,shade(col,-0.1));circ(c,ex,ey,w*0.5,shade(col,0.1));c.strokeStyle=INK;c.lineWidth=0.8;c.stroke();return [ax,ay];}
function eyeLive(c,x,y,r,col,t){glow(c,x,y,r*3.2,col,0.75+Math.sin(t*6)*0.2);circ(c,x,y,r,col);circ(c,x-r*0.3,y-r*0.3,r*0.38,'#fff');}
function tread(c,x,y,w,h,t,col){rr(c,x,y,w,h,h/2);fs(c,lg(c,0,y,0,y+h,[[0,'#3a3e44'],[1,'#141618']]),INK,1.2);c.save();rr(c,x,y,w,h,h/2);c.clip();const off=(t*30)%5;c.fillStyle='#55595f';for(let px=x-5+off;px<x+w;px+=5){c.fillRect(px,y,2,2);c.fillRect(px,y+h-2,2,2);}c.restore();
  const n=Math.max(2,Math.floor(w/(h*0.9)));for(let i=0;i<n;i++){const cx=x+h/2+i*(w-h)/(n-1);circ(c,cx,y+h/2,h*0.34,lg(c,0,y,0,y+h,[[0,'#7a7e86'],[1,'#3a3e44']]));c.strokeStyle=INK;c.lineWidth=0.7;c.stroke();c.save();c.translate(cx,y+h/2);c.rotate(t*6);line(c,-h*0.25,0,h*0.25,0,'#2a2c30',0.8);line(c,0,-h*0.25,0,h*0.25,'#2a2c30',0.8);c.restore();}}

const ROBO_ART={
  tincan(c,a){
    const t=a.t,ph=t*8,p=a.atk;const hy=bip(c,a,{ph,l1:8,l2:8,w:2.8,col:'#6a5a48',sp:4.5,fh:2.6,fw:7});
    c.save();c.translate(0,hy+2);c.rotate((a.walk?Math.sin(ph)*0.09:Math.sin(t*2)*0.02)-(a.hit||0)*0.3);
    const pu=p?kf(p,PUNCH):{e:0,l:0};
    rArm(c,-8,-15,-12,-5+Math.sin(ph)*2,2.4,'#5a4a3a');
    part(c,'tin_body',30,40,15,34,k=>{
      rr(k,-11.5,-29,23,29,3);fs(k,lg(k,-11,0,11,0,[[0,'#6e4a2c'],[0.3,'#c99a66'],[0.55,'#a8784a'],[1,'#5a3a20']]),INK,1.3);
      const r=srand(3);for(let i=0;i<7;i++){ell(k,-9+r()*18,-26+r()*24,1.5+r()*2.4,1+r()*1.6,rgba('#8a3a14',0.45+r()*0.3),r()*3);}
      for(const y of [-24,-9]){rr(k,-11.5,y,23,2.6,1);fs(k,lg(k,0,y,0,y+2.6,[[0,'#d8aa78'],[1,'#6a4424']]),INK,0.6);}
      rr(k,-7,-20,9,8,0.8);fs(k,'rgba(230,220,190,0.55)');k.fillStyle='rgba(180,60,40,0.5)';k.fillRect(-6,-18,7,1.4);k.fillRect(-6,-15.5,5,1);
      ell(k,0,-29,11.5,3.2,lg(k,0,-32,0,-26,[[0,'#e0b07a'],[1,'#8a5e38']]));k.strokeStyle=INK;k.lineWidth=1.1;k.stroke();ell(k,0,-29.4,8.5,2,'rgba(90,60,30,0.5)');
      circ(k,5.5,-17,5.2,lg(k,0,-22,0,-12,[[0,'#5a4a3a'],[1,'#2a2018']]));k.strokeStyle=INK;k.lineWidth=1;k.stroke();circ(k,5.5,-17,3.8,'#1a1410');
      for(const [x,y] of [[-9,-27],[9,-27],[-9,-3],[9,-3]])rivet(k,x,y,0.8);
      k.beginPath();k.arc(-4,-6,2.4,0.2,2.6);k.strokeStyle='rgba(40,25,15,0.6)';k.lineWidth=0.7;k.stroke();
    });
    eyeLive(c,5.8,-17,2.4,(Math.sin(t*13)>-0.85)?'#ffd84a':'#7a6420',t);
    const ant=Math.sin(t*7)*2.5+(a.walk?Math.sin(ph*2)*2:0);c.beginPath();c.moveTo(-3,-31);c.quadraticCurveTo(-3+ant*0.4,-36,-3+ant,-40);c.strokeStyle=INK;c.lineWidth=1.8;c.stroke();c.strokeStyle='#8a7a6a';c.lineWidth=0.9;c.stroke();circ(c,-3+ant,-41,1.8,(t*2%1)<0.5?'#ff4040':'#7a1a1a');
    const [hx,hy2]=rArm(c,8,-15,12+pu.e*9,-10-pu.e*2,2.6,'#6a5a48');poly(c,[hx,hy2-2.5,hx+5,hy2-1,hx+5,hy2+1,hx,hy2+2.5],'#8a7a6a',INK,0.8);
    c.restore();
  },
  scuttler(c,a){
    const t=a.t,ph=t*16,p=a.atk;const bob=a.walk?Math.abs(Math.sin(ph))*1:0;
    const legs=(side)=>{for(let i=0;i<3;i++){const g=ph+i*2.1+(side?Math.PI:0);const bx=-7+i*7,by=-9-bob;const lift=a.walk?Math.max(0,Math.sin(g))*3:0;const fx=bx+(side?-3:3)+Math.cos(g)*(a.walk?3:0),fy=0-lift;const kx=(bx+fx)/2+(side?-2:2),ky=by-6;
      const col=side?'#4a3a2a':'#6a5038';line(c,bx,by,kx,ky,INK,3.4);line(c,kx,ky,fx,fy,INK,3);line(c,bx,by,kx,ky,col,2);line(c,kx,ky,fx,fy,col,1.6);}};
    legs(1);
    c.save();c.translate(0,-bob);
    part(c,'scut_body',34,20,17,17,k=>{k.beginPath();k.ellipse(0,-9,13,7.5,0,Math.PI,0);k.quadraticCurveTo(13,-5,0,-4);k.quadraticCurveTo(-13,-5,-13,-9);fs(k,lg(k,0,-17,0,-4,[[0,'#d8955a'],[0.5,'#a86a3a'],[1,'#5a3418']]),INK,1.2);
      k.beginPath();k.ellipse(0,-11,9,4.6,0,Math.PI,0);k.strokeStyle='rgba(60,30,10,0.55)';k.lineWidth=0.8;k.stroke();for(const x of [-7,0,7])rivet(k,x,-12.5,0.7);ell(k,-4,-14,3,1.2,'rgba(255,230,190,0.5)');});
    const cl=p?Math.sin(p*Math.PI):0;c.save();c.translate(12,-8);c.rotate(-0.2-cl*0.4);rr(c,0,-1.4,6,2.8,1);fs(c,'#7a5a3a',INK,0.8);c.translate(6,0);poly(c,[0,-1.5,5,-3-cl*2,3.5,0],'#8a6a48',INK,0.6);poly(c,[0,1.5,5,3+cl*2,3.5,0],'#6a4a30',INK,0.6);c.restore();
    line(c,8,-13,11,-17,INK,1.6);eyeLive(c,11.5,-18,1.8,'#ff4a3a',t);
    c.restore();legs(0);
  },
  zapper(c,a){
    const t=a.t,p=a.atk;const rot=a.walk?t*9:0;
    c.save();c.translate(0,-6.5);c.rotate(rot);circ(c,0,0,6.5,lg(c,0,-6,0,6,[[0,'#3a3e44'],[1,'#141618']]));c.strokeStyle=INK;c.lineWidth=1.1;c.stroke();circ(c,0,0,3.6,'#6a7078');for(let i=0;i<5;i++){const an=i*1.2566;line(c,0,0,Math.cos(an)*3.4,Math.sin(an)*3.4,'#2a2c30',0.8);}c.restore();
    const lean=a.walk?0.08:0;const bob=a.walk?Math.sin(t*14)*0.8:Math.sin(t*2)*0.5;
    c.save();c.translate(0,-11+bob);c.rotate(lean-(a.hit||0)*0.3);
    part(c,'zap_body',30,36,15,32,k=>{rr(k,-2,-6,4,6,1);fs(k,'#4a5058',INK,0.8);metal(k,-10,-26,20,21,4,'#8794a2');rr(k,-6,-22,15,7,2.4);fs(k,lg(k,0,-22,0,-15,[[0,'#1d3a4a'],[1,'#0a1820']]),INK,0.9);
      k.fillStyle='rgba(255,255,255,0.25)';k.fillRect(-5,-21.5,5,1.6);rr(k,-8,-12,9,5,1);fs(k,'#5a6672',INK,0.6);for(let i=0;i<3;i++)line(k,-7+i*3,-11,-7+i*3,-8,'#3a4048',0.6);rivet(k,-8,-24);rivet(k,8,-24);rivet(k,8,-8);});
    eyeLive(c,5,-18.5,2.2,'#5ef0ff',t);
    line(c,-4,-26,-5,-37,INK,2);line(c,-4,-26,-5,-37,'#888',1);for(let i=0;i<3;i++)line(c,-6.5,-29-i*2.6,-3,-29.5-i*2.6,'#c87a2a',1);
    const charge=p?Math.max(0,1-p*2):0.25+Math.sin(t*9)*0.15;glow(c,-5,-39,8+charge*8,'#5ef0ff',0.6+charge*0.4);circ(c,-5,-39,2.6,'#dff');
    if(charge>0.3||Math.random()<0.08){c.beginPath();c.moveTo(-5,-39);for(let i=0;i<4;i++)c.lineTo(-5+(Math.random()-0.5)*9,-39+(Math.random()-0.5)*9);c.strokeStyle='#bff';c.lineWidth=0.7;c.stroke();}
    rr(c,8,-12,10,4.2,1.6);fs(c,lg(c,0,-12,0,-8,[[0,'#9aa6b3'],[1,'#4a525c']]),INK,0.9);glow(c,19,-10,6+(p&&p<0.2?10:0),'#5ef0ff',0.8);
    c.restore();
  },
  brute(c,a){
    const t=a.t,ph=t*6.5,p=a.atk;const hy=bip(c,a,{ph,l1:11,l2:10,w:7.6,col:'#4a525c',sp:7,fh:4,fw:15,piston:true,amp:0.4});
    const pu=p?kf(p,PUNCH):{e:0,l:0};
    c.save();c.translate(0,hy+3);c.rotate(pu.l+(a.walk?0.06:0)-(a.hit||0)*0.2);
    rArm(c,-13,-30,-16-(a.walk?Math.sin(ph)*4:0),-12,6.4,'#3e454e');circ(c,-16-(a.walk?Math.sin(ph)*4:0),-11,6.4,lg(c,0,-17,0,-5,[[0,'#6a7380'],[1,'#2e343c']]));c.strokeStyle=INK;c.lineWidth=1;c.stroke();
    part(c,'brute_body',46,52,23,44,k=>{
      k.beginPath();k.moveTo(-17,-2);k.quadraticCurveTo(-21,-20,-16,-38);k.quadraticCurveTo(0,-44,16,-38);k.quadraticCurveTo(21,-20,17,-2);k.quadraticCurveTo(0,2,-17,-2);k.closePath();fs(k,lg(k,-18,-40,18,0,[[0,'#9aa4b0'],[0.45,'#5e6874'],[1,'#2e343c']]),INK,1.4);
      k.beginPath();k.moveTo(-12,-34);k.quadraticCurveTo(0,-38,12,-34);k.lineTo(10,-20);k.quadraticCurveTo(0,-17,-10,-20);k.closePath();fs(k,lg(k,0,-37,0,-18,[[0,'#b8c2cc'],[1,'#6a7380']]),INK,1);
      k.fillStyle='#f5d020';for(let i=0;i<5;i++){poly(k,[-12+i*5,-10,-9+i*5,-10,-11+i*5,-6,-14+i*5,-6],i%2?'#1a1a1a':'#f5d020');}
      for(const [x,y] of [[-14,-30],[14,-30],[-15,-14],[15,-14],[-6,-24],[6,-24]])rivet(k,x,y,1);
      rr(k,-8,-46,18,11,4);fs(k,lg(k,0,-46,0,-35,[[0,'#6a7380'],[1,'#2e343c']]),INK,1.1);rr(k,-2,-43,11,4,1.8);fs(k,'#200808',INK,0.6);
      rr(k,-19,-36,6,6,1.5);fs(k,'#3a4048',INK,0.7);});
    eyeLive(c,4,-41,1.6,'#ff3b30',t);eyeLive(c,7.5,-41,1.6,'#ff3b30',t);
    if(((t*0.7)%1)<0.4){const q=((t*0.7)%1)/0.4;c.save();c.globalAlpha*=0.5*(1-q);circ(c,-16-q*4,-40-q*14,3+q*5,'#ddd');c.restore();}
    const fx=17+pu.e*12,fy=-20-pu.e*2;rArm(c,13,-30,fx,fy,6.8,'#4a525c');
    c.save();c.translate(fx,fy);rr(c,-5,-7,12,13,4);fs(c,lg(c,0,-7,0,6,[[0,'#7a8490'],[1,'#2e343c']]),INK,1.2);for(let i=0;i<3;i++)line(c,6,-4+i*3.4,7.4,-4+i*3.4,INK,1.4);c.restore();
    c.restore();
  },
  drone(c,a){
    const t=a.t,p=a.atk;const tilt=a.walk?0.16:Math.sin(t*1.5)*0.05;
    c.save();c.rotate(tilt-(a.hit||0)*0.3);
    for(const px of [-15,15]){line(c,0,-12,px,-15,INK,3);line(c,0,-12,px,-15,'#5a6270',1.6);rr(c,px-2,-19,4,4,1);fs(c,'#2a2e36',INK,0.7);
      ell(c,px,-19,10,2.2,'rgba(220,230,240,0.25)');const b=t*55+px;line(c,px+Math.cos(b)*10,-19+Math.sin(b)*0.6,px-Math.cos(b)*10,-19-Math.sin(b)*0.6,'rgba(30,30,40,0.7)',1.2);}
    part(c,'drone_body',34,22,17,18,k=>{k.beginPath();k.ellipse(0,-10,13,6.5,0,0,Math.PI*2);fs(k,lg(k,0,-16,0,-4,[[0,'#a4aebb'],[0.5,'#6a7480'],[1,'#30363e']]),INK,1.2);
      k.beginPath();k.ellipse(3,-12,7,3,0,Math.PI,0);fs(k,'rgba(20,30,40,0.85)');k.fillStyle='rgba(255,255,255,0.3)';k.fillRect(0,-14.5,4,1.2);
      k.fillStyle='#ff3b30';k.fillRect(-12,-10.6,3,1.4);rivet(k,-6,-7);rivet(k,8,-7);});
    eyeLive(c,6,-12.5,1.8,'#ff3b30',t);
    c.save();c.translate(2,-5);c.rotate(0.35);rr(c,-2,-2,4,4,1.2);fs(c,'#2a2e36',INK,0.8);rr(c,1,-1,11-(p&&p<0.2?3:0),2,0.8);fs(c,'#1a1c20',INK,0.6);if(p&&p<0.12)glow(c,13,0,8,'#ffb02e');c.restore();
    glow(c,0,-3,6,'#7fd7ff',0.35);
    c.restore();
  },
  boomer(c,a){
    const t=a.t;c.save();c.translate(0,-13);c.rotate(a.walk?-t*7:0);
    part(c,'boom_body',30,30,15,15,k=>{circ(k,0,0,13,rg(k,-4,-5,1,0,0,13,[[0,'#5a5a66'],[0.6,'#2a2a30'],[1,'#121216']]));k.strokeStyle=INK;k.lineWidth=1.3;k.stroke();
      k.save();k.beginPath();k.arc(0,0,13,0,Math.PI*2);k.clip();for(let i=-3;i<=3;i++){k.save();k.rotate(0.7);k.fillStyle=i%2?'#f5d020':'#1a1a1a';k.fillRect(-14,i*3.4-1.7,28,3.4);k.restore();}k.restore();
      circ(k,0,0,8.5,rg(k,-3,-3,1,0,0,9,[[0,'#6a6a76'],[1,'#202026']]));k.strokeStyle=INK;k.lineWidth=1;k.stroke();for(let i=0;i<6;i++){const an=i*1.047;rivet(k,Math.cos(an)*10.6,Math.sin(an)*10.6,0.7);}
      ell(k,-4,-5,3.4,1.8,'rgba(255,255,255,0.35)',-0.6);});
    c.restore();
    const bl=Math.sin(t*(a.walk?14:6))>0;if(bl)glow(c,0,-13,12,'#ff2a2a');circ(c,0,-13,3,bl?'#ff4040':'#5a1010');circ(c,-0.8,-13.8,0.9,'#fff');
    line(c,0,-26,-3,-32,'#887',1.6);if(Math.sin(t*25)>0){glow(c,-3,-33,6,'#ffb02e');circ(c,-3,-33,1.4,'#fff');}
  },
  goldguard(c,a){
    const t=a.t,ph=t*8.5,p=a.atk;const hy=bip(c,a,{ph,l1:10,l2:10,w:5,col:'#9a7a2a',sp:4.5,fh:3,fw:10});
    const o=p?kf(p,SWING_F):SWING_R;
    c.save();c.translate(0,hy+2);c.rotate(o.l*0.7+(a.walk?0.06:0)-(a.hit||0)*0.25);
    rArm(c,-8,-28,-9-(a.walk?Math.sin(ph)*4:0),-12,4.4,'#8a6a1a');
    part(c,'gg_body',32,48,16,40,k=>{
      k.beginPath();k.moveTo(-9,0);k.quadraticCurveTo(-12,-15,-10,-30);k.lineTo(10,-30);k.quadraticCurveTo(12,-15,9,0);k.closePath();fs(k,lg(k,-10,-30,10,0,[[0,'#fff0b0'],[0.35,'#e8bc4a'],[0.75,'#a8781a'],[1,'#6a4808']]),INK,1.3);
      line(k,0.5,-28,0.5,-12,'rgba(255,255,255,0.7)',0.9);k.fillStyle='#6a4808';k.font='bold 9px Georgia,serif';k.textAlign='center';k.fillText('$',1,-14);
      rr(k,-9,-6,18,3,1);fs(k,'#3a2a08',INK,0.7);rr(k,-1,-6.4,3.4,3.8,0.6);fs(k,'#fff0b0');
      rr(k,-8,-42,17,14,5.5);fs(k,lg(k,0,-42,0,-28,[[0,'#fff0b0'],[0.5,'#d8a838'],[1,'#7a5410']]),INK,1.2);rr(k,-1,-37,11,4.4,1.8);fs(k,'#101010',INK,0.6);
      poly(k,[-3,-42,0,-48,3,-42],'#c41e3a',INK,0.7);
      ell(k,-9,-29,5,3.6,lg(k,0,-33,0,-25,[[0,'#fff0b0'],[1,'#8a6010']]));k.strokeStyle=INK;k.lineWidth=0.9;k.stroke();});
    eyeLive(c,6,-34.8,1.4,'#ff3b30',t);
    const hA=o.h+(a.walk?Math.sin(ph)*0.15:0);const hx=9+Math.cos(hA)*13,hy2=-27+Math.sin(hA)*13;rArm(c,8,-27,hx,hy2,4.6,'#a8801e');
    c.save();c.translate(hx,hy2);c.rotate(o.w);rr(c,-2,-1.6,22,3.2,1.4);fs(c,lg(c,0,-2,0,2,[[0,'#555'],[1,'#111']]),INK,0.8);if(p>0.35&&p<0.6){glow(c,20,0,9,'#7fd7ff');}circ(c,20,0,2,'#7fd7ff');c.restore();
    circ(c,hx,hy2,2.8,'#c89a2a');c.strokeStyle=INK;c.lineWidth=0.8;c.stroke();
    c.restore();
  },
  bulwark(c,a){
    const t=a.t,ph=t*6.8,p=a.atk;const hy=bip(c,a,{ph,l1:10,l2:10,w:6,col:'#3a4048',sp:5,fh:3.4,fw:12});
    const bash=p?Math.sin(clamp((p-0.2)/0.4,0,1)*Math.PI):0;
    c.save();c.translate(0,hy+2);c.rotate((a.walk?0.04:0)-(a.hit||0)*0.15);
    part(c,'bul_body',36,52,18,44,k=>{metal(k,-11,-32,21,32,6,'#55606c');k.fillStyle='rgba(255,255,255,0.15)';k.fillRect(-9,-30,6,20);rivet(k,-8,-28);rivet(k,7,-28);rivet(k,-8,-6);
      rr(k,-7,-46,15,14,5);fs(k,lg(k,0,-46,0,-32,[[0,'#6a7684'],[1,'#2a3038']]),INK,1.1);rr(k,-2,-41,10,3.6,1.6);fs(k,'#160c04',INK,0.6);});
    eyeLive(c,5,-39.2,1.6,'#ffb02e',t);
    rArm(c,6,-26,12+bash*8,-20,5,'#3a4048');
    c.save();c.translate(13+bash*9,-50);part(c,'riot_big',16,56,3,2,k=>{rr(k,-1,-1,13,54,4);fs(k,lg(k,-1,0,12,0,[[0,'#3a5068'],[0.5,'#2c3e52'],[1,'#1a2634']]),INK,1.4);
      k.fillStyle='rgba(170,210,250,0.3)';k.fillRect(2,3,5,16);k.fillStyle='#f5d020';for(let i=0;i<5;i++)k.fillRect(-1,24+i*5.4,13,2.4);rivet(k,10,4);rivet(k,10,48);});c.restore();
    c.restore();
  },
  patchbot(c,a){
    const t=a.t,bob=Math.sin(t*3)*2;
    glow(c,0,-4,10,'#7fd7ff',0.7+Math.sin(t*20)*0.2);ell(c,0,-4,6,2,'#bff');
    c.save();c.translate(0,bob-(a.hit||0)*2);c.rotate(a.walk?0.07:0);
    part(c,'patch_body',32,50,16,44,k=>{rr(k,-4,-9,8,5,2);fs(k,'#4a5058',INK,0.8);
      rr(k,-12,-34,24,26,9);fs(k,lg(k,-12,-34,12,-8,[[0,'#ffffff'],[0.6,'#e6ebf0'],[1,'#a9b2bc']]),INK,1.3);
      k.fillStyle='#e23b3b';k.fillRect(-3,-28,6,15);k.fillRect(-8,-23,16,5.6);k.strokeStyle=INK;k.lineWidth=0.6;k.strokeRect(-3,-28,6,15);
      k.beginPath();k.arc(1,-38,7,Math.PI,0);k.closePath();fs(k,lg(k,0,-45,0,-34,[[0,'#ffffff'],[1,'#b8c2cc']]),INK,1.1);ell(k,1,-34,8,2,'#8a96a3');});
    eyeLive(c,4,-39,1.8,'#39d98a',t);
    const wa=Math.sin(t*4)*0.5-(a.atk?Math.sin(a.atk*Math.PI)*1.2:0);rArm(c,11,-22,11+Math.cos(wa-0.4)*11,-22+Math.sin(wa-0.4)*11,3,'#8a96a3');
    c.save();c.translate(11+Math.cos(wa-0.4)*11,-22+Math.sin(wa-0.4)*11);c.rotate(wa-0.4);poly(c,[0,-1.2,7,-1.2,9,-3.4,11,-1.5,11,1.5,9,3.4,7,1.2,0,1.2],'#aeb8c2',INK,0.8);c.restore();
    c.restore();
  },
  longshot(c,a){
    const t=a.t,ph=t*7,p=a.atk;const hy=bip(c,a,{ph,l1:12,l2:12,w:3,col:'#3e444c',sp:2.5,fh:2.4,fw:8,rev:true,amp:0.35});
    const rec=p&&p<0.25?1-p/0.25:0;
    c.save();c.translate(0,hy+2);c.rotate(-rec*0.08-(a.hit||0)*0.2);
    part(c,'long_body',30,34,15,30,k=>{metal(k,-7,-24,14,22,4,'#4f5864');rr(k,-6,-32,12,10,3);fs(k,lg(k,0,-32,0,-22,[[0,'#5a6470'],[1,'#22272e']]),INK,1);rr(k,-1,-29,9,3,1);fs(k,'#200810');});
    eyeLive(c,6,-27.5,1.7,'#ff2a4a',t);
    c.save();c.translate(-2-rec*5,-15);part(c,'long_gun',58,12,6,6,k=>{rr(k,-4,-2.4,30,4.8,1.6);fs(k,darkG(k,-2.4,2.4,'#30343a'),INK,1);rr(k,25,-1.2,26,2.4,0.8);fs(k,'#1a1c20',INK,0.7);rr(k,48,-2.2,4,4.4,0.8);fs(k,'#2a2d33',INK,0.7);rr(k,6,-6,13,3.6,1.6);fs(k,'#16181c',INK,0.7);ell(k,19,-4.2,0.9,1.6,'#ff3355');});c.restore();
    c.save();c.setLineDash([3,3]);c.lineDashOffset=-t*20;line(c,17,-19.2,90,-19.2,'rgba(255,40,70,0.45)',0.7);c.restore();
    if(p&&p<0.1)glow(c,52,-15,14,'#ff2a4a');
    c.restore();
  },
  nanoswarm(c,a){
    const t=a.t,ph=t*20;for(let i=0;i<2;i++){const o=Math.sin(ph+i*3)*2.4;line(c,-3+i*6,-5,-5+i*6+o,0,INK,1.8);line(c,-3+i*6,-5,-5+i*6+o,0,'#6a7458',1);}
    c.save();c.translate(0,-8+Math.sin(ph)*0.6);part(c,'nano_body',18,18,9,9,k=>{circ(k,0,0,6.5,rg(k,-2,-2,0.5,0,0,7,[[0,'#b4c49a'],[1,'#4a5638']]));k.strokeStyle=INK;k.lineWidth=1;k.stroke();line(k,-6,0,6,0,'rgba(0,0,0,0.3)',0.6);});eyeLive(c,2.5,-1,1.4,'#b6ff5a',t);c.restore();
  },
  arachno(c,a){
    const t=a.t,ph=t*8,p=a.atk;const rec=p&&p<0.25?1-p/0.25:0;
    const legs=(side)=>{for(let i=0;i<4;i++){const g=ph+i*1.6+(side?Math.PI:0);const bx=-14+i*9.5,by=-18;const lift=a.walk?Math.max(0,Math.sin(g))*5:0;const fx=bx+(i<2?-8:8)+Math.cos(g)*(a.walk?4:0),fy=-lift;const kx=bx+(i<2?-6:6),ky=by-12;
      const col=side?'#353a2c':'#5a604a';line(c,bx,by,kx,ky,INK,5);line(c,kx,ky,fx,fy,INK,4.4);line(c,bx,by,kx,ky,col,3.2);line(c,kx,ky,fx,fy,col,2.6);circ(c,kx,ky,2.2,shade(col,0.2));}};
    legs(1);
    c.save();c.translate(0,Math.sin(ph*2)*0.6);
    part(c,'arach_body',56,36,28,30,k=>{k.beginPath();k.ellipse(0,-20,23,10,0,0,Math.PI*2);fs(k,lg(k,0,-30,0,-10,[[0,'#8a9070'],[0.5,'#5a604a'],[1,'#2a2e20']]),INK,1.4);
      k.beginPath();k.ellipse(0,-23,17,6,0,0,Math.PI*2);fs(k,lg(k,0,-29,0,-17,[[0,'#a4aa88'],[1,'#5a604a']]),INK,0.9);for(let i=-3;i<=3;i++)rivet(k,i*5,-14);
      k.fillStyle='#f5d020';k.fillRect(-21,-21,4,2);k.fillRect(17,-21,4,2);});
    eyeLive(c,18,-19,2.6,'#ff3b30',t);eyeLive(c,14,-14.5,1.7,'#ff3b30',t);
    c.save();c.translate(0,-30);rr(c,-9,-6,18,9,4);fs(c,lg(c,0,-6,0,3,[[0,'#7a8064'],[1,'#3a3e2c']]),INK,1.1);rr(c,6-rec*5,-3.6,22,5,1.6);fs(c,darkG(c,-3,2,'#2a2c22'),INK,0.9);rr(c,26-rec*5,-4.4,4,6.6,1);fs(c,'#1a1c16',INK,0.8);if(p&&p<0.12)glow(c,32,-1,14,'#ffb02e');c.restore();
    c.restore();legs(0);
  },
  blinker(c,a){
    const t=a.t,ph=t*10,p=a.atk;const gl=Math.sin(t*30)>0.9;
    if(a.walk){for(let g=2;g>=1;g--){c.save();c.globalAlpha*=0.16/g;c.translate(-g*9,0);ROBO_ART._blink(c,a,ph,p,t);c.restore();}}
    if(gl){c.translate((Math.random()-0.5)*3,0);}
    ROBO_ART._blink(c,a,ph,p,t);
  },
  _blink(c,a,ph,p,t){
    const hy=bip(c,a,{ph,l1:9,l2:10,w:3.6,col:'#3a2a5a',sp:3.5,fh:2.4,fw:8,amp:0.55});const o=p?kf(p,SWING_F):SWING_R;
    c.save();c.translate(0,hy+2);c.rotate(0.12+o.l-(a.hit||0)*0.25);
    part(c,'blink_body',28,44,14,38,k=>{k.beginPath();k.moveTo(-7,0);k.quadraticCurveTo(-10,-14,-7,-28);k.lineTo(7,-28);k.quadraticCurveTo(10,-14,7,0);k.closePath();fs(k,lg(k,-8,-28,8,0,[[0,'#a98aff'],[0.5,'#6a3fd1'],[1,'#2a1270']]),INK,1.2);
      k.save();k.shadowColor='#e05cff';k.shadowBlur=4;line(k,-3,-24,-4,-4,'#e05cff',0.9);k.restore();
      k.beginPath();k.ellipse(1,-34,7,7.5,0,0,Math.PI*2);fs(k,lg(k,0,-41,0,-27,[[0,'#7a5ae0'],[1,'#2a1270']]),INK,1.1);poly(k,[-1,-36,8,-36,7,-32,0,-33],'#120830');});
    eyeLive(c,5,-34.4,1.5,'#e05cff',t);
    const hA=o.h;const hx=6+Math.cos(hA)*12,hy2=-22+Math.sin(hA)*12;rArm(c,5,-22,hx,hy2,3.4,'#4a2a8a');
    c.save();c.translate(hx,hy2);c.rotate(o.w);poly(c,[0,-2,18,-0.6,22,0,18,0.6,0,2],lg(c,0,-2,0,2,[[0,'#ffffff'],[1,'#b8a0ff']]),INK,0.7);if(p>0.35&&p<0.6)glow(c,14,0,10,'#e05cff');c.restore();
    c.restore();
  },
  titan(c,a){
    const t=a.t,ph=t*4.6,p=a.atk;const hy=bip(c,a,{ph,l1:17,l2:16,w:10,col:'#4a525c',sp:11,fh:5,fw:22,piston:true,amp:0.36});
    const pu=p?kf(p,PUNCH):{e:0,l:0};
    c.save();c.translate(0,hy+4);c.rotate(pu.l*0.6+(a.walk?Math.sin(ph*2)*0.02:0)-(a.hit||0)*0.08);
    rArm(c,-22,-42,-26,-18,8,'#3a4048');rr(c,-33,-22,14,20,4);fs(c,lg(c,0,-22,0,-2,[[0,'#6a7380'],[1,'#2a3038']]),INK,1.2);
    part(c,'titan_body',64,60,32,52,k=>{
      k.beginPath();k.moveTo(-24,-6);k.lineTo(-27,-36);k.quadraticCurveTo(-20,-50,0,-50);k.quadraticCurveTo(20,-50,27,-36);k.lineTo(24,-6);k.quadraticCurveTo(0,0,-24,-6);k.closePath();fs(k,lg(k,-24,-50,24,0,[[0,'#a8b2be'],[0.45,'#626c78'],[1,'#2a3038']]),INK,1.6);
      rr(k,-4,-44,26,18,7);fs(k,lg(k,0,-44,0,-26,[[0,'#2a4a62'],[1,'#0a1824']]),INK,1.1);k.fillStyle='rgba(255,255,255,0.22)';k.beginPath();k.moveTo(0,-42);k.lineTo(8,-42);k.lineTo(2,-29);k.lineTo(-2,-29);k.fill();
      k.fillStyle='#ffb02e';k.fillRect(-24,-16,48,4);k.fillStyle='#1a1a1a';for(let i=0;i<8;i++)k.fillRect(-23+i*6,-16,3,4);
      for(const [x,y] of [[-20,-40],[-20,-24],[20,-22],[-8,-22],[6,-22]])rivet(k,x,y,1.2);
      rr(k,-22,-48,8,10,2);fs(k,'#3a4048',INK,0.8);for(let i=0;i<3;i++)line(k,-20,-46+i*3,-16,-46+i*3,'#1a1c20',0.8);});
    eyeLive(c,12,-35,3.6,'#ff6a2a',t);
    const fx=26+pu.e*14,fy=-30+pu.e*4;rArm(c,20,-42,fx,fy,9,'#4a525c');
    c.save();c.translate(fx,fy);rr(c,-6,-10,18,20,5);fs(c,lg(c,0,-10,0,10,[[0,'#8a94a0'],[1,'#2e343c']]),INK,1.3);for(let i=0;i<4;i++)line(c,12,-7+i*4.6,14,-7+i*4.6,INK,2);c.restore();
    c.restore();
  },
  prism(c,a){
    const t=a.t,ph=t*7.5,p=a.atk;const hy=bip(c,a,{ph,l1:9,l2:10,w:4.4,col:'#3a4450',sp:4,fh:3,fw:9});
    c.save();c.translate(0,hy+2);c.rotate((a.walk?0.05:0)-(a.hit||0)*0.2);
    part(c,'prism_body',30,34,15,30,k=>{metal(k,-10,-26,20,26,6,'#4a5668');rr(k,-6,-20,12,10,2);fs(k,'#2a3240',INK,0.8);for(let i=0;i<3;i++)line(k,-4,-18+i*3,4,-18+i*3,'#5ef',0.6);});
    const sh=(t*0.6)%1;
    c.save();c.translate(0,-38);c.rotate(Math.sin(t*1.2)*0.1);
    part(c,'prism_head',30,34,15,17,k=>{k.save();k.shadowColor='#7ff';k.shadowBlur=10;poly(k,[0,-15,11,-1,0,13,-11,-1],'rgba(150,240,255,0.85)');k.restore();poly(k,[0,-15,11,-1,0,-1],'rgba(255,255,255,0.65)');poly(k,[0,-15,-11,-1,0,-1],'rgba(110,200,255,0.75)');poly(k,[0,13,11,-1,0,-1],'rgba(60,160,230,0.75)');poly(k,[0,-15,11,-1,0,13,-11,-1],null,INK,1.1);});
    c.save();c.beginPath();c.moveTo(0,-15);c.lineTo(11,-1);c.lineTo(0,13);c.lineTo(-11,-1);c.closePath();c.clip();c.fillStyle='rgba(255,255,255,0.55)';c.save();c.rotate(0.6);c.fillRect(-20+sh*40,-20,3,40);c.restore();c.restore();
    if(p&&p<0.3)glow(c,0,0,22,'#7ff6ff',1-p/0.3);c.restore();
    c.restore();
  },
  hive(c,a){
    const t=a.t,p=a.atk;c.save();c.rotate(a.walk?0.06:0);
    for(const px of [-26,26]){line(c,px,-28,px,-22,INK,3);line(c,px,-28,px,-22,'#555',1.5);ell(c,px,-29,14,3,'rgba(220,230,240,0.25)');const b=t*45+px;line(c,px+Math.cos(b)*14,-29,px-Math.cos(b)*14,-29,'rgba(30,30,30,0.75)',1.6);}
    part(c,'hive_body',72,34,36,30,k=>{k.beginPath();k.ellipse(0,-15,33,13,0,0,Math.PI*2);fs(k,lg(k,0,-28,0,-2,[[0,'#9aa070'],[0.5,'#5a5e3a'],[1,'#2a2c18']]),INK,1.5);
      k.beginPath();k.ellipse(0,-19,25,7,0,0,Math.PI*2);fs(k,lg(k,0,-26,0,-12,[[0,'#b4ba88'],[1,'#6a6e46']]),INK,0.9);
      for(let i=-2;i<=2;i++){rr(k,i*9-3,-9,6,6,1);fs(k,i%2?'#1a1a1a':'#f5d020',INK,0.5);}for(let i=-4;i<=4;i++)rivet(k,i*7,-4.5,0.8);});
    const op=a.open||0;rr(c,-12,-4,24,4+op*4,2);fs(c,'#141410',INK,0.9);if(op>0)glow(c,0,0,12,'#ffb02e',op);
    eyeLive(c,27,-16,3,'#ffb02e',t);if(p&&p<0.12)glow(c,34,-12,10,'#5ef0ff');
    c.restore();
  },
  jugg(c,a){
    const t=a.t,p=a.atk;const tt=a.walk?t:0;const pu=p?kf(p,PUNCH):{e:0,l:0};
    tread(c,-30,-15,60,15,tt,'#2b2f35');
    c.save();c.translate(pu.e*6,0);
    part(c,'jugg_body',64,56,32,62,k=>{
      k.beginPath();k.moveTo(-26,-14);k.lineTo(-24,-50);k.quadraticCurveTo(-8,-58,12,-56);k.lineTo(24,-48);k.lineTo(26,-14);k.closePath();fs(k,lg(k,-26,-56,26,-14,[[0,'#a8927a'],[0.45,'#6b5a4a'],[1,'#2e241a']]),INK,1.6);
      for(let i=0;i<3;i++){rr(k,-22,-48+i*11,40,9,2);fs(k,lg(k,0,-48+i*11,0,-39+i*11,[[0,'#8a7560'],[1,'#4a3c2e']]),INK,0.8);}
      for(let i=0;i<5;i++)for(let j=0;j<3;j++)rivet(k,-18+i*9,-45+j*11,1);
      k.fillStyle='#f5d020';for(let i=0;i<6;i++)poly(k,[-22+i*7,-17,-18+i*7,-17,-20+i*7,-14,-24+i*7,-14],i%2?'#111':'#f5d020');
      rr(k,4,-54,14,6,2);fs(k,'#2a2018',INK,0.8);});
    eyeLive(c,11,-51,2.4,'#ff3b30',t);
    poly(c,[26,-48,38,-42,38,-18,26,-16],lg(c,26,0,38,0,[[0,'#5a6068'],[1,'#22262c']]),INK,1.3);for(let i=0;i<3;i++)poly(c,[38,-40+i*9,44,-37+i*9,38,-34+i*9],'#9aa0a8',INK,0.7);
    c.restore();
    if(a.walk&&((t*2)%1)<0.5){c.save();c.globalAlpha*=0.4;circ(c,-28,-56-((t*2)%1)*20,4+((t*2)%1)*6,'#555');c.restore();}
  },
  shredder(c,a){
    const t=a.t,ph=t*13,p=a.atk;const hy=bip(c,a,{ph,l1:9,l2:10,w:3.6,col:'#3a2020',sp:3.5,fh:2.6,fw:8,amp:0.6});
    c.save();c.translate(0,hy+2);c.rotate(0.16-(a.hit||0)*0.2);
    part(c,'shred_body',30,44,15,40,k=>{k.beginPath();k.moveTo(-7,0);k.lineTo(-8,-26);k.lineTo(8,-28);k.lineTo(7,0);k.closePath();fs(k,lg(k,-8,-28,8,0,[[0,'#d05050'],[0.5,'#8a2a2a'],[1,'#3a0e0e']]),INK,1.2);
      for(let i=0;i<4;i++)line(k,-6,-22+i*5,6,-23+i*5,'rgba(0,0,0,0.3)',0.8);rr(k,-6,-39,13,12,4);fs(k,lg(k,0,-39,0,-27,[[0,'#8a2a2a'],[1,'#2a0808']]),INK,1);poly(k,[0,-35,7,-35,6,-31,0,-32],'#111');});
    eyeLive(c,4,-33.4,1.6,'#ffdd33',t);
    const ext=p?Math.sin(p*Math.PI)*5:0;
    for(const [sx,sy,dx] of [[2,-24,0],[3,-14,ext]]){const hx=sx+9+dx,hy2=sy-1;rArm(c,sx,sy,hx,hy2,3.2,'#5a2a2a');c.save();c.translate(hx+3,hy2);c.rotate(t*(p?40:22));
      part(c,'saw',20,20,10,10,k=>{k.beginPath();for(let i=0;i<16;i++){const an=i*Math.PI/8;const r=i%2?6:8.5;k.lineTo(Math.cos(an)*r,Math.sin(an)*r);}k.closePath();fs(k,lg(k,0,-8,0,8,[[0,'#ffffff'],[1,'#8a94a0']]),INK,0.9);circ(k,0,0,2.6,'#4a4f57');k.strokeStyle=INK;k.lineWidth=0.7;k.stroke();for(let i=0;i<3;i++){const an=i*2.09;circ(k,Math.cos(an)*4.4,Math.sin(an)*4.4,0.9,'#5a6068');}});
      c.restore();if(p>0.3&&p<0.6&&Math.random()<0.5)glow(c,hx+10,hy2,6,'#ffb02e');}
    c.restore();
  },
  mortar(c,a){
    const t=a.t,p=a.atk;const rec=p&&p<0.3?1-p/0.3:0;tread(c,-22,-12,44,12,a.walk?t:0,'#2b2f35');
    part(c,'mortar_body',44,28,22,32,k=>{k.beginPath();k.moveTo(-18,-12);k.lineTo(-15,-26);k.lineTo(15,-28);k.lineTo(19,-12);k.closePath();fs(k,lg(k,0,-28,0,-12,[[0,'#8a9a6a'],[0.5,'#5a6a4a'],[1,'#2a3420']]),INK,1.3);for(let i=-2;i<=2;i++)rivet(k,i*6,-15);rr(k,6,-25,8,4,1);fs(k,'#20280f');});
    eyeLive(c,10,-23,1.8,'#ff3b30',t);
    c.save();c.translate(-3,-27);c.rotate(-1.05+rec*0.12);rr(c,-2-rec*4,-5.4,28,10.8,3);fs(c,lg(c,0,-5,0,5,[[0,'#6a7a54'],[1,'#2a3420']]),INK,1.2);rr(c,22-rec*4,-6.4,5,12.8,1.4);fs(c,'#20260f',INK,0.9);if(p&&p<0.15)glow(c,30,0,14,'#ffb02e');c.restore();
    if(p&&p<0.5){c.save();c.globalAlpha*=0.5*(1-p*2);circ(c,10,-58-p*30,6+p*14,'#888');c.restore();}
  },
  omega(c,a){
    const t=a.t,p=a.atk;c.save();c.translate(0,-36+Math.sin(t*2)*4);
    glow(c,0,-30,46,'#ff2a55',0.35+Math.sin(t*3)*0.1);
    c.save();c.translate(0,-30);c.rotate(Math.sin(t*0.8)*0.25);c.beginPath();c.ellipse(0,0,44,13,0,Math.PI,Math.PI*2);c.strokeStyle=INK;c.lineWidth=6.5;c.stroke();c.strokeStyle='#8a93a3';c.lineWidth=4.5;c.stroke();c.restore();
    part(c,'omega_core',64,64,32,62,k=>{circ(k,0,-30,26,rg(k,-8,-40,2,0,-30,27,[[0,'#6a7488'],[0.6,'#2e3442'],[1,'#12161e']]));k.strokeStyle=INK;k.lineWidth=1.6;k.stroke();
      for(let i=0;i<8;i++){const an=i*Math.PI/4;line(k,Math.cos(an)*18,-30+Math.sin(an)*18,Math.cos(an)*25,-30+Math.sin(an)*25,'#5a6274',2);}
      circ(k,0,-30,17,'#1a1e28');k.strokeStyle='#8a93a3';k.lineWidth=1.2;k.stroke();});
    const ch=p?Math.max(0,1-p*2):0;eyeLive(c,6,-30,8+ch*3,'#ff2a55',t);glow(c,6,-30,18+ch*20,'#ff2a55',0.6+ch*0.4);
    for(let i=0;i<3;i++){const an=t*1.6+i*2.09;const px=Math.cos(an)*36,py=-30+Math.sin(an)*11;if(Math.sin(an)<0){circ(c,px,py,4.4,lg(c,0,py-4,0,py+4,[[0,'#8a93a3'],[1,'#2e3442']]));c.strokeStyle=INK;c.lineWidth=0.9;c.stroke();glow(c,px,py,5,'#ff2a55');}}
    c.save();c.translate(0,-30);c.rotate(Math.sin(t*0.8)*0.25);c.beginPath();c.ellipse(0,0,44,13,0,0,Math.PI);c.strokeStyle=INK;c.lineWidth=6.5;c.stroke();c.strokeStyle='#b8c0cc';c.lineWidth=4.5;c.stroke();c.restore();
    for(let i=0;i<3;i++){const an=t*1.6+i*2.09;const px=Math.cos(an)*36,py=-30+Math.sin(an)*11;if(Math.sin(an)>=0){circ(c,px,py,4.4,lg(c,0,py-4,0,py+4,[[0,'#b8c0cc'],[1,'#4a5266']]));c.strokeStyle=INK;c.lineWidth=0.9;c.stroke();glow(c,px,py,5,'#ff2a55');}}
    c.restore();
  },
  boss(c,a){
    const t=a.t,ph=t*4.2,p=a.atk,lvl=a.lvl||1;const hy=bip(c,a,{ph,l1:18,l2:17,w:10,col:'#9a7418',fcol:'#6a4e0a',sp:13,fh:5,fw:24,piston:true,amp:0.34});
    const rec=p&&p<0.3?1-p/0.3:0;
    c.save();c.translate(0,hy+4);c.rotate((a.walk?Math.sin(ph*2)*0.02:0)-rec*0.05-(a.hit||0)*0.05);
    part(c,'boss_body',80,116,40,110,k=>{
      k.beginPath();k.moveTo(-30,-4);k.lineTo(-33,-40);k.quadraticCurveTo(-26,-56,0,-56);k.quadraticCurveTo(26,-56,33,-40);k.lineTo(30,-4);k.quadraticCurveTo(0,4,-30,-4);k.closePath();fs(k,lg(k,-30,-56,30,0,[[0,'#fff3b8'],[0.35,'#e8bc4a'],[0.75,'#a8781a'],[1,'#5a3e06']]),INK,1.8);
      k.fillStyle='#6a4808';k.font='bold 22px Georgia,serif';k.textAlign='center';k.fillText('$',0,-18);k.fillStyle='rgba(255,255,255,0.5)';k.fillText('$',-1,-19);
      for(const [x,y] of [[-26,-44],[26,-44],[-26,-10],[26,-10]])rivet(k,x,y,1.4);
      rr(k,-28,-100,22,46,8);fs(k,lg(k,-28,-100,-6,-54,[[0,'#fff3b8'],[0.5,'#d8a838'],[1,'#7a5410']]),INK,1.4);circ(k,-17,-100,7,lg(k,0,-107,0,-93,[[0,'#ffffff'],[1,'#c41e3a']]));k.strokeStyle=INK;k.lineWidth=1;k.stroke();
      rr(k,-26,-62,50,8,3);fs(k,lg(k,0,-62,0,-54,[[0,'#7a1020'],[1,'#3a0610']]),INK,1);
    });
    for(let i=0;i<lvl;i++){glow(c,-20+i*10,-46,6,['#ff4a4a','#4ac8ff','#8bff4a','#c86bff'][i]);circ(c,-20+i*10,-46,2.6,['#ff4a4a','#4ac8ff','#8bff4a','#c86bff'][i]);}
    // the man
    c.save();c.translate(2,-62);
    part(c,'boss_man',44,64,22,58,k=>{
      k.beginPath();k.moveTo(-11,0);k.quadraticCurveTo(-13,-20,-6,-28);k.lineTo(10,-28);k.quadraticCurveTo(15,-20,13,0);k.closePath();fs(k,lg(k,-12,-28,12,0,[[0,'#f3d27a'],[0.5,'#c9952a'],[1,'#7a5410']]),INK,1.2);
      poly(k,[-1,-28,5,-28,2,-14],'#ffffff',INK,0.6);poly(k,[1,-26,3,-26,3.6,-13,0.6,-15],'#1a3a8a',INK,0.5);circ(k,-4,-22,0.8,'#fff');circ(k,-4,-17,0.8,'#fff');
      line(k,2,-28,2,-32,INK,6);line(k,2,-28,2,-32,'#f1c9a6',4);
      k.beginPath();k.ellipse(2,-41,11,12,0,0,Math.PI*2);fs(k,rg(k,-1,-45,1,2,-41,13,[[0,'#ffe0c8'],[0.6,'#f1c4a0'],[1,'#c89070']]),INK,1.2);
      k.beginPath();k.moveTo(-9,-38);k.quadraticCurveTo(-11,-50,-2,-53);k.quadraticCurveTo(8,-56,13,-47);k.quadraticCurveTo(6,-50,-2,-48);k.quadraticCurveTo(-6,-46,-9,-38);k.closePath();fs(k,lg(k,0,-54,0,-40,[[0,'#ffffff'],[1,'#b8c0c8']]),INK,1);
      rr(k,1,-44,13,5,2);fs(k,lg(k,0,-44,0,-39,[[0,'#30303a'],[1,'#000']]),INK,0.7);k.fillStyle='rgba(255,255,255,0.5)';k.fillRect(3,-43.4,4,1.2);
      k.beginPath();k.moveTo(3,-33.5);k.quadraticCurveTo(8,-31,12,-35);k.quadraticCurveTo(8,-32.5,3,-33.5);fs(k,'#fff',INK,0.8);
      ell(k,-7,-40,2.4,3.4,'#e8b090');k.strokeStyle=INK;k.lineWidth=0.8;k.stroke();
    });
    const wv=Math.sin(t*6)*0.4;rArm(c,10,-24,20+Math.cos(-0.8+wv)*4,-30+Math.sin(-0.8+wv)*8,4,'#c9952a');
    c.save();c.translate(20+Math.cos(-0.8+wv)*4,-30+Math.sin(-0.8+wv)*8);c.rotate(wv-0.3);for(let i=0;i<3;i++){rr(c,-2+i*1.5,-6-i*1.2,12,6,1);fs(c,'#4caf50',INK,0.6);c.fillStyle='#1b5e20';c.font='bold 4px sans-serif';c.fillText('$',2+i*1.5,-1.6-i*1.2);}c.restore();
    c.restore();
    // cannon arm
    c.save();c.translate(28-rec*8,-44);c.rotate(-0.12+rec*0.15);rr(c,-4,-9,42,18,6);fs(c,lg(c,0,-9,0,9,[[0,'#fff0b0'],[0.5,'#c9952a'],[1,'#5a3e06']]),INK,1.4);
    for(let i=0;i<3;i++){rr(c,4+i*9,-10,4,20,1.4);fs(c,'#7a5410',INK,0.7);}circ(c,38,0,9,'#3a2a08');c.strokeStyle=INK;c.lineWidth=1.2;c.stroke();circ(c,38,0,5.4,'#2a6a2a');if(p&&p<0.15)glow(c,44,0,22,'#7dff8a');c.restore();
    c.restore();
  },
};
function drawRobot(c,type,x,y,s,a){
  a=a||{};const R=ROBOTS[type];
  c.save();c.translate(x,y);c.scale(-s,s);
  if(a.alpha!=null)c.globalAlpha*=a.alpha;
  ell(c,0,0.5,R.fly?11:(type==='jugg'||type==='boss'||type==='titan'?28:15),3.2,'rgba(0,0,0,0.28)');
  if(R.fly)c.translate(0,-40+Math.sin((a.t||0)*3)*4);
  ROBO_ART[type](c,a);
  c.restore();
}
