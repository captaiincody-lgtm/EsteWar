// ================= CHARACTERS =================
const SKIN={cody:'#f1c4a4',esteban:'#c98d5c',wes:'#dea67d',zach:'#f4c7a8'};
const OUTFITS_CACHE={};
function limbStyle(t,acc,sk){
  switch(t){
    case 0:return {ua:sk,fa:sk,hand:sk,th:'#a06a38',sh:sk,boot:'#7a4f2a',sole:'#4a2f18',wrap:'#8a5a2e',aw:5.2,lw:6};
    case 1:return {ua:'#e6d3a6',fa:sk,hand:sk,th:sk,sh:sk,boot:'#8a5a30',sole:'#5a3a1e',wrap:'#c8873a',sandal:true,aw:5.2,lw:6};
    case 2:return {ua:'#9aa1aa',fa:'#7a5230',hand:'#6a4626',th:'#5a4432',sh:'#5a4432',boot:'#3d2a1c',sole:'#22170f',aw:5.4,lw:6.2};
    case 3:return {ua:'#cfd7e0',fa:'#b8c3ce',hand:'#8a96a3',th:'#59616b',sh:'#c8d1db',boot:'#9aa6b2',sole:'#4a525c',plate:true,aw:5.8,lw:6.4};
    case 4:return {ua:shade(acc,-0.22),fa:shade(acc,-0.22),hand:sk,th:'#3d5d8e',sh:'#35527e',boot:'#f4f4f4',sole:'#c9c9c9',aw:5.6,lw:6.2};
    case 5:return {ua:'#5f6f3f',fa:'#5a6a3a',hand:'#26262a',th:'#56653a',sh:'#4f5d35',boot:'#2a2622',sole:'#111',knee:'#2e3324',aw:5.8,lw:6.4};
    case 6:return {ua:'#3a4250',fa:'#2e3440',hand:'#20242c',th:'#2e3440',sh:'#3a4250',boot:'#1b1f27',sole:'#0e1014',gl:acc,aw:5.8,lw:6.4};
    default:return {ua:'#eef2f7',fa:'#dfe6ee',hand:'#cfd8e3',th:'#e6ecf3',sh:'#eef2f7',boot:'#d7dfe8',sole:'#8a96a3',gl:acc,aw:6,lw:6.6};
  }
}
function torsoPath(k){k.beginPath();k.moveTo(-8.5,1.5);k.quadraticCurveTo(-11,-7,-11.6,-15);k.quadraticCurveTo(-12,-21.5,-6.5,-22.8);k.lineTo(6.5,-22.8);k.quadraticCurveTo(12.2,-21.5,11.6,-15);k.quadraticCurveTo(11,-7,9,1.5);k.quadraticCurveTo(0,3.2,-8.5,1.5);k.closePath();}
function camo(k,base,cols,seed){const r=srand(seed);k.fillStyle=base;k.fillRect(-14,-26,28,34);for(let i=0;i<14;i++){k.fillStyle=cols[i%cols.length];k.beginPath();const x=-13+r()*26,y=-25+r()*30;k.ellipse(x,y,2+r()*3.5,1.2+r()*2,r()*3,0,Math.PI*2);k.fill();}}
function drawTorso(k,cid,tier,acc,sk){
  const skinG=lg(k,-10,-22,10,0,[[0,shade(sk,0.1)],[1,shade(sk,-0.15)]]);
  switch(tier){
    case 0:{
      torsoPath(k);fs(k,skinG,INK,1.4);
      k.beginPath();k.moveTo(-11.8,-12);k.lineTo(4,-23.2);k.quadraticCurveTo(12.4,-21.5,11.6,-15);k.quadraticCurveTo(11.2,-6,10.5,1);
      for(let i=0;i<9;i++){k.lineTo(10.5-i*2.4,i%2?5.5:2.2);}k.lineTo(-9.5,3.5);k.quadraticCurveTo(-11.2,-5,-11.8,-12);k.closePath();
      fs(k,lg(k,-10,-20,10,4,[[0,'#cf9558'],[0.6,'#a8723e'],[1,'#7e5228']]));
      k.save();k.clip();const r=srand(7+cid.length);for(let i=0;i<12;i++){const x=-9+r()*19,y=-20+r()*22;ell(k,x,y,1.9+r(),1.3+r()*0.6,'#5a3618',r()*3);ell(k,x+0.4,y-0.3,0.8,0.5,'#d8a466');}
      k.strokeStyle='rgba(90,54,24,0.6)';k.lineWidth=0.6;for(let i=0;i<26;i++){const x=-10+r()*21,y=-20+r()*24;k.beginPath();k.moveTo(x,y);k.lineTo(x+0.6,y+2);k.stroke();}k.restore();
      k.stroke();k.strokeStyle=INK;k.lineWidth=1.3;k.stroke();
      // necklace
      k.beginPath();k.moveTo(-6,-22.5);k.quadraticCurveTo(0,-15.5,6,-22.5);k.strokeStyle='#5a3a1e';k.lineWidth=0.9;k.stroke();
      for(let i=-2;i<=2;i++){const x=i*2.3,y=-17.6-Math.abs(i)*1.1;poly(k,[x-0.8,y,x+0.8,y,x,y+2.6],'#f3ecd6',INK,0.5);}
      circ(k,0,-17.2,1.3,acc);k.strokeStyle=INK;k.lineWidth=0.5;k.stroke();
      break;}
    case 1:{
      torsoPath(k);fs(k,lg(k,-11,-22,11,2,[[0,'#f3e4bf'],[1,'#c9b383']]));
      poly(k,[-3.5,-22.8,3.5,-22.8,0,-16.5],skinG);
      k.strokeStyle='rgba(120,95,55,0.45)';k.lineWidth=0.7;for(const x of [-6,-2,5,8]){k.beginPath();k.moveTo(x,-15);k.quadraticCurveTo(x+1,-10,x,-6);k.stroke();}
      poly(k,[7,-22.8,11.3,-19,-6.5,0.5,-9.8,-3],lg(k,0,-20,0,0,[[0,shade(acc,0.15)],[1,shade(acc,-0.3)]]),INK,0.8);
      k.beginPath();k.moveTo(-10,-2);k.lineTo(10,-2);k.lineTo(11.5,5.5);k.lineTo(-11.5,5.5);k.closePath();fs(k,lg(k,0,-2,0,6,[[0,'#ddc89a'],[1,'#b89e6e']]),INK,1);
      k.strokeStyle='rgba(120,95,55,0.5)';for(const x of [-7,-3,1,5,9]){k.beginPath();k.moveTo(x,-1);k.lineTo(x*1.1,5);k.stroke();}
      metal(k,-10.2,-6.5,20.4,4.2,1.5,'#c8873a',0.8);circ(k,1,-4.4,2.3,lg(k,0,-7,0,-2,[[0,'#ffd88a'],[1,'#9a5a18']]));k.strokeStyle=INK;k.lineWidth=0.6;k.stroke();
      torsoPath(k);k.strokeStyle=INK;k.lineWidth=1.4;k.stroke();
      break;}
    case 2:{
      torsoPath(k);fs(k,lg(k,-10,-22,10,2,[[0,'#c3c9d0'],[1,'#6e757e']]));
      k.save();torsoPath(k);k.clip();k.strokeStyle='rgba(40,44,52,0.55)';k.lineWidth=0.5;for(let y=-23;y<3;y+=1.6)for(let x=-12;x<12;x+=1.8){k.beginPath();k.arc(x+((y+23)/1.6%2?0.9:0),y,0.8,0,Math.PI);k.stroke();}k.restore();
      const lea=lg(k,-11,-22,11,2,[[0,'#9a6a40'],[1,'#5e3c20']]);
      poly(k,[-11.6,-15,-6.5,-22.8,-1.2,-22.6,-2.2,0.5,-8.5,1.5],lea,INK,1);poly(k,[2.8,-22.6,6.5,-22.8,11.6,-15,9,1.5,2.4,0.8],lea,INK,1);
      k.setLineDash([1,1]);k.strokeStyle='#d8b080';k.lineWidth=0.5;k.beginPath();k.moveTo(-2.9,-21);k.lineTo(-3.8,-1);k.moveTo(4.1,-21);k.lineTo(3.9,-1);k.stroke();k.setLineDash([]);
      metal(k,-10,-6,20,3.6,1,'#4a3020',0.8);rr(k,-0.5,-6.4,4,4.4,0.8);fs(k,null,'#a8b0b8',1);
      k.beginPath();k.ellipse(0.5,-22.3,7,2.6,0,0,Math.PI*2);fs(k,lg(k,0,-25,0,-20,[[0,shade(acc,0.2)],[1,shade(acc,-0.3)]]),INK,0.9);
      poly(k,[-4,-21,-2,-21,-3.4,-13,-5.6,-14],shade(acc,-0.15),INK,0.7);
      break;}
    case 3:{
      torsoPath(k);fs(k,lg(k,-11,-23,9,2,[[0,'#ffffff'],[0.35,'#d3dbe4'],[0.7,'#9aa6b3'],[1,'#6c7784']]));
      line(k,1.2,-21,1.2,-7,'rgba(255,255,255,0.85)',1.1);line(k,2.2,-21,2.2,-7,'rgba(60,70,82,0.5)',0.8);
      k.beginPath();k.moveTo(-10.6,-9);k.quadraticCurveTo(0.5,-6,10.8,-9);k.strokeStyle='#5a6572';k.lineWidth=0.9;k.stroke();
      for(const [x,y] of [[-9.5,-19],[9.5,-19],[-9.8,-10],[10,-10],[-7,-7.5],[8,-7.5]])rivet(k,x,y,0.75);
      k.beginPath();k.ellipse(0.5,-22.2,6.8,2.4,0,0,Math.PI*2);fs(k,lg(k,0,-25,0,-20,[[0,'#f0f4f8'],[1,'#7d8996']]),INK,0.9);
      poly(k,[-3,-5.5,4.6,-5.5,5.4,7,-3.8,7],lg(k,0,-6,0,7,[[0,shade(acc,0.1)],[1,shade(acc,-0.35)]]),INK,0.9);
      line(k,-2.9,-4.5,-3.6,6,'#e6c45a',0.7);line(k,4.4,-4.5,5.1,6,'#e6c45a',0.7);
      metal(k,-10,-6.8,20,3.2,1,'#5a3a22',0.7);rr(k,-0.2,-7.2,3.4,4,0.6);fs(k,'#d8b35a',INK,0.5);
      torsoPath(k);k.strokeStyle=INK;k.lineWidth=1.4;k.stroke();
      break;}
    case 4:{
      torsoPath(k);fs(k,lg(k,-6,-22,6,2,[[0,'#f2f2f2'],[1,'#bdbdbd']]));
      const jc=lg(k,-11,-22,11,2,[[0,shade(acc,0.05)],[0.6,shade(acc,-0.2)],[1,shade(acc,-0.45)]]);
      poly(k,[-11.6,-15,-6.5,-22.8,-2.2,-22.4,-1.4,1.8,-8.5,1.5],jc,INK,1);poly(k,[3.6,-22.4,6.5,-22.8,11.6,-15,9,1.5,3.2,2.1],jc,INK,1);
      poly(k,[-6.5,-22.8,-2.2,-22.4,-3.4,-17.5,-7.5,-19.6],shade(acc,-0.35),INK,0.7);poly(k,[3.6,-22.4,6.5,-22.8,8,-19.6,4.6,-17.5],shade(acc,-0.35),INK,0.7);
      k.setLineDash([0.6,0.6]);line(k,3.3,-17,3.3,1.5,'#d8d8d8',0.8);k.setLineDash([]);
      rr(k,-9,-12,4.6,3.4,0.8);fs(k,shade(acc,-0.3),INK,0.5);
      line(k,-1.2,-19,-1.8,-12,'#eee',0.5);line(k,2,-19,2.4,-12.5,'#eee',0.5);
      rr(k,-9.2,-1.6,18.6,3,1);fs(k,shade(acc,-0.5));
      break;}
    case 5:{
      k.save();torsoPath(k);k.clip();camo(k,'#66764a',['#3f4f2a','#82805a','#4c5a33'],cid.length*13);k.restore();
      torsoPath(k);k.strokeStyle=INK;k.lineWidth=1.3;k.stroke();
      rr(k,-9.8,-20.5,19.6,19.5,3.2);fs(k,lg(k,0,-21,0,-1,[[0,'#5a6340'],[1,'#3a4029']]),INK,1);
      k.strokeStyle='rgba(20,24,14,0.7)';k.lineWidth=0.6;for(const y of [-16,-13,-10]){k.beginPath();k.moveTo(-9,y);k.lineTo(9,y);k.stroke();}
      for(let x=-7;x<=7;x+=3.5){k.beginPath();k.moveTo(x,-17);k.lineTo(x,-9);k.stroke();}
      for(const x of [-8.5,-2.5,3.5]){rr(k,x,-8,5,6,1.2);fs(k,lg(k,0,-8,0,-2,[[0,'#4e5636'],[1,'#30351f']]),INK,0.7);line(k,x+0.6,-6.6,x+4.4,-6.6,'#20241a',0.6);}
      rr(k,-8,-19.5,6,4,0.8);fs(k,'#2a2e20',INK,0.5);k.fillStyle=acc;k.fillRect(-7.2,-18.7,4.4,2.6);
      rr(k,7.5,-21,2.6,7,0.8);fs(k,'#222',INK,0.5);line(k,8.8,-21,9.8,-27,'#111',0.7);
      break;}
    case 6:{
      torsoPath(k);fs(k,lg(k,-11,-22,11,2,[[0,'#3c4452'],[1,'#1f242d']]));
      k.beginPath();k.moveTo(-9,-21);k.lineTo(9,-21);k.lineTo(10.5,-14);k.lineTo(4,-9);k.lineTo(-4,-9);k.lineTo(-10.5,-14);k.closePath();fs(k,lg(k,-9,-21,9,-9,[[0,'#6c7686'],[1,'#3e4654']]),INK,1);
      for(let i=0;i<3;i++){rr(k,-5,-7.5+i*2.8,10.5,2.4,0.8);fs(k,'#4a5260',INK,0.6);}
      k.save();k.shadowColor=acc;k.shadowBlur=5;line(k,-9,-14,-4,-10,acc,0.9);line(k,10,-14,4.5,-10,acc,0.9);circ(k,0.5,-15,2.4,acc);k.restore();circ(k,0.5,-15,1,'#fff');
      torsoPath(k);k.strokeStyle=INK;k.lineWidth=1.3;k.stroke();
      break;}
    default:{
      torsoPath(k);fs(k,lg(k,-11,-22,11,2,[[0,'#ffffff'],[0.6,'#dfe6ee'],[1,'#a9b6c5']]));
      k.beginPath();k.moveTo(-9.5,-21);k.quadraticCurveTo(-4,-23,0.5,-19.5);k.quadraticCurveTo(-1,-12.5,-9.5,-13);k.closePath();fs(k,lg(k,-9,-22,0,-13,[[0,'#ffffff'],[1,'#ccd6e2']]),'#8a97a8',0.7);
      k.beginPath();k.moveTo(10.5,-21);k.quadraticCurveTo(5,-23,1.5,-19.5);k.quadraticCurveTo(3,-12.5,10.5,-13);k.closePath();fs(k,lg(k,10,-22,2,-13,[[0,'#ffffff'],[1,'#ccd6e2']]),'#8a97a8',0.7);
      for(let i=0;i<3;i++){rr(k,-5.5+(i%2)*0.5,-10.5+i*3.3,12,2.8,1.2);fs(k,'#e8eef5','#8a97a8',0.6);}
      k.save();k.shadowColor=acc;k.shadowBlur=8;circ(k,0.5,-17.5,2.8,acc);k.restore();circ(k,0.5,-17.5,1.2,'#fff');k.beginPath();k.arc(0.5,-17.5,3.8,0,Math.PI*2);k.strokeStyle='#8a97a8';k.lineWidth=0.7;k.stroke();
      line(k,-9.5,-2,9.5,-2,acc,0.9);
      torsoPath(k);k.strokeStyle=INK;k.lineWidth=1.4;k.stroke();
    }
  }
}
// ---------- heads ----------
function eyeD(k,x,y,sz,iris,blink,wide){
  const w=3.1*sz,hu=(wide?3.6:2.7)*sz,hd=(wide?2.9:2.1)*sz;
  if(blink){k.beginPath();k.moveTo(x-w,y);k.quadraticCurveTo(x,y+1.4,x+w,y);k.strokeStyle=INK;k.lineWidth=1.3;k.stroke();return;}
  k.beginPath();k.moveTo(x-w,y);k.quadraticCurveTo(x,y-hu,x+w,y);k.quadraticCurveTo(x,y+hd,x-w,y);k.closePath();
  k.fillStyle='#fbf8f3';k.fill();k.save();k.clip();
  circ(k,x+0.6,y+0.15,2.05*sz*(wide?0.9:1),rg(k,x,y-0.6,0.2,x+0.6,y,2.2*sz,[[0,shade(iris,0.45)],[0.6,iris],[1,shade(iris,-0.5)]]));
  circ(k,x+0.7,y+0.2,0.95*sz*(wide?0.8:1),'#0d0a0c');circ(k,x+0.05,y-0.6,0.55*sz,'#fff');
  k.fillStyle='rgba(0,0,0,0.12)';k.fillRect(x-w,y-hu,2*w,hu*0.55);k.restore();
  k.beginPath();k.moveTo(x-w-0.3,y+0.2);k.quadraticCurveTo(x,y-hu-0.3,x+w+0.2,y-0.2);k.strokeStyle=INK;k.lineWidth=1.25;k.stroke();
  k.beginPath();k.moveTo(x-w*0.7,y+hd*0.8);k.quadraticCurveTo(x,y+hd+0.4,x+w*0.7,y+hd*0.7);k.strokeStyle='rgba(60,30,20,0.35)';k.lineWidth=0.5;k.stroke();
}
function brow(k,x,y,len,th,ang,col){k.save();k.translate(x,y);k.rotate(ang);k.beginPath();k.moveTo(-len/2,th*0.3);k.quadraticCurveTo(0,-th*1.1,len/2,-th*0.1);k.quadraticCurveTo(len/2+0.3,th*0.25,len/2-0.6,th*0.45);k.quadraticCurveTo(0,-th*0.1,-len/2,th*0.9);k.closePath();k.fillStyle=col;k.fill();k.restore();}
function texStrokes(k,n,seed,x0,y0,w,h,cols,len,lw,ang){const r=srand(seed);k.lineWidth=lw||0.5;for(let i=0;i<n;i++){const x=x0+r()*w,y=y0+r()*h,a=(ang||1.57)+(r()-0.5)*0.6;k.strokeStyle=cols[i%cols.length];k.beginPath();k.moveTo(x,y);k.lineTo(x+Math.cos(a)*len,y+Math.sin(a)*len);k.stroke();}}
function headShape(k,sk,R,jaw){
  const g=rg(k,-5,-8,1,0,0,R+3,[[0,shade(sk,0.2)],[0.55,sk],[1,shade(sk,-0.22)]]);
  k.lineWidth=2.6;k.strokeStyle=INK;
  k.beginPath();k.ellipse(0,-0.5,R*0.96,R,0,0,Math.PI*2);k.stroke();k.beginPath();k.ellipse(2.5,5.5,R*0.74,R*0.64*jaw,0.15,0,Math.PI*2);k.stroke();
  k.fillStyle=g;k.beginPath();k.ellipse(0,-0.5,R*0.96,R,0,0,Math.PI*2);k.fill();k.beginPath();k.ellipse(2.5,5.5,R*0.74,R*0.64*jaw,0.15,0,Math.PI*2);k.fill();
}
function earD(k,sk){k.beginPath();k.ellipse(-12,2,2.7,3.9,-0.15,0,Math.PI*2);fs(k,lg(k,-14,0,-9,0,[[0,shade(sk,-0.22)],[1,sk]]),INK,1);k.beginPath();k.arc(-11.9,2.1,1.5,-1.2,1.6);k.strokeStyle=shade(sk,-0.35);k.lineWidth=0.8;k.stroke();}
function noseD(k,sk){k.beginPath();k.moveTo(7.2,0.8);k.quadraticCurveTo(10.9,4.4,10.1,5.6);k.quadraticCurveTo(8.8,6.8,6.6,6.1);k.strokeStyle=shade(sk,-0.38);k.lineWidth=1.1;k.stroke();ell(k,8.2,5.4,1,0.55,shade(sk,-0.45));circ(k,9.2,3.2,0.8,'rgba(255,255,255,0.4)');}
function drawHead(k,cid,hg,blink){
  const sk=SKIN[cid],acc=CHAR_BY_ID[cid].color;
  if(cid==='cody'){
    headShape(k,sk,15.8,1.05);earD(k,sk);
    k.save();k.beginPath();k.ellipse(0,-0.5,15.2,15.8,0,0,Math.PI*2);k.clip();
    ell(k,-11,2,5,9,'rgba(120,70,40,0.12)');
    // beard
    k.beginPath();k.moveTo(-10.5,-1.5);k.lineTo(-12,4);k.quadraticCurveTo(-10,16,0.5,19);k.quadraticCurveTo(11,18.5,15,8);k.lineTo(14.5,3);k.quadraticCurveTo(11,5,8,4.6);k.quadraticCurveTo(3,4,-2,5);k.quadraticCurveTo(-7,4,-9,0);k.closePath();
    fs(k,lg(k,0,0,0,19,[[0,'#a36a3a'],[0.6,'#8a5630'],[1,'#6a3e1e']]));k.save();k.clip();
    texStrokes(k,110,11,-12,2,27,16,['rgba(214,160,100,0.45)','rgba(90,50,24,0.4)','rgba(190,130,80,0.4)'],1.3,0.45);k.restore();
    k.restore();
    k.beginPath();k.moveTo(1,6.6);k.quadraticCurveTo(6,3.6,12,6.2);k.quadraticCurveTo(7,7.6,1,7.8);k.closePath();fs(k,'#8a5630');texStrokes(k,14,5,2,5,9,2.5,['#c08a52','#5a3418'],1.2,0.4,1.8);
    k.beginPath();k.moveTo(3,9);k.quadraticCurveTo(6.5,9.6,10,8.8);k.strokeStyle='#8a4a3a';k.lineWidth=1.2;k.stroke();ell(k,6.5,10.1,2.4,0.9,'#d48b7d');
    ell(k,-4,-9.5,6.5,3,'rgba(255,255,255,0.55)',-0.35);ell(k,3.5,-12,2.6,1.1,'rgba(255,255,255,0.4)',-0.1);
    noseD(k,sk);
    eyeD(k,-2.4,-0.6,1,'#7d8c4a',blink);eyeD(k,7.6,-0.6,0.95,'#7d8c4a',blink);
    brow(k,-2.4,-5.4,6.4,1.6,-0.05,'#6b4223');brow(k,7.8,-5.6,5.8,1.5,0.05,'#6b4223');
    // glasses: black browline top, thin rims
    rr(k,-7.6,-4.6,9.6,7.4,1.6);k.fillStyle='rgba(200,225,255,0.16)';k.fill();k.strokeStyle='#3a3a40';k.lineWidth=0.9;k.stroke();
    rr(k,3.4,-4.6,9.6,7.4,1.6);k.fill();k.stroke();
    line(k,-7.4,-4.4,1.8,-4.4,'#111',2.1);line(k,3.6,-4.4,12.8,-4.4,'#111',2.1);
    line(k,2,-2.6,3.4,-2.6,'#3a3a40',1.1);line(k,-7.6,-3.4,-11.5,-1.8,'#111',1.4);
    line(k,-5.5,1.5,-2,-3,'rgba(255,255,255,0.45)',0.8);line(k,5.5,1.5,9,-3,'rgba(255,255,255,0.45)',0.8);
  } else if(cid==='esteban'){
    headShape(k,sk,15,1);earD(k,sk);
    k.save();k.beginPath();k.ellipse(0,-0.5,14.5,15,0,0,Math.PI*2);k.clip();
    k.beginPath();k.moveTo(-16,6);k.lineTo(-13,-2);k.quadraticCurveTo(-11,-6,-8,-7.2);k.lineTo(-4,-7.6);k.lineTo(-1.5,-8.6);k.lineTo(2,-7.4);k.lineTo(5.5,-8.6);k.lineTo(8.5,-7);k.lineTo(11,-7.8);k.lineTo(14,-6);k.lineTo(16,-20);k.lineTo(-16,-20);k.closePath();
    fs(k,lg(k,0,-16,0,-6,[[0,'#2c231e'],[1,'#120e0b']]));k.save();k.clip();
    texStrokes(k,50,3,-13,-16,24,8,['rgba(110,90,75,0.5)','rgba(0,0,0,0.5)'],1.8,0.5,1.0);k.restore();
    poly(k,[-14,-6,-10.6,-6,-11.2,3.5,-13.2,2.6],'#16110d');
    k.restore();
    k.beginPath();k.ellipse(0,-0.5,15,15.5,0,Math.PI*1.05,Math.PI*1.97);k.strokeStyle=INK;k.lineWidth=1.3;k.stroke();
    noseD(k,sk);
    k.beginPath();k.moveTo(2,6.4);k.quadraticCurveTo(6.5,5,11,6.2);k.quadraticCurveTo(6.5,6.9,2,7.2);k.closePath();k.fillStyle='rgba(25,18,14,0.75)';k.fill();
    k.beginPath();k.moveTo(2.6,8.6);k.quadraticCurveTo(6.5,11.6,10.8,8.2);k.quadraticCurveTo(6.5,10,2.6,8.6);fs(k,'#fff');
    k.beginPath();k.moveTo(2.6,8.6);k.quadraticCurveTo(6.5,11.8,10.8,8.2);k.strokeStyle='#6b3424';k.lineWidth=1.1;k.stroke();
    k.beginPath();k.moveTo(4.2,11.6);k.quadraticCurveTo(7,10.9,9.6,11.4);k.lineTo(9,14.6);k.quadraticCurveTo(6.6,15.8,4.6,14.6);k.closePath();fs(k,'#17110d');
    eyeD(k,-2.2,-0.8,1,'#3a2214',blink);eyeD(k,7.6,-0.8,0.95,'#3a2214',blink);
    brow(k,-2.2,-5.2,6.8,1.9,0.04,'#140f0c');brow(k,7.8,-5.4,6,1.8,0,'#140f0c');
  } else if(cid==='wes'){
    headShape(k,sk,15,1);earD(k,sk);
    k.save();k.beginPath();k.ellipse(0,-0.5,14.5,15,0,0,Math.PI*2);k.clip();
    k.beginPath();k.moveTo(-16,7);k.lineTo(-13.5,-2);k.quadraticCurveTo(-11,-8,-7,-9.5);k.quadraticCurveTo(-3,-10,-0.5,-8.2);k.lineTo(2,-10.5);k.quadraticCurveTo(6,-11.4,9,-9.6);k.quadraticCurveTo(12,-9,15,-9.5);k.lineTo(16,-20);k.lineTo(-16,-20);k.closePath();
    fs(k,lg(k,0,-16,0,-8,[[0,'#3a2a20'],[1,'#22160f']]));k.clip();
    k.strokeStyle='rgba(120,95,75,0.7)';k.lineWidth=0.6;for(let i=0;i<7;i++){k.beginPath();k.moveTo(8-i*1.2,-10.5+i*0.2);k.quadraticCurveTo(-2-i,-14,-12,-6+i*0.9);k.stroke();}
    texStrokes(k,18,9,-14,-8,6,9,['rgba(170,160,150,0.8)','rgba(130,120,110,0.7)'],1.6,0.5,1.3);
    k.restore();
    k.beginPath();k.ellipse(0,-0.5,15,15.5,0,Math.PI*1.05,Math.PI*1.97);k.strokeStyle=INK;k.lineWidth=1.3;k.stroke();
    noseD(k,sk);
    k.beginPath();k.moveTo(1.2,6.8);k.quadraticCurveTo(3,4.4,6.6,5.2);k.quadraticCurveTo(10,4.4,12,7);k.quadraticCurveTo(6.6,7.8,1.2,6.8);k.closePath();fs(k,'#2a1d16');
    k.beginPath();k.moveTo(1.4,7);k.lineTo(1.6,12);k.quadraticCurveTo(6.5,18,11.6,12);k.lineTo(11.8,7);k.quadraticCurveTo(13,12.5,9.6,15.6);k.quadraticCurveTo(6.5,17.8,3.4,15.6);k.quadraticCurveTo(0.5,12.5,1.4,7);k.closePath();fs(k,'#2a1d16');
    texStrokes(k,12,4,2,10,9,6,['#8a8078','#5a4a40'],1.2,0.4);
    k.beginPath();k.moveTo(3,8.8);k.quadraticCurveTo(6.6,12.2,10.4,8.6);k.quadraticCurveTo(6.6,10.2,3,8.8);fs(k,'#fff');k.beginPath();k.moveTo(3,8.8);k.quadraticCurveTo(6.6,12.4,10.4,8.6);k.strokeStyle='#6b3424';k.lineWidth=1;k.stroke();
    eyeD(k,-2.2,-0.6,1,'#3a2418',blink);eyeD(k,7.6,-0.6,0.95,'#3a2418',blink);
    k.strokeStyle='rgba(120,70,50,0.4)';k.lineWidth=0.5;for(const d of [-1,1]){k.beginPath();k.moveTo(11.4,-0.5);k.lineTo(13,-0.5+d*1.4);k.stroke();}
    brow(k,-2.2,-5.2,6.6,1.8,0.06,'#22160f');brow(k,7.8,-5.4,6,1.7,-0.04,'#22160f');
  } else { // zach
    headShape(k,sk,15,1.05);earD(k,sk);
    k.save();k.beginPath();k.ellipse(0,-0.5,14.5,15,0,0,Math.PI*2);k.clip();
    k.beginPath();k.moveTo(-16,4);k.lineTo(-14.6,-5);k.quadraticCurveTo(-11,-12.5,-5,-14.8);k.quadraticCurveTo(0,-15.6,4,-14.6);k.quadraticCurveTo(1,-12,-2,-11.4);k.quadraticCurveTo(-5.5,-8.5,-8,-3);k.lineTo(-10,3);k.closePath();
    fs(k,lg(k,0,-15,0,0,[[0,'#e08a44'],[1,'#b45a22']]));k.save();k.clip();texStrokes(k,40,8,-15,-16,20,18,['rgba(250,170,100,0.6)','rgba(140,60,20,0.5)'],1.4,0.5,1);k.restore();
    const r=srand(4);for(let i=0;i<7;i++)circ(k,-3+r()*14,-2+r()*5,0.45,'rgba(180,90,50,0.45)');
    k.beginPath();k.moveTo(-10,-1);k.lineTo(-12,4);k.quadraticCurveTo(-10,17,0.5,19.5);k.quadraticCurveTo(11.5,19,15,8);k.lineTo(14.5,2.5);k.quadraticCurveTo(11,4.5,8,4);k.quadraticCurveTo(3,3.4,-2,4.4);k.quadraticCurveTo(-7,3.6,-8.6,-1);k.closePath();
    fs(k,lg(k,0,0,0,19,[[0,'#cc6a2c'],[1,'#8a4012']]));k.save();k.clip();texStrokes(k,110,13,-12,2,27,16,['rgba(245,160,90,0.5)','rgba(110,45,10,0.45)','rgba(220,130,60,0.45)'],1.4,0.45);k.restore();
    k.restore();
    noseD(k,sk);
    k.beginPath();k.ellipse(6.5,11,4.1,5.2,0,0,Math.PI*2);fs(k,'#4a1518',INK,1);
    k.save();k.clip();k.fillStyle='#fff';k.fillRect(2,5.6,9,2.2);ell(k,6.5,15,3,2,'#c85a5a');k.restore();
    k.beginPath();k.moveTo(1.5,6.2);k.quadraticCurveTo(6.5,3.8,12,6.2);k.quadraticCurveTo(6.5,6,1.5,6.2);fs(k,'#b85e27');
    eyeD(k,-2.2,-1.2,1.05,'#5a7a96',blink,true);eyeD(k,7.8,-1.2,1,'#5a7a96',blink,true);
    brow(k,-2.2,-7.6,6.4,1.5,-0.18,'#c0662a');brow(k,7.9,-7.8,5.8,1.4,0.15,'#c0662a');
  }
  // face detail pass
  k.save();k.beginPath();k.moveTo(4.6,-3.2);k.quadraticCurveTo(6.4,-0.6,7.4,1.4);k.strokeStyle=rgba(shade(sk,-0.4),0.35);k.lineWidth=0.8;k.stroke();
  ell(k,9.8,4.2,1.6,1.1,rgba(shade(sk,0.35),0.5));k.restore();
  k.strokeStyle=rgba('#2a1810',0.55);k.lineWidth=0.5;for(const ex of [-2.4,7.6]){for(let i=0;i<3;i++){k.beginPath();k.moveTo(ex+1.2+i*0.9,-3.1+(cid==='zach'?-0.6:0));k.lineTo(ex+1.6+i*1.1,-4.2+(cid==='zach'?-0.6:0));k.stroke();}}
  ell(k,-6,-6.5,3.4,1.6,rgba('#ffffff',cid==='cody'?0:0.18),-0.3);
  // cheek warmth
  ell(k,6,3.5,3.2,1.8,'rgba(230,110,90,0.12)');
  // headgear by era
  if(hg===5){k.beginPath();k.arc(0,-0.5,16.6,Math.PI*1.08,Math.PI*1.93);k.strokeStyle=INK;k.lineWidth=3.6;k.stroke();k.strokeStyle='#2a2a2e';k.lineWidth=2.4;k.stroke();rr(k,-14,-3.5,6,9,2.4);fs(k,lg(k,-14,-3,-8,5,[[0,'#3a3a40'],[1,'#141416']]),INK,0.9);k.beginPath();k.moveTo(-10.5,5);k.quadraticCurveTo(-4,12,2.5,10.5);k.strokeStyle='#222';k.lineWidth=1.1;k.stroke();circ(k,2.8,10.4,1.2,'#333');}
  if(hg===6){rr(k,-14.2,-4,6.5,9.5,2.4);fs(k,lg(k,-14,-4,-8,5,[[0,'#56606e'],[1,'#2a303a']]),INK,0.9);circ(k,-11,0.7,1.7,acc);k.beginPath();k.moveTo(-10.5,5.5);k.quadraticCurveTo(-3,12,3,10);k.strokeStyle='#39414f';k.lineWidth=1.2;k.stroke();circ(k,3.2,10,1.3,acc);rr(k,9.5,-3.6,6,5,1.2);k.fillStyle=rgba(acc,0.35);k.fill();k.strokeStyle='#39414f';k.lineWidth=0.8;k.stroke();}
  if(hg===7){k.save();k.shadowColor=acc;k.shadowBlur=6;k.beginPath();k.arc(0,-0.5,17.2,Math.PI*1.12,Math.PI*1.9);k.strokeStyle=acc;k.lineWidth=1.6;k.stroke();k.restore();rr(k,-14.2,-4,6.5,9.5,2.6);fs(k,lg(k,-14,-4,-8,5,[[0,'#ffffff'],[1,'#c3cedb']]),'#7a8798',0.8);circ(k,-11,0.7,1.6,acc);}
}

// ---------- weapons (grip at origin, pointing +x) ----------
const WLEN={club:24,mace:24,hammer:28,greatsword:40,spear:44,pike:52,halberd:48,axe:22,khopesh:28,twin:25,sabre:32,revolver:20,pistol:17,rifle:38,lmg:46,minigun:44,shotgun:36,autoshotgun:34,arcshotgun:36,ion:36,huntrifle:44,sniper:54,railgun:56,laserlance:58,gauss:44,plasmarifle:38,plasmacannon:42,crossbow:22,arbalest:24};
const WFG={rifle:20,lmg:22,minigun:10,shotgun:18,autoshotgun:17,arcshotgun:18,ion:18,huntrifle:22,sniper:24,railgun:24,laserlance:26,gauss:20,plasmarifle:18,plasmacannon:16,crossbow:12,arbalest:12};
function woodG(k,y0,y1){return lg(k,0,y0,0,y1,[[0,'#a8723f'],[0.5,'#7a4a24'],[1,'#4e2c14']]);}
function steelG(k,y0,y1){return lg(k,0,y0,0,y1,[[0,'#ffffff'],[0.35,'#cfd6de'],[0.7,'#8c96a2'],[1,'#5a6470']]);}
function darkG(k,y0,y1,b){b=b||'#2c3038';return lg(k,0,y0,0,y1,[[0,shade(b,0.35)],[0.5,b],[1,shade(b,-0.45)]]);}
function grain(k,x0,x1,y0,y1){k.strokeStyle='rgba(50,25,10,0.45)';k.lineWidth=0.35;for(let y=y0+0.6;y<y1;y+=1.1){k.beginPath();k.moveTo(x0,y);k.quadraticCurveTo((x0+x1)/2,y+0.4,x1,y-0.2);k.stroke();}}
function gunBody(k,o){
  // o: {len,h,col,stock,wood,mag,box,drum,scope,rail,barrel,bw,glow,acc,brake,bipod,pump,coils,rails2,cannon}
  const h=o.h||6;
  if(o.stock){k.beginPath();k.moveTo(-1,-h/2+0.5);k.lineTo(-15,-h/2+1);k.lineTo(-16,h/2+2.5);k.lineTo(-11,h/2+2.5);k.lineTo(-2,h/2);k.closePath();fs(k,o.wood?woodG(k,-3,5):darkG(k,-3,5,o.scol||'#25282e'),INK,1);if(o.wood)grain(k,-15,-2,-2,3);}
  if(o.barrel){rr(k,o.len-6,-1.6,o.barrel+6,3.2,1);fs(k,darkG(k,-2,2,'#22252b'),INK,0.9);}
  if(o.brake){rr(k,o.len+o.barrel-1,-2.6,4,5.2,0.8);fs(k,darkG(k,-3,3,'#30343a'),INK,0.8);}
  rr(k,-3,-h/2,o.len,h,1.8);fs(k,o.wood?lg(k,0,-h/2,0,h/2,[[0,'#4a4e56'],[1,'#1c1e22']]):darkG(k,-h/2,h/2,o.col),INK,1.1);
  line(k,-1,-h/2+0.9,o.len-5,-h/2+0.9,'rgba(255,255,255,0.28)',0.8);
  if(o.wood&&o.fore){rr(k,6,-h/2+1,o.len-10,h-1,1.5);fs(k,woodG(k,-3,3),INK,0.8);grain(k,7,o.len-4,-h/2+1.5,h/2-0.5);}
  rr(k,-1.6,h/2-0.8,4.2,7.5,1.6);fs(k,darkG(k,0,8,o.gcol||'#1a1c20'),INK,0.9);
  line(k,1.5,h/2,3.6,h/2+2.6,INK,0.8);
  if(o.mag){k.beginPath();k.moveTo(6,h/2);k.lineTo(11,h/2);k.quadraticCurveTo(12.5,h/2+5,14,h/2+9);k.lineTo(9,h/2+9.5);k.quadraticCurveTo(7.4,h/2+5,6,h/2);k.closePath();fs(k,darkG(k,0,10,'#1e2024'),INK,0.9);}
  if(o.box){rr(k,4,h/2-1,11,9,1.2);fs(k,lg(k,0,0,0,9,[[0,'#6a7440'],[1,'#3a4022']]),INK,0.9);}
  if(o.drum){circ(k,9,h/2+3.5,5.2,darkG(k,-2,9,'#1a1c20'));k.strokeStyle=INK;k.lineWidth=0.9;k.stroke();circ(k,9,h/2+3.5,1.6,'#3a3e46');}
  if(o.pump){rr(k,12,h/2-1,11,3.6,1.2);fs(k,o.wood?woodG(k,0,4):darkG(k,0,4,'#2a2d33'),INK,0.8);for(let x=13.5;x<22;x+=1.6)line(k,x,h/2-0.6,x,h/2+2.2,'rgba(0,0,0,0.35)',0.4);}
  if(o.rail){k.fillStyle='#16181c';for(let x=2;x<o.len-6;x+=2)k.fillRect(x,-h/2-1.2,1.2,1.2);}
  if(o.scope){rr(k,2,-h/2-5.4,17,4.2,2);fs(k,darkG(k,-h/2-5,-h/2-1,'#1a1c20'),INK,0.9);ell(k,19,-h/2-3.3,1.2,2.4,'#4ab0ff');rr(k,6,-h/2-1.6,2,1.6,0.3);fs(k,'#111');rr(k,13,-h/2-1.6,2,1.6,0.3);fs(k,'#111');}
  else if(o.sight){rr(k,4,-h/2-2.6,5,2.6,0.6);fs(k,'#1a1c20',INK,0.6);poly(k,[o.len-5,-h/2,o.len-4,-h/2-2.4,o.len-3,-h/2],'#1a1c20');}
  if(o.bipod){line(k,o.len-2,h/2-1,o.len+3,h/2+10,INK,2);line(k,o.len-2,h/2-1,o.len-6,h/2+10,INK,2);line(k,o.len-2,h/2-1,o.len+3,h/2+10,'#3a3e46',1);line(k,o.len-2,h/2-1,o.len-6,h/2+10,'#3a3e46',1);}
  if(o.coils)for(let i=0;i<4;i++){rr(k,9+i*5,-h/2-1,3,h+2,1);fs(k,lg(k,0,-h,0,h,[[0,'#f0b070'],[1,'#8a4a18']]),INK,0.6);}
  if(o.rails2){rr(k,o.len-6,-4.6,22,2,0.6);fs(k,'#20242c',INK,0.6);rr(k,o.len-6,2.6,22,2,0.6);fs(k,'#20242c',INK,0.6);}
  if(o.glow){k.save();k.shadowColor=o.glow;k.shadowBlur=6;k.fillStyle=o.glow;rr(k,4,-1,o.len-12,2,1);k.fill();if(o.rails2){k.fillRect(o.len-5,-0.8,20,1.6);}if(o.cannon){circ(k,o.len-1,0,4.2,o.glow);}k.restore();}
  if(o.cannon){circ(k,o.len-1,0,7.6,lg(k,0,-8,0,8,[[0,'#ffffff'],[1,'#a9b6c5']]));k.strokeStyle=INK;k.lineWidth=1.1;k.stroke();k.save();k.shadowColor=o.glow;k.shadowBlur=10;circ(k,o.len-1,0,4,o.glow);k.restore();circ(k,o.len-1,0,1.6,'#fff');}
}
function drawWeaponK(k,key,acc,tier){
  switch(key){
    case 'club':{k.beginPath();k.moveTo(-4,-1.8);k.quadraticCurveTo(8,-2.8,17,-3.6);k.lineTo(17,3.4);k.quadraticCurveTo(8,2.6,-4,1.8);k.closePath();fs(k,lg(k,0,-4,0,4,[[0,'#fbf3dc'],[1,'#c9b88e']]),INK,1);
      circ(k,21,-2.5,4.6,'#f3e9cc');k.strokeStyle=INK;k.lineWidth=1;k.stroke();circ(k,21,3,4,'#e8dbb6');k.stroke();ell(k,19.5,-4,1.6,1,'rgba(255,255,255,0.7)');line(k,8,-1,12,0.6,'rgba(120,100,60,0.6)',0.5);
      for(let i=0;i<3;i++)line(k,-3+i*1.6,-2,-3+i*1.6,2,'#6a4a2a',1.1);break;}
    case 'mace':{rr(k,-5,-1.8,22,3.6,1.5);fs(k,woodG(k,-2,2),INK,0.9);grain(k,-4,16,-1.4,1.6);for(let i=0;i<4;i++)line(k,-4+i*1.4,-1.8,-4+i*1.4,1.8,'#3a2414',0.9);
      for(let a=0;a<8;a++){const r=a*Math.PI/4;poly(k,[21+Math.cos(r-0.25)*4.5,Math.sin(r-0.25)*4.5,21+Math.cos(r)*8.4,Math.sin(r)*8.4,21+Math.cos(r+0.25)*4.5,Math.sin(r+0.25)*4.5],lg(k,0,-8,0,8,[[0,'#ffcf7a'],[1,'#8a4e14']]),INK,0.6);}
      circ(k,21,0,5.2,rg(k,19,-2,0.5,21,0,5.4,[[0,'#ffe2a0'],[0.5,'#c8873a'],[1,'#7a4410']]));k.strokeStyle=INK;k.lineWidth=0.9;k.stroke();break;}
    case 'hammer':{rr(k,-6,-1.9,28,3.8,1.4);fs(k,woodG(k,-2,2),INK,0.9);grain(k,-5,20,-1.5,1.7);rr(k,8,-2.4,8,4.8,0.8);fs(k,steelG(k,-2.4,2.4),INK,0.7);
      poly(k,[20,-10,28,-9,28,9,20,10],steelG(k,-10,10),INK,1);poly(k,[20,-6,14,-4,14,4,20,6],steelG(k,-6,6),INK,0.9);line(k,21,-8.5,27,-8,'rgba(255,255,255,0.8)',0.7);break;}
    case 'greatsword':{rr(k,-9,-2,10,4,1.4);fs(k,lg(k,0,-2,0,2,[[0,'#6a4a32'],[1,'#2a1a10']]),INK,0.8);for(let x=-8;x<0;x+=1.5)line(k,x,-2,x+1,2,'#a07a50',0.5);circ(k,-9.5,0,2.6,lg(k,0,-3,0,3,[[0,'#f0d080'],[1,'#8a6020']]));k.strokeStyle=INK;k.lineWidth=0.8;k.stroke();
      rr(k,1,-8,3.4,16,1.4);fs(k,lg(k,0,-8,0,8,[[0,'#f0d080'],[1,'#8a6020']]),INK,0.9);
      poly(k,[4.4,-3.6,36,-2.6,41,0,36,2.6,4.4,3.6],steelG(k,-3.6,3.6),INK,1);line(k,6,0,34,0,'rgba(70,80,95,0.6)',1);line(k,6,-1.6,35,-1.2,'rgba(255,255,255,0.85)',0.6);break;}
    case 'spear':case 'pike':{const L=key==='pike'?40:33;rr(k,-20,-1.5,L+22,3,1.4);fs(k,woodG(k,-1.5,1.5),INK,0.9);grain(k,-19,L,-1,1.2);
      const head=tier===0?['#b6b9bc','#5a5e64']:tier===1?['#ffcf7a','#8a4e14']:['#ffffff','#7a8590'];
      if(tier===0){poly(k,[L-1,-4.2,L+6,-3.4,L+12,0,L+6,3.4,L-1,4.2,L+1,0],lg(k,0,-4,0,4,[[0,head[0]],[1,head[1]]]),INK,1);line(k,L+2,-2.6,L+6,0,'rgba(0,0,0,0.3)',0.5);line(k,L+3,2.4,L+7,0.4,'rgba(0,0,0,0.3)',0.5);}
      else{k.beginPath();k.moveTo(L-1,-3);k.quadraticCurveTo(L+6,-5.4,L+15,0);k.quadraticCurveTo(L+6,5.4,L-1,3);k.closePath();fs(k,lg(k,0,-5,0,5,[[0,head[0]],[1,head[1]]]),INK,1);line(k,L,0,L+12,0,'rgba(0,0,0,0.25)',0.7);}
      for(let i=0;i<3;i++)line(k,L-5+i*1.4,-2,L-5+i*1.4,2,'#4a2e18',1);break;}
    case 'halberd':{rr(k,-20,-1.5,58,3,1.4);fs(k,lg(k,0,-2,0,2,[[0,'#5a4030'],[1,'#2a1a10']]),INK,0.9);
      poly(k,[37,-2.4,50,0,37,2.4],steelG(k,-2.4,2.4),INK,1);
      k.beginPath();k.moveTo(27,-1.5);k.lineTo(35,-1.5);k.lineTo(36,-11);k.quadraticCurveTo(31,-15,26.5,-13);k.quadraticCurveTo(29,-7,27,-1.5);k.closePath();fs(k,steelG(k,-14,0),INK,1);
      poly(k,[26,1.5,30,8,33,1.5],steelG(k,1,8),INK,0.9);rr(k,26,-2.4,10,4.8,0.8);fs(k,'#6c7784',INK,0.7);break;}
    case 'axe':{rr(k,-5,-1.8,26,3.6,1.4);fs(k,woodG(k,-2,2),INK,0.9);grain(k,-4,20,-1.4,1.6);
      k.beginPath();k.moveTo(13,-3);k.lineTo(19,-10);k.quadraticCurveTo(25,-6,25.5,1);k.quadraticCurveTo(24,8,19,10);k.lineTo(13,3);k.closePath();fs(k,lg(k,0,-10,0,10,[[0,'#c3c6ca'],[1,'#5c6066']]),INK,1);
      line(k,17,-6,22,-3,'rgba(0,0,0,0.25)',0.6);line(k,18,4,23,2,'rgba(0,0,0,0.25)',0.6);
      for(let i=0;i<3;i++){line(k,12+i*1.6,-3.4,14+i*1.6,3.4,'#5a3a1e',1.1);}break;}
    case 'khopesh':{rr(k,-5,-1.8,11,3.6,1.4);fs(k,lg(k,0,-2,0,2,[[0,'#3a2a1a'],[1,'#1a100a']]),INK,0.8);
      k.beginPath();k.moveTo(6,-2.4);k.quadraticCurveTo(18,-5,21,4);k.quadraticCurveTo(23,13,31,12);k.quadraticCurveTo(24,19,18.5,9);k.quadraticCurveTo(15.5,2.5,6,2.4);k.closePath();fs(k,lg(k,0,-5,0,18,[[0,'#ffd98a'],[0.5,'#c8873a'],[1,'#7a4410']]),INK,1);line(k,8,-1,18,-2.5,'rgba(255,255,255,0.7)',0.6);break;}
    case 'twin':{rr(k,-5,-1.6,8,3.2,1.2);fs(k,lg(k,0,-2,0,2,[[0,'#4a3a2a'],[1,'#1a120a']]),INK,0.8);rr(k,3,-4.4,2.6,8.8,1);fs(k,'#6c7784',INK,0.7);
      poly(k,[5.6,-2.4,23,-1.8,27,0,23,1.8,5.6,2.4],steelG(k,-2.4,2.4),INK,0.9);line(k,7,-1,23,-0.8,'rgba(255,255,255,0.8)',0.5);break;}
    case 'sabre':{rr(k,-5,-1.8,9,3.6,1.4);fs(k,lg(k,0,-2,0,2,[[0,'#3a2a1a'],[1,'#120a06']]),INK,0.8);k.beginPath();k.moveTo(4,-1);k.quadraticCurveTo(0,7,-5,2);k.strokeStyle='#d8b35a';k.lineWidth=1.4;k.stroke();
      k.beginPath();k.moveTo(4,-2.4);k.quadraticCurveTo(19,-4.2,33,-9.5);k.quadraticCurveTo(24,0.2,4,2.4);k.closePath();fs(k,steelG(k,-9,3),INK,1);line(k,6,-1.6,30,-8,'rgba(255,255,255,0.8)',0.5);break;}
    case 'bow':{k.beginPath();k.moveTo(-2,0);k.quadraticCurveTo(-9,-10,-2,-20);k.quadraticCurveTo(1,-22,3,-21);k.quadraticCurveTo(-6,-12,1,0);k.quadraticCurveTo(-6,12,3,21);k.quadraticCurveTo(1,22,-2,20);k.quadraticCurveTo(-9,10,-2,0);k.closePath();
      fs(k,lg(k,-8,0,3,0,[[0,'#5a3418'],[0.5,'#a8703a'],[1,'#c8873a']]),INK,1);rr(k,-3.4,-3,4.2,6,1.2);fs(k,'#3a2414',INK,0.6);circ(k,2.8,-21,1,'#c8873a');circ(k,2.8,21,1,'#c8873a');break;}
    case 'crossbow':case 'arbalest':{const st=key==='arbalest';
      rr(k,-14,-2.2,36,4.4,1.6);fs(k,woodG(k,-2,2),INK,1);grain(k,-13,20,-1.6,1.8);
      k.beginPath();k.moveTo(15,-0.5);k.quadraticCurveTo(22,-9,16,-(st?17:15));k.moveTo(15,0.5);k.quadraticCurveTo(22,9,16,(st?17:15));k.strokeStyle=INK;k.lineWidth=st?4.8:4.2;k.stroke();k.strokeStyle=st?'#cfd6de':'#8c939b';k.lineWidth=st?3:2.6;k.stroke();
      line(k,16,-(st?17:15),4,0,'#e8e4d8',0.7);line(k,16,(st?17:15),4,0,'#e8e4d8',0.7);
      rr(k,-1,1.6,3.6,6,1);fs(k,'#2a1a10',INK,0.7);if(st){rr(k,20,-3,4,6,1);fs(k,'#6c7784',INK,0.7);}break;}
    case 'revolver':gunBody(k,{len:13,h:6,col:'#5a6068',barrel:8,gcol:'#5a3a22',sight:true});circ(k,6,0,3.4,darkG(k,-3,3,'#6a7078'));k.strokeStyle=INK;k.lineWidth=0.8;k.stroke();for(let i=0;i<3;i++)line(k,4+i*2,-2.6,4+i*2,2.6,'rgba(0,0,0,0.4)',0.5);break;
    case 'pistol':gunBody(k,{len:15,h:5.4,col:'#2a2d33',barrel:3,sight:true});for(let x=1;x<6;x+=1.1)line(k,x,-2.4,x,-0.6,'rgba(0,0,0,0.5)',0.4);break;
    case 'rifle':gunBody(k,{len:30,h:6.4,col:'#2a2d33',stock:true,mag:true,rail:true,sight:true,barrel:8,brake:true});break;
    case 'lmg':gunBody(k,{len:38,h:8,col:'#3a3f47',stock:true,box:true,rail:true,sight:true,barrel:9,brake:true,bipod:true});break;
    case 'minigun':{rr(k,-8,-6,30,12,3);fs(k,darkG(k,-6,6,'#4a4f57'),INK,1.1);rr(k,22,-6.4,5,12.8,1.4);fs(k,darkG(k,-6,6,'#2a2d33'),INK,0.9);rr(k,0,-12,10,5,2);fs(k,'#20242a',INK,0.8);rr(k,4,6,13,10,1.4);fs(k,lg(k,0,6,0,16,[[0,'#6a7440'],[1,'#3a4022']]),INK,0.9);
      for(let i=0;i<10;i++){rr(k,5+i*1.2,15,1,3,0.3);fs(k,'#d4a63a');}break;}
    case 'shotgun':gunBody(k,{len:28,h:6,col:'#2c2f35',stock:true,wood:true,pump:true,barrel:8,sight:true});break;
    case 'autoshotgun':gunBody(k,{len:28,h:7.4,col:'#2a2d33',stock:true,drum:true,rail:true,barrel:6,brake:true,sight:true});break;
    case 'arcshotgun':gunBody(k,{len:29,h:7.4,col:'#34405a',stock:true,drum:true,barrel:7,glow:'#6fe3ff',coils:true,sight:true});break;
    case 'ion':gunBody(k,{len:30,h:8,col:'#e8edf3',scol:'#c3cedb',gcol:'#aab4c0',stock:true,barrel:6,glow:acc,sight:true});break;
    case 'huntrifle':gunBody(k,{len:34,h:5.4,col:'#3b3b3b',stock:true,wood:true,fore:true,scope:true,barrel:10});line(k,4,-2.4,2,-5,'#555',1);circ(k,2,-5.2,0.9,'#777');break;
    case 'sniper':gunBody(k,{len:38,h:6.4,col:'#3a3a2e',scol:'#2a2a22',stock:true,scope:true,barrel:16,brake:true,bipod:true,mag:true});break;
    case 'railgun':gunBody(k,{len:36,h:7.4,col:'#2e3440',stock:true,scope:true,rails2:true,glow:'#4cc9ff'});break;
    case 'laserlance':gunBody(k,{len:44,h:7,col:'#f1f4f8',scol:'#c3cedb',gcol:'#b8c2ce',stock:true,barrel:12,glow:'#ff3355',scope:true});poly(k,[10,3.5,16,9,20,3.5],'#c3cedb',INK,0.7);break;
    case 'gauss':gunBody(k,{len:34,h:7,col:'#3a4452',stock:true,coils:true,barrel:8,glow:'#4cc9ff',sight:true});break;
    case 'plasmarifle':gunBody(k,{len:32,h:8,col:'#e8edf3',scol:'#c3cedb',gcol:'#aab4c0',stock:true,barrel:5,glow:acc,sight:true});circ(k,14,0,3.4,'#cfd8e3');k.save();k.shadowColor=acc;k.shadowBlur=6;circ(k,14,0,2.2,acc);k.restore();break;
    case 'plasmacannon':{rr(k,-10,-7,44,14,6);fs(k,lg(k,0,-7,0,7,[[0,'#ffffff'],[0.6,'#dfe6ee'],[1,'#98a6b6']]),INK,1.2);for(let i=0;i<3;i++){rr(k,4+i*7,-8,3,16,1);fs(k,'#8a97a8',INK,0.6);}
      k.save();k.shadowColor=acc;k.shadowBlur=8;k.fillStyle=acc;rr(k,-4,-1.4,26,2.8,1.4);k.fill();k.restore();gunBody(k,{len:0,h:0,cannon:true,glow:acc});rr(k,-2,6,5,8,2);fs(k,'#aab4c0',INK,0.8);break;}
  }
}
function weaponPart(c,key,acc,tier){
  const big=['spear','pike','halberd'].includes(key);
  part(c,'w_'+key+'_'+acc+'_'+(key==='spear'?tier:''),big?80:88,big?36:50,big?22:20,big?18:25,k=>drawWeaponK(k,key,acc,tier));
}
const CAT={club:'swing',mace:'swing',hammer:'swing',axe:'swing',khopesh:'swing',sabre:'swing',greatsword:'great',twin:'twin',spear:'thrust',pike:'thrust',halberd:'thrust',sling:'sling',bow:'bow',crossbow:'xbow',arbalest:'xbow',pistol:'pistol',revolver:'revolver',lmg:'heavy',minigun:'heavy',plasmacannon:'heavy'};
function kf(p,F){for(let i=1;i<F.length;i++){if(p<=F[i][0]){const a=F[i-1],b=F[i];let u=(p-a[0])/(b[0]-a[0]);u=(b[2]||ease.io)(clamp(u,0,1));const o={};for(const key in a[1])o[key]=lerp(a[1][key],b[1][key],u);return o;}}return Object.assign({},F[F.length-1][1]);}
const SWING_R={h:1.05,w:-1.2,l:0,g:0};
const SWING_F=[[0,SWING_R],[0.3,{h:-2.05,w:-2.85,l:-0.12,g:-0.1},ease.o],[0.46,{h:0.55,w:0.9,l:0.24,g:0.4},ease.i],[0.66,{h:0.78,w:0.55,l:0.15,g:0.3},ease.o],[1,SWING_R,ease.io]];
const THRUST_R={o:0,l:0,g:0};
const THRUST_F=[[0,THRUST_R],[0.32,{o:-6,l:-0.07,g:-0.05},ease.o],[0.47,{o:15,l:0.2,g:0.4},ease.i],[0.7,{o:10,l:0.12,g:0.28},ease.o],[1,THRUST_R,ease.io]];

function boot(c,x,y,ang,L,dark){
  c.save();c.translate(x,y);c.rotate(ang);
  const col=dark?shade(L.boot,-0.18):L.boot;
  c.beginPath();c.moveTo(-3.6,-4.2);c.lineTo(2.6,-4.2);c.quadraticCurveTo(8.2,-2.6,8.6,1);c.lineTo(-3.8,1);c.closePath();
  fs(c,lg(c,0,-4,0,1,[[0,shade(col,0.2)],[1,shade(col,-0.25)]]),INK,1.1);
  rr(c,-4,0.4,13,2,0.8);fs(c,L.sole,INK,0.8);
  if(L.sandal){line(c,-2,-3.5,3,-1,'#5a3a1e',0.8);}
  c.restore();
}
function drawChar(c,cid,tier,x,y,s,a){
  a=a||{};const t=a.t||0,C=CHAR_BY_ID[cid],acc=C.color,sk=SKIN[cid],w=C.weapons[tier],key=w.k,cat=CAT[key]||'gun',L=limbStyle(tier,acc,sk);
  c.save();c.translate(x,y);c.scale(s,s);
  if(a.alpha!=null)c.globalAlpha*=a.alpha;
  const dead=a.dead||0;
  ell(c,1,0.5,15-dead*2+(dead?dead*14:0),3.6,'rgba(0,0,0,0.28)');
  if(dead){const f=ease.back(Math.min(1,dead*2.4));c.translate(-f*4,0);c.rotate(-f*1.42);}
  const walk=!!a.walk&&!dead, ph=t*(a.wf||9.5), br=Math.sin(t*2.4), p=a.atk||0, hit=a.hit||0;
  // ----- arm/weapon pose -----
  let o=null,lean=walk?0.08:0,lg2=0;
  if(cat==='swing'||cat==='great'||cat==='twin'){o=p?kf(p,SWING_F):Object.assign({},SWING_R);lean+=o.l;lg2=o.g;}
  else if(cat==='thrust'){o=p?kf(p,THRUST_F):Object.assign({},THRUST_R);lean+=o.l;lg2=o.g;}
  const rec=(p>0&&p<0.32)?1-ease.o(p/0.32):0;
  if(cat==='gun'||cat==='heavy'||cat==='xbow'||cat==='pistol'||cat==='revolver')lean-=rec*0.06;
  lean-=hit*0.32;
  // ----- legs -----
  const legs=[];let maxE=0;
  for(let i=0;i<2;i++){
    const pp=ph+i*Math.PI;
    let th=walk?Math.sin(pp)*0.55:(i?-0.14-lg2*0.45:0.1+lg2*0.55);
    let kn=walk?Math.max(0,Math.cos(pp))*1.0+0.06:(i?0.08:0.06+lg2*0.4);
    const e=10*Math.cos(th)+10*Math.cos(th-kn)+3.2;maxE=Math.max(maxE,e);legs.push({th,kn});
  }
  const hipY=-maxE+(walk?0:br*0.25), hx=lean*3;
  // ----- body points -----
  const nx=hx+Math.sin(lean)*21, ny=hipY-Math.cos(lean)*21;
  const rot=(px,py,an)=>[px*Math.cos(an)-py*Math.sin(an),px*Math.sin(an)+py*Math.cos(an)];
  let [sfx,sfy]=rot(2.6,4,lean);const SF=[nx+sfx,ny+sfy];let [sbx,sby]=rot(-3.6,4,lean);const SB=[nx+sbx,ny+sby];
  // hands & weapon
  let HF,HB,wA=0,wB=0,HB2=null;
  const swayF=walk?Math.sin(ph)*0.16:br*0.03;
  if(o&&(cat==='swing'||cat==='great'||cat==='twin')){
    const hA=o.h+swayF;HF=[SF[0]+Math.cos(hA)*15.5,SF[1]+Math.sin(hA)*15.5];wA=o.w+swayF*0.5;
    if(cat==='great'){HB=[HF[0]-Math.cos(wA)*4.6,HF[1]-Math.sin(wA)*4.6];}
    else if(cat==='twin'){const ob=p?kf((p+0.2)%1,SWING_F):SWING_R;const hb=ob.h-swayF;HB=[SB[0]+Math.cos(hb)*15.5,SB[1]+Math.sin(hb)*15.5];wB=ob.w;HB2=true;}
    else{const ba=1.72-(walk?Math.sin(ph)*0.5:br*0.04);HB=[SB[0]+Math.cos(ba)*16.5,SB[1]+Math.sin(ba)*16.5];}
  } else if(cat==='thrust'){
    wA=-0.14+(walk?Math.sin(ph*2)*0.03:br*0.01);HF=[SF[0]+9+o.o,SF[1]+4.5];HB=[HF[0]-Math.cos(wA)*12.5,HF[1]-Math.sin(wA)*12.5];
  } else if(cat==='gun'||cat==='xbow'){
    wA=-0.04-rec*0.26+(walk?Math.sin(ph*2)*0.025:br*0.01);HF=[SF[0]+6.4-rec*3.4,SF[1]+7.4];const fg=WFG[key]||14;HB=[HF[0]+Math.cos(wA)*fg,HF[1]+Math.sin(wA)*fg+1.4];
  } else if(cat==='heavy'){
    const j=key==='minigun'&&p>0?Math.sin(t*90)*0.6:0;wA=-0.05-rec*0.09+(walk?Math.sin(ph*2)*0.02:0);HF=[SF[0]+3.6-rec*2+j,SF[1]+11];
    HB=key==='minigun'?[HF[0]+5,HF[1]-7.5]:[HF[0]+Math.cos(wA)*(WFG[key]||14),HF[1]+Math.sin(wA)*(WFG[key]||14)+1];
  } else if(cat==='pistol'||cat==='revolver'){
    wA=-0.05-rec*0.6;const ra=-0.06-rec*0.35;HF=[SF[0]+Math.cos(ra)*(17-rec*3),SF[1]+Math.sin(ra)*(17-rec*3)];
    HB=cat==='pistol'?[HF[0]-1.4,HF[1]+1.8]:[SB[0]+12,SB[1]+5];
  } else if(cat==='bow'){
    HF=[SF[0]+Math.cos(-0.08)*18.5,SF[1]+Math.sin(-0.08)*18.5];const d=p?clamp((p-0.14)/0.7,0,1):0.85;HB=[HF[0]-5-d*12,HF[1]+0.2];a._d=d;
  } else { // sling
    const hA=p?kf(p,[[0,{h:-2.2}],[0.32,{h:0.45},ease.i],[1,{h:-2.2},ease.io]]).h:-2.2+Math.sin(t*3)*0.12;HF=[SF[0]+Math.cos(hA)*15,SF[1]+Math.sin(hA)*15];
    const ba=walk?1.7-Math.sin(ph)*0.45:2.0;HB=[SB[0]+Math.cos(ba)*16,SB[1]+Math.sin(ba)*16];
  }
  // ----- draw -----
  const darkA=shade(L.ua,-0.18),darkF=shade(L.fa,-0.18);
  // back arm
  let [ebx,eby,hbx,hby]=ik(SB[0],SB[1],HB[0],HB[1],9,9.2,1);
  if(HB2){c.save();c.translate(hbx,hby);c.rotate(wB);weaponPart(c,key,acc,tier);c.restore();}
  limb(c,SB[0],SB[1],ebx,eby,hbx,hby,L.aw,L.aw*0.92,darkA,darkF);
  const backHandOnTop=(cat==='gun'||cat==='heavy'||cat==='xbow'||cat==='thrust'||cat==='great'||cat==='pistol');
  if(!backHandOnTop){circ(c,hbx,hby,3.1,shade(L.hand,-0.15));c.strokeStyle=INK;c.lineWidth=1;c.stroke();}
  // legs
  for(const i of [1,0]){
    const {th,kn}=legs[i];const H=[hx+(i?-2:2),hipY];const K=[H[0]+Math.sin(th)*10,H[1]+Math.cos(th)*10];const A=[K[0]+Math.sin(th-kn)*10,K[1]+Math.cos(th-kn)*10];
    const tc=i?shade(L.th,-0.18):L.th,sc=i?shade(L.sh,-0.18):L.sh;
    limb(c,H[0],H[1],K[0],K[1],A[0],A[1],L.lw,L.lw*0.88,tc,sc);
    if(L.knee){circ(c,K[0]+1,K[1],2.6,L.knee);c.strokeStyle=INK;c.lineWidth=0.7;c.stroke();}
    if(L.plate){circ(c,K[0]+0.8,K[1],2.4,'#e8eef4');c.strokeStyle=INK;c.lineWidth=0.7;c.stroke();}
    if(L.gl){line(c,K[0],K[1]+1,A[0],A[1]-2,rgba(L.gl,0.8),0.9);}
    if(L.wrap){line(c,A[0]-2.6,A[1]-2.4,A[0]+2.6,A[1]-2.2,L.wrap,2.4);}
    boot(c,A[0],A[1]+1,walk?(th-kn)*0.35:0,L,!!i);
  }
  // neck + torso + head
  line(c,nx,ny+2,nx+0.6,ny-5,INK,7.6);line(c,nx,ny+2,nx+0.6,ny-5,shade(sk,-0.12),5.4);
  ell(c,nx+1.2,ny-3.6,4.2,1.8,'rgba(60,30,20,0.28)');
  c.save();c.translate(hx,hipY);c.rotate(lean);part(c,`t_${cid}_${tier}`,32,36,16,27,k=>drawTorso(k,cid,tier,acc,sk));c.restore();
  const hb=walk?Math.sin(ph*2)*0.5:br*0.35;
  let [hox,hoy]=rot(1.4,-13.4,lean*0.6);
  c.save();c.translate(nx+hox,ny+hoy+hb);c.rotate(lean*0.4-hit*0.25+(cat==='swing'&&p>0.3&&p<0.6?0.08:0));
  const blink=((t*0.9+cid.length*1.7)%4.2)<0.12;
  part(c,`h_${cid}_${tier>=5?tier:0}_${blink?1:0}`,46,50,23,24,k=>drawHead(k,cid,tier>=5?tier:0,blink));c.restore();
  // shield (revolver)
  if(cat==='revolver'){c.save();c.translate(HB[0]+1,HB[1]-10);part(c,'riotshield',16,40,4,6,k=>{rr(k,-3,-4,11,36,3.4);fs(k,lg(k,-3,0,8,0,[[0,'rgba(40,55,75,0.95)'],[1,'rgba(20,30,45,0.95)']]),INK,1.2);k.fillStyle='rgba(180,220,255,0.35)';k.fillRect(-1,-1,4,10);k.fillStyle='#f5d020';k.fillRect(-3,20,11,2.4);k.fillStyle='#fff';k.font='bold 3.4px sans-serif';k.fillText('RIOT',-1.4,17);});c.restore();
    circ(c,HB[0],HB[1],3,shade(L.hand,-0.15));c.strokeStyle=INK;c.lineWidth=1;c.stroke();}
  // weapon
  if(cat==='bow'){
    c.save();c.translate(HF[0],HF[1]);weaponPart(c,'bow',acc,tier);c.restore();
    const d=a._d;c.beginPath();c.moveTo(HF[0]+2.8,HF[1]-21);c.lineTo(HB[0],HB[1]);c.lineTo(HF[0]+2.8,HF[1]+21);c.strokeStyle='#efe9da';c.lineWidth=0.8;c.stroke();
    if(d>0.05){line(c,HB[0],HB[1],HF[0]+12,HF[1],'#8a5a30',1.3);poly(c,[HF[0]+12,HF[1]-2.2,HF[0]+17,HF[1],HF[0]+12,HF[1]+2.2],'#9aa0a6',INK,0.6);poly(c,[HB[0]+0.5,HB[1],HB[0]+4,HB[1]-2.6,HB[0]+5,HB[1]],acc);poly(c,[HB[0]+0.5,HB[1],HB[0]+4,HB[1]+2.6,HB[0]+5,HB[1]],shade(acc,-0.3));}
  } else if(cat==='sling'){
    const sa=p?(p<0.32?t*30:0):t*13;const rel=p>0.3&&p<0.62;
    const ex=HF[0]+Math.cos(sa)*12,ey2=HF[1]+Math.sin(sa)*5;
    line(c,HF[0],HF[1],ex,ey2,'#8a6a40',1);if(!rel){ell(c,ex,ey2,2.6,2,'#6a4a2a');circ(c,ex,ey2-0.6,2.2,lg(c,0,ey2-3,0,ey2+2,[[0,'#bfc2c6'],[1,'#5c6066']]));}
  } else if(cat!=='great'||true){
    c.save();c.translate(HF[0],HF[1]);c.rotate(wA);weaponPart(c,key,acc,tier);
    if(key==='minigun'){const sp=p>0||a.spin?t*60:t*2;for(let i=0;i<3;i++){const yy=Math.sin(sp+i*2.09)*3.2;const z=Math.cos(sp+i*2.09);rr(c,26,yy-1.1,18,2.2,0.8);fs(c,z>0?'#3a3e46':'#1a1c20',INK,0.5);}rr(c,42,-4.6,3,9.2,1);fs(c,'#2a2d33',INK,0.7);}
    if((cat==='xbow')&&(!p||p>0.55)){line(c,4,0,20,0,'#5a3a22',1.4);poly(c,[20,-1.8,24,0,20,1.8],'#9aa0a6',INK,0.5);}
    c.restore();
  }
  if(backHandOnTop){circ(c,hbx,hby,3.1,shade(L.hand,-0.1));c.strokeStyle=INK;c.lineWidth=1;c.stroke();}
  // front arm
  let [efx,efy,hfx,hfy]=ik(SF[0],SF[1],HF[0],HF[1],9,9.2,1);
  limb(c,SF[0],SF[1],efx,efy,hfx,hfy,L.aw,L.aw*0.92,L.ua,L.fa);
  if(L.wrap&&tier<=1){const ux=(hfx-efx),uy=(hfy-efy),ul=Math.hypot(ux,uy)||1;line(c,hfx-ux/ul*3.5,hfy-uy/ul*3.5,hfx-ux/ul*1.5,hfy-uy/ul*1.5,L.wrap,L.aw+0.6);}
  if(L.plate||tier>=6){ell(c,SF[0]-0.5,SF[1]-0.5,5.2,4,tier===3?lg(c,0,SF[1]-4,0,SF[1]+4,[[0,'#ffffff'],[1,'#8a96a3']]):tier===6?'#4a5260':lg(c,0,SF[1]-4,0,SF[1]+4,[[0,'#ffffff'],[1,'#bac5d2']]),-0.4);c.strokeStyle=INK;c.lineWidth=1;c.stroke();if(tier>=6){line(c,SF[0]-3,SF[1]+1,SF[0]+3,SF[1]-1,rgba(acc,0.9),0.8);}}
  circ(c,hfx,hfy,3.2,L.hand);c.strokeStyle=INK;c.lineWidth=1;c.stroke();
  // muzzle flash
  if(p>0&&p<0.1&&!['swing','great','twin','thrust','bow','sling','xbow'].includes(cat)){
    const ml=WLEN[key]||30,mx=HF[0]+Math.cos(wA)*ml,my=HF[1]+Math.sin(wA)*ml;const en=['plasma','laser','rail'].includes(w.proj);const fc=en?acc:'#ffd35a';
    glow(c,mx,my,14,en?acc:'#ffb02e',1-p*8);c.save();c.translate(mx,my);c.rotate(wA);poly(c,[0,-3.6,9,-1,15,0,9,1,0,3.6,3,0],fc);poly(c,[0,-1.6,7,0,0,1.6],'#fff');c.restore();
  }
  c.restore();
}
