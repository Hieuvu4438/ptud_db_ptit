import type { RawQuestion } from '../../types/quiz';

export const SRC_TEST_QUESTIONS: readonly RawQuestion[] = [
  {
    id: 'SRC-TEST-01',
    topicId: 'MAD-TEST',
    difficulty: 'easy',
    keywords: ['Unit Test', 'Test Case'],
    question:
      'Mục đích cốt lõi của Unit Test trong phát triển phần mềm và ứng dụng di động là gì?',
    options: [
      'Xác nhận toàn bộ chức năng tổng thể của ứng dụng khi đã triển khai đầy đủ trên máy chủ thật.',
      'Đảm bảo sự tích hợp chính xác giữa nhiều tầng dịch vụ và cơ sở dữ liệu trong môi trường sản xuất.',
      'Chia nhỏ mã nguồn thành các đơn vị độc lập (hàm, lớp) và kiểm thử từng đơn vị trong trạng thái cô lập.',
      'Đánh giá trực quan tính thẩm mỹ của giao diện người dùng và cảm nhận trải nghiệm trên màn hình cảm ứng.',
    ],
    correctIndex: 2,
    explanation:
      'Unit Test tập trung cô lập từng đơn vị nhỏ nhất của mã nguồn (như một hàm tính toán, lớp nghiệp vụ hoặc ViewModel) để xác minh mỗi thành phần hoạt động đúng như thiết kế. Kiểm chứng toàn bộ hệ thống thuộc End-to-End Test, phối hợp nhiều thành phần thuộc Integration Test, còn đánh giá giao diện thuộc UI/UX Testing.',
    theory:
      'Kiểm thử đơn vị (Unit Testing) tách biệt thành phần cần kiểm tra khỏi các phụ thuộc bên ngoài nhằm khoanh vùng lỗi chính xác và cho tốc độ phản hồi nhanh nhất.',
    examTip:
      'Thấy cụm từ "chia nhỏ thành từng đơn vị" và "kiểm thử trong trạng thái cô lập (in isolation)" thì chọn ngay Unit Test.',
    source: {
      name: 'freeCodeCamp Developer Quiz — Quality Assurance',
      url: 'https://github.com/freeCodeCamp/Developer_Quiz_Site/blob/main/src/data/quality-assurance-quiz.ts',
      license: 'BSD-3-Clause',
      originalQuestion:
        'The primary purpose of unit testing in software development is to:',
    },
  },
  {
    id: 'SRC-TEST-02',
    topicId: 'MAD-TEST',
    difficulty: 'easy',
    keywords: ['Unit Test', 'Test Automation'],
    question:
      'Ngoài việc phát hiện lỗi sớm, bộ Unit Test tự động đóng góp như thế nào vào công tác tài liệu hóa mã nguồn (code documentation) của dự án?',
    options: [
      'Đóng vai trò như tài liệu sống mô tả hành vi kỳ vọng và luồng xử lý của mã nguồn, giúp lập trình viên mới nhanh chóng hiểu hệ thống.',
      'Tự động biên dịch mã nguồn kiểm thử thành tệp sách hướng dẫn sử dụng dạng PDF gửi cho người dùng cuối.',
      'Không có bất kỳ mối liên hệ nào với tài liệu mã nguồn vì kiểm thử chỉ phục vụ riêng cho đội ngũ QA.',
      'Chỉ mang giá trị tham khảo đối với các kiến trúc sư hệ thống lâu năm mà không hỗ trợ thành viên mới tiếp cận dự án.',
    ],
    correctIndex: 0,
    explanation:
      'Các bài Unit Test đặt tên rõ ràng theo ngữ cảnh đầu vào và kết quả mong đợi tạo thành "tài liệu sống" (living documentation): chúng luôn được thực thi cùng mã nguồn nên không bị lỗi thời như tài liệu viết tay tách rời. Chúng giúp thành viên mới đọc hiểu cách sử dụng lớp/hàm thực tế chứ không tự sinh sách hướng dẫn cho người dùng cuối.',
    theory:
      'Unit Test là dạng tài liệu kỹ thuật thực thi được (executable specification), phản ánh chính xác hành vi hiện hành của mã nguồn qua mỗi lần thay đổi.',
    examTip:
      'Gặp câu hỏi về vai trò tài liệu của Unit Test, nhớ ngay khái niệm "living documentation" — mô tả hành vi mã nguồn cho lập trình viên đọc hiểu.',
    source: {
      name: 'freeCodeCamp Developer Quiz — Quality Assurance',
      url: 'https://github.com/freeCodeCamp/Developer_Quiz_Site/blob/main/src/data/quality-assurance-quiz.ts',
      license: 'BSD-3-Clause',
      originalQuestion:
        'How does unit testing contribute to code documentation?',
    },
  },
  {
    id: 'SRC-TEST-03',
    topicId: 'MAD-TEST',
    difficulty: 'easy',
    keywords: ['Integration Test', 'Unit Test'],
    question:
      'Loại kiểm thử nào tập trung đánh giá khả năng phối hợp hoạt động của một nhóm hàm hoặc nhiều thành phần phần mềm khi ghép nối với nhau?',
    options: [
      'Static Analysis — phân tích cú pháp và kiểu dữ liệu ngay lúc soạn mã mà không thực thi chương trình.',
      'Unit Test — kiểm tra riêng lẻ từng hàm đơn độc đã tách hoàn toàn khỏi các mô-đun xung quanh.',
      'End-to-End Test — chạy xuyên suốt toàn bộ ứng dụng từ giao diện người dùng đến hạ tầng backend thật.',
      'Integration Test — kiểm chứng rằng nhiều đơn vị hoặc thành phần giao tiếp và phối hợp ăn khớp với nhau.',
    ],
    correctIndex: 3,
    explanation:
      'Integration Test chuyên kiểm tra ranh giới giao tiếp giữa hai hay nhiều thành phần (ví dụ ViewModel kết hợp Repository, hoặc DAO kết hợp SQLite) để đảm bảo chúng hoạt động đồng bộ. Static Analysis không chạy mã, Unit Test chỉ kiểm tra một đơn vị cô lập, còn End-to-End Test kiểm tra toàn bộ hành trình người dùng.',
    theory:
      'Integration Testing xác minh các hợp đồng giao tiếp và luồng dữ liệu khi ghép nối nhiều đơn vị mã nguồn mà Unit Test đơn lẻ không thể phát hiện hết.',
    examTip:
      'Phân biệt nhanh theo phạm vi: 1 đơn vị cô lập là Unit Test; nhóm thành phần phối hợp nhau là Integration Test; toàn hệ thống như user là E2E.',
    source: {
      name: 'freeCodeCamp Developer Quiz — Quality Assurance',
      url: 'https://github.com/freeCodeCamp/Developer_Quiz_Site/blob/main/src/data/quality-assurance-quiz.ts',
      license: 'BSD-3-Clause',
      originalQuestion:
        'What type of test involves testing groups of functions and/or components?',
    },
  },
  {
    id: 'SRC-TEST-04',
    topicId: 'MAD-TEST',
    difficulty: 'easy',
    keywords: ['End-to-End Test', 'UI Test'],
    question:
      'Loại kiểm thử nào mô phỏng thao tác giống hệt người dùng thật (chạm, nhập liệu, điều hướng) xuyên suốt ứng dụng hoàn chỉnh để xác minh hệ thống hoạt động đúng?',
    options: [
      'Static Analysis — quét mã nguồn tĩnh nhằm phát hiện lỗi chính tả và sai kiểu dữ liệu sớm.',
      'End-to-End Test — vận hành toàn bộ ứng dụng kết nối đầy đủ giao diện và máy chủ để kiểm chứng luồng người dùng thực tế.',
      'Unit Test — kiểm thử một lớp logic thuần độc lập trên máy ảo JVM mà không dựng màn hình.',
      'White-Box Code Inspection — đọc mã nguồn nội bộ để rà soát độ phức tạp thuật toán của từng vòng lặp.',
    ],
    correctIndex: 1,
    explanation:
      'End-to-End Test (E2E) tương tác với ứng dụng hoàn chỉnh (gồm cả frontend di động lẫn backend/cơ sở dữ liệu) theo đúng chuỗi hành động của người dùng cuối nhằm xác nhận luồng nghiệp vụ trọn vẹn. Các kỹ thuật phân tích tĩnh, kiểm thử đơn vị cô lập hay rà soát mã nguồn không vận hành toàn trình như người dùng thật.',
    theory:
      'End-to-End Testing kiểm chứng toàn bộ chuỗi phụ thuộc từ giao diện người dùng qua mạng tới backend, đem lại độ tin cậy cao nhất về hành trình thực tế.',
    examTip:
      'Thấy mô tả "hành xử như người dùng thật thao tác khắp ứng dụng cả frontend lẫn backend" thì đó chính là End-to-End Test.',
    source: {
      name: 'freeCodeCamp Developer Quiz — Quality Assurance',
      url: 'https://github.com/freeCodeCamp/Developer_Quiz_Site/blob/main/src/data/quality-assurance-quiz.ts',
      license: 'BSD-3-Clause',
      originalQuestion:
        'What type of test behaves like a user to click around the app and verify that it functions correctly?',
    },
  },
  {
    id: 'SRC-TEST-05',
    topicId: 'MAD-TEST',
    difficulty: 'easy',
    keywords: ['UI Test', 'Unit Test'],
    question:
      'Trong Jetpack Compose, bộ công cụ UI Test sử dụng cấu trúc dữ liệu nào để tìm kiếm các phần tử trên màn hình và đọc thuộc tính của chúng?',
    options: [
      'Semantics tree — cây ngữ nghĩa song song với bố cục giao diện mô tả vai trò, nhãn và trạng thái của các thành phần.',
      'UI layout tree — cây đo đạc tọa độ pixel vật lý dùng riêng cho bước kết xuất đồ họa lên GPU.',
      'TalkBack tree — cây âm thanh nội bộ chỉ được hệ điều hành tạo ra khi người dùng bật trình đọc màn hình.',
      'Descendants tree — cây kế thừa lớp Kotlin do trình biên dịch sinh ra để quản lý đa hình đối tượng.',
    ],
    correctIndex: 0,
    explanation:
      'Jetpack Compose duy trì một cấu trúc song song gọi là Semantics tree chứa thông tin ngữ nghĩa (văn bản, nhãn tiếp cận, trạng thái chọn, testTag) để cả dịch vụ trợ năng lẫn khung UI Test truy vấn phần tử và kiểm chứng thuộc tính. UI Test không đọc trực tiếp pixel từ GPU và không phụ thuộc việc bật TalkBack.',
    theory:
      'Semantics Tree là cầu nối chuẩn giữa giao diện Jetpack Compose với dịch vụ trợ năng (Accessibility) và các bộ kiểm thử giao diện tự động (Compose Testing).',
    examTip:
      'Nhớ chính xác tên cấu trúc trong Jetpack Compose Testing: Semantics tree (không phải UI tree hay TalkBack tree).',
    source: {
      name: 'Google Android Developers — Accessibility, testing, and performance Quiz',
      url: 'https://developer.android.com/courses/quizzes/jetpack-compose-for-android-developers-4/jetpack-compose-for-android-developers-4',
      license: 'CC BY 4.0',
      originalQuestion:
        'Compose tests use a structure called the ___ to look for elements on the screen and read their properties.',
    },
  },
  {
    id: 'SRC-TEST-06',
    topicId: 'MAD-TEST',
    difficulty: 'easy',
    keywords: ['Test Case', 'Assertion'],
    question:
      'Mục đích của kỹ thuật kiểm thử luồng tiêu cực (Negative path testing) khi thiết kế Test Case là gì?',
    options: [
      'Chỉ kiểm tra nhanh các chức năng cơ bản nhất ở trạng thái dữ liệu lý tưởng để xác nhận bản dựng khởi động được.',
      'Kiểm tra sự kết nối giữa nhiều mô-đun bên trong nhằm đánh giá thông lượng xử lý khi tải cao.',
      'Chủ động tạo ra trạng thái lỗi (đầu vào sai, mất kết nối, thiếu quyền) và dùng Assertion xác nhận ứng dụng xử lý lỗi an toàn, không bị sập.',
      'Chạy lại toàn bộ các bài kiểm thử cũ nhằm xác nhận tính năng mới không làm hỏng chức năng đã phát hành trước đó.',
    ],
    correctIndex: 2,
    explanation:
      'Negative path testing cố ý đưa ứng dụng vào các tình huống bất lợi hoặc dữ liệu không hợp lệ rồi dùng Assertion xác minh ứng dụng phản hồi an toàn, có kiểm soát (handled gracefully: hiện thông báo lỗi rõ ràng, giữ trạng thái nhất quán thay vì crash). Các mô tả còn lại tương ứng với Smoke Testing, Integration/Load Testing và Regression Testing.',
    theory:
      'Negative Path Testing bổ sung cho Happy Path bằng cách xác minh cơ chế phòng vệ, thông báo lỗi và khả năng phục hồi của ứng dụng trước dữ liệu hoặc điều kiện sai lệch.',
    examTip:
      'Gặp cụm từ "tạo trạng thái lỗi để kiểm chứng ứng dụng xử lý an toàn, có kiểm soát (handled gracefully)" thì đó là Negative path testing.',
    source: {
      name: 'freeCodeCamp Developer Quiz — Quality Assurance',
      url: 'https://github.com/freeCodeCamp/Developer_Quiz_Site/blob/main/src/data/quality-assurance-quiz.ts',
      license: 'BSD-3-Clause',
      originalQuestion: 'What is Negative path testing used for?',
    },
  },
  {
    id: 'SRC-TEST-07',
    topicId: 'MAD-TEST',
    difficulty: 'easy',
    keywords: ['Test Automation', 'Test Case'],
    question:
      'Trong hệ sinh thái Test Automation, khái niệm test-runner (ví dụ JUnit Runner, AndroidJUnitRunner hoặc Jest) dùng để chỉ thành phần nào?',
    options: [
      'Ngôn ngữ lập trình chuyên biệt bắt buộc phải học riêng để viết toàn bộ kịch bản kiểm thử thay cho Kotlin hay JavaScript.',
      'Phần mềm có nhiệm vụ phát hiện, thực thi các bài kiểm thử tự động và báo cáo kết quả đạt hay thất bại cho ứng dụng.',
      'Công cụ sinh ngẫu nhiên toàn bộ mã nguồn nghiệp vụ của ứng dụng từ danh sách yêu cầu người dùng.',
      'Thiết bị phần cứng gắn ngoài chuyên đo nhiệt độ CPU của điện thoại trong quá trình kiểm thử giao diện.',
    ],
    correctIndex: 1,
    explanation:
      'Test-runner là phần mềm điều phối việc thực thi các Test Case tự động (tìm các hàm đánh dấu `@Test`, chạy thiết lập `@Before`/`@After`, thu thập lỗi Assertion và xuất báo cáo tổng hợp). Nó không phải ngôn ngữ lập trình, không sinh mã sản phẩm và cũng không phải thiết bị đo phần cứng.',
    theory:
      'Test-runner là động cơ thực thi của Test Automation, giúp tích hợp mượt mà các bộ kiểm thử vào IDE cục bộ lẫn đường ống CI/CD.',
    examTip:
      'Nhớ định nghĩa ngắn gọn: test-runner = phần mềm chạy bộ test và báo cáo kết quả đánh giá ứng dụng (ví dụ AndroidJUnitRunner, Jest).',
    source: {
      name: 'freeCodeCamp Developer Quiz — Quality Assurance',
      url: 'https://github.com/freeCodeCamp/Developer_Quiz_Site/blob/main/src/data/quality-assurance-quiz.ts',
      license: 'BSD-3-Clause',
      originalQuestion: 'What is a test-runner?',
    },
  },
  {
    id: 'SRC-TEST-08',
    topicId: 'MAD-TEST',
    difficulty: 'medium',
    keywords: ['Test Case', 'Unit Test', 'Assertion'],
    question:
      'Trong quy trình phát triển hướng kiểm thử Test-Driven Development (TDD), bước chuẩn tiếp theo ngay sau khi viết xong một Unit Test kèm Assertion bị thất bại (Red) là gì?',
    options: [
      'Bỏ qua kết quả thất bại của bài kiểm thử đó và tiếp tục xây dựng thêm nhiều màn hình giao diện mới.',
      'Viết thêm hàng loạt Test Case phức tạp hơn nữa mà chưa triển khai bất kỳ dòng mã nghiệp vụ nào.',
      'Tạm dừng hoàn toàn kiểm thử đơn vị và chuyển sang kiểm thử thủ công trên điện thoại thật để tiết kiệm thời gian.',
      'Triển khai lượng mã nguồn tối thiểu cần thiết để bài kiểm thử vượt qua (Green), sau đó tái cấu trúc (Refactor) mã nguồn cho sạch đẹp.',
    ],
    correctIndex: 3,
    explanation:
      'TDD vận hành theo chu trình lặp ngắn Red -> Green -> Refactor: trước tiên viết Test Case mô tả đặc tả kỳ vọng và thấy nó fail (Red), kế tiếp viết đoạn mã tối giản nhất để thỏa mãn Assertion (Green), cuối cùng tối ưu cấu trúc mã nguồn (Refactor) trong khi bộ test bảo đảm không làm sai lệch hành vi.',
    theory:
      'Test-Driven Development (TDD) đặt logic kiểm thử đi trước logic ứng dụng theo vòng lặp Red-Green-Refactor, thúc đẩy thiết kế mô-đun rõ ràng và dễ kiểm thử.',
    examTip:
      'Nhớ bộ ba bước TDD bất di bất dịch: Red (viết test fail) -> Green (code tối thiểu để pass) -> Refactor (làm sạch code giữ test xanh).',
    source: {
      name: 'freeCodeCamp Developer Quiz — Quality Assurance',
      url: 'https://github.com/freeCodeCamp/Developer_Quiz_Site/blob/main/src/data/quality-assurance-quiz.ts',
      license: 'BSD-3-Clause',
      originalQuestion:
        'What is the typical process after writing unit tests in Test-Driven Development (TDD)?',
    },
  },
  {
    id: 'SRC-TEST-09',
    topicId: 'MAD-TEST',
    difficulty: 'medium',
    keywords: ['Test Automation', 'Integration Test'],
    question:
      'Khi bổ sung một tính năng mới vào bản dựng của ứng dụng di động, loại kiểm thử nào được thực thi lại nhằm đảm bảo thay đổi mới không vô tình làm hỏng các chức năng hiện có?',
    options: [
      'Smoke Testing — chỉ kiểm tra sơ bộ xem ứng dụng có mở được màn hình đầu tiên hay không.',
      'Regression Testing — chạy lại các bộ kiểm thử hiện có để phát hiện lỗi hồi quy phát sinh ngoài ý muốn trên tính năng cũ.',
      'Exploratory Testing — kiểm thử tự do không kịch bản nhằm khám phá các lỗi chưa từng biết đến ở tính năng mới.',
      'Compatibility Testing — kiểm tra mức độ tương thích hiển thị trên các kích thước màn hình và phiên bản hệ điều hành mới.',
    ],
    correctIndex: 1,
    explanation:
      'Regression Testing (kiểm thử hồi quy) áp dụng lại các bộ Test Case tự động (từ Unit đến Integration Test) ở các giai đoạn phát triển sau nhằm chắc chắn mã mới không phá vỡ hành vi đã kiểm chứng trước đó. Smoke Testing chỉ kiểm tra sơ bộ bản dựng, Exploratory không dựa trên bộ kịch bản lặp lại, còn Compatibility tập trung vào môi trường thiết bị.',
    theory:
      'Regression Testing là lá chắn an toàn giúp đội ngũ liên tục phát hành tính năng mới và tái cấu trúc mã nguồn mà không đánh mất chất lượng đã đạt được.',
    examTip:
      'Thấy từ khóa "tính năng mới không vô tình làm hỏng chức năng cũ (existing functionality)" thì chắc chắn là Regression Testing.',
    source: {
      name: 'freeCodeCamp Developer Quiz — Quality Assurance',
      url: 'https://github.com/freeCodeCamp/Developer_Quiz_Site/blob/main/src/data/quality-assurance-quiz.ts',
      license: 'BSD-3-Clause',
      originalQuestion:
        "What type of testing is done on a new feature to ensure that it doesn't accidentally break existing functionality?",
    },
  },
  {
    id: 'SRC-TEST-10',
    topicId: 'MAD-TEST',
    difficulty: 'medium',
    keywords: ['Unit Test', 'Repository Test'],
    question:
      'Khi viết Local Unit Test trên JVM cho một ViewModel gọi `viewModelScope.launch` (mặc định dùng `Dispatchers.Main` của Android), lời gọi nào được dùng trong quy tắc kiểm thử để thay thế `Main` dispatcher bằng `TestDispatcher`?',
    codeSnippet: `class MainDispatcherRule(
    private val testDispatcher: TestDispatcher = UnconfinedTestDispatcher()
) : TestWatcher() {
    override fun starting(description: Description) {
        // Thay thế Dispatchers.Main tại đây
    }
    override fun finished(description: Description) {
        Dispatchers.resetMain()
    }
}`,
    options: [
      '`Dispatchers.setMain(testDispatcher)` để gắn `TestDispatcher` thay cho luồng Main vốn không tồn tại trên JVM cục bộ.',
      '`runBlocking(testDispatcher)` để tự động khởi tạo Android Looper thật ngay trong môi trường máy chủ CI.',
      '`Dispatchers.resetMain()` để chuyển mọi tác vụ sang chạy song song trên bộ điều phối IO cục bộ.',
      '`runTest(testDispatcher)` để thay đổi toàn cục thuộc tính `Dispatchers.Main` cho tất cả các lớp kiểm thử khác.',
    ],
    correctIndex: 0,
    explanation:
      'Local Unit Test chạy trên JVM không có Android Main Looper nên `viewModelScope` sẽ ném lỗi nếu gọi `Dispatchers.Main` mặc định. Ta cần gọi `Dispatchers.setMain(testDispatcher)` trước khi chạy test (thường đặt trong JUnit Rule) và khôi phục lại bằng `Dispatchers.resetMain()` khi kết thúc để giữ cô lập giữa các bài test.',
    theory:
      'Trong `kotlinx-coroutines-test`, cặp hàm `Dispatchers.setMain()` và `Dispatchers.resetMain()` cho phép thay thế an toàn Main Dispatcher trong môi trường Local Unit Test không có Android Looper.',
    examTip:
      'Nhớ đúng cặp hàm thiết lập và dọn dẹp Main Dispatcher cho Unit Test: `Dispatchers.setMain(...)` khi bắt đầu và `Dispatchers.resetMain()` khi kết thúc.',
    source: {
      name: 'Google Android Developers — Android Basics with Compose (Unit 5, Pathway 2 Quiz)',
      url: 'https://developer.android.com/courses/quizzes/android-basics-compose-unit-5-pathway-2/android-basics-compose-unit-5-pathway-2',
      license: 'CC BY 4.0',
      originalQuestion:
        'Which of the following is used to replace the Main dispatcher with a TestDispatcher in a local unit test:',
    },
  },
  {
    id: 'SRC-TEST-11',
    topicId: 'MAD-TEST',
    difficulty: 'medium',
    keywords: ['Unit Test', 'Repository Test', 'Assertion'],
    question:
      'Trong thư viện kiểm thử Kotlin Coroutines (`kotlinx-coroutines-test`), vai trò chính của hàm `runTest()` khi viết Repository Test hoặc Unit Test cho các hàm `suspend` là gì?',
    codeSnippet: `@Test
fun networkRepository_getPhotos_verifyPhotoList() = runTest {
    val repository = NetworkMarsPhotosRepository(
        marsApiService = FakeMarsApiService()
    )
    assertEquals(FakeDataSource.photosList, repository.getMarsPhotos())
}`,
    options: [
      'Biên dịch mã nguồn Kotlin thành tệp APK để tự động cài đặt lên Android Emulator trước khi gọi hàm kiểm thử.',
      'Chuyển đổi hàm `suspend` thành hàm đồng bộ chặn luồng thật và giữ nguyên toàn bộ thời gian chờ `delay()` theo đồng hồ thực.',
      'Tự động sinh ra lớp giả lập cho mọi interface mạng mà không cần lập trình viên cung cấp `FakeMarsApiService`.',
      'Tạo môi trường coroutine kiểm thử cho phép gọi trực tiếp hàm `suspend`, tự động bỏ qua độ trễ ảo và đảm bảo các Assertion chạy tất định.',
    ],
    correctIndex: 3,
    explanation:
      'Hàm `suspend` chỉ có thể được gọi từ một coroutine hoặc hàm `suspend` khác. `runTest()` cung cấp `TestScope` để chạy trực tiếp hàm `suspend` trong bài Unit/Repository Test, đồng thời dùng bộ lập lịch thời gian ảo bỏ qua các lệnh `delay()` nhằm tránh chờ thời gian thực như `runBlocking`.',
    theory:
      'Hàm `runTest()` là điểm vào tiêu chuẩn của `kotlinx-coroutines-test` để kiểm thử các hàm `suspend` một cách nhanh chóng, cô lập và không phụ thuộc đồng hồ thời gian thực.',
    examTip:
      'Gặp bài test gọi hàm `suspend` (Repository/UseCase/ViewModel), luôn chọn `runTest { ... }` thay vì `runBlocking { ... }`.',
    source: {
      name: 'Google Android Developers — Android Basics with Compose (Unit 5, Pathway 2 Quiz)',
      url: 'https://developer.android.com/courses/quizzes/android-basics-compose-unit-5-pathway-2/android-basics-compose-unit-5-pathway-2',
      license: 'CC BY 4.0',
      originalQuestion:
        'The runTest() function can be used to test suspend functions.',
    },
  },
  {
    id: 'SRC-TEST-12',
    topicId: 'MAD-TEST',
    difficulty: 'medium',
    keywords: ['Repository Test', 'Fake', 'Mock'],
    question:
      'Theo hướng dẫn kiến trúc chính thức của Google Android Developers, tổ hợp lợi ích nào sau đây là ĐÚNG khi áp dụng Dependency Injection (DI) vào ứng dụng?',
    options: [
      'Giúp ứng dụng thực thi mã máy nhanh gấp nhiều lần và tự động giảm một nửa dung lượng bộ nhớ RAM sử dụng.',
      'Loại bỏ hoàn toàn nhu cầu tách tầng Data Layer và cho phép truy vấn mạng trực tiếp ngay trong hàm `@Composable`.',
      'Tăng khả năng tái sử dụng mã nguồn, giúp việc tái cấu trúc (refactor) dễ dàng hơn và hỗ trợ viết Repository Test/Unit Test bằng Fake hoặc Mock.',
      'Tự động tạo toàn bộ các bài UI Test cho mọi màn hình mà không cần khai báo bất kỳ quy tắc kiểm thử nào.',
    ],
    correctIndex: 2,
    explanation:
      'Google Android Developers nêu rõ 3 lợi ích cốt lõi của Dependency Injection: tái sử dụng mã (reusability), dễ tái cấu trúc (easier refactoring) và dễ kiểm thử (ease of testing) vì các phụ thuộc như API service hay DAO có thể dễ dàng hoán đổi bằng Fake hoặc Mock. DI là kỹ thuật kiến trúc chứ không trực tiếp làm ứng dụng chạy nhanh hơn hay tự sinh UI Test.',
    theory:
      'Dependency Injection tách rời việc khởi tạo khỏi việc sử dụng phụ thuộc, tạo điều kiện tiên quyết để thay thế thành phần thật bằng Test Doubles (Fake/Mock) trong Unit Test và Repository Test.',
    examTip:
      'Bẫy hay gặp trong đề Google Android Quiz: DI giúp tái sử dụng, dễ refactor và dễ test — nhưng KHÔNG làm ứng dụng chạy nhanh hơn.',
    source: {
      name: 'Google Android Developers — Android Basics with Compose (Unit 5, Pathway 2 Quiz)',
      url: 'https://developer.android.com/courses/quizzes/android-basics-compose-unit-5-pathway-2/android-basics-compose-unit-5-pathway-2',
      license: 'CC BY 4.0',
      originalQuestion:
        'The advantages of using Dependency Injection (DI) in your app include which of the following:',
    },
  },
  {
    id: 'SRC-TEST-13',
    topicId: 'MAD-TEST',
    difficulty: 'medium',
    keywords: ['UI Test', 'Emulator'],
    question:
      'Trong Jetpack Compose UI Test, phát biểu nào mô tả đúng nhất khả năng kiểm thử từng thành phần giao diện (`@Composable`) với `createComposeRule()`?',
    options: [
      'Có thể kiểm thử một `@Composable` hoàn toàn cô lập bằng cách truyền trực tiếp dữ liệu trạng thái giả định vào `setContent` mà không cần khởi chạy toàn bộ luồng màn hình.',
      'Bắt buộc phải khởi chạy từ màn hình đăng nhập đầu tiên và đi qua toàn bộ cây điều hướng thì mới kiểm thử được một nút bấm ở màn hình chi tiết.',
      'Chỉ cho phép kiểm thử các thành phần không có tham số đầu vào và không thể giả lập thao tác nhấn chạm trên Emulator.',
      'Chỉ chạy được khi kết nối trực tiếp tới máy chủ dữ liệu production vì Compose không hỗ trợ truyền trạng thái tĩnh.',
    ],
    correctIndex: 0,
    explanation:
      'Một ưu điểm thiết kế lớn của Jetpack Compose là các hàm `@Composable` mang tính khai báo và nhận trạng thái qua tham số (State Hoisting). Nhờ `createComposeRule()` và `setContent { ... }`, lập trình viên có thể dựng riêng lẻ một thành phần hay một màn hình cụ thể với dữ liệu kiểm thử trên Emulator để kiểm chứng nhanh và chính xác.',
    theory:
      'Kết hợp State Hoisting với `createComposeRule()` cho phép kiểm thử cô lập từng thành phần giao diện Compose mà không phụ thuộc vào phần còn lại của ứng dụng.',
    examTip:
      'Compose hỗ trợ đầy đủ kiểm thử thành phần cô lập (component testing in isolation) thông qua `createComposeRule().setContent { ... }`.',
    source: {
      name: 'Google Android Developers — Accessibility, testing, and performance Quiz',
      url: 'https://developer.android.com/courses/quizzes/jetpack-compose-for-android-developers-4/jetpack-compose-for-android-developers-4',
      license: 'CC BY 4.0',
      originalQuestion:
        'True or False: In Compose, you can test a component in isolation.',
    },
  },
  {
    id: 'SRC-TEST-14',
    topicId: 'MAD-TEST',
    difficulty: 'medium',
    keywords: ['Test Case', 'Test Automation'],
    question:
      'Trong quy trình đảm bảo chất lượng phần mềm, mục tiêu chính của kiểm thử nhanh bản dựng (Smoke Testing) là gì?',
    options: [
      'Tìm ra và loại bỏ 100% mọi lỗi tiềm ẩn ở mọi trường hợp biên trước khi nộp ứng dụng lên cửa hàng.',
      'Kiểm chứng đầy đủ mọi yêu cầu nghiệp vụ chi tiết và tài liệu đặc tả của khách hàng trên tất cả các màn hình.',
      'Xác minh nhanh gọn rằng các chức năng cơ bản, cốt lõi nhất của bản dựng hoạt động ổn định trước khi tiến hành các vòng kiểm thử chuyên sâu hơn.',
      'Đảm bảo ứng dụng tương thích tuyệt đối với mọi dòng thiết bị phần cứng và phiên bản hệ điều hành trên thị trường.',
    ],
    correctIndex: 2,
    explanation:
      'Smoke Testing là tập nhỏ các Test Case nhẹ và nhanh chạy ngay sau khi có bản build mới (build verification) để phát hiện sớm những lỗi nghiêm trọng khiến ứng dụng không khởi chạy được hoặc hỏng luồng cốt lõi. Nếu Smoke Test thất bại, bản build bị từ chối ngay để tránh lãng phí thời gian chạy bộ kiểm thử nặng phía sau.',
    theory:
      'Smoke Testing đóng vai trò cổng sàng lọc nhanh (Build Verification Test), giúp tiết kiệm thời gian QA và tài nguyên CI trước khi chạy kiểm thử chức năng đầy đủ.',
    examTip:
      'Nhớ bản chất Smoke Testing: nhanh, nhẹ, kiểm tra chức năng cơ bản nhất (basic functionality) để quyết định bản build có đáng test sâu tiếp hay không.',
    source: {
      name: 'freeCodeCamp Developer Quiz — Quality Assurance',
      url: 'https://github.com/freeCodeCamp/Developer_Quiz_Site/blob/main/src/data/quality-assurance-quiz.ts',
      license: 'BSD-3-Clause',
      originalQuestion: 'What is the purpose of smoke testing?',
    },
  },
  {
    id: 'SRC-TEST-15',
    topicId: 'MAD-TEST',
    difficulty: 'medium',
    keywords: ['Emulator', 'UI Test', 'Integration Test'],
    question:
      'Theo tài liệu chính thức "Fundamentals of testing Android apps" của Google, trong tình huống nào lập trình viên cần đặt bài kiểm thử vào thư mục `src/androidTest` để chạy dưới dạng Instrumented Test trên Android Emulator hoặc thiết bị thật?',
    options: [
      'Khi kiểm thử các hàm tính toán thuần Kotlin không sử dụng bất kỳ thư viện hay lớp nào của hệ điều hành Android.',
      'Khi bài kiểm thử cần tương tác thực tế với Android framework, giao diện người dùng (Compose/Espresso), vòng đời Activity hoặc hệ thống lưu trữ trên môi trường Android thật.',
      'Khi muốn chạy toàn bộ hàng nghìn bài kiểm thử nhỏ chỉ trong vài trăm mili-giây trực tiếp trên máy ảo JVM.',
      'Khi chỉ cần kiểm tra định dạng cú pháp và quy tắc đặt tên biến mà không biên dịch ứng dụng.',
    ],
    correctIndex: 1,
    explanation:
      'Android phân tách rõ Local Tests (`src/test`, chạy nhanh trên JVM cho logic thuần và ViewModel cô lập) và Instrumented Tests (`src/androidTest`, chạy trên Emulator hoặc thiết bị vật lý). Những kịch bản cần Android OS thật như UI Test, tương tác vòng đời thành phần, `Parcelable`, hoặc tích hợp SQLite/Room bản thật cần môi trường Instrumented Test để đảm bảo độ chân thực.',
    theory:
      'Tài liệu Android Testing phân loại kiểm thử theo phạm vi (Small, Medium, Large) và môi trường thực thi (Local trên JVM vs Instrumented trên Emulator/Real Device) để cân bằng tốc độ và độ chân thực.',
    examTip:
      'Cần Android framework thật / UI rendering / vòng đời thiết bị -> `src/androidTest` (Instrumented Test trên Emulator/Real Device); logic thuần -> `src/test` (Local JVM).',
    source: {
      name: 'Android Developers Official Documentation — Fundamentals of testing Android apps',
      url: 'https://developer.android.com/training/testing/fundamentals',
      license: 'CC BY 4.0',
    },
  },
  {
    id: 'SRC-TEST-16',
    topicId: 'MAD-TEST',
    difficulty: 'hard',
    keywords: ['Fake', 'Mock', 'Unit Test'],
    question:
      'Theo hướng dẫn chính thức của Android Developers về Test Doubles, điểm phân biệt cốt lõi giữa `Fake`, `Stub` và `Mock`, cùng khuyến nghị thực hành khi kiểm thử tầng dữ liệu là gì?',
    options: [
      '`Stub` luôn có cơ sở dữ liệu hoạt động thật trong RAM, còn `Fake` chỉ trả về giá trị rỗng và dùng để kiểm tra số lần gọi hàm.',
      '`Mock` luôn được Android khuyến nghị dùng thay cho `Fake` ở mọi lớp vì `Mock` giúp bài kiểm thử không bao giờ bị hỏng khi tái cấu trúc mã nội bộ.',
      '`Fake` và `Mock` là hai tên gọi đồng nghĩa của cùng một kỹ thuật tạo đối tượng bằng reflection trong Mockito và MockK.',
      '`Fake` là bản triển khai rút gọn nhưng hoạt động thật (thường được Android ưu tiên cho Repository/DataSource); `Stub` chỉ trả về dữ liệu cố định định sẵn; còn `Mock` dùng để kiểm chứng tương tác lời gọi hàm.',
    ],
    correctIndex: 3,
    explanation:
      'Tài liệu Android Test Doubles phân loại rõ: `Fake` có logic vận hành đơn giản hóa (ví dụ lưu danh sách trong bộ nhớ) giúp kiểm thử trạng thái tự nhiên và tránh phụ thuộc chặt vào chi tiết gọi hàm; `Stub` chỉ trả kết quả lập trình sẵn mà không lưu trạng thái thật; `Mock` theo dõi và xác minh kỳ vọng tương tác. Google khuyến nghị ưu tiên `Fake` khi có thể thay vì lạm dụng thư viện sinh `Mock`.',
    theory:
      'Trong 5 loại Test Doubles (Dummy, Stub, Fake, Spy, Mock), Android Developers khuyến khích ưu tiên Fake cho các phụ thuộc có trạng thái để tăng độ bền của Unit Test trước thay đổi cài đặt.',
    examTip:
      'Phân biệt bộ ba hay bị nhầm: Stub = trả kết quả cứng; Fake = bản chạy thật thu nhỏ có state (Android ưu tiên); Mock = kiểm chứng tương tác lời gọi.',
    source: {
      name: 'Android Developers Official Documentation — Use test doubles in Android',
      url: 'https://developer.android.com/training/testing/fundamentals/test-doubles',
      license: 'CC BY 4.0',
    },
  },
  {
    id: 'SRC-TEST-17',
    topicId: 'MAD-TEST',
    difficulty: 'hard',
    keywords: ['Repository Test', 'Integration Test'],
    question:
      'Khi ứng dụng có nhiều loại dữ liệu nghiệp vụ khác nhau (ví dụ hồ sơ người dùng, danh mục sản phẩm và lịch sử thanh toán), vì sao hướng dẫn kiến trúc Android KHÔNG khuyến khích gộp tất cả các nguồn dữ liệu đó vào chung một lớp Repository duy nhất?',
    options: [
      'Vì mỗi loại dữ liệu nên có Repository riêng biệt để đảm bảo tách biệt trách nhiệm, giúp cô lập ranh giới khi viết Repository Test và tránh làm phình to phụ thuộc trong Integration Test.',
      'Vì trình biên dịch Kotlin giới hạn mỗi lớp Repository chỉ được phép khai báo tối đa hai hàm `suspend` trong cùng một tệp.',
      'Vì cơ sở dữ liệu Room không cho phép truy cập từ hai nguồn dữ liệu khác nhau trong cùng một ứng dụng Android.',
      'Vì kiến trúc Android yêu cầu mỗi màn hình giao diện phải truy vấn thẳng xuống bảng SQLite mà không qua Repository.',
    ],
    correctIndex: 0,
    explanation:
      'Theo khuyến nghị Data Layer của Google Android Developers, ứng dụng nên tạo một lớp Repository riêng cho từng loại dữ liệu nghiệp vụ (như `UserRepository`, `ProductRepository`, `PaymentRepository`). Dồn mọi nguồn dữ liệu vào một "God Repository" sẽ tạo ra điểm nghẽn phụ thuộc chằng chịt, khiến mỗi bài Repository Test phải khởi tạo hàng loạt Test Double không liên quan và khó bảo trì.',
    theory:
      'Nguyên tắc Separation of Concerns ở Data Layer yêu cầu mỗi Repository chỉ chịu trách nhiệm cho một miền dữ liệu nhất định, tối ưu khả năng kiểm thử đơn vị và kiểm thử tích hợp.',
    examTip:
      'Thấy nhận định "dồn tất cả nguồn dữ liệu khác nhau vào chung một Repository cho tiện" -> chắc chắn là SAI; mỗi loại dữ liệu phải có Repository riêng.',
    source: {
      name: 'Google Android Developers — Android Basics with Compose (Unit 5, Pathway 2 Quiz)',
      url: 'https://developer.android.com/courses/quizzes/android-basics-compose-unit-5-pathway-2/android-basics-compose-unit-5-pathway-2',
      license: 'CC BY 4.0',
      originalQuestion:
        'If your app has more than one type of data source, they should all be stored in the same repository for ease of use.',
    },
  },
  {
    id: 'SRC-TEST-18',
    topicId: 'MAD-TEST',
    difficulty: 'hard',
    keywords: ['Test Case', 'End-to-End Test'],
    question:
      'Kết hợp hai nguyên lý kinh điển của kiểm thử phần mềm là Exhaustive Testing (kiểm thử vét cạn) và Defect Clustering (tụ cụm lỗi), chiến lược nào sau đây phản ánh tư duy kỹ thuật chính xác nhất?',
    options: [
      'Bắt buộc thực hiện kiểm thử vét cạn 100% mọi tổ hợp đầu vào trên mọi màn hình ở giai đoạn End-to-End Test ngay trước ngày phát hành.',
      'Giả định lỗi luôn phân bố đều ngẫu nhiên trên tất cả các mô-đun nên chỉ cần chọn ngẫu nhiên một vài Test Case đơn giản để kiểm tra.',
      'Thừa nhận kiểm thử vét cạn là bất khả thi về thời gian và chi phí, do đó cần ưu tiên thiết kế Test Case kỹ lưỡng dựa trên rủi ro và tập trung sâu hơn vào các mô-đun phức tạp thường phát sinh nhiều lỗi.',
      'Loại bỏ hoàn toàn bước thiết kế Test Case theo phân vùng tương đương vì chỉ cần chạy kiểm thử tự động liên tục thì mọi tổ hợp đều sẽ được bao phủ.',
    ],
    correctIndex: 2,
    explanation:
      'Nguyên lý kiểm thử chỉ ra rằng kiểm thử vét cạn mọi tổ hợp dữ liệu và trạng thái là bất khả thi (trừ bài toán cực kỳ tầm thường), đồng thời theo hiện tượng Defect Clustering, phần lớn khuyết tật thường tập trung trong một số ít mô-đun phức tạp nhất. Vì vậy kỹ sư phải phân bổ Test Case và End-to-End Test theo mức độ rủi ro và mật độ lỗi thực tế.',
    theory:
      'Hai nguyên lý cốt lõi của kiểm thử phần mềm: Exhaustive Testing là bất khả thi, và Defect Clustering cho thấy một tỷ lệ nhỏ mô-đun thường chứa phần lớn lỗi cần tập trung nguồn lực kiểm thử.',
    examTip:
      'Nhớ hai nguyên lý nền tảng QA: "Exhaustive testing is impossible" và "Defect clustering" -> luôn ưu tiên kiểm thử theo rủi ro, không cố vét cạn vô hạn.',
    source: {
      name: 'freeCodeCamp Developer Quiz — Quality Assurance',
      url: 'https://github.com/freeCodeCamp/Developer_Quiz_Site/blob/main/src/data/quality-assurance-quiz.ts',
      license: 'BSD-3-Clause',
      originalQuestion:
        'Which of the following most accurately describes exhaustive testing?',
    },
  },
  {
    id: 'SRC-TEST-19',
    topicId: 'MAD-TEST',
    difficulty: 'hard',
    keywords: ['Test Case', 'Assertion', 'Unit Test'],
    question:
      'Nhận định nào sau đây là SAI về giá trị và giới hạn thực tế của việc sử dụng kiểm thử phần mềm tự động?',
    options: [
      'Áp dụng kiểm thử phần mềm bài bản giúp nâng cao mức độ an toàn, bảo mật của sản phẩm trước các lỗi xử lý ngoại lệ.',
      'Phát hiện và khắc phục lỗi sớm nhờ bộ kiểm thử tự động giúp tiết kiệm đáng kể chi phí sửa lỗi về sau.',
      'Duy trì chất lượng ổn định thông qua kiểm thử giúp nâng cao mức độ hài lòng và niềm tin của người dùng cuối.',
      'Chỉ cần ứng dụng vượt qua toàn bộ bộ Test Case và Assertion tự động thì chắc chắn sản phẩm đã đáp ứng đúng mọi nhu cầu thực tế của người dùng.',
    ],
    correctIndex: 3,
    explanation:
      'Kiểm thử tự động giúp cải thiện bảo mật, tiết kiệm chi phí bảo trì và nâng cao chất lượng trải nghiệm. Tuy nhiên, ngay cả một ứng dụng gần như không có lỗi kỹ thuật và pass toàn bộ Assertion vẫn có thể thất bại nếu xây dựng sai yêu cầu người dùng (nhầm lẫn giữa Verification "xây đúng cách" và Validation "xây đúng thứ người dùng cần").',
    theory:
      'Nguyên lý "Absence-of-errors fallacy": phần mềm không có lỗi kỹ thuật và đạt 100% bài kiểm thử vẫn trở nên vô ích nếu không giải quyết đúng bài toán và yêu cầu của người dùng.',
    examTip:
      'Cảnh giác với ngụy biện "không lỗi = đáp ứng đúng yêu cầu người dùng": test chỉ xác minh theo đặc tả ta viết, không tự động đảm bảo đặc tả đó đúng với nhu cầu thị trường.',
    source: {
      name: 'freeCodeCamp Developer Quiz — Quality Assurance',
      url: 'https://github.com/freeCodeCamp/Developer_Quiz_Site/blob/main/src/data/quality-assurance-quiz.ts',
      license: 'BSD-3-Clause',
      originalQuestion:
        'Which of the following statements are false about using software tests?',
    },
  },
  {
    id: 'SRC-TEST-20',
    topicId: 'MAD-TEST',
    difficulty: 'hard',
    keywords: ['Emulator', 'Test Automation', 'UI Test', 'End-to-End Test'],
    question:
      'Khi mở rộng hệ thống Test Automation cho ứng dụng Android nhiều màn hình, vì sao Android Developers khuyến nghị kết hợp cấu hình Emulator chuẩn hóa (như Gradle Managed Devices) cho UI Test tự động đồng thời giữ tách biệt với bộ End-to-End Test?',
    options: [
      'Vì Gradle Managed Devices tự động xóa toàn bộ mã nguồn Unit Test trên JVM để tập trung chạy duy nhất bài kiểm thử giao diện.',
      'Vì cấu hình Emulator chuẩn hóa theo mã nguồn (device profile, API level, system image) giúp tái lập môi trường nhất quán giữa máy cá nhân và CI, giảm lỗi khác biệt môi trường cho UI Test mà vẫn giữ bộ E2E gọn nhẹ cho các luồng trọng yếu.',
      'Vì Android Emulator có thể mô phỏng chính xác 100% thời lượng pin thực tế và phần cứng cảm biến độc quyền của mọi hãng điện thoại.',
      'Vì End-to-End Test không được phép chạy trên bất kỳ loại Emulator nào mà chỉ chạy được bằng cách đọc tệp cấu hình XML tĩnh.',
    ],
    correctIndex: 1,
    explanation:
      'Khai báo cấu hình Android Emulator trong Gradle (Gradle Managed Devices) cho phép Gradle tự tải đúng system image, khởi chạy, thực thi UI Test cô lập và dọn dẹp đồng nhất trên cả máy lập trình viên lẫn máy chủ CI, giảm hẳn tình trạng "chạy được trên máy tôi nhưng hỏng trên CI". Đồng thời vẫn tách riêng bộ E2E Test ít số lượng để kiểm soát thời gian chạy và chi phí.',
    theory:
      'Chuẩn hóa môi trường Emulator trong Test Automation (như Gradle Managed Devices) tăng tính lặp lại và mở rộng của Instrumented UI Test trong khi vẫn giữ kỷ luật phân tầng theo Testing Pyramid.',
    examTip:
      'Gặp bài toán "UI Test lúc xanh lúc đỏ giữa máy dev và máy CI do lệch cấu hình Emulator" -> giải pháp chuẩn Android là chuẩn hóa thiết bị ảo bằng Gradle Managed Devices.',
    source: {
      name: 'Android Developers Official Documentation — Fundamentals of testing Android apps',
      url: 'https://developer.android.com/training/testing/fundamentals',
      license: 'CC BY 4.0',
    },
  },
];
