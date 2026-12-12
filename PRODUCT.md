# PRODUCT.md — PTIT MAD Prep

## Product Truth
- **Name:** PTIT MAD Prep — Hệ thống Ôn thi Trắc nghiệm Phát triển Ứng dụng Di động
- **Platform:** Web (Desktop & Mobile responsive SPA, keyboard-first)
- **Primary Audience:** Sinh viên Công nghệ Thông tin PTIT ôn thi cuối kỳ môn Phát triển Ứng dụng Di động (Mobile Application Development — MAD).
- **Usage Scene:** Học sinh viên ôn bài tập trung tại thư viện, ký túc xá hoặc buổi tối trước kỳ thi; thường làm bài liên tục bằng bàn phím (`1-4`, `Enter`, `←/→`) hoặc trên điện thoại, cần kiểm tra đáp án ngay kèm phần giải thích lý thuyết đủ sâu để hiểu bản chất thay vì học vẹt.
- **Core Mechanism:** Ngân hàng 360 câu hỏi trắc nghiệm bao phủ trọn vẹn 12 chủ đề chuẩn giáo trình (`MAD-MVP` → `MAD-RELEASE`) và toàn bộ từ khóa trọng tâm, kết hợp kiểm tra tức thì + lý thuyết cô đọng + mẹo phòng thi + lưu checkpoint tự động + mô phỏng thi thử chấm điểm phân tích điểm yếu theo chủ đề.

## Mode & Visual Commitment
- **Primary Mode:** Operate + Read (focused study tool & dense pedagogical explanations).
- **Color Strategy:** Restrained — warm academic parchment light theme (`#FAFAF8` canvas, `#FFFFFF` cards, `#14181F` ink) with PTIT Crimson (`#C81E2B`) reserved strictly for primary actions, active states, and progress emphasis, paired with a balanced dark mode (`#0F1218` canvas, `#171C26` cards) for late-night study sessions.
- **Typography:** `Be Vietnam Pro` (Vietnamese-first crisp sans) + `JetBrains Mono` strictly for code snippets, topic codes (`MAD-ARCH`), HTTP status codes, and keyboard shortcut keycaps.
- **Non-Negotiables:**
  - Zero-mouse keyboard flow (`1-4`/`A-D` select, `Enter` check/next, `←/→` navigate, `F` flag, `E` toggle explanation, `G` navigator, `?` help).
  - Automatic checkpoint persistence in `localStorage` with resume, reset, and JSON backup/restore.
  - Every question must explain *why* the answer is correct, *why* distractors are wrong, *core theory*, and *exam tip*.
  - WCAG 2.1 AA contrast and non-color state indicators (icons + text labels).

## Assumptions (Autonomous Build)
- Inferred from explicit user brief (`/goal` autonomous build request): standalone client-side React + TypeScript + Vite SPA requiring no backend server, ready to run locally (`npm run dev`) or deploy statically (GitHub Pages / Vercel / Netlify).
