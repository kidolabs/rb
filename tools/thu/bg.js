// quét 10 ảnh khối thật → bài giảng trên khối đó tới lúc giải xong. node bg.js <url> [thư mục ảnh ra]
const {webkit,devices}=require(process.env.PW),fs=require('fs');
const U=process.argv[2],D=process.argv[3]||__dirname;let bad=0;const ok=(n,c,x='')=>{if(!c)bad++;console.log(c?'ok  ':'FAIL',n,x)};
const IMG={};for(let n=11;n<=20;n++)IMG[n]='data:image/jpeg;base64,'+fs.readFileSync(`${__dirname}/img/${n}.jpeg`).toString('base64');
(async()=>{const b=await webkit.launch(),c=await b.newContext(devices['iPhone 13']),p=await c.newPage(),er=[];p.on('pageerror',e=>er.push(e.message));p.setDefaultTimeout(8000);
await p.addInitScript(()=>{localStorage.setItem('rb_gate','ok');const cv=document.createElement('canvas');cv.width=720;cv.height=960;let n=0,im=null;window.__show=async u=>{if(!u){im=null;return}const i=new Image();i.src=u;await i.decode();im=i};
 setInterval(()=>{const g=cv.getContext('2d');g.fillStyle='#8a6a48';g.fillRect(0,0,720,960);im&&g.drawImage(im,0,0,720,960);g.fillStyle=n++%2?'#000':'#111';g.fillRect(0,0,2,2)},50);Object.defineProperty(navigator,'mediaDevices',{value:{getUserMedia:async()=>cv.captureStream(20)},configurable:true})});
await p.goto(U+'#choi');await p.waitForTimeout(500);await p.click('#qs');await p.waitForTimeout(500);
let da=0,bao=[];for(let k=11;k<=20&&await p.evaluate(()=>!!_app.Q);k++){const t=await p.evaluate(()=>_app.Q.F.length);await p.evaluate(u=>__show(u),IMG[k]);const m=await p.waitForFunction(t=>!_app.Q||_app.Q.F.length>t,t,{timeout:3500}).then(()=>1,()=>0);da=m?t+1:t;bao.push(k+(m?':chụp '+da:':'+await p.locator('#qt').innerText().catch(()=>'')))}
console.log(bao.join(' | '));await p.waitForTimeout(2000);
const q=await p.evaluate(()=>({q:!_app.Q,rd:_app.ready,c:_app.pcol.map(x=>x??'-').join(''),v:c4.getBoundingClientRect().width>0,cm:cm.innerText}));ok('10 ảnh ghép ra khối hợp lệ',q.q&&q.rd,q.cm);if(!q.rd){console.log(q.c);process.exit(1)}
ok('có nút Xem bài giảng khối này',q.v);await c4s(p,D+'/bg0.png');
await p.evaluate(()=>{window.__noi=[];_app.GV.doc=async t=>{__noi.push(t);await new Promise(r=>setTimeout(r,25))};document.getElementById("gsp").click();document.getElementById("gsp").click()});
await p.click('#c4');await p.waitForFunction(()=>!!_app.BG);
let hoi=0,goi=0,sai=0,lam=0,lai=0,mau={},chup={};const t0=Date.now();
while(Date.now()-t0<100000){const s=await p.evaluate(()=>({g:!!_app.G,bg:!!_app.BG,b:[...document.querySelectorAll('#bga button:not([disabled])')].map(x=>x.textContent),t:bgs.textContent,h:bgt.textContent,tr:document.documentElement.scrollWidth-innerWidth,day:bga.getBoundingClientRect().bottom,cao:innerHeight}));
 if(!s.g)break;if(!s.bg){ok('bài giảng không tự tắt',false,s.h);break}
 if(!s.b.length){await p.waitForTimeout(30);continue}if(s.tr>0)ok('không tràn ngang',false,s.h);
 const buoc=s.h.match(/\d/)[0];
 if(/^(Làm xong, tiếp|Đoạn tiếp theo)$/.test(s.b[0])){lam++;if(!chup['l'+buoc]&&(buoc==='2'||buoc==='7')){chup['l'+buoc]=1;await p.screenshot({path:D+`/bg-l${buoc}.png`})}if(lai<2&&lam%5===2){lai++;await p.click('#bga button >> nth=1')}else await p.click('#bga button >> nth=0')}
 else{hoi++;(mau[buoc]=mau[buoc]||[]).push(s.t+' ['+s.b.join(' / ')+']');if(!chup[buoc]){chup[buoc]=1;await p.screenshot({path:D+`/bg-h${buoc}.png`});if(s.day>s.cao)console.log('nút câu hỏi khuất dưới màn hình, bước',buoc,Math.round(s.day),s.cao)}
  await p.click('#bga button >> nth='+(hoi%s.b.length));await p.waitForTimeout(15);const k=await p.evaluate(()=>[...document.querySelectorAll('#bga .dung')].length);if(await p.evaluate(()=>!!document.querySelector('#bga button.thu'))&&!k)goi++;else if(k!==1&&await p.evaluate(()=>!!document.querySelector('#bga button[disabled]')))ok('đúng một đáp án xanh',false,s.t)}
 await p.waitForTimeout(20)}
const e=await p.evaluate(()=>({xong:_app.isSolved(_app.FV.st),g:!!_app.G,bg:!!_app.BG,an:bg.hidden,lop:document.getElementById('s-choi').className,n:__noi.length,ft:ft.textContent}));
for(const k in mau)console.log('B'+k,mau[k].join('  '));console.log(`bấm trả lời ${hoi}, trong đó được gợi ý ${goi}, đoạn bé làm ${lam}, xem lại ${lai}, câu đọc ${e.n}, ${((Date.now()-t0)/1e3).toFixed(0)}s`);
ok('khối giải xong',e.xong&&!e.g&&!e.bg&&e.an,JSON.stringify(e));ok('đủ câu hỏi',hoi>=7);ok('0 lỗi trang',!er.length,er.slice(0,3).join());await b.close();console.log(bad?bad+' FAIL':'TẤT CẢ ĐẠT');process.exit(bad?1:0)})().catch(e=>{console.log('FAIL',e.message);process.exit(1)});
async function c4s(p,f){await p.screenshot({path:f})}
