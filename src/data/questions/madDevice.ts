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
      'Tự động cấp quyền truy cập camera cho ứng dụng mà không cần hỏi người dùng tại runtime.',
      'Vô hiệu hóa hoàn toàn phần cứng camera của thiết bị khi ứng dụng đang mở ở Foreground.',
      'Cho phép thiết bị không có camera vẫn cài được ứng dụng; lập trình viên tự kiểm tra phần cứng lúc chạy.',
      'Yêu cầu Google Play ẩn ứng dụng khỏi mọi thiết bị máy tính bảng không có camera sau.',
    ],
    correctIndex: 2,
    explanation:
      'Thuộc tính `android:required="false"` báo với Google Play rằng camera không phải điều kiện bắt buộc để cài đặt ứng dụng, nhờ đó máy không có camera vẫn tải được và ứng dụng sẽ kiểm tra runtime qua `PackageManager`. Thẻ `<uses-feature>` không liên quan đến việc cấp quyền runtime và cũng không tắt phần cứng camera; còn việc ẩn ứng dụng khỏi thiết bị không có camera là hành vi của `android:required="true"`.',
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
      'Quyền truy cập mạng Internet (`INTERNET`) và kiểm tra trạng thái mạng (`ACCESS_NETWORK_STATE`).',
      'Quyền rung thiết bị (`VIBRATE`) và thiết lập báo thức hệ thống (`SET_ALARM`).',
      'Quyền nhận sự kiện khởi động xong (`RECEIVE_BOOT_COMPLETED`) và giữ màn hình sáng (`WAKE_LOCK`).',
    ],
    correctIndex: 0,
    explanation:
      '`CAMERA` và `ACCESS_FINE_LOCATION` thuộc nhóm Dangerous (Runtime) Permission vì tác động trực tiếp đến quyền riêng tư và dữ liệu nhạy cảm của người dùng, nên hệ thống chỉ cấp khi người dùng đồng ý qua hộp thoại runtime. Các quyền trong ba phương án còn lại đều là Normal (Install-time) Permission, được hệ điều hành tự động cấp ngay khi cài ứng dụng nếu đã khai báo trong Manifest.',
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
      'Tích hợp trực tiếp Camera2 API mức thấp để tự điều khiển ống kính và cảm biến ảnh.',
      'Xin toàn bộ quyền `CAMERA` và `MANAGE_EXTERNAL_STORAGE` ngay tại màn hình chào mừng.',
      'Tự đọc trực tiếp tệp ảnh từ thư mục `/DCIM/Camera` bằng đường dẫn tuyệt đối trên bộ nhớ ngoài.',
      'Ủy quyền cho ứng dụng Camera hệ thống qua Intent hoặc dùng Android Photo Picker.',
    ],
    correctIndex: 3,
    explanation:
      'Ủy quyền qua System Intent (`ACTION_IMAGE_CAPTURE` / `TakePicture`) hoặc Android Photo Picker cho phép ứng dụng hệ thống xử lý chụp/chọn ảnh và trả về URI kết quả mà ứng dụng của bạn không cần xin trực tiếp quyền `CAMERA` hay quyền đọc toàn bộ thư viện ảnh. Camera2 API quá phức tạp cho nhu cầu đơn giản; còn xin quyền toàn bộ bộ nhớ hay đọc trực tiếp `/DCIM` vi phạm nguyên tắc đặc quyền tối thiểu và bị hạn chế bởi Scoped Storage.',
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
      'Tiêu thụ pin cực thấp và định vị tức thì ngay cả trong tầng hầm kín không có cửa sổ.',
      'Đạt độ chính xác cao nhất ở ngoài trời thoáng đãng nhưng tốn pin hơn và kém ổn định trong nhà.',
      'Chỉ hoạt động khi thiết bị bật dữ liệu di động 4G/5G và luôn có kết nối tới máy chủ bản đồ.',
      'Chỉ trả về tên thành phố với sai số vài kilômét nên không phù hợp cho ứng dụng dẫn đường.',
    ],
    correctIndex: 1,
    explanation:
      'GPS nhận tín hiệu trực tiếp từ các vệ tinh nên cho độ chính xác cao (thường vài mét) khi ở ngoài trời, nhưng cần thời gian chốt tín hiệu (TTFF), dễ bị suy hao trong nhà/tầng hầm và tiêu tốn pin cao hơn Wi-Fi/Cell. Do đó mô tả GPS tốn pin cực thấp hay định vị tốt trong tầng hầm là ngược thực tế, phần cứng GPS nhận sóng vệ tinh độc lập không phụ thuộc 4G/5G, còn sai số vài kilômét chỉ xác định cấp thành phố là đặc điểm của định vị theo Cell Tower.',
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
      'Đo cường độ từ trường Trái Đất theo 3 trục để xác định hướng Bắc địa lý cho la bàn.',
      'Đo khoảng cách từ khuôn mặt người dùng đến màn hình để tự động tắt màn hình khi nghe gọi.',
      'Đo gia tốc tuyến tính theo 3 trục X, Y, Z (gồm cả trọng lực) để phát hiện lắc máy hoặc xoay hướng.',
      'Đo áp suất khí quyển xung quanh thiết bị để ước lượng độ cao so với mực nước biển.',
    ],
    correctIndex: 2,
    explanation:
      'Accelerometer đo gia tốc tuyến tính tác động lên thiết bị theo 3 trục tọa độ X, Y, Z (đơn vị m/s²), bao gồm cả gia tốc trọng trường (~9.81 m/s²), nên rất phù hợp cho tính năng phát hiện lắc máy (shake detection), đếm bước hoặc nhận diện tư thế nghiêng. Ngược lại, đo từ trường là nhiệm vụ của Magnetometer, đo khoảng cách khuôn mặt là Proximity Sensor, còn đo áp suất khí quyển là Barometer.',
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
      'Gyroscope đo vận tốc góc (tốc độ xoay quanh 3 trục, đơn vị rad/s), còn Accelerometer đo gia tốc tuyến tính (m/s²).',
      'Gyroscope chỉ đo chuyển động theo phương ngang 2 trục X, Y, còn Accelerometer đo đầy đủ 3 trục X, Y, Z.',
      'Gyroscope sử dụng tín hiệu vệ tinh GPS để tính góc nghiêng, còn Accelerometer hoạt động ngoại tuyến.',
      'Gyroscope đo trực tiếp tọa độ địa lý tuyệt đối của máy, còn Accelerometer đo vận tốc di chuyển của xe.',
    ],
    correctIndex: 0,
    explanation:
      'Gyroscope đo tốc độ quay (vận tốc góc, rad/s) quanh ba trục X, Y, Z nên phản hồi rất mượt với chuyển động xoay trong game, AR/VR hay chống rung camera; trong khi Accelerometer đo gia tốc thẳng (m/s²) chịu ảnh hưởng bởi trọng lực. Các phương án nhiễu còn lại đều mô tả sai nguyên lý vật lý vì cả hai đều là cảm biến MEMS 3 trục hoạt động hoàn toàn cục bộ, không dùng GPS và không đo tọa độ địa lý.',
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
      'Ngay khi ứng dụng khởi động lần đầu tại màn hình Splash Screen cùng tất cả quyền khác.',
      'Ngay sau khi người dùng cài đặt xong thông qua một Background Service chạy ngầm.',
      'Trước khi người dùng đăng nhập thành công để đảm bảo mọi quyền đều được bật sẵn.',
      'Ngay khi người dùng chủ động nhấn vào nút ghi âm hoặc gửi tin nhắn thoại.',
    ],
    correctIndex: 3,
    explanation:
      'Xin quyền đúng ngữ cảnh (Just-in-time) khi người dùng bấm nút ghi âm giúp họ hiểu ngay lý do ứng dụng cần Microphone, từ đó tăng tỷ lệ đồng ý và tránh gây nghi ngờ về quyền riêng tư. Xin đồng loạt lúc mở Splash Screen hoặc trước khi đăng nhập khiến người dùng khó hiểu và dễ từ chối; còn Background Service không thể hiển thị hộp thoại xin Runtime Permission trực tiếp theo chuẩn UX.',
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
      'Để xóa sạch lịch sử dữ liệu cảm biến lưu trên bộ nhớ trong của hệ điều hành Android.',
      'Để tránh cảm biến tiếp tục lấy mẫu và đánh thức CPU khi màn hình không còn hiển thị, gây hao pin nhanh.',
      'Để hệ điều hành tự động thu hồi quyền cảm biến nhằm buộc người dùng cấp lại ở lần mở sau.',
      'Để ép ứng dụng chuyển sang dùng chế độ định vị GPS thay cho các cảm biến phần cứng.',
    ],
    correctIndex: 1,
    explanation:
      'Cảm biến phần cứng như Accelerometer và Gyroscope không tự động tắt khi Activity mất tiêu điểm; nếu không hủy đăng ký listener trong `onPause()`/`onStop()`, luồng sự kiện tiếp tục chạy ngầm làm tiêu hao pin nghiêm trọng và rò rỉ tham chiếu Activity. Các phương án nhiễu còn lại đều sai vì `unregisterListener` chỉ ngừng nhận callback cảm biến chứ không xóa bộ nhớ, không thu hồi quyền hay chuyển sang GPS.',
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
      'Chỉ cấp quyền vị trí gần đúng (Approximate / Coarse) thay vì vị trí chính xác (Precise / Fine).',
      'Tự động cấp luôn quyền vị trí chạy nền (`ACCESS_BACKGROUND_LOCATION`) cùng lúc.',
      'Giới hạn ứng dụng chỉ được phép gọi GPS tối đa một lần duy nhất trong suốt vòng đời cài đặt.',
      'Buộc ứng dụng chuyển sang sử dụng cảm biến con quay hồi chuyển để thay thế vị trí.',
    ],
    correctIndex: 0,
    explanation:
      'Từ Android 12+, hộp thoại quyền vị trí cho phép người dùng gạt chọn giữa "Precise" (vị trí chính xác vài mét) và "Approximate" (vị trí gần đúng bán kính khoảng vài trăm mét đến ~3km). Quyền vị trí chạy nền (`ACCESS_BACKGROUND_LOCATION`) luôn phải xin tách biệt chứ không tự cấp kèm, cơ chế One-time permission chỉ cấp tạm theo phiên sử dụng chứ không giới hạn một lần trọn đời, còn con quay hồi chuyển không thể thay thế định vị địa lý.',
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
      'Gọi `finishAffinity()` để đóng ngay lập tức toàn bộ ứng dụng nhằm tránh phát sinh lỗi.',
      'Hiển thị vòng lặp hộp thoại xin quyền liên tục không cho phép người dùng quay lại màn hình trước.',
      'Thông báo nhẹ nhàng rằng tính năng quét mã tạm thời chưa dùng được và giữ các tính năng tìm kiếm bằng văn bản hoạt động bình thường.',
      'Tự động gọi API ẩn của hệ điều hành để mở camera mà không cần sự đồng ý của người dùng.',
    ],
    correctIndex: 2,
    explanation:
      'Graceful Degradation (suy giảm nhẹ nhàng) nghĩa là khi một quyền bị từ chối, chỉ tính năng phụ thuộc quyền đó bị vô hiệu hóa kèm phương án thay thế (như nhập mã/tìm bằng chữ) hoặc thông báo giải thích, còn phần còn lại của ứng dụng vẫn dùng bình thường. Đóng đột ngột ứng dụng hay spam hộp thoại xin quyền liên tục gây trải nghiệm rất tệ và vi phạm hướng dẫn của Google Play/App Store; còn việc gọi API ẩn mở camera không cần đồng ý là bất khả thi do cơ chế sandbox của hệ điều hành.',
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
      'Kiểm tra xem người dùng đã bấm nút "Allow" cấp quyền `CAMERA` hay chưa.',
      'Kiểm tra xem ứng dụng Camera mặc định của nhà sản xuất có đang bị ẩn hay không.',
      'Kiểm tra xem cảm biến ánh sáng trên thiết bị có đủ sáng để quét mã QR hay không.',
      'Kiểm tra tại runtime xem thiết bị có ít nhất một phần cứng camera hay không để chuyển sang nhập tay nếu thiếu.',
    ],
    correctIndex: 3,
    explanation:
      '`PackageManager.hasSystemFeature(PackageManager.FEATURE_CAMERA_ANY)` kiểm tra năng lực phần cứng thiết bị (có camera trước, sau hoặc camera ngoài hay không) tại thời điểm chạy; nếu không có, ứng dụng chuyển sang luồng nhập mã thủ công. Việc kiểm tra trạng thái quyền `CAMERA` phải dùng `ContextCompat.checkSelfPermission()`, còn trạng thái ứng dụng Camera mặc định hay cảm biến ánh sáng đều không liên quan đến `FEATURE_CAMERA_ANY`.',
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
      'Khi ứng dụng chỉ cần đính kèm một ảnh chụp hóa đơn tĩnh vào biểu mẫu phản hồi.',
      'Khi ứng dụng cần hiển thị khung ngắm tùy biến (custom overlay) và phân tích khung hình trực tiếp để quét mã vạch/CCCD.',
      'Khi ứng dụng muốn giảm tối đa dung lượng tệp APK và tránh hoàn toàn mọi hộp thoại xin quyền.',
      'Khi ứng dụng chỉ cần chọn nhiều ảnh có sẵn trong thư viện ảnh của người dùng.',
    ],
    correctIndex: 1,
    explanation:
      'CameraX (Android) và AVFoundation (iOS) là lựa chọn bắt buộc khi cần kiểm soát luồng preview nhúng trực tiếp trong UI, vẽ khung ngắm overlay (scan QR, eKYC, AR) hoặc nhận từng frame qua `ImageAnalysis` theo thời gian thực — và điều này đòi hỏi xin Runtime Permission `CAMERA`. Ngược lại, các nhu cầu chụp ảnh tĩnh đơn giản, hạn chế hộp thoại xin quyền hay chỉ chọn ảnh có sẵn trong thư viện đều nên dùng System Intent hoặc Photo Picker.',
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
      'Bỏ qua hoàn toàn yêu cầu xin Runtime Permission vị trí từ người dùng trên Android 10 trở lên.',
      'Chỉ sử dụng duy nhất tín hiệu vệ tinh GPS nên luôn trả về tọa độ chính xác tuyệt đối 100% trong nhà.',
      'Tự động hợp nhất tín hiệu GPS, Wi-Fi, Cell và cảm biến để chọn nguồn định vị tối ưu nhất giữa độ chính xác và mức tiêu thụ pin.',
      'Lưu trữ sẵn bản đồ ngoại tuyến toàn cầu bên trong Google Play Services để giảm dung lượng mạng.',
    ],
    correctIndex: 2,
    explanation:
      '`FusedLocationProviderClient` (thuộc Google Play Services) cung cấp một API thống nhất, tự động kết hợp nhiều nguồn tín hiệu (GPS, Wi-Fi, mạng di động, cảm biến chuyển động) theo mức ưu tiên (`Priority`) mà ứng dụng yêu cầu để vừa chính xác vừa tiết kiệm pin. API này vẫn bắt buộc xin quyền Location, không chỉ dùng duy nhất GPS và không phải dịch vụ lưu trữ bản đồ ngoại tuyến.',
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
      'Trả về `true` sau khi người dùng từng từ chối quyền trước đó (nhưng chưa bị khóa vĩnh viễn); ứng dụng nên hiện giải thích lý do cần quyền trước khi xin lại.',
      'Trả về `true` ngay ở lần đầu tiên người dùng mở ứng dụng để bắt buộc hiển thị điều khoản sử dụng.',
      'Trả về `true` khi quyền đã được cấp thành công nhằm nhắc người dùng tắt quyền sau khi dùng xong.',
      'Trả về `true` khi thiết bị không có phần cứng camera để ứng dụng chuyển sang màn hình cài đặt hệ thống.',
    ],
    correctIndex: 0,
    explanation:
      '`shouldShowRequestPermissionRationale()` trả về `true` khi người dùng đã từ chối quyền ở lần trước nhưng hệ thống vẫn cho phép hiển thị lại hộp thoại xin quyền; lúc này ứng dụng cần giải thích ngắn gọn lợi ích của quyền (Educational UI / Rationale) rồi mới kích hoạt lại hộp thoại hệ thống. Ở lần đầu tiên, sau khi đã Granted, hoặc khi bị từ chối vĩnh viễn, hàm này đều trả về `false`.',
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
      'Hệ thống tự động xóa ứng dụng khỏi thiết bị; lập trình viên không thể can thiệp gì thêm.',
      'Hệ thống tự động hiện lại hộp thoại xin quyền với cỡ chữ lớn hơn ở lần gọi thứ ba.',
      'Hệ thống cấp tạm quyền trong 5 phút rồi tự động thu hồi khi ứng dụng xuống nền.',
      'Các lần gọi xin quyền tiếp theo bị từ chối âm thầm mà không hiện popup; ứng dụng nên giải thích và cung cấp nút mở trang App Settings để người dùng bật thủ công.',
    ],
    correctIndex: 3,
    explanation:
      'Khi quyền rơi vào trạng thái Permanently Denied (người dùng chọn "Don\'t ask again" hoặc từ chối 2 lần trên Android 11+), mọi lệnh yêu cầu quyền mới sẽ ngay lập tức trả về Denied mà không hiển thị hộp thoại hệ thống. Ứng dụng cần hiển thị thông báo rõ ràng giải thích tính năng bị ảnh hưởng và điều hướng người dùng tới trang cài đặt ứng dụng (`Settings.ACTION_APPLICATION_DETAILS_SETTINGS`) nếu họ chủ động muốn bật lại.',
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
      'Cảm biến gửi sự kiện với tần suất tối đa gây tốn CPU và hao pin không cần thiết, đồng thời từ Android 12+ còn đòi hỏi thêm quyền `HIGH_SAMPLING_RATE_SENSORS`.',
      'Cảm biến ngừng hoạt động hoàn toàn vì `SENSOR_DELAY_FASTEST` chỉ hỗ trợ riêng cho cảm biến ánh sáng.',
      'Hệ điều hành tự động chuyển tốc độ lấy mẫu về mỗi 10 giây một lần để bảo vệ phần cứng.',
      'Ứng dụng tự động nhận được thêm dữ liệu tọa độ GPS mà không cần khai báo quyền vị trí.',
    ],
    correctIndex: 0,
    explanation:
      '`SENSOR_DELAY_FASTEST` yêu cầu phần cứng đẩy dữ liệu nhanh nhất có thể (có thể > 200Hz), khiến CPU xử lý callback liên tục, gây hao pin mạnh và trên Android 12+ (API 31+) việc lấy mẫu trên 200Hz còn bị giới hạn nếu không khai báo `HIGH_SAMPLING_RATE_SENSORS`. Với phản hồi giao diện thông thường, nên chọn `SENSOR_DELAY_UI` hoặc `SENSOR_DELAY_NORMAL`.',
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
      'Chia toàn bộ các giá trị đọc được theo ba trục X, Y, Z cho hằng số `100` để đưa về gần `0`.',
      'Chỉ đọc giá trị trục X và bỏ qua hoàn toàn hai trục Y, Z vì trọng lực chỉ tồn tại trên trục Z.',
      'Loại bỏ thành phần trọng lực bằng bộ lọc thông cao (high-pass filter) hoặc dùng cảm biến tổng hợp `TYPE_LINEAR_ACCELERATION`.',
      'Tắt gia tốc kế khi đặt trên bàn và chuyển sang dùng cảm biến tiệm cận (Proximity Sensor) để đo độ rung.',
    ],
    correctIndex: 2,
    explanation:
      'Gia tốc kế thô luôn bao gồm gia tốc trọng trường `g ≈ 9.81 m/s²` phân bố trên 3 trục tùy theo góc nghiêng của máy. Để đo gia tốc chuyển động thực sự khi người dùng lắc máy, cần trừ thành phần trọng lực bằng bộ lọc thông cao (high-pass filter) hoặc sử dụng trực tiếp cảm biến ảo `TYPE_LINEAR_ACCELERATION` (vốn đã được hệ thống tách trọng lực sẵn). Việc chỉ đọc trục X cũng sai vì khi cầm máy nghiêng, trọng lực chiếu lên cả 3 trục, còn chia cho 100 hay dùng Proximity Sensor đều sai về nguyên lý.',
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
      'Gyroscope bị nhiễu bởi tín hiệu Wi-Fi xung quanh nên cần tắt mạng không dây trước khi đo.',
      'Gyroscope tích lũy sai số trôi góc (drift) khi tích phân vận tốc góc theo thời gian; khắc phục bằng Sensor Fusion kết hợp Accelerometer/Magnetometer (như `TYPE_ROTATION_VECTOR`).',
      'Gyroscope không đo được chuyển động nhanh nên phải thay thế hoàn toàn bằng GPS.',
      'Gyroscope chỉ hoạt động ở nhiệt độ phòng nên phải hiệu chỉnh lại bằng cảm biến áp suất khí quyển.',
    ],
    correctIndex: 1,
    explanation:
      'Vì Gyroscope chỉ đo vận tốc góc (rad/s), muốn tính góc quay ta phải tích phân theo thời gian; sai số nhỏ ban đầu (bias/noise) sẽ cộng dồn gây hiện tượng trôi góc (drift). Kỹ thuật Sensor Fusion (như Complementary Filter, Kalman Filter hoặc cảm biến ảo `TYPE_ROTATION_VECTOR` của Android) kết hợp sự phản hồi nhanh của Gyroscope với mốc tham chiếu ổn định của Accelerometer (trọng lực) và Magnetometer (từ trường) để triệt tiêu drift.',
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
      'One-time Permission cấp quyền vĩnh viễn cho tới khi người dùng gỡ cài đặt ứng dụng khỏi máy.',
      'Permission Auto-reset tự động thu hồi quyền sau đúng 5 phút kể từ khi người dùng tắt màn hình.',
      'Cả hai cơ chế chỉ áp dụng cho quyền `INTERNET` và `VIBRATE`, không áp dụng cho Camera hay Location.',
      'One-time Permission chỉ có hiệu lực trong phiên sử dụng tạm thời hiện tại; còn Auto-reset sẽ tự thu hồi Runtime Permission nếu ứng dụng không được mở trong vài tháng.',
    ],
    correctIndex: 3,
    explanation:
      'Với One-time Permission (áp dụng cho Location, Microphone, Camera), quyền chỉ tồn tại khi Activity còn hiển thị hoặc Foreground Service còn chạy và sẽ tự hết hiệu lực sau khi người dùng rời app một thời gian ngắn. Với Permission Auto-reset (hibernation), nếu người dùng không tương tác với app trong vài tháng, hệ điều hành tự thu hồi các Runtime Permission đã cấp để bảo vệ quyền riêng tư. Do đó, ứng dụng không bao giờ được giả định quyền từng cấp là tồn tại mãi mãi.',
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
      'Gửi mảng chứa đồng thời cả `ACCESS_FINE_LOCATION` và `ACCESS_BACKGROUND_LOCATION` trong một lần gọi hộp thoại duy nhất.',
      'Xin quyền vị trí khi dùng ứng dụng (Foreground Location) trước; sau khi được cấp mới giải thích rõ lý do và xin riêng `ACCESS_BACKGROUND_LOCATION` (đưa tới trang Settings chọn "Allow all the time").',
      'Chỉ cần khai báo `ACCESS_BACKGROUND_LOCATION` trong AndroidManifest là hệ thống tự động cấp mà không cần hộp thoại.',
      'Không cần xin quyền vị trí Foreground vì `ACCESS_BACKGROUND_LOCATION` đã bao hàm cả quyền Camera và GPS.',
    ],
    correctIndex: 1,
    explanation:
      'Từ Android 11+, hệ thống không cho phép xin đồng thời Foreground Location và `ACCESS_BACKGROUND_LOCATION` trong cùng một request (nếu gộp chung hệ thống sẽ bỏ qua và không hiện popup). Ứng dụng bắt buộc xin quyền Foreground trước (Incremental Permission Request), sau đó giải thích rõ giá trị người dùng nhận được rồi mới yêu cầu `ACCESS_BACKGROUND_LOCATION` để chuyển sang trang cài đặt cấp "Allow all the time".',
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
      'Phù hợp cho ứng dụng gợi ý quán ăn/thời tiết theo khu vực; tránh bật GPS liên tục và chỉ cập nhật khi di chuyển đủ 100m hoặc theo chu kỳ dài để tiết kiệm pin.',
      'Phù hợp cho ứng dụng dẫn đường từng khúc cua tốc độ cao cần cập nhật tọa độ chính xác từng mét mỗi giây.',
      'Buộc thiết bị tắt hoàn toàn Wi-Fi và chỉ sử dụng cảm biến gia tốc để ước đoán vị trí.',
      'Ngăn không cho ứng dụng nhận bất kỳ tọa độ nào khi thiết bị đang kết nối sạc pin.',
    ],
    correctIndex: 0,
    explanation:
      '`PRIORITY_BALANCED_POWER_ACCURACY` cho độ chính xác cấp khu phố (~100m), chủ yếu dựa vào Wi-Fi và Cell Tower nên tiết kiệm pin hơn rất nhiều so với `PRIORITY_HIGH_ACCURACY` (GPS). Kết hợp chu kỳ 60 giây và khoảng cách tối thiểu 100m giúp loại bỏ các lần đánh thức không cần thiết — lý tưởng cho tìm quán ăn/thời tiết lân cận, không phù hợp cho dẫn đường turn-by-turn thời gian thực, đồng thời cũng không tắt Wi-Fi hay chặn cập nhật khi cắm sạc.',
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
      'Vì Geofencing API cho phép bỏ qua hoàn toàn quyền Location trên cả Android và iOS.',
      'Vì Geofencing API chỉ sử dụng Bluetooth năng lượng thấp nên không cần dữ liệu tọa độ địa lý.',
      'Vì Geofencing ủy quyền việc theo dõi ranh giới địa lý cho hệ thống quản lý theo cơ chế sự kiện tối ưu phần cứng, giảm đáng kể tiêu thụ pin so với polling GPS liên tục.',
      'Vì GPS không thể đo được khoảng cách nhỏ hơn 5 kilômét trên thiết bị di động.',
    ],
    correctIndex: 2,
    explanation:
      'Geofencing API cho phép ứng dụng đăng ký vùng địa lý (tọa độ tâm + bán kính) với hệ điều hành/Google Play Services; hệ thống sẽ tự điều chỉnh tần suất kiểm tra theo khoảng cách và trạng thái di chuyển (chỉ đánh thức ứng dụng qua PendingIntent khi thực sự đi vào/ra vùng), nhờ đó tiết kiệm pin vượt trội so với việc app tự polling GPS mỗi 5 giây. Geofencing vẫn bắt buộc xin quyền Location, hoạt động dựa trên kết hợp tọa độ mạng/GPS chứ không chỉ dùng Bluetooth, và GPS hoàn toàn đo được khoảng cách chính xác tới vài mét.',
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
      'Tự động mở, cấu hình và đóng phiên phần cứng camera theo vòng đời Activity/Fragment, giúp tránh rò rỉ tài nguyên và tránh hao pin khi ứng dụng vào nền.',
      'Tự động bỏ qua việc kiểm tra `CAMERA` permission khi thiết bị chạy Android 13 trở lên.',
      'Cho phép hai ứng dụng khác nhau cùng chiếm quyền điều khiển đèn flash và ống kính sau tại một thời điểm.',
      'Tự động nén và tải mọi ảnh chụp lên máy chủ đám mây mà không cần mã nguồn mạng.',
    ],
    correctIndex: 0,
    explanation:
      'Điểm mạnh cốt lõi của CameraX là khả năng nhận thức vòng đời (Lifecycle-aware): khi gắn các use case (`Preview`, `ImageCapture`, `ImageAnalysis`) qua `bindToLifecycle()`, CameraX tự khởi chạy camera lúc màn hình active và tự động giải phóng phần cứng ngay khi màn hình dừng/hủy, đồng thời xử lý sẵn nhiều lỗi tương thích phần cứng giữa các hãng máy. Các phương án nhiễu còn lại đều sai vì CameraX vẫn yêu cầu quyền `CAMERA`, không cho phép nhiều app cùng chiếm độc quyền ống kính/flash và không tự động tải ảnh lên đám mây.',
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
      'Hệ thống tự động nâng cấp lên `ACCESS_BACKGROUND_LOCATION` nếu thiếu khai báo `ACCESS_COARSE_LOCATION`.',
      'Ứng dụng không biên dịch được vì `RequestMultiplePermissions` chỉ chấp nhận tối đa một quyền duy nhất.',
      'Nhánh `ACCESS_COARSE_LOCATION` sẽ không bao giờ được gọi vì người dùng không thể chọn vị trí gần đúng trên Android 12+.',
      'Hệ thống sẽ bỏ qua yêu cầu xin quyền Fine Location (không hiện hộp thoại) khi thiếu `ACCESS_COARSE_LOCATION` trong Manifest; khi khai báo đủ cả hai, callback phải phân nhánh rõ giữa Fine, chỉ Coarse và Denied hoàn toàn.',
    ],
    correctIndex: 3,
    explanation:
      'Từ Android 12 (API 31+), nếu app target API 31+ yêu cầu `ACCESS_FINE_LOCATION` thì BẮT BUỘC phải khai báo và yêu cầu kèm `ACCESS_COARSE_LOCATION`, nếu không hệ thống sẽ phớt lờ request và ghi cảnh báo trong Logcat (do người dùng có quyền chọn Approximate). Trong callback `RequestMultiplePermissions`, ứng dụng phải kiểm tra riêng trường hợp được cấp Fine, chỉ được cấp Coarse (hoạt động với độ chính xác thô) và bị từ chối cả hai.',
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
      'Khởi chạy một Background Service ẩn không có thông báo và giữ `PARTIAL_WAKE_LOCK` vĩnh viễn.',
      'Triển khai một Foreground Service khai báo `foregroundServiceType="location"`, hiển thị Notification liên tục cho người dùng và dừng dịch vụ ngay khi kết thúc buổi chạy.',
      'Đăng ký BroadcastReceiver lắng nghe sự kiện tắt màn hình để gọi `Activity.recreate()` mỗi 10 giây.',
      'Yêu cầu người dùng tắt hoàn toàn chế độ tiết kiệm pin của hệ điều hành trước mỗi lần mở ứng dụng.',
    ],
    correctIndex: 1,
    explanation:
      'Doze Mode và giới hạn Background Location (Android 8+) hạn chế rất chặt việc lấy vị trí ở chế độ nền (chỉ vài lần mỗi giờ). Đối với tác vụ người dùng chủ động khởi tạo và nhận biết rõ như ghi lộ trình chạy bộ, giải pháp chuẩn là dùng Foreground Service với `foregroundServiceType="location"` kèm Notification hiển thị rõ ràng, và phải gọi `stopSelf()` ngay khi buổi tập kết thúc để không lãng phí pin. Dùng Background Service ẩn kèm WakeLock vĩnh viễn hay gọi `Activity.recreate()` liên tục đều bị OS chặn/hủy hoặc hao pin cực độ; còn ép người dùng tắt hoàn toàn chế độ tiết kiệm pin vi phạm chính sách Google Play về miễn trừ tối ưu pin.',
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
      'Tự động tắt nguồn hoàn toàn chip cảm biến trong suốt 5 giây nên bỏ qua mọi bước chân trong khoảng đó.',
      'Giảm độ phân giải dữ liệu gia tốc xuống 1 bit để giảm dung lượng bộ nhớ RAM của ứng dụng.',
      'Cho phép chip cảm biến thu thập và gom các mẫu đo vào bộ đệm FIFO phần cứng trong khi CPU chính (AP) ngủ sâu, chỉ đánh thức CPU theo từng đợt thay vì đánh thức ở mỗi mẫu đơn lẻ.',
      'Chuyển toàn bộ việc xử lý thuật toán đếm bước sang máy chủ đám mây để điện thoại không cần tính toán.',
    ],
    correctIndex: 2,
    explanation:
      'Sensor Batching tận dụng bộ đệm FIFO trên phần cứng cảm biến (hoặc Sensor Hub tiết kiệm điện): cảm biến vẫn lấy mẫu liên tục theo `samplingPeriodUs` nhưng lưu tạm vào FIFO trong tối đa `maxReportLatencyUs` để Application Processor (CPU chính) có thể ngủ sâu, sau đó mới gửi cả lô sự kiện một lần. Điều này giúp giữ nguyên độ chính xác dữ liệu bước chân mà giảm đáng kể số lần đánh thức CPU và tiết kiệm pin.',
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
      'Ứng dụng chỉ tích phân trực tiếp `TYPE_GYROSCOPE` nên bị trôi góc (drift) không có mốc từ trường, đồng thời chưa chuyển đổi hệ trục theo hướng màn hình; cần dùng `TYPE_ROTATION_VECTOR` kết hợp `SensorManager.remapCoordinateSystem()`.',
      'Ứng dụng cần tăng tốc độ lấy mẫu của `TYPE_GYROSCOPE` lên `SENSOR_DELAY_FASTEST` để triệt tiêu hoàn toàn sai số trôi góc.',
      'Ứng dụng nên tắt hoàn toàn cả Gyroscope lẫn Magnetometer và chỉ dùng `ACCESS_COARSE_LOCATION` để tính hướng nhìn của camera.',
      'Nguyên nhân do thiếu thẻ `<uses-feature android:name="android.hardware.camera" android:required="true" />` trong AndroidManifest.',
    ],
    correctIndex: 0,
    explanation:
      'Đọc và tích phân thuần `TYPE_GYROSCOPE` chắc chắn dẫn đến drift (lệch góc tích lũy) vì không có mốc tuyệt đối với trọng lực và từ trường Trái Đất; hơn nữa hệ trục cảm biến gắn cố định với thân máy nên khi xoay màn hình sang Landscape phải gọi `SensorManager.remapCoordinateSystem()` theo `Display.rotation`. Giải pháp chuẩn là chuyển sang `TYPE_ROTATION_VECTOR` (sensor fusion từ Gyroscope + Accelerometer + Magnetometer) và remap hệ tọa độ.',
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
      'Android giữ nguyên tiến trình ứng dụng đang chạy và tự động khóa riêng đối tượng Camera mà không ảnh hưởng vòng đời Activity.',
      'Android tự động khôi phục lại quyền `CAMERA` ngay khi người dùng quay lại ứng dụng từ Recent Apps.',
      'Android chấm dứt (kill) tiến trình ứng dụng khi quyền bị thu hồi; nếu ứng dụng lưu cờ `isCameraGranted = true` trong SharedPreferences thay vì gọi `checkSelfPermission()`, khi khôi phục Activity sẽ gọi mở camera và gây `SecurityException`.',
      'Android tự động hiện lại hộp thoại xin quyền trước khi hiển thị bất kỳ Activity nào của ứng dụng.',
    ],
    correctIndex: 2,
    explanation:
      'Khi người dùng thu hồi một Runtime Permission trong System Settings, Android lập tức chấm dứt tiến trình (process termination) của ứng dụng để đảm bảo quyền bị thu hồi có hiệu lực ngay. Khi người dùng quay lại, hệ thống tạo tiến trình mới và khôi phục Activity; nếu lập trình viên cache trạng thái quyền vào SharedPreferences/database thay vì hỏi trực tiếp hệ điều hành qua `checkSelfPermission()`, ứng dụng sẽ tưởng vẫn có quyền và gọi API camera gây `SecurityException`.',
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
      'Trên iOS hệ thống vẫn hiện hộp thoại xin quyền với nội dung mặc định tiếng Anh, còn Android tự động cấp quyền.',
      'Trên iOS ứng dụng vẫn mở được camera nhưng ảnh chụp bị làm mờ, còn Android không biên dịch được APK.',
      'Cả iOS và Android đều bỏ qua yên lặng và tự động trả về dữ liệu giả lập (mock) để tránh gián đoạn trải nghiệm.',
      'Trên iOS hệ điều hành lập tức chấm dứt ứng dụng (crash do vi phạm chính sách bảo mật TCC), còn trên Android yêu cầu quyền bị từ chối ngay hoặc ném `SecurityException` khi gọi API phần cứng.',
    ],
    correctIndex: 3,
    explanation:
      'Trên iOS, cơ chế TCC (Transparency, Consent, and Control) bắt buộc mọi ứng dụng phải cung cấp chuỗi giải thích mục đích (`NS*UsageDescription`) trong `Info.plist`; nếu thiếu, hệ điều hành sẽ chấm dứt app ngay lập tức (SIGABRT crash) ngay khi gọi API Camera/Location. Trên Android, nếu thiếu `<uses-permission>` tương ứng trong `AndroidManifest.xml`, hộp thoại sẽ không hiện (tự động Denied) và gọi trực tiếp API vị trí/camera sẽ ném `SecurityException`.',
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
      'Sử dụng `FusedLocationProviderClient` với `PRIORITY_BALANCED_POWER_ACCURACY` và hủy đăng ký cảm biến trong `onPause()`.',
      'Polling GPS bằng `PRIORITY_HIGH_ACCURACY` mỗi 1 giây liên tục ngay cả khi đứng yên, giữ `PARTIAL_WAKE_LOCK` không giải phóng và đăng ký `Accelerometer` mức `SENSOR_DELAY_FASTEST` trong `onCreate()` mà không hủy.',
      'Sử dụng Geofencing API với bán kính 150m cho các điểm giao hàng và dùng CameraX `bindToLifecycle()` khi chụp ảnh xác nhận.',
      'Đặt thuộc tính `android:required="false"` cho cảm biến từ trường và sử dụng `maxReportLatencyUs` để gom mẫu cảm biến.',
    ],
    correctIndex: 1,
    explanation:
      'Tổ hợp ba lỗi trong phương án đúng tạo thành "thảm họa tiêu hao pin" điển hình trên di động: (1) ép chip GPS chạy `PRIORITY_HIGH_ACCURACY` mỗi 1 giây liên tục kể cả lúc tài xế dừng chờ, (2) giữ `PARTIAL_WAKE_LOCK` ngăn CPU vào trạng thái ngủ sâu, và (3) đăng ký Accelerometer ở tần suất `FASTEST` không gắn vòng đời hủy ở `onPause()`. Ngược lại, các phương án nhiễu còn lại (dùng `PRIORITY_BALANCED_POWER_ACCURACY`, Geofencing, CameraX `bindToLifecycle()`, hay batching với `maxReportLatencyUs`) đều là những thực hành tốt giúp tiết kiệm pin.',
    theory:
      'Ba nguồn hao pin lớn nhất liên quan phần cứng di động là: GPS tần suất cao liên tục, WakeLock không được giải phóng ngăn CPU ngủ, và Sensor/Camera không hủy đăng ký theo vòng đời.',
    examTip:
      'Gặp câu hỏi kiểm toán pin (Battery Audit), hãy tìm tổ hợp "GPS High Accuracy dày đặc + WakeLock quên release + Sensor FASTEST không unregister".',
  },
];
