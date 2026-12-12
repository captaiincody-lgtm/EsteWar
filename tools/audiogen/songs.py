import random,sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from compose import *
random.seed(7)
hv=lambda v,s=8:v+random.randint(-s,s)

BATTLE_CH=[('A','m'),('F',''),('C',''),('G',''),('A','m'),('F',''),('G',''),('E','')]*2
BATTLE_MEL=mel(['A4 - - - E5 - - - D5 - C5 - B4 - C5 -','A4 - - - - - - - F4 - G4 - A4 - C5 -','G4 - - - E5 - - - D5 - C5 - D5 - E5 -','D5 - - - - - - - B4 - - - G4 - - -',
 'A4 - - - E5 - - - A5 - G5 - E5 - D5 -','C5 - - - A4 - - - F5 - E5 - C5 - A4 -','B4 - - - D5 - - - G5 - F5 - D5 - B4 -','G#4 - - - B4 - - - E5 - - - - - - -',
 'E5 - - - A5 - - - C6 - B5 - A5 - G5 -','F5 - - - - - - - E5 - D5 - C5 - A4 -','G5 - - - E5 - - - C5 - D5 - E5 - G5 -','B5 - - - - - - - A5 - G5 - D5 - - -',
 'C6 - - - B5 - - - A5 - G5 - E5 - A5 -','F5 - - - A5 - - - C6 - B5 - A5 - F5 -','D6 - - - B5 - - - G5 - A5 - B5 - D6 -','E6 - - - - - - - B5 - G#5 - E5 - - -'])
BOSS_CH=[('D','m'),('Bb',''),('G','m'),('A',''),('D','m'),('Bb',''),('C',''),('A','')]*2
BOSS_MEL=mel(['D5 - - D5 - - F5 - - E5 - - D5 - C#5 -','D5 - - - - - - - . . . . A4 - Bb4 -','G4 - - G4 - - Bb4 - - A4 - - G4 - F4 -','E4 - - - - - - - C#5 - - - E5 - - -',
 'F5 - - F5 - - A5 - - G5 - - F5 - E5 -','D5 - - - - - - - F5 - E5 - D5 - Bb4 -','C5 - - E5 - - G5 - - F5 - - E5 - C5 -','C#5 - - - - - - - E5 - - - A5 - - -',
 'A5 - - A5 - - G5 - - F5 - - E5 - D5 -','F5 - - - - - - - D5 - - - Bb4 - D5 -','G5 - - G5 - - F5 - - E5 - - D5 - C5 -','C#5 - - - - - - - E5 - - - A4 - - -',
 'D6 - - D6 - - C6 - - A5 - - F5 - A5 -','Bb5 - - - - - - - A5 - G5 - F5 - D5 -','E5 - - G5 - - C6 - - Bb5 - - G5 - E5 -','A5 - - - - - - - C#6 - - - E6 - - -'])
HUB_CH=[('C',''),('G',''),('A','m'),('F','')]*4
HUB_MEL=mel(['E5 - - - G5 - - - C6 - - - G5 - - -','D5 - - - G5 - - - B5 - - - D6 - - -','C6 - - - B5 - - - A5 - - - E5 - - -','F5 - - - E5 - - - D5 - - - C5 - - -',
 'E5 - G5 - C6 - - - D6 - C6 - G5 - - -','B5 - - - - - - - D5 - - - G5 - - -','A5 - G5 - E5 - - - C5 - D5 - E5 - - -','F5 - - - A5 - - - G5 - - - - - - -',
 'G5 - - - E5 - - - C5 - - - E5 - G5 -','B5 - - - G5 - - - D5 - - - B4 - - -','A5 - - - C6 - - - E6 - - - C6 - - -','A5 - - - G5 - - - F5 - - - E5 - - -',
 'E5 - - - G5 - C6 - - - B5 - A5 - G5 -','D5 - - - G5 - B5 - - - A5 - G5 - - -','C6 - B5 - A5 - - - E5 - G5 - A5 - - -','C6 - - - - - - - - - - - - - - -'])

def chords_iter(chs):
    for bar,(r,q) in enumerate(chs):yield bar,ROOT[r],q

def lead(s,name,melody,oct=0,vel=100,legato=0.95,from_bar=0,to_bar=99):
    for st,m,d in melody:
        if from_bar*16<=st<to_bar*16:s.note(name,st,m+oct,d*legato,hv(vel,6))

def battle(era):
    s=Song([132,132,140,124][era],16)
    if era==0:   # tribal
        s.tr('flute',0,75,112,70,70);s.tr('pizz',1,45,92,40);s.tr('bass',2,32,110,64,30);s.tr('taiko',3,116,118,64,40);s.tr('choir',4,52,78,80,90);s.tr('kal',5,108,84,90,60);s.tr('dr',DRUM,0,110,64,30)
        for bar,r,q in chords_iter(BATTLE_CH):
            b=bar*16;ch=triad(r+24,q)
            for i,st in enumerate([0,3,6,8,11,14]):s.note('bass',b+st,r,1.6,hv(104))
            for i in range(8):s.note('pizz',b+i*2,[ch[0],ch[1],ch[2],ch[1]][i%4]+12,1,hv(84))
            for st,v in [(0,124),(3,90),(6,100),(8,120),(11,92),(14,98)]:s.note('taiko',b+st,[45,45,48,45,52,48][[0,3,6,8,11,14].index(st)],2,hv(v))
            for i in range(16):s.note('dr',b+i,MAR,0.5,hv(38 if i%2 else 56,6))
            for st in (4,12):s.note('dr',b+st,TL,1,hv(100))
            if bar%8==7:
                for i,st in enumerate(range(12,16)):s.note('dr',b+st,[TH,TM,TL,TL][i],1,hv(110))
            if bar>=8:
                s.note('choir',b,ch[0]+12,15.5,hv(70));s.note('choir',b,ch[2]+12,15.5,hv(64))
                for i in range(16):s.note('kal',b+i,[ch[0],ch[2],ch[1],ch[2]][i%4]+24,0.8,hv(70 if i%4 else 86))
        lead(s,'flute',BATTLE_MEL)
    elif era==1:  # medieval march
        s.tr('brass',0,61,108,64,60);s.tr('horn',1,60,92,44,70);s.tr('str',2,48,90,84,80);s.tr('harps',3,6,72,96,40);s.tr('cbass',4,43,108,56,50);s.tr('timp',5,47,118,64,50);s.tr('choir',6,52,74,72,90);s.tr('dr',DRUM,0,104,64,40)
        for bar,r,q in chords_iter(BATTLE_CH):
            b=bar*16;ch=triad(r+24,q)
            for n in ch:s.note('str',b,n,15.8,hv(78))
            for i in range(8):s.note('cbass',b+i*2,r,1.7,hv(100))
            for i in range(8):s.note('harps',b+i*2,[ch[0],ch[2],ch[1],ch[2]][i%4]+12,1.2,hv(80))
            for st in (0,8):s.note('timp',b+st,r+12,4,hv(118 if st==0 else 98))
            for st,v in [(4,108),(12,112),(14,72),(15,80)]:s.note('dr',b+st,SN,1,hv(v))
            for i in range(0,16,2):s.note('dr',b+i,HH,0.5,hv(70))
            for st in (0,8):s.note('dr',b+st,K,1,hv(100))
            if bar%4==0:s.note('dr',b,CR,4,hv(96))
            if bar%8==7:
                for st in range(8,16):s.note('dr',b+st,SN,1,hv(70+st*4))
            if bar>=8:
                s.note('choir',b,ch[0]+12,15.5,hv(72));s.note('choir',b,ch[1]+12,15.5,hv(66))
                for st,m,d in [(0,ch[2],6),(8,ch[1],6)]:s.note('horn',b+st,m,d,hv(84))
        lead(s,'brass',BATTLE_MEL)
    elif era==2:  # modern rock
        s.tr('lead',0,29,104,70,40,cho=30);s.tr('rhy',1,30,100,40,30);s.tr('rhy2',2,30,96,88,30);s.tr('bass',3,34,112,64,20);s.tr('str',4,48,78,64,80);s.tr('dr',DRUM,16,112,64,30)
        for bar,r,q in chords_iter(BATTLE_CH):
            b=bar*16
            for i in range(8):
                st=b+i*2;ln=1.6 if i%4 else 1.9
                for n in (r+12,r+19,r+24):s.note('rhy',st,n,ln,hv(96 if i%2==0 else 84));
                for n in (r+12,r+19):s.note('rhy2',st+0.05,n,ln,hv(88))
                s.note('bass',st,r,1.8,hv(104));
            for st in (0,7,8,10):s.note('dr',b+st,K,1,hv(110))
            for st in (4,12):s.note('dr',b+st,SN,1,hv(118))
            for i in range(0,16,2):s.note('dr',b+i,HH if bar<8 else RIDE,0.5,hv(84 if i%4==0 else 70))
            if bar%4==0:s.note('dr',b,CR,6,hv(110))
            if bar%8==7:
                for i,st in enumerate(range(12,16)):s.note('dr',b+st,[SN,TH,TM,TL][i],1,hv(112))
            if bar>=8:
                for n in triad(r+24,q):s.note('str',b,n,15.5,hv(70))
        lead(s,'lead',BATTLE_MEL,oct=-12 if False else 0)
    else:  # synthwave
        s.tr('lead',0,81,100,64,60,cho=40);s.tr('arp',1,80,74,80,60);s.tr('pad',2,89,88,64,90,cho=60);s.tr('bass',3,38,112,64,20);s.tr('vox',4,91,78,50,90);s.tr('echo',5,81,52,30,100);s.tr('dr',DRUM,25,112,64,30)
        for bar,r,q in chords_iter(BATTLE_CH):
            b=bar*16;ch=triad(r+24,q)
            for n in ch:s.note('pad',b,n,15.8,hv(80))
            for i in range(16):
                if i%2==1:s.note('bass',b+i,r,0.8,hv(104))
                else:s.note('bass',b+i,r-12,0.8,hv(90))
                s.note('arp',b+i,[ch[0],ch[1],ch[2],ch[0]+12][i%4]+12,0.7,hv(76 if i%4 else 92))
            for st in (0,4,8,12):s.note('dr',b+st,K,1,hv(116))
            for st in (4,12):s.note('dr',b+st,CLAP,1,hv(108))
            for i in range(16):s.note('dr',b+i,OH if i%4==2 else HH,0.5,hv(80 if i%4==2 else 56))
            if bar%8==0:s.note('dr',b,CR,6,hv(100))
            if bar>=8:s.note('vox',b,ch[0]+12,15.5,hv(76));
        lead(s,'lead',BATTLE_MEL)
        for st,m,d in BATTLE_MEL:s.note('echo',st+3,m,d*0.9,hv(60))
    return s

def boss():
    s=Song(150,16)
    s.tr('brass',0,61,112,60,60);s.tr('tbn',1,57,104,44,50);s.tr('str',2,48,96,80,70);s.tr('stac',3,48,92,40,40);s.tr('cbass',4,43,112,64,40);s.tr('timp',5,47,124,64,40);s.tr('choir',6,52,90,64,90);s.tr('taiko',7,116,118,64,40);s.tr('gtr',8,30,78,90,20);s.tr('hit',10,55,96,64,70);s.tr('dr',DRUM,48,108,64,40)
    for bar,r,q in chords_iter(BOSS_CH):
        b=bar*16;ch=triad(r+24,q)
        s.note('choir',b,ch[0]+12,15.6,hv(86));s.note('choir',b,ch[1]+12,15.6,hv(80));s.note('choir',b,ch[2],15.6,hv(80))
        for i in range(16):s.note('stac',b+i,[ch[0],ch[2],ch[0]+12,ch[2]][i%4],0.5,hv(84 if i%4 else 100))
        for i in range(8):s.note('cbass',b+i*2,r,1.7,hv(110));s.note('gtr',b+i*2,r,0.9,hv(90));s.note('gtr',b+i*2,r+7,0.9,hv(84))
        for st in (0,8):s.note('timp',b+st,r+12,4,hv(124 if st==0 else 104))
        for st,v in [(0,124),(6,100),(11,96),(14,104)]:s.note('taiko',b+st,45 if st!=11 else 48,2,hv(v))
        for st,v in [(4,112),(12,116)]:s.note('dr',b+st,SN,1,hv(v))
        for i in range(1,16,2):s.note('dr',b+i,SN,0.5,hv(46))
        if bar%4==0:s.note('dr',b,CR,6,hv(112))
        for st,m in [(0,ch[0]-12),(3,ch[0]-12),(6,ch[2]-12)]:s.note('tbn',b+st,m,2,hv(104))
        if bar>=8 and bar%2==0:s.note('hit',b,ch[0]+12,2,hv(110))
        if bar%8==7:
            for st in range(8,16):s.note('dr',b+st,SN,1,hv(76+st*3))
    lead(s,'brass',BOSS_MEL)
    for st,m,d in BOSS_MEL:s.note('str',st,m-12,d*0.95,hv(80))
    return s

def hub():
    s=Song(96,16)
    s.tr('glock',0,9,96,72,70);s.tr('piano',1,0,92,50,60);s.tr('str',2,49,82,64,90);s.tr('gtr',3,25,80,84,50);s.tr('bass',4,35,100,64,40);s.tr('flute',5,73,80,60,80);s.tr('dr',DRUM,0,74,64,40)
    for bar,r,q in chords_iter(HUB_CH):
        b=bar*16;ch=triad(r+24,q)
        for n in ch:s.note('str',b,n,15.8,hv(70))
        for i in range(8):s.note('piano',b+i*2,[ch[0],ch[1],ch[2],ch[1]+12,ch[2]+12,ch[1]+12,ch[2],ch[1]][i],2,hv(70))
        for st in (0,6,8,12):
            for j,n in enumerate(ch):s.note('gtr',b+st+j*0.12,n,3,hv(62))
        s.note('bass',b,r,6,hv(92));s.note('bass',b+8,r+7 if bar%2 else r,6,hv(86))
        for st in (0,10):s.note('dr',b+st,K,1,hv(70))
        for st in (4,12):s.note('dr',b+st,SIDE,1,hv(64))
        for i in range(2,16,4):s.note('dr',b+i,MAR,0.5,hv(54))
    lead(s,'glock',HUB_MEL,vel=92,to_bar=8)
    lead(s,'flute',HUB_MEL,vel=88,from_bar=8)
    lead(s,'glock',HUB_MEL,oct=12,vel=58,from_bar=8)
    return s

def jingle(kind):
    s=Song(120,3)
    s.tr('tpt',0,56,116,64,60);s.tr('brass',1,61,108,64,60);s.tr('str',2,48,96,64,80);s.tr('timp',3,47,124,64,50);s.tr('dr',DRUM,48,110,64,60);s.tr('choir',4,52,84,64,90)
    if kind=='win':
        for i,(n,st,d) in enumerate([('C5',0,1),('E5',1,1),('G5',2,1),('C6',4,8)]):s.note('tpt',st,nm(n),d,112);s.note('brass',st,nm(n)-12,d,100)
        for n in ['C4','E4','G4','C5']:s.note('str',4,nm(n),10,100)
        s.note('choir',4,nm('C5'),10,90);s.note('choir',4,nm('G4'),10,86)
        for st in range(0,4):s.note('timp',st*0.5,nm('G2'),0.5,90+st*8)
        s.note('timp',4,nm('C3'),6,124);s.note('dr',4,CR,8,120)
        for i in range(8):s.note('dr',i*0.5,SN,0.5,60+i*7)
        for n,st in [('G5',6),('A5',7)]:pass
    else:
        for n,st,d in [('A4',0,3),('F4',3,3),('D4',6,10)]:s.note('brass',st,nm(n),d,100);s.note('tpt',st,nm(n),d,70)
        for n in ['D3','F3','A3']:s.note('str',6,nm(n),12,96)
        s.note('timp',6,nm('D2'),8,120);s.note('choir',6,nm('D4'),12,80)
    return s

if __name__=='__main__':
    which=sys.argv[1:] or ['hub','boss','b0','b1','b2','b3','win','lose']
    for w in which:
        if w=='hub':print('hub',loop_song(hub(),'music_hub',0.5,-17))
        elif w=='boss':print('boss',loop_song(boss(),'music_boss',0.45,-14))
        elif w.startswith('b'):e=int(w[1]);print(w,loop_song(battle(e),f'music_battle{e}',0.5,-15))
        elif w in('win','lose'):oneshot(jingle(w),f'jingle_{w}',0.5,-14);print(w)
