# nghe tiếng 18 video; câu chưa rõ thì lấy lần đọc rõ nhất (các bản đang có + 5 lần mới)
# <python có mlx_whisper, numpy> nghe-video.py <thư mục chứa các thư mục tạm của dung-video.js> <mô hình whisper> <thư mục tạm MỚI>
# PIPER, VOICE như dung-giong.js. Đổi wav ngay tại chỗ; kq.json mục dung-lai = thư mục cần dựng lại video.
import json,os,sys,glob,shutil,subprocess,time
G0=os.path.dirname(os.path.abspath(__file__));V,M0,T0=map(os.path.abspath,sys.argv[1:4])
src=open(G0+'/nghe-chon.py').read()
json.dump({},open(T0+'.trong.json','w'));sys.argv=['x',M0,T0+'.trong.json',T0]
exec(src.split("ks=[k for k in C if any")[0])
t0=time.time();D=sorted(d for d in os.listdir(V) if glob.glob(f'{V}/{d}/c*.wav.txt'))
U={}
for d in D:
    for f in sorted(glob.glob(f'{V}/{d}/c*.wav')):
        if os.path.exists(f+'.txt'):U.setdefault(open(f+'.txt').read(),[]).append(f)
print('câu',len(U),'file',sum(map(len,U.values())),flush=True)
KQ={}
for c,fs in U.items():t=nghe(fs[0]);KQ[c]=[lech(c,t),t,fs[0]]
nghi=[c for c in U if KQ[c][0]];print('nghi',len(nghi),int(time.time()-t0),'s',flush=True)
def tts(i):
    d=f'{T}/b{i}';os.mkdir(d);open(d+'.txt','w').write('\n'.join(nghi)+'\n')
    subprocess.run([os.environ['PIPER'],'-m',os.environ['VOICE'],'--length-scale',os.environ.get('LS','1.22'),*(['--noise-scale','0.4','--noise-w-scale','0.5'] if i<3 else []),'-i',d+'.txt','-d',d,'--sentence-silence','0.35','--output-dir-naming','timestamp'],check=True,capture_output=True)
    w=sorted(os.listdir(d),key=lambda x:int(x[:-4]));assert len(w)==len(nghi);return[d+'/'+x for x in w]
B=[tts(i) for i in range(5)];doi=set()
for i,c in enumerate(nghi):
    for f in U[c][1:3]+[b[i] for b in B]:
        if not KQ[c][0]:break
        t=nghe(f);n=lech(c,t)
        if n<KQ[c][0]:KQ[c]=[n,t,f]
    b=KQ[c][2]
    if b!=U[c][0]:
        tmp=f'{T}/chon.wav';shutil.copy(b,tmp)
        for f in U[c]:shutil.copy(tmp,f);doi.add(f.split('/')[-2])
json.dump({'kq':KQ,'dung-lai':sorted(doi)},open(T+'/kq.json','w'),ensure_ascii=False,indent=0)
print('còn lệch',sum(v[0]>0 for v in KQ.values()),'video dựng lại',sorted(doi),int(time.time()-t0),'s')
