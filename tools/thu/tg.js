// "Bé tự giải": kéo thật bằng tay, lùi, làm lại, gợi ý 3 nấc, thuộc sau 2 lần, bấm giờ, kỷ lục. node tg.js <url /> <thư mục ảnh> [ip|se|pc]
const {webkit,devices}=require(process.env.PW);const [,,U,D,co='ip',bc='1,2,3,4,5,6,7']=process.argv;let bad=0;const ok=(n,c,x='')=>{if(!c)bad++;console.log(c?'ok  ':'FAIL',n,x)};
const V={ip:devices['iPhone 13'],se:{...devices['iPhone SE'],viewport:{width:320,height:568}},pc:{viewport:{width:1280,height:800}}};
setTimeout(()=>{console.log('FAIL quá 80s');process.exit(1)},80000);
(async()=>{const b=await webkit.launch(),c=await b.newContext(V[co]),p=await c.newPage(),er=[];p.on('pageerror',e=>er.push(e.message));p.setDefaultTimeout(8000);
await p.addInitScript(()=>localStorage.setItem('rb_gate','ok'));await p.goto(U+'#buoc-1');await p.waitForFunction(()=>window._app&&_app.TG);
await p.evaluate(()=>{window.__noi=[];_app.GV.doc=async t=>{__noi.push(t)}});
const nut=t=>p.click(`#tgb [data-t=${t}]`),st=()=>p.evaluate(()=>_app.TV.st.join()),ranh=()=>p.waitForFunction(()=>!_app.TG.ban&&!_app.TV.anim);
const di=ms=>p.evaluate(ms=>{const A=_app;for(const m of ms){if(A.TG.xong)break;A.TV.st=A.mv(A.TV.st,m);A.tgDi(m)}},ms),giai=async()=>di(await p.evaluate(()=>_app.TG.ms)),xong=()=>p.evaluate(()=>_app.TG.xong);
// kéo thật bằng chuột trên khối
await p.waitForTimeout(900);await p.locator('#tgv').scrollIntoViewIfNeeded();await p.waitForTimeout(200);const s0=await st(),r=await p.locator('#tgv').boundingBox(),o=await p.evaluate(()=>{const v=_app.TV,e=v.polys.find(q=>q.i===22);let x=0,y=0;e.Q.forEach(q=>{x+=q[0]/4;y+=q[1]/4});return[x,y]});
await p.mouse.move(r.x+o[0]-30,r.y+o[1]-55);await p.waitForTimeout(50);const c8=await p.evaluate(()=>{const e=_app.TV.polys.find(q=>q.i===20);let x=0,y=0;e.Q.forEach(q=>{x+=q[0]/4;y+=q[1]/4});return[x,y]});
await p.mouse.move(r.x+c8[0],r.y+c8[1]);await p.mouse.down();for(let k=1;k<9;k++)await p.mouse.move(r.x+c8[0]-k*9,r.y+c8[1]-k*3);await p.mouse.up();await p.waitForTimeout(400);
const s1=await st();ok('kéo một lớp trên khối là xoay',s1!==s0);if(!await xong()){await nut('lui');await ranh();ok('Lùi lại về đúng thế cũ',await st()===s0)}else await nut('moi');
for(const x of bc.split(',').map(Number)){await p.evaluate(x=>{location.hash='buoc-'+x},x);await p.waitForFunction(x=>_app.TG&&_app.TG.x===x,x);const n=await p.locator('#tgd button').count();
 for(let i=0;i<n;i++){await p.click(`#tgd button >> nth=${i}`);const ten=x+'-'+await p.evaluate(()=>_app.TG.dt[0]);
  // chỉ dùng gợi ý tới lúc xong
  let g=0;const t0=await p.evaluate(()=>__noi.length);while(!await xong()&&g<70){await nut('gy');await ranh();g++;const a=await p.evaluate(()=>({m:_app.TG.muc,a:_app.TV.arrow,chu:tgc.textContent}));if(g===1&&(a.a||!a.chu||await p.evaluate(()=>tgf.innerHTML)))ok(ten+' gợi ý đầu không lộ công thức',false);if(a.a)await di([a.a])}
  const e=await p.evaluate(()=>({lt:_app.store.lt?.[_app.TG.x+'-'+_app.TG.dt[0]]||0,chu:tgc.textContent}));if(!(await xong()&&e.lt===0&&e.chu===await p.evaluate(()=>_app.TGL.giup)))ok(ten+' gợi ý dắt tới đích, không tính là thuộc',false,JSON.stringify({g,...e}));
  // đi lạc một nước rồi xin gợi ý
  await p.click(`#tgd button >> nth=${i}`);await di(["D","B'"]);if(!await xong()){let h=0;while(!await xong()&&h<90){await nut('gy');await ranh();h++;const a=await p.evaluate(()=>({l:tgc.textContent===_app.tr(_app.TGL.lech),a:_app.TV.arrow}));if(a.l){await nut('lai');await ranh();break}if(a.a)await di([a.a])}ok(ten+' đi lạc vẫn được dắt hoặc mời làm lại',h<90,h+' lần')}
  // tự giải hai lần (đi lạc có thể tình cờ trúng đích nên đặt lại số đếm)
  await p.evaluate(()=>{_app.store.lt={}});  await p.click(`#tgd button >> nth=${i}`);await giai();const a1=await p.evaluate(()=>[_app.TG.xong,document.querySelector('#tgb [data-t=gio]').hidden]);await p.click(`#tgd button >> nth=${i}`);await giai();const a2=await p.evaluate(()=>[_app.TG.xong,document.querySelector('#tgb [data-t=gio]').hidden,tgc.textContent===_app.tr(_app.TGL.thuoc)]);
  ok(ten+' tự giải 2 lần thì mở bấm giờ',a1[0]&&a1[1]&&a2[0]&&!a2[1]&&a2[2],a1+'|'+a2)}}
if(bc.includes('7')){await nut('gio');await p.waitForTimeout(150);const g0=await p.evaluate(()=>[_app.TG.gio,_app.TG.t0]);const ms=await p.evaluate(()=>_app.TG.ms);await di(ms.slice(0,1));await p.waitForTimeout(350);const chay=await p.evaluate(()=>tgc.textContent);if(D)await p.locator('#tg').screenshot({path:`${D}/tg-gio-${co}.png`});await di(ms.slice(1));const k1=await p.evaluate(()=>[_app.store.kl['7-xoay'],tgc.textContent]);ok('bấm giờ: chạy từ nước đầu, lưu kỷ lục',g0[0]&&!g0[1]&&/giây/.test(chay)&&k1[0]>300&&/Kỷ lục/.test(k1[1]),JSON.stringify([chay,k1]));
await nut('moi');const m2=await p.evaluate(()=>_app.TG.ms);await di(m2.slice(0,1));await p.waitForTimeout(1200);await di(m2.slice(1));const k2=await p.evaluate(()=>[_app.TG.gio,_app.store.kl['7-xoay'],tgc.textContent]);ok('chậm hơn thì giữ kỷ lục cũ',k2[0]&&k2[1]===k1[0]&&/Kỷ lục của bé là/.test(k2[2]),k2.join('|'));
}await p.evaluate(()=>{location.hash='buoc-2'});await p.waitForFunction(()=>_app.TG.x===2);await p.locator('#tg').scrollIntoViewIfNeeded();await p.waitForTimeout(200);await p.locator('#tg').screenshot({path:`${D}/tg-${co}.png`});const tr=await p.evaluate(()=>[document.documentElement.scrollWidth-innerWidth,Math.round(tgb.getBoundingClientRect().bottom-tgv.getBoundingClientRect().top),innerHeight]);ok('không tràn ngang, khối và nút vừa một màn hình',tr[0]<=0&&tr[1]<=tr[2],tr.join());
await p.evaluate(()=>{location.hash='buoc-0'});await p.waitForTimeout(200);ok('trang khởi động không có phần này',await p.evaluate(()=>tg.hidden));
ok('0 lỗi trang',!er.length,er.slice(0,3).join());await b.close();console.log(bad?bad+' FAIL':'TẤT CẢ ĐẠT');process.exit(bad?1:0)})().catch(e=>{console.log('FAIL',e.message.slice(0,400));process.exit(1)});
