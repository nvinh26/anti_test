# Vườn Toán Nhỏ

Ứng dụng web học toán tiểu học (**Lớp 1 – Lớp 5**) bằng tiếng Việt, thiết kế theo phong cách **Brilliant.org × Duolingo** thoáng sáng, tinh tế và bám sát chương trình GDPT 2018.

## Tính năng nổi bật

- **Trang chủ Editorial & Ô toán tương tác trực tiếp:** Thử nhanh ngay một câu toán hình minh họa theo từng lớp 1–5 trên trang chủ (kèm nút **Đọc đề tiếng Việt** và đổi câu tức thì).
- **Lộ trình 5 chặng uốn lượn (20 chủ đề + 5 đề tổng hợp):**
  - **Lớp 1 (Thảo Nguyên):** Đếm số & So sánh 0–20 · Cộng trừ phạm vi 10 · Cộng trừ không nhớ đến 100 · Hình học & Xem giờ đúng · **Đề tổng hợp Lớp 1**.
  - **Lớp 2 (Mặt Trời):** Cộng trừ có nhớ đến 100 · Bảng nhân 2–5 · Bảng chia 2–5 · Đồng hồ & Đo độ dài (`cm`, `dm`, `m`) · **Đề tổng hợp Lớp 2**.
  - **Lớp 3 (Đại Dương):** Bảng nhân chia 6–9 · Tính đến 1 000 & Nhân số 2 chữ số · Chu vi & Diện tích · Toán lời văn 2 bước · **Đề tổng hợp Lớp 3**.
  - **Lớp 4 (San Hô):** Số lớn & Biểu thức có ngoặc · Phân số & So sánh · Cộng, trừ phân số · Trung bình cộng & Đổi đơn vị · **Đề tổng hợp Lớp 4**.
  - **Lớp 5 (Ngọc Bích):** Số thập phân · Tỉ số phần trăm · Tam giác, Hình thang, Hình tròn · Toán chuyển động đều · **Đề tổng hợp Lớp 5**.
- **Hồ sơ học sinh & Đọc đề tiếng Việt:** Chọn 1 trong 6 nhân vật vector dễ thương + đặt tên hiển thị; nút `Đọc đề` dùng Web Speech API chuyển phân số (`3 phần 4`), phép tính và đơn vị sang giọng đọc tự nhiên.
- **Bảng nháp tay trực tiếp trong bài học:** Vẽ bằng chuột hoặc cảm ứng ngay trên thẻ câu hỏi (3 màu mực, tự xóa khi sang câu mới).
- **Sổ tay lỗi sai thông minh:** Tự động lưu các câu làm sai để bé ôn lại cho đến khi làm đúng và gỡ khỏi sổ tay.
- **Đề tổng hợp cuối chặng (10 câu / 10 phút):** Trộn đều cả 4 chủ đề trong khối lớp, có đồng hồ tính giờ và biểu đồ tỉ lệ đúng theo từng dạng bài.
- **Phòng Khám Phá Toán Học (3 phòng thí nghiệm):**
  1. **Bảng cửu chương 1–9** tương tác kèm lưới chấm tròn & luyện nhanh.
  2. **Xưởng phân số & %** kéo thanh tử số / mẫu số, đổi giữa hình bánh & thanh băng, quy đổi tức thì phân số tối giản – số thập phân – `%` trên lưới 100 ô.
  3. **Đồng hồ tương tác** chỉnh giờ/phút, đọc hai cách (*giờ hơn / giờ kém / giờ rưỡi*) và tính góc giữa hai kim.
- **Nhiệm vụ ngày, Biểu đồ 7 ngày & 12 Huy hiệu thành tích:** Theo dõi trực quan trên màn `Thành tích`, tự động cộng thưởng sao khi hoàn thành 3 nhiệm vụ ngày.
- **Tạo & In phiếu bài tập A4:** Chọn khối lớp, chủ đề, số câu (`10 / 15`), kèm đáp án cuối trang và tối ưu `@media print` để in hoặc lưu PDF sạch đẹp.
- **Đua Tốc Độ 60 giây**, âm thanh Web Audio bật/tắt được và lưu tiến độ tự động qua `localStorage`.

## Công nghệ sử dụng

- **React 19 + TypeScript + Vite 8**
- **Vanilla CSS** (design tokens hiện đại, `@fontsource/be-vietnam-pro` đóng gói sẵn, responsive từ mobile 375px đến desktop, `@media print`)
- **SVG & HTML5 Canvas** cho toàn bộ hình minh họa, avatar, bảng nháp và phòng thí nghiệm
- **Vitest & Oxlint** kiểm thử tự động bộ sinh đề, đề tổng hợp, phiếu bài tập và chuẩn hóa đọc đề tiếng Việt

## Chạy cục bộ

```bash
npm install
npm run dev
```

## Kiểm thử & Build

```bash
npm test      # Chạy Vitest (31 tests: 20 chủ đề, đề tổng hợp, phiếu A4, TTS...)
npm run lint  # Kiểm tra mã nguồn với Oxlint
npm run build # Kiểm tra TypeScript & build bản production (dist/)
```
