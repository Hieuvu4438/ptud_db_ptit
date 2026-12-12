import type { RawQuestion } from '../../types/quiz';

export const MAD_RELEASE_QUESTIONS: readonly RawQuestion[] = [
  {
    id: 'MAD-RELEASE-01',
    topicId: 'MAD-RELEASE',
    difficulty: 'easy',
    keywords: ['Debug Build', 'Release Build'],
    question:
      'Sự khác biệt cơ bản nhất giữa Debug Build và Release Build trong quy trình phát triển ứng dụng di động là gì?',
    options: [
      'Debug Build chỉ chạy được trên thiết bị iOS còn Release Build chỉ dùng để biên dịch ứng dụng Android.',
      'Debug Build bật cờ gỡ lỗi (debuggable), giữ đầy đủ ký hiệu/log và ký bằng debug key tự sinh để phát triển nhanh; còn Release Build tắt gỡ lỗi, bật tối ưu/làm rối mã nguồn (R8) và ký bằng khóa phát hành để đưa tới người dùng.',
      'Debug Build tự động tải lên Google Play Production còn Release Build chỉ dùng để chạy Unit Test trên máy phát triển.',
      'Release Build luôn có dung lượng lớn hơn gấp đôi Debug Build vì phải nhúng thêm công cụ Profiler và toàn bộ mã nguồn gốc.',
    ],
    correctIndex: 1,
    explanation:
      'Debug Build tối ưu cho tốc độ biên dịch và khả năng gỡ lỗi (gắn debugger, xem log chi tiết, dùng debug keystore mặc định), do đó tuyệt đối không được phát hành ra thị trường. Ngược lại, Release Build tắt `debuggable`, loại bỏ mã/tài nguyên thừa, làm rối tên lớp/hàm bằng R8 và ký bằng Release Keystore hợp lệ.',
    theory:
      'Build Variants tách biệt rõ mục tiêu kỹ thuật: Debug Build ưu tiên vòng lặp phát triển và chẩn đoán lỗi, còn Release Build ưu tiên hiệu năng, dung lượng nhỏ và bảo mật trên thiết bị người dùng cuối.',
    examTip:
      'Nhớ cặp đối lập: Debug Build (`debuggable = true`, log đầy đủ, nhanh build) vs Release Build (`debuggable = false`, R8 minify/obfuscate, ký release key).',
  },
  {
    id: 'MAD-RELEASE-02',
    topicId: 'MAD-RELEASE',
    difficulty: 'easy',
    keywords: ['APK', 'Release Build'],
    question:
      'Định dạng APK (Android Package) có đặc điểm và hạn chế chính nào khi phân phối một ứng dụng đa ngôn ngữ và hỗ trợ nhiều kiến trúc CPU (ARM64, ARMv7, x86)?',
    options: [
      'APK không thể cài đặt trực tiếp lên thiết bị Android vật lý nếu chưa chuyển đổi sang định dạng IPA.',
      'APK chỉ chứa mã nguồn Kotlin chưa biên dịch nên điện thoại người dùng phải tự biên dịch lại mỗi lần mở ứng dụng.',
      'APK tự động xóa toàn bộ ảnh độ phân giải cao khỏi máy chủ Google Play ngay sau khi tải lên.',
      'APK có thể cài trực tiếp lên thiết bị Android, nhưng một tệp Universal APK phải đóng gói toàn bộ tài nguyên và thư viện ABI cho mọi cấu hình nên làm tăng dung lượng tải xuống.',
    ],
    correctIndex: 3,
    explanation:
      'APK là tệp đóng gói cài đặt chuẩn mà hệ điều hành Android có thể cài trực tiếp (sideload hoặc phân phối ngoài store). Tuy nhiên, một tệp Universal/Fat APK gộp tất cả các thư viện native (arm64-v8a, armeabi-v7a, x86_64), mọi mật độ màn hình và mọi gói ngôn ngữ, khiến người dùng phải tải cả những thành phần thiết bị của họ không bao giờ dùng.',
    theory:
      'APK (Android Package) là gói thực thi cài trực tiếp trên Android, thuận tiện cho kiểm thử nội bộ hoặc sideload nhưng kém tối ưu dung lượng so với phân phối tách mảnh (Split APKs/AAB).',
    examTip:
      'APK cài trực tiếp được trên Android (sideload/QA), nhưng nhược điểm lớn nhất của Universal APK là dung lượng phình to do chứa mọi ABI/density/language.',
  },
  {
    id: 'MAD-RELEASE-03',
    topicId: 'MAD-RELEASE',
    difficulty: 'easy',
    keywords: ['AAB', 'Google Play', 'APK'],
    question:
      'Vì sao Google Play yêu cầu các ứng dụng Android mới nộp lên cửa hàng phải sử dụng định dạng AAB (Android App Bundle) thay vì APK truyền thống?',
    options: [
      'Vì AAB là định dạng xuất bản giúp Google Play sử dụng cơ chế Dynamic Delivery để sinh các Split APK tối ưu đúng với kiến trúc CPU, mật độ màn hình và ngôn ngữ của từng thiết bị, giúp giảm đáng kể dung lượng tải.',
      'Vì AAB là định dạng đa nền tảng có thể cài đặt trực tiếp lên cả iPhone (iOS) và điện thoại Android mà không cần chỉnh sửa.',
      'Vì AAB bỏ qua hoàn toàn bước ký số ứng dụng (App Signing), giúp lập trình viên không cần quan tâm đến bảo mật phát hành.',
      'Vì tệp AAB có thể cài đặt trực tiếp bằng cách chạm vào tệp trên trình quản lý tệp Android nhanh hơn APK.',
    ],
    correctIndex: 0,
    explanation:
      'AAB (Android App Bundle) không phải là tệp cài đặt trực tiếp lên điện thoại mà là định dạng xuất bản (publishing format) nộp cho Google Play. Nhờ Play App Signing và Dynamic Delivery, Google Play tự động ghép và gửi cho mỗi thiết bị đúng phần mã ABI, ảnh density và ngôn ngữ cần thiết, thường giảm 15%–35% kích thước tải về so với Universal APK.',
    theory:
      'Android App Bundle (AAB) chuyển trách nhiệm tạo gói tối ưu theo cấu hình thiết bị từ lập trình viên sang Google Play (Dynamic Delivery), giúp giảm dung lượng tải và tăng tỷ lệ cài đặt.',
    examTip:
      'Nhớ rõ: AAB là định dạng xuất bản bắt buộc trên Google Play (KHÔNG cài trực tiếp lên máy như APK), tối ưu dung lượng theo ABI/density/language.',
  },
  {
    id: 'MAD-RELEASE-04',
    topicId: 'MAD-RELEASE',
    difficulty: 'easy',
    keywords: ['IPA', 'App Store'],
    question:
      'Trong hệ sinh thái iOS, tệp có phần mở rộng `.ipa` (iOS App Store Package) là gì?',
    options: [
      'Tệp cấu hình văn bản thuần dùng để khai báo danh sách quyền truy cập camera và vị trí trên hệ điều hành Android.',
      'Tệp nhật ký lỗi văn bản được Firebase Crashlytics xuất ra sau mỗi lần ứng dụng iOS bị thoát đột ngột.',
      'Gói lưu trữ ứng dụng iOS đã được biên dịch và ký số (thực chất là tệp nén chứa bundle `.app`, tài nguyên và chữ ký) dùng để phân phối lên App Store, TestFlight hoặc Ad-Hoc.',
      'Tệp cơ sở dữ liệu nhị phân chứa các bảng SQLite cục bộ được đồng bộ tự động từ iCloud.',
    ],
    correctIndex: 2,
    explanation:
      'IPA (iOS App Store Package) là định dạng gói đóng gói ứng dụng iOS hoàn chỉnh sau bước Archive & Export trên Xcode, bao gồm tệp thực thi nhị phân, tài nguyên (assets), `Info.plist`, chữ ký số và Provisioning Profile tương ứng với kênh phân phối (App Store, TestFlight, Ad-Hoc hoặc Enterprise).',
    theory:
      'Mỗi nền tảng di động có định dạng gói phát hành riêng: Android sử dụng APK (cài đặt trực tiếp) và AAB (xuất bản Google Play), còn iOS sử dụng IPA để phân phối qua App Store/TestFlight.',
    examTip:
      'Ghi nhớ bộ ba định dạng phát hành: APK (Android installable), AAB (Android Google Play bundle), IPA (iOS signed package).',
  },
  {
    id: 'MAD-RELEASE-05',
    topicId: 'MAD-RELEASE',
    difficulty: 'easy',
    keywords: ['Versioning', 'Google Play'],
    question:
      'Trong quản lý phiên bản (Versioning) của ứng dụng Android, điểm khác nhau giữa `versionCode` và `versionName` là gì?',
    options: [
      '`versionCode` là chuỗi hiển thị cho người dùng trên Google Play, còn `versionName` là số nguyên bí mật dùng để mã hóa cơ sở dữ liệu.',
      'Cả `versionCode` và `versionName` đều bắt buộc phải giữ nguyên không thay đổi trong suốt vòng đời ứng dụng trên Google Play.',
      '`versionName` bắt buộc phải tăng thêm đúng 1 đơn vị mỗi lần build Debug, còn `versionCode` có thể giảm xuống bất cứ lúc nào để hạ cấp ứng dụng.',
      '`versionCode` là số nguyên dương phải tăng dần qua mỗi lần phát hành để hệ điều hành và Google Play xác định bản mới hơn; còn `versionName` là chuỗi ký tự (thường theo SemVer) hiển thị cho người dùng.',
    ],
    correctIndex: 3,
    explanation:
      'Hệ điều hành Android và Google Play chỉ dựa vào `versionCode` (số nguyên dương tăng nghiêm ngặt) để quyết định xem bản cài mới có nâng cấp được bản cũ hay không và ngăn chặn downgrade. Trong khi đó, `versionName` (ví dụ `"2.4.1"`) là nhãn đọc được cho người dùng và nhóm phát triển theo chuẩn Semantic Versioning.',
    theory:
      'Versioning tách biệt hai vai trò: định danh máy đọc tăng đơn điệu (`versionCode`) phục vụ cơ chế nâng cấp an toàn của store/OS, và nhãn người đọc (`versionName`) truyền đạt mức độ thay đổi.',
    examTip:
      'Luôn nhớ: `versionCode` = số nguyên cho máy/Store (phải luôn tăng); `versionName` = chuỗi SemVer cho người dùng nhìn thấy.',
  },
  {
    id: 'MAD-RELEASE-06',
    topicId: 'MAD-RELEASE',
    difficulty: 'easy',
    keywords: ['Signing', 'Keystore'],
    question:
      'Mục đích bảo mật cốt lõi của việc ký số ứng dụng (App Signing) trước khi phát hành lên kho ứng dụng là gì?',
    options: [
      'Mã hóa toàn bộ lưu lượng mạng HTTPS giữa ứng dụng di động và máy chủ REST API mà không cần chứng chỉ TLS.',
      'Xác thực danh tính nhà phát triển, đảm bảo tính toàn vẹn của gói cài đặt không bị chỉnh sửa trái phép và xác minh tính liên tục giữa các bản cập nhật.',
      'Giảm dung lượng tệp cài đặt APK xuống còn một nửa bằng thuật toán nén không mất dữ liệu.',
      'Tự động cấp toàn bộ quyền truy cập phần cứng nhạy cảm (Camera, GPS) mà không cần hiển thị hộp thoại xin quyền.',
    ],
    correctIndex: 1,
    explanation:
      'Hệ điều hành Android và iOS sử dụng chữ ký số (mã hóa bất đối xứng với khóa riêng trong Keystore/Certificate) để đảm bảo gói cài đặt không bị kẻ xấu sửa đổi sau khi đóng gói và đảm bảo bản cập nhật mới thực sự đến từ cùng một tác giả với bản đang cài trên máy người dùng.',
    theory:
      'App Signing thiết lập chuỗi tin cậy (chain of trust) giữa nhà phát triển, kho ứng dụng và hệ điều hành di động về cả danh tính tác giả lẫn tính toàn vẹn của gói phần mềm.',
    examTip:
      'Nhớ 3 trụ cột của App Signing: Danh tính tác giả (Identity) + Toàn vẹn gói (Integrity) + Liên tục nâng cấp (Update continuity).',
  },
  {
    id: 'MAD-RELEASE-07',
    topicId: 'MAD-RELEASE',
    difficulty: 'easy',
    keywords: ['Keystore', 'Signing', 'Release Build'],
    question:
      'Tại sao tệp Release Keystore (`.jks`/`.keystore`) và mật khẩu ký ứng dụng tuyệt đối KHÔNG được commit vào kho mã nguồn Git của dự án?',
    options: [
      'Vì nếu kho mã nguồn bị lộ hoặc nhân sự cũ còn giữ lịch sử Git, kẻ tấn công có thể ký các bản ứng dụng giả mạo chứa mã độc mang đúng danh tính ứng dụng hợp pháp.',
      'Vì Git không hỗ trợ lưu trữ tệp nhị phân có dung lượng nhỏ hơn 100 KB trong nhánh chính.',
      'Vì trình biên dịch Gradle sẽ từ chối chạy nếu phát hiện tệp `.jks` nằm cùng thư mục với tệp `build.gradle.kts`.',
      'Vì tệp Keystore chỉ có tác dụng trong đúng 24 giờ nên lưu vào Git sẽ làm ứng dụng ngừng hoạt động vào ngày hôm sau.',
    ],
    correctIndex: 0,
    explanation:
      'Release Keystore chứa khóa riêng tư (private key) đại diện cho danh tính ứng dụng. Khi commit vào Git, tệp và mật khẩu sẽ tồn tại vĩnh viễn trong lịch sử commit và bị sao chép về máy mọi thành viên/CI runner, tạo rủi ro lộ khóa nghiêm trọng. Khóa phải được lưu trong Secret Manager / Vault riêng và tiêm an toàn khi build release.',
    theory:
      'Quản lý bí mật (Secret Management) yêu cầu tách hoàn toàn Release Keystore và mật khẩu khỏi mã nguồn Git; luôn liệt kê `*.jks`, `*.keystore`, `keystore.properties` trong `.gitignore`.',
    examTip:
      'Quy tắc bất di bất dịch trong mọi đề thi Mobile/Security: KHÔNG BAO GIỜ commit Release Keystore, mật khẩu hay API Secret lên Git.',
  },
  {
    id: 'MAD-RELEASE-08',
    topicId: 'MAD-RELEASE',
    difficulty: 'easy',
    keywords: ['Crashlytics', 'Crash Report'],
    question:
      'Công cụ Firebase Crashlytics giúp ích gì nhiều nhất cho đội ngũ phát triển sau khi ứng dụng di động đã được phát hành tới người dùng cuối?',
    options: [
      'Tự động sửa mã nguồn Kotlin và đẩy bản vá lên Google Play mà không cần lập trình viên can thiệp.',
      'Thay thế hoàn toàn bộ Unit Test và UI Test để đội ngũ không cần kiểm thử trước khi phát hành.',
      'Tự động thu thập Crash Report theo thời gian thực, gom nhóm lỗi theo nguyên nhân gốc (stack trace), thống kê số lượng người dùng bị ảnh hưởng và thông tin thiết bị/OS để ưu tiên sửa lỗi.',
      'Tối ưu hóa bố cục giao diện XML và tự động dịch chuỗi văn bản sang các ngôn ngữ quốc tế.',
    ],
    correctIndex: 2,
    explanation:
      'Khi ứng dụng gặp ngoại lệ không được bắt (uncaught exception) hoặc crash ở mã native trên máy người dùng, Crashlytics thu thập stack trace, phiên bản app, dòng máy, phiên bản OS và gom các sự cố giống nhau thành một nhóm (issue) kèm tỷ lệ ảnh hưởng, giúp nhóm kỹ thuật ưu tiên xử lý các lỗi nghiêm trọng nhất trước.',
    theory:
      'Crashlytics là công cụ báo cáo và phân loại sự cố (crash reporting & triage) theo thời gian thực, thu hẹp khoảng cách quan sát trên hàng nghìn cấu hình thiết bị thực tế.',
    examTip:
      'Crashlytics = thu thập Crash Report thực tế + gom nhóm theo stack trace + xếp hạng ưu tiên theo số người dùng/phiên bị ảnh hưởng.',
  },
  {
    id: 'MAD-RELEASE-09',
    topicId: 'MAD-RELEASE',
    difficulty: 'easy',
    keywords: ['Google Play', 'Release Build'],
    question:
      'Trên Google Play Console, trình tự kênh phát hành (Release Tracks) chuẩn từ phạm vi thử nghiệm hẹp nhất đến phát hành rộng rãi tới toàn bộ người dùng là gì?',
    options: [
      'Production -> Open Testing -> Closed Testing -> Internal Testing.',
      'Open Testing -> Internal Testing -> Production -> Closed Testing.',
      'Closed Testing -> Production -> Internal Testing -> Open Testing.',
      'Internal Testing -> Closed Testing -> Open Testing -> Production.',
    ],
    correctIndex: 3,
    explanation:
      'Google Play cung cấp 4 kênh theo mức độ mở rộng rủi ro tăng dần: Internal Testing (tối đa 100 tester nội bộ, phát hành gần như tức thì để QA xác minh build) -> Closed Testing (nhóm người dùng mời riêng theo danh sách email/Google Group) -> Open Testing (beta công khai cho bất kỳ ai muốn thử) -> Production (phát hành chính thức toàn cầu).',
    theory:
      'Các Release Tracks trên Google Play cho phép kiểm chứng Release Build thực tế qua nhiều vòng phản hồi tăng dần trước khi chạm tới toàn bộ người dùng Production.',
    examTip:
      'Nhớ thứ tự tăng dần phạm vi trên Google Play: Internal (nội bộ, nhanh nhất) -> Closed (kín, theo danh sách) -> Open (beta mở) -> Production.',
  },
  {
    id: 'MAD-RELEASE-10',
    topicId: 'MAD-RELEASE',
    difficulty: 'easy',
    keywords: ['App Store', 'IPA'],
    question:
      'Trong quy trình phát hành ứng dụng iOS lên App Store, vai trò của TestFlight là gì?',
    options: [
      'Là trình biên dịch mã nguồn Swift thay thế Xcode để xuất ra tệp APK chạy trên Android.',
      'Là nền tảng phân phối bản beta chính thức của Apple giúp mời người kiểm thử nội bộ và bên ngoài cài đặt, trải nghiệm bản build `.ipa` và gửi phản hồi/báo cáo lỗi trước khi nộp duyệt App Store.',
      'Là hệ thống tự động miễn quy trình kiểm duyệt App Store Review Guidelines cho mọi ứng dụng trả phí.',
      'Là cơ sở dữ liệu đám mây dùng để lưu trữ ảnh và video của người dùng cuối trong sản phẩm chính thức.',
    ],
    correctIndex: 1,
    explanation:
      'TestFlight tích hợp chặt với App Store Connect, cho phép nhóm phát triển phân phối bản build `.ipa` cho Internal Testers (thành viên đội ngũ, không cần chờ duyệt beta) và External Testers (tối đa 10.000 người, qua duyệt Beta App Review nhẹ) để phát hiện lỗi sớm trước khi gửi App Review chính thức lên App Store.',
    theory:
      'TestFlight là kênh kiểm thử tiền phát hành chuẩn của hệ sinh thái Apple, tương đương với Internal/Closed/Open Testing trên Google Play.',
    examTip:
      'Gặp iOS beta testing trước khi lên App Store -> nghĩ ngay tới TestFlight (hỗ trợ cả Internal và External testers).',
  },
  {
    id: 'MAD-RELEASE-11',
    topicId: 'MAD-RELEASE',
    difficulty: 'medium',
    keywords: ['Release Build', 'Debug Build'],
    question:
      'Quan sát cấu hình `buildTypes` trong tệp `build.gradle.kts` của ứng dụng Android bên dưới. Tổ hợp `isMinifyEnabled = true` và `isShrinkResources = true` trong khối `release` mang lại tác dụng gì?',
    codeSnippet: `android {
    buildTypes {
        release {
            isDebuggable = false
            isMinifyEnabled = true
            isShrinkResources = true
            proguardFiles(
                getDefaultProguardFile("proguard-android-optimize.txt"),
                "proguard-rules.pro"
            )
        }
    }
}`,
    options: [
      'Kích hoạt R8 để loại bỏ mã nguồn/lớp không sử dụng, tối ưu và làm rối (obfuscate) tên ký hiệu, đồng thời xóa các tài nguyên (ảnh, layout, chuỗi) không còn được tham chiếu nhằm giảm dung lượng gói phát hành.',
      'Tự động tăng `versionCode` lên 1 và đẩy tệp AAB trực tiếp lên kênh Production của Google Play sau mỗi lần chạy Gradle sync.',
      'Giữ nguyên toàn bộ tên lớp/hàm gốc để giúp trình gỡ lỗi gắn vào thiết bị người dùng cuối dễ dàng hơn.',
      'Tắt hoàn toàn cơ chế nén tệp ZIP bên trong APK để đổi lấy tốc độ biên dịch nhanh như Debug Build.',
    ],
    correctIndex: 0,
    explanation:
      'Trong Android Gradle Plugin, `isMinifyEnabled = true` bật trình tối ưu hóa R8 để thực hiện code shrinking (xóa mã chết), optimization và obfuscation (rút gọn/làm rối tên lớp, hàm, trường). Khi đi kèm `isShrinkResources = true`, hệ thống tiếp tục loại bỏ các tài nguyên thừa không được mã sau khi rút gọn sử dụng, giúp giảm đáng kể kích thước APK/AAB.',
    theory:
      'R8 trong Release Build thực hiện 3 tác vụ chính: Code Shrinking, Optimization và Obfuscation; kết hợp Resource Shrinking giúp giảm dung lượng gói và làm chậm Reverse Engineering.',
    examTip:
      'Nhớ cặp cờ chuẩn của Android Release Build: `isMinifyEnabled = true` (bật R8 thu gọn & làm rối code) + `isShrinkResources = true` (xóa tài nguyên thừa).',
  },
  {
    id: 'MAD-RELEASE-12',
    topicId: 'MAD-RELEASE',
    difficulty: 'medium',
    keywords: ['Versioning', 'Hotfix'],
    question:
      'Ứng dụng đang chạy trên Production với cấu hình `versionCode = 42` và `versionName = "2.3.0"`. Đội ngũ vừa sửa khẩn cấp một lỗi crash ở màn hình thanh toán (tương thích ngược, không thêm tính năng mới) để phát hành bản Hotfix. Cặp giá trị nào dưới đây tuân thủ đúng chuẩn Semantic Versioning (SemVer) và quy tắc Google Play?',
    codeSnippet: `defaultConfig {
    applicationId = "vn.edu.ptit.shop"
    versionCode = 42
    versionName = "2.3.0"
}`,
    options: [
      '`versionCode = 42`, `versionName = "2.3.1"`',
      '`versionCode = 41`, `versionName = "2.3.1"`',
      '`versionCode = 43`, `versionName = "3.0.0"`',
      '`versionCode = 43`, `versionName = "2.3.1"`',
    ],
    correctIndex: 3,
    explanation:
      'Theo chuẩn Semantic Versioning (`MAJOR.MINOR.PATCH`), bản sửa lỗi tương thích ngược không thêm tính năng mới sẽ tăng số `PATCH` từ `2.3.0` lên `2.3.1` (`3.0.0` dành cho breaking changes lớn). Đồng thời, Google Play bắt buộc mọi bản tải lên mới đều phải có `versionCode` lớn hơn bản trước (`42 -> 43`); giữ nguyên `42` hay giảm xuống `41` đều bị từ chối.',
    theory:
      'Semantic Versioning (`MAJOR.MINOR.PATCH`): MAJOR tăng khi có thay đổi phá vỡ tương thích, MINOR tăng khi thêm tính năng tương thích ngược, PATCH tăng khi sửa lỗi/Hotfix; `versionCode` luôn phải tăng nghiêm ngặt.',
    examTip:
      'Hotfix = tăng PATCH (`x.y.Z+1`) và LUÔN tăng `versionCode` (`+1`); nếu giữ nguyên `versionCode` thì Google Play báo lỗi trùng lặp ngay.',
  },
  {
    id: 'MAD-RELEASE-13',
    topicId: 'MAD-RELEASE',
    difficulty: 'medium',
    keywords: ['Versioning', 'App Store', 'IPA'],
    question:
      'Trong tệp cấu hình `Info.plist` của ứng dụng iOS, cặp khóa `CFBundleShortVersionString` và `CFBundleVersion` tương ứng với khái niệm nào khi tải tệp `.ipa` lên App Store Connect?',
    options: [
      '`CFBundleShortVersionString` là mã bí mật ký ứng dụng, còn `CFBundleVersion` là tên hiển thị của ứng dụng dưới biểu tượng màn hình chính.',
      'Cả hai khóa đều chỉ dùng cho môi trường iOS Simulator và bị Xcode tự động xóa bỏ khi xuất gói `.ipa` phát hành.',
      '`CFBundleShortVersionString` là chuỗi phiên bản phát hành hiển thị cho người dùng (tương tự `versionName`), còn `CFBundleVersion` là số build tăng dần phân biệt các bản upload (tương tự `versionCode`).',
      '`CFBundleShortVersionString` bắt buộc phải nhỏ hơn `CFBundleVersion` theo thứ tự từ điển mới được duyệt lên TestFlight.',
    ],
    correctIndex: 2,
    explanation:
      'Trên iOS, `CFBundleShortVersionString` (Marketing Version, ví dụ `"1.5.0"`) là số phiên bản người dùng nhìn thấy trên App Store. Trong khi đó, `CFBundleVersion` (Build Number, ví dụ `"124"`) dùng để phân biệt các bản build khác nhau trong cùng một phiên bản phát hành (ví dụ 1.5.0 build 124, 125 trên TestFlight) và phải tăng dần khi tải lên App Store Connect.',
    theory:
      'Ánh xạ Versioning liên nền tảng: Android `versionName` <-> iOS `CFBundleShortVersionString` (nhãn người dùng); Android `versionCode` <-> iOS `CFBundleVersion` (build number nội bộ).',
    examTip:
      'Mẹo nhớ khóa iOS: có chữ `Short` (`CFBundleShortVersionString`) = phiên bản ngắn gọn cho user (`1.5.0`); `CFBundleVersion` = build number nội bộ.',
  },
  {
    id: 'MAD-RELEASE-14',
    topicId: 'MAD-RELEASE',
    difficulty: 'medium',
    keywords: ['APK', 'AAB', 'Google Play'],
    question:
      'Mặc dù AAB là định dạng bắt buộc để xuất bản lên Google Play, trong tình huống thực tế nào đội ngũ phát triển Android vẫn cần đóng gói tệp APK?',
    options: [
      'Khi muốn kích hoạt cơ chế Play Dynamic Delivery của Google Play để người dùng tải gói nhỏ hơn theo từng dòng máy.',
      'Khi cần chia sẻ bản cài đặt nhanh trực tiếp cho QA kiểm thử nội bộ (sideload qua Firebase App Distribution/Slack) hoặc phân phối ứng dụng qua kho ứng dụng ngoài Google Play không hỗ trợ AAB.',
      'Khi muốn tắt toàn bộ hệ thống kiểm tra chữ ký số của Android để cài đặt ứng dụng không cần ký.',
      'Khi ứng dụng có sử dụng ngôn ngữ Kotlin Coroutines vì định dạng AAB chỉ hỗ trợ mã nguồn Java cũ.',
    ],
    correctIndex: 1,
    explanation:
      'Tệp `.aab` không thể cài đặt trực tiếp chỉ bằng cách nhấn mở trên điện thoại Android. Do đó, đội ngũ vẫn xuất tệp `.apk` cho quy trình kiểm thử nội bộ/QA (sideload, gửi qua hệ thống phân phối nội bộ) hoặc phát hành qua website doanh nghiệp / kho ứng dụng bên thứ ba không dùng Play Dynamic Delivery.',
    theory:
      'AAB tối ưu cho kênh xuất bản Google Play nhờ Split APKs theo thiết bị; APK vẫn giữ vai trò thiết yếu cho cài đặt trực tiếp (sideload), phân phối nội bộ và các kho ứng dụng ngoài Play.',
    examTip:
      'Phân biệt theo ngữ cảnh phân phối: Nộp Google Play -> AAB; Cài trực tiếp / QA sideload / kho ngoài -> APK.',
  },
  {
    id: 'MAD-RELEASE-15',
    topicId: 'MAD-RELEASE',
    difficulty: 'medium',
    keywords: ['Signing', 'Keystore', 'Google Play'],
    question:
      'Khi bật tính năng Play App Signing trên Google Play, sự khác biệt giữa "App Signing Key" và "Upload Key" là gì?',
    options: [
      'App Signing Key do Google lưu giữ an toàn để ký các tệp APK phân phối tới người dùng, còn Upload Key do nhà phát triển giữ để ký tệp AAB khi tải lên và có thể yêu cầu Google cấp lại (reset) nếu chẳng may bị mất hoặc lộ.',
      'Upload Key chỉ dùng để ký các bản Debug Build trên máy cá nhân, còn App Signing Key được công khai cho tất cả người dùng tải về.',
      'App Signing Key tự động hết hạn sau mỗi bản cập nhật `versionCode`, nên nhà phát triển phải tạo mới Keystore cho mọi lần phát hành.',
      'Upload Key được lưu trữ trên điện thoại của người dùng cuối để giải mã dữ liệu SQLite cục bộ.',
    ],
    correctIndex: 0,
    explanation:
      'Với Play App Signing, Google tách biệt hai lớp khóa: Google nắm giữ và bảo vệ App Signing Key trong hạ tầng bảo mật cao để ký bản cuối cùng giao tới thiết bị người dùng; nhà phát triển chỉ dùng Upload Key để xác thực bản nộp lên Play Console. Nếu mất hoặc nghi lộ Upload Key, chủ tài khoản có thể xác minh và yêu cầu reset Upload Key mà không mất khả năng cập nhật ứng dụng.',
    theory:
      'Play App Signing tách Upload Key (khóa nộp bài, có thể reset) khỏi App Signing Key (khóa định danh cuối cùng do Google bảo vệ), giảm thiểu thảm họa mất quyền cập nhật ứng dụng.',
    examTip:
      'Nhớ cặp khóa Play App Signing: App Signing Key = Google giữ, ký cho user; Upload Key = dev giữ, ký lúc upload, mất vẫn xin reset được.',
  },
  {
    id: 'MAD-RELEASE-16',
    topicId: 'MAD-RELEASE',
    difficulty: 'medium',
    keywords: ['Signing', 'IPA', 'App Store'],
    question:
      'Trong quy trình đóng gói và ký số (Signing) ứng dụng iOS để xuất tệp `.ipa` phát hành lên App Store, vai trò kết hợp của Distribution Certificate và Provisioning Profile là gì?',
    options: [
      'Distribution Certificate nén mã nguồn Swift thành bytecode, còn Provisioning Profile đóng vai trò thay thế hoàn toàn hệ thống Firebase Crashlytics.',
      'Distribution Certificate chỉ dùng cho Android Play Store, còn Provisioning Profile chỉ dùng để chỉnh màu biểu tượng ứng dụng.',
      'Cả hai tệp đều dùng để mã hóa mật khẩu người dùng lưu trong Keychain khi ứng dụng đang chạy ở chế độ nền.',
      'Distribution Certificate xác thực danh tính nhà phát triển/tổ chức với Apple, còn Provisioning Profile liên kết chứng chỉ đó với App ID, danh sách quyền năng (entitlements) và phạm vi thiết bị/kênh phân phối được phép chạy ứng dụng.',
    ],
    correctIndex: 3,
    explanation:
      'Hệ sinh thái Apple kiểm soát chặt chẽ việc thực thi ứng dụng trên thiết bị iOS thông qua cặp thành phần: Certificate (xác minh bạn là ai — Development hay Distribution) và Provisioning Profile (quy định chứng chỉ nào được ký cho Bundle ID/App ID nào, sử dụng các dịch vụ như Push Notification/Apple Pay nào và được phép cài trên nhóm thiết bị nào hay phân phối qua App Store).',
    theory:
      'iOS Code Signing kết hợp Certificate (danh tính tác giả), App ID + Entitlements (định danh & năng lực ứng dụng) và Provisioning Profile (giấy phép ràng buộc môi trường phân phối).',
    examTip:
      'Nhớ công thức iOS Signing: Certificate = "Ai ký?" + Provisioning Profile = "Ứng dụng nào, quyền năng gì, được phép chạy/phân phối ở đâu?".',
  },
  {
    id: 'MAD-RELEASE-17',
    topicId: 'MAD-RELEASE',
    difficulty: 'medium',
    keywords: ['Crashlytics', 'Crash Report', 'Release Build'],
    question:
      'Sau khi phát hành Release Build có bật R8, lập trình viên mở Firebase Crashlytics và thấy Crash Report hiển thị stack trace khó đọc như đoạn dưới đây. Nguyên nhân và cách khắc phục chuẩn để giải mã (de-obfuscate / symbolicate) là gì?',
    codeSnippet: `Fatal Exception: java.lang.NullPointerException
    at a.b.c.d(Unknown Source:14)
    at a.b.e.a(Unknown Source:82)
    at x.y.z.run(Unknown Source:5)`,
    options: [
      'Do thiết bị người dùng cài đặt phông chữ lỗi; cần yêu cầu người dùng cập nhật hệ điều hành Android lên bản mới nhất.',
      'Do Crashlytics không hỗ trợ ngôn ngữ Kotlin; cần viết lại toàn bộ màn hình bị lỗi bằng ngôn ngữ C++.',
      'Do R8 đã làm rối tên lớp/hàm trong Release Build mà tệp ánh xạ `mapping.txt` (hoặc `dSYM` trên iOS) chưa được tải lên Crashlytics; cần cấu hình Gradle/CI tự động upload tệp mapping cho mỗi bản build.',
      'Do bật `isDebuggable = false`; cần bật lại `isDebuggable = true` trên Release Build để stack trace luôn hiện tên gốc.',
    ],
    correctIndex: 2,
    explanation:
      'Khi bật R8/ProGuard obfuscation, tên lớp và hàm gốc bị rút gọn thành `a.b.c.d` và trình biên dịch sinh ra tệp `mapping.txt` tương ứng cho đúng lần build đó (tương tự tệp `dSYM` cho bản build iOS). Nếu chưa tải `mapping.txt` lên Crashlytics (thường tự động hóa qua Firebase Crashlytics Gradle Plugin), bảng điều khiển không thể dịch ngược về tên lớp, hàm và số dòng gốc.',
    theory:
      'Symbolication / De-obfuscation là bước bắt buộc trong Production Monitoring: luôn tải tự động `mapping.txt` (Android R8) và `dSYM` (iOS) lên hệ thống Crash Reporting tương ứng với từng bản build.',
    examTip:
      'Thấy stack trace dạng `a.b.c.d(Unknown Source)` -> nhớ ngay cặp từ khóa: Android upload `mapping.txt`, iOS upload `dSYM` để de-obfuscate.',
  },
  {
    id: 'MAD-RELEASE-18',
    topicId: 'MAD-RELEASE',
    difficulty: 'medium',
    keywords: ['Crashlytics', 'Crash Report', 'Monitoring'],
    question:
      'Quan sát đoạn mã ghi nhận lỗi không gây thoát ứng dụng (Non-Fatal) và ngữ cảnh vào Firebase Crashlytics bên dưới. Đánh giá nào về thực hành bảo mật và chẩn đoán sự cố là chính xác nhất?',
    codeSnippet: `val crashlytics = Firebase.crashlytics
crashlytics.setCustomKey("checkout_step", "payment_confirm")
crashlytics.setCustomKey("payment_provider", "vnpay")
crashlytics.log("Retrying order payload parsing after fallback")
crashlytics.recordException(parseException)`,
    options: [
      'Thực hành tốt: đính kèm trạng thái luồng nghiệp vụ và breadcrumb giúp tái hiện lỗi nhanh, ghi nhận Non-Fatal exception mà không làm rò rỉ dữ liệu định danh cá nhân nhạy cảm (PII) như mật khẩu hay số thẻ.',
      'Thực hành sai vì `recordException` sẽ cố tình đánh sập ứng dụng (force crash) ngay lập tức trên máy người dùng.',
      'Thực hành chưa đủ vì bắt buộc phải truyền trực tiếp số điện thoại, email và Access Token của người dùng vào `setCustomKey` thì Crashlytics mới gom nhóm được lỗi.',
      'Thực hành thừa vì Firebase Crashlytics mặc định tự động gửi toàn bộ nội dung biến cục bộ trong RAM mỗi khi bắt khối `try-catch`.',
    ],
    correctIndex: 0,
    explanation:
      'Việc ghi lại Non-Fatal exception (`recordException`) kèm `setCustomKey` (bước luồng, cổng thanh toán) và `log` (breadcrumbs) giúp đội ngũ phát hiện sớm các lỗi đã bị `catch` nhưng vẫn làm hỏng trải nghiệm người dùng. Quan trọng không kém là tuân thủ quyền riêng tư: tuyệt đối không đưa PII (email, số thẻ, mật khẩu, token) vào log hay custom keys.',
    theory:
      'Non-Fatal logging cùng custom keys và breadcrumbs tăng mạnh khả năng chẩn đoán nguyên nhân gốc, nhưng luôn phải lọc sạch PII (Personally Identifiable Information) để tuân thủ bảo mật và quyền riêng tư.',
    examTip:
      'Crashlytics không chỉ bắt Fatal Crash mà còn ghi Non-Fatal qua `recordException()`; luôn tránh log PII (email, SĐT, mật khẩu, token).',
  },
  {
    id: 'MAD-RELEASE-19',
    topicId: 'MAD-RELEASE',
    difficulty: 'medium',
    keywords: ['Monitoring', 'Crash Report', 'Google Play'],
    question:
      'Trên bảng điều khiển Android Vitals của Google Play Console, hai chỉ số cốt lõi nào thuộc nhóm chất lượng kỹ thuật ảnh hưởng trực tiếp tới cảnh báo Bad Behavior và khả năng hiển thị (discoverability) của ứng dụng trên cửa hàng?',
    options: [
      'Số lượng dòng mã nguồn Kotlin trong dự án và số lượng nhánh Git đang mở trên GitHub.',
      'Tỷ lệ Crash mà người dùng cảm nhận (User-perceived Crash Rate) và tỷ lệ treo không phản hồi (User-perceived ANR Rate).',
      'Số lượng bài Unit Test chạy trên JVM và dung lượng ổ cứng của máy chủ CI.',
      'Số lượng màu sắc sử dụng trong bảng màu Material Design và tổng số màn hình trong thiết kế Figma.',
    ],
    correctIndex: 1,
    explanation:
      'Android Vitals theo dõi sức khỏe kỹ thuật của ứng dụng trên thiết bị thực tế; trong đó User-perceived Crash Rate (ngưỡng cảnh báo tổng thể thường là 1.09%) và User-perceived ANR Rate (ngưỡng tổng thể 0.47%) là hai chỉ số cốt lõi. Vượt ngưỡng Bad Behavior có thể khiến Google Play hiển thị cảnh báo chất lượng kém trên trang ứng dụng và giảm thứ hạng đề xuất.',
    theory:
      'Production Monitoring không chỉ phục vụ kỹ thuật mà còn tác động trực tiếp tới tăng trưởng sản phẩm: Android Vitals sử dụng Crash Rate và ANR Rate để đánh giá chất lượng và phân phối trên Google Play.',
    examTip:
      'Nhắc tới Android Vitals & Bad Behavior threshold -> nhớ ngay bộ đôi chỉ số sống còn: User-perceived Crash Rate và User-perceived ANR Rate.',
  },
  {
    id: 'MAD-RELEASE-20',
    topicId: 'MAD-RELEASE',
    difficulty: 'medium',
    keywords: ['Google Play', 'App Store', 'Monitoring'],
    question:
      'Lợi ích quan trọng nhất của chiến lược phát hành từng phần (Staged Rollout trên Google Play / Phased Release trên App Store, ví dụ mở lần lượt 5% -> 20% -> 50% -> 100%) là gì?',
    options: [
      'Giúp miễn hoàn toàn quy trình kiểm duyệt ứng dụng trên cả Google Play lẫn App Store cho các bản cập nhật lớn.',
      'Tự động giảm dung lượng tệp cài đặt IPA và AAB xuống một nửa cho nhóm 5% người dùng đầu tiên.',
      'Cho phép hệ điều hành tự động hạ cấp ngược lại `versionCode` thấp hơn mà không cần phát hành bản vá mới.',
      'Giới hạn bán kính ảnh hưởng (blast radius) nếu bản phát hành chứa lỗi nghiêm trọng ẩn giấu, cho phép đội ngũ giám sát Monitoring/Crashlytics và tạm dừng phân phối trước khi ảnh hưởng toàn bộ người dùng.',
    ],
    correctIndex: 3,
    explanation:
      'Dù kiểm thử kỹ lưỡng, một số lỗi chỉ xuất hiện dưới lưu lượng và sự đa dạng thiết bị thật trên Production. Staged Rollout (Google Play cho chỉnh tỷ lệ phần trăm tùy chọn) và Phased Release (App Store tự động mở dần trong 7 ngày và cho phép Pause) giúp đội ngũ theo dõi Crash-Free Users Rate ở nhóm nhỏ và kịp thời dừng phân phối nếu chỉ số xấu đi.',
    theory:
      'Staged Rollout / Phased Release là kỹ thuật quản trị rủi ro phát hành (progressive delivery), thu nhỏ bán kính ảnh hưởng sự cố và kết hợp chặt với Production Monitoring trước khi mở 100%.',
    examTip:
      'Từ khóa vàng của Staged Rollout / Phased Release: "giảm bán kính ảnh hưởng (blast radius)", "giám sát sớm rồi mới mở rộng", "tạm dừng (halt/pause) kịp thời".',
  },
  {
    id: 'MAD-RELEASE-21',
    topicId: 'MAD-RELEASE',
    difficulty: 'medium',
    keywords: ['Hotfix', 'Versioning'],
    question:
      'Khi phát hiện lỗi nghiêm trọng trên bản phát hành `v2.4.0` đang chạy ngoài thực tế trong khi nhánh phát triển (`develop`/`main`) đã chứa nhiều tính năng dang dở cho `v2.5.0`, quy trình nhánh (branching) và đóng gói Hotfix chuẩn là gì?',
    options: [
      'Đóng gói ngay nhánh `develop` đang chứa các tính năng chưa hoàn thiện rồi đẩy thẳng lên Production để tiết kiệm thời gian.',
      'Sửa lỗi trực tiếp trên máy chủ sản xuất bằng cách chỉnh sửa tệp nhị phân APK đã tải lên Google Play trước đó.',
      'Tách nhánh `hotfix/2.4.1` từ đúng Git tag `v2.4.0`, chỉ áp dụng bản vá tối thiểu đã kiểm thử, tăng phiên bản lên `2.4.1` cùng `versionCode` mới, phát hành và sau đó merge ngược bản vá vào nhánh phát triển chính.',
      'Xóa bỏ toàn bộ nhánh tính năng của `v2.5.0` để quay ngược lịch sử Git về `v2.4.0` rồi mới bắt đầu sửa lỗi.',
    ],
    correctIndex: 2,
    explanation:
      'Tách nhánh Hotfix từ đúng tag của phiên bản đang chạy trên Production (`v2.4.0`) đảm bảo bản vá chỉ chứa đúng thay đổi cần thiết, không vô tình kéo theo các tính năng chưa kiểm thử của `v2.5.0`. Sau khi xác minh, gắn tag `v2.4.1` và phát hành, bắt buộc phải merge/cherry-pick ngược về nhánh chính để lỗi không tái diễn ở bản `v2.5.0`.',
    theory:
      'Quy trình Hotfix chuẩn: tách từ release tag -> sửa tối thiểu & kiểm thử chặt -> tăng PATCH + `versionCode` -> phát hành -> merge ngược về nhánh chính tránh lỗi hồi quy.',
    examTip:
      'Hotfix luôn đi từ release tag (không kéo code dở dang của sprint mới) và NHỚ bước cuối: merge ngược lại nhánh chính để không bị lặp lại bug ở bản sau.',
  },
  {
    id: 'MAD-RELEASE-22',
    topicId: 'MAD-RELEASE',
    difficulty: 'medium',
    keywords: ['Debug Build', 'Release Build', 'APK'],
    question:
      'Quan sát cấu hình `debug` buildType trong `build.gradle.kts` bên dưới. Việc thiết lập `applicationIdSuffix = ".debug"` cùng sử dụng `BuildConfig.DEBUG` trong mã nguồn giúp giải quyết hai bài toán thực tế nào?',
    codeSnippet: `buildTypes {
    debug {
        applicationIdSuffix = ".debug"
        versionNameSuffix = "-debug"
        isDebuggable = true
    }
}
// Trong mã nguồn:
val logLevel = if (BuildConfig.DEBUG) {
    HttpLoggingInterceptor.Level.BODY
} else {
    HttpLoggingInterceptor.Level.NONE
}`,
    options: [
      'Tự động thay đổi tên gói trên Google Play Store sang đuôi `.debug` cho mọi người dùng cuối để dễ nhận diện.',
      'Cho phép cài đặt song song bản Debug và bản Release trên cùng một thiết bị Android mà không ghi đè nhau, đồng thời đảm bảo log chi tiết HTTP Body chỉ bật ở Debug Build và bị tắt ở Release Build.',
      'Mã hóa hoàn toàn toàn bộ bảng cơ sở dữ liệu Room khi chạy trên bản Debug và xóa sạch dữ liệu khi chạy bản Release.',
      'Cho phép cài đặt tệp `.apk` Debug lên thiết bị iOS mà không cần qua Xcode hay TestFlight.',
    ],
    correctIndex: 1,
    explanation:
      'Android định danh ứng dụng duy nhất theo `applicationId`. Thêm `applicationIdSuffix = ".debug"` khiến bản Debug có ID khác bản Release, nhờ đó lập trình viên và QA có thể cài cả hai bản song song trên một điện thoại để đối chiếu. Đồng thời, kiểm tra `BuildConfig.DEBUG` đảm bảo `HttpLoggingInterceptor.Level.BODY` (có thể chứa token/dữ liệu người dùng) không bao giờ rò rỉ ra Logcat trên Release Build.',
    theory:
      'Phân tách `applicationIdSuffix` và hành vi theo `BuildConfig.DEBUG` giúp cài đặt song song nhiều môi trường trên cùng thiết bị và ngăn rò rỉ log nhạy cảm ở bản phát hành.',
    examTip:
      '`applicationIdSuffix = ".debug"` -> cài song song Debug & Release trên 1 máy; `BuildConfig.DEBUG` -> tắt log nhạy cảm (HTTP body, token) ở Release Build.',
  },
  {
    id: 'MAD-RELEASE-23',
    topicId: 'MAD-RELEASE',
    difficulty: 'medium',
    keywords: ['Monitoring', 'Crashlytics'],
    question:
      'Ngoài việc theo dõi Crash Rate và ANR Rate, vì sao Production Monitoring hiện đại (như Firebase Performance Monitoring / Telemetry) còn đo thêm các chỉ số như App Startup Latency (Cold Start), Frozen Frames và độ trễ API?',
    options: [
      'Vì ứng dụng có thể đạt 99.9% Crash-Free nhưng vẫn gây trải nghiệm tệ (khởi động chậm, cuộn giật khung hình, màn hình chờ lâu) làm người dùng rời bỏ mà Crash Report đơn thuần không thể phản ánh.',
      'Vì hệ điều hành Android yêu cầu mọi ứng dụng phải gửi tọa độ GPS mỗi giây về máy chủ đo hiệu năng mới được hiển thị trên Google Play.',
      'Vì các chỉ số hiệu năng này dùng để thay thế hoàn toàn chức năng thu thập stack trace của Firebase Crashlytics.',
      'Vì đo Frozen Frames giúp trình biên dịch tự động viết lại thuật toán sắp xếp dữ liệu trên máy người dùng.',
    ],
    correctIndex: 0,
    explanation:
      'Một ứng dụng không crash vẫn có thể mất người dùng nếu Cold Start mất 6 giây, danh sách bị giật nặng (Frozen Frames > 700ms) hoặc màn hình thanh toán tải API mất 10 giây. Kết hợp Crash Monitoring với Performance Telemetry (startup time, jank/frozen frames, network latency) mang lại bức tranh toàn diện về chất lượng trải nghiệm thực tế.',
    theory:
      'Production Monitoring toàn diện bao gồm cả độ ổn định (Stability: Crash, ANR) lẫn hiệu năng (Performance: Cold/Warm Start, Frame rendering, Network latency).',
    examTip:
      'Đừng nhầm "ít crash = UX tốt" — Production Monitoring chuẩn luôn gồm Stability (Crash/ANR) + Performance (Startup, Frozen Frames, Network latency).',
  },
  {
    id: 'MAD-RELEASE-24',
    topicId: 'MAD-RELEASE',
    difficulty: 'hard',
    keywords: ['Keystore', 'Signing', 'Google Play'],
    question:
      'Một ứng dụng Android cũ đã phát hành lên Google Play từ nhiều năm trước nhưng KHÔNG bật Play App Signing. Không may ổ cứng chứa tệp Release Keystore duy nhất bị hỏng hoàn toàn và không có bản sao lưu. Hậu quả nghiêm trọng nhất là gì?',
    options: [
      'Google Play sẽ tự động giải mã tệp APK cũ để trích xuất lại khóa riêng tư (private key) và gửi qua email cho chủ tài khoản.',
      'Đội ngũ chỉ cần tạo một tệp Keystore mới cùng tên mật khẩu cũ là có thể tiếp tục đẩy bản cập nhật ghi đè lên ứng dụng hiện tại.',
      'Người dùng hiện tại vẫn tự động nhận bản cập nhật bình thường miễn là lập trình viên tăng `versionCode` lên thêm 10 đơn vị.',
      'Không thể ký bất kỳ bản cập nhật nào tương thích với ứng dụng hiện tại; đội ngũ buộc phải phát hành một ứng dụng mới với `applicationId` khác và mất toàn bộ cơ sở người dùng, lượt đánh giá cũng như thứ hạng cũ.',
    ],
    correctIndex: 3,
    explanation:
      'Khóa mật mã bất đối xứng không thể khôi phục từ khóa công khai hay từ APK đã phát hành, và tạo Keystore mới dù trùng mật khẩu vẫn sinh ra cặp khóa hoàn toàn khác. Khi không có Play App Signing, mất Release Keystore đồng nghĩa mất vĩnh viễn khả năng cập nhật `applicationId` đó — phải đăng ứng dụng hoàn toàn mới và dẫn người dùng cũ chuyển đổi thủ công.',
    theory:
      'Không thể tái tạo khóa riêng tư của Keystore đã mất; do đó bắt buộc phải bật Play App Signing (để Google bảo vệ App Signing Key) đồng thời sao lưu Upload Key an toàn trong hệ thống quản lý bí mật.',
    examTip:
      'Mất Release Keystore (không bật Play App Signing) = "chết" khả năng cập nhật app cũ, buộc tạo `applicationId` mới; bật Play App Signing mới xin reset Upload Key được.',
  },
  {
    id: 'MAD-RELEASE-25',
    topicId: 'MAD-RELEASE',
    difficulty: 'hard',
    keywords: ['Release Build', 'Debug Build', 'Crash Report'],
    question:
      'Ứng dụng Android gọi REST API và parse JSON bằng Gson chạy hoàn hảo trên Debug Build và vượt qua toàn bộ Unit Test, nhưng ngay khi cài Release Build có bật R8 thì gặp crash `NullPointerException` do các trường trong lớp DTO bị null. Quan sát lớp DTO và tệp `proguard-rules.pro` bên dưới, nguyên nhân gốc rễ và hướng xử lý chuẩn là gì?',
    codeSnippet: `// UserDto.kt (không có @SerializedName, dùng Gson reflection)
data class UserDto(val fullName: String, val avatarUrl: String)

// proguard-rules.pro hiện tại đang trống`,
    options: [
      'Do Gson không tương thích với Android Release Build; bắt buộc phải chuyển toàn bộ dữ liệu sang lưu trữ dạng tệp văn bản CSV.',
      'Do R8 đã làm rối (đổi tên) các thuộc tính của `UserDto` thành `a`, `b` nên Gson dùng reflection không khớp được với khóa JSON; cần dùng `@SerializedName` (hoặc `@Keep` / khai báo `-keep` rule trong `proguard-rules.pro`, hoặc dùng serializer sinh mã lúc biên dịch như Kotlinx Serialization/Moshi codegen).',
      'Do `isDebuggable = false` làm hệ điều hành chặn mọi kết nối HTTPS trả về định dạng JSON.',
      'Do thiếu quyền `INTERNET` trong Debug Build nhưng lại bị dư quyền `INTERNET` trong Release Build.',
    ],
    correctIndex: 1,
    explanation:
      'Trên Debug Build, R8 không chạy nên tên trường `fullName`, `avatarUrl` giữ nguyên để Gson reflection ánh xạ đúng với JSON. Trên Release Build có bật `isMinifyEnabled = true`, R8 đổi tên trường thành `a`, `b`, khiến Gson không tìm thấy khóa khớp và gán `null` (phá vỡ non-null của Kotlin gây NPE). Khắc phục bằng `@SerializedName`, thêm `-keep` rule trong `proguard-rules.pro`, hoặc chuyển sang Kotlinx Serialization/Moshi codegen và luôn smoke-test trên Release Build.',
    theory:
      'Mã sử dụng Reflection (như Gson mặc định) rất dễ gặp lỗi sau khi bật R8 obfuscation trên Release Build nếu thiếu annotation giữ tên trường hoặc `-keep` rules trong `proguard-rules.pro`.',
    examTip:
      'Gặp kịch bản "Debug chạy ngon, Release bật R8 bị crash JSON/Reflection" -> 99% là thiếu `@SerializedName` hoặc thiếu `-keep` rule trong `proguard-rules.pro`.',
  },
  {
    id: 'MAD-RELEASE-26',
    topicId: 'MAD-RELEASE',
    difficulty: 'hard',
    keywords: ['Hotfix', 'Monitoring', 'Crashlytics', 'Google Play'],
    question:
      'Đội ngũ vừa phát hành phiên bản `v3.2.0` (`versionCode = 120`) với Staged Rollout 10% trên Google Play. Sau 2 giờ, cảnh báo Monitoring báo Crash-Free Users Rate tụt từ 99.7% xuống 91.5% do một lỗi crash nghiêm trọng trên Android 14 xuất hiện trong Crashlytics. Chuỗi hành động ứng phó sự cố chuẩn xác nhất là gì?',
    options: [
      'Đẩy nhanh Staged Rollout từ 10% lên 100% để thu thập thêm thật nhiều Crash Report rồi mới phân tích vào tuần sau.',
      'Chỉnh sửa tệp AAB cũ và tải lại lên Google Play với cùng `versionCode = 120` để ghi đè lên máy của nhóm 10% người dùng.',
      'Lập tức tạm dừng (Halt) bản Staged Rollout 10% trên Google Play để chặn lan rộng; phân tích Crash Report đã giải mã từ Crashlytics để xác định nguyên nhân; tạo nhánh Hotfix `v3.2.1` với `versionCode = 121`, kiểm thử xác minh rồi phát hành thay thế theo Staged Rollout mới.',
      'Gỡ bỏ hoàn toàn ứng dụng khỏi Google Play (Unpublish) và yêu cầu tất cả người dùng hiện tại gỡ cài đặt ứng dụng khỏi điện thoại.',
    ],
    correctIndex: 2,
    explanation:
      'Ưu tiên hàng đầu khi phát hiện sự cố đang lan rộng là ngăn chặn thiệt hại thêm bằng cách Halt Staged Rollout ngay lập tức (90% người dùng còn lại không nhận bản lỗi). Tiếp theo là khoanh vùng nguyên nhân qua Crashlytics, tạo Hotfix sạch với `versionCode` mới cao hơn (`121` — vì store không cho hạ cấp hay ghi đè cùng `versionCode`), kiểm thử kỹ trên Android 14 rồi phát hành từng phần trở lại.',
    theory:
      'Quy trình ứng phó sự cố phát hành (Incident Response): Ngăn chặn lan rộng (Halt rollout) -> Chẩn đoán (Crashlytics/Logs) -> Khắc phục tối thiểu (Hotfix + bump `versionCode`) -> Xác minh & Rollout có kiểm soát.',
    examTip:
      'Gặp sự cố lúc Staged Rollout -> hành động ĐẦU TIÊN luôn là Halt/Pause Rollout để bảo vệ phần trăm người dùng còn lại, sau đó mới phát hành Hotfix có `versionCode` cao hơn.',
  },
  {
    id: 'MAD-RELEASE-27',
    topicId: 'MAD-RELEASE',
    difficulty: 'hard',
    keywords: ['Hotfix', 'App Store', 'Google Play', 'Versioning'],
    question:
      'Khi một lỗi nghiêm trọng đã phát hành tới 100% người dùng trên cả Google Play và App Store, điểm khác biệt thực tế quan trọng nào đội ngũ phát hành phải nắm rõ khi đẩy bản Hotfix khẩn cấp?',
    options: [
      'Cả hai kho ứng dụng đều không cho phép hạ cấp tự động về bản cũ đã phát hành; buộc phải tạo bản Hotfix có `versionCode`/`CFBundleVersion` cao hơn, trong đó trên App Store có thể gửi yêu cầu duyệt khẩn cấp (Expedited App Review) để rút ngắn thời gian chờ xét duyệt.',
      'Google Play bắt buộc phải chờ tối thiểu 14 ngày kiểm duyệt cho mọi bản Hotfix, còn App Store cho phép bỏ qua hoàn toàn App Review nếu đổi tên tệp thành `hotfix.ipa`.',
      'App Store cho phép máy chủ tự động xóa bản mới trên máy người dùng và cài lùi về phiên bản `CFBundleVersion` cũ hơn trong vòng 5 phút.',
      'Chỉ cần đổi `versionName` trên Google Play mà không cần tăng `versionCode`, còn trên App Store phải giữ nguyên cả `CFBundleShortVersionString` lẫn `CFBundleVersion`.',
    ],
    correctIndex: 0,
    explanation:
      'Khác với ứng dụng web có thể rollback tức thì trên server, ứng dụng di động đã cài lên máy người dùng không thể tự động downgrade về `versionCode`/`CFBundleVersion` thấp hơn (roll-forward only). Đội ngũ phải đóng gói bản Hotfix với build/version cao hơn; trên App Store có cơ chế Expedited App Review dành riêng cho sửa lỗi crash/bảo mật nghiêm trọng để được ưu tiên duyệt nhanh.',
    theory:
      'Phát hành di động tuân theo nguyên lý Roll-Forward (chỉ tiến lên bản mới có version/build cao hơn, không thể ép thiết bị người dùng tự hạ cấp), kết hợp Feature Flag hoặc Expedited Review để giảm thời gian khắc phục.',
    examTip:
      'Mobile release là "Roll-Forward" (không rollback phiên bản đã cài xuống số thấp hơn được); trên iOS nhớ cơ chế "Expedited App Review" cho Hotfix khẩn.',
  },
  {
    id: 'MAD-RELEASE-28',
    topicId: 'MAD-RELEASE',
    difficulty: 'hard',
    keywords: ['AAB', 'APK', 'Release Build'],
    question:
      'Trước khi tải tệp `.aab` Release Build lên Google Play, kỹ sư muốn kiểm thử cục bộ chính xác các tệp Split APKs sẽ được sinh ra cho một thiết bị cụ thể (nhằm bắt lỗi thiếu thư viện native ABI hoặc tài nguyên ngôn ngữ). Công cụ chính thức nào của Google dùng cho mục đích này?',
    options: [
      '`adb logcat` dùng để chuyển đổi tệp `.aab` thành tệp `.ipa` chạy trên máy ảo.',
      '`lint` dùng để tự động đẩy trực tiếp tệp `.aab` vào thư mục `/system/app` của thiết bị.',
      '`proguard-retrace` dùng để biên dịch mã nguồn Kotlin thành tệp `.aab` mà không cần Gradle.',
      '`bundletool` (với lệnh `build-apks` và `install-apks`) dùng để sinh tập APK phân mảnh (`.apks`) từ `.aab` và cài đặt đúng phần tương thích với thiết bị kết nối.',
    ],
    correctIndex: 3,
    explanation:
      '`bundletool` chính là công cụ lõi mà Google Play sử dụng ở phía sau để biến `.aab` thành các Split APKs theo cấu hình thiết bị. Bằng cách chạy `bundletool build-apks` (có thể kèm `--connected-device`) và `bundletool install-apks`, kỹ sư mô phỏng gần như chính xác hành vi cài đặt từ Google Play ngay trên máy phát triển hoặc CI trước khi phát hành.',
    theory:
      '`bundletool` là công cụ dòng lệnh chính thức để kiểm chứng gói Android App Bundle (AAB) cục bộ bằng cách tạo và cài đặt Split APKs giống cơ chế Dynamic Delivery của Google Play.',
    examTip:
      'Thấy câu hỏi về kiểm thử cục bộ tệp `.aab` / sinh Split APKs từ AAB -> chọn ngay `bundletool`.',
  },
  {
    id: 'MAD-RELEASE-29',
    topicId: 'MAD-RELEASE',
    difficulty: 'hard',
    keywords: ['Signing', 'Keystore', 'Release Build'],
    question:
      'Khi thiết lập CI/CD pipeline (ví dụ GitHub Actions) tự động ký (Signing) Release Build Android bằng Upload Keystore, giải pháp kỹ thuật nào đảm bảo cân bằng tốt nhất giữa tự động hóa và bảo mật?',
    options: [
      'Đổi tên tệp `.jks` thành `logo.png`, commit vào nhánh `main` và ghi trực tiếp mật khẩu Keystore vào tệp `README.md` để mọi thành viên đều chạy được.',
      'Lưu tệp Keystore (mã hóa Base64) cùng các mật khẩu/alias dưới dạng Encrypted Secrets trên hệ thống CI có phân quyền hạn chế theo môi trường release, giải mã ra tệp tạm trong lúc chạy job ký và xóa sạch ngay sau khi hoàn tất.',
      'Gửi tệp Keystore qua nhóm chat công khai của công ty mỗi khi cần chạy pipeline CI để người trực release tải thủ công lên runner.',
      'Tắt bước Signing trên CI và yêu cầu Google Play chấp nhận tệp `.aab` chưa ký để tránh phải quản lý Keystore.',
    ],
    correctIndex: 1,
    explanation:
      'Quy trình Signing an toàn trên CI lưu trữ tệp Keystore dạng chuỗi Base64 và mật khẩu/alias trong CI Encrypted Secrets (hoặc Cloud KMS/Secret Manager), giới hạn chỉ chạy trên nhánh/môi trường release được bảo vệ (protected environment có bước phê duyệt), giải mã thành tệp tạm trên ephemeral runner và xóa/dọn sạch sau bước ký mà không bao giờ in giá trị bí mật ra log.',
    theory:
      'CI/CD Signing bảo mật kết hợp Secret Store được mã hóa, kiểm soát truy cập theo môi trường (Environment Protection) và vòng đời tệp khóa ngắn hạn (ephemeral) không lưu vết trong Git hay build logs.',
    examTip:
      'Mẫu chuẩn ký trên CI: Base64 keystore + passwords trong CI Secrets/Vault -> decode tạm lúc build release -> cleanup ngay sau job, không bao giờ in ra log.',
  },
  {
    id: 'MAD-RELEASE-30',
    topicId: 'MAD-RELEASE',
    difficulty: 'hard',
    keywords: ['Monitoring', 'Crashlytics', 'Crash Report', 'Versioning'],
    question:
      'Một ứng dụng có 500.000 người dùng hoạt động mỗi ngày. Nhóm kỹ thuật cấu hình cảnh báo gửi tin nhắn Slack cho MỌI sự kiện crash đơn lẻ xảy ra, khiến kênh thông báo nhận hàng trăm tin mỗi giờ và dần bị cả đội bỏ qua (Alert Fatigue). Chiến lược thiết lập cảnh báo Production Monitoring nào hiệu quả hơn nhiều?',
    options: [
      'Tắt hoàn toàn Firebase Crashlytics để kênh Slack yên tĩnh và chỉ kiểm tra lỗi khi có người dùng đánh giá 1 sao trên cửa hàng.',
      'Gửi thêm email cho toàn bộ công ty mỗi khi có 1 lỗi Non-Fatal xảy ra để tăng mức độ chú ý của mọi người.',
      'Thiết lập cảnh báo theo ngưỡng tác động và tốc độ tăng đột biến (velocity alert, lỗi mới xuất hiện ở phiên bản mới phát hành, hoặc khi Crash-Free Users Rate giảm dưới ngưỡng SLO như 99.5%) gắn kèm tag phiên bản để ưu tiên xử lý các vấn đề có tác động lớn.',
      'Chỉ bật cảnh báo trên bản Debug Build của lập trình viên và bỏ qua hoàn toàn dữ liệu Crash Report từ bản Production.',
    ],
    correctIndex: 2,
    explanation:
      'Ở quy mô hàng trăm nghìn người dùng, luôn tồn tại các crash rải rác do thiết bị bị root, thiếu bộ nhớ cục bộ hoặc bản ROM tùy biến lỗi. Alert trên từng sự kiện đơn lẻ tạo ra Alert Fatigue làm che khuất sự cố thật. Chiến lược chuẩn là định nghĩa ngưỡng SLO (ví dụ Crash-Free < 99.5%), Velocity Alert (tốc độ lỗi tăng đột biến) và cảnh báo Regression Issue mới theo `versionName`/`versionCode` vừa phát hành.',
    theory:
      'Alerting hiệu quả trong Production Monitoring phải hành động được (actionable): kích hoạt theo ngưỡng SLO, tốc độ tăng đột biến (velocity) và sự xuất hiện lỗi mới theo phiên bản phát hành nhằm tránh Alert Fatigue.',
    examTip:
      'Tránh Alert Fatigue: không alert theo từng crash đơn lẻ ở quy mô lớn — hãy dùng Velocity Alert, New/Regressed Issue theo phiên bản và ngưỡng Crash-Free SLO.',
  },
];
