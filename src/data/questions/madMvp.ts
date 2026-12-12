import type { Question } from '../../types/quiz';

export const MAD_MVP_QUESTIONS: readonly Question[] = [
  {
    id: 'MAD-MVP-01',
    topicId: 'MAD-MVP',
    difficulty: 'easy',
    keywords: ['Problem', 'Solution', 'Customer/User'],
    question:
      'Trong giai đoạn đầu xây dựng sản phẩm di động, tại sao nhóm phát triển cần khám phá và xác thực vấn đề (Problem Discovery) trước khi bắt tay vào thiết kế giải pháp (Solution)?',
    options: [
      'Để rút ngắn thời gian chọn ngôn ngữ lập trình và cấu hình hạ tầng máy chủ sớm nhất có thể',
      'Để có thể viết ngay toàn bộ tài liệu đặc tả kỹ thuật chi tiết cho tất cả các màn hình phụ',
      'Để đảm bảo sản phẩm giải quyết đúng nhu cầu thực tế của người dùng, tránh lãng phí nguồn lực xây thứ không ai cần',
      'Để loại bỏ hoàn toàn nhu cầu thu thập phản hồi từ người dùng sau khi ứng dụng đã phát hành lên kho ứng dụng',
    ],
    correctIndex: 2,
    explanation:
      'Khám phá vấn đề (Problem Discovery) giúp đội ngũ hiểu đúng bối cảnh và nỗi đau thực sự của Customer/User trước khi đầu tư công sức viết mã, từ đó tránh rủi ro lớn nhất của sản phẩm số là xây dựng hoàn hảo một giải pháp không ai muốn dùng. Các lựa chọn về chọn công nghệ sớm, viết đặc tả chi tiết cho mọi màn hình phụ hay bỏ qua phản hồi sau phát hành đều đi ngược lại tư duy phát triển sản phẩm lấy người dùng làm trung tâm.',
    theory:
      'Nguyên tắc "Fall in love with the problem, not the solution": luôn xác thực Problem tồn tại và đủ lớn đối với Customer/User trước khi cam kết nguồn lực vào một Solution cụ thể.',
    examTip:
      'Gặp câu hỏi về bước khởi đầu phát triển sản phẩm, luôn ưu tiên phương án hiểu và xác thực Problem trước khi xây Solution.',
  },
  {
    id: 'MAD-MVP-02',
    topicId: 'MAD-MVP',
    difficulty: 'easy',
    keywords: ['Pain Point', 'Customer/User', 'Problem'],
    question:
      'Khái niệm "Pain Point" (điểm đau) trong quá trình phân tích người dùng ứng dụng di động được hiểu chính xác nhất là gì?',
    options: [
      'Những khó khăn, trở ngại hoặc sự bất tiện cụ thể mà người dùng đang gặp phải khi thực hiện một nhu cầu thực tế',
      'Danh sách các lỗi biên dịch hoặc ngoại lệ phát sinh trong quá trình kiểm thử mã nguồn của lập trình viên',
      'Tập hợp các tính năng nâng cao mà đối thủ cạnh tranh đã phát triển nhưng đội ngũ của mình chưa kịp sao chép',
      'Mức chi phí quảng cáo tối đa mà doanh nghiệp cần chi trả để thu hút một lượt cài đặt ứng dụng mới',
    ],
    correctIndex: 0,
    explanation:
      'Pain Point là vấn đề, sự ma sát hoặc nỗi bức xúc thực tế mà người dùng trải qua trong hành trình hiện tại (ví dụ: phải xếp hàng lâu để đăng ký khám bệnh hoặc mất thời gian đối chiếu chi tiêu thủ công). Lỗi biên dịch thuộc về kỹ thuật lập trình, tính năng của đối thủ là thông tin tham khảo thị trường, còn chi phí quảng cáo là chỉ số marketing (CAC), không phải Pain Point của người dùng.',
    theory:
      'Pain Point mô tả cụ thể nỗi khó khăn mà Customer/User đang phải chịu đựng; sản phẩm di động chỉ có giá trị khi giải quyết được Pain Point đủ rõ ràng và thường xuyên.',
    examTip:
      'Nhớ cặp từ khóa đồng hành: Pain Point = khó khăn thực tế của người dùng, không phải lỗi code hay yêu cầu nội bộ.',
  },
  {
    id: 'MAD-MVP-03',
    topicId: 'MAD-MVP',
    difficulty: 'easy',
    keywords: ['MVP', 'Feature', 'Scope'],
    question:
      'Phát biểu nào mô tả chính xác nhất khái niệm MVP (Minimum Viable Product) trong phát triển ứng dụng di động?',
    options: [
      'Phiên bản ứng dụng chỉ gồm giao diện tĩnh chưa có xử lý dữ liệu để trình chiếu trong buổi họp nội bộ',
      'Phiên bản ứng dụng tích hợp đầy đủ toàn bộ tính năng dự kiến trong lộ trình 2 năm nhưng bỏ qua bước kiểm thử',
      'Phiên bản ứng dụng bị cắt giảm chất lượng thiết kế và chấp nhận nhiều lỗi nghiêm trọng để ra mắt nhanh nhất',
      'Phiên bản tối giản nhưng hoạt động ổn định, chứa đủ tính năng cốt lõi để mang lại giá trị cho người dùng sớm và thu thập dữ liệu kiểm chứng',
    ],
    correctIndex: 3,
    explanation:
      'MVP nhấn mạnh đồng thời hai yếu tố: "Minimum" (phạm vi tối giản, chỉ giữ tính năng cốt lõi) và "Viable" (khả thi, chạy ổn định và thực sự giải quyết được vấn đề lõi cho người dùng thật) nhằm mục đích học hỏi sớm từ thị trường. Giao diện tĩnh không chạy được là Prototype/Mockup; tích hợp toàn bộ tính năng là sản phẩm hoàn chỉnh; còn phiên bản đầy lỗi sẽ không "Viable" và làm sai lệch dữ liệu kiểm chứng.',
    theory:
      'MVP (Eric Ries) là phiên bản sản phẩm cho phép đội ngũ thu về lượng tri thức đã kiểm chứng (Validated Learning) tối đa về khách hàng với công sức tối thiểu.',
    examTip:
      'Cẩn thận bẫy "MVP = bản sơ sài nhiều bug": luôn phải có cả tối giản (Minimum) lẫn dùng được/mang lại giá trị lõi (Viable).',
  },
  {
    id: 'MAD-MVP-04',
    topicId: 'MAD-MVP',
    difficulty: 'easy',
    keywords: ['Prototype', 'MVP', 'Solution'],
    question:
      'Điểm khác biệt cốt lõi giữa Prototype (nguyên mẫu) và MVP (sản phẩm khả thi tối thiểu) là gì?',
    options: [
      'Prototype luôn được lập trình hoàn chỉnh cả backend lẫn database, còn MVP chỉ vẽ phác thảo trên giấy',
      'Prototype chủ yếu dùng để mô phỏng và kiểm chứng ý tưởng/luồng giao diện sớm, còn MVP là sản phẩm hoạt động thực tế phát hành cho người dùng cuối',
      'Prototype chỉ dành cho ứng dụng iOS theo chuẩn Apple, còn MVP chỉ áp dụng cho ứng dụng phát triển trên Android',
      'Prototype được tạo ra sau khi phát hành sản phẩm chính thức, còn MVP chỉ được dùng để gọi vốn trước khi nghiên cứu người dùng',
    ],
    correctIndex: 1,
    explanation:
      'Prototype (như wireframe giấy hoặc bản click-through trên Figma) là mô hình trực quan nhanh giúp kiểm tra luồng tương tác và ý tưởng giải pháp với chi phí thấp trước khi viết mã production. Ngược lại, MVP là phần mềm hoạt động thật được đưa tới tay người dùng thực để đo lường hành vi sử dụng. Các phương án còn lại đều đảo ngược khái niệm hoặc gắn sai phạm vi nền tảng.',
    theory:
      'Prototype kiểm chứng tính khả hiểu và trải nghiệm của Solution trước khi xây dựng; MVP kiểm chứng giá trị thực tế và nhu cầu thị trường thông qua phần mềm vận hành thật.',
    examTip:
      'Phân biệt nhanh: Prototype = mô phỏng để thử nghiệm sớm (chưa cần production code); MVP = sản phẩm thật tối giản đưa ra người dùng.',
  },
  {
    id: 'MAD-MVP-05',
    topicId: 'MAD-MVP',
    difficulty: 'easy',
    keywords: ['User Story', 'Customer/User', 'Feature'],
    question:
      'Xét mẫu User Story tiêu chuẩn dưới đây, thành phần "so that <lợi ích>" đóng vai trò quan trọng nhất là gì?',
    codeSnippet: `As a [sinh viên năm cuối],
I want [nhận thông báo nhắc lịch thi trước 24 giờ trên điện thoại],
so that [tôi không bị quên giờ thi và có thời gian chuẩn bị tài liệu].`,
    options: [
      'Quy định chính xác thư viện kỹ thuật và cơ sở dữ liệu mà lập trình viên bắt buộc phải sử dụng',
      'Xác định số giờ công ước lượng và người chịu trách nhiệm lập trình tính năng đó trong nhóm',
      'Làm rõ giá trị kinh doanh hoặc mục tiêu người dùng muốn đạt được, giúp đội ngũ hiểu đúng lý do tồn tại của tính năng',
      'Thay thế hoàn toàn các ca kiểm thử tự động và quy trình đánh giá chất lượng trước khi phát hành',
    ],
    correctIndex: 2,
    explanation:
      'Mệnh đề "so that..." giải thích động cơ và giá trị (Why) đằng sau yêu cầu (What) của một vai trò người dùng (Who). Khi hiểu rõ lợi ích mong muốn, nhóm phát triển có thể đề xuất giải pháp kỹ thuật hoặc UX tối ưu hơn thay vì làm máy móc. User Story cố tình tránh áp đặt chi tiết kỹ thuật (như thư viện/DB), không chứa giờ công trong nội dung câu và không thay thế kiểm thử.',
    theory:
      'Công thức User Story chuẩn gồm 3 phần: Who ("As a...") — What ("I want...") — Why ("so that..."), tập trung vào giá trị mang lại cho người dùng cuối.',
    examTip:
      'Ghi nhớ bộ ba Who – What – Why: "As a" = Ai, "I want" = Muốn làm gì, "so that" = Vì lợi ích/giá trị gì.',
  },
  {
    id: 'MAD-MVP-06',
    topicId: 'MAD-MVP',
    difficulty: 'easy',
    keywords: ['Backlog', 'Priority', 'Feature'],
    question:
      'Trong quản lý dự án phát triển ứng dụng di động theo Agile, Product Backlog có đặc điểm cốt lõi nào sau đây?',
    options: [
      'Là một danh sách động chứa các hạng mục công việc/tính năng được sắp xếp theo thứ tự ưu tiên và liên tục cập nhật theo phản hồi mới',
      'Là bản hợp đồng phạm vi cố định không được phép thêm, bớt hay thay đổi thứ tự sau khi đã ký duyệt ban đầu',
      'Là kho lưu trữ mã nguồn phân tán giúp lập trình viên theo dõi lịch sử thay đổi từng dòng lệnh trong dự án',
      'Là danh sách duy nhất các lỗi giao diện phát sinh trên thiết bị thật sau khi ứng dụng đã ngừng hỗ trợ',
    ],
    correctIndex: 0,
    explanation:
      'Product Backlog là danh sách duy nhất, có thứ tự ưu tiên (ordered list) tập hợp mọi tính năng, cải tiến và sửa lỗi cần làm cho sản phẩm. Nó mang tính sống động (living artifact), liên tục được tinh chỉnh khi đội ngũ học hỏi thêm từ người dùng. Nó không bất biến như hợp đồng kiểu Waterfall, không phải hệ thống quản lý mã nguồn (Git) và không chỉ chứa mỗi lỗi giao diện.',
    theory:
      'Product Backlog là nguồn công việc trung tâm của sản phẩm, luôn được sắp xếp theo Priority từ cao xuống thấp để nhóm tập trung tạo giá trị lớn nhất trước.',
    examTip:
      'Hai tính từ bắt buộc gắn với Product Backlog trong đề thi Agile: "động (liên tục cập nhật)" và "có sắp xếp ưu tiên (prioritized)".',
  },
  {
    id: 'MAD-MVP-07',
    topicId: 'MAD-MVP',
    difficulty: 'easy',
    keywords: ['Priority', 'Scope', 'Feature'],
    question:
      'Khi sử dụng kỹ thuật phân loại ưu tiên MoSCoW để xác định phạm vi phiên bản MVP, nhóm tính năng nào bắt buộc phải hoàn thành để sản phẩm có thể phát hành và vận hành đúng mục tiêu lõi?',
    options: [
      'Could-have (Có thì tốt, giúp tăng nhẹ trải nghiệm nhưng dễ dàng lược bỏ khi thiếu thời gian)',
      'Must-have (Bắt buộc phải có, nếu thiếu thì phiên bản phát hành không khả thi hoặc mất giá trị cốt lõi)',
      'Should-have (Quan trọng nhưng không sống còn ngay lập tức, có thể dùng giải pháp thay thế tạm thời)',
      'Won\'t-have this time (Thống nhất chưa thực hiện trong đợt phát hành hiện tại để giữ vững tiến độ)',
    ],
    correctIndex: 1,
    explanation:
      'Trong MoSCoW (Must-have, Should-have, Could-have, Won\'t-have), nhóm Must-have đại diện cho các yêu cầu không thể thương lượng (non-negotiable) của phiên bản hiện tại; thiếu bất kỳ mục nào trong Must-have sẽ khiến MVP thất bại hoặc không hoạt động được. Should-have có mức quan trọng đứng sau, Could-have là phần bổ sung nếu còn dư thời gian, còn Won\'t-have được chủ động loại ra khỏi đợt này để kiểm soát Scope.',
    theory:
      'Kỹ thuật MoSCoW phân loại Priority rõ ràng thành 4 mức giúp các bên liên quan thống nhất kỳ vọng và bảo vệ Scope cho MVP trước áp lực thời gian.',
    examTip:
      'Thuộc lòng 4 chữ cái MoSCoW: M = Must (bắt buộc cho MVP), S = Should (nên có), C = Could (có thì tốt), W = Won\'t (chưa làm đợt này).',
  },
  {
    id: 'MAD-MVP-08',
    topicId: 'MAD-MVP',
    difficulty: 'easy',
    keywords: ['Scope', 'Feature', 'MVP'],
    question:
      'Hiện tượng "Scope Creep" (phình phạm vi) trong quá trình phát triển MVP ứng dụng di động là gì?',
    options: [
      'Việc cắt giảm có chủ đích các tính năng phụ nhằm đưa ứng dụng ra mắt đúng hạn với ngân sách hiện có',
      'Việc tối ưu kích thước tập tin cài đặt ứng dụng để người dùng tải xuống nhanh hơn trên mạng di động yếu',
      'Việc chia nhỏ một tính năng lớn thành nhiều User Story ngắn gọn để dễ ước lượng và kiểm thử hơn',
      'Việc liên tục phát sinh thêm tính năng hoặc yêu cầu mới ngoài kế hoạch ban đầu mà không đánh giá lại thời gian và nguồn lực',
    ],
    correctIndex: 3,
    explanation:
      'Scope Creep xảy ra khi phạm vi dự án âm thầm hoặc liên tục mở rộng trong lúc đang triển khai mà không đi kèm điều chỉnh tương xứng về thời hạn, nhân lực hay cắt bỏ hạng mục khác, dẫn đến trễ tiến độ, quá tải nhóm và suy giảm chất lượng MVP. Cắt giảm tính năng phụ là quản trị phạm vi chủ động, tối ưu dung lượng app thuộc phần build/release, còn chia nhỏ User Story là kỹ thuật Backlog Refinement.',
    theory:
      'Scope Creep là nguyên nhân hàng đầu khiến dự án MVP bị đội chi phí và chậm ra mắt; cần kiểm soát chặt bằng phạm vi rõ ràng và quy trình đánh giá ưu tiên.',
    examTip:
      'Thấy từ "Scope Creep" -> tìm ngay cụm "thêm yêu cầu ngoài kế hoạch không kiểm soát" dẫn tới trễ hạn/vượt nguồn lực.',
  },
  {
    id: 'MAD-MVP-09',
    topicId: 'MAD-MVP',
    difficulty: 'easy',
    keywords: ['Customer/User', 'Problem', 'Pain Point'],
    question:
      'Một công ty xây dựng ứng dụng di động quản lý đưa đón học sinh, trong đó nhà trường ký hợp đồng trả phí còn phụ huynh trực tiếp sử dụng app mỗi ngày. Nhận định nào phân biệt đúng Customer và End User trong tình huống này?',
    options: [
      'Nhà trường là Customer (đơn vị ra quyết định mua/trả phí), còn phụ huynh là End User (người trực tiếp thao tác ứng dụng)',
      'Phụ huynh là Customer vì họ cài đặt ứng dụng, còn nhà trường là End User vì họ sở hữu dữ liệu học sinh',
      'Cả nhà trường và phụ huynh đều chỉ được xem là Stakeholder kỹ thuật chứ không phải Customer hay End User',
      'Chỉ những người dùng trả tiền trực tiếp qua cổng thanh toán trong ứng dụng mới cần được khảo sát Pain Point',
    ],
    correctIndex: 0,
    explanation:
      'Trong nhiều mô hình B2B hoặc B2B2C trên di động, Customer là bên có quyền quyết định mua và chi trả (nhà trường), trong khi End User là người trực tiếp tương tác hằng ngày với ứng dụng (phụ huynh, tài xế). Sản phẩm muốn thành công cần giải quyết Pain Point của cả hai phía: đủ giá trị quản lý để Customer mua và đủ dễ dùng để End User gắn bó. Các phương án còn lại đảo ngược khái niệm hoặc bỏ sót nhu cầu người dùng cuối.',
    theory:
      'Customer (người trả tiền/mua hàng) và End User (người sử dụng trực tiếp) có thể là hai đối tượng khác nhau với mục tiêu và Pain Point riêng biệt.',
    examTip:
      'Luôn kiểm tra hai câu hỏi: "Ai trả tiền?" (Customer) và "Ai cầm điện thoại bấm mỗi ngày?" (End User).',
  },
  {
    id: 'MAD-MVP-10',
    topicId: 'MAD-MVP',
    difficulty: 'easy',
    keywords: ['MVP', 'Solution', 'Problem'],
    question:
      'Trong vòng lặp Build – Measure – Learn của phương pháp Lean Startup, mục tiêu cốt lõi nhất của việc xây dựng MVP là gì?',
    options: [
      'Tối đa hóa số lượng dòng mã viết được trong tuần đầu tiên để chứng minh năng suất lập trình của nhóm',
      'Hoàn thiện toàn bộ hệ thống quản trị nội bộ ngay từ vòng lặp đầu để không cần chỉnh sửa về sau',
      'Rút ngắn tối đa thời gian đi qua trọn vẹn một vòng lặp nhằm kiểm chứng giả thuyết sản phẩm bằng dữ liệu thực tế',
      'Đảm bảo giao diện ứng dụng đạt đủ mọi hiệu ứng đồ họa phức tạp trước khi cho bất kỳ ai dùng thử',
    ],
    correctIndex: 2,
    explanation:
      'Vòng lặp Build – Measure – Learn nhấn mạnh tốc độ học hỏi có kiểm chứng (Validated Learning): xây dựng nhanh phiên bản đủ dùng (MVP), đo lường phản ứng thực của người dùng (Measure) và rút ra quyết định giữ nguyên hướng hay chuyển hướng (Learn). Mục tiêu không phải viết thật nhiều code, xây sẵn mọi hệ thống nội bộ hay chau chuốt hiệu ứng phức tạp khi giả thuyết cốt lõi chưa được xác thực.',
    theory:
      'Trong Lean Startup, thành công của MVP được đo bằng tốc độ và chất lượng bài học kiểm chứng thu được qua chu trình Build – Measure – Learn.',
    examTip:
      'Gặp "Build – Measure – Learn", hãy gắn ngay với từ khóa "kiểm chứng giả thuyết nhanh" và "Validated Learning".',
  },
  {
    id: 'MAD-MVP-11',
    topicId: 'MAD-MVP',
    difficulty: 'medium',
    keywords: ['Problem', 'Pain Point', 'Customer/User'],
    question:
      'Khi phỏng vấn khám phá người dùng (User Interview) để kiểm chứng Pain Point cho ý tưởng ứng dụng chia tiền nhóm, câu hỏi nào dưới đây mang lại thông tin khách quan và đáng tin cậy nhất?',
    options: [
      '"Bạn có thấy ý tưởng ứng dụng tự động chia hóa đơn bằng camera của tụi mình rất tiện lợi không?"',
      '"Nếu tụi mình phát hành ứng dụng này vào tháng sau với giá 29.000đ/tháng, bạn có sẵn sàng mua không?"',
      '"Theo bạn, ứng dụng chia tiền lý tưởng trong tương lai nên có thêm những tính năng thông minh nào?"',
      '"Lần gần nhất bạn đi ăn cùng nhóm bạn, các bạn đã tính và thu tiền từng người như thế nào, và bước nào gây phiền phức nhất?"',
    ],
    correctIndex: 3,
    explanation:
      'Theo nguyên tắc phỏng vấn khám phá (như The Mom Test), câu hỏi về hành vi thực tế trong quá khứ ("lần gần nhất bạn đã làm thế nào...") giúp thu thập bằng chứng thật về Pain Point và cách người dùng đang xoay xở. Ba câu hỏi còn lại đều là câu hỏi dẫn dắt hoặc giả định tương lai: người được phỏng vấn thường trả lời xã giao ("rất hay", "sẽ mua") nhưng thực tế không sử dụng.',
    theory:
      'Trong User Interview, dữ liệu đáng tin cậy nhất đến từ hành vi quá khứ và giải pháp thay thế hiện tại của người dùng, không phải lời khen hay lời hứa trong tương lai.',
    examTip:
      'Loại ngay các câu hỏi chứa "Bạn có thích ý tưởng này không?" hoặc "Bạn có mua không?" — chọn câu hỏi về trải nghiệm thật trong quá khứ.',
  },
  {
    id: 'MAD-MVP-12',
    topicId: 'MAD-MVP',
    difficulty: 'medium',
    keywords: ['Prototype', 'MVP', 'Solution'],
    question:
      'Một nhóm sinh viên muốn làm ứng dụng nhận diện biển báo giao thông bằng AI trên điện thoại. Họ lần lượt thực hiện: (1) viết đoạn mã nhỏ chạy thử mô hình AI trên thiết bị Android tầm trung để xem tốc độ khung hình có đạt 15 FPS không; (2) tạo bản mẫu click-through trên Figma cho luồng cảnh báo tài xế; (3) phát hành ứng dụng tối giản nhận diện 10 biển báo phổ biến cho 50 tài xế chạy thử. Thứ tự (1) – (2) – (3) tương ứng đúng với các khái niệm nào?',
    options: [
      '(1) MVP — (2) PoC — (3) Prototype',
      '(1) PoC — (2) Prototype — (3) MVP',
      '(1) Prototype — (2) MVP — (3) PoC',
      '(1) PoC — (2) MVP — (3) Prototype',
    ],
    correctIndex: 1,
    explanation:
      'Bước (1) kiểm tra tính khả thi kỹ thuật (liệu mô hình AI có chạy nổi 15 FPS trên máy tầm trung không) là PoC (Proof of Concept). Bước (2) mô phỏng giao diện và luồng tương tác trên Figma để đánh giá UX trước khi code hoàn chỉnh là Prototype. Bước (3) phát hành sản phẩm chạy thật với phạm vi tối giản (10 biển báo phổ biến) để người dùng thực trải nghiệm và phản hồi là MVP.',
    theory:
      'Phân biệt bộ ba kiểm chứng: PoC chứng minh "có làm được về mặt kỹ thuật không", Prototype chứng minh "thiết kế/luồng dùng có trực quan không", và MVP chứng minh "người dùng thực có thấy giá trị không".',
    examTip:
      'Nhớ mục tiêu từng loại: PoC = Kỹ thuật (Feasibility), Prototype = Giao diện/UX (Usability), MVP = Thị trường/Giá trị (Viability).',
  },
  {
    id: 'MAD-MVP-13',
    topicId: 'MAD-MVP',
    difficulty: 'medium',
    keywords: ['User Story', 'Backlog', 'Feature'],
    question:
      'Áp dụng bộ tiêu chí INVEST (Independent, Negotiable, Valuable, Estimable, Small, Testable), User Story nào dưới đây vi phạm rõ rệt nhất tiêu chí "Testable" (có thể kiểm thử khách quan)?',
    codeSnippet: `US-01: Là người mua, tôi muốn lọc sản phẩm theo khoảng giá để tìm món phù hợp ngân sách.
US-02: Là người dùng, tôi muốn ứng dụng phải thật đẹp, mượt mà và mang lại cảm giác đẳng cấp.
US-03: Là khách hàng, tôi muốn nhận mã OTP qua SMS trong 60 giây để xác thực đăng nhập.
US-04: Là chủ quán, tôi muốn xuất báo cáo doanh thu ngày ra tệp CSV để lưu kế toán.`,
    options: [
      'US-02, vì các tính từ "thật đẹp", "mượt mà", "đẳng cấp" mang tính chủ quan và không có tiêu chí đo lường đạt/không đạt rõ ràng',
      'US-01, vì việc lọc theo khoảng giá đòi hỏi kết nối cơ sở dữ liệu nên không thể kiểm thử tự động',
      'US-03, vì việc gửi mã OTP có mốc thời gian 60 giây khiến câu chuyện quá chi tiết và mất tính thương lượng',
      'US-04, vì vai trò chủ quán là đối tượng quản trị chứ không phải người dùng cuối thông thường',
    ],
    correctIndex: 0,
    explanation:
      'US-02 sử dụng các mô tả cảm tính ("thật đẹp", "mượt mà", "đẳng cấp") mà không có ngưỡng định lượng hay hành vi cụ thể, khiến QA và lập trình viên không thể thống nhất khi nào tính năng được xem là hoàn thành (vi phạm Testable và Estimable). Ngược lại, US-01, US-03 và US-04 đều mô tả hành vi cụ thể, tạo ra giá trị rõ ràng cho từng vai trò và hoàn toàn có thể viết kịch bản kiểm thử đạt/trượt.',
    theory:
      'Tiêu chí Testable trong INVEST đòi hỏi mỗi User Story phải mô tả hành vi đủ rõ để xây dựng được Acceptance Criteria và kiểm chứng khách quan kết quả Đạt/Không đạt.',
    examTip:
      'Gặp câu hỏi về INVEST -> soi các tính từ mơ hồ ("đẹp", "nhanh", "thân thiện") không kèm con số đo lường: đó là dấu hiệu vi phạm Testable.',
  },
  {
    id: 'MAD-MVP-14',
    topicId: 'MAD-MVP',
    difficulty: 'medium',
    keywords: ['User Story', 'Scope', 'Feature'],
    question:
      'Xét đoạn Acceptance Criteria (tiêu chí chấp nhận) viết theo cú pháp Gherkin dưới đây. Vai trò chính của Acceptance Criteria khi đi kèm với một User Story là gì?',
    codeSnippet: `Scenario: Áp dụng mã giảm giá hết hạn
  Given người dùng đang ở màn hình Giỏ hàng với tổng đơn 250.000đ
  When người dùng nhập mã "TET2025" đã quá hạn và nhấn "Áp dụng"
  Then hệ thống giữ nguyên tổng tiền 250.000đ
  And hiển thị thông báo "Mã giảm giá đã hết hạn"`,
    options: [
      'Thay thế sơ đồ kiến trúc cơ sở dữ liệu và tài liệu mô tả API giữa mobile client với backend',
      'Ghi lại lịch sử các lỗi đã xảy ra ở phiên bản trước để đội ngũ chăm sóc khách hàng trả lời người dùng',
      'Xác định rõ ranh giới hoàn thành, các trường hợp biên cần xử lý và làm căn cứ thống nhất giữa Product Owner, lập trình viên và kiểm thử viên',
      'Ép buộc lập trình viên phải viết mã bằng một framework kiểm thử giao diện cụ thể trên cả Android và iOS',
    ],
    correctIndex: 2,
    explanation:
      'Acceptance Criteria (thường viết theo dạng Given – When – Then hoặc danh sách kiểm tra) cụ thể hóa điều kiện để một User Story được chấp nhận là "Done", làm rõ các kịch bản chính lẫn trường hợp ngoại lệ (như mã hết hạn), giúp PO, Dev và QA cùng chung một hiểu biết về phạm vi. Nó không thay thế thiết kế kỹ thuật/API, không phải log sự cố và không ép buộc framework kiểm thử cụ thể.',
    theory:
      'User Story mở ra cuộc hội thoại về giá trị người dùng, còn Acceptance Criteria chốt ranh giới Scope và điều kiện kiểm thử khách quan cho câu chuyện đó.',
    examTip:
      'Nhớ mẫu Gherkin: Given (ngữ cảnh ban đầu) – When (hành động người dùng) – Then (kết quả mong đợi có thể kiểm chứng).',
  },
  {
    id: 'MAD-MVP-15',
    topicId: 'MAD-MVP',
    difficulty: 'medium',
    keywords: ['Backlog', 'Priority', 'Scope'],
    question:
      'So sánh sự khác biệt chính xác giữa Product Backlog và Sprint Backlog trong quy trình phát triển ứng dụng theo Scrum?',
    options: [
      'Product Backlog chỉ chứa các lỗi cần sửa trong tuần, còn Sprint Backlog chứa toàn bộ ý tưởng dài hạn cho cả năm',
      'Product Backlog chứa toàn bộ danh sách hạng mục ưu tiên cho sản phẩm do Product Owner quản lý, còn Sprint Backlog là tập con cam kết thực hiện trong một Sprint kèm kế hoạch triển khai do đội phát triển quản lý',
      'Product Backlog do lập trình viên toàn quyền thêm bớt tự do, còn Sprint Backlog do khách hàng trực tiếp thay đổi mỗi ngày',
      'Product Backlog chỉ được tạo ra khi kết thúc dự án, còn Sprint Backlog được chốt một lần duy nhất trước khi nghiên cứu người dùng',
    ],
    correctIndex: 1,
    explanation:
      'Product Backlog bao quát toàn bộ sản phẩm, được sắp xếp theo Priority và thuộc trách nhiệm quản lý của Product Owner. Trong buổi Sprint Planning, đội phát triển chọn ra các hạng mục ưu tiên cao nhất phù hợp năng lực để đưa vào Sprint Backlog cùng kế hoạch tác vụ cụ thể cho Sprint đó, và đội phát triển sở hữu Sprint Backlog này. Ba phương án còn lại đều hoán đổi sai phạm vi và vai trò quản lý.',
    theory:
      'Product Backlog hướng tới mục tiêu dài hạn của sản phẩm (PO sở hữu), trong khi Sprint Backlog phục vụ Sprint Goal ngắn hạn (Developers sở hữu và theo dõi hằng ngày).',
    examTip:
      'Phân biệt cặp đôi: Product Backlog = toàn sản phẩm (PO quản lý); Sprint Backlog = 1 Sprint cụ thể (Dev Team quản lý).',
  },
  {
    id: 'MAD-MVP-16',
    topicId: 'MAD-MVP',
    difficulty: 'medium',
    keywords: ['Priority', 'Feature', 'MVP'],
    question:
      'Nhóm phát triển áp dụng mô hình tính điểm RICE = (Reach × Impact × Confidence) / Effort để sắp xếp thứ tự ưu tiên cho 4 tính năng ứng viên của MVP như bảng sau. Tính năng nào có điểm RICE cao nhất và nên được ưu tiên làm trước?',
    codeSnippet: `Tính năng                | Reach | Impact | Confidence | Effort (tuần-người)
A. Đăng nhập nhanh OTP   | 1000  |   3    |    90%     |        2
B. Đổi giao diện 5 màu   |  800  |   1    |    80%     |        2
C. Đặt lịch khám 1 chạm  | 1200  |   3    |    80%     |        1.5
D. Trợ lý AI tư vấn bệnh |  500  |   3    |    40%     |        6`,
    options: [
      'Tính năng A (Đăng nhập nhanh OTP) với điểm RICE = 1350',
      'Tính năng B (Đổi giao diện 5 màu) với điểm RICE = 320',
      'Tính năng D (Trợ lý AI tư vấn bệnh) với điểm RICE = 100',
      'Tính năng C (Đặt lịch khám 1 chạm) với điểm RICE = 1920',
    ],
    correctIndex: 3,
    explanation:
      'Áp dụng công thức RICE = (Reach × Impact × Confidence) / Effort: A = (1000 × 3 × 0.9) / 2 = 1350; B = (800 × 1 × 0.8) / 2 = 320; C = (1200 × 3 × 0.8) / 1.5 = 2880 / 1.5 = 1920; D = (500 × 3 × 0.4) / 6 = 100. Tính năng C đạt điểm cao nhất (1920) nhờ lượng người tiếp cận lớn, tác động cao, độ tự tin tốt và công sức triển khai thấp, rất phù hợp để ưu tiên trong MVP.',
    theory:
      'Mô hình RICE giúp định lượng Priority khách quan bằng cách cân bằng giữa giá trị kỳ vọng (Reach × Impact × Confidence) với chi phí triển khai (Effort).',
    examTip:
      'Khi tính RICE, nhớ đổi Confidence từ % sang số thập phân (80% = 0.8) và chia cho Effort ở mẫu số.',
  },
  {
    id: 'MAD-MVP-17',
    topicId: 'MAD-MVP',
    difficulty: 'medium',
    keywords: ['Priority', 'Feature', 'Scope'],
    question:
      'Khi phân tích danh sách tính năng trên ma trận Value vs. Effort (Giá trị mang lại so với Công sức thực hiện) để chốt phạm vi MVP, nhóm sản phẩm nên xử lý nhóm "Quick Wins" (Giá trị cao, Công sức thấp) và nhóm "Time Sinks" (Giá trị thấp, Công sức cao) như thế nào?',
    options: [
      'Ưu tiên triển khai ngay nhóm Quick Wins trong MVP và loại bỏ hoặc hoãn vô thời hạn nhóm Time Sinks',
      'Thực hiện nhóm Time Sinks trước vì chúng phức tạp cần nhiều thời gian, rồi mới làm Quick Wins ở cuối dự án',
      'Chia đều nhân lực làm song song cả hai nhóm với tỷ lệ 50/50 để đảm bảo tính cân bằng cho Backlog',
      'Chỉ tập trung vào nhóm Time Sinks để tạo rào cản kỹ thuật mà đối thủ khó có thể sao chép trong ngắn hạn',
    ],
    correctIndex: 0,
    explanation:
      'Ma trận Value vs. Effort giúp tối ưu hóa tỷ suất sinh lời trên công sức phát triển: Quick Wins (High Value, Low Effort) mang lại giá trị lớn cho người dùng với chi phí thấp nên luôn được ưu tiên hàng đầu cho MVP; ngược lại, Time Sinks / Money Pits (Low Value, High Effort) tiêu tốn nhiều tài nguyên nhưng lợi ích nhỏ nên cần cắt bỏ khỏi Scope. Làm Time Sinks trước hay chia đều nguồn lực sẽ làm chậm ngày ra mắt mà không tăng giá trị lõi.',
    theory:
      'Ma trận Value vs. Effort chia tính năng thành 4 vùng: Quick Wins (làm ngay), Big Bets (cân nhắc chiến lược), Fill-ins (làm khi rảnh) và Time Sinks (tránh/loại bỏ).',
    examTip:
      'Ghi nhớ khẩu quyết MVP: "Săn Quick Wins trước, tránh xa Time Sinks" để tối đa hóa giá trị trên mỗi giờ công.',
  },
  {
    id: 'MAD-MVP-18',
    topicId: 'MAD-MVP',
    difficulty: 'medium',
    keywords: ['Prototype', 'Customer/User', 'Pain Point'],
    question:
      'Trong giai đoạn đầu khám phá ý tưởng với nhiều giả định chưa chắc chắn, vì sao nhóm thiết kế thường chọn Low-fidelity Prototype (phác thảo giấy hoặc wireframe đơn giản) thay vì làm ngay High-fidelity Prototype hoàn chỉnh?',
    options: [
      'Vì Low-fidelity Prototype có thể tự động biên dịch thẳng thành ứng dụng Android và iOS để nộp lên kho ứng dụng',
      'Vì người dùng thử nghiệm thường chỉ quan tâm đến hiệu ứng chuyển cảnh phức tạp hơn là bố cục chức năng',
      'Vì chi phí và thời gian tạo/sửa rất thấp, đồng thời khuyến khích người dùng góp ý thẳng thắn vào luồng giải quyết Pain Point thay vì sa đà vào màu sắc',
      'Vì High-fidelity Prototype không thể chạy được trên điện thoại di động khi tiến hành kiểm thử khả năng sử dụng',
    ],
    correctIndex: 2,
    explanation:
      'Low-fidelity Prototype cho phép vẽ nhanh, thử nghiệm nhanh và mạnh dạn loại bỏ phương án sai mà không tiếc công sức (tránh Sunk Cost Fallacy). Ngoài ra, vẻ ngoài phác thảo giúp người dùng tập trung phản hồi vào cấu trúc thông tin và luồng nghiệp vụ thay vì chi tiết thẩm mỹ nhỏ. Wireframe không thể tự biên dịch thành app production, và High-fidelity Prototype hoàn toàn chạy được trên thiết bị di động nhưng tốn nhiều công sức hơn nên phù hợp ở bước sau.',
    theory:
      'Chọn độ chi tiết Prototype theo mức độ chắc chắn: Low-fidelity để khám phá và xoay trục luồng nhanh ở giai đoạn đầu; High-fidelity để tinh chỉnh chi tiết UI và kiểm thử tương tác sát thực tế.',
    examTip:
      'Ưu điểm lớn nhất của Low-fidelity Prototype là: nhanh, rẻ, dễ bỏ/sửa và nhận góp ý trung thực về luồng chức năng.',
  },
  {
    id: 'MAD-MVP-19',
    topicId: 'MAD-MVP',
    difficulty: 'medium',
    keywords: ['MVP', 'Scope', 'Feature'],
    question:
      'Hình ảnh minh họa nổi tiếng của Henrik Kniberg so sánh hai cách làm sản phẩm vận chuyển: (Cách 1) lần lượt làm bánh xe -> trục bánh -> thân xe -> ô tô; (Cách 2) lần lượt làm ván trượt -> xe đẩy -> xe đạp -> xe máy -> ô tô. Cách 2 thể hiện nguyên tắc cốt lõi nào của MVP?',
    options: [
      'Luôn phải thiết kế phần cứng cơ khí đơn giản trước khi phát triển phần mềm điều khiển điện tử phức tạp',
      'Chỉ phát hành sản phẩm cho người dùng khi đã hoàn thành đủ tất cả các bộ phận của phiên bản cuối cùng',
      'Bỏ qua hoàn toàn giai đoạn thu thập phản hồi ở các phiên bản đầu tiên để tiết kiệm chi phí vận hành',
      'Mỗi phiên bản tăng trưởng đều là một lát cắt hoàn chỉnh có thể sử dụng được ngay để giải quyết nhu cầu cốt lõi (di chuyển) và thu phản hồi sớm',
    ],
    correctIndex: 3,
    explanation:
      'Ở Cách 1, người dùng không thể sử dụng một chiếc bánh xe rời rạc để di chuyển cho đến tận khi toàn bộ ô tô hoàn thiện (rủi ro cao nếu nhu cầu thay đổi). Cách 2 minh họa nguyên tắc xây dựng MVP theo lát cắt giá trị hoàn chỉnh: ngay từ ván trượt, người dùng đã giải quyết được nhu cầu cốt lõi "đi từ điểm A đến điểm B", giúp đội ngũ học hỏi sớm rằng họ thực sự cần gì ở bước nâng cấp tiếp theo.',
    theory:
      'MVP không phải là một mảnh rời rạc chưa dùng được của sản phẩm cuối, mà là phiên bản tối giản trọn vẹn giải quyết được bài toán lõi ngay từ đầu.',
    examTip:
      'Gặp hình ảnh "Skateboard -> Car" của Henrik Kniberg -> chọn phương án nhấn mạnh "dùng được ngay từ phiên bản đầu để giải quyết nhu cầu lõi".',
  },
  {
    id: 'MAD-MVP-20',
    topicId: 'MAD-MVP',
    difficulty: 'medium',
    keywords: ['MVP', 'Customer/User', 'Solution'],
    question:
      'Sự khác biệt chính giữa MVP (Minimum Viable Product) và MMP (Minimum Marketable Product) trong lộ trình phát triển sản phẩm di động là gì?',
    options: [
      'MVP chỉ được sử dụng cho các dự án mã nguồn mở phi lợi nhuận, còn MMP chỉ dành cho doanh nghiệp thương mại',
      'MVP tập trung kiểm chứng giả thuyết sản phẩm với nhóm người dùng sớm để học hỏi, còn MMP tập trung đạt đủ độ hoàn thiện và giá trị để thương mại hóa rộng rãi ra thị trường',
      'MVP luôn có số lượng tính năng nhiều hơn MMP vì MVP phải thử nghiệm tất cả các ý tưởng cùng một lúc',
      'MMP được xây dựng trước MVP nhằm mục đích quảng cáo ứng dụng trước khi xác định vấn đề của người dùng',
    ],
    correctIndex: 1,
    explanation:
      'MVP ra đời với mục tiêu chính là kiểm chứng giả thuyết (Learning) ở nhóm người dùng tiên phong (early adopters) với tập tính năng tinh gọn nhất. Sau khi các giả thuyết lõi đã được chứng minh, sản phẩm được hoàn thiện thêm về trải nghiệm, tính ổn định và giá trị bán hàng để trở thành MMP — phiên bản nhỏ nhất sẵn sàng tung ra thị trường đại chúng để tạo doanh thu hoặc tăng trưởng thực sự.',
    theory:
      'Lộ trình tiến hóa sản phẩm thường đi từ Prototype (thử nghiệm thiết kế) -> MVP (kiểm chứng giả thuyết & học hỏi) -> MMP (đủ hoàn thiện để thương mại hóa rộng rãi).',
    examTip:
      'Nhớ động từ đại diện: MVP = "Learn / Validate" (học hỏi, kiểm chứng); MMP = "Sell / Market" (thương mại hóa rộng rãi).',
  },
  {
    id: 'MAD-MVP-21',
    topicId: 'MAD-MVP',
    difficulty: 'medium',
    keywords: ['Priority', 'Customer/User', 'Feature'],
    question:
      'Theo mô hình Kano phân loại tính năng thành 3 nhóm chính: Basic (Cơ bản/Must-be), Performance (Hiệu năng) và Delighter (Tạo bất ngờ thú vị), điều gì sẽ xảy ra nếu phiên bản MVP của một ứng dụng đặt xe bỏ sót nhóm Basic (ví dụ: không hiển thị vị trí đón hoặc giá cước dự kiến)?',
    options: [
      'Người dùng sẽ cực kỳ bất mãn và nhanh chóng gỡ bỏ ứng dụng dù ứng dụng có nhiều tính năng Delighter đẹp mắt',
      'Người dùng sẽ không nhận ra sự thiếu sót nếu ứng dụng bổ sung thêm các chương trình đổi màu giao diện sáng tạo',
      'Ứng dụng vẫn đạt mức hài lòng tối đa vì nhóm Basic chỉ ảnh hưởng đến các phiên bản nâng cấp sau này',
      'Tỷ lệ giữ chân người dùng sẽ tăng mạnh vì giao diện màn hình trở nên tối giản và ít thông tin hơn',
    ],
    correctIndex: 0,
    explanation:
      'Trong mô hình Kano, nhóm Basic (Must-be) là những yếu tố hiển nhiên mà người dùng mặc định sản phẩm phải có: nếu có đủ, họ xem là bình thường (không làm tăng đột biến sự hài lòng), nhưng nếu thiếu sẽ gây thất vọng nặng nề và khiến họ từ bỏ ngay lập tức. Tính năng Delighter chỉ phát huy tác dụng tạo lợi thế cạnh tranh khi các yêu cầu Basic đã được đáp ứng đầy đủ.',
    theory:
      'Mô hình Kano nhắc nhở khi ưu tiên tính năng MVP: phải đáp ứng trọn vẹn nhóm Basic trước tiên, tối ưu nhóm Performance trọng yếu rồi mới cân nhắc Delighter chọn lọc.',
    examTip:
      'Quy tắc Kano: Thiếu Basic = người dùng bỏ đi ngay; Delighter không bao giờ bù đắp được cho việc thiếu tính năng Basic.',
  },
  {
    id: 'MAD-MVP-22',
    topicId: 'MAD-MVP',
    difficulty: 'medium',
    keywords: ['Backlog', 'User Story', 'Scope'],
    question:
      'Kỹ thuật User Story Mapping (của Jeff Patton) hỗ trợ nhóm phát triển xác định phạm vi MVP hiệu quả hơn danh sách Product Backlog dạng phẳng (một chiều) nhờ cơ chế nào?',
    options: [
      'Tự động sinh mã nguồn màn hình Android và iOS ngay sau khi hoàn tất việc dán thẻ ghi chú',
      'Loại bỏ nhu cầu đánh giá mức độ ưu tiên vì mọi User Story đều được triển khai đồng thời trong một Sprint',
      'Trực quan hóa toàn bộ hành trình người dùng theo trục ngang và sắp xếp mức độ ưu tiên từng bước theo trục dọc, giúp kẻ đường ranh giới cắt lát phát hành MVP mạch lạc',
      'Chỉ tập trung ghi nhận các tác vụ tối ưu cơ sở dữ liệu ở tầng backend mà bỏ qua các tương tác giao diện',
    ],
    correctIndex: 2,
    explanation:
      'Backlog phẳng dễ khiến nhóm mất cái nhìn tổng thể và quên mắt xích quan trọng trong hành trình sử dụng. User Story Mapping tổ chức theo 2 chiều: trục ngang là chuỗi hoạt động nối tiếp nhau của người dùng (Backbone), trục dọc xếp các User Story từ thiết yếu nhất ở trên xuống nâng cao ở dưới. Nhờ đó, nhóm dễ dàng vẽ đường cắt ngang để chọn lát cắt đầu tiên (MVP) đảm bảo trọn vẹn luồng sử dụng end-to-end.',
    theory:
      'User Story Mapping chuyển Backlog phẳng thành bản đồ hai chiều (Hành trình người dùng × Độ ưu tiên), giúp định nghĩa Release Slice cho MVP mà không bị đứt gãy trải nghiệm.',
    examTip:
      'Nhớ 2 trục của User Story Mapping: Ngang = hành trình người dùng (User Journey); Dọc = độ ưu tiên (cao trên, thấp dưới) để cắt ranh giới MVP.',
  },
  {
    id: 'MAD-MVP-23',
    topicId: 'MAD-MVP',
    difficulty: 'medium',
    keywords: ['Scope', 'Priority', 'MVP'],
    question:
      'Một startup có 2 lập trình viên và 6 tuần để xây dựng MVP ứng dụng di động đặt sân cầu lông nhằm kiểm chứng nhu cầu thực tế tại Hà Nội. Quyết định đánh đổi (trade-off) nào sau đây hợp lý nhất để bảo vệ phạm vi MVP?',
    options: [
      'Tự xây dựng hệ thống máy chủ chat thời gian thực, ví điện tử riêng và phát triển song song 2 ứng dụng Native thuần cho Android lẫn iOS ngay từ đầu',
      'Tập trung luồng cốt lõi (tìm sân, xem giờ trống, đặt lịch), tận dụng dịch vụ sẵn có như Firebase Auth/Push Notification và chọn 1 nền tảng hoặc giải pháp Cross-platform phù hợp năng lực nhóm',
      'Bỏ qua hoàn toàn tính năng đặt lịch và chỉ tập trung xây dựng mạng xã hội chia sẻ video đánh cầu lông kèm bộ lọc làm đẹp',
      'Dành toàn bộ 6 tuần để tối ưu kiến trúc microservices chịu tải 10 triệu người dùng đồng thời trước khi làm giao diện đặt sân',
    ],
    correctIndex: 1,
    explanation:
      'Với nguồn lực 2 lập trình viên trong 6 tuần, chiến lược MVP thông minh là tập trung 100% vào luồng tạo giá trị cốt lõi (tìm và đặt sân), áp dụng nguyên tắc "Buy/Reuse over Build" cho các hạ tầng không tạo lợi thế khác biệt (như Firebase Auth) và chọn nền tảng tối ưu tốc độ ra mắt. Tự xây ví điện tử/chat, làm sai trọng tâm (mạng xã hội video) hay tối ưu sớm cho 10 triệu user đều là Over-engineering gây thất bại MVP.',
    theory:
      'Quản trị Scope cho MVP di động đòi hỏi tận dụng dịch vụ BaaS/thư viện sẵn có cho thành phần phụ trợ và dồn toàn lực vào tính năng lõi tạo khác biệt.',
    examTip:
      'Gặp bài toán nguồn lực nhỏ + thời gian ngắn cho MVP: chọn phương án tập trung luồng lõi + dùng dịch vụ có sẵn, loại các phương án tự xây từ đầu hoặc tối ưu quá sớm.',
  },
  {
    id: 'MAD-MVP-24',
    topicId: 'MAD-MVP',
    difficulty: 'hard',
    keywords: ['Scope', 'Backlog', 'Priority'],
    question:
      'Nhóm đang ở tuần thứ 3 của chu kỳ phát triển MVP 4 tuần cho ứng dụng giao đồ ăn nội bộ trường học. Đột nhiên nhà tài trợ yêu cầu bổ sung ngay tính năng "Tích điểm đổi quà và bảng xếp hạng tuần" mà không muốn lùi ngày ra mắt. Theo quy trình quản trị Backlog chuẩn, Product Owner nên xử lý như thế nào?',
    codeSnippet: `Trạng thái Sprint hiện tại (Tuần 3/4):
- Đã xong: Đăng nhập, Xem thực đơn, Giỏ hàng
- Đang làm: Đặt đơn & Theo dõi trạng thái đơn (Must-have)
- Yêu cầu mới từ Stakeholder: "Tích điểm đổi quà + Bảng xếp hạng"`,
    options: [
      'Đưa ngay yêu cầu mới vào Sprint đang chạy và yêu cầu lập trình viên làm thêm giờ ban đêm để không phải cắt bớt bất kỳ hạng mục nào',
      'Từ chối thẳng thừng và không ghi nhận yêu cầu này ở bất kỳ đâu vì kế hoạch MVP đã được duyệt từ tuần đầu tiên',
      'Tạm dừng tính năng "Đặt đơn & Theo dõi trạng thái đơn" để chuyển toàn bộ nhân lực sang làm bảng xếp hạng nhằm làm hài lòng nhà tài trợ',
      'Ghi nhận yêu cầu vào Product Backlog, trao đổi minh bạch về tác động đến tiến độ và đề xuất giữ nguyên mục tiêu MVP hiện tại hoặc thực hiện đánh đổi phạm vi (trade-off) rõ ràng cho đợt phát hành tiếp theo',
    ],
    correctIndex: 3,
    explanation:
      'Để chống Scope Creep mà vẫn duy trì hợp tác với stakeholder, PO cần ghi nhận ý tưởng vào Product Backlog, đánh giá giá trị so với mục tiêu lõi ("Đặt đơn & Theo dõi đơn" là Must-have, còn tích điểm là tăng trưởng giai đoạn sau), và minh bạch nguyên tắc tam giác quản trị dự án (Scope – Time – Resources): muốn thêm tính năng mà giữ nguyên thời hạn thì phải cắt bỏ hạng mục khác, hoặc đưa vào phiên bản kế tiếp. Nhồi việc làm thêm giờ gây kiệt sức và bug, từ chối mà không lưu Backlog làm mất cơ hội cải tiến, còn dừng tính năng Must-have sẽ phá hỏng MVP.',
    theory:
      'Kiểm soát Scope Creep không phải là nói "không" cứng nhắc, mà là đưa yêu cầu mới vào Backlog để đánh giá Priority và thương lượng đánh đổi minh bạch (Trade-off) thay vì nhồi vào Sprint đang chạy.',
    examTip:
      'Nguyên tắc vàng xử lý Change Request giữa Sprint: ghi vào Product Backlog -> đánh giá tác động -> không tự ý phá vỡ Sprint Goal hiện tại.',
  },
  {
    id: 'MAD-MVP-25',
    topicId: 'MAD-MVP',
    difficulty: 'hard',
    keywords: ['MVP', 'Pain Point', 'Solution'],
    question:
      'Trong chiến lược kiểm chứng sớm, phương pháp "Wizard of Oz MVP" (người dùng tương tác với giao diện ứng dụng trông như tự động, nhưng phía sau nhân sự vận hành thủ công xử lý kết quả) đặc biệt hiệu quả trong tình huống nào?',
    options: [
      'Khi cần kiểm chứng xem người dùng có thực sự sẵn sàng sử dụng và trả giá cho một giải pháp phức tạp (như gợi ý lịch trình cá nhân hóa) trước khi đầu tư hàng tháng xây dựng hệ thống AI/tự động hóa',
      'Khi ứng dụng đã đạt hàng trăm nghìn lượt giao dịch mỗi phút và cần giảm độ trễ xử lý xuống dưới 50 mili-giây',
      'Khi đội ngũ muốn kiểm tra khả năng chịu tải đồng thời của cụm máy chủ cơ sở dữ liệu phân tán ở quy mô lớn',
      'Khi sản phẩm thuộc lĩnh vực ngân hàng lõi đòi hỏi tuân thủ kiểm toán tự động hóa 100% không có sự can thiệp của con người',
    ],
    correctIndex: 0,
    explanation:
      'Wizard of Oz MVP giúp kiểm chứng nhu cầu thực tế đối với giá trị đầu ra của giải pháp với chi phí kỹ thuật cực thấp: giao diện phía trước trông như một ứng dụng tự động hoàn chỉnh để quan sát hành vi tự nhiên của người dùng, còn phần "trí tuệ" phức tạp phía sau được con người xử lý thủ công ở quy mô nhỏ. Khi lượng người dùng lớn, cần độ trễ dưới 50ms, kiểm thử tải hay tuân thủ ngân hàng lõi tự động hóa, cách làm thủ công không còn phù hợp.',
    theory:
      'Các dạng MVP ít mã nguồn như Concierge MVP (làm thủ công công khai) và Wizard of Oz MVP (làm thủ công ẩn phía sau giao diện) giúp kiểm chứng giá trị Solution trước khi đầu tư tự động hóa tốn kém.',
    examTip:
      'Phân biệt nhanh: Wizard of Oz = giao diện như tự động nhưng người xử lý ngầm phía sau -> dùng để kiểm chứng nhu cầu trước khi xây AI/backend nặng.',
  },
  {
    id: 'MAD-MVP-26',
    topicId: 'MAD-MVP',
    difficulty: 'hard',
    keywords: ['Problem', 'Solution', 'Customer/User'],
    question:
      'Sau 2 tuần ra mắt MVP ứng dụng ghi chép chi tiêu cá nhân, nhóm ghi nhận 5.000 lượt tải từ chiến dịch quảng cáo, nhưng tỷ lệ người dùng quay lại ghi chép sau 7 ngày (Day-7 Retention) chỉ đạt 3% và 85% thoát ngay ở màn hình nhập giao dịch đầu tiên. Nhận định phân tích nào là chính xác nhất?',
    options: [
      'MVP đã thành công vượt mong đợi vì chỉ số 5.000 lượt tải chứng minh thị trường có nhu cầu rất lớn và nên tăng ngân sách quảng cáo ngay',
      'Tỷ lệ giữ chân thấp chỉ là biến động ngẫu nhiên nên nhóm nên bổ sung thêm 10 tính năng phân tích chứng khoán để giữ chân người dùng',
      'Tổng lượt tải là Vanity Metric (chỉ số bề nổi); Actionable Metrics (Day-7 Retention 3% và tỷ lệ rời bỏ 85%) cảnh báo giải pháp hiện tại chưa giải quyết tốt Pain Point hoặc luồng nhập liệu quá rườm rà',
      'Dữ liệu này chứng tỏ ứng dụng nên lập tức chuyển sang mô hình thu phí thuê bao hằng năm để lọc bớt người dùng miễn phí',
    ],
    correctIndex: 2,
    explanation:
      'Tổng lượt tải (Downloads) từ quảng cáo là Vanity Metric — nhìn rất ấn tượng nhưng không phản ánh người dùng có nhận được giá trị thực hay không. Các Actionable Metrics như Day-7 Retention (3%) và tỷ lệ bỏ cuộc ở bước nhập đầu tiên (85%) chỉ thẳng vào vấn đề sản phẩm (ma sát UX quá lớn hoặc chưa khớp Problem/Pain Point). Việc đổ thêm tiền quảng cáo, nhồi tính năng lạc hướng hay thu phí ngay lúc này chỉ làm tăng tốc độ thất bại.',
    theory:
      'Đo lường MVP phải dựa trên Actionable Metrics (tỷ lệ kích hoạt, hoàn thành luồng lõi, Retention) thay vì Vanity Metrics (tổng lượt tải, lượt hiển thị) để đưa ra quyết định cải tiến đúng đắn.',
    examTip:
      'Cặp đối lập kinh điển trong đề thi Lean Startup: Vanity Metrics (lượt tải, pageview) vs Actionable Metrics (Activation, Retention, Conversion).',
  },
  {
    id: 'MAD-MVP-27',
    topicId: 'MAD-MVP',
    difficulty: 'hard',
    keywords: ['User Story', 'Backlog', 'Priority'],
    question:
      'Một Epic trong Backlog là "Quản lý tìm kiếm và lọc khóa học trực tuyến" quá lớn để hoàn thành trong một Sprint. Dựa vào hai phương án tách nhỏ dưới đây, tại sao Phương án B được ưu tiên hơn trong Agile?',
    codeSnippet: `Phương án A (Tách ngang theo tầng kỹ thuật):
- Story 1: Thiết kế bảng Database và đánh chỉ mục tìm kiếm
- Story 2: Viết toàn bộ REST API tìm kiếm và lọc
- Story 3: Thiết kế giao diện màn hình tìm kiếm trên Android/iOS

Phương án B (Tách dọc theo lát cắt giá trị - Vertical Slice):
- Story 1: Người dùng tìm khóa học theo từ khóa tiêu đề (gồm đủ UI + API + DB)
- Story 2: Người dùng lọc kết quả theo danh mục môn học (gồm đủ UI + API + DB)
- Story 3: Người dùng sắp xếp kết quả theo mức độ phổ biến (gồm đủ UI + API + DB)`,
    options: [
      'Vì Phương án B giúp lập trình viên backend và lập trình viên mobile không cần giao tiếp với nhau trong suốt Sprint',
      'Vì Phương án B giảm tổng số dòng mã cần viết xuống chỉ còn một phần ba so với Phương án A',
      'Vì Phương án B chỉ yêu cầu kiểm thử ở tầng giao diện mà không cần kiểm thử cơ sở dữ liệu hay API',
      'Vì mỗi Story trong Phương án B đều tạo ra một phần tính năng hoàn chỉnh có thể demo, kiểm thử end-to-end và mang lại giá trị độc lập cho người dùng (đạt tiêu chí Valuable của INVEST)',
    ],
    correctIndex: 3,
    explanation:
      'Tách dọc (Vertical Slicing) như Phương án B đảm bảo sau mỗi Story hoàn thành, người dùng hoặc Product Owner đã có thể trải nghiệm trực tiếp một giá trị thực (ví dụ tìm theo từ khóa chạy thông suốt từ UI xuống DB), dễ dàng phát hiện lỗi tích hợp sớm và linh hoạt ưu tiên/dừng lại ở phạm vi MVP. Ngược lại, tách ngang (Horizontal Slicing) theo tầng kỹ thuật khiến các Story riêng lẻ không mang lại giá trị sử dụng nào cho đến khi tất cả hoàn thành, tăng rủi ro tích hợp vào phút chót.',
    theory:
      'Story Splitting chuẩn Agile luôn ưu tiên Vertical Slice (đi xuyên các tầng UI – Logic – Data cho một kịch bản hẹp) để mỗi User Story giữ trọn tiêu chí Valuable và Testable trong INVEST.',
    examTip:
      'Luôn chọn "Vertical Slice" (tách dọc theo kịch bản người dùng) thay vì "Horizontal Slice" (tách riêng Story chỉ làm DB hoặc chỉ làm UI).',
  },
  {
    id: 'MAD-MVP-28',
    topicId: 'MAD-MVP',
    difficulty: 'hard',
    keywords: ['Scope', 'Feature', 'MVP'],
    question:
      'Một phòng khám tư nhân đặt hàng xây dựng phiên bản MVP ứng dụng di động đặt lịch khám để giải quyết Pain Point chính là bệnh nhân phải gọi điện thoại nhiều lần bị máy bận và phải chờ lâu tại quầy. Tập hợp tính năng nào sau đây cân bằng tốt nhất giữa tính khả thi tối giản (Scope) và giá trị cốt lõi (Viable)?',
    options: [
      'Chỉ làm trang giới thiệu lịch sử phòng khám và bản đồ Google Maps chỉ đường mà không có chức năng đặt khung giờ khám',
      'Đăng ký/đăng nhập đơn giản, chọn chuyên khoa và khung giờ còn trống, xác nhận đặt lịch kèm nhắc lịch cơ bản, và cho phép hủy/đổi lịch',
      'Tích hợp gọi video khám từ xa 4K, mạng xã hội hỏi đáp bác sĩ, máy quét đơn thuốc bằng AI, thanh toán bảo hiểm quốc tế và gamification tích điểm',
      'Xây dựng đầy đủ hồ sơ bệnh án điện tử liên thông toàn quốc, hệ thống quản lý kho dược và quản trị nhân sự kế toán phòng khám trên cùng ứng dụng bệnh nhân',
    ],
    correctIndex: 1,
    explanation:
      'Tập hợp gồm đăng ký/đăng nhập đơn giản, chọn chuyên khoa và khung giờ trống, xác nhận kèm nhắc lịch và cho phép hủy/đổi lịch đi thẳng vào giải quyết Pain Point cốt lõi (đặt lịch không cần gọi điện, giảm chờ đợi) và bao phủ đủ luồng vận hành thực tế. Phương án chỉ có trang giới thiệu và bản đồ không giải quyết được vấn đề đặt lịch (thiếu tính Viable), còn hai phương án tích hợp video 4K/AI hay bệnh án liên thông toàn quốc/quản trị kho dược lại mắc lỗi phình phạm vi và Over-engineering nặng nề.',
    theory:
      'Xác định Scope cho MVP đòi hỏi loại bỏ tính năng phụ trợ không cấp thiết nhưng vẫn phải giữ trọn vẹn các bước tối thiểu để luồng nghiệp vụ cốt lõi vận hành trơn tru ngoài đời thực.',
    examTip:
      'Kiểm tra 2 cực đoan khi chọn bộ tính năng MVP: quá thiếu (không giải quyết được Pain Point) hay quá thừa (nhồi AI, mạng xã hội, quản trị nội bộ).',
  },
  {
    id: 'MAD-MVP-29',
    topicId: 'MAD-MVP',
    difficulty: 'hard',
    keywords: ['Prototype', 'Problem', 'Pain Point'],
    question:
      'Trong buổi kiểm thử khả năng sử dụng (Usability Testing) với Prototype cho ứng dụng quản lý thói quen học tiếng Anh, 8 trên 10 sinh viên bỏ cuộc giữa chừng ở màn hình khởi tạo vì phải điền 12 trường thông tin cá nhân trước khi xem thử bài học đầu tiên. Hành động tiếp theo nào thể hiện đúng tinh thần học hỏi có kiểm chứng?',
    options: [
      'Đơn giản hóa hoặc trì hoãn bước thu thập thông tin không bắt buộc (progressive onboarding) để người dùng trải nghiệm giá trị bài học đầu tiên nhanh hơn, sau đó thử nghiệm lại Prototype để đo mức cải thiện',
      'Giữ nguyên biểu mẫu 12 trường và viết thêm đoạn văn bản hướng dẫn dài 2 trang giải thích vì sao ứng dụng cần dữ liệu đó',
      'Bỏ qua ý kiến của 8 sinh viên đó vì cho rằng họ không đủ kiên nhẫn và chỉ tuyển những người dùng thích điền biểu mẫu',
      'Lập tức dừng toàn bộ dự án và kết luận sinh viên không còn nhu cầu học tiếng Anh trên thiết bị di động nữa',
    ],
    correctIndex: 0,
    explanation:
      'Phản hồi 8/10 người bỏ cuộc ở màn hình nhập liệu chỉ ra rào cản trải nghiệm (friction) ở luồng Onboarding chứ chưa kết luận rằng nhu cầu học tiếng Anh không tồn tại. Hướng xử lý đúng là cải tiến Prototype theo hướng tối giản hóa bước bắt đầu (đưa người dùng chạm tới "Aha moment" càng sớm càng tốt, chỉ xin thông tin bổ sung khi thực sự cần) rồi tiếp tục kiểm thử lại để xác nhận vấn đề đã được khắc phục.',
    theory:
      'Kiểm thử Prototype sớm giúp phát hiện điểm nghẽn (friction) trong giải pháp với chi phí sửa đổi rất thấp; cần phân biệt lỗi triển khai UX (nên tinh chỉnh) với việc vấn đề cốt lõi không tồn tại (mới cần Pivot).',
    examTip:
      'Khi Prototype gặp điểm nghẽn rõ ràng ở bước nhập liệu -> ưu tiên tinh giản luồng và kiểm thử lặp lại, không cố chấp giữ nguyên cũng không vội bỏ cả ý tưởng.',
  },
  {
    id: 'MAD-MVP-30',
    topicId: 'MAD-MVP',
    difficulty: 'hard',
    keywords: ['Backlog', 'Priority', 'Scope'],
    question:
      'Theo nguyên tắc DEEP (Detailed appropriately, Estimated, Emergent, Prioritized) trong tinh chỉnh Product Backlog (Backlog Refinement), tại sao các hạng mục nằm ở phần đáy Backlog (mức ưu tiên thấp, dự kiến làm sau nhiều tháng) KHÔNG nên được đặc tả quá chi tiết ngay từ đầu?',
    options: [
      'Vì các công cụ quản lý dự án như Jira hay Trello giới hạn tổng số ký tự mô tả trong toàn bộ Product Backlog',
      'Vì các hạng mục ưu tiên thấp sẽ tự động bị xóa khỏi hệ thống sau mỗi hai tuần nếu không có ai chỉnh sửa',
      'Vì phạm vi và yêu cầu sản phẩm sẽ liên tục thay đổi dựa trên phản hồi người dùng thực tế; đặc tả quá sớm cho các mục xa sẽ gây lãng phí công sức khi chúng có thể bị thay đổi hoặc không bao giờ cần làm',
      'Vì lập trình viên chỉ được phép đọc các hạng mục ở phần đáy Backlog sau khi toàn bộ sản phẩm đã ngừng phát triển',
    ],
    correctIndex: 2,
    explanation:
      'Chữ D trong DEEP là "Detailed appropriately" (chi tiết ở mức phù hợp): chỉ các hạng mục ở đầu Backlog sắp đưa vào 1–2 Sprint tới mới cần được chia nhỏ, ước lượng kỹ và có Acceptance Criteria đầy đủ. Những ý tưởng ở đáy Backlog nên giữ ở mức thô (Epic/Theme) vì sau khi ra mắt MVP, dữ liệu thực tế có thể khiến sản phẩm đổi hướng, làm toàn bộ công sức đặc tả quá sớm trở thành lãng phí.',
    theory:
      'Nguyên tắc DEEP (Detailed appropriately, Estimated, Emergent, Prioritized) tối ưu hóa công sức lập kế hoạch theo kiểu "Just-in-time": chi tiết hóa ở đầu Backlog và giữ linh hoạt ở phần cuối Backlog.',
    examTip:
      'Nhớ hình ảnh "tảng băng" của Backlog: đầu Backlog (ưu tiên cao) = nhỏ và cực kỳ chi tiết; đáy Backlog (ưu tiên thấp) = lớn và khái quát để tránh lãng phí.',
  },
];
