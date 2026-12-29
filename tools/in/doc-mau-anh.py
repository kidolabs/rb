# Đọc màu từng ô trong 6 ảnh gốc (3..8.jpeg, 1450x2048) ra JSON cho kiem-cong-thuc.js: python doc-mau-anh.py <thư mục ảnh> <ra.json>
import sys,json,colorsys
from PIL import Image
D,O=sys.argv[1:3]
def ten(im,x,y):
    x,y=round(x),round(y);q=[im.getpixel((x+a,y+b)) for a in range(-3,4) for b in range(-2,3)]
    r,g,b=[sorted(p[k] for p in q)[17]/255 for k in range(3)];h,s,v=colorsys.rgb_to_hsv(r,g,b);h*=360
    if r>.95 and s<.08:return'trắng'
    if s<.2:return'nhạt'
    return'đỏ'if h<12 or h>340 else'cam'if h<40 else'vàng'if h<70 else'xanh lá'if h<175 else'xanh dương'
def mo(n):
    im=Image.open(f'{D}/{n}.jpeg').convert('RGB');assert im.size==(1450,2048);return im
def f2l(im,n,q,step,dx=685):
    out=[]
    T,L,R,C,B,LB,RB=q
    for k in range(n):
        ox,oy=k%2*dx,k//2*step;m={}
        for base,(a,b,c,d) in{0:(T,R,L,C),18:(L,C,LB,B),9:(C,R,B,RB)}.items():
            for i in range(9):
                u,v=(i%3+.5)/3,(i//3+.5)/3
                p=[(1-u)*(1-v)*a[j]+u*(1-v)*b[j]+(1-u)*v*c[j]+u*v*d[j] for j in(0,1)]
                m[base+i]=ten(im,p[0]+ox,p[1]+oy)
        out.append(m)
    return out
def mat(im,n,x,y,step,p,g,dx=685,tren=True):
    out=[]
    for k in range(n):
        cx,cy=x+k%2*dx,y+k//2*step;m={i:ten(im,cx+(i%3-1)*p,cy+(i//3-1)*p) for i in range(9)} if tren else {}
        for t in range(3):
            d=(t-1)*p;m[18+t]=ten(im,cx+d,cy+g);m[9+t]=ten(im,cx+g,cy-d);m[45+t]=ten(im,cx-d,cy-g);m[36+t]=ten(im,cx-g,cy+d)
        for i in range(9,54):
            if i in m and m[i]=='trắng':m[i]='nhạt'
            if i in m and tren and m[i]=='cam':m[i]='vàng'
        out.append(m)
    return out
r={'F2L':f2l(mo(3),24,[(131,181),(74,207),(189,207),(131,234),(131,304),(80,271),(183,271)],140.64)+f2l(mo(4),17,[(150,187),(77,217),(223,217),(150,250),(150,345),(84,302),(216,302)],187.6),
 'OLL':mat(mo(5),19,139.5,256,168.9,35,61.5)+mat(mo(6),20,139.5,258,172.1,35,61.5)+mat(mo(7),18,139.5,267,191.25,35,61.5),
 'PLL':mat(mo(8),21,138,248,153.7,34.2,60.5,684,False)}
json.dump(r,open(O,'w'),ensure_ascii=False)
