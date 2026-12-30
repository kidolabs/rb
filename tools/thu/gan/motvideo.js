// motvideo.js <url gốc/>: mỗi lúc chỉ một video chạy (video của trang, hai khung Facebook, bài giảng 3D)
const {webkit}=require(process.env.PW),U=process.argv[2]||'http://127.0.0.1:8798/';let hong=0;const ok=(t,d,x='')=>{if(!d)hong++;console.log(d?'PASS':'FAIL',t,x)};
(async()=>{const b=await webkit.launch(),c=await b.newContext({viewport:{width:1280,height:900}}),p=await c.newPage(),loi=[];p.on('pageerror',e=>loi.push(e.message));await c.addInitScript(()=>localStorage.setItem('rb_gate','ok'));
 await c.route(/facebook\.com/,r=>r.fulfill({contentType:'text/html',body:'<body style="height:100vh;background:#246">khung</body>'}));
 await p.goto(U+'gan/#buoc-1');await p.waitForFunction(()=>window._app);await p.waitForTimeout(500);
 const tt=()=>p.evaluate(()=>({mv:!document.getElementById('mv').paused,bai:!!_app.P.playing,nap:window.dau&&[...document.querySelectorAll('#s-hoc iframe')].map((f,i)=>+(f!==dau[i]))})),k=p.locator('#s-hoc iframe');ok('trang bước 1 có 2 khung Facebook',await k.count()===2);
 await p.evaluate(()=>{window.dau=[...document.querySelectorAll('#s-hoc iframe')]});
 for(let i=0;i<2;i++){await k.nth(i).scrollIntoViewIfNeeded();await p.waitForTimeout(400)}
 const video=()=>p.evaluate(()=>{const v=document.getElementById('mv');v.muted=true;return v.play()});
 await video();await p.waitForTimeout(300);let t=await tt();ok('video của trang chạy được',t.mv);
 await p.evaluate(()=>{_app.P.play()});await p.waitForTimeout(300);t=await tt();ok('mở bài giảng thì video dừng',t.bai&&!t.mv,JSON.stringify(t));
 await video();await p.waitForTimeout(300);t=await tt();ok('mở video thì bài giảng dừng',t.mv&&!t.bai,JSON.stringify(t));
 await k.nth(0).click();await p.waitForTimeout(600);t=await tt();ok('chạm khung 1 thì video dừng, khung 1 giữ nguyên',!t.mv&&t.nap.join()==='0,0',JSON.stringify(t));
 await k.nth(1).click();await p.waitForTimeout(900);t=await tt();ok('chạm khung 2 thì khung 1 tắt',t.nap.join()==='1,0',JSON.stringify(t));
 await video();await p.waitForTimeout(900);t=await tt();ok('mở video thì khung 2 tắt',t.mv&&t.nap.join()==='1,1',JSON.stringify(t));
 await k.nth(1).click();await p.waitForTimeout(600);t=await tt();ok('chạm lại khung 2 thì video dừng',!t.mv&&t.nap.join()==='1,1',JSON.stringify(t));
 ok('không lỗi trang',!loi.length,loi.join());await b.close();console.log(hong?'HONG '+hong:'DAT');process.exit(hong?1:0)})().catch(e=>{console.log('FAIL',e.message);process.exit(1)});
