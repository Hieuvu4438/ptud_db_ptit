# PTIT MAD Prep — Ôn thi Trắc nghiệm & Lý thuyết Phát triển Ứng dụng Di động

**Live Demo:** https://hieuvu4438.github.io/ptud_db_ptit/

Nền tảng ôn thi chuyên sâu dành cho sinh viên PTIT môn **Phát triển Ứng dụng Di động (Mobile Application Development — MAD)** với **600 câu hỏi trắc nghiệm chuẩn hóa chống lộ đáp án theo độ dài**, **hệ thống gợi ý tư duy (Hint)** và **12 chuyên đề Ôn Lý thuyết trực quan kèm sơ đồ kiến trúc**.

## Điểm nổi bật & Chuẩn hóa Ngân hàng Câu hỏi (600 câu · 12 chủ đề)

Toàn bộ 600 câu hỏi (cả Bộ 1 và Bộ 2) đã được rà soát theo chuẩn thiết kế trắc nghiệm Haladyna/Downing:
- **Chống lộ đáp án theo độ dài (Anti-Length-Bias)**: Tỷ lệ đáp án đúng là phương án dài nhất ở mức cân bằng tự nhiên (~25% trên từng chủ đề và toàn ngân hàng, tỷ số độ dài trung bình ~1.00x); mọi phương án nhiễu (distractors) đều mang tính thực tế và phản ánh nhầm lẫn kỹ thuật thật.
- **Gợi ý tư duy (Hint — phím `H`)**: 100% câu hỏi có gợi ý định hướng tư duy (Socratic hint) giúp sinh viên tự suy luận trong chế độ luyện tập mà không làm lộ đáp án (tự động tắt trong chế độ Thi thử nghiêm ngặt).
- **Giải thích 3 tầng**: Giải thích chi tiết vì sao đáp án đúng và các nhiễu sai + Lý thuyết cốt lõi + Mẹo phòng thi & bẫy thường gặp.

### Hai Bộ Ngân hàng Câu hỏi
1. **Bộ 1 · Biên soạn Chuẩn đề cương PTIT (`360 câu` — 30 câu/chủ đề)**
   - Phân bổ mỗi chủ đề: **10 Dễ · 13 Trung bình · 7 Khó**.
   - Bám sát 100% từ khóa đề cương và tình huống code thực chiến Kotlin, Jetpack Compose, Retrofit/HTTP, Room/SQLite, Coroutines/WorkManager, Security, Testing & Release.
2. **Bộ 2 · Nguồn Chính thống & Đề mẫu Quốc tế (`240 câu` — 20 câu/chủ đề)**
   - Phân bổ mỗi chủ đề: **7 Dễ · 8 Trung bình · 5 Khó**, đáp án cân bằng tuyệt đối (5A/5B/5C/5D mỗi chủ đề).
   - Tuyển chọn, Việt hóa và đính kèm **câu gốc tiếng Anh + đường dẫn kiểm chứng trực tiếp** từ Google Android Developers (CC BY 4.0), freeCodeCamp Developer Quiz (BSD-3-Clause), OWASP MASVS, MDN Web Docs, The Scrum Guide, Pro Git & Firebase Docs.

### Chuyên mục Ôn Lý thuyết Trực quan (12 Chủ đề)
- **Tài liệu chuẩn hóa từ nguồn chính thống**: Android Developers, OWASP MASVS, MDN Web Docs, Apple HIG, Martin Fowler, Scrum Guide, Pro Git, Firebase Docs.
- **Sơ đồ kiến trúc & khái niệm SVG thích ứng Dark/Light Mode** cho đủ 12 chủ đề, kèm bảng so sánh, code mẫu, hộp cảnh báo bẫy phòng thi và checklist ôn nhanh.
- **Luồng Học trước – Kiểm tra sau**: Trước khi bắt đầu bài kiểm tra từng chủ đề, sinh viên được chọn **"Ôn lý thuyết trước"** (xem nhanh 1 lượt rồi bấm bắt đầu bài kiểm tra ngay) hoặc **"Bắt đầu làm bài ngay"**, kèm đánh dấu tiến độ đã ôn từng chủ đề.

| STT | Mã chủ đề | Nội dung chủ đề | Bộ 1 (PTIT) | Bộ 2 (Nguồn chính thống) | Tổng |
| --- | --- | --- | ---: | ---: | ---: |
| 01 | `MAD-MVP` | Từ Ý tưởng đến Lập kế hoạch MVP | 30 | 20 | 50 |
| 02 | `MAD-ARCH` | Lựa chọn Nền tảng và Kiến trúc Ứng dụng | 30 | 20 | 50 |
| 03 | `MAD-TEAM` | Quy trình Nhóm, Git Workflow và CI/CD | 30 | 20 | 50 |
| 04 | `MAD-UXUI` | UX/UI và Thiết kế Thích ứng | 30 | 20 | 50 |
| 05 | `MAD-FLOW` | Vòng đời ứng dụng, Quản lý Trạng thái và Điều hướng | 30 | 20 | 50 |
| 06 | `MAD-API` | Giao tiếp Mạng, REST API và Xử lý Lỗi | 30 | 20 | 50 |
| 07 | `MAD-DATA` | Lưu trữ Cục bộ và Chiến lược Caching | 30 | 20 | 50 |
| 08 | `MAD-ASYNC` | Xử lý Bất đồng bộ và Tác vụ ngầm (Background Jobs) | 30 | 20 | 50 |
| 09 | `MAD-DEVICE` | Năng lực Thiết bị, Cảm biến và Quyền | 30 | 20 | 50 |
| 10 | `MAD-SEC` | Bảo mật Di động và Quyền riêng tư | 30 | 20 | 50 |
| 11 | `MAD-TEST` | Kiểm thử Ứng dụng Di động | 30 | 20 | 50 |
| 12 | `MAD-RELEASE` | Đóng gói, Giám sát lỗi và Phát hành | 30 | 20 | 50 |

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
