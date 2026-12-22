# TOEIC A Mock Test

Trang làm bài kiểm tra trực tuyến cho lớp **TOEIC A** (TOA117110).

👉 **Trang làm bài:** https://mangomint1805.github.io/toeica-mocktest/

---

## Dành cho học viên

Mở đường link ở trên, chọn bài thầy đã giao rồi bấm **Làm bài**.

**Trước khi làm bài:**

- Có thể làm trên máy tính hoặc điện thoại. Bài có phần nghe thì chuẩn bị tai nghe.
- Nhập đúng **họ tên** và **lớp** để thầy nhận được kết quả.
- Tắt thông báo, không chuyển ứng dụng, không chuyển tab và không để màn hình tự tắt. Những thao tác này sẽ bị tính là vi phạm, vi phạm 5 lần bài sẽ tự động nộp.
- Phần nghe chỉ phát **một lần**, không tua và không tạm dừng.
- Nộp bài xong, điểm sẽ hiện ngay trên màn hình. Có thể làm lại nhiều lần, mỗi lần nộp đều được gửi cho thầy.

## Các bài kiểm tra

| Buổi | Bài | Nội dung | Trạng thái |
|---|---|---|---|
| 3 | Mock Test 1 · Part 1 | Photographs · 10 câu · 10 phút · có phần nghe | ✅ Đã mở |
| 6 | Mock Test 2 · Part 2 | Question–Response · 25 câu · 15 phút · có phần nghe | ✅ Đã mở |
| 10 | Mock Test 3 · Part 5, 6 | Incomplete Sentences & Text Completion · 46 câu · 46 phút | ✅ Đã mở |
| 12 | **Progress Test 1** (giữa khóa) | Kiểm tra giữa khóa · Nghe và Đọc | ⏳ Chưa mở |
| 15 | Mock Test 4 · Part 3 | Conversations · 39 câu · 24 phút · có phần nghe | ✅ Đã mở |
| 19 | Mock Test 5 · Part 4 | Talks · 30 câu · 20 phút · có phần nghe | ✅ Đã mở |
| 22 | Mock Test 6 · Part 7 | Reading Comprehension · 54 câu · 55 phút | ✅ Đã mở |

---

## Ghi chú cho giáo viên

**Các file trong repo:**

- `index.html` là trang chủ, hiện danh sách bài theo lịch học.
- Bài có phần nghe dài lấy file âm thanh trong thư mục `audio/` (đừng xóa hay đổi tên). Mỗi bài kiểm tra là một file `.html` riêng, ví dụ `TOEIC A MOCK TEST 1 PART 1 - EXAM.html`.
- Đáp án **không** nằm trong các file này. Bài được chấm trên Google Apps Script, kết quả gửi về Google Sheet, mỗi bài một tab riêng.

**Mở thêm một bài mới:**

1. Thêm mã đề, tên tab và đáp án của bài mới vào Google Apps Script, chạy `setup`, rồi triển khai **phiên bản mới** (giữ nguyên đường link web app).
2. Upload file bài kiểm tra vào repo: **Add file → Upload files → Commit changes**.
3. Mở `index.html` → bấm ✏️, tìm dòng của bài đó và điền đúng tên file vào `file: ""`, rồi commit.
4. Đợi 1–2 phút, vào trang làm bài thử một lần, kiểm tra kết quả đã về Google Sheet thì xóa dòng thử đó đi.

**Khoá bài theo lịch học (`lich.js`):**

- Bài của buổi nào tự mở từ 0h ngày học buổi đó, tính riêng cho từng lớp. Bạn nào có link thẳng mà chưa tới buổi cũng không bắt đầu được.
- Thêm lớp mới hoặc đổi lịch: sửa bảng `LOP` trong `lich.js` (giống `SN_CLASSES` ở summary-new).
- Muốn mở sớm: thêm `hocToi: <số buổi>` vào dòng của lớp.
- Thầy xem hết mọi bài: thêm `?gv` vào cuối link trang chủ (`?gv=0` để tắt).
- Thêm bài mới: khai báo mã đề và số buổi trong bảng `BUOI`, rồi thêm 2 dòng script gọi `lich.js` ở cuối file bài.
