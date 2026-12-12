import type { RawQuestion } from '../../types/quiz';

export const SRC_MVP_QUESTIONS: readonly RawQuestion[] = [
  {
    id: 'SRC-MVP-01',
    topicId: 'MAD-MVP',
    difficulty: 'easy',
    keywords: ['Backlog', 'Priority', 'Customer/User'],
    question:
      'Trong khung làm việc Scrum áp dụng cho dự án ứng dụng di động, trách nhiệm cốt lõi nhất của Product Owner là gì?',
    options: [
      'Điều phối cuộc họp hằng ngày, theo dõi tiến độ cá nhân và phân công nhiệm vụ kỹ thuật cho lập trình viên',
      'Quản lý Product Backlog, đại diện tiếng nói khách hàng và sắp xếp ưu tiên theo giá trị sản phẩm',
      'Trực tiếp thiết kế kiến trúc ứng dụng và viết bộ kiểm thử tự động trước mỗi đợt phát hành mới',
      'Gỡ bỏ các trở ngại quy trình, bảo vệ nhóm trước gián đoạn và huấn luyện thực hành Agile cho nhóm',
    ],
    correctIndex: 1,
    hint: 'Hãy phân tách ba vai trò trong Scrum: ai chịu trách nhiệm tối đa hóa giá trị sản phẩm và quyết định nhóm cần xây dựng cái gì trước?',
    explanation:
      'Product Owner đóng vai trò đại diện tiếng nói của Customer/User và các bên liên quan, chịu trách nhiệm quản lý và sắp xếp Priority cho Product Backlog để tối đa hóa giá trị sản phẩm. Việc gỡ bỏ trở ngại và huấn luyện quy trình thuộc trách nhiệm Scrum Master, còn thiết kế kỹ thuật, viết kiểm thử và tự tổ chức cách triển khai thuộc về đội ngũ Developers.',
    theory:
      'Theo freeCodeCamp Agile Handbook và Scrum Guide, Product Owner sở hữu Product Backlog, đảm bảo các hạng mục mang lại giá trị cao nhất cho khách hàng luôn nằm ở đầu danh sách.',
    examTip:
      'Nhớ nhanh phân vai Scrum: Product Owner = quản lý Backlog và Priority; Scrum Master = hỗ trợ quy trình và gỡ trở ngại; Developers = thực thi và kiểm thử.',
    source: {
      name: 'freeCodeCamp Developer Quiz (Agile)',
      url: 'https://www.freecodecamp.org/news/agile-software-development-handbook/',
      license: 'BSD-3-Clause',
      originalQuestion:
        'Which of the following is the primary role of a Scrum Product Owner?',
    },
  },
  {
    id: 'SRC-MVP-02',
    topicId: 'MAD-MVP',
    difficulty: 'easy',
    keywords: ['Customer/User', 'Priority', 'MVP'],
    question:
      'Theo nguyên lý đầu tiên của Tuyên ngôn Agile (Agile Manifesto), ưu tiên cao nhất của đội ngũ phát triển sản phẩm phần mềm là gì?',
    options: [
      'Hoàn thiện đầy đủ bộ tài liệu đặc tả kỹ thuật và kiến trúc hệ thống trước khi bước vào giai đoạn lập trình',
      'Đóng băng phạm vi yêu cầu ngay sau khi ký kế hoạch ban đầu nhằm hạn chế tối đa mọi thay đổi phát sinh',
      'Bàn giao đúng hạn toàn bộ danh sách tính năng đã cam kết theo kế hoạch bất kể phản hồi từ thị trường',
      'Làm hài lòng khách hàng thông qua việc bàn giao sớm và liên tục phần mềm mang lại giá trị thực',
    ],
    correctIndex: 3,
    hint: 'Tuyên ngôn Agile đặt giá trị sử dụng thực tế trên tay người dùng lên trên kế hoạch cứng nhắc hay tài liệu dày — nhịp độ bàn giao ra sao?',
    explanation:
      'Nguyên lý số một của Agile Manifesto khẳng định ưu tiên cao nhất là thỏa mãn nhu cầu của Customer/User thông qua bàn giao sớm và liên tục phần mềm giá trị — đây cũng là tinh thần nền tảng thúc đẩy việc phát hành sớm MVP. Các cách tiếp cận đòi hỏi hoàn tất toàn bộ đặc tả trước, đóng băng yêu cầu thay đổi hay chỉ chạy theo tiến độ cam kết cũ mà bỏ mặc phản hồi thị trường đều trái ngược với Agile.',
    theory:
      'Agile Manifesto đặt sự hài lòng của khách hàng bằng phần mềm hữu ích bàn giao sớm và liên tục lên vị trí ưu tiên cao nhất, làm kim chỉ nam cho chiến lược MVP.',
    examTip:
      'Thấy cụm "highest priority" theo Agile Manifesto -> chọn phương án nhấn mạnh đáp ứng khách hàng qua bàn giao sớm và liên tục phần mềm có giá trị.',
    source: {
      name: 'freeCodeCamp Developer Quiz (Agile)',
      url: 'https://forum.freecodecamp.org/t/the-agile-manifesto-explained/16151',
      license: 'BSD-3-Clause',
      originalQuestion:
        'According to the Agile Manifesto, your highest priority is to _____________.',
    },
  },
  {
    id: 'SRC-MVP-03',
    topicId: 'MAD-MVP',
    difficulty: 'easy',
    keywords: ['User Story', 'Feature', 'Customer/User'],
    question:
      'Trong phát triển sản phẩm theo Agile, khái niệm User Story được định nghĩa chính xác nhất là gì?',
    options: [
      'Mô tả ngắn gọn, dễ hiểu về một tính năng phần mềm được viết dưới góc nhìn của người dùng cuối',
      'Bản đặc tả chi tiết cấu trúc bảng dữ liệu và hợp đồng API được viết dưới góc nhìn lập trình viên',
      'Tài liệu phân bổ đầu việc kỹ thuật và đánh giá tiến độ cá nhân do Scrum Master viết mỗi Sprint',
      'Danh sách kịch bản kiểm thử tự động cùng ngưỡng hiệu năng hệ thống do đội ngũ kiểm thử QA soạn thảo',
    ],
    correctIndex: 0,
    hint: 'Chú ý hai từ cấu thành khái niệm: "User" và "Story". Tài liệu này dùng ngôn ngữ đời thường hay kỹ thuật, và xuất phát từ góc nhìn của ai?',
    explanation:
      'User Story là lời mô tả không quá hình thức, súc tích về một Feature dưới góc nhìn của người dùng cuối (End User / Customer), giúp cả đội kỹ thuật lẫn các bên phi kỹ thuật cùng hiểu rõ giá trị cần tạo ra. Nó không phải đặc tả cơ sở dữ liệu hay API của lập trình viên, không phải biên bản phân việc của Scrum Master và cũng không phải bộ kịch bản kiểm thử của QA.',
    theory:
      'User Story diễn đạt yêu cầu tính năng theo ngôn ngữ tự nhiên từ góc nhìn của Customer/User nhằm duy trì trọng tâm vào giá trị sử dụng thay vì chi tiết cài đặt.',
    examTip:
      'Đọc kỹ chủ thể góc nhìn: User Story luôn được viết từ góc nhìn của người dùng/khách hàng, không phải góc nhìn lập trình viên hay Scrum Master.',
    source: {
      name: 'freeCodeCamp Developer Quiz (Agile)',
      url: 'https://www.freecodecamp.org/news/how-to-write-user-stories-epics-pesonas/',
      license: 'BSD-3-Clause',
      originalQuestion: 'In the Agile framework, what is a user story?',
    },
  },
  {
    id: 'SRC-MVP-04',
    topicId: 'MAD-MVP',
    difficulty: 'easy',
    keywords: ['Feature', 'User Story', 'Backlog'],
    question:
      'Khi tổ chức Product Backlog cho ứng dụng di động theo phương pháp Agile, khái niệm Epic đóng vai trò gì?',
    options: [
      'Buổi lễ lập kế hoạch tổng thể nhằm chốt toàn bộ lộ trình phát hành sản phẩm trong cả năm',
      'Tập hợp các tiêu chuẩn chất lượng kỹ thuật bắt buộc phải đạt trước khi hoàn tất một User Story',
      'Đơn vị gom nhóm nhiều hạng mục công việc hoặc User Story liên quan để đại diện cho một tính năng lớn',
      'Chỉ số đo lường khối lượng công việc trung bình mà đội ngũ hoàn thành được trong mỗi chu kỳ Sprint',
    ],
    correctIndex: 2,
    hint: 'Trong phân cấp cấu trúc Backlog, hãy nghĩ xem cần một cấp chứa lớn hơn nào để gom nhiều User Story liên quan trải dài qua nhiều Sprint.',
    explanation:
      'Trong cấu trúc phân cấp Backlog của Agile, mỗi User Story định nghĩa một phần công việc nhỏ gọn đủ hoàn thành trong một Sprint, còn Epic gom nhóm các User Story liên quan lại để biểu diễn một Feature lớn hoặc sáng kiến sản phẩm xuyên suốt nhiều Sprint. Epic khác với buổi lập kế hoạch phát hành (Release Planning), bộ tiêu chuẩn chất lượng chung (Definition of Done) và vận tốc nhóm (Velocity).',
    theory:
      'Phân cấp Backlog giúp quản lý quy mô rõ ràng: Epic đại diện cho một Feature hoặc khối nghiệp vụ lớn, được chia nhỏ thành nhiều User Story khả thi để triển khai dần.',
    examTip:
      'Nhớ cặp quan hệ kích thước trong Backlog: User Story = mẩu công việc nhỏ gọn; Epic = nhóm nhiều User Story tạo thành một Feature lớn.',
    source: {
      name: 'freeCodeCamp Developer Quiz (Agile)',
      url: 'https://www.freecodecamp.org/news/what-is-agile-and-how-youcan-become-an-epic-storyteller/#sprints',
      license: 'BSD-3-Clause',
      originalQuestion: 'In Agile, what are epics?',
    },
  },
  {
    id: 'SRC-MVP-05',
    topicId: 'MAD-MVP',
    difficulty: 'easy',
    keywords: ['MVP', 'Prototype', 'Solution'],
    question:
      'Tư tưởng cốt lõi đằng sau phương pháp phát triển Agile giúp đội ngũ nhanh chóng thử nghiệm Prototype và tinh chỉnh Solution qua từng phiên bản MVP là gì?',
    options: [
      'Phát triển lặp và tăng trưởng (iterative and incremental) để thích ứng linh hoạt với phản hồi',
      'Hoàn thiện toàn bộ tài liệu đặc tả chi tiết trước khi cho phép viết bất kỳ dòng mã thử nghiệm nào',
      'Lập kế hoạch phạm vi cố định dài hạn và tránh thay đổi giải pháp trong suốt vòng đời dự án phần mềm',
      'Tập trung hóa mọi quyết định kỹ thuật theo cấp bậc quản lý nhằm giảm bớt các vòng lấy ý kiến người dùng',
    ],
    correctIndex: 0,
    hint: 'Thay vì xây một lần hoàn chỉnh ở cuối dự án, Agile chia việc phát triển thành nhiều vòng nhỏ bổ sung dần giá trị — cơ chế đó gọi là gì?',
    explanation:
      'Agile lấy phát triển lặp (iterative) và tăng trưởng (incremental) làm trục cốt lõi: đội ngũ xây dựng từng phần giá trị nhỏ (Prototype, MVP), thu nhận phản hồi thực tế rồi liên tục hoàn thiện Solution. Ngược lại, tài liệu hóa đồ sộ từ đầu, kế hoạch đóng băng dài hạn và ra quyết định cứng nhắc đều làm giảm khả năng thích nghi với nhu cầu thị trường.',
    theory:
      'Phát triển lặp và tăng trưởng cho phép chia rủi ro xây dựng Solution thành các chu kỳ ngắn, liên tục học hỏi và bổ sung giá trị thực qua từng bản phát hành.',
    examTip:
      'Gặp câu hỏi về khái niệm nền tảng của Agile -> tìm ngay cụm "lặp và tăng trưởng" (iterative and incremental development).',
    source: {
      name: 'freeCodeCamp Developer Quiz (Agile)',
      url: 'https://www.freecodecamp.org/news/agile-methods-and-methodology-for-beginners/',
      license: 'BSD-3-Clause',
      originalQuestion:
        'What is the core concept behind the Agile development methodology?',
    },
  },
  {
    id: 'SRC-MVP-06',
    topicId: 'MAD-MVP',
    difficulty: 'easy',
    keywords: ['MVP', 'Solution', 'Customer/User'],
    question:
      'Theo nguyên lý thứ bảy của Tuyên ngôn Agile, thước đo tiến độ chính yếu nhất của một đội ngũ phát triển sản phẩm là gì?',
    options: [
      'Số lượng thẻ công việc đã di chuyển qua các cột trên bảng Kanban của nhóm trong suốt tháng',
      'Độ bám sát của đường thực tế so với đường lý tưởng trên biểu đồ Burndown sau mỗi buổi họp',
      'Tổng số trang tài liệu thiết kế kiến trúc và biên bản nghiệm thu trung gian đã được phê duyệt',
      'Phần mềm hoạt động thực tế (Working software) đáp ứng nhu cầu và tạo giá trị cho người dùng',
    ],
    correctIndex: 3,
    hint: 'Giữa công cụ theo dõi trung gian (bảng, biểu đồ, tài liệu) và thành phẩm thực sự mang lại giá trị sử dụng, Agile coi trọng bằng chứng nào nhất?',
    explanation:
      'Nguyên lý thứ 7 của Agile Manifesto nêu rõ phần mềm chạy được (Working software) là thước đo tiến độ chính yếu nhất, bởi chỉ khi Solution hoạt động thật (như một bản MVP) và đến tay người dùng thì đội ngũ mới chứng minh được giá trị thực. Bảng Kanban hay biểu đồ Burndown chỉ là công cụ trực quan hỗ trợ theo dõi, còn tài liệu dày không đồng nghĩa sản phẩm đã vận hành tốt.',
    theory:
      'Working software là bằng chứng xác thực nhất cho tiến độ dự án Agile, buộc đội ngũ tập trung bàn giao sản phẩm chạy được thay vì dừng ở bản vẽ hay báo cáo.',
    examTip:
      'Cẩn thận bẫy công cụ quản lý: Burndown chart và Kanban board chỉ là công cụ theo dõi, thước đo tiến độ chính luôn là Working software.',
    source: {
      name: 'freeCodeCamp Developer Quiz (Agile)',
      url: 'https://www.freecodecamp.org/news/you-say-your-team-is-agile-but-that-word-may-not-mean-what-you-think-6dd26eaf9b21/',
      license: 'BSD-3-Clause',
      originalQuestion:
        'For Agile teams, the primary measure of progress is:',
    },
  },
  {
    id: 'SRC-MVP-07',
    topicId: 'MAD-MVP',
    difficulty: 'easy',
    keywords: ['Problem', 'Pain Point', 'MVP'],
    question:
      'Trọng tâm chính của phương pháp phát triển phần mềm tinh gọn (Lean Software Development) — nền tảng tư duy cho việc xây dựng MVP giải quyết đúng Pain Point — là gì?',
    options: [
      'Soạn thảo bộ tài liệu quy trình kiểm duyệt chi tiết cho mọi tình huống giả định có thể phát sinh',
      'Chấp nhận cắt giảm các bước kiểm thử chất lượng để đẩy nhanh tối đa tốc độ viết mã tính năng mới',
      'Áp dụng các nguyên tắc nhằm giảm thiểu công việc dư thừa và nỗ lực lãng phí khi phát triển',
      'Tập trung tối ưu tốc độ biên dịch và giảm dung lượng bộ nhớ tiêu thụ trên thiết bị người dùng cuối',
    ],
    correctIndex: 2,
    hint: 'Từ "Lean" (tinh gọn) bắt nguồn từ tư duy sản xuất loại bỏ những gì không tạo ra giá trị thực cho khách hàng — trong quy trình phần mềm đó là gì?',
    explanation:
      'Lean Software Development kế thừa tinh thần sản xuất tinh gọn để áp dụng vào phần mềm với mục tiêu cốt lõi là loại bỏ lãng phí (waste) — chẳng hạn xây dựng tính năng không giải quyết Problem hay Pain Point thực sự của người dùng. Lean không đánh đổi chất lượng kiểm thử lấy tốc độ mù quáng, không đề cao tài liệu cồng kềnh và phạm vi của nó nằm ở dòng chảy tạo giá trị chứ không chỉ ở tối ưu dung lượng bộ nhớ hay tốc độ biên dịch.',
    theory:
      'Lean Software Development tối ưu dòng chảy tạo giá trị bằng cách loại bỏ phần việc dư thừa, giúp đội ngũ dồn nguồn lực vào những hạng mục cốt lõi nhất của MVP.',
    examTip:
      'Thấy từ khóa "Lean Software Development" -> gắn ngay với mục tiêu "loại bỏ lãng phí và công việc dư thừa" (minimize extra work and wasted effort).',
    source: {
      name: 'freeCodeCamp Developer Quiz (Agile)',
      url: 'https://www.freecodecamp.org/news/complete-guide-to-agile-methodology/',
      license: 'BSD-3-Clause',
      originalQuestion:
        'What is the primary focus of Lean Software Development?',
    },
  },
  {
    id: 'SRC-MVP-08',
    topicId: 'MAD-MVP',
    difficulty: 'medium',
    keywords: ['Backlog', 'Scope', 'Priority'],
    question:
      'Trong một dự án ứng dụng di động áp dụng khung Scrum, khi nào Product Backlog được xem là đã hoàn tất vĩnh viễn và không cần cập nhật nữa?',
    options: [
      'Ngay trước khi bắt đầu Sprint đầu tiên để nhóm có cơ sở cố định cho toàn bộ kế hoạch dự án',
      'Không bao giờ, vì Product Backlog luôn tiến hóa liên tục chừng nào sản phẩm còn tồn tại và phát triển',
      'Chậm nhất là trước khi bước vào Sprint thứ tư để đóng băng hoàn toàn phạm vi sản phẩm',
      'Ngay sau khi hoàn tất buổi trình diễn bản mẫu giao diện đầu tiên và chốt danh sách Epic',
    ],
    correctIndex: 1,
    hint: 'Hãy nghĩ đến bản chất "tài liệu sống" (living artifact) trong Scrum: nhu cầu người dùng, thị trường và công nghệ có bao giờ dừng thay đổi không?',
    explanation:
      'Theo Scrum Guide, Product Backlog không bao giờ hoàn tất cố định: ban đầu nó chỉ liệt kê những yêu cầu được hiểu rõ nhất, sau đó liên tục được bổ sung, tinh chỉnh Scope và sắp xếp lại Priority khi sản phẩm, công nghệ và nhu cầu người dùng thay đổi. Việc ép chốt cứng Backlog trước Sprint 1, sau buổi trình diễn bản mẫu hay trước Sprint 4 sẽ triệt tiêu khả năng học hỏi từ thị trường.',
    theory:
      'Product Backlog là một thực thể sống (living artifact) đồng hành suốt vòng đời sản phẩm; nó chỉ kết thúc khi bản thân sản phẩm ngừng phát triển.',
    examTip:
      'Gặp câu hỏi "Khi nào Product Backlog hoàn tất (completed)?" trong Scrum -> đáp án chuẩn luôn là "Không bao giờ" (Never).',
    source: {
      name: 'freeCodeCamp Developer Quiz (Agile)',
      url: 'https://www.freecodecamp.org/news/scrum-the-hard-parts-2-sprint-harder/',
      license: 'BSD-3-Clause',
      originalQuestion:
        'In a project adopting the Scrum framework, when is the Product Backlog completed?',
    },
  },
  {
    id: 'SRC-MVP-09',
    topicId: 'MAD-MVP',
    difficulty: 'medium',
    keywords: ['Prototype', 'Problem', 'Solution'],
    question:
      'Mô hình phát triển phần mềm nào tiếp cận theo trình tự tuyến tính cứng nhắc, để lại rất ít dư địa cho việc thử nghiệm Prototype sớm hay thu phản hồi điều chỉnh Solution cho đến khi toàn bộ sản phẩm được xây dựng và kiểm thử xong?',
    options: [
      'Mô hình Kanban tập trung trực quan hóa luồng công việc liên tục',
      'Mô hình Scrum tổ chức phát triển theo các chu kỳ Sprint ngắn lặp lại',
      'Mô hình Extreme Programming (XP) chú trọng kiểm thử và tích hợp sớm',
      'Mô hình Waterfall (thác nước) triển khai tuần tự theo từng pha riêng',
    ],
    correctIndex: 3,
    hint: 'Loại trừ các mô hình thuộc họ Agile vốn có vòng phản hồi ngắn và thích ứng liên tục; mô hình truyền thống nào chảy xuôi một chiều từ trên xuống?',
    explanation:
      'Waterfall là mô hình tuyến tính nghiêm ngặt (phân tích -> thiết kế -> lập trình -> kiểm thử -> bàn giao), nên khách hàng thường chỉ thấy sản phẩm hoàn chỉnh ở giai đoạn cuối cùng, khiến việc phát hiện hiểu sai Problem hoặc cần xoay trục Solution trở nên cực kỳ tốn kém. Ngược lại, Scrum, Kanban và XP đều thuộc họ Agile hỗ trợ phản hồi sớm và lặp liên tục.',
    theory:
      'So với mô hình tuyến tính Waterfall, cách tiếp cận lặp cho phép kiểm chứng giả thuyết Problem/Solution sớm qua Prototype và bản phát hành nhỏ nhằm giảm rủi ro làm sai nhu cầu.',
    examTip:
      'Thấy dấu hiệu "tuyến tính (linear), ít dư địa phản hồi đến khi xây và test xong toàn bộ" -> chọn ngay Waterfall Development.',
    source: {
      name: 'freeCodeCamp Developer Quiz (Agile)',
      url: 'https://www.freecodecamp.org/news/agile-methods-and-methodology-for-beginners/',
      license: 'BSD-3-Clause',
      originalQuestion:
        'Which of the following development models is a very linear approach to building a product and also has little room for feedback or iteration until the product is completely built and tested?',
    },
  },
  {
    id: 'SRC-MVP-10',
    topicId: 'MAD-MVP',
    difficulty: 'medium',
    keywords: ['User Story', 'Backlog', 'Scope'],
    question:
      'Trong một nhóm Scrum xây dựng ứng dụng di động, vai trò nào chịu trách nhiệm ước lượng công sức (estimation) cho các User Story trong Product Backlog?',
    options: [
      'Product Owner, vì họ nắm rõ giá trị kinh doanh và thứ tự ưu tiên của từng hạng mục',
      'Các thành viên phát triển (The Developers), vì họ trực tiếp thực thi công việc đó',
      'Scrum Master, vì họ điều phối các buổi họp Sprint Planning và theo dõi vận tốc nhóm',
      'Cả Product Owner lẫn Scrum Master cùng thống nhất con số ước lượng rồi giao lại nhóm',
    ],
    correctIndex: 1,
    hint: 'Theo nguyên tắc tự chủ trong Scrum, ai là người hiểu rõ nhất độ phức tạp kỹ thuật và sẽ trực tiếp cam kết thực thi hạng mục công việc đó?',
    explanation:
      'Theo Scrum Guide, chỉ những người trực tiếp thực hiện công việc (The Developers) mới có thẩm quyền ước lượng độ phức tạp và nỗ lực cho các User Story để xác định Scope khả thi trong mỗi Sprint. Product Owner chịu trách nhiệm sắp xếp Priority và làm rõ yêu cầu, còn Scrum Master hỗ trợ kỹ thuật ước lượng nhưng cả hai đều không áp đặt con số ước lượng.',
    theory:
      'Quyền ước lượng thuộc về The Developers nhằm đảm bảo tính thực tế kỹ thuật và tinh thần tự chủ cam kết phạm vi của nhóm thực thi.',
    examTip:
      'Phân biệt dứt khoát hai câu hỏi dễ nhầm trong Scrum: Ai đặt Priority? Product Owner. Ai ước lượng Story (Estimation)? The Developers.',
    source: {
      name: 'freeCodeCamp Developer Quiz (Agile)',
      url: 'https://www.freecodecamp.org/news/scrum-the-hard-parts/',
      license: 'BSD-3-Clause',
      originalQuestion:
        'In a Scrum team, who is responsible for stories estimation?',
    },
  },
  {
    id: 'SRC-MVP-11',
    topicId: 'MAD-MVP',
    difficulty: 'medium',
    keywords: ['User Story', 'Scope', 'Priority'],
    question:
      'Trong quản lý Backlog theo Agile, chỉ số Story Points được sử dụng để biểu diễn điều gì cho một User Story?',
    options: [
      'Ước lượng tương đối về mức độ nỗ lực (effort) cần thiết để hoàn thành một User Story',
      'Số lượng chu kỳ Sprint tối thiểu cần thiết để triển khai và kiểm thử một User Story',
      'Số ngày làm việc theo lịch hành chính mà một lập trình viên cần để hoàn tất tác vụ',
      'Số giờ lập trình tuyệt đối không tính thời gian kiểm thử tự động và rà soát mã nguồn',
    ],
    correctIndex: 0,
    hint: 'Hai lập trình viên có kinh nghiệm khác nhau mất số giờ khác nhau cho cùng một tính năng — vì sao Agile không dùng giờ hay ngày cố định để chấm điểm?',
    explanation:
      'Story Points là đơn vị ước lượng tương đối phản ánh tổng nỗ lực (bao gồm độ phức tạp, khối lượng công việc và rủi ro/bất định) cần thiết để bàn giao trọn vẹn một User Story. Việc tách rời Story Points khỏi số giờ, số ngày hành chính hay số Sprint cố định giúp đội ngũ đánh giá Scope khách quan hơn mà không bị sai lệch theo tốc độ cá nhân từng thành viên.',
    theory:
      'Story Points đo lường độ lớn và nỗ lực tương đối giữa các User Story với nhau, hỗ trợ cân đối năng lực nhóm và lập kế hoạch Priority/Scope hợp lý.',
    examTip:
      'Nhớ bản chất Story Points = ước lượng nỗ lực tương đối (effort), KHÔNG quy đổi cứng trực tiếp thành giờ, ngày hay số Sprint.',
    source: {
      name: 'freeCodeCamp Developer Quiz (Agile)',
      url: 'https://www.freecodecamp.org/news/complete-guide-to-agile-methodology/#story-points-and-complexity-points',
      license: 'BSD-3-Clause',
      originalQuestion: 'In Agile, what are Story Points?',
    },
  },
  {
    id: 'SRC-MVP-12',
    topicId: 'MAD-MVP',
    difficulty: 'medium',
    keywords: ['User Story', 'Backlog', 'Scope'],
    question:
      'Phát biểu nào sau đây KHÔNG phải là đặc trưng chuẩn mực của kỹ thuật ước lượng bằng Story Points trong Agile?',
    options: [
      'Điểm số phản ánh nỗ lực tổng thể của cả đội ngũ thay vì tốc độ riêng một cá nhân',
      'Điểm số ước lượng kích thước tương đối giữa các User Story khi đặt cạnh đối chiếu',
      'Điểm số không tương đương trực tiếp một-một với số giờ thực hiện tác vụ',
      'Điểm số bắt buộc được gán theo dãy số lẻ tuyến tính liên tiếp 1, 3, 5, 7, 9, 11',
    ],
    correctIndex: 3,
    hint: 'Kiểm tra loại dãy số được dùng khi chấm Story Points: khi hạng mục càng lớn thì độ bất định càng tăng — thang đo chuẩn giãn cách đều hay giãn rộng dần?',
    explanation:
      'Trong Agile, Story Points thường sử dụng dãy Fibonacci (1, 2, 3, 5, 8, 13...) thay vì dãy số lẻ đều nhau 1, 3, 5, 7, 9..., vì khoảng cách giãn rộng dần phản ánh đúng độ bất định tăng lên khi kích thước Scope của User Story lớn hơn. Ba đặc điểm còn lại (nỗ lực toàn nhóm, kích thước tương đối, không quy đổi thẳng sang giờ) đều là đặc trưng đúng của Story Points.',
    theory:
      'Thang điểm Fibonacci trong Story Points giúp nhóm tránh tranh luận vô ích vào sự chênh lệch nhỏ ở những hạng mục lớn có độ bất định cao.',
    examTip:
      'Gặp câu hỏi dạng phủ định về Story Points -> kiểm tra ngay thang điểm: chuẩn Agile dùng dãy Fibonacci, không dùng dãy số lẻ tuyến tính.',
    source: {
      name: 'freeCodeCamp Developer Quiz (Agile)',
      url: 'https://www.freecodecamp.org/news/complete-guide-to-agile-methodology/',
      license: 'BSD-3-Clause',
      originalQuestion:
        'In Agile, which of the following is NOT one of notable features of story points?',
    },
  },
  {
    id: 'SRC-MVP-13',
    topicId: 'MAD-MVP',
    difficulty: 'medium',
    keywords: ['User Story', 'Feature', 'Priority'],
    question:
      'Kỹ thuật Planning Poker trong phát triển phần mềm Agile được đội ngũ sử dụng cho mục đích chính nào?',
    options: [
      'Ghi nhận và phân loại các yêu cầu thay đổi mới phát sinh từ khách hàng vào Product Backlog',
      'Dự toán chi phí ngân sách tiền tệ và hạ tầng máy chủ cần phân bổ cho từng tính năng lớn',
      'Ước lượng đồng thuận mức công sức phát triển cần thiết cho một User Story hoặc tính năng',
      'Bỏ phiếu sắp xếp thứ tự ưu tiên kinh doanh khi các bên liên quan có quan điểm trái chiều',
    ],
    correctIndex: 2,
    hint: 'Trong Planning Poker, các thành viên phát triển cùng giơ các lá bài mang dãy số Fibonacci cùng lúc để thống nhất con số đo lường yếu tố nào của Story?',
    explanation:
      'Planning Poker là kỹ thuật ước lượng dựa trên đồng thuận: các thành viên cùng lật thẻ điểm đồng thời để ước lượng nỗ lực phát triển (development effort) cho User Story hoặc Feature, qua đó giảm hiệu ứng mỏ neo và khuyến khích thảo luận làm rõ hiểu nhầm kỹ thuật. Nó không dùng để dự toán ngân sách trực tiếp, không phải bước thu thập Backlog và không dùng để thay Product Owner quyết định thứ tự ưu tiên kinh doanh.',
    theory:
      'Planning Poker kết hợp tri thức đa chiều của cả đội ngũ để đưa ra ước lượng công sức minh bạch, làm đầu vào tin cậy khi Product Owner cân nhắc Priority và kế hoạch phát hành.',
    examTip:
      'Nhận diện Planning Poker: kỹ thuật dùng bộ thẻ Fibonacci để ước lượng nỗ lực phát triển (effort), không phải ước lượng chi phí tiền tệ.',
    source: {
      name: 'freeCodeCamp Developer Quiz (Agile)',
      url: 'https://www.freecodecamp.org/news/complete-guide-to-agile-methodology/',
      license: 'BSD-3-Clause',
      originalQuestion: 'In Agile, what is Planning Poker?',
    },
  },
  {
    id: 'SRC-MVP-14',
    topicId: 'MAD-MVP',
    difficulty: 'medium',
    keywords: ['Prototype', 'Customer/User', 'Backlog'],
    question:
      'Theo Scrum Guide, mục đích cốt lõi của sự kiện Sprint Review vào cuối mỗi Sprint là gì?',
    options: [
      'Thanh tra kết quả Increment cuối Sprint cùng các bên liên quan để thu phản hồi và điều chỉnh định hướng',
      'Đánh giá nội bộ quy trình làm việc của nhóm để cải thiện giao tiếp và công cụ cho Sprint kế tiếp',
      'Chọn các hạng mục ưu tiên cao nhất và phân rã danh sách tác vụ kỹ thuật cho chu kỳ Sprint mới',
      'Đồng bộ nhanh tiến độ hằng ngày để phát hiện sớm và gỡ bỏ các trở ngại cản trở mục tiêu Sprint',
    ],
    correctIndex: 0,
    hint: 'Hãy đối chiếu bốn sự kiện Scrum theo trọng tâm: sự kiện nào hướng ra bên ngoài để xem xét SẢN PHẨM cùng các bên liên quan thay vì quy trình nội bộ?',
    explanation:
      'Sprint Review tập trung vào sản phẩm: nhóm trình diễn Increment hoặc Prototype chạy được vừa hoàn thành để thanh tra kết quả Sprint cùng Customer/User và các bên liên quan, từ đó cập nhật Product Backlog phù hợp với thực tế mới. Ngược lại, cải tiến quy trình nội bộ là mục đích của Sprint Retrospective, chọn hạng mục và phân rã công việc Sprint mới thuộc về Sprint Planning, còn đồng bộ tiến độ hằng ngày là Daily Scrum.',
    theory:
      'Sprint Review là buổi làm việc cộng tác nhằm thanh tra sản phẩm và thích ứng Product Backlog dựa trên phản hồi thực tế từ các bên liên quan.',
    examTip:
      'Phân biệt cặp lễ nghi cuối Sprint: Sprint Review = kiểm tra SẢN PHẨM với khách hàng; Sprint Retrospective = cải tiến QUY TRÌNH nội bộ nhóm.',
    source: {
      name: 'freeCodeCamp Developer Quiz (Agile)',
      url: 'https://scrumguides.org/scrum-guide.html#sprint-review',
      license: 'BSD-3-Clause',
      originalQuestion: 'What is a Sprint Review?',
    },
  },
  {
    id: 'SRC-MVP-15',
    topicId: 'MAD-MVP',
    difficulty: 'medium',
    keywords: ['Feature', 'Scope', 'User Story'],
    question:
      'Trong quy trình phát triển Agile, Acceptance Criteria (tiêu chí chấp nhận) gắn với một User Story thực hiện vai trò cốt lõi nào sau đây?',
    options: [
      'Ghi nhận tổng thời gian ước lượng bằng giờ công và điểm Story Points cho mỗi hạng mục Backlog',
      'Xác định rõ hành vi phần mềm mong đợi để làm căn cứ nghiệm thu và thống nhất ranh giới phạm vi',
      'Liệt kê chi tiết danh sách tác vụ kỹ thuật nội bộ như thiết kế lớp, đặt tên hàm và tạo nhánh Git',
      'Quy định các tiêu chuẩn quy trình chung áp dụng cho mọi hạng mục toàn nhóm như độ phủ kiểm thử',
    ],
    correctIndex: 1,
    hint: 'Phân biệt giữa tiêu chuẩn chất lượng chung cho mọi Story (Definition of Done) và các điều kiện hành vi cụ thể riêng cho TỪNG User Story để được nghiệm thu.',
    explanation:
      'Acceptance Criteria quy định cụ thể hành vi mong đợi của phần mềm đối với một Feature/User Story: nếu kết quả chưa đáp ứng đủ từng tiêu chí thì Product Owner chưa chấp nhận nghiệm thu, đồng thời tiêu chí rõ ràng giúp bảo vệ đội ngũ giao hàng khỏi việc mở rộng Scope tùy tiện. Nó khác với ước lượng nỗ lực, danh sách task kỹ thuật nội bộ và khác với Definition of Done (bộ tiêu chuẩn quy trình chung áp dụng cho mọi Story).',
    theory:
      'Acceptance Criteria đóng vai trò hợp đồng kiểm chứng hành vi cho từng User Story, tạo ranh giới Scope minh bạch giữa Product Owner, lập trình viên và kiểm thử viên.',
    examTip:
      'Thấy "Acceptance Criteria" -> nhớ ngay chức năng mô tả cách code/tính năng phải hành xử (how the code should behave) làm mốc nghiệm thu rõ ràng.',
    source: {
      name: 'freeCodeCamp Developer Quiz (Agile)',
      url: 'https://www.freecodecamp.org/news/complete-guide-to-agile-methodology/#acceptance-criteria',
      license: 'BSD-3-Clause',
      originalQuestion: 'In Agile, what is Acceptance Criteria?',
    },
  },
  {
    id: 'SRC-MVP-16',
    topicId: 'MAD-MVP',
    difficulty: 'hard',
    keywords: ['User Story', 'Scope', 'MVP'],
    question:
      'Khi tinh chỉnh Backlog cho các Sprint xây dựng MVP, tại sao nhóm Agile thường tránh giữ nguyên một User Story có điểm ước lượng quá lớn (ví dụ 13 điểm) mà yêu cầu chia nhỏ trước khi triển khai?',
    options: [
      'Vì điểm số quá cao cho thấy phạm vi cồng kềnh, rất khó hoàn thành trọn vẹn trong một Sprint',
      'Vì các mức điểm từ 13 trở lên trong Scrum chỉ dành riêng cho các hạng mục bảo mật và hạ tầng',
      'Vì chuẩn Fibonacci quy định tổng điểm một Sprint của nhóm không vượt ngưỡng 13',
      'Vì hạng mục vượt quá 8 điểm buộc phải tách sang dự án riêng để tránh làm sai lệch vận tốc đo',
    ],
    correctIndex: 0,
    hint: 'Hãy nghĩ đến chữ S (Small) trong tiêu chí INVEST và giới hạn thời gian cố định (timebox) của một Sprint — điều gì xảy ra nếu Story quá lớn?',
    explanation:
      'Một User Story có số điểm rất cao (như 13 điểm) là tín hiệu rõ ràng cho thấy hạng mục đó chứa Scope quá cồng kềnh hoặc còn nhiều rủi ro chưa tách bạch, dẫn đến nguy cơ không thể hoàn thành và bàn giao trong một Sprint duy nhất (làm gián đoạn nhịp bàn giao MVP). Cách xử lý đúng là chia nhỏ thành các User Story theo lát cắt dọc nhỏ hơn, vẫn mang lại giá trị độc lập. Dãy Fibonacci không giới hạn tổng điểm Sprint ở mức 13, điểm cao không dành riêng cho bảo mật và Story lớn chỉ cần chia nhỏ ngay trong cùng Backlog chứ không tách dự án.',
    theory:
      'User Story đưa vào Sprint cần đủ nhỏ (tiêu chí Small trong INVEST) để hoàn tất trọn vẹn trong một chu kỳ lặp, tránh tồn đọng dở dang và giảm rủi ro sai lệch ước lượng.',
    examTip:
      'Dấu hiệu cần tách Story (Story Splitting): điểm ước lượng quá cao (13, 21) -> nguy cơ lớn nhất là không kịp xong trong một Sprint.',
    source: {
      name: 'freeCodeCamp Developer Quiz (Agile)',
      url: 'https://www.freecodecamp.org/news/what-is-agile-and-how-youcan-become-an-epic-storyteller/',
      license: 'BSD-3-Clause',
      originalQuestion:
        'In agile, why is it generally advisable to avoid assigning a very high number of points (e.g 13 points) to a single user story?',
    },
  },
  {
    id: 'SRC-MVP-17',
    topicId: 'MAD-MVP',
    difficulty: 'hard',
    keywords: ['Scope', 'Backlog', 'Priority'],
    question:
      'Khi theo dõi tiến độ phát hành bằng biểu đồ Burnup Chart (gồm đường tổng khối lượng Scope, đường lý tưởng và đường công việc đã hoàn thành), việc một đoạn của đường công việc đã hoàn thành nằm dưới đường lý tưởng thường cho thấy điều gì?',
    options: [
      'Đội ngũ đang vượt tiến độ kế hoạch và có thể đưa thêm nhiều hạng mục Backlog mới vào đợt phát hành',
      'Đội ngũ đang bám sát đúng vận tốc dự kiến nên không cần rà soát lại phạm vi hay thứ tự ưu tiên',
      'Đội ngũ đang chậm tiến độ so với kế hoạch ban đầu và cần rà soát trở ngại hoặc điều chỉnh Scope, Priority',
      'Tổng phạm vi Scope của dự án vừa bị cắt giảm đột ngột so với thời điểm khởi tạo kế hoạch ban đầu',
    ],
    correctIndex: 2,
    hint: 'Trên Burnup Chart, trục tung tăng dần từ 0 lên tổng khối lượng khi nhóm làm xong thêm việc. Đường hoàn thành ở vị trí thấp hơn đường kỳ vọng nghĩa là gì?',
    explanation:
      'Trên Burnup Chart, đường công việc hoàn thành (completed work) cần tiến dần lên chạm đường tổng khối lượng (total work) theo quỹ đạo lý tưởng (ideal line). Khi đường hoàn thành nằm thấp hơn đường lý tưởng, điều đó báo hiệu đội ngũ đang chậm tiến độ; kết hợp quan sát đường tổng khối lượng (biểu thị biến động Scope) giúp nhóm sớm nhận ra Scope Creep và điều chỉnh Priority trong Backlog. Biến động cắt giảm Scope được phản ánh ở đường tổng khối lượng đi xuống chứ không phải vị trí đường hoàn thành.',
    theory:
      'Khác với Burndown Chart chỉ vẽ công việc còn lại, Burnup Chart tách riêng đường tiến độ hoàn thành và đường tổng Scope, giúp phát hiện đồng thời độ trễ tiến độ lẫn sự phình phạm vi.',
    examTip:
      'Đọc nhanh Burnup Chart (hướng đi lên): đường hoàn thành NẰM DƯỚI đường lý tưởng = chậm tiến độ; đường tổng Scope nhảy bậc lên cao = Scope Creep.',
    source: {
      name: 'freeCodeCamp Developer Quiz (Agile)',
      url: 'https://www.freecodecamp.org/news/complete-guide-to-agile-methodology/',
      license: 'BSD-3-Clause',
      originalQuestion:
        'What does it mean in a Burnup Chart when a portion of the completed work line is below the ideal work line?',
    },
  },
  {
    id: 'SRC-MVP-18',
    topicId: 'MAD-MVP',
    difficulty: 'hard',
    keywords: ['Feature', 'Solution', 'Problem'],
    question:
      'Khi phân tích yêu cầu để thiết kế Solution cho bài toán sản phẩm, yêu cầu nào dưới đây là yêu cầu chức năng (Functional Requirement) chứ KHÔNG phải yêu cầu phi chức năng (Non-Functional Requirement)?',
    options: [
      'Máy in hóa đơn phải bắt đầu in trong vòng tối đa 5 giây sau khi người dùng nhấn nút xác nhận',
      'Mã nguồn dịch vụ phía máy chủ bắt buộc phải được triển khai bằng ngôn ngữ lập trình Java',
      'Giao diện ứng dụng phải đảm bảo tính trực quan và dễ dàng điều hướng đối với người dùng mới',
      'Hệ thống phải cho phép người dùng đăng nhập tài khoản bằng địa chỉ email và mật khẩu',
    ],
    correctIndex: 3,
    hint: 'Hãy hỏi câu hỏi kiểm tra kinh điển: câu nào mô tả một hành vi cụ thể hệ thống PHẢI LÀM ĐƯỢC, thay vì ràng buộc hiệu năng, công nghệ hay phẩm chất trải nghiệm?',
    explanation:
      'Yêu cầu cho phép đăng nhập bằng email và mật khẩu mô tả trực tiếp một hành vi/tính năng cụ thể (Feature) mà hệ thống phải thực hiện, nên thuộc nhóm Functional Requirement. Trong khi đó, thời gian phản hồi 5 giây (hiệu năng), ràng buộc ngôn ngữ Java (ràng buộc kỹ thuật) và giao diện dễ điều hướng (khả năng sử dụng) đều là các thuộc tính chất lượng đánh giá cách vận hành hệ thống, tức Non-Functional Requirements.',
    theory:
      'Functional Requirement quy định hệ thống làm ĐƯỢC GÌ (hành vi, tính năng giải quyết Problem), còn Non-Functional Requirement quy định hệ thống vận hành TỐT RA SAO (hiệu năng, bảo mật, ràng buộc).',
    examTip:
      'Mẹo phân biệt nhanh: mô tả một thao tác/hành động cụ thể ("cho phép người dùng đăng nhập") = Functional; đo lường phẩm chất/ràng buộc ("5 giây", "viết bằng Java", "dễ điều hướng") = Non-Functional.',
    source: {
      name: 'freeCodeCamp Developer Quiz (Agile)',
      url: 'https://www.freecodecamp.org/news/complete-guide-to-agile-methodology/',
      license: 'BSD-3-Clause',
      originalQuestion:
        'Which of the following are not nonfunctional requirements?',
    },
  },
  {
    id: 'SRC-MVP-19',
    topicId: 'MAD-MVP',
    difficulty: 'hard',
    keywords: ['Problem', 'Pain Point', 'Priority'],
    question:
      'Theo Scrum Guide, trong tình huống đặc biệt nào một Sprint mới được phép hủy bỏ bất thường giữa chừng bởi Product Owner?',
    options: [
      'Khi nhóm nhận thấy khó hoàn thành đủ 100% các hạng mục đã cam kết trong Sprint Backlog đúng hạn',
      'Khi mục tiêu của Sprint (Sprint Goal) trở nên lỗi thời do bối cảnh bài toán, thị trường hoặc ưu tiên đổi chiều',
      'Khi lập trình viên phát hiện độ phức tạp kỹ thuật của một số User Story cao hơn nhiều dự tính',
      'Khi bộ phận kinh doanh đề xuất bổ sung một ý tưởng tính năng phụ chưa qua kiểm chứng Pain Point',
    ],
    correctIndex: 1,
    hint: 'Hủy Sprint giữa chừng rất tốn kém; chỉ điều kiện cực đoan nào làm cho toàn bộ định hướng chung của Sprint mất hoàn toàn ý nghĩa tiếp tục?',
    explanation:
      'Theo Scrum Guide, chỉ duy nhất Product Owner có quyền hủy một Sprint, và điều đó chỉ xảy ra khi Sprint Goal trở nên lỗi thời (obsolete) — ví dụ bài toán Problem hay định hướng ưu tiên kinh doanh đổi chiều khiến việc tiếp tục xây dựng mục tiêu cũ trở nên vô nghĩa. Việc chưa kịp làm hết mọi mục hay gặp bài toán kỹ thuật khó được giải quyết bằng thương lượng phạm vi trong Sprint thay vì hủy Sprint, còn ý tưởng tính năng phụ mới phát sinh nên đưa vào Product Backlog cho các Sprint sau.',
    theory:
      'Hủy Sprint là biện pháp hiếm gặp gây tiêu tốn nguồn lực, chỉ áp dụng khi Sprint Goal mất hết giá trị chiến lược trước biến động thị trường hoặc công nghệ.',
    examTip:
      'Hai điểm chốt chắc chắn về hủy Sprint trong Scrum Guide: Ai được hủy? Product Owner. Khi nào hủy? Chỉ khi Sprint Goal trở nên lỗi thời (obsolete).',
    source: {
      name: 'freeCodeCamp Developer Quiz (Agile)',
      url: 'https://scrumguides.org/scrum-guide.html',
      license: 'BSD-3-Clause',
      originalQuestion:
        'In Agile, when might a Sprint be abnormally cancelled?',
    },
  },
  {
    id: 'SRC-MVP-20',
    topicId: 'MAD-MVP',
    difficulty: 'hard',
    keywords: ['Pain Point', 'Solution', 'Prototype'],
    question:
      'Theo tư duy Lean Software Development, khi đội ngũ tiếp nhận các yêu cầu thay đổi (change requests) từ phản hồi thử nghiệm Prototype và Pain Point mới phát hiện của người dùng, mục tiêu vận hành quan trọng nhất là gì?',
    options: [
      'Tối đa hóa số lượng yêu cầu thay đổi được đưa vào hàng đợi xử lý song song trong cùng một thời điểm',
      'Gom toàn bộ yêu cầu thay đổi vào cuối chu kỳ dài hạn để hạn chế gián đoạn kế hoạch phát triển',
      'Giảm thiểu tối đa khoảng thời gian mỗi thay đổi nằm trong quy trình trước khi bàn giao giá trị mới',
      'Thiết lập các vòng phê duyệt hành chính chặt chẽ nhằm hạn chế tối đa thay đổi sau giai đoạn thiết kế',
    ],
    correctIndex: 2,
    hint: 'Trong tư duy Lean, hàng tồn kho dở dang và thời gian chờ đợi (lead time) đều là lãng phí — đội ngũ muốn dòng chảy xử lý thay đổi nhanh hay chậm?',
    explanation:
      'Lean Software Development đặt trọng tâm vào việc rút ngắn thời gian dẫn (lead time) để bàn giao giá trị nhanh chóng: mục tiêu đối với change requests là xử lý tinh gọn nhằm giảm tối đa thời gian mỗi thay đổi nằm chờ trên dây chuyền phát triển trước khi đưa Solution cập nhật đến tay người dùng. Nhồi nhiều yêu cầu song song vào hàng đợi, gom dồn sang chu kỳ quá xa hay dựng rào cản ngăn thay đổi đều tạo lãng phí và làm chậm khả năng đáp ứng thị trường.',
    theory:
      'Trong Lean, giảm lead time từ lúc phát hiện Pain Point hoặc nhận change request đến khi bàn giao giải pháp giúp rút ngắn vòng phản hồi và tăng tốc độ học hỏi sản phẩm.',
    examTip:
      'Nhớ mục tiêu của Lean với change requests: không phải cấm thay đổi hay nhồi đầy pipeline, mà là rút ngắn tối đa thời gian từ lúc tiếp nhận đến lúc bàn giao.',
    source: {
      name: 'freeCodeCamp Developer Quiz (Agile)',
      url: 'https://www.freecodecamp.org/news/complete-guide-to-agile-methodology/',
      license: 'BSD-3-Clause',
      originalQuestion:
        'According to Lean Software Development, what is the goal when considering "change requests" in software development?',
    },
  },
];
