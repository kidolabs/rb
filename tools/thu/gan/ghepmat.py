# ghép 6 mặt đã xáo từ mảnh ảnh GAN thật -> khung camera
import json,numpy as np
from PIL import Image,ImageFilter
src=open(__import__('os').environ['TAM']+'/anhthu.py').read().split("out=[];W,H")[0];exec(src)
def rect(n):
    img,ox,c,t=F[n];q=[((x-ox)*k,y*k) for x,y in c];h=hom([(0,0),(360,0),(360,360),(0,360)],q)
    return Image.open(S+'gan/%s.jpg'%img).convert('RGB').transform((360,360),Image.PERSPECTIVE,tuple(h),Image.BICUBIC)
RT={n:rect(n) for n in F};cell=lambda n,i:RT[n].crop((i%3*120,i//3*120,i%3*120+120,i//3*120+120))
def turn(im,a):return im.rotate(-90*a)
E={'W':('L1a',1),'R':('L1b',1),'G':('L6a',1),'B':('L6a',3),'Y':('L6b',1),'O':('L7',1)}   # cạnh, đưa về hướng trên
C={'W':('L1a',4),'R':('L1b',4),'G':('L6a',1),'B':('L6a',4),'Y':('L6b',1),'O':('L7',1)}
K={'W':('L1a',0),'R':('L1b',0),'G':('L6a',0),'B':('L6a',3),'Y':('L6b',1),'O':('L7',1)}
def edge(c,i):
    n,j=E[c];im=cell(n,j);base={1:0,3:3}[j];want={1:0,5:1,7:2,3:3}[i];return turn(im,(want-base)%4)
rng=np.random.default_rng(3);W,H=720,960;N='YRBWOG'
for s,cols in enumerate(json.load(open(S+'cam/xao.json'))):
    for f in range(6):
        fc=Image.new('RGB',(360,360))
        for i in range(9):
            c=N[cols[f*9+i]]
            im=cell(*C[c]) if i==4 else edge(c,i) if i%2 else cell(*K[c])
            fc.paste(im,(i%3*120,i//3*120))
        an=rng.uniform(-.15,.15)+rng.integers(0,4)*np.pi/2;sz=rng.uniform(380,470);cx=360+rng.uniform(-25,25);cy=430+rng.uniform(-25,25);q=[]
        for a,b in [(-.5,-.5),(.5,-.5),(.5,.5),(-.5,.5)]:
            a+=rng.uniform(-.03,.03);b+=rng.uniform(-.03,.03);q.append((cx+sz*(a*np.cos(an)-b*np.sin(an)),cy+sz*(a*np.sin(an)+b*np.cos(an))))
        p=tuple(hom(q,[(0,0),(360,0),(360,360),(0,360)]));face=fc.transform((W,H),Image.PERSPECTIVE,p,Image.BICUBIC);m=Image.new('L',(360,360),255).transform((W,H),Image.PERSPECTIVE,p,Image.BICUBIC)
        a=np.asarray(Image.composite(face,Image.new('RGB',(W,H),(138,106,72)),m),float)*(.88+.1*np.linspace(-1,1,W))[None,:,None]
        Image.fromarray(np.clip(a+rng.normal(0,3,a.shape),0,255).astype('uint8')).filter(ImageFilter.GaussianBlur(.8)).save(S+f'cam/m{s}-{f}.jpg',quality=88)
