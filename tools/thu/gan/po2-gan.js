const {webkit}=require(process.env.PW);
(async()=>{const b=await webkit.launch(),p=await(await b.newContext({viewport:{width:1280,height:900}})).newPage();let cham=0;await p.addInitScript(()=>localStorage.setItem('rb_gate','ok'));
await p.route(/gan\/video\/buoc/,async r=>{if(cham)await new Promise(k=>setTimeout(k,/buoc-3.jpg/.test(r.request().url())?6000:3000));r.continue().catch(()=>{})});
await p.goto(process.argv[2]+'#buoc-0');await p.waitForTimeout(1500);cham=1;const st=()=>p.evaluate(()=>document.getElementById('mv').getAttribute('poster'));
await p.evaluate(()=>{location.hash='buoc-3'});await p.waitForTimeout(300);await p.evaluate(()=>{location.hash='buoc-5'});await p.waitForTimeout(500);await p.evaluate(()=>mp.scrollIntoView());const x=await st();await p.locator('#mv').screenshot({path:'pa.png'});await p.waitForTimeout(7500);const y=await st();await p.locator('#mv').screenshot({path:'pb.png'});
console.log(x===null&&y==='video/buoc-5.jpg'?'ok ảnh bìa':'FAIL',x,y);await b.close()})().catch(e=>{console.log('FAIL',e.message);process.exit(1)})
