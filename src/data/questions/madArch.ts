import type { RawQuestion } from '../../types/quiz';

export const MAD_ARCH_QUESTIONS: readonly RawQuestion[] = [
  {
    id: 'MAD-ARCH-01',
    topicId: 'MAD-ARCH',
    difficulty: 'easy',
    keywords: ['Native', 'Android', 'iOS'],
    question:
      'Trong phát triển ứng dụng di động Native (bản địa) hiện đại, bộ ngôn ngữ và bộ công cụ xây dựng giao diện chính thức được Google (Android) và Apple (iOS) khuyến nghị ưu tiên hiện nay là gì?',
    options: [
      'Dart cùng Flutter SDK cho Android và JavaScript cùng React Native cho iOS',
      'Kotlin cùng Jetpack Compose (hoặc XML Views) cho Android và Swift cùng SwiftUI (hoặc UIKit) cho iOS',
      'C# cùng .NET MAUI cho Android và Python cùng Kivy cho iOS',
      'TypeScript cùng Ionic Framework cho Android và Objective-C cùng Cordova cho iOS',
    ],
    correctIndex: 1,
    explanation:
      'Phát triển Native sử dụng trực tiếp ngôn ngữ và SDK bản địa do chính hãng phát triển hệ điều hành cung cấp: Google khuyến nghị Kotlin kết hợp Jetpack Compose (song song hỗ trợ XML Views truyền thống) trên Android, còn Apple khuyến nghị Swift kết hợp SwiftUI (song song UIKit) trên iOS. Các bộ công cụ như Flutter, React Native, .NET MAUI hay Ionic đều thuộc nhóm Cross-platform hoặc Hybrid.',
    theory:
      'Ứng dụng Native được biên dịch và chạy trực tiếp trên nền tảng đích với Kotlin/Jetpack Compose (Android) và Swift/SwiftUI (iOS), cho phép khai thác tối đa hiệu năng và API hệ điều hành.',
    examTip:
      'Ghi nhớ cặp Native chính thức hiện đại: Android = Kotlin + Jetpack Compose; iOS = Swift + SwiftUI.',
  },
  {
    id: 'MAD-ARCH-02',
    topicId: 'MAD-ARCH',
    difficulty: 'easy',
    keywords: ['Cross-platform', 'Native', 'Tech Stack'],
    question:
      'Ưu điểm kinh tế và vận hành nổi bật nhất khi lựa chọn công nghệ Cross-platform (như Flutter hoặc React Native) so với phát triển hai ứng dụng Native độc lập là gì?',
    options: [
      'Loại bỏ hoàn toàn nhu cầu kiểm thử ứng dụng trên thiết bị thật Android và iOS trước khi phát hành',
      'Tự động truy cập mọi API phần cứng mới nhất của Apple và Google ngay trong ngày ra mắt mà không cần plugin hay bridge',
      'Luôn tạo ra tệp cài đặt nhỏ hơn và tiêu thụ bộ nhớ RAM thấp hơn mọi ứng dụng viết thuần Native',
      'Chia sẻ phần lớn mã nguồn giữa Android và iOS trên cùng một codebase, giúp rút ngắn thời gian ra mắt (time-to-market) và giảm chi phí bảo trì',
    ],
    correctIndex: 3,
    explanation:
      'Thế mạnh cốt lõi của Cross-platform là khả năng dùng chung phần lớn mã nguồn giao diện và nghiệp vụ cho cả Android lẫn iOS, nhờ đó một đội ngũ có thể ra mắt đồng thời hai nền tảng nhanh hơn và đồng bộ tính năng dễ hơn. Tuy nhiên, nhóm vẫn phải kiểm thử trên thiết bị thật cả hai hệ điều hành, kích thước gói cài đặt thường nhỉnh hơn do kèm runtime/engine, và khi OS ra API phần cứng mới thường cần chờ cộng đồng cập nhật plugin hoặc viết cầu nối Native.',
    theory:
      'Cross-platform đánh đổi một phần quyền kiểm soát sát phần cứng để lấy năng suất phát triển đa nền tảng, giảm chi phí nhân sự và rút ngắn time-to-market.',
    examTip:
      'Đừng mắc bẫy các tuyên bố tuyệt đối như "Cross-platform không cần test thiết bị thật" hay "luôn nhẹ hơn Native" — ưu điểm thật là chia sẻ codebase và tăng tốc time-to-market.',
  },
  {
    id: 'MAD-ARCH-03',
    topicId: 'MAD-ARCH',
    difficulty: 'easy',
    keywords: ['Architecture', 'UI Layer', 'Logic Layer'],
    question:
      'Nguyên tắc "Separation of Concerns" (Tách biệt mối quan tâm) trong kiến trúc ứng dụng di động yêu cầu điều nào sau đây?',
    options: [
      'Phân chia ứng dụng thành các tầng/thành phần có trách nhiệm rõ ràng, không viết trực tiếp logic gọi mạng, truy vấn SQLite và xử lý nghiệp vụ bên trong Activity/Fragment/ViewController',
      'Gộp toàn bộ mã nguồn giao diện, xử lý nghiệp vụ và truy xuất cơ sở dữ liệu vào một lớp Activity duy nhất để giảm số lượng tệp tin',
      'Tách mỗi nút bấm và mỗi nhãn văn bản trên màn hình thành một ứng dụng độc lập riêng biệt trên thiết bị',
      'Cấm các thành phần ở các tầng khác nhau giao tiếp với nhau dưới mọi hình thức để tránh phát sinh phụ thuộc',
    ],
    correctIndex: 0,
    explanation:
      'Separation of Concerns (SoC) là nguyên lý nền tảng giúp mã nguồn di động dễ đọc, dễ bảo trì và dễ viết Unit Test: các lớp UI (Activity, Fragment, Composable, ViewController) chỉ đảm nhận hiển thị và bắt tương tác, trong khi xử lý nghiệp vụ nằm ở Logic Layer và truy xuất dữ liệu nằm ở Data Layer. Dồn hết vào Activity tạo ra "God Class" dễ rò rỉ bộ nhớ và khó kiểm thử; ngược lại, các tầng vẫn cần giao tiếp có kiểm soát qua hợp đồng rõ ràng.',
    theory:
      'Separation of Concerns quy định mỗi tầng kiến trúc đảm nhiệm một trách nhiệm đơn nhất (UI hiển thị, Logic xử lý nghiệp vụ, Data quản lý dữ liệu), tránh hình thành God Activity/ViewController.',
    examTip:
      'Trong đề thi kiến trúc Android/iOS, thấy dấu hiệu "gọi Retrofit/SQLite thẳng trong Activity" là vi phạm rõ ràng Separation of Concerns.',
  },
  {
    id: 'MAD-ARCH-04',
    topicId: 'MAD-ARCH',
    difficulty: 'easy',
    keywords: ['UI Layer', 'Architecture', 'MVVM'],
    question:
      'Trong kiến trúc ứng dụng di động phân lớp hiện đại, trách nhiệm chính của tầng giao diện (UI Layer) là gì?',
    options: [
      'Quản lý trực tiếp kết nối cơ sở dữ liệu SQLite, thực thi câu lệnh SQL và đồng bộ bộ nhớ đệm ngoại tuyến',
      'Thực hiện phân tích cú pháp JSON thô từ máy chủ REST API và cấu hình cơ chế thử lại khi mạng chập chờn',
      'Hiển thị trạng thái dữ liệu (UI State) lên màn hình cho người dùng và chuyển tiếp các sự kiện tương tác của người dùng tới lớp quản lý trạng thái/logic',
      'Lưu trữ vĩnh viễn khóa bí mật mã hóa và thực thi các tác vụ tính toán nghiệp vụ cốt lõi dùng chung cho toàn ứng dụng',
    ],
    correctIndex: 2,
    explanation:
      'Tầng UI (gồm các thành phần hiển thị như Composable/XML/SwiftUI View và bộ giữ trạng thái màn hình) có hai nhiệm vụ cốt lõi: biến đổi dữ liệu trạng thái thành giao diện trực quan và thu nhận thao tác người dùng (chạm nút, nhập chữ) để đẩy xuống xử lý. Quản lý SQLite/Cache và phân tích JSON API thuộc trách nhiệm của Data Layer, còn nghiệp vụ dùng chung thuộc Logic Layer.',
    theory:
      'UI Layer giữ vai trò "bộ phản chiếu trạng thái" (Render UI State) và "cổng tiếp nhận tương tác" (Forward User Events), không chứa logic truy xuất dữ liệu cấp thấp.',
    examTip:
      'Tóm gọn UI Layer trong 2 hành động: Hiển thị State (Render) và Gửi Event (Forward), không gọi DB hay HTTP trực tiếp.',
  },
  {
    id: 'MAD-ARCH-05',
    topicId: 'MAD-ARCH',
    difficulty: 'easy',
    keywords: ['Data Layer', 'Repository', 'Architecture'],
    question:
      'Vai trò cốt lõi của tầng dữ liệu (Data Layer) trong kiến trúc ứng dụng di động phân tầng là gì?',
    options: [
      'Vẽ các thành phần giao diện thích ứng theo kích thước màn hình và xử lý hiệu ứng chuyển cảnh giữa các màn hình',
      'Chỉ chịu trách nhiệm định dạng màu sắc chủ đề Sáng/Tối và ngôn ngữ hiển thị trên màn hình cài đặt',
      'Điều khiển trực tiếp vòng đời của Activity và hủy bỏ các màn hình không còn hiển thị trên Back Stack',
      'Quản lý dữ liệu ứng dụng thông qua các Repository và Data Source (như Remote API, Local Database, Preferences) để cung cấp dữ liệu nhất quán cho các tầng trên',
    ],
    correctIndex: 3,
    explanation:
      'Data Layer là nơi chứa dữ liệu ứng dụng và các quy tắc truy xuất/đồng bộ dữ liệu thông qua mô hình Repository kết hợp các nguồn dữ liệu cụ thể (Remote Data Source gọi REST API, Local Data Source đọc/ghi Room SQLite hoặc DataStore/Preferences). Việc vẽ giao diện, xử lý theme hay điều khiển Back Stack đều thuộc tầng UI/Navigation chứ không thuộc Data Layer.',
    theory:
      'Data Layer đóng gói toàn bộ chi tiết lưu trữ và giao tiếp mạng (API, SQLite, Cache), cung cấp dữ liệu sạch và bất biến lên Logic Layer và UI Layer thông qua Repository.',
    examTip:
      'Cứ thấy Retrofit, REST API, SQLite/Room, Cache, SharedPreferences/DataStore -> xếp ngay vào Data Layer.',
  },
  {
    id: 'MAD-ARCH-06',
    topicId: 'MAD-ARCH',
    difficulty: 'easy',
    keywords: ['MVVM', 'UI Layer', 'Data Flow'],
    question:
      'Trong mẫu kiến trúc MVVM (Model – View – ViewModel) trên thiết bị di động, vai trò đặc trưng của ViewModel là gì?',
    options: [
      'Trực tiếp khởi tạo và điều khiển từng đối tượng nút bấm, ô nhập liệu trên màn hình thông qua tham chiếu View cụ thể',
      'Lưu giữ trạng thái hiển thị của màn hình, xử lý sự kiện từ View, giao tiếp với Logic/Data Layer và phát dữ liệu quan sát được (observable state) mà không phụ thuộc trực tiếp vào View',
      'Thay thế hoàn toàn cơ sở dữ liệu cục bộ bằng cách lưu toàn bộ dữ liệu lịch sử ứng dụng vĩnh viễn trên bộ nhớ RAM',
      'Chỉ làm nhiệm vụ chuyển đổi tệp ảnh sang định dạng nén để tối ưu dung lượng khi đóng gói ứng dụng',
    ],
    correctIndex: 1,
    explanation:
      'Trong MVVM, ViewModel đóng vai trò cầu nối giữa View và Model/Repository: nó giữ UI State (trên Android còn sống sót qua Configuration Change như xoay màn hình), tiếp nhận hành động từ View, gọi UseCase/Repository để lấy hoặc cập nhật dữ liệu, rồi cập nhật luồng trạng thái (StateFlow/LiveData/@Published) để View tự động quan sát và vẽ lại. ViewModel hoàn toàn không biết và không giữ tham chiếu đến View cụ thể.',
    theory:
      'MVVM tách biệt View khỏi logic chuẩn bị dữ liệu bằng ViewModel: View quan sát (observe) ViewModel, còn ViewModel không bao giờ tham chiếu ngược tới View.',
    examTip:
      'Đặc điểm nhận dạng MVVM chuẩn: View -> biết ViewModel (observe state), nhưng ViewModel -> KHÔNG biết View.',
  },
  {
    id: 'MAD-ARCH-07',
    topicId: 'MAD-ARCH',
    difficulty: 'easy',
    keywords: ['Repository', 'Data Layer', 'Architecture'],
    question:
      'Mẫu thiết kế Repository Pattern được sử dụng trong tầng dữ liệu của ứng dụng di động nhằm giải quyết bài toán chính nào?',
    options: [
      'Cung cấp một giao diện trừu tượng thống nhất để truy xuất dữ liệu, ẩn đi sự phức tạp của việc kết hợp nhiều nguồn dữ liệu như Remote API và Local Database',
      'Tự động dịch toàn bộ mã nguồn ứng dụng từ ngôn ngữ Kotlin sang Swift để chạy được trên cả hai hệ điều hành',
      'Thay thế hệ thống điều hướng màn hình nhằm quản lý ngăn xếp quay lại (Back Stack) của ứng dụng',
      'Đảm bảo mọi yêu cầu mạng đều được thực thi đồng bộ ngay trên Main Thread để giao diện hiển thị tức thì',
    ],
    correctIndex: 0,
    explanation:
      'Repository đóng vai trò lớp trung gian trừu tượng hóa các nguồn dữ liệu (Data Sources): ViewModel hay UseCase chỉ cần gọi `userRepository.getProfile()` mà không cần quan tâm dữ liệu đến từ cache bộ nhớ, Room Database cục bộ hay lời gọi Retrofit tới máy chủ từ xa. Điều này giúp dễ thay đổi chiến lược lưu đệm, dễ bảo trì và dễ viết Unit Test bằng Fake/Mock Repository.',
    theory:
      'Repository Pattern là điểm truy cập thống nhất vào dữ liệu của một thực thể nghiệp vụ, điều phối giữa Remote Data Source và Local Data Source mà không để lộ chi tiết lưu trữ ra tầng trên.',
    examTip:
      'Thấy cụm "trừu tượng hóa nhiều nguồn dữ liệu (API + Local DB) sau một giao diện thống nhất" -> chọn ngay Repository Pattern.',
  },
  {
    id: 'MAD-ARCH-08',
    topicId: 'MAD-ARCH',
    difficulty: 'easy',
    keywords: ['Data Flow', 'UI Layer', 'MVVM'],
    question:
      'Luồng dữ liệu một chiều (Unidirectional Data Flow — UDF) trong các kiến trúc giao diện di động hiện đại (Jetpack Compose, SwiftUI, Flutter) tuân theo quy tắc nào sau đây?',
    options: [
      'Dữ liệu trạng thái chảy từ UI lên ViewModel, còn sự kiện tương tác chảy ngược từ Database xuống UI',
      'Mọi màn hình tự do sửa đổi trực tiếp biến toàn cục dùng chung để bất kỳ thành phần nào cũng có thể ghi đè trạng thái',
      'Trạng thái (State) chỉ chảy một chiều từ lớp quản lý trạng thái xuống UI để hiển thị, còn sự kiện người dùng (Events) chảy ngược lên để kích hoạt cập nhật trạng thái mới',
      'Ứng dụng chỉ cho phép gửi yêu cầu HTTP một chiều lên máy chủ và không bao giờ nhận phản hồi trả về giao diện',
    ],
    correctIndex: 2,
    explanation:
      'Nguyên tắc vàng của Unidirectional Data Flow (UDF) là "State flows down, Events flow up": UI chỉ đọc trạng thái bất biến từ ViewModel/State Holder để render; khi người dùng tương tác (nhấn nút, gõ chữ), UI gửi Event ngược lên ViewModel; ViewModel xử lý và phát ra một bản State mới chảy ngược xuống UI. Cơ chế khép kín theo một vòng một chiều này loại bỏ tình trạng trạng thái không đồng bộ và giúp dễ gỡ lỗi.',
    theory:
      'Unidirectional Data Flow (UDF): State đi xuống (State down), Event đi lên (Events up), đảm bảo duy nhất một nơi có quyền biến đổi trạng thái (Single Source of Truth cho UI State).',
    examTip:
      'Khẩu quyết thuộc lòng cho UDF: "State down, Events up" (Trạng thái chảy xuống, Sự kiện chảy lên).',
  },
  {
    id: 'MAD-ARCH-09',
    topicId: 'MAD-ARCH',
    difficulty: 'easy',
    keywords: ['Android', 'iOS', 'Tech Stack'],
    question:
      'Khi lập kế hoạch phát triển và kiểm thử ứng dụng cho cả hai hệ điều hành Android và iOS, nhận định nào phản ánh đúng đặc thù hệ sinh thái của hai nền tảng này?',
    options: [
      'Cả ứng dụng Android lẫn iOS đều có thể biên dịch và ký phát hành lên App Store hoàn toàn trên máy tính chạy Windows bằng Android Studio',
      'Hệ sinh thái Android có độ phân mảnh phần cứng/màn hình cao và dùng Android Studio/Gradle, trong khi hệ sinh thái iOS đồng nhất về phần cứng Apple nhưng yêu cầu Xcode trên macOS để biên dịch và phát hành lên App Store',
      'Hệ sinh thái iOS có hàng trăm hãng sản xuất phần cứng khác nhau chạy nhiều phiên bản tùy biến sâu của hệ điều hành hơn Android',
      'Android không hỗ trợ cài đặt ứng dụng ngoài Google Play, còn iOS cho phép cài đặt tệp thực thi tự do không cần ký chứng chỉ',
    ],
    correctIndex: 1,
    explanation:
      'Android là hệ sinh thái mở với rất nhiều nhà sản xuất (Samsung, Xiaomi, Oppo, Pixel...) tạo nên sự đa dạng lớn về kích thước màn hình, cấu hình và lớp tùy biến OS, được xây dựng chủ yếu bằng Android Studio/Gradle trên Windows, macOS hoặc Linux. Ngược lại, Apple kiểm soát chặt phần cứng lẫn phần mềm iOS giúp tỷ lệ cập nhật OS cao và ít phân mảnh thiết bị hơn, nhưng bắt buộc sử dụng công cụ Xcode trên môi trường macOS để build và ký phát hành lên App Store.',
    theory:
      'Lập kế hoạch đa nền tảng phải tính đến đặc thù: Android đối mặt phân mảnh thiết bị rộng (cần test nhiều cấu hình), còn iOS yêu cầu hạ tầng build macOS/Xcode và quy trình duyệt App Store nghiêm ngặt.',
    examTip:
      'Nhớ nhanh đặc thù: Android = phân mảnh thiết bị cao, build đa OS (Windows/Mac/Linux); iOS = phần cứng đồng nhất, bắt buộc macOS + Xcode để build/release.',
  },
  {
    id: 'MAD-ARCH-10',
    topicId: 'MAD-ARCH',
    difficulty: 'easy',
    keywords: ['Logic Layer', 'Architecture', 'UI Layer'],
    question:
      'Trong kiến trúc phân 3 tầng (UI Layer – Logic/Domain Layer – Data Layer), tầng Logic (Domain Layer) thường đóng gói loại mã nguồn nào?',
    options: [
      'Các tệp tài nguyên XML bố cục giao diện, biểu tượng vector và bảng màu giao diện người dùng',
      'Các lớp cấu hình Retrofit, bộ giải mã JSON và câu lệnh định nghĩa bảng SQLite của Room',
      'Các hàm xử lý vòng đời Activity và đăng ký lắng nghe sự kiện chạm màn hình cảm ứng',
      'Các quy tắc nghiệp vụ phức tạp hoặc UseCase/Interactor kết hợp dữ liệu từ một hay nhiều Repository để tái sử dụng cho nhiều màn hình',
    ],
    correctIndex: 3,
    explanation:
      'Tầng Logic (Domain Layer) là nơi tập trung các quy tắc nghiệp vụ cốt lõi của bài toán (ví dụ: `CalculateCartDiscountUseCase`, `ValidateTransferLimitUseCase`), thường tổng hợp dữ liệu từ nhiều Repository khác nhau và độc lập với nền tảng hiển thị. Nhờ đặt ở tầng riêng, cùng một quy tắc nghiệp vụ có thể tái sử dụng ở nhiều ViewModel và dễ dàng viết Unit Test thuần túy.',
    theory:
      'Logic/Domain Layer đóng gói nghiệp vụ ứng dụng thông qua các UseCase/Interactor, giúp giảm phình to ViewModel và cho phép tái sử dụng quy tắc nghiệp vụ nhất quán trên nhiều màn hình.',
    examTip:
      'Thấy các cụm từ "UseCase", "Interactor", "quy tắc nghiệp vụ dùng chung nhiều ViewModel" -> đó chính là Logic/Domain Layer.',
  },
  {
    id: 'MAD-ARCH-11',
    topicId: 'MAD-ARCH',
    difficulty: 'medium',
    keywords: ['Cross-platform', 'Native', 'Tech Stack'],
    question:
      'Điểm khác biệt cốt lõi về cơ chế hiển thị giao diện (UI Rendering) giữa hai framework Cross-platform phổ biến là Flutter và React Native là gì?',
    options: [
      'Flutter sử dụng engine đồ họa riêng (Skia/Impeller) tự vẽ từng pixel giao diện lên canvas, còn React Native ánh xạ các thành phần giao diện sang Native UI Widget thật của Android/iOS thông qua lớp cầu nối (Bridge/JSI)',
      'Flutter chạy ứng dụng bên trong trình duyệt WebView bằng HTML/CSS, còn React Native tự biên dịch giao diện bằng OpenGL hoàn toàn không dùng widget hệ điều hành',
      'Cả Flutter và React Native đều dịch mã nguồn trực tiếp sang XML Layout của Android và Storyboard của iOS ngay tại thời điểm biên dịch',
      'React Native sử dụng ngôn ngữ Dart để vẽ trực tiếp lên GPU, còn Flutter sử dụng JavaScript chạy trên trình thông dịch của hệ điều hành',
    ],
    correctIndex: 0,
    explanation:
      'Flutter biên dịch mã Dart (AOT khi release) và dùng engine đồ họa riêng (Skia/Impeller) tự vẽ toàn bộ Widget lên màn hình, mang lại giao diện đồng nhất tuyệt đối và hiệu năng hoạt ảnh mượt mà trên cả Android lẫn iOS. Trong khi đó, React Native thực thi logic JavaScript/TypeScript và tạo ra các thành phần UI bản địa thật (như `TextView` trên Android, `UILabel` trên iOS) thông qua kiến trúc JSI/Fabric (thay thế dần Bridge cũ). WebView là cơ chế của Ionic/Cordova, không phải Flutter.',
    theory:
      'Hiểu cơ chế render giúp đánh giá Tech Stack chính xác: Flutter = custom rendering engine (Skia/Impeller, UI đồng nhất pixel-perfect); React Native = native UI components (tận dụng cảm giác bản địa và hệ sinh thái JS/TS).',
    examTip:
      'Nhớ cặp từ khóa phân biệt: Flutter = Dart + tự vẽ bằng Skia/Impeller; React Native = JS/TS + render Native UI components qua JSI/Bridge.',
  },
  {
    id: 'MAD-ARCH-12',
    topicId: 'MAD-ARCH',
    difficulty: 'medium',
    keywords: ['Native', 'Cross-platform', 'Android', 'iOS'],
    question:
      'Trong các dự án ứng dụng di động dưới đây, kịch bản nào có lý do kỹ thuật thuyết phục nhất để lựa chọn phát triển thuần Native (Kotlin cho Android và Swift cho iOS) thay vì Cross-platform?',
    options: [
      'Ứng dụng đọc tin tức nội bộ doanh nghiệp cần ra mắt đồng thời cả hai nền tảng trong 5 tuần với đội ngũ gồm 2 lập trình viên Web React',
      'Ứng dụng khảo sát sự kiện tạm thời dùng trong 3 ngày hội thảo với 4 màn hình biểu mẫu đơn giản',
      'Ứng dụng chỉnh sửa video thời gian thực độ phân giải 4K kết hợp thực tế tăng cường (ARKit/ARCore) và xử lý luồng âm thanh độ trễ siêu thấp',
      'Ứng dụng tra cứu thực đơn nhà hàng hiển thị danh sách món ăn tĩnh lấy từ REST API cơ bản',
    ],
    correctIndex: 2,
    explanation:
      'Các bài toán đòi hỏi hiệu năng xử lý đồ họa/multimedia nặng (dựng video 4K real-time, ARKit/ARCore, Metal/Vulkan, xử lý âm thanh độ trễ thấp) và truy cập sâu API phần cứng mới nhất là thế mạnh tuyệt đối của Native, vì tránh được chi phí giao tiếp qua lớp trừu tượng trung gian và nhận hỗ trợ trực tiếp từ SDK của Apple/Google. Ba kịch bản còn lại (app tin tức, form khảo sát, menu REST cơ bản) lại là ví dụ điển hình nơi Cross-platform tối ưu chi phí và tốc độ vượt trội.',
    theory:
      'Chọn Native khi bài toán nhạy cảm về hiệu năng GPU/CPU, độ trễ phần cứng, AR/VR, Bluetooth/Camera chuyên sâu hoặc cần tận dụng tính năng OS mới ngay ngày đầu; chọn Cross-platform cho ứng dụng nghiệp vụ/nội dung ưu tiên tốc độ ra mắt và chia sẻ codebase.',
    examTip:
      'Thấy yêu cầu "xử lý video/âm thanh real-time", "AR/3D nặng", "phần cứng chuyên sâu độ trễ thấp" -> luôn nghiêng về Native.',
  },
  {
    id: 'MAD-ARCH-13',
    topicId: 'MAD-ARCH',
    difficulty: 'medium',
    keywords: ['MVVM', 'Architecture', 'UI Layer'],
    question:
      'Xét đoạn mã Kotlin dưới đây trong một ứng dụng Android áp dụng MVVM. Lỗi kiến trúc nghiêm trọng nhất của lớp `ProfileViewModel` này là gì?',
    codeSnippet: `class ProfileViewModel(
    private val activity: MainActivity,
    private val statusTextView: TextView
) : ViewModel() {
    fun loadUser() {
        statusTextView.text = "Đang tải..."
        Toast.makeText(activity, "Bắt đầu tải", Toast.LENGTH_SHORT).show()
    }
}`,
    options: [
      'Đặt tên hàm `loadUser()` không tuân theo quy ước đặt tên bắt buộc của thư viện Retrofit',
      'ViewModel giữ tham chiếu trực tiếp đến `MainActivity` và `TextView`, gây rò rỉ bộ nhớ (Memory Leak) khi xoay màn hình và phá vỡ khả năng kiểm thử đơn vị độc lập',
      'Lớp `ProfileViewModel` kế thừa từ `ViewModel()` thay vì kế thừa trực tiếp từ `AppCompatActivity`',
      'Sử dụng biến `private val` khiến các màn hình khác không thể truy cập trực tiếp đối tượng `TextView`',
    ],
    correctIndex: 1,
    explanation:
      'Trong Android MVVM, `ViewModel` có vòng đời dài hơn `Activity` (sống sót qua Configuration Change như xoay màn hình). Nếu `ViewModel` giữ tham chiếu tới `Activity` hay `TextView` (vốn giữ tham chiếu ngầm tới `Activity` Context), trình thu gom rác (GC) không thể giải phóng `Activity` cũ đã bị hủy, dẫn đến Memory Leak nghiêm trọng. Ngoài ra, việc phụ thuộc vào lớp Android UI khiến `ProfileViewModel` không thể chạy Unit Test nhanh trên JVM thuần.',
    theory:
      'Quy tắc bất di bất dịch trong MVVM: ViewModel tuyệt đối không giữ tham chiếu tới View, Activity, Fragment hoặc Activity Context; hãy phát trạng thái (UI State) để View tự cập nhật giao diện.',
    examTip:
      'Nhìn thấy `Activity`, `Fragment`, `View` hay `TextView` truyền vào constructor của `ViewModel` -> bắt ngay lỗi Memory Leak & vi phạm MVVM.',
  },
  {
    id: 'MAD-ARCH-14',
    topicId: 'MAD-ARCH',
    difficulty: 'medium',
    keywords: ['MVVM', 'Architecture', 'Logic Layer'],
    question:
      'So sánh sự khác biệt căn bản trong cách tương tác giữa tầng trình bày và giao diện ở hai mẫu kiến trúc MVP (Model – View – Presenter) và MVVM (Model – View – ViewModel)?',
    options: [
      'Trong MVP, View trực tiếp truy vấn cơ sở dữ liệu SQLite; còn trong MVVM, Model trực tiếp vẽ giao diện lên màn hình',
      'MVP chỉ áp dụng được cho ngôn ngữ Java, còn MVVM chỉ áp dụng được cho ngôn ngữ Swift trên iOS',
      'Trong MVVM, ViewModel phải giữ tham chiếu trực tiếp đến từng màn hình View để gọi hàm vẽ lại; còn trong MVP thì Presenter không cần biết về View',
      'Trong MVP, Presenter giữ tham chiếu 1-1 tới một View interface để ra lệnh cập nhật trực tiếp; còn trong MVVM, ViewModel phát trạng thái quan sát được (observable) để View tự đăng ký lắng nghe mà ViewModel không cần tham chiếu tới View',
    ],
    correctIndex: 3,
    explanation:
      'Ở MVP, mối quan hệ View – Presenter thường là 1-1: Presenter nắm giữ một interface `Contract.View` và chủ động gọi các phương thức như `view.showLoading()`, `view.displayUsers(list)`. Ở MVVM, sự liên kết được giảm lỏng hơn nữa theo hướng phản ứng (reactive): ViewModel chỉ phơi bày các luồng dữ liệu/trạng thái (`StateFlow`, `LiveData`, `@Published`) mà không giữ bất kỳ tham chiếu nào đến View, cho phép một ViewModel phục vụ linh hoạt nhiều thành phần UI và giảm mã boilerplate interface.',
    theory:
      'MVP dùng liên kết chủ động qua View interface (Presenter gọi View), còn MVVM dùng cơ chế quan sát trạng thái (View lắng nghe ViewModel), giúp giảm phụ thuộc và hòa hợp với UI khai báo (Compose/SwiftUI).',
    examTip:
      'Phân biệt nhanh MVP vs MVVM: Presenter giữ `View interface` (gọi lệnh trực tiếp); ViewModel phát `Observable State` (không biết View là ai).',
  },
  {
    id: 'MAD-ARCH-15',
    topicId: 'MAD-ARCH',
    difficulty: 'medium',
    keywords: ['Data Flow', 'MVVM', 'UI Layer'],
    question:
      'Trong đoạn mã Kotlin dưới đây áp dụng MVVM + Unidirectional Data Flow, tại sao thuộc tính `_uiState` được khai báo là `private val` kiểu `MutableStateFlow` trong khi thuộc tính công khai `uiState` lại có kiểu chỉ đọc `StateFlow`?',
    codeSnippet: `class CartViewModel : ViewModel() {
    private val _uiState = MutableStateFlow(CartUiState())
    val uiState: StateFlow<CartUiState> = _uiState.asStateFlow()

    fun onRemoveItem(itemId: String) {
        _uiState.update { current ->
            current.copy(items = current.items.filterNot { it.id == itemId })
        }
    }
}`,
    options: [
      'Để đảm bảo chỉ có ViewModel mới có quyền thay đổi trạng thái (Single Source of Truth), ngăn chặn tầng UI tự ý sửa đổi trực tiếp `_uiState` làm phá vỡ luồng dữ liệu một chiều',
      'Vì trình biên dịch Kotlin không cho phép khai báo biến `MutableStateFlow` với phạm vi truy cập `public` trong bất kỳ lớp nào',
      'Để buộc ứng dụng tự động lưu toàn bộ dữ liệu giỏ hàng xuống cơ sở dữ liệu SQLite mỗi khi người dùng nhấn nút',
      'Để tăng gấp đôi tốc độ kết nối mạng khi ViewModel gọi API tới máy chủ từ xa',
    ],
    correctIndex: 0,
    explanation:
      'Kỹ thuật Backing Property (`private val _uiState: MutableStateFlow` kết hợp `val uiState: StateFlow = _uiState.asStateFlow()`) là chuẩn mực đóng gói trạng thái trong UDF: UI Layer chỉ có quyền đọc/thu thập (`collect`) trạng thái để hiển thị, không thể gọi `_uiState.value = ...` từ bên ngoài. Mọi biến đổi trạng thái bắt buộc đi qua các hàm xử lý sự kiện của ViewModel (như `onRemoveItem`), giúp trạng thái luôn nhất quán và dễ truy vết.',
    theory:
      'Đóng gói trạng thái có thể ghi (`MutableStateFlow`) bên trong ViewModel và chỉ phơi bày phiên bản chỉ đọc (`StateFlow`) ra UI Layer là cách thực thi kỷ luật UDF ở mức kiểu dữ liệu biên dịch.',
    examTip:
      'Gặp cặp `_uiState` (private MutableStateFlow) và `uiState` (public StateFlow) -> đáp án luôn xoay quanh "ngăn UI tự sửa state trực tiếp, bảo vệ luồng dữ liệu một chiều".',
  },
  {
    id: 'MAD-ARCH-16',
    topicId: 'MAD-ARCH',
    difficulty: 'medium',
    keywords: ['Repository', 'Data Layer', 'Data Flow'],
    question:
      'Xét cài đặt `NewsRepository` dưới đây áp dụng nguyên tắc Single Source of Truth (SSOT). Khi gọi `refreshNews()`, luồng dữ liệu cập nhật lên giao diện hoạt động theo cơ chế nào?',
    codeSnippet: `class NewsRepository(
    private val remoteApi: NewsApiService,
    private val localDao: NewsDao
) {
    val articlesStream: Flow<List<Article>> = localDao.observeAllArticles()

    suspend fun refreshNews() {
        val remoteArticles = remoteApi.fetchLatestNews().map { it.toEntity() }
        localDao.upsertAll(remoteArticles)
    }
}`,
    options: [
      'Hàm `refreshNews()` trả thẳng danh sách từ mạng về Activity và bỏ qua hoàn toàn dữ liệu trong `localDao`',
      'UI phải tự gọi đồng thời cả `remoteApi` và `localDao` rồi tự so sánh thủ công để ghép hai danh sách lại với nhau',
      'UI chỉ quan sát duy nhất nguồn chân lý `articlesStream` từ Local Database (`localDao`); khi `refreshNews()` ghi dữ liệu mới từ API vào DB, Room tự động phát danh sách mới lên UI',
      'Dữ liệu từ `remoteApi` chỉ được ghi vào `localDao` khi thiết bị mất hoàn toàn kết nối Internet',
    ],
    correctIndex: 2,
    explanation:
      'Trong mẫu Repository áp dụng Single Source of Truth (SSOT) với Room + Flow, cơ sở dữ liệu cục bộ (`localDao`) đóng vai trò là nguồn chân lý duy nhất mà các tầng trên quan sát (`observeAllArticles()`). Khi đồng bộ từ mạng (`refreshNews()`), dữ liệu mới được ghi vào DB (`upsertAll`), và DB sẽ tự động phát (emit) bản cập nhật mới nhất qua `Flow` lên ViewModel/UI. Cách này giúp hỗ trợ chế độ offline tự nhiên và tránh lệch dữ liệu giữa các màn hình.',
    theory:
      'Single Source of Truth (SSOT) trong Data Layer quy định mọi thay đổi từ API đều ghi vào nguồn chuẩn duy nhất (thường là Local DB), còn UI chỉ đọc một chiều từ nguồn đó để đảm bảo tính nhất quán.',
    examTip:
      'Nhớ luồng SSOT kinh điển: Network -> ghi vào Local DB -> Local DB phát Flow lên UI (UI không lấy thẳng kết quả trả về từ API khi đã có DB làm SSOT).',
  },
  {
    id: 'MAD-ARCH-17',
    topicId: 'MAD-ARCH',
    difficulty: 'medium',
    keywords: ['Cross-platform', 'Tech Stack', 'Logic Layer'],
    question:
      'Điểm khác biệt kiến trúc nổi bật nhất của Kotlin Multiplatform (KMP) so với Flutter và React Native truyền thống khi phát triển ứng dụng cho cả Android và iOS là gì?',
    options: [
      'KMP chỉ hỗ trợ chạy trên hệ điều hành Android và không thể biên dịch thành thư viện chạy trên iOS',
      'KMP bắt buộc lập trình viên phải viết toàn bộ giao diện ứng dụng bằng HTML5 và CSS chạy trong trình duyệt nhúng',
      'KMP loại bỏ hoàn toàn khả năng sử dụng SwiftUI trên iOS và Jetpack Compose trên Android',
      'KMP tập trung chia sẻ mã nguồn tầng Logic và Data (mạng, lưu trữ, nghiệp vụ) viết bằng Kotlin cho cả hai nền tảng, trong khi vẫn cho phép xây dựng UI Layer thuần Native (Jetpack Compose / SwiftUI) hoặc tùy chọn chia sẻ UI',
    ],
    correctIndex: 3,
    explanation:
      'Khác với Flutter hay React Native vốn ưu tiên chia sẻ toàn bộ cả lớp UI ngay từ đầu, triết lý cốt lõi của Kotlin Multiplatform (KMP) là chia sẻ linh hoạt phần nghiệp vụ và dữ liệu (Logic Layer, Data Layer như Ktor, SQLDelight, ViewModel/Repository) bằng ngôn ngữ Kotlin biên dịch bản địa cho iOS (Kotlin/Native) và JVM cho Android, đồng thời giữ nguyên UI Layer thuần bản địa bằng Jetpack Compose và SwiftUI nếu dự án cần trải nghiệm chuẩn hệ điều hành tuyệt đối (bên cạnh tùy chọn Compose Multiplatform).',
    theory:
      'Kotlin Multiplatform (KMP) theo mô hình "chia sẻ Logic & Data, linh hoạt UI Native", là cầu nối trung hòa ưu điểm hiệu năng/trải nghiệm Native với lợi ích tái sử dụng mã nguồn đa nền tảng.',
    examTip:
      'Đặc trưng của KMP: chia sẻ Logic Layer + Data Layer (Kotlin), giữ UI Layer thuần Native (Compose + SwiftUI) khi cần.',
  },
  {
    id: 'MAD-ARCH-18',
    topicId: 'MAD-ARCH',
    difficulty: 'medium',
    keywords: ['Architecture', 'Logic Layer', 'Data Layer'],
    question:
      'Theo quy tắc phụ thuộc (Dependency Rule) trong Clean Architecture áp dụng cho ứng dụng di động, chiều phụ thuộc giữa các tầng kiến trúc phải tuân thủ nguyên tắc nào?',
    options: [
      'Tầng Logic (Domain) phải phụ thuộc trực tiếp vào thư viện Retrofit, Room và Android SDK để thao tác nhanh hơn',
      'Các tầng bên ngoài (UI Layer và Data Layer) phụ thuộc vào tầng lõi bên trong (Logic/Domain Layer), còn tầng Domain không phụ thuộc ngược vào chi tiết framework hay thư viện bên ngoài',
      'Tầng Data Layer phải gọi trực tiếp các hàm cập nhật giao diện trong UI Layer mỗi khi nhận được phản hồi JSON',
      'Ba tầng UI, Logic và Data phải phụ thuộc vòng tròn lẫn nhau để dễ dàng chia sẻ trực tiếp các đối tượng dữ liệu',
    ],
    correctIndex: 1,
    explanation:
      'Dependency Rule trong Clean Architecture yêu cầu mũi tên phụ thuộc mã nguồn chỉ được trỏ vào trong hướng về lõi nghiệp vụ (Domain/Logic Layer). Nhờ đó, tầng Domain chỉ chứa mã Kotlin/Swift thuần túy (Entity, UseCase, Repository interface) mà không biết tới Jetpack Compose, SwiftUI, Retrofit hay Room. Điều này bảo vệ quy tắc nghiệp vụ khỏi biến động của thư viện và cho phép kiểm thử tầng Logic cực nhanh không cần thiết bị hay emulator.',
    theory:
      'Dependency Rule: phụ thuộc luôn hướng vào tầng lõi nghiệp vụ (UI -> Domain <- Data); tầng Domain độc lập với UI Framework, Database và Network SDK.',
    examTip:
      'Gặp Clean Architecture -> nhớ mũi tên luôn chỉ vào trung tâm (Domain/Logic Layer); Domain không bao giờ `import android.*` hay `import retrofit2.*`.',
  },
  {
    id: 'MAD-ARCH-19',
    topicId: 'MAD-ARCH',
    difficulty: 'medium',
    keywords: ['Tech Stack', 'Cross-platform', 'Native'],
    question:
      'Một công ty thương mại điện tử tầm trung có sẵn đội ngũ 5 kỹ sư TypeScript/React Web giàu kinh nghiệm và cần xây dựng ứng dụng mua sắm Android + iOS trong 3 tháng với yêu cầu hiển thị danh mục, giỏ hàng, thanh toán và thông báo đẩy. Phương án đánh giá chọn Tech Stack nào hợp lý nhất?',
    options: [
      'Cân nhắc cao React Native (hoặc Flutter nếu sẵn sàng đào tạo) dựa trên sự kết hợp giữa năng lực sẵn có của đội ngũ (TypeScript/React), phạm vi tính năng chuẩn thương mại điện tử và ràng buộc thời gian 3 tháng',
      'Bắt buộc tuyển mới ngay hai đội ngũ Native Android và iOS riêng biệt dù vượt ngân sách vì chỉ Native mới gọi được REST API thanh toán',
      'Chọn công nghệ mới nhất vừa ra bản thử nghiệm alpha tuần trước bất chấp hệ sinh thái thư viện chưa ổn định và chưa có tài liệu',
      'Chọn Tech Stack hoàn toàn dựa vào bảng xếp hạng số sao GitHub mà bỏ qua kỹ năng thực tế của đội ngũ phát triển hiện tại',
    ],
    correctIndex: 0,
    explanation:
      'Việc chọn Tech Stack thực tế không có "công nghệ tốt nhất cho mọi bài toán" mà dựa trên đánh giá tổng hòa các tiêu chí: kỹ năng đội ngũ hiện hữu, yêu cầu kỹ thuật của sản phẩm (app thương mại điện tử không đòi hỏi xử lý GPU 3D đặc thù), ngân sách, time-to-market (3 tháng) và độ trưởng thành của hệ sinh thái thư viện. Với đội ngũ đã thành thạo TypeScript/React, React Native giúp giảm mạnh đường cong học tập và đạt tiến độ nhanh. Các lựa chọn cực đoan hay chạy theo trào lưu đều rủi ro cao.',
    theory:
      'Lựa chọn Tech Stack di động là bài toán đánh đổi đa tiêu chí: Năng lực đội ngũ (Team Skill), Yêu cầu hiệu năng/phần cứng, Thời gian ra mắt (Time-to-market), Chi phí bảo trì và Độ trưởng thành hệ sinh thái.',
    examTip:
      'Trong các câu hỏi tình huống chọn Tech Stack, đáp án đúng luôn cân nhắc tổng hòa (kỹ năng team + yêu cầu bài toán + thời gian/chi phí), không bao giờ cực đoan một chiều.',
  },
  {
    id: 'MAD-ARCH-20',
    topicId: 'MAD-ARCH',
    difficulty: 'medium',
    keywords: ['Android', 'iOS', 'UI Layer'],
    question:
      'Khi thiết kế UI Layer cho ứng dụng hoạt động trên cả Android và iOS, sự khác biệt nào về quy chuẩn thiết kế (Material Design vs Human Interface Guidelines) cần được đặc biệt lưu ý để người dùng cảm thấy tự nhiên trên từng nền tảng?',
    options: [
      'Android không hỗ trợ thanh điều hướng đáy (Bottom Navigation), còn iOS không hỗ trợ danh sách cuộn dọc',
      'Trên iOS mọi nút hành động chính đều phải dùng nút nổi góc dưới phải (Floating Action Button), còn Android cấm dùng thanh Tab Bar',
      'Android có cơ chế nút/cử chỉ Back mức hệ thống và hay dùng thành phần Material (như FAB, Top App Bar căn trái), trong khi iOS ưu tiên cử chỉ vuốt cạnh trái để quay lại, tiêu đề căn giữa và thành phần Cupertino (Tab Bar, Navigation Bar)',
      'Người dùng Android và iOS có thói quen thao tác giống hệt nhau nên giao diện chỉ cần sao chép nguyên bản 100% bố cục của một hệ điều hành sang hệ điều hành kia',
    ],
    correctIndex: 2,
    explanation:
      'Mỗi nền tảng có ngôn ngữ thiết kế và thói quen điều hướng riêng: Android tuân theo Material Design (có nút/cử chỉ Back toàn hệ thống, FAB cho hành động chính, tiêu đề thường căn trái), trong khi iOS tuân theo Apple Human Interface Guidelines (không có nút Back vật lý/hệ thống nên màn hình cần nút Back trên thanh điều hướng + cử chỉ vuốt mép trái, ưu tiên Tab Bar ở đáy, hộp thoại và bộ chọn kiểu Cupertino). Bỏ qua các quy chuẩn này dễ làm người dùng bối rối hoặc bị từ chối khi duyệt ứng dụng.',
    theory:
      'Tôn trọng quy chuẩn nền tảng — Material Design trên Android và Human Interface Guidelines (HIG) trên iOS — giúp UI Layer tối ưu khả năng học nhanh và trải nghiệm quen thuộc của người dùng.',
    examTip:
      'Cặp quy chuẩn cần nhớ: Android = Material Design (có Back hệ thống, FAB); iOS = Human Interface Guidelines / HIG (vuốt mép trái quay lại, Tab Bar, Cupertino).',
  },
  {
    id: 'MAD-ARCH-21',
    topicId: 'MAD-ARCH',
    difficulty: 'medium',
    keywords: ['Architecture', 'Data Layer', 'Logic Layer', 'Repository'],
    question:
      'So sánh Cách 2 (áp dụng Constructor Dependency Injection) với Cách 1 trong đoạn mã Kotlin dưới đây. Lợi ích kiến trúc lớn nhất mà Cách 2 mang lại là gì?',
    codeSnippet: `// Cách 1: Tự khởi tạo phụ thuộc bên trong
class OrderViewModel : ViewModel() {
    private val repo = OrderRepositoryImpl(RetrofitClient.api, AppDb.dao)
}

// Cách 2: Tiêm phụ thuộc qua Constructor (Dependency Injection)
class OrderViewModel(
    private val repo: OrderRepository
) : ViewModel()`,
    options: [
      'Cách 2 tự động mã hóa toàn bộ gói tin mạng HTTPS mà không cần cấu hình chứng chỉ bảo mật',
      'Cách 2 giúp giảm dung lượng tệp APK xuống một nửa bằng cách xóa bỏ toàn bộ tầng Repository khi biên dịch',
      'Cách 2 cho phép `OrderViewModel` gọi trực tiếp câu lệnh SQL xuống cơ sở dữ liệu mà không qua `OrderRepository`',
      'Cách 2 giảm sự gắn kết chặt (loose coupling), giúp dễ dàng thay thế triển khai thật bằng Fake/Mock `OrderRepository` khi viết Unit Test và tái sử dụng các dependency qua DI container (như Hilt/Koin)',
    ],
    correctIndex: 3,
    explanation:
      'Ở Cách 1, `OrderViewModel` bị khóa chặt (tightly coupled) vào `OrderRepositoryImpl`, `RetrofitClient` và `AppDb`, khiến việc kiểm thử đơn vị không thể thực hiện độc lập nếu không có mạng hoặc cơ sở dữ liệu thật. Ở Cách 2, bằng cách tiêm giao diện `OrderRepository` qua constructor (Dependency Injection), `OrderViewModel` không cần biết cách khởi tạo các phụ thuộc cấp dưới; khi test ta dễ dàng truyền `FakeOrderRepository` chạy trong bộ nhớ, còn khi chạy thật Hilt/Koin sẽ cung cấp bản triển khai chuẩn.',
    theory:
      'Dependency Injection (DI) tách rời việc sử dụng một đối tượng khỏi việc khởi tạo nó, là nền tảng để đạt Loose Coupling, tăng khả năng bảo trì và viết Unit Test nhanh chóng.',
    examTip:
      'Thấy truyền interface qua constructor (như `ViewModel(private val repo: Repository)`) -> nhớ ngay 2 lợi ích vàng của DI: giảm coupling và dễ truyền Fake/Mock khi Unit Test.',
  },
  {
    id: 'MAD-ARCH-22',
    topicId: 'MAD-ARCH',
    difficulty: 'medium',
    keywords: ['Data Layer', 'Logic Layer', 'Architecture'],
    question:
      'Trong kiến trúc ứng dụng di động có quy mô vừa và lớn, tại sao nên tách riêng lớp mô hình dữ liệu mạng (DTO — Data Transfer Object) với Domain Model thay vì dùng chung một lớp dữ liệu duy nhất xuyên suốt từ API đến tận màn hình giao diện?',
    options: [
      'Vì ngôn ngữ Kotlin và Swift không cho phép truyền một đối tượng dữ liệu đi qua quá hai lớp hàm liên tiếp',
      'Để cô lập các thay đổi từ cấu trúc JSON của máy chủ backend (như đổi tên trường, lồng đối tượng, trường có thể null) nằm gọn trong Data Layer, không làm vỡ tầng Logic và UI Layer',
      'Để buộc ứng dụng phải thực hiện thêm nhiều vòng lặp ánh xạ nhằm tiêu thụ nhiều CPU hơn khi kiểm thử hiệu năng',
      'Vì các thư viện giao diện như Jetpack Compose và SwiftUI từ chối hiển thị dữ liệu nếu tên lớp có chứa hậu tố DTO',
    ],
    correctIndex: 1,
    explanation:
      'Dữ liệu từ REST API (DTO) thường phản ánh cấu trúc của backend (tên trường snake_case, nhiều trường thừa, giá trị có thể null hoặc chuỗi ngày ISO chưa chuẩn hóa) và có thể thay đổi theo phiên bản API. Khi ánh xạ DTO sang Domain Model sạch ngay tại Data Layer, mọi thay đổi từ backend chỉ cần cập nhật duy nhất ở hàm mapper mà không làm lan truyền lỗi biên dịch hay lỗi runtime sang Logic Layer và hàng chục màn hình UI.',
    theory:
      'Tách DTO (gắn với hợp đồng mạng/DB) khỏi Domain Model (gắn với nghiệp vụ chuẩn) giúp tạo lớp đệm chống chịu thay đổi (Anti-Corruption Layer) giữa hệ thống ngoài và lõi ứng dụng.',
    examTip:
      'Lý do chuẩn tách DTO và Domain Model: "cô lập thay đổi từ API/DB, bảo vệ tầng Logic và UI khỏi cấu trúc JSON thô".',
  },
  {
    id: 'MAD-ARCH-23',
    topicId: 'MAD-ARCH',
    difficulty: 'medium',
    keywords: ['Architecture', 'Logic Layer', 'UI Layer'],
    question:
      'Theo hướng dẫn kiến trúc chính thức của Android (Guide to App Architecture), tầng Domain (chứa các lớp UseCase) được xếp vào loại "tùy chọn" (optional). Khi nào nhóm phát triển nên thêm tầng Domain và khi nào có thể bỏ qua để tránh Over-engineering?',
    options: [
      'Nên thêm tầng Domain khi ứng dụng có logic nghiệp vụ phức tạp hoặc cần tái sử dụng giữa nhiều ViewModel; có thể để ViewModel gọi thẳng Repository với các tính năng CRUD đơn giản để tránh tạo quá nhiều lớp bọc thừa thãi',
      'Bắt buộc tạo ít nhất 5 lớp UseCase cho mọi nút bấm dù ứng dụng chỉ có một màn hình hiển thị văn bản tĩnh',
      'Chỉ được phép thêm tầng Domain nếu ứng dụng viết bằng Flutter, còn ứng dụng Native Android và iOS bị cấm sử dụng UseCase',
      'Luôn bỏ qua tầng Domain trong mọi dự án ngân hàng và thương mại điện tử lớn để tập trung toàn bộ quy tắc tính toán vào trong tệp giao diện',
    ],
    correctIndex: 0,
    explanation:
      'Kiến trúc tốt phải phục vụ quy mô bài toán thực tế chứ không phải áp dụng máy móc. Trong hướng dẫn của Google, UI Layer và Data Layer là hai tầng nền tảng bắt buộc, còn Domain Layer (UseCase) là tùy chọn: nó tỏa sáng khi cần đóng gói nghiệp vụ phức tạp, phối hợp dữ liệu từ nhiều Repository hoặc dùng lại ở nhiều ViewModel. Ngược lại, với ứng dụng nhỏ chỉ đọc/ghi đơn giản, tạo hàng loạt UseCase chỉ chuyển tiếp 1 dòng sang Repository sẽ gây mã nguồn rườm rà (boilerplate/over-engineering).',
    theory:
      'Kiến trúc thực dụng (Pragmatic Architecture): UI Layer và Data Layer là cốt lõi; bổ sung Domain Layer (UseCase) khi độ phức tạp nghiệp vụ hoặc nhu cầu tái sử dụng vượt ngưỡng đơn giản.',
    examTip:
      'Đáp án kiến trúc chuẩn luôn tránh hai cực đoan: không nhồi mọi thứ vào UI, nhưng cũng không Over-engineer tạo UseCase vô nghĩa cho màn hình quá đơn giản.',
  },
  {
    id: 'MAD-ARCH-24',
    topicId: 'MAD-ARCH',
    difficulty: 'hard',
    keywords: ['Data Flow', 'UI Layer', 'MVVM'],
    question:
      'Xét đoạn mã quản lý trạng thái tìm kiếm bằng `StateFlow` dưới đây. Tại sao trong mô hình UDF với Jetpack Compose / StateFlow, ta nên định nghĩa `SearchUiState` là một `data class` bất biến (dùng `val` và cập nhật qua `.copy(...)`) thay vì dùng các trường `var` rồi sửa trực tiếp trên cùng một đối tượng?',
    codeSnippet: `data class SearchUiState(
    val query: String = "",
    val results: List<Product> = emptyList(),
    val isLoading: Boolean = false
)

fun onQueryChanged(newQuery: String) {
    _uiState.update { it.copy(query = newQuery, isLoading = true) }
}`,
    options: [
      'Vì toán tử `.copy()` trong Kotlin tự động gửi dữ liệu trạng thái mới lên máy chủ cloud để đồng bộ đa thiết bị',
      'Vì ngôn ngữ Kotlin không hỗ trợ khai báo từ khóa `var` bên trong bất kỳ lớp `data class` nào',
      'Vì đối tượng trạng thái bất biến đảm bảo an toàn đa luồng (thread-safe), giúp `StateFlow` và cơ chế Recomposition phát hiện chính xác sự thay đổi qua so sánh giá trị (`equals`) thay vì bỏ sót cập nhật khi cùng tham chiếu đối tượng bị biến đổi ngầm',
      'Vì việc tạo bản sao mới bằng `.copy()` sẽ xóa sạch toàn bộ dữ liệu cũ trong cơ sở dữ liệu cục bộ Room',
    ],
    correctIndex: 2,
    explanation:
      '`StateFlow` áp dụng cơ chế chống phát trùng (conflation dựa trên `equals`): nếu bạn giữ nguyên cùng một instance đối tượng rồi sửa trực tiếp trường `var` bên trong và gán lại, `oldState == newState` có thể trả về `true` (vì cùng trỏ một vùng nhớ đã bị thay đổi) khiến UI không hề vẽ lại! Ngoài ra, dữ liệu bất biến (immutable `val` + `List` chỉ đọc + `.copy()`) loại bỏ lỗi tranh chấp dữ liệu giữa các luồng (race condition) khi UI đang đọc và coroutine đang cập nhật, đồng thời hỗ trợ tối ưu bỏ qua Recomposition trong Compose.',
    theory:
      'Immutability (tính bất biến) của UI State là điều kiện then chốt trong UDF: mỗi thay đổi tạo ra một snapshot mới, đảm bảo an toàn đa luồng và kích hoạt cập nhật giao diện nhất quán.',
    examTip:
      'Nhớ lý do dùng `val` + `.copy()` cho `UiState`: an toàn đa luồng + giúp `StateFlow`/Compose phát hiện thay đổi chính xác qua so sánh giá trị.',
  },
  {
    id: 'MAD-ARCH-25',
    topicId: 'MAD-ARCH',
    difficulty: 'hard',
    keywords: ['Architecture', 'Data Layer', 'Logic Layer', 'Repository'],
    question:
      'Xét cách tổ chức package và khai báo dưới đây trong một dự án áp dụng Clean Architecture. Cơ chế nào giúp `LoginUseCase` (ở Logic/Domain Layer) gọi được thao tác đăng nhập từ `AuthRepositoryImpl` (ở Data Layer) mà không vi phạm Dependency Rule?',
    codeSnippet: `// package com.app.domain (Logic Layer - thuần Kotlin)
interface AuthRepository {
    suspend fun login(email: String, password: String): Result<User>
}

class LoginUseCase(private val authRepo: AuthRepository) {
    suspend operator fun invoke(email: String, pass: String) = authRepo.login(email, pass)
}

// package com.app.data (Data Layer - phụ thuộc Retrofit/Room)
class AuthRepositoryImpl(private val api: AuthApi) : AuthRepository {
    override suspend fun login(email: String, password: String): Result<User> { ... }
}`,
    options: [
      'Cho tầng Domain import trực tiếp lớp `AuthApi` của Retrofit để bỏ qua bước khai báo interface',
      'Áp dụng nguyên lý Đảo ngược phụ thuộc (Dependency Inversion Principle — DIP): đặt interface `AuthRepository` ở Domain Layer, còn Data Layer chứa lớp triển khai `AuthRepositoryImpl` phụ thuộc vào interface đó',
      'Sử dụng biến toàn cục tĩnh (Global Static Singleton) để tầng Data gọi ngược trực tiếp vào hàm `invoke` của `LoginUseCase`',
      'Gộp chung toàn bộ lớp `AuthApi`, `AuthRepositoryImpl` và `LoginUseCase` vào cùng một tệp Activity ở tầng UI',
    ],
    correctIndex: 1,
    explanation:
      'Theo nguyên lý Dependency Inversion Principle (chữ D trong SOLID), mô-đun cấp cao (`LoginUseCase` ở Domain) không phụ thuộc vào mô-đun cấp thấp (`AuthRepositoryImpl`/Retrofit ở Data) mà cả hai cùng phụ thuộc vào một trừu tượng (`interface AuthRepository`) được đặt ngay tại Domain Layer. Nhờ đó, chiều phụ thuộc mã nguồn đi từ Data Layer vào Domain Layer (tuân thủ tuyệt đối Dependency Rule), còn lúc chạy thực tế DI container sẽ gắn `AuthRepositoryImpl` vào cho `LoginUseCase`.',
    theory:
      'Dependency Inversion Principle (DIP) cho phép Logic Layer định nghĩa hợp đồng (Repository interface) và để Data Layer cài đặt chi tiết, đảo ngược chiều phụ thuộc nhằm giữ tầng lõi sạch hoàn toàn khỏi thư viện ngoài.',
    examTip:
      'Thấy `interface XRepository` đặt ở Domain và `class XRepositoryImpl : XRepository` đặt ở Data -> chọn ngay Dependency Inversion Principle (DIP).',
  },
  {
    id: 'MAD-ARCH-26',
    topicId: 'MAD-ARCH',
    difficulty: 'hard',
    keywords: ['Cross-platform', 'Native', 'Android', 'iOS'],
    question:
      'Một nhóm xây dựng ứng dụng ví điện tử bằng Flutter (hoặc React Native) nhưng đối tác ngân hàng chỉ cung cấp bộ SDK đọc thẻ chip NFC căn cước công dân viết riêng bằng Kotlin (Android) và Swift (iOS). Giải pháp kiến trúc chuẩn để tích hợp SDK này vào ứng dụng Cross-platform là gì?',
    options: [
      'Bắt buộc phải xóa bỏ toàn bộ ứng dụng Cross-platform hiện tại và viết lại từ đầu hai ứng dụng Native hoàn chỉnh',
      'Dịch ngược tệp nhị phân SDK của đối tác sang mã JavaScript hoặc Dart thủ công để chạy trực tiếp trong ứng dụng',
      'Yêu cầu người dùng cài thêm một ứng dụng thứ hai chỉ để đọc thẻ rồi tự sao chép mã số thủ công dán ngược lại',
      'Sử dụng cơ chế cầu nối nền tảng bản địa — Platform Channels (trong Flutter) hoặc Native Modules / TurboModules (trong React Native) — để gọi hàm SDK Kotlin/Swift bất đồng bộ và trả kết quả về tầng Dart/JS',
    ],
    correctIndex: 3,
    explanation:
      'Các framework Cross-platform hiện đại đều cung cấp cơ chế mở rộng xuống tầng Native khi cần tích hợp SDK độc quyền hoặc phần cứng đặc thù: Flutter dùng Platform Channels (`MethodChannel`/`EventChannel`) để truyền thông điệp bất đồng bộ giữa Dart và Kotlin/Swift; React Native dùng Native Modules / TurboModules (qua JSI). Cách này cho phép tận dụng sức mạnh SDK bản địa mà vẫn giữ nguyên codebase chia sẻ cho phần lớn ứng dụng.',
    theory:
      'Cross-platform không đồng nghĩa với việc bị tách rời khỏi Native: Platform Channels (Flutter) và Native Modules/TurboModules (React Native) là cầu nối kiến trúc chuẩn để tích hợp SDK/phần cứng bản địa.',
    examTip:
      'Nhớ cặp tên cầu nối Native: Flutter = Platform Channels (`MethodChannel`); React Native = Native Modules / TurboModules.',
  },
  {
    id: 'MAD-ARCH-27',
    topicId: 'MAD-ARCH',
    difficulty: 'hard',
    keywords: ['MVVM', 'Data Flow', 'UI Layer'],
    question:
      'Trong kiến trúc Android MVVM + UDF, một lập trình viên lưu thông báo lỗi một lần (ví dụ: hiển thị Snackbar "Thanh toán thất bại") vào một trường `errorMessage: String?` trong `StateFlow<UiState>`, nhưng quên đặt lại về `null` sau khi UI đã hiển thị xong. Lỗi hành vi nào sẽ xảy ra và cách khắc phục chuẩn theo khuyến nghị kiến trúc Google là gì?',
    options: [
      'Khi người dùng xoay màn hình (Configuration Change), UI tái đăng ký thu thập `StateFlow` và hiển thị lặp lại Snackbar lỗi cũ; cần cung cấp hàm callback như `onErrorMessageShown()` trên ViewModel để UI báo đã tiêu thụ và xóa trạng thái lỗi về `null`',
      'Thông báo lỗi sẽ tự động biến mất ngay lập tức trước khi người dùng kịp nhìn thấy vì `StateFlow` không giữ lại giá trị gần nhất',
      'Ứng dụng sẽ gặp lỗi biên dịch ngay khi nhấn nút thanh toán vì `StateFlow` không hỗ trợ kiểu dữ liệu `String?`',
      'Cần chuyển toàn bộ logic hiển thị Snackbar vào trong tầng Repository để tránh phụ thuộc vào vòng đời màn hình',
    ],
    correctIndex: 0,
    explanation:
      'Bản chất của `StateFlow` là luôn lưu giữ và phát lại giá trị trạng thái mới nhất (replay = 1) cho mọi collector mới đăng ký. Vì vậy, khi màn hình bị tái tạo (như xoay thiết bị) mà `errorMessage` vẫn khác `null`, Snackbar sẽ hiện lại một cách sai lệch. Hướng giải quyết chuẩn theo Google Android Architecture Guide là xem sự kiện UI một lần như một phần của trạng thái (`errorMessage: String?` hoặc `userMessage: UserMessage?`) và ngay khi UI hiển thị xong sẽ gửi sự kiện ngược lên ViewModel (`onErrorMessageShown()`) để đặt lại về `null`, giữ trọn tính nhất quán của UDF.',
    theory:
      'Trong UDF với `StateFlow`, sự kiện hiển thị một lần (One-time UI Event như Snackbar/Navigation) cần được mô hình hóa trong UI State đi kèm cơ chế xác nhận tiêu thụ (consume callback) để không bị lặp lại sau Configuration Change.',
    examTip:
      'Nhớ lỗi kinh điển của `StateFlow` với Snackbar/Toast: xoay màn hình bị hiện lại thông báo cũ -> khắc phục bằng callback `onEventConsumed()` reset state về `null`.',
  },
  {
    id: 'MAD-ARCH-28',
    topicId: 'MAD-ARCH',
    difficulty: 'hard',
    keywords: ['Repository', 'Data Layer', 'Data Flow'],
    question:
      'Trong một ứng dụng thương mại điện tử, màn hình "Danh sách sản phẩm" và màn hình "Chi tiết sản phẩm" đều tự gọi trực tiếp `CartApiService` riêng lẻ để thêm hàng và lưu số lượng giỏ hàng cục bộ trong từng ViewModel như đoạn mã dưới đây. Hậu quả kiến trúc nghiêm trọng nhất khi ứng dụng mở rộng là gì?',
    codeSnippet: `// ProductListViewModel
class ProductListViewModel(private val api: CartApiService) : ViewModel() {
    val cartCount = MutableStateFlow(0)
    fun addToCart(id: String) { /* gọi api rồi tự tăng cartCount.value++ */ }
}

// ProductDetailViewModel
class ProductDetailViewModel(private val api: CartApiService) : ViewModel() {
    val cartCount = MutableStateFlow(0)
    fun addToCart(id: String) { /* gọi api rồi tự tăng cartCount.value++ */ }
}`,
    options: [
      'Ứng dụng không thể cài đặt được trên các thiết bị iOS vì hai ViewModel dùng chung tên hàm `addToCart`',
      'Mất tính Single Source of Truth: số lượng giỏ hàng giữa các màn hình bị lệch nhau khi quay lại, nhân bản logic gọi API/xử lý lỗi ở nhiều nơi và khó bổ sung bộ nhớ đệm hoặc chế độ offline tập trung',
      'Tốc độ khung hình của màn hình sẽ giảm xuống còn 0 FPS ngay khi người dùng mở ứng dụng lần đầu',
      'Hệ điều hành sẽ tự động chặn mọi yêu cầu mạng từ `ProductDetailViewModel` vì vi phạm giới hạn số lượng ViewModel',
    ],
    correctIndex: 1,
    explanation:
      'Khi hai ViewModel tự duy trì hai bản sao trạng thái `cartCount` độc lập và gọi thẳng `CartApiService`, việc thêm hàng ở màn hình Chi tiết sẽ không tự cập nhật số lượng trên màn hình Danh sách (mất đồng bộ dữ liệu — vi phạm Single Source of Truth). Đồng thời, logic gọi API, ánh xạ lỗi và cập nhật cache bị lặp lại ở nhiều ViewModel. Cách thiết kế đúng là gom về một `CartRepository` dùng chung (scoped singleton) làm nguồn chân lý duy nhất phát `Flow<Cart>` cho mọi ViewModel cùng quan sát.',
    theory:
      'Trạng thái dữ liệu dùng chung giữa nhiều màn hình phải được quản lý tập trung tại Repository trong Data Layer (SSOT), thay vì phân mảnh và sao chép trong từng ViewModel riêng lẻ.',
    examTip:
      'Thấy nhiều màn hình cùng cần đồng bộ một dữ liệu (như Giỏ hàng, Thông tin User) -> đưa về chung một Repository phát Flow (SSOT).',
  },
  {
    id: 'MAD-ARCH-29',
    topicId: 'MAD-ARCH',
    difficulty: 'hard',
    keywords: ['Architecture', 'Tech Stack', 'Android', 'iOS'],
    question:
      'Khi một ứng dụng di động lớn (Super App hoặc ứng dụng ngân hàng) có 4 đội phát triển tính năng song song (Thanh toán, Tài khoản, Khuyến mãi, Hỗ trợ), chiến lược tổ chức mã nguồn "Modularization by Feature" (chia nhiều module độc lập theo tính năng như `:feature:payment`, `:feature:account`, `:core:network`) mang lại ưu thế vượt trội nào so với đặt toàn bộ mã nguồn trong một module nguyên khối (monolithic)?',
    options: [
      'Cho phép loại bỏ hoàn toàn hệ thống quản lý phiên bản Git vì các nhóm không còn cần ghép mã nguồn lại với nhau',
      'Biến mọi tính năng thành các ứng dụng riêng lẻ bắt buộc người dùng phải tải 4 ứng dụng khác nhau trên kho ứng dụng',
      'Loại bỏ nhu cầu thiết kế kiến trúc phân lớp UI – Logic – Data bên trong từng tính năng',
      'Tăng tốc độ biên dịch tăng dần (incremental/parallel build), cô lập rõ ranh giới sở hữu và tầm nhìn mã nguồn giữa các đội, giảm xung đột merge và tái sử dụng sạch các module lõi (`:core`)',
    ],
    correctIndex: 3,
    explanation:
      'Khi dự án di động phình to, một module nguyên khối khiến mỗi lần sửa nhỏ phải biên dịch lại rất nhiều tệp, các lớp dễ vô tình phụ thuộc chéo nhau (spaghetti code) và các nhóm hay xung đột khi merge. Modularization by Feature (kết hợp các module `:core` dùng chung) giúp trình build (Gradle/Xcode SPM) tận dụng cache biên dịch song song, thực thi ranh giới đóng gói nghiêm ngặt (module `:feature:payment` không thể truy cập trực tiếp mã `internal` của `:feature:account`) và phân rõ quyền sở hữu giữa các team.',
    theory:
      'Modularization by Feature kết hợp với các module Core dùng chung là kiến trúc mở rộng chuẩn cho ứng dụng di động quy mô lớn, giúp tối ưu thời gian build, độ đóng gói và khả năng làm việc song song.',
    examTip:
      'Lợi ích kinh điển của Feature Modularization trên mobile: build nhanh hơn (incremental/cache) + ranh giới sở hữu rõ giữa các team + chống phụ thuộc chéo.',
  },
  {
    id: 'MAD-ARCH-30',
    topicId: 'MAD-ARCH',
    difficulty: 'hard',
    keywords: ['Logic Layer', 'UI Layer', 'Data Layer', 'MVVM', 'Repository', 'Data Flow'],
    question:
      'Trong một ứng dụng ngân hàng di động áp dụng đầy đủ Clean Architecture kết hợp MVVM + UDF, khi người dùng nhấn nút "Xác nhận chuyển khoản", chuỗi luồng xử lý và dòng dữ liệu chuẩn xác nhất đi qua các tầng theo thứ tự nào?',
    options: [
      'UI Layer gọi trực tiếp SQLite lưu giao dịch -> Database gọi HTTP API lên máy chủ -> API tự vẽ lại màn hình biên lai trên Activity',
      'Data Layer phát sự kiện nhấn nút lên Logic Layer -> Logic Layer sửa trực tiếp văn bản trên `TextView` -> UI Layer gọi `Repository` để kiểm tra số dư',
      'UI Layer gửi sự kiện `onConfirmTransfer` lên ViewModel -> ViewModel gọi `TransferMoneyUseCase` (Logic Layer) kiểm tra quy tắc nghiệp vụ -> UseCase gọi `TransactionRepository` (Data Layer) thực thi API & cập nhật Local DB -> Kết quả trả về để ViewModel cập nhật `UiState` chảy xuống UI Layer hiển thị',
      'ViewModel truy cập trực tiếp tệp bố cục giao diện để lấy số tiền -> gửi trực tiếp gói tin TCP thô ra mạng -> bỏ qua Repository để giảm số lớp gọi hàm',
    ],
    correctIndex: 2,
    explanation:
      'Luồng chuẩn trong Clean Architecture + MVVM + UDF tuân thủ chặt chẽ sự phân tách trách nhiệm và hướng chảy một chiều: (1) UI Layer phát sự kiện tương tác lên ViewModel; (2) ViewModel điều phối bằng cách gọi UseCase ở Logic Layer để kiểm tra quy tắc nghiệp vụ (hạn mức, định dạng, tính hợp lệ); (3) UseCase ủy quyền thao tác dữ liệu qua interface Repository ở Data Layer để gọi Remote API và cập nhật Local DB; (4) Kết quả thành công/lỗi quay về giúp ViewModel cập nhật `UiState` bất biến chảy xuống UI Layer hiển thị biên lai hoặc thông báo lỗi.',
    theory:
      'Chu trình khép kín chuẩn của kiến trúc phân tầng hiện đại: UI (Event) -> ViewModel -> UseCase (Logic Layer) -> Repository & Data Sources (Data Layer) -> ViewModel (cập nhật UiState) -> UI (Render).',
    examTip:
      'Thuộc lòng trục xương sống 4 chặng: UI (Event) -> ViewModel -> UseCase (Logic) -> Repository (Data) -> quay lại cập nhật UiState -> UI Render.',
  },
];
