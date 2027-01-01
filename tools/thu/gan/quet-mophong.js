// node mophong.js <url> <điều kiện|all> <số khối> [ảnh ra]
const {webkit,devices}=require(process.env.PW),fs=require('fs');
const [,,U,DK,NN='12',OUT]=process.argv;
(async()=>{const b=await webkit.launch(),c=await b.newContext({...devices['iPhone 13']}),p=await c.newPage();p.on('pageerror',e=>console.log('LOI',e.message));
await p.addInitScript(()=>localStorage.setItem('rb_gate','ok'));await p.goto(U+'#choi');await p.waitForTimeout(400);
const DKS=DK==='all'?['sach','vang','toi','loa','tay','nghieng','that']:DK.split(',');
for(const dk of DKS)for(const kieu of ['xao','gan']){
 const r=await p.evaluate(async({dk,kieu,N,OUT})=>{
  let sd=7;const R=()=>{sd=(sd*1664525+1013904223)%4294967296;return sd/4294967296},rn=(a,b)=>a+(b-a)*R();
  const A=_app,out={thay:0,mat:0,null:0,lost:0,sai:0,mau:0,khoi:{},nhamChac:0,nhamHoi:0,lai:0,sot:0,anh:null,ms:0};
  const COL=['#d8dc20','#c8302c','#2468b4','#dcdcdc','#f07028','#28b04c'].map(h=>[1,3,5].map(k=>parseInt(h.slice(k,k+2),16)));
  const W=300,H=650,cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d',{willReadFrequently:true});
  const on=k=>dk===k||dk==='that';
  for(let n=0;n<N;n++){let st=A.SOLVED;
   if(kieu==='xao')for(const m of A.scramble(20,R))st=A.mv(st,m);
   else{const q=['R U R\' U R U2 R\' U','F R U R\' U\' F\' U','U R U\' L\' U R\' U\' L','R U R\' U\' R U R\' U\' R U R\' U\'','R U2 R\' U\' R U\' R\''];for(let t=0;t<1+n%3;t++)for(const m of q[(n+t*2)%5].split(' '))st=A.mv(st,m)}
   const fc=[...st].map(x=>typeof x==='number'?(x-x%9)/9:'URFDLB'.indexOf(x));const F=[];
   // ánh sáng chung của cả lần quét
   const am=on('vang')?[1.06,.96,rn(.62,.8)]:[1,1,1];
   const F2=[];for(let fv=0;fv<12;fv++){const f=fv%6;let ok=null,thu=0;
    for(;thu<4&&!ok;thu++){
     const sz=rn(.6,.76)*W,an=(on('nghieng')?rn(-.3,.3):rn(-.08,.08)),cx=W/2+rn(-15,15),cy=H*.44+rn(-18,18),rot=Math.floor(R()*4),s=sz/3;
     const li=(on('toi')?rn(.4,.6):rn(.8,1.02));
     g.setTransform(1,0,0,1,0,0);g.filter='none';
     const bg=g.createLinearGradient(0,0,W,H);const bb=rn(70,200);bg.addColorStop(0,`rgb(${bb},${bb*.92},${bb*.8})`);bg.addColorStop(1,`rgb(${bb*.6},${bb*.55},${bb*.5})`);g.fillStyle=bg;g.fillRect(0,0,W,H);
     for(let k=0;k<14;k++){g.fillStyle=`rgba(${rn(0,255)|0},${rn(0,255)|0},${rn(0,255)|0},.18)`;g.fillRect(rn(0,W),rn(0,H),rn(10,90),rn(10,90))}
     const kx=on('nghieng')?rn(-.12,.12):rn(-.03,.03),ky=on('nghieng')?rn(.86,1):1;
     g.setTransform(Math.cos(an),Math.sin(an),-Math.sin(an)*ky+kx,Math.cos(an)*ky,cx,cy);
     g.fillStyle='#2a2d33';g.fillRect(-sz/2,-sz/2,sz,sz);
     const P=[];const cell=(i)=>{const a=[];return a};
     for(let i=0;i<9;i++){const src=A.TURN4?A.TURN4[rot][i]:i,co=COL[fc[f*9+src]],x=(i%3-1)*s,y=((i/3|0)-1)*s;
       const dd=co.map(v=>v*.55);g.fillStyle=`rgb(${dd})`;g.fillRect(x-s/2,y-s/2,s,s);
       g.fillStyle=`rgb(${co})`;const w=s*.96,r=i===4?s*.36:i%2?s*.14:s*.06;g.beginPath();g.roundRect(x-w/2,y-w/2,w,w,r);g.fill();
       if(i===4&&fc[f*9+4]===3){g.fillStyle='#222';g.save();g.translate(x,y);g.rotate(rot*Math.PI/2);g.fillRect(-s*.1,-s*.22,s*.17,s*.2);g.font=`bold ${s*.17}px Arial`;g.textAlign='center';g.fillText('Swift',0,s*.13);g.fillText('Block',0,s*.28);g.restore()}
       P.push([cx+Math.cos(an)*x+(-Math.sin(an)*ky+kx)*y,cy+Math.sin(an)*x+Math.cos(an)*ky*y])}
     if(on('loa')){const gx=rn(-.4,.4)*sz,gy=rn(-.4,.4)*sz,gr=rn(.18,.42)*sz,q=g.createRadialGradient(gx,gy,0,gx,gy,gr),al=rn(.45,.85);q.addColorStop(0,`rgba(255,255,255,${al})`);q.addColorStop(.5,`rgba(255,255,255,${al*.6})`);q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(-sz/2,-sz/2,sz,sz)}
     if(on('tay'))for(const sg of [-1,1]){const d=rn(.05,.38)*s;for(let k=0;k<(sg<0?1:2);k++){g.fillStyle=`rgb(${205*rn(.85,1)},${150*rn(.9,1)},${120*rn(.9,1)})`;g.beginPath();g.roundRect(sg<0?-sz/2-70:sz/2-d,(k-.3+rn(-.3,.3))*s*.75,70+d,s*.55,s*.27);g.fill()}}
     g.setTransform(1,0,0,1,0,0);
     // mờ nhẹ + nhiễu + ánh sáng
     const t2=document.createElement('canvas');t2.width=W/1.35;t2.height=H/1.35;const h2=t2.getContext('2d');h2.imageSmoothingQuality='high';h2.drawImage(cv,0,0,t2.width,t2.height);g.imageSmoothingQuality='high';g.drawImage(t2,0,0,W,H);
     const im=g.getImageData(0,0,W,H),d=im.data,gx=rn(-.15,.15),ns=on('toi')?6:3;for(let y=0,k=0;y<H;y++)for(let x=0;x<W;x++,k+=4){const l=li*(1+gx*(x/W*2-1));for(let q=0;q<3;q++)d[k+q]=d[k+q]*l*am[q]+(R()-.5)*2*ns}
     if(OUT&&n===0&&fv<6&&!thu){g.putImageData(im,0,0);(out.anh=out.anh||[]).push(cv.toDataURL('image/jpeg',.8))}
     const t0=performance.now(),r=A.findFace(im);out.ms+=performance.now()-t0;out.mat++;
     if(!r){out.null++;continue}
     const e=Math.max(...r.P.map((q,i)=>Math.hypot(q[0]-P[i][0],q[1]-P[i][1])))/s;if(e>.3){out.sai++;ok=r.lost<0?r:null;continue}
     if(r.lost>=0){out.lost++;continue}out.thay++;ok=r}
    if(ok&&fv<6){const q=A.qSame(ok,F2);if(q.k>=0){if(q.sure)out.nhamChac++;else out.nhamHoi++}F2.push(ok);F.push(ok.lab)}
    else if(ok&&F2.length===6){const q=A.qSame(ok,F2);out.lai++;if(q.k!==f)out.sot++}}
   let kq;if(F.length<6)kq='không chụp đủ';else{const j=A.joinFaces(F);const c=j.cols.join(),want=fc.join();
     // so bỏ qua cách cầm: ghép đúng khi trùng
     kq=j.sch?'báo KHÔNG PHẢI GAN':j.diff?'nhờ tô tay '+j.diff.length+' mặt':j.ok?(c===want?'ĐÚNG':'ghép sai'):'báo đọc chưa chắc'}
   out.khoi[kq]=(out.khoi[kq]||0)+1}
  out.ms=Math.round(out.ms/out.mat);return out},{dk,kieu,N:+NN,OUT});
 if(OUT&&r.anh)r.anh.forEach((a,i)=>kieu==='xao'&&fs.writeFileSync(`${OUT}/${dk}${i}.jpg`,Buffer.from(a.split(',')[1],'base64')));delete r.anh;
 console.log(dk.padEnd(8),kieu,`khung ${r.mat}: thấy ${r.thay}, không thấy ${r.null}, báo che ${r.lost}, lệch ${r.sai}, ${r.ms}ms | mặt mới bị báo đã chụp ${r.nhamChac}+${r.nhamHoi} hỏi lại, đưa lại mặt cũ ${r.lai} lần sót ${r.sot} |`,JSON.stringify(r.khoi))}
await b.close()})().catch(e=>{console.log('HONG',e.message);process.exit(1)})
