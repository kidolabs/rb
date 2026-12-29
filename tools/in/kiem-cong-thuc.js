// Kiểm 119 công thức. Dùng: node tools/in/kiem-cong-thuc.js [mau.json]  (mau.json: màu đọc từ ảnh gốc, không bắt buộc)
const fs=require('fs'),path=require('path'),assert=require('assert');
const src=fs.readFileSync(path.join(__dirname,'../../gan/index.html'),'utf8'),a=src.indexOf("const FN='URFDLB'"),b=src.indexOf('const TURN=',a);assert(a>0&&b>a);
const {POS,SOLVED,run,inv,HOME,DEST}=new Function(src.slice(a,b)+';return{POS,SOLVED,run,inv,HOME,DEST}')();
const {F2L,OLL,PLL}=require('./cong-thuc.js'),col=i=>Math.floor(i/9);
// Lõi chỉ hiểu mặt đơn: đổi nước 2 lớp ra nước đơn
const WIDE={Rw:['R',"M'"],"Rw'":["R'",'M'],Rw2:['R2','M2'],Fw:['F','S'],"Fw'":["F'","S'"],Fw2:['F2','S2']};
const no=ms=>ms.flatMap(m=>{const r=WIDE[m]||[m];r.forEach(x=>assert(DEST[x],'nước lạ '+m));return r});
assert.deepEqual(run(SOLVED,no(['Rw'])),run(SOLVED,['L','x']));assert.deepEqual(run(SOLVED,no(['Fw'])),run(SOLVED,['B','z']));
// Thế phải gặp trước khi làm: ô giữa đúng nhà, làm xong ra khối đã giải (có thể đã quay cả khối)
const truoc=ms=>{for(const y of[[],['y'],['y2'],["y'"]]){const s=run(run(SOLVED,y),inv(no(ms)));if([4,13,22,31,40,49].every(i=>s[i]===i))return s}throw Error('ô giữa lệch: '+ms.join(' '))};
module.exports={truoc,no,F2L,OLL,PLL};
if(require.main===module){
  const tren=i=>POS[i].p[1]===1,loi=[],U=[[],['U'],['U2'],["U'"]];
  const cap=HOME[29].concat(HOME[23]);assert.deepEqual([...new Set(HOME[29].map(col))].sort(),[1,2,3]);assert.deepEqual(HOME[23].map(col).sort(),[1,2]);
  const kho=(list,n,key,t)=>{const m=new Map();for(const c of list){const k=key(truoc(c.a));if(m.has(k))loi.push(`${t} ${c.n} trùng ${m.get(k)}`);m.set(k,c.n)}if(list.length!==n)loi.push(t+' thiếu số thế')};
  const nho=(s,f)=>U.map(u=>f(run(s,u))).sort()[0];
  kho(F2L,41,s=>nho(s,x=>cap.map(i=>x.indexOf(i)).join()),'F2L');
  kho(OLL,57,s=>nho(s,x=>x.map(i=>+(col(i)===0)).join('')),'OLL');
  kho(PLL,21,s=>U.flatMap(u=>U.map(v=>run(run(SOLVED,u).map(i=>i).map((_,i)=>0)&&s,v))).map(x=>U.map((_,k)=>{const q=[1,2,4,5].flatMap(f=>[0,1,2].map(c=>x[f*9+c]));const vong={2:0,1:1,5:2,4:3};return q.map(i=>(vong[col(i)]+k)%4).join('')}).sort()[0]).sort()[0],'PLL');
  for(const c of F2L){const s=truoc(c.a);s.forEach((v,i)=>{if(!tren(i)&&!cap.includes(i)&&v!==i)loi.push('F2L '+c.n+' hỏng chỗ khác')});
    const w=s.indexOf(29),g=tren(w),e=tren(s.indexOf(23));const ten=g&&e?{9:'trắng bên phải',20:'trắng phía trước',8:'trắng hướng lên'}[w]:g?'cạnh ở trong':e?'góc ở trong':'cả hai ở trong';if(ten!==c.g)loi.push(`F2L ${c.n} nhãn ${c.g} ≠ ${ten}`)}
  for(const[t,l]of[['OLL',OLL],['PLL',PLL]])for(const c of l){const s=truoc(c.a);if(s.some((v,i)=>!tren(i)&&v!==i))loi.push(`${t} ${c.n} hỏng 2 tầng dưới`);if((t==='PLL')!==[0,1,2,3,5,6,7,8].every(i=>col(s[i])===0))loi.push(`${t} ${c.n} mặt trên sai`)}
  if(process.argv[2]){const m=JSON.parse(fs.readFileSync(process.argv[2]));let n=0;
    // ảnh gốc: trước đỏ, phải xanh lá, sau cam, trái xanh dương
    const G={vàng:0,'xanh lá':1,đỏ:2,trắng:3,'xanh dương':4,cam:5};
    for(const[t,l]of[['F2L',F2L],['OLL',OLL],['PLL',PLL]])l.forEach((c,k)=>{const s=truoc(c.a);for(const[i,x]of Object.entries(m[t][k])){n++;const v=s[i],that=t==='F2L'?(cap.includes(v)||HOME[v].length===1?col(v):-1):t==='OLL'?(col(v)?-1:0):col(v);const doc=x==='nhạt'?-1:G[x];if(doc!==that)loi.push(`${t} ${c.n} ô ${i}: ảnh ${x}, tính ra ${that}`)}});console.log('đã so',n,'ô với ảnh gốc')}
  console.log(loi.length?loi.slice(0,60).join('\n')+`\n${loi.length} LỖI`:'119 công thức đạt');process.exitCode=loi.length?1:0}
