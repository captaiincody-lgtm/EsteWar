import asyncio,base64,json,io,sys,os
import numpy as np, cv2
from PIL import Image
from playwright.async_api import async_playwright
HERE=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,HERE);from light import light
OUT=os.path.join(HERE,'out');os.makedirs(OUT+'/chars',exist_ok=True);os.makedirs(OUT+'/robots',exist_ok=True)
CHARS=['cody','esteban','wes','zach']
def save(durl,path,lit=True):
    arr=np.array(Image.open(io.BytesIO(base64.b64decode(durl.split(',')[1]))).convert('RGBA'))
    if lit:arr=light(arr)
    Image.fromarray(arr).save(path,'WEBP',lossless=True,quality=90,method=4)
    return arr.shape
async def main(which):
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('file://'+os.path.join(HERE,'render.html'));await pg.wait_for_timeout(300)
        meta={}
        if 'chars' in which:
            bb=await pg.evaluate("""(chars)=>{let u=null;for(const cid of chars)for(let t=0;t<8;t++){const b=API.measure(API.charFns(cid,t),760,440,240,400);u=u?[Math.min(u[0],b[0]),Math.min(u[1],b[1]),Math.max(u[2],b[2]),Math.max(u[3],b[3])]:b;}return u;}""",CHARS)
            pad=8;cw=bb[2]-bb[0]+1+2*pad;chh=bb[3]-bb[1]+1+2*pad;ox=240-bb[0]+pad;oy=400-bb[1]+pad
            print('char bbox',bb,'cell',cw,chh,'anchor',ox,oy)
            meta['chars']={'cell':[cw,chh],'anchor':[ox,oy],'cols':8,'scale':2.6,'anims':{'idle':[0,8],'walk':[8,12],'attack':[20,12],'death':[32,10]}}
            for cid in CHARS:
                for t in range(8):
                    d=await pg.evaluate("(a)=>API.sheet(API.charFns(a[0],a[1]),a[2],a[3],a[4],a[5],8).toDataURL('image/png')",[cid,t,cw,chh,ox,oy])
                    shp=save(d,f'{OUT}/chars/{cid}_{t}.webp');print(cid,t,shp,flush=True)
        if 'robots' in which:
            types=await pg.evaluate("Object.keys(ROBOTS)")
            meta['robots']={'cols':8,'scale':2.6,'anims':{'idle':[0,6],'walk':[6,12],'attack':[18,10]},'types':{}}
            for ty in types:
                bb=await pg.evaluate("(t)=>API.measure(API.robotFns(t),900,700,450,640)",ty)
                pad=8;cw=bb[2]-bb[0]+1+2*pad;chh=bb[3]-bb[1]+1+2*pad;ox=450-bb[0]+pad;oy=640-bb[1]+pad
                d=await pg.evaluate("(a)=>API.sheet(API.robotFns(a[0]),a[1],a[2],a[3],a[4],8).toDataURL('image/png')",[ty,cw,chh,ox,oy])
                shp=save(d,f'{OUT}/robots/{ty}.webp');meta['robots']['types'][ty]={'cell':[cw,chh],'anchor':[ox,oy]};print(ty,shp,flush=True)
        old={}
        if os.path.exists(OUT+'/sprites.json'):old=json.load(open(OUT+'/sprites.json'))
        old.update(meta);json.dump(old,open(OUT+'/sprites.json','w'),indent=1)
        print(errs or 'ok');await b.close()
asyncio.run(main(sys.argv[1:] or ['chars','robots']))
