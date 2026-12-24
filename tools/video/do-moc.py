import subprocess,sys,json,numpy as np
# đo lúc phụ đề đổi: cắt khung phụ đề, so khung liền nhau
f,out,ks=sys.argv[1:4]; W,H,FPS=180,36,10
p=subprocess.run(['ffmpeg','-v','error','-threads','2','-i',f,'-vf',f'fps={FPS},crop=900:180:90:850,scale={W}:{H},format=gray','-f','rawvideo','-'],capture_output=True).stdout
a=np.frombuffer(p,np.uint8).reshape(-1,H,W).astype(int)
d=np.abs(np.diff(a,axis=0)).mean((1,2)); c=[]
for i in np.where(d>2.5)[0]:
    if not c or i-c[-1][1]>4: c.append([i,i])
    else: c[-1][1]=i
canh=json.load(open(ks))['canh']
r=[0]+[round((x[0]+1)/FPS,2) for x in c]
json.dump(r,open(out,'w')); print(f, 'giây',len(a)/FPS,'đoạn',len(r),'cảnh',len(canh),flush=True)
