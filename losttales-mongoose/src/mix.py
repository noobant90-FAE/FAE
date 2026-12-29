# Dry voice + synthesized tanpura/santoor bed + light effects -> assets/mix.wav at -15 LUFS
import json,numpy as np,soundfile as sf,pyloudnorm as pyln,subprocess
from scipy.signal import butter,sosfilt
sr=48000;D=json.load(open('src/scenes.json'));N=int(D['total']*sr);rng=np.random.default_rng(4)
M=pyln.Meter(sr);voice=np.zeros(N);bed=np.zeros(N+sr*8);fx=np.zeros(N+sr*8)
def add(b,x,t,g=1):
    i=int(t*sr);x=x[:max(0,len(b)-i)];b[i:i+len(x)]+=x*g
for i,s in enumerate(D['scenes']):
    a,_=sf.read(f'src/voice/{i}.wav');a=np.concatenate([a,np.zeros(int(.4*sr))]);a*=10**((-20-M.integrated_loudness(a))/20);add(voice,a,s['start']+.35)
def tan(f,d=6):
    t=np.arange(int(d*sr))/sr;x=sum(np.sin(2*np.pi*f*k*t+k)*np.exp(-t*(.35+.1*k))*(1/k**.8)*(1+.5*np.sin(2*np.pi*(.5+.13*k)*t)) for k in range(1,14));return x*np.minimum(1,t/.025)
def pl(f,d=2.2):
    t=np.arange(int(d*sr))/sr;return sum(np.sin(2*np.pi*f*k*t)*np.exp(-t*(2+1.6*k))/k**1.4 for k in range(1,6))*np.minimum(1,t/.004)
Sa=138.59;notes=[tan(Sa*.75),tan(Sa),tan(Sa),tan(Sa/2)];t=0;k=0
while t<D['total']: add(bed,notes[k%4],t,.5);t+=.95;k+=1
sc=[0,2,4,7,9,12,14,16];t=2;j=3
while t<D['total']-3:
    j=int(np.clip(j+rng.integers(-2,3),0,7));add(bed,pl(2*Sa*2**(sc[j]/12)),t,.75);t+=.95*[1,1,2,3][rng.integers(4)]
bed=sosfilt(butter(2,[70,4200],'band',fs=sr,output='sos'),bed)[:N];bed*=10**((-37-M.integrated_loudness(bed))/20)
bed*=np.minimum(1,np.arange(N)/sr/1.2)*np.minimum(1,(N-np.arange(N))/sr/1.8)
def bell(f,d=2.5):
    t=np.arange(int(d*sr))/sr;return sum(np.sin(2*np.pi*f*m*t)*np.exp(-t*q)*g for m,q,g in[(1,1.6,1),(2.01,2.5,.5),(2.76,3.5,.35),(5.4,6,.15)])*np.minimum(1,t/.003)
def shim(up=8):
    b=np.zeros(3*sr)
    for q in range(up): add(b,bell(1108.7*2**(sc[q%8]/12),1.2),q*.07,.5)
    return b
def thud(): t=np.arange(int(.25*sr))/sr;return np.sin(2*np.pi*(150*np.exp(-t*9)+70)*t)*np.exp(-t*22)*np.minimum(1,t/.003)
def pop(): t=np.arange(int(.12*sr))/sr;return np.sin(2*np.pi*(420+2600*t)*t)*np.exp(-t*34)*np.minimum(1,t/.003)
c=D['cues'];G=.05
add(fx,bell(277.2),0.02,G);add(fx,shim(),c['gold'],G);add(fx,bell(277.2,3),c['dharma'],G);add(fx,shim(6),c['flowers'],G*.6)
for x in c['bowls']: add(fx,thud(),x,G*1.8)
for x in (c['scale'],c['moral']): add(fx,bell(554.4),x+.5,G*.7)
add(fx,pop(),c['like'],G*1.6);add(fx,pop(),c['sub'],G*1.6);add(fx,pop(),c['sub']+1,G*1.2)
m=voice+bed+fx[:N];st=np.stack([m,m],1);st*=10**((-15-M.integrated_loudness(st))/20)
print('samples over limit %',100*np.mean(np.abs(st)>.87));sf.write('src/voice/pre.wav',st,sr,subtype='FLOAT')
subprocess.run('ffmpeg -v error -y -i src/voice/pre.wav -af alimiter=limit=0.87:level=0:latency=1:attack=5:release=50 -c:a pcm_s24le assets/mix.wav',shell=True,check=True)
a,_=sf.read('assets/mix.wav');print('LUFS',M.integrated_loudness(a),'peak dB',20*np.log10(abs(a).max()),'dur',len(a)/sr,'voice-bed LU',M.integrated_loudness(voice)-M.integrated_loudness(bed))
