// khối 3D phối cảnh cầm trên tay: đo tỉ lệ đọc đúng / sai / không thấy của findFace
const {webkit}=require(process.env.PW);
(async()=>{const b=await webkit.launch();const go=async(name,o)=>{const p=await b.newPage();await p.addInitScript(()=>localStorage.setItem('rb_gate','ok'));await p.goto(process.argv[2]+'#choi');
const r=await p.evaluate(o=>{const C=[[235,225,20],[215,20,25],[10,70,215],[205,220,235],[250,110,10],[25,190,50]],R=(a,b)=>a+Math.random()*(b-a),out={dung:0,sai:0,khongthay:0,vd:[]},rad=Math.PI/180;
 const c=document.createElement('canvas');c.width=300;c.height=560;const g=c.getContext('2d',{willReadFrequently:true});
 const {SOLVED,scramble,joinFaces,turnFaces}=_app;const shot=(want,t,lum,warm)=>{const yaw=R(-o.tilt,o.tilt)*rad,pit=R(-o.tilt,o.tilt)*rad,rol=R(-12,12)*rad,z=R(.8,1.25),D=9,cx=150+R(-12,12),cy=246+R(-15,15);
  const P=(x,y,w)=>{let X=x*Math.cos(yaw)+w*Math.sin(yaw),Z=-x*Math.sin(yaw)+w*Math.cos(yaw),Y=y*Math.cos(pit)-Z*Math.sin(pit);Z=y*Math.sin(pit)+Z*Math.cos(pit);const k=D/(D-Z)*48*z,a=X*Math.cos(rol)-Y*Math.sin(rol),e=X*Math.sin(rol)+Y*Math.cos(rol);return[cx+a*k,cy+e*k,Z]};
  g.filter='none';g.fillStyle=['#8a6a48','#d8d4cc','#40454e'][t%3];g.fillRect(0,0,300,560);
  const faces=[['f',(u,v)=>[u,v,1.5]],['r',(u,v)=>[1.5,v,-u]],['l',(u,v)=>[-1.5,v,u]],['t',(u,v)=>[u,-1.5,v]],['b',(u,v)=>[u,1.5,-v]]];const truth=[];
  const poly=(q,f)=>{g.fillStyle=f;g.beginPath();q.forEach((a,i)=>i?g.lineTo(a[0],a[1]):g.moveTo(a[0],a[1]));g.fill()};
  const ds=faces.map(([n,F])=>{const q=[[-1.5,-1.5],[1.5,-1.5],[1.5,1.5],[-1.5,1.5]].map(([u,v])=>P(...F(u,v)));let ar=0;q.forEach((a,i)=>{const e=q[(i+1)%4];ar+=a[0]*e[1]-a[1]*e[0]});return{n,F,q,ar}}).filter(f=>f.ar>0).sort((a,b)=>a.ar-b.ar);
  for(const f of ds){poly(f.q,'#17181b');const sh=f.n==='f'?1:R(.6,1);for(let r=0;r<3;r++)for(let k=0;k<3;k++){const m=f.n==='f'?want[r*3+k]:Math.floor(R(0,6));const h=.44,col=C[m].map((x,i)=>Math.min(255,x*lum*sh*(i===0?warm:i===2?1/warm:1))),q=[[-h,-h],[h,-h],[h,h],[-h,h]].map(([a,e])=>P(...f.F(k-1+a,r-1+e)));poly(q,`rgb(${col.map(Math.round)})`)}}
  if(o.glare){const gr=g.createRadialGradient(cx+R(-40,40),cy+R(-40,40),2,cx,cy,70);gr.addColorStop(0,`rgba(255,255,255,${o.glare})`);gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,300,560)}
  if(o.hand){g.fillStyle='#d9a07c';for(const s of[-1,1]){g.beginPath();g.ellipse(cx+s*(75*z+R(0,14)),cy+R(-20,50),22,13,R(-.5,.5),0,7);g.fill()}}
  if(o.blur){const k=document.createElement('canvas');k.width=300;k.height=560;const q=k.getContext('2d');q.globalAlpha=1;for(let i=0;i<5;i++){q.globalAlpha=1/(i+1);q.drawImage(c,i*o.blur/5,0)}g.drawImage(k,0,0)}
  const im=g.getImageData(0,0,300,560);for(let i=0;i<im.data.length;i++)if(i%4<3)im.data[i]+=R(-6,6);
return _app.findFace(im)};const J=[[0,1,2,5,4,3],[0,1,2,3,5,4]];
 for(let t=0;t<30;t++){const other=t%3===2,sch=other?[0,1,2,3,5,4]:_app.SCH.slice();if(other){sch.splice(0,6,0,5,2,3,1,4);}let st=SOLVED;for(const m of scramble(20))st=_app.mv(st,m);const tr=[...st].map(x=>typeof x==='number'?(x-x%9)/9:'URFDLB'.indexOf(x));
  const w=turnFaces(tr,[0,0,0,0,0,0].map(()=>Math.random()*4|0)),lum=R(.6,1.05),warm=R(.88,1.12),F=[];let miss=0;for(const f of [0,1,2,3,4,5].sort(()=>Math.random()-.5)){const want=w.slice(f*9,f*9+9).map(x=>sch[x]);let g0=null;for(let i=0;i<12&&!(g0&&g0.lost<0);i++)g0=shot(want,t,lum,warm);if(!g0)miss=1;else F.push(g0.lab)}
  if(miss){out.khongthay++;continue}
  // C đánh số theo STD: vàng đỏ xanhdương xanhlá trắng cam -> đổi ở dưới
  const j=joinFaces(F),S2=j.sch||_app.SCH,got=j.cols.map(x=>x==null?-1:S2[x]);
  // đúng khi cùng một khối: so từng ô theo màu ô giữa
  const good=j.ok&&[0,1,2,3,4,5].every(f=>{const f2=S2.indexOf(sch[f]);return[0,1,2,3,4,5,6,7,8].every(i=>got[f2*9+i]===sch[tr[f*9+i]])});
  if(good)out.dung++;else if(j.ok){out.sai++;out.vd.push('hợp lệ mà sai')}else{out.nho=(out.nho||0)+1}}
 return out},o);console.log(name,JSON.stringify(r))};
await Promise.all([['thẳng',{tilt:4}],['nghiêng 15',{tilt:15}],['nghiêng 28',{tilt:28}],['có tay',{tilt:15,hand:1}],['loá',{tilt:12,glare:.6}],['rung',{tilt:12,blur:7}]].map(x=>go(...x)));await b.close()})()
