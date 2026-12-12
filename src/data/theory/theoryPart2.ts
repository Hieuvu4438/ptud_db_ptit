import type { TopicTheory } from '../../types/theory';

export const THEORY_PART_2: readonly TopicTheory[] = [
  {
    topicId: 'MAD-FLOW',
    readingMinutes: 6,
    learningObjectives: [
      'Thuộc chính xác thứ tự các callback vòng đời Android Activity (`onCreate` -> `onDestroy`) và các trạng thái Foreground/Background trên Android & iOS.',
      'Phân biệt rạch ròi Configuration Change (ViewModel sống sót) với System-Initiated Process Death (ViewModel bị hủy — cần `SavedStateHandle` / `rememberSaveable`).',
      'Nắm chắc nguyên tắc State Hoisting, `repeatOnLifecycle` để tránh rò rỉ tài nguyên nền và tránh lưu tham chiếu Activity/Context vào ViewModel.',
      'Làm chủ cơ chế LIFO của Back Stack, `popUpTo` / `launchSingleTop` trong Navigation và phân biệt Custom URI Scheme vs Verified App Links / Universal Links.',
    ],
    diagramTitle: 'Vòng đời Activity, Configuration Change vs Process Death',
    diagramCaption:
      'ViewModel sống xuyên qua Configuration Change (xoay máy), nhưng bị xóa khi Process Death -> phải dùng SavedStateHandle / Bundle cho trạng thái nhẹ.',
    sections: [
      {
        id: 'flow-lifecycle',
        title: '1. Vòng đời Ứng dụng (Lifecycle), Foreground & Background',
        keywords: ['Lifecycle', 'Foreground', 'Background'],
        summary:
          'Hệ điều hành di động quản lý chặt tài nguyên (CPU, RAM, pin) thông qua vòng đời. Hiểu đúng thời điểm gọi từng callback giúp bạn đăng ký/giải phóng cảm biến, camera và luồng dữ liệu chính xác.',
        keyPoints: [
          'Mở Activity mới lần đầu: `onCreate()` -> `onStart()` -> `onResume()` (lúc này ứng dụng ở Foreground và tương tác được).',
          'Nhấn nút Home đưa app xuống Background: `onPause()` -> `onStop()` (cùng `onSaveInstanceState()`); khi quay lại từ Background (tiến trình chưa bị kill): `onRestart()` -> `onStart()` -> `onResume()`.',
          'Khi hộp thoại trong suốt/hệ thống che một phần Activity (Activity vẫn nhìn thấy nhưng mất focus): hệ thống chỉ gọi `onPause()` (KHÔNG gọi `onStop()`). Do đó cần dừng thao tác nhẹ/camera preview phù hợp hoặc dùng `onStart`/`onStop` cho Multi-Window.',
          'Chuyển Activity A sang Activity B toàn màn hình: `A.onPause()` -> `B.onCreate()` -> `B.onStart()` -> `B.onResume()` -> `A.onStop()`. Lưu ý `A.onPause()` chạy trước khi B hiện lên nên không được làm tác vụ nặng trong `onPause()`.',
          'Trên iOS, 5 trạng thái ứng dụng là Not Running -> Inactive (khi có cuộc gọi đến / kéo Notification Center) -> Active (Foreground) -> Background -> Suspended (nằm im trong RAM, sẵn sàng bị OS thu hồi).',
        ],
        callout: {
          type: 'warning',
          title: 'Bẫy `collect` Flow trong Activity/Fragment',
          content:
            'Nếu chỉ gọi `lifecycleScope.launch { viewModel.uiState.collect { ... } }`, luồng Flow vẫn tiếp tục thu thập khi app đã xuống Background (gây tốn pin/CPU). Phải bọc bằng `repeatOnLifecycle(Lifecycle.State.STARTED)` hoặc `collectAsStateWithLifecycle()` trong Compose.',
        },
      },
      {
        id: 'flow-config-state',
        title: '2. Configuration Change, ViewModel, State Management & State Restoration',
        keywords: ['Configuration Change', 'State Management', 'State Restoration', 'ViewModel'],
        summary:
          'Xoay màn hình, đổi ngôn ngữ, bật/tắt Dark Mode hay thay đổi kích thước cửa sổ đều là Configuration Change khiến Android mặc định hủy và khởi tạo lại Activity để nạp tài nguyên phù hợp.',
        keyPoints: [
          'Jetpack `ViewModel` sống sót qua Configuration Change (nhờ `ViewModelStore`), chỉ bị gọi `onCleared()` khi Activity thực sự kết thúc (`finish()`) hoặc màn hình bị pop khỏi Back Stack.',
          'TUYỆT ĐỐI KHÔNG giữ tham chiếu tới `Activity`, `Fragment`, `View` hay `Activity Context` bên trong `ViewModel` vì khi xoay màn hình Activity cũ bị hủy nhưng bị ViewModel giữ lại gây Memory Leak.',
          'System-Initiated Process Death: khi app ở Background và OS thiếu RAM, hệ điều hành giết hẳn tiến trình -> cả `ViewModel` lẫn biến RAM đều mất sạch! Muốn khôi phục trạng thái nhẹ (như từ khóa tìm kiếm, ID đang xem, chữ đang gõ) phải dùng `SavedStateHandle`, `onSaveInstanceState(Bundle)` hoặc `rememberSaveable` (Compose).',
          'Không bao giờ nhét ảnh Bitmap lớn hay hàng nghìn bản ghi vào `Bundle` / `SavedStateHandle` vì giới hạn giao dịch Binder IPC (~1MB) sẽ ném `TransactionTooLargeException` — chỉ lưu ID nhỏ gọn rồi tải lại dữ liệu đầy đủ từ Room/Repository.',
        ],
        table: {
          caption: 'So sánh cơ chế lưu giữ trạng thái trên Android',
          headers: ['Cơ chế', 'Sống qua Xoay máy (Config Change)?', 'Sống qua Process Death?', 'Giới hạn dữ liệu & Khuyến nghị'],
          rows: [
            ['Biến cục bộ / `remember`', 'Không', 'Không', 'Chỉ dùng cho state tạm thuần UI (animation, dropdown mở)'],
            ['`ViewModel` (RAM)', 'Có', 'Không', 'Dữ liệu phức tạp đang hiển thị trên màn hình'],
            ['`SavedStateHandle` / `rememberSaveable`', 'Có', 'Có', 'Dữ liệu nguyên thủy/Parcelable nhẹ (< 50KB), ID, query'],
            ['Room / DataStore (Ổ đĩa)', 'Có', 'Có (cả khi user đóng app)', 'Dữ liệu bền vững lớn, bản nháp quan trọng'],
          ],
        },
        codeBlock: {
          title: 'State Hoisting trong Compose & SavedStateHandle trong ViewModel',
          language: 'kotlin',
          code: `class SearchViewModel(private val savedStateHandle: SavedStateHandle) : ViewModel() {
    // Tự động khôi phục kể cả sau Process Death
    val query: StateFlow<String> = savedStateHandle.getStateFlow("query", "")

    fun onQueryChange(newValue: String) {
        savedStateHandle["query"] = newValue
    }
}`,
          note: 'State Hoisting đưa state lên component cha và truyền xuống `(value, onValueChange)` giúp Composable trở thành stateless, dễ tái sử dụng và dễ viết Unit/UI test.',
        },
      },
      {
        id: 'flow-navigation-deeplink',
        title: '3. Navigation, Back Stack & Deep Link',
        keywords: ['Navigation', 'Back Stack', 'Deep Link'],
        summary:
          'Navigation quản lý luồng chuyển màn hình dựa trên cấu trúc ngăn xếp LIFO (Back Stack) và cho phép người dùng nhảy thẳng vào màn hình đích từ liên kết bên ngoài qua Deep Link.',
        keyPoints: [
          'Back Stack hoạt động theo nguyên tắc LIFO (Last-In, First-Out): màn hình mới mở được đẩy (push) lên đỉnh; nhấn Back sẽ lấy (pop) màn hình đỉnh ra để quay lại màn hình trước đó.',
          'Sau khi đăng nhập thành công (`login` -> `home`), dùng `popUpTo("login") { inclusive = true }` để xóa `login` khỏi Back Stack, tránh việc người dùng nhấn Back quay ngược lại màn hình đăng nhập.',
          'Dùng `launchSingleTop = true` khi chuyển tab Bottom Navigation để tránh tạo nhiều bản sao chồng chất của cùng một đích trên đỉnh Back Stack.',
          'Deep Link gồm 2 loại: Custom URI Scheme (`myshop://order/10` — không có xác thực chủ sở hữu, app khác có thể đăng ký trùng để chiếm quyền) và Verified Android App Links / iOS Universal Links (`https://shop.vn/order/10` — xác thực qua tệp `assetlinks.json` / `apple-app-site-association` đặt trên tên miền HTTPS, bảo mật và tự fallback về web nếu chưa cài app).',
          'Synthetic Back Stack: khi mở app từ Deep Link/Notification vào màn hình Chi tiết, Jetpack Navigation tự tổng hợp ngăn xếp cha (Home -> Detail) để nhấn Back quay về Home tự nhiên thay vì văng thẳng ra khỏi app.',
        ],
      },
    ],
    examChecklist: [
      'Thứ tự mở Activity: `onCreate -> onStart -> onResume`; nhấn Home: `onPause -> onStop`; quay lại: `onRestart -> onStart -> onResume`.',
      'ViewModel sống sót qua Configuration Change nhưng CHẾT khi Process Death -> kết hợp `SavedStateHandle` cho ID/query nhẹ.',
      'KHÔNG lưu Activity/View Context trong ViewModel (Memory Leak) và KHÔNG lưu danh sách lớn/Bitmap vào Bundle (`TransactionTooLargeException`).',
      'Tránh tự chặn `android:configChanges="orientation|screenSize"` vì làm hỏng cơ chế nạp tài nguyên/bố cục thích ứng mặc định của Android.',
      'Verified App Links / Universal Links (HTTPS + tệp xác thực trên server) an toàn hơn Custom URI Scheme.',
    ],
    references: [
      {
        title: 'The Activity Lifecycle',
        source: 'Android Developers',
        url: 'https://developer.android.com/guide/components/activities/activity-lifecycle',
      },
      {
        title: 'Save UI States — ViewModel & SavedStateHandle',
        source: 'Android Developers',
        url: 'https://developer.android.com/topic/libraries/architecture/saving-states',
      },
      {
        title: 'Navigation, Back Stack & App Links',
        source: 'Android Developers',
        url: 'https://developer.android.com/guide/navigation/principles',
      },
    ],
  },
  {
    topicId: 'MAD-API',
    readingMinutes: 6,
    learningObjectives: [
      'Hiểu nguyên tắc Stateless của REST API, quy ước đặt tên Endpoint và ngữ nghĩa Safe / Idempotent của GET, POST, PUT, PATCH, DELETE.',
      'Phân biệt thành thạo các mã trạng thái HTTP trọng tâm: 200, 201, 204, 304, 400, 401, 403, 404, 409, 429, 500, 502, 503.',
      'Nắm vững cơ chế Serialization / Deserialization JSON <-> DTO và lý do phải tách DTO khỏi Domain Model.',
      'Cấu hình Timeout (Connect/Read/Write), chiến lược Retry bằng Exponential Backoff + Jitter, Idempotency-Key và xử lý Network Error thân thiện.',
    ],
    diagramTitle: 'Chuỗi Gọi REST API An toàn: Serialization, Status Code & Retry Backoff',
    diagramCaption:
      'Client ánh xạ Domain <-> DTO, cấu hình Timeout, dùng ETag tiết kiệm băng thông và chỉ Retry request Idempotent khi lỗi mạng/5xx/429.',
    sections: [
      {
        id: 'api-rest-http',
        title: '1. REST API, HTTP Methods, Endpoint & Tính Idempotent',
        keywords: ['REST API', 'HTTP', 'Request', 'Response', 'Endpoint'],
        summary:
          'REST API là kiến trúc giao tiếp client–server phi trạng thái (Stateless): mỗi HTTP Request phải tự mang đầy đủ ngữ cảnh xác thực và tham số (như Header Authorization) để server xử lý mà không phụ thuộc phiên bộ nhớ cũ.',
        keyPoints: [
          'Quy ước Endpoint chuẩn RESTful dùng danh từ số nhiều đại diện cho tài nguyên (`/api/v1/orders/{id}`) kết hợp động từ HTTP Method thay vì nhét hành động vào URL (`/deleteOrder`).',
          'Header `Content-Type` cho biết định dạng dữ liệu client đang gửi đi trong Request Body (ví dụ `application/json`), còn Header `Accept` cho server biết định dạng dữ liệu client mong muốn nhận lại trong Response.',
          'Safe Method (chỉ đọc, không đổi trạng thái server): `GET`, `HEAD`, `OPTIONS`. Idempotent Method (gọi 1 lần hay lặp lại nhiều lần đều cho cùng trạng thái cuối trên server): `GET`, `PUT`, `DELETE`, `HEAD`.',
          '`POST` không an toàn và KHÔNG idempotent (gọi 2 lần dễ tạo 2 đơn hàng/giao dịch trùng); `PUT` thay thế toàn bộ tài nguyên (idempotent); `PATCH` cập nhật một phần trường (như chỉ đổi số điện thoại).',
        ],
        table: {
          caption: 'Bảng tóm tắt HTTP Methods và các mã trạng thái (Status Code) trọng tâm',
          headers: ['Mã HTTP / Method', 'Ý nghĩa chính xác', 'Ghi chú / Hành động phía Mobile Client'],
          rows: [
            ['200 OK / 201 Created / 204 No Content', 'Thành công / Đã tạo tài nguyên mới / Thành công không kèm body', '201 thường trả về sau POST tạo mới; 204 thường trả về sau DELETE'],
            ['304 Not Modified', 'Dữ liệu chưa đổi so với ETag (`If-None-Match`)', 'Không cần tải lại body; dùng tiếp bản Cache cục bộ để tiết kiệm 4G'],
            ['400 Bad Request / 409 Conflict', 'Lỗi cú pháp/dữ liệu đầu vào / Xung đột trạng thái (vd: email đã tồn tại)', 'Lỗi phía Client (4xx) -> KHÔNG tự động Retry, hiển thị thông báo rõ'],
            ['401 Unauthorized vs 403 Forbidden', '401 = Thiếu/hết hạn xác thực (AuthN); 403 = Đã đăng nhập nhưng thiếu quyền (AuthZ)', '401 -> Thử làm mới Access Token bằng Refresh Token; 403 -> Báo không đủ quyền'],
            ['429 Too Many Requests', 'Vượt giới hạn tần suất gọi API (Rate Limiting)', 'Tôn trọng Header `Retry-After` trước khi gửi lại'],
            ['500 / 502 / 503 (Server Errors)', 'Lỗi nội bộ server / Lỗi cổng trung gian / Quá tải hoặc bảo trì tạm thời', '503/502 tạm thời -> Có thể Retry có kiểm soát nếu request Idempotent'],
          ],
        },
      },
      {
        id: 'api-json-dto',
        title: '2. JSON, DTO, Serialization & Deserialization',
        keywords: ['JSON', 'DTO', 'Serialization', 'Deserialization'],
        summary:
          'Serialization biến đối tượng trong bộ nhớ (Kotlin/Swift) thành chuỗi JSON để gửi đi; Deserialization giải mã chuỗi JSON nhận từ mạng ngược lại thành đối tượng DTO.',
        keyPoints: [
          'Cú pháp chuẩn JSON (RFC 8259): khóa (key) và chuỗi bắt buộc dùng dấu ngoặc kép `"..."`, KHÔNG cho phép chú thích (`//`), KHÔNG cho phép dấu phẩy thừa ở cuối (trailing comma).',
          'DTO (Data Transfer Object) bám sát cấu trúc JSON của backend (dùng `@SerialName("full_name")` để ánh xạ `snake_case` của JSON sang `camelCase` của Kotlin).',
          'Tách DTO khỏi Domain Model giúp cô lập thay đổi API: khi backend đổi tên trường hoặc gộp/tách cấu trúc JSON, ta chỉ sửa duy nhất hàm Mapper mà không phải sửa ViewModel hay UI.',
          'Bật `ignoreUnknownKeys = true` (trong `kotlinx.serialization`) để app bản cũ không bị crash khi backend bổ sung trường mới vào Response (Backward Compatibility).',
          'Bẫy `Gson` với Kotlin non-null: Gson dùng Java Reflection nên có thể gán thẳng `null` vào thuộc tính Kotlin khai báo không-null (`val name: String`), gây `NullPointerException` bất ngờ lúc chạy; `kotlinx.serialization` / `Moshi` kiểm soát null-safety tốt hơn. Với tiền tệ, tránh dùng `Double`/`Float` (lỗi làm tròn nhị phân) mà dùng số nguyên đơn vị nhỏ nhất (`Long`) hoặc chuỗi/`BigDecimal`.',
        ],
      },
      {
        id: 'api-timeout-retry-error',
        title: '3. Timeout, Retry (Exponential Backoff + Jitter) & Network Error',
        keywords: ['Timeout', 'Retry', 'Network Error', 'Status Code'],
        summary:
          'Mạng di động không ổn định (chuyển vùng 4G/Wi-Fi, thang máy, gói tin rớt). HTTP Client phải cấu hình Timeout rõ ràng và chiến lược Retry có kiểm soát để tránh treo UI và tránh làm sập server.',
        keyPoints: [
          '3 loại Timeout trong OkHttp: `connectTimeout` (thời gian bắt tay TCP/TLS), `readTimeout` (thời gian chờ giữa các gói dữ liệu server gửi về), `writeTimeout` (thời gian chờ ghi dữ liệu request lên mạng). Nếu không đặt Timeout, kết nối treo có thể giữ nguyên coroutine/socket vô hạn.',
          'Phân biệt ngoại lệ trong Retrofit + Coroutines: `HttpException` xảy ra khi server ĐÃ phản hồi nhưng mã trạng thái không phải 2xx (4xx/5xx); `IOException` (`UnknownHostException`, `SocketTimeoutException`) xảy ra khi mất mạng, lỗi DNS hoặc quá thời gian chờ.',
          'Thundering Herd Problem: nếu hàng trăm nghìn app gặp `503` rồi đồng loạt thử lại đúng sau đúng 2 giây, chúng sẽ đánh sập server lần nữa. Giải pháp chuẩn: Exponential Backoff (1s -> 2s -> 4s...) + Random Jitter (trộn độ trễ ngẫu nhiên) + giới hạn số lần thử tối đa (`maxRetries`).',
          'NGUYÊN TẮC VÀNG RETRY: Chỉ tự động Retry các request Idempotent (`GET`, `PUT`, `DELETE`) khi gặp lỗi mạng tạm thời / `503` / `429`. TUYỆT ĐỐI không tự retry `POST /payments` khi bị `SocketTimeoutException` trừ khi server hỗ trợ Header `Idempotency-Key` (tránh trừ tiền khách hàng 2 lần!).',
        ],
        codeBlock: {
          title: 'Xử lý ngoại lệ & Exponential Backoff có Jitter an toàn',
          language: 'kotlin',
          code: `// Chỉ gọi retry cho thao tác đọc / idempotent
suspend fun <T> retryIdempotent(maxAttempts: Int = 3, block: suspend () -> T): T {
    var delayMs = 500L
    repeat(maxAttempts - 1) {
        try {
            return block()
        } catch (e: IOException) { // Lỗi mạng/timeout tạm thời
            val jitter = Random.nextLong(0, 250)
            delay(delayMs + jitter)
            delayMs *= 2
        }
    }
    return block()
}`,
          note: 'KHÔNG bắt `CancellationException` khi viết khối `try-catch` trong Coroutines để tránh phá vỡ cơ chế hủy có cấu trúc!',
        },
      },
    ],
    examChecklist: [
      'REST Stateless: mọi Request mang đủ thông tin xác thực; Endpoint dùng danh từ số nhiều.',
      '`GET/PUT/DELETE` là Idempotent; `POST` KHÔNG idempotent (cần `Idempotency-Key` nếu retry thanh toán).',
      '401 = chưa xác thực / token hết hạn; 403 = đã xác thực nhưng cấm quyền; 304 = cache còn mới (ETag); 429 = vượt rate limit (`Retry-After`).',
      'Luôn tách DTO khỏi Domain Model và bật `ignoreUnknownKeys = true` để tương thích ngược khi API thêm trường.',
      'Chống Thundering Herd bằng Exponential Backoff + Jitter; không retry lỗi 4xx (trừ 429 có delay).',
    ],
    references: [
      {
        title: 'HTTP Request Methods & Idempotency',
        source: 'MDN Web Docs',
        url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods',
      },
      {
        title: 'HTTP Response Status Codes & ETag',
        source: 'MDN Web Docs',
        url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status',
      },
      {
        title: 'Connect to the Network & Parse JSON',
        source: 'Android Developers',
        url: 'https://developer.android.com/develop/connectivity/network-ops/connecting',
      },
    ],
  },
  {
    topicId: 'MAD-DATA',
    readingMinutes: 6,
    learningObjectives: [
      'Chọn đúng giải pháp lưu trữ cục bộ (SharedPreferences/DataStore vs Room/SQLite vs Assets/Files) theo từng loại dữ liệu.',
      'Hiểu 3 thành phần Room (`@Entity`, `@Dao`, `@Database`), `TypeConverter`, `Transaction`, `Index`, chống SQL Injection và Schema Migration an toàn.',
      'Nắm vững cơ chế Caching 2 tầng (Memory vs Disk), các chiến lược Cache (Cache-First, Network-First, Stale-While-Revalidate) và Cache Invalidation (TTL, ETag, Manual).',
      'Thiết kế kiến trúc Offline-First chuẩn Single Source of Truth (SSOT), hàng đợi đồng bộ (Sync Queue) và giải quyết xung đột (Conflict Resolution).',
    ],
    diagramTitle: 'Ma trận Chọn Lưu trữ Cục bộ & Kiến trúc Offline-First (SSOT)',
    diagramCaption:
      'UI chỉ quan sát Flow từ Room (Single Source of Truth); Network đồng bộ nền cập nhật Room để dữ liệu luôn hiển thị tức thì kể cả khi mất mạng.',
    sections: [
      {
        id: 'data-storage-choice',
        title: '1. Local Storage: Preferences/DataStore, SQLite/Room & Static Data',
        keywords: ['Local Storage', 'Preferences', 'Key-Value', 'Static Data'],
        summary:
          'Lựa chọn đúng công cụ lưu trữ giúp ứng dụng nhẹ, nhanh, an toàn và không bị ANR hay mất dữ liệu khi hệ thống dọn bộ nhớ.',
        keyPoints: [
          'Key-Value nhỏ gọn (Dark Mode, ngôn ngữ, cờ đã xem hướng dẫn): dùng `Jetpack DataStore` (thay thế `SharedPreferences` vì chạy bất đồng bộ hoàn toàn trên Coroutines/Flow, an toàn giao dịch và không chặn Main Thread). Lưu ý khi dùng `SharedPreferences`: `apply()` ghi bất đồng bộ vào bộ nhớ trước rồi ghi đĩa nền, còn `commit()` ghi đồng bộ chặn luồng gọi.',
          'Dữ liệu lớn có cấu trúc, quan hệ nhiều bảng, tìm kiếm/lọc/sắp xếp CRUD phức tạp: dùng SQLite thông qua thư viện `Room`.',
          'Static Data (danh mục tỉnh/thành phố, mã vùng điện thoại, bộ câu hỏi tĩnh): đóng gói sẵn trong thư mục `assets/` hoặc nạp database dựng sẵn qua `Room.createFromAsset(...)` để mở app dùng được ngay không tốn mạng.',
          'Phân biệt `context.filesDir` (bền vững cho dữ liệu người dùng) vs `context.cacheDir` (dữ liệu tạm có thể bị hệ điều hành TỰ ĐỘNG XÓA bất cứ lúc nào khi bộ nhớ máy đầy -> TUYỆT ĐỐI không lưu ghi chú/CSDL quan trọng vào `cacheDir`!).',
        ],
        table: {
          caption: 'So sánh các phương thức lưu trữ cục bộ trên Android',
          headers: ['Giải pháp', 'Mô hình dữ liệu', 'Bất đồng bộ / An toàn', 'Trường hợp sử dụng lý tưởng'],
          rows: [
            ['SharedPreferences', 'Key-Value (XML)', 'Đọc/commit có thể chặn Main Thread', 'Legacy app, cấu hình cực đơn giản'],
            ['Jetpack DataStore', 'Key-Value / Protobuf', '100% Async (Coroutines & Flow), atomic', 'Cài đặt người dùng, bộ lọc, cờ trạng thái nhỏ'],
            ['SQLite / Room', 'CSDL Quan hệ (SQL)', 'Kiểm tra SQL lúc biên dịch, hỗ trợ Flow/suspend', 'Sản phẩm, giỏ hàng, ghi chú, dữ liệu Offline-First'],
            ['Assets / Pre-populated DB', 'Tệp tĩnh đóng gói trong app', 'Chỉ đọc / sao chép lần đầu', 'Danh mục tỉnh/thành, từ điển, Static Data ít đổi'],
          ],
        },
      },
      {
        id: 'data-room-sqlite',
        title: '2. SQLite, Room Persistence Library, CRUD & Migration',
        keywords: ['SQLite', 'Room', 'Database', 'CRUD'],
        summary:
          'SQLite là CSDL quan hệ nhúng gọn nhẹ (serverless, lưu thành 1 tệp ngay trong sandbox của app). Room bọc trên SQLite giúp kiểm tra lỗi cú pháp SQL ngay tại thời điểm biên dịch (compile-time) và loại bỏ boilerplate của `Cursor`.',
        keyPoints: [
          '3 trụ cột của Room: `@Entity` (ánh xạ class thành bảng), `@Dao` (interface khai báo truy vấn CRUD), `@Database` (lớp trừu tượng quản lý kết nối và phiên bản schema).',
          'Chống SQL Injection: TUYỆT ĐỐI không nối chuỗi trực tiếp vào câu SQL (`"WHERE name = \'" + input + "\'"`); luôn dùng Parameterized Queries (`:input` trong Room hoặc `?` + `selectionArgs` trong SQLite).',
          '`@TypeConverter`: chuyển đổi các kiểu SQLite không hỗ trợ trực tiếp (như `Date`, `Instant`, `List<String>`) sang kiểu nguyên thủy (`Long`, `String`).',
          '`@Transaction`: đảm bảo tính nguyên tử ACID (All-or-Nothing) khi thực hiện nhiều thao tác liên tiếp (như trừ tiền ví A và cộng tiền ví B).',
          'Đánh Index (`@Index`) tăng tốc truy vấn `WHERE`/`ORDER BY` nhưng tốn thêm dung lượng lưu trữ và làm chậm nhẹ thao tác ghi (`INSERT`/`UPDATE`/`DELETE`).',
          'Schema Migration: khi tăng `version` của Room (vd: 2 -> 3), phải viết đối tượng `Migration(2, 3)` thực thi `ALTER TABLE` để bảo toàn dữ liệu người dùng. TUYỆT ĐỐI tránh dùng `fallbackToDestructiveMigration()` trên bản Production vì nó sẽ XÓA SẠCH toàn bộ bảng cũ!',
        ],
      },
      {
        id: 'data-caching-offline',
        title: '3. Chiến lược Caching, Cache Invalidation & Offline-First',
        keywords: ['Cache', 'Cache Invalidation', 'Offline Data', 'Database'],
        summary:
          'Caching giúp giảm độ trễ mở màn hình, tiết kiệm băng thông di động và duy trì trải nghiệm khi rớt mạng — nhưng bài toán khó nhất là làm mới cache đúng lúc (Cache Invalidation).',
        keyPoints: [
          'Cache 2 tầng (như Coil/Glide tải ảnh): Memory Cache (RAM — đọc siêu nhanh tính bằng micro-giây nhưng dung lượng nhỏ và mất khi tắt app) + Disk Cache (ổ đĩa — dung lượng lớn, giữ được qua các lần mở app).',
          '3 chiến lược đọc Cache phổ biến: Cache-First (đọc cache trước, chỉ gọi mạng khi hết hạn — tốt cho danh mục ít đổi), Network-First (luôn gọi mạng lấy số liệu mới nhất, chỉ dùng cache khi mất mạng — bắt buộc cho số dư ngân hàng/chứng khoán), Stale-While-Revalidate (hiển thị ngay dữ liệu cache để mở app tức thì, đồng thời gọi mạng cập nhật nền và tự đẩy dữ liệu mới qua Flow — tuyệt vời cho bảng tin/danh sách sản phẩm).',
          'Cache Invalidation: TTL (Time-To-Live — đánh dấu hết hạn sau X phút), Conditional GET (`ETag`/`If-None-Match` -> nhận `304 Not Modified`), và Manual Invalidation (bắt buộc xóa/làm mới cache ngay lập tức sau khi người dùng vừa chỉnh sửa hồ sơ, đăng xuất hoặc đổi tài khoản để tránh rò rỉ dữ liệu người dùng trước!).',
          'Offline-First Write Queue: khi mất mạng, ghi thay đổi của người dùng vào Room kèm trạng thái `PENDING_SYNC`, cập nhật UI ngay, sau đó lập lịch `WorkManager` đẩy lên server khi có mạng lại và xử lý xung đột (Conflict Resolution như Last-Write-Wins hoặc Server-authoritative merge).',
        ],
      },
    ],
    examChecklist: [
      'Cài đặt nhỏ -> `DataStore` (ưu tiên hơn `SharedPreferences`); dữ liệu quan hệ/CRUD -> `Room`/SQLite; Static Data -> `assets/` / `createFromAsset`.',
      'Room gồm `@Entity`, `@Dao`, `@Database`; kiểm tra SQL ở compile-time; dùng Parameterized Query chống SQL Injection.',
      'KHÔNG dùng `fallbackToDestructiveMigration()` trên Production (mất sạch dữ liệu user); KHÔNG lưu DB quan trọng trong `cacheDir`.',
      'Số dư ngân hàng -> Network-First; bảng tin mượt mà -> Stale-While-Revalidate (SWR); đổi tài khoản/đăng xuất -> Manual Cache Invalidation ngay.',
    ],
    references: [
      {
        title: 'Save Data in a Local Database using Room',
        source: 'Android Developers',
        url: 'https://developer.android.com/training/data-storage/room',
      },
      {
        title: 'App Architecture — Build an Offline-First App',
        source: 'Android Developers',
        url: 'https://developer.android.com/topic/architecture/data-layer/offline-first',
      },
      {
        title: 'Jetpack DataStore Guide',
        source: 'Android Developers',
        url: 'https://developer.android.com/topic/libraries/architecture/datastore',
      },
    ],
  },
  {
    topicId: 'MAD-ASYNC',
    readingMinutes: 6,
    learningObjectives: [
      'Hiểu quy tắc Single-Threaded UI Toolkit, ngân sách khung hình 16.6ms (60fps) và ngưỡng gây lỗi ANR (~5 giây).',
      'Phân biệt Concurrency vs Parallelism, `delay()` (non-blocking) vs `Thread.sleep()` (blocking), `launch` vs `async/await` và 3 Coroutine Dispatchers.',
      'Nắm vững Structured Concurrency, Cooperative Cancellation (bẫy nuốt `CancellationException`), `supervisorScope` và phòng tránh Race Condition / Deadlock.',
      'Chọn đúng cơ chế tác vụ ngầm (WorkManager vs CoroutineScope vs Foreground Service) và hiểu tác động của Doze Mode / App Standby.',
    ],
    diagramTitle: 'Main Thread (16.6ms / ANR) vs Coroutines Dispatchers & WorkManager',
    diagramCaption:
      'Main Thread chỉ làm vẽ UI (<16.6ms/frame); tác vụ I/O và CPU đẩy sang Worker Threads qua Dispatchers; tác vụ bền vững giao cho WorkManager.',
    sections: [
      {
        id: 'async-threads-anr',
        title: '1. Main Thread, Worker Thread, Blocking & Lỗi ANR',
        keywords: ['Main Thread', 'Worker Thread', 'Thread', 'Blocking', 'ANR'],
        summary:
          'Cả Android và iOS đều tuân thủ mô hình Single-Threaded UI Toolkit: chỉ Main Thread (UI Thread) được phép vẽ và cập nhật giao diện; mọi tác vụ chậm (mạng, đĩa, parse JSON lớn) phải đẩy sang Worker Thread.',
        keyPoints: [
          'Để đạt 60fps mượt mà, Main Thread chỉ có khoảng 16.6ms (1000ms / 60) để vẽ xong mỗi khung hình (và 8.3ms ở màn hình 120Hz). Nếu vượt quá -> hiện tượng giật khung hình (jank / dropped frames).',
          'ANR (Application Not Responding) xảy ra trên Android khi Main Thread bị chặn và không phản hồi sự kiện chạm/nhập liệu trong khoảng 5 giây (hoặc BroadcastReceiver chạy > 10s).',
          'Nếu một Worker Thread tự ý sửa trực tiếp View trên Android -> ném `CalledFromWrongThreadException`; trên iOS UIKit -> cảnh báo Main Thread Checker và hành vi vẽ hỏng không xác định.',
          'Lỗi ANR gián tiếp phổ biến: Worker Thread giữ một khóa `synchronized` / DB lock quá lâu trong khi Main Thread cũng cần đợi đúng khóa đó (Lock Contention) -> Main Thread vẫn bị treo!',
          'Tránh tạo hàng trăm `Thread { ... }.start()` thủ công (mỗi OS Thread tốn ~1MB stack + chi phí context switch lớn); hãy dùng Thread Pool hoặc Kotlin Coroutines.',
        ],
      },
      {
        id: 'async-coroutines',
        title: '2. Concurrency, Kotlin Coroutines, Async/Await & Cancellation',
        keywords: ['Concurrency', 'Coroutine', 'Async/Await', 'Cancellation'],
        summary:
          'Coroutine là "lightweight thread": hàng chục nghìn coroutine có thể chạy trên chỉ vài OS Thread nhờ cơ chế tạm dừng không chặn luồng (`suspend`).',
        keyPoints: [
          'Concurrency (tính đồng thời) là khả năng cấu trúc và quản lý nhiều tác vụ xen kẽ tiến trình (kể cả trên 1 lõi CPU); Parallelism (tính song song) là thực thi vật lý nhiều tác vụ tại đúng cùng một thời điểm trên nhiều lõi CPU.',
          '`delay(1000)` chỉ tạm ngưng (suspend) coroutine và trả lại Thread cho việc khác làm (non-blocking), khác hẳn `Thread.sleep(1000)` khóa cứng cả OS Thread đó (blocking).',
          '3 Dispatcher kinh điển: `Dispatchers.Main` (cập nhật UI, tác vụ cực nhẹ), `Dispatchers.IO` (gọi mạng, đọc/ghi Room/File — thread pool co giãn tối ưu chờ I/O), `Dispatchers.Default` (tính toán thuần CPU: sắp xếp mảng lớn, parse JSON nặng, xử lý ảnh — số luồng xấp xỉ số lõi CPU).',
          '`launch` trả về `Job` (chạy không cần kết quả trả về); `async` trả về `Deferred<T>` và lấy kết quả qua `.await()`. Muốn chạy song song 2 API độc lập, phải gọi cả hai `async { ... }` TRƯỚC rồi mới gọi `.await()` (nếu gọi `async { a() }.await()` rồi mới `async { b() }.await()` thì sẽ chạy tuần tự!).',
          'Structured Concurrency: luôn khởi chạy trong scope gắn vòng đời (`viewModelScope`, `lifecycleScope`) thay vì `GlobalScope` (gây rò rỉ bộ nhớ & chạy ngầm sau khi đóng màn hình).',
          'Cooperative Cancellation: vòng lặp tính toán CPU nặng cần chủ động kiểm tra `ensureActive()` / `isActive` / `yield()` mới dừng được khi bị cancel. VÀ TUYỆT ĐỐI KHÔNG nuốt `CancellationException` trong `catch (e: Exception)` (phải rethrow nó!).',
          'Khi 2 tác vụ song song độc lập (ví dụ tải Feed và tải Banner quảng cáo) mà muốn 1 cái lỗi không làm hủy cái kia -> bọc trong `supervisorScope { ... }`.',
        ],
        table: {
          caption: 'Chọn đúng Coroutine Dispatcher theo bản chất tác vụ',
          headers: ['Dispatcher', 'Tối ưu cho', 'Ví dụ thực tế'],
          rows: [
            ['Dispatchers.Main', 'Cập nhật UI, gọi hàm suspend nhẹ', 'Cập nhật StateFlow, điều hướng màn hình'],
            ['Dispatchers.IO', 'Tác vụ chờ I/O (mạng, đĩa)', 'Retrofit API, Room/SQLite, đọc/ghi File'],
            ['Dispatchers.Default', 'Tác vụ nặng CPU', 'Sắp xếp 100.000 phần tử, lọc ảnh, giải mã JSON rất lớn'],
          ],
        },
        callout: {
          type: 'trap',
          title: 'Bẫy `runBlocking` trên Main Thread & Nuốt `CancellationException`',
          content:
            'Gọi `runBlocking { ... }` trong sự kiện nhấn nút trên Main Thread sẽ CHẶN CỨNG Main Thread cho tới khi coroutine bên trong xong -> gây ANR ngay! Và khi viết `try { ... } catch (e: Exception)`, nhớ kiểm tra `if (e is CancellationException) throw e`.',
        },
      },
      {
        id: 'async-background-workmanager',
        title: '3. Background Job, Worker & OS Scheduler (WorkManager / Doze Mode)',
        keywords: ['Background Job', 'Worker', 'Scheduler'],
        summary:
          'Hệ điều hành di động hiện đại áp dụng Doze Mode và App Standby Buckets để gom nhóm tác vụ nền nhằm bảo vệ pin. Ứng dụng phải ủy thác tác vụ nền bền vững cho OS Scheduler thông qua WorkManager (Android) hoặc BGTaskScheduler (iOS).',
        keyPoints: [
          'WorkManager dành cho tác vụ nền có thể trì hoãn nhưng CẦN ĐẢM BẢO HOÀN THÀNH (deferrable & guaranteed execution) kể cả khi người dùng tắt app hoặc khởi động lại thiết bị (vd: đồng bộ dữ liệu offline, upload ảnh sao lưu, gửi log).',
          '3 kết quả trả về trong `CoroutineWorker.doWork()`: `Result.success()` (xong), `Result.retry()` (lỗi tạm thời như mất mạng -> WorkManager tự thử lại theo BackoffPolicy), `Result.failure()` (lỗi vĩnh viễn không cần thử lại).',
          '`OneTimeWorkRequest` chạy 1 lần duy nhất; `PeriodicWorkRequest` chạy lặp định kỳ với khoảng thời gian tối thiểu bắt buộc trên Android là **15 phút**.',
          'Để tránh xếp hàng trùng lặp mỗi lần mở app trong `onCreate()`, dùng `enqueueUniqueWork` / `enqueueUniquePeriodicWork` kèm `ExistingWorkPolicy.KEEP` (hoặc `REPLACE`).',
          'Phân biệt nhanh: tác vụ gắn với màn hình đang mở -> `viewModelScope`; tác vụ người dùng nhận biết ngay (phát nhạc, dẫn đường GPS, tải tệp lớn có thanh tiến trình) -> Foreground Service kèm Notification; tác vụ trì hoãn bền vững -> `WorkManager`.',
        ],
      },
    ],
    examChecklist: [
      '60fps = tối đa 16.6ms/khung hình; chặn Main Thread ~5 giây -> ANR; chỉ Main Thread được sửa UI.',
      '`delay()` là non-blocking (suspend); `Thread.sleep()` và `runBlocking` là blocking.',
      'Dispatcher: Main (UI), IO (Network/DB/File), Default (CPU nặng). Không dùng `GlobalScope`.',
      'Chạy song song: tạo các `async` trước rồi mới `.await()`; không nuốt `CancellationException`; dùng `supervisorScope` để cô lập lỗi giữa các tác vụ con.',
      'WorkManager = tác vụ nền bền vững (sống qua reboot/app kill); PeriodicWork tối thiểu 15 phút; dùng `enqueueUniqueWork` để chống trùng.',
    ],
    references: [
      {
        title: 'Kotlin Coroutines on Android & Best Practices',
        source: 'Android Developers',
        url: 'https://developer.android.com/kotlin/coroutines/coroutines-best-practices',
      },
      {
        title: 'Guide to Background Work & WorkManager',
        source: 'Android Developers',
        url: 'https://developer.android.com/develop/background-work/background-tasks',
      },
      {
        title: 'Diagnose & Fix ANRs (Application Not Responding)',
        source: 'Android Developers',
        url: 'https://developer.android.com/topic/performance/vitals/anr',
      },
    ],
  },
];
