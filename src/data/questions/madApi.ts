import type { RawQuestion } from '../../types/quiz';

export const MAD_API_QUESTIONS: readonly RawQuestion[] = [
  {
    id: 'MAD-API-01',
    topicId: 'MAD-API',
    difficulty: 'easy',
    keywords: ['REST API', 'HTTP', 'Request'],
    question:
      'Nguyên tắc "Stateless" (phi trạng thái) trong thiết kế REST API có ý nghĩa gì đối với giao tiếp giữa ứng dụng di động và máy chủ?',
    options: [
      'Máy chủ không được phép lưu bất kỳ dữ liệu nào của người dùng vào cơ sở dữ liệu lâu dài',
      'Mỗi HTTP Request từ client phải chứa đầy đủ thông tin cần thiết để máy chủ xử lý (như token xác thực, tham số), máy chủ không dựa vào trạng thái phiên lưu trong RAM giữa các request',
      'Ứng dụng di động bị cấm lưu cache dữ liệu JSON ở bộ nhớ cục bộ để giảm tải cho máy chủ',
      'Mọi API đều chỉ được phép sử dụng phương thức GET để không làm thay đổi trạng thái hệ thống',
    ],
    correctIndex: 1,
    explanation:
      'Stateless trong REST có nghĩa là máy chủ không lưu ngữ cảnh phiên làm việc (session state) của từng client trong bộ nhớ giữa các request liên tiếp; thay vào đó mỗi HTTP Request đều tự mang đủ thông tin như Authorization header và tham số tài nguyên. Nhờ vậy hệ thống backend dễ mở rộng ngang (horizontal scaling) qua nhiều server đứng sau Load Balancer.',
    theory:
      'Tính phi trạng thái (Statelessness) yêu cầu mỗi Request độc lập và tự đầy đủ thông tin xử lý, giúp REST API dễ mở rộng, chịu lỗi tốt và đơn giản hóa quản lý phiên trên di động.',
    examTip:
      'Stateless KHÔNG có nghĩa server không có database — nó có nghĩa server không giữ session của client trong RAM giữa các Request.',
  },
  {
    id: 'MAD-API-02',
    topicId: 'MAD-API',
    difficulty: 'easy',
    keywords: ['REST API', 'Endpoint'],
    question:
      'Theo quy ước đặt tên Endpoint chuẩn RESTful cho tài nguyên "đơn hàng" (orders), cặp phương thức HTTP và đường dẫn URI nào dưới đây là hợp lý nhất để lấy chi tiết đơn hàng có mã 42?',
    options: [
      'POST /api/v1/getOrderById?id=42',
      'GET /api/v1/fetch_order_detail/42',
      'PUT /api/v1/orderAction/read/42',
      'GET /api/v1/orders/42',
    ],
    correctIndex: 3,
    explanation:
      'Trong thiết kế RESTful, URI Endpoint biểu diễn danh từ số nhiều chỉ tài nguyên (`/orders/42`), còn hành động được diễn tả bằng phương thức HTTP chuẩn (`GET` để đọc, `POST` để tạo, `DELETE` để xóa). Việc đưa động từ như `getOrderById`, `fetch_order_detail` hay dùng `POST`/`PUT` để đọc dữ liệu đều vi phạm quy ước REST.',
    theory:
      'RESTful Endpoint sử dụng danh từ số nhiều để định danh tài nguyên theo phân cấp và dùng phương thức HTTP (GET, POST, PUT, PATCH, DELETE) để biểu đạt hành động tương ứng.',
    examTip:
      'Quy tắc đặt tên Endpoint REST: dùng DANH TỪ (thường số nhiều) trong URL, dùng HTTP METHOD làm ĐỘNG TỪ.',
  },
  {
    id: 'MAD-API-03',
    topicId: 'MAD-API',
    difficulty: 'easy',
    keywords: ['HTTP', 'REST API', 'Request', 'Endpoint'],
    question:
      'Khi ứng dụng di động chỉ muốn cập nhật duy nhất trường "số điện thoại" trong hồ sơ người dùng có 15 trường thông tin tại Endpoint `/api/v1/users/7`, sự khác biệt chuẩn giữa `PUT` và `PATCH` là gì?',
    options: [
      '`PUT` thay thế toàn bộ bản ghi tài nguyên bằng payload gửi lên, còn `PATCH` chỉ cập nhật một phần các trường được chỉ định trong payload',
      '`PUT` chỉ dùng để tạo tài nguyên mới hoàn toàn, còn `PATCH` dùng để xóa một trường khỏi tài nguyên',
      '`PUT` không được phép chứa Request Body, còn `PATCH` bắt buộc gửi toàn bộ dữ liệu qua Query Parameter',
      '`PATCH` luôn mã hóa dữ liệu đầu cuối bằng khóa riêng, còn `PUT` luôn gửi dữ liệu dạng văn bản thuần',
    ],
    correctIndex: 0,
    explanation:
      'Theo đặc tả HTTP/REST, `PUT` có ngữ nghĩa thay thế toàn bộ đại diện của tài nguyên (full replacement) — nếu bỏ sót trường nào trong payload, trường đó có thể bị ghi đè thành null/mặc định. Ngược lại, `PATCH` dùng cho cập nhật cục bộ (partial update), chỉ gửi các trường cần thay đổi như `{"phone": "0912345678"}`, giúp tiết kiệm băng thông di động.',
    theory:
      '`PUT` thay thế trọn vẹn tài nguyên mục tiêu, trong khi `PATCH` áp dụng các chỉnh sửa từng phần lên tài nguyên hiện có.',
    examTip:
      'Nhớ mẹo: PUT = "đặt lại toàn bộ" (Full Replace); PATCH = "vá một miếng nhỏ" (Partial Update).',
  },
  {
    id: 'MAD-API-04',
    topicId: 'MAD-API',
    difficulty: 'easy',
    keywords: ['Status Code', 'HTTP', 'Response'],
    question:
      'Trong giao thức HTTP, nhóm mã trạng thái (Status Code) nào cho biết yêu cầu có lỗi xuất phát từ phía client (ví dụ dữ liệu gửi lên sai định dạng, thiếu xác thực hoặc đường dẫn không tồn tại)?',
    options: [
      'Nhóm 2xx (200 – 299)',
      'Nhóm 3xx (300 – 399)',
      'Nhóm 4xx (400 – 499)',
      'Nhóm 5xx (500 – 599)',
    ],
    correctIndex: 2,
    explanation:
      'HTTP phân nhóm Status Code rất rõ ràng: 2xx là thành công (Success), 3xx là chuyển hướng/điều kiện bộ đệm (Redirection), 4xx là lỗi từ phía Client (Client Error như 400, 401, 403, 404, 422), và 5xx là lỗi từ phía Server (Server Error như 500, 502, 503).',
    theory:
      'Năm nhóm HTTP Status Code tiêu chuẩn: 1xx (Informational), 2xx (Success), 3xx (Redirection), 4xx (Client Error) và 5xx (Server Error).',
    examTip:
      'Quy tắc nhanh: 2xx = OK, 3xx = Chuyển hướng/Cache, 4xx = Lỗi Client (bạn gửi sai), 5xx = Lỗi Server (máy chủ gặp sự cố).',
  },
  {
    id: 'MAD-API-05',
    topicId: 'MAD-API',
    difficulty: 'easy',
    keywords: ['JSON', 'Serialization'],
    question:
      'Phát biểu nào sau đây đúng về cú pháp chuẩn của định dạng dữ liệu JSON (RFC 8259) khi trao đổi qua REST API?',
    options: [
      'Tên khóa (key) trong JSON object có thể dùng dấu nháy đơn hoặc không cần dấu ngoặc kép',
      'JSON hỗ trợ sẵn kiểu dữ liệu `Date`, `Function` và cho phép dấu phẩy dư (trailing comma) ở phần tử cuối',
      'JSON là định dạng nhị phân độc quyền chỉ chạy trên nền tảng Android và không đọc được bằng mắt thường',
      'JSON là định dạng văn bản gọn nhẹ; mọi tên khóa (key) và chuỗi đều bắt buộc đặt trong dấu ngoặc kép (`"`) và hỗ trợ các kiểu: string, number, boolean, null, object, array',
    ],
    correctIndex: 3,
    explanation:
      'JSON (JavaScript Object Notation) theo chuẩn RFC 8259 là định dạng văn bản mở, độc lập ngôn ngữ; tên key và chuỗi bắt buộc bọc bằng dấu ngoặc kép `"..."`, không cho phép comment hay trailing comma, và chỉ có 6 kiểu giá trị chuẩn (string, number, boolean, null, object, array — ngày tháng thường được biểu diễn dưới dạng chuỗi ISO-8601 hoặc timestamp số).',
    theory:
      'JSON chuẩn RFC 8259 yêu cầu tên khóa bọc trong dấu ngoặc kép, không có trailing comma hay comment, và chỉ hỗ trợ 6 kiểu cơ bản (string, number, boolean, null, object, array).',
    examTip:
      'Khi nhìn snippet JSON trong đề thi: nháy đơn, comment `//`, hoặc dấu phẩy dư trước `}` đều là JSON KHÔNG hợp lệ!',
  },
  {
    id: 'MAD-API-06',
    topicId: 'MAD-API',
    difficulty: 'easy',
    keywords: ['Serialization', 'Deserialization', 'JSON'],
    question:
      'Trong lập trình mạng di động, cặp khái niệm Serialization và Deserialization tương ứng với hai quá trình nào?',
    options: [
      'Serialization là chuyển chuỗi JSON nhận từ server thành đối tượng Kotlin/Swift; Deserialization là nén ảnh trước khi tải lên',
      'Serialization là chuyển đổi đối tượng trong bộ nhớ (object/DTO) thành chuỗi JSON/byte để gửi đi; Deserialization là phân tích chuỗi JSON/byte nhận về thành đối tượng trong bộ nhớ',
      'Serialization là gửi lần lượt từng HTTP Request một; Deserialization là gửi đồng thời nhiều HTTP Request song song',
      'Serialization là mã hóa mật khẩu bằng thuật toán băm; Deserialization là giải mã mật khẩu đó ở phía client',
    ],
    correctIndex: 1,
    explanation:
      'Serialization (tuần tự hóa) chuyển một đối tượng cấu trúc trong bộ nhớ (như Kotlin data class hoặc Swift struct) sang định dạng truyền tải như chuỗi JSON để đặt vào HTTP Request Body. Ngược lại, Deserialization (giải tuần tự hóa / parsing) biến chuỗi JSON từ HTTP Response thành đối tượng DTO có kiểu tĩnh trong ứng dụng.',
    theory:
      'Serialization chuyển Object -> JSON/Byte stream (chiều gửi đi), còn Deserialization chuyển JSON/Byte stream -> Object (chiều nhận về).',
    examTip:
      'Ghi nhớ chiều đi: Gửi Request = Serialize (Object -> JSON); Nhận Response = Deserialize (JSON -> Object).',
  },
  {
    id: 'MAD-API-07',
    topicId: 'MAD-API',
    difficulty: 'easy',
    keywords: ['HTTP', 'Request', 'Response'],
    question:
      'Trong một HTTP Request gửi từ ứng dụng di động tới máy chủ REST API, sự khác nhau giữa hai Header `Content-Type: application/json` và `Accept: application/json` là gì?',
    options: [
      '`Content-Type` cho máy chủ biết định dạng dữ liệu của Request Body mà client đang gửi lên, còn `Accept` cho máy chủ biết định dạng Response mà client mong muốn nhận về',
      '`Content-Type` dùng để gửi mã xác thực đăng nhập, còn `Accept` dùng để khai báo phiên bản hệ điều hành di động',
      '`Accept` khai báo định dạng dữ liệu client đang gửi đi, còn `Content-Type` quy định thời gian Timeout tối đa của kết nối',
      'Hai header này hoàn toàn giống hệt nhau về chức năng và trình duyệt luôn tự động gộp chúng thành một trường duy nhất',
    ],
    correctIndex: 0,
    explanation:
      '`Content-Type` mô tả kiểu MIME của phần thân (payload) đang được truyền đi trong thông điệp hiện tại (ví dụ client gửi JSON body cho POST/PUT). Trong khi đó, `Accept` là cơ chế Content Negotiation báo cho server biết client có thể hiểu và mong nhận định dạng nào ở phần Response (ví dụ JSON thay vì XML/HTML).',
    theory:
      'Header `Content-Type` mô tả định dạng của dữ liệu đang gửi trong Body; Header `Accept` thông báo định dạng dữ liệu mà client mong muốn nhận trong Response.',
    examTip:
      'Content-Type = "tôi đang gửi kiểu gì"; Accept = "tôi muốn nhận lại kiểu gì".',
  },
  {
    id: 'MAD-API-08',
    topicId: 'MAD-API',
    difficulty: 'easy',
    keywords: ['DTO', 'JSON', 'Deserialization'],
    question:
      'Khái niệm DTO (Data Transfer Object) trong tầng gọi mạng (Data Layer) của ứng dụng di động dùng để chỉ thành phần nào?',
    options: [
      'Lớp chứa logic điều hướng giữa các màn hình và quản lý Back Stack của ứng dụng',
      'Lớp giao diện tùy biến kế thừa trực tiếp từ `View` hoặc `Composable` để hiển thị danh sách',
      'Đối tượng dữ liệu thuần khớp trực tiếp với cấu trúc JSON của API để phục vụ Serialization/Deserialization, tách biệt khỏi Domain Model và UI Model',
      'Tệp cấu hình Gradle khai báo danh sách thư viện mạng như Retrofit và OkHttp',
    ],
    correctIndex: 2,
    explanation:
      'DTO (Data Transfer Object) là các lớp dữ liệu gọn nhẹ phản ánh đúng hợp đồng (schema) của dữ liệu truyền qua mạng (thường có tên trường dạng snake_case hoặc các trường nullable theo API). DTO không nên chứa nghiệp vụ phức tạp mà sẽ được chuyển đổi (map) sang Domain Model trước khi đưa lên tầng Logic/UI.',
    theory:
      'DTO đóng vai trò mô hình truyền tải dữ liệu gắn chặt với hợp đồng JSON của API, tách lớp mạng khỏi mô hình nghiệp vụ (Domain Model) và trạng thái hiển thị (UI State).',
    examTip:
      'DTO = "Data Transfer Object" -> chỉ làm nhiệm vụ vận chuyển/parse JSON ở Data Layer, sau đó map sang Domain Model.',
  },
  {
    id: 'MAD-API-09',
    topicId: 'MAD-API',
    difficulty: 'easy',
    keywords: ['Status Code', 'Response', 'REST API'],
    question:
      'Khi gọi REST API, mã trạng thái HTTP `201 Created` và `204 No Content` lần lượt mang ý nghĩa chuẩn nào?',
    options: [
      '`201` là yêu cầu đang chờ xử lý ngầm, còn `204` là tài nguyên không tồn tại trên máy chủ',
      '`201` xác nhận tài nguyên mới đã được tạo thành công (thường trả về sau `POST`), còn `204` xác nhận thao tác thành công nhưng Response không có nội dung Body (thường gặp sau `DELETE` hoặc `PUT`)',
      '`201` báo lỗi xác thực token hết hạn, còn `204` báo lỗi máy chủ quá tải tạm thời',
      '`201` yêu cầu client chuyển hướng sang URL khác, còn `204` yêu cầu client dùng dữ liệu cũ trong cache',
    ],
    correctIndex: 1,
    explanation:
      'Cả `201` và `204` đều thuộc nhóm thành công 2xx: `201 Created` cho biết server đã tạo thành công một tài nguyên mới (thường kèm header `Location` hoặc JSON bản ghi vừa tạo), còn `204 No Content` cho biết server đã xử lý thành công nhưng chủ động không trả về Response Body (client không nên cố parse JSON khi gặp 204).',
    theory:
      'Sử dụng mã 2xx chính xác giúp client xử lý hợp lý: `200 OK` (có body), `201 Created` (tạo mới thành công), `204 No Content` (thành công nhưng không có body để parse).',
    examTip:
      'Gặp `204 No Content` trên Retrofit/URLSession mà cố parse JSON body sẽ dễ lỗi — hãy dùng `Response<Unit>` hoặc kiểm tra body rỗng.',
  },
  {
    id: 'MAD-API-10',
    topicId: 'MAD-API',
    difficulty: 'easy',
    keywords: ['Timeout', 'Network Error', 'HTTP'],
    question:
      'Vì sao việc cấu hình Timeout (thời gian chờ tối đa) cho HTTP Client là bắt buộc trong mọi ứng dụng di động?',
    options: [
      'Để tăng băng thông tối đa của mạng di động 4G/5G vượt quá giới hạn nhà mạng',
      'Để tự động chuyển đổi giao thức HTTP thành HTTPS mà không cần chứng chỉ TLS',
      'Để vô hiệu hóa hoàn toàn việc kiểm tra lỗi Status Code 4xx và 5xx từ máy chủ',
      'Để ngăn kết nối mạng bị treo vô thời hạn khi mạng yếu hoặc server không phản hồi, giúp giải phóng tài nguyên và hiển thị trạng thái lỗi kịp thời cho người dùng',
    ],
    correctIndex: 3,
    explanation:
      'Mạng di động thường xuyên chập chờn (vào thang máy, chuyển vùng Wi-Fi/4G, mất gói tin). Nếu không đặt Timeout hợp lý, request có thể treo mãi mãi khiến vòng xoay loading quay vô tận, chiếm dụng socket/pin và làm hỏng trải nghiệm người dùng. Timeout giới hạn thời gian chờ để ném lỗi mạng kiểm soát được và cho phép người dùng thử lại.',
    theory:
      'Timeout giới hạn thời gian chờ thiết lập kết nối và truyền nhận dữ liệu mạng, ngăn rò rỉ tài nguyên và đảm bảo UI phản hồi rõ ràng khi mạng hoặc server gặp sự cố.',
    examTip:
      'Không có Timeout = màn hình Loading quay mãi không dừng khi mất gói tin hoặc server bị treo.',
  },
  {
    id: 'MAD-API-11',
    topicId: 'MAD-API',
    difficulty: 'medium',
    keywords: ['HTTP', 'Request', 'Endpoint'],
    question:
      'Quan sát HTTP Request thô dưới đây gửi từ một ứng dụng thương mại điện tử. Nhận định nào phân tích chính xác các thành phần của Request này?',
    codeSnippet: `POST /api/v1/orders?notify=true HTTP/1.1
Host: api.ptitshop.vn
Authorization: Bearer eyJhbGciOiJIUzI1NiJ9...
Content-Type: application/json

{"productId": 105, "quantity": 2}`,
    options: [
      'Endpoint path là `/api/v1/orders`, `notify=true` là Query Parameter, `Authorization` và `Content-Type` là HTTP Headers, còn chuỗi JSON cuối cùng là Request Body',
      '`notify=true` là Request Body, `/api/v1/orders` là HTTP Header, còn `Authorization` là Path Parameter',
      '`productId` và `quantity` là Query Parameters, còn `Host` là mã trạng thái HTTP trả về từ máy chủ',
      'Request này không hợp lệ theo chuẩn HTTP vì phương thức `POST` bị cấm sử dụng đồng thời cả Query Parameter lẫn JSON Body',
    ],
    correctIndex: 0,
    explanation:
      'Cấu trúc một HTTP Request gồm 3 phần rõ rệt: Request Line (`METHOD Path?Query HTTP/Version`), các dòng Headers (`Host`, `Authorization`, `Content-Type`), một dòng trống phân tách, và phần Body (`{"productId": 105, "quantity": 2}`). HTTP hoàn toàn cho phép `POST` kết hợp cả Query Parameter lẫn Request Body.',
    theory:
      'Một HTTP Request chuẩn gồm Request Line (Method, Path, Query, Version), danh sách Headers (metadata, xác thực, kiểu dữ liệu) và phần Body tùy chọn chứa payload.',
    examTip:
      'Phân biệt nhanh: nằm sau dấu `?` trên dòng đầu là Query Param; nằm dạng `Key: Value` là Header; nằm sau dòng trống là Body.',
  },
  {
    id: 'MAD-API-12',
    topicId: 'MAD-API',
    difficulty: 'medium',
    keywords: ['Status Code', 'Response', 'HTTP'],
    question:
      'Trong ứng dụng di động có phân quyền tài khoản (User thường và Admin), sự khác biệt chuẩn xác giữa HTTP Status Code `401 Unauthorized` và `403 Forbidden` là gì?',
    options: [
      '`401` báo lỗi server bị sập tạm thời, còn `403` báo đường dẫn Endpoint không tồn tại trên hệ thống',
      '`401` cho biết người dùng đã đăng nhập nhưng không đủ quyền, còn `403` cho biết thiếu hoàn toàn token xác thực',
      '`401` cho biết yêu cầu thiếu hoặc có thông tin xác thực không hợp lệ/hết hạn (chưa xác thực danh tính), còn `403` cho biết danh tính đã được xác thực nhưng tài khoản không có quyền truy cập tài nguyên đó',
      'Cả `401` và `403` đều yêu cầu ứng dụng lập tức thử gửi lại cùng một Request 5 lần liên tiếp mà không cần làm mới token',
    ],
    correctIndex: 2,
    explanation:
      'Dù tên tiếng Anh lịch sử của `401` là "Unauthorized", ngữ nghĩa chuẩn RFC của `401` là "Unauthenticated" (chưa đăng nhập, thiếu token hoặc Access Token hết hạn — client nên thử refresh token hoặc chuyển sang màn hình Login). Ngược lại, `403 Forbidden` nghĩa là server biết bạn là ai nhưng bạn bị cấm truy cập tài nguyên này (ví dụ User thường gọi API của Admin — đăng nhập lại cũng không giải quyết được).',
    theory:
      '`401 Unauthorized` liên quan đến xác thực danh tính (Authentication — cần refresh token/đăng nhập lại), còn `403 Forbidden` liên quan đến phân quyền (Authorization — không đủ quyền truy cập).',
    examTip:
      'Mẹo nhớ không bao giờ nhầm: 401 = "Bạn là ai?" (Authentication); 403 = "Tôi biết bạn là ai, nhưng bạn không được vào!" (Authorization).',
  },
  {
    id: 'MAD-API-13',
    topicId: 'MAD-API',
    difficulty: 'medium',
    keywords: ['Status Code', 'Response', 'REST API'],
    question:
      'Khi người dùng đăng ký tài khoản mới bằng một địa chỉ email đã tồn tại sẵn trong hệ thống, mã trạng thái HTTP nào diễn đạt chính xác nhất tình huống xung đột trạng thái tài nguyên này?',
    options: [
      '404 Not Found',
      '409 Conflict',
      '500 Internal Server Error',
      '304 Not Modified',
    ],
    correctIndex: 1,
    explanation:
      '`409 Conflict` được thiết kế riêng cho các xung đột với trạng thái hiện tại của tài nguyên trên máy chủ (như đăng ký trùng email/username, xung đột phiên bản chỉnh sửa đồng thời). Trong khi đó `404` là không tìm thấy tài nguyên, `304` dùng cho cache có điều kiện, còn `500` là lỗi nội bộ chưa xử lý của server (không nên trả 500 cho lỗi nghiệp vụ hợp lệ).',
    theory:
      'Trong nhóm 4xx: `400` dùng cho cú pháp/tham số sai, `422` cho lỗi kiểm tra hợp lệ nghiệp vụ (validation), và `409 Conflict` cho xung đột trạng thái như trùng khóa duy nhất.',
    examTip:
      'Trùng email / trùng mã đơn / xung đột phiên bản dữ liệu -> chọn ngay `409 Conflict`.',
  },
  {
    id: 'MAD-API-14',
    topicId: 'MAD-API',
    difficulty: 'medium',
    keywords: ['Endpoint', 'Request', 'REST API'],
    question:
      'Với khai báo interface Retrofit trên Android dưới đây (Base URL là `https://api.store.vn/v2/`), khi ứng dụng gọi `api.getProduct(id = 99, currency = "VND")`, URL đầy đủ của HTTP Request gửi đi là gì?',
    codeSnippet: `interface StoreApi {
    @GET("products/{id}")
    suspend fun getProduct(
        @Path("id") id: Int,
        @Query("currency") currency: String
    ): ProductDto
}`,
    options: [
      'https://api.store.vn/v2/products/id/99/currency/VND',
      'https://api.store.vn/v2/products?id=99&currency=VND',
      'https://api.store.vn/v2/products/{99}#VND',
      'https://api.store.vn/v2/products/99?currency=VND',
    ],
    correctIndex: 3,
    explanation:
      'Annotation `@Path("id")` thay thế trực tiếp placeholder `{id}` trong đường dẫn thành `99` (`products/99`), còn `@Query("currency")` nối thêm tham số truy vấn sau dấu `?` thành `?currency=VND`. Khi ghép với Base URL `https://api.store.vn/v2/`, URL hoàn chỉnh là `https://api.store.vn/v2/products/99?currency=VND`.',
    theory:
      'Trong Retrofit, `@Path` định danh tài nguyên ngay trong đoạn đường dẫn URL (thay `{placeholder}`), còn `@Query` truyền tham số lọc/tùy chọn theo cặp `key=value` sau dấu `?`.',
    examTip:
      'Lưu ý Retrofit Base URL luôn cần kết thúc bằng dấu `/` và đường dẫn tương đối trong `@GET(...)` không bắt đầu bằng `/` để ghép đúng phân đoạn `/v2/`.',
  },
  {
    id: 'MAD-API-15',
    topicId: 'MAD-API',
    difficulty: 'medium',
    keywords: ['DTO', 'Deserialization', 'Serialization', 'JSON'],
    question:
      'Trong đoạn mã Kotlin sử dụng `kotlinx.serialization` dưới đây, annotation `@SerialName("full_name")` giải quyết vấn đề gì?',
    codeSnippet: `@Serializable
data class UserDto(
    val id: Long,
    @SerialName("full_name")
    val fullName: String
)`,
    options: [
      'Bắt buộc thư viện phải mã hóa giá trị của trường `fullName` bằng AES-256 trước khi gửi lên server',
      'Đánh dấu trường `fullName` là khóa chính tự tăng trong cơ sở dữ liệu cục bộ Room',
      'Ánh xạ khóa JSON dạng snake_case `"full_name"` với thuộc tính Kotlin dạng camelCase `fullName` khi thực hiện Serialization và Deserialization',
      'Bỏ qua hoàn toàn trường `fullName` để không bao giờ xuất hiện trong chuỗi JSON đầu ra',
    ],
    correctIndex: 2,
    explanation:
      'API backend thường đặt tên khóa JSON theo quy ước `snake_case` (`full_name`, `created_at`), trong khi quy ước đặt tên biến của Kotlin/Swift/Java là `camelCase` (`fullName`, `createdAt`). Annotation `@SerialName` (hoặc `@SerializedName` trong Gson, `@Json` trong Moshi, `CodingKeys` trong Swift Codable) ánh xạ chính xác hai tên gọi này ở cả chiều Serialize lẫn Deserialize.',
    theory:
      'Các annotation ánh xạ tên trường (`@SerialName`, `@SerializedName`, Swift `CodingKeys`) giúp tuân thủ chuẩn đặt tên `camelCase` trong mã nguồn ứng dụng mà vẫn tương thích với hợp đồng JSON `snake_case` của API.',
    examTip:
      'Nhớ tương đương đa thư viện: kotlinx.serialization dùng `@SerialName`, Gson dùng `@SerializedName`, Moshi dùng `@Json(name = ...)`, Swift Codable dùng `enum CodingKeys`.',
  },
  {
    id: 'MAD-API-16',
    topicId: 'MAD-API',
    difficulty: 'medium',
    keywords: ['DTO', 'Deserialization'],
    question:
      'Vì sao trong kiến trúc ứng dụng di động chuẩn (Clean Architecture / MVVM + Repository), ta nên tách biệt lớp DTO (ví dụ `ProductDto`) khỏi Domain Model (`Product`) và viết hàm chuyển đổi `toDomain()` thay vì truyền thẳng DTO lên màn hình UI?',
    options: [
      'Để cô lập thay đổi schema từ backend (đổi tên trường, tách/gộp cấu trúc lồng nhau, xử lý giá trị nullable) tại tầng Data, giúp tầng nghiệp vụ và UI ổn định và an toàn kiểu dữ liệu',
      'Vì Android và iOS cấm hiển thị trực tiếp bất kỳ lớp `data class` hoặc `struct` nào có chứa annotation `@Serializable` lên giao diện',
      'Vì tách thêm lớp Domain Model sẽ tự động giảm một nửa dung lượng gói tin JSON truyền qua mạng 4G',
      'Vì chỉ khi tách riêng DTO mới có thể sử dụng được giao thức HTTPS khi gọi REST API',
    ],
    correctIndex: 0,
    explanation:
      'Hợp đồng API có thể thay đổi (đổi tên khóa, trả về null cho trường thiếu, lồng đối tượng sâu hoặc dùng chuỗi ngày ISO thô). Khi tách DTO khỏi Domain Model và ánh xạ qua mapper `toDomain()`, mọi thay đổi của backend chỉ cần sửa ở một chỗ duy nhất tại Data Layer; đồng thời Domain Model luôn sạch, bất biến, non-null và chứa đúng kiểu dữ liệu thuận tiện cho nghiệp vụ.',
    theory:
      'Tách DTO khỏi Domain Model giúp giảm sự phụ thuộc chặt (decoupling) giữa giao diện/nghiệp vụ với cấu trúc JSON bên ngoài, đồng thời chuẩn hóa dữ liệu nullable ngay tại biên tầng Data.',
    examTip:
      'Lợi ích số 1 của tách DTO vs Domain Model: backend đổi cấu trúc JSON -> chỉ sửa DTO & Mapper, KHÔNG phải sửa hàng chục màn hình UI.',
  },
  {
    id: 'MAD-API-17',
    topicId: 'MAD-API',
    difficulty: 'medium',
    keywords: ['JSON', 'Deserialization', 'DTO'],
    question:
      'Máy chủ vừa phát hành bản cập nhật thêm một trường mới `"loyaltyTier": "GOLD"` vào JSON Response của Endpoint lấy thông tin người dùng, trong khi ứng dụng di động bản cũ chưa khai báo thuộc tính này trong `UserDto`. Với cấu hình mặc định nghiêm ngặt của `kotlinx.serialization`, điều gì xảy ra và cách phòng tránh chuẩn là gì?',
    codeSnippet: `// Response mới từ server:
{"id": 12, "name": "Minh", "loyaltyTier": "GOLD"}

// Cấu hình Json parser đề xuất:
val json = Json {
    ignoreUnknownKeys = true
}`,
    options: [
      'Thư viện tự động lưu thêm trường `"loyaltyTier"` vào `SharedPreferences` mà không cần cấu hình gì',
      'Ứng dụng sẽ gửi tự động một yêu cầu `DELETE` để xóa trường thừa đó trên máy chủ',
      'Cấu hình `ignoreUnknownKeys = true` sẽ xóa luôn cả hai trường `id` và `name` khỏi đối tượng kết quả',
      'Mặc định `kotlinx.serialization` sẽ ném `SerializationException` vì gặp khóa lạ; bật `ignoreUnknownKeys = true` giúp ứng dụng bỏ qua các trường mới chưa biết và bảo đảm tương thích tiến (forward compatibility) khi API mở rộng',
    ],
    correctIndex: 3,
    explanation:
      'Trong môi trường di động, người dùng không cập nhật app ngay lập tức nên backend thường xuyên bổ sung trường mới theo nguyên tắc backward-compatible. Mặc định `kotlinx.serialization` từ chối các key không khai báo trong DTO bằng `SerializationException`, dễ làm crash toàn bộ bản app cũ. Cấu hình `ignoreUnknownKeys = true` (và đặt giá trị mặc định cho trường tùy chọn) giúp parser bỏ qua an toàn các trường mới phát sinh.',
    theory:
      'Bật `ignoreUnknownKeys = true` khi cấu hình JSON Deserializer là thực hành phòng thủ bắt buộc trên di động để bản ứng dụng cũ không bị crash khi backend mở rộng thêm trường mới.',
    examTip:
      'Nhớ nguyên tắc tiến hóa API trên di động: server thêm trường mới -> app cũ phải bật `ignoreUnknownKeys = true` để sống sót!',
  },
  {
    id: 'MAD-API-18',
    topicId: 'MAD-API',
    difficulty: 'medium',
    keywords: ['HTTP', 'REST API', 'Retry'],
    question:
      'Trong đặc tả HTTP, khái niệm phương thức "Safe" (an toàn — không thay đổi trạng thái server) và "Idempotent" (lũy đẳng — gọi 1 lần hay nhiều lần giống nhau tạo ra cùng trạng thái cuối trên server) áp dụng chính xác như thế nào cho `GET`, `PUT`, `DELETE`, `POST`?',
    options: [
      '`POST` vừa Safe vừa Idempotent; `GET` không Safe nhưng Idempotent',
      '`GET` vừa Safe vừa Idempotent; `PUT` và `DELETE` là Idempotent nhưng không Safe; `POST` không Safe và không Idempotent',
      'Tất cả các phương thức `GET`, `PUT`, `POST`, `DELETE` đều là Idempotent miễn là dùng qua giao thức HTTPS',
      '`DELETE` là phương thức Safe duy nhất vì nó chỉ tác động đến một bản ghi cụ thể',
    ],
    correctIndex: 1,
    explanation:
      'Theo RFC 9110: `GET` chỉ đọc dữ liệu nên vừa Safe vừa Idempotent. `PUT` (ghi đè toàn bộ tài nguyên bằng cùng giá trị) và `DELETE` (xóa cùng một tài nguyên nhiều lần vẫn để lại trạng thái là tài nguyên đó đã bị xóa) đều có tính Idempotent nhưng làm thay đổi tài nguyên nên không Safe. `POST` (ví dụ tạo đơn hàng mới) mỗi lần gọi có thể sinh thêm một bản ghi mới nên không Safe và không Idempotent.',
    theory:
      'Phân loại HTTP Methods: `GET` (Safe + Idempotent), `PUT` & `DELETE` (Idempotent, không Safe), `POST` (không Safe, không Idempotent) — cơ sở quan trọng quyết định có được tự động Retry hay không.',
    examTip:
      'Bảng nhớ nhanh: GET = Safe + Idempotent; PUT/DELETE = Idempotent; POST = KHÔNG Safe, KHÔNG Idempotent (cẩn trọng khi Retry!).',
  },
  {
    id: 'MAD-API-19',
    topicId: 'MAD-API',
    difficulty: 'medium',
    keywords: ['Timeout', 'HTTP', 'Network Error'],
    question:
      'Khi cấu hình OkHttpClient trên Android với 3 tham số `connectTimeout`, `readTimeout` và `writeTimeout`, ý nghĩa chính xác của `readTimeout` là gì?',
    options: [
      'Tổng thời gian tối đa từ lúc người dùng mở ứng dụng cho đến khi đóng ứng dụng',
      'Thời gian tối đa để thiết lập bắt tay TCP/TLS ban đầu giữa thiết bị di động và máy chủ',
      'Thời gian chờ tối đa giữa hai gói dữ liệu liên tiếp khi client đang đọc Response trả về từ máy chủ sau khi kết nối đã được thiết lập',
      'Thời gian tối đa để thư viện JSON chuyển đổi chuỗi văn bản thành đối tượng Kotlin trên CPU',
    ],
    correctIndex: 2,
    explanation:
      '`connectTimeout` giới hạn thời gian thiết lập kết nối TCP/TLS ban đầu tới server; `writeTimeout` giới hạn khoảng chờ khi ghi dữ liệu Request gửi lên server (quan trọng khi upload file/ảnh); còn `readTimeout` giới hạn khoảng chờ đọc dữ liệu Response từ server (dễ bị kích hoạt khi server xử lý truy vấn quá chậm hoặc treo giữa chừng). Ngoài ra còn có `callTimeout` giới hạn tổng thời gian cả cuộc gọi.',
    theory:
      'Ba loại Timeout mạng cơ bản: Connect Timeout (bắt tay kết nối), Write Timeout (gửi dữ liệu lên), Read Timeout (chờ dữ liệu phản hồi từ server).',
    examTip:
      'Server đã kết nối được nhưng truy vấn DB quá lâu không trả phản hồi -> kích hoạt `Read Timeout` (không phải Connect Timeout).',
  },
  {
    id: 'MAD-API-20',
    topicId: 'MAD-API',
    difficulty: 'medium',
    keywords: ['Status Code', 'Response', 'Network Error'],
    question:
      'So sánh các mã lỗi nhóm 5xx (`500 Internal Server Error`, `502 Bad Gateway`, `503 Service Unavailable`), tình huống nào tương ứng chính xác với mã `503 Service Unavailable`?',
    options: [
      'Máy chủ tạm thời không thể phục vụ yêu cầu do đang quá tải lưu lượng hoặc đang trong thời gian bảo trì theo lịch',
      'Thiết bị di động của người dùng đang bật chế độ máy bay và không có kết nối Wi-Fi hay 4G',
      'Client gửi sai tên trường JSON trong Request Body khiến bộ kiểm tra dữ liệu từ chối',
      'Access Token của người dùng đã hết hạn cách đây 15 phút và cần đăng nhập lại',
    ],
    correctIndex: 0,
    explanation:
      '`503 Service Unavailable` cho biết máy chủ hiện tạm thời không sẵn sàng do quá tải (overload) hoặc bảo trì (maintenance) và thường sẽ hồi phục sau một khoảng thời gian (đôi khi kèm header `Retry-After`). Trong khi đó `500` là lỗi ngoại lệ nội bộ không mong muốn trong mã backend, còn `502 Bad Gateway` xảy ra khi cổng trung gian/proxy nhận phản hồi không hợp lệ từ dịch vụ phía sau (upstream).',
    theory:
      'Phân biệt 5xx: `500` (lỗi xử lý nội bộ server), `502` (gateway nhận phản hồi lỗi từ upstream), `503` (server tạm thời quá tải hoặc bảo trì — ứng viên phù hợp cho thông báo thử lại sau).',
    examTip:
      'Nhớ bộ ba 5xx hay ra thi: 500 = Bug nội bộ server; 502 = Gateway lỗi kết nối upstream; 503 = Quá tải / Bảo trì tạm thời.',
  },
  {
    id: 'MAD-API-21',
    topicId: 'MAD-API',
    difficulty: 'medium',
    keywords: ['Network Error', 'Timeout', 'Status Code'],
    question:
      'Trong khối `try-catch` gọi API Retrofit với Coroutines dưới đây, nguyên nhân thực sự khi luồng chương trình đi vào nhánh `catch (e: IOException)` khác với nhánh `catch (e: HttpException)` ở điểm nào?',
    codeSnippet: `try {
    val profile = api.getProfile()
    Result.Success(profile.toDomain())
} catch (e: HttpException) {
    Result.ServerError(code = e.code())
} catch (e: IOException) {
    Result.ConnectivityError(cause = e)
}`,
    options: [
      '`HttpException` xảy ra khi máy mất sóng 4G, còn `IOException` xảy ra khi server trả về mã lỗi `404 Not Found`',
      '`IOException` chỉ xảy ra khi file cấu hình JSON sai tên trường, còn `HttpException` xảy ra khi đọc nhầm bộ nhớ đĩa',
      'Hai nhánh ngoại lệ này hoàn toàn tương đương nhau và Retrofit luôn ném cả hai cùng lúc cho mọi lỗi',
      '`HttpException` xảy ra khi giao tiếp mạng thành công nhưng máy chủ trả về Status Code lỗi (4xx/5xx), còn `IOException` (như `UnknownHostException`, `SocketTimeoutException`) xảy ra ở tầng kết nối mạng/timeout khi chưa nhận được phản hồi HTTP hoàn chỉnh',
    ],
    correctIndex: 3,
    explanation:
      'Khi dùng Retrofit `suspend` function trả trực tiếp kiểu DTO (không bọc `Response<T>`), nếu máy chủ phản hồi mã ngoài dải 2xx (như 400, 401, 404, 500), Retrofit ném `HttpException` kèm `e.code()`. Ngược lại, nếu thiết bị mất mạng (`UnknownHostException`, `ConnectException`) hoặc hết thời gian chờ (`SocketTimeoutException`), tất cả đều kế thừa từ `IOException` vì chưa có phản hồi HTTP hoàn chỉnh từ server.',
    theory:
      'Cần phân biệt lỗi ở tầng vận chuyển/kết nối (`IOException`: mất mạng, DNS lỗi, timeout) với lỗi ở tầng ứng dụng HTTP (`HttpException`: đã nhận Status Code 4xx/5xx từ server) để có cách xử lý và thông báo phù hợp.',
    examTip:
      'Mất mạng / Timeout -> `IOException`. Server đã trả về mã 4xx hoặc 5xx -> `HttpException`.',
  },
  {
    id: 'MAD-API-22',
    topicId: 'MAD-API',
    difficulty: 'medium',
    keywords: ['Network Error', 'Retry'],
    question:
      'Khi ứng dụng di động bắt được ngoại lệ `java.net.UnknownHostException: Unable to resolve host "api.bank.vn"` lúc người dùng mở màn hình lịch sử giao dịch, cách xử lý hiển thị lỗi nào tuân thủ chuẩn UX và bảo mật di động?',
    options: [
      'Hiển thị nguyên văn thông điệp `UnknownHostException` và tên miền nội bộ lên AlertDialog để người dùng tự khắc phục',
      'Ánh xạ lỗi kỹ thuật thành thông báo thân thiện bằng ngôn ngữ người dùng (ví dụ "Không có kết nối mạng. Vui lòng kiểm tra Wi-Fi/4G và thử lại") kèm nút "Thử lại" (Retry), đồng thời ghi log kỹ thuật vào hệ thống giám sát',
      'Ẩn hoàn toàn lỗi và giữ nguyên vòng xoay Loading vô thời hạn cho đến khi người dùng tự tắt ứng dụng',
      'Tự động đăng xuất người dùng và xóa sạch toàn bộ dữ liệu bộ đệm cục bộ ngay lập tức',
    ],
    correctIndex: 1,
    explanation:
      'Người dùng phổ thông không hiểu stack trace hay tên lớp ngoại lệ như `UnknownHostException`, và việc để lộ thông tin hạ tầng (tên host nội bộ, đường dẫn API) còn tiềm ẩn rủi ro bảo mật. Ứng dụng cần tách lớp ánh xạ lỗi (Error Mapper) để hiển thị thông điệp rõ ràng, có hành động khôi phục (nút Retry hoặc xem dữ liệu offline cache), còn chi tiết kỹ thuật chỉ ghi vào Log/Crashlytics.',
    theory:
      'Luôn ánh xạ Network Error kỹ thuật sang thông điệp UI dễ hiểu, không phơi bày stack trace/tên miền nội bộ và cung cấp lối thoát rõ ràng như nút Retry.',
    examTip:
      'UX chuẩn cho Error State: giải thích ngắn gọn chuyện gì xảy ra + cách người dùng tự xử lý (nút "Thử lại") + ẩn thông tin kỹ thuật nhạy cảm.',
  },
  {
    id: 'MAD-API-23',
    topicId: 'MAD-API',
    difficulty: 'medium',
    keywords: ['HTTP', 'Status Code', 'Response'],
    question:
      'Khi ứng dụng di động gửi kèm Header `If-None-Match` chứa mã `ETag` của lần tải trước và máy chủ phản hồi mã `304 Not Modified`, lợi ích thiết thực nhất đối với thiết bị di động là gì?',
    options: [
      'Máy chủ không gửi lại phần Response Body vì dữ liệu không đổi, giúp tiết kiệm đáng kể dung lượng mạng di động, giảm thời gian tải và giảm tiêu thụ pin khi parse JSON',
      'Máy chủ tự động xóa bản ghi cũ trên cơ sở dữ liệu đám mây để giải phóng dung lượng lưu trữ',
      'Ứng dụng được phép bỏ qua bước xác thực Access Token trong suốt 24 giờ tiếp theo',
      'Hệ thống tự động nâng cấp phiên bản ứng dụng mà không cần thông qua Google Play hoặc App Store',
    ],
    correctIndex: 0,
    explanation:
      'Cơ chế Conditional GET bằng cặp Header `ETag` (từ server) và `If-None-Match` (từ client) cho phép server kiểm tra xem tài nguyên có thay đổi kể từ lần tải trước hay không. Nếu không đổi, server trả về `304 Not Modified` với phần Body hoàn toàn rỗng, giúp client tái sử dụng dữ liệu cache cục bộ mà không tốn băng thông tải lại payload JSON lớn.',
    theory:
      'Conditional Request với `ETag` / `If-None-Match` và mã phản hồi `304 Not Modified` giúp tránh tải lặp lại dữ liệu không thay đổi, tối ưu băng thông, độ trễ và pin cho ứng dụng di động.',
    examTip:
      'Thấy `ETag` + `If-None-Match` -> nghĩ ngay tới `304 Not Modified` (body rỗng, dùng tiếp bản cache cục bộ).',
  },
  {
    id: 'MAD-API-24',
    topicId: 'MAD-API',
    difficulty: 'hard',
    keywords: ['Retry', 'Network Error', 'HTTP'],
    question:
      'Nếu hàng trăm nghìn thiết bị di động cùng gặp lỗi `503 Service Unavailable` và đồng loạt thực hiện Retry ngay lập tức theo chu kỳ cố định (ví dụ đúng mỗi 1 giây), hậu quả hệ thống gì sẽ xảy ra và kỹ thuật chuẩn nào khắc phục điều đó?',
    options: [
      'Các thiết bị sẽ tự động chuyển sang giao thức UDP để vượt qua máy chủ đang bận mà không cần điều chỉnh thời gian chờ',
      'Trình biên dịch di động sẽ tự động gộp tất cả các Request của mọi người dùng lại thành một gói tin duy nhất',
      'Xảy ra hiện tượng bão thử lại (Retry Storm / Thundering Herd) làm máy chủ sập nặng hơn; cần áp dụng Exponential Backoff (tăng dần thời gian chờ theo hàm mũ) kết hợp Jitter (độ trễ ngẫu nhiên) và giới hạn số lần thử lại',
      'Tốc độ phục hồi của máy chủ sẽ tăng gấp đôi vì lượng Request liên tục giúp giữ ấm bộ nhớ đệm CPU',
    ],
    correctIndex: 2,
    explanation:
      'Khi server đang quá tải, việc hàng loạt client thử lại liên tục hoặc cùng đồng bộ vào cùng một mốc thời gian (1s, 2s, 4s...) tạo ra các đợt sóng lưu lượng dồn dập (Thundering Herd / Retry Storm) khiến server không thể hồi phục. Giải pháp chuẩn là Exponential Backoff (giãn thời gian chờ như 1s -> 2s -> 4s...) kết hợp Jitter (cộng/nhân thêm khoảng ngẫu nhiên để phân tán đều các client theo thời gian) và luôn có giới hạn số lần thử tối đa (max retries).',
    theory:
      'Chiến lược Retry an toàn ở quy mô lớn bắt buộc kết hợp ba yếu tố: Exponential Backoff (giãn khoảng chờ tăng dần), Jitter (tránh đồng bộ sóng thử lại) và giới hạn số lần thử tối đa.',
    examTip:
      'Thấy "hàng loạt client retry cùng lúc làm sập server" -> đáp án chuẩn luôn có bộ đôi "Exponential Backoff + Jitter".',
  },
  {
    id: 'MAD-API-25',
    topicId: 'MAD-API',
    difficulty: 'hard',
    keywords: ['Status Code', 'Retry', 'Response'],
    question:
      'Khi gọi API tìm kiếm với tần suất cao và nhận về phản hồi HTTP `429 Too Many Requests` kèm Header `Retry-After: 30`, ứng dụng di động nên xử lý như thế nào cho đúng chuẩn?',
    options: [
      'Lập tức gửi lại Request ngay sau 100 mili-giây để cố gắng chen vào trước các người dùng khác',
      'Xóa Access Token của người dùng và buộc họ đăng ký một tài khoản mới hoàn toàn',
      'Bỏ qua hoàn toàn mã `429` và hiển thị dữ liệu trống như thể không có kết quả tìm kiếm nào',
      'Tôn trọng giới hạn tốc độ (Rate Limit) của máy chủ: tạm dừng gửi lại ít nhất 30 giây theo giá trị `Retry-After`, đồng thời áp dụng debounce/throttle ở phía UI để giảm tần suất gọi API',
    ],
    correctIndex: 3,
    explanation:
      'Mã `429 Too Many Requests` báo hiệu client đã vượt quá hạn mức Rate Limit của API. Nếu kèm Header `Retry-After` (số giây hoặc mốc thời gian HTTP-date), ứng dụng bắt buộc phải chờ tối thiểu khoảng thời gian này trước khi thử lại thay vì tiếp tục spam (có thể bị chặn IP). Về mặt thiết kế UI tìm kiếm, cần kết hợp kỹ thuật `debounce` (chờ người dùng ngừng gõ 300-500ms) để tránh bắn Request theo từng ký tự.',
    theory:
      'HTTP `429 Too Many Requests` yêu cầu client tuân thủ Rate Limit và chờ theo Header `Retry-After` (nếu có), kết hợp giới hạn tần suất gọi ở tầng UI như debounce/caching.',
    examTip:
      '429 = bị giới hạn tốc độ (Rate Limit). Luôn kiểm tra và tôn trọng Header `Retry-After` thay vì retry ngay lập tức!',
  },
  {
    id: 'MAD-API-26',
    topicId: 'MAD-API',
    difficulty: 'hard',
    keywords: ['Retry', 'Timeout', 'Request', 'REST API', 'Endpoint'],
    question:
      'Người dùng bấm "Thanh toán 500.000đ" gửi yêu cầu `POST /api/v1/payments`, nhưng sau 15 giây ứng dụng gặp `SocketTimeoutException` (Read Timeout). Tại sao việc tự động Retry mù quáng Request này cực kỳ nguy hiểm và giải pháp chuẩn công nghiệp để thực hiện Retry an toàn là gì?',
    options: [
      'Vì `SocketTimeoutException` chắc chắn đảm bảo gói tin chưa bao giờ tới được máy chủ nên có thể retry thoải mái mà không cần cơ chế bảo vệ',
      'Vì có khả năng máy chủ ĐÃ nhận và trừ tiền thành công nhưng gói phản hồi bị mất trên đường về; retry mù quáng có thể gây trừ tiền 2 lần (duplicate charge). Giải pháp là gửi kèm Header `Idempotency-Key` (UUID duy nhất cho mỗi giao dịch) để máy chủ chống xử lý trùng lặp',
      'Vì phương thức `POST` chỉ cho phép gửi tối đa 1 lần trong suốt vòng đời cài đặt ứng dụng',
      'Giải pháp chuẩn là đổi Endpoint thanh toán từ `POST` sang `GET` và đưa số thẻ ngân hàng vào Query Parameter để tự động có tính lũy đẳng',
    ],
    correctIndex: 1,
    explanation:
      'Khi xảy ra Read Timeout, client không thể biết chắc server chưa nhận được request hay server đã trừ tiền xong nhưng phản hồi bị rớt mạng trên đường về. Vì `POST` không có tính Idempotent, tự động gửi lại một `POST /payments` mới dễ dẫn đến thu tiền hai lần. Chuẩn công nghiệp (Stripe, ngân hàng, ví điện tử) là sinh một `Idempotency-Key` (UUID) cho mỗi ý định thanh toán và gửi trong Header; nếu client retry cùng khóa đó, server trả lại kết quả của giao dịch đầu tiên mà không trừ tiền lần hai.',
    theory:
      'Không bao giờ tự động Retry các yêu cầu `POST` không lũy đẳng (đặt hàng, thanh toán) khi gặp Read Timeout trừ khi API hỗ trợ cơ chế `Idempotency-Key` để chống xử lý trùng lặp.',
    examTip:
      'Read Timeout ở `POST /payments` = trạng thái không xác định (có thể đã trừ tiền)! Chống trừ tiền 2 lần bằng `Idempotency-Key`.',
  },
  {
    id: 'MAD-API-27',
    topicId: 'MAD-API',
    difficulty: 'hard',
    keywords: ['Deserialization', 'JSON', 'DTO'],
    question:
      'Quan sát lớp Kotlin DTO và JSON trả về từ máy chủ dưới đây. Điều gì khác biệt nghiêm trọng giữa việc giải mã bằng Gson (Reflection của Java) so với kotlinx.serialization / Moshi Kotlin Codegen?',
    codeSnippet: `data class CourseDto(
    val id: Int,
    val title: String // khai báo non-null trong Kotlin
)

// JSON từ server bị thiếu trường "title":
// {"id": 101}`,
    options: [
      'Gson dùng Java Reflection bỏ qua quy tắc null-safety của Kotlin nên vẫn tạo ra `CourseDto` với `title = null` gây `NullPointerException` ngầm sau này; còn `kotlinx.serialization` / Moshi Kotlin phát hiện ngay thiếu trường bắt buộc và báo lỗi ở bước Deserialization',
      'Cả Gson lẫn `kotlinx.serialization` đều tự động điền chuỗi `"Unknown"` cho mọi thuộc tính `String` bị thiếu mà không cần giá trị mặc định',
      'Gson luôn từ chối biên dịch ứng dụng ở thời điểm compile nếu bất kỳ trường nào trong DTO không phải kiểu nullable (`String?`)',
      '`kotlinx.serialization` luôn âm thầm gán `null` cho `val title: String` để ứng dụng không bao giờ ném ngoại lệ ở bất kỳ lớp nào',
    ],
    correctIndex: 0,
    explanation:
      'Gson được viết cho Java và khởi tạo đối tượng bằng cơ chế Unsafe/Reflection nên bỏ qua hoàn toàn constructor và kiểm tra null-safety của Kotlin — kết quả là một biến khai báo non-null (`val title: String`) lại chứa giá trị `null` lúc chạy, phát nổ `NullPointerException` ở nơi xa hoàn toàn với tầng mạng. Ngược lại, `kotlinx.serialization` và Moshi (với Kotlin codegen) tôn trọng null-safety của Kotlin: bắt lỗi ngay tại biên Deserialization (fail-fast) hoặc yêu cầu lập trình viên khai báo `String?` / giá trị mặc định rõ ràng.',
    theory:
      'Các bộ parser nhận thức Kotlin (`kotlinx.serialization`, Moshi Codegen) bảo vệ hệ thống kiểu non-null của Kotlin ngay lúc Deserialization, tránh lỗi `NullPointerException` tiềm ẩn như khi dùng Gson reflection thuần.',
    examTip:
      'Bẫy Kotlin + Gson: Gson có thể nhét `null` vào biến non-null `String` nếu JSON thiếu trường! Hãy khai báo nullable ở DTO hoặc dùng kotlinx.serialization/Moshi.',
  },
  {
    id: 'MAD-API-28',
    topicId: 'MAD-API',
    difficulty: 'hard',
    keywords: ['Retry', 'Status Code', 'Network Error'],
    question:
      'Khi xây dựng bộ Interceptor tự động Retry cho các Request có tính Idempotent (như `GET`), nhóm mã trạng thái HTTP nào sau đây TUYỆT ĐỐI KHÔNG NÊN tự động Retry nguyên trạng vì bản chất lỗi là cố định và gửi lại cùng Request cũng không thể thành công?',
    options: [
      'Các lỗi tạm thời như `503 Service Unavailable`, `502 Bad Gateway`, `408 Request Timeout` và `SocketTimeoutException`',
      'Chỉ duy nhất mã `200 OK` và `201 Created`',
      'Các lỗi mất kết nối thoáng qua khi thiết bị chuyển vùng giữa Wi-Fi và mạng 4G',
      'Các lỗi từ phía client như `400 Bad Request`, `403 Forbidden`, `404 Not Found` và `422 Unprocessable Entity`',
    ],
    correctIndex: 3,
    explanation:
      'Chỉ nên Retry những lỗi mang tính tạm thời (transient failures) như mất kết nối thoáng qua (`IOException`), `408`, `429` (sau khi chờ `Retry-After`), `502`, `503`, `504`. Ngược lại, các lỗi `400`, `403`, `404`, `422` là lỗi xác định (non-transient/permanent client error): gửi lại y hệt Request đó thêm nhiều lần chỉ gây lãng phí pin, băng thông và làm chậm hiển thị lỗi. (Riêng `401` chỉ retry 1 lần sau khi đã làm mới Access Token thành công).',
    theory:
      'Nguyên tắc chọn lọc khi Retry: chỉ thử lại với lỗi tạm thời (transient error: `502`/`503`/`504`/`408`/`429`/lỗi mạng thoáng qua) cho yêu cầu idempotent; tuyệt đối không mù quáng retry lỗi client `400`/`403`/`404`/`422`.',
    examTip:
      'Gửi sai payload (`400`/`422`), sai quyền (`403`), sai URL (`404`) -> gửi lại 100 lần vẫn sai, KHÔNG retry!',
  },
  {
    id: 'MAD-API-29',
    topicId: 'MAD-API',
    difficulty: 'hard',
    keywords: ['Retry', 'Timeout', 'Network Error'],
    question:
      'Quan sát hàm tiện ích Retry viết bằng Kotlin Coroutines dưới đây. Nếu lệnh `block()` liên tục ném `IOException` do mất mạng, tổng số lần `block()` được thực thi là bao nhiêu và thời gian chờ `delay` tăng theo quy luật nào?',
    codeSnippet: `suspend fun <T> retryWithBackoff(
    maxRetries: Int = 3,
    initialDelayMs: Long = 1000L,
    block: suspend () -> T
): T {
    var currentDelay = initialDelayMs
    repeat(maxRetries) { attempt ->
        try {
            return block()
        } catch (e: IOException) {
            val jitter = Random.nextLong(0, 250)
            delay(currentDelay + jitter)
            currentDelay = (currentDelay * 2).coerceAtMost(8000L)
        }
    }
    return block()
}`,
    options: [
      '`block()` chạy đúng 3 lần với thời gian chờ cố định 1000ms mỗi lần và không bao giờ ném ngoại lệ ra ngoài',
      '`block()` chạy tối đa 4 lần (1 lần ban đầu + 3 lần thử lại); khoảng chờ tăng theo hàm mũ (~1s, ~2s, ~4s) có cộng Jitter ngẫu nhiên 0..249ms và bị chặn trần ở 8000ms',
      '`block()` chạy vô hạn cho đến khi thiết bị kết nối lại được Internet và làm đóng băng Main Thread vì `delay` là hàm blocking',
      '`block()` chạy tối đa 2 lần vì vòng lặp `repeat(3)` luôn bỏ qua lần lặp cuối cùng khi gặp `IOException`',
    ],
    correctIndex: 1,
    explanation:
      'Vòng lặp `repeat(3)` chạy 3 lần (attempt 0, 1, 2) với `currentDelay` lần lượt là 1000ms, 2000ms, 4000ms (mỗi lần cộng thêm Jitter ngẫu nhiên từ 0 đến 249ms và chặn trần `coerceAtMost(8000L)`). Nếu cả 3 lần trong vòng lặp đều ném `IOException`, dòng `return block()` cuối cùng thực hiện lần thử thứ 4 (tổng 1 lần đầu + 3 lần retry); nếu lần này vẫn lỗi, ngoại lệ sẽ lan truyền ra ngoài cho tầng gọi xử lý.',
    theory:
      'Một hàm Retry đạt chuẩn trong Coroutines dùng `delay()` (non-blocking), có số lần thử hữu hạn (`maxRetries`), backoff tăng theo cấp số nhân có giới hạn trần (max delay cap) và cộng Jitter.',
    examTip:
      'Đọc kỹ code `repeat(maxRetries)` + `return block()` ở cuối: tổng số lần gọi = `maxRetries + 1` (1 lần chính + `maxRetries` lần thử lại).',
  },
  {
    id: 'MAD-API-30',
    topicId: 'MAD-API',
    difficulty: 'hard',
    keywords: ['Serialization', 'Deserialization', 'JSON', 'DTO'],
    question:
      'Trong một ứng dụng ngân hàng/thương mại điện tử giao tiếp qua JSON REST API, hai cạm bẫy phổ biến khi thiết kế kiểu dữ liệu cho DTO là biểu diễn số tiền bằng `Double`/`Float` và biểu diễn trạng thái đơn hàng bằng `enum` không có giá trị dự phòng. Cách xử lý chuẩn kỹ thuật để tránh lỗi sai lệch tiền và crash app là gì?',
    options: [
      'Dùng `Float` cho số tiền để tiết kiệm bộ nhớ RAM và để ứng dụng crash ngay khi server thêm một giá trị trạng thái mới nhằm ép người dùng cập nhật',
      'Chuyển toàn bộ phản hồi API sang dạng HTML thuần để trình duyệt nội bộ tự hiển thị số tiền và trạng thái',
      'Biểu diễn tiền tệ bằng số nguyên đơn vị nhỏ nhất (như `Long` theo đồng/cent) hoặc chuỗi thập phân kết hợp `BigDecimal`; đồng thời ánh xạ `enum` với giá trị fallback `UNKNOWN` khi gặp chuỗi trạng thái mới từ server',
      'Làm tròn mọi giao dịch tài chính sang kiểu `Int` có dấu 16-bit và bỏ qua hoàn toàn trường trạng thái đơn hàng ở phía ứng dụng di động',
    ],
    correctIndex: 2,
    explanation:
      'Kiểu dấu phẩy động nhị phân (`Float`/`Double`) không biểu diễn chính xác nhiều số thập phân cơ số 10 (ví dụ `0.1 + 0.2 = 0.30000000000000004`), dễ gây lệch số dư tài chính — do đó API chuẩn dùng `Long` tính theo đơn vị nhỏ nhất (minor unit: VND hoặc cents) hoặc chuỗi `"199.99"` chuyển sang `BigDecimal`. Tương tự, nếu server bổ sung trạng thái đơn mới (ví dụ `"PARTIALLY_REFUNDED"`), việc parse trực tiếp vào `enum` cứng sẽ làm crash app cũ; cần khai báo `enum` có nhánh dự phòng `UNKNOWN` (hoặc giữ `String` ở DTO rồi map sang Domain enum có `UNKNOWN`).',
    theory:
      'Không dùng `Float`/`Double` cho tiền tệ (dùng `Long` minor units hoặc chuỗi -> `BigDecimal`) và luôn thiết kế fallback `UNKNOWN` khi Deserialize `enum` để đảm bảo tương thích tiến (forward compatibility).',
    examTip:
      'Hai bẫy Production hay hỏi ở mức nâng cao: Tiền tệ -> tránh `Double/Float`; Enum từ JSON -> luôn có giá trị dự phòng `UNKNOWN`.',
  },
];
