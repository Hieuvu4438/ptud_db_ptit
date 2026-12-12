import type { RawQuestion } from '../../types/quiz';

export const MAD_TEST_QUESTIONS: readonly RawQuestion[] = [
  {
    id: 'MAD-TEST-01',
    topicId: 'MAD-TEST',
    difficulty: 'easy',
    keywords: ['Unit Test', 'Integration Test', 'UI Test', 'End-to-End Test'],
    question:
      'Theo mô hình Kim tự tháp Kiểm thử (Testing Pyramid) trong phát triển ứng dụng di động, tỷ trọng phân bổ các loại kiểm thử nào sau đây là hợp lý nhất để tối ưu tốc độ phản hồi và chi phí bảo trì?',
    options: [
      'Tập trung phần lớn vào End-to-End Test để bao quát toàn bộ hệ thống, chỉ viết một vài Unit Test cho các hàm phức tạp.',
      'Phân bổ số lượng bằng nhau giữa Unit Test, Integration Test và UI Test để mọi tầng đều có độ phủ tương đương.',
      'Chiếm tỷ trọng lớn nhất là Unit Test ở đáy, tiếp theo là Integration Test ở giữa, và ít nhất là UI Test / End-to-End Test ở đỉnh.',
      'Ưu tiên tối đa UI Test chạy trên nhiều thiết bị thật, còn Integration Test và Unit Test có thể thay thế bằng kiểm thử thủ công.',
    ],
    correctIndex: 2,
    explanation:
      'Testing Pyramid khuyến nghị nền tảng rộng nhất là Unit Test (~70%) vì chạy rất nhanh, chi phí viết/bảo trì thấp và khoanh vùng lỗi chính xác; tầng giữa là Integration Test (~20%); đỉnh là UI Test / End-to-End Test (~10%) do chạy chậm, tốn tài nguyên và dễ vỡ (flaky). Đảo ngược kim tự tháp (nhiều UI/E2E) sẽ làm pipeline CI chậm chạp và khó bảo trì.',
    theory:
      'Testing Pyramid cân bằng đánh đổi giữa tốc độ (speed), chi phí (cost) và độ chân thực (fidelity): càng lên đỉnh độ chân thực càng cao nhưng tốc độ càng chậm và chi phí bảo trì càng lớn.',
    examTip:
      'Nhớ tỷ lệ kinh điển 70% Unit — 20% Integration — 10% UI/E2E: đáy rộng (nhanh, rẻ), đỉnh hẹp (chậm, đắt).',
  },
  {
    id: 'MAD-TEST-02',
    topicId: 'MAD-TEST',
    difficulty: 'easy',
    keywords: ['Unit Test', 'Emulator'],
    question:
      'Vì sao Local Unit Test (đặt trong thư mục src/test trên Android) chạy nhanh hơn nhiều lần so với Instrumented Test chạy trên Emulator?',
    options: [
      'Vì Local Unit Test thực thi trực tiếp trên máy ảo JVM của máy phát triển mà không cần đóng gói APK hay khởi chạy hệ điều hành Android trên Emulator.',
      'Vì Local Unit Test bỏ qua hoàn toàn bước biên dịch mã nguồn Kotlin và chỉ kiểm tra cú pháp bằng công cụ phân tích tĩnh.',
      'Vì Local Unit Test chỉ kiểm tra giao diện XML tĩnh nên không phải chạy bất kỳ đoạn mã logic nào của ứng dụng.',
      'Vì Local Unit Test tự động tải trước toàn bộ dữ liệu từ máy chủ staging vào bộ nhớ RAM của trình biên dịch.',
    ],
    correctIndex: 0,
    explanation:
      'Local Unit Test chạy trực tiếp trên JVM cục bộ (host machine), kiểm tra các lớp logic thuần hoặc ViewModel đã tách khỏi Android framework nên chỉ mất vài mili-giây đến vài giây. Ngược lại, Instrumented Test phải biên dịch APK, cài đặt và thực thi trên Emulator hoặc thiết bị thật nên chậm hơn đáng kể.',
    theory:
      'Nguyên tắc thiết kế để dễ kiểm thử (Testability): tách logic nghiệp vụ khỏi framework hệ điều hành (Activity/UIKit) để có thể chạy Unit Test siêu nhanh và tất định trên JVM cục bộ.',
    examTip:
      'Thấy `src/test` -> chạy trên JVM (nhanh, không cần Android OS); thấy `src/androidTest` -> chạy trên Emulator/thiết bị thật.',
  },
  {
    id: 'MAD-TEST-03',
    topicId: 'MAD-TEST',
    difficulty: 'easy',
    keywords: ['Test Case', 'Unit Test', 'Assertion'],
    question:
      'Trong mẫu thiết kế Test Case theo cấu trúc Arrange-Act-Assert (AAA), thứ tự thực hiện ba giai đoạn của một bài kiểm thử đơn vị là gì?',
    options: [
      'Kiểm chứng kết quả đầu ra trước, sau đó gọi hàm cần kiểm thử, cuối cùng mới khởi tạo dữ liệu giả lập.',
      'Gọi đồng thời tất cả các phương thức trong lớp, ghi log ra màn hình console và so sánh thủ công bằng mắt.',
      'Khởi chạy giao diện ứng dụng trên máy ảo, chụp ảnh màn hình tham chiếu rồi chạy lại nhiều lần để đo hiệu năng.',
      'Chuẩn bị dữ liệu đầu vào và đối tượng phụ thuộc (Arrange), thực thi hành động cần kiểm tra (Act), sau đó kiểm chứng kết quả mong đợi (Assert).',
    ],
    correctIndex: 3,
    explanation:
      'Mô hình Arrange-Act-Assert (tương đương Given-When-Then) giúp mỗi Test Case rõ ràng và dễ đọc: Arrange thiết lập đối tượng và dữ liệu đầu vào; Act gọi đúng đơn vị hành vi cần kiểm thử; Assert xác nhận kết quả thực tế khớp với kỳ vọng. Ba phương án còn lại đều đảo ngược thứ tự hoặc nhầm với kiểm thử thủ công/đo hiệu năng.',
    theory:
      'Arrange-Act-Assert (AAA) là chuẩn cấu trúc giúp Test Case cô lập rõ ngữ cảnh đầu vào, hành vi đang kiểm thử và điều kiện đạt chuẩn, từ đó dễ bảo trì khi yêu cầu thay đổi.',
    examTip:
      'AAA tương đương BDD Given-When-Then: Arrange = Given (chuẩn bị), Act = When (thực thi), Assert = Then (kiểm chứng).',
  },
  {
    id: 'MAD-TEST-04',
    topicId: 'MAD-TEST',
    difficulty: 'easy',
    keywords: ['Assertion', 'Test Case'],
    question:
      'Vai trò cốt lõi của câu lệnh Assertion (như assertEquals, assertTrue, assertThrows) trong một Test Case tự động là gì?',
    options: [
      'Ghi lại thời gian thực thi của hàm để hệ thống CI tự động tối ưu tốc độ biên dịch cho lần chạy sau.',
      'So sánh tự động kết quả thực tế với kỳ vọng và đánh dấu Test Case thất bại ngay lập tức nếu có sai lệch.',
      'Tạo dữ liệu ngẫu nhiên cho các biến đầu vào nhằm mô phỏng nhiều kịch bản người dùng khác nhau.',
      'Ngăn chặn ngoại lệ xảy ra trong mã nguồn sản phẩm bằng cách tự động bắt và bỏ qua mọi lỗi runtime.',
    ],
    correctIndex: 1,
    explanation:
      'Assertion là thành phần quyết định một bài kiểm thử PASS hay FAIL bằng cách đối chiếu đầu ra/trạng thái thực tế với giá trị mong đợi. Một Test Case không có Assertion vẫn sẽ báo PASS ngay cả khi logic trả về kết quả sai hoàn toàn (miễn là không ném exception), làm mất giá trị bảo vệ của kiểm thử.',
    theory:
      'Mọi Test Case tự động phải có ít nhất một Assertion rõ ràng kèm thông điệp lỗi dễ hiểu; thiếu Assertion đồng nghĩa với việc bài test không hề xác minh tính đúng đắn.',
    examTip:
      'Không có Assertion = test luôn "xanh giả" (trừ khi crash); luôn kiểm tra xem test có thực sự FAIL khi cố tình làm sai logic không.',
  },
  {
    id: 'MAD-TEST-05',
    topicId: 'MAD-TEST',
    difficulty: 'easy',
    keywords: ['Mock', 'Fake', 'Unit Test'],
    question:
      'Điểm khác biệt chính giữa Mock và Fake khi sử dụng Test Doubles trong Unit Test là gì?',
    options: [
      'Fake là một bản triển khai rút gọn nhưng hoạt động thực sự (ví dụ lưu dữ liệu trong bộ nhớ RAM), còn Mock là đối tượng giả lập dùng để lập trình trước giá trị trả về và kiểm chứng các lời gọi hàm.',
      'Mock chỉ được dùng trong UI Test trên thiết bị thật, còn Fake chỉ được phép sử dụng khi kết nối trực tiếp với máy chủ production.',
      'Fake không cần triển khai interface của thành phần thật, còn Mock bắt buộc phải kế thừa từ cơ sở dữ liệu SQLite thực tế.',
      'Mock luôn chạy chậm hơn Fake gấp nhiều lần vì Mock phải khởi tạo toàn bộ tầng mạng HTTP trong mỗi Test Case.',
    ],
    correctIndex: 0,
    explanation:
      'Fake cung cấp một phiên bản hoạt động thật nhưng đơn giản hóa để chạy nhanh trong test (ví dụ FakeUserRepository dùng MutableMap hoặc in-memory database). Trong khi đó, Mock (tạo bằng MockK/Mockito) mô phỏng interface và tập trung vào việc kiểm chứng tương tác (interaction verification) như hàm đã được gọi đúng số lần với tham số kỳ vọng hay chưa.',
    theory:
      'Trong phân loại Test Doubles: Fake có logic hoạt động rút gọn phù hợp kiểm thử trạng thái (state verification); Mock theo dõi lời gọi phương thức phù hợp kiểm thử tương tác (behavior verification).',
    examTip:
      'Nhớ mẹo: Fake = "hàng thật thu nhỏ" (in-memory, có state); Mock = "diễn viên đóng thế" (kịch bản sẵn + đếm số lần gọi).',
  },
  {
    id: 'MAD-TEST-06',
    topicId: 'MAD-TEST',
    difficulty: 'easy',
    keywords: ['UI Test', 'Assertion'],
    question:
      'Mục tiêu chính của UI Test (sử dụng Espresso, Jetpack Compose Testing hoặc XCUITest) trong dự án di động là gì?',
    options: [
      'Kiểm tra độ phức tạp thuật toán của các hàm sắp xếp thuần Kotlin mà không cần dựng giao diện.',
      'Đánh giá băng thông máy chủ backend khi có hàng chục nghìn thiết bị cùng gửi yêu cầu HTTP.',
      'Mô phỏng thao tác người dùng trên giao diện (nhấn nút, nhập liệu, cuộn màn hình) và kiểm chứng trạng thái hiển thị tương ứng.',
      'Thay thế hoàn toàn việc kiểm tra quyền bảo mật trên máy chủ API bằng cách ẩn các nút bấm không hợp lệ.',
    ],
    correctIndex: 2,
    explanation:
      'UI Test kiểm chứng ứng dụng từ góc nhìn người dùng: tìm các thành phần giao diện, thực hiện hành động (click, typeText, scroll) và dùng Assertion xác nhận UI cập nhật đúng (hiện thông báo lỗi, điều hướng sang màn hình chi tiết, bật/tắt nút). Các mục tiêu về thuật toán thuần, tải máy chủ hay bảo mật backend thuộc phạm vi khác.',
    theory:
      'UI Test xác minh lớp hiển thị và tương tác người dùng trên môi trường Android/iOS thực tế hoặc giả lập, đảm bảo các luồng màn hình chính hoạt động trơn tru.',
    examTip:
      'UI Test luôn gồm 3 bước thao tác giao diện: Tìm phần tử (Find) -> Thực hiện hành động (Perform) -> Kiểm chứng hiển thị (Assert).',
  },
  {
    id: 'MAD-TEST-07',
    topicId: 'MAD-TEST',
    difficulty: 'easy',
    keywords: ['Integration Test', 'Repository Test'],
    question:
      'Ví dụ nào sau đây mô tả đúng nhất một Integration Test trong kiến trúc ứng dụng Android hiện đại?',
    options: [
      'Kiểm tra hàm tiện ích formatCurrency(amount: Long) bằng JUnit trên JVM mà không dùng bất kỳ thành phần phụ thuộc nào.',
      'Kiểm tra sự phối hợp thực tế giữa Room DAO với cơ sở dữ liệu SQLite trong bộ nhớ, hoặc giữa ViewModel với Repository thật.',
      'Kiểm tra thủ công cảm giác mượt mà của hiệu ứng chuyển cảnh trên ba mẫu điện thoại khác nhau trước khi phát hành.',
      'Kiểm tra quy tắc đặt tên biến và định dạng dấu ngoặc bằng công cụ ktlint trong bước phân tích mã tĩnh.',
    ],
    correctIndex: 1,
    explanation:
      'Integration Test tập trung xác minh rằng nhiều mô-đun hoặc nhiều tầng thực sự giao tiếp ăn khớp với nhau (ví dụ truy vấn SQL trong Room DAO hoạt động đúng với schema SQLite, hoặc ViewModel kết hợp đúng với Repository và DataSource). Hàm formatCurrency là Unit Test thuần, còn ktlint là static analysis.',
    theory:
      'Integration Test lấp khoảng trống giữa Unit Test cô lập và UI/E2E Test đắt đỏ bằng cách xác minh hợp đồng giao tiếp và luồng dữ liệu qua ranh giới giữa các tầng.',
    examTip:
      'Thấy "sự phối hợp giữa 2+ thành phần/tầng thật" (như DAO + SQLite, ViewModel + Repository thật) -> chọn ngay Integration Test.',
  },
  {
    id: 'MAD-TEST-08',
    topicId: 'MAD-TEST',
    difficulty: 'easy',
    keywords: ['End-to-End Test', 'UI Test'],
    question:
      'Vì sao các đội ngũ phát triển di động thường chỉ duy trì một tập nhỏ các bài End-to-End Test (E2E) cho những hành trình trọng yếu nhất như đăng nhập và thanh toán?',
    options: [
      'Vì End-to-End Test không thể kiểm tra được giao diện người dùng mà chỉ đọc được tệp nhật ký của hệ điều hành.',
      'Vì các công cụ kiểm thử di động giới hạn tối đa năm bài End-to-End Test trong mỗi kho mã nguồn Git.',
      'Vì End-to-End Test không phát hiện được lỗi tích hợp với API nên ít có giá trị hơn Unit Test ở mọi khía cạnh.',
      'Vì End-to-End Test phụ thuộc toàn bộ chuỗi từ UI đến mạng và staging backend nên chạy chậm, tốn chi phí bảo trì và dễ lỗi gián đoạn (flaky).',
    ],
    correctIndex: 3,
    explanation:
      'End-to-End Test mang lại độ tin cậy cao nhất về hành trình người dùng thực tế vì kết nối trọn vẹn từ ứng dụng di động tới máy chủ staging và cơ sở dữ liệu. Tuy nhiên, bất kỳ biến động mạng, dữ liệu staging thay đổi hay độ trễ UI đều khiến bài test chậm và flaky, nên chỉ nên giữ tập gọn nhẹ cho các luồng kinh doanh sống còn.',
    theory:
      'End-to-End Test có độ chân thực cao nhất nhưng chi phí thực thi và bảo trì cũng cao nhất; do đó cần giới hạn ở các critical user journeys (smoke flows).',
    examTip:
      'Gặp từ khóa "toàn bộ hành trình từ UI đến backend thật/staging" và "chậm, dễ vỡ (brittle/flaky)" -> đó là đặc trưng của End-to-End Test.',
  },
  {
    id: 'MAD-TEST-09',
    topicId: 'MAD-TEST',
    difficulty: 'easy',
    keywords: ['Emulator', 'Test Automation'],
    question:
      'Ưu điểm nổi bật nhất khi sử dụng Android Emulator / iOS Simulator trong quy trình Test Automation là gì?',
    options: [
      'Đo chính xác mức hao pin của chip GPS và tốc độ nóng máy thực tế tương đương điện thoại vật lý.',
      'Phát hiện đầy đủ mọi lỗi riêng biệt do trình quản lý bộ nhớ tùy biến của từng hãng phần cứng (OEM) gây ra.',
      'Dễ dàng khởi tạo tự động trên máy chủ CI và kiểm thử nhanh ma trận nhiều kích thước màn hình, độ phân giải và phiên bản hệ điều hành.',
      'Cho phép bỏ qua hoàn toàn cơ chế xin Runtime Permission vì hệ điều hành trên máy ảo mặc định cấp mọi quyền nhạy cảm.',
    ],
    correctIndex: 2,
    explanation:
      'Emulator/Simulator cực kỳ linh hoạt và dễ mở rộng trong CI/CD: lập trình viên có thể tạo nhanh nhiều cấu hình thiết bị (điện thoại nhỏ, tablet, màn hình gập, Android API 26–35) với chi phí thấp và reset trạng thái sạch sẽ sau mỗi lần chạy. Ngược lại, các yếu tố phần cứng như pin, nhiệt độ và tùy biến OEM cần kiểm chứng trên thiết bị thật.',
    theory:
      'Emulator tối ưu cho khả năng mở rộng (scalability), tái lập môi trường sạch và kiểm thử đa cấu hình OS/màn hình trong Test Automation.',
    examTip:
      'Nhớ cặp đối lập: Emulator mạnh về CI scalability & ma trận OS/màn hình; Real Device mạnh về phần cứng, pin, cảm biến và lỗi OEM.',
  },
  {
    id: 'MAD-TEST-10',
    topicId: 'MAD-TEST',
    difficulty: 'easy',
    keywords: ['Test Automation', 'Unit Test'],
    question:
      'Lợi ích quan trọng nhất của việc tích hợp Test Automation chạy bộ Unit Test tự động trên mỗi Pull Request (PR) là gì?',
    options: [
      'Phát hiện sớm lỗi hồi quy (regression) ngay trước khi gộp mã nguồn vào nhánh chính, giảm chi phí sửa lỗi và tăng sự tự tin khi refactor.',
      'Loại bỏ hoàn toàn nhu cầu thực hiện Code Review vì mọi đoạn mã vượt qua bài test tự động đều đạt chuẩn kiến trúc.',
      'Tự động viết lại mã nguồn sản phẩm mỗi khi có một Test Case thất bại để đảm bảo pipeline luôn thành công.',
      'Đảm bảo ứng dụng chắc chắn không còn bất kỳ lỗi giao diện hay trải nghiệm người dùng nào trên tất cả các thiết bị.',
    ],
    correctIndex: 0,
    explanation:
      'Chạy Unit Test tự động trên từng Pull Request đóng vai trò chốt chặn chất lượng (quality gate) nhanh chóng: nếu thay đổi mới làm hỏng tính năng cũ (regression), tác giả nhận phản hồi ngay trong vài phút trước khi merge. Tuy nhiên, Test Automation bổ trợ chứ không thay thế Code Review hay kiểm thử UX khám phá.',
    theory:
      'Continuous Testing trên CI/CD rút ngắn vòng phản hồi (feedback loop), giúp lỗi được phát hiện ở giai đoạn rẻ nhất — ngay tại thời điểm phát triển thay vì sau khi phát hành.',
    examTip:
      'Mục tiêu cốt lõi của CI Test Automation là phát hiện regression sớm; cảnh giác với các đáp án cực đoan như "thay thế hoàn toàn Code Review/QA".',
  },
  {
    id: 'MAD-TEST-11',
    topicId: 'MAD-TEST',
    difficulty: 'medium',
    keywords: ['Test Case', 'Unit Test', 'Assertion'],
    question:
      'Quan sát hàm tính phí vận chuyển miễn phí cho đơn hàng từ 500_000đ trở lên và đoạn Unit Test bên dưới. Kỹ thuật thiết kế Test Case nào đang được áp dụng rõ rệt nhất?',
    codeSnippet: `fun calculateShippingFee(orderTotal: Long): Long {
    require(orderTotal >= 0) { "Order total must be non-negative" }
    return if (orderTotal >= 500_000L) 0L else 30_000L
}

@Test
fun shippingFee_boundaryValues_returnsExpectedFee() {
    assertEquals(30_000L, calculateShippingFee(499_999L))
    assertEquals(0L, calculateShippingFee(500_000L))
    assertEquals(0L, calculateShippingFee(500_001L))
}`,
    options: [
      'Kiểm thử hộp trắng theo độ phủ luồng dữ liệu giữa nhiều tiến trình bất đồng bộ.',
      'Kiểm thử tải (Load Testing) nhằm đánh giá hiệu năng tính toán ở lưu lượng lớn.',
      'Kiểm thử ngẫu nhiên (Fuzz Testing) bằng cách sinh chuỗi đầu vào hoàn toàn bất định.',
      'Phân tích giá trị biên (Boundary Value Analysis) tại ranh giới chuyển trạng thái 500_000đ.',
    ],
    correctIndex: 3,
    explanation:
      'Bài test tập trung kiểm tra chính xác điểm biên (500_000L) và hai giá trị liền kề hai phía (499_999L và 500_001L). Đây là kỹ thuật Boundary Value Analysis nhằm bắt các lỗi off-by-one cực kỳ phổ biến như viết nhầm `>` thành `>=`. Các lựa chọn khác không liên quan đến logic biên đơn giản này.',
    theory:
      'Phân tích giá trị biên (BVA) kết hợp phân vùng tương đương (Equivalence Partitioning) giúp phát hiện lỗi lệch một đơn vị (off-by-one) với số lượng Test Case tối thiểu.',
    examTip:
      'Thấy cặp giá trị sát ranh giới như `n-1`, `n`, `n+1` (ví dụ 499_999 / 500_000 / 500_001) -> chắc chắn là Boundary Value Analysis.',
  },
  {
    id: 'MAD-TEST-12',
    topicId: 'MAD-TEST',
    difficulty: 'medium',
    keywords: ['Mock', 'Unit Test', 'Assertion'],
    question:
      'Trong đoạn Unit Test sử dụng thư viện MockK dưới đây, dòng lệnh `coVerify(exactly = 1) { orderApi.submitOrder(sampleRequest) }` dùng để kiểm chứng điều gì?',
    codeSnippet: `@Test
fun placeOrder_validRequest_submitsOnceToRemoteApi() = runTest {
    val orderApi = mockk<OrderApi>()
    coEvery { orderApi.submitOrder(any()) } returns OrderResponse(id = "ORD-1")
    val useCase = PlaceOrderUseCase(orderApi)

    val result = useCase.execute(sampleRequest)

    assertEquals("ORD-1", result.id)
    coVerify(exactly = 1) { orderApi.submitOrder(sampleRequest) }
}`,
    options: [
      'Kiểm tra xem máy chủ thật có trả về mã HTTP 200 trong vòng 1 giây hay không.',
      'Kiểm chứng tương tác rằng hàm suspend `orderApi.submitOrder` đã được gọi đúng 1 lần với đối số `sampleRequest`.',
      'Thay thế dữ liệu trả về của `orderApi.submitOrder` bằng một bản sao lưu trong SQLite cục bộ.',
      'Bắt buộc thư viện MockK thực thi lại hàm `submitOrder` thêm một lần nữa nếu lần gọi đầu tiên thất bại.',
    ],
    correctIndex: 1,
    explanation:
      'Trong MockK, `coEvery` định nghĩa hành vi giả lập cho hàm `suspend`, còn `coVerify(exactly = 1)` thực hiện behavior verification: xác nhận phương thức bất đồng bộ `submitOrder` đã được triệu gọi đúng một lần với đúng tham số `sampleRequest` (tránh lỗi gửi trùng đơn hàng). Không có kết nối máy chủ thật hay SQLite nào ở đây.',
    theory:
      'Mock dùng `stubbing` (ví dụ `coEvery`) để kiểm soát giá trị trả về và `verification` (ví dụ `coVerify`) để xác minh side-effect/tương tác với thành phần phụ thuộc.',
    examTip:
      'Trong MockK: tiền tố `co` (`coEvery`, `coVerify`) dành cho hàm `suspend` (Coroutines); `Verify` luôn mang nghĩa kiểm chứng lời gọi.',
  },
  {
    id: 'MAD-TEST-13',
    topicId: 'MAD-TEST',
    difficulty: 'medium',
    keywords: ['Fake', 'Mock', 'Unit Test'],
    question:
      'Quan sát lớp `FakeTaskRepository` dưới đây dùng cho Unit Test của `TaskViewModel`. Vì sao nhiều kỹ sư Android ưu tiên dùng Fake này thay vì cấu hình nhiều Mock cho Repository?',
    codeSnippet: `class FakeTaskRepository : TaskRepository {
    private val tasks = MutableStateFlow<List<Task>>(emptyList())

    override fun observeTasks(): Flow<List<Task>> = tasks

    override suspend fun addTask(task: Task) {
        tasks.value = tasks.value + task
    }
}`,
    options: [
      'Vì Fake mô phỏng hành vi lưu trữ và phát luồng Flow nhất quán, giúp kiểm tra trạng thái thật của ViewModel và ít bị vỡ khi refactor nội bộ.',
      'Vì Fake tự động sinh ra toàn bộ Test Case cho ViewModel mà lập trình viên không cần viết bất kỳ Assertion nào.',
      'Vì Fake có thể bỏ qua hoàn toàn các interface trong Kotlin và gọi trực tiếp vào trường private của ViewModel.',
      'Vì Fake biên dịch thành tệp APK chạy trên Emulator nhanh hơn so với Mock vốn chỉ chạy được trên thiết bị vật lý.',
    ],
    correctIndex: 0,
    explanation:
      'FakeTaskRepository triển khai đầy đủ hợp đồng của `TaskRepository` bằng `MutableStateFlow` trong bộ nhớ. Khi gọi `addTask`, `observeTasks()` tự động phát ra danh sách mới y như Repository thật — nhờ đó bài test kiểm chứng được kết quả đầu ra tự nhiên, tái sử dụng được ở nhiều file test và không phụ thuộc vào thứ tự gọi nội bộ như Mock.',
    theory:
      'Fake giúp kiểm thử theo hành vi và trạng thái (state-based testing), giảm sự phụ thuộc chặt vào chi tiết triển khai và dễ chia sẻ giữa nhiều bộ Unit Test.',
    examTip:
      'Khi thành phần phụ thuộc có trạng thái (như Repository lưu & phát Flow), Fake in-memory thường sạch và bền hơn Mock rất nhiều.',
  },
  {
    id: 'MAD-TEST-14',
    topicId: 'MAD-TEST',
    difficulty: 'medium',
    keywords: ['Repository Test', 'Fake', 'Unit Test'],
    question:
      'Khi viết Repository Test cho một ứng dụng theo chiến lược Offline-first (gọi API lấy bài viết mới, nếu lỗi mạng thì trả về dữ liệu cache cục bộ), kịch bản kiểm thử nào sau đây là quan trọng nhất cần có?',
    options: [
      'Kiểm tra xem cỡ chữ tiêu đề bài viết có tự động phóng to khi bật chế độ Accessibility hay không.',
      'Kiểm tra xem biểu tượng ứng dụng có hiển thị sắc nét trên các màn hình mật độ xxhdpi hay không.',
      'Giả lập RemoteDataSource ném IOException và xác nhận Repository vẫn trả về dữ liệu hợp lệ đã lưu sẵn trong FakeLocalDataSource.',
      'Đo thời gian khởi động lạnh (cold start) của Activity chính trên máy chủ sản xuất sau khi cài bản cập nhật.',
    ],
    correctIndex: 2,
    explanation:
      'Trách nhiệm cốt lõi của Repository là điều phối giữa nguồn từ xa (Remote) và nguồn cục bộ (Local Cache), bao gồm cả cơ chế fallback khi mất kết nối. Giả lập `IOException` ở Remote và kiểm chứng Repository trả đúng dữ liệu từ FakeLocalDataSource xác minh chính xác hành vi offline. Các lựa chọn còn lại thuộc về UI/Accessibility hoặc Performance Monitoring.',
    theory:
      'Repository Test tập trung vào 3 trọng tâm: đồng bộ Remote -> Local cache, chiến lược fallback khi lỗi mạng/offline, và ánh xạ dữ liệu/lỗi giữa Data Layer với Domain Layer.',
    examTip:
      'Gặp câu hỏi về Repository Test -> luôn nghĩ tới bộ ba: Remote + Local Cache + Error Mapping/Offline Fallback.',
  },
  {
    id: 'MAD-TEST-15',
    topicId: 'MAD-TEST',
    difficulty: 'medium',
    keywords: ['Unit Test', 'Fake', 'Assertion'],
    question:
      'Trong đoạn Unit Test cho `ProfileViewModel` dùng Kotlin Coroutines dưới đây, mục đích của `runTest` kết hợp `StandardTestDispatcher` và `advanceUntilIdle()` là gì?',
    codeSnippet: `@Test
fun loadProfile_success_updatesUiStateToLoaded() = runTest {
    val dispatcher = StandardTestDispatcher(testScheduler)
    val vm = ProfileViewModel(FakeProfileRepository(sampleUser), dispatcher)

    vm.loadProfile("u-42")
    advanceUntilIdle()

    assertEquals(UiState.Success(sampleUser), vm.uiState.value)
}`,
    options: [
      'Tạo ra nhiều luồng vật lý chạy ngẫu nhiên trên CPU để kiểm tra độ ổn định phần cứng của thiết bị.',
      'Kiểm soát thời gian ảo và chạy hết các coroutine đang chờ một cách tất định, tránh phải dùng `Thread.sleep` gây chậm và flaky.',
      'Tự động hủy bỏ tất cả các hàm `suspend` trong ViewModel để bài test luôn kết thúc thành công kể cả khi có ngoại lệ.',
      'Chuyển toàn bộ mã nguồn Coroutines sang chạy trên Main Thread thực của Android Emulator trong quá trình kiểm thử.',
    ],
    correctIndex: 1,
    explanation:
      '`runTest` cùng `StandardTestDispatcher` sử dụng bộ lập lịch ảo (`TestCoroutineScheduler`). Lệnh `advanceUntilIdle()` đẩy thời gian ảo tiến tới cho đến khi mọi coroutine đã lên lịch hoàn tất tức thì mà không chờ thời gian thực, giúp bài Unit Test vừa nhanh vừa hoàn toàn tất định (deterministic).',
    theory:
      'Khi kiểm thử mã bất đồng bộ (Coroutines/Async), cần tiêm (inject) `CoroutineDispatcher` để thay bằng `TestDispatcher` trong Unit Test, đảm bảo không phụ thuộc tốc độ CPU hay `Thread.sleep`.',
    examTip:
      'Thấy `runTest`, `StandardTestDispatcher`, `advanceUntilIdle()` -> từ khóa là "thời gian ảo (virtual time)", "tất định", "không cần Thread.sleep".',
  },
  {
    id: 'MAD-TEST-16',
    topicId: 'MAD-TEST',
    difficulty: 'medium',
    keywords: ['UI Test', 'Assertion', 'Test Case'],
    question:
      'Quan sát đoạn Jetpack Compose UI Test bên dưới. Vì sao việc định vị nút bấm qua `onNodeWithTag("submit_order_btn")` (hoặc contentDescription/semantics) được khuyến khích hơn so với nhấn theo tọa độ pixel `(x, y)`?',
    codeSnippet: `@Test
fun checkoutScreen_emptyAddress_showsValidationError() {
    composeTestRule.setContent { CheckoutScreen(viewModel) }

    composeTestRule.onNodeWithTag("submit_order_btn").performClick()

    composeTestRule.onNodeWithText("Vui lòng nhập địa chỉ giao hàng")
        .assertIsDisplayed()
}`,
    options: [
      'Vì `onNodeWithTag` bỏ qua hoàn toàn cây giao diện nên bài test có thể chạy trực tiếp trên máy chủ backend.',
      'Vì nhấn theo tọa độ pixel không được hỗ trợ trong hệ điều hành Android ở bất kỳ phiên bản nào.',
      'Vì `onNodeWithTag` tự động sửa lỗi bố cục nếu nút bấm bị che khuất bởi bàn phím ảo trên màn hình nhỏ.',
      'Vì định vị theo semantics/`testTag` độc lập với kích thước màn hình, mật độ điểm ảnh và thay đổi nhỏ về bố cục, giúp UI Test ít bị vỡ.',
    ],
    correctIndex: 3,
    explanation:
      'Tọa độ pixel `(x, y)` thay đổi theo từng kích thước màn hình, tỷ lệ khung hình, cỡ chữ hệ thống (font scale) và bất kỳ chỉnh sửa padding nào, khiến test cực kỳ dễ vỡ. Định vị qua cây ngữ nghĩa (Semantics Tree: text, contentDescription, testTag) đảm bảo UI Test ổn định trên nhiều cấu hình thiết bị và còn hỗ trợ tốt Accessibility.',
    theory:
      'Jetpack Compose Testing dựa trên Semantics Tree để tìm node, thực hiện action và kiểm chứng trạng thái, giúp tách biệt bài kiểm thử khỏi vị trí tọa độ vật lý trên màn hình.',
    examTip:
      'Trong UI Test di động, luôn ưu tiên locator ngữ nghĩa (contentDescription/text/testTag/accessibilityIdentifier), tránh tuyệt đối tọa độ pixel cứng.',
  },
  {
    id: 'MAD-TEST-17',
    topicId: 'MAD-TEST',
    difficulty: 'medium',
    keywords: ['UI Test', 'Test Automation'],
    question:
      'Trong kiểm thử giao diện tự động (UI Test), việc chèn `Thread.sleep(3000)` để chờ tải dữ liệu trước khi kiểm chứng thường gây ra vấn đề gì và giải pháp thay thế chuẩn là gì?',
    options: [
      'Gây chậm bộ test và tạo ra Flaky Test khi máy CI chạy chậm hơn 3 giây; nên thay bằng cơ chế đồng bộ như IdlingResource hoặc `waitUntil` có timeout rõ ràng.',
      'Gây lỗi biên dịch ngay lập tức vì Kotlin cấm sử dụng `Thread.sleep` trong mọi lớp kiểm thử có annotation `@Test`.',
      'Làm xóa toàn bộ dữ liệu trong Room Database sau 3 giây; nên thay bằng cách tăng thời gian ngủ lên 30 giây cố định.',
      'Khiến Espresso không thể chụp ảnh màn hình lỗi; nên thay bằng việc tắt toàn bộ tác vụ bất đồng bộ trong ứng dụng sản phẩm.',
    ],
    correctIndex: 0,
    explanation:
      'Chờ cứng bằng `Thread.sleep(3000)` có hai nhược điểm nghiêm trọng: luôn lãng phí đủ 3 giây dù dữ liệu đã xong sau 100ms, và vẫn thất bại ngẫu nhiên (flaky) nếu Emulator trên CI bị tải nặng quá 3 giây. Giải pháp chuẩn là dùng `IdlingResource` (Espresso) hoặc `waitUntil` (Compose Testing) để tiếp tục ngay khi trạng thái mong đợi xuất hiện.',
    theory:
      'Flaky Test làm xói mòn niềm tin của cả nhóm vào Test Automation; nguyên nhân phổ biến nhất trên UI Test là chờ theo thời gian cứng thay vì đồng bộ theo điều kiện trạng thái.',
    examTip:
      'Thấy `Thread.sleep` trong UI Test -> gần như chắc chắn là anti-pattern gây Flaky Test; đáp án đúng luôn gắn với `IdlingResource` / `waitUntil`.',
  },
  {
    id: 'MAD-TEST-18',
    topicId: 'MAD-TEST',
    difficulty: 'medium',
    keywords: ['Integration Test', 'Repository Test', 'Fake'],
    question:
      'Đoạn mã dưới đây khởi tạo Room Database bằng `inMemoryDatabaseBuilder` trong `@Before` và đóng lại trong `@After`. Phát biểu nào mô tả đúng nhất bản chất và lợi ích của cách làm này?',
    codeSnippet: `@Before
fun setup() {
    db = Room.inMemoryDatabaseBuilder(
        ApplicationProvider.getApplicationContext(),
        AppDatabase::class.java
    ).allowMainThreadQueries().build()
    noteDao = db.noteDao()
}

@After
fun tearDown() {
    db.close()
}`,
    options: [
      'Đây là End-to-End Test kết nối trực tiếp tới máy chủ dữ liệu production để đồng bộ bảng ghi chú.',
      'Đây là UI Test kiểm tra bố cục RecyclerView hiển thị danh sách ghi chú trên màn hình chính.',
      'Đây là Integration Test giữa DAO và SQLite thật trong RAM, giúp xác minh truy vấn SQL thực sự đồng thời tự động xóa sạch dữ liệu sau mỗi Test Case.',
      'Đây là Mock hoàn toàn lớp DAO nên các câu lệnh SQL sai cú pháp sẽ không bao giờ bị phát hiện khi chạy test.',
    ],
    correctIndex: 2,
    explanation:
      '`inMemoryDatabaseBuilder` tạo một cơ sở dữ liệu SQLite thực sự nằm trong bộ nhớ RAM: các câu lệnh `@Query`, ràng buộc khóa ngoại, `@Insert(onConflict = ...)` đều được SQLite thực thi thật nên phát hiện chính xác lỗi SQL. Khi `db.close()` chạy ở `@After`, toàn bộ dữ liệu biến mất, đảm bảo cô lập tuyệt đối giữa các bài test.',
    theory:
      'In-memory Room Database đóng vai trò vừa là Fake lưu trữ tạm thời vừa cho phép chạy Integration Test xác minh trực tiếp truy vấn SQL và schema mà không làm bẩn bộ nhớ đĩa.',
    examTip:
      'Nhớ cặp công dụng của `inMemoryDatabaseBuilder`: (1) chạy SQL thật với DAO để bắt lỗi query, (2) dữ liệu tự mất sau `db.close()` để cô lập test.',
  },
  {
    id: 'MAD-TEST-19',
    topicId: 'MAD-TEST',
    difficulty: 'medium',
    keywords: ['Emulator', 'UI Test', 'Test Automation'],
    question:
      'Nhóm phát triển đã chạy toàn bộ bộ UI Test thành công trên Android Emulator trên CI, nhưng người dùng trên một số dòng điện thoại thật vẫn báo lỗi crash khi mở màn hình quét mã QR và nền chạy ngầm bị tắt đột ngột. Nguyên nhân nào giải thích hợp lý nhất cho khoảng trống kiểm thử này?',
    options: [
      'Vì Emulator không hỗ trợ biên dịch mã nguồn Kotlin Coroutines nên toàn bộ tác vụ ngầm đều bị bỏ qua.',
      'Vì JUnit không cho phép chạy các bài kiểm thử liên quan đến giao diện người dùng trên môi trường CI.',
      'Vì file APK cài trên Emulator luôn bị lược bỏ hoàn toàn phần mã xử lý ngoại lệ để giảm thời gian chạy.',
      'Vì Emulator chỉ mô phỏng phần mềm chuẩn, khó tái hiện các đặc thù phần cứng (camera thực, cảm biến, bộ nhớ thấp) và chính sách quản lý pin/nền riêng của từng hãng sản xuất (OEM).',
    ],
    correctIndex: 3,
    explanation:
      'Emulator chạy ảnh hệ điều hành chuẩn (AOSP/Google APIs) với camera ảo và tài nguyên phần cứng của máy chủ, nên không phản ánh đầy đủ lỗi trình điều khiển camera thực, áp lực RAM thực hay cơ chế giết tiến trình nền khắt khe của các OEM (Xiaomi, Samsung, Oppo...). Vì vậy vẫn cần kiểm thử chọn lọc trên thiết bị thật hoặc Device Farm.',
    theory:
      'Emulator phù hợp cho vòng lặp kiểm thử nhanh hàng ngày, còn thiết bị thật (Real Device / Cloud Device Farm) là bắt buộc để xác minh phần cứng, hiệu năng thực và hành vi đặc thù của OEM.',
    examTip:
      'Thấy lỗi liên quan đến camera thật, GPS, Bluetooth, pin, nhiệt độ hoặc hãng điện thoại (OEM) -> Emulator không đủ, cần Real Device.',
  },
  {
    id: 'MAD-TEST-20',
    topicId: 'MAD-TEST',
    difficulty: 'medium',
    keywords: ['Test Case', 'Assertion', 'Unit Test'],
    question:
      'Khi thiết kế bộ Test Case cho một hàm đăng ký tài khoản `register(email, password)`, tại sao chỉ kiểm tra "Happy Path" (dữ liệu hợp lệ) là chưa đủ và cần bổ sung các "Negative / Edge Test Cases"?',
    options: [
      'Vì khung kiểm thử JUnit yêu cầu mỗi lớp test phải có số lượng hàm lỗi đúng bằng số lượng hàm thành công mới cho biên dịch.',
      'Vì phần lớn lỗi nghiêm trọng trên ứng dụng di động xảy ra ở đầu vào bất hợp lệ, trạng thái rỗng/biên hoặc lỗi hệ thống, cần kiểm chứng rõ bằng các Assertion như `assertThrows` / kết quả lỗi mong đợi.',
      'Vì các bài kiểm thử Happy Path không thể sử dụng Assertion nên không thể tự động hóa trong CI.',
      'Vì Negative Test Case giúp tăng tốc độ thực thi của hàm đăng ký trên máy người dùng cuối.',
    ],
    correctIndex: 1,
    explanation:
      'Happy Path chỉ xác minh luồng lý tưởng khi mọi thứ suôn sẻ. Trong thực tế người dùng dễ nhập email sai định dạng, mật khẩu rỗng/quá ngắn, ký tự đặc biệt hoặc gặp lỗi mạng. Thiết kế Negative/Edge Test Cases kèm `assertThrows` hoặc kiểm chứng đối tượng `Result.Error` đảm bảo ứng dụng xử lý lỗi duyên dáng thay vì crash.',
    theory:
      'Một bộ Test Case hoàn chỉnh phải bao phủ cả Happy Path (luồng chuẩn), Edge Cases (giá trị biên, danh sách rỗng, chuỗi cực dài) và Error/Negative Paths (đầu vào sai, ngoại lệ).',
    examTip:
      'Đừng chỉ test khi "mọi thứ đều đúng" — đề thi rất hay hỏi về giá trị rỗng, null, biên âm/0 và ngoại lệ kỳ vọng (`assertThrows`).',
  },
  {
    id: 'MAD-TEST-21',
    topicId: 'MAD-TEST',
    difficulty: 'medium',
    keywords: ['Assertion', 'Mock', 'Unit Test'],
    question:
      'Nguyên tắc "kiểm thử hành vi công khai (public behavior/state) thay vì chi tiết triển khai nội bộ (implementation details)" trong Unit Test có ý nghĩa thực tế gì?',
    options: [
      'Cho phép tái cấu trúc (refactor) thuật toán hoặc tách hàm private bên trong lớp mà các bài Unit Test hiện có vẫn PASS miễn là hành vi đầu ra không đổi.',
      'Cấm tuyệt đối việc sử dụng mọi lớp có phạm vi `private` trong toàn bộ dự án để mọi thuộc tính đều kiểm tra được trực tiếp.',
      'Chỉ viết Assertion kiểm tra tên của từng hàm nội bộ đã được gọi theo đúng thứ tự từng dòng mã.',
      'Bỏ qua việc kiểm tra giá trị trả về của hàm và chỉ kiểm tra số lượng đối tượng được cấp phát trong bộ nhớ heap.',
    ],
    correctIndex: 0,
    explanation:
      'Nếu Unit Test gắn chặt vào chi tiết nội bộ (ví dụ verify từng bước gọi hàm helper hay đọc biến private qua reflection), bất kỳ lần refactor tối ưu mã nguồn nào cũng làm hàng loạt test hỏng dù tính năng vẫn chạy đúng. Kiểm thử qua giao diện công khai và Assertion lên trạng thái/kết quả đầu ra giúp bộ test bền vững khi bảo trì.',
    theory:
      'Unit Test tốt kiểm tra "cái gì" (WHAT — đầu ra và trạng thái quan sát được) thay vì "như thế nào" (HOW — từng bước triển khai nội bộ), nhờ đó hỗ trợ refactor an toàn.',
    examTip:
      'Nhớ câu thần chú: "Test behavior/state (WHAT), not implementation details (HOW)" — test hỏng khi refactor mà hành vi không đổi là dấu hiệu test quá giòn.',
  },
  {
    id: 'MAD-TEST-22',
    topicId: 'MAD-TEST',
    difficulty: 'medium',
    keywords: ['Repository Test', 'Mock', 'Test Case'],
    question:
      'Trong một Repository Test cho `AuthRepository`, máy chủ API trả về mã lỗi HTTP 401 Unauthorized khi phiên đăng nhập hết hạn. Điều nào sau đây là mục tiêu kiểm chứng đúng đắn nhất của bài test này?',
    options: [
      'Kiểm tra xem màn hình đăng nhập có đổ bóng nút bấm đúng theo chuẩn Material Design 3 hay không.',
      'Kiểm tra xem trình duyệt Chrome trên thiết bị có mở được trang chủ công ty hay không.',
      'Kiểm chứng rằng `AuthRepository` ánh xạ lỗi HTTP 401 thành `DomainError.SessionExpired` (và xóa token cục bộ nếu yêu cầu) thay vì để rò rỉ ngoại lệ HTTP thô lên tầng UI.',
      'Kiểm chứng rằng máy chủ backend đã ghi lại địa chỉ IP của máy chạy CI vào bảng nhật ký đăng nhập.',
    ],
    correctIndex: 2,
    explanation:
      'Một vai trò quan trọng của Repository là che giấu chi tiết hạ tầng (như `HttpException(401)` của Retrofit) và chuyển đổi thành mô hình lỗi nghiệp vụ rõ nghĩa (`DomainError.SessionExpired`), đồng thời thực hiện hành động dọn dẹp dữ liệu cục bộ tương ứng. Nhờ đó ViewModel và UI không bị phụ thuộc chặt vào thư viện mạng.',
    theory:
      'Repository Test cần kiểm chứng việc chuyển đổi DTO/HTTP Exception thành Domain Model/Domain Error nhất quán để bảo vệ ranh giới giữa Data Layer và Logic/UI Layer.',
    examTip:
      'Repository đứng giữa Data và Logic Layer -> kiểm tra ánh xạ dữ liệu, ánh xạ lỗi (error mapping) và đồng bộ cache là trọng tâm hàng đầu.',
  },
  {
    id: 'MAD-TEST-23',
    topicId: 'MAD-TEST',
    difficulty: 'medium',
    keywords: ['Test Automation', 'Emulator', 'Integration Test'],
    question:
      'Công cụ Robolectric thường được sử dụng trong chiến lược Test Automation cho Android nhằm giải quyết bài toán nào, và hạn chế chính của nó là gì?',
    options: [
      'Tự động chuyển đổi mã nguồn Android Kotlin sang ứng dụng iOS Swift để chạy song song trên iOS Simulator.',
      'Cho phép chạy các bài kiểm thử cần Android framework API (Context, SharedPreferences, Room) trực tiếp trên JVM nhanh hơn Emulator, nhưng chỉ mô phỏng Android API nên không thay thế hoàn toàn kiểm thử render thực tế trên Emulator/thiết bị thật.',
      'Thay thế trình biên dịch Gradle bằng công cụ chạy trên thiết bị thật giúp tăng độ chân thực đồ họa OpenGL lên 100%.',
      'Chỉ dùng để tạo dữ liệu mẫu JSON cho máy chủ backend và không thể thực thi các bài Integration Test trên máy phát triển.',
    ],
    correctIndex: 1,
    explanation:
      'Robolectric cung cấp các lớp "shadow" mô phỏng hành vi của Android SDK ngay trên JVM cục bộ, giúp các bài Integration Test hoặc Compose/View test nhẹ chạy nhanh trên CI mà không cần khởi động Emulator. Tuy nhiên, vì là bản mô phỏng nên vẫn có thể khác biệt nhỏ về rendering, animation hay hành vi hệ điều hành thật so với Emulator/Real Device.',
    theory:
      'Robolectric nằm ở vùng giao thoa giữa Local Unit Test và Instrumented Test: tốc độ nhanh gần bằng JVM test nhưng độ chân thực thấp hơn so với chạy trên Android OS thật.',
    examTip:
      'Nhớ đặc trưng Robolectric: "Chạy Android API trên JVM (nhanh, không cần Emulator) bằng cơ chế Shadow, nhưng độ chân thực không bằng thiết bị thật".',
  },
  {
    id: 'MAD-TEST-24',
    topicId: 'MAD-TEST',
    difficulty: 'hard',
    keywords: ['Mock', 'Fake', 'Unit Test'],
    question:
      'Một đội phát triển phàn nàn rằng mỗi lần họ tối ưu hóa cách `CheckoutViewModel` gọi nội bộ các phương thức hỗ trợ, hơn 40 bài Unit Test bị thất bại dù chức năng thanh toán hoạt động hoàn toàn đúng. Khi đọc mã test, ta thấy đầy rẫy các lệnh `verifyOrder` và Mock lồng Mock trả về Mock. Đây là biểu hiện của vấn đề gì và hướng khắc phục tối ưu là gì?',
    options: [
      'Thiếu số lượng Mock cần thiết; cần tạo thêm các Mock chi tiết hơn cho từng biến cục bộ bên trong ViewModel.',
      'Lỗi do dùng `assertEquals` quá nhiều; cần xóa toàn bộ Assertion kiểm tra trạng thái để chỉ giữ lại các lệnh `verifyOrder`.',
      'Lỗi do chạy trên JVM thay vì Emulator; cần chuyển toàn bộ 40 bài Unit Test này thành End-to-End Test chạy trên máy chủ staging.',
      'Anti-pattern Over-mocking (lạm dụng Mock và kiểm chứng quá sâu chi tiết triển khai) gây ra Brittle Tests; nên thay phần lớn Mock bằng Fake hoặc đối tượng thật nhẹ và chuyển sang kiểm chứng trạng thái đầu ra.',
    ],
    correctIndex: 3,
    explanation:
      'Over-mocking — đặc biệt là "mock trả về mock" và `verifyOrder` cho từng bước nội bộ — khiến mã test trở thành bản sao cứng nhắc của mã sản phẩm (Brittle Test). Khi refactor, test vỡ hàng loạt dù hành vi đúng. Cách khắc phục là dùng đối tượng thật cho Value Object/Mapper, dùng Fake cho Repository/DataSource, và chỉ dùng Mock ở ranh giới side-effect thực sự quan trọng.',
    theory:
      'Over-mocking làm tăng chi phí bảo trì test và tạo cảm giác an toàn giả (test chỉ chứng minh code gọi đúng như Mock đã khai báo chứ không chứng minh hệ thống chạy đúng).',
    examTip:
      'Thấy dấu hiệu "refactor nhỏ -> hàng loạt test đỏ dù tính năng đúng" + "mock lồng mock / verifyOrder" -> chọn ngay Over-mocking & chuyển sang Fake/state verification.',
  },
  {
    id: 'MAD-TEST-25',
    topicId: 'MAD-TEST',
    difficulty: 'hard',
    keywords: ['Test Case', 'Unit Test', 'Test Automation'],
    question:
      'Quan sát lớp kiểm thử bên dưới. Khi chạy từng hàm riêng lẻ trong IDE thì cả hai đều PASS, nhưng khi chạy toàn bộ bộ test trên CI theo thứ tự ngẫu nhiên hoặc song song thì `testEmptyCartTotal` thỉnh thoảng FAIL. Nguyên nhân gốc rễ là gì?',
    codeSnippet: `object CartStore {
    val items = mutableListOf<CartItem>()
}

class CartTest {
    @Test
    fun testAddItemIncreasesTotal() {
        CartStore.items.add(CartItem("Book", 100_000L))
        assertEquals(100_000L, calculateTotal(CartStore.items))
    }

    @Test
    fun testEmptyCartTotal() {
        assertEquals(0L, calculateTotal(CartStore.items))
    }
}`,
    options: [
      'Do hàm `assertEquals` không hỗ trợ so sánh kiểu dữ liệu `Long` trên môi trường CI Linux.',
      'Do `CartTest` thiếu annotation `@RunWith(AndroidJUnit4::class)` nên không khởi động được Emulator.',
      'Do vi phạm tính cô lập (Test Isolation): hai Test Case dùng chung trạng thái khả biến toàn cục (`object CartStore`) mà không khởi tạo mới hoặc dọn sạch giữa các lần chạy.',
      'Do danh sách `mutableListOf` trong Kotlin tự động sinh thêm phần tử ngẫu nhiên khi chạy trên luồng nền.',
    ],
    correctIndex: 2,
    explanation:
      'Vì `CartStore` là singleton (`object`) chứa trạng thái khả biến toàn cục, nếu `testAddItemIncreasesTotal` chạy trước `testEmptyCartTotal`, phần tử `"Book"` vẫn còn nằm trong `CartStore.items`, làm `testEmptyCartTotal` nhận tổng `100_000L` thay vì `0L`. Mỗi Test Case phải độc lập hoàn toàn (dùng thể hiện mới qua DI hoặc reset sạch trạng thái trong `@Before`/`@After`).',
    theory:
      'Nguyên tắc FIRST trong Unit Test nhấn mạnh Independent/Isolated (độc lập) và Repeatable (lặp lại nhất quán): thứ tự thực thi Test Case không bao giờ được ảnh hưởng tới kết quả.',
    examTip:
      'Test chạy lẻ PASS, chạy chung lúc PASS lúc FAIL -> nghi ngay lỗi dùng chung mutable state (singleton/static/DB không reset) gây mất Test Isolation.',
  },
  {
    id: 'MAD-TEST-26',
    topicId: 'MAD-TEST',
    difficulty: 'hard',
    keywords: ['End-to-End Test', 'Test Automation', 'Emulator'],
    question:
      'Một dự án gắn 25 bài End-to-End Test (gọi staging backend thật) làm điều kiện bắt buộc cho mọi Pull Request. Kết quả là mỗi PR phải chờ 45 phút và thường xuyên bị chặn bởi lỗi bảo trì hoặc độ trễ từ staging backend. Giải pháp kiến trúc CI/CD nào tối ưu nhất?',
    options: [
      'Chặn PR bằng bộ Unit Test, Integration Test và UI Test cô lập dùng dữ liệu giả lập cục bộ (nhanh, ổn định); chuyển bộ E2E Test gọn nhẹ sang chạy theo lịch định kỳ (nightly) và giai đoạn trước phát hành (pre-release).',
      'Xóa toàn bộ Unit Test và Integration Test để dành 100% tài nguyên máy chủ CI cho 25 bài End-to-End Test.',
      'Cấu hình CI tự động bỏ qua mọi lỗi thất bại của bài kiểm thử để lập trình viên có thể merge Pull Request ngay lập tức.',
      'Yêu cầu mọi lập trình viên tự chạy thủ công 25 bài End-to-End Test bằng tay trên điện thoại cá nhân thay vì dùng CI.',
    ],
    correctIndex: 0,
    explanation:
      'Một PR gate tốt phải nhanh (thường dưới 5–10 phút) và hoàn toàn tất định, không phụ thuộc vào trạng thái thất thường của môi trường staging bên ngoài. Việc chạy Unit + Integration + Hermetic UI Test trên mỗi PR, đồng thời chạy E2E smoke test ở pipeline nightly/pre-release cân bằng hoàn hảo giữa tốc độ phát triển và độ an toàn khi phát hành.',
    theory:
      'Hermetic Testing (kiểm thử khép kín không phụ thuộc mạng ngoài) giúp PR pipeline nhanh và ổn định; E2E Test với backend thật nên đặt ở tầng kiểm chứng định kỳ hoặc cổng pre-release.',
    examTip:
      'Đừng bao giờ để staging backend không ổn định chặn mọi PR; tách Hermetic tests (trên PR) khỏi E2E tests (nightly / pre-release).',
  },
  {
    id: 'MAD-TEST-27',
    topicId: 'MAD-TEST',
    difficulty: 'hard',
    keywords: ['Test Automation', 'Assertion', 'Test Case'],
    question:
      'Báo cáo Test Automation của một mô-đun thanh toán đạt 92% Line Code Coverage, nhưng sau khi phát hành vẫn xảy ra lỗi tính sai chiết khấu nghiêm trọng. Nhận định nào giải thích chính xác nhất giới hạn của chỉ số Code Coverage?',
    options: [
      'Code Coverage trên 90% bị xem là quá cao và tự động làm tắt các câu lệnh kiểm tra biên trong trình biên dịch Kotlin.',
      'Chỉ số Line Coverage chỉ đo được mã nguồn chạy trên thiết bị thật nên không bao gồm các bài Unit Test trên JVM.',
      'Nếu Line Coverage đạt trên 90% thì nguyên nhân chắc chắn 100% đến từ lỗi phần cứng của điện thoại người dùng.',
      'Line Coverage chỉ cho biết dòng lệnh đã được thực thi qua trong lúc test, chứ không đảm bảo chất lượng Assertion, độ phủ đủ các nhánh điều kiện/giá trị biên hay tính đúng đắn của yêu cầu nghiệp vụ.',
    ],
    correctIndex: 3,
    explanation:
      'Một bài test có thể chạy qua gần như mọi dòng code (đạt >90% line coverage) nhưng lại có Assertion lỏng lẻo (chỉ kiểm tra khác null), bỏ sót nhánh điều kiện kết hợp (branch coverage) hoặc kiểm thử sai công thức nghiệp vụ. Vì thế Code Coverage chỉ là công cụ phát hiện vùng chưa được test, không phải thước đo tuyệt đối về chất lượng hay việc "không còn bug".',
    theory:
      'Code Coverage cao là điều kiện cần tương đối chứ không phải điều kiện đủ để đảm bảo không có lỗi; chất lượng Test Case và độ chặt của Assertion (kiểm chứng bằng Mutation Testing) mới mang tính quyết định.',
    examTip:
      'Bẫy kinh điển: "90–100% coverage = không có bug" là SAI; coverage chỉ chứng minh dòng lệnh được chạy qua, không chứng minh kết quả được kiểm chứng đúng.',
  },
  {
    id: 'MAD-TEST-28',
    topicId: 'MAD-TEST',
    difficulty: 'hard',
    keywords: ['Integration Test', 'Repository Test', 'Mock'],
    question:
      'Trong một dự án Android dùng Retrofit + Moshi/Gson và Room, toàn bộ Unit Test cho `ProductRepository` (dùng Mock cho cả `ProductApi` và `ProductDao`) đều PASS, nhưng khi chạy thật ứng dụng lại bị lỗi do trường JSON từ API đổi tên từ `price_vnd` sang `priceVnd` và truy vấn SQL lọc/sắp xếp sai (hoặc `@RawQuery` sai tên cột). Bài kiểm thử nào sẽ bắt được đồng thời hai lỗi này ngay trên môi trường kiểm thử cục bộ?',
    options: [
      'Integration Test cho `ProductRepository` kết hợp `MockWebServer` (trả về JSON payload thực tế qua Retrofit thật) cùng `Room.inMemoryDatabaseBuilder` (chạy SQL thật trên `ProductDao`).',
      'Viết thêm nhiều bài Unit Test dùng MockK để cấu hình `coEvery { productApi.getProducts() }` trả về danh sách đối tượng Kotlin dựng sẵn.',
      'Chỉ cần tăng số lượng lệnh `verify(exactly = 1)` cho `productDao.insertAll()` trong các bài Unit Test hiện có.',
      'Chuyển sang kiểm thử tính khả dụng (Usability Testing) với người dùng mẫu trên bản thiết kế Figma.',
    ],
    correctIndex: 0,
    explanation:
      'Khi Mock trực tiếp `ProductApi` và `ProductDao`, tầng serialization JSON của Retrofit và trình thực thi SQL của Room hoàn toàn bị bỏ qua nên lỗi lệch tên trường JSON hay lỗi truy vấn SQL lúc chạy (như sai điều kiện lọc/sắp xếp hoặc `@RawQuery` sai tên cột) không thể lộ ra. Kết hợp `MockWebServer` (cho Retrofit parse JSON thật) và `inMemoryDatabaseBuilder` (cho Room chạy SQL thật) tạo ra Integration Test tầng Data cực kỳ giá trị và vẫn chạy nhanh, cô lập.',
    theory:
      'Mock ở quá sâu làm bỏ sót lỗi ở tầng serialization và truy vấn cơ sở dữ liệu; Integration Test tầng Data với `MockWebServer` + in-memory DB xác minh toàn bộ hợp đồng thực tế của Data Layer.',
    examTip:
      'Muốn bắt lỗi JSON mapping + SQL thật mà không phụ thuộc server ngoài -> combo vàng: `MockWebServer` (hoặc WireMock) + `Room.inMemoryDatabaseBuilder`.',
  },
  {
    id: 'MAD-TEST-29',
    topicId: 'MAD-TEST',
    difficulty: 'hard',
    keywords: ['Fake', 'Unit Test', 'Test Case'],
    question:
      'Hàm `isCouponValid(coupon: Coupon): Boolean` gọi trực tiếp `System.currentTimeMillis()` bên trong để kiểm tra mã giảm giá còn hạn hay không. Vì sao cách viết này gây khó khăn cho Unit Test và cách thiết kế chuẩn để đảm bảo tính tất định (deterministic) là gì?',
    options: [
      'Vì `System.currentTimeMillis()` không chạy được trên JVM 64-bit; cần thay bằng `Thread.sleep` trước khi so sánh thời gian.',
      'Vì hàm trả về `Boolean` không thể kiểm chứng bằng `assertTrue`; cần đổi kiểu trả về thành `String` chứa ngày giờ hiện tại.',
      'Vì kết quả test phụ thuộc vào đồng hồ thật nên sẽ bị hỏng trong tương lai khi thời gian trôi qua; nên tiêm (inject) một thành phần `Clock` (interface tự định nghĩa hoặc lớp trừu tượng `java.time.Clock`) và dùng `FakeClock` cố định thời gian trong Unit Test.',
      'Vì mã giảm giá chỉ nên kiểm tra trên UI Test bằng cách tự động chỉnh lại ngày giờ hệ thống trên máy chủ CI.',
    ],
    correctIndex: 2,
    explanation:
      'Sự phụ thuộc ngầm vào thời gian hệ thống (`System.currentTimeMillis()`), `UUID.randomUUID()` hay `Random` làm phá vỡ tính lặp lại (repeatability): một mã giảm giá đặt hạn "2026-12-31" hôm nay PASS nhưng sang năm 2027 sẽ FAIL. Bằng cách tiêm `Clock` qua constructor và truyền `FakeClock` có mốc thời gian cố định trong test, ta kiểm tra chính xác cả trước hạn, đúng giây hết hạn và sau hạn.',
    theory:
      'Mọi nguồn bất định (thời gian hệ thống, số ngẫu nhiên, UUID, múi giờ) cần được trừu tượng hóa và tiêm qua Dependency Injection để thay thế bằng Fake cố định trong Unit Test.',
    examTip:
      'Gặp `System.currentTimeMillis()`, `LocalDate.now()`, `Random`, `UUID` trong bài thi Unit Test -> giải pháp chuẩn luôn là DI + Fake (FakeClock / FakeIdGenerator).',
  },
  {
    id: 'MAD-TEST-30',
    topicId: 'MAD-TEST',
    difficulty: 'hard',
    keywords: ['Test Automation', 'UI Test', 'End-to-End Test', 'Emulator'],
    question:
      'Khi xây dựng chiến lược Test Automation đa tầng cho ứng dụng di động có hàng triệu người dùng và phát hành hàng tuần, cách phân bổ thực thi nào dưới đây tối ưu nhất về thời gian phản hồi, chi phí hạ tầng và độ tin cậy trước phát hành?',
    options: [
      'Chỉ chạy duy nhất một lần toàn bộ Unit Test, UI Test và E2E Test vào ngày cuối cùng trước khi nộp lên kho ứng dụng để tiết kiệm chi phí CI.',
      'Mỗi PR chạy Unit Test + Integration Test trên JVM (nhanh); mỗi lần merge vào nhánh chính chạy UI Test cô lập trên Emulator; trước release chạy bộ E2E Smoke Test và kiểm thử tương thích trên Cloud Device Farm đa thiết bị thật.',
      'Mỗi lần lưu tệp (save file) trong IDE đều khởi chạy toàn bộ UI Test và E2E Test trên 50 thiết bị thật ở Cloud Device Farm.',
      'Bỏ qua hoàn toàn Unit Test và Emulator để chỉ tập trung chạy E2E Test trực tiếp trên môi trường production bằng tài khoản người dùng thật.',
    ],
    correctIndex: 1,
    explanation:
      'Chiến lược kiểm thử phân tầng (tiered pipeline) khớp trực tiếp với Testing Pyramid: tầng PR cần phản hồi nhanh vài phút bằng Unit/Integration Test trên JVM; tầng merge/daily chạy UI Test khép kín trên Emulator; tầng release candidate chạy E2E Smoke và ma trận thiết bị thật trên Device Farm (Firebase Test Lab / BrowserStack) để bắt lỗi phần cứng và OEM trước khi phát hành.',
    theory:
      'Pipeline Test Automation hiệu quả kết hợp vòng phản hồi siêu nhanh ở PR với các lớp kiểm chứng độ chân thực tăng dần theo mốc tích hợp và phát hành.',
    examTip:
      'Nguyên tắc vàng của CI/CD di động: "Fast & cheap tests run often (PR); slow & high-fidelity tests run selectively (merge / nightly / pre-release)".',
  },
];
