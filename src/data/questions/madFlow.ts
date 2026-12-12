import type { RawQuestion } from '../../types/quiz';

export const MAD_FLOW_QUESTIONS: readonly RawQuestion[] = [
  {
    id: 'MAD-FLOW-01',
    topicId: 'MAD-FLOW',
    difficulty: 'easy',
    keywords: ['Lifecycle', 'Foreground'],
    question:
      'Khi người dùng mở một Activity mới lần đầu tiên trên Android cho đến lúc có thể chạm tương tác trực tiếp trên màn hình, chuỗi callback vòng đời nào được gọi theo đúng thứ tự?',
    options: [
      'onStart() -> onCreate() -> onResume()',
      'onCreate() -> onResume() -> onStart()',
      'onCreate() -> onStart() -> onResume()',
      'onRestart() -> onCreate() -> onResume()',
    ],
    correctIndex: 2,
    explanation:
      'Khi khởi tạo Activity lần đầu, hệ thống gọi onCreate() để nạp layout và khởi tạo thành phần cơ bản, tiếp theo là onStart() khi Activity bắt đầu hiển thị với người dùng, và cuối cùng onResume() khi Activity ở trạng thái Foreground nhận tương tác. Các phương án khác đảo sai thứ tự hoặc gọi nhầm onRestart() (chỉ chạy khi quay lại từ trạng thái Stopped).',
    theory:
      'Chuỗi khởi chạy chuẩn của Android Activity là onCreate() -> onStart() -> onResume(), đưa màn hình từ khởi tạo sang hiển thị và sẵn sàng tương tác ở Foreground.',
    examTip:
      'Nhớ bộ ba khởi đầu "Create - Start - Resume" (C-S-R): tạo khung, hiện lên màn hình, rồi mới nhận tương tác.',
  },
  {
    id: 'MAD-FLOW-02',
    topicId: 'MAD-FLOW',
    difficulty: 'easy',
    keywords: ['Lifecycle', 'Background'],
    question:
      'Khi người dùng nhấn nút Home để thoát ra màn hình chính (ứng dụng chạy xuống nền — Background), cặp callback vòng đời nào của Activity hiện tại sẽ được gọi ngay sau đó?',
    options: [
      'onPause() sau đó đến onStop()',
      'onStop() sau đó đến onDestroy()',
      'onPause() sau đó đến onDestroy()',
      'onRestart() sau đó đến onStop()',
    ],
    correctIndex: 0,
    explanation:
      'Khi nhấn nút Home, Activity mất tiêu điểm tương tác nên gọi onPause(), sau đó không còn hiển thị trên màn hình nên hệ thống gọi tiếp onStop(). Hệ điều hành không lập tức gọi onDestroy() mà giữ Activity trong bộ nhớ để người dùng có thể quay lại nhanh hơn trừ khi bị thu hồi tài nguyên.',
    theory:
      'Chuyển ứng dụng sang Background kích hoạt onPause() -> onStop(); Activity chuyển sang trạng thái Stopped nhưng tiến trình vẫn có thể tồn tại trong RAM.',
    examTip:
      'Nhấn Home KHÔNG gọi onDestroy() ngay lập tức — chỉ khi Activity kết thúc (gọi finish() hoặc nhấn Back ở màn hình con; từ Android 12+ nhấn Back ở root Activity cũng đưa ứng dụng xuống nền) mới đi tới onDestroy().',
  },
  {
    id: 'MAD-FLOW-03',
    topicId: 'MAD-FLOW',
    difficulty: 'easy',
    keywords: ['Foreground', 'Background'],
    question:
      'Điểm khác biệt cốt lõi giữa trạng thái Foreground và Background của một ứng dụng di động là gì?',
    options: [
      'Ở Foreground ứng dụng bị giới hạn truy cập mạng, còn ở Background ứng dụng được dùng toàn bộ CPU',
      'Ở Foreground ứng dụng không thể lưu dữ liệu xuống bộ nhớ, còn ở Background mới được phép ghi file',
      'Ở Foreground ứng dụng luôn bị hệ điều hành ưu tiên thu hồi RAM trước so với ứng dụng ở Background',
      'Ở Foreground ứng dụng hiển thị và tương tác trực tiếp với người dùng, còn ở Background ứng dụng không hiển thị và bị giới hạn tài nguyên',
    ],
    correctIndex: 3,
    explanation:
      'Ứng dụng ở Foreground đang nằm trên màn hình để người dùng nhìn thấy và thao tác trực tiếp, được hệ điều hành cấp mức ưu tiên cao nhất. Ngược lại, ứng dụng ở Background không hiển thị nên Android/iOS áp đặt nhiều hạn chế về CPU, mạng và cảm biến để tiết kiệm pin và dễ bị thu hồi bộ nhớ khi thiếu RAM.',
    theory:
      'Foreground đại diện cho trải nghiệm tương tác tích cực có ưu tiên hệ thống cao, còn Background bị siết chặt tài nguyên và có nguy cơ bị hệ điều hành chấm dứt bất cứ lúc nào.',
    examTip:
      'Gắn Foreground = đang hiện trước mặt người dùng (ưu tiên cao); Background = chạy ẩn phía sau (bị giới hạn pin & RAM).',
  },
  {
    id: 'MAD-FLOW-04',
    topicId: 'MAD-FLOW',
    difficulty: 'easy',
    keywords: ['Configuration Change', 'Lifecycle'],
    question:
      'Tình huống nào sau đây được hệ điều hành Android xem là một Configuration Change (thay đổi cấu hình)?',
    options: [
      'Người dùng nhấn vào một nút để mở màn hình chi tiết sản phẩm trong cùng ứng dụng',
      'Người dùng xoay thiết bị từ màn hình dọc sang ngang hoặc đổi ngôn ngữ hệ thống',
      'Ứng dụng gọi API REST thành công và cập nhật lại danh sách bài viết mới trên màn hình',
      'Người dùng khóa màn hình bằng nút nguồn rồi mở khóa lại sau vài giây',
    ],
    correctIndex: 1,
    explanation:
      'Configuration Change xảy ra khi cấu hình thiết bị ảnh hưởng đến tài nguyên giao diện thay đổi như xoay màn hình (orientation), đổi kích thước cửa sổ split-screen, đổi ngôn ngữ (locale), cỡ chữ hay chế độ Dark Mode. Mở màn hình mới, gọi API hay tắt mở màn hình không làm thay đổi bộ tài nguyên cấu hình.',
    theory:
      'Configuration Change là các thay đổi ở cấp thiết bị/môi trường (xoay máy, ngôn ngữ, kích thước cửa sổ, chế độ sáng/tối) đòi hỏi ứng dụng nạp lại resource phù hợp.',
    examTip:
      'Nhắc tới Configuration Change trong đề thi, nghĩ ngay đến: xoay màn hình, đổi ngôn ngữ, Dark Mode và chia đôi màn hình.',
  },
  {
    id: 'MAD-FLOW-05',
    topicId: 'MAD-FLOW',
    difficulty: 'easy',
    keywords: ['Configuration Change', 'Lifecycle'],
    question:
      'Theo cơ chế mặc định của Android, điều gì xảy ra với một Activity đang hiển thị khi có Configuration Change (ví dụ xoay ngang thiết bị)?',
    options: [
      'Hệ thống hủy Activity hiện tại (onDestroy) và khởi tạo lại một thực thể Activity mới (onCreate)',
      'Hệ thống chỉ gọi lại hàm onResume() mà giữ nguyên toàn bộ biến thành viên của Activity',
      'Hệ thống đóng hoàn toàn ứng dụng và đưa người dùng trở về màn hình Home của thiết bị',
      'Hệ thống tự động sao chép tất cả biến cục bộ trong Activity sang bộ nhớ đĩa mà không cần cấu hình',
    ],
    correctIndex: 0,
    explanation:
      'Mặc định, Android hủy hoàn toàn Activity cũ (onPause -> onStop -> onDestroy) rồi tạo lại thực thể mới (onCreate -> onStart -> onResume) để hệ thống tự động nạp tài nguyên thay thế phù hợp như layout-land hoặc values-vi. Do đó mọi biến chỉ lưu trực tiếp trong Activity sẽ bị mất nếu không có cơ chế giữ trạng thái.',
    theory:
      'Android mặc định hủy và tái tạo Activity khi xảy ra Configuration Change nhằm đảm bảo giao diện được nạp đúng tài nguyên (layout, chuỗi, kích thước) cho cấu hình mới.',
    examTip:
      'Xoay máy = Activity bị Destroy rồi Create lại; mọi biến lưu trần trong Activity sẽ bị reset về giá trị ban đầu.',
  },
  {
    id: 'MAD-FLOW-06',
    topicId: 'MAD-FLOW',
    difficulty: 'easy',
    keywords: ['ViewModel', 'State Management', 'Configuration Change'],
    question:
      'Vai trò chính của Jetpack ViewModel trong kiến trúc ứng dụng Android là gì?',
    options: [
      'Lưu trữ vĩnh viễn dữ liệu ứng dụng vào cơ sở dữ liệu SQLite ngay cả khi gỡ cài đặt ứng dụng',
      'Thay thế hoàn toàn lớp Activity và chịu trách nhiệm vẽ trực tiếp các thành phần giao diện XML',
      'Lưu giữ trạng thái UI và logic trình bày giúp dữ liệu sống sót qua các Configuration Change như xoay màn hình',
      'Tự động đồng bộ dữ liệu giữa các thiết bị di động khác nhau thông qua dịch vụ đám mây',
    ],
    correctIndex: 2,
    explanation:
      'ViewModel được thiết kế với vòng đời dài hơn Activity/Fragment trong các đợt Configuration Change, giúp giữ nguyên dữ liệu UI đang hiển thị và tránh gọi lại API tốn kém khi người dùng xoay máy. ViewModel không thay thế cơ sở dữ liệu lâu dài (Room/SQLite) và không trực tiếp vẽ giao diện.',
    theory:
      'ViewModel là bộ chứa trạng thái nhận thức vòng đời (lifecycle-aware), tồn tại xuyên suốt Configuration Change để tách dữ liệu giao diện khỏi Activity/Fragment.',
    examTip:
      'Từ khóa vàng của ViewModel: "sống sót qua Configuration Change (xoay máy)" nhưng không phải database lâu dài.',
  },
  {
    id: 'MAD-FLOW-07',
    topicId: 'MAD-FLOW',
    difficulty: 'easy',
    keywords: ['Back Stack', 'Navigation'],
    question:
      'Cấu trúc dữ liệu Back Stack trong cơ chế điều hướng ứng dụng di động hoạt động theo nguyên tắc nào?',
    options: [
      'FIFO (First-In, First-Out) — màn hình mở đầu tiên sẽ bị đóng đầu tiên khi nhấn Back',
      'LIFO (Last-In, First-Out) — màn hình mở sau cùng nằm trên đỉnh và bị đóng trước khi nhấn Back',
      'Priority Queue — màn hình tiêu tốn nhiều bộ nhớ RAM hơn luôn bị đóng trước khi nhấn Back',
      'Hash Table — các màn hình được truy xuất ngẫu nhiên không phụ thuộc thứ tự điều hướng',
    ],
    correctIndex: 1,
    explanation:
      'Back Stack hoạt động như một ngăn xếp LIFO (Last-In, First-Out): mỗi khi điều hướng tới màn hình mới, màn hình đó được đẩy (push) lên đỉnh ngăn xếp; khi người dùng nhấn Back, màn hình trên đỉnh bị lấy ra (pop) để quay về màn hình liền trước đó. Các cấu trúc FIFO hay bảng băm không phản ánh luồng quay lại tự nhiên của người dùng.',
    theory:
      'Back Stack quản lý lịch sử các màn hình theo cấu trúc LIFO (vào sau ra trước), bảo đảm nút Back luôn đưa người dùng lùi từng bước theo đúng hành trình đã đi.',
    examTip:
      'Stack luôn là LIFO (vào sau ra trước): mở A -> B -> C thì nhấn Back sẽ thoát C về B, rồi thoát B về A.',
  },
  {
    id: 'MAD-FLOW-08',
    topicId: 'MAD-FLOW',
    difficulty: 'easy',
    keywords: ['Deep Link', 'Navigation'],
    question:
      'Trong phát triển ứng dụng di động, khái niệm Deep Link dùng để chỉ cơ chế nào sau đây?',
    options: [
      'Kỹ thuật mã hóa đường truyền HTTPS giữa ứng dụng di động và máy chủ REST API',
      'Cách liên kết nhiều file layout XML lồng nhau nhằm giảm số lượng View trên màn hình',
      'Cơ chế đồng bộ ngầm cơ sở dữ liệu cục bộ khi thiết bị vừa có kết nối mạng trở lại',
      'Một đường dẫn URI cho phép đưa người dùng đi thẳng tới một màn hình hoặc nội dung cụ thể bên trong ứng dụng',
    ],
    correctIndex: 3,
    explanation:
      'Deep Link là một URI (ví dụ myapp://product/42 hoặc https://shop.vn/product/42) cho phép người dùng từ trình duyệt, tin nhắn hoặc thông báo nhảy thẳng vào đúng màn hình đích bên trong ứng dụng thay vì luôn mở từ màn hình chủ. Ba phương án còn lại mô tả bảo mật truyền tải, tối ưu layout và đồng bộ dữ liệu offline.',
    theory:
      'Deep Link ánh xạ một địa chỉ URI trực tiếp đến một destination cụ thể trong đồ thị điều hướng, rút ngắn hành trình truy cập nội dung sâu bên trong ứng dụng.',
    examTip:
      'Deep Link = "đường dẫn đi thẳng vào sâu bên trong app" (ví dụ bấm link sản phẩm mở ngay màn hình chi tiết).',
  },
  {
    id: 'MAD-FLOW-09',
    topicId: 'MAD-FLOW',
    difficulty: 'easy',
    keywords: ['State Restoration', 'Lifecycle'],
    question:
      'Hàm callback onSaveInstanceState(outState: Bundle) trên Android được sử dụng với mục đích chính nào?',
    options: [
      'Lưu mật khẩu đăng nhập và Access Token vĩnh viễn dưới dạng mã hóa phần cứng',
      'Gửi báo cáo lỗi crash tự động về máy chủ giám sát trước khi ứng dụng bị đóng',
      'Lưu các trạng thái UI gọn nhẹ tạm thời (như chuỗi tìm kiếm, vị trí cuộn) để khôi phục khi Activity bị tái tạo',
      'Hủy toàn bộ tiến trình mạng đang chạy khi thiết bị chuyển sang chế độ máy bay',
    ],
    correctIndex: 2,
    explanation:
      'onSaveInstanceState() được hệ thống gọi trước khi Activity có khả năng bị hủy (khi xoay máy hoặc khi ứng dụng xuống nền có nguy cơ bị hệ điều hành giết tiến trình), giúp lập trình viên lưu các giá trị nhỏ vào Bundle để khôi phục lại ở onCreate() hoặc onRestoreInstanceState(). Nó không dùng để lưu bí mật bảo mật hay ghi dữ liệu lâu dài.',
    theory:
      'onSaveInstanceState() cho phép lưu trữ tức thời các dữ liệu UI nhỏ có thể tuần tự hóa vào Bundle nhằm hỗ trợ State Restoration sau Configuration Change hoặc Process Death.',
    examTip:
      'Nhớ cặp đôi State Restoration cổ điển: lưu ở onSaveInstanceState(Bundle), đọc lại ở onCreate(savedInstanceState).',
  },
  {
    id: 'MAD-FLOW-10',
    topicId: 'MAD-FLOW',
    difficulty: 'easy',
    keywords: ['Navigation', 'Back Stack'],
    question:
      'Trong Jetpack Navigation (Android), thành phần NavController đảm nhiệm vai trò gì?',
    options: [
      'Điều phối việc chuyển đổi giữa các màn hình đích trong NavGraph và tự động quản lý Back Stack',
      'Biên dịch mã nguồn Kotlin thành tệp APK/AAB trong quá trình đóng gói ứng dụng',
      'Quản lý kết nối cơ sở dữ liệu Room và thực thi các câu lệnh truy vấn SQL bất đồng bộ',
      'Đăng ký quyền truy cập cảm biến phần cứng như GPS và Camera ở thời điểm chạy',
    ],
    correctIndex: 0,
    explanation:
      'NavController là đối tượng trung tâm của Jetpack Navigation, chịu trách nhiệm thực hiện điều hướng giữa các destination được khai báo trong Navigation Graph, xử lý truyền tham số, quản lý Back Stack và hỗ trợ Deep Link. Các nhiệm vụ build, truy vấn database hay xin quyền thuộc về các thành phần hoàn toàn khác.',
    theory:
      'NavController là bộ điều phối trung tâm giúp điều hướng nhất quán theo Navigation Graph, tự động cập nhật Back Stack và tách rời logic chuyển màn hình khỏi từng Fragment/Composable.',
    examTip:
      'NavGraph = bản đồ các màn hình; NavHost = khung chứa hiển thị; NavController = người lái xe điều khiển chuyển màn hình.',
  },
  {
    id: 'MAD-FLOW-11',
    topicId: 'MAD-FLOW',
    difficulty: 'medium',
    keywords: ['Lifecycle', 'Foreground', 'Background'],
    question:
      'Quan sát đoạn mã Activity sử dụng Camera dưới đây. Khi người dùng mở một hộp thoại hệ thống che một phần màn hình hoặc chạy chế độ chia đôi màn hình (Multi-Window) và chạm sang cửa sổ kia, đoạn mã trên có điểm hạn chế hoặc hành vi nào cần lưu ý?',
    codeSnippet: `override fun onResume() {
    super.onResume()
    startCameraPreview()
}

override fun onStop() {
    super.onStop()
    releaseCamera()
}`,
    options: [
      'Camera sẽ không bao giờ khởi động được vì phải khởi tạo bắt buộc trong onCreate()',
      'Hệ thống luôn ném ngoại lệ IllegalStateException vì onStop() không được phép giải phóng phần cứng',
      'Khi ứng dụng xuống nền, onStop() không được gọi nên camera vẫn hoạt động vĩnh viễn',
      'Việc khởi động ở onResume() nhưng giải phóng ở onStop() là bất đối xứng; khi màn hình bị hộp thoại che một phần hoặc rơi vào trạng thái Paused (chỉ gọi onPause() mà chưa gọi onStop()), ứng dụng vẫn giữ khóa Camera và dễ gọi khởi động lặp khi quay lại onResume()',
    ],
    correctIndex: 3,
    explanation:
      'Nguyên tắc chuẩn của Android Lifecycle là khởi tạo và giải phóng tài nguyên theo cặp đối xứng: mở ở onResume() thì đóng ở onPause(), hoặc mở ở onStart() thì đóng ở onStop(). Với tài nguyên độc quyền như Camera, nếu chỉ giải phóng ở onStop() thì khi hộp thoại bán trong suốt che một phần màn hình hoặc Activity bị Paused trong Multi-Window (chỉ vào onPause() mà vẫn hiển thị nên chưa vào onStop()), camera vẫn bị chiếm giữ bất hợp lý và khi quay lại onResume() có thể gọi startCameraPreview() hai lần. (Trên Android 10+ Multi-Resume, cần theo dõi thêm onTopResumedActivityChanged() cho tài nguyên độc quyền như Camera.)',
    theory:
      'Luôn ghép cặp khởi tạo/giải phóng tài nguyên đối xứng theo vòng đời (onResume/onPause cho tài nguyên cần focus độc quyền, onStart/onStop cho tài nguyên hiển thị).',
    examTip:
      'Quy tắc đối xứng Lifecycle: Create <-> Destroy, Start <-> Stop, Resume <-> Pause. Thấy lệch cặp trong code là dấu hiệu lỗi!',
  },
  {
    id: 'MAD-FLOW-12',
    topicId: 'MAD-FLOW',
    difficulty: 'medium',
    keywords: ['Lifecycle', 'Foreground', 'Background'],
    question:
      'Người dùng đang ở màn hình A, nhấn nút Home để đưa ứng dụng xuống Background (tiến trình chưa bị hệ điều hành thu hồi), sau đó mở lại ứng dụng từ danh sách ứng dụng gần đây. Chuỗi callback nào sẽ chạy trên màn hình A?',
    options: [
      'onCreate() -> onStart() -> onResume()',
      'onRestart() -> onStart() -> onResume()',
      'onResume() -> onStart() -> onRestart()',
      'Chỉ gọi duy nhất onResume()',
    ],
    correctIndex: 1,
    explanation:
      'Khi nhấn Home, Activity A đi qua onPause() -> onStop() và ở trạng thái Stopped (chưa bị onDestroy()). Khi người dùng quay lại trong khi tiến trình vẫn còn trong RAM, hệ thống gọi onRestart() rồi đến onStart() và onResume(), bỏ qua onCreate() vì thực thể Activity chưa bị hủy.',
    theory:
      'Khi một Activity quay trở lại Foreground từ trạng thái Stopped mà chưa bị hủy, Android thực thi chuỗi onRestart() -> onStart() -> onResume().',
    examTip:
      'Từ Paused quay lại -> chỉ gọi onResume(). Từ Stopped quay lại -> onRestart() -> onStart() -> onResume().',
  },
  {
    id: 'MAD-FLOW-13',
    topicId: 'MAD-FLOW',
    difficulty: 'medium',
    keywords: ['Lifecycle', 'Foreground', 'Background'],
    question:
      'Trong vòng đời ứng dụng iOS (Active, Inactive, Background, Suspended), khi người dùng đang sử dụng ứng dụng thì kéo thanh Control Center xuống hoặc có cuộc gọi đến hiển thị trên màn hình, ứng dụng chuyển sang trạng thái nào?',
    options: [
      'Chuyển trực tiếp sang Suspended và toàn bộ bộ nhớ bị xóa ngay lập tức',
      'Vẫn giữ nguyên trạng thái Active vì giao diện ứng dụng vẫn nằm phía sau lớp phủ',
      'Chuyển từ Active sang Inactive (vẫn ở Foreground nhưng tạm thời không nhận sự kiện tương tác)',
      'Chuyển ngay sang Not Running và yêu cầu hệ điều hành khởi chạy lại từ đầu',
    ],
    correctIndex: 2,
    explanation:
      'Trên iOS, trạng thái Inactive xảy ra khi ứng dụng vẫn đang ở Foreground (có thể vẫn nhìn thấy một phần) nhưng tạm thời không nhận sự kiện người dùng do bị gián đoạn như cuộc gọi đến, thông báo hệ thống hoặc Control Center. Đây là thời điểm phù hợp để tạm dừng game, video hoặc bộ đếm thời gian.',
    theory:
      'Vòng đời ứng dụng iOS gồm Not Running -> Inactive -> Active -> Background -> Suspended; trạng thái Inactive đóng vai trò vùng đệm khi ứng dụng mất quyền nhận tương tác tạm thời ở Foreground.',
    examTip:
      'iOS Inactive khá tương đồng với trạng thái Paused trên Android: vẫn thấy mờ phía sau nhưng không chạm tương tác được.',
  },
  {
    id: 'MAD-FLOW-14',
    topicId: 'MAD-FLOW',
    difficulty: 'medium',
    keywords: ['ViewModel', 'State Management'],
    question:
      'Trong đoạn mã Kotlin ViewModel dưới đây, vì sao lập trình viên phải khai báo thêm một thuộc tính `_uiState` dạng `private MutableStateFlow` và chỉ lộ ra `uiState` dạng `StateFlow` (chỉ đọc)?',
    codeSnippet: `class CartViewModel : ViewModel() {
    private val _uiState = MutableStateFlow(CartUiState())
    val uiState: StateFlow<CartUiState> = _uiState.asStateFlow()

    fun addItem(item: CartItem) {
        _uiState.update { it.copy(items = it.items + item) }
    }
}`,
    options: [
      'Để bảo đảm đóng gói trạng thái và luồng dữ liệu một chiều (UDF): chỉ ViewModel mới có quyền thay đổi trạng thái, còn lớp UI chỉ được phép quan sát',
      'Vì Kotlin không cho phép Activity hoặc Composable truy cập trực tiếp vào bất kỳ kiểu MutableStateFlow nào ở thời điểm biên dịch',
      'Vì StateFlow tự động lưu toàn bộ danh sách sản phẩm xuống bộ nhớ trong khi ứng dụng bị hệ điều hành giết tiến trình',
      'Để tăng tốc độ cấp phát RAM gấp đôi vì MutableStateFlow không thể chạy trên Main Thread',
    ],
    correctIndex: 0,
    explanation:
      'Mẫu backing property (`_uiState` private mutable, `uiState` public read-only) là thực hành chuẩn của Unidirectional Data Flow (UDF). Nếu để UI tự do sửa `_uiState`, trạng thái có thể bị thay đổi rải rác từ nhiều nơi gây khó kiểm soát và phát sinh lỗi đồng bộ. UI chỉ nên đọc `uiState` và gửi sự kiện (như `addItem`) về ViewModel.',
    theory:
      'Đóng gói MutableStateFlow ở mức private và chỉ công khai StateFlow chỉ đọc giúp bảo vệ Single Source of Truth, đảm bảo mọi thay đổi trạng thái đều đi qua logic tập trung trong ViewModel.',
    examTip:
      'Thấy cặp `private _uiState = MutableStateFlow` + `val uiState: StateFlow` -> nhớ ngay nguyên tắc Encapsulation & UDF.',
  },
  {
    id: 'MAD-FLOW-15',
    topicId: 'MAD-FLOW',
    difficulty: 'medium',
    keywords: ['ViewModel', 'Configuration Change', 'Lifecycle'],
    question:
      'Tại sao ViewModel TUYỆT ĐỐI KHÔNG được lưu giữ tham chiếu trực tiếp đến một thực thể Activity, Fragment hoặc View?',
    options: [
      'Vì trình biên dịch Kotlin cấm truyền tham số kiểu Context hoặc View vào lớp kế thừa ViewModel',
      'Vì ViewModel chạy trong một tiến trình hệ điều hành khác nên không thể truy cập vùng nhớ của Activity',
      'Vì Activity không thể quan sát dữ liệu từ ViewModel nếu ViewModel giữ tham chiếu ngược tới Activity',
      'Vì ViewModel sống lâu hơn Activity qua các Configuration Change; giữ tham chiếu đến Activity cũ sẽ ngăn Garbage Collector thu hồi nó và gây rò rỉ bộ nhớ (Memory Leak)',
    ],
    correctIndex: 3,
    explanation:
      'Khi xoay màn hình, Activity cũ bị hủy để tạo Activity mới, nhưng ViewModel vẫn tiếp tục tồn tại. Nếu ViewModel giữ tham chiếu mạnh tới Activity hay View cũ, toàn bộ cây giao diện của Activity đã hủy không thể bị Garbage Collector giải phóng, dẫn đến Memory Leak nghiêm trọng và có thể gây crash khi thao tác trên View cũ.',
    theory:
      'Thành phần có vòng đời dài hơn (ViewModel) không được giữ tham chiếu trực tiếp tới thành phần có vòng đời ngắn hơn (Activity/Fragment/View) để tránh Memory Leak.',
    examTip:
      'Vòng đời dài giữ tham chiếu vòng đời ngắn = Memory Leak! Nếu bắt buộc cần Context trong ViewModel, chỉ dùng Application Context (AndroidViewModel).',
  },
  {
    id: 'MAD-FLOW-16',
    topicId: 'MAD-FLOW',
    difficulty: 'medium',
    keywords: ['ViewModel', 'Lifecycle', 'Configuration Change'],
    question:
      'Phương thức `onCleared()` của một Jetpack ViewModel gắn với Activity sẽ được hệ thống gọi trong trường hợp nào sau đây?',
    options: [
      'Ngay mỗi lần người dùng xoay ngang hoặc xoay dọc màn hình thiết bị',
      'Khi Activity kết thúc vĩnh viễn (ví dụ người dùng nhấn Back thoát màn hình hoặc gọi finish())',
      'Ngay khi người dùng nhấn nút Home để đưa ứng dụng xuống chạy nền',
      'Mỗi khi trạng thái bên trong StateFlow của ViewModel phát ra một giá trị mới',
    ],
    correctIndex: 1,
    explanation:
      'ViewModel chỉ bị dọn dẹp và gọi `onCleared()` khi chủ sở hữu phạm vi (ViewModelStoreOwner như Activity hoặc NavBackStackEntry) thực sự kết thúc vĩnh viễn, không phải khi xoay màn hình hay xuống nền. Trong `onCleared()`, `viewModelScope` cũng tự động bị hủy để dừng các coroutine đang chạy.',
    theory:
      'ViewModel.onCleared() đánh dấu điểm kết thúc thực sự của ViewModel khi Activity finish hoặc destination bị pop khỏi Back Stack, không chạy trong Configuration Change.',
    examTip:
      'Xoay máy: Activity.onDestroy() CHẠY, nhưng ViewModel.onCleared() KHÔNG CHẠY. Nhấn Back thoát hẳn: cả hai đều chạy.',
  },
  {
    id: 'MAD-FLOW-17',
    topicId: 'MAD-FLOW',
    difficulty: 'medium',
    keywords: ['State Management', 'State Restoration', 'Configuration Change'],
    question:
      'Trong Jetpack Compose, sự khác biệt chính giữa `remember` và `rememberSaveable` khi quản lý trạng thái cục bộ trong một Composable là gì?',
    options: [
      '`remember` chỉ giữ trạng thái qua các lần recomposition, còn `rememberSaveable` giữ được trạng thái qua cả Configuration Change và Process Death nhờ cơ chế lưu Bundle',
      '`remember` tự động lưu dữ liệu vào cơ sở dữ liệu Room, còn `rememberSaveable` chỉ lưu tạm trong thanh ghi CPU',
      '`remember` chỉ dùng được cho kiểu số nguyên Int, còn `rememberSaveable` chỉ dùng được cho danh sách đối tượng phức tạp',
      '`rememberSaveable` làm vô hiệu hóa hoàn toàn cơ chế recomposition để giao diện không bao giờ vẽ lại',
    ],
    correctIndex: 0,
    explanation:
      '`remember` giữ giá trị trong bộ nhớ Composition qua các lần vẽ lại (recomposition), nhưng sẽ bị reset khi Activity tái tạo do xoay màn hình hoặc Process Death. `rememberSaveable` sử dụng cơ chế SavedInstanceState (Bundle) nên bảo toàn được các trạng thái UI nhẹ như từ khóa đang nhập hay tab đang chọn qua cả xoay máy và Process Death.',
    theory:
      'Sử dụng `remember` cho trạng thái sống qua recomposition và `rememberSaveable` cho trạng thái UI cục bộ cần sống sót qua Configuration Change và Process Death.',
    examTip:
      'Thấy đuôi "Saveable" = lưu được vào Bundle giống onSaveInstanceState -> sống sót qua xoay máy và Process Death.',
  },
  {
    id: 'MAD-FLOW-18',
    topicId: 'MAD-FLOW',
    difficulty: 'medium',
    keywords: ['State Management'],
    question:
      'Đoạn mã Jetpack Compose dưới đây minh họa kỹ thuật quản lý trạng thái nào và mang lại lợi ích cốt lõi gì?',
    codeSnippet: `@Composable
fun SearchBar(
    query: String,
    onQueryChange: (String) -> Unit
) {
    TextField(
        value = query,
        onValueChange = onQueryChange
    )
}`,
    options: [
      'Deep Linking — giúp ô tìm kiếm tự động nhận chuỗi truy vấn từ trình duyệt bên ngoài',
      'Process Restoration — tự động lưu chuỗi tìm kiếm xuống SharedPreferences sau mỗi ký tự',
      'State Hoisting — nâng trạng thái lên thành phần cha giúp SearchBar trở nên stateless, dễ tái sử dụng và dễ viết kiểm thử',
      'Dependency Injection — tiêm trực tiếp cơ sở dữ liệu SQLite vào bên trong TextField',
    ],
    correctIndex: 2,
    explanation:
      'State Hoisting là mẫu thiết kế đưa trạng thái (`query`) và sự kiện thay đổi (`onQueryChange`) từ Composable con lên thành phần cha quản lý. Nhờ đó `SearchBar` trở thành stateless: có một nguồn chân lý duy nhất (Single Source of Truth), tái sử dụng linh hoạt ở nhiều màn hình và dễ kiểm thử đơn vị.',
    theory:
      'State Hoisting thay thế biến trạng thái nội bộ bằng cặp tham số `(value: T, onValueChange: (T) -> Unit)`, giúp tách biệt hiển thị UI khỏi quyền sở hữu trạng thái.',
    examTip:
      'Nhận diện State Hoisting qua cặp chữ ký quen thuộc: truyền dữ liệu xuống (`value`) + truyền sự kiện ngược lên (`onValueChange`).',
  },
  {
    id: 'MAD-FLOW-19',
    topicId: 'MAD-FLOW',
    difficulty: 'medium',
    keywords: ['State Restoration', 'State Management'],
    question:
      'Tại sao không nên lưu trực tiếp một danh sách hàng nghìn bản ghi sản phẩm hoặc ảnh Bitmap kích thước lớn vào `Bundle` trong `onSaveInstanceState()`?',
    options: [
      'Vì `Bundle` chỉ hỗ trợ duy nhất kiểu dữ liệu chuỗi `String` và không lưu được kiểu số hay Parcelable',
      'Vì `Bundle` sử dụng bộ đệm giao dịch IPC (Binder) có giới hạn dung lượng nhỏ (~1 MB); dữ liệu quá lớn sẽ gây lỗi `TransactionTooLargeException` và làm chậm UI',
      'Vì dữ liệu trong `Bundle` bị công khai cho mọi ứng dụng khác trên máy đọc tự do nên bị cấm lưu danh sách',
      'Vì `Bundle` chỉ tồn tại trong vòng 5 giây sau khi ứng dụng xuống nền rồi tự động xóa',
    ],
    correctIndex: 1,
    explanation:
      'Trên Android, dữ liệu `onSaveInstanceState` được tuần tự hóa và truyền qua Binder transaction với giới hạn tổng bộ đệm dùng chung chỉ khoảng 1 MB (khuyến nghị giữ dưới vài chục KB). Lưu danh sách lớn hoặc Bitmap dễ gây crash `TransactionTooLargeException` và tốn thời gian tuần tự hóa trên Main Thread; thay vào đó chỉ nên lưu ID hoặc bộ lọc tìm kiếm rồi nạp lại dữ liệu từ DB/Cache/API.',
    theory:
      'Bundle của State Restoration chỉ dành cho dữ liệu nhỏ và tối giản (ID bản ghi, từ khóa tìm kiếm, vị trí cuộn); dữ liệu lớn phải đặt ở Local Storage (Room/Cache) và truy vấn lại bằng ID.',
    examTip:
      'Bundle quá nặng -> crash `TransactionTooLargeException`. Nguyên tắc: lưu ID trong Bundle, lưu dữ liệu lớn trong Database/Cache.',
  },
  {
    id: 'MAD-FLOW-20',
    topicId: 'MAD-FLOW',
    difficulty: 'medium',
    keywords: ['Navigation', 'Back Stack'],
    question:
      'Sau khi người dùng đăng nhập thành công từ màn hình `login` sang `home`, đoạn mã Jetpack Navigation dưới đây có tác dụng gì đối với Back Stack?',
    codeSnippet: `navController.navigate("home") {
    popUpTo("login") {
        inclusive = true
    }
}`,
    options: [
      'Giữ lại màn hình `login` ngay bên dưới `home` để người dùng có thể nhấn Back quay lại đăng nhập bất cứ lúc nào',
      'Tạo ra hai bản sao song song của màn hình `home` để tăng tốc độ chuyển cảnh',
      'Xóa toàn bộ dữ liệu đăng nhập trong bộ nhớ và buộc người dùng phải mở lại ứng dụng',
      'Đẩy `home` lên đỉnh đồng thời loại bỏ cả màn hình `login` khỏi Back Stack, nên nhấn Back từ `home` sẽ không quay lại màn hình đăng nhập',
    ],
    correctIndex: 3,
    explanation:
      'Tùy chọn `popUpTo("login")` kết hợp `inclusive = true` yêu cầu NavController gỡ bỏ mọi màn hình từ đỉnh ngăn xếp cho đến hết cả đích `login` trước khi mở `home`. Nhờ vậy người dùng sau khi đăng nhập nhấn Back tại `home` sẽ thoát ứng dụng thay vì quay ngược lại form đăng nhập một cách vô lý.',
    theory:
      'Trong Jetpack Navigation, `popUpTo(route) { inclusive = true }` giúp dọn sạch các màn hình trung gian (như Splash, Login, Onboarding) khỏi Back Stack sau khi hoàn tất luồng.',
    examTip:
      '`inclusive = false` giữ lại đích được nêu trong `popUpTo`; `inclusive = true` xóa luôn cả đích đó khỏi Back Stack.',
  },
  {
    id: 'MAD-FLOW-21',
    topicId: 'MAD-FLOW',
    difficulty: 'medium',
    keywords: ['Navigation', 'Back Stack'],
    question:
      'Khi người dùng chạm liên tiếp nhiều lần vào cùng một tab trên thanh Bottom Navigation (ví dụ tab "Trang chủ"), cấu hình điều hướng `launchSingleTop = true` giúp giải quyết vấn đề gì?',
    options: [
      'Ngăn không cho đẩy thêm các bản sao trùng lặp của cùng một màn hình lên đỉnh Back Stack nếu nó đang hiển thị sẵn ở đỉnh',
      'Tự động xóa toàn bộ lịch sử điều hướng của tất cả các tab khác mỗi khi người dùng chạm vào một nút bất kỳ',
      'Chặn hoàn toàn nút Back vật lý của thiết bị khi người dùng đang đứng ở tab đầu tiên',
      'Buộc ứng dụng luôn khởi tạo mới hoàn toàn ViewModel mỗi khi người dùng nhấn lại vào tab hiện tại',
    ],
    correctIndex: 0,
    explanation:
      '`launchSingleTop = true` (tương tự cờ `FLAG_ACTIVITY_SINGLE_TOP`) đảm bảo nếu đích đến đã nằm sẵn trên đỉnh Back Stack thì không tạo thêm thực thể mới chồng lên trên. Nếu không có cấu hình này, nhấn 5 lần vào tab Trang chủ có thể tạo 5 màn hình trùng nhau khiến người dùng phải nhấn Back 5 lần mới thoát được.',
    theory:
      '`launchSingleTop = true` tránh tình trạng xếp chồng nhiều bản sao giống hệt nhau của cùng một màn hình trên đỉnh Back Stack, đặc biệt quan trọng với Bottom Navigation và Deep Link.',
    examTip:
      'SingleTop = "chỉ một bản trên đỉnh" -> chống bấm đúp hoặc bấm lại tab hiện tại sinh ra nhiều màn hình trùng nhau.',
  },
  {
    id: 'MAD-FLOW-22',
    topicId: 'MAD-FLOW',
    difficulty: 'medium',
    keywords: ['Deep Link', 'Navigation'],
    question:
      'Quan sát cấu hình Deep Link trong Jetpack Navigation dưới đây. Khi hệ thống mở đường dẫn `https://ptitshop.vn/products/8492?source=push`, giá trị tham số `productId` mà màn hình đích nhận được là gì?',
    codeSnippet: `composable(
    route = "product/{productId}",
    arguments = listOf(navArgument("productId") { type = NavType.IntType }),
    deepLinks = listOf(
        navDeepLink { uriPattern = "https://ptitshop.vn/products/{productId}" }
    )
) { backStackEntry ->
    val productId = backStackEntry.arguments?.getInt("productId")
}`,
    options: [
      'Nhận giá trị `null` vì đường dẫn có chứa thêm query parameter `?source=push` nên không khớp pattern',
      'Ứng dụng crash ngay lập tức vì Deep Link bắt buộc phải sử dụng custom scheme `myapp://` thay vì `https://`',
      'Nhận giá trị kiểu `Int` là `8492`, được trích xuất từ placeholder `{productId}` trong URI',
      'Nhận chuỗi `"8492?source=push"` vì hệ thống ghép cả phần query vào path argument',
    ],
    correctIndex: 2,
    explanation:
      'NavDeepLink khớp phần path `https://ptitshop.vn/products/{productId}` và tách đúng phân đoạn path `8492` (tự bỏ qua phần query không khai báo `?source=push`), sau đó chuyển đổi sang kiểu `Int` theo định nghĩa `NavType.IntType`. Nhờ vậy màn hình chi tiết nhận đúng `productId = 8492`.',
    theory:
      'Jetpack Navigation hỗ trợ khai báo URI pattern với placeholder `{argName}` và tự động ánh xạ, ép kiểu tham số vào `backStackEntry.arguments` khi nhận Deep Link.',
    examTip:
      'Placeholder `{tenBien}` trong `uriPattern` phải trùng khớp tên với `navArgument("tenBien")` để trích xuất đúng kiểu dữ liệu.',
  },
  {
    id: 'MAD-FLOW-23',
    topicId: 'MAD-FLOW',
    difficulty: 'medium',
    keywords: ['Lifecycle', 'Foreground', 'Navigation'],
    question:
      'Khi Activity A gọi `startActivity()` để mở Activity B (toàn màn hình), trình tự callback vòng đời chính xác giữa A và B diễn ra như thế nào, và điều này hàm ý quy tắc lập trình gì?',
    options: [
      'A.onStop() -> A.onDestroy() -> B.onCreate() -> B.onStart() -> B.onResume(); do đó có thể gọi API đồng bộ nặng trong A.onPause()',
      'A.onPause() -> B.onCreate() -> B.onStart() -> B.onResume() -> A.onStop(); do đó A.onPause() phải thực thi thật nhanh để không làm chậm việc hiển thị B',
      'B.onCreate() -> B.onStart() -> B.onResume() -> A.onPause() -> A.onStop(); do đó A luôn dừng sau khi B đã tương tác được',
      'A.onPause() -> A.onStop() -> B.onCreate() -> B.onResume(); do đó B không cần gọi onStart() khi mở từ A',
    ],
    correctIndex: 1,
    explanation:
      'Android luôn đảm bảo A.onPause() hoàn tất trước khi tạo và hiển thị B (B.onCreate -> B.onStart -> B.onResume), sau đó khi B đã che khuất hoàn toàn A thì A.onStop() mới được gọi. Vì B phải chờ A.onPause() chạy xong mới bắt đầu khởi tạo, mọi tác vụ nặng như ghi database lớn hay gọi mạng tuyệt đối không được đặt trong `onPause()`.',
    theory:
      'Trong chuyển đổi A -> B, thứ tự là A.onPause() -> B.onCreate() -> B.onStart() -> B.onResume() -> A.onStop(); cần giữ `onPause()` thật nhẹ và đưa tác vụ lưu trữ nặng hơn sang `onStop()` hoặc worker thread.',
    examTip:
      'B chỉ được tạo SAU KHI A.onPause() xong, và A chỉ gọi onStop() SAU KHI B đã onResume(). Đừng làm việc nặng trong onPause()!',
  },
  {
    id: 'MAD-FLOW-24',
    topicId: 'MAD-FLOW',
    difficulty: 'hard',
    keywords: ['State Restoration', 'ViewModel', 'Background'],
    question:
      'Một người dùng điền dở biểu mẫu đặt hàng, sau đó chuyển sang ứng dụng chụp ảnh và trò chơi nặng khiến hệ điều hành Android thu hồi tiến trình (Process Death) của ứng dụng ở Background. Khi người dùng quay lại ứng dụng từ Recents, điều gì xảy ra với `ViewModel` và `SavedStateHandle` / `onSaveInstanceState`?',
    options: [
      'Cả dữ liệu trong `ViewModel` lẫn dữ liệu trong `SavedStateHandle` đều sống sót nguyên vẹn vì hệ điều hành tự động sao lưu toàn bộ RAM của ứng dụng',
      'Dữ liệu trong `ViewModel` vẫn còn nguyên vì `ViewModel` lưu trên ổ đĩa, còn `onSaveInstanceState` bị xóa sạch',
      'Cả `ViewModel` lẫn `onSaveInstanceState` đều bị xóa sạch hoàn toàn, ứng dụng luôn phải khởi động lại từ màn hình đăng nhập',
      'Thực thể `ViewModel` cũ bị hủy hoàn toàn cùng tiến trình và mất hết biến bộ nhớ, nhưng dữ liệu đã lưu trong `SavedStateHandle` / `onSaveInstanceState` vẫn được hệ thống khôi phục khi tái tạo màn hình',
    ],
    correctIndex: 3,
    explanation:
      'Đây là điểm phân biệt quan trọng bậc nhất giữa Configuration Change và Process Death. `ViewModel` chỉ tồn tại trong bộ nhớ RAM của tiến trình nên chỉ sống sót qua Configuration Change, KHÔNG sống sót qua Process Death. Ngược lại, dữ liệu tuần tự hóa qua `onSaveInstanceState` hoặc `SavedStateHandle` được hệ thống Android giữ lại bên ngoài tiến trình ứng dụng để phục hồi khi người dùng quay lại.',
    theory:
      'ViewModel chỉ sống sót qua Configuration Change (trong RAM), còn Process Death phá hủy toàn bộ tiến trình — cần kết hợp `SavedStateHandle` / `onSaveInstanceState` hoặc Local Storage để khôi phục trạng thái.',
    examTip:
      'Bẫy kinh điển đề thi: ViewModel KHÔNG sống sót qua Process Death! Muốn vượt qua Process Death phải dùng `SavedStateHandle` / `onSaveInstanceState` / DB.',
  },
  {
    id: 'MAD-FLOW-25',
    topicId: 'MAD-FLOW',
    difficulty: 'hard',
    keywords: ['ViewModel', 'State Restoration', 'State Management'],
    question:
      'Đoạn mã Kotlin dưới đây sử dụng `SavedStateHandle` trong `ViewModel`. Khẳng định nào mô tả chính xác hành vi của biến `searchQuery`?',
    codeSnippet: `class CatalogViewModel(
    private val savedStateHandle: SavedStateHandle
) : ViewModel() {
    val searchQuery: StateFlow<String> =
        savedStateHandle.getStateFlow("query", "")

    fun onQueryChanged(text: String) {
        savedStateHandle["query"] = text
    }
}`,
    options: [
      '`searchQuery` được bảo toàn qua cả Configuration Change lẫn System-initiated Process Death, đồng thời tự động phát giá trị mới cho UI thông qua StateFlow',
      '`searchQuery` tồn tại vĩnh viễn ngay cả khi người dùng vuốt tắt hẳn ứng dụng khỏi Recents hoặc gỡ cài đặt ứng dụng',
      '`savedStateHandle` chỉ hoạt động trong Configuration Change và sẽ mất toàn bộ dữ liệu nếu tiến trình bị hệ điều hành thu hồi khi chạy nền',
      '`savedStateHandle["query"] = text` bắt buộc phải gọi trên `Dispatchers.IO` vì nó ghi đồng bộ trực tiếp vào SQLite',
    ],
    correctIndex: 0,
    explanation:
      '`SavedStateHandle` là bản đồ key-value tích hợp sẵn vào cơ chế `SavedStateRegistry` của Android, giúp `ViewModel` bảo toàn các trạng thái nhẹ qua cả Configuration Change và System-initiated Process Death mà không phụ thuộc vào Activity. Khi người dùng chủ động vuốt đóng app (user-initiated death), trạng thái này sẽ được làm mới theo đúng kỳ vọng UX.',
    theory:
      '`SavedStateHandle` cầu nối giữa `ViewModel` và cơ chế `onSaveInstanceState`, cho phép lưu và quan sát trạng thái dạng `StateFlow` vượt qua cả xoay máy lẫn Process Death do hệ thống khởi phát.',
    examTip:
      'ViewModel + SavedStateHandle = sống sót qua CẢ Configuration Change LẪN System-initiated Process Death.',
  },
  {
    id: 'MAD-FLOW-26',
    topicId: 'MAD-FLOW',
    difficulty: 'hard',
    keywords: ['Deep Link', 'Navigation'],
    question:
      'So sánh giữa Custom URI Scheme Deep Link (ví dụ `myshop://order/10`) và Verified Android App Links / iOS Universal Links (ví dụ `https://myshop.vn/order/10`), ưu điểm bảo mật và trải nghiệm vượt trội của App Links / Universal Links là gì?',
    options: [
      'App Links / Universal Links không cần khai báo tệp xác minh nào trên máy chủ web và hoạt động hoàn toàn không cần tên miền',
      'Custom URI Scheme luôn tự động mở trang web dự phòng trên trình duyệt nếu thiết bị chưa cài đặt ứng dụng',
      'App Links / Universal Links xác thực quyền sở hữu tên miền qua tệp `assetlinks.json` / `apple-app-site-association`, ngăn ứng dụng giả mạo chiếm quyền link, bỏ hộp thoại chọn app và tự mở web nếu chưa cài app',
      'Custom URI Scheme bị hệ điều hành cấm truyền tham số truy vấn, trong khi App Links cho phép truyền không giới hạn tệp nhị phân',
    ],
    correctIndex: 2,
    explanation:
      'Bất kỳ ứng dụng nào cũng có thể đăng ký cùng một Custom URI Scheme như `myshop://`, dễ gây xung đột (hiện hộp thoại chọn app) hoặc bị ứng dụng độc hại đánh cắp đường dẫn, đồng thời báo lỗi nếu người dùng chưa cài app. Ngược lại, App Links (Android) và Universal Links (iOS) dùng HTTPS xác minh chủ sở hữu tên miền từ server (`/.well-known/assetlinks.json` hoặc `apple-app-site-association`), mở thẳng vào ứng dụng chính chủ và tự động fallback sang website khi chưa cài app.',
    theory:
      'Verified App Links (Android) và Universal Links (iOS) là chuẩn Deep Link an toàn dựa trên HTTPS và xác thực tên miền, chống chiếm quyền URI và hỗ trợ web fallback mượt mà.',
    examTip:
      'Nhớ cặp tệp xác minh: Android App Links -> `assetlinks.json`; iOS Universal Links -> `apple-app-site-association` (AASA).',
  },
  {
    id: 'MAD-FLOW-27',
    topicId: 'MAD-FLOW',
    difficulty: 'hard',
    keywords: ['Deep Link', 'Back Stack', 'Navigation'],
    question:
      'Khi người dùng nhấn vào một thông báo đẩy (Push Notification) hoặc Deep Link bên ngoài để mở thẳng vào màn hình "Chi tiết đơn hàng" (`OrderDetail`) trong khi ứng dụng đang đóng hoàn toàn, thiết kế Back Stack chuẩn (Synthetic Back Stack) cần hoạt động như thế nào khi người dùng nhấn nút Back / Up?',
    options: [
      'Khóa cứng nút Back ở màn hình `OrderDetail` để người dùng chỉ có thể thoát bằng nút Home',
      'Luôn đóng ứng dụng ngay lập tức khi nhấn Back vì trước đó người dùng chưa từng đi qua màn hình chủ',
      'Mở ngẫu nhiên một màn hình bất kỳ trong lịch sử truy cập của tuần trước',
      'Dựng sẵn ngăn xếp điều hướng giả lập (ví dụ `Home -> OrderList -> OrderDetail`) để khi nhấn Back/Up, người dùng lùi về màn hình cha hợp lý theo phân cấp ứng dụng',
    ],
    correctIndex: 3,
    explanation:
      'Theo chuẩn UX điều hướng di động (Android Navigation Principles & TaskStackBuilder), khi đi vào sâu trong ứng dụng từ Deep Link ngoài (Explicit/Implicit Deep Link), hệ thống nên xây dựng một Synthetic Back Stack chứa các màn hình cha theo cấu trúc phân cấp (ví dụ `Home -> OrderList -> OrderDetail`). Nhờ đó người dùng khám phá tiếp ứng dụng tự nhiên khi nhấn Back/Up thay vì bị văng ra ngoài đột ngột.',
    theory:
      'Synthetic Back Stack mô phỏng hành trình điều hướng cha-con hợp lý khi người dùng vào ứng dụng qua Deep Link hoặc Notification, bảo toàn tính nhất quán của nút Back/Up.',
    examTip:
      'Vào sâu bằng Deep Link -> dựng Synthetic Back Stack (Home -> Parent -> Detail) để bấm Back không bị hụt hẫng.',
  },
  {
    id: 'MAD-FLOW-28',
    topicId: 'MAD-FLOW',
    difficulty: 'hard',
    keywords: ['Lifecycle', 'Background', 'State Management'],
    question:
      'Trong đoạn mã Activity Android dưới đây, lý do kỹ thuật cốt lõi khiến ta phải bọc `collect` bên trong `repeatOnLifecycle(Lifecycle.State.STARTED)` thay vì gọi trực tiếp `lifecycleScope.launch { viewModel.uiState.collect { ... } }` là gì?',
    codeSnippet: `lifecycleScope.launch {
    repeatOnLifecycle(Lifecycle.State.STARTED) {
        viewModel.uiState.collect { state ->
            renderUi(state)
        }
    }
}`,
    options: [
      'Vì `lifecycleScope.launch` mặc định chạy trên `Dispatchers.IO` nên không thể gọi `renderUi(state)` nếu thiếu `repeatOnLifecycle`',
      'Vì nếu không có `repeatOnLifecycle(STARTED)`, coroutine vẫn tiếp tục thu thập dòng dữ liệu và cập nhật UI khi ứng dụng đã ở Background (Stopped), gây lãng phí tài nguyên hoặc crash UI; `repeatOnLifecycle` tự hủy collection ở `onStop()` và khởi động lại ở `onStart()`',
      'Vì `StateFlow` sẽ tự động đóng luồng vĩnh viễn sau lần phát dữ liệu đầu tiên nếu không đặt trong `repeatOnLifecycle`',
      'Vì `repeatOnLifecycle` tự động lưu toàn bộ dữ liệu `state` xuống bộ nhớ đĩa mỗi khi người dùng khóa màn hình',
    ],
    correctIndex: 1,
    explanation:
      'Nếu chỉ dùng `lifecycleScope.launch { flow.collect { ... } }`, bộ thu thập chỉ dừng khi Activity bị hủy (`onDestroy`), nghĩa là khi ứng dụng đã xuống nền (`onStop`) nó vẫn giữ dòng kết nối (như cảm biến, vị trí, websocket hoặc cập nhật UI vô ích). `repeatOnLifecycle(Lifecycle.State.STARTED)` tự động bắt đầu collect khi đạt `STARTED` và hủy coroutine collect khi rơi xuống dưới `STARTED` (ở `onStop()`), giúp an toàn vòng đời và tối ưu pin/CPU.',
    theory:
      'Sử dụng `repeatOnLifecycle(Lifecycle.State.STARTED)` (hoặc `collectAsStateWithLifecycle()` trong Compose) để chỉ thu thập Flow khi giao diện đang hiển thị ở Foreground và tự động ngừng khi xuống Background.',
    examTip:
      'Collect StateFlow an toàn vòng đời: Activity dùng `lifecycleScope` + `repeatOnLifecycle(STARTED)`, Fragment dùng `viewLifecycleOwner.lifecycleScope`, Compose dùng `collectAsStateWithLifecycle()`.',
  },
  {
    id: 'MAD-FLOW-29',
    topicId: 'MAD-FLOW',
    difficulty: 'hard',
    keywords: ['Configuration Change', 'State Restoration', 'Lifecycle'],
    question:
      'Một số lập trình viên mới thường thêm `android:configChanges="orientation|screenSize"` vào `AndroidManifest.xml` để ngăn Activity bị hủy khi xoay màn hình. Vì sao cách làm này bị coi là anti-pattern trong đa số ứng dụng thực tế?',
    options: [
      'Vì thuộc tính này bị Google Play từ chối xuất bản trên mọi phiên bản Android hiện đại',
      'Vì thuộc tính này làm tắt hoàn toàn khả năng xoay màn hình khiến ứng dụng luôn khóa cứng ở chiều dọc',
      'Vì nó vô hiệu hóa cơ chế tự động nạp lại tài nguyên thay thế (như `layout-land`, `values-sw600dp`, tài nguyên đổi ngôn ngữ/chủ đề) và che giấu lỗi thiếu State Restoration vốn vẫn sẽ phát nổ khi xảy ra Process Death',
      'Vì nó khiến `ViewModel` bị gọi `onCleared()` liên tục mỗi khi người dùng nghiêng nhẹ thiết bị',
    ],
    correctIndex: 2,
    explanation:
      'Việc tự chặn tái tạo Activity bằng `android:configChanges` buộc lập trình viên phải tự cập nhật thủ công layout, chuỗi, kích thước trong `onConfigurationChanged()`, rất dễ gây vỡ giao diện khi đổi kích thước màn hình gập, đổi cỡ chữ hay Dark Mode. Nghiêm trọng hơn, nó tạo cảm giác giả rằng "trạng thái không bị mất", khiến nhóm phát triển bỏ qua `ViewModel`/`SavedStateHandle`, để rồi ứng dụng vẫn mất sạch dữ liệu khi hệ điều hành thực hiện Process Death ở Background.',
    theory:
      'Không nên lạm dụng `android:configChanges` để né tránh tái tạo Activity; hãy để Android nạp lại tài nguyên tự động và quản lý trạng thái chuẩn bằng `ViewModel` + `SavedStateHandle`.',
    examTip:
      'Né xoay máy bằng `configChanges` chỉ là "che bụi dưới thảm": gãy resource tự động và vẫn chết khi gặp Process Death.',
  },
  {
    id: 'MAD-FLOW-30',
    topicId: 'MAD-FLOW',
    difficulty: 'hard',
    keywords: ['State Management', 'ViewModel', 'Configuration Change'],
    question:
      'Khi đặt một cờ boolean `val showErrorSnackbar: Boolean` trong `StateFlow<UiState>` mà không có cơ chế đánh dấu đã tiêu thụ (consume), lỗi trải nghiệm nào thường xảy ra khi người dùng xoay màn hình?',
    options: [
      'Vì `StateFlow` giữ và phát lại giá trị hiện tại cho mỗi bộ thu thập mới, thông báo lỗi cũ sẽ tự động hiển thị lặp lại một lần nữa sau khi Activity tái tạo do Configuration Change',
      'Vì `StateFlow` tự động xóa toàn bộ các trường kiểu Boolean về `false` mỗi khi xảy ra Configuration Change nên lỗi sẽ không bao giờ hiện ra',
      'Ứng dụng sẽ bị treo ANR vì `StateFlow` không cho phép chứa trường nguyên thủy như `Boolean`',
      'Màn hình sẽ bị đẩy thêm một bản sao mới vào Back Stack mỗi lần cờ `showErrorSnackbar` đổi sang `true`',
    ],
    correctIndex: 0,
    explanation:
      '`StateFlow` có bản chất giữ trạng thái mới nhất (replay = 1). Khi Activity bị hủy và tạo lại sau khi xoay màn hình, UI đăng ký collect lại `StateFlow` và lập tức nhận lại giá trị `showErrorSnackbar = true` cũ, khiến Snackbar/Toast hoặc hành động điều hướng chạy lặp lại lần hai. Giải pháp chuẩn theo khuyến nghị Android là mô hình hóa thông điệp kèm ID trong `UiState` và gọi hàm `onMessageShown(id)` về `ViewModel` để gỡ bỏ ngay sau khi đã hiển thị.',
    theory:
      'One-time UI events (Snackbar, điều hướng) đặt trong `StateFlow` phải được cập nhật trạng thái đã tiêu thụ thông qua callback về ViewModel để tránh phát lại khi UI tái đăng ký sau Configuration Change.',
    examTip:
      'Nhớ đặc tính `StateFlow` luôn phát lại giá trị cuối cho subscriber mới -> không clear event sau khi hiển thị = xoay máy hiện lại Toast/Snackbar!',
  },
];
