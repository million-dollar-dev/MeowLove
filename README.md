# 🐾 MeowLove — Báo Cáo Kiểm Toán Độc Lập (Kỷ Niệm 2 Năm Yêu Nhau)

Trang web kỷ niệm 2 năm yêu nhau theo phong cách **Neo-Brutalism nhẹ + Polaroid**, viết dưới góc nhìn của **2 Hoàng Thượng mèo mới về tiếp quản nhà được 90 ngày**.

## 🚀 Cách xem nhanh ngay lập tức
- Cách 1: Mở trực tiếp file `index.html` bằng trình duyệt (Chrome / Edge / Safari).
- Cách 2: Mở bằng Live Server hoặc chạy lệnh:
  ```bash
  npx serve .
  ```

## 🎨 Cách thay ảnh thật & nội dung của hai bạn
Toàn bộ tên, ngày tháng, lời thoại cà khịa, mật khẩu và bức thư cuối trang được gom gọn vào 1 file duy nhất: **[config.js](config.js)**.

1. **Thay ảnh thật của hai bạn & 2 bé mèo:**
   - Chép ảnh vào thư mục `assets/images/`.
   - Mở `config.js` và đổi đường dẫn ảnh tương ứng trong:
     - `staffProfiles` (ảnh thẻ căn cước của 2 mèo và 2 bạn)
     - `timeline` (ảnh các cột mốc kỷ niệm)
     - `beforeAfter` (cặp ảnh so sánh Hồi mới quen vs Hiện tại)
     - `stickyCat.defaultAvatar` (ảnh đầu bé mèo nổi góc dưới màn hình)
2. **Đổi tên, ngày yêu, ngày đón mèo & thư tình:**
   - Chỉnh `loveStartDate`, `catAdoptionDate` (hoặc `fixedLoveDays`, `fixedCatDays`) trong `meta`.
   - Đổi `secretPassword` (mặc định: `0202`) và nội dung `letterParagraphs` trong `finale`.

## ✨ Các tính năng tương tác đã có sẵn
- **Bìa Hồ Sơ Kiểm Toán & KPI:** Đếm ngày yêu vs ngày làm con sen, thanh điểm KPI có hiệu ứng chạy.
- **Thẻ Căn Cước Tội Phạm (Mugshot):** Hồ sơ 4 thành viên kèm thước đo chiều cao, tội danh và chỉ số bựa.
- **Timeline Polaroid + Patch Notes v2.0 + Thanh trượt Before/After:** Kéo mượt trên cả điện thoại lẫn máy tính.
- **Máy Đo Độ Yêu Biến Hình:** Kéo đầu mèo từ `0%` đến `100%` (lên 100% có pháo hoa!).
- **Tarot Chỉ Thị Hoàng Thượng:** 3 lá bài lật 3D nhận đặc quyền kỷ niệm.
- **Vòng Quay "Tối Nay Ăn Gì?":** Quay kiểu gì cũng ra *"Món em thích"* hoặc *"Anh bao hết"*.
- **Studio Chế Meme "Đổ Lỗi Cho Mèo":** Chọn mặt mèo, gắn kính râm/vương miện/chấm hỏi, nhập chữ và tải PNG về máy.
- **Nút Từ Chối Chạy Trốn + Mini-game Bắt Mèo 10s + Thư Twist Lãng Mạn:** Kèm trợ lý mèo nổi đổi biểu cảm theo từng phần khi cuộn trang & kêu *Meow* khi bấm vào!
