// Mở trang bằng webkit nền rồi để chính trang kể ra mọi câu nó có thể đọc (đã đổi tên màu, đã đổi ký hiệu thành chữ đọc).
// Dùng chung cho dung-giong.js (dựng) và thu-giong.js (thử). Thêm lời đọc mới ở trang thì thêm vào đây.
const KHOI={be:[0,1,2,5,3,4],chuan:[0,1,2,3,4,5]};
async function mo(b,url,khoi){const c=await b.newContext({viewport:{width:390,height:844}});await c.addInitScript(n=>{localStorage.setItem('rb_gate','ok');if(!localStorage.getItem('rubik-be'))localStorage.setItem('rubik-be',JSON.stringify({sch:n}))},KHOI[khoi]);
  const p=await c.newPage();await p.goto(url);await p.waitForFunction(()=>window._app);return p}
// chữ cố định của trang
const coDinh=()=>{const A=_app,o=new Map(),add=t=>t&&A.GV.cau(A.tr(t)).forEach(c=>o.set(A.GV.ma(c),c)),seen=new Set();
  (function di(x){if(!x||typeof x!=='object'||seen.has(x))return;seen.add(x);if(typeof x.say==='string')add(x.say);if(typeof x.end==='string')add(x.end);Object.values(x).forEach(di)})(A.L);
  ['','2',"'"].forEach(d=>[...'RLUDFBy'].forEach(f=>add(A.word(f+d))));
  ['Xong rồi! Bấm nút phát để xem lại.','Xong rồi! Bấm nút ví dụ để xem thêm khối khác.','Màu vàng quay sang phải thì làm công thức 2 lần.','Màu vàng quay ra trước thì làm công thức 4 lần.','Xong rồi! Bấm “Bé tự làm” để thử nhé.','Tốt quá! Bé làm đúng hết rồi.','Xong! Khối của bé đã đủ 6 mặt cùng màu.','Cầm khối thật cho giống hình: vàng ở trên, xanh dương ở trước, đỏ bên phải. Rồi bấm nút mũi tên phải.',
   'Đang mở camera, bấm “Cho phép” nếu máy hỏi nhé.','Chụp được rồi!','Đưa một mặt bất kỳ vào khung, giữ yên là máy tự chụp.','Máy chưa thấy rõ khối. Đưa một mặt vừa khít khung trắng rồi bấm “Vẫn chụp”.',
   'Có một ô bị che. Bé cầm vào hai cạnh bên, hở đủ 9 ô nhé. Không được thì bấm “Vẫn chụp”.','Nếu đây là mặt khác thì bấm “Vẫn chụp”.'].forEach(add);
  // bài học đọc theo từng nước
  A.L.forEach(l=>[l.demo,...(l.cases||[])].forEach(c=>c&&c.blocks&&A.giangK(c.start,c.blocks).forEach(b=>add(b.say))));
  Object.values(A.TAPB).forEach(T=>[...T.ds.flatMap(t=>[t.mo,t.end]),...[T.sai,T.luat].flatMap(t=>t?[...t.blocks.map(b=>b.say),t.end]:[])].filter(Boolean).forEach(add)); // bước 4 đến 7: tập riêng từng hình
  A.BGM.forEach(add);Object.values(A.BGL).forEach(add);Object.values(A.GY).forEach(add);Object.values(A.TGL).forEach(add);Object.values(A.DT).flat().forEach(q=>add(q[3]));
  A.VN.forEach(v=>{add(`Xoay sang mặt khác, ví dụ mặt ${v}.`);add(`Mặt ${v} chụp rồi.`)});
  for(let N=1;N<=5;N++)for(let i=1;i<=N;i++)for(let k=i<N?5:1;k<=5;k++)add(`${N>1?`Đoạn ${i} trong ${N}: xoay`:'Xoay'} ${k} nước. Giữ nguyên cách cầm, không quay cả khối.`);
  // câu hạ cánh hoa có vài cách xoay rất hiếm gặp khi xáo ngẫu nhiên nên kể đủ ở đây
  for(const c of [1,2,4,5].map(i=>A.VN[i]))for(const h of ['trước','phải','sau','trái'])add(`Cánh hoa trắng – ${c} đang ở tầng trên, phía ${h}. Màu bên hông là ${c}.`);
  for(const c of [1,2,4,5].map(i=>A.VN[i]))for(const y of ['','quay cả khối nửa vòng','quay cả khối sang trái','quay cả khối sang phải'])for(const u of ['','xoay mặt trên 2 lần','xoay mặt trên']){const w=[y,u].filter(Boolean).join(', rồi ');add(`Hạ cánh hoa trắng – ${c}: ${w?w+' để ':'nhìn mặt trước, '}màu ${c} trùng với ô giữa ${c}.`)}
  return[...o]};
// n khối xáo ngẫu nhiên: lời giảng
const xao=n=>{const A=_app,o=new Map(),add=t=>t&&A.GV.cau(A.tr(t)).forEach(c=>o.set(A.GV.ma(c),c));
  for(let q=0;q<n;q++){const s=A.run(A.SOLVED,A.scramble(22)),bs=A.solve7(s).blocks,fl=A.flat(bs,s);fl.forEach(it=>{const b=it.b;if(!b.look)b.look=A.lookAt(b,it.st);if(!it.k){add(b.say);b.look.L.forEach(add);if(b.moves.length-(b.pre||0)>2)add(A.whyOf(b));for(const ky of[true,false])A.phan(b,it.st,ky).forEach(c=>add(c.say))}add(A.word(it.m)+'.');add(A.qOf(it))})}
  return[...o]};
module.exports={mo,coDinh,xao,KHOI};
