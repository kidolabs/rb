// Dựng video một bước từ kịch bản JSON, vẽ bằng chính khối 3D của trang.
// PW=<thư mục playwright-core> PIPER=<lệnh piper> VOICE=<file .onnx> node dung-video.js kich-ban-1.json <url trang> <thư mục tạm> <file ra.mp4>
// Màu, kiểu khối và nền lấy từ trang được mở: /gan/ là GAN 355 S; khối cũ đã bỏ khỏi trang từ 30/12/2026, trang nguồn còn ở tools/gan/nguon.html (video để ở gan/video/).
// Chữ và giọng viết theo khối chuẩn (trắng đối vàng); trang tự đổi tên màu theo khối của bé bằng tr().
const {webkit}=require(process.env.PW),fs=require('fs'),path=require('path'),{execFile}=require('child_process');
const [,,kb,url,tmp,out]=process.argv,K=JSON.parse(fs.readFileSync(kb)),FPS=24,NGHI=.35;
const sh=(c,a)=>new Promise((r,j)=>execFile(c,a,{maxBuffer:1e8},(e,o,x)=>e?j(new Error(x||e)):r(o)));
const CSS=`#vd{position:fixed;inset:0;z-index:99999;background:var(--y);color:#101c38;font-family:'Baloo 2',sans-serif}#vd canvas{position:absolute;left:0;top:52px;width:540px;height:350px}
#vd header{background:#0b4fc4;color:#fff;height:46px;display:flex;justify-content:space-between;align-items:center;padding:0 18px;font-weight:700;font-size:21px}
#vb{position:absolute;right:16px;top:60px;background:#cf1f3a;color:#fff;border-radius:14px;font-weight:800;font-size:44px;line-height:1;padding:14px 18px 8px;min-width:44px;text-align:center}
#vs{position:absolute;left:14px;right:14px;bottom:14px;height:112px;background:#fff;border-radius:16px;display:flex;align-items:center;justify-content:center;text-align:center;padding:0 16px;font-size:27px;font-weight:700;line-height:1.22}
#vc{position:absolute;left:10px;right:10px;top:364px;height:44px;display:flex;gap:6px;justify-content:center}#vc b{background:#fff;border:2px solid #101c38;border-radius:10px;min-width:42px;padding:0 4px;font-size:25px;line-height:42px;font-weight:800;text-align:center}#vc b.x{opacity:.45}#vc b.n{background:#cf1f3a;color:#fff}#vd.ct canvas{height:308px}`;
// Bước 1 dựng ngược từ khối xong. Bước khác: "ca":k lấy khối + nước xoay từ L[bước].cases[k] của trang, viết lệch một nước là dừng.
// "xao" (kịch bản trọn khối): giải một khối xáo từ đầu tới cuối; "buoc" đổi tên bước, "khoi" chỉ cho xem tạm. Mọi nước phải trùng lời giải solve7 của trang.
// "xoay": một nước, đọc xong mới xoay. "chuoi": nhiều nước, vừa đọc vừa xoay. "ct": dải công thức. "doc": chữ để đọc khi khác phụ đề.
(async()=>{fs.mkdirSync(tmp,{recursive:true});const b=await webkit.launch();
const open=async()=>{const p=await(await b.newContext({viewport:{width:540,height:540},deviceScaleFactor:2})).newPage();await p.addInitScript(()=>localStorage.setItem('rb_gate','ok'));await p.goto(url);await p.waitForFunction(()=>window._app);await p.addStyleTag({content:CSS});
 await p.evaluate(K=>{const A=_app,W={28:25,30:43,32:16,34:52},UP=[1,3,5,7];document.body.insertAdjacentHTML('beforeend','<div id="vd"><header><span id="vt"></span><span id="vp"></span></header><canvas></canvas><div id="vb"></div><div id="vc"></div><div id="vs"></div></div>');
  const v=window.V=new A.View(document.querySelector('#vd canvas'),{still:1,zoom:1.02});
  const all=K.canh.filter(c=>c.xoay).map(c=>c.xoay),inv=m=>m[1]==='2'?m:m[1]?m[0]:m+"'",end=A.run(A.SOLVED,Array(K.quay).fill('y')),start=A.run(end,[...all].reverse().map(inv));
  const pet=s=>UP.filter(i=>W[s[i]]);let st=start,view=K.canh[0].nhin||[35,28],phan='';[...document.body.children].forEach(e=>{if(e.id!=='vd')e.style.display='none'});
  const L=A.L[K.buoc||0],B1=K.buoc===1,XAO=K.xao&&K.xao.split(' ');let cs=null,at=0,fl=[],ct=[],cp=0;const err=[],het=()=>{if(cs&&at!==fl.length)err.push('ca thiếu nước '+at+'/'+fl.length);
    if(cs&&L.keep)for(let f=0;f<6;f++){const c=[...Array(9).keys()].map(i=>st[f*9+i]).filter(L.keep).map(i=>i/9|0);if(new Set(c).size>1)err.push('ca chưa xong')}};
  if(XAO){view=[35,28];cs={};fl=[]}
  if(!B1){st=XAO?A.run(A.SOLVED,XAO):A.SOLVED;if(K.canh.some(c=>c.ct))document.getElementById('vd').className='ct'}
  const moi=c=>{const o={noi:A.tr(c.doc||c.noi),goc:c.noi,v0:view,xoay:c.xoay||'',nghi:c.nghi||0};if(c.nhin)view=c.nhin;o.v1=view;if(c.phan)phan=c.phan;o.phan=phan;
   if(c.ca!=null||c.xem!=null||c.dich!=null||c.khoi){het();cs=null;ct=[]}
   if(c.ca!=null){cs=L.cases[c.ca];st=cs.start;at=0;fl=cs.blocks.flatMap(b=>b.moves.map(m=>({m,hi:b.hi||[]})))}
   if(c.xem!=null)st=L.cases[c.xem].start;if(c.dich!=null)st=L.goal[c.dich][1];if(c.khoi)st=A.SOLVED;
   o.st=st;o.hi=c.sang?c.sang.map(i=>st[i]):c.xem!=null?L.cases[c.xem].blocks[0].hi||[]:cs?(fl[at]||fl.at(-1)).hi:[];
   if(c.ct!=null){ct=c.ct?c.ct.split(' '):[];cp=0}const ms=(c.chuoi||c.xoay||'').split(' ').filter(Boolean);if(ms.length&&cp>=ct.length)cp=0;o.ct=ct;o.cp=cp;
   ms.forEach((m,j)=>{if(cs&&fl[at+j]?.m!==m)err.push(c.noi+': '+m+' khác bài '+fl[at+j]?.m)});at+=ms.length;
   if(ms.length&&ct.length){if(ms.every((m,j)=>ct[cp+j]===m))cp+=ms.length;else if(cp)err.push(c.noi+': lệch dải công thức');else o.cp=-1}
   if(c.chuoi)o.chuoi=ms.flatMap((m,j)=>m[1]==='2'?[{m,j,u:m[0]},{m,j,u:m[0],hai:1}]:[{m,j,u:m}]);st=A.run(st,ms);return o};
  // trọn khối: một dòng nước duy nhất, không nhảy cóc giữa các bước
  let buoc=0;if(XAO)fl=A.solve7(st).blocks.flatMap((b,bi)=>b.moves.map(m=>({m,bi,buoc:b.step,hi:b.hi||[]})));
  const lien=c=>{const o={noi:A.tr(c.doc||c.noi),goc:c.noi,v0:view,xoay:c.xoay||'',nghi:c.nghi||0};if(c.nhin)view=c.nhin;o.v1=view;if(c.phan!=null)phan=c.phan;
   if(c.buoc!=null){buoc=c.buoc;if(fl[at]&&buoc&&fl[at].buoc!==buoc)err.push(c.noi+': khối đang ở bước '+fl[at].buoc)}o.phan=phan;o.buoc=buoc;
   const sang=c.sang?c.sang.map(i=>st[i]):null;
   const ms=(c.chuoi||c.xoay||'').split(' ').filter(Boolean);
   o.st=c.khoi==='xong'?A.SOLVED:c.khoi==='hoa'?A.run(A.SOLVED,['F2','R2','B2','L2']):st;o.hi=c.khoi?(c.sang||[]).map(i=>o.st[i]):sang||(c.trong?[]:(fl[at]||fl.at(-1)).hi);
   if(c.ct!=null){ct=c.ct?c.ct.split(' '):[];cp=0}if(ms.length&&cp>=ct.length)cp=0;o.ct=ct;o.cp=cp;
   ms.forEach((m,j)=>{const g=fl[at+j];if(!g||g.m!==m||g.buoc!==buoc)err.push(c.noi+': '+m+' khác bài '+(g?g.m+' bước '+g.buoc:'hết'))});at+=ms.length;
   if(ms.length&&ct.length){if(ms.every((m,j)=>ct[cp+j]===m))cp+=ms.length;else if(cp)err.push(c.noi+': lệch dải công thức');else o.cp=-1}
   if(c.chuoi)o.chuoi=ms.flatMap((m,j)=>m[1]==='2'?[{m,j,u:m[0]},{m,j,u:m[0],hai:1}]:[{m,j,u:m}]);st=A.run(st,ms);return o};
  window.S=XAO?K.canh.map(lien):!B1?K.canh.map(moi):K.canh.map(c=>{const o={noi:A.tr(c.noi),goc:c.noi,st,v0:view,hi:[],xoay:c.xoay||''};if(c.nhin)view=c.nhin;o.v1=view;if(c.phan)phan=c.phan;o.phan=phan;
   if(c.khoi)o.st=c.khoi==='xong'?end:A.run(A.SOLVED,['F2','R2','B2','L2']);
   if(c.sang)o.hi=c.sang.map(i=>o.st[i]);if(c.sangtren!=null)o.hi=[o.st[c.sangtren],W[o.st[c.sangtren]]];
   const up=ms=>{const n=A.run(st,ms),a=pet(st).map(i=>st[i]),x=pet(n).map(i=>n[i]).find(q=>!a.includes(q));return x==null?[]:[x,W[x]]};
   if(c.canh)o.hi=up(c.canh.split(' '));if(c.xoay&&c.xoay[0]!=='y'){o.hi=up([c.xoay]);if(!o.hi.length&&c.xoay[0]==='F')o.hi=[st[7],W[st[7]]].filter(q=>q!=null);o.dem=[pet(st).length,pet(A.mv(st,c.xoay)).length]}
   if(c.xoay)st=A.mv(st,c.xoay);o.nghi=c.nghi||0;return o});
  if(!B1&&!XAO)het();window.X=XAO?{ok:!err.length&&at===fl.length&&A.isSolved(st),cen:1,err,at,can:fl.length,ke:fl.slice(at,at+8).map(q=>q.m)}:B1?{ok:A.isSolved(st),cen:[4,13,22,31,40,49].every(i=>start[i]===i)}:{ok:!err.length&&(K.buoc!==7&&K.buoc||A.isSolved(st)),cen:1,err};
  // chữ đưa vào trang để nguyên màu chuẩn: MutationObserver của trang tự đổi, gọi tr() nữa là đổi hai lần
  window.show=(i,ph,k,q0=0)=>{const s=S[i],e=k<.5?2*k*k:1-2*(1-k)**2,cq=s.chuoi&&s.chuoi[q0],m=cq?cq.m:s.xoay;const bu=s.buoc??K.buoc;document.getElementById('vt').textContent=bu?'Bước '+bu+': '+(K.tenBuoc?K.tenBuoc[bu]:K.ten):K.ten;document.getElementById('vp').textContent=s.phan.replace('Phần','').trim()?s.phan:'';
   document.getElementById('vs').textContent=s.goc;const B=document.getElementById('vb');B.hidden=!m;B.style.display=m?'':'none';B.textContent=m==='y'?'←':m==="y'"?'→':m;const now=s.cp<0||!m?-1:s.cp+(cq?cq.j:0);document.getElementById('vc').innerHTML=(s.ct||[]).map((x,j)=>`<b class="${j===now?'n':s.cp>=0&&j<(m?now:s.cp)&&s.cp<s.ct.length?'x':''}">${x}</b>`).join('');
   v.keep=bu||s.buoc==null?A.L[bu].keep:null;v.hi=s.hi;v.arrow=m&&ph!=='turn'&&ph!=='end'?m:null;v.anim=null;v.st=s.st;const q=ph==='look'?e:1;v.yaw=s.v0[0]+(s.v1[0]-s.v0[0])*q;v.pitch=s.v0[1]+(s.v1[1]-s.v0[1])*q;
   if(ph==='turn'||ph==='turn2'){const u=m[1]==='2'?m[0]:m;if(ph==='turn2'){v.st=A.mv(v.st,u);v.arrow=null}v.anim={m:u,a:(m[1]==="'"?-1:1)*Math.PI/2*e}}
   if(ph==='end'&&m)v.st=A.mv(s.st,m);
   if(cq){v.st=A.run(s.st,s.chuoi.slice(0,q0).map(q=>q.u));v.arrow=ph==='cho'?m:null;if(ph==='lat')v.anim={m:cq.u,a:(cq.u[1]==="'"?-1:1)*Math.PI/2*e};if(ph==='xong')v.st=A.mv(v.st,cq.u)}
   v.draw()}},K);
 await p.evaluate(()=>document.fonts.load("800 30px 'Baloo 2'",'Bước ậ'));await p.waitForTimeout(500);return p};
const p0=await open(),{S,X}=await p0.evaluate(()=>({S,X}));if(!X.ok||!X.cen)throw new Error('kịch bản sai '+JSON.stringify(X));
console.log(S.filter(s=>s.xoay).map(s=>s.xoay+(s.dem?':'+s.dem.join('→'):'')).join('  '));
// giọng: mỗi câu một file, hình chạy theo độ dài giọng
fs.writeFileSync(path.join(tmp,'cau.txt'),S.map(s=>s.noi).join('\n')+'\n');
const say=async(s,i)=>{const f=path.join(tmp,`c${i}.wav`);if(!fs.existsSync(f)||fs.existsSync(f+'.txt')&&fs.readFileSync(f+'.txt','utf8')!==s.noi){await sh(process.env.PIPER,['-m',process.env.VOICE,'--length-scale','1.22','--sentence-silence','0.35','-f',f,'--',s.noi]);fs.writeFileSync(f+'.txt',s.noi)}return+(await sh('ffprobe',['-v','error','-show_entries','format=duration','-of','csv=p=0',f]))};
if(process.env.CHI_KIEM){console.log('kịch bản đúng',S.length,'câu');process.exit(0)}
// XEM=1: chỉ chụp một khung mỗi câu (lúc vừa đọc xong, trước khi xoay) để soi bằng mắt
if(process.env.XEM){for(let i=0;i<S.length;i++){await p0.evaluate(([i,c])=>show(i,c?'cho':'hold',1,0),[i,!!S[i].chuoi]);await p0.screenshot({path:path.join(tmp,`x${String(i).padStart(3,0)}.jpg`),type:'jpeg',quality:80})}process.exit(0)}
const D=[];for(let i=0;i<S.length;i+=4)D.push(...await Promise.all(S.slice(i,i+4).map((s,j)=>say(s,i+j))));
// danh sách khung: chỉ chụp khung có chuyển động, đoạn đứng yên dùng một khung
const F=[],T=[];let t=0;S.forEach((s,i)=>{const add=(ph,k,n,q)=>{F.push({i,ph,k,n,q});t+=n/FPS};
 if(s.v0+''!==s.v1+'')for(let k=0;k<18;k++)add('look',(k+1)/18,1);T.push(t);if(s.chuoi){const c=s.chuoi,n=c.filter(q=>!q.hai).length,LAT=15,cho=Math.max(7,Math.round(((D[i]+.1)*FPS-c.length*LAT)/n));c.forEach((q,j)=>{if(!q.hai)add('cho',1,cho,j);for(let k=0;k<LAT;k++)add('lat',(k+1)/LAT,1,j)});add('xong',1,Math.ceil((NGHI+s.nghi)*FPS),c.length-1);return}
 add('hold',1,Math.ceil((D[i]+(s.xoay?.15:NGHI)+s.nghi)*FPS));
 if(s.xoay){for(const ph of s.xoay[1]==='2'?['turn','turn2']:['turn']){for(let k=0;k<20;k++)add(ph,(k+1)/20,1);if(ph==='turn'&&s.xoay[1]==='2')F[F.length-1].n+=6,t+=6/FPS}add('end',1,Math.ceil(NGHI*FPS))}});
// Phần chữ chỉ chụp màn hình khi chữ đổi (nền); khối 3D vẽ thẳng từ canvas đè lên nền. Chụp màn hình từng khung thì rất chậm và dễ quá giờ khi máy bận.
const N=2,ps=[p0,...await Promise.all(Array.from({length:N-1},open))],NEN=new Map();
await Promise.all(ps.map(p=>p.evaluate(()=>{const g=id=>document.getElementById(id),o=document.createElement('canvas');o.width=o.height=1080;const x=o.getContext('2d'),cv=document.querySelector('#vd canvas'),I={};
 window.khoa=()=>['vt','vp','vs','vc','vb'].map(k=>g(k).innerHTML).join('|')+g('vb').style.display;window.an=a=>{cv.style.visibility=a?'hidden':''};
 window.nen=async(k,u)=>{const i=new Image();i.src=u;await i.decode();I[k]=i};window.co=k=>!!I[k];
 window.ghep=k=>{const i=I[k],r=cv.getBoundingClientRect();x.drawImage(i,0,0,1080,1080);x.drawImage(cv,r.x*2,r.y*2,r.width*2,r.height*2);
  for(const e of[g('vb'),g('vs'),...document.querySelectorAll('#vc b')]){const r=e.getBoundingClientRect(),q=parseFloat(getComputedStyle(e).borderRadius)*2||0;if(!r.width)continue;x.save();x.beginPath();x.roundRect(r.x*2,r.y*2,r.width*2,r.height*2,q);x.clip();x.globalAlpha=+getComputedStyle(e).opacity;x.drawImage(i,0,0,1080,1080);x.restore()}
  return o.toDataURL('image/jpeg',.93)}})));
await Promise.all(ps.map(async(p,w)=>{for(let j=w;j<F.length;j+=N){const f=F[j],[k,co]=await p.evaluate(f=>{show(f.i,f.ph,f.k,f.q);const k=khoa();return[k,co(k)]},f);
 if(!co){if(!NEN.has(k))NEN.set(k,(async()=>{await p.evaluate(()=>an(1));const x=await p.screenshot({type:'png',timeout:180000});await p.evaluate(()=>an(0));return'data:image/png;base64,'+x.toString('base64')})());await p.evaluate(([k,u])=>nen(k,u),[k,await NEN.get(k)])}
 fs.writeFileSync(path.join(tmp,`f${String(j).padStart(5,0)}.jpg`),Buffer.from((await p.evaluate(k=>ghep(k),k)).split(',')[1],'base64'))}}));await b.close();
fs.writeFileSync(path.join(tmp,'f.txt'),F.map((f,j)=>`file 'f${String(j).padStart(5,0)}.jpg'\nduration ${(f.n/FPS).toFixed(6)}`).join('\n')+`\nfile 'f${String(F.length-1).padStart(5,0)}.jpg'\n`);
const au=S.flatMap((_,i)=>['-i',path.join(tmp,`c${i}.wav`)]),fl=S.map((_,i)=>`[${i+1}:a]adelay=${Math.round(T[i]*1000)}[a${i}]`).join(';')+';'+S.map((_,i)=>`[a${i}]`).join('')+`amix=inputs=${S.length}:normalize=0,loudnorm=I=-16:TP=-1.5,aresample=44100,apad[a]`;
await sh('ffmpeg',['-v','error','-y','-f','concat','-i',path.join(tmp,'f.txt'),...au,'-filter_complex',fl,'-map','0:v','-map','[a]','-r',''+FPS,'-t',t.toFixed(3),'-c:v','libx264','-profile:v','high','-vf',`fps=${FPS},tpad=stop_mode=clone:stop_duration=20,scale=in_range=pc:out_range=tv,format=yuv420p`,'-color_range','tv','-crf','21','-preset','medium','-c:a','aac','-b:a','96k','-movflags','+faststart',out]);
const pi=F.findIndex(f=>S[f.i].phan&&f.ph==='hold');await sh('ffmpeg',['-v','error','-y','-i',path.join(tmp,`f${String(pi).padStart(5,0)}.jpg`),'-vf','scale=720:-2','-q:v','5',out.replace(/mp4$/,'jpg')]);
fs.writeFileSync(path.join(tmp,'moc.json'),JSON.stringify(S.map((s,i)=>[+T[i].toFixed(2),s.xoay,s.noi])));console.log('khung',F.length,'dài',t.toFixed(1),'giây')})().catch(e=>{console.error(e);process.exit(1)});
