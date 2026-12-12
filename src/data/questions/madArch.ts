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
      'Kotlin cùng Jetpack Compose cho Android và Swift cùng SwiftUI cho iOS',
      'Java cùng XML Views cho Android và Objective-C cùng Storyboard UIKit cho iOS',
      'C# cùng .NET MAUI cho Android và TypeScript cùng Capacitor Ionic cho iOS',
    ],
    correctIndex: 1,
    hint: 'Phân biệt bộ ngôn ngữ và UI khai báo thế hệ mới nhất do Google và Apple định hướng ưu tiên, thay cho stack Native đời cũ hay Cross-platform.',
    explanation:
      'Phát triển Native hiện đại sử dụng ngôn ngữ và bộ UI khai báo chính thức do hãng hệ điều hành khuyến nghị ưu tiên: Kotlin kết hợp Jetpack Compose trên Android, và Swift kết hợp SwiftUI trên iOS. Java/XML Views và Objective-C/Storyboard vẫn là Native nhưng là bộ công cụ thế hệ cũ không còn được ưu tiên cho dự án mới, còn Flutter, React Native, .NET MAUI và Ionic thuộc nhóm Cross-platform/Hybrid.',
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
      'Giảm đáng kể công sức kiểm thử vì ứng dụng chỉ cần xác minh ổn định trên một hệ điều hành đại diện trước khi phát hành',
      'Tự động tiếp cận ngay lập tức toàn bộ API phần cứng mới nhất của Apple và Google ngay trong ngày ra mắt không cần plugin',
      'Tối ưu kích thước tệp cài đặt và giảm mức tiêu thụ bộ nhớ RAM nhờ loại bỏ hoàn toàn lớp mã trung gian bản địa',
      'Chia sẻ phần lớn mã nguồn giữa Android và iOS trên một codebase, giúp rút ngắn time-to-market và giảm chi phí bảo trì',
    ],
    correctIndex: 3,
    hint: 'Hãy nghĩ tới lý do quản trị và kinh doanh khiến nhiều đội ngũ nhỏ chọn một codebase chung cho cả hai kho ứng dụng.',
    explanation:
      'Thế mạnh cốt lõi của Cross-platform là khả năng dùng chung phần lớn mã nguồn giao diện và nghiệp vụ cho cả Android lẫn iOS trên một codebase, nhờ đó một đội ngũ có thể ra mắt đồng thời hai nền tảng nhanh hơn và giảm chi phí bảo trì. Nhóm vẫn phải kiểm thử trên thiết bị thật ở cả hai hệ điều hành, kích thước gói cài đặt thường lớn hơn do kèm runtime/engine, và API phần cứng mới thường cần cập nhật plugin hoặc viết cầu nối Native.',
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
      'Phân tách ứng dụng thành các tầng có trách nhiệm rõ ràng, không đặt trực tiếp logic gọi API hay truy vấn SQLite trong Activity hoặc ViewController',
      'Gom toàn bộ xử lý giao diện, nghiệp vụ và truy vấn dữ liệu của từng màn hình vào một lớp Activity để giảm số tệp quản lý',
      'Tách riêng mọi thành phần hiển thị nhỏ như nút bấm hay nhãn chữ thành các tiến trình chạy nền độc lập nhằm tránh tranh chấp bộ nhớ',
      'Loại bỏ phụ thuộc trực tiếp giữa các tầng bằng cách trao đổi toàn bộ dữ liệu màn hình qua bộ nhớ tệp tin trung gian',
    ],
    correctIndex: 0,
    hint: 'Nguyên tắc này chống lại kiểu thiết kế "God Activity" ôm đồm mọi việc — hãy tìm phát biểu phân định rạch ròi vai trò từng tầng.',
    explanation:
      'Separation of Concerns (SoC) yêu cầu mỗi tầng đảm nhận một trách nhiệm đơn nhất: lớp UI (Activity, Fragment, Composable, ViewController) chỉ hiển thị và bắt sự kiện, Logic Layer xử lý nghiệp vụ và Data Layer quản lý gọi API/SQLite. Dồn hết vào Activity tạo ra "God Class" khó bảo trì và khó viết Unit Test; tách thành tiến trình chạy nền cho từng widget hay trao đổi qua tệp trung gian đều sai lệch về hiệu năng và kiến trúc.',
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
      'Quản lý kết nối cơ sở dữ liệu SQLite cục bộ, thực thi truy vấn và điều phối đồng bộ bộ nhớ đệm ngoại tuyến',
      'Thực hiện gọi REST API, giải mã chuỗi JSON phản hồi từ máy chủ và áp dụng cơ chế thử lại tự động khi mạng chập chờn',
      'Hiển thị trạng thái dữ liệu (UI State) lên màn hình và chuyển tiếp sự kiện tương tác của người dùng tới lớp xử lý',
      'Đóng gói toàn bộ quy tắc nghiệp vụ cốt lõi dùng chung cho nhiều màn hình và quản lý trạng thái phiên làm việc toàn cục',
    ],
    correctIndex: 2,
    hint: 'Hãy thu gọn vai trò của UI Layer về đúng hai chiều tương tác trực tiếp với người dùng: đưa thông tin ra màn hình và nhận thao tác vào.',
    explanation:
      'Tầng UI (gồm thành phần hiển thị như Composable/XML/SwiftUI View và bộ giữ trạng thái màn hình) có hai nhiệm vụ cốt lõi: biến đổi UI State thành giao diện trực quan và thu nhận thao tác người dùng để chuyển tiếp xuống xử lý. Quản lý SQLite/cache và gọi REST API/giải mã JSON thuộc Data Layer, còn các quy tắc nghiệp vụ dùng chung nhiều màn hình thuộc Logic/Domain Layer.',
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
      'Điều phối việc dựng bố cục giao diện thích ứng theo mật độ màn hình và xử lý các hiệu ứng chuyển cảnh giữa các màn hình',
      'Kiểm soát trực tiếp ngăn xếp điều hướng Back Stack, khôi phục trạng thái vòng đời Activity và xử lý thao tác chạm màn hình',
      'Chịu trách nhiệm định dạng văn bản hiển thị, chuyển đổi bảng màu Sáng/Tối và chọn chuỗi bản địa hóa theo ngôn ngữ thiết bị',
      'Quản lý dữ liệu qua Repository và các Data Source (API, Local DB, Preferences) để cung cấp dữ liệu nhất quán',
    ],
    correctIndex: 3,
    hint: 'Tầng này đứng ở lớp ngoài cùng tiếp xúc với mạng và bộ nhớ máy; hãy tìm lựa chọn gom đúng các thành phần lưu trữ và nguồn dữ liệu.',
    explanation:
      'Data Layer là nơi chứa dữ liệu ứng dụng và quy tắc truy xuất/đồng bộ dữ liệu thông qua mô hình Repository kết hợp các nguồn dữ liệu cụ thể (Remote Data Source gọi REST API, Local Data Source đọc/ghi Room SQLite hoặc DataStore/Preferences). Dựng bố cục thích ứng, quản lý Back Stack/vòng đời Activity hay định dạng theme và bản địa hóa văn bản đều thuộc trách nhiệm của UI Layer.',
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
      'Giữ tham chiếu trực tiếp đến một View interface cố định để chủ động gọi các hàm cập nhật từng nút bấm và nhãn hiển thị',
      'Giữ trạng thái màn hình, xử lý sự kiện từ View, gọi Logic/Data Layer và phát dữ liệu quan sát được mà không tham chiếu View',
      'Đóng vai trò lớp trung gian lưu trữ bền vững toàn bộ dữ liệu lịch sử ứng dụng trong bộ nhớ đệm để thay thế hoàn toàn SQLite cục bộ',
      'Thực thi trực tiếp câu lệnh truy vấn SQL và cấu hình kết nối mạng HTTP để giảm số lớp chuyển tiếp trung gian xuống tầng dữ liệu',
    ],
    correctIndex: 1,
    hint: 'Phân biệt ViewModel trong MVVM với Presenter trong MVP: liệu ViewModel có nắm giữ tham chiếu trực tiếp tới View hay không?',
    explanation:
      'Trong MVVM, ViewModel đóng vai trò cầu nối giữa View và Logic/Data Layer: nó giữ UI State (trên Android còn sống sót qua Configuration Change như xoay màn hình), xử lý sự kiện từ View, gọi UseCase/Repository và phát luồng trạng thái quan sát được (`StateFlow`/`LiveData`/`@Published`) mà không giữ tham chiếu tới View. Giữ tham chiếu View interface là đặc trưng của MVP Presenter, còn lưu trữ bền vững và gọi SQL/HTTP thuộc Data Layer.',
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
      'Cung cấp giao diện trừu tượng thống nhất để truy xuất dữ liệu, ẩn đi chi tiết kết hợp nhiều nguồn như Remote API và Local Database',
      'Đóng gói toàn bộ logic định dạng hiển thị và ánh xạ màu sắc giao diện để nhiều màn hình tái sử dụng đồng nhất',
      'Quản lý tập trung vòng đời của các màn hình và điều phối ngăn xếp quay lại (Back Stack) khi người dùng chuyển trang',
      'Điều phối toàn bộ yêu cầu HTTP chạy tuần tự trên Main Thread nhằm tránh xung đột ghi đồng thời vào bộ nhớ giao diện',
    ],
    correctIndex: 0,
    hint: 'Khi dữ liệu có thể đến từ cả mạng từ xa lẫn cơ sở dữ liệu cục bộ, tầng trên cần một điểm truy cập như thế nào để không bị rối?',
    explanation:
      'Repository đóng vai trò lớp trung gian trừu tượng hóa các nguồn dữ liệu (Data Sources): ViewModel hay UseCase chỉ gọi `userRepository.getProfile()` mà không cần biết dữ liệu đến từ cache bộ nhớ, Room Database cục bộ hay lời gọi Retrofit tới máy chủ. Điều này giúp dễ đổi chiến lược lưu đệm và viết Unit Test bằng Fake/Mock. Định dạng hiển thị và Back Stack thuộc UI Layer, còn gọi HTTP trên Main Thread sẽ làm treo ứng dụng (ANR).',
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
      'Trạng thái (State) chảy từ tầng UI lên ViewModel, còn sự kiện người dùng chảy từ Database xuống để cập nhật màn hình',
      'Tầng UI và ViewModel liên kết dữ liệu hai chiều trực tiếp (two-way binding) để cả hai bên tự do ghi đè cùng một biến trạng thái',
      'Trạng thái (State) chảy một chiều xuống UI để hiển thị, còn sự kiện (Events) chảy ngược lên để kích hoạt cập nhật mới',
      'Dữ liệu chỉ được đọc một chiều từ Remote API lên màn hình mà không cho phép ghi ngược xuống bộ nhớ đệm hay Local Database',
    ],
    correctIndex: 2,
    hint: 'Hãy nhớ chiều đi của hai thành phần cốt lõi trong vòng khép kín UDF: cái gì đi xuống để vẽ màn hình, cái gì đi lên khi người dùng chạm?',
    explanation:
      'Nguyên tắc cốt lõi của Unidirectional Data Flow (UDF) là "State flows down, Events flow up": UI chỉ đọc trạng thái bất biến từ ViewModel/State Holder để render; khi người dùng tương tác, UI gửi Event ngược lên ViewModel để xử lý và phát bản State mới chảy xuống UI. Cách làm này đối lập với two-way data binding tự do sửa trực tiếp trạng thái, không đảo ngược chiều State–Event và không hề cấm ghi dữ liệu xuống Local Database.',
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
      'Cả ứng dụng Android lẫn iOS đều có thể biên dịch tệp phát hành và ký chứng chỉ nộp lên App Store trực tiếp từ Windows bằng Android Studio',
      'Android phân mảnh phần cứng cao và build đa OS bằng Gradle; iOS đồng nhất phần cứng nhưng cần Xcode trên macOS để phát hành',
      'Hệ sinh thái iOS có độ phân mảnh phần cứng và số lượng biến thể hệ điều hành từ bên thứ ba cao hơn nhiều so với hệ sinh thái mở của Android',
      'Android yêu cầu máy tính macOS để biên dịch mã Kotlin bản địa, trong khi iOS cho phép đóng gói tệp IPA trực tiếp trên môi trường Linux thuần',
    ],
    correctIndex: 1,
    hint: 'Đối chiếu sự đa dạng nhà sản xuất thiết bị và yêu cầu hệ điều hành máy tính biên dịch (Windows/Linux hay macOS) của hai nền tảng.',
    explanation:
      'Android là hệ sinh thái mở với nhiều nhà sản xuất (Samsung, Xiaomi, Oppo, Pixel...) tạo nên mức phân mảnh cao về màn hình, phần cứng và bản tùy biến OS, nhưng có thể build linh hoạt trên Windows, macOS hoặc Linux bằng Android Studio/Gradle. Ngược lại, iOS do Apple kiểm soát đồng nhất phần cứng lẫn phần mềm nên ít phân mảnh hơn, song bắt buộc phải có macOS và Xcode để biên dịch, ký chứng chỉ và nộp lên App Store.',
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
      'Các thành phần hiển thị màn hình, tệp tài nguyên giao diện, bộ định nghĩa chủ đề màu sắc và quản lý tương tác chạm',
      'Các lớp cấu hình Retrofit, bộ ánh xạ JSON DTO, chiến lược lưu bộ nhớ đệm và định nghĩa bảng truy vấn DAO của cơ sở dữ liệu Room',
      'Các đối tượng giữ trạng thái màn hình cụ thể như ViewModel, xử lý xoay màn hình và điều phối chuyển tiếp giữa các Fragment',
      'Các quy tắc nghiệp vụ phức tạp hoặc UseCase/Interactor kết hợp dữ liệu từ các Repository để tái sử dụng cho nhiều màn hình',
    ],
    correctIndex: 3,
    hint: 'Tầng này nằm giữa UI và Data, độc lập với chi tiết màn hình lẫn thư viện mạng/DB — hãy tìm thành phần đại diện cho nghiệp vụ thuần túy.',
    explanation:
      'Tầng Logic (Domain Layer) tập trung các quy tắc nghiệp vụ cốt lõi (như `CalculateCartDiscountUseCase`, `ValidateTransferLimitUseCase`), tổng hợp dữ liệu từ một hoặc nhiều Repository và độc lập với nền tảng hiển thị để tái sử dụng ở nhiều màn hình. Thành phần hiển thị/theme và ViewModel quản lý trạng thái màn hình thuộc UI Layer, còn Retrofit, DTO và Room DAO thuộc Data Layer.',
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
      'Flutter dùng engine đồ họa riêng (Skia/Impeller) tự vẽ toàn bộ giao diện lên canvas, còn React Native ánh xạ sang Native UI Widget thật qua cầu nối JSI/Bridge',
      'Flutter hiển thị giao diện bên trong trình duyệt nhúng WebView bằng HTML/CSS, còn React Native tự vẽ từng điểm ảnh trực tiếp lên GPU bằng OpenGL',
      'Cả Flutter và React Native đều dịch mã nguồn giao diện sang tệp XML Layout của Android và Storyboard của iOS ngay tại thời điểm biên dịch ứng dụng',
      'React Native dùng ngôn ngữ Dart biên dịch AOT để vẽ trực tiếp lên canvas, còn Flutter chạy JavaScript ánh xạ sang các thành phần UI bản địa của OS',
    ],
    correctIndex: 0,
    hint: 'Hãy đối chiếu ngôn ngữ và cách vẽ màn hình của từng framework: bên nào mang theo engine đồ họa tự vẽ, bên nào gọi widget bản địa của OS?',
    explanation:
      'Flutter biên dịch mã Dart (AOT khi release) và dùng engine đồ họa riêng (Skia/Impeller) tự vẽ toàn bộ Widget lên canvas, giúp giao diện đồng nhất từng pixel giữa Android và iOS. Ngược lại, React Native chạy JavaScript/TypeScript và ánh xạ sang thành phần UI bản địa thật (`TextView`, `UILabel`) thông qua kiến trúc JSI/Fabric (thay dần Bridge cũ). WebView là cơ chế của Ionic/Cordova, và cả hai không dịch trực tiếp sang XML Layout hay Storyboard.',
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
      'Ứng dụng đọc tin tức nội bộ doanh nghiệp cần ra mắt đồng thời cả hai nền tảng trong 5 tuần với đội ngũ 2 kỹ sư React',
      'Ứng dụng khảo sát sự kiện dùng trong 3 ngày hội thảo với 4 màn hình biểu mẫu đơn giản gửi dữ liệu về máy chủ',
      'Ứng dụng dựng video 4K thời gian thực kết hợp ARKit/ARCore và xử lý luồng âm thanh độ trễ siêu thấp',
      'Ứng dụng tra cứu thực đơn nhà hàng hiển thị danh sách món ăn và giá bán lấy từ REST API cơ bản',
    ],
    correctIndex: 2,
    hint: 'So sánh mức độ phụ thuộc vào phần cứng chuyên sâu, GPU và độ trễ thời gian thực giữa bốn bài toán.',
    explanation:
      'Các bài toán đòi hỏi hiệu năng xử lý đồ họa/multimedia nặng (dựng video 4K real-time, ARKit/ARCore, Metal/Vulkan, xử lý âm thanh độ trễ thấp) và truy cập trực tiếp SDK phần cứng mới nhất là thế mạnh rõ rệt của Native, vì loại bỏ chi phí qua lớp cầu nối trung gian. Ba kịch bản còn lại (app tin tức nội bộ 5 tuần, form khảo sát sự kiện, thực đơn nhà hàng từ REST API) lại phù hợp hơn nhiều với Cross-platform nhờ tối ưu thời gian và chi phí.',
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
      'Hàm `loadUser()` không được đánh dấu `suspend` nên chắc chắn gây lỗi biên dịch khi gọi trong phạm vi Coroutine trên Android',
      'ViewModel giữ tham chiếu `MainActivity` và `TextView`, gây rò rỉ bộ nhớ khi xoay màn hình và khó viết Unit Test',
      'Lớp `ProfileViewModel` nên kế thừa từ `AndroidViewModel` thay vì `ViewModel()` để giữ an toàn trực tiếp tham chiếu `MainActivity`',
      'Khai báo hai tham số `activity` và `statusTextView` là `private val` khiến View không thể quan sát được trạng thái trả về từ hàm',
    ],
    correctIndex: 1,
    hint: 'So sánh vòng đời sống sót qua xoay màn hình của `ViewModel` với vòng đời bị hủy và tạo lại của `Activity` và `View`.',
    explanation:
      'Trên Android, `ViewModel` sống lâu hơn `Activity` (sống sót qua Configuration Change như xoay màn hình). Khi `ViewModel` giữ tham chiếu tới `MainActivity` hay `TextView` (vốn giữ `Activity` Context), trình thu gom rác không thể giải phóng `Activity` cũ đã hủy, gây Memory Leak và khiến lớp này không thể chạy Unit Test thuần trên JVM. Ngay cả `AndroidViewModel` cũng chỉ giữ `Application` Context chứ tuyệt đối không giữ `Activity`, còn hàm thường vẫn gọi được trong Coroutine.',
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
      'Trong MVP, View truy vấn trực tiếp Model và cập nhật ngược cho Presenter; trong MVVM, Model chủ động gọi trực tiếp các hàm vẽ lại trên View',
      'Trong MVP, một Presenter thường phục vụ đồng thời nhiều màn hình qua luồng sự kiện; trong MVVM, mỗi ViewModel bị khóa chặt vào đúng một Activity',
      'Trong MVVM, ViewModel phải giữ tham chiếu trực tiếp tới View để gọi hàm vẽ lại; trong MVP, Presenter không cần biết về View',
      'Trong MVP, Presenter giữ View interface 1-1 để ra lệnh trực tiếp; trong MVVM, ViewModel phát trạng thái quan sát được mà không biết View',
    ],
    correctIndex: 3,
    hint: 'Hãy đối chiếu cơ chế liên kết: mẫu nào dùng hợp đồng interface để chủ động gọi hàm trên View, mẫu nào dùng cơ chế quan sát (observable)?',
    explanation:
      'Ở MVP, quan hệ View – Presenter thường là 1-1: Presenter nắm giữ một interface `Contract.View` và chủ động ra lệnh (`view.showLoading()`, `view.displayUsers(list)`). Ở MVVM, liên kết lỏng hơn theo hướng phản ứng (reactive): ViewModel chỉ phơi bày trạng thái quan sát được (`StateFlow`, `LiveData`, `@Published`) mà không tham chiếu tới View, giúp giảm mã boilerplate interface và dễ phục vụ nhiều thành phần UI. Các nhận định còn lại đảo ngược cơ chế liên kết giữa hai mẫu.',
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
      'Đảm bảo chỉ ViewModel mới có quyền thay đổi trạng thái (Single Source of Truth), ngăn UI sửa trực tiếp `_uiState` phá vỡ luồng dữ liệu một chiều',
      'Vì Kotlin yêu cầu mọi thuộc tính `MutableStateFlow` bên trong lớp kế thừa `ViewModel` phải đặt `private` để tránh lỗi biên dịch đa luồng',
      'Để kích hoạt cơ chế tự động lưu bản sao trạng thái `CartUiState` xuống bộ nhớ cục bộ mỗi khi danh sách sản phẩm trong giỏ hàng thay đổi',
      'Để tối ưu bộ nhớ bằng cách chuyển từ luồng nóng (hot stream) sang luồng lạnh (cold stream) nhằm chỉ phát dữ liệu khi có người dùng chạm nút',
    ],
    correctIndex: 0,
    hint: 'Hãy nghĩ về quyền đóng gói (encapsulation) trong UDF: ai được phép ghi thay đổi trạng thái và ai chỉ nên có quyền đọc để hiển thị?',
    explanation:
      'Kỹ thuật Backing Property (`private val _uiState: MutableStateFlow` kết hợp `val uiState: StateFlow = _uiState.asStateFlow()`) thực thi kỷ luật UDF ở mức kiểu dữ liệu: UI Layer chỉ có thể đọc/collect `uiState` mà không thể tự gán `_uiState.value = ...` từ bên ngoài; mọi cập nhật phải đi qua hàm sự kiện của ViewModel. Kotlin không cấm `public MutableStateFlow`, `.asStateFlow()` không tự lưu xuống bộ nhớ cục bộ, và cả `StateFlow` lẫn `MutableStateFlow` đều là hot stream.',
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
      'Hàm `refreshNews()` trả thẳng danh sách bài viết từ `remoteApi` lên UI và chỉ dùng `localDao` làm bản sao lưu dự phòng khi mất mạng',
      'ViewModel phải lắng nghe song song cả `remoteApi` và `localDao` rồi tự đối chiếu mã bài viết để hợp nhất danh sách trước khi hiển thị',
      'UI chỉ quan sát `articlesStream` từ Local DB; khi `refreshNews()` ghi dữ liệu API vào DB, Room tự động phát bản mới lên UI',
      'Dữ liệu từ `remoteApi` chỉ được đồng bộ vào `localDao` khi người dùng chủ động tắt kết nối Internet trên thiết bị',
    ],
    correctIndex: 2,
    hint: 'Quan sát kiểu trả về của `refreshNews()` (không trả về danh sách!) và xem `articlesStream` đang lắng nghe trực tiếp nguồn nào.',
    explanation:
      'Trong mẫu Repository áp dụng Single Source of Truth (SSOT) với Room + Flow, cơ sở dữ liệu cục bộ (`localDao`) đóng vai trò nguồn chân lý duy nhất mà tầng trên quan sát qua `articlesStream`. Chú ý `refreshNews()` không trả về danh sách cho UI mà chỉ lấy dữ liệu mạng rồi `upsertAll` vào `localDao`; Room sẽ tự động phát (emit) bản cập nhật mới nhất lên ViewModel/UI, vừa đảm bảo đồng bộ nhất quán vừa hỗ trợ chế độ offline tự nhiên.',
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
      'Bắt buộc dùng chung một bộ engine đồ họa tự vẽ toàn bộ giao diện trên cả hai hệ điều hành nên không thể dùng SwiftUI của Apple',
      'Chỉ chia sẻ các thành phần giao diện UI viết bằng XML và Storyboard, còn toàn bộ tầng mạng và cơ sở dữ liệu vẫn phải viết riêng',
      'Biên dịch mã nguồn Kotlin sang mã JavaScript trung gian để chạy trên cùng một máy ảo chung cho cả ứng dụng Android và ứng dụng iOS',
      'Tập trung chia sẻ mã Logic và Data viết bằng Kotlin, đồng thời cho phép giữ UI Layer thuần Native (Compose/SwiftUI)',
    ],
    correctIndex: 3,
    hint: 'Khác với các framework ưu tiên chia sẻ lớp hiển thị ngay từ đầu, KMP lựa chọn chia sẻ tầng nào trước để vẫn giữ cảm giác bản địa tuyệt đối?',
    explanation:
      'Triết lý cốt lõi của Kotlin Multiplatform (KMP) là chia sẻ tầng nghiệp vụ và dữ liệu (Logic Layer, Data Layer như Ktor, SQLDelight, Repository) bằng Kotlin biên dịch bản địa cho iOS (Kotlin/Native) và JVM cho Android, đồng thời vẫn cho phép xây dựng UI Layer thuần Native bằng Jetpack Compose và SwiftUI (hoặc tùy chọn Compose Multiplatform). Nó không bắt buộc engine tự vẽ thay SwiftUI, không chia sẻ XML/Storyboard và không biên dịch sang máy ảo JavaScript trên iOS.',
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
      'Tầng lõi Domain phụ thuộc trực tiếp vào tầng Data và các thư viện như Retrofit, Room để thực thi nhanh các quy tắc nghiệp vụ',
      'Các tầng ngoài (UI và Data) phụ thuộc vào tầng lõi Domain, còn Domain không phụ thuộc ngược vào framework hay thư viện ngoài',
      'Tầng UI phụ thuộc trực tiếp vào Data Layer để đọc dữ liệu, còn tầng Data gọi ngược lên UI Layer mỗi khi có phản hồi mới từ mạng',
      'Ba tầng UI, Domain và Data đều phụ thuộc ngang hàng lẫn nhau thông qua các lớp singleton dùng chung toàn hệ thống',
    ],
    correctIndex: 1,
    hint: 'Hãy hình dung các vòng tròn đồng tâm của Clean Architecture: mũi tên phụ thuộc mã nguồn chỉ được hướng vào tâm hay hướng ra ngoài?',
    explanation:
      'Dependency Rule trong Clean Architecture quy định mọi mũi tên phụ thuộc mã nguồn chỉ được trỏ vào trong hướng về lõi nghiệp vụ (Domain/Logic Layer). Nhờ vậy, tầng Domain chỉ chứa mã Kotlin/Swift thuần (Entity, UseCase, Repository interface) mà không biết tới Jetpack Compose, SwiftUI, Retrofit hay Room, giúp bảo vệ nghiệp vụ khỏi thay đổi thư viện và chạy Unit Test cực nhanh. Nếu Domain phụ thuộc Retrofit/Room hoặc các tầng phụ thuộc vòng tròn sẽ phá vỡ tính độc lập này.',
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
      'Ưu tiên cân nhắc React Native (hoặc Flutter nếu sẵn sàng đào tạo) dựa trên kỹ năng TypeScript/React sẵn có, phạm vi tính năng chuẩn và mốc 3 tháng',
      'Tuyển mới hai đội Native Android và iOS dù vượt ngân sách vì chỉ Native mới xử lý ổn định giỏ hàng và API thanh toán',
      'Chọn framework đa nền tảng mới ra bản thử nghiệm alpha để tận dụng tính năng mới nhất dù hệ sinh thái thư viện chưa ổn định cho sản xuất',
      'Quyết định hoàn toàn theo bảng xếp hạng mức độ phổ biến toàn cầu trên GitHub mà không cần xét kỹ năng thực tế của đội ngũ kỹ sư hiện tại',
    ],
    correctIndex: 0,
    hint: 'Chọn Tech Stack là bài toán đánh đổi thực tế: hãy kết hợp cả năng lực sẵn có của đội ngũ, đặc trưng tính năng app và ràng buộc thời gian.',
    explanation:
      'Việc chọn Tech Stack thực tế dựa trên đánh giá tổng hòa: năng lực đội ngũ hiện tại (5 kỹ sư thành thạo TypeScript/React), yêu cầu kỹ thuật của ứng dụng thương mại điện tử chuẩn (không cần đồ họa 3D/AR đặc thù), mốc thời gian 3 tháng và độ trưởng thành hệ sinh thái. React Native (hoặc Flutter nếu đầu tư đào tạo) giúp tận dụng kỹ năng sẵn có và đạt tiến độ. Tuyển mới hai đội Native vượt ngân sách, chọn bản alpha chưa ổn định hay chỉ nhìn số sao GitHub đều mang rủi ro cao.',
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
      'Android không hỗ trợ thanh điều hướng đáy (Bottom Navigation) theo chuẩn Material, còn iOS hạn chế dùng danh sách cuộn dọc trên màn hình chính',
      'iOS khuyến nghị đặt nút nổi hành động chính (Floating Action Button) ở góc dưới phải trên mọi màn hình, còn Android hạn chế dùng thanh điều hướng đáy',
      'Android có nút/cử chỉ Back hệ thống và thành phần Material (FAB, tiêu đề căn trái); iOS ưu tiên vuốt mép trái quay lại, tiêu đề giữa và Cupertino',
      'Người dùng cả hai hệ điều hành đã quen giao diện giống nhau nên chỉ cần sao chép nguyên bản 100% bố cục điều hướng của một nền tảng sang nền tảng còn lại',
    ],
    correctIndex: 2,
    hint: 'Hãy nghĩ về thói quen quay lại màn hình trước (Back) và vị trí nút hành động chính khác biệt rõ rệt nhất giữa Android và iOS.',
    explanation:
      'Mỗi hệ điều hành có ngôn ngữ thiết kế và thói quen điều hướng đặc thù: Android theo Material Design (có nút/cử chỉ Back mức hệ thống, dùng FAB cho hành động chính, tiêu đề Top App Bar thường căn trái, hỗ trợ Bottom Navigation), còn iOS theo Apple Human Interface Guidelines (không có nút Back hệ thống nên dựa vào nút Back trên Navigation Bar + vuốt cạnh trái, tiêu đề căn giữa, dùng Tab Bar và các thành phần Cupertino). Sao chép máy móc 100% dễ gây gượng gạo khi thao tác.',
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
      'Tự động kích hoạt cơ chế lưu bộ nhớ đệm và mã hóa dữ liệu truyền qua mạng HTTPS mà không cần cấu hình thêm tại `RetrofitClient`',
      'Loại bỏ nhu cầu tạo giao diện `OrderRepository` trung gian vì DI container sẽ tiêm trực tiếp `AppDb.dao` vào trong lớp giao diện',
      'Cho phép `OrderViewModel` tự quản lý toàn bộ vòng đời khởi tạo và hủy bỏ kết nối cơ sở dữ liệu Room ngay bên trong hàm dựng',
      'Giảm gắn kết chặt (loose coupling), dễ thay thế bằng Fake/Mock `OrderRepository` khi viết Unit Test và tái sử dụng qua DI',
    ],
    correctIndex: 3,
    hint: 'Hãy thử hình dung cách viết một Unit Test cho `OrderViewModel` mà không cần mạng thật hay Room thật ở Cách 1 và Cách 2.',
    explanation:
      'Ở Cách 1, `OrderViewModel` gắn kết chặt (tightly coupled) vào `OrderRepositoryImpl`, `RetrofitClient` và `AppDb`, khiến việc kiểm thử đơn vị độc lập không thể thực hiện nếu không có mạng hay DB thật. Ở Cách 2, việc tiêm interface `OrderRepository` qua constructor giúp giảm coupling, dễ dàng truyền `FakeOrderRepository` khi viết Unit Test và quản lý tái sử dụng qua DI container (Hilt/Koin). DI không tự mã hóa HTTPS, không bỏ qua Repository và không bắt ViewModel tự quản lý vòng đời Room.',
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
      'Đáp ứng giới hạn kỹ thuật của trình biên dịch Kotlin và Swift khi truyền đối tượng tuần tự hóa JSON qua nhiều tầng kiến trúc khác nhau',
      'Cô lập các thay đổi cấu trúc JSON từ backend (tên trường, lồng đối tượng, giá trị null) trong Data Layer, tránh làm vỡ Logic và UI',
      'Giảm bộ nhớ RAM sử dụng tại thời điểm chạy vì mỗi lớp DTO chỉ được phép giữ tối đa một số lượng trường cố định theo chuẩn REST',
      'Giúp giao diện Jetpack Compose và SwiftUI tự động lưu trữ trực tiếp mô hình vào cơ sở dữ liệu SQLite mà không cần viết lớp DAO',
    ],
    correctIndex: 1,
    hint: 'Điều gì sẽ xảy ra với hàng chục màn hình UI và UseCase nếu backend đột ngột đổi tên một trường JSON hoặc đổi kiểu dữ liệu trả về?',
    explanation:
      'Dữ liệu từ REST API (DTO) gắn chặt với hợp đồng backend (tên trường snake_case, trường thừa, giá trị có thể null) và dễ biến động theo phiên bản API. Khi ánh xạ DTO sang Domain Model sạch ngay tại Data Layer, mọi thay đổi từ backend được cô lập hoàn toàn trong hàm mapper mà không làm lan truyền lỗi lên tầng Logic và hàng chục màn hình UI. Kotlin/Swift không giới hạn truyền đối tượng qua tầng, chuẩn REST không giới hạn số trường DTO, và Compose/SwiftUI không tự ghi xuống SQLite.',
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
      'Thêm tầng Domain khi có nghiệp vụ phức tạp hoặc cần tái sử dụng giữa nhiều ViewModel; bỏ qua ở tính năng CRUD đơn giản để tránh thừa lớp bọc',
      'Bắt buộc tạo ít nhất một lớp UseCase riêng biệt cho mọi thao tác đọc/ghi dù ứng dụng chỉ có một màn hình hiển thị danh sách tĩnh',
      'Chỉ nên bổ sung tầng Domain cho các ứng dụng đa nền tảng như Flutter hoặc KMP, còn ứng dụng Native nên gộp toàn bộ nghiệp vụ vào Activity',
      'Luôn bỏ qua tầng Domain trong các dự án lớn nhằm giảm số lượng tệp tin và để các ViewModel chia sẻ trực tiếp hàm nghiệp vụ của nhau',
    ],
    correctIndex: 0,
    hint: 'Kiến trúc thực dụng luôn cân bằng giữa hai thái cực: tránh boilerplate thừa cho màn hình đơn giản nhưng vẫn tách sạch nghiệp vụ phức tạp.',
    explanation:
      'Trong hướng dẫn chính thức của Google, UI Layer và Data Layer là hai tầng nền tảng, còn Domain Layer (UseCase) là tùy chọn: nên thêm khi cần đóng gói quy tắc nghiệp vụ phức tạp, phối hợp dữ liệu từ nhiều Repository hoặc tái sử dụng giữa nhiều ViewModel. Với các tính năng CRUD đơn giản, cho ViewModel gọi thẳng Repository giúp tránh tạo hàng loạt UseCase chuyển tiếp 1 dòng gây rườm rà (Over-engineering). Hai thái cực ép tạo mọi nơi hoặc bỏ hẳn ở dự án lớn đều không hợp lý.',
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
      'Hỗ trợ trình biên dịch Kotlin tự động đồng bộ trạng thái `SearchUiState` xuống `SavedStateHandle` và cơ sở dữ liệu cục bộ mỗi khi `.copy()` chạy',
      'Bắt buộc theo cú pháp ngôn ngữ vì `data class` trong Kotlin không cho phép khai báo thuộc tính `var` hay danh sách có thể thay đổi',
      'Đảm bảo an toàn đa luồng, giúp `StateFlow` và Recomposition phát hiện đúng thay đổi qua `equals` thay vì bỏ sót khi sửa ngầm',
      'Giúp giảm hoàn toàn chi phí cấp phát bộ nhớ trên Heap vì `.copy()` tái sử dụng lại đúng vùng nhớ của đối tượng cũ',
    ],
    correctIndex: 2,
    hint: 'Nghĩ xem `StateFlow` dựa vào cơ chế so sánh nào (`equals`) để quyết định có phát trạng thái mới hay bỏ qua nếu bạn sửa trực tiếp trên cùng một instance.',
    explanation:
      '`StateFlow` áp dụng cơ chế chống phát trùng dựa trên `equals`: nếu giữ nguyên cùng một instance rồi sửa trực tiếp thuộc tính `var` và gán lại, `oldState == newState` sẽ trả về `true` (cùng tham chiếu đã bị biến đổi) khiến UI không vẽ lại. Ngoài ra, đối tượng bất biến (`val` + `.copy()`) tạo bản sao mới (không dùng chung vùng nhớ cũ) giúp tránh race condition đa luồng và tối ưu Recomposition. Kotlin vẫn cho phép `var` trong `data class`, và `.copy()` không tự lưu xuống `SavedStateHandle`.',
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
      'Cho phép tầng Domain import trực tiếp lớp `AuthApi` của Retrofit ở mức nội bộ để rút ngắn số lớp trung gian khi gọi mạng',
      'Dependency Inversion Principle (DIP): đặt interface `AuthRepository` ở Domain để `AuthRepositoryImpl` ở Data cài đặt',
      'Áp dụng mẫu Singleton toàn cục trên lớp `AuthRepositoryImpl` để tầng Domain gọi trực tiếp mà không cần khai báo tham số ở hàm dựng',
      'Di chuyển toàn bộ `LoginUseCase` sang cùng package với `AuthRepositoryImpl` ở Data Layer nhằm tránh phụ thuộc chéo giữa hai module',
    ],
    correctIndex: 1,
    hint: 'Quan sát vị trí khai báo của `interface AuthRepository` và lớp `AuthRepositoryImpl : AuthRepository` — đây là nguyên lý chữ D trong SOLID.',
    explanation:
      'Theo nguyên lý Dependency Inversion Principle (DIP — chữ D trong SOLID), mô-đun cấp cao (`LoginUseCase` ở Domain) không phụ thuộc trực tiếp vào chi tiết cấp thấp (`AuthRepositoryImpl`/Retrofit ở Data) mà cả hai cùng phụ thuộc vào trừu tượng (`interface AuthRepository`) đặt tại Domain Layer. Nhờ đó, mũi tên phụ thuộc mã nguồn đi từ Data vào Domain (đúng Dependency Rule), còn lúc chạy DI container sẽ cung cấp `AuthRepositoryImpl`. Import trực tiếp `AuthApi`, dùng Singleton hay dời UseCase sang Data đều phá vỡ tách biệt tầng.',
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
      'Từ bỏ codebase Cross-platform hiện tại và viết lại toàn bộ ứng dụng thành hai dự án Native riêng lẻ vì Cross-platform không gọi được SDK bản địa',
      'Biên dịch chéo tệp thư viện nhị phân Kotlin/Swift sang WebAssembly để chạy trực tiếp bên trong máy ảo Dart hoặc JavaScript mà không cần cầu nối',
      'Triển khai dịch vụ đọc thẻ NFC trên máy chủ backend từ xa rồi gửi hình ảnh chụp thẻ từ ứng dụng lên xử lý thay vì giao tiếp phần cứng',
      'Dùng cầu nối nền tảng bản địa — Platform Channels (Flutter) hoặc Native Modules / TurboModules (React Native) — để gọi SDK bất đồng bộ',
    ],
    correctIndex: 3,
    hint: 'Cả Flutter và React Native đều thiết kế sẵn một cơ chế giao tiếp hai chiều xuống tầng Kotlin/Swift cho phần cứng hoặc SDK độc quyền.',
    explanation:
      'Các framework Cross-platform hiện đại đều hỗ trợ mở rộng xuống mã bản địa khi cần dùng SDK độc quyền hoặc phần cứng đặc thù: Flutter cung cấp Platform Channels (`MethodChannel`/`EventChannel`) để truyền thông điệp bất đồng bộ giữa Dart và Kotlin/Swift; React Native cung cấp Native Modules / TurboModules (qua JSI). Nhờ đó nhóm vẫn giữ nguyên codebase chia sẻ mà không phải viết lại toàn bộ app sang Native; biên dịch SDK phần cứng sang WebAssembly hay đọc chip NFC bằng ảnh chụp trên backend đều không khả thi.',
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
      'Khi xoay màn hình, UI tái thu thập `StateFlow` và hiện lặp lại Snackbar cũ; cần gọi callback như `onErrorMessageShown()` để ViewModel đặt lại `null`',
      'Thông báo lỗi sẽ bị bỏ lỡ ngay trước khi màn hình kịp vẽ vì `StateFlow` không lưu giữ lại giá trị phát gần nhất cho collector mới',
      'Nên chuyển việc gọi hiển thị Snackbar vào trực tiếp trong tầng Repository hoặc UseCase để tách hoàn toàn khỏi vòng đời cấu hình màn hình',
      'Ứng dụng bị lỗi tràn bộ nhớ do `StateFlow` tích lũy toàn bộ lịch sử mọi chuỗi lỗi trước đó mà không tự ghi đè giá trị cũ',
    ],
    correctIndex: 0,
    hint: 'Hãy nhớ thuộc tính cốt lõi của `StateFlow` (replay = 1): điều gì xảy ra khi màn hình bị tái tạo và đăng ký collect lại giá trị hiện tại?',
    explanation:
      'Bản chất của `StateFlow` là luôn lưu giữ duy nhất giá trị mới nhất (replay = 1, tự ghi đè giá trị cũ nên không tràn lịch sử) và phát lại ngay cho mọi collector mới đăng ký. Vì vậy khi xoay màn hình (Configuration Change) mà `errorMessage` chưa reset, UI sẽ hiển thị lặp lại Snackbar lỗi cũ. Theo khuyến nghị Google Android Architecture Guide, UI sau khi hiển thị xong phải gửi sự kiện xác nhận tiêu thụ (`onErrorMessageShown()`) lên ViewModel để đặt `errorMessage` về `null`; tuyệt đối không đưa logic UI như Snackbar vào Repository.',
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
      'Xung đột biên dịch trên cả Android và iOS vì hai lớp ViewModel trong cùng một module không được phép khai báo trùng tên hàm `addToCart`',
      'Mất tính Single Source of Truth: số lượng giỏ hàng giữa các màn hình bị lệch nhau, lặp lại logic gọi API và khó quản lý cache tập trung',
      'Gây rò rỉ bộ nhớ ngay lập tức do hai đối tượng `MutableStateFlow` cùng giữ tham chiếu đến cùng một thực thể `CartApiService` chia sẻ',
      'Hệ điều hành tự động giới hạn và hủy các yêu cầu HTTP đồng thời xuất phát từ hai ViewModel khác nhau gọi vào cùng một dịch vụ API',
    ],
    correctIndex: 1,
    hint: 'Hãy thử mô phỏng tình huống người dùng thêm 1 món ở màn hình Chi tiết rồi bấm quay lại màn hình Danh sách: giá trị `cartCount` ở hai nơi sẽ ra sao?',
    explanation:
      'Khi hai ViewModel giữ hai bản sao `cartCount` độc lập và gọi thẳng `CartApiService`, việc thêm hàng ở màn hình Chi tiết sẽ không tự đồng bộ số lượng trên màn hình Danh sách (vi phạm Single Source of Truth), đồng thời nhân bản logic gọi API/xử lý lỗi và khó triển khai cache tập trung. Cách chuẩn là đưa về một `CartRepository` dùng chung phát `Flow<Cart>` cho mọi ViewModel quan sát. Hai lớp khác nhau hoàn toàn được phép đặt trùng tên hàm, chia sẻ `CartApiService` không gây rò rỉ bộ nhớ và hệ điều hành không chặn lời gọi HTTP từ hai ViewModel.',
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
      'Cho phép mỗi đội tính năng phát hành bản cập nhật độc lập lên Google Play và App Store dưới dạng các ứng dụng riêng lẻ mà không cần ghép nối',
      'Loại bỏ hoàn toàn nhu cầu phân tách kiến trúc UI – Logic – Data bên trong từng tính năng vì mỗi module đã đóng vai trò là một tầng riêng',
      'Giảm ngay kích thước tệp cài đặt xuống mức tối thiểu nhờ loại bỏ toàn bộ mã khởi tạo Dependency Injection giữa các thành phần dùng chung',
      'Tăng tốc biên dịch tăng dần/song song, cô lập ranh giới sở hữu giữa các đội, giảm xung đột merge và tái sử dụng `:core`',
    ],
    correctIndex: 3,
    hint: 'Hãy nghĩ đến các vấn đề lớn nhất khi 4 đội cùng code trong một module khổng lồ: thời gian build, phụ thuộc chéo và xung đột mã nguồn.',
    explanation:
      'Khi dự án di động mở rộng với nhiều đội, một module nguyên khối khiến mỗi thay đổi nhỏ phải biên dịch lại diện rộng, dễ sinh phụ thuộc chéo và xung đột merge. Modularization by Feature kết hợp module `:core` giúp Gradle/Xcode SPM tận dụng build cache tăng dần và biên dịch song song, khóa chặt tầm nhìn (`internal`) theo ranh giới tính năng và phân rõ quyền sở hữu giữa các đội. Các module vẫn ghép vào chung một ứng dụng khi phát hành, vẫn cần phân lớp nội bộ và vẫn sử dụng Dependency Injection để liên kết.',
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
      'UI ghi trực tiếp giao dịch vào SQLite -> Local DB gọi `TransactionRepository` đẩy lên máy chủ -> API phản hồi trực tiếp để vẽ lại màn hình biên lai',
      'ViewModel đọc trực tiếp giá trị từ `EditText` -> gọi thẳng `Retrofit` gửi yêu cầu mạng -> `TransactionRepository` cập nhật lại giao diện biên lai',
      'UI gửi `onConfirmTransfer` lên ViewModel -> gọi `TransferMoneyUseCase` (Logic) -> gọi `TransactionRepository` (Data) -> cập nhật `UiState` chảy xuống UI',
      'UI gọi trực tiếp `TransferMoneyUseCase` -> UseCase tự lưu trạng thái hiển thị -> `TransactionRepository` phát sự kiện ngược về ViewModel để gọi API',
    ],
    correctIndex: 2,
    hint: 'Lần theo trục xương sống phân tầng từ thao tác chạm nút ở UI đi xuống tầng dữ liệu rồi quay ngược lên dưới dạng trạng thái hiển thị.',
    explanation:
      'Luồng chuẩn trong Clean Architecture + MVVM + UDF tuân thủ chặt chẽ sự phân tách trách nhiệm và hướng chảy một chiều: (1) UI Layer gửi sự kiện `onConfirmTransfer` lên ViewModel; (2) ViewModel gọi `TransferMoneyUseCase` ở Logic Layer để kiểm tra quy tắc nghiệp vụ; (3) UseCase ủy quyền qua `TransactionRepository` ở Data Layer để gọi API và cập nhật Local DB; (4) kết quả quay lại để ViewModel cập nhật `UiState` bất biến chảy xuống UI render. Các chuỗi còn lại đều vi phạm phân tầng (UI ghi SQLite, ViewModel đọc `EditText`, Repository vẽ giao diện hay UseCase giữ UI state).',
    theory:
      'Chu trình khép kín chuẩn của kiến trúc phân tầng hiện đại: UI (Event) -> ViewModel -> UseCase (Logic Layer) -> Repository & Data Sources (Data Layer) -> ViewModel (cập nhật UiState) -> UI (Render).',
    examTip:
      'Thuộc lòng trục xương sống 4 chặng: UI (Event) -> ViewModel -> UseCase (Logic) -> Repository (Data) -> quay lại cập nhật UiState -> UI Render.',
  },
];
