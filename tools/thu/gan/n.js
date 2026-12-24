const {webkit,devices}=require(process.env.PW);
(async()=>{const b=await webkit.launch({headless:true});
await Promise.all([1,2,3,4].map(async n=>{const c=await b.newContext({...devices['iPhone 13']});const p=await c.newPage();const er=[];p.on('pageerror',e=>er.push(e.message));
await p.addInitScript(()=>{localStorage.setItem('rb_gate','ok');localStorage['rubik-gan']=JSON.stringify({done:{},nghi:false,sch:[0,1,2,3,4,5]})});
await p.goto(process.argv[2]+'#choi');await p.waitForFunction(()=>window._app&&_app.FV);
await p.evaluate(n=>{const A=_app;let s=A.run(A.SOLVED,A.scramble(22));const B=A.solve7(s).blocks;const ms=B.flatMap(b=>b.moves);s=A.run(s,ms.slice(0,Math.floor(ms.length*(n-1)/4)));A.FV.st=s;A.FV.draw()},n);
await p.waitForTimeout(400);
const btn=await p.evaluate(()=>[...document.querySelectorAll('button')].filter(e=>e.offsetParent&&/Gợi ý/.test(e.textContent)).map(e=>e.id+':'+e.textContent));
await p.locator('button:visible',{hasText:'Gợi ý'}).first().click();await p.waitForFunction(()=>_app.G,null,{timeout:9000});await p.waitForTimeout(300);
let k=0,moved=0,anim=0,steps=new Set(),stuck=[];const t0=Date.now();
while(k<400&&Date.now()-t0<200000){
 const r=await p.evaluate(async()=>{const A=_app,q=document.getElementById('q1');if(!A.G||!q||!q.offsetParent)return{end:1,solved:A.isSolved(A.FV.st)};
  const h=[...document.querySelectorAll('h2,h3')].filter(e=>e.offsetParent).map(e=>e.textContent).find(t=>/^Bước \d/.test(t));
  const a=A.FV.st.join(),lab=q.textContent;q.click();let an=false,t=performance.now();
  while(performance.now()-t<2500){await new Promise(requestAnimationFrame);if(A.FV.anim)an=true;else if(an||A.FV.st.join()!==a)break}
  await new Promise(r=>setTimeout(r,30));return{h,lab,an,mv:A.FV.st.join()!==a}});
 if(r.end){console.log(n,'KẾT THÚC',JSON.stringify(r));break}
 k++;moved+=r.mv;anim+=r.an;r.h&&steps.add(r.h.slice(0,6));if(!r.mv)stuck.push(k+':'+r.lab);
 if(k===2&&n===1)await p.screenshot({path:'n-a.png'})}
await p.waitForTimeout(800);await p.screenshot({path:`n-end${n}.png`});
console.log(n,btn,'bấm',k,'xoay hình',moved,'có chuyển động',anim,[...steps],'không xoay',stuck,'giải xong',await p.evaluate(()=>_app.isSolved(_app.FV.st)),er);await c.close()}));await b.close()})();
