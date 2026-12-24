const {webkit}=require(process.env.PW);
(async()=>{const b=await webkit.launch();const go=async()=>{const p=await(await b.newContext()).newPage();await p.addInitScript(()=>localStorage.setItem('rb_gate','ok'));await p.goto(process.argv[2]);await p.waitForFunction(()=>window._app);return p.evaluate(()=>{const A=_app,MV=['U','R','F','D','L','B'].flatMap(f=>[f,f+"'",f+'2']),t0=Date.now();const o={khoi:0,giua:0,loi:0,ex:[]};const chk=(s,why)=>{try{const r=A.solve7(s);if(!A.isSolved(r.blocks.flatMap(q=>q.moves).reduce(A.mv,s)))throw Error('không giải')}catch(e){o.loi++;o.ex.length<4&&o.ex.push(why+' '+e.message)}};
while(Date.now()-t0<25000){const s=A.run(A.SOLVED,Array.from({length:25},()=>MV[Math.random()*18|0]));chk(s,'đầu');o.khoi++;let t=s;let bl;try{bl=A.solve7(s).blocks}catch(e){continue}
 for(const q of bl.filter(q=>q.step===1).flatMap(q=>q.moves)){t=A.mv(t,q);chk(t,'giữa');chk(A.mv(t,MV[Math.random()*18|0]),'lệch');o.giua+=2}
 // hạ cánh theo thứ tự bất kỳ: đủ mọi kiểu dấu cộng dở dang
 let z=A.SOLVED;['F2','R2','B2','L2'].filter(()=>Math.random()<.5).forEach(m=>z=A.mv(z,m));chk(A.mv(z,MV[Math.random()*18|0]),'dở');o.giua++}
return o})};const r=await Promise.all([go(),go(),go()]);console.log(JSON.stringify(r),r.some(x=>x.loi)?'FAIL':'TẤT CẢ ĐẠT');await b.close()})()
