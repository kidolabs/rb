// Thử giọng: PW=<playwright-core> node thu-giong.js <url trang> [số khối xáo mới mỗi kiểu, mặc định 3000]
// 1) khối xáo mới có câu nào thiếu file; 2) từng chỗ có tiếng phát đúng file, tắt tiếng là dừng, thiếu file vẫn chạy tiếp bằng phụ đề.
const {webkit}=require(process.env.PW),K=require('./liet-ke.js'),[,,url,n=3000]=process.argv;let hong=0;
const ok=(t,d,x='')=>{if(!d)hong++;console.log(d?'PASS':'FAIL',t,x)};
const nghe=()=>{const A=_app,g=A.GV.au;window.N=[];const f0=fetch;window.ten=new Map();window.fetch=async(...a)=>{const r=await f0(...a);return r};
 const u0=URL.createObjectURL;let cuoi=null;window.fetch=async(...a)=>{const r=await f0(...a),m=/giong\/(\w+)\.m4a/.exec(a[0]);if(m){const ab=r.arrayBuffer.bind(r);r.arrayBuffer=async()=>{const x=await ab();cuoi=m[1];x._m=m[1];ten.set(x.byteLength+':'+new Uint8Array(x).slice(-64).join(),m[1]);return x}}return r};
 URL.createObjectURL=b=>{const u=u0.call(URL,b);b.arrayBuffer().then(x=>ten.set(u,ten.get(x.byteLength+':'+new Uint8Array(x).slice(-64).join())));return u};
 g.addEventListener('playing',()=>{const m=ten.get(g.src);if(m&&N.at(-1)!==m)N.push(m)})};
(async()=>{const b=await webkit.launch();
 await Promise.all(Object.keys(K.KHOI).map(async k=>{const p=await K.mo(b,url,k),co=new Set(Object.keys(JSON.parse(require('fs').readFileSync(__dirname+'/cau.json'))));const m=new Map(await p.evaluate(K.coDinh));for(let i=0;i<n;i+=500)for(const x of await p.evaluate(K.xao,500))m.set(...x);const th=[...m].filter(x=>!co.has(x[0])).map(x=>x[1]);ok(`khối ${k}: ${n} khối xáo mới, ${m.size} câu`,!th.length,th.length?'thiếu: '+th.join(' | '):'')}));
 const mo=async()=>{const p=await K.mo(b,url,'be');p.loi=[];p.on('pageerror',e=>p.loi.push(e.message));p.on('response',r=>{if(/giong\//.test(r.url())&&r.status()!==200)p.loi.push(r.status()+' '+r.url())});await p.evaluate(nghe);return p};
 const C=JSON.parse(require('fs').readFileSync(__dirname+'/cau.json')),doc=async p=>(await p.evaluate(()=>N)).map(m=>C[m]);
 await Promise.all([
 (async()=>{const p=await mo();await p.evaluate(()=>location.hash='buoc-2');await p.waitForTimeout(600);const nut=p.locator('#s-hoc [data-a=play]:visible').first();await nut.click();await p.waitForTimeout(9000);const d=await doc(p);ok('bài giảng 3D đọc liền mạch',d.length>=2,d.join(' / '));
  await p.locator('#s-hoc .vo:visible').first().click();await p.waitForTimeout(300);ok('tắt tiếng là im ngay',await p.evaluate(()=>_app.GV.au.paused));const a=(await doc(p)).length;await p.waitForTimeout(2500);ok('tắt tiếng thì không đọc nữa',(await doc(p)).length===a);
  ok('nút đổi chữ',(await p.locator('#s-hoc .vo:visible').first().textContent())==='Bật tiếng');ok('bài giảng không lỗi',!p.loi.length,p.loi.join())})(),
 (async()=>{const p=await mo();await p.evaluate(()=>location.hash='choi');await p.waitForTimeout(600);await p.evaluate(()=>document.getElementById('gvo')&&_app.GV.doc('Xoay mặt trước hai lần. Giỏi quá!'));const d=await doc(p);ok('đọc hai câu nối nhau, đúng thứ tự',d.join('|')==='Xoay mặt trước hai lần.|Giỏi quá!',d.join('|'));
  const t=await p.evaluate(async()=>{const t=Date.now();await _app.GV.doc('Câu này không có file nào hết đó nha.');return[Date.now()-t,[..._app.GV.thieu]]});ok('thiếu file: chờ theo độ dài rồi đi tiếp',t[0]>1500&&t[0]<8000&&t[1].length===1,t.join(' '));
  const c=await p.evaluate(async()=>{const x=_app.GV.doc('Xoay mặt trước hai lần. Giỏi quá!');await new Promise(r=>setTimeout(r,500));const y=_app.GV.doc('Xong cả khối rồi!');await x;await y;return 1});await p.waitForTimeout(200);const e=(await doc(p)).slice(-2);ok('đọc câu mới thì câu cũ dừng',e.join('|')==='Xoay mặt trước hai lần.|Xong cả khối rồi!',e.join('|'));ok('không gọi giọng máy',await p.evaluate(()=>!document.documentElement.innerHTML.includes('speech'+'Synthesis')))})()]);
 await b.close();console.log(hong?'HỎNG '+hong:'ĐẠT HẾT');process.exit(hong?1:0)})().catch(e=>{console.error(e);process.exit(1)});
