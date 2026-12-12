import type { RawQuestion } from '../../types/quiz';

export const SRC_API_QUESTIONS: readonly RawQuestion[] = [
  {
    id: 'SRC-API-01',
    topicId: 'MAD-API',
    difficulty: 'easy',
    keywords: ['HTTP', 'Request'],
    question:
      'Trong giao tiếp giữa ứng dụng di động và máy chủ web, thuật ngữ viết tắt HTTP là tên đầy đủ của giao thức nào?',
    options: [
      'HyperText Transmission Protocol',
      'HyperTest Transfer Product',
      'HyperText Transfer Protocol',
      'HyperText Transfer Password',
    ],
    correctIndex: 2,
    explanation:
      'HTTP là viết tắt của HyperText Transfer Protocol, giao thức tầng ứng dụng nền tảng của World Wide Web và các dịch vụ REST API cho phép client gửi yêu cầu (Request) và máy chủ trả về phản hồi (Response). Các cụm từ "Transmission Protocol", "Transfer Product" hay "Transfer Password" đều là biến thể gây nhiễu không đúng tên chuẩn.',
    theory:
      'HTTP (HyperText Transfer Protocol) là giao thức truyền tải tầng ứng dụng theo mô hình Request–Response, nền tảng cho giao tiếp REST API trên ứng dụng di động.',
    examTip:
      'Cẩn thận bẫy chính tả tiếng Anh: chữ T thứ hai là "Transfer" (không phải "Transmission").',
    source: {
      name: 'freeCodeCamp Developer Quiz — General CS',
      url: 'https://github.com/freeCodeCamp/Developer_Quiz_Site/blob/main/src/data/general-cs-quiz.ts',
      license: 'BSD-3-Clause',
      originalQuestion: 'What does HTTP stand for?',
    },
  },
  {
    id: 'SRC-API-02',
    topicId: 'MAD-API',
    difficulty: 'easy',
    keywords: ['REST API', 'HTTP'],
    question:
      'Trong phát triển ứng dụng Android hiện đại, Retrofit là thư viện bên thứ ba phổ biến giúp ứng dụng gửi các yêu cầu HTTP tới loại dịch vụ web (web service) nào?',
    options: [
      'RESTful',
      'Socket',
      'XML',
      'JSON',
    ],
    correctIndex: 0,
    explanation:
      'Theo khóa học Android Basics with Compose của Google Android Developers, Retrofit là một HTTP client library giúp ứng dụng Android khai báo interface và gửi yêu cầu tới các dịch vụ web chuẩn RESTful. XML và JSON là các định dạng tuần tự hóa dữ liệu (data formats), còn raw Socket là cơ chế kết nối tầng thấp khác với REST over HTTP.',
    theory:
      'Retrofit chuyển đổi đặc tả REST API thành các phương thức interface Kotlin/Java an toàn kiểu dữ liệu, giúp gửi yêu cầu HTTP và nhận phản hồi từ dịch vụ RESTful ngắn gọn hơn.',
    examTip:
      'Retrofit gọi tới "RESTful web service" — đừng nhầm định dạng dữ liệu (JSON/XML) với loại dịch vụ web (RESTful).',
    source: {
      name: 'Google Android Developers — Get Data From the Internet Quiz',
      url: 'https://developer.android.com/courses/quizzes/android-basics-compose-unit-5-pathway-1/android-basics-compose-unit-5-pathway-1',
      license: 'CC BY 4.0',
      originalQuestion:
        'Retrofit is a third-party library that enables your app to make requests to a(n) ___ web service.',
    },
  },
  {
    id: 'SRC-API-03',
    topicId: 'MAD-API',
    difficulty: 'easy',
    keywords: ['HTTP', 'Request'],
    question:
      'Trong các tên thao tác dưới đây, phương thức nào KHÔNG phải là một phương thức (method) chuẩn của giao thức HTTP?',
    options: [
      'GET',
      'POST',
      'DELETE',
      'SET',
    ],
    correctIndex: 3,
    explanation:
      'Đặc tả HTTP định nghĩa các phương thức chuẩn như `GET`, `POST`, `PUT`, `PATCH`, `DELETE`, `HEAD`, `OPTIONS` để biểu đạt hành động lên tài nguyên. Không có phương thức HTTP nào mang tên `SET`; khi cần ghi đè hoặc cập nhật tài nguyên trên máy chủ, REST API sử dụng `PUT` hoặc `PATCH`.',
    theory:
      'Các phương thức HTTP phổ biến nhất khi làm việc với REST API gồm `GET` (đọc), `POST` (tạo mới), `PUT` (thay thế toàn bộ), `PATCH` (cập nhật một phần) và `DELETE` (xóa).',
    examTip:
      'Bộ CRUD chuẩn của HTTP là GET, POST, PUT/PATCH, DELETE — thấy `SET`, `FETCH` hay `UPDATE` đều không phải HTTP method chuẩn.',
    source: {
      name: 'Google Android Developers — Load and Display Images Quiz',
      url: 'https://developer.android.com/courses/quizzes/android-basics-compose-unit-5-pathway-2/android-basics-compose-unit-5-pathway-2',
      license: 'CC BY 4.0',
      originalQuestion: 'Which of the following is not a common HTTP operation/method:',
    },
  },
  {
    id: 'SRC-API-04',
    topicId: 'MAD-API',
    difficulty: 'easy',
    keywords: ['Endpoint', 'HTTP'],
    question:
      'Xét địa chỉ Endpoint `https://google.com/search?q=android`. Trong cấu trúc chuẩn của một URL, phân đoạn `/search` được gọi là thành phần nào?',
    options: [
      'Host',
      'Path',
      'Query',
      'Parameters',
    ],
    correctIndex: 1,
    explanation:
      'Một URL chuẩn gồm các thành phần chính: Scheme (`https`), Host (`google.com`), Path (`/search`) và Query (`q=android`). Phân đoạn `/search` ngay sau Host và trước dấu `?` chính là Path giúp máy chủ định tuyến yêu cầu đến đúng tài nguyên hoặc Endpoint cần xử lý.',
    theory:
      'Cấu trúc URL gồm `scheme://host[:port]/path?query#fragment`, trong đó `path` định vị tài nguyên cụ thể còn `query` truyền các tham số tìm kiếm hoặc lọc.',
    examTip:
      'Chia cắt URL trong 3 giây: `https` = Scheme, `google.com` = Host, `/search` = Path, `?q=android` = Query.',
    source: {
      name: 'Google Android Developers — Getting Data From the Internet Quiz',
      url: 'https://developer.android.com/courses/quizzes/android-basics-kotlin-unit-4-pathway-2/android-basics-kotlin-unit-4-pathway-2',
      license: 'CC BY 4.0',
      originalQuestion: 'In the URL https://google.com/search?q=android, /search is called the ___.',
    },
  },
  {
    id: 'SRC-API-05',
    topicId: 'MAD-API',
    difficulty: 'easy',
    keywords: ['Status Code', 'Response', 'HTTP'],
    question:
      'Theo tài liệu chuẩn HTTP Response Status Codes trên MDN Web Docs, mã số nào sau đây KHÔNG phải là một HTTP Status Code tiêu chuẩn?',
    options: [
      '702',
      '403',
      '504',
      '201',
    ],
    correctIndex: 0,
    explanation:
      'Theo chuẩn RFC và tài liệu MDN Web Docs, tất cả các mã trạng thái phản hồi HTTP hợp lệ đều được chia thành đúng 5 nhóm nằm trong dải 100–599: Thông tin (100–199), Thành công (200–299), Chuyển hướng (300–399), Lỗi Client (400–499) và Lỗi Server (500–599). Do đó `702` không thuộc bất kỳ nhóm HTTP Status Code chuẩn nào, còn `201`, `403`, `504` đều là mã tiêu chuẩn.',
    theory:
      'HTTP Response Status Codes chỉ tồn tại trong dải 100–599 tương ứng 5 lớp ngữ nghĩa (1xx đến 5xx), giúp ứng dụng di động phân nhánh xử lý phản hồi nhất quán.',
    examTip:
      'Thấy bất kỳ mã trạng thái nào nhỏ hơn 100 hoặc từ 600 trở lên (như 702) -> chắc chắn KHÔNG phải HTTP Status Code chuẩn.',
    source: {
      name: 'MDN Web Docs & freeCodeCamp Developer Quiz — HTTP Status Codes',
      url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Status',
      license: 'CC BY-SA 2.5+',
      originalQuestion: 'Which one is NOT a standard HTTP response status code?',
    },
  },
  {
    id: 'SRC-API-06',
    topicId: 'MAD-API',
    difficulty: 'easy',
    keywords: ['JSON', 'Deserialization'],
    question:
      'Trong phát triển ứng dụng Android kết nối REST API, quá trình biến đổi một chuỗi phản hồi JSON nhận từ máy chủ thành các đối tượng dữ liệu có thể sử dụng trực tiếp trong mã nguồn (như khi dùng Gson, Moshi hay kotlinx.serialization) được gọi là gì?',
    options: [
      'JSON Encoding',
      'JSON Serialization',
      'JSON Parsing (Deserialization)',
      'JSON Compression',
    ],
    correctIndex: 2,
    explanation:
      'Quá trình phân tích chuỗi văn bản JSON nhận về từ web service và chuyển thành các đối tượng cấu trúc (DTO/data class) trong bộ nhớ gọi là JSON Parsing hay Deserialization. Ngược lại, Serialization đi theo chiều từ đối tượng trong bộ nhớ sang chuỗi JSON, còn Encoding và Compression xử lý mã hóa ký tự hoặc giảm dung lượng truyền tải.',
    theory:
      'JSON Parsing (Deserialization) chuyển phản hồi dạng văn bản JSON từ máy chủ thành các đối tượng có kiểu tĩnh trong Kotlin/Swift để ứng dụng xử lý an toàn.',
    examTip:
      'Nhận chuỗi JSON từ server -> biến thành đối tượng dùng được trong code = Parsing / Deserialization.',
    source: {
      name: 'Google Android Developers — Get Data From the Internet Quiz',
      url: 'https://developer.android.com/courses/quizzes/android-basics-compose-unit-5-pathway-1/android-basics-compose-unit-5-pathway-1',
      license: 'CC BY 4.0',
      originalQuestion:
        'The process of turning a JSON result into usable data, as is done with Gson, is called JSON ___.',
    },
  },
  {
    id: 'SRC-API-07',
    topicId: 'MAD-API',
    difficulty: 'easy',
    keywords: ['Request', 'Network Error'],
    question:
      'Để ứng dụng Android được phép mở kết nối mạng và gửi HTTP Request ra Internet mà không bị hệ điều hành chặn bằng lỗi bảo mật (Network Error / SecurityException), lập trình viên phải khai báo quyền `android.permission.INTERNET` trong tệp nào?',
    options: [
      'Tệp `MainActivity.kt` bằng cách ghi đè phương thức `onCreate()` trước khi gọi API',
      'Tệp `AndroidManifest.xml` bằng thẻ `<uses-permission android:name="android.permission.INTERNET" />`',
      'Tệp `build.gradle` trong khối `dependencies` cùng với thư viện Retrofit và OkHttp',
      'Tệp lớp `ViewModel` thông qua chú thích `@RequiresPermission` trước hàm gọi mạng',
    ],
    correctIndex: 1,
    explanation:
      'Trên Android, quyền `android.permission.INTERNET` thuộc nhóm Normal Permission và bắt buộc phải khai báo bằng thẻ `<uses-permission>` bên trong tệp `AndroidManifest.xml`. Nếu quên khai báo trong Manifest, mọi nỗ lực mở socket kết nối mạng đều thất bại ngay lập tức dù đã cài đủ thư viện trong `build.gradle` hay gọi đúng trong `ViewModel`.',
    theory:
      'Mọi ứng dụng Android cần kết nối Internet đều phải đăng ký `android.permission.INTERNET` trong `AndroidManifest.xml` để hệ điều hành cấp quyền mở kết nối mạng lúc cài đặt.',
    examTip:
      'Quyền ứng dụng Android (`<uses-permission>`) luôn khai báo trong `AndroidManifest.xml`, không phải `build.gradle`.',
    source: {
      name: 'Google Android Developers — Get Data From the Internet Quiz',
      url: 'https://developer.android.com/courses/quizzes/android-basics-compose-unit-5-pathway-1/android-basics-compose-unit-5-pathway-1',
      license: 'CC BY 4.0',
      originalQuestion:
        "To enable your app to make connections to the Internet, add the 'android.permission.INTERNET' permission in the ___ file.",
    },
  },
  {
    id: 'SRC-API-08',
    topicId: 'MAD-API',
    difficulty: 'medium',
    keywords: ['REST API', 'Endpoint', 'Response'],
    question:
      'Theo khóa học Android Developers về kết nối dịch vụ mạng, tập hợp đặc điểm nào sau đây mô tả ĐÚNG bản chất kiến trúc của một dịch vụ RESTful?',
    options: [
      'Bắt buộc mọi phản hồi phải ở định dạng JSON và máy chủ luôn giữ trạng thái phiên client trong RAM',
      'Chỉ hoạt động qua kết nối ngang hàng không có máy chủ trung tâm và ẩn toàn bộ tài nguyên khỏi URI',
      'Yêu cầu duy nhất định dạng XML chuẩn SOAP để trao đổi dữ liệu giữa ứng dụng di động và máy chủ',
      'Tuân theo kiến trúc Client-Server, giao tiếp phi trạng thái (Stateless) và phơi bày tài nguyên qua các định danh URI',
    ],
    correctIndex: 3,
    explanation:
      'Ba đặc trưng kiến trúc cốt lõi của dịch vụ RESTful là tách biệt Client-Server, tính phi trạng thái (Stateless — mỗi request tự mang đủ ngữ cảnh) và tài nguyên được định danh thống nhất qua URI (Endpoint). Mặc dù JSON rất phổ biến trong REST API hiện đại, định dạng JSON KHÔNG phải điều kiện bắt buộc duy nhất vì dịch vụ RESTful hoàn toàn có thể trả về XML, văn bản thuần hoặc dữ liệu nhị phân.',
    theory:
      'Kiến trúc REST dựa trên mô hình Client-Server, giao tiếp Stateless và giao diện thống nhất định danh tài nguyên bằng URI, độc lập với định dạng payload cụ thể (JSON hay XML).',
    examTip:
      'Bẫy kinh điển Google Quiz: JSON là định dạng PHỔ BIẾN, nhưng đặc trưng kiến trúc bắt buộc của REST là Client-Server, Stateless và Resources as URIs.',
    source: {
      name: 'Google Android Developers — Getting Data From the Internet Quiz',
      url: 'https://developer.android.com/courses/quizzes/android-basics-kotlin-unit-4-pathway-2/android-basics-kotlin-unit-4-pathway-2',
      license: 'CC BY 4.0',
      originalQuestion: 'Which of the following are characteristics of a RESTful service?',
    },
  },
  {
    id: 'SRC-API-09',
    topicId: 'MAD-API',
    difficulty: 'medium',
    keywords: ['JSON', 'Serialization', 'Deserialization'],
    question:
      'Khi sử dụng thư viện Retrofit trên Android, phát biểu nào sau đây là KHÔNG ĐÚNG về phạm vi trách nhiệm của bản thân thư viện Retrofit?',
    options: [
      'Retrofit là một thư viện phía client (client library) cho phép ứng dụng giao tiếp qua HTTP',
      'Bản thân Retrofit tự trực tiếp chuyển đổi (serialize/deserialize) đối tượng Kotlin sang JSON mà không cần thư viện converter nào khác',
      'Retrofit hỗ trợ ứng dụng tạo và gửi các HTTP Request đến những dịch vụ web chuẩn REST',
      'Retrofit là thư viện mã nguồn mở bên thứ ba được phát triển tách rời khỏi Android SDK lõi',
    ],
    correctIndex: 1,
    explanation:
      'Đây là điểm phân biệt kiến trúc quan trọng trong bài kiểm tra của Google Android Developers: Retrofit là thư viện client bên thứ ba giúp xây dựng và thực thi yêu cầu HTTP tới REST API, nhưng bản thân Retrofit KHÔNG tự xử lý Serialization/Deserialization JSON. Công việc chuyển đổi giữa đối tượng Kotlin và chuỗi JSON được ủy quyền cho một Converter Factory cắm thêm như `kotlinx.serialization`, Moshi hoặc Gson.',
    theory:
      'Retrofit theo thiết kế mô-đun: lõi Retrofit phụ trách điều phối HTTP Request/Response (trên nền OkHttp), còn việc parse/serialize JSON được tách riêng cho các Converter Factory.',
    examTip:
      'Nhớ câu hỏi bẫy chính chủ của Google: Retrofit KHÔNG tự convert Kotlin <-> JSON; việc đó do Converter (kotlinx.serialization / Moshi / Gson) làm!',
    source: {
      name: 'Google Android Developers — Load and Display Images Quiz',
      url: 'https://developer.android.com/courses/quizzes/android-basics-compose-unit-5-pathway-2/android-basics-compose-unit-5-pathway-2',
      license: 'CC BY 4.0',
      originalQuestion: 'Which of the following is not true for the Retrofit library:',
    },
  },
  {
    id: 'SRC-API-10',
    topicId: 'MAD-API',
    difficulty: 'medium',
    keywords: ['DTO', 'JSON', 'Deserialization'],
    question:
      'Khi tích hợp thư viện Moshi cùng Retrofit để giải mã (Deserialization) dữ liệu JSON sang đối tượng DTO trong Kotlin, phát biểu nào sau đây mô tả ĐÚNG yêu cầu cấu hình?',
    options: [
      'Cần một Kotlin `data class` (DTO) mô tả cấu trúc JSON, gắn `KotlinJsonAdapterFactory()` vào `Moshi.Builder` và `MoshiConverterFactory` vào `Retrofit.Builder`; chú thích `@Json` chỉ cần khi tên biến khác tên khóa JSON',
      'Bắt buộc phải gắn chú thích `@Json` lên tất cả mọi thuộc tính trong `data class`, kể cả khi tên biến trùng khớp hoàn toàn với khóa JSON',
      'Chỉ cần thêm duy nhất thư viện Moshi vào `build.gradle` mà không cần đăng ký Converter Factory với `Retrofit.Builder`',
      'Không được phép sử dụng Kotlin `data class` làm DTO mà phải tự viết vòng lặp tách từng ký tự từ chuỗi phản hồi JSON thô',
    ],
    correctIndex: 0,
    explanation:
      'Để Retrofit dùng Moshi parse JSON sang Kotlin DTO bằng reflection, lập trình viên cần 3 thành phần: `data class` định nghĩa lược đồ JSON, `KotlinJsonAdapterFactory()` gắn vào `Moshi.Builder` (để hiểu cú pháp Kotlin), và `MoshiConverterFactory` gắn vào `Retrofit.Builder`. Chú thích `@Json(name = ...)` hoàn toàn KHÔNG bắt buộc cho mọi thuộc tính — nó chỉ cần dùng khi tên thuộc tính Kotlin (camelCase) khác với tên khóa trong JSON (ví dụ snake_case).',
    theory:
      'Moshi kết hợp Retrofit yêu cầu DTO (`data class`), adapter hỗ trợ Kotlin (`KotlinJsonAdapterFactory` hoặc codegen) và `MoshiConverterFactory`; `@Json` chỉ dùng để ánh xạ khi tên trường khác khóa JSON.',
    examTip:
      'Gặp ý "tất cả thuộc tính đều phải gắn `@Json`" -> SAI ngay! Chỉ thuộc tính khác tên khóa JSON mới cần `@Json(name = ...)`.',
    source: {
      name: 'Google Android Developers — Getting Data From the Internet Quiz',
      url: 'https://developer.android.com/courses/quizzes/android-basics-kotlin-unit-4-pathway-2/android-basics-kotlin-unit-4-pathway-2',
      license: 'CC BY 4.0',
      originalQuestion:
        'The Moshi library requires the following to successfully process JSON in Kotlin.',
    },
  },
  {
    id: 'SRC-API-11',
    topicId: 'MAD-API',
    difficulty: 'medium',
    keywords: ['REST API', 'Endpoint', 'HTTP'],
    question:
      'Khi đánh giá các khái niệm nền tảng về Web Services, URI/URL và HTTP trong ứng dụng di động, khẳng định nào sau đây là CHÍNH XÁC?',
    options: [
      'Mọi URI đều là một URL, nhưng không phải URL nào cũng là một URI hợp lệ',
      'Các dịch vụ web RESTful luôn bắt buộc trả về phản hồi theo định dạng XML có lược đồ WSDL',
      'Mọi URL đều là một dạng URI (nhưng không phải mọi URI đều là URL), và GET, POST, DELETE đều là các thao tác chuẩn của giao thức HTTP',
      'Retrofit là thư viện chuyên biệt chỉ dùng để giải mã chuỗi JSON cục bộ mà không thực hiện gọi HTTP Request',
    ],
    correctIndex: 2,
    explanation:
      'URI (Uniform Resource Identifier) là khái niệm bao trùm dùng để định danh tài nguyên (bao gồm cả URL — chỉ rõ vị trí và cách truy cập, lẫn URN — chỉ nêu tên định danh như ISBN). Vì vậy mọi URL đều là URI, nhưng không phải mọi URI đều là URL. Đồng thời, `GET`, `POST`, `DELETE` là các thao tác HTTP chuẩn, còn dịch vụ RESTful có thể trả về JSON, XML hoặc định dạng khác thay vì luôn bắt buộc XML.',
    theory:
      'URL là tập con của URI (mọi URL đều là URI nhưng ngược lại chưa chắc đúng), và dịch vụ REST sử dụng các phương thức HTTP chuẩn trên các URI Endpoint với định dạng phản hồi linh hoạt.',
    examTip:
      'Nhớ quan hệ bao hàm chuẩn: URL ⊂ URI ("A URL is a type of URI, but not all URIs are URLs").',
    source: {
      name: 'Google Android Developers — Get Data From the Internet Quiz',
      url: 'https://developer.android.com/courses/quizzes/android-basics-compose-unit-5-pathway-1/android-basics-compose-unit-5-pathway-1',
      license: 'CC BY 4.0',
      originalQuestion: 'Which of the following statements are true about web services?',
    },
  },
  {
    id: 'SRC-API-12',
    topicId: 'MAD-API',
    difficulty: 'medium',
    keywords: ['Request', 'Endpoint', 'REST API'],
    question:
      'Để một ứng dụng Android có thể khởi tạo và thực thi thành công yêu cầu mạng đến một REST API bằng Retrofit, bộ điều kiện cấu hình bắt buộc nào sau đây là ĐẦY ĐỦ và CHÍNH XÁC?',
    options: [
      'Bắt buộc phải cài thư viện tải ảnh Coil làm dependency cốt lõi ngay cả khi API chỉ trả về dữ liệu văn bản thuần',
      'Chỉ cần khai báo `baseUrl` trong lớp `MainActivity` mà không cần xin quyền Internet hay khai báo dependency Gradle',
      'Phải đăng ký toàn bộ danh sách từng đường dẫn Endpoint đầy đủ vào tệp `AndroidManifest.xml` trước khi biên dịch',
      'Khai báo quyền `android.permission.INTERNET` trong Manifest, thêm dependency Retrofit vào Gradle và cung cấp Base URL cho `Retrofit.Builder`',
    ],
    correctIndex: 3,
    explanation:
      'Theo bài kiểm tra chính thức của Google Android Developers, để gọi mạng với Retrofit ứng dụng cần đúng 3 yếu tố nền tảng: quyền `android.permission.INTERNET` trong `AndroidManifest.xml`, khai báo thư viện Retrofit trong tệp Gradle và truyền `baseUrl(...)` vào `Retrofit.Builder`. Thư viện Coil chỉ phục vụ tải và hiển thị hình ảnh từ URL, hoàn toàn không phải điều kiện bắt buộc để Retrofit gọi API.',
    theory:
      'Cấu hình tối thiểu cho một Retrofit client gồm: quyền `INTERNET` ở Manifest, Gradle dependency của Retrofit (+ converter nếu cần) và `baseUrl` hợp lệ trên `Retrofit.Builder`.',
    examTip:
      'Đề hay trộn Coil/Glide vào danh sách yêu cầu bắt buộc của Retrofit — nhớ rằng Coil chỉ để tải ảnh, KHÔNG bắt buộc để Retrofit chạy!',
    source: {
      name: 'Google Android Developers — Getting Data From the Internet Quiz',
      url: 'https://developer.android.com/courses/quizzes/android-basics-kotlin-unit-4-pathway-2/android-basics-kotlin-unit-4-pathway-2',
      license: 'CC BY 4.0',
      originalQuestion: 'Which of the following are needed to make a network request with Retrofit?',
    },
  },
  {
    id: 'SRC-API-13',
    topicId: 'MAD-API',
    difficulty: 'medium',
    keywords: ['JSON', 'Serialization'],
    question:
      'Xét cấu trúc cú pháp của một đối tượng JSON (JSON object) đặt trong cặp dấu ngoặc nhọn `{ ... }`. Khẳng định nào mô tả chính xác quy tắc phân tách các phần tử bên trong nó?',
    options: [
      'Chứa một tập hợp các cặp khóa–giá trị (key–value pairs) được ngăn cách với nhau bằng dấu phẩy (`,`), trong đó mỗi khóa và giá trị ngăn cách bằng dấu hai chấm (`:`)',
      'Chứa một tập hợp các cặp khóa–giá trị được ngăn cách với nhau bằng dấu chấm phẩy (`;`) tương tự cú pháp lệnh CSS',
      'Chứa một danh sách các giá trị rời rạc không có tên khóa và được ngăn cách nhau bằng dấu gạch đứng (`|`)',
      'Chứa các cặp khóa–giá trị ngăn cách với nhau bằng dấu hai chấm (`:`) và ngăn cách khóa với giá trị bằng dấu bằng (`=`)',
    ],
    correctIndex: 0,
    explanation:
      'Một đối tượng JSON hợp lệ có dạng `{"id": 101, "title": "Android"}`: bên trong mỗi cặp, tên khóa và giá trị phân tách bằng dấu hai chấm (`:`), còn giữa các cặp khóa–giá trị liên tiếp nhau phải phân tách bằng dấu phẩy (`,`). Việc dùng dấu chấm phẩy (`;`) hay dấu bằng (`=`) giữa các phần tử đều vi phạm cú pháp JSON và gây lỗi khi Serialization/Deserialization.',
    theory:
      'Trong cú pháp JSON chuẩn, JSON object bọc trong `{}` gồm các cặp `"key": value` phân tách nhau bằng dấu phẩy `,` và không cho phép dấu phẩy thừa ở phần tử cuối.',
    examTip:
      'Phân biệt hai dấu trong JSON object: giữa key và value là dấu hai chấm (`:`); giữa các cặp key–value với nhau là dấu phẩy (`,`).',
    source: {
      name: 'Google Android Developers — Load and Display Images Quiz',
      url: 'https://developer.android.com/courses/quizzes/android-basics-compose-unit-5-pathway-2/android-basics-compose-unit-5-pathway-2',
      license: 'CC BY 4.0',
      originalQuestion: 'Each JSON object contains the following:',
    },
  },
  {
    id: 'SRC-API-14',
    topicId: 'MAD-API',
    difficulty: 'medium',
    keywords: ['HTTP', 'Request', 'Response'],
    question:
      'Theo tài liệu đặc tả HTTP Request Methods của MDN Web Docs, phương thức `HEAD` hoạt động khác với phương thức `GET` ở điểm nào và mang lại lợi ích gì cho ứng dụng di động?',
    options: [
      '`HEAD` dùng để ghi đè phần tiêu đề bảo mật của tài nguyên trên máy chủ và luôn mang theo Request Body dạng JSON',
      '`HEAD` buộc máy chủ nén toàn bộ Response Body thành tệp ZIP trước khi gửi xuống thiết bị di động',
      '`HEAD` yêu cầu máy chủ trả về dòng trạng thái và toàn bộ HTTP Headers giống hệt `GET` nhưng KHÔNG kèm Response Body, giúp kiểm tra kích thước tệp (`Content-Length`) hoặc `ETag` mà không tốn băng thông tải dữ liệu',
      '`HEAD` chỉ lấy về 100 byte đầu tiên của phần Response Body để ứng dụng hiển thị bản xem trước hình ảnh',
    ],
    correctIndex: 2,
    explanation:
      'Theo đặc tả HTTP trên MDN, `HEAD` là phương thức Safe và Idempotent yêu cầu phản hồi có Status Line và Headers y hệt như khi gọi `GET` nhưng phần Response Body hoàn toàn rỗng. Trên thiết bị di động, `HEAD` rất hữu ích để kiểm tra trước dung lượng tệp (`Content-Length`), loại nội dung (`Content-Type`) hay thời điểm sửa đổi (`Last-Modified`/`ETag`) trước khi quyết định tải xuống tệp lớn qua mạng 4G/5G.',
    theory:
      'Phương thức HTTP `HEAD` trả về siêu dữ liệu (Headers và Status Code) giống `GET` nhưng không truyền Response Body, giúp tiết kiệm băng thông khi kiểm tra tài nguyên từ xa.',
    examTip:
      'Nhớ đúng nghĩa tên gọi: `HEAD` chỉ lấy phần "đầu" (Status + Headers), KHÔNG lấy phần "thân" (Response Body).',
    source: {
      name: 'MDN Web Docs — HTTP Request Methods',
      url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Methods',
      license: 'CC BY-SA 2.5+',
    },
  },
  {
    id: 'SRC-API-15',
    topicId: 'MAD-API',
    difficulty: 'medium',
    keywords: ['Status Code', 'Timeout', 'Network Error', 'Response'],
    question:
      'Theo tài liệu MDN Web Docs về HTTP Response Status Codes, sự khác biệt chính xác về nguyên nhân giữa hai mã lỗi quá thời gian chờ `408 Request Timeout` và `504 Gateway Timeout` là gì?',
    options: [
      '`408` là lỗi máy chủ không kết nối được cơ sở dữ liệu phía sau, còn `504` là lỗi ứng dụng di động gửi thiếu Header `Authorization`',
      '`408 Request Timeout` cho biết máy chủ chủ động ngắt một kết nối nhàn rỗi hoặc quá hạn chờ client gửi đủ yêu cầu, còn `504 Gateway Timeout` cho biết máy chủ đóng vai trò cổng trung gian/proxy không nhận được phản hồi kịp thời từ máy chủ upstream phía sau',
      'Cả `408` và `504` đều chỉ do thiết bị di động bị mất sóng Wi-Fi và hoàn toàn không bao giờ được sinh ra bởi máy chủ từ xa',
      '`408` chỉ xảy ra với phương thức `GET`, còn `504` chỉ xảy ra khi ứng dụng tải tệp ảnh bằng phương thức `POST`',
    ],
    correctIndex: 1,
    explanation:
      'Trong hệ thống mã trạng thái HTTP: `408` thuộc nhóm 4xx (phía kết nối client — máy chủ đóng kết nối không dùng hoặc hết hạn chờ client hoàn tất gửi Request), trong khi `504` thuộc nhóm 5xx (phía hạ tầng server — API Gateway, Reverse Proxy hoặc Load Balancer đã chờ quá hạn nhưng không nhận được phản hồi kịp thời từ microservice/upstream phía sau).',
    theory:
      'Phân biệt hai mã Timeout ở tầng HTTP: `408 Request Timeout` phát sinh ở chặng client–server, còn `504 Gateway Timeout` phát sinh ở chặng gateway/proxy–upstream server.',
    examTip:
      'Nhìn đầu mã số để suy luận ngay: 4xx (`408`) = quá hạn phía yêu cầu từ Client; 5xx (`504`) = Gateway chờ Server phía sau quá hạn.',
    source: {
      name: 'MDN Web Docs — HTTP Response Status Codes',
      url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Status',
      license: 'CC BY-SA 2.5+',
    },
  },
  {
    id: 'SRC-API-16',
    topicId: 'MAD-API',
    difficulty: 'hard',
    keywords: ['Request', 'Network Error'],
    question:
      'Theo khuyến nghị chính thức của khóa học Android Basics with Compose, vì sao cách làm chuẩn để thực hiện một yêu cầu mạng Retrofit là gọi hàm `suspend` trong coroutine khởi chạy từ `viewModelScope` kết hợp khối `try-catch`?',
    options: [
      'Để giữ tác vụ I/O mạng tách khỏi Main Thread (tránh chặn UI/ANR), tự động hủy request đang chạy khi `ViewModel` bị dọn dẹp và bắt gọn lỗi mạng (`IOException`/`HttpException`) để chuyển thành trạng thái UI an toàn',
      'Vì `viewModelScope` tự động nâng cấp băng thông 4G của thiết bị và ngăn tuyệt đối mọi ngoại lệ `IOException` xảy ra khi mất mạng',
      'Vì Retrofit không thể hoạt động với `suspend` function nếu không đặt trực tiếp bên trong phương thức `onDraw()` của giao diện',
      'Vì mọi coroutine chạy trong `viewModelScope` sẽ tiếp tục chạy vĩnh viễn ngay cả sau khi người dùng gỡ cài đặt ứng dụng',
    ],
    correctIndex: 0,
    explanation:
      'Khởi chạy yêu cầu Retrofit trong `viewModelScope.launch` mang lại ba lợi ích kiến trúc then chốt theo Structured Concurrency: không chặn luồng chính (Retrofit tự điều phối I/O nền cho `suspend` function), tự động hủy toàn bộ coroutine con khi `ViewModel.onCleared()` chạy (tránh rò rỉ tài nguyên mạng và cập nhật UI đã hủy), và cho phép bọc `try-catch` bắt `IOException`/`HttpException` để cập nhật `UiState` sang trạng thái `Error` thay vì làm crash ứng dụng.',
    theory:
      'Kết hợp Retrofit `suspend` + `viewModelScope` + `try-catch` đảm bảo gọi mạng bất đồng bộ không chặn Main Thread, tự động hủy theo vòng đời ViewModel và xử lý Network Error có kiểm soát.',
    examTip:
      'Ba điểm cộng của `viewModelScope` khi gọi Retrofit: không chặn Main Thread + tự động cancel khi `onCleared()` + dễ bắt lỗi vào `UiState`.',
    source: {
      name: 'Google Android Developers — Get Data From the Internet Quiz',
      url: 'https://developer.android.com/courses/quizzes/android-basics-compose-unit-5-pathway-1/android-basics-compose-unit-5-pathway-1',
      license: 'CC BY 4.0',
      originalQuestion:
        'One recommended way to perform a Retrofit network request is with a coroutine launched in the viewModelScope.',
    },
  },
  {
    id: 'SRC-API-17',
    topicId: 'MAD-API',
    difficulty: 'hard',
    keywords: ['HTTP', 'Retry', 'Request'],
    question:
      'Theo đặc tả thuộc tính các phương thức HTTP (`Safe`, `Idempotent`) trên MDN Web Docs, vì sao bộ tự động Retry ở tầng HTTP Client của ứng dụng di động phải đối xử thận trọng với `PATCH` khác với `PUT` sau một sự cố rớt mạng?',
    options: [
      'Vì theo đặc tả HTTP, `PATCH` là phương thức Safe nên mọi lần gửi lại đều bị trình duyệt và proxy tự động chặn lại',
      'Vì `PUT` không bao giờ mang Request Body, còn `PATCH` luôn yêu cầu mở một kết nối WebSocket riêng biệt',
      'Vì `PATCH` luôn trả về mã `500 Internal Server Error` nếu được gọi quá một lần trên cùng một thiết bị di động',
      'Vì `PUT` có tính lũy đẳng (Idempotent) theo đặc tả nên lặp lại cùng yêu cầu giữ nguyên trạng thái đích, còn `PATCH` KHÔNG đảm bảo tính lũy đẳng (ví dụ lệnh cộng dồn điểm hoặc thêm phần tử vào mảng sẽ bị lặp hiệu ứng nếu tự động Retry)',
    ],
    correctIndex: 3,
    explanation:
      'Theo tài liệu MDN HTTP Request Methods, `PUT` được định nghĩa là Idempotent (thay thế trọn vẹn tài nguyên bằng cùng giá trị nhiều lần vẫn cho một trạng thái cuối duy nhất), nhưng `PATCH` KHÔNG mặc định có tính Idempotent. Ví dụ một yêu cầu `PATCH` chứa thao tác tương đối như tăng số dư hoặc thêm một mục vào danh sách sẽ tạo ra hiệu ứng nhân đôi nếu client tự động Retry sau khi mất gói phản hồi, trừ khi API được thiết kế đặc biệt với điều kiện kiểm soát (như `If-Match` / `Idempotency-Key`).',
    theory:
      'Theo đặc tả HTTP (MDN): `GET`/`HEAD`/`OPTIONS` là Safe và Idempotent; `PUT`/`DELETE` là Idempotent; `POST` và `PATCH` không đảm bảo Idempotent nên không được tự động Retry mù quáng.',
    examTip:
      'Bẫy nâng cao về HTTP Methods: `PUT` là Idempotent, còn `PATCH` (giống `POST`) KHÔNG mặc định Idempotent — không auto-retry nếu thiếu cơ chế bảo vệ!',
    source: {
      name: 'MDN Web Docs — HTTP Request Methods',
      url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Methods',
      license: 'CC BY-SA 2.5+',
    },
  },
  {
    id: 'SRC-API-18',
    topicId: 'MAD-API',
    difficulty: 'hard',
    keywords: ['Status Code', 'Retry', 'Response', 'Network Error'],
    question:
      'Khi ứng dụng di động nhận phản hồi `503 Service Unavailable` hoặc `429 Too Many Requests` kèm tiêu đề HTTP `Retry-After`, theo đặc tả trên MDN Web Docs, bộ phân tích (parser) của ứng dụng cần hỗ trợ hai định dạng giá trị hợp lệ nào của `Retry-After`?',
    options: [
      'Một giá trị boolean (`true`/`false`) hoặc một danh sách tên miền dự phòng phân cách bằng dấu phẩy',
      'Một số nguyên không âm biểu thị số giây cần chờ (ví dụ `120`) hoặc một mốc thời gian định dạng HTTP-date (ví dụ `Wed, 21 Oct 2026 07:28:00 GMT`)',
      'Một chuỗi mã hóa Base64 chứa Access Token mới hoặc một số thực âm biểu thị độ ưu tiên hàng đợi',
      'Một mã trạng thái HTTP thay thế (như `200`) hoặc một địa chỉ IPv4 của máy chủ cơ sở dữ liệu',
    ],
    correctIndex: 1,
    explanation:
      'Theo đặc tả HTTP và MDN Web Docs, header `Retry-After` đi kèm các phản hồi `503`, `429` (hoặc `301`/`302`) có đúng hai dạng cú pháp chuẩn: `delay-seconds` (số nguyên không âm chỉ số giây client nên đợi trước khi gửi lại) hoặc `http-date` (thời điểm cụ thể theo múi giờ GMT để thử lại). Một HTTP client di động bền vững nên parse được cả hai định dạng và giới hạn trần thời gian chờ hợp lý để tránh treo phiên người dùng quá lâu.',
    theory:
      'Header `Retry-After` chấp nhận hai định dạng hợp lệ theo chuẩn HTTP: số giây trì hoãn (`delay-seconds`) hoặc mốc thời gian tuyệt đối (`HTTP-date`), hướng dẫn client giãn thời điểm Retry đúng mực.',
    examTip:
      'Nhớ hai dạng của `Retry-After`: số nguyên không âm biểu thị số giây (vd `60`) HOẶC chuỗi ngày giờ chuẩn `HTTP-date` (GMT).',
    source: {
      name: 'MDN Web Docs — HTTP Response Status Codes',
      url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Status',
      license: 'CC BY-SA 2.5+',
    },
  },
  {
    id: 'SRC-API-19',
    topicId: 'MAD-API',
    difficulty: 'hard',
    keywords: ['DTO', 'Serialization', 'Deserialization', 'JSON'],
    question:
      'Quan sát lớp Kotlin DTO dùng với Retrofit và Moshi dưới đây. Nếu máy chủ sử dụng khóa JSON `"img_src"`, điều gì sẽ xảy ra ở cả hai chiều Deserialization (đọc Response) và Serialization (gửi Request) nếu lập trình viên quên khai báo chú thích `@Json(name = "img_src")`?',
    codeSnippet: `data class MarsPhotoDto(
    val id: String,
    @Json(name = "img_src")
    val imgSrcUrl: String
)`,
    options: [
      'Moshi tự động suy đoán chuyển đổi mọi tên biến `camelCase` sang `snake_case` mà không cần bất kỳ cấu hình hay chú thích nào',
      'Ứng dụng không thể biên dịch tệp Kotlin vì trình biên dịch bắt buộc tên biến phải chứa ký tự gạch dưới giống JSON',
      'Chiều Deserialization không tìm thấy khóa `"imgSrcUrl"` nên ném `JsonDataException` cho thuộc tính non-null, còn chiều Serialization sẽ xuất ra khóa `"imgSrcUrl"` sai lệch với hợp đồng `"img_src"` của máy chủ',
      'Chỉ chiều Deserialization bị ảnh hưởng, còn chiều Serialization vẫn tự động xuất đúng khóa `"img_src"` nhờ Retrofit',
    ],
    correctIndex: 2,
    explanation:
      'Moshi mặc định đối chiếu chính xác tên thuộc tính Kotlin với tên khóa JSON theo từng ký tự. Nếu bỏ `@Json(name = "img_src")`: khi giải mã (Deserialization) JSON `{"id": "1", "img_src": "https://..."}`, Moshi tìm khóa `"imgSrcUrl"` nhưng không thấy nên ném `JsonDataException` vì `imgSrcUrl` là non-null không có giá trị mặc định; còn khi mã hóa (Serialization) gửi đi, Moshi phát ra `"imgSrcUrl"` thay vì `"img_src"` khiến máy chủ từ chối hoặc bỏ sót trường.',
    theory:
      'Chú thích ánh xạ tên trường trên DTO (`@Json` của Moshi, `@SerialName` của kotlinx.serialization) tác động đối xứng lên cả hai chiều Serialization và Deserialization để khớp chính xác hợp đồng JSON.',
    examTip:
      'Annotation đổi tên khóa JSON luôn ảnh hưởng HAI CHIỀU: đọc vào (Deserialize) thiếu trường sẽ lỗi, gửi ra (Serialize) sẽ sai tên key của API.',
    source: {
      name: 'Google Android Developers — Getting Data From the Internet Quiz',
      url: 'https://developer.android.com/courses/quizzes/android-basics-kotlin-unit-4-pathway-2/android-basics-kotlin-unit-4-pathway-2',
      license: 'CC BY 4.0',
      originalQuestion:
        'The Moshi library requires the following to successfully process JSON in Kotlin.',
    },
  },
  {
    id: 'SRC-API-20',
    topicId: 'MAD-API',
    difficulty: 'hard',
    keywords: ['Timeout', 'Retry', 'Network Error', 'Status Code'],
    question:
      'Khi thiết kế chính sách tự động Retry cho một yêu cầu đọc dữ liệu `GET /api/v1/feed` trên ứng dụng di động, cách phân loại xử lý nào sau đây là ĐÚNG giữa lỗi `SocketTimeoutException` ở client, mã `504 Gateway Timeout` và mã `400 Bad Request` từ máy chủ?',
    options: [
      'Tự động Retry cả ba trường hợp với số lần không giới hạn cho tới khi nhận được mã `200 OK`',
      'Chỉ Retry khi gặp `400 Bad Request` vì đây là lỗi nhỏ ở phía client, còn `504` và `SocketTimeoutException` phải đăng xuất người dùng ngay',
      'Không bao giờ được Retry `GET` khi gặp bất kỳ loại Timeout nào vì phương thức `GET` không có tính lũy đẳng',
      'Có thể áp dụng Retry có giới hạn kèm backoff cho cả `SocketTimeoutException` và `504 Gateway Timeout` (lỗi quá hạn tạm thời trên yêu cầu `GET` lũy đẳng), nhưng TUYỆT ĐỐI KHÔNG tự động Retry nguyên trạng mã `400 Bad Request` vì yêu cầu bị sai cấu trúc cố định',
    ],
    correctIndex: 3,
    explanation:
      'Với yêu cầu `GET` có tính Safe và Idempotent, cả `SocketTimeoutException` (hết thời gian chờ ở tầng socket client) và `504 Gateway Timeout` (gateway chờ upstream quá hạn) đều là lỗi mang tính tạm thời (transient failures) nên phù hợp để tự động thử lại có giới hạn (kèm Exponential Backoff + Jitter). Ngược lại, `400 Bad Request` theo MDN cho biết máy chủ không thể xử lý do cú pháp hoặc tham số yêu cầu bị sai từ phía client — gửi lại nguyên trạng bao nhiêu lần vẫn thất bại và chỉ tốn pin cùng băng thông.',
    theory:
      'Chính sách Retry trên di động phải kết hợp hai tiêu chí: bản chất yêu cầu có an toàn để lặp lại (idempotent như `GET`) và bản chất lỗi là tạm thời (Timeout/503/504) thay vì lỗi cấu trúc cố định (400/404/422).',
    examTip:
      'Nhớ công thức quyết định Retry: Yêu cầu Idempotent (`GET`) + Lỗi tạm thời (`SocketTimeout`, `503`, `504`) = Có thể Retry có giới hạn; Lỗi `400` = KHÔNG Retry!',
    source: {
      name: 'MDN Web Docs — HTTP Response Status Codes',
      url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Status',
      license: 'CC BY-SA 2.5+',
    },
  },
];
