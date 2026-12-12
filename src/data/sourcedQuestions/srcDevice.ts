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
      'Ứng dụng chỉ khai báo các quyền Normal như `INTERNET` và chạy trên thiết bị Android 5.1 (API 22) trở xuống.',
      'Ứng dụng khai báo các quyền thuộc nhóm nguy hiểm (dangerous permissions) và được cài đặt trên thiết bị chạy Android 6.0 (API 23) trở lên.',
      'Ứng dụng chỉ truy cập tệp nội bộ nằm trong chính thư mục sandbox riêng của mình mà không đọc tài nguyên bên ngoài.',
      'Ứng dụng không khai báo thẻ `<uses-permission>` trong AndroidManifest và chỉ dùng API vẽ giao diện thuần.',
    ],
    correctIndex: 1,
    explanation:
      'Mỗi ứng dụng Android chạy trong một sandbox giới hạn truy cập. Khi cần dùng tài nguyên hay dữ liệu riêng tư ngoài sandbox thông qua dangerous permissions trên thiết bị Android 6.0 (API level 23) trở lên, ứng dụng bắt buộc phải xin quyền tại thời điểm chạy. Nếu ứng dụng không khai báo dangerous permissions hoặc chạy trên Android 5.1 (API 22) trở xuống, quyền được tự động cấp lúc cài đặt; còn thao tác trong sandbox nội bộ hay vẽ UI không cần xin quyền runtime.',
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
      'Cảm biến mạng (Network), cảm biến đồ họa (Graphics) và cảm biến lưu trữ (Storage).',
      'Cảm biến âm thanh (Audio), cảm biến hình ảnh (Camera) và cảm biến sinh trắc học (Biometric).',
      'Cảm biến cục bộ (Local), cảm biến đám mây (Cloud) và cảm biến ngoại vi (External).',
      'Cảm biến chuyển động (Motion), cảm biến môi trường (Environmental) và cảm biến vị trí (Position).',
    ],
    correctIndex: 3,
    explanation:
      'Tài liệu Android Sensors Overview định nghĩa rõ ba nhóm cảm biến chính: Motion sensors (đo lực gia tốc và lực xoay theo ba trục như accelerometer, gravity, gyroscope, rotation vector), Environmental sensors (đo thông số môi trường như nhiệt độ, áp suất, ánh sáng, độ ẩm) và Position sensors (đo vị trí vật lý/hướng thiết bị như orientation, magnetometer). Các nhóm mạng, đồ họa, đám mây hay sinh trắc học không thuộc ba phân loại chuẩn của Android Sensor Framework.',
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
      'Cảm biến phần cứng là linh kiện vật lý đo trực tiếp đại lượng vật lý (như gia tốc kế), còn cảm biến phần mềm tổng hợp dữ liệu suy diễn từ một hoặc nhiều cảm biến phần cứng (như linear acceleration hoặc gravity).',
      'Cảm biến phần cứng chỉ chạy được khi có kết nối Internet tốc độ cao, còn cảm biến phần mềm hoạt động ngoại tuyến hoàn toàn.',
      'Cảm biến phần cứng chỉ có trên máy tính bảng màn hình lớn, còn cảm biến phần mềm chỉ được cài trên điện thoại thông minh.',
      'Cảm biến phần mềm đo trực tiếp từ trường vật lý bằng chip riêng, còn cảm biến phần cứng chỉ mô phỏng giá trị ngẫu nhiên.',
    ],
    correctIndex: 0,
    explanation:
      'Theo Android Developers, hardware-based sensors là các thành phần vật lý gắn trong thiết bị đo trực tiếp tính chất vật lý như gia tốc, cường độ từ trường hay góc xoay. Ngược lại, software-based sensors (còn gọi là virtual hoặc synthetic sensors) không phải linh kiện vật lý độc lập mà suy xuất dữ liệu từ một hay nhiều cảm biến phần cứng, ví dụ cảm biến gia tốc tuyến tính (`TYPE_LINEAR_ACCELERATION`) và cảm biến trọng lực (`TYPE_GRAVITY`). Cả hai đều chạy cục bộ không cần mạng và không phân chia theo kiểu điện thoại hay máy tính bảng.',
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
      '`Preview`, vì nó gắn trực tiếp với `PreviewView` thông qua `SurfaceProvider` để hiển thị luồng hình ảnh lên màn hình.',
      '`ImageCapture`, vì nó chuyên chụp ảnh tĩnh độ phân giải cao lưu xuống bộ nhớ trong của thiết bị.',
      '`ImageAnalysis`, vì nó chuyển từng khung hình `ImageProxy` cho luồng xử lý nền để phân tích thị giác máy tính hoặc truyền sang ML Kit.',
      '`VideoCapture`, vì nó phối hợp bộ mã hóa âm thanh và hình ảnh để ghi tệp video dài vào bộ nhớ.',
    ],
    correctIndex: 2,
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
      'Đặc trưng bởi băng thông và dung lượng RAM; chia sẻ vị trí một lần trong ứng dụng nhắn tin là background location.',
      'Đặc trưng bởi loại truy cập (foreground hoặc background) và độ chính xác (precise hoặc approximate); ứng dụng chia sẻ vị trí gia đình liên tục hoặc dùng Geofencing API cần background location.',
      'Đặc trưng bởi nhà mạng và hệ điều hành; dẫn đường từng khúc cua khi màn hình bản đồ đang mở là background location.',
      'Đặc trưng bởi chuẩn Wi-Fi và phiên bản Bluetooth; tìm quán cà phê gần đây khi người dùng vừa bấm nút tìm kiếm là background location.',
    ],
    correctIndex: 1,
    explanation:
      'Tài liệu Android Developers nêu rõ mỗi quyền vị trí là sự kết hợp của Category (foreground location hoặc background location) và Accuracy (precise hoặc approximate). Những tính năng chỉ chia sẻ/nhận vị trí một lần hoặc trong khoảng thời gian xác định như dẫn đường turn-by-turn hay gửi vị trí trong tin nhắn thuộc foreground location. Ngược lại, chia sẻ vị trí liên tục với người thân hoặc theo dõi vùng địa lý bằng Geofencing API đòi hỏi background location.',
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
      'Cả hai luôn là cảm biến phần cứng (hardware-based); `TYPE_GYROSCOPE` trả về tốc độ xoay quanh ba trục theo `rad/s`, còn `TYPE_ACCELEROMETER` trả về lực gia tốc theo ba trục (gồm trọng lực) theo `m/s²`.',
      'Cả hai luôn là cảm biến phần mềm (software-based); `TYPE_GYROSCOPE` đo độ dài theo `m`, còn `TYPE_ACCELEROMETER` đo góc theo `độ`.',
      '`TYPE_GYROSCOPE` luôn là phần mềm trả về `m/s²`, còn `TYPE_ACCELEROMETER` luôn là phần cứng trả về `rad/s`.',
      'Cả hai trả về duy nhất một giá trị vô hướng trong `SensorEvent.values[0]` với đơn vị chung là `Hz`.',
    ],
    correctIndex: 0,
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
      'Doze Mode chỉ tắt màn hình của một ứng dụng cụ thể, còn App Standby tắt nguồn hoàn toàn thiết bị khi pin dưới 20%.',
      'Doze Mode chỉ áp dụng khi thiết bị đang cắm sạc, còn App Standby chỉ áp dụng khi thiết bị bật chế độ máy bay.',
      'Doze Mode chỉ hạn chế ứng dụng mạng xã hội, còn App Standby chỉ hạn chế các ứng dụng trò chơi 3D.',
      'Doze Mode áp dụng ở phạm vi toàn thiết bị khi máy không cắm sạc, nằm yên và tắt màn hình lâu; còn App Standby quản lý theo từng ứng dụng riêng lẻ khi người dùng không tương tác trong thời gian dài.',
    ],
    correctIndex: 3,
    explanation:
      'Theo tài liệu tối ưu pin Android Developers, Doze Mode hoạt động trên toàn thiết bị (device-wide) khi máy rút sạc, đứng yên và tắt màn hình đủ lâu để trì hoãn CPU/mạng nền. Ngược lại, App Standby áp dụng ở mức từng ứng dụng (per-app) cho những ứng dụng mà người dùng không mở tương tác, không có thông báo hoạt động và không chạy foreground service. Cả hai đều không tắt nguồn máy hay chỉ kích hoạt lúc đang cắm sạc.',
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
      'Vì Android cấm một ứng dụng khai báo quá một quyền trong cùng một tệp `AndroidManifest.xml`.',
      'Vì nhóm quyền chỉ áp dụng cho quyền Normal và không tồn tại đối với quyền Dangerous.',
      'Vì nhóm quyền chỉ nhằm giúp hệ thống giảm số lượng hộp thoại hiển thị cho các quyền liên quan gần nhau và ánh xạ nhóm quyền có thể thay đổi giữa các phiên bản Android; ứng dụng luôn phải kiểm tra và yêu cầu rõ từng quyền cụ thể cần dùng.',
      'Vì mỗi khi một quyền trong nhóm được cấp thì hệ thống tự động từ chối vĩnh viễn mọi quyền còn lại trong nhóm đó.',
    ],
    correctIndex: 2,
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
      'Không được chặn người dùng: luôn cung cấp tùy chọn hủy bỏ luồng giải thích và cho ứng dụng suy giảm nhẹ nhàng (gracefully degrade) nếu người dùng từ chối hoặc thu hồi quyền.',
      'Khóa chặt nút quay lại (Back) và vô hiệu hóa nút hủy cho tới khi người dùng đồng ý cấp đầy đủ quyền được yêu cầu.',
      'Bắt buộc hiển thị màn hình giải thích ngay cả khi hệ thống xác định ứng dụng không cần hiện rationale ở lần yêu cầu đó.',
      'Chỉ xin toàn bộ quyền một lần duy nhất trong quá trình đăng ký tài khoản để không bao giờ phải hiện UI giải thích trong ngữ cảnh tính năng.',
    ],
    correctIndex: 0,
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
      '`ProcessCameraProvider` vẽ khung hình lên màn hình, `CameraSelector` nén ảnh JPEG, còn `setSurfaceProvider` lưu ảnh ra thẻ nhớ.',
      '`ProcessCameraProvider` thay thế hệ điều hành cấp quyền camera, `CameraSelector` chỉnh độ sáng màn hình, còn `setSurfaceProvider` quay video nền.',
      '`ProcessCameraProvider` ghi tệp âm thanh MP4, `CameraSelector` phân tích mã QR, còn `setSurfaceProvider` đóng ứng dụng khi hết pin.',
      '`ProcessCameraProvider` truy vấn phần cứng và gắn vòng đời phiên camera vào `LifecycleOwner`, `CameraSelector` chọn ống kính vật lý mục tiêu (trước/sau), còn `setSurfaceProvider` nối luồng `Preview` với `Surface` do `PreviewView` quản lý.',
    ],
    correctIndex: 3,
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
      'Chỉ khi người dùng bật Bluetooth hoặc Wi-Fi Direct; không cần khai báo thuộc tính gì cho Service trong Manifest.',
      'Khi một Activity của ứng dụng đang hiển thị HOẶC khi ứng dụng chạy một Foreground Service có thông báo liên tục (bắt buộc khai báo `android:foregroundServiceType="location"` từ Android 10 / API 29 trở lên).',
      'Khi ứng dụng đang ở chế độ Doze Mode hoàn toàn hoặc chạy một Background Service ẩn không có thông báo.',
      'Chỉ khi ứng dụng xin quyền `ACCESS_BACKGROUND_LOCATION` và tắt hoàn toàn mọi Activity đang mở.',
    ],
    correctIndex: 1,
    explanation:
      'Android Developers định nghĩa hai trường hợp hệ thống tính là foreground location: (1) một Activity thuộc ứng dụng đang hiển thị trên màn hình, hoặc (2) ứng dụng đang chạy một Foreground Service hiển thị thông báo bền vững để người dùng nhận biết (kể cả khi người dùng nhấn Home hay tắt màn hình). Từ Android 10 (API level 29) trở lên, thẻ `<service>` trong Manifest bắt buộc khai báo `android:foregroundServiceType="location"`. Background Service ẩn hay Doze Mode không phải foreground location.',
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
      'Xin ngay quyền `ACCESS_BACKGROUND_LOCATION` vĩnh viễn để không phải hỏi người dùng ở những lần sau.',
      'Đọc trực tiếp địa chỉ IP mạng LAN của bộ định tuyến để suy đoán tọa độ GPS mà không cần xin quyền.',
      'Sử dụng nút vị trí chuyên dụng (location button) để yêu cầu quyền truy cập vị trí chỉ trong phiên sử dụng đơn lẻ đó.',
      'Chạy vòng lặp kiểm tra vị trí mỗi 500ms trong `Application.onCreate()` ngay khi ứng dụng khởi động.',
    ],
    correctIndex: 2,
    explanation:
      'Tài liệu Request location permissions chỉ ra rằng đối với các use case chỉ cần vị trí tại những điểm cụ thể trong trải nghiệm thay vì cập nhật xuyên suốt, ứng dụng nên dùng location button để xin quyền truy cập vị trí cho riêng phiên sử dụng đó. Thậm chí, nếu ứng dụng target Android 17 (API 37) trở lên và chỉ có các tính năng truy cập vị trí theo phiên, chính sách Google Play bắt buộc dùng location button. Xin background location hay polling liên tục đều vi phạm nguyên tắc tối thiểu hóa quyền.',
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
      'Chỉ kiểm tra được tên hãng sản xuất điện thoại; mọi thiết bị Android đều bắt buộc có đủ 100% mọi loại cảm biến giống hệt nhau.',
      'Chỉ đọc được trạng thái pin còn lại của thiết bị; mỗi thiết bị chỉ được phép chứa tối đa một cảm biến duy nhất cho toàn máy.',
      'Chỉ kiểm tra được địa chỉ MAC của chip cảm biến; ứng dụng không thể quy định tốc độ lấy mẫu tối thiểu.',
      'Kiểm tra được phạm vi đo tối đa (maximum range), nhà sản xuất, mức tiêu thụ điện năng (power requirements) và độ phân giải (resolution); đồng thời ít thiết bị có đủ mọi cảm biến và một thiết bị có thể có nhiều hơn một cảm biến cùng loại với phạm vi khác nhau.',
    ],
    correctIndex: 3,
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
      'Ba phần tử đầu (`values[0..2]`) chứa giá trị đo thô theo 3 trục X, Y, Z chưa bù sai lệch (không bù bias/drift), còn ba phần tử sau (`values[3..5]`) chứa ước lượng độ lệch (estimated bias hoặc estimated drift) tương ứng trên 3 trục.',
      'Ba phần tử đầu là tọa độ GPS vĩ độ/kinh độ/độ cao, còn ba phần tử sau là tốc độ mạng Wi-Fi/4G/5G.',
      'Cả 6 phần tử đều lưu cùng một giá trị gia tốc trục X lặp lại 6 lần để chống nhiễu đường truyền.',
      'Ba phần tử đầu đo nhiệt độ chip theo độ C, còn ba phần tử sau đo độ ẩm không khí xung quanh máy.',
    ],
    correctIndex: 0,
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
      'Hệ thống chỉ giảm độ sáng màn hình xuống 50% nhưng vẫn giữ nguyên toàn bộ wakelock, quét Wi-Fi và đồng bộ mạng liên tục.',
      'Hệ thống tạm ngưng truy cập mạng, bỏ qua wakelock, dừng quét Wi-Fi/BLE và trì hoãn alarm/job chuẩn; định kỳ hệ thống mở các cửa sổ bảo trì ngắn (maintenance windows) thưa dần theo thời gian để chạy các tác vụ đang chờ (nên lập lịch qua WorkManager).',
      'Hệ thống gỡ cài đặt tạm thời mọi ứng dụng chạy nền rồi tự tải lại từ Google Play khi người dùng bật màn hình.',
      'Hệ thống chặn vĩnh viễn mọi thông báo đẩy kể cả tin nhắn ưu tiên cao FCM cho tới khi người dùng khởi động lại máy.',
    ],
    correctIndex: 1,
    explanation:
      'Trong Doze Mode, Android đình chỉ truy cập mạng, bỏ qua wakelock, dừng quét Wi-Fi/BLE và trì hoãn `AlarmManager`, job cũng như sync thông thường. Định kỳ, hệ thống thoát Doze thoáng qua trong các cửa sổ bảo trì (maintenance windows) để ứng dụng chạy các tác vụ đồng bộ đã gom sẵn, và khoảng cách giữa các cửa sổ này ngày càng giãn ra nếu máy tiếp tục bất động. `WorkManager` tự động tôn trọng Doze, còn tin nhắn khẩn cấp thực sự có thể dùng FCM high-priority.',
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
      'Toàn bộ phần cứng GPS và định vị mạng bị vô hiệu hóa hoàn toàn, kể cả khi Activity bản đồ đang mở trên màn hình.',
      'Ứng dụng chỉ được nhận cập nhật vị trí chạy nền và bị chặn hoàn toàn khi người dùng đang mở giao diện ứng dụng.',
      'Ứng dụng vẫn tiếp tục nhận cập nhật vị trí khi đang ở Foreground hoặc đang chạy một Foreground Service khi Battery Saver bật, ngay cả lúc màn hình thiết bị đã tắt.',
      'Hệ điều hành tự động chuyển độ chính xác vị trí sang chế độ GPS 100Hz để bù đắp việc tắt màn hình.',
    ],
    correctIndex: 2,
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
      'Khả năng chạy đồng thời nhiều Use Case phụ thuộc vào năng lực phần cứng thiết bị; `ImageAnalysis` chạy trên executor nền kèm cơ chế áp suất ngược (backpressure/bỏ khung hình nếu xử lý chậm); và kiến trúc không gắn UI chuẩn có thể tự cài đặt `LifecycleOwner` tùy biến bằng `LifecycleRegistry`.',
      'CameraX luôn ép buộc mọi thiết bị giá rẻ chạy đồng thời cả 4 Use Case ở độ phân giải 8K 60fps bằng phần mềm mà không phụ thuộc phần cứng Camera2.',
      '`ImageAnalysis` bắt buộc chạy trực tiếp trên Main UI Thread và tự động giữ mãi mọi đối tượng `ImageProxy` trong RAM cho tới khi đóng app.',
      'CameraX không hỗ trợ `LifecycleOwner` tùy biến nên không thể điều khiển phiên camera bên ngoài `AppCompatActivity`.',
    ],
    correctIndex: 0,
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
      'Bước đầu tiên là xin toàn bộ quyền nguy hiểm trong màn hình chào; special permissions tự động được cấp lúc cài đặt giống Normal permissions.',
      'Bước đầu tiên là vô hiệu hóa sandbox của ứng dụng; special permissions chỉ áp dụng cho thiết bị Android 5.1 trở xuống.',
      'Bước đầu tiên là bật chế độ nhà phát triển trên máy người dùng; special permissions là tên gọi khác của quyền `INTERNET` và `VIBRATE`.',
      'Bước đầu tiên là đánh giá xem ứng dụng có thật sự cần khai báo quyền hay có thể dùng phương án không cần quyền (như chụp ảnh qua intent hệ thống); còn special permissions bảo vệ tài nguyên hệ thống đặc biệt nhạy cảm nên áp dụng một quy trình xin cấp riêng biệt thay vì hộp thoại runtime thông thường.',
    ],
    correctIndex: 3,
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
      'Vì cảm biến chuyển động chỉ đo được trên trục Z; còn cảm biến phần mềm chỉ chạy khi bật định vị GPS ngoài trời.',
      'Vì cảm biến chuyển động tự chúng đo biến thiên chuyển động chứ không cung cấp mốc vị trí tuyệt đối nên cần kết hợp thêm cảm biến khác như cảm biến từ trường địa cầu (`geomagnetic field sensor`); đồng thời các cảm biến phần mềm (gravity, linear acceleration, rotation vector) phụ thuộc vào việc thiết bị có đủ cảm biến phần cứng nền tảng (accelerometer + magnetometer hoặc gyroscope) để tổng hợp dữ liệu hay không.',
      'Vì cảm biến chuyển động không thể hoạt động trong hệ quy chiếu thiết bị; còn cảm biến phần mềm phụ thuộc vào phiên bản trình duyệt web cài sẵn.',
      'Vì cảm biến chuyển động luôn yêu cầu quyền `ACCESS_FINE_LOCATION`; còn cảm biến phần mềm bị vô hiệu hóa khi thiết bị đứng yên.',
    ],
    correctIndex: 1,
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
      '`adb reboot bootloader` để kích hoạt Doze Mode và `adb uninstall <package>` để kiểm tra App Standby.',
      '`adb shell pm grant <package> ACCESS_FINE_LOCATION` để ép máy vào Doze Mode và `adb logcat -c` để đổi App Standby Bucket.',
      '`adb shell dumpsys deviceidle force-idle` để ép thiết bị vào Doze Mode (kèm `unforce` để thoát) và `adb shell am set-standby-bucket <package> <bucket>` để mô phỏng các mức App Standby (`active`, `working_set`, `frequent`, `rare`, `restricted`).',
      '`adb shell settings put global airplane_mode_on 1` để bật Light Doze và `adb shell dumpsys battery unplug` để xóa hoàn toàn App Standby.',
    ],
    correctIndex: 2,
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
