# Dựng lại video từng bước

1. Cài giọng đọc: `python3 -m venv v && v/bin/pip install piper-tts`, tải `vi_VN-vais1000-medium.onnx` và `.onnx.json` từ kho giọng Piper (rhasspy/piper-voices). Giọng VAIS-1000, CC BY 4.0.
2. Mở trang tại máy: `python3 -m http.server 8797` ở thư mục gốc của repo.
3. Sửa lời trong `kich-ban-N.json`. Viết theo khối chuẩn (trắng đối vàng), trang tự đổi tên màu theo khối của bé.
4. Kiểm kịch bản: thêm `CHI_KIEM=1` trước lệnh dưới. Nước xoay lệch với bài học là báo lỗi.
5. Dựng: `PW=<playwright-core> PIPER=<v/bin/piper> VOICE=<file .onnx> node dung-video.js kich-ban-N.json http://127.0.0.1:8797/index.html <thư mục tạm> buoc-N.mp4` (cần ffmpeg). Mỗi video 2 đến 3 phút, ra kèm ảnh bìa `.jpg`.
6. Chép `.mp4` và `.jpg` vào `video/be/`. Thiếu file nào thì trang tự lùi về video cũ trong `video/`.

Đổi sang khối kiểu màu khác: phải dựng lại cả 8 video, vì màu nằm trong hình và trong giọng đọc.
