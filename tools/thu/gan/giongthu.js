const {webkit}=require(process.env.PW),fs=require('fs'),K=require(process.env.REPO+'/tools/giong/liet-ke.js');
(async()=>{const b=await webkit.launch(),c=await b.newContext({viewport:{width:390,height:844}}),p=await c.newPage();await p.addInitScript(()=>localStorage.setItem('rb_gate','ok'));
const x404=[];p.on('response',r=>{if(/giong\//.test(r.url())&&r.status()!==200)x404.push(r.url())});
await p.goto('http://127.0.0.1:8798/gan/index.html');await p.waitForFunction(()=>window._app);console.log('tên màu',await p.evaluate(()=>_app.VN.join()));
const all=new Map(await p.evaluate(K.coDinh)),n0=all.size;for(let i=0;i<8;i++)for(const y of await p.evaluate(K.xao,500))all.set(...y);
const th=[...all].filter(([m])=>!fs.existsSync(process.env.REPO+'/giong/'+m+'.m4a'));console.log('cố định',n0,'tổng',all.size,'thiếu',th.length,JSON.stringify(th.slice(0,12)));
// mọi câu trong speak('…')/say trong mã nguồn khác trang bé
const L=f=>new Set(fs.readFileSync(f,'utf8').match(/(?:speak|noi|bao|say)\((?:'[^']*'|`[^`]*`|"[^"]*")/g)||[]);const A=L(process.env.REPO+'/tools/gan/nguon.html'),B=L(process.env.REPO+'/gan/index.html');console.log('lời nói mới trong mã:',JSON.stringify([...B].filter(x=>!A.has(x))),'| nơi gọi speak',B.size);await b.close()})().catch(e=>{console.log('FAIL',e.message);process.exit(1)})
