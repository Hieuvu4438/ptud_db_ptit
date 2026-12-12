import type { RawQuestion } from '../../types/quiz';

export const MAD_DEVICE_QUESTIONS: readonly RawQuestion[] = [
  {
    id: 'MAD-DEVICE-01',
    topicId: 'MAD-DEVICE',
    difficulty: 'easy',
    keywords: ['Device Capability', 'Camera'],
    question:
      'Trong tệp AndroidManifest.xml dưới đây, thuộc tính `android:required="false"` có ý nghĩa gì đối với việc phân phối ứng dụng trên Google Play?',
    codeSnippet: `<uses-feature
    android:name="android.hardware.camera"
    android:required="false" />`,
    options: [
      'Cho phép cài trên thiết bị có camera trước hoặc ngoài mà không cần khai báo thêm quyền `CAMERA` trong Manifest.',
      'Giữ ứng dụng hiển thị trên Google Play với máy tính bảng chỉ khi nhà sản xuất cài sẵn Google Play Services.',
      'Cho phép máy không có camera vẫn cài được ứng dụng; mã nguồn tự kiểm tra phần cứng lúc chạy.',
      'Ẩn ứng dụng khỏi các thiết bị không có camera sau và chỉ phân phối cho dòng máy có ống kính lấy nét tự động.',
    ],
    correctIndex: 2,
    hint: 'Phân biệt giữa điều kiện lọc thiết bị khi cài trên Play Store với cơ chế cấp quyền hay kiểm tra phần cứng ở runtime.',
    explanation:
      'Thuộc tính `android:required="false"` báo với Google Play rằng camera không phải điều kiện bắt buộc để cài đặt, nhờ đó thiết bị không có camera vẫn tải được và ứng dụng tự kiểm tra bằng `PackageManager.hasSystemFeature()` lúc chạy. Thẻ `<uses-feature>` không miễn việc khai báo quyền `CAMERA`, không phụ thuộc vào Google Play Services, còn hành vi lọc bỏ thiết bị thiếu camera thuộc về `android:required="true"`.',
    theory:
      'Thẻ `<uses-feature>` giúp Google Play lọc thiết bị tương thích theo năng lực phần cứng (Device Capability); đặt `required="false"` khi tính năng là tùy chọn và kiểm tra lại bằng `hasSystemFeature()` lúc chạy.',
    examTip:
      'Nhớ cặp đôi: `required="true"` -> Play Store lọc máy; `required="false"` -> vẫn cho cài nhưng code phải tự kiểm tra phần cứng.',
  },
  {
    id: 'MAD-DEVICE-02',
    topicId: 'MAD-DEVICE',
    difficulty: 'easy',
    keywords: ['Permission', 'Runtime Permission'],
    question:
      'Trong mô hình phân quyền của Android (từ Android 6.0 / API 23 trở lên), nhóm quyền nào sau đây là Dangerous Permission bắt buộc phải xin tại thời điểm chạy (Runtime Permission)?',
    options: [
      'Quyền truy cập Camera (`CAMERA`) và vị trí chính xác (`ACCESS_FINE_LOCATION`).',
      'Quyền kết nối Internet (`INTERNET`) và đọc trạng thái mạng (`ACCESS_NETWORK_STATE`).',
      'Quyền rung thiết bị (`VIBRATE`) và thay đổi trạng thái âm lượng (`MODIFY_AUDIO_SETTINGS`).',
      'Quyền nhận sự kiện khởi động (`RECEIVE_BOOT_COMPLETED`) và giữ CPU thức (`WAKE_LOCK`).',
    ],
    correctIndex: 0,
    hint: 'Hãy nghĩ xem nhóm quyền nào đụng trực tiếp đến quyền riêng tư và dữ liệu nhạy cảm của người dùng thay vì tài nguyên hệ thống thông thường.',
    explanation:
      '`CAMERA` và `ACCESS_FINE_LOCATION` thuộc nhóm Dangerous (Runtime) Permission vì tác động trực tiếp đến quyền riêng tư và dữ liệu nhạy cảm của người dùng, nên chỉ được cấp khi người dùng đồng ý qua hộp thoại runtime. Các quyền trong ba phương án còn lại (`INTERNET`, `ACCESS_NETWORK_STATE`, `VIBRATE`, `MODIFY_AUDIO_SETTINGS`, `RECEIVE_BOOT_COMPLETED`, `WAKE_LOCK`) đều là Normal (Install-time) Permission, được hệ thống tự cấp khi cài đặt.',
    theory:
      'Android chia quyền thành Install-time (Normal/Signature — tự cấp khi cài) và Runtime (Dangerous — liên quan dữ liệu riêng tư/cảm biến nhạy cảm như Camera, Location, Contacts, Microphone, buộc xin lúc chạy).',
    examTip:
      'Mẹo nhớ nhanh: `INTERNET` là Normal Permission (không hiện popup xin quyền); hễ đụng tới dữ liệu cá nhân hoặc phần cứng thu thập như Camera/GPS/Mic thì là Runtime Permission.',
  },
  {
    id: 'MAD-DEVICE-03',
    topicId: 'MAD-DEVICE',
    difficulty: 'easy',
    keywords: ['Camera', 'Permission'],
    question:
      'Ứng dụng mạng xã hội chỉ cần cho người dùng chụp một bức ảnh đại diện hoặc chọn ảnh có sẵn từ thư viện mà không cần tùy biến giao diện camera. Giải pháp nào vừa đơn giản vừa hạn chế phải xin quyền nhạy cảm?',
    options: [
      'Tích hợp trực tiếp Camera2 API mức thấp để tự quản lý phiên chụp, ống kính và vùng đệm cảm biến ảnh.',
      'Xin đồng thời quyền `CAMERA` và `READ_MEDIA_IMAGES` để tự dựng giao diện chụp cùng bộ duyệt thư viện.',
      'Truy vấn trực tiếp bảng `MediaStore.Images` trên bộ nhớ chia sẻ bằng `ContentResolver` ngay lúc mở app.',
      'Ủy quyền cho ứng dụng Camera hệ thống qua Intent hoặc dùng Android Photo Picker.',
    ],
    correctIndex: 3,
    hint: 'Khi không cần custom UI, liệu ứng dụng có thể nhờ một thành phần hệ thống thực hiện hộ thao tác chụp/chọn rồi nhận lại URI không?',
    explanation:
      'Ủy quyền qua System Intent (`ACTION_IMAGE_CAPTURE` / `TakePicture`) hoặc Android Photo Picker cho phép ứng dụng hệ thống xử lý chụp/chọn ảnh và trả về URI kết quả mà ứng dụng không cần xin trực tiếp quyền `CAMERA` hay quyền đọc toàn bộ thư viện ảnh. Camera2 API quá phức tạp cho nhu cầu đơn giản; tự dựng giao diện chụp/duyệt hay truy vấn `MediaStore.Images` đều buộc xin thêm Runtime Permission không cần thiết.',
    theory:
      'Khi không cần giao diện chụp tùy biến hay xử lý khung hình thời gian thực, ủy quyền qua System Intent hoặc Photo Picker là thực hành chuẩn giúp giảm quyền cần xin và tăng độ tin cậy với người dùng.',
    examTip:
      'Thấy đề nhắc "chỉ cần chụp/chọn ảnh cơ bản, không cần custom UI" -> chọn System Intent / Photo Picker (không cần xin quyền Camera/Storage).',
  },
  {
    id: 'MAD-DEVICE-04',
    topicId: 'MAD-DEVICE',
    difficulty: 'easy',
    keywords: ['Location', 'GPS', 'Battery'],
    question:
      'So với định vị bằng trạm phát sóng di động (Cell Tower) và Wi-Fi, đặc điểm nổi bật của định vị vệ tinh GPS là gì?',
    options: [
      'Tiêu thụ ít năng lượng hơn Wi-Fi và khóa vị trí nhanh hơn hẳn khi ở trong tòa nhà cao tầng hoặc hầm kín.',
      'Đạt độ chính xác cao nhất ở ngoài trời thoáng nhưng tốn pin hơn và suy hao mạnh trong nhà.',
      'Phụ thuộc hoàn toàn vào kết nối 4G/5G đang bật vì chip GPS không thể tự thu tín hiệu vệ tinh khi ngoại tuyến.',
      'Chủ yếu phù hợp xác định vị trí cấp quận/thành phố với sai số hàng trăm mét đến vài kilômét.',
    ],
    correctIndex: 1,
    hint: 'So sánh bản chất vật lý của sóng vệ tinh tầm nhìn thẳng với sóng Wi-Fi/Cell về độ chính xác, mức ăn pin và khả năng xuyên tường.',
    explanation:
      'GPS nhận tín hiệu trực tiếp từ các vệ tinh nên cho độ chính xác cao (thường vài mét) khi ở ngoài trời thoáng, nhưng cần thời gian chốt tín hiệu (TTFF), dễ bị suy hao trong nhà/tầng hầm và tiêu tốn pin cao hơn Wi-Fi/Cell. Ngược lại, định vị nhanh trong nhà và ít hao pin là ưu điểm của Wi-Fi/Cell; phần cứng GPS vẫn thu sóng vệ tinh khi không có 4G/5G (mạng chỉ hỗ trợ A-GPS chốt nhanh hơn); còn sai số cấp quận/thành phố là đặc điểm của Cell Tower.',
    theory:
      'GPS cho độ chính xác cao ngoài trời nhưng hao pin và yếu trong nhà; Wi-Fi và Cell triangulation nhanh hơn, ít hao pin hơn và hoạt động tốt trong đô thị/trong nhà nhưng độ chính xác thấp hơn.',
    examTip:
      'GPS = chính xác cao ngoài trời + hao pin + kém trong nhà; Wi-Fi/Cell = nhanh, tiết kiệm pin, độ chính xác trung bình đến thô.',
  },
  {
    id: 'MAD-DEVICE-05',
    topicId: 'MAD-DEVICE',
    difficulty: 'easy',
    keywords: ['Sensor', 'Accelerometer'],
    question:
      'Cảm biến gia tốc kế (Accelerometer) trên điện thoại di động đo đại lượng vật lý nào và thường được dùng cho tính năng nào sau đây?',
    options: [
      'Đo cường độ từ trường Trái Đất theo 3 trục tọa độ để xác định hướng Bắc cho ứng dụng la bàn.',
      'Đo vận tốc góc quay quanh 3 trục thiết bị (rad/s) để theo dõi xoay mượt trong trò chơi 3D.',
      'Đo gia tốc tuyến tính theo 3 trục X, Y, Z (gồm cả trọng lực) để phát hiện lắc máy hoặc xoay hướng.',
      'Đo sự thay đổi áp suất khí quyển xung quanh thiết bị nhằm ước lượng độ cao tương đối khi leo tầng.',
    ],
    correctIndex: 2,
    hint: 'Từ gốc "acceleration" chỉ tốc độ thay đổi vận tốc thẳng; hãy nhớ cảm biến này còn chịu ảnh hưởng thường trực của lực hút Trái Đất.',
    explanation:
      'Accelerometer đo gia tốc tuyến tính tác động lên thiết bị theo 3 trục tọa độ X, Y, Z (đơn vị m/s²), bao gồm cả gia tốc trọng trường (~9.81 m/s²), nên rất phù hợp cho phát hiện lắc máy (shake detection), đếm bước hoặc nhận diện hướng nghiêng. Ngược lại, đo từ trường là Magnetometer, đo vận tốc góc quay (rad/s) là Gyroscope, còn đo áp suất khí quyển là Barometer.',
    theory:
      'Accelerometer là cảm biến chuyển động đo gia tốc tuyến tính 3 trục (X, Y, Z) cộng thành phần trọng lực; nền tảng cho shake detection, step counting và nhận biết hướng đặt thiết bị.',
    examTip:
      'Phân biệt cảm biến: Accelerometer = gia tốc tuyến tính (m/s²), Magnetometer = từ trường, Proximity = tiệm cận, Barometer = áp suất.',
  },
  {
    id: 'MAD-DEVICE-06',
    topicId: 'MAD-DEVICE',
    difficulty: 'easy',
    keywords: ['Sensor', 'Gyroscope', 'Accelerometer'],
    question:
      'Điểm khác biệt cốt lõi giữa cảm biến con quay hồi chuyển (Gyroscope) và gia tốc kế (Accelerometer) là gì?',
    options: [
      'Gyroscope đo vận tốc góc quanh 3 trục (rad/s), còn Accelerometer đo gia tốc tuyến tính (m/s²).',
      'Gyroscope đo góc nghiêng tuyệt đối so với phương thẳng đứng, còn Accelerometer chỉ đo tốc độ xoay ngang.',
      'Gyroscope tích hợp sẵn mốc hướng Bắc từ trường Trái Đất, còn Accelerometer cần hiệu chuẩn theo tín hiệu GPS.',
      'Gyroscope chỉ hoạt động trên hai trục X và Y khi đặt phẳng, còn Accelerometer đo đầy đủ ba trục không gian.',
    ],
    correctIndex: 0,
    hint: 'Đối chiếu hai đại lượng vật lý đặc trưng của từng cảm biến: một cái đo tốc độ xoay (rad/s), cái kia đo gia tốc thẳng (m/s²).',
    explanation:
      'Gyroscope đo tốc độ quay (vận tốc góc, đơn vị rad/s) quanh ba trục X, Y, Z nên phản hồi mượt với chuyển động xoay trong game, AR/VR hay chống rung; trong khi Accelerometer đo gia tốc tuyến tính (m/s²) chịu tác động của trọng lực. Gyroscope không tự cho góc tuyệt đối hay hướng Bắc (cần tích phân và dễ trôi góc), và cả hai đều là cảm biến MEMS 3 trục hoạt động cục bộ không cần GPS.',
    theory:
      'Gyroscope đo vận tốc góc (angular velocity — rad/s) quanh 3 trục, tối ưu cho theo dõi chuyển động xoay tức thời; Accelerometer đo gia tốc tuyến tính (m/s²) theo 3 trục.',
    examTip:
      'Mẹo nhớ từ khóa tiếng Anh: Accelerometer -> Acceleration (gia tốc tuyến tính); Gyroscope -> Rotation rate / Angular velocity (vận tốc góc xoay).',
  },
  {
    id: 'MAD-DEVICE-07',
    topicId: 'MAD-DEVICE',
    difficulty: 'easy',
    keywords: ['Runtime Permission', 'Permission'],
    question:
      'Theo nguyên tắc đặc quyền tối thiểu (Principle of Least Privilege) và xin quyền đúng ngữ cảnh (Just-in-time), thời điểm tốt nhất để ứng dụng xin quyền truy cập Microphone là khi nào?',
    options: [
      'Ngay tại màn hình Splash Screen lần đầu khởi chạy để gom mọi hộp thoại quyền vào một bước duy nhất.',
      'Trong bước hướng dẫn Onboarding sau khi cài đặt nhằm tránh làm gián đoạn thao tác người dùng về sau.',
      'Ngay sau khi đăng nhập thành công bằng cách kiểm tra hàng loạt các quyền chưa cấp trên màn hình chính.',
      'Ngay khi người dùng chủ động nhấn vào nút ghi âm hoặc bắt đầu gửi tin nhắn thoại.',
    ],
    correctIndex: 3,
    hint: 'Người dùng sẵn sàng đồng ý cấp quyền nhất khi họ thấy rõ mối liên hệ trực tiếp giữa thao tác vừa bấm với quyền hệ thống đang hỏi.',
    explanation:
      'Xin quyền đúng ngữ cảnh (Just-in-time) ngay khi người dùng nhấn nút ghi âm giúp họ hiểu lập tức lý do cần Microphone, nâng cao tỷ lệ đồng ý và tôn trọng quyền riêng tư. Việc xin gom ngay tại Splash Screen, trong Onboarding hoặc ngay sau khi đăng nhập khiến người dùng chưa thấy giá trị trực tiếp của quyền nên dễ từ chối và giảm độ tin cậy của ứng dụng.',
    theory:
      'Nguyên tắc Least Privilege & Just-in-time Permission: chỉ khai báo quyền thật sự cần thiết và chỉ yêu cầu Runtime Permission tại đúng thời điểm người dùng tương tác với tính năng tương ứng.',
    examTip:
      'Trong đề thi UX/Permission, thấy đáp án "xin quyền ngay khi user bấm vào tính năng cần quyền đó" luôn là chuẩn mực.',
  },
  {
    id: 'MAD-DEVICE-08',
    topicId: 'MAD-DEVICE',
    difficulty: 'easy',
    keywords: ['Sensor', 'Battery', 'Gyroscope'],
    question:
      'Vì sao lập trình viên cần gọi `sensorManager.unregisterListener(this)` trong phương thức vòng đời `onPause()` (hoặc `onStop()`) khi sử dụng Accelerometer hoặc Gyroscope?',
    options: [
      'Để xóa bộ đệm FIFO phần cứng của cảm biến nhằm tránh đọc nhầm mẫu cũ khi Activity quay lại Foreground.',
      'Để tránh cảm biến tiếp tục lấy mẫu và đánh thức CPU khi rời màn hình, gây hao pin nhanh.',
      'Để hệ điều hành giải phóng khóa độc quyền cảm biến vì mỗi thời điểm chỉ một tiến trình được đọc MEMS.',
      'Để ngăn `SensorManager` ném ngoại lệ `IllegalStateException` mỗi khi Activity đi qua trạng thái `onStop()`.',
    ],
    correctIndex: 1,
    hint: 'Cảm biến phần cứng có tự tắt khi Activity không còn hiển thị không? Điều gì xảy ra với CPU và pin nếu luồng sự kiện vẫn chạy?',
    explanation:
      'Cảm biến phần cứng như Accelerometer và Gyroscope không tự động tắt khi Activity mất tiêu điểm; nếu không hủy đăng ký listener trong `onPause()`/`onStop()`, luồng callback vẫn chạy liên tục khiến CPU không thể nghỉ và làm cạn pin nhanh, đồng thời dễ rò rỉ tham chiếu Activity. Nhiều ứng dụng vẫn có thể cùng đăng ký nghe cảm biến mà không khóa độc quyền, và Android cũng không ném `IllegalStateException` nếu quên hủy đăng ký.',
    theory:
      'Mọi tài nguyên phần cứng (Sensor listener, Camera, Location updates) phải được gắn chặt với vòng đời UI: đăng ký khi cần hiển thị (`onResume`/`onStart`) và giải phóng ngay khi rời màn hình (`onPause`/`onStop`) để tối ưu pin.',
    examTip:
      'Quy tắc cặp đôi vòng đời Sensor: `registerListener()` trong `onResume()` <-> `unregisterListener()` trong `onPause()`.',
  },
  {
    id: 'MAD-DEVICE-09',
    topicId: 'MAD-DEVICE',
    difficulty: 'easy',
    keywords: ['Location', 'Permission', 'GPS'],
    question:
      'Trên Android 12 (API 31) trở lên, khi ứng dụng yêu cầu quyền vị trí chính xác (`ACCESS_FINE_LOCATION`), người dùng có thêm lựa chọn quan trọng nào trên hộp thoại hệ thống?',
    options: [
      'Chỉ cấp quyền vị trí gần đúng (Approximate) thay vì vị trí chính xác (Precise).',
      'Cấp gộp đồng thời quyền vị trí chạy nền (`ACCESS_BACKGROUND_LOCATION`) ngay trong cùng hộp thoại.',
      'Giới hạn ứng dụng chỉ được lấy tọa độ qua Wi-Fi và tắt hoàn toàn quyền đọc dữ liệu từ trạm Cell Tower.',
      'Bật chế độ giả lập tọa độ ngẫu nhiên (Mock Location) cho riêng ứng dụng đó ở cấp hệ điều hành.',
    ],
    correctIndex: 0,
    hint: 'Android 12 tăng cường kiểm soát độ chi tiết vị trí bằng một nút gạt giữa hai mức độ chính xác ngay trên hộp thoại xin quyền.',
    explanation:
      'Từ Android 12+, hộp thoại quyền vị trí cho phép người dùng gạt chọn giữa "Precise" (vị trí chính xác vài mét) và "Approximate" (vị trí gần đúng bán kính vài trăm mét đến ~3km) dù ứng dụng yêu cầu `ACCESS_FINE_LOCATION`. Quyền `ACCESS_BACKGROUND_LOCATION` luôn phải xin tách biệt sang bước riêng; hộp thoại cũng không tách riêng Wi-Fi/Cell hay bật Mock Location cho từng ứng dụng.',
    theory:
      'Android phân biệt `ACCESS_COARSE_LOCATION` (vị trí gần đúng theo mạng/Wi-Fi) và `ACCESS_FINE_LOCATION` (vị trí chính xác theo GPS + cảm biến); từ Android 12+ người dùng có quyền hạ xuống Approximate dù app xin Fine.',
    examTip:
      'Android 12+ cho phép user chọn Approximate ngay cả khi app xin Fine -> ứng dụng phải sẵn sàng hoạt động được với Coarse Location.',
  },
  {
    id: 'MAD-DEVICE-10',
    topicId: 'MAD-DEVICE',
    difficulty: 'easy',
    keywords: ['Granted/Denied', 'Runtime Permission', 'Camera'],
    question:
      'Trong ứng dụng thương mại điện tử có tính năng tìm kiếm sản phẩm bằng quét mã vạch qua Camera, nếu người dùng chọn "Từ chối" (Denied) quyền `CAMERA`, cách xử lý chuẩn theo nguyên tắc Graceful Degradation là gì?',
    options: [
      'Hiển thị hộp thoại khóa màn hình yêu cầu người dùng bấm "Đồng ý" hoặc thoát hoàn toàn khỏi ứng dụng.',
      'Gọi lại `RequestPermission` ngay trong callback bị từ chối cho tới khi người dùng đồng ý hoặc hết lượt hỏi.',
      'Báo nhẹ rằng quét mã tạm chưa dùng được và giữ nguyên các luồng tìm kiếm bằng văn bản hoạt động bình thường.',
      'Tự động chuyển hướng ngay sang màn hình App Settings của hệ thống ngay sau lần từ chối đầu tiên.',
    ],
    correctIndex: 2,
    hint: '"Graceful Degradation" nghĩa là chỉ suy giảm đúng tính năng phụ thuộc tài nguyên bị thiếu, không phá vỡ trải nghiệm chung của ứng dụng.',
    explanation:
      'Graceful Degradation (suy giảm nhẹ nhàng) yêu cầu khi quyền `CAMERA` bị từ chối, ứng dụng chỉ tạm vô hiệu hóa tính năng quét mã, thông báo ngắn gọn và giữ các luồng khác (như gõ tên hoặc nhập mã sản phẩm) hoạt động bình thường. Ép thoát app hay lặp lại hộp thoại liên tục gây trải nghiệm tệ; còn tự đẩy ngay sang App Settings ở lần từ chối đầu tiên cũng không đúng luồng UX chuẩn vì vẫn còn cơ hội giải thích rationale khi người dùng bấm lại tính năng.',
    theory:
      'Khi Runtime Permission bị Denied, ứng dụng phải áp dụng Graceful Degradation: không crash, không ép thoát app, giải thích rõ giá trị của quyền và cung cấp luồng dự phòng nếu có.',
    examTip:
      'Bất kỳ đáp án nào khuyên "đóng app", "crash có chủ đích" hay "spam popup vô hạn" khi bị Denied đều là bẫy cần loại ngay.',
  },
  {
    id: 'MAD-DEVICE-11',
    topicId: 'MAD-DEVICE',
    difficulty: 'medium',
    keywords: ['Device Capability', 'Camera'],
    question:
      'Đoạn mã Kotlin dưới đây thực hiện kiểm tra điều gì trước khi khởi chạy tính năng quét mã QR, và mục đích của nó là gì?',
    codeSnippet: `val hasCamera = context.packageManager.hasSystemFeature(
    PackageManager.FEATURE_CAMERA_ANY
)
if (!hasCamera) {
    showManualCodeInput()
}`,
    options: [
      'Kiểm tra xem người dùng đã cấp Runtime Permission `CAMERA` hay chưa để quyết định mở luồng nhập tay.',
      'Kiểm tra xem có ứng dụng Camera hệ thống nào xử lý được `ACTION_IMAGE_CAPTURE` trên máy hay không.',
      'Kiểm tra xem camera sau của thiết bị có đang rảnh hay đang bị tiến trình khác chiếm giữ lúc chạy hay không.',
      'Kiểm tra lúc chạy xem thiết bị có ít nhất một phần cứng camera hay không để chuyển sang nhập tay nếu thiếu.',
    ],
    correctIndex: 3,
    hint: 'Chú ý tên phương thức `hasSystemFeature` và hằng số `FEATURE_CAMERA_ANY`: nó đang hỏi năng lực phần cứng hay trạng thái cấp quyền?',
    explanation:
      '`PackageManager.hasSystemFeature(PackageManager.FEATURE_CAMERA_ANY)` kiểm tra năng lực phần cứng thiết bị (có ít nhất một camera trước, sau hoặc gắn ngoài hay không) tại runtime; nếu thiết bị không có camera thì chuyển sang giao diện nhập mã thủ công. Kiểm tra quyền phải dùng `ContextCompat.checkSelfPermission()`, kiểm tra ứng dụng xử lý Intent dùng `resolveActivity()`, còn trạng thái bận của ống kính do `CameraManager` quản lý.',
    theory:
      'Kiểm tra Device Capability tại runtime bằng `PackageManager.hasSystemFeature()` giúp ứng dụng thích nghi linh hoạt trên các thiết bị thiếu phần cứng đặc thù (như máy tính bảng không camera sau, Chromebook, Android TV).',
    examTip:
      'Phân biệt rõ: `hasSystemFeature()` = kiểm tra CÓ PHẦN CỨNG không; `checkSelfPermission()` = kiểm tra CÓ QUYỀN TRUY CẬP không.',
  },
  {
    id: 'MAD-DEVICE-12',
    topicId: 'MAD-DEVICE',
    difficulty: 'medium',
    keywords: ['Camera', 'Device Capability', 'Runtime Permission'],
    question:
      'Trong tình huống nào sau đây đội ngũ phát triển nên tích hợp thư viện CameraX (Android) hoặc AVFoundation (iOS) và xin trực tiếp quyền `CAMERA` thay vì dùng System Camera Intent?',
    options: [
      'Khi ứng dụng chỉ cần chụp một ảnh hóa đơn tĩnh rồi nhận đường dẫn tệp ảnh từ hệ thống để đính kèm biểu mẫu.',
      'Khi ứng dụng cần khung ngắm tùy biến (overlay) và phân tích khung hình trực tiếp để quét QR hoặc eKYC.',
      'Khi ứng dụng cần tối ưu kích thước tệp cài đặt và tránh phải xử lý trạng thái từ chối quyền `CAMERA`.',
      'Khi ứng dụng chỉ cần cho phép người dùng chọn nhiều ảnh có sẵn trong thư viện và cắt khung avatar.',
    ],
    correctIndex: 1,
    hint: 'Hãy cân nhắc xem tác vụ nào đòi hỏi nhúng trực tiếp luồng preview vào giao diện và đọc từng frame theo thời gian thực.',
    explanation:
      'CameraX (Android) và AVFoundation (iOS) là lựa chọn phù hợp khi ứng dụng cần nhúng preview tùy biến, vẽ khung ngắm overlay (quét QR/mã vạch, chụp CCCD/eKYC, AR) hoặc phân tích từng khung hình thời gian thực qua `ImageAnalysis` — và điều này buộc xin Runtime Permission `CAMERA`. Với chụp ảnh tĩnh đính kèm biểu mẫu, tránh xin quyền `CAMERA`, hay chọn ảnh từ thư viện, dùng System Intent hoặc Photo Picker đơn giản và an toàn hơn nhiều.',
    theory:
      'Chọn chiến lược Camera theo yêu cầu nghiệp vụ: System Intent/Photo Picker cho tác vụ chụp/chọn đơn giản (không cần quyền `CAMERA`); CameraX/AVFoundation cho custom preview, real-time image analysis và điều khiển sâu.',
    examTip:
      'Thấy từ khóa "custom preview", "overlay", "real-time barcode/QR/eKYC" -> CameraX / AVFoundation + quyền `CAMERA`.',
  },
  {
    id: 'MAD-DEVICE-13',
    topicId: 'MAD-DEVICE',
    difficulty: 'medium',
    keywords: ['Location', 'GPS', 'Battery'],
    question:
      'So với việc làm việc trực tiếp với `LocationManager` truyền thống của Android framework, ưu điểm kiến trúc lớn nhất của `FusedLocationProviderClient` là gì?',
    options: [
      'Cho phép lấy tọa độ chính xác trong nền mà không cần xin thêm `ACCESS_BACKGROUND_LOCATION` trên Android 10+.',
      'Bỏ qua hoàn toàn dữ liệu Wi-Fi và Cell Tower để ưu tiên khóa tín hiệu vệ tinh GPS nhanh hơn trong mọi điều kiện.',
      'Tự động hợp nhất GPS, Wi-Fi, Cell và cảm biến theo mức ưu tiên để cân bằng độ chính xác và mức tiêu thụ pin.',
      'Tự động cung cấp sẵn bộ đệm bản đồ vector ngoại tuyến của Google Maps giúp giảm lưu lượng mạng khi điều hướng.',
    ],
    correctIndex: 2,
    hint: 'Từ "Fused" (hợp nhất) trong tên API gợi ý cách nó kết hợp nhiều nguồn tín hiệu vị trí thay vì bắt bạn tự chọn từng provider thủ công.',
    explanation:
      '`FusedLocationProviderClient` (thuộc Google Play Services) cung cấp một API thống nhất, tự động kết hợp nhiều nguồn tín hiệu (GPS, Wi-Fi, mạng di động, cảm biến chuyển động) theo mức `Priority` yêu cầu để vừa đạt độ chính xác phù hợp vừa tối ưu pin. API này vẫn bắt buộc xin đầy đủ quyền vị trí (kể cả background nếu chạy nền), không chỉ dùng riêng GPS và không phải thư viện bản đồ vector ngoại tuyến.',
    theory:
      'Fused Location Provider là giải pháp khuyến nghị chuẩn trên Android: trừu tượng hóa việc chọn provider (GPS/Network) và tự động tối ưu pin bằng cách chia sẻ/hợp nhất dữ liệu vị trí cấp hệ thống.',
    examTip:
      'Cứ thấy bài toán "cân bằng độ chính xác vị trí và tiết kiệm pin trên Android" -> ưu tiên `FusedLocationProviderClient`.',
  },
  {
    id: 'MAD-DEVICE-14',
    topicId: 'MAD-DEVICE',
    difficulty: 'medium',
    keywords: ['Runtime Permission', 'Granted/Denied', 'Permission'],
    question:
      'Xét đoạn mã kiểm tra luồng xin quyền Kotlin dưới đây. Khi nào nhánh `shouldShowRequestPermissionRationale(...)` trả về `true` và ứng dụng nên làm gì trong nhánh đó?',
    codeSnippet: `when {
    ContextCompat.checkSelfPermission(this, Manifest.permission.CAMERA) ==
        PackageManager.PERMISSION_GRANTED -> openCamera()
    shouldShowRequestPermissionRationale(Manifest.permission.CAMERA) ->
        showRationaleDialog()
    else -> requestPermissionLauncher.launch(Manifest.permission.CAMERA)
}`,
    options: [
      'Khi người dùng đã từng từ chối trước đó (chưa bị khóa vĩnh viễn); nên giải thích lý do cần quyền trước khi xin lại.',
      'Ngay lần đầu tiên mở ứng dụng chưa từng hỏi quyền; nên hiển thị chính sách quyền riêng tư trước khi gọi launcher.',
      'Khi người dùng đã từ chối vĩnh viễn ("Don\'t ask again"); nên giải thích và mở trực tiếp trang App Settings.',
      'Ngay sau khi quyền vừa được cấp một lần ("Only this time"); nên nhắc người dùng chuyển sang cấp quyền lâu dài.',
    ],
    correctIndex: 0,
    hint: 'Hàm này chỉ trả về `true` ở trạng thái trung gian: người dùng đã từ chối trước đó nhưng hệ thống vẫn còn cho phép hiện lại hộp thoại.',
    explanation:
      '`shouldShowRequestPermissionRationale()` trả về `true` khi người dùng từng từ chối quyền ở lần trước nhưng chưa bị chặn vĩnh viễn; lúc này ứng dụng nên hiển thị hộp thoại giải thích ngắn gọn lợi ích của quyền (Educational UI / Rationale) rồi mới xin lại. Ở lần xin đầu tiên, khi quyền đang được cấp (kể cả One-time), hoặc khi đã bị từ chối vĩnh viễn ("Don\'t ask again"), hàm này đều trả về `false`.',
    theory:
      'Luồng xin Runtime Permission chuẩn gồm 4 bước: kiểm tra `checkSelfPermission` -> nếu chưa có thì kiểm tra `shouldShowRequestPermissionRationale` -> hiện UI giải thích nếu `true` -> gọi `ActivityResultContracts.RequestPermission` và xử lý Granted/Denied.',
    examTip:
      '`shouldShowRequestPermissionRationale == true` CHỈ xảy ra khi user đã từ chối trước đó và vẫn còn cơ hội xin lại.',
  },
  {
    id: 'MAD-DEVICE-15',
    topicId: 'MAD-DEVICE',
    difficulty: 'medium',
    keywords: ['Runtime Permission', 'Granted/Denied'],
    question:
      'Từ Android 11 (API 30) trở lên, nếu người dùng từ chối cùng một quyền Runtime Permission hai lần liên tiếp, hệ điều hành xem đó là trạng thái "Permanently Denied". Hành vi của hệ thống và cách ứng dụng nên xử lý tiếp theo là gì?',
    options: [
      'Hệ thống chặn hẳn mọi lời gọi `checkSelfPermission()` bằng `SecurityException`; ứng dụng buộc phải khởi động lại tiến trình.',
      'Hệ thống vẫn hiện hộp thoại ở lần thứ ba kèm cảnh báo đỏ; ứng dụng chỉ cần đợi 24 giờ sau rồi gọi lại launcher.',
      'Hệ thống tự động hạ quyền đó xuống mức One-time Permission; ứng dụng phải yêu cầu lại mỗi khi Activity vào `onResume()`.',
      'Các lần gọi xin quyền sau bị từ chối âm thầm không hiện popup; ứng dụng nên giải thích và dẫn sang App Settings khi người dùng muốn bật lại.',
    ],
    correctIndex: 3,
    hint: 'Khi OS không còn cho phép hiện hộp thoại xin quyền nữa, chỉ còn một nơi duy nhất mà người dùng có thể tự tay thay đổi trạng thái quyền.',
    explanation:
      'Khi quyền rơi vào trạng thái Permanently Denied (chọn "Don\'t ask again" hoặc từ chối 2 lần trên Android 11+), mọi lần gọi xin quyền tiếp theo sẽ lập tức trả về Denied mà không hiện hộp thoại hệ thống. Ứng dụng cần giải thích rõ tính năng bị ảnh hưởng và cung cấp nút mở trang cài đặt ứng dụng (`Settings.ACTION_APPLICATION_DETAILS_SETTINGS`) để người dùng tự bật nếu muốn. Hàm `checkSelfPermission()` không bao giờ ném `SecurityException` và hệ thống cũng không mở lại popup sau 24 giờ hay hạ thành One-time Permission.',
    theory:
      'Khi phát hiện Permanently Denied (callback trả về `isGranted = false` đồng thời `shouldShowRequestPermissionRationale` trả về `false`), ứng dụng phải tôn trọng quyết định người dùng và chỉ dẫn sang App Settings khi họ chủ động kích hoạt lại tính năng.',
    examTip:
      'Nhớ dấu hiệu Permanently Denied sau khi xin quyền bị từ chối: `isGranted == false` VÀ `shouldShowRequestPermissionRationale() == false` -> mở `ACTION_APPLICATION_DETAILS_SETTINGS`.',
  },
  {
    id: 'MAD-DEVICE-16',
    topicId: 'MAD-DEVICE',
    difficulty: 'medium',
    keywords: ['Sensor', 'Battery', 'Accelerometer'],
    question:
      'Quan sát đoạn mã đăng ký cảm biến dưới đây. Nếu ứng dụng chỉ cần đổi giao diện nhẹ khi người dùng nghiêng màn hình nhưng lập trình viên lại đặt tham số `SENSOR_DELAY_FASTEST`, hệ quả lớn nhất là gì?',
    codeSnippet: `val accelerometer = sensorManager.getDefaultSensor(Sensor.TYPE_ACCELEROMETER)
sensorManager.registerListener(
    this,
    accelerometer,
    SensorManager.SENSOR_DELAY_FASTEST
)`,
    options: [
      'Đẩy sự kiện ở tần suất tối đa gây tốn CPU và pin, đồng thời Android 12+ giới hạn trên 200Hz nếu thiếu `HIGH_SAMPLING_RATE_SENSORS`.',
      'Gây ngoại lệ `SecurityException` ngay trên mọi phiên bản Android trừ khi ứng dụng đang chạy bên trong một Foreground Service.',
      'Tự động bật chế độ Hardware FIFO Batching nên làm giao diện phản hồi chậm hơn hẳn so với khi dùng `SENSOR_DELAY_NORMAL`.',
      'Chỉ hoạt động với các cảm biến ảo tổng hợp như `TYPE_ROTATION_VECTOR` và trả về `false` khi đăng ký cho `TYPE_ACCELEROMETER`.',
    ],
    correctIndex: 0,
    hint: 'Hãy nghĩ đến chi phí đánh thức CPU khi nhận hàng trăm callback mỗi giây cho tác vụ UI đơn giản và giới hạn tần suất lấy mẫu trên Android 12+.',
    explanation:
      '`SENSOR_DELAY_FASTEST` yêu cầu phần cứng gửi sự kiện nhanh nhất có thể (có thể vượt 200Hz), khiến CPU xử lý callback dày đặc làm hao pin không cần thiết; ngoài ra từ Android 12 (API 31+), tốc độ lấy mẫu bị giới hạn ở 200Hz nếu thiếu quyền `HIGH_SAMPLING_RATE_SENSORS`. Tham số này không buộc dùng Foreground Service, không tự bật FIFO Batching (muốn batching phải truyền `maxReportLatencyUs`), và vẫn hoạt động với `TYPE_ACCELEROMETER` dù rất lãng phí cho UI.',
    theory:
      'Luôn chọn tần suất lấy mẫu cảm biến (sampling rate) thấp nhất đáp ứng đủ nhu cầu nghiệp vụ: `SENSOR_DELAY_NORMAL` (thấp), `SENSOR_DELAY_UI` (phù hợp UI), `SENSOR_DELAY_GAME` (game mượt), tránh lạm dụng `SENSOR_DELAY_FASTEST`.',
    examTip:
      'Tốc độ càng cao (`FASTEST`) -> callback càng dày -> càng hao pin; UI thông thường chỉ cần `SENSOR_DELAY_UI` hoặc `SENSOR_DELAY_NORMAL`.',
  },
  {
    id: 'MAD-DEVICE-17',
    topicId: 'MAD-DEVICE',
    difficulty: 'medium',
    keywords: ['Accelerometer', 'Sensor'],
    question:
      'Khi đặt điện thoại nằm yên trên mặt bàn phẳng, cảm biến `TYPE_ACCELEROMETER` vẫn trả về độ lớn vector gia tốc xấp xỉ `9.81 m/s²` thay vì `0`. Để xây dựng tính năng phát hiện lắc máy (Shake Detection) chính xác, lập trình viên cần làm gì?',
    options: [
      'Trừ cố định hằng số `9.81` khỏi riêng trục Z trong mọi tư thế cầm máy và giữ nguyên hai trục X, Y.',
      'Áp dụng bộ lọc thông thấp (low-pass filter) rồi lấy trực tiếp đầu ra làm gia tốc chuyển động khi lắc.',
      'Loại bỏ thành phần trọng lực bằng bộ lọc thông cao (high-pass) hoặc dùng `TYPE_LINEAR_ACCELERATION`.',
      'Chuyển sang đọc `TYPE_GRAVITY` và so sánh ngưỡng vượt `9.81 m/s²` để nhận biết thao tác lắc tay nhanh.',
    ],
    correctIndex: 2,
    hint: 'Trọng lực là thành phần biến thiên chậm (tần số thấp) phân bố trên cả 3 trục theo góc cầm máy; còn cú lắc tay là dao động nhanh.',
    explanation:
      'Gia tốc kế thô luôn chứa thành phần trọng lực `g ≈ 9.81 m/s²` chiếu lên cả 3 trục tùy theo góc nghiêng của máy, nên chỉ trừ cố định trục Z sẽ sai ngay khi người dùng cầm dọc hoặc nghiêng máy. Bộ lọc thông thấp (low-pass) hay `TYPE_GRAVITY` tách ra chính thành phần trọng lực chứ không phải chuyển động lắc. Để lấy gia tốc chuyển động thực sự, cần trừ trọng lực bằng bộ lọc thông cao (high-pass filter) hoặc dùng cảm biến tổng hợp `TYPE_LINEAR_ACCELERATION`.',
    theory:
      'Công thức cơ bản: `Linear Acceleration = Raw Accelerometer - Gravity`. Có thể tách trọng lực bằng low-pass/high-pass filter hoặc dùng `Sensor.TYPE_LINEAR_ACCELERATION`.',
    examTip:
      'Nhớ con số `9.81 m/s²`: điện thoại nằm yên vẫn chịu gia tốc trọng trường -> muốn phát hiện lắc/chuyển động thực phải lọc bỏ Gravity.',
  },
  {
    id: 'MAD-DEVICE-18',
    topicId: 'MAD-DEVICE',
    difficulty: 'medium',
    keywords: ['Gyroscope', 'Accelerometer', 'Sensor'],
    question:
      'Nhược điểm cố hữu của việc chỉ dùng cảm biến Gyroscope để tính góc xoay tuyệt đối của thiết bị trong thời gian dài là gì, và kỹ thuật nào thường được áp dụng để khắc phục?',
    options: [
      'Gyroscope bị nhiễu mạnh bởi gia tốc tuyến tính khi di chuyển nhanh; khắc phục bằng cách tăng tần suất lấy mẫu lên `SENSOR_DELAY_FASTEST`.',
      'Gyroscope tích lũy sai số trôi góc (drift) khi tích phân theo thời gian; khắc phục bằng Sensor Fusion như `TYPE_ROTATION_VECTOR`.',
      'Gyroscope có độ trễ khởi động lớn nên phản hồi chậm khi xoay nhanh; khắc phục bằng cách dùng riêng Magnetometer làm mốc góc.',
      'Gyroscope mất tín hiệu khi thiết bị đặt nằm ngang song song mặt đất; khắc phục bằng cách hiệu chuẩn lại với `TYPE_GRAVITY` mỗi giây.',
    ],
    correctIndex: 1,
    hint: 'Để suy ra góc quay từ vận tốc góc (rad/s), ta phải cộng dồn (tích phân) qua từng khoảng thời gian — sai số nhỏ sẽ ra sao sau vài phút?',
    explanation:
      'Vì Gyroscope chỉ đo vận tốc góc (rad/s), việc tích phân theo thời gian để tính góc tuyệt đối khiến sai số nhỏ (bias/noise) tích lũy liên tục, gây hiện tượng trôi góc (drift). Kỹ thuật Sensor Fusion (Complementary/Kalman Filter hoặc cảm biến ảo `TYPE_ROTATION_VECTOR`) kết hợp phản hồi nhanh của Gyroscope với mốc tham chiếu ổn định của Accelerometer (trọng lực) và Magnetometer (từ trường) để triệt tiêu drift. Gyroscope vốn nhạy với xoay nhanh chứ không chậm, và tăng sampling rate không khử được bias drift.',
    theory:
      'Gyroscope chính xác trong ngắn hạn nhưng bị trôi góc (drift) theo thời gian; Sensor Fusion kết hợp Gyroscope + Accelerometer + Magnetometer tạo ra hướng không gian vừa mượt vừa ổn định dài hạn.',
    examTip:
      'Nhắc tới nhược điểm Gyroscope -> từ khóa vàng là "Drift (trôi góc)"; cách sửa chuẩn là "Sensor Fusion / `TYPE_ROTATION_VECTOR`".',
  },
  {
    id: 'MAD-DEVICE-19',
    topicId: 'MAD-DEVICE',
    difficulty: 'medium',
    keywords: ['Runtime Permission', 'Permission', 'Granted/Denied'],
    question:
      'Từ Android 11 (API 30) trở lên, tùy chọn cấp quyền một lần ("Only this time" — One-time Permission) và cơ chế tự động đặt lại quyền (Permission Auto-reset) hoạt động như thế nào?',
    options: [
      'One-time Permission giữ hiệu lực cho tới khi khởi động lại máy; Auto-reset chỉ chạy khi người dùng tự bấm dọn bộ nhớ đệm.',
      'One-time Permission thu hồi ngay lập tức khi Activity đi vào `onPause()`; Auto-reset thu hồi mọi quyền sau đúng 24 giờ không mở app.',
      'Cả hai cơ chế chỉ áp dụng cho quyền `ACCESS_BACKGROUND_LOCATION`, còn Camera và Microphone vẫn giữ nguyên trạng thái đã cấp.',
      'One-time Permission chỉ có hiệu lực tạm thời trong phiên hiện tại; Auto-reset tự thu hồi Runtime Permission nếu app không dùng vài tháng.',
    ],
    correctIndex: 3,
    hint: 'Cả hai cơ chế đều giới hạn vòng đời quyền nhạy cảm theo mức độ sử dụng thực tế — một cái theo phiên ngắn, một cái theo thời gian bỏ không dài hạn.',
    explanation:
      'Với One-time Permission (áp dụng cho Location, Microphone, Camera), quyền chỉ tồn tại trong phiên hiện tại (khi Activity còn hiển thị hoặc Foreground Service còn chạy, cộng thêm một khoảng ngắn sau khi rời app) rồi tự hết hiệu lực. Với Permission Auto-reset (app hibernation), nếu người dùng không tương tác với ứng dụng trong vài tháng, hệ điều hành tự thu hồi các Runtime Permission đã cấp. Vì vậy ứng dụng phải luôn gọi `checkSelfPermission()` trước mỗi lần sử dụng tính năng nhạy cảm.',
    theory:
      'One-time Permission (cấp tạm theo phiên) và Permission Auto-reset (thu hồi khi app lâu không dùng) buộc ứng dụng luôn kiểm tra lại trạng thái quyền trước mỗi lần truy cập tính năng nhạy cảm.',
    examTip:
      'Vì có One-time Permission và Auto-reset, LUÔN gọi `checkSelfPermission()` trước khi dùng Camera/Location, không lưu cờ "đã cấp quyền" cố định.',
  },
  {
    id: 'MAD-DEVICE-20',
    topicId: 'MAD-DEVICE',
    difficulty: 'medium',
    keywords: ['Location', 'Runtime Permission', 'Permission'],
    question:
      'Từ Android 11 (API 30) trở lên, nếu một ứng dụng cần quyền lấy vị trí chạy nền (`ACCESS_BACKGROUND_LOCATION`), quy trình xin quyền bắt buộc phải tuân thủ điều gì?',
    options: [
      'Gửi mảng chứa đồng thời `ACCESS_FINE_LOCATION` và `ACCESS_BACKGROUND_LOCATION` qua `RequestMultiplePermissions` trong một lần gọi.',
      'Xin quyền vị trí Foreground trước; sau khi được cấp mới giải thích và xin riêng `ACCESS_BACKGROUND_LOCATION` qua trang Settings.',
      'Xin trực tiếp `ACCESS_BACKGROUND_LOCATION` trước tiên để hệ thống tự động mở kèm quyền vị trí Foreground tương ứng.',
      'Chỉ cần khai báo `ACCESS_BACKGROUND_LOCATION` cùng `foregroundServiceType="location"` trong Manifest là đủ cấp quyền ngầm.',
    ],
    correctIndex: 1,
    hint: 'Android 11 áp dụng quy tắc "xin quyền tăng dần" (incremental): bước nào phải hoàn tất trước khi được phép đề nghị quyền chạy nền?',
    explanation:
      'Từ Android 11+, hệ thống không cho phép xin đồng thời Foreground Location và `ACCESS_BACKGROUND_LOCATION` trong cùng một request (nếu gộp chung hệ thống sẽ bỏ qua và không hiện popup). Ứng dụng bắt buộc xin quyền vị trí Foreground trước (Incremental Permission Request), sau đó giải thích rõ giá trị người dùng nhận được rồi mới yêu cầu `ACCESS_BACKGROUND_LOCATION` để điều hướng sang trang cài đặt chọn "Allow all the time". Quyền chạy nền không bao hàm việc tự cấp Foreground và cũng không được cấp ngầm qua Manifest.',
    theory:
      'Android áp dụng mô hình xin quyền vị trí tăng dần (Incremental Location Permissions): bước 1 xin Foreground (`COARSE`/`FINE`), bước 2 mới giải thích và xin riêng `ACCESS_BACKGROUND_LOCATION` nếu thật sự cần thiết.',
    examTip:
      'Bẫy kinh điển trên Android 11+: gộp `FINE` + `BACKGROUND` trong 1 lần xin sẽ thất bại -> PHẢI xin theo 2 bước tách biệt.',
  },
  {
    id: 'MAD-DEVICE-21',
    topicId: 'MAD-DEVICE',
    difficulty: 'medium',
    keywords: ['Location', 'GPS', 'Battery'],
    question:
      'Đoạn cấu hình `LocationRequest` dưới đây phù hợp nhất với bài toán nào và có tác dụng gì đối với pin thiết bị?',
    codeSnippet: `val locationRequest = LocationRequest.Builder(
    Priority.PRIORITY_BALANCED_POWER_ACCURACY,
    60_000L // 60 giây
)
    .setMinUpdateIntervalMillis(30_000L)
    .setMinUpdateDistanceMeters(100f)
    .build()`,
    options: [
      'Phù hợp gợi ý quán ăn/thời tiết theo khu vực; tránh bật GPS liên tục và chỉ cập nhật theo chu kỳ dài hoặc khi đi đủ 100m.',
      'Phù hợp ứng dụng dẫn đường từng khúc cua tốc độ cao nhờ kết hợp chu kỳ 60 giây với bộ lọc khoảng cách 100m để giảm nhiễu.',
      'Phù hợp theo dõi vị trí thụ động hoàn toàn (`PASSIVE`), chỉ nhận ké tọa độ khi ứng dụng khác chủ động bật GPS trên máy.',
      'Phù hợp theo dõi vị trí chính xác từng mét trong nhà vì `PRIORITY_BALANCED_POWER_ACCURACY` ép khóa vệ tinh GPS liên tục.',
    ],
    correctIndex: 0,
    hint: 'Quan sát 3 tham số: mức `BALANCED_POWER_ACCURACY` (~100m), chu kỳ 60 giây và khoảng cách tối thiểu 100m — độ mịn này hợp với tính năng nào?',
    explanation:
      '`PRIORITY_BALANCED_POWER_ACCURACY` cung cấp độ chính xác cấp khu phố (~100m), chủ yếu dùng Wi-Fi và Cell Tower nên tiết kiệm pin hơn nhiều so với `PRIORITY_HIGH_ACCURACY` (GPS). Kết hợp chu kỳ 60 giây và `minUpdateDistanceMeters(100f)` giúp tránh đánh thức thiết bị khi chưa di chuyển đủ xa — lý tưởng cho gợi ý quán ăn hay thời tiết theo khu vực, không đủ mịn cho dẫn đường turn-by-turn và khác với chế độ thụ động `PRIORITY_PASSIVE`.',
    theory:
      'Tối ưu pin với LocationRequest bằng 3 đòn bẩy: chọn `Priority` phù hợp (Balanced thay vì High Accuracy khi không cần từng mét), kéo dài interval cập nhật và đặt `minUpdateDistanceMeters`.',
    examTip:
      'Đọc kỹ tham số: `BALANCED_POWER_ACCURACY` + interval 60s + 100m -> tối ưu pin cho bài toán lân cận (POI/thời tiết), KHÔNG dùng cho dẫn đường turn-by-turn.',
  },
  {
    id: 'MAD-DEVICE-22',
    topicId: 'MAD-DEVICE',
    difficulty: 'medium',
    keywords: ['Location', 'GPS', 'Battery'],
    question:
      'Một chuỗi bán lẻ muốn hiển thị thông báo khuyến mãi khi khách hàng bước vào bán kính 200m quanh cửa hàng. Vì sao nên dùng Geofencing API thay vì chạy vòng lặp gọi GPS liên tục mỗi 5 giây?',
    options: [
      'Vì Geofencing API hoạt động ở tầng Google Play Services nên không yêu cầu ứng dụng xin quyền vị trí từ người dùng.',
      'Vì Geofencing API chỉ quét tín hiệu Bluetooth beacon tại cửa hàng nên không bao giờ cần bật radio Wi-Fi hay GPS.',
      'Vì Geofencing ủy quyền theo dõi ranh giới địa lý theo cơ chế sự kiện cho hệ thống, tiết kiệm pin hơn nhiều so với polling GPS.',
      'Vì Geofencing API luôn đảm bảo độ chính xác từng mét tức thì ngay cả khi thiết bị đang tắt hoàn toàn dịch vụ định vị.',
    ],
    correctIndex: 2,
    hint: 'So sánh mô hình ứng dụng tự gọi hỏi (polling) liên tục mỗi 5 giây với mô hình hệ điều hành tự theo dõi và chỉ đánh thức app khi có sự kiện.',
    explanation:
      'Geofencing API cho phép đăng ký vùng địa lý (tâm + bán kính) với hệ thống/Google Play Services; hệ thống tự điều chỉnh tần suất kiểm tra theo khoảng cách và tốc độ di chuyển rồi chỉ đánh thức ứng dụng qua `PendingIntent` khi thực sự đi vào/ra vùng, tiết kiệm pin vượt trội so với polling GPS mỗi 5 giây. Geofencing vẫn yêu cầu quyền Location (thậm chí Background Location), dùng tổ hợp Wi-Fi/Cell/GPS chứ không chỉ Bluetooth, và không hoạt động nếu dịch vụ định vị bị tắt.',
    theory:
      'Geofencing là cơ chế hướng sự kiện (event-driven) ở cấp hệ thống để phát hiện vào/ra khu vực địa lý, thay thế hiệu quả cho GPS polling liên tục nhằm bảo vệ thời lượng pin.',
    examTip:
      'Thấy bài toán "thông báo khi người dùng đi vào/ra vùng bán kính X mét quanh địa điểm" -> chọn ngay Geofencing API.',
  },
  {
    id: 'MAD-DEVICE-23',
    topicId: 'MAD-DEVICE',
    difficulty: 'medium',
    keywords: ['Camera', 'Battery', 'Device Capability'],
    question:
      'Khi sử dụng Jetpack CameraX trên Android, phương thức `cameraProvider.bindToLifecycle(lifecycleOwner, cameraSelector, preview, imageCapture)` mang lại lợi ích vận hành quan trọng nào so với việc tự quản lý Camera2 API thủ công?',
    options: [
      'Tự mở, cấu hình và đóng camera theo vòng đời Activity/Fragment, tránh rò rỉ tài nguyên và hao pin khi vào nền.',
      'Tự động ủy quyền cho ứng dụng Camera mặc định nên ứng dụng không cần xin Runtime Permission `CAMERA` lúc chạy.',
      'Cho phép nhiều ứng dụng chia sẻ đồng thời cùng một ống kính sau và đèn flash ở mức độ ưu tiên ngang nhau.',
      'Tự động ghi đè mọi giới hạn phần cứng để bật chế độ chụp RAW và 60fps trên mọi thiết bị Android đời cũ.',
    ],
    correctIndex: 0,
    hint: 'Để ý tham số đầu tiên `lifecycleOwner` trong `bindToLifecycle`: gắn camera với vòng đời màn hình giúp giải quyết rủi ro gì khi rời Activity?',
    explanation:
      'Điểm mạnh cốt lõi của CameraX là cơ chế Lifecycle-aware: khi gắn các use case (`Preview`, `ImageCapture`, `ImageAnalysis`) qua `bindToLifecycle()`, CameraX tự mở phiên camera lúc màn hình active và tự đóng giải phóng phần cứng khi dừng/hủy, giảm rủi ro rò rỉ tài nguyên và hao pin, đồng thời xử lý nhiều khác biệt phần cứng giữa các hãng máy. CameraX vẫn bắt buộc xin quyền `CAMERA`, không cho nhiều app chiếm đồng thời một ống kính và không thể vượt quá khả năng phần cứng thật của thiết bị.',
    theory:
      'CameraX xây dựng trên nền Camera2 nhưng cung cấp API Lifecycle-aware (`bindToLifecycle`) và xử lý nhất quán sự phân mảnh phần cứng thiết bị, giúp giảm rò rỉ tài nguyên và hao pin.',
    examTip:
      'CameraX = Lifecycle-aware (tự mở/đóng theo Activity/Fragment) + tương thích đa thiết bị, tránh quên `close()` gây khóa camera và tốn pin.',
  },
  {
    id: 'MAD-DEVICE-24',
    topicId: 'MAD-DEVICE',
    difficulty: 'hard',
    keywords: ['Location', 'Runtime Permission', 'Granted/Denied'],
    question:
      'Xét ứng dụng target Android 12+ (API 31+) sử dụng đoạn mã xin quyền vị trí dưới đây. Điều gì sẽ xảy ra nếu lập trình viên chỉ khai báo `ACCESS_FINE_LOCATION` (quên khai báo `ACCESS_COARSE_LOCATION`) trong Manifest, và xử lý nào là đúng trong callback `permissions`?',
    codeSnippet: `val locationPermissionRequest = registerForActivityResult(
    ActivityResultContracts.RequestMultiplePermissions()
) { permissions ->
    when {
        permissions.getOrDefault(Manifest.permission.ACCESS_FINE_LOCATION, false) -> {
            startPreciseNavigation()
        }
        permissions.getOrDefault(Manifest.permission.ACCESS_COARSE_LOCATION, false) -> {
            showApproximateAreaMap()
        }
        else -> showLocationDeniedState()
    }
}`,
    options: [
      'Android tự động suy diễn và thêm `ACCESS_COARSE_LOCATION` lúc đóng gói APK, nên callback chỉ cần kiểm tra duy nhất nhánh Fine hoặc Denied.',
      'Hộp thoại vẫn hiện bình thường nhưng bị ẩn nút chọn "Approximate", buộc người dùng chỉ được cấp vị trí chính xác hoặc từ chối hoàn toàn.',
      'Ứng dụng biên dịch thất bại ở bước Gradle Manifest Merger vì Android 12+ cấm khai báo `ACCESS_FINE_LOCATION` mà không có quyền Background.',
      'Hệ thống bỏ qua yêu cầu xin quyền Fine (không hiện popup) khi thiếu `ACCESS_COARSE_LOCATION`; khi đủ cả hai, callback phải tách 3 nhánh Fine, chỉ Coarse và Denied.',
    ],
    correctIndex: 3,
    hint: 'Vì Android 12+ cho phép người dùng hạ cấp xuống vị trí gần đúng, hệ thống phản ứng thế nào nếu Manifest không khai báo sẵn `ACCESS_COARSE_LOCATION`?',
    explanation:
      'Từ Android 12 (API 31+), nếu app target API 31+ chỉ yêu cầu `ACCESS_FINE_LOCATION` mà quên khai báo/yêu cầu kèm `ACCESS_COARSE_LOCATION`, hệ thống sẽ phớt lờ request (không hiển thị hộp thoại và ghi cảnh báo trong Logcat) thay vì tự suy diễn hay ẩn tùy chọn Approximate. Khi đã khai báo và xin đồng thời cả hai quyền, callback `RequestMultiplePermissions` cần tách rõ 3 trạng thái: được cấp Fine, chỉ được cấp Coarse và bị Denied cả hai.',
    theory:
      'Trên Android 12+, mọi ứng dụng cần `ACCESS_FINE_LOCATION` phải khai báo kèm `ACCESS_COARSE_LOCATION` và xin đồng thời cả hai để tôn trọng lựa chọn Approximate của người dùng, đồng thời xử lý riêng 3 kết quả: Precise / Approximate / Denied.',
    examTip:
      'Luật Android 12+: xin `FINE` PHẢI đi kèm `COARSE` trong cả Manifest lẫn `RequestMultiplePermissions` — thiếu `COARSE` là hệ thống bỏ qua request!',
  },
  {
    id: 'MAD-DEVICE-25',
    topicId: 'MAD-DEVICE',
    difficulty: 'hard',
    keywords: ['GPS', 'Location', 'Battery'],
    question:
      'Khi thiết bị Android đi vào chế độ Doze Mode (màn hình tắt, đứng yên không cắm sạc), hệ thống sẽ hạn chế mạnh các tác vụ mạng, wakelock và cập nhật GPS chạy nền. Kiến trúc đúng chuẩn để một ứng dụng theo dõi lộ trình chạy bộ (workout tracker) vẫn ghi nhận đường chạy GPS liên tục khi người dùng tắt màn hình là gì?',
    options: [
      'Khởi chạy `WorkManager` dạng `PeriodicWorkRequest` mỗi 1 phút kết hợp giữ `PARTIAL_WAKE_LOCK` xuyên suốt buổi tập.',
      'Dùng Foreground Service khai báo `foregroundServiceType="location"` kèm Notification liên tục và dừng ngay khi kết thúc buổi chạy.',
      'Đăng ký `AlarmManager.setExactAndAllowWhileIdle()` gọi `LocationManager` mỗi 5 giây mà không cần hiển thị thông báo.',
      'Xin người dùng đưa ứng dụng vào danh sách miễn trừ tối ưu pin (`REQUEST_IGNORE_BATTERY_OPTIMIZATIONS`) rồi dùng Background Service ẩn.',
    ],
    correctIndex: 1,
    hint: 'Với tác vụ người dùng chủ động bật và cần nhận biết rõ đang dùng GPS khi tắt màn hình, loại Service nào vừa minh bạch vừa được OS duy trì?',
    explanation:
      'Doze Mode và giới hạn Background Location (Android 8+) hạn chế rất chặt việc đọc vị trí ở chế độ nền. Với tác vụ người dùng chủ động khởi tạo như ghi lộ trình chạy bộ, giải pháp chuẩn là Foreground Service với `foregroundServiceType="location"`, hiển thị Notification liên tục cho người dùng biết GPS đang chạy và gọi `stopSelf()` ngay khi dừng tập. `WorkManager` có chu kỳ tối thiểu 15 phút (không chạy 1 phút), `AlarmManager` trong Doze vẫn bị giới hạn tần suất (khoảng 9 phút/lần), còn xin miễn trừ tối ưu pin cho app chạy bộ vi phạm chính sách Google Play.',
    theory:
      'Doze Mode trì hoãn wakelock, alarm và GPS nền để bảo vệ pin; tác vụ theo dõi vị trí liên tục do người dùng chủ động bật phải chạy trong Foreground Service (`foregroundServiceType="location"`) có Notification minh bạch.',
    examTip:
      'Gặp bài toán "ghi GPS liên tục khi tắt màn hình / vượt qua giới hạn nền" -> Foreground Service (`location`) + Notification minh bạch, KHÔNG dùng Background Service ẩn.',
  },
  {
    id: 'MAD-DEVICE-26',
    topicId: 'MAD-DEVICE',
    difficulty: 'hard',
    keywords: ['Sensor', 'Accelerometer', 'Battery'],
    question:
      'Trong ứng dụng đếm bước chân chạy dài hạn, lập trình viên truyền thêm tham số thứ 4 `maxReportLatencyUs` (ví dụ 5 giây) vào hàm `sensorManager.registerListener(listener, sensor, samplingPeriodUs, maxReportLatencyUs)`. Cơ chế Hardware Sensor Batching này giúp tiết kiệm pin theo nguyên lý nào?',
    options: [
      'Tạm ngắt nguồn cảm biến trong suốt 5 giây rồi chỉ bật lại một tích tắc để lấy mẫu đơn lẻ, bỏ qua dao động ở giữa.',
      'Tự động hạ tần suất `samplingPeriodUs` xuống mức thấp nhất của thiết bị để giảm số lượng bản ghi cảm biến cần lưu.',
      'Gom mẫu đo vào bộ đệm FIFO phần cứng trong khi CPU chính ngủ sâu, chỉ đánh thức CPU nhận sự kiện theo từng đợt.',
      'Chuyển toàn bộ callback `onSensorChanged` sang luồng nền độ ưu tiên thấp để hệ điều hành gom chung với Doze Mode.',
    ],
    correctIndex: 2,
    hint: 'Hãy phân biệt tốc độ lấy mẫu của cảm biến với thời điểm đánh thức CPU chính (Application Processor) để giao nhận dữ liệu.',
    explanation:
      'Hardware Sensor Batching tận dụng bộ đệm FIFO trên chip cảm biến/Sensor Hub tiêu thụ điện cực thấp: cảm biến vẫn lấy mẫu liên tục theo `samplingPeriodUs` mà không bỏ sót bước chân, lưu tạm vào FIFO trong tối đa `maxReportLatencyUs` để CPU chính (AP) ngủ sâu, sau đó mới đánh thức CPU giao cả lô sự kiện một lần. Nó không tắt cảm biến trong 5 giây, không tự hạ `samplingPeriodUs` và cũng không chỉ là đổi luồng xử lý ở tầng phần mềm.',
    theory:
      'Hardware Sensor Batching (`maxReportLatencyUs > 0`) gom dữ liệu cảm biến trong bộ đệm FIFO phần cứng giúp giảm tần suất đánh thức CPU chính, là kỹ thuật cốt lõi tối ưu pin cho các tác vụ không cần độ trễ tức thời.',
    examTip:
      'Thấy `maxReportLatencyUs` trong `registerListener` -> nhớ ngay "Batching + Hardware FIFO + để CPU ngủ sâu -> tiết kiệm pin".',
  },
  {
    id: 'MAD-DEVICE-27',
    topicId: 'MAD-DEVICE',
    difficulty: 'hard',
    keywords: ['Gyroscope', 'Sensor', 'Device Capability'],
    question:
      'Một ứng dụng la bàn thực tế tăng cường (AR) bị hiện tượng hướng Bắc bị lệch dần gần 30 độ sau 2 phút xoay máy liên tục và bị sai trục khi người dùng xoay ngang màn hình (Landscape). Phân tích nào chỉ ra đúng nguyên nhân và hướng sửa chuẩn?',
    options: [
      'Do tích phân thuần `TYPE_GYROSCOPE` gây drift và chưa đổi hệ trục theo hướng màn hình; cần dùng `TYPE_ROTATION_VECTOR` cùng `remapCoordinateSystem()`.',
      'Do `TYPE_GYROSCOPE` lấy mẫu quá chậm dẫn tới mất góc quay và `Display.rotation` chưa được khóa dọc; cần tăng lên `SENSOR_DELAY_FASTEST` và tắt tự xoay.',
      'Do cảm biến từ trường bị nhiễu khi bật camera AR; cần thay `TYPE_ROTATION_VECTOR` bằng `TYPE_GAME_ROTATION_VECTOR` để tự căn hướng Bắc địa lý chính xác.',
      'Do thiếu bộ lọc thông cao trên `TYPE_ACCELEROMETER` để tách trọng lực; cần chuyển sang `TYPE_LINEAR_ACCELERATION` và đảo dấu hai trục X, Y khi xoay ngang.',
    ],
    correctIndex: 0,
    hint: 'Tách riêng 2 triệu chứng: "lệch dần theo thời gian" xuất phát từ cảm biến nào, còn "sai trục khi xoay Landscape" đòi hỏi phép biến đổi tọa độ nào?',
    explanation:
      'Tích phân thuần `TYPE_GYROSCOPE` chắc chắn tích lũy sai số trôi góc (drift) và không có mốc tuyệt đối với trọng lực/từ trường; đồng thời hệ trục cảm biến gắn cố định theo thân máy nên khi xoay Landscape bắt buộc gọi `SensorManager.remapCoordinateSystem()` theo `Display.rotation`. Giải pháp chuẩn là dùng `TYPE_ROTATION_VECTOR` (Sensor Fusion có Magnetometer xác định hướng Bắc) kết hợp `remapCoordinateSystem()`. Chú ý rằng `TYPE_GAME_ROTATION_VECTOR` cố ý không dùng Magnetometer nên không xác định được hướng Bắc địa lý, còn tăng tốc độ lấy mẫu hay đổi sang `TYPE_LINEAR_ACCELERATION` đều không giải quyết đúng gốc rễ.',
    theory:
      'Trong ứng dụng AR/La bàn cần hướng tuyệt đối chính xác, phải dùng `TYPE_ROTATION_VECTOR` (Sensor Fusion chống drift) và gọi `remapCoordinateSystem()` để đồng bộ trục cảm biến với hướng xoay màn hình (Orientation).',
    examTip:
      'Bị lệch góc dần theo thời gian -> drift của Gyroscope (sửa bằng `TYPE_ROTATION_VECTOR`); sai hướng khi xoay ngang máy -> thiếu `remapCoordinateSystem()`.',
  },
  {
    id: 'MAD-DEVICE-28',
    topicId: 'MAD-DEVICE',
    difficulty: 'hard',
    keywords: ['Runtime Permission', 'Granted/Denied', 'Camera'],
    question:
      'Người dùng đang mở ứng dụng chụp ảnh (đã cấp quyền `CAMERA`), sau đó chuyển sang ứng dụng Cài đặt hệ thống (Settings) để thu hồi quyền `CAMERA`, rồi quay lại ứng dụng chụp ảnh từ danh sách Recent Apps. Điều gì xảy ra ở mức hệ điều hành Android và lỗi lập trình nào thường gây crash trong kịch bản này?',
    options: [
      'Android giữ nguyên tiến trình cũ và chỉ gửi một Broadcast thu hồi quyền; app crash nếu quên đăng ký `BroadcastReceiver` lắng nghe sự kiện đổi quyền.',
      'Android tạm dừng Activity ở `onStop()` và tự kích hoạt lại hộp thoại xin quyền; app crash nếu gọi `cameraProvider.unbindAll()` trong `onPause()`.',
      'Android chấm dứt (kill) tiến trình khi thu hồi quyền; nếu app lưu cờ `isCameraGranted` thay vì gọi `checkSelfPermission()`, khi khôi phục sẽ gọi mở camera gây `SecurityException`.',
      'Android giữ tiến trình sống nhưng đổi mọi lời gọi API camera sang trả về `null`; app crash chủ yếu do `NullPointerException` khi mở preview mới.',
    ],
    correctIndex: 2,
    hint: 'Khi người dùng thu hồi quyền trong Settings, Android làm gì với tiến trình đang chạy của app, và vì sao việc tự lưu cache trạng thái quyền rất nguy hiểm?',
    explanation:
      'Khi người dùng thu hồi Runtime Permission trong System Settings, Android lập tức chấm dứt tiến trình (process kill) của ứng dụng để đảm bảo quyền bị thu hồi có hiệu lực ngay. Khi người dùng quay lại từ Recent Apps, OS tạo tiến trình mới và khôi phục lại Activity; nếu ứng dụng tự lưu cờ `isCameraGranted = true` trong SharedPreferences/DB thay vì kiểm tra trực tiếp bằng `checkSelfPermission()`, app sẽ tưởng vẫn có quyền và gọi API camera gây `SecurityException`. Android không gửi Broadcast thu hồi quyền cho tiến trình cũ và cũng không tự hiện lại popup khi quay lại app.',
    theory:
      'Hệ điều hành là nguồn chân lý duy nhất (Single Source of Truth) cho trạng thái quyền: không bao giờ lưu cache boolean "đã cấp quyền" vì người dùng có thể thu hồi quyền bất cứ lúc nào trong Settings khiến process bị kill.',
    examTip:
      'Không bao giờ cache trạng thái `Granted/Denied` vào SharedPreferences — luôn gọi `checkSelfPermission()` trực tiếp từ OS trước khi thao tác phần cứng.',
  },
  {
    id: 'MAD-DEVICE-29',
    topicId: 'MAD-DEVICE',
    difficulty: 'hard',
    keywords: ['Permission', 'Device Capability', 'Camera', 'Location'],
    question:
      'Trong phát triển đa nền tảng (Cross-platform/Native), nếu ứng dụng iOS gọi API truy cập Camera hoặc Location nhưng lập trình viên quên khai báo khóa mô tả mục đích (`NSCameraUsageDescription` / `NSLocationWhenInUseUsageDescription`) trong `Info.plist`, hậu quả runtime nào sẽ xảy ra so với việc quên `<uses-permission>` trên Android?',
    options: [
      'Trên iOS hệ thống vẫn hiện hộp thoại xin quyền với câu mô tả mặc định của Apple, còn trên Android ứng dụng bị crash ngay lúc khởi động Activity.',
      'Trên iOS lời gọi API trả về trạng thái `denied` âm thầm không hiện popup, còn trên Android hệ thống vẫn hiện popup xin quyền rồi mới báo lỗi sau đó.',
      'Cả iOS và Android đều chặn ngay từ bước biên dịch tĩnh (compile-time error) nên không thể xuất gói `.ipa` hoặc `.apk` để cài lên thiết bị thật.',
      'Trên iOS hệ điều hành chấm dứt ứng dụng ngay (crash do vi phạm TCC), còn trên Android yêu cầu bị từ chối ngay hoặc ném `SecurityException` khi gọi API.',
    ],
    correctIndex: 3,
    hint: 'Cơ chế TCC của iOS xử lý cực kỳ nghiêm khắc khi app chạm API riêng tư mà thiếu chuỗi giải thích trong `Info.plist`, khác với cách Android từ chối quyền.',
    explanation:
      'Trên iOS, cơ chế TCC (Transparency, Consent, and Control) bắt buộc ứng dụng phải khai báo chuỗi giải thích mục đích (`NS*UsageDescription`) trong `Info.plist`; nếu thiếu, iOS lập tức chấm dứt ứng dụng (SIGABRT crash) ngay tại thời điểm gọi API Camera/Location chứ không hiện mô tả mặc định hay trả `denied` âm thầm. Trên Android, nếu thiếu `<uses-permission>` trong `AndroidManifest.xml`, quá trình build vẫn thành công nhưng yêu cầu runtime bị từ chối ngay không hiện popup và gọi trực tiếp API sẽ ném `SecurityException`.',
    theory:
      'Cả Android và iOS đều bắt buộc khai báo tĩnh trước khi xin quyền động: Android dùng `<uses-permission>` trong `AndroidManifest.xml`, còn iOS bắt buộc có `NS*UsageDescription` trong `Info.plist` nếu không sẽ crash ngay lập tức.',
    examTip:
      'Thiếu `NS*UsageDescription` trong `Info.plist` trên iOS = CRASH ngay khi chạm API; thiếu `<uses-permission>` trên Android = không hiện popup / `SecurityException`.',
  },
  {
    id: 'MAD-DEVICE-30',
    topicId: 'MAD-DEVICE',
    difficulty: 'hard',
    keywords: ['Battery', 'GPS', 'Sensor', 'Accelerometer'],
    question:
      'Một ứng dụng giao hàng bị tài xế phản ánh sụt 45% pin chỉ sau 2 giờ dù phần lớn thời gian điện thoại ở trong túi áo. Khi kiểm tra bằng Energy Profiler, tổ hợp lỗi kiến trúc nào dưới đây là nguyên nhân nghiêm trọng nhất cần ưu tiên khắc phục?',
    options: [
      'Dùng `FusedLocationProviderClient` mức `PRIORITY_BALANCED_POWER_ACCURACY` theo chu kỳ 30 giây và hủy đăng ký cảm biến trong `onPause()`.',
      'Polling GPS `PRIORITY_HIGH_ACCURACY` mỗi 1 giây kể cả lúc dừng, giữ `PARTIAL_WAKE_LOCK` không thả và giữ Accelerometer `FASTEST` không hủy.',
      'Đăng ký Geofencing API bán kính 150m cho các điểm giao nhận kết hợp dùng CameraX `bindToLifecycle()` khi tài xế chụp ảnh xác nhận.',
      'Đặt `android:required="false"` cho cảm biến phụ và truyền `maxReportLatencyUs` 5 giây để gom lô dữ liệu cảm biến trên bộ đệm FIFO phần cứng.',
    ],
    correctIndex: 1,
    hint: 'Hãy tìm tổ hợp đồng thời ép radio GPS hoạt động hết công suất, ngăn CPU ngủ sâu và duy trì luồng callback cảm biến dày đặc không hủy.',
    explanation:
      'Tổ hợp ba lỗi gây hao pin nghiêm trọng nhất là: (1) polling GPS mức `PRIORITY_HIGH_ACCURACY` mỗi 1 giây liên tục ngay cả khi đứng yên, (2) giữ `PARTIAL_WAKE_LOCK` không giải phóng khiến CPU không thể vào trạng thái ngủ sâu, và (3) đăng ký Accelerometer ở `SENSOR_DELAY_FASTEST` mà không hủy theo vòng đời. Ba tổ hợp còn lại (`PRIORITY_BALANCED_POWER_ACCURACY` + hủy ở `onPause()`, Geofencing + CameraX `bindToLifecycle()`, hay Hardware FIFO Batching với `maxReportLatencyUs`) đều là các kỹ thuật tối ưu pin đúng chuẩn.',
    theory:
      'Ba nguồn hao pin lớn nhất liên quan phần cứng di động là: GPS tần suất cao liên tục, WakeLock không được giải phóng ngăn CPU ngủ, và Sensor/Camera không hủy đăng ký theo vòng đời.',
    examTip:
      'Gặp câu hỏi kiểm toán pin (Battery Audit), hãy tìm tổ hợp "GPS High Accuracy dày đặc + WakeLock quên release + Sensor FASTEST không unregister".',
  },
];
