# Vườn Toán Nhỏ

Ứng dụng web học toán tiểu học (**Lớp 1 – Lớp 5**) bằng tiếng Việt, lấy cảm hứng từ phong cách **Montessori Paper-Craft** ấm áp, thân thiện với trẻ em và bám sát chương trình GDPT 2018.

## Tính năng nổi bật

- **Đầy đủ 5 khối lớp × 4 chủ đề = 20 dạng toán tương tác:**
  - **Lớp 1:** Đếm số & So sánh 0–20 · Cộng trừ phạm vi 10 (khung 10 ô) · Cộng trừ không nhớ đến 100 · Hình học & Xem giờ đúng.
  - **Lớp 2:** Cộng trừ có nhớ đến 100 · Bảng nhân 2–5 · Bảng chia 2–5 · Đồng hồ & Đo độ dài (`cm`, `dm`, `m`).
  - **Lớp 3:** Bảng nhân chia 6–9 · Tính đến 1 000 & Nhân số 2 chữ số · Chu vi & Diện tích · Toán lời văn 2 bước (sơ đồ đoạn thẳng).
  - **Lớp 4:** Số lớn & Biểu thức có ngoặc · Phân số & So sánh · Cộng, trừ phân số · Trung bình cộng & Đổi đơn vị.
  - **Lớp 5:** Số thập phân · Tỉ số phần trăm (lưới 100 ô) · Tam giác, Hình thang, Hình tròn · Toán chuyển động đều (`s - v - t`).
- **Hình minh họa SVG trực quan:** Khung 10 ô, thanh chục & khối đơn vị, đồng hồ kim, thước kẻ cm, lưới ô vuông diện tích, hình tròn/thanh phân số, sơ đồ đoạn thẳng, lưới 100 ô phần trăm và sơ đồ quãng đường.
- **Đề sinh tự động không giới hạn:** Kết hợp câu trắc nghiệm, so sánh `< = >` và nhập số bằng bàn phím cảm ứng/bàn phím cứng (hỗ trợ cả dấu phẩy `,` và dấu chấm `.` cho số thập phân).
- **Mẹo học nhanh & Gợi ý từng bước:** Nút *Xem mẹo* trước mỗi bài học và *Gợi ý* / giải thích chi tiết ngay sau khi trả lời.
- **Đua Tốc Độ 60 giây:** Rèn phản xạ nhẩm nhanh với đồng hồ đếm ngược, hệ số nhân combo `×2 / ×3` và kỷ lục theo từng lớp.
- **Bảng Cửu Chương Tương Tác (1–9):** Chạm từng ô để xem phép nhân/chia liên quan, mô hình lưới chấm tròn và luyện nhanh bảng nhân.
- **Tiến độ, Chuỗi ngày & 8 Huy hiệu:** Tự động lưu trên `localStorage`, kèm mục tổng quan dành cho phụ huynh và thao tác đặt lại an toàn.
- **Hiệu ứng âm thanh Web Audio nhẹ nhàng:** Có nút bật/tắt ngay trên thanh tiêu đề.

## Công nghệ sử dụng

- **React 19 + TypeScript + Vite 8**
- **Vanilla CSS** (design tokens HSL, bóng đổ khối gỗ xúc giác, responsive từ mobile 375px đến desktop)
- **SVG trực quan** tự vẽ cho toàn bộ đồ dùng học tập và biểu tượng
- **Vitest** kiểm thử tự động bộ sinh câu hỏi và chuẩn hóa đáp án tiếng Việt

## Chạy cục bộ

```bash
npm install
npm run dev
```

## Kiểm thử & Build

```bash
npm test      # Chạy Vitest (500+ câu hỏi trên cả 20 chủ đề)
npm run lint  # Kiểm tra mã nguồn với Oxlint
npm run build # Kiểm tra TypeScript & build bản production (dist/)
```
