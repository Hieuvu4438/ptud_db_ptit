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
      'Khoảng 100 mili-giây cho mỗi khung hình để đủ thời gian xử lý bố cục phức tạp và đọc tệp cục bộ ngắn',
      'Khoảng 500 mili-giây vì đây là ngưỡng hệ điều hành bắt đầu cảnh báo chậm phản hồi trên giao diện',
      'Khoảng 16.6 mili-giây (1000ms / 60); vượt ngưỡng này sẽ gây rớt khung hình (jank)',
      'Khoảng 5 giây vì hệ điều hành chỉ đánh dấu khung hình bị nghẽn khi chạm ngưỡng kích hoạt ANR',
    ],
    correctIndex: 2,
    hint: 'Hãy lấy 1000 mili-giây chia cho 60 khung hình trong mỗi giây để tính thời gian tối đa dành cho một khung hình mượt mà.',
    explanation:
      'Ở tốc độ 60 khung hình/giây (60fps), mỗi khung hình chỉ có ngân sách 1000ms / 60 ≈ 16.6ms (và chỉ ~8.3ms trên màn hình 120Hz). Bất kỳ tác vụ chặn (blocking) nào vượt ngưỡng 16.6ms trên Main Thread đều làm rớt khung hình gây giật lag (jank). Các mốc 100ms hay 500ms đã vượt xa ngân sách một khung hình, còn 5 giây là ngưỡng treo ứng dụng nghiêm trọng kích hoạt ANR.',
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
      'Vi phạm quy tắc chỉ sửa UI trên Main Thread, gây CalledFromWrongThreadException (Android) hoặc lỗi/crash trên iOS',
      'Framework tự động khóa đồng bộ thuộc tính View và đẩy lệnh vẽ lại sang chu kỳ khung hình kế tiếp của Main Thread',
      'Thuộc tính văn bản vẫn cập nhật bình thường nhưng sự kiện chạm trên View bị khóa lại cho tới khi gọi invalidate()',
      'Worker Thread tạm giữ hàng đợi Looper của Main Thread trong vài mili-giây để cập nhật cây View một cách an toàn',
    ],
    correctIndex: 0,
    hint: 'Bộ công cụ View/UIKit cố tình không đồng bộ hóa đa luồng để giữ hiệu năng vẽ; thao tác sửa trực tiếp View từ luồng nền sẽ dẫn tới hậu quả gì?',
    explanation:
      'Bộ công cụ UI truyền thống như Android View và iOS UIKit không an toàn đa luồng (not thread-safe) để tránh chi phí khóa đồng bộ trên mọi lần vẽ. Do đó framework không tự chuyển lệnh hay khóa Looper hộ bạn; sửa trực tiếp View từ Worker Thread sẽ vi phạm quy tắc Single-Threaded UI và ném `CalledFromWrongThreadException` trên Android hoặc gây hành vi bất định/crash trên iOS.',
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
      'Cập nhật chuỗi văn bản ngắn vào TextView, đổi màu nền nút bấm và bật tắt trạng thái hiển thị biểu tượng',
      'Đọc biến cờ Boolean từ đối tượng UiState bất biến đã sẵn trên RAM để quyết định ẩn hoặc hiện thành phần',
      'Đăng ký bộ lắng nghe sự kiện nhấn nút (OnClickListener) và liên kết tham chiếu View khi khởi tạo màn hình',
      'Gọi REST API mạng, giải mã tệp ảnh lớn, nén tệp và truy vấn cơ sở dữ liệu SQLite nặng',
    ],
    correctIndex: 3,
    hint: 'Hãy phân biệt các thao tác gắn liền với hiển thị UI tức thời với nhóm công việc I/O hoặc xử lý nặng dễ vượt quá 16.6ms.',
    explanation:
      'Các thao tác I/O (gọi REST API, đọc/ghi đĩa, truy vấn SQLite lớn) và tính toán nặng (giải mã Bitmap, nén tệp) có độ trễ lớn và không xác định nên bắt buộc phải chạy trên Worker Thread. Ngược lại, cập nhật thuộc tính View ngắn, đọc cờ trên RAM và đăng ký listener là công việc tức thời đúng chức năng của Main Thread.',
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
      'Khi ứng dụng chạy nhiều luồng nền hơn số lõi CPU khiến chi phí chuyển đổi ngữ cảnh tăng mạnh trong lúc tải dữ liệu',
      'Khi Main Thread bị chặn không xử lý sự kiện đầu vào quá ~5 giây (hoặc BroadcastReceiver chưa xong trong ~10 giây)',
      'Khi yêu cầu HTTP trên luồng nền vượt ngưỡng Read Timeout của OkHttp hoặc máy chủ trả về mã lỗi 503 liên tiếp',
      'Khi dung lượng bộ nhớ heap của ứng dụng vượt quá 80% hạn mức làm Garbage Collector phải chạy thu gom định kỳ',
    ],
    correctIndex: 1,
    hint: 'ANR có nghĩa là "Application Not Responding" — hãy nhớ lại thời lượng tối đa Main Thread được phép bị chặn trước khi Android hiển thị hộp thoại treo app.',
    explanation:
      'Hệ thống Android giám sát khả năng phản hồi của Main Thread: nếu ứng dụng không xử lý sự kiện chạm/phím (input dispatch timeout) sau ~5 giây hoặc `BroadcastReceiver` không hoàn tất sau ~10 giây, hệ điều hành sẽ hiển thị hộp thoại ANR. Lỗi HTTP 503/timeout trên luồng nền, chạy nhiều luồng nền hay Garbage Collector thông thường không tự kích hoạt ANR trừ khi chúng làm chặn Main Thread quá ngưỡng.',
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
      'Concurrency chỉ mô tả cơ chế tạm dừng trong Kotlin Coroutines, còn Parallelism chỉ áp dụng cho OS Thread truyền thống',
      'Concurrency đòi hỏi phần cứng có ít nhất hai lõi CPU vật lý, còn Parallelism vẫn thực thi được trên một lõi CPU đơn',
      'Hai khái niệm hoàn toàn tương đương trên thiết bị đa nhân và đều yêu cầu các tác vụ không được chia sẻ bộ nhớ chung',
      'Concurrency là cấu trúc quản lý và xen kẽ nhiều tác vụ (kể cả trên 1 lõi CPU), còn Parallelism là chạy cùng lúc trên nhiều lõi CPU',
    ],
    correctIndex: 3,
    hint: 'Nhớ câu phân biệt của Rob Pike: một khái niệm nói về điều phối nhiều việc xen kẽ (1 nhân vẫn chạy được), khái niệm kia là thực thi vật lý cùng lúc.',
    explanation:
      'Theo Rob Pike: "Concurrency is about dealing with lots of things at once; Parallelism is about doing lots of things at once." Concurrency là đặc tính cấu trúc chương trình cho phép nhiều tác vụ tiến triển xen kẽ nhau (kể cả trên 1 lõi CPU qua time-slicing hoặc suspension), còn Parallelism đòi hỏi phần cứng đa nhân để thực thi vật lý cùng thời điểm. Hai khái niệm không đồng nghĩa và không bị giới hạn riêng cho Coroutine hay OS Thread.',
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
      'Nhiều coroutine ghép kênh trên nhóm nhỏ OS Thread và tạm dừng không chặn mà không tốn stack riêng',
      'Mỗi coroutine được biên dịch thành một tiến trình thu gọn của hệ điều hành nên bỏ qua tầng quản lý bộ nhớ của JVM',
      'Coroutine không cần lưu trạng thái thực thi trên heap hay stack nên có thể tạo hàng triệu tác vụ mà không tốn RAM',
      'Coroutine ép toàn bộ tác vụ bất đồng bộ chạy tuần tự trên một luồng duy nhất để loại bỏ chi phí tạo Dispatcher nền',
    ],
    correctIndex: 0,
    hint: 'Điểm nặng nề của OS Thread là cấp phát stack lớn và chiếm giữ luồng khi chờ; Coroutine lưu trạng thái tạm dừng và chạy trên OS Thread như thế nào?',
    explanation:
      'Mỗi OS Thread cần cấp phát bộ nhớ stack riêng đáng kể và chịu chi phí context switching cấp hệ điều hành. Ngược lại, hàng chục nghìn Coroutine có thể chạy ghép kênh (multiplexing) trên một nhóm nhỏ OS Thread: khi gặp điểm tạm dừng (suspend), trạng thái được lưu gọn trong đối tượng Continuation trên heap và OS Thread lập tức được giải phóng cho coroutine khác. Coroutine vẫn tốn một lượng nhỏ RAM heap và vẫn chạy trên các Dispatcher đa luồng.',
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
      '`delay(1000)` tạm dừng toàn bộ các coroutine anh em trong cùng scope 1 giây, còn `Thread.sleep(1000)` chỉ trì hoãn luồng con',
      '`delay(1000)` chỉ chạy hợp lệ trên `Dispatchers.IO`, còn `Thread.sleep(1000)` được tối ưu để gọi an toàn trên Main Thread',
      '`delay(1000)` tạm dừng coroutine không chặn và nhả luồng cho việc khác, còn `Thread.sleep(1000)` chặn cứng cả OS Thread',
      'Cả hai hàm đều giữ chặt OS Thread suốt 1 giây nhưng `delay(1000)` tự kiểm tra trạng thái hủy của hệ thống chính xác hơn',
    ],
    correctIndex: 2,
    hint: 'Hãy đối chiếu "suspending (non-blocking)" với "blocking": trong lúc coroutine đang chờ 1 giây, OS Thread bên dưới có được giải phóng cho tác vụ khác không?',
    explanation:
      '`delay()` là một `suspend function`: nó chỉ tạm dừng riêng coroutine hiện tại (không ảnh hưởng các coroutine anh em khác) và lập tức trả OS Thread về cho Dispatcher phục vụ công việc khác (non-blocking). Ngược lại, `Thread.sleep()` khóa cứng toàn bộ OS Thread trong suốt 1 giây — nếu gọi trên Main Thread sẽ khiến UI đóng băng hoàn toàn.',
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
      '`launch` mặc định chạy trên `Dispatchers.Main` cho UI, còn `async` tự chuyển sang `Dispatchers.IO` cho gọi mạng',
      '`launch` chạy tác vụ không trả giá trị (trả về `Job`), còn `async` trả về `Deferred<T>` để lấy kết quả qua `await()`',
      '`launch` luôn chạy tuần tự trong scope cha, còn `async` tạo tiến trình độc lập không bị hủy khi scope cha đóng lại',
      '`launch` không thể hủy chủ động qua `cancel()`, còn `async` tự động hủy khi tác vụ chạy vượt quá thời gian quy định',
    ],
    correctIndex: 1,
    hint: 'Một builder dùng cho thao tác "chạy mà không cần giá trị trả về" (`Job`), còn builder kia trả về một đối tượng hứa hẹn kết quả (`Deferred<T>`).',
    explanation:
      '`launch` dùng cho tác vụ không trả về giá trị trực tiếp ("fire-and-forget" như cập nhật UI, ghi log) và trả về đối tượng `Job` để quản lý hoặc hủy bằng `cancel()`. `async` trả về `Deferred<T>` (lớp con của `Job` mang kết quả) cho phép nhận giá trị qua hàm suspend `await()`. Cả hai đều kế thừa Dispatcher từ scope cha và tuân thủ hủy có cấu trúc như nhau.',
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
      'Tác vụ bền vững, có thể trì hoãn và cần hoàn tất dù người dùng đóng app hoặc khởi động lại máy',
      'Tác vụ tải dữ liệu màn hình tức thời cần trả kết quả ngay lập tức và tự hủy khi người dùng thoát Activity',
      'Tác vụ phát nhạc liên tục hoặc dẫn đường GPS theo thời gian thực mà người dùng theo dõi trực tiếp qua thông báo',
      'Tác vụ hẹn giờ báo thức bắt buộc kích hoạt chính xác từng giây kể cả khi thiết bị đang trong Doze Mode',
    ],
    correctIndex: 0,
    hint: 'WorkManager lưu công việc vào CSDL nội bộ — nó sinh ra cho nhóm nào trong phân loại của Android (Immediate, Long-running hay Deferrable)?',
    explanation:
      'WorkManager lưu yêu cầu công việc vào cơ sở dữ liệu nội bộ và phối hợp với OS Scheduler, đảm bảo các tác vụ có thể trì hoãn và cần độ bền cao (như sao lưu ảnh, đồng bộ dữ liệu offline) vẫn hoàn tất qua lần đóng app hoặc khởi động lại máy. Tác vụ tức thời gắn màn hình dùng Coroutines/`viewModelScope`, phát nhạc/GPS liên tục dùng Foreground Service, còn báo thức chính xác từng giây dùng `AlarmManager`.',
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
      'Vì OS Scheduler cho phép ứng dụng tiếp tục gọi mạng nền tự do ngay cả khi thiết bị đang bật chế độ Tiết kiệm pin sâu hoặc Doze',
      'Vì OS Scheduler tự động chuyển toàn bộ tác vụ ngầm sang chạy tuần tự trên Main Thread để tránh lỗi đồng bộ dữ liệu',
      'Vì hệ điều hành chỉ cấp quyền truy cập cơ sở dữ liệu Room và bộ nhớ trong cho luồng khởi tạo từ OS Scheduler',
      'Vì OS Scheduler gom nhóm (batching) tác vụ giữa các app và chỉ đánh thức CPU/mạng lúc tối ưu, giúp tiết kiệm pin rõ rệt',
    ],
    correctIndex: 3,
    hint: 'Nếu hàng chục ứng dụng tự đánh thức CPU và modem 4G/5G rời rạc từng phút thì điều gì xảy ra với pin, và bộ lập lịch HĐH khắc phục bằng cơ chế nào?',
    explanation:
      'Khi nhiều ứng dụng tự đánh thức CPU và modem mạng rời rạc theo vòng lặp riêng, năng lượng pin bị tiêu hao rất nhanh. OS Scheduler gom nhóm (batching) các công việc nền có thể trì hoãn trên toàn hệ thống và chạy vào cửa sổ thuận lợi (có Wi-Fi, đang sạc, bảo trì Doze Mode) giúp tiết kiệm pin rõ rệt. OS Scheduler không vượt qua chế độ Tiết kiệm pin, không chạy tác vụ nặng trên Main Thread và không độc quyền truy cập Room.',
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
      'Tạo một coroutine con chạy tách biệt không chờ kết quả nên dòng `UiState.Success(profile)` chạy ngay trước khi tải xong',
      'Chuyển tạm khối đọc dữ liệu sang nhóm luồng I/O mà không chặn Main Thread, rồi tự quay lại `Dispatchers.Main` cập nhật `_uiState`',
      'Tạm khóa cứng Main Thread trong suốt lúc `Dispatchers.IO` chạy để ngăn người dùng kích hoạt thêm sự kiện tải dữ liệu mới',
      'Tách khối đọc dữ liệu ra khỏi vòng đời `viewModelScope` để hàm `fetchProfileFromDiskAndApi()` vẫn chạy tiếp ngay cả khi ViewModel bị hủy',
    ],
    correctIndex: 1,
    hint: '`withContext` là một `suspend function` chạy tuần tự trong cùng coroutine — hãy lần theo ngữ cảnh luồng trước, trong và ngay sau khối `withContext`.',
    explanation:
      '`viewModelScope` mặc định chạy trên `Dispatchers.Main.immediate`. Khi gặp `withContext(Dispatchers.IO)`, coroutine tạm ngưng không chặn trên Main Thread, chạy hàm tải dữ liệu trên pool của `Dispatchers.IO` cho đến khi có kết quả `profile`, sau đó tự động quay về `Dispatchers.Main` để cập nhật `_uiState`. Khối này vẫn gắn chặt vòng đời hủy của `viewModelScope` và không tạo tác vụ tách biệt không chờ kết quả.',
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
      '`Dispatchers.Main` cho cập nhật UI; `Dispatchers.IO` cho mạng, tệp và DB; `Dispatchers.Default` cho tính toán nặng CPU như sắp xếp, xử lý ảnh',
      '`Dispatchers.Main` cho truy vấn SQLite nhỏ; `Dispatchers.IO` cho hoạt ảnh UI; `Dispatchers.Default` chuyên dùng cho lệnh `delay()`',
      '`Dispatchers.Default` cho tác vụ chờ mạng I/O nhờ pool tối thiểu 64 luồng; `Dispatchers.IO` chỉ giữ số luồng bằng đúng số nhân CPU',
      '`Dispatchers.IO` cho thuật toán sắp xếp mảng lớn và giải mã ảnh nặng; `Dispatchers.Default` cho cập nhật trực tiếp TextView trên màn hình',
    ],
    correctIndex: 0,
    hint: 'Hãy đối chiếu cấu trúc thread pool: pool co giãn lớn (64+ luồng) phù hợp tác vụ I/O ngồi chờ, còn pool theo số nhân CPU phù hợp tác vụ CPU-bound.',
    explanation:
      'Ba Dispatcher chuẩn có kích thước thread pool tối ưu cho từng mục đích: `Dispatchers.Main` gắn với UI Thread; `Dispatchers.Default` có số luồng xấp xỉ số lõi CPU để chạy tác vụ nặng CPU (sắp xếp, parse JSON lớn, xử lý ảnh) nhằm tránh dư thừa context switching; `Dispatchers.IO` có pool co giãn lớn (tối thiểu 64 luồng) chuyên cho tác vụ chờ I/O mạng, đĩa và cơ sở dữ liệu.',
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
      'Xấp xỉ 2.7 giây vì các khối `async` bên trong cùng một `coroutineScope` vẫn bắt buộc chạy nối tiếp nhau',
      'Xấp xỉ 1.2 giây vì `coroutineScope` sẽ trả kết quả ngay khi tác vụ `async` đầu tiên hoàn thành trước',
      'Xấp xỉ 1.5 giây vì cả hai `async` khởi chạy đồng thời trước khi gọi `await()` chờ kết quả',
      'Xấp xỉ 3.0 giây vì lời gọi `await()` thứ hai buộc phải đợi và khởi chạy lại khối `fetchOrders()` từ đầu',
    ],
    correctIndex: 2,
    hint: 'Khi cả hai khối `async` đều được khởi tạo trước lúc gặp bất kỳ `await()` nào, tổng thời gian bằng tổng (`T1 + T2`) hay giá trị lớn nhất (`max(T1, T2)`)?',
    explanation:
      'Vì cả hai builder `async` (với chế độ mặc định `CoroutineStart.DEFAULT`) đều bắt đầu thực thi ngay trước khi gặp `await()`, `fetchUser()` và `fetchOrders()` chạy đồng thời. `Dashboard` cần chờ cả hai xong nên tổng thời gian xấp xỉ `max(1.2s, 1.5s) ≈ 1.5s`, thay vì 2.7s khi chạy nối tiếp, và `await()` chỉ đọc kết quả đã hoàn tất chứ không chạy lại từ đầu.',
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
      'Đoạn mã gây lỗi biên dịch vì trong cùng một khối `coroutineScope` không được phép gọi hai lệnh `await()` liên tiếp',
      'Đoạn mã dễ gây Deadlock vì hai đối tượng `Deferred` cùng chia sẻ chung một Dispatcher và chờ hoàn tất lẫn nhau',
      'Khối `loadWeather()` chỉ được thực thi nếu `loadNews()` ném ngoại lệ, còn thành công thì bỏ qua và trả kết quả rỗng',
      'Gọi `.await()` ngay sau mỗi `async` khiến hai tác vụ chạy tuần tự (~2.0s thay vì ~1.0s), làm mất tác dụng đồng thời',
    ],
    correctIndex: 3,
    hint: 'Hãy lần theo thứ tự thực thi từng dòng: dòng 2 có tạm dừng đợi `loadNews()` hoàn thành xong hẳn rồi mới bước xuống dòng 3 khởi tạo `async` thứ hai không?',
    explanation:
      'Khi viết `async { loadNews() }.await()`, coroutine hiện tại lập tức tạm dừng chờ `loadNews()` xong hoàn toàn (1.0s) rồi mới chạy tới dòng tạo `async { loadWeather() }` (thêm 1.0s). Tổng thời gian thành ~2.0s tuần tự kèm chi phí thừa của đối tượng `Deferred`, không gây lỗi biên dịch hay Deadlock; để chạy đồng thời phải tạo cả hai biến `Deferred` trước rồi mới gọi `.await()`.',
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
      'Vì `GlobalScope` chỉ cho phép chạy tối đa một coroutine tại một thời điểm nên làm nghẽn toàn bộ tác vụ mạng của app',
      'Vì `GlobalScope` mặc định gắn với `Dispatchers.Main` và bỏ qua `withContext`, khiến mọi tác vụ nặng đều dễ gây ANR',
      'Vì `GlobalScope` sống theo toàn bộ tiến trình app nên không tự hủy khi đóng màn hình/ViewModel, gây Memory Leak và tốn pin',
      'Vì `GlobalScope` không hỗ trợ bắt ngoại lệ bằng `try-catch` nên luôn buộc đóng tiến trình ứng dụng ngay khi gặp lỗi mạng tạm thời',
    ],
    correctIndex: 2,
    hint: 'Theo nguyên tắc Structured Concurrency, điều gì xảy ra với một coroutine chạy nền nếu người dùng thoát màn hình nhưng scope chứa nó sống suốt vòng đời app?',
    explanation:
      'Structured Concurrency yêu cầu mọi coroutine phải gắn với một `CoroutineScope` có vòng đời rõ ràng: `viewModelScope` tự hủy trong `onCleared()`, còn `lifecycleScope` tự hủy khi Lifecycle bị `DESTROYED`. Ngược lại, `GlobalScope` không tự hủy theo màn hình nên tác vụ thừa tiếp tục chạy ngầm, giữ tham chiếu gây Memory Leak, hao pin và dễ crash khi cập nhật UI đã hủy. `GlobalScope` vẫn chạy song song nhiều coroutine trên `Dispatchers.Default` và dùng `try-catch` bình thường.',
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
      'Khi nhiều luồng cùng truy cập và ghi đổi dữ liệu chia sẻ không đồng bộ hóa, làm kết quả phụ thuộc thứ tự định thời ngẫu nhiên',
      'Khi hai luồng giữ khóa tài nguyên của nhau theo vòng tròn khiến cả hai bị chặn đứng vĩnh viễn không thể tiến tiếp',
      'Khi hệ điều hành thu hồi tiến trình đang chạy ở nền để giải phóng RAM làm mất trạng thái tạm thời của ViewModel',
      'Khi một yêu cầu mạng phản hồi chậm hơn yêu cầu gửi sau đó nhưng cả hai chỉ đọc dữ liệu bất biến từ cùng vùng nhớ',
    ],
    correctIndex: 0,
    hint: 'Hãy phân biệt Race Condition với Deadlock: hiện tượng nào nảy sinh khi nhiều luồng đồng thời đọc-sửa-ghi cùng một trạng thái chia sẻ mà thiếu cơ chế khóa?',
    explanation:
      'Race Condition xảy ra khi nhiều luồng cùng đọc và ghi đổi một vùng nhớ chia sẻ mà không đồng bộ hóa (như hai luồng cùng gọi `counter++` thiếu `Mutex`, `synchronized` hoặc `AtomicInteger`), dẫn đến mất lượt cập nhật và kết quả sai lệch ngẫu nhiên tùy lịch CPU. Chờ đợi khóa vòng tròn là Deadlock, còn đọc song song dữ liệu bất biến (immutable) là hoàn toàn an toàn đa luồng.',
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
      'Luồng A và Luồng B cùng tăng một biến đếm dùng chung không có khóa đồng bộ khiến giá trị cuối bị sai lệch',
      'Luồng A giữ Khóa 1 chờ Khóa 2, còn Luồng B giữ Khóa 2 chờ Khóa 1, làm cả hai bị chặn vĩnh viễn',
      'Luồng A bị hệ điều hành hạ mức ưu tiên CPU quá lâu so với các luồng khác khiến tác vụ không bao giờ được chạy',
      'Luồng A bị hủy chủ động bằng `job.cancel()` trong lúc đang chờ phản hồi mạng và ném ngoại lệ `CancellationException`',
    ],
    correctIndex: 1,
    hint: 'Hãy phân biệt trạng thái chờ đợi khóa vòng tròn vô hạn (Deadlock) với tranh chấp biến chia sẻ (Race Condition) và đói tài nguyên CPU (Starvation).',
    explanation:
      'Deadlock xảy ra khi có sự chờ đợi vòng tròn (circular wait): Luồng A giữ Khóa 1 và chờ lấy Khóa 2, đồng thời Luồng B giữ Khóa 2 và chờ lấy Khóa 1, khiến cả hai bị chặn vô hạn (nếu có Main Thread sẽ lập tức gây ANR). Cùng tăng biến chia sẻ không khóa là Race Condition, bị hạ ưu tiên lâu không được chạy là Starvation, còn `job.cancel()` là cơ chế hủy chủ động bình thường.',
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
      'Gọi `viewModelScope.launch` trên Main Thread rồi đẩy truy vấn cơ sở dữ liệu vào bên trong `withContext(Dispatchers.IO)`',
      'Cập nhật `MutableStateFlow` bằng một đối tượng `UiState` bất biến gọn nhẹ đã chuẩn bị sẵn để vẽ lại giao diện',
      'Khởi tạo `OneTimeWorkRequest` gọn nhẹ rồi xếp hàng thực thi nền thông qua `WorkManager.getInstance(context).enqueue()`',
      'Gọi `SharedPreferences.Editor.commit()`, giải mã Bitmap lớn hoặc bật `allowMainThreadQueries()` truy vấn Room nặng',
    ],
    correctIndex: 3,
    hint: 'Hãy tìm nhóm thao tác thực sự thực hiện I/O đĩa đồng bộ hoặc giải mã nặng trực tiếp trên UI Thread thay vì chỉ điều phối công việc sang luồng nền.',
    explanation:
      'ANR không chỉ đến từ gọi HTTP mà còn từ mọi thao tác I/O đĩa đồng bộ hoặc xử lý nặng trên Main Thread: `commit()` chặn luồng chờ ghi XML xong, giải mã ảnh Bitmap độ phân giải cao tiêu tốn nhiều trăm mili-giây CPU, và `allowMainThreadQueries()` tháo bỏ lớp bảo vệ của Room khiến truy vấn lớn làm đóng băng giao diện. Ngược lại, dùng `withContext(Dispatchers.IO)`, gán `UiState` nhỏ hay gọi `enqueue()` đều an toàn.',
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
      'Hệ thống chỉ chạy Worker khi có mạng không tính phí (như Wi-Fi) và pin không yếu; nếu chưa đạt sẽ tự hoãn đến khi thỏa mãn',
      'Nếu lúc gọi `enqueue()` thiết bị đang dùng 4G hoặc pin yếu, WorkManager sẽ hủy vĩnh viễn yêu cầu và trả trạng thái thất bại',
      'WorkManager vẫn chạy Worker ngay trên mạng 4G nhưng tự hạ tốc độ băng thông tải lên mức thấp nhất để tránh hao pin nhanh',
      'Worker được ưu tiên chạy ngay trên luồng nền mà bỏ qua Doze Mode rồi mới kiểm tra điều kiện Wi-Fi ở lần thực thi kế tiếp',
    ],
    correctIndex: 0,
    hint: '`NetworkType.UNMETERED` biểu thị loại mạng nào, và khi điều kiện `Constraints` chưa thỏa mãn tại thời điểm `enqueue()`, WorkManager hoãn hay hủy tác vụ?',
    explanation:
      'Đối tượng `Constraints` khai báo điều kiện tiên quyết để OS Scheduler quyết định thời điểm chạy `Worker`. Với `NetworkType.UNMETERED` (mạng không tính lưu lượng như Wi-Fi) và `setRequiresBatteryNotLow(true)`, WorkManager sẽ tự động trì hoãn công việc khi chưa đủ điều kiện và kích hoạt khi thỏa mãn cả hai (hoặc tạm dừng nếu mất điều kiện giữa chừng), chứ không hủy vĩnh viễn hay chạy trên 4G.',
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
      'WorkManager gọi lại `doWork()` ngay lập tức trong vòng lặp liên tục không có độ trễ cho tới khi kết nối mạng phục hồi',
      'WorkManager đánh dấu công việc thất bại vĩnh viễn và tự động hủy bỏ mọi Worker nối tiếp trong cùng chuỗi phụ thuộc',
      'WorkManager tự lên lịch chạy lại sau độ trễ theo chính sách Backoff (mặc định Exponential Backoff)',
      'WorkManager ném ngược ngoại lệ `IOException` về Main Thread để màn hình đang mở bắt lỗi và hiển thị thông báo',
    ],
    correctIndex: 2,
    hint: 'Trong ba trạng thái trả về (`success`, `failure`, `retry`) của WorkManager, `Result.retry()` kết hợp với chính sách giãn thời gian nào cho lỗi tạm thời?',
    explanation:
      'Trong WorkManager, `Result.success()` báo hoàn tất, `Result.failure()` báo thất bại vĩnh viễn (và dừng các Worker phụ thuộc sau nó), còn `Result.retry()` yêu cầu WorkManager lên lịch chạy lại sau một khoảng trễ theo `BackoffPolicy` (mặc định là Exponential Backoff — giãn dần theo hàm mũ để tránh dội request liên tục). Nhờ kế thừa `CoroutineWorker`, `doWork()` chạy bất đồng bộ mà không ném ngoại lệ ra Main Thread.',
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
      '`PeriodicWorkRequest` hỗ trợ chu kỳ lặp ngắn nhất từ 1 phút trở lên để phù hợp với các ứng dụng cập nhật vị trí định kỳ',
      '`OneTimeWorkRequest` chỉ nhận dữ liệu đầu vào đơn giản và không hỗ trợ gắn `Constraints` về mạng hoặc trạng thái sạc pin',
      '`PeriodicWorkRequest` có thể nối chuỗi trực tiếp với các Worker phụ thuộc qua `beginWith().then()` giống `OneTimeWorkRequest`',
      '`OneTimeWorkRequest` chạy một lần và nối chuỗi được; `PeriodicWorkRequest` lặp định kỳ tối thiểu 15 phút, không nối chuỗi',
    ],
    correctIndex: 3,
    hint: 'Để tiết kiệm pin tương đồng với `JobScheduler`, Android giới hạn khoảng lặp nhỏ nhất của `PeriodicWorkRequest` là bao nhiêu phút và loại nào hỗ trợ nối chuỗi?',
    explanation:
      'Để bảo vệ pin thiết bị, Android quy định chu kỳ lặp nhỏ nhất của `PeriodicWorkRequest` là `MIN_PERIODIC_INTERVAL_MILLIS` (15 phút, tương tự `JobScheduler`) và không hỗ trợ nối chuỗi trực tiếp (`beginWith().then()` chỉ nhận `OneTimeWorkRequest`). Cả hai loại yêu cầu đều hỗ trợ đầy đủ `Constraints` và truyền `Data` đầu vào.',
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
      'Hệ điều hành xóa sạch toàn bộ hàng đợi WorkManager của các ứng dụng ít mở và buộc người dùng mở lại app để đăng ký lại từ đầu',
      'Hệ điều hành hạn chế mạng nền, hoãn tác vụ lập lịch thường và gom chạy trong các cửa sổ bảo trì định kỳ để tiết kiệm pin',
      'Hệ điều hành chỉ hạ xung nhịp GPU nhưng vẫn giữ mở kết nối mạng nền và cho phép wake lock đánh thức CPU như bình thường',
      'Doze Mode chỉ kích hoạt khi pin xuống dưới 15% kèm chế độ Tiết kiệm pin, không kích hoạt khi máy đầy pin nhưng đứng yên',
    ],
    correctIndex: 1,
    hint: 'Khi máy tắt màn hình, không sạc và đứng yên lâu, Android xử lý truy cập mạng nền và các job thông thường như thế nào qua các "maintenance windows"?',
    explanation:
      'Khi thiết bị không sạc, tắt màn hình và bất động một khoảng thời gian (kể cả khi pin đang đầy), Android kích hoạt Doze Mode: tạm ngưng mạng nền, bỏ qua wake lock và hoãn các job/alarm thông thường để xả gom trong các "cửa sổ bảo trì" (maintenance windows) giãn dần theo thời gian. App Standby Buckets phân mức hạn chế theo tần suất sử dụng nhưng không xóa sạch hàng đợi WorkManager của ứng dụng.',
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
      'Vì hủy coroutine mang tính hợp tác (cooperative); vòng lặp cần kiểm tra `isActive` hoặc gọi `ensureActive()` / `yield()`',
      'Vì `job.cancel()` chỉ hủy được coroutine chạy trên `Dispatchers.Main` hoặc `IO`, còn `Dispatchers.Default` mặc định chặn hủy',
      'Vì Kotlin Coroutines không thể dừng vòng lặp `while`; bắt buộc phải giữ tham chiếu luồng nền và gọi `Thread.interrupt()`',
      'Vì mọi vòng lặp tính toán nặng tự tách khỏi scope cha sang `GlobalScope`, nên phải bọc thêm `withTimeout()` bên ngoài scope',
    ],
    correctIndex: 0,
    hint: 'Gọi `job.cancel()` chỉ đổi trạng thái của Job sang Cancelling chứ không ép dừng cưỡng bức CPU; vòng lặp tính toán cần tự kiểm tra điều kiện nào?',
    explanation:
      'Hủy trong Kotlin Coroutines là cơ chế hợp tác (Cooperative Cancellation): `job.cancel()` chỉ chuyển trạng thái Job sang Cancelling. Các hàm suspend chuẩn (như `delay`, `yield`) tự kiểm tra trạng thái này và ném `CancellationException`, nhưng vòng lặp thuần CPU không gọi hàm suspend sẽ tiếp tục chạy hết nếu không tự kiểm tra `while (isActive)` hoặc gọi `ensureActive()` / `yield()`. Cơ chế này áp dụng như nhau trên mọi Dispatcher và không liên quan đến `GlobalScope`.',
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
      'Hàm `api.fetchFeed()` sẽ không thể tạm dừng đúng cách vì khối `try-catch` cản trở cơ chế tạo Continuation của Kotlin',
      'Khối `catch (e: Exception)` không bắt được ngoại lệ kiểm tra như `IOException` nên ứng dụng vẫn crash khi mất mạng',
      'Khối `catch (e: Exception)` vô tình nuốt `CancellationException`, phá vỡ hủy có cấu trúc làm dòng `analytics.track` vẫn chạy tiếp',
      'Khi gặp `CancellationException`, khối `catch` tự động khôi phục trạng thái Active của Job và gọi lại `api.fetchFeed()`',
    ],
    correctIndex: 2,
    hint: 'Kotlin Coroutines dùng lớp ngoại lệ đặc biệt nào để truyền tín hiệu hủy dọc cây coroutine, và lớp ngoại lệ đó có kế thừa từ `Exception` không?',
    explanation:
      'Kotlin Coroutines dùng `CancellationException` (lớp con của `IllegalStateException` -> `Exception`) để truyền tín hiệu hủy có cấu trúc. Bắt `catch (e: Exception)` quá rộng mà không rethrow (`if (e is CancellationException) throw e`) sẽ nuốt mất tín hiệu hủy, khiến mã phía sau khối `catch` như `analytics.track(...)` vẫn chạy dù màn hình đã bị hủy. Khối `try-catch` hoàn toàn tương thích với hàm `suspend`, bắt được `IOException` và không tự khôi phục trạng thái Job.',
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
      'Vì `coroutineScope` chỉ cho phép chạy tuần tự từng lệnh `suspend`, chỉ `supervisorScope` mới chạy song song hai khối `async`',
      'Vì trong `coroutineScope`, lỗi ở `fetchBannerAd()` sẽ hủy luôn `fetchFeed()`; còn `supervisorScope` cô lập lỗi từng tác vụ con',
      'Vì `supervisorScope` tự động nuốt mọi ngoại lệ phát sinh ở cả `fetchFeed()` lẫn `fetchBannerAd()` mà không cần khối `try-catch`',
      'Vì `supervisorScope` chạy hai tác vụ trên hai tiến trình tách biệt nên `fetchBannerAd()` không ảnh hưởng bộ nhớ của `fetchFeed()`',
    ],
    correctIndex: 1,
    hint: 'So sánh quy tắc lan truyền lỗi giữa `coroutineScope` (`Job`) và `supervisorScope` (`SupervisorJob`): khi một coroutine con lỗi, coroutine anh em sẽ ra sao?',
    explanation:
      'Trong `coroutineScope` chuẩn, thất bại của một coroutine con sẽ lập tức lan lên cha và hủy mọi coroutine anh em còn lại (fail-fast). Với hai khối UI độc lập mà lỗi ở khung quảng cáo không nên hủy bảng tin chính, `supervisorScope` (dùng `SupervisorJob`) cô lập lỗi để `fetchFeed()` vẫn chạy xong và chỉ bắt lỗi cục bộ tại `adDeferred.await()`. Cả hai scope đều chạy song song trong cùng tiến trình và `supervisorScope` không tự nuốt ngoại lệ nếu không có `try-catch`.',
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
      'Cách viết hợp lệ vì `withContext(Dispatchers.IO)` đã đẩy tác vụ tải 7 giây sang luồng nền nên Main Thread vẫn vẽ 60fps',
      'Đoạn mã gây lỗi biên dịch vì Kotlin cấm gọi hàm `withContext(Dispatchers.IO)` bên trong phạm vi của `runBlocking`',
      '`runBlocking` tự động áp dụng ngưỡng timeout 5 giây của Android nên tác vụ tải báo cáo sẽ tự hủy trước khi gây ANR',
      'Sai lầm: `runBlocking` chặn cứng Main Thread suốt 7 giây chờ `Dispatchers.IO` hoàn thành, gây treo UI và ANR',
    ],
    correctIndex: 3,
    hint: 'Dù hàm tải mạng thực sự chạy trên luồng thuộc `Dispatchers.IO`, hãy chú ý bản chất "Blocking" của chính hàm `runBlocking` đối với luồng gọi nó là Main Thread.',
    explanation:
      'Mặc dù `api.downloadLargeReport()` thực sự thực thi trên luồng thuộc `Dispatchers.IO`, bản thân hàm `runBlocking { ... }` lại được thiết kế để khóa cứng (block) luồng gọi nó — ở đây chính là Main Thread — cho đến khi toàn bộ khối bên trong xong. Do đó Main Thread bị đứng yên suốt 7 giây, gây treo giao diện và ANR (`runBlocking` không có timeout 5 giây tự động và cũng không gây lỗi biên dịch). Cần thay bằng `lifecycleScope.launch` hoặc `viewModelScope.launch`.',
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
      '(1) Kotlin Coroutines với `viewModelScope`; (2) Foreground Service kèm thông báo liên tục; (3) WorkManager với `NetworkType.UNMETERED`',
      '(1) WorkManager `OneTimeWorkRequest`; (2) `GlobalScope.launch` trên `Dispatchers.IO`; (3) `AlarmManager` chạy lặp định kỳ',
      '(1) Foreground Service ngắn hạn; (2) `PeriodicWorkRequest` chạy mỗi 15 phút; (3) `BroadcastReceiver` lắng nghe đổi trạng thái Wi-Fi',
      '(1) `ExecutorService` tĩnh trong lớp Application; (2) `CoroutineWorker` ưu tiên cao; (3) `IntentService` chạy ngầm dưới nền',
    ],
    correctIndex: 0,
    hint: 'Hãy ánh xạ từng yêu cầu vào ba nhóm công việc nền chuẩn của Android: Immediate (gắn UI), Long-running user-visible (có thông báo), và Deferrable persistent.',
    explanation:
      'Android phân loại công việc nền theo 3 nhóm rõ ràng: (1) Tác vụ tức thời gắn màn hình đang mở -> Coroutines với `viewModelScope` để tự hủy khi rời màn hình; (2) Tác vụ dài hạn người dùng nhận thức rõ và không thể trì hoãn như phát nhạc -> Foreground Service kèm Notification minh bạch; (3) Tác vụ bền vững, có thể trì hoãn qua lần đóng app và cần điều kiện Wi-Fi -> Jetpack WorkManager với `NetworkType.UNMETERED`. Dùng `GlobalScope`, `AlarmManager` hay `IntentService` (đã deprecated) đều sai mục đích.',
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
      'Gọi `WorkManager.cancelAllWork()` mỗi lần vào `onCreate()` để xóa sạch mọi tác vụ đang chờ của toàn ứng dụng trước khi xếp lại',
      'Gắn cùng một chuỗi `addTag("sync")` vào request vì WorkManager tự động loại bỏ các yêu cầu trùng tag đang chờ trong hàng đợi',
      'Dùng `enqueueUniqueWork()` hoặc `enqueueUniquePeriodicWork()` kèm tên duy nhất và chính sách `KEEP`, `UPDATE` hoặc `REPLACE`',
      'Lưu cờ `isScheduled` vào biến tĩnh trên lớp Application để bỏ qua lệnh `enqueue()` ở những lần mở màn hình kế tiếp sau đó',
    ],
    correctIndex: 2,
    hint: '`enqueue()` thông thường luôn sinh UUID mới ở mỗi lần gọi; WorkManager có cặp hàm nào gắn tên định danh duy nhất kèm `ExistingWorkPolicy` để chống trùng lặp?',
    explanation:
      'Mỗi lần gọi `enqueue()` đều tạo một yêu cầu mới mang UUID riêng, và `addTag()` chỉ dùng để gắn nhãn nhóm/truy vấn chứ không chống trùng lặp. `enqueueUniqueWork()` / `enqueueUniquePeriodicWork()` kèm tên duy nhất và `ExistingWorkPolicy` / `ExistingPeriodicWorkPolicy` (`KEEP`, `UPDATE`, `REPLACE`) bảo đảm chỉ một bản lịch đồng bộ tồn tại mà không ảnh hưởng các Worker khác (như `cancelAllWork()`) và vẫn bền vững qua lần tắt app (khác biến tĩnh trên RAM).',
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
      'Các đối tượng Thread mới tạo trong Adapter tự động xếp hàng chạy tuần tự trên Main Thread nên tốc độ tải ảnh bị chậm lại',
      'Hệ điều hành Android giới hạn mỗi Activity chỉ chạy song song tối đa 4 OS Thread, khiến các ảnh từ thứ 5 trở đi bị bỏ qua',
      'Luồng `Thread` thuần không dùng được bộ nhớ đệm HTTP của OkHttp khiến mỗi lần cuộn qua lại đều phải tải lại ảnh từ đầu',
      'Tốn lớn bộ nhớ stack cho hàng trăm OS Thread, tăng vọt chi phí chuyển đổi ngữ cảnh CPU, làm giật UI và dễ `OutOfMemoryError`',
    ],
    correctIndex: 3,
    hint: 'Mỗi OS Thread đều cần cấp phát vùng nhớ stack riêng và phải tranh giành vài nhân CPU; điều gì xảy ra với RAM và độ mượt UI khi sinh hàng trăm luồng một lúc?',
    explanation:
      'Mô hình thread-per-task rất tốn kém trên thiết bị di động: mỗi OS Thread chiếm bộ nhớ native stack đáng kể, việc tạo/hủy liên tục và hàng trăm luồng tranh giành vài nhân CPU làm bùng nổ context switching khiến Main Thread bị đói CPU (giật UI) và dễ gây `OutOfMemoryError`. Android không tự gộp `Thread` về Main Thread, không giới hạn cứng 4 luồng và cũng không vô hiệu hóa cache OkHttp; giải pháp chuẩn là tái sử dụng luồng qua Thread Pool hoặc `Dispatchers.IO`.',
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
      'Hệ điều hành Android luôn kích hoạt ANR nếu bất kỳ Worker Thread nào chạy liên tục quá 5 giây dù Main Thread hoàn toàn rảnh',
      'Tranh chấp khóa (Lock Contention): Worker Thread giữ khóa đồng bộ quá lâu trong khi Main Thread cần đúng khóa đó cho thao tác đọc ngắn',
      'Bộ thu gom rác Garbage Collector bị khóa cứng không thể giải phóng bộ nhớ mỗi khi có Worker Thread đang chạy truy vấn SQLite',
      'Khi Worker Thread dùng `Dispatchers.IO`, Android tự động tạm dừng chu kỳ vẽ của Main Thread để ưu tiên băng thông bộ nhớ flash',
    ],
    correctIndex: 1,
    hint: 'Ngay cả khi tác vụ nặng đã nằm trên Worker Thread, điều gì vẫn có thể khiến Main Thread bị chặn quá 5 giây nếu cả hai cùng truy cập qua một khóa đồng bộ chung?',
    explanation:
      'Đây là nguyên nhân ANR gián tiếp phổ biến nhất trong sản xuất (Lock Contention / Priority Inversion): dù tác vụ nặng đã ở Worker Thread, nhưng nếu Worker Thread giữ một khóa đồng bộ (`synchronized`, `ReentrantLock` hoặc khóa ghi giao dịch SQLite) trong nhiều giây trong khi Main Thread gọi một hàm ngắn đi qua chính khóa đó, Main Thread sẽ bị treo chờ vượt quá 5 giây và gây ANR. Worker Thread chạy quá 5 giây mà không cản trở Main Thread sẽ không bao giờ tự kích hoạt ANR.',
    theory:
      'Chuyển việc nặng sang Worker Thread chưa đủ để loại bỏ ANR nếu vẫn tồn tại tranh chấp khóa (Lock Contention) khiến Main Thread phải chờ khóa đang bị Worker Thread nắm giữ quá lâu.',
    examTip:
      'ANR vẫn xảy ra dù việc nặng đã chạy ở Worker Thread -> nghi ngờ ngay Lock Contention (Main Thread phải chờ khóa mà Worker Thread đang giữ).',
  },
];
