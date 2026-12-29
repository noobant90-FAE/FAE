import sys,numpy as np,cv2
from PIL import Image
S='/tmp/claude-0/s/950774140935/scratchpad/an/'
a=np.array(Image.open('/tmp/claude-0/-home-user-FAE/543cf3b4-5b49-5d15-bb2b-f56289465545/images/3.webp').convert('RGB'))
P={1:a[2:909,2:466],2:a[2:909,477:939],3:a[920:1670,2:939]}
if sys.argv[1]=='mask':
    import onnxruntime as o
    s=o.InferenceSession(S+'isnet.onnx',providers=['CPUExecutionProvider'])
    for k in P:
        x=P[k];h,w=x.shape[:2];i=cv2.resize(x,(1024,1024),interpolation=cv2.INTER_LANCZOS4).astype('float32');i=i/i.max()-np.array([.485,.456,.406],'float32')
        m=s.run(None,{s.get_inputs()[0].name:i.transpose(2,0,1)[None].astype('float32')})[0][0,0];m=(m-m.min())/(m.max()-m.min())
        cv2.imwrite(S+f'm{k}.png',(m*255).astype('uint8'));mm=cv2.resize(m,(w,h));Image.fromarray(x).save(S+f'p{k}.png')
        Image.fromarray((x*mm[...,None]+np.array([0,255,0])*(1-mm[...,None])).astype('uint8')).save(S+f'cut{k}.png')
else:
    import torch,torch.nn as nn,torch.nn.functional as F
    torch.set_num_threads(4);C=lambda i,o:nn.Conv2d(i,o,3,1,1);L=lambda x:F.leaky_relu(x,.2)
    class D(nn.Module):
        def __init__(s):
            super().__init__()
            for i in range(5): setattr(s,f'conv{i+1}',C(64+32*i,32 if i<4 else 64))
        def forward(s,x):
            f=[x]
            for i in range(4): f.append(L(getattr(s,f'conv{i+1}')(torch.cat(f,1))))
            return s.conv5(torch.cat(f,1))*.2+x
    class R(nn.Module):
        def __init__(s): super().__init__();s.rdb1=D();s.rdb2=D();s.rdb3=D()
        def forward(s,x): return s.rdb3(s.rdb2(s.rdb1(x)))*.2+x
    class N(nn.Module):
        def __init__(s):
            super().__init__();s.conv_first=C(3,64);s.body=nn.Sequential(*[R() for _ in range(6)])
            for n in ['conv_body','conv_up1','conv_up2','conv_hr']: setattr(s,n,C(64,64))
            s.conv_last=C(64,3)
        def forward(s,x):
            f=s.conv_first(x);f=f+s.conv_body(s.body(f))
            f=L(s.conv_up1(F.interpolate(f,scale_factor=2)));f=L(s.conv_up2(F.interpolate(f,scale_factor=2)));return s.conv_last(L(s.conv_hr(f)))
    n=N();n.load_state_dict(torch.load(S+'anime6b.pth',weights_only=True)['params_ema']);n.eval()
    for k in P:
        x=P[k];h,w=x.shape[:2];out=np.zeros((h*4,w*4,3),'uint8');T=232;p=12
        for y in range(0,h,T):
            for z in range(0,w,T):
                y0,z0=max(0,y-p),max(0,z-p);y1,z1=min(h,y+T+p),min(w,z+T+p)
                with torch.inference_mode(): o=n(torch.from_numpy(x[y0:y1,z0:z1].copy()).permute(2,0,1)[None].float()/255)[0].clamp(0,1).permute(1,2,0).numpy()
                ye,ze=min(h,y+T),min(w,z+T);out[y*4:ye*4,z*4:ze*4]=(o[(y-y0)*4:(ye-y0)*4,(z-z0)*4:(ze-z0)*4]*255+.5).astype('uint8')
        Image.fromarray(out).save(S+f'u{k}.png');print(k,out.shape,flush=True)
