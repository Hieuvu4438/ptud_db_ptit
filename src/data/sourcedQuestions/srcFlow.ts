import type { RawQuestion } from '../../types/quiz';

export const SRC_FLOW_QUESTIONS: readonly RawQuestion[] = [
  {
    id: 'SRC-FLOW-01',
    topicId: 'MAD-FLOW',
    difficulty: 'easy',
    keywords: ['Lifecycle', 'Foreground'],
    question:
      'Trong vòng đời Activity trên Android, phương thức callback nào được hệ thống gọi đầu tiên ngay khi ứng dụng mất quyền tập trung tương tác (no longer has focus) ở Foreground?',
    options: [
      'onStart()',
      'onPause()',
      'onCreate()',
      'onStop()',
    ],
    correctIndex: 1,
    hint:
      'Hãy phân biệt thời điểm Activity vừa mất tiêu điểm tương tác ở Foreground với thời điểm màn hình bị che khuất hoàn toàn.',
    explanation:
      'Theo tài liệu và bài kiểm tra chính thức của Google Android Developers, `onPause()` luôn là callback đầu tiên được gọi khi Activity không còn giữ tiêu điểm tương tác (focus), ví dụ khi hộp thoại xuất hiện hoặc người dùng chuyển sang ứng dụng khác. `onStop()` chỉ chạy sau đó khi màn hình không còn hiển thị nữa, còn `onCreate()` và `onStart()` thuộc pha khởi chạy đi lên Foreground.',
    theory:
      'Trong Android Activity Lifecycle, `onPause()` đánh dấu thời điểm Activity rời khỏi trạng thái Resumed (mất focus), là nơi tạm dừng các thao tác cần tương tác trực tiếp.',
    examTip:
      'Thấy cụm từ "no longer has focus" (mất focus đầu tiên) thì chọn ngay `onPause()`, đừng nhầm với `onStop()` (no longer visible).',
    source: {
      name: 'Google Android Developers — Architecture Components Quiz',
      url: 'https://developer.android.com/courses/quizzes/android-basics-compose-unit-4-pathway-1/android-basics-compose-unit-4-pathway-1',
      license: 'CC BY 4.0',
      originalQuestion: 'Which method is first called when the app no longer has focus?',
    },
  },
  {
    id: 'SRC-FLOW-02',
    topicId: 'MAD-FLOW',
    difficulty: 'easy',
    keywords: ['Lifecycle', 'Background'],
    question:
      'Sau khi phương thức vòng đời nào hoàn tất trên Android, Activity được xem là không còn hiển thị trên màn hình (chuyển sang Background)?',
    options: [
      'onPause()',
      'onStart()',
      'onCreate()',
      'onStop()',
    ],
    correctIndex: 3,
    hint:
      'Một Activity có thể đã mất focus nhưng vẫn còn nhìn thấy một phần; chỉ khi qua bước nào tiếp theo nó mới hoàn toàn khuất khỏi màn hình?',
    explanation:
      'Sau khi `onStop()` được gọi, Activity không còn hiển thị (no longer visible) trên màn hình và ứng dụng chuyển sang trạng thái Background (Stopped). Ở thời điểm `onPause()`, Activity vẫn có thể hiển thị một phần (như khi có dialog bán trong suốt hoặc chế độ chia đôi màn hình), còn `onCreate()` và `onStart()` là các bước khởi tạo để hiển thị Activity.',
    theory:
      'Callback `onStop()` đánh dấu ranh giới Activity không còn nhìn thấy trên màn hình; lập trình viên nên giải phóng tài nguyên nặng hoặc lưu dữ liệu bền vững tại đây thay vì dồn vào `onPause()`.',
    examTip:
      'Phân biệt cặp kinh điển: mất focus -> `onPause()`; không còn nhìn thấy trên màn hình -> `onStop()`.',
    source: {
      name: 'Google Android Developers — Architecture Components Quiz',
      url: 'https://developer.android.com/courses/quizzes/android-basics-compose-unit-4-pathway-1/android-basics-compose-unit-4-pathway-1',
      license: 'CC BY 4.0',
      originalQuestion: 'After ___, the app is no longer visible on screen.',
    },
  },
  {
    id: 'SRC-FLOW-03',
    topicId: 'MAD-FLOW',
    difficulty: 'easy',
    keywords: ['Deep Link', 'Navigation'],
    question:
      'Trong kiến trúc điều hướng của Jetpack Navigation, thành phần nào cho phép đưa người dùng đi thẳng trực tiếp đến một màn hình đích (destination) cụ thể bên trong ứng dụng?',
    options: [
      'Deep link',
      'Back stack',
      'Named argument',
      'Route',
    ],
    correctIndex: 0,
    hint:
      'Cơ chế này ánh xạ một liên kết từ bên ngoài (trình duyệt, thông báo) thẳng tới đúng màn hình đích trong Navigation Graph.',
    explanation:
      'Theo khóa học Jetpack Compose của Google Android Developers, Deep Link là cơ chế dẫn người dùng trực tiếp vào một màn hình đích cụ thể bên trong ứng dụng (từ trình duyệt, email hoặc thông báo) mà không phải tự bấm qua nhiều bước từ màn hình chủ. Route chỉ là chuỗi định danh đích trong NavGraph, Named argument dùng để truyền dữ liệu kèm theo, còn Back stack lưu lịch sử điều hướng.',
    theory:
      'Deep Link cho phép liên kết trực tiếp từ một URI bên ngoài hoặc thông báo hệ thống vào đúng destination tương ứng trong Navigation Graph của ứng dụng.',
    examTip:
      'Đọc thấy "takes you directly to a specific destination within the app" -> chọn ngay Deep Link.',
    source: {
      name: 'Google Android Developers — Architecture and State Quiz',
      url: 'https://developer.android.com/courses/quizzes/jetpack-compose-for-android-developers-3/jetpack-compose-for-android-developers-3',
      license: 'CC BY 4.0',
      originalQuestion: 'A ___ takes you directly to a specific destination within the app.',
    },
  },
  {
    id: 'SRC-FLOW-04',
    topicId: 'MAD-FLOW',
    difficulty: 'easy',
    keywords: ['Navigation'],
    question:
      'Trong Jetpack Compose Navigation, thành phần Composable nào đóng vai trò khung chứa quyết định màn hình nào đang được hiển thị dựa trên route hiện tại?',
    options: [
      'NavController',
      'NavOptions',
      'NavHost',
      'NavGraph',
    ],
    correctIndex: 2,
    hint:
      'Trong Compose Navigation, hãy phân biệt đối tượng giữ trạng thái điều hướng với hàm Composable thực sự làm khung hiển thị màn hình.',
    explanation:
      '`NavHost` là hàm Composable thực sự đảm nhiệm việc ánh xạ các `route` trong đồ thị điều hướng tới nội dung Composable tương ứng và hiển thị màn hình ứng với route hiện tại (bắt buộc khai báo `startDestination`). Ngược lại, `NavController` là đối tượng giữ trạng thái điều hướng, `NavGraph` là tập hợp cấu trúc dữ liệu các destination, còn `NavOptions` chứa các tùy chọn chuyển trang như `launchSingleTop` hay `popUpTo`.',
    theory:
      'Trong Navigation Compose, `NavHost` đóng vai trò vùng chứa giao diện hiển thị destination hiện hành, liên kết chặt với `NavHostController` và danh sách các nhánh `composable(route)`.',
    examTip:
      'Nhớ rõ vai trò: `NavHost` là Composable HIỂN THỊ màn hình theo route; `NavController` là bộ ĐIỀU KHIỂN chuyển route.',
    source: {
      name: 'Google Android Developers — Navigation in Jetpack Compose Quiz',
      url: 'https://developer.android.com/courses/quizzes/android-basics-compose-unit-4-pathway-2/android-basics-compose-unit-4-pathway-2',
      license: 'CC BY 4.0',
      originalQuestion:
        '___ is a composable that manages which screen is displayed based on a given route.',
    },
  },
  {
    id: 'SRC-FLOW-05',
    topicId: 'MAD-FLOW',
    difficulty: 'easy',
    keywords: ['Back Stack', 'Navigation'],
    question:
      'Khi sử dụng `NavController` trong Jetpack Navigation, phương thức nào được gọi để gỡ bỏ (xóa) một hoặc nhiều màn hình khỏi Back Stack nhằm quay về đích trước đó?',
    options: [
      'popToStartDestination()',
      'popBackStack()',
      'popComposable()',
      'popToBackStack()',
    ],
    correctIndex: 1,
    hint:
      'Trong cấu trúc ngăn xếp lưu lịch sử màn hình, hãy tìm tên hàm của NavController mang nghĩa lấy (pop) phần tử ra khỏi ngăn xếp quay lui.',
    explanation:
      '`NavController.popBackStack()` là API chuẩn dùng để gỡ màn hình hiện tại (hoặc nhiều màn hình cho tới một `route` chỉ định với cờ `inclusive`) khỏi Back Stack và hiển thị lại màn hình nằm ngay bên dưới. Các tên hàm `popToStartDestination()`, `popComposable()` và `popToBackStack()` không tồn tại trong API chuẩn của `NavController`.',
    theory:
      'Để điều hướng tiến tới màn hình mới ta dùng `navigate(route)`, còn để gỡ một hoặc nhiều destination khỏi Back Stack ta gọi `popBackStack()`.',
    examTip:
      'Cặp hàm cốt lõi của `NavController`: đi tới là `navigate()`, rút lui/xóa khỏi Back Stack là `popBackStack()`.',
    source: {
      name: 'Google Android Developers — Navigation in Jetpack Compose Quiz',
      url: 'https://developer.android.com/courses/quizzes/android-basics-compose-unit-4-pathway-2/android-basics-compose-unit-4-pathway-2',
      license: 'CC BY 4.0',
      originalQuestion: 'The ___ method removes one or more screens from the backstack.',
    },
  },
  {
    id: 'SRC-FLOW-06',
    topicId: 'MAD-FLOW',
    difficulty: 'easy',
    keywords: ['State Management'],
    question:
      'Trong Jetpack Compose, hàm Composable nào được sử dụng để lưu giữ đối tượng (cả đối tượng khả biến lẫn bất biến) trong bộ nhớ Composition xuyên suốt các lần recomposition?',
    options: [
      'remember',
      'mutableStateOf',
      'mutableListOf',
      'mutable',
    ],
    correctIndex: 0,
    hint:
      'Hàm này không tự theo dõi thay đổi kiểu State mà giúp Composition ghi nhớ lại đối tượng đã tạo để không bị khởi tạo lại sau mỗi lần vẽ lại.',
    explanation:
      'Hàm `remember` ghi nhớ giá trị được tính ở lần Initial Composition và trả về lại đúng đối tượng đó qua các lần recomposition tiếp theo (hỗ trợ cả đối tượng mutable lẫn immutable). Nếu chỉ dùng `mutableStateOf` mà không bọc trong `remember`, biến trạng thái sẽ bị tạo mới và đặt lại giá trị ban đầu sau mỗi lần Composable vẽ lại, còn `mutableListOf` là hàm tạo collection thông thường của Kotlin.',
    theory:
      'Trong Jetpack Compose, `remember` giữ đối tượng trong Composition qua các đợt recomposition, thường kết hợp cùng `mutableStateOf` để vừa lưu giữ vừa kích hoạt cập nhật UI khi giá trị đổi.',
    examTip:
      'Phân biệt kỹ: `mutableStateOf` giúp Compose THEO DÕI thay đổi; `remember` giúp Compose NHỚ giá trị qua mỗi lần recompose.',
    source: {
      name: 'Google Android Developers — Architecture and State Quiz',
      url: 'https://developer.android.com/courses/quizzes/jetpack-compose-for-android-developers-3/jetpack-compose-for-android-developers-3',
      license: 'CC BY 4.0',
      originalQuestion:
        'Store objects in the composition by using the ___ composable function, which can be used to store both mutable and immutable objects.',
    },
  },
  {
    id: 'SRC-FLOW-07',
    topicId: 'MAD-FLOW',
    difficulty: 'easy',
    keywords: ['Configuration Change', 'State Restoration', 'State Management'],
    question:
      'Trong Jetpack Compose, để khai báo một biến trạng thái cục bộ có thể bảo toàn giá trị xuyên suốt một Configuration Change (như xoay màn hình), lập trình viên cần dùng hàm nào?',
    options: [
      'remember {}',
      'derivedStateOf {}',
      'rememberUpdatedState()',
      'rememberSaveable {}',
    ],
    correctIndex: 3,
    hint:
      'Trạng thái giữ trong Composition sẽ mất khi Activity bị hủy và tạo lại lúc xoay máy — hãy chọn biến thể lưu được vào SavedInstanceState.',
    explanation:
      '`rememberSaveable {}` hoạt động tương tự `remember {}` nhưng tự động lưu các kiểu dữ liệu có thể đặt vào `Bundle` (hoặc dùng `Saver` tùy chỉnh), nhờ đó giá trị được khôi phục nguyên vẹn sau Configuration Change (xoay màn hình, đổi ngôn ngữ) cũng như Process Death. Ngược lại, `remember {}`, `derivedStateOf {}` và `rememberUpdatedState()` chỉ tồn tại trong bộ nhớ Composition hiện tại và sẽ mất giá trị khi Activity bị tái tạo.',
    theory:
      '`rememberSaveable` mở rộng khả năng của `remember` bằng cơ chế SavedInstanceState, bảo đảm State Restoration cho trạng thái UI cục bộ khi xảy ra Configuration Change.',
    examTip:
      'Cần sống sót qua xoay màn hình trong Compose -> chọn ngay `rememberSaveable {}` thay vì `remember {}`.',
    source: {
      name: 'Google Android Developers — Architecture Components Quiz',
      url: 'https://developer.android.com/courses/quizzes/android-basics-compose-unit-4-pathway-1/android-basics-compose-unit-4-pathway-1',
      license: 'CC BY 4.0',
      originalQuestion:
        'To save a value that needs to survive a configuration change, declare its variables with ___.',
    },
  },
  {
    id: 'SRC-FLOW-08',
    topicId: 'MAD-FLOW',
    difficulty: 'medium',
    keywords: ['Lifecycle', 'Foreground'],
    question:
      'Một hộp thoại hệ thống (system dialog) hoặc Activity dạng hộp thoại bán trong suốt xuất hiện trên màn hình và chỉ che khuất một phần của Activity hiện tại. Phương thức vòng đời nào của Activity phía sau sẽ được gọi và lý do chính xác là gì?',
    options: [
      'onStop() vì Activity không cần nhận sự kiện chạm từ người dùng trong lúc hộp thoại đang mở',
      'onResume() vì Activity phải tiếp tục xử lý thao tác chạm để vẽ hộp thoại lên phía trên',
      'onPause() vì Activity vẫn đang hiển thị một phần trên màn hình nhưng không còn giữ focus tương tác',
      'onDestroy() vì hệ thống lập tức hủy mọi Activity không còn giữ tiêu điểm ở Foreground',
    ],
    correctIndex: 2,
    hint:
      'Activity phía sau vẫn còn hiển thị một phần nên chưa vào trạng thái ẩn hoàn toàn, nhưng người dùng không thể chạm trực tiếp vào nó lúc này.',
    explanation:
      'Khi một hộp thoại hệ thống (như hộp thoại xin quyền) hoặc một Activity bán trong suốt chỉ che một phần màn hình và lấy mất quyền tập trung tương tác, Activity phía sau vẫn còn nhìn thấy (visible) nên hệ thống KHÔNG gọi `onStop()` hay `onDestroy()`. Tuy nhiên, vì nó không còn nhận tương tác trực tiếp (mất focus), hệ thống gọi `onPause()`. Khi hộp thoại đóng lại, hệ thống gọi thẳng `onResume()` để khôi phục focus.',
    theory:
      'Trạng thái Paused xảy ra khi Activity còn hiển thị một phần ở Foreground nhưng mất tiêu điểm tương tác; chỉ khi bị che khuất hoàn toàn hệ thống mới tiến tiếp sang `onStop()`.',
    examTip:
      'Hộp thoại che một phần màn hình (partially obscuring) = vẫn thấy nhưng mất focus -> chỉ gọi `onPause()`, KHÔNG gọi `onStop()`.',
    source: {
      name: 'Google Android Developers — Navigate Between Screens Quiz',
      url: 'https://developer.android.com/courses/quizzes/android-basics-kotlin-unit-3-pathway-1/android-basics-kotlin-unit-3-pathway-1',
      license: 'CC BY 4.0',
      originalQuestion:
        'Which activity lifecycle method would be called if a dialog appears onscreen, partially obscuring an activity?',
    },
  },
  {
    id: 'SRC-FLOW-09',
    topicId: 'MAD-FLOW',
    difficulty: 'medium',
    keywords: ['Lifecycle', 'Foreground', 'Background'],
    question:
      'Giả sử người dùng mở một Activity từ đầu, sử dụng trên màn hình rồi nhấn nút Back để thoát và kết thúc hoàn toàn Activity đó. Thứ tự gọi chính xác của bốn callback `onCreate()`, `onStart()`, `onStop()`, `onDestroy()` là gì?',
    options: [
      'onCreate(), onStart(), onStop(), onDestroy()',
      'onStart(), onCreate(), onStop(), onDestroy()',
      'onCreate(), onStart(), onDestroy(), onStop()',
      'onStart(), onCreate(), onDestroy(), onStop()',
    ],
    correctIndex: 0,
    hint:
      'Hãy áp dụng tính đối xứng của vòng đời Activity: khởi tạo trước rồi mới hiển thị, còn khi đóng thì ẩn khỏi màn hình trước rồi mới hủy.',
    explanation:
      'Khi Activity được khởi tạo và đi lên Foreground, hệ thống gọi `onCreate()` -> `onStart()` (-> `onResume()`). Khi Activity bị đóng hoàn toàn và đi xuống Background để kết thúc, hệ thống đi theo chiều ngược đối xứng: (`onPause()` ->) `onStop()` -> `onDestroy()`. Mọi thứ tự đảo `onStart()` trước `onCreate()` hoặc `onDestroy()` trước `onStop()` đều sai với sơ đồ vòng đời chuẩn của Android.',
    theory:
      'Vòng đời đầy đủ của một Activity diễn ra đối xứng từ khởi tạo đến hủy bỏ: `onCreate()` -> `onStart()` -> `onResume()` -> `onPause()` -> `onStop()` -> `onDestroy()`.',
    examTip:
      'Kiểm tra nhanh hai đầu mút: `onCreate()` luôn đứng trước `onStart()`, và `onStop()` luôn đứng trước `onDestroy()`.',
    source: {
      name: 'Google Android Developers — Navigate Between Screens Quiz',
      url: 'https://developer.android.com/courses/quizzes/android-basics-kotlin-unit-3-pathway-1/android-basics-kotlin-unit-3-pathway-1',
      license: 'CC BY 4.0',
      originalQuestion:
        'If you open an app, and then leave the app using the back button, in which order were the following activity lifecycle methods called?',
    },
  },
  {
    id: 'SRC-FLOW-10',
    topicId: 'MAD-FLOW',
    difficulty: 'medium',
    keywords: ['ViewModel', 'Configuration Change', 'Lifecycle'],
    question:
      'Theo cơ chế quản lý phạm vi vòng đời của Android Architecture Components, một `ViewModel` gắn với Activity sẽ bị hủy (gọi `onCleared()`) vào thời điểm nào?',
    options: [
      'Luôn bị hủy ngay sau khi Activity đi vào trạng thái `onStop()` lúc xuống nền',
      'Luôn bị hủy mỗi khi Activity gọi `onDestroy()`, kể cả lúc người dùng xoay màn hình',
      'Luôn bị hủy ngay sau khi Activity gọi `onPause()` khi xuất hiện hộp thoại hệ thống',
      'Chỉ bị hủy sau khi Activity gọi `onDestroy()` trong trường hợp không phải Configuration Change',
    ],
    correctIndex: 3,
    hint:
      'Hãy nhớ mục tiêu cốt lõi của ViewModel trong Android Architecture Components: nó có bị hủy cùng Activity khi người dùng xoay màn hình không?',
    explanation:
      '`ViewModel` được thiết kế đặc biệt để tồn tại vượt qua quá trình hủy và tạo lại Activity do Configuration Change (ví dụ xoay ngang thiết bị). Vì vậy, khi Activity chạy `onDestroy()` do xoay máy, `ViewModel` vẫn sống nguyên vẹn; nó chỉ thực sự bị hủy và gọi `onCleared()` sau `onDestroy()` khi Activity kết thúc vĩnh viễn (finish).',
    theory:
      'Vòng đời của `ViewModel` kéo dài từ lúc được yêu cầu lần đầu cho tới khi chủ sở hữu phạm vi (Activity/Fragment/NavBackStackEntry) kết thúc hẳn, bỏ qua các đợt hủy do Configuration Change.',
    examTip:
      'Đừng bị lừa bởi "always after onDestroy": phải có điều kiện "không phải Configuration Change" thì `ViewModel` mới bị hủy!',
    source: {
      name: 'Google Android Developers — Architecture Components (Kotlin) Quiz',
      url: 'https://developer.android.com/courses/quizzes/android-basics-kotlin-unit-3-pathway-3/android-basics-kotlin-unit-3-pathway-3',
      license: 'CC BY 4.0',
      originalQuestion: 'A ViewModel is destroyed after which of the following ?',
    },
  },
  {
    id: 'SRC-FLOW-11',
    topicId: 'MAD-FLOW',
    difficulty: 'medium',
    keywords: ['Navigation', 'Back Stack'],
    question:
      'Khi thiết kế điều hướng chuẩn trên Android bằng Jetpack Compose Navigation, phát biểu nào mô tả chính xác sự khác biệt giữa nút Back và nút Up?',
    options: [
      'Nút Back thuộc thanh `AppBar` ở phía trên, còn nút Up là nút hệ thống nằm ở cạnh dưới màn hình',
      'Nút Back là nút điều hướng do hệ điều hành cung cấp, còn nút Up nằm trong `AppBar` và có thể hiện hoặc ẩn tùy theo màn hình hiện tại',
      'Nút Back chỉ xuất hiện khi ứng dụng cài thư viện Jetpack Navigation, còn nút Up luôn tự động điều hướng không cần lập trình xử lý',
      'Nút Up luôn đóng hoàn toàn ứng dụng về màn hình chính, còn nút Back chỉ quay về màn hình khởi đầu của đồ thị',
    ],
    correctIndex: 1,
    hint:
      'Hãy đối chiếu xem điều khiển nào do hệ điều hành cung cấp trên toàn thiết bị và điều khiển nào nằm trong thanh tiêu đề của riêng ứng dụng.',
    explanation:
      'Trên Android, nút Back (hoặc cử chỉ vuốt cạnh) là điều khiển cấp hệ thống luôn hiện diện để lùi theo Back Stack, trong khi nút Up (mũi tên quay lại) là một phần của `TopAppBar` trong ứng dụng. Lập trình viên chủ động quyết định ẩn nút Up ở màn hình gốc (`startDestination`) và chỉ hiển thị khi có màn hình trước đó trong Back Stack (`navController.previousBackStackEntry != null`), đồng thời phải gắn sự kiện `navigateUp()`.',
    theory:
      'Nút Back thuộc hệ thống điều hướng toàn thiết bị, còn nút Up thuộc thanh `AppBar` của ứng dụng giúp điều hướng ngược theo phân cấp màn hình và không hiển thị ở màn hình khởi đầu.',
    examTip:
      'Phân biệt nhanh: Back = nút/cử chỉ HỆ THỐNG; Up = mũi tên trên APP BAR (ẩn ở startDestination, cần gắn `navigateUp()`).',
    source: {
      name: 'Google Android Developers — Navigation in Jetpack Compose Quiz',
      url: 'https://developer.android.com/courses/quizzes/android-basics-compose-unit-4-pathway-2/android-basics-compose-unit-4-pathway-2',
      license: 'CC BY 4.0',
      originalQuestion: 'Which of the following are true about the Back and Up buttons?',
    },
  },
  {
    id: 'SRC-FLOW-12',
    topicId: 'MAD-FLOW',
    difficulty: 'medium',
    keywords: ['Navigation', 'State Management'],
    question:
      'Trong khuyến nghị thiết kế chính thức của Jetpack Compose Navigation, vì sao lập trình viên KHÔNG nên truyền trực tiếp đối tượng `NavHostController` xuống từng màn hình Composable con?',
    options: [
      'Vì `NavHostController` không triển khai cơ chế ổn định (stability) nên luôn kích hoạt recomposition toàn bộ cây UI ở mỗi khung hình',
      'Vì truyền `NavHostController` qua nhiều tầng Composable khiến các destination con tự động bị loại khỏi đồ thị điều hướng hiện tại',
      'Vì truyền lambda sự kiện thay cho `NavHostController` giúp Composable con độc lập, dễ tái sử dụng, dễ `@Preview` và dễ kiểm thử',
      'Vì `NavHostController` chỉ hoạt động trong phạm vi `ViewModel` và không thể khởi tạo bằng `rememberNavController()` ở tầng giao diện',
    ],
    correctIndex: 2,
    hint:
      'Hãy nghĩ đến khả năng tái sử dụng, xem trước (@Preview) và viết kiểm thử đơn vị khi một màn hình con bị phụ thuộc chặt vào thư viện điều hướng.',
    explanation:
      'Theo nguyên tắc Single Source of Truth và tách biệt mối quan tâm của Google Android Developers, mọi lời gọi `navController.navigate()` nên tập trung tại một chỗ (thường là trong `NavHost`). Truyền lambda sự kiện như `onOrderClicked: () -> Unit` xuống Composable con thay vì `NavHostController` giúp màn hình con không phụ thuộc thư viện Navigation, hiển thị `@Preview` mượt mà và kiểm thử UI độc lập dễ dàng. Bản thân `NavHostController` được khởi tạo bằng `rememberNavController()` ở tầng Compose, không gây loại destination khỏi đồ thị hay tự ép recompose toàn cây mỗi khung hình.',
    theory:
      'Không truyền `NavHostController` trực tiếp xuống từng Composable; hãy nâng sự kiện điều hướng (hoist navigation callbacks) lên tầng `NavHost` để giữ Composable thuần khiết và dễ kiểm thử.',
    examTip:
      'Best practice Compose Navigation: truyền lambda (`onNavigateNext: () -> Unit`), KHÔNG truyền thẳng `navController` vào màn hình con.',
    source: {
      name: 'Google Android Developers — Navigation in Jetpack Compose Quiz',
      url: 'https://developer.android.com/courses/quizzes/android-basics-compose-unit-4-pathway-2/android-basics-compose-unit-4-pathway-2',
      license: 'CC BY 4.0',
      originalQuestion:
        "It's considered best practice to not pass a NavHostController to individual composables.",
    },
  },
  {
    id: 'SRC-FLOW-13',
    topicId: 'MAD-FLOW',
    difficulty: 'medium',
    keywords: ['State Management'],
    question:
      'Trong kiến trúc giao diện khai báo (Jetpack Compose), nhận định nào sau đây phản ánh đúng đặc điểm cốt lõi của mô hình Luồng Dữ Liệu Một Chiều (Unidirectional Data Flow — UDF)?',
    options: [
      'Mỗi Composable có thể tự do sửa đổi trực tiếp nhiều bản sao trạng thái độc lập để cập nhật nhanh các nhánh giao diện riêng lẻ',
      'Trạng thái dữ liệu và logic vẽ giao diện được gộp chặt trong cùng một hàm nhằm loại bỏ nhu cầu truyền callback sự kiện ngược lên',
      'Các thay đổi trạng thái được gom vào hàng đợi cục bộ và chỉ đồng bộ lại lên giao diện khi người dùng thực hiện chuyển màn hình',
      'Chỉ tồn tại một nguồn chân lý duy nhất (Single Source of Truth) cho trạng thái, giảm lỗi bất đồng bộ và dễ kiểm thử cô lập',
    ],
    correctIndex: 3,
    hint:
      'Theo nguyên tắc "State flows down, events flow up", chỉ có bao nhiêu nơi nắm quyền thay đổi trạng thái, và điều đó giúp gì cho kiểm thử?',
    explanation:
      'Trong Unidirectional Data Flow (UDF), trạng thái luôn chảy một chiều từ trên xuống (State Holder -> UI) còn sự kiện tương tác chảy một chiều từ dưới lên (UI -> State Holder). Do chỉ có một nguồn chân lý duy nhất quản lý và cập nhật trạng thái, ứng dụng tránh được xung đột đồng bộ giữa nhiều bản sao dữ liệu, cập nhật UI tức thì và dễ viết unit test cho logic trạng thái tách rời khỏi UI.',
    theory:
      'Unidirectional Data Flow (UDF) tuân theo quy tắc "State flows down, events flow up", đảm bảo Single Source of Truth, tính đóng gói trạng thái và khả năng kiểm thử cao.',
    examTip:
      'Gặp câu hỏi về UDF: tìm ngay cụm từ "Single Source of Truth" (một nguồn chân lý duy nhất) và "giảm lỗi trạng thái không nhất quán".',
    source: {
      name: 'Google Android Developers — Architecture and State Quiz',
      url: 'https://developer.android.com/courses/quizzes/jetpack-compose-for-android-developers-3/jetpack-compose-for-android-developers-3',
      license: 'CC BY 4.0',
      originalQuestion: 'Which of the following is true about unidirectional data flow (UDF):',
    },
  },
  {
    id: 'SRC-FLOW-14',
    topicId: 'MAD-FLOW',
    difficulty: 'medium',
    keywords: ['Lifecycle'],
    question:
      'Trong vòng đời của Android Fragment, tác vụ nào sau đây là nhiệm vụ chính xác nên thực hiện bên trong phương thức `onCreateView()`?',
    options: [
      'Cấu hình các mục hiển thị trên thanh Options Menu và xử lý sự kiện bấm menu hệ thống',
      'Thực hiện inflate tệp layout XML (hoặc khởi tạo ViewBinding gốc) và trả về đối tượng View gốc của Fragment',
      'Thiết lập Adapter cho `RecyclerView` và đăng ký các listener cho từng nút bấm con trong giao diện',
      'Thu thập dữ liệu dài hạn từ cơ sở dữ liệu Room và thực hiện gọi REST API đồng bộ trên luồng chính',
    ],
    correctIndex: 1,
    hint:
      'Trong vòng đời Fragment, hãy tách rạch ròi bước tạo/inflate cây View ban đầu với bước cấu hình Adapter và listener khi cây View đã sẵn sàng.',
    explanation:
      'Theo quy chuẩn vòng đời Fragment của Google Android Developers, `onCreateView()` chỉ nên tập trung vào việc inflate cây layout XML (ví dụ `FragmentBinding.inflate(...)`) và trả về `binding.root`. Các thao tác gán thuộc tính chi tiết cho View con như gắn `RecyclerView.Adapter`, `onClickListener` hay quan sát trạng thái nên đặt ở `onViewCreated()`, khi cây View đã được đảm bảo khởi tạo hoàn chỉnh.',
    theory:
      'Trong Fragment Lifecycle, `onCreateView()` chịu trách nhiệm inflate và trả về root View, còn `onViewCreated()` là nơi an toàn để cấu hình các View con, gắn adapter và đăng ký observer.',
    examTip:
      'Phân rạch ròi cặp đôi Fragment: `onCreateView()` = Inflate layout; `onViewCreated()` = Gắn adapter, binding thuộc tính và listener.',
    source: {
      name: 'Google Android Developers — Introduction to the Navigation Component Quiz',
      url: 'https://developer.android.com/courses/quizzes/android-basics-kotlin-unit-3-pathway-2/android-basics-kotlin-unit-3-pathway-2',
      license: 'CC BY 4.0',
      originalQuestion:
        'In the fragment lifecycle, which of the following tasks should be performed in onCreateView()?',
    },
  },
  {
    id: 'SRC-FLOW-15',
    topicId: 'MAD-FLOW',
    difficulty: 'medium',
    keywords: ['ViewModel', 'State Management', 'Configuration Change'],
    question:
      'Vì sao các thành phần giữ dữ liệu có thể quan sát như `LiveData` hoặc `StateFlow` nên được khởi tạo và lưu trữ trong `ViewModel` thay vì đặt trực tiếp trong Activity hoặc Fragment (UI Controller)?',
    options: [
      'Để dữ liệu sống sót qua Configuration Change khi UI Controller tái tạo, hỗ trợ quan sát an toàn theo vòng đời và tách logic khỏi giao diện',
      'Vì hệ thống Android chỉ cho phép thu thập dữ liệu từ `LiveData` hoặc `StateFlow` khi đối tượng đó được khai báo bên trong một `ViewModel`',
      'Vì đặt trong `ViewModel` giúp dữ liệu tự động lưu xuống bộ nhớ đĩa và được khôi phục nguyên vẹn kể cả sau khi hệ điều hành thu hồi tiến trình',
      'Vì `ViewModel` luôn chạy mọi thao tác cập nhật `LiveData` trên luồng nền cố định nên ngăn được hoàn toàn nguy cơ chặn Main Thread',
    ],
    correctIndex: 0,
    hint:
      'Hãy đối chiếu vòng đời của Activity/Fragment với vòng đời của ViewModel khi xảy ra xoay màn hình và nguyên tắc tách biệt lớp UI khỏi logic.',
    explanation:
      'Khởi tạo và lưu `LiveData`/`StateFlow` trong `ViewModel` giải quyết đồng thời ba mục tiêu kiến trúc: bảo toàn dữ liệu không bị hủy cùng Activity/Fragment khi xảy ra Configuration Change, cho phép UI Controller quan sát dữ liệu an toàn theo vòng đời (`LiveData` tự nhận thức vòng đời khi `observe`, còn `StateFlow` thu thập an toàn qua `repeatOnLifecycle`/`collectAsStateWithLifecycle()`), và tách rời logic xử lý dữ liệu khỏi UI Controller. Lưu ý rằng `ViewModel` giữ dữ liệu trong RAM (không tự lưu xuống đĩa qua Process Death) và không tự ép mọi tác vụ sang luồng nền.',
    theory:
      'UI Controller (Activity/Fragment) chỉ nên đảm nhận vẽ giao diện và chuyển tiếp sự kiện; dữ liệu quan sát (`LiveData`/`StateFlow`) phải được quản lý trong `ViewModel` để sống sót qua Configuration Change.',
    examTip:
      'UI Controller chỉ vẽ UI và bắt sự kiện; mọi `LiveData`/`StateFlow` phải đặt trong `ViewModel` để không mất dữ liệu khi xoay máy.',
    source: {
      name: 'Google Android Developers — Architecture Components (Kotlin) Quiz',
      url: 'https://developer.android.com/courses/quizzes/android-basics-kotlin-unit-3-pathway-3/android-basics-kotlin-unit-3-pathway-3',
      license: 'CC BY 4.0',
      originalQuestion:
        'Why should you initialize and store LiveData in your ViewModel instead of a UI Controller?',
    },
  },
  {
    id: 'SRC-FLOW-16',
    topicId: 'MAD-FLOW',
    difficulty: 'hard',
    keywords: ['Navigation', 'Back Stack'],
    question:
      'Quan sát đoạn mã điều hướng Safe Args giữa hai màn hình `BooksList` và `NotesList` trong ứng dụng ghi chú dưới đây. Nhận định nào sau đây mô tả CHÍNH XÁC cấu hình trong tệp Navigation Graph?',
    codeSnippet: `val action = BooksListFragmentDirections
    .actionBooksListToNotesList(bookIndex = index)
holder.view.findNavController().navigate(action)`,
    options: [
      'Tham số `bookIndex` được khai báo là `<argument>` thuộc về đích nguồn `BooksListFragment` chứ không thuộc `NotesListFragment`',
      'Đoạn mã trên tự động xóa `BooksListFragment` khỏi Back Stack ngay cả khi đồ thị không khai báo thuộc tính `popUpTo`',
      'Chỉ có `NotesListFragment` là destination trong Navigation Graph, còn `BooksListFragment` là một Activity độc lập bên ngoài đồ thị',
      'Cả `BooksList` và `NotesList` đều là destination có action nối giữa chúng, và tham số `bookIndex` được khai báo ở đích đến `NotesList`',
    ],
    correctIndex: 3,
    hint:
      'Với Safe Args, hãy xác định màn hình nào khởi phát hành động điều hướng (<action>) và màn hình nào nhận dữ liệu đầu vào (<argument>).',
    explanation:
      'Trong Safe Args của Jetpack Navigation, lớp `BooksListFragmentDirections` và hàm `actionBooksListToNotesList(bookIndex = index)` được sinh tự động từ định nghĩa `<action>` xuất phát từ destination `BooksList` trỏ tới destination `NotesList`. Điểm bẫy rất hay nhầm: đối số `<argument android:name="bookIndex" />` được khai báo trên đích NHẬN (`NotesList`), không phải đích gửi (`BooksList`).',
    theory:
      'Trong Jetpack Navigation Safe Args, `<action>` được khai báo ở destination nguồn, còn `<argument>` được khai báo ở destination đích để sinh hàm điều hướng kiểm tra kiểu tại thời điểm biên dịch.',
    examTip:
      'Bẫy kinh điển của Google Navigation Quiz: đối số `bookIndex` thuộc về màn hình ĐÍCH (nơi nhận dữ liệu), KHÔNG thuộc về màn hình nguồn!',
    source: {
      name: 'Google Android Developers — Introduction to the Navigation Component Quiz',
      url: 'https://developer.android.com/courses/quizzes/android-basics-kotlin-unit-3-pathway-2/android-basics-kotlin-unit-3-pathway-2',
      license: 'CC BY 4.0',
      originalQuestion:
        'Given the code for navigating between two fragments in a note-taking app, a list of books and a list of notes, which of the following is true about the navigation graph file?',
    },
  },
  {
    id: 'SRC-FLOW-17',
    topicId: 'MAD-FLOW',
    difficulty: 'hard',
    keywords: ['Lifecycle', 'Foreground', 'Background'],
    question:
      'Xét trọn vẹn vòng đời của một thực thể Activity đơn lẻ (chưa bị tái tạo do Configuration Change) khi người dùng nhiều lần chuyển ra màn hình Home rồi mở lại ứng dụng. Khẳng định nào sau đây là ĐÚNG?',
    options: [
      'Cả `onStop()` lẫn `onDestroy()` đều chắc chắn được hệ thống gọi mỗi khi người dùng nhấn Home đưa ứng dụng xuống chế độ Background',
      '`onStart()` và `onResume()` có thể chạy nhiều lần khi qua lại giữa Background và Foreground, còn `onCreate()` chỉ chạy một lần',
      '`onStop()` có thể chạy nhiều lần trong vòng đời Activity, nhưng `onPause()` chỉ được hệ thống gọi tối đa một lần lúc đóng app',
      '`onCreate()` sẽ tự động được hệ thống gọi lại mỗi khi người dùng mở lại ứng dụng từ Background ngay cả khi tiến trình vẫn ở RAM',
    ],
    correctIndex: 1,
    hint:
      'Hãy phân biệt ba vòng đời lồng nhau của một thực thể Activity: toàn phần (Entire), hiển thị (Visible) và tương tác trực tiếp (Foreground).',
    explanation:
      'Trong vòng đời một thực thể Activity duy nhất, `onCreate()` chỉ chạy đúng một lần lúc khởi tạo ban đầu. Mỗi lần người dùng đưa ứng dụng xuống nền rồi quay lại (tiến trình chưa bị thu hồi), hệ thống lặp lại chu kỳ `onPause()` -> `onStop()` và `onRestart()` -> `onStart()` -> `onResume()`, nên các hàm này đều có thể chạy nhiều lần; đồng thời `onDestroy()` KHÔNG chạy đơn thuần vì vào Background.',
    theory:
      'Trong một thực thể Activity: `onCreate()` và `onDestroy()` chạy tối đa một lần (vòng đời toàn phần), còn `onStart()`/`onStop()` (vòng đời hiển thị) và `onResume()`/`onPause()` (vòng đời Foreground) có thể lặp nhiều lần.',
    examTip:
      'Nhớ 3 vòng lồng nhau của Activity: Entire lifetime (Create–Destroy: 1 lần), Visible (Start–Stop: nhiều lần), Foreground (Resume–Pause: nhiều lần).',
    source: {
      name: 'Google Android Developers — Navigate Between Screens Quiz',
      url: 'https://developer.android.com/courses/quizzes/android-basics-kotlin-unit-3-pathway-1/android-basics-kotlin-unit-3-pathway-1',
      license: 'CC BY 4.0',
      originalQuestion: 'Which of the following is true about the lifecycle of a single activity?',
    },
  },
  {
    id: 'SRC-FLOW-18',
    topicId: 'MAD-FLOW',
    difficulty: 'hard',
    keywords: ['State Restoration', 'ViewModel', 'Background', 'Configuration Change'],
    question:
      'Theo hướng dẫn chính thức "Save UI states" của Android Developers, khi đối chiếu ba cơ chế lưu trữ (`ViewModel`, Saved Instance State / `SavedStateHandle`, và Persistent Storage như Room/DataStore) trước ba biến cố: xoay màn hình (Configuration Change), hệ điều hành thu hồi tiến trình ở Background (System-initiated Process Death), và người dùng chủ động đóng hẳn ứng dụng (User-initiated dismissal), bảng ánh xạ khả năng sống sót nào dưới đây là CHÍNH XÁC?',
    options: [
      '`ViewModel` sống sót qua cả Configuration Change lẫn System-initiated Process Death; Saved Instance State và Persistent Storage sống sót qua cả ba tình huống',
      'Cả `ViewModel` và `SavedStateHandle` chỉ sống sót qua Configuration Change; chỉ duy nhất Persistent Storage sống sót qua System-initiated Process Death',
      '`ViewModel` chỉ qua Configuration Change; Saved Instance State qua thêm System-initiated Process Death; còn Persistent Storage bền vững qua cả ba tình huống',
      'Saved Instance State lưu trữ bền vững dữ liệu lớn tương đương Room khi người dùng đóng hẳn app, còn `ViewModel` chỉ bảo toàn trạng thái qua Process Death',
    ],
    correctIndex: 2,
    hint:
      'Hãy sắp xếp ba lớp lưu trữ theo độ bền tăng dần: dữ liệu giữ trong RAM, dữ liệu tuần tự hóa ra Bundle của hệ thống, và dữ liệu ghi xuống đĩa.',
    explanation:
      'Theo ma trận lưu trạng thái chính thức của Android Developers: `ViewModel` giữ đối tượng phức tạp trong RAM nên cực nhanh nhưng chỉ sống sót qua Configuration Change (mất khi Process Death). Các API Saved Instance State (`onSaveInstanceState`, `rememberSaveable`, `SavedStateHandle`) tuần tự hóa dữ liệu gọn nhẹ ra ngoài tiến trình nên sống sót qua cả Configuration Change lẫn System-initiated Process Death, nhưng sẽ bị xóa khi người dùng chủ động đóng app. Chỉ Persistent Storage (Room, DataStore, tệp) mới bền vững qua cả 3 tình huống.',
    theory:
      'Chiến lược State Restoration chuẩn kết hợp nhiều tầng: `ViewModel` cho dữ liệu RAM lớn qua xoay máy, `SavedStateHandle`/`rememberSaveable` cho trạng thái UI gọn nhẹ qua Process Death, và Persistent Storage cho dữ liệu người dùng lâu dài.',
    examTip:
      'Học thuộc 3 bậc sống sót: ViewModel (chỉ xoay máy) < SavedState/Bundle (xoay máy + OS kill nền) < DB/DataStore (mọi trường hợp).',
    source: {
      name: 'Android Developers Documentation — Save UI States',
      url: 'https://developer.android.com/topic/libraries/architecture/saving-states',
      license: 'CC BY 4.0',
    },
  },
  {
    id: 'SRC-FLOW-19',
    topicId: 'MAD-FLOW',
    difficulty: 'hard',
    keywords: ['Deep Link', 'Navigation', 'Back Stack'],
    question:
      'Theo tài liệu chính thức của Jetpack Navigation về Deep Link, điểm khác biệt kiến trúc cốt lõi giữa Explicit Deep Link và Implicit Deep Link là gì?',
    options: [
      'Explicit dùng `PendingIntent` (tạo bởi `NavDeepLinkBuilder` cho Notification/Widget) kèm Synthetic Back Stack; Implicit khớp URI/action/MIME từ bên ngoài',
      'Implicit Deep Link chỉ dùng để điều hướng nội bộ giữa các Fragment cùng Activity, còn Explicit Deep Link bắt buộc xác minh tệp `assetlinks.json` qua HTTPS',
      'Explicit Deep Link mở thẳng Activity đích mà bỏ qua Navigation Graph và không dựng Back Stack, còn Implicit Deep Link luôn đóng toàn bộ tác vụ cũ trước đó',
      'Implicit Deep Link chỉ chấp nhận lược đồ `https://` đã xác thực tên miền, còn Explicit Deep Link không hỗ trợ truyền tham số `Bundle` sang màn hình đích',
    ],
    correctIndex: 0,
    hint:
      'Hãy đối chiếu điểm xuất phát: loại nào do chính ứng dụng tạo PendingIntent (Notification/Widget) và loại nào đón URI từ trình duyệt hay app ngoài?',
    explanation:
      'Tài liệu Jetpack Navigation chia Deep Link thành hai loại rõ rệt: Explicit Deep Link dùng một `PendingIntent` (tạo bằng `NavDeepLinkBuilder` hoặc `NavController.createDeepLink()`) cho các điểm vào do chính ứng dụng phát ra như Notification hay Widget, hỗ trợ truyền Bundle đối số và tự dựng Synthetic Back Stack theo phân cấp đồ thị. Ngược lại, Implicit Deep Link khai báo URI pattern (cùng action/MIME type tùy chọn) để hệ điều hành định tuyến các liên kết từ trình duyệt hoặc ứng dụng khác vào đúng destination.',
    theory:
      'Jetpack Navigation phân tách Explicit Deep Link (`PendingIntent` từ Notification/Widget kèm Synthetic Back Stack) và Implicit Deep Link (URI/Intent Filter cho truy cập từ ứng dụng hoặc trang web bên ngoài).',
    examTip:
      'Thấy Notification/Widget dùng `PendingIntent` + `NavDeepLinkBuilder` -> Explicit Deep Link; thấy URI pattern/trình duyệt gọi vào -> Implicit Deep Link.',
    source: {
      name: 'Android Developers Documentation — Create Deep Links to App Content',
      url: 'https://developer.android.com/guide/navigation/design/deep-link',
      license: 'CC BY 4.0',
    },
  },
  {
    id: 'SRC-FLOW-20',
    topicId: 'MAD-FLOW',
    difficulty: 'hard',
    keywords: ['State Management', 'Navigation', 'Back Stack'],
    question:
      'Trong kiến trúc Navigation của Jetpack Compose, khi đối chiếu trách nhiệm giữa `NavController` và `NavHost`, khẳng định nào phân định ranh giới nhiệm vụ CHÍNH XÁC nhất?',
    options: [
      '`NavController` trực tiếp kết xuất Composable của đích hiện tại lên màn hình, còn `NavHost` chỉ lưu danh sách chuỗi route tĩnh mà không tham gia hiển thị',
      'Cả `NavController` và `NavHost` đều cùng vẽ giao diện màn hình đích, chỉ khác nhau ở chỗ `NavHost` dùng cho XML còn `NavController` dùng cho Compose',
      '`NavController` quản lý Back Stack và điều phối chuyển trạng thái giữa các đích, còn `NavHost` là Composable hiển thị nội dung của đích hiện tại',
      '`NavHost` tự quản lý toàn bộ Back Stack và điều hướng mà không cần `NavController`, còn `NavController` chỉ dùng để truyền tham số Deep Link từ ngoài',
    ],
    correctIndex: 2,
    hint:
      'Trong Compose Navigation, hãy phân định rạch ròi giữa thành phần đóng vai trò State Holder thao tác Back Stack và thành phần Composable vẽ UI.',
    explanation:
      'Trong bài kiểm tra chính thức của Google Android Developers, câu hỏi về `NavController` cố tình đặt một mục gây nhiễu là "Displays the current destination of the graph". Thực tế, `NavController` là State Holder trung tâm theo dõi các `NavBackStackEntry`, thực hiện thao tác Back Stack (`navigate`, `popBackStack`) và chuyển đổi trạng thái đích; còn việc hiển thị (render) Composable của đích hiện hành thuộc về `NavHost` — cả hai phối hợp cùng nhau trong Navigation Compose.',
    theory:
      'Tách biệt vai trò trong Compose Navigation: `NavController` đóng vai trò State Holder quản lý Back Stack và luồng điều hướng, trong khi `NavHost` là UI Container hiển thị destination hiện tại.',
    examTip:
      'Cẩn thận bẫy Google Quiz: `NavController` KHÔNG tự hiển thị màn hình — việc hiển thị (display) thuộc về `NavHost`!',
    source: {
      name: 'Google Android Developers — Architecture and State Quiz',
      url: 'https://developer.android.com/courses/quizzes/jetpack-compose-for-android-developers-3/jetpack-compose-for-android-developers-3',
      license: 'CC BY 4.0',
      originalQuestion: 'The NavController component does which of the following:',
    },
  },
];
