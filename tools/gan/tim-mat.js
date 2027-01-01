/* Khối không viền đen: ô cùng màu dính liền nhau nên không tách từng ô được. Dò cả lưới 3x3 theo khe mảnh giữa các ô và mép mặt,
   bắt đầu từ khung giữa màn hình, rồi nắn 4 góc cho khớp. Trả về cùng kiểu dữ liệu với bản khối có viền. */
const GB=[-1.5,-.5,.5,1.5],GM=[-1,0,1];
/* cộng độ gắt của mép ở các điểm dò; 24 điểm đầu mà dưới mức bo thì bỏ sớm */
function cong(C,W,H,F,cx,cy,c,s,bo){let v=0;for(let i=0;i<F.length;i+=2){const a=F[i],b=F[i+1],x=(cx+c*a-s*b)|0,y=(cy+s*a+c*b)|0;if(x>=0&&y>=0&&x<W&&y<H)v+=C[y*W+x];if(i===46&&v<bo)break}return v}
function findFace(im,truoc){const {data:d,width:w,height:h}=im,N=w*h,E=new Float32Array(N),hs=new Uint32Array(256);let nh=0,doSang=255;
  /* phòng tối thì khe giữa các ô mờ theo: nâng độ gắt của mép theo độ sáng vùng giữa khung */
  for(let y=Math.floor(h*.25);y<h*.63;y+=3)for(let x=Math.floor(w*.15);x<w*.85;x+=3){const k=(y*w+x)*4;hs[Math.max(d[k],d[k+1],d[k+2])]++;nh++}
  for(let t=0;doSang>0&&t<nh*.2;doSang--)t+=hs[doSang];const ga=Math.min(1.8,Math.max(1,190/Math.max(1,doSang)));
  /* tối thì nhiễu cũng nhiều: lấy trung bình 3x3 trước rồi mới nâng */
  let e0=d;if(ga>1.15){e0=new Float32Array(d.length);for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++)for(let q=0;q<3;q++){const k=(y*w+x)*4+q,u=w*4;e0[k]=(d[k-u-4]+d[k-u]+d[k-u+4]+d[k-4]+d[k]+d[k+4]+d[k+u-4]+d[k+u]+d[k+u+4])/9}}
  /* độ gắt của mép, chặn trên để khe mờ cũng được tính gần bằng mép rõ */
  for(let y=2;y<h-2;y++)for(let x=2;x<w-2;x++){const k=(y*w+x)*4;let g=0;for(let q=0;q<3;q++){const c=2*e0[k+q],a=Math.abs(e0[k+8+q]-e0[k-8+q]),b=Math.abs(e0[k+w*8+q]-e0[k-w*8+q]),e=Math.abs(e0[k+8+q]+e0[k-8+q]-c)*.8,f=Math.abs(e0[k+w*8+q]+e0[k-w*8+q]-c)*.8;g=Math.max(g,a,b,e,f)}E[y*w+x]=Math.min(1,Math.max(0,g*ga-6-(ga-1)*2)/17)}
  const no=(A,r)=>{const o=new Float32Array(N),t=new Float32Array(N);for(let y=0;y<h;y++)for(let x=r;x<w-r;x++){let m=0;for(let i=-r;i<=r;i++){const v=A[y*w+x+i];if(v>m)m=v}t[y*w+x]=m}for(let y=r;y<h-r;y++)for(let x=0;x<w;x++){let m=0;for(let i=-r;i<=r;i++){const v=t[(y+i)*w+x];if(v>m)m=v}o[y*w+x]=m}return o},E1=no(E,1),E2=no(E,2);
  /* bản thu nhỏ 1/4 lấy giá trị lớn nhất, để dò thô nhanh mà không trượt khe */
  const z=4,W=Math.floor(w/z),H=Math.floor(h/z),C=new Float32Array(W*H);for(let y=0;y<H*z;y++)for(let x=0;x<W*z;x++){const i=(y/z|0)*W+(x/z|0),v=E[y*w+x];if(v>C[i])C[i]=v}
  const S1=[];for(const b of GB)for(const m of GM)for(const t of[-.3,0,.3]){S1.push([m+t,b,1],[b,m+t,1])}
  const S0=[];for(const a of GM)for(const b of GM)if(a||b)for(const [p,q] of[[-.2,-.2],[.2,-.2],[-.2,.2],[.2,.2],[0,0]])S0.push([a+p,b+q]);
  const top=[],seed=[],mn=Math.min(W,H),ox=W/2,oy=H*.44;
  /* mảng số phẳng và hàm riêng: trình duyệt tối ưu được, dò thô nhanh gấp nhiều lần */
  const F1=new Float64Array(S1.flatMap(p=>[p[0],p[1]])),F0=new Float64Array(S0.flatMap(p=>[p[0],p[1]]));
  const tho=()=>{for(let L=mn*.13;L<mn*.31;L*=1.09)for(let an=-.42;an<.43;an+=.084){const c=Math.cos(an)*L,s=Math.sin(an)*L,st=Math.max(1,L*.125);
    for(let cy=oy-mn*.24;cy<=oy+mn*.24;cy+=st)for(let cx=ox-mn*.24;cx<=ox+mn*.24;cx+=st){const v=cong(C,W,H,F1,cx,cy,c,s,8);if(v<30)continue;const n=cong(C,W,H,F0,cx,cy,c,s,-1);
      const sc=v/72-1.1*n/40;if(sc>.25)top.push([sc,cx,cy,L,an])}}
  top.sort((a,b)=>b[0]-a[0]);for(const t of top){if(seed.every(q=>Math.hypot(q[1]-t[1],q[2]-t[2])>t[3]*.22||Math.abs(q[3]/t[3]-1)>.1||Math.abs(q[4]-t[4])>.12))seed.push(t);if(seed.length>5)break}};
  const homo=Q=>{const [a,b,c,e]=Q,X=a[0]-b[0]+c[0]-e[0],Y=a[1]-b[1]+c[1]-e[1],p=b[0]-c[0],q=e[0]-c[0],r=b[1]-c[1],s=e[1]-c[1],D=p*s-q*r,g=(X*s-q*Y)/D,k=(p*Y-X*r)/D;
    return(u,v)=>{u=(u+1.5)/3;v=(v+1.5)/3;const t=g*u+k*v+1;return[((b[0]-a[0]+g*b[0])*u+(e[0]-a[0]+k*e[0])*v+a[0])/t,((b[1]-a[1]+g*b[1])*u+(e[1]-a[1]+k*e[1])*v+a[1])/t]}};
  /* 24 đoạn khe: đoạn nào cũng phải có mép, lấy mức gắt nhất trong tầm r quanh đường dò */
  const TS=[-.36,-.24,-.12,0,.12,.24,.36],at=(x,y,r)=>{x=Math.round(x);y=Math.round(y);return x<0||y<0||x>=w||y>=h?0:(r>1?E2:E1)[y*w+x]};
  const segs=(f,r)=>{const o=[];for(let k=0;k<4;k++)for(const m of GM)for(const s of[0,1]){let v=0;for(const t of TS){const p=s?f(GB[k],m+t):f(m+t,GB[k]);v+=at(p[0],p[1],r)}o.push({v:v/7,k,m,s})}return o};
  const flat=(f,r)=>{let n=0;for(const p of S0){const q=f(p[0],p[1]);n+=at(q[0],q[1],r)}return n/40};
  const val=(Q,r)=>{const f=homo(Q);let v=0;for(const s of segs(f,r))v+=Math.min(s.v,.8)*(s.k===1||s.k===2?1.15:.85);return v/24-.7*flat(f,r)};
  let best=null;const nan=(Q,B)=>{let r=2,v=0;for(const st of B){r=st>2?2:1;v=val(Q,r);for(let t=0;t<6;t++){let up=false;const thu=R=>{const n=val(R,r);if(n>v+1e-4){v=n;Q=R;up=true}};
      for(const [x,y] of[[st,0],[-st,0],[0,st],[0,-st]]){thu(Q.map(p=>[p[0]+x,p[1]+y]));for(let i=0;i<4;i++){thu(Q.map((p,j)=>j===i?[p[0]+x,p[1]+y]:p));thu(Q.map((p,j)=>j===i||j===(i+1)%4?[p[0]+x,p[1]+y]:p))}}
      if(!up)break}}
    if(!best||v>best.v)best={v,Q}};
  const dem=()=>segs(homo(best.Q),1).filter(x=>x.v>.3).length;
  /* khung trước đã thấy thì chỉ nắn lại từ chỗ cũ cho nhanh; lạc thì mới dò lại từ đầu */
  if(truoc)nan(truoc,[4,2,1]);
  if(!best||dem()<22){best=null;tho();if(!seed.length)return null;for(const [,cx,cy,L,an] of seed){const c=Math.cos(an)*L*z,s=Math.sin(an)*L*z;nan([[-1.5,-1.5],[1.5,-1.5],[1.5,1.5],[-1.5,1.5]].map(([a,b])=>[cx*z+c*a-s*b,cy*z+s*a+c*b]),[6,3,2,1])}}
  const f=homo(best.Q),sg=segs(f,1),P=[];for(const r of GM)for(const c of GM)P.push(f(c,r));
  const wd=[0,1,2,3].map(i=>Math.hypot(best.Q[i][0]-best.Q[(i+1)%4][0],best.Q[i][1]-best.Q[(i+1)%4][1])),s=wd.reduce((a,b)=>a+b)/12;
  const ok=sg.filter(x=>x.v>.3).length,inn=sg.filter(x=>(x.k===1||x.k===2)&&x.v>.3).length;
  if(Math.max(...wd)/Math.min(...wd)>1.6||ok<20||inn<10)return null;
  /* màu: ô giữa đọc vòng ngoài chữ Swift Block; ô không đều màu là đang bị ngón tay che */
  const rgb=P.map((p,i)=>i===4?ring(im,f):samp(im,p[0],p[1],s*.26)),bad=[];
  P.forEach((p,i)=>{if(i===4)return;const u=i%3-1,v=(i/3|0)-1,c=[];for(const a of[-.27,-.09,.09,.27])for(const b of[-.27,-.09,.09,.27]){const q=f(u+a,v+b),k=(Math.round(q[1])*w+Math.round(q[0]))*4;if(k>=0&&k<N*4)c.push(lab(d[k],d[k+1],d[k+2]))}
    const m=[1,2].map(j=>c.map(x=>x[j]).sort((x,y)=>x-y)[c.length>>1]),far=c.filter(x=>Math.hypot(x[1]-m[0],x[2]-m[1])>24).length;if(far>3)bad.push(i)});
  if(bad.length>1)return null;const lost=bad.length?bad[0]:-1;if(lost>=0)rgb[lost]=null;
  return{sc:best.v,P,s:s*.9,hit:9-bad.length,lost,Q:best.Q,ok,inn,rgb,lab:rgb.map(c=>c&&lab(...c))}}
/* màu ô giữa: chữ nằm trong lòng ô, nên chỉ đọc vòng ngoài */
function ring(im,f){const c=[];for(let a=0;a<24;a++)for(const r of[.31,.35,.39]){const p=f(Math.cos(a*Math.PI/12)*r,Math.sin(a*Math.PI/12)*r),k=(Math.round(p[1])*im.width+Math.round(p[0]))*4;if(k>=0&&k+2<im.data.length)c.push([im.data[k],im.data[k+1],im.data[k+2]])}
  if(!c.length)return[0,0,0];const m=v=>Math.min(...v);c.sort((p,q)=>m(p)-m(q));const t=c.slice(Math.floor(c.length*.35),Math.max(1,Math.ceil(c.length*.7)));return[0,1,2].map(q=>t.map(v=>v[q]).sort((p,z)=>p-z)[t.length>>1])}
