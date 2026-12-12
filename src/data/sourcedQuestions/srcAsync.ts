import type { RawQuestion } from '../../types/quiz';

export const SRC_ASYNC_QUESTIONS: readonly RawQuestion[] = [
  {
    id: 'SRC-ASYNC-01',
    topicId: 'MAD-ASYNC',
    difficulty: 'easy',
    keywords: ['Coroutine', 'Thread', 'Worker Thread'],
    question:
      'Trong Kotlin Coroutines, thành phần nào chịu trách nhiệm quyết định luồng (Thread hoặc nhóm Worker Thread) cụ thể ở tầng dưới sẽ được dùng để thực thi một coroutine?',
    options: [
      'CoroutineScope — đối tượng quản lý nhóm luồng vật lý cố định cho từng hàm suspend',
      'Dispatcher — bộ điều phối xác định luồng thực thi như Main, IO hoặc Default',
      'Job — đối tượng tự động cấp phát nhân CPU riêng cho từng tác vụ chạy nền',
      'GlobalScope — biến toàn cục chịu trách nhiệm chuyển đổi giữa Main Thread và luồng nền',
    ],
    correctIndex: 1,
    hint: 'Phân biệt giữa thành phần quản lý vòng đời/cấu trúc cha-con của coroutine với thành phần chọn luồng hoặc thread pool thực thi.',
    explanation:
      'CoroutineDispatcher (ví dụ Dispatchers.Main, Dispatchers.IO, Dispatchers.Default) chịu trách nhiệm phân bổ coroutine lên luồng hoặc thread pool thích hợp ở tầng dưới. CoroutineScope chỉ quản lý vòng đời và ngữ cảnh chung của các coroutine con, Job đại diện cho một đơn vị công việc có thể hủy, còn GlobalScope là một phạm vi toàn cục không nên dùng trực tiếp trong UI.',
    theory:
      'Theo khóa học Coroutines của Android Developers, Dispatcher quyết định luồng thực thi nền bên dưới của coroutine, tách biệt hoàn toàn logic bất đồng bộ khỏi việc quản lý OS Thread thủ công.',
    examTip:
      'Hỏi "thành phần nào quyết định thread mà coroutine chạy trên đó" -> chọn ngay `Dispatcher` (không nhầm với `CoroutineScope` hay `Job`).',
    source: {
      name: 'Google Android Developers — Coroutines',
      url: 'https://developer.android.com/courses/quizzes/android-basics-kotlin-unit-4-pathway-1/android-basics-kotlin-unit-4-pathway-1',
      license: 'CC BY 4.0',
      originalQuestion:
        'What is responsible for determining which thread is used behind the scenes by a coroutine?',
    },
  },
  {
    id: 'SRC-ASYNC-02',
    topicId: 'MAD-ASYNC',
    difficulty: 'easy',
    keywords: ['Coroutine', 'Cancellation'],
    question:
      'Trong Kotlin Coroutines, phát biểu nào mô tả chính xác nhất bản chất và vai trò của đối tượng Job được trả về từ coroutine builder?',
    options: [
      'Là một hàm đặc biệt dùng để khóa cứng luồng hiện tại cho tới khi hệ điều hành giải phóng bộ nhớ RAM',
      'Là danh sách hàng đợi chứa tất cả các kết quả phản hồi HTTP ngay sau khi hoàn tất gọi API mạng',
      'Là đơn vị thực thi cố định không thể bị hủy ngang sau khi đã bắt đầu chạy trên thiết bị di động',
      'Là một đơn vị công việc có vòng đời xác định và có thể hủy (cancelable unit of work)',
    ],
    correctIndex: 3,
    hint: 'Liên hệ vai trò tay cầm (handle) do launch() trả về: bạn dùng nó để theo dõi trạng thái vòng đời, chờ hoàn tất hay chủ động hủy tác vụ?',
    explanation:
      'Job là tay cầm (handle) đại diện cho một tác vụ bất đồng bộ có vòng đời (New, Active, Completing, Completed, Cancelling, Cancelled) và hỗ trợ hủy chủ động qua job.cancel() hoặc chờ hoàn thành qua job.join(). Job không khóa cứng luồng như cơ chế đồng bộ cũ và hoàn toàn có thể bị hủy giữa chừng theo cơ chế hợp tác.',
    theory:
      'Trong Kotlin Coroutines, mỗi coroutine gắn với một đối tượng Job quản lý trạng thái vòng đời, quan hệ cha-con trong cây đồng thời có cấu trúc và khả năng hủy bỏ tác vụ.',
    examTip:
      'Nhớ định nghĩa gốc của Google Android Developers: `Job` = cancelable unit of work (đơn vị công việc có thể hủy của coroutine).',
    source: {
      name: 'Google Android Developers — Coroutines',
      url: 'https://developer.android.com/courses/quizzes/android-basics-kotlin-unit-4-pathway-1/android-basics-kotlin-unit-4-pathway-1',
      license: 'CC BY 4.0',
      originalQuestion:
        'True or False: A Job is a cancelable unit of work performed by a coroutine.',
    },
  },
  {
    id: 'SRC-ASYNC-03',
    topicId: 'MAD-ASYNC',
    difficulty: 'easy',
    keywords: ['Coroutine', 'Concurrency'],
    question:
      'Trong Kotlin, nếu một hàm thông thường trực tiếp gọi một hàm suspend khác ở bên trong thân hàm mà không mở coroutine builder mới, yêu cầu bắt buộc nào của trình biên dịch được áp dụng?',
    options: [
      'Hàm gọi đó bắt buộc phải đánh dấu từ khóa suspend để gọi trực tiếp hàm suspend khác',
      'Hàm gọi đó không cần gắn từ khóa suspend vì trình biên dịch tự chuyển nó thành hàm chạy trên Main Thread',
      'Hàm gọi đó bắt buộc phải trả về kiểu Deferred<Unit> thay vì kiểu dữ liệu trả về thông thường',
      'Hàm gọi đó bắt buộc phải khai báo trong lớp kế thừa từ Thread mới có thể biên dịch thành công',
    ],
    correctIndex: 0,
    hint: 'Hàm suspend cần cơ chế Continuation do trình biên dịch sinh ra, nên nó chỉ có thể được gọi trực tiếp trong ngữ cảnh hỗ trợ tạm ngưng.',
    explanation:
      'Trình biên dịch Kotlin quy định nghiêm ngặt: một hàm suspend chỉ được phép gọi từ bên trong một hàm suspend khác hoặc bên trong một coroutine (được tạo bởi launch, async, runBlocking...). Nếu một hàm thường gọi trực tiếp hàm suspend mà không có từ khóa suspend, mã nguồn sẽ báo lỗi biên dịch ngay lập tức.',
    theory:
      'Từ khóa suspend cho phép hàm tạm ngưng và tiếp tục thực thi sau đó thông qua Continuation; do đó mọi hàm trực tiếp gọi suspend function đều phải là suspend function hoặc chạy trong một coroutine.',
    examTip:
      'Quy tắc biên dịch bất biến trong Kotlin: hàm `suspend` chỉ gọi được từ hàm `suspend` khác hoặc từ bên trong coroutine builder (`launch`/`async`).',
    source: {
      name: 'Google Android Developers — Coroutines',
      url: 'https://developer.android.com/courses/quizzes/android-basics-kotlin-unit-4-pathway-1/android-basics-kotlin-unit-4-pathway-1',
      license: 'CC BY 4.0',
      originalQuestion:
        'True or False: If a function already calls a suspend function, then it does not need to be marked as a suspend function itself.',
    },
  },
  {
    id: 'SRC-ASYNC-04',
    topicId: 'MAD-ASYNC',
    difficulty: 'easy',
    keywords: ['Worker', 'Background Job'],
    question:
      'Trong Android Studio, công cụ kiểm tra chuyên dụng nào giúp lập trình viên trực quan hóa đồ thị chuỗi công việc, theo dõi trạng thái thời gian thực và gỡ lỗi các WorkManager Worker?',
    options: [
      'Logcat dùng để xem toàn bộ nhật ký hệ thống dưới dạng văn bản thuần',
      'Device Manager dùng để tạo và khởi chạy các thiết bị ảo Android Emulator',
      'Background Task Inspector trong cửa sổ App Inspection của Android Studio',
      'Layout Inspector dùng để phân tích cây phân cấp View trên giao diện người dùng',
    ],
    correctIndex: 2,
    hint: 'Trong cửa sổ App Inspection của Android Studio, công cụ nào chuyên trực quan hóa đồ thị chuỗi và trạng thái thời gian thực của tác vụ nền?',
    explanation:
      'Background Task Inspector (thuộc App Inspection của Android Studio) được thiết kế riêng để quan sát WorkManager Workers, xem đồ thị chuỗi (graph view), kiểm tra dữ liệu đầu vào/đầu ra, ràng buộc và thậm chí dừng chủ động Worker đang chạy để gỡ lỗi. Logcat chỉ hiện văn bản log, Device Manager quản lý máy ảo, còn Layout Inspector chỉ kiểm tra cây giao diện.',
    theory:
      'Android Studio cung cấp Background Task Inspector để trực quan hóa, theo dõi vòng đời (ENQUEUED, RUNNING, SUCCEEDED, FAILED, CANCELLED) và dừng thử nghiệm các WorkManager Worker khi debug.',
    examTip:
      'Gỡ lỗi & theo dõi WorkManager trực quan trong Android Studio -> chọn ngay `Background Task Inspector` (trong App Inspection).',
    source: {
      name: 'Google Android Developers — Schedule tasks with WorkManager',
      url: 'https://developer.android.com/courses/quizzes/android-basics-compose-unit-7-pathway-1/android-basics-compose-unit-7-pathway-1',
      license: 'CC BY 4.0',
      originalQuestion:
        "Which tool helps you visualize, monitor, and debug your app's workers?",
    },
  },
  {
    id: 'SRC-ASYNC-05',
    topicId: 'MAD-ASYNC',
    difficulty: 'easy',
    keywords: ['Worker', 'Background Job'],
    question:
      'Khi lập lịch một WorkRequest bằng Android WorkManager, cách thức chuẩn để truyền dữ liệu đầu vào (ví dụ đường dẫn URI tệp ảnh cần xử lý) cho đối tượng Worker là gì?',
    options: [
      'Truyền trực tiếp các biến tham số đầu vào vào chữ ký hàm doWork() ngay khi gọi enqueue()',
      'Gán trực tiếp giá trị dữ liệu mới vào thuộc tính worker.inputData ngay sau khi tạo lớp Worker',
      'Dùng Intent kèm Bundle rồi gắn trực tiếp vào hàm khởi tạo WorkManager.getInstance() khi đăng ký Worker',
      'Đóng gói cặp khóa-giá trị bằng đối tượng Data và gắn vào WorkRequest qua setInputData()',
    ],
    correctIndex: 3,
    hint: 'WorkManager lưu trạng thái tác vụ xuống CSDL nội bộ để chạy bền vững sau khi khởi động lại, nên dữ liệu truyền vào phải tuần tự hóa gọn nhẹ.',
    explanation:
      'WorkManager sử dụng lớp bất biến androidx.work.Data để lưu trữ các cặp key-value gọn nhẹ (giới hạn kích thước tối đa 10KB) có thể tuần tự hóa bền vững xuống CSDL nội bộ của WorkManager. Lập trình viên truyền đối tượng Data qua setInputData() trên WorkRequest.Builder và đọc lại bên trong doWork() thông qua thuộc tính chỉ đọc inputData.',
    theory:
      'Trong WorkManager, dữ liệu đầu vào và đầu ra giữa ứng dụng với Worker hoặc giữa các Worker nối chuỗi được trao đổi qua đối tượng Data chứa các cặp khóa-giá trị gọn nhẹ.',
    examTip:
      'Truyền dữ liệu vào Worker = dùng `Data` (`workDataOf("KEY" to value)`) + `.setInputData(data)` trên `WorkRequest` (không truyền tham số vào `doWork()`).',
    source: {
      name: 'Google Android Developers — Schedule tasks with WorkManager',
      url: 'https://developer.android.com/courses/quizzes/android-basics-compose-unit-7-pathway-1/android-basics-compose-unit-7-pathway-1',
      license: 'CC BY 4.0',
      originalQuestion:
        'Which of the following options is a way to pass input data to a worker?',
    },
  },
  {
    id: 'SRC-ASYNC-06',
    topicId: 'MAD-ASYNC',
    difficulty: 'easy',
    keywords: ['Scheduler', 'Background Job', 'Worker'],
    question:
      'Trong WorkManager, việc cấu hình để tác vụ nền chỉ chạy khi thiết bị còn đủ dung lượng lưu trữ trống, pin không yếu hoặc đang kết nối Wi-Fi được gọi là cơ chế gì?',
    options: [
      'Work Constraints (ràng buộc điều kiện thực thi của tác vụ)',
      'Work Chaining (nối chuỗi các tác vụ phụ thuộc thứ tự)',
      'Work Cancellation (hủy bỏ tác vụ đang nằm trong hàng đợi)',
      'Backoff Policy (chính sách giãn cách thời gian khi thử lại)',
    ],
    correctIndex: 0,
    hint: 'Phân biệt bốn khái niệm cốt lõi của WorkManager: ràng buộc điều kiện phần cứng, nối chuỗi thứ tự, hủy hàng đợi và giãn cách thử lại.',
    explanation:
      'Constraints cho phép khai báo các điều kiện trạng thái phần cứng/hệ thống (mạng, sạc pin, pin không yếu, bộ nhớ trống, thiết bị nhàn rỗi) mà bộ lập lịch phải kiểm tra thỏa mãn trước khi cho Worker chạy. Chaining là sắp xếp thứ tự nhiều công việc phụ thuộc, Cancellation là hủy công việc, còn Backoff Policy chỉ áp dụng khi Worker trả về Result.retry().',
    theory:
      'WorkManager Constraints ràng buộc thời điểm chạy tác vụ nền với điều kiện tài nguyên thiết bị (như Wi-Fi, pin, bộ nhớ trống) giúp bảo vệ trải nghiệm và thời lượng pin người dùng.',
    examTip:
      'Thấy "điều kiện trạng thái thiết bị như Wi-Fi, pin, dung lượng trống trước khi chạy Worker" -> chọn ngay `Constraints`.',
    source: {
      name: 'Google Android Developers — Schedule tasks with WorkManager',
      url: 'https://developer.android.com/courses/quizzes/android-basics-kotlin-unit-6-pathway-1/android-basics-kotlin-unit-6-pathway-1',
      license: 'CC BY 4.0',
      originalQuestion:
        'Making execution dependent on device state such as storage space and battery life are examples of',
    },
  },
  {
    id: 'SRC-ASYNC-07',
    topicId: 'MAD-ASYNC',
    difficulty: 'easy',
    keywords: ['Background Job', 'Scheduler', 'Main Thread'],
    question:
      'Trong bốn tình huống dưới đây trên Android, tác vụ nào KHÔNG cần thiết phải dùng đến Jetpack WorkManager?',
    options: [
      'Tải xuống gói dữ liệu dung lượng lớn kéo dài và cần đảm bảo hoàn tất ngay cả khi người dùng thoát app',
      'Lập lịch tự động đồng bộ nhật ký hệ thống định kỳ theo khoảng thời gian lặp lại',
      'Thực hiện một yêu cầu HTTP GET ngắn hạn để hiển thị kết quả ngay lên màn hình người dùng đang mở',
      'Tải ảnh sao lưu lên đám mây ở chế độ nền sau khi người dùng đã chuyển sang ứng dụng khác',
    ],
    correctIndex: 2,
    hint: 'WorkManager tối ưu cho tác vụ nền bền vững (persistent/deferrable); còn tác vụ gắn chặt vòng đời màn hình đang mở nên dùng cơ chế nào?',
    explanation:
      'Một yêu cầu GET thông thường phục vụ trực tiếp cho màn hình đang hiển thị nên dùng Kotlin Coroutines gắn với viewModelScope/lifecycleScope để phản hồi tức thì và tự hủy khi người dùng rời màn hình. Ngược lại, các tác vụ dài hạn, chạy lặp định kỳ hoặc cần hoàn tất bền vững khi app ở nền mới là bài toán đúng của WorkManager.',
    theory:
      'WorkManager chỉ dành cho persistent & deferrable background work; các yêu cầu mạng tức thời gắn chặt với vòng đời màn hình hiện tại nên dùng Kotlin Coroutines thay vì WorkManager.',
    examTip:
      'Phân ranh giới rõ: gọi API hiển thị ngay cho màn hình đang mở -> Coroutines (`viewModelScope`); việc nền bền vững/định kỳ -> WorkManager.',
    source: {
      name: 'Google Android Developers — Schedule tasks with WorkManager',
      url: 'https://developer.android.com/courses/quizzes/android-basics-kotlin-unit-6-pathway-1/android-basics-kotlin-unit-6-pathway-1',
      license: 'CC BY 4.0',
      originalQuestion: 'Which of the following would not require WorkManager?',
    },
  },
  {
    id: 'SRC-ASYNC-08',
    topicId: 'MAD-ASYNC',
    difficulty: 'medium',
    keywords: ['Async/Await', 'Blocking', 'Coroutine'],
    question:
      'Phát biểu nào sau đây là SAI khi so sánh hai hàm dựng coroutine async() và runBlocking() trong Kotlin?',
    options: [
      'Cả async() và runBlocking() đều nhận một khối lambda suspend để thực thi mã bất đồng bộ bên trong',
      'Cả async() và runBlocking() đều trả về đối tượng Deferred<T> để lấy giá trị bằng await()',
      'Trong mã ứng dụng Android thực tế, lập trình viên thường tránh dùng runBlocking() vì nó chặn luồng gọi',
      'Khi khởi chạy tác vụ bằng async(), lập trình viên gọi hàm await() trên Deferred để nhận giá trị trả về',
    ],
    correctIndex: 1,
    hint: 'So sánh kiểu dữ liệu trả về của hai builder: một bên trả về lời hứa tương lai cần gọi await(), bên kia chặn luồng và trả kết quả ngay.',
    explanation:
      'Chỉ có async() trả về Deferred<T> (một lời hứa chứa kết quả tương lai lấy ra qua await()). Ngược lại, runBlocking() chặn (block) luồng hiện tại cho đến khi khối lambda hoàn tất rồi trả về trực tiếp giá trị kiểu T, KHÔNG trả về Deferred. Ba phát biểu còn lại đều hoàn toàn chính xác theo tài liệu Android Developers.',
    theory:
      'async() khởi chạy coroutine không chặn và trả về Deferred<T> (thu giá trị bằng await()), trong khi runBlocking() chặn cứng luồng gọi và trả trực tiếp kết quả kiểu T.',
    examTip:
      'Cẩn thận kiểu trả về: `launch` -> `Job`, `async` -> `Deferred<T>` (dùng `.await()`), `runBlocking` -> trực tiếp kiểu `T` (và chặn thread).',
    source: {
      name: 'Google Android Developers — Coroutines',
      url: 'https://developer.android.com/courses/quizzes/android-basics-kotlin-unit-4-pathway-1/android-basics-kotlin-unit-4-pathway-1',
      license: 'CC BY 4.0',
      originalQuestion:
        'Which statement below is false about async() and runBlocking()?',
    },
  },
  {
    id: 'SRC-ASYNC-09',
    topicId: 'MAD-ASYNC',
    difficulty: 'medium',
    keywords: ['Thread', 'Concurrency', 'Main Thread'],
    question:
      'Theo khóa học Coroutines của Google Android Developers, phát biểu nào là SAI khi liệt kê các hạn chế và rủi ro của việc trực tiếp quản lý lớp Thread thủ công trong ứng dụng Android?',
    options: [
      'Dễ phát sinh lỗi Race Conditions khi nhiều luồng cùng đọc và ghi dữ liệu chia sẻ thiếu đồng bộ',
      'Có thể tạo ra kết quả đầu ra không nhất quán (inconsistent output) do thứ tự định thời luồng thay đổi',
      'Dễ gây giao diện kém phản hồi (unresponsive UI) khi lạm dụng quá nhiều luồng hoặc đồng bộ sai cách với Main Thread',
      'Lớp Thread đã bị đánh dấu lỗi thời (deprecated) và bị loại bỏ hoàn toàn khỏi thư viện chuẩn JVM/Android',
    ],
    correctIndex: 3,
    hint: 'Tự hỏi xem Kotlin Coroutines ở tầng dưới thực chất đang chạy trên nền tảng luồng nào của JVM/Android để nhận ra phát biểu vô lý.',
    explanation:
      'Lớp java.lang.Thread KHÔNG hề bị deprecated và vẫn là nền tảng hệ điều hành bên dưới mà chính Coroutines Dispatchers sử dụng. Lý do Android khuyến nghị dùng Coroutines thay vì viết trực tiếp với Thread là để tránh các cạm bẫy kinh điển như race conditions, đầu ra bất định, tốn tài nguyên chuyển ngữ cảnh và giao diện giật/treo.',
    theory:
      'Lập trình đa luồng thủ công bằng Thread dễ gây race condition, kết quả bất định và ảnh hưởng độ mượt UI, nhưng bản thân lớp Thread vẫn là cơ chế nền tảng không hề bị deprecated.',
    examTip:
      'Đừng mắc bẫy câu hỏi về `Thread`: `Thread` KHÔNG bị deprecated; Coroutines chỉ là lớp trừu tượng hiện đại và nhẹ hơn chạy trên Thread Pool.',
    source: {
      name: 'Google Android Developers — Coroutines',
      url: 'https://developer.android.com/courses/quizzes/android-basics-kotlin-unit-4-pathway-1/android-basics-kotlin-unit-4-pathway-1',
      license: 'CC BY 4.0',
      originalQuestion:
        'Which of the following are some of the pitfalls of directly using threads in your code?',
    },
  },
  {
    id: 'SRC-ASYNC-10',
    topicId: 'MAD-ASYNC',
    difficulty: 'medium',
    keywords: ['Coroutine', 'Cancellation', 'Thread'],
    question:
      'Trong bốn nhận định dưới đây về cơ chế vận hành của Kotlin Coroutines, nhận định nào là ĐÚNG?',
    options: [
      'Một coroutine có thể được thực thi hoặc không thực thi (nếu bị hủy sớm hoặc cấu hình LAZY)',
      'Sau khi đã khởi tạo, một coroutine không bao giờ có thể bị hủy cho tới khi chạy hết lệnh cuối cùng',
      'Mọi coroutine trong ứng dụng Android mặc định và bắt buộc luôn luôn chỉ chạy trên Main Thread',
      'Coroutines loại bỏ hoàn toàn nhu cầu dùng nhiều luồng bằng cách ép toàn bộ tác vụ chạy trên một OS Thread duy nhất',
    ],
    correctIndex: 0,
    hint: 'Cảnh giác với các khẳng định tuyệt đối như "không bao giờ hủy" hay "luôn chạy trên một luồng", và nhớ lại chế độ khởi chạy LAZY.',
    explanation:
      'Một coroutine có vòng đời độc lập và hoàn toàn có thể không thực thi nếu scope cha bị hủy sớm trước khi Dispatcher kịp điều phối nó, hoặc khi dùng CoroutineStart.LAZY mà không gọi start()/await(). Ba nhận định sai vì coroutine có thể hủy được, có thể chạy trên nhiều Dispatcher/luồng nền khác nhau (IO, Default) chứ không bị trói vào Main Thread hay chỉ 1 luồng.',
    theory:
      'Coroutines có khả năng hủy bỏ linh hoạt, điều phối đa luồng thông qua Dispatchers và việc thực thi phụ thuộc vào trạng thái vòng đời của Job/CoroutineScope cha.',
    examTip:
      'Loại nhanh các phát biểu cực đoan về Coroutines: "không thể hủy", "luôn chạy trên Main Thread", "chỉ dùng 1 thread duy nhất" đều SAI.',
    source: {
      name: 'Google Android Developers — Coroutines',
      url: 'https://developer.android.com/courses/quizzes/android-basics-kotlin-unit-4-pathway-1/android-basics-kotlin-unit-4-pathway-1',
      license: 'CC BY 4.0',
      originalQuestion: 'Which statement below is true about coroutines?',
    },
  },
  {
    id: 'SRC-ASYNC-11',
    topicId: 'MAD-ASYNC',
    difficulty: 'medium',
    keywords: ['Worker', 'Background Job', 'Cancellation'],
    question:
      'Trong vòng đời trạng thái WorkInfo.State của Jetpack WorkManager, tập hợp nào sau đây liệt kê ĐÚNG toàn bộ các trạng thái kết thúc (terminal states) của một OneTimeWorkRequest?',
    options: [
      'ENQUEUED, RUNNING và BLOCKED là ba trạng thái kết thúc chính thức của một tác vụ',
      'SUCCEEDED, FAILED và DELETED là ba trạng thái kết thúc chuẩn trong WorkInfo.State',
      'SUCCEEDED, FAILED và CANCELLED là ba trạng thái kết thúc hợp lệ',
      'COMPLETED, ABORTED và STOPPED là ba trạng thái kết thúc của Worker trên Android',
    ],
    correctIndex: 2,
    hint: 'Trong 6 trạng thái của WorkInfo.State, hãy tách nhóm đang hoạt động/chờ (ENQUEUED, RUNNING, BLOCKED) khỏi 3 trạng thái đã kết thúc hẳn.',
    explanation:
      'Lớp enum WorkInfo.State của WorkManager định nghĩa 6 trạng thái: ENQUEUED, RUNNING, BLOCKED (chưa kết thúc) và đúng 3 trạng thái kết thúc (terminal states) là SUCCEEDED, FAILED và CANCELLED (có thể kiểm tra qua thuộc tính state.isFinished). Không tồn tại các trạng thái tên DELETED, COMPLETED hay ABORTED trong WorkInfo.State.',
    theory:
      'Một công việc OneTimeWorkRequest kết thúc vòng đời tại một trong ba terminal states của WorkInfo.State: SUCCEEDED, FAILED hoặc CANCELLED; khi đó thuộc tính isFinished trả về true.',
    examTip:
      'Thuộc lòng bộ 3 trạng thái kết thúc (terminal states) của WorkManager: `SUCCEEDED`, `FAILED`, `CANCELLED` (KHÔNG có `DELETED`).',
    source: {
      name: 'Google Android Developers — Schedule tasks with WorkManager',
      url: 'https://developer.android.com/courses/quizzes/android-basics-compose-unit-7-pathway-1/android-basics-compose-unit-7-pathway-1',
      license: 'CC BY 4.0',
      originalQuestion:
        'Which of the following options are valid terminal work states?',
    },
  },
  {
    id: 'SRC-ASYNC-12',
    topicId: 'MAD-ASYNC',
    difficulty: 'medium',
    keywords: ['Worker', 'Scheduler', 'Background Job'],
    question:
      'Trong kiến trúc của Android WorkManager, sự phân chia trách nhiệm chính xác giữa lớp Worker và lớp WorkRequest là gì?',
    options: [
      'Worker định nghĩa lịch trình cùng ràng buộc mạng/pin, còn WorkRequest chứa mã nguồn thực thi trong hàm doWork()',
      'Worker chứa mã thực thi trong doWork(), còn WorkRequest cấu hình cách thức và điều kiện lập lịch chạy Worker',
      'Worker là cơ sở dữ liệu SQLite lưu hàng đợi tác vụ nền, còn WorkRequest là lớp tạo luồng nền cố định',
      'Worker chỉ dùng cho tác vụ lặp định kỳ 15 phút, còn WorkRequest chỉ dùng cho tác vụ chạy một lần duy nhất',
    ],
    correctIndex: 1,
    hint: 'Tách rõ hai câu hỏi trong thiết kế WorkManager: lớp nào chứa phần logic "làm gì", còn lớp nào mô tả cấu hình "chạy khi nào và ra sao"?',
    explanation:
      'Một nhầm lẫn rất hay gặp là đảo ngược hai vai trò này: lớp kế thừa Worker (hoặc CoroutineWorker) định nghĩa chính xác đoạn mã nghiệp vụ cần làm trong phương thức doWork(). Trong khi đó, WorkRequest (OneTimeWorkRequest hoặc PeriodicWorkRequest) bao bọc lớp Worker đó cùng với cấu hình lập lịch như Constraints, inputData, tag và BackoffPolicy để giao cho WorkManager enqueue.',
    theory:
      'WorkManager tách rõ "làm cái gì" (Worker / CoroutineWorker với doWork()) khỏi "chạy khi nào và với điều kiện gì" (WorkRequest với Constraints, inputData, lịch chạy).',
    examTip:
      'Nhớ đúng chiều: `Worker` = chứa code thực thi (`doWork()`); `WorkRequest` = cấu hình lập lịch (1 lần hay định kỳ, Constraints, inputData).',
    source: {
      name: 'Google Android Developers — Schedule tasks with WorkManager',
      url: 'https://developer.android.com/courses/quizzes/android-basics-kotlin-unit-6-pathway-1/android-basics-kotlin-unit-6-pathway-1',
      license: 'CC BY 4.0',
      originalQuestion:
        'A Worker represents a task to be scheduled by WorkManager while a WorkRequest contains the actual code to be executed.',
    },
  },
  {
    id: 'SRC-ASYNC-13',
    topicId: 'MAD-ASYNC',
    difficulty: 'medium',
    keywords: ['Worker', 'Background Job', 'Scheduler'],
    question:
      'Khi nối chuỗi nhiều tác vụ phụ thuộc nhau trong WorkManager bằng beginWith(workA).then(workB).enqueue() (gọi là Work Chaining), dữ liệu kết quả giữa hai bước được truyền đi như thế nào?',
    codeSnippet: `WorkManager.getInstance(context)
    .beginWith(compressImageRequest)
    .then(uploadImageRequest)
    .enqueue()`,
    options: [
      'Đối tượng Data từ Result.success(outputData) của WorkRequest trước sẽ tự động trở thành inputData cho WorkRequest kế tiếp',
      'Lập trình viên bắt buộc phải ghi kết quả ra SharedPreferences vì WorkManager không hỗ trợ truyền dữ liệu giữa các bước trong chuỗi',
      'Hai WorkRequest trong chuỗi luôn chạy song song cùng lúc nên không thể dùng kết quả của bước trước cho bước sau',
      'Nếu bước trước trả về Result.failure(), WorkManager vẫn tiếp tục chạy bước kế tiếp với inputData rỗng',
    ],
    correctIndex: 0,
    hint: 'Trong một chuỗi công việc phụ thuộc thứ tự, hãy nghĩ cách bước sau nhận kết quả của bước trước mà không phải lưu tạm thủ công ra ngoài.',
    explanation:
      'Cơ chế tạo và đưa vào hàng đợi nhiều tác vụ theo thứ tự phụ thuộc trong WorkManager được gọi là Chaining (không gọi là Linking). Khi bước trước hoàn tất với Result.success(outputData), WorkManager tự động chuyển outputData đó thành inputData cho bước tiếp theo. Nếu bước trước thất bại (Result.failure()) hoặc bị hủy, toàn bộ các bước phụ thuộc phía sau sẽ không chạy và chuyển sang trạng thái tương ứng.',
    theory:
      'Work Chaining trong WorkManager đảm bảo thứ tự thực thi phụ thuộc giữa các OneTimeWorkRequest và tự động chuyển tiếp đối tượng Data đầu ra của Worker trước làm đầu vào cho Worker sau.',
    examTip:
      'Trong WorkManager Chaining: output của bước trước -> tự động thành `inputData` của bước sau; nếu bước trước `FAILED` thì cả chuỗi sau dừng theo.',
    source: {
      name: 'Google Android Developers — Schedule tasks with WorkManager',
      url: 'https://developer.android.com/courses/quizzes/android-basics-kotlin-unit-6-pathway-1/android-basics-kotlin-unit-6-pathway-1',
      license: 'CC BY 4.0',
      originalQuestion:
        'In a chain, the output of the last WorkRequest becomes the input for the next WorkRequest.',
    },
  },
  {
    id: 'SRC-ASYNC-14',
    topicId: 'MAD-ASYNC',
    difficulty: 'medium',
    keywords: ['Worker', 'Coroutine', 'Worker Thread'],
    question:
      'Khi viết bài kiểm thử đơn vị (Unit Test) dưới đây để gọi trực tiếp hàm suspend doWork() của một lớp kế thừa CoroutineWorker mà không cần xếp hàng lên WorkManager thật, lớp builder nào cần điền vào vị trí /* ??? */ theo khuyến nghị của Android Developers?',
    codeSnippet: `val worker = /* ??? */<SyncDataWorker>(context)
    .setInputData(workDataOf("SYNC_MODE" to "FULL"))
    .build()

runBlocking {
    val result = worker.doWork()
    assertEquals(ListenableWorker.Result.success(), result)
}`,
    options: [
      'OneTimeWorkRequestBuilder để tạo yêu cầu chạy một lần trực tiếp trên luồng kiểm thử',
      'PeriodicWorkRequestBuilder để giả lập chu kỳ lặp 15 phút trong môi trường kiểm thử',
      'TestWorkerBuilder vì mọi lớp Worker trong Kotlin đều kế thừa trực tiếp từ lớp Worker đồng bộ',
      'TestListenableWorkerBuilder vì CoroutineWorker kế thừa từ ListenableWorker và thực thi doWork() bất đồng bộ',
    ],
    correctIndex: 3,
    hint: 'Kiểm tra cây kế thừa của CoroutineWorker: nó kế thừa từ lớp Worker đồng bộ hay từ lớp nền tảng bất đồng bộ ListenableWorker?',
    explanation:
      'Trong hệ thống phân cấp của WorkManager, CoroutineWorker kế thừa từ ListenableWorker chứ KHÔNG kế thừa từ lớp Worker đồng bộ. Do đó, Android Developers khuyến nghị dùng TestListenableWorkerBuilder để tạo thể hiện CoroutineWorker trong test và gọi trực tiếp worker.doWork() trong coroutine; trong khi TestWorkerBuilder chỉ dùng cho các lớp con của Worker đồng bộ.',
    theory:
      'Vì CoroutineWorker là lớp con của ListenableWorker, bộ thư viện work-testing cung cấp TestListenableWorkerBuilder cho phép dựng Worker cùng inputData và kiểm thử trực tiếp hàm doWork().',
    examTip:
      'Test `Worker` đồng bộ -> `TestWorkerBuilder`; test `CoroutineWorker` (kế thừa `ListenableWorker`) -> `TestListenableWorkerBuilder`.',
    source: {
      name: 'Google Android Developers — Schedule tasks with WorkManager',
      url: 'https://developer.android.com/courses/quizzes/android-basics-compose-unit-7-pathway-1/android-basics-compose-unit-7-pathway-1',
      license: 'CC BY 4.0',
      originalQuestion:
        'Which worker builder is recommended to test CoroutineWorkers?',
    },
  },
  {
    id: 'SRC-ASYNC-15',
    topicId: 'MAD-ASYNC',
    difficulty: 'medium',
    keywords: ['Coroutine', 'Concurrency', 'Blocking'],
    question:
      'Theo tài liệu chính thức Kotlin Coroutines Basics, cả hai builder runBlocking và coroutineScope đều chờ cho thân khối và mọi coroutine con bên trong hoàn tất mới tiếp tục. Điểm khác biệt bản chất nhất giữa chúng là gì?',
    options: [
      'coroutineScope không tuân thủ Structured Concurrency nên luôn để coroutine con chạy thoát ra ngoài khi hàm kết thúc',
      'runBlocking là hàm thường chặn cứng luồng gọi trong lúc chờ, còn coroutineScope là hàm suspend tạm ngưng không chặn luồng',
      'coroutineScope chỉ hỗ trợ khởi chạy một coroutine con duy nhất, còn runBlocking cho phép khởi chạy nhiều coroutine song song',
      'runBlocking mặc định luôn thực thi trên Dispatchers.IO, còn coroutineScope ép mọi coroutine con chạy trên Main Thread',
    ],
    correctIndex: 1,
    hint: 'Cả hai đều chờ đủ coroutine con theo Structured Concurrency, nhưng hãy xem một bên là hàm thường còn bên kia là hàm suspend thì luồng gọi ra sao.',
    explanation:
      'Tài liệu chính thức Kotlin nhấn mạnh sự khác biệt sống còn: dù cả hai đều đảm bảo Structured Concurrency (chờ toàn bộ coroutine con hoàn tất), runBlocking là regular function làm cầu nối giữa thế giới blocking và suspending nên nó khóa cứng luồng hiện tại trong suốt thời gian chờ. Ngược lại, coroutineScope là suspend function nên chỉ tạm ngưng coroutine gọi và trả lại luồng nền cho tác vụ khác.',
    theory:
      'Theo Kotlin Coroutines Basics, runBlocking chặn luồng hiện tại khi chờ các coroutine con, trong khi coroutineScope là hàm suspend tạm ngưng không chặn và giải phóng luồng thực thi bên dưới.',
    examTip:
      'So sánh `runBlocking` vs `coroutineScope`: cả hai đều chờ con xong, nhưng `runBlocking` = BLOCK thread, còn `coroutineScope` = SUSPEND (không block).',
    source: {
      name: 'Kotlin Official Documentation — Coroutines basics',
      url: 'https://kotlinlang.org/docs/coroutines-basics.html',
      license: 'Apache 2.0',
    },
  },
  {
    id: 'SRC-ASYNC-16',
    topicId: 'MAD-ASYNC',
    difficulty: 'hard',
    keywords: ['Cancellation', 'Coroutine', 'Concurrency'],
    question:
      'Trong Kotlin Coroutines, nếu một coroutine bị hủy và khối finally cần gọi một hàm suspend để dọn dẹp tài nguyên (ví dụ đóng kết nối hoặc ghi trạng thái cuối xuống đĩa), vì sao gọi trực tiếp hàm suspend trong finally sẽ thất bại và cách xử lý chuẩn theo tài liệu Kotlin là gì?',
    codeSnippet: `try {
    syncStreamData()
} finally {
    flushPendingStateToDisk() // suspend function -> sẽ thất bại nếu coroutine đã bị hủy
}`,
    options: [
      'Vì ngôn ngữ Kotlin cấm sử dụng khối finally bên trong thân hàm suspend và bắt buộc phải dùng khối catch thay thế',
      'Vì mọi hàm suspend gọi bên trong khối finally đều tự động điều phối về Main Thread gây nguy cơ ANR ngay lập tức',
      'Vì coroutine đã ở trạng thái Cancelling nên hàm suspend ném CancellationException; cần bọc trong withContext(NonCancellable)',
      'Vì trình biên dịch sẽ bỏ qua hoàn toàn khối finally khi gọi job.cancel(); cần chuyển mã dọn dẹp sang GlobalScope.launch',
    ],
    correctIndex: 2,
    hint: 'Khi coroutine đã chuyển sang trạng thái Cancelling, mọi điểm tạm ngưng thông thường đều kiểm tra hủy — cần ngữ cảnh đặc biệt nào để bỏ qua hủy tạm thời?',
    explanation:
      'Khi coroutine bị hủy, khối finally vẫn chạy bình thường để giải phóng tài nguyên đồng bộ (như close()). Tuy nhiên, vì Job hiện tại đã ở trạng thái Cancelling, việc gọi bất kỳ hàm suspend có hỗ trợ hủy nào bên trong finally sẽ lập tức ném CancellationException và bỏ dở việc dọn dẹp. Tài liệu Kotlin chỉ rõ cần bọc đoạn mã suspend dọn dẹp thiết yếu trong withContext(NonCancellable).',
    theory:
      'Theo tài liệu Kotlin Cancellation and Timeouts, lời gọi hàm suspend bên trong khối finally của coroutine đang bị hủy sẽ ném CancellationException; trường hợp hiếm cần dọn dẹp bằng hàm suspend phải dùng withContext(NonCancellable).',
    examTip:
      'Cần gọi hàm `suspend` dọn dẹp bên trong `finally` sau khi coroutine bị cancel -> nhớ ngay `withContext(NonCancellable) { ... }`.',
    source: {
      name: 'Kotlin Official Documentation — Cancellation and timeouts',
      url: 'https://kotlinlang.org/docs/cancellation-and-timeouts.html',
      license: 'Apache 2.0',
    },
  },
  {
    id: 'SRC-ASYNC-17',
    topicId: 'MAD-ASYNC',
    difficulty: 'hard',
    keywords: ['Cancellation', 'Async/Await', 'Coroutine'],
    question:
      'Một tính năng tìm kiếm gọi đồng thời tác vụ async và áp đặt giới hạn thời gian chờ 3 giây. Theo tài liệu Kotlin Cancellation and Timeouts, sự khác biệt hành vi giữa withTimeout(3000) và withTimeoutOrNull(3000) khi quá hạn là gì?',
    codeSnippet: `val result = withTimeoutOrNull(3_000L) {
    val local = async { localSearchApi.query(keyword) }
    val remote = async { remoteSearchApi.query(keyword) }
    mergeResults(local.await(), remote.await())
}`,
    options: [
      'withTimeout ném TimeoutCancellationException khi hết giờ, còn withTimeoutOrNull hủy tác vụ và trả về null',
      'withTimeout trả về null khi quá hạn, còn withTimeoutOrNull tự động thử lại tác vụ thêm ba lần trước khi dừng',
      'withTimeout chỉ áp dụng được trên Main Thread, còn withTimeoutOrNull hoạt động được trên mọi Dispatcher khác nhau',
      'Cả hai hàm đều chặn cứng luồng gọi cho tới khi API phản hồi xong rồi mới so sánh tổng thời gian để quyết định hủy',
    ],
    correctIndex: 0,
    hint: 'Chú ý hậu tố "OrNull" trong tên hàm chuẩn của thư viện Kotlin: nó báo hiệu cách xử lý kết quả khi hết giờ thay vì ném ngoại lệ.',
    explanation:
      'Khi vượt quá thời gian giới hạn, withTimeout() hủy khối thực thi và ném TimeoutCancellationException (một lớp con của CancellationException); nếu không bắt riêng trong cùng coroutine, nó sẽ chấm dứt coroutine hiện tại. Trong nhiều tình huống UI chỉ cần giá trị dự phòng khi quá hạn, withTimeoutOrNull() gọn gàng hơn vì hủy tác vụ và trả về null thay vì ném ngoại lệ.',
    theory:
      'Kotlin Coroutines cung cấp hai cơ chế timeout không chặn: withTimeout ném TimeoutCancellationException khi hết hạn, còn withTimeoutOrNull trả về null giúp xử lý fallback mượt mà không cần try-catch.',
    examTip:
      'Phân biệt nhanh: `withTimeout` -> ném `TimeoutCancellationException`; `withTimeoutOrNull` -> trả về `null` khi hết giờ.',
    source: {
      name: 'Kotlin Official Documentation — Cancellation and timeouts',
      url: 'https://kotlinlang.org/docs/cancellation-and-timeouts.html',
      license: 'Apache 2.0',
    },
  },
  {
    id: 'SRC-ASYNC-18',
    topicId: 'MAD-ASYNC',
    difficulty: 'hard',
    keywords: ['ANR', 'Main Thread', 'Blocking', 'Worker Thread'],
    question:
      'Theo tài liệu hiệu năng Android Vitals về ANR, ngoài nguyên nhân Input Dispatch Timeout (~5 giây), công cụ và cơ chế chính thức nào giúp phát hiện sớm thao tác đọc/ghi đĩa hay gọi mạng vô tình trên Main Thread trong lúc phát triển và thu thập dấu vết ANR ngoài thực tế (production)?',
    options: [
      'Bật ProGuard ở bản debug để công cụ biên dịch tự động di chuyển mọi lệnh chặn luồng sang Worker Thread nền',
      'Cấu hình thuộc tính trong AndroidManifest.xml để nới rộng ngưỡng chờ ANR của hệ điều hành Android lên 30 giây',
      'Dùng bộ đếm FPS của GPU Renderer để phát hiện gọi mạng trên Main Thread và bắt ngoại lệ ANRException bằng try-catch',
      'Bật StrictMode ở bản debug để bắt Disk/Network trên Main Thread và dùng ApplicationExitInfo (REASON_ANR) ở production',
    ],
    correctIndex: 3,
    hint: 'Tách hai giai đoạn: bản debug cần cơ chế báo động khi Main Thread chạm đĩa/mạng, còn production cần API lưu nguyên nhân tiến trình thoát.',
    explanation:
      'Android không cho phép ứng dụng tự nới ngưỡng ANR trong Manifest, không có ngoại lệ ANRException để bắt bằng try-catch, và ProGuard không hề tự chuyển luồng thực thi. Theo hướng dẫn chính thức Android Vitals, lập trình viên nên kích hoạt StrictMode.ThreadPolicy (detectDiskReads/Writes, detectNetwork) trên bản debug để bắt lỗi chặn Main Thread ngay khi lập trình, đồng thời thu thập ApplicationExitInfo (Android 11+, REASON_ANR) và báo cáo stack trace trên Play Console/Android Vitals cho môi trường production.',
    theory:
      'Chiến lược phòng chống ANR toàn diện của Android kết hợp phát hiện chủ động khi phát triển bằng StrictMode và thu thập bằng chứng stack trace thực tế qua ApplicationExitInfo (REASON_ANR) và Android Vitals.',
    examTip:
      'Nhớ cặp công cụ chống ANR chuẩn Android: Debug -> `StrictMode` (bắt Disk/Network trên Main Thread); Production -> `ApplicationExitInfo` (`REASON_ANR`) & Android Vitals.',
    source: {
      name: 'Google Android Developers — ANRs',
      url: 'https://developer.android.com/topic/performance/vitals/anr',
      license: 'CC BY 4.0',
    },
  },
  {
    id: 'SRC-ASYNC-19',
    topicId: 'MAD-ASYNC',
    difficulty: 'hard',
    keywords: ['ANR', 'Main Thread', 'Blocking', 'Concurrency'],
    question:
      'Theo tài liệu phân tích nguyên nhân ANR của Google Android Developers, một ứng dụng không hề đọc tệp đĩa hay gọi HTTP trực tiếp trên Main Thread nhưng vẫn thường xuyên gặp ANR khi gọi các dịch vụ hệ thống (như PackageManager, ConnectivityManager hoặc TelephonyManager) trong vòng đời Activity. Nguyên nhân gốc rễ là gì?',
    options: [
      'Các dịch vụ hệ thống này luôn tạo thêm một luồng nền riêng bị khóa mutex với GC khiến bộ thu gom rác dừng Main Thread',
      'Các hàm này thực hiện Binder IPC đồng bộ tới system_server; khi hệ thống tải cao, Main Thread bị chặn nhiều giây gây ANR',
      'Mỗi lần gọi ConnectivityManager đều tự động tải gói kiểm tra mạng dung lượng lớn qua Wi-Fi làm cạn kiệt băng thông',
      'Android giới hạn mọi hàm đọc trạng thái hệ thống chỉ được gọi trong Application.onCreate() nên gọi ở Activity sẽ treo',
    ],
    correctIndex: 1,
    hint: 'Dù trông như một hàm getter ngắn gọn, các service hệ thống như PackageManager thực chất phải giao tiếp liên tiến trình đồng bộ với system_server.',
    explanation:
      'Tài liệu Android Vitals liệt kê "Slow Binder calls on Main Thread" là một trong những thủ phạm gây ANR phổ biến và khó đoán nhất ngoài thực tế. Dù nhìn bề ngoài chỉ như một hàm getter ngắn gọn (ví dụ kiểm tra trạng thái mạng hay danh sách gói ứng dụng), bên dưới nó thực hiện lời gọi Binder IPC đồng bộ tới tiến trình system_server; khi thiết bị bận hoặc bị nghẽn khóa, Main Thread bị treo chờ phản hồi IPC và dính ANR. Cách khắc phục là đẩy lời gọi Binder sang Worker Thread và cache kết quả hợp lý.',
    theory:
      'Theo Android Developers ANR Guide, các lời gọi hệ thống qua Binder IPC mang tính đồng bộ liên tiến trình; thực hiện chúng trực tiếp trên Main Thread có thể gây chặn dài và ANR khi system_server chịu tải cao.',
    examTip:
      'ANR không chỉ do mạng/đĩa: gọi `PackageManager`/`ConnectivityManager` trực tiếp trên Main Thread = Slow Binder IPC -> cần đẩy sang Worker Thread và cache.',
    source: {
      name: 'Google Android Developers — ANRs',
      url: 'https://developer.android.com/topic/performance/vitals/anr',
      license: 'CC BY 4.0',
    },
  },
  {
    id: 'SRC-ASYNC-20',
    topicId: 'MAD-ASYNC',
    difficulty: 'hard',
    keywords: ['Worker', 'Scheduler', 'Background Job', 'Cancellation'],
    question:
      'Khi quản lý một chuỗi công việc duy nhất (Unique Work Chain) bằng beginUniqueWork() trong Jetpack WorkManager, nhận định nào sau đây là ĐÚNG về cách kiểm soát xung đột, theo dõi trạng thái và hủy bỏ công việc?',
    codeSnippet: `workManager.beginUniqueWork(
    "sync_user_media",
    ExistingWorkPolicy.KEEP,
    prepareMediaRequest
).then(uploadMediaRequest).enqueue()`,
    options: [
      'Có thể bỏ qua tham số ExistingWorkPolicy vì WorkManager luôn tự động hủy chuỗi đang chạy mà không cần khai báo chính sách',
      'Để hủy đúng chuỗi công việc duy nhất bằng cancelUniqueWork(), lập trình viên phải truyền chuỗi Tag thay vì tên công việc',
      'Cần khai báo ExistingWorkPolicy, có thể tra cứu WorkInfo qua Id/Unique Name/Tag và hủy chuỗi bằng cancelUniqueWork(name)',
      'Sau khi xếp hàng, WorkManager chỉ cho phép tra cứu WorkInfo theo tên lớp Worker (work type), không hỗ trợ tra cứu theo Id hay Tag',
    ],
    correctIndex: 2,
    hint: 'Phân biệt ba định danh tra cứu công việc trong WorkManager (UUID, Unique Name, Tag) và đối chiếu đúng tên hàm hủy tương ứng với từng loại.',
    explanation:
      'Khi dùng beginUniqueWork() hoặc enqueueUniqueWork(), tham số ExistingWorkPolicy là bắt buộc để WorkManager biết phải giữ nguyên (KEEP), thay thế (REPLACE) hay nối tiếp (APPEND) nếu đã có chuỗi cùng tên đang chạy. Sau khi enqueue, ứng dụng có thể truy vấn WorkInfo theo UUID (Id), Unique Name hoặc Tag (không phải theo work type). Để hủy theo tên duy nhất dùng cancelUniqueWork(uniqueWorkName), còn hủy theo tag phải dùng cancelAllWorkByTag(tag).',
    theory:
      'WorkManager định danh công việc qua Id, Unique Name và Tag: Unique Work luôn đi kèm ExistingWorkPolicy, tra cứu trạng thái qua getWorkInfoById/ForUniqueWork/ByTag và hủy tương ứng qua cancelUniqueWork(name) hoặc cancelAllWorkByTag(tag).',
    examTip:
      'Cẩn thận bẫy API hủy của WorkManager: `cancelUniqueWork(uniqueName)` nhận TÊN duy nhất; muốn hủy theo TAG phải dùng `cancelAllWorkByTag(tag)`.',
    source: {
      name: 'Google Android Developers — Schedule tasks with WorkManager',
      url: 'https://developer.android.com/courses/quizzes/android-basics-kotlin-unit-6-pathway-1/android-basics-kotlin-unit-6-pathway-1',
      license: 'CC BY 4.0',
      originalQuestion: 'Which of the following are true about unique work chains?',
    },
  },
];
