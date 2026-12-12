import type { RawQuestion } from '../../types/quiz';

export const MAD_TEAM_QUESTIONS: readonly RawQuestion[] = [
  {
    id: 'MAD-TEAM-01',
    topicId: 'MAD-TEAM',
    difficulty: 'easy',
    keywords: ['Git', 'Commit'],
    question:
      'Trong mô hình làm việc cục bộ của Git, vai trò chính của Staging Area (Index) nằm giữa Working Directory và Local Repository là gì?',
    options: [
      'Lưu trữ vĩnh viễn toàn bộ lịch sử phiên bản của dự án để chia sẻ trực tiếp lên máy chủ từ xa.',
      'Tự động biên dịch mã nguồn Android/iOS nhằm kiểm tra lỗi cú pháp trước khi lưu tệp trên ổ đĩa.',
      'Tập hợp có chọn lọc các thay đổi đã chuẩn bị sẵn để đưa vào bản chụp (snapshot) của lần Commit tiếp theo.',
      'Sao lưu các tệp tạm sinh ra trong quá trình Build để phục hồi nhanh khi nhánh bị xóa nhầm.',
    ],
    correctIndex: 2,
    explanation:
      'Staging Area (Index) cho phép lập trình viên chọn chính xác những tệp hoặc đoạn thay đổi nào (thông qua git add) sẽ được đóng gói vào Commit kế tiếp, giúp mỗi Commit gọn gàng và đúng chủ đề. Lịch sử vĩnh viễn nằm ở Local Repository, còn Git không tự biên dịch mã nguồn hay sao lưu tệp tạm của quá trình Build.',
    theory:
      'Git quản lý mã nguồn qua ba vùng cục bộ: Working Directory (thư mục làm việc), Staging Area/Index (vùng chờ đóng gói) và Local Repository (kho lưu trữ lịch sử commit).',
    examTip:
      'Nhớ luồng chuẩn: Working Directory --(git add)--> Staging Area --(git commit)--> Local Repository.',
  },
  {
    id: 'MAD-TEAM-02',
    topicId: 'MAD-TEAM',
    difficulty: 'easy',
    keywords: ['Git', 'Build'],
    question:
      'Trong một dự án ứng dụng di động Android/iOS, mục đích chính của việc cấu hình tệp .gitignore là gì?',
    options: [
      'Ngăn Git theo dõi các tệp sinh tự động khi Build, bộ nhớ đệm IDE và tệp chứa khóa cấu hình cục bộ như local.properties.',
      'Xóa tự động các nhánh cũ đã được gộp vào nhánh chính nhằm giảm dung lượng kho lưu trữ trên máy chủ.',
      'Mã hóa các tệp chứa API key và release keystore trước khi đẩy lên kho lưu trữ công khai trên GitHub.',
      'Chặn các thành viên khác chỉnh sửa những tệp kiến trúc cốt lõi của ứng dụng mà không có quyền quản trị.',
    ],
    correctIndex: 0,
    explanation:
      'Tệp .gitignore khai báo các quy tắc để Git bỏ qua những tệp không tracked như thư mục build/, .gradle/, Pods/, tệp cấu hình IDE cục bộ hoặc local.properties. Việc này giúp kho lưu trữ sạch sẽ, giảm xung đột và tránh lộ thông tin máy cá nhân. .gitignore không mã hóa dữ liệu, không xóa nhánh và không phân quyền chỉnh sửa.',
    theory:
      'Tệp .gitignore giúp loại trừ các sản phẩm trung gian của quá trình Build (build artifacts), cache cục bộ và cấu hình môi trường cá nhân khỏi hệ thống quản lý phiên bản Git.',
    examTip:
      'Lưu ý bẫy thi: .gitignore chỉ có tác dụng với tệp chưa được Git theo dõi (untracked); tệp đã commit trước đó cần git rm --cached.',
  },
  {
    id: 'MAD-TEAM-03',
    topicId: 'MAD-TEAM',
    difficulty: 'easy',
    keywords: ['Git', 'Branch'],
    question:
      'Trong Git, bản chất kỹ thuật và lợi ích cốt lõi của một nhánh (Branch) là gì?',
    options: [
      'Là bản sao đầy đủ toàn bộ thư mục dự án sang một phân vùng đĩa riêng để lập trình viên thử nghiệm độc lập.',
      'Là một tài liệu đặc tả danh sách các tính năng đang chờ kiểm thử trước khi đóng gói phát hành lên cửa hàng ứng dụng.',
      'Là cơ chế khóa tệp trên máy chủ nhằm đảm bảo tại một thời điểm chỉ có duy nhất một người được sửa mã nguồn.',
      'Là một con trỏ nhẹ có thể di chuyển trỏ tới một Commit, cho phép phát triển tính năng hoặc sửa lỗi tách biệt khỏi nhánh chính.',
    ],
    correctIndex: 3,
    explanation:
      'Trong Git, Branch đơn giản chỉ là một con trỏ nhẹ (lightweight movable pointer) lưu mã băm SHA-1 của một Commit, do đó việc tạo và chuyển nhánh diễn ra gần như tức thời. Nhờ tách luồng phát triển, nhóm có thể phát triển nhiều tính năng song song mà không làm gián đoạn nhánh chính ổn định. Git không sao chép toàn bộ thư mục dự án hay khóa tệp trên máy chủ.',
    theory:
      'Branch trong Git là con trỏ trỏ tới một Commit cụ thể; khi tạo Commit mới trên nhánh đang đứng (HEAD), con trỏ nhánh đó tự động tiến lên Commit mới nhất.',
    examTip:
      'Từ khóa nhận diện nhanh bản chất Branch trong Git: "con trỏ nhẹ" (lightweight pointer) trỏ tới Commit, không phải bản sao thư mục.',
  },
  {
    id: 'MAD-TEAM-04',
    topicId: 'MAD-TEAM',
    difficulty: 'easy',
    keywords: ['Commit', 'Git Workflow'],
    question:
      'Thế nào là một "Atomic Commit" (Commit nguyên tử) tốt theo chuẩn quy trình làm việc nhóm chuyên nghiệp?',
    options: [
      'Một Commit gộp toàn bộ công việc của cả tuần vào một lần lưu duy nhất để giảm số lượng bản ghi trong lịch sử Git.',
      'Một Commit chỉ tập trung giải quyết một thay đổi logic trọn vẹn, có thể biên dịch được và kèm thông điệp mô tả rõ mục đích.',
      'Một Commit chỉ được phép thay đổi tối đa một dòng mã nguồn duy nhất trên một tệp để tránh mọi nguy cơ xung đột.',
      'Một Commit được tạo tự động bởi công cụ CI/CD sau khi ứng dụng đã phát hành thành công lên Google Play.',
    ],
    correctIndex: 1,
    explanation:
      'Atomic Commit đóng gói đúng một thay đổi logic nhất quán (ví dụ: thêm màn hình xác thực OTP hoặc sửa lỗi tính tổng giỏ hàng), có thể gồm nhiều tệp liên quan nhưng vẫn giữ dự án biên dịch ổn định. Nhờ vậy, việc Code Review, tìm lỗi bằng git bisect hay hoàn tác bằng git revert trở nên an toàn và chính xác. Gộp cả tuần làm lịch sử rối rắm, còn giới hạn 1 dòng mã là máy móc và không thực tế.',
    theory:
      'Nguyên tắc Atomic Commit yêu cầu mỗi Commit đại diện cho một đơn vị thay đổi logic độc lập, hoàn chỉnh và thường tuân theo quy ước thông điệp như Conventional Commits (feat:, fix:, refactor:).',
    examTip:
      'Nhớ tiêu chí Atomic Commit: "1 mục tiêu logic trọn vẹn" — không quá to (ôm nhiều tính năng) và không quá vụn (làm gãy build).',
  },
  {
    id: 'MAD-TEAM-05',
    topicId: 'MAD-TEAM',
    difficulty: 'easy',
    keywords: ['Branch', 'Git Workflow', 'Pull Request'],
    question:
      'Trong mô hình Feature Branch Workflow, trình tự thao tác chuẩn để một lập trình viên phát triển và tích hợp tính năng mới vào nhánh main là gì?',
    options: [
      'Cập nhật nhánh main mới nhất, tạo nhánh tính năng riêng, Commit thay đổi, đẩy lên remote, mở Pull Request để Review rồi Merge vào main.',
      'Chỉnh sửa trực tiếp mã nguồn trên nhánh main cục bộ, sau đó dùng lệnh force push để ghi đè thay đổi lên kho lưu trữ dùng chung.',
      'Tạo một kho lưu trữ Git hoàn toàn mới cho tính năng, hoàn thiện xong thì nén tệp ZIP gửi cho trưởng nhóm tự chép vào dự án.',
      'Tạo nhánh tính năng từ một phiên bản phát hành cũ của năm trước rồi gộp thẳng vào main mà không cần kiểm tra xung đột hay Review.',
    ],
    correctIndex: 0,
    explanation:
      'Feature Branch Workflow bảo vệ tính ổn định của nhánh main bằng cách tách mọi tính năng mới sang nhánh riêng (ví dụ: feature/cart-checkout) tạo từ main mới nhất. Sau khi hoàn tất và đẩy nhánh lên remote, lập trình viên tạo Pull Request để đồng đội Code Review và chạy kiểm tra tự động trước khi Merge. Sửa trực tiếp trên main hay force push dễ làm hỏng bản dựng chung của cả nhóm.',
    theory:
      'Feature Branch Workflow quy định mọi thay đổi đều được thực hiện trên nhánh tách biệt và chỉ tích hợp vào nhánh chính thông qua Pull Request sau khi qua Review và kiểm thử.',
    examTip:
      'Luôn bắt đầu nhánh mới từ bản main mới nhất để giảm thiểu sự sai lệch lịch sử và Merge Conflict về sau.',
  },
  {
    id: 'MAD-TEAM-06',
    topicId: 'MAD-TEAM',
    difficulty: 'easy',
    keywords: ['Pull Request', 'Code Review'],
    question:
      'Mục đích chính của việc tạo Pull Request (hoặc Merge Request) trước khi gộp mã nguồn vào nhánh chung là gì?',
    options: [
      'Tự động dịch toàn bộ chú thích mã nguồn từ tiếng Anh sang tiếng Việt cho các thành viên mới dễ đọc.',
      'Chuyển đổi mã nguồn dự án Android Kotlin sang dự án iOS Swift nhằm hỗ trợ đa nền tảng nhanh hơn.',
      'Cấp quyền truy cập máy chủ cơ sở dữ liệu sản phẩm (production) cho tác giả của nhánh tính năng.',
      'Tạo không gian thảo luận, thực hiện Code Review và chạy kiểm tra CI tự động trước khi chấp nhận gộp thay đổi vào nhánh đích.',
    ],
    correctIndex: 3,
    explanation:
      'Pull Request (PR) là cơ chế đề xuất gộp thay đổi từ nhánh nguồn sang nhánh đích trên các nền tảng như GitHub, GitLab hay Bitbucket. PR giúp hiển thị trực quan phần khác biệt mã nguồn (diff), cho phép đồng đội góp ý chi tiết từng dòng, đồng thời kích hoạt các bài kiểm tra CI tự động để đảm bảo chất lượng trước khi Merge.',
    theory:
      'Pull Request là cổng kiểm soát chất lượng cộng tác, kết hợp giữa đánh giá của con người (Code Review) và xác minh tự động (CI checks) trước khi tích hợp mã vào nhánh chung.',
    examTip:
      'PR trên GitHub tương đương với Merge Request (MR) trên GitLab — cả hai đều phục vụ Review và tích hợp an toàn.',
  },
  {
    id: 'MAD-TEAM-07',
    topicId: 'MAD-TEAM',
    difficulty: 'easy',
    keywords: ['Merge', 'Conflict'],
    question:
      'Tình huống nào dưới đây là nguyên nhân trực tiếp khiến Git báo lỗi Merge Conflict khi gộp hai nhánh?',
    options: [
      'Hai lập trình viên cùng tạo hai tệp mã nguồn mới có tên hoàn toàn khác nhau trong cùng một thư mục.',
      'Một lập trình viên thay đổi tệp giao diện XML còn người kia chỉnh sửa tệp cấu hình Gradle của dự án.',
      'Cả hai nhánh đều có thay đổi khác nhau trên cùng một vùng dòng mã của cùng một tệp (hoặc một nhánh sửa còn nhánh kia xóa tệp đó).',
      'Nhánh tính năng có số lượng Commit ít hơn đáng kể so với số lượng Commit hiện có trên nhánh main.',
    ],
    correctIndex: 2,
    explanation:
      'Git có thể tự động gộp các thay đổi nằm ở tệp khác nhau hoặc ở những vùng dòng không giao nhau trong cùng một tệp. Merge Conflict chỉ phát sinh khi Git không thể tự quyết định phiên bản nào đúng — cụ thể là khi hai nhánh cùng chỉnh sửa cùng một đoạn dòng trên cùng tệp, hoặc một nhánh chỉnh sửa trong khi nhánh kia đã xóa tệp đó.',
    theory:
      'Merge Conflict xảy ra khi hai nhánh phân kỳ cùng tác động xung đột lên cùng vị trí mã nguồn (hoặc sửa/xóa cùng tệp), buộc lập trình viên phải can thiệp thủ công để chọn kết quả cuối cùng.',
    examTip:
      'Khác tệp hoặc khác vùng dòng => Git tự merge được; cùng tệp và đè cùng dòng => phát sinh Merge Conflict.',
  },
  {
    id: 'MAD-TEAM-08',
    topicId: 'MAD-TEAM',
    difficulty: 'easy',
    keywords: ['CI/CD', 'Build', 'Test'],
    question:
      'Mục tiêu cốt lõi của thực hành Continuous Integration (CI — Tích hợp liên tục) trong nhóm phát triển ứng dụng di động là gì?',
    options: [
      'Thay thế hoàn toàn bước Code Review của lập trình viên bằng công cụ tự động sửa lỗi logic nghiệp vụ.',
      'Tích hợp mã nguồn thường xuyên vào nhánh chung kèm quy trình tự động Build và chạy Test để phát hiện lỗi sớm ngay khi vừa phát sinh.',
      'Chỉ gộp mã nguồn của tất cả các thành viên một lần duy nhất vào ngày cuối cùng trước khi nộp ứng dụng lên kho ứng dụng.',
      'Cho phép lập trình viên bỏ qua bước viết Unit Test vì hệ thống máy chủ sẽ tự kiểm tra mọi luồng người dùng.',
    ],
    correctIndex: 1,
    explanation:
      'Continuous Integration khuyến khích lập trình viên tích hợp các thay đổi nhỏ vào kho chung thường xuyên (nhiều lần mỗi ngày). Mỗi lần tích hợp sẽ tự động kích hoạt quá trình Build và chạy bộ Test tự động nhằm phát hiện ngay lỗi biên dịch, lỗi hồi quy hoặc xung đột tích hợp, tránh tình trạng "integration hell" cuối kỳ. CI không thay thế Code Review hay việc viết Unit Test.',
    theory:
      'Continuous Integration (CI) là thực hành hợp nhất thay đổi mã nguồn thường xuyên vào kho chung, được xác minh tự động bằng quá trình Build và Test để giảm chi phí sửa lỗi.',
    examTip:
      'Gặp từ khóa Continuous Integration (CI), hãy tìm bộ ba: "tích hợp thường xuyên + tự động Build + tự động Test sớm".',
  },
  {
    id: 'MAD-TEAM-09',
    topicId: 'MAD-TEAM',
    difficulty: 'easy',
    keywords: ['Code Review', 'Pull Request'],
    question:
      'Ngoài việc phát hiện lỗi tiềm ẩn trước khi gộp vào nhánh chính, lợi ích quan trọng khác của hoạt động Code Review trong nhóm là gì?',
    options: [
      'Giúp đo lường năng suất lập trình viên dựa trên số lượng bình luận phê bình gay gắt mà họ viết ra.',
      'Đảm bảo toàn bộ mã nguồn của dự án đều do duy nhất một lập trình viên kỳ cựu tự tay viết lại.',
      'Lan tỏa tri thức về kiến trúc dự án, duy trì sự đồng nhất phong cách mã nguồn và nâng cao năng lực chung của cả nhóm.',
      'Rút ngắn thời gian tải ứng dụng của người dùng cuối nhờ nén kích thước hình ảnh trong bộ tài nguyên.',
    ],
    correctIndex: 2,
    explanation:
      'Code Review không chỉ là chốt chặn tìm bug mà còn là kênh chia sẻ kiến thức (knowledge sharing) hiệu quả nhất trong đội ngũ kỹ thuật: thành viên mới học được quy chuẩn và kiến trúc từ đồng đội, nhiều người cùng nắm rõ các phân hệ (giảm rủi ro "bus factor") và giữ mã nguồn nhất quán, dễ bảo trì. Các phương án còn lại đều sai bản chất của Code Review.',
    theory:
      'Code Review mang lại ba giá trị chính: cải thiện chất lượng & tính bảo trì mã nguồn, phát hiện khiếm khuyết sớm và chia sẻ tri thức kỹ thuật giữa các thành viên trong nhóm.',
    examTip:
      'Code Review hướng tới cải thiện "mã nguồn và tri thức chung", không phải để phán xét cá nhân hay thay thế QA/Test.',
  },
  {
    id: 'MAD-TEAM-10',
    topicId: 'MAD-TEAM',
    difficulty: 'easy',
    keywords: ['CI/CD', 'Pipeline', 'Build'],
    question:
      'Trong hệ thống CI/CD cho ứng dụng di động, khái niệm "Pipeline" được hiểu chính xác nhất là gì?',
    options: [
      'Một chuỗi các giai đoạn và tác vụ tự động được định nghĩa có thứ tự (như Lint, Test, Build, Distribute) chạy mỗi khi có sự kiện kích hoạt.',
      'Một giao thức truyền tải dữ liệu thời gian thực giữa ứng dụng di động và máy chủ cơ sở dữ liệu REST API.',
      'Một nhánh Git đặc biệt chỉ chứa các tệp nhị phân APK và IPA đã được ký phát hành để người dùng tải về.',
      'Một công cụ thiết kế giao diện giúp chuyển đổi trực tiếp bản vẽ Figma thành mã Jetpack Compose.',
    ],
    correctIndex: 0,
    explanation:
      'CI/CD Pipeline là dây chuyền tự động hóa gồm các bước nối tiếp hoặc song song (kiểm tra quy chuẩn mã, chạy Unit Test, biên dịch gói Build APK/AAB/IPA, chạy UI Test và phân phối bản thử nghiệm/phát hành) được kích hoạt khi có sự kiện như push hoặc mở Pull Request. Nó không phải giao thức mạng, nhánh Git hay công cụ thiết kế UI.',
    theory:
      'CI/CD Pipeline là quy trình tự động hóa dạng mã (Pipeline-as-Code, thường viết bằng YAML) định nghĩa các giai đoạn kiểm chứng, đóng gói và phân phối phần mềm nhất quán.',
    examTip:
      'Hiểu nghĩa đen của Pipeline là "đường ống dây chuyền": mã đi vào đầu ống, qua các cổng kiểm tra và ra sản phẩm Build/Release ở cuối ống.',
  },
  {
    id: 'MAD-TEAM-11',
    topicId: 'MAD-TEAM',
    difficulty: 'medium',
    keywords: ['Git', 'Merge'],
    question:
      'Sự khác biệt chính xác giữa hai lệnh git fetch và git pull khi đồng bộ mã nguồn từ kho lưu trữ từ xa (remote) là gì?',
    codeSnippet: `# Cách 1
git fetch origin
git log HEAD..origin/main

# Cách 2
git pull origin main`,
    options: [
      'git fetch xóa toàn bộ thay đổi chưa commit ở máy cục bộ, còn git pull giữ nguyên toàn bộ thay đổi đó.',
      'git fetch đẩy các Commit cục bộ lên máy chủ từ xa, còn git pull tải nhánh mới về máy cá nhân.',
      'git fetch chỉ tải tệp cấu hình nhánh mà không tải dữ liệu Commit, còn git pull tải lại toàn bộ lịch sử kho từ đầu.',
      'git fetch chỉ tải Commit mới về nhánh theo dõi từ xa (origin/main) mà chưa chạm vào nhánh đang làm việc, còn git pull thực hiện fetch kèm tự động Merge (hoặc Rebase).',
    ],
    correctIndex: 3,
    explanation:
      'Lệnh git fetch chỉ cập nhật các đối tượng Commit và con trỏ remote-tracking branch (như origin/main) mà hoàn toàn không thay đổi Working Directory hay nhánh cục bộ hiện tại, giúp bạn xem trước thay đổi (git log/diff) một cách an toàn. Ngược lại, git pull là lệnh gộp thực hiện git fetch sau đó lập tức tích hợp (mặc định là git merge, hoặc git rebase nếu cấu hình) vào nhánh hiện tại.',
    theory:
      'git fetch là thao tác tải dữ liệu từ xa an toàn không làm thay đổi nhánh làm việc hiện tại; git pull tương đương git fetch cộng với bước tích hợp (merge hoặc rebase) ngay lập tức.',
    examTip:
      'Công thức nhớ nhanh cho bài thi: git pull = git fetch + git merge (hoặc + git rebase khi dùng --rebase).',
  },
  {
    id: 'MAD-TEAM-12',
    topicId: 'MAD-TEAM',
    difficulty: 'medium',
    keywords: ['Conflict', 'Merge', 'Git'],
    question:
      'Khi gộp nhánh feature/timeout vào nhánh hiện tại, Git chèn các ký hiệu xung đột như đoạn mã dưới đây. Bước xử lý nào là ĐÚNG để hoàn tất việc giải quyết Conflict?',
    codeSnippet: `<<<<<<< HEAD
const val API_TIMEOUT_MS = 15_000L
=======
const val API_TIMEOUT_MS = 30_000L
>>>>>>> feature/timeout`,
    options: [
      'Giữ nguyên cả ba dòng ký hiệu <<<<<<<, =======, >>>>>>> trong tệp Kotlin để Git tự nhận diện lịch sử của cả hai nhánh.',
      'Chỉnh sửa tệp để giữ lại giá trị đúng theo yêu cầu nghiệp vụ, xóa sạch các dòng ký hiệu xung đột, sau đó chạy git add và git commit để hoàn tất Merge.',
      'Xóa toàn bộ tệp chứa hằng số này rồi chạy lệnh git push --force để bỏ qua cảnh báo từ hệ thống.',
      'Chạy ngay lệnh git commit -m "fix" mà không cần mở tệp hay dùng git add vì Git sẽ tự chọn giá trị lớn hơn.',
    ],
    correctIndex: 1,
    explanation:
      'Đoạn giữa <<<<<<< HEAD và ======= là phiên bản trên nhánh hiện tại (15_000L), còn đoạn giữa ======= và >>>>>>> feature/timeout là phiên bản từ nhánh đang gộp vào (30_000L). Để giải quyết, lập trình viên chọn (hoặc kết hợp) mã nguồn đúng, xóa bỏ toàn bộ các dòng đánh dấu xung đột (nếu để lại sẽ gây lỗi biên dịch), kiểm tra build/test rồi dùng git add để đánh dấu đã xử lý và git commit để tạo merge commit.',
    theory:
      'Git đánh dấu vùng Merge Conflict bằng cặp dấu <<<<<<< (nhánh hiện tại), ======= (dấu phân cách) và >>>>>>> (nhánh gộp vào); lập trình viên phải sửa tệp, gỡ dấu phân cách, stage bằng git add và commit.',
    examTip:
      'Quên xóa dòng <<<<<<< / ======= / >>>>>>> sẽ làm hỏng cú pháp ngay khi biên dịch; sau khi sửa luôn nhớ git add trước khi git commit.',
  },
  {
    id: 'MAD-TEAM-13',
    topicId: 'MAD-TEAM',
    difficulty: 'medium',
    keywords: ['Merge', 'Branch', 'Commit'],
    question:
      'Khi nào Git có thể thực hiện "Fast-Forward Merge" thay vì phải tạo một Merge Commit mới theo cơ chế 3-Way Merge?',
    options: [
      'Khi cả hai nhánh đều có các Commit mới rẽ nhánh độc lập nhưng nằm ở các tệp khác nhau.',
      'Khi nhánh tính năng có xung đột văn bản nhưng lập trình viên đã bật cờ tự động ghi đè.',
      'Khi nhánh đích (ví dụ main) chưa có thêm Commit mới nào kể từ thời điểm nhánh tính năng được tách ra, nên Git chỉ cần dịch chuyển con trỏ nhánh tiến thẳng lên.',
      'Khi hai nhánh có cùng tên trên hai kho lưu trữ từ xa khác nhau của cùng một tổ chức.',
    ],
    correctIndex: 2,
    explanation:
      'Fast-Forward Merge chỉ xảy ra khi lịch sử giữa nhánh đích và nhánh nguồn là đường thẳng (nhánh đích là tổ tiên trực tiếp của nhánh nguồn, không có Commit rẽ nhánh mới nào trên nhánh đích). Khi đó Git chỉ dịch chuyển con trỏ nhánh đích tới Commit cuối của nhánh nguồn mà không sinh Merge Commit. Nếu nhánh đích đã có Commit mới khác, lịch sử bị phân kỳ nên Git phải dùng 3-Way Merge và tạo một Merge Commit có 2 cha.',
    theory:
      'Fast-Forward Merge di chuyển con trỏ nhánh theo đường thẳng khi nhánh đích không phân kỳ; 3-Way Merge so sánh tổ tiên chung gần nhất (merge base) với đỉnh hai nhánh và tạo Merge Commit mới.',
    examTip:
      'Nhánh đích đứng yên => Fast-Forward (không thêm merge commit); cả 2 nhánh đều có commit mới => 3-Way Merge (tạo merge commit 2 cha).',
  },
  {
    id: 'MAD-TEAM-14',
    topicId: 'MAD-TEAM',
    difficulty: 'medium',
    keywords: ['Merge', 'Commit', 'Pull Request'],
    question:
      'Lợi ích thực tế lớn nhất của tùy chọn "Squash and Merge" khi gộp một Pull Request có nhiều Commit nhỏ (như "wip", "fix typo", "update padding") vào nhánh main là gì?',
    options: [
      'Gom toàn bộ các thay đổi trong Pull Request thành một Commit duy nhất, gọn gàng và có ý nghĩa trên lịch sử nhánh main.',
      'Tự động giữ nguyên toàn bộ các Commit rời rạc và tạo thêm một Merge Commit hai cha để lưu vết từng lần sửa lỗi chính tả.',
      'Tự động xóa các tệp kiểm thử đơn vị trong nhánh tính năng nhằm giảm kích thước kho lưu trữ chính.',
      'Bỏ qua toàn bộ kiểm tra Conflict và bắt buộc ghi đè mã nguồn nhánh main bằng phiên bản của nhánh tính năng.',
    ],
    correctIndex: 0,
    explanation:
      'Trong quá trình làm việc trên nhánh feature và sửa theo góp ý Review, lập trình viên thường tạo nhiều Commit lặt vặt. "Squash and Merge" gộp tất cả các Commit đó thành một Commit sạch sẽ đại diện cho trọn vẹn Pull Request trên main, giúp lịch sử tuyến tính, dễ đọc changelog và dễ revert cả tính năng chỉ với một Commit duy nhất. Nó vẫn kiểm tra xung đột bình thường và không xóa tệp test.',
    theory:
      'Squash and Merge nén toàn bộ lịch sử Commit trung gian của một nhánh tính năng thành một Commit duy nhất trên nhánh đích, giữ lịch sử dự án gọn gàng và dễ hoàn tác.',
    examTip:
      'Phân biệt 3 nút trên GitHub PR: Create a merge commit (giữ nguyên nhánh + 1 merge commit), Squash and merge (gộp thành 1 commit), Rebase and merge (đặt từng commit thẳng hàng).',
  },
  {
    id: 'MAD-TEAM-15',
    topicId: 'MAD-TEAM',
    difficulty: 'medium',
    keywords: ['Git Workflow', 'Branch', 'CI/CD'],
    question:
      'So sánh giữa GitFlow và Trunk-Based Development, đặc điểm nào sau đây phản ánh ĐÚNG sự khác biệt giữa hai quy trình này?',
    options: [
      'GitFlow cấm sử dụng nhánh release và hotfix, trong khi Trunk-Based Development yêu cầu duy trì ít nhất năm nhánh dài hạn song song.',
      'Trunk-Based Development chỉ dùng được cho ứng dụng web còn ứng dụng di động Android/iOS bắt buộc phải dùng GitFlow.',
      'GitFlow không hỗ trợ mở Pull Request, trong khi Trunk-Based Development không cho phép sử dụng hệ thống CI/CD.',
      'GitFlow duy trì nhiều nhánh dài hạn (main, develop, release, hotfix) phù hợp chu kỳ phát hành theo phiên bản, còn Trunk-Based Development ưu tiên nhánh sống rất ngắn và tích hợp liên tục trực tiếp vào nhánh chính (trunk).',
    ],
    correctIndex: 3,
    explanation:
      'GitFlow sử dụng các nhánh dài hạn (main, develop) cùng các nhánh hỗ trợ (feature, release, hotfix), thích hợp khi cần bảo trì nhiều phiên bản phát hành theo chu kỳ cố định nhưng dễ phát sinh Merge Conflict nếu nhánh kéo dài. Ngược lại, Trunk-Based Development khuyến khích tạo nhánh ngắn hạn (vài giờ đến 1-2 ngày) và hợp nhất liên tục vào trunk/main kết hợp CI/CD mạnh và Feature Flag. Cả hai đều áp dụng được cho dự án di động tùy bối cảnh nhóm.',
    theory:
      'GitFlow tối ưu cho quản lý nhiều phiên bản phát hành tách biệt với cấu trúc nhánh chặt chẽ; Trunk-Based Development tối ưu cho tốc độ tích hợp liên tục (CI/CD) và giảm xung đột nhờ nhánh sống ngắn.',
    examTip:
      'Nhớ cặp đối lập: GitFlow = nhiều nhánh cố định + phát hành theo đợt; Trunk-Based = 1 nhánh chính + nhánh ngắn + tích hợp liên tục.',
  },
  {
    id: 'MAD-TEAM-16',
    topicId: 'MAD-TEAM',
    difficulty: 'medium',
    keywords: ['Branch', 'Pull Request', 'CI/CD'],
    question:
      'Cấu hình Branch Protection Rules (quy tắc bảo vệ nhánh) cho nhánh main trên GitHub/GitLab thường bao gồm bộ ràng buộc nào để đảm bảo an toàn khi tích hợp nhóm?',
    options: [
      'Cho phép mọi thành viên đẩy mã trực tiếp lên main nhưng ẩn toàn bộ nhật ký Commit khỏi người dùng bên ngoài.',
      'Cấm push trực tiếp vào main, bắt buộc thông qua Pull Request, yêu cầu tối thiểu số lượng phê duyệt (approval) từ reviewer và các bước kiểm tra CI (Build/Test) phải vượt qua.',
      'Tự động hợp nhất mọi Pull Request ngay sau khi tạo 5 phút bất kể kết quả kiểm thử tự động có thất bại hay không.',
      'Khóa hoàn toàn nhánh main để không ai có thể tạo nhánh mới từ main trong suốt thời gian phát triển sprint.',
    ],
    correctIndex: 1,
    explanation:
      'Branch Protection Rules biến quy trình làm việc nhóm thành hàng rào kỹ thuật bắt buộc: chặn direct push và force push lên main, buộc mọi thay đổi phải qua Pull Request có người review phê duyệt và bắt buộc tất cả status checks từ CI (Lint, Unit Test, Build) đều xanh (pass) trước khi nút Merge được mở khóa.',
    theory:
      'Branch Protection Rules thực thi các chốt kiểm soát tự động trên nhánh quan trọng (như main/release), đảm bảo không có mã chưa qua Review hoặc làm hỏng CI được gộp vào.',
    examTip:
      'Ba trụ cột của Branch Protection trên main: No direct/force push + Required PR Approval + Required CI Status Checks.',
  },
  {
    id: 'MAD-TEAM-17',
    topicId: 'MAD-TEAM',
    difficulty: 'medium',
    keywords: ['Pull Request', 'Code Review'],
    question:
      'Thực hành nào sau đây giúp một Pull Request được Code Review nhanh chóng, chính xác và hiệu quả nhất trong nhóm phát triển ứng dụng di động?',
    options: [
      'Giữ phạm vi PR nhỏ gọn tập trung một mục tiêu, viết mô tả rõ ngữ cảnh/cách kiểm thử, đính kèm ảnh chụp hoặc video giao diện (nếu có thay đổi UI) và tự rà soát diff trước khi gửi.',
      'Gom 4–5 tính năng độc lập vào một PR khoảng 3.000 dòng mã để đồng đội chỉ cần review một lần duy nhất cho tiết kiệm thời gian.',
      'Để trống phần mô tả PR và chỉ ghi tiêu đề "Update code" vì reviewer có thể tự đọc toàn bộ mã nguồn để đoán yêu cầu.',
      'Gửi PR ngay cả khi bản Build đang báo lỗi biên dịch để reviewer sửa giúp các lỗi cú pháp cơ bản.',
    ],
    correctIndex: 0,
    explanation:
      'PR nhỏ (thường dưới vài trăm dòng) và tập trung một vấn đề giúp reviewer duy trì sự tập trung và phát hiện lỗi logic sâu hơn nhiều so với PR khổng lồ hàng nghìn dòng (dễ bị duyệt qua loa kiểu "LGTM"). Mô tả rõ lý do thay đổi, đính kèm ảnh/video màn hình di động và tự review trước giúp loại bỏ lỗi ngớ ngẩn và rút ngắn thời gian phản hồi.',
    theory:
      'Một Pull Request chất lượng cần có kích thước nhỏ gọn, phạm vi đơn mục tiêu, mô tả đầy đủ ngữ cảnh kiểm chứng và đã vượt qua kiểm tra Build/Test cục bộ của tác giả.',
    examTip:
      'PR càng lớn thì mật độ lỗi được phát hiện khi Review càng giảm — luôn tách nhỏ PR theo từng bước logic độc lập.',
  },
  {
    id: 'MAD-TEAM-18',
    topicId: 'MAD-TEAM',
    difficulty: 'medium',
    keywords: ['Code Review', 'Git Workflow'],
    question:
      'Khi thực hiện Code Review cho đồng đội, hiện tượng "Bikeshedding" là gì và nhóm nên tránh nó bằng cách nào?',
    options: [
      'Là việc reviewer phát hiện lỗi rò rỉ bộ nhớ nghiêm trọng trong ViewModel; nên tránh bằng cách chỉ kiểm tra giao diện bên ngoài.',
      'Là việc hai lập trình viên cùng sửa một tệp dẫn đến xung đột Git; nên tránh bằng cách chuyển sang dùng chung một nhánh duy nhất.',
      'Là việc tốn quá nhiều thời gian tranh luận các tiểu tiết hình thức (như dấu cách, vị trí ngoặc nhọn) thay vì logic và kiến trúc; nên tự động hóa định dạng mã bằng linter/formatter trong CI.',
      'Là việc tác giả không viết Unit Test cho tính năng mới; nên tránh bằng cách để reviewer tự viết bù toàn bộ bài kiểm thử.',
    ],
    correctIndex: 2,
    explanation:
      'Bikeshedding (hiệu ứng nhà để xe đạp) trong Code Review là xu hướng dành quá nhiều công sức tranh cãi về những chi tiết bề nổi, mang tính sở thích cá nhân (coding style, khoảng trắng, thứ tự import) trong khi bỏ sót các vấn đề cốt lõi như tính đúng đắn của thuật toán, xử lý lỗi, hiệu năng và bảo mật. Giải pháp tốt nhất là dùng công cụ tự động (ktlint, detekt, SwiftLint, Prettier) kiểm tra định dạng ngay trong CI.',
    theory:
      'Code Review nên ưu tiên tính đúng đắn, kiến trúc, xử lý trường hợp biên, bảo mật và khả năng bảo trì; các quy tắc định dạng cú pháp nên giao cho công cụ linter/formatter tự động xử lý.',
    examTip:
      'Gặp từ "Bikeshedding" => tranh cãi tiểu tiết hình thức; khắc phục bằng tự động hóa Linter/Formatter trong Pipeline.',
  },
  {
    id: 'MAD-TEAM-19',
    topicId: 'MAD-TEAM',
    difficulty: 'medium',
    keywords: ['Pipeline', 'Build', 'Test'],
    question:
      'Quan sát đoạn cấu hình GitHub Actions YAML dưới đây cho dự án Android. Khi một lập trình viên mở Pull Request hướng vào nhánh main, điều gì sẽ xảy ra?',
    codeSnippet: `on:
  pull_request:
    branches: [ main ]
jobs:
  verify:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Lint & Unit Test
        run: ./gradlew ktlintCheck testDebugUnitTest
      - name: Build Debug APK
        run: ./gradlew assembleDebug`,
    options: [
      'Pipeline tự động ký khóa phát hành và tải thẳng bản Release AAB lên Google Play Store cho người dùng cuối.',
      'Máy ảo Ubuntu sẽ tải mã nguồn PR về, kiểm tra quy chuẩn mã (ktlint), chạy Unit Test và biên dịch thử bản Debug APK; nếu bất kỳ lệnh nào lỗi, job verify sẽ thất bại.',
      'Hệ thống chỉ chạy khi Pull Request đã được gộp xong vào nhánh main và bỏ qua mọi bước kiểm thử nếu ktlintCheck báo lỗi.',
      'Máy ảo tự khởi động một thiết bị iPhone thật để chạy toàn bộ bài kiểm thử giao diện người dùng (UI Test).',
    ],
    correctIndex: 1,
    explanation:
      'Khối on.pull_request.branches: [main] kích hoạt Pipeline mỗi khi có PR mở mới hoặc cập nhật nhắm vào main. Job verify chạy trên ubuntu-latest thực hiện tuần tự checkout mã nguồn, chạy ktlintCheck và testDebugUnitTest, cuối cùng biên dịch assembleDebug. Mặc định trong GitHub Actions, nếu một bước trả về mã lỗi khác 0, các bước sau dừng lại và trạng thái kiểm tra PR báo đỏ (failed).',
    theory:
      'Trong Pipeline CI viết bằng YAML (GitHub Actions/GitLab CI), các bước trong một job chạy tuần tự trên runner sạch để xác minh chất lượng PR trước khi cho phép gộp vào nhánh chính.',
    examTip:
      'Đọc nhanh YAML CI: kiểm tra khối on (sự kiện kích hoạt), runs-on (môi trường chạy) và chuỗi lệnh run để biết Pipeline làm gì.',
  },
  {
    id: 'MAD-TEAM-20',
    topicId: 'MAD-TEAM',
    difficulty: 'medium',
    keywords: ['CI/CD', 'Pipeline'],
    question:
      'Điểm khác biệt cốt lõi giữa Continuous Delivery và Continuous Deployment trong quy trình CD của ứng dụng di động là gì?',
    options: [
      'Continuous Delivery chỉ chạy Unit Test còn Continuous Deployment chỉ chạy công cụ kiểm tra định dạng mã nguồn.',
      'Continuous Delivery chỉ áp dụng cho dự án mã nguồn mở, còn Continuous Deployment chỉ áp dụng cho dự án nội bộ doanh nghiệp.',
      'Continuous Delivery không sử dụng Pipeline tự động, trong khi Continuous Deployment yêu cầu lập trình viên biên dịch thủ công trên máy cá nhân.',
      'Continuous Delivery đảm bảo bản dựng luôn ở trạng thái sẵn sàng phát hành nhưng cần bước phê duyệt thủ công để đẩy lên production, còn Continuous Deployment tự động phát hành mọi thay đổi vượt qua Pipeline lên production không cần thao tác tay.',
    ],
    correctIndex: 3,
    explanation:
      'Cả hai đều tự động hóa kiểm thử và đóng gói bản dựng đến giai đoạn sẵn sàng phát hành. Điểm ranh giới duy nhất nằm ở bước cuối ra môi trường production: Continuous Delivery giữ lại một nút duyệt thủ công (manual approval gate — rất phổ biến ở mobile do cần kiểm duyệt App Store/Google Play và kế hoạch phát hành), còn Continuous Deployment đẩy tự động hoàn toàn lên production khi tất cả bài test đều xanh.',
    theory:
      'Continuous Delivery = luôn sẵn sàng phát hành + kích hoạt release có kiểm soát thủ công; Continuous Deployment = tự động hoàn toàn mọi bước tới tận tay người dùng cuối.',
    examTip:
      'Phân biệt Delivery vs Deployment: Delivery có "cổng duyệt thủ công" trước production; Deployment thì "tự động 100%" lên production.',
  },
  {
    id: 'MAD-TEAM-21',
    topicId: 'MAD-TEAM',
    difficulty: 'medium',
    keywords: ['Git', 'Branch', 'Commit'],
    question:
      'Khi lập trình viên đứng trên nhánh feature/profile và chạy lệnh git rebase main như minh họa dưới đây, Git thực hiện cơ chế gì?',
    codeSnippet: `git checkout feature/profile
git rebase main`,
    options: [
      'Xóa toàn bộ các Commit trên nhánh main và thay thế bằng các Commit của nhánh feature/profile.',
      'Gộp nhánh main vào feature/profile bằng cách tạo thêm một Merge Commit mới có hai cha mà không đổi mã băm Commit cũ.',
      'Tái áp dụng (replay) tuần tự các Commit riêng của feature/profile lên ngay phía trên Commit mới nhất của main, tạo lịch sử tuyến tính với mã băm (hash) Commit mới.',
      'Chuyển nhánh feature/profile thành một tệp nén dự phòng và tự động xóa nhánh này khỏi máy cục bộ.',
    ],
    correctIndex: 2,
    explanation:
      'Lệnh git rebase main tìm tổ tiên chung của feature/profile và main, tạm lưu các thay đổi của những Commit thuộc feature/profile rồi lần lượt áp dụng lại chúng lên trên đầu Commit mới nhất của main. Kết quả là lịch sử nhánh trở nên thẳng hàng (linear) và không sinh Merge Commit, nhưng các Commit được áp dụng lại sẽ mang mã băm SHA-1 hoàn toàn mới (viết lại lịch sử).',
    theory:
      'git rebase di chuyển điểm gốc (base) của một nhánh lên đỉnh nhánh đích bằng cách tạo lại các Commit mới tương ứng, mang lại lịch sử tuyến tính sạch đẹp nhưng thay đổi lịch sử Commit cũ.',
    examTip:
      'Nhớ hai hệ quả song hành của Rebase: (1) lịch sử thẳng đẹp không có merge commit, (2) sinh Commit hash mới => viết lại lịch sử.',
  },
  {
    id: 'MAD-TEAM-22',
    topicId: 'MAD-TEAM',
    difficulty: 'medium',
    keywords: ['Pipeline', 'Test', 'Build'],
    question:
      'Theo nguyên tắc "Fail-Fast" (phát hiện lỗi sớm nhất với chi phí thấp nhất), thứ tự sắp xếp các giai đoạn nào dưới đây là hợp lý nhất cho một CI/CD Pipeline ứng dụng di động?',
    options: [
      'Static Analysis / Lint -> Unit Test -> Build gói ứng dụng (APK/IPA) -> UI / Instrumentation Test -> Distribute bản thử nghiệm.',
      'Distribute lên Firebase App Distribution -> UI Test trên thiết bị thật -> Build APK -> Unit Test -> Kiểm tra Lint.',
      'UI Test trên Emulator -> Distribute bản phát hành -> Static Analysis / Lint -> Build gói ứng dụng -> Unit Test.',
      'Build bản Release ký khóa chính thức -> Gửi lên Google Play -> Chạy Unit Test -> Kiểm tra quy chuẩn mã nguồn Lint.',
    ],
    correctIndex: 0,
    explanation:
      'Nguyên tắc Fail-Fast đặt các bước chạy cực nhanh và tốn ít tài nguyên lên trước: Lint/Static Analysis (vài giây) và Unit Test (chục giây) sẽ lập tức báo lỗi nếu mã sai quy chuẩn hoặc hỏng logic. Chỉ khi chúng vượt qua, Pipeline mới tốn thời gian và CPU để Build gói APK/IPA, chạy UI Test nặng trên Emulator/Device Farm và cuối cùng mới phân phối (Distribute).',
    theory:
      'Thiết kế Pipeline theo nguyên tắc Fail-Fast ưu tiên chạy các bước phản hồi nhanh và nhẹ (Lint, Unit Test) trước các bước nặng tốn tài nguyên (Build, UI Test, Distribute).',
    examTip:
      'Mẹo chọn nhanh thứ tự Pipeline: Nhanh & Rẻ trước (Lint -> Unit Test) => Nặng & Chậm sau (Build -> UI Test -> Distribute).',
  },
  {
    id: 'MAD-TEAM-23',
    topicId: 'MAD-TEAM',
    difficulty: 'medium',
    keywords: ['Conflict', 'Branch', 'Git Workflow'],
    question:
      'Biện pháp tổ chức làm việc nhóm nào sau đây hiệu quả nhất để GIẢM THIỂU tần suất và độ phức tạp của Merge Conflict trong dự án di động có nhiều lập trình viên?',
    options: [
      'Giữ nhánh tính năng mở trong 3–4 tuần liên tục cho đến khi hoàn thiện toàn bộ ứng dụng rồi mới đồng bộ với main một lần.',
      'Yêu cầu tất cả thành viên chỉ viết mã chung vào một tệp MainActivity.kt duy nhất để dễ theo dõi.',
      'Tắt toàn bộ quy tắc Branch Protection để ai đẩy mã lên trước thì được quyền ghi đè công việc của người đẩy sau.',
      'Chia nhỏ tác vụ với nhánh sống ngắn, thường xuyên kéo cập nhật từ nhánh chính về nhánh cá nhân và phân tách cấu trúc module/tệp rõ ràng.',
    ],
    correctIndex: 3,
    explanation:
      'Merge Conflict trở nên nghiêm trọng khi nhánh phân kỳ quá lâu và nhiều người sửa chồng chéo trên cùng tệp. Việc tách nhiệm vụ nhỏ để nhánh sống ngắn (vài ngày), đồng bộ thường xuyên với nhánh chính và thiết kế kiến trúc phân tách rõ module/screen giúp mỗi thay đổi ít chồng lấn và nếu có xung đột cũng rất nhỏ, dễ xử lý.',
    theory:
      'Giảm Merge Conflict dựa trên ba nguyên tắc: nhánh sống ngắn (short-lived branches), tích hợp/đồng bộ thường xuyên và tổ chức mã nguồn theo module có ranh giới trách nhiệm rõ ràng.',
    examTip:
      'Nhánh sống càng lâu thì độ lệch với main càng lớn => nguy cơ Merge Conflict tăng theo cấp số nhân.',
  },
  {
    id: 'MAD-TEAM-24',
    topicId: 'MAD-TEAM',
    difficulty: 'hard',
    keywords: ['Git', 'Commit', 'Git Workflow'],
    question:
      'Một Commit lỗi đã được gộp và đẩy lên nhánh dùng chung main mà nhiều thành viên khác đã kéo về phát triển tiếp. Vì sao KHÔNG ĐƯỢC dùng git reset --hard kết hợp git push --force lên main, và cách khắc phục đúng là gì?',
    codeSnippet: `# ❌ Nguy hiểm trên nhánh chung main
git reset --hard HEAD~1
git push --force origin main

# ✅ An toàn trên nhánh chung main
git revert <bad_commit_hash>
git push origin main`,
    options: [
      'Vì git revert sẽ xóa sạch dấu vết Commit lỗi khỏi máy chủ giúp giảm dung lượng lưu trữ tốt hơn git reset.',
      'Vì viết lại lịch sử nhánh chung sẽ phá vỡ sự đồng bộ trên máy mọi thành viên khác (dễ tạo Commit trùng lặp hoặc mất công việc); cần dùng git revert để tạo một Commit mới đảo ngược thay đổi lỗi mà vẫn giữ lịch sử liền mạch.',
      'Vì GitHub hoàn toàn không hỗ trợ lệnh git reset trên máy cục bộ đối với các dự án dùng ngôn ngữ Kotlin.',
      'Vì git push --force chỉ hoạt động trên các tệp văn bản thuần túy và không thể thay đổi tệp cấu hình Gradle.',
    ],
    correctIndex: 1,
    explanation:
      'Nguyên tắc vàng của Git là không bao giờ viết lại lịch sử (rebase, reset --hard + force push) của các nhánh công khai/dùng chung như main hay develop. Khi mã băm Commit bị thay đổi trên remote, các nhánh mà đồng đội đã tách ra từ Commit cũ sẽ bị lệch lịch sử nghiêm trọng, gây xung đột dây chuyền hoặc vô tình đẩy lại mã lỗi. Lệnh git revert an toàn vì nó giữ nguyên lịch sử cũ và thêm một Commit mới phủ định chính xác thay đổi của Commit lỗi.',
    theory:
      'Trên nhánh dùng chung, luôn dùng git revert (tạo Commit đảo ngược mới, bảo toàn lịch sử) thay vì git reset/rebase kèm force push (viết lại lịch sử gây phá vỡ đồng bộ toàn nhóm).',
    examTip:
      'Quy tắc vàng Git: Nhánh cá nhân chưa chia sẻ có thể rebase/amend; nhánh chung (main/develop) bị lỗi thì BẮT BUỘC dùng git revert.',
  },
  {
    id: 'MAD-TEAM-25',
    topicId: 'MAD-TEAM',
    difficulty: 'hard',
    keywords: ['Git', 'Branch', 'Conflict'],
    question:
      'Sau khi rebase nhánh feature/payment cá nhân (đã từng push trước đó lên remote), vì sao các kỹ sư kinh nghiệm luôn ưu tiên lệnh git push --force-with-lease thay vì git push --force?',
    codeSnippet: `git rebase origin/main
git push --force-with-lease origin feature/payment`,
    options: [
      '--force-with-lease kiểm tra xem nhánh remote có Commit mới nào mà máy cục bộ chưa biết hay không; nếu có (ví dụ đồng đội vừa push hỗ trợ lên cùng nhánh), lệnh sẽ từ chối đẩy để tránh âm thầm ghi đè mất mã nguồn của người khác.',
      '--force-with-lease tự động chạy toàn bộ bộ UI Test trên máy chủ CI trước khi cho phép cập nhật lịch sử nhánh.',
      '--force-with-lease giúp giữ nguyên mã băm SHA-1 cũ của tất cả Commit sau khi rebase nên không làm thay đổi lịch sử.',
      '--force-with-lease tự động gộp luôn nhánh feature/payment vào main mà không cần tạo Pull Request hay chờ duyệt.',
    ],
    correctIndex: 0,
    explanation:
      'Sau khi rebase nhánh đã push, lịch sử cục bộ khác với remote nên git push thông thường sẽ bị từ chối. Dùng --force mù quáng sẽ ghi đè thẳng lên remote, có thể xóa mất Commit mà đồng đội vừa đẩy lên nhánh đó (hoặc bot vừa cập nhật). Tùy chọn --force-with-lease kiểm tra trạng thái con trỏ remote-tracking cục bộ so với remote thực tế: nếu remote đã thay đổi ngoài dự kiến, Git sẽ chặn thao tác để bạn kiểm tra lại an toàn.',
    theory:
      'git push --force-with-lease là phiên bản an toàn của force push, chỉ cho phép ghi đè nhánh từ xa khi trạng thái remote khớp với bản cập nhật gần nhất mà máy cục bộ đã biết.',
    examTip:
      'Cần đẩy sau khi rebase nhánh cá nhân? Luôn chọn --force-with-lease thay vì --force để chống ghi đè nhầm Commit của đồng đội.',
  },
  {
    id: 'MAD-TEAM-26',
    topicId: 'MAD-TEAM',
    difficulty: 'hard',
    keywords: ['Merge', 'Conflict', 'Test', 'CI/CD'],
    question:
      'Nhánh feature/pricing thay đổi chữ ký hàm calculateDiscount(price) thành calculateDiscount(price, tier) trong tệp Pricing.kt, còn nhánh feature/checkout ở tệp CheckoutViewModel.kt vừa thêm lệnh gọi mới tới hàm calculateDiscount(price) cũ. Khi gộp hai nhánh, Git báo Merge thành công không có Conflict văn bản nhưng ứng dụng lại hỏng. Hiện tượng này gọi là gì và cơ chế nào phát hiện hiệu quả nhất?',
    options: [
      'Gọi là Fast-Forward Error; chỉ có thể phát hiện bằng cách tắt tính năng tự động gộp của Git và luôn sửa mọi tệp bằng tay.',
      'Gọi là Binary Conflict; được xử lý triệt để bằng cách bổ sung tệp Pricing.kt vào danh sách .gitignore.',
      'Gọi là Semantic Conflict (xung đột ngữ nghĩa/logic); được phát hiện kịp thời nhờ quy trình CI chạy Build biên dịch và bộ Test tự động trên trạng thái mã sau khi hợp nhất.',
      'Gọi là Rebase Drift; chỉ xảy ra khi nhóm sử dụng hệ điều hành khác nhau giữa Windows và macOS.',
    ],
    correctIndex: 2,
    explanation:
      'Git chỉ so sánh xung đột ở mức văn bản dòng mã nên khi hai nhánh sửa ở hai tệp khác nhau, Git vẫn merge sạch sẽ dù logic hoặc chữ ký hàm đã không còn tương thích — đây gọi là Semantic Conflict (xung đột ngữ nghĩa). Để chặn lỗi này lọt vào main, hệ thống CI (như GitHub Actions chạy trên merge commit tạm của PR, hoặc Merge Queue) sẽ tự động biên dịch (Build) và chạy Unit/Integration Test trên mã đã hợp nhất.',
    theory:
      'Semantic Conflict xảy ra khi mã gộp không báo xung đột văn bản nhưng mâu thuẫn về mặt biên dịch hoặc hành vi nghiệp vụ; CI tự động Build và Test trên kết quả hợp nhất là lớp phòng thủ cốt lõi.',
    examTip:
      'Merge không báo Conflict của Git KHÔNG đảm bảo code chạy đúng — vẫn có thể dính Semantic Conflict, cần CI Build + Test xác nhận.',
  },
  {
    id: 'MAD-TEAM-27',
    topicId: 'MAD-TEAM',
    difficulty: 'hard',
    keywords: ['Git Workflow', 'Branch', 'CI/CD', 'Build'],
    question:
      'Một đội phát triển ứng dụng di động áp dụng Trunk-Based Development nhưng cần xây dựng một tính năng thanh toán lớn mất 3 tuần, trong khi vẫn phải phát hành bản cập nhật hàng tuần từ nhánh main. Giải pháp kỹ thuật chuẩn nào cho phép tích hợp mã liên tục mỗi ngày mà không làm lộ tính năng dở dang cho người dùng?',
    options: [
      'Tạm ngừng toàn bộ lịch phát hành trong 3 tuần và không cho bất kỳ lập trình viên nào gộp mã sửa lỗi vào main.',
      'Giữ toàn bộ mã thanh toán trên máy cá nhân không Commit lên Git cho đến ngày cuối cùng của tuần thứ ba.',
      'Xóa các tệp tính năng thanh toán ngay trước mỗi lần Build phát hành rồi gõ lại sau khi đã đẩy ứng dụng lên cửa hàng.',
      'Bọc tính năng đang phát triển sau một Feature Flag (Feature Toggle) mặc định tắt trên production, cho phép hợp nhất từng PR nhỏ vào main hằng ngày và bật dần khi hoàn thiện.',
    ],
    correctIndex: 3,
    explanation:
      'Feature Flag (Feature Toggle — có thể cấu hình cục bộ theo Build variant hoặc từ xa qua Firebase Remote Config) là mảnh ghép kinh điển đi kèm Trunk-Based Development. Nó cho phép chia nhỏ tính năng 3 tuần thành nhiều PR gọn nhẹ, hợp nhất vào main mỗi ngày để CI liên tục kiểm tra biên dịch/test, nhưng ẩn hoàn toàn luồng chưa hoàn thiện khỏi người dùng thực khi phát hành bản Build hàng tuần.',
    theory:
      'Kết hợp Trunk-Based Development với Feature Flags tách bạch thời điểm "tích hợp/triển khai mã nguồn" khỏi thời điểm "kích hoạt tính năng cho người dùng", giúp duy trì main luôn ở trạng thái sẵn sàng phát hành.',
    examTip:
      'Thấy đề hỏi: "Trunk-Based + tính năng lớn kéo dài nhiều tuần + vẫn phải release đều" => đáp án chuẩn là Feature Flag / Feature Toggle.',
  },
  {
    id: 'MAD-TEAM-28',
    topicId: 'MAD-TEAM',
    difficulty: 'hard',
    keywords: ['Pipeline', 'Build', 'Test'],
    question:
      'Pipeline CI cho ứng dụng Android của nhóm đang mất 35 phút cho mỗi lần đẩy Commit lên Pull Request, khiến lập trình viên phải chờ rất lâu. Phương án tối ưu Pipeline nào dưới đây đúng chuẩn kỹ thuật mà KHÔNG làm giảm chất lượng kiểm chứng?',
    codeSnippet: `jobs:
  lint:
    runs-on: ubuntu-latest
    steps: [ ... ] # ~1 phút
  unit-test:
    runs-on: ubuntu-latest
    steps: [ ... ] # ~2 phút
  build-debug:
    runs-on: ubuntu-latest
    steps: [ ... ] # ~3 phút`,
    options: [
      'Bật cơ chế Cache cho Gradle/dependencies, tách chạy song song (parallel jobs) các tác vụ độc lập như Lint và Unit Test, đồng thời giữ UI Test nặng trên Emulator chạy theo lịch (nightly) hoặc khi gộp vào nhánh release.',
      'Xóa bỏ toàn bộ Unit Test và chỉ giữ lại bước kiểm tra chính tả README để Pipeline hoàn thành dưới 10 giây.',
      'Tắt cơ chế chạy CI tự động trên Pull Request và chỉ chạy kiểm thử mỗi tháng một lần trên máy trưởng nhóm.',
      'Tắt trình biên dịch Kotlin và đẩy thẳng mã nguồn chưa kiểm tra vào nhánh main để tiết kiệm chi phí máy chủ CI.',
    ],
    correctIndex: 0,
    explanation:
      'Tối ưu CI Pipeline chuyên nghiệp tập trung vào tốc độ phản hồi mà vẫn giữ vững chất lượng: (1) lưu cache các thư viện Gradle/CocoaPods và Gradle build cache để tránh tải/biên dịch lại từ đầu, (2) tách job độc lập (Lint, Unit Test, Build) chạy song song để rút ngắn tổng thời gian thực thi (critical path), và (3) phân tầng kiểm thử (test fast trên mọi PR, UI Test nặng chạy chọn lọc trước khi merge/nightly). Các phương án khác đều hy sinh chất lượng cốt lõi.',
    theory:
      'Tối ưu CI/CD Pipeline di động dựa trên dependency/build caching, thực thi song song các job độc lập (parallelism) và phân tầng bộ kiểm thử theo tần suất kích hoạt.',
    examTip:
      'Muốn Pipeline nhanh mà không giảm chất lượng: Cache dependencies + Chạy song song (Parallel) + Phân tầng UI Test nặng.',
  },
  {
    id: 'MAD-TEAM-29',
    topicId: 'MAD-TEAM',
    difficulty: 'hard',
    keywords: ['Test', 'CI/CD', 'Pipeline'],
    question:
      'Trong một CI Pipeline, nhiều bài UI Test bị "Flaky" (lúc chạy qua, lúc báo lỗi ngẫu nhiên dù mã nguồn không đổi). Nếu nhóm chọn cách thêm cờ continue-on-error: true cho bước Test để Pipeline luôn báo xanh, hệ quả nghiêm trọng nhất sẽ là gì?',
    options: [
      'Ứng dụng di động sẽ tự động chuyển từ ngôn ngữ Kotlin sang Java khi đóng gói tệp APK.',
      'Hệ thống Git sẽ không còn cho phép tạo nhánh mới từ nhánh main vì bộ nhớ cache bị đầy.',
      'Vô hiệu hóa vai trò chốt chặn chất lượng (Quality Gate) của CI, khiến các lỗi hồi quy thật sự dễ dàng lọt thẳng vào nhánh chính và làm đội ngũ mất hoàn toàn niềm tin vào bộ Test.',
      'Tốc độ chạy các bài Unit Test trên máy cục bộ sẽ bị chậm đi gấp mười lần so với trước đó.',
    ],
    correctIndex: 2,
    explanation:
      'Cờ continue-on-error: true biến bước kiểm thử thành cảnh báo không bắt buộc, khiến Pipeline vẫn hiện màu xanh ngay cả khi có lỗi thật nghiêm trọng. Hậu quả là Quality Gate bị phá vỡ, lỗi hồi quy lọt vào nhánh chính và lập trình viên sinh tâm lý phớt lờ kết quả Test. Cách xử lý đúng với Flaky Test là cách ly (quarantine) riêng các test không ổn định để điều tra sửa triệt để nguyên nhân (như race condition, phụ thuộc mạng/thời gian), giữ cho cổng CI chính luôn đáng tin cậy.',
    theory:
      'Quality Gate trong CI/CD chỉ có giá trị khi kết quả Test đáng tin cậy và chặn được mã lỗi; bỏ qua lỗi Test làm sụp đổ niềm tin vào tự động hóa và đẩy lỗi thật ra sản phẩm.',
    examTip:
      'Gặp Flaky Test: KHÔNG tắt hay bỏ qua cả bước Test (continue-on-error); hãy cô lập (quarantine) và sửa nguyên nhân gốc rễ.',
  },
  {
    id: 'MAD-TEAM-30',
    topicId: 'MAD-TEAM',
    difficulty: 'hard',
    keywords: ['Conflict', 'Merge', 'Build', 'Code Review'],
    question:
      'Khi hai Pull Request cùng bổ sung thư viện mới dẫn đến xung đột trong tệp khóa phiên bản phụ thuộc (như Podfile.lock ở iOS hoặc package-lock.json ở React Native), cách xử lý đúng chuẩn kỹ thuật nhất là gì?',
    options: [
      'Xóa vĩnh viễn tệp lockfile khỏi kho Git và thêm nó vào .gitignore để cả nhóm không bao giờ gặp xung đột nữa.',
      'Giải quyết xung đột ở tệp khai báo gốc (Podfile / package.json), sau đó chạy lại trình quản lý gói (pod install / npm install) để tái sinh tệp lockfile nhất quán rồi kiểm tra Build và Commit.',
      'Tự tay gõ sửa các chuỗi mã băm integrity bên trong tệp lockfile bằng trình soạn thảo văn bản rồi bỏ qua bước chạy Build.',
      'Luôn chọn giữ nguyên phiên bản lockfile của nhánh main và bỏ qua thư viện mới mà nhánh tính năng vừa thêm vào.',
    ],
    correctIndex: 1,
    explanation:
      'Tệp lockfile đảm bảo mọi máy lập trình viên và máy chủ CI đều cài chính xác cùng phiên bản thư viện (reproducible build), vì vậy KHÔNG nên xóa khỏi Git. Tuy nhiên, việc tự sửa tay cấu trúc và mã kiểm tra toàn vẹn (checksum/hash) trong lockfile rất dễ gây hỏng tệp. Quy trình chuẩn là giải quyết xung đột trên tệp manifest gốc (Podfile, package.json), chạy lại công cụ cài gói để tự động tái sinh lockfile hợp lệ, chạy Build/Test xác nhận rồi mới Commit.',
    theory:
      'Đối với các tệp lockfile sinh tự động bởi trình quản lý gói, luôn xử lý xung đột tại tệp khai báo nguồn và chạy lại công cụ quản lý gói để tái tạo lockfile nhất quán thay vì sửa tay.',
    examTip:
      'Xung đột lockfile (Podfile.lock / package-lock.json): Sửa file gốc -> Chạy lại lệnh install để tái sinh lockfile -> Test Build -> Commit.',
  },
];
