import type { RawQuestion } from '../../types/quiz';

export const SRC_SEC_QUESTIONS: readonly RawQuestion[] = [
  {
    id: 'SRC-SEC-01',
    topicId: 'MAD-SEC',
    difficulty: 'easy',
    keywords: ['HTTPS/TLS', 'Encryption'],
    question:
      'Trong bảo mật truyền thông giữa ứng dụng di động và máy chủ API qua giao thức HTTPS, từ viết tắt TLS đại diện cho cụm từ tiếng Anh chính xác nào?',
    options: [
      'Transport Layer Socket',
      'Transmission Layer Security',
      'Transport Layer Security',
      'Transmission Layer Socket',
    ],
    correctIndex: 2,
    hint: 'Hãy liên tưởng đến tầng giao vận trong mô hình mạng và mục tiêu bảo mật kế nhiệm giao thức SSL trước đây.',
    explanation:
      'TLS là viết tắt của Transport Layer Security — giao thức mật mã tầng giao vận (kế nhiệm chuẩn SSL cũ) dùng để mã hóa và bảo vệ tính toàn vẹn của luồng giao tiếp giữa máy khách (ứng dụng di động/trình duyệt) và máy chủ trong HTTPS. Ba cụm từ còn lại ghép sai từ "Transmission" hoặc "Socket" và không phải tên giao thức chuẩn.',
    theory:
      'Transport Layer Security (TLS) là giao thức bảo mật chuẩn cho truyền thông host-to-host trên Internet, đóng vai trò lớp mã hóa và xác thực máy chủ bên dưới HTTPS.',
    examTip:
      'Cẩn thận bẫy chữ cái gần giống: T = Transport (không phải Transmission), S = Security (không phải Socket).',
    source: {
      name: 'freeCodeCamp Developer Quiz — Security',
      url: 'https://github.com/freeCodeCamp/Developer_Quiz_Site/blob/main/src/data/security-quiz.ts',
      license: 'BSD-3-Clause',
      originalQuestion: 'What does TLS stand for?',
    },
  },
  {
    id: 'SRC-SEC-02',
    topicId: 'MAD-SEC',
    difficulty: 'easy',
    keywords: ['Encryption', 'Secret Key'],
    question:
      'Trong các loại hình mật mã học dưới đây, loại nào sử dụng một cặp khóa liên kết toán học (một khóa công khai và một khóa bí mật tương ứng)?',
    options: [
      'Mật mã khóa bất đối xứng (Asymmetric key cryptography).',
      'Mật mã khóa đối xứng (Symmetric key cryptography).',
      'Hàm băm mật mã một chiều (Cryptographic hash function).',
      'Mật mã hóa hệ thống tuyến tính (Systematical key cryptography).',
    ],
    correctIndex: 0,
    hint: 'Phân biệt giữa cơ chế dùng chung một khóa duy nhất với cơ chế dùng hai khóa khác nhau cho mã hóa và giải mã.',
    explanation:
      'Mật mã khóa bất đối xứng (Asymmetric key cryptography, ví dụ RSA, ECDSA/ECDH) sử dụng một cặp khóa gồm Public Key và Private Key liên kết toán học, dùng cho ký số, xác thực chứng chỉ TLS và trao đổi khóa. Ngược lại, mật mã đối xứng (như AES) chỉ dùng chung một Secret Key duy nhất cho cả mã hóa và giải mã, hàm băm một chiều không dùng cặp khóa, còn "Systematical key cryptography" không phải khái niệm mật mã chuẩn.',
    theory:
      'Asymmetric key cryptography sử dụng cặp khóa công khai/riêng tư (public/private key pair) phục vụ mã hóa trao đổi khóa và chữ ký số, khác với Symmetric key cryptography dùng một khóa bí mật chung.',
    examTip:
      'Thấy cụm "cặp khóa (key pair: public + private)" -> chọn ngay Asymmetric key cryptography.',
    source: {
      name: 'freeCodeCamp Developer Quiz — Security',
      url: 'https://github.com/freeCodeCamp/Developer_Quiz_Site/blob/main/src/data/security-quiz.ts',
      license: 'BSD-3-Clause',
      originalQuestion: 'Which of the following Cryptography types consists of a key pair?',
    },
  },
  {
    id: 'SRC-SEC-03',
    topicId: 'MAD-SEC',
    difficulty: 'easy',
    keywords: ['Access Token', 'Authentication'],
    question:
      'JSON Web Token (JWT) thường được dùng làm Access Token trong xác thực API di động và gồm ba phân đoạn chuỗi an toàn URL ngăn cách bởi dấu chấm. Thành phần nào sau đây KHÔNG phải là một phân đoạn của JWT?',
    options: [
      'Header (phần đầu chứa thuật toán ký và loại token).',
      'Payload (phần thân chứa các claims về người dùng và thời hạn).',
      'Signature / Crypto (phần chữ ký mật mã xác thực tính toàn vẹn).',
      'Transit (phần định tuyến đường truyền gói tin).',
    ],
    correctIndex: 3,
    hint: 'Một chuỗi JWT theo chuẩn RFC 7519 gồm siêu dữ liệu thuật toán, dữ liệu claims và phần xác thực tính toàn vẹn.',
    explanation:
      'Một chuỗi JWT tiêu chuẩn gồm đúng ba phân đoạn `Header.Payload.Signature` (còn gọi là phân đoạn Header, Payload và Crypto/Signature). Không tồn tại phân đoạn nào tên là `Transit` trong đặc tả JSON Web Token (RFC 7519). Hiểu rõ cấu trúc 3 phần này giúp lập trình viên di động phân biệt đúng phần mang thông tin claims (`Payload`) với phần kiểm chứng chữ ký (`Signature`).',
    theory:
      'JSON Web Token (JWT) bao gồm ba phân đoạn mã hóa Base64URL nối nhau bằng dấu chấm: Header, Payload và Signature (Crypto).',
    examTip:
      'Đọc kỹ từ phủ định "KHÔNG phải": JWT chỉ có đúng 3 mảnh Header + Payload + Signature/Crypto.',
    source: {
      name: 'freeCodeCamp Developer Quiz — Security',
      url: 'https://github.com/freeCodeCamp/Developer_Quiz_Site/blob/main/src/data/security-quiz.ts',
      license: 'BSD-3-Clause',
      originalQuestion: 'Which of the following is NOT a JWT segment?',
    },
  },
  {
    id: 'SRC-SEC-04',
    topicId: 'MAD-SEC',
    difficulty: 'easy',
    keywords: ['Authorization', 'Privacy'],
    question:
      'Trong lĩnh vực an toàn thông tin và thiết kế phân quyền cho ứng dụng di động, viết tắt PoLP có nghĩa là gì?',
    options: [
      'Principle of Lasting Promise (Nguyên tắc cam kết dài hạn).',
      'Principle of Least Privilege (Nguyên tắc đặc quyền tối thiểu).',
      'Passing of Least Privilege (Truyền đặc quyền tối thiểu).',
      'Programming of Least Privilege (Lập trình đặc quyền tối thiểu).',
    ],
    correctIndex: 1,
    hint: 'Đây là nguyên tắc phân quyền cốt lõi yêu cầu chỉ cấp đúng phạm vi quyền cần thiết cho từng tác vụ hoặc token.',
    explanation:
      'PoLP viết tắt cho Principle of Least Privilege (Nguyên tắc đặc quyền tối thiểu): chỉ cấp cho người dùng, Access Token, dịch vụ hoặc thành phần ứng dụng đúng những quyền hạn tối thiểu cần thiết để thực hiện tác vụ của mình. Nguyên tắc này giúp thu hẹp bán kính thiệt hại nếu tài khoản hoặc thiết bị bị xâm nhập. Ba cụm từ còn lại đều là biến thể sai tên gọi.',
    theory:
      'Principle of Least Privilege (PoLP) yêu cầu giới hạn quyền truy cập tài nguyên, API scope và quyền thiết bị ở mức tối thiểu cần thiết nhằm giảm rủi ro rò rỉ dữ liệu và leo thang đặc quyền.',
    examTip:
      'PoLP = Principle of Least Privilege — nền tảng của cả Authorization (scope tối thiểu) lẫn Privacy (quyền thiết bị tối thiểu).',
    source: {
      name: 'freeCodeCamp Developer Quiz — Security',
      url: 'https://github.com/freeCodeCamp/Developer_Quiz_Site/blob/main/src/data/security-quiz.ts',
      license: 'BSD-3-Clause',
      originalQuestion: 'What does PoLP stand for in Cybersecurity?',
    },
  },
  {
    id: 'SRC-SEC-05',
    topicId: 'MAD-SEC',
    difficulty: 'easy',
    keywords: ['HTTPS/TLS', 'Privacy'],
    question:
      'Trong bảo mật số — đặc biệt khi người dùng điện thoại kết nối vào các điểm phát Wi-Fi công cộng miễn phí — tấn công trung gian (Man-in-the-Middle Attack / MitM) được định nghĩa như thế nào?',
    options: [
      'Hình thức giả mạo email hoặc trang đăng nhập ngân hàng nhằm đánh lừa người dùng tự nguyện cung cấp mật khẩu và mã OTP.',
      'Hình thức phát tán phần mềm độc hại mã hóa toàn bộ tệp dữ liệu trên thiết bị nạn nhân rồi yêu cầu trả tiền chuộc để giải mã.',
      'Hình thức kẻ tấn công xen giữa đường truyền để âm thầm theo dõi lưu lượng mạng và chỉnh sửa dữ liệu trao đổi giữa hai bên.',
      'Hình thức huy động mạng máy tính gửi lưu lượng truy cập khổng lồ làm cạn kiệt băng thông khiến máy chủ dịch vụ ngừng phản hồi.',
    ],
    correctIndex: 2,
    hint: 'Chú ý cụm từ "trung gian" trong tên gọi: kẻ tấn công đứng ở vị trí nào trên đường kết nối giữa điện thoại và máy chủ?',
    explanation:
      'Man-in-the-Middle (MitM) là hình thức kẻ tấn công đứng chen giữa đường truyền giữa máy khách và máy chủ để nghe lén (eavesdrop) và chỉnh sửa gói tin (tamper) trong âm thầm — rủi ro đặc biệt cao trên Wi-Fi công cộng nếu ứng dụng không bảo vệ chặt bằng HTTPS/TLS. Giả mạo trang đăng nhập là Phishing, mã hóa tệp đòi tiền chuộc là Ransomware, còn làm ngập lưu lượng đánh sập hệ thống là DoS/DDoS.',
    theory:
      'Tấn công Man-in-the-Middle (MitM) cho phép kẻ tấn công chặn đọc và sửa đổi lưu lượng mạng giữa ứng dụng di động và máy chủ; phòng vệ cốt lõi là mã hóa đầu cuối bằng HTTPS/TLS và xác thực chứng chỉ đúng chuẩn.',
    examTip:
      'Phân biệt bốn dạng tấn công phổ biến: MitM = xen giữa nghe lén/sửa gói tin; Phishing = lừa đảo link; Ransomware = khóa tệp đòi tiền; DoS = làm ngập lưu lượng.',
    source: {
      name: 'freeCodeCamp Developer Quiz — Security',
      url: 'https://github.com/freeCodeCamp/Developer_Quiz_Site/blob/main/src/data/security-quiz.ts',
      license: 'BSD-3-Clause',
      originalQuestion: 'In digital security, what is a Man in the Middle Attack?',
    },
  },
  {
    id: 'SRC-SEC-06',
    topicId: 'MAD-SEC',
    difficulty: 'easy',
    keywords: ['Secret Key', 'Secure Storage'],
    question:
      'Trong bảng xếp hạng OWASP Mobile Top 10 (phiên bản chính thức 2024), rủi ro đứng vị trí số 1 — M1: Improper Credential Usage — tập trung cảnh báo nhóm sai sót bảo mật nào trên ứng dụng di động?',
    options: [
      'Truyền dữ liệu qua giao thức HTTP bản rõ hoặc chấp nhận chứng chỉ TLS tự ký không qua xác thực tên miền máy chủ.',
      'Nhúng cứng (hardcode) hoặc lưu trữ, xử lý thiếu an toàn các thông tin xác thực, khóa API và Secret Key trong ứng dụng.',
      'Sử dụng thuật toán mã hóa đối xứng lỗi thời như DES/RC4 hoặc tạo khóa yếu không đủ độ ngẫu nhiên trên thiết bị.',
      'Cấp quyền truy cập vị trí, danh bạ vượt mức cần thiết và tích hợp SDK quảng cáo thu thập định danh phần cứng cố định.',
    ],
    correctIndex: 1,
    hint: 'Từ khóa "Credential" chỉ nhóm dữ liệu định danh bí mật như mật khẩu, API key và khóa truy cập trong mã nguồn ứng dụng.',
    explanation:
      'OWASP Mobile Top 10 (2024) xếp M1: Improper Credential Usage ở vị trí hàng đầu để nhấn mạnh mức độ phổ biến và nghiêm trọng của việc hardcode API key, mật khẩu, token hay Secret Key trong ứng dụng hoặc lưu trữ/truyền tải credential thiếu bảo vệ. Truyền HTTP bản rõ thuộc M5 (Insecure Communication), dùng thuật toán mã hóa yếu thuộc M10 (Insufficient Cryptography), còn thu thập dữ liệu quá mức thuộc M6 (Inadequate Privacy Controls).',
    theory:
      'OWASP Mobile Top 10 (2024) đặt M1: Improper Credential Usage ở vị trí số 1, bao quát các lỗi hardcode Secret Key/API key trong mã nguồn ứng dụng và quản lý/lưu trữ credential thiếu an toàn.',
    examTip:
      'Ghi nhớ vị trí M1 của OWASP Mobile Top 10 (2024): Improper Credential Usage (lộ/hardcode Secret Key, API key, thông tin xác thực).',
    source: {
      name: 'OWASP Mobile Top 10 (2024)',
      url: 'https://owasp.org/www-project-mobile-top-10',
      license: 'CC BY-SA 4.0',
    },
  },
  {
    id: 'SRC-SEC-07',
    topicId: 'MAD-SEC',
    difficulty: 'easy',
    keywords: ['Encryption', 'Authentication'],
    question:
      'Trong bảo mật thông tin và xác thực dữ liệu, định nghĩa chính xác nhất về giá trị băm mật mã (cryptographic hash) là gì?',
    options: [
      'Một "dấu vân tay số" một chiều đại diện cho dữ liệu gốc nhằm kiểm chứng tính toàn vẹn mà không để lộ nội dung ban đầu.',
      'Một bản mã hóa hai chiều của dữ liệu gốc cho phép khôi phục nguyên văn văn bản ban đầu khi máy chủ sở hữu khóa giải mã.',
      'Một chuỗi dữ liệu nén không mất mát dùng để giảm băng thông truyền tải tệp ảnh và tệp cấu hình qua kết nối mạng di động.',
      'Một cấu trúc bảng tra cứu bộ nhớ tạm giúp lưu phiên đăng nhập và mã xác thực ngắn hạn trực tiếp trong vùng RAM ứng dụng.',
    ],
    correctIndex: 0,
    hint: 'So sánh bản chất một chiều với mã hóa hai chiều: bạn có thể dịch ngược chuỗi băm về lại mật khẩu gốc hay không?',
    explanation:
      'Cryptographic hash tạo ra một "digital fingerprint" (dấu vân tay số) đặc trưng cho dữ liệu đầu vào theo chiều một đi không trở lại (one-way), giúp xác minh tính toàn vẹn của gói tin/tệp tải xuống hoặc so khớp mật khẩu mà không cần lưu văn bản gốc. Khác với mã hóa hai chiều (encryption) vốn giải mã ngược được bằng khóa, hàm băm không thiết kế để khôi phục văn bản gốc và cũng không phải thuật toán nén hay bộ nhớ đệm phiên RAM.',
    theory:
      'Hàm băm mật mã (hash) sinh ra dấu vân tay số một chiều từ dữ liệu gốc để kiểm chứng tính toàn vẹn và bảo vệ mật khẩu mà không phơi bày dữ liệu ban đầu.',
    examTip:
      'Nhớ sự đối lập then chốt: Encryption = 2 chiều (giải mã được khi có key); Hash = 1 chiều (dấu vân tay số, không giải mã ngược).',
    source: {
      name: 'freeCodeCamp Developer Quiz — Security',
      url: 'https://github.com/freeCodeCamp/Developer_Quiz_Site/blob/main/src/data/security-quiz.ts',
      license: 'BSD-3-Clause',
      originalQuestion: 'What is the definition of a hash?',
    },
  },
  {
    id: 'SRC-SEC-08',
    topicId: 'MAD-SEC',
    difficulty: 'medium',
    keywords: ['Authentication', 'Encryption'],
    question:
      'Trong cơ chế bảo vệ mật khẩu phía máy chủ xác thực, chuỗi dữ liệu ngẫu nhiên được trộn thêm vào mật khẩu trước khi băm để chống tấn công bảng cầu vồng (rainbow table) và đảm bảo hai mật khẩu giống nhau cho ra giá trị băm khác nhau được gọi là gì?',
    options: [
      'Bridge (cầu nối chuyển tiếp lưu lượng giữa hai phân đoạn mạng bảo mật).',
      'Bypass (cơ chế vượt qua bước kiểm tra xác thực hoặc tường lửa hệ thống).',
      'Sheep dip (máy quét trung gian kiểm tra phần mềm độc hại trước khi nhập).',
      'Salt (chuỗi ngẫu nhiên duy nhất ghép vào mật khẩu trước khi băm).',
    ],
    correctIndex: 3,
    hint: 'Thuật ngữ này mượn hình ảnh một gia vị rắc thêm vào mỗi mật khẩu để kết quả băm trở nên duy nhất cho từng tài khoản.',
    explanation:
      'Salt là chuỗi dữ liệu ngẫu nhiên sinh riêng cho từng tài khoản và được ghép vào mật khẩu trước khi chạy hàm băm mật mã. Nhờ có Salt, dù hai người dùng đặt cùng một mật khẩu thì giá trị băm lưu trong cơ sở dữ liệu vẫn hoàn toàn khác nhau, vô hiệu hóa các bảng băm tính sẵn (rainbow tables). Các thuật ngữ Bridge, Bypass và Sheep dip dùng trong bối cảnh mạng/vận hành và không liên quan đến đầu vào hàm băm mật khẩu.',
    theory:
      'Salt là dữ liệu ngẫu nhiên duy nhất cho mỗi người dùng được thêm vào mật khẩu trước khi băm (password hashing) nhằm chống tra cứu bảng cầu vồng và tăng độ an toàn xác thực.',
    examTip:
      'Hễ thấy "chuỗi ngẫu nhiên trộn vào mật khẩu trước khi hash" -> chọn ngay Salt.',
    source: {
      name: 'freeCodeCamp Developer Quiz — Security',
      url: 'https://github.com/freeCodeCamp/Developer_Quiz_Site/blob/main/src/data/security-quiz.ts',
      license: 'BSD-3-Clause',
      originalQuestion:
        'In password protection, what is the name of a random string of data used to modify a password hash called?',
    },
  },
  {
    id: 'SRC-SEC-09',
    topicId: 'MAD-SEC',
    difficulty: 'medium',
    keywords: ['HTTPS/TLS', 'Secret Key', 'Encryption'],
    question:
      'Giao thức trao đổi khóa nào cho phép hai bên (như ứng dụng di động và máy chủ API) dù chưa từng chia sẻ bí mật từ trước vẫn có thể thiết lập được một khóa bí mật chung (shared secret) qua kênh mạng không an toàn mà kẻ nghe lén không thể suy ra được?',
    options: [
      'Mật mã dịch chuyển cổ điển theo bảng chữ cái (Caesar Cipher).',
      'Giao thức trao đổi khóa Diffie-Hellman (Diffie-Hellman key exchange).',
      'Thuật toán khóa đối xứng chia sẻ sẵn từ trước (Pre-Shared Key AES).',
      'Giao thức truyền siêu văn bản không mã hóa (Plaintext HTTP Transfer).',
    ],
    correctIndex: 1,
    hint: 'Nghĩ đến giao thức nền tảng của bắt tay TLS hiện đại (như ECDHE) giúp hai bên tự thỏa thuận khóa chung qua đường mạng công cộng.',
    explanation:
      'Các biến thể của giao thức trao đổi khóa Diffie-Hellman (như ECDHE trong bắt tay TLS hiện đại) sử dụng toán học khóa công khai cho phép client và server thương lượng ra cùng một Secret Key chung qua mạng công cộng mà kẻ nghe lén chặn toàn bộ gói tin vẫn không tính ngược ra được khóa chung đó. Mật mã Caesar chỉ là phép dịch ký tự cổ điển dễ phá, Pre-Shared Key AES đòi hỏi hai bên phải biết khóa từ trước, còn HTTP không hề mã hóa.',
    theory:
      'Giao thức Diffie-Hellman (và ECDHE trong TLS) cho phép hai bên chưa từng trao đổi bí mật trước đó thiết lập khóa phiên đối xứng chung an toàn ngay trên đường truyền bị nghe lén.',
    examTip:
      'Thấy mô tả "hai bên không có bí mật trước + thiết lập shared secret qua kênh mạng không an toàn" -> Diffie-Hellman key exchange.',
    source: {
      name: 'freeCodeCamp Developer Quiz — Security',
      url: 'https://github.com/freeCodeCamp/Developer_Quiz_Site/blob/main/src/data/security-quiz.ts',
      license: 'BSD-3-Clause',
      originalQuestion:
        'Which protocol/cipher is used which ensures parties without prior knowledge establish a shared secret without anyone else being able to sniff it ?',
    },
  },
  {
    id: 'SRC-SEC-10',
    topicId: 'MAD-SEC',
    difficulty: 'medium',
    keywords: ['Authentication', 'Authorization'],
    question:
      'Khi bảo vệ các API đăng nhập, xác thực OTP và truy vấn tài nguyên cho ứng dụng di động, kỹ thuật giới hạn tần suất yêu cầu (Rate Limiting) giúp phòng chống trực tiếp những nhóm tấn công nào sau đây?',
    options: [
      'Tấn công dò vét mật khẩu/OTP (brute-force), thu thập dữ liệu tự động (scraping) và từ chối dịch vụ (DDoS).',
      'Tấn công tiêm mã truy vấn cơ sở dữ liệu (SQL Injection) thông qua các tham số đầu vào chưa được lọc kỹ.',
      'Tấn công chèn mã kịch bản chéo trang (Cross-Site Scripting — XSS) vào nội dung hiển thị trong WebView.',
      'Tấn công lừa đảo xã hội qua email hoặc tin nhắn giả mạo (Phishing) nhắm trực tiếp vào tài khoản người dùng.',
    ],
    correctIndex: 0,
    hint: 'Cơ chế giới hạn số request trên mỗi cửa sổ thời gian sẽ vô hiệu hóa nhóm tấn công nào phụ thuộc vào tần suất gửi yêu cầu dày đặc?',
    explanation:
      'Rate Limiting giới hạn số lượng yêu cầu một người dùng, token hoặc địa chỉ IP được gửi tới máy chủ API trong một khoảng thời gian cố định. Nhờ đó, nó chặn đứng các kịch bản tự động gửi hàng nghìn lần thử mật khẩu/OTP (brute-force), hạn chế bot cào dữ liệu (scraping) và giảm tải trước DDoS. Ngược lại, SQL Injection cần chống bằng parameterized queries, XSS cần kiểm soát/encode đầu ra, còn Phishing liên quan đến đào tạo người dùng và xác thực mạnh.',
    theory:
      'Rate Limiting kiểm soát lưu lượng yêu cầu theo cửa sổ thời gian để bảo vệ các endpoint xác thực và tài nguyên API khỏi brute-force, scraping và DDoS.',
    examTip:
      'Rate Limiting chặn tấn công dựa trên SỐ LƯỢNG request lớn (Brute-force / Scraping / DDoS), không thay thế cho việc chống SQLi hay XSS.',
    source: {
      name: 'freeCodeCamp Developer Quiz — Security',
      url: 'https://github.com/freeCodeCamp/Developer_Quiz_Site/blob/main/src/data/security-quiz.ts',
      license: 'BSD-3-Clause',
      originalQuestion: 'How does rate limiting help in Cybersecurity?',
    },
  },
  {
    id: 'SRC-SEC-11',
    topicId: 'MAD-SEC',
    difficulty: 'medium',
    keywords: ['Secure Storage', 'Keystore/Keychain', 'Privacy'],
    question:
      'Theo danh mục điểm yếu `MASVS-STORAGE` của tiêu chuẩn OWASP MASVS (`MASWE-0001` đến `MASWE-0006`), tổ hợp hành vi nào sau đây vi phạm nghiêm trọng các yêu cầu bảo vệ dữ liệu lưu trữ trên thiết bị di động?',
    options: [
      'Lưu khóa mật mã trong Android Keystore/iOS Keychain, tắt log nhạy cảm trên bản Release và loại trừ tệp nhạy cảm khỏi bản sao lưu.',
      'Mã hóa dữ liệu nhạy cảm trong thư mục sandbox nội bộ bằng thuật toán chuẩn và chỉ dùng khóa do nền tảng quản lý an toàn.',
      'Lưu khóa ngoài Platform Keystore (`MASWE-0003`), ghi dữ liệu nhạy cảm vào log (`MASWE-0005`) và không chặn sao lưu (`MASWE-0006`).',
      'Xóa sạch bộ nhớ đệm WebView, tệp tạm cục bộ và dữ liệu phiên cá nhân ngay khi người dùng thực hiện thao tác đăng xuất.',
    ],
    correctIndex: 2,
    hint: 'Tìm tổ hợp chứa các sai phạm rò rỉ dữ liệu tại chỗ như để lộ khóa ngoài kho nền tảng, in log nhạy cảm và sao lưu không kiểm soát.',
    explanation:
      'Tiêu chuẩn OWASP MASVS nhóm `MASVS-STORAGE` liệt kê sáu điểm yếu cốt lõi (`MASWE-0001`..`0006`), trong đó bao gồm lưu dữ liệu nhạy cảm không mã hóa, lưu khóa mật mã ngoài Platform Keystore (`MASWE-0003`), hardcode dữ liệu nhạy cảm trong gói ứng dụng (`MASWE-0004`), ghi dữ liệu nhạy cảm vào log (`MASWE-0005`) và bỏ quên không loại trừ dữ liệu nhạy cảm khỏi backup (`MASWE-0006`). Ba phương án còn lại đều là thực hành tốt đáp ứng đúng MASVS-STORAGE.',
    theory:
      'OWASP `MASVS-STORAGE` yêu cầu lưu dữ liệu nhạy cảm an toàn trong sandbox có mã hóa, quản lý khóa mật mã bằng Platform Keystore/Keychain, không ghi dữ liệu nhạy cảm ra log và loại trừ chúng khỏi bản sao lưu.',
    examTip:
      'Kiểm tra nhanh checklist `MASVS-STORAGE`: Encrypted Storage + Platform Keystore + No Sensitive Logs + Exclude from Backup.',
    source: {
      name: 'OWASP MASVS — Mobile Application Security Verification Standard',
      url: 'https://mas.owasp.org/MASVS/',
      license: 'CC BY-SA 4.0',
    },
  },
  {
    id: 'SRC-SEC-12',
    topicId: 'MAD-SEC',
    difficulty: 'medium',
    keywords: ['Refresh Token', 'Access Token', 'Authentication'],
    question:
      'Để khắc phục điểm yếu `MASWE-0024` (Sensitive Data Accessible After Session Termination) trong nhóm `MASVS-AUTH` của OWASP MASVS, khi người dùng bấm "Đăng xuất" trên ứng dụng di động, hệ thống cần thực hiện đồng bộ thao tác nào?',
    options: [
      'Chỉ chuyển màn hình UI về trang đăng nhập và vẫn giữ nguyên Access Token lẫn Refresh Token trong Secure Storage để mở nhanh lần sau.',
      'Chỉ xóa biến trạng thái người dùng trong ViewModel nhưng không gửi yêu cầu hủy phiên lên máy chủ và giữ lại bộ đệm cục bộ trong SQLite.',
      'Chỉ xóa Access Token ngắn hạn ở bộ nhớ RAM trên thiết bị nhưng giữ nguyên Refresh Token trên máy chủ cho đến khi hết hạn tự nhiên.',
      'Thu hồi (revoke) Refresh Token và phiên làm việc ở phía máy chủ, đồng thời xóa sạch toàn bộ token cùng dữ liệu nhạy cảm đệm cục bộ.',
    ],
    correctIndex: 3,
    hint: 'Một quy trình đăng xuất an toàn phải cắt đứt quyền truy cập ở cả hai phía: máy chủ xác thực và vùng lưu trữ cục bộ trên thiết bị.',
    explanation:
      'Theo `MASVS-AUTH` (`MASWE-0024`), một phiên đăng xuất không trọn vẹn sẽ khiến kẻ tấn công vẫn có thể khai thác Refresh Token cũ trên máy chủ hoặc đọc lại dữ liệu nhạy cảm còn sót trong SQLite/Secure Storage trên thiết bị sau khi người dùng đã đăng xuất. Quy trình đúng chuẩn phải kết hợp hai phía: thu hồi phiên/Refresh Token trên backend (server-side revocation) và xóa sạch cả token lẫn cache/dữ liệu người dùng cục bộ trên client.',
    theory:
      'OWASP `MASVS-AUTH` (`MASWE-0024`) yêu cầu kết thúc phiên triệt để ở cả hai đầu: thu hồi token/session phía máy chủ và xóa sạch token cùng dữ liệu cá nhân lưu tạm trên thiết bị.',
    examTip:
      'Đăng xuất chuẩn bảo mật = Server revoke Refresh Token + Client wipe tokens & sensitive local cache (thiếu 1 trong 2 vẫn còn lỗ hổng).',
    source: {
      name: 'OWASP MASVS — Mobile Application Security Verification Standard',
      url: 'https://mas.owasp.org/MASVS/',
      license: 'CC BY-SA 4.0',
    },
  },
  {
    id: 'SRC-SEC-13',
    topicId: 'MAD-SEC',
    difficulty: 'medium',
    keywords: ['Obfuscation', 'Reverse Engineering'],
    question:
      'Theo hạng mục M7: Insufficient Binary Protections trong OWASP Mobile Top 10 (2024) và nhóm `MASVS-RESILIENCE` (`MASWE-0059`, `MASWE-0061`, `MASWE-0063`), cấu hình phát hành bản Release nào sau đây khiến ứng dụng cực kỳ dễ bị dịch ngược và chỉnh sửa mã nhị phân?',
    options: [
      'Phát hành bản Release còn bật `android:debuggable="true"`, sót tệp ký hiệu gỡ lỗi và tắt hoàn toàn làm rối mã nguồn/tài nguyên.',
      'Bật R8/ProGuard để rút gọn, làm rối mã nguồn, tắt cờ debuggable trên bản Release và chỉ bật công cụ gỡ lỗi cho bản Debug nội bộ.',
      'Ký ứng dụng bằng lược đồ ký APK mới nhất (APK Signature Scheme v2/v3) và lưu tệp mapping giải mã stacktrace an toàn ở backend.',
      'Áp dụng kiểm tra tính toàn vẹn gói ứng dụng lúc chạy và vô hiệu hóa hoàn toàn cơ chế gỡ lỗi WebView trên môi trường sản phẩm.',
    ],
    correctIndex: 0,
    hint: 'Tìm cấu hình bỏ qua các lớp bảo vệ tệp nhị phân của bản phát hành, tạo điều kiện gắn trình gỡ lỗi và đọc mã nguồn dễ dàng.',
    explanation:
      'OWASP Mobile Top 10 M7 (Insufficient Binary Protections) và `MASVS-RESILIENCE` cảnh báo việc bỏ qua các lớp bảo vệ tệp nhị phân như không bật code/resource obfuscation (`MASWE-0059`/`0060`), để sót debug artifacts (`MASWE-0061`) và không tắt cơ chế debug (`MASWE-0063`, như để `android:debuggable="true"`). Khi cờ debuggable bật trên bản Release, kẻ tấn công có thể gắn trình gỡ lỗi trực tiếp để đọc bộ nhớ và thao túng luồng thực thi ngay cả trên thiết bị chưa root.',
    theory:
      'OWASP M7 & `MASVS-RESILIENCE` yêu cầu làm cứng bản phát hành bằng cách tắt hoàn toàn chế độ debuggable/WebView debugging, loại bỏ debug artifacts và áp dụng code/resource obfuscation.',
    examTip:
      'Cờ `android:debuggable="true"` trên bản Release là lỗi nghiêm trọng cho phép gắn debugger đọc dữ liệu mà không cần root máy.',
    source: {
      name: 'OWASP Mobile Top 10 (2024)',
      url: 'https://owasp.org/www-project-mobile-top-10',
      license: 'CC BY-SA 4.0',
    },
  },
  {
    id: 'SRC-SEC-14',
    topicId: 'MAD-SEC',
    difficulty: 'medium',
    keywords: ['Keystore/Keychain', 'Encryption', 'Secure Storage'],
    question:
      'Quan sát đoạn mã khởi tạo khóa đối xứng theo tài liệu Android Keystore system dưới đây. Cấu hình `KeyGenParameterSpec` này thiết lập cơ chế bảo mật nào cho khóa `your_secure_key_alias`?',
    codeSnippet: `val keyGenerator = KeyGenerator.getInstance(
    KeyProperties.KEY_ALGORITHM_AES,
    "AndroidKeyStore"
)
val spec = KeyGenParameterSpec.Builder(
    "your_secure_key_alias",
    KeyProperties.PURPOSE_ENCRYPT or KeyProperties.PURPOSE_DECRYPT
)
    .setBlockModes(KeyProperties.BLOCK_MODE_GCM)
    .setEncryptionPaddings(KeyProperties.ENCRYPTION_PADDING_NONE)
    .build()
keyGenerator.init(spec)
val secretKey = keyGenerator.generateKey()`,
    options: [
      'Sinh khóa AES trong bộ nhớ tiến trình ứng dụng rồi cho phép trích xuất chuỗi byte thô để tự lưu vào SharedPreferences.',
      'Khởi tạo cặp khóa bất đối xứng RSA chỉ phục vụ mục đích ký số và tự động tắt toàn bộ kiểm tra toàn vẹn bản mã.',
      'Sinh và giữ khóa AES trong `"AndroidKeyStore"` tách khỏi bộ nhớ tiến trình, đồng thời ép dùng `AES-GCM` không padding.',
      'Đồng bộ khóa đối xứng vừa tạo lên máy chủ đám mây để mã hóa hộ phía thiết bị và dùng chung giữa nhiều ứng dụng khác nhau.',
    ],
    correctIndex: 2,
    hint: 'Để ý tên provider truyền vào `KeyGenerator.getInstance` cùng các ràng buộc `PURPOSE_*`, `BLOCK_MODE_GCM` và `PADDING_NONE`.',
    explanation:
      'Khi truyền provider `"AndroidKeyStore"` vào `KeyGenerator.getInstance(...)` và cấu hình bằng `KeyGenParameterSpec.Builder`, Android Keystore sinh khóa trực tiếp trong vùng lưu trữ bảo mật (ngăn trích xuất raw key bytes vào tiến trình ứng dụng hay SharedPreferences) và cưỡng chế chính sách sử dụng khóa: chỉ cho phép `PURPOSE_ENCRYPT`/`PURPOSE_DECRYPT`, bắt buộc chế độ `BLOCK_MODE_GCM` (mã hóa có xác thực toàn vẹn) và `ENCRYPTION_PADDING_NONE`. Đây là khóa AES đối xứng cục bộ, không phải RSA và không đồng bộ lên đám mây.',
    theory:
      'Android Keystore sử dụng `KeyGenParameterSpec` để vừa tạo khóa không thể trích xuất bên trong provider `"AndroidKeyStore"`, vừa khóa chặt mục đích sử dụng (purpose), chế độ khối (block mode) và padding ở tầng hệ thống.',
    examTip:
      'Nhìn code Keystore: provider `"AndroidKeyStore"` + `KeyGenParameterSpec` = khóa cách ly khỏi process memory + ép đúng mục đích/thuật toán (AES-GCM).',
    source: {
      name: 'Android Developers — Android Keystore system',
      url: 'https://developer.android.com/privacy-and-security/keystore',
      license: 'CC BY 4.0',
    },
  },
  {
    id: 'SRC-SEC-15',
    topicId: 'MAD-SEC',
    difficulty: 'medium',
    keywords: ['Privacy', 'Authorization'],
    question:
      'Theo nhóm kiểm soát `MASVS-PRIVACY` của OWASP MASVS (`MASWE-0067`, `MASWE-0068`, `MASWE-0078`), thực hành nào sau đây đảm bảo tôn trọng quyền riêng tư khi cần phân tích hành vi sử dụng trong ứng dụng di động?',
    options: [
      'Đọc mã phần cứng cố định không thể đặt lại như IMEI hoặc địa chỉ MAC thiết bị để theo dõi người dùng xuyên suốt giữa nhiều ứng dụng.',
      'Tránh dùng mã phần cứng cố định để theo dõi, áp dụng ẩn danh/giả danh hóa dữ liệu và xin sự đồng ý (consent) minh bạch từ người dùng.',
      'Bật sẵn toàn bộ tùy chọn chia sẻ dữ liệu vị trí và danh bạ cho đối tác quảng cáo theo cấu hình mặc định mà không cần người dùng chọn.',
      'Gom toàn bộ lịch sử hành vi gắn trực tiếp với số điện thoại thật vào máy chủ phân tích và lược bỏ khai báo tracking domain trên cửa hàng.',
    ],
    correctIndex: 1,
    hint: 'Hãy nghĩ đến ba nguyên tắc bảo vệ quyền riêng tư: loại định danh có thể đặt lại, ẩn danh hóa dữ liệu và sự đồng ý rõ ràng.',
    explanation:
      'OWASP `MASVS-PRIVACY` chỉ rõ các điểm yếu cần tránh gồm thiếu ẩn danh/giả danh hóa (`MASWE-0067`), dùng sai định danh để theo dõi người dùng (`MASWE-0068` — ví dụ lạm dụng IMEI/MAC không thể reset), mặc định thiếu bảo vệ riêng tư (`MASWE-0071`), thiếu khai báo thu thập dữ liệu/tracking domain (`MASWE-0073`/`0074`) và cơ chế xin consent mơ hồ (`MASWE-0078`). Do đó cần dùng định danh có thể đặt lại/theo phạm vi ứng dụng, giả danh hóa dữ liệu phân tích và xin sự đồng ý tường minh.',
    theory:
      'OWASP `MASVS-PRIVACY` yêu cầu tối thiểu hóa quyền, ẩn danh/giả danh hóa dữ liệu, không dùng mã phần cứng cố định để theo dõi, thiết lập mặc định tôn trọng riêng tư và thu thập sự đồng ý minh bạch.',
    examTip:
      'Thấy đề xuất dùng IMEI, Serial Number hoặc MAC address để tracking user -> vi phạm trực tiếp `MASVS-PRIVACY` (`MASWE-0068`).',
    source: {
      name: 'OWASP MASVS — Mobile Application Security Verification Standard',
      url: 'https://mas.owasp.org/MASVS/',
      license: 'CC BY-SA 4.0',
    },
  },
  {
    id: 'SRC-SEC-16',
    topicId: 'MAD-SEC',
    difficulty: 'hard',
    keywords: ['Keystore/Keychain', 'Secret Key', 'Encryption'],
    question:
      'Theo tài liệu Android Keystore system của Android Developers, vì một số thiết bị Android có thể rơi về triển khai khóa bằng phần mềm nếu thiếu phần cứng bảo mật, cơ chế nào cho phép máy chủ của ứng dụng ngân hàng xác minh bằng mật mã rằng cặp khóa của người dùng thực sự nằm trong TEE hoặc chip StrongBox Secure Element?',
    options: [
      'Đọc thông tin phần cứng như `Build.MODEL` và phiên bản Android gửi trong phần thân JSON để máy chủ đối chiếu danh sách mẫu máy.',
      'Kiểm tra chữ ký gói cài đặt APK và xác nhận cấu hình R8 Obfuscation đã được kích hoạt trong tệp `build.gradle.kts` của ứng dụng.',
      'Trích xuất trực tiếp chuỗi byte thô của Private Key từ Android Keystore rồi gửi qua HTTPS lên máy chủ để kiểm chứng mức bảo mật.',
      'Dùng Key Attestation lấy chuỗi chứng chỉ qua `KeyStore.getCertificateChain()` gửi lên máy chủ xác thực phần mở rộng phần cứng và gốc Google.',
    ],
    correctIndex: 3,
    hint: 'Máy chủ không thể tin lời tự khai báo từ thiết bị hay đọc Private Key; nó cần một chuỗi chứng chỉ có chữ ký xác thực từ phần cứng.',
    explanation:
      'Android Developers cung cấp cơ chế Key Attestation để giải quyết bài toán tin cậy phần cứng: khi sinh cặp khóa trong Android Keystore kèm attestation challenge từ máy chủ, ứng dụng lấy chuỗi chứng chỉ bằng `KeyStore.getCertificateChain()` và gửi về backend. Máy chủ kiểm chứng chữ ký chuỗi chứng chỉ nối về Google Hardware Attestation Root và đọc các phần mở rộng (attestation extensions) để khẳng định khóa thực sự nằm trong TEE hoặc chip độc lập StrongBox (có CPU, bộ nhớ và bộ sinh số ngẫu nhiên riêng). `Build.MODEL` dễ bị giả mạo, R8 không chứng minh được vị trí lưu khóa phần cứng, còn Private Key trong Keystore không thể xuất ra ngoài.',
    theory:
      'Key Attestation (`KeyStore.getCertificateChain()`) cho phép backend xác minh mật mã nguồn gốc phần cứng (TEE hoặc StrongBox Secure Element) và thuộc tính bảo mật của khóa sinh trong Android Keystore.',
    examTip:
      'Cần chứng minh với backend rằng khóa thực sự nằm trong TEE/StrongBox (không bị fallback phần mềm) -> chọn ngay Key Attestation (`KeyStore.getCertificateChain()`).',
    source: {
      name: 'Android Developers — Android Keystore system',
      url: 'https://developer.android.com/privacy-and-security/keystore',
      license: 'CC BY 4.0',
    },
  },
  {
    id: 'SRC-SEC-17',
    topicId: 'MAD-SEC',
    difficulty: 'hard',
    keywords: ['Authentication', 'Keystore/Keychain', 'Access Token'],
    question:
      'Theo kiểm soát `MASWE-0022` (Crypto Keys Not Invalidated on New Biometric Enrollment) và khuyến nghị `MASTG-BEST-0037` của OWASP MASVS, vì sao khóa mật mã trong Keystore/Keychain dùng để giải mã Access Token hoặc ký giao dịch bằng sinh trắc học phải bị vô hiệu hóa khi thiết bị có dấu vân tay hoặc khuôn mặt mới được đăng ký thêm?',
    options: [
      'Vì phần cứng cảm biến sinh trắc học chỉ lưu được một mẫu duy nhất nên khóa cũ sẽ gây xung đột chỉ mục và lỗi tràn vùng nhớ TEE.',
      'Vì mỗi lần thêm mẫu sinh trắc học mới, hệ điều hành buộc phải đổi thuật toán mã hóa khóa lưu trữ sang chuẩn khác làm hỏng bản mã cũ.',
      'Vì kẻ tấn công biết mã PIN có thể thêm vân tay của mình để mở khóa trực tiếp bí mật ứng dụng nếu khóa cũ không bị vô hiệu hóa.',
      'Vì Android Keystore và iOS Keychain tự động đồng bộ khóa sinh trắc học qua tài khoản đám mây khi danh sách vân tay thay đổi.',
    ],
    correctIndex: 2,
    hint: 'Hãy đặt tình huống kẻ gian biết mã khóa màn hình và tự vào Cài đặt thêm dấu vân tay của chính họ trên chiếc điện thoại đó.',
    explanation:
      'Nếu một thiết bị bị lộ mã khóa màn hình, kẻ tấn công có thể vào Cài đặt hệ thống thêm dấu vân tay của bản thân. Khi ứng dụng cấu hình khóa Keystore với `setInvalidatedByBiometricEnrollment(true)` (tương ứng tùy chọn `biometryCurrentSet` trên iOS Keychain), bất kỳ thay đổi nào trong tập dữ liệu sinh trắc học đã đăng ký sẽ lập tức vô hiệu hóa khóa mật mã gắn sinh trắc học đó, buộc ứng dụng phát hiện ngoại lệ và yêu cầu người dùng xác thực lại bằng mật khẩu/MFA trước khi sinh khóa mới. Các lý do về giới hạn 1 vân tay, tự đổi thuật toán hay đồng bộ khóa lên đám mây đều sai kỹ thuật.',
    theory:
      'OWASP `MASVS-AUTH` (`MASWE-0022` / `MASTG-BEST-0037`) yêu cầu vô hiệu hóa khóa mật mã gắn sinh trắc học ngay khi có mẫu sinh trắc học mới được thêm vào thiết bị, ngăn chiếm đoạt phiên thông qua việc thêm vân tay trái phép.',
    examTip:
      'Nhớ cặp cờ chống thêm vân tay lén: Android = `setInvalidatedByBiometricEnrollment(true)`; iOS = `.biometryCurrentSet`.',
    source: {
      name: 'OWASP MASVS — Mobile Application Security Verification Standard',
      url: 'https://mas.owasp.org/MASVS/',
      license: 'CC BY-SA 4.0',
    },
  },
  {
    id: 'SRC-SEC-18',
    topicId: 'MAD-SEC',
    difficulty: 'hard',
    keywords: ['HTTPS/TLS', 'Reverse Engineering'],
    question:
      'Một lập trình viên gặp lỗi chứng chỉ tự ký (self-signed certificate) trên môi trường staging nên đã cài đặt một `X509TrustManager` rỗng bỏ qua kiểm tra trong `checkServerTrusted()` kèm `HostnameVerifier` luôn trả về `true`, sau đó quên gỡ trước khi phát hành bản Release. Theo `MASVS-NETWORK` (`MASWE-0027`, `MASTG-TEST-0282`), hậu quả nghiêm trọng nhất của đoạn mã này là gì?',
    codeSnippet: `val unsafeTrustManager = object : X509TrustManager {
    override fun checkClientTrusted(chain: Array<X509Certificate>, authType: String) {}
    override fun checkServerTrusted(chain: Array<X509Certificate>, authType: String) {}
    override fun getAcceptedIssuers(): Array<X509Certificate> = arrayOf()
}`,
    options: [
      'Phá vỡ xác thực máy chủ TLS: dù dùng `https://`, ứng dụng tin mọi chứng chỉ giả và tên miền sai, tạo điều kiện tấn công MitM giải mã lưu lượng.',
      'Chỉ hạ cấp phiên bản đàm phán từ TLS 1.3 xuống TLS 1.2 khi kết nối tới API nhưng vẫn bảo đảm an toàn trước các chứng chỉ giả mạo.',
      'Khiến hệ điều hành Android tự động chặn toàn bộ lưu lượng mạng của ứng dụng khi thiết bị chuyển sang mạng di động 5G hoặc kết nối VPN.',
      'Không gây rủi ro bảo mật đáng kể cho dữ liệu người dùng vì tiền tố `https://` luôn tự mã hóa đường truyền bất kể bước kiểm tra chứng chỉ.',
    ],
    correctIndex: 0,
    hint: 'Mã hóa đường truyền có còn ngăn được kẻ nghe lén đứng giữa không nếu ứng dụng không kiểm chứng mình đang nối tới đúng máy chủ thật?',
    explanation:
      'Mã hóa đường truyền chỉ thực sự an toàn khi kết hợp với xác thực đúng danh tính máy chủ (server trust validation). Một `X509TrustManager` bỏ trống `checkServerTrusted()` kết hợp `HostnameVerifier` luôn trả `true` (tương ứng lỗi `MASTG-TEST-0282` trên Android, hoặc xử lý sai `URLSessionDelegate` theo `MASTG-BEST-0073` trên iOS) vô hiệu hóa toàn bộ bước kiểm tra chuỗi chứng chỉ CA, hạn sử dụng và tên miền — biến kết nối `https://` thành mồi ngon cho tấn công MitM với bất kỳ chứng chỉ tự ký nào (lỗi `MASWE-0027: Insecure Certificate Validation`). Với môi trường staging, nên cấu hình CA thử nghiệm riêng cho biến thể Debug qua `network_security_config.xml` thay vì viết TrustManager tin cậy tất cả.',
    theory:
      'OWASP `MASVS-NETWORK` (`MASWE-0027`) nghiêm cấm việc vô hiệu hóa kiểm tra chứng chỉ TLS hay hostname trong code; mã hóa HTTPS trở nên vô nghĩa trước MitM nếu bỏ qua xác thực máy chủ.',
    examTip:
      'Thấy `checkServerTrusted() {}` rỗng hoặc `HostnameVerifier { _, _ -> true }` -> lỗi bảo mật cực nghiêm trọng phá hủy hoàn toàn TLS!',
    source: {
      name: 'OWASP MASVS — Mobile Application Security Verification Standard',
      url: 'https://mas.owasp.org/MASVS/',
      license: 'CC BY-SA 4.0',
    },
  },
  {
    id: 'SRC-SEC-19',
    topicId: 'MAD-SEC',
    difficulty: 'hard',
    keywords: ['Obfuscation', 'Reverse Engineering', 'Secret Key'],
    question:
      'Đối với các ứng dụng rủi ro cao như ví điện tử hoặc ngân hàng số, kiến trúc phòng thủ theo chiều sâu dựa trên nhóm kiểm soát `MASVS-RESILIENCE` của OWASP MASVS kết hợp những lớp kỹ thuật nào và phải giữ nguyên giới hạn kiến trúc nào?',
    options: [
      'Chỉ cần bật R8 Obfuscation để đổi tên lớp và phương thức là đủ ngăn dịch ngược tuyệt đối nên có thể lưu Secret Key thanh toán trong ứng dụng.',
      'Chỉ cần kiểm tra tệp `/system/bin/su` một lần duy nhất lúc khởi động ứng dụng là chặn vĩnh viễn mọi công cụ hooking động và phân tích bộ nhớ.',
      'Tập trung kiểm tra toàn vẹn mã nguồn hoàn toàn ở phía thiết bị khách để giảm tải và lược bỏ các bước xác thực giao dịch phía máy chủ backend.',
      'Kết hợp làm rối mã tĩnh, kiểm tra chống debugger/hooking lúc chạy và Attestation xác minh ở server, nhưng KHÔNG thay thế kiểm soát backend hay lưu bí mật trên client.',
    ],
    correctIndex: 3,
    hint: 'Phòng thủ đa lớp phía client giúp tăng chi phí tấn công, nhưng liệu nó có bao giờ thay thế được nguyên tắc kiểm soát ở máy chủ?',
    explanation:
      'Nhóm `MASVS-RESILIENCE` của OWASP định nghĩa rõ phòng vệ chống dịch ngược và giả mạo là một hệ thống đa lớp (defense-in-depth): vừa tăng độ khó phân tích tĩnh (`MASWE-0059/0060/0061`), vừa kiểm tra liên tục các tín hiệu runtime/RASP chống debugger, emulator và công cụ hooking (`MASWE-0051..0065`), kết hợp chứng thực thiết bị/ứng dụng được xác minh bởi backend (`MASWE-0054/0056`: Play Integrity API, Apple App Attest). Tuy nhiên, mọi cơ chế resilience phía client chỉ giúp tăng chi phí tấn công và cung cấp tín hiệu đánh giá rủi ro, tuyệt đối không thay thế bảo mật phía server và không cho phép nhúng Secret Key đặc quyền trong client.',
    theory:
      'OWASP `MASVS-RESILIENCE` kết hợp Obfuscation + kiểm tra toàn vẹn/anti-debugging/anti-hooking runtime + App/Device Attestation xác minh phía server như một lớp phòng thủ tăng độ khó, không thay thế server-side security.',
    examTip:
      'Gặp câu hỏi kiến trúc Fintech/Banking theo `MASVS-RESILIENCE`: chọn giải pháp đa lớp (Obfuscation + RASP runtime + Server-verified Attestation) và KHÔNG thay thế kiểm tra Backend.',
    source: {
      name: 'OWASP MASVS — Mobile Application Security Verification Standard',
      url: 'https://mas.owasp.org/MASVS/',
      license: 'CC BY-SA 4.0',
    },
  },
  {
    id: 'SRC-SEC-20',
    topicId: 'MAD-SEC',
    difficulty: 'hard',
    keywords: ['Refresh Token', 'Access Token', 'Authorization', 'Secure Storage'],
    question:
      'Trong một ứng dụng tài chính di động đã lưu cặp Access Token và Refresh Token trong Secure Storage, khi người dùng thực hiện giao dịch giá trị lớn hoặc đổi tài khoản nhận tiền, vì sao OWASP `MASVS-AUTH` (`MASWE-0023` và `MASWE-0025`) yêu cầu máy chủ áp dụng Step-Up Authentication thay vì chỉ tin cậy Access Token đang còn hạn?',
    options: [
      'Vì Access Token lưu trong Secure Storage chỉ mang thông tin danh tính cơ bản và không thể gửi kèm trong phần header của các yêu cầu giao dịch HTTP POST.',
      'Vì phiên mở có thể bị người khác lạm dụng; cần xác thực bổ sung mạnh (MFA/OTP hoặc chữ ký sinh trắc học) được máy chủ kiểm chứng tươi mới để đảm bảo chống chối bỏ.',
      'Vì Refresh Token được thiết kế chỉ cấp quyền đọc số dư tài khoản nên bắt buộc phải đổi cặp token mới hoàn toàn trước khi máy chủ chấp nhận lệnh chuyển tiền.',
      'Vì kiểm tra sinh trắc học cục bộ trả về cờ `true` ở phía giao diện đã đủ đảm bảo tính chống chối bỏ nên máy chủ không cần xác minh bằng chứng mật mã mới.',
    ],
    correctIndex: 1,
    hint: 'Một phiên đang mở chứng minh ai đó đã từng đăng nhập trước đó, nhưng có đảm bảo đúng chủ tài khoản đang phê duyệt giao dịch nhạy cảm lúc này không?',
    explanation:
      'Theo `MASVS-AUTH` (`MASWE-0023: Step-Up Authentication Not Implemented for Sensitive Actions` và `MASWE-0025: Lack of Non-Repudiation for Critical Actions`), một Access Token hợp lệ từ phiên đăng nhập trước đó chỉ chứng minh người dùng đã từng đăng nhập chứ không đảm bảo người đang cầm điện thoại tại đúng giây phút chuyển tiền là chủ tài khoản hợp lệ. Step-Up Authentication yêu cầu nâng mức xác thực (fresh OTP/MFA hoặc xác nhận tường minh gắn chữ ký mật mã từ khóa Keystore/Keychain được mở bằng sinh trắc học mạnh) để backend kiểm chứng quyền thực hiện giao dịch trọng yếu và tạo bằng chứng chống chối bỏ. Các giả định về giới hạn HTTP POST, Refresh Token chỉ đọc số dư hay chỉ cần cờ boolean phía UI đều sai bản chất.',
    theory:
      'Step-Up Authentication (`MASWE-0023`) yêu cầu xác thực tăng cường theo ngữ cảnh rủi ro cho các thao tác trọng yếu (chuyển tiền, đổi bảo mật) ngay cả khi phiên Access/Refresh Token hiện tại vẫn còn hiệu lực.',
    examTip:
      'Thấy tình huống "đã đăng nhập có Access Token hợp lệ, nhưng sắp thực hiện hành động cực nhạy cảm (chuyển tiền/đổi email)" -> Step-Up Authentication.',
    source: {
      name: 'OWASP MASVS — Mobile Application Security Verification Standard',
      url: 'https://mas.owasp.org/MASVS/',
      license: 'CC BY-SA 4.0',
    },
  },
];
