// nấc 1: sai lần đầu được gợi ý và chọn lại; đúng 2 lần liền thì mời tự xoay trên màn hình. node tu.js <url />
const {webkit,devices}=require(process.env.PW);const U=process.argv[2],D=process.argv[3];let bad=0;const ok=(n,c,x='')=>{if(!c)bad++;console.log(c?'ok  ':'FAIL',n,x)};
setTimeout(()=>{console.log('FAIL quá 80s');process.exit(1)},80000);
(async()=>{const b=await webkit.launch(),c=await b.newContext(devices['iPhone 13']),p=await c.newPage(),er=[];p.on('pageerror',e=>er.push(e.message));p.setDefaultTimeout(15000);
await p.addInitScript(()=>localStorage.setItem('rb_gate','ok'));
const mo=async hb=>{await p.goto(U+'#choi');await p.reload();await p.waitForFunction(()=>window._app);await p.waitForTimeout(400);await p.evaluate(hb=>{const A=_app;A.store.hb=hb;window.__noi=[];A.GV.doc=async t=>{__noi.push(t);await new Promise(r=>setTimeout(r,20))};A.FV.st=A.run(A.SOLVED,"R U F2 L' D B2 R' U2 F D2".split(' '));A.FV.draw();gsp.click();gsp.click()},hb);await p.click('#qh');await p.click('#gbg');await p.waitForFunction(()=>!!_app.BG)};
const nut=()=>p.evaluate(()=>[...document.querySelectorAll('#bga button:not([disabled])')].map(x=>x.textContent));
const doi=async f=>{for(let i=0;i<700;i++){const n=await nut();if(n.length&&(!f||f(n)))return n;await p.waitForTimeout(20)}throw Error('không thấy nút: '+await p.evaluate(()=>bga.innerHTML+bgs.textContent))};
const hoi=n=>!/^(Làm xong|Đoạn tiếp|Cho xem|Xoay giúp)/.test(n[0]);
// A: chọn sai lần đầu
await mo({});let sai=0;for(let k=0;k<6&&!sai;k++){const n=await doi();if(!hoi(n)){await p.click('#bga button >> nth=0');await p.waitForTimeout(60);continue}
 await p.click('#bga button >> nth=0');await p.waitForTimeout(250);if(await p.evaluate(()=>!!document.querySelector('#bga .thu'))){sai=1;const e=await p.evaluate(()=>({d:document.querySelectorAll('#bga .dung').length,n:document.querySelectorAll('#bga button:not([disabled])').length,noi:__noi.slice(-6),hb:_app.store.hb}));if(D)await p.screenshot({path:D+'/tu-sai.png'});
  ok('sai lần đầu: không lộ đáp án, còn chọn lại',!e.d&&e.n>=2,JSON.stringify(e.hb));ok('có đọc gợi ý chỗ nhìn',e.noi.some(t=>/^Nhìn|^Góc|^Chỉ nhìn|^Tìm|^Lấy/.test(t)),e.noi.join(' | '))}else await p.waitForTimeout(100)}
ok('đã gặp một câu chọn sai',sai);
// B: đã thạo hết -> tự xoay
await mo({'1':2,'1h':2,2:2,3:2,4:2,5:2,6:2,7:2});await doi(n=>/^Cho xem/.test(n[0]));if(D)await p.screenshot({path:D+'/tu-xoay.png'});
const vao=()=>p.evaluate(()=>!!_app.BG.tu&&!_app.BG.m);
const xoay=async m=>{for(let i=0;i<300&&!await vao();i++)await p.waitForTimeout(20);await p.evaluate(m=>{const A=_app;A.FV.st=A.mv?A.mv(A.FV.st,m):A.run(A.FV.st,[m]);A.FV.draw();A.FV.onDrag(m)},m)};
const it=()=>p.evaluate(()=>{const g=_app.G;return{m:g.fl[g.i].m,bi:g.fl[g.i].bi,i:g.i,st:_app.FV.st.join()}});
const a=await it(),thu=[];let ve=0,nhan=0;for(const f of ['D','B','L','F','R']){const c=await it();if(c.m[0]===f)continue;const n0=await p.evaluate(()=>__noi.length);await xoay(f);for(let i=0;i<200&&!await vao();i++)await p.waitForTimeout(20);
 const x=await it(),noi=await p.evaluate(n=>__noi.slice(n),n0),v=noi.some(t=>t.startsWith('Chưa đúng nên khối tự quay về'));thu.push(f+'/'+c.m+':'+(v?'về':'nhận'));if(v){ve++;ok('xoay sai '+f+': khối về đúng chỗ cũ',x.st===c.st&&x.i===c.i)}else{nhan++;ok('nước '+f+' được nhận thì phải tới đích',await p.evaluate(()=>_app.isSolved(_app.run(_app.FV.st,_app.G.fl.slice(_app.G.i).map(q=>q.m)))||_app.G.need!==undefined),noi.join(' | '))}if(ve)break}
ok('có nước sai bị quay về',ve>0,thu.join(' '));
let n=0;await p.evaluate(()=>{__noi=[]});for(;n<30;n++){const c=await it();if(await p.evaluate(()=>[...document.querySelectorAll('#bga button')].some(b=>/^Đoạn tiếp/.test(b.textContent))))break;await xoay(c.m);await p.waitForTimeout(80);const x=await p.evaluate(()=>__noi.includes(_app.BGL.tuX));if(x)break}
await p.waitForTimeout(300);ok('tự xoay hết đoạn thì được khen',await p.evaluate(()=>__noi.includes(_app.BGL.tuX)),(n+1)+' nước');
await doi(n=>/^Cho xem/.test(n[0]));const g0=await it();await p.click('#bga button >> nth=1');await p.waitForTimeout(900);const g1=await it();ok('Xoay giúp một nước',g1.i>g0.i);
const st=await p.evaluate(()=>_app.isSolved(_app.run(_app.FV.st,_app.G.fl.slice(_app.G.i).map(q=>q.m))));ok('khối và lời giải còn khớp nhau',st);
ok('0 lỗi trang',!er.length,er.join());await b.close();console.log(bad?bad+' FAIL':'TẤT CẢ ĐẠT');process.exit(bad?1:0)})().catch(e=>{console.log('FAIL',e.message);process.exit(1)});
