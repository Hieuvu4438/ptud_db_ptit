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
      'UX tập trung vào cảm nhận tổng thể, tính hữu ích và sự thuận tiện trong toàn hành trình, còn UI tập trung vào hình ảnh trực quan và thành phần tương tác.',
      'UX là giai đoạn thiết kế wireframe và bản mẫu tương tác bằng Figma, còn UI là giai đoạn lập trình giao diện thực tế bằng XML hoặc Jetpack Compose.',
      'UX chủ yếu đánh giá mức độ thẩm mỹ về màu sắc, kiểu chữ và hiệu ứng chuyển động, còn UI chịu trách nhiệm xây dựng kiến trúc thông tin và luồng nghiệp vụ.',
      'UX chỉ bắt đầu sau khi ứng dụng đã phát hành qua khảo sát phản hồi thực tế, còn UI hoàn thiện trước khi tiến hành nghiên cứu nhu cầu người dùng.',
    ],
    correctIndex: 0,
    hint: 'Hãy phân biệt giữa "cách sản phẩm vận hành và tạo cảm giác sử dụng" với "bề mặt hiển thị mà mắt người dùng nhìn và tay chạm vào".',
    explanation:
      'UX (trải nghiệm người dùng) bao quát toàn bộ hành trình tương tác để đạt mục tiêu: kiến trúc thông tin, luồng thao tác, tốc độ phản hồi và sự hài lòng — bắt đầu ngay từ nghiên cứu người dùng trước cả khi vẽ giao diện. UI (giao diện người dùng) là lớp hiển thị trực quan gồm màu sắc, kiểu chữ, biểu tượng, khoảng cách và nút bấm giúp hiện thực hóa trải nghiệm đó. Cả hai đều thuộc giai đoạn thiết kế và bổ trợ chặt chẽ cho nhau trước khi lập trình.',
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
      'Sơ đồ phân cấp cấu trúc các danh mục nội dung và cách tổ chức thanh điều hướng toàn cục (Information Architecture) trên tất cả màn hình.',
      'Bản đặc tả chi tiết hệ thống thành phần trực quan gồm bảng màu, kiểu chữ, khoảng cách lưới và trạng thái nút bấm dùng chung trong sản phẩm.',
      'Biểu đồ tuần tự mô tả các lời gọi REST API, mã trạng thái HTTP và luồng đồng bộ dữ liệu giữa ứng dụng di động với máy chủ backend.',
      'Chuỗi các bước hành động và điểm rẽ nhánh quyết định mà người dùng thực hiện từ lúc bắt đầu đến khi hoàn thành một mục tiêu cụ thể.',
    ],
    correctIndex: 3,
    hint: 'Tập trung vào hai từ "User" (người dùng) và "Flow" (dòng chảy các bước đi cùng điều kiện rẽ nhánh để đạt một tác vụ).',
    explanation:
      'User Flow (luồng người dùng) biểu diễn trực quan con đường người dùng đi qua trong ứng dụng (ví dụ: tìm kiếm -> xem chi tiết -> thêm giỏ hàng -> thanh toán) kèm các điểm rẽ nhánh điều kiện (chưa đăng nhập, mã giảm giá hết hạn). Nhờ đó nhóm thiết kế và lập trình phát hiện sớm các bước rườm rà hay ngõ cụt. Sơ đồ phân cấp nội dung là Information Architecture, đặc tả màu sắc/kiểu chữ là Design System, còn biểu đồ gọi API là Sequence Diagram.',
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
      'Định nghĩa đầy đủ bộ Design Token gồm mã màu, thang kích thước chữ, độ bóng và hiệu ứng chuyển cảnh đạt chuẩn phát hành cuối cùng.',
      'Minh họa trực tiếp liên kết điều hướng giữa từng màn hình cụ thể kèm bố cục sơ bộ và thành phần kích hoạt chuyển trang.',
      'Mô tả chi tiết lược đồ bảng cơ sở dữ liệu cục bộ và hợp đồng dữ liệu JSON giữa từng màn hình ứng dụng với các dịch vụ backend.',
      'Cung cấp báo cáo định lượng về tỷ lệ rời bỏ và bản đồ nhiệt thao tác chạm thực tế của người dùng trên từng màn hình sau phát hành.',
    ],
    correctIndex: 1,
    hint: 'Hãy để ý tên gọi ghép "Wireframe + Flow": nó gắn từng bước trong luồng với chính hình dáng các màn hình và nút bấm kích hoạt.',
    explanation:
      'Trong khi User Flow thường chỉ biểu diễn bằng các khối hành động và hình thoi quyết định trừu tượng, Screen Flow (hay Wireflow) đặt các bản vẽ màn hình cụ thể (wireframe) vào sơ đồ và nối mũi tên từ đúng nút bấm/thao tác kích hoạt sang màn hình đích. Nhờ vậy lập trình viên xây dựng biểu đồ điều hướng chính xác và không bỏ sót màn hình trung gian. Design Token thuộc UI Kit/Design System, còn báo cáo tỷ lệ rời bỏ thuộc công cụ phân tích sau phát hành.',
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
      'Vì dp tự động co giãn tỷ lệ thuận theo chiều rộng màn hình, giúp nút bấm luôn chiếm đúng phần trăm chiều ngang.',
      'Vì đơn vị dp tự động nhân thêm hệ số phóng đại theo cài đặt cỡ chữ hệ thống (Font Size) của người dùng nhằm hỗ trợ khả năng tiếp cận.',
      'Vì dp giúp thành phần giao diện giữ kích thước vật lý tương đương trên các màn hình có mật độ điểm ảnh (dpi) khác nhau.',
      'Vì đơn vị dp giúp khung hình kết xuất ổn định hơn bằng cách bỏ qua bước nội suy tọa độ điểm ảnh khi giao diện xoay ngang hoặc co giãn.',
    ],
    correctIndex: 2,
    hint: 'Tên đầy đủ của dp là "density-independent pixel" — hãy nghĩ điều gì xảy ra với một nút 100px trên màn hình 160dpi so với 480dpi.',
    explanation:
      'Một nút rộng 100px sẽ khá lớn trên màn hình mdpi (160dpi) nhưng nhỏ xíu khó bấm trên màn hình xxhdpi/xxxhdpi (480–640dpi). Đơn vị dp được hệ điều hành quy đổi sang số pixel vật lý tương ứng theo mật độ màn hình (px = dp * dpi / 160), giữ kích thước vật lý đồng đều trên mọi thiết bị. Co giãn theo cỡ chữ người dùng là đặc tính của sp chứ không phải dp, còn chia tỷ lệ theo chiều rộng là cơ chế của weight/ConstraintLayout.',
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
      'Vì đơn vị sp tự động thu nhỏ cỡ chữ khi chiều rộng màn hình hẹp lại để văn bản luôn nằm gọn trên một dòng duy nhất không bị tràn.',
      'Vì đơn vị sp chỉ quy đổi theo tỷ lệ màn hình dọc và ngang nên giúp giữ nguyên độ dài đoạn văn bản khi xoay máy tính bảng sang ngang.',
      'Vì đơn vị sp cải thiện chất lượng khử răng cưa cho phông chữ tiếng Việt có dấu trên màn hình mật độ điểm ảnh cao so với đơn vị dp.',
      'Vì sp vừa độc lập mật độ màn hình như dp, vừa tự co giãn theo tùy chọn cỡ chữ hệ thống (Font Size) của người dùng.',
    ],
    correctIndex: 3,
    hint: 'Chữ "s" trong sp đại diện cho "scale" — ngoài mật độ điểm ảnh giống dp, hệ số phóng đại nào trong Cài đặt điện thoại tác động lên cỡ chữ?',
    explanation:
      'Đơn vị sp (scale-independent pixel) kế thừa khả năng chuẩn hóa mật độ màn hình của dp nhưng nhân thêm hệ số Font Scale mà người dùng thiết lập trong phần Cài đặt hệ thống (rất cần thiết cho người lớn tuổi hoặc thị lực kém). Nếu dùng dp cho văn bản, cỡ chữ sẽ cố định bất chấp mong muốn phóng to của người dùng, vi phạm Accessibility. Đơn vị sp không tự ép chữ về một dòng và cũng không liên quan đến thuật toán khử răng cưa phông chữ.',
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
      'Tạm dừng toàn bộ luồng nền không liên quan để dồn băng thông mạng cho yêu cầu API hiện tại hoàn tất nhanh hơn trên mạng yếu.',
      'Cung cấp phản hồi tức thời cho người dùng biết hệ thống đang xử lý, giảm cảm giác chờ đợi và ngăn thao tác chạm lặp do tưởng ứng dụng bị treo.',
      'Tự động lưu tạm trạng thái màn hình hiện tại xuống bộ nhớ cục bộ nhằm đảm bảo không mất dữ liệu nếu máy chủ trả về lỗi timeout.',
      'Đóng băng hoàn toàn các bộ lắng nghe sự kiện hệ thống để ngăn người dùng nhấn nút quay lại (Back) trong lúc chờ phản hồi dữ liệu.',
    ],
    correctIndex: 1,
    hint: 'Hãy nghĩ đến nguyên tắc UX "Visibility of System Status": người dùng sẽ phản ứng thế nào nếu bấm nút mà màn hình đứng yên không có phản hồi?',
    explanation:
      'Khi thiếu Loading State, màn hình bất động khiến người dùng không biết thao tác đã được ghi nhận hay ứng dụng bị đơ, dẫn tới tâm lý khó chịu hoặc chạm liên tiếp nhiều lần (gây gửi trùng yêu cầu). Loading State đảm bảo tính minh bạch trạng thái hệ thống và cải thiện tốc độ cảm nhận (perceived performance). Hiển thị giao diện chờ không làm tăng tốc độ mạng vật lý, không tự lưu đệm dữ liệu và không nên chặn cứng nút quay lại trừ thao tác đặc biệt.',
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
      'Hiển thị thông điệp ngắn gọn, dễ hiểu bằng ngôn ngữ tự nhiên kèm nút hành động khắc phục cụ thể như "Thử lại" (Retry).',
      'Hiển thị mã lỗi HTTP và thông điệp ngoại lệ kỹ thuật đầy đủ như UnknownHostException để người dùng nắm chính xác nguyên nhân kết nối.',
      'Giữ nguyên khung Skeleton Shimmer hoặc vòng tròn Loading chạy liên tục ở chế độ chờ ngầm cho đến khi thiết bị tự khôi phục mạng.',
      'Hiển thị nhanh một thông báo Toast tự tắt sau hai giây rồi chuyển sang giao diện danh sách trống nhằm giữ bố cục màn hình tối giản.',
    ],
    correctIndex: 0,
    hint: 'Một trạng thái lỗi tốt cần trả lời hai câu hỏi cho người dùng phổ thông: "Chuyện gì vừa xảy ra?" và "Tôi có thể làm gì tiếp theo?"',
    explanation:
      'Một Error State đạt chuẩn UX cần giải thích sự cố bằng ngôn ngữ tự nhiên thân thiện (tránh phơi bày chuỗi ngoại lệ thô như UnknownHostException gây hoang mang cho người dùng cuối) và cung cấp lối thoát hành động được ngay như nút "Thử lại" (Retry). Quay Loading vô hạn khiến người dùng tưởng ứng dụng bị treo, còn hiện Toast rồi để danh sách trống dễ làm người dùng hiểu nhầm rằng không có khóa học nào thay vì lỗi mạng.',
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
      'Để tự động chèn sẵn một bộ dữ liệu mẫu cố định vào cơ sở dữ liệu sản phẩm giúp danh sách luôn có nội dung ngay từ lần mở đầu tiên.',
      'Để ẩn thanh điều hướng và thanh công cụ, buộc người dùng hoàn tất hướng dẫn khởi đầu trước khi dùng ứng dụng.',
      'Để giảm tải bộ nhớ kết xuất của RecyclerView hoặc LazyColumn bằng cách thay thế danh sách bằng một hình ảnh tĩnh có dung lượng nhỏ hơn.',
      'Để xác nhận ứng dụng hoạt động bình thường (không phải lỗi tải) và hướng dẫn người dùng thực hiện hành động đầu tiên qua nút CTA.',
    ],
    correctIndex: 3,
    hint: 'Khi mở một ứng dụng lần đầu và thấy màn hình trắng trơn, người dùng sẽ phân vân điều gì và làm sao dẫn dắt họ tạo ghi chú đầu tiên?',
    explanation:
      'Một màn hình trắng trơn không có chỉ dẫn dễ khiến người dùng mới hiểu nhầm ứng dụng bị lỗi hiển thị hoặc đang tải dở. Empty State được thiết kế tốt (minh họa nhẹ, thông điệp rõ ràng và nút CTA "Tạo ghi chú đầu tiên") vừa trấn an rằng ứng dụng hoạt động bình thường vừa dẫn dắt người dùng bắt đầu tương tác ngay. Nó không nhằm mục đích chèn dữ liệu giả vào cơ sở dữ liệu sản phẩm, không khóa thanh điều hướng và cũng không phải kỹ thuật tối ưu RAM.',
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
      'Tối thiểu 32 × 32 dp trên Android (Material Design) và 32 × 32 pt trên iOS (Human Interface Guidelines) để cân bằng mật độ thông tin.',
      'Tối thiểu 24 × 24 dp trên Android và 24 × 24 pt trên iOS, tương ứng đúng kích thước tiêu chuẩn của biểu tượng vector trên thanh công cụ.',
      'Tối thiểu 48 × 48 dp trên Android (Material Design) và 44 × 44 pt trên iOS (Human Interface Guidelines).',
      'Tối thiểu 64 × 64 dp trên Android và 60 × 60 pt trên iOS nhằm đảm bảo ngón cái thao tác chính xác ngay cả khi đang di chuyển.',
    ],
    correctIndex: 2,
    hint: 'Đầu ngón tay người trưởng thành rộng khoảng 9–10 mm; hãy phân biệt kích thước hình vẽ icon (thường 24dp) với kích thước vùng nhận chạm bao quanh nó.',
    explanation:
      'Đầu ngón tay người trưởng thành rộng khoảng 9–10 mm, tương đương khoảng 44–48 đơn vị độc lập mật độ. Vì vậy Google Material Design quy định vùng chạm tối thiểu 48 × 48 dp và Apple HIG quy định 44 × 44 pt (biểu tượng nhìn thấy có thể là 24 × 24 dp nhưng vùng nhận chạm phải mở rộng bằng padding cho đủ 48 × 48 dp). Vùng chạm 24dp hay 32dp quá nhỏ dễ bấm trượt, còn 64dp lại quá lớn làm lãng phí không gian hiển thị.',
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
      'Khóa ứng dụng theo một tỷ lệ khung hình chuẩn duy nhất để hình ảnh và vị trí các nút bấm trông giống hệt nhau trên cả điện thoại lẫn máy tính bảng.',
      'Điều chỉnh linh hoạt cấu trúc bố cục, thành phần điều hướng và mật độ thông tin phù hợp với nhiều kích thước màn hình, hướng xoay và dạng thiết bị.',
      'Tự động thay đổi bảng màu chủ đạo (Dynamic Color) theo hình nền hệ thống và chuyển chế độ sáng/tối dựa trên cảm biến ánh sáng xung quanh.',
      'Giữ nguyên cấu trúc bố cục một cột của điện thoại và chỉ phóng to đồng đều cỡ chữ, nút bấm tỷ lệ thuận với độ phân giải của màn hình lớn.',
    ],
    correctIndex: 1,
    hint: 'Khi mở một ứng dụng trên máy tính bảng hoặc màn hình gập, chỉ phóng to giao diện điện thoại có tận dụng tốt không gian rộng hay không?',
    explanation:
      'Hệ sinh thái di động rất đa dạng từ điện thoại nhỏ, màn hình gập, máy tính bảng đến chế độ chia đôi cửa sổ. Adaptive UI hướng tới việc tái cấu trúc bố cục, đổi thành phần điều hướng và điều chỉnh mật độ thông tin hợp lý (ví dụ chuyển danh sách 1 cột sang 2 khung List-Detail hoặc đổi Bottom Bar sang Navigation Rail). Khóa tỷ lệ khung hình hay chỉ phóng to bố cục 1 cột đều gây lãng phí không gian lớn, còn đổi màu theo hình nền thuộc chủ đề Theming (Material You).',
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
      'Sử dụng Navigation Drawer ẩn sau biểu tượng menu ở góc trên bên trái để tiết kiệm tối đa không gian hiển thị dọc cho nội dung chính.',
      'Sử dụng thanh Top Tabs cuộn ngang đặt ngay dưới thanh trạng thái phía trên cùng để đồng nhất bố cục với trải nghiệm duyệt web.',
      'Đặt danh sách 3–5 nút điều hướng cố định vào thanh Top App Bar ở cạnh trên cùng giúp người dùng nhìn thấy ngay theo thứ tự đọc từ trên xuống.',
      'Sử dụng Bottom Navigation Bar (Tab Bar cạnh dưới) vì nằm trọn trong vùng với tự nhiên của ngón cái và luôn hiện rõ các mục chính.',
    ],
    correctIndex: 3,
    hint: 'Hãy thử cầm điện thoại bằng một tay: vùng cạnh dưới hay góc trên màn hình dễ chạm ngón cái nhất mà không phải rướn tay?',
    explanation:
      'Khi cầm điện thoại bằng một tay, khu vực cạnh dưới màn hình là vùng ngón cái chạm tới tự nhiên nhất (Natural Thumb Zone), trong khi cạnh trên và góc trên bên trái thuộc vùng khó với (Stretch Zone). Bottom Navigation Bar với 3–5 đích đến ngang hàng giúp chuyển phân hệ tức thì chỉ bằng một chạm và luôn hiển thị rõ vị trí hiện tại. Navigation Drawer hợp hơn khi có nhiều mục (>5) hoặc mục thứ cấp ít dùng, còn Top Tabs phù hợp chuyển nhóm con trong cùng một màn hình.',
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
      'Responsive UI co giãn mượt kích thước và khoảng cách trong cùng bố cục, còn Adaptive UI thay đổi cả cấu trúc bố cục và điều hướng tại các ngưỡng kích thước phù hợp.',
      'Responsive UI áp dụng các ngưỡng kích thước cố định để nạp tệp layout khác nhau, còn Adaptive UI chỉ co giãn phần tử theo tỷ lệ phần trăm liên tục.',
      'Responsive UI tập trung tối ưu trải nghiệm cho màn hình xoay dọc trên điện thoại, còn Adaptive UI chỉ kích hoạt khi chạy trên máy tính bảng xoay ngang.',
      'Responsive UI được xây dựng bằng hệ thống lưới động trên nền tảng web, còn Adaptive UI là thuật ngữ chỉ cơ chế chuyển đổi giao diện giữa Android và iOS.',
    ],
    correctIndex: 0,
    hint: 'Phân biệt hai mức độ: co giãn mượt các phần tử bên trong cùng một khung bố cục so với việc hoán đổi hẳn kiến trúc bố cục và thanh điều hướng.',
    explanation:
      'Responsive UI điều chỉnh kích thước, lề và độ rộng phần tử một cách liên tục (fluid) trong cùng một khung bố cục theo không gian khả dụng. Adaptive UI tiến xa hơn bằng cách thay đổi hẳn cấu trúc bố cục và thành phần điều hướng tại các ngưỡng kích thước (breakpoint), như đổi 1 cột sang 2 khung List-Detail hoặc chuyển Bottom Bar sang Navigation Rail. Hai khái niệm này không chia theo hướng dọc/ngang hay theo hệ điều hành mà thường được kết hợp cùng nhau.',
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
      'Navigation Rail ở cạnh bên (Compact) -> Bottom Navigation Bar (Medium) -> Modal Navigation Drawer ẩn sau nút menu (Expanded).',
      'Bottom Navigation Bar (Compact) -> Top Tabs ngang toàn chiều rộng (Medium) -> Modal Navigation Drawer mở khi vuốt cạnh trái (Expanded).',
      'Bottom Navigation Bar (Compact) -> Navigation Rail ở cạnh bên (Medium) -> Permanent Navigation Drawer hoặc Rail mở rộng (Expanded).',
      'Modal Navigation Drawer (Compact) -> Bottom Navigation Bar kéo giãn toàn màn hình (Medium) -> Navigation Rail thu gọn (Expanded).',
    ],
    correctIndex: 2,
    hint: 'Khi bề ngang màn hình càng rộng, thanh điều hướng nên chuyển từ cạnh dưới lên cạnh bên và mở rộng dần từ dạng gọn (Rail) sang dạng đầy đủ (Drawer).',
    explanation:
      'Ở mức Compact (< 600dp, điện thoại dọc), Bottom Navigation Bar ở cạnh dưới tối ưu cho ngón cái. Khi lên Medium (600–839dp, tablet nhỏ hoặc máy gập mở ra), kéo dài Bottom Bar sẽ gây thừa khoảng trống nên chuyển sang Navigation Rail mảnh ở cạnh bên. Ở mức Expanded (>= 840dp, tablet ngang/desktop), chiều rộng đủ lớn để hiển thị cố định Permanent Navigation Drawer hoặc Rail mở rộng kèm nhãn chữ rõ ràng thay vì ẩn trong Modal Drawer.',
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
      'Hệ thống nạp res/layout/activity_news.xml vì thiết bị đang ở hướng dọc nên bỏ qua thư mục hậu tố kích thước.',
      'Hệ thống nạp res/layout-sw600dp/activity_news.xml vì cạnh nhỏ nhất của thiết bị (720dp) thỏa mãn điều kiện >= 600dp (smallest width).',
      'Hệ thống nạp res/layout-land/activity_news.xml vì chiều rộng 720dp vượt ngưỡng điện thoại tiêu chuẩn nên Android ưu tiên coi như chế độ ngang.',
      'Hệ thống báo lỗi xung đột tài nguyên khi khởi chạy vì cả hai thư mục layout/ và layout-sw600dp/ đều hợp lệ mà không có hậu tố -port tường minh.',
    ],
    correctIndex: 1,
    hint: 'Kiểm tra ý nghĩa của bộ định danh sw600dp (smallest width) và xem thiết bị đang cầm dọc có khớp với hậu tố -land hay không.',
    explanation:
      'Bộ định danh sw600dp (smallest width >= 600dp) dựa trên cạnh ngắn nhất trong hai chiều của thiết bị và không thay đổi khi xoay dọc hay ngang. Với máy tính bảng có cạnh nhỏ nhất 720dp (>= 600dp) đang ở hướng dọc, thư mục -land không khớp nên Android chọn bộ định danh đặc thù khớp nhất là res/layout-sw600dp/activity_news.xml mà không gây xung đột với thư mục mặc định layout/.',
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
      'Vì Skeleton Screen cho phép trình kết xuất tải trước một phần văn bản và hình ảnh độ phân giải thấp song song với yêu cầu API chính.',
      'Vì vòng tròn xoay tiêu tốn nhiều chu kỳ GPU hơn do hoạt ảnh quay 60fps, trong khi Skeleton Screen chỉ là hình tĩnh không dùng hoạt ảnh.',
      'Vì Skeleton Screen tự động chặn thao tác cuộn và chạm trên toàn màn hình, tránh phát sinh lỗi giao diện trong lúc dữ liệu chưa về.',
      'Vì Skeleton Screen gợi mở trước khung bố cục, giảm nhảy bố cục đột ngột và làm người dùng thấy thời gian tải ngắn hơn.',
    ],
    correctIndex: 3,
    hint: 'Hãy so sánh cảm giác chờ đợi của mắt người dùng khi nhìn vào một vòng tròn trống rỗng so với khung hình ảnh/dòng chữ sắp hiện ra.',
    explanation:
      'Skeleton Screen (khung xương giả lập ảnh, tiêu đề kèm hiệu ứng shimmer) tạo cảm giác nội dung đang dần hình thành, giảm hiện tượng nhảy bố cục (layout shift) khi dữ liệu thật thay thế và làm rút ngắn thời gian chờ cảm nhận (perceived wait time). Thực tế Skeleton vẫn là khung giả chưa chứa dữ liệu thật, hiệu ứng shimmer vẫn là hoạt ảnh trên GPU, và nó cũng không phải cơ chế khóa chạm toàn màn hình.',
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
      'Đảm bảo tính loại trừ lẫn nhau tại thời điểm biên dịch: màn hình chỉ ở đúng một trạng thái duy nhất và biểu thức when bắt buộc xử lý đủ mọi nhánh.',
      'Tự động lưu giữ trạng thái giao diện qua các sự kiện thay đổi cấu hình (như xoay màn hình) mà không cần ViewModel hay rememberSaveable.',
      'Cho phép màn hình kết hợp hiển thị đồng thời cả trạng thái Loading và Empty nhằm rút gọn số lượng hàm Composable cần viết trong tầng UI.',
      'Tự động chuyển đổi dữ liệu JSON từ tầng mạng thành các nhánh Success hoặc Error mà không cần viết khối xử lý ngoại lệ ở tầng Repository.',
    ],
    correctIndex: 0,
    hint: 'Hãy nghĩ đến đặc tính tập con đóng (closed hierarchy) của sealed interface trong Kotlin khi kết hợp với biểu thức when.',
    explanation:
      'Mô hình hóa UI state bằng sealed interface đảm bảo tính loại trừ lẫn nhau tại thời điểm biên dịch: màn hình chỉ có thể ở đúng một trong bốn trạng thái (Loading, Empty, Error hoặc Success), ngăn chặn hoàn toàn trạng thái mâu thuẫn như vừa hiện Loading vừa hiện Empty. Đồng thời, biểu thức when buộc lập trình viên xử lý đầy đủ mọi nhánh (exhaustive check). Sealed interface không thay thế ViewModel để giữ state khi xoay máy và cũng không tự parse JSON.',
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
      'Cả hai tình huống nên dùng chung một màn hình trống tối giản gồm biểu tượng và dòng "Chưa có dữ liệu" để đảm bảo tính đồng nhất toàn ứng dụng.',
      'Tình huống (1) chỉ nên báo danh sách trống không kèm nút hành động, còn tình huống (2) nên tự động xóa từ khóa vừa gõ và tải lại toàn bộ sản phẩm.',
      'Tình huống (1) giải thích giá trị tính năng kèm CTA khám phá/lưu sản phẩm; tình huống (2) xác nhận không khớp từ khóa và gợi ý xóa bộ lọc, sửa chính tả hoặc danh mục phổ biến.',
      'Tình huống (1) nên hiển thị hộp thoại yêu cầu người dùng đăng nhập lại, còn tình huống (2) nên chuyển hướng ngay về trang chủ để duyệt lại từ đầu.',
    ],
    correctIndex: 2,
    hint: 'So sánh tâm lý và ý định của người dùng ở hai ngữ cảnh: một bên mới bắt đầu chưa lưu gì, một bên đang chủ động tìm kiếm một món cụ thể.',
    explanation:
      'Empty State cần cá nhân hóa theo nguyên nhân rỗng dữ liệu thay vì dùng chung một thông báo chung chung. Ở tình huống (1) (First-time Empty State), cần giải thích lợi ích tính năng và mời gọi bằng CTA "Khám phá sản phẩm". Ở tình huống (2) (Zero Search Results), người dùng có mục đích rõ ràng nên cần xác nhận không tìm thấy kết quả khớp từ khóa kèm gợi ý sửa chính tả, xóa bộ lọc hoặc danh mục liên quan thay vì tự ý xóa từ khóa hay đẩy về trang chủ.',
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
      'Thay thế toàn bộ danh sách 20 bài viết bằng màn hình Full-screen Error có nút "Thử lại" để người dùng nhận biết rõ không thể làm mới dữ liệu.',
      'Giữ nguyên 20 bài viết hiện có để đọc tiếp, đồng thời hiện Snackbar hoặc banner không chặn báo lỗi cập nhật kèm nút "Thử lại".',
      'Hiển thị hộp thoại chặn giữa màn hình (Blocking Alert Dialog) yêu cầu người dùng nhấn xác nhận mất mạng trước khi được phép cuộn đọc tiếp.',
      'Tắt vòng quay làm mới trong im lặng (silent fail) mà không báo lỗi nào để tránh gián đoạn mạch đọc hiện tại.',
    ],
    correctIndex: 1,
    hint: 'Người dùng đang có sẵn 20 bài viết hợp lệ trên màn hình — có nên xóa sạch nội dung đang đọc hay chặn cứng thao tác chỉ vì lỗi làm mới không?',
    explanation:
      'Nguyên tắc vàng của Error State là bảo toàn nội dung hợp lệ người dùng đang có: Full-screen Error chỉ dành cho lỗi tải ban đầu khi chưa có dữ liệu nào. Khi đã có 20 bài viết trên màn hình, việc xóa sạch danh sách hay bật hộp thoại chặn đều làm đứt mạch đọc; ngược lại, im lặng bỏ qua (silent fail) khiến người dùng không biết dữ liệu chưa được cập nhật. Cách tối ưu là giữ nguyên danh sách và hiện Snackbar hoặc inline banner nhẹ kèm nút "Thử lại".',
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
      'Vì thành phần Icon đặt trong Row tự động kế thừa nhãn văn bản của Text đứng liền sau nên truyền chuỗi vào contentDescription sẽ gây lỗi biên dịch.',
      'Vì thuộc tính contentDescription chỉ được Compose dùng làm chuỗi hiển thị tooltip khi nhấn giữ biểu tượng nên chỉ cần gán cho nút IconButton.',
      'Vì đặt contentDescription = null giúp trình đọc màn hình TalkBack tự nhận diện tên tài nguyên biểu tượng mặc định thay vì phải khai báo thủ công.',
      'Vì nút chỉ có biểu tượng cần mô tả hành động cho trình đọc màn hình, còn biểu tượng trang trí đi kèm chữ "Yêu thích" đã đủ ngữ nghĩa nên đặt null để tránh đọc lặp.',
    ],
    correctIndex: 3,
    hint: 'Hãy hình dung trải nghiệm của người khiếm thị khi trình đọc màn hình TalkBack quét qua hai thành phần này lần lượt.',
    explanation:
      'Trình đọc màn hình (TalkBack/VoiceOver) dựa vào contentDescription để đọc tên và hành động của biểu tượng cho người khiếm thị. Nút chỉ chứa icon giỏ hàng bắt buộc phải có mô tả hành động ("Mở giỏ hàng"). Ngược lại, biểu tượng ngôi sao chỉ mang tính minh họa đi kèm ngay cạnh văn bản "Yêu thích" đã đủ rõ nghĩa nên đặt contentDescription = null để TalkBack bỏ qua, tránh đọc lặp gây nhiễu. Truyền chuỗi vào Icon trong Row hoàn toàn không gây lỗi biên dịch và null cũng không làm TalkBack đọc tên tài nguyên mặc định.',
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
      'Đảm bảo tương phản văn bản thường tối thiểu 4.5:1 (3:1 cho chữ lớn/viền UI) và không chỉ dùng màu đỏ mà kèm biểu tượng cùng dòng giải thích lỗi.',
      'Đảm bảo tỷ lệ tương phản văn bản thường tối thiểu 3:1 và chỉ cần tô đỏ đường viền ô nhập liệu vì màu đỏ là quy ước cảnh báo phổ quát trên thiết bị di động.',
      'Đảm bảo tỷ lệ tương phản tối thiểu 2.5:1 cho thông điệp lỗi chữ nhỏ và hiển thị cảnh báo qua Toast tự ẩn sau 3 giây để không làm đổi chiều cao biểu mẫu.',
      'Giữ nguyên màu viền mặc định để gọn giao diện, chỉ đổi chuỗi gợi ý (placeholder) bên trong ô nhập sang câu báo lỗi khi bấm Gửi.',
    ],
    correctIndex: 0,
    hint: 'Nhớ hai yêu cầu cốt lõi của WCAG AA: ngưỡng tương phản màu chuẩn cho chữ thường/chữ lớn và nguyên tắc hỗ trợ người mù màu (Use of Color).',
    explanation:
      'Chuẩn WCAG 2.1 mức AA quy định độ tương phản tối thiểu 4.5:1 cho văn bản thường (và 3:1 cho văn bản lớn hoặc thành phần giao diện/viền). Đồng thời nguyên tắc "Use of Color" cấm chỉ dựa vào duy nhất màu sắc để báo lỗi vì người mù màu đỏ–xanh lá hoặc dùng máy dưới nắng gắt sẽ không nhận ra; cần kết hợp biểu tượng cảnh báo cùng văn bản giải thích cố định dưới trường sai (không dùng Toast tự ẩn hay thay placeholder khiến người dùng mất ngữ cảnh).',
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
      'Giữ nguyên bàn phím chữ mặc định cho mọi ô nhập liệu để giao diện bàn phím không thay đổi đột ngột, và chỉ kiểm tra tính hợp lệ một lần sau khi bấm Gửi.',
      'Hiển thị đầy đủ tất cả các trường tùy chọn lẫn bắt buộc ngay trên màn hình đầu tiên để người dùng biết trước toàn bộ thông tin cần chuẩn bị từ đầu.',
      'Tối giản trường bắt buộc, mở đúng bàn phím theo ngữ cảnh (số/email), hỗ trợ autofill và báo lỗi inline ngay dưới trường sai.',
      'Khi phát hiện một trường sai định dạng, tự động xóa trống toàn bộ biểu mẫu và đưa con trỏ về ô đầu tiên để người dùng nhập lại từ đầu tránh sót lỗi.',
    ],
    correctIndex: 2,
    hint: 'Nhập liệu trên màn hình cảm ứng nhỏ rất tốn thao tác — giải pháp nào giảm ma sát gõ phím và giúp người dùng sửa sai nhanh nhất?',
    explanation:
      'Để giảm tỷ lệ bỏ dở biểu mẫu trên di động, cần giảm tối đa ma sát nhập liệu: lược bỏ trường không cần thiết, mở đúng loại bàn phím theo kiểu dữ liệu (số cho OTP/SĐT, email có ký tự @), hỗ trợ autofill và hiển thị lỗi inline ngay dưới trường bị sai trong khi vẫn giữ nguyên dữ liệu hợp lệ ở các trường khác. Giữ một loại bàn phím duy nhất làm chậm thao tác, dồn quá nhiều trường gây choáng ngợp, còn xóa sạch biểu mẫu khi lỗi là sai lầm UX nghiêm trọng.',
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
      'Do hệ điều hành Android tự động ẩn các nút bấm cố định sát đáy khi bàn phím ảo bật ở hướng ngang; cách khắc phục là khóa cứng màn hình ở chế độ dọc.',
      'Do chiều cao ở Landscape cộng bàn phím ảo quá hẹp mà bố cục không cuộn được; cần bọc ScrollView/verticalScroll, xử lý imePadding hoặc gọn bố cục ngang.',
      'Do màn hình sử dụng đơn vị dp thay vì sp cho kích thước logo và nút bấm nên không tự thu nhỏ khi chiều cao cửa sổ giảm xuống lúc xoay ngang.',
      'Do bàn phím ảo ở chế độ Landscape chạy ở lớp phủ độc lập không tương thích với nút đáy; cần chuyển toàn bộ nút "Đăng nhập" lên thanh Top App Bar.',
    ],
    correctIndex: 1,
    hint: 'Hãy tính chiều cao còn lại của điện thoại khi xoay ngang rồi trừ đi phần diện tích bàn phím ảo chiếm dụng.',
    explanation:
      'Khi xoay ngang điện thoại, chiều cao màn hình giảm mạnh (chỉ khoảng 360–410dp), và khi bàn phím mềm bật lên, vùng hiển thị còn lại rất hẹp. Nếu bố cục đặt cố định không cho cuộn và giữ nguyên logo cao lớn, các ô nhập và nút bên dưới sẽ bị đẩy khuất khỏi khung nhìn. Giải pháp chuẩn là bọc nội dung trong vùng cuộn dọc (ScrollView/verticalScroll), xử lý khoảng đệm bàn phím (adjustResize/imePadding) và tùy chỉnh bố cục ngang gọn gàng thay vì khóa cứng hướng dọc.',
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
      'Dùng wireframe độ trung thực thấp thay vì bản thiết kế hoàn thiện màu sắc ngay từ giai đoạn bàn giao luồng điều hướng.',
      'Biểu diễn mũi tên điều hướng hai chiều cho nút quay lại (Back) trên cùng một sơ đồ thay vì tách mỗi màn hình thành một tệp đặc tả độc lập.',
      'Chỉ minh họa các màn hình chính trên kích thước điện thoại phổ biến mà chưa bổ sung đầy đủ bản vẽ riêng cho mọi độ phân giải máy tính bảng.',
      'Chỉ vẽ luồng lý tưởng (Happy Path) mà bỏ sót các trạng thái và nhánh ngoại lệ như Loading, Error, Empty, hết phiên hay từ chối quyền.',
    ],
    correctIndex: 3,
    hint: 'Trong thực tế dùng điện thoại, điều gì xảy ra khi rớt mạng, chưa có dữ liệu, hết hạn đăng nhập hoặc người dùng bấm "Từ chối" quyền Camera?',
    explanation:
      'Người dùng di động thường xuyên gặp mạng chập chờn, tài khoản mới rỗng dữ liệu, token hết hạn hoặc từ chối cấp quyền. Nếu Screen Flow chỉ vẽ luồng lý tưởng (Happy Path) mà thiếu các nhánh ngoại lệ (Loading, Empty, Error, Offline, Permission Denied, Session Expired), lập trình viên sẽ phải tự đoán cách xử lý dẫn đến thiếu nhất quán hoặc kẹt luồng. Dùng wireframe sớm hay vẽ mũi tên Back trên cùng sơ đồ là thực hành hoàn toàn hợp lệ.',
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
      'Vì LocalConfiguration.current.orientation không kích hoạt recomposition khi người dùng thay đổi kích thước cửa sổ ở chế độ chia đôi màn hình.',
      'Vì Orientation chỉ phản ánh tỷ lệ rộng/cao chứ không phải độ rộng thực: máy gập có thể Portrait nhưng rộng ~700dp, còn cửa sổ chia đôi Landscape lại quá hẹp; cần WindowSizeClass.',
      'Vì các thiết bị màn hình gập luôn cố định trả về trạng thái ORIENTATION_PORTRAIT ngay cả khi xoay ngang để duy trì tương thích ngược cho ứng dụng cũ.',
      'Vì TwoPaneLayout chỉ hoạt động ổn định khi kết hợp với thư mục tài nguyên layout-land truyền thống trong XML và không tương thích với Jetpack Compose.',
    ],
    correctIndex: 1,
    hint: 'Hãy nghĩ đến hai tình huống nghịch lý: một màn hình gần vuông rất rộng (cao nhỉnh hơn rộng) và một cửa sổ chia đôi rất nhỏ nhưng rộng hơn cao.',
    explanation:
      'Orientation chỉ so sánh chiều rộng lớn hơn hay nhỏ hơn chiều cao, hoàn toàn không phản ánh độ rộng thực tế tính bằng dp. Một thiết bị gập khi mở ra có thể gần vuông (Portrait nhưng rộng ~700dp, đủ cho 2 cột), trong khi cửa sổ chia đôi ở chế độ ngang có thể rộng hơn cao (Landscape) nhưng chỉ rộng ~400dp — ép dùng TwoPaneLayout sẽ làm vỡ giao diện. Chuẩn hiện đại quyết định bố cục dựa trên WindowSizeClass (Compact/Medium/Expanded) theo kích thước cửa sổ thực tế.',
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
      'Gọi là Optimistic UI; hợp thao tác tần suất cao, tỷ lệ thành công lớn và dễ hoàn tác (Like, Bookmark), không dùng cho giao dịch nhạy cảm như chuyển tiền.',
      'Gọi là Stale-While-Revalidate; ưu tiên hiển thị dữ liệu cũ từ bộ nhớ đệm trong khi tải ngầm bản mới và áp dụng tốt cho cả màn hình thanh toán.',
      'Gọi là Speculative Prefetching; tự động dự đoán và tải trước dữ liệu của màn hình kế tiếp nhưng vẫn bắt buộc hiện vòng tròn Loading đến khi máy chủ xác nhận.',
      'Gọi là Deferred Commit; gom toàn bộ thao tác chạm của người dùng vào hàng đợi ngoại tuyến và chỉ cập nhật giao diện sau khi nhận đủ phản hồi HTTP 200 từ backend.',
    ],
    correctIndex: 0,
    hint: 'Cập nhật trước với niềm tin rằng yêu cầu sẽ thành công gọi là thái độ "lạc quan" — nhưng liệu bạn có dám áp dụng nó cho giao dịch tài chính không?',
    explanation:
      'Optimistic UI (Giao diện lạc quan) cập nhật trạng thái UI ngay lập tức với giả định request sẽ thành công, mang lại cảm giác phản hồi tức thì mà không cần vòng tròn Loading gây khựng trải nghiệm, kèm cơ chế rollback nếu API lỗi. Nó rất hợp cho thao tác nhẹ, dễ đảo ngược (Like, Bookmark, đánh dấu đã đọc), nhưng tuyệt đối không dùng cho giao dịch nhạy cảm như chuyển tiền hay thanh toán (nơi cần chờ xác nhận chắc chắn từ máy chủ). Các tên gọi còn lại thuộc nhóm kỹ thuật caching/prefetching hoặc cập nhật trì hoãn.',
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
      'Gộp bốn thành phần văn bản con thành một chuỗi duy nhất ở tầng vẽ (Layout/Draw) giúp giảm số lượt đo đạc và rút ngắn thời gian kết xuất trên GPU.',
      'Tự động ẩn các nhãn phụ như giá tiền và trạng thái vận chuyển khỏi cây ngữ nghĩa để TalkBack chỉ đọc tên sản phẩm.',
      'Gom các phần tử con thành một nút ngữ nghĩa duy nhất để TalkBack/VoiceOver chỉ cần vuốt một lần là nghe trọn cả thẻ thay vì từng dòng rời.',
      'Kích hoạt sẵn hành vi nhấn chọn (clickable) kèm hiệu ứng gợn sóng cho toàn bộ thẻ Card mà không cần khai báo tham số onClick hay vùng chạm tối thiểu.',
    ],
    correctIndex: 2,
    hint: 'Từ "semantics" chỉ cây ngữ nghĩa phục vụ trình đọc màn hình (Accessibility), còn "mergeDescendants" có nghĩa là hợp nhất các phần tử con lại với nhau.',
    explanation:
      'Nếu không gom ngữ nghĩa, người dùng khiếm thị bật TalkBack sẽ phải vuốt qua 4 điểm focus riêng lẻ cho chỉ một thẻ sản phẩm. Modifier.semantics(mergeDescendants = true) hợp nhất thông tin của các phần tử con vào một nút ngữ nghĩa duy nhất để Screen Reader đọc liền mạch cả thẻ chỉ trong một lần vuốt. Lưu ý modifier này chỉ tác động lên cây ngữ nghĩa Accessibility, không làm thay đổi tầng vẽ Layout/Draw, không ẩn thông tin con và không tự biến thẻ thành clickable.',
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
      'Vì kiến trúc StateFlow trong ViewModel không thể phát ra cùng một đối tượng Loading hai lần liên tiếp nếu trạng thái trước đó chưa chuyển qua Error hoặc Empty.',
      'Vì phân tách ba trạng thái tải giúp lớp mạng tự động ưu tiên băng thông cho yêu cầu tải trang đầu tiên và hủy bỏ mọi yêu cầu kéo làm mới đang chờ xử lý.',
      'Vì mỗi trạng thái tải bắt buộc phải gắn với một tầng lưu trữ riêng biệt (Room cho tải ban đầu, bộ nhớ RAM cho làm mới và mạng trực tiếp cho tải thêm).',
      'Vì dùng chung Loading toàn màn hình sẽ che mất toàn bộ danh sách đang xem và làm mất vị trí cuộn mỗi khi người dùng kéo làm mới hoặc tải thêm trang.',
    ],
    correctIndex: 3,
    hint: 'Hãy tưởng tượng bạn đang cuộn tới sản phẩm thứ 40 và màn hình bỗng chuyển sang vòng tròn Loading trắng xóa cả trang để tải tiếp trang 3.',
    explanation:
      'Ba ngữ cảnh tải có phạm vi tác động thị giác rất khác nhau: Initial Loading chưa có dữ liệu nên hiển thị Skeleton/Progress toàn trang; Refreshing giữ nguyên danh sách đang đọc kèm chỉ báo quay ở đỉnh; còn Load-More (Append) chỉ hiển thị spinner nhỏ ở chân danh sách. Nếu dùng chung một trạng thái Loading toàn màn hình, mỗi lần kéo làm mới hoặc tải trang tiếp theo sẽ xóa khuất toàn bộ danh sách và làm mất vị trí cuộn của người dùng. Việc tách này thuần túy phục vụ trải nghiệm hiển thị UI chứ không phải ràng buộc của StateFlow hay Room.',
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
      'Chuyển kích thước chữ của các nút bấm sang đơn vị dp và cố định maxLines = 1 kèm dấu ba chấm (...) để giữ nguyên chiều cao 44dp và hàng ngang hai nút.',
      'Tránh cố định chiều cao cứng (dùng minHeight thay vì height), cho phép văn bản xuống dòng hợp lý và chuyển bố cục nút từ Row sang Column khi fontScale lớn.',
      'Bật tính năng tự động thu nhỏ cỡ chữ (autoSizeText) xuống tối thiểu 8sp bên trong nút để toàn bộ nhãn văn bản luôn lọt vừa chiều cao 44dp không đổi bố cục.',
      'Giữ nguyên chiều cao cứng 44dp nhưng bọc hàng chứa hai nút bấm trong vùng cuộn ngang (horizontalScroll) để người dùng tự kéo qua lại khi chữ phóng lớn.',
    ],
    correctIndex: 1,
    hint: 'Tôn trọng lựa chọn chữ lớn của người dùng thay vì ép chữ nhỏ lại hoặc cắt cụt — bố cục nên co giãn theo chiều nào để nút luôn đọc rõ và bấm dễ?',
    explanation:
      'Các giải pháp đổi sp sang dp hay tự thu nhỏ chữ về 8sp đều vô hiệu hóa mong muốn đọc chữ to của người dùng, vi phạm nghiêm trọng Accessibility; còn cuộn ngang cho hai nút hành động gây khó khám phá và vẫn bị cắt theo chiều dọc do height = 44.dp. Cách thiết kế chuẩn là dùng minHeight (tối thiểu 48.dp) để nút tự nở theo nội dung, cho phép chữ xuống dòng hợp lý và chuyển từ hàng ngang (Row) sang xếp dọc (Column hoặc FlowRow) khi hệ số phóng chữ lớn.',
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
      'Giữ nguyên mục #42 đang xem ở khung Chi tiết trên màn hình nhỏ và nhấn Back sẽ quay lại khung Danh sách, không tự đẩy về đầu danh sách.',
      'Đưa người dùng quay về khung Danh sách ở trạng thái chưa chọn mục nào để khớp với màn hình khởi đầu mặc định của bố cục một khung trên điện thoại.',
      'Lưu lại vị trí cuộn của khung Danh sách nhưng đóng khung Chi tiết hiện tại và hiện Snackbar nhắc người dùng nhấn lại vào mục #42 để đọc tiếp.',
      'Tiếp tục duy trì song song cả hai khung Danh sách và Chi tiết với tỷ lệ chia 30/70 trên màn hình ngoài nhỏ gọn nhằm bảo toàn nguyên vẹn bố cục đa khung.',
    ],
    correctIndex: 0,
    hint: 'Hãy nghĩ đến nguyên tắc liên tục ngữ cảnh: khi đang đọc dở Email #42 rồi gập máy lại, bạn mong thấy màn hình nào ngay lúc đó?',
    explanation:
      'Nguyên tắc cốt lõi của Canonical List-Detail Layout (như ListDetailPaneScaffold trong Compose Adaptive) là bảo toàn tính liên tục ngữ cảnh: trạng thái mục đang chọn (selectedItemId) được giữ ở ViewModel/state holder dùng chung. Khi gập máy từ 2 khung xuống 1 khung lúc đang xem mục #42, màn hình nhỏ phải hiển thị thẳng khung Chi tiết của mục #42 và đảm bảo nút Back đưa về khung Danh sách. Đẩy về danh sách bắt chọn lại làm gián đoạn trải nghiệm, còn ép chia 2 khung trên màn hình nhỏ gây vỡ giao diện.',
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
      'Biến items khởi tạo bằng emptyList() là danh sách bất biến nên khi API trả dữ liệu về, giao diện sẽ không cập nhật và luôn dừng ở Empty State.',
      'Ba câu lệnh if độc lập khiến hàm Composable bị tái kết xuất (recomposition) lặp vô hạn mỗi khi errorMessage đổi từ null sang chuỗi thông báo lỗi.',
      'Vì ba nhánh if độc lập và items đang rỗng lúc tải hoặc lỗi, màn hình có thể hiện chồng chéo Empty State cùng Loading State hoặc Error State.',
      'Vì isLoading và errorMessage nằm chung data class với items, trạng thái lỗi sẽ tự động ghi đè xóa sạch bộ nhớ đệm của các lần tìm kiếm trước đó.',
    ],
    correctIndex: 2,
    hint: 'Hãy thử thay giá trị thực tế vào cả ba điều kiện if cùng lúc khi lần gọi đầu tiên bị lỗi: items là rỗng, errorMessage khác null.',
    explanation:
      'Trong đoạn mã trên, cả ba câu lệnh if đều chạy độc lập thay vì loại trừ nhau (if/else if hoặc when). Khi vừa mở màn hình (isLoading = true, items = emptyList()) cả Empty State và Loading cùng hiển thị; khi API lỗi ở lần đầu (errorMessage != null, items = emptyList()) cả Empty State và Error State lại chồng đè lên nhau. Việc dùng emptyList() hoàn toàn cập nhật được qua hàm copy() của data class và không gây recomposition vô hạn hay tự xóa dữ liệu cũ.',
    theory:
      'Thiết kế trạng thái bằng nhiều cờ Boolean rời rạc ("Boolean Soup") dễ sinh tổ hợp trạng thái bất hợp lệ (như hiện đồng thời Empty và Loading/Error); nên dùng State Machine hoặc sealed type loại trừ lẫn nhau.',
    examTip:
      'Kiểm tra bẫy kinh điển: items.isEmpty() khi đang Loading hoặc khi gặp Error KHÔNG PHẢI là Empty State!',
  },
];
