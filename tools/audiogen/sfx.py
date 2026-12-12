"""Estewar SFX: numpy synthesis layered with FluidR3 GM samples, exported to OGG."""
import numpy as np, subprocess, os, sys
from scipy.signal import butter, sosfilt
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from compose import Song, render, readwav, nm, DRUM
SR=44100; OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'out','sfx'); os.makedirs(OUT,exist_ok=True)
rng=np.random.default_rng(3)
def T(d):return np.arange(int(d*SR))/SR
def env(n,a=0.003,decay=None,hold=0.0):
    t=np.arange(n)/SR;e=np.minimum(1,t/max(a,1e-4))
    if decay:e*=np.exp(-np.maximum(0,t-a-hold)/decay)
    return e
def osc(f0,d,f1=None,wave='sine',glide=None):
    n=int(d*SR);t=np.arange(n)/SR
    if f1 is None:f=np.full(n,f0)
    else:g=glide or d;k=np.minimum(1,t/g);f=f0*(f1/f0)**k
    ph=2*np.pi*np.cumsum(f)/SR
    if wave=='sine':return np.sin(ph)
    if wave=='tri':return 2/np.pi*np.arcsin(np.sin(ph))
    if wave=='saw':return 2*((ph/(2*np.pi))%1)-1
    if wave=='square':return np.sign(np.sin(ph))*0.8
def noise(d):return rng.uniform(-1,1,int(d*SR))
def filt(x,kind,f,order=2):
    if kind=='bp':lo,hi=f;sos=butter(order,[lo/(SR/2),min(0.99,hi/(SR/2))],'band',output='sos')
    else:sos=butter(order,min(0.99,f/(SR/2)),{'lp':'low','hp':'high'}[kind],output='sos')
    return sosfilt(sos,x)
def sweep_noise(d,f0,f1,q=1.0):
    # time-varying bandpass via short blocks
    x=noise(d);out=np.zeros_like(x);B=512
    for i in range(0,len(x),B):
        u=i/len(x);fc=f0*(f1/f0)**u;bw=fc/q
        seg=x[max(0,i-B):i+B];y=filt(seg,'bp',(max(30,fc-bw/2),fc+bw/2));out[i:i+B]=y[-len(out[i:i+B]):] if i>0 else y[:len(out[i:i+B])]
    return out
def mix(*parts):
    n=max(len(p) for p in parts);o=np.zeros(n)
    for p in parts:o[:len(p)]+=p
    return o
def at(x,delay):return np.concatenate([np.zeros(int(delay*SR)),x])
_gm_cache={}
def gm(prog,notes,dur=1.2,bank=0,drum=False,vel=110,tail=0.8):
    """Render GM sample(s) via FluidSynth -> mono numpy. notes: list of (time,note,len,vel)"""
    key=(prog,tuple(notes),dur,bank,drum)
    if key in _gm_cache:return _gm_cache[key]
    s=Song(120,max(1,int(np.ceil((dur+tail)/2))))
    ch=DRUM if drum else 0;s.tr('x',ch,prog,127,64,rev=20,bank=0)
    for (t0,n,l,v) in notes:s.note('x',t0*8,n,l*8,v)
    p='/tmp/_gm.mid';w='/tmp/_gm.wav';s.save(p,reps=1,tail_bars=1);render(p,w,0.9)
    d,_=readwav(w);x=d.mean(1)[:int((dur+tail)*SR)];_gm_cache[key]=x;return x
def fin(x,peak=0.9,fade=0.02):
    x=x-np.mean(x[:200]) if len(x)>200 else x
    nz=np.where(np.abs(x)>1e-4)[0];x=x[:nz[-1]+1] if len(nz) else x
    f=min(len(x)//4,int(fade*SR));
    if f>0:x[-f:]*=np.linspace(1,0,f)
    m=np.abs(x).max();return x*(peak/m) if m>0 else x
def save(name,x,peak=0.9):
    x=fin(x,peak);st=np.stack([x,x],1);i=(np.clip(st,-1,1)*32767).astype(np.int16)
    import wave
    p=f'/tmp/{name}.wav'
    with wave.open(p,'wb') as w:w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes(i.tobytes())
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',p,'-ac','1','-c:a','libvorbis','-q:a','5',f'{OUT}/{name}.ogg'],check=True)

def boom(size=1.0):
    d=0.5+0.6*size
    body=filt(noise(d),'lp',1600)*env(int(d*SR),0.002,0.12+0.25*size)
    low=osc(95,d,28,'sine',0.4)*env(int(d*SR),0.002,0.25+0.2*size)
    crack=filt(noise(0.08),'hp',2500)*env(int(0.08*SR),0.001,0.02)
    rumble=filt(noise(d+0.6),'lp',220)*env(int((d+0.6)*SR),0.05,0.5)*0.6*size
    timp=gm(47,[(0,nm('C2'),0.5,127)],0.8)*0.8
    return mix(body*0.9,low*1.1,crack*0.5,rumble,timp*0.6*size)

SFX={}
def sfx(fn):SFX[fn.__name__]=fn;return fn
@sfx
def click():return osc(1100,0.04,700,'sine')*env(int(0.04*SR),0.001,0.012)
@sfx
def buy():return mix(gm(9,[(0,nm('E6'),0.2,110),(0.07,nm('A6'),0.4,115)],0.6)*1.2,filt(noise(0.2),'hp',8000)*env(int(0.2*SR),0.002,0.05)*0.15)
@sfx
def tech():return mix(gm(61,[(0,nm('C5'),0.12,115),(0.09,nm('E5'),0.12,115),(0.18,nm('G5'),0.12,118),(0.27,nm('C6'),0.8,124)],1.4),gm(0,[(0.27,49,1,110)],1.6,drum=True,bank=128)*0.6,gm(47,[(0.27,nm('G2'),0.5,120)],1.0)*0.7)
@sfx
def deny():return osc(200,0.18,120,'square')*env(int(0.18*SR),0.002,0.08)*0.5
@sfx
def start():return mix(gm(47,[(0,nm('A2'),0.6,124)],1.6),gm(60,[(0,nm('A3'),0.9,112),(0,nm('E4'),0.9,108)],1.6)*0.9,gm(0,[(0,49,1,100)],1.6,drum=True,bank=128)*0.5)
@sfx
def deploy():return mix(gm(116,[(0,nm('C3'),0.3,118)],0.5)*0.9,gm(60,[(0.02,nm('G4'),0.18,96)],0.5)*0.45)
@sfx
def swing():
    d=0.2;return sweep_noise(d,700,3200,1.0)*np.sin(np.linspace(0,np.pi,int(d*SR)))**1.5
@sfx
def thud():return mix(osc(130,0.14,52,'sine')*env(int(0.14*SR),0.001,0.05),filt(noise(0.08),'lp',1000)*env(int(0.08*SR),0.001,0.025)*0.7)
@sfx
def clank():return mix(filt(noise(0.08),'bp',(2600,4200))*env(int(0.08*SR),0.001,0.02),osc(1260,0.25,None,'sine')*env(int(0.25*SR),0.001,0.07)*0.35,osc(1830,0.2)*env(int(0.2*SR),0.001,0.05)*0.25,osc(150,0.1,60)*env(int(0.1*SR),0.001,0.03)*0.8)
@sfx
def sling():return mix(sweep_noise(0.25,300,1500,1.2)*np.sin(np.linspace(0,np.pi,int(0.25*SR))),osc(320,0.1,140,'tri')*env(int(0.1*SR),0.002,0.04)*0.5)
@sfx
def bow():return mix(osc(240,0.3,165,'tri',0.25)*env(int(0.3*SR),0.001,0.09),filt(noise(0.1),'bp',(1800,4200))*env(int(0.1*SR),0.001,0.02)*0.5,osc(480,0.15,330)*env(int(0.15*SR),0.001,0.04)*0.25)
@sfx
def bolt():return mix(osc(150,0.25,85,'tri')*env(int(0.25*SR),0.001,0.07),osc(90,0.12,45)*env(int(0.12*SR),0.001,0.04)*0.9,filt(noise(0.06),'bp',(1500,3500))*env(int(0.06*SR),0.001,0.015)*0.6)
@sfx
def ballista():return mix(osc(110,0.45,62,'tri')*env(int(0.45*SR),0.002,0.14),osc(60,0.25,32)*env(int(0.25*SR),0.001,0.08)*1.2,sweep_noise(0.3,500,2600,1.4)*env(int(0.3*SR),0.002,0.09)*0.6)
def gunshot(lp,dec,low,amt=1.0):
    return mix(filt(noise(dec*4),'lp',lp)*env(int(dec*4*SR),0.0005,dec),osc(170,0.12,45)*env(int(0.12*SR),0.0005,0.04)*low,gm(127,[(0,nm('C4'),0.2,120)],0.5)*0.55*amt)
@sfx
def shotS():return gunshot(6000,0.03,0.6,0.5)
@sfx
def shotM():return gunshot(4200,0.045,0.8,0.8)
@sfx
def shotL():return mix(gunshot(3000,0.08,1.1,1.2),filt(noise(0.8),'lp',500)*env(int(0.8*SR),0.01,0.25)*0.25)
@sfx
def shotgun():return mix(gunshot(2600,0.09,1.2,1.4),at(filt(noise(0.05),'bp',(2000,3500))*env(int(0.05*SR),0.001,0.01)*0.4,0.34),at(filt(noise(0.05),'bp',(1500,3000))*env(int(0.05*SR),0.001,0.01)*0.4,0.44))
@sfx
def plasma():return mix(osc(260,0.22,900,'saw',0.14)*env(int(0.22*SR),0.002,0.08)*0.45,osc(130,0.25,55)*env(int(0.25*SR),0.001,0.08)*0.8,filt(noise(0.15),'hp',5000)*env(int(0.15*SR),0.001,0.03)*0.2)
@sfx
def plasmaBig():return mix(osc(170,0.4,1200,'saw',0.25)*env(int(0.4*SR),0.002,0.13)*0.5,osc(85,0.4,36)*env(int(0.4*SR),0.001,0.14)*1.1,filt(noise(0.3),'hp',4000)*env(int(0.3*SR),0.001,0.06)*0.25)
@sfx
def laser():return mix(filt(osc(1600,0.18,260,'square',0.16),'lp',4000)*env(int(0.18*SR),0.001,0.07)*0.5,osc(800,0.18,130,'saw',0.16)*env(int(0.18*SR),0.001,0.06)*0.2)
@sfx
def rlaser():return filt(osc(950,0.2,160,'saw',0.18),'lp',3000)*env(int(0.2*SR),0.001,0.07)*0.6
@sfx
def rail():return mix(filt(osc(2400,0.35,110,'square',0.28),'lp',5000)*env(int(0.35*SR),0.001,0.12)*0.35,filt(noise(0.4),'lp',2600)*env(int(0.4*SR),0.001,0.09)*0.8,osc(80,0.4,30)*env(int(0.4*SR),0.001,0.13)*1.1)
@sfx
def zap():return mix(osc(2400,0.1,1200,'saw')*env(int(0.1*SR),0.001,0.03)*0.4,filt(noise(0.08),'hp',6000)*env(int(0.08*SR),0.001,0.02)*0.5)
@sfx
def mortar():return mix(osc(90,0.4,36)*env(int(0.4*SR),0.001,0.12)*1.2,filt(noise(0.35),'lp',700)*env(int(0.35*SR),0.001,0.09)*0.8,gm(116,[(0,nm('A2'),0.3,120)],0.6)*0.6)
@sfx
def rocket():return mix(sweep_noise(0.7,450,2600,1.3)*env(int(0.7*SR),0.01,0.3)*0.9,osc(70,0.25,40)*env(int(0.25*SR),0.001,0.08))
@sfx
def money():return mix(osc(80,0.3,35)*env(int(0.3*SR),0.001,0.09)*1.1,filt(noise(0.25),'lp',900)*env(int(0.25*SR),0.001,0.07)*0.6,gm(9,[(0.05,nm('C7'),0.15,110),(0.12,nm('E7'),0.4,115)],0.7)*0.7)
@sfx
def explode():return boom(1.0)
@sfx
def explodeBig():return boom(1.9)
@sfx
def ground():return mix(osc(110,0.1,50)*env(int(0.1*SR),0.001,0.03),filt(noise(0.08),'lp',700)*env(int(0.08*SR),0.001,0.025)*0.6)
@sfx
def coin():return gm(9,[(0,nm('B6'),0.08,110),(0.06,nm('E7'),0.35,118)],0.6)
@sfx
def lvl():return mix(gm(8,[(0,nm('C6'),0.1,112),(0.07,nm('E6'),0.1,112),(0.14,nm('G6'),0.1,115),(0.21,nm('C7'),0.6,120)],1.0),gm(46,[(0.21,nm('C5'),0.6,90),(0.21,nm('G5'),0.6,90)],1.0)*0.5)
@sfx
def rdie():return mix(osc(720,0.3,70,'square',0.28)*env(int(0.3*SR),0.002,0.1)*0.3,filt(noise(0.22),'bp',(1200,4000))*env(int(0.22*SR),0.001,0.06)*0.8,osc(110,0.15,45)*env(int(0.15*SR),0.001,0.05)*0.7,*[at(filt(noise(0.05),'bp',(3000,6000))*env(int(0.05*SR),0.001,0.012)*0.5,0.06*i+0.02*rng.random()) for i in range(1,5)])
@sfx
def cdie():return mix(osc(320,0.4,110,'tri',0.32)*env(int(0.4*SR),0.003,0.15)*0.6,osc(120,0.14,50)*env(int(0.14*SR),0.001,0.05),filt(noise(0.1),'lp',800)*env(int(0.1*SR),0.001,0.03)*0.4)
@sfx
def basehit():return mix(osc(78,0.4,32)*env(int(0.4*SR),0.001,0.13)*1.2,filt(noise(0.35),'lp',600)*env(int(0.35*SR),0.001,0.09)*0.9,gm(116,[(0,nm('F2'),0.4,120)],0.6)*0.7)
@sfx
def blink():return mix(osc(400,0.13,1800,'sine')*env(int(0.13*SR),0.002,0.06)*0.6,at(osc(1800,0.13,400,'sine')*env(int(0.13*SR),0.002,0.06)*0.5,0.1),gm(119,[(0,nm('C5'),0.2,90)],0.4)*0.3)
@sfx
def heal():return mix(gm(98,[(0,nm('A5'),0.2,96),(0.08,nm('E6'),0.3,96)],0.6),osc(880,0.25,1320)*env(int(0.25*SR),0.01,0.08)*0.2)
@sfx
def alarm():return np.concatenate([filt(osc(880 if i%2==0 else 660,0.26,None,'square'),'lp',2600)*env(int(0.26*SR),0.005,0.4)*0.6 for i in range(4)])
@sfx
def bossIn():
    return mix(gm(55,[(0,nm('D4'),0.4,127)],1.2)*1.0,gm(47,[(i*0.06,nm('D2'),0.08,70+i*5) for i in range(12)]+[(0.8,nm('D2'),0.8,127)],2.0)*0.9,
               gm(61,[(0.8,nm('D3'),0.3,120),(1.15,nm('D3'),0.15,110),(1.35,nm('F3'),0.3,118),(1.7,nm('A3'),1.0,124)],2.8)*0.9,gm(0,[(0.8,49,1,120)],2.0,drum=True,bank=128)*0.5,
               gm(116,[(0.8,nm('A1'),0.5,127)],1.6)*0.9)
@sfx
def bossDie():return mix(boom(2.2),at(boom(1.6),0.35),gm(61,[(0.6,nm('A4'),0.25,118),(0.9,nm('F4'),0.25,116),(1.2,nm('D4'),1.0,122)],2.4)*0.7,gm(9,[(0.4+i*0.08,nm('C7')+(i%3)*4,0.1,100) for i in range(10)],1.6)*0.5)
@sfx
def overdrive():return alarm()

if __name__=='__main__':
    names=sys.argv[1:] or list(SFX)
    for n in names:save(n,SFX[n]());print(n,end=' ',flush=True)
    print()
