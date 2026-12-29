// 41 F2L, 57 OLL, 21 PLL. Mỗi dòng: tên | nhóm | công thức (dấu * đầu dòng: nên học trước). Kiểm bằng: node tools/in/kiem-cong-thuc.js
const doc=s=>s.trim().split('\n').map(l=>{const[n,g,a]=l.split('|').map(x=>x.trim());return{n:n.replace('*',''),sao:n[0]==='*',g,a:a.split(/\s+/)}});
const F2L=doc(`
*1|trắng bên phải|R U R'
*2|trắng bên phải|U' F' U F
3|trắng bên phải|R U' R' U2 F' U' F
4|trắng bên phải|U' R U' R' U R U R'
5|trắng bên phải|U' R U R' U R U R'
6|trắng bên phải|U F' U2 F U' R U R'
7|trắng bên phải|U F' U2 F U2 F' U F
8|trắng bên phải|U F' U' F U2 F' U F
*9|trắng phía trước|F' U' F
*10|trắng phía trước|U R U' R'
11|trắng phía trước|F' U F U2 R U R'
12|trắng phía trước|U' R U2 R' U2 R U' R'
13|trắng phía trước|U' R U R' U2 R U' R'
14|trắng phía trước|U' R U2 R' U F' U' F
15|trắng phía trước|U' R U' R' U F' U' F
16|trắng phía trước|U F' U F U' F' U' F
17|trắng hướng lên|R U' R' U2 R U R'
18|trắng hướng lên|R U2 R' U' R U R'
19|trắng hướng lên|U2 R U R' F' U' F
20|trắng hướng lên|U' F' U2 F2 R' F' R
21|trắng hướng lên|F' U2 F U F' U' F
22|trắng hướng lên|U R U2 R2 F R F'
23|trắng hướng lên|R U R' F' U F R U R'
24|trắng hướng lên|F' U' F R U' R' F' U' F
25|cạnh ở trong|U' R U2 R' U R U R'
26|cạnh ở trong|U2 F' U F U R U R'
27|cạnh ở trong|U' R U' R' U2 R U' R'
28|cạnh ở trong|U2 R U R' U' F' U F
29|cạnh ở trong|R U' R' F' U2 F
30|cạnh ở trong|U' F R' F' R U' R U R'
31|góc ở trong|R U2 R' F' U2 F
32|góc ở trong|F' U F R U R'
33|góc ở trong|R U' R' F' U' F
34|góc ở trong|F' U2 F R U2 R'
35|góc ở trong|F' U' F U R U R'
36|góc ở trong|R U' R' U' F' U F
37|cả hai ở trong|R U' R' U2 R U R' F' U' F
38|cả hai ở trong|R U' R' U R U2 R2 F R F'
39|cả hai ở trong|F' U F U' F' U2 F2 R' F' R
40|cả hai ở trong|F' U F R U' R' U2 R U R'
41|cả hai ở trong|F' U F U' R U2 R' U2 R U' R'`);
const OLL=doc(`
*27|chữ thập|R U R' U R U2 R'
*26|chữ thập|R U2 R' U' R U' R'
*21|chữ thập|R U2 R' U' R U R' U' R U' R'
*22|chữ thập|R U2 R2 U' R2 U' R2 U2 R
*23|chữ thập|R2 D' R U2 R' D R U2 R
*24|chữ thập|Rw U R' U' Rw' F R F'
*25|chữ thập|F' Rw U R' U' Rw' F R
28|xong góc|Rw U R' U' Rw' R U R U' R'
57|xong góc|R U R' U' M' U R U' Rw'
*45|chữ T|F R U R' U' F'
33|chữ T|R U R' U' R' F R F'
*44|chữ P|F U R U' R' F'
43|chữ P|R' U' F' U F R
31|chữ P|R' U' F U R U' R' F' R
32|chữ P|L U F' U' L' U L F L'
46|chữ C|R' U' R' F R F' U R
34|chữ C|R U R2 U' R' F R U R U' F'
36|chữ W|L' U' L U' L' U L U L F' L' F
38|chữ W|R U R' U R U' R' U' R' F R F'
5|ô vuông|Rw' U2 R U R' U Rw
6|ô vuông|Rw U2 R' U' R U' Rw'
39|chớp lớn|L F' L' U' L U F U' L'
40|chớp lớn|R' F R U R' U' F' U R
9|con cá|R U R' U' R' F R2 U R' U' F'
10|con cá|R U R' U R' F R F' R U2 R'
35|con cá|R U2 R2 F R F' R U2 R'
37|con cá|F R' F' R U R U' R'
7|tia chớp|Rw U R' U R U2 Rw'
8|tia chớp|Rw' U' R U' R' U2 Rw
11|tia chớp|Rw U R' U R' F R F' R U2 Rw'
12|tia chớp|F R U R' U' F' U F R U R' U' F'
13|nước mã|F U R U' R2 F' R U R U' R'
14|nước mã|R' F R U R' F' R F U' F'
15|nước mã|Rw' U' Rw R' U' R U Rw' U Rw
16|nước mã|Rw U Rw' R U R' U' Rw U' Rw'
29|thế lệch|R U R' U' R U' R' F' U' F R U R'
30|thế lệch|F R' F R2 U' R' U' R U R' F2
41|thế lệch|R U R' U R U2 R' F R U R' U' F'
42|thế lệch|R' U' R U' R' U2 R F R U R' U' F'
47|chữ L|R' U' R' F R F' R' F R F' U R
48|chữ L|F R U R' U' R U R' U' F'
49|chữ L|Rw U' Rw2 U Rw2 U Rw2 U' Rw
50|chữ L|Rw' U Rw2 U' Rw2 U' Rw2 U Rw'
53|chữ L|Rw' U' R U' R' U R U' R' U2 Rw
54|chữ L|Rw U R' U R U' R' U R U2 Rw'
51|thanh dài|F U R U' R' U R U' R' F'
52|thanh dài|R U R' U R U' B U' B' R'
55|thanh dài|R' F R U R U' R2 F' R2 U' R' U R U R'
56|thanh dài|Rw U Rw' U R U' R' U R U' R' Rw U' Rw'
1|chấm giữa|R U2 R2 F R F' U2 R' F R F'
2|chấm giữa|F R U R' U' F' Fw R U R' U' Fw'
3|chấm giữa|Fw R U R' U' Fw' U' F R U R' U' F'
4|chấm giữa|Fw R U R' U' Fw' U F R U R' U' F'
17|chấm giữa|F R' F' R2 Rw' U R U' R' U' M'
18|chấm giữa|Rw U R' U R U2 Rw2 U' R U' R' U2 Rw
19|chấm giữa|Rw' R U R U R' U' M' R' F R F'
20|chấm giữa|Rw U R' U' M2 U R U' R' U' M'`);
const PLL=doc(`
*Ua|chỉ đổi cạnh|R U' R U R U R U' R' U' R2
*Ub|chỉ đổi cạnh|R2 U R U R' U' R' U' R' U R'
*H|chỉ đổi cạnh|M2 U M2 U2 M2 U M2
*Z|chỉ đổi cạnh|M' U M2 U M2 U M' U2 M2 U'
Aa|chỉ đổi góc|x R' U R' D2 R U' R' D2 R2 x'
Ab|chỉ đổi góc|x R2 D2 R U R' D2 R U' R x'
E|chỉ đổi góc|x' R U' R' D R U R' D' R U R' D R U' R' D' x
*T|2 góc kề, 2 cạnh|R U R' U' R' F R2 U' R' U' R U R' F'
Ja|2 góc kề, 2 cạnh|R' U L' U2 R U' R' U2 R L U'
Jb|2 góc kề, 2 cạnh|R U R' F' R U R' U' R' F R2 U' R' U'
F|2 góc kề, 2 cạnh|R' U' F' R U R' U' R' F R2 U' R' U' R U R' U R
Ra|2 góc kề, 2 cạnh|R U' R' U' R U R D R' U' R D' R' U2 R' U'
Rb|2 góc kề, 2 cạnh|R2 F R U R U' R' F' R U2 R' U2 R U
*Y|2 góc chéo, 2 cạnh|F R U' R' U' R U R' F' R U R' U' R' F R F'
V|2 góc chéo, 2 cạnh|R' U R' U' y R' F' R2 U' R' U R' F R F
Na|2 góc chéo, 2 cạnh|R U R' U R U R' F' R U R' U' R' F R2 U' R' U2 R U' R'
Nb|2 góc chéo, 2 cạnh|R' U R U' R' F' U' F R U R' F R' F' R U' R
Ga|3 góc, 3 cạnh|R2 U R' U R' U' R U' R2 D U' R' U R D' U
Gb|3 góc, 3 cạnh|R' U' R U D' R2 U R' U R U' R U' R2 D U'
Gc|3 góc, 3 cạnh|R2 U' R U' R U R' U R2 D' U R U' R' D U'
Gd|3 góc, 3 cạnh|R U R' U' D R2 U' R U' R' U R' U R2 D' U`);
module.exports={F2L,OLL,PLL};
