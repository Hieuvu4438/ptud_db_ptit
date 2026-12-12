import type { RawQuestion } from '../../types/quiz';

export const MAD_ASYNC_QUESTIONS: readonly RawQuestion[] = [
  {
    id: 'MAD-ASYNC-01',
    topicId: 'MAD-ASYNC',
    difficulty: 'easy',
    keywords: ['Main Thread', 'Blocking'],
    question:
      'Để giao diện ứng dụng di động hiển thị mượt mà ở tần số quét 60fps, ngân sách thời gian tối đa mà Main Thread (UI Thread) có thể dành cho việc xử lý và vẽ mỗi khung hình là khoảng bao nhiêu?',
    options: [
      'Khoảng 100 mili-giây cho mỗi khung hình để đủ thời gian gọi API mạng trực tiếp',
      'Khoảng 500 mili-giây trước khi hệ điều hành tự động đóng tiến trình ứng dụng',
      'Khoảng 16.6 mili-giây (1000ms / 60); nếu bị chặn lâu hơn sẽ gây rớt khung hình (jank/giật lag)',
      'Khoảng 5 giây vì đây là giới hạn duy nhất mà hệ điều hành kiểm tra trên Main Thread',
    ],
    correctIndex: 2,
    explanation:
      'Ở tốc độ 60 khung hình/giây (60fps), mỗi khung hình chỉ có ngân sách 1000ms / 60 ≈ 16.6ms (và thậm chí chỉ ~8.3ms trên màn hình 120Hz). Bất kỳ tác vụ chặn (blocking) nào vượt ngưỡng này trên Main Thread đều khiến khung hình bị bỏ qua gây giật lag (jank), còn ngưỡng 5 giây là mức nghiêm trọng đã kích hoạt hộp thoại ANR.',
    theory:
      'Main Thread chịu trách nhiệm xử lý tương tác và vẽ lại giao diện mỗi ~16.6ms (60fps), do đó tuyệt đối không được thực hiện các tác vụ nặng hay chặn luồng trên Main Thread.',
    examTip:
      'Nhớ hai con số vàng của Main Thread: 16.6ms (mất mượt/jank ở 60fps) và 5 giây (treo app/ANR).',
  },
  {
    id: 'MAD-ASYNC-02',
    topicId: 'MAD-ASYNC',
    difficulty: 'easy',
    keywords: ['Main Thread', 'Worker Thread', 'Thread'],
    question:
      'Theo nguyên tắc Single-Threaded UI Toolkit trên Android và iOS, điều gì xảy ra nếu một Worker Thread cập nhật trực tiếp thuộc tính của thành phần giao diện (ví dụ `textView.text = "..."`)?',
    options: [
      'Vi phạm quy tắc chỉ cập nhật UI trên Main Thread, dẫn tới ngoại lệ như CalledFromWrongThreadException (Android) hoặc hành vi bất định/crash trên iOS',
      'Hệ điều hành tự động nhân bản View đó sang Worker Thread để vẽ song song nhằm tăng gấp đôi tốc độ hiển thị',
      'Giao diện vẫn cập nhật an toàn nhưng chỉ hiển thị được chữ không dấu để tránh xung đột bộ nhớ',
      'Worker Thread sẽ tự động được thăng cấp thành Main Thread mới thay thế luồng chính ban đầu',
    ],
    correctIndex: 0,
    explanation:
      'Bộ công cụ UI truyền thống như Android View và iOS UIKit không an toàn đa luồng (not thread-safe) nhằm tránh chi phí khóa đồng bộ trên mọi lần vẽ. Vì vậy mọi cập nhật trực tiếp thành phần giao diện bắt buộc phải chuyển về Main Thread; sửa View trực tiếp từ Worker Thread sẽ ném `CalledFromWrongThreadException` trên Android hoặc gây lỗi hiển thị/crash trên iOS.',
    theory:
      'Bộ công cụ UI di động hoạt động theo mô hình đơn luồng: tác vụ nặng chạy trên Worker Thread, nhưng mọi cập nhật giao diện bắt buộc phải điều phối quay về Main Thread.',
    examTip:
      'Nguyên tắc bất di bất dịch: "Nặng đẩy sang Worker Thread, cập nhật UI quay về Main Thread".',
  },
  {
    id: 'MAD-ASYNC-03',
    topicId: 'MAD-ASYNC',
    difficulty: 'easy',
    keywords: ['Worker Thread', 'Thread', 'Blocking'],
    question:
      'Nhóm tác vụ nào dưới đây cần được đẩy sang Worker Thread (luồng nền) thay vì thực thi trực tiếp trên Main Thread?',
    options: [
      'Gán chuỗi văn bản ngắn vào TextView và đổi màu nền nút bấm khi người dùng chạm vào',
      'Đọc một biến cờ Boolean đã có sẵn trên bộ nhớ RAM để bật hoặc tắt trạng thái hiển thị nút',
      'Đăng ký bộ lắng nghe sự kiện nhấn nút (OnClickListener) trong hàm khởi tạo giao diện',
      'Gọi REST API mạng, giải mã tệp ảnh dung lượng lớn, nén tệp và truy vấn cơ sở dữ liệu SQLite nặng',
    ],
    correctIndex: 3,
    explanation:
      'Các thao tác I/O (mạng, đọc/ghi đĩa, truy vấn CSDL) và tác vụ tính toán nặng (giải mã Bitmap, parse JSON lớn, nén tệp) có thời gian thực thi không xác định và dễ vượt quá 16.6ms nên phải chạy trên Worker Thread. Ngược lại, cập nhật thuộc tính View đơn giản, đọc biến RAM nhỏ và gắn listener là công việc nhẹ đúng chức năng của Main Thread.',
    theory:
      'Worker Thread (Background Thread) được sử dụng để tách biệt các tác vụ I/O chặn và tính toán nặng CPU ra khỏi Main Thread, giữ cho giao diện luôn phản hồi tức thì.',
    examTip:
      'Phân loại nhanh: Mạng / Đĩa / DB / Ảnh lớn / Mã hóa -> Worker Thread; Vẽ View / Sự kiện chạm -> Main Thread.',
  },
  {
    id: 'MAD-ASYNC-04',
    topicId: 'MAD-ASYNC',
    difficulty: 'easy',
    keywords: ['ANR', 'Main Thread', 'Blocking'],
    question:
      'Lỗi ANR (Application Not Responding) trên hệ điều hành Android xuất hiện trong điều kiện điển hình nào dưới đây?',
    options: [
      'Khi ứng dụng sử dụng quá 2 luồng nền song song để tải dữ liệu hình ảnh từ máy chủ',
      'Khi Main Thread bị chặn không thể xử lý sự kiện đầu vào của người dùng quá ~5 giây (hoặc BroadcastReceiver không hoàn tất trong ~10 giây)',
      'Khi thiết bị mất kết nối Wi-Fi và máy chủ REST API trả về mã lỗi HTTP 503 Service Unavailable',
      'Khi dung lượng tệp cài đặt APK vượt quá 50MB lúc người dùng tải ứng dụng từ Google Play',
    ],
    correctIndex: 1,
    explanation:
      'Hệ thống Android giám sát khả năng phản hồi của Main Thread: nếu ứng dụng không phản hồi sự kiện chạm/phím (input dispatch timeout) sau ~5 giây hoặc `BroadcastReceiver` chưa xong sau ~10 giây, hệ điều hành sẽ hiển thị hộp thoại ANR cho phép người dùng buộc đóng (Force Close) ứng dụng. Lỗi mạng 503 hay dùng nhiều luồng nền không tự gây ANR nếu Main Thread không bị chặn.',
    theory:
      'ANR (Application Not Responding) xảy ra khi Main Thread bị khóa quá ngưỡng cho phép (~5s với sự kiện đầu vào, ~10s với BroadcastReceiver), gây trải nghiệm treo ứng dụng nghiêm trọng.',
    examTip:
      'Nhớ ngưỡng ANR chuẩn trên Android: ~5 giây cho Input Event trên Main Thread và ~10 giây cho BroadcastReceiver.',
  },
  {
    id: 'MAD-ASYNC-05',
    topicId: 'MAD-ASYNC',
    difficulty: 'easy',
    keywords: ['Concurrency', 'Thread'],
    question:
      'Phát biểu nào phân biệt chính xác nhất giữa Concurrency (tính đồng thời) và Parallelism (tính song song)?',
    options: [
      'Concurrency chỉ tồn tại trên hệ điều hành iOS, còn Parallelism chỉ tồn tại trên thiết bị Android đa nhân',
      'Concurrency bắt buộc phải dùng ít nhất hai lõi CPU vật lý, còn Parallelism chạy được trên một lõi duy nhất',
      'Hai khái niệm hoàn toàn đồng nghĩa và đều yêu cầu mọi tác vụ phải chia sẻ chung một ngăn xếp bộ nhớ',
      'Concurrency là cách cấu trúc chương trình để quản lý và chuyển đổi xen kẽ nhiều tác vụ (kể cả trên 1 lõi CPU), còn Parallelism là thực thi đồng thời nhiều tác vụ tại cùng một thời điểm vật lý trên nhiều lõi CPU',
    ],
    correctIndex: 3,
    explanation:
      'Như câu nói kinh điển của Rob Pike: "Concurrency is about dealing with lots of things at once; Parallelism is about doing lots of things at once." Concurrency là đặc tính kiến trúc cho phép nhiều tác vụ tiến triển xen kẽ nhau (time-slicing hoặc suspension trên cả CPU 1 nhân), trong khi Parallelism đòi hỏi phần cứng đa nhân để chạy thật sự cùng lúc tại một thời điểm vật lý.',
    theory:
      'Concurrency nói về cấu trúc điều phối nhiều tác vụ có vòng đời chồng lấn nhau; Parallelism nói về việc thực thi vật lý nhiều tác vụ cùng lúc trên các nhân xử lý độc lập.',
    examTip:
      'Mẹo nhớ: Concurrency = quản lý nhiều việc xen kẽ (1 lõi vẫn được); Parallelism = làm nhiều việc cùng lúc thật sự (cần nhiều lõi).',
  },
  {
    id: 'MAD-ASYNC-06',
    topicId: 'MAD-ASYNC',
    difficulty: 'easy',
    keywords: ['Coroutine', 'Thread'],
    question:
      'Vì sao Kotlin Coroutine thường được mô tả là "lightweight thread" (luồng siêu nhẹ) so với OS Thread truyền thống?',
    options: [
      'Nhiều Coroutine có thể chạy ghép kênh trên cùng một nhóm nhỏ OS Thread và tạm dừng (suspend) mà không chiếm giữ cố định luồng hay cấp phát stack lớn như mỗi OS Thread',
      'Mỗi Coroutine bỏ qua hoàn toàn nhân hệ điều hành và chạy trực tiếp trên chip GPU thay vì CPU',
      'Coroutine không cần dùng đến bất kỳ bộ nhớ RAM nào nên có thể chạy vô hạn mà không bao giờ tràn bộ nhớ',
      'Coroutine luôn ép mọi tác vụ chạy tuần tự trên Main Thread nên không cần tạo bất kỳ luồng nền nào',
    ],
    correctIndex: 0,
    explanation:
      'Mỗi OS Thread tốn dung lượng stack đáng kể (thường vài trăm KB đến ~1MB) và chi phí context switching cấp hệ điều hành. Ngược lại, hàng chục nghìn Coroutine có thể cùng vận hành trên một thread pool nhỏ nhờ cơ chế suspension (lưu trạng thái bằng đối tượng Continuation nhỏ gọn trên heap) và giải phóng OS Thread ngay khi đang chờ.',
    theory:
      'Kotlin Coroutines đạt hiệu năng cao nhờ cơ chế tạm dừng không chặn (non-blocking suspension) và chạy ghép kênh (multiplexing) nhiều coroutine lên một số lượng nhỏ OS Thread.',
    examTip:
      'Đừng nhầm: Coroutine KHÔNG thay thế hoàn toàn OS Thread ở tầng dưới — nó chạy TRÊN một nhóm nhỏ OS Thread (Dispatchers) một cách siêu nhẹ.',
  },
  {
    id: 'MAD-ASYNC-07',
    topicId: 'MAD-ASYNC',
    difficulty: 'easy',
    keywords: ['Coroutine', 'Blocking'],
    question:
      'Sự khác biệt căn bản giữa `delay(1000)` trong Kotlin Coroutine và `Thread.sleep(1000)` của Java/Kotlin chuẩn là gì?',
    options: [
      '`delay(1000)` làm dừng toàn bộ tiến trình ứng dụng trong 1 giây, còn `Thread.sleep(1000)` chỉ tạm dừng giao diện',
      '`delay(1000)` chỉ chạy được trên Worker Thread, còn `Thread.sleep(1000)` an toàn khi gọi trên Main Thread',
      '`delay(1000)` tạm dừng coroutine một cách không chặn (non-blocking) và trả lại luồng nền cho tác vụ khác, còn `Thread.sleep(1000)` chặn cứng (block) cả luồng đang chạy',
      'Cả hai hàm đều chặn cứng luồng hiện tại nhưng `delay(1000)` có độ chính xác mili-giây cao hơn',
    ],
    correctIndex: 2,
    explanation:
      '`delay()` là một `suspend function`: khi được gọi, nó tạm ngưng riêng coroutine hiện tại và trả OS Thread về cho Dispatcher tiếp tục phục vụ coroutine hoặc sự kiện UI khác (non-blocking). Ngược lại, `Thread.sleep()` khóa cứng toàn bộ OS Thread trong suốt 1 giây — nếu gọi trên Main Thread sẽ khiến UI đóng băng hoàn toàn.',
    theory:
      'Điểm mạnh cốt lõi của Coroutines là non-blocking suspension (`delay`, I/O suspend): tạm ngưng logic của coroutine mà không khóa cứng OS Thread bên dưới như `Thread.sleep()`.',
    examTip:
      'Nhớ cặp đối lập kinh điển: `delay()` = suspending (non-blocking, giải phóng thread) vs `Thread.sleep()` = blocking (khóa cứng thread).',
  },
  {
    id: 'MAD-ASYNC-08',
    topicId: 'MAD-ASYNC',
    difficulty: 'easy',
    keywords: ['Coroutine', 'Async/Await'],
    question:
      'Trong Kotlin Coroutines, sự khác biệt chính về mục đích sử dụng và kiểu trả về giữa hai coroutine builder `launch` và `async` là gì?',
    options: [
      '`launch` chỉ dùng cho tác vụ tính toán CPU, còn `async` chỉ dùng cho thao tác đọc ghi tệp tin trên đĩa',
      '`launch` khởi chạy tác vụ không trả về giá trị (trả về `Job`), còn `async` khởi chạy tác vụ có kết quả trả về (trả về `Deferred<T>`) để lấy qua `await()`',
      '`launch` luôn chạy đồng bộ trên Main Thread, còn `async` tự động tạo một tiến trình hệ điều hành mới',
      '`launch` không thể bị hủy bằng `cancel()`, còn `async` tự động hủy sau mỗi 5 giây thực thi',
    ],
    correctIndex: 1,
    explanation:
      '`launch` phù hợp với kiểu tác vụ "fire-and-forget" (ví dụ cập nhật UI, ghi log, lưu DB không cần trả giá trị ngay) và trả về đối tượng `Job` để quản lý vòng đời/hủy. `async` trả về `Deferred<T>` (một lớp con của `Job` có mang kết quả) cho phép nhận giá trị trả về bằng cách gọi hàm suspend `await()`.',
    theory:
      'Dùng `launch` khi chỉ cần thực thi hành động (nhận `Job`); dùng `async` kết hợp `await()` khi cần tính toán hoặc tải dữ liệu trả về kết quả `Deferred<T>`, đặc biệt để chạy song song nhiều nguồn.',
    examTip:
      'Phân biệt nhanh: `launch` -> `Job` (không giá trị trả về); `async` -> `Deferred<T>` -> gọi `.await()` lấy giá trị `T`.',
  },
  {
    id: 'MAD-ASYNC-09',
    topicId: 'MAD-ASYNC',
    difficulty: 'easy',
    keywords: ['Background Job', 'Worker'],
    question:
      'Android Jetpack WorkManager là giải pháp được khuyến nghị cho loại tác vụ ngầm (Background Job) nào sau đây?',
    options: [
      'Các tác vụ bền vững, có thể trì hoãn (deferrable & persistent) cần đảm bảo hoàn tất ngay cả khi người dùng đóng ứng dụng hoặc khởi động lại thiết bị',
      'Các tác vụ cập nhật hoạt ảnh 60fps liên tục trên giao diện khi người dùng đang cuộn danh sách',
      'Các yêu cầu tải dữ liệu tức thời cần trả kết quả ngay trong vòng 100ms để hiển thị lên màn hình đang mở',
      'Các tác vụ cần chạy chính xác tuyệt đối đến từng mili-giây vào đúng giờ chuông báo thức của người dùng',
    ],
    correctIndex: 0,
    explanation:
      'WorkManager lưu thông tin công việc vào cơ sở dữ liệu nội bộ và phối hợp với bộ lập lịch của hệ điều hành, đảm bảo tác vụ (như đồng bộ nhật ký, tải ảnh sao lưu lên cloud, gửi phiếu offline) vẫn được thực thi dù ứng dụng bị thoát hay máy khởi động lại. Tác vụ tức thời theo màn hình dùng Coroutines/`viewModelScope`, còn báo thức chính xác từng giây dùng `AlarmManager`.',
    theory:
      'WorkManager là API tiêu chuẩn trên Android cho persistent & deferrable background work: đảm bảo thực thi qua app restart/device reboot và tôn trọng điều kiện tài nguyên hệ thống.',
    examTip:
      'Thấy "bền vững, có thể trì hoãn, sống sót qua app restart/reboot" -> chọn ngay WorkManager.',
  },
  {
    id: 'MAD-ASYNC-10',
    topicId: 'MAD-ASYNC',
    difficulty: 'easy',
    keywords: ['Scheduler', 'Background Job'],
    question:
      'Vì sao các hệ điều hành di động hiện đại khuyến khích dùng OS Scheduler (như Android JobScheduler thông qua WorkManager) thay vì tự tạo vòng lặp ngủ nền vĩnh viễn để chạy Background Job?',
    options: [
      'Vì OS Scheduler cho phép ứng dụng bỏ qua mọi giới hạn quyền riêng tư và truy cập mạng ngay cả khi bật chế độ máy bay',
      'Vì OS Scheduler chạy mọi tác vụ ngầm trên Main Thread nên không cần quan tâm đến đồng bộ hóa dữ liệu',
      'Vì ứng dụng không thể khởi tạo bất kỳ đối tượng Kotlin nào ngoài Main Thread nếu không dùng OS Scheduler',
      'Vì OS Scheduler gom nhóm (batching) tác vụ giữa các ứng dụng và chỉ đánh thức CPU/radio mạng khi thỏa điều kiện tối ưu, giúp tiết kiệm pin rõ rệt',
    ],
    correctIndex: 3,
    explanation:
      'Việc nhiều ứng dụng tự đánh thức CPU và modem 4G/5G rời rạc từng phút một sẽ làm tụt pin cực nhanh. OS Scheduler gom các tác vụ nền có thể trì hoãn thành từng đợt (batching) và chạy vào thời điểm tối ưu (có Wi-Fi, đang sạc, thiết bị nhàn rỗi hoặc cửa sổ bảo trì Doze Mode), giúp kéo dài đáng kể thời lượng pin.',
    theory:
      'OS Scheduler tối ưu hóa năng lượng toàn hệ thống bằng cơ chế gom nhóm tác vụ (batching) và thực thi theo điều kiện tài nguyên thay vì để từng ứng dụng tự đánh thức phần cứng rời rạc.',
    examTip:
      'Lý do hàng đầu của OS Scheduler (JobScheduler/WorkManager): Batching + tuân thủ Doze Mode -> tiết kiệm pin tối đa.',
  },
  {
    id: 'MAD-ASYNC-11',
    topicId: 'MAD-ASYNC',
    difficulty: 'medium',
    keywords: ['Coroutine', 'Main Thread', 'Worker Thread'],
    question:
      'Quan sát đoạn mã trong ViewModel dưới đây. Hàm `withContext(Dispatchers.IO)` đóng vai trò gì trong luồng thực thi?',
    codeSnippet: `fun loadProfile() {
    viewModelScope.launch {
        _uiState.value = UiState.Loading
        val profile = withContext(Dispatchers.IO) {
            userRepository.fetchProfileFromDiskAndApi()
        }
        _uiState.value = UiState.Success(profile)
    }
}`,
    options: [
      'Tạo một coroutine con chạy tách biệt không chờ kết quả nên dòng `UiState.Success(profile)` sẽ chạy trước khi tải xong',
      'Tạm chuyển khối mã đọc dữ liệu sang nhóm Worker Thread tối ưu cho I/O mà không chặn Main Thread, rồi tự động quay lại Dispatchers.Main để cập nhật `_uiState` an toàn',
      'Khóa cứng Main Thread trong lúc `Dispatchers.IO` chạy để đảm bảo người dùng không bấm nút nào khác',
      'Xóa bỏ vòng đời của `viewModelScope` để hàm `fetchProfileFromDiskAndApi()` chạy tiếp ngay cả khi ViewModel bị hủy',
    ],
    correctIndex: 1,
    explanation:
      '`viewModelScope` mặc định chạy trên `Dispatchers.Main.immediate`. Khi gặp `withContext(Dispatchers.IO)`, coroutine tạm ngưng trên Main Thread (non-blocking), chạy khối gọi mạng/đĩa trên thread pool của `Dispatchers.IO`, sau đó tự động quay về `Dispatchers.Main` để cập nhật `_uiState.value = UiState.Success(profile)`. Đây là mẫu chuẩn đảm bảo nguyên tắc Main-Safety.',
    theory:
      '`withContext(Dispatcher)` chuyển ngữ cảnh thực thi sang luồng phù hợp một cách tuần tự và không chặn, sau đó tự trả luồng điều khiển về Dispatcher ban đầu (nguyên tắc Main-Safety).',
    examTip:
      'Nhìn thấy `withContext(Dispatchers.IO)` trong `viewModelScope.launch`: đổi sang IO làm việc nặng -> xong tự quay lại Main cập nhật UI.',
  },
  {
    id: 'MAD-ASYNC-12',
    topicId: 'MAD-ASYNC',
    difficulty: 'medium',
    keywords: ['Coroutine', 'Worker Thread', 'Concurrency'],
    question:
      'Trong Kotlin Coroutines, cách ánh xạ nào sau đây chọn ĐÚNG Dispatcher cho từng loại công việc cụ thể?',
    options: [
      '`Dispatchers.Main` cho cập nhật UI nhẹ; `Dispatchers.IO` cho gọi mạng, đọc/ghi tệp và truy vấn DB; `Dispatchers.Default` cho tính toán nặng CPU như sắp xếp danh sách lớn hay xử lý ảnh',
      '`Dispatchers.Main` cho truy vấn SQLite; `Dispatchers.IO` cho vẽ hoạt ảnh UI; `Dispatchers.Default` chỉ dùng cho lệnh `delay()`',
      '`Dispatchers.Default` cho mọi thao tác chờ mạng chặn luồng vì nó tạo không giới hạn số lượng luồng; `Dispatchers.IO` chỉ có đúng 1 luồng duy nhất',
      '`Dispatchers.IO` cho thuật toán sắp xếp mảng 1 triệu phần tử; `Dispatchers.Default` cho cập nhật trực tiếp TextView trên màn hình',
    ],
    correctIndex: 0,
    explanation:
      'Ba Dispatcher chuẩn được thiết kế với kích thước thread pool tối ưu riêng: `Dispatchers.Main` gắn với UI Thread; `Dispatchers.Default` có số luồng xấp xỉ số lõi CPU để chạy tác vụ nặng CPU (CPU-bound: sort, diffing, parse JSON lớn, filter ảnh) tránh quá tải context switch; `Dispatchers.IO` có pool co giãn lớn hơn (mặc định tối thiểu 64 luồng) để bù cho thời gian luồng ngồi chờ I/O mạng/đĩa.',
    theory:
      'Chọn đúng Dispatcher giúp tối ưu tài nguyên: Main (UI), IO (I/O-bound: mạng, đĩa, DB với pool lớn), Default (CPU-bound: tính toán nặng với số luồng theo số lõi CPU).',
    examTip:
      'Ánh xạ chuẩn: UI -> `Main`; Mạng/File/DB -> `IO`; Sort/Parse/Ảnh/Thuật toán nặng CPU -> `Default`.',
  },
  {
    id: 'MAD-ASYNC-13',
    topicId: 'MAD-ASYNC',
    difficulty: 'medium',
    keywords: ['Async/Await', 'Concurrency', 'Coroutine'],
    question:
      'Giả sử `fetchUser()` mất 1.2 giây và `fetchOrders()` mất 1.5 giây, hai yêu cầu hoàn toàn độc lập với nhau. Đoạn mã dưới đây sẽ mất tổng thời gian xấp xỉ bao lâu để hoàn thành?',
    codeSnippet: `suspend fun loadDashboard(): Dashboard = coroutineScope {
    val userDeferred = async { fetchUser() }      // ~1.2s
    val ordersDeferred = async { fetchOrders() }  // ~1.5s
    Dashboard(
        user = userDeferred.await(),
        orders = ordersDeferred.await()
    )
}`,
    options: [
      'Xấp xỉ 2.7 giây vì hai hàm trong khối `coroutineScope` luôn chạy nối tiếp nhau từ trên xuống dưới',
      'Xấp xỉ 0.3 giây vì `async` tự động gộp hai yêu cầu HTTP thành một gói tin duy nhất',
      'Xấp xỉ 1.5 giây vì cả hai tác vụ `async` được khởi chạy đồng thời trước khi gọi `await()` chờ kết quả',
      'Xấp xỉ 3.0 giây vì mỗi lời gọi `await()` sẽ chạy lại hàm `async` tương ứng từ đầu một lần nữa',
    ],
    correctIndex: 2,
    explanation:
      'Vì cả hai builder `async` đều được khởi tạo ngay trước khi gọi bất kỳ lệnh `await()` nào, `fetchUser()` và `fetchOrders()` thực thi đồng thời (concurrently). Tổng thời gian hoàn tất chỉ bằng thời gian của tác vụ chậm hơn (~max(1.2s, 1.5s) ≈ 1.5s) thay vì tổng tuần tự 2.7s.',
    theory:
      'Để tăng tốc các tác vụ bất đồng bộ độc lập bằng `async/await`, hãy khởi chạy tất cả các `async` trước rồi mới gọi `await()` để thu nhận kết quả đồng thời.',
    examTip:
      'Công thức tính thời gian trong đề thi: hai `async` khởi chạy trước rồi mới `await` -> thời gian ≈ `max(T1, T2)`.',
  },
  {
    id: 'MAD-ASYNC-14',
    topicId: 'MAD-ASYNC',
    difficulty: 'medium',
    keywords: ['Async/Await', 'Coroutine', 'Blocking'],
    question:
      'Xét đoạn mã Kotlin dưới đây (giả sử `loadNews()` tốn 1.0s và `loadWeather()` tốn 1.0s độc lập). Vấn đề hiệu năng hoặc anti-pattern nào đang tồn tại trong đoạn mã này?',
    codeSnippet: `suspend fun loadHome(): HomeData = coroutineScope {
    val news = async { loadNews() }.await()
    val weather = async { loadWeather() }.await()
    HomeData(news, weather)
}`,
    options: [
      'Đoạn mã sẽ gây lỗi biên dịch vì không được phép gọi hai lệnh `await()` trong cùng một `coroutineScope`',
      'Đoạn mã sẽ gây Deadlock vĩnh viễn vì `news` và `weather` cùng chờ khóa của nhau',
      'Đoạn mã tự động bỏ qua `loadWeather()` ngay khi `loadNews()` trả về dữ liệu thành công',
      'Gọi `.await()` ngay lập tức sau mỗi `async` khiến hai tác vụ chạy tuần tự hoàn toàn (~2.0s thay vì ~1.0s), làm mất tác dụng đồng thời của `async`',
    ],
    correctIndex: 3,
    explanation:
      'Khi viết `async { loadNews() }.await()`, coroutine hiện tại lập tức tạm dừng chờ `loadNews()` hoàn thành xong hoàn toàn rồi mới đi tới dòng khởi tạo `async { loadWeather() }`. Kết quả là tổng thời gian lên tới ~2.0s (tuần tự) kèm thêm chi phí thừa của đối tượng `Deferred`; cách viết đúng là tách biến `val newsDef = async { ... }`, `val weatherDef = async { ... }` rồi mới gọi `.await()`.',
    theory:
      'Gọi `async { ... }.await()` liên tiếp trên từng dòng là anti-pattern biến xử lý song song thành tuần tự; nếu cần chạy tuần tự thì gọi trực tiếp hàm suspend hoặc `withContext`, còn chạy đồng thời phải khởi chạy các `async` trước.',
    examTip:
      'Thấy mẫu `async { ... }.await()` trên từng dòng liên tiếp -> bẫy chạy tuần tự (tổng thời gian = T1 + T2, không chạy song song!).',
  },
  {
    id: 'MAD-ASYNC-15',
    topicId: 'MAD-ASYNC',
    difficulty: 'medium',
    keywords: ['Cancellation', 'Coroutine', 'Concurrency'],
    question:
      'Vì sao sử dụng `GlobalScope.launch` trong Activity hoặc ViewModel bị coi là anti-pattern và cần thay thế bằng `lifecycleScope` hoặc `viewModelScope`?',
    options: [
      'Vì `GlobalScope` chỉ chạy được tối đa một coroutine duy nhất trong toàn bộ vòng đời ứng dụng',
      'Vì `GlobalScope` luôn thực thi mã nguồn trực tiếp trên Main Thread nên chắc chắn gây lỗi ANR',
      'Vì `GlobalScope` gắn với vòng đời toàn ứng dụng nên không tự hủy khi màn hình/ViewModel bị đóng, dễ gây rò rỉ bộ nhớ (Memory Leak), lãng phí pin và crash khi cập nhật UI đã bị hủy',
      'Vì `GlobalScope` không hỗ trợ gọi các hàm `suspend` hay chuyển đổi `Dispatcher` bằng `withContext`',
    ],
    correctIndex: 2,
    explanation:
      'Structured Concurrency yêu cầu mọi coroutine phải thuộc một `CoroutineScope` có vòng đời rõ ràng. `viewModelScope` tự hủy mọi coroutine con trong `onCleared()`, còn `lifecycleScope` tự hủy khi Lifecycle bị `DESTROYED`. Ngược lại, `GlobalScope` không bị hủy theo màn hình nên công việc thừa tiếp tục chạy ngầm, giữ tham chiếu gây Memory Leak và dễ làm lỗi UI.',
    theory:
      'Luôn sử dụng scope gắn vòng đời (`viewModelScope`, `lifecycleScope`) theo nguyên tắc Structured Concurrency để đảm bảo tự động hủy tác vụ và tránh rò rỉ tài nguyên.',
    examTip:
      'Thấy `GlobalScope.launch` trong UI/ViewModel -> anti-pattern do không tự cancel -> dễ Memory Leak & lãng phí tài nguyên.',
  },
  {
    id: 'MAD-ASYNC-16',
    topicId: 'MAD-ASYNC',
    difficulty: 'medium',
    keywords: ['Thread', 'Concurrency'],
    question:
      'Hiện tượng Race Condition (tranh chấp dữ liệu) xảy ra trong lập trình đa luồng trên di động khi nào?',
    options: [
      'Khi hai hoặc nhiều luồng cùng truy cập và thay đổi một trạng thái bộ nhớ chia sẻ mà không có đồng bộ hóa, làm kết quả cuối cùng phụ thuộc vào thứ tự định thời ngẫu nhiên',
      'Khi một luồng duy nhất thực thi quá nhiều câu lệnh vòng lặp khiến pin thiết bị nóng lên nhanh chóng',
      'Khi hệ điều hành đóng ứng dụng đang chạy ở nền để thu hồi bộ nhớ RAM cho ứng dụng mới mở',
      'Khi máy chủ trả về phản hồi JSON chậm hơn thời gian thiết lập Read Timeout của OkHttp',
    ],
    correctIndex: 0,
    explanation:
      'Ví dụ kinh điển của Race Condition là hai luồng cùng thực hiện `counter++` (gồm 3 bước không nguyên tử: đọc giá trị, cộng 1, ghi lại) trên cùng một biến chia sẻ mà không có `Mutex`, `synchronized` hay `AtomicInteger`, dẫn đến mất lượt cập nhật (lost update) và kết quả sai lệch khó tái hiện.',
    theory:
      'Race Condition phát sinh từ việc truy cập ghi đồng thời không được bảo vệ vào tài nguyên chia sẻ; cần phòng tránh bằng dữ liệu bất biến (immutable), `Atomic*`, `Mutex` hoặc confinement về một luồng duy nhất.',
    examTip:
      'Race Condition = nhiều luồng cùng đọc/ghi 1 biến chia sẻ không đồng bộ -> kết quả sai ngẫu nhiên tùy thứ tự luồng.',
  },
  {
    id: 'MAD-ASYNC-17',
    topicId: 'MAD-ASYNC',
    difficulty: 'medium',
    keywords: ['Thread', 'Blocking', 'Concurrency'],
    question:
      'Tình huống nào dưới đây mô tả chính xác hiện tượng Deadlock (bế tắc) giữa các luồng?',
    options: [
      'Luồng A ném ra ngoại lệ NullPointerException khiến toàn bộ ứng dụng bị đóng đột ngột',
      'Luồng A đang giữ Khóa 1 và chờ lấy Khóa 2, trong khi Luồng B đang giữ Khóa 2 và chờ lấy Khóa 1, khiến cả hai bị chặn vĩnh viễn không thể tiến tiếp',
      'Luồng A hoàn thành tác vụ nhanh hơn Luồng B nên ghi đè kết quả mới lên giao diện trước',
      'Luồng A bị hủy chủ động bởi hàm `job.cancel()` khi người dùng nhấn nút quay lại màn hình trước',
    ],
    correctIndex: 1,
    explanation:
      'Deadlock xảy ra khi thỏa mãn đồng thời các điều kiện khóa độc quyền, giữ và chờ, không thu hồi cưỡng bức và đặc biệt là chờ đợi vòng tròn (circular wait): A giữ lock 1 chờ lock 2, còn B giữ lock 2 chờ lock 1. Cả hai luồng đều bị block mãi mãi; nếu một trong hai là Main Thread, ứng dụng sẽ lập tức rơi vào ANR.',
    theory:
      'Deadlock là trạng thái chờ đợi vòng tròn vô hạn giữa các luồng đang giữ khóa tài nguyên của nhau; cách phòng ngừa phổ biến là thống nhất thứ tự lấy khóa, dùng timeout hoặc tránh lồng nhiều khóa.',
    examTip:
      'Nhớ kịch bản Deadlock kinh điển: Thread A giữ Lock 1 chờ Lock 2 <-> Thread B giữ Lock 2 chờ Lock 1.',
  },
  {
    id: 'MAD-ASYNC-18',
    topicId: 'MAD-ASYNC',
    difficulty: 'medium',
    keywords: ['ANR', 'Main Thread', 'Blocking'],
    question:
      'Ngoài việc gọi mạng trực tiếp, thao tác nào sau đây khi thực hiện trên Main Thread cũng rất dễ trở thành nguyên nhân gây đứng giao diện hoặc lỗi ANR?',
    options: [
      'Gọi `viewModelScope.launch` và đẩy truy vấn CSDL vào bên trong `withContext(Dispatchers.IO)`',
      'Cập nhật `StateFlow` với một đối tượng `UiState` nhỏ bất biến đã được chuẩn bị sẵn',
      'Đăng ký `OneTimeWorkRequest` cho một tác vụ đồng bộ nền thông qua `WorkManager.getInstance(context)`',
      'Gọi `SharedPreferences.Editor.commit()`, giải mã ảnh Bitmap độ phân giải cao hoặc truy vấn Room bằng `allowMainThreadQueries()` trên tập dữ liệu lớn',
    ],
    correctIndex: 3,
    explanation:
      'ANR không chỉ do gọi HTTP trên Main Thread mà còn đến từ mọi thao tác I/O đĩa hoặc tính toán nặng chặn Main Thread: `commit()` ghi đồng bộ xuống đĩa, giải mã ảnh lớn tốn hàng trăm mili-giây đến vài giây CPU, và bật `allowMainThreadQueries()` trong Room phá vỡ lớp bảo vệ an toàn mặc định, dễ làm treo UI khi dữ liệu phình to.',
    theory:
      'Mọi thao tác đĩa đồng bộ (`commit()`, đọc file), truy vấn CSDL trên Main Thread (`allowMainThreadQueries`) và xử lý Bitmap nặng đều tiềm ẩn nguy cơ gây jank và ANR nghiêm trọng.',
    examTip:
      'Tránh xa `allowMainThreadQueries()` và `SharedPreferences.commit()` trên Main Thread — cả hai đều là thủ phạm phổ biến gây ANR.',
  },
  {
    id: 'MAD-ASYNC-19',
    topicId: 'MAD-ASYNC',
    difficulty: 'medium',
    keywords: ['Worker', 'Background Job', 'Scheduler'],
    question:
      'Đoạn mã cấu hình WorkManager dưới đây đảm bảo hành vi thực thi nào cho tác vụ tải bản sao lưu ảnh lên đám mây (`PhotoBackupWorker`)?',
    codeSnippet: `val constraints = Constraints.Builder()
    .setRequiredNetworkType(NetworkType.UNMETERED)
    .setRequiresBatteryNotLow(true)
    .build()

val request = OneTimeWorkRequestBuilder<PhotoBackupWorker>()
    .setConstraints(constraints)
    .build()

WorkManager.getInstance(context).enqueue(request)`,
    options: [
      'Hệ thống chỉ chạy Worker khi thiết bị kết nối mạng không tính phí (như Wi-Fi) và pin không ở mức yếu; nếu chưa đạt điều kiện thì tự động hoãn và chạy khi thỏa mãn',
      'Nếu lúc gọi `enqueue()` thiết bị đang dùng 4G, WorkManager sẽ hủy vĩnh viễn yêu cầu và không bao giờ chạy lại nữa',
      'WorkManager sẽ tự động bật Wi-Fi và ép thiết bị chuyển sang chế độ sạc để chạy Worker ngay lập tức',
      'Tác vụ sẽ chạy ngay lập tức trên Main Thread bất chấp trạng thái mạng rồi mới kiểm tra pin sau khi hoàn thành',
    ],
    correctIndex: 0,
    explanation:
      'Đối tượng `Constraints` khai báo các điều kiện tiên quyết để OS Scheduler quyết định thời điểm chạy `Worker`. Với `NetworkType.UNMETERED` (thường là Wi-Fi, không tốn cước di động) và `setRequiresBatteryNotLow(true)`, WorkManager sẽ trì hoãn công việc khi chưa đủ điều kiện và tự động kích hoạt ngay khi thiết bị thỏa mãn cả hai điều kiện, hoặc tạm dừng nếu điều kiện bị mất giữa chừng.',
    theory:
      'WorkManager `Constraints` cho phép ràng buộc điều kiện môi trường (mạng Wi-Fi, pin không yếu, đang sạc, bộ nhớ không đầy) để tác vụ ngầm chạy thân thiện với pin và cước di động của người dùng.',
    examTip:
      '`NetworkType.UNMETERED` = mạng không tính lưu lượng (Wi-Fi); nếu chưa đủ `Constraints`, WorkManager sẽ hoãn chứ KHÔNG hủy vĩnh viễn.',
  },
  {
    id: 'MAD-ASYNC-20',
    topicId: 'MAD-ASYNC',
    difficulty: 'medium',
    keywords: ['Worker', 'Background Job', 'Coroutine'],
    question:
      'Xét lớp `SyncOrdersWorker` kế thừa `CoroutineWorker` dưới đây. Khi gặp lỗi mạng tạm thời (`IOException`) và hàm `doWork()` trả về `Result.retry()`, điều gì sẽ xảy ra tiếp theo?',
    codeSnippet: `class SyncOrdersWorker(
    ctx: Context,
    params: WorkerParameters
) : CoroutineWorker(ctx, params) {
    override suspend fun doWork(): Result = try {
        orderRepository.syncPendingOrders()
        Result.success()
    } catch (e: IOException) {
        Result.retry()
    }
}`,
    options: [
      'WorkManager sẽ gọi lại `doWork()` ngay lập tức trong vòng lặp vô hạn không nghỉ cho tới khi có mạng',
      'WorkManager đánh dấu tác vụ thất bại vĩnh viễn và xóa luôn toàn bộ các tác vụ nối tiếp trong chuỗi',
      'WorkManager tự động lên lịch thử lại tác vụ sau một khoảng trễ theo chính sách Backoff (mặc định Exponential Backoff) thay vì thất bại ngay',
      'WorkManager ném ngoại lệ `IOException` ra Main Thread để hiển thị hộp thoại Crash Report cho người dùng',
    ],
    correctIndex: 2,
    explanation:
      'Trong WorkManager, `Result.success()` báo hoàn tất, `Result.failure()` báo thất bại hẳn (dừng luôn chuỗi phụ thuộc), còn `Result.retry()` yêu cầu WorkManager lên lịch thực thi lại theo `BackoffPolicy` (mặc định tăng dần theo hàm mũ — Exponential Backoff). Kế thừa `CoroutineWorker` còn giúp `doWork()` là `suspend fun`, chạy bất đồng bộ mượt mà và tự động hỗ trợ hủy coroutine khi Worker bị dừng.',
    theory:
      '`CoroutineWorker` là lựa chọn chuẩn trong Kotlin cho WorkManager: `doWork()` là hàm suspend không chặn, và ba trạng thái `Result.success()`, `Result.retry()`, `Result.failure()` điều khiển lịch chạy lại chính xác.',
    examTip:
      'Lỗi tạm thời (mất mạng, 503) -> trả `Result.retry()` (dùng Backoff); lỗi vĩnh viễn (dữ liệu sai 400) -> trả `Result.failure()`.',
  },
  {
    id: 'MAD-ASYNC-21',
    topicId: 'MAD-ASYNC',
    difficulty: 'medium',
    keywords: ['Background Job', 'Worker', 'Scheduler'],
    question:
      'Khi sử dụng WorkManager trên Android, phát biểu nào mô tả ĐÚNG sự khác biệt giữa `OneTimeWorkRequest` và `PeriodicWorkRequest`?',
    options: [
      '`PeriodicWorkRequest` cho phép đặt chu kỳ lặp ngắn nhất là 10 giây để cập nhật vị trí GPS theo thời gian thực',
      '`OneTimeWorkRequest` không hỗ trợ gắn `Constraints` về mạng hay pin, chỉ có `PeriodicWorkRequest` mới hỗ trợ',
      '`PeriodicWorkRequest` có thể nối chuỗi trực tiếp với nhiều Worker khác thông qua `beginWith().then()` giống hệt `OneTimeWorkRequest`',
      '`OneTimeWorkRequest` thực thi một lần và hỗ trợ nối chuỗi tác vụ (`beginWith().then()`), còn `PeriodicWorkRequest` chạy lặp định kỳ với khoảng lặp tối thiểu là 15 phút và không thể nối chuỗi trực tiếp',
    ],
    correctIndex: 3,
    explanation:
      'Để bảo vệ pin thiết bị, Android giới hạn chu kỳ lặp nhỏ nhất của `PeriodicWorkRequest` là `PeriodicWorkRequest.MIN_PERIODIC_INTERVAL_MILLIS` (15 phút), tương tự giới hạn của `JobScheduler`, và không cho phép nối chuỗi trực tiếp (`beginWith()` chỉ nhận `OneTimeWorkRequest`). Cả hai loại đều hỗ trợ đầy đủ `Constraints` và dữ liệu đầu vào.',
    theory:
      'Dùng `OneTimeWorkRequest` cho công việc chạy một lần hoặc chuỗi phụ thuộc (`beginWith().then()`); dùng `PeriodicWorkRequest` cho tác vụ lặp định kỳ với chu kỳ tối thiểu 15 phút.',
    examTip:
      'Con số hay ra thi về WorkManager: chu kỳ tối thiểu của `PeriodicWorkRequest` là 15 phút (và không chain trực tiếp được).',
  },
  {
    id: 'MAD-ASYNC-22',
    topicId: 'MAD-ASYNC',
    difficulty: 'medium',
    keywords: ['Scheduler', 'Background Job'],
    question:
      'Chế độ Doze Mode và App Standby Buckets trên Android ảnh hưởng như thế nào đến các tác vụ ngầm của ứng dụng khi điện thoại không cắm sạc và đứng yên trong thời gian dài?',
    options: [
      'Hệ điều hành tự động gỡ cài đặt mọi ứng dụng có đăng ký WorkManager để giải phóng bộ nhớ',
      'Hệ điều hành hạn chế truy cập mạng nền, hoãn các tác vụ lập lịch/báo thức thông thường và gom chúng lại chạy trong các cửa sổ bảo trì (maintenance windows) định kỳ để tiết kiệm pin',
      'Hệ điều hành chỉ chặn truy cập GPU nhưng vẫn cho phép ứng dụng giữ kết nối mạng liên tục và đánh thức CPU mỗi phút',
      'Doze Mode chỉ áp dụng khi người dùng bật chế độ máy bay, hoàn toàn không kích hoạt khi thiết bị tắt màn hình để trên bàn',
    ],
    correctIndex: 1,
    explanation:
      'Khi thiết bị không sạc, tắt màn hình và bất động một khoảng thời gian, Android kích hoạt Doze Mode: tạm ngưng truy cập mạng nền, bỏ qua wake lock và hoãn các job/alarm thông thường cho tới những "cửa sổ bảo trì" ngắn giãn dần theo thời gian. App Standby Buckets tiếp tục phân mức hạn chế tùy tần suất người dùng mở app. Vì vậy, thiết kế tác vụ ngầm phải chịu được trì hoãn và sử dụng WorkManager/FCM ưu tiên phù hợp.',
    theory:
      'Doze Mode và App Standby Buckets hạn chế mạnh hoạt động nền khi thiết bị nhàn rỗi bằng cách gom tác vụ vào các maintenance windows, buộc ứng dụng phải dùng API lập lịch chuẩn thay vì chạy nền tự do.',
    examTip:
      'Nhớ cơ chế Doze Mode: tắt màn hình + không sạc + bất động -> hoãn mạng & job nền, chỉ xả theo "maintenance windows".',
  },
  {
    id: 'MAD-ASYNC-23',
    topicId: 'MAD-ASYNC',
    difficulty: 'medium',
    keywords: ['Cancellation', 'Coroutine'],
    question:
      'Một coroutine đang thực thi vòng lặp tính toán thuần CPU nặng (không gọi bất kỳ hàm `suspend` nào như `delay` hay `yield` bên trong). Khi gọi `job.cancel()` từ bên ngoài, vì sao coroutine này vẫn tiếp tục chạy đến hết vòng lặp và cách khắc phục chuẩn là gì?',
    options: [
      'Vì việc hủy trong Kotlin Coroutines mang tính hợp tác (cooperative); vòng lặp thuần CPU cần chủ động kiểm tra `isActive` hoặc gọi `ensureActive()` / `yield()` ở mỗi bước lặp để dừng kịp thời',
      'Vì `job.cancel()` chỉ hoạt động trên `Dispatchers.Main` và không có tác dụng với `Dispatchers.Default`',
      'Vì Kotlin Coroutines không hỗ trợ hủy coroutine sau khi đã bắt đầu chạy; bắt buộc phải gọi `Thread.stop()` để ngắt',
      'Vì mọi vòng lặp `for`/`while` trong Kotlin đều tự động chuyển sang `GlobalScope` không thể hủy được',
    ],
    correctIndex: 0,
    explanation:
      'Hủy coroutine là cơ chế hợp tác (Cooperative Cancellation): gọi `job.cancel()` chỉ đổi trạng thái của Job sang Cancelling. Các hàm `suspend` trong `kotlinx.coroutines` (như `delay`, `withContext`, `yield`) tự kiểm tra trạng thái này và ném `CancellationException`, nhưng một vòng lặp tính toán thuần CPU sẽ chạy hết nếu không kiểm tra `while (isActive)` hoặc gọi `ensureActive()` bên trong.',
    theory:
      'Coroutine Cancellation mang tính hợp tác (cooperative): mã nguồn chạy vòng lặp tính toán dài phải kiểm tra `isActive` hoặc gọi `ensureActive()` / `yield()` để phản hồi yêu cầu hủy ngay lập tức.',
    examTip:
      'Gặp câu hỏi "đã gọi `job.cancel()` mà vòng lặp CPU vẫn chạy mãi" -> nhớ từ khóa Cooperative Cancellation (`isActive` / `ensureActive()`).',
  },
  {
    id: 'MAD-ASYNC-24',
    topicId: 'MAD-ASYNC',
    difficulty: 'hard',
    keywords: ['Cancellation', 'Coroutine', 'Concurrency'],
    question:
      'Xét đoạn mã hàm `suspend` dưới đây. Lỗi tinh vi nhưng nghiêm trọng nào xảy ra khi coroutine gọi hàm này bị hủy (ví dụ người dùng thoát khỏi màn hình)?',
    codeSnippet: `suspend fun refreshFeedSafely() {
    try {
        val items = api.fetchFeed()
        dao.replaceAll(items)
    } catch (e: Exception) {
        logger.e("Refresh failed", e)
    }
    analytics.track("refresh_finished")
}`,
    options: [
      'Hàm `api.fetchFeed()` sẽ không bao giờ chạy vì `try-catch` cấm gọi hàm `suspend` bên trong',
      'Khối `catch (e: Exception)` không bắt được lỗi mạng `IOException` nên ứng dụng sẽ crash ngay khi mất mạng',
      'Khối `catch (e: Exception)` vô tình "nuốt" mất `CancellationException`, phá vỡ cơ chế hủy có cấu trúc khiến coroutine vẫn chạy tiếp dòng `analytics.track(...)` dù màn hình đã bị hủy',
      'Ngoại lệ `CancellationException` tự động khởi động lại `api.fetchFeed()` thêm 3 lần nữa trong khối `catch`',
    ],
    correctIndex: 2,
    explanation:
      'Kotlin Coroutines sử dụng `CancellationException` (là lớp con của `IllegalStateException` -> `Exception`) làm tín hiệu chuẩn để truyền trạng thái hủy lên cây coroutine. Việc bắt `catch (e: Exception)` chung chung mà không ném lại (`if (e is CancellationException) throw e`) sẽ nuốt tín hiệu hủy, làm coroutine con không dừng lại và phá vỡ Structured Concurrency.',
    theory:
      'Không bao giờ được nuốt `CancellationException` trong `catch (e: Exception)` ở mã Coroutines: hãy bắt kiểu ngoại lệ cụ thể (như `IOException`) hoặc kiểm tra và rethrow `CancellationException`.',
    examTip:
      'Bẫy kinh điển cấp Hard trong Coroutines: `catch (e: Exception)` sẽ nuốt `CancellationException` -> phải bắt lỗi cụ thể hoặc `if (e is CancellationException) throw e`.',
  },
  {
    id: 'MAD-ASYNC-25',
    topicId: 'MAD-ASYNC',
    difficulty: 'hard',
    keywords: ['Cancellation', 'Concurrency', 'Coroutine', 'Async/Await'],
    question:
      'Màn hình trang chủ tải song song hai phần độc lập là danh sách bài viết (`fetchFeed`) và khung quảng cáo (`fetchBannerAd`). Vì sao đoạn mã dưới đây dùng `supervisorScope` thay vì `coroutineScope`?',
    codeSnippet: `suspend fun loadHomeSections(): HomeUi = supervisorScope {
    val feedDeferred = async { fetchFeed() }
    val adDeferred = async { fetchBannerAd() }

    val feed = feedDeferred.await()
    val ad = try {
        adDeferred.await()
    } catch (e: IOException) {
        null
    }
    HomeUi(feed = feed, bannerAd = ad)
}`,
    options: [
      'Vì `coroutineScope` không hỗ trợ chạy hai khối `async` song song với nhau, chỉ `supervisorScope` mới chạy được',
      'Vì trong `coroutineScope`, nếu `fetchBannerAd()` ném ngoại lệ sẽ tự động hủy luôn `fetchFeed()` và cả khối cha; còn `supervisorScope` cô lập lỗi để `fetchFeed()` vẫn hoàn thành bình thường',
      'Vì `supervisorScope` tự động bắt mọi ngoại lệ ở `fetchFeed()` và thay bằng danh sách rỗng mà không cần xử lý lỗi',
      'Vì `supervisorScope` chuyển cả hai tác vụ lên Main Thread để tránh phải đồng bộ kết quả trả về',
    ],
    correctIndex: 1,
    explanation:
      'Trong `coroutineScope` chuẩn, thất bại của một coroutine con sẽ lập tức lan truyền lên cha và hủy tất cả các coroutine anh em còn lại (fail-fast). Với những khối UI độc lập mà một phần phụ (quảng cáo, gợi ý) lỗi không nên làm sập phần chính (bảng tin), `supervisorScope` (hoặc `SupervisorJob`) ngăn lỗi của một con hủy các anh em khác, cho phép xử lý lỗi cục bộ khi gọi `adDeferred.await()`.',
    theory:
      '`coroutineScope` hủy toàn bộ anh em khi một con lỗi (phù hợp công việc phụ thuộc chặt); `supervisorScope` cô lập lỗi từng coroutine con để các tác vụ độc lập vẫn tiếp tục chạy.',
    examTip:
      'Phân biệt nhanh: 1 con lỗi làm hủy cả đám -> `coroutineScope` / `Job`; 1 con lỗi KHÔNG hủy anh em -> `supervisorScope` / `SupervisorJob`.',
  },
  {
    id: 'MAD-ASYNC-26',
    topicId: 'MAD-ASYNC',
    difficulty: 'hard',
    keywords: ['Blocking', 'Main Thread', 'ANR', 'Coroutine'],
    question:
      'Một lập trình viên viết bộ xử lý sự kiện nhấn nút trên Main Thread như đoạn mã dưới đây và tin rằng giao diện sẽ không bị đơ vì đã dùng `withContext(Dispatchers.IO)`. Phân tích nào sau đây chính xác?',
    codeSnippet: `button.setOnClickListener {
    runBlocking {
        val report = withContext(Dispatchers.IO) {
            api.downloadLargeReport() // mất 7 giây
        }
        statusText.text = report.summary
    }
}`,
    options: [
      'Lập trình viên đúng hoàn toàn vì `withContext(Dispatchers.IO)` đã chuyển việc tải mạng sang luồng nền nên Main Thread vẫn mượt 60fps',
      'Đoạn mã chỉ gây lỗi biên dịch vì không thể gọi `withContext` bên trong `runBlocking`',
      'Đoạn mã sẽ tự hủy sau 5 giây nhờ cơ chế timeout tích hợp sẵn của `runBlocking` nên không thể gây ANR',
      'Lập trình viên đã sai lầm: `runBlocking` chặn cứng (block) luồng gọi hiện tại là Main Thread trong suốt 7 giây chờ `Dispatchers.IO` hoàn thành, dẫn đến đóng băng UI và kích hoạt ANR',
    ],
    correctIndex: 3,
    explanation:
      'Mặc dù `api.downloadLargeReport()` thực sự chạy trên luồng thuộc `Dispatchers.IO`, bản thân hàm `runBlocking { ... }` lại được thiết kế để khóa cứng (block) luồng gọi nó (ở đây là Main Thread) cho tới khi toàn bộ khối bên trong chạy xong. Vì vậy Main Thread đứng yên suốt 7 giây và gây ANR; cách sửa là dùng `lifecycleScope.launch` hoặc `viewModelScope.launch`.',
    theory:
      '`runBlocking` chặn cứng luồng gọi cho đến khi coroutine bên trong hoàn tất — chỉ nên dùng trong hàm `main()` hoặc Unit Test, tuyệt đối không dùng trên Main Thread của ứng dụng di động.',
    examTip:
      'Thấy `runBlocking` trong Activity/Fragment/ViewModel (kể cả bên trong có `Dispatchers.IO`) -> chặn Main Thread -> nguy cơ ANR!',
  },
  {
    id: 'MAD-ASYNC-27',
    topicId: 'MAD-ASYNC',
    difficulty: 'hard',
    keywords: ['Background Job', 'Worker', 'Scheduler'],
    question:
      'Một ứng dụng có 3 yêu cầu xử lý nền khác nhau: (1) Tải chi tiết sản phẩm ngay khi người dùng đang mở màn hình; (2) Phát nhạc liên tục kể cả khi người dùng tắt màn hình; (3) Đồng bộ nhật ký phân tích lên máy chủ khi có Wi-Fi và vẫn phải hoàn tất nếu app bị đóng. Bộ giải pháp chuẩn nhất theo hướng dẫn Android hiện đại là gì?',
    options: [
      '(1) Kotlin Coroutines với `viewModelScope`; (2) Foreground Service kèm thông báo hiển thị liên tục; (3) Jetpack WorkManager với `NetworkType.UNMETERED`',
      '(1) WorkManager `PeriodicWorkRequest`; (2) `GlobalScope.launch`; (3) `Thread` thuần khởi tạo trong Activity',
      '(1) Foreground Service; (2) `SharedPreferences.apply()`; (3) `AlarmManager` gọi mỗi 10 giây một lần',
      '(1) `runBlocking` trên Main Thread; (2) `OneTimeWorkRequest`; (3) `BroadcastReceiver` tĩnh lắng nghe mọi sự kiện mạng',
    ],
    correctIndex: 0,
    explanation:
      'Android phân loại công việc nền rất rõ ràng: (1) Tác vụ tức thời gắn với màn hình hiện tại -> Coroutines (`viewModelScope`/`lifecycleScope`) để tự hủy khi rời màn hình; (2) Tác vụ dài hạn người dùng nhận thức rõ và không thể trì hoãn (phát nhạc, dẫn đường, ghi âm) -> Foreground Service kèm Notification minh bạch; (3) Tác vụ bền vững có thể trì hoãn qua app restart -> WorkManager.',
    theory:
      'Chọn đúng công cụ xử lý nền trên Android theo bản chất công việc: Immediate (Coroutines), User-initiated long-running (Foreground Service), và Deferrable persistent (WorkManager).',
    examTip:
      'Bộ phân loại vàng: Tức thời theo UI -> Coroutines; Phát nhạc/GPS đang chạy -> Foreground Service; Đồng bộ bền vững chờ Wi-Fi -> WorkManager.',
  },
  {
    id: 'MAD-ASYNC-28',
    topicId: 'MAD-ASYNC',
    difficulty: 'hard',
    keywords: ['Worker', 'Background Job', 'Scheduler'],
    question:
      'Mỗi khi người dùng mở ứng dụng, hàm `onCreate()` lại gọi `WorkManager.enqueue(syncRequest)` để lập lịch đồng bộ dữ liệu định kỳ. Sau vài tuần, lập trình viên phát hiện hàng chục bản sao của cùng một Worker chạy chồng chéo nhau gây quá tải server. Cơ chế nào của WorkManager giải quyết triệt để lỗi này?',
    options: [
      'Gọi `WorkManager.cancelAllWork()` ở mỗi lần chuyển màn hình để xóa mọi tác vụ của toàn bộ ứng dụng',
      'Giảm chu kỳ lặp của `PeriodicWorkRequest` xuống dưới 5 phút để hệ điều hành tự loại bỏ bản trùng',
      'Sử dụng `enqueueUniqueWork()` hoặc `enqueueUniquePeriodicWork()` kèm tên định danh duy nhất và chính sách `ExistingWorkPolicy` / `ExistingPeriodicWorkPolicy` (như `KEEP`, `UPDATE` hoặc `REPLACE`)',
      'Chuyển Worker sang kế thừa `Thread` thuần và lưu cờ trạng thái vào biến tĩnh trên bộ nhớ RAM',
    ],
    correctIndex: 2,
    explanation:
      'Gọi `enqueue()` thông thường luôn tạo một công việc mới với UUID riêng biệt mỗi lần chạy. `enqueueUniqueWork(uniqueName, existingWorkPolicy, request)` và `enqueueUniquePeriodicWork(uniqueName, existingPeriodicWorkPolicy, request)` bảo đảm chỉ có một chuỗi/lịch công việc mang tên đó tồn tại theo chính sách chọn trước (`KEEP` giữ nguyên công việc đang chờ, `UPDATE`/`REPLACE` cập nhật hoặc thay thế bằng cấu hình mới), tránh nhân bản vô kiểm soát.',
    theory:
      'Luôn dùng `enqueueUniqueWork` / `enqueueUniquePeriodicWork` kèm `ExistingWorkPolicy` / `ExistingPeriodicWorkPolicy` cho các tác vụ đồng bộ lặp lại hoặc kích hoạt từ vòng đời ứng dụng để tránh xếp hàng trùng lặp.',
    examTip:
      'Tránh nhân bản Worker khi app mở nhiều lần -> nhớ cặp `enqueueUniqueWork` / `enqueueUniquePeriodicWork` + chính sách `KEEP` (hoặc `UPDATE`).',
  },
  {
    id: 'MAD-ASYNC-29',
    topicId: 'MAD-ASYNC',
    difficulty: 'hard',
    keywords: ['Concurrency', 'Thread', 'Worker Thread', 'Coroutine'],
    question:
      'Trong một màn hình cuộn danh sách 200 ảnh thu nhỏ, việc tạo mới một `Thread { ... }.start()` riêng biệt cho từng ảnh tải về thay vì dùng Thread Pool hoặc Coroutines Dispatcher sẽ gây ra hệ quả nghiêm trọng nào trên thiết bị di động?',
    options: [
      'Các luồng mới sẽ tự động gộp lại chạy tuần tự trên Main Thread nên không thể tải ảnh đồng thời',
      'Hệ điều hành chỉ cho phép tạo đúng 4 đối tượng Thread trong suốt vòng đời ứng dụng nên ảnh thứ 5 bị bỏ qua',
      'Ảnh tải về sẽ bị giảm độ phân giải một nửa do không dùng cơ chế bộ nhớ đệm của Coroutines',
      'Chi phí cấp phát bộ nhớ stack lớn cho hàng trăm OS Thread, tăng mạnh chi phí chuyển đổi ngữ cảnh (context switching) CPU, làm giật UI và dễ gây `OutOfMemoryError`',
    ],
    correctIndex: 3,
    explanation:
      'Mô hình thread-per-task cực kỳ tốn kém trên thiết bị di động có RAM và CPU giới hạn: mỗi OS Thread chiếm đáng kể bộ nhớ native stack, việc tạo/hủy liên tục gây áp lực hệ thống, và hàng trăm luồng tranh giành vài nhân CPU làm bùng nổ context switching khiến Main Thread cũng bị đói CPU. Cần tái sử dụng luồng qua Thread Pool (`ExecutorService`) hoặc Kotlin Coroutines `Dispatchers.IO`.',
    theory:
      'Tuyệt đối tránh tạo OS Thread không kiểm soát theo từng tác vụ (thread-per-task); hãy dùng Thread Pool giới hạn kích thước hoặc Coroutines Dispatchers để tái sử dụng luồng và kiểm soát bộ nhớ.',
    examTip:
      'Thấy `Thread { ... }.start()` trong vòng lặp / danh sách -> nhược điểm là tốn stack RAM + context switching cao + nguy cơ `OutOfMemoryError`.',
  },
  {
    id: 'MAD-ASYNC-30',
    topicId: 'MAD-ASYNC',
    difficulty: 'hard',
    keywords: ['ANR', 'Main Thread', 'Blocking', 'Concurrency'],
    question:
      'Nhóm phát triển đã chuyển toàn bộ tác vụ đồng bộ cơ sở dữ liệu lớn sang Worker Thread, nhưng báo cáo thực tế trên Crashlytics vẫn ghi nhận nhiều sự cố ANR xảy ra đúng lúc Worker Thread đang chạy. Nguyên nhân sâu xa nào có khả năng cao nhất giải thích hiện tượng này?',
    options: [
      'Worker Thread chạy quá nhanh khiến hệ điều hành hiểu nhầm là vòng lặp vô hạn trên Main Thread',
      'Hiện tượng Lock Contention (tranh chấp khóa): Worker Thread giữ một khóa đồng bộ (như `synchronized` hoặc khóa ghi DB) quá lâu trong khi Main Thread cũng cần chiếm chính khóa đó cho một thao tác đọc ngắn, khiến Main Thread bị chặn đứng',
      'Hệ điều hành Android luôn kích hoạt ANR nếu bất kỳ Worker Thread nào chạy lâu hơn 5 giây dù Main Thread hoàn toàn rảnh',
      'Garbage Collector chỉ được phép chạy khi không có Worker Thread nào đang hoạt động trong tiến trình',
    ],
    correctIndex: 1,
    explanation:
      'Đây là nguyên nhân gây ANR gián tiếp cực kỳ phổ biến trong các ứng dụng thực tế (Lock Contention / Priority Inversion): dù tác vụ nặng đã ở trên Worker Thread, nhưng nếu Worker Thread giữ một khóa (`synchronized`, `ReentrantLock`, hoặc transaction ghi SQLite không ở chế độ WAL) trong nhiều giây trong khi Main Thread gọi một hàm ngắn cũng đi qua cùng khóa đó, Main Thread sẽ bị treo chờ khóa vượt quá 5 giây và gây ANR.',
    theory:
      'Chuyển việc nặng sang Worker Thread chưa đủ để loại bỏ ANR nếu vẫn tồn tại tranh chấp khóa (Lock Contention) khiến Main Thread phải chờ khóa đang bị Worker Thread nắm giữ quá lâu.',
    examTip:
      'ANR vẫn xảy ra dù việc nặng đã chạy ở Worker Thread -> nghi ngờ ngay Lock Contention (Main Thread phải chờ khóa mà Worker Thread đang giữ).',
  },
];
