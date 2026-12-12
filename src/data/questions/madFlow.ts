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
      'onRestart() -> onStart() -> onResume()',
    ],
    correctIndex: 2,
    hint: 'Hãy phân tách ba mốc liên tiếp khi mở màn hình lần đầu: khởi tạo thực thể, hiển thị giao diện ra màn hình, rồi nhận quyền tương tác.',
    explanation:
      'Khi khởi tạo Activity lần đầu, hệ thống gọi onCreate() để nạp layout và khởi tạo thành phần cơ bản, tiếp theo là onStart() khi Activity bắt đầu hiển thị với người dùng, và cuối cùng onResume() khi Activity ở trạng thái Foreground nhận tương tác. Các phương án khác đảo sai thứ tự hoặc dùng chuỗi onRestart() -> onStart() -> onResume() vốn chỉ chạy khi quay lại từ trạng thái Stopped.',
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
      'onPause() sau đó đến onRestart()',
    ],
    correctIndex: 0,
    hint: 'Activity lúc này mất quyền tương tác rồi bị che khuất hoàn toàn, nhưng hệ điều hành vẫn giữ nó trong RAM để mở lại nhanh.',
    explanation:
      'Khi nhấn nút Home, Activity mất tiêu điểm tương tác nên gọi onPause(), sau đó không còn hiển thị trên màn hình nên hệ thống gọi tiếp onStop(). Hệ điều hành không lập tức gọi onDestroy() mà giữ Activity trong bộ nhớ ở trạng thái Stopped để người dùng có thể quay lại nhanh hơn trừ khi bị thu hồi tài nguyên; còn onRestart() chỉ chạy khi quay lại Foreground.',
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
      'Ở Foreground ứng dụng chạy hoàn toàn trên Main Thread, còn ở Background hệ điều hành tự chuyển mọi mã sang luồng nền để tiết kiệm pin',
      'Ở Foreground ứng dụng chỉ hiển thị giao diện và gọi mạng, còn các tác vụ ghi dữ liệu cục bộ bắt buộc phải đẩy sang trạng thái Background',
      'Ở Foreground ứng dụng được cấp ngân sách CPU tương đương Background, nhưng bị ưu tiên thu hồi bộ nhớ trước khi hệ thống thiếu RAM',
      'Ở Foreground ứng dụng đang hiển thị và tương tác trực tiếp với người dùng, còn ở Background ứng dụng ẩn và bị siết chặt tài nguyên',
    ],
    correctIndex: 3,
    hint: 'Hãy nghĩ về góc nhìn của hệ điều hành khi phân bổ mức ưu tiên tiến trình, quyền dùng cảm biến và quyết định thu hồi RAM để bảo vệ pin.',
    explanation:
      'Ứng dụng ở Foreground đang nằm trên màn hình để người dùng nhìn thấy và thao tác trực tiếp, được hệ điều hành cấp mức ưu tiên cao nhất. Ngược lại, ứng dụng ở Background không hiển thị nên Android/iOS áp đặt nhiều hạn chế về CPU, mạng và cảm biến để tiết kiệm pin và dễ bị thu hồi bộ nhớ trước khi thiếu RAM. Việc chọn luồng thực thi hay ghi dữ liệu cục bộ không phụ thuộc cố định vào Foreground hay Background.',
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
      'Người dùng mở một Activity mới hoặc chuyển tab trong cùng ứng dụng',
      'Người dùng xoay thiết bị từ dọc sang ngang hoặc đổi ngôn ngữ hệ thống',
      'Ứng dụng gọi API REST thành công và cập nhật lại danh sách hiển thị',
      'Người dùng tắt màn hình bằng nút nguồn rồi mở khóa lại sau vài giây',
    ],
    correctIndex: 1,
    hint: 'Sự kiện nào khiến ứng dụng có thể phải nạp lại bộ tài nguyên thay thế như layout ngang, chuỗi đa ngôn ngữ hoặc chế độ sáng tối?',
    explanation:
      'Configuration Change xảy ra khi cấu hình thiết bị ảnh hưởng đến tài nguyên giao diện thay đổi như xoay màn hình (orientation), đổi kích thước cửa sổ split-screen, đổi ngôn ngữ (locale), cỡ chữ hay chế độ Dark Mode. Mở Activity mới, cập nhật dữ liệu từ API hay tắt mở màn hình chỉ kích hoạt điều hướng hoặc onPause/onStop chứ không làm thay đổi bộ tài nguyên cấu hình.',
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
      'Hệ thống hủy Activity hiện tại (onDestroy) và tạo lại thực thể mới (onCreate)',
      'Hệ thống giữ nguyên thực thể Activity cũ và chỉ gọi lại onStart() cùng onResume()',
      'Hệ thống chỉ vẽ lại cây View hiện tại mà không gọi lại các callback vòng đời Activity',
      'Hệ thống tự lưu toàn bộ biến thành viên của Activity vào Bundle rồi nạp lại sau xoay',
    ],
    correctIndex: 0,
    hint: 'Android cần một cách chắc chắn để nạp lại đúng bộ tài nguyên (như layout-land) ngay từ đầu khi cấu hình thiết bị thay đổi.',
    explanation:
      'Mặc định, Android hủy hoàn toàn Activity cũ (onPause -> onStop -> onDestroy) rồi tạo lại thực thể mới (onCreate -> onStart -> onResume) để hệ thống tự động nạp tài nguyên thay thế phù hợp như layout-land hoặc values-vi. Hệ thống không chỉ gọi lại onStart/onResume hay tự động sao lưu mọi biến thành viên thường của Activity (chỉ tự lưu trạng thái cơ bản của View có ID).',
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
      'Lưu trữ bền vững dữ liệu ứng dụng xuống bộ nhớ trong để sống sót qua cả khi người dùng tắt hẳn hoặc khởi động lại thiết bị',
      'Điều phối việc chuyển đổi màn hình, quản lý Back Stack và thay thế hoàn toàn lớp Activity trong các ứng dụng dùng Compose',
      'Lưu giữ trạng thái UI và logic trình bày để dữ liệu sống sót qua các Configuration Change như xoay màn hình',
      'Tự động tuần tự hóa toàn bộ dữ liệu giao diện vào Bundle nhằm khôi phục lại trạng thái sau khi hệ điều hành thu hồi tiến trình',
    ],
    correctIndex: 2,
    hint: 'Hãy nghĩ đến thành phần nằm trong RAM có vòng đời dài hơn Activity khi xoay máy, nhưng không thay thế database hay cơ chế lưu đĩa.',
    explanation:
      'ViewModel được thiết kế với vòng đời dài hơn Activity/Fragment trong các đợt Configuration Change, giúp giữ nguyên dữ liệu UI đang hiển thị và tránh gọi lại API tốn kém khi người dùng xoay máy. ViewModel chỉ tồn tại trong RAM (không phải lưu trữ bền vững trên đĩa như Room/DataStore), không thay thế NavController/Activity, và tự nó không lưu Bundle qua Process Death nếu không kết hợp SavedStateHandle.',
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
      'FIFO (First-In, First-Out) — màn hình mở đầu tiên sẽ bị đóng trước khi người dùng nhấn Back',
      'LIFO (Last-In, First-Out) — màn hình mở sau cùng nằm trên đỉnh và bị đóng trước khi nhấn Back',
      'Priority Queue — màn hình tiêu tốn nhiều RAM hơn sẽ được ưu tiên lấy ra trước khi nhấn Back',
      'Doubly Linked List — nút Back cho phép nhảy trực tiếp tới bất kỳ màn hình nào đã mở trước đó',
    ],
    correctIndex: 1,
    hint: 'Nếu bạn đi lần lượt từ Màn hình A -> B -> C, khi bấm Back một lần bạn kỳ vọng quay về màn hình nào ngay lập tức?',
    explanation:
      'Back Stack hoạt động như một ngăn xếp LIFO (Last-In, First-Out): mỗi khi điều hướng tới màn hình mới, màn hình đó được đẩy (push) lên đỉnh ngăn xếp; khi người dùng nhấn Back, màn hình trên đỉnh bị lấy ra (pop) để quay về màn hình liền trước đó. Các cơ chế FIFO, hàng đợi ưu tiên theo RAM hay truy xuất tùy ý không phản ánh luồng lùi từng bước của lịch sử điều hướng.',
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
      'Cơ chế truyền dữ liệu phức tạp dạng Parcelable giữa hai Activity nội bộ thông qua Intent Extras',
      'Kỹ thuật ghép nối nhiều đồ thị điều hướng con (Nested NavGraph) nhằm chia sẻ chung một ViewModel',
      'Cơ chế lưu giữ trạng thái các tab điều hướng khi người dùng chuyển qua lại giữa các nhánh Bottom Bar',
      'Một đường dẫn URI cho phép đưa người dùng đi thẳng tới một màn hình hoặc nội dung cụ thể trong ứng dụng',
    ],
    correctIndex: 3,
    hint: 'Hãy nghĩ đến trải nghiệm khi bấm một liên kết sản phẩm trong tin nhắn hoặc email và ứng dụng mở ngay đúng trang chi tiết đó.',
    explanation:
      'Deep Link là một URI (ví dụ myapp://product/42 hoặc https://shop.vn/product/42) cho phép người dùng từ trình duyệt, tin nhắn hoặc thông báo nhảy thẳng vào đúng màn hình đích bên trong ứng dụng thay vì luôn mở từ màn hình chủ. Ba phương án còn lại mô tả truyền tham số Intent nội bộ, tổ chức Nested Navigation Graph và cơ chế lưu trạng thái Multiple Back Stacks.',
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
      'Lưu dữ liệu người dùng và phiên đăng nhập xuống bộ nhớ đĩa để giữ lại sau khi người dùng chủ động vuốt tắt ứng dụng',
      'Sao lưu toàn bộ danh sách dữ liệu tải từ API và ảnh Bitmap trong RAM nhằm tránh phải gọi lại mạng sau khi xoay máy',
      'Lưu các trạng thái UI gọn nhẹ tạm thời (như chuỗi tìm kiếm, vị trí cuộn) để khôi phục khi Activity tái tạo',
      'Giải phóng kết nối mạng, cảm biến và hủy các coroutine đang chạy khi Activity xuống nền',
    ],
    correctIndex: 2,
    hint: 'Callback này ghi vào một Bundle có giới hạn kích thước nhỏ trước khi Activity có thể bị hệ thống hủy và tái tạo.',
    explanation:
      'onSaveInstanceState() được hệ thống gọi trước khi Activity có khả năng bị hủy (khi xoay máy hoặc khi ứng dụng xuống nền có nguy cơ bị hệ điều hành giết tiến trình), giúp lưu các giá trị nhỏ vào Bundle để khôi phục lại ở onCreate() hoặc onRestoreInstanceState(). Nó không lưu bền vững khi người dùng chủ động đóng hẳn app, không chứa dữ liệu lớn/Bitmap, và không dùng để dọn dẹp tài nguyên như onStop().',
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
      'Điều phối chuyển đổi giữa các màn hình đích trong NavGraph và tự động quản lý Back Stack',
      'Làm khung chứa giao diện trực tiếp hiển thị Fragment hoặc Composable hiện tại',
      'Khai báo toàn bộ danh sách màn hình, hành động chuyển cảnh và Deep Link dưới dạng tài nguyên tĩnh',
      'Lưu giữ trạng thái UI của từng màn hình xuyên suốt quá trình xoay máy thay cho lớp ViewModel',
    ],
    correctIndex: 0,
    hint: 'Phân biệt ba mảnh ghép của Jetpack Navigation: bản đồ màn hình (NavGraph), khung hiển thị (NavHost) và bộ điều khiển chuyển cảnh.',
    explanation:
      'NavController là đối tượng điều phối trung tâm của Jetpack Navigation, chịu trách nhiệm thực hiện điều hướng giữa các destination trong Navigation Graph, truyền tham số, cập nhật Back Stack và xử lý Deep Link. Khung chứa hiển thị là nhiệm vụ của NavHost, bản đồ khai báo đích đến là NavGraph, còn giữ trạng thái UI qua xoay máy thuộc về ViewModel.',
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
      'Camera sẽ không thể hiển thị hình xem trước vì các API phần cứng bắt buộc phải khởi tạo trong onCreate() trước khi nạp giao diện',
      'Hệ điều hành sẽ ném IllegalStateException mỗi khi người dùng nhấn Home vì onStop() không đảm bảo luôn được gọi trên Android',
      'Khi hộp thoại che một phần màn hình, hệ thống gọi ngay onStop() trước onPause() khiến camera bị đóng đột ngột ngoài ý muốn',
      'Cặp onResume()/onStop() bị lệch đối xứng; khi màn hình chỉ vào onPause() mà chưa onStop(), camera vẫn bị giữ khóa và dễ khởi tạo lặp khi quay lại onResume()',
    ],
    correctIndex: 3,
    hint: 'Hãy đối chiếu tính đối xứng giữa hai mốc vòng đời đang dùng và nghĩ xem callback nào chạy khi Activity vẫn hiển thị một phần nhưng mất focus.',
    explanation:
      'Nguyên tắc chuẩn của Android Lifecycle là khởi tạo và giải phóng tài nguyên theo cặp đối xứng: mở ở onResume() thì đóng ở onPause(), hoặc mở ở onStart() thì đóng ở onStop(). Khi hộp thoại bán trong suốt che một phần màn hình hoặc Activity bị Paused trong Multi-Window, hệ thống chỉ gọi onPause() chứ chưa gọi onStop() vì màn hình vẫn hiển thị; do đó camera vẫn bị chiếm giữ và dễ bị gọi startCameraPreview() lặp lại khi quay về onResume(). (Trên Android 10+ Multi-Resume, cần theo dõi thêm onTopResumedActivityChanged() cho Camera.)',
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
      'onStart() -> onRestart() -> onResume()',
    ],
    correctIndex: 1,
    hint: 'Thực thể Activity A đang nằm ở trạng thái Stopped (chưa bị Destroy), vậy nó có cần đi qua onCreate() nữa không?',
    explanation:
      'Khi nhấn Home, Activity A đi qua onPause() -> onStop() và ở trạng thái Stopped (chưa bị onDestroy()). Khi người dùng quay lại trong khi tiến trình vẫn còn trong RAM, hệ thống gọi onRestart() trước rồi mới đến onStart() và onResume(), bỏ qua onCreate() vì thực thể Activity chưa bị hủy.',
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
      'Chuyển trực tiếp sang Suspended và dừng thực thi mã ngay trong RAM mà không qua trạng thái trung gian nào',
      'Vẫn duy trì ở trạng thái Active vì giao diện của ứng dụng vẫn còn nhìn thấy phía sau lớp phủ hệ thống',
      'Chuyển từ Active sang Inactive: vẫn ở Foreground nhưng tạm thời không nhận tương tác',
      'Chuyển ngay sang Background để hệ điều hành cấp một khoảng thời gian ngắn hoàn tất tác vụ nền rồi đóng băng',
    ],
    correctIndex: 2,
    hint: 'Trên iOS có một trạng thái vùng đệm nằm ngay cạnh Active dùng cho các gián đoạn tạm thời ngay trên Foreground.',
    explanation:
      'Trên iOS, trạng thái Inactive xảy ra khi ứng dụng vẫn đang ở Foreground (có thể vẫn nhìn thấy một phần) nhưng tạm thời không nhận sự kiện người dùng do bị gián đoạn như cuộc gọi đến, thông báo hệ thống hoặc Control Center. Ứng dụng chưa đi xuống Background hay bị đóng băng Suspended, và cũng không còn ở Active vì không nhận tương tác.',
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
      'Bảo đảm đóng gói trạng thái và luồng dữ liệu một chiều (UDF): chỉ ViewModel sửa trạng thái, còn UI chỉ quan sát',
      'Tránh lỗi biên dịch vì Compose và Activity chỉ hỗ trợ thu thập StateFlow chỉ đọc thay vì MutableStateFlow',
      'Kích hoạt cơ chế tự động lưu danh sách sản phẩm vào SavedStateHandle khi ứng dụng bị hệ điều hành thu hồi tiến trình',
      'Chuyển toàn bộ phép cập nhật trạng thái từ Main Thread sang luồng nền tự động để tránh tắc nghẽn giao diện người dùng',
    ],
    correctIndex: 0,
    hint: 'Hãy nghĩ đến nguyên tắc ai được phép thay đổi dữ liệu và ai chỉ nên đọc dữ liệu trong kiến trúc Unidirectional Data Flow.',
    explanation:
      'Mẫu backing property (`_uiState` private mutable, `uiState` public read-only) là thực hành chuẩn của Unidirectional Data Flow (UDF). Nếu để UI tự do sửa `_uiState`, trạng thái có thể bị biến đổi rải rác từ nhiều nơi gây khó gỡ lỗi. Kotlin/Compose vẫn biên dịch được nếu lộ `MutableStateFlow`, nhưng sẽ phá vỡ tính đóng gói; còn `asStateFlow()` không tự lưu SavedStateHandle hay đổi Dispatcher.',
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
      'Vì ViewModel được khởi tạo trước khi cây View sẵn sàng nên mọi tham chiếu truyền vào đều luôn mang giá trị null',
      'Vì ViewModel tồn tại trên một luồng riêng tách biệt với Main Thread nên không thể truy cập vào vùng nhớ của Activity',
      'Vì giữ tham chiếu ngược sẽ khiến Activity bị hủy theo vòng đời của ViewModel và làm mất trạng thái khi xoay máy',
      'Vì ViewModel sống lâu hơn Activity qua Configuration Change; giữ tham chiếu tới Activity cũ sẽ ngăn Garbage Collector thu hồi và gây Memory Leak',
    ],
    correctIndex: 3,
    hint: 'Hãy so sánh tuổi thọ của ViewModel và Activity mỗi lần người dùng xoay màn hình thiết bị.',
    explanation:
      'Khi xoay màn hình, Activity cũ bị hủy để tạo Activity mới, nhưng ViewModel vẫn tiếp tục tồn tại. Nếu ViewModel giữ tham chiếu mạnh tới Activity hay View cũ, toàn bộ cây giao diện của Activity đã hủy không thể bị Garbage Collector giải phóng, dẫn đến Memory Leak nghiêm trọng. ViewModel vẫn chạy chung tiến trình và có thể nhận tham chiếu lúc tạo, nhưng việc làm vậy vi phạm quy tắc tuổi thọ vòng đời.',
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
      'Ngay mỗi lần người dùng xoay ngang hoặc thay đổi chế độ Dark Mode làm tái tạo Activity',
      'Khi Activity kết thúc vĩnh viễn như người dùng nhấn Back thoát màn hình hoặc gọi finish()',
      'Ngay khi người dùng nhấn nút Home khiến Activity chuyển sang trạng thái Stopped ở Background',
      'Mỗi khi UI ngừng thu thập dữ liệu từ StateFlow do đi qua khối repeatOnLifecycle ở onStop()',
    ],
    correctIndex: 1,
    hint: 'ViewModel chỉ thực sự bị dọn dẹp khi phạm vi chủ sở hữu của nó chấm dứt hẳn chứ không phải khi tạm ẩn hay tái tạo cấu hình.',
    explanation:
      'ViewModel chỉ bị dọn dẹp và gọi `onCleared()` khi chủ sở hữu phạm vi (ViewModelStoreOwner như Activity hoặc NavBackStackEntry) thực sự kết thúc vĩnh viễn, không phải khi xoay màn hình, đổi Dark Mode, xuống nền hay tạm dừng collect Flow. Trong `onCleared()`, `viewModelScope` cũng tự động bị hủy để dừng các coroutine đang chạy.',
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
      '`remember` chỉ giữ trạng thái qua recomposition; `rememberSaveable` giữ qua cả Configuration Change và Process Death nhờ lưu Bundle',
      '`remember` chỉ lưu được các kiểu dữ liệu nguyên thủy trong RAM, còn `rememberSaveable` lưu trực tiếp mọi đối tượng phức tạp xuống cơ sở dữ liệu Room',
      '`remember` tự động sống sót qua xoay màn hình giống ViewModel, còn `rememberSaveable` chỉ cần dùng khi muốn giữ dữ liệu sau khi gỡ và cài lại ứng dụng',
      '`remember` chia sẻ trạng thái giữa nhiều màn hình trong cùng NavGraph, còn `rememberSaveable` giới hạn trạng thái ở một Composable nhưng không kích hoạt vẽ lại UI',
    ],
    correctIndex: 0,
    hint: 'Hãy đối chiếu tuổi thọ của bộ nhớ Composition so với cơ chế SavedInstanceState (Bundle) khi Activity bị tái tạo.',
    explanation:
      '`remember` giữ giá trị trong bộ nhớ Composition qua các lần vẽ lại (recomposition), nhưng sẽ bị reset khi Activity tái tạo do xoay màn hình hoặc Process Death. `rememberSaveable` sử dụng cơ chế SavedInstanceState (Bundle) nên bảo toàn được các trạng thái UI nhẹ qua cả Configuration Change và Process Death (với kiểu tùy biến cần dùng Parcelize hoặc Saver). Cả hai đều phục vụ trạng thái cục bộ và vẫn kích hoạt recomposition bình thường.',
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
      'CompositionLocal — truyền ngầm chuỗi tìm kiếm xuống sâu trong cây giao diện mà không cần tham số',
      'State Restoration — tự động lưu chuỗi tìm kiếm vào SavedInstanceState mỗi khi người dùng nhập thêm một ký tự mới',
      'State Hoisting — nâng trạng thái lên thành phần cha giúp SearchBar stateless, dễ tái sử dụng và dễ kiểm thử',
      'Derived State — chỉ tính toán lại chuỗi hiển thị khi giá trị đầu vào thay đổi để giảm số lần recomposition thừa',
    ],
    correctIndex: 2,
    hint: 'Chú ý cách Composable con không tự giữ biến trạng thái nội bộ mà nhận giá trị hiện tại cùng một hàm callback từ bên ngoài.',
    explanation:
      'State Hoisting là mẫu thiết kế đưa trạng thái (`query`) và sự kiện thay đổi (`onQueryChange`) từ Composable con lên thành phần cha quản lý. Nhờ đó `SearchBar` trở thành stateless: có Single Source of Truth, dễ tái sử dụng ở nhiều màn hình và dễ kiểm thử. Ba phương án còn lại là các kỹ thuật Compose hoàn toàn khác (`CompositionLocal`, `rememberSaveable`, `derivedStateOf`).',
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
      'Vì `Bundle` chỉ hỗ trợ các kiểu nguyên thủy và `String`, không thể tuần tự hóa các đối tượng `Parcelable` hay `ArrayList`',
      'Vì `Bundle` truyền qua bộ đệm IPC (Binder) có giới hạn nhỏ (~1 MB), dữ liệu quá lớn sẽ gây `TransactionTooLargeException` và làm chậm UI',
      'Vì dữ liệu trong `Bundle` bị ghi trực tiếp xuống ổ đĩa công khai ở dạng văn bản thuần nên dễ bị các ứng dụng khác đọc lén',
      'Vì `Bundle` chỉ tồn tại tạm thời trong vài giây khi xoay màn hình và sẽ bị hệ điều hành xóa sạch ngay nếu ứng dụng xuống nền',
    ],
    correctIndex: 1,
    hint: 'Hãy nghĩ về kênh truyền dữ liệu giữa tiến trình ứng dụng và hệ điều hành Android (Binder) cùng giới hạn kích thước giao dịch của nó.',
    explanation:
      'Trên Android, dữ liệu `onSaveInstanceState` được tuần tự hóa và truyền qua Binder transaction với giới hạn tổng bộ đệm dùng chung chỉ khoảng 1 MB (khuyến nghị giữ dưới vài chục KB). Lưu danh sách lớn hoặc Bitmap dễ gây crash `TransactionTooLargeException` và tốn thời gian tuần tự hóa trên Main Thread. `Bundle` vẫn hỗ trợ `Parcelable`/`ArrayList` và tồn tại qua Process Death, nhưng chỉ nên lưu ID hoặc bộ lọc gọn nhẹ rồi nạp lại dữ liệu từ DB/Cache/API.',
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
      'Đẩy `home` lên đỉnh nhưng vẫn giữ lại `login` ngay bên dưới để người dùng có thể nhấn Back quay lại đổi tài khoản nhanh',
      'Giữ lại toàn bộ các màn hình mở trước `login`, chỉ tạm ẩn màn hình `login` khỏi giao diện mà không loại bỏ khỏi Back Stack',
      'Xóa toàn bộ mọi màn hình khác trong đồ thị điều hướng, đồng thời tạo lại một phiên bản `login` mới nằm bên dưới `home`',
      'Đẩy `home` lên đỉnh và gỡ cả `login` khỏi Back Stack, nên nhấn Back ở `home` sẽ không quay lại màn hình đăng nhập',
    ],
    correctIndex: 3,
    hint: 'Chú ý ý nghĩa của cờ `inclusive = true`: nó quyết định đích được nêu trong `popUpTo` có bị gỡ theo cùng hay được giữ lại.',
    explanation:
      'Tùy chọn `popUpTo("login")` kết hợp `inclusive = true` yêu cầu NavController gỡ bỏ mọi màn hình từ đỉnh ngăn xếp cho đến hết cả đích `login` trước khi mở `home`. Nếu đặt `inclusive = false` thì `login` mới được giữ lại bên dưới `home`. Nhờ `inclusive = true`, người dùng sau khi đăng nhập nhấn Back tại `home` sẽ không quay ngược lại form đăng nhập.',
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
      'Tránh đẩy thêm bản sao trùng lặp của cùng một màn hình lên đỉnh Back Stack nếu nó đang hiển thị sẵn',
      'Tự động lưu và khôi phục trạng thái cuộn của toàn bộ các tab khác khi chuyển qua lại giữa nhiều nhánh điều hướng',
      'Xóa sạch mọi màn hình nằm phía trên tab đích trong Back Stack để đưa người dùng quay về màn hình gốc của tab đó',
      'Tự động tái tạo lại thực thể ViewModel gắn với tab hiện tại nhằm làm mới dữ liệu mỗi khi người dùng chạm lại tab',
    ],
    correctIndex: 0,
    hint: 'Từ "SingleTop" gợi ý điều kiện kiểm tra phần tử đang nằm ngay trên đỉnh ngăn xếp trước khi đẩy thêm màn hình mới.',
    explanation:
      '`launchSingleTop = true` (tương tự cờ `FLAG_ACTIVITY_SINGLE_TOP`) đảm bảo nếu đích đến đã nằm sẵn trên đỉnh Back Stack thì không tạo thêm thực thể mới chồng lên trên. Các hành vi lưu/khôi phục trạng thái giữa các tab cần kết hợp `saveState`/`restoreState` cùng `popUpTo`, còn `launchSingleTop` không tự xóa màn hình khác hay tái tạo ViewModel.',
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
      'Trả về `null` vì URI thực tế chứa thêm query parameter `?source=push` không được khai báo trong `uriPattern`',
      'Gây lỗi `IllegalArgumentException` vì Deep Link dạng `https://` bắt buộc phải chuyển đổi sang custom scheme nội bộ',
      'Nhận giá trị kiểu `Int` là `8492`, được trích xuất từ placeholder `{productId}` trong đường dẫn URI',
      'Nhận chuỗi `"8492?source=push"` rồi lỗi ép kiểu `Int` vì phần query bị ghép vào path',
    ],
    correctIndex: 2,
    hint: 'Hãy xem cách bộ khớp URI của Jetpack Navigation tách riêng phần path chứa placeholder `{productId}` với các query parameter phụ không khai báo.',
    explanation:
      'NavDeepLink khớp phần path `https://ptitshop.vn/products/{productId}` và tách đúng phân đoạn path `8492` (tự bỏ qua phần query không khai báo `?source=push`), sau đó chuyển đổi sang kiểu `Int` theo định nghĩa `NavType.IntType`. Nhờ vậy màn hình chi tiết nhận đúng `productId = 8492`, không bị null hay lỗi ghép chuỗi query.',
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
      'A.onPause() -> A.onStop() -> B.onCreate() -> B.onStart() -> B.onResume(); nên đặt mọi thao tác ghi đĩa nặng trong A.onPause()',
      'A.onPause() -> B.onCreate() -> B.onStart() -> B.onResume() -> A.onStop(); nên giữ A.onPause() thật nhẹ để không làm chậm việc mở B',
      'B.onCreate() -> B.onStart() -> B.onResume() -> A.onPause() -> A.onStop(); nên A vẫn nhận tương tác cho đến khi B hiển thị xong',
      'A.onPause() -> B.onCreate() -> A.onStop() -> B.onStart() -> B.onResume(); nên B có thể đọc dữ liệu mà A vừa lưu trong A.onStop()',
    ],
    correctIndex: 1,
    hint: 'Activity B chỉ bắt đầu được khởi tạo sau khi A nhường tiêu điểm, nhưng A chỉ thực sự bị che khuất hoàn toàn khi nào?',
    explanation:
      'Android luôn đảm bảo A.onPause() hoàn tất trước khi tạo và hiển thị B (B.onCreate -> B.onStart -> B.onResume), sau đó khi B đã che khuất hoàn toàn A thì A.onStop() mới được gọi. Vì B phải chờ A.onPause() chạy xong mới bắt đầu khởi tạo, mọi tác vụ nặng như ghi database lớn hay gọi mạng tuyệt đối không được đặt trong `onPause()`, và B cũng không thể giả định A.onStop() đã chạy xong trước khi B khởi tạo.',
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
      'Cả dữ liệu trong `ViewModel` lẫn `SavedStateHandle` đều còn nguyên vì hệ điều hành tự chụp ảnh toàn bộ vùng nhớ heap của tiến trình trước khi thu hồi',
      'Dữ liệu trong `ViewModel` vẫn được giữ lại vì `ViewModelStore` gắn với vòng đời ứng dụng, còn `onSaveInstanceState` bị xóa do Activity đã hủy',
      'Cả `ViewModel` lẫn `SavedStateHandle` đều bị xóa trắng hoàn toàn sau Process Death, buộc ứng dụng phải luôn khởi chạy lại từ màn hình gốc',
      '`ViewModel` cũ bị hủy cùng tiến trình và mất biến trong RAM, nhưng dữ liệu đã lưu ở `SavedStateHandle` / `onSaveInstanceState` vẫn được khôi phục',
    ],
    correctIndex: 3,
    hint: 'Phân biệt thứ chỉ nằm trong vùng nhớ RAM của tiến trình ứng dụng với dữ liệu đã được tuần tự hóa và gửi cho tiến trình hệ thống giữ hộ.',
    explanation:
      'Đây là điểm phân biệt quan trọng bậc nhất giữa Configuration Change và Process Death. `ViewModel` chỉ tồn tại trong bộ nhớ RAM của tiến trình nên chỉ sống sót qua Configuration Change, KHÔNG sống sót qua Process Death. Ngược lại, dữ liệu tuần tự hóa qua `onSaveInstanceState` hoặc `SavedStateHandle` được tiến trình hệ thống Android giữ lại bên ngoài tiến trình ứng dụng để phục hồi khi người dùng quay lại từ Recents.',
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
      '`searchQuery` sống sót qua cả Configuration Change lẫn System-initiated Process Death và phát cập nhật qua StateFlow',
      '`searchQuery` được lưu bền vững trên bộ nhớ đĩa giống DataStore nên vẫn còn nguyên cả khi người dùng vuốt tắt ứng dụng khỏi Recents',
      '`savedStateHandle` chỉ giữ dữ liệu trong RAM khi xoay màn hình và sẽ bị đặt lại thành chuỗi rỗng nếu tiến trình bị hệ điều hành thu hồi ở nền',
      'Lời gọi `savedStateHandle["query"] = text` thực hiện ghi đồng bộ xuống SQLite nên bắt buộc phải bọc trong `withContext(Dispatchers.IO)`',
    ],
    correctIndex: 0,
    hint: 'Hãy nghĩ đến bản chất của `SavedStateHandle`: nó kết nối `ViewModel` với cơ chế lưu trạng thái tạm `SavedStateRegistry` (Bundle), không phải database bền vững.',
    explanation:
      '`SavedStateHandle` là bản đồ key-value tích hợp sẵn vào cơ chế `SavedStateRegistry` của Android, giúp `ViewModel` bảo toàn các trạng thái nhẹ qua cả Configuration Change và System-initiated Process Death đồng thời phát cập nhật qua `StateFlow`. Nó không phải lưu trữ bền vững nên khi người dùng chủ động vuốt đóng app khỏi Recents, trạng thái sẽ được làm mới; việc gán key-value diễn ra nhanh trong bộ nhớ nên không cần chuyển sang `Dispatchers.IO`.',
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
      'App Links / Universal Links xác thực chủ sở hữu trực tiếp bằng khóa ký ứng dụng cục bộ mà không cần đặt tệp xác minh nào trên máy chủ web',
      'Custom URI Scheme tự động chuyển hướng mượt sang trang web dự phòng trên trình duyệt nếu chưa cài app, nhưng bị giới hạn không truyền được query parameter',
      'App Links / Universal Links xác minh tên miền qua `assetlinks.json` / AASA, chống app giả chiếm link, bỏ hộp thoại chọn app và tự mở web nếu chưa cài',
      'Custom URI Scheme bị hệ điều hành chặn kích hoạt từ thông báo đẩy và tin nhắn, trong khi App Links hoạt động hoàn toàn offline không cần tên miền HTTPS',
    ],
    correctIndex: 2,
    hint: 'Hãy xét hai vấn đề lớn của `myshop://`: chuyện gì xảy ra nếu có ứng dụng khác cùng đăng ký scheme đó, và nếu người dùng chưa cài ứng dụng?',
    explanation:
      'Bất kỳ ứng dụng nào cũng có thể đăng ký cùng một Custom URI Scheme như `myshop://`, dễ gây xung đột (hiện hộp thoại chọn app) hoặc bị ứng dụng giả mạo chiếm quyền link, đồng thời báo lỗi nếu người dùng chưa cài app (không tự mở web fallback). Ngược lại, App Links (Android) và Universal Links (iOS) dùng HTTPS xác minh chủ sở hữu tên miền qua `/.well-known/assetlinks.json` hoặc `apple-app-site-association` (AASA), mở thẳng vào ứng dụng chính chủ và tự mở website nếu chưa cài app.',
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
      'Chặn hoàn toàn sự kiện nút Back ở màn hình `OrderDetail` để buộc người dùng chỉ thao tác trong đơn hàng hoặc bấm Home thoát ra',
      'Đóng ngay lập tức ứng dụng khi người dùng nhấn Back hoặc Up vì thực tế trước đó họ chưa đi qua màn hình chủ của ứng dụng',
      'Chuyển thẳng sang màn hình đăng nhập rồi tự động tải lại toàn bộ lịch sử phiên truy cập cũ từ lần mở ứng dụng gần nhất',
      'Dựng sẵn ngăn xếp điều hướng giả lập (`Home -> OrderList -> OrderDetail`) để khi nhấn Back/Up, người dùng lùi về màn hình cha hợp lý theo phân cấp ứng dụng',
    ],
    correctIndex: 3,
    hint: 'Nếu mở sâu vào trang chi tiết từ thông báo, người dùng bấm nút quay lại sẽ mong thấy màn hình cha trong ứng dụng hay bị văng đột ngột?',
    explanation:
      'Theo chuẩn UX điều hướng di động (Android Navigation Principles & TaskStackBuilder), khi đi vào sâu trong ứng dụng từ Deep Link ngoài hoặc Notification, hệ thống nên xây dựng Synthetic Back Stack chứa các màn hình cha theo cấu trúc phân cấp (ví dụ `Home -> OrderList -> OrderDetail`). Nhờ đó người dùng lùi về màn hình cha một cách tự nhiên thay vì bị khóa nút Back hay bị văng thẳng ra khỏi ứng dụng.',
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
      'Vì `lifecycleScope.launch` mặc định thực thi trên `Dispatchers.Default` nên thiếu `repeatOnLifecycle` sẽ gây lỗi cập nhật giao diện ngoài Main Thread',
      'Vì nếu không bọc, coroutine vẫn collect và cập nhật UI khi app đã xuống Background (Stopped); `repeatOnLifecycle` tự hủy ở `onStop()` và chạy lại ở `onStart()`',
      'Vì `StateFlow` chỉ phát giá trị một lần duy nhất cho mỗi coroutine nên cần `repeatOnLifecycle` để khởi tạo lại `ViewModel` mỗi khi người dùng quay lại màn hình',
      'Vì `lifecycleScope.launch` không tự hủy coroutine khi Activity đi vào `onDestroy()`, dễ làm rò rỉ bộ nhớ nếu không có `repeatOnLifecycle` giám sát vòng đời',
    ],
    correctIndex: 1,
    hint: 'Hãy kiểm tra thời điểm `lifecycleScope` tự hủy (onDestroy) so với thời điểm giao diện không còn hiển thị với người dùng (onStop).',
    explanation:
      'Bản thân `lifecycleScope` chạy trên `Dispatchers.Main.immediate` và có tự hủy khi `onDestroy()`, nhưng khi ứng dụng xuống nền (`onStop`), Activity chưa bị hủy nên `lifecycleScope.launch { collect }` vẫn tiếp tục thu thập dòng dữ liệu và cập nhật UI vô ích (tốn pin/CPU hoặc gây lỗi giao diện). `repeatOnLifecycle(Lifecycle.State.STARTED)` tự động bắt đầu collect ở `onStart()` và hủy coroutine collect ở `onStop()`, đảm bảo an toàn vòng đời.',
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
      'Vì thuộc tính này khóa cứng hướng hiển thị dọc và ngăn callback `onConfigurationChanged()` chạy khi xoay máy',
      'Vì nó khiến `ViewModel` mất khả năng sống sót qua các thay đổi cấu hình và buộc hệ điều hành gọi `onCleared()` liên tục mỗi khi người dùng đổi hướng máy',
      'Vì nó tắt tự động nạp lại tài nguyên thay thế (layout, ngôn ngữ, chủ đề) và che giấu lỗi thiếu State Restoration vốn vẫn vỡ khi gặp Process Death',
      'Vì nó vi phạm chính sách xuất bản của Google Play trên các phiên bản Android hiện đại và làm vô hiệu hóa hoàn toàn cơ chế `onSaveInstanceState()` ở Background',
    ],
    correctIndex: 2,
    hint: 'Xét hai hệ quả: hệ thống có còn tự động đổi layout/resource theo màn hình mới không, và cách này có cứu được dữ liệu khi gặp Process Death?',
    explanation:
      'Tự chặn tái tạo Activity bằng `android:configChanges` khiến Android không tự nạp lại tài nguyên thay thế (`layout-land`, `values-sw600dp`, tài nguyên đổi ngôn ngữ/chủ đề), buộc lập trình viên tự cập nhật thủ công trong `onConfigurationChanged()` rất dễ vỡ giao diện. Nghiêm trọng hơn, nó tạo cảm giác giả rằng "trạng thái không mất", khiến nhóm bỏ qua `ViewModel`/`SavedStateHandle`, để rồi ứng dụng vẫn mất sạch dữ liệu khi xảy ra Process Death ở Background.',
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
      'Vì `StateFlow` giữ và phát lại giá trị hiện tại cho bộ thu thập mới, thông báo lỗi cũ sẽ tự hiện lại một lần nữa sau khi Activity tái tạo',
      'Vì `StateFlow` chỉ phát giá trị mới khi trạng thái thay đổi bằng phép so sánh bằng nhau, nên cờ `showErrorSnackbar` sẽ bị bỏ qua ngay lần lỗi đầu tiên',
      'Vì khi xoay màn hình, `ViewModel` bị đặt lại toàn bộ các trường kiểu `Boolean` về giá trị mặc định `false` khiến thông báo lỗi biến mất đột ngột',
      'Vì không đánh dấu đã tiêu thụ sẽ khiến `repeatOnLifecycle` lặp recomposition vô hạn và đẩy thêm màn hình mới vào Back Stack',
    ],
    correctIndex: 0,
    hint: 'Nhớ rằng `StateFlow` luôn lưu giá trị mới nhất (replay = 1) và phát ngay giá trị đó cho bất kỳ giao diện nào vừa tái đăng ký thu thập.',
    explanation:
      '`StateFlow` có bản chất giữ trạng thái mới nhất (replay = 1). Khi Activity bị hủy và tạo lại sau khi xoay màn hình, UI đăng ký collect lại `StateFlow` và lập tức nhận lại giá trị `showErrorSnackbar = true` cũ chưa được xóa, khiến Snackbar/Toast hiển thị lặp lại lần hai. Giải pháp chuẩn theo khuyến nghị Android là mô hình hóa thông điệp kèm ID trong `UiState` và gọi hàm `onMessageShown(id)` về `ViewModel` để gỡ bỏ ngay sau khi hiển thị.',
    theory:
      'One-time UI events (Snackbar, điều hướng) đặt trong `StateFlow` phải được cập nhật trạng thái đã tiêu thụ thông qua callback về ViewModel để tránh phát lại khi UI tái đăng ký sau Configuration Change.',
    examTip:
      'Nhớ đặc tính `StateFlow` luôn phát lại giá trị cuối cho subscriber mới -> không clear event sau khi hiển thị = xoay máy hiện lại Toast/Snackbar!',
  },
];
