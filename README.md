# PTIT MAD Prep — Ôn thi Trắc nghiệm Phát triển Ứng dụng Di động

**Live Demo:** https://hieuvu4438.github.io/ptud_db_ptit/

Nền tảng ôn thi trắc nghiệm chuyên sâu dành cho sinh viên PTIT môn **Phát triển Ứng dụng Di động (Mobile Application Development — MAD)**.

## Nội dung Ngân hàng Câu hỏi (360 câu hỏi · 12 chủ đề chuẩn đề cương)

Mỗi chủ đề gồm **30 câu hỏi** phân bổ chuẩn mực (**10 Dễ · 13 Trung bình · 7 Khó**), bao phủ **100% từ khóa đề cương** và đều đi kèm:
- **Giải thích chi tiết**: phân tích vì sao đáp án đúng và các phương án nhiễu sai (an toàn hoàn toàn khi xáo trộn A–D).
- **Lý thuyết cốt lõi**: tóm tắt kiến thức nền tảng giúp sinh viên hiểu bản chất sau khi làm câu hỏi.
- **Mẹo phòng thi & bẫy thường gặp**: nhận diện nhanh các tình huống dễ ra thi.
- **Đoạn mã minh họa thực tế** (Kotlin, Jetpack Compose, Retrofit/HTTP, SQLite/Room, Coroutines/WorkManager, Gradle, Git/CI).

| STT | Mã chủ đề | Nội dung chủ đề | Số câu |
| --- | --- | --- | --- |
| 01 | `MAD-MVP` | Từ Ý tưởng đến Lập kế hoạch MVP | 30 |
| 02 | `MAD-ARCH` | Lựa chọn Nền tảng và Kiến trúc Ứng dụng | 30 |
| 03 | `MAD-TEAM` | Quy trình Nhóm, Git Workflow và CI/CD | 30 |
| 04 | `MAD-UXUI` | UX/UI và Thiết kế Thích ứng | 30 |
| 05 | `MAD-FLOW` | Vòng đời ứng dụng, Quản lý Trạng thái và Điều hướng | 30 |
| 06 | `MAD-API` | Giao tiếp Mạng, REST API và Xử lý Lỗi | 30 |
| 07 | `MAD-DATA` | Lưu trữ Cục bộ và Chiến lược Caching | 30 |
| 08 | `MAD-ASYNC` | Xử lý Bất đồng bộ và Tác vụ ngầm (Background Jobs) | 30 |
| 09 | `MAD-DEVICE` | Năng lực Thiết bị, Cảm biến và Quyền | 30 |
| 10 | `MAD-SEC` | Bảo mật Di động và Quyền riêng tư | 30 |
| 11 | `MAD-TEST` | Kiểm thử Ứng dụng Di động | 30 |
| 12 | `MAD-RELEASE` | Đóng gói, Giám sát lỗi và Phát hành | 30 |

## Tính năng & Trải nghiệm Người dùng

- **Làm bài hoàn toàn bằng bàn phím (Keyboard-first)**:
  - `1`–`4` (hoặc `A`–`D`): Chọn đáp án
  - `Enter`: Kiểm tra đáp án / Chuyển sang câu tiếp theo
  - `←` / `→` (hoặc `P` / `N`): Câu trước / Câu sau
  - `F`: Gắn cờ câu hỏi cần xem lại trong phiên
  - `S`: Lưu / bỏ lưu câu hỏi vào danh sách Đã đánh dấu
  - `E`: Mở / thu gọn khung Giải thích & Lý thuyết
  - `G`: Mở / đóng Bản đồ câu hỏi
  - `?`: Mở hướng dẫn phím tắt · `Esc`: Đóng hộp thoại
- **Lưu Checkpoint tự động (`localStorage`)**: Đóng trình duyệt hoặc tải lại trang (`F5`) vẫn giữ nguyên vị trí câu, đáp án đã chọn, thứ tự xáo trộn và đồng hồ thi thử.
- **Đầy đủ chế độ ôn luyện**: Luyện tập theo chủ đề (lọc độ khó & trạng thái), Thi thử tổng hợp phân tầng đều 12 chủ đề có đồng hồ đếm ngược, Ngân hàng câu sai, Câu đã đánh dấu, và Tra cứu toàn văn (hỗ trợ gõ không dấu tiếng Việt).
- **Sao lưu & Khôi phục**: Xuất / nhập tiến độ ôn tập dạng JSON; giao diện Sáng / Tối đạt chuẩn tương phản WCAG 2.1 AA.

## Khởi chạy & Kiểm thử

```bash
# Cài đặt thư viện
npm install

# Chạy môi trường phát triển
npm run dev

# Kiểm tra kiểu TypeScript
npm run typecheck

# Kiểm định toàn vẹn 360 câu hỏi và độ phủ 100% từ khóa
npm run validate:bank

# Chạy toàn bộ unit test, bank integrity test và integration test
npm test

# Đóng gói bản production
npm run build
```
