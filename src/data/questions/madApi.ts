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
      'Máy chủ không được phép lưu trữ dữ liệu tài nguyên của người dùng vào cơ sở dữ liệu lâu dài giữa các phiên truy cập',
      'Mỗi HTTP Request phải mang đủ thông tin để xử lý (như token, tham số) vì máy chủ không giữ trạng thái phiên trong RAM giữa các request',
      'Ứng dụng di động không được lưu cache JSON cục bộ mà phải luôn tải dữ liệu mới hoàn toàn từ máy chủ ở mọi màn hình',
      'Client và máy chủ phải duy trì một kết nối WebSocket mở liên tục để đồng bộ ngữ cảnh người dùng mà không cần gửi lại Header',
    ],
    correctIndex: 1,
    hint: 'Hãy nghĩ đến cách một Load Balancer có thể chuyển hai request liên tiếp của cùng một người dùng tới hai máy chủ backend hoàn toàn khác nhau.',
    explanation:
      'Stateless trong REST có nghĩa là máy chủ không lưu ngữ cảnh phiên làm việc (session state) của từng client trong bộ nhớ giữa các request liên tiếp; thay vào đó mỗi HTTP Request đều tự mang đủ thông tin như Authorization header và tham số tài nguyên. Nguyên tắc này không cấm máy chủ lưu dữ liệu tài nguyên vào database hay cấm client dùng HTTP cache, và cũng hoàn toàn khác với mô hình stateful socket.',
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
      'GET /api/v1/fetchOrderDetail/42',
      'PUT /api/v1/orders/read/42',
      'GET /api/v1/orders/42',
    ],
    correctIndex: 3,
    hint: 'Trong thiết kế RESTful, phần URL nên biểu diễn danh từ chỉ tài nguyên hay động từ chỉ thao tác, và phương thức HTTP nào dành cho việc đọc?',
    explanation:
      'Trong thiết kế RESTful, URI Endpoint biểu diễn danh từ số nhiều chỉ tài nguyên (`/orders/42`), còn hành động được diễn tả bằng phương thức HTTP chuẩn (`GET` để đọc, `POST` để tạo, `PUT`/`PATCH` để cập nhật, `DELETE` để xóa). Việc đưa động từ như `getOrderById`, `fetchOrderDetail`, `read` vào URL hay dùng `POST`/`PUT` chỉ để đọc chi tiết đều vi phạm quy ước REST.',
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
      '`PUT` thay thế toàn bộ tài nguyên bằng payload gửi lên, còn `PATCH` chỉ cập nhật một phần các trường được gửi',
      '`PUT` dùng để chỉnh sửa một vài trường lẻ trên bản ghi sẵn có, còn `PATCH` dùng để ghi đè toàn bộ tài nguyên bằng bản mới',
      '`PUT` luôn không có tính lũy đẳng như `POST`, còn `PATCH` là phương thức an toàn (Safe) không làm thay đổi dữ liệu trên máy chủ',
      '`PUT` bắt buộc truyền toàn bộ trường cần sửa qua Query Parameter, còn `PATCH` là phương thức duy nhất cho phép mang JSON Request Body',
    ],
    correctIndex: 0,
    hint: 'Hãy đối chiếu nghĩa đen tiếng Anh của hai động từ: "đặt lại toàn bộ" (replace) so với "vá một phần nhỏ" (partial update).',
    explanation:
      'Theo đặc tả HTTP/REST, `PUT` có ngữ nghĩa thay thế toàn bộ đại diện của tài nguyên (full replacement) — nếu bỏ sót trường nào trong payload, trường đó có thể bị ghi đè thành null/mặc định. Ngược lại, `PATCH` dùng cho cập nhật cục bộ (partial update), chỉ gửi các trường cần thay đổi như `{"phone": "0912345678"}`. Cả `PUT` và `PATCH` đều mang Request Body và đều không phải phương thức Safe.',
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
    hint: 'Hãy nhớ vị trí của các mã quen thuộc như 400 Bad Request, 401 Unauthorized và 404 Not Found trong bảng phân nhóm HTTP.',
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
      'Tên khóa (key) trong JSON object có thể bọc bằng dấu nháy đơn hoặc bỏ dấu ngoặc kép giống cú pháp object literal trong JavaScript',
      'JSON chuẩn hỗ trợ sẵn kiểu dữ liệu `Date` nguyên bản, chú thích dòng `//` và cho phép dấu phẩy dư (trailing comma) ở cuối mảng',
      'JSON là định dạng tuần tự hóa nhị phân nén sẵn (binary format) tương tự Protocol Buffers nên không thể đọc trực tiếp dạng văn bản',
      'JSON là định dạng văn bản gọn nhẹ; mọi key và chuỗi bắt buộc bọc trong dấu ngoặc kép (`"`) với 6 kiểu: string, number, boolean, null, object, array',
    ],
    correctIndex: 3,
    hint: 'Dù lấy cảm hứng từ JavaScript, đặc tả RFC 8259 của JSON chặt chẽ hơn nhiều về dấu ngoặc, kiểu dữ liệu nguyên bản và comment.',
    explanation:
      'JSON (JavaScript Object Notation) theo chuẩn RFC 8259 là định dạng văn bản mở, độc lập ngôn ngữ; tên key và chuỗi bắt buộc bọc bằng dấu ngoặc kép `"..."`, không cho phép comment hay trailing comma, và chỉ có 6 kiểu giá trị chuẩn (string, number, boolean, null, object, array — ngày tháng thường được biểu diễn dưới dạng chuỗi ISO-8601 hoặc timestamp số). Khác với Protocol Buffers, JSON không phải định dạng nhị phân.',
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
      'Serialization là phân tích chuỗi JSON từ phản hồi server thành đối tượng Kotlin/Swift; Deserialization là xuất đối tượng ra chuỗi JSON',
      'Serialization là chuyển đối tượng trong bộ nhớ (object/DTO) thành chuỗi JSON/byte để gửi đi; Deserialization là phân tích chuỗi JSON/byte thành đối tượng',
      'Serialization là thực thi tuần tự từng HTTP Request theo hàng đợi đồng bộ; Deserialization là gửi song song nhiều Request bất đồng bộ cùng lúc',
      'Serialization là nén payload JSON bằng thuật toán GZIP trước khi truyền qua HTTP; Deserialization là giải nén dữ liệu ở phía máy khách',
    ],
    correctIndex: 1,
    hint: 'Hãy xác định đúng chiều chuyển đổi giữa "đối tượng trong bộ nhớ ứng dụng" và "chuỗi JSON/byte truyền qua mạng" của từng thuật ngữ.',
    explanation:
      'Serialization (tuần tự hóa) chuyển một đối tượng cấu trúc trong bộ nhớ (như Kotlin data class hoặc Swift struct) sang định dạng truyền tải như chuỗi JSON để đặt vào HTTP Request Body. Ngược lại, Deserialization (giải tuần tự hóa / parsing) biến chuỗi JSON từ HTTP Response thành đối tượng DTO có kiểu tĩnh trong ứng dụng. Hai khái niệm này không liên quan đến thứ tự thực thi request hay nén GZIP.',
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
      '`Content-Type` báo định dạng của Request Body client đang gửi lên, còn `Accept` báo định dạng Response client mong muốn nhận về',
      '`Content-Type` báo định dạng Response client muốn server trả về, còn `Accept` báo định dạng của Request Body gửi lên',
      '`Content-Type` quy định kiểu mã hóa TLS cho toàn bộ kết nối HTTP, còn `Accept` liệt kê danh sách mã trạng thái 2xx mà client chấp nhận',
      'Hai header này có cùng chức năng mô tả Request Body, nhưng `Content-Type` dùng cho HTTP/1.1 còn `Accept` thay thế nó trong HTTP/2',
    ],
    correctIndex: 0,
    hint: 'Chú ý hướng truyền dữ liệu: một header mô tả nội dung đi kèm ngay trong thân yêu cầu hiện tại, header kia thương lượng định dạng phản hồi.',
    explanation:
      '`Content-Type` mô tả kiểu MIME của phần thân (payload) đang được truyền đi trong thông điệp hiện tại (ví dụ client gửi JSON body cho POST/PUT). Trong khi đó, `Accept` là cơ chế Content Negotiation báo cho server biết client có thể hiểu và mong nhận định dạng nào ở phần Response (ví dụ JSON thay vì XML/HTML). Đảo ngược hai vai trò này là nhầm lẫn rất phổ biến khi cấu hình HTTP Client.',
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
      'Lớp chứa toàn bộ quy tắc nghiệp vụ cốt lõi và thuật toán tính toán độc lập với định dạng dữ liệu của máy chủ',
      'Lớp trạng thái UI dùng trong ViewModel để gom nhóm cờ loading, thông báo lỗi và dữ liệu hiển thị cho một màn hình',
      'Đối tượng dữ liệu thuần khớp cấu trúc JSON của API để Serialize/Deserialize, tách khỏi Domain và UI Model',
      'Lớp Repository kết hợp dữ liệu từ REST API với cơ sở dữ liệu cục bộ Room nhằm cung cấp nguồn dữ liệu duy nhất',
    ],
    correctIndex: 2,
    hint: 'Hãy phân biệt các mô hình theo từng tầng kiến trúc: lớp nào bám sát nhất hợp đồng trường JSON nhận về từ mạng?',
    explanation:
      'DTO (Data Transfer Object) là các lớp dữ liệu gọn nhẹ phản ánh đúng hợp đồng (schema) của dữ liệu truyền qua mạng (thường có tên trường dạng snake_case hoặc các trường nullable theo API). DTO tách biệt khỏi Domain Model (chứa mô hình nghiệp vụ sạch), UI State (chứa trạng thái hiển thị của màn hình) và Repository (điều phối nguồn dữ liệu mạng/cục bộ).',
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
      '`201` báo yêu cầu đã được tiếp nhận vào hàng đợi xử lý nền (như `202`), còn `204` báo tài nguyên yêu cầu không tồn tại trên máy chủ',
      '`201` xác nhận tài nguyên mới đã được tạo thành công (thường sau `POST`), còn `204` xác nhận thành công nhưng Response không có Body',
      '`201` xác nhận dữ liệu chưa thay đổi nên dùng lại cache cục bộ, còn `204` xác nhận thao tác thành công và luôn kèm JSON thống kê ở Body',
      '`201` báo tạo tài nguyên thành công nhưng bắt buộc không trả Body, còn `204` báo lỗi client gửi Request Body trống khi gọi `PUT` hoặc `DELETE`',
    ],
    correctIndex: 1,
    hint: 'Cả hai đều nằm trong nhóm 2xx (thành công), nhưng một mã gắn với việc tạo tài nguyên mới còn mã kia đặc biệt lưu ý về phần thân phản hồi.',
    explanation:
      'Cả `201` và `204` đều thuộc nhóm thành công 2xx: `201 Created` cho biết server đã tạo thành công một tài nguyên mới (thường kèm header `Location` hoặc JSON bản ghi vừa tạo), còn `204 No Content` cho biết server đã xử lý thành công (thường sau `DELETE` hoặc `PUT`) nhưng chủ động không trả về Response Body. Đừng nhầm với `202 Accepted` (xử lý nền), `304 Not Modified` (dùng cache) hay `404 Not Found`.',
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
      'Để tăng tốc độ truyền tải gói tin TCP và tự động chuyển đổi linh hoạt sang đường truyền mạng nhanh hơn giữa Wi-Fi với 4G/5G',
      'Để tự động thử gửi lại các yêu cầu thất bại với số lần không giới hạn cho đến khi máy chủ trả về mã trạng thái 200 OK',
      'Để buộc máy chủ ưu tiên xử lý các yêu cầu từ thiết bị di động trước các yêu cầu đến từ trình duyệt web thông thường',
      'Để ngăn kết nối treo vô thời hạn khi mạng yếu hoặc server không phản hồi, giúp giải phóng tài nguyên và báo lỗi kịp thời',
    ],
    correctIndex: 3,
    hint: 'Hãy nghĩ đến trải nghiệm vòng xoay Loading và socket mở trên điện thoại khi người dùng bước vào thang máy hoặc máy chủ bị treo.',
    explanation:
      'Mạng di động thường xuyên chập chờn (vào thang máy, chuyển vùng Wi-Fi/4G, mất gói tin). Nếu không đặt Timeout hợp lý, request có thể treo mãi mãi khiến vòng xoay loading quay vô tận, chiếm dụng socket/pin và làm hỏng trải nghiệm người dùng. Timeout giới hạn thời gian chờ để ném lỗi mạng kiểm soát được và hiển thị nút thử lại, chứ không làm tăng băng thông hay ép server ưu tiên xử lý.',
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
      'Path là `/api/v1/orders`, `notify=true` là Query Parameter, `Authorization` và `Content-Type` là Headers, còn chuỗi JSON cuối là Request Body',
      'Path là `/api/v1/orders?notify=true`, `Host` là Base Response Header, còn `Authorization` là tham số xác thực nằm trong phần Request Body',
      '`notify=true` là Path Parameter, `productId` và `quantity` là Query Parameters, còn `Content-Type` là dòng trạng thái phản hồi từ máy chủ',
      'Request này sai cú pháp chuẩn HTTP/1.1 vì phương thức `POST` không được phép kết hợp đồng thời cả Query Parameter trên URL lẫn phần JSON Request Body',
    ],
    correctIndex: 0,
    hint: 'Hãy phân tách thông điệp HTTP theo 3 khối cấu trúc chuẩn: dòng Request Line đầu tiên, các dòng cặp `Key: Value`, và phần dữ liệu sau dòng trống.',
    explanation:
      'Cấu trúc một HTTP Request gồm 3 phần rõ rệt: Request Line (`POST /api/v1/orders?notify=true HTTP/1.1` chứa Method, Path và Query Parameter sau dấu `?`), các dòng Headers (`Host`, `Authorization`, `Content-Type`), một dòng trống phân tách, và phần Request Body (`{"productId": 105, "quantity": 2}`). Chuẩn HTTP hoàn toàn cho phép `POST` sử dụng đồng thời Query Parameter và JSON Body.',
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
      '`401` báo người dùng đã đăng nhập thành công nhưng thiếu quyền truy cập tài nguyên, còn `403` báo yêu cầu thiếu token xác thực hoặc token đã hết hạn',
      '`401` báo đường dẫn tài nguyên không tồn tại với người dùng hiện tại, còn `403` báo máy chủ đang quá tải tạm thời nên từ chối phục vụ yêu cầu',
      '`401` báo thiếu hoặc sai/hết hạn thông tin xác thực danh tính (Authentication), còn `403` báo đã xác thực danh tính nhưng tài khoản không đủ quyền (Authorization)',
      'Cả `401` và `403` đều báo lỗi hết hạn phiên đăng nhập, nhưng `401` dành cho REST API dùng JSON còn `403` dành riêng cho trang web truyền thống',
    ],
    correctIndex: 2,
    hint: 'Tách bạch hai câu hỏi bảo mật khác nhau: "Bạn là ai?" (Authentication) và "Bạn có quyền truy cập tài nguyên này không?" (Authorization).',
    explanation:
      'Dù tên tiếng Anh lịch sử của `401` là "Unauthorized", ngữ nghĩa chuẩn RFC của `401` là "Unauthenticated" (chưa đăng nhập, thiếu token hoặc Access Token hết hạn — client nên thử refresh token hoặc chuyển sang màn hình Login). Ngược lại, `403 Forbidden` nghĩa là server đã biết danh tính nhưng tài khoản bị cấm truy cập tài nguyên đó (Authorization — ví dụ User thường gọi API của Admin, đăng nhập lại cũng không giải quyết được).',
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
      '403 Forbidden',
      '304 Not Modified',
    ],
    correctIndex: 1,
    hint: 'Đây không phải lỗi thiếu đường dẫn hay thiếu quyền mà là sự va chạm với trạng thái duy nhất hiện có của tài nguyên trên máy chủ.',
    explanation:
      '`409 Conflict` được thiết kế riêng cho các xung đột với trạng thái hiện tại của tài nguyên trên máy chủ (như đăng ký trùng email/username, xung đột phiên bản chỉnh sửa đồng thời). Trong khi đó `404` là không tìm thấy tài nguyên, `403` là không đủ quyền truy cập, còn `304` dùng cho cache có điều kiện.',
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
      'https://api.store.vn/v2/products/99/VND',
      'https://api.store.vn/v2/products/99?currency=VND',
    ],
    correctIndex: 3,
    hint: 'Phân biệt cách Retrofit xử lý hai annotation: `@Path` thế chỗ trực tiếp vào `{placeholder}`, còn `@Query` nối cặp `key=value` ở cuối URL.',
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
      'Đánh dấu thuộc tính `fullName` là trường tùy chọn (optional) để bộ giải mã không ném ngoại lệ khi chuỗi JSON thiếu khóa đó',
      'Chỉ định tên cột tương ứng khi lưu trực tiếp đối tượng `UserDto` xuống bảng cơ sở dữ liệu cục bộ Room SQLite',
      'Ánh xạ khóa JSON `snake_case` `"full_name"` với thuộc tính Kotlin `camelCase` `fullName` khi Serialize và Deserialize',
      'Loại trừ thuộc tính `fullName` khỏi quá trình tuần tự hóa giống `@Transient` để không gửi trường này lên máy chủ',
    ],
    correctIndex: 2,
    hint: 'Hãy so sánh tên khóa thường gặp trong JSON trả về từ backend (`snake_case`) với quy ước đặt tên biến trong Kotlin (`camelCase`).',
    explanation:
      'API backend thường đặt tên khóa JSON theo quy ước `snake_case` (`full_name`, `created_at`), trong khi quy ước đặt tên biến của Kotlin/Swift/Java là `camelCase` (`fullName`, `createdAt`). Annotation `@SerialName` (tương đương `@SerializedName` trong Gson, `@Json` trong Moshi, `CodingKeys` trong Swift Codable) ánh xạ chính xác hai tên gọi này ở cả chiều Serialize lẫn Deserialize. Để bỏ qua trường cần dùng `@Transient`, còn đặt tên cột Room là `@ColumnInfo`.',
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
      'Cô lập thay đổi schema backend (đổi tên, cấu trúc lồng, nullable) ở tầng Data, giữ tầng nghiệp vụ và UI ổn định',
      'Bắt buộc về mặt kỹ thuật vì Jetpack Compose và ViewModel không thể quan sát dữ liệu chứa annotation `@Serializable` của thư viện mạng',
      'Tối ưu trực tiếp hiệu năng mạng bằng cách tự động loại bỏ các trường thừa trước khi máy chủ gửi payload JSON qua đường truyền 4G',
      'Thay thế hoàn toàn việc viết unit test cho tầng Data vì mọi đối tượng sau khi đi qua hàm `toDomain()` đều tự động được xác thực hợp lệ',
    ],
    correctIndex: 0,
    hint: 'Hãy tưởng tượng backend đột ngột đổi tên trường hoặc lồng thêm một object JSON mới: bao nhiêu màn hình sẽ bị ảnh hưởng nếu UI dùng trực tiếp DTO?',
    explanation:
      'Hợp đồng API có thể thay đổi (đổi tên khóa, trả về null cho trường thiếu, lồng đối tượng sâu hoặc dùng chuỗi ngày ISO thô). Khi tách DTO khỏi Domain Model và ánh xạ qua mapper `toDomain()`, mọi thay đổi của backend được cô lập ở Data Layer, giữ Domain/UI sạch và ổn định. Compose/ViewModel không cấm lớp có `@Serializable`, và việc map ở client không làm giảm dung lượng gói tin server gửi về.',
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
      'Mặc định thư viện tự bỏ qua mọi trường thừa và chỉ điền `id`, `name`; bật `ignoreUnknownKeys = true` chỉ nhằm tăng tốc độ phân tích chuỗi JSON',
      'Mặc định thư viện tự động lưu các trường lạ vào một bản đồ ẩn trong `UserDto`; bật `ignoreUnknownKeys = true` dùng để tắt việc lưu thừa vào RAM',
      'Bật `ignoreUnknownKeys = true` sẽ bỏ qua cả những trường bắt buộc bị thiếu trong JSON và tự động điền giá trị mặc định cho mọi thuộc tính non-null',
      'Mặc định `kotlinx.serialization` ném `SerializationException` khi gặp khóa lạ; bật `ignoreUnknownKeys = true` giúp bỏ qua an toàn để đảm bảo tương thích tiến',
    ],
    correctIndex: 3,
    hint: 'Hãy nhớ thái độ mặc định của `kotlinx.serialization` khi gặp một key JSON không tồn tại trong lớp DTO: nó bỏ qua im lặng hay báo lỗi chặt chẽ?',
    explanation:
      'Khác với Gson (mặc định bỏ qua khóa lạ), `kotlinx.serialization` có chế độ mặc định nghiêm ngặt: gặp khóa JSON không khai báo trong DTO sẽ ném `SerializationException`, dễ làm crash toàn bộ bản app cũ khi backend thêm trường mới. Cấu hình `ignoreUnknownKeys = true` giúp parser bỏ qua an toàn các khóa lạ (forward compatibility), còn xử lý trường bị thiếu hoặc null cần dùng giá trị mặc định và `coerceInputValues = true`.',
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
      '`GET` và `PUT` vừa Safe vừa Idempotent; `DELETE` không Safe và không Idempotent; `POST` là Idempotent nhưng không Safe',
      '`GET` vừa Safe vừa Idempotent; `PUT` và `DELETE` là Idempotent nhưng không Safe; `POST` không Safe và không Idempotent',
      '`GET` là Safe nhưng không Idempotent; `PUT`, `POST` và `DELETE` đều là Idempotent miễn là truyền qua kết nối HTTPS',
      '`GET` và `DELETE` là Safe và Idempotent; `PUT` và `POST` đều không Safe và không Idempotent vì đều mang Request Body',
    ],
    correctIndex: 1,
    hint: 'Xét từng phương thức: chỉ đọc dữ liệu là Safe; gửi lặp lại nhiều lần y hệt nhau mà trạng thái cuối trên server không đổi là Idempotent.',
    explanation:
      'Theo RFC 9110: `GET` chỉ đọc dữ liệu nên vừa Safe vừa Idempotent. `PUT` (ghi đè toàn bộ tài nguyên bằng cùng giá trị) và `DELETE` (xóa cùng một tài nguyên nhiều lần vẫn để lại trạng thái là tài nguyên đó đã bị xóa) đều có tính Idempotent nhưng làm thay đổi trạng thái server nên không Safe. `POST` (ví dụ tạo đơn hàng mới) mỗi lần gọi có thể sinh thêm một bản ghi mới nên không Safe và không Idempotent.',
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
      'Tổng thời gian tối đa cho trọn vẹn cả vòng đời cuộc gọi API, bao gồm phân giải DNS, bắt tay TLS, gửi request và nhận xong toàn bộ response',
      'Thời gian tối đa để thiết lập kết nối TCP và bắt tay bảo mật TLS ban đầu giữa thiết bị di động với máy chủ đích',
      'Thời gian chờ tối đa giữa hai gói dữ liệu liên tiếp khi client đang đọc Response trả về từ máy chủ sau khi đã kết nối',
      'Thời gian tối đa để client đẩy hết các gói tin của Request Body (như tệp ảnh upload) lên đường truyền mạng gửi tới máy chủ',
    ],
    correctIndex: 2,
    hint: 'Phân biệt bốn mốc thời gian trong OkHttp: `callTimeout` (trọn cuộc gọi), `connectTimeout` (bắt tay), `writeTimeout` (gửi lên) và `readTimeout` (đọc về).',
    explanation:
      '`connectTimeout` giới hạn thời gian thiết lập kết nối TCP/TLS ban đầu tới server; `writeTimeout` giới hạn khoảng chờ khi ghi dữ liệu Request gửi lên server (quan trọng khi upload file); `callTimeout` giới hạn tổng thời gian trọn cuộc gọi; còn `readTimeout` giới hạn khoảng chờ giữa các lần đọc dữ liệu Response từ server (thường kích hoạt khi server xử lý truy vấn quá chậm hoặc treo sau khi đã nhận request).',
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
      'Máy chủ tạm thời không thể phục vụ yêu cầu do đang quá tải lưu lượng hoặc bảo trì theo lịch',
      'Máy chủ gặp ngoại lệ lập trình chưa được bắt (như NullPointerException) bên trong mã nguồn xử lý nghiệp vụ',
      'Cổng API Gateway hoặc Reverse Proxy không nhận được phản hồi hợp lệ từ dịch vụ microservice phía sau',
      'Thiết bị di động gửi vượt quá hạn mức số lượng request cho phép mỗi phút theo chính sách Rate Limit của hệ thống',
    ],
    correctIndex: 0,
    hint: 'Hãy đối chiếu từng mã lỗi: lỗi bug nội bộ là 500, lỗi cổng trung gian là 502, lỗi vượt giới hạn tần suất client là 429; vậy 503 dành cho tình huống nào?',
    explanation:
      '`503 Service Unavailable` cho biết máy chủ hiện tạm thời không sẵn sàng do quá tải (overload) hoặc bảo trì (maintenance) và thường sẽ hồi phục sau một khoảng thời gian (đôi khi kèm header `Retry-After`). Trong khi đó `500` là lỗi ngoại lệ nội bộ trong mã backend, `502 Bad Gateway` xảy ra khi cổng trung gian nhận phản hồi không hợp lệ từ upstream, còn vượt hạn mức gọi API từ client là `429 Too Many Requests`.',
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
      '`HttpException` chỉ xảy ra với lỗi 5xx từ phía máy chủ, còn mọi mã lỗi 4xx từ phía client (như 401, 404) đều được Retrofit bọc thành `IOException`',
      '`IOException` xảy ra khi thiết bị gặp lỗi phân tích cú pháp JSON sai kiểu dữ liệu, còn `HttpException` xảy ra khi đường truyền mạng bị rớt hoặc hết timeout',
      '`HttpException` chỉ xuất hiện khi hàm API khai báo kiểu trả về là `Response<ProductDto>`, còn khi trả trực tiếp DTO thì mọi lỗi đều đi vào `IOException`',
      '`HttpException` xảy ra khi đã nhận phản hồi HTTP nhưng có Status Code lỗi (4xx/5xx), còn `IOException` xảy ra ở tầng kết nối/timeout khi chưa nhận phản hồi hoàn chỉnh',
    ],
    correctIndex: 3,
    hint: 'Hãy phân biệt hai giai đoạn: chưa kết nối được / đứt mạng giữa chừng (tầng I/O) với việc đã giao tiếp xong và nhận được mã trạng thái HTTP không thuộc 2xx.',
    explanation:
      'Khi dùng Retrofit `suspend` function trả trực tiếp kiểu DTO (không bọc `Response<T>`), nếu máy chủ phản hồi mã ngoài dải 2xx (cả 4xx lẫn 5xx), Retrofit ném `HttpException` kèm `e.code()`. Ngược lại, nếu thiết bị mất mạng (`UnknownHostException`, `ConnectException`) hoặc hết thời gian chờ (`SocketTimeoutException`), tất cả đều kế thừa `IOException` vì chưa có phản hồi HTTP hoàn chỉnh. (Lỗi parse JSON thường là `SerializationException` hoặc `JsonDataException`).',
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
      'Hiển thị nguyên văn thông điệp `UnknownHostException` cùng tên miền đích lên hộp thoại để người dùng chụp ảnh gửi bộ phận hỗ trợ nhanh hơn',
      'Ánh xạ lỗi kỹ thuật thành thông báo thân thiện (như "Không có kết nối mạng") kèm nút "Thử lại", đồng thời ghi chi tiết lỗi vào hệ thống giám sát',
      'Giữ nguyên trạng thái Loading và tự chạy vòng lặp gọi lại API mỗi giây cho đến khi thiết bị tự khôi phục sóng 4G hoặc Wi-Fi',
      'Tự động đăng xuất tài khoản người dùng về màn hình đăng nhập và xóa cache cục bộ để đảm bảo dữ liệu giao dịch không bị hiển thị lệch',
    ],
    correctIndex: 1,
    hint: 'Hãy cân nhắc hai tiêu chí: người dùng cuối cần biết hành động tiếp theo gì, và ứng dụng có nên để lộ chi tiết ngoại lệ hay tên miền hạ tầng trên UI không?',
    explanation:
      'Người dùng phổ thông không hiểu stack trace hay tên lớp ngoại lệ như `UnknownHostException`, và việc để lộ thông tin hạ tầng (tên host nội bộ, đường dẫn API) còn tiềm ẩn rủi ro bảo mật. Ứng dụng cần tách lớp ánh xạ lỗi (Error Mapper) để hiển thị thông điệp rõ ràng kèm nút "Thử lại" (hoặc hiển thị cache offline có gắn nhãn), đồng thời ghi chi tiết kỹ thuật vào Log/Crashlytics thay vì treo Loading vô tận hay đăng xuất người dùng.',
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
      'Server bỏ qua phần Response Body vì dữ liệu chưa đổi, giúp tiết kiệm dung lượng mạng, giảm độ trễ và đỡ tốn pin parse JSON',
      'Server chỉ gửi lại duy nhất các trường JSON vừa thay đổi dạng bản vá (delta patch) để client hợp nhất với cache',
      'Client được phép tắt kiểm tra chứng chỉ TLS và bỏ qua Header xác thực `Authorization` cho các lần gọi cùng Endpoint tiếp theo',
      'OkHttp tự động lưu dữ liệu từ bộ nhớ RAM xuống cơ sở dữ liệu Room mà không cần viết thêm tầng lưu trữ hay mapper chuyển đổi',
    ],
    correctIndex: 0,
    hint: 'Hãy xem phần thân phản hồi (Response Body) của mã `304 Not Modified` có chứa dữ liệu JSON đầy đủ hay hoàn toàn trống.',
    explanation:
      'Cơ chế Conditional GET bằng cặp Header `ETag` (từ server) và `If-None-Match` (từ client) cho phép server kiểm tra xem tài nguyên có thay đổi kể từ lần tải trước hay không. Nếu không đổi, server trả về `304 Not Modified` với phần Body hoàn toàn rỗng (không phải delta patch), giúp client tái sử dụng dữ liệu cache cục bộ mà không tốn băng thông tải lại hay CPU parse JSON. Nó không làm giảm yêu cầu xác thực hay TLS.',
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
      'Xảy ra tắc nghẽn cục bộ ở từng thiết bị do cạn bộ nhớ đệm socket; chỉ cần tăng `readTimeout` lên 60 giây và giữ nguyên chu kỳ thử lại cố định 1 giây',
      'Xảy ra lỗi xung đột phiên đăng nhập hàng loạt; cách khắc phục chuẩn là buộc mọi thiết bị làm mới Access Token rồi đồng loạt gửi lại cùng một mốc thời gian',
      'Xảy ra bão thử lại (Retry Storm / Thundering Herd) làm máy chủ sập nặng hơn; cần dùng Exponential Backoff kết hợp Jitter và giới hạn số lần thử lại',
      'Xảy ra rò rỉ băng thông ở tầng DNS; chỉ cần áp dụng khoảng chờ tăng tuyến tính cố định (1s, 2s, 3s) giống nhau trên mọi máy mà không cần yếu tố ngẫu nhiên',
    ],
    correctIndex: 2,
    hint: 'Hãy hình dung hàng trăm nghìn máy cùng bắn request vào đúng cùng một giây (1s, 2s, 4s...): cần kỹ thuật gì để vừa giãn nhịp vừa làm lệch pha chúng?',
    explanation:
      'Khi server đang quá tải, việc hàng loạt client thử lại liên tục hoặc cùng đồng bộ vào cùng một mốc thời gian (dù cố định hay tăng đều không có ngẫu nhiên) tạo ra các đợt sóng lưu lượng dồn dập (Thundering Herd / Retry Storm) khiến server không thể hồi phục. Giải pháp chuẩn là Exponential Backoff (giãn thời gian chờ theo hàm mũ) kết hợp Jitter (độ trễ ngẫu nhiên để phân tán các client) và luôn có giới hạn số lần thử tối đa.',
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
      'Lập tức kích hoạt cơ chế làm mới Access Token rồi gửi lại ngay yêu cầu tìm kiếm sau 200 mili-giây để vượt qua giới hạn phiên cũ',
      'Thực hiện Exponential Backoff bắt đầu từ 500 mili-giây và bỏ qua giá trị `Retry-After` vì đó chỉ là thông tin thống kê tham khảo',
      'Chuyển sang gửi song song nhiều yêu cầu tới các Endpoint dự phòng khác nhau để chia nhỏ lưu lượng tìm kiếm trên cùng thiết bị',
      'Tôn trọng Rate Limit: tạm dừng gửi lại ít nhất 30 giây theo `Retry-After` và áp dụng debounce/throttle ở UI để giảm tần suất gọi',
    ],
    correctIndex: 3,
    hint: 'Máy chủ đã chỉ rõ lý do chặn tạm thời và khoảng thời gian cụ thể cần chờ qua Header — phía client nên phản ứng và tối ưu ô tìm kiếm ra sao?',
    explanation:
      'Mã `429 Too Many Requests` báo hiệu client đã vượt quá hạn mức Rate Limit của API (không phải lỗi hết hạn token như `401`). Khi phản hồi kèm Header `Retry-After: 30`, ứng dụng bắt buộc chờ tối thiểu 30 giây trước khi thử lại thay vì tiếp tục spam bằng backoff ngắn hay gọi song song. Về thiết kế UI tìm kiếm, cần kết hợp kỹ thuật `debounce` (chờ người dùng ngừng gõ 300–500ms) để tránh bắn Request theo từng ký tự.',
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
      'Vì `SocketTimeoutException` chứng tỏ gói tin bị rớt ngay lúc kết nối TCP nên không cần khóa bảo vệ, chỉ cần tăng `connectTimeout` rồi tự động gửi lại `POST` mới',
      'Vì server có thể đã trừ tiền xong nhưng phản hồi bị mất trên đường về, retry mù quáng dễ trừ tiền 2 lần; cần gửi kèm `Idempotency-Key` (UUID) để chống trùng',
      'Vì `POST` chỉ không an toàn khi thiếu HTTPS; giải pháp chuẩn là bật chứng chỉ TLS pinning và lưu bản sao yêu cầu thanh toán vào cache HTTP cục bộ',
      'Vì `POST` không lũy đẳng nên giải pháp chuẩn công nghiệp là đổi Endpoint thanh toán sang phương thức `GET` kèm mã giao dịch trên Query Parameter để retry tự do',
    ],
    correctIndex: 1,
    hint: 'Khi gặp Read Timeout, client có biết chắc server chưa nhận được yêu cầu, hay server đã xử lý xong nhưng gói phản hồi bị rơi mất trên đường về?',
    explanation:
      'Khi xảy ra Read Timeout (`SocketTimeoutException`), kết nối đã thiết lập và request có thể đã tới server: client không biết server chưa xử lý hay đã trừ tiền xong nhưng phản hồi bị rớt mạng. Vì `POST` không có tính Idempotent, retry mù quáng dễ dẫn đến thu tiền hai lần (duplicate charge). Chuẩn công nghiệp là sinh một `Idempotency-Key` (UUID) cho mỗi ý định thanh toán gửi qua Header; khi retry cùng khóa đó, server trả lại kết quả giao dịch ban đầu thay vì trừ tiền lần hai.',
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
      'Gson dùng Java Reflection bỏ qua null-safety của Kotlin nên gán `title = null` gây NPE ngầm sau này; `kotlinx.serialization`/Moshi báo lỗi ngay lúc Deserialize',
      'Cả Gson lẫn `kotlinx.serialization` đều tự động điền chuỗi rỗng `""` cho thuộc tính `String` non-null bị thiếu để bảo đảm ứng dụng không bị crash lúc chạy',
      'Gson phát hiện sớm và ném ngay ngoại lệ `JsonParseException` tại tầng mạng, còn `kotlinx.serialization` âm thầm gán `null` để giữ tương thích ngược với API cũ',
      'Gson không hỗ trợ giải mã `data class` của Kotlin nên gây lỗi ngay lúc biên dịch, trong khi Moshi Kotlin Codegen buộc mọi trường DTO phải khai báo nullable',
    ],
    correctIndex: 0,
    hint: 'Gson được thiết kế cho Java và khởi tạo đối tượng bằng Reflection/Unsafe mà không hiểu quy tắc null-safety ở tầng biên dịch của Kotlin.',
    explanation:
      'Gson được viết cho Java và khởi tạo đối tượng bằng cơ chế Unsafe/Reflection nên bỏ qua hoàn toàn constructor và kiểm tra null-safety của Kotlin — kết quả là một biến khai báo non-null (`val title: String`) lại chứa giá trị `null` lúc chạy, phát nổ `NullPointerException` ở nơi xa hoàn toàn với tầng mạng. Ngược lại, `kotlinx.serialization` và Moshi (với Kotlin codegen) tôn trọng null-safety của Kotlin: bắt lỗi ngay tại biên Deserialization (fail-fast) hoặc yêu cầu khai báo `String?` / giá trị mặc định.',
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
      'Các lỗi tạm thời ở phía máy chủ và cổng trung gian như `502 Bad Gateway`, `503 Service Unavailable`, `504 Gateway Timeout`',
      'Các lỗi kết nối thoáng qua như `SocketTimeoutException`, `408 Request Timeout` và rớt sóng khi chuyển vùng giữa Wi-Fi với 4G',
      'Mã `429 Too Many Requests` khi máy chủ có đính kèm Header `Retry-After` chỉ định khoảng thời gian chờ hợp lệ trước khi gọi lại',
      'Các lỗi cố định từ phía client như `400 Bad Request`, `403 Forbidden`, `404 Not Found` và `422 Unprocessable Entity`',
    ],
    correctIndex: 3,
    hint: 'Hãy phân biệt "lỗi tạm thời" (transient failure — chờ một lát thử lại có thể thành công) với "lỗi xác định" do sai cú pháp, sai quyền hoặc sai đường dẫn.',
    explanation:
      'Chỉ nên Retry những lỗi mang tính tạm thời (transient failures) như mất kết nối thoáng qua (`IOException`), `408`, `429` (sau khi chờ `Retry-After`), `502`, `503`, `504`. Ngược lại, các lỗi `400`, `403`, `404`, `422` là lỗi xác định (non-transient client error): gửi lại y hệt Request đó thêm nhiều lần chỉ gây lãng phí pin, băng thông và làm chậm hiển thị lỗi. (Riêng `401` chỉ retry 1 lần sau khi đã làm mới Access Token thành công).',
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
      '`block()` chạy đúng 3 lần trong khối `repeat(3)` với khoảng chờ tăng tuyến tính (~1s, ~2s, ~3s) và tự nuốt `IOException` ở lần cuối',
      '`block()` chạy tối đa 4 lần (1 lần đầu + 3 lần retry); khoảng chờ tăng theo hàm mũ (~1s, ~2s, ~4s) cộng Jitter 0..249ms và chặn trần 8000ms',
      '`block()` chạy tối đa 4 lần với khoảng chờ cố định 1000ms mỗi lượt vì `currentDelay` chỉ tăng lên sau khi vòng lặp `repeat` kết thúc hoàn toàn',
      '`block()` chạy tối đa 3 lần (1 lần đầu + 2 lần retry); khoảng chờ nhân đôi sau mỗi lỗi và làm đóng băng luồng gọi vì `delay()` là hàm blocking',
    ],
    correctIndex: 1,
    hint: 'Đếm kỹ cả số lượt gọi `block()` bên trong `repeat(3)` lẫn dòng `return block()` ngay sau vòng lặp, đồng thời theo dõi giá trị `currentDelay` qua từng bước.',
    explanation:
      'Vòng lặp `repeat(3)` chạy 3 lần (attempt 0, 1, 2) với `currentDelay` lần lượt là 1000ms, 2000ms, 4000ms (mỗi lần cộng thêm Jitter ngẫu nhiên từ 0 đến 249ms và chặn trần `coerceAtMost(8000L)`). Nếu cả 3 lần trong vòng lặp đều ném `IOException`, dòng `return block()` cuối cùng thực hiện lần thử thứ 4 (tổng 1 lần đầu + 3 lần retry); nếu lần này vẫn lỗi, ngoại lệ lan truyền ra ngoài. `delay()` của Coroutines là hàm suspend (non-blocking), không đóng băng luồng.',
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
      'Dùng `Double` kết hợp làm tròn hai chữ số thập phân ngay trên giao diện UI và để `enum` ném ngoại lệ khi gặp trạng thái lạ nhằm buộc người dùng cập nhật ứng dụng',
      'Chuyển số tiền sang kiểu `Int` 32-bit ở đơn vị đồng để tiết kiệm RAM và cấu hình `ignoreUnknownKeys = true` để tự động xử lý các giá trị `enum` mới phát sinh',
      'Dùng số nguyên đơn vị nhỏ nhất (`Long` theo đồng/cent) hoặc chuỗi kết hợp `BigDecimal` cho tiền; ánh xạ `enum` có giá trị fallback `UNKNOWN` cho trạng thái mới',
      'Lưu toàn bộ số tiền và trạng thái đơn hàng dưới dạng chuỗi `String` thô cho đến tận tầng UI và bỏ qua bước kiểm tra hợp lệ ở tầng chuyển đổi Domain Model',
    ],
    correctIndex: 2,
    hint: 'Hãy nghĩ đến sai số dấu phẩy động nhị phân với tiền tệ và cách bản ứng dụng cũ vẫn chạy an toàn khi server thêm một giá trị trạng thái mới.',
    explanation:
      'Kiểu dấu phẩy động nhị phân (`Float`/`Double`) không biểu diễn chính xác nhiều số thập phân cơ số 10 (ví dụ `0.1 + 0.2 = 0.30000000000000004`), dễ gây lệch số dư — do đó API chuẩn dùng `Long` tính theo đơn vị nhỏ nhất (VND hoặc cents; tránh `Int` 32-bit vì dễ tràn số với giao dịch lớn) hoặc chuỗi `"199.99"` chuyển sang `BigDecimal`. Tương tự, `ignoreUnknownKeys` chỉ bỏ qua tên khóa lạ chứ không cứu được giá trị `enum` lạ; cần khai báo `enum` có nhánh dự phòng `UNKNOWN` để đảm bảo tương thích tiến.',
    theory:
      'Không dùng `Float`/`Double` cho tiền tệ (dùng `Long` minor units hoặc chuỗi -> `BigDecimal`) và luôn thiết kế fallback `UNKNOWN` khi Deserialize `enum` để đảm bảo tương thích tiến (forward compatibility).',
    examTip:
      'Hai bẫy Production hay hỏi ở mức nâng cao: Tiền tệ -> tránh `Double/Float`; Enum từ JSON -> luôn có giá trị dự phòng `UNKNOWN`.',
  },
];
