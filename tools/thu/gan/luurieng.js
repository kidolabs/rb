const {webkit,devices}=require(process.env.PW);(async()=>{const b=await webkit.launch(),c=await b.newContext({...devices['iPhone 13']}),p=await c.newPage();const er=[];p.on('pageerror',e=>er.push(e.message));
const G='http://127.0.0.1:8798/';await p.addInitScript(()=>localStorage.setItem('rb_gate','ok'));
const doc=()=>p.evaluate(()=>{const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);o[k]=localStorage.getItem(k)}return o});
const nghich=async()=>{await p.evaluate(()=>{const A=_app;A.FV.st=A.run(A.SOLVED,A.scramble(20));A.FV.draw()});for(const h of['#buoc-1','#buoc-3','#choi','#nguoi-moi']){await p.evaluate(h=>{location.hash=h},h);await p.waitForTimeout(500)}
 for(const q of await p.locator('button:visible',{hasText:/Gợi ý|Xáo/}).all()){await q.click({timeout:1500}).catch(()=>{});await p.waitForTimeout(400)}};
await p.goto(G+'index.html#choi');await p.waitForTimeout(800);await p.evaluate(()=>localStorage.setItem('rubik-be',JSON.stringify({done:{'buoc-1':1},sch:[0,1,2,5,3,4]})));await p.reload();await p.waitForTimeout(600);await nghich();const a=await doc();
await p.goto(G+'gan/index.html#choi');await p.waitForTimeout(800);await nghich();const d=await doc();
const doi=Object.keys(a).filter(k=>a[k]!==d[k]);console.log(doi.length?'FAIL trang GAN sửa khoá của bé':'ok trang GAN không đụng khoá của bé',doi.join(),'| bé:',Object.keys(a).join(),'| thêm:',Object.keys(d).filter(k=>!(k in a)).join());
await p.goto(G+'index.html#choi');await p.waitForTimeout(800);await nghich();const e=await doc();const g=Object.keys(d).filter(k=>/gan/.test(k)&&d[k]!==e[k]);console.log(g.length?'FAIL trang bé sửa khoá GAN':'ok trang bé không đụng khoá GAN',er.join());await b.close()})().catch(e=>{console.log('FAIL',e.message);process.exit(1)})
