// Dựng 2 trang A4 in màu cho khối GAN 355 S (kí hiệu + 7 bước): node tools/in/dung-2-trang.js [thư mục ra]
// Lõi khối lấy thẳng từ gan/index.html để hình khớp với trang. Hình nào cũng được xoay thử trước khi vẽ.
const fs=require('fs'),path=require('path'),assert=require('assert'),{execFileSync}=require('child_process');
const root=path.join(__dirname,'../..'),out=path.resolve(process.argv[2]||path.join(root,'gan/in'));
const src=fs.readFileSync(path.join(root,'gan/index.html'),'utf8');
const a=src.indexOf("const FN='URFDLB'"),b=src.indexOf('const TURN=',a);assert(a>0&&b>a,'không thấy lõi khối');
const {POS,SOLVED,run,seq,inv,HOME,A}=new Function(src.slice(a,b)+';return{POS,SOLVED,run,seq,inv,HOME,A}')();
const col=i=>Math.floor(i/9),HEX=['#ffdf1a','#dc1f24','#0b57d8','#ffffff','#ff7d12','#1fa83a'],GRAY='#e6ebf5',BODY='#afbdd6',INK='#17262b',NAVY='#14246b';
const size=i=>HOME[i].length,has=(i,c)=>HOME[i].some(j=>col(j)===c);
const K2=i=>size(i)===1||has(i,3),K3=i=>!has(i,0)||size(i)===1,K4=i=>K3(i)||size(i)===2,ALL=()=>true;
const rep=(x,n)=>Array(n).fill(x).flat(),before=(end,ms)=>run(end,inv(ms));
function proj(yaw,pitch,s,cx,cy){const y=yaw*Math.PI/180,p=pitch*Math.PI/180;return v=>{
  const x=v[0]*Math.cos(y)-v[2]*Math.sin(y),z=v[0]*Math.sin(y)+v[2]*Math.cos(y);
  return[cx+s*x,cy-s*(v[1]*Math.cos(p)-z*Math.sin(p)),v[1]*Math.sin(p)+z*Math.cos(p)]}}
const pt=q=>q[0].toFixed(1)+','+q[1].toFixed(1);
function cube(st,{keep=ALL,show,yaw=45,pitch=28,arrow}={}){
  const P=proj(yaw,pitch,31,80,80);let g='';
  POS.forEach((o,i)=>{const n=o.n;if(P(n)[2]-P([0,0,0])[2]<=0.01)return;
    const ax=n.findIndex(v=>v),u=[0,0,0],w=[0,0,0];u[(ax+1)%3]=1;w[(ax+2)%3]=1;
    const c=o.p.map((v,k)=>k===ax?n[k]*1.5:v),q=h=>[[-h,-h],[h,-h],[h,h],[-h,h]].map(([e,f])=>pt(P(c.map((v,k)=>v+u[k]*e+w[k]*f)))).join(' ');
    const on=show?show(i):keep(st[i]),h=on?HEX[col(st[i])]:GRAY,white=on&&col(st[i])===3;
    g+=`<polygon points="${q(.5)}" fill="${BODY}" stroke="${BODY}" stroke-width="3" stroke-linejoin="round"/>`+(white?`<polygon points="${q(.34)}" fill="${INK}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`:'')+`<polygon points="${q(.34)}" fill="${h}" stroke="${h}" stroke-width="${white?4:6}" stroke-linejoin="round"/>`});
  if(arrow){const p=ARROW[arrow].map(P),e=p[p.length-1],d=p[p.length-2],t=Math.atan2(e[1]-d[1],e[0]-d[0]),h=k=>[e[0]+k[0]*Math.cos(t)-k[1]*Math.sin(t),e[1]+k[0]*Math.sin(t)+k[1]*Math.cos(t)];
    const l=p.map(pt).join(' '),tri=[[10,0],[-6,-8.5],[-6,8.5]].map(h).map(pt).join(' ');
    g+=`<polyline points="${l}" fill="none" stroke="#fff" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/><polygon points="${tri}" fill="${NAVY}" stroke="#fff" stroke-width="4" stroke-linejoin="round"/><polyline points="${l}" fill="none" stroke="${NAVY}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><polygon points="${tri}" fill="${NAVY}"/>`}
  return`<svg viewBox="9 3 142 154">${g}</svg>`}
const Z=1.52,arc=[];for(let k=0;k<=12;k++){const t=(200-k*22)*Math.PI/180;arc.push([Math.cos(t)*.95,Math.sin(t)*.95,Z])}
const up=x=>[[x,-1.2,Z],[x,Z,Z],[x,Z,-.9]],down=x=>[[x,Z,-1.2],[x,Z,Z],[x,-.9,Z]],left=y=>[[Z,y,-1.2],[Z,y,Z],[-.9,y,Z]],right=y=>[[-1.2,y,Z],[Z,y,Z],[Z,y,-.9]];
const ARROW={R:up(1),"R'":down(1),L:down(-1),"L'":up(-1),U:left(1),"U'":right(1),U2:left(1),D:right(-1),"D'":left(-1),F:arc,"F'":arc.map(([x,y,z])=>[-x,y,z]),
  Rw:up(.5),M:down(0),x:up(0),B:[[Z,-1.2,-1],[Z,Z,-1],[-.9,Z,-1]],"B'":[[-1.2,Z,-1],[Z,Z,-1],[Z,-.9,-1]]};
// Mũi tên phải cùng chiều với nước xoay thật
const SPIN={R:[0,1],L:[0,-1],U:[1,1],D:[1,-1],F:[2,1],B:[2,-1],M:[0,-1],x:[0,1]};
for(const m of Object.keys(ARROW)){const[ax,s]=SPIN[m[0]],p=ARROW[m],[i,j]=[(ax+1)%3,(ax+2)%3];
  let t=0;for(let k=1;k<p.length;k++)t+=p[k-1][i]*p[k][j]-p[k-1][j]*p[k][i];assert(Math.sign(t)===(m[1]==="'"?s:-s),'mũi tên ngược chiều: '+m)}
// chiều quay SPIN đối chiếu với lõi: ô phải tới đúng mặt
for(const[m,at,c]of[['R',8,2],['L',18,0],['U',18,1],['D',15,2],['F',9,0],['B',0,1],['M',19,0],['x',4,2]])assert(col(run(SOLVED,[m])[at])===c,'chiều '+m);

const top=(...on)=>`<svg viewBox="22 22 100 100"><rect x="24" y="24" width="96" height="96" rx="8" fill="${BODY}"/>${[...Array(9)].map((_,i)=>`<rect x="${27.5+i%3*31}" y="${27.5+Math.floor(i/3)*31}" width="27" height="27" rx="6" fill="${on.includes(i)?HEX[0]:GRAY}"/>`).join('')}</svg>`;
const ANG={R:-90,"R'":90,L:90,"L'":-90,U:180,"U'":0,U2:180,D:0,"D'":180};
const icon=m=>m[0]==='F'?`<svg viewBox="0 0 24 24"${m[1]==="'"?' style="transform:scaleX(-1)"':''}><path d="M18.500 8A8 8 0 1 0 20 13" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M20.500 2.500v7.500H13z" fill="currentColor"/></svg>`
  :`<svg viewBox="0 0 24 24" style="transform:rotate(${ANG[m]}deg)"><path d="M3 12h17M13 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="3.3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const alg=ms=>`<div class="alg">${ms.map(m=>`<i><b>${m}</b>${icon(m)}</i>`).join('')}</div>`;

// ---- Trang 1: kí hiệu ----
const at=(ax,s)=>i=>POS[i].p[ax]===s;
const note=[['R','Cột phải','đẩy LÊN',at(0,1)],["R'",'Cột phải','kéo XUỐNG',at(0,1)],['L','Cột trái','kéo XUỐNG',at(0,-1)],["L'",'Cột trái','đẩy LÊN',at(0,-1)],
 ['U','Hàng trên cùng','gạt sang TRÁI',at(1,1)],["U'",'Hàng trên cùng','gạt sang PHẢI',at(1,1)],['D','Hàng dưới cùng','gạt sang PHẢI',at(1,-1)],["D'",'Hàng dưới cùng','gạt sang TRÁI',at(1,-1)],
 ['F','Mặt trước xoay','THEO kim đồng hồ',at(2,1)],["F'",'Mặt trước xoay','NGƯỢC kim đồng hồ',at(2,1)],['U2','Có số 2 là','xoay 2 lần liền',at(1,1)],['Rw','Có chữ w là xoay','2 cột cùng lúc',i=>POS[i].p[0]>=0],
 ['B','Mặt sau: hàng trên','gạt sang TRÁI',at(2,-1)],["B'",'Mặt sau: hàng trên','gạt sang PHẢI',at(2,-1)],['M','Cột giữa','kéo XUỐNG',at(0,0)],['x','Chữ thường x: lật','CẢ KHỐI lên trên',ALL]]
 .map(([m,a,b,show])=>`<figure>${cube(SOLVED,{arrow:m,show})}<h3>${m}</h3><p>${a}</p><em>${b}</em></figure>`).join('');

// ---- Trang 2: 7 bước, mỗi hình đều thử công thức ----
const LAT=run(SOLVED,['z2']);assert(col(LAT[4])===3&&col(LAT[22])===2);
const p1=cube(LAT,{keep:i=>(size(i)===1&&col(i)!==0)||has(i,3)&&size(i)===2});
const c2=before(SOLVED,A.corner);assert(col(c2[9])===3);
for(const w of[A.corner,A.cornerF,rep(A.corner,3)]){let s=before(SOLVED,w),n=0;while(!HOME[8].concat([29,15,26]).every(()=>col(s[29])===3&&col(s[26])===2&&col(s[15])===1)&&n<6){s=run(s,A.corner);n++}assert(n<6,'lặp R U R\' U\' không ra')}
const r3=before(SOLVED,A.right),l3=before(SOLVED,A.left);assert(col(r3[19])===2&&col(r3[7])===1&&col(l3[19])===2&&col(l3[7])===4);
const yel=s=>[1,3,5,7].filter(i=>col(s[i])===0).join(),dot=before(SOLVED,[...A.cross,'U2',...rep(A.cross,2)]);
assert.equal(yel(before(SOLVED,A.cross)),'3,5');assert.equal(yel(before(SOLVED,rep(A.cross,2))),'1,3');assert.equal(yel(dot),'');
const e5=before(SOLVED,A.edge);assert(col(e5[10])===1&&col(e5[46])===5&&col(e5[19])!==2&&col(e5[37])!==4);
const homeOK=(s,p)=>HOME[p].map(i=>s[i]).sort().join()===[...HOME[p]].sort().join();
const c6=before(SOLVED,A.place);assert(homeOK(c6,8)&&![0,2,6].some(p=>homeOK(c6,p)));
const c7=before(SOLVED,rep(A.twist,2));assert(col(c7[9])===0);
assert.deepEqual(run(before(SOLVED,[...rep(A.twist,2),'U',...rep(A.twist,4),"U'"]),[...rep(A.twist,2),'U',...rep(A.twist,4),"U'"]),SOLVED);
const steps=[
 [p1,'Làm dấu cộng trắng','Đưa 4 viên cạnh có màu trắng về quanh ô giữa màu trắng (ô có chữ Swift Block). Màu còn lại của mỗi viên cần trùng với ô giữa của mặt bên. Xong thì <b>úp mặt trắng xuống dưới</b>.',''],
 [cube(c2,{keep:i=>size(i)===1||has(i,3)&&(size(i)===2||HOME[c2[9]].includes(i))}),'Nhét 4 góc trắng xuống dưới','Tìm viên góc có màu trắng, gạt nó tới góc trước bên phải, ngay trên chỗ của nó. Làm đi làm lại 4 động tác này tới khi nó chui đúng chỗ:',alg(A.corner)],
 [cube(r3,{keep:K3})+cube(l3,{keep:K3,yaw:-45}),'Xếp tầng giữa','Tìm viên cạnh không có màu vàng ở tầng trên, gạt cho màu của nó thẳng với ô giữa mặt trước. Viên cần sang bên nào thì làm dòng đó:',`<div class="lr"><em>Sang phải</em>${alg(A.right)}<em>Sang trái</em>${alg(A.left)}</div>`],
 [top(4)+top(1,3,4)+top(3,4,5),'Làm dấu cộng vàng','Nhìn mặt trên giống hình nào thì cầm đúng như hình đó. Làm 1 đến 3 lần là ra dấu cộng, sau mỗi lần nhìn lại hình:',alg(A.cross)],
 [cube(e5,{keep:K4}),'Khớp màu 4 cạnh vàng','Gạt tầng trên cho 2 cạnh khớp màu mặt bên, để 2 cạnh đó ở <b>phía sau và bên phải</b> rồi làm. Nếu chúng nằm đối diện nhau thì làm 1 lần rồi xem lại:',alg(A.edge)],
 [cube(c6,{keep:i=>K4(i)||HOME[8].includes(i)}),'Đưa 4 góc về đúng nhà','Tìm góc đã nằm đúng chỗ (đủ 3 màu của 3 mặt quanh nó), để ở trước bên phải rồi làm 1 đến 2 lần. Chưa có góc nào thì làm 1 lần rồi tìm:',alg(A.place)],
 [cube(c7,{show:i=>POS[i].p[1]===1&&(size(c7[i])<3||HOME[8].includes(c7[i]))}),'Lật góc cho vàng lên trên','Làm lại tới khi góc trước bên phải có vàng ở trên. Sau đó <b>chỉ gạt hàng trên</b> đưa góc khác tới, làm tiếp. Giữa chừng khối bị rối là đúng, cứ làm tiếp:',alg(A.twist)]]
 .map(([p,h,t,a],i)=>`<div class="step"><div class="pic k${i+1}">${p}</div><div><h3><span>${i+1}</span>${h}</h3><p>${t}</p>${a}</div></div>`).join('');

const css=`@page{size:A4 portrait;margin:0}*{box-sizing:border-box}body{margin:0;-webkit-print-color-adjust:exact;print-color-adjust:exact;font:11.5pt/1.35 Nunito;color:${INK}}h1,h2,h3,p,figure{margin:0}svg{display:block}
h1,h3,.lg,.no{font-family:'Baloo 2';font-weight:800}em{font-style:normal;font-weight:800;color:#d2430c}
.page{width:210mm;height:297mm;padding:8mm 9mm 9mm;display:flex;flex-direction:column;overflow:hidden;break-after:page}.page:last-child{break-after:auto}
header{display:grid;grid-template-columns:40mm 1fr auto;align-items:center;border-bottom:.6mm solid #0d7a70;padding-bottom:3mm}.lg{display:flex;gap:2mm;align-items:center;font-size:12.5pt;line-height:1.05}.lg svg{height:12mm}h1{font-size:24pt;line-height:1.1;color:#0d7a70}header p{color:#50636b;font-size:11.5pt}.no{color:#f08021;font-size:15pt}
.grid{flex:1;display:grid;grid-template-columns:repeat(4,1fr);align-items:center;text-align:center}.grid svg{height:35mm;margin:auto}.grid h3{font-size:22pt;line-height:1.15;color:#0d7a70}.grid p,.grid em{display:block;font-size:12pt;line-height:1.3}
.step{flex:1 1 auto;display:grid;grid-template-columns:52mm 1fr;gap:5mm;align-items:center;border-bottom:.2mm solid #dde3e6;padding:1.5mm 0}.pic{display:flex;justify-content:center;gap:1.5mm}.pic svg{height:28mm}.k3 svg{height:27mm}.k4 svg{height:16mm}
.step h3{font-size:15.5pt;line-height:1.2;display:flex;align-items:center;gap:2.5mm}.step h3 span{width:7.5mm;height:7.5mm;border-radius:50%;background:#0d7a70;color:#fff;font-size:12.5pt;line-height:8.3mm;text-align:center}.step p{margin:.6mm 0 1mm}
.alg{display:flex;gap:1.5mm}.alg i{font-style:normal;width:9mm;background:#fff1e4;border-radius:1.5mm;text-align:center;padding:.6mm 0}.alg b{display:block;font-weight:800;font-size:13.5pt;line-height:1.15}.alg svg{width:4.5mm;margin:auto;color:#ee7a1c}
.lr em{white-space:nowrap}.lr{display:grid;grid-template-columns:21mm 1fr;gap:1.2mm 0;align-items:center}footer{padding-top:3mm;font-size:11.5pt;color:#33474f}footer b{color:${INK}}`;
const head=(n,h,t)=>`<header><div class="lg">${cube(SOLVED)}<span>Rubik<br>GAN 355 S</span></div><div><h1>${h}</h1><p>${t}</p></div><span class="no">${n}/2</span></header>`;
const html=`<!doctype html><html lang="vi"><meta charset="utf-8"><title>Rubik GAN 355 S: kí hiệu và 7 bước</title><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@800&family=Nunito:wght@400;800&display=block"><style>${css}</style><body>
<div class="page">${head(1,'Đọc kí hiệu trong 1 phút','Cầm khối để mặt xanh dương quay về phía mình, mặt vàng ở trên như hình')}<div class="grid">${note}</div><footer><b>Nhớ 2 điều:</b> có <em>dấu phẩy</em> là làm ngược lại, có <em>số 2</em> là làm 2 lần. Công thức đọc từ trái sang phải. Ví dụ <em style="white-space:nowrap">R U R' U'</em> là: cột phải lên, hàng trên sang trái, cột phải xuống, hàng trên sang phải.</footer></div>
<div class="page">${head(2,'Mới tập: 7 bước là xong cả khối','Chưa biết giải thì chỉ cần học trang này')}${steps}<footer><b>Mẹo:</b> viên nào kẹt sai chỗ ở dưới thì làm công thức của bước đó 1 lần để lấy ra. Từ bước 2 luôn giữ <b>trắng ở dưới, vàng ở trên</b>. Ô nhạt màu là chỗ chưa cần để ý. Mũi tên dưới mỗi chữ là hướng xoay.</footer></div>`;
fs.mkdirSync(out,{recursive:true});
const tmp=fs.mkdtempSync(path.join(require('os').tmpdir(),'the-rubik-')),h=path.join(tmp,'the.html'),pdf=path.join(out,'gan-355s-2-trang.pdf');fs.writeFileSync(h,html);
execFileSync(process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless=new','--disable-gpu','--user-data-dir='+path.join(tmp,'p'),'--no-pdf-header-footer','--virtual-time-budget=8000','--print-to-pdf='+pdf,'file://'+h],{stdio:'ignore',timeout:90000});
fs.rmSync(tmp,{recursive:true,force:true});
console.log('Đạt mọi phép thử xoay. PDF:',pdf);
