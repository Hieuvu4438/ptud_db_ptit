import type { TopicTheory } from '../../types/theory';

export const THEORY_PART_3: readonly TopicTheory[] = [
  {
    topicId: 'MAD-DEVICE',
    readingMinutes: 6,
    learningObjectives: [
      'Hiểu mô hình phân quyền Android (Normal vs Dangerous / Runtime Permission, Android 11+ One-time & Auto-reset, Android 12+ Approximate/Precise Location) và iOS Info.plist usage descriptions.',
      'Nắm vững luồng xin quyền chuẩn: kiểm tra phần cứng -> xin đúng ngữ cảnh (just-in-time) -> Rationale -> Graceful Degradation khi Denied / Permanently Denied.',
      'Phân biệt Camera Intent / Photo Picker vs CameraX (4 Use Cases), LocationManager vs Fused Location Provider vs Geofencing.',
      'Phân biệt Accelerometer vs Gyroscope vs Sensor Fusion và các kỹ thuật tối ưu pin (Battery) cho GPS và cảm biến.',
    ],
    diagramTitle: 'Luồng Xin Runtime Permission Chuẩn & Kiến trúc Phần cứng / Pin',
    diagramCaption:
      'Chỉ xin quyền đúng lúc người dùng kích hoạt tính năng; luôn hỗ trợ giải thích Rationale, hạ cấp mềm (Graceful Degradation) và giải phóng cảm biến khi không cần.',
    sections: [
      {
        id: 'device-permissions',
        title: '1. Permission, Runtime Permission & Xử lý Granted / Denied',
        keywords: ['Permission', 'Runtime Permission', 'Granted/Denied'],
        summary:
          'Từ Android 6.0 (API 23) trở lên, Android tách rõ Normal Permissions (như `INTERNET` — tự động cấp lúc cài) và Dangerous Permissions (như `CAMERA`, `ACCESS_FINE_LOCATION`, `READ_CONTACTS` — bắt buộc xin người dùng tại runtime).',
        keyPoints: [
          'Nguyên tắc đặc quyền tối thiểu & Just-in-Time: chỉ xin quyền đúng lúc người dùng bấm vào tính năng cần đến nó, KHÔNG dội bom 5–6 hộp thoại xin quyền ngay màn hình mở đầu.',
          'Luồng chuẩn: `checkSelfPermission()` -> nếu chưa cấp, kiểm tra `shouldShowRequestPermissionRationale()` (trả về `true` khi người dùng từng từ chối 1 lần trước đó -> hiện hộp thoại giải thích vì sao cần quyền trước khi xin lại) -> gọi `ActivityResultLauncher` xin quyền.',
          'Permanently Denied (Android 11+): nếu người dùng từ chối cùng một quyền 2 lần, hệ thống coi như "Don\'t ask again" và bỏ qua các lần gọi xin quyền sau -> ứng dụng phải hướng dẫn người dùng mở App Settings và duy trì hoạt động các tính năng khác (Graceful Degradation).',
          'One-Time Permission ("Only this time" từ Android 11): chỉ có hiệu lực tạm thời trong phiên hiện tại; khi người dùng rời app đủ lâu, quyền tự thu hồi -> luôn kiểm tra lại quyền trong `onResume()` / trước mỗi lần gọi phần cứng.',
          'Android 12+ (API 31+): khi xin `ACCESS_FINE_LOCATION`, bắt buộc xin kèm `ACCESS_COARSE_LOCATION` vì người dùng có thể chọn chỉ cấp vị trí gần đúng (Approximate). Quyền vị trí nền (`ACCESS_BACKGROUND_LOCATION`) trên Android 11+ KHÔNG được xin cùng lúc mà phải xin ở bước riêng sau khi đã có quyền Foreground.',
          'Trên iOS: nếu gọi Camera hoặc Location mà thiếu khóa mô tả tương ứng trong `Info.plist` (`NSCameraUsageDescription`, `NSLocationWhenInUseUsageDescription`), hệ điều hành sẽ chấm dứt (crash) ứng dụng ngay lập tức!',
        ],
      },
      {
        id: 'device-camera-location',
        title: '2. Device Capability, Camera (CameraX) & Location/GPS',
        keywords: ['Device Capability', 'Camera', 'Location', 'GPS'],
        summary:
          'Khai báo năng lực phần cứng hợp lý giúp mở rộng tệp thiết bị tương thích, đồng thời chọn đúng API cấp cao (Photo Picker, CameraX, Fused Location) để giảm lỗi phân mảnh và tiết kiệm pin.',
        keyPoints: [
          '`<uses-feature android:name="android.hardware.camera" android:required="false" />` giúp Google Play vẫn cho phép máy tính bảng/thiết bị không có camera cài app, sau đó code kiểm tra `packageManager.hasSystemFeature(...)` tại runtime để ẩn tính năng quét mã.',
          'Chỉ cần chụp 1 ảnh đại diện hoặc chọn ảnh thư viện? Hãy dùng System Camera Intent hoặc Android Photo Picker (không cần xin quyền CAMERA/Storage phức tạp). Chỉ nhúng **CameraX** (Android) / **AVFoundation** (iOS) khi cần giao diện camera tùy chỉnh hoặc phân tích khung hình thời gian thực (quét QR/ML Kit).',
          '4 Use Case của Jetpack CameraX: `Preview` (xem trực tiếp), `ImageCapture` (chụp ảnh tĩnh), `ImageAnalysis` (cung cấp từng frame `ImageProxy`/YUV cho CPU xử lý QR/OCR/ML Kit), `VideoCapture` (quay video) — gắn trực tiếp vào vòng đời qua `bindToLifecycle()`.',
          'GPS có độ chính xác cao ngoài trời nhưng bắt sóng chậm trong nhà và rất hao pin; Cell Tower/Wi-Fi bắt nhanh, ít tốn pin nhưng kém chính xác hơn. **Fused Location Provider (Google Play Services)** tự động kết hợp GPS + Wi-Fi + Cell + Cảm biến để tối ưu đồng thời độ chính xác và pin.',
          'Geofencing API: lý tưởng cho bài toán thông báo khi khách hàng bước vào bán kính 200m quanh cửa hàng — để OS theo dõi vùng địa lý hiệu quả pin thay vì tự polling GPS liên tục mỗi 5 giây.',
        ],
      },
      {
        id: 'device-sensors-battery',
        title: '3. Sensor (Accelerometer, Gyroscope) & Tối ưu Pin (Battery)',
        keywords: ['Sensor', 'Accelerometer', 'Gyroscope', 'Battery'],
        summary:
          'Android Sensor Framework chia cảm biến thành 3 nhóm: Motion (chuyển động), Environmental (môi trường: ánh sáng, áp suất, nhiệt độ) và Position (vị trí/hướng: từ trường). Quản lý tần số lấy mẫu và vòng đời cảm biến quyết định trực tiếp tuổi thọ pin.',
        keyPoints: [
          '`TYPE_ACCELEROMETER` (luôn là phần cứng, đơn vị `m/s²` theo 3 trục x, y, z): đo lực gia tốc tuyến tính **bao gồm cả trọng lực** (đặt máy nằm yên trên bàn vẫn đo được ~9.81 m/s² trên trục Z). Dùng phát hiện lắc máy, xoay hướng, đếm bước.',
          '`TYPE_GYROSCOPE` (luôn là phần cứng, đơn vị `rad/s` quanh 3 trục): đo tốc độ xoay góc quanh trục. Phản hồi rất nhanh và mượt nhưng nếu chỉ tích phân góc từ Gyroscope lâu dài sẽ bị **trôi góc (Gyroscope Drift)** -> cần **Sensor Fusion** (như `TYPE_ROTATION_VECTOR` kết hợp Accelerometer + Gyroscope + Magnetometer) để bù sai số.',
          'Tối ưu pin (Battery): (1) Luôn gọi `sensorManager.unregisterListener(this)` trong `onPause()` khi không cần đọc cảm biến; (2) Chọn tần số lấy mẫu chậm nhất đủ dùng (`SENSOR_DELAY_UI` hoặc `SENSOR_DELAY_NORMAL` thay vì `SENSOR_DELAY_FASTEST`); (3) Dùng Sensor Batching (`maxReportLatencyUs`) cho đếm bước chạy dài để gom sự kiện ở FIFO phần cứng thay vì đánh thức CPU liên tục; (4) Dùng `PRIORITY_BALANCED_POWER_ACCURACY` và tôn trọng Doze Mode với GPS.',
        ],
        table: {
          caption: 'So sánh Accelerometer vs Gyroscope vs Rotation Vector',
          headers: ['Cảm biến', 'Đại lượng & Đơn vị', 'Bản chất', 'Ứng dụng & Lưu ý'],
          rows: [
            ['Accelerometer', 'Gia tốc tuyến tính + trọng lực (`m/s²`)', 'Hardware-based (3 trục)', 'Phát hiện lắc, nghiêng máy; có nhiễu khi rung'],
            ['Gyroscope', 'Vận tốc góc xoay (`rad/s`)', 'Hardware-based (3 trục)', 'Game/AR xoay mượt; bị sai số trôi (drift) theo thời gian'],
            ['Rotation Vector', 'Hướng tuyệt đối 3D (quaternion)', 'Software / Virtual (Sensor Fusion)', 'Kết hợp Accel + Gyro + Magnetometer -> khắc phục drift cho AR/La bàn'],
          ],
        },
      },
    ],
    examChecklist: [
      'Android 6.0+ (API 23+): Dangerous Permissions phải xin tại runtime đúng ngữ cảnh (Just-in-Time).',
      'Android 11+: từ chối 2 lần = Permanently Denied; có One-Time Permission ("Only this time"). Android 12+: xin `FINE` phải kèm `COARSE`.',
      'iOS thiếu `NS*UsageDescription` trong `Info.plist` -> app crash ngay khi gọi API phần cứng.',
      'CameraX: `ImageAnalysis` đọc từng frame `ImageProxy` cho QR/ML Kit; `bindToLifecycle` tự quản lý mở/đóng camera.',
      'Accelerometer = `m/s²` (gồm trọng lực 9.81); Gyroscope = `rad/s` (có drift -> dùng Sensor Fusion). Tiết kiệm pin: `unregisterListener` trong `onPause()`, dùng Fused Location / Geofencing / Batching.',
    ],
    references: [
      {
        title: 'Permissions on Android & Runtime Request Workflow',
        source: 'Android Developers',
        url: 'https://developer.android.com/training/permissions/requesting',
      },
      {
        title: 'Sensors Overview & Motion Sensors',
        source: 'Android Developers',
        url: 'https://developer.android.com/develop/sensors-and-location/sensors/sensors_overview',
      },
      {
        title: 'CameraX Architecture & Fused Location Provider',
        source: 'Android Developers',
        url: 'https://developer.android.com/training/camerax/architecture',
      },
    ],
  },
  {
    topicId: 'MAD-SEC',
    readingMinutes: 7,
    learningObjectives: [
      'Phân biệt sắc bén Authentication (AuthN) vs Authorization (AuthZ) và quy tắc luôn kiểm tra quyền + sở hữu tài nguyên (BOLA/IDOR) phía Server.',
      'Nắm vững kiến trúc Access Token + Refresh Token Rotation, OAuth 2.0 + PKCE cho ứng dụng di động (Public Client) và rủi ro đặt dữ liệu nhạy cảm trong JWT Payload.',
      'Áp dụng đúng Secure Storage (Android Keystore TEE/StrongBox + EncryptedSharedPreferences, iOS Keychain + Secure Enclave) và mã hóa dữ liệu lớn (Hybrid/AES-GCM).',
      'Hiểu bảo vệ đường truyền HTTPS/TLS, Network Security Config, Certificate Pinning, giới hạn thực tế của Obfuscation (R8/ProGuard) và các yêu cầu Privacy theo OWASP MASVS.',
    ],
    diagramTitle: 'Kiến trúc Bảo mật Đa tầng Di động theo OWASP MASVS',
    diagramCaption:
      'Bảo mật toàn diện trên 4 mặt trận: Data in Transit (HTTPS/Pinning), Auth & Session (OAuth2 PKCE + Token Rotation), Data at Rest (Keystore/Keychain), Code Resilience & Privacy.',
    sections: [
      {
        id: 'sec-auth-tokens',
        title: '1. Authentication, Authorization, Access/Refresh Token & OAuth2 PKCE',
        keywords: ['Authentication', 'Authorization', 'Access Token', 'Refresh Token'],
        summary:
          'Authentication trả lời "Bạn là ai?" (mật khẩu, OTP, sinh trắc học, OAuth2/OIDC), còn Authorization trả lời "Bạn được phép làm gì?" (vai trò, scope, quyền sở hữu bản ghi).',
        keyPoints: [
          'Tách cặp Token: **Access Token** có thời hạn sống ngắn (vài phút), gửi kèm Header `Authorization: Bearer <token>` qua HTTPS trong mọi API call (KHÔNG đặt trên URL query string vì dễ bị ghi vào proxy/server log). **Refresh Token** sống dài hơn, cất trong Secure Storage và chỉ gửi đến endpoint `/refresh` khi Access Token hết hạn.',
          'Refresh Token Rotation + Reuse Detection: mỗi lần đổi Access Token mới sẽ phát hành Refresh Token mới và vô hiệu hóa cái cũ; nếu phát hiện kẻ tấn công dùng lại Refresh Token đã tiêu thụ, server lập tức thu hồi toàn bộ chuỗi phiên (token family).',
          'Đồng bộ khi nhiều API cùng nhận 401: trong OkHttp `Authenticator`, phải dùng cơ chế khóa (`synchronized` / `Mutex`) để chỉ 1 request gọi `/refresh`, các request còn lại chờ lấy token mới thay vì gọi `/refresh` đồng loạt làm kích hoạt nhầm Reuse Detection!',
          'JWT Payload chỉ được mã hóa Base64URL (KHÔNG phải encryption): bất kỳ ai cầm JWT đều giải mã đọc được nội dung -> KHÔNG chứa mật khẩu, CCCD hay thông tin nhạy cảm trong Payload.',
          'OAuth 2.0 cho Mobile (Public Client): không thể cất giữ `client_secret` an toàn trong APK/IPA nên bắt buộc dùng Authorization Code Flow + **PKCE** (`code_verifier` & `code_challenge` động) để chống tấn công đánh chặn authorization code.',
          'Authorization phía Server: ẩn nút "Xóa" trên UI chỉ là trải nghiệm UX, KHÔNG phải bảo mật. Server luôn phải kiểm tra cả vai trò lẫn quyền sở hữu đối tượng (phòng chống BOLA/IDOR — ví dụ người dùng A sửa `orderId` trên API để xem đơn của người dùng B).',
        ],
      },
      {
        id: 'sec-storage-crypto',
        title: '2. Secure Storage, Keystore/Keychain & Encryption',
        keywords: ['Secure Storage', 'Keystore/Keychain', 'Encryption', 'Secret Key'],
        summary:
          'Dữ liệu nhạy cảm lưu trên thiết bị (Data at Rest) phải được mã hóa bằng khóa quản lý bởi phần cứng bảo mật; tuyệt đối không lưu plaintext trong SharedPreferences, SQLite thường hay External Storage.',
        keyPoints: [
          'Android Keystore (bảo vệ khóa bởi TEE / chip StrongBox) và iOS Keychain (gắn Secure Enclave) cung cấp đặc tính **non-exportable key**: vật liệu khóa mật mã không bao giờ rời khỏi vùng phần cứng an toàn để vào RAM ứng dụng; mọi phép mã hóa/giải mã được thực hiện bên trong phần cứng.',
          'Password Authentication: phía server lưu mật khẩu bằng **Adaptive Password Hashing + Salt ngẫu nhiên** (Argon2id, bcrypt, scrypt — hàm băm một chiều chậm có chủ ý), KHÔNG mã hóa 2 chiều hay dùng MD5/SHA-1 trần.',
          'Mã hóa dữ liệu lớn cục bộ: dùng mã hóa đối xứng chuẩn hiện đại **AES-256-GCM** (vừa bảo mật vừa xác thực tính toàn vẹn dữ liệu — Authenticated Encryption), với khóa dữ liệu (DEK) được bọc bởi MasterKey nằm trong Keystore.',
          'BiometricPrompt an toàn: phải gắn với `CryptoObject` liên kết khóa Keystore yêu cầu xác thực sinh trắc học (để kẻ tấn công dùng Frida hook hàm callback `onAuthenticationSucceeded()` vẫn không có khóa giải mã dữ liệu).',
          'Nguyên tắc vàng Secret Key: **"Never store secrets in client binaries"**. Mọi khóa API tính phí (như OpenAI/Payment Master Secret Key) nhúng trong `BuildConfig`, `strings.xml` hay tệp `.so` đều trích xuất được bằng JADX/apktool -> phải đặt khóa bí mật trên **Backend Proxy** do đội ngũ kiểm soát.',
        ],
      },
      {
        id: 'sec-network-resilience-privacy',
        title: '3. HTTPS/TLS, Obfuscation, Reverse Engineering & Privacy',
        keywords: ['HTTPS/TLS', 'Obfuscation', 'Reverse Engineering', 'Privacy'],
        summary:
          'Bảo mật đường truyền chống MITM, tăng chi phí dịch ngược và tuân thủ nghiêm ngặt quyền riêng tư người dùng theo chuẩn OWASP MASVS.',
        keyPoints: [
          'HTTPS/TLS bảo vệ Data in Transit khỏi nghe lén (Eavesdropping), sửa đổi gói tin (Tampering) và giả mạo server (MITM trên Wi-Fi công cộng). Trên Android, cấu hình `cleartextTrafficPermitted="false"` trong `network_security_config.xml` để chặn tuyệt đối HTTP thuần.',
          'Certificate Pinning tăng phòng thủ chống chứng chỉ CA giả/proxy MITM, nhưng mang rủi ro vận hành: nếu chứng chỉ server hết hạn mà quên cập nhật app, người dùng bản cũ sẽ mất kết nối -> luôn pin theo **SPKI Public Key Hash** kèm **Backup Pin** (khóa dự phòng) và chuẩn bị kế hoạch xoay vòng.',
          'Obfuscation (R8/ProGuard) đổi tên lớp/hàm thành `a`, `b`, `c` giúp làm chậm quá trình phân tích tĩnh bằng JADX/apktool, NHƯNG **KHÔNG phải mã hóa bảo mật tuyệt đối** và không thể che giấu Secret Key cứng hay thay thế kiểm tra logic ở backend. Khi bật R8, nhớ cấu hình `@Keep` / `-keep` cho các DTO dùng Reflection (Gson) để tránh crash bản Release!',
          'Privacy: thu thập tối thiểu dữ liệu cần thiết (Data Minimization), không in Token/mật khẩu/PII ra `Logcat`, bật `FLAG_SECURE` trên màn hình PIN/OTP/số dư để chặn chụp màn hình và ảnh xem trước trong Recent Apps, đồng thời khai báo minh bạch Data Safety (Google Play) & App Privacy Nutrition Labels (App Store).',
        ],
        callout: {
          type: 'warning',
          title: 'Rủi ro Backup & Khôi phục EncryptedSharedPreferences',
          content:
            'Khóa trong Android Keystore gắn liền với thiết bị và KHÔNG được sao lưu lên đám mây. Nếu bật `android:allowBackup="true"` mà không loại trừ tệp mã hóa, bản sao lưu bị khôi phục sang máy mới sẽ không giải mã được và ném `AEADBadTagException` -> hãy loại trừ tệp nhạy cảm khỏi backup rules!',
        },
      },
    ],
    examChecklist: [
      'AuthN = danh tính (401); AuthZ = quyền hạn + quyền sở hữu bản ghi (403, luôn kiểm tra phía Server).',
      'Access Token (ngắn hạn, gửi trong Header `Authorization: Bearer`) + Refresh Token (dài hạn, cất Secure Storage, có Rotation & Reuse Detection).',
      'JWT Payload chỉ là Base64URL (ai cũng đọc được); OAuth2 trên mobile bắt buộc dùng **PKCE**.',
      'Android Keystore (TEE/StrongBox) & iOS Keychain (Secure Enclave) giữ khóa non-exportable; KHÔNG hardcode Secret Key trong APK/IPA (đặt ở Backend Proxy).',
      'Obfuscation (R8) chỉ làm chậm Reverse Engineering, không thay thế bảo mật server; bật `FLAG_SECURE` và chặn log PII để bảo vệ Privacy.',
    ],
    references: [
      {
        title: 'OWASP Mobile Application Security Verification Standard (MASVS)',
        source: 'OWASP Foundation',
        url: 'https://mas.owasp.org/MASVS/',
      },
      {
        title: 'Android Keystore System & Network Security Configuration',
        source: 'Android Developers',
        url: 'https://developer.android.com/privacy-and-security/keystore',
      },
      {
        title: 'OAuth 2.0 for Native Apps (RFC 8252 & PKCE)',
        source: 'IETF Datatracker',
        url: 'https://datatracker.ietf.org/doc/html/rfc8252',
      },
    ],
  },
  {
    topicId: 'MAD-TEST',
    readingMinutes: 5,
    learningObjectives: [
      'Hiểu mô hình Kim tự tháp Kiểm thử Di động (Testing Pyramid: ~70% Unit / ~20% Integration / ~10% UI-E2E) và nơi chạy (`src/test` JVM vs `src/androidTest` Device/Emulator).',
      'Viết Test Case độc lập, tiền định theo cấu trúc Arrange – Act – Assert (AAA) và bao phủ đầy đủ giá trị biên (Boundary Value) + nhánh lỗi.',
      'Phân biệt chính xác Test Doubles (Dummy, Stub, Mock vs Fake) và hiểu khi nào nên ưu tiên Fake thay vì over-mocking.',
      'Áp dụng `runTest` / `TestDispatcher`, Room `inMemoryDatabaseBuilder`, Robolectric, đồng bộ UI Test (không dùng `Thread.sleep`) và xử lý Flaky Test.',
    ],
    diagramTitle: 'Kim tự tháp Kiểm thử Di động (Testing Pyramid) & Chiến lược Test Doubles',
    diagramCaption:
      'Đáy rộng chạy siêu nhanh trên JVM (Local Unit Tests); tầng giữa kiểm chứng phối hợp Repository/DB; đỉnh hẹp kiểm chứng luồng người dùng cốt lõi trên Emulator/Thiết bị thật.',
    sections: [
      {
        id: 'test-pyramid-aaa',
        title: '1. Testing Pyramid, Unit Test, Test Case & Assertion (AAA)',
        keywords: ['Unit Test', 'Test Case', 'Assertion', 'Integration Test'],
        summary:
          'Chiến lược kiểm thử hiệu quả cân bằng giữa tốc độ phản hồi nhanh, chi phí bảo trì thấp và độ tin cậy cao — tránh mô hình ngược "Ice Cream Cone" (quá ít Unit Test, nhồi hàng trăm UI Test chậm và dễ gãy).',
        keyPoints: [
          'Tỷ trọng chuẩn Google Android Developers: **~70% Small / Local Unit Tests** (chạy thẳng trên JVM ở `src/test/`, tốc độ mili-giây), **~20% Medium / Integration & Repository Tests**, **~10% Large / UI & End-to-End Tests** (`src/androidTest/` chạy trên Emulator hoặc thiết bị thật).',
          'Cấu trúc **Arrange – Act – Assert (AAA)**: Arrange (khởi tạo dữ liệu, đối tượng giả lập và hệ thống cần test) -> Act (gọi đúng 1 hành động cần kiểm thử) -> Assert (kiểm chứng kết quả bằng `assertEquals`, `assertTrue`, `assertThrows`).',
          'Test Case chất lượng phải độc lập (không phụ thuộc thứ tự chạy và không dùng chung trạng thái `static`/singleton bẩn giữa các test), tiền định (deterministic — tiêm `Clock` thay vì gọi thẳng `System.currentTimeMillis()`), và kiểm thử cả giá trị biên (Boundary Values: `499_999`, `500_000`, `500_001`) lẫn trường hợp rỗng/lỗi.',
          'Code Coverage cao (vd 92% Line Coverage) KHÔNG đồng nghĩa phần mềm không có bug — nếu thiếu Assertion ý nghĩa hoặc bỏ sót trường hợp biên/logic nghiệp vụ, test vẫn xanh mà sản phẩm vẫn lỗi!',
        ],
      },
      {
        id: 'test-doubles-repo',
        title: '2. Phân biệt Mock vs Fake & Repository Test',
        keywords: ['Mock', 'Fake', 'Repository Test', 'Unit Test'],
        summary:
          'Test Doubles thay thế các phụ thuộc chậm hoặc không ổn định (như mạng, đồng hồ, CSDL thật) để cô lập thành phần đang kiểm thử.',
        keyPoints: [
          '**Fake**: là một bản triển khai có hoạt động thực sự nhưng đơn giản hóa (vd: `FakeTaskRepository` lưu danh sách trong `MutableStateFlow` trên RAM, hoặc Room `inMemoryDatabaseBuilder`). Dùng để kiểm thử **trạng thái / hành vi công khai (state verification)** -> ít bị gãy khi tái cấu trúc mã nội bộ.',
          '**Mock** (MockK / Mockito): là đối tượng lập trình sẵn kỳ vọng tương tác và kiểm chứng xem một phương thức có được gọi đúng số lần/tham số hay không (`verify`, `coVerify(exactly = 1)` -> **behavior verification**).',
          'Cạm bẫy Over-Mocking: nếu mock quá sâu vào chi tiết triển khai nội bộ của ViewModel, mỗi lần refactor tối ưu code (nhưng hành vi đầu ra không đổi) hàng loạt test lại đỏ một cách vô ích -> Google khuyến nghị ưu tiên **Fake** cho Repository/DataSource.',
          'Repository Test chuẩn: kiểm chứng phối hợp giữa Remote (MockWebServer/Fake API) và Local (In-memory Room) — đặc biệt các nhánh lỗi như HTTP 401/500, mất mạng, hoặc chuyển đổi DTO sang Domain Model (tránh việc mock cả JSON parser dẫn đến lọt lỗi sai tên trường JSON khi chạy thật!).',
          'Coroutines Testing: dùng `runTest` và `StandardTestDispatcher` / `UnconfinedTestDispatcher` để điều khiển thời gian ảo (`advanceUntilIdle()`), giúp test các hàm có `delay()` chạy xong trong vài mili-giây thay vì phải chờ thật.',
        ],
        table: {
          caption: 'Phân biệt nhanh các loại Test Double (Gerard Meszaros / Martin Fowler)',
          headers: ['Loại', 'Cách hoạt động', 'Mục đích chính', 'Ví dụ di động'],
          rows: [
            ['Fake', 'Có logic chạy thật nhưng rút gọn (lưu RAM)', 'State verification, tái sử dụng cao', '`FakeUserRepository`, Room `inMemoryDatabaseBuilder`'],
            ['Mock', 'Định nghĩa kỳ vọng & `verify` lời gọi hàm', 'Behavior verification (đã gọi đúng API?)', '`coVerify(exactly = 1) { api.submitOrder() }`'],
            ['Stub', 'Trả về dữ liệu cứng định sẵn cho từng kịch bản', 'Cung cấp input giả lập cho SUT', 'Trả về danh sách rỗng hoặc ném `IOException`'],
            ['Dummy', 'Truyền vào cho đủ tham số, không bao giờ dùng', 'Thỏa mãn chữ ký hàm khởi tạo', 'Context hoặc Logger rỗng không được gọi'],
          ],
        },
      },
      {
        id: 'test-ui-e2e-automation',
        title: '3. UI Test, End-to-End Test, Emulator & Test Automation',
        keywords: ['UI Test', 'End-to-End Test', 'Emulator', 'Test Automation'],
        summary:
          'UI Test và E2E Test kiểm chứng trải nghiệm thật của người dùng (Espresso, Jetpack Compose Testing, XCUITest), cần tối ưu tính ổn định để tích hợp mượt vào CI/CD.',
        keyPoints: [
          'UI Test nên định vị phần tử qua `testTag` / semantic role thay vì chuỗi hiển thị cứng (dễ gãy khi dịch đa ngôn ngữ hoặc đổi câu chữ).',
          'TUYỆT ĐỐI KHÔNG dùng `Thread.sleep(3000)` để chờ tải dữ liệu trong UI Test (vừa làm chậm CI, vừa gây **Flaky Test** lúc pass lúc fail khi máy CI tải chậm). Hãy dùng cơ chế đồng bộ chuẩn: Compose `waitUntil`, Espresso `IdlingResource` hoặc giả lập dữ liệu cục bộ.',
          'Robolectric mô phỏng Android Framework ngay trên JVM máy tính -> chạy test cần `Context`/Resource nhanh hơn nhiều lần so với khởi động Emulator.',
          'End-to-End Test (E2E) chạy qua toàn bộ hệ thống thật (UI -> Client -> Staging Backend -> DB): độ chân thực cao nhất nhưng chậm, tốn công bảo trì và dễ lỗi do môi trường mạng -> chỉ giữ một tập nhỏ các hành trình sống còn (Smoke / Critical Paths: Đăng nhập, Thanh toán) và chạy theo lịch (nightly/pre-release) thay vì chặn mọi PR nhỏ.',
          'Emulator/Simulator tuyệt vời để chạy CI đa cấu hình màn hình/OS tự động, nhưng vẫn cần kiểm thử trên **thiết bị thật (Real Devices / Device Farm)** cho hiệu năng GPU, pin, nhiệt độ, camera và lỗi đặc thù của từng hãng OEM (Samsung, Xiaomi...).',
        ],
      },
    ],
    examChecklist: [
      'Testing Pyramid: 70% Local Unit Test (`src/test`, JVM, siêu nhanh) / 20% Integration-Repo / 10% Instrumented UI-E2E (`src/androidTest`).',
      'AAA = Arrange -> Act -> Assert; mọi test phải độc lập, tiền định (tiêm `Clock`), bao phủ giá trị biên.',
      'Fake = triển khai rút gọn dùng để kiểm tra trạng thái (khuyến nghị); Mock = kiểm tra tương tác gọi hàm (`verify`).',
      'Cấm `Thread.sleep()` trong UI Test -> dùng `IdlingResource` / `waitUntil` để loại bỏ Flaky Test.',
      'E2E Test chỉ dành cho các luồng sống còn; luôn test thêm trên thiết bị thật để bắt lỗi OEM/phần cứng.',
    ],
    references: [
      {
        title: 'Fundamentals of Testing Android Apps',
        source: 'Android Developers',
        url: 'https://developer.android.com/training/testing/fundamentals',
      },
      {
        title: 'Use Test Doubles in Android (Fake vs Mock)',
        source: 'Android Developers',
        url: 'https://developer.android.com/training/testing/fundamentals/test-doubles',
      },
      {
        title: 'Mocks Aren\'t Stubs — Test Doubles Explained',
        source: 'Martin Fowler',
        url: 'https://martinfowler.com/articles/mocksArentStubs.html',
      },
    ],
  },
  {
    topicId: 'MAD-RELEASE',
    readingMinutes: 6,
    learningObjectives: [
      'Phân biệt đầy đủ Debug Build vs Release Build (`isMinifyEnabled`, `isShrinkResources`, `applicationIdSuffix`) và các định dạng gói APK, AAB, IPA.',
      'Nắm vững cơ chế Versioning trên Android (`versionCode` vs `versionName`) và iOS (`CFBundleVersion` vs `CFBundleShortVersionString`) cùng SemVer.',
      'Hiểu bản chất ký số ứng dụng (App Signing), Keystore, Play App Signing (Upload Key vs App Signing Key) và Certificate/Provisioning Profile trên iOS.',
      'Vận hành giám sát sau phát hành với Firebase Crashlytics (upload mapping file R8/dSYM), Android Vitals, Staged Rollout và quy trình Hotfix an toàn.',
    ],
    diagramTitle: 'Quy trình Đóng gói, Ký số, Phát hành & Giám sát Production',
    diagramCaption:
      'Build Release bật R8 (sinh mapping.txt gửi Crashlytics) -> Ký Upload Key xuất AAB/IPA -> Phát hành từng phần (Staged Rollout) -> Theo dõi Crash-Free & Android Vitals.',
    sections: [
      {
        id: 'release-builds-formats',
        title: '1. Debug Build vs Release Build & Định dạng APK, AAB, IPA',
        keywords: ['Debug Build', 'Release Build', 'APK', 'AAB', 'IPA'],
        summary:
          'Bản build phát triển (Debug) ưu tiên tốc độ biên dịch và khả năng gỡ lỗi, trong khi bản phát hành (Release) bắt buộc tối ưu dung lượng, hiệu năng, làm rối mã nguồn và ký số bằng khóa riêng.',
        keyPoints: [
          'Debug Build: `isDebuggable = true`, ký tự động bằng Debug Keystore tạm, không bật R8 để build nhanh; có thể thêm `applicationIdSuffix = ".debug"` để cài song song cùng bản Production trên một máy.',
          'Release Build: `isDebuggable = false`, bật `isMinifyEnabled = true` (R8 rút gọn & obfuscation) + `isShrinkResources = true` (xóa tài nguyên thừa), ký bằng Release/Upload Key.',
          '**APK (Android Package)**: gói cài đặt trực tiếp hoàn chỉnh, chứa sẵn toàn bộ thư viện cho mọi kiến trúc CPU (`arm64-v8a`, `armeabi-v7a`) và mật độ màn hình -> kích thước nặng nếu phân phối chung 1 tệp (universal APK), nhưng tiện cài sideload/kiểm thử nội bộ.',
          '**AAB (Android App Bundle)**: định dạng nộp bắt buộc lên Google Play. Google Play dùng AAB để sinh các **Split APKs** tối ưu riêng cho từng thiết bị người dùng (chỉ tải đúng ABI, độ phân giải và ngôn ngữ máy đó cần) giúp giảm dung lượng tải trung bình 15–35%. Có thể dùng công cụ **`bundletool`** để sinh bộ `.apks` và kiểm thử cục bộ trước khi nộp.',
          '**IPA (iOS App Store Package)**: tệp lưu trữ nén (bản chất là ZIP) chứa binary ứng dụng iOS, tài nguyên và chữ ký số phân phối qua App Store Connect / TestFlight.',
        ],
        table: {
          caption: 'So sánh định dạng đóng gói & quản lý phiên bản Android vs iOS',
          headers: ['Tiêu chí', 'Android (Google Play)', 'iOS (App Store)'],
          rows: [
            ['Định dạng phát hành', '`.aab` (nộp Store) / `.apk` (cài trực tiếp)', '`.ipa` (xuất từ `.xcarchive`)'],
            ['Số phiên bản hiển thị user', '`versionName` (vd: `"2.3.1"` theo SemVer)', '`CFBundleShortVersionString` (vd: `"2.3.1"`)'],
            ['Mã build nội bộ (luôn tăng)', '`versionCode` (số nguyên dương tăng dần)', '`CFBundleVersion` (tăng mỗi lần upload build)'],
            ['Kênh thử nghiệm trước phát hành', 'Internal -> Closed -> Open Testing -> Production', 'TestFlight (Internal & External Testers)'],
            ['Phát hành từng phần', 'Staged Rollout (5% -> 10% -> 50% -> 100%)', 'Phased Release (7 ngày tăng dần tự động)'],
          ],
        },
      },
      {
        id: 'release-versioning-signing',
        title: '2. Versioning, App Signing & Bảo vệ Keystore',
        keywords: ['Versioning', 'Signing', 'Keystore', 'Google Play', 'App Store'],
        summary:
          'Chữ ký số chứng minh danh tính nhà phát triển và tính toàn vẹn của gói cài đặt: hệ điều hành chỉ cho phép cập nhật đè lên phiên bản cũ nếu bản mới được ký bằng ĐÚNG khóa hợp lệ và có mã build cao hơn.',
        keyPoints: [
          'Semantic Versioning (SemVer `MAJOR.MINOR.PATCH`): tăng `MAJOR` khi có thay đổi lớn/phá vỡ tương thích, `MINOR` khi thêm tính năng tương thích ngược, `PATCH` khi phát hành bản sửa lỗi (`Hotfix`, vd `2.3.0` -> `2.3.1` kèm tăng `versionCode` `42` -> `43`).',
          'TUYỆT ĐỐI KHÔNG commit tệp Release Keystore (`.jks`/`.keystore`) hay mật khẩu ký lên Git! Trên CI/CD (GitHub Actions), lưu khóa dưới dạng Base64 trong Encrypted Secrets và giải mã tạm trong bước build rồi dọn sạch.',
          '**Play App Signing**: tách làm 2 khóa — **App Signing Key** (Google lưu trữ an toàn tuyệt đối để ký APK giao cho người dùng) và **Upload Key** (nhóm phát triển dùng để ký AAB khi tải lên Play Console). Nếu không bật Play App Signing mà làm mất Release Keystore gốc, bạn sẽ VĨNH VIỄN không thể phát hành bản cập nhật cho app cũ (buộc phải đăng app mới dưới `applicationId` khác). Nếu dùng Play App Signing mà mất Upload Key, chỉ cần liên hệ Google cấp lại Upload Key mới!',
          'Trên iOS, ký số đòi hỏi cặp **Distribution Certificate** (xác thực danh tính nhà phát triển) + **Provisioning Profile** (liên kết App ID, chứng chỉ, quyền capabilities và phạm vi phân phối).',
        ],
      },
      {
        id: 'release-monitoring-hotfix',
        title: '3. Crashlytics, Crash Report, Monitoring & Quy trình Hotfix',
        keywords: ['Crashlytics', 'Crash Report', 'Monitoring', 'Hotfix', 'Google Play', 'App Store'],
        summary:
          'Phát hành lên Store mới chỉ là điểm khởi đầu. Giám sát thời gian thực giúp phát hiện sớm sự cố trên hàng nghìn dòng máy thực tế và khoanh vùng thiệt hại nhanh chóng.',
        keyPoints: [
          '**Firebase Crashlytics** gom nhóm các ngoại lệ gây sập app (Fatal Crash) lẫn lỗi đã bắt được nhưng cần theo dõi (`recordException` Non-Fatal + custom keys/logs), hiển thị chỉ số **Crash-Free Users**.',
          'Giải mã Stack Trace sau Obfuscation: bản Release bật R8 sẽ biến tên lớp/hàm thành `a.b.c()`. Phải tự động upload tệp **`mapping.txt`** (Android) hoặc **`dSYM`** (iOS) lên Crashlytics/Play Console để khôi phục đúng tên lớp, hàm và số dòng gốc.',
          '**Android Vitals** trên Google Play Console theo dõi 2 chỉ số cốt lõi (Core Vitals): **User-perceived Crash Rate** và **User-perceived ANR Rate**. Nếu vượt ngưỡng xấu (bad behavior threshold), Google Play sẽ giảm thứ hạng hiển thị và cảnh báo người dùng trên trang ứng dụng!',
          'Chiến lược **Staged Rollout** (5% -> 20% -> 50% -> 100%): phát hiện sớm lỗi chỉ nổ trên Release Build (như quên giữ `@Keep` cho DTO Gson khi bật R8). Nếu thấy Crash Rate tăng vọt ở mốc 10%, lập tức bấm **Halt Rollout** (tạm dừng phát hành) để 90% người dùng còn lại không bị ảnh hưởng.',
          'Quy trình **Hotfix** chuẩn: tách nhánh `hotfix/*` từ tag của phiên bản Production hiện tại (`v2.4.0`), KHÔNG tách từ `develop`/`main` đang chứa tính năng dở dang; sửa lỗi gọn, tăng PATCH + `versionCode`, phát hành gấp (App Store có Expedited Review), sau đó gộp ngược fix về nhánh chính. Lưu ý: người dùng đã tải bản lỗi 100% KHÔNG thể tự động hạ cấp (downgrade) xuống bản cũ trên Store -> phải phát hành bản mới có `versionCode` cao hơn!',
        ],
        callout: {
          type: 'trap',
          title: 'Bẫy phòng thi: Lỗi chỉ xảy ra ở Release Build mà Debug chạy ngon',
          content:
            '90% trường hợp app gọi API/Gson chạy êm ở Debug nhưng crash `NullPointerException` hoặc parse rỗng ở Release là do bật R8 Obfuscation làm đổi tên trường trong DTO mà thiếu `@SerializedName` hoặc luật `-keep` trong `proguard-rules.pro`!',
        },
      },
    ],
    examChecklist: [
      'AAB là chuẩn nộp Google Play (sinh Split APKs nhỏ gọn theo thiết bị); dùng `bundletool` kiểm thử cục bộ; iOS dùng `.ipa`.',
      '`versionCode` (Android) / `CFBundleVersion` (iOS) là mã build nội bộ phải luôn tăng; `versionName` / `CFBundleShortVersionString` hiển thị cho user.',
      'Play App Signing tách Upload Key (mất xin cấp lại được) khỏi App Signing Key (Google giữ); cấm commit Keystore lên Git.',
      'Upload `mapping.txt` (R8) / `dSYM` để Crashlytics giải mã stack trace; Android Vitals core metrics = Crash Rate + ANR Rate.',
      'Staged Rollout gặp lỗi -> Halt Rollout ngay; Hotfix tách từ tag Production hiện tại và luôn tăng `versionCode` (không thể ép user downgrade).',
    ],
    references: [
      {
        title: 'About Android App Bundles (AAB) & Play App Signing',
        source: 'Android Developers',
        url: 'https://developer.android.com/guide/app-bundle',
      },
      {
        title: 'Firebase Crashlytics & Deobfuscated Crash Reports',
        source: 'Firebase Documentation',
        url: 'https://firebase.google.com/docs/crashlytics/get-deobfuscated-reports',
      },
      {
        title: 'Android Vitals — Technical Quality Metrics',
        source: 'Android Developers',
        url: 'https://developer.android.com/topic/performance/vitals',
      },
    ],
  },
];
