import type { RawQuestion } from '../../types/quiz';

export const SRC_ARCH_QUESTIONS: readonly RawQuestion[] = [
  {
    id: 'SRC-ARCH-01',
    topicId: 'MAD-ARCH',
    difficulty: 'easy',
    keywords: ['Architecture', 'UI Layer', 'Data Layer'],
    question:
      'Theo khuyến nghị kiến trúc ứng dụng chính thức của Google Android Developers, mỗi ứng dụng Android cần có tối thiểu hai tầng kiến trúc nào sau đây?',
    options: [
      'Tầng miền nghiệp vụ (Domain Layer) và tầng dữ liệu (Data Layer)',
      'Tầng miền nghiệp vụ (Domain Layer) và tầng giao diện (UI Layer)',
      'Tầng giao diện (UI Layer) và tầng dữ liệu (Data Layer)',
      'Tầng điều hướng (Navigation Layer) và tầng mạng (Network Layer)',
    ],
    correctIndex: 2,
    hint: 'Trong mô hình ba tầng của Android, có một tầng nằm giữa mang tính tùy chọn cho nghiệp vụ phức tạp — hai tầng bắt buộc còn lại là tầng nào?',
    explanation:
      'Theo hướng dẫn Modern Android App Architecture của Google, mọi ứng dụng nên có tối thiểu hai tầng cốt lõi là UI Layer (hiển thị dữ liệu ứng dụng lên màn hình và nhận tương tác) và Data Layer (chứa dữ liệu ứng dụng và logic xử lý dữ liệu). Tầng Domain/Logic Layer nằm ở giữa là tầng tùy chọn, chỉ bổ sung khi nghiệp vụ phức tạp hoặc cần tái sử dụng giữa nhiều ViewModel.',
    theory:
      'Kiến trúc phân tầng khuyến nghị trên Android yêu cầu tối thiểu hai tầng: UI Layer và Data Layer; Domain Layer là tầng bổ sung tùy độ phức tạp của ứng dụng.',
    examTip:
      'Nhớ rõ ranh giới bắt buộc vs tùy chọn của Android Architecture: bắt buộc tối thiểu UI Layer + Data Layer; Domain Layer là tùy chọn (optional).',
    source: {
      name: 'Google Android Developers — Architecture Components',
      url: 'https://developer.android.com/courses/quizzes/android-basics-compose-unit-4-pathway-1/android-basics-compose-unit-4-pathway-1',
      license: 'CC BY 4.0',
      originalQuestion:
        'According to the recommended app architecture, each application should have at least the following two layers:',
    },
  },
  {
    id: 'SRC-ARCH-02',
    topicId: 'MAD-ARCH',
    difficulty: 'easy',
    keywords: ['UI Layer', 'Architecture', 'Data Flow'],
    question:
      'Trong tài liệu Modern Android App Architecture của Google, khái niệm nào được định nghĩa là sự kết hợp giữa các phần tử giao diện (UI elements) và trạng thái giao diện (UI state)?',
    options: [
      'Giao diện người dùng (UI) hiển thị trên màn hình thiết bị',
      'Lớp ViewModel lưu trữ dữ liệu xuyên suốt thay đổi cấu hình',
      'Mẫu luồng dữ liệu một chiều (Unidirectional Data Flow)',
      'Lớp Repository điều phối các nguồn dữ liệu cục bộ và từ xa',
    ],
    correctIndex: 0,
    hint: 'Hãy nghĩ đến phép ghép giữa khung vẽ hiển thị (elements) và dữ liệu mô tả màn hình cần hiện gì (state) — kết quả người dùng nhìn thấy chính là gì?',
    explanation:
      'Tài liệu chính thức của Google định nghĩa ngắn gọn: UI là kết quả của việc gắn kết các phần tử giao diện (UI elements) với trạng thái giao diện (UI state) — tức UI là những gì người dùng thấy, còn UI state là những gì ứng dụng quy định họ phải thấy. ViewModel chỉ là state holder, UDF là mô hình dòng chảy dữ liệu, còn Repository thuộc Data Layer.',
    theory:
      'Trong UI Layer hiện đại, giao diện (UI) là hàm của trạng thái: UI = sự kết hợp giữa UI elements (Composable/View) và UI state bất biến được cung cấp từ state holder.',
    examTip:
      'Thuộc công thức kinh điển từ Google Android Docs: UI = UI elements + UI state (UI là thứ người dùng thấy, UI state là thứ app bảo họ nên thấy).',
    source: {
      name: 'Google Android Developers — Modern Android App Architecture Quiz',
      url: 'https://developer.android.com/courses/quizzes/android-architecture/architecture-layers',
      license: 'CC BY 4.0',
      originalQuestion:
        'The ___ is the combination of UI elements and UI state.',
    },
  },
  {
    id: 'SRC-ARCH-03',
    topicId: 'MAD-ARCH',
    difficulty: 'easy',
    keywords: ['Logic Layer', 'Architecture'],
    question:
      'Trong kiến trúc phân lớp khuyến nghị của Android, tầng nào đóng vai trò tránh trùng lặp mã nguồn nghiệp vụ và khuyến khích chia nhỏ trách nhiệm để không tạo ra các lớp quá lớn (large classes)?',
    options: [
      'Tầng giao diện (UI Layer) chịu trách nhiệm vẽ các thành phần màn hình',
      'Tầng dữ liệu (Data Layer) chịu trách nhiệm đọc ghi cơ sở dữ liệu cục bộ',
      'Tầng tài nguyên (Resource Layer) lưu trữ chuỗi văn bản và hình ảnh tĩnh',
      'Tầng miền nghiệp vụ / logic (Domain Layer) đóng gói UseCase dùng chung',
    ],
    correctIndex: 3,
    hint: 'Khi nhiều ViewModel cùng cần thực hiện một nghiệp vụ phức tạp giống nhau, tầng trung gian tùy chọn nào đứng giữa UI và Data để gom gọn logic đó?',
    explanation:
      'Domain Layer (Logic Layer) nằm giữa UI Layer và Data Layer, chuyên đóng gói logic nghiệp vụ phức tạp hoặc logic đơn giản được tái sử dụng bởi nhiều ViewModel thông qua các lớp UseCase nhỏ gọn. Nhờ đó, ứng dụng tránh được trùng lặp mã giữa các màn hình và ngăn ViewModel phình to thành các lớp khổng lồ khó bảo trì.',
    theory:
      'Domain Layer giúp chuẩn hóa và tái sử dụng logic nghiệp vụ qua các UseCase có trách nhiệm đơn nhất, tăng khả năng đọc hiểu và kiểm thử độc lập.',
    examTip:
      'Thấy cụm từ "tránh trùng lặp mã nguồn" (avoids code duplication) và "tránh các lớp quá lớn" (avoid large classes) -> chọn ngay Domain Layer (Logic Layer).',
    source: {
      name: 'Google Android Developers — Modern Android App Architecture Quiz',
      url: 'https://developer.android.com/courses/quizzes/android-architecture/architecture-layers',
      license: 'CC BY 4.0',
      originalQuestion:
        'The ___ layer avoids code duplication and encourages splitting responsibility to avoid large classes.',
    },
  },
  {
    id: 'SRC-ARCH-04',
    topicId: 'MAD-ARCH',
    difficulty: 'easy',
    keywords: ['Data Layer', 'Android', 'Tech Stack'],
    question:
      'Cặp thư viện Android Jetpack nào sau đây được thiết kế chuyên biệt để sử dụng trong tầng dữ liệu (Data Layer) của ứng dụng Android?',
    options: [
      'ViewModel và Navigation, chuyên quản lý trạng thái màn hình và ngăn xếp điều hướng',
      'Room và DataStore, chuyên lưu trữ dữ liệu SQLite có cấu trúc và dữ liệu khóa-giá trị bất đồng bộ',
      'Navigation và Room, dùng kết hợp để điều phối chuyển màn hình và ánh xạ truy vấn dữ liệu',
      'DataStore và ViewModel, dùng kết hợp để lưu tùy chọn người dùng và giữ trạng thái hiển thị',
    ],
    correctIndex: 1,
    hint: 'Hãy phân loại từng thư viện Jetpack theo tầng: thành phần nào gắn với màn hình/điều hướng (UI Layer), còn thành phần nào chuyên lưu trữ bền vững?',
    explanation:
      'Trong hệ sinh thái Android Jetpack, Room (trừu tượng hóa SQLite) và DataStore (thay thế hiện đại cho SharedPreferences dựa trên Coroutines/Flow) là hai thư viện tiêu biểu của Data Layer. Ngược lại, ViewModel (giữ UI state) và Navigation (điều hướng giữa các đích màn hình) đều thuộc về UI Layer nên mọi cặp chứa chúng không phải là cặp thuần Data Layer.',
    theory:
      'Data Layer trên Android thường kết hợp Room cho dữ liệu quan hệ có cấu trúc lớn và Jetpack DataStore cho dữ liệu cấu hình nhỏ dạng key-value hoặc proto.',
    examTip:
      'Phân loại nhanh Jetpack theo tầng: Data Layer = Room, DataStore; UI Layer = ViewModel, Navigation, Compose.',
    source: {
      name: 'Google Android Developers — Modern Android App Architecture Quiz',
      url: 'https://developer.android.com/courses/quizzes/android-architecture/architecture-layers',
      license: 'CC BY 4.0',
      originalQuestion:
        'Which of the following are Jetpack libraries that could be used in the data layer? Select all that apply.',
    },
  },
  {
    id: 'SRC-ARCH-05',
    topicId: 'MAD-ARCH',
    difficulty: 'easy',
    keywords: ['Data Flow', 'MVVM', 'Android'],
    question:
      'Phát biểu nào mô tả chính xác bản chất và vai trò của `StateFlow` trong luồng dữ liệu MVVM trên Android hiện đại?',
    options: [
      'Luồng dữ liệu giữ trạng thái có thể quan sát, phát giá trị hiện tại và mọi cập nhật mới cho bên thu thập',
      'Luồng lạnh (cold flow) chỉ chạy lại khối mã từ đầu cho từng bên thu thập và không lưu giữ trạng thái chung',
      'Luồng sự kiện dùng một lần mặc định không có giá trị khởi tạo và không phát lại giá trị gần nhất khi đăng ký',
      'Bộ lưu trữ dữ liệu bất đồng bộ xuống bộ nhớ thiết bị nhằm duy trì trạng thái màn hình sau khi khởi động lại',
    ],
    correctIndex: 0,
    hint: 'Chú ý hai đặc điểm của `StateFlow`: nó là hot flow luôn nắm giữ một giá trị hiện tại (state-holder) và phát cả giá trị đó lẫn các thay đổi mới.',
    explanation:
      'Theo Google Android Developers, `StateFlow` là một hot observable flow chuyên giữ trạng thái (state-holder): nó luôn có một giá trị trạng thái hiện tại và tự động phát ra giá trị hiện tại cũng như mọi cập nhật trạng thái mới nhất tới các collector ở tầng UI. Nó khác với cold `Flow` (chạy mới cho mỗi collector), khác với `SharedFlow` mặc định không có giá trị khởi tạo/replay=0, và không phải cơ chế lưu trữ đĩa bền vững như DataStore hay Room.',
    theory:
      'Trong kiến trúc MVVM kết hợp Kotlin Coroutines, `StateFlow` là thành phần trung tâm để ViewModel phơi bày UI State bất biến theo cơ chế quan sát phản ứng.',
    examTip:
      'Ghi nhớ định nghĩa chuẩn của `StateFlow`: "data-holder observable flow" phát cả trạng thái hiện tại (current) lẫn trạng thái cập nhật mới (new updates).',
    source: {
      name: 'Google Android Developers — Architecture Components',
      url: 'https://developer.android.com/courses/quizzes/android-basics-compose-unit-4-pathway-1/android-basics-compose-unit-4-pathway-1',
      license: 'CC BY 4.0',
      originalQuestion:
        '`StateFlow` is a data-holder observable flow that emits the current and new state updates.',
    },
  },
  {
    id: 'SRC-ARCH-06',
    topicId: 'MAD-ARCH',
    difficulty: 'easy',
    keywords: ['Cross-platform', 'Tech Stack', 'Android', 'iOS'],
    question:
      'Trong một dự án đa nền tảng sử dụng Kotlin Multiplatform (KMP) hướng tới cả Android và iOS, mục đích chính của source set `commonMain` là gì?',
    options: [
      'Định nghĩa riêng các API phụ thuộc sâu vào hệ điều hành Android SDK và UIKit của iOS',
      'Lưu trữ độc quyền các bộ kiểm thử đơn vị và kiểm thử giao diện cho tất cả các nền tảng đích',
      'Chứa mã nguồn Kotlin dùng chung cho tất cả các nền tảng đích (target platforms) đã khai báo',
      'Chứa các tệp cấu hình chữ ký số và chứng chỉ phát hành riêng cho Google Play và App Store',
    ],
    correctIndex: 2,
    hint: 'Phân tách tên gọi `commonMain`: "common" chỉ phạm vi chia sẻ giữa các target, còn "Main" đối lập với "Test" để phân biệt mã sản phẩm với mã kiểm thử.',
    explanation:
      'Trong cấu trúc source set của Kotlin Multiplatform, `commonMain` là nơi đặt mã nguồn Kotlin thuần dùng chung cho mọi nền tảng đích được khai báo (như Android, iOS, Desktop). Mã đặc thù hệ điều hành phải nằm ở `androidMain` hoặc `iosMain`, mã kiểm thử nằm trong các source set tương ứng như `commonTest`, còn cấu hình ký số phát hành nằm ở tầng build/signing riêng của từng nền tảng.',
    theory:
      'Kotlin source set là đơn vị tổ chức chia sẻ mã cốt lõi trong KMP, trong đó `commonMain` đóng vai trò lõi mã nguồn dùng chung cao nhất giữa mọi target.',
    examTip:
      'Nhớ vai trò `commonMain` trong KMP: mã production dùng chung cho TẤT CẢ các target đã khai báo (không chứa API riêng của Android hay iOS).',
    source: {
      name: 'Google Android Developers — Basics of Kotlin Multiplatform Pathway',
      url: 'https://developer.android.com/courses/quizzes/kotlin-multiplatform',
      license: 'CC BY 4.0',
      originalQuestion:
        'What is the primary purpose of the commonMain source set?',
    },
  },
  {
    id: 'SRC-ARCH-07',
    topicId: 'MAD-ARCH',
    difficulty: 'easy',
    keywords: ['MVVM', 'Android', 'UI Layer'],
    question:
      'Theo vòng đời của Android Jetpack Architecture Components, một đối tượng `ViewModel` bị hủy hoàn toàn (`onCleared()`) vào thời điểm nào?',
    options: [
      'Ngay sau khi Activity hoặc Fragment gọi `onPause()` do một hộp thoại hệ thống che khuất màn hình',
      'Ngay sau khi ứng dụng chuyển xuống nền và Activity hoàn tất phương thức vòng đời `onStop()`',
      'Ngay sau mọi lần `onDestroy()` được gọi, kể cả khi hệ thống tái tạo Activity do xoay màn hình',
      'Chỉ sau khi chủ sở hữu gọi `onDestroy()` để kết thúc hẳn chứ không phải do thay đổi cấu hình',
    ],
    correctIndex: 3,
    hint: 'Hãy nhớ lý do chính tạo ra `ViewModel`: nó phải sống sót qua sự kiện xoay màn hình — sự kiện vốn vẫn kích hoạt `onDestroy()` trên Activity cũ.',
    explanation:
      'Mục tiêu sống còn của `ViewModel` là bảo toàn trạng thái màn hình xuyên qua các thay đổi cấu hình (configuration change) như xoay màn hình hay đổi kích thước cửa sổ — khi đó Activity bị `onDestroy()` rồi tạo lại nhưng `ViewModel` vẫn sống. `ViewModel` chỉ gọi `onCleared()` và bị hủy sau `onDestroy()` khi chủ sở hữu thực sự kết thúc (như người dùng nhấn Back thoát màn hình).',
    theory:
      'Vòng đời `ViewModel` rộng hơn một phiên bản Activity đơn lẻ, tồn tại từ lần tạo đầu tiên cho tới khi phạm vi chủ sở hữu bị kết thúc vĩnh viễn.',
    examTip:
      'Đừng chọn bẫy "always after onDestroy": phải có điều kiện "nếu KHÔNG phải configuration change" (if it is not a configuration change).',
    source: {
      name: 'Google Android Developers — Architecture Components',
      url: 'https://developer.android.com/courses/quizzes/android-basics-kotlin-unit-3-pathway-3/android-basics-kotlin-unit-3-pathway-3',
      license: 'CC BY 4.0',
      originalQuestion: 'A ViewModel is destroyed after which of the following ?',
    },
  },
  {
    id: 'SRC-ARCH-08',
    topicId: 'MAD-ARCH',
    difficulty: 'medium',
    keywords: ['MVVM', 'UI Layer', 'Architecture'],
    question:
      'Phương án nào nêu đầy đủ và chính xác nhất các lý do kỹ thuật để sử dụng `ViewModel` trong kiến trúc ứng dụng Android?',
    options: [
      'Giữ dữ liệu sống sót qua thay đổi hướng màn hình và tách logic xử lý khỏi vòng đời UI',
      'Thay thế hoàn toàn cơ sở dữ liệu cục bộ để lưu trữ lâu dài dữ liệu người dùng khi tắt máy',
      'Lưu giữ tham chiếu trực tiếp tới các đối tượng `View` và `Activity` để cập nhật giao diện nhanh hơn',
      'Tự động tuần tự hóa toàn bộ trạng thái ứng dụng xuống đĩa cứng khi hệ điều hành thu hồi tiến trình',
    ],
    correctIndex: 0,
    hint: 'Hãy phân biệt giới hạn bộ nhớ của `ViewModel` (chỉ nằm trong RAM trong phiên sống của tiến trình) với vai trò tách biệt trách nhiệm và xoay màn hình.',
    explanation:
      'Google Android Developers chỉ ra hai lý do cốt lõi khi dùng `ViewModel`: thứ nhất, `ViewModel` và dữ liệu của nó sống sót qua thay đổi cấu hình (như xoay màn hình) của Activity/Fragment; thứ hai, nó tách biệt mã không cần phụ thuộc vào vòng đời UI khỏi mã vẽ giao diện. `ViewModel` chỉ lưu trong bộ nhớ RAM nên không thay thế cơ sở dữ liệu khi tắt máy, không tự tuần tự hóa xuống đĩa khi bị system process death (việc đó cần `SavedStateHandle`), và tuyệt đối không được giữ tham chiếu `View`/`Activity`.',
    theory:
      '`ViewModel` thực thi nguyên tắc Separation of Concerns cho UI Layer bằng cách đóng vai trò bộ giữ trạng thái có nhận thức vòng đời (lifecycle-aware state holder).',
    examTip:
      'Hai lợi ích vàng của `ViewModel`: (1) sống sót qua orientation/configuration change và (2) tách logic dữ liệu khỏi vòng đời UI Controller.',
    source: {
      name: 'Google Android Developers — Architecture Components',
      url: 'https://developer.android.com/courses/quizzes/android-basics-kotlin-unit-3-pathway-3/android-basics-kotlin-unit-3-pathway-3',
      license: 'CC BY 4.0',
      originalQuestion: 'Which of the following are reasons to use a ViewModel?',
    },
  },
  {
    id: 'SRC-ARCH-09',
    topicId: 'MAD-ARCH',
    difficulty: 'medium',
    keywords: ['Repository', 'Data Layer', 'Architecture'],
    question:
      'Khi ứng dụng di động quản lý nhiều loại dữ liệu nghiệp vụ khác nhau (ví dụ: danh sách phim, hồ sơ người dùng, lịch sử thanh toán), cách tổ chức tầng `Repository` nào tuân thủ đúng khuyến nghị kiến trúc của Android?',
    options: [
      'Gộp toàn bộ nguồn dữ liệu của mọi thực thể vào một lớp Repository duy nhất để các ViewModel gọi tập trung',
      'Tạo một lớp Repository riêng cho từng loại dữ liệu để điều phối các nguồn API và cơ sở dữ liệu của nó',
      'Bỏ qua lớp Repository trung gian để mỗi ViewModel gọi trực tiếp các Data Source cục bộ và từ xa cho gọn',
      'Tạo một lớp Repository riêng cho từng màn hình UI ngay cả khi nhiều màn hình dùng chung một thực thể dữ liệu',
    ],
    correctIndex: 1,
    hint: 'Áp dụng nguyên tắc đơn trách nhiệm cho Data Layer: ranh giới của một Repository nên chia theo màn hình, gộp toàn app hay theo loại dữ liệu?',
    explanation:
      'Theo Android App Architecture, gom mọi loại dữ liệu khác nhau vào chung một Repository duy nhất sẽ tạo lớp khổng lồ vi phạm nguyên tắc đơn trách nhiệm, còn tạo Repository theo từng màn hình sẽ gây trùng lặp khi nhiều màn hình dùng chung thực thể. Chuẩn mực là tạo một Repository riêng cho mỗi loại dữ liệu ứng dụng xử lý (ví dụ `MoviesRepository`, `PaymentsRepository`), còn bản thân một Repository đó mới điều phối nhiều Data Source (Remote API, Local DB) phục vụ chính loại dữ liệu ấy.',
    theory:
      'Mỗi miền dữ liệu trong Data Layer nên sở hữu một Repository riêng biệt đóng gói các nguồn dữ liệu liên quan, đảm bảo ranh giới trách nhiệm sạch sẽ và dễ mở rộng.',
    examTip:
      'Phân biệt kỹ bẫy đề Google: 1 Repository kết hợp nhiều Data Source (API + Cache) cho CÙNG 1 loại dữ liệu, KHÔNG gom nhiều loại dữ liệu khác nhau vào chung 1 Repository.',
    source: {
      name: 'Google Android Developers — Load and Display Images from the Internet',
      url: 'https://developer.android.com/courses/quizzes/android-basics-compose-unit-5-pathway-2/android-basics-compose-unit-5-pathway-2',
      license: 'CC BY 4.0',
      originalQuestion:
        'If your app has more than one type of data source, they should all be stored in the same repository for ease of use.',
    },
  },
  {
    id: 'SRC-ARCH-10',
    topicId: 'MAD-ARCH',
    difficulty: 'medium',
    keywords: ['Architecture', 'Repository', 'Logic Layer'],
    question:
      'Trong tài liệu kiến trúc ứng dụng Android của Google, phát biểu nào KHÔNG phải là lợi ích trực tiếp của việc áp dụng Dependency Injection (DI) cho các tầng Logic và Repository?',
    options: [
      'Tăng khả năng tái sử dụng mã nguồn giữa các thành phần khác nhau trong dự án',
      'Giúp việc tái cấu trúc (refactoring) mã nguồn dễ dàng hơn nhờ giảm sự phụ thuộc cứng',
      'Hỗ trợ kiểm thử đơn vị thuận tiện hơn bằng cách tiêm bản giả lập (Fake/Mock Repository) độc lập',
      'Trực tiếp tăng tốc độ xử lý CPU và giúp ứng dụng chạy nhanh hơn đáng kể ở thời điểm thực thi',
    ],
    correctIndex: 3,
    hint: 'Dependency Injection cải thiện thiết kế và bảo trì phần mềm ở mức kiến trúc mã nguồn — hãy tìm phương án tuyên bố lợi ích ở khía cạnh hoàn toàn khác.',
    explanation:
      'Tài liệu Google Android Developers liệt kê ba lợi ích cốt lõi của Dependency Injection: tăng khả năng tái sử dụng mã (reusability), dễ dàng tái cấu trúc (ease of refactoring) và dễ kiểm thử (ease of testing) nhờ khả năng thay thế Repository/DataSource thật bằng bản giả lập. DI là mẫu thiết kế cấu trúc mã, KHÔNG trực tiếp làm tăng tốc độ CPU hay khiến ứng dụng chạy nhanh hơn về mặt hiệu năng thực thi.',
    theory:
      'Dependency Injection tách rời việc khởi tạo đối tượng phụ thuộc khỏi nơi sử dụng chúng, giúp kiến trúc phân tầng linh hoạt, giảm ghép nối chặt và dễ viết Unit Test.',
    examTip:
      'Thuộc bộ ba lợi ích chuẩn của DI trong đề Android: Reusability + Easier Refactoring + Easier Testing; loại ngay phương án "làm app chạy nhanh hơn".',
    source: {
      name: 'Google Android Developers — Load and Display Images from the Internet',
      url: 'https://developer.android.com/courses/quizzes/android-basics-compose-unit-5-pathway-2/android-basics-compose-unit-5-pathway-2',
      license: 'CC BY 4.0',
      originalQuestion:
        'The advantages of using Dependency Injection (DI) in your app include which of the following:',
    },
  },
  {
    id: 'SRC-ARCH-11',
    topicId: 'MAD-ARCH',
    difficulty: 'medium',
    keywords: ['UI Layer', 'Android', 'Data Flow'],
    question:
      'Khi xây dựng giao diện bằng Jetpack Compose trên Android, để lưu giữ một biến trạng thái giao diện đơn giản có thể sống sót qua thay đổi cấu hình (configuration change như xoay màn hình), lập trình viên nên sử dụng API nào?',
    options: [
      'Hàm `remember {}`, vì nó tự động bảo toàn giá trị xuyên qua cả recomposition lẫn thay đổi cấu hình',
      'Hàm `mutableStateOf()` khai báo cục bộ trần mà không cần bất kỳ cơ chế ghi nhớ trạng thái nào',
      'Hàm `rememberSaveable {}`, giúp tự động lưu và khôi phục trạng thái thông qua Saved Instance State',
      'Kỹ thuật State Hoisting đơn thuần, vì nâng trạng thái lên Composable cha tự chống mất dữ liệu khi xoay',
    ],
    correctIndex: 2,
    hint: 'Trong Compose, có sự khác biệt lớn giữa việc giữ biến qua lần vẽ lại (recomposition) và việc lưu vào Bundle để sống sót khi Activity bị hủy tạo lại.',
    explanation:
      'Trong Jetpack Compose, `remember {}` chỉ giữ giá trị xuyên qua các lần tái kết hợp (recomposition) nhưng sẽ bị mất khi xảy ra configuration change khiến Activity tái tạo. Ngược lại, `rememberSaveable {}` tự động lưu giá trị (các kiểu hỗ trợ Bundle hoặc dùng Saver tùy chỉnh) vào Saved Instance State để tồn tại qua configuration change và cả system-initiated process death. Tương tự, `mutableStateOf()` khai báo cục bộ trần sẽ bị khởi tạo lại mỗi lần recomposition, còn State Hoisting chỉ nâng trạng thái lên Composable cha chứ không tự bảo toàn dữ liệu qua thay đổi cấu hình nếu thiếu `rememberSaveable` hoặc `ViewModel`.',
    theory:
      'Chọn đúng cơ chế giữ trạng thái trong Compose UI Layer: `remember` cho recomposition ngắn hạn, `rememberSaveable` cho trạng thái UI đơn giản qua configuration change, và `ViewModel` cho trạng thái màn hình gắn với nghiệp vụ.',
    examTip:
      'Phân biệt cặp Compose hay ra thi: `remember` = chỉ sống qua recomposition; `rememberSaveable` = sống sót qua cả configuration change (xoay màn hình).',
    source: {
      name: 'Google Android Developers — Architecture Components',
      url: 'https://developer.android.com/courses/quizzes/android-basics-compose-unit-4-pathway-1/android-basics-compose-unit-4-pathway-1',
      license: 'CC BY 4.0',
      originalQuestion:
        'To save a value that needs to survive a configuration change, declare its variables with ___.',
    },
  },
  {
    id: 'SRC-ARCH-12',
    topicId: 'MAD-ARCH',
    difficulty: 'medium',
    keywords: ['UI Layer', 'Data Layer', 'Architecture', 'Repository'],
    question:
      'Nhận định nào đúng nhất về việc đặt các tác vụ tốn thời gian (time-consuming tasks) và yêu cầu nhập xuất I/O (như gọi mạng hoặc đọc ghi tệp) trực tiếp trong lớp `Activity` hoặc `Fragment`?',
    options: [
      'Không nên làm vậy vì dễ chặn luồng UI, mất kết quả khi đổi cấu hình và vi phạm tách biệt trách nhiệm',
      'Nên đặt trực tiếp trong `Activity` để tiết kiệm bộ nhớ RAM do không cần khởi tạo thêm `Repository` hay `ViewModel`',
      'Chỉ nên tránh với tác vụ đọc cơ sở dữ liệu, còn lời gọi HTTP tải ảnh nên đặt thẳng trong `onCreate()` của `Activity`',
      'Hoàn toàn được khuyến khích vì hệ điều hành Android tự động chuyển mọi dòng mã trong `Activity` sang luồng nền',
    ],
    correctIndex: 0,
    hint: 'Hãy nghĩ đến luồng thực thi mặc định của `Activity` (Main Thread) và chuyện gì xảy ra khi người dùng xoay màn hình giữa lúc tác vụ mạng đang chạy.',
    explanation:
      'Google Android Developers nhấn mạnh không được thực thi tác vụ tốn thời gian và I/O trực tiếp trong `Activity`/`Fragment`. UI Controller có vòng đời biến động mạnh (dễ bị hủy tạo lại khi xoay màn hình hoặc thiếu RAM) và chạy trên Main Thread; hệ điều hành không tự đẩy mã trong `Activity` sang luồng nền và thậm chí chặn gọi mạng đồng bộ trên Main Thread. Do đó mọi tác vụ I/O phải ủy thác xuống `Repository` ở Data Layer chạy bất đồng bộ trên luồng nền và điều phối qua `ViewModel`.',
    theory:
      'Activity và Fragment chỉ nên tập trung điều phối hiển thị và sự kiện hệ thống; mọi thao tác I/O và xử lý nặng phải nằm ngoài UI Controller để tránh ANR và rò rỉ tài nguyên.',
    examTip:
      'Nguyên tắc bất di bất dịch trên Android: tuyệt đối KHÔNG chạy tác vụ nặng/I/O trực tiếp trong Activity hoặc Fragment.',
    source: {
      name: 'Google Android Developers — Architecture Components',
      url: 'https://developer.android.com/courses/quizzes/android-basics-kotlin-unit-3-pathway-3/android-basics-kotlin-unit-3-pathway-3',
      license: 'CC BY 4.0',
      originalQuestion:
        'True or False: You should execute time-consuming tasks and I/O requests in your Activity/Fragment.',
    },
  },
  {
    id: 'SRC-ARCH-13',
    topicId: 'MAD-ARCH',
    difficulty: 'medium',
    keywords: ['Native', 'Cross-platform', 'Tech Stack'],
    question:
      'Theo tài liệu Kotlin Multiplatform Pathway của Google Android Developers, phát biểu nào KHÔNG đúng khi nói về lợi ích của việc áp dụng Kotlin Multiplatform (KMP)?',
    options: [
      'Đạt hiệu năng Native trên từng nền tảng đích nhờ mã nguồn được biên dịch sát nền tảng hệ điều hành',
      'Loại bỏ hoàn toàn nhu cầu phải viết bất kỳ dòng mã đặc thù nền tảng nào trong mọi dự án',
      'Cho phép áp dụng dần dần (gradual adoption), bắt đầu từ thành phần nhỏ rồi mở rộng phạm vi chia sẻ',
      'Linh hoạt lựa chọn phần mã muốn chia sẻ và phần mã viết thuần Native, đồng thời giảm trùng lặp mã',
    ],
    correctIndex: 1,
    hint: 'Hãy cảnh giác với tuyên bố mang tính tuyệt đối 100%: triết lý KMP là chia sẻ linh hoạt hay ép xóa bỏ hoàn toàn mọi mã đặc thù của Android và iOS?',
    explanation:
      'Triết lý thực dụng của Kotlin Multiplatform là chia sẻ mã linh hoạt chứ KHÔNG cố gắng loại bỏ 100% mã đặc thù nền tảng: đội ngũ vẫn có thể và thường viết mã Native cho giao diện chuẩn OS hoặc các API phần cứng chuyên biệt. Các lợi ích đích thực của KMP gồm hiệu năng Native, quyền tự do chọn phần chia sẻ, khả năng áp dụng từng bước và giảm thời gian bảo trì mã trùng lặp.',
    theory:
      'Kotlin Multiplatform cân bằng giữa tái sử dụng mã Cross-platform và sức mạnh Native, cho phép tích hợp từng phần vào dự án Android/iOS hiện có mà không buộc viết lại toàn bộ.',
    examTip:
      'Cẩn thận các câu khẳng định tuyệt đối về Cross-platform: KMP KHÔNG loại bỏ hoàn toàn mã đặc thù nền tảng (platform-specific code).',
    source: {
      name: 'Google Android Developers — Basics of Kotlin Multiplatform Pathway',
      url: 'https://developer.android.com/courses/quizzes/kotlin-multiplatform',
      license: 'CC BY 4.0',
      originalQuestion:
        'What are the key benefits of adopting Kotlin Multiplatform (KMP)?',
    },
  },
  {
    id: 'SRC-ARCH-14',
    topicId: 'MAD-ARCH',
    difficulty: 'medium',
    keywords: ['Cross-platform', 'Logic Layer', 'Data Layer'],
    question:
      'Cách tiếp cận chia sẻ mã nguồn nào được Google Android Developers ghi nhận là phổ biến và phù hợp khi các đội ngũ di động bắt đầu áp dụng Kotlin Multiplatform (KMP)?',
    options: [
      'KMP áp đặt cứng một danh sách cố định các tầng bắt buộc phải chia sẻ thì mới đạt hiệu năng tối ưu',
      'Chỉ hỗ trợ chia sẻ các tệp định nghĩa giao diện, hoàn toàn chưa chia sẻ được tầng mạng hay cơ sở dữ liệu',
      'Khởi đầu chia sẻ Logic và Data Layer (mô hình, DB, mạng, test), sau đó mở rộng linh hoạt lên presentation hoặc UI',
      'Bắt buộc xóa toàn bộ mã Swift và Kotlin hiện có để viết lại toàn bộ sản phẩm cùng lúc trong một lần duy nhất',
    ],
    correctIndex: 2,
    hint: 'Các đội ngũ có sẵn ứng dụng Android/iOS thường muốn giảm rủi ro bằng cách chia sẻ phần nào trước tiên — tầng dữ liệu/nghiệp vụ thuần hay viết lại toàn bộ?',
    explanation:
      'Theo KMP Pathway, KMP không ép buộc một khuôn mẫu duy nhất và không buộc viết lại toàn bộ ứng dụng cùng lúc: các đội ngũ di động thường khởi đầu an toàn bằng cách chia sẻ một lát cắt rõ ràng của nghiệp vụ và dữ liệu (data models, database access, networking và unit tests liên quan), sau đó tùy nhu cầu có thể mở rộng lên presentation logic hoặc cả giao diện với Compose Multiplatform.',
    theory:
      'Khả năng chia sẻ từng lớp từ Data Layer và Logic Layer trở lên giúp các đội ngũ giảm rủi ro kỹ thuật khi chuyển đổi sang kiến trúc đa nền tảng.',
    examTip:
      'Nhớ lộ trình khởi đầu phổ biến nhất của KMP: chia sẻ data models + DB + network + tests trước, rồi mở rộng linh hoạt theo nhu cầu.',
    source: {
      name: 'Google Android Developers — Basics of Kotlin Multiplatform Pathway',
      url: 'https://developer.android.com/courses/quizzes/kotlin-multiplatform',
      license: 'CC BY 4.0',
      originalQuestion:
        'Which statements correctly describe the common approaches for code sharing in KMP?',
    },
  },
  {
    id: 'SRC-ARCH-15',
    topicId: 'MAD-ARCH',
    difficulty: 'medium',
    keywords: ['Cross-platform', 'Android', 'iOS', 'Tech Stack'],
    question:
      'Trong một dự án Kotlin Multiplatform nhắm đến ba nền tảng Android, iOS và Desktop, source set nào bị cấm khai báo phụ thuộc (dependencies) trực tiếp vào các thư viện đặc thù của riêng một nền tảng?',
    options: [
      'Source set `androidMain` dùng cho mã đặc thù hệ điều hành Android',
      'Source set `iosMain` dùng cho mã đặc thù hệ điều hành iOS',
      'Source set `jvmMain` dùng cho mã chạy trên máy ảo Java Desktop',
      'Source set `commonMain` chứa mã nguồn dùng chung cho mọi nền tảng đích',
    ],
    correctIndex: 3,
    hint: 'Source set nào phải biên dịch thành công trên TẤT CẢ các nền tảng Android, iOS và Desktop nên không thể phụ thuộc thư viện chỉ chạy ở một hệ điều hành?',
    explanation:
      'Mã nguồn trong `commonMain` phải biên dịch thành công trên tất cả các target đã khai báo (Android, iOS, Desktop), vì vậy KMP ngăn chặn việc thêm trực tiếp thư viện chỉ hỗ trợ một nền tảng riêng lẻ vào `commonMain`. Các thư viện đặc thù hệ điều hành chỉ được khai báo trong source set tương ứng (`androidMain`, `iosMain`, `jvmMain`), còn thư viện đa nền tảng dùng chung mới đặt ở `commonMain`.',
    theory:
      'Kỷ luật phụ thuộc theo source set đảm bảo tính độc lập nền tảng của lõi dùng chung `commonMain`, ngăn mã Android/iOS rò rỉ vào tầng nghiệp vụ đa nền tảng.',
    examTip:
      'Quy tắc dependency trong KMP: thư viện đa nền tảng -> `commonMain`; thư viện đặc thù từng OS -> TUYỆT ĐỐI không đặt trong `commonMain`.',
    source: {
      name: 'Google Android Developers — Basics of Kotlin Multiplatform Pathway',
      url: 'https://developer.android.com/courses/quizzes/kotlin-multiplatform',
      license: 'CC BY 4.0',
      originalQuestion:
        'Where are you explicitly prevented from setting dependencies on platform-specific libraries in a project targeting Android, iOS, and Desktop?',
    },
  },
  {
    id: 'SRC-ARCH-16',
    topicId: 'MAD-ARCH',
    difficulty: 'hard',
    keywords: ['Data Flow', 'MVVM', 'UI Layer'],
    question:
      'Theo khuyến nghị Modern Android App Architecture của Google về xử lý UI Events, các sự kiện phát sinh từ `ViewModel` gửi tới giao diện (như hiển thị thông báo lỗi một lần hoặc phản hồi sau khi lưu thành công) nên được mô hình hóa như thế nào?',
    options: [
      'Gọi trực tiếp phương thức hiển thị `Toast` hoặc `Snackbar` từ bên trong `ViewModel` qua tham chiếu `Context`',
      'Mô hình hóa thành một phần của UI State bất biến để UI quan sát, hiển thị và báo lại ViewModel khi xử lý xong',
      'Phát qua luồng sự kiện không lưu trạng thái (Channel hoặc SharedFlow không replay) rồi bỏ qua xác nhận từ UI',
      'Bỏ qua việc theo dõi trạng thái xử lý vì các sự kiện dùng một lần không bao giờ bị thất lạc khi xoay màn hình',
    ],
    correctIndex: 1,
    hint: 'Nếu gửi sự kiện kiểu bắn-và-quên (fire-and-forget) khi UI vừa bị dừng hoặc xoay màn hình, sự kiện có thể bị mất — theo UDF nên biểu diễn chúng thành gì?',
    explanation:
      'Hướng dẫn kiến trúc hiện đại của Google khuyến nghị mọi UI event bắt nguồn từ `ViewModel` đều nên được chuyển đổi thành UI State (ví dụ danh sách `userMessages` trong `UiState`), sau khi UI hiển thị thì gọi hàm thông báo cho `ViewModel` xóa thông điệp đó khỏi state. Cách tiếp cận này tuân thủ tuyệt đối Unidirectional Data Flow và khắc phục nhược điểm thất lạc sự kiện khi giao diện đang dừng hoặc tái tạo mà các cơ chế bắn-và-quên như Channel/SharedFlow không replay dễ gặp phải, đồng thời không làm rò rỉ `Context` trong `ViewModel`.',
    theory:
      'Chuyển hóa ViewModel events thành UI State đảm bảo tính nhất quán theo UDF: UI luôn là phản chiếu trung thực của trạng thái tại mọi thời điểm vòng đời.',
    examTip:
      'Gặp câu hỏi Google Modern Architecture về "UI events coming from the ViewModel" -> luôn nhớ quy tắc vàng: "model them as state" (mô hình hóa thành UI State).',
    source: {
      name: 'Google Android Developers — Modern Android App Architecture Quiz',
      url: 'https://developer.android.com/courses/quizzes/android-architecture/architecture-layers',
      license: 'CC BY 4.0',
      originalQuestion:
        'True or false? All UI events coming from the ViewModel should be modeled as state.',
    },
  },
  {
    id: 'SRC-ARCH-17',
    topicId: 'MAD-ARCH',
    difficulty: 'hard',
    keywords: ['UI Layer', 'Logic Layer', 'MVVM'],
    question:
      'Theo phân tách trách nhiệm trong Modern Android App Architecture của Google, vị trí đúng của logic hành vi giao diện (UI behavior logic — như cách hiển thị định dạng trên màn hình, điều khiển cuộn, mở Snackbar hay xử lý điều hướng UI) là ở đâu?',
    options: [
      'Đặt toàn bộ trong `ViewModel` để tập trung mọi luồng điều khiển và không viết hàm hỗ trợ ở lớp UI',
      'Đặt trong `Data Layer` cạnh `Repository` để đồng bộ trực tiếp hành vi màn hình với dữ liệu cục bộ',
      'Đặt trong `Domain Layer` dưới dạng các UseCase dù cần phụ thuộc trực tiếp vào `NavController` hoặc `Context`',
      'Đặt trong lớp UI (Composable/Activity/Fragment) hoặc plain state holder thay vì đặt trong `ViewModel`',
    ],
    correctIndex: 3,
    hint: 'Những thao tác như cuộn danh sách, mở Snackbar hay dùng `NavController` phụ thuộc trực tiếp vào bộ công cụ UI/Context — thành phần nào không nên giữ chúng?',
    explanation:
      'Tài liệu Google phân biệt rõ hai loại logic: logic nghiệp vụ / tạo dữ liệu màn hình thuộc `ViewModel`, Domain và Data Layer; còn UI behavior logic (cách trình bày trạng thái lên màn hình, điều khiển `SnackbarHostState`, `NavController`, định dạng phụ thuộc `Context`/tài nguyên UI) KHÔNG nên nằm trong `ViewModel`, Domain hay Data Layer mà nên đặt ở lớp UI hoặc plain state holder có vòng đời gắn liền với UI.',
    theory:
      'Tách UI behavior logic khỏi `ViewModel` giữ cho `ViewModel` độc lập với các thành phần phụ thuộc `Context`/UI toolkit, dễ kiểm thử và không gây rò rỉ bộ nhớ.',
    examTip:
      'Cẩn thận bẫy tưởng đúng nhưng SAI: UI behavior logic KHÔNG nằm trong `ViewModel` — nó thuộc về lớp UI hoặc plain state holder.',
    source: {
      name: 'Google Android Developers — Modern Android App Architecture Quiz',
      url: 'https://developer.android.com/courses/quizzes/android-architecture/architecture-layers',
      license: 'CC BY 4.0',
      originalQuestion:
        'True or false? The UI behavior logic or UI logic should be present in a ViewModel.',
    },
  },
  {
    id: 'SRC-ARCH-18',
    topicId: 'MAD-ARCH',
    difficulty: 'hard',
    keywords: ['Native', 'Cross-platform', 'Tech Stack'],
    question:
      'Trong Kotlin Multiplatform (KMP), cơ chế `expect` và `actual` dùng để kết nối mã dùng chung với các cài đặt Native đặc thù của Android/iOS có thể áp dụng cho tập hợp các khai báo Kotlin nào?',
    options: [
      'Chỉ áp dụng cho các hàm (functions) và thuộc tính (properties) khai báo ở cấp cao nhất',
      'Chỉ áp dụng cho các lớp (classes) và giao diện (interfaces) trừu tượng phục vụ tiêm phụ thuộc',
      'Áp dụng cho cả hàm, lớp, giao diện, kiểu liệt kê (enums), thuộc tính và chú thích (annotations)',
      'Chỉ áp dụng cho các kiểu liệt kê (enums) và chú thích (annotations) xử lý tại thời điểm biên dịch',
    ],
    correctIndex: 2,
    hint: 'Trong thực tế chia sẻ mã KMP, mã chung không chỉ cần gọi hàm Native mà còn cần tạo đối tượng, hằng số, kiểu liệt kê và annotation — phạm vi hỗ trợ rộng tới đâu?',
    explanation:
      'Cơ chế `expect`/`actual` của Kotlin Multiplatform cho phép khai báo hợp đồng (`expect`) trong `commonMain` và cung cấp cài đặt Native tương ứng (`actual`) trong `androidMain` hay `iosMain`. Theo tài liệu KMP chính thức, cơ chế này hỗ trợ rộng rãi cho cả functions, classes, interfaces, enumerations, properties và annotations, chứ không giới hạn chỉ ở một vài nhóm nhỏ.',
    theory:
      '`expect` và `actual` là cầu nối chuẩn mức ngôn ngữ trong KMP để mã đa nền tảng truy cập an toàn các API bản địa của Android và iOS mà vẫn đảm bảo kiểm tra kiểu tại thời điểm biên dịch.',
    examTip:
      'Gặp câu hỏi về phạm vi áp dụng của `expect`/`actual` trong KMP -> chọn phương án đầy đủ nhất gồm 6 loại khai báo: functions, classes, interfaces, enums, properties và annotations.',
    source: {
      name: 'Google Android Developers — Basics of Kotlin Multiplatform Pathway',
      url: 'https://developer.android.com/courses/quizzes/kotlin-multiplatform',
      license: 'CC BY 4.0',
      originalQuestion:
        'To which Kotlin declarations can the expect and actual mechanism be applied?',
    },
  },
  {
    id: 'SRC-ARCH-19',
    topicId: 'MAD-ARCH',
    difficulty: 'hard',
    keywords: ['iOS', 'Native', 'Cross-platform'],
    question:
      'Khi tích hợp trực tiếp module dùng chung của Kotlin Multiplatform vào ứng dụng iOS Native trong môi trường Xcode, tác vụ Gradle nào được thiết kế chuyên biệt để nhúng và ký mã (embed and sign) Kotlin framework?',
    options: [
      'Tác vụ `exportKotlinBinaryForXcode` chạy trước bước kiểm thử giao diện',
      'Tác vụ `embedAndSignAppleFrameworkForXcode` được gọi trong Build Phase của Xcode',
      'Tác vụ `buildIosFramework` dùng để tạo tệp lưu trữ nguồn mở không ký số',
      'Tác vụ `syncKotlinFrameworkForXcode` dùng để đồng bộ tệp cấu hình CocoaPods',
    ],
    correctIndex: 1,
    hint: 'Tên tác vụ Gradle chính thức của KMP mô tả đúng cả ba hành động/đối tượng trong đề bài: nhúng (embed), ký mã (sign) và đích Apple framework cho Xcode.',
    explanation:
      'Trong quy trình tích hợp trực tiếp (direct integration) KMP với Xcode mà không qua CocoaPods hay Swift Package Manager riêng lẻ, Gradle cung cấp tác vụ chuyên biệt `embedAndSignAppleFrameworkForXcode`. Khi gắn vào Run Script Build Phase trong Xcode, tác vụ này tự động xác định biến môi trường build của Xcode (kiến trúc CPU, Debug/Release), biên dịch, nhúng và ký số Apple framework tương ứng.',
    theory:
      'Tác vụ `embedAndSignAppleFrameworkForXcode` tự động hóa cầu nối biên dịch giữa hệ sinh thái Gradle (Kotlin) và Xcode (Swift/iOS Native), đảm bảo ứng dụng iOS luôn dùng đúng bản framework mới nhất.',
    examTip:
      'Nhớ chính xác tên Gradle task cho tích hợp trực tiếp KMP -> Xcode: `embedAndSignAppleFrameworkForXcode` (có đủ 3 ý: embed + sign + AppleFrameworkForXcode).',
    source: {
      name: 'Google Android Developers — Basics of Kotlin Multiplatform Pathway',
      url: 'https://developer.android.com/courses/quizzes/kotlin-multiplatform',
      license: 'CC BY 4.0',
      originalQuestion:
        'Which Gradle task is designed specifically for the Xcode environment to embed and sign the Kotlin framework during direct integration?',
    },
  },
  {
    id: 'SRC-ARCH-20',
    topicId: 'MAD-ARCH',
    difficulty: 'hard',
    keywords: ['Cross-platform', 'Architecture', 'Tech Stack'],
    question:
      'Trong dự án Kotlin Multiplatform có cấu trúc phân cấp source set, khi trình biên dịch xây dựng đầu ra cho một nền tảng đích cụ thể (ví dụ target JVM), những source set nào sẽ được đưa vào quá trình biên dịch?',
    options: [
      'Tất cả source set gắn với target đó, gồm `commonMain`, các source set trung gian liên quan và `jvmMain`',
      'Duy nhất source set đặc thù của nền tảng đích (`jvmMain`), bỏ qua toàn bộ mã nguồn khai báo trong `commonMain`',
      'Duy nhất source set dùng chung `commonMain`, không biên dịch các lớp cài đặt `actual` nằm ở source set đích',
      'Chỉ các source set khai báo phụ thuộc trực tiếp vào thư viện JVM và bỏ qua mọi tầng trung gian dùng chung khác',
    ],
    correctIndex: 0,
    hint: 'Cấu trúc source set phân cấp kế thừa từ gốc chung qua các tầng trung gian xuống nền tảng đích — trình biên dịch gom phần nào của chuỗi đó?',
    explanation:
      'Mô hình phân cấp source set (hierarchical source sets) trong KMP cho phép chia sẻ mã ở nhiều mức độ khác nhau (chung toàn bộ ở `commonMain`, chung một nhóm nền tảng ở intermediate source sets như `appleMain` hay `nativeMain`, và riêng từng đích ở `jvmMain`/`iosArm64Main`). Khi biên dịch cho một target như JVM, trình biên dịch gộp toàn bộ chuỗi source set thuộc target đó từ `commonMain` qua các tầng trung gian tới `jvmMain`.',
    theory:
      'Cơ chế kế thừa source set phân cấp giúp KMP biên dịch thành mã bản địa hoàn chỉnh cho từng target bằng cách tổng hợp `commonMain`, các tầng trung gian và mã đặc thù của target.',
    examTip:
      'Khi biên dịch một target cụ thể trong KMP, luôn chọn phương án tổng hợp ĐẦY ĐỦ: `commonMain` + các intermediate source sets liên quan + platform source set của target đó.',
    source: {
      name: 'Google Android Developers — Basics of Kotlin Multiplatform Pathway',
      url: 'https://developer.android.com/courses/quizzes/kotlin-multiplatform',
      license: 'CC BY 4.0',
      originalQuestion:
        'When compiling for a target like JVM, which source sets are included?',
    },
  },
];
