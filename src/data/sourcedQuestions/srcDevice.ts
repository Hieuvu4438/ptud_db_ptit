import type { RawQuestion } from '../../types/quiz';

export const SRC_DEVICE_QUESTIONS: readonly RawQuestion[] = [
  {
    id: 'SRC-DEVICE-01',
    topicId: 'MAD-DEVICE',
    difficulty: 'easy',
    keywords: ['Permission', 'Runtime Permission'],
    question:
      'Theo tài liệu Android Developers về mô hình sandbox và phân quyền, điều kiện nào buộc ứng dụng phải thực hiện quy trình xin quyền tại thời điểm chạy (Runtime Permission) thay vì được hệ thống tự động cấp khi cài đặt?',
    options: [
      'Ứng dụng khai báo các quyền nhóm Normal như `INTERNET` hoặc `VIBRATE` trên thiết bị Android 5.1 (API 22) trở xuống.',
      'Ứng dụng khai báo các quyền thuộc nhóm nguy hiểm (dangerous permissions) và chạy trên thiết bị Android 6.0 (API 23) trở lên.',
      'Ứng dụng đọc hoặc ghi dữ liệu bên trong chính thư mục lưu trữ nội bộ thuộc sandbox riêng của ứng dụng đó.',
      'Ứng dụng chỉ sử dụng quyền nhóm Signature được ký bằng cùng chứng chỉ số trên các máy Android 8.0 (API 26) trở lên.',
    ],
    correctIndex: 1,
    hint: 'Nhớ lại mốc phiên bản hệ điều hành đánh dấu cơ chế cấp quyền khi đang chạy và mức độ bảo vệ áp dụng cho dữ liệu nhạy cảm ngoài sandbox.',
    explanation:
      'Mỗi ứng dụng Android chạy trong một sandbox giới hạn truy cập. Khi cần dùng tài nguyên hay dữ liệu riêng tư ngoài sandbox thông qua dangerous permissions trên thiết bị Android 6.0 (API level 23) trở lên, ứng dụng bắt buộc phải xin quyền tại thời điểm chạy. Các quyền nhóm Normal/Signature hoặc ứng dụng chạy trên Android 5.1 (API 22) trở xuống được hệ thống xử lý lúc cài đặt, còn thao tác trong thư mục sandbox nội bộ không cần xin quyền runtime.',
    theory:
      'Android cô lập ứng dụng trong sandbox hạn chế; từ Android 6.0 (API 23) trở lên, mọi dangerous permission truy cập dữ liệu hoặc phần cứng nhạy cảm ngoài sandbox bắt buộc phải xin tại runtime.',
    examTip:
      'Nhớ mốc phiên bản kinh điển: Android 6.0 (API 23) trở lên + dangerous permissions -> bắt buộc xin Runtime Permission.',
    source: {
      name: 'Android Developers — Request runtime permissions',
      url: 'https://developer.android.com/training/permissions/requesting',
      license: 'CC BY 4.0',
    },
  },
  {
    id: 'SRC-DEVICE-02',
    topicId: 'MAD-DEVICE',
    difficulty: 'easy',
    keywords: ['Sensor', 'Device Capability'],
    question:
      'Theo tài liệu Sensors Overview của Android Developers, nền tảng Android phân loại các cảm biến tích hợp trên thiết bị thành ba nhóm lớn nào?',
    options: [
      'Cảm biến kết nối (Connectivity), cảm biến đồ họa (Graphics) và cảm biến lưu trữ (Storage) của hệ thống.',
      'Cảm biến âm thanh (Audio), cảm biến hình ảnh (Camera) và cảm biến sinh trắc học (Biometric) tích hợp sẵn.',
      'Cảm biến phần cứng thô (Raw Hardware), cảm biến hợp nhất (Fused) và cảm biến ngoại vi qua Bluetooth.',
      'Cảm biến chuyển động (Motion), cảm biến môi trường (Environmental) và cảm biến vị trí (Position).',
    ],
    correctIndex: 3,
    hint: 'Hãy phân nhóm các cảm biến tiêu biểu như gia tốc kế/con quay hồi chuyển, nhiệt độ/ánh sáng, và từ trường/hướng thiết bị thành ba họ lớn.',
    explanation:
      'Tài liệu Android Sensors Overview định nghĩa rõ ba nhóm cảm biến chính: Motion sensors (đo lực gia tốc và lực xoay theo ba trục như accelerometer, gravity, gyroscope, rotation vector), Environmental sensors (đo thông số môi trường như nhiệt độ, áp suất, ánh sáng, độ ẩm) và Position sensors (đo vị trí vật lý/hướng thiết bị như orientation, magnetometer). Các cách phân chia theo kết nối, đồ họa, sinh trắc học hay Bluetooth không phải ba nhóm chuẩn của Android Sensor Framework.',
    theory:
      'Android Sensor Framework hỗ trợ ba nhóm cảm biến cốt lõi: Motion sensors (chuyển động), Environmental sensors (môi trường xung quanh) và Position sensors (vị trí/hướng vật lý).',
    examTip:
      'Bộ ba phân loại Sensor chuẩn trên Android: Motion (gia tốc/xoay) + Environmental (nhiệt độ/áp suất/ánh sáng) + Position (từ trường/hướng).',
    source: {
      name: 'Android Developers — Sensors Overview',
      url: 'https://developer.android.com/develop/sensors-and-location/sensors/sensors_overview',
      license: 'CC BY 4.0',
    },
  },
  {
    id: 'SRC-DEVICE-03',
    topicId: 'MAD-DEVICE',
    difficulty: 'easy',
    keywords: ['Sensor', 'Accelerometer', 'Device Capability'],
    question:
      'Trong Android Sensor Framework, sự khác biệt giữa cảm biến dựa trên phần cứng (hardware-based) và cảm biến dựa trên phần mềm (software-based / virtual sensor) là gì?',
    options: [
      'Cảm biến phần cứng đo trực tiếp bằng linh kiện vật lý, còn cảm biến phần mềm suy diễn từ một hoặc nhiều cảm biến phần cứng.',
      'Cảm biến phần cứng chỉ trả dữ liệu thô qua C++ NDK, còn cảm biến phần mềm là lớp wrapper Java/Kotlin đọc trực tiếp chip vật lý.',
      'Cảm biến phần cứng chỉ hoạt động khi màn hình bật sáng, còn cảm biến phần mềm dùng thuật toán nền để ước lượng lúc máy tắt màn hình.',
      'Cảm biến phần mềm đo trực tiếp đại lượng vật lý bằng bộ xử lý phụ, còn cảm biến phần cứng chỉ dùng cho thiết bị hỗ trợ ARCore.',
    ],
    correctIndex: 0,
    hint: 'Liên hệ hai ví dụ điển hình là Accelerometer và Linear Acceleration: một cái gắn trực tiếp chip đo, còn cái kia được tổng hợp toán học từ đâu?',
    explanation:
      'Theo Android Developers, hardware-based sensors là các thành phần vật lý gắn trong thiết bị đo trực tiếp tính chất vật lý như gia tốc, cường độ từ trường hay góc xoay. Ngược lại, software-based sensors (còn gọi là virtual hoặc synthetic sensors) không phải linh kiện vật lý độc lập mà suy xuất dữ liệu từ một hay nhiều cảm biến phần cứng, ví dụ cảm biến gia tốc tuyến tính (`TYPE_LINEAR_ACCELERATION`) và cảm biến trọng lực (`TYPE_GRAVITY`). Cả hai đều truy cập thống nhất qua Android Sensor Framework và không phân chia theo NDK, trạng thái màn hình hay ARCore.',
    theory:
      'Android Sensor Framework bao gồm cả hardware-based sensors (linh kiện vật lý đo trực tiếp) và software-based/virtual sensors (tổng hợp dữ liệu từ một hoặc nhiều cảm biến phần cứng).',
    examTip:
      'Nhớ cặp ví dụ kinh điển: Accelerometer/Gyroscope luôn là hardware-based; Linear Acceleration và Gravity là ví dụ tiêu biểu của software-based (virtual) sensor.',
    source: {
      name: 'Android Developers — Sensors Overview',
      url: 'https://developer.android.com/develop/sensors-and-location/sensors/sensors_overview',
      license: 'CC BY 4.0',
    },
  },
  {
    id: 'SRC-DEVICE-04',
    topicId: 'MAD-DEVICE',
    difficulty: 'easy',
    keywords: ['Camera', 'Device Capability'],
    question:
      'Trong kiến trúc Jetpack CameraX với bốn Use Case độc lập (`Preview`, `ImageAnalysis`, `ImageCapture`, `VideoCapture`), Use Case nào cung cấp các bộ đệm ảnh `ImageProxy` (định dạng YUV) truy cập được từ CPU để xử lý thị giác máy tính hoặc quét mã vạch theo thời gian thực?',
    options: [
      '`Preview`, vì nó kết nối `PreviewView` qua `SurfaceProvider` để hiển thị trực tiếp luồng hình ảnh lên màn hình.',
      '`ImageCapture`, vì nó chuyên chụp ảnh tĩnh độ phân giải cao và lưu trực tiếp xuống bộ nhớ của thiết bị di động.',
      '`ImageAnalysis`, vì nó cấp khung hình `ImageProxy` trên luồng nền để xử lý thị giác máy tính hoặc ML Kit.',
      '`VideoCapture`, vì nó điều phối bộ mã hóa âm thanh cùng hình ảnh để ghi tệp video liên tục xuống bộ nhớ trong.',
    ],
    correctIndex: 2,
    hint: 'Đối chiếu tên gọi bốn Use Case của CameraX với mục tiêu kỹ thuật: hiển thị xem trước, chụp tĩnh, quay video hay phân tích từng khung hình trên CPU?',
    explanation:
      'Kiến trúc CameraX tách chức năng camera thành các Use Case có thể kết hợp độc lập. `ImageAnalysis` cung cấp các bộ đệm khung hình `ImageProxy` (thường ở định dạng YUV) mà CPU có thể truy cập trực tiếp trên một executor nền — rất lý tưởng cho nhận diện mã vạch, OCR hay ML Kit. Trong khi đó, `Preview` chỉ render luồng trực tiếp lên `Surface` của `PreviewView`, `ImageCapture` tối ưu chụp ảnh tĩnh độ phân giải cao, còn `VideoCapture` dùng cho ghi hình kèm âm thanh.',
    theory:
      'CameraX tổ chức quanh bốn Use Case mô-đun: `Preview` (xem trực tiếp), `ImageAnalysis` (phân tích khung hình `ImageProxy` cho CV/ML), `ImageCapture` (chụp ảnh tĩnh) và `VideoCapture` (quay video).',
    examTip:
      'Thấy yêu cầu "đọc từng frame `ImageProxy` / YUV cho ML Kit hoặc barcode" trong CameraX -> chọn ngay `ImageAnalysis`.',
    source: {
      name: 'Android Developers — CameraX architecture',
      url: 'https://developer.android.com/training/camerax/architecture',
      license: 'CC BY 4.0',
    },
  },
  {
    id: 'SRC-DEVICE-05',
    topicId: 'MAD-DEVICE',
    difficulty: 'easy',
    keywords: ['Location', 'Permission', 'GPS'],
    question:
      'Theo hướng dẫn Request location permissions của Android Developers, mỗi quyền truy cập vị trí được đặc trưng bởi tổ hợp hai tiêu chí nào, và tình huống nào sau đây thuộc loại truy cập vị trí chạy nền (background location)?',
    options: [
      'Gồm tần suất cập nhật và mức tiêu thụ pin; dẫn đường từng khúc cua khi màn hình bản đồ đang mở cần background location.',
      'Gồm loại truy cập (foreground/background) và độ chính xác (precise/approximate); Geofencing và chia sẻ vị trí liên tục cần background.',
      'Gồm nguồn tín hiệu (GPS/Wi-Fi) và vùng địa lý; gửi vị trí một lần trong ứng dụng nhắn tin bắt buộc phải xin background location.',
      'Gồm quyền đọc vị trí (read) và quyền ghi nhật ký tọa độ (write); tìm quán cà phê gần đây khi bấm nút tìm kiếm thuộc background location.',
    ],
    correctIndex: 1,
    hint: 'Hãy tách hai chiều phân loại vị trí (ngữ cảnh chạy và mức độ chính xác), rồi xét tính năng nào vẫn cần theo dõi khi người dùng rời ứng dụng.',
    explanation:
      'Tài liệu Android Developers nêu rõ mỗi quyền vị trí là sự kết hợp của Category (foreground location hoặc background location) và Accuracy (precise hoặc approximate). Những tính năng chỉ chia sẻ/nhận vị trí một lần hoặc trong khoảng thời gian xác định như dẫn đường turn-by-turn, tìm điểm gần đây hay gửi vị trí trong tin nhắn thuộc foreground location. Ngược lại, chia sẻ vị trí liên tục với người thân hoặc theo dõi vùng địa lý bằng Geofencing API đòi hỏi background location.',
    theory:
      'Quyền vị trí Android gồm hai chiều phân loại: Category (Foreground vs Background) và Accuracy (Precise vs Approximate); Background location chỉ dành cho tính năng theo dõi liên tục hoặc Geofencing.',
    examTip:
      'Phân loại nhanh theo Android docs: Turn-by-turn / gửi vị trí chat = Foreground; Family continuous sharing / Geofencing = Background.',
    source: {
      name: 'Android Developers — Request location permissions',
      url: 'https://developer.android.com/develop/sensors-and-location/location/permissions',
      license: 'CC BY 4.0',
    },
  },
  {
    id: 'SRC-DEVICE-06',
    topicId: 'MAD-DEVICE',
    difficulty: 'easy',
    keywords: ['Gyroscope', 'Accelerometer', 'Sensor'],
    question:
      'Theo bảng thông số Motion sensors của Android Developers, kiến trúc phần cứng và đơn vị đo tương ứng của `TYPE_GYROSCOPE` và `TYPE_ACCELEROMETER` trong mảng `SensorEvent.values` là gì?',
    options: [
      'Cả hai luôn là phần cứng; `TYPE_GYROSCOPE` đo tốc độ xoay 3 trục (`rad/s`), còn `TYPE_ACCELEROMETER` đo gia tốc gồm trọng lực (`m/s²`).',
      'Cả hai luôn là phần mềm tổng hợp; `TYPE_GYROSCOPE` đo góc xoay tích lũy (`độ`), còn `TYPE_ACCELEROMETER` đo vận tốc (`m/s`).',
      '`TYPE_GYROSCOPE` là phần mềm trả về gia tốc (`m/s²`), còn `TYPE_ACCELEROMETER` là phần cứng trả về tốc độ góc (`rad/s`).',
      'Cả hai trả về một giá trị vô hướng duy nhất trong `SensorEvent.values[0]` biểu diễn tần số dao động thiết bị theo đơn vị `Hz`.',
    ],
    correctIndex: 0,
    hint: 'Nhớ bản chất vật lý của hai cảm biến phần cứng này: gia tốc tuyến tính theo 3 trục dùng đơn vị chuẩn SI nào, còn vận tốc góc xoay dùng đơn vị gì?',
    explanation:
      'Tài liệu Motion sensors khẳng định `TYPE_ACCELEROMETER` và `TYPE_GYROSCOPE` luôn là cảm biến phần cứng (trong khi gravity, linear acceleration hay rotation vector có thể là phần cứng hoặc phần mềm). Trong mỗi `SensorEvent`, mảng `values` gồm 3 phần tử cho trục x, y, z: `TYPE_GYROSCOPE` đo tốc độ xoay (rate of rotation) tính bằng `rad/s`, còn `TYPE_ACCELEROMETER` đo lực gia tốc (bao gồm trọng lực) tính bằng `m/s²`. Các phương án còn lại đều sai về kiến trúc phần cứng, số phần tử hoặc đơn vị đo.',
    theory:
      'Accelerometer (`m/s²`, 3 trục, bao gồm trọng lực) và Gyroscope (`rad/s`, tốc độ xoay quanh 3 trục) đều luôn là cảm biến phần cứng (hardware-based) trả về mảng float 3 phần tử trong `SensorEvent.values`.',
    examTip:
      'Kiểm tra đơn vị đo trong đề thi: `TYPE_ACCELEROMETER` -> `m/s²`; `TYPE_GYROSCOPE` -> `rad/s` (không phải độ/giây hay Hz).',
    source: {
      name: 'Android Developers — Motion sensors',
      url: 'https://developer.android.com/develop/sensors-and-location/sensors/sensors_motion',
      license: 'CC BY 4.0',
    },
  },
  {
    id: 'SRC-DEVICE-07',
    topicId: 'MAD-DEVICE',
    difficulty: 'easy',
    keywords: ['Battery', 'Device Capability'],
    question:
      'Trong cơ chế tối ưu năng lượng của Android, sự khác biệt cốt lõi giữa Doze Mode và App Standby là gì?',
    options: [
      'Doze Mode chỉ hạn chế mạng của từng ứng dụng khi nền, còn App Standby đưa toàn bộ thiết bị vào trạng thái ngủ sâu khi tắt màn hình.',
      'Doze Mode chỉ kích hoạt khi pin thiết bị xuống dưới 15% kèm Battery Saver, còn App Standby chỉ chạy khi bật Wi-Fi.',
      'Doze Mode chỉ vô hiệu hóa dịch vụ định vị GPS và cảm biến, còn App Standby chỉ tạm dừng các tiến trình tải tệp qua DownloadManager.',
      'Doze Mode áp dụng toàn thiết bị khi rút sạc, đứng yên và tắt màn hình lâu; App Standby áp dụng từng ứng dụng ít được tương tác.',
    ],
    correctIndex: 3,
    hint: 'Hãy so sánh phạm vi tác động của hai cơ chế tiết kiệm pin này: một cơ chế áp dụng cho toàn bộ máy khi bất động, cơ chế kia đánh giá riêng từng app.',
    explanation:
      'Theo tài liệu tối ưu pin Android Developers, Doze Mode hoạt động trên toàn thiết bị (device-wide) khi máy rút sạc, đứng yên và tắt màn hình đủ lâu để trì hoãn CPU/mạng nền. Ngược lại, App Standby áp dụng ở mức từng ứng dụng (per-app) cho những ứng dụng mà người dùng không mở tương tác, không có thông báo hoạt động và không chạy foreground service. Cả hai đều không chỉ kích hoạt ở ngưỡng 15% pin hay chỉ khóa riêng GPS và DownloadManager.',
    theory:
      'Android tiết kiệm pin qua hai lớp chính: Doze Mode (toàn thiết bị khi rút sạc, đứng yên, tắt màn hình) và App Standby (theo từng ứng dụng ít được người dùng tương tác).',
    examTip:
      'Phân biệt phạm vi: Doze = toàn thiết bị (device-wide, dựa vào trạng thái sạc/màn hình/chuyển động); App Standby = từng ứng dụng (per-app, dựa vào mức độ tương tác).',
    source: {
      name: 'Android Developers — Power & Connectivity Optimization',
      url: 'https://developer.android.com/topic/performance/power',
      license: 'CC BY 4.0',
    },
  },
  {
    id: 'SRC-DEVICE-08',
    topicId: 'MAD-DEVICE',
    difficulty: 'medium',
    keywords: ['Runtime Permission', 'Permission', 'Granted/Denied'],
    question:
      'Trong nguyên tắc "Don\'t assume any system behavior" của hướng dẫn Request runtime permissions trên Android Developers, vì sao lập trình viên KHÔNG được giả định rằng các quyền nằm trong cùng một nhóm quyền (permission group) sẽ luôn tự động được cấp cùng nhau?',
    options: [
      'Vì hệ điều hành Android chỉ cho phép một ứng dụng khai báo duy nhất một quyền nguy hiểm thuộc mỗi nhóm trong tệp `AndroidManifest.xml`.',
      'Vì khái niệm nhóm quyền chỉ được áp dụng cho các quyền Normal và Signature, còn quyền Dangerous luôn được quản lý rời rạc không nhóm.',
      'Vì nhóm quyền chỉ gom hộp thoại UX và có thể đổi theo bản Android; ứng dụng phải luôn kiểm tra, xin từng quyền cụ thể.',
      'Vì ngay khi người dùng cấp một quyền bất kỳ trong nhóm thì hệ thống tự động thu hồi tạm thời các quyền còn lại để bảo vệ quyền riêng tư.',
    ],
    correctIndex: 2,
    hint: 'Tự hỏi mục đích thực sự của permission group là để đảm bảo hợp đồng API cố định hay chỉ là cơ chế gom nhóm giao diện hộp thoại có thể thay đổi?',
    explanation:
      'Android Developers nhấn mạnh: permission group chỉ là cơ chế UX để hệ thống gom bớt hộp thoại khi ứng dụng xin các quyền liên quan mật thiết, không phải một cam kết API cố định. Ánh xạ quyền vào nhóm có thể thay đổi theo từng bản cập nhật hệ điều hành, do đó lập trình viên không bao giờ được giả định hễ có một quyền trong nhóm là đương nhiên có các quyền khác mà phải kiểm tra và yêu cầu đích danh từng quyền ứng dụng cần.',
    theory:
      'Nguyên tắc "Don\'t assume any system behavior": không dựa vào cấu trúc permission group để suy luận quyền đã được cấp, vì nhóm quyền chỉ phục vụ tối ưu số lượng hộp thoại và có thể thay đổi theo phiên bản Android.',
    examTip:
      'Thấy đáp án đề xuất "chỉ cần xin 1 quyền đại diện là tự có cả nhóm quyền (permission group)" -> bẫy sai kinh điển theo tài liệu Android.',
    source: {
      name: 'Android Developers — Request runtime permissions',
      url: 'https://developer.android.com/training/permissions/requesting',
      license: 'CC BY 4.0',
    },
  },
  {
    id: 'SRC-DEVICE-09',
    topicId: 'MAD-DEVICE',
    difficulty: 'medium',
    keywords: ['Runtime Permission', 'Granted/Denied'],
    question:
      'Theo các nguyên tắc cơ bản khi thiết kế luồng giải thích lý do xin quyền (Educational UI / Rationale) trong tài liệu Request runtime permissions của Android Developers, hành vi giao diện nào là bắt buộc tuân thủ?',
    options: [
      'Không chặn người dùng: luôn có tùy chọn hủy luồng giải thích và suy giảm tính năng nhẹ nhàng nếu quyền bị từ chối.',
      'Giữ hộp thoại giải thích không thể đóng bằng nút Back cho tới khi người dùng chuyển sang Cài đặt và cấp đủ quyền.',
      'Bắt buộc hiện màn hình giải thích ở mọi lần gọi tính năng kể cả khi hệ thống báo không cần hiển thị rationale nữa.',
      'Gom toàn bộ quyền nhạy cảm để xin một lần ở màn hình chào lúc mở app thay vì hiện giải thích đúng ngữ cảnh tính năng.',
    ],
    correctIndex: 0,
    hint: 'Nhớ ba nguyên tắc UX xin quyền của Android: hỏi đúng ngữ cảnh, không ép buộc chặn luồng người dùng, và xử lý graceful degradation khi bị từ chối.',
    explanation:
      'Tài liệu Android Developers quy định rõ các nguyên tắc cốt lõi: xin quyền đúng ngữ cảnh khi người dùng bắt đầu tương tác tính năng, không chặn người dùng ("Don\'t block the user") bằng cách luôn có nút hủy luồng Educational UI, và suy giảm nhẹ nhàng khi bị từ chối hoặc thu hồi. Ngoài ra, nếu hệ thống báo không cần hiện rationale thì nên tiến thẳng tới bước yêu cầu thay vì ép hiện UI dư thừa.',
    theory:
      'Luồng Educational UI giải thích Runtime Permission phải cho phép hủy bỏ tự do ("Don\'t block the user"), chỉ hiển thị khi phù hợp và kết hợp graceful degradation nếu quyền bị từ chối/thu hồi.',
    examTip:
      'Nguyên tắc UX xin quyền chuẩn Google: "Ask in context" + "Don\'t block the user (có nút hủy)" + "Gracefully degrade".',
    source: {
      name: 'Android Developers — Request runtime permissions',
      url: 'https://developer.android.com/training/permissions/requesting',
      license: 'CC BY 4.0',
    },
  },
  {
    id: 'SRC-DEVICE-10',
    topicId: 'MAD-DEVICE',
    difficulty: 'medium',
    keywords: ['Camera', 'Device Capability'],
    question:
      'Quan sát đoạn mã Jetpack CameraX dưới đây. Vai trò của `ProcessCameraProvider`, `CameraSelector` và `Preview.setSurfaceProvider(...)` trong kiến trúc CameraX lần lượt là gì?',
    codeSnippet: `val preview = Preview.Builder().build().also {
    it.setSurfaceProvider(previewView.surfaceProvider)
}
val imageCapture = ImageCapture.Builder()
    .setCaptureMode(ImageCapture.CAPTURE_MODE_MINIMIZE_LATENCY)
    .build()

cameraProvider.bindToLifecycle(
    lifecycleOwner,
    CameraSelector.DEFAULT_BACK_CAMERA,
    preview,
    imageCapture
)`,
    options: [
      '`ProcessCameraProvider` vẽ khung hình lên GPU, `CameraSelector` nén ảnh JPEG, còn `setSurfaceProvider` lưu tệp vào MediaStore.',
      '`ProcessCameraProvider` kiểm tra quyền camera, `CameraSelector` chọn độ phân giải, còn `setSurfaceProvider` kích hoạt quay nền.',
      '`ProcessCameraProvider` chuyển đổi định dạng YUV sang RGB, `CameraSelector` cân bằng phơi sáng, còn `setSurfaceProvider` tự đóng phiên khi ẩn app.',
      '`ProcessCameraProvider` gắn phiên camera vào `LifecycleOwner`, `CameraSelector` chọn ống kính, còn `setSurfaceProvider` nối luồng `Preview`.',
    ],
    correctIndex: 3,
    hint: 'Đọc tên các phương thức ngay trong đoạn mã: bindToLifecycle, DEFAULT_BACK_CAMERA và previewView.surfaceProvider gợi ý chính xác vai trò từng lớp.',
    explanation:
      'Trong kiến trúc CameraX: `ProcessCameraProvider` là thành phần trung tâm truy vấn khả năng phần cứng và gắn các Use Case vào `LifecycleOwner` để tự động mở/đóng phiên theo vòng đời; `CameraSelector` chỉ định ống kính vật lý (như `DEFAULT_BACK_CAMERA` hay `DEFAULT_FRONT_CAMERA`); còn `Preview.setSurfaceProvider(previewView.surfaceProvider)` kết nối luồng xem trực tiếp với `Surface` hiển thị của `PreviewView`. Ngoài ra `CAPTURE_MODE_MINIMIZE_LATENCY` tối ưu tốc độ chụp ảnh nhanh cho `ImageCapture`.',
    theory:
      'Kiến trúc CameraX liên kết ba trụ cột: `ProcessCameraProvider` (quản lý phiên theo `LifecycleOwner`), `CameraSelector` (chọn ống kính vật lý) và các Use Case (`Preview` nối `PreviewView.surfaceProvider`, `ImageCapture`, `ImageAnalysis`, `VideoCapture`).',
    examTip:
      'Gặp code CameraX hãy khớp đúng vai trò: `ProcessCameraProvider` = gắn vòng đời; `CameraSelector` = chọn ống kính; `SurfaceProvider` = nơi render `Preview`.',
    source: {
      name: 'Android Developers — CameraX architecture',
      url: 'https://developer.android.com/training/camerax/architecture',
      license: 'CC BY 4.0',
    },
  },
  {
    id: 'SRC-DEVICE-11',
    topicId: 'MAD-DEVICE',
    difficulty: 'medium',
    keywords: ['Location', 'Permission', 'Battery'],
    question:
      'Theo tài liệu Request location permissions của Android Developers, trong hai tình huống nào hệ thống coi ứng dụng đang sử dụng quyền vị trí Foreground (foreground location), và khai báo bắt buộc từ Android 10 (API 29) trở lên cho tình huống chạy dịch vụ là gì?',
    options: [
      'Chỉ khi Activity đang hiển thị trên màn hình và người dùng bật đồng thời GPS lẫn Wi-Fi; Service không cần khai báo loại gì thêm.',
      'Khi Activity đang hiển thị hoặc chạy Foreground Service có thông báo liên tục (bắt buộc `android:foregroundServiceType="location"` từ Android 10+).',
      'Khi ứng dụng chạy WorkManager định kỳ ở chế độ nền hoặc chạy một Background Service ẩn không hiển thị thông báo trên thanh trạng thái.',
      'Chỉ khi ứng dụng đã được cấp quyền `ACCESS_BACKGROUND_LOCATION` và đăng ký nhận sự kiện vị trí qua `BroadcastReceiver` tĩnh.',
    ],
    correctIndex: 1,
    hint: 'Ngoài màn hình Activity đang mở, ứng dụng còn có thể giữ trạng thái foreground khi tắt màn hình bằng loại Service nào và thuộc tính Manifest gì?',
    explanation:
      'Android Developers định nghĩa hai trường hợp hệ thống tính là foreground location: (1) một Activity thuộc ứng dụng đang hiển thị trên màn hình, hoặc (2) ứng dụng đang chạy một Foreground Service hiển thị thông báo bền vững để người dùng nhận biết (kể cả khi người dùng nhấn Home hay tắt màn hình). Từ Android 10 (API level 29) trở lên, thẻ `<service>` trong Manifest bắt buộc khai báo `android:foregroundServiceType="location"`. WorkManager nền, Background Service ẩn hay BroadcastReceiver tĩnh không phải foreground location.',
    theory:
      'Foreground location bao gồm cả Activity đang hiển thị lẫn Foreground Service có thông báo minh bạch và khai báo `android:foregroundServiceType="location"` (bắt buộc từ Android 10 / API 29+).',
    examTip:
      'Nhớ mốc Android 10 (API 29+): chạy Foreground Service lấy vị trí khi tắt màn hình PHẢI có `android:foregroundServiceType="location"` trong Manifest.',
    source: {
      name: 'Android Developers — Request location permissions',
      url: 'https://developer.android.com/develop/sensors-and-location/location/permissions',
      license: 'CC BY 4.0',
    },
  },
  {
    id: 'SRC-DEVICE-12',
    topicId: 'MAD-DEVICE',
    difficulty: 'medium',
    keywords: ['Location', 'Runtime Permission', 'Granted/Denied'],
    question:
      'Với những ứng dụng chỉ cần lấy vị trí người dùng tại một số thời điểm cụ thể theo phiên (one-time / session-based access) thay vì cập nhật liên tục, tài liệu Android Developers khuyến nghị và chính sách Google Play cho Android 17 (API 37+) yêu cầu sử dụng cơ chế nào?',
    options: [
      'Yêu cầu ngay quyền `ACCESS_BACKGROUND_LOCATION` ở lần mở đầu tiên để ứng dụng không cần hỏi lại người dùng ở các phiên sau.',
      'Dùng `FusedLocationProviderClient` kèm khoảng cập nhật liên tục 1 giây trong `Application.onCreate()` ngay khi tiến trình khởi tạo.',
      'Sử dụng nút vị trí chuyên dụng (location button) để yêu cầu quyền truy cập vị trí cho riêng phiên sử dụng đó.',
      'Xin quyền `ACCESS_FINE_LOCATION` toàn cục kèm Foreground Service chạy thường trực nhằm giữ sẵn tọa độ mới nhất mọi thời điểm.',
    ],
    correctIndex: 2,
    hint: 'Với nhu cầu chỉ lấy tọa độ tại vài thời điểm rời rạc theo thao tác người dùng, Android cung cấp thành phần UI chuyên biệt nào để cấp quyền đúng phiên?',
    explanation:
      'Tài liệu Request location permissions chỉ ra rằng đối với các use case chỉ cần vị trí tại những điểm cụ thể trong trải nghiệm thay vì cập nhật xuyên suốt, ứng dụng nên dùng location button để xin quyền truy cập vị trí cho riêng phiên sử dụng đó. Thậm chí, nếu ứng dụng target Android 17 (API 37) trở lên và chỉ có các tính năng truy cập vị trí theo phiên, chính sách Google Play bắt buộc dùng location button. Xin background location, polling liên tục hay giữ Foreground Service thường trực đều vi phạm nguyên tắc tối thiểu hóa quyền.',
    theory:
      'Đối với nhu cầu vị trí không liên tục (one-time / session-based access), Android khuyến nghị sử dụng location button để cấp quyền theo đúng phiên tương tác thay vì yêu cầu quyền dài hạn.',
    examTip:
      'Thấy ngữ cảnh "chỉ cần vị trí tại một số thời điểm theo phiên (one-time access)" -> ưu tiên location button theo hướng dẫn Android Developers.',
    source: {
      name: 'Android Developers — Request location permissions',
      url: 'https://developer.android.com/develop/sensors-and-location/location/permissions',
      license: 'CC BY 4.0',
    },
  },
  {
    id: 'SRC-DEVICE-13',
    topicId: 'MAD-DEVICE',
    difficulty: 'medium',
    keywords: ['Sensor', 'Device Capability', 'Battery'],
    question:
      'Theo tài liệu Sensors Overview của Android Developers, ngoài việc đọc dữ liệu thô và đăng ký/hủy `SensorEventListener`, Android Sensor Framework cho phép ứng dụng kiểm tra những thuộc tính năng lực (capabilities) nào của từng cảm biến, và điểm nào cần lưu ý về sự đa dạng phần cứng?',
    options: [
      'Chỉ tra cứu được tên hãng sản xuất và phiên bản driver; mọi thiết bị đạt chuẩn Android đều bắt buộc tích hợp đủ toàn bộ các loại cảm biến như nhau.',
      'Chỉ đọc được tần số lấy mẫu tối đa và loại bus phần cứng; mỗi thiết bị chỉ được đăng ký tối đa một cảm biến vật lý cho từng loại đo.',
      'Chỉ kiểm tra được mức tiêu thụ pin tổng quát qua BatteryManager; ứng dụng không thể đặt tốc độ thu thập dữ liệu tối thiểu khi đăng ký.',
      'Tra cứu được dải đo tối đa, nhà sản xuất, mức tiêu thụ điện và độ phân giải; ít máy đủ mọi cảm biến và một máy có thể có nhiều cảm biến cùng loại.',
    ],
    correctIndex: 3,
    hint: 'Xem xét các getter trên đối tượng Sensor (dải đo, điện năng, độ phân giải) và thực tế phân mảnh phần cứng giữa các dòng máy Android khác nhau.',
    explanation:
      'Android Sensor Framework cung cấp API để xác định cảm biến nào hiện diện trên thiết bị và tra cứu chi tiết từng cảm biến gồm maximum range, manufacturer, power requirements và resolution, cũng như đặt tốc độ thu thập dữ liệu tối thiểu. Tài liệu cũng lưu ý rất ít thiết bị có đủ mọi loại cảm biến (như barometer hay thermometer ít phổ biến hơn accelerometer/magnetometer) và một thiết bị hoàn toàn có thể sở hữu nhiều cảm biến cùng loại (ví dụ hai gravity sensors với dải đo khác nhau).',
    theory:
      'Android Sensor Framework cho phép kiểm tra sự tồn tại và thông số từng cảm biến (range, manufacturer, power, resolution); lập trình viên không được mặc định mọi máy có đủ mọi cảm biến hay chỉ có một cảm biến mỗi loại.',
    examTip:
      'Không giả định mọi máy Android đều có Barometer/Gyroscope -> luôn kiểm tra tồn tại cảm biến và xem `getPower()` / `getMaximumRange()` khi tối ưu.',
    source: {
      name: 'Android Developers — Sensors Overview',
      url: 'https://developer.android.com/develop/sensors-and-location/sensors/sensors_overview',
      license: 'CC BY 4.0',
    },
  },
  {
    id: 'SRC-DEVICE-14',
    topicId: 'MAD-DEVICE',
    difficulty: 'medium',
    keywords: ['Accelerometer', 'Gyroscope', 'Sensor'],
    question:
      'Theo tài liệu Motion sensors của Android Developers, hai cảm biến chưa hiệu chuẩn `TYPE_ACCELEROMETER_UNCALIBRATED` và `TYPE_GYROSCOPE_UNCALIBRATED` trả về cấu trúc mảng `SensorEvent.values` gồm 6 phần tử có ý nghĩa gì?',
    options: [
      'Ba phần tử đầu (`values[0..2]`) là giá trị đo thô 3 trục chưa bù sai lệch, còn ba phần tử sau (`values[3..5]`) là ước lượng bias hoặc drift.',
      'Ba phần tử đầu (`values[0..2]`) là giá trị đã lọc nhiễu Kalman theo 3 trục, còn ba phần tử sau (`values[3..5]`) là độ lệch chuẩn thống kê.',
      'Ba phần tử đầu (`values[0..2]`) biểu diễn vận tốc tức thời trên hệ trục máy, còn ba phần tử sau (`values[3..5]`) là góc xoay theo hệ tọa độ thế giới.',
      'Ba phần tử đầu (`values[0..2]`) lưu mẫu đo ở chu kỳ hiện tại, còn ba phần tử sau (`values[3..5]`) lưu bản sao mẫu đo của chu kỳ liền trước.',
    ],
    correctIndex: 0,
    hint: 'Vì tên cảm biến có hậu tố UNCALIBRATED, hãy nghĩ nó cần trả kèm thêm tham số bù nào bên cạnh 3 giá trị đo thô để thuật toán tự hiệu chuẩn.',
    explanation:
      'Bảng 1 của tài liệu Android Motion sensors mô tả rõ: `TYPE_ACCELEROMETER_UNCALIBRATED` cung cấp `values[0..2]` là gia tốc đo được theo X, Y, Z không có bù bias (`m/s²`) và `values[3..5]` là ước lượng bias (estimated bias) theo X, Y, Z; tương tự `TYPE_GYROSCOPE_UNCALIBRATED` cung cấp `values[0..2]` là tốc độ xoay không bù trôi (`rad/s`) và `values[3..5]` là ước lượng độ trôi (estimated drift). Thiết kế này giúp các thuật toán hiệu chuẩn/hợp nhất cảm biến nâng cao tự xử lý dữ liệu thô kèm tham số bù.',
    theory:
      'Các cảm biến motion chưa hiệu chuẩn (`*_UNCALIBRATED`) trả về mảng 6 giá trị: 3 thành phần đo thô chưa bù (`values[0..2]`) và 3 thành phần ước lượng bias/drift (`values[3..5]`) cho các trục X, Y, Z.',
    examTip:
      'Thấy `TYPE_ACCELEROMETER_UNCALIBRATED` hoặc `TYPE_GYROSCOPE_UNCALIBRATED` -> nhớ mảng 6 phần tử: `[0..2]` = giá trị thô chưa bù; `[3..5]` = ước lượng bias/drift.',
    source: {
      name: 'Android Developers — Motion sensors',
      url: 'https://developer.android.com/develop/sensors-and-location/sensors/sensors_motion',
      license: 'CC BY 4.0',
    },
  },
  {
    id: 'SRC-DEVICE-15',
    topicId: 'MAD-DEVICE',
    difficulty: 'medium',
    keywords: ['Battery', 'Device Capability'],
    question:
      'Khi thiết bị Android đi vào chế độ Doze Mode, những hạn chế nào được áp dụng đối với ứng dụng và hệ điều hành cho phép ứng dụng hoàn tất các tác vụ đồng bộ nền bị trì hoãn bằng cơ chế nào?',
    options: [
      'Hệ thống chỉ hạ nhịp xung CPU và giảm tần suất vẽ khung hình, nhưng vẫn giữ nguyên toàn bộ wakelock, quét Wi-Fi và alarm chuẩn.',
      'Hệ thống ngưng mạng, bỏ qua wakelock, dừng quét Wi-Fi/BLE và gom alarm/job chạy định kỳ trong các cửa sổ bảo trì (maintenance windows) thưa dần.',
      'Hệ thống đóng băng tiến trình và xóa toàn bộ hàng đợi `WorkManager` chưa hoàn tất, buộc ứng dụng đăng ký lại từ đầu khi sáng màn hình.',
      'Hệ thống cắt hoàn toàn mọi kênh mạng kể cả thông báo FCM độ ưu tiên cao (high-priority) cho tới khi người dùng cắm sạc lại thiết bị.',
    ],
    correctIndex: 1,
    hint: 'Trong Doze Mode, Android không chặn vĩnh viễn mọi đồng bộ nền mà tạm gom chúng lại — hãy nhớ tên cơ chế "cửa sổ" mở ngắn định kỳ để xả hàng đợi.',
    explanation:
      'Trong Doze Mode, Android đình chỉ truy cập mạng, bỏ qua wakelock, dừng quét Wi-Fi/BLE và trì hoãn `AlarmManager`, job cũng như sync thông thường. Định kỳ, hệ thống thoát Doze thoáng qua trong các cửa sổ bảo trì (maintenance windows) để ứng dụng chạy các tác vụ đồng bộ đã gom sẵn, và khoảng cách giữa các cửa sổ này ngày càng giãn ra nếu máy tiếp tục bất động. `WorkManager` tự động tôn trọng Doze mà không bị xóa hàng đợi, còn tin nhắn khẩn cấp thực sự có thể dùng FCM high-priority.',
    theory:
      'Doze Mode đình chỉ mạng, wakelock, quét Wi-Fi/BLE và gom các công việc nền chạy theo đợt trong maintenance windows; dùng `WorkManager` cho tác vụ trì hoãn được và FCM high-priority cho cảnh báo thời gian thực.',
    examTip:
      'Nhớ cặp khái niệm Doze Mode: "tạm hoãn mạng/wakelock/alarm" + "gom chạy trong maintenance windows" + "dùng WorkManager".',
    source: {
      name: 'Android Developers — Power & Connectivity Optimization',
      url: 'https://developer.android.com/topic/performance/power',
      license: 'CC BY 4.0',
    },
  },
  {
    id: 'SRC-DEVICE-16',
    topicId: 'MAD-DEVICE',
    difficulty: 'hard',
    keywords: ['Location', 'GPS', 'Battery'],
    question:
      'Từ Android 12 trở lên, ứng dụng có thể gọi phương thức `getLocationPowerSaverMode()` để kiểm tra hành vi của dịch vụ vị trí khi chế độ Tiết kiệm pin (Battery Saver) đang bật. Nếu phương thức này trả về `LOCATION_MODE_FOREGROUND_ONLY`, ứng dụng cần hiểu hành vi thực tế như thế nào?',
    options: [
      'Toàn bộ phần cứng GPS và dịch vụ định vị mạng đều bị hệ điều hành tắt hoàn toàn ngay cả khi Activity bản đồ đang mở trên màn hình.',
      'Ứng dụng chỉ được nhận cập nhật vị trí từ các tác vụ chạy nền thụ động và bị tạm dừng cập nhật khi Activity đang ở Foreground.',
      'Ứng dụng vẫn nhận cập nhật vị trí khi ở Foreground hoặc chạy Foreground Service, kể cả lúc màn hình thiết bị tắt.',
      'Hệ điều hành tự động hạ toàn bộ yêu cầu vị trí của ứng dụng từ độ chính xác cao (`FINE`) xuống xấp xỉ (`COARSE`) trong suốt lúc sạc.',
    ],
    correctIndex: 2,
    hint: 'Đọc kỹ ngữ nghĩa của hậu tố FOREGROUND_ONLY và liên hệ lại hai trường hợp được Android xem là foreground location (Activity và Foreground Service).',
    explanation:
      'Theo ghi chú chính thức trong tài liệu Request location permissions của Android Developers, từ Android 12 trở đi ứng dụng có thể gọi `getLocationPowerSaverMode()` để biết chính sách vị trí dưới Battery Saver. Khi giá trị trả về là `LOCATION_MODE_FOREGROUND_ONLY`, các ứng dụng đang ở Foreground hoặc đang chạy Foreground Service vẫn tiếp tục nhận location updates kể cả khi màn hình tắt (trong khi các yêu cầu nền bị hạn chế nhằm bảo vệ pin).',
    theory:
      'Trên Android 12+, `PowerManager.getLocationPowerSaverMode()` cho phép kiểm tra ảnh hưởng của Battery Saver đến định vị; `LOCATION_MODE_FOREGROUND_ONLY` duy trì cập nhật cho Foreground/Foreground Service kể cả lúc tắt màn hình.',
    examTip:
      'Đọc kỹ tên hằng số `LOCATION_MODE_FOREGROUND_ONLY`: Foreground + Foreground Service VẪN nhận vị trí dưới Battery Saver (kể cả tắt màn hình), còn background bị chặn.',
    source: {
      name: 'Android Developers — Request location permissions',
      url: 'https://developer.android.com/develop/sensors-and-location/location/permissions',
      license: 'CC BY 4.0',
    },
  },
  {
    id: 'SRC-DEVICE-17',
    topicId: 'MAD-DEVICE',
    difficulty: 'hard',
    keywords: ['Camera', 'Battery', 'Device Capability'],
    question:
      'Trong kiến trúc CameraX nâng cao, khi vừa kết hợp nhiều Use Case (`Preview`, `ImageCapture`, `ImageAnalysis`) vừa xử lý khung hình thời gian thực hoặc cần điều khiển camera ngoài Activity/Fragment chuẩn, nhận định kỹ thuật nào sau đây là chính xác?',
    options: [
      'Tổ hợp Use Case song song tùy năng lực phần cứng; `ImageAnalysis` chạy executor nền có backpressure; hỗ trợ `LifecycleOwner` tùy biến qua `LifecycleRegistry`.',
      'CameraX ảo hóa đủ 4 Use Case song song trên mọi thiết bị; `ImageAnalysis` chạy trực tiếp Main Thread; phiên camera bắt buộc gắn vào `AppCompatActivity`.',
      'CameraX khóa cứng tối đa 2 Use Case cho mọi thiết bị; `ImageAnalysis` giữ toàn bộ `ImageProxy` trong hàng đợi RAM; không hỗ trợ custom `LifecycleOwner`.',
      'Số Use Case đồng thời chỉ phụ thuộc phiên bản Android; `ImageAnalysis` không áp dụng backpressure khi xử lý chậm; `LifecycleRegistry` chỉ dùng cho Camera2 thuần.',
    ],
    correctIndex: 0,
    hint: 'Kiểm tra lần lượt 3 khía cạnh kiến trúc CameraX: phụ thuộc mức phần cứng Camera2, chiến lược xử lý khung hình chậm, và cách điều khiển vòng đời ngoài Activity.',
    explanation:
      'Tài liệu CameraX architecture chỉ rõ ba điểm quan trọng: (1) số lượng Use Case kết hợp song song phụ thuộc năng lực phần cứng thiết bị (Camera2 hardware level); (2) `ImageAnalysis` chạy trên một background executor do lập trình viên cung cấp và xử lý backpressure (bỏ bớt khung hình hoặc chờ nếu phân tích chậm hơn chu kỳ khung hình, đòi hỏi đóng `ImageProxy` kịp thời); và (3) với các luồng xử lý đặc thù ngoài UI chuẩn, có thể triển khai custom `LifecycleOwner` dựa trên `LifecycleRegistry` để kiểm soát khởi tạo và giải phóng phiên camera sạch sẽ.',
    theory:
      'CameraX kết hợp nhiều Use Case theo giới hạn phần cứng thiết bị, xử lý `ImageAnalysis` trên executor nền có kiểm soát backpressure, và hỗ trợ `LifecycleOwner` tùy biến qua `LifecycleRegistry` cho kiến trúc không chuẩn UI.',
    examTip:
      'Nhớ 3 điểm nâng cao của CameraX: giới hạn tổ hợp Use Case theo phần cứng + backpressure trên background executor cho `ImageAnalysis` + custom `LifecycleOwner` với `LifecycleRegistry`.',
    source: {
      name: 'Android Developers — CameraX architecture',
      url: 'https://developer.android.com/training/camerax/architecture',
      license: 'CC BY 4.0',
    },
  },
  {
    id: 'SRC-DEVICE-18',
    topicId: 'MAD-DEVICE',
    difficulty: 'hard',
    keywords: ['Runtime Permission', 'Permission', 'Granted/Denied'],
    question:
      'Theo quy trình đầy đủ trong tài liệu Request runtime permissions của Android Developers, bước ĐẦU TIÊN trước cả khi khai báo quyền trong Manifest là gì, và vì sao "special permissions" lại không đi theo đúng quy trình hộp thoại runtime thông thường?',
    options: [
      'Bước đầu tiên là khai báo trước mọi quyền dự phòng trong Manifest; special permissions tự động được cấp lúc cài đặt giống Normal permissions.',
      'Bước đầu tiên là kiểm tra quyền bằng `checkSelfPermission()` ở màn hình chào; special permissions chỉ áp dụng cho thiết bị Android 5.1 trở xuống.',
      'Bước đầu tiên là gửi yêu cầu toàn bộ nhóm quyền qua `ActivityResultContracts`; special permissions luôn hiện cùng hộp thoại hệ thống như dangerous permissions.',
      'Bước đầu tiên là đánh giá xem có thể giải quyết mà không cần khai báo quyền; special permissions có quy trình cấp riêng do mức nhạy cảm đặc biệt.',
    ],
    correctIndex: 3,
    hint: 'Trước khi thêm <uses-permission> vào Manifest, tài liệu Android đề xuất bước "tối thiểu hóa quyền" nào, và quyền đặc biệt như vẽ đè lên app khác xin ở đâu?',
    explanation:
      'Hướng dẫn Request runtime permissions nhấn mạnh trước khi khai báo bất kỳ quyền nào, lập trình viên phải đánh giá xem có thể giải quyết bài toán mà không cần quyền hay không (ví dụ chụp ảnh qua ứng dụng camera hệ thống, tạm dừng phát media...). Sau đó mới khai báo Manifest, chờ người dùng kích hoạt thao tác, kiểm tra quyền mỗi lần thực thi và hiện rationale nếu cần. Ngoài ra, special permissions bảo vệ tài nguyên hệ thống đặc biệt nhạy cảm (như vẽ đè lên ứng dụng khác hay quản lý toàn bộ bộ nhớ) nên có quy trình cấp quyền riêng qua màn hình Cài đặt hệ thống.',
    theory:
      'Quy trình chuẩn bắt đầu từ bước đánh giá giải pháp không cần quyền (minimize permission requests), kiểm tra quyền trước mọi thao tác nhạy cảm, và tách biệt rõ quy trình giữa dangerous runtime permissions với special permissions.',
    examTip:
      'Bẫy thứ tự quy trình: bước 0 LUÔN là "đánh giá xem có làm được mà KHÔNG cần khai báo quyền không" trước khi viết `<uses-permission>` vào Manifest.',
    source: {
      name: 'Android Developers — Request runtime permissions',
      url: 'https://developer.android.com/training/permissions/requesting',
      license: 'CC BY 4.0',
    },
  },
  {
    id: 'SRC-DEVICE-19',
    topicId: 'MAD-DEVICE',
    difficulty: 'hard',
    keywords: ['Sensor', 'Accelerometer', 'Gyroscope'],
    question:
      'Theo tài liệu Motion sensors của Android Developers, tại sao cảm biến chuyển động (motion sensors) đứng riêng lẻ không phù hợp để xác định vị trí/hướng của thiết bị trong hệ quy chiếu thế giới (world\'s frame of reference), và vì sao tính khả dụng của các cảm biến chuyển động phần mềm lại biến thiên mạnh giữa các thiết bị?',
    options: [
      'Vì cảm biến chuyển động chỉ đo hai trục ngang nên cần kết hợp GPS; cảm biến phần mềm phụ thuộc vào phiên bản Google Play Services cài sẵn.',
      'Vì chúng không cung cấp mốc vị trí tuyệt đối nên cần phối hợp cảm biến như từ trường địa cầu; cảm biến phần mềm phụ thuộc cảm biến phần cứng nền của máy.',
      'Vì cảm biến chuyển động không chạy được trong hệ quy chiếu thiết bị; cảm biến phần mềm chỉ được hệ điều hành bật khi kết nối Internet ổn định.',
      'Vì cảm biến chuyển động bị giới hạn bởi quyền `ACCESS_FINE_LOCATION`; cảm biến phần mềm tự động bị hệ thống tắt khi thiết bị di chuyển nhanh.',
    ],
    correctIndex: 1,
    hint: 'Gia tốc kế hay con quay hồi chuyển chỉ đo sự thay đổi chuyển động — thiếu mốc tham chiếu hướng địa lý nào, và cảm biến ảo lấy dữ liệu đầu vào từ đâu?',
    explanation:
      'Tài liệu Motion sensors phân biệt rõ giám sát chuyển động theo hệ quy chiếu thiết bị/ứng dụng (ví dụ nghiêng máy lái xe trong game) với hệ quy chiếu thế giới (world\'s frame of reference). Bản thân cảm biến chuyển động không đủ để theo dõi vị trí tuyệt đối mà phải kết hợp với các cảm biến khác như cảm biến từ trường địa cầu (geomagnetic field sensor). Bên cạnh đó, tính sẵn có của cảm biến chuyển động phần mềm (gravity, linear acceleration, rotation vector...) thay đổi tùy máy vì chúng cần lấy dữ liệu đầu vào từ tổ hợp phần cứng như accelerometer + magnetometer hoặc gyroscope.',
    theory:
      'Motion sensors cần kết hợp với position sensors (như geomagnetic field sensor) để xác định tư thế theo hệ quy chiếu thế giới; các motion sensors phần mềm phụ thuộc trực tiếp vào cảm biến phần cứng có sẵn trên từng thiết bị.',
    examTip:
      'Nhớ hai ý chuẩn từ Android Motion sensors: muốn định vị theo world frame -> kết hợp thêm geomagnetic field sensor; software motion sensor có hay không phụ thuộc phần cứng nền của máy.',
    source: {
      name: 'Android Developers — Motion sensors',
      url: 'https://developer.android.com/develop/sensors-and-location/sensors/sensors_motion',
      license: 'CC BY 4.0',
    },
  },
  {
    id: 'SRC-DEVICE-20',
    topicId: 'MAD-DEVICE',
    difficulty: 'hard',
    keywords: ['Battery', 'GPS', 'Location'],
    question:
      'Để kiểm thử trực tiếp khả năng chịu tải và tính ổn định của ứng dụng (đặc biệt là đồng bộ nền, lịch biểu và xử lý vị trí/GPS) dưới điều kiện Doze Mode và App Standby Buckets trước khi phát hành, cặp lệnh `adb` chuẩn nào theo tài liệu Android Developers được sử dụng?',
    options: [
      '`adb shell dumpsys battery set level 5` để kích hoạt Doze Mode và `adb shell pm clear <package>` để đặt lại App Standby Bucket.',
      '`adb shell cmd power set-mode 1` để ép máy vào Deep Doze và `adb shell am force-stop <package>` để chuyển ứng dụng vào bucket `rare`.',
      '`adb shell dumpsys deviceidle force-idle` để ép Doze Mode và `adb shell am set-standby-bucket <package> <bucket>` để mô phỏng App Standby.',
      '`adb shell settings put global low_power 1` để kích hoạt Doze Mode và `adb shell dumpsys usagestats --reset` để khóa App Standby sang `restricted`.',
    ],
    correctIndex: 2,
    hint: 'Nhớ hai dịch vụ hệ thống tương ứng trên Android shell: dịch vụ quản lý trạng thái nghỉ của thiết bị (deviceidle) và lệnh Activity Manager chỉnh bucket.',
    explanation:
      'Android Developers cung cấp bộ lệnh `adb` chuẩn để mô phỏng tức thì các trạng thái tiết kiệm pin mà không phải chờ hàng giờ ngoài đời thực: `adb shell dumpsys deviceidle force-idle` đưa thiết bị vào Doze Mode (`unforce` để khôi phục), và `adb shell am set-standby-bucket <package_name> <active|working_set|frequent|rare|restricted>` chuyển ứng dụng vào từng nhóm hạn chế App Standby để kiểm tra hành vi WorkManager, mạng và cập nhật vị trí. Các lệnh trong các phương án còn lại không mô phỏng Doze hay App Standby Buckets.',
    theory:
      'Kiểm thử tối ưu năng lượng trên Android thực hiện bằng `adb shell dumpsys deviceidle force-idle` (mô phỏng Doze Mode) và `adb shell am set-standby-bucket` (mô phỏng 5 mức App Standby Bucket).',
    examTip:
      'Nhớ hai lệnh kiểm thử pin chuẩn Google: `dumpsys deviceidle force-idle` (Doze) và `am set-standby-bucket` (App Standby).',
    source: {
      name: 'Android Developers — Power & Connectivity Optimization',
      url: 'https://developer.android.com/topic/performance/power',
      license: 'CC BY 4.0',
    },
  },
];
