// Sinh trang riêng cho GAN 355 S: node tools/gan/dung-trang.js   (đọc tools/gan/nguon.html, ghi gan/index.html)
// Đừng sửa tay gan/index.html. Sửa nguon.html hoặc file này rồi chạy lại. Chuỗi cần thay không còn đúng số lần thì dừng, không ghi.
const fs=require('fs'),goc=__dirname+'/../../';let s=fs.readFileSync(__dirname+'/nguon.html','utf8');
const doi=(a,b,n=1)=>{const k=s.split(a).length-1;if(k!==n){console.error('không khớp',k,'/',n,'lần:',a);process.exit(1)}s=s.split(a).join(b)};
const LOGO='data:image/png;base64,'+fs.readFileSync(__dirname+'/chu-swift-block.png').toString('base64');

// ---- lưu riêng, đường dẫn, bộ màu
doi("'rubik-be'","'rubik-gan'",s.split("'rubik-be'").length-1);
doi("'rb_mid'","'rb_mid_gan'",3);doi("'rb_scan'","'rb_scan_gan'",3);
doi('`giong/${k}.m4a','`../giong/${k}.m4a');
doi("const STD=['#ffd500','#d3203b','#0b5bd3','#ffffff','#ff7a00','#0a9e4a']","const STD=['#f8e71c','#dc1f24','#0b49d8','#ffffff','#ff7d12','#1fa83a']");
doi("store.paint=recolor(store.paint,SCH_STD,SCH_BE);store.sch=SCH_BE;","store.paint=null;store.sch=[...SCH_STD];");
doi("const SCH_VID='0,1,2,5,3,4'","const SCH_VID='0,1,2,3,4,5'");
doi("d=be?'video/be':'video'","d=be?'video':'video'");doi("$('fbt').hidden=!be;","$('fbt').hidden=true;");
doi("be?'video/be/tron-khoi.jpg':'video/nguoi-moi.jpg'","be?'video/tron-khoi.jpg':'video/tron-khoi.jpg'");
doi("be?'video/be/tron-khoi.mp4':'video/nguoi-moi.mp4'","be?'video/tron-khoi.mp4':'video/tron-khoi.mp4'");
doi("'video/gvhn.mp4'","'video/gvhn.mp4'");
doi("<button data-s=\"be\"${SCH.join()===SCH_BE.join()?' disabled':''}>Khối của bé</button>",'');doi('>Khối kiểu chuẩn</button>','>GAN 355 S</button>');

// chỉ dùng GAN: máy từng lưu màu khối khác thì bỏ màu đã tô, về màu GAN
doi("if(!okSch(store.sch)){","if(!okSch(store.sch)||store.sch.join()!==SCH_STD.join()){");

// ---- chữ và nền. Khối không có viền đen nên nền vàng sẽ làm chìm mặt vàng
doi('<title>Rubik cho bé</title>','<title>Rubik GAN 355 S</title>');doi('<h1>Rubik cho bé</h1>','<h1>Rubik GAN 355 S</h1>',2);
doi('<a class="qua" href="gan/">Sang khối GAN</a>','');
// ---- tab Giải dễ: một reel Facebook, chỉ nhúng, cần mạng
const REEL='https://www.facebook.com/reel/29522153254094521/';
doi('<button data-tab="video">Video</button></nav>','<button data-tab="video">Video</button><button data-tab="giai-de">Giải dễ</button></nav>');
doi('<section id="s-to-mau" hidden>',`<style>
@media(max-width:560px){nav{gap:2px}nav button{flex:1 1 auto;padding-inline:2px;font-size:clamp(13px,3.9vw,16px);white-space:nowrap}}
.reel{display:grid;gap:22px 40px;justify-content:center;align-items:center}.reel iframe{width:min(100%,360px,calc((100vh - 110px)*9/16));min-width:min(100%,250px);aspect-ratio:9/16;margin:auto;background:var(--ink)}@media(min-width:900px){.reel{grid-template-columns:minmax(0,380px) minmax(0,440px)}}
</style>
<section id="s-giai-de" hidden data-raw><div class="stage" style="min-height:calc(100vh - 62px)"><div class="w reel"><iframe title="Cách giải Rubik 3x3 đơn giản, dễ hiểu" loading="lazy" allowfullscreen allow="autoplay; encrypted-media; picture-in-picture; fullscreen" src="https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(REEL)}&show_text=false&width=360"></iframe><div class="txt"><h2>Cách giải Rubik 3x3 đơn giản, dễ hiểu</h2></div></div></div></section>

<section id="s-to-mau" hidden>`);
doi("['to-mau','choi','video'].includes(h)","['to-mau','choi','video','giai-de'].includes(h)");
doi("['nguoi-moi','hoc','to-mau','choi','video'])$('s-'+id)","['nguoi-moi','hoc','to-mau','choi','video','giai-de'])$('s-'+id)");
doi('--y:#ffd21f','--y:#bfd8fb');

// ---- khối 3D: nhựa màu liền, ô giữa bo tròn, cạnh bo phía trong, chữ Swift Block ở ô giữa trắng
doi("class View{",`const LG=new Image();LG.onload=()=>document.querySelectorAll('canvas').forEach(c=>c._v?.draw());LG.src='${LOGO}';
const MAUTOI=new Map(),toiMau=h=>{let v=MAUTOI.get(h);if(!v){v='rgb('+[1,3,5].map(k=>Math.round(parseInt(h.slice(k,k+2),16)*.58+10)).join()+')';MAUTOI.set(h,v)}return v};
class View{`);
doi("const bk=an&&an.q&&c.mvg?PINK:'#12151d';","const at=AT.get(PK(c.p,n)),bk=an&&an.q&&c.mvg?PINK:at===undefined?'#3b4150':toiMau(this.color(at));");
doi("const Q=quad(.435,.012);this.path(Q,.22);",`const pa=n[0]?c.p[1]:c.p[0],pb=n[2]?c.p[1]:c.p[2],Q=quad(.48,.012);
      this.path(Q,[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>!pa&&!pb?.36:pa&&pb?(a===-pa&&b===-pb?.13:.07):(pa?a===-pa:b===-pb)?.32:.07));`);
doi("if(lum<1){g.fillStyle=`rgba(10,15,40,${(1-lum)*.9})`;g.fill()}",`if(lum<1){g.fillStyle=\`rgba(10,15,40,\${(1-lum)*.9})\`;g.fill()}
      if(i%9===4&&(this.cols?this.cols[i]===3:this.st[i]===31)&&LG.complete&&LG.naturalWidth){const up=n[1]?[0,0,-n[1]]:[0,1,0],ri=[up[1]*n[2]-up[2]*n[1],up[2]*n[0]-up[0]*n[2],up[0]*n[1]-up[1]*n[0]],X=q&&q.all?R:v=>v,a=X(ri),b=X(up),
        o=(x,y)=>this.pr(fc.map((v,k)=>v+a[k]*x+b[k]*y+nn[k]*.013)),h=.25,w=h*LG.naturalWidth/LG.naturalHeight,p=o(-w,h),r=o(w,h),d=o(-w,-h),W=LG.naturalWidth,H=LG.naturalHeight;
        g.save();g.transform((r[0]-p[0])/W,(r[1]-p[1])/W,(d[0]-p[0])/H,(d[1]-p[1])/H,p[0],p[1]);g.drawImage(LG,0,0);g.restore()}`);
doi("path(P,k){const g=this.g;g.beginPath();for(let a=0;a<4;a++){","path(P,kk){const g=this.g;g.beginPath();for(let a=0;a<4;a++){const k=kk.length?kk[a]:kk;");

// ---- camera: khối không viền đen cần cách dò khác, và không đọc màu trúng chữ ở ô giữa
{const a=s.indexOf('/* tìm 9 ô vuông xếp lưới 3x3'),b=s.indexOf('/* ghép ô với màu sao cho');if(a<0||b<a){console.error('không thấy findFace');process.exit(1)}
s=s.slice(0,a)+fs.readFileSync(__dirname+'/tim-mat.js','utf8')+s.slice(b)}
doi("const rgb=P.map(([x,y])=>samp(im,x,y,s*.24));","const rgb=P.map(([x,y],i)=>i===4?ring(im,(u,v)=>[x+u*s,y+v*s]):samp(im,x,y,s*.24));");
doi("Kéo ở nền vàng để quay","Kéo ở nền xanh để quay");

doi("const f=findFace(g.im);me.g=g;","const f=findFace(g.im,me.last&&me.last.Q);me.g=g;");
/* nhựa GAN dưới đèn nhà nhạt hơn màu vẽ: mỗi màu có thêm một mẫu đo từ ảnh khối thật */
doi("function nameFaces(cs){const ref=HEX.map(h=>lab(...[1,3,5].map(k=>parseInt(h.slice(k,k+2),16))));","const HEXT=['#d8dc20','#c8302c','#2468b4','#dcdcdc','#f07028','#28b04c'];\nfunction nameFaces(cs){const L=h=>lab(...[1,3,5].map(k=>parseInt(h.slice(k,k+2),16))),ref=HEX.map((h,i)=>[L(h),L(HEXT[SCH[i]])]);");
doi("sum+dE(cs[i],ref[f])**2)","sum+Math.min(dE(cs[i],ref[f][0]),dE(cs[i],ref[f][1]))**2)");

// ---- quét nhầm khối cũ: trang này chỉ dành cho GAN nên giữ nguyên màu, báo bé rồi cho chụp lại
doi("setTimeout(()=>{if(Q!==me)return;if(me.nk){me.nk.kq=j.sch?'màu ô giữa kiểu khối khác':j.diff?'ghép gần xong, còn nhờ tô tay':j.ok?'ghép đúng':'có ô đọc chưa chắc';me.nk.o=j.cols.join('');nkLuu(me.nk)}qOff();if(G)gOff();if(H)hOff();const v=f=>VN[(j.sch||SCH)[f]];",`setTimeout(()=>{if(Q!==me)return;
    if(me.nk){me.nk.kq=j.sch?'màu ô giữa kiểu khối khác':j.diff?'ghép gần xong, còn nhờ tô tay':j.ok?'ghép đúng':'có ô đọc chưa chắc';me.nk.o=j.cols.join('');nkLuu(me.nk)}
    /* dừng hẳn để bé đọc được lý do, không tự chụp lại từ 1/6 */
    if(j.sch&&SCH.join()===SCH_VID){const v=f=>VN[j.sch[f]];me.sai=true;$('qs2').textContent='Chụp lại từ đầu';return qSay(\`Khối này không xếp màu như khối GAN: \${v(0)} đối diện \${v(3)}, \${v(2)} đối diện \${v(5)}. Trang này chỉ dạy khối GAN. Nếu đúng là khối GAN thì bấm “Chụp lại từ đầu” ở chỗ sáng đều.\`,true)}
    qOff();if(G)gOff();if(H)hOff();const v=f=>VN[(j.sch||SCH)[f]];`);

// ---- phần giới thiệu khối
doi('<div class="w band"><h3>Ba điều cần biết trước</h3>',`<style>
.gn{display:grid;gap:20px 34px;margin-top:16px;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr))}.gn img,.gn canvas{display:block;width:100%;height:250px;object-fit:contain;background:#fff;border-radius:12px;margin-bottom:10px}.gn canvas{background:var(--y);cursor:default}
.chuan .mid{display:none}
.gt{margin:20px 0 0;padding-left:22px;display:grid;gap:8px;max-width:66ch}
</style>
<div class="w band" id="gan"><h3>Làm quen khối GAN 355 S</h3><p style="max-width:66ch;margin-top:4px">Tên đầy đủ là GAN Swift Block 355S. Cạnh 55 mm, nặng 85 g, bên trong có 48 viên nam châm.</p>
<div class="gn"><div><img src="anh/khoi.jpg" alt="Khối GAN 355 S đã xong: trắng ở trước, xanh dương ở trên, đỏ bên phải" width="900" height="900" loading="lazy"><b>Tìm chữ Swift Block</b><p>Chữ này nằm trên ô giữa trắng. Nhờ nó, bé tìm ra mặt trắng rất nhanh.</p></div>
<div><canvas id="gcam" role="img" aria-label="Cách cầm: vàng ở trên, xanh dương nhìn về phía bé, đỏ bên phải"></canvas><b>Cầm như hình khi học</b><p>Ô giữa vàng ở trên, xanh dương nhìn về phía bé, đỏ bên phải. Mặt có chữ Swift Block úp xuống dưới.</p></div>
<div><canvas id="gdoi" role="img" aria-label="Nhìn từ phía sau và bên dưới: trắng, cam, xanh lá"></canvas><b>Ba cặp màu đối nhau</b><p>Vàng đối trắng, xanh dương đối xanh lá, đỏ đối cam. Hai màu đối nhau không bao giờ nằm chung một mảnh.</p></div>
<div><img src="anh/xoay.jpg" alt="Khối GAN 355 S đang xoay, lộ các viên nam châm" width="900" height="900" loading="lazy"><b>Nam châm giúp xoay đúng chỗ</b><p>Gần tới nơi, lớp đang xoay tự hút vào cho thẳng. Bé đẩy nhẹ bằng ngón tay là đủ, không cần vặn mạnh.</p></div></div>
<ul class="gt"><li><b>Thẳng lớp rồi mới xoay tiếp.</b> Thấy bị kẹt thì dừng lại, nắn cho thẳng, đừng bẻ.</li><li><b>Tô đúng hết mà trang vẫn báo sai?</b> Có thể một góc đã bị vặn lệch trong lúc xoay. Nhờ ba mẹ xem giúp.</li><li><b>Khối lỏng quá hay chặt quá:</b> khối có 5 nấc chỉnh độ căng, nằm dưới nắp ô giữa. Việc này để ba mẹ làm.</li></ul>
<div class="row" style="margin-top:16px"><button class="go" data-to="buoc-0">Học bước đầu tiên</button><button data-to="choi">Chơi thử khối GAN</button></div></div>
<div class="w band"><h3>Ba điều cần biết trước</h3>`);
doi("nvSrc(SCH.join()===SCH_VID);\n","nvSrc(SCH.join()===SCH_VID);document.documentElement.classList.toggle('chuan',SCH.join()===SCH_VID);new View($('gcam'),{still:1});new View($('gdoi'),{still:1,yaw:215,pitch:-28});\n");
s=s.replace('<!DOCTYPE html>','<!DOCTYPE html>\n<!-- File này do tools/gan/dung-trang.js sinh ra từ tools/gan/nguon.html, đừng sửa tay -->');
fs.mkdirSync(goc+'gan',{recursive:true});fs.writeFileSync(goc+'gan/index.html',s);console.log('đã ghi gan/index.html',s.length);
