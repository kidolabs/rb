// Bấm Thoát (và Xem lại đoạn này) đúng lúc khối đang xoay, mở lại nhiều lần: vẫn phải giải xong, không lệch nước. node thoat.js <url/>
const {webkit,devices}=require(process.env.PW);const [,,U]=process.argv;let bad=0;const ok=(n,c,x='')=>{if(!c)bad++;console.log(c?'ok  ':'FAIL',n,x)};
(async()=>{const b=await webkit.launch(),Q=[0,1,2,3];await Promise.all([1,2].map(async()=>{while(Q.length){const i=Q.shift(),c=await b.newContext(devices['iPhone 13']),p=await c.newPage(),er=[];p.on('pageerror',e=>er.push(e.message));await p.addInitScript(()=>localStorage.setItem('rb_gate','ok'));await p.goto(U+'#choi');await p.waitForFunction(()=>window._app);await p.waitForTimeout(400);
 const r=await p.evaluate(async i=>{const A=_app,W=t=>new Promise(r=>setTimeout(r,t));A.GV.doc=()=>W(2);A.FV.st=A.run(A.SOLVED,["R U F2 L' D B2 R' U2 F D2","L2 D' B R2 U' F' L U2 B'"][i&1].split(' '));A.FV.draw();gsp.click();gsp.click();
  // xoay nhanh cho bài thử ngắn, vẫn đủ dài để bấm chen vào giữa
  const tw=A.FV.tween;A.FV.tween=function(ms,f){return tw.call(this,Math.min(ms,60),f)};
  qh.click();await W(600);gbg.click();let thoat=0,lai=0,lech=0,n=0,mat=0;const t0=performance.now(),dem=new Set();
  while(A.G&&performance.now()-t0<70000){await W(4);const g=A.G;if(!g)break;if(!A.BG){await W(150);if(!A.G)break;const g=A.G,m=g.fl[g.i];if(!A.busy&&A.FV.st.join()!==m.st.join()&&g.need===(m.m[1]==='2'?2:m.m[1]==="'"?3:1))lech++;gbg.click();await W(80);continue}
   if(A.busy&&A.FV.anim&&A.FV.anim.a&&!dem.has(g.i)&&(g.i+1===g.fl.length||g.i%5===i)){dem.add(g.i);if(i>1&&dem.size%2&&g.i+1<g.fl.length){lai++;bgl.click()}else{thoat++;bgx.click()}}}
  return{thoat,lai,lech,g:!!A.G,xong:A.isSolved(A.FV.st),t:performance.now()-t0|0}},i);
 ok(`khối ${i}: thoát giữa lúc xoay vẫn giải xong`,r.xong&&!r.g&&!r.lech&&r.thoat>5&&(i<2||r.lai>3),JSON.stringify(r));ok(`khối ${i}: 0 lỗi trang`,!er.length,er.join());await c.close()}}));await b.close();console.log(bad?bad+' FAIL':'TẤT CẢ ĐẠT');process.exit(bad?1:0)})();
