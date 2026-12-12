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
      'Lưu trữ vĩnh viễn toàn bộ lịch sử phiên bản và đồ thị mã băm Commit của dự án trước khi đồng bộ lên máy chủ từ xa.',
      'Cất tạm các thay đổi đang làm dở vào một ngăn xếp riêng để lập trình viên chuyển nhanh sang nhánh khác mà chưa cần tạo Commit.',
      'Tập hợp có chọn lọc các thay đổi đã chuẩn bị sẵn để đưa vào bản chụp (snapshot) của lần Commit tiếp theo.',
      'Lưu bộ nhớ đệm con trỏ các nhánh theo dõi từ xa tải về sau lệnh fetch nhằm so sánh khác biệt trước khi hợp nhất.',
    ],
    correctIndex: 2,
    hint: 'Hãy nghĩ đến lệnh git add nằm giữa lúc bạn sửa tệp trên máy và lúc bạn chốt lịch sử bằng git commit.',
    explanation:
      'Staging Area (Index) cho phép lập trình viên chọn chính xác những tệp hoặc đoạn thay đổi nào (qua git add) sẽ được đóng gói vào bản chụp của lần Commit tiếp theo, giúp mỗi Commit gọn gàng và đúng chủ đề. Lưu trữ vĩnh viễn lịch sử thuộc về Local Repository, cất tạm thay đổi dở dang là vai trò của git stash, còn giữ con trỏ từ xa là nhiệm vụ của remote-tracking branch.',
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
      'Ngăn Git theo dõi các tệp untracked sinh ra khi Build, cache IDE và cấu hình cục bộ như local.properties.',
      'Tự động xóa sạch lịch sử các tệp nhạy cảm đã từng commit trước đó như release keystore hay API key khỏi toàn bộ kho lưu trữ.',
      'Khóa quyền chỉnh sửa đối với các tệp cấu hình Gradle và manifest cốt lõi để thành viên mới không vô tình ghi đè khi đẩy mã.',
      'Bỏ qua bước kiểm tra xung đột hợp nhất trên các tệp sinh tự động mỗi khi hai nhánh tính năng cùng thay đổi cấu hình biên dịch.',
    ],
    correctIndex: 0,
    hint: 'Tệp này ảnh hưởng tới các tệp chưa được Git theo dõi (untracked) ngay trong thư mục làm việc của bạn.',
    explanation:
      'Tệp .gitignore khai báo các mẫu đường dẫn để Git bỏ qua những tệp chưa được theo dõi (untracked) như thư mục build/, .gradle/, Pods/, cache IDE hay local.properties, giúp kho sạch sẽ và tránh lộ cấu hình máy cá nhân. Lưu ý .gitignore không tự xóa lịch sử tệp đã từng commit trước đó (phải dùng git rm --cached hoặc công cụ viết lại lịch sử), không phân quyền chỉnh sửa và không tắt cơ chế kiểm tra xung đột của Git.',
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
      'Là bản sao hoàn chỉnh toàn bộ thư mục mã nguồn sang một thư mục ẩn riêng trong .git để lập trình viên thử nghiệm độc lập.',
      'Là cơ chế khóa độc quyền các tệp đang sửa trên máy chủ từ xa nhằm đảm bảo tại một thời điểm chỉ một người chỉnh sửa một module.',
      'Là một kho lưu trữ cục bộ tách biệt hoàn toàn với lịch sử gốc, chỉ đồng bộ dữ liệu trở lại khi thực hiện thao tác đẩy nhánh.',
      'Là một con trỏ nhẹ có thể di chuyển trỏ tới một Commit, giúp tách luồng phát triển tính năng hoặc sửa lỗi khỏi nhánh chính.',
    ],
    correctIndex: 3,
    hint: 'Vì sao việc tạo và chuyển nhánh trong Git diễn ra gần như tức thời dù dự án có hàng nghìn tệp mã nguồn?',
    explanation:
      'Trong Git, Branch thực chất chỉ là một con trỏ nhẹ (lightweight movable pointer) lưu mã băm SHA-1 của một Commit, nên tạo và chuyển nhánh diễn ra gần như tức thời. Cơ chế này giúp phát triển nhiều tính năng song song mà không ảnh hưởng nhánh chính ổn định. Git không sao chép toàn bộ thư mục dự án thành bản riêng, không tách kho lưu trữ độc lập và cũng không dùng cơ chế khóa tệp tập trung như một số hệ thống quản lý phiên bản đời cũ.',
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
      'Một Commit gộp toàn bộ công việc của cả một sprint để lịch sử Git chỉ có một mốc duy nhất cho mỗi đợt phát hành.',
      'Một Commit đóng gói trọn vẹn một thay đổi logic độc lập, giữ dự án biên dịch ổn định và kèm thông điệp mô tả rõ mục đích.',
      'Một Commit chỉ được phép thay đổi tối đa một tệp mã nguồn duy nhất nhằm thu hẹp phạm vi mỗi khi cần hoàn tác bằng git revert.',
      'Một Commit lưu liên tục các đoạn mã còn dang dở (WIP) cứ sau vài phút để phòng mất dữ liệu trên máy cá nhân.',
    ],
    correctIndex: 1,
    hint: 'Hãy nghĩ đến việc đồng đội đọc diff để review hoặc cần dùng git revert hoàn tác đúng một thay đổi mà không làm gãy build.',
    explanation:
      'Atomic Commit đóng gói đúng một thay đổi logic hoàn chỉnh (có thể trải qua nhiều tệp liên quan như ViewModel, UI và Unit Test) nhưng vẫn giữ dự án biên dịch ổn định, giúp Code Review, tìm lỗi bằng git bisect và hoàn tác bằng git revert diễn ra an toàn. Gộp cả sprint khiến lịch sử rối rắm và khó tách lỗi, giới hạn cứng 1 tệp là máy móc vì một thay đổi logic thường chạm nhiều tệp, còn lưu mã dở dang WIP sẽ làm hỏng tính ổn định của lịch sử.',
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
      'Tạo nhánh tính năng từ main cục bộ, hoàn thiện rồi gộp trực tiếp về main trên máy cá nhân và chạy git push đẩy thẳng main lên remote.',
      'Chỉnh sửa trực tiếp trên nhánh develop chung của nhóm và chỉ tách nhánh riêng khi có lỗi nghiêm trọng cần vá gấp cho production.',
      'Tách nhánh tính năng từ thẻ tag phát hành gần nhất, hoàn tất xong thì dùng git cherry-pick chuyển từng Commit sang nhánh main.',
    ],
    correctIndex: 0,
    hint: 'Quy trình này nhằm bảo vệ nhánh main bằng cách tách nhánh từ phiên bản mới nhất và luôn đi qua cổng kiểm duyệt trước khi gộp.',
    explanation:
      'Feature Branch Workflow tách mọi tính năng mới sang nhánh riêng khởi tạo từ bản main mới nhất để giảm lệch lịch sử, sau đó đẩy nhánh lên remote và mở Pull Request cho đồng đội Code Review cùng CI kiểm tra trước khi Merge vào main. Gộp cục bộ rồi đẩy thẳng lên main sẽ bỏ qua cổng PR/Review, sửa trực tiếp trên nhánh chung dễ làm hỏng build của nhóm, còn tách từ tag cũ và cherry-pick sẽ gây phân mảnh lịch sử và dễ bỏ sót thay đổi.',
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
      'Đồng bộ các Commit mới nhất từ nhánh chính trên remote về máy cục bộ trước khi tiếp tục phát triển tính năng kế tiếp.',
      'Tạo một nhánh sao lưu cố định trên máy chủ Git để lưu giữ trạng thái mã nguồn cũ sau khi đã gộp nhánh tính năng.',
      'Đóng gói và ký số bản phát hành APK hoặc IPA từ nhánh cá nhân để phân phối trực tiếp lên cửa hàng.',
      'Tạo không gian xem diff, thực hiện Code Review và chạy kiểm tra CI trước khi chấp nhận gộp nhánh vào nhánh đích.',
    ],
    correctIndex: 3,
    hint: 'Hãy nghĩ đến bước trung gian trên GitHub/GitLab giúp cả con người lẫn hệ thống tự động kiểm chứng mã trước khi bấm Merge.',
    explanation:
      'Pull Request (PR) là cổng kiểm soát chất lượng cộng tác trên GitHub/GitLab/Bitbucket: hiển thị trực quan phần khác biệt mã nguồn (diff), cho phép đồng đội nhận xét chi tiết từng dòng trong quá trình Code Review và tự động kích hoạt các bước kiểm tra CI trước khi chấp nhận gộp vào nhánh đích. Đồng bộ từ remote là nhiệm vụ của fetch/pull, tạo mốc lưu trữ là vai trò của tag, còn ký số phát hành nằm ở giai đoạn CD sau khi mã đã tích hợp.',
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
      'Hai nhánh phân kỳ cùng chỉnh sửa một tệp mã nguồn nhưng ở hai hàm tách biệt cách nhau nhiều dòng trong tệp đó.',
      'Hai lập trình viên cùng thêm hai tệp Kotlin mới có cấu trúc lớp tương tự nhau nhưng đặt tên khác nhau trong cùng package.',
      'Cả hai nhánh cùng thay đổi khác nhau trên cùng vùng dòng của một tệp, hoặc một nhánh chỉnh sửa trong khi nhánh kia đã xóa tệp đó.',
      'Nhánh tính năng có số lượng Commit mới nhiều hơn đáng kể so với nhánh main và tách ra từ một mốc lịch sử cũ hơn vài ngày.',
    ],
    correctIndex: 2,
    hint: 'Git có thể tự động gộp miễn là hai nhánh không đụng chạm mâu thuẫn vào cùng một vị trí dòng mã hoặc cùng một tệp bị xóa.',
    explanation:
      'Git tự động gộp được các thay đổi nằm ở tệp khác nhau hoặc ở những vùng dòng không giao nhau trong cùng một tệp, bất kể số lượng Commit chênh lệch bao nhiêu. Merge Conflict chỉ xảy ra khi Git không thể tự suy đoán phiên bản nào cần giữ — cụ thể là khi cả hai nhánh cùng chỉnh sửa cùng một vùng dòng trên cùng tệp, hoặc một nhánh sửa nội dung trong khi nhánh kia đã xóa tệp đó.',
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
      'Tự động phát hành mọi thay đổi vừa vượt qua kiểm thử đơn vị lên thẳng Google Play và App Store mà không cần bước duyệt.',
      'Tích hợp mã thường xuyên vào nhánh chung kèm tự động Build và chạy Test để phát hiện lỗi sớm ngay khi phát sinh.',
      'Tập hợp toàn bộ nhánh tính năng vào cuối mỗi sprint để đội ngũ QA kiểm thử hồi quy thủ công tập trung trên thiết bị thật.',
      'Duy trì nhiều nhánh phát hành dài hạn song song cho từng phiên bản hệ điều hành Android và iOS nhằm cô lập lỗi phát sinh.',
    ],
    correctIndex: 1,
    hint: 'Phân biệt rõ chữ "Integration" (tích hợp mã và kiểm chứng sớm) với "Deployment" (phát hành lên production).',
    explanation:
      'Continuous Integration khuyến khích lập trình viên hợp nhất các thay đổi nhỏ vào kho chung thường xuyên (nhiều lần mỗi ngày), đồng thời tự động kích hoạt Build và chạy Test để phát hiện ngay lỗi biên dịch, lỗi hồi quy hoặc xung đột tích hợp. Tự động đẩy thẳng lên cửa hàng thuộc về Continuous Deployment (CD), gộp dồn cuối sprint đi ngược triết lý CI (dễ gây "integration hell"), còn duy trì nhiều nhánh dài hạn là đặc trưng quản lý nhánh kiểu cũ chứ không phải mục tiêu của CI.',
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
      'Thay thế hoàn toàn vai trò của bộ kiểm thử tự động (Unit Test và UI Test) khi nhóm không đủ thời gian viết test trong sprint.',
      'Tập trung toàn bộ quyền hiểu biết về các phân hệ kiến trúc cốt lõi cho một kỹ sư trưởng duy nhất để kiểm soát rủi ro thay đổi.',
      'Lan tỏa tri thức kiến trúc trong nhóm, duy trì phong cách mã nhất quán và nâng cao năng lực kỹ thuật chung cho các thành viên.',
      'Tự động chuẩn hóa toàn bộ khoảng trắng và định dạng cú pháp của dự án mà không cần cấu hình linter hay formatter trong CI.',
    ],
    correctIndex: 2,
    hint: 'Hãy nghĩ đến giá trị cộng tác dài hạn khi nhiều người cùng đọc và thảo luận về mã nguồn của nhau trong đội ngũ.',
    explanation:
      'Bên cạnh việc bắt bug sớm, Code Review là kênh chia sẻ tri thức kỹ thuật (knowledge sharing) hiệu quả nhất trong nhóm: các thành viên học hỏi lẫn nhau, nhiều người cùng nắm rõ kiến trúc dự án (giảm rủi ro "bus factor") và giữ phong cách mã đồng nhất, dễ bảo trì. Code Review không thay thế kiểm thử tự động, hướng tới phân tán chứ không tập trung tri thức vào một người, và việc căn chỉnh cú pháp nên giao cho linter/formatter tự động.',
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
      'Chuỗi các giai đoạn và tác vụ tự động chạy theo thứ tự định sẵn (Lint, Test, Build, Distribute) khi có sự kiện kích hoạt.',
      'Một nhánh Git trung gian dùng để gộp các nhánh tính năng trước khi kiểm thử viên tải mã về biên dịch thủ công trên máy cá nhân.',
      'Tệp cấu hình quản lý phiên bản phụ thuộc của Gradle hoặc CocoaPods giúp mọi thành viên cài cùng bộ thư viện.',
      'Kênh truyền sự kiện thời gian thực giữa IDE và thiết bị di động giúp nạp lại giao diện nhanh lúc lập trình.',
    ],
    correctIndex: 0,
    hint: 'Hãy hình dung "đường ống" tự động hóa mà mã nguồn phải đi qua từ lúc push/mở PR cho đến khi ra gói cài đặt.',
    explanation:
      'CI/CD Pipeline là dây chuyền tự động hóa định nghĩa bằng mã (thường là YAML) gồm các giai đoạn nối tiếp hoặc song song như Lint, Unit Test, Build gói APK/AAB/IPA, UI Test và Distribute, tự động chạy mỗi khi có sự kiện như push hoặc mở Pull Request. Nó khác với nhánh Git trung gian (như develop), tệp quản lý thư viện (build.gradle/Podfile) hay công cụ Hot Reload trên IDE.',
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
      'git fetch chỉ kiểm tra xem remote có Commit mới hay không mà không tải dữ liệu, còn git pull mới thực sự tải đối tượng Commit về máy.',
      'git fetch tự động tích hợp thay đổi từ remote bằng cơ chế rebase tuyến tính, còn git pull luôn tạo một Merge Commit hai cha.',
      'git fetch cập nhật các tệp trong Working Directory nhưng giữ nguyên con trỏ nhánh, còn git pull cập nhật con trỏ nhánh nhưng giữ nguyên tệp.',
      'git fetch chỉ tải Commit mới về nhánh theo dõi từ xa (origin/main) mà không chạm vào nhánh làm việc, còn git pull thực hiện fetch kèm tự động Merge hoặc Rebase.',
    ],
    correctIndex: 3,
    hint: 'Quan sát dòng git log HEAD..origin/main sau git fetch: dữ liệu đã về máy nhưng nhánh hiện tại (HEAD) đã thay đổi chưa?',
    explanation:
      'Lệnh git fetch thực sự tải đầy đủ các đối tượng Commit mới về kho cục bộ và cập nhật con trỏ remote-tracking branch (như origin/main), nhưng hoàn toàn không chạm vào nhánh làm việc hay Working Directory, giúp bạn xem trước thay đổi (git log/diff) an toàn. Ngược lại, git pull là lệnh gộp thực hiện git fetch sau đó lập tức tích hợp (mặc định là merge, hoặc rebase nếu cấu hình) vào nhánh hiện tại.',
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
      'Xóa một trong hai dòng hằng số nhưng giữ lại các dòng đánh dấu <<<<<<<, =======, >>>>>>> để Git nhận diện nguồn gốc hai nhánh.',
      'Chọn giữ giá trị đúng theo nghiệp vụ, xóa sạch toàn bộ dòng ký hiệu xung đột, sau đó chạy git add và git commit để hoàn tất Merge.',
      'Chỉ cần sửa giá trị hằng số đúng trong tệp rồi chạy ngay git commit -m "resolve" vì Git tự động stage mọi tệp đang bị Conflict.',
      'Chạy lệnh git merge --abort để Git tự động ưu tiên giữ lại giá trị hằng số từ nhánh feature/timeout rồi hoàn tất Merge Commit.',
    ],
    correctIndex: 1,
    hint: 'Các dòng <<<<<<<, =======, >>>>>>> có phải cú pháp Kotlin hợp lệ không, và làm sao báo cho Git biết tệp đã sửa xong?',
    explanation:
      'Đoạn giữa <<<<<<< HEAD và ======= thuộc nhánh hiện tại (15_000L), còn đoạn giữa ======= và >>>>>>> feature/timeout thuộc nhánh đang gộp vào (30_000L). Lập trình viên cần chọn (hoặc kết hợp) mã đúng, xóa sạch các dòng ký hiệu đánh dấu (nếu giữ lại sẽ gây lỗi biên dịch ngay), rồi chạy git add để báo Git tệp đã hết xung đột trước khi git commit hoàn tất Merge. Lệnh git merge --abort dùng để hủy toàn bộ quá trình gộp chứ không giải quyết xung đột.',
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
      'Khi cả nhánh đích và nhánh tính năng đều có các Commit mới độc lập nhưng chỉnh sửa trên những tệp hoàn toàn khác nhau không chồng lấn.',
      'Khi nhánh tính năng chỉ chứa duy nhất một Commit và đã vượt qua toàn bộ kiểm tra tự động của hệ thống CI trước khi thực hiện gộp.',
      'Khi nhánh đích chưa có thêm Commit mới nào từ lúc tách nhánh, nên Git chỉ cần dịch chuyển con trỏ nhánh tiến thẳng lên.',
      'Khi lập trình viên sử dụng cờ --no-ff để yêu cầu Git bỏ qua bước so sánh tổ tiên chung và chép thẳng nội dung nhánh nguồn sang nhánh đích.',
    ],
    correctIndex: 2,
    hint: 'Hãy vẽ đồ thị lịch sử hai nhánh: trong trường hợp nào đường đi từ nhánh đích tới đỉnh nhánh nguồn là một đường thẳng không phân kỳ?',
    explanation:
      'Fast-Forward Merge chỉ xảy ra khi nhánh đích (ví dụ main) chưa có thêm Commit mới nào kể từ lúc nhánh tính năng tách ra, tức nhánh đích là tổ tiên trực tiếp trên một đường thẳng nên Git chỉ việc dịch chuyển con trỏ nhánh tiến lên mà không sinh Merge Commit. Nếu cả hai nhánh đều có Commit mới (dù khác tệp), lịch sử đã phân kỳ nên phải dùng 3-Way Merge; còn cờ --no-ff lại ép tạo Merge Commit ngay cả khi có thể Fast-Forward.',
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
      'Gom toàn bộ các Commit nhỏ trong Pull Request thành một Commit duy nhất, gọn gàng và dễ hoàn tác trên nhánh main.',
      'Giữ nguyên toàn bộ từng Commit rời rạc của nhánh tính năng và tạo thêm một Merge Commit hai cha để bảo toàn biểu đồ phân nhánh đầy đủ.',
      'Áp dụng lại từng Commit riêng lẻ của Pull Request lên đầu nhánh main theo đường thẳng để giữ nguyên chi tiết lịch sử từng bước chỉnh sửa.',
      'Tự động gộp nhánh tính năng vào main mà bỏ qua bước kiểm tra xung đột văn bản bằng cách luôn ưu tiên phiên bản mới hơn từ Pull Request.',
    ],
    correctIndex: 0,
    hint: 'Từ "Squash" mang nghĩa nén/ép nhiều bản ghi lại làm một — điều đó tác động ra sao tới lịch sử nhánh main?',
    explanation:
      'Trong quá trình phát triển và sửa theo góp ý Review, nhánh feature thường tích lũy nhiều Commit lặt vặt. "Squash and Merge" nén tất cả thay đổi đó thành một Commit duy nhất, sạch sẽ trên nhánh main, giúp dễ đọc changelog và dễ revert trọn tính năng chỉ với một mã băm. Giữ nguyên nhánh kèm Merge Commit 2 cha là "Create a merge commit", áp dụng lại từng Commit thẳng hàng là "Rebase and merge", và không chế độ nào tự bỏ qua Conflict.',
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
      'GitFlow chỉ cho phép tồn tại duy nhất nhánh main kết hợp feature flag, còn Trunk-Based Development bắt buộc tách riêng develop và release.',
      'GitFlow tối ưu cho dự án phát hành liên tục nhiều lần mỗi ngày, còn Trunk-Based Development chuyên dùng khi cần bảo trì nhiều phiên bản cũ.',
      'GitFlow sử dụng Pull Request và kiểm tra CI tự động để quản lý chất lượng, còn Trunk-Based Development yêu cầu đẩy mã trực tiếp không qua review.',
      'GitFlow duy trì các nhánh dài hạn (main, develop, release, hotfix) hợp chu kỳ phát hành theo đợt, còn Trunk-Based ưu tiên nhánh sống ngắn tích hợp liên tục vào nhánh chính.',
    ],
    correctIndex: 3,
    hint: 'Chú ý tên gọi: "Trunk-Based" xoay quanh một thân cây chính duy nhất với các nhánh rất ngắn, đối lập với cấu trúc đa nhánh dài hạn.',
    explanation:
      'GitFlow tổ chức nhiều nhánh dài hạn (main, develop) cùng nhánh release và hotfix, phù hợp sản phẩm phát hành theo từng đợt phiên bản rõ ràng nhưng dễ phát sinh xung đột nếu nhánh kéo dài. Ngược lại, Trunk-Based Development ưu tiên nhánh sống rất ngắn (vài giờ đến 1–2 ngày) tích hợp liên tục vào một nhánh chính (trunk/main) kết hợp CI/CD mạnh và Feature Flag — vẫn hoàn toàn dùng PR và Code Review chứ không bỏ qua kiểm duyệt.',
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
      'Chặn thành viên tách nhánh mới từ main trong suốt thời gian sprint và chỉ mở khóa nhánh vào ngày phát hành cuối chu kỳ.',
      'Cấm push trực tiếp và force push vào main, bắt buộc mở Pull Request có đủ phê duyệt review và vượt qua toàn bộ kiểm tra CI.',
      'Cho phép đẩy Commit trực tiếp lên main nhưng tự động gửi thông báo cho trưởng nhóm để thực hiện Code Review sau khi mã đã tích hợp.',
      'Tự động gộp mọi Pull Request ngay khi có một bình luận góp ý mà không cần chờ các bước kiểm tra CI (Build và Test) báo trạng thái đạt.',
    ],
    correctIndex: 1,
    hint: 'Mục tiêu của Branch Protection là ngăn mã chưa được kiểm chứng chạm vào nhánh chính ngay từ trước lúc gộp, nhưng không cản trở việc tách nhánh làm việc.',
    explanation:
      'Branch Protection Rules biến quy chuẩn làm việc nhóm thành hàng rào kỹ thuật bắt buộc: chặn direct push và force push lên main, yêu cầu mọi thay đổi đi qua Pull Request có đủ số lượng approval từ reviewer và bắt buộc toàn bộ status checks từ CI (Lint, Unit Test, Build) phải đạt trước khi mở nút Merge. Các thành viên vẫn tách nhánh mới từ main bình thường, và không bao giờ cho phép đẩy trực tiếp rồi mới review sau.',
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
      'Giữ PR nhỏ gọn đúng một mục tiêu, mô tả rõ ngữ cảnh kiểm thử, đính kèm ảnh hoặc video UI và tự rà soát diff trước khi gửi.',
      'Gom nhiều tính năng liên quan trong cả sprint vào một PR lớn duy nhất để reviewer có cái nhìn tổng thể toàn dự án và chỉ cần duyệt một lần.',
      'Gửi PR ở trạng thái sẵn sàng duyệt ngay khi mới viết xong khung sườn dù bản Build còn lỗi biên dịch để nhận góp ý sớm về giao diện.',
      'Lược bỏ phần mô tả thay đổi và ảnh chụp màn hình để tiết kiệm thời gian soạn thảo, để reviewer tự đọc danh sách diff suy luận yêu cầu.',
    ],
    correctIndex: 0,
    hint: 'Đặt mình vào vị trí reviewer: điều gì giúp bạn hiểu nhanh ngữ cảnh, không bị quá tải số dòng mã và thấy ngay thay đổi trên màn hình điện thoại?',
    explanation:
      'PR nhỏ gọn tập trung một mục tiêu giúp reviewer giữ sự tập trung và phát hiện lỗi logic sâu hơn nhiều so với PR khổng lồ gom nhiều tính năng (dễ dẫn tới duyệt qua loa). Viết rõ ngữ cảnh, đính kèm ảnh/video giao diện di động và tự rà soát diff trước giúp tiết kiệm thời gian giải thích; nếu mới làm khung sườn chưa biên dịch được thì nên dùng Draft PR thay vì gửi ở trạng thái sẵn sàng duyệt.',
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
      'Là xu hướng reviewer chỉ tập trung tìm lỗi hiệu năng và rò rỉ bộ nhớ sâu ở tầng dữ liệu mà bỏ qua kiểm tra luồng nghiệp vụ ở giao diện.',
      'Là tình trạng tác giả gộp quá nhiều thay đổi không liên quan vào một PR khiến reviewer bị quá tải và nhanh chóng bấm phê duyệt qua loa.',
      'Là việc tốn nhiều thời gian tranh cãi tiểu tiết hình thức (dấu cách, định dạng) thay vì logic và kiến trúc; nên tự động hóa bằng linter/formatter trong CI.',
      'Là hiện tượng hai lập trình viên cùng sửa một tệp cấu hình chung gây xung đột liên tục; nên khắc phục bằng cách kéo dài tuổi thọ nhánh tính năng.',
    ],
    correctIndex: 2,
    hint: 'Trong tâm lý kỹ thuật, "hiệu ứng nhà để xe đạp" mô tả việc con người dễ tranh luận gay gắt về thứ đơn giản, bề nổi hơn là vấn đề kiến trúc phức tạp.',
    explanation:
      'Bikeshedding (hiệu ứng nhà để xe đạp) trong Code Review là việc dành quá nhiều công sức tranh cãi các tiểu tiết bề nổi mang tính sở thích cá nhân (khoảng trắng, thứ tự import, vị trí ngoặc) trong khi bỏ sót lỗi logic, xử lý biên, kiến trúc hay bảo mật. Giải pháp hiệu quả nhất là giao các quy tắc định dạng cho công cụ tự động (ktlint, detekt, SwiftLint, Prettier) kiểm tra ngay trong CI để con người tập trung vào chất lượng thiết kế.',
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
      'Pipeline chỉ kích hoạt sau khi PR đã được gộp vào main, chạy tuần tự ktlintCheck, testDebugUnitTest rồi tự động phát hành bản APK mới.',
      'Runner Ubuntu tải mã nguồn PR, chạy tuần tự kiểm tra ktlint, Unit Test và biên dịch Debug APK; nếu bất kỳ bước nào lỗi thì job verify thất bại.',
      'Runner Ubuntu chạy song song cả ba bước trong cùng thời điểm; nếu ktlintCheck báo lỗi thì hai bước Unit Test và Build Debug vẫn tiếp tục chạy.',
      'Máy ảo Ubuntu thực thi kiểm tra quy chuẩn và Unit Test, sau đó tự động ký số bản phát hành Release AAB từ cấu hình Gradle để kiểm chứng đóng gói.',
    ],
    correctIndex: 1,
    hint: 'Đọc kỹ khối on (sự kiện kích hoạt), thứ tự thực thi mặc định của steps trong một job duy nhất và tên tác vụ Gradle assembleDebug.',
    explanation:
      'Khối on.pull_request.branches: [main] kích hoạt Pipeline ngay khi PR mở hoặc cập nhật nhắm vào main (chứ không đợi sau khi gộp). Các mục trong steps của cùng một job verify chạy tuần tự trên runner ubuntu-latest: checkout mã nguồn, chạy ktlintCheck và testDebugUnitTest, rồi biên dịch bản Debug APK (assembleDebug, không phải Release AAB). Mặc định nếu một bước trả về mã lỗi khác 0, các bước sau dừng lại và job verify báo thất bại.',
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
      'Continuous Delivery chỉ tự động hóa biên dịch và Unit Test trong CI, còn Continuous Deployment bổ sung thêm chạy UI Test trên thiết bị thật.',
      'Continuous Delivery dành cho phân phối bản thử nghiệm nội bộ lên staging, còn Continuous Deployment chỉ dùng khi cần thu hồi bản lỗi khẩn cấp.',
      'Continuous Delivery yêu cầu lập trình viên đóng gói APK/IPA thủ công trên máy cá nhân, còn Continuous Deployment tự động biên dịch trên máy chủ CI.',
      'Continuous Delivery giữ bản dựng sẵn sàng nhưng cần duyệt thủ công để lên production, còn Continuous Deployment tự động phát hành ngay khi vượt qua Pipeline.',
    ],
    correctIndex: 3,
    hint: 'Cả hai quy trình đều tự động hóa kiểm thử và đóng gói; ranh giới khác biệt duy nhất nằm ở bước cuối cùng đưa lên môi trường production.',
    explanation:
      'Cả Continuous Delivery và Continuous Deployment đều tự động hóa kiểm thử và đóng gói bản dựng trên Pipeline đến trạng thái sẵn sàng phát hành. Ranh giới duy nhất nằm ở bước cuối ra production: Continuous Delivery giữ lại một cổng phê duyệt thủ công (rất phổ biến ở ứng dụng di động do lịch kiểm duyệt App Store/Google Play và kế hoạch ra mắt), trong khi Continuous Deployment tự động đẩy mọi thay đổi vượt qua Pipeline thẳng lên production.',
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
      'Gộp các Commit mới nhất của nhánh main vào feature/profile bằng cách tạo thêm một Merge Commit hai cha và giữ nguyên mã băm SHA-1 cũ.',
      'Nén toàn bộ các Commit riêng của feature/profile thành một Commit duy nhất rồi đẩy thẳng Commit đó lên đỉnh nhánh main cục bộ.',
      'Tái áp dụng tuần tự các Commit riêng của feature/profile lên đỉnh nhánh main, tạo lịch sử tuyến tính với mã băm (hash) Commit mới.',
      'Chuyển con trỏ nhánh main tiến tới Commit mới nhất của feature/profile theo cơ chế Fast-Forward mà không tạo mới đối tượng Commit nào.',
    ],
    correctIndex: 2,
    hint: 'Nghĩ đến nghĩa của từ "re-base" (đổi gốc): các Commit của nhánh hiện tại được đặt lại lên một điểm gốc mới nên mã băm SHA-1 có giữ nguyên được không?',
    explanation:
      'Lệnh git rebase main tìm tổ tiên chung của feature/profile và main, rồi lần lượt áp dụng lại (replay) các Commit riêng của feature/profile lên ngay trên đầu Commit mới nhất của main. Kết quả là lịch sử tuyến tính không có Merge Commit, nhưng vì cha của các Commit đã thay đổi nên chúng mang mã băm SHA-1 mới (viết lại lịch sử). Tạo Merge Commit 2 cha là git merge, nén thành 1 Commit là squash, còn di chuyển con trỏ main không xảy ra khi đang đứng ở feature/profile.',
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
      'Static Analysis / Lint -> Unit Test -> Build gói ứng dụng (APK/IPA) -> UI Test -> Distribute bản thử nghiệm.',
      'Build gói ứng dụng (APK/IPA) -> UI / Instrumentation Test trên Emulator -> Unit Test -> Static Analysis / Lint -> Distribute bản thử nghiệm.',
      'Unit Test -> Build gói ứng dụng (APK/IPA) -> Distribute lên môi trường nội bộ -> UI / Instrumentation Test -> Static Analysis / Lint.',
      'Static Analysis / Lint -> Build gói ứng dụng (APK/IPA) -> Distribute bản thử nghiệm -> Unit Test -> UI / Instrumentation Test trên thiết bị.',
    ],
    correctIndex: 0,
    hint: 'So sánh thời gian chạy và chi phí tài nguyên giữa kiểm tra cú pháp, kiểm thử đơn vị, biên dịch gói cài đặt và chạy giả lập giao diện.',
    explanation:
      'Nguyên tắc Fail-Fast sắp xếp các bước chạy nhanh và tốn ít tài nguyên lên đầu để phát hiện lỗi ngay trong vài chục giây: Static Analysis/Lint và Unit Test chạy rất nhanh không cần thiết bị; chỉ khi chúng đạt chuẩn mới tốn thời gian Build gói APK/IPA, chạy UI Test nặng trên Emulator/Device Farm và cuối cùng mới Distribute bản thử nghiệm. Đưa Build hoặc Distribute lên trước Unit Test sẽ gây lãng phí tài nguyên runner và phát tán bản lỗi.',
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
      'Giữ nhánh tính năng cô lập suốt nhiều tuần cho đến khi hoàn thiện toàn bộ nghiệp vụ mới đồng bộ một lần duy nhất với nhánh main.',
      'Gom toàn bộ logic khởi tạo màn hình và điều hướng của nhiều tính năng vào cùng một tệp trung tâm để các thành viên dễ theo dõi nhau.',
      'Hạn chế tạo Pull Request nhỏ lẻ mà ưu tiên gộp trực tiếp theo chế độ tự động ghi đè theo nhánh mới đẩy sau cùng nhằm giảm thời gian xử lý.',
      'Chia nhỏ tác vụ với nhánh sống ngắn, thường xuyên kéo cập nhật từ nhánh chính và phân tách cấu trúc module/tệp rõ ràng.',
    ],
    correctIndex: 3,
    hint: 'Xung đột tỷ lệ thuận với thời gian hai nhánh đi xa nhau và mức độ nhiều người cùng chạm vào chung một tệp mã nguồn.',
    explanation:
      'Merge Conflict trở nên nghiêm trọng khi nhánh phân kỳ quá lâu và nhiều người sửa chồng chéo trên cùng tệp. Chia nhỏ tác vụ để nhánh sống ngắn, đồng bộ thường xuyên với nhánh chính và phân tách module/tệp rõ ràng theo trách nhiệm giúp giảm mạnh điểm giao cắt mã nguồn. Ngược lại, giữ nhánh dài nhiều tuần làm tích tụ sai lệch lớn, dồn mọi thứ vào một tệp trung tâm tạo nút thắt xung đột, còn tự động ghi đè sẽ làm mất mã nguồn của đồng đội.',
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
      'Vì git revert xóa hoàn toàn đối tượng Commit lỗi khỏi cơ sở dữ liệu Git trên máy chủ giúp tiết kiệm dung lượng kho tốt hơn git reset.',
      'Vì viết lại lịch sử nhánh chung sẽ phá vỡ đồng bộ trên máy mọi thành viên khác; cần dùng git revert để tạo Commit mới đảo ngược lỗi mà vẫn giữ lịch sử liền mạch.',
      'Vì git reset --hard chỉ tác động tới các thay đổi chưa Commit ở Working Directory nên không thể lùi con trỏ HEAD của nhánh đã từng đẩy lên remote.',
      'Vì khi chạy git push --force lên nhánh chung, Git tự động tạo một nhánh sao lưu mới cho từng thành viên gây phình to đồ thị phân nhánh không cần thiết.',
    ],
    correctIndex: 1,
    hint: 'Hãy nghĩ điều gì xảy ra khi lịch sử trên máy chủ bị cắt bớt trong khi máy đồng đội vẫn giữ mã băm Commit cũ làm điểm gốc cho nhánh của họ.',
    explanation:
      'Nguyên tắc vàng của Git là không viết lại lịch sử của nhánh dùng chung (main, develop). Khi dùng reset --hard kết hợp force push để cắt bỏ Commit trên remote, lịch sử trên máy các thành viên khác bị lệch nghiêm trọng, dễ sinh xung đột dây chuyền hoặc vô tình đẩy lại mã lỗi. Trái lại, git revert không xóa lịch sử cũ mà tạo thêm một Commit mới phủ định chính xác thay đổi của Commit lỗi, giúp mọi thành viên kéo cập nhật về trơn tru.',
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
      'Kiểm tra nhánh remote có Commit mới mà máy cục bộ chưa biết hay không; nếu có sẽ từ chối đẩy để tránh âm thầm ghi đè mất mã người khác.',
      'Tự động thực hiện bước git pull --rebase ngay trên máy chủ từ xa trước khi ghi đè lịch sử, nhờ đó luôn giữ lại được các Commit đồng đội vừa đẩy.',
      'Bảo toàn nguyên vẹn mã băm SHA-1 gốc của các Commit sau khi rebase để Pull Request không bị mất lịch sử bình luận.',
      'Tự động kích hoạt toàn bộ bước kiểm tra CI (Lint, Unit Test và Build) trên máy chủ từ xa và chỉ chấp nhận cập nhật nhánh nếu mọi bước đều đạt.',
    ],
    correctIndex: 0,
    hint: 'Giả sử một đồng đội vừa đẩy Commit sửa lỗi hỗ trợ lên cùng nhánh feature/payment trước khi bạn rebase xong — --force thường sẽ làm gì?',
    explanation:
      'Sau khi rebase nhánh đã từng push, lịch sử cục bộ khác remote nên cần đẩy ghi đè. Lệnh --force thông thường ghi đè mù quáng và có thể xóa mất Commit mà đồng đội hoặc bot vừa đẩy lên nhánh đó. Ngược lại, --force-with-lease so sánh trạng thái nhánh remote hiện tại với con trỏ remote-tracking cục bộ gần nhất bạn đã biết; nếu remote có Commit mới ngoài dự kiến, Git sẽ chặn thao tác thay vì tự rebase trên server hay giữ mã băm cũ.',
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
      'Gọi là Three-Way Merge Conflict; chỉ phát hiện được khi tắt chế độ tự động gộp của Git và buộc lập trình viên dùng git rebase cho mọi nhánh tính năng.',
      'Gọi là Reference Drift; được ngăn chặn triệt để bằng cách áp dụng tùy chọn Squash and Merge cho mọi Pull Request trước khi gộp vào nhánh chính.',
      'Gọi là Semantic Conflict (xung đột ngữ nghĩa/logic); được phát hiện hiệu quả nhờ CI tự động Build và chạy Test trên trạng thái mã sau khi hợp nhất.',
      'Gọi là Binary Dependency Conflict; chỉ phát sinh khi hai nhánh sửa đổi chéo giữa các module Gradle khác nhau và cần xóa cache cục bộ để kiểm tra.',
    ],
    correctIndex: 2,
    hint: 'Git chỉ so khớp văn bản theo từng tệp nên không hiểu cú pháp hay logic ngôn ngữ lập trình — công cụ nào mới biên dịch và kiểm chứng hành vi sau khi gộp?',
    explanation:
      'Vì hai nhánh sửa ở hai tệp khác nhau, Git không thấy xung đột văn bản và báo Merge thành công dù lời gọi hàm đã mất tương thích — hiện tượng này gọi là Semantic Conflict (xung đột ngữ nghĩa/logic). Đổi chiến lược gộp sang Squash hay Rebase không tự loại bỏ lỗi logic khác tệp; tuyến phòng thủ hiệu quả nhất là hệ thống CI tự động biên dịch (Build) và chạy bộ Test trên kết quả mã nguồn sau khi hợp nhất (như PR merge commit tạm hoặc Merge Queue).',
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
      'Duy trì nhánh tính năng kéo dài trọn 3 tuần không gộp vào main, chỉ thực hiện git rebase định kỳ từ main hằng ngày để tránh lệch mã nguồn.',
      'Tách riêng một nhánh phát hành dài hạn từ main cho bản cập nhật hằng tuần, còn nhánh main dùng để chứa mã thanh toán dở dang chưa hoàn chỉnh.',
      'Tạm thời chú thích vô hiệu hóa toàn bộ mã thanh toán ngay trước mỗi lần Build phát hành cuối tuần rồi mở lại ngay sau khi đẩy lên cửa hàng ứng dụng.',
      'Bọc tính năng đang phát triển sau một Feature Flag mặc định tắt trên production, cho phép gộp PR nhỏ vào main hằng ngày và bật dần khi xong.',
    ],
    correctIndex: 3,
    hint: 'Làm thế nào để tách bạch thời điểm "đưa mã vào nhánh chính" khỏi thời điểm "kích hoạt tính năng cho người dùng cuối"?',
    explanation:
      'Feature Flag (Feature Toggle — qua cấu hình Build variant hoặc Firebase Remote Config) là mảnh ghép chuẩn của Trunk-Based Development. Nó cho phép chia tính năng 3 tuần thành các PR nhỏ gộp vào main hằng ngày để CI liên tục kiểm chứng, nhưng vẫn ẩn hoàn toàn luồng dở dang trên bản release hàng tuần. Giữ nhánh dài 3 tuần hay tách nhánh dài hạn đi ngược tinh thần Trunk-Based, còn comment tay mã nguồn trước mỗi lần Build rất dễ sót và phát sinh lỗi.',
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
      'Bật Cache cho Gradle/dependencies, chạy song song các job độc lập như Lint và Unit Test, còn UI Test nặng chạy chọn lọc trước release hoặc nightly.',
      'Gộp toàn bộ bước Lint, Unit Test, Build và UI Test vào chung một job chạy tuần tự trên một runner duy nhất để giảm thời gian khởi tạo máy ảo.',
      'Tắt bước chạy Unit Test trên các Pull Request nhỏ dưới 200 dòng và chỉ kích hoạt kiểm thử tự động sau khi mã đã được gộp vào nhánh phát hành.',
      'Chuyển toàn bộ quá trình biên dịch Gradle sang chế độ không dùng cache mỗi lần chạy để tránh tốn thời gian kiểm tra mã băm tệp lưu trữ trung gian.',
    ],
    correctIndex: 0,
    hint: 'Quan sát cách đoạn YAML tách riêng lint, unit-test, build-debug thành các job độc lập — kết hợp thêm caching và phân tầng kiểm thử sẽ ra sao?',
    explanation:
      'Tối ưu CI Pipeline giữ nguyên chất lượng kiểm chứng dựa trên ba kỹ thuật cốt lõi: (1) lưu cache thư viện Gradle và build cache để tránh tải và biên dịch lại từ đầu, (2) chạy song song (parallel jobs) các tác vụ độc lập như Lint, Unit Test, Build để giảm thời gian đường găng, và (3) phân tầng kiểm thử (chạy test nhanh trên mọi PR, chạy UI Test nặng trên Emulator khi merge vào release hoặc theo lịch nightly). Gộp tuần tự hay tắt cache làm chậm thêm, còn bỏ Unit Test trên PR làm giảm chất lượng.',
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
      'Hệ thống CI sẽ tự động chạy lặp lại bước kiểm thử thất bại tối đa năm lần liên tiếp, làm tăng mạnh thời gian chờ phản hồi của mọi Pull Request.',
      'Các bài Unit Test phía trước trong cùng job bị đánh dấu vô hiệu hóa theo, khiến Pipeline bỏ qua hoàn toàn bước biên dịch gói APK kiểm chứng.',
      'Vô hiệu hóa chốt chặn chất lượng (Quality Gate) của CI, khiến lỗi hồi quy thật lọt vào nhánh chính và làm nhóm mất niềm tin vào bộ Test.',
      'Các bài kiểm thử không ổn định sẽ bị tách tự động sang hàng đợi cách ly (quarantine) nhưng vẫn chặn nút Merge cho đến khi trưởng nhóm phê duyệt.',
    ],
    correctIndex: 2,
    hint: 'Khi một bước kiểm thử báo lỗi nhưng Pipeline vẫn cho qua và hiện màu xanh, chốt chặn bảo vệ nhánh chính còn ý nghĩa gì nữa không?',
    explanation:
      'Cờ continue-on-error: true cho phép job tiếp tục và trả về trạng thái thành công ngay cả khi bước Test thất bại, tức là vô hiệu hóa hoàn toàn chốt chặn chất lượng (Quality Gate). Lỗi hồi quy thật sẽ dễ dàng lọt vào nhánh chính và lập trình viên sinh tâm lý phớt lờ kết quả kiểm thử. Cờ này không tự retry test, không vô hiệu hóa các bước đã chạy trước đó và cũng không tự tạo cơ chế cách ly (quarantine) — đội ngũ cần tự cô lập flaky test và sửa nguyên nhân gốc.',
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
      'Xóa tệp lockfile khỏi lịch sử Git và đưa vào danh sách .gitignore để mỗi máy lập trình viên và runner CI tự tải phiên bản thư viện mới nhất.',
      'Giải quyết xung đột ở tệp khai báo gốc (Podfile / package.json), chạy lại lệnh cài gói để tái sinh lockfile nhất quán rồi kiểm tra Build và Commit.',
      'Tự chỉnh sửa thủ công các chuỗi mã băm integrity và cây phụ thuộc trong tệp lockfile bằng trình soạn thảo rồi đẩy thẳng lên PR không cần cài lại gói.',
      'Luôn chạy lệnh git checkout --ours để giữ nguyên toàn bộ tệp lockfile của nhánh hiện tại và bỏ qua các phụ thuộc vừa bổ sung từ nhánh đích.',
    ],
    correctIndex: 1,
    hint: 'Tệp lockfile là sản phẩm sinh tự động chứa đồ thị phụ thuộc và mã băm toàn vẹn — bạn nên sửa trực tiếp nó hay để công cụ quản lý gói sinh lại?',
    explanation:
      'Tệp lockfile cần được lưu trong Git để đảm bảo mọi máy lập trình viên và runner CI cài chính xác cùng phiên bản thư viện (reproducible build), nên không được xóa hay đưa vào .gitignore. Tuy nhiên, tự sửa tay mã băm integrity hoặc giữ một chiều bằng --ours sẽ làm hỏng cây phụ thuộc hoặc thiếu thư viện mới. Cách chuẩn nhất là xử lý xung đột trên tệp khai báo gốc (Podfile, package.json), chạy lại pod install/npm install để tái sinh lockfile hợp lệ, kiểm tra Build rồi Commit.',
    theory:
      'Đối với các tệp lockfile sinh tự động bởi trình quản lý gói, luôn xử lý xung đột tại tệp khai báo nguồn và chạy lại công cụ quản lý gói để tái tạo lockfile nhất quán thay vì sửa tay.',
    examTip:
      'Xung đột lockfile (Podfile.lock / package-lock.json): Sửa file gốc -> Chạy lại lệnh install để tái sinh lockfile -> Test Build -> Commit.',
  },
];
