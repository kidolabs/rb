const {webkit}=require(process.env.PW);
(async()=>{const b=await webkit.launch(),p=await(await b.newContext()).newPage();p.on('pageerror',e=>console.log('ERR',e.message));await p.addInitScript(()=>localStorage.setItem('rb_gate','ok'));await p.goto(process.argv[2]+'#choi');await p.waitForFunction(()=>window._app);
console.log(JSON.stringify(await p.evaluate(()=>{const A=_app,c={};let bad=[],mx='',tot=0,gen=[],wrong=0;for(let n=0;n<400;n++){let s=A.run(A.SOLVED,A.scramble(22));for(const b of A.solve7(s).blocks)b.moves.forEach((m,k)=>{const g=A.goalOf({m,k,b},s);if(!g||/undefined|null/.test(g))bad.push(m+g);if(g.length>mx.length)mx=g;
 if(m[1]==='2'||/né chỗ|chừa/.test(g)){const key=b.step+m[0]+(m[1]||'')+' '+(g.includes('né chỗ')?'né '+(g.match(/vẫn còn/)||''):g.slice(0,45));tot++;(c[key]=c[key]||[0,g+' ['+b.moves.join(' ')+' @'+k+']'])[0]++}
 // câu "1 lần vẫn vướng" phải đúng: thử U và U' rồi làm tiếp, bông hoa không được nhiều hơn
 if(g.includes('vẫn còn cánh')){const D=s=>[1,3,5,7].filter(i=>s[i]>=27&&s[i]<36).length,want=D(A.run(s,b.moves.slice(k)));for(const q of['U',"U'"])if(D(A.run(s,[q,...b.moves.slice(k+1)]))>=want)wrong++}
 s=A.mv(s,m)})}return{bad:bad.slice(0,5),n:bad.length,wrong,mx,c}}),null,1));await b.close()})();
