import type { RawQuestion } from '../../types/quiz';

export const MAD_MVP_QUESTIONS: readonly RawQuestion[] = [
  {
    id: 'MAD-MVP-01',
    topicId: 'MAD-MVP',
    difficulty: 'easy',
    keywords: ['Problem', 'Solution', 'Customer/User'],
    question:
      'Trong giai đoạn đầu xây dựng sản phẩm di động, tại sao nhóm phát triển cần khám phá và xác thực vấn đề (Problem Discovery) trước khi bắt tay vào thiết kế giải pháp (Solution)?',
    options: [
      'Chốt sớm kiến trúc kỹ thuật và danh sách công nghệ phù hợp ngay trước khi tiến hành khảo sát khách hàng',
      'Hoàn thiện đặc tả chi tiết cho toàn bộ luồng màn hình chính phụ nhằm ước lượng chính xác tổng chi phí dự án',
      'Xác thực nhu cầu thực của người dùng để tránh lãng phí nguồn lực xây sản phẩm không ai cần',
      'Thu thập trước toàn bộ yêu cầu thay đổi có thể phát sinh để hạn chế phải điều chỉnh sản phẩm sau khi ra mắt',
    ],
    correctIndex: 2,
    hint: 'Hãy nghĩ tới rủi ro lớn nhất khi làm sản phẩm số: tốn nhiều công sức xây dựng nhưng không giải quyết đúng nhu cầu thực.',
    explanation:
      'Khám phá vấn đề (Problem Discovery) giúp đội ngũ hiểu đúng bối cảnh và nỗi đau thực sự của Customer/User trước khi đầu tư công sức viết mã, từ đó tránh rủi ro lớn nhất là xây dựng hoàn hảo một giải pháp không ai muốn dùng. Việc chốt công nghệ trước khi khảo sát, đặc tả sớm toàn bộ màn hình phụ hay cố dự đoán hết mọi thay đổi sau ra mắt đều đi ngược lại tư duy kiểm chứng từng bước lấy người dùng làm trung tâm.',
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
      'Những khó khăn, rào cản hoặc bất tiện cụ thể mà người dùng gặp phải khi thực hiện một nhu cầu thực tế',
      'Các lỗi suy giảm hiệu năng và sự cố giao diện khiến người dùng gặp trục trặc trong phiên làm việc',
      'Khoảng trống tính năng mà đối thủ cạnh tranh đã triển khai nhưng sản phẩm của đội ngũ chưa kịp bổ sung',
      'Mức độ phản hồi tiêu cực đo được qua điểm đánh giá sao và bình luận của khách hàng trên kho ứng dụng',
    ],
    correctIndex: 0,
    hint: 'Phân biệt giữa nỗi bức xúc tồn tại trong đời sống/hành trình của người dùng với lỗi phần mềm hay chỉ số đánh giá.',
    explanation:
      'Pain Point là vấn đề, sự ma sát hoặc nỗi bức xúc thực tế mà người dùng trải qua trong hành trình hiện tại (ví dụ: phải xếp hàng lâu để đăng ký khám bệnh hoặc mất thời gian đối chiếu chi tiêu thủ công). Sự cố hiệu năng/giao diện là khiếm khuyết kỹ thuật (bug), khoảng trống so với đối thủ là phân tích cạnh tranh (feature gap), còn điểm đánh giá sao là tín hiệu phản hồi chứ không định nghĩa trực tiếp Pain Point.',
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
      'Phiên bản nguyên mẫu giao diện tương tác mô phỏng luồng màn hình chính để trình diễn và xin phê duyệt nội bộ',
      'Phiên bản đầu tiên tích hợp toàn bộ tính năng của lộ trình nhưng lược bỏ giai đoạn tối ưu và kiểm thử sâu',
      'Phiên bản cắt giảm chi phí thiết kế và chấp nhận nhiều lỗi chức năng nhỏ miễn sao đưa lên kho sớm nhất',
      'Phiên bản tối giản nhưng chạy ổn định, đủ tính năng lõi để tạo giá trị cho người dùng sớm và thu dữ liệu kiểm chứng',
    ],
    correctIndex: 3,
    hint: 'Hãy tách nghĩa hai chữ trong tên gọi: "Minimum" nhấn mạnh phạm vi gọn, còn "Viable" đòi hỏi sản phẩm phải dùng được thật.',
    explanation:
      'MVP nhấn mạnh đồng thời hai yếu tố: "Minimum" (phạm vi tối giản, chỉ giữ tính năng cốt lõi) và "Viable" (khả thi, chạy ổn định và thực sự giải quyết được vấn đề lõi cho người dùng thật) nhằm mục đích học hỏi sớm từ thị trường. Nguyên mẫu giao diện trình diễn nội bộ là Prototype; tích hợp toàn bộ lộ trình đi ngược tinh thần tối giản; còn bản nhiều lỗi chức năng không đạt "Viable" và làm sai lệch dữ liệu kiểm chứng.',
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
      'Prototype chỉ kiểm chứng khả thi kỹ thuật của hệ thống, còn MVP chỉ đánh giá mức độ thẩm mỹ giao diện',
      'Prototype mô phỏng ý tưởng và luồng giao diện sớm, còn MVP là phần mềm hoạt động thật phát hành cho người dùng cuối',
      'Prototype luôn xây dựng bằng mã nguồn production tối giản, còn MVP là bản mở rộng đã tích hợp đầy đủ mọi tính năng thương mại',
      'Prototype dùng để kiểm thử hiệu năng với nhóm nội bộ, còn MVP chỉ phục vụ buổi gọi vốn trước khi thiết kế màn hình',
    ],
    correctIndex: 1,
    hint: 'So sánh mức độ hoàn thiện và mục đích sử dụng: cái nào dừng ở mô phỏng trải nghiệm, cái nào đã vận hành thật ngoài thị trường?',
    explanation:
      'Prototype (như wireframe giấy hoặc bản click-through trên Figma) là mô hình trực quan nhanh giúp kiểm tra luồng tương tác và ý tưởng giải pháp với chi phí thấp trước khi viết mã production. Ngược lại, MVP là phần mềm hoạt động thật được đưa tới tay người dùng thực để đo lường hành vi sử dụng. Kiểm chứng khả thi kỹ thuật là vai trò của PoC, còn bản tích hợp đầy đủ tính năng thương mại vượt quá phạm vi tối giản của MVP.',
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
      'Xác định các ràng buộc kỹ thuật, dịch vụ thông báo đẩy và cơ chế lưu trữ mà đội phát triển cần tuân thủ',
      'Mô tả chi tiết điều kiện đầu vào và kịch bản kiểm thử chấp nhận bắt buộc để QA nghiệm thu tính năng',
      'Làm rõ mục tiêu và giá trị người dùng muốn đạt được, giải thích lý do tồn tại của tính năng',
      'Làm căn cứ để Product Owner ước lượng trực tiếp số điểm story point và phân công nhân sự triển khai',
    ],
    correctIndex: 2,
    hint: 'Đối chiếu mẫu User Story với bộ ba câu hỏi Who – What – Why: mệnh đề cuối cùng trả lời cho câu hỏi nào?',
    explanation:
      'Mệnh đề "so that..." giải thích động cơ và giá trị (Why) đằng sau yêu cầu (What) của một vai trò người dùng (Who). Khi hiểu rõ lợi ích mong muốn, nhóm phát triển có thể đề xuất giải pháp kỹ thuật hoặc UX tối ưu hơn thay vì làm máy móc. Ràng buộc kỹ thuật hay phân công nhân sự không nằm trong câu User Story, còn kịch bản nghiệm thu chi tiết thuộc về Acceptance Criteria đi kèm.',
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
      'Danh sách động tập hợp các hạng mục công việc sắp xếp theo ưu tiên và liên tục cập nhật theo phản hồi mới',
      'Bản đặc tả phạm vi cố định đã chốt với khách hàng, không thay đổi thứ tự hạng mục cho đến khi kết thúc dự án',
      'Danh sách tác vụ kỹ thuật chi tiết mà đội lập trình cam kết hoàn thành trọn vẹn trong phạm vi một Sprint duy nhất',
      'Tập hợp các tính năng đã hoàn tất thiết kế giao diện, chỉ chờ lập trình viên triển khai mã nguồn',
    ],
    correctIndex: 0,
    hint: 'Nhớ hai tính chất nền tảng của Product Backlog trong Scrum: khả năng thích ứng khi có thông tin mới và trật tự thực hiện.',
    explanation:
      'Product Backlog là danh sách duy nhất, có thứ tự ưu tiên (ordered list) tập hợp mọi tính năng, cải tiến và sửa lỗi cần làm cho sản phẩm. Nó mang tính sống động (living artifact), liên tục được tinh chỉnh khi đội ngũ học hỏi thêm từ người dùng. Nó không bất biến như hợp đồng kiểu Waterfall, không bị giới hạn trong một Sprint duy nhất (đó là Sprint Backlog), và chứa cả những ý tưởng thô chưa thiết kế giao diện.',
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
      'Could-have (Có thì tốt, giúp gia tăng trải nghiệm nhưng có thể lược bỏ ngay khi thời gian bị siết chặt)',
      'Must-have (Bắt buộc phải có; nếu thiếu thì phiên bản phát hành không khả thi hoặc mất hoàn toàn giá trị lõi)',
      'Should-have (Quan trọng với người dùng nhưng không sống còn ngay, có thể dùng giải pháp tạm thời thay thế)',
      'Won\'t-have this time (Thống nhất chưa làm trong đợt phát hành này để bảo vệ tiến độ và phạm vi hiện tại)',
    ],
    correctIndex: 1,
    hint: 'Trong bốn mức phân loại của MoSCoW, hãy tìm nhóm đại diện cho các yêu cầu không thể thương lượng của đợt phát hành.',
    explanation:
      'Trong MoSCoW (Must-have, Should-have, Could-have, Won\'t-have), nhóm Must-have đại diện cho các yêu cầu không thể thương lượng (non-negotiable) của phiên bản hiện tại; thiếu bất kỳ mục nào trong Must-have sẽ khiến MVP thất bại hoặc không hoạt động được. Should-have có mức quan trọng đứng sau và có thể dùng giải pháp tạm, Could-have là phần bổ sung nếu dư thời gian, còn Won\'t-have được chủ động loại ra khỏi đợt này để kiểm soát Scope.',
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
      'Việc chủ động cắt giảm các tính năng phụ trợ ở giai đoạn cuối để kịp tiến độ phát hành bản MVP đúng hạn',
      'Việc chia nhỏ một Epic lớn thành nhiều User Story độc lập khiến tổng số hạng mục trong Backlog tăng lên nhanh chóng',
      'Việc thay đổi thứ tự ưu tiên giữa các tính năng đã chốt trong Product Backlog sau khi thu thập dữ liệu kiểm chứng mới',
      'Việc liên tục phát sinh yêu cầu mới ngoài kế hoạch ban đầu mà không điều chỉnh tương xứng thời gian và nguồn lực',
    ],
    correctIndex: 3,
    hint: 'Từ khóa "creep" mô tả sự mở rộng âm thầm và mất kiểm soát so với cam kết ban đầu về thời hạn và nhân lực.',
    explanation:
      'Scope Creep xảy ra khi phạm vi dự án liên tục mở rộng trong lúc đang triển khai mà không đi kèm điều chỉnh tương xứng về thời hạn, nhân lực hay cắt bỏ hạng mục khác, dẫn đến trễ tiến độ, quá tải nhóm và suy giảm chất lượng MVP. Cắt giảm tính năng phụ là quản trị phạm vi chủ động (descoping), chia nhỏ Epic là Backlog Refinement, còn sắp xếp lại thứ tự ưu tiên là hoạt động bình thường trong Agile khi không nhồi thêm khối lượng vượt quá khả năng.',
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
      'Nhà trường là Customer (bên quyết định mua và trả phí), còn phụ huynh là End User (người dùng app hằng ngày)',
      'Phụ huynh là Customer vì họ trực tiếp cài đặt và sử dụng ứng dụng, còn nhà trường là End User vì họ sở hữu dữ liệu vận hành',
      'Cả nhà trường và phụ huynh đều là Customer theo mô hình B2C, còn tài xế xe buýt mới là End User duy nhất của hệ thống',
      'Nhà trường vừa là Customer vừa là End User chính, còn phụ huynh chỉ đóng vai trò bên liên quan gián tiếp nhận thông báo',
    ],
    correctIndex: 0,
    hint: 'Hãy tách bạch hai vai trò quen thuộc trong mô hình B2B2C: ai là người chi trả hợp đồng và ai là người trực tiếp cầm điện thoại thao tác?',
    explanation:
      'Trong nhiều mô hình B2B hoặc B2B2C trên di động, Customer là bên có quyền quyết định mua và chi trả (nhà trường), trong khi End User là người trực tiếp tương tác hằng ngày với ứng dụng (phụ huynh, tài xế). Sản phẩm muốn thành công cần giải quyết Pain Point của cả hai phía: đủ giá trị quản lý để Customer mua và đủ dễ dùng để End User gắn bó. Các nhận định còn lại đảo ngược hai khái niệm hoặc xem nhẹ vai trò sử dụng trực tiếp của phụ huynh.',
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
      'Tối đa hóa số lượng tính năng hoàn thiện trong vòng lặp đầu để sớm đạt doanh thu ổn định từ người dùng đại chúng',
      'Chuẩn hóa toàn bộ kiến trúc hệ thống và hạ tầng chịu tải lớn ngay từ bản đầu nhằm hạn chế chi phí tái cấu trúc về sau',
      'Rút ngắn tối đa thời gian hoàn thành một vòng lặp để kiểm chứng giả thuyết sản phẩm bằng dữ liệu thực tế',
      'Hoàn thiện bộ tài liệu đặc tả yêu cầu đầy đủ ở pha đầu để hạn chế thay đổi trong các vòng lặp sau',
    ],
    correctIndex: 2,
    hint: 'Lean Startup coi sản phẩm ban đầu như một chuỗi giả thuyết; MVP được tạo ra để tối ưu hóa tốc độ cho điều gì?',
    explanation:
      'Vòng lặp Build – Measure – Learn nhấn mạnh tốc độ học hỏi có kiểm chứng (Validated Learning): xây dựng nhanh phiên bản đủ dùng (MVP), đo lường phản ứng thực của người dùng (Measure) và rút ra quyết định giữ nguyên hướng hay chuyển hướng (Learn). Việc dồn quá nhiều tính năng, tối ưu hạ tầng chịu tải sớm hay khóa chặt đặc tả từ đầu đều kéo dài chu kỳ vòng lặp khi giả thuyết lõi chưa được xác thực.',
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
      '"Bạn có thấy ý tưởng ứng dụng tự động chia hóa đơn bằng camera trên điện thoại của tụi mình rất tiện lợi không?"',
      '"Nếu tụi mình phát hành ứng dụng này tháng sau với giá 29.000đ/tháng, bạn có sẵn sàng trả phí không?"',
      '"Theo bạn, một ứng dụng chia tiền nhóm lý tưởng trong tương lai nên tích hợp thêm những tính năng thông minh nào?"',
      '"Lần gần nhất đi ăn cùng nhóm bạn, các bạn đã tính và thu tiền từng người như thế nào, và bước nào gây bất tiện nhất?"',
    ],
    correctIndex: 3,
    hint: 'Theo nguyên tắc The Mom Test, bằng chứng đáng tin cậy nhất đến từ hành vi thực đã xảy ra hay từ lời khen và dự đoán tương lai?',
    explanation:
      'Theo nguyên tắc phỏng vấn khám phá (The Mom Test), câu hỏi xoay quanh hành vi thực tế trong quá khứ ("lần gần nhất bạn đã làm thế nào...") giúp thu thập bằng chứng khách quan về Pain Point và cách người dùng đang xoay xở. Ba câu hỏi còn lại đều dẫn dắt hoặc đặt giả định tương lai: người được phỏng vấn dễ trả lời xã giao ("rất tiện", "sẽ mua") hoặc liệt kê tính năng tưởng tượng không phản ánh nhu cầu thực.',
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
    hint: 'Hãy đối chiếu từng bước với mục tiêu kiểm chứng: bước nào kiểm tra khả thi kỹ thuật, bước nào thử luồng UX, bước nào kiểm chứng giá trị thật?',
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
      'US-02, vì các tính từ "thật đẹp", "mượt mà", "đẳng cấp" mang tính chủ quan, không có ngưỡng đo đạt/trượt',
      'US-01, vì tính năng lọc theo khoảng giá phụ thuộc trực tiếp vào dữ liệu động nên khó viết tiêu chí nghiệm thu cố định',
      'US-03, vì ràng buộc mốc thời gian 60 giây cho mã OTP quá cụ thể về kỹ thuật, làm mất tính linh hoạt thương lượng',
      'US-04, vì đối tượng chủ quán thuộc nhóm quản trị vận hành và định dạng tệp CSV không thuộc phạm vi trải nghiệm di động',
    ],
    correctIndex: 0,
    hint: 'Hãy xem Story nào chứa những từ mô tả cảm tính khiến QA và lập trình viên không thể thống nhất tiêu chí Đạt hay Không đạt.',
    explanation:
      'US-02 sử dụng các mô tả cảm tính ("thật đẹp", "mượt mà", "đẳng cấp") mà không có ngưỡng định lượng hay hành vi cụ thể, khiến QA và lập trình viên không thể thống nhất khi nào tính năng hoàn thành (vi phạm Testable và Estimable). Ngược lại, US-01 có thể kiểm thử bằng bộ dữ liệu mẫu cố định, mốc 60 giây ở US-03 là yêu cầu chất lượng đo được rất tốt cho kiểm thử, và US-04 mô tả rõ đầu ra tệp CSV có thể xác minh khách quan.',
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
      'Mô tả đầy đủ thiết kế kiến trúc cơ sở dữ liệu và hợp đồng cấu trúc JSON giữa ứng dụng di động với máy chủ',
      'Ghi nhận danh sách lỗi tồn đọng và kịch bản kiểm thử hồi quy của các phiên bản phát hành trước',
      'Làm rõ ranh giới hoàn thành, các tình huống biên cần xử lý và tạo căn cứ thống nhất giữa PO, Dev và QA',
      'Quy định chi tiết ngôn ngữ lập trình, thư viện UI và công cụ kiểm thử tự động mà đội phát triển phải áp dụng',
    ],
    correctIndex: 2,
    hint: 'Đoạn Given – When – Then mô tả hành vi mong đợi từ góc nhìn nghiệp vụ nhằm giúp các vai trò trong nhóm thống nhất điều gì?',
    explanation:
      'Acceptance Criteria (thường viết theo dạng Given – When – Then hoặc danh sách kiểm tra) cụ thể hóa điều kiện để một User Story được chấp nhận là "Done", làm rõ kịch bản chính lẫn trường hợp biên (như mã hết hạn), giúp PO, Dev và QA cùng chung một hiểu biết về phạm vi. Nó không thay thế thiết kế DB/JSON API, không phải nhật ký lỗi phiên bản cũ và không áp đặt ngôn ngữ hay framework kiểm thử cụ thể.',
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
      'Product Backlog chỉ lưu các yêu cầu tính năng mới chưa ước lượng; Sprint Backlog lưu toàn bộ lỗi kỹ thuật phát sinh trong toàn bộ dự án',
      'Product Backlog gồm toàn bộ hạng mục ưu tiên do PO quản lý; Sprint Backlog là tập con cam kết cho một Sprint do đội phát triển quản lý',
      'Product Backlog do đội phát triển tự cập nhật hằng ngày theo tiến độ viết mã; Sprint Backlog do Product Owner điều chỉnh trực tiếp giữa Sprint',
      'Product Backlog chỉ dùng cho giai đoạn lập kế hoạch ban đầu; Sprint Backlog thay thế hoàn toàn nó khi nhóm bắt đầu lập trình',
    ],
    correctIndex: 1,
    hint: 'Hãy đối chiếu hai trục so sánh trong Scrum: phạm vi bao phủ (cả sản phẩm hay một vòng lặp) và ai là người chịu trách nhiệm sở hữu.',
    explanation:
      'Product Backlog bao quát toàn bộ sản phẩm (tính năng, cải tiến, sửa lỗi), được sắp xếp theo Priority và thuộc trách nhiệm quản lý của Product Owner trong suốt vòng đời sản phẩm. Trong Sprint Planning, đội phát triển chọn tập con ưu tiên cao phù hợp năng lực để đưa vào Sprint Backlog kèm kế hoạch thực hiện và tự quản lý danh sách đó trong Sprint. Các nhận định còn lại đều nhầm lẫn vai trò sở hữu hoặc phạm vi tồn tại của hai loại Backlog.',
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
    codeSnippet: `Tính năng                 | Reach | Impact | Confidence | Effort (tuần-người)
F1. Đăng nhập nhanh OTP   | 1000  |   3    |    90%     |        2
F2. Đổi giao diện 5 màu   |  800  |   1    |    80%     |        2
F3. Đặt lịch khám 1 chạm  | 1200  |   3    |    80%     |        1.5
F4. Trợ lý AI tư vấn bệnh |  500  |   3    |    40%     |        6`,
    options: [
      'F1 (Đăng nhập nhanh OTP) với điểm RICE = 1350',
      'F2 (Đổi giao diện 5 màu) với điểm RICE = 320',
      'F4 (Trợ lý AI tư vấn bệnh) với điểm RICE = 100',
      'F3 (Đặt lịch khám 1 chạm) với điểm RICE = 1920',
    ],
    correctIndex: 3,
    hint: 'Quy đổi Confidence sang số thập phân (ví dụ 80% = 0.8), tính tích ba yếu tố ở tử số rồi chia cho Effort ở mẫu số.',
    explanation:
      'Áp dụng công thức RICE = (Reach × Impact × Confidence) / Effort: F1 = (1000 × 3 × 0.9) / 2 = 1350; F2 = (800 × 1 × 0.8) / 2 = 320; F3 = (1200 × 3 × 0.8) / 1.5 = 2880 / 1.5 = 1920; F4 = (500 × 3 × 0.4) / 6 = 100. Tính năng F3 (Đặt lịch khám 1 chạm) đạt điểm cao nhất (1920) nhờ lượng người tiếp cận lớn, tác động cao, độ tự tin tốt và công sức triển khai thấp, rất phù hợp để ưu tiên trong MVP.',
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
      'Ưu tiên đưa Quick Wins vào MVP ngay và loại bỏ hoặc hoãn dài hạn nhóm Time Sinks',
      'Triển khai trước nhóm Time Sinks vì độ phức tạp cao cần nhiều thời gian, sau đó mới bổ sung Quick Wins',
      'Phân bổ nguồn lực song song hai nhóm theo tỷ lệ cân bằng nhằm bảo đảm độ phủ tính năng cho bản phát hành',
      'Giữ lại nhóm Time Sinks cho MVP để tạo rào cản kỹ thuật khác biệt mà các đối thủ cạnh tranh khó sao chép',
    ],
    correctIndex: 0,
    hint: 'Với ngân sách và thời gian hạn hẹp của MVP, mục tiêu là tối đa hóa giá trị người dùng trên mỗi đơn vị công sức bỏ ra.',
    explanation:
      'Ma trận Value vs. Effort giúp tối ưu hóa tỷ suất sinh lời trên công sức phát triển: Quick Wins (High Value, Low Effort) mang lại giá trị lớn cho người dùng với chi phí thấp nên luôn được ưu tiên hàng đầu cho MVP; ngược lại, Time Sinks / Money Pits (Low Value, High Effort) tiêu tốn nhiều tài nguyên nhưng lợi ích nhỏ nên cần loại bỏ khỏi Scope. Làm Time Sinks trước, chia đều nhân lực hay giữ chúng để tạo rào cản kỹ thuật đều làm chậm ngày ra mắt mà không cải thiện giá trị lõi.',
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
      'Giảm thiểu rủi ro kỹ thuật vì wireframe giấy dễ dàng chuyển đổi trực tiếp sang bố cục giao diện trên Android và iOS',
      'Đảm bảo độ chính xác cao nhất về mặt tương tác cảm ứng và hiệu ứng chuyển cảnh ngay từ vòng kiểm thử đầu tiên',
      'Chi phí tạo và sửa thấp, đồng thời giúp người dùng tập trung góp ý thẳng vào luồng nghiệp vụ thay vì màu sắc',
      'Rút ngắn quá trình duyệt giao diện cuối cùng vì bản phác thảo đơn giản đủ thay thế thiết kế chi tiết',
    ],
    correctIndex: 2,
    hint: 'Khi ý tưởng còn nhiều khả năng phải bỏ đi làm lại, mức độ chi tiết thấp mang lại lợi thế gì về chi phí và tâm lý người góp ý?',
    explanation:
      'Low-fidelity Prototype cho phép vẽ nhanh, thử nghiệm nhanh và mạnh dạn loại bỏ phương án sai mà không tiếc công sức (tránh Sunk Cost Fallacy). Ngoài ra, vẻ ngoài phác thảo giúp người dùng tập trung phản hồi vào cấu trúc thông tin và luồng giải quyết Pain Point thay vì sa đà vào màu sắc hay chi tiết thẩm mỹ. Wireframe giấy không tự chuyển đổi thành giao diện production, không mô phỏng chính xác hiệu ứng chuyển cảnh, và không thay thế thiết kế chi tiết ở giai đoạn sau.',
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
      'Luôn xây dựng hoàn thiện từng thành phần kỹ thuật cốt lõi riêng lẻ trước khi lắp ghép thành sản phẩm',
      'Bắt đầu bằng sản phẩm giá rẻ chất lượng thấp rồi mới nâng cấp dần độ ổn định ở các đợt phát hành sau',
      'Chỉ bàn giao sản phẩm ra thị trường khi toàn bộ bộ phận của phiên bản mục tiêu đã được hoàn thiện đủ',
      'Mỗi phiên bản đều là một lát cắt hoàn chỉnh dùng được ngay để giải quyết nhu cầu lõi và thu phản hồi sớm',
    ],
    correctIndex: 3,
    hint: 'So sánh điểm khác biệt giữa việc đưa cho khách một chiếc bánh xe rời rạc với việc đưa một chiếc ván trượt ngay ở bước đầu tiên.',
    explanation:
      'Ở Cách 1, người dùng không thể sử dụng một chiếc bánh xe rời rạc để di chuyển cho đến tận khi toàn bộ ô tô hoàn thiện (rủi ro cao nếu nhu cầu thay đổi). Cách 2 minh họa nguyên tắc xây dựng MVP theo lát cắt giá trị hoàn chỉnh: ngay từ ván trượt, người dùng đã giải quyết được nhu cầu cốt lõi "đi từ điểm A đến điểm B", giúp đội ngũ học hỏi sớm rằng họ thực sự cần gì ở bước nâng cấp tiếp theo. MVP không phải là bản chất lượng kém mà là giải pháp tối giản nhưng trọn vẹn.',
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
      'MVP là bản thử nghiệm nội bộ chỉ chạy trên máy ảo; MMP là phiên bản đầu tiên được phép đưa lên kho ứng dụng',
      'MVP kiểm chứng giả thuyết với người dùng sớm để học hỏi; MMP đạt đủ độ hoàn thiện và giá trị để thương mại hóa rộng rãi',
      'MVP bao gồm số lượng tính năng rộng hơn để thử nhiều ý tưởng; MMP thu gọn lại chỉ giữ các chức năng sinh doanh thu',
      'MMP được phát hành trước để khảo sát mức độ sẵn sàng chi trả; MVP được xây dựng sau nhằm tối ưu hóa kiến trúc lõi',
    ],
    correctIndex: 1,
    hint: 'Đối chiếu mục đích của hai chữ cái khác nhau giữa hai thuật ngữ: "Viable" (khả thi để kiểm chứng) và "Marketable" (đủ sẵn sàng bán ra thị trường).',
    explanation:
      'MVP ra đời với mục tiêu chính là kiểm chứng giả thuyết (Learning) ở nhóm người dùng tiên phong (early adopters) với tập tính năng tinh gọn nhất, và vẫn có thể phát hành thực tế cho nhóm thử nghiệm. Sau khi các giả thuyết lõi đã được chứng minh, sản phẩm được hoàn thiện thêm về trải nghiệm, tính ổn định và giá trị bán hàng để trở thành MMP — phiên bản nhỏ nhất sẵn sàng tung ra thị trường đại chúng để thương mại hóa. Do đó MMP luôn đi sau và có độ hoàn thiện cao hơn MVP.',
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
      'Người dùng sẽ bất mãn và nhanh chóng rời bỏ ứng dụng dù có nhiều tính năng Delighter hấp dẫn',
      'Người dùng vẫn chấp nhận sử dụng ổn định nếu đội ngũ bù đắp bằng các tính năng Delighter sáng tạo và giao diện đẹp',
      'Mức độ hài lòng chỉ giảm nhẹ ở nhóm khách hàng khó tính vì nhóm Basic chủ yếu ảnh hưởng ở giai đoạn mở rộng quy mô',
      'Tỷ lệ kích hoạt ban đầu vẫn tăng cao nhờ màn hình tối giản, còn nhóm Basic có thể bổ sung dần sau khi thu thập phản hồi',
    ],
    correctIndex: 0,
    hint: 'Trong mô hình Kano, nhóm Must-be là ngưỡng kỳ vọng tối thiểu mặc định; hãy suy luận điều gì xảy ra khi kỳ vọng nền tảng này bị thiếu.',
    explanation:
      'Trong mô hình Kano, nhóm Basic (Must-be) là những yếu tố hiển nhiên mà người dùng mặc định sản phẩm phải có: nếu có đủ, họ xem là bình thường (không làm tăng đột biến sự hài lòng), nhưng nếu thiếu sẽ gây thất vọng nặng nề và khiến họ từ bỏ ngay lập tức. Tính năng Delighter hay giao diện đẹp không bao giờ bù đắp được cho việc thiếu nhóm Basic, và cũng không thể trì hoãn nhóm này sang các đợt sau khi tung MVP.',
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
      'Phân chia tự động các User Story thành nhóm tác vụ theo từng tầng kiến trúc UI, Logic và Data để dễ chia việc',
      'Loại bỏ bước sắp xếp thứ tự ưu tiên vì toàn bộ các bước trên bản đồ đều bắt buộc hoàn thành trong Sprint đầu',
      'Sắp xếp hành trình người dùng theo trục ngang và ưu tiên theo trục dọc để cắt lát phát hành MVP trọn luồng',
      'Gắn trực tiếp từng User Story với tiến độ bàn giao mã nguồn của từng lập trình viên trong nhóm',
    ],
    correctIndex: 2,
    hint: 'Backlog phẳng chỉ có một chiều ưu tiên nên dễ bỏ sót mắt xích; hãy nghĩ xem chiều thứ hai mà Story Mapping bổ sung là gì.',
    explanation:
      'Backlog phẳng dễ khiến nhóm mất cái nhìn tổng thể và quên mắt xích quan trọng trong hành trình sử dụng. User Story Mapping tổ chức theo 2 chiều: trục ngang là chuỗi hoạt động nối tiếp nhau của người dùng (Backbone), trục dọc xếp các User Story từ thiết yếu nhất ở trên xuống nâng cao ở dưới. Nhờ đó, nhóm dễ dàng vẽ đường cắt ngang để chọn lát cắt đầu tiên (MVP) đảm bảo trọn vẹn luồng end-to-end. Nó không chia việc theo tầng kỹ thuật, không bỏ qua ưu tiên và không phải bảng phân công cá nhân.',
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
      'Tự xây dựng hệ thống chat thời gian thực, ví điện tử nội bộ và phát triển song song hai ứng dụng Native Android lẫn iOS',
      'Tập trung luồng tìm và đặt sân cốt lõi, tận dụng dịch vụ sẵn có như Firebase Auth và chọn giải pháp phát triển gọn nhẹ',
      'Ưu tiên làm tính năng cộng đồng chia sẻ video và bảng xếp hạng trước để tạo độ phủ truyền thông rồi mới làm đặt sân',
      'Dành phần lớn thời gian thiết kế kiến trúc microservices chịu tải cao trước khi xây giao diện để tránh phải sửa về sau',
    ],
    correctIndex: 1,
    hint: 'Với 2 lập trình viên trong 6 tuần, đâu là phần tạo giá trị khác biệt bắt buộc tự làm và đâu là phần nên tái sử dụng hoặc hoãn lại?',
    explanation:
      'Với nguồn lực 2 lập trình viên trong 6 tuần, chiến lược MVP hợp lý là dồn toàn lực vào luồng tạo giá trị cốt lõi (tìm sân, xem giờ trống, đặt lịch), áp dụng nguyên tắc "Buy/Reuse over Build" cho thành phần phụ trợ (như Firebase Auth/Push Notification) và chọn 1 nền tảng hoặc Cross-platform gọn nhẹ. Tự xây chat/ví điện tử song song 2 app Native, làm tính năng cộng đồng lệch trọng tâm hay thiết kế microservices chịu tải sớm đều là Over-engineering khiến dự án trễ hạn.',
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
      'Chấp nhận bổ sung ngay vào Sprint hiện tại và tăng ca để hoàn thành song song mà không phải cắt giảm hạng mục Must-have nào',
      'Từ chối trực tiếp và không ghi nhận vào Backlog vì phạm vi MVP đã được chốt cứng kể từ buổi khởi động ở tuần đầu tiên',
      'Tạm hoãn một phần tính năng theo dõi trạng thái đơn hàng để ưu tiên làm bảng xếp hạng nhằm đáp ứng sớm kỳ vọng nhà tài trợ',
      'Ghi nhận vào Product Backlog, trao đổi minh bạch tác động tiến độ và đề xuất giữ nguyên mục tiêu MVP hoặc đánh đổi phạm vi rõ ràng',
    ],
    correctIndex: 3,
    hint: 'Khi nhận yêu cầu thay đổi giữa Sprint, hãy cân bằng giữa việc lắng nghe stakeholder và bảo vệ Sprint Goal theo tam giác Phạm vi – Thời gian – Nguồn lực.',
    explanation:
      'Để chống Scope Creep mà vẫn duy trì hợp tác với stakeholder, PO cần ghi nhận ý tưởng vào Product Backlog, đánh giá giá trị so với mục tiêu lõi ("Đặt đơn & Theo dõi đơn" là Must-have, còn tích điểm là tăng trưởng giai đoạn sau), và minh bạch nguyên tắc đánh đổi (Scope – Time – Resources) cho đợt phát hành tiếp theo. Nhồi việc tăng ca dễ sinh bug và kiệt sức; bác bỏ mà không lưu Backlog đánh mất ý tưởng hợp lệ; còn hoãn tính năng Must-have sẽ phá vỡ tính khả thi của MVP.',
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
      'Khi cần kiểm chứng nhu cầu thật với giải pháp phức tạp trước khi tốn nhiều tháng xây dựng hệ thống AI tự động hóa',
      'Khi sản phẩm đã có hàng chục nghìn người dùng hoạt động đồng thời và cần tối ưu độ trễ phản hồi API xuống mức mili-giây',
      'Khi đội ngũ cần đánh giá khả năng mở rộng ngang và chịu tải của cụm cơ sở dữ liệu phân tán trong môi trường vận hành thật',
      'Khi giải pháp thuộc lĩnh vực tài chính lõi yêu cầu mọi giao dịch phải tự động hóa hoàn toàn và tuân thủ kiểm toán nghiêm ngặt',
    ],
    correctIndex: 0,
    hint: 'Hãy nghĩ đến lợi thế lớn nhất của việc "giả lập tự động bằng con người phía sau": nó giúp bạn tiết kiệm khoản đầu tư nào khi chưa chắc người dùng có cần không?',
    explanation:
      'Wizard of Oz MVP giúp kiểm chứng nhu cầu thực tế đối với giá trị đầu ra của giải pháp với chi phí kỹ thuật cực thấp: giao diện phía trước trông như một ứng dụng tự động hoàn chỉnh để quan sát hành vi tự nhiên của người dùng, còn phần "trí tuệ" phức tạp phía sau được con người xử lý thủ công ở quy mô nhỏ. Khi lượng người dùng lên tới hàng chục nghìn, cần tối ưu độ trễ mili-giây, thử tải cơ sở dữ liệu hay tuân thủ kiểm toán tự động tài chính lõi, vận hành thủ công không thể đáp ứng.',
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
      '5.000 lượt tải trong 2 tuần chứng tỏ nhu cầu thị trường đã được xác thực, nên tăng ngân sách quảng cáo để mở rộng quy mô sớm',
      'Retention thấp chủ yếu do MVP còn quá ít tính năng nâng cao, nên bổ sung ngay biểu đồ phân tích đầu tư và quản lý danh mục tài sản',
      'Lượt tải là Vanity Metric; Day-7 Retention 3% và tỷ lệ rời bỏ 85% cảnh báo giải pháp chưa khớp Pain Point hoặc UX quá rườm rà',
      'Tỷ lệ rời bỏ cao chứng tỏ tập người dùng miễn phí không chất lượng, cần áp dụng gói thu phí thuê bao ngay để sàng lọc khách hàng',
    ],
    correctIndex: 2,
    hint: 'Phân biệt giữa chỉ số bề nổi (Vanity Metrics) chỉ phản ánh chi tiêu quảng cáo với chỉ số hành động (Actionable Metrics) phản ánh giá trị thực.',
    explanation:
      'Tổng lượt tải (Downloads) từ quảng cáo là Vanity Metric — nhìn rất ấn tượng nhưng không phản ánh người dùng có nhận được giá trị thực hay không. Các Actionable Metrics như Day-7 Retention (3%) và tỷ lệ bỏ cuộc ở bước nhập đầu tiên (85%) chỉ thẳng vào vấn đề sản phẩm (ma sát UX quá lớn hoặc chưa khớp Problem/Pain Point). Tăng ngân sách quảng cáo, nhồi thêm tính năng đầu tư lạc hướng hay thu phí ngay lúc này đều không giải quyết nguyên nhân gốc rễ.',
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
      'Một Epic trong Backlog là "Quản lý tìm kiếm và lọc khóa học trực tuyến" quá lớn để hoàn thành trong một Sprint. Dựa vào hai cách tách nhỏ dưới đây, tại sao Cách 2 được ưu tiên hơn trong Agile?',
    codeSnippet: `Cách 1 (Tách ngang theo tầng kỹ thuật):
- Story 1: Thiết kế bảng Database và đánh chỉ mục tìm kiếm
- Story 2: Viết toàn bộ REST API tìm kiếm và lọc
- Story 3: Thiết kế giao diện màn hình tìm kiếm trên Android/iOS

Cách 2 (Tách dọc theo lát cắt giá trị - Vertical Slice):
- Story 1: Người dùng tìm khóa học theo từ khóa tiêu đề (gồm đủ UI + API + DB)
- Story 2: Người dùng lọc kết quả theo danh mục môn học (gồm đủ UI + API + DB)
- Story 3: Người dùng sắp xếp kết quả theo mức độ phổ biến (gồm đủ UI + API + DB)`,
    options: [
      'Giúp nhóm backend và nhóm mobile làm việc hoàn toàn tách biệt mà không cần thống nhất hợp đồng API trong suốt Sprint',
      'Giảm đáng kể tổng khối lượng mã nguồn và số lượng bảng cơ sở dữ liệu cần xây dựng so với phương án tách theo từng tầng',
      'Cho phép đội ngũ hoàn tất toàn bộ khâu thiết kế kiến trúc dữ liệu dùng chung ngay từ Story đầu tiên mà không cần chỉnh sửa',
      'Mỗi Story tạo ra phần tính năng hoàn chỉnh có thể demo, kiểm thử end-to-end và mang lại giá trị độc lập (đạt tiêu chí Valuable)',
    ],
    correctIndex: 3,
    hint: 'Hãy kiểm tra xem nếu Sprint kết thúc sau khi xong Story 1, cách tách nào đã tạo ra một phần mềm dùng thử được ngay cho người dùng.',
    explanation:
      'Tách dọc (Vertical Slicing) như Cách 2 đảm bảo sau mỗi Story hoàn thành, người dùng hoặc Product Owner đã có thể trải nghiệm trực tiếp một giá trị thực (ví dụ tìm theo từ khóa chạy thông suốt từ UI xuống DB), phát hiện sớm lỗi tích hợp và linh hoạt dừng ở phạm vi MVP. Ngược lại, tách ngang không tạo giá trị dùng được ở từng Story riêng lẻ; ngoài ra Vertical Slice vẫn đòi hỏi phối hợp chặt giữa backend–mobile, không tự động cắt giảm tổng dòng code hay đóng băng thiết kế DB ngay từ đầu.',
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
      'Trang giới thiệu đội ngũ bác sĩ, bảng giá dịch vụ tham khảo và bản đồ chỉ đường nhưng vẫn đặt lịch qua số điện thoại',
      'Đăng nhập đơn giản, chọn chuyên khoa và khung giờ trống, xác nhận đặt lịch kèm nhắc hẹn cơ bản và hỗ trợ hủy/đổi lịch',
      'Khám bệnh trực tuyến qua video 4K, cộng đồng hỏi đáp y khoa, quét đơn thuốc AI và chương trình tích điểm đổi quà',
      'Bệnh án điện tử liên thông toàn quốc, quản lý kho dược và phân hệ kế toán tích hợp chung trên ứng dụng',
    ],
    correctIndex: 1,
    hint: 'Đối chiếu từng tập tính năng với hai ngưỡng của MVP: vừa phải giải quyết trọn vẹn nỗi đau đặt lịch, vừa không ôm đồm tính năng mở rộng.',
    explanation:
      'Tập hợp gồm đăng nhập đơn giản, chọn chuyên khoa và khung giờ trống, xác nhận kèm nhắc hẹn cơ bản và cho phép hủy/đổi lịch đi thẳng vào giải quyết Pain Point cốt lõi (đặt lịch không cần gọi điện, giảm chờ đợi) và bao phủ đủ luồng vận hành thực tế. Phương án chỉ giới thiệu thông tin và vẫn gọi điện không giải quyết được vấn đề (thiếu Viable), còn hai phương án video 4K/AI hay bệnh án liên thông/kho dược lại phình phạm vi và Over-engineering nặng nề.',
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
      'Tối giản bước khởi tạo bằng progressive onboarding để người dùng thử bài học sớm, rồi kiểm thử lại Prototype',
      'Giữ nguyên biểu mẫu 12 trường để đảm bảo đủ dữ liệu cá nhân hóa, nhưng bổ sung màn hình giải thích lý do thu thập thông tin',
      'Giữ nguyên luồng hiện tại và mở rộng mẫu khảo sát thêm sang nhóm người đi làm vì sinh viên có thể chưa đủ kiên nhẫn thử nghiệm',
      'Dừng phát triển ý tưởng hiện tại và chuyển hướng sang sản phẩm khác vì tỷ lệ rời bỏ 80% cho thấy nhu cầu học tiếng Anh quá thấp',
    ],
    correctIndex: 0,
    hint: 'Hãy phân biệt lỗi rào cản trải nghiệm ở luồng Onboarding (cần tinh giản và đo lại) với bằng chứng cho thấy nhu cầu cốt lõi không tồn tại.',
    explanation:
      'Phản hồi 8/10 người bỏ cuộc ở màn hình nhập liệu chỉ ra rào cản trải nghiệm (friction) ở luồng Onboarding chứ chưa chứng minh rằng nhu cầu học tiếng Anh không tồn tại. Hướng xử lý đúng là cải tiến Prototype theo hướng progressive onboarding (đưa người dùng chạm tới giá trị bài học đầu tiên sớm nhất, chỉ hỏi thông tin bổ sung khi cần) rồi kiểm thử lặp lại để xác nhận mức cải thiện. Thêm màn hình giải thích không bỏ được ma sát nhập liệu, đổi đối tượng khảo sát là né tránh vấn đề, còn bỏ dự án ngay là kết luận vội vàng.',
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
      'Quy trình Scrum quy định chỉ cho phép ghi nhận tối đa một lượng hạng mục chi tiết nhất định trong toàn bộ Product Backlog',
      'Đội phát triển cần tập trung toàn bộ thời gian ước lượng cho các hạng mục dài hạn trước khi chia nhỏ công việc cho Sprint tới',
      'Yêu cầu sản phẩm liên tục thay đổi theo phản hồi thực tế; đặc tả sớm các mục xa sẽ lãng phí nếu sau này bị đổi hoặc hủy',
      'Các hạng mục ở đáy Backlog thường do nhóm kỹ thuật tự đề xuất nên không cần gắn tiêu chí chấp nhận sớm',
    ],
    correctIndex: 2,
    hint: 'Gắn chữ "Detailed appropriately" với tính "Emergent" (nảy sinh theo thời gian): điều gì thường xảy ra với kế hoạch xa nhiều tháng sau khi ra mắt MVP?',
    explanation:
      'Chữ D trong DEEP là "Detailed appropriately" (chi tiết ở mức phù hợp): chỉ các hạng mục ở đầu Backlog sắp đưa vào 1–2 Sprint tới mới cần được chia nhỏ, ước lượng kỹ và có Acceptance Criteria đầy đủ. Những ý tưởng ở đáy Backlog nên giữ ở mức thô (Epic/Theme) vì sau khi ra mắt MVP, phản hồi thị trường có thể khiến sản phẩm thay đổi hướng đi, làm công sức đặc tả sớm trở thành lãng phí. Scrum không đặt trần số lượng mục chi tiết, không ưu tiên ước lượng mục xa trước Sprint gần, và đáy Backlog vẫn chứa nhiều ý tưởng nghiệp vụ chứ không riêng đề xuất kỹ thuật.',
    theory:
      'Nguyên tắc DEEP (Detailed appropriately, Estimated, Emergent, Prioritized) tối ưu hóa công sức lập kế hoạch theo kiểu "Just-in-time": chi tiết hóa ở đầu Backlog và giữ linh hoạt ở phần cuối Backlog.',
    examTip:
      'Nhớ hình ảnh "tảng băng" của Backlog: đầu Backlog (ưu tiên cao) = nhỏ và cực kỳ chi tiết; đáy Backlog (ưu tiên thấp) = lớn và khái quát để tránh lãng phí.',
  },
];
