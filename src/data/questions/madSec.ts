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
      'Authentication mã hóa phiên làm việc trên đường truyền TLS, còn Authorization giải mã và kiểm tra tính toàn vẹn gói tin JSON.',
      'Authentication xác minh danh tính người dùng ("bạn là ai?"), còn Authorization xác định quyền hạn truy cập ("bạn được làm gì?").',
      'Authentication kiểm tra quyền theo vai trò trên thiết bị di động, còn Authorization đối chiếu chứng chỉ số của máy chủ API.',
      'Authentication dùng để cấp quyền vai trò Admin/User cho tài khoản, còn Authorization dùng để kiểm tra mật khẩu và mã OTP.',
    ],
    correctIndex: 1,
    hint: 'Hãy đối chiếu hai câu hỏi nền tảng của kiểm soát truy cập: bước nào kiểm chứng danh tính trước và bước nào quyết định quyền thao tác sau?',
    explanation:
      'Authentication (xác thực) trả lời câu hỏi "Bạn là ai?" thông qua mật khẩu, OTP, sinh trắc học hoặc OAuth2/OIDC; sau khi đã xác thực danh tính, Authorization (phân quyền) trả lời câu hỏi "Bạn được phép làm gì?" dựa trên vai trò (RBAC), scope hoặc quyền sở hữu dữ liệu. Việc gán vai trò cho AuthN và kiểm tra mật khẩu/OTP cho AuthZ là đảo ngược hai khái niệm; còn mã hóa đường truyền hay kiểm tra chứng chỉ máy chủ thuộc tầng vận chuyển TLS.',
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
      'Để gửi kèm cả hai token trong mọi yêu cầu API nhằm đối chiếu chéo chữ ký số và ngăn chặn tấn công phát lại gói tin.',
      'Để dùng Access Token cho các yêu cầu đọc dữ liệu (GET) và chỉ dùng riêng Refresh Token cho các yêu cầu ghi dữ liệu (POST/PUT).',
      'Để mã hóa thân gói tin HTTP bằng Access Token ở phía client rồi dùng Refresh Token giải mã lại phản hồi trả về từ máy chủ.',
      'Để Access Token sống ngắn hạn (giảm thiệt hại khi lộ), còn Refresh Token sống dài hơn, cất kỹ và chỉ dùng xin cấp Access Token mới.',
    ],
    correctIndex: 3,
    hint: 'So sánh tần suất phơi nhiễm của token đi kèm mọi API call với token chỉ dùng khi phiên hết hạn để cân bằng bảo mật và trải nghiệm.',
    explanation:
      'Access Token được đính kèm trong hầu hết request API nên có bề mặt phơi nhiễm lớn; đặt thời hạn sống ngắn (vài phút đến vài chục phút) giúp giới hạn thiệt hại nếu bị lộ. Refresh Token có vòng đời dài hơn, được cất trong Secure Storage và chỉ gửi tới endpoint làm mới khi Access Token hết hạn, giúp duy trì trải nghiệm đăng nhập liền mạch. Hai token không gửi đồng thời trên mọi API, không phân chia theo GET/POST và không dùng để mã hóa body HTTP.',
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
      'Vì URL query string hay bị ghi rõ vào log của proxy, web server, CDN và lịch sử điều hướng, dễ làm rò rỉ Access Token.',
      'Vì giao thức TLS chỉ mã hóa phần HTTP Header và Body còn giữ nguyên phần URL cùng Query String ở dạng văn bản rõ trên mạng.',
      'Vì chuẩn JWT quy định bắt buộc chữ ký số chỉ hợp lệ khi máy chủ trích xuất token từ Header `Authorization` thay vì URL.',
      'Vì OkHttp và URLSession tự động lưu đệm (cache) vĩnh viễn mọi URL có chứa tham số query vào bộ nhớ ngoài không mã hóa.',
    ],
    correctIndex: 0,
    hint: 'Dù HTTPS mã hóa toàn bộ gói tin HTTP trên đường truyền, thành phần nào của yêu cầu thường bị ghi nguyên văn vào access log phía máy chủ/proxy?',
    explanation:
      'Dù HTTPS/TLS mã hóa cả URL, Header và Body khi truyền trên mạng, phần URL kèm Query String lại thường bị ghi nguyên văn vào access log của reverse proxy, web server, CDN, hệ thống analytics/crash report và lịch sử điều hướng WebView, dẫn tới rò rỉ Access Token. Truyền token trong Header `Authorization: Bearer` qua HTTPS là chuẩn RFC 6750 giúp tránh rò rỉ ngoài ý muốn. Chuẩn JWT không ràng buộc nơi truyền về mặt chữ ký và OkHttp cũng không tự lưu URL ra bộ nhớ ngoài.',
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
      'Vì Android tự động xóa sạch các tệp `SharedPreferences` và SQLite không mã hóa mỗi khi thiết bị khởi động lại hoặc cập nhật OS.',
      'Vì `SharedPreferences` và SQLite cục bộ mặc định được đồng bộ công khai lên Google Drive dưới dạng không cần mật khẩu tài khoản.',
      'Vì trên máy root/jailbreak, qua bản sao lưu hoặc trên External Storage, kẻ tấn công dễ trích xuất file rõ để chiếm đoạt phiên.',
      'Vì mọi ứng dụng khác trên cùng thiết bị Android đều có quyền đọc trực tiếp thư mục `/data/data/` của nhau mà không cần đặc quyền.',
    ],
    correctIndex: 2,
    hint: 'Sandbox ứng dụng có còn bảo vệ được tệp plaintext khi thiết bị bị root/jailbreak, trích xuất backup, hoặc khi dữ liệu đặt trên External Storage không?',
    explanation:
      '`SharedPreferences` lưu tệp XML văn bản thuần trong `/data/data/<package>/shared_prefs/` và SQLite thường lưu dữ liệu rõ; trên thiết bị đã root/jailbreak, qua bản sao lưu không bảo vệ hoặc đặc biệt là trên External Storage (vốn chia sẻ giữa nhiều ứng dụng), kẻ tấn công dễ dàng trích xuất token để chiếm đoạt phiên. Sandbox Android ngăn app thường đọc `/data/data/` của nhau trên máy chưa root, nhưng không thể thay thế mã hóa tại chỗ (Secure Storage như EncryptedSharedPreferences/Keystore hay iOS Keychain).',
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
      'Lưu trữ tệp khóa ký phát hành ứng dụng (`.jks` / Provisioning Profile) để Google Play và App Store xác minh nhà phát triển.',
      'Cung cấp cơ sở dữ liệu quan hệ mã hóa toàn phần thay thế trực tiếp cho Room/SQLite để lưu hàng triệu bản ghi người dùng.',
      'Đóng vai trò máy chủ cấp phát và xoay vòng chứng chỉ TLS tự động giữa ứng dụng di động và cụm API Gateway phía sau.',
      'Quản lý khóa mật mã và bí mật cấp hệ điều hành nhờ phần cứng bảo vệ (TEE/StrongBox, Secure Enclave), chống trích xuất.',
    ],
    correctIndex: 3,
    hint: 'Đừng nhầm với tệp `.jks` ký bản build; hãy nghĩ tới thành phần hệ điều hành gắn chip bảo mật giúp lưu khóa mã hóa và bí mật nhỏ an toàn.',
    explanation:
      'Android Keystore (bảo vệ khóa mật mã trong TEE hoặc chip bảo mật StrongBox) và iOS Keychain (kết hợp Secure Enclave) là nền tảng cấp hệ điều hành giúp sinh, lưu giữ và sử dụng khóa mật mã/bí mật nhỏ an toàn, ngăn trích xuất trái phép. Không nên nhầm Android Keystore System với tệp keystore `.jks` dùng để ký APK phát hành; nó cũng không phải cơ sở dữ liệu lớn thay thế Room/SQLite hay máy chủ cấp phát chứng chỉ TLS.',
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
      'Ngăn kẻ tấn công dịch ngược tệp APK/IPA để đọc các chuỗi hằng số và cấu trúc đường dẫn API nhúng trong ứng dụng.',
      'Chống nghe lén, chỉnh sửa gói tin trên đường truyền (MITM / Eavesdropping) đồng thời xác thực đúng danh tính máy chủ.',
      'Ngăn kẻ tấn công dùng thiết bị đã root đọc trực tiếp Access Token đang lưu trong `SharedPreferences` không mã hóa.',
      'Ngăn người dùng đã đăng nhập thay đổi tham số ID tài khoản để truy vấn trái phép số dư của khách hàng khác trên máy chủ.',
    ],
    correctIndex: 1,
    hint: 'Wi-Fi công cộng tạo rủi ro trực tiếp ở tầng đường truyền mạng (data in transit) chứ không phải dữ liệu tại chỗ hay phân quyền phía server.',
    explanation:
      'HTTPS (HTTP trên nền TLS) mang lại ba bảo đảm cốt lõi cho dữ liệu đang truyền (data in transit) trên mạng không tin cậy như Wi-Fi công cộng: tính bí mật (chống nghe lén), tính toàn vẹn (chống chỉnh sửa gói tin) và xác thực máy chủ qua chứng chỉ số (chống MITM). Ngược lại, chống dịch ngược cần Obfuscation/không lưu secret trên client, bảo vệ token trên máy cần Secure Storage, còn chống đọc chéo tài khoản cần Object-Level Authorization ở Backend.',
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
      'Vì tệp APK/IPA nằm hoàn toàn trong tay người dùng; kẻ tấn công dễ giải nén và dịch ngược để trích xuất mọi chuỗi tĩnh này.',
      'Vì giá trị khai báo trong `BuildConfig` và `strings.xml` tự động bị gửi công khai lên phần siêu dữ liệu ứng dụng trên Google Play.',
      'Vì hệ thống biên dịch Gradle sẽ tự động xóa sạch mọi hằng số chứa từ khóa bí mật khi xây dựng bản phát hành có bật R8.',
      'Vì Android chỉ cho phép đọc các hằng số trong `BuildConfig` ở bản Debug và trả về chuỗi rỗng trên các thiết bị chưa root.',
    ],
    correctIndex: 0,
    hint: 'Hãy nghĩ về quyền kiểm soát vật lý đối với tệp APK/IPA sau khi phát hành: bất kỳ chuỗi tĩnh nào đóng gói bên trong đều có thể bị kiểm tra thế nào?',
    explanation:
      'Tệp APK/IPA được tải trực tiếp xuống thiết bị của người dùng nên bất kỳ chuỗi bí mật nào đóng gói bên trong (`BuildConfig`, `strings.xml`, hằng số Kotlin hay thư viện `.so`) đều có thể bị giải nén và trích xuất dễ dàng qua `apktool`, `JADX` hoặc `strings`. Các hằng số này không bị Google Play công khai lên trang cửa hàng, cũng không bị Gradle tự xóa hay biến thành chuỗi rỗng trên bản Release — chính vì chúng vẫn tồn tại trong gói cài đặt nên mới gây lộ khóa.',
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
      'Mã hóa toàn bộ chuỗi hằng số và bytecode DEX bằng AES-256 khiến công cụ như `JADX` không thể mở hoặc đọc được tệp APK.',
      'Chặn hoàn toàn công cụ can thiệp runtime như Frida gắn hook vào các phương thức xác thực và lớp mạng của ứng dụng.',
      'Thay thế việc kiểm tra quyền truy cập ở Backend bằng cách niêm phong mã nguồn phía client không thể bị chỉnh sửa hay đóng gói lại.',
      'Rút gọn tên class, phương thức, biến và xóa mã thừa nhằm tăng chi phí dịch ngược, nhưng không mang lại bảo mật tuyệt đối.',
    ],
    correctIndex: 3,
    hint: 'Obfuscation thuộc nhóm phòng thủ theo chiều sâu làm chậm quá trình đọc hiểu mã dịch ngược, chứ không phải mật mã học hay chốt chặn tuyệt đối.',
    explanation:
      'R8/ProGuard rút gọn tên định danh (`LoginRepository` -> `a.b`) và xóa mã thừa (shrinking), giúp giảm kích thước APK và tăng thời gian/chi phí cho kẻ tấn công khi đọc mã giả sau dịch ngược. Tuy nhiên R8 mặc định KHÔNG mã hóa chuỗi hằng số bằng AES, không chặn được công cụ dynamic instrumentation như Frida, và không bao giờ thay thế được xác thực/phân quyền phía Backend.',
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
      'Vì AES chỉ hỗ trợ dữ liệu nhị phân cố định 16 byte nên không thể mã hóa các chuỗi mật khẩu có độ dài thay đổi của người dùng.',
      'Vì Argon2 và bcrypt cho phép máy chủ giải mã ngược mật khẩu khi cần hỗ trợ khôi phục tài khoản mà vẫn chống được lộ bảng băm.',
      'Vì băm một chiều có salt giúp không giải mã ngược được mật khẩu, chống rainbow table và làm chậm mạnh tấn công brute-force.',
      'Vì SHA-256 đã bị phá vỡ hoàn toàn khả năng chống va chạm nên hai mật khẩu bất kỳ luôn tạo ra cùng một chuỗi băm giống nhau.',
    ],
    correctIndex: 2,
    hint: 'Mật khẩu chỉ cần kiểm tra khớp lúc đăng nhập chứ không bao giờ cần khôi phục bản rõ; còn thuật toán băm quá nhanh lại có lợi cho kẻ tấn công dùng GPU.',
    explanation:
      'Hệ thống không bao giờ cần giải mã ngược mật khẩu mà chỉ đối chiếu bản băm khi đăng nhập, nên phải dùng Password Hashing một chiều thay vì Encryption hai chiều (AES — nếu lộ khóa sẽ lộ toàn bộ mật khẩu). Dùng Argon2/bcrypt với salt ngẫu nhiên riêng từng user chống rainbow table và có chi phí tính toán/bộ nhớ cao để làm chậm cực mạnh brute-force bằng GPU (điều SHA-256 quá nhanh không làm được). Lưu ý SHA-256 không hề bị gãy va chạm hoàn toàn, vấn đề của nó khi lưu mật khẩu là quá nhanh và thiếu salt.',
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
      'Bật `HttpLoggingInterceptor.Level.BODY` trên bản Release kèm mã hóa Base64 để đội vận hành dễ tra cứu token và lỗi phản hồi.',
      'Chỉ thu thập dữ liệu tối thiểu cho nghiệp vụ và che hoặc loại bỏ hoàn toàn PII, token, mật khẩu khỏi log và crash report production.',
      'Thu thập sẵn danh bạ, vị trí và định danh thiết bị ngay lúc đăng ký rồi gắn cờ ẩn trên giao diện để dự phòng cho các tính năng mở rộng về sau.',
      'Ghi lại số điện thoại và Access Token của phiên gặp lỗi vào tệp nhật ký nội bộ rồi đính kèm tự động vào báo cáo Crashlytics.',
    ],
    correctIndex: 1,
    hint: '"Data Minimization" nhấn mạnh nguyên tắc chỉ lấy đúng dữ liệu cần thiết và tuyệt đối không để lọt dữ liệu nhạy cảm vào kênh chẩn đoán production.',
    explanation:
      'Data Minimization yêu cầu chỉ thu thập đúng những trường dữ liệu phục vụ tính năng đã minh bạch với người dùng, đồng thời che/loại bỏ hoàn toàn PII, mật khẩu và Access Token khỏi production logs và crash reports (tắt `HttpLoggingInterceptor.Level.BODY` ở bản Release). Mã hóa Base64 không phải bảo mật vì ai cũng giải mã được; thu thập dữ liệu dự phòng cho tương lai vi phạm Data Minimization; còn gửi token hay số điện thoại lên Crashlytics gây rò rỉ nghiêm trọng sang dịch vụ bên thứ ba.',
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
      'Broken Access Control: tài khoản `STAFF` vẫn dùng token hợp lệ gọi thẳng API `DELETE` bỏ qua UI; phân quyền phải kiểm tra ở Backend.',
      'Cross-Site Request Forgery (CSRF): kẻ tấn công lợi dụng trình duyệt hoặc WebView trên máy di động gửi ngầm yêu cầu `DELETE` mà không cần Access Token.',
      'Insecure Transport Layer: vì ứng dụng chưa bật Certificate Pinning nên kẻ tấn công mới nhìn thấy được nút bấm đã bị ẩn trên giao diện.',
      'Không tồn tại lỗ hổng nghiêm trọng vì khi bật R8 Obfuscation trên bản Release, tài khoản `STAFF` không thể biết đường dẫn API `DELETE`.',
    ],
    correctIndex: 0,
    hint: 'Việc ẩn nút trên giao diện di động có ngăn được người dùng trích xuất token của chính họ rồi gửi request HTTP trực tiếp tới API không?',
    explanation:
      'Ẩn nút trên UI chỉ phục vụ trải nghiệm người dùng (UX), hoàn toàn không phải rào cản bảo mật vì kẻ tấn công có thể dùng token hợp lệ của tài khoản `STAFF` gọi trực tiếp `DELETE /api/orders/{id}` qua Postman/curl hoặc proxy. Đây là lỗi Broken Access Control (phân quyền phía client); mọi luật Authorization bắt buộc phải kiểm chứng trên Backend theo nguyên tắc "Never trust the client". R8 Obfuscation hay Certificate Pinning không giải quyết lỗi thiếu kiểm tra vai trò ở máy chủ.',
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
      'Bật Certificate Pinning cứng cho mọi tên miền API bằng danh sách chứng chỉ nội bộ; cơ chế tương đương trên iOS là Keychain Access Groups.',
      'Cho phép cả HTTP và HTTPS nhưng chỉ chấp nhận chứng chỉ tự ký do người dùng cài thêm; cơ chế tương đương trên iOS là Secure Enclave.',
      'Ép buộc xác thực TLS hai chiều (mTLS) yêu cầu thiết bị di động gửi kèm chứng chỉ client hợp lệ; cơ chế tương đương trên iOS là App Tracking Transparency.',
      'Cấm Cleartext HTTP (ép dùng HTTPS/TLS) và chỉ tin cậy chứng chỉ gốc hệ thống; cơ chế tương đương trên iOS là App Transport Security (ATS).',
    ],
    correctIndex: 3,
    hint: 'Đọc kỹ hai thuộc tính `cleartextTrafficPermitted="false"` và `<certificates src="system" />` để phân biệt chặn HTTP thường với Pinning hay mTLS.',
    explanation:
      '`cleartextTrafficPermitted="false"` chặn mọi kết nối HTTP không mã hóa (ép dùng HTTPS/TLS), còn `<certificates src="system" />` chỉ tin cậy các CA gốc của hệ điều hành (từ chối chứng chỉ do người dùng tự cài như proxy bắt gói trên bản Release). Cơ chế tương đương ép buộc HTTPS mặc định trên iOS là App Transport Security (ATS). Đoạn XML này không khai báo `<pin-set>` (Certificate Pinning) và cũng không cấu hình mTLS.',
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
      'Vì AES-GCM không cần tạo IV/Nonce ngẫu nhiên cho từng lần mã hóa nên giảm rủi ro lập trình viên dùng lại IV hơn so với AES-CBC và RSA.',
      'Vì AES-GCM nhanh hơn RSA nhiều trên dữ liệu lớn và cung cấp mã hóa có xác thực (AEAD), tránh lỗi lộ mẫu cấu trúc của AES-ECB.',
      'Vì RSA chỉ hỗ trợ ký số chứ không hỗ trợ mã hóa dữ liệu, còn AES-ECB bị Android Keystore ngừng hỗ trợ hoàn toàn từ Android 10.',
      'Vì AES-GCM vừa mã hóa vừa nén dữ liệu đầu vào theo thuật toán không mất mát nên giúp giảm đáng kể dung lượng bộ nhớ máy.',
    ],
    correctIndex: 1,
    hint: 'So sánh tốc độ xử lý dữ liệu lớn giữa mật mã đối xứng và bất đối xứng, cùng khả năng kiểm tra toàn vẹn (AEAD) và tránh lộ mẫu lặp.',
    explanation:
      'Mã hóa bất đối xứng như RSA rất chậm và bị giới hạn kích thước khối theo độ dài khóa nên chỉ dùng để bọc khóa hoặc ký số. Đối với dữ liệu lớn lưu cục bộ, AES-GCM nhanh hơn rất nhiều (có tăng tốc phần cứng trên CPU di động), đồng thời là chế độ AEAD cung cấp Authentication Tag phát hiện bản mã bị chỉnh sửa và dùng IV/Nonce ngẫu nhiên để khắc phục hoàn toàn lỗi lộ mẫu dữ liệu giống nhau của AES-ECB. Lưu ý AES-GCM vẫn BẮT BUỘC dùng IV/Nonce duy nhất cho mỗi lần mã hóa và không phải thuật toán nén dữ liệu.',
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
      'Lưu `masterKey` mã hóa Base64 ngay đầu tệp `auth_secure_prefs.xml` rồi dùng khóa đó mã hóa trực tiếp từng dòng dữ liệu.',
      'Chỉ mã hóa phần giá trị bằng `AES256_GCM` còn giữ nguyên toàn bộ tên khóa dạng văn bản thuần để vẫn tra cứu nhanh được theo tên key.',
      'Quản lý `masterKey` trong Android Keystore để bảo vệ khóa con mã hóa cả tên khóa (`AES256_SIV`) lẫn giá trị (`AES256_GCM`).',
      'Mã hóa toàn bộ tệp XML thành một khối nhị phân duy nhất bằng `AES256_SIV` và gửi `masterKey` lên Google Cloud để sao lưu.',
    ],
    correctIndex: 2,
    hint: 'Để ý 2 tham số cuối (`PrefKeyEncryptionScheme` và `PrefValueEncryptionScheme`) cùng nơi lưu trữ thực sự của `MasterKey`.',
    explanation:
      '`MasterKey` được tạo và quản lý an toàn trong Android Keystore (không lưu dưới dạng plaintext/Base64 trong XML và không đẩy lên Google Cloud). `EncryptedSharedPreferences` áp dụng mã hóa phân tầng (envelope encryption): dùng `MasterKey` bảo vệ bộ khóa con để mã hóa cả tên khóa (`AES256_SIV` — tất định để tra cứu được theo key) lẫn phần giá trị (`AES256_GCM` — có xác thực toàn vẹn AEAD) trước khi ghi xuống tệp.',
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
      'Sai: JWS chỉ encode Base64URL cho Header/Payload và ký số chống sửa đổi chứ không mã hóa, nên ai có chuỗi token đều đọc được Payload.',
      'Đúng: khi ký bằng thuật toán `RS256` hoặc `HS256`, toàn bộ Payload được mã hóa bằng khóa bí mật máy chủ nên client không thể đọc trực tiếp.',
      'Đúng một phần: Payload chỉ đọc được trên thiết bị đã đăng nhập vì chữ ký JWT gắn liền với khóa phần cứng của trình duyệt hoặc app di động.',
      'Sai: chuẩn JWS không cho phép chứa trường tùy biến như email hay CCCD trong Payload mà chỉ chấp nhận các claim chuẩn như `sub` và `exp`.',
    ],
    correctIndex: 0,
    hint: 'Hãy phân biệt rõ Encoding (Base64URL), Signing (chữ ký số JWS đảm bảo toàn vẹn) và Encryption (mã hóa che giấu nội dung JWE).',
    explanation:
      'JWT phổ biến trong REST API là chuẩn JWS (JSON Web Signature) gồm `Header.Payload.Signature`. Header và Payload chỉ được encode bằng Base64URL (bất kỳ ai có chuỗi token đều decode đọc rõ nội dung mà không cần khóa); phần chữ ký (`HS256`/`RS256`) chỉ chứng minh tính toàn vẹn và nguồn gốc chứ không mã hóa Payload. JWS cho phép chứa custom claims nhưng tuyệt đối không nên đưa dữ liệu nhạy cảm/PII không cần thiết vào (trừ khi dùng chuẩn JWE — JSON Web Encryption).',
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
      'Vẫn giữ Refresh Token cũ hợp lệ trong khoảng 24 giờ sau khi xoay để tránh làm gián đoạn đồng bộ, chỉ chặn khi vượt quá giới hạn tần suất gọi.',
      'Mỗi lần làm mới sẽ cấp cặp token mới và hủy Refresh Token cũ; nếu token cũ bị gửi lại, server phát hiện xâm nhập và thu hồi cả chuỗi phiên.',
      'Chỉ đổi mới Access Token trong mỗi lần gọi `/refresh` còn giữ nguyên Refresh Token ban đầu nhưng tự động ràng buộc chặt vào địa chỉ IP hiện tại.',
      'Từ chối riêng yêu cầu gửi trùng Refresh Token cũ và vẫn giữ cho phiên của Refresh Token mới nhất hoạt động bình thường để không ảnh hưởng UX.',
    ],
    correctIndex: 1,
    hint: 'Khi một Refresh Token dùng một lần đã bị xoay sang thế hệ mới nhưng vẫn xuất hiện lại ở server, điều đó chứng tỏ chuyện gì đã xảy ra?',
    explanation:
      'Với Refresh Token Rotation, mỗi Refresh Token chỉ được dùng đúng một lần: khi đổi `R1` lấy `A2 + R2`, server đánh dấu `R1` đã tiêu thụ. Nếu sau đó `R1` tiếp tục bị gửi lại (do kẻ tấn công dùng bản sao đánh cắp hoặc do người dùng thật gọi sau khi kẻ tấn công đã xoay sang `R2`), Reuse Detection lập tức phát hiện dấu hiệu rò rỉ và thu hồi toàn bộ gia đình token của phiên đó để buộc xác thực lại. Giữ token cũ còn hạn 24 giờ hay chỉ từ chối riêng request trùng mà vẫn để phiên của kẻ tấn công sống đều không ngăn được chiếm đoạt phiên.',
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
      'Chia nhỏ `MASTER_API_SECRET_KEY` thành nhiều mảng byte rồi ghép động bằng phép toán dịch bit trong mã nguồn Kotlin đã bật R8.',
      'Đặt `MASTER_API_SECRET_KEY` bên trong thư viện native C++ NDK (`.so`) và gọi qua JNI để ứng dụng kết nối trực tiếp tới dịch vụ AI.',
      'Mã hóa `MASTER_API_SECRET_KEY` trong tệp `assets/config.json` bằng khóa AES suy dẫn từ chữ ký SHA-256 của ứng dụng lúc chạy.',
      'Giữ `MASTER_API_SECRET_KEY` trên Backend Proxy riêng; app xác thực user rồi gọi qua Proxy để kiểm tra quyền và rate-limit.',
    ],
    correctIndex: 3,
    hint: 'Bất kỳ giải pháp nào vẫn để app gọi trực tiếp nhà cung cấp AI bằng khóa tổng đều buộc khóa đó phải xuất hiện đâu đó trên thiết bị người dùng.',
    explanation:
      'Mọi cách cất giữ Secret Key phía client — dù tách mảng byte, giấu trong thư viện C++ NDK (`.so`) hay mã hóa trong `assets` bằng khóa suy dẫn từ chữ ký app — đều có thể bị trích xuất bằng dịch ngược tĩnh hoặc hook runtime (Frida) ngay khi app giải mã khóa để gửi vào HTTP Header. Kiến trúc đúng chuẩn là đặt `MASTER_API_SECRET_KEY` hoàn toàn trên Backend Proxy: client xác thực người dùng và gửi yêu cầu qua Proxy để máy chủ kiểm tra quyền, áp đặt rate-limit theo tài khoản rồi mới gọi tới nhà cung cấp AI.',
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
      'Chặn và sửa đổi trực tiếp giá trị trả về của các hàm xác thực sinh trắc học ngay trong bộ nhớ RAM khi ứng dụng đang chạy.',
      'Trích xuất được khóa riêng tư của máy chủ API và lịch sử truy vấn cơ sở dữ liệu sản xuất thông qua các đường dẫn trong APK.',
      'Giải nén tài nguyên (XML, Manifest, assets) và dịch ngược DEX sang mã giả Java/Kotlin để soi cấu trúc API, logic client và chuỗi tĩnh.',
      'Ký lại bản APK đã chỉnh sửa bằng đúng khóa phát hành gốc của nhà phát triển để tự động ghi đè bản cập nhật trên Google Play.',
    ],
    correctIndex: 2,
    hint: 'Phân tích tĩnh (Static Analysis) chỉ mổ xẻ nội dung đóng gói bên trong tệp APK chứ không can thiệp runtime hay xâm nhập hạ tầng máy chủ.',
    explanation:
      '`apktool` giải nén tài nguyên nhị phân (`AndroidManifest.xml`, layout XML, `strings.xml`, assets) cùng mã Smali, còn `JADX` dịch ngược `classes.dex` thành mã giả Java dễ đọc, giúp kẻ tấn công phát hiện endpoint API, logic nghiệp vụ phía client và các chuỗi hardcoded. Can thiệp bộ nhớ RAM lúc chạy thuộc phân tích động (Dynamic Instrumentation như Frida); còn lấy private key máy chủ hay giả mạo chữ ký phát hành gốc của Google Play đều không thể làm chỉ từ việc dịch ngược APK.',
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
      'R8 đổi tên các field của lớp DTO thành `a`, `b`, `c` do thiếu `@SerializedName` hoặc luật `-keep`, khiến reflection không khớp key JSON.',
      'Thuộc tính `isShrinkResources = true` đánh giá sai và xóa mất các tệp phản hồi JSON được ứng dụng tải về bộ nhớ đệm cục bộ trong lúc chạy.',
      'Tệp `proguard-android-optimize.txt` tự động tắt quyền truy cập Reflection của JVM trên Android đối với toàn bộ thư viện bên thứ ba.',
      'R8 loại bỏ các hàm getter và setter của lớp dữ liệu Kotlin đồng thời vô hiệu hóa luôn các phương thức khởi tạo mặc định của Gson.',
    ],
    correctIndex: 0,
    hint: 'Thư viện JSON dựa trên reflection đối chiếu tên thuộc tính của lớp DTO với key trong chuỗi JSON — R8 đã làm thay đổi điều gì trên lớp DTO?',
    explanation:
      'Khi `isMinifyEnabled = true`, R8 rút gọn tên class và tên field (`userName` -> `a`) để làm rối mã. Các thư viện dựa trên reflection như Gson ánh xạ tên field với tên key trong JSON; nếu thiếu `@SerializedName` (hoặc `@Json`) hay luật `-keep` trong `proguard-rules.pro`, quá trình giải tuần tự sẽ không khớp trường và gây `null` hoặc crash. `isShrinkResources` chỉ xóa tài nguyên tĩnh `res/` lúc build chứ không xóa phản hồi API runtime, và R8 cũng không tắt tính năng Reflection của JVM.',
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
      'Vì `BiometricPrompt` không gắn `CryptoObject` sẽ tự động hạ cấp về chuẩn nhận diện khuôn mặt 2D yếu hơn thay vì phần cứng sinh trắc học mạnh.',
      'Vì không dùng `CryptoObject` khiến `BiometricPrompt` chỉ lưu cờ xác thực vào `SharedPreferences` không mã hóa nên dễ bị đọc qua ADB.',
      'Vì không dùng `CryptoObject` buộc ứng dụng phải gửi mẫu vân tay trực tiếp lên máy chủ Backend để đối chiếu lại ở mỗi lần đăng nhập.',
      'Vì nếu chỉ dựa vào callback, công cụ như Frida có thể hook ép gọi `onAuthenticationSucceeded()`; còn `CryptoObject` chỉ mở khóa Keystore sau xác thực phần cứng thật.',
    ],
    correctIndex: 3,
    hint: 'Nếu không có phép toán mật mã gắn phần cứng đi kèm, kẻ tấn công dùng Frida trên máy root có thể giả mạo kết quả callback thành công dễ dàng ra sao?',
    explanation:
      'Nếu ứng dụng chỉ lắng nghe callback `onAuthenticationSucceeded()` rồi tự điều hướng vào màn hình chính (event-bound auth), kẻ tấn công dùng Frida trên thiết bị root có thể hook và gọi thẳng callback đó để vượt qua sinh trắc học mà không cần vân tay thật. Khi kết hợp `CryptoObject` gắn với khóa Android Keystore đặt `setUserAuthenticationRequired(true)`, phần cứng TEE chỉ mở khóa cho phép giải mã token/dữ liệu khi xác thực sinh trắc học thật sự thành công ở tầng OS/phần cứng. Android không bao giờ cho phép app đọc hay gửi mẫu vân tay thô lên máy chủ.',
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
      'Ưu điểm là chống dịch ngược tĩnh mã nguồn APK tốt hơn R8; rủi ro là buộc thiết bị phải khởi tạo lại bắt tay TLS đầy đủ trên từng request HTTP.',
      'Ưu điểm là chống MITM kể cả khi máy cài CA giả hoặc CA bị lộ; rủi ro là xoay chứng chỉ mà thiếu backup pin sẽ khiến app cũ mất kết nối hoàn toàn.',
      'Ưu điểm là cho phép dùng chứng chỉ tự ký mà không cần gia hạn định kỳ; rủi ro là làm vô hiệu hóa hoàn toàn cơ chế nén HTTP/2 và bộ đệm OkHttp.',
      'Ưu điểm là bảo vệ dữ liệu lưu trong SQLite cục bộ khỏi công cụ trích xuất; rủi ro là không tương thích với Header `Authorization: Bearer` trên iOS.',
    ],
    correctIndex: 1,
    hint: 'Pinning nâng mức tin cậy từ "mọi CA hệ thống" xuống "đúng khóa đã ghim", nhưng điều gì xảy ra với bản app cũ ngoài thị trường khi server đổi chứng chỉ?',
    explanation:
      'Certificate Pinning buộc ứng dụng chỉ chấp nhận chứng chỉ/khóa công khai khớp chính xác với mã băm (pin) đã ghim, nhờ đó chặn được tấn công MITM ngay cả khi thiết bị bị cài chứng chỉ CA giả (proxy bắt gói) hoặc một CA trung gian bị thỏa hiệp. Trade-off vận hành lớn nhất là rủi ro gián đoạn khi xoay chứng chỉ (certificate rotation): nếu máy chủ thay đổi khóa/chứng chỉ mà bản app cũ không có Backup Pin, toàn bộ người dùng cũ sẽ không thể gọi API (brick app) cho tới khi cập nhật.',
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
      'Chặn các ứng dụng độc hại vẽ lớp phủ trong suốt lên trên nút bấm (Tapjacking) bằng cách từ chối mọi sự kiện chạm bị che khuất.',
      'Tự động mã hóa toàn bộ dữ liệu trạng thái `Bundle` và văn bản trong `EditText` khi Activity bị lưu tạm vào bộ nhớ hệ thống.',
      'Ngăn chụp ảnh màn hình, quay màn hình và ẩn ảnh thu nhỏ (thumbnail) của màn hình nhạy cảm trong danh sách Recent Apps.',
      'Vô hiệu hóa bàn phím bên thứ ba cùng tính năng khay nhớ tạm (Clipboard) đối với mọi ô nhập liệu hiển thị trong Activity này.',
    ],
    correctIndex: 2,
    hint: 'Cờ `FLAG_SECURE` tác động lên bề mặt hiển thị (Window surface) của Activity để ngăn những hành động ghi lại hình ảnh nào?',
    explanation:
      'Cờ `WindowManager.LayoutParams.FLAG_SECURE` đánh dấu cửa sổ hiển thị chứa nội dung bảo mật: Android chặn chụp ảnh màn hình (screenshot), chặn ứng dụng quay/chia sẻ màn hình ghi lại nội dung cửa sổ đó và không lưu ảnh thumbnail trong trình chuyển đổi Recent Apps (tránh lộ OTP/số dư). Ngược lại, chống Tapjacking dùng `filterTouchesWhenObscured`, còn `FLAG_SECURE` không tự mã hóa `Bundle` hay khóa Clipboard/bàn phím bên thứ ba.',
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
      'Vì app di động là Public Client không thể giữ `client_secret`; PKCE sinh cặp `code_verifier`/`code_challenge` động chống cướp code.',
      'Vì PKCE cho phép lưu `client_secret` dạng băm SHA-256 trong Manifest và tự động chuyển đổi sang Implicit Flow để nhận thẳng Access Token qua trình duyệt.',
      'Vì luồng Authorization Code mặc định không chạy qua HTTPS trên Custom Tabs, nên PKCE chịu trách nhiệm mã hóa toàn bộ chuỗi chuyển hướng thay cho lớp TLS.',
      'Vì ứng dụng di động không thể gọi endpoint `/token` bằng phương thức POST nếu thiếu `client_secret`, nên PKCE thay thế hoàn toàn bước đổi code lấy token.',
    ],
    correctIndex: 0,
    hint: 'Native app không thể giấu bí mật tĩnh khỏi dịch ngược, đồng thời Custom URL Scheme khi redirect có thể bị app độc hại đăng ký trùng để nghe trộm code.',
    explanation:
      'Ứng dụng di động chạy trên thiết bị người dùng nên là Public Client: bất kỳ `client_secret` tĩnh nào nhúng trong APK/IPA đều có thể bị trích xuất. Ngoài ra, khi trình duyệt redirect kèm `authorization_code` qua Custom URL Scheme, một ứng dụng độc hại đăng ký trùng scheme có thể chặn lấy code đó. PKCE giải quyết bằng cách tạo chuỗi ngẫu nhiên `code_verifier` mới cho từng phiên giữ trong RAM, gửi bản băm `code_challenge` khi xin code, và chỉ ứng dụng gốc có `code_verifier` mới đổi được code lấy token ở bước POST `/token`.',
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
      'OkHttp tự tuần tự hóa mọi lời gọi vào `authenticate()` trên cùng một khóa nội bộ, nhưng do gọi `execute()` đồng bộ nên 5 luồng bị `NetworkOnMainThreadException`; cần đổi sang `enqueue()`.',
      'Khi 5 yêu cầu nhận `401` trên cùng kết nối HTTP/2, OkHttp tự động gộp chúng thành một yêu cầu làm mới duy nhất nhưng không lưu lại vào `tokenStore`; chỉ cần chuyển sang HTTP/1.1 là hết lỗi.',
      'Đoạn mã bị rò rỉ bộ nhớ do giữ tham chiếu `response` trong hàng đợi thử lại quá lâu và làm sập pool kết nối TLS; chỉ cần thêm bộ đếm giới hạn tối đa 5 lần gọi trong `Interceptor` là đủ.',
      'Xảy ra Race Condition: cả 5 luồng cùng gọi refresh bằng token cũ khiến 4 luồng sau kích hoạt Reuse Detection làm server hủy phiên; cần đồng bộ hóa (`synchronized`/Mutex) và kiểm tra lại token đã đổi chưa.',
    ],
    correctIndex: 3,
    hint: 'OkHttp gọi `authenticate()` song song trên nhiều worker thread; điều gì xảy ra với Refresh Token dùng một lần khi cả 5 luồng cùng gửi token cũ?',
    explanation:
      'OkHttp không tự đồng bộ hóa `Authenticator.authenticate()` giữa các luồng gọi song song (và các lời gọi này chạy trên worker thread chứ không phải main thread). Khi 5 request cùng gặp `401`, cả 5 thread cùng gửi Refresh Token cũ: request đầu xoay token thành công và hủy token cũ, khiến 4 request còn lại gửi lại token đã bị hủy, kích hoạt Reuse Detection làm Backend thu hồi cả phiên và đẩy người dùng đăng xuất oan. Cách sửa chuẩn là bọc bằng `synchronized(this)` (hoặc `Mutex`), kiểm tra lại xem token trong `tokenStore` đã được luồng trước làm mới chưa (double-check) rồi mới gọi refresh, kèm giới hạn số lần retry.',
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
      'Khóa được giải mã tạm thời từ bộ nhớ flash vào vùng heap được cô lập của ứng dụng trong lúc thao tác rồi xóa trắng ngay khi thoát Activity.',
      'Khóa được sinh, lưu và thực thi phép mã hóa/ký số hoàn toàn trong phần cứng bảo mật (TEE/StrongBox/Secure Enclave); app chỉ gửi dữ liệu vào, không đọc được raw key bytes.',
      'Khóa được chia thành hai mảnh theo sơ đồ chia sẻ bí mật: một nửa lưu trong `SharedPreferences` cục bộ và nửa còn lại lưu trên máy chủ xác thực của hãng thiết bị.',
      'Khóa chỉ bị chặn xuất qua kết nối ADB và trình quản lý tệp người dùng, còn mã nguồn ứng dụng sở hữu alias vẫn có thể gọi `key.encoded` để sao lưu khóa sang máy mới.',
    ],
    correctIndex: 1,
    hint: 'Nếu bộ nhớ RAM của tiến trình ứng dụng bị dump trên máy root, vì sao kẻ tấn công vẫn không lấy được bản sao raw bytes của khóa hardware-backed?',
    explanation:
      'Hardware-backed Keystore (TEE / StrongBox) trên Android và Secure Enclave trên iOS vận hành trong môi trường phần cứng cô lập tách biệt với nhân OS chính. Với khóa non-exportable, raw key bytes không bao giờ đi vào bộ nhớ RAM của tiến trình ứng dụng (gọi `key.encoded` trả về `null`); ứng dụng chỉ cầm alias/handle và gửi dữ liệu cho phần cứng thực hiện phép mã hóa, giải mã hoặc ký số. Nhờ đó ngay cả khi tiến trình bị dump bộ nhớ, kẻ tấn công không thể trích xuất khóa mang ra ngoài giải mã ngoại tuyến.',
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
      'Vì R8 Obfuscation chỉ đổi tên lớp và phương thức nhưng tự động loại bỏ các vòng lặp XOR khi bật cờ tối ưu hóa `proguard-android-optimize.txt`.',
      'Vì mã tự viết trong Kotlin dễ đọc bằng `JADX`, nên chỉ cần chuyển nguyên hàm giải mã XOR sang thư viện C++ NDK là sẽ chặn hoàn toàn việc trích xuất khóa.',
      'Vì tự chế XOR vi phạm "never roll your own crypto" và dù bật R8, kẻ tấn công vẫn dùng Frida hook hàm giải mã hoặc lớp mạng lúc chạy để đọc nguyên văn Secret Key.',
      'Vì phép toán XOR trên chuỗi ký tự tạo ra độ dài đầu ra cố định giống hệt khóa gốc, giúp `apktool` tự động nhận diện và hiển thị lại bản rõ trong tệp Manifest.',
    ],
    correctIndex: 2,
    hint: 'Dù che giấu tĩnh kỹ đến đâu, đến thời điểm gửi API thì ứng dụng vẫn buộc phải làm gì với Secret Key đó bên trong bộ nhớ lúc chạy?',
    explanation:
      'Tự thiết kế hàm giải mã XOR vừa yếu về mật mã ("never roll your own crypto"), vừa hoàn toàn bất lực trước phân tích động (Dynamic Instrumentation). Dù làm rối tĩnh bằng R8 hay thậm chí chuyển sang C++ NDK, ứng dụng cuối cùng vẫn phải giải mã Secret Key thành văn bản rõ trong RAM để gắn vào Header HTTP hoặc SDK; kẻ tấn công chỉ cần dùng Frida hook hàm giải mã hoặc `OkHttpClient`/`URLSession` lúc chạy để đọc nguyên văn khóa chỉ trong vài phút.',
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
      'Vì chứng chỉ lá không chứa phần khóa công khai chuẩn X.509 nên thư viện như OkHttp `CertificatePinner` chỉ có thể tính mã băm trên chứng chỉ CA gốc.',
      'Vì cấu hình Backup Pin cho phép ứng dụng tự động quay về chế độ kiểm tra CA hệ thống mặc định nếu pin chính không khớp, tránh mọi rủi ro lỗi mạng.',
      'Vì pin mã băm SPKI chỉ kiểm tra duy nhất một lần lúc cài đặt rồi lưu kết quả vĩnh viễn vào Keystore, giúp bỏ qua kiểm tra hạn chứng chỉ về sau.',
      'Vì Leaf Certificate đổi mỗi lần gia hạn (như 90 ngày) dù giữ cặp khóa, còn pin SPKI kèm Backup Pin giúp xoay khóa an toàn không đứt app cũ.',
    ],
    correctIndex: 3,
    hint: 'Điều gì xảy ra với chuỗi byte của Leaf Certificate mỗi kỳ gia hạn 60–90 ngày so với phần Public Key (SPKI), và Backup Pin đóng vai trò lối thoát nào?',
    explanation:
      'Leaf Certificate thay đổi toàn bộ chuỗi byte mỗi lần gia hạn (ví dụ mỗi 60–90 ngày với Let\'s Encrypt), nên nếu pin nguyên Leaf Certificate thì mỗi lần gia hạn sẽ làm gãy toàn bộ bản app cũ chưa cập nhật. Pin mã băm SHA-256 của SPKI (khóa công khai) vẫn giữ nguyên giá trị khi gia hạn bằng cùng cặp khóa, đồng thời cấu hình sẵn ít nhất một Backup Pin (khóa dự phòng sinh sẵn cất offline hoặc CA dự phòng) giúp xoay khóa khẩn cấp an toàn mà không làm mất kết nối người dùng cũ. Backup Pin không quay về kiểm tra CA mặc định và cũng không bỏ qua hạn chứng chỉ.',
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
      'Tệp bản mã được khôi phục sang máy mới nhưng khóa Android Keystore không sao lưu theo; khi đọc lại sẽ lỗi giải mã (`AEADBadTagException`) và dễ crash.',
      'Google Auto Backup tự động trích xuất `MasterKey` từ chip bảo mật TEE sang máy mới bằng mã PIN màn hình để ứng dụng giải mã và duy trì đăng nhập.',
      'Android phát hiện tệp chứa dữ liệu mã hóa bằng Keystore nên tự động bỏ qua không sao lưu tệp này, khiến ứng dụng khởi động như cài mới không hề lỗi.',
      'Ứng dụng tự tạo `MasterKey` mới trên thiết bị mới rồi âm thầm trả về chuỗi rỗng cho mọi khóa đọc từ `EncryptedSharedPreferences` mà không ném ngoại lệ.',
    ],
    correctIndex: 0,
    hint: 'Tệp XML trên đĩa có thể bị Auto Backup chép sang máy mới, nhưng khóa nằm trong phần cứng Android Keystore của máy cũ có đi theo sang máy mới không?',
    explanation:
      'Khóa trong Android Keystore gắn chặt với thiết bị/phần cứng hiện tại và không bao giờ được Google Auto Backup sao lưu sang thiết bị khác. Khi `android:allowBackup="true"` mà không loại trừ tệp `EncryptedSharedPreferences` (qua `dataExtractionRules` / `fullBackupContent`), tệp XML bản mã cũ vẫn bị chép sang máy mới nhưng không còn khớp với khóa Keystore mới -> thao tác mở/đọc giải mã thất bại, ném `AEADBadTagException` hoặc `GeneralSecurityException` gây crash ngay lúc khởi động. Cần loại trừ file Secure Storage khỏi backup và có cơ chế fallback xóa/tạo lại an toàn.',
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
      'Lỗi do lộ mẫu đường dẫn tuần tự `/orders/{id}` phía client; chỉ cần bật R8 Obfuscation và mã hóa tham số ID bằng Base64 trước khi gửi là khắc phục triệt để.',
      'Lỗi do thời hạn Access Token quá dài và thiếu Refresh Token Rotation; cần rút ngắn tuổi thọ JWT xuống 5 phút kèm gắn thêm vai trò `CUSTOMER` vào payload.',
      'Lỗi BOLA/IDOR (thiếu phân quyền mức đối tượng): mới check AuthN và scope chung; Backend phải đối chiếu `userId` từ token đã xác thực với `ownerId` đơn hàng trong DB.',
      'Lỗi thiếu `FLAG_SECURE` và Certificate Pinning trên ứng dụng di động, tạo điều kiện cho người dùng A đọc được thông tin phản hồi chứa PII của người dùng B.',
    ],
    correctIndex: 2,
    hint: 'Token hợp lệ và có scope `orders:read` chỉ chứng minh user được đọc đơn hàng nói chung — điều kiện quyền sở hữu nào đang bị thiếu trên truy vấn DB?',
    explanation:
      'Có JWT hợp lệ (Authentication) và scope `orders:read` (phân quyền chức năng chung) là chưa đủ để ngăn đọc chéo dữ liệu giữa các tài khoản. Đây là lỗ hổng BOLA / IDOR (Broken Object Level Authorization — đứng đầu OWASP API Security Top 10): Backend bắt buộc lấy danh tính `userId` (`sub`) từ token đã xác thực chữ ký và đối chiếu với `ownerId` của đơn hàng trong truy vấn DB (trả `403`/`404` nếu không khớp). Đổi sang Base64, bật R8, rút ngắn tuổi thọ token hay thêm `FLAG_SECURE` đều không vá được lỗ hổng thiếu kiểm tra chủ sở hữu phía Backend.',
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
      'Chỉ cần kê khai dữ liệu do mã nguồn nội bộ trực tiếp gửi về máy chủ công ty, còn dữ liệu thu thập từ SDK bên thứ ba thuộc phạm vi chịu trách nhiệm riêng của nhà cung cấp SDK.',
      'Kiểm toán và khai báo đủ dữ liệu thu thập/chia sẻ của cả app lẫn SDK bên thứ ba trên Data Safety & Privacy Labels, xin consent minh bạch (ATT) và hỗ trợ xóa tài khoản.',
      'Chỉ cần xin sự đồng ý theo dõi (ATT) trên iOS khi ứng dụng tự xây dựng hệ thống quảng cáo riêng, còn các SDK phân tích hành vi phổ biến được miễn khai báo trên App Store.',
      'Chỉ cần bổ sung đường dẫn tới trang Privacy Policy trên website công ty trong phần mô tả cửa hàng mà không cần cập nhật nhãn dữ liệu hay bổ sung luồng xóa tài khoản trong app.',
    ],
    correctIndex: 1,
    hint: 'Theo chính sách của Google Play và Apple App Store, nhà phát hành ứng dụng có phải chịu trách nhiệm khai báo cho cả dữ liệu mà SDK bên thứ ba thu thập không?',
    explanation:
      'Cả Google Play (Data Safety) và Apple App Store (Privacy Nutrition Labels + App Tracking Transparency — ATT) đều quy định nhà phát hành ứng dụng chịu trách nhiệm toàn bộ cho dữ liệu bị thu thập hoặc chia sẻ bởi cả mã nguồn riêng lẫn mọi thư viện/SDK bên thứ ba tích hợp trong app. Do đó đội ngũ phải kiểm toán SDK, khai báo trung thực toàn bộ danh mục dữ liệu, xin đồng ý minh bạch trước khi theo dõi chéo ứng dụng (ATT) và cung cấp cơ chế xóa tài khoản/dữ liệu người dùng theo chuẩn GDPR và quy định bắt buộc của Store.',
    theory:
      'Tuân thủ Mobile Privacy (GDPR, Play Data Safety, App Store Privacy Labels/ATT) bao trùm cả third-party SDK: phải kiểm toán SDK, khai báo trung thực dữ liệu thu thập/chia sẻ, xin consent minh bạch và hỗ trợ quyền xóa dữ liệu của người dùng.',
    examTip:
      'Nguyên tắc Store Review: nhà phát hành chịu trách nhiệm 100% cho cả dữ liệu mà Third-party SDK thu thập — quên khai báo SDK trong Data Safety/Privacy Labels là lý do bị từ chối (reject) phổ biến.',
  },
];
