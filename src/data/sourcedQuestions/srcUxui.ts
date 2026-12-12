import type { RawQuestion } from '../../types/quiz';

export const SRC_UXUI_QUESTIONS: readonly RawQuestion[] = [
  {
    id: 'SRC-UXUI-01',
    topicId: 'MAD-UXUI',
    difficulty: 'easy',
    keywords: ['Adaptive UI', 'Screen Size'],
    question:
      'Trong thiết kế giao diện thích ứng (Adaptive UI) trên Android, thuật ngữ nào dùng để chỉ một ngưỡng đo chiều rộng hoặc chiều cao cụ thể mà tại đó bố cục ứng dụng cần thay đổi cấu trúc?',
    options: [
      'Layout point',
      'Size bucket',
      'Breakpoint',
      'Density ratio',
    ],
    correctIndex: 2,
    hint:
      'Trong thiết kế thích ứng (tương tự CSS media query và Material 3), hãy nghĩ đến thuật ngữ chỉ mốc kích thước đánh dấu điểm chuyển bố cục.',
    explanation:
      'Breakpoint (điểm ngắt) là các mốc kích thước cụ thể (ví dụ 600dp và 840dp theo chiều rộng trong hệ thống WindowSizeClass của Material 3) dùng để đánh dấu thời điểm ứng dụng nên chuyển đổi cấu trúc bố cục và thành phần điều hướng cho phù hợp với không gian mới. Layout point và Size bucket không phải thuật ngữ tiêu chuẩn định nghĩa ngưỡng chuyển bố cục, còn Density ratio chỉ liên quan đến mật độ điểm ảnh vật lý.',
    theory:
      'Breakpoint là ngưỡng chiều rộng hoặc chiều cao xác định ranh giới giữa các lớp kích thước cửa sổ, giúp tách biệt các cấu trúc bố cục thích ứng một cách nhất quán.',
    examTip:
      'Nghe đến "mốc kích thước chiều rộng/chiều cao nơi bố cục thay đổi" trong Adaptive UI => chọn ngay Breakpoint.',
    source: {
      name: 'Google Android Developers — Adaptive layouts Quiz',
      url: 'https://developer.android.com/courses/quizzes/android-basics-compose-unit-4-pathway-3/android-basics-compose-unit-4-pathway-3',
      license: 'CC BY 4.0',
      originalQuestion:
        "A ___ is a specific measurement of width or height where an app's layout should change.",
    },
  },
  {
    id: 'SRC-UXUI-02',
    topicId: 'MAD-UXUI',
    difficulty: 'easy',
    keywords: ['Adaptive UI', 'Screen Size', 'Orientation'],
    question:
      'Trong hệ thống phân loại kích thước cửa sổ (WindowSizeClass) của Android, lớp chiều rộng "Compact" (nhỏ hơn 600dp) đại diện điển hình cho nhóm trường hợp hiển thị nào?',
    options: [
      'Các thiết bị màn hình nhỏ, tiêu biểu là điện thoại cầm dọc (Portrait) hoặc cửa sổ đa nhiệm bị thu hẹp.',
      'Các máy tính bảng cỡ lớn đặt ngang và màn hình máy tính để bàn có chiều rộng khả dụng từ 840dp trở lên.',
      'Các máy tính bảng cỡ nhỏ và thiết bị màn hình gập khi mở ra với chiều rộng khả dụng nằm trong dải 600dp–839dp.',
      'Chỉ các thiết bị đeo thông minh chạy Wear OS có màn hình tròn hoặc vuông với đường kính dưới 250dp.',
    ],
    correctIndex: 0,
    hint:
      'Hãy đối chiếu ngưỡng chiều rộng dưới 600dp trong hệ thống WindowSizeClass với kích thước thực tế của các thiết bị Android phổ biến.',
    explanation:
      'Lớp chiều rộng Compact (width < 600dp) bao phủ đại đa số điện thoại cầm ở hướng dọc (Portrait) và các cửa sổ đa nhiệm bị thu hẹp — nơi không gian ngang hẹp nên phù hợp với bố cục 1 cột và thanh điều hướng đáy (Bottom Navigation Bar). Dải 600dp–839dp thuộc lớp Medium (máy tính bảng nhỏ, thiết bị gập mở ra), từ 840dp trở lên thuộc lớp Expanded (máy tính bảng ngang, màn hình lớn), còn đồng hồ thông minh dùng bộ thiết kế Wear OS riêng.',
    theory:
      'WindowSizeClass chia chiều rộng khả dụng thành Compact (< 600dp, tiêu biểu là điện thoại dọc), Medium (600–839dp) và Expanded (>= 840dp) để định hướng thiết kế Adaptive UI.',
    examTip:
      'Nhớ cặp tương ứng cơ bản: Compact width (< 600dp) = điện thoại dọc (Portrait) => dùng bố cục 1 cột và Bottom Bar.',
    source: {
      name: 'Google Android Developers — Adaptive layouts Quiz',
      url: 'https://developer.android.com/courses/quizzes/android-basics-compose-unit-4-pathway-3/android-basics-compose-unit-4-pathway-3',
      license: 'CC BY 4.0',
      originalQuestion:
        'The compact width window size class generally refers to smaller devices, such as phones in portrait mode.',
    },
  },
  {
    id: 'SRC-UXUI-03',
    topicId: 'MAD-UXUI',
    difficulty: 'easy',
    keywords: ['Accessibility', 'UX'],
    question:
      'Dịch vụ trợ năng tích hợp nào trên Android cho phép người dùng khiếm khuyết vận động điều khiển thiết bị bằng một hoặc nhiều công tắc vật lý (switches) thay vì chạm trực tiếp vào màn hình cảm ứng?',
    options: [
      'TalkBack',
      'Select to Speak',
      'Live Caption',
      'Switch Access',
    ],
    correctIndex: 3,
    hint:
      'Hãy phân biệt công cụ đọc màn hình bằng giọng nói, công cụ tạo phụ đề tự động và dịch vụ quét tiêu điểm để điều khiển không chạm.',
    explanation:
      'Switch Access quét lần lượt các thành phần tương tác trên màn hình để người dùng kích hoạt thông qua công tắc ngoài, bàn phím hoặc nút âm lượng mà không cần chạm cảm ứng. Ngược lại, TalkBack là trình đọc màn hình (screen reader) đọc nội dung bằng giọng nói kết hợp thao tác vuốt cho người khiếm thị, Select to Speak đọc đoạn văn bản người dùng chọn, còn Live Caption tự động tạo phụ đề cho âm thanh.',
    theory:
      'Hệ sinh thái Android Accessibility cung cấp nhiều công cụ chuyên biệt theo từng nhu cầu: Switch Access cho điều khiển bằng công tắc, TalkBack cho trình đọc màn hình và Select to Speak cho đọc nội dung theo vùng chọn.',
    examTip:
      'Cẩn thận bẫy hay ra thi: TalkBack = Screen Reader đọc màn hình; Switch Access = điều khiển bằng công tắc thay màn hình cảm ứng.',
    source: {
      name: 'Google Android Developers — Make your Android app accessible Quiz',
      url: 'https://developer.android.com/courses/quizzes/make-your-android-app-accessible/accessibility-on-android',
      license: 'CC BY 4.0',
      originalQuestion:
        '___ lets users interact with their Android devices using one or more switches instead of the touchscreen.',
    },
  },
  {
    id: 'SRC-UXUI-04',
    topicId: 'MAD-UXUI',
    difficulty: 'easy',
    keywords: ['Accessibility', 'UI'],
    question:
      'Theo hướng dẫn Android Accessibility, nếu một nút bấm thực hiện hành động gửi biểu mẫu ("Submit"), giá trị mô tả tiếp cận (contentDescription) nên được viết như thế nào để trình đọc màn hình TalkBack đọc tự nhiên nhất?',
    options: [
      'Ghi rõ cụm "Submit button" để đảm bảo trình đọc màn hình phát âm đầy đủ cả loại điều khiển lẫn nhãn.',
      'Chỉ ghi ngắn gọn tên hành động "Submit" vì TalkBack đã tự động thông báo vai trò điều khiển là nút.',
      'Ghi câu hướng dẫn đầy đủ như "Tap here to submit form" để người dùng biết thao tác chạm cần thực hiện.',
      'Để chuỗi rỗng "" cho nút chỉ có biểu tượng rồi dựa vào thuộc tính id của view để TalkBack tự đọc.',
    ],
    correctIndex: 1,
    hint:
      'TalkBack đọc kèm vai trò ngữ nghĩa (role) của phần tử ngay sau nhãn mô tả — hãy nghĩ xem thông tin nào sẽ bị lặp thừa nếu viết thêm vào.',
    explanation:
      'Trình đọc màn hình Android TalkBack tự động lấy vai trò ngữ nghĩa (role = Button) của thành phần nút và đọc kèm sau mô tả. Nếu lập trình viên gán contentDescription là "Submit button", TalkBack sẽ đọc lặp khó nghe thành "Submit button, button"; thêm hướng dẫn thao tác như "Tap here..." cũng thừa thãi và không phù hợp khi dùng Switch Access hay bàn phím. Ngoài ra, để chuỗi rỗng trên nút chỉ có biểu tượng khiến TalkBack không biết ý nghĩa nút thay vì tự đọc view id một cách tự nhiên.',
    theory:
      'Trong thiết kế contentDescription cho Accessibility, chỉ mô tả mục đích hoặc hành động cốt lõi của điều khiển, tránh lặp lại tên loại thành phần như "nút" hay "hình ảnh" vốn đã được Screen Reader tự đọc.',
    examTip:
      'Quy tắc đặt tên cho TalkBack: Chỉ viết hành động ("Gửi", "Xóa"), tuyệt đối KHÔNG viết thêm từ "button" / "nút bấm" vào contentDescription.',
    source: {
      name: 'Google Android Developers — Make your Android app accessible Quiz',
      url: 'https://developer.android.com/courses/quizzes/make-your-android-app-accessible/accessibility-on-android',
      license: 'CC BY 4.0',
      originalQuestion:
        "If selecting a button causes a 'submit' action to occur in your app, the button's description should be ___.",
    },
  },
  {
    id: 'SRC-UXUI-05',
    topicId: 'MAD-UXUI',
    difficulty: 'easy',
    keywords: ['UI', 'UX'],
    question:
      'Trong hệ thống chủ đề Material Theming của Android, vai trò màu sắc (color role) nào đại diện cho màu chủ đạo xuất hiện nổi bật và thường xuyên nhất trên các thành phần cốt lõi xuyên suốt ứng dụng?',
    options: [
      'primary',
      'tertiary',
      'outline',
      'surface',
    ],
    correctIndex: 0,
    hint:
      'Trong bảng màu ngữ nghĩa của Material 3, hãy nhớ lại vai trò màu gắn trực tiếp với nhận diện thương hiệu và các nút hành động nổi bật nhất.',
    explanation:
      'Màu primary là màu nhận diện trung tâm của ứng dụng trong Material Theming, dùng cho các thành phần tương tác quan trọng nhất như nút hành động nổi (FAB), nút nổi bật (Filled Button) và trạng thái đang chọn. Màu tertiary dùng làm điểm nhấn bổ trợ tương phản cân bằng với primary/secondary, outline dùng cho đường viền phân tách, còn surface đại diện cho màu nền của màn hình và các thẻ chứa nội dung.',
    theory:
      'Material Theming tổ chức bảng màu theo vai trò ngữ nghĩa (primary, secondary, tertiary, surface, error) giúp giao diện đồng nhất thương hiệu và dễ dàng chuyển đổi giữa Light và Dark Theme.',
    examTip:
      'Phân biệt vai trò màu Material: primary = màu thương hiệu/tác vụ chính; surface = nền thẻ/màn hình; error = trạng thái lỗi.',
    source: {
      name: 'Google Android Developers — Build beautiful apps Quiz',
      url: 'https://developer.android.com/courses/quizzes/android-basics-compose-unit-3-pathway-3/android-basics-compose-unit-3-pathway-3',
      license: 'CC BY 4.0',
      originalQuestion:
        "In the Material theming, the ___ color is the color displayed most frequently across your app's screens and components.",
    },
  },
  {
    id: 'SRC-UXUI-06',
    topicId: 'MAD-UXUI',
    difficulty: 'easy',
    keywords: ['Accessibility', 'UX'],
    question:
      'Bộ tiêu chuẩn quốc tế WCAG (Web Content Accessibility Guidelines) do tổ chức W3C ban hành được xây dựng xoay quanh bốn nguyên lý nền tảng nào?',
    options: [
      'Comprehensible, Thorough, Detectable và Configurable.',
      'Fundamental, Executable, Meaningful và Modular.',
      'Perceivable, Operable, Understandable và Robust.',
      'Responsive, Adaptive, Minimalist và Performant.',
    ],
    correctIndex: 2,
    hint:
      'Hãy nhớ từ viết tắt bốn chữ cái kinh điển của W3C đại diện cho nhận thức được, vận hành được, dễ hiểu và độ tương thích bền vững.',
    explanation:
      'Bốn nguyên lý cốt lõi của WCAG thường được viết tắt là POUR: Perceivable (Nhận thức được — người dùng có thể thấy/nghe qua chữ thay thế, tương phản đủ), Operable (Vận hành được — điều khiển được bằng cảm ứng, bàn phím hay công tắc), Understandable (Hiểu được — nội dung và phản hồi lỗi rõ ràng) và Robust (Vững chắc — tương thích ổn định với các công nghệ trợ năng hiện tại và tương lai). Các nhóm thuật ngữ còn lại không thuộc 4 nguyên lý nền tảng của W3C WCAG (như Responsive, Adaptive, Minimalist hay Performant chỉ là đặc tính thiết kế giao diện và hiệu năng chung).',
    theory:
      'WCAG xây dựng chuẩn khả năng tiếp cận dựa trên bốn trụ cột POUR: Perceivable (Nhận thức), Operable (Vận hành), Understandable (Dễ hiểu) và Robust (Bền vững/Tương thích).',
    examTip:
      'Học thuộc từ viết tắt kinh điển của WCAG: P-O-U-R (Perceivable, Operable, Understandable, Robust).',
    source: {
      name: 'freeCodeCamp Developer Quiz (Accessibility) / MDN WCAG',
      url: 'https://developer.mozilla.org/en-US/docs/Web/Accessibility/Understanding_WCAG',
      license: 'BSD-3-Clause',
      originalQuestion:
        'What are the four principles under the Web Content Accessibility Guidelines (WCAG) 2.0?',
    },
  },
  {
    id: 'SRC-UXUI-07',
    topicId: 'MAD-UXUI',
    difficulty: 'easy',
    keywords: ['UI', 'UX'],
    question:
      'Trong Material Design, thuộc tính thị giác nào tạo ra khoảng cách độ cao tương đối (thể hiện qua đổ bóng hoặc sắc độ bề mặt) giúp phân tách rõ thành phần Card hay Dialog với nền phía sau?',
    options: [
      'Typography',
      'Padding',
      'Corner Radius',
      'Elevation',
    ],
    correctIndex: 3,
    hint:
      'Thuộc tính này biểu diễn vị trí phân tầng dọc theo trục Z giữa các bề mặt Material thông qua đổ bóng hoặc sắc độ nền.',
    explanation:
      'Elevation (độ cao bề mặt) biểu diễn thứ bậc phân tầng dọc theo trục Z giữa các thành phần giao diện bằng cách bổ sung đổ bóng (shadow) và điều chỉnh tông màu bề mặt (tonal elevation trong Material 3), giúp người dùng nhận diện nhanh phần tử nào đang nổi lên để tương tác. Typography quản lý kiểu chữ, Padding tạo lề trong, còn Corner Radius chỉ định độ bo tròn góc.',
    theory:
      'Elevation trong Material Design tạo phân cấp chiều sâu thị giác giữa các bề mặt (như nền, Card, thanh ứng dụng, Dialog), tăng độ rõ ràng và khả năng nhận diện vùng tương tác.',
    examTip:
      'Thấy mô tả "tạo độ tương phản/phân tầng giữa Card và nền bằng đổ bóng hoặc sắc độ bề mặt" => chọn ngay Elevation.',
    source: {
      name: 'Google Android Developers — Build beautiful apps Quiz',
      url: 'https://developer.android.com/courses/quizzes/android-basics-compose-unit-3-pathway-3/android-basics-compose-unit-3-pathway-3',
      license: 'CC BY 4.0',
      originalQuestion:
        '___ creates contrast between the Card and the background by adding a shadow to make the app look more realistic and visually interesting?',
    },
  },
  {
    id: 'SRC-UXUI-08',
    topicId: 'MAD-UXUI',
    difficulty: 'medium',
    keywords: ['Adaptive UI', 'Screen Size'],
    question:
      'Khi ứng dụng Android chạy ở chế độ đa nhiệm chia đôi màn hình (Multi-window) hoặc cửa sổ tự do trên máy tính bảng, lớp kích thước cửa sổ (WindowSizeClass) được hệ thống xác định dựa trên yếu tố nào?',
    options: [
      'Luôn dựa trên toàn bộ kích thước màn hình vật lý của máy tính bảng bất kể cửa sổ ứng dụng chiếm bao nhiêu diện tích.',
      'Dựa trên kích thước cửa sổ thực tế cấp cho ứng dụng lúc đó, nên có thể chuyển về Compact ngay trên máy tính bảng.',
      'Dựa trên độ phân giải pixel tuyệt đối và mật độ DPI gốc của tấm nền, giữ cố định suốt vòng đời phiên chạy ứng dụng.',
      'Dựa trên phân loại phần cứng (phone hay tablet) trong cấu hình thiết bị ngay từ lúc cài đặt từ Google Play.',
    ],
    correctIndex: 1,
    hint:
      'Hãy để ý chính tên gọi của API này: hệ thống đo không gian phần cứng cố định của thiết bị hay không gian hiển thị thực tế của cửa sổ app?',
    explanation:
      'WindowSizeClass KHÔNG đo toàn bộ màn hình vật lý, phân loại phần cứng hay độ phân giải cố định của tấm nền mà đo chính xác kích thước cửa sổ hiện tại (display area tính theo dp) mà ứng dụng đang sử dụng. Ví dụ, một máy tính bảng 11 inch khi mở toàn màn hình có thể đạt Expanded, nhưng khi người dùng chia đôi màn hình cho hai ứng dụng chạy song song, cửa sổ của ứng dụng thu hẹp dưới 600dp và WindowSizeClass tự động cập nhật về Compact để bố cục co gọn hợp lý.',
    theory:
      'WindowSizeClass phản ánh kích thước cửa sổ khả dụng thực tế của ứng dụng thay vì màn hình phần cứng, đảm bảo Adaptive UI hoạt động chính xác trong chế độ Multi-window và cửa sổ thay đổi kích thước.',
    examTip:
      'Bẫy hay sai: WindowSizeClass đo "cửa sổ ứng dụng" (app window), KHÔNG đo "toàn bộ màn hình vật lý" (physical screen).',
    source: {
      name: 'Google Android Developers — Form factors Quiz',
      url: 'https://developer.android.com/courses/quizzes/jetpack-compose-for-android-developers-5/jetpack-compose-for-android-developers-5',
      license: 'CC BY 4.0',
      originalQuestion:
        'Window size class is determined by the entire physical screen for multitasking or other segmentations.',
    },
  },
  {
    id: 'SRC-UXUI-09',
    topicId: 'MAD-UXUI',
    difficulty: 'medium',
    keywords: ['Adaptive UI', 'Screen Size', 'Orientation'],
    question:
      'Trên các thiết bị màn hình gập (Foldable) chạy Android, trạng thái khi thiết bị được mở phẳng hoàn toàn hoặc gập kín hoàn toàn được gọi là tư thế (posture) gì?',
    options: [
      'Book posture',
      'Tabletop posture',
      'Split posture',
      'Normal posture',
    ],
    correctIndex: 3,
    hint:
      'Hai tư thế mở gập một nửa được đặt tên theo hình dáng quyển sách (bản lề dọc) và mặt bàn (bản lề ngang); còn trạng thái phẳng hoàn toàn thì sao?',
    explanation:
      'Theo phân loại tư thế màn hình gập của Android, Normal posture là trạng thái phẳng hoàn toàn (mở hết cỡ thành tablet nhỏ hoặc gập kín dùng màn hình ngoài). Book posture xảy ra khi mở một nửa với bản lề nằm dọc (như mở quyển sách), còn Tabletop posture xảy ra khi mở một nửa với bản lề nằm ngang (thích hợp đặt trên bàn xem video nửa trên và điều khiển ở nửa dưới).',
    theory:
      'Thiết bị màn hình gập có ba tư thế chính ảnh hưởng đến Adaptive UI: Normal posture (gập kín/mở phẳng), Book posture (gập một nửa bản lề dọc) và Tabletop posture (gập một nửa bản lề ngang).',
    examTip:
      'Phân biệt 3 tư thế Foldable: Mở phẳng/gập kín => Normal; Mở nửa bản lề dọc => Book; Mở nửa bản lề ngang => Tabletop.',
    source: {
      name: 'Google Android Developers — Form factors Quiz',
      url: 'https://developer.android.com/courses/quizzes/jetpack-compose-for-android-developers-5/jetpack-compose-for-android-developers-5',
      license: 'CC BY 4.0',
      originalQuestion:
        'The foldable state where a device is fully opened or fully folded is called:',
    },
  },
  {
    id: 'SRC-UXUI-10',
    topicId: 'MAD-UXUI',
    difficulty: 'medium',
    keywords: ['Screen Flow', 'User Flow', 'Adaptive UI'],
    question:
      'Trong Jetpack Compose, thành phần Composable nào cho phép màn hình chặn và xử lý sự kiện nhấn nút Quay lại (Back) của hệ thống để điều phối Screen Flow linh hoạt, kể cả khi không dùng NavHost?',
    codeSnippet: `___(enabled = uiState.isShowingDetailPane) {
    viewModel.navigateBackToList()
}`,
    options: [
      'BackHandler',
      'BackButton',
      'BackNavigator',
      'BackStack',
    ],
    correctIndex: 0,
    hint:
      'Hãy tìm tên Composable thuộc androidx.activity.compose chuyên đăng ký callback xử lý (handle) sự kiện nút Quay lại của hệ thống.',
    explanation:
      'BackHandler là Composable thuộc thư viện androidx.activity.compose dùng để đăng ký callback chặn nút Back hệ thống khi điều kiện enabled là true. Trong bố cục thích ứng List-Detail trên màn hình Compact (khi Danh sách và Chi tiết được chuyển đổi theo trạng thái UI mà không nhất thiết đổi route trong NavHost), BackHandler giúp nhấn Back quay lại Danh sách đúng như kỳ vọng của User Flow thay vì thoát luôn ứng dụng.',
    theory:
      'BackHandler cho phép tùy biến hành vi nút Back hệ thống theo trạng thái UI hiện tại trong Jetpack Compose, hoạt động độc lập có hoặc không có Navigation NavHost.',
    examTip:
      'Muốn xử lý nút Back hệ thống trong Compose (ví dụ quay từ Detail về List trên màn hình nhỏ) => dùng BackHandler.',
    source: {
      name: 'Google Android Developers — Adaptive layouts Quiz',
      url: 'https://developer.android.com/courses/quizzes/android-basics-compose-unit-4-pathway-3/android-basics-compose-unit-4-pathway-3',
      license: 'CC BY 4.0',
      originalQuestion:
        'The ___ composable is used to respond to the Back button, with or without a `NavHost`.',
    },
  },
  {
    id: 'SRC-UXUI-11',
    topicId: 'MAD-UXUI',
    difficulty: 'medium',
    keywords: ['UI', 'UX', 'Accessibility'],
    question:
      'Vì sao việc hỗ trợ chế độ nền tối (Dark Theme) được Android Developers khuyến nghị là một phần quan trọng của trải nghiệm người dùng và khả năng tiếp cận trên ứng dụng di động?',
    options: [
      'Vì Dark Theme tự động đảo ngược toàn bộ mã màu hiện có mà lập trình viên không cần kiểm tra lại độ tương phản WCAG.',
      'Vì Dark Theme tiết kiệm pin đáng kể trên màn hình OLED, hỗ trợ người nhạy sáng hoặc thị lực kém và dễ nhìn hơn trong môi trường thiếu sáng.',
      'Vì Dark Theme giảm tải công việc kết xuất của GPU trên mọi loại tấm nền LCD lẫn OLED bằng cách bỏ qua pha đổ bóng UI.',
      'Vì hệ thống Material 3 yêu cầu chế độ nền tối là điều kiện bắt buộc để kích hoạt tính năng phóng to cỡ chữ hệ thống.',
    ],
    correctIndex: 1,
    hint:
      'Hãy cân nhắc cả khía cạnh phần cứng màn hình tự phát sáng từng điểm ảnh lẫn trải nghiệm thị giác của người nhạy sáng hoặc dùng ban đêm.',
    explanation:
      'Dark Theme mang lại ba nhóm lợi ích thực tiễn: tiết kiệm pin rõ rệt trên màn hình OLED/AMOLED (điểm ảnh tối tiêu thụ ít điện hơn), cải thiện sự thoải mái thị giác trong môi trường ánh sáng yếu và hỗ trợ tốt cho người dùng nhạy cảm với ánh sáng mạnh hoặc suy giảm thị lực. Ngược lại, lập trình viên vẫn phải thiết kế bảng màu riêng và kiểm tra độ tương phản WCAG thay vì đảo ngược màu máy móc; Dark Theme không bỏ qua pha vẽ GPU trên màn LCD và cũng không phải điều kiện để phóng to cỡ chữ.',
    theory:
      'Hỗ trợ Dark Theme song song với Light Theme cải thiện đồng thời trải nghiệm ban đêm, hiệu suất năng lượng phần cứng (OLED) và khả năng tiếp cận cho người nhạy cảm ánh sáng.',
    examTip:
      'Lưu ý khi làm Dark Theme: KHÔNG chỉ đảo ngược màu máy móc; phải kiểm tra lại độ tương phản WCAG và sắc độ bề mặt (surface tones).',
    source: {
      name: 'Google Android Developers — Build beautiful apps Quiz',
      url: 'https://developer.android.com/courses/quizzes/android-basics-compose-unit-3-pathway-3/android-basics-compose-unit-3-pathway-3',
      license: 'CC BY 4.0',
      originalQuestion: 'What are reasons that someone may use Dark Theme on their device?',
    },
  },
  {
    id: 'SRC-UXUI-12',
    topicId: 'MAD-UXUI',
    difficulty: 'medium',
    keywords: ['UI', 'Loading State'],
    question:
      'Khi hiển thị danh sách dài hàng nghìn mục kết hợp cuộn và tải thêm dữ liệu (Loading State phân trang) trong Jetpack Compose, nguyên lý chỉ kết xuất (render) các phần tử sắp xuất hiện trong vùng nhìn thấy thay vì khởi tạo toàn bộ cùng lúc là đặc trưng cốt lõi của cơ chế nào?',
    options: [
      'Column kết hợp modifier verticalScroll()',
      'Box cố định chiều cao kết hợp clipToBounds()',
      'Lazy layouts (LazyColumn, LazyRow, Grid)',
      'Canvas vẽ trực tiếp toàn bộ danh sách một lần',
    ],
    correctIndex: 2,
    hint:
      'Hãy nghĩ đến nhóm layout trong Jetpack Compose hoạt động theo cơ chế "lười" (on-demand), chỉ compose phần tử khi sắp vào vùng nhìn thấy.',
    explanation:
      'Lazy layouts (LazyColumn, LazyRow, LazyVerticalGrid) chỉ thực hiện compose và đo vẽ các mục đang hiển thị (cùng một vùng đệm nhỏ lân cận) trong viewport, đồng thời tái sử dụng hiệu quả khi người dùng cuộn. Nhờ vậy giao diện không bị giật lag hay tràn bộ nhớ khi kết hợp tải dữ liệu tăng dần. Ngược lại, dùng Column + verticalScroll() hay Box + clipToBounds() sẽ khởi tạo toàn bộ hàng nghìn mục ngay từ đầu dù chúng chưa hiện trên màn hình.',
    theory:
      'Lazy layouts kết xuất theo nhu cầu hiển thị (on-demand composition), giúp danh sách lớn cuộn mượt 60–120fps và kết hợp tự nhiên với trạng thái tải thêm (pagination loading) ở cuối danh sách.',
    examTip:
      'Danh sách ngắn cố định vài phần tử => Column + verticalScroll(); danh sách dài hoặc nạp động từ API => LUÔN dùng LazyColumn/LazyRow.',
    source: {
      name: 'Google Android Developers — Layouts, theming, and animation Quiz',
      url: 'https://developer.android.com/courses/quizzes/jetpack-compose-for-android-developers-2/jetpack-compose-for-android-developers-2',
      license: 'CC BY 4.0',
      originalQuestion:
        'Rendering a scrollable set of items as they become visible on the screen, rather than all at once, is the main concept behind:',
    },
  },
  {
    id: 'SRC-UXUI-13',
    topicId: 'MAD-UXUI',
    difficulty: 'medium',
    keywords: ['Accessibility', 'User Flow', 'UX'],
    question:
      'Trong thiết kế khả năng tiếp cận (Accessibility) cho ứng dụng di động và web, thực hành "Focus Management" (quản lý tiêu điểm) đóng góp giá trị cốt lõi nào cho trải nghiệm người dùng?',
    options: [
      'Đảm bảo bàn phím ngoài, Switch Access và trình đọc màn hình duyệt qua các phần tử tương tác đúng thứ tự logic của luồng.',
      'Tự động phóng to kích thước chữ và tăng độ tương phản màu sắc của phần tử đang chạm để người thị lực kém dễ quan sát hơn.',
      'Ngăn chặn mọi thao tác chạm đa điểm ngoài ý muốn bằng cách tạm khóa các nút xung quanh khi người dùng đang nhập biểu mẫu.',
      'Giữ nguyên vị trí cuộn của danh sách dài khi người dùng chuyển giữa các tab mà không cần khôi phục trạng thái giao diện.',
    ],
    correctIndex: 0,
    hint:
      'Hãy đặt mình vào vị trí người không dùng màn hình cảm ứng mà điều hướng tuần tự bằng phím Tab hoặc công tắc khi mở và đóng hộp thoại.',
    explanation:
      'Focus Management kiểm soát thứ tự duyệt tiêu điểm (focus traversal order) và di chuyển tiêu điểm hợp lý khi giao diện thay đổi ngữ cảnh — ví dụ tự đưa tiêu điểm vào hộp thoại khi mở Dialog, vào trường báo lỗi đầu tiên khi gửi biểu mẫu sai, và trả tiêu điểm về nút kích hoạt khi đóng Dialog. Nhờ đó người dùng bàn phím, Switch Access hoặc Screen Reader không bị lạc vị trí giữa chừng trong User Flow; nó không phải cơ chế phóng to cỡ chữ, khóa chạm đa điểm hay lưu vị trí cuộn giữa các tab.',
    theory:
      'Quản lý tiêu điểm (Focus Management) duy trì trình tự duyệt tuyến tính, hợp lý cho các thiết bị trợ năng và bàn phím, đặc biệt tại các điểm chuyển màn hình hoặc mở/đóng hộp thoại.',
    examTip:
      'Nhớ hai điểm kiểm tra Focus Management: (1) thứ tự duyệt theo đúng bố cục đọc tự nhiên; (2) mở Dialog thì focus vào Dialog, đóng Dialog thì trả focus về nút mở.',
    source: {
      name: 'freeCodeCamp Developer Quiz (Accessibility)',
      url: 'https://www.freecodecamp.org/news/web-accessibility-common-aria-mistakes-to-avoid',
      license: 'BSD-3-Clause',
      originalQuestion: "How does 'focus management' contribute to web accessibility?",
    },
  },
  {
    id: 'SRC-UXUI-14',
    topicId: 'MAD-UXUI',
    difficulty: 'medium',
    keywords: ['Accessibility', 'Loading State', 'Error State'],
    question:
      'Khi ứng dụng (web, PWA hoặc ứng dụng di động lai/native áp dụng cơ chế vùng động tương đương) cập nhật trạng thái đang tải (Loading State) hoặc hiển thị thông báo lỗi mới (Error State) mà không tải lại cả màn hình, thuộc tính aria-live (và cơ chế liveRegion tương ứng trên Android) có tác dụng gì?',
    options: [
      'Chủ động di chuyển tiêu điểm (focus) của bàn phím sang vùng thông báo mỗi khi nội dung trạng thái được cập nhật.',
      'Tự động tạm dừng đọc mọi nội dung khác trên màn hình và bật hộp thoại xác nhận mỗi khi trạng thái mạng thay đổi.',
      'Ẩn vùng thông báo trạng thái tạm thời khỏi cây tiếp cận để trình đọc màn hình không bị đọc lặp nội dung.',
      'Quy định cách trình đọc màn hình tự động phát thông báo khi nội dung động trong vùng đó thay đổi mà không làm mất tiêu điểm.',
    ],
    correctIndex: 3,
    hint:
      'Khi một thông báo mới xuất hiện động trên màn hình, trình đọc màn hình cần báo cho người dùng biết theo cơ chế nào mà không kéo mất tiêu điểm?',
    explanation:
      'Thuộc tính aria-live (với giá trị polite hoặc assertive; tương đương LiveRegionMode.Polite / Assertive trong Jetpack Compose Semantics) đánh dấu một vùng giao diện là "vùng cập nhật trực tiếp". Khi văn bản bên trong thay đổi (như "Đang tải dữ liệu..." hay "Mật khẩu chưa chính xác"), trình đọc màn hình sẽ tự động phát thông báo tới người khiếm thị mà KHÔNG cướp hay làm mất vị trí tiêu điểm hiện tại của họ, không mở hộp thoại chặn và cũng không ẩn nội dung khỏi cây tiếp cận.',
    theory:
      'Cơ chế Live Region (aria-live trên web và liveRegion trên Android) giúp Screen Reader chủ động thông báo các thay đổi trạng thái động như Loading State, Error State hay thông báo giỏ hàng.',
    examTip:
      'Thông báo động (Snackbar, trạng thái Loading, lỗi form) dùng Live Region: polite = đợi đọc xong câu hiện tại; assertive = ngắt lời đọc ngay cho lỗi khẩn cấp.',
    source: {
      name: 'freeCodeCamp Developer Quiz (Accessibility) / MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/ARIA_Live_Regions',
      license: 'BSD-3-Clause',
      originalQuestion: "What is the purpose of the 'aria-live' attribute in ARIA?",
    },
  },
  {
    id: 'SRC-UXUI-15',
    topicId: 'MAD-UXUI',
    difficulty: 'medium',
    keywords: ['Adaptive UI', 'Screen Size', 'UI'],
    question:
      'Khi phát triển giao diện thích ứng (Adaptive UI) bằng Jetpack Compose trong Android Studio, thực hành sử dụng @Preview nào sau đây là ĐÚNG theo khuyến nghị chính thức của Google?',
    options: [
      'Mỗi tệp màn hình chỉ nên khai báo tối đa một @Preview duy nhất vì trình biên dịch Compose báo lỗi khi có nhiều cấu hình xem trước.',
      'Chỉ cần tạo một @Preview ở kích thước điện thoại mặc định vì hệ thống Constraint và Modifier sẽ tự co giãn chuẩn trên máy tính bảng.',
      'Nên tạo nhiều @Preview (hoặc Multipreview) cho các lớp Compact, Medium, Expanded cùng cỡ chữ lớn và Dark Theme để bắt lỗi UI sớm.',
      'Cần xóa toàn bộ hàm @Preview trước khi phát hành vì chúng luôn được đóng gói vào bản release và làm tăng mạnh dung lượng APK.',
    ],
    correctIndex: 2,
    hint:
      'Để phát hiện sớm lỗi vỡ bố cục trên nhiều kích thước cửa sổ, cỡ chữ và nền tối ngay trong Android Studio, một @Preview duy nhất có đủ không?',
    explanation:
      'Jetpack Compose hỗ trợ khai báo nhiều @Preview trên cùng một Composable hoặc đóng gói thành custom Multipreview annotation (như @DevicePreviews, @PreviewScreenSizes). Việc xem trước đồng thời trên kích thước điện thoại (Compact), thiết bị gập (Medium), máy tính bảng (Expanded), nền tối và fontScale lớn giúp phát hiện ngay lỗi cắt chữ hoặc sai bố cục ngay trong Android Studio mà không cần chạy hàng loạt máy ảo. Ngoài ra, công cụ ui-tooling được khai báo ở debugImplementation và R8 sẽ loại bỏ mã @Preview không sử dụng khi đóng gói bản phát hành nên không làm phình dung lượng APK release.',
    theory:
      'Sử dụng nhiều cấu hình @Preview (đa kích thước màn hình, hướng xoay, cỡ chữ và chế độ sáng/tối) là kỹ thuật xác minh nhanh thiết yếu khi xây dựng Adaptive UI trong Jetpack Compose.',
    examTip:
      'Compose KHÔNG giới hạn 1 @Preview mỗi màn hình — hãy tận dụng Multipreview để kiểm tra cùng lúc Compact, Medium và Expanded.',
    source: {
      name: 'Google Android Developers — Adaptive layouts Quiz',
      url: 'https://developer.android.com/courses/quizzes/android-basics-compose-unit-4-pathway-3/android-basics-compose-unit-4-pathway-3',
      license: 'CC BY 4.0',
      originalQuestion:
        'When building apps with adaptive layouts, you should use a single preview for each screen.',
    },
  },
  {
    id: 'SRC-UXUI-16',
    topicId: 'MAD-UXUI',
    difficulty: 'hard',
    keywords: ['UI', 'Adaptive UI'],
    question:
      'Trong kiến trúc kết xuất của Jetpack Compose, trạng thái (State) được chuyển đổi thành giao diện hiển thị trên màn hình theo đúng thứ tự ba pha (phases) nào, và hiểu đúng ba pha này giúp tối ưu hiệu năng UI ra sao?',
    options: [
      'Drawing -> Layout -> Composition; cho phép hệ thống vẽ trước điểm ảnh cơ bản rồi mới đo kích thước và sinh cây thành phần giao diện.',
      'Composition -> Layout (Measurement & Placement) -> Drawing; giúp trì hoãn đọc state chuyển động sang pha sau để bỏ qua tái kết xuất thừa.',
      'Layout -> Composition -> Drawing; buộc hệ thống đo tọa độ toàn bộ khung hình trước rồi mới quyết định hàm Composable nào cần chạy.',
      'Composition -> Drawing -> Layout; vẽ trực tiếp các nút lên Canvas ngay sau khi chạy Composable rồi mới sắp xếp lại vị trí.',
    ],
    correctIndex: 1,
    hint:
      'Hãy suy luận logic tạo khung hình: trước hết phải biết HIỂN THỊ CÁI GÌ, kế đến ĐO VÀ ĐẶT Ở ĐÂU, và cuối cùng mới VẼ lên màn hình.',
    explanation:
      'Mỗi khung hình trong Jetpack Compose đi qua ba pha tuần tự: (1) Composition xác định UI hiển thị cái gì bằng cách chạy các hàm @Composable tạo cây UI; (2) Layout gồm hai bước Measurement (đo kích thước từng nút theo Constraints trong một lượt duyệt đơn) và Placement (đặt tọa độ x, y); (3) Drawing vẽ các phần tử lên Canvas. Khi ta đọc state thay đổi liên tục (như vị trí cuộn hay offset animation) bằng lambda trong pha Layout (Modifier.offset { ... }) hoặc Drawing (drawBehind), Compose có thể bỏ qua hoàn toàn pha Composition, giúp giao diện mượt mà.',
    theory:
      'Jetpack Compose chuyển đổi State thành UI qua chuỗi 3 pha: Composition (cái gì được hiện) -> Layout (kích thước và vị trí ở đâu) -> Drawing (vẽ như thế nào).',
    examTip:
      'Nhớ đúng thứ tự 3 pha Compose: Composition -> Layout (Measure + Place) -> Drawing. Đọc state càng muộn (gần Drawing), chi phí cập nhật khung hình càng thấp.',
    source: {
      name: 'Google Android Developers — Layouts, theming, and animation Quiz',
      url: 'https://developer.android.com/courses/quizzes/jetpack-compose-for-android-developers-2/jetpack-compose-for-android-developers-2',
      license: 'CC BY 4.0',
      originalQuestion:
        'Jetpack Compose transforms state into UI using the following three phase process.',
    },
  },
  {
    id: 'SRC-UXUI-17',
    topicId: 'MAD-UXUI',
    difficulty: 'hard',
    keywords: ['Adaptive UI', 'Screen Flow', 'Orientation', 'Screen Size'],
    question:
      'Giả sử bạn đang xây dựng ứng dụng Danh bạ gồm màn hình danh sách liên hệ và màn hình chi tiết từng liên hệ. Cách thích ứng UI và điều hướng nào dưới đây là ĐÚNG chuẩn cho các kích thước màn hình và thao tác xoay thiết bị?',
    options: [
      'Dùng mẫu List-Detail: hiện 1 khung có điều hướng Back khi Compact, 2 khung song song khi Expanded, và bảo toàn liên hệ đang chọn khi xoay máy.',
      'Giữ nguyên bố cục 1 cột kéo giãn 100% chiều rộng từ điện thoại đến máy tính bảng 12 inch để người dùng không phải làm quen lại giao diện.',
      'Áp dụng 2 khung trên màn hình rộng nhưng chủ động đặt lại mục đang chọn về liên hệ đầu tiên mỗi khi xoay máy để đồng bộ lại trạng thái UI.',
      'Bắt buộc tách Danh sách và Chi tiết thành hai Activity độc lập kèm NavHost riêng thì hệ thống mới chuyển đổi được giữa 1 khung và 2 khung.',
    ],
    correctIndex: 0,
    hint:
      'Hãy kiểm tra ba tiêu chí: số khung hiển thị theo chiều rộng cửa sổ, hành vi nút Back giữa hai khung, và trạng thái mục đang chọn khi xoay máy.',
    explanation:
      'Theo chuẩn Adaptive Layouts của Android, ứng dụng Danh bạ áp dụng mẫu List-Detail: ở màn hình hẹp (Compact) hiển thị lần lượt 1 khung và hỗ trợ nút Back quay từ Chi tiết về Danh sách; ở màn hình rộng (Expanded) hiển thị song song Danh sách và Chi tiết cùng lúc nên không cần điều hướng qua lại giữa hai khung này. Ngoài ra, trạng thái mục đang chọn phải được lưu ở ViewModel/rememberSaveable để giữ nguyên khi xoay Orientation (không reset về phần tử đầu), và việc chuyển đổi 1-pane/2-pane thực hiện ngay trong một Activity duy nhất mà không cần tách hai Activity.',
    theory:
      'Mẫu List-Detail thích ứng thay đổi linh hoạt giữa 1 khung (cần điều hướng Back) và 2 khung song song theo chiều rộng khả dụng, đồng thời bảo toàn trạng thái lựa chọn qua mọi thay đổi cấu hình (Orientation/Resize).',
    examTip:
      'Ba điểm kiểm tra List-Detail chuẩn Google: 1-pane khi Compact (có Back) + 2-pane khi Expanded (không Back thừa) + Giữ nguyên mục đang chọn khi xoay máy.',
    source: {
      name: 'Google Android Developers — Adaptive layouts Quiz',
      url: 'https://developer.android.com/courses/quizzes/android-basics-compose-unit-4-pathway-3/android-basics-compose-unit-4-pathway-3',
      license: 'CC BY 4.0',
      originalQuestion:
        'Assume you have a contacts app that displays a list of contacts and has details to show for each contact. What are appropriate ways to adapt the UI to different screen sizes?',
    },
  },
  {
    id: 'SRC-UXUI-18',
    topicId: 'MAD-UXUI',
    difficulty: 'hard',
    keywords: ['User Flow', 'Screen Flow', 'Empty State', 'Error State'],
    question:
      'Trên máy tính bảng ở chế độ Expanded sử dụng bố cục 2 khung List-Detail (khung Danh sách đơn hàng bên trái, khung Chi tiết bên phải), thiết kế nào xử lý chuẩn xác nhất cả hai tình huống: (1) người dùng chưa chọn đơn hàng nào và (2) việc tải chi tiết một đơn hàng đang chọn gặp lỗi mạng?',
    options: [
      'Để trống trắng hoàn toàn khung Chi tiết khi chưa chọn đơn hàng, và khi tải chi tiết lỗi thì thay cả hai khung bằng màn hình lỗi toàn trang.',
      'Tự động thu gọn giao diện máy tính bảng về bố cục 1 cột mỗi khi chưa có mục nào được chọn hoặc khi việc tải chi tiết một đơn hàng gặp lỗi.',
      'Hiển thị hộp thoại chặn toàn màn hình kèm mã lỗi HTTP 503 gốc và khóa khung Danh sách bên trái cho tới khi người dùng tải lại thành công.',
      'Hiện Empty State định hướng (hoặc chọn sẵn mục đầu) khi chưa chọn, và cô lập Error State kèm nút Thử lại trong khung Chi tiết để giữ nguyên khung Danh sách.',
    ],
    correctIndex: 3,
    hint:
      'Trong bố cục hai khung độc lập, liệu lỗi xảy ra khi tải chi tiết một mục có nên xóa sạch danh sách đang hiển thị tốt ở khung bên cạnh không?',
    explanation:
      'Trong bố cục đa khung (multi-pane) trên màn hình lớn, mỗi khung (pane) cần quản lý trạng thái độc lập để tránh phá vỡ trải nghiệm tổng thể. Khung Chi tiết không bao giờ nên để trắng vô nghĩa khi chưa có lựa chọn — hãy hiện placeholder/Empty State rõ ràng (như "Chọn một đơn hàng để xem chi tiết") hoặc chọn sẵn phần tử đầu tiên. Tương tự, khi tải chi tiết một mục thất bại, Error State kèm nút Retry nên được cô lập ngay trong khung Chi tiết thay vì xóa cả khung Danh sách, thu gọn về 1 cột hay khóa chặn toàn màn hình bằng hộp thoại lỗi.',
    theory:
      'Trên giao diện đa khung Adaptive UI, trạng thái Empty State và Error State cần được khoanh vùng theo đúng phạm vi khung (pane-scoped state) để không làm gián đoạn ngữ cảnh và khả năng điều hướng ở khung còn lại.',
    examTip:
      'Nguyên tắc vàng cho Multi-pane UI: Lỗi ở khung Detail chỉ hiện Error State + Retry trong khung Detail, KHÔNG xóa mất khung List đang có dữ liệu.',
    source: {
      name: 'Android Developers — Build adaptive layouts',
      url: 'https://developer.android.com/develop/ui/compose/layouts/adaptive',
      license: 'CC BY 4.0',
    },
  },
  {
    id: 'SRC-UXUI-19',
    topicId: 'MAD-UXUI',
    difficulty: 'hard',
    keywords: ['Accessibility', 'UX', 'UI'],
    question:
      'Khi phát triển ứng dụng di động lai (Hybrid/WebView) hoặc ứng dụng hỗ trợ bàn phím ngoài trên máy tính bảng theo chuẩn WCAG, vì sao lập trình viên cần TRÁNH gán giá trị tabindex lớn hơn 0 (ví dụ tabindex="3", tabindex="5") cho các phần tử tương tác?',
    options: [
      'Vì thuộc tính tabindex dương chỉ hoạt động trên thẻ <button> và <a>, còn các thẻ tương tác tùy chỉnh khác sẽ bị bỏ qua hoàn toàn.',
      'Vì tabindex dương phá vỡ thứ tự duyệt tiêu điểm tự nhiên theo cấu trúc DOM, khiến điều hướng bằng phím Tab nhảy lộn xộn.',
      'Vì giá trị tabindex lớn hơn 0 tự động chặn sự kiện nhấn phím Enter và Space, khiến người dùng bàn phím không kích hoạt được nút.',
      'Vì các trình đọc màn hình hiện đại bỏ qua mọi phần tử có tabindex dương để tránh xung đột với thuộc tính aria-live trên trang.',
    ],
    correctIndex: 1,
    hint:
      'Trình duyệt duyệt tất cả phần tử có tabindex dương theo thứ tự số học TRƯỚC phần tử mặc định — điều này ảnh hưởng ra sao khi giao diện thay đổi?',
    explanation:
      'Trong HTML và hướng dẫn WCAG về Keyboard Accessibility, phần tử có tabindex dương (> 0) luôn được duyệt trước toàn bộ các phần tử tương tác tự nhiên khác theo thứ tự số học tăng dần. Khi giao diện thay đổi hoặc bổ sung thành phần mới, việc duy trì thủ công các giá trị tabindex dương rất dễ gây thứ tự nhảy phím Tab hỗn loạn, lệch hẳn với bố cục hiển thị trên màn hình. Giá trị tabindex dương không chặn phím Enter/Space và cũng không làm trình đọc màn hình bỏ qua phần tử; thực hành chuẩn là sắp xếp mã nguồn đúng thứ tự đọc tự nhiên và chỉ dùng tabindex="0" hoặc tabindex="-1".',
    theory:
      'Khả năng tiếp cận bằng bàn phím yêu cầu thứ tự tiêu điểm khớp với trình tự cấu trúc nội dung tự nhiên; tránh đặt tabindex > 0 vì dễ tạo hành vi nhảy tiêu điểm khó đoán và khó bảo trì.',
    examTip:
      'Quy tắc dùng tabindex chuẩn Accessibility: Tránh tuyệt đối giá trị dương (> 0); chỉ dùng cấu trúc DOM chuẩn, tabindex="0" hoặc tabindex="-1".',
    source: {
      name: 'freeCodeCamp Developer Quiz (Accessibility) / MDN',
      url: 'https://developer.mozilla.org/en-US/docs/Web/Accessibility/Understanding_WCAG/Keyboard',
      license: 'BSD-3-Clause',
      originalQuestion:
        'What should you avoid doing with the tabindex attribute when it comes to keyboard accessibility?',
    },
  },
  {
    id: 'SRC-UXUI-20',
    topicId: 'MAD-UXUI',
    difficulty: 'hard',
    keywords: ['Adaptive UI', 'Screen Size', 'Loading State', 'Empty State', 'Error State'],
    question:
      'Khi tối ưu thiết kế giao diện cho thiết bị màn hình lớn (máy tính bảng, thiết bị gập mở rộng) theo hướng dẫn Adaptive Layouts của Google Android Developers, nhận định nào sau đây phản ánh ĐÚNG nguyên tắc về công thái học (ergonomics) và hiển thị các trạng thái màn hình?',
    options: [
      'Nên gom toàn bộ các nút hành động chính vào chính giữa màn hình máy tính bảng và kéo giãn khối Loading, Empty hay Error State tràn kín chiều ngang 1200dp cho cân đối.',
      'Chỉ cần phóng to tỷ lệ 1:1 bố cục điện thoại lên màn hình 11 inch mà không cần thay đổi vị trí nút bấm hay giới hạn độ rộng của nội dung hiển thị.',
      'Tránh đặt nút thường dùng ở giữa màn hình xa tầm với (ưu tiên gần hai cạnh bên tay cầm), và giới hạn độ rộng tối đa cho nội dung cùng Loading/Empty/Error State.',
      'Khi mở chế độ đa khung trên máy tính bảng, ứng dụng nên ẩn hoàn toàn các trạng thái Loading và Error State ở khung phụ để giao diện luôn trông gọn gàng.',
    ],
    correctIndex: 2,
    hint:
      'Hãy tưởng tượng bạn cầm máy tính bảng 11 inch bằng hai tay: ngón tay dễ với tới vùng nào nhất, và đoạn chữ kéo dài hết chiều ngang có dễ đọc không?',
    explanation:
      'Khi cầm máy tính bảng bằng hai tay, ngón tay người dùng dễ dàng với tới các vùng gần cạnh trái và cạnh phải, còn vùng chính giữa màn hình rộng rất khó chạm tới mà không phải nhấc tay. Do đó, Google khuyến nghị đặt điều hướng chính và các nút thao tác thường xuyên gần cạnh biên (như Navigation Rail, FAB góc dưới phải) thay vì gom ở giữa màn hình hay phóng to máy móc 1:1. Đồng thời, nội dung văn bản cũng như các khối minh họa Loading, Empty và Error State vẫn phải hiển thị đầy đủ nhưng được giới hạn chiều rộng tối đa (maxWidth) dễ đọc thay vì kéo dẹt ngang toàn màn hình.',
    theory:
      'Thiết kế cho màn hình lớn cần tối ưu công thái học cầm hai tay (tránh đặt nút thường dùng ở trung tâm xa tầm với) và áp dụng giới hạn độ rộng hợp lý cho nội dung cũng như các trạng thái UI (Loading, Empty, Error).',
    examTip:
      'Trên Tablet/Foldable cầm hai tay: Vùng dễ bấm nằm ở HAI CẠNH BÊN (đừng đặt nút hay dùng ở giữa màn hình); nội dung và Empty/Error State phải có maxWidth gọn gàng.',
    source: {
      name: 'Google Android Developers — Adaptive layouts Quiz',
      url: 'https://developer.android.com/courses/quizzes/android-basics-compose-unit-4-pathway-3/android-basics-compose-unit-4-pathway-3',
      license: 'CC BY 4.0',
      originalQuestion: 'Which of the following are true about designing for larger screens?',
    },
  },
];
