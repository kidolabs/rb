const {webkit}=require(process.env.PW),K=require(process.env.REPO+'/tools/giong/liet-ke.js');const url='https://kidolabs.github.io/rb/';
(async()=>{const b=await webkit.launch();const chay=async(nut)=>{const p=await K.mo(b,url,'be');const loi=[];p.on('pageerror',e=>loi.push(e.message));p.on('response',r=>{if(/giong\//.test(r.url())&&r.status()!==200)loi.push(r.status()+r.url())});
 await p.evaluate(()=>location.hash='to-mau');await p.waitForTimeout(500);await p.click('#pe');await p.waitForTimeout(800);await p.click(nut);await p.waitForFunction(()=>!document.getElementById('sol').hidden,null,{timeout:70000});
 await p.evaluate(()=>{window.D=[];const g=_app.GV,f=g.doc.bind(g);g.doc=t=>{D.push(t);return f(t)};window.P=0;g.au.addEventListener('playing',()=>P++)});
 const pl=p.locator('#sol [data-a=play]:visible').first();await pl.click();await p.waitForTimeout(22000);
 const r=await p.evaluate(()=>{const A=_app;return{doc:D.length,phat:P,thieu:[...A.GV.thieu],mau:D.slice(0,4)}});console.log(nut,JSON.stringify(r),'loi',loi.join()||'không');await p.close()};
 await Promise.all([chay('#s7'),chay('#sf')]);await b.close()})().catch(e=>{console.error(e.message);process.exit(1)})
