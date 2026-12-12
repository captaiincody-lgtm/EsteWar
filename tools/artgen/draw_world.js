// ================= WORLD: bases, factory, guns, backgrounds =================
const MOUNT=[[112,-136],[116,-132],[112,-160],[112,-212],[112,-124],[112,-140],[112,-176],[112,-196]];
function stones(k,x,y,w,h,bw,bh,base,seed){const r=srand(seed);for(let yy=0;yy<h;yy+=bh){const off=(yy/bh)%2?bw/2:0;for(let xx=-off;xx<w;xx+=bw){const x0=Math.max(x,x+xx),x1=Math.min(x+w,x+xx+bw);if(x1<=x0)continue;rr(k,x0+0.6,y+yy+0.6,x1-x0-1.2,Math.min(bh,h-yy)-1.2,1.5);fs(k,lg(k,0,y+yy,0,y+yy+bh,[[0,shade(base,0.12+r()*0.12)],[1,shade(base,-0.12-r()*0.12)]]));}}}
function logV(k,x,y,w,h,col){rr(k,x,y,w,h,w/2.5);fs(k,lg(k,x,0,x+w,0,[[0,shade(col,-0.4)],[0.35,shade(col,0.22)],[0.7,col],[1,shade(col,-0.45)]]),INK,1);k.strokeStyle='rgba(30,15,5,0.35)';k.lineWidth=0.5;for(let yy=y+6;yy<y+h-4;yy+=7){k.beginPath();k.moveTo(x+2,yy);k.quadraticCurveTo(x+w/2,yy+2,x+w-2,yy);k.stroke();}}
function flag(c,x,y,t,col,w,h,emb){c.beginPath();c.moveTo(x,y);for(let i=0;i<=8;i++){const u=i/8;c.lineTo(x+u*w,y+Math.sin(t*5-u*4)*u*3);}for(let i=8;i>=0;i--){const u=i/8;c.lineTo(x+u*w,y+h+Math.sin(t*5-u*4)*u*3);}c.closePath();fs(c,lg(c,x,y,x+w,y,[[0,shade(col,-0.2)],[0.5,col],[1,shade(col,0.15)]]),INK,1);if(emb){c.fillStyle=emb;c.font='bold 10px Georgia,serif';c.fillText('E',x+w*0.35,y+h*0.72+Math.sin(t*5-1.4)*1.2);}}
function flame(c,x,y,s,t,seed){const f=Math.sin(t*17+seed)*0.15+Math.sin(t*29+seed*2)*0.1;glow(c,x,y-8*s,26*s,'#ff8a2a',0.7);
  poly(c,[x-7*s,y,x-5*s,y-12*s,x-1*s,y-(20+f*14)*s,x+3*s,y-10*s,x+7*s,y],'#ff6a1a');poly(c,[x-4.5*s,y,x-2*s,y-(13+f*10)*s,x+1*s,y-8*s,x+4.5*s,y],'#ffb02e');poly(c,[x-2*s,y,x,y-(7+f*6)*s,x+2*s,y],'#fff2a0');}
function torch(c,x,y,t,seed){rr(c,x-1.5,y,3,14,1);fs(c,'#5a3a1e',INK,0.8);flame(c,x,y+1,0.45,t,seed);}

function outpostStatic(k,tier){
  switch(tier){
    case 0:{
      k.beginPath();k.moveTo(-14,0);k.quadraticCurveTo(-6,-88,40,-122);k.quadraticCurveTo(80,-148,122,-122);k.quadraticCurveTo(168,-92,176,0);k.closePath();
      fs(k,lg(k,0,-140,0,0,[[0,'#8e7a64'],[0.5,'#6e5c4a'],[1,'#3e3226']]),INK,1.6);
      k.save();k.clip();const r=srand(5);k.strokeStyle='rgba(40,30,20,0.35)';k.lineWidth=1;for(let i=0;i<6;i++){k.beginPath();k.moveTo(-10,-20-i*20);k.quadraticCurveTo(80,-30-i*22+r()*10,180,-15-i*20);k.stroke();}
      for(let i=0;i<14;i++){ell(k,-10+r()*190,-r()*120,6+r()*10,4+r()*6,rgba('#a89276',0.35));}
      k.fillStyle='#5a7a3a';for(let i=0;i<9;i++){ell(k,30+i*12,-126+Math.abs(i-4)*4-12,8,3,'#5f8a3c');}k.restore();
      k.beginPath();k.moveTo(48,0);k.quadraticCurveTo(46,-74,80,-76);k.quadraticCurveTo(112,-74,110,0);k.closePath();fs(k,rg(k,80,-10,4,80,-30,70,[[0,'#7a3a12'],[0.35,'#2a140a'],[1,'#0a0604']]),INK,1.4);
      for(const [x,y,rx,ry] of [[10,-6,16,10],[150,-5,18,9],[38,-4,9,6],[124,-4,10,6]]){ell(k,x,y,rx,ry,lg(k,0,y-ry,0,y+ry,[[0,'#9a8670'],[1,'#4a3c2e']]));k.strokeStyle=INK;k.lineWidth=1.1;k.stroke();}
      for(let i=0;i<4;i++)logV(k,94+i*11,-150,6,34,'#7a5230');rr(k,88,-122,52,7,2);fs(k,lg(k,0,-122,0,-115,[[0,'#9a6a3a'],[1,'#5a3a1e']]),INK,1);
      for(let i=0;i<7;i++){const x=124+i*7.6,h=40+(i%2)*8;logV(k,x,-h,6,h,'#7a5230');poly(k,[x,-h,x+3,-h-8,x+6,-h],'#c9a46a',INK,0.8);}
      line(k,122,-22,176,-26,'#8a6a40',1.4);line(k,122,-30,176,-34,'#8a6a40',1.4);
      line(k,0,-60,0,-8,'#7a5230',2.6);circ(k,0,-64,5.4,'#efe6cc');k.strokeStyle=INK;k.lineWidth=0.9;k.stroke();circ(k,-1.8,-64.5,1.2,'#222');circ(k,1.8,-64.5,1.2,'#222');
      break;}
    case 1:{
      rr(k,4,-104,158,104,2);fs(k,lg(k,0,-104,0,0,[[0,'#d6a574'],[1,'#9a6c44']]),INK,1.5);
      k.save();rr(k,4,-104,158,104,2);k.clip();const r=srand(9);k.strokeStyle='rgba(110,70,40,0.4)';k.lineWidth=0.8;for(let y=-100;y<0;y+=12){k.beginPath();k.moveTo(4,y);k.lineTo(162,y);k.stroke();for(let x=8+((y/12)%2?12:0);x<162;x+=24){k.beginPath();k.moveTo(x,y);k.lineTo(x,y+12);k.stroke();}}
      for(let i=0;i<6;i++){k.beginPath();const x=10+r()*140,y=-90+r()*70;k.moveTo(x,y);k.lineTo(x+4,y+6);k.lineTo(x+2,y+12);k.strokeStyle='rgba(70,40,20,0.5)';k.stroke();}k.restore();
      k.beginPath();k.moveTo(-12,-98);k.lineTo(82,-160);k.lineTo(176,-98);k.lineTo(166,-92);k.lineTo(82,-146);k.lineTo(-2,-92);k.closePath();
      k.beginPath();k.moveTo(-12,-96);k.lineTo(82,-160);k.lineTo(176,-96);k.closePath();fs(k,lg(k,0,-160,0,-96,[[0,'#f0d080'],[0.6,'#c8a048'],[1,'#8a6a28']]),INK,1.5);
      k.save();k.clip();const r2=srand(2);k.lineWidth=0.7;for(let i=0;i<180;i++){const x=-12+r2()*188,y=-160+r2()*66;k.strokeStyle=r2()<0.5?'rgba(120,90,30,0.55)':'rgba(255,240,170,0.5)';k.beginPath();k.moveTo(x,y);k.lineTo(x+(x<82?-2:2),y+7);k.stroke();}k.restore();
      for(let i=0;i<9;i++)poly(k,[-12+i*21,-96,-2+i*21,-96,-6+i*21,-90],'#9a7a30',INK,0.6);
      rr(k,98,-140,40,8,2);fs(k,lg(k,0,-140,0,-132,[[0,'#9a6a3a'],[1,'#5a3a1e']]),INK,1);logV(k,100,-134,5,30,'#6a4626');logV(k,131,-134,5,30,'#6a4626');
      k.beginPath();k.moveTo(60,0);k.lineTo(60,-50);k.quadraticCurveTo(78,-68,96,-50);k.lineTo(96,0);k.closePath();fs(k,'#3a2414',INK,1.4);
      for(let x=64;x<94;x+=7){rr(k,x,-52,6,52,1);fs(k,lg(k,x,0,x+6,0,[[0,'#6a4626'],[1,'#4a2c16']]));}k.beginPath();k.moveTo(60,0);k.lineTo(60,-50);k.quadraticCurveTo(78,-68,96,-50);k.lineTo(96,0);k.strokeStyle=INK;k.lineWidth=1.4;k.stroke();
      for(const x of [22,128]){rr(k,x,-80,16,16,1);fs(k,'#1a0e06',INK,1.2);rr(k,x-6,-82,6,20,1);fs(k,'#7a5230',INK,0.8);}
      [['#3d8bff',16],['#ff4d4d',40],['#38d16a',118],['#ff9a2e',142]].forEach(([col,x])=>{circ(k,x,-36,9.5,lg(k,0,-46,0,-26,[[0,'#ffd88a'],[1,'#8a4e14']]));k.strokeStyle=INK;k.lineWidth=1.2;k.stroke();circ(k,x,-36,5,col);k.stroke();circ(k,x-2,-38,1.5,'rgba(255,255,255,0.7)');});
      for(const x of [104,150]){k.beginPath();k.ellipse(x,-7,6,8,0,0,Math.PI*2);fs(k,lg(k,x-6,0,x+6,0,[[0,'#7a3a18'],[0.4,'#c8703a'],[1,'#6a2a10']]),INK,1);}
      break;}
    case 2:{
      for(let i=0;i<17;i++){const h=106+((i*7)%3)*5;logV(k,-2+i*10.2,-h,10,h,i%2?'#7a5230':'#6a4626');poly(k,[-2+i*10.2,-h,3+i*10.2,-h-12,8+i*10.2,-h],'#8a6a40',INK,0.9);}
      for(const y of [-84,-36]){rr(k,-4,y,178,6,1.5);fs(k,lg(k,0,y,0,y+6,[[0,'#9aa1aa'],[1,'#4a5058']]),INK,1);for(let x=6;x<170;x+=20)rivet(k,x,y+3,1.1);}
      rr(k,46,-72,52,72,4);fs(k,'#2a180c',INK,1.4);for(let x=50;x<96;x+=9){rr(k,x,-68,8,68,1);fs(k,lg(k,x,0,x+8,0,[[0,'#7a5230'],[1,'#4a2c16']]),INK,0.6);}for(let y=-60;y<0;y+=14)for(let x=54;x<96;x+=9)rivet(k,x,y,0.9);
      for(const x of [84,140])logV(k,x,-176,8,176,'#5a3c22');rr(k,76,-168,80,10,2);fs(k,lg(k,0,-168,0,-158,[[0,'#8a6a40'],[1,'#4a3020']]),INK,1.2);
      for(let x=80;x<154;x+=8)logV(k,x,-186,6,20,'#6a4626');
      k.beginPath();k.moveTo(70,-186);k.lineTo(116,-226);k.lineTo(162,-186);k.closePath();fs(k,lg(k,0,-226,0,-186,[[0,'#7a4a2a'],[1,'#3a2010']]),INK,1.4);
      k.save();k.clip();k.strokeStyle='rgba(20,10,0,0.4)';for(let y=-222;y<-186;y+=5){k.beginPath();k.moveTo(60,y);k.lineTo(170,y);k.stroke();}k.restore();
      break;}
    case 3:{
      rr(k,-4,-136,176,136,0);k.save();k.clip();stones(k,-4,-136,176,136,26,15,'#8f9298',3);k.restore();k.strokeStyle=INK;k.lineWidth=1.5;k.strokeRect(-4,-136,176,136);
      for(let i=0;i<7;i++){rr(k,-4+i*26,-152,16,17,1);k.save();k.clip();stones(k,-4+i*26,-152,16,17,16,17,'#9a9da3',i);k.restore();k.strokeStyle=INK;k.lineWidth=1.2;k.stroke();}
      rr(k,74,-222,76,104,0);k.save();k.clip();stones(k,74,-222,76,104,22,14,'#a0a3a9',8);k.restore();k.strokeStyle=INK;k.lineWidth=1.5;k.strokeRect(74,-222,76,104);
      for(let i=0;i<4;i++){rr(k,72+i*21,-236,14,15,1);fs(k,lg(k,0,-236,0,-221,[[0,'#b4b7bd'],[1,'#7a7d83']]),INK,1.1);}
      for(const [x,y] of [[96,-196],[126,-196],[30,-110]]){k.beginPath();k.moveTo(x,y+18);k.lineTo(x,y+4);k.quadraticCurveTo(x+4,y-2,x+8,y+4);k.lineTo(x+8,y+18);k.closePath();fs(k,lg(k,0,y,0,y+18,[[0,'#ffcf6a'],[1,'#7a4a10']]),INK,1);}
      k.beginPath();k.moveTo(44,0);k.lineTo(44,-58);k.quadraticCurveTo(70,-86,96,-58);k.lineTo(96,0);k.closePath();fs(k,'#1a120c',INK,1.6);
      k.save();k.clip();k.strokeStyle='#3a3e44';k.lineWidth=2.2;for(let x=48;x<96;x+=8){k.beginPath();k.moveTo(x,-80);k.lineTo(x,-14);k.stroke();}for(let y=-70;y<-12;y+=9){k.beginPath();k.moveTo(44,y);k.lineTo(96,y);k.stroke();}for(let x=48;x<96;x+=8)poly(k,[x-2,-14,x,-9,x+2,-14],'#3a3e44');k.restore();
      k.beginPath();k.moveTo(40,0);k.lineTo(40,-60);k.quadraticCurveTo(70,-92,100,-60);k.lineTo(100,0);k.strokeStyle='#5a5e64';k.lineWidth=4;k.stroke();
      break;}
    case 4:{
      for(let i=0;i<11;i++){ell(k,2+i*16,-8,10,7.5,lg(k,0,-15,0,0,[[0,'#d4c290'],[1,'#8a7a50']]));k.strokeStyle=INK;k.lineWidth=1;k.stroke();}
      rr(k,-2,-116,170,108,10);fs(k,lg(k,0,-116,0,-8,[[0,'#b8b8b0'],[0.6,'#96968e'],[1,'#6a6a62']]),INK,1.6);
      k.save();rr(k,-2,-116,170,108,10);k.clip();k.strokeStyle='rgba(60,60,55,0.45)';k.lineWidth=1;for(let x=40;x<170;x+=42){k.beginPath();k.moveTo(x,-116);k.lineTo(x,-8);k.stroke();}k.beginPath();k.moveTo(-2,-62);k.lineTo(170,-62);k.stroke();
      const r=srand(4);for(let i=0;i<10;i++){const x=r()*168;k.fillStyle='rgba(60,55,45,0.18)';k.fillRect(x,-116+r()*40,2+r()*3,20+r()*40);}k.restore();
      rr(k,14,-96,78,13,4);fs(k,lg(k,0,-96,0,-83,[[0,'#050505'],[1,'#2a2a2a']]),INK,1.2);k.fillStyle='rgba(255,220,140,0.15)';k.fillRect(20,-92,30,5);
      rr(k,104,-70,52,62,3);fs(k,lg(k,104,0,156,0,[[0,'#5a5e64'],[0.5,'#8a9098'],[1,'#4a4e54']]),INK,1.3);for(let i=0;i<5;i++){line(k,106,-64+i*12,154,-64+i*12,'rgba(0,0,0,0.3)',1);}
      for(let i=0;i<6;i++)poly(k,[104+i*9,-74,109+i*9,-74,104+i*9,-70],i%2?'#111':'#f5d020');
      rr(k,90,-128,44,12,3);fs(k,lg(k,0,-128,0,-116,[[0,'#a8a8a0'],[1,'#6a6a62']]),INK,1.2);
      k.strokeStyle='#7a7e84';k.lineWidth=0.9;for(let i=0;i<14;i++){k.beginPath();k.ellipse(6+i*6,-120,4,5,0,0,Math.PI*2);k.stroke();}
      break;}
    case 5:{
      for(let i=0;i<6;i++){rr(k,-4+i*29,-44,28,44,1);fs(k,lg(k,0,-44,0,0,[[0,'#c8b888'],[1,'#8a7a50']]),INK,1.2);k.save();k.clip();k.strokeStyle='rgba(80,70,40,0.45)';k.lineWidth=0.6;for(let x=-4+i*29;x<24+i*29;x+=4){k.beginPath();k.moveTo(x,-44);k.lineTo(x,0);k.stroke();}for(let y=-44;y<0;y+=4){k.beginPath();k.moveTo(-4+i*29,y);k.lineTo(24+i*29,y);k.stroke();}k.restore();}
      rr(k,6,-126,156,84,4);fs(k,lg(k,0,-126,0,-42,[[0,'#6a7a4e'],[1,'#3a4429']]),INK,1.5);
      k.save();rr(k,6,-126,156,84,4);k.clip();camo(k,'#5a6a40',['#3a4429','#7a7a50','#4c5a33'],5);k.translate(84,-80);camo(k,'#5a6a40',['#3a4429','#7a7a50','#4c5a33'],9);k.restore();
      k.save();rr(k,6,-126,156,84,4);k.clip();k.strokeStyle='rgba(20,25,10,0.55)';k.lineWidth=0.6;for(let i=-10;i<20;i++){k.beginPath();k.moveTo(6+i*9,-128);k.lineTo(6+i*9+40,-42);k.stroke();k.beginPath();k.moveTo(6+i*9+40,-128);k.lineTo(6+i*9,-42);k.stroke();}k.restore();
      rr(k,18,-100,44,16,3);fs(k,'#111',INK,1);rr(k,98,-96,52,52,3);fs(k,lg(k,0,-96,0,-44,[[0,'#4a5236'],[1,'#2a3018']]),INK,1.2);k.fillStyle='#f5d020';for(let i=0;i<6;i++)k.fillRect(98+i*9,-100,4,4);
      rr(k,92,-148,44,10,3);fs(k,'#3a4429',INK,1.2);
      line(k,30,-126,30,-196,INK,3.4);line(k,30,-126,30,-196,'#555',1.8);
      line(k,150,-126,150,-210,INK,2.6);line(k,150,-126,150,-210,'#888',1.2);
      break;}
    case 6:{
      k.beginPath();k.moveTo(-6,0);k.lineTo(-2,-130);k.lineTo(30,-168);k.lineTo(150,-172);k.lineTo(172,-140);k.lineTo(176,0);k.closePath();fs(k,lg(k,0,-172,0,0,[[0,'#4a5468'],[0.5,'#2e3644'],[1,'#181e28']]),INK,1.6);
      k.save();k.clip();k.strokeStyle='rgba(120,135,160,0.35)';k.lineWidth=1.1;for(let y=0;y<9;y++)for(let x=0;x<9;x++){const hx=4+x*22+(y%2)*11,hy=-160+y*19;k.beginPath();for(let q=0;q<6;q++){const an=q*Math.PI/3;k.lineTo(hx+Math.cos(an)*10,hy+Math.sin(an)*10);}k.closePath();k.stroke();}k.restore();
      rr(k,56,-70,50,70,6);fs(k,'#0c1218',INK,1.4);rr(k,24,-120,30,10,3);fs(k,'#0c1218',INK,1);rr(k,112,-120,40,10,3);fs(k,'#0c1218',INK,1);
      rr(k,86,-190,52,20,5);fs(k,lg(k,0,-190,0,-170,[[0,'#5a6478'],[1,'#2a3240']]),INK,1.2);
      line(k,26,-168,26,-226,INK,3.6);line(k,26,-168,26,-226,'#8a93a3',2);
      break;}
    default:{
      k.beginPath();k.moveTo(-8,0);k.quadraticCurveTo(10,-90,40,-150);k.lineTo(84,-250);k.lineTo(128,-150);k.quadraticCurveTo(158,-90,176,0);k.closePath();fs(k,lg(k,0,-250,0,0,[[0,'#ffffff'],[0.5,'#e6ebf2'],[1,'#a9b6c5']]),INK,1.6);
      k.beginPath();k.moveTo(84,-250);k.lineTo(128,-150);k.quadraticCurveTo(158,-90,176,0);k.lineTo(84,0);k.closePath();fs(k,'rgba(120,140,170,0.25)');
      for(const y of [-60,-120,-180]){k.beginPath();k.moveTo(84-(250+y)*0.42,y);k.lineTo(84+(250+y)*0.42,y);k.strokeStyle='#b8c4d2';k.lineWidth=1.2;k.stroke();}
      k.beginPath();k.moveTo(52,0);k.lineTo(52,-50);k.quadraticCurveTo(84,-84,116,-50);k.lineTo(116,0);k.closePath();fs(k,'#1d1830',INK,1.4);
      rr(k,90,-206,44,12,5);fs(k,lg(k,0,-206,0,-194,[[0,'#ffffff'],[1,'#b8c4d2']]),INK,1.2);
    }
  }
}
function outpostGlowLines(k,tier){
  if(tier===6){k.shadowColor='#29d3c3';k.shadowBlur=8;k.strokeStyle='#29d3c3';k.lineWidth=2;k.beginPath();k.moveTo(-2,-90);k.lineTo(176,-90);k.moveTo(56,-70);k.lineTo(56,0);k.moveTo(106,-70);k.lineTo(106,0);k.moveTo(30,-168);k.lineTo(150,-172);k.stroke();}
  if(tier===7){k.shadowColor='#c58bff';k.shadowBlur=10;k.strokeStyle='#c58bff';k.lineWidth=2.4;k.beginPath();k.moveTo(84,-246);k.lineTo(84,-90);k.moveTo(28,-110);k.lineTo(140,-110);k.moveTo(52,-50);k.quadraticCurveTo(84,-84,116,-50);k.stroke();}
}
function drawOutpost(c,tier,t,hpf){
  c.save();c.translate(0,GROUND);c.scale(BASE_SC,BASE_SC);
  if(tier===7){c.save();const al=0.16+Math.sin(t*2)*0.05;c.globalAlpha*=al;c.fillStyle=rg(c,84,0,30,84,0,250,[[0,'rgba(197,139,255,0)'],[0.75,'rgba(197,139,255,0.5)'],[0.95,'rgba(230,200,255,0.9)'],[1,'rgba(197,139,255,0)']]);c.beginPath();c.arc(84,0,248,Math.PI,0);c.fill();c.restore();}
  part(c,'out'+tier,240,310,30,290,k=>outpostStatic(k,tier));
  if(tier===6||tier===7){c.save();c.globalAlpha*=0.6+Math.sin(t*3)*0.35;part(c,'outg'+tier,240,310,30,290,k=>outpostGlowLines(k,tier));c.restore();}
  // live bits
  if(tier===0){flame(c,80,-4,1,t,1);for(let i=0;i<3;i++){const ph=(t*0.6+i/3)%1;c.save();c.globalAlpha*=0.35*(1-ph);circ(c,80+Math.sin(t+i)*6,-40-ph*90,6+ph*12,'#8a8078');c.restore();}
    for(let i=0;i<4;i++){const ph=(t*1.3+i*0.27)%1;circ(c,78+Math.sin(i*3+t*2)*8,-10-ph*50,1,rgba('#ffb02e',1-ph));}}
  if(tier===1){torch(c,52,-46,t,1);torch(c,104,-46,t,2);}
  if(tier===2){line(c,116,-226,116,-256,INK,2.4);line(c,116,-226,116,-256,'#5a3c22',1.4);flag(c,116,-256,t,'#d8a838',24,14,'#6a4808');}
  if(tier===3){line(c,40,-152,40,-206,'#333',2);flag(c,40,-206,t,'#3d8bff',30,18,'#fff');torch(c,36,-60,t,3);torch(c,104,-60,t,4);}
  if(tier===4){circ(c,16,-124,2.4,Math.sin(t*4)>0?'#ff3b30':'#4a1010');if(Math.sin(t*4)>0)glow(c,16,-124,8,'#ff3b30');}
  if(tier===5){c.save();c.translate(30,-198);c.scale(Math.cos(t*1.2),1);ell(c,0,0,16,8,lg(c,-16,0,16,0,[[0,'#8a9098'],[0.5,'#eef2f5'],[1,'#8a9098']]));c.strokeStyle=INK;c.lineWidth=1.1;c.stroke();line(c,0,0,8,-6,'#333',1);c.restore();circ(c,30,-198,2,'#555');
    line(c,150,-210,150,-210,'#000',1);flag(c,150,-210,t,'#3a6a2a',26,15,'#f5d020');const bl=Math.sin(t*5)>0;circ(c,150,-212,2,bl?'#ff3b30':'#4a1010');}
  if(tier===6){const bl=Math.sin(t*4)>0;circ(c,26,-228,3,bl?'#ff3b30':'#4a1010');if(bl)glow(c,26,-228,10,'#ff3b30');c.save();c.globalAlpha*=0.5+Math.sin(t*6)*0.3;c.fillStyle='#29d3c3';c.font='bold 10px sans-serif';c.fillText('ESTE//NET',112,-136);c.restore();}
  if(tier===7){c.save();c.translate(84,-170);c.beginPath();c.ellipse(0,0,46,10,Math.sin(t)*0.08,0,Math.PI*2);c.strokeStyle='rgba(197,139,255,0.8)';c.lineWidth=2.4;c.stroke();for(let i=0;i<3;i++){const an=t*1.5+i*2.09;glow(c,Math.cos(an)*46,Math.sin(an)*10,6,'#c58bff');}c.restore();}
  // damage
  if(hpf<0.65){c.save();c.strokeStyle='rgba(20,10,10,0.7)';c.lineWidth=1.6;const r=srand(tier+3);for(let i=0;i<(hpf<0.35?7:4);i++){let x=20+r()*130,y=-20-r()*90;c.beginPath();c.moveTo(x,y);for(let j=0;j<4;j++){x+=(r()-0.5)*16;y+=r()*12;c.lineTo(x,y);}c.stroke();}c.restore();
    for(let i=0;i<2;i++){const ph=(t*0.5+i/2)%1;c.save();c.globalAlpha*=0.5*(1-ph);circ(c,60+i*50,-80-ph*90,8+ph*16,'#3a3a3a');c.restore();}}
  if(hpf<0.35){flame(c,40,-70,0.7,t,5);flame(c,130,-40,0.6,t,9);}
  c.restore();
}

// ---------- factory ----------
function factoryStatic(k){
  for(const [x,h] of [[34,262],[104,236]]){rr(k,x,-h,26,h-150,2);fs(k,lg(k,x,0,x+26,0,[[0,'#5a3028'],[0.35,'#a85a48'],[0.7,'#8a4436'],[1,'#4a2018']]),INK,1.4);
    for(let y=-h+14;y<-150;y+=9){line(k,x+1,y,x+25,y,'rgba(40,10,5,0.35)',0.8);}rr(k,x-2,-h,30,8,1.5);fs(k,'#2a2a2e',INK,1);for(let i=0;i<4;i++){k.fillStyle=i%2?'#fff':'#e23b3b';k.fillRect(x+i*6.5,-h+8,6.5,6);}
    for(let y=-h+20;y<-150;y+=6)line(k,x+20,y,x+25,y,'#3a3e44',0.8);line(k,x+20,-h+18,x+20,-152,'#3a3e44',0.9);line(k,x+25,-h+18,x+25,-152,'#3a3e44',0.9);}
  k.beginPath();k.moveTo(8,0);k.lineTo(8,-150);k.lineTo(40,-172);k.lineTo(170,-172);k.lineTo(170,0);k.closePath();fs(k,lg(k,0,-172,0,0,[[0,'#6a7078'],[0.5,'#4a4f57'],[1,'#2a2e34']]),INK,1.7);
  k.save();k.clip();for(let x=10;x<170;x+=7){line(k,x,-172,x,0,'rgba(255,255,255,0.08)',2.2);line(k,x+3,-172,x+3,0,'rgba(0,0,0,0.2)',1.2);}
  const r=srand(12);for(let i=0;i<9;i++){const x=10+r()*150;k.fillStyle='rgba(140,60,20,0.25)';k.fillRect(x,-150+r()*60,2+r()*2,30+r()*60);}k.restore();
  for(let i=0;i<5;i++){rr(k,68+i*20,-156,14,18,2);fs(k,lg(k,0,-156,0,-138,[[0,'#ffb04a'],[1,'#7a2a08']]),INK,1);line(k,75+i*20,-156,75+i*20,-138,INK,0.8);line(k,68+i*20,-147,82+i*20,-147,INK,0.8);}
  rr(k,4,-88,64,88,3);fs(k,'#141518',INK,1.6);for(let i=0;i<8;i++)poly(k,[4+i*8,-96,10+i*8,-96,6+i*8,-88,0+i*8,-88],i%2?'#1a1a1a':'#f5d020');
  for(let i=0;i<8;i++)poly(k,[0,-80+i*10,4,-80+i*10,4,-74+i*10,0,-74+i*10],i%2?'#1a1a1a':'#f5d020');
  rr(k,60,-112,112,10,4);fs(k,lg(k,0,-112,0,-102,[[0,'#a8aeb6'],[1,'#4a4f57']]),INK,1.2);for(const x of [80,120,150]){rr(k,x,-115,8,16,2);fs(k,'#8a3a2a',INK,0.9);}
  circ(k,120,-60,30,lg(k,0,-90,0,-30,[[0,'#5a5f68'],[1,'#22262c']]));k.strokeStyle=INK;k.lineWidth=1.4;k.stroke();
  k.fillStyle='#2a2e34';k.font='bold 10px sans-serif';
}
function drawFactory(c,boss,t,hpf,door){
  c.save();c.translate(EBASE_X-8*BASE_SC,GROUND);c.scale(BASE_SC,BASE_SC);
  if(boss){
    part(c,'goldtower',200,350,10,340,k=>{
      k.beginPath();k.moveTo(6,0);k.lineTo(20,-250);k.lineTo(96,-300);k.lineTo(170,-250);k.lineTo(180,0);k.closePath();fs(k,lg(k,0,0,180,0,[[0,'#7a5410'],[0.3,'#f0c860'],[0.55,'#c99a2a'],[1,'#5a3e06']]),INK,1.8);
      k.save();k.clip();for(let y=-240;y<-10;y+=16)for(let x=24;x<170;x+=18){rr(k,x,y,13,10,1.4);fs(k,lg(k,0,y,0,y+10,[[0,'#2a3a5a'],[1,'#0a1020']]));k.fillStyle='rgba(255,240,180,0.25)';k.fillRect(x,y,5,10);}k.restore();
      rr(k,60,-66,70,66,4);fs(k,'#1a1206',INK,1.5);rr(k,52,-74,86,10,3);fs(k,lg(k,0,-74,0,-64,[[0,'#fff3b8'],[1,'#8a6010']]),INK,1.2);
      line(k,96,-300,96,-336,INK,3);line(k,96,-300,96,-336,'#c9a02a',1.6);});
    const fl=Math.sin(t*23)>-0.9;c.save();if(fl){c.shadowColor='#fff3a0';c.shadowBlur=22;}c.fillStyle=fl?'#fff3a0':'#8a7a30';c.font='bold 62px Georgia,serif';c.textAlign='center';c.fillText('$',96,-200);c.restore();
    const bl=Math.sin(t*3)>0;circ(c,96,-338,3,bl?'#ff3b30':'#5a1010');if(bl)glow(c,96,-338,10,'#ff3b30');
  } else {
    for(const [x,h] of [[47,262],[117,236]]){for(let i=0;i<4;i++){const ph=(t*0.35+i/4)%1;c.save();c.globalAlpha*=0.55*(1-ph);circ(c,x+ph*30+Math.sin(t*1.5+i)*4,-h-6-ph*110,9+ph*22,ph<0.15?'#6a6a70':'#7a7a80');c.restore();}}
    part(c,'factory',196,300,16,290,factoryStatic);
    // door interior conveyor
    c.save();rr(c,8,-84,56,84,2);c.clip();const op=door||0;c.fillStyle=rg(c,36,-30,4,36,-40,70,[[0,`rgba(255,120,40,${0.25+op*0.5})`],[1,'rgba(0,0,0,0)']]);c.fillRect(8,-84,56,84);
    const off=(t*40)%10;c.fillStyle='#2a2c30';for(let x=-10+off;x<64;x+=10)c.fillRect(x,-6,6,6);c.restore();
    // shutter
    rr(c,8,-84,56,84*(1-op*0.9),2);c.save();c.clip();c.fillStyle=lg(c,0,-84,0,0,[[0,'#6a7078'],[1,'#3a3e44']]);c.fillRect(8,-84,56,84);for(let y=-84;y<0;y+=6)line(c,8,y,64,y,'rgba(0,0,0,0.35)',1);c.restore();
    // gear + eye
    c.save();c.translate(126,-60);c.rotate(t*0.6);c.beginPath();for(let i=0;i<24;i++){const an=i*Math.PI/12;const rr2=i%2?22:26;c.lineTo(Math.cos(an)*rr2,Math.sin(an)*rr2);}c.closePath();fs(c,lg(c,0,-26,0,26,[[0,'#8a9098'],[1,'#3a3e44']]),INK,1.1);c.restore();
    circ(c,126,-60,14,'#1a1a1e');eyeLive(c,126,-60,7+Math.sin(t*3)*1,'#ff3b30',t);
    const bl=Math.sin(t*5)>0;for(const x of [60,160]){circ(c,x,-176,3,bl?'#ffb02e':'#5a3a08');if(bl)glow(c,x,-176,9,'#ffb02e');}
  }
  if(hpf<0.6){for(let i=0;i<3;i++){const ph=(t*0.7+i/3)%1;c.save();c.globalAlpha*=0.55*(1-ph);circ(c,50+i*40+Math.sin(t+i)*8,-120-ph*80,10+ph*18,'#2a2a2a');c.restore();}if(Math.random()<0.15)glow(c,40+Math.random()*120,-30-Math.random()*120,8,'#ffb02e');}
  if(hpf<0.3){flame(c,70,-150,0.8,t,2);flame(c,150,-100,0.7,t,6);}
  c.restore();
}

// ---------- mounted guns (pivot at origin, pointing +x) ----------
function gunStatic(k,tier){
  switch(tier){
    case 0:{rr(k,-14,-2.6,20,5.2,2.4);fs(k,woodG(k,-3,3),INK,1.1);k.beginPath();k.moveTo(4,0);k.quadraticCurveTo(10,-2,12,-12);k.moveTo(4,0);k.quadraticCurveTo(10,2,12,12);k.strokeStyle=INK;k.lineWidth=5.6;k.stroke();k.strokeStyle='#8a5a30';k.lineWidth=3.8;k.stroke();
      for(const s of [-1,1]){line(k,11,s*10,13,s*10,'#5a3a1e',3);}break;}
    case 1:{k.beginPath();k.moveTo(8,0);k.quadraticCurveTo(-4,-14,8,-30);k.quadraticCurveTo(11,-31,13,-30);k.quadraticCurveTo(2,-16,11,0);k.quadraticCurveTo(2,16,13,30);k.quadraticCurveTo(11,31,8,30);k.quadraticCurveTo(-4,14,8,0);k.closePath();fs(k,lg(k,-4,0,13,0,[[0,'#5a3418'],[0.5,'#c8873a'],[1,'#8a4e14']]),INK,1.2);
      rr(k,-14,-3,26,6,2);fs(k,woodG(k,-3,3),INK,1);break;}
    case 2:{rr(k,-20,-4,48,8,2);fs(k,woodG(k,-4,4),INK,1.2);grain(k,-19,27,-3,3);k.beginPath();k.moveTo(18,-1);k.quadraticCurveTo(30,-14,22,-28);k.moveTo(18,1);k.quadraticCurveTo(30,14,22,28);k.strokeStyle=INK;k.lineWidth=6.4;k.stroke();k.strokeStyle='#8c939b';k.lineWidth=4.4;k.stroke();
      circ(k,-14,0,6,lg(k,0,-6,0,6,[[0,'#9aa1aa'],[1,'#4a5058']]));k.strokeStyle=INK;k.lineWidth=1;k.stroke();for(let i=0;i<4;i++){const an=i*1.57;line(k,-14,0,-14+Math.cos(an)*8,Math.sin(an)*8,'#5a3a1e',1.6);}break;}
    case 3:{rr(k,-20,-6,54,12,3);fs(k,steelG(k,-6,6),INK,1.3);k.beginPath();k.moveTo(24,-2);k.quadraticCurveTo(38,-16,28,-32);k.moveTo(24,2);k.quadraticCurveTo(38,16,28,32);k.strokeStyle=INK;k.lineWidth=6.6;k.stroke();k.strokeStyle='#dfe6ee';k.lineWidth=4.6;k.stroke();
      rr(k,-6,-20,20,14,2);fs(k,woodG(k,-20,-6),INK,1);for(let i=0;i<4;i++){line(k,-4,-18+i*3,30,-18+i*3,'#5a3a22',1.2);poly(k,[30,-19.4+i*3,33,-18+i*3,30,-16.6+i*3],'#cfd6de');}break;}
    case 4:{rr(k,-22,-9,40,18,3);fs(k,darkG(k,-9,9,'#2e3238'),INK,1.4);rr(k,16,-5,36,10,2);fs(k,darkG(k,-5,5,'#3a3e44'),INK,1.1);for(let x=19;x<50;x+=5)circ(k,x,0,1.4,'#111');rr(k,50,-3,12,6,1);fs(k,'#16181c',INK,0.9);
      rr(k,-28,-8,6,16,2);fs(k,'#1a1c20',INK,1);rr(k,-6,9,18,14,2);fs(k,lg(k,0,9,0,23,[[0,'#6a7440'],[1,'#3a4022']]),INK,1);for(let i=0;i<8;i++){rr(k,-4+i*2,4,1.6,6,0.4);fs(k,'#d4a63a');}rr(k,-10,-16,16,7,2);fs(k,'#20242a',INK,0.9);break;}
    case 5:{rr(k,-20,-20,46,40,5);fs(k,lg(k,0,-20,0,20,[[0,'#6a7a4e'],[1,'#30381e']]),INK,1.5);for(let i=0;i<2;i++)for(let j=0;j<2;j++){const y=-10+j*20,x=10+i*0;circ(k,24,y+(i?0:0),7.5,'#141410');k.strokeStyle=INK;k.lineWidth=1;k.stroke();circ(k,24,y,4.6,lg(k,0,y-5,0,y+5,[[0,'#e8e8e8'],[1,'#888']]));poly(k,[24,y-4.6,30,y,24,y+4.6],'#d83a2a');}
      k.fillStyle='#f5d020';k.fillRect(-18,-3,30,6);k.fillStyle='#1a1a1a';for(let i=0;i<5;i++)k.fillRect(-16+i*6,-3,3,6);break;}
    case 6:{rr(k,-24,-11,40,22,6);fs(k,lg(k,0,-11,0,11,[[0,'#56607a'],[1,'#1e242e']]),INK,1.4);rr(k,12,-12,62,6,1.5);fs(k,'#1a1e26',INK,1.1);rr(k,12,6,62,6,1.5);fs(k,'#1a1e26',INK,1.1);for(let i=0;i<5;i++){rr(k,16+i*11,-14,4,28,1.2);fs(k,lg(k,0,-14,0,14,[[0,'#f0b070'],[1,'#8a4a18']]),INK,0.7);}
      k.save();k.shadowColor='#4cc9ff';k.shadowBlur=10;k.fillStyle='#4cc9ff';k.fillRect(14,-1.6,58,3.2);circ(k,-6,0,5,'#4cc9ff');k.restore();break;}
    default:{rr(k,-24,-13,40,26,12);fs(k,lg(k,0,-13,0,13,[[0,'#ffffff'],[1,'#a9b6c5']]),INK,1.4);poly(k,[14,-10,64,-4,68,0,64,4,14,10],lg(k,0,-10,0,10,[[0,'#ffffff'],[1,'#b8c4d2']]),INK,1.3);
      for(let i=0;i<3;i++){k.beginPath();k.ellipse(28+i*12,0,2.6,9-i*1.6,0,0,Math.PI*2);k.strokeStyle='#8a97a8';k.lineWidth=1.4;k.stroke();}
      k.save();k.shadowColor='#c58bff';k.shadowBlur=12;k.fillStyle='#c58bff';k.fillRect(16,-1.6,50,3.2);circ(k,-4,0,6,'#c58bff');k.restore();circ(k,-4,0,2.4,'#fff');}
  }
}
const GUN_MUZ=[14,16,30,34,62,30,74,68];
function drawMountedGun(c,tier,x,y,ang,t,recoil,sc,ready){
  c.save();c.translate(x,y);if(sc)c.scale(sc,sc);
  // pedestal
  c.save();rr(c,-14,0,28,12,3);fs(c,lg(c,0,0,0,12,[[0,['#8a6a40','#9a6a3a','#6a6e74','#8a8e94','#5a5e64','#4a5236','#3a4250','#e6ebf2'][tier]],[1,'#2a2420']]),INK,1.3);circ(c,0,0,6.5,lg(c,0,-6,0,6,[[0,'#9aa0a8'],[1,'#3a3e44']]));c.strokeStyle=INK;c.lineWidth=1.1;c.stroke();c.restore();
  c.rotate(ang);c.translate(-recoil*7,0);
  part(c,'gun'+tier,110,64,34,32,k=>gunStatic(k,tier));
  if(tier===0){const pull=(1-recoil)*(ready?1:0.4);const px=-6-pull*8;line(c,12,-10,px,0,'#3a2a1a',1.6);line(c,12,10,px,0,'#3a2a1a',1.6);ell(c,px,0,3.2,3.6,'#6a4a2a');if(ready||recoil<0.3)circ(c,px-0.5,0,2.8,lg(c,0,-3,0,3,[[0,'#c3c6ca'],[1,'#5c6066']]));}
  if(tier===1){const pull=ready?1:0.3;const px=-2-pull*12;line(c,10,-29,px,0,'#efe9da',0.9);line(c,10,29,px,0,'#efe9da',0.9);if(ready){line(c,px,0,26,0,'#8a5a30',1.8);poly(c,[26,-2.6,33,0,26,2.6],'#9aa0a6',INK,0.6);}}
  if(tier===2||tier===3){const st=tier===3;if(ready){line(c,st?-2:-6,0,st?34:30,0,'#5a3a22',2.6);poly(c,[st?34:30,-3,st?40:36,0,st?34:30,3],'#cfd6de',INK,0.6);}line(c,st?28:22,-(st?32:28),st?-2:-6,0,'#ddd',1.1);line(c,st?28:22,(st?32:28),st?-2:-6,0,'#ddd',1.1);}
  if(tier===5&&ready){glow(c,30,-10,5,'#ff6a2a',0.6);glow(c,30,10,5,'#ff6a2a',0.6);}
  if(tier>=6){const pl=0.5+Math.sin(t*6)*0.3+(ready?0.3:0);glow(c,tier===6?-6:-4,0,12,tier===6?'#4cc9ff':'#c58bff',pl);}
  if(recoil>0.6){const m=GUN_MUZ[tier];if(tier>=4){glow(c,m,0,tier>=6?30:22,tier===6?'#4cc9ff':tier===7?'#c58bff':'#ffb02e',recoil);if(tier===4||tier===5){poly(c,[m,-6,m+18,0,m,6,m+5,0],'#ffd35a');poly(c,[m,-2.4,m+12,0,m,2.4],'#fff');}}}
  c.restore();
}

// ---------- backgrounds ----------
const BGS=[
  {sky:['#5fb8f0','#a8dcf8','#fff0c8'],sun:'#fff6c8',far:['#8fb0c8','#6a8aa4'],snow:true,mid:'pines',midc:['#5a9a4a','#2e5e2a'],near:'#4a8a3a',gr:['#8a6a40','#5a4228'],tuft:'#4f8f3a'},
  {sky:['#f08a4a','#ffc078','#ffe6b8'],sun:'#fff2c0',far:['#d49a6a','#a8704a'],mid:'mesas',midc:['#c4723a','#8a4a22'],near:'#a8643a',gr:['#a8703a','#6a4220'],tuft:'#8a7a3a'},
  {sky:['#6aa4d0','#b8d4e8','#f6dca8'],sun:'#ffffff',far:['#8a9a7a','#5e6e52'],mid:'autumn',midc:['#7a6a3a','#4a3a1e'],near:'#6a5228',gr:['#6a4a2a','#40281a'],tuft:'#a07a30'},
  {sky:['#2a1e3a','#8a3a4a','#f0804a'],sun:'#ffb070',far:['#5a3a4a','#3a2430'],mid:'dead',midc:['#4a3030','#2a1a1a'],near:'#3a2826',gr:['#4a3a30','#2a201a'],tuft:'#5a4a30'},
  {sky:['#060a18','#14203a','#2e3e62'],sun:'#e8eef8',moon:true,far:['#1e2840','#141c30'],mid:'city',midc:['#1c2436','#10161f'],near:'#1a1f2a',gr:['#36363c','#1c1c20'],tuft:null,stars:true},
  {sky:['#1a1006','#5a3a10','#c8902a'],sun:'#fff0a0',far:['#4a3410','#2e200a'],mid:'gold',midc:['#5a4214','#2e2208'],near:'#3e2e10',gr:['#4a3818','#241a0a'],tuft:null,stars:true},
];
function ridgePts(r,base,amp,step,rough){const pts=[];let ph1=r()*6,ph2=r()*6;for(let x=-20;x<=WORLD_W+40;x+=step){pts.push([x,base-amp*(0.5+0.3*Math.sin(x*0.006+ph1)+0.2*Math.sin(x*0.017+ph2))-r()*rough]);}return pts;}
function fillRidge(c,pts,fill,stroke){c.beginPath();c.moveTo(-20,GROUND+2);pts.forEach(p=>c.lineTo(p[0],p[1]));c.lineTo(WORLD_W+40,GROUND+2);c.closePath();c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=1.2;c.stroke();}}
function pine(c,x,y,h,col){line(c,x,y,x,y-h*0.25,'#3a2a1a',h*0.08);for(let i=0;i<3;i++){const yy=y-h*0.2-i*h*0.25,w=h*(0.36-i*0.08);poly(c,[x-w,yy,x,yy-h*0.42,x+w,yy],lg(c,x-w,0,x+w,0,[[0,shade(col,-0.25)],[0.6,col],[1,shade(col,0.15)]]));}}
function leafTree(c,x,y,h,cols,r){line(c,x,y,x,y-h*0.5,'#4a3020',h*0.09);for(let i=0;i<6;i++){circ(c,x+(r()-0.5)*h*0.55,y-h*0.55-(r())*h*0.4,h*(0.18+r()*0.1),cols[i%cols.length]);}}
function deadTree(c,x,y,h){const br=(x1,y1,a,l,d)=>{if(d>4||l<3)return;const x2=x1+Math.cos(a)*l,y2=y1+Math.sin(a)*l;line(c,x1,y1,x2,y2,'#1e1416',Math.max(0.8,4-d));br(x2,y2,a-0.45,l*0.7,d+1);br(x2,y2,a+0.4,l*0.66,d+1);};br(x,y,-Math.PI/2,h*0.42,0);}
function renderBackground(bi,seed,k){
  k=k||1;const W=WORLD_W,TOP=H-1200;const cv=document.createElement('canvas');cv.width=W*k;cv.height=1200*k;const c=cv.getContext('2d');c.scale(k,k);c.translate(0,-TOP);const B=BGS[bi];const r=srand(seed||7);
  c.fillStyle=lg(c,0,TOP,0,GROUND,[[0,shade(B.sky[0],-0.25)],[0.45,B.sky[0]],[0.75,B.sky[1]],[1,B.sky[2]]]);c.fillRect(0,TOP,W,1200);
  if(B.stars)for(let i=0;i<420;i++){c.fillStyle=`rgba(255,255,255,${r()*0.8})`;const s=r()<0.1?2:1.2;c.fillRect(r()*W,TOP+r()*900,s,s);}
  const SX=1500;c.fillStyle=rg(c,SX,90,10,SX,90,300,[[0,rgba(B.sun,0.55)],[1,rgba(B.sun,0)]]);c.fillRect(SX-320,-230,640,640);
  circ(c,SX,90,B.moon?40:52,B.sun);if(B.moon){circ(c,SX-14,82,7,'rgba(160,170,190,0.4)');circ(c,SX+12,104,5,'rgba(160,170,190,0.4)');}
  // far range
  const far=ridgePts(r,330,150,22,14);fillRidge(c,far,lg(c,0,170,0,GROUND,[[0,B.far[0]],[1,B.far[1]]]));
  if(B.snow){c.save();c.beginPath();c.moveTo(-20,GROUND);far.forEach(p=>c.lineTo(p[0],p[1]));c.lineTo(W+40,GROUND);c.closePath();c.clip();c.fillStyle='rgba(255,255,255,0.85)';far.forEach(p=>{if(p[1]<230){c.beginPath();c.moveTo(p[0]-22,p[1]+22);c.lineTo(p[0],p[1]);c.lineTo(p[0]+22,p[1]+24);c.lineTo(p[0]+8,p[1]+16);c.lineTo(p[0]-6,p[1]+20);c.fill();}});c.restore();}
  c.fillStyle=lg(c,0,250,0,GROUND,[[0,'rgba(255,255,255,0)'],[1,rgba(B.sky[2],0.45)]]);c.fillRect(0,250,W,GROUND-250);
  // mid layer
  const mid=ridgePts(r,410,70,30,8);
  if(B.mid==='mesas'){for(let i=0;i<14;i++){const x=r()*W,w=80+r()*140,h=70+r()*90,top=GROUND-50-h;c.beginPath();c.moveTo(x-w/2-20,GROUND);c.lineTo(x-w/2,top);c.lineTo(x+w/2,top);c.lineTo(x+w/2+20,GROUND);c.closePath();c.fillStyle=lg(c,0,top,0,GROUND,[[0,B.midc[0]],[1,B.midc[1]]]);c.fill();c.save();c.clip();for(let y=top+8;y<GROUND;y+=10){c.fillStyle=`rgba(${r()<0.5?'255,220,180':'90,40,20'},0.18)`;c.fillRect(x-w,y,w*2,4);}c.restore();}fillRidge(c,mid,lg(c,0,360,0,GROUND,[[0,shade(B.midc[0],-0.1)],[1,B.midc[1]]]));}
  else fillRidge(c,mid,lg(c,0,340,0,GROUND,[[0,B.midc[0]],[1,B.midc[1]]]));
  if(B.mid==='pines'){for(let i=0;i<140;i++){const x=r()*W;const yy=mid[Math.max(0,Math.min(mid.length-1,Math.round((x+20)/30)))][1]+10+r()*40;pine(c,x,yy,30+r()*40,shade('#2e6a34',r()*0.3-0.15));}}
  if(B.mid==='autumn'){for(let i=0;i<92;i++){const x=r()*W;const yy=mid[Math.max(0,Math.min(mid.length-1,Math.round((x+20)/30)))][1]+12+r()*40;leafTree(c,x,yy,34+r()*36,['#d8701e','#b8441a','#e8a42a','#9a3a14'],r);}}
  if(B.mid==='dead'){for(let i=0;i<32;i++){const x=r()*W;deadTree(c,x,GROUND-20-r()*50,40+r()*50);}for(let i=0;i<8;i++){const x=100+r()*2300;c.fillStyle='#22161a';c.fillRect(x,GROUND-160,8,160);line(c,x-30,GROUND-150,x+38,GROUND-150,'#22161a',3);line(c,x-26,GROUND-150,x-60,GROUND-120,'#22161a',1);}}
  if(B.mid==='mesas'){for(let i=0;i<20;i++){const x=r()*W,y=GROUND-6-r()*20,h=16+r()*16;rr(c,x-2.5,y-h,5,h,2.5);fs(c,'#3a5a2a');rr(c,x-8,y-h*0.7,5,h*0.35,2.5);fs(c,'#3a5a2a');rr(c,x+3,y-h*0.6,5,h*0.3,2.5);fs(c,'#3a5a2a');}}
  if(B.mid==='city'||B.mid==='gold'){const gold=B.mid==='gold';for(let x=-10;x<W;){const w=40+r()*50,h=90+r()*230;const top=GROUND-30-h;
      c.fillStyle=lg(c,x,0,x+w,0,[[0,shade(B.midc[0],0.15)],[1,B.midc[1]]]);if(gold&&r()<0.4){c.beginPath();c.moveTo(x,GROUND);c.lineTo(x,top+20);c.lineTo(x+w/2,top);c.lineTo(x+w,top+20);c.lineTo(x+w,GROUND);c.fill();}else c.fillRect(x,top,w,h+40);
      for(let yy=top+10;yy<GROUND-10;yy+=12)for(let xx=x+5;xx<x+w-6;xx+=9){if(r()<(gold?0.55:0.4)){c.fillStyle=gold?`rgba(255,${200+r()*40},${100+r()*60},${0.5+r()*0.4})`:`rgba(255,${210+r()*40},${140+r()*60},${0.35+r()*0.5})`;c.fillRect(xx,yy,5,6);}}
      if(r()<0.35){line(c,x+w/2,top,x+w/2,top-24,'#222',1.5);circ(c,x+w/2,top-25,2,'#ff3b30');}
      if(!gold&&r()<0.2){rr(c,x+6,top-16,18,14,2);fs(c,'#2a2e38');}
      if(gold&&r()<0.18){rr(c,x+4,top+30,w-8,22,2);fs(c,'#1a1206','#d8a838',1.4);c.fillStyle='#ffe07a';c.font='bold 16px Georgia,serif';c.fillText('$',x+w/2-5,top+47);}
      x+=w+2+r()*10;}}
  // near layer
  const near=ridgePts(r,GROUND-14,26,24,4);fillRidge(c,near,lg(c,0,GROUND-50,0,GROUND,[[0,B.near],[1,shade(B.near,-0.3)]]));
  for(let i=0;i<52;i++){const x=r()*W,y=GROUND-2-r()*6;ell(c,x,y,8+r()*14,5+r()*6,shade(B.near,(r()-0.5)*0.3));}
  // ground
  c.fillStyle=lg(c,0,GROUND,0,H,[[0,B.gr[0]],[1,B.gr[1]]]);c.fillRect(0,GROUND,W,H-GROUND);
  c.fillStyle='rgba(0,0,0,0.22)';c.fillRect(0,GROUND,W,4);c.fillStyle='rgba(255,255,255,0.08)';c.fillRect(0,GROUND+4,W,2);
  c.fillStyle=lg(c,0,GROUND+6,0,GROUND+40,[[0,'rgba(255,255,255,0.07)'],[1,'rgba(255,255,255,0)']]);c.fillRect(0,GROUND+6,W,34);
  for(let i=0;i<520;i++){const x=r()*W,y=GROUND+8+r()*(H-GROUND-8);ell(c,x,y,1+r()*3.5,0.8+r()*1.6,`rgba(${r()<0.5?'0,0,0':'255,255,255'},${0.06+r()*0.12})`);}
  for(let i=0;i<80;i++){const x=r()*W,y=GROUND+14+r()*(H-GROUND-20);ell(c,x,y,3+r()*5,2+r()*3,shade(B.gr[0],-0.2+r()*0.25));c.strokeStyle='rgba(0,0,0,0.25)';c.lineWidth=0.6;c.stroke();}
  if(B.tuft)for(let i=0;i<440;i++){const x=r()*W,y=GROUND+1+r()*3;for(let j=0;j<3;j++)line(c,x+j*1.6,y,x+j*1.6+(r()-0.5)*4,y-3-r()*5,shade(B.tuft,(r()-0.5)*0.4),0.9);}
  return cv;
}
function cloudPart(c,v,col){part(c,'cloud'+v+col,150,60,75,40,k=>{const r=srand(v*31+3);k.fillStyle=col;for(let i=0;i<7;i++){circ(k,-50+i*16+(r()-0.5)*6,-(4+Math.sin(i/6*Math.PI)*16)+r()*4,12+r()*10);k.fill();}k.fillRect(-58,-8,116,12);k.globalCompositeOperation='source-atop';k.fillStyle='rgba(0,0,0,0.12)';k.fillRect(-75,-2,150,20);});}
