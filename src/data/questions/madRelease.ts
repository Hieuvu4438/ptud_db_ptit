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
      'Debug Build tự động bật R8 rút gọn mã để chạy nhanh trên Emulator, còn Release Build giữ nguyên tên lớp gốc để dễ theo dõi Crashlytics.',
      'Debug Build bật gỡ lỗi, giữ đầy đủ ký hiệu và ký bằng debug key tự sinh; còn Release Build tắt gỡ lỗi, tối ưu mã bằng R8 và ký khóa phát hành.',
      'Debug Build chỉ đóng gói thư viện ABI x86 cho máy ảo nên không cài được máy thật, còn Release Build đóng gói đủ mọi ABI nhưng không cần ký số.',
      'Debug Build và Release Build dùng chung một bộ cấu hình biên dịch, chỉ khác nhau ở biến môi trường trỏ tới máy chủ staging hay production.',
    ],
    correctIndex: 1,
    hint: 'So sánh mục tiêu của hai biến thể bản dựng: một bên ưu tiên tốc độ phát triển và gỡ lỗi, bên còn lại ưu tiên bảo mật, tối ưu và phát hành.',
    explanation:
      'Debug Build bật `isDebuggable = true`, giữ nguyên ký hiệu/log và ký tự động bằng debug keystore để tăng tốc vòng lặp phát triển. Ngược lại, Release Build tắt gỡ lỗi, bật tối ưu/làm rối mã nguồn (R8) và ký bằng khóa phát hành hợp lệ. Release Build vẫn đọc được Crashlytics nhờ tệp mapping chứ không tắt R8, và Debug Build hoàn toàn cài được trên thiết bị thật qua USB.',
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
      'APK không thể ký bằng khóa phát hành chuẩn của Google Play mà chỉ được phép dùng cho kênh kiểm thử nội bộ bằng debug keystore.',
      'APK chỉ đóng gói được một kiến trúc CPU duy nhất cho mỗi tệp nên buộc thiết bị Android phải dịch lại mã native lúc cài đặt lần đầu.',
      'APK không hỗ trợ cơ chế nén tài nguyên hoặc làm rối mã bằng R8 nên dung lượng thực tế luôn giữ nguyên kích thước của mã nguồn gốc.',
      'APK cài trực tiếp được lên Android, nhưng Universal APK phải gộp đủ mọi ABI và tài nguyên nên làm tăng dung lượng tải.',
    ],
    correctIndex: 3,
    hint: 'Một tệp Universal APK duy nhất muốn chạy được trên mọi máy Android sẽ phải mang theo toàn bộ thư viện CPU và ngôn ngữ nào?',
    explanation:
      'APK là tệp đóng gói chuẩn có thể cài trực tiếp lên thiết bị Android (sideload hoặc phát hành ngoài store). Hạn chế lớn nhất của Universal/Fat APK là phải chứa trọn bộ thư viện native cho mọi ABI (arm64-v8a, armeabi-v7a, x86_64), mọi mật độ màn hình và mọi gói ngôn ngữ, khiến người dùng tải thừa nhiều thành phần không dùng tới. APK vẫn hỗ trợ đầy đủ ký số release và tối ưu R8.',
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
      'AAB là định dạng xuất bản giúp Google Play sinh Split APK tối ưu đúng ABI, mật độ màn hình và ngôn ngữ của từng thiết bị, giảm dung lượng tải.',
      'AAB cho phép người dùng cài trực tiếp bằng cách mở tệp trên trình quản lý tệp Android nhanh hơn và ít tốn bộ nhớ tạm hơn tệp APK truyền thống.',
      'AAB tự động biên dịch mã nguồn sang tệp thực thi đa nền tảng để chia sẻ cùng một gói phát hành giữa Google Play và Apple App Store.',
      'AAB loại bỏ hoàn toàn bước ký số Release Keystore ở phía lập trình viên vì Google Play chỉ kiểm tra định danh gói qua tệp cấu hình manifest.',
    ],
    correctIndex: 0,
    hint: 'Khi nộp AAB lên Google Play, ai sẽ chịu trách nhiệm tách nhỏ gói ứng dụng sao cho khớp chính xác với từng dòng điện thoại tải về?',
    explanation:
      'AAB (Android App Bundle) là định dạng xuất bản (publishing format), không cài trực tiếp lên điện thoại như APK. Nhờ Dynamic Delivery và Play App Signing, Google Play tự động sinh Split APKs chỉ chứa mã ABI, ảnh density và ngôn ngữ phù hợp từng thiết bị, thường giảm 15%–35% dung lượng tải. AAB chỉ dành cho Android và vẫn bắt buộc ký bằng Upload Key trước khi tải lên.',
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
      'Tệp hồ sơ cấu hình nhị phân chứa danh sách UDID thiết bị kiểm thử và các quyền năng (entitlements) cấp phép bởi Apple Developer Portal.',
      'Tệp lưu trữ bảng ánh xạ ký hiệu gỡ lỗi (debug symbols) dùng để giải mã stack trace khi ứng dụng iOS gặp crash trên môi trường sản xuất.',
      'Gói ứng dụng iOS đã biên dịch và ký số (chứa bundle `.app`, tài nguyên và chữ ký) để phân phối qua App Store, TestFlight hoặc Ad-Hoc.',
      'Gói xuất bản trung gian chưa được ký số dùng để Xcode tải mã nguồn Swift lên App Store Connect cho máy chủ Apple tự biên dịch lại.',
    ],
    correctIndex: 2,
    hint: 'Đối chiếu `.ipa` trên iOS với gói đóng gói sau bước Archive & Export trong Xcode: nó chứa bản thực thi đã ký hay chỉ là tệp cấu hình/symbol?',
    explanation:
      'IPA (iOS App Store Package) là gói lưu trữ ứng dụng iOS hoàn chỉnh sau bước Archive & Export trong Xcode, thực chất là tệp nén chứa thư mục `Payload/*.app`, tài nguyên, `Info.plist`, chữ ký số và Provisioning Profile để phân phối lên App Store, TestFlight hoặc Ad-Hoc. Tệp danh sách UDID/entitlements là `.mobileprovision`, còn tệp giải mã stack trace là `dSYM`.',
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
      '`versionCode` là chuỗi phiên bản hiển thị cho người dùng trên Google Play, còn `versionName` là số nguyên tăng dần để hệ điều hành kiểm tra nâng cấp.',
      '`versionCode` chỉ cần thay đổi khi nâng cấp phiên bản lớn (MAJOR), còn `versionName` phải tăng sau mọi lần biên dịch bản dựng thử nghiệm nội bộ.',
      'Cả `versionCode` và `versionName` đều có thể giữ nguyên khi phát hành bản vá lỗi nhỏ miễn là tệp AAB đã được ký bằng Upload Key hợp lệ.',
      '`versionCode` là số nguyên dương tăng nghiêm ngặt để OS và Google Play nhận diện bản mới hơn; còn `versionName` là chuỗi hiển thị cho người dùng.',
    ],
    correctIndex: 3,
    hint: 'Một trường phục vụ hệ điều hành/Google Play so sánh bản mới hay cũ (bắt buộc tăng), còn trường kia là nhãn đọc được cho người dùng.',
    explanation:
      'Hệ điều hành Android và Google Play chỉ dựa vào `versionCode` (số nguyên dương tăng nghiêm ngặt qua mỗi lần phát hành) để xác định bản cập nhật mới hơn và chặn downgrade. Trong khi đó, `versionName` (như `"2.4.1"`) là chuỗi văn bản theo Semantic Versioning hiển thị cho người dùng. Tráo đổi hai vai trò này hoặc giữ nguyên `versionCode` khi nộp bản mới đều sẽ bị Google Play từ chối.',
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
      'Mã hóa đường truyền mạng TLS giữa ứng dụng di động với máy chủ REST API để ngăn chặn tấn công nghe lén dữ liệu trên đường truyền.',
      'Xác thực danh tính tác giả, bảo đảm tính toàn vẹn gói cài đặt và xác minh tính liên tục giữa các bản cập nhật.',
      'Che giấu tên lớp, phương thức và chuỗi hằng trong tệp DEX nhằm ngăn kẻ xấu dịch ngược mã nguồn ứng dụng sau khi giải nén APK.',
      'Mã hóa toàn bộ cơ sở dữ liệu SQLite cục bộ và SharedPreferences trên thiết bị người dùng bằng khóa bất đối xứng của nhà phát triển.',
    ],
    correctIndex: 1,
    hint: 'Chữ ký số trong mật mã học giải quyết bài toán xác thực nguồn gốc và chống chỉnh sửa gói tin, khác với mã hóa dữ liệu hay làm rối mã.',
    explanation:
      'App Signing dùng mật mã bất đối xứng để thiết lập chuỗi tin cậy: xác thực danh tính nhà phát triển, bảo đảm gói cài đặt không bị can thiệp sau khi đóng gói và kiểm tra bản cập nhật mới đến từ đúng tác giả bản cũ. Bảo vệ đường truyền là vai trò của HTTPS/TLS, làm rối mã nguồn là vai trò của R8 obfuscation, còn mã hóa dữ liệu cục bộ dùng Android Keystore/SQLCipher.',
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
      'Nếu kho mã bị lộ hoặc nhân sự rời đi còn lịch sử Git, kẻ tấn công có thể ký bản giả mạo mang đúng danh tính ứng dụng hợp pháp.',
      'Git sẽ tự động nén và chuyển đổi mã hóa dòng cuối của tệp nhị phân `.jks` khiến chữ ký số sinh ra luôn không khớp với Google Play.',
      'Trình biên dịch Gradle cấm đặt tệp cấu hình ký nằm trong thư mục dự án và chỉ cho phép đọc khóa từ máy chủ CI từ xa.',
      'Chỉ nên tránh commit vào kho mã công khai; còn trong kho Git nội bộ riêng tư thì lưu Keystore giúp đồng bộ nhanh cho toàn nhóm.',
    ],
    correctIndex: 0,
    hint: 'Hãy nghĩ đến lịch sử Git bất biến và số lượng máy tính sao chép kho mã (kể cả repo nội bộ): điều gì xảy ra nếu private key rơi vào tay kẻ xấu?',
    explanation:
      'Release Keystore chứa khóa riêng tư đại diện cho danh tính ứng dụng. Ngay cả với kho Git riêng tư (private repo), khi đã commit thì tệp và mật khẩu tồn tại lâu dài trong lịch sử Git và nằm trên máy mọi lập trình viên/CI runner; nếu bị rò rỉ hoặc nhân sự nghỉ việc, kẻ xấu có thể ký bản cập nhật giả mạo. Khóa phải lưu trong Secret Manager/Vault riêng và đưa vào `.gitignore`.',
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
      'Tự động chạy lại các bài kiểm thử giao diện trên máy người dùng cuối và chặn cài đặt bản cập nhật nếu phát hiện ngoại lệ nghiêm trọng.',
      'Đo chi tiết thời gian khởi động lạnh (cold start), độ trễ từng truy vấn mạng REST và tỷ lệ khung hình bị giật trên từng dòng thiết bị.',
      'Thu thập Crash Report thời gian thực, gom nhóm lỗi theo stack trace, thống kê số người dùng ảnh hưởng và thông tin máy/OS để ưu tiên sửa.',
      'Cung cấp kênh phát hành bản vá khẩn cấp qua mạng (over-the-air) để cập nhật trực tiếp mã nhị phân Kotlin/Swift mà không cần qua cửa hàng.',
    ],
    correctIndex: 2,
    hint: 'Tập trung vào vai trò đặc trưng của Crashlytics sau khi phát hành: nó xử lý sự cố văng ứng dụng và phân loại mức độ ưu tiên ra sao?',
    explanation:
      'Firebase Crashlytics tự động thu thập báo cáo crash (và non-fatal) theo thời gian thực kèm stack trace, phiên bản ứng dụng, dòng máy và hệ điều hành, sau đó gom nhóm theo nguyên nhân gốc cùng số người dùng/phiên ảnh hưởng để đội ngũ ưu tiên sửa lỗi. Đo startup/network/frozen frames là vai trò của Firebase Performance Monitoring, còn Crashlytics không tự chặn cài đặt hay đẩy bản vá nhị phân OTA.',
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
    hint: 'Bắt đầu từ nhóm kiểm thử nội bộ nhỏ nhất, mở rộng dần sang danh sách mời kín, bản beta công khai và cuối cùng mới tới toàn bộ người dùng.',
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
      'Là dịch vụ đám mây tự động chạy bộ kiểm thử XCUITest trên hàng trăm mẫu iPhone vật lý để thay thế hoàn toàn bước kiểm thử thủ công.',
      'Là nền tảng beta chính thức của Apple để mời tester nội bộ và bên ngoài thử bản `.ipa` và gửi phản hồi trước khi lên App Store.',
      'Là kênh phân phối ứng dụng thương mại trực tiếp ngoài App Store cho phép người dùng cuối cài đặt lâu dài mà không cần qua App Review.',
      'Là công cụ tạo và gia hạn tự động Distribution Certificate cùng Provisioning Profile trên máy tính phát triển thay cho Xcode Signing.',
    ],
    correctIndex: 1,
    hint: 'TestFlight trên hệ sinh thái Apple tương đương với các kênh Internal/Closed/Open Testing trên Google Play — nó phục vụ giai đoạn nào trước khi ra mắt?',
    explanation:
      'TestFlight tích hợp trong App Store Connect để phân phối bản beta `.ipa` cho Internal Testers (thành viên nhóm, không cần chờ duyệt beta) và External Testers (tối đa 10.000 người, qua Beta App Review) nhằm phát hiện lỗi và nhận phản hồi trước khi nộp App Store chính thức. Bản dựng trên TestFlight chỉ có hạn dùng 90 ngày chứ không thay thế App Store, và TestFlight không phải Device Farm chạy XCUITest tự động hay công cụ quản lý Certificate.',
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
      'Bật R8 để xóa mã không dùng, tối ưu và làm rối tên ký hiệu, đồng thời loại bỏ tài nguyên không còn tham chiếu nhằm giảm dung lượng gói phát hành.',
      'Chỉ nén lại các tệp ảnh PNG/WebP và âm thanh trong thư mục `res` theo chuẩn không mất dữ liệu, còn mã bytecode Kotlin/Java vẫn giữ nguyên tên gốc.',
      'Tách tự động ứng dụng thành các Split APK theo kiến trúc CPU và mật độ màn hình, tương đương cơ chế Dynamic Delivery của định dạng AAB.',
      'Tắt hoàn toàn bước biên dịch mã nguồn tăng dần để giữ lại bảng ký hiệu đầy đủ cho trình gỡ lỗi gắn vào thiết bị khi kiểm thử bản phát hành.',
    ],
    correctIndex: 0,
    hint: 'Phân tách rõ tác dụng của hai cờ trong khối `release`: cờ `Minify` tác động lên mã nguồn qua R8, còn cờ `ShrinkResources` tác động lên thành phần nào?',
    explanation:
      'Trong Android Gradle Plugin, `isMinifyEnabled = true` kích hoạt R8 để thực hiện code shrinking (xóa mã chết), optimization và obfuscation (làm rối tên lớp, hàm, trường). Đi kèm `isShrinkResources = true`, hệ thống tiếp tục loại bỏ các tài nguyên (ảnh, layout, chuỗi) không còn được mã tham chiếu sau bước rút gọn, giúp giảm mạnh kích thước APK/AAB. Nó không thay thế Split APK/AAB và không giữ tên gốc cho debugger.',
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
    hint: 'Đối chiếu quy tắc `MAJOR.MINOR.PATCH` cho bản sửa lỗi tương thích ngược, đồng thời kiểm tra điều kiện tăng nghiêm ngặt của `versionCode`.',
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
      '`CFBundleShortVersionString` là số build tăng dần nội bộ cho từng lần tải lên TestFlight, còn `CFBundleVersion` là nhãn phiên bản hiển thị công khai trên App Store.',
      '`CFBundleShortVersionString` là định danh duy nhất của ứng dụng (Bundle ID) trên App Store Connect, còn `CFBundleVersion` là phiên bản tối thiểu của hệ điều hành iOS.',
      '`CFBundleShortVersionString` là phiên bản hiển thị cho người dùng (như `versionName`), còn `CFBundleVersion` là số build tăng dần nội bộ (như `versionCode`).',
      'Cả hai khóa đều phải giữ giá trị chuỗi giống hệt nhau trong mọi lần tải lên TestFlight thì hệ thống App Store Connect mới cho phép xử lý gói `.ipa`.',
    ],
    correctIndex: 2,
    hint: 'Hãy liên hệ hai khóa trong `Info.plist` với cặp `versionName` và `versionCode` trên Android: khóa nào là Marketing Version hiển thị cho người dùng?',
    explanation:
      'Trên iOS, `CFBundleShortVersionString` (Marketing Version, ví dụ `"1.5.0"`) là phiên bản người dùng nhìn thấy trên App Store, tương đương `versionName`. Còn `CFBundleVersion` (Build Number, ví dụ `"124"`) phân biệt các bản build tải lên trong cùng một phiên bản phát hành (tương đương `versionCode`) và phải tăng dần. Hai khóa này không cần giống nhau, và Bundle ID nằm ở khóa `CFBundleIdentifier`.',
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
      'Khi muốn kích hoạt cơ chế Play Dynamic Delivery và Play App Signing để Google Play tự động tối ưu dung lượng tải cho từng dòng máy.',
      'Khi cần gửi bản cài trực tiếp cho QA kiểm thử (sideload/Firebase App Distribution) hoặc phát hành qua kho ngoài Google Play.',
      'Khi ứng dụng cần hỗ trợ nhiều kiến trúc CPU 64-bit và 32-bit vì định dạng AAB chỉ đóng gói được một kiến trúc `arm64-v8a` duy nhất.',
      'Khi muốn nộp bản cập nhật khẩn cấp (Hotfix) lên kênh Production của Google Play mà không phải chờ quy trình kiểm duyệt bản dựng.',
    ],
    correctIndex: 1,
    hint: 'Nhớ rằng tệp `.aab` không thể chạm để cài trực tiếp trên điện thoại — vậy kênh phân phối nào ngoài Google Play vẫn cần gói cài đặt trực tiếp?',
    explanation:
      'Tệp `.aab` là định dạng xuất bản và không thể cài trực tiếp bằng thao tác mở tệp trên điện thoại Android. Vì thế đội ngũ vẫn cần xuất `.apk` khi chia sẻ nhanh cho QA sideload (qua Firebase App Distribution, Slack) hoặc phát hành qua website doanh nghiệp/kho ứng dụng bên thứ ba không hỗ trợ AAB. Ngược lại, AAB hỗ trợ đầy đủ đa ABI và là định dạng chuẩn cho cả Hotfix trên Google Play.',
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
      'App Signing Key do Google bảo vệ để ký APK gửi tới người dùng, còn Upload Key do nhà phát triển giữ để ký AAB khi nộp và có thể xin reset nếu mất.',
      'Upload Key do Google lưu giữ để ký bản phân phối tới người dùng cuối, còn App Signing Key do nhà phát triển giữ cục bộ và có thể đổi tự do mỗi bản.',
      'App Signing Key chỉ dùng cho kênh Production chính thức, còn Upload Key chỉ dùng để ký các bản Debug Build trên kênh Internal Testing của đội QA.',
      'Upload Key là khóa công khai nhúng vào tệp AAB để xác minh danh tính tác giả, còn App Signing Key là mật khẩu tài khoản Google Play Console.',
    ],
    correctIndex: 0,
    hint: 'Play App Signing tách làm hai lớp khóa để tránh thảm họa mất quyền cập nhật: Google giữ khóa nào, nhà phát triển giữ khóa nào và khóa nào reset được?',
    explanation:
      'Với Play App Signing, Google lưu giữ an toàn App Signing Key trong hạ tầng bảo mật cao để ký các Split APKs cuối cùng gửi tới người dùng; nhà phát triển giữ Upload Key để ký tệp AAB khi tải lên Play Console. Nếu mất hoặc nghi lộ Upload Key, chủ tài khoản có thể xác minh và yêu cầu Google reset Upload Key mà không mất khả năng cập nhật ứng dụng. Các lựa chọn khác đã đảo ngược hai loại khóa hoặc nhầm với debug key.',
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
      'Distribution Certificate quy định danh sách UDID thiết bị và dịch vụ Push Notification được dùng, còn Provisioning Profile xác thực danh tính tài khoản Apple Developer.',
      'Distribution Certificate chỉ cần thiết khi cài bản phát triển qua cáp USB trong Xcode, còn Provisioning Profile chỉ được sử dụng khi nộp bản chính thức lên App Store.',
      'Cả hai thành phần đều chỉ dùng để giải mã stack trace `dSYM` trên App Store Connect và không ảnh hưởng tới quyền chạy tệp `.ipa` trên thiết bị iOS thực tế.',
      'Distribution Certificate xác thực danh tính nhà phát triển với Apple, còn Provisioning Profile gắn chứng chỉ với App ID, entitlements và kênh phân phối.',
    ],
    correctIndex: 3,
    hint: 'Tách rõ hai câu hỏi của cơ chế ký iOS: thành phần nào trả lời "Ai là người ký?", và thành phần nào trả lời "Ứng dụng nào, quyền năng nào, chạy ở đâu?"',
    explanation:
      'Hệ sinh thái Apple kiểm soát việc chạy ứng dụng iOS bằng cặp thành phần: Distribution Certificate xác thực danh tính nhà phát triển/tổ chức với Apple, còn Provisioning Profile liên kết chứng chỉ đó với App ID (Bundle ID), các quyền năng (entitlements như Push Notification, Apple Pay) và phạm vi thiết bị/kênh phân phối (App Store, Ad-Hoc, Enterprise). Đảo vai trò hai thành phần hoặc nhầm với `dSYM` đều không chính xác.',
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
      'Do bật `isShrinkResources = true` làm xóa mất tệp tài nguyên chuỗi; cần tắt thu gọn tài nguyên để Crashlytics khôi phục tên lớp gốc.',
      'Do thiếu quy tắc `-keep` cho toàn bộ mã nguồn ứng dụng; cần tắt hẳn R8 trên Release Build để mọi stack trace giữ nguyên tên phương thức.',
      'Do R8 làm rối tên lớp/hàm mà chưa tải `mapping.txt` (hoặc `dSYM` trên iOS) lên Crashlytics; cần cấu hình CI/Gradle tự động upload tệp ánh xạ.',
      'Do đặt `isDebuggable = false` làm hệ điều hành ẩn số dòng mã nguồn; cần bật lại `isDebuggable = true` trên bản phát hành để xem tên hàm gốc.',
    ],
    correctIndex: 2,
    hint: 'Khi R8 đổi tên lớp và hàm thành `a.b.c.d`, trình biên dịch sinh ra tệp ánh xạ nào tương ứng với từng bản build để Crashlytics dịch ngược lại?',
    explanation:
      'Khi bật R8 obfuscation, tên lớp/hàm bị rút gọn thành `a.b.c.d` và Gradle sinh ra tệp `mapping.txt` riêng cho đúng bản build đó (tương tự `dSYM` trên iOS). Cần cấu hình Firebase Crashlytics Gradle Plugin hoặc CI tự động tải `mapping.txt` lên cho mỗi lần build để giải mã stack trace. Không được tắt R8 hay bật `isDebuggable = true` trên Release Build vì sẽ làm giảm bảo mật và tăng dung lượng gói.',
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
      'Thực hành tốt: đính kèm ngữ cảnh luồng nghiệp vụ và breadcrumb cho lỗi Non-Fatal giúp chẩn đoán nhanh mà không làm rò rỉ dữ liệu nhạy cảm (PII).',
      'Thực hành rủi ro vì gọi `recordException` sẽ chủ động đánh sập ứng dụng để buộc gửi báo cáo tức thì lên máy chủ Firebase ngay khi xảy ra lỗi.',
      'Thực hành chưa tối ưu vì nên đính kèm thêm email, số điện thoại và Access Token vào `setCustomKey` để bộ phận hỗ trợ tra cứu đúng tài khoản lỗi.',
      'Thực hành thừa vì SDK Firebase Crashlytics mặc định tự động chặn và gửi mọi ngoại lệ đã bị bắt trong khối `try-catch` kèm đầy đủ trạng thái biến.',
    ],
    correctIndex: 0,
    hint: 'Đánh giá hai điểm của đoạn mã: giá trị của custom keys và breadcrumb cho lỗi đã `catch`, và liệu dữ liệu ghi nhận có chứa PII nhạy cảm không.',
    explanation:
      'Ghi nhận Non-Fatal exception (`recordException`) kèm `setCustomKey` (bước thanh toán, cổng thanh toán) và `log` (breadcrumb) giúp phát hiện sớm các lỗi đã bị `catch` nhưng ảnh hưởng trải nghiệm, đồng thời tuân thủ quyền riêng tư khi không đưa PII (email, số điện thoại, mật khẩu, Access Token) vào báo cáo. Crashlytics không tự ghi ngoại lệ đã được `try-catch` và `recordException` không gây crash ứng dụng.',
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
      'Tổng dung lượng tệp AAB sau khi tối ưu R8 và số lượng quyền nhạy cảm khai báo trong tệp `AndroidManifest.xml`.',
      'Tỷ lệ Crash người dùng cảm nhận (User-perceived Crash Rate) và tỷ lệ ANR người dùng cảm nhận (User-perceived ANR Rate).',
      'Tỷ lệ bao phủ dòng mã (Line Code Coverage) của bộ Unit Test và thời gian trung bình để hoàn tất một chu trình CI.',
      'Điểm đánh giá trung bình của người dùng trên cửa hàng và tỷ lệ gỡ cài đặt ứng dụng trong 24 giờ đầu tiên sau khi tải.',
    ],
    correctIndex: 1,
    hint: 'Android Vitals gắn ngưỡng Bad Behavior với hai loại sự cố độ ổn định nghiêm trọng nhất mà người dùng gặp trực tiếp: văng ứng dụng và treo không phản hồi.',
    explanation:
      'Android Vitals đánh giá sức khỏe kỹ thuật cốt lõi thông qua hai chỉ số chịu ngưỡng Bad Behavior là User-perceived Crash Rate (ngưỡng tổng thể 1.09%) và User-perceived ANR Rate (ngưỡng tổng thể 0.47%). Vượt ngưỡng này có thể khiến Google Play hiển thị cảnh báo chất lượng thấp ngay trên trang ứng dụng và giảm đề xuất hiển thị. Dung lượng AAB, độ phủ test hay điểm sao không phải là hai chỉ số Bad Behavior cốt lõi của Android Vitals.',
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
      'Cho phép rút ngắn hoặc bỏ qua bước xét duyệt của Google Play và App Store vì bản cập nhật chỉ mới mở cho một nhóm nhỏ người dùng.',
      'Giúp kho ứng dụng tự động thu hồi và hạ cấp bản cài đặt về `versionCode` cũ trên máy người dùng nếu chỉ số Crash Rate vượt ngưỡng cho phép.',
      'Giảm tải băng thông máy chủ CDN của kho ứng dụng khi phát hành bản cập nhật có dung lượng lớn tới hàng triệu thiết bị di động cùng lúc.',
      'Giới hạn bán kính ảnh hưởng (blast radius) khi có lỗi ẩn giấu, giúp đội ngũ theo dõi Monitoring/Crashlytics và tạm dừng kịp thời trước khi mở 100%.',
    ],
    correctIndex: 3,
    hint: 'Nếu bản phát hành mới có lỗi nghiêm trọng chỉ lộ trên thiết bị thật, việc chỉ mở trước 5% giúp bạn kiểm soát thiệt hại và hành động ra sao?',
    explanation:
      'Một số lỗi chỉ phát sinh dưới sự đa dạng thiết bị và lưu lượng thực trên Production. Staged Rollout (Google Play cho chỉnh tỷ lệ linh hoạt) và Phased Release (App Store mở dần trong 7 ngày, cho phép Pause) thu nhỏ bán kính ảnh hưởng (blast radius) để nhóm theo dõi Crash-Free Users Rate và kịp thời Halt/Pause trước khi ảnh hưởng toàn bộ người dùng. Chiến lược này không miễn kiểm duyệt và cũng không tự hạ cấp ứng dụng đã cài.',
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
      'Tách nhánh `hotfix/2.4.1` từ đầu nhánh `develop`, dùng Feature Flag ẩn tạm các tính năng `v2.5.0` chưa hoàn thiện rồi đóng gói phát hành lên Production.',
      'Sửa lỗi trực tiếp trên nhánh `develop` và đẩy bản `v2.5.0` ra sớm hơn kế hoạch để vừa vá lỗi thanh toán vừa tránh công sức gộp nhánh về sau.',
      'Tách `hotfix/2.4.1` từ tag `v2.4.0`, vá tối thiểu và kiểm thử, tăng `2.4.1` cùng `versionCode` mới, phát hành rồi merge ngược nhánh chính.',
      'Tách nhánh `hotfix/2.4.1` từ tag `v2.4.0`, vá lỗi và phát hành xong thì xóa luôn nhánh hotfix mà không cần gộp ngược vì bản `v2.5.0` đã thay đổi nhiều.',
    ],
    correctIndex: 2,
    hint: 'Bản vá khẩn phải xuất phát từ đúng mốc mã đang chạy trên Production để không kéo code dở dang, và sau khi phát hành cần làm gì để lỗi không quay lại ở `v2.5.0`?',
    explanation:
      'Tách nhánh `hotfix/2.4.1` từ đúng Git tag `v2.4.0` bảo đảm bản phát hành chỉ chứa thay đổi sửa lỗi tối thiểu, không vô tình mang theo mã dang dở của `v2.5.0` (ngay cả khi bật Feature Flag vẫn tiềm ẩn rủi ro xung đột/thay đổi phụ thuộc). Sau khi tăng phiên bản lên `2.4.1` cùng `versionCode` mới và phát hành, bắt buộc phải merge/cherry-pick ngược vào nhánh phát triển chính để lỗi không tái diễn ở `v2.5.0`.',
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
      'Cho phép cài bản Debug và Release dùng chung một thư mục dữ liệu SQLite cục bộ, đồng thời tự động bật log HTTP trên cả hai bản dựng khi gắn cáp USB.',
      'Cho phép cài song song bản Debug và Release trên cùng thiết bị mà không ghi đè nhau, đồng thời chỉ bật log HTTP Body ở Debug và tắt ở Release.',
      'Tự động tách bản Debug thành ứng dụng riêng trên Google Play để QA tải từ cửa hàng, đồng thời mã hóa nội dung HTTP Body khi chạy ở chế độ Release.',
      'Giúp bản Debug bỏ qua bước kiểm tra chữ ký số của Android khi nâng cấp đè lên bản Release, đồng thời nén nhỏ dung lượng log gửi về Firebase Crashlytics.',
    ],
    correctIndex: 1,
    hint: 'Android phân biệt hai ứng dụng cài trên cùng máy dựa vào `applicationId`, còn kiểm tra `BuildConfig.DEBUG` quanh `HttpLoggingInterceptor` nhằm ngăn rủi ro gì?',
    explanation:
      'Android định danh duy nhất mỗi ứng dụng bằng `applicationId`. Thêm `applicationIdSuffix = ".debug"` tạo định danh tách biệt nên lập trình viên và QA có thể cài song song Debug và Release trên cùng một máy (mỗi bản có sandbox dữ liệu riêng) mà không ghi đè nhau. Đồng thời, kiểm tra `BuildConfig.DEBUG` đảm bảo `HttpLoggingInterceptor.Level.BODY` (có thể chứa token, mật khẩu, dữ liệu người dùng) chỉ chạy ở Debug và tắt hoàn toàn ở Release.',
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
      'Ứng dụng có thể đạt 99.9% Crash-Free nhưng vẫn khởi động chậm, cuộn giật hay tải API lâu khiến người dùng rời bỏ mà Crash Report không phản ánh.',
      'Chỉ số Cold Start và Frozen Frames là nguồn dữ liệu chính để tự động giải mã stack trace khi tệp `mapping.txt` chưa kịp tải lên Crashlytics.',
      'Google Play và App Store bắt buộc tích hợp SDK Firebase Performance Monitoring trong mã nguồn thì mới duyệt cho ứng dụng sử dụng Staged Rollout.',
      'Đo độ trễ API và Frozen Frames giúp thay thế hoàn toàn hệ thống giám sát crash vì mọi lỗi sập ứng dụng đều bắt nguồn từ độ trễ mạng.',
    ],
    correctIndex: 0,
    hint: 'Một ứng dụng không hề bị văng (Crash-Free rất cao) liệu có chắc chắn mang lại trải nghiệm mượt mà cho người dùng cuối hay không?',
    explanation:
      'Một ứng dụng có thể đạt 99.9% Crash-Free nhưng vẫn khiến người dùng rời bỏ nếu khởi động lạnh (Cold Start) kéo dài nhiều giây, giao diện cuộn giật nặng (Frozen Frames > 700ms) hoặc gọi API phản hồi chậm — những suy giảm trải nghiệm này không xuất hiện trong Crash Report. Kết hợp Stability (Crash/ANR) và Performance Telemetry mới cho góc nhìn toàn diện. Việc dùng SDK này không bắt buộc để Staged Rollout và không thay thế Crashlytics.',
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
      'Đội ngũ chỉ cần tạo tệp Keystore mới trùng đúng alias, mật khẩu và thông tin tổ chức để tiếp tục ký bản cập nhật đè lên ứng dụng cũ.',
      'Chủ tài khoản có thể gửi yêu cầu xác minh danh tính để Google Play cấp lại bản sao khóa riêng tư (private key) trích xuất từ bản APK gần nhất.',
      'Đội ngũ vẫn có thể phát hành bản cập nhật mới lên cùng trang ứng dụng cũ nếu tăng `versionCode` và chuyển sang định dạng AAB cùng Play App Signing.',
      'Không thể ký bản cập nhật nào tương thích nữa; buộc phải đăng ứng dụng mới với `applicationId` khác và mất toàn bộ người dùng, đánh giá, thứ hạng cũ.',
    ],
    correctIndex: 3,
    hint: 'Khóa riêng tư bất đối xứng có thể khôi phục từ APK đã phát hành hay tái tạo bằng mật khẩu cũ không khi chưa đăng ký Play App Signing?',
    explanation:
      'Không thể khôi phục khóa riêng tư (private key) từ khóa công khai hay tệp APK đã phát hành, và tạo Keystore mới dù trùng alias/mật khẩu vẫn sinh ra cặp khóa mật mã hoàn toàn khác. Khi chưa bật Play App Signing, mất Release Keystore đồng nghĩa mất vĩnh viễn quyền cập nhật `applicationId` đó — bắt buộc phải tạo ứng dụng mới với `applicationId` mới và mất toàn bộ cơ sở cài đặt, đánh giá lẫn thứ hạng cũ.',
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
      'Do `isShrinkResources = true` xóa nhầm các trường dữ liệu JSON không dùng trong XML; cần tắt thu gọn tài nguyên trong khối `release`.',
      'Do R8 làm rối tên thuộc tính `UserDto` khiến Gson reflection không khớp khóa JSON; cần thêm `@SerializedName`, `-keep` rule hoặc dùng codegen.',
      'Do Gson chỉ hoạt động với lớp Java có constructor rỗng khi chạy trên bản Release; cần chuyển toàn bộ `data class` sang Java POJO và tắt R8.',
      'Do `isDebuggable = false` làm hệ điều hành chặn quyền đọc luồng JSON từ HTTPS ở runtime; cần cấu hình lại Network Security Config cho Release.',
    ],
    correctIndex: 1,
    hint: 'Gson mặc định dựa vào tên thuộc tính lúc runtime (reflection) để ánh xạ JSON — điều gì xảy ra với tên `fullName`, `avatarUrl` khi R8 làm rối mã?',
    explanation:
      'Trên Debug Build, R8 không chạy nên tên trường `fullName`, `avatarUrl` giữ nguyên cho Gson reflection ánh xạ đúng JSON. Khi bật R8 ở Release Build, tên trường bị làm rối thành `a`, `b` nên Gson không khớp được khóa JSON và gán `null` (vi phạm non-null của Kotlin gây NPE). Giải pháp chuẩn là gắn `@SerializedName`, khai báo `-keep` rule trong `proguard-rules.pro`, hoặc chuyển sang bộ parse sinh mã lúc biên dịch (Kotlinx Serialization/Moshi codegen).',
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
      'Tăng Staged Rollout lên 25% để thu thập thêm mẫu Crash Report trên nhiều dòng máy Android 14 khác nhau nhằm tìm nguyên nhân gốc nhanh hơn.',
      'Tải lại tệp AAB đã sửa lỗi lên kênh Production với cùng `versionCode = 120` để Google Play ghi đè ngay lập tức bản lỗi trên 10% thiết bị hiện tại.',
      'Lập tức Halt Staged Rollout 10%, phân tích stack trace đã giải mã trên Crashlytics, tạo Hotfix `v3.2.1` (`versionCode = 121`) và rollout lại từng phần.',
      'Gỡ bỏ ứng dụng khỏi cửa hàng (Unpublish) và giảm `versionCode` về `119` để Google Play tự động hạ cấp ứng dụng trên nhóm 10% thiết bị đã cài.',
    ],
    correctIndex: 2,
    hint: 'Trong ứng phó sự cố phát hành, bước đầu tiên luôn là chặn lan rộng sang 90% người dùng còn lại; tiếp theo mới chẩn đoán và roll-forward bằng bản vá nào?',
    explanation:
      'Ưu tiên số một là chặn sự cố lan sang 90% người dùng còn lại bằng cách Halt Staged Rollout 10% ngay lập tức. Sau đó phân tích Crash Report đã de-obfuscate trên Crashlytics, tạo nhánh Hotfix `v3.2.1` với `versionCode = 121` (vì Google Play cấm dùng lại `120` hay hạ về `119`), kiểm thử xác minh trên Android 14 rồi mở Staged Rollout mới. Tăng tỷ lệ rollout hay Unpublish toàn bộ ứng dụng đều làm trầm trọng thêm thiệt hại.',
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
      'Cả hai store không cho hạ cấp tự động về bản cũ; buộc tạo Hotfix tăng `versionCode`/`CFBundleVersion`, riêng App Store có thể xin Expedited App Review.',
      'Google Play cho phép hạ cấp trực tiếp về `versionCode` trước đó bằng một nút Rollback trên Console, còn App Store buộc phải chờ chu kỳ duyệt 7 ngày cố định.',
      'App Store cho phép tải đè tệp `.ipa` mới với cùng `CFBundleVersion` trong trường hợp khẩn cấp, còn Google Play bắt buộc đổi cả `applicationId` khi phát hành Hotfix.',
      'Chỉ cần tăng `versionName` trên Google Play và `CFBundleShortVersionString` trên App Store là đủ để đẩy bản vá nhanh mà không cần tăng số build nội bộ.',
    ],
    correctIndex: 0,
    hint: 'Khác với web, ứng dụng di động đã cài có tự hạ cấp về bản cũ được không, và Apple có cơ chế gì để duyệt gấp bản vá lỗi nghiêm trọng?',
    explanation:
      'Ứng dụng di động tuân theo nguyên lý Roll-Forward: cả Google Play lẫn App Store đều không thể tự động hạ cấp bản đã cài trên thiết bị người dùng về số phiên bản thấp hơn. Đội ngũ bắt buộc phát hành Hotfix với `versionCode`/`CFBundleVersion` cao hơn (giữ nguyên `applicationId`). Trên App Store, với lỗi crash hoặc bảo mật nghiêm trọng, nhóm có thể gửi yêu cầu duyệt khẩn cấp (Expedited App Review) để rút ngắn thời gian chờ xét duyệt.',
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
      '`adb install-multiple` dùng để cài trực tiếp tệp `.aab` nguyên bản lên thiết bị Android đang kết nối qua cổng USB.',
      '`apksigner` dùng để tách tệp `.aab` thành các gói Split APK theo kiến trúc CPU và kiểm tra chữ ký số của từng mảnh.',
      '`retrace` dùng để giải nén tệp `.aab`, biên dịch lại tài nguyên ngôn ngữ và kiểm chứng cấu hình `proguard-rules.pro`.',
      '`bundletool` (với lệnh `build-apks` và `install-apks`) sinh tập `.apks` phân mảnh từ `.aab` và cài đúng phần tương thích lên thiết bị kết nối.',
    ],
    correctIndex: 3,
    hint: 'Google cung cấp một công cụ dòng lệnh chính thức đứng sau cơ chế chuyển đổi `.aab` thành Split APKs trên Google Play — tên của nó là gì?',
    explanation:
      '`bundletool` là công cụ dòng lệnh chính thức mà Google Play dùng ở phía sau để biến `.aab` thành Split APKs theo cấu hình thiết bị. Khi chạy `bundletool build-apks` (kèm `--connected-device`) và `bundletool install-apks`, kỹ sư kiểm thử cục bộ gần như y hệt quá trình cài từ Google Play. Trong khi đó `adb` không cài trực tiếp `.aab`, `apksigner` chỉ ký/xác minh APK, còn `retrace` dùng để giải mã stack trace R8.',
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
      'Commit tệp `.jks` vào một nhánh bảo vệ riêng trong kho Git nội bộ và chỉ truyền mật khẩu mở khóa qua biến môi trường không mã hóa trên runner.',
      'Lưu Keystore dạng Base64 và mật khẩu/alias trong CI Encrypted Secrets có phân quyền môi trường release, giải mã ra tệp tạm lúc ký rồi xóa sạch sau job.',
      'Lưu tệp Keystore cố định trên thư mục dùng chung của máy chủ build để mọi nhánh Pull Request đều có thể chạy thử tác vụ `assembleRelease` tự động.',
      'Bỏ bước ký số trên pipeline CI và chỉ xuất tệp `.aab` chưa ký để Google Play tự động gán chữ ký mặc định khi tải lên kênh Production.',
    ],
    correctIndex: 1,
    hint: 'Nghĩ về ba nguyên tắc của CI Secret Management: mã hóa khi lưu trữ (Encrypted Secrets), giới hạn quyền theo môi trường release và vòng đời tệp tạm (ephemeral).',
    explanation:
      'Mẫu ký Release Build an toàn trên CI lưu tệp Upload Keystore dạng Base64 cùng alias/mật khẩu trong Encrypted Secrets (hoặc Cloud KMS/Vault), bảo vệ bằng Protected Environment chỉ cho phép chạy trên nhánh/tag phát hành, giải mã thành tệp tạm trong lúc chạy job ký rồi xóa sạch ngay sau đó mà không in ra log. Commit `.jks` vào Git nội bộ hay để mọi PR chạm vào khóa đều tạo nguy cơ lộ khóa, còn Google Play không chấp nhận `.aab` chưa ký.',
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
      'Tắt toàn bộ cảnh báo tự động trên Slack và chỉ kiểm tra bảng điều khiển Crashlytics định kỳ mỗi tuần một lần trước khi đóng bản phát hành mới.',
      'Chỉ gửi cảnh báo Slack cho các lỗi Fatal Crash trên hệ điều hành mới nhất, còn toàn bộ lỗi trên các phiên bản OS cũ hơn và lỗi Non-Fatal thì bỏ qua.',
      'Thiết lập cảnh báo theo ngưỡng SLO (như Crash-Free dưới 99.5%), tốc độ tăng đột biến (velocity alert) và lỗi mới/tái xuất hiện gắn tag phiên bản phát hành.',
      'Giữ nguyên cảnh báo cho từng sự kiện crash nhưng chuyển sang gửi vào một kênh email lưu trữ riêng để tránh làm ồn kênh Slack làm việc chính của nhóm.',
    ],
    correctIndex: 2,
    hint: 'Để cảnh báo vừa kịp thời vừa tránh Alert Fatigue ở quy mô lớn, nên kích hoạt dựa trên từng sự cố đơn lẻ hay dựa trên tốc độ tăng, ngưỡng SLO và phiên bản mới?',
    explanation:
      'Ở quy mô 500.000 người dùng/ngày, các crash rải rác do máy root, thiếu bộ nhớ cục bộ hay ROM tùy biến là không tránh khỏi. Cảnh báo hiệu quả phải hành động được (actionable): kích hoạt theo ngưỡng SLO (ví dụ Crash-Free < 99.5%), Velocity Alert (tốc độ lỗi tăng đột biến) và cảnh báo New/Regressed Issue gắn theo `versionName`/`versionCode` vừa phát hành. Kiểm tra mỗi tuần một lần quá chậm để chặn sự cố rollout, còn chỉ đổi sang email vẫn gây ngập thông báo.',
    theory:
      'Alerting hiệu quả trong Production Monitoring phải hành động được (actionable): kích hoạt theo ngưỡng SLO, tốc độ tăng đột biến (velocity) và sự xuất hiện lỗi mới theo phiên bản phát hành nhằm tránh Alert Fatigue.',
    examTip:
      'Tránh Alert Fatigue: không alert theo từng crash đơn lẻ ở quy mô lớn — hãy dùng Velocity Alert, New/Regressed Issue theo phiên bản và ngưỡng Crash-Free SLO.',
  },
];
