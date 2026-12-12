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
      'Viết mã nguồn giao diện Jetpack Compose và chạy bộ Unit Test trên máy chủ của Google.',
      'Sinh ra các tệp APK tối ưu theo từng cấu hình thiết bị và thực hiện ký số phân phối các tệp APK đó.',
      'Thiết kế biểu tượng ứng dụng và tự động dịch toàn bộ nội dung tiếp thị sang các ngôn ngữ quốc tế.',
      'Tạo tệp IPA tương thích với iPhone và gửi trực tiếp lên App Store Connect của Apple.',
    ],
    correctIndex: 1,
    explanation:
      'Tài liệu Android App Bundles định nghĩa AAB là định dạng xuất bản chứa toàn bộ mã đã biên dịch và tài nguyên, đồng thời ủy quyền (defer) khâu tạo APK tối ưu theo cấu hình thiết bị (APK generation) và ký số (signing) cho Google Play. Nhờ vậy nhà phát triển không cần tự xây dựng, ký và quản lý thủ công nhiều APK (Multiple APKs) cho từng kiến trúc CPU hay mật độ màn hình.',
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
      'Android chỉ yêu cầu ký số đối với các ứng dụng có thanh toán trực tuyến; ứng dụng miễn phí có thể cài tệp APK không ký.',
      'Khi phát hành tệp AAB lên Google Play, nhà phát triển không cần tạo Keystore hay ký bất kỳ chữ ký nào trước khi tải tệp lên Play Console.',
      'Khi phân phối tệp APK trên các kho ứng dụng ngoài Google Play, hệ điều hành Android sẽ tự động tạo khóa phát hành thay cho lập trình viên ngay lúc cài.',
      'Mọi tệp APK đều phải được ký số bằng chứng chỉ trước khi cài hoặc cập nhật; với AAB trên Google Play, nhà phát triển ký bằng upload key rồi Play App Signing đảm nhận phần ký phân phối, còn phân phối bằng APK ngoài Play thì phải tự ký thủ công.',
    ],
    correctIndex: 3,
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
      'Hệ điều hành dùng thông tin phiên bản để ngăn chặn việc hạ cấp ứng dụng (protect against downgrades), nhưng không tự áp đặt ràng buộc tương thích với các ứng dụng bên thứ ba — chính ứng dụng phải tự kiểm tra và thông báo cho người dùng.',
      'Hệ điều hành tự động hạ cấp ứng dụng về phiên bản cũ hơn mỗi khi phát hiện tỷ lệ crash tăng đột biến trên thiết bị.',
      'Hệ điều hành tự động nâng cấp đồng loạt mọi ứng dụng bên thứ ba liên quan mà không cần nhà phát triển khai báo tương thích.',
      'Hệ điều hành bỏ qua hoàn toàn thông tin phiên bản khi cài đặt và chỉ sử dụng chuỗi phiên bản để hiển thị trang trí trên màn hình chính.',
    ],
    correctIndex: 0,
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
      'Vì Debug Build không thể hiển thị hình ảnh hay hoạt ảnh trên màn hình điện thoại thật.',
      'Vì Debug Build luôn chạy nhanh hơn Release Build nên kết quả đo trên Debug Build sẽ lạc quan quá mức.',
      'Vì Debug Build bật cờ gỡ lỗi và chưa áp dụng tối ưu hóa mã nguồn R8 nên ứng dụng chạy chậm hơn đáng kể, không phản ánh hiệu năng thực tế người dùng nhận được.',
      'Vì Android Studio Profilers và Macrobenchmark chỉ hoạt động trên máy chủ đám mây chứ không chạy được với bản build có R8.',
    ],
    correctIndex: 2,
    explanation:
      'Debug Build giữ lại thông tin gỡ lỗi, tắt nhiều tối ưu hóa biên dịch và không bật R8 shrinking/optimization nên hiệu năng chậm hơn rõ rệt so với bản phát hành. Việc đo hiệu năng (benchmarking, đánh giá jank hay thời gian khởi động) trên Debug Build sẽ cho kết luận sai lệch; cần đo trên Release Build đã bật R8 (hoặc bản có thẻ profileable).',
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
      'Qua tệp nhật ký văn bản cục bộ `build.gradle.kts` và hộp thư rác trên trình duyệt web.',
      'Qua bảng điều khiển App Store Connect và công cụ TestFlight dành riêng cho hệ sinh thái iOS.',
      'Qua giao diện quản lý tệp trên điện thoại cá nhân của từng người dùng cuối mà không cần kết nối mạng.',
      'Qua bảng điều khiển Android vitals trong Google Play Console và qua Google Play Developer Reporting API.',
    ],
    correctIndex: 3,
    explanation:
      'Tài liệu Android vitals nêu rõ Google Play tổng hợp các chỉ số chất lượng kỹ thuật thực tế từ thiết bị người dùng (khi được người dùng đồng ý) và cung cấp cho nhà phát triển qua hai kênh chính thức: trực quan trên Android vitals dashboard trong Play Console, và tự động hóa tích hợp vào hệ thống giám sát nội bộ thông qua Google Play Developer Reporting API.',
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
      'Internal Testers có thể mời không giới hạn hàng triệu người lạ qua liên kết công khai, còn External Testers chỉ giới hạn tối đa 5 lập trình viên trong công ty.',
      'Internal Testers là các thành viên thuộc đội ngũ App Store Connect nhận bản dựng ngay không cần Beta App Review, còn External Testers (lên đến 10.000 người ngoài tổ chức) yêu cầu bản dựng đầu tiên của phiên bản qua bước Beta App Review của Apple.',
      'Internal Testers chỉ thử nghiệm được trên thiết bị Android, còn External Testers mới được cài đặt tệp `.ipa` trên iPhone.',
      'External Testers sử dụng bản dựng thử nghiệm vô thời hạn vĩnh viễn, còn bản dựng của Internal Testers sẽ tự xóa sau đúng 24 giờ.',
    ],
    correctIndex: 1,
    explanation:
      'Trên TestFlight của Apple, Internal Testers là các thành viên trong nhóm App Store Connect (tối đa 100 người) có thể nhận bản build `.ipa` nhanh chóng mà không cần chờ duyệt Beta App Review. Ngược lại, External Testers cho phép mời tối đa 10.000 người thử nghiệm bên ngoài (qua email hoặc public link) nhưng bản build đầu tiên của một phiên bản phải vượt qua Beta App Review, và mỗi bản build có hiệu lực tối đa 90 ngày.',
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
      'Để Crashlytics có thể giải mã (symbolicate) các địa chỉ bộ nhớ mã máy trong Crash Report thành tên hàm, tên tệp nguồn và số dòng đọc được.',
      'Để hệ điều hành iOS cho phép cài đặt tệp ứng dụng lên iPhone mà không cần chữ ký số của Apple.',
      'Để tăng kích thước gói tải về trên App Store nhằm lưu sẵn toàn bộ mã nguồn Swift gốc trên điện thoại người dùng.',
      'Để tắt hoàn toàn tính năng gom nhóm lỗi tự động và chỉ gửi thông báo văn bản thô không có stack trace.',
    ],
    correctIndex: 0,
    explanation:
      'Khi biên dịch ứng dụng iOS phát hành, mã nhị phân trên thiết bị bị lược bỏ bảng ký hiệu gỡ lỗi để giảm dung lượng và bảo mật, nên Crash Report thô chỉ chứa địa chỉ bộ nhớ khó đọc. Tải tệp dSYM tương ứng lên Firebase Crashlytics (thường tự động qua Xcode Run Script / upload-symbols) cho phép hệ thống symbolicate lại thành stack trace đầy đủ tên hàm và số dòng chính xác.',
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
      'Tải app chưa ký lên Google Play -> Phát hành Production -> Tạo Keystore -> Ký bằng Upload Key -> Tắt Play App Signing.',
      'Cấu hình Play App Signing -> Phát hành rộng rãi 100% -> Sinh APK bằng debug key -> Tạo Keystore -> Xóa tệp AAB.',
      'Tạo Upload Key và Keystore -> Ký ứng dụng (AAB) bằng Upload Key -> Cấu hình Play App Signing -> Tải ứng dụng lên Google Play -> Chuẩn bị và triển khai phát hành (roll out).',
      'Tạo Keystore bằng tài khoản người dùng cuối -> Đính kèm Keystore vào GitHub công khai -> Xuất tệp IPA -> Tải lên Google Play -> Ký lại bằng debug keystore.',
    ],
    correctIndex: 2,
    explanation:
      'Tài liệu "Sign your app" của Android Studio quy định trình tự tổng quan 5 bước cho ứng dụng mới: (1) Generate an upload key and keystore, (2) Sign your app with your upload key, (3) Configure Play App Signing, (4) Upload your app to Google Play, và (5) Prepare & roll out release. Không bao giờ có chuyện tải bản chưa ký lên rồi mới tạo Keystore hay dùng debug keystore.',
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
      'User-perceived crash rate dưới 1.09% và User-perceived ANR rate dưới 0.47% (cùng ngưỡng theo từng mẫu điện thoại là 8% cho mỗi chỉ số).',
      'User-perceived crash rate dưới 10% và User-perceived ANR rate dưới 5% trên tổng thể toàn bộ thiết bị.',
      'User-perceived crash rate dưới 0.01% và User-perceived ANR rate dưới 15% cho mọi ứng dụng di động.',
      'Android vitals không quy định bất kỳ ngưỡng số liệu cụ thể nào đối với tỷ lệ Crash hay tỷ lệ ANR trên Google Play.',
    ],
    correctIndex: 0,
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
      'Số lượng bình luận trên mạng xã hội và số lượng nhà phát triển đóng góp vào kho mã nguồn Git.',
      'Dung lượng ảnh chụp màn hình tiếp thị và số lượng ngôn ngữ được dịch trong phần mô tả cửa hàng.',
      'Tốc độ mạng Wi-Fi của nhà cung cấp viễn thông và loại cáp sạc mà người dùng cắm vào điện thoại.',
      'Tiêu thụ pin (Excessive partial wake locks — ngưỡng 5%, excessive battery usage trên Wear OS) và sử dụng bộ nhớ (Anonymous RSS + Swap, Bitmap memory usage), bên cạnh cảnh báo DEX Code Optimization.',
    ],
    correctIndex: 3,
    explanation:
      'Tài liệu Android vitals xác định 3 nhóm Core Vitals: (1) Stability (User-perceived crash rate & ANR rate), (2) Battery (Excessive partial wake locks với ngưỡng tổng thể 5%, và excessive battery usage trên đồng hồ Wear OS), và (3) Memory (Memory usage Anonymous RSS + Swap và Bitmap memory usage), đồng thời cảnh báo thêm về DEX Code Optimization của Release Build.',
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
      'Chỉ cho phép tách thành nhiều ứng dụng riêng lẻ có `applicationId` khác nhau để người dùng tải thủ công từng phần.',
      'Play Feature Delivery (phân phối mô-đun tính năng theo điều kiện hoặc theo yêu cầu) và Play Asset Delivery (phân phối tài nguyên dung lượng lớn tối ưu theo thiết bị).',
      'Yêu cầu người dùng tự giải nén tệp ZIP từ trình duyệt web ngoài rồi chép vào thư mục hệ thống bằng cáp USB.',
      'Tắt toàn bộ quy trình kiểm tra dung lượng của Google Play bằng cách chuyển tệp AAB ngược lại thành một tệp Universal APK.',
    ],
    correctIndex: 1,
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
      'Làm tăng dung lượng mã DEX thêm 25% để lưu bản sao dự phòng cho mọi lớp thư viện không sử dụng.',
      'Chỉ đổi tên biến cục bộ để đẹp mắt hơn mà không hề loại bỏ mã thừa hay cải thiện tốc độ khởi động ứng dụng.',
      'Loại bỏ mã/lớp không dùng, tối ưu bytecode DEX (inlining, loại nhánh thừa) giúp cải thiện tốc độ khởi động/RAM và đáp ứng ngưỡng DEX Code Optimization của Google Play (tối thiểu 25% tối ưu với ứng dụng có trên 10 MB mã DEX).',
      'Tự động vô hiệu hóa toàn bộ kiểm tra quyền riêng tư của hệ điều hành Android để ứng dụng khởi động nhanh hơn.',
    ],
    correctIndex: 2,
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
      'Ứng dụng sử dụng ngôn ngữ Swift hiện đại kết hợp giao diện SwiftUI thay vì dùng mã Objective-C cũ.',
      'Ứng dụng cung cấp tài khoản dùng thử đầy đủ kèm ghi chú hướng dẫn rõ ràng cho người kiểm duyệt trong App Store Connect.',
      'Ứng dụng giải thích minh bạch lý do xin quyền Camera/Vị trí trong Purpose Strings và có liên kết Chính sách Quyền riêng tư hợp lệ.',
      'Ứng dụng còn lỗi crash hoặc chứa nội dung giữ chỗ (placeholder), thiếu tài khoản demo cho màn hình đăng nhập, hoặc xin quyền truy cập dữ liệu nhạy cảm mà không mô tả mục đích rõ ràng.',
    ],
    correctIndex: 3,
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
      'Theo dõi lịch sử thay đổi mã nguồn theo từng phiên bản/tag phát hành, điều phối làm việc nhóm và làm nền tảng tự động hóa tích hợp, kiểm thử cũng như tạo bản vá Hotfix hoặc khôi phục trạng thái an toàn.',
      'Thay thế hoàn toàn máy chủ giám sát hiệu năng sản xuất để thu thập tỷ lệ ANR trên điện thoại của người dùng cuối.',
      'Tự động điều phối container hạ tầng đám mây mà không cần lưu trữ lịch sử thay đổi tệp mã nguồn.',
      'Đóng vai trò là kho ứng dụng công khai thay cho Google Play và App Store để người dùng cuối tải tệp cài đặt.',
    ],
    correctIndex: 0,
    explanation:
      'Git lưu trữ tập trung toàn bộ lịch sử thay đổi và các mốc tag phát hành chính xác (như `v2.1.0`), cho phép đội ngũ cộng tác song song, kích hoạt tự động hóa build/test trong CI/CD, và khi sản phẩm gặp sự cố có thể tách nhánh Hotfix từ đúng commit đã phát hành hoặc hoàn tác thay đổi lỗi một cách có kiểm soát.',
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
      'Vì Firebase Crashlytics chỉ hỗ trợ chạy trên hệ điều hành Windows và không biên dịch được cùng Debug Build.',
      'Vì việc bật Crashlytics trên Debug Build sẽ làm xóa vĩnh viễn tệp Release Keystore trên máy phát triển.',
      'Để tránh các lỗi crash phát sinh liên tục trong quá trình lập trình và gỡ lỗi cục bộ làm nhiễu chỉ số Crash-Free Users Rate và gây báo động giả trên bảng điều khiển Production.',
      'Vì Crashlytics yêu cầu tệp ứng dụng phải được người dùng cuối tải từ Google Play thì mới có thể khởi tạo SDK.',
    ],
    correctIndex: 2,
    explanation:
      'Trong lúc phát triển hàng ngày trên Debug Build, lập trình viên thường xuyên tạo ra crash thử nghiệm hoặc lỗi chưa hoàn thiện. Nếu các sự kiện này gửi chung vào dự án Firebase Production, chúng sẽ làm sai lệch tỷ lệ Crash-Free thực tế, tạo hàng loạt issue rác và kích hoạt cảnh báo giả. Giải pháp chuẩn là tắt collection ở Debug Build (qua cờ `firebase_crashlytics_collection_enabled` trong manifest của biến thể debug hoặc gọi `setCrashlyticsCollectionEnabled(!BuildConfig.DEBUG)`) hoặc tách hoàn toàn Firebase project theo môi trường.',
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
      'R8 Full Mode tự động tắt hoàn toàn việc làm rối tên lớp để giúp Crashlytics đọc stack trace mà không cần `mapping.txt`.',
      'R8 Full Mode tối ưu mạnh tay hơn (ví dụ không ngầm giữ constructor mặc định hay metadata generic `Signature` nếu không có quy tắc rõ ràng), dễ gây lỗi runtime/serialization trên Release Build; cần khai báo `-keep` rule chính xác, kiểm thử trực tiếp trên Release Build và tải `mapping.txt` lên Crashlytics.',
      'R8 Full Mode khiến tệp AAB không thể ký số bằng Upload Key trên hệ thống CI/CD.',
      'R8 Full Mode chỉ áp dụng cho Debug Build nên không ảnh hưởng đến hành vi runtime của bản phát hành tới người dùng.',
    ],
    correctIndex: 1,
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
      'Vì mọi điện thoại Android đều có chính xác 16 GB RAM khả dụng giống hệt nhau bất kể thông số nhà sản xuất công bố.',
      'Vì `ActivityManager.MemoryInfo.totalMem` dùng để tự động cấp thêm RAM vật lý cho ứng dụng mỗi khi vượt ngưỡng 2 GB.',
      'Vì Google Play chỉ tính ngưỡng bộ nhớ đối với ứng dụng chạy ở trạng thái Cached và bỏ qua hoàn toàn trạng thái Foreground hay Background.',
      'Vì RAM khả dụng thực tế thấp hơn RAM vật lý quảng cáo do phần cứng chiếm dụng (hardware carve-outs), nên cần log `totalMem` gắn với hồ sơ thiết bị để đối chiếu đúng phân tầng RAM và kiểm soát mức chiếm dụng bộ nhớ/bitmap tránh bị LMK thu hồi tiến trình hoặc ảnh hưởng hiển thị trên Google Play.',
    ],
    correctIndex: 3,
    explanation:
      'Tài liệu Android vitals giải thích rõ dung lượng RAM khả dụng cho hệ điều hành Android có thể thấp hơn mức RAM vật lý quảng cáo do phần cứng giữ riêng (ví dụ phân tầng 4 GB trong Android vitals bao phủ dải usable memory 3200–4800 MB). Do đó Google khuyến nghị truy vấn `ActivityManager.MemoryInfo.totalMem` trong pipeline analytics để phân loại đúng RAM tier và giám sát mức tiêu thụ Anonymous RSS + Swap cũng như Bitmap memory (ngưỡng 200 MB ở background/services) theo từng trạng thái ứng dụng.',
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
      'Tách biệt rủi ro lộ Upload Keystore trong CI/CD khỏi App Signing Key được Google bảo vệ trong hạ tầng chuẩn hóa, đồng thời hỗ trợ đặt lại Upload Key khi có sự cố và nâng cấp App Signing Key lên khóa mật mã mạnh hơn cho lượt cài đặt mới.',
      'Loại bỏ hoàn toàn chữ ký số mật mã trên các tệp APK được gửi tới thiết bị người dùng để tiết kiệm pin lúc cài đặt.',
      'Cho phép bất kỳ tài khoản nhà phát triển khác nào tải bản cập nhật ghi đè lên `applicationId` hiện có mà không cần xác thực khóa.',
      'Tự động sao chép khóa riêng tư của App Signing Key vào thư mục công khai của mọi tệp APK để lập trình viên dễ dàng trích xuất lại.',
    ],
    correctIndex: 0,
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
      'Hoàn toàn được Apple khuyến khích vì giúp bỏ qua quy trình App Review và tiết kiệm tài nguyên kiểm duyệt cho Apple.',
      'Vi phạm nghiêm trọng chính sách App Store: ứng dụng không được tự tải xuống, cài đặt hoặc thực thi mã làm thay đổi chức năng hay đặc tính cốt lõi của ứng dụng mà bỏ qua quy trình kiểm duyệt, có nguy cơ bị từ chối hoặc gỡ bỏ khỏi App Store.',
      'Được phép tự do tải và thực thi mọi thư viện mã nhị phân Swift/C++ từ máy chủ ngoài miễn là tệp `.ipa` ban đầu đã được ký bằng Distribution Certificate.',
      'Chỉ bị cấm đối với các ứng dụng miễn phí, còn các ứng dụng thu phí thuê bao hàng tháng được phép tự tải mã nhị phân thay đổi chức năng tùy ý.',
    ],
    correctIndex: 1,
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
      'Vì Firebase Crashlytics tự động xóa toàn bộ lịch sử Crash Report cũ sau mỗi 24 giờ nên phải tải lại tệp ký hiệu cũ.',
      'Vì hệ điều hành Android và iOS sẽ từ chối cài đặt bản Hotfix nếu tệp `mapping.txt` không được đóng gói công khai bên trong tệp cài đặt cho người dùng.',
      'Vì mỗi lần biên dịch Release Build — kể cả chỉ sửa một dòng mã Hotfix — đều sinh ra bảng ánh xạ tên làm rối/UUID ký hiệu hoàn toàn mới; dùng tệp ký hiệu của bản trước sẽ giải mã sai tên hàm và số dòng trong Crash Report, làm lệch hướng chẩn đoán sau phát hành.',
      'Vì tệp `mapping.txt` và `dSYM` chỉ có tác dụng thay đổi số phiên bản hiển thị trên Google Play và App Store chứ không liên quan tới stack trace.',
    ],
    correctIndex: 2,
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
