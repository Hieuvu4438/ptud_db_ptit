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
      'Xác nhận toàn bộ luồng chức năng tổng thể của ứng dụng khi đã triển khai đầy đủ trên máy chủ thật.',
      'Đảm bảo sự tích hợp chính xác giữa nhiều tầng dịch vụ, API mạng và cơ sở dữ liệu trong môi trường thật.',
      'Chia nhỏ mã nguồn thành các đơn vị độc lập (hàm, lớp) và kiểm thử từng đơn vị một cách cô lập.',
      'Đánh giá trực quan tính thẩm mỹ của bố cục giao diện người dùng và phản hồi thao tác trên màn hình thật.',
    ],
    correctIndex: 2,
    hint: 'Chú ý từ "Unit" (đơn vị): tầng kiểm thử này có cần kết nối nhiều dịch vụ cùng lúc hay tập trung vào phạm vi nhỏ nhất?',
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
      'Đóng vai trò tài liệu sống mô tả hành vi kỳ vọng của mã nguồn, giúp thành viên mới nhanh chóng hiểu hệ thống.',
      'Tự động sinh ra toàn bộ tài liệu đặc tả API OpenAPI và hướng dẫn sử dụng giao diện cho người dùng cuối.',
      'Chỉ phục vụ riêng cho đội ngũ QA theo dõi tiến độ kiểm thử nên không phản ánh cách gọi hàm hay quy tắc nghiệp vụ.',
      'Thay thế hoàn toàn nhu cầu viết tài liệu kiến trúc tổng thể và chỉ hữu ích cho các kiến trúc sư lâu năm đọc hiểu.',
    ],
    correctIndex: 0,
    hint: 'Khác với tài liệu viết tay dễ bị lỗi thời, một bài test chạy thành công luôn cho thấy chính xác hàm hoặc lớp cần dùng thế nào.',
    explanation:
      'Các bài Unit Test đặt tên rõ ràng theo ngữ cảnh đầu vào và kết quả mong đợi tạo thành "tài liệu sống" (living documentation): chúng luôn được thực thi cùng mã nguồn nên không bị lỗi thời như tài liệu viết tay tách rời. Chúng giúp thành viên mới đọc hiểu cách sử dụng lớp/hàm thực tế chứ không tự sinh tài liệu OpenAPI/hướng dẫn người dùng cuối và không thay thế tài liệu kiến trúc tổng thể.',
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
      'Static Analysis — phân tích cú pháp, quy tắc viết mã và kiểu dữ liệu ngay lúc soạn mã mà không thực thi chương trình.',
      'Unit Test — kiểm tra riêng lẻ từng hàm đơn độc đã tách hoàn toàn khỏi mọi phụ thuộc và mô-đun xung quanh.',
      'End-to-End Test — chạy xuyên suốt toàn bộ ứng dụng từ giao diện người dùng đến hệ thống máy chủ backend thật.',
      'Integration Test — xác minh nhiều đơn vị hoặc thành phần giao tiếp và phối hợp ăn khớp với nhau.',
    ],
    correctIndex: 3,
    hint: 'Phân loại theo phạm vi ghép nối: nằm giữa mức kiểm thử một đơn vị độc lập và mức chạy toàn trình cả ứng dụng.',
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
      'Static Analysis — quét mã nguồn tĩnh bằng công cụ linter nhằm phát hiện sớm lỗi cú pháp và kiểu dữ liệu.',
      'End-to-End Test — vận hành toàn bộ ứng dụng từ giao diện tới máy chủ để kiểm chứng luồng người dùng thực tế.',
      'Unit Test — kiểm thử một lớp logic thuần độc lập trên máy ảo JVM mà không khởi dựng bất kỳ màn hình nào.',
      'White-Box Code Inspection — rà soát trực tiếp mã nguồn nội bộ để đánh giá độ phức tạp và nhánh rẽ thuật toán.',
    ],
    correctIndex: 1,
    hint: 'Loại kiểm thử này nằm trên đỉnh kim tự tháp kiểm thử, kiểm chứng trọn vẹn hành trình từ đầu giao diện đến cuối hệ thống.',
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
      'Semantics tree — cây ngữ nghĩa song song với bố cục mô tả vai trò, nhãn và trạng thái của thành phần.',
      'UI layout tree — cây đo đạc tọa độ pixel vật lý dùng riêng cho quá trình kết xuất đồ họa lên màn hình GPU.',
      'TalkBack tree — cây âm thanh trợ năng nội bộ chỉ được hệ điều hành khởi tạo khi người dùng bật đọc màn hình.',
      'Descendants tree — cây phân cấp kế thừa lớp Kotlin do trình biên dịch sinh ra để quản lý đa hình đối tượng.',
    ],
    correctIndex: 0,
    hint: 'Cấu trúc cây này chạy song song với UI tree và phục vụ đồng thời cả công cụ trợ năng (Accessibility) lẫn kiểm thử Compose.',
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
      'Chỉ kiểm tra nhanh các chức năng cốt lõi ở điều kiện dữ liệu lý tưởng để xác nhận bản dựng khởi động ổn định.',
      'Kiểm tra khả năng phối hợp giữa nhiều mô-đun bên trong nhằm đánh giá thông lượng xử lý khi chịu tải đồng thời cao.',
      'Chủ động tạo trạng thái lỗi (dữ liệu sai, mất mạng, thiếu quyền) và dùng Assertion xác nhận ứng dụng xử lý an toàn.',
      'Chạy lại toàn bộ các bộ kiểm thử cũ nhằm xác nhận tính năng mới bổ sung không làm hỏng chức năng đã phát hành trước đó.',
    ],
    correctIndex: 2,
    hint: 'Đối lập với Happy Path (mọi thứ đều thuận lợi), kỹ thuật này cố tình đưa ứng dụng vào các tình huống bất lợi để xem phản ứng ra sao.',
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
      'Ngôn ngữ kịch bản chuyên biệt thay thế hoàn toàn Kotlin hoặc JavaScript khi lập trình viên cần viết các bài kiểm thử.',
      'Phần mềm phát hiện, thực thi các bài kiểm thử tự động và tổng hợp báo cáo kết quả đạt hay thất bại.',
      'Trình phân tích tĩnh tự động sinh mã nguồn nghiệp vụ hoàn chỉnh dựa trên danh sách các yêu cầu chức năng đầu vào.',
      'Công cụ đo đạc hiệu năng phần cứng chuyên dụng chỉ thu thập mức tiêu thụ pin và khung hình GPU trên thiết bị thật.',
    ],
    correctIndex: 1,
    hint: 'Hãy nghĩ đến đúng vai trò của "runner": thành phần nào tìm các hàm `@Test`, điều phối vòng đời thực thi và in kết quả pass/fail?',
    explanation:
      'Test-runner là phần mềm điều phối việc thực thi các Test Case tự động (tìm các hàm đánh dấu `@Test`, chạy thiết lập `@Before`/`@After`, thu thập lỗi Assertion và xuất báo cáo tổng hợp). Nó không phải ngôn ngữ kịch bản riêng, không sinh mã nghiệp vụ và cũng không phải công cụ đo pin hay khung hình phần cứng.',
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
      'Tạm vô hiệu hóa bài kiểm thử đang thất bại đó để giữ pipeline xanh rồi tiếp tục xây dựng thêm các màn hình giao diện mới.',
      'Viết phủ toàn bộ hàng chục Test Case cho mọi kịch bản biên phức tạp trước khi triển khai bất kỳ dòng mã nghiệp vụ nào.',
      'Hoàn thiện kiến trúc tối ưu hóa hiệu năng cao ngay từ đầu rồi chuyển sang kiểm thử thủ công trên thiết bị thật để đối chiếu.',
      'Viết lượng mã nguồn tối thiểu giúp bài kiểm thử vượt qua (Green), sau đó tái cấu trúc (Refactor) mã sạch hơn.',
    ],
    correctIndex: 3,
    hint: 'Nhớ chu trình ba màu kinh điển của TDD: sau trạng thái đỏ (Red), bạn cần chuyển nhanh sang trạng thái nào trước khi tối ưu mã?',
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
      'Smoke Testing — chỉ kiểm tra sơ bộ bản dựng xem ứng dụng có khởi chạy và mở được màn hình chính hay không.',
      'Regression Testing — chạy lại các bộ test hiện có để phát hiện lỗi hồi quy phát sinh trên tính năng cũ.',
      'Exploratory Testing — kiểm thử tự do không kịch bản định sẵn nhằm khám phá các lỗi ẩn ở tính năng vừa thêm.',
      'Compatibility Testing — kiểm tra khả năng hiển thị nhất quán trên nhiều kích thước màn hình và phiên bản hệ điều hành.',
    ],
    correctIndex: 1,
    hint: 'Nghĩ đến thuật ngữ chỉ hiện tượng "hồi quy" — tức các chức năng trước đây vốn chạy đúng nay bỗng bị hỏng sau khi sửa mã.',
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
      '`Dispatchers.setMain(testDispatcher)` để gắn `TestDispatcher` thay cho luồng Main vốn không có trên JVM cục bộ.',
      '`runBlocking(testDispatcher)` để tự động khởi tạo Android Main Looper thật ngay trong môi trường máy chủ CI.',
      '`Dispatchers.resetMain()` để chuyển toàn bộ coroutine trong ViewModel sang chạy song song trên luồng IO cục bộ.',
      '`runTest(testDispatcher)` để ghi đè toàn cục `Dispatchers.Main` cho tất cả các lớp kiểm thử khác trong tiến trình.',
    ],
    correctIndex: 0,
    hint: 'Nhìn vào hàm `finished()` đã gọi `Dispatchers.resetMain()` — vậy trong `starting()` cần lời gọi đối xứng nào để thiết lập trước đó?',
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
      'Chạy hàm `suspend` trực tiếp trên nhóm luồng thật `Dispatchers.IO` để đo độ trễ mạng thực tế từ máy chủ từ xa.',
      'Chuyển đổi hàm `suspend` thành lời gọi chặn luồng và giữ nguyên toàn bộ thời gian chờ `delay()` theo đồng hồ thực.',
      'Tự động sinh ra lớp giả lập cho mọi interface mạng nên lập trình viên không cần tạo `FakeMarsApiService`.',
      'Tạo `TestScope` cho phép gọi trực tiếp hàm `suspend`, bỏ qua độ trễ `delay()` ảo và giữ các Assertion tất định.',
    ],
    correctIndex: 3,
    hint: 'Hãy so sánh `runTest` với `runBlocking`: một công cụ kiểm thử coroutine tốt cần xử lý lời gọi `suspend` và `delay()` theo đồng hồ thật hay ảo?',
    explanation:
      'Hàm `suspend` chỉ có thể được gọi từ một coroutine hoặc hàm `suspend` khác. `runTest()` cung cấp `TestScope` để chạy trực tiếp hàm `suspend` trong bài Unit/Repository Test, đồng thời dùng bộ lập lịch thời gian ảo bỏ qua các lệnh `delay()` nhằm tránh chờ thời gian thực như `runBlocking`. Nó không chạy trên luồng IO thật để đo mạng và không tự sinh lớp giả lập thay cho `FakeMarsApiService`.',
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
      'Tăng trực tiếp tốc độ thực thi mã máy lúc chạy và tự động cắt giảm một nửa dung lượng bộ nhớ RAM ứng dụng sử dụng.',
      'Loại bỏ nhu cầu tách tầng Data Layer và cho phép gọi trực tiếp API mạng ngay bên trong các hàm `@Composable`.',
      'Tăng khả năng tái sử dụng mã, dễ tái cấu trúc (refactor) và dễ viết Repository/Unit Test bằng Fake hoặc Mock.',
      'Tự động sinh ra toàn bộ kịch bản UI Test cho mọi màn hình mà lập trình viên không cần viết quy tắc kiểm thử.',
    ],
    correctIndex: 2,
    hint: 'DI là kỹ thuật thiết kế kiến trúc giúp giảm phụ thuộc cứng; nó mang lại lợi ích ở khâu bảo trì và kiểm thử chứ không tự tăng tốc CPU.',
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
      'Có thể kiểm thử một `@Composable` cô lập bằng cách truyền trạng thái giả định vào `setContent` mà không chạy cả app.',
      'Bắt buộc phải khởi chạy từ màn hình đăng nhập đầu tiên và đi qua toàn bộ đồ thị điều hướng để kiểm thử một nút bấm.',
      'Chỉ kiểm thử được các thành phần tĩnh không nhận tham số đầu vào và không hỗ trợ giả lập thao tác chạm trên Emulator.',
      'Chỉ hoạt động khi kết nối trực tiếp tới máy chủ dữ liệu thật vì khung kiểm thử Compose không nhận trạng thái cục bộ.',
    ],
    correctIndex: 0,
    hint: 'Nhờ nguyên tắc State Hoisting, một hàm `@Composable` nhận dữ liệu qua tham số nên có cần dựng toàn bộ cây điều hướng để test riêng nó không?',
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
      'Tìm ra và loại bỏ triệt để 100% mọi lỗi tiềm ẩn ở mọi trường hợp biên trước khi gửi bản dựng lên cửa hàng.',
      'Kiểm chứng đầy đủ từng yêu cầu nghiệp vụ chi tiết và mọi kịch bản phụ theo tài liệu đặc tả trên tất cả màn hình.',
      'Xác minh nhanh các chức năng cốt lõi của bản dựng hoạt động ổn định trước khi chạy các vòng kiểm thử sâu hơn.',
      'Đảm bảo ứng dụng tương thích tuyệt đối với mọi dòng thiết bị phần cứng và phiên bản hệ điều hành đang có mặt.',
    ],
    correctIndex: 2,
    hint: 'Hãy nghĩ đến bước sàng lọc "cửa ngõ" chạy ngay sau khi build xong để quyết định bản dựng có đủ khỏe để test sâu tiếp hay không.',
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
      'Khi kiểm thử các hàm tính toán nghiệp vụ thuần Kotlin hoàn toàn không phụ thuộc vào thư viện hệ điều hành Android.',
      'Khi cần tương tác thật với Android framework, giao diện Compose/Espresso, vòng đời Activity hoặc lưu trữ cục bộ.',
      'Khi muốn thực thi hàng nghìn bài kiểm thử nhỏ chỉ trong vài trăm mili-giây trực tiếp trên máy ảo JVM cục bộ.',
      'Khi chỉ cần kiểm tra quy tắc định dạng cú pháp và cảnh báo tĩnh bằng Lint mà không biên dịch gói cài đặt APK.',
    ],
    correctIndex: 1,
    hint: 'So sánh `src/test` (JVM nhanh, không có OS Android) và `src/androidTest` (chạy trên thiết bị/Emulator có đầy đủ Android runtime).',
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
      '`Stub` luôn chạy một cơ sở dữ liệu hoàn chỉnh trong RAM, còn `Fake` chỉ trả về giá trị mặc định và dùng để đếm số lần gọi hàm.',
      '`Mock` luôn được Android khuyến nghị dùng thay cho `Fake` ở mọi tầng vì giúp bài test không bị hỏng khi tái cấu trúc mã nội bộ.',
      '`Fake` và `Mock` là hai tên gọi đồng nghĩa cho cùng kỹ thuật sinh đối tượng động bằng reflection trong thư viện Mockito và MockK.',
      '`Fake` là bản triển khai rút gọn hoạt động thật (được ưu tiên cho Repository); `Stub` trả dữ liệu định sẵn; `Mock` kiểm chứng tương tác.',
    ],
    correctIndex: 3,
    hint: 'Hãy đối chiếu ba vai trò: loại nào có logic chạy thật trong bộ nhớ, loại nào chỉ trả giá trị cứng, và loại nào xác minh lời gọi phương thức?',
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
      'Mỗi miền dữ liệu nên có Repository riêng để tách trách nhiệm, cô lập ranh giới khi viết Repository Test và tránh phình phụ thuộc.',
      'Các framework Dependency Injection như Hilt không hỗ trợ tiêm đồng thời nhiều hơn hai DataSource vào chung một lớp Repository.',
      'Cơ sở dữ liệu Room bắt buộc mỗi bảng dữ liệu phải ánh xạ 1-1 với một Activity nên không thể dùng chung một lớp quản lý dữ liệu.',
      'Gọi nhiều hàm `suspend` khác miền trong cùng một lớp Repository sẽ khiến `CoroutineScope` tự động khóa chéo khi chạy song song.',
    ],
    correctIndex: 0,
    hint: 'Xét theo nguyên tắc tách biệt trách nhiệm (Separation of Concerns): điều gì xảy ra với danh sách phụ thuộc khi test một "God Repository"?',
    explanation:
      'Theo khuyến nghị Data Layer của Google Android Developers, ứng dụng nên tạo một lớp Repository riêng cho từng loại dữ liệu nghiệp vụ (như `UserRepository`, `ProductRepository`, `PaymentRepository`). Dồn mọi nguồn dữ liệu vào một "God Repository" sẽ tạo ra điểm nghẽn phụ thuộc chằng chịt, khiến mỗi bài Repository Test phải khởi tạo hàng loạt Test Double không liên quan và khó bảo trì. Hilt, Room hay Coroutines không có những giới hạn kỹ thuật sai lệch như các phương án nhiễu.',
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
      'Bắt buộc kiểm thử vét cạn 100% mọi tổ hợp đầu vào trên mọi màn hình ở tầng End-to-End Test ngay trước ngày phát hành.',
      'Giả định lỗi luôn phân bố đều ngẫu nhiên trên mọi mô-đun nên chỉ cần chia đều lượng Test Case cơ bản cho tất cả màn hình.',
      'Thừa nhận vét cạn là bất khả thi nên ưu tiên thiết kế Test Case theo rủi ro và tập trung sâu vào các mô-đun hay sinh lỗi.',
      'Bỏ qua kỹ thuật phân vùng tương đương vì chạy kiểm thử tự động liên tục trên CI sẽ tự bao phủ mọi tổ hợp đầu vào.',
    ],
    correctIndex: 2,
    hint: 'Vì không thể thử hết mọi tổ hợp đầu vào và lỗi thường tập trung ở vài mô-đun phức tạp, bạn nên phân bổ nguồn lực kiểm thử theo tiêu chí nào?',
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
      'Áp dụng kiểm thử phần mềm bài bản giúp nâng cao mức độ an toàn và độ tin cậy của sản phẩm trước các lỗi xử lý ngoại lệ.',
      'Phát hiện và khắc phục lỗi sớm nhờ bộ kiểm thử tự động giúp giảm đáng kể chi phí sửa lỗi ở các giai đoạn sau.',
      'Duy trì chất lượng ổn định qua từng bản phát hành nhờ kiểm thử giúp nâng cao sự hài lòng và niềm tin của người dùng cuối.',
      'Vượt qua toàn bộ bộ Test Case và Assertion tự động đảm bảo sản phẩm đã đáp ứng đúng mọi nhu cầu người dùng.',
    ],
    correctIndex: 3,
    hint: 'Hãy phân biệt Verification (xây dựng đúng theo đặc tả kỹ thuật) và Validation (sản phẩm có thực sự giải quyết đúng nhu cầu người dùng không).',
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
      'Vì Gradle Managed Devices cho phép chạy UI Test ngay trên máy ảo JVM mà không cần khởi tạo bất kỳ ảnh hệ thống Android nào.',
      'Vì khai báo Emulator chuẩn hóa theo mã (profile, API, image) giúp đồng nhất môi trường máy dev và CI, đồng thời giữ bộ E2E gọn cho luồng trọng yếu.',
      'Vì Android Emulator tái lập chính xác 100% thời lượng pin thực tế và phần cứng cảm biến độc quyền của mọi hãng sản xuất điện thoại.',
      'Vì khung kiểm thử Android cấm chạy đồng thời UI Test và End-to-End Test trong cùng một kho mã nguồn Gradle đa mô-đun.',
    ],
    correctIndex: 1,
    hint: 'Nghĩ đến lỗi "xanh trên máy tôi nhưng đỏ trên CI" do lệch cấu hình Emulator và kỷ luật phân tầng tốc độ của Testing Pyramid.',
    explanation:
      'Khai báo cấu hình Android Emulator trong Gradle (Gradle Managed Devices) cho phép Gradle tự tải đúng system image, khởi chạy, thực thi UI Test cô lập và dọn dẹp đồng nhất trên cả máy lập trình viên lẫn máy chủ CI, giảm hẳn tình trạng "chạy được trên máy tôi nhưng hỏng trên CI". Đồng thời vẫn tách riêng bộ E2E Test ít số lượng để kiểm soát thời gian chạy và chi phí. Gradle Managed Devices vẫn chạy trên system image Android thật chứ không phải JVM thuần, và Emulator không thể thay thế 100% đo pin hay phần cứng cảm biến độc quyền.',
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
