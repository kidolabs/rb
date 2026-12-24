# Nghe lại giọng bằng Whisper. Câu nào máy nghe khác chữ thì đọc lại 5 lần, giữ lần nghe rõ nhất.
# <python có mlx_whisper, numpy> nghe-chon.py <thư mục mô hình whisper> <file kết quả nghe .json> <thư mục tạm MỚI>
#   PIPER, VOICE như dung-giong.js. File kết quả nghe: {mã: [[chữ gốc, chữ nghe], ..]} (rỗng = khớp).
import json,re,subprocess,os,sys,time,difflib,unicodedata,numpy as np,mlx_whisper
G=os.path.abspath(os.path.join(os.path.dirname(__file__),'../..'))+'/';M,O,T=map(os.path.abspath,sys.argv[1:4])
C=json.load(open(G+'tools/giong/cau.json'));N=json.load(open(O));os.makedirs(T)
SO=dict(zip('0123456789','không một hai ba bốn năm sáu bảy tám chín'.split()));TEN={'f':'ép','r':'e rờ','l':'e lờ','b':'bê','d':'đê','u':'u'}
def W(s): # bỏ khác biệt chỉ do cách viết: chữ số, tên chữ cái, âm đọc giống nhau (tr/ch, s/x, d/gi/r)
    s=unicodedata.normalize('NFC',s.lower());s=re.sub(r"([frlbdu])\s*['’′]",r'\1 phẩy',s);s=re.sub(r'\d',lambda m:' '+SO[m[0]]+' ',s)
    o=[]
    for w in re.findall(r'\w+',s):
        for w in TEN.get(w,w).split():o.append(re.sub(r'^(tr|ch)','ch',re.sub(r'^(s|x)','x',re.sub(r'^(gi|d|r)(?=.)','d',{'tư':'bốn','lăm':'năm','mốt':'một'}.get(w,w)))))
    return o
def lech(a,b):
    a,b=W(a),W(b);return sum(max(i2-i1,j2-j1)*(2 if i1==0 else 1) for t,i1,i2,j1,j2 in difflib.SequenceMatcher(None,a,b,False).get_opcodes() if t!='equal')
def rd(f):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','16000','-f','s16le','-'],capture_output=True).stdout,np.int16).astype(np.float32)/32768
z=np.zeros(5600,np.float32)
def nghe(f):return mlx_whisper.transcribe(np.concatenate([z,rd(f),z]),path_or_hf_repo=M,language='vi',temperature=0,condition_on_previous_text=False)['text'].strip()
ks=[k for k in C if any(W(a)!=W(b) for a,b in N.get(k,[['?','']]))]
print('câu cần soát',len(ks),'/',len(C),flush=True);t0=time.time()
def tts(d,ex):
    os.mkdir(d);open(d+'.txt','w').write('\n'.join(C[k] for k in ks)+'\n');subprocess.run([os.environ['PIPER'],'-m',os.environ['VOICE'],'--length-scale','1.22',*ex,'-i',d+'.txt','-d',d,'--output-dir-naming','timestamp'],check=True,capture_output=True)
    w=sorted(os.listdir(d),key=lambda x:int(x[:-4]));assert len(w)==len(ks);return[d+'/'+x for x in w]
IT=['--noise-scale','0.4','--noise-w-scale','0.5'];B=[tts(f'{T}/b{i}',IT if i<3 else []) for i in range(5)];print('đọc xong',int(time.time()-t0),flush=True)
KQ={};doi=0
for i,k in enumerate(ks):
    f=G+f'giong/{k}.m4a';t=nghe(f);tot=(lech(C[k],t),t,None)
    for b in B:
        if not tot[0]:break
        t=nghe(b[i]);d=lech(C[k],t)
        if d<tot[0]:tot=(d,t,b[i])
    if tot[2]:doi+=1;subprocess.run(['ffmpeg','-y','-loglevel','error','-i',tot[2],'-af','silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.03,apad=pad_dur=0.28','-ac','1','-c:a','aac','-b:a','40k','-movflags','+faststart',f],check=True)
    KQ[k]=[tot[0],C[k],tot[1],bool(tot[2])]
    if i%20==19:json.dump(KQ,open(T+'/kq.json','w'),ensure_ascii=False);print(i+1,'thay',doi,'còn lệch',sum(v[0]>0 for v in KQ.values()),int(time.time()-t0),'s',flush=True)
json.dump(KQ,open(T+'/kq.json','w'),ensure_ascii=False);print('xong',len(KQ),'thay',doi,'còn lệch',sum(v[0]>0 for v in KQ.values()),int(time.time()-t0),'s')
