# Bộ bài thử
- Phục vụ trang: `node tools/thu/phuc-vu.js <repo> 8799` (có Range để tua video; `python -m http.server` không tua được).
- Biến môi trường: `PW` = đường dẫn gói playwright-core, `REPO` = thư mục repo, `TAM` = thư mục ghi ảnh/tạm.
- Mỗi lúc chỉ chạy một bài: chạy chồng làm máy nghẽn và sinh lỗi giả.
- `vua.js <url/> [ảnh] [0|1]`: suốt bài giảng, hàng nút Dừng luôn trong màn hình và không che câu đang đọc, 6 cỡ iPhone. `thoat.js <url/>`: bấm Thoát hay Xem lại đúng lúc khối đang xoay, khối không được lệch nước.
- Phần mới: `tg.js <url/> <ảnh> [ip|se|pc] [bước,bước]` (bé tự giải), `tu.js <url/> <ảnh>` (tự xoay trong bài giảng), `hv.js <url/> <ảnh> [khoá,..]` (video chạy thẳng, hết video mời quét), `vd.js <url/> <ảnh>` (nút Ví dụ trên khối lạ), `bg2.js <url/> <ảnh> [ip,se,pc]` (bài giảng khối xáo), `bg.js <url/> <ảnh>` (10 ảnh khối thật, để ở `img/11..20.jpeg`, không có trong repo).
- Từ 30/12/2026 `/` chỉ chuyển sang `/gan/`. Bài ngoài thư mục `gan/` viết cho khối cũ, `gan/luurieng.js` so hai trang nên không còn dùng. Bài mới: `gan/macdinh.js` (chuyển trang, khoá mã, tab Giải dễ), `gan/motvideo.js` (mỗi lúc một video). Thư mục `video/` của khối cũ đã xoá, nên các kiểu thử lùi về `../video/` trong `gan/mv-gan.js`, `gan/nv-gan.js` không còn dùng.
- Thư mục `gan/` là bộ cho trang GAN (màu chuẩn). Ở bài màu GAN phải dùng bộ này.
- Tiếng video: `dung-video.js` thu lại câu nào thiếu `c<số>.wav` trong thư mục tạm, nên mất các wav đã chọn thì dựng lại sẽ ra giọng chưa lọc; khi đó chạy `tools/giong/nghe-video.py` rồi dựng lần nữa.
