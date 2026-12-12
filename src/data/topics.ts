import type { Topic, TopicId } from '../types/quiz';

export const TOPICS: readonly Topic[] = [
  {
    id: 'MAD-MVP',
    order: 1,
    title: 'Từ Ý tưởng đến Lập kế hoạch MVP',
    subtitle: 'Khám phá vấn đề, xác định phạm vi MVP và lập Backlog',
    description:
      'Phân tích vấn đề thực tế của người dùng (Pain Point), xây dựng giải pháp khả thi tối thiểu (MVP), tạo Prototype để kiểm chứng sớm và quản lý Backlog bằng User Story theo mức độ ưu tiên.',
    keywords: [
      'Problem',
      'Customer/User',
      'Pain Point',
      'Solution',
      'Feature',
      'MVP',
      'Prototype',
      'Backlog',
      'User Story',
      'Priority',
      'Scope',
    ],
    studyGuide:
      'Trọng tâm đề thi: phân biệt MVP với Prototype; hiểu rõ công thức viết User Story ("As a..., I want..., so that..."); xác định phạm vi (Scope) tránh Scope Creep và ưu tiên tính năng theo mô hình MoSCoW / giá trị người dùng.',
  },
  {
    id: 'MAD-ARCH',
    order: 2,
    title: 'Lựa chọn Nền tảng và Kiến trúc Ứng dụng',
    subtitle: 'Native vs Cross-platform và tổ chức mã nguồn phân tầng',
    description:
      'Đánh giá trade-off giữa phát triển Native (Android/iOS) và Cross-platform (Flutter/React Native), lựa chọn Tech Stack và thiết kế kiến trúc phân lớp UI Layer, Logic Layer, Data Layer theo MVVM và Repository.',
    keywords: [
      'Native',
      'Cross-platform',
      'Android',
      'iOS',
      'Tech Stack',
      'Architecture',
      'UI Layer',
      'Logic Layer',
      'Data Layer',
      'MVVM',
      'Repository',
      'Data Flow',
    ],
    studyGuide:
      'Trọng tâm đề thi: so sánh ưu/nhược điểm Native vs Cross-platform; vai trò từng tầng trong MVVM + Repository; luồng dữ liệu một chiều (Unidirectional Data Flow — UDF) và nguyên tắc tách biệt mối quan tâm (Separation of Concerns).',
  },
  {
    id: 'MAD-TEAM',
    order: 3,
    title: 'Quy trình Nhóm, Git Workflow và CI/CD',
    subtitle: 'Branching, Pull Request, Code Review và tự động hóa Pipeline',
    description:
      'Vận hành làm việc nhóm hiệu quả với Git Workflow (Feature Branch, Trunk-Based, GitFlow), xử lý Merge Conflict, thực hiện Pull Request / Code Review chất lượng và xây dựng quy trình CI/CD tự động Build & Test.',
    keywords: [
      'Git',
      'Branch',
      'Commit',
      'Merge',
      'Conflict',
      'Pull Request',
      'Code Review',
      'Git Workflow',
      'CI/CD',
      'Pipeline',
      'Build',
      'Test',
    ],
    studyGuide:
      'Trọng tâm đề thi: phân biệt Merge vs Rebase, nguyên nhân & cách xử lý Conflict, mục đích của Pull Request & Code Review, sự khác nhau giữa Continuous Integration (CI), Continuous Delivery và Continuous Deployment (CD).',
  },
  {
    id: 'MAD-UXUI',
    order: 4,
    title: 'UX/UI và Thiết kế Thích ứng',
    subtitle: 'User Flow, Adaptive UI đa màn hình và xử lý các trạng thái UI',
    description:
      'Thiết kế luồng người dùng (User Flow / Screen Flow), thích ứng giao diện theo kích thước và hướng màn hình (Adaptive UI, Screen Size, Orientation), xử lý đầy đủ Loading/Error/Empty State và đảm bảo khả năng tiếp cận (Accessibility).',
    keywords: [
      'UX',
      'UI',
      'User Flow',
      'Screen Flow',
      'Adaptive UI',
      'Screen Size',
      'Orientation',
      'Loading State',
      'Error State',
      'Empty State',
      'Accessibility',
    ],
    studyGuide:
      'Trọng tâm đề thi: phân biệt UX vs UI; cách thiết kế 4 trạng thái cốt lõi (Content, Loading, Error, Empty); nguyên tắc Adaptive UI (dp/sp, breakpoints, tablet/foldable) và tiêu chuẩn Accessibility (touch target >= 48dp, contrast, contentDescription).',
  },
  {
    id: 'MAD-FLOW',
    order: 5,
    title: 'Vòng đời Ứng dụng, Trạng thái và Điều hướng',
    subtitle: 'Lifecycle, Configuration Change, ViewModel và Navigation',
    description:
      'Hiểu sâu vòng đời Activity/Fragment/App (Foreground, Background), cơ chế Configuration Change khi xoay máy, bảo toàn dữ liệu với ViewModel & State Restoration, điều hướng Back Stack và Deep Link.',
    keywords: [
      'Lifecycle',
      'Foreground',
      'Background',
      'Configuration Change',
      'State Management',
      'State Restoration',
      'ViewModel',
      'Navigation',
      'Back Stack',
      'Deep Link',
    ],
    studyGuide:
      'Trọng tâm đề thi: thứ tự callback vòng đời Android/iOS (onCreate -> onStart -> onResume -> onPause -> onStop -> onDestroy); ViewModel sống sót qua Configuration Change nhưng KHÔNG sống sót qua Process Death (cần SavedStateHandle / onSaveInstanceState); cơ chế LIFO của Back Stack và Deep Link.',
  },
  {
    id: 'MAD-API',
    order: 6,
    title: 'Giao tiếp Mạng, REST API và Xử lý Lỗi',
    subtitle: 'HTTP, JSON/DTO Serialization, Status Code, Timeout và Retry',
    description:
      'Thiết kế lớp gọi REST API chuẩn HTTP, chuyển đổi JSON <-> DTO (Serialization/Deserialization), phân loại mã trạng thái HTTP (2xx/4xx/5xx), cấu hình Timeout, chiến lược Retry có kiểm soát và xử lý Network Error thân thiện.',
    keywords: [
      'REST API',
      'HTTP',
      'Request',
      'Response',
      'Endpoint',
      'JSON',
      'DTO',
      'Serialization',
      'Deserialization',
      'Status Code',
      'Timeout',
      'Retry',
      'Network Error',
    ],
    studyGuide:
      'Trọng tâm đề thi: ngữ nghĩa HTTP methods (GET/POST/PUT/PATCH/DELETE) & tính lũy đẳng (idempotent); mã lỗi 200/201/400/401/403/404/429/500/503; tách DTO khỏi Domain Model; Exponential Backoff khi Retry và không retry các request không idempotent.',
  },
  {
    id: 'MAD-DATA',
    order: 7,
    title: 'Lưu trữ Cục bộ và Chiến lược Caching',
    subtitle: 'SQLite/Room, Preferences, Cache Invalidation và Offline-first',
    description:
      'Lựa chọn phương thức lưu trữ cục bộ phù hợp (SQLite/Room cho dữ liệu có cấu trúc & CRUD, Preferences/DataStore cho Key-Value), tối ưu Static Data, áp dụng Caching, Cache Invalidation và hỗ trợ chế độ Offline.',
    keywords: [
      'Local Storage',
      'SQLite',
      'Room',
      'Database',
      'CRUD',
      'Preferences',
      'Key-Value',
      'Static Data',
      'Cache',
      'Cache Invalidation',
      'Offline Data',
    ],
    studyGuide:
      'Trọng tâm đề thi: khi nào dùng Room/SQLite vs SharedPreferences/DataStore; 3 thành phần Room (Entity, DAO, Database); chiến lược Cache (Cache-First, Network-First, Stale-While-Revalidate) và TTL / ETag trong Cache Invalidation.',
  },
  {
    id: 'MAD-ASYNC',
    order: 8,
    title: 'Xử lý Bất đồng bộ và Tác vụ ngầm',
    subtitle: 'Main/Worker Thread, Coroutines/Async, chống ANR và Background Jobs',
    description:
      'Phân tách Main Thread (UI Thread) và Worker Thread, tránh Blocking gây lỗi ANR, làm chủ Concurrency với Coroutines / Async-Await, quản lý Cancellation (Structured Concurrency) và lập lịch Background Job bằng WorkManager/Scheduler.',
    keywords: [
      'Main Thread',
      'Worker Thread',
      'Thread',
      'Concurrency',
      'Coroutine',
      'Async/Await',
      'Cancellation',
      'Blocking',
      'ANR',
      'Background Job',
      'Worker',
      'Scheduler',
    ],
    studyGuide:
      'Trọng tâm đề thi: nguyên tắc chỉ cập nhật UI trên Main Thread & ngưỡng ANR (~5 giây); sự khác biệt suspend (non-blocking) vs Thread.sleep (blocking); Dispatchers (Main/IO/Default); Structured Concurrency & Cancellation; WorkManager cho tác vụ bền vững.',
  },
  {
    id: 'MAD-DEVICE',
    order: 9,
    title: 'Năng lực Thiết bị, Cảm biến và Quyền',
    subtitle: 'Camera, GPS/Location, Sensor, Runtime Permission và tối ưu Pin',
    description:
      'Tích hợp phần cứng di động (Camera, Location/GPS, Accelerometer, Gyroscope), triển khai quy trình xin Runtime Permission chuẩn (Rationale, Granted/Denied, Permanently Denied) và tối ưu tiêu thụ pin (Battery).',
    keywords: [
      'Device Capability',
      'Camera',
      'Location',
      'GPS',
      'Sensor',
      'Accelerometer',
      'Gyroscope',
      'Runtime Permission',
      'Permission',
      'Granted/Denied',
      'Battery',
    ],
    studyGuide:
      'Trọng tâm đề thi: phân biệt Normal vs Dangerous (Runtime) Permission; xin quyền đúng ngữ cảnh (just-in-time) + xử lý Graceful Degradation khi Denied; phân biệt Accelerometer (gia tốc tuyến tính) vs Gyroscope (vận tốc góc); tiết kiệm pin bằng Fused Location & hủy đăng ký Sensor trong onPause.',
  },
  {
    id: 'MAD-SEC',
    order: 10,
    title: 'Bảo mật Di động và Quyền riêng tư',
    subtitle: 'Auth, Token, Keystore/Keychain, HTTPS/TLS, Obfuscation và Privacy',
    description:
      'Triển khai Authentication & Authorization an toàn với Access Token / Refresh Token, lưu bí mật trong Secure Storage (Android Keystore / iOS Keychain), truyền tải HTTPS/TLS, chống dịch ngược (Obfuscation) và bảo vệ quyền riêng tư.',
    keywords: [
      'Authentication',
      'Authorization',
      'Access Token',
      'Refresh Token',
      'Secure Storage',
      'Keystore/Keychain',
      'Encryption',
      'HTTPS/TLS',
      'Secret Key',
      'Obfuscation',
      'Reverse Engineering',
      'Privacy',
    ],
    studyGuide:
      'Trọng tâm đề thi: Authentication (xác thực danh tính) vs Authorization (phân quyền); không bao giờ hardcode Secret Key hay lưu Token dạng plaintext trong SharedPreferences; vai trò Certificate Pinning, Obfuscation (R8/ProGuard) chỉ làm chậm Reverse Engineering chứ không thay thế bảo mật phía server.',
  },
  {
    id: 'MAD-TEST',
    order: 11,
    title: 'Kiểm thử Ứng dụng Di động',
    subtitle: 'Unit Test, Mock/Fake, Repository Test, UI/E2E Test và Automation',
    description:
      'Xây dựng kim tự tháp kiểm thử di động (Testing Pyramid): Unit Test nhanh cho Logic/ViewModel, phân biệt Mock vs Fake, Repository Test, Integration Test, UI Test và End-to-End Test chạy tự động trên Emulator/Device Farm.',
    keywords: [
      'Unit Test',
      'Test Case',
      'Assertion',
      'Mock',
      'Fake',
      'Repository Test',
      'UI Test',
      'Integration Test',
      'End-to-End Test',
      'Emulator',
      'Test Automation',
    ],
    studyGuide:
      'Trọng tâm đề thi: Testing Pyramid (70% Unit / 20% Integration / 10% UI-E2E); cấu trúc Arrange-Act-Assert (AAA); sự khác biệt Mock (verify tương tác) vs Fake (triển khai giả rút gọn như in-memory DB); tránh Flaky Test trên UI Automation.',
  },
  {
    id: 'MAD-RELEASE',
    order: 12,
    title: 'Đóng gói, Giám sát lỗi và Phát hành',
    subtitle: 'Debug/Release Build, APK/AAB/IPA, Signing, Crashlytics và Hotfix',
    description:
      'Phân biệt Debug Build và Release Build, định dạng gói phát hành (APK, AAB, IPA), quản lý Versioning (SemVer / versionCode / versionName), ký ứng dụng bằng Keystore (Signing), giám sát Crashlytics và quy trình phát hành / Hotfix trên Google Play & App Store.',
    keywords: [
      'Debug Build',
      'Release Build',
      'APK',
      'AAB',
      'IPA',
      'Versioning',
      'Signing',
      'Keystore',
      'Crashlytics',
      'Crash Report',
      'Monitoring',
      'Google Play',
      'App Store',
      'Hotfix',
    ],
    studyGuide:
      'Trọng tâm đề thi: AAB (Android App Bundle) giúp Google Play sinh APK tối ưu theo thiết bị nhỏ hơn APK truyền thống; versionCode (nguyên, luôn tăng) vs versionName (hiển thị cho user); mất Release Keystore sẽ không cập nhật được app nếu không dùng Play App Signing; upload mapping file để Crashlytics giải mã stack trace sau obfuscation.',
  },
] as const;

export const TOPIC_MAP: Record<TopicId, Topic> = TOPICS.reduce(
  (acc, topic) => {
    acc[topic.id] = topic;
    return acc;
  },
  {} as Record<TopicId, Topic>
);
