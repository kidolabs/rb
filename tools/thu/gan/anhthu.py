import numpy as np,json,os,sys
from PIL import Image,ImageFilter
S=__import__('os').environ['TAM']+'/';os.makedirs(S+'cam',exist_ok=True);rng=np.random.default_rng(7);k=2.125
F={ 'L1a':('L1',0,[(57,83),(210,110),(210,338),(62,290)],'WWWWWWWWW'),'L1b':('L1',0,[(210,110),(355,83),(350,290),(210,338)],'RRRRRRRRR'),
'L3':('L3',400,[(566,22),(760,95),(640,340),(437,205)],'WRWBWGWOW'),'L6a':('L6',800,[(832,68),(967,107),(967,357),(836,297)],'GGGBBBGGG'),
'L6b':('L6',800,[(967,107),(1166,70),(1162,312),(967,357)],'WYWYWYWYW'),'L7':('L7',1200,[(1405,38),(1562,198),(1405,358),(1243,198)],'WOWGWRWBW'),
'L8a':('L8',1600,[(1782,137),(1928,150),(1928,322),(1782,300)],'WWWWWWWWW'),'L8b':('L8',1600,[(1928,150),(1992,133),(1988,300),(1928,322)],'RRRRRRRRR')}
def hom(src,dst):
    A=[];b=[]
    for (x,y),(u,v) in zip(src,dst):A+=[[x,y,1,0,0,0,-u*x,-u*y],[0,0,0,x,y,1,-v*x,-v*y]];b+=[u,v]
    return np.linalg.solve(np.array(A,float),np.array(b,float))
out=[];W,H=300,600
bgs=[None,'wood','L5','L8','L2']
for n,(img,ox,c,t) in F.items():
    im=Image.open(S+'gan/%s.jpg'%img).convert('RGB');src=[((x-ox)*k,y*k) for x,y in c]
    for j in range(12):
        sz=rng.uniform(.52,.78)*W;an=rng.uniform(-.25,.25);cx=W/2+rng.uniform(-22,22);cy=H*.44+rng.uniform(-25,25)
        q=[]
        for a,b in [(-.5,-.5),(.5,-.5),(.5,.5),(-.5,.5)]:
            a+=rng.uniform(-.045,.045);b+=rng.uniform(-.045,.045);q.append((cx+sz*(a*np.cos(an)-b*np.sin(an)),cy+sz*(a*np.sin(an)+b*np.cos(an))))
        h=hom(q,src);face=im.transform((W,H),Image.PERSPECTIVE,tuple(h),Image.BICUBIC)
        m=Image.new('L',(900,900),255).transform((W,H),Image.PERSPECTIVE,tuple(hom(q,[(0,0),(899,0),(899,899),(0,899)])),Image.BICUBIC)
        b=bgs[j%5]
        if b is None:bg=Image.new('RGB',(W,H),tuple(int(v) for v in rng.integers(60,235,3)))
        elif b=='wood':
            y=np.arange(H)[:,None];x=np.arange(W)[None];v=150+25*np.sin(x/9+np.sin(y/60)*2)+rng.normal(0,6,(H,W));bg=Image.fromarray(np.clip(np.stack([v,v*.75,v*.5],-1),0,255).astype('uint8'))
        else:bg=Image.open(S+'gan/%s.jpg'%b).convert('RGB').resize((H,H)).crop((150,0,450,H)).filter(ImageFilter.GaussianBlur(2))
        a=np.asarray(Image.composite(face,bg,m),float)
        xx,yy=np.meshgrid(np.linspace(-1,1,W),np.linspace(-1,1,H));a*=(rng.uniform(.6,1.0)*(1+rng.uniform(-.2,.2)*xx+rng.uniform(-.2,.2)*yy))[...,None];a*=np.array([rng.uniform(.95,1.06),1,rng.uniform(.82,1.04)])
        o=Image.fromarray(np.clip(a+rng.normal(0,2.5,a.shape),0,255).astype('uint8')).filter(ImageFilter.GaussianBlur(rng.uniform(.3,.9)))
        fn=f'{n}-{j}.png';o.save(S+'cam/'+fn);g=hom([(-1.5,-1.5),(1.5,-1.5),(1.5,1.5),(-1.5,1.5)],q)
        P=[[float((g[0]*u+g[1]*v+g[2])/(g[6]*u+g[7]*v+1)),float((g[3]*u+g[4]*v+g[5])/(g[6]*u+g[7]*v+1))] for v in(-1,0,1) for u in(-1,0,1)]
        out.append(dict(f=fn,t=t,P=P,s=sz/3))
# nền không có khối: không được nhận bừa
for j in range(10):
    b=['L5','L2','L4'][j%3];x=int(rng.integers(0,300));bg=Image.open(S+'gan/%s.jpg'%b).convert('RGB').resize((900,900)).crop((x,j*20,x+300,j*20+600)).filter(ImageFilter.GaussianBlur(1)) if j<6 else Image.fromarray(np.clip(rng.normal(170,5,(H,W,3))+(np.arange(W)//(20+j*7)%2*30)[None,:,None],0,255).astype('uint8'))
    bg.save(S+f'cam/x{j}.png');out.append(dict(f=f'x{j}.png',t=None))
json.dump(out,open(S+'cam/ds.json','w'))
