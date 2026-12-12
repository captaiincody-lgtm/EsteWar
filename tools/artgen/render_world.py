import asyncio,base64,json,io,os,sys
import numpy as np
from PIL import Image
from playwright.async_api import async_playwright
HERE=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,HERE);from light import light
O=os.path.join(HERE,'out')
for d in ['bases','guns','fx','bg','ui']:os.makedirs(f'{O}/{d}',exist_ok=True)
def dec(u):return np.array(Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGBA'))
def save(arr,path,lit=False,lossless=True):
    if lit:arr=light(arr,strength=0.8)
    Image.fromarray(arr).save(path,'WEBP',lossless=lossless,quality=92,method=4)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('file://'+os.path.join(HERE,'world.html'));await pg.wait_for_timeout(300)
        meta={'bases':{},'guns':{},'fx':{},'bg':{}}
        S=3.2
        for t in range(8):
            r=await pg.evaluate("(a)=>W2.renderTrim(c=>outpostStatic(c,a[0]),a[1],1000,1100,140,1020)",[t,S]);save(dec(r['url']),f'{O}/bases/outpost_{t}.webp',lit=True);meta['bases'][f'outpost_{t}']={'origin':[r['ox'],r['oy']],'scale':S}
            if t>=6:
                r=await pg.evaluate("(a)=>W2.renderTrim(c=>outpostGlowLines(c,a[0]),a[1],1000,1100,140,1020)",[t,S]);save(dec(r['url']),f'{O}/bases/outpost_{t}_glow.webp');meta['bases'][f'outpost_{t}_glow']={'origin':[r['ox'],r['oy']],'scale':S}
            r=await pg.evaluate("(a)=>{const fns=[];for(let i=0;i<W2.NF;i++)fns.push(c=>W2.outpostLive(c,a[0],i/W2.NF*W2.LOOP));return W2.stripTrim(fns,a[1],1000,1100,140,1020);}",[t,S])
            save(dec(r['url']),f'{O}/bases/outpost_{t}_live.webp');meta['bases'][f'outpost_{t}_live']={'origin':[r['ox'],r['oy']],'scale':S,'frames':r['n'],'fw':r['w'],'fh':r['h'],'fps':W2NF_FPS}
            print('outpost',t,flush=True)
        # factory parts
        for name,js in [('factory',"c=>factoryStatic(c)"),('goldtower',"c=>{const k=c;k.save();k.translate(-10,0);k.restore();part(c,'goldtower',200,350,10,340,k=>{k.beginPath();k.moveTo(6,0);k.lineTo(20,-250);k.lineTo(96,-300);k.lineTo(170,-250);k.lineTo(180,0);k.closePath();fs(k,lg(k,0,0,180,0,[[0,'#7a5410'],[0.3,'#f0c860'],[0.55,'#c99a2a'],[1,'#5a3e06']]),INK,1.8);k.save();k.clip();for(let y=-240;y<-10;y+=16)for(let x=24;x<170;x+=18){rr(k,x,y,13,10,1.4);fs(k,lg(k,0,y,0,y+10,[[0,'#2a3a5a'],[1,'#0a1020']]));k.fillStyle='rgba(255,240,180,0.25)';k.fillRect(x,y,5,10);}k.restore();rr(k,60,-66,70,66,4);fs(k,'#1a1206',INK,1.5);rr(k,52,-74,86,10,3);fs(k,lg(k,0,-74,0,-64,[[0,'#fff3b8'],[1,'#8a6010']]),INK,1.2);line(k,96,-300,96,-336,INK,3);line(k,96,-300,96,-336,'#c9a02a',1.6);});}"),
            ('gear',"c=>{c.beginPath();for(let i=0;i<24;i++){const an=i*Math.PI/12;const r2=i%2?22:26;c.lineTo(Math.cos(an)*r2,Math.sin(an)*r2);}c.closePath();fs(c,lg(c,0,-26,0,26,[[0,'#8a9098'],[1,'#3a3e44']]),INK,1.1);circ(c,0,0,14,'#1a1a1e');}"),
            ('shutter',"c=>{rr(c,0,0,56,84,2);c.fillStyle=lg(c,0,0,0,84,[[0,'#6a7078'],[1,'#3a3e44']]);c.fill();for(let y=0;y<84;y+=6)line(c,0,y,56,y,'rgba(0,0,0,0.35)',1);line(c,0,83,56,83,'#f5d020',2);}"),
            ('saw_eye',"c=>{eyeLive(c,0,0,8,'#ff3b30',0);}"),
            ('dollar',"c=>{c.save();c.shadowColor='#fff3a0';c.shadowBlur=22;c.fillStyle='#fff3a0';c.font='bold 62px Georgia,serif';c.textAlign='center';c.fillText('$',0,0);c.restore();}")]:
            r=await pg.evaluate("(a)=>W2.renderTrim(eval(a[0]),a[1],1400,1300,200,1200)",[js,S]);save(dec(r['url']),f'{O}/bases/{name}.webp',lit=name in('factory','goldtower'));meta['bases'][name]={'origin':[r['ox'],r['oy']],'scale':S};print(name,r['w'],r['h'],flush=True)
        # guns: render at 5 px/unit
        G=5.0
        for t in range(8):
            for ready in (1,0):
                r=await pg.evaluate("(a)=>W2.renderTrim(c=>W2.gunOnly(c,a[0],a[2]),a[1],900,600,300,300)",[t,G,ready]);save(dec(r['url']),f'{O}/guns/gun_{t}_{ready}.webp',lit=True);meta['guns'][f'gun_{t}_{ready}']={'origin':[r['ox'],r['oy']],'scale':G}
            r=await pg.evaluate("(a)=>W2.renderTrim(c=>W2.pedestal(c,a[0]),a[1],400,300,200,100)",[t,G]);save(dec(r['url']),f'{O}/guns/pedestal_{t}.webp',lit=True);meta['guns'][f'pedestal_{t}']={'origin':[r['ox'],r['oy']],'scale':G}
        print('guns',flush=True)
        # fx sprites at 6 px/unit (pointing +x)
        F=6.0
        fx={'rock':"c=>{circ(c,0,0,4.6,lg(c,0,-4,0,4,[[0,'#d0d3d6'],[1,'#5c6066']]));c.strokeStyle=INK;c.lineWidth=1;c.stroke();ell(c,-1.4,-1.6,1.4,0.9,'rgba(255,255,255,0.6)');}",
            'arrow':"c=>{line(c,-16,0,6,0,INK,2.8);line(c,-16,0,6,0,'#9a6a3a',1.6);poly(c,[6,-3.4,13,0,6,3.4],'#c8ced6',INK,0.8);poly(c,[-16,0,-11,-4,-9,0],'#e23b3b');poly(c,[-16,0,-11,4,-9,0],'#a01e1e');}",
            'arrow_gun':"c=>{line(c,-16,0,6,0,INK,2.8);line(c,-16,0,6,0,'#9a6a3a',1.6);poly(c,[6,-3.4,13,0,6,3.4],'#c8ced6',INK,0.8);poly(c,[-16,0,-11,-4,-9,0],'#ffd35a');poly(c,[-16,0,-11,4,-9,0],'#c89a2a');}",
            'bolt':"c=>{line(c,-16,0,6,0,INK,3.6);line(c,-16,0,6,0,'#6a4226',2.2);poly(c,[6,-3.4,13,0,6,3.4],'#c8ced6',INK,0.8);poly(c,[-16,0,-11,-4,-9,0],'#e23b3b');poly(c,[-16,0,-11,4,-9,0],'#a01e1e');}",
            'rocket':"c=>{poly(c,[-14,-2.6,-22,0,-14,2.6],'#fff2a0');rr(c,-11,-3.4,18,6.8,3);fs(c,lg(c,0,-3,0,3,[[0,'#ffffff'],[1,'#8a8a8a']]),INK,1);poly(c,[7,-3.4,13,0,7,3.4],'#d83a2a',INK,0.8);poly(c,[-11,-3.4,-14,-7,-6,-3.4],'#6a6a6a');poly(c,[-11,3.4,-14,7,-6,3.4],'#6a6a6a');}",
            'shell':"c=>{circ(c,0,0,5.6,lg(c,0,-5,0,5,[[0,'#6a6a6a'],[1,'#1a1a1a']]));c.strokeStyle=INK;c.lineWidth=1;c.stroke();ell(c,-1.6,-2,1.6,1,'rgba(255,255,255,0.5)');}",
            'money':"c=>{rr(c,-8,-4.6,16,9.2,1);fs(c,lg(c,0,-4,0,4,[[0,'#7fd07f'],[1,'#2e7d32']]),INK,0.8);c.fillStyle='#1b5e20';c.font='bold 8px sans-serif';c.textAlign='center';c.fillText('$',0,3);}",
            'coin':"c=>drawCoin(c,0,0,16)",
            'cloud0':"c=>cloudPart(c,0,'#ffffff')",'cloud1':"c=>cloudPart(c,1,'#ffffff')",'cloud2':"c=>cloudPart(c,2,'#ffffff')",
            'shield':"c=>{part(c,'riotshield',16,40,4,6,()=>{});}"}
        for name,js in fx.items():
            sc=F if not name.startswith('cloud') else 2.0
            if name=='coin':sc=8.0
            r=await pg.evaluate("(a)=>W2.renderTrim(eval(a[0]),a[1],1200,700,600,350)",[js,sc]);
            if r: save(dec(r['url']),f'{O}/fx/{name}.webp');meta['fx'][name]={'origin':[r['ox'],r['oy']],'scale':sc}
        print('fx',flush=True)
        # backgrounds
        for bi in range(6):
            for layer in ['sky','far','mid','near']:
                u=await pg.evaluate("(a)=>W2.bgLayer(a[0],a[1],1.25).toDataURL('image/png')",[bi,layer])
                arr=dec(u);save(arr,f'{O}/bg/bg{bi}_{layer}.webp',lossless=False);meta['bg'][f'bg{bi}_{layer}']={'size':[arr.shape[1],arr.shape[0]],'scale':1.25 if layer!='sky' else 1}
            print('bg',bi,flush=True)
        old=json.load(open(O+'/sprites.json'));old.update(meta);json.dump(old,open(O+'/sprites.json','w'),indent=1)
        print(errs or 'ok');await b.close()
W2NF_FPS=24/(2*3.14159265/1.25)
asyncio.run(main())
