// Dựng file tiếng cho mọi câu trang có thể đọc: giong/<mã câu>.m4a. Chỉ dựng câu còn thiếu, không xoá gì.
// PW=<playwright-core> PIPER=<lệnh piper> VOICE=<file .onnx> node dung-giong.js <url trang> <thư mục tạm mới> [số khối xáo mỗi kiểu, mặc định 24000]
const {webkit}=require(process.env.PW),K=require('./liet-ke.js'),fs=require('fs'),path=require('path'),{execFile}=require('child_process');
const [,,url,tmp,n=24000]=process.argv,RA=path.join(__dirname,'../../giong'),FF=process.env.FFMPEG||'ffmpeg';
const sh=(c,a)=>new Promise((r,j)=>execFile(c,a,{maxBuffer:1e8},(e,o,x)=>e?j(new Error(x||e)):r(o)));
(async()=>{fs.mkdirSync(tmp,{recursive:true});fs.mkdirSync(RA,{recursive:true});const b=await webkit.launch(),all=new Map();
 await Promise.all(Object.keys(K.KHOI).flatMap(k=>[k,k]).map(async k=>{const p=await K.mo(b,url,k);for(const x of await p.evaluate(K.coDinh))all.set(...x);for(let i=0;i<n/2;i+=500)for(const x of await p.evaluate(K.xao,500))all.set(...x)}));await b.close();
 const thieu=[...all].filter(([m])=>!fs.existsSync(path.join(RA,m+'.m4a')));console.log('tổng',all.size,'câu, cần dựng',thieu.length);
 fs.writeFileSync(path.join(__dirname,'cau.json'),JSON.stringify(Object.fromEntries([...all].sort((x,y)=>x[1]<y[1]?-1:1)),null,0).replace(/","/g,'",\n"')+'\n');
 const L=3,nhom=Array.from({length:L},(_,i)=>thieu.filter((_,j)=>j%L===i)).filter(x=>x.length); // 3 máy đọc cùng lúc
 await Promise.all(nhom.map(async(ds,i)=>{const d=path.join(tmp,'w'+i),f=path.join(tmp,`c${i}.txt`);if(fs.existsSync(d)&&fs.readdirSync(d).length)throw Error('thư mục tạm phải mới: '+d);fs.mkdirSync(d,{recursive:true});fs.writeFileSync(f,ds.map(x=>x[1]).join('\n')+'\n');
  await sh(process.env.PIPER,['-m',process.env.VOICE,'--length-scale','1.22','-i',f,'-d',d,'--output-dir-naming','timestamp']);
  const w=fs.readdirSync(d).filter(x=>x.endsWith('.wav')).sort((a,b)=>BigInt(a.slice(0,-4))<BigInt(b.slice(0,-4))?-1:1);if(w.length!==ds.length)throw Error(`nhóm ${i}: ${ds.length} câu mà ra ${w.length} file`);
  for(let j=0;j<w.length;j++)await sh(FF,['-y','-loglevel','error','-i',path.join(d,w[j]),'-af','silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.03,apad=pad_dur=0.28','-ac','1','-c:a','aac','-b:a','40k','-movflags','+faststart',path.join(RA,ds[j][0]+'.m4a')]);}));
 console.log('xong')})().catch(e=>{console.error(e);process.exit(1)});
