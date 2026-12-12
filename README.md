# PTIT MAD Prep — Ôn thi Trắc nghiệm Phát triển Ứng dụng Di động

**Live Demo:** https://hieuvu4438.github.io/ptud_db_ptit/

Nền tảng ôn thi trắc nghiệm chuyên sâu dành cho sinh viên PTIT môn **Phát triển Ứng dụng Di động (Mobile Application Development — MAD)** với tổng cộng **777 câu hỏi** chia thành **2 bộ phân loại rõ ràng** trên 12 chủ đề chuẩn đề cương.

## Hai Bộ Ngân hàng Câu hỏi (777 câu · 12 chủ đề)

Sinh viên có thể chuyển đổi linh hoạt giữa từng bộ hoặc gộp chung cả 2 bộ khi luyện tập, tra cứu và thi thử:

1. **Bộ 1 · Biên soạn Chuẩn đề cương PTIT (`537 câu`)**
   - Gồm 360 câu gốc (30 câu/chủ đề) và 177 câu biên tập từ 204 ảnh đề, có giải thích, lý thuyết và nguồn kiểm chứng.
   - Bám sát 100% từ khóa đề cương và tình huống code thực chiến Kotlin, Jetpack Compose, Retrofit/HTTP, Room/SQLite, Coroutines/WorkManager, Security, Testing & Release.
2. **Bộ 2 · Nguồn Chính thống & Đề mẫu Quốc tế (`240 câu` — 20 câu/chủ đề)**
   - Phân bổ mỗi chủ đề: **7 Dễ · 8 Trung bình · 5 Khó**, đáp án cân bằng tuyệt đối (5A/5B/5C/5D mỗi chủ đề).
   - Tuyển chọn, Việt hóa và đính kèm **câu gốc tiếng Anh + đường dẫn kiểm chứng trực tiếp** từ các nguồn mở chính thống:
     - **Google Android Developers Quizzes & Official Guides** (CC BY 4.0)
     - **freeCodeCamp Developer Quiz Site** (BSD-3-Clause)
     - **OWASP MASVS & Mobile Top 10** (CC BY-SA 4.0)
     - **MDN Web Docs HTTP** (CC BY-SA 2.5+)
     - **The Scrum Guide** (CC BY-SA 4.0), **Pro Git**, **GitHub Docs**, **Kotlin Docs**, **Firebase Crashlytics & Apple Developer Docs**.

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

## Tính năng & Trải nghiệm Người dùng

- **Phân loại Bộ câu hỏi xuyên suốt**: Chuyển đổi tức thì giữa *Tất cả (777)*, *Bộ 1 · Biên soạn PTIT (537)* và *Bộ 2 · Nguồn chính thống (240)* tại Trang chủ, Thi thử, Tra cứu và Bảng Tiến độ.
- **Câu chọn nhiều đáp án** hiển thị ô chọn độc lập và tính đúng khi chọn đủ phương án đúng, không chọn thừa.
- **Làm bài hoàn toàn bằng bàn phím (Keyboard-first)**:
  - `1`–`4` (hoặc `A`–`D`): Chọn đáp án · `Enter`: Kiểm tra / Câu tiếp theo
  - `←` / `→` (hoặc `P` / `N`): Câu trước / Câu sau
  - `F`: Gắn cờ · `S`: Lưu câu hỏi · `E`: Mở/thu gọn lý thuyết · `G`: Bản đồ câu hỏi · `?`: Phím tắt · `Esc`: Đóng hộp thoại
- **Lưu Checkpoint tự động (`localStorage`)**: Đóng trình duyệt hoặc `F5` vẫn giữ nguyên phiên làm bài, vị trí câu, thứ tự xáo trộn và đồng hồ thi thử; hỗ trợ xuất/nhập bản sao lưu JSON.
- **Chế độ Sáng / Tối đạt chuẩn tương phản WCAG 2.1 AA** và tìm kiếm toàn văn hỗ trợ tiếng Việt không dấu.

## Khởi chạy & Kiểm thử

```bash
npm install
npm run dev
npm run typecheck
npm run validate:bank
npm test
npm run build
```
