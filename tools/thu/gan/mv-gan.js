const {webkit,devices}=require(process.env.PW);
const U=process.argv[2],BE=[0,1,2,5,3,4],STD=[0,1,2,3,4,5];
(async()=>{const b=await webkit.launch();
let hang=Promise.resolve();const run=(...a)=>hang=hang.then(()=>chay(...a));const chay=async(ten,sch,chan,ok,shot,dev='iPhone 13')=>{const c=await b.newContext(dev?devices[dev]:{viewport:{width:1280,height:900}}),p=await c.newPage();let err=[],req=0;p.on('pageerror',e=>err.push(e.message));p.on('request',r=>{if(/buoc-\d\.mp4/.test(r.url()))req++});
 await p.addInitScript(s=>{localStorage.setItem('rb_gate','ok');localStorage['rubik-gan']=JSON.stringify({done:{},sch:s})},sch);if(chan)await p.route(chan,r=>r.fulfill({status:404,body:''}));
 for(let i=0;i<8;i++){await p.goto(U+'#buoc-'+i);await p.waitForTimeout(chan?900:400);if(!chan)await p.waitForFunction(()=>document.getElementById('mv').readyState>=1,null,{timeout:20000}).catch(()=>{});
  const r=await p.evaluate(()=>{const mv=document.getElementById('mv');return({src:mv.getAttribute('src'),rs:mv.readyState,d:Math.round(mv.duration),w:mv.videoWidth,h:mv.videoHeight,cw:mv.clientWidth,ch:mv.clientHeight,an:mp.hidden,note:!vnh.hidden,fbt:fbt.hidden?'':fbt.textContent,ngang:document.documentElement.scrollWidth-innerWidth})});
  const g=ok(r,i);if(!g||r.ngang>0||i===0)console.log(g&&r.ngang<=0?'ok':'FAIL',ten,i,JSON.stringify(r));if(shot&&i===shot[0]){await p.evaluate(()=>mp.scrollIntoView());await p.waitForTimeout(500);await p.screenshot({path:shot[1]})}}
 console.log(err.length?'FAIL lỗi trang '+err[0]:'xong',ten,'số lần gọi mp4',req);await c.close()};
const vu=(r,i)=>r.src===`video/buoc-${i}.mp4`&&r.rs>0&&r.w===r.h&&Math.abs(r.cw-r.ch)<2&&!r.an&&!r.note&&r.d>80;
await Promise.all([run('iphone gan',STD,null,vu,[3,'mv1.png']),run('desktop gan',STD,null,vu,[5,'mv2.png'],null),
 run('doi mau cu',BE,null,(r,i)=>r.src===`../video/buoc-${i}.mp4`&&r.rs>0&&r.w>r.h&&!r.an),
 run('thieu gan',STD,/gan\/video\//,(r,i)=>r.src===`../video/buoc-${i}.mp4`&&!r.an&&r.cw>r.ch,[2,'mv3.png']),
 run('thieu het',STD,/buoc-\d\.mp4/,r=>r.an&&!r.note)]);await b.close()})().catch(e=>{console.log('FAIL',e.message);process.exit(1)})
