# Splits each panel into background, foreground (alpha) and a motion mask. Needs the 4x upscaled panels.
import numpy as np,cv2
S='/tmp/claude-0/s/950774140935/scratchpad/an/'
def rd(f): return cv2.imread(S+f)
def poly(h,w,pts,f): m=np.zeros((h,w),'float32');cv2.fillPoly(m,[np.array(pts,'int32')],1);return cv2.GaussianBlur(m,(0,0),f)
Y,X=lambda h,w:np.mgrid[0:h,0:w][0].astype('float32'),lambda h,w:np.mgrid[0:h,0:w][1].astype('float32')
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
rock={2:[(0,782),(20,765),(40,775),(58,782),(70,770),(95,763),(125,768),(150,777),(170,785),(200,798),(225,814),(255,814),(275,820),(300,832),(330,842),(350,852),(380,858),(405,868),(420,877),(445,886),(462,898),(462,907),(0,907)],3:[(0,738),(60,728),(130,673),(183,636),(240,618),(290,631),(332,641),(350,649),(382,659),(420,675),(450,685),(480,697),(500,705),(545,701),(598,699),(600,680),(620,655),(657,654),(682,675),(690,696),(707,697),(725,704),(740,715),(752,729),(778,750)]}
strip={2:[(402,250),(418,215),(405,400),(395,470),(345,470),(350,440)],3:[(376,350),(386,350),(402,560),(389,560)]}
for k in (1,2,3):
    u=rd(f'u{k}.png');H,W=u.shape[:2];h,w=H//4,W//4;y,x=Y(h,w),X(h,w)
    if k==1:
        d=np.hypot((x-272)/150,(y-430)/260);wt=ss(.95,1.7,d)*(1-ss(640,760,y));cv2.imwrite('assets/s1-bg.jpg',u,[1,93])
    else:
        m=cv2.resize(rd(f'm{k}.png')[...,0],(w,h)).astype('float32')/255
        fgm=np.maximum(m,np.maximum(poly(h,w,rock[k],1.2),poly(h,w,strip[k],3)))
        a=cv2.resize(rd(f'm{k}.png')[...,0],(W,H),interpolation=cv2.INTER_CUBIC).astype('float32')/255
        a=np.clip((a-.12)/.76,0,1);a=np.maximum(a,cv2.resize(np.maximum(poly(h,w,rock[k],1.2),poly(h,w,strip[k],3)),(W,H)))
        cv2.imwrite(f'assets/s{k}-fg.webp',np.dstack([u,(a*255).astype('uint8')]),[cv2.IMWRITE_WEBP_QUALITY,93])
        q=cv2.resize(u,(w,h),interpolation=cv2.INTER_AREA);hole=cv2.dilate((fgm>.04).astype('uint8'),np.ones((7,7)))
        fill=cv2.resize(cv2.inpaint(q,hole,5,cv2.INPAINT_TELEA),(W,H),interpolation=cv2.INTER_CUBIC);b=cv2.resize(cv2.GaussianBlur(hole.astype('float32'),(0,0),1.5),(W,H))[...,None]
        cv2.imwrite(f'assets/s{k}-bg.jpg',(u*(1-b)+fill*b).astype('uint8'),[1,93])
        if k==2: wt=ss(150,0,x)*ss(300,380,y)*(1-ss(660,740,y))+.45*ss(262,300,x)*ss(150,185,y)*(1-ss(235,262,y))*(1-ss(300,330,x))
        else: wt=ss(500,680,x)*ss(400,450,y)*(1-ss(640,700,y))+.4*ss(478,440,x)*ss(320,350,y)*(1-ss(385,410,y))
    fl=np.zeros((h,w),'float32')
    if k==3:
        q=cv2.resize(u,(w,h),interpolation=cv2.INTER_AREA);hs=cv2.cvtColor(q,cv2.COLOR_BGR2HSV);hu,sa,va=[hs[...,i].astype(int) for i in range(3)]
        fl=(((hu<9)|(hu>172))&(sa>165)&(va>120)|((hu>100)&(hu<128)&(sa>70)&(x>650))).astype('float32')*(y>180);fl=cv2.GaussianBlur(cv2.dilate(cv2.morphologyEx(fl,cv2.MORPH_OPEN,np.ones((3,3))),np.ones((5,5))),(0,0),2.5)
    cv2.imwrite(f'assets/s{k}-m.png',np.dstack([np.zeros((h,w)),fl*255,np.clip(wt,0,1)*255]).astype('uint8'))
