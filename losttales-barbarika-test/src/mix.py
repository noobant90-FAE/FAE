import json,numpy as np,soundfile as sf,pyloudnorm as pyln,subprocess
from scipy.signal import butter,sosfilt
sr=48000;D=json.load(open('src/scenes.json'));N=round(D['total']*sr);R=np.random.default_rng(3);M=pyln.Meter(sr)
v=np.zeros(N+sr*6);b=np.zeros(N+sr*6);fx=np.zeros(N+sr*6);T=lambda d:np.arange(int(d*sr))/sr
def add(z,x,t,g=1): i=int(t*sr);x=x[:len(z)-i];z[i:i+len(x)]+=x*g
F=lambda x,a,c,k='band':sosfilt(butter(2,[a,c] if k=='band' else a,k,fs=sr,output='sos'),x)
for i,s in enumerate(D['scenes']):
    a,_=sf.read(f'src/voice/{i}.wav');a=np.r_[a,np.zeros(int(.4*sr))];add(v,a*10**((-20-M.integrated_loudness(a))/20),s['start']+.35)
def tan(f): t=T(5);return sum(np.sin(6.2832*f*k*t+k)*np.exp(-t*(.4+.1*k))/k**.8 for k in range(1,12))*np.minimum(1,t/.03)
def drum(f=62): t=T(1.1);return (np.sin(6.2832*(f*t+f*.09*(1-np.exp(-t*22))))*np.exp(-t*4.5)+.25*F(R.standard_normal(len(t)),200,1800)*np.exp(-t*35))*np.minimum(1,t/.002)
def thunder(): t=T(2.8);return F(R.standard_normal(len(t)),35,420)*(np.exp(-t*1.7)*(1+.6*np.sin(17*t)*np.sin(7*t)))*np.minimum(1,t/.02)*2.2
S=[s['start'] for s in D['scenes']];t=0;k=0
while t<D['total']: add(b,tan([110*.75,110,110,55][k%4]),t,.4);t+=.8;k+=1
for s in S:
    for q,g in((0,1),(1.6,.55),(2.0,.7)): add(b,drum(),s+q,1.7*g)
w=F(R.standard_normal(len(b)),900,7000);env=np.interp(np.arange(len(b))/sr,[0,.3,S[2]-.2,S[2]+.3,99],[0,1,1,.12,.12]);b+=w*env*.16
b+=F(R.standard_normal(len(b)),150,600)*np.interp(np.arange(len(b))/sr,[0,S[2]-.3,S[2]+1,99],[.1,.1,.7,.7])
b=b[:N];b*=10**((-33-M.integrated_loudness(b))/20);n=np.arange(N)/sr;b*=np.minimum(1,n/.25)*np.minimum(1,(n[-1]-n)/1.2)
for q,g in((2.62,.05),(S[1],.075),(S[1]+1.95,.05)): add(fx,thunder(),q,g)
t=T(1.6);add(fx,sum(np.sin(6.2832*880*m*t)*np.exp(-t*(2.5+m)) for m in(1,1.5,2.01))*np.minimum(1,t/.05),S[1]+1.4,.018)
t=T(.7);add(fx,F(R.standard_normal(len(t)),400,2600)*np.sin(np.pi*t/.7)**2,S[2]-.4,.09)
m=v[:N]+b+fx[:N]*np.minimum(1,(n[-1]-n)/.6);st=np.stack([m,m],1);st*=10**((-15-M.integrated_loudness(st))/20);print('limited %',100*np.mean(abs(st)>.87));sf.write('src/voice/pre.wav',st,sr,subtype='FLOAT')
subprocess.run('ffmpeg -v error -y -i src/voice/pre.wav -af alimiter=limit=0.87:level=0:latency=1:attack=5:release=50 -c:a pcm_s16le assets/mix.wav',shell=True,check=True);a,_=sf.read('assets/mix.wav');print('LUFS',M.integrated_loudness(a),'peak',20*np.log10(abs(a).max()))
