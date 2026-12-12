import type { RawQuestion } from '../../types/quiz';

export const MAD_SEC_QUESTIONS: readonly RawQuestion[] = [
  {
    id: 'MAD-SEC-01',
    topicId: 'MAD-SEC',
    difficulty: 'easy',
    keywords: ['Authentication', 'Authorization'],
    question:
      'Trong bảo mật ứng dụng di động, sự khác biệt căn bản giữa Authentication (AuthN) và Authorization (AuthZ) là gì?',
    options: [
      'Authentication mã hóa dữ liệu trên đường truyền mạng, còn Authorization nén gói tin JSON để tăng tốc độ.',
      'Authentication xác minh danh tính người dùng ("bạn là ai?"), còn Authorization xác định quyền hạn truy cập tài nguyên ("bạn được phép làm gì?").',
      'Authentication chỉ áp dụng cho ứng dụng iOS, còn Authorization chỉ áp dụng cho ứng dụng Android.',
      'Authentication dùng để phân quyền vai trò Admin/User, còn Authorization dùng để kiểm tra mật khẩu và mã OTP.',
    ],
    correctIndex: 1,
    explanation:
      'Authentication (xác thực) trả lời câu hỏi "Bạn là ai?" thông qua mật khẩu, OTP, sinh trắc học hoặc OAuth2/OIDC; sau khi đã xác thực danh tính, Authorization (phân quyền) trả lời câu hỏi "Bạn được làm gì?" dựa trên vai trò (RBAC), scope hoặc quyền sở hữu dữ liệu. Phương án cho rằng Authentication phân quyền còn Authorization kiểm tra mật khẩu đã đảo ngược hoàn toàn hai khái niệm; các phương án nói về mã hóa/nén gói tin hay phân biệt iOS/Android đều không đúng định nghĩa bảo mật.',
    theory:
      'Authentication (AuthN) là quá trình chứng minh danh tính người dùng/thiết bị; Authorization (AuthZ) diễn ra sau AuthN để quyết định chủ thể đó có quyền thực hiện hành động hoặc truy cập tài nguyên hay không.',
    examTip:
      'Mẹo nhớ nhanh: AuthN = Identity (401 Unauthorized thực chất báo thiếu/sai AuthN); AuthZ = Permissions/Roles (403 Forbidden báo thiếu quyền).',
  },
  {
    id: 'MAD-SEC-02',
    topicId: 'MAD-SEC',
    difficulty: 'easy',
    keywords: ['Access Token', 'Refresh Token', 'Authentication'],
    question:
      'Trong mô hình xác thực dựa trên Token cho ứng dụng di động, vì sao hệ thống thường tách thành hai loại là Access Token và Refresh Token?',
    options: [
      'Để gửi đồng thời cả hai token trong mọi yêu cầu GET/POST nhằm tăng độ dài gói tin HTTP.',
      'Để Access Token lưu cố định trong mã nguồn APK còn Refresh Token gửi công khai qua tin nhắn SMS.',
      'Để thay thế hoàn toàn giao thức HTTPS/TLS bằng kết nối HTTP thường cho nhẹ băng thông.',
      'Để Access Token có thời hạn sống ngắn (giảm thiệt hại nếu bị lộ khi gọi API), còn Refresh Token có thời hạn dài hơn, được cất an toàn và chỉ dùng để xin cấp Access Token mới.',
    ],
    correctIndex: 3,
    explanation:
      'Access Token được đính kèm vào hầu hết các request API nên có bề mặt phơi nhiễm lớn hơn; đặt thời hạn sống ngắn (vài phút đến vài chục phút) giúp giới hạn rủi ro nếu bị đánh cắp. Refresh Token có vòng đời dài hơn, chỉ được lưu trong Secure Storage và chỉ gửi tới endpoint làm mới token khi Access Token hết hạn, giúp người dùng không phải đăng nhập lại liên tục mà vẫn đảm bảo an toàn.',
    theory:
      'Cặp đôi Access Token (short-lived, gửi theo mọi API call) + Refresh Token (long-lived, lưu bảo mật, chỉ gọi endpoint `/refresh`) cân bằng giữa trải nghiệm đăng nhập liền mạch và giảm thiểu rủi ro lộ phiên.',
    examTip:
      'Nhớ cặp đối lập: Access Token = ngắn hạn + đi kèm mọi API; Refresh Token = dài hạn + cất kỹ + chỉ dùng xin Access Token mới.',
  },
  {
    id: 'MAD-SEC-03',
    topicId: 'MAD-SEC',
    difficulty: 'easy',
    keywords: ['Access Token', 'HTTPS/TLS', 'Authentication'],
    question:
      'Xét yêu cầu HTTP dưới đây gửi từ ứng dụng di động tới máy chủ API. Vì sao chuẩn thực hành yêu cầu truyền JWT Access Token trong Header `Authorization: Bearer` qua HTTPS thay vì gắn lên Query String của URL (`?token=...`)?',
    codeSnippet: `GET /api/v1/profile HTTP/1.1
Host: api.example.com
Authorization: Bearer eyJhbGciOiJSUzI1NiIsInR5cCI6...`,
    options: [
      'Vì URL query string thường bị ghi lại dạng văn bản rõ trong log của proxy, web server, CDN và lịch sử điều hướng, dễ làm rò rỉ Access Token.',
      'Vì giao thức HTTP không cho phép gửi chuỗi ký tự dài quá 20 ký tự trên phần Query String.',
      'Vì Header `Authorization` tự động biến đổi chuỗi JWT thành mã hóa lượng tử ngay cả khi dùng HTTP thường.',
      'Vì trình phân tích JSON trên Android chỉ đọc được phản hồi nếu token nằm trong Header.',
    ],
    correctIndex: 0,
    explanation:
      'Query string trong URL thường được lưu nguyên văn trong access log của reverse proxy/load balancer, công cụ analytics, crash report hoặc lịch sử trình duyệt/WebView; do đó đặt token trên URL làm tăng mạnh nguy cơ lộ phiên đăng nhập. Truyền token trong Header `Authorization: Bearer <token>` kết hợp HTTPS/TLS là chuẩn RFC 6750 để tránh ghi log ngoài ý muốn và bảo vệ token trên đường truyền.',
    theory:
      'Luôn truyền Access Token trong HTTP Header `Authorization: Bearer <token>` trên kết nối HTTPS/TLS; tuyệt đối không đặt token, mật khẩu hay API key vào URL query parameter.',
    examTip:
      'Mọi thông tin nhạy cảm (token, password, secret) đặt trên URL query string đều là lỗi bảo mật vì dễ bị ghi vào server/proxy logs.',
  },
  {
    id: 'MAD-SEC-04',
    topicId: 'MAD-SEC',
    difficulty: 'easy',
    keywords: ['Secure Storage', 'Access Token', 'Refresh Token'],
    question:
      'Vì sao việc lưu Access Token hoặc Refresh Token dưới dạng văn bản thuần (plaintext) trong `SharedPreferences` thông thường, SQLite không mã hóa hoặc External Storage bị coi là lỗ hổng bảo mật nghiêm trọng?',
    options: [
      'Vì `SharedPreferences` tự động xóa toàn bộ dữ liệu sau mỗi 60 giây khi màn hình tắt.',
      'Vì hệ điều hành Android cấm hoàn toàn việc lưu kiểu dữ liệu `String` vào trong `SharedPreferences`.',
      'Vì trên thiết bị đã root/jailbreak, qua bản sao lưu không bảo vệ hoặc trên External Storage (nơi ứng dụng khác có thể đọc), kẻ tấn công dễ dàng trích xuất trực tiếp file XML/DB để chiếm đoạt phiên.',
      'Vì SQLite không mã hóa làm tốc độ đọc token chậm hơn 100 lần so với việc gọi lại API đăng nhập.',
    ],
    correctIndex: 2,
    explanation:
      '`SharedPreferences` lưu dữ liệu thành tệp XML rõ trong `/data/data/<package>/shared_prefs/`; trên thiết bị đã root hoặc khi bị trích xuất qua ADB backup/malware có quyền cao, kẻ tấn công đọc được nguyên văn token để giả mạo người dùng. Tệ hơn nữa, External Storage có thể bị ứng dụng khác truy cập. Token và thông tin nhạy cảm cần lưu bằng Secure Storage (như EncryptedSharedPreferences/Keystore trên Android hoặc Keychain trên iOS).',
    theory:
      'Plain SharedPreferences, SQLite thường và External Storage không cung cấp mã hóa dữ liệu tại chỗ (encryption at rest); dữ liệu nhạy cảm như Token phải lưu trong Secure Storage được bảo vệ bởi Keystore/Keychain.',
    examTip:
      'Cứ thấy đề xuất "lưu token/password vào SharedPreferences thường hoặc External Storage" -> đánh dấu là KHÔNG AN TOÀN ngay.',
  },
  {
    id: 'MAD-SEC-05',
    topicId: 'MAD-SEC',
    difficulty: 'easy',
    keywords: ['Keystore/Keychain', 'Secure Storage', 'Encryption'],
    question:
      'Vai trò cốt lõi của Android Keystore System và iOS Keychain trong kiến trúc bảo mật ứng dụng di động là gì?',
    options: [
      'Tự động sao chép mật khẩu người dùng lên bộ nhớ ngoài SD Card để dễ dàng khôi phục khi mất máy.',
      'Đóng vai trò máy chủ xác thực OAuth2 chạy trên đám mây để cấp phát JWT cho toàn bộ người dùng.',
      'Chặn toàn bộ các cuộc tấn công DDoS nhắm vào máy chủ REST API của doanh nghiệp.',
      'Cung cấp vùng lưu trữ và quản lý khóa mật mã/bí mật ở mức hệ điều hành được bảo vệ bởi phần cứng (TEE/StrongBox trên Android, Secure Enclave trên iOS), ngăn trích xuất khóa trái phép.',
    ],
    correctIndex: 3,
    explanation:
      'Android Keystore (bảo vệ khóa mật mã trong TEE hoặc chip bảo mật StrongBox) và iOS Keychain (kết hợp Secure Enclave) là nền tảng lưu trữ bí mật cấp hệ điều hành giúp sinh, lưu giữ và sử dụng khóa mã hóa an toàn mà ứng dụng khác hay kẻ tấn công không dễ trích xuất. Các phương án nhiễu còn lại (sao chép lên SD Card, làm máy chủ OAuth2 đám mây hay chống DDoS) đều nhầm lẫn hoàn toàn chức năng của Keystore/Keychain.',
    theory:
      'Android Keystore (lưu khóa mã hóa được bảo vệ bởi TEE/StrongBox) và iOS Keychain (lưu bí mật/khóa nhỏ gắn Secure Enclave) là trụ cột của Secure Storage trên di động.',
    examTip:
      'Nhớ cặp nền tảng: Android = Keystore (TEE / StrongBox) + EncryptedSharedPreferences; iOS = Keychain (Secure Enclave).',
  },
  {
    id: 'MAD-SEC-06',
    topicId: 'MAD-SEC',
    difficulty: 'easy',
    keywords: ['HTTPS/TLS', 'Encryption'],
    question:
      'Khi người dùng sử dụng ứng dụng ngân hàng qua mạng Wi-Fi công cộng tại quán cà phê, việc bắt buộc sử dụng HTTPS/TLS bảo vệ ứng dụng trước mối đe dọa nào là chủ yếu?',
    options: [
      'Ngăn chặn hoàn toàn việc kẻ tấn công dịch ngược tệp APK trên máy tính cá nhân của họ.',
      'Ngăn chặn tấn công nghe lén và chỉnh sửa gói tin trên đường truyền (Man-in-the-Middle / Eavesdropping) đồng thời xác thực đúng danh tính máy chủ.',
      'Ngăn chặn người dùng chụp ảnh màn hình số dư tài khoản trên điện thoại của chính họ.',
      'Ngăn chặn lỗi tràn bộ nhớ RAM do không hủy Coroutine khi đóng Activity.',
    ],
    correctIndex: 1,
    explanation:
      'HTTPS (HTTP trên nền TLS) mang lại ba bảo đảm cốt lõi trên đường truyền mạng: tính bí mật (mã hóa chống nghe lén), tính toàn vẹn (phát hiện chỉnh sửa gói tin) và xác thực máy chủ qua chứng chỉ số (chống giả mạo server trong tấn công MITM trên Wi-Fi công cộng). Nó không chống dịch ngược APK, không chặn chụp màn hình và không liên quan đến quản lý bộ nhớ RAM.',
    theory:
      'HTTPS/TLS bảo vệ dữ liệu đang truyền (data in transit) chống lại nghe lén (eavesdropping), giả mạo nội dung (tampering) và tấn công trung gian (Man-in-the-Middle — MITM).',
    examTip:
      'HTTPS/TLS = bảo vệ Data in Transit (trên đường truyền) chống MITM; Secure Storage/Encryption = bảo vệ Data at Rest (khi lưu trên máy).',
  },
  {
    id: 'MAD-SEC-07',
    topicId: 'MAD-SEC',
    difficulty: 'easy',
    keywords: ['Secret Key', 'Reverse Engineering'],
    question:
      'Vì sao tuyệt đối KHÔNG được nhúng cứng (hardcode) Secret API Key của cổng thanh toán hoặc khóa bí mật nội bộ vào trong tệp `strings.xml`, `BuildConfig.java` hay hằng số Kotlin của ứng dụng di động?',
    options: [
      'Vì tệp APK/IPA nằm hoàn toàn trong tay người dùng; kẻ tấn công có thể dễ dàng giải nén và dịch ngược (Reverse Engineering) để trích xuất toàn bộ chuỗi tĩnh này.',
      'Vì trình biên dịch Kotlin sẽ báo lỗi cú pháp nếu chuỗi hằng số có chứa ký tự chữ số và dấu gạch ngang.',
      'Vì các hằng số trong `BuildConfig` chỉ hoạt động được khi thiết bị đang kết nối cáp USB với Android Studio.',
      'Vì Google Play tự động thay đổi ngẫu nhiên toàn bộ giá trị trong `strings.xml` mỗi ngày một lần.',
    ],
    correctIndex: 0,
    explanation:
      'Bất kỳ bí mật nào đóng gói bên trong APK/IPA (kể cả trong `BuildConfig`, `strings.xml`, `local.properties` biên dịch vào code, hay thư viện native `.so`) đều có thể bị trích xuất bằng các công cụ phổ thông như `apktool`, `JADX` hoặc lệnh `strings`. Một khi lộ Secret Key có đặc quyền cao, kẻ tấn công có thể lạm dụng trực tiếp hạ tầng/tài khoản thanh toán của doanh nghiệp. Các phương án nhiễu còn lại đều sai về mặt kỹ thuật.',
    theory:
      'Nguyên tắc vàng bảo mật client: "Never store secrets in client binaries" — mọi chuỗi nhúng trong APK/IPA đều phải coi như có thể bị đọc công khai thông qua Reverse Engineering.',
    examTip:
      'Thấy phương án nhắc "lưu Secret Key trong `BuildConfig` / `strings.xml` / hằng số code là an toàn" -> SAI 100%, vì giải nén APK đọc ra ngay.',
  },
  {
    id: 'MAD-SEC-08',
    topicId: 'MAD-SEC',
    difficulty: 'easy',
    keywords: ['Obfuscation', 'Reverse Engineering'],
    question:
      'Mục đích thực tế và giới hạn đúng của kỹ thuật làm rối mã nguồn (Obfuscation bằng R8/ProGuard) khi xây dựng bản Release Android là gì?',
    options: [
      'Mã hóa tuyệt đối mã nguồn khiến không một chuyên gia hay công cụ nào trên thế giới có thể phân tích được hành vi ứng dụng.',
      'Thay thế hoàn toàn nhu cầu xác thực và phân quyền trên máy chủ Backend vì ứng dụng đã bất khả xâm phạm.',
      'Tự động mã hóa toàn bộ dữ liệu trong cơ sở dữ liệu SQLite và tự động bật Certificate Pinning.',
      'Đổi tên class, phương thức, biến thành ký tự rút gọn vô nghĩa và loại bỏ mã thừa nhằm làm tăng chi phí/thời gian dịch ngược, nhưng KHÔNG mang lại bảo mật tuyệt đối.',
    ],
    correctIndex: 3,
    explanation:
      'Obfuscation (R8/ProGuard) rút gọn tên định danh (`LoginRepository` -> `a.b`) và tối ưu/xóa code chết (shrinking), giúp giảm dung lượng APK và làm chậm quá trình đọc hiểu mã giả sau khi dịch ngược. Tuy nhiên, Obfuscation chỉ là lớp phòng thủ làm tăng độ khó (defense-in-depth), KHÔNG thể ngăn chặn hoàn toàn Reverse Engineering hay thay thế bảo mật ở tầng server và mật mã chuẩn.',
    theory:
      'Obfuscation (R8/ProGuard) tăng rào cản đối với Reverse Engineering bằng cách đổi tên ký hiệu và xóa mã thừa, nhưng chỉ mang tính làm chậm (security by obscurity) chứ không bảo vệ tuyệt đối Secret Key hay logic nhạy cảm.',
    examTip:
      'Câu bẫy kinh điển: Obfuscation giúp "làm khó/tăng thời gian dịch ngược" chứ KHÔNG BAO GIỜ "ngăn chặn tuyệt đối" hay "cho phép hardcode Secret Key".',
  },
  {
    id: 'MAD-SEC-09',
    topicId: 'MAD-SEC',
    difficulty: 'easy',
    keywords: ['Encryption', 'Authentication'],
    question:
      'Theo nguyên tắc mật mã học chuẩn, khi xây dựng hệ thống xác thực bằng mật khẩu (Authentication), tại sao mật khẩu người dùng ở backend nên được băm một chiều bằng thuật toán chậm có salt (như Argon2, bcrypt) thay vì mã hóa đối xứng bằng AES hoặc băm SHA-256 không salt?',
    options: [
      'Vì AES không thể mã hóa được các chuỗi chứa ký tự đặc biệt trong mật khẩu người dùng.',
      'Vì thuật toán băm bcrypt cho phép quản trị viên giải mã ngược lại mật khẩu gốc khi người dùng quên.',
      'Vì băm một chiều có salt ngẫu nhiên khiến không ai giải mã ngược được mật khẩu gốc (kể cả khi lộ DB), chống bảng cầu vồng (rainbow table) và làm chậm cực mạnh tấn công dò mật khẩu brute-force.',
      'Vì SHA-256 không thể chạy được trên các máy chủ Linux hiện đại dùng kiến trúc 64-bit.',
    ],
    correctIndex: 2,
    explanation:
      'Mật khẩu không bao giờ cần "giải mã ngược" mà chỉ cần đối chiếu lại khi đăng nhập, nên phải dùng Password Hashing (một chiều) thay vì Encryption (hai chiều — nếu lộ khóa AES thì lộ toàn bộ mật khẩu). Dùng Argon2/bcrypt có salt ngẫu nhiên cho từng user ngăn hai mật khẩu giống nhau cho ra cùng hash (chống rainbow table) và có chi phí tính toán cao để làm chậm tấn công brute-force bằng GPU (điều mà SHA-256 quá nhanh không ngăn được).',
    theory:
      'Phân biệt Encryption (hai chiều, cần giải mã bằng key) và Password Hashing (một chiều với salt + work factor như Argon2/bcrypt để lưu mật khẩu an toàn, chống rainbow table và brute-force).',
    examTip:
      'Lưu mật khẩu -> Hashing chậm có Salt (Argon2 / bcrypt / scrypt), KHÔNG dùng Encryption (AES) và KHÔNG dùng MD5/SHA-1/SHA-256 trần.',
  },
  {
    id: 'MAD-SEC-10',
    topicId: 'MAD-SEC',
    difficulty: 'easy',
    keywords: ['Privacy', 'Access Token'],
    question:
      'Trong nguyên tắc bảo vệ quyền riêng tư người dùng (User Privacy) trên ứng dụng di động, thực hành nào sau đây tuân thủ đúng Data Minimization và bảo vệ thông tin định danh cá nhân (PII)?',
    options: [
      'Ghi toàn bộ nội dung request/response HTTP bao gồm Access Token, mật khẩu và số CCCD ra Logcat ở bản Release để tiện sửa lỗi sau này.',
      'Chỉ thu thập dữ liệu tối thiểu cần cho nghiệp vụ và che/loại bỏ hoàn toàn thông tin nhạy cảm (PII, token, mật khẩu) khỏi log hệ thống và crash report trên môi trường production.',
      'Thu thập sẵn danh bạ, lịch sử vị trí và ảnh thư viện ngay khi cài đặt để dự phòng nếu tương lai cần dùng.',
      'Lưu toàn bộ lịch sử tìm kiếm và số điện thoại khách hàng vào thư mục công cộng `/Downloads` để đồng bộ nhanh.',
    ],
    correctIndex: 1,
    explanation:
      'Data Minimization yêu cầu chỉ thu thập và lưu giữ đúng những trường dữ liệu thực sự phục vụ tính năng đã minh bạch với người dùng; đồng thời PII masking / vô hiệu hóa log nhạy cảm trên bản Release ngăn việc Access Token, số CCCD hay số điện thoại bị lộ qua Logcat hoặc hệ thống Crashlytics bên thứ ba. Các phương án nhiễu còn lại (ghi toàn bộ token/CCCD ra Logcat, thu thập sẵn danh bạ/vị trí dự phòng, hay lưu dữ liệu khách hàng vào thư mục công cộng) đều là vi phạm nghiêm trọng về quyền riêng tư.',
    theory:
      'Bảo vệ Privacy trên di động bắt đầu từ Data Minimization (chỉ thu thập dữ liệu thật sự cần thiết) và PII Masking (tuyệt đối không ghi token, mật khẩu hay dữ liệu định danh cá nhân vào production logs/crash reports).',
    examTip:
      'Trên bản Release: luôn tắt `HttpLoggingInterceptor.Level.BODY` và lọc sạch PII/Token trước khi gửi log hoặc Crashlytics.',
  },
  {
    id: 'MAD-SEC-11',
    topicId: 'MAD-SEC',
    difficulty: 'medium',
    keywords: ['Authorization', 'Authentication'],
    question:
      'Một ứng dụng quản lý cửa hàng chỉ ẩn nút "Xóa đơn hàng" trên màn hình UI của Android/iOS đối với tài khoản có vai trò `STAFF`, còn API `DELETE /api/orders/{id}` ở máy chủ chỉ kiểm tra người dùng đã đăng nhập hợp lệ mà không kiểm tra vai trò. Lỗ hổng bảo mật nào đang tồn tại?',
    options: [
      'Broken Access Control (Client-side Authorization): kẻ tấn công có thể dùng token của `STAFF` gọi trực tiếp API `DELETE` qua công cụ như Postman/curl mà bỏ qua UI; phân quyền bắt buộc phải thực thi ở Backend.',
      'SQL Injection do ứng dụng gửi mã đơn hàng qua đường dẫn URL thay vì thân gói tin.',
      'Lỗi mất kết nối TLS do nút bấm bị ẩn không khởi tạo được chứng chỉ máy chủ.',
      'Không có lỗ hổng nào vì khi nút bấm đã ẩn trên giao diện thì người dùng di động không thể kích hoạt được API.',
    ],
    correctIndex: 0,
    explanation:
      'Ẩn/vô hiệu hóa nút trên giao diện di động chỉ mang ý nghĩa trải nghiệm người dùng (UX), hoàn toàn KHÔNG phải biện pháp bảo mật vì kẻ tấn công có thể trích xuất Access Token hoặc chỉnh sửa lưu lượng mạng để gửi trực tiếp request `DELETE /api/orders/{id}` tới server. Nguyên tắc "Never trust the client" bắt buộc mọi kiểm tra Authorization (RBAC/scope/ownership) phải được thực thi nghiêm ngặt trên Backend.',
    theory:
      'Client-side UI hiding chỉ phục vụ UX, không bao giờ là chốt chặn bảo mật; mọi luật Authorization (RBAC, scopes, quyền sở hữu tài nguyên) bắt buộc được kiểm chứng phía Server.',
    examTip:
      'Thấy đề mô tả "chỉ ẩn nút trên app mà API không check quyền" -> chắc chắn là lỗ hổng Authorization (Never trust the client).',
  },
  {
    id: 'MAD-SEC-12',
    topicId: 'MAD-SEC',
    difficulty: 'medium',
    keywords: ['HTTPS/TLS', 'Privacy'],
    question:
      'Đoạn cấu hình `res/xml/network_security_config.xml` dưới đây trên Android có tác dụng gì và cơ chế tương đương mặc định trên iOS được gọi là gì?',
    codeSnippet: `<network-security-config>
    <base-config cleartextTrafficPermitted="false">
        <trust-anchors>
            <certificates src="system" />
        </trust-anchors>
    </base-config>
</network-security-config>`,
    options: [
      'Cho phép ứng dụng tự do gửi dữ liệu HTTP không mã hóa tới mọi tên miền và tin cậy cả chứng chỉ do người dùng tự cài.',
      'Tự động mã hóa toàn bộ cơ sở dữ liệu Room cục bộ trên máy bằng thuật toán RSA-4096.',
      'Chặn toàn bộ kết nối mạng của ứng dụng khi thiết bị đang dùng mạng di động 4G/5G.',
      'Cấm hoàn toàn lưu lượng Cleartext HTTP (ép buộc HTTPS/TLS) và chỉ tin cậy chứng chỉ gốc của hệ thống; cơ chế tương đương trên iOS là App Transport Security (ATS).',
    ],
    correctIndex: 3,
    explanation:
      '`cleartextTrafficPermitted="false"` chặn mọi request HTTP không mã hóa (tránh vô tình gửi dữ liệu qua Cleartext HTTP do cấu hình nhầm URL hoặc redirect), còn `<certificates src="system" />` chỉ tin cậy các Certificate Authority hệ thống (bỏ qua chứng chỉ user cài thêm như proxy bắt gói trên bản Release). Cơ chế tương đương ép buộc HTTPS/TLS mặc định trên iOS là App Transport Security (ATS).',
    theory:
      'Network Security Config (Android) và App Transport Security — ATS (iOS) cho phép khai báo chính sách mạng cấp ứng dụng: chặn Cleartext HTTP, kiểm soát Trust Anchors và cấu hình Certificate Pinning.',
    examTip:
      'Cặp khái niệm chặn HTTP thường: Android = `cleartextTrafficPermitted="false"` (Network Security Config); iOS = App Transport Security (ATS).',
  },
  {
    id: 'MAD-SEC-13',
    topicId: 'MAD-SEC',
    difficulty: 'medium',
    keywords: ['Encryption', 'Secure Storage'],
    question:
      'Khi mã hóa dữ liệu người dùng có kích thước lớn (ví dụ tệp JSON cache hoặc tài liệu y tế) lưu trữ cục bộ trên thiết bị, vì sao thuật toán đối xứng AES-GCM thường được ưu tiên hơn mã hóa bất đối xứng RSA và hơn chế độ AES-ECB?',
    options: [
      'Vì AES-GCM không cần sử dụng khóa bí mật và cũng không cần vector khởi tạo (IV/Nonce).',
      'Vì AES-GCM xử lý nhanh hơn RSA rất nhiều trên dữ liệu lớn, đồng thời là chế độ mã hóa có xác thực (AEAD) đảm bảo cả tính bí mật lẫn phát hiện chỉnh sửa dữ liệu, khắc phục điểm yếu lộ mẫu của AES-ECB.',
      'Vì RSA bị cấm sử dụng hoàn toàn trên các thiết bị chạy hệ điều hành Android và iOS.',
      'Vì AES-GCM tạo ra bản mã có dung lượng nhỏ hơn 10 lần so với bản rõ gốc.',
    ],
    correctIndex: 1,
    explanation:
      'Mã hóa bất đối xứng (RSA/EC) tính toán rất chậm và có giới hạn kích thước dữ liệu theo độ dài khóa, nên thực tế chỉ dùng để trao đổi khóa/ký số (hybrid encryption). Để mã hóa dữ liệu cục bộ, AES-GCM (Authenticated Encryption with Associated Data — AEAD) vừa đạt hiệu năng cao (được tăng tốc phần cứng trên CPU di động), vừa cung cấp Authentication Tag phát hiện ciphertext bị sửa đổi, tránh hoàn toàn lỗi lộ cấu trúc dữ liệu của AES-ECB (vốn mã hóa hai khối giống nhau thành hai bản mã giống nhau).',
    theory:
      'AES-GCM (256-bit) là chuẩn khuyến nghị cho mã hóa dữ liệu đối xứng vì kết hợp hiệu năng cao và tính toàn vẹn (AEAD); tránh tuyệt đối AES-ECB và không tự chế thuật toán mật mã ("never roll your own crypto").',
    examTip:
      'Chọn thuật toán mã hóa dữ liệu cục bộ -> AES-GCM (nhanh + có xác thực toàn vẹn AEAD); thấy AES-ECB hoặc tự viết XOR/cipher -> LOẠI NGAY.',
  },
  {
    id: 'MAD-SEC-14',
    topicId: 'MAD-SEC',
    difficulty: 'medium',
    keywords: ['Secure Storage', 'Keystore/Keychain', 'Encryption'],
    question:
      'Quan sát đoạn mã Kotlin sử dụng Jetpack Security dưới đây. Cơ chế bảo vệ hai lớp mà đoạn mã này thiết lập cho dữ liệu lưu trữ hoạt động như thế nào?',
    codeSnippet: `val masterKey = MasterKey.Builder(context)
    .setKeyScheme(MasterKey.KeyScheme.AES256_GCM)
    .build()

val securePrefs = EncryptedSharedPreferences.create(
    context,
    "auth_secure_prefs",
    masterKey,
    EncryptedSharedPreferences.PrefKeyEncryptionScheme.AES256_SIV,
    EncryptedSharedPreferences.PrefValueEncryptionScheme.AES256_GCM
)`,
    options: [
      'Lưu `masterKey` dưới dạng chuỗi văn bản thuần ở dòng đầu tiên của tệp `auth_secure_prefs.xml`.',
      'Chỉ mã hóa phần giá trị (value) còn giữ nguyên tên khóa (key) dạng chữ rõ để tiện tìm kiếm nhanh.',
      'Quản lý `masterKey` (AES-256-GCM) an toàn trong Android Keystore và dùng nó bảo vệ khóa con để mã hóa cả tên khóa (AES256_SIV) lẫn giá trị (AES256_GCM) trước khi ghi xuống tệp.',
      'Gửi toàn bộ cặp key-value lên máy chủ Google Cloud để lưu trữ thay vì lưu trên bộ nhớ thiết bị.',
    ],
    correctIndex: 2,
    explanation:
      '`MasterKey` được tạo và lưu giữ bên trong Android Keystore (không xuất ra dạng plaintext trong file XML). `EncryptedSharedPreferences` sử dụng kiến trúc mã hóa khóa theo tầng: mã hóa cả tên khóa (`PrefKeyEncryptionScheme.AES256_SIV` — tất định để tra cứu được theo key) lẫn giá trị (`PrefValueEncryptionScheme.AES256_GCM` — có xác thực toàn vẹn), khiến nội dung tệp trên đĩa hoàn toàn vô nghĩa nếu bị đánh cắp mà không có quyền truy cập Keystore.',
    theory:
      'Kết hợp Android Keystore (`MasterKey`) với `EncryptedSharedPreferences` (hoặc DataStore kết hợp Tink/Keystore) giúp mã hóa cả key và value lưu tại chỗ mà không hardcode khóa mã hóa trong mã nguồn.',
    examTip:
      'Trong `EncryptedSharedPreferences`: Key dùng `AES256_SIV` (tất định để lookup), Value dùng `AES256_GCM`, còn `MasterKey` nằm trong Android Keystore.',
  },
  {
    id: 'MAD-SEC-15',
    topicId: 'MAD-SEC',
    difficulty: 'medium',
    keywords: ['Access Token', 'Encryption', 'Privacy'],
    question:
      'Một lập trình viên đưa số CMND/CCCD và email cá nhân của người dùng vào phần Payload của JWT Access Token (chuẩn JWS phổ biến) vì cho rằng "JWT đã được mã hóa nên không ai đọc được". Nhận định kỹ thuật nào là chính xác?',
    options: [
      'Sai: JWT chuẩn JWS chỉ chuyển đổi định dạng (encode) Base64URL cho Header và Payload rồi ký chữ ký số để đảm bảo tính toàn vẹn, KHÔNG che giấu nội dung — bất kỳ ai có chuỗi token đều giải mã Base64 đọc được rõ Payload.',
      'Đúng: toàn bộ phần Payload của JWT mặc định được mã hóa bằng khóa bí mật RSA-2048 của máy chủ nên không thể đọc.',
      'Đúng: chỉ các thiết bị di động có chip Secure Enclave mới có thể giải mã được phần Payload của JWT.',
      'Sai vì JWT không có phần Payload mà chỉ chứa duy nhất một chuỗi chữ ký ngẫu nhiên 32 ký tự.',
    ],
    correctIndex: 0,
    explanation:
      'JWT thông thường trên các hệ thống REST API là dạng JWS (JSON Web Signature) gồm 3 phần `Header.Payload.Signature` phân tách bởi dấu chấm. Header và Payload chỉ được encode bằng Base64URL (có thể decode ngược tức thì không cần khóa); phần Signature chỉ đảm bảo token không bị sửa đổi chứ không mã hóa nội dung. Do đó tuyệt đối không nhét mật khẩu hay dữ liệu nhạy cảm/PII không cần thiết vào JWT Payload (trừ khi dùng chuẩn JWE — JSON Web Encryption).',
    theory:
      'JWT (JWS) đảm bảo Integrity & Authenticity nhờ chữ ký số, KHÔNG đảm bảo Confidentiality vì Payload chỉ encode Base64URL; không lưu thông tin nhạy cảm hoặc bí mật trong JWT Payload.',
    examTip:
      'Cạm bẫy kinh điển về JWT: Base64URL là ENCODING (ai cũng giải được), KHÔNG phải ENCRYPTION! Chữ ký JWT chỉ chống giả mạo chứ không giấu dữ liệu.',
  },
  {
    id: 'MAD-SEC-16',
    topicId: 'MAD-SEC',
    difficulty: 'medium',
    keywords: ['Refresh Token', 'Access Token', 'Authentication'],
    question:
      'Cơ chế xoay vòng Refresh Token (Refresh Token Rotation) kèm phát hiện tái sử dụng (Reuse Detection) giúp giảm thiểu rủi ro như thế nào nếu kẻ tấn công đánh cắp được Refresh Token của người dùng?',
    options: [
      'Cho phép kẻ tấn công và người dùng hợp lệ cùng dùng chung một Refresh Token vô thời hạn để tránh gián đoạn.',
      'Mỗi lần làm mới sẽ cấp cặp Access/Refresh Token mới và vô hiệu hóa Refresh Token cũ; nếu token cũ bị dùng lại lần nữa, hệ thống phát hiện dấu hiệu bị đánh cắp và thu hồi toàn bộ chuỗi phiên để buộc xác thực lại.',
      'Tự động đổi mật khẩu tài khoản người dùng thành một chuỗi ngẫu nhiên sau mỗi 5 phút sử dụng.',
      'Biến Refresh Token thành một khóa công khai không cần lưu trữ an toàn trên thiết bị.',
    ],
    correctIndex: 1,
    explanation:
      'Với Refresh Token Rotation, mỗi Refresh Token chỉ có giá trị sử dụng một lần duy nhất: khi client dùng Refresh Token `R1` để lấy `A2 + R2`, server đánh dấu `R1` đã sử dụng. Nếu sau đó `R1` bị gửi lại (do kẻ tấn công hoặc do người dùng thật dùng token cũ sau khi kẻ tấn công đã kịp xoay sang `R2`), cơ chế Reuse Detection nhận biết ngay có sự xâm nhập và thu hồi (revoke) toàn bộ gia đình token của phiên đó.',
    theory:
      'Refresh Token Rotation (một lần dùng) kết hợp Reuse Detection giúp phát hiện sớm hành vi đánh cắp Refresh Token và chủ động thu hồi (revocation) toàn bộ phiên bị xâm phạm.',
    examTip:
      'Refresh Token Rotation = mỗi lần refresh đổi token mới + hủy token cũ; thấy token cũ xuất hiện lại -> nghi ngờ bị trộm -> revoke cả phiên.',
  },
  {
    id: 'MAD-SEC-17',
    topicId: 'MAD-SEC',
    difficulty: 'medium',
    keywords: ['Secret Key', 'Authorization', 'Reverse Engineering'],
    question:
      'Ứng dụng di động cần tích hợp một dịch vụ AI tạo sinh tính phí cao yêu cầu `MASTER_API_SECRET_KEY`. Phương án kiến trúc nào vừa bảo vệ an toàn Secret Key khỏi Reverse Engineering vừa kiểm soát được chi phí sử dụng của từng người dùng?',
    options: [
      'Chia nhỏ `MASTER_API_SECRET_KEY` thành 4 đoạn chuỗi đặt ở 4 file Kotlin khác nhau rồi ghép lại lúc chạy.',
      'Lưu `MASTER_API_SECRET_KEY` trong thư viện C++ NDK (`.so`) và gọi qua JNI để ứng dụng gọi trực tiếp API nhà cung cấp AI.',
      'Mã hóa `MASTER_API_SECRET_KEY` bằng Base64 và đặt trong file `assets/config.json` của APK.',
      'Đặt `MASTER_API_SECRET_KEY` trên Backend Proxy của chính mình; ứng dụng di động xác thực người dùng và gọi qua Backend Proxy để máy chủ kiểm tra quyền, rate-limit rồi mới gọi tới nhà cung cấp AI.',
    ],
    correctIndex: 3,
    explanation:
      'Mọi giải pháp cất giữ Secret Key trên phía client — dù tách chuỗi, giấu vào thư viện native C++ NDK hay encode Base64 — đều có thể bị trích xuất bằng công cụ dịch ngược tĩnh hoặc bắt gói/hook runtime (Frida). Kiến trúc chuẩn duy nhất cho Secret Key có tính phí/đặc quyền là giữ hoàn toàn trên Backend Proxy: client chỉ gửi yêu cầu kèm Access Token người dùng tới Backend của mình để thực hiện Authorization, hạn mức (rate limiting) và chuyển tiếp yêu cầu.',
    theory:
      'Các Secret Key có đặc quyền hoặc tính phí tuyệt đối phải nằm trên Backend Proxy (hoặc cấp short-lived scoped token từ Backend), không bao giờ nhúng vào gói ứng dụng di động.',
    examTip:
      'Mọi chiêu "tách chuỗi / Base64 / giấu vào NDK C++" trên client chỉ là làm rối; bảo vệ Secret Key thật sự LUÔN cần Backend Proxy.',
  },
  {
    id: 'MAD-SEC-18',
    topicId: 'MAD-SEC',
    difficulty: 'medium',
    keywords: ['Reverse Engineering', 'Obfuscation', 'Secret Key'],
    question:
      'Khi thực hiện phân tích tĩnh (Static Reverse Engineering) một tệp APK phát hành bằng hai công cụ phổ biến `apktool` và `JADX`, kẻ tấn công có thể thu được những thông tin gì?',
    options: [
      'Đọc được trực tiếp cơ sở dữ liệu sản xuất và mã nguồn PHP/Node.js đang chạy trên máy chủ đám mây.',
      'Giải mã tức thì khóa riêng tư TLS của máy chủ ngân hàng chỉ từ tên miền trong tệp APK.',
      'Giải nén tài nguyên (XML, Manifest, assets) và dịch ngược bytecode DEX thành mã giả Java/Kotlin dễ đọc để tìm cấu trúc API, logic nghiệp vụ phía client và các chuỗi hardcoded.',
      'Tự động sửa và đẩy trực tiếp bản cập nhật chứa mã độc lên kho Google Play mà không cần khóa ký ứng dụng.',
    ],
    correctIndex: 2,
    explanation:
      '`apktool` giải mã tài nguyên nhị phân (`AndroidManifest.xml`, layout XML, `strings.xml`, assets) và mã Smali; còn `JADX` dịch ngược tệp `classes.dex` về mã giả Java rất gần mã nguồn gốc. Qua đó, nếu lập trình viên không bật Obfuscation hoặc nhúng cứng Secret Key, endpoint nội bộ hay logic kiểm tra bản quyền phía client, kẻ tấn công có thể đọc hiểu rất nhanh. Tuy nhiên các công cụ này không tự động xâm nhập server, không lấy được private key TLS của server và không thể vượt qua cơ chế chữ ký số ứng dụng của Google Play.',
    theory:
      'Công cụ phân tích tĩnh như `apktool` (tài nguyên/Smali) và `JADX` (dịch ngược DEX sang Java) cho phép mổ xẻ nhanh bất kỳ tệp APK nào, chứng minh rằng mã nguồn phía client không bao giờ là hộp đen bí mật.',
    examTip:
      'Phân biệt công cụ dịch ngược: `apktool` / `JADX` = phân tích tĩnh (Static Analysis); `Frida` / `Objection` = can thiệp lúc chạy (Dynamic Instrumentation).',
  },
  {
    id: 'MAD-SEC-19',
    topicId: 'MAD-SEC',
    difficulty: 'medium',
    keywords: ['Obfuscation', 'Reverse Engineering'],
    question:
      'Sau khi bật cấu hình R8 Obfuscation trong `build.gradle.kts` dưới đây, bản Debug chạy bình thường nhưng bản Release bị lỗi khi giải tuần tự (deserialize) JSON trả về từ REST API bằng thư viện Gson/Moshi dùng reflection. Nguyên nhân phổ biến nhất là gì?',
    codeSnippet: `buildTypes {
    release {
        isMinifyEnabled = true
        isShrinkResources = true
        proguardFiles(
            getDefaultProguardFile("proguard-android-optimize.txt"),
            "proguard-rules.pro"
        )
    }
}`,
    options: [
      'R8 đã đổi tên các thuộc tính (field) của lớp DTO thành tên rút gọn (`a`, `b`, `c`) do thiếu annotation giữ tên (`@SerializedName`) hoặc thiếu luật `-keep` trong `proguard-rules.pro`, khiến bộ parse JSON không khớp tên trường.',
      'R8 tự động xóa toàn bộ thư viện Retrofit và OkHttp khỏi gói APK khi đặt `isMinifyEnabled = true`.',
      'R8 tự động chuyển mọi trường kiểu `String` trong lớp DTO sang kiểu `Int` để tiết kiệm bộ nhớ.',
      'Thuộc tính `isShrinkResources = true` đã xóa toàn bộ tệp JSON nhận về từ máy chủ trong lúc chạy.',
    ],
    correctIndex: 0,
    explanation:
      'Khi `isMinifyEnabled = true`, R8 đổi tên class và field để làm rối mã. Các thư viện dựa trên Reflection như Gson ánh xạ tên field trong class với tên key trong JSON; nếu field `userName` bị đổi thành `a` mà không có `@SerializedName("userName")` hoặc luật `-keep` cho gói DTO trong `proguard-rules.pro`, kết quả parse sẽ bị `null` hoặc crash. Vì vậy luôn phải kiểm thử kỹ trên bản Release có bật R8.',
    theory:
      'Khi bật R8 Obfuscation (`isMinifyEnabled = true`), các lớp dùng Reflection (DTO JSON, JNI, Parcelable) cần được bảo vệ bằng annotation (`@SerializedName`, `@Keep`) hoặc luật `-keep` trong `proguard-rules.pro` (hoặc dùng codegen như Kotlinx Serialization/Moshi codegen).',
    examTip:
      'Thấy triệu chứng "Debug chạy ngon, Release bật R8 bị null/crash khi parse JSON" -> 99% là R8 đổi tên field DTO do thiếu `@SerializedName` hoặc `-keep`.',
  },
  {
    id: 'MAD-SEC-20',
    topicId: 'MAD-SEC',
    difficulty: 'medium',
    keywords: ['Authentication', 'Keystore/Keychain', 'Reverse Engineering'],
    question:
      'Khi tích hợp xác thực vân tay/khuôn mặt bằng Android `BiometricPrompt`, vì sao việc chỉ mở khóa màn hình bên trong callback `onAuthenticationSucceeded()` (không gắn `CryptoObject`) kém an toàn hơn nhiều so với việc kết hợp `BiometricPrompt.CryptoObject` gắn khóa Android Keystore?',
    options: [
      'Vì `BiometricPrompt` không gắn `CryptoObject` không thể hiển thị biểu tượng cảm biến vân tay trên màn hình.',
      'Vì không dùng `CryptoObject` sẽ khiến ứng dụng tự động gửi ảnh dấu vân tay thô lên máy chủ API.',
      'Vì không dùng `CryptoObject` khiến `BiometricPrompt` chỉ hoạt động được khi có kết nối Wi-Fi.',
      'Vì nếu chỉ kiểm tra callback boolean, kẻ tấn công có thể dùng công cụ dynamic instrumentation (như Frida) hook và ép gọi trực tiếp `onAuthenticationSucceeded()` để vượt qua; còn với `CryptoObject`, khóa mật mã trong phần cứng Keystore chỉ được mở khóa sau xác thực sinh trắc học thật sự.',
    ],
    correctIndex: 3,
    explanation:
      'Nếu ứng dụng chỉ lắng nghe `onAuthenticationSucceeded()` rồi tự cho vào app (Event-bound auth), kẻ tấn công trên máy đã root dùng Frida có thể dễ dàng hook hàm callback này để đi thẳng vào màn hình chính mà không cần vân tay. Khi kết hợp `CryptoObject` gắn với một khóa trong Android Keystore cấu hình `setUserAuthenticationRequired(true)`, phần cứng TEE chỉ cho phép giải mã token/bí mật khi xác thực sinh trắc học thực sự thành công ở tầng OS/phần cứng.',
    theory:
      'Xác thực sinh trắc học mức bảo mật cao phải gắn chặt với mật mã (`BiometricPrompt` + `CryptoObject` + Keystore key yêu cầu user authentication) thay vì chỉ kiểm tra callback thành công ở tầng ứng dụng.',
    examTip:
      'Nhớ sự khác biệt: `BiometricPrompt` không có `CryptoObject` = dễ bị Frida bypass callback; có `CryptoObject` = phần cứng Keystore xác thực mới mở khóa giải mã.',
  },
  {
    id: 'MAD-SEC-21',
    topicId: 'MAD-SEC',
    difficulty: 'medium',
    keywords: ['HTTPS/TLS', 'Encryption'],
    question:
      'Ưu điểm bảo mật và rủi ro vận hành (trade-off) lớn nhất cần cân nhắc khi triển khai SSL/TLS Certificate Pinning trên ứng dụng di động là gì?',
    options: [
      'Ưu điểm là tăng tốc độ tải ảnh lên gấp 5 lần; rủi ro là làm tăng kích thước APK thêm hơn 100 MB.',
      'Ưu điểm là chống MITM ngay cả khi thiết bị bị cài CA giả hoặc CA bị thỏa hiệp; rủi ro là nếu chứng chỉ/khóa máy chủ thay đổi hoặc hết hạn mà không chuẩn bị backup pin, toàn bộ phiên bản app cũ sẽ mất kết nối API (brick app).',
      'Ưu điểm là không cần mua chứng chỉ TLS cho máy chủ nữa; rủi ro là ứng dụng chỉ chạy được trên Android 14.',
      'Ưu điểm là tự động mã hóa toàn bộ cơ sở dữ liệu cục bộ; rủi ro là không gửi được Header `Authorization`.',
    ],
    correctIndex: 1,
    explanation:
      'Certificate Pinning buộc ứng dụng chỉ chấp nhận chứng chỉ/khóa công khai khớp chính xác với mã băm (pin) đã cấu hình, giúp chặn đứng proxy bắt gói MITM ngay cả khi kẻ tấn công cài được chứng chỉ gốc giả vào máy. Tuy nhiên, trade-off vận hành rất lớn là tính mong manh khi xoay chứng chỉ (certificate rotation): nếu server đổi khóa mà app cũ chưa kịp cập nhật và không có backup pin, toàn bộ người dùng cũ sẽ bị lỗi kết nối hoàn toàn.',
    theory:
      'Certificate Pinning tăng cường phòng thủ chống MITM nâng cao nhưng đi kèm rủi ro vận hành khi xoay chứng chỉ; đòi hỏi quy trình quản lý vòng đời chứng chỉ chặt chẽ và luôn cấu hình Backup Pin.',
    examTip:
      'Certificate Pinning = chống MITM/CA giả cực mạnh, NHƯNG rủi ro lớn nhất là "đứt kết nối hàng loạt (app brick) khi server xoay chứng chỉ mà thiếu Backup Pin".',
  },
  {
    id: 'MAD-SEC-22',
    topicId: 'MAD-SEC',
    difficulty: 'medium',
    keywords: ['Privacy', 'Secure Storage'],
    question:
      'Đoạn mã Kotlin dưới đây thường được thêm vào các màn hình nhạy cảm như nhập mã PIN, hiển thị mã OTP hoặc thông tin thẻ ngân hàng nhằm mục đích bảo vệ quyền riêng tư nào?',
    codeSnippet: `override fun onCreate(savedInstanceState: Bundle?) {
    super.onCreate(savedInstanceState)
    window.setFlags(
        WindowManager.LayoutParams.FLAG_SECURE,
        WindowManager.LayoutParams.FLAG_SECURE
    )
    setContentView(R.layout.activity_otp_verify)
}`,
    options: [
      'Mã hóa tự động toàn bộ tin nhắn SMS OTP trước khi gửi tới nhà mạng viễn thông.',
      'Tự động khóa quyền truy cập camera và micro của mọi ứng dụng khác trên điện thoại.',
      'Ngăn chặn chụp ảnh màn hình, quay màn hình và ngăn hệ điều hành chụp ảnh thu nhỏ (thumbnail) màn hình nhạy cảm lưu lại trong danh sách Recent Apps.',
      'Ép buộc mọi yêu cầu mạng phát sinh từ Activity này sử dụng thuật toán mã hóa AES-256.',
    ],
    correctIndex: 2,
    explanation:
      'Cờ `WindowManager.LayoutParams.FLAG_SECURE` đánh dấu cửa sổ hiển thị là nội dung bảo mật: Android sẽ chặn thao tác chụp ảnh màn hình (screenshot), chặn ứng dụng quay màn hình/chia sẻ màn hình độc hại (screen recording/casting) ghi lại nội dung, và hiển thị màn hình trắng/mờ trong trình chuyển đổi Recent Apps (tránh lưu ảnh chụp màn hình chứa OTP/số dư vào bộ nhớ đệm của OS).',
    theory:
      'Sử dụng `FLAG_SECURE` trên Android (hoặc che lớp blur/snapshot khi vào nền trên iOS) giúp bảo vệ dữ liệu hiển thị nhạy cảm khỏi chụp/quay màn hình và rò rỉ qua ảnh thu nhỏ Recent Apps.',
    examTip:
      'Thấy `FLAG_SECURE` -> nhớ 3 tác dụng: chống Screenshot + chống Screen Recording + ẩn ảnh thumbnail trong Recent Apps.',
  },
  {
    id: 'MAD-SEC-23',
    topicId: 'MAD-SEC',
    difficulty: 'medium',
    keywords: ['Authentication', 'Secret Key', 'Authorization'],
    question:
      'Vì sao chuẩn bảo mật OAuth 2.0 hiện đại bắt buộc ứng dụng di động (Native Public Client) sử dụng luồng Authorization Code Flow kết hợp PKCE (Proof Key for Code Exchange) thay vì lưu `client_secret` tĩnh trong ứng dụng?',
    options: [
      'Vì ứng dụng di động là Public Client không thể giữ bí mật `client_secret` trước dịch ngược; PKCE sinh cặp `code_verifier`/`code_challenge` động cho từng phiên đăng nhập để ngăn ứng dụng độc hại chặn Authorization Code qua Custom URL Scheme.',
      'Vì OAuth 2.0 không hỗ trợ gửi yêu cầu đăng nhập từ thiết bị có màn hình nhỏ hơn 7 inch nếu có `client_secret`.',
      'Vì PKCE cho phép ứng dụng di động bỏ qua bước nhập mật khẩu và đăng nhập trực tiếp vào mọi tài khoản Google/Apple.',
      'Vì PKCE giúp lưu trữ `client_secret` trực tiếp vào URL chuyển hướng để máy chủ kiểm tra nhanh hơn.',
    ],
    correctIndex: 0,
    explanation:
      'Ứng dụng di động chạy trên thiết bị người dùng nên được phân loại là Public Client (bất kỳ `client_secret` tĩnh nào nhúng trong app đều có thể bị trích xuất). Trong luồng Authorization Code trên di động, một ứng dụng độc hại đăng ký trùng Custom URL Scheme có thể đánh cắp `authorization_code` khi trình duyệt redirect về. PKCE giải quyết triệt để bằng cách tạo chuỗi ngẫu nhiên `code_verifier` giữ trong RAM, gửi bản băm `code_challenge` lúc xin code, và chỉ ứng dụng gốc sở hữu `code_verifier` mới đổi được code lấy token.',
    theory:
      'OAuth 2.0 + PKCE là tiêu chuẩn bắt buộc cho Mobile Native Apps (Public Clients): thay thế `client_secret` tĩnh bằng `code_verifier` / `code_challenge` sinh động mỗi phiên để chống tấn công đánh cắp Authorization Code.',
    examTip:
      'Cứ thấy bài toán "OAuth 2.0 cho Mobile App (Public Client) không thể giữ `client_secret`" -> chọn ngay Authorization Code Flow + PKCE.',
  },
  {
    id: 'MAD-SEC-24',
    topicId: 'MAD-SEC',
    difficulty: 'hard',
    keywords: ['Access Token', 'Refresh Token', 'Authentication'],
    question:
      'Xét lớp OkHttp `Authenticator` viết bằng Kotlin dưới đây trong một hệ thống có bật Refresh Token Rotation. Khi màn hình Trang chủ gọi đồng thời 5 API song song đúng lúc Access Token vừa hết hạn (cả 5 đều nhận `401 Unauthorized`), sự cố nghiêm trọng nào sẽ xảy ra với đoạn mã này và cách sửa chuẩn là gì?',
    codeSnippet: `class TokenAuthenticator(
    private val tokenStore: TokenStore,
    private val authApi: AuthApi
) : Authenticator {
    override fun authenticate(route: Route?, response: Response): Request? {
        val newTokens = authApi.refreshToken(tokenStore.getRefreshToken()).execute().body()
            ?: return null
        tokenStore.save(newTokens)
        return response.request.newBuilder()
            .header("Authorization", "Bearer \${newTokens.accessToken}")
            .build()
    }
}`,
    options: [
      'OkHttp tự động gom 5 yêu cầu thành một yêu cầu duy nhất nên đoạn mã hoạt động hoàn hảo không có lỗi.',
      'Đoạn mã làm rò rỉ khóa TLS của máy chủ vì gọi `execute()` trên kết nối HTTPS.',
      'Tất cả 5 yêu cầu đều tự động chuyển sang HTTP 200 OK mà không cần Access Token mới.',
      'Xảy ra Race Condition: cả 5 luồng cùng gọi `refreshToken` bằng cùng một Refresh Token cũ; request đầu xoay token thành công khiến 4 request sau gửi lại token đã thu hồi, kích hoạt Reuse Detection làm server hủy toàn bộ phiên và đá người dùng đăng xuất oan. Cần đồng bộ hóa (`synchronized`/Mutex) và kiểm tra xem token trong `tokenStore` đã được luồng trước làm mới hay chưa.',
    ],
    correctIndex: 3,
    explanation:
      'Đây là lỗi kinh điển trong thực tế production di động (401 Refresh Token Race Condition). Khi nhiều request song song cùng nhận `401`, cả 5 thread cùng vào `authenticate()` và gửi đồng thời Refresh Token cũ. Dưới cơ chế Refresh Token Rotation, request đầu thành công và hủy token cũ; 4 request còn lại bị lỗi 401 hoặc kích hoạt cảnh báo Reuse Detection khiến backend thu hồi toàn bộ phiên đăng nhập. Giải pháp chuẩn là dùng khối `synchronized(this)` (hoặc `Mutex`), kiểm tra lại xem `tokenStore.getAccessToken()` đã khác với token của request bị 401 chưa (double-check) — nếu đã khác thì chỉ cần dùng lại token mới mà không gọi API refresh thêm lần nữa, đồng thời giới hạn số lần retry để tránh vòng lặp vô hạn.',
    theory:
      'Xử lý `401 Unauthorized` với Refresh Token Rotation bắt buộc đồng bộ hóa (lock/`synchronized`/single-flight) + kiểm tra double-check token mới nhất + giới hạn retry count để tránh Race Condition gây logout oan.',
    examTip:
      'Thấy nhiều API song song gặp `401` + `Authenticator` không có lock (`synchronized`/Mutex) -> nghĩ ngay tới Token Refresh Race Condition!',
  },
  {
    id: 'MAD-SEC-25',
    topicId: 'MAD-SEC',
    difficulty: 'hard',
    keywords: ['Keystore/Keychain', 'Encryption', 'Secret Key'],
    question:
      'Đặc tính "non-exportable key" (khóa không thể xuất ra ngoài) của Android Keystore chạy trên phần cứng bảo mật (TEE / StrongBox) và iOS Secure Enclave bảo vệ khóa mật mã theo cơ chế vật lý/kiến trúc nào?',
    options: [
      'Khóa được lưu dưới dạng văn bản rõ trong bộ nhớ RAM của ứng dụng nhưng được đặt tên biến ngẫu nhiên bằng R8.',
      'Khóa mật mã được sinh, lưu trữ và thực hiện phép toán mã hóa/ký số hoàn toàn bên trong bộ xử lý bảo mật tách biệt (TEE/StrongBox/Secure Enclave); tiến trình ứng dụng chỉ gửi dữ liệu vào và nhận kết quả ra, không bao giờ đọc được raw key bytes vào bộ nhớ tiến trình.',
      'Khóa được cắt đôi, một nửa lưu trong SharedPreferences và một nửa lưu trên máy chủ Google Play/App Store.',
      'Khóa tự động tự hủy sau mỗi lần màn hình khóa lại nên không bao giờ giải mã được dữ liệu cũ.',
    ],
    correctIndex: 1,
    explanation:
      'Hardware-backed Keystore (TEE — Trusted Execution Environment, StrongBox Keymaster) trên Android và Secure Enclave trên iOS vận hành trong môi trường phần cứng cô lập tách biệt khỏi nhân hệ điều hành chính. Khi tạo khóa với thuộc tính non-exportable, raw bytes của private/secret key không bao giờ đi vào bộ nhớ RAM của tiến trình ứng dụng; ứng dụng chỉ cầm "key handle/alias" và ủy quyền cho phần cứng thực hiện phép mã hóa/giải mã/ký số, nhờ đó ngay cả khi bộ nhớ ứng dụng bị dump, kẻ tấn công vẫn không lấy được bản sao khóa mang đi giải mã ngoại tuyến.',
    theory:
      'Khóa non-exportable trong TEE/StrongBox/Secure Enclave không bao giờ rời khỏi phần cứng bảo mật dưới dạng raw bytes; ứng dụng chỉ gọi thao tác mật mã qua API hệ thống thông qua alias.',
    examTip:
      'Non-exportable hardware key = "ứng dụng DÙNG khóa được nhưng KHÔNG BAO GIỜ đọc được raw bytes của khóa vào RAM".',
  },
  {
    id: 'MAD-SEC-26',
    topicId: 'MAD-SEC',
    difficulty: 'hard',
    keywords: ['Obfuscation', 'Reverse Engineering', 'Secret Key', 'Encryption'],
    question:
      'Một đội phát triển khẳng định: "Chúng tôi đã bật R8 Obfuscation và viết riêng một hàm giải mã XOR phức tạp để giấu Secret Key trong APK, nên kẻ tấn công không thể lấy được khóa này." Vì sao lập luận này sai lầm nghiêm trọng dưới góc độ bảo mật di động?',
    options: [
      'Vì thuật toán XOR không thể chạy được trên bộ vi xử lý ARM64 của điện thoại di động hiện đại.',
      'Vì R8 Obfuscation sẽ tự động xóa bỏ toàn bộ các phép toán XOR trong quá trình tối ưu mã nguồn.',
      'Vì hàm tự chế vi phạm nguyên tắc "never roll your own crypto", và dù che giấu tĩnh bằng Obfuscation, kẻ tấn công chỉ cần dùng công cụ dynamic instrumentation như Frida để hook trực tiếp hàm giải mã hoặc thư viện mạng lúc chạy (runtime) nhằm đọc nguyên văn Secret Key trong bộ nhớ.',
      'Vì Secret Key sau khi giải mã XOR sẽ tự động bị Google Play công khai lên trang mô tả ứng dụng.',
    ],
    correctIndex: 2,
    explanation:
      'Tự thiết kế thuật toán che giấu như XOR vừa yếu về mặt mật mã ("never roll your own crypto"), vừa hoàn toàn vô dụng trước phân tích động (Dynamic Reverse Engineering). Bởi vì cuối cùng ứng dụng vẫn phải giải mã ra Secret Key dạng plaintext trong RAM để gửi vào Header HTTP hoặc SDK; kẻ tấn công sử dụng Frida có thể gắn hook vào ngay hàm giải mã hoặc `OkHttpClient`/`URLSession` tại runtime để in ra Secret Key chỉ trong vài phút, bất kể code đã bật R8 Obfuscation.',
    theory:
      'Obfuscation và mã hóa chuỗi tự chế chỉ làm chậm phân tích tĩnh, hoàn toàn có thể bị vượt qua bằng Dynamic Instrumentation (Frida) lúc chạy; không tự chế mật mã và không cất Secret Key trên client.',
    examTip:
      'Nhớ hai quy tắc vàng: (1) Never roll your own crypto; (2) Bất cứ thứ gì app giải mã ra trong RAM lúc chạy đều có thể bị Frida đọc được.',
  },
  {
    id: 'MAD-SEC-27',
    topicId: 'MAD-SEC',
    difficulty: 'hard',
    keywords: ['HTTPS/TLS', 'Keystore/Keychain'],
    question:
      'Khi triển khai Certificate Pinning cho ứng dụng di động ở quy mô Production, vì sao các kỹ sư bảo mật khuyến nghị pin mã băm SHA-256 của Subject Public Key Info (SPKI) kèm ít nhất một Backup Pin thay vì chỉ pin nguyên tệp chứng chỉ lá (Leaf Certificate)?',
    options: [
      'Vì Leaf Certificate không chứa thông tin khóa công khai nên không thể dùng cho kết nối HTTPS.',
      'Vì Backup Pin cho phép ứng dụng tự động hạ cấp về HTTP không mã hóa khi máy chủ gặp sự cố.',
      'Vì pin SPKI tự động bỏ qua kiểm tra hạn sử dụng của chứng chỉ và không cần kết nối mạng.',
      'Vì Leaf Certificate thường xuyên thay đổi khi gia hạn định kỳ (ví dụ Let\'s Encrypt mỗi 90 ngày) dù vẫn giữ cặp khóa, còn pin SPKI + Backup Pin (khóa dự phòng đã sinh sẵn cất offline) cho phép xoay chứng chỉ/khóa an toàn mà không làm gián đoạn các phiên bản app cũ.',
    ],
    correctIndex: 3,
    explanation:
      'Chứng chỉ lá (Leaf Certificate) thay đổi toàn bộ chuỗi byte mỗi lần gia hạn (thậm chí 60–90 ngày/lần), nếu pin nguyên Leaf Certificate thì mỗi lần gia hạn buộc mọi người dùng cập nhật app trước thời hạn — rất dễ gây sập dịch vụ. Pin mã băm SHA-256 của SPKI (khóa công khai) giúp giữ nguyên pin khi gia hạn cùng cặp khóa, đồng thời cấu hình sẵn ít nhất một Backup Pin (của khóa dự phòng cất an toàn hoặc CA dự phòng) giúp doanh nghiệp có lối thoát an toàn khi khóa chính bị lộ cần xoay khẩn cấp.',
    theory:
      'Thực hành chuẩn cho Certificate Pinning: pin mã băm SHA-256 của Public Key (SPKI) + luôn có ít nhất 1 Backup Pin (và đặt expiration date hợp lý) để tránh sự cố mất kết nối khi xoay chứng chỉ.',
    examTip:
      'Trong Certificate Pinning: Public Key (SPKI) + Backup Pin luôn ưu việt hơn pin cứng duy nhất Leaf Certificate.',
  },
  {
    id: 'MAD-SEC-28',
    topicId: 'MAD-SEC',
    difficulty: 'hard',
    keywords: ['Secure Storage', 'Keystore/Keychain', 'Encryption'],
    question:
      'Một ứng dụng Android lưu token trong `EncryptedSharedPreferences` (dùng `MasterKey` nằm trong Android Keystore) nhưng giữ nguyên cấu hình mặc định `android:allowBackup="true"` mà không loại trừ tệp preferences này trong quy tắc backup. Khi người dùng đổi sang điện thoại mới và hệ thống khôi phục dữ liệu từ Google Backup, lỗi kỹ thuật nào sẽ xảy ra?',
    options: [
      'Tệp XML chứa bản mã (ciphertext) được khôi phục sang máy mới nhưng khóa trong Android Keystore KHÔNG thể sao lưu giữa các thiết bị; khi ứng dụng đọc `EncryptedSharedPreferences` sẽ giải mã thất bại, ném `AEADBadTagException` / `GeneralSecurityException` và có thể crash khi khởi động.',
      'Khóa phần cứng trong chip StrongBox tự động được gửi qua Google Drive sang máy mới giúp người dùng đăng nhập liền mạch.',
      'Hệ thống tự động giải mã tệp preferences thành văn bản thuần trước khi tải lên máy chủ sao lưu.',
      'Android từ chối cài đặt ứng dụng trên điện thoại mới cho tới khi điện thoại cũ bị xóa sạch dữ liệu.',
    ],
    correctIndex: 0,
    explanation:
      'Khóa trong Android Keystore gắn chặt với phần cứng/thiết bị hiện tại và KHÔNG bao giờ được Auto Backup sao lưu sang thiết bị khác. Nếu `android:allowBackup="true"` mà lập trình viên quên loại trừ tệp `EncryptedSharedPreferences` (qua `android:dataExtractionRules` / `android:fullBackupContent`), bản mã cũ vẫn bị chép sang máy mới trong khi máy mới sinh khóa Keystore khác -> giải mã thất bại ném `AEADBadTagException` hoặc `KeyStoreException` gây crash vòng lặp. Cần loại trừ file mã hóa khỏi backup và xử lý fallback xóa/tạo lại khi lỗi giải mã.',
    theory:
      'Khóa Android Keystore không thể backup sang thiết bị khác; luôn phải loại trừ các tệp Secure Storage (`EncryptedSharedPreferences`) khỏi Android Auto Backup (hoặc tắt `allowBackup`) để tránh crash do lệch khóa khi chuyển máy.',
    examTip:
      'Cạm bẫy thực tế cực hay gặp: `EncryptedSharedPreferences` + `allowBackup="true"` (không exclude) -> đổi máy mới là crash `AEADBadTagException`!',
  },
  {
    id: 'MAD-SEC-29',
    topicId: 'MAD-SEC',
    difficulty: 'hard',
    keywords: ['Authorization', 'Access Token', 'Privacy'],
    question:
      'Một ứng dụng thương mại điện tử kiểm tra JWT Access Token hợp lệ và xác nhận token có chứa scope `orders:read`. Tuy nhiên, khi người dùng A (ID `101`) thay đổi tham số đường dẫn để gọi `GET /api/v1/orders/999` (đơn hàng thuộc về người dùng B, ID `202`), máy chủ vẫn trả về đầy đủ địa chỉ nhà và số điện thoại của người dùng B. Phân tích lỗ hổng và hướng khắc phục đúng chuẩn là gì?',
    options: [
      'Lỗi thuộc về thiếu Obfuscation phía client; chỉ cần bật R8 để che giấu đường dẫn `/api/v1/orders/{id}` là khắc phục triệt để.',
      'Lỗi do chưa sử dụng Refresh Token Rotation; cần rút ngắn thời hạn Access Token xuống còn 1 phút.',
      'Lỗi thiếu phân quyền mức đối tượng (Broken Object Level Authorization — BOLA/IDOR): hệ thống mới kiểm tra Authentication và scope chung mà chưa kiểm tra quyền sở hữu; Backend bắt buộc đối chiếu `userId` (`sub`) lấy từ token đã xác thực với `ownerId` của đơn hàng trong truy vấn DB (và trả `403`/`404` nếu không khớp).',
      'Lỗi do không đặt `FLAG_SECURE` trên màn hình chi tiết đơn hàng của người dùng A.',
    ],
    correctIndex: 2,
    explanation:
      'Có JWT hợp lệ (Authentication) và có scope `orders:read` (chỉ xác nhận được phép đọc đơn hàng nói chung) là CHƯA ĐỦ để bảo vệ dữ liệu riêng tư giữa các người dùng. Đây là lỗ hổng BOLA / IDOR (Broken Object Level Authorization — đứng đầu OWASP API Security Top 10): Backend phải luôn trích xuất danh tính người dùng từ claims đã xác thực chữ ký trong token (không lấy `userId` từ query/body client gửi lên) và ràng buộc điều kiện `WHERE id = :orderId AND owner_id = :authUserId` trước khi trả dữ liệu.',
    theory:
      'Authorization không dừng ở kiểm tra vai trò/scope chung mà phải thực thi đến mức đối tượng (Object-Level Authorization) trên Backend bằng cách đối chiếu chủ sở hữu tài nguyên với danh tính đã xác thực trong Access Token.',
    examTip:
      'Thấy user A đổi ID trong URL (`/orders/999`) mà xem được dữ liệu user B dù đã có JWT -> chắc chắn là BOLA / IDOR (thiếu Object-Level Authorization phía Backend).',
  },
  {
    id: 'MAD-SEC-30',
    topicId: 'MAD-SEC',
    difficulty: 'hard',
    keywords: ['Privacy', 'Authorization'],
    question:
      'Trước khi phát hành một bản cập nhật ứng dụng di động có tích hợp thêm SDK phân tích hành vi và SDK quảng cáo bên thứ ba lên Google Play và Apple App Store, yêu cầu tuân thủ quyền riêng tư (Privacy Compliance) nào sau đây là bắt buộc đối với đội ngũ phát triển?',
    options: [
      'Chỉ cần khai báo dữ liệu do mã nguồn nội bộ của công ty tự thu thập, còn dữ liệu do SDK bên thứ ba thu thập thì hoàn toàn thuộc trách nhiệm của nhà cung cấp SDK.',
      'Kiểm toán và khai báo đầy đủ, trung thực mọi loại dữ liệu bị thu thập/chia sẻ bởi cả ứng dụng lẫn toàn bộ SDK bên thứ ba trong Play Data Safety & App Store Privacy Labels, xin sự đồng ý minh bạch (như ATT trên iOS khi tracking) và cung cấp cơ chế xóa tài khoản/dữ liệu người dùng theo chuẩn GDPR.',
      'Chỉ cần ẩn các màn hình thu thập dữ liệu khi đội ngũ kiểm duyệt Store mở ứng dụng, sau khi duyệt xong mới bật lại từ xa.',
      'Chỉ cần đặt đường dẫn chính sách bảo mật (Privacy Policy) trong mã nguồn comment của tệp `MainActivity.kt` mà không cần hiển thị cho người dùng.',
    ],
    correctIndex: 1,
    explanation:
      'Cả Google Play (Data Safety section) và Apple App Store (Privacy Nutrition Labels + App Tracking Transparency — ATT) đều quy định nhà phát hành ứng dụng chịu trách nhiệm toàn bộ cho dữ liệu được thu thập bởi cả mã nguồn riêng lẫn mọi thư viện/SDK bên thứ ba tích hợp trong app. Ngoài ra, quy định bảo vệ dữ liệu (như GDPR và chính sách bắt buộc của Google/Apple) yêu cầu minh bạch mục đích thu thập, xin đồng ý (consent) rõ ràng trước khi theo dõi chéo ứng dụng và cung cấp luồng xóa tài khoản/dữ liệu cá nhân dễ tiếp cận.',
    theory:
      'Tuân thủ Mobile Privacy (GDPR, Play Data Safety, App Store Privacy Labels/ATT) bao trùm cả third-party SDK: phải kiểm toán SDK, khai báo trung thực dữ liệu thu thập/chia sẻ, xin consent minh bạch và hỗ trợ quyền xóa dữ liệu của người dùng.',
    examTip:
      'Nguyên tắc Store Review: nhà phát hành chịu trách nhiệm 100% cho cả dữ liệu mà Third-party SDK thu thập — quên khai báo SDK trong Data Safety/Privacy Labels là lý do bị từ chối (reject) phổ biến.',
  },
];
