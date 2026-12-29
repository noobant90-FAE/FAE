# LostTales voice: edge-tts Neerja Expressive, -6%. Writes src/voice/*.wav and src/timings.json
import ssl,os,asyncio,json,re,subprocess,numpy as np,soundfile as sf
o=ssl.create_default_context
def ctx(*a,**k):
    c=o(*a,**k); c.load_verify_locations(os.path.expanduser('~/.ccr/ca-bundle.crt')); return c
ssl.create_default_context=ctx
import edge_tts
L=json.load(open('src/script.json')); os.makedirs('src/voice',exist_ok=True)
norm=lambda w:re.sub(r"[^a-z']",'',w.lower())
async def one(i,l):
    for k in range(5):
        try:
            c=edge_tts.Communicate(l,'en-IN-NeerjaExpressiveNeural',rate='-6%',pitch='+0Hz',boundary='WordBoundary',proxy=os.environ.get('HTTPS_PROXY'))
            b=b'';W=[]
            async for m in c.stream():
                if m['type']=='audio': b+=m['data']
                elif m['type']=='WordBoundary': W.append((m['text'],m['offset']/1e7,(m['offset']+m['duration'])/1e7))
            assert b and W; open(f'src/voice/{i}.mp3','wb').write(b); return W
        except Exception as e: err=e; await asyncio.sleep(2)
    raise err
out=[]
for i,l in enumerate(L):
    W=asyncio.run(one(i,l))
    subprocess.run(['ffmpeg','-v','error','-y','-i',f'src/voice/{i}.mp3','-ar','48000','-ac','1',f'src/voice/{i}.raw.wav'],check=True)
    a,sr=sf.read(f'src/voice/{i}.raw.wav'); on=np.where(np.abs(a)>10**(-48/20))[0]
    s=max(0,on[0]-int(.03*sr)); e=min(len(a),on[-1]+int(.12*sr)); a=a[s:e].copy(); n=int(.015*sr)
    a[:n]*=np.linspace(0,1,n); a[-n:]*=np.linspace(1,0,n); sf.write(f'src/voice/{i}.wav',a,sr)
    ws=l.split(); assert [norm(w) for w in ws]==[norm(w[0]) for w in W],(ws,W)
    sh=.13-s/sr
    out.append({'dur':len(a)/sr,'words':[{'s':round(max(0,x[1]+sh),3),'e':round(min(len(a)/sr,x[2]+sh),3)} for x in W]})
    print(i,round(len(a)/sr,2),'lead',round(s/sr,3))
json.dump(out,open('src/timings.json','w'))
