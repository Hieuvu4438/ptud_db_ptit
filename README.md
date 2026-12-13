# PTIT MAD Prep — Ôn thi Trắc nghiệm & Lý thuyết Phát triển Ứng dụng Di động

**Live Demo:** https://hieuvu4438.github.io/ptud_db_ptit/

Nền tảng ôn thi chuyên sâu dành cho sinh viên PTIT môn **Phát triển Ứng dụng Di động (Mobile Application Development — MAD)** với **777 câu hỏi trắc nghiệm chuẩn hóa chống lộ đáp án theo độ dài**, **hệ thống gợi ý tư duy (Hint)** và **12 chuyên đề Ôn Lý thuyết trực quan kèm sơ đồ kiến trúc**.

## Điểm nổi bật & Chuẩn hóa Ngân hàng Câu hỏi (777 câu · 12 chủ đề)

Toàn bộ 777 câu hỏi (cả Bộ 1 và Bộ 2) đã được rà soát theo chuẩn thiết kế trắc nghiệm Haladyna/Downing:
- **Chống lộ đáp án theo độ dài (Anti-Length-Bias)**: Với câu chọn một, kiểm tra tỷ lệ đáp án đúng dài nhất và chênh lệch độ dài phương án theo từng chủ đề. Các lựa chọn nhiễu dựa trên những nhầm lẫn thường gặp.
- **Gợi ý tư duy (Hint — phím `H`)**: 100% câu hỏi có gợi ý định hướng tư duy (Socratic hint) giúp sinh viên tự suy luận trong chế độ luyện tập mà không làm lộ đáp án (tự động tắt trong chế độ Thi thử nghiêm ngặt).
- **Giải thích 3 tầng**: Giải thích chi tiết vì sao đáp án đúng và các nhiễu sai + Lý thuyết cốt lõi + Mẹo phòng thi & bẫy thường gặp.

### Hai Bộ Ngân hàng Câu hỏi
1. **Bộ 1 · Biên soạn Chuẩn đề cương PTIT (`537 câu`)**
   - Gồm 360 câu gốc (30 câu/chủ đề) và 177 câu biên tập từ 204 ảnh đề, có giải thích, lý thuyết và nguồn kiểm chứng.
   - Bám sát 100% từ khóa đề cương và tình huống code thực chiến Kotlin, Jetpack Compose, Retrofit/HTTP, Room/SQLite, Coroutines/WorkManager, Security, Testing & Release.
2. **Bộ 2 · Nguồn Chính thống & Đề mẫu Quốc tế (`240 câu` — 20 câu/chủ đề)**
   - Phân bổ mỗi chủ đề: **7 Dễ · 8 Trung bình · 5 Khó**, đáp án cân bằng tuyệt đối (5A/5B/5C/5D mỗi chủ đề).
   - Tuyển chọn, Việt hóa và đính kèm **câu gốc tiếng Anh + đường dẫn kiểm chứng trực tiếp** từ Google Android Developers (CC BY 4.0), freeCodeCamp Developer Quiz (BSD-3-Clause), OWASP MASVS, MDN Web Docs, The Scrum Guide, Pro Git & Firebase Docs.
3. **Bộ lọc Chọn lọc ra thi (`360 câu` — đúng `30 câu/chủ đề`)**
   - Cho phép sinh viên chuyển nhanh trên từng chủ đề sang đúng **30 câu có xác suất ra thi cao nhất** (ưu tiên ảnh đề PTIT, toàn bộ câu chọn nhiều đáp án, câu đọc code và câu chuẩn phủ đủ 100% từ khóa của từng chủ đề), đồng bộ xuyên suốt Dashboard, Thi thử, Tra cứu và Tiến độ.

**Câu chọn nhiều đáp án** dùng các ô chọn độc lập. Một câu được tính đúng khi chọn đủ các phương án đúng và không chọn thừa.

### Chuyên mục Bộ Đề thi Tuyển chọn (`8 Bộ đề` · Trích từ Ngân hàng 777 câu)
- **Nhóm 1 · 4 Đề Chuẩn Cuối kỳ PTIT (200 câu độc lập, 0 trùng lặp)**:
  - **Đề 01 (`50 câu · 40p`)**: Trọng tâm sát đề thực tế (24 ảnh đề PTIT + 14 đề cương + 12 nguồn chuẩn, 12/12 chủ đề).
  - **Đề 02 (`50 câu · 40p`)**: Nền tảng & Ứng dụng thực tế (0 câu trùng Đề 01, 12/12 chủ đề).
  - **Đề 03 (`50 câu · 40p`)**: Tình huống kỹ thuật & Đọc code (23 câu có đoạn mã nguồn, 0 câu trùng Đề 01–02).
  - **Đề 04 (`50 câu · 40p`)**: Chuẩn Quốc tế Google/OWASP & Tổng hợp PTIT (24 câu nguồn chính thống, 0 câu trùng Đề 01–03).
- **Nhóm 2 · 4 Đề Chuyên đề Thực chiến & Chống mất điểm**:
  - **Đề 05 (`60 câu · 45p`)**: Sát Ảnh Đề Thực tế PTIT (100% từ kho `MAD-PHOTO`, đúng 5 câu/chủ đề).
  - **Đề 06 (`42 câu · 35p`)**: Toàn bộ 42 câu Chọn nhiều đáp án trên đủ 12/12 chủ đề.
  - **Đề 07 (`40 câu · 35p`)**: 100% câu Đọc Code & Debug thực chiến trải đều 12/12 chủ đề.
  - **Đề 08 (`50 câu · 40p`)**: Bứt tốc Chống bẫy phân hóa 8–10 điểm (30 Khó + 20 Trung bình, 135 từ khóa).
- Mỗi đề hỗ trợ **Thi bấm giờ** (tính điểm hệ 10, lưu điểm cao nhất & lịch sử từng đề) và **Luyện giải thích ngay** (kèm gợi ý phím `H`).

### Chuyên mục Ôn Lý thuyết Trực quan (12 Chủ đề)
- **Tài liệu chuẩn hóa từ nguồn chính thống**: Android Developers, OWASP MASVS, MDN Web Docs, Apple HIG, Martin Fowler, Scrum Guide, Pro Git, Firebase Docs.
- **Sơ đồ kiến trúc & khái niệm SVG thích ứng Dark/Light Mode** cho đủ 12 chủ đề, kèm bảng so sánh, code mẫu, hộp cảnh báo bẫy phòng thi và checklist ôn nhanh.
- **Luồng Học trước – Kiểm tra sau**: Trước khi bắt đầu bài kiểm tra từng chủ đề, sinh viên được chọn **"Ôn lý thuyết trước"** (xem nhanh 1 lượt rồi bấm bắt đầu bài kiểm tra ngay) hoặc **"Bắt đầu làm bài ngay"**, kèm đánh dấu tiến độ đã ôn từng chủ đề.

| STT | Mã chủ đề | Nội dung chủ đề | Bộ 1 (PTIT) | Bộ 2 (Nguồn chính thống) | Tổng |
| --- | --- | --- | ---: | ---: | ---: |
| 01 | `MAD-MVP` | Từ Ý tưởng đến Lập kế hoạch MVP | 35 | 20 | 55 |
| 02 | `MAD-ARCH` | Lựa chọn Nền tảng và Kiến trúc Ứng dụng | 38 | 20 | 58 |
| 03 | `MAD-TEAM` | Quy trình Nhóm, Git Workflow và CI/CD | 46 | 20 | 66 |
| 04 | `MAD-UXUI` | UX/UI và Thiết kế Thích ứng | 61 | 20 | 81 |
| 05 | `MAD-FLOW` | Vòng đời ứng dụng, Quản lý Trạng thái và Điều hướng | 48 | 20 | 68 |
| 06 | `MAD-API` | Giao tiếp Mạng, REST API và Xử lý Lỗi | 43 | 20 | 63 |
| 07 | `MAD-DATA` | Lưu trữ Cục bộ và Chiến lược Caching | 47 | 20 | 67 |
| 08 | `MAD-ASYNC` | Xử lý Bất đồng bộ và Tác vụ ngầm (Background Jobs) | 45 | 20 | 65 |
| 09 | `MAD-DEVICE` | Năng lực Thiết bị, Cảm biến và Quyền | 50 | 20 | 70 |
| 10 | `MAD-SEC` | Bảo mật Di động và Quyền riêng tư | 44 | 20 | 64 |
| 11 | `MAD-TEST` | Kiểm thử Ứng dụng Di động | 42 | 20 | 62 |
| 12 | `MAD-RELEASE` | Đóng gói, Giám sát lỗi và Phát hành | 38 | 20 | 58 |

## Phím tắt Bàn phím (Keyboard-first)

- `1`–`4` (hoặc `A`–`D`): Chọn đáp án · `Enter`: Kiểm tra / Câu tiếp theo
- `H`: Hiện / ẩn Gợi ý làm bài (trong chế độ luyện tập)
- `←` / `→` (hoặc `P` / `N`): Câu trước / Câu sau
- `F`: Gắn cờ · `S`: Lưu câu hỏi · `E`: Mở/thu gọn lý thuyết · `G`: Bản đồ câu hỏi · `?`: Phím tắt · `Esc`: Đóng hộp thoại

## Khởi chạy & Kiểm thử

```bash
npm install
npm run dev
npm run typecheck
npm run validate:bank
npm test
npm run build
```
