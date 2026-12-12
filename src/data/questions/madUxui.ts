import type { RawQuestion } from '../../types/quiz';

export const MAD_UXUI_QUESTIONS: readonly RawQuestion[] = [
  {
    id: 'MAD-UXUI-01',
    topicId: 'MAD-UXUI',
    difficulty: 'easy',
    keywords: ['UX', 'UI'],
    question:
      'Điểm khác biệt cốt lõi giữa UX (User Experience) và UI (User Interface) trong thiết kế ứng dụng di động là gì?',
    options: [
      'UX tập trung vào cảm nhận tổng thể, tính hữu ích và sự thuận tiện trong toàn bộ hành trình sử dụng, còn UI tập trung vào phần hình ảnh trực quan và các thành phần tương tác trên màn hình.',
      'UX chỉ áp dụng cho ứng dụng chạy trên hệ điều hành Android, còn UI là thuật ngữ dành riêng cho hệ sinh thái iOS.',
      'UX là công việc lập trình kết nối API ở tầng dữ liệu, còn UI là bước kiểm thử hiệu năng pin trên thiết bị di động.',
      'UX chỉ quan tâm đến việc phối màu sắc và phông chữ đẹp mắt, còn UI chịu trách nhiệm định giá sản phẩm và chiến lược tiếp thị.',
    ],
    correctIndex: 0,
    explanation:
      'UX (trải nghiệm người dùng) bao quát toàn bộ quá trình người dùng tương tác với sản phẩm để đạt mục tiêu: kiến trúc thông tin, luồng thao tác, tốc độ phản hồi và mức độ hài lòng. Trong khi đó, UI (giao diện người dùng) là lớp hiển thị cụ thể gồm màu sắc, kiểu chữ, biểu tượng, khoảng cách và nút bấm giúp hiện thực hóa trải nghiệm đó. Cả hai đều áp dụng cho mọi nền tảng và bổ trợ chặt chẽ cho nhau.',
    theory:
      'UX giải quyết bài toán "sản phẩm hoạt động và mang lại cảm giác sử dụng như thế nào", còn UI giải quyết bài toán "bề mặt tương tác hiển thị và phản hồi trực quan ra sao".',
    examTip:
      'Mẹo nhớ nhanh: UX = Trải nghiệm & Luồng giải quyết mục tiêu (bên trong); UI = Hình thức & Thành phần tương tác (bề mặt).',
  },
  {
    id: 'MAD-UXUI-02',
    topicId: 'MAD-UXUI',
    difficulty: 'easy',
    keywords: ['User Flow', 'UX'],
    question:
      'Trong giai đoạn thiết kế ứng dụng di động, sơ đồ "User Flow" dùng để mô tả nội dung nào sau đây?',
    options: [
      'Cấu trúc các bảng cơ sở dữ liệu quan hệ SQLite và khóa ngoại được lưu trữ trong bộ nhớ cục bộ của điện thoại.',
      'Danh sách chi tiết mã màu HEX, bộ phông chữ và bán kính bo góc dùng trong hệ thống thiết kế của ứng dụng.',
      'Sơ đồ phân bổ luồng xử lý giữa Main Thread và các Worker Thread khi ứng dụng gọi đồng thời nhiều API mạng.',
      'Chuỗi các bước hành động và điểm rẽ nhánh quyết định mà người dùng thực hiện từ điểm bắt đầu đến khi hoàn thành một mục tiêu cụ thể.',
    ],
    correctIndex: 3,
    explanation:
      'User Flow (luồng người dùng) biểu diễn trực quan con đường người dùng đi qua trong ứng dụng (ví dụ: tìm kiếm món ăn -> xem chi tiết -> thêm giỏ hàng -> thanh toán), bao gồm các điểm rẽ nhánh điều kiện (như chưa đăng nhập, mã giảm giá hết hạn). Nhờ User Flow, nhóm thiết kế và lập trình phát hiện sớm các bước rườm rà hoặc ngõ cụt trước khi vẽ giao diện chi tiết.',
    theory:
      'User Flow là biểu đồ mô tả trình tự bước đi, tương tác và các nhánh quyết định của người dùng nhằm hoàn thành một tác vụ cụ thể trong sản phẩm.',
    examTip:
      'Thấy "hành trình từng bước + điểm rẽ nhánh quyết định của người dùng để đạt mục tiêu" => chọn ngay User Flow.',
  },
  {
    id: 'MAD-UXUI-03',
    topicId: 'MAD-UXUI',
    difficulty: 'easy',
    keywords: ['Screen Flow', 'User Flow', 'UI'],
    question:
      'So với User Flow thuần túy ở mức khái niệm, "Screen Flow" (hay Wireflow) cung cấp thêm thông tin cụ thể nào cho đội phát triển ứng dụng di động?',
    options: [
      'Thay thế hoàn toàn tài liệu đặc tả API bằng mã nguồn Kotlin chạy được trực tiếp trên máy ảo Android.',
      'Minh họa trực tiếp mối liên kết điều hướng giữa từng màn hình cụ thể (kèm bố cục sơ bộ/wireframe và thành phần kích hoạt chuyển màn hình).',
      'Đo đạc chính xác thời gian khởi động ứng dụng tính bằng mili-giây trên từng dòng điện thoại khác nhau.',
      'Tự động kiểm tra tỷ lệ tương phản màu sắc theo chuẩn WCAG cho toàn bộ các nút bấm trên ứng dụng.',
    ],
    correctIndex: 1,
    explanation:
      'Nếu User Flow thường biểu diễn bằng các khối hành động/quyết định trừu tượng (flowchart), thì Screen Flow (hoặc Wireflow) gắn kết trực tiếp các bản vẽ màn hình cụ thể bằng mũi tên chuyển tiếp từ nút bấm/thao tác cụ thể sang màn hình đích. Điều này giúp lập trình viên dễ dàng thiết kế biểu đồ điều hướng (Navigation Graph) và không bỏ sót màn hình trung gian.',
    theory:
      'Screen Flow ánh xạ luồng người dùng thành bản đồ kết nối giữa các màn hình cụ thể, cho thấy rõ thao tác nào trên màn hình A sẽ dẫn tới màn hình B.',
    examTip:
      'Phân biệt nhanh: User Flow chú trọng "hành động & quyết định của user"; Screen Flow chú trọng "bản đồ liên kết giữa các màn hình cụ thể".',
  },
  {
    id: 'MAD-UXUI-04',
    topicId: 'MAD-UXUI',
    difficulty: 'easy',
    keywords: ['Adaptive UI', 'Screen Size', 'UI'],
    question:
      'Trong phát triển giao diện Android, vì sao nên dùng đơn vị dp (density-independent pixel) thay vì px (pixel vật lý) để định nghĩa kích thước thành phần UI và khoảng cách?',
    options: [
      'Vì đơn vị dp luôn cố định một nút bấm chiếm đúng 50% chiều rộng của mọi loại điện thoại và máy tính bảng.',
      'Vì hệ điều hành Android không hỗ trợ hiển thị hình ảnh nếu tệp giao diện có sử dụng đơn vị px.',
      'Vì dp giúp thành phần giao diện duy trì kích thước vật lý hiển thị tương đương nhau trên các màn hình có mật độ điểm ảnh (dpi) khác nhau.',
      'Vì dp tự động phóng to chữ viết theo cài đặt ngôn ngữ hệ thống của người dùng khi chuyển từ tiếng Việt sang tiếng Anh.',
    ],
    correctIndex: 2,
    explanation:
      'Một nút rộng 100px sẽ trông khá to trên màn hình độ phân giải thấp (mdpi — 160dpi) nhưng lại nhỏ xíu, khó bấm trên màn hình siêu nét (xxxhdpi — 640dpi). Đơn vị dp (density-independent pixel, tương đương pt trên iOS) được hệ điều hành tự quy đổi sang số pixel vật lý phù hợp theo mật độ màn hình (px = dp * (dpi / 160)), đảm bảo kích thước vật lý nhất quán trên mọi thiết bị.',
    theory:
      'Đơn vị dp (density-independent pixel) chuẩn hóa kích thước hiển thị vật lý độc lập với mật độ điểm ảnh (screen density) của màn hình theo quy chiếu 1dp = 1px ở mức 160dpi (mdpi).',
    examTip:
      'Nhớ công thức nền tảng: px = dp × (dpi / 160). Dùng dp cho kích thước View/padding/margin, tuyệt đối tránh cứng bằng px.',
  },
  {
    id: 'MAD-UXUI-05',
    topicId: 'MAD-UXUI',
    difficulty: 'easy',
    keywords: ['Accessibility', 'UI'],
    question:
      'Vì sao các khuyến nghị thiết kế Android yêu cầu sử dụng đơn vị sp (scale-independent pixel) thay vì dp cho kích thước văn bản (font size)?',
    options: [
      'Vì sp giúp giảm một nửa dung lượng bộ nhớ RAM cần dùng khi vẽ văn bản tiếng Việt có dấu.',
      'Vì sp tự động chuyển đổi kiểu chữ từ không chân (Sans-serif) sang có chân (Serif) vào ban đêm.',
      'Vì sp bắt buộc văn bản luôn nằm gọn trên đúng một dòng duy nhất và không bao giờ bị ngắt dòng.',
      'Vì sp vừa độc lập với mật độ màn hình như dp, vừa tự động co giãn theo tùy chọn cỡ chữ hệ thống (Font Size) của người dùng nhằm đảm bảo khả năng tiếp cận.',
    ],
    correctIndex: 3,
    explanation:
      'Đơn vị sp (scale-independent pixel) kế thừa khả năng thích ứng mật độ màn hình của dp nhưng có thêm yếu tố nhân theo cài đặt cỡ chữ (Font Scale) mà người dùng chọn trong phần Cài đặt hệ thống (rất quan trọng với người thị lực kém hoặc người lớn tuổi). Nếu dùng dp cho chữ, văn bản sẽ bỏ qua tùy chọn phóng to chữ của người dùng, vi phạm tiêu chuẩn Accessibility.',
    theory:
      'Đơn vị sp kết hợp độc lập mật độ màn hình với hệ số phóng đại phông chữ cá nhân của người dùng, là đơn vị tiêu chuẩn cho mọi kích thước văn bản trên Android.',
    examTip:
      'Quy tắc ngắn gọn: Kích thước layout/icon/spacing dùng dp; kích thước chữ (textSize/fontSize) dùng sp để hỗ trợ Accessibility.',
  },
  {
    id: 'MAD-UXUI-06',
    topicId: 'MAD-UXUI',
    difficulty: 'easy',
    keywords: ['Loading State', 'UX'],
    question:
      'Vai trò quan trọng nhất của việc hiển thị Loading State rõ ràng khi ứng dụng di động đang chờ phản hồi dữ liệu từ máy chủ là gì?',
    options: [
      'Tăng tốc độ truyền tải gói tin TCP/IP giữa điện thoại và máy chủ lên gấp đôi nhờ hiệu ứng chuyển động.',
      'Cung cấp phản hồi tức thời cho người dùng biết hệ thống đang xử lý, giảm cảm giác chờ đợi và ngăn người dùng tưởng ứng dụng bị treo mà bấm lặp lại.',
      'Che giấu vĩnh viễn các lỗi máy chủ 500 bằng cách quay vòng tròn tải vô hạn để người dùng không thấy thông báo lỗi.',
      'Giải phóng bộ nhớ đệm hình ảnh của các màn hình trước đó trong Back Stack nhằm tiết kiệm pin.',
    ],
    correctIndex: 1,
    explanation:
      'Khi không có Loading State (màn hình đứng yên hoặc trắng trơn), người dùng không biết thao tác chạm của mình đã được ghi nhận hay ứng dụng đã bị đơ, dẫn đến tâm lý khó chịu hoặc bấm liên tiếp nhiều lần (gây gửi trùng đơn hàng/request). Loading State mang lại sự minh bạch về trạng thái hệ thống (Visibility of System Status) và cải thiện cảm nhận về tốc độ (perceived performance).',
    theory:
      'Loading State thực thi nguyên tắc "Visibility of System Status" trong UX: thông báo kịp thời tiến trình xử lý để trấn an người dùng và hạn chế thao tác lặp ngoài ý muốn.',
    examTip:
      'Loading State không làm mạng nhanh hơn về mặt vật lý, nhưng cải thiện "perceived performance" (tốc độ cảm nhận) và chống double-tap.',
  },
  {
    id: 'MAD-UXUI-07',
    topicId: 'MAD-UXUI',
    difficulty: 'easy',
    keywords: ['Error State', 'UX'],
    question:
      'Khi ứng dụng di động gặp lỗi không tải được danh sách khóa học do mất kết nối mạng, thiết kế Error State nào sau đây đạt chuẩn UX tốt nhất?',
    options: [
      'Hiển thị thông điệp ngắn gọn, dễ hiểu bằng ngôn ngữ tự nhiên giải thích sự cố kèm nút hành động cụ thể như "Thử lại" (Retry).',
      'In nguyên chuỗi stack trace ngoại lệ kỹ thuật như java.net.UnknownHostException đầy màn hình để người dùng tự tra cứu.',
      'Giữ nguyên vòng tròn Loading quay mãi không dừng cho đến khi người dùng tự tắt nóng ứng dụng và mở lại.',
      'Tự động đóng ứng dụng đột ngột (crash) ngay lập tức để tránh hiển thị thông báo lỗi gây rối giao diện.',
    ],
    correctIndex: 0,
    explanation:
      'Một Error State tốt cần đáp ứng ba tiêu chí: (1) thông báo rõ chuyện gì vừa xảy ra bằng ngôn ngữ thân thiện (không phơi bày thuật ngữ kỹ thuật hay stack trace thô), (2) không đổ lỗi cho người dùng và (3) cung cấp lối thoát/hành động khắc phục ngay (như nút "Thử lại", "Kiểm tra kết nối" hoặc xem dữ liệu ngoại tuyến). Quay loading vô hạn hay im lặng đóng app đều là lỗi UX nghiêm trọng.',
    theory:
      'Error State thân thiện phải giải thích vấn đề rõ ràng bằng ngôn ngữ người dùng và luôn đi kèm cơ chế phục hồi hành động được (actionable recovery) như Retry.',
    examTip:
      'Ba yếu tố vàng của Error State: Thông điệp dễ hiểu (no raw exception) + Hướng dẫn ngắn gọn + Nút hành động (Retry/Fallback).',
  },
  {
    id: 'MAD-UXUI-08',
    topicId: 'MAD-UXUI',
    difficulty: 'easy',
    keywords: ['Empty State', 'UX', 'UI'],
    question:
      'Khi người dùng mới cài ứng dụng ghi chú và mở danh sách ghi chú vốn chưa có dữ liệu nào, vì sao nên thiết kế Empty State thay vì để một màn hình trắng trơn?',
    options: [
      'Vì hệ điều hành Android và iOS sẽ từ chối duyệt ứng dụng nếu một màn hình RecyclerView có số lượng phần tử bằng 0.',
      'Vì Empty State giúp ứng dụng tự động tạo ra hàng trăm dữ liệu giả lưu vĩnh viễn vào cơ sở dữ liệu sản phẩm.',
      'Vì màn hình trắng trơn tiêu thụ năng lượng màn hình OLED ít hơn nhưng lại gây tăng dung lượng tệp APK.',
      'Vì Empty State xác nhận ứng dụng đang hoạt động bình thường (không phải lỗi tải) đồng thời hướng dẫn và khuyến khích người dùng thực hiện hành động đầu tiên qua nút kêu gọi hành động (CTA).',
    ],
    correctIndex: 3,
    explanation:
      'Một màn hình trống trơn dễ khiến người dùng nhầm tưởng ứng dụng bị lỗi hiển thị hoặc đang tải dở. Empty State được thiết kế tốt (gồm minh họa nhẹ nhàng, lời giải thích ngắn gọn như "Bạn chưa có ghi chú nào" và nút CTA nổi bật "Tạo ghi chú đầu tiên") vừa xóa bỏ sự hoang mang vừa dẫn dắt người dùng bắt đầu tương tác ngay.',
    theory:
      'Empty State biến khoảnh khắc không có dữ liệu thành cơ hội định hướng người dùng: làm rõ trạng thái hợp lệ và cung cấp lời kêu gọi hành động (CTA) phù hợp ngữ cảnh.',
    examTip:
      'Đừng bao giờ để màn hình trống trơn không giải thích: Empty State = Minh họa/Thông điệp rõ ràng + Nút CTA định hướng bước tiếp theo.',
  },
  {
    id: 'MAD-UXUI-09',
    topicId: 'MAD-UXUI',
    difficulty: 'easy',
    keywords: ['Accessibility', 'UI'],
    question:
      'Theo tiêu chuẩn khả năng tiếp cận (Accessibility) trên nền tảng di động, kích thước vùng chạm tối thiểu (minimum touch target) được khuyến nghị cho các nút bấm và biểu tượng tương tác là bao nhiêu?',
    options: [
      '16 × 16 dp trên Android và 16 × 16 pt trên iOS để đặt được nhiều nút nhất trên một hàng.',
      '24 × 24 dp trên Android và 20 × 20 pt trên iOS, bằng đúng kích thước mặc định của biểu tượng vector.',
      '48 × 48 dp trên Android (Material Design) và 44 × 44 pt trên iOS (Human Interface Guidelines).',
      '96 × 96 dp trên Android và 88 × 88 pt trên iOS để tránh người dùng chạm vào viền màn hình.',
    ],
    correctIndex: 2,
    explanation:
      'Đầu ngón tay người trưởng thành trung bình rộng khoảng 9–10 mm, tương đương khoảng 44–48 đơn vị độc lập mật độ. Do đó, Google Material Design quy định vùng chạm tối thiểu 48 × 48 dp và Apple HIG quy định 44 × 44 pt (biểu tượng nhìn thấy có thể là 24 × 24 dp nhưng vùng nhận chạm xung quanh phải mở rộng đủ 48 × 48 dp). Vùng chạm quá nhỏ gây bấm trượt, đặc biệt khó khăn với người dùng bị run tay hoặc đang di chuyển.',
    theory:
      'Tiêu chuẩn Accessibility di động yêu cầu kích thước vùng chạm tối thiểu 48×48 dp (Android) và 44×44 pt (iOS) để đảm bảo độ chính xác khi thao tác bằng ngón tay.',
    examTip:
      'Học thuộc con số kinh điển hay ra thi: Android >= 48×48 dp; iOS >= 44×44 pt (icon nhỏ 24dp vẫn phải bọc padding cho đủ vùng chạm 48dp).',
  },
  {
    id: 'MAD-UXUI-10',
    topicId: 'MAD-UXUI',
    difficulty: 'easy',
    keywords: ['Adaptive UI', 'Screen Size'],
    question:
      'Khái niệm "Adaptive UI" (Giao diện thích ứng) trong phát triển ứng dụng di động hiện đại hướng tới mục tiêu cốt lõi nào?',
    options: [
      'Buộc ứng dụng luôn chạy cố định ở chế độ dọc (Portrait) với tỷ lệ khung hình của điện thoại nhỏ kể cả khi mở trên máy tính bảng.',
      'Điều chỉnh linh hoạt bố cục, thành phần điều hướng và mật độ thông tin phù hợp với nhiều kích thước màn hình, hướng xoay và dạng thiết bị (điện thoại, máy tính bảng, màn hình gập).',
      'Tự động thay đổi màu sắc chủ đạo của ứng dụng ngẫu nhiên mỗi giờ để tạo cảm giác mới lạ cho người dùng.',
      'Chỉ tối ưu duy nhất một độ phân giải màn hình phổ biến nhất của năm hiện tại nhằm giảm thời gian kiểm thử.',
    ],
    correctIndex: 1,
    explanation:
      'Hệ sinh thái di động ngày nay rất đa dạng: điện thoại màn hình nhỏ, điện thoại lớn, thiết bị gập (foldable), máy tính bảng và chế độ chia đôi màn hình (multi-window). Adaptive UI giúp ứng dụng tận dụng hiệu quả không gian hiển thị sẵn có (ví dụ chuyển từ danh sách 1 cột sang bố cục 2 khung List-Detail hoặc đổi thanh điều hướng đáy thành thanh điều hướng dọc) mang lại trải nghiệm tự nhiên trên mọi thiết bị.',
    theory:
      'Adaptive UI thiết kế giao diện có khả năng biến đổi cấu trúc bố cục và cơ chế điều hướng theo kích thước cửa sổ hiển thị, tư thế thiết bị và phương thức nhập liệu.',
    examTip:
      'Adaptive UI KHÔNG chỉ là phóng to nút bấm cho to ra trên tablet, mà là tái cấu trúc bố cục tận dụng tốt không gian lớn.',
  },
  {
    id: 'MAD-UXUI-11',
    topicId: 'MAD-UXUI',
    difficulty: 'medium',
    keywords: ['UX', 'UI', 'Screen Flow'],
    question:
      'Dựa trên nguyên lý "Thumb Zone" (vùng thao tác thuận tiện của ngón cái khi cầm điện thoại bằng một tay), thành phần điều hướng nào phù hợp nhất cho 3–5 đích đến cấp cao nhất, được truy cập thường xuyên nhất trong ứng dụng di động?',
    options: [
      'Đặt toàn bộ 5 mục điều hướng chính vào một menu ẩn trong góc trên bên trái màn hình (Navigation Drawer) để màn hình đỡ nút.',
      'Đặt 5 liên kết dạng chữ nhỏ ở chân trang cuối danh sách cuộn dài 10 màn hình để người dùng tự kéo xuống tìm.',
      'Sử dụng hộp thoại bật lên (Modal Dialog) mỗi khi người dùng lắc điện thoại để chọn chuyển giữa các mục chính.',
      'Sử dụng Bottom Navigation Bar (hoặc Tab Bar ở cạnh dưới màn hình) vì nằm ngay trong vùng tự nhiên dễ với tới nhất của ngón cái và luôn hiển thị rõ các mục cốt lõi.',
    ],
    correctIndex: 3,
    explanation:
      'Khi cầm điện thoại một tay, khu vực cạnh dưới màn hình là vùng ngón cái chạm tới tự nhiên và thoải mái nhất (Natural Thumb Zone), trong khi góc trên màn hình thuộc vùng khó với tới (Stretch Zone). Bottom Navigation Bar (3–5 mục ngang hàng) giúp người dùng chuyển đổi tức thì giữa các phân hệ cốt lõi chỉ bằng một chạm và luôn nhận biết mình đang ở đâu. Navigation Drawer thích hợp hơn cho các mục thứ cấp hoặc khi có quá nhiều nhóm chức năng (>5).',
    theory:
      'Nguyên lý Thumb Zone khuyến nghị đặt các tác vụ cốt lõi và thanh điều hướng chính (3–5 mục cấp cao) ở vùng cạnh dưới màn hình (Bottom Navigation Bar) để tối ưu thao tác một tay.',
    examTip:
      'Số mục điều hướng cấp cao: 3–5 mục thường xuyên => Bottom Navigation Bar; >5 mục hoặc mục ít dùng => Navigation Drawer; chuyển tab con trong cùng màn hình => Top Tabs.',
  },
  {
    id: 'MAD-UXUI-12',
    topicId: 'MAD-UXUI',
    difficulty: 'medium',
    keywords: ['Adaptive UI', 'Screen Size'],
    question:
      'Sự khác biệt chính xác nhất giữa thiết kế "Responsive UI" và "Adaptive UI" khi ứng dụng di động chuyển từ điện thoại sang máy tính bảng là gì?',
    options: [
      'Responsive UI tập trung co giãn mượt kích thước/khoảng cách các phần tử trong cùng một khung bố cục theo không gian, còn Adaptive UI thay đổi cả cấu trúc bố cục và thành phần điều hướng (ví dụ 1 cột sang 2 khung List-Detail, Bottom Bar sang Navigation Rail) tại các ngưỡng kích thước phù hợp.',
      'Responsive UI chỉ hoạt động trên màn hình xoay ngang, còn Adaptive UI chỉ hoạt động khi thiết bị ở chế độ xoay dọc.',
      'Responsive UI yêu cầu viết hai ứng dụng hoàn toàn tách biệt cho phone và tablet, còn Adaptive UI chỉ dùng một tệp ảnh nền co giãn.',
      'Responsive UI dành riêng cho lập trình giao diện bằng XML, còn Adaptive UI chỉ tồn tại khi sử dụng ngôn ngữ SwiftUI.',
    ],
    correctIndex: 0,
    explanation:
      'Responsive UI điều chỉnh kích thước, lề, số cột lưới một cách liên tục (fluid) theo chiều rộng sẵn có (ví dụ dùng ConstraintLayout/Row với weight để giãn đều các thẻ). Adaptive UI đi xa hơn: thay đổi hẳn kiến trúc giao diện và cách tương tác theo ngữ cảnh kích thước/thiết bị (như đổi Bottom Navigation Bar sang Navigation Rail/Drawer, hiển thị song song danh sách và chi tiết trên màn hình rộng). Trong thực tế, một ứng dụng tốt kết hợp cả Responsive và Adaptive.',
    theory:
      'Responsive UI co giãn linh hoạt các phần tử trong bố cục hiện tại; Adaptive UI chủ động hoán đổi mẫu bố cục và thành phần điều hướng tối ưu cho từng phân khúc kích thước màn hình.',
    examTip:
      'Nhớ cặp từ khóa: Responsive = co giãn/dàn trải mượt (fluid scaling); Adaptive = đổi cấu trúc bố cục & điều hướng theo ngưỡng thiết bị.',
  },
  {
    id: 'MAD-UXUI-13',
    topicId: 'MAD-UXUI',
    difficulty: 'medium',
    keywords: ['Adaptive UI', 'Screen Size', 'UI'],
    question:
      'Theo hệ thống Window Size Classes của Material Design 3 (Android / Jetpack Compose), khi chiều rộng cửa sổ ứng dụng tăng dần qua các ngưỡng Compact (< 600dp), Medium (600–839dp) và Expanded (>= 840dp), thành phần điều hướng chính nên chuyển đổi theo lộ trình chuẩn nào?',
    options: [
      'Permanent Navigation Drawer -> Navigation Rail -> Bottom Navigation Bar.',
      'Top App Bar chứa 10 biểu tượng -> Bottom Navigation Bar 8 mục -> Ẩn toàn bộ thanh điều hướng.',
      'Bottom Navigation Bar (Compact) -> Navigation Rail ở cạnh bên (Medium) -> Permanent Navigation Drawer hoặc Rail mở rộng (Expanded).',
      'Giữ nguyên Bottom Navigation Bar kéo dài toàn bộ chiều ngang 1200dp trên mọi kích thước máy tính bảng để đồng nhất tuyệt đối.',
    ],
    correctIndex: 2,
    explanation:
      'Trên màn hình Compact (< 600dp, điện thoại dọc), Bottom Navigation Bar đặt ở đáy là thuận tiện nhất. Khi chuyển sang Medium (600–839dp, tablet nhỏ/foldable mở ra), Bottom Bar kéo quá dài gây thừa khoảng trống và khó bấm, nên chuyển sang Navigation Rail mảnh ở cạnh trái/phải. Ở mức Expanded (>= 840dp, tablet ngang/desktop), không gian đủ rộng để hiển thị Permanent Navigation Drawer cố định kèm nhãn chữ rõ ràng.',
    theory:
      'Material 3 phân loại chiều rộng cửa sổ thành Compact (<600dp), Medium (600–839dp) và Expanded (>=840dp) để chuyển đổi điều hướng tương ứng: Bottom Bar -> Navigation Rail -> Permanent Drawer.',
    examTip:
      'Học thuộc 2 mốc breakpoint vàng của Material 3: 600dp (Compact/Medium) và 840dp (Medium/Expanded).',
  },
  {
    id: 'MAD-UXUI-14',
    topicId: 'MAD-UXUI',
    difficulty: 'medium',
    keywords: ['Orientation', 'Screen Size', 'Adaptive UI'],
    question:
      'Quan sát cấu trúc thư mục tài nguyên Android dưới đây. Khi người dùng mở ứng dụng trên máy tính bảng có cạnh nhỏ nhất rộng 720dp ở hướng dọc (Portrait), hệ thống Android sẽ tự động nạp tệp layout nào?',
    codeSnippet: `res/
  layout/activity_news.xml           # 1 cột danh sách
  layout-land/activity_news.xml      # Tối ưu ngang cho điện thoại
  layout-sw600dp/activity_news.xml   # 2 cột List-Detail`,
    options: [
      'Hệ thống báo lỗi xung đột tài nguyên khi biên dịch vì có tới ba tệp cùng tên activity_news.xml.',
      'Hệ thống nạp res/layout-sw600dp/activity_news.xml vì cạnh nhỏ nhất của thiết bị (720dp) thỏa mãn điều kiện >= 600dp (smallest width).',
      'Hệ thống nạp res/layout-land/activity_news.xml vì mọi máy tính bảng luôn ưu tiên thư mục -land kể cả khi cầm dọc.',
      'Hệ thống luôn nạp res/layout/activity_news.xml mặc định và bỏ qua hoàn toàn các bộ định danh (resource qualifier) khác.',
    ],
    correctIndex: 1,
    explanation:
      'Bộ định danh sw600dp (smallest width >= 600dp) kiểm tra chiều rộng nhỏ nhất trong hai chiều của màn hình thiết bị — giá trị này không thay đổi khi xoay dọc hay ngang. Với máy tính bảng có cạnh nhỏ nhất 720dp (>= 600dp) và đang ở chế độ dọc (không khớp -land), Android chọn chính xác res/layout-sw600dp/activity_news.xml để hiển thị bố cục List-Detail 2 cột tối ưu cho máy tính bảng.',
    theory:
      'Trong hệ thống tài nguyên Android, qualifier sw<N>dp (smallestWidth) khớp với thiết bị có kích thước cạnh ngắn nhất >= N dp, còn -land chỉ khớp khi thiết bị ở hướng ngang (Landscape).',
    examTip:
      'sw600dp = "smallest width >= 600dp" (mốc kinh điển phân biệt tablet 7 inch trở lên với điện thoại); không phụ thuộc xoay dọc/ngang.',
  },
  {
    id: 'MAD-UXUI-15',
    topicId: 'MAD-UXUI',
    difficulty: 'medium',
    keywords: ['Loading State', 'UX', 'UI'],
    question:
      'Khi thiết kế Loading State cho màn hình danh sách tin tức hoặc bảng tin (feed) có cấu trúc bố cục đã biết trước, vì sao Skeleton Screen (hiệu ứng Shimmer mô phỏng khung nội dung) thường mang lại trải nghiệm tốt hơn một vòng tròn xoay (Circular Progress Indicator) ở giữa màn hình trống?',
    options: [
      'Vì Skeleton Screen giúp giảm băng thông tải dữ liệu JSON từ máy chủ xuống dưới 50%.',
      'Vì vòng tròn xoay không thể hiển thị trên các màn hình có tần số quét 120Hz của điện thoại đời mới.',
      'Vì Skeleton Screen tự động lưu trữ nội dung ngoại tuyến trong SQLite để lần mở sau không cần gọi mạng.',
      'Vì Skeleton Screen gợi mở trước cấu trúc bố cục sắp xuất hiện, giảm hiện tượng nhảy bố cục (layout shift) đột ngột và làm người dùng cảm thấy thời gian tải ngắn hơn.',
    ],
    correctIndex: 3,
    explanation:
      'Skeleton Screen (khung xương giả lập ảnh đại diện, dòng tiêu đề với hiệu ứng shimmer) tạo cảm giác tiến trình đang hình thành dần thay vì buộc người dùng nhìn chằm chằm vào vòng xoay vô định — giúp giảm thời gian chờ cảm nhận (perceived wait time) và tránh cú giật thị giác khi nội dung thật xuất hiện. Ngược lại, vòng tròn xoay nhỏ (spinner) vẫn phù hợp hơn cho các hành động ngắn cục bộ (như nút "Lưu" đang xử lý) hoặc khi cấu trúc kết quả không cố định.',
    theory:
      'Skeleton Screen tối ưu cảm nhận tốc độ và tính liên tục thị giác cho các trang có cấu trúc bố cục dự đoán được; Progress Indicator phù hợp hơn cho thao tác ngắn hoặc tiến trình cần hiển thị phần trăm cụ thể.',
    examTip:
      'Tải toàn trang/danh sách có khung cố định => Skeleton/Shimmer; thao tác nút bấm nhỏ hoặc tải tệp biết % => Circular/Linear Progress Indicator.',
  },
  {
    id: 'MAD-UXUI-16',
    topicId: 'MAD-UXUI',
    difficulty: 'medium',
    keywords: ['Loading State', 'Error State', 'Empty State'],
    question:
      'Quan sát cách mô hình hóa trạng thái màn hình bằng sealed interface trong Kotlin dưới đây. Lợi ích kỹ thuật lớn nhất của thiết kế này đối với quản lý trạng thái UI là gì?',
    codeSnippet: `sealed interface OrdersUiState {
    data object Loading : OrdersUiState
    data object Empty : OrdersUiState
    data class Error(val message: String) : OrdersUiState
    data class Success(val orders: List<Order>) : OrdersUiState
}`,
    options: [
      'Đảm bảo tính loại trừ lẫn nhau tại thời điểm biên dịch (compile-time): tại một thời điểm màn hình chỉ ở đúng một trạng thái duy nhất và biểu thức when bắt buộc xử lý đầy đủ mọi nhánh.',
      'Tự động thực hiện gọi REST API và giải mã JSON thành đối tượng Order mà không cần viết tầng Repository.',
      'Cho phép màn hình hiển thị đồng thời cả trạng thái Loading, Empty và Error cùng lúc trên cùng một khung nhìn.',
      'Tự động lưu danh sách Order xuống SharedPreferences mỗi khi người dùng xoay ngang thiết bị.',
    ],
    correctIndex: 0,
    explanation:
      'Dùng sealed interface (hoặc sealed class) để mô tả 4 trạng thái cốt lõi (Loading, Empty, Error, Success) giúp loại bỏ hoàn toàn các trạng thái bất hợp lệ ("make impossible states impossible") — không thể xảy ra lỗi vừa hiện vòng xoay Loading vừa hiện thông báo Empty hay Error. Ngoài ra, trình biên dịch Kotlin kiểm tra tính đầy đủ (exhaustive when), nhắc lập trình viên không bao giờ quên xử lý Empty State hay Error State.',
    theory:
      'Mô hình hóa trạng thái màn hình bằng sealed interface/class đảm bảo loại trừ lẫn nhau giữa Loading, Empty, Error và Content, đồng thời tận dụng kiểm tra exhaustive của trình biên dịch.',
    examTip:
      'Thấy sealed interface / sealed class cho UiState => nhớ ngay lợi ích: "loại bỏ trạng thái mâu thuẫn + bắt buộc xử lý đủ mọi nhánh bằng when".',
  },
  {
    id: 'MAD-UXUI-17',
    topicId: 'MAD-UXUI',
    difficulty: 'medium',
    keywords: ['Empty State', 'UX', 'User Flow'],
    question:
      'Ứng dụng thương mại điện tử có hai tình huống rỗng dữ liệu: (1) Khách hàng mới vào màn hình "Danh sách yêu thích" chưa từng lưu sản phẩm nào; (2) Khách hàng tìm kiếm từ khóa "tai nghe xyz999" không có kết quả. Thiết kế Empty State khác nhau giữa hai tình huống này nên chú trọng điều gì?',
    options: [
      'Cả hai tình huống đều chỉ cần hiển thị đúng một dòng chữ "Error 404: Data not found" cho thống nhất.',
      'Cả hai tình huống đều tự động xóa lịch sử tài khoản và chuyển người dùng quay về màn hình đăng nhập.',
      'Tình huống (1) cần giải thích lợi ích tính năng kèm CTA khám phá/thêm sản phẩm (First-time Empty State); tình huống (2) cần xác nhận không khớp từ khóa và gợi ý xóa bộ lọc, sửa lỗi chính tả hoặc đề xuất danh mục phổ biến (Zero Search Results).',
      'Tình huống (1) nên hiển thị màn hình trắng hoàn toàn, còn tình huống (2) nên khóa thanh tìm kiếm trong 30 giây.',
    ],
    correctIndex: 2,
    explanation:
      'Empty State không thể dùng chung một mẫu cứng nhắc cho mọi ngữ cảnh. Với người dùng lần đầu (First-time/Onboarding Empty State), mục tiêu là truyền cảm hứng và hướng dẫn bắt đầu (CTA "Khám phá sản phẩm"). Với kết quả tìm kiếm/lọc bằng 0 (Zero Search Results), người dùng đang có ý định rõ ràng nên cần giúp họ thoát ngõ cụt ngay bằng nút "Xóa bộ lọc", gợi ý kiểm tra chính tả hoặc sản phẩm thay thế.',
    theory:
      'Empty State cần được cá nhân hóa theo nguyên nhân rỗng dữ liệu: trạng thái lần đầu (onboarding + CTA tạo/khám phá), trạng thái không có kết quả tìm/lọc (gợi ý nới lỏng điều kiện) và trạng thái hoàn thành hết việc (celebratory empty state).',
    examTip:
      'Phân biệt ngữ cảnh Empty State: Lần đầu dùng => mời khám phá/tạo mới; Tìm kiếm ra 0 => gợi ý sửa từ khóa/xóa bộ lọc.',
  },
  {
    id: 'MAD-UXUI-18',
    topicId: 'MAD-UXUI',
    difficulty: 'medium',
    keywords: ['Error State', 'UX', 'UI'],
    question:
      'Người dùng đã tải xong danh sách 20 bài viết tin tức và đang đọc; khi họ kéo xuống để làm mới (Pull-to-Refresh) thì mạng bị mất đột ngột. Cách hiển thị Error State nào giữ trải nghiệm người dùng tốt nhất?',
    options: [
      'Xóa sạch toàn bộ 20 bài viết đang hiển thị và thay bằng màn hình lỗi toàn phần màu đỏ để người dùng chú ý tối đa.',
      'Giữ nguyên 20 bài viết hiện có trên màn hình để người dùng tiếp tục đọc, đồng thời hiển thị một thông báo không chặn (Snackbar hoặc inline banner) báo không thể cập nhật kèm nút "Thử lại".',
      'Khóa cứng khả năng cuộn màn hình cho đến khi thiết bị tự kết nối lại được Wi-Fi.',
      'Không hiển thị bất kỳ thông báo lỗi nào (silent fail) và giả vờ hiển thị dòng chữ "Đã cập nhật vừa xong".',
    ],
    correctIndex: 1,
    explanation:
      'Nguyên tắc vàng của Error State là tôn trọng dữ liệu người dùng đang có: chỉ dùng Full-screen Error khi màn hình chưa có nội dung nào để hiển thị (lỗi tải lần đầu). Khi đã có nội dung cũ hợp lệ, việc xóa sạch nó thay bằng trang lỗi sẽ phá hỏng trải nghiệm đọc; thay vào đó hãy giữ nguyên dữ liệu cũ và dùng Snackbar/Banner nhẹ kèm nút Retry. Silent fail kèm thông báo sai sự thật lại đánh lừa người dùng.',
    theory:
      'Lựa chọn hình thức Error State theo ngữ cảnh: Full-screen Error cho lỗi tải ban đầu khi chưa có dữ liệu; Non-blocking Banner/Snackbar có nút Retry khi đã có nội dung hợp lệ trên màn hình.',
    examTip:
      'Chưa có dữ liệu => Full-screen Error + Retry; Đã có dữ liệu cũ => Giữ nội dung + hiện Snackbar/Banner + Retry.',
  },
  {
    id: 'MAD-UXUI-19',
    topicId: 'MAD-UXUI',
    difficulty: 'medium',
    keywords: ['Accessibility', 'UI'],
    question:
      'Trong đoạn mã Jetpack Compose dưới đây, vì sao nút giỏ hàng truyền chuỗi mô tả rõ ràng cho contentDescription còn biểu tượng ngôi sao bên cạnh chữ "Yêu thích" lại đặt contentDescription = null?',
    codeSnippet: `IconButton(onClick = onOpenCart) {
    Icon(
        imageVector = Icons.Default.ShoppingCart,
        contentDescription = "Mở giỏ hàng"
    )
}
Row(verticalAlignment = Alignment.CenterVertically) {
    Icon(Icons.Default.Star, contentDescription = null)
    Text("Yêu thích")
}`,
    options: [
      'Vì Jetpack Compose chỉ cho phép tối đa một thành phần Icon trên mỗi màn hình có giá trị contentDescription khác null.',
      'Vì đặt contentDescription = null giúp biểu tượng ngôi sao tự động đổi màu khi chuyển sang chế độ Dark Mode.',
      'Vì thuộc tính contentDescription chỉ dùng để hiển thị chú thích dạng tooltip khi người dùng di chuột trên máy tính.',
      'Vì nút chỉ có biểu tượng cần mô tả ý nghĩa cho trình đọc màn hình (TalkBack/VoiceOver), còn biểu tượng trang trí đi kèm chữ "Yêu thích" đã đủ ngữ nghĩa nên đặt null để tránh đọc lặp gây phiền.',
    ],
    correctIndex: 3,
    explanation:
      'Trình đọc màn hình như Android TalkBack hay iOS VoiceOver dựa vào contentDescription (hoặc accessibilityLabel) để đọc tên điều khiển cho người khiếm thị. Nút chỉ chứa icon giỏ hàng bắt buộc phải có mô tả hành động ("Mở giỏ hàng"). Ngược lại, biểu tượng mang tính minh họa/trang trí đi sát nhãn chữ đã nêu rõ ý nghĩa ("Yêu thích") nên đặt contentDescription = null để TalkBack không đọc thừa thãi kiểu "Ngôi sao, Yêu thích".',
    theory:
      'Trong Accessibility, mọi phần tử tương tác hoặc hình ảnh truyền đạt thông tin đều cần contentDescription rõ nghĩa; hình ảnh thuần trang trí hoặc trùng lặp nhãn chữ nên gán null để tránh nhiễu cho Screen Reader.',
    examTip:
      'Icon đứng một mình (đặc biệt trong IconButton) => BẮT BUỘC có contentDescription; icon trang trí đi kèm Text đã rõ nghĩa => đặt null.',
  },
  {
    id: 'MAD-UXUI-20',
    topicId: 'MAD-UXUI',
    difficulty: 'medium',
    keywords: ['Accessibility', 'UI', 'Error State'],
    question:
      'Khi thiết kế trạng thái báo lỗi cho ô nhập liệu email trên ứng dụng di động theo chuẩn tiếp cận WCAG 2.1 mức AA, kết hợp nào dưới đây là ĐÚNG chuẩn?',
    options: [
      'Đảm bảo tỷ lệ tương phản màu văn bản thường tối thiểu 4.5:1 (3:1 cho chữ lớn/viền UI) và KHÔNG chỉ dùng màu đỏ để báo lỗi mà phải kèm biểu tượng cảnh báo cùng dòng văn bản giải thích rõ lỗi.',
      'Chỉ cần tô viền ô nhập liệu sang màu đỏ nhạt là đủ vì mọi người dùng đều phân biệt chính xác sắc độ màu đỏ và xanh lá.',
      'Đảm bảo tỷ lệ tương phản tối thiểu 1.5:1 để chữ xám nhạt trên nền trắng trông tinh tế và hiện đại hơn.',
      'Ẩn hoàn toàn dòng chữ mô tả lỗi và chỉ rung nhẹ điện thoại 50ms để giữ giao diện biểu mẫu tối giản.',
    ],
    correctIndex: 0,
    explanation:
      'Chuẩn WCAG 2.1 mức AA quy định tỷ lệ tương phản màu tối thiểu 4.5:1 cho văn bản kích thước thường (và 3:1 cho văn bản lớn hoặc thành phần giao diện/biểu tượng). Đồng thời, nguyên tắc "Use of Color" nghiêm cấm chỉ dùng duy nhất màu sắc để truyền đạt trạng thái lỗi vì người mù màu (đặc biệt mù màu đỏ-xanh lá) hoặc người dùng ngoài trời nắng gắt sẽ không nhận ra; cần kết hợp thêm icon cảnh báo và thông điệp văn bản cụ thể.',
    theory:
      'WCAG AA yêu cầu độ tương phản màu >= 4.5:1 cho văn bản thường (>= 3:1 cho văn bản lớn/UI component) và cấm truyền tải thông tin quan trọng chỉ dựa vào màu sắc.',
    examTip:
      'Ghi nhớ 2 chuẩn WCAG hay hỏi thi: Tương phản chữ thường >= 4.5:1 (chữ lớn >= 3:1) + Không chỉ dùng màu sắc (phải kèm icon/text).',
  },
  {
    id: 'MAD-UXUI-21',
    topicId: 'MAD-UXUI',
    difficulty: 'medium',
    keywords: ['User Flow', 'UX', 'Error State'],
    question:
      'Trong thiết kế User Flow cho biểu mẫu đăng ký hoặc thanh toán trên điện thoại di động, thực hành nào sau đây giúp giảm tỷ lệ bỏ dở (drop-off) hiệu quả nhất?',
    options: [
      'Dồn tất cả 18 trường thông tin (cả bắt buộc lẫn tùy chọn) vào một màn hình dài và chỉ báo lỗi chung chung "Dữ liệu không hợp lệ" sau khi người dùng bấm Gửi.',
      'Chỉ mở một loại bàn phím chữ tiêu chuẩn cho mọi trường kể cả số điện thoại, mã OTP và địa chỉ email để giữ bàn phím thống nhất.',
      'Giảm tối đa số trường bắt buộc, mở đúng loại bàn phím theo ngữ cảnh (số/email), hỗ trợ tự động điền (autofill) và hiển thị xác thực lỗi inline rõ ràng ngay dưới trường bị sai.',
      'Xóa sạch toàn bộ dữ liệu người dùng vừa nhập ở mọi trường nếu chỉ có duy nhất một trường mật khẩu chưa đủ ký tự.',
    ],
    correctIndex: 2,
    explanation:
      'Nhập liệu trên màn hình cảm ứng nhỏ tốn nhiều công sức và dễ gõ nhầm. Một User Flow biểu mẫu tối ưu cần giảm ma sát (friction): chỉ hỏi thông tin thực sự cần thiết, chọn đúng inputType/keyboardType (bàn phím số cho OTP/SĐT, bàn phím có @ cho email), hỗ trợ autofill, giữ nguyên dữ liệu hợp lệ đã nhập và báo lỗi inline ngay cạnh trường sai để người dùng sửa tức thì.',
    theory:
      'Thiết kế biểu mẫu di động hiệu quả tuân theo nguyên tắc giảm ma sát nhập liệu: tối giản trường dữ liệu, đồng bộ bàn phím theo ngữ cảnh, bảo toàn dữ liệu đã nhập và phản hồi lỗi inline cụ thể.',
    examTip:
      'Biểu mẫu di động chuẩn UX: đúng loại bàn phím + ít trường nhất có thể + báo lỗi inline ngay tại trường sai + KHÔNG xóa sạch dữ liệu đã nhập.',
  },
  {
    id: 'MAD-UXUI-22',
    topicId: 'MAD-UXUI',
    difficulty: 'medium',
    keywords: ['Orientation', 'UX', 'Adaptive UI'],
    question:
      'Một màn hình đăng nhập gồm logo lớn phía trên, hai ô nhập email/mật khẩu ở giữa và nút "Đăng nhập" cố định sát đáy. Khi người dùng xoay ngang điện thoại (Landscape) và bật bàn phím ảo, nút "Đăng nhập" biến mất và không thể thao tác được. Nguyên nhân và cách khắc phục chuẩn nhất là gì?',
    options: [
      'Do hệ điều hành không cho phép nhập mật khẩu ở hướng ngang; cách khắc phục là tự động đăng nhập bỏ qua mật khẩu khi xoay máy.',
      'Do chiều cao khả dụng ở hướng Landscape rất hạn chế cộng thêm bàn phím chiếm phần lớn màn hình trong khi bố cục không cho cuộn; cần bọc nội dung trong vùng có thể cuộn (ScrollView / verticalScroll) hoặc rút gọn/tái sắp xếp bố cục ngang.',
      'Do kích thước tệp ảnh logo lớn hơn 100KB nên Android tự động ẩn nút bấm bên dưới để tiết kiệm bộ nhớ GPU.',
      'Do nút "Đăng nhập" sử dụng đơn vị dp thay vì px khiến nó bị đẩy sang màn hình kế tiếp khi xoay ngang.',
    ],
    correctIndex: 1,
    explanation:
      'Ở chế độ Landscape trên điện thoại, chiều cao màn hình giảm mạnh (thường chỉ còn ~360–410dp), và khi bàn phím mềm bật lên, vùng hiển thị còn lại rất hẹp. Nếu bố cục đặt cố định không hỗ trợ cuộn và vẫn giữ nguyên logo cao lớn như chế độ Portrait, các ô nhập và nút bấm bên dưới sẽ bị cắt khuất. Giải pháp chuẩn là cho phép cuộn dọc (ScrollView/verticalScroll), cấu hình điều chỉnh theo bàn phím (adjustResize / imePadding) và tùy chọn sắp xếp 2 cột gọn gàng ở hướng ngang.',
    theory:
      'Khi chuyển sang hướng Landscape, chiều cao hiển thị giảm mạnh (đặc biệt khi mở bàn phím ảo); giao diện biểu mẫu phải hỗ trợ cuộn linh hoạt và thích ứng theo cửa sổ nhập liệu (IME insets).',
    examTip:
      'Màn hình có form nhập liệu: LUÔN kiểm tra thử ở chế độ Landscape + bật bàn phím ảo; bọc ScrollContainer + xử lý imePadding.',
  },
  {
    id: 'MAD-UXUI-23',
    topicId: 'MAD-UXUI',
    difficulty: 'medium',
    keywords: ['Screen Flow', 'User Flow', 'Empty State'],
    question:
      'Khi xây dựng tài liệu Screen Flow bàn giao giữa đội thiết kế UX/UI và đội lập trình viên di động, sai sót phổ biến nhất dễ dẫn đến ứng dụng bị "gãy luồng" khi triển khai thực tế là gì?',
    options: [
      'Đặt tên các màn hình bằng tiếng Anh rõ ràng trùng khớp với tên lớp Fragment hoặc Composable.',
      'Ghi chú rõ các nút quay lại (Back) và điều kiện chuyển trang ở từng mũi tên nối giữa các màn hình.',
      'Đính kèm cả phiên bản giao diện cho kích thước màn hình điện thoại nhỏ lẫn máy tính bảng.',
      'Chỉ vẽ duy nhất "Happy Path" (luồng lý tưởng có đủ dữ liệu và mạng ổn định) mà bỏ quên các màn hình/trạng thái ngoại lệ như Loading, Error, Empty, hết phiên đăng nhập hoặc từ chối quyền.',
    ],
    correctIndex: 3,
    explanation:
      'Trong thực tế sử dụng di động, người dùng thường xuyên gặp mạng chập chờn, tài khoản mới chưa có dữ liệu, từ chối cấp quyền Camera/GPS hoặc token hết hạn. Nếu Screen Flow chỉ vẽ luồng lý tưởng (Happy Path) mà thiếu các nhánh ngoại lệ (edge cases & UI states), lập trình viên sẽ phải tự đoán cách xử lý, gây thiếu nhất quán hoặc lỗi treo luồng người dùng.',
    theory:
      'Một Screen Flow hoàn chỉnh phải bao phủ cả luồng chính (Happy Path) lẫn các nhánh ngoại lệ (Loading, Empty, Error, Offline, Permission Denied và Session Expired).',
    examTip:
      'Nhớ bộ câu hỏi kiểm tra Screen Flow trước khi code: "Nếu chưa có data thì sao? Đang tải thì sao? Rớt mạng thì sao? Từ chối quyền thì sao?"',
  },
  {
    id: 'MAD-UXUI-24',
    topicId: 'MAD-UXUI',
    difficulty: 'hard',
    keywords: ['Adaptive UI', 'Screen Size', 'Orientation'],
    question:
      'Một lập trình viên kiểm tra hướng thiết bị (Portrait/Landscape) để quyết định hiển thị bố cục 1 cột hay 2 cột như đoạn mã dưới đây. Vì sao cách làm này dễ gây lỗi giao diện nghiêm trọng trên thiết bị màn hình gập (Foldable) và chế độ chia đôi màn hình (Multi-window)?',
    codeSnippet: `// ❌ Cách tiếp cận phụ thuộc Orientation
val isLandscape = LocalConfiguration.current.orientation == Configuration.ORIENTATION_LANDSCAPE
if (isLandscape) {
    TwoPaneLayout()
} else {
    SinglePaneLayout()
}`,
    options: [
      'Vì Jetpack Compose không cho phép đọc cấu hình hệ thống bên trong một hàm @Composable.',
      'Vì Orientation chỉ phản ánh tỷ lệ rộng/cao chứ không phản ánh kích thước cửa sổ thực tế: thiết bị gập mở ra có thể gần vuông (Portrait nhưng rất rộng ~700dp), còn cửa sổ chia đôi ở chế độ ngang có thể rất hẹp (< 450dp) khiến bố cục 2 cột bị ép chật chội; cần dựa vào WindowSizeClass / Screen Size.',
      'Vì biến isLandscape luôn trả về false trên tất cả các thiết bị chạy phiên bản Android từ 12 trở lên.',
      'Vì bố cục TwoPaneLayout chỉ được phép hiển thị trên ứng dụng iPadOS và bị chặn ở cấp nhân Linux trên Android.',
    ],
    correctIndex: 1,
    explanation:
      'Tỷ lệ khung hình không đồng nghĩa với độ rộng vật lý đủ lớn để chia 2 cột. Ví dụ: một chiếc điện thoại gập khi mở hoàn toàn có tỷ lệ gần vuông (chiều cao nhỉnh hơn chiều rộng chút nên Orientation là Portrait nhưng chiều rộng tới 700dp, rất phù hợp 2 cột); ngược lại, khi chia đôi màn hình trên tablet hoặc điện thoại xoay ngang, cửa sổ ứng dụng có thể rộng hơn cao (Landscape) nhưng chỉ rộng 400dp — ép hiển thị TwoPaneLayout sẽ làm chữ vỡ vụn. Do đó chuẩn hiện đại dùng WindowSizeClass (Compact/Medium/Expanded) thay vì Orientation.',
    theory:
      'Adaptive UI hiện đại quyết định bố cục dựa trên kích thước cửa sổ khả dụng thực tế (WindowSizeClass / Screen Size) thay vì chỉ kiểm tra Orientation hay loại thiết bị vật lý.',
    examTip:
      'Bẫy đề thi nâng cao: Đừng dùng Orientation (Portrait/Landscape) hay "isTablet" để chọn 1-pane/2-pane; hãy dùng WindowSizeClass (chiều rộng cửa sổ thực tế).',
  },
  {
    id: 'MAD-UXUI-25',
    topicId: 'MAD-UXUI',
    difficulty: 'hard',
    keywords: ['Loading State', 'Error State', 'UX'],
    question:
      'Trong ứng dụng mạng xã hội, khi người dùng nhấn nút "Thích" (Like) một bài viết, giao diện lập tức đổi biểu tượng trái tim sang màu đỏ và tăng bộ đếm thêm 1 trước khi yêu cầu API hoàn tất, đồng thời tự hoàn tác (rollback) kèm thông báo nhẹ nếu API thất bại. Kỹ thuật UX này gọi là gì và phù hợp nhất với loại thao tác nào?',
    options: [
      'Gọi là Optimistic UI (Giao diện lạc quan); phù hợp nhất với các thao tác tần suất cao, tỷ lệ thành công lớn và dễ hoàn tác (như Like, Bookmark, đánh dấu đã đọc), nhưng KHÔNG nên áp dụng cho giao dịch nhạy cảm không thể hoàn tác như chuyển tiền.',
      'Gọi là Pessimistic Locking; chỉ được dùng riêng cho các màn hình chuyển khoản ngân hàng và thanh toán thẻ tín dụng.',
      'Gọi là Skeleton Shimmering; dùng để thay thế hoàn toàn nhu cầu gửi yêu cầu HTTP lên máy chủ backend.',
      'Gọi là Hard Caching; buộc ứng dụng phải khởi động lại toàn bộ tiến trình nếu yêu cầu mạng trả về lỗi 500.',
    ],
    correctIndex: 0,
    explanation:
      'Optimistic UI cập nhật trạng thái giao diện ngay lập tức với giả định thao tác sẽ thành công, mang lại cảm giác phản hồi tức thì (0ms) mà không cần hiện vòng tròn Loading gây gián đoạn trải nghiệm. Tuy nhiên, kỹ thuật này bắt buộc phải có cơ chế rollback trạng thái kèm Error State nhẹ nếu request thất bại, và tuyệt đối không dùng cho thao tác mang tính cam kết cao hoặc rủi ro tài chính (như thanh toán, chuyển khoản — những nơi phải chờ xác nhận chắc chắn từ server kèm Loading State rõ ràng).',
    theory:
      'Optimistic UI cập nhật giao diện ngay lập tức trước phản hồi mạng để loại bỏ cảm giác trễ cho tác vụ nhẹ, tỷ lệ thành công cao, đi kèm cơ chế rollback an toàn khi xảy ra lỗi.',
    examTip:
      'Optimistic UI: Hợp với Like/Bookmark/Check-off (nhẹ, dễ rollback); CẤM dùng cho Thanh toán/Chuyển tiền (cần xác nhận chắc chắn từ server).',
  },
  {
    id: 'MAD-UXUI-26',
    topicId: 'MAD-UXUI',
    difficulty: 'hard',
    keywords: ['Accessibility', 'UX', 'UI'],
    question:
      'Một thẻ thông tin tóm tắt sản phẩm (không gắn clickable) chứa 4 thành phần văn bản rời rạc: tên sản phẩm, giá tiền, số sao đánh giá và nhãn "Miễn phí vận chuyển". Trong Jetpack Compose, việc áp dụng Modifier.semantics(mergeDescendants = true) lên thẻ cha mang lại cải thiện Accessibility cụ thể nào?',
    codeSnippet: `Card(
    modifier = Modifier.semantics(mergeDescendants = true) {}
) {
    Text(product.name)
    Text(product.formattedPrice)
    Text("Đánh giá \${product.rating} sao")
    Text("Miễn phí vận chuyển")
}`,
    options: [
      'Nén 4 chuỗi văn bản thành một tệp ảnh PNG duy nhất để giảm số lần vẽ trên GPU.',
      'Tắt hoàn toàn trình đọc màn hình TalkBack trên toàn bộ ứng dụng nhằm tăng tốc độ cuộn danh sách.',
      'Gom các phần tử con thành một nút ngữ nghĩa (semantic node) duy nhất để người dùng TalkBack/VoiceOver chỉ cần vuốt một lần là nghe trọn vẹn thông tin cả thẻ sản phẩm thay vì phải vuốt qua từng dòng rời rạc.',
      'Tự động dịch bốn dòng văn bản sang ngôn ngữ ký hiệu và tăng cỡ chữ của thẻ lên 200%.',
    ],
    correctIndex: 2,
    explanation:
      'Nếu không gom ngữ nghĩa (merge semantics), người dùng khiếm thị bật TalkBack sẽ phải vuốt điều hướng qua 4 điểm focus riêng lẻ cho chỉ một thẻ sản phẩm (rất mệt mỏi với danh sách hàng chục sản phẩm). Modifier.semantics(mergeDescendants = true) hợp nhất mô tả của các phần tử con vào một nhóm logic để Screen Reader đọc mạch lạc cả thẻ trong một lần chọn (lưu ý các thành phần có Modifier.clickable như nút bấm hay Card có onClick đã tự động gom nhóm sẵn, còn thẻ hiển thị thuần cần khai báo tường minh).',
    theory:
      'Gom nhóm ngữ nghĩa (Semantic Merging) hợp nhất các phần tử văn bản liên quan trong cùng một khối thông tin thành một điểm focus duy nhất, giúp điều hướng bằng Screen Reader nhanh và mạch lạc hơn.',
    examTip:
      'Nhớ tác dụng của mergeDescendants = true: Giảm số lần vuốt thừa thãi trên TalkBack/VoiceOver bằng cách gộp các nhãn con cùng một khối thông tin.',
  },
  {
    id: 'MAD-UXUI-27',
    topicId: 'MAD-UXUI',
    difficulty: 'hard',
    keywords: ['Loading State', 'UX', 'Screen Flow'],
    question:
      'Một ứng dụng danh sách sản phẩm hỗ trợ phân trang (Pagination / Infinite Scroll) và kéo làm mới (Pull-to-Refresh). Vì sao kiến trúc trạng thái giao diện cần tách biệt rõ 3 dạng Loading State (Initial Loading, Refreshing và Load-More) thay vì dùng chung một trạng thái Loading toàn màn hình?',
    options: [
      'Vì trình biên dịch Kotlin không cho phép sử dụng cùng một biến kiểu Boolean ở hai hàm Composable khác nhau.',
      'Vì hệ điều hành Android chỉ cho phép hiển thị tối đa một biểu tượng ProgressBar duy nhất trong suốt vòng đời ứng dụng.',
      'Vì tách 3 trạng thái sẽ tự động tăng số lượng bản ghi trả về trong mỗi trang API từ 20 lên 200 phần tử.',
      'Vì nếu dùng chung một Loading toàn màn hình, mỗi lần người dùng cuộn xuống cuối danh sách để tải trang tiếp theo hoặc kéo làm mới thì toàn bộ danh sách hiện tại sẽ bị ẩn đi và mất vị trí cuộn đang xem.',
    ],
    correctIndex: 3,
    explanation:
      'Ba ngữ cảnh tải dữ liệu có mức độ tác động thị giác khác nhau: Initial Loading diễn ra khi chưa có dữ liệu nên cần Skeleton/Progress toàn trang; Refreshing cần giữ nguyên danh sách đang đọc kèm biểu tượng quay ở đỉnh (PullRefreshIndicator); còn Load-More (Append) chỉ hiển thị spinner nhỏ ở chân danh sách để không làm giật hay reset vị trí cuộn của người dùng. Dùng chung một màn hình Loading toàn phần sẽ liên tục xóa sạch nội dung đang xem.',
    theory:
      'Phân tách Initial Loading (Skeleton/full-screen), Refreshing (indicator phía trên giữ danh sách cũ) và Append/Load-More Loading (footer spinner cuối danh sách) bảo toàn ngữ cảnh và vị trí cuộn của người dùng.',
    examTip:
      'Đừng bao giờ dùng Loading toàn màn hình cho Pull-to-Refresh hay Load-More — luôn giữ nội dung đang đọc và hiện indicator đúng vị trí.',
  },
  {
    id: 'MAD-UXUI-28',
    topicId: 'MAD-UXUI',
    difficulty: 'hard',
    keywords: ['Accessibility', 'Adaptive UI', 'Screen Size'],
    question:
      'Khi người dùng lớn tuổi tăng cỡ chữ hệ thống (Dynamic Font Size) lên 200% trong cài đặt điện thoại, một nút bấm có chiều cao cứng height = 44.dp và một hàng ngang đặt hai nút sát nhau bị cắt mất chữ và tràn khung. Cách thiết kế đúng chuẩn Adaptive UI và Accessibility để khắc phục triệt để là gì?',
    options: [
      'Chuyển toàn bộ kích thước chữ từ đơn vị sp sang dp để ứng dụng phớt lờ cài đặt cỡ chữ 200% của người dùng.',
      'Tránh cố định chiều cao cứng (dùng minHeight thay vì height cố định), cho phép văn bản xuống dòng hợp lý và chuyển bố cục nút từ hàng ngang (Row) sang xếp dọc (Column) khi fontScale lớn hoặc không đủ chiều rộng.',
      'Giới hạn độ dài mọi nhãn nút bấm trong toàn ứng dụng xuống tối đa 3 ký tự viết tắt để không bao giờ tràn màn hình.',
      'Hiển thị hộp thoại cảnh báo yêu cầu người dùng hạ cỡ chữ hệ thống về 100% trước khi cho phép sử dụng ứng dụng.',
    ],
    correctIndex: 1,
    explanation:
      'Bỏ qua cài đặt cỡ chữ bằng cách đổi sp sang dp hay ép người dùng giảm cỡ chữ đều là vi phạm nghiêm trọng Accessibility. Cách xử lý chuyên nghiệp là xây dựng bố cục co giãn theo nội dung: dùng chiều cao tối thiểu (minHeight = 48.dp) kết hợp wrapContentHeight để nút tự nở theo dòng chữ, tránh cắt chữ cứng nhắc, và dùng FlowRow hoặc đổi sang Column khi hệ số phóng chữ (fontScale) lớn khiến hai nút nằm ngang không còn đủ không gian.',
    theory:
      'Hỗ trợ Dynamic Font Scaling đòi hỏi dùng đơn vị sp, ưu tiên minHeight/wrapContent thay vì kích thước cứng và linh hoạt chuyển bố cục ngang sang dọc khi chữ phóng đại lớn.',
    examTip:
      'Chống vỡ UI khi phóng chữ 200%: Dùng sp + minHeight (không fixed height) + linh hoạt rớt dòng hoặc chuyển Row thành Column.',
  },
  {
    id: 'MAD-UXUI-29',
    topicId: 'MAD-UXUI',
    difficulty: 'hard',
    keywords: ['Adaptive UI', 'Orientation', 'Screen Flow'],
    question:
      'Trong mẫu bố cục chuẩn List-Detail thích ứng đa màn hình (máy tính bảng mở 2 khung song song Danh sách + Chi tiết; điện thoại chỉ hiện 1 khung tại một thời điểm), kịch bản nào sau đây thể hiện thiết kế nhất quán trạng thái và điều hướng tốt nhất khi người dùng gập thiết bị từ trạng thái mở rộng (2 khung) về màn hình ngoài nhỏ (1 khung)?',
    options: [
      'Nếu người dùng đang xem chi tiết một mục (ví dụ Email #42), màn hình nhỏ sau khi gập phải giữ nguyên mục #42 đang xem ở khung Chi tiết và nhấn Back sẽ quay lại khung Danh sách, không tự đẩy về đầu danh sách làm mất ngữ cảnh.',
      'Ứng dụng phải lập tức đóng toàn bộ phiên làm việc và khởi động lại từ màn hình giới thiệu (Splash Screen) mỗi khi thay đổi kích thước.',
      'Màn hình nhỏ sau khi gập phải xóa bỏ trạng thái mục đang chọn và hiển thị Empty State cho đến khi người dùng mở lại màn hình lớn.',
      'Ứng dụng phải tiếp tục ép hiển thị cả hai khung Danh sách và Chi tiết song song trên màn hình ngoài rộng 360dp bằng cách thu nhỏ chữ xuống 6sp.',
    ],
    correctIndex: 0,
    explanation:
      'Một nguyên tắc cốt lõi của Canonical List-Detail Layout (như ListDetailPaneScaffold trong Compose Adaptive) là tính liên tục ngữ cảnh (state & navigation continuity): trạng thái mục đang chọn (selectedItemId) được giữ chung ở mức ViewModel/State holder. Khi chuyển từ 2 khung sang 1 khung trong lúc người dùng đang đọc chi tiết một mục, giao diện phải tiếp tục hiển thị đúng mục chi tiết đó và bảo đảm nút Back đưa họ trở về danh sách một cách tự nhiên.',
    theory:
      'Mẫu bố cục List-Detail thích ứng phải giữ tính liên tục của trạng thái mục đang chọn và hành vi nút Back khi chuyển đổi giữa chế độ 1 khung (Compact) và 2 khung (Expanded).',
    examTip:
      'Chuyển từ 2-pane sang 1-pane khi đang xem item X => Giữ nguyên màn hình chi tiết item X + Back quay về List (không reset mất ngữ cảnh).',
  },
  {
    id: 'MAD-UXUI-30',
    topicId: 'MAD-UXUI',
    difficulty: 'hard',
    keywords: ['Loading State', 'Error State', 'Empty State'],
    question:
      'Một lập trình viên viết lớp trạng thái UI dạng "Boolean Soup" như đoạn mã dưới đây. Khi gọi API thất bại ngay lần đầu tải màn hình, lỗi hiển thị tinh vi nào rất dễ xảy ra nếu lập trình viên quên đặt lại cờ hoặc kiểm tra sai thứ tự điều kiện if?',
    codeSnippet: `data class SearchUiState(
    val isLoading: Boolean = false,
    val errorMessage: String? = null,
    val items: List<Product> = emptyList()
)
// Trong UI:
if (state.items.isEmpty()) ShowEmptyState()
if (state.isLoading) ShowLoading()
if (state.errorMessage != null) ShowError(state.errorMessage)`,
    options: [
      'Trình biên dịch Kotlin tự động chặn biên dịch vì data class không được phép chứa thuộc tính kiểu List.',
      'Ứng dụng tự động gọi lại API vô hạn lần mỗi giây cho đến khi biến items có ít nhất một phần tử.',
      'Vì các nhánh độc lập và items đang rỗng khi khởi tạo hoặc khi lỗi, màn hình có thể hiển thị chồng chéo đồng thời Empty State cùng với Loading State hoặc Error State (trạng thái mâu thuẫn).',
      'Thuộc tính errorMessage sẽ tự động biến mất khỏi bộ nhớ trước khi UI kịp đọc vì kiểu String? không lưu được trong data class.',
    ],
    correctIndex: 2,
    explanation:
      'Trong đoạn mã trên, ba lệnh if độc lập cùng đánh giá: ngay lúc mới mở màn hình (isLoading = true, items = emptyList()) cả ShowEmptyState() lẫn ShowLoading() đều chạy chồng lên nhau; và khi gọi mạng thất bại (errorMessage != null, items = emptyList()) cả Empty State lẫn Error State lại cùng xuất hiện. Đó chính là lý do phải dùng cấu trúc nhánh loại trừ chặt (when với sealed interface) hoặc xác định ưu tiên/điều kiện chặt chẽ để không bao giờ hiện Empty State khi đang Loading hoặc đang Error.',
    theory:
      'Thiết kế trạng thái bằng nhiều cờ Boolean rời rạc ("Boolean Soup") dễ sinh tổ hợp trạng thái bất hợp lệ (như hiện đồng thời Empty và Loading/Error); nên dùng State Machine hoặc sealed type loại trừ lẫn nhau.',
    examTip:
      'Kiểm tra bẫy kinh điển: items.isEmpty() khi đang Loading hoặc khi gặp Error KHÔNG PHẢI là Empty State!',
  },
];
