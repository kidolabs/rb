// Bước 4 đến 7, tập riêng từng hình: node tap.js <url/> <ảnh|-> [4|5|6|7]
const {webkit}=require(process.env.PW),[,,U,D0,X='4']=process.argv,D=D0==='-'?'':D0;const x0=+X;let loi=0;const ok=(t,d,x='')=>{console.log(d?'ĐẠT':'LỖI',t,x);d||loi++};
(async()=>{const b=await webkit.launch();const mo=async(w,h)=>{const c=await b.newContext({viewport:{width:w,height:h}});await c.addInitScript(()=>localStorage.setItem('rb_gate','ok'));const p=await c.newPage();p.setDefaultTimeout(8000);p.on('pageerror',e=>ok('lỗi JS',0,e.message));await p.goto(U+'#buoc-'+X);await p.waitForFunction(()=>window._app&&_app.TG&&_app.TG.x==location.hash.slice(-1));return p};
const nut=async(p,m)=>{await p.click(`#lp .pad [data-m="${m}"]`);await p.waitForFunction(()=>!_app.P.busy&&!_app.P.v.anim)};
const [p,n]=await Promise.all([mo(390,844),mo(320,568)]);
ok('hiện ở bước '+X+'',await p.isVisible('#tap'));
for(const q of [p,n])ok('không cuộn ngang',await q.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
const h=await p.evaluate(x=>_app.TAPB[x].ds.map(t=>({n:t.n,ms:t.blocks.flatMap(b=>b.moves).join(' '),hai:t.blocks.length,dung:(t.giua||!_app.solve7(t.start,1,x-1).blocks.some(b=>b.moves.length))&&(e=>t.mot?e[8]<9:!_app.solve7(e,1,x).blocks.some(b=>b.moves.length))(_app.run(t.start,t.blocks.flatMap(b=>b.moves)))})),x0);h.forEach(x=>ok(x.n,x.dung,x.ms));
if(D){await p.locator('#tap').screenshot({path:D+'/b'+X+'tap.png'});await n.locator('#tap').screenshot({path:D+'/b'+X+'tap-320.png'})}
for(let k=0;k<5;k++){await p.click(`#tapd [data-k="${k}"]`);const ms=h[k].ms.split(' ');if(k===1&&X==='4')ms[0]=ms[0]==='U'?"U'":'U'; // xoay bên kia cũng phải nhận
 if(D&&k===1)await p.screenshot({path:D+'/b'+X+'tap-be.png'});
 if(k===0){await nut(p,{4:'R',6:'L',7:'D'}[X]||'U');ok('nước sai bị nhắc',await p.evaluate(()=>_app.P.k===0&&_app.P.el.classList.contains('no')))}
 for(const m of ms){if(m[1]==='2'){await nut(p,m[0]);await nut(p,m[0])}else await nut(p,m)}
 ok(`bậc ${k+1}: xong, ghi 1/3`,await p.evaluate(([k,x])=>(_app.TAPB[x].ds[k].mot?_app.P.v.st[8]<9:!_app.solve7(_app.P.v.st,1,x).blocks.some(b=>b.moves.length))&&document.querySelector(`[data-n="${k}"]`).textContent==='Đã tập 1/3',[k,x0]))}
await p.click('#tapd [data-k="-1"]');await p.evaluate(()=>{_app.P.ms=60});await p.waitForFunction(()=>_app.P.i>=_app.P.items.length,null,{timeout:45000});
ok('ví dụ làm sai ra đúng như lời',await p.evaluate(x=>{const e=_app.P.v.st,b=_app.solve7(e,x,x).blocks;return x===7?[0,2,6,8].every(i=>e[i]<9)&&_app.solve7(e,1,3).blocks.some(b=>b.moves.length):({4:/một chấm/,5:/^Hai cạnh khớp màu nằm đối diện/,6:/^Chưa có góc nào/})[x].test(b[0].say)},x0));
if(x0>4){await p.click('#tap'+X+' [data-k="-2"]');if(D)await p.screenshot({path:D+'/b'+X+'luat.png'});await p.evaluate(()=>{_app.P.ms=60});await p.waitForFunction(()=>_app.P.i>=_app.P.items.length,null,{timeout:45000});
 ok('quy luật chạy đúng như lời',await p.evaluate(x=>{const e=_app.P.v.st,c=i=>Math.floor(e[i]/9);return x===5?e[1]===1&&e[5]===5&&e[7]===3&&e[3]===7:e.every((v,i)=>c(i)===Math.floor(i/9))},x0))}
await p.evaluate(()=>{location.hash='buoc-3'});await p.waitForFunction(()=>_app.TG.x===3);ok('ẩn ở bước 3',!await p.isVisible('#tap'));
await b.close();process.exit(loi?1:0)})().catch(e=>{console.log('LỖI',e.message);process.exit(1)})
