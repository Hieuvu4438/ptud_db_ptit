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
      'Tập trung phần lớn vào End-to-End Test để bao phủ hành trình người dùng, chỉ viết Unit Test cho thuật toán cốt lõi.',
      'Phân bổ số lượng tương đương giữa Unit Test, Integration Test và UI Test để mọi tầng kiến trúc có độ phủ đồng đều.',
      'Chiếm tỷ trọng lớn nhất là Unit Test ở đáy, tiếp theo là Integration Test ở giữa, và ít nhất là UI Test / End-to-End Test ở đỉnh.',
      'Ưu tiên phần lớn là Integration Test và UI Test trên Emulator, còn Unit Test chỉ dùng cho các hàm tiện ích độc lập.',
    ],
    correctIndex: 2,
    hint: 'Hãy nghĩ đến sự đánh đổi giữa tốc độ thực thi, chi phí bảo trì và độ chân thực khi đi từ tầng thấp lên tầng giao diện.',
    explanation:
      'Testing Pyramid khuyến nghị nền tảng rộng nhất là Unit Test (~70%) vì chạy rất nhanh, chi phí bảo trì thấp và khoanh vùng lỗi chính xác; tầng giữa là Integration Test (~20%); đỉnh là UI Test / End-to-End Test (~10%) do chạy chậm, tốn tài nguyên và dễ vỡ (flaky). Phân bổ đồng đều hoặc đảo ngược kim tự tháp sang quá nhiều UI/E2E hay Integration đều khiến pipeline CI chậm chạp và tốn kém bảo trì.',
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
      'Thực thi trực tiếp trên JVM của máy phát triển mà không cần đóng gói APK hay khởi chạy hệ điều hành Android.',
      'Chỉ kiểm tra cú pháp Kotlin cùng kiểu dữ liệu qua bộ phân tích tĩnh của Gradle thay vì thực thi mã nguồn tại runtime.',
      'Chạy trên một tiến trình Android rút gọn nhúng sẵn trong Android Studio nên bỏ qua bước cài đặt nhưng vẫn dựng Activity.',
      'Tự động lưu bộ nhớ đệm kết quả kiểm thử trong RAM và chỉ chạy lại các tệp nguồn có sửa đổi giao diện XML.',
    ],
    correctIndex: 0,
    hint: 'So sánh môi trường thực thi thực sự của thư mục src/test và src/androidTest: bài test có cần đóng gói APK hay hệ điều hành Android không?',
    explanation:
      'Local Unit Test chạy trực tiếp trên JVM cục bộ (host machine), kiểm tra các lớp logic thuần hoặc ViewModel đã tách khỏi Android framework nên không tốn chi phí đóng gói APK, cài đặt và khởi động Android OS như Instrumented Test. Nó vẫn biên dịch và thực thi mã nguồn thật tại runtime (không phải chỉ phân tích tĩnh) và không dựng Activity thực trên hệ điều hành Android.',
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
      'Xác nhận điều kiện kỳ vọng trước, sau đó gọi hàm kiểm thử rồi mới khởi tạo dữ liệu mẫu.',
      'Khởi chạy hệ thống ở trạng thái mặc định, thực thi lần lượt toàn bộ phương thức công khai rồi thu gọn bộ nhớ đệm.',
      'Tạo dữ liệu đầu vào và đối tượng phụ thuộc, ghi lại kết quả trung gian ra log rồi chạy lặp lại để đo độ ổn định biên.',
      'Chuẩn bị dữ liệu và phụ thuộc (Arrange), thực thi hành vi cần kiểm tra (Act), rồi đối chiếu kết quả (Assert).',
    ],
    correctIndex: 3,
    hint: 'Hãy đối chiếu ba chữ cái A-A-A với cấu trúc BDD Given-When-Then: thiết lập bối cảnh trước, thực hiện hành động rồi mới đối chiếu đầu ra.',
    explanation:
      'Mô hình Arrange-Act-Assert (tương đương Given-When-Then) tổ chức mỗi Test Case thành 3 bước mạch lạc: Arrange thiết lập đối tượng và dữ liệu đầu vào; Act gọi đúng đơn vị hành vi cần kiểm thử; Assert xác nhận kết quả thực tế khớp kỳ vọng. Đặt bước kiểm chứng lên đầu là sai trình tự, còn việc chạy mọi phương thức cùng lúc hay chỉ ghi log không phải là cấu trúc AAA chuẩn.',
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
      'Ghi lại thời gian thực thi trung bình và mức tiêu thụ bộ nhớ của hàm để CI phát hiện suy giảm hiệu năng.',
      'Đối chiếu tự động kết quả thực tế với giá trị kỳ vọng và đánh dấu thất bại ngay khi có sai lệch.',
      'Sinh tự động nhiều bộ dữ liệu biên và dữ liệu ngẫu nhiên để kiểm tra hàm với nhiều tổ hợp đầu vào khác nhau.',
      'Bắt giữ các ngoại lệ chưa được xử lý trong quá trình chạy để bộ kiểm thử tiếp tục thực thi các hàm kế tiếp.',
    ],
    correctIndex: 1,
    hint: 'Điều gì thực sự quyết định một bài kiểm thử tự động báo PASS hay FAIL nếu đoạn mã chạy xong mà không ném ngoại lệ?',
    explanation:
      'Assertion là cơ chế quyết định bài kiểm thử PASS hay FAIL bằng cách đối chiếu đầu ra, trạng thái hoặc ngoại lệ thực tế với giá trị kỳ vọng. Một Test Case thiếu Assertion vẫn báo PASS ngay cả khi logic sai hoàn toàn (miễn là không crash). Đo hiệu năng thuộc về Benchmarking, sinh dữ liệu thuộc về Parameterized/Property-based Testing, còn Assertion không dùng để nuốt ngoại lệ.',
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
      'Fake là bản triển khai rút gọn nhưng hoạt động thực sự (như lưu trong RAM), còn Mock là đối tượng giả lập dùng để cài sẵn giá trị trả về và kiểm chứng lời gọi hàm.',
      'Mock là bản triển khai đơn giản hóa có lưu trạng thái thực tế trong bộ nhớ, còn Fake chỉ ghi nhận số lần hàm được gọi để kiểm chứng tương tác.',
      'Fake chỉ phù hợp cho Integration Test cần cơ sở dữ liệu thật trên ổ đĩa, còn Mock chỉ dùng được cho các hàm thuần không có interface.',
      'Mock luôn chạy nhanh hơn vì không cần khởi tạo lớp giả, còn Fake bắt buộc phải dựng máy chủ HTTP cục bộ trong mọi kịch bản kiểm thử.',
    ],
    correctIndex: 0,
    hint: 'Phân biệt Test Double có logic hoạt động thực sự nhưng rút gọn (kiểm thử trạng thái) với đối tượng đóng thế dùng để xác minh lời gọi hàm.',
    explanation:
      'Fake cung cấp phiên bản hoạt động thật nhưng đơn giản hóa để chạy nhanh (ví dụ FakeUserRepository dùng MutableMap hoặc in-memory DB), rất mạnh cho kiểm thử trạng thái. Ngược lại, Mock (tạo bằng MockK/Mockito) mô phỏng interface theo kịch bản định sẵn và tập trung kiểm chứng tương tác (interaction verification). Các lựa chọn khác đã tráo đổi định nghĩa giữa Mock và Fake hoặc gắn sai điều kiện sử dụng.',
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
      'Xác minh độ chính xác của các thuật toán xử lý nghiệp vụ thuần ở tầng Domain mà không cần khởi tạo màn hình hay cây giao diện.',
      'Kiểm tra hợp đồng truy vấn SQL giữa Room DAO với lược đồ cơ sở dữ liệu cục bộ trên bộ nhớ RAM khi dữ liệu thay đổi.',
      'Mô phỏng thao tác người dùng trên giao diện (chạm, nhập liệu, cuộn) và kiểm chứng trạng thái hiển thị phản hồi tương ứng.',
      'Đo khả năng chịu tải đồng thời của máy chủ REST API và thời gian phản hồi mạng khi nhiều thiết bị gửi yêu cầu cùng lúc.',
    ],
    correctIndex: 2,
    hint: 'Nghĩ tới ba công cụ Espresso, Compose Testing và XCUITest: chúng tương tác ở lớp nào và kiểm chứng từ góc nhìn của ai?',
    explanation:
      'UI Test kiểm chứng ứng dụng từ góc nhìn người dùng: tìm thành phần giao diện, thực hiện hành động (click, typeText, scroll) và dùng Assertion xác nhận UI cập nhật đúng (thông báo lỗi, điều hướng, trạng thái nút). Kiểm tra logic thuần tầng Domain là Unit Test, kiểm tra DAO với SQLite là Integration Test, còn đo tải máy chủ thuộc về Load/Performance Testing.',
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
      'Kiểm tra hàm thuần `formatCurrency(amount: Long)` bằng JUnit trên JVM mà không phụ thuộc vào bất kỳ tầng dữ liệu nào.',
      'Kiểm tra sự phối hợp thực tế giữa Room DAO với SQLite trong bộ nhớ, hoặc giữa ViewModel với Repository thật.',
      'Kiểm tra toàn bộ luồng đặt hàng từ thao tác chạm màn hình tới máy chủ thanh toán staging và gửi email xác nhận thật.',
      'Kiểm tra quy tắc định dạng mã nguồn, phát hiện biến thừa và cảnh báo phụ thuộc vòng bằng công cụ ktlint hoặc Detekt.',
    ],
    correctIndex: 1,
    hint: 'Integration Test nằm ở tầng giữa Testing Pyramid: nó kiểm chứng sự kết nối giữa nhiều thành phần thật hay chỉ một hàm đơn lẻ?',
    explanation:
      'Integration Test xác minh nhiều mô-đun hoặc nhiều tầng thực sự giao tiếp ăn khớp với nhau (ví dụ Room DAO chạy SQL thật trên SQLite in-memory, hay ViewModel kết hợp Repository và DataSource thật). Hàm `formatCurrency` cô lập là Unit Test, luồng chạm UI tới staging backend là End-to-End Test, còn ktlint/Detekt là công cụ phân tích mã tĩnh (static analysis).',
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
      'Vì End-to-End Test chỉ chạy được ở tầng mạng HTTP mà không thể kiểm chứng đồng thời các thành phần giao diện trên màn hình.',
      'Vì các khung kiểm thử di động yêu cầu phải có bản dựng phát hành chính thức đã ký trên kho ứng dụng mới cho phép chạy E2E.',
      'Vì End-to-End Test khó tái hiện lỗi tích hợp giữa ứng dụng với API nên thường có độ tin cậy thấp hơn Unit Test khi nghiệm thu.',
      'Vì E2E phụ thuộc trọn chuỗi từ UI tới mạng và staging backend nên chạy chậm, tốn bảo trì và dễ lỗi flaky.',
    ],
    correctIndex: 3,
    hint: 'Khi một bài test phải đi qua đủ cả UI, mạng và máy chủ staging thật, đánh đổi lớn nhất về tốc độ và độ ổn định là gì?',
    explanation:
      'End-to-End Test có độ chân thực cao nhất vì kiểm chứng trọn vẹn hành trình người dùng từ UI tới staging backend và cơ sở dữ liệu, nhưng chính sự phụ thuộc nhiều mắt xích ngoài tầm kiểm soát khiến nó chạy chậm, tốn công bảo trì và dễ lỗi ngẫu nhiên (flaky). Do đó đội ngũ chỉ giữ tập E2E gọn nhẹ cho các luồng kinh doanh sống còn. E2E vẫn tương tác trực tiếp với UI và không đòi hỏi bản đã phát hành lên store.',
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
      'Đo chính xác mức hao pin của chip GPS, nhiệt độ CPU và tốc độ giật khung hình như máy vật lý.',
      'Tái hiện đầy đủ các lỗi đặc thù phát sinh từ trình quản lý tiến trình nền và giao diện tùy biến riêng của từng hãng OEM.',
      'Dễ khởi tạo tự động trên CI để kiểm thử nhanh ma trận nhiều kích thước màn hình và phiên bản hệ điều hành.',
      'Tự động bỏ qua các bước đồng bộ giao diện bất đồng bộ giúp UI Test luôn chạy nhanh bằng tốc độ của Local Unit Test.',
    ],
    correctIndex: 2,
    hint: 'So sánh điểm mạnh của máy ảo trên CI so với thiết bị vật lý: yếu tố nào dễ nhân bản tự động với nhiều cấu hình OS và màn hình?',
    explanation:
      'Emulator/Simulator vượt trội về khả năng tự động hóa và mở rộng trên CI/CD: dễ tạo nhanh nhiều cấu hình kích thước màn hình, mật độ điểm ảnh và phiên bản hệ điều hành với trạng thái sạch sau mỗi lần chạy. Các yếu tố phần cứng thực (pin, nhiệt độ, cảm biến) và tùy biến OEM cần thiết bị thật để xác minh, đồng thời UI Test trên Emulator vẫn cần cơ chế đồng bộ chuẩn chứ không nhanh bằng Local Unit Test.',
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
      'Phát hiện sớm lỗi hồi quy (regression) trước khi gộp mã vào nhánh chính, giảm chi phí sửa lỗi và tự tin hơn khi refactor.',
      'Thay thế hoàn toàn quy trình Code Review vì mọi đoạn mã vượt qua Unit Test tự động đều đã bảo đảm tính sạch và kiến trúc tốt.',
      'Xác nhận ứng dụng không còn lỗi giao diện hay bất tương thích phần cứng trên điện thoại thật.',
      'Tự động điều chỉnh lại các nhánh điều kiện bị lỗi trong mã nguồn để Pull Request luôn đạt trạng thái xanh trước khi merge.',
    ],
    correctIndex: 0,
    hint: 'Một chốt chặn tự động chạy ngay trên từng Pull Request giúp đội ngũ bắt loại lỗi nào sớm nhất trước khi gộp mã?',
    explanation:
      'Chạy Unit Test tự động trên từng Pull Request đóng vai trò chốt chặn chất lượng (quality gate) nhanh: nếu thay đổi mới làm hỏng hành vi cũ (regression), tác giả nhận phản hồi ngay trong vài phút trước khi merge và yên tâm hơn khi refactor. Tuy nhiên, Unit Test không thay thế Code Review, không tự sửa mã sản phẩm và không thể bảo đảm không còn lỗi giao diện hay phần cứng trên thiết bị thật.',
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
      'Kiểm thử hộp trắng theo độ phủ nhánh bất đồng bộ và luồng dữ liệu liên mô-đun.',
      'Kiểm thử bảng quyết định (Decision Table) cho tổ hợp nhiều điều kiện độc lập.',
      'Kiểm thử ngẫu nhiên (Fuzz Testing) bằng cách sinh liên tục các giá trị đầu vào bất định.',
      'Phân tích giá trị biên (Boundary Value Analysis) ngay tại ngưỡng chuyển trạng thái 500_000đ.',
    ],
    correctIndex: 3,
    hint: 'Hãy chú ý ba con số đầu vào 499_999, 500_000 và 500_001 xoay quanh điều kiện >= 500_000L để bắt lỗi lệch một đơn vị.',
    explanation:
      'Bài test tập trung kiểm tra chính xác điểm biên (500_000L) cùng hai giá trị liền kề hai phía (499_999L và 500_001L). Đây là kỹ thuật Boundary Value Analysis nhằm bắt các lỗi off-by-one phổ biến như viết nhầm `>` thành `>=`. Hàm này chỉ có một điều kiện ngưỡng đơn lẻ chứ không phải bảng tổ hợp nhiều điều kiện (Decision Table), không sinh đầu vào ngẫu nhiên (Fuzz Testing) và không liên quan đến luồng bất đồng bộ.',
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
      'Xác nhận yêu cầu HTTP thật tới máy chủ đặt hàng trả về mã trạng thái 200 trong giới hạn thời gian 1 giây.',
      'Kiểm chứng hàm suspend `orderApi.submitOrder` được gọi đúng 1 lần với đối số `sampleRequest`.',
      'Cấu hình đối tượng giả lập chỉ trả về `OrderResponse` ở lần gọi đầu tiên và ném ngoại lệ ở các lần gọi sau.',
      'Yêu cầu MockK tự động thực thi lại hàm suspend `submitOrder` thêm 1 lần nữa nếu phép kiểm chứng trước bị lỗi.',
    ],
    correctIndex: 1,
    hint: 'Phân biệt vai trò của `coEvery` (lập trình giá trị trả về) với `coVerify` (xác minh tương tác đã xảy ra trên Mock).',
    explanation:
      'Trong MockK, `coEvery` thực hiện stubbing cho hàm `suspend`, còn `coVerify(exactly = 1)` thực hiện behavior verification: xác nhận `orderApi.submitOrder` đã được gọi đúng một lần với đối số `sampleRequest` (giúp phát hiện lỗi gửi trùng đơn hàng). Nó không gọi máy chủ thật, không cấu hình giá trị trả về (đó là việc của `coEvery`) và không tự chạy lại hàm.',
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
      'Mô phỏng hành vi lưu trữ và phát Flow nhất quán, giúp kiểm tra trạng thái thật của ViewModel và ít vỡ khi refactor.',
      'Tự động sinh toàn bộ kịch bản biên cho ViewModel mà lập trình viên chỉ cần kiểm tra kết quả thay vì viết thêm dữ liệu mẫu.',
      'Cho phép truy cập trực tiếp vào các thuộc tính private bên trong ViewModel mà không cần khai báo thêm interface phụ thuộc.',
      'Giảm dung lượng tệp APK phát hành và chạy nhanh hơn nhiều vì trình biên dịch bỏ qua bước tạo lớp proxy phản chiếu cho interface.',
    ],
    correctIndex: 0,
    hint: 'Khi `addTask` cập nhật `MutableStateFlow`, `observeTasks()` phản ứng ra sao so với việc cấu hình tay từng `every/verify` trên Mock?',
    explanation:
      'FakeTaskRepository triển khai đầy đủ hợp đồng `TaskRepository` bằng `MutableStateFlow` trong bộ nhớ: khi gọi `addTask`, `observeTasks()` tự động phát danh sách mới như Repository thật. Nhờ đó bài test xác minh trạng thái đầu ra tự nhiên, tái sử dụng được ở nhiều file test và không vỡ khi thay đổi chi tiết gọi nội bộ như Mock. Fake nằm trong source set test nên không ảnh hưởng APK phát hành và cũng không phá vỡ đóng gói `private`.',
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
      'Xác nhận giao diện danh sách bài viết vẫn hiển thị đúng cỡ chữ và khoảng cách dòng khi bật chế độ chữ lớn hệ thống.',
      'Xác nhận thành phần hiển thị ảnh tải được biểu tượng giữ chỗ sắc nét trên cả màn hình mật độ xhdpi và xxhdpi.',
      'Giả lập RemoteDataSource ném IOException và xác nhận Repository vẫn trả về dữ liệu hợp lệ từ FakeLocalDataSource.',
      'Đo thời gian khởi động lạnh (cold start) của Activity chính trên máy chủ CI sau khi nạp sẵn dữ liệu vào bộ nhớ đệm.',
    ],
    correctIndex: 2,
    hint: 'Trách nhiệm cốt lõi của một Offline-first Repository là điều phối giữa nguồn mạng và bộ nhớ đệm cục bộ — hãy kiểm tra đúng nhánh fallback khi mất mạng.',
    explanation:
      'Trách nhiệm cốt lõi của Repository theo chiến lược Offline-first là điều phối giữa RemoteDataSource và LocalDataSource, đặc biệt là cơ chế fallback khi lỗi mạng. Giả lập `IOException` ở Remote và kiểm chứng Repository trả đúng dữ liệu từ FakeLocalDataSource xác minh trực tiếp hành vi quan trọng này. Cỡ chữ, mật độ ảnh hay thời gian cold start thuộc phạm vi UI Test và Performance Testing.',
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
      'Khởi tạo nhiều luồng vật lý song song trên CPU máy chủ để phát hiện tranh chấp tài nguyên (race condition) khi chạy test.',
      'Điều khiển thời gian ảo và chạy hết coroutine đang chờ một cách tất định, không cần `Thread.sleep`.',
      'Tự động chặn và hủy các coroutine chạy quá 100ms để ngăn bài kiểm thử bị treo vô hạn trong quy trình CI.',
      'Chuyển toàn bộ tác vụ `suspend` sang thực thi trên Main Looper thực của Android Framework để mô phỏng đúng luồng UI.',
    ],
    correctIndex: 1,
    hint: 'Để kiểm thử mã bất đồng bộ nhanh và lặp lại nhất quán trên JVM, `TestCoroutineScheduler` điều khiển yếu tố nào thay cho thời gian thực?',
    explanation:
      '`runTest` cùng `StandardTestDispatcher` dùng bộ lập lịch thời gian ảo (`TestCoroutineScheduler`). Gọi `advanceUntilIdle()` đẩy thời gian ảo tiến tới cho đến khi mọi coroutine đã lên lịch hoàn tất tức thì mà không chờ thời gian thực, giúp Unit Test nhanh và tất định (tránh `Thread.sleep` gây chậm và flaky). Nó không tạo đa luồng vật lý ngẫu nhiên, không dùng Main Looper thật của Android và không hủy coroutine sau 100ms.',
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
      'Vì `onNodeWithTag` bỏ qua bước dựng cây bố cục giao diện nên có thể chạy trực tiếp trên JVM thuần mà không cần Robolectric.',
      'Vì khung kiểm thử Jetpack Compose không cung cấp API mô phỏng cử chỉ chạm theo tọa độ màn hình trong mọi trường hợp.',
      'Vì `onNodeWithTag` tự động cuộn danh sách và ẩn bàn phím ảo nếu nút bấm tạm thời bị che khuất trên màn hình nhỏ.',
      'Vì định vị theo semantics hoặc `testTag` độc lập với kích thước màn hình, mật độ điểm ảnh và tinh chỉnh bố cục, giúp test ít vỡ.',
    ],
    correctIndex: 3,
    hint: 'Điều gì xảy ra với tọa độ cứng `(x, y)` khi chạy cùng một UI Test trên điện thoại màn hình nhỏ, máy tính bảng hoặc sau khi chỉnh padding?',
    explanation:
      'Tọa độ pixel `(x, y)` phụ thuộc chặt vào kích thước màn hình, mật độ điểm ảnh (dpi), cỡ chữ hệ thống và mọi thay đổi nhỏ về padding/margin, khiến UI Test cực kỳ dễ vỡ. Định vị qua Semantics Tree (text, contentDescription, testTag) tách bài test khỏi vị trí vật lý trên màn hình và đồng thời củng cố khả năng tiếp cận (Accessibility). Compose vẫn hỗ trợ chạm theo tọa độ khi cần, và `onNodeWithTag` không tự động ẩn bàn phím hay chạy không cần môi trường Compose.',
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
      'Làm chậm bộ test và gây Flaky Test khi CI chạy quá 3 giây; nên thay bằng IdlingResource hoặc `waitUntil` có timeout.',
      'Gây khóa cứng Main Thread khiến hệ điều hành báo lỗi ANR ngay sau 3 giây; nên thay bằng cách chuyển lệnh ngủ sang `delay(3000)`.',
      'Khiến Espresso bỏ qua toàn bộ các sự kiện chạm tiếp theo trong hàng đợi; nên thay bằng cách tăng thời gian ngủ cố định lên 10 giây.',
      'Làm sai lệch thứ tự thực thi giữa các Test Case chạy song song; nên thay bằng việc tắt mọi tác vụ bất đồng bộ trong mã sản phẩm.',
    ],
    correctIndex: 0,
    hint: 'Nghĩ về hai thái cực của thời gian chờ cố định: quá dài khi máy nhanh, quá ngắn khi máy CI quá tải — cơ chế nào chờ đúng theo điều kiện trạng thái?',
    explanation:
      'Chờ cứng bằng `Thread.sleep(3000)` luôn lãng phí đủ 3 giây kể cả khi dữ liệu đã sẵn sàng sau 100ms, đồng thời vẫn thất bại ngẫu nhiên (flaky) nếu Emulator trên CI chậm hơn 3 giây. Giải pháp chuẩn là đồng bộ theo trạng thái bằng `IdlingResource` (Espresso) hoặc `waitUntil` có timeout rõ ràng (Compose Testing). Tăng thời gian ngủ hay đổi sang `delay(3000)` vẫn giữ nguyên bản chất chờ cứng kém tin cậy.',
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
      'Đây là End-to-End Test kết nối cơ sở dữ liệu thật với bộ đồng bộ nền để đo tốc độ ghi xuống đĩa.',
      'Đây là Unit Test thuần dùng MockK giả lập lớp DAO nên các câu lệnh SQL sai cú pháp sẽ không được thực thi khi chạy.',
      'Đây là Integration Test giữa DAO và SQLite trong RAM, xác minh SQL thật và xóa sạch dữ liệu sau mỗi bài test.',
      'Đây là UI Test xác minh danh sách ghi chú hiển thị chính xác trên RecyclerView sau khi ứng dụng đóng và mở lại từ bộ nhớ đĩa.',
    ],
    correctIndex: 2,
    hint: 'Chú ý hai đặc điểm của `inMemoryDatabaseBuilder` cùng `db.close()`: SQL có chạy thật trên SQLite không và dữ liệu có còn lại sang bài test sau không?',
    explanation:
      '`inMemoryDatabaseBuilder` tạo cơ sở dữ liệu SQLite thực sự ngay trong RAM: các truy vấn `@Query`, ràng buộc khóa ngoại và chiến lược `@Insert(onConflict = ...)` đều được SQLite thực thi thật nên phát hiện chính xác lỗi SQL. Khi `db.close()` chạy trong `@After`, toàn bộ dữ liệu biến mất, đảm bảo cô lập tuyệt đối giữa các Test Case mà không ghi rác ra ổ đĩa. Đây không phải Mock DAO, UI Test hay E2E Test.',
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
      'Emulator trên CI mặc định tắt quyền truy cập camera và bỏ qua các tác vụ WorkManager khi chạy bộ kiểm thử Espresso tự động.',
      'Khung JUnit không thể bắt các ngoại lệ xảy ra trên luồng nền của Android nên mọi lỗi liên quan tới tiến trình ngầm đều bị bỏ sót.',
      'Bản dựng dùng cho Instrumented Test trên Emulator tự động tắt bộ tối ưu hóa R8 và lược bỏ bước kiểm tra quyền ở runtime.',
      'Emulator chỉ mô phỏng AOSP chuẩn, khó tái hiện phần cứng thực (camera, RAM thấp) và cơ chế quản lý pin/nền riêng của OEM.',
    ],
    correctIndex: 3,
    hint: 'Hãy so sánh môi trường hệ điều hành AOSP chuẩn trên máy ảo với sự khác biệt về phần cứng thực và cơ chế tiết kiệm pin của từng hãng điện thoại.',
    explanation:
      'Emulator chạy ảnh hệ điều hành chuẩn (AOSP/Google APIs) với camera ảo và tài nguyên phần cứng của máy chủ, nên không phản ánh đầy đủ lỗi driver camera thực, áp lực RAM thấp hay cơ chế giết tiến trình nền khắt khe của các hãng OEM (Xiaomi, Samsung, Oppo...). Vì vậy vẫn cần kiểm thử chọn lọc trên thiết bị thật hoặc Cloud Device Farm. Emulator không tự bỏ qua WorkManager hay tắt kiểm tra quyền runtime.',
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
      'Vì JUnit yêu cầu phải phủ đủ cả nhánh trả về thành công lẫn nhánh ném ngoại lệ mới cho phép xuất báo cáo độ phủ mã trên CI.',
      'Vì nhiều lỗi nghiêm trọng phát sinh ở đầu vào bất hợp lệ, giá trị biên hoặc lỗi hệ thống, cần kiểm chứng rõ bằng `assertThrows` hoặc trạng thái lỗi.',
      'Vì kiểm thử Happy Path không thể xác minh được các lời gọi bất đồng bộ lên Repository nên dễ bỏ sót lỗi rò rỉ bộ nhớ cục bộ.',
      'Vì bổ sung Negative Test Case giúp trình biên dịch Kotlin tối ưu hóa nhánh kiểm tra null và giảm thời gian xử lý đăng ký trên thiết bị.',
    ],
    correctIndex: 1,
    hint: 'Trong thực tế sử dụng ứng dụng di động, người dùng thường gây ra lỗi ở trường hợp nhập chuẩn hay ở các tình huống bất thường như chuỗi rỗng, sai định dạng?',
    explanation:
      'Happy Path chỉ xác minh luồng lý tưởng khi mọi dữ liệu đều hợp lệ. Thực tế phần lớn sự cố trên ứng dụng di động xảy ra ở đầu vào sai định dạng, chuỗi rỗng/quá dài, biên giới hạn hoặc lỗi hệ thống. Bổ sung Negative/Edge Test Cases kèm `assertThrows` hoặc kiểm chứng `Result.Error` bảo đảm ứng dụng xử lý lỗi an toàn thay vì crash. JUnit không ép tỷ lệ test lỗi, và Negative Test Case không làm trình biên dịch tự tối ưu runtime.',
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
      'Cho phép refactor thuật toán hoặc tách hàm private bên trong lớp mà bộ Unit Test vẫn PASS miễn hành vi đầu ra không đổi.',
      'Yêu cầu chuyển toàn bộ phương thức hỗ trợ từ `private` sang `internal` để mỗi hàm nhỏ đều có lớp kiểm thử riêng biệt.',
      'Ưu tiên dùng `verifyOrder` kiểm tra đúng trình tự gọi từng hàm nội bộ nhằm đảm bảo luồng thực thi không sai lệch một bước nào.',
      'Chỉ xác minh trạng thái hiển thị ở tầng giao diện thay vì kiểm tra giá trị trả về của các phương thức nghiệp vụ công khai.',
    ],
    correctIndex: 0,
    hint: 'Điều gì sẽ xảy ra với bộ test khi bạn tái cấu trúc (refactor) cách cài đặt bên trong lớp nhưng vẫn giữ nguyên kết quả đầu ra?',
    explanation:
      'Khi Unit Test chỉ kiểm chứng qua giao diện công khai và trạng thái/kết quả đầu ra (WHAT), lập trình viên có thể tự do refactor thuật toán hay tách hàm `private` mà bộ test vẫn PASS nếu hành vi đúng. Ngược lại, phơi bày hàm `private` sang `internal` chỉ để test hay khóa chặt trình tự gọi bằng `verifyOrder` khiến test gắn chặt vào chi tiết nội bộ (HOW) và dễ vỡ mỗi khi bảo trì.',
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
      'Xác nhận màn hình đăng nhập tự động điều hướng ra khỏi trang chính và hiển thị hộp thoại thông báo hết phiên đúng thiết kế.',
      'Xác nhận Retrofit giữ nguyên `HttpException(401)` truyền thẳng lên UI để ViewModel tự xử lý mã lỗi.',
      'Xác nhận `AuthRepository` ánh xạ 401 thành `DomainError.SessionExpired` và xóa token cục bộ, tránh rò rỉ lỗi mạng.',
      'Xác nhận máy chủ xác thực đã thu hồi Refresh Token trong cơ sở dữ liệu backend và ghi nhận sự kiện vào nhật ký kiểm toán.',
    ],
    correctIndex: 2,
    hint: 'Tập trung vào ranh giới trách nhiệm của tầng Repository: nó cần chuyển đổi lỗi hạ tầng mạng thành dạng gì cho tầng Domain/UI?',
    explanation:
      'Trách nhiệm cốt lõi của Repository là che giấu chi tiết hạ tầng (như `HttpException(401)` của Retrofit) và chuyển đổi thành lỗi nghiệp vụ rõ nghĩa (`DomainError.SessionExpired`), đồng thời dọn dẹp token cục bộ nếu yêu cầu. Điều hướng màn hình thuộc phạm vi UI/ViewModel Test, giữ nguyên `HttpException` lên UI làm vi phạm đóng gói tầng Data, còn kiểm tra DB backend thuộc về kiểm thử máy chủ.',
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
      'Tăng tốc chạy Espresso trên Emulator thật bằng cơ chế song song hóa nhiều tiến trình, nhưng tiêu tốn rất nhiều RAM trên máy chủ CI.',
      'Chạy bài test cần Android API trực tiếp trên JVM nhanh hơn Emulator, nhưng chỉ mô phỏng nên chưa thay thế hoàn toàn thiết bị thật.',
      'Tự động chuyển đổi các bài Unit Test trên JVM thành Instrumented Test chạy trên Firebase Test Lab, nhưng không hỗ trợ Room và SharedPreferences.',
      'Mô phỏng chính xác driver phần cứng camera và cảm biến của từng hãng OEM trên máy phát triển, nhưng chỉ tương thích với giao diện XML cũ.',
    ],
    correctIndex: 1,
    hint: 'Robolectric dùng các lớp "shadow" để giả lập Android SDK trên JVM — điều đó đem lại lợi thế gì về tốc độ và đánh đổi gì về độ chân thực?',
    explanation:
      'Robolectric cung cấp các lớp "shadow" mô phỏng Android SDK (Context, SharedPreferences, Room, Compose/View) ngay trên JVM cục bộ, giúp chạy nhanh trên CI mà không cần khởi động Emulator. Tuy nhiên, vì là lớp mô phỏng nên vẫn có thể sai khác nhỏ về đồ họa, hiệu ứng hay hành vi hệ điều hành thực so với Emulator/Real Device. Nó không điều khiển Emulator, không chuyển test lên Device Farm và không mô phỏng driver phần cứng OEM.',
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
      'Thiếu độ bao phủ tương tác; cần thêm `confirmVerified` cho mọi đối tượng Mock để bắt mọi lời gọi thừa.',
      'Lạm dụng kiểm thử trạng thái quá mức; nên giảm bớt `assertEquals` trên `UiState` và chỉ giữ lại các câu lệnh `verifyOrder` cốt lõi.',
      'Kiến trúc ViewModel không phù hợp chạy trên JVM; cần chuyển toàn bộ 40 bài kiểm thử này thành Instrumented UI Test trên Emulator.',
      'Over-mocking gây Brittle Tests; nên thay phần lớn Mock bằng Fake hoặc đối tượng thật nhẹ và kiểm chứng trạng thái đầu ra.',
    ],
    correctIndex: 3,
    hint: 'Khi mã test phản chiếu từng bước gọi nội bộ (HOW) bằng Mock lồng Mock thay vì xác minh kết quả (WHAT), bất kỳ thay đổi tối ưu nào cũng sẽ phá vỡ điều gì?',
    explanation:
      'Over-mocking — đặc biệt là "mock trả về mock" và `verifyOrder` cho từng bước nội bộ — biến mã test thành bản sao cứng nhắc của mã triển khai (Brittle Test). Khi refactor, test đỏ hàng loạt dù hành vi đúng. Giải pháp chuẩn là dùng đối tượng thật cho Value Object/Mapper, dùng Fake cho Repository/DataSource, và chuyển trọng tâm sang kiểm chứng trạng thái đầu ra (`UiState`). Thêm `confirmVerified` hay bỏ `assertEquals` càng làm tình trạng trầm trọng hơn.',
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
      'Hàm `calculateTotal` không được bọc trong khối `runTest` nên có thể đọc sai giá trị khi CI thực thi song song trên nhiều luồng.',
      'Lớp `CartTest` thiếu annotation `@FixMethodOrder` của JUnit để cố định thứ tự chạy hàm `testEmptyCartTotal` trước các hàm khác.',
      'Vi phạm tính cô lập (Test Isolation): hai Test Case dùng chung trạng thái khả biến toàn cục (`CartStore`) mà không dọn sạch giữa các lần chạy.',
      'Tập `mutableListOf` không đồng bộ luồng nên bộ chạy test JUnit trên CI tự động sao chép dữ liệu đệm từ lần build trước sang.',
    ],
    correctIndex: 2,
    hint: 'Hãy xem `object CartStore` lưu dữ liệu ở đâu và điều gì xảy ra với `CartStore.items` nếu `testAddItemIncreasesTotal` chạy trước hàm còn lại.',
    explanation:
      'Vì `CartStore` là singleton (`object`) chứa trạng thái khả biến toàn cục, nếu `testAddItemIncreasesTotal` chạy trước `testEmptyCartTotal`, phần tử `"Book"` vẫn còn trong `CartStore.items`, khiến `testEmptyCartTotal` nhận `100_000L` thay vì `0L`. Cố định thứ tự chạy bằng `@FixMethodOrder` chỉ che giấu triệu chứng chứ không sửa gốc rễ; giải pháp đúng là đảm bảo Test Isolation bằng cách tạo instance mới cho từng test hoặc dọn sạch trạng thái trong `@Before`/`@After`.',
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
      'Chặn PR bằng Unit Test, Integration Test và UI Test cô lập dữ liệu giả; chuyển E2E gọn nhẹ sang chạy định kỳ (nightly) và trước release.',
      'Giữ toàn bộ 25 bài E2E trên mỗi PR nhưng cấu hình tự động chạy lại tối đa 5 lần để bỏ qua lỗi gián đoạn tạm thời từ staging backend.',
      'Tách 25 bài E2E chạy song song trên 25 Emulator thật ở mọi PR để rút thời gian chờ xuống dưới 15 phút mà vẫn gọi trực tiếp staging backend.',
      'Bỏ cơ chế chạy E2E tự động trong pipeline CI/CD và chuyển toàn bộ 25 kịch bản sang đội QA kiểm thử thủ công trước mỗi đợt phát hành.',
    ],
    correctIndex: 0,
    hint: 'Cổng kiểm duyệt trên từng PR cần nhanh và hoàn toàn khép kín (hermetic); còn các bài E2E phụ thuộc staging backend nên đặt ở tần suất nào?',
    explanation:
      'PR gate hiệu quả phải nhanh (thường vài phút) và khép kín (hermetic), không bị chặn bởi biến động của staging backend. Chạy Unit, Integration và Hermetic UI Test trên mỗi PR, đồng thời tách E2E smoke test sang nightly và pre-release giúp cân bằng tốc độ phát triển với độ an toàn phát hành. Chỉ retry nhiều lần hay chạy song song vẫn phụ thuộc vào hạ tầng staging khi bảo trì, còn bỏ hẳn tự động hóa E2E làm tăng gánh nặng QA thủ công.',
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
      'Chỉ số Line Coverage của JaCoCo trên Android chỉ tính các lớp viết bằng Java nên không phản ánh chính xác mã nguồn viết bằng Kotlin Coroutines.',
      'Đạt 92% Line Coverage nghĩa là toàn bộ nhánh logic đã đúng và lỗi chiết khấu chắc chắn nằm trong 8% số dòng lệnh chưa được chạy qua.',
      'Line Coverage không thể tính được các bài Unit Test chạy trên JVM cục bộ mà chỉ tổng hợp số liệu từ bộ UI Test chạy trên Emulator.',
      'Line Coverage chỉ xác nhận dòng lệnh đã được chạy qua, không bảo đảm chất lượng Assertion, độ phủ nhánh biên hay đúng nghiệp vụ.',
    ],
    correctIndex: 3,
    hint: 'Một hàm có thể được thực thi qua 100% số dòng mã nhưng vẫn lọt lỗi tính toán nếu câu lệnh kiểm chứng hoặc kịch bản biên bị thiếu sót — vì sao?',
    explanation:
      'Một bài test có thể chạy qua hơn 90% số dòng mã nhưng có Assertion lỏng lẻo (chỉ kiểm tra khác null), bỏ sót tổ hợp nhánh điều kiện (branch coverage) hoặc kiểm thử dựa trên công thức nghiệp vụ hiểu sai. Vì vậy lỗi hoàn toàn có thể nằm ngay trong 92% dòng đã được phủ. JaCoCo hoàn toàn đo được Unit Test trên JVM với mã Kotlin, nhưng Code Coverage chỉ giúp chỉ ra vùng chưa test chứ không chứng minh không còn bug.',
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
      'Integration Test cho `ProductRepository` dùng `MockWebServer` (Retrofit parse JSON thật) kết hợp `Room.inMemoryDatabaseBuilder` (chạy SQL thật).',
      'Unit Test cho `ProductRepository` dùng MockK cấu hình `coEvery { productApi.getProducts() }` trả về danh sách DTO mới và xác minh `productDao.insertAll()`.',
      'UI Test bằng Compose Testing dùng `FakeProductRepository` lưu dữ liệu trong `MutableStateFlow` để kiểm tra thứ tự hiển thị.',
      'Integration Test chỉ dùng `MockWebServer` kiểm tra Retrofit parsing, kết hợp Mock cho `ProductDao` để tăng tốc độ chạy và tránh phụ thuộc SQLite.',
    ],
    correctIndex: 0,
    hint: 'Để bắt đồng thời lỗi giải mã JSON và lỗi thực thi câu lệnh SQL ngay cục bộ, bài test cần giữ lại thành phần thật nào thay vì Mock?',
    explanation:
      'Mock trực tiếp `ProductApi` và `ProductDao` (hay dùng `FakeProductRepository` ở UI Test) đều bỏ qua bước parse JSON của Retrofit và trình thực thi SQL của Room nên không phát hiện được tên trường JSON sai hay truy vấn SQL sai. Kết hợp `MockWebServer` (trả JSON payload thật qua Retrofit thật) cùng `Room.inMemoryDatabaseBuilder` (chạy SQL thật trên `ProductDao`) tạo thành Integration Test tầng Data khép kín bắt trọn cả hai lỗi ngay cục bộ.',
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
      'Vì `System.currentTimeMillis()` có độ phân giải kém giữa các hệ điều hành; nên thay bằng `System.nanoTime()` để so sánh hạn mã giảm giá chính xác hơn.',
      'Vì `System.currentTimeMillis()` không chạy được trong khối `runTest` của Coroutines; nên chuyển hàm sang `suspend` và dùng `delay()` để giả lập thời gian.',
      'Vì kết quả phụ thuộc đồng hồ thật nên dễ hỏng khi thời gian trôi qua; nên tiêm thành phần `Clock` và truyền `FakeClock` cố định thời gian trong test.',
      'Vì khó kiểm tra mốc hết hạn chính xác từng mili-giây; nên giữ nguyên mã nguồn và dùng kịch bản CI tạm chỉnh đồng hồ hệ thống trước khi chạy test.',
    ],
    correctIndex: 2,
    hint: 'Điều gì xảy ra sau một năm nữa với một bài test phụ thuộc vào đồng hồ thật của máy chạy, và làm sao để kiểm soát mốc thời gian thông qua Dependency Injection?',
    explanation:
      'Gọi trực tiếp `System.currentTimeMillis()` làm phá vỡ tính lặp lại (repeatability): một mã giảm giá đặt hạn cố định hôm nay PASS nhưng sẽ FAIL khi thời gian thực vượt qua mốc đó, đồng thời khó kiểm tra chính xác ranh giới đúng giây hết hạn. Trừu tượng hóa qua `Clock` được tiêm bằng Dependency Injection và thay bằng `FakeClock` trong Unit Test đảm bảo kết quả tất định tuyệt đối. Đổi sang `nanoTime()`, dùng `delay()` hay sửa đồng hồ máy CI đều không giải quyết đúng gốc rễ.',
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
      'Gộp toàn bộ Unit Test, UI Test và E2E Test chạy duy nhất một lần vào ngày đóng bản phát hành để giảm thiểu tối đa chi phí máy chủ CI.',
      'Mỗi PR chạy Unit và Integration Test trên JVM; khi merge nhánh chính chạy UI Test cô lập trên Emulator; trước release chạy E2E Smoke và Cloud Device Farm đa thiết bị thật.',
      'Trên mỗi PR chạy toàn bộ Unit Test, UI Test và E2E Test trên Cloud Device Farm đa thiết bị thật để bảo đảm mọi thay đổi nhỏ đều đạt độ chân thực cao nhất.',
      'Chỉ chạy tự động Unit Test và Integration Test trên JVM trong toàn bộ quy trình CI, còn UI Test và tương thích thiết bị thật giao cho đội ngũ QA kiểm thủ công.',
    ],
    correctIndex: 1,
    hint: 'Phân tầng theo tốc độ và chi phí: loại test nào cần phản hồi nhanh trên mọi PR, còn loại đắt đỏ nào nên chạy ở mốc merge hay trước release?',
    explanation:
      'Pipeline phân tầng (tiered pipeline) phản ánh trực tiếp Testing Pyramid: mỗi PR cần phản hồi nhanh vài phút bằng Unit và Integration Test trên JVM; khi merge vào nhánh chính chạy UI Test khép kín trên Emulator; trước release chạy E2E Smoke và ma trận thiết bị thật trên Cloud Device Farm (Firebase Test Lab / BrowserStack) để bắt lỗi phần cứng và OEM. Dồn hết vào cuối tuần làm trễ phản hồi, chạy Device Farm trên mọi PR quá tốn kém và chậm, còn bỏ tự động hóa UI/Device dễ lọt lỗi hồi quy khi phát hành hàng tuần.',
    theory:
      'Pipeline Test Automation hiệu quả kết hợp vòng phản hồi siêu nhanh ở PR với các lớp kiểm chứng độ chân thực tăng dần theo mốc tích hợp và phát hành.',
    examTip:
      'Nguyên tắc vàng của CI/CD di động: "Fast & cheap tests run often (PR); slow & high-fidelity tests run selectively (merge / nightly / pre-release)".',
  },
];
