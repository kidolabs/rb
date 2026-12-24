const {webkit}=require(process.env.PW);
(async()=>{const b=await webkit.launch(),p=await(await b.newContext({viewport:{width:1280,height:900}})).newPage(),T=process.argv[3];await p.addInitScript(()=>localStorage.setItem('rb_gate','ok'));
p.on('requestfinished',r=>/be\/.*jpg/.test(r.url())&&console.log(T,'xong',r.url().slice(-10),Date.now()-t0));let t0=Date.now();
await p.goto(process.argv[2]+'#buoc-0');await p.waitForTimeout(3000);
for(const i of [2,3,5]){t0=Date.now();await p.evaluate(i=>{location.hash='buoc-'+i},i);await p.waitForTimeout(100);await p.evaluate(()=>mp.scrollIntoView());
 for(const ms of (i===5?[400,2500,7000]:[300])){await p.waitForTimeout(ms);await p.locator('#mv').screenshot({path:`po-${T}-${i}-${ms}.png`});console.log(T,i,ms,Date.now()-t0,await p.evaluate(()=>{const v=document.getElementById('mv');return v.poster.slice(-10)+' rs'+v.readyState}))}}
await b.close()})().catch(e=>{console.log('FAIL',e.message);process.exit(1)})
