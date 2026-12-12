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
      'HyperText Transport Protocol',
      'HyperText Transfer Protocol',
      'HyperText Terminal Protocol',
    ],
    correctIndex: 2,
    hint:
      'Hãy kiểm tra kỹ chữ cái T thứ hai và chữ P cuối cùng: giao thức dùng để truyền chuyển siêu văn bản trên World Wide Web.',
    explanation:
      'HTTP là viết tắt của HyperText Transfer Protocol, giao thức tầng ứng dụng nền tảng của World Wide Web và các dịch vụ REST API cho phép client gửi yêu cầu (Request) và máy chủ trả về phản hồi (Response). Các cụm từ "Transmission Protocol", "Transport Protocol" hay "Terminal Protocol" đều là biến thể gây nhiễu không đúng tên chuẩn của đặc tả RFC.',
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
      'WebSocket',
      'SOAP/XML',
      'Raw TCP',
    ],
    correctIndex: 0,
    hint:
      'Retrofit ánh xạ các phương thức HTTP (GET, POST, PUT, DELETE) thành interface Kotlin để gọi kiểu dịch vụ web phổ biến nhất hiện nay.',
    explanation:
      'Theo khóa học Android Basics with Compose của Google Android Developers, Retrofit là một HTTP client library giúp ứng dụng Android khai báo interface và gửi yêu cầu tới các dịch vụ web chuẩn RESTful. Ngược lại, WebSocket là giao thức kết nối song công liên tục, SOAP/XML dùng phong bì chuẩn RPC kiểu cũ, còn Raw TCP là tầng giao vận thấp hơn chứ không phải dịch vụ web HTTP.',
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
    hint:
      'Hãy đối chiếu danh sách với bộ phương thức CRUD chuẩn của giao thức HTTP: đọc, tạo mới, thay thế/cập nhật và xóa tài nguyên.',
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
      'Scheme',
    ],
    correctIndex: 1,
    hint:
      'Hãy tách các phân đoạn chuẩn của URL từ trái sang phải: giao thức, tên miền máy chủ, đường dẫn định vị tài nguyên và chuỗi tham số sau dấu ?.',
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
    hint:
      'Các mã trạng thái phản hồi HTTP chuẩn được chia thành đúng 5 nhóm ngữ nghĩa từ đầu số 1xx đến đầu số nào?',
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
      'JSON Validation (Kiểm tra lược đồ)',
      'JSON Serialization (Tuần tự hóa)',
      'JSON Parsing (Deserialization)',
      'JSON Compression (Nén dữ liệu)',
    ],
    correctIndex: 2,
    hint:
      'Hãy phân biệt chiều chuyển từ đối tượng bộ nhớ thành chuỗi văn bản với chiều phân tích chuỗi nhận về từ máy chủ thành đối tượng trong code.',
    explanation:
      'Quá trình phân tích chuỗi văn bản JSON nhận về từ web service và chuyển thành các đối tượng cấu trúc (DTO/data class) trong bộ nhớ gọi là JSON Parsing hay Deserialization. Ngược lại, Serialization đi theo chiều từ đối tượng trong bộ nhớ sang chuỗi JSON, Validation chỉ kiểm tra tính hợp lệ theo lược đồ, còn Compression chỉ giảm dung lượng truyền tải.',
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
    hint:
      'Quyền mức ứng dụng trên Android không khai báo trong mã nguồn Kotlin hay dependency Gradle mà nằm ở tệp cấu hình kê khai của gói ứng dụng.',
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
    hint:
      'Hãy nhớ các ràng buộc kiến trúc cốt lõi của REST (Roy Fielding) và tránh nhầm giữa định dạng payload phổ biến với yêu cầu kiến trúc bắt buộc.',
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
      'Retrofit là một thư viện phía client giúp ứng dụng Android xây dựng và thực thi yêu cầu HTTP theo mô hình interface',
      'Bản thân lõi Retrofit tự chuyển đổi đối tượng Kotlin sang JSON và ngược lại mà không cần gắn thêm Converter nào',
      'Retrofit hỗ trợ ứng dụng định nghĩa các endpoint RESTful kèm tham số đường dẫn, truy vấn và tiêu đề HTTP chuẩn',
      'Retrofit là thư viện mã nguồn mở bên thứ ba hoạt động trên nền OkHttp và tách biệt khỏi Android SDK tiêu chuẩn',
    ],
    correctIndex: 1,
    hint:
      'Retrofit theo thiết kế mô-đun: hãy nhớ xem lõi thư viện này phụ trách điều phối HTTP hay trực tiếp phân tích cú pháp JSON.',
    explanation:
      'Đây là điểm phân biệt kiến trúc quan trọng trong bài kiểm tra của Google Android Developers: Retrofit là thư viện client bên thứ ba (chạy trên nền OkHttp) giúp khai báo endpoint và thực thi yêu cầu HTTP tới REST API, nhưng bản thân lõi Retrofit KHÔNG tự xử lý Serialization/Deserialization JSON. Công việc chuyển đổi giữa đối tượng Kotlin và chuỗi JSON được ủy quyền cho một Converter Factory cắm thêm như `kotlinx.serialization`, Moshi hoặc Gson.',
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
      'Cần `data class` DTO, `KotlinJsonAdapterFactory()` trên `Moshi.Builder` và `MoshiConverterFactory` trên Retrofit; `@Json` chỉ cần khi lệch tên khóa',
      'Bắt buộc phải gắn chú thích `@Json` lên toàn bộ thuộc tính của `data class`, kể cả khi tên biến Kotlin trùng khớp hoàn toàn với tên khóa JSON trả về',
      'Chỉ cần thêm dependency Moshi trong `build.gradle` vì `Retrofit.Builder` sẽ tự động phát hiện và đăng ký Converter tương ứng lúc chạy',
      'Không thể dùng Kotlin `data class` bất biến làm DTO với Moshi mà phải chuyển sang lớp Java thông thường có đầy đủ getter, setter và constructor rỗng',
    ],
    correctIndex: 0,
    hint:
      'Hãy kiểm tra đủ 3 mảnh ghép giữa Kotlin, Moshi và Retrofit, đồng thời xét xem chú thích đổi tên khóa JSON có bắt buộc cho mọi trường hay không.',
    explanation:
      'Để Retrofit dùng Moshi parse JSON sang Kotlin `data class` DTO bằng reflection, lập trình viên cần 3 thành phần: `data class` định nghĩa lược đồ JSON, `KotlinJsonAdapterFactory()` gắn vào `Moshi.Builder` (để hiểu cú pháp Kotlin mà không cần viết lớp Java), và `MoshiConverterFactory` đăng ký tường minh vào `Retrofit.Builder`. Chú thích `@Json(name = ...)` hoàn toàn KHÔNG bắt buộc cho mọi thuộc tính — nó chỉ cần dùng khi tên thuộc tính Kotlin (camelCase) khác với tên khóa trong JSON (ví dụ snake_case).',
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
      'Mọi URI đều là một dạng URL chỉ rõ địa chỉ mạng, nhưng không phải URL nào cũng được xem là một URI hợp lệ theo chuẩn',
      'Các dịch vụ web tuân theo kiến trúc RESTful đều bắt buộc trả về phản hồi định dạng XML có lược đồ WSDL đi kèm',
      'Mọi URL đều là một dạng URI (nhưng không phải mọi URI đều là URL), và GET, POST, DELETE đều là thao tác HTTP chuẩn',
      'Retrofit là thư viện chuyên dùng để phân tích chuỗi JSON ngoại tuyến cục bộ mà không thực hiện gọi HTTP Request từ xa',
    ],
    correctIndex: 2,
    hint:
      'Hãy nhớ mối quan hệ bao hàm giữa định danh tài nguyên (URI) và định vị tài nguyên (URL), cùng tập phương thức tiêu chuẩn của HTTP.',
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
    hint:
      'Hãy tách biệt ba thành phần nền tảng bắt buộc để Retrofit gọi mạng với các thư viện hỗ trợ tải và hiển thị hình ảnh tùy chọn như Coil.',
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
      'Gồm các cặp khóa–giá trị ngăn cách nhau bằng dấu phẩy (`,`), trong đó mỗi khóa và giá trị phân tách bằng dấu hai chấm (`:`)',
      'Gồm các cặp khóa–giá trị ngăn cách nhau bằng dấu chấm phẩy (`;`), trong đó mỗi khóa và giá trị phân tách bằng dấu hai chấm (`:`)',
      'Gồm danh sách các giá trị rời rạc không cần tên khóa, được ngăn cách nhau bằng dấu phẩy (`,`) giống một mảng tuần tự chuẩn',
      'Gồm các cặp khóa–giá trị ngăn cách nhau bằng dấu hai chấm (`:`), trong đó mỗi khóa và giá trị phân tách bằng dấu bằng (`=`)',
    ],
    correctIndex: 0,
    hint:
      'Hãy hình dung một JSON object đơn giản như {"id": 1, "name": "App"} rồi quan sát hai dấu câu nằm bên trong và giữa các cặp phần tử.',
    explanation:
      'Một đối tượng JSON hợp lệ có dạng `{"id": 101, "title": "Android"}`: bên trong mỗi cặp, tên khóa và giá trị phân tách bằng dấu hai chấm (`:`), còn giữa các cặp khóa–giá trị liên tiếp nhau phải phân tách bằng dấu phẩy (`,`). Danh sách không có khóa thuộc về JSON array `[...]`, còn việc dùng dấu chấm phẩy (`;`) hay dấu bằng (`=`) đều vi phạm cú pháp JSON và gây lỗi khi Serialization/Deserialization.',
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
      '`HEAD` dùng để cập nhật một phần HTTP Headers bảo mật của tài nguyên trên máy chủ và luôn bắt buộc kèm Request Body dạng JSON',
      '`HEAD` yêu cầu máy chủ nén toàn bộ Response Body thành định dạng GZIP trước khi truyền về để giảm dung lượng mạng di động',
      '`HEAD` trả về Status Line và HTTP Headers giống `GET` nhưng không kèm Response Body, giúp kiểm tra `Content-Length` hoặc `ETag` ít tốn băng thông',
      '`HEAD` chỉ tải về một đoạn byte đầu tiên của Response Body theo ngưỡng cố định để ứng dụng hiển thị nhanh bản xem trước dữ liệu',
    ],
    correctIndex: 2,
    hint:
      'Hãy liên tưởng ngay đến tên gọi của phương thức này: nó chỉ lấy phần "đầu" chứa siêu dữ liệu của phản hồi HTTP thay vì tải cả phần thân.',
    explanation:
      'Theo đặc tả HTTP trên MDN, `HEAD` là phương thức Safe và Idempotent yêu cầu phản hồi có Status Line và Headers y hệt như khi gọi `GET` nhưng phần Response Body hoàn toàn rỗng. Trên thiết bị di động, `HEAD` rất hữu ích để kiểm tra trước dung lượng tệp (`Content-Length`), loại nội dung (`Content-Type`) hay thời điểm sửa đổi (`Last-Modified`/`ETag`) trước khi quyết định tải xuống tệp lớn qua mạng 4G/5G; nó không sửa đổi header trên server, không nén GZIP (đó là `Accept-Encoding`) và không tải một phần thân (đó là `Range`).',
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
      '`408` là lỗi máy chủ không kết nối được cơ sở dữ liệu nội bộ phía sau, còn `504` là lỗi ứng dụng di động gửi thiếu hoặc hết hạn Header `Authorization`',
      '`408` xảy ra khi máy chủ đóng kết nối nhàn rỗi hoặc quá hạn chờ client gửi yêu cầu; `504` khi gateway/proxy không nhận kịp phản hồi từ upstream phía sau',
      'Cả `408` và `504` đều là mã ngoại lệ cục bộ do OkHttp tự sinh khi thiết bị mất sóng Wi-Fi chứ không bao giờ được máy chủ từ xa trả về trong Response',
      '`408` chỉ áp dụng cho các yêu cầu đọc `GET` vượt quá ngưỡng đọc socket ở client, còn `504` chỉ áp dụng khi tải tệp kích thước lớn bằng phương thức `POST`',
    ],
    correctIndex: 1,
    hint:
      'Hãy nhìn đầu số lớp mã HTTP: nhóm 4xx chỉ sự cố phát sinh từ phía yêu cầu của Client, còn nhóm 5xx chỉ sự cố ở tầng máy chủ hoặc cổng trung gian.',
    explanation:
      'Trong hệ thống mã trạng thái HTTP: `408` thuộc nhóm 4xx (phía kết nối client — máy chủ đóng kết nối không dùng hoặc hết hạn chờ client hoàn tất gửi Request), trong khi `504` thuộc nhóm 5xx (phía hạ tầng server — API Gateway, Reverse Proxy hoặc Load Balancer đã chờ quá hạn nhưng không nhận được phản hồi kịp thời từ microservice/upstream phía sau). Cả hai đều là HTTP Status Code chuẩn do máy chủ trả về và không giới hạn riêng cho `GET` hay `POST`.',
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
      'Giữ tác vụ mạng tách khỏi Main Thread, tự động hủy khi `ViewModel` bị dọn dẹp và bắt gọn lỗi (`IOException`/`HttpException`) thành trạng thái UI',
      'Vì `viewModelScope` chạy mặc định trên `Dispatchers.IO` và tự động thử lại toàn bộ các yêu cầu thất bại mà lập trình viên không cần xử lý ngoại lệ',
      'Vì hàm `suspend` của Retrofit chỉ có thể được gọi từ `viewModelScope` và sẽ ném lỗi biên dịch nếu khởi chạy trong bất kỳ `CoroutineScope` nào khác',
      'Vì coroutine trong `viewModelScope` được hệ điều hành giữ sống ngay cả khi ứng dụng bị thu hồi ở Background để đảm bảo mọi request đều hoàn tất',
    ],
    correctIndex: 0,
    hint:
      'Hãy nhớ ba trụ cột của Structured Concurrency với Retrofit: tránh chặn Main Thread, vòng đời tự động hủy theo ViewModel và kiểm soát ngoại lệ mạng.',
    explanation:
      'Khởi chạy yêu cầu Retrofit trong `viewModelScope.launch` mang lại ba lợi ích kiến trúc then chốt theo Structured Concurrency: không chặn luồng chính (Retrofit tự điều phối I/O nền cho `suspend` function dù `viewModelScope` mặc định chạy trên `Dispatchers.Main.immediate`), tự động hủy toàn bộ coroutine con khi `ViewModel.onCleared()` chạy (tránh rò rỉ tài nguyên mạng), và cho phép bọc `try-catch` bắt `IOException`/`HttpException` để cập nhật `UiState` sang trạng thái `Error` thay vì làm crash ứng dụng.',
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
      'Vì theo đặc tả HTTP, `PATCH` được xếp vào nhóm phương thức Safe nên các proxy trung gian thường lưu đệm và chặn mọi lần gửi lặp lại',
      'Vì `PUT` chỉ cập nhật siêu dữ liệu trong HTTP Headers, còn `PATCH` luôn buộc máy chủ tạo mới một bản ghi khác sau mỗi lần gọi thành công',
      'Vì giao thức HTTP cấm máy chủ hỗ trợ header `Idempotency-Key` hay `If-Match` cho các yêu cầu cập nhật một phần bằng phương thức `PATCH`',
      'Vì `PUT` có tính lũy đẳng (Idempotent) nên lặp lại giữ nguyên trạng thái đích, còn `PATCH` không đảm bảo lũy đẳng (như cộng dồn giá trị sẽ bị lặp hiệu ứng)',
    ],
    correctIndex: 3,
    hint:
      'Hãy so sánh hậu quả khi gửi lặp một thao tác thay thế toàn bộ tài nguyên với một thao tác cập nhật tương đối như cộng thêm điểm hoặc nối mảng.',
    explanation:
      'Theo tài liệu MDN HTTP Request Methods, `PUT` được định nghĩa là Idempotent (thay thế trọn vẹn tài nguyên bằng cùng giá trị nhiều lần vẫn cho một trạng thái cuối duy nhất), nhưng `PATCH` KHÔNG mặc định có tính Idempotent (và cũng không phải phương thức Safe). Ví dụ một yêu cầu `PATCH` chứa thao tác tương đối như tăng số dư hoặc thêm một mục vào danh sách sẽ tạo ra hiệu ứng nhân đôi nếu client tự động Retry sau khi mất gói phản hồi, trừ khi API được thiết kế bổ sung cơ chế bảo vệ như `If-Match` hoặc `Idempotency-Key`.',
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
      'Một cờ boolean (`true`/`false`) báo có nên thử lại hay không, hoặc danh sách các tên miền dự phòng phân tách bằng dấu phẩy',
      'Một số nguyên không âm biểu thị số giây cần chờ (ví dụ `120`) hoặc một mốc thời gian định dạng HTTP-date theo chuẩn GMT',
      'Một chuỗi mã hóa Base64 chứa Access Token cấp mới, hoặc một giá trị mili-giây âm biểu thị mức ưu tiên trong hàng đợi mạng',
      'Một mã trạng thái HTTP dự phòng (như `200`), hoặc chuỗi thời gian ISO-8601 kèm độ lệch múi giờ cục bộ của thiết bị di động',
    ],
    correctIndex: 1,
    hint:
      'Máy chủ có thể chỉ định thời điểm thử lại theo hai cách quen thuộc: khoảng thời gian trì hoãn tính bằng giây hoặc một mốc ngày giờ cụ thể.',
    explanation:
      'Theo đặc tả HTTP và MDN Web Docs, header `Retry-After` đi kèm các phản hồi `503`, `429` (hoặc `301`/`302`) có đúng hai dạng cú pháp chuẩn: `delay-seconds` (số nguyên không âm chỉ số giây client nên đợi trước khi gửi lại) hoặc `http-date` (mốc thời gian cụ thể theo múi giờ GMT, không phải ISO-8601 cục bộ). Một HTTP client di động bền vững nên parse được cả hai định dạng và giới hạn trần thời gian chờ hợp lý để tránh treo phiên người dùng quá lâu.',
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
      'Moshi tự động suy đoán và ánh xạ mọi thuộc tính `camelCase` trong Kotlin sang khóa `snake_case` của JSON mà không cần cấu hình hay chú thích nào',
      'Trình biên dịch Kotlin sẽ báo lỗi cú pháp ngay lúc build vì quy tắc đặt tên biến trong `data class` bắt buộc phải khớp từng ký tự với lược đồ JSON',
      'Deserialization ném `JsonDataException` vì thiếu khóa `"imgSrcUrl"` trên trường non-null, còn Serialization xuất `"imgSrcUrl"` lệch với `"img_src"`',
      'Chỉ chiều Deserialization bị lỗi khi đọc Response, còn chiều Serialization vẫn tự động chuyển sang khóa `"img_src"` nhờ bộ lọc mặc định của Retrofit',
    ],
    correctIndex: 2,
    hint:
      'Moshi đối chiếu tên biến Kotlin với khóa JSON theo đúng từng ký tự — hãy xét đồng thời cả lúc đọc JSON vào lẫn lúc xuất JSON gửi đi.',
    explanation:
      'Moshi mặc định đối chiếu chính xác tên thuộc tính Kotlin với tên khóa JSON theo từng ký tự (không tự chuyển `camelCase` sang `snake_case` và trình biên dịch Kotlin cũng không biết lược đồ JSON để báo lỗi lúc build). Nếu bỏ `@Json(name = "img_src")`: khi giải mã (Deserialization) JSON `{"id": "1", "img_src": "https://..."}`, Moshi tìm khóa `"imgSrcUrl"` nhưng không thấy nên ném `JsonDataException` vì `imgSrcUrl` là non-null không có giá trị mặc định; còn khi mã hóa (Serialization) gửi đi, Moshi phát ra `"imgSrcUrl"` thay vì `"img_src"` khiến máy chủ từ chối hoặc bỏ sót trường.',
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
      'Tự động Retry cả ba trường hợp với số lần không giới hạn và khoảng chờ cố định cho tới khi máy chủ trả về phản hồi thành công mang mã `200 OK`',
      'Chỉ tự động Retry khi gặp `400 Bad Request` vì đây là lỗi nhẹ ở phía client, còn `504` và `SocketTimeoutException` phải buộc người dùng đăng xuất ngay',
      'Không bao giờ tự động Retry yêu cầu `GET` khi xảy ra bất kỳ loại Timeout nào vì phương thức `GET` không đảm bảo tính lũy đẳng trên kết nối di động',
      'Retry có giới hạn kèm backoff cho `SocketTimeoutException` và `504` (lỗi tạm thời trên `GET` lũy đẳng), nhưng không tự động Retry nguyên trạng mã `400`',
    ],
    correctIndex: 3,
    hint:
      'Hãy phân loại lỗi nào là tạm thời có thể phục hồi trên một yêu cầu GET an toàn, và lỗi nào xuất phát từ cú pháp yêu cầu sai cố định phía client.',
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
