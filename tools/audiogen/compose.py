"""Estewar soundtrack composer: builds multi-track General MIDI arrangements, renders them
through FluidSynth + FluidR3_GM, and cuts sample-accurate seamless loops."""
import mido, subprocess, os, numpy as np, wave, sys
TPB=480; S16=TPB//4
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'out'); os.makedirs(OUT,exist_ok=True)
SF='/usr/share/sounds/sf2/FluidR3_GM.sf2'
NI={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
def nm(s):
    import re;m=re.match(r'^([A-G])([#b]?)(-?\d)$',s);return 12*(int(m[3])+1)+NI[m[1]]+(1 if m[2]=='#' else -1 if m[2]=='b' else 0)
ROOT={'C':48,'C#':49,'D':50,'Eb':51,'E':40,'F':41,'F#':42,'G':43,'Ab':44,'A':45,'Bb':46,'B':47}
def triad(r,q):return [r,r+(3 if q=='m' else 4),r+7]
def mel(rows):
    out=[]
    for bi,r in enumerate(rows):
        tk=r.split()
        for i in range(16):
            x=tk[i]
            if x not in('-','.'):
                d=1
                while i+d<16 and tk[i+d]=='-':d+=1
                out.append((bi*16+i,nm(x),d))
    return out
class Song:
    def __init__(s,bpm,bars):s.bpm=bpm;s.bars=bars;s.tracks={}
    def tr(s,name,ch,prog,vol=100,pan=64,bank=0,rev=60,cho=0):
        if name not in s.tracks:s.tracks[name]={'ch':ch,'prog':prog,'vol':vol,'pan':pan,'bank':bank,'rev':rev,'cho':cho,'ev':[]}
        return s.tracks[name]['ev']
    def note(s,name,step,m,dur,vel=96):
        s.tracks[name]['ev'].append((int(step*S16),m,max(1,int(dur*S16)),max(1,min(127,int(vel)))))
    def save(s,path,reps=1,tail_bars=2):
        mf=mido.MidiFile(ticks_per_beat=TPB)
        meta=mido.MidiTrack();mf.tracks.append(meta);meta.append(mido.MetaMessage('set_tempo',tempo=mido.bpm2tempo(s.bpm)))
        L=s.bars*16*S16
        for name,t in s.tracks.items():
            tr=mido.MidiTrack();mf.tracks.append(tr);ch=t['ch']
            msgs=[(0,mido.Message('control_change',channel=ch,control=0,value=t['bank'])),(0,mido.Message('program_change',channel=ch,program=t['prog'])),
                  (0,mido.Message('control_change',channel=ch,control=7,value=t['vol'])),(0,mido.Message('control_change',channel=ch,control=10,value=t['pan'])),
                  (0,mido.Message('control_change',channel=ch,control=91,value=t['rev'])),(0,mido.Message('control_change',channel=ch,control=93,value=t['cho']))]
            for r in range(reps):
                for (st,m,d,v) in t['ev']:
                    msgs.append((st+r*L,mido.Message('note_on',channel=ch,note=m,velocity=v)))
                    msgs.append((st+r*L+d-4,mido.Message('note_off',channel=ch,note=m,velocity=0)))
            msgs.append((reps*L+tail_bars*16*S16,mido.Message('control_change',channel=ch,control=123,value=0)))
            msgs.sort(key=lambda x:(x[0],0 if x[1].type=='note_off' else 1))
            last=0
            for tm,mg in msgs:tr.append(mg.copy(time=tm-last));last=tm
        mf.save(path)
        return L
def render(mid,wav,gain=0.5):
    subprocess.run(['fluidsynth','-ni','-q','-g',str(gain),'-r','44100','-o','synth.reverb.room-size=0.62','-o','synth.reverb.width=0.9','-o','synth.reverb.level=0.75','-o','synth.chorus.level=1.2','-F',wav,SF,mid],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
def readwav(p):
    with wave.open(p) as w:n=w.getnframes();d=np.frombuffer(w.readframes(n),dtype=np.int16).reshape(-1,w.getnchannels()).astype(np.float32)/32768;return d,w.getframerate()
def writewav(p,d,sr=44100):
    d=np.clip(d,-1,1);i=(d*32767).astype(np.int16)
    with wave.open(p,'wb') as w:w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes(i.tobytes())
def master(d,target=-14.0,peak=0.89):
    # gentle glue compression + loudness normalisation
    rms=np.sqrt(np.mean(d**2))+1e-9;d=d*(10**(target/20)/rms)
    th=0.6;a=np.abs(d);over=a>th;d[over]=np.sign(d[over])*(th+(a[over]-th)/(1+(a[over]-th)*2.5))
    pk=np.max(np.abs(d));d=d*min(1,peak/pk) if pk>0 else d
    return d
def loop_song(song,name,gain=0.5,target=-15.0):
    mid=f'{OUT}/{name}.mid';wav=f'{OUT}/{name}_raw.wav'
    L=song.save(mid,reps=2,tail_bars=2);render(mid,wav,gain)
    d,sr=readwav(wav);sec=(song.bars*4*60/song.bpm);n=int(round(sec*sr))
    seg=d[n:2*n].copy()   # second pass: already carries the first pass's reverb tail -> seamless
    if len(seg)<n:seg=np.pad(seg,((0,n-len(seg)),(0,0)))
    seg=master(seg,target);writewav(f'{OUT}/{name}.wav',seg,sr)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'{OUT}/{name}.wav','-c:a','libvorbis','-q:a','6',f'{OUT}/{name}.ogg'],check=True)
    os.remove(wav);return sec
def oneshot(song,name,gain=0.55,target=-14.0,tail=2.5):
    mid=f'{OUT}/{name}.mid';wav=f'{OUT}/{name}_raw.wav';song.save(mid,reps=1,tail_bars=3);render(mid,wav,gain)
    d,sr=readwav(wav);sec=song.bars*4*60/song.bpm+tail;d=d[:int(sec*sr)]
    nz=np.where(np.abs(d).max(axis=1)>1e-4)[0];d=d[:nz[-1]+1] if len(nz) else d
    f=int(0.4*sr);d[-f:]*=np.linspace(1,0,f)[:,None];d=master(d,target);writewav(f'{OUT}/{name}.wav',d,sr)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'{OUT}/{name}.wav','-c:a','libvorbis','-q:a','6',f'{OUT}/{name}.ogg'],check=True);os.remove(wav)
DRUM=9
K,SN,CLAP,HH,OH,CR,RIDE,TL,TM,TH,TAMB,MAR,COWB,SIDE=36,38,39,42,46,49,51,43,47,50,54,70,56,37
