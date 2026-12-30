# Giọng đọc của trang

Mọi chỗ có tiếng đều phát file trong `giong/`, giọng VAIS-1000 (Piper, CC BY 4.0), cùng giọng với video. Trang không dùng giọng của máy.

- Mỗi câu một file `giong/<mã>.m4a`, mã tính từ chữ của câu (`GV.ma` trong `tools/gan/nguon.html`). Sửa một chữ trong lời đọc là câu đó cần file mới.
- Thiếu file thì trang chỉ hiện phụ đề, chờ theo độ dài câu rồi đi tiếp.

Sửa lời xong:

1. Lời mới không nằm trong bài giảng hay lời giải thì thêm vào `liet-ke.js`.
2. Mở trang tại máy: `python3 -m http.server 8797` ở gốc repo.
3. Dựng câu còn thiếu: `PW=<playwright-core> PIPER=<lệnh piper> VOICE=<vi_VN-vais1000-medium.onnx> node dung-giong.js http://127.0.0.1:8797/gan/index.html <thư mục tạm mới>`. Khoảng 1 phút, không dựng lại câu đã có.
4. Thử: `PW=<playwright-core> node thu-giong.js http://127.0.0.1:8797/gan/index.html`.
5. Nghe lại: giọng máy mỗi lần đọc mỗi khác, có lần nuốt âm đầu. `nghe-chon.py` (cách gọi ở đầu file) cho Whisper nghe từng câu nghi, đọc lại 5 lần rồi giữ lần rõ nhất. Máy nghe được chữ chứ không thay được tai người.

`cau.json` là bảng mã và câu, để tra xem file nào đọc gì. Lời khen dùng "Tốt quá!", không dùng "Giỏi quá!".
