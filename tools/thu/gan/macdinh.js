// macdinh.js <url gốc/>: / phải mở GAN, giữ phần sau #, khoá mã còn chạy, không còn lối sang khối cũ, tab Giải dễ hiện đúng ở mọi cỡ màn
const {webkit}=require(process.env.PW),U=process.argv[2]||'http://127.0.0.1:8799/',D=process.env.TAM;let hong=0;
const ok=(t,d,x='')=>{if(!d)hong++;console.log(d?'PASS':'FAIL',t,x)};
(async()=>{const b=await webkit.launch();
 const mo=async(w,h,duong,khoa)=>{const c=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:w<600?2:1}),p=await c.newPage();p.loi=[];p.on('pageerror',e=>p.loi.push(e.message));p.on('response',r=>{if(r.url().startsWith(U)&&r.status()>=400)p.loi.push(r.status()+' '+r.url())});
  if(!khoa)await c.addInitScript(()=>{try{localStorage.setItem('rb_gate','ok')}catch(e){}});await p.goto(U+duong);await p.waitForURL(/\/gan\//);await p.waitForFunction(()=>window._app);return p};
 {const p=await mo(390,844,'',true);ok('chưa nhập mã thì vẫn khoá',await p.evaluate(()=>document.documentElement.classList.contains('lock')&&!!document.getElementById('gate').offsetHeight));await p.context().close()}
 {const p=await mo(390,844,'#buoc-3');ok('/#buoc-3 vào đúng bước 3',p.url().endsWith('/gan/#buoc-3')&&await p.evaluate(()=>!document.getElementById('s-hoc').hidden),p.url());
  ok('không còn chữ hay lối sang khối cũ',await p.evaluate(()=>!document.querySelector('a[href="../"],.qua,[data-s=be]')&&!/khối cũ(?!\p{L})/iu.test(document.body.textContent)));ok('không lỗi trang',!p.loi.length,p.loi.join());await p.context().close()}
 {const p=await mo(390,844,'');await p.evaluate(()=>localStorage.setItem('rubik-gan',JSON.stringify({done:{'buoc-1':1},sch:[0,1,2,5,3,4]})));await p.reload();await p.waitForFunction(()=>window._app);
  const s=await p.evaluate(()=>({mau:_app.VN&&JSON.parse(localStorage.getItem('rubik-gan')),chuan:document.documentElement.classList.contains('chuan')}));ok('màu khối cũ đã lưu thì về GAN, giữ tiến độ',s.chuan&&s.mau.sch.join()==='0,1,2,3,4,5'&&s.mau.done['buoc-1']===1,JSON.stringify(s));await p.context().close()}
 for(const [w,h] of [[320,568],[390,844],[768,1024],[1280,900]]){const p=await mo(w,h,'');
  const n=await p.evaluate(()=>({tran:document.documentElement.scrollWidth>innerWidth,nut:[...document.querySelectorAll('nav button')].map(b=>{const r=b.getBoundingClientRect();return[b.textContent,Math.round(r.left),Math.round(r.right),b.scrollWidth>b.clientWidth,Math.round(r.height)]})}));
  ok(w+' đủ 6 tab, không tràn, không cắt chữ',n.nut.length===6&&!n.tran&&n.nut.every(x=>x[1]>=0&&x[2]<=w&&!x[3]&&x[4]<60),JSON.stringify(n.nut));
  await p.click('nav [data-tab=giai-de]');await p.waitForTimeout(6000);
  const r=await p.evaluate(()=>{const f=document.querySelector('#s-giai-de iframe').getBoundingClientRect();return{w:f.width,h:f.height,top:f.top,hien:[...document.querySelectorAll('main>section:not([hidden])')].map(s=>s.id).join(),chon:document.querySelector('nav [aria-current]').dataset.tab,tran:document.documentElement.scrollWidth>innerWidth}});
  ok(w+' tab Giải dễ mở đúng',r.hien==='s-giai-de'&&r.chon==='giai-de'&&!r.tran&&r.w>=240&&Math.abs(r.h/r.w-16/9)<.02,JSON.stringify(r));
  const fr=p.frames().find(f=>/facebook\.com\/plugins\/video/.test(f.url())),v=fr?await fr.evaluate(()=>({video:document.querySelectorAll('video').length,chu:document.body.innerText.slice(0,120)})).catch(e=>({loi:e.message})):null;ok(w+' khung Facebook có video',v&&v.video>0,JSON.stringify(v));
  if(D)await p.screenshot({path:`${D}/reel-${w}.png`});
  await p.click('nav [data-tab=choi]');ok(w+' rời tab thì ẩn video',await p.evaluate(()=>document.getElementById('s-giai-de').hidden&&!document.getElementById('s-choi').hidden));ok(w+' không lỗi trang',!p.loi.length,p.loi.join());await p.context().close()}
 await b.close();console.log(hong?'HONG '+hong:'DAT');process.exit(hong?1:0)})().catch(e=>{console.log('FAIL',e.message);process.exit(1)});
