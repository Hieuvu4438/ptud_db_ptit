import type { RawQuestion } from '../../types/quiz';

export const SRC_RELEASE_QUESTIONS: readonly RawQuestion[] = [
  {
    id: 'SRC-RELEASE-01',
    topicId: 'MAD-RELEASE',
    difficulty: 'easy',
    keywords: ['AAB', 'APK', 'Google Play'],
    question:
      'Theo tài liệu chính thức Android Developers về Android App Bundle (AAB), khi nhà phát triển xuất bản ứng dụng bằng định dạng AAB (bắt buộc cho ứng dụng mới trên Google Play từ tháng 8/2021), hai khâu nào được ủy quyền (defer) cho Google Play xử lý thay vì lập trình viên phải làm thủ công cho từng dòng máy?',
    options: [
      'Biên dịch mã nguồn Kotlin thành bytecode DEX và chạy bộ kiểm thử đơn vị trên máy chủ Google.',
      'Sinh các tệp APK tối ưu theo từng cấu hình thiết bị và ký số phân phối các tệp APK đó.',
      'Tự động dịch toàn bộ chuỗi tài nguyên giao diện và sinh ảnh chụp màn hình tiếp thị cho cửa hàng.',
      'Chuyển đổi gói ứng dụng Android sang định dạng `.ipa` tương thích iPhone và nộp lên App Store.',
    ],
    correctIndex: 1,
    hint: 'Tệp AAB chứa sẵn mã đã biên dịch và tài nguyên; hãy nhớ hai bước cuối cùng biến nó thành gói cài đặt cài lên máy người dùng.',
    explanation:
      'Tài liệu Android App Bundles định nghĩa AAB là định dạng xuất bản chứa toàn bộ mã đã biên dịch và tài nguyên, đồng thời ủy quyền (defer) khâu tạo APK tối ưu theo cấu hình thiết bị (APK generation) và ký số (signing) cho Google Play. Nhờ vậy nhà phát triển không cần tự xây dựng, ký và quản lý thủ công nhiều APK (Multiple APKs) cho từng kiến trúc CPU hay mật độ màn hình. Việc biên dịch mã Kotlin hay dịch ngôn ngữ vẫn do nhóm phát triển thực hiện trước khi đóng gói AAB.',
    theory:
      'Android App Bundle (AAB) là định dạng xuất bản bắt buộc trên Google Play (từ 8/2021 cho ứng dụng mới và 6/2023 cho ứng dụng TV), chuyển việc sinh và ký Split APK tối ưu sang Google Play.',
    examTip:
      'Gặp câu hỏi định nghĩa chuẩn về AAB từ Android Developers -> nhớ hai tác vụ được ủy quyền cho Google Play: APK generation và Signing.',
    source: {
      name: 'Android Developers Official Documentation — About Android App Bundles',
      url: 'https://developer.android.com/guide/app-bundle',
      license: 'CC BY 4.0',
    },
  },
  {
    id: 'SRC-RELEASE-02',
    topicId: 'MAD-RELEASE',
    difficulty: 'easy',
    keywords: ['Signing', 'APK', 'Keystore'],
    question:
      'Theo hướng dẫn chính thức "Sign your app" của Android Studio, yêu cầu ký số (Signing) của hệ điều hành Android và sự khác biệt giữa phát hành bằng AAB trên Google Play với phát hành bằng APK trên các kho ứng dụng khác là gì?',
    options: [
      'Android chỉ yêu cầu ký số đối với ứng dụng thu phí hoặc có thanh toán trực tuyến; ứng dụng miễn phí được phép cài tệp APK không ký.',
      'Khi nộp tệp AAB lên Google Play, nhà phát triển không cần tạo Keystore hay ký bước đầu vì Play Console sẽ chấp nhận gói hoàn toàn chưa ký.',
      'Khi phân phối tệp APK trên các kho ứng dụng ngoài Google Play, hệ điều hành Android sẽ tự tạo chứng chỉ phát hành thay lập trình viên lúc cài.',
      'Mọi APK phải ký số; AAB trên Play ký upload key để Play App Signing ký phân phối, còn APK ngoài Play phải tự ký.',
    ],
    correctIndex: 3,
    hint: 'Phân biệt vai trò của upload key khi tải AAB lên Google Play với trách nhiệm tự ký khi phân phối trực tiếp tệp APK ở kênh khác.',
    explanation:
      'Android bắt buộc tất cả các tệp APK phải có chữ ký số hợp lệ trước khi cài đặt hoặc nâng cấp trên thiết bị. Với AAB nộp lên Play Console, nhà phát triển tạo keystore chứa upload key để ký app bundle trước khi tải lên và Play App Signing sẽ ký APK phân phối tới người dùng. Ngược lại, nếu phân phối trực tiếp bằng APK trên kho ứng dụng khác, nhà phát triển phải tự ký đầy đủ tệp APK.',
    theory:
      'Mọi gói cài đặt Android đều bắt buộc ký số; Play App Signing chỉ xử lý khâu ký phân phối cho AAB nộp qua Play Console sau khi đã được xác thực bằng upload key.',
    examTip:
      'Nhớ hai trường hợp từ tài liệu Android: nộp AAB lên Google Play -> ký bằng upload key + Play App Signing; phân phối APK ngoài Play -> phải tự ký APK thủ công.',
    source: {
      name: 'Android Developers Official Documentation — Sign your app',
      url: 'https://developer.android.com/studio/publish/app-signing',
      license: 'CC BY 4.0',
    },
  },
  {
    id: 'SRC-RELEASE-03',
    topicId: 'MAD-RELEASE',
    difficulty: 'easy',
    keywords: ['Versioning', 'Google Play'],
    question:
      'Theo tài liệu chính thức "Version your app" của Android Studio, hệ điều hành Android sử dụng thông tin phiên bản (Versioning) trực tiếp cho cơ chế bảo vệ nào, và phạm vi nào hệ điều hành KHÔNG tự động áp đặt?',
    options: [
      'Dùng để chặn hạ cấp ứng dụng (downgrades), nhưng không tự áp đặt ràng buộc tương thích với ứng dụng bên thứ ba — app phải tự kiểm tra.',
      'Tự động hạ cấp ứng dụng về phiên bản ổn định trước đó mỗi khi phát hiện tỷ lệ crash trên thiết bị vượt ngưỡng cảnh báo của hệ thống.',
      'Tự động cưỡng chế nâng cấp đồng bộ tất cả các ứng dụng bên thứ ba phụ thuộc lẫn nhau mà không cần ứng dụng tự kiểm tra tương thích.',
      'Chỉ hiển thị chuỗi phiên bản trong phần Cài đặt ứng dụng và bỏ qua hoàn toàn số phiên bản trong quá trình cài đặt hoặc cập nhật gói.',
    ],
    correctIndex: 0,
    hint: 'Khi cài đè một gói có `versionCode` nhỏ hơn bản đang cài, Android OS sẽ xử lý thế nào và liệu nó có tự biết luật tương thích giữa hai app độc lập?',
    explanation:
      'Tài liệu Android Studio Versioning nêu rõ: hệ điều hành Android sử dụng số phiên bản của ứng dụng để bảo vệ chống hạ cấp (ngăn cài đè bản cũ hơn lên bản mới hơn), đồng thời cung cấp thông tin để cửa hàng như Google Play và các ứng dụng cùng bộ truy vấn. Tuy nhiên, Android OS không tự cưỡng chế các ràng buộc nâng cấp hay tương thích của ứng dụng bên thứ ba — ứng dụng phải tự kiểm tra và thông báo.',
    theory:
      'Thông tin phiên bản giúp người dùng, Google Play và các ứng dụng liên quan xác định quan hệ nâng cấp/tương thích; riêng Android OS dùng nó để chặn downgrade.',
    examTip:
      'Ghi nhớ nguyên tắc từ Android Docs: Android OS dùng version để CHẶN hạ cấp (protect against downgrades), không tự ép luật tương thích của bên thứ ba.',
    source: {
      name: 'Android Developers Official Documentation — Version your app',
      url: 'https://developer.android.com/studio/publish/versioning',
      license: 'CC BY 4.0',
    },
  },
  {
    id: 'SRC-RELEASE-04',
    topicId: 'MAD-RELEASE',
    difficulty: 'easy',
    keywords: ['Debug Build', 'Release Build'],
    question:
      'Vì sao hướng dẫn tối ưu hiệu năng chính thức của Android Developers khuyến cáo KHÔNG đánh giá tốc độ khởi động hay độ mượt giao diện trên Debug Build mà phải đo trên Release Build (hoặc bản profileable release) có bật R8?',
    options: [
      'Vì Debug Build vô hiệu hóa hoàn toàn tăng tốc phần cứng GPU nên không thể đo tốc độ khung hình trên thiết bị thật.',
      'Vì Debug Build bỏ qua bước giải mã làm rối mã nguồn của R8 nên chạy nhanh hơn Release Build và cho số liệu quá lạc quan.',
      'Vì Debug Build bật cờ gỡ lỗi và chưa tối ưu hóa R8 nên chạy chậm hơn đáng kể, không phản ánh hiệu năng thực tế.',
      'Vì Android Studio Profilers và thư viện Macrobenchmark không thể gắn tiến trình đo vào bản dựng chưa bật thẻ `debuggable`.',
    ],
    correctIndex: 2,
    hint: 'So sánh chi phí vận hành của trình gỡ lỗi và việc chưa chạy R8 trên Debug Build với môi trường thực tế mà người dùng cài từ cửa hàng.',
    explanation:
      'Debug Build giữ lại thông tin gỡ lỗi, tắt nhiều tối ưu hóa biên dịch và không bật R8 shrinking/optimization nên hiệu năng chậm hơn rõ rệt so với bản phát hành. Việc đo hiệu năng (benchmarking, đánh giá jank hay thời gian khởi động) trên Debug Build sẽ cho kết luận sai lệch; cần đo trên Release Build đã bật R8 (hoặc bản có thẻ profileable). Debug Build không tắt GPU và cũng không chạy nhanh hơn Release Build.',
    theory:
      'Hiệu năng thực tế của ứng dụng Android chỉ được phản ánh chính xác khi chạy ở chế độ Release Build đã bật trình tối ưu hóa R8 và loại bỏ chi phí gỡ lỗi của Debug Build.',
    examTip:
      'Cẩn thận bẫy ngược chiều: Debug Build luôn CHẬM HƠN Release Build có R8; mọi đánh giá hiệu năng chuẩn phải chạy ở Release mode với R8.',
    source: {
      name: 'Android Developers Official Documentation — Enable app optimization with R8',
      url: 'https://developer.android.com/studio/build/shrink-code',
      license: 'CC BY 4.0',
    },
  },
  {
    id: 'SRC-RELEASE-05',
    topicId: 'MAD-RELEASE',
    difficulty: 'easy',
    keywords: ['Monitoring', 'Google Play'],
    question:
      'Theo tài liệu chính thức về Android vitals, khi thiết bị Android của người dùng cho phép thu thập chỉ số chất lượng (ổn định, hiệu năng, pin, bộ nhớ), nhà phát triển có thể truy cập và giám sát (Monitoring) dữ liệu này qua hai kênh chính thức nào?',
    options: [
      'Qua công cụ Android Studio Logcat cục bộ và bảng dữ liệu đồng bộ của Firebase Realtime Database.',
      'Qua bảng điều khiển App Store Connect và cổng phản hồi bản thử nghiệm TestFlight của hệ sinh thái Apple.',
      'Qua lệnh dòng lệnh Android Debug Bridge (ADB) kết nối trực tiếp từ xa tới từng điện thoại người dùng.',
      'Qua bảng điều khiển Android vitals trong Google Play Console và Google Play Developer Reporting API.',
    ],
    correctIndex: 3,
    hint: 'Google Play cung cấp một giao diện web quản trị trực quan cho nhóm sản phẩm và một API lập trình để tích hợp vào dashboard giám sát tự động.',
    explanation:
      'Tài liệu Android vitals nêu rõ Google Play tổng hợp các chỉ số chất lượng kỹ thuật thực tế từ thiết bị người dùng (khi được người dùng đồng ý) và cung cấp cho nhà phát triển qua hai kênh chính thức: trực quan trên Android vitals dashboard trong Play Console, và tự động hóa tích hợp vào hệ thống giám sát nội bộ thông qua Google Play Developer Reporting API. Logcat/ADB chỉ dùng cho thiết bị gỡ lỗi cục bộ, còn App Store Connect dành cho iOS.',
    theory:
      'Android vitals cung cấp dữ liệu Monitoring thực tế trên diện rộng thông qua cả giao diện Play Console lẫn Developer Reporting API để tích hợp cảnh báo CI/CD và dashboard nội bộ.',
    examTip:
      'Nhớ hai kênh truy cập dữ liệu Android vitals: Play Console dashboard (xem trực tiếp) và Google Play Developer Reporting API (tự động hóa giám sát).',
    source: {
      name: 'Android Developers Official Documentation — Android vitals',
      url: 'https://developer.android.com/topic/performance/vitals',
      license: 'CC BY 4.0',
    },
  },
  {
    id: 'SRC-RELEASE-06',
    topicId: 'MAD-RELEASE',
    difficulty: 'easy',
    keywords: ['IPA', 'App Store'],
    question:
      'Theo tài liệu chính thức Apple TestFlight, điểm khác biệt cơ bản giữa nhóm Internal Testers và External Testers khi phân phối bản dựng `.ipa` thử nghiệm trước khi lên App Store là gì?',
    options: [
      'Internal Testers mời được tới 10.000 người qua liên kết công khai cần duyệt, còn External Testers chỉ dành cho tối đa 100 thành viên nội bộ.',
      'Internal Testers thuộc nhóm App Store Connect nhận bản dựng ngay không cần duyệt, còn External Testers (tới 10.000 người) cần Beta App Review.',
      'Internal Testers chỉ cài được bản dựng bằng cáp trực tiếp từ Xcode, còn External Testers mới nhận được bản cập nhật qua ứng dụng TestFlight.',
      'External Testers sử dụng bản dựng thử nghiệm không giới hạn thời gian, còn bản dựng của Internal Testers tự động hết hạn sau đúng 7 ngày.',
    ],
    correctIndex: 1,
    hint: 'So sánh hai yếu tố: nhóm nào nằm sẵn trong tổ chức App Store Connect để nhận build tức thì, và nhóm nào mở rộng ra ngoài nên Apple phải duyệt sơ bộ?',
    explanation:
      'Trên TestFlight của Apple, Internal Testers là các thành viên trong nhóm App Store Connect (tối đa 100 người) có thể nhận bản build `.ipa` nhanh chóng qua ứng dụng TestFlight mà không cần chờ duyệt Beta App Review. Ngược lại, External Testers cho phép mời tối đa 10.000 người thử nghiệm bên ngoài (qua email hoặc public link) nhưng bản build đầu tiên của một phiên bản phải vượt qua Beta App Review, và mỗi bản build có hiệu lực tối đa 90 ngày.',
    theory:
      'Apple TestFlight tách biệt hai vòng kiểm thử tiền phát hành: Internal Testing (nhanh, nội bộ nhóm App Store Connect) và External Testing (quy mô tới 10.000 người, qua Beta App Review, hạn 90 ngày/build).',
    examTip:
      'Nhớ thông số chuẩn TestFlight: Internal (thành viên team, không cần Beta Review) vs External (tới 10.000 người, cần Beta App Review, hạn 90 ngày).',
    source: {
      name: 'Apple Developer Documentation — TestFlight',
      url: 'https://developer.apple.com/testflight/',
      license: 'Apple Developer Docs',
    },
  },
  {
    id: 'SRC-RELEASE-07',
    topicId: 'MAD-RELEASE',
    difficulty: 'easy',
    keywords: ['Crashlytics', 'Crash Report'],
    question:
      'Theo tài liệu chính thức Firebase Crashlytics dành cho nền tảng Apple (iOS), vì sao nhóm phát triển cần cấu hình tải lên các tệp dSYM (debug symbol files) cho mỗi bản dựng phát hành?',
    options: [
      'Để Crashlytics giải mã (symbolicate) địa chỉ mã máy trong Crash Report thành tên hàm, tệp nguồn và số dòng.',
      'Để App Store Connect xác thực chữ ký phân phối của tệp `.ipa` thay thế cho chứng chỉ Provisioning Profile.',
      'Để Xcode rút gọn kích thước tệp `.ipa` tải xuống bằng cách chuyển bớt mã nguồn Swift lên lưu trữ trên Firebase.',
      'Để tắt cơ chế gom nhóm lỗi trùng lặp tự động và gửi thẳng các địa chỉ bộ nhớ thô về bảng điều khiển phân tích.',
    ],
    correctIndex: 0,
    hint: 'Bản phát hành iOS bị lược bỏ bảng ký hiệu gỡ lỗi nên stack trace gốc chỉ toàn địa chỉ hex; tệp dSYM đóng vai trò như "từ điển giải mã" nào?',
    explanation:
      'Khi biên dịch ứng dụng iOS phát hành, mã nhị phân trên thiết bị bị lược bỏ bảng ký hiệu gỡ lỗi để giảm dung lượng và bảo mật, nên Crash Report thô chỉ chứa địa chỉ bộ nhớ khó đọc. Tải tệp dSYM tương ứng lên Firebase Crashlytics (thường tự động qua Xcode Run Script / upload-symbols) cho phép hệ thống symbolicate lại thành stack trace đầy đủ tên hàm và số dòng chính xác. Tệp dSYM không thay thế Provisioning Profile và không dùng để thu gọn hay lưu mã nguồn Swift.',
    theory:
      'Trên nền tảng Apple, tệp dSYM đóng vai trò tương tự `mapping.txt` trên Android: là bảng ánh xạ bắt buộc giúp Firebase Crashlytics chuyển địa chỉ máy thành Crash Report đọc được.',
    examTip:
      'Nhớ cặp ánh xạ giải mã Crashlytics đa nền tảng: Android R8 cần `mapping.txt`, iOS/Apple cần tệp `dSYM` để symbolicate stack trace.',
    source: {
      name: 'Firebase Official Documentation — Get readable crash reports in Crashlytics',
      url: 'https://firebase.google.com/docs/crashlytics/get-deobfuscated-reports?platform=ios',
      license: 'CC BY 4.0',
    },
  },
  {
    id: 'SRC-RELEASE-08',
    topicId: 'MAD-RELEASE',
    difficulty: 'medium',
    keywords: ['Signing', 'Keystore', 'AAB', 'Google Play'],
    question:
      'Theo hướng dẫn chính thức của Android Studio, trình tự 5 bước tổng quan chuẩn để ký số và phát hành lần đầu một ứng dụng Android mới dạng AAB lên Google Play là gì?',
    options: [
      'Tải AAB chưa ký lên Play Console -> Phát hành Production -> Tạo Keystore -> Ký lại bằng Upload Key -> Tắt Play App Signing.',
      'Bật Play App Signing -> Phát hành thử 100% -> Ký APK bằng debug keystore -> Tạo Upload Keystore -> Chuyển đổi sang AAB.',
      'Tạo Upload Key và Keystore -> Ký AAB bằng Upload Key -> Cấu hình Play App Signing -> Tải lên Google Play -> Triển khai roll out.',
      'Tạo khóa ký tự động trong Play Console -> Xuất khóa riêng về Git -> Đóng gói tệp APK chưa ký -> Tải lên Play -> Ký bằng debug key.',
    ],
    correctIndex: 2,
    hint: 'Đi theo thứ tự nhân quả tự nhiên: bạn phải có khóa cục bộ trước khi ký gói AAB, rồi mới cấu hình phía Play và tải gói đã ký lên để phát hành.',
    explanation:
      'Tài liệu "Sign your app" của Android Studio quy định trình tự tổng quan 5 bước cho ứng dụng mới: (1) Generate an upload key and keystore, (2) Sign your app with your upload key, (3) Configure Play App Signing, (4) Upload your app to Google Play, và (5) Prepare & roll out release. Không bao giờ tải bản chưa ký lên rồi mới tạo Keystore, không xuất khóa riêng lên Git và không dùng debug keystore để phát hành.',
    theory:
      'Quy trình ký và xuất bản chuẩn trên Google Play tách rõ bước tạo Upload Keystore cục bộ, ký AAB trước khi tải lên và ủy quyền Play App Signing trước khi roll out.',
    examTip:
      'Nhớ mạch logic tự nhiên 5 bước Android Signing: Tạo Upload Key/Keystore -> Ký AAB -> Bật Play App Signing -> Upload Play Console -> Roll out.',
    source: {
      name: 'Android Developers Official Documentation — Sign your app',
      url: 'https://developer.android.com/studio/publish/app-signing',
      license: 'CC BY 4.0',
    },
  },
  {
    id: 'SRC-RELEASE-09',
    topicId: 'MAD-RELEASE',
    difficulty: 'medium',
    keywords: ['Monitoring', 'Crash Report', 'Google Play'],
    question:
      'Theo bảng ngưỡng hành vi xấu (Bad Behavior Thresholds) chính thức của Android vitals trên Google Play, hai mức ngưỡng tổng thể (overall across devices) mà ứng dụng cần giữ THẤP HƠN đối với User-perceived crash rate và User-perceived ANR rate lần lượt là bao nhiêu?',
    options: [
      'User-perceived crash rate dưới 1.09% và User-perceived ANR rate dưới 0.47% (ngưỡng từng mẫu máy là 8%).',
      'User-perceived crash rate dưới 5.00% và User-perceived ANR rate dưới 2.50% (ngưỡng từng mẫu máy là 12%).',
      'User-perceived crash rate dưới 0.05% và User-perceived ANR rate dưới 3.00% cho toàn bộ ứng dụng di động.',
      'Google Play chỉ đặt ngưỡng 10% cho crash rate tổng thể và không áp đặt ngưỡng số liệu cụ thể cho tỷ lệ ANR.',
    ],
    correctIndex: 0,
    hint: 'Ngưỡng ANR khắt khe hơn ngưỡng Crash hơn hai lần (đều xoay quanh mức dưới 1%–1.1% trên tổng thể thiết bị).',
    explanation:
      'Bảng Bad Behavior Thresholds trong tài liệu Android vitals quy định rõ: ngưỡng tổng thể (average across devices) là 1.09% cho User-perceived crash rate và 0.47% cho User-perceived ANR rate; ngưỡng theo từng mẫu điện thoại (per phone model) là 8% cho cả hai chỉ số. Vượt quá các ngưỡng này sẽ làm giảm khả năng hiển thị (visibility) của ứng dụng trên Google Play.',
    theory:
      'Android vitals thiết lập các ngưỡng định lượng chặt chẽ (1.09% crash rate tổng thể và 0.47% ANR rate tổng thể) làm chuẩn chất lượng kỹ thuật ảnh hưởng trực tiếp tới phân phối trên Google Play.',
    examTip:
      'Con số chính xác từ Android vitals đáng ghi nhớ khi thi: Crash rate tổng thể < 1.09%, ANR rate tổng thể < 0.47%, mỗi mẫu điện thoại < 8%.',
    source: {
      name: 'Android Developers Official Documentation — Android vitals',
      url: 'https://developer.android.com/topic/performance/vitals',
      license: 'CC BY 4.0',
    },
  },
  {
    id: 'SRC-RELEASE-10',
    topicId: 'MAD-RELEASE',
    difficulty: 'medium',
    keywords: ['Monitoring', 'Google Play', 'Release Build'],
    question:
      'Theo tài liệu cập nhật chính thức về Android vitals, ngoài nhóm độ ổn định (Crash rate, ANR rate), nhóm Core Vitals ảnh hưởng trực tiếp tới khả năng hiển thị của ứng dụng trên Google Play còn theo dõi hai trụ cột kỹ thuật quan trọng nào khác?',
    options: [
      'Độ trễ phản hồi API phía máy chủ backend và tỷ lệ mất gói tin của hạ tầng nhà mạng viễn thông.',
      'Tổng dung lượng ảnh chụp màn hình trên trang cửa hàng và tỷ lệ người dùng chuyển đổi cài đặt tự nhiên.',
      'Tốc độ biên dịch shader đồ họa trên GPU và số lượng ngôn ngữ được dịch trong tệp tài nguyên ứng dụng.',
      'Tiêu thụ pin (partial wake locks 5%, pin Wear OS) và bộ nhớ (RSS + Swap, Bitmap), kèm chuẩn DEX optimization.',
    ],
    correctIndex: 3,
    hint: 'Hãy nghĩ đến hai tài nguyên phần cứng khan hiếm nhất trên điện thoại bị cạn kiệt nếu ứng dụng giữ khóa nền hoặc giữ ảnh quá lớn.',
    explanation:
      'Tài liệu Android vitals xác định 3 nhóm Core Vitals: (1) Stability (User-perceived crash rate & ANR rate), (2) Battery (Excessive partial wake locks với ngưỡng tổng thể 5%, và excessive battery usage trên đồng hồ Wear OS), và (3) Memory (Memory usage Anonymous RSS + Swap và Bitmap memory usage), đồng thời cảnh báo thêm về DEX Code Optimization của Release Build. Các yếu tố như độ trễ máy chủ backend, ảnh cửa hàng hay số ngôn ngữ không nằm trong nhóm Core Vitals.',
    theory:
      'Core Vitals trên Google Play đánh giá toàn diện ba trụ cột kỹ thuật: Stability (Crash/ANR), Battery (Wake locks/Pin) và Memory (RAM/Bitmap), gắn liền với khả năng khám phá ứng dụng trên cửa hàng.',
    examTip:
      'Core Vitals gồm 3 trụ cột kỹ thuật: Stability (Crash/ANR) + Battery (Partial Wake Locks 5%) + Memory (RSS+Swap & Bitmap), kèm DEX optimization.',
    source: {
      name: 'Android Developers Official Documentation — Android vitals',
      url: 'https://developer.android.com/topic/performance/vitals',
      license: 'CC BY 4.0',
    },
  },
  {
    id: 'SRC-RELEASE-11',
    topicId: 'MAD-RELEASE',
    difficulty: 'medium',
    keywords: ['AAB', 'Google Play', 'APK'],
    question:
      'Theo tài liệu chính thức Android App Bundles, đối với các ứng dụng hoặc trò chơi Android mới có tổng dung lượng lớn hơn 200 MB khi xuất bản dạng AAB lên Google Play, hai cơ chế phân phối mở rộng chính thức nào được hỗ trợ thay cho tệp mở rộng APK cũ?',
    options: [
      'Tách bắt buộc ứng dụng thành nhiều gói độc lập có `applicationId` riêng biệt để người dùng tải thủ công từng phần.',
      'Play Feature Delivery (tải mô-đun tính năng theo điều kiện/yêu cầu) và Play Asset Delivery (tải tài nguyên lớn tối ưu).',
      'Tiếp tục sử dụng các tệp mở rộng APK `.obb` truyền thống lưu trên máy chủ CDN ngoài hệ thống Google Play.',
      'Chuyển đổi ngược gói AAB sang một tệp Universal APK duy nhất để bỏ qua giới hạn dung lượng mặc định của Play Console.',
    ],
    correctIndex: 1,
    hint: 'Một cơ chế phân phối mô-đun mã tính năng theo nhu cầu (Feature) và một cơ chế phân phối gói tài nguyên đồ họa nặng (Asset).',
    explanation:
      'Tài liệu About Android App Bundles nêu rõ các ứng dụng mới lớn hơn 200 MB hiện được hỗ trợ thông qua Play Feature Delivery (tải các dynamic feature module lúc cài đặt, theo điều kiện thiết bị hoặc theo yêu cầu on-demand) và Play Asset Delivery (phân phối gói tài nguyên/đồ họa lớn tối ưu nén texture theo GPU của từng thiết bị), thay thế mô hình APK expansion files (.obb) cũ.',
    theory:
      'Play Feature Delivery và Play Asset Delivery tận dụng kiến trúc mô-đun của Android App Bundle (AAB) để phân phối linh hoạt các ứng dụng và game vượt ngưỡng 200 MB trên Google Play.',
    examTip:
      'Thấy bài toán ứng dụng/game Android AAB vượt 200 MB trên Google Play -> nhớ cặp giải pháp chính thức: Play Feature Delivery và Play Asset Delivery.',
    source: {
      name: 'Android Developers Official Documentation — About Android App Bundles',
      url: 'https://developer.android.com/guide/app-bundle',
      license: 'CC BY 4.0',
    },
  },
  {
    id: 'SRC-RELEASE-12',
    topicId: 'MAD-RELEASE',
    difficulty: 'medium',
    keywords: ['Release Build', 'Google Play', 'Monitoring'],
    question:
      'Khi bật R8 trên Release Build Android, ngoài việc rút gọn kích thước gói tải xuống, việc tối ưu mã DEX này tác động cụ thể như thế nào tới hiệu năng chạy và tiêu chuẩn Android vitals trên Google Play?',
    options: [
      'Tự động bổ sung lớp bản sao dự phòng cho các thư viện không dùng nên làm tăng kích thước mã DEX thêm khoảng 25%.',
      'Chỉ đổi ngắn tên lớp và tên biến để chống đọc ngược chứ không loại bỏ mã thừa hay cải thiện thời gian khởi động ứng dụng.',
      'Xóa mã thừa, tối ưu DEX giúp khởi động nhanh, giảm RAM và đạt chuẩn DEX Optimization (>=25% khi DEX >10 MB).',
      'Chuyển toàn bộ bytecode DEX sang mã máy gốc AOT ngay lúc biên dịch để bỏ qua bước kiểm tra quyền truy cập ở tầng hệ điều hành.',
    ],
    correctIndex: 2,
    hint: 'R8 thực hiện cùng lúc cả shrinking, optimization và obfuscation — điều này giúp gì cho tốc độ khởi động và ngưỡng DEX trên Android vitals?',
    explanation:
      'Trình tối ưu hóa R8 thực hiện đồng thời shrinking (xóa mã không chạm tới), optimization (inlining, gộp lớp, tối ưu luồng điều khiển DEX) và obfuscation, giúp giảm rõ rệt thời gian khởi động ứng dụng và tiêu thụ bộ nhớ. Theo bảng DEX Code Optimization của Android vitals, ứng dụng có hơn 10 MB mã DEX (hoặc game hơn 50 MB) cần đạt mức tối ưu tối thiểu (25%) để tránh cảnh báo ảnh hưởng hiển thị trên Google Play.',
    theory:
      'Bật R8 trên Release Build không chỉ là biện pháp giảm dung lượng mà còn là yêu cầu trọng yếu cho hiệu năng thực thi (App Startup, RAM) và tiêu chuẩn DEX Code Optimization của Android vitals.',
    examTip:
      'R8 đem lại 3 lợi ích cùng lúc cho Release Build: giảm kích thước APK/AAB + tăng tốc khởi động/giảm RAM + đạt chuẩn DEX Code Optimization trên Google Play.',
    source: {
      name: 'Android Developers Official Documentation — Enable app optimization with R8',
      url: 'https://developer.android.com/studio/build/shrink-code',
      license: 'CC BY 4.0',
    },
  },
  {
    id: 'SRC-RELEASE-13',
    topicId: 'MAD-RELEASE',
    difficulty: 'medium',
    keywords: ['App Store', 'IPA', 'Release Build'],
    question:
      'Theo bộ quy tắc kiểm duyệt chính thức App Store Review Guidelines của Apple, nhóm nguyên nhân phổ biến nào dưới đây rất dễ khiến tệp `.ipa` Release Build bị từ chối (Rejected) ngay ở khâu App Review?',
    options: [
      'Ứng dụng được xây dựng bằng ngôn ngữ Swift kết hợp giao diện SwiftUI thay vì sử dụng khung UIKit và Objective-C truyền thống.',
      'Ứng dụng cung cấp đầy đủ tài khoản dùng thử hoạt động ổn định kèm hướng dẫn kiểm tra tính năng trong App Store Connect.',
      'Ứng dụng giải thích rõ lý do xin quyền Camera/Vị trí trong Purpose Strings và gắn liên kết Chính sách Quyền riêng tư hợp lệ.',
      'Ứng dụng còn lỗi crash hoặc nội dung giữ chỗ (placeholder), thiếu tài khoản demo đăng nhập, hoặc thiếu mô tả mục đích xin quyền.',
    ],
    correctIndex: 3,
    hint: 'Xét các mục App Completeness và Privacy trong quy tắc Apple: điều gì cản trở người kiểm duyệt trải nghiệm trọn vẹn hoặc hiểu lý do thu thập dữ liệu?',
    explanation:
      'App Store Review Guidelines (các mục Performance — App Completeness, Safety, và Privacy) yêu cầu bản dựng `.ipa` nộp duyệt phải hoàn chỉnh (không crash, không nút hỏng hay văn bản placeholder), cung cấp tài khoản demo hoạt động được nếu có chức năng đăng nhập, và khai báo Purpose Strings cụ thể cho mọi quyền truy cập dữ liệu người dùng. Ba lựa chọn còn lại đều là thực hành tốt giúp vượt qua duyệt nhanh.',
    theory:
      'App Store Review Guidelines đánh giá ứng dụng trên 5 trụ cột (Safety, Performance, Business, Design, Legal); hoàn thiện kỹ thuật, tài khoản kiểm duyệt và minh bạch quyền riêng tư là điều kiện tiên quyết.',
    examTip:
      'Checklist tránh bị Apple Reject: không crash/placeholder (App Completeness) + có tài khoản demo khi có login + Purpose Strings & Privacy Policy rõ ràng.',
    source: {
      name: 'Apple Developer Documentation — App Store Review Guidelines',
      url: 'https://developer.apple.com/app-store/review/guidelines/',
      license: 'Apple Developer Docs',
    },
  },
  {
    id: 'SRC-RELEASE-14',
    topicId: 'MAD-RELEASE',
    difficulty: 'medium',
    keywords: ['Hotfix', 'Versioning'],
    question:
      'Trong quy trình DevOps và phát hành ứng dụng di động, hệ thống quản lý phiên bản mã nguồn như Git đóng vai trò cốt lõi nào đối với việc kiểm soát phiên bản (Versioning) và ứng phó sự cố (Hotfix)?',
    options: [
      'Theo dõi lịch sử mã nguồn theo từng tag phát hành, điều phối làm việc nhóm và làm nền tảng tự động hóa CI/CD, tạo Hotfix hay khôi phục.',
      'Thay thế hoàn toàn hệ thống giám sát sản xuất để thu thập tự động tỷ lệ crash, ANR và mức tiêu thụ RAM từ thiết bị người dùng cuối.',
      'Đóng vai trò trình điều phối container hạ tầng đám mây giúp tự động cân bằng tải máy chủ backend mà không cần lưu lịch sử thay đổi mã.',
      'Hoạt động như kho phân phối ứng dụng công khai thay thế Google Play và App Store để người dùng cuối tải trực tiếp gói cài đặt APK/IPA.',
    ],
    correctIndex: 0,
    hint: 'Khi bản phát hành `v2.1.0` gặp sự cố nghiêm trọng, đội ngũ dựa vào công cụ nào để quay đúng về mốc mã đã phát hành và tách nhánh vá lỗi?',
    explanation:
      'Git lưu trữ tập trung toàn bộ lịch sử thay đổi và các mốc tag phát hành chính xác (như `v2.1.0`), cho phép đội ngũ cộng tác song song, kích hoạt tự động hóa build/test trong CI/CD, và khi sản phẩm gặp sự cố có thể tách nhánh Hotfix từ đúng commit đã phát hành hoặc hoàn tác thay đổi lỗi một cách có kiểm soát. Git không thu thập telemetry sản xuất, không điều phối container và không phải kho ứng dụng phân phối cho người dùng cuối.',
    theory:
      'Version Control (Git) là xương sống của quy trình DevOps: bảo đảm khả năng truy vết mọi bản phát hành, tự động hóa CI/CD và thực thi Hotfix/rollback đáng tin cậy.',
    examTip:
      'Gặp câu hỏi về vai trò Git trong DevOps/Release -> luôn chọn ý gắn với theo dõi lịch sử phiên bản, làm việc nhóm và nền tảng cho CI/CD + Hotfix/rollback.',
    source: {
      name: 'freeCodeCamp Developer Quiz — DevOps',
      url: 'https://github.com/freeCodeCamp/Developer_Quiz_Site/blob/main/src/data/devops-quiz.ts',
      license: 'BSD-3-Clause',
      originalQuestion:
        'What is the role of version control systems like Git in DevOps processes?',
    },
  },
  {
    id: 'SRC-RELEASE-15',
    topicId: 'MAD-RELEASE',
    difficulty: 'medium',
    keywords: ['Debug Build', 'Crashlytics', 'Crash Report'],
    question:
      'Vì sao các đội ngũ kỹ thuật di động thường tắt việc thu thập Crash Report tự động của Firebase Crashlytics trên Debug Build (hoặc trỏ Debug Build sang một dự án Firebase dev riêng biệt thay vì dự án Production)?',
    options: [
      'Vì SDK Firebase Crashlytics tự động từ chối biên dịch và không thể khởi tạo trên các gói ứng dụng có bật cờ `debuggable`.',
      'Vì bản dựng Debug lược bỏ toàn bộ số dòng mã nguồn khiến Crashlytics không thể hiển thị hay gom nhóm lỗi trên bảng điều khiển.',
      'Để tránh lỗi crash khi lập trình cục bộ làm nhiễu chỉ số Crash-Free Users và gây cảnh báo giả trên bảng Production.',
      'Vì Firebase Crashlytics chỉ thu thập báo cáo từ các thiết bị đã cài ứng dụng trực tiếp qua Google Play hoặc App Store.',
    ],
    correctIndex: 2,
    hint: 'Hãy nghĩ đến chất lượng dữ liệu giám sát Production nếu hàng trăm lần crash thử nghiệm lúc code hàng ngày đổ chung vào dashboard thật.',
    explanation:
      'Trong lúc phát triển hàng ngày trên Debug Build, lập trình viên thường xuyên tạo ra crash thử nghiệm hoặc lỗi chưa hoàn thiện. Nếu các sự kiện này gửi chung vào dự án Firebase Production, chúng sẽ làm sai lệch tỷ lệ Crash-Free thực tế, tạo hàng loạt issue rác và kích hoạt cảnh báo giả. Giải pháp chuẩn là tắt collection ở Debug Build (qua cờ `firebase_crashlytics_collection_enabled` trong manifest của biến thể debug hoặc gọi `setCrashlyticsCollectionEnabled(!BuildConfig.DEBUG)`) hoặc tách hoàn toàn Firebase project theo môi trường. Crashlytics vẫn chạy được trên bản debug và bản cài ngoài cửa hàng.',
    theory:
      'Tách biệt dữ liệu telemetry giữa môi trường phát triển (Debug Build) và môi trường sản xuất (Release Build) giúp duy trì độ tin cậy cao cho Crash Report và các chỉ số SLO.',
    examTip:
      'Không bao giờ trộn Crash Report của Debug Build vào dashboard Production: hãy tắt Crashlytics collection trên debug hoặc dùng Firebase project dev riêng.',
    source: {
      name: 'Firebase Official Documentation — Customize your Firebase Crashlytics crash reports',
      url: 'https://firebase.google.com/docs/crashlytics/customize-crash-reports',
      license: 'CC BY 4.0',
    },
  },
  {
    id: 'SRC-RELEASE-16',
    topicId: 'MAD-RELEASE',
    difficulty: 'hard',
    keywords: ['Release Build', 'Crashlytics', 'Crash Report'],
    question:
      'Từ Android Gradle Plugin 8.0 trở đi, R8 mặc định chạy ở chế độ Full Mode (`android.enableR8.fullMode=true`). Quan sát cấu hình bên dưới, rủi ro kỹ thuật nào dễ phát sinh trên Release Build ở Full Mode và giải pháp chuẩn là gì?',
    codeSnippet: `# gradle.properties (mặc định từ AGP 8.0+)
android.enableR8.fullMode=true

# proguard-rules.pro (cần rà soát khi nâng cấp lên Full Mode)
-keepattributes Signature, InnerClasses, EnclosingMethod`,
    options: [
      'R8 Full Mode tự động tắt hoàn toàn việc làm rối tên lớp để Crashlytics đọc trực tiếp stack trace mà không cần quản lý hay tải lên tệp `mapping.txt`.',
      'R8 Full Mode tối ưu mạnh hơn (không ngầm giữ constructor hay generic `Signature`), dễ lỗi reflection/serialization nên cần `-keep` chuẩn và test Release.',
      'R8 Full Mode chỉ nén tài nguyên hình ảnh và xóa mã trên Debug Build nên không tác động tới cơ chế serialization hay hành vi runtime của Release Build.',
      'R8 Full Mode tự động phân tích mọi lời gọi reflection trong thư viện bên thứ ba rồi sinh quy tắc `-keep` hoàn chỉnh mà không cần rà soát `proguard-rules.pro`.',
    ],
    correctIndex: 1,
    hint: 'Full Mode loại bỏ nhiều giả định giữ mã ngầm định so với ProGuard cũ — hãy nhìn dòng `-keepattributes Signature` trong đoạn cấu hình mẫu.',
    explanation:
      'So với ProGuard Compatibility Mode cũ, R8 Full Mode loại bỏ nhiều giả định bảo toàn ngầm định (như tự giữ constructor không tham số hoặc chữ ký generic `Signature` khi lớp chỉ được giữ tên). Điều này giúp gói Release Build nhỏ và nhanh hơn đáng kể nhưng có thể gây Crash Report bất ngờ ở các thư viện dùng reflection/serialization nếu thiếu keep rules cụ thể. Đội ngũ cần viết `-keep` rule chuẩn xác, smoke-test trên Release Build và đảm bảo upload `mapping.txt` lên Crashlytics.',
    theory:
      'R8 Full Mode mang lại mức tối ưu hóa cao hơn nhưng đòi hỏi quy tắc giữ mã (keep rules) tường minh đối với reflection, JNI và generic type metadata để tránh lỗi runtime chỉ xuất hiện ở Release Build.',
    examTip:
      'Gặp nâng cấp AGP 8+ bật R8 Full Mode gây lỗi serialization/reflection ở Release Build -> kiểm tra ngay keep rules (`-keep`, `Signature`) và test trên bản Release.',
    source: {
      name: 'Android Developers Official Documentation — Enable app optimization with R8',
      url: 'https://developer.android.com/studio/build/shrink-code',
      license: 'CC BY 4.0',
    },
  },
  {
    id: 'SRC-RELEASE-17',
    topicId: 'MAD-RELEASE',
    difficulty: 'hard',
    keywords: ['Monitoring', 'Google Play', 'Crash Report'],
    question:
      'Theo tài liệu chính thức Android vitals về Memory Vitals, vì sao ngưỡng hành vi xấu cho Memory usage (Anonymous RSS + Swap) được phân chia theo từng tầng RAM khả dụng và trạng thái ứng dụng (Foreground, User-Perceived Services, Background), đồng thời Google khuyến nghị ghi nhận `ActivityManager.MemoryInfo.totalMem` trong pipeline Monitoring?',
    options: [
      'Vì `ActivityManager.MemoryInfo.totalMem` cho phép ứng dụng chủ động yêu cầu nhân Linux cấp thêm vùng nhớ dự phòng khi vượt ngưỡng Foreground.',
      'Vì mọi thiết bị Android cùng một năm sản xuất đều có cùng dung lượng RAM khả dụng cố định nên chỉ cần log một hằng số cấu hình chung cho mọi máy.',
      'Vì Android vitals chỉ áp dụng ngưỡng bộ nhớ đối với các tiến trình ở trạng thái Cached và bỏ qua mức chiếm dụng bộ nhớ khi ứng dụng ở Foreground.',
      'Vì RAM khả dụng thực tế thấp hơn RAM quảng cáo do phần cứng chiếm dụng; log `totalMem` giúp phân đúng tầng RAM để kiểm soát RSS/Bitmap và tránh LMK.',
    ],
    correctIndex: 3,
    hint: 'RAM hệ điều hành nhìn thấy thường nhỏ hơn con số RAM vật lý quảng cáo do hardware carve-outs, và áp lực bộ nhớ khác nhau giữa Foreground với Background.',
    explanation:
      'Tài liệu Android vitals giải thích rõ dung lượng RAM khả dụng cho hệ điều hành Android có thể thấp hơn mức RAM vật lý quảng cáo do phần cứng giữ riêng (ví dụ phân tầng 4 GB trong Android vitals bao phủ dải usable memory 3200–4800 MB). Do đó Google khuyến nghị truy vấn `ActivityManager.MemoryInfo.totalMem` trong pipeline analytics để phân loại đúng RAM tier và giám sát mức tiêu thụ Anonymous RSS + Swap cũng như Bitmap memory (ngưỡng 200 MB ở background/services) theo từng trạng thái ứng dụng nhằm giảm rủi ro bị Low Memory Killer (LMK) thu hồi tiến trình.',
    theory:
      'Memory Vitals trên Google Play áp đặt ngưỡng khác nhau theo phân tầng RAM khả dụng thực tế (`totalMem`) và trạng thái vòng đời ứng dụng nhằm giảm tỷ lệ bị Low Memory Killer (LMK) giết tiến trình đột ngột.',
    examTip:
      'Nhớ chi tiết kỹ thuật từ Android vitals: RAM khả dụng thực tế < RAM quảng cáo do hardware carve-outs -> dùng `ActivityManager.MemoryInfo.totalMem` để phân tầng RAM khi Monitoring.',
    source: {
      name: 'Android Developers Official Documentation — Android vitals',
      url: 'https://developer.android.com/topic/performance/vitals',
      license: 'CC BY 4.0',
    },
  },
  {
    id: 'SRC-RELEASE-18',
    topicId: 'MAD-RELEASE',
    difficulty: 'hard',
    keywords: ['Keystore', 'Signing', 'AAB', 'APK'],
    question:
      'Khi ứng dụng Android sử dụng định dạng AAB kèm Play App Signing thay vì tự quản lý một tệp Release Keystore duy nhất cho APK, lợi thế bảo mật dài hạn nào nổi bật nhất trong vòng đời vận hành nhiều năm?',
    options: [
      'Tách rủi ro Upload Keystore khỏi App Signing Key do Google bảo vệ, hỗ trợ reset Upload Key khi sự cố và nâng cấp khóa ký mạnh hơn.',
      'Loại bỏ hoàn toàn yêu cầu xác thực chữ ký mật mã trên các tệp Split APK tải xuống thiết bị để rút ngắn thời gian cài đặt và cập nhật.',
      'Cho phép chuyển giao trực tiếp quyền cập nhật `applicationId` cho bất kỳ kho ứng dụng bên thứ ba nào mà không cần giữ chung khóa ký.',
      'Tự động sao lưu khóa riêng tư của App Signing Key vào tệp cấu hình `build.gradle.kts` để nhóm phát triển dễ khôi phục trên máy mới.',
    ],
    correctIndex: 0,
    hint: 'Điều gì xảy ra nếu máy CI làm mất hoặc lộ khóa dùng để tải bản dựng lên trong mô hình 1 khóa duy nhất so với mô hình tách 2 khóa?',
    explanation:
      'Play App Signing tách Upload Key (dùng trong máy phát triển/CI để xác thực bản nộp AAB, có thể yêu cầu reset nếu mất hoặc bị lộ) khỏi App Signing Key (được bảo vệ trong hạ tầng quản lý khóa an toàn của Google để ký các Split APK giao tới người dùng). Ngoài ra, Play App Signing còn hỗ trợ tính năng App Signing Key Upgrade giúp chuyển sang khóa mật mã mạnh hơn cho các lượt cài mới mà không làm đứt gãy chuỗi cập nhật.',
    theory:
      'Play App Signing nâng cao tính bền vững của chuỗi tin cậy App Signing thông qua kiến trúc tách khóa (Upload Key vs App Signing Key), khả năng reset Upload Key và cơ chế nâng cấp khóa định kỳ.',
    examTip:
      'Lợi thế vượt trội của Play App Signing so với tự giữ 1 Keystore duy nhất: cô lập rủi ro Upload Key + reset được Upload Key + hỗ trợ nâng cấp App Signing Key.',
    source: {
      name: 'Android Developers Official Documentation — Sign your app',
      url: 'https://developer.android.com/studio/publish/app-signing',
      license: 'CC BY 4.0',
    },
  },
  {
    id: 'SRC-RELEASE-19',
    topicId: 'MAD-RELEASE',
    difficulty: 'hard',
    keywords: ['App Store', 'IPA', 'Hotfix'],
    question:
      'Một đội ngũ muốn tích hợp cơ chế cập nhật nóng (OTA Hotfix) cho ứng dụng iOS đóng gói `.ipa` để tự tải mã thực thi mới từ máy chủ riêng nhằm thay đổi hoàn toàn tính năng ứng dụng mà không cần nộp lại lên App Store. Theo App Store Review Guidelines của Apple (mục 2.5.2), đánh giá nào là chính xác?',
    options: [
      'Được Apple khuyến khích áp dụng rộng rãi cho mọi ứng dụng nhằm giảm tải thời gian chờ duyệt và rút ngắn chu kỳ ra mắt tính năng mới.',
      'Vi phạm mục 2.5.2: ứng dụng không được tải hoặc chạy mã làm đổi tính năng cốt lõi nhằm né App Review, dễ bị gỡ.',
      'Được phép tự do tải và nạp động mọi thư viện mã nhị phân Swift/C++ từ máy chủ riêng miễn là bản `.ipa` gốc đã ký Distribution Certificate.',
      'Chỉ bị hạn chế đối với ứng dụng miễn phí; các ứng dụng có mô hình thuê bao trả phí được quyền tự tải mã thay đổi toàn bộ tính năng chính.',
    ],
    correctIndex: 1,
    hint: 'Apple quy định ứng dụng iOS phải tự chứa trong gói bundle đã kiểm duyệt — hành vi tải mã làm thay đổi chức năng cốt lõi nhằm né review sẽ bị xử lý ra sao?',
    explanation:
      'Mục 2.5.2 của App Store Review Guidelines quy định ứng dụng iOS phải tự chứa trong gói bundle của mình và không được tải xuống, cài đặt hay thực thi mã mới làm thay đổi các tính năng hoặc chức năng cốt lõi của ứng dụng nhằm né tránh App Review. Các giải pháp cập nhật linh hoạt hợp lệ (như Remote Config, feature flags hoặc script chạy trong WebKit/JavaScriptCore) không được phép làm sai lệch mục đích chính đã được duyệt của ứng dụng.',
    theory:
      'Chính sách App Store nghiêm cấm tải và thực thi mã thay đổi chức năng cốt lõi ngoài quy trình kiểm duyệt; chiến lược Hotfix hợp lệ trên iOS dựa trên Feature Flags, sửa lỗi phía backend hoặc nộp bản `.ipa` mới kèm Expedited Review.',
    examTip:
      'Đừng rơi vào bẫy "OTA tải mã nhị phân bỏ qua App Store Review": vi phạm trực tiếp mục 2.5.2 của Apple; hãy dùng Feature Flag/Remote Config hoặc nộp Hotfix qua Expedited Review.',
    source: {
      name: 'Apple Developer Documentation — App Store Review Guidelines',
      url: 'https://developer.apple.com/app-store/review/guidelines/',
      license: 'Apple Developer Docs',
    },
  },
  {
    id: 'SRC-RELEASE-20',
    topicId: 'MAD-RELEASE',
    difficulty: 'hard',
    keywords: ['Hotfix', 'Crashlytics', 'Crash Report', 'Versioning', 'Release Build'],
    question:
      'Khi đội ngũ phát hành nhanh một bản Hotfix (tăng `versionCode` / `CFBundleVersion` dù chỉ sửa vài dòng mã) cho Release Build có bật R8 (Android) hoặc biên dịch phát hành (iOS), vì sao pipeline CI/CD bắt buộc phải tải lên tệp ký hiệu mới (`mapping.txt` / `dSYM`) gắn đúng với mã định danh của riêng bản Hotfix đó thay vì tái sử dụng tệp ký hiệu của bản phát hành ngay trước đó?',
    options: [
      'Vì Firebase Crashlytics chỉ lưu trữ tệp ký hiệu của phiên bản cũ trong vòng 24 giờ kể từ lúc phát hành rồi tự động xóa toàn bộ lịch sử.',
      'Vì hệ điều hành Android và iOS bắt buộc tệp `mapping.txt` hoặc `dSYM` phải được nhúng công khai vào bản Hotfix thì mới cho phép cài đè.',
      'Vì mỗi lần build Release đều sinh bảng ánh xạ/UUID ký hiệu mới; dùng tệp bản trước sẽ giải mã sai tên hàm và số dòng Crash Report.',
      'Vì tệp `mapping.txt` và `dSYM` quyết định trực tiếp giá trị `versionCode` hiển thị cho người dùng trên Google Play và App Store Connect.',
    ],
    correctIndex: 2,
    hint: 'Ngay cả thay đổi rất nhỏ cũng có thể làm thay đổi địa chỉ biên dịch và tên lớp R8 đã làm rối; Crashlytics đối chiếu tệp ký hiệu theo mã định danh nào?',
    explanation:
      'Mỗi lần chạy R8 hoặc trình biên dịch Xcode cho một bản Release Build mới (kể cả Hotfix rất nhỏ) đều có thể tạo ra tập ánh xạ ký hiệu khác biệt và Build UUID riêng biệt. Firebase Crashlytics đối chiếu chính xác theo Build UUID / Mapping File ID của từng lần build; nếu thiếu bước tự động upload `mapping.txt` / `dSYM` mới trên CI cho bản Hotfix, các Crash Report mới sẽ không giải mã được hoặc trỏ sai dòng mã khi tái hiện sự cố.',
    theory:
      'Tệp giải mã ký hiệu (`mapping.txt` trên Android và `dSYM` trên iOS) gắn chặt 1-1 với đúng từng lần biên dịch Release Build; tự động hóa tải lên Crashlytics theo từng build/version là yêu cầu bắt buộc cho mọi bản phát hành lẫn Hotfix.',
    examTip:
      'Dù Hotfix chỉ sửa 1 dòng code, vẫn sinh ra `mapping.txt`/`dSYM` và Build UUID mới -> CI/CD bắt buộc phải upload symbol mới tương ứng cho mỗi bản build.',
    source: {
      name: 'Firebase Official Documentation — Get readable crash reports in Crashlytics',
      url: 'https://firebase.google.com/docs/crashlytics/get-deobfuscated-reports',
      license: 'CC BY 4.0',
    },
  },
];
