import re
d=__import__('os').environ['TAM']+'/rt/'
def sw(f,ps):
    s=open(d+f).read()
    for a,b in ps:
        assert s.count(a)>=1,(f,a); s=s.replace(a,b)
    open(d+f.replace('.js','-gan.js'),'w').write(s)
sw('mv.js',[("const run=async(","let hang=Promise.resolve();const run=(...a)=>hang=hang.then(()=>chay(...a));const chay=async("),
 ("run('iphone be',BE","run('iphone gan',STD"),("run('desktop be',BE","run('desktop gan',STD"),
 ("`video/be/buoc-${i}.mp4`","`video/buoc-${i}.mp4`"),
 ("run('khối chuẩn',STD,null,(r,i)=>r.src===`video/buoc-","run('doi mau cu',BE,null,(r,i)=>r.src===`../video/buoc-"),
 ("&&r.w>r.h&&!r.note&&!r.an)","&&r.w>r.h&&!r.an)"),
 ("run('thiếu be',BE,/video\\/be\\//,(r,i)=>r.src===`video/buoc-${i}.mp4`&&!r.an&&r.note","run('thieu gan',STD,/gan\\/video\\//,(r,i)=>r.src===`../video/buoc-${i}.mp4`&&!r.an"),
 ("run('thiếu hết',BE","run('thieu het',STD")])
s=open(d+'nv.js').read()
s=s.replace("[['be-ip',[0,1,2,5,3,4]","[['gan-ip',[0,1,2,3,4,5]").replace("['be-dk',[0,1,2,5,3,4]","['gan-dk',[0,1,2,3,4,5]").replace("['chuan',[0,1,2,3,4,5]","['cu',[0,1,2,5,3,4]").replace("['be-thieu',[0,1,2,5,3,4]","['gan-thieu',[0,1,2,3,4,5]").replace("**/video/be/tron","**/gan/video/tron")
open(d+'nv-gan.js','w').write(s)
sw('po2.js',[("/be\\/buoc/","/gan\\/video\\/buoc/"),("'video/be/buoc-5.jpg'","'video/buoc-5.jpg'")])
