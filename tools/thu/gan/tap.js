// Bước 4, tập riêng từng hình: node tap.js <url/> <ảnh>
const {webkit}=require(process.env.PW),[,,U,D]=process.argv;let loi=0;const ok=(t,d,x='')=>{console.log(d?'ĐẠT':'LỖI',t,x);d||loi++};
(async()=>{const b=await webkit.launch();const mo=async(w,h)=>{const c=await b.newContext({viewport:{width:w,height:h}});await c.addInitScript(()=>localStorage.setItem('rb_gate','ok'));const p=await c.newPage();p.on('pageerror',e=>ok('lỗi JS',0,e.message));await p.goto(U+'#buoc-4');await p.waitForFunction(()=>window._app&&_app.TG);return p};
const nut=async(p,m)=>{await p.click(`#lp .pad [data-m="${m}"]`);await p.waitForFunction(()=>!_app.P.busy&&!_app.P.v.anim)};
const [p,n]=await Promise.all([mo(390,844),mo(320,568)]);
ok('hiện ở bước 4',await p.isVisible('#tap'));
for(const q of [p,n])ok('không cuộn ngang',await q.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
const h=await p.evaluate(()=>_app.TAP.map(t=>({n:t.n,ms:t.blocks.flatMap(b=>b.moves).join(' '),dung:!_app.solve7(t.start,1,3).blocks.some(b=>b.moves.length)&&!_app.solve7(_app.run(t.start,t.blocks.flatMap(b=>b.moves)),1,4).blocks.some(b=>b.moves.length)})));h.forEach(x=>ok(x.n,x.dung,x.ms));
if(D){await p.locator('#tap').screenshot({path:D+'/tap.png'});await n.locator('#tap').screenshot({path:D+'/tap-320.png'})}
for(let k=0;k<5;k++){await p.click(`#tapd [data-k="${k}"]`);const ms=h[k].ms.split(' ');if(k===1)ms[0]=ms[0]==='U'?"U'":'U'; // xoay bên kia cũng phải nhận
 if(D&&k===1)await p.screenshot({path:D+'/tap-be.png'});
 if(k===0){await nut(p,'R');ok('nước sai bị nhắc',await p.evaluate(()=>_app.P.k===0&&_app.P.el.classList.contains('no')))}
 for(const m of ms){if(m[1]==='2'){await nut(p,m[0]);await nut(p,m[0])}else await nut(p,m)}
 ok(`bậc ${k+1}: xong, ghi 1/3`,await p.evaluate(k=>!_app.solve7(_app.P.v.st,1,4).blocks.some(b=>b.moves.length)&&document.querySelector(`[data-n="${k}"]`).textContent==='Đã tập 1/3',k))}
await p.click('#tapd [data-k="-1"]');await p.evaluate(()=>{_app.P.ms=60});await p.waitForFunction(()=>_app.P.i>=_app.P.items.length,null,{timeout:45000});
ok('cầm sai hướng ra một chấm',await p.evaluate(()=>/một chấm/.test(_app.solve7(_app.P.v.st,4,4).blocks[0].say)));
await p.evaluate(()=>{location.hash='buoc-3'});await p.waitForFunction(()=>_app.TG.x===3);ok('ẩn ở bước 3',!await p.isVisible('#tap'));
await b.close();process.exit(loi?1:0)})().catch(e=>{console.log('LỖI',e.message);process.exit(1)})
